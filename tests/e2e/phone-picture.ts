/**
 * Pictures of a phone in the manual (`.demo-phone`, docs/.vitepress/theme/manual.css), one with text of the usual size
 * and one with text twice as large, beside the same content in a real window of such a phone.
 *
 * @module
 */
import type { Page, PlaywrightWorkerArgs } from '@playwright/test'
import { setTextSize } from './reader-settings'
import { openWithStyles } from './samples'

/** The width of the phone, and how high its window is: without the bars of a browser, and with them. */
const WIDTH = 392
const HEIGHTS = [848, 704]

/**
 * Where the parts of an element stand, measured from the first of them, and how large they are: of a title that opens
 * something only its words, because nobody sees the room around them.
 */
const readParts = (page: Page, element: string, parts: string) =>
  page.locator(element).evaluate((node, parts) => {
    const all = [...node.querySelectorAll(parts)].map((part) => {
      if (!part.matches('summary')) return part.getBoundingClientRect()
      const words = document.createRange()
      words.selectNodeContents(part)
      return words.getBoundingClientRect()
    })
    return all.map((at) => [at.left - all[0].left, at.top - all[0].top, at.width, at.height])
  }, parts)

/**
 * Compares the two phones of a figure with real windows of the same size: everything that the reader looks at has to
 * stand at the same place and be equally large.
 *
 * @param browsers - The fixture `playwright` of the test.
 * @param baseURL - Where the build is served.
 * @param figure - What stands in the stage of the figure.
 * @param parts - A selector for the parts to compare.
 * @param options - Whether the device asks for more contrast, styles that the real page needs in addition, and what it has
 * in the place of a part that only a picture has, such as the title of the page.
 * @returns How many parts were compared, and a line for each difference of a pixel or more.
 */
export async function comparePhones(
  browsers: PlaywrightWorkerArgs['playwright'],
  baseURL: string | undefined,
  figure: string,
  parts: string,
  {
    contrast,
    style = '',
    asOnPage = (html) => html,
  }: {
    contrast?: 'more' | 'no-preference'
    style?: string
    asOnPage?: (html: string) => string
  } = {},
): Promise<{ count: number; faults: string[] }> {
  // Without this, Chromium on Linux rounds the width of every letter to whole pixels.
  const browser = await browsers.chromium.launch({ args: ['--font-render-hinting=none'] })
  const page = await browser.newPage({ baseURL, contrast })
  await page.setViewportSize({ width: 1280, height: 900 })
  await openWithStyles(
    page,
    `<main style="padding: 24px 16px"><figure class="example" style="max-inline-size: 700px"><div class="example-stage" inert>${figure}</div></figure></main>`,
  )
  const phones = await page.locator('.demo-phone').evaluateAll((windows) =>
    windows.map((window) => {
      const { width, height } = window.getBoundingClientRect()
      return { width: 2 * width, height: 2 * height, html: window.firstElementChild!.outerHTML }
    }),
  )
  const faults = phones.flatMap(({ width, height }, index) =>
    width === WIDTH && HEIGHTS.includes(height) ? [] : [`phone ${index}: ${width} × ${height} px`],
  )
  const drawn = [
    await readParts(page, '.demo-phone:not(.demo-phone-doubled)', parts),
    await readParts(page, '.demo-phone-doubled', parts),
  ]
  for (const [index, { width, height, html }] of phones.entries()) {
    const text = 16 * (index + 1)
    await setTextSize(page, text)
    await page.setViewportSize({ width, height })
    // With the side margin of a real page.
    await openWithStyles(
      page,
      `<style>${style}</style><main class="page-content" style="padding-block: 24px">${asOnPage(html)}</main>`,
    )
    const real = await readParts(page, 'main', parts)
    if (real.length !== drawn[index].length) faults.push(`${text} px text: ${real.length} parts`)
    for (const [part, box] of real.entries())
      for (const [side, value] of box.entries()) {
        const apart = 2 * drawn[index][part][side] - value
        const what = ['from the start', 'from the top', 'wide', 'high'][side]
        if (Math.abs(apart) >= 1)
          faults.push(
            `${text} px text, part ${part}: ${apart.toFixed(1)} px more ${what} than ${value}`,
          )
      }
  }
  await browser.close()
  return { count: drawn[0].length, faults }
}
