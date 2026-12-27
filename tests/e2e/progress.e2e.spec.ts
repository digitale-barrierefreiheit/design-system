/**
 * Progress as a component (docs/komponenten/progress.md, D-104).
 *
 * What has to work in every engine stands in progress.ts: the loading sign in the course of time, a region that takes
 * no room while nothing loads, the fill of a bar, also of that of a goal, and the segments of a ring. Here stand what
 * assistive technology gets, the measures and contrasts that the page states, also with more contrast and on the calm
 * band, contrast themes and paper, long words, and that the pictures of the page say what they show.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, ratio, shownAt } from './contrast'
import {
  BAR,
  checkEmptyRegion,
  checkEndOfBar,
  checkGoalBar,
  checkGoalRing,
  checkGoalWords,
  checkLoadEvents,
  checkLoadingSign,
  checkOverlappingLoads,
  checkProgressBar,
  checkTurningRing,
  GOAL,
  REGION,
  RING,
} from './progress'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { openWithStyles } from './samples'

const ROUTE = '/komponenten/progress'

/** The loading sign as the script builds it. */
const LOADING = REGION.replace('></div>', '>Die Termine werden geladen.</div>')

test('the loading sign comes after a second, says more after five, and leaves a sentence for screen readers', ({
  page,
}) => checkLoadingSign(page))

test('one sign stands for everything that loads in its place, until the last of it is there', ({
  page,
}) => checkOverlappingLoads(page))

test('the ring turns for five seconds, and not at all with less motion', ({ page }) =>
  checkTurningRing(page))

test('a region in which nothing loads takes no room, wherever it stands', ({ page }) =>
  checkEmptyRegion(page))

test('the script of a list says when it is there, and gives up after 15 seconds', ({ page }) =>
  checkLoadEvents(page))

test('a bar is filled as far as its value says, also from right to left and on paper', ({ page }) =>
  checkProgressBar(page))

test('at the end of a bar the focus goes on to what stands in its place', ({ page }) =>
  checkEndOfBar(page))

test('the bar of a goal is as full as the goal is near, and full with more', ({ page }) =>
  checkGoalBar(page))

test.describe('with four pixels for one of CSS', () => {
  test.use({ deviceScaleFactor: 4 })

  test('the ring of a goal fills segment by segment, each as a whole', ({ page }) =>
    checkGoalRing(page))
})

test('the words of a goal stay whole, at its bar, beside its ring or below it', ({ page }) =>
  checkGoalWords(page))

test('assistive technology gets the name and the value of a bar, and no picture of a goal', async ({
  page,
}) => {
  await openWithStyles(page, `<main>${LOADING}${BAR}${GOAL}${RING}</main>`)
  const [bar] = await accessibleElements(page, '.progress > .progress-bar')
  expect(bar).toMatchObject({ role: 'progressbar', name: 'Protokoll.pdf wird hochgeladen' })
  // In the words of the page: without them Chrome passes on „12“ and Firefox „60%“. Its protocol leaves the value in
  // words out for every progress bar, so the attribute has to do here; what screen readers get was measured on Linux.
  await expect(page.locator('.progress > .progress-bar')).toHaveAttribute(
    'aria-valuetext',
    (await page.locator('.progress-value').textContent())!,
  )
  // Several of these buttons on a page sound different.
  const [button] = await accessibleElements(page, '.progress > button')
  expect(button.name).toBe('Abbrechen Protokoll.pdf wird hochgeladen')
  const [region] = await accessibleElements(page, '.loading')
  expect(region.role).toBe('status')
  // Every ring, and the bar of a goal, carry nothing but a picture: the words say it.
  await expect(page.locator('.loading > *')).toHaveCount(0)
  await expect(page.getByRole('progressbar')).toHaveCount(1)
  await expect(page.locator('.goal-ring, .goal > .progress-bar')).toHaveCount(2)
  for (const picture of await page.locator('.goal-ring, .goal > .progress-bar').all())
    await expect(picture).toHaveAttribute('aria-hidden', 'true')
  for (const goal of await page.locator('.goal').all())
    expect((await goal.innerText()).replace(/\s+/g, ' ').trim()).toBe(
      '4300 € von 5000 € für die Rampe am Nachbarschaftshaus',
    )
})

