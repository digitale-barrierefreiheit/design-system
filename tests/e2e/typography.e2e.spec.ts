/**
 * Typographic details of the built manual that a contrast or axe-core check does not see.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

test('only columns of numbers get tabular figures', async ({ page }) => {
  // Inter's tabular figures also widen the hyphen and the colon: "Fast-Schwarz" fell apart in
  // tables. Text cells keep proportional figures; cells of a column aligned right in Markdown
  // (`---:`) get .numeric instead of an inline style.
  let numericCells = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const cells = await page.locator('main :is(th, td)').evaluateAll((elements) =>
      elements.map((cell) => ({
        numeric: cell.classList.contains('numeric'),
        styled: cell.hasAttribute('style'),
        tabular: getComputedStyle(cell).fontVariantNumeric.includes('tabular-nums'),
        align: getComputedStyle(cell).textAlign,
      })),
    )
    for (const cell of cells) {
      expect(cell.styled, `${route}: a table cell with an inline style`).toBe(false)
      expect(cell.tabular, `${route}: tabular figures only in .numeric cells`).toBe(cell.numeric)
      if (cell.numeric) expect(cell.align, `${route}: a number column aligned at the end`).toBe('end')
    }
    numericCells += cells.filter((cell) => cell.numeric).length
  }
  expect(numericCells).toBeGreaterThan(0)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme marked words keep the color of their text`, async ({ browser }) => {
    // Browsers give `mark` the system color MarkText, black also on the black page of a dark
    // theme: the marked words vanished (Review 1b). The marker becomes an underline in the color
    // of the text around it.
    const context = await browser.newContext({ forcedColors: 'active', colorScheme })
    const page = await context.newPage()
    let marks = 0
    for (const route of ROUTES) {
      await page.goto(route)
      const differing = await page.locator('main :is(mark, .key-phrase)').evaluateAll((elements) =>
        elements
          .filter((element) => getComputedStyle(element).color !== getComputedStyle(element.parentElement!).color)
          .map((element) => `"${element.textContent?.trim().slice(0, 30)}": ${getComputedStyle(element).color}`),
      )
      marks += await page.locator('main mark').count()
      expect(differing, `${route}`).toEqual([])
    }
    expect(marks, 'marks in the manual').toBeGreaterThan(0)
    await context.close()
  })
}
