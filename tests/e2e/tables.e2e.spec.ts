/**
 * Tables: a table of records fits its column from tablets on and stacks on phones; only a matrix
 * scrolls, and then by at least one column (bricks/layout.css, Review 1b); no word of a cell comes
 * close to the next column; a table that does not scroll shows nothing of the lines that mark
 * hidden columns.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { ROUTES } from './routes'

/** A stretch of a page that is looked at from top to bottom, in CSS px from the start of the page. */
interface Strip {
  x: number
  top: number
  bottom: number
}

/**
 * The colors in a strip 5 px wide. The window moves along it: a picture of the whole page would be
 * up to 66,000 px high at a scaling of 200 %, and the browser stalled for seconds over it, in the
 * online build until the time was up. The window stands at multiples of 4 px, whole pixels of the
 * screen at every scaling of the test, so that an edge between two pixels stays between them.
 */
async function colorsAlong(page: Page, { x, top, bottom }: Strip): Promise<Set<string>> {
  const found = new Set<string>()
  const step = 896
  for (let from = Math.floor(top / 4) * 4; from < bottom; from += step) {
    const at = await page.evaluate((y) => {
      window.scrollTo({ top: y, behavior: 'instant' })
      return scrollY
    }, from)
    const [start, end] = [Math.max(from, top), Math.min(from + step, bottom)]
    const picture = await page.screenshot({
      clip: { x, y: start - at, width: 5, height: end - start },
    })
    const colors = await page.evaluate(async (data) => {
      const file = await fetch(`data:image/png;base64,${data}`)
      const bitmap = await createImageBitmap(await file.blob())
      const drawing = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
      drawing.drawImage(bitmap, 0, 0)
      const { data: pixels } = drawing.getImageData(0, 0, bitmap.width, bitmap.height)
      const colors = new Set<string>()
      for (let pixel = 0; pixel < pixels.length; pixel += 4)
        colors.add(pixels.slice(pixel, pixel + 3).join(','))
      return [...colors]
    }, picture.toString('base64'))
    for (const color of colors) found.add(color)
  }
  return found
}

test('tables of records fit their column on tablets and laptops', async ({ page }) => {
  // Records are read row by row: a description cut off at the edge of the region hides exactly the
  // part that explains the row. Short code stays whole, longer code wraps (manual.css).
  for (const width of [768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const overflowing = await page.locator('.table-scroll:has(td[data-label])').evaluateAll((regions) =>
        regions
          .filter((region) => region.scrollWidth > region.clientWidth + 1)
          .map((region) => `"${(region as HTMLElement).dataset.regionName ?? region.getAttribute('aria-label')}": ${region.scrollWidth} px in ${region.clientWidth} px`),
      )
      expect(overflowing, `${route} at ${width} px`).toEqual([])
    }
  }
})

test('the words of a cell keep 8 px from the next column, on screens and on paper', async ({ page }) => {
  // In a table of fixed columns a name that is too long for its column runs into the next one, and
  // no other test notices: nothing overflows. The name of a symbol did (design-critic, 2026-12-22).
  for (const { width, media } of [
    { width: 1440, media: 'screen' },
    { width: 1024, media: 'screen' },
    { width: 800, media: 'screen' },
    { width: 718, media: 'print' },
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ media })
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const close = await page.locator('main :is(td, th)').evaluateAll((cells) =>
        cells.flatMap((cell) => {
          const next = cell.nextElementSibling
          if (!next || getComputedStyle(cell).display !== 'table-cell') return []
          const start = next.getBoundingClientRect().left + parseFloat(getComputedStyle(next).paddingLeft)
          const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (node.parentElement!.closest('.visually-hidden')) continue
            const range = document.createRange()
            range.selectNodeContents(node)
            const end = Math.max(...[...range.getClientRects()].filter((rect) => rect.width > 1).map((rect) => rect.right))
            if (start - end < 8) return [`„${node.textContent!.trim()}“ ${(start - end).toFixed(1)} px before the next column`]
          }
          return []
        }),
      )
      expect(close, `${route} at ${width} px, ${media}`).toEqual([])
    }
  }
})

test('a matrix scrolls by at least one column', async ({ page }) => {
  // An overflow narrower than the narrowest column is a layout bug, not a case for scrolling: the
  // edge line then cuts single letters off values such as „10 mm“ (Review 1b).
  for (const width of [320, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const slight = await page.locator('.table-scroll').evaluateAll((regions) =>
        regions.flatMap((region) => {
          const overflow = region.scrollWidth - region.clientWidth
          const columns = [...region.querySelectorAll('thead th')].map((cell) => cell.getBoundingClientRect().width)
          const narrowest = Math.min(...columns.filter((column) => column > 0))
          if (overflow <= 1 || !Number.isFinite(narrowest) || overflow >= narrowest) return []
          return [`"${(region as HTMLElement).dataset.regionName ?? region.getAttribute('aria-label')}" overflows by ${overflow} px`]
        }),
      )
      expect(slight, `${route} at ${width} px`).toEqual([])
    }
  }
})

// The scalings of screens that people often choose, each in an even and an odd window width: in an
// odd one a centered column starts at half a pixel. Browsers place edges between two pixels there.
for (const scale of [1, 1.25, 1.5, 2]) {
  test(`a table that does not scroll shows nothing of the lines that mark hidden columns, at a scaling of ${scale * 100} %`, async ({
    browser,
  }) => {
    test.slow() // many screenshots, which take longer on a busy computer
    // Where an edge of a table falls between two pixels, the browser rounds a line and its cover
    // differently: a small stroke then shows beside the first or the last row, or a faint line along
    // a whole side. So each side is looked at from above the first row to below the last one.
    const between = { rows: 0, sides: 0 }
    const isBetween = (edge: number) => Math.abs(edge * scale - Math.round(edge * scale)) > 0.05
    for (const width of [1440, 1441]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        deviceScaleFactor: scale,
      })
      const page = await context.newPage()
      for (const route of ['/komponenten/', '/marke/farben', '/komponenten/toggle-button']) {
        await page.goto(route)
        await page.evaluate(() => document.fonts.ready)
        const regions = await page.locator('.table-scroll').evaluateAll((elements) =>
          elements
            .filter((region) => region.scrollWidth <= region.clientWidth)
            .map((region) => {
              const { left, right, top, bottom } = region.getBoundingClientRect()
              const name = region.getAttribute('aria-label')
              return { name, left, right, top: top + scrollY, bottom: bottom + scrollY }
            }),
        )
        expect(regions.length, `${route}: tables that do not scroll`).toBeGreaterThan(0)
        for (const { name, left, right, top, bottom } of regions) {
          between.rows += [top, bottom].filter(isBetween).length
          between.sides += [left, right].filter(isBetween).length
          for (const [side, x] of [
            ['start', left - 1],
            ['end', right - 4],
          ] as const) {
            const colors = await colorsAlong(page, { x, top: top - 4, bottom: bottom + 4 })
            expect([...colors], `${route}: ${name}, its ${side} at ${width} px`).toHaveLength(1)
          }
        }
      }
      await context.close()
    }
    expect(between.rows, 'first and last rows between two pixels').toBeGreaterThan(0)
    // At 200 % the half pixel of an odd window width is a whole pixel of the screen.
    if (scale !== 2) expect(between.sides, 'sides between two pixels').toBeGreaterThan(0)
  })
}
