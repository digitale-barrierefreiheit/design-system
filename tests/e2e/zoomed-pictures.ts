/**
 * What the pictures of the manual draw larger or smaller than it is laid out (`zoom`): a wide page that shrinks to its
 * column, the window of a phone with text twice as large. Safari counts the unit `cqi` twice in there. Whatever took a
 * measure from it was wrong in that engine alone: the end of a code was cut off, and the arrows of a Carousel stood far
 * from the middle of its picture. So every measure that a rule gives there has to be the one that Chromium takes.
 *
 * @module
 */
import { expect, type Page, type PlaywrightWorkerArgs } from '@playwright/test'
import { ROUTES } from './routes'

/** The classes of the manual that draw such a picture (docs/.vitepress/theme/manual.css). */
const DRAWN = /demo-wide-page|demo-page-on-phone|demo-phone-doubled|badge-parts/

/**
 * Measures from rules. Heights and widths differ everywhere, because each engine has its own widths of letters, and so
 * does a margin that takes what is left of a row (`auto`).
 */
const MEASURES = [
  'font-size',
  'line-height',
  'letter-spacing',
  'word-spacing',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'margin-top',
  'margin-right',
  'margin-bottom',
  'margin-left',
  'column-gap',
  'row-gap',
  'min-width',
  'max-width',
  'min-height',
  'max-height',
  'flex-basis',
]

/** Every measure of everything in such pictures, each with the place that it belongs to. */
const read = (page: Page): Promise<[string, number][]> =>
  page.evaluate(async (measures) => {
    await document.fonts.ready
    const isDrawn = (element: Element) => !['', '1'].includes(getComputedStyle(element).zoom)
    return [...document.querySelectorAll('main *')].filter(isDrawn).flatMap((drawn, index) =>
      [drawn, ...drawn.querySelectorAll('*')].flatMap((element, at) => {
        const style = getComputedStyle(element)
        const name = `picture ${index + 1}, element ${at} (${[element.localName, ...element.classList].join('.')})`
        // Firefox cannot say which margin that is. One engine is enough: no number differs from a missing one.
        const isAuto = (measure: string) =>
          element.computedStyleMap?.().get(measure)?.toString() === 'auto'
        return measures.map((measure): [string, number] => [
          `${measure} of ${name}`,
          isAuto(measure) ? NaN : parseFloat(style.getPropertyValue(measure)),
        ])
      }),
    )
  }, MEASURES)

/**
 * Compares the measures in all such pictures with those that Chromium takes, in a wide window and in that of a phone.
 *
 * @param page - A page of another engine.
 * @param browsers - The fixture `playwright` of the test.
 * @param baseURL - Where the build is served.
 */
export async function checkZoomedPictures(
  page: Page,
  browsers: PlaywrightWorkerArgs['playwright'],
  baseURL: string | undefined,
): Promise<void> {
  const chromium = await browsers.chromium.launch()
  const other = await chromium.newPage({ baseURL })
  const faults: string[] = []
  const routes: string[] = []
  try {
    for (const route of ROUTES) {
      if (!DRAWN.test(await (await page.request.get(route)).text())) continue
      routes.push(route)
      for (const width of [1280, 392]) {
        const [found, expected] = await Promise.all(
          [page, other].map(async (one) => {
            await one.setViewportSize({ width, height: 900 })
            await one.goto(route)
            return read(one)
          }),
        )
        expect(found.length, `${route}, ${width} px: pictures drawn with zoom`).toBeGreaterThan(0)
        expect(found.length, `${route}, ${width} px: the same elements`).toBe(expected.length)
        for (const [index, [what, measure]] of found.entries()) {
          const own = expected[index][1]
          if (Math.abs(measure - own) > Math.max(1, 0.04 * Math.abs(own)))
            faults.push(`${route}, ${width} px: ${what} is ${measure} px, in Chromium ${own} px`)
        }
      }
    }
  } finally {
    await chromium.close()
  }
  expect(routes).toContain('/komponenten/carousel')
  expect(faults).toEqual([])
}
