/**
 * Accessibility of every page of the manual in light and dark mode, on a wide and on the
 * narrowest supported screen: axe-core with the WCAG 2.2 A/AA rules, best practices and the AAA
 * contrast rule, no horizontal scrolling at 320 CSS px (1.4.10), exactly one main heading and one
 * main landmark, the German page language, and scrolling table regions and blocks of code that
 * are named and reachable with the keyboard, while those with nothing to scroll are not tab stops;
 * table regions are not nested. With the text spacing of 1.4.12, nothing scrolls
 * sideways at 320 CSS px and no button cuts off its text. In a contrast theme, which removes the
 * halo of the focus indicator, the outline takes the system's highlight color, with a gap.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { axeViolations } from './axe'
import { TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles, untilScriptsHaveRun } from './samples'

/** Screen widths: wide and the narrowest supported (400 % zoom of 1280 px). */
const WIDTHS = [1440, 320]

// Both went missing once, because of the order in which a test had told axe-core about them.
test('axe looks at targets of less than 24 px, at the contrasts of level AAA and at the words of a table', async ({
  page,
}) => {
  await openWithStyles(
    page,
    `<main><h1>Titel</h1><p class="on-page" style="color: #6b6b6b">5,3 : 1</p>
      <div class="table-scroll"><p class="in-table" style="color: #8a8a8a">3,5 : 1</p></div>
      ${'<button style="inline-size: 12px; block-size: 12px" aria-label="Klein"></button>'.repeat(2)}</main>`,
  )
  const edges = () => page.locator('.table-scroll').evaluate((box) => getComputedStyle(box).backgroundImage)
  const before = await edges()
  expect(before, 'a table draws its edges with gradients').toContain('linear-gradient')
  const found = await axeViolations(page, { without: ['document-title', 'html-has-lang'] })
  expect(found.sort()).toEqual([
    'color-contrast-enhanced: .on-page',
    'color-contrast: .in-table',
    expect.stringMatching(/^target-size: /),
  ])
  expect(await edges(), 'the edges are there again').toBe(before)
})

for (const route of ROUTES) {
  for (const colorScheme of ['light', 'dark'] as const) {
    for (const width of WIDTHS) {
      test(`${route} in ${colorScheme} mode at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.emulateMedia({ colorScheme })
        await page.goto(route)
        await untilScriptsHaveRun(page)
        await page.evaluate(() => document.fonts.ready)

        expect(await axeViolations(page)).toEqual([])

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(overflow, 'horizontal scrolling').toBeLessThanOrEqual(0)

        // Type specimens are hidden from assistive technology (aria-hidden) and described in text,
        // so their headings do not enter the outline.
        await expect(page.locator('h1:not([aria-hidden="true"] h1)')).toHaveCount(1)
        await expect(page.locator('main')).toHaveCount(1)
        await expect(page.locator('html')).toHaveAttribute('lang', 'de-DE')

        // A table region that scrolls is a named region in the tab order; one with nothing to
        // scroll is neither, so that keyboard users meet no empty stops (Layout.vue). Code never
        // scrolls (D-065) and is neither. No table region sits inside another (the build wraps
        // each table; a second wrapper in Markdown was redundant).
        await expect(page.locator('.table-scroll .table-scroll')).toHaveCount(0)
        await expect
          .poll(() =>
            page.locator('.table-scroll, .code-sample pre').evaluateAll((regions) =>
              regions
                .filter((region) => {
                  const scrolls = region.scrollWidth > region.clientWidth + 1
                  const marked =
                    region.getAttribute('role') === 'region' &&
                    region.getAttribute('tabindex') === '0' &&
                    !!region.getAttribute('aria-label')
                  const unmarked = !['role', 'tabindex', 'aria-label'].some((name) => region.hasAttribute(name))
                  return scrolls ? !marked : !unmarked
                })
                .map((region) => (region as HTMLElement).dataset.regionName ?? region.getAttribute('aria-label')),
            ),
          )
          .toEqual([])
      })
    }
  }
}

for (const route of ROUTES) {
  test(`${route} keeps its content with text spacing at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 })
    await page.goto(route)
    await page.addStyleTag({ content: TEXT_SPACING })
    await page.evaluate(() => document.fonts.ready)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, 'horizontal scrolling (1.4.10, 1.4.12)').toBeLessThanOrEqual(0)

    // Buttons and calls to action must not cut off or spill their text.
    const spilled = await page.evaluate(() =>
      [...document.querySelectorAll('.button, .button-secondary, .button-quiet, .call-to-action')]
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .map((element) => element.textContent?.trim()),
    )
    expect(spilled, 'buttons with cut-off text').toEqual([])

    // No word leaves the surface or the frame that it stands in, such as an address in a notice.
    const outside = await page.evaluate(() => {
      const found: string[] = []
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const words = node.textContent?.trim()
        if (!words) continue
        let surface = node.parentElement
        while (surface) {
          const { backgroundColor, borderInlineEndWidth, clipPath, display, overflowX } = getComputedStyle(surface)
          // Nobody sees text for screen readers only, and what scrolls may be wider than its frame.
          if (clipPath === 'inset(50%)' || /auto|scroll/.test(overflowX)) surface = null
          else if (display !== 'inline' && (backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(borderInlineEndWidth))) break
          else surface = surface.parentElement
        }
        const box = surface?.getBoundingClientRect()
        if (!box) continue
        const range = document.createRange()
        range.selectNodeContents(node)
        const leaves = [...range.getClientRects()].some(
          ({ left, right, width }) => width > 1 && (right > box.right + 0.5 || left < box.left - 0.5),
        )
        if (leaves) found.push(`${surface!.className} „${words.slice(0, 40)}“`)
      }
      return found
    })
    expect(outside, 'words outside the surface that they stand on').toEqual([])
  })
}