/** The box of an element in the window. */
const box = async (element: Locator) => (await element.boundingBox())!

test('Progress keeps the measures that its page states, and grows with the text', async ({
  page,
}) => {
  for (const scale of [1, 2]) {
    await setTextSize(page, 16 * scale)
    await page.setViewportSize({ width: 1000 * scale, height: 900 * scale })
    await openWithStyles(
      page,
      `<main class="stack" style="padding: 40px">${LOADING}${BAR}${GOAL}${RING}</main>`,
    )
    const about = (value: number) => expect.closeTo(value * scale, 0)
    // The ring, and the words 16 px after it.
    const sign = await page.locator('.loading').evaluate((node) => {
      const { width, height } = getComputedStyle(node, '::before')
      const words = document.createRange()
      words.selectNodeContents(node)
      return [
        Number.parseFloat(width),
        Number.parseFloat(height),
        words.getBoundingClientRect().left - node.getBoundingClientRect().left,
      ]
    })
    expect(sign).toEqual([about(40), about(40), about(56)])

    const parts = await Promise.all(
      ['.progress-label', '.progress > .progress-bar', '.progress-value'].map((part) =>
        box(page.locator(part)),
      ),
    )
    const [label, bar, value] = parts
    expect([bar.height, bar.width]).toEqual([about(16), about(432)])
    expect([bar.y - label.y - label.height, value.y - bar.y - bar.height]).toEqual([
      about(8),
      about(8),
    ])
    for (const one of await page.locator('.progress-bar').all())
      expect(await one.evaluate((node) => getComputedStyle(node).borderTopWidth)).toBe('1px')

    // The bar of a goal is as large as every other, and as far from its words.
    const [amount, share, words] = await Promise.all(
      ['.goal-value', '.progress-bar', '.goal-label'].map((part) =>
        box(page.locator('.goal').first().locator(part)),
      ),
    )
    expect([share.height, share.width]).toEqual([about(16), about(432)])
    expect([share.y - amount.y - amount.height, words.y - share.y - share.height]).toEqual([
      about(8),
      about(8),
    ])

    const [goal, number] = [
      await box(page.locator('.goal-ring')),
      await box(page.locator('.goal-with-ring .goal-value')),
    ]
    const type = await page
      .locator('.goal-with-ring .goal-value')
      .evaluate((node) => Number.parseFloat(getComputedStyle(node).fontSize))
    expect([goal.width, goal.height, number.x - goal.x - goal.width]).toEqual([
      expect.closeTo(1.6 * type, 0),
      expect.closeTo(1.6 * type, 0),
      about(24),
    ])
  }
})

/** Contrast of two colors that the page paints. */
const between = (one: string, other: string) => ratio(luminance(one), luminance(other))

