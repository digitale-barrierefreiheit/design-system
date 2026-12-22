/**
 * The check mark as browsers paint it, for the tests in every engine. Its computed styles say which shape
 * the page asks for; only a picture shows what people see. On 2026-12-22 every style was right while the
 * fill of the checkbox showed through a hole in the middle of the mark, wherever its size was no whole and
 * even number of pixels, such as at a text size of 17 px.
 *
 * @module
 */
import { expect, type Browser, type Page } from '@playwright/test'
import { checkMarkLine, type Point } from './check-mark-line'
import { openWithStyles } from './samples'

/** A point beside another one: so many units along a direction and so many across it. */
const beside = ([x, y]: Point, [dx, dy]: Point, along: number, across: number): Point => [
  x + along * dx - across * dy,
  y + along * dy + across * dx,
]

/** The direction from one point to another, one unit long. */
const direction = ([x1, y1]: Point, [x2, y2]: Point): Point => {
  const length = Math.hypot(x2 - x1, y2 - y1)
  return [(x2 - x1) / length, (y2 - y1) / length]
}

/**
 * Reads from a picture of a checked checkbox how much of the color of its mark each point has.
 *
 * @param page - A page with one checked checkbox.
 * @param points - Points on the grid of the drawing.
 * @returns A share for each: 1 on the mark, 0 on the fill around it.
 */
async function shares(page: Page, points: Point[]): Promise<number[]> {
  const box = page.locator('.field-checkbox')
  const picture = await box.screenshot()
  return box.evaluate(
    async (element, { data, points }) => {
      const bytes = await (await fetch(`data:image/png;base64,${data}`)).blob()
      const bitmap = await createImageBitmap(bytes)
      const canvas = document.createElement('canvas')
      canvas.width = bitmap.width
      canvas.height = bitmap.height
      const context = canvas.getContext('2d')!
      context.drawImage(bitmap, 0, 0)
      const unit = (element.getBoundingClientRect().width * devicePixelRatio) / 24
      const red = ([x, y]: number[]) =>
        context.getImageData(Math.floor(x * unit), Math.floor(y * unit), 1, 1).data[0]
      // The corner of the box, inside its frame, shows the fill alone.
      const fill = red([3.5, 3.5])
      const mark = Number(getComputedStyle(element, '::before').borderTopColor.match(/\d+/)![0])
      return points.map((point) => (red(point) - fill) / (mark - fill))
    },
    { data: picture.toString('base64'), points },
  )
}

/**
 * Checks what a browser paints for a checked checkbox: the line of the drawing, as thick as there and round
 * at both ends, and at every size without a hole.
 *
 * @param browser - The browser.
 * @param baseURL - Where the manual is served.
 */
export async function checkPaintedMark(
  browser: Browser,
  baseURL: string | undefined,
): Promise<void> {
  const { points, radius } = checkMarkLine()
  const [start, corner, end] = points
  const strokes = [
    { from: corner, to: start },
    { from: corner, to: end },
  ]
  const axis = strokes.flatMap(({ from, to }) =>
    Array.from({ length: 21 }, (_, step): Point => {
      const share = step / 20
      return [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share]
    }),
  )
  // A quarter of a unit inside and outside the edge: at four pixels a CSS px, one pixel each.
  const [inside, outside] = [radius - 0.25, radius + 0.25]
  const painted: Record<string, Point[]> = { 'on its line': axis }
  const bare: Record<string, Point[]> = {}
  for (const [name, { from, to }] of [
    ['short', strokes[0]],
    ['long', strokes[1]],
  ] as const) {
    const way = direction(from, to)
    const middle: Point = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
    painted[`at both edges of the ${name} stroke`] = [
      beside(middle, way, 0, inside),
      beside(middle, way, 0, -inside),
    ]
    bare[`beside the ${name} stroke`] = [
      beside(middle, way, 0, outside),
      beside(middle, way, 0, -outside),
    ]
    painted[`at the end of the ${name} stroke`] = [beside(to, way, inside, 0)]
    bare[`beyond the end of the ${name} stroke`] = [beside(to, way, outside, 0)]
    // A square end would fill these two corners.
    bare[`in the corners of the end of the ${name} stroke`] = [
      beside(to, way, inside, inside),
      beside(to, way, inside, -inside),
    ]
  }
  const open = async (textSize: number, deviceScaleFactor: number) => {
    const page = await browser.newPage({
      baseURL,
      colorScheme: 'light',
      deviceScaleFactor,
      viewport: { width: 320, height: 240 },
    })
    await openWithStyles(
      page,
      `<style>html { font-size: ${textSize}px }</style>
      <input class="field-checkbox" type="checkbox" checked aria-label="Test"
        style="position: absolute; inset: 24px auto auto 24px; margin: 0">`,
    )
    return page
  }

  const page = await open(16, 4)
  for (const [where, list] of Object.entries(painted)) {
    for (const share of await shares(page, list)) {
      expect(share, `the check mark is painted ${where}`).toBeGreaterThan(0.75)
    }
  }
  for (const [where, list] of Object.entries(bare)) {
    for (const share of await shares(page, list)) {
      expect(share, `nothing is painted ${where}`).toBeLessThan(0.25)
    }
  }
  await page.close()

  // Text sizes that people choose in their browser, and the scaling of a screen or a zoomed page.
  for (const [textSize, scale] of [
    [17, 1],
    [18, 1],
    [19, 1],
    [21, 1],
    [17, 2],
    [16, 0.8],
    [16, 0.9],
    [16, 1.1],
  ]) {
    const small = await open(textSize, scale)
    // Away from both ends, where a small picture blurs the edge. A pixel in the hole showed a fifth of the
    // color of the mark at most, one that the edge crosses shows two thirds.
    const line = await shares(small, axis.slice(0, 18).concat(axis.slice(21, 39)))
    expect(
      Math.min(...line),
      `no hole in the check mark at ${textSize} px text and a scaling of ${scale}`,
    ).toBeGreaterThan(0.5)
    await small.close()
  }
}
