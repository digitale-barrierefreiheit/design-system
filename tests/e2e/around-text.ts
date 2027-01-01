/**
 * What surrounds a text while the window changes its width. A browser gives up the place of whoever reads as soon as
 * a padding, a margin or a width of an element around the text becomes another value with the window, also by a unit
 * such as `vw`. Percentages and lengths that depend on them stay one value, and distances between the columns of a
 * grid cost nothing. Only the rows and cells of a table, which stack in a narrow window, change theirs.
 *
 * For the pages of the manual and for the sample pages.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'

/** Widths of the window, on both sides of every one at which a page changes its layout. */
const WIDTHS = [256, 300, 330, 600, 660, 740, 800, 1000, 1040, 1260, 1300]

/**
 * Looks for values around the text of a page that change with the window.
 *
 * @param page - The page.
 * @param route - The address that it opens.
 * @param leftOut - Selector of what stands at the top of a page: whoever reads there has hardly scrolled yet.
 * @returns Each element with its value in the narrowest window and the other one.
 */
export async function changesAroundText(
  page: Page,
  route: string,
  leftOut = 'nothing',
): Promise<string[]> {
  const changes = new Set<string>()
  await page.setViewportSize({ width: WIDTHS[0], height: 800 })
  await page.goto(route)
  const around = await page.evaluateHandle((atTheTop) => {
    const texts = [...document.querySelectorAll('main :is(p, li, dt, dd, td, h1, h2, h3)')]
    const elements = new Set<Element>()
    for (const text of texts.filter((text) => !text.closest(`[inert], figure, nav, ${atTheTop}`)))
      for (let element = text.parentElement; element; element = element.parentElement)
        elements.add(element)
    return [...elements].filter((element) => !element.matches('tr, th, td'))
  }, leftOut)
  const read = (): Promise<string[]> =>
    around.evaluate((elements) => {
      const sides = ['top', 'right', 'bottom', 'left']
      const names = ['margin', 'padding'].flatMap((name) => sides.map((side) => `${name}-${side}`))
      return elements.flatMap((element) => {
        const style = element.computedStyleMap()
        return [...names, 'width', 'min-width', 'max-width', 'position'].map(
          (name) => `${element.localName}.${element.className} { ${name}: ${style.get(name)} }`,
        )
      })
    })
  const first = await read()
  // A page with nothing but a title and a sentence has none.
  if (leftOut === 'nothing') expect(first.length, route).toBeGreaterThan(40)
  for (const width of WIDTHS.slice(1)) {
    await page.setViewportSize({ width, height: 800 })
    const now = await read()
    now.forEach((value, i) => value !== first[i] && changes.add(`${route}: ${first[i]} → ${value}`))
  }
  return [...changes]
}
