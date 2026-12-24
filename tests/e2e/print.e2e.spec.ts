/**
 * Print: on paper nothing scrolls, so nothing may be wider than the page. Code wraps, tables fit
 * the width of A4. Figures, swatches and table rows stay whole, headings stay with their text, and a sentence
 * that leads into a list stays with the list.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

/**
 * Printable widths of A4 in CSS px: with the browser's default margins of about 10 mm, and with
 * margins of 20 mm, which many people set for printing.
 */
const A4_WIDTHS = [718, 642]

test('nothing is cut off on paper', async ({ page }) => {
  await page.emulateMedia({ media: 'print' })
  for (const width of A4_WIDTHS) {
    await page.setViewportSize({ width, height: 1000 })
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const cut = await page.evaluate(() => {
        const root = document.documentElement
        const found: string[] = []
        if (root.scrollWidth > root.clientWidth + 1) found.push(`the page: ${root.scrollWidth} px in ${root.clientWidth} px`)
        // Text for screen readers only is a clipped 1 px box that reports a wider content, such as
        // the header row of a stacked table.
        const hidden = [...document.querySelectorAll('main *')].filter(
          (element) => getComputedStyle(element).clipPath === 'inset(50%)',
        )
        for (const element of document.querySelectorAll('main *')) {
          if (hidden.some((box) => box.contains(element))) continue
          const box = element.getBoundingClientRect()
          if (box.width === 0) continue
          const clips = getComputedStyle(element).overflowX !== 'visible'
          if ((clips && element.scrollWidth > element.clientWidth + 1) || box.right > root.clientWidth + 1) {
            const name = element.getAttribute('aria-label') ?? element.textContent?.trim().slice(0, 40)
            found.push(`${element.tagName.toLowerCase()} "${name}": ${Math.round(box.right)} px, ${element.scrollWidth} px in ${element.clientWidth} px`)
          }
        }
        return found
      })
      expect(cut, `${route} at ${width} px: cut off on paper`).toEqual([])
    }
  }
})

test('on paper, figures, swatches and table rows stay whole, and headings and sentences that lead into a list or a table stay with what follows', async ({
  page,
}) => {
  // Print screenshots have no page breaks; only real A4 PDFs showed swatches cut in two, motifs torn
  // from their captions and headings alone at the foot of a page (Review 1b). The PDFs are checked
  // by eye (scripts/screenshots.mjs --pdf); this test keeps the rules that prevent those breaks.
  await page.emulateMedia({ media: 'print' })
  await page.setViewportSize({ width: A4_WIDTHS[0], height: 1000 })
  for (const route of ['/marke/farben', '/marke/motive', '/digital/bausteine']) {
    await page.goto(route)
    const breaks = await page.evaluate(() => {
      const style = (selector: string) => {
        const element = document.querySelector(`main ${selector}`)
        return element ? getComputedStyle(element) : null
      }
      return {
        figure: style('figure')?.breakInside,
        swatch: style('.swatch')?.breakInside,
        row: style('tr')?.breakInside,
        heading: style('h2')?.breakAfter,
        leadIn: style('p:has(+ ul)')?.breakAfter,
        leadInOfTable: style('p:has(+ .table-scroll)')?.breakAfter,
        lastRowButOne: style('.table-scroll tbody > tr:nth-last-child(2)')?.breakAfter,
      }
    })
    // Pages without swatches or tables report undefined for them.
    for (const [key, value] of Object.entries(breaks)) {
      if (value !== undefined) expect(value, `${route}: ${key}`).toBe('avoid')
    }
  }
})

test('every figure fits on one page of A4, or paper tears it from its caption', async ({ page }) => {
  // `break-inside: avoid` cannot help a figure that is higher than a page: browsers leave the rest of the page
  // before it empty and tear it apart on the next one, as they did with the narrow example of the Tabs
  // (2026-12-23). A page of A4 less the margins that browsers leave is 277 mm high, 1047 CSS px.
  await page.emulateMedia({ media: 'print' })
  await page.setViewportSize({ width: A4_WIDTHS[0], height: 1000 })
  const tooHigh: string[] = []
  let figures = 0
  for (const route of ROUTES) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const heights = await page
      .locator('main figure')
      .evaluateAll((all) => all.map((figure) => Math.round(figure.getBoundingClientRect().height)))
    figures += heights.length
    heights.forEach((height, index) => {
      if (height > 1047) tooHigh.push(`${route}, figure ${index + 1}: ${height} px`)
    })
  }
  expect(figures).toBeGreaterThan(100)
  expect(tooHigh).toEqual([])
})
