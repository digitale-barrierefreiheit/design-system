/**
 * The focus ring of D-021 as people see it: a dark line right at the element and a yellow one around it, in this order
 * in light and in dark mode. The dark line keeps the yellow one apart from a light blue button, whose edge it would
 * blur otherwise. In dark mode the yellow line is the one that stands out from the page, so the outline draws it
 * there, as it draws the dark one in light mode: a shadow stays open where a link wraps, and an outline runs around
 * all lines of it. The title of a card is one box, so that one ring holds all of its lines and covers no letter.
 *
 * Computed colors say nothing about what covers a ring or leaves a gap in it, so the tests look at the picture.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { farthestApart, shownAt } from './contrast'
import { openWithStyles } from './samples'

/** Neutral 950 and the yellow of the logo, the two lines of the ring. */
const DARK_LINE = 'rgb(24, 25, 27)'
const YELLOW_LINE = 'rgb(252, 234, 16)'

/** The middle of either line, measured from the element. */
const LINES = { dark: 1.5, yellow: 4.5 }

/** One of every element that takes the ring, on the background of the page. */
const CONTROLS = `<main class="prose" style="display: grid; gap: 2rem; justify-items: start; padding: 2rem">
  <button class="button" type="button">Entwurf speichern</button>
  <button class="button-secondary" type="button">Entwurf ansehen</button>
  <button class="button-quiet" type="button">Entwurf löschen</button>
  <a class="call-to-action" href="/marke/farben">Farben finden</a>
  <label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Fett</label>
  <label class="field-choice"><input type="checkbox" checked>Untertitel</label>
  <label class="field-choice"><input type="radio" checked>Kalender</label>
  <label class="switch"><input class="switch-control" type="checkbox" role="switch" checked>Untertitel</label>
  <div class="field"><label class="field-label" for="name">Name</label><input class="field-input" id="name" value="Kim"></div>
  <details class="disclosure"><summary class="disclosure-title">Was ist Audiodeskription?</summary></details>
  <div class="link-list" role="list"><li><a href="/marke/logo">Logo</a></li></div>
</main>`

/** The box to which the ring belongs: the element with the focus, or the label or box that draws the ring for it. */
const ringBox = (control: Locator) =>
  control.evaluate((element: HTMLElement) => {
    element.scrollIntoView({ block: 'center', behavior: 'instant' })
    element.focus({ focusVisible: true, preventScroll: true } as FocusOptions)
    const around = [element, element.closest('label'), element.parentElement]
    const drawn = around.find((box) => {
      const style = box && getComputedStyle(box)
      return style && style.outlineStyle === 'solid' && parseFloat(style.outlineWidth) >= 3
    })
    if (!drawn) throw new Error(`no ring around ${element.outerHTML.slice(0, 80)}`)
    const { left, top, right, bottom } = drawn.getBoundingClientRect()
    return {
      left,
      top,
      right,
      bottom,
      name: element.closest('label, a, button, summary, .field')!.textContent!.trim(),
    }
  })

/** Points in the middle of a line of the ring, around the middle of each side, where no corner is round. */
const around = (
  { left, top, right, bottom }: { left: number; top: number; right: number; bottom: number },
  distance: number,
) =>
  [-3, 0, 3].flatMap((step) => {
    const [x, y] = [(left + right) / 2 + step, (top + bottom) / 2 + step]
    return [
      { x, y: top - distance },
      { x, y: bottom + distance },
      { x: left - distance, y },
      { x: right + distance, y },
    ]
  })

