/**
 * Print: on paper nothing scrolls, so nothing may be wider than the page, and every page prints at its full size.
 * Code wraps, tables fit the width of A4. Figures, swatches and table rows stay whole, headings stay with their text,
 * and a sentence that leads into a list stays with the list.
 *
 * @module
 */
import { inflateSync } from 'node:zlib'
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'
import { untilReady, untilScriptsHaveRun } from './samples'

/**
 * Printable widths of A4 in CSS px: with the browser's default margins of about 10 mm, and with
 * margins of 20 mm, which many people set for printing.
 */
const A4_WIDTHS = [718, 642]

for (const width of A4_WIDTHS) {
  test(`nothing is cut off on paper with ${width} px for the text`, async ({ page }) => {
    await page.emulateMedia({ media: 'print' })
    await page.setViewportSize({ width, height: 1000 })
    for (const route of ROUTES) {
      await page.goto(route)
      // Which tables fit, a script finds out once it knows the sizes.
      await untilScriptsHaveRun(page)
      await untilReady(page)
      const cut = await page.evaluate(() => {
        const root = document.documentElement
        const found: string[] = []
        if (root.scrollWidth > root.clientWidth + 1) found.push(`the page: ${root.scrollWidth} px in ${root.clientWidth} px`)
        // Text for screen readers only is a clipped 1 px box that reports a wider content, such as
        // the header row of a stacked table.
        const hidden = [...document.querySelectorAll('main *')].filter(
          (element) => getComputedStyle(element).clipPath === 'inset(50%)',
        )
        // An example of a Carousel shows the beginning of the next slide on paper, too. Elsewhere all of them print.
        const carousels = [...document.querySelectorAll('.example-stage .carousel-list')]
        for (const element of document.querySelectorAll('main *')) {
          if ([...hidden, ...carousels].some((box) => box.contains(element))) continue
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
  })
}

/**
 * Reads at which size a PDF file of Chrome shows a page. The drawing of a sheet begins with the units of the paper, 300 to
 * an inch, and goes on with those of the page, 96 to an inch at its full size.
 *
 * @param pdf - The file.
 * @returns The share of the full size, or nothing where no drawing begins like that.
 */
function sizeOnPaper(pdf: Buffer): number | undefined {
  for (const { 0: start, index } of pdf.toString('latin1').matchAll(/(?<!end)stream\r?\n/g)) {
    const from = index + start.length
    try {
      const drawing = inflateSync(pdf.subarray(from, pdf.indexOf('endstream', from))).toString('latin1')
      const size = /^\.2[34]\d* 0 0 -\.2[34]\d* 0 [\d.]+ cm\nq\n[^\n]+ re\nW\* n\nq\n([\d.]+) 0 0 /.exec(drawing)?.[1]
      if (size) return Number(size) / (300 / 96)
    } catch {
      // A picture or a font, which is packed in another way.
    }
  }
}

// As soon as something reaches beyond the paper, browsers print the whole page smaller, also where a box cuts it off, so
// that no picture shows why. The page of the Carousel came out at two thirds of its size (2026-12-27).
for (const part of [0, 1, 2, 3])
  test(`every page prints at its full size, part ${part + 1} of 4`, async ({ page }) => {
    const sizes: Record<string, number | undefined> = {}
    for (const route of ROUTES.filter((_, index) => index % 4 === part)) {
      await page.goto(route)
      await untilScriptsHaveRun(page)
      await untilReady(page)
      const margin = { top: '16mm', bottom: '16mm', left: '10mm', right: '10mm' }
      sizes[route] = sizeOnPaper(await page.pdf({ format: 'A4', margin }))
    }
    expect(Object.keys(sizes).length).toBeGreaterThan(10)
    expect(Object.entries(sizes).filter(([, size]) => size !== 1)).toEqual([])
  })

test('on paper, figures, swatches and table rows stay whole, and headings and sentences that lead into a list, a table or a code sample stay with what follows', async ({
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
        leadInOfCode: style('p:has(+ .code-sample)')?.breakAfter,
        // Its name stood alone at the foot of 15 sheets of the manual (2026-12-24).
        languageOfCode: style('.code-sample-bar')?.breakAfter,
        lastRowButOne: style('.table-scroll tbody > tr:nth-last-child(2)')?.breakAfter,
      }
    })
    // Pages without swatches or tables report undefined for them.
    for (const [key, value] of Object.entries(breaks)) {
      if (value !== undefined) expect(value, `${route}: ${key}`).toBe('avoid')
    }
  }
})

/* Two programs that show a PDF drew a faint line beside many symbols, where the edge of the mask falls between two
   pixels (2026-12-24). No browser shows that by itself, so the test asks for what prevents it: the color ends 1 px
   inside the mask, and the symbol keeps its size. The arrow of a sorted column was the first symbol behind words
   that prints, and the line stood beside it again (2026-12-25): it is an inline box, whose edges are borders without
   a color. At first only its ends had them, because its mask is a third of a pixel higher than its line of text: too
   little, and lines stood above and below the arrows of some pages. */
test('on paper the color of every symbol ends inside its mask, so that no PDF shows a line beside it', async ({ page }) => {
  await page.emulateMedia({ media: 'print' })
  const symbols: string[] = []
  const open: string[] = []
  for (const route of ['/marke/symbole', '/komponenten/button', '/komponenten/notice', '/komponenten/text-field', '/komponenten/breadcrumbs', '/komponenten/pagination', '/komponenten/data-table']) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const found = await page.evaluate(() =>
      [...document.querySelectorAll('main *')].flatMap((element) =>
        [undefined, '::before', '::after'].flatMap((part) => {
          const style = getComputedStyle(element, part)
          if (!element.checkVisibility() || style.display === 'none' || (part && style.content === 'none')) return []
          // The masks of symbols have two layers, that of the ring on a button that loads has one.
          if (!/^url\("data:.*, (linear-gradient|url)\(/.test(style.maskImage)) return []
          // The angle of breadcrumbs and of a pagination fills its box from side to side.
          const angle = parseFloat(style.width) * 3 - parseFloat(style.height) < 0.1
          const mask = parseFloat(style.maskSize)
          const inside = style.display === 'inline'
            ? style.backgroundClip === 'padding-box' && style.borderWidth === '1px'
              && Math.abs(parseFloat(style.paddingInlineStart) + 2 - mask) < 0.01
            : style.backgroundClip === 'content-box' && style.padding === (angle ? '1px 0px' : '1px')
          return [{ name: `${element.className} ${part ?? ''}`.trim(), inside, padding: style.padding }]
        }),
      ),
    )
    for (const { name, inside, padding } of found) {
      symbols.push(name)
      if (!inside) open.push(`${route}: ${name}, ${padding}`)
    }
  }
  expect(symbols.length).toBeGreaterThan(60)
  expect(symbols.filter((name) => name.startsWith('data-table-sort')).length).toBeGreaterThan(8)
  expect(open).toEqual([])
})

test('every figure fits on one page of A4, or paper tears it from its caption', async ({ page }) => {
  // `break-inside: avoid` cannot help a figure that is higher than a page: browsers leave the rest of the page
  // before it empty and tear it apart on the next one, as they did with the narrow example of the Tabs
  // (2026-12-23). A heading right above it stays with it and needs the same page: without it in the count, two
  // windows one below the other passed, whose caption stood on the next sheet (Dialog, 2026-12-24). A page of A4
  // is 277 mm high less the margins of Chrome (10 mm), 1047 CSS px, and 1026 px less those of Firefox (half an
  // inch), where it is narrower, too.
  await page.emulateMedia({ media: 'print' })
  const tooHigh: string[] = []
  let figures = 0
  for (const route of ROUTES) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    for (const [width, most] of [
      [A4_WIDTHS[0], 1047],
      [698, 1026],
    ]) {
      await page.setViewportSize({ width, height: 1000 })
      const heights = await page.locator('main figure').evaluateAll((all) =>
        all.map((figure) => {
          let first = figure
          while (/^H[2-6]$/.test(first.previousElementSibling?.tagName ?? '')) first = first.previousElementSibling!
          return Math.round(figure.getBoundingClientRect().bottom - first.getBoundingClientRect().top)
        }),
      )
      figures += heights.length
      heights.forEach((height, index) => {
        if (height > most) tooHigh.push(`${route}, figure ${index + 1}, ${width} px: ${height} px`)
      })
    }
  }
  expect(figures).toBeGreaterThan(200)
  expect(tooHigh).toEqual([])
})
