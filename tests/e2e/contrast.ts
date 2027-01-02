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

/** Colors of two pictures that are at most this far apart, of 255, look the same to everybody. */
export const LOOKS_THE_SAME = 4

/**
 * Compares two pictures of one place, point by point. A test never asks for equal files: at the round edge of
 * the knob of a switch, Chrome 160 paints one point as 20 or as 19, depending on how much of the page it paints
 * anew (seen in 11 of 2,400 pictures on 2026-12-25).
 *
 * @param page - A page of the browser, which reads the pictures.
 * @param one - A picture, as `page.screenshot()` returns it.
 * @param other - Another one, as large.
 * @returns The largest difference in red, green or blue at any point, from 0 to 255.
 */
export async function farthestApart(page: Page, one: Buffer, other: Buffer): Promise<number> {
  return page.evaluate(
    async (files) => {
      const [a, b] = await Promise.all(
        files.map(async (data) => {
          const bitmap = await createImageBitmap(
            await (await fetch(`data:image/png;base64,${data}`)).blob(),
          )
          const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
          context.drawImage(bitmap, 0, 0)
          return context.getImageData(0, 0, bitmap.width, bitmap.height)
        }),
      )
      if (a.width !== b.width || a.height !== b.height) throw new Error('not of one size')
      return a.data.reduce((most, value, i) => Math.max(most, Math.abs(value - b.data[i])), 0)
    },
    [one.toString('base64'), other.toString('base64')],
  )
}

/**
 * Compares two pictures of the same words where the first one shows letters, for what must not cover them, such as the
 * focus ring of something beside them.
 *
 * @param page - A page of the browser, in which they are compared.
 * @param before - The words as they stand there, on one color.
 * @param after - The same place later.
 * @returns How far the farthest pixel of a letter is from what it was, from 0 to 255.
 */
export async function changedLetters(page: Page, before: Buffer, after: Buffer): Promise<number> {
  return page.evaluate(
    async (pictures) => {
      const [one, other] = await Promise.all(
        pictures.map(async (picture) => {
          const image = await createImageBitmap(await (await fetch(picture)).blob())
          const canvas = new OffscreenCanvas(image.width, image.height)
          const context = canvas.getContext('2d')!
          context.drawImage(image, 0, 0)
          return context.getImageData(0, 0, image.width, image.height).data
        }),
      )
      // The ground is the color that most pixels have.
      const count = new Map<number, number>()
      const colorAt = (data: Uint8ClampedArray, at: number) =>
        (data[at] << 16) | (data[at + 1] << 8) | data[at + 2]
      for (let at = 0; at < one.length; at += 4)
        count.set(colorAt(one, at), (count.get(colorAt(one, at)) ?? 0) + 1)
      const [ground] = [...count].reduce((most, next) => (next[1] > most[1] ? next : most))
      const apart = (a: number, b: number) =>
        Math.max(
          ...[16, 8, 0].map((shift) => Math.abs(((a >> shift) & 255) - ((b >> shift) & 255))),
        )
      let farthest = 0
      for (let at = 0; at < one.length; at += 4)
        if (apart(colorAt(one, at), ground) > 40)
          farthest = Math.max(farthest, apart(colorAt(one, at), colorAt(other, at)))
      return farthest
    },
    [before, after].map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
  )
}

/**
 * Counts the pixels of two pictures of one place whose colors have a contrast of at least 3 : 1, for the area of a focus
 * indicator (2.4.13).
 *
 * @param page - A page of the browser, in which they are compared.
 * @param before - The place without the focus, as `page.screenshot()` returns it.
 * @param after - The same place with the focus, as large.
 * @returns The area in px².
 */
export async function changedArea(page: Page, before: Buffer, after: Buffer): Promise<number> {
  return page.evaluate(
    async (pictures) => {
      const [one, other] = await Promise.all(
        pictures.map(async (picture) => {
          const image = await createImageBitmap(await (await fetch(picture)).blob())
          const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
          context.drawImage(image, 0, 0)
          return context.getImageData(0, 0, image.width, image.height).data
        }),
      )
      const light = (data: Uint8ClampedArray, at: number) => {
        const [r, g, b] = [0, 1, 2].map((channel) => {
          const c = data[at + channel] / 255
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05
      }
      let area = 0
      for (let at = 0; at < one.length; at += 4) {
        const [a, b] = [light(one, at), light(other, at)]
        if (Math.max(a, b) / Math.min(a, b) >= 3) area += 1
      }
      return area
    },
    [before, after].map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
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