test('frame, fill and segments stand out in every mode, also with more contrast and on the calm band', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const)
    for (const contrast of ['no-preference', 'more'] as const) {
      const name = `${colorScheme}, ${contrast}`
      await page.emulateMedia({ colorScheme, contrast })
      for (const surface of ['', 'band band-calm']) {
        await openWithStyles(
          page,
          `<main class="${surface}" style="padding: 40px">${BAR}${RING}</main>`,
        )
        const bar = await box(page.locator('.progress-bar'))
        const ring = await box(page.locator('.goal-ring'))
        const middle = ring.y + ring.height / 2
        const thick = await page
          .locator('.progress-bar')
          .evaluate((node) => Number.parseFloat(getComputedStyle(node).borderTopWidth))
        const [free, frame, fill, full, empty] = await shownAt(page, [
          { x: bar.x + bar.width * 0.8, y: bar.y + bar.height / 2 },
          { x: bar.x + bar.width * 0.8, y: bar.y + thick / 2 },
          { x: bar.x + bar.width * 0.3, y: bar.y + bar.height / 2 },
          // Left of the middle a filled segment, right of it an empty one, clear of the gaps beside both.
          { x: ring.x + ring.width * 0.045, y: middle - ring.height * 0.12 },
          { x: ring.x + ring.width * 0.93, y: middle + ring.height * 0.12 },
        ])
        const apart = {
          frame: between(frame, free),
          fill: between(fill, free),
          full: between(full, free),
        }
        const where = `${name}, ${surface || 'page'}`
        for (const [part, value] of Object.entries(apart))
          expect(value, `${part}: ${where}`).toBeGreaterThanOrEqual(contrast === 'more' ? 4.5 : 3)
        expect(
          between(full, empty),
          `a filled segment beside an empty one: ${where}`,
        ).toBeGreaterThanOrEqual(3)
        // With more contrast the empty ones show clearly too; else they may be pale, because the words name the rest.
        if (contrast === 'more') expect(between(empty, free), where).toBeGreaterThanOrEqual(3)
        expect(thick, where).toBe(contrast === 'more' ? 2 : 1)
      }
    }
})

test.describe('in contrast themes', () => {
  test.use({ forcedColors: 'active' })

  test('the bars take the system colors, and the rings are missing', async ({ page }) => {
    await openWithStyles(page, `<main style="padding: 40px">${LOADING}${BAR}${GOAL}${RING}</main>`)
    expect(
      await page.locator('.loading').evaluate((node) => getComputedStyle(node, '::before').display),
    ).toBe('none')
    await expect(page.locator('.goal-ring')).toBeHidden()
    const [free, fill, frame] = await computed(page, ['Canvas', 'Highlight', 'CanvasText'])
    // 12 of 20, and 4.300 of 5.000.
    for (const [bar, filled] of [
      ['.progress', 0.6],
      ['.goal', 0.86],
    ] as const) {
      const { x, y, width, height } = await box(page.locator(`${bar} > .progress-bar`))
      const middle = y + height / 2
      expect(
        await shownAt(page, [
          { x: x + width * (filled - 0.05), y: middle },
          { x: x + width * (filled + 0.05), y: middle },
          { x: x + width * (filled + 0.05), y: y + 0.5 },
        ]),
        bar,
      ).toEqual([fill, free, frame])
    }
    // Without their ring the words begin where all others do.
    const starts = await page
      .locator('.loading, .progress-label, .goal-value, .goal-label')
      .evaluateAll((parts) =>
        parts.map((part) => {
          const words = document.createRange()
          words.selectNodeContents(part)
          return words.getBoundingClientRect().left
        }),
      )
    expect(starts).toHaveLength(6)
    expect(new Set(starts).size, 'one edge').toBe(1)
  })
})

test('paper shows a bar and a goal, and no loading sign', async ({ page }) => {
  await openWithStyles(page, `<main style="padding: 40px">${LOADING}${BAR}${GOAL}${RING}</main>`)
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.loading')).toBeHidden()
  for (const bar of ['.progress', '.goal'])
    await expect(page.locator(`${bar} > .progress-bar`)).toBeVisible()
  const ring = await box(page.locator('.goal-ring'))
  const middle = ring.y + ring.height / 2
  const [full, empty] = await shownAt(page, [
    { x: ring.x + ring.width * 0.045, y: middle - ring.height * 0.12 },
    { x: ring.x + ring.width * 0.93, y: middle + ring.height * 0.12 },
  ])
  expect(
    await computed(page, [
      'var(--dbf-color-role-selected)',
      'var(--dbf-color-role-border-disabled)',
    ]),
  ).toEqual([full, empty])
})

