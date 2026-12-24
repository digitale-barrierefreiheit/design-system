/**
 * Where a sign behind or before words is painted. CSS draws it in a pseudo-element, which a page cannot
 * measure, so the words are made transparent for a moment, and a picture shows what is left. Their color
 * stays, because a sign often takes it.
 *
 * @module
 */
import type { Locator } from '@playwright/test'

/** A box in CSS px, from the upper start corner of the window. */
export type Box = { left: number; right: number; top: number; bottom: number }

/** The words of an element are hidden through this attribute, its pseudo-elements stay as they are. */
const HIDDEN = 'data-test-words-hidden'

/**
 * Finds what an element paints besides its words, its surface and its frame.
 *
 * @param element - An element in the window with a sign.
 * @param around - How far around the element to look too, in px, where nothing else stands there.
 * @returns The box around everything painted, or nothing where only words are.
 */
export async function paintedSign(element: Locator, around = 0): Promise<Box | undefined> {
  const page = element.page()
  const style = await page.addStyleTag({
    content: `[${HIDDEN}], [${HIDDEN}] * {
      -webkit-text-fill-color: transparent !important;
      background-color: transparent !important;
      border-color: transparent !important;
      text-decoration-color: transparent !important;
      box-shadow: none !important;
      outline: none !important;
      transition: none !important;
    }`,
  })
  await element.evaluate((node, name) => node.setAttribute(name, ''), HIDDEN)
  const { x, y, width, height } = (await element.boundingBox())!
  // Inside its edge, where the line of a row next to it begins.
  const clip = {
    x: Math.ceil(x) - around,
    y: Math.ceil(y) - around,
    width: Math.floor(width) - 1 + 2 * around,
    height: Math.floor(height) - 1 + 2 * around,
  }
  const picture = (await page.screenshot({ clip })).toString('base64')
  await element.evaluate((node, name) => node.removeAttribute(name), HIDDEN)
  await style.evaluate((node: Element) => node.remove())
  const ink = await page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(
      await (await fetch(`data:image/png;base64,${data}`)).blob(),
    )
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    const context = canvas.getContext('2d', { willReadFrequently: true })!
    context.drawImage(bitmap, 0, 0)
    const { data: pixels } = context.getImageData(0, 0, canvas.width, canvas.height)
    const differs = (index: number): boolean =>
      [0, 1, 2].some((channel) => Math.abs(pixels[index + channel] - pixels[channel]) > 40)
    let box: { left: number; right: number; top: number; bottom: number } | undefined
    for (let row = 0; row < canvas.height; row++) {
      for (let column = 0; column < canvas.width; column++) {
        if (!differs((row * canvas.width + column) * 4)) continue
        box ??= { left: column, right: column, top: row, bottom: row }
        box.left = Math.min(box.left, column)
        box.right = Math.max(box.right, column)
        box.bottom = row
      }
    }
    return box && { ...box, scale: devicePixelRatio }
  }, picture)
  return (
    ink && {
      left: clip.x + ink.left / ink.scale,
      right: clip.x + (ink.right + 1) / ink.scale,
      top: clip.y + ink.top / ink.scale,
      bottom: clip.y + (ink.bottom + 1) / ink.scale,
    }
  )
}

/**
 * Measures the last or the first word of an element, without its pseudo-elements.
 *
 * @param element - An element with words.
 * @param end - Which word.
 * @returns Its box, at the height of its letters' line.
 */
export async function wordBox(element: Locator, end: 'first' | 'last'): Promise<Box> {
  return element.evaluate((node, which) => {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    const texts: Text[] = []
    while (walker.nextNode())
      if (walker.currentNode.textContent?.trim()) texts.push(walker.currentNode as Text)
    const text = which === 'first' ? texts[0] : texts.at(-1)!
    const words = [...text.data.matchAll(/\S+/g)]
    const word = which === 'first' ? words[0] : words.at(-1)!
    const range = document.createRange()
    range.setStart(text, word.index)
    range.setEnd(text, word.index + word[0].length)
    const rects = [...range.getClientRects()]
    const { left, right, top, bottom } = which === 'first' ? rects[0] : rects.at(-1)!
    return { left, right, top, bottom }
  }, end)
}
