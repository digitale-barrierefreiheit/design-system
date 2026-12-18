/**
 * Tables: a table of records fits its column from tablets on and stacks on phones; only a matrix
 * scrolls, and then by at least one column (bricks/layout.css, Review 1b).
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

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