/** Whether anything in an element ends beyond the window or beyond the element. */
const tooWide = (page: Page, selector: string): Promise<string[]> =>
  page
    .locator(selector)
    .evaluateAll((elements) =>
      elements.flatMap((element) =>
        [...element.querySelectorAll('*')]
          .filter(
            (node) =>
              node.getBoundingClientRect().right > innerWidth + 0.5 ||
              node.scrollWidth > node.clientWidth + 1,
          )
          .map((node) => node.className),
      ),
    )

test('long words stay inside the window, also with 200 % text and more text spacing', async ({
  page,
}) => {
  const long = 'Mitgliederversammlungsprotokoll_2026-12-25_Endfassung.pdf'
  for (const size of [16, 32]) {
    await setTextSize(page, size)
    await page.setViewportSize({ width: 320, height: 900 })
    for (const spacing of ['', `<style>${TEXT_SPACING}</style>`]) {
      await openWithStyles(
        page,
        `${spacing}<main style="padding: 16px">${LOADING}${BAR.replace(/Protokoll\.pdf/, long)}${(GOAL + RING).replaceAll('Nachbarschaftshaus', 'Behindertengleichstellungsgesetz')}</main>`,
      )
      expect(await tooWide(page, 'main'), `${size} px, ${spacing ? 'spaced' : 'usual'}`).toEqual([])
    }
  }
})

test('the examples of the page show what their words say', async ({ page }) => {
  await page.goto(ROUTE)
  const htmlOf = (goal: Locator) => goal.evaluate((node) => node.outerHTML)
  /** What has been reached and how much it should be, as the words of a goal say it. */
  const amountsIn = (html: string) =>
    [
      ...html
        .replaceAll('<span class="thousands-separator"></span>', '')
        .replace(/<(progress|span)[^>]*>/g, '')
        .matchAll(/(?<![#\d])\d{4}/g),
    ].map(([amount]) => Number(amount))
  // The bar of a goal is as full as its words say, in the example and in the sample.
  const goals = page.locator('main .example .goal')
  await expect(goals).toHaveCount(4)
  for (const text of [GOAL, await htmlOf(goals.first())]) {
    const [value, max] = ['value', 'max'].map((name) =>
      Number(new RegExp(` ${name}="(\\d+)"`).exec(text)![1]),
    )
    expect([value, max]).toEqual(amountsIn(text))
    await expect(
      goals.first().locator('xpath=ancestor::figure').locator('figcaption'),
    ).toContainText(`${Math.round((value / max) * 100)}\u202f%`)
  }
  // As many whole segments of a ring as the amount has reached. Even a full ring has a gap at its top, like that of the
  // logo, so its words begin with what it cannot say.
  for (const text of [RING, await htmlOf(goals.nth(2)), await htmlOf(goals.nth(3))]) {
    const filled = Number(/data-filled="(\d)"/.exec(text)![1])
    const [reached, target] = amountsIn(text)
    const where = `${reached} of ${target}`
    expect(filled, where).toBe(Math.min(Math.floor((reached / target) * 9), 9))
    expect(/"goal-label">\s*Ziel erreicht/.test(text), where).toBe(filled === 9)
  }
  // The value of a bar and the words below it.
  for (const bar of await page.locator('main .example .progress:has(.progress-value)').all()) {
    const { max, value, words } = await bar
      .locator('progress')
      .evaluate((node: HTMLProgressElement) => ({
        max: node.max,
        value: node.value,
        words: node.ariaValueText,
      }))
    await expect(bar.locator('.progress-value')).toHaveText(new RegExp(`^${value} von ${max}\\s`))
    expect(words).toBe(await bar.locator('.progress-value').textContent())
  }
  // More than the goal: the bar is full, and the number is the goal of the first example and what the words name.
  const [first, more] = await goals.allInnerTexts()
  const amounts = (text: string) =>
    [...text.matchAll(/(\d+)\s€/g)].map(([, amount]) => Number(amount))
  await expect(goals.nth(1).locator('.progress-bar')).toHaveJSProperty('position', 1)
  expect(amounts(more)[0]).toBe(amounts(first)[1] + amounts(more)[1])
})