const settle = (page: Page) =>
  page.addStyleTag({ content: '*, *::before, *::after { transition: none !important }' })

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode a dark line stands between every control and the yellow line of its focus ring`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await openWithStyles(page, CONTROLS)
    await settle(page)
    const controls = page.locator('main :is(a, button, input, summary)')
    await expect(controls).toHaveCount(11)
    for (const control of await controls.all()) {
      const box = await ringBox(control)
      const dark = around(box, LINES.dark)
      const shown = await shownAt(page, [...dark, ...around(box, LINES.yellow)])
      expect(new Set(shown.slice(0, dark.length)), `${box.name}: right at it`).toEqual(
        new Set([DARK_LINE]),
      )
      expect(new Set(shown.slice(dark.length)), `${box.name}: around that`).toEqual(
        new Set([YELLOW_LINE]),
      )
    }
  })

  test(`in ${colorScheme} mode one ring runs around all lines of a card title that wraps, and nothing of it lies on the words`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.setViewportSize({ width: 390, height: 700 })
    await openWithStyles(
      page,
      `<main class="prose" style="padding: 1.25rem"><ul class="card-list" role="list"><li class="card card-raised"><h2 class="card-title"><a href="/marke/typografie">Schriften für Papier und für Bildschirme</a></h2><p>Text</p></li><li class="card card-raised"><h2 class="card-title"><a href="/marke/farben">Farben</a></h2><p>Text</p></li></ul></main>`,
    )
    await settle(page)
    const link = page.locator('.card-title a').first()
    const words = await link.screenshot()
    const rows = await link.evaluate((element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return [...range.getClientRects()].map(({ top, bottom }) => (top + bottom) / 2)
    })
    expect(rows.length, 'lines of the title').toBeGreaterThan(1)
    const box = await ringBox(link)
    const along = (distance: number) => [
      ...around(box, distance),
      ...rows.flatMap((y) => [
        { x: box.left - distance, y },
        { x: box.right + distance, y },
      ]),
    ]
    const dark = along(LINES.dark)
    const shown = await shownAt(page, [...dark, ...along(LINES.yellow)])
    expect(new Set(shown.slice(0, dark.length)), 'right at the title').toEqual(new Set([DARK_LINE]))
    expect(new Set(shown.slice(dark.length)), 'around that').toEqual(new Set([YELLOW_LINE]))
    expect(await farthestApart(page, words, await link.screenshot()), 'the words').toBe(0)
  })

  test(`in ${colorScheme} mode the line of the ring that stands out runs around both lines of a heading that is a link and wraps`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.setViewportSize({ width: 390, height: 700 })
    await openWithStyles(
      page,
      `<main class="prose" style="padding: 1.25rem"><h2><a href="/marke/typografie">Schriften für Papier und für Bildschirme</a></h2><p>Text</p></main>`,
    )
    await settle(page)
    const link = page.locator('h2 a')
    const rows = await link.evaluate((element: HTMLElement) => {
      element.focus({ focusVisible: true } as FocusOptions)
      return [...element.getClientRects()].map(({ left, right, top, bottom }) => ({
        left,
        right,
        middle: (top + bottom) / 2,
      }))
    })
    expect(rows.length, 'lines of the heading').toBeGreaterThan(1)
    const line = colorScheme === 'light' ? 'dark' : 'yellow'
    const ends = rows.flatMap(({ left, right, middle }) => [
      { x: left - LINES[line], y: middle },
      { x: right + LINES[line], y: middle },
    ])
    expect(await shownAt(page, ends), 'both ends of each line').toEqual(
      ends.map(() => (line === 'dark' ? DARK_LINE : YELLOW_LINE)),
    )
  })

  test(`in ${colorScheme} mode nothing covers the ring around the logo in the header, also on a small phone`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 700 })
      await page.goto('/marke/farben')
      await expect(
        page.locator('.manual-header .color-scheme-switch[data-has-script]'),
      ).toBeVisible()
      const { left, right, top, bottom } = await ringBox(page.locator('.manual-logo'))
      const along = Array.from(
        { length: Math.floor((right - left) / 4) },
        (_, step) => left + 2 + step * 4,
      )
      const edges = along.flatMap((x) => [
        { x, y: top - LINES.yellow },
        { x, y: bottom + LINES.yellow },
      ])
      const shown = await shownAt(page, edges)
      expect(new Set(shown), `${width} px`).toEqual(new Set([YELLOW_LINE]))
    }
  })
}
