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

/**
 * An element of the column: where it stands in the room for its content, where each line of its own words stands, and how
 * its pseudo-elements are placed.
 */
export interface Part {
  part: string
  box: number[]
  words: number[][]
  before: string[]
  after: string[]
}

/**
 * Reads the picture in a wide window, and then the same markup in a narrow one, in a column as wide as that of
 * the picture but without its classes, so that only the real rules shape it.
 *
 * @param page - The page.
 * @param route - The page of the component.
 * @param options - `which` of these columns, where the page has several, and the width of the `window` that the
 * picture shows, in rem: one of 19 rem where the picture only says „narrower than 20 rem“.
 * @returns The parts of the picture and those of the real thing, in the order of the document, and the `width` that
 * the picture leaves for them.
 */
export async function narrowPicture(
  page: Page,
  route: string,
  { which = 0, window = 19 }: { which?: number; window?: number } = {},
): Promise<{ picture: Part[]; real: Part[]; width: number }> {
  const read = (column: Element) => {
    // Without the room between the text and the edges of a pictured window.
    const { paddingLeft, paddingTop } = getComputedStyle(column)
    const edge = column.getBoundingClientRect()
    const origin = { x: edge.x + parseFloat(paddingLeft), y: edge.y + parseFloat(paddingTop) }
    const place = (element: Element, pseudo: string) => {
      const { content, top, left, bottom, width, height, marginInline } = getComputedStyle(
        element,
        pseudo,
      )
      return content === 'none' ? [] : [top, left, bottom, width, height, marginInline]
    }
    const range = document.createRange()
    const fromOrigin = ({ x, y, width, height }: DOMRect) =>
      [x - origin.x, y - origin.y, width, height].map((value) => Math.round(value))
    const words = (element: Element) =>
      [...element.childNodes]
        .filter((node) => node instanceof Text && node.data.trim())
        .flatMap((node) => {
          range.selectNodeContents(node)
          return [...range.getClientRects()].map(fromOrigin)
        })
    return [...column.querySelectorAll('*')]
      .filter((element) => element.localName !== 'option')
      .map((element) => ({
        part: element.className || element.localName,
        box: fromOrigin(element.getBoundingClientRect()),
        words: words(element),
        before: place(element, '::before'),
        after: place(element, '::after'),
      }))
  }
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(route)
  const column = page.locator(PICTURE).nth(which)
  const picture = await column.evaluate(read)
  const width = await column.evaluate((element) => {
    const { paddingLeft, paddingRight } = getComputedStyle(element)
    return element.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
  })
  await page.setViewportSize({ width: window * 16, height: 900 })
  await page.goto(route)
  await column.evaluate((element, width) => {
    const { style } = element as HTMLElement
    // The picture of a phone at 200 % text draws its words in the form that the typeface gives to large ones.
    style.fontVariationSettings = getComputedStyle(element).fontVariationSettings
    // Out of the example, whose room at the sides would make the column narrower still.
    style.inlineSize = `${width}px`
    element.className = 'copy-of-the-picture'
    document.querySelector('main')!.append(element)
  }, width)
  const real = await page.locator('.copy-of-the-picture').evaluate(read)
  return { picture, real, width }
}
