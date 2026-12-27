/**
 * Motifs: the ring of the emphasis band shines through beside the content, never behind text or
 * controls (bricks/layout.css, Review 1b).
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

test('the ring of the emphasis band never lies behind text', async ({ page }) => {
  // The ring is the annulus between 41 % and 49 % of its box (brand/motifs/ring-outer.svg). The
  // gaps between its segments are ignored: a word between two segments still reads as crossed.
  // A wide enough band was once taken as proof of room beside the text; headings, leads and
  // calls to action crossed the ring all the same (Review 1b).
  let rings = 0
  for (const route of ROUTES) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const emphasized = page.locator('.band-emphasis')
    if ((await emphasized.count()) === 0) continue
    for (const width of [1024, 1366, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 })
      const result = await emphasized.evaluateAll((bands) => {
        const crossed: string[] = []
        let shown = 0
        for (const band of bands) {
          const ring = getComputedStyle(band, '::before')
          if (ring.display === 'none' || ring.content === 'none') continue
          shown += 1
          const box = band.getBoundingClientRect()
          const size = parseFloat(ring.width)
          const centerX = box.left + parseFloat(ring.left) + size / 2
          const centerY = box.top + parseFloat(ring.top) + size / 2
          const parts: { rect: DOMRect; what: string }[] = []
          const walker = document.createTreeWalker(band, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node.textContent?.trim()
            if (!text) continue
            const range = document.createRange()
            range.selectNodeContents(node)
            for (const rect of range.getClientRects()) parts.push({ rect, what: text.slice(0, 40) })
          }
          for (const element of band.querySelectorAll('a, button, input, select, textarea, img, svg')) {
            parts.push({ rect: element.getBoundingClientRect(), what: `<${element.localName}>` })
          }
          for (const { rect, what } of parts) {
            if (rect.width === 0 || rect.height === 0) continue
            const nearest = Math.hypot(
              Math.max(rect.left, Math.min(centerX, rect.right)) - centerX,
              Math.max(rect.top, Math.min(centerY, rect.bottom)) - centerY,
            )
            const farthest = Math.max(
              ...[rect.left, rect.right].flatMap((x) => [rect.top, rect.bottom].map((y) => Math.hypot(x - centerX, y - centerY))),
            )
            if (nearest < size * 0.49 && farthest > size * 0.41) crossed.push(`"${what}"`)
          }
        }
        return { shown, crossed }
      })
      rings += result.shown
      expect(result.crossed, `${route} at ${width} px`).toEqual([])
    }
  }
  expect(rings, 'bands that show the ring').toBeGreaterThan(0)
})
