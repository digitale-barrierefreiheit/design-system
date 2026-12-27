/**
 * Notices that appear while people use a page (docs/komponenten/notice.md, D-081): after an action they
 * come into view with the script that the page prints, together with the button or the field that has
 * started it, clear of a bar that stays at the edge of the window, and never when people have already gone
 * on to something else. Keys that move nothing and zooming are no such thing. A notice whose own button
 * starts the next attempt shows its new title, also in a window lower than the notice; when the attempt
 * succeeds, the focus goes back to where people were before, and the next notice comes into view with it. When an
 * entry disappears together with the button that has deleted it, the focus goes to the heading above the notice.
 *
 * And the picture of all five kinds in dark mode shows their surfaces to people who read in light mode (D-095),
 * and people who have asked their device for more contrast see a frame around every notice (D-103).
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { luminance, painted, ratio } from './contrast'
import {
  checkAnsweredDialog,
  checkDeletedEntry,
  checkNoticeIntoView,
  checkRetriedNotice,
  checkReturnedFocus,
} from './notice-into-view'

test('the script of the page brings a notice into view after an action, and leaves the page alone when people have gone on', ({
  page,
}) => checkNoticeIntoView(page))

test('a notice whose own button starts the next attempt shows its new title, also in a window lower than the notice', ({
  page,
}) => checkRetriedNotice(page))

test('when the button in a notice has succeeded, the focus goes back and the next notice comes into view', ({
  page,
}) => checkReturnedFocus(page))

test('a notice takes the place of a deleted entry and the focus, and brings both back', ({
  page,
}) => checkDeletedEntry(page))

test('after an answered dialog the notice comes into view with the button that has opened it', ({
  page,
}) => checkAnsweredDialog(page))

test('the page shows the notices of dark mode in light mode too, but not on paper or in contrast themes, which have colors of their own', async ({
  page,
}) => {
  const surfacesOf = (selector: string): Promise<string[]> =>
    page
      .locator(`${selector} .notice`)
      .evaluateAll((notices) => notices.map((notice) => getComputedStyle(notice).backgroundColor))
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/komponenten/notice')
  const picture = page.locator('.example-mode-colors')
  const all = page.locator('figure').filter({ hasText: 'Die fünf Arten untereinander' })
  await all.evaluate((figure) => (figure.id = 'all-kinds'))
  const dark = await surfacesOf('#all-kinds')
  expect(new Set(dark).size, 'a surface of its own for every kind').toBe(5)
  expect(await surfacesOf('.example-mode-colors')).toEqual(dark)

  await page.emulateMedia({ colorScheme: 'light' })
  expect(await surfacesOf('.example-mode-colors'), 'in light mode').toEqual(dark)
  expect(await surfacesOf('#all-kinds')).not.toEqual(dark)
  await expect(picture).toBeVisible()
  await page.emulateMedia({ colorScheme: 'light', forcedColors: 'active' })
  await expect(picture).toBeHidden()
  await page.emulateMedia({ media: 'print', forcedColors: 'none' })
  await expect(picture).toBeHidden()
})

for (const [mode, options] of [
  ['light mode', { colorScheme: 'light' }],
  ['dark mode', { colorScheme: 'dark' }],
  ['print', { media: 'print' }],
] as const) {
  test(`with more contrast, a thin frame in the color of its bar shows where every notice ends, in ${mode}`, async ({
    page,
  }) => {
    /** The lines around every notice that shows: their widths from the top on, and their colors. */
    const lines = () =>
      page.locator('main .notice:visible').evaluateAll((notices) =>
        notices.map((notice) => {
          const style = getComputedStyle(notice)
          const sides = ['top', 'right', 'bottom', 'left']
          return {
            widths: sides.map((side) => style.getPropertyValue(`border-${side}-width`)),
            colors: sides.map((side) => style.getPropertyValue(`border-${side}-color`)),
            surface: style.backgroundColor,
          }
        }),
      )
    await page.emulateMedia({ ...options, contrast: 'no-preference' })
    await page.goto('/komponenten/notice')
    const usual = await lines()
    expect(usual.length, 'notices of every kind').toBeGreaterThan(5)
    for (const { widths } of usual)
      expect(widths, 'only the bar').toEqual(['0px', '0px', '0px', '4px'])

    await page.emulateMedia({ ...options, contrast: 'more' })
    const framed = await lines()
    expect(framed).toHaveLength(usual.length)
    for (const { widths, colors, surface } of framed) {
      expect(widths, 'the bar and a thin line').toEqual(['1px', '1px', '1px', '4px'])
      expect(new Set(colors).size, 'one color').toBe(1)
      const line = luminance(await painted(page, [colors[0]]))
      const inside = luminance(await painted(page, [surface]))
      expect(ratio(line, inside), 'against its surface').toBeGreaterThanOrEqual(4.5)
    }
  })
}
