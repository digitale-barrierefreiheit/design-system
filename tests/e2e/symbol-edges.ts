/**
 * What a symbol behind words paints, at many places between two pixels: its drawing and nothing else. CSS
 * draws it as a color behind a mask, and an engine that masks less than it has colored leaves a line at the
 * edge. On 2026-12-22 more than half of the links to other websites had such lines in WebKit, on screens
 * with one and with two pixels for each CSS px, until every mask got its second layer
 * (scripts/build-icons.mjs).
 *
 * @module
 */
import { expect, type Browser } from '@playwright/test'
import { paintedSign } from './painted-sign'
import { openWithStyles } from './samples'

/** Each kind of symbol behind words: its HTML, the element that holds it, and the size of its drawing in px. */
const BEHIND_WORDS = {
  'a link to another website': [
    '<p><a class="link-external" href="https://www.w3.org/">Text</a></p>',
    'a',
    [16, 16],
  ],
  'a file': [
    '<p><a class="file-link" href="/text.pdf">Text <span class="file-link-details">(PDF, 1 KB)</span></a></p>',
    'a',
    [16, 16],
  ],
  'a protected area on another website': [
    '<p><a class="link-external link-protected" href="https://www.w3.org/">Text</a></p>',
    'a',
    [38, 18],
  ],
  'a title that opens an area': [
    '<details class="disclosure"><summary class="disclosure-title">Text</summary></details>',
    'summary',
    [14, 8.5],
  ],
} as const

/**
 * Checks at eight places from one pixel to the next, across and down, that every kind of symbol is painted
 * no larger than its drawing.
 *
 * @param browser - The browser.
 * @param baseURL - The address of the manual.
 */
export async function checkSymbolEdges(browser: Browser, baseURL?: string): Promise<void> {
  for (const deviceScaleFactor of [1, 2]) {
    const page = await browser.newPage({
      baseURL,
      deviceScaleFactor,
      viewport: { width: 1640, height: 460 },
    })
    const places = Array.from({ length: 8 }, (_, index) => index / 8)
    await openWithStyles(
      page,
      Object.values(BEHIND_WORDS)
        .flatMap(([html], row) =>
          places.map((place, column) => {
            const left = 16 + column * 200 + place
            const top = 16 + row * 100 + ((column * 3) % 8) / 8
            return `<div class="prose" style="position: absolute; inline-size: 180px; left: ${left}px; top: ${top}px">${html}</div>`
          }),
        )
        .join(''),
    )
    await page.evaluate(() => document.fonts.ready)
    const boxes = await page.locator('body > div').all()
    for (const [row, [kind, [, holder, [width, height]]]] of Object.entries(
      BEHIND_WORDS,
    ).entries()) {
      for (const [column, place] of places.entries()) {
        const sign = await paintedSign(boxes[row * places.length + column].locator(holder), 3)
        const name = `${kind}, ${place} px from a pixel, at ${deviceScaleFactor} pixels for each px`
        expect(sign, name).toBeDefined()
        expect(Math.abs(sign!.right - sign!.left - width), `${name}: width`).toBeLessThan(1.6)
        expect(Math.abs(sign!.bottom - sign!.top - height), `${name}: height`).toBeLessThan(1.6)
      }
    }
    await page.close()
  }
}