test('in a contrast theme the focus indicator takes the highlight color, with a gap', async ({ browser }) => {
  const context = await browser.newContext({ forcedColors: 'active' })
  const page = await context.newPage()
  await page.goto('/')
  await page.keyboard.press('Tab')
  const focus = await page.evaluate(() => {
    const probe = document.createElement('span')
    probe.style.color = 'Highlight'
    document.body.append(probe)
    const highlight = getComputedStyle(probe).color
    probe.remove()
    const style = getComputedStyle(document.activeElement!)
    return { highlight, color: style.outlineColor, offset: style.outlineOffset, halo: style.boxShadow }
  })
  expect(focus.color).toBe(focus.highlight)
  expect(focus.offset).toBe('2px')
  expect(focus.halo).toBe('none')
  await context.close()
})

test('a focus demo stands in an inert stage, so that its lasting indicator never stands for the real focus', async ({
  page,
}) => {
  // A demo shows the focus indicator all the time; reached with the Tab key, it would not change,
  // and two rings would show while one element really has the focus (a11y-auditor, 2026-12-19).
  let demos = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const found = await page.locator('main .demo-focus').evaluateAll((elements) =>
      elements.map((element) => ({ text: element.textContent?.trim(), inert: Boolean(element.closest('[inert]')) })),
    )
    for (const { text, inert } of found) expect(inert, `${route}: focus demo „${text}“`).toBe(true)
    demos += found.length
  }
  expect(demos).toBeGreaterThan(2)
})

test('a link at the edge of a table keeps its whole focus indicator, also where rows stack', async ({ page }) => {
  // The region of a table scrolls and would cut off the indicator of a link in its first column;
  // it reaches into the margins by the width of the indicator. It scrolls in both directions, so
  // the first and the last link of a table keep room above and below as well (a11y-auditor,
  // 2026-12-19).
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/')
    const links = page.locator('main .table-scroll :is(th, td) a')
    for (const link of [links.first(), links.last()]) {
      await link.focus()
      const { reach, clipped } = await link.evaluate((element) => {
        // How far the shadows and the outline of the indicator reach out from each edge of the
        // link; a shadow may be set off downwards.
        const style = getComputedStyle(element)
        const outline =
          style.outlineStyle === 'none'
            ? 0
            : parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset)
        const shadows = [
          ...style.boxShadow.matchAll(/(-?[\d.]+)px (-?[\d.]+)px [\d.]+px (-?[\d.]+)px/g),
        ].map(([, right, down, spread]) => [Number(right), Number(down), Number(spread)])
        const reach = {
          start: Math.max(outline, ...shadows.map(([right, , spread]) => spread - right)),
          end: Math.max(outline, ...shadows.map(([right, , spread]) => spread + right)),
          top: Math.max(outline, ...shadows.map(([, down, spread]) => spread - down)),
          bottom: Math.max(outline, ...shadows.map(([, down, spread]) => spread + down)),
        }
        const box = element.getBoundingClientRect()
        const scroller = element.closest('.table-scroll')!
        const region = scroller.getBoundingClientRect()
        const padding = getComputedStyle(scroller)
        const clipped = [
          box.left - reach.start < region.left - 0.5 ? 'start' : '',
          box.right + reach.end > region.right + 0.5 ? 'end' : '',
          box.top - reach.top < region.top - 0.5 ? 'top' : '',
          box.bottom + reach.bottom > region.bottom + 0.5 ? 'bottom' : '',
          // Few links end at the end of their table; there the room beside it is what counts.
          reach.end > parseFloat(padding.paddingInlineEnd) + 0.05 ? 'end of a full row' : '',
        ].filter(Boolean)
        return { reach, clipped }
      })
      expect(clipped, `${await link.textContent()} at ${width} px`).toEqual([])
      expect(Math.min(...Object.values(reach)), 'the ring reaches out on every side').toBeGreaterThan(0)
    }
  }
})
