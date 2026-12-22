/**
 * The pictures of very narrow windows in the manual: a wide window never shows by itself how a control
 * looks in one narrower than 20 rem, as on a phone at 200 % text, so the picture applies the utilities
 * of that state in a narrow column. This helper reads the picture and the real thing, so that a test can
 * tell whether they still agree.
 *
 * @module
 */
import type { Page } from '@playwright/test'

/** The column that shows a control as in a narrow window. */
const PICTURE = 'main .demo-column-window'

/** An element of the column: where it stands in it, and how its pseudo-elements are placed. */
export interface Part {
  part: string
  box: number[]
  before: string[]
  after: string[]
}

/**
 * Reads the picture in a wide window, and then the same markup in a window of 19 rem, in a column of the
 * same width but without the class of the picture, so that only the real rules shape it.
 *
 * @param page - The page.
 * @param route - The page of the component.
 * @returns The parts of the picture and those of the real thing, in the order of the document.
 */
export async function narrowPicture(
  page: Page,
  route: string,
): Promise<{ picture: Part[]; real: Part[] }> {
  const read = (column: Element) => {
    const origin = column.getBoundingClientRect()
    const place = (element: Element, pseudo: string) => {
      const { content, top, left, bottom, width, height } = getComputedStyle(element, pseudo)
      return content === 'none' ? [] : [top, left, bottom, width, height]
    }
    return [...column.querySelectorAll('*')]
      .filter((element) => element.localName !== 'option')
      .map((element) => {
        const { x, y, width, height } = element.getBoundingClientRect()
        return {
          part: element.className || element.localName,
          box: [x - origin.x, y - origin.y, width, height].map((value) => Math.round(value)),
          before: place(element, '::before'),
          after: place(element, '::after'),
        }
      })
  }
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(route)
  const picture = await page.locator(PICTURE).evaluate(read)
  await page.setViewportSize({ width: 19 * 16, height: 900 })
  await page.goto(route)
  const column = page.locator(PICTURE)
  await column.evaluate((element) => {
    // Out of the example, whose room at the sides would make the column narrower still.
    ;(element as HTMLElement).style.inlineSize = '10rem'
    element.className = 'copy-of-the-picture'
    document.querySelector('main')!.append(element)
  })
  const real = await page.locator('.copy-of-the-picture').evaluate(read)
  return { picture, real }
}
