/**
 * Where the letters in a field are painted. No page can measure that: the characters of an `<input>` have no boxes of
 * their own, and the box of a line says nothing about where in it a digit stands or in which order a browser shows the
 * characters.
 *
 * @module
 */
import type { Page } from '@playwright/test'

/** A part of the window, in CSS px. */
interface Part {
  x: number
  y: number
  width: number
  height: number
}

/** How far the letters are from the upper and the lower edge of a part, and how high they are, in CSS px. */
interface Ink {
  above: number
  below: number
  height: number
}

/**
 * Looks for dark letters on a light ground.
 *
 * @param page - A page in light mode.
 * @param part - Where to look: inside a frame, without the caret and without a symbol.
 * @param columns - How many columns count, from the first letter on. All of them if left out.
 * @returns Where the letters are painted.
 * @throws {Error} If there are none, or a test would measure an empty field.
 */
export async function inkIn(page: Page, part: Part, columns = Infinity): Promise<Ink> {
  const picture = (await page.screenshot({ clip: part, scale: 'css' })).toString('base64')
  const ink = await page.evaluate(
    async ({ picture, columns }) => {
      const image = await createImageBitmap(
        await (await fetch(`data:image/png;base64,${picture}`)).blob(),
      )
      const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
      context.drawImage(image, 0, 0)
      const { data } = context.getImageData(0, 0, image.width, image.height)
      const isInk = (left: number, top: number) => data[4 * (top * image.width + left)] < 140
      const all = (count: number) => Array.from({ length: count }, (_, index) => index)
      const first = all(image.width).find((left) =>
        all(image.height).some((top) => isInk(left, top)),
      )
      if (first === undefined) return
      const rows = all(image.height).filter((top) =>
        all(image.width)
          .slice(first, first + columns)
          .some((left) => isInk(left, top)),
      )
      const [top, bottom] = [rows[0], rows.at(-1)!]
      return { above: top, below: image.height - 1 - bottom, height: bottom - top + 1 }
    },
    // A number without an end does not get through to the page.
    { picture, columns: Math.min(columns, 10_000) },
  )
  if (!ink) throw new Error(`No letters in ${JSON.stringify(part)}`)
  return ink
}
