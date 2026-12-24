/**
 * Contrast of colors that the browser computed, as WCAG 2.2 measures it, for the tests that compare
 * the states of a control with each other and with the page.
 *
 * Computed colors come in many forms – a tint mixed with `color-mix()` comes back as
 * `oklab(… / 0.08)` – and a transparent color shows only over what lies below it. So the browser
 * paints the layers on a canvas, as it composes them on the page, and the tests measure the pixel.
 *
 * @module
 */
import type { Page } from '@playwright/test'

/**
 * Reads colors as the page computes them: roles, such as `var(--dbf-color-role-text)`, or system
 * colors, such as `Highlight`.
 *
 * @param page - The page.
 * @param values - The colors to read.
 * @returns Each as `rgb(…)`.
 */
export async function computed(page: Page, values: string[]): Promise<string[]> {
  return page.evaluate((list) => {
    const probe = document.createElement('span')
    document.body.append(probe)
    const read = list.map((value) => {
      probe.style.color = value
      return getComputedStyle(probe).color
    })
    probe.remove()
    return read
  }, values)
}

/**
 * Paints colors over each other in the browser, the first at the bottom, and reads the result.
 *
 * @param page - A page of the browser.
 * @param layers - Computed colors, from the page up to the color to measure; the first is opaque.
 * @returns The painted color as `rgb(r, g, b)`.
 */
export async function painted(page: Page, layers: string[]): Promise<string> {
  return page.evaluate((colors) => {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    const context = canvas.getContext('2d')!
    for (const color of colors) {
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
    }
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    return `rgb(${r}, ${g}, ${b})`
  }, layers)
}

/**
 * Reads colors from the screen: what the window shows at some points, with frames, shadows and rings, which
 * no computed color places.
 *
 * @param page - The page.
 * @param points - Points in CSS px from the upper left corner of the window.
 * @returns Each as `rgb(r, g, b)`.
 */
export async function shownAt(page: Page, points: { x: number; y: number }[]): Promise<string[]> {
  const image = (await page.screenshot()).toString('base64')
  return page.evaluate(
    async ({ data, places }) => {
      const bitmap = await createImageBitmap(
        await (await fetch(`data:image/png;base64,${data}`)).blob(),
      )
      const canvas = document.createElement('canvas')
      canvas.width = bitmap.width
      canvas.height = bitmap.height
      const context = canvas.getContext('2d', { willReadFrequently: true })!
      context.drawImage(bitmap, 0, 0)
      const scale = bitmap.width / innerWidth
      return places.map(({ x, y }) => {
        const [r, g, b] = context.getImageData(
          Math.floor(x * scale),
          Math.floor(y * scale),
          1,
          1,
        ).data
        return `rgb(${r}, ${g}, ${b})`
      })
    },
    { data: image, places: points },
  )
}

/**
 * Relative luminance of an opaque color `rgb(r, g, b)`.
 *
 * @param color - An opaque color in `rgb()`, as `painted` returns it.
 * @returns The luminance (WCAG 2.2).
 * @throws {Error} For any other form, which would be measured wrong: paint it first.
 */
export function luminance(color: string): number {
  const match = /^rgba?\(\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*1)?\s*\)$/.exec(color)
  if (!match) throw new Error(`Not an opaque rgb() color, paint it first: ${color}`)
  const [lr, lg, lb] = match.slice(1, 4).map((channel) => {
    const c = Number(channel) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}

/**
 * Contrast of two luminances.
 *
 * @param a - A luminance.
 * @param b - Another luminance.
 * @returns The ratio, at least 1.
 */
export function ratio(a: number, b: number): number {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}
