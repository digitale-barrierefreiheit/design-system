/**
 * How the forms of a Carousel look in every engine (docs/komponenten/carousel.md, D-107): where its arrows and its dots
 * stand at every width, that both arrows stay targets which nothing covers and which cover nothing on a phone, that their
 * focus ring shows on every picture, how many Cards show at once, that the shadow of a Card and the focus ring of the list
 * have their room, and that one dot is a filled circle. What it does stands in carousel.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import {
  buttonsOf,
  CAROUSEL_WITH_WORDS,
  COLORS,
  listOf,
  openCarousel,
  untilAt,
  withCards,
  withFormats,
  withSlides,
} from './carousel'
import { computed, LOOKS_THE_SAME, painted, shownAt } from './contrast'
import { tabKey } from './manual-navigation'
import { withLargeText } from './reader-settings'

/** Where the parts of a Carousel stand on the page, and which of them the middle and the edges of its arrows show. */
const parts = (carousel: Locator) =>
  carousel.evaluate((element) => {
    const box = (part: Element) => {
      const { left, right, top, bottom, width, height } = part.getBoundingClientRect()
      return { left, right, top, bottom, width, height, middle: (top + bottom) / 2 }
    }
    const list = element.querySelector<HTMLElement>('.carousel-list')!
    const style = getComputedStyle(list)
    const { left, right, top, bottom } = list.getBoundingClientRect()
    const arrows = [...element.querySelectorAll('.carousel-controls button')]
    return {
      carousel: box(element),
      // Without the room for shadows and focus rings around it.
      list: {
        left: left + Number.parseFloat(style.paddingLeft),
        right: right - Number.parseFloat(style.paddingRight),
        top: top + Number.parseFloat(style.paddingTop),
        bottom: bottom - Number.parseFloat(style.paddingBottom),
      },
      items: [...list.children].map(box),
      pictures: [...list.querySelectorAll('img')].map(box),
      arrows: arrows.map(box),
      symbols: [...element.querySelectorAll('.carousel-controls .icon')].map(box),
      dots: [...element.querySelectorAll('.carousel-dots > *')].map(box),
      // 3 px inside each edge and in the middle.
      free: arrows.map((arrow) => {
        const { left, right, top, bottom } = arrow.getBoundingClientRect()
        const [x, y] = [(left + right) / 2, (top + bottom) / 2]
        const points = [
          [x, y],
          [left + 3, y],
          [right - 3, y],
          [x, top + 3],
          [x, bottom - 3],
        ]
        return points.every(([x, y]) => {
          const found = document.elementFromPoint(x, y)
          return found === arrow || arrow.contains(found)
        })
      }),
      runsOut: document.documentElement.scrollWidth - innerWidth,
    }
  })

type Parts = Awaited<ReturnType<typeof parts>>

/** Two boxes have a piece in common. */
const meet = (
  a: { left: number; right: number; top: number; bottom: number },
  b: { left: number; right: number; top: number; bottom: number },
) =>
  a.left < b.right - 0.5 &&
  b.left < a.right - 0.5 &&
  a.top < b.bottom - 0.5 &&
  b.top < a.bottom - 0.5

/** What holds for every form at every width: two arrows of 48 px that nothing covers, and dots in the middle of a row. */
function checkArrowsAndDots(at: Parts, what: string, text = 1): void {
  expect(at.arrows, what).toHaveLength(2)
  for (const { width, height } of at.arrows) {
    expect(width, `${what}: width of an arrow`).toBeCloseTo(48 * text, 0)
    expect(height, `${what}: height of an arrow`).toBeCloseTo(48 * text, 0)
  }
  expect(at.symbols, what).toHaveLength(2)
  for (const { width, height } of at.symbols) {
    expect(width, `${what}: width of its symbol`).toBeCloseTo(27 * text, 0)
    expect(height, `${what}: height of its symbol`).toBeCloseTo(27 * text, 0)
  }
  expect(at.free, `${what}: nothing covers an arrow`).toEqual([true, true])
  for (const arrow of at.arrows)
    for (const dot of at.dots) expect(meet(arrow, dot), `${what}: an arrow over a dot`).toBe(false)
  for (const { width, height } of at.dots) {
    expect(width, `${what}: a dot`).toBeCloseTo(12 * text, 0)
    expect(height, `${what}: a dot`).toBeCloseTo(12 * text, 0)
  }
  const [first, second] = at.dots
  expect(second.left - first.right, `${what}: px between two dots`).toBeCloseTo(12 * text, 0)
  const row = [first.left, at.dots.at(-1)!.right]
  const middle = (at.carousel.left + at.carousel.right) / 2
  expect((row[0] + row[1]) / 2, `${what}: the dots stand in the middle`).toBeCloseTo(middle, 0)
  expect(at.runsOut, `${what}: px that the page runs out of the window`).toBeLessThanOrEqual(0)
}

/**
 * From 30 rem on the arrows lie on the picture, 12 px from its edges and in the middle of its height, also above a
 * caption, and the dots 16 px below. In a narrower Carousel both stand below the picture, at the ends of the row of dots.
 */
export async function checkArrowPlaces(page: Page): Promise<void> {
  const caption = (slide: number) => (slide % 2 ? '' : `Eine Bildunterschrift zu Bild ${slide}`)
  for (const below of [() => '', caption]) {
    await openCarousel(page, withSlides(5, {}, below))
    const carousel = page.locator('.carousel')
    await buttonsOf(carousel).forward.click()
    await untilAt(carousel, 2, 5)
    for (const width of [320, 390, 519, 520, 552, 768, 1280]) {
      const what = `${below === caption ? 'with captions' : 'pictures alone'} at ${width} px`
      await page.setViewportSize({ width, height: 900 })
      await untilAt(carousel, 2, 5)
      const at = await parts(carousel)
      checkArrowsAndDots(at, what)
      const [back, forward] = at.arrows
      const picture = at.pictures[1]
      expect(picture.width, `${what}: as wide as the Carousel`).toBeCloseTo(at.carousel.width, 0)
      const end = Math.max(...at.items.map(({ bottom }) => bottom))
      if (at.carousel.width >= 480) {
        for (const arrow of at.arrows)
          expect(arrow.middle, `${what}: in the middle of the picture`).toBeCloseTo(
            picture.middle,
            0,
          )
        expect(back.left - picture.left, `${what}: from the edge`).toBeCloseTo(12, 0)
        expect(picture.right - forward.right, `${what}: from the edge`).toBeCloseTo(12, 0)
        expect(at.dots[0].top - end, `${what}: dots below`).toBeCloseTo(16, 0)
      } else {
        for (const arrow of at.arrows) {
          expect(arrow.top - end, `${what}: below the picture`).toBeCloseTo(16, 0)
          expect(at.dots[0].middle, `${what}: dots beside it`).toBeCloseTo(arrow.middle, 0)
        }
        expect(back.left, `${what}: at the start`).toBeCloseTo(at.carousel.left, 0)
        expect(forward.right, `${what}: at the end`).toBeCloseTo(at.carousel.right, 0)
      }
    }
  }
  // Seven dots stand in one row between both arrows on the smallest phone, eight do not.
  await page.setViewportSize({ width: 320, height: 700 })
  for (const [count, rows] of [
    [7, 1],
    [8, 2],
  ]) {
    await openCarousel(page, withSlides(count))
    const { dots } = await parts(page.locator('.carousel'))
    expect(new Set(dots.map(({ top }) => Math.round(top))).size, `rows of ${count} dots`).toBe(rows)
  }
}

/** Beside the pictures the arrows keep 12 px from them at every width, and below 30 rem they stand below like all others. */
export async function checkArrowsBeside(page: Page): Promise<void> {
  await openCarousel(page, withSlides(5, { isBeside: true }))
  const carousel = page.locator('.carousel')
  for (const [width, height] of [
    [390, 844],
    [519, 844],
    [520, 844],
    [768, 900],
    [1280, 900],
    // A low window makes the picture narrower than its column: the arrows come along.
    [1280, 400],
  ]) {
    await page.setViewportSize({ width, height })
    await untilAt(carousel, 1, 5)
    const what = `at ${width} × ${height} px`
    const at = await parts(carousel)
    const [picture] = at.pictures
    const isBeside = at.carousel.width >= 480
    for (const arrow of at.arrows)
      expect(meet(arrow, picture), `${what}: an arrow on the picture`).toBe(false)
    const [back, forward] = at.arrows
    expect(at.free, `${what}: nothing covers an arrow`).toEqual([true, true])
    expect(picture.height, `${what}: height of the picture`).toBeLessThanOrEqual(0.7 * height + 1)
    if (!isBeside) continue
    expect(picture.left - back.right, `${what}: px between arrow and picture`).toBeCloseTo(12, 0)
    expect(forward.left - picture.right, `${what}: px between both`).toBeCloseTo(12, 0)
    expect(back.left, `${what}: at the start of the column`).toBeCloseTo(at.carousel.left, 0)
    for (const arrow of at.arrows)
      expect(arrow.middle, `${what}: in the middle of the picture`).toBeCloseTo(picture.middle, 0)
  }
}

/**
 * Cards: one shows, from 38 rem of the list on two and from 58 rem on three, all equally wide and high, 24 px apart. The
 * arrows stand beside them in the middle of their height, and below them in a narrow Carousel. Three Cards that all have
 * room stand there without arrows, nobody hears a number, and the list is no stop of the Tab key then.
 */
export async function checkCardsInView(page: Page): Promise<void> {
  const carousel = page.locator('.carousel')
  await openCarousel(page, withCards(5), { widest: 1200 })
  for (const width of [320, 390, 520, 720, 799, 800, 1119, 1120, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    const what = `Cards at ${width} px`
    const at = await parts(carousel)
    const list = at.list.right - at.list.left
    const inView = list >= 928 ? 3 : list >= 608 ? 2 : 1
    await untilAt(carousel, 1, 5, inView)
    checkArrowsAndDots(at, what)
    const [first, second] = at.items
    expect(first.width, `${what}: width of a Card`).toBeCloseTo(
      (list - (inView - 1) * 24) / inView,
      0,
    )
    expect(second.left - first.right, `${what}: px between two Cards`).toBeCloseTo(24, 0)
    for (const { height } of at.items)
      expect(height, `${what}: height`).toBeCloseTo(first.height, 0)
    for (const arrow of at.arrows) {
      expect(meet(arrow, at.list), `${what}: an arrow over a Card`).toBe(false)
      if (at.carousel.width < 480) continue
      expect(arrow.middle, `${what}: in the middle of the Cards`).toBeCloseTo(first.middle, 0)
    }
    if (at.carousel.width < 480) continue
    expect(at.list.left - at.arrows[0].right, `${what}: px beside a Card`).toBeCloseTo(16, 0)
    expect(at.dots[0].top - at.list.bottom, `${what}: px below the Cards`).toBeCloseTo(16, 0)
  }
  expect((await parts(carousel)).items[0].width, 'the widest Cards').toBeGreaterThan(300)

  // Three that all fit
  await openCarousel(page, withCards(3), { widest: 1200 })
  await expect(carousel.locator('.carousel-controls')).toBeHidden()
  await expect(carousel.locator('.carousel-count')).toBeHidden()
  await expect(listOf(carousel)).toHaveAttribute('tabindex', '-1')
  const { items, carousel: box } = await parts(carousel)
  expect(items[0].left, 'the first Card at the start').toBeCloseTo(box.left, 0)
  expect(items[2].right, 'the third Card at the end').toBeCloseTo(box.right, 0)
  await page.setViewportSize({ width: 900, height: 900 })
  await untilAt(carousel, 1, 3, 2)
  await expect(listOf(carousel)).toHaveAttribute('tabindex', '0')
}

/** The focus ring of a list of Cards, which reaches out of its column for their shadows, stays clear of both arrows. */
export async function checkRingBesideCards(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 900 })
  await openCarousel(page, withCards(5))
  const carousel = page.locator('.carousel')
  await untilAt(carousel, 1, 5, 2)
  await page.keyboard.press(tabKey(page))
  await expect(listOf(carousel)).toBeFocused()
  const box = (await listOf(carousel).boundingBox())!
  const { arrows } = await parts(carousel)
  const y = arrows[0].middle
  // On both sides: right beside the arrow, and in the ring beside the list.
  const [surface, before, start, behind, end] = await shownAt(page, [
    { x: 5, y: 5 },
    { x: arrows[0].right + 1, y },
    { x: box.x - 2, y },
    { x: arrows[1].left - 1, y },
    { x: box.x + box.width + 2, y },
  ])
  expect([before, behind], 'the page shows between arrow and ring').toEqual([surface, surface])
  expect([start === surface, end === surface], 'the ring shows').toEqual([false, false])
}

/** The largest difference of two colors in red, green or blue. */
const apart = (one: string, other: string): number => {
  const [a, b] = [one, other].map((color) => color.match(/\d+/g)!.map(Number))
  return Math.max(...a.slice(0, 3).map((value, index) => Math.abs(value - b[index])))
}

/**
 * In a contrast theme the focus ring is a single line, and an arrow lies on a picture of any color. So the color of the
 * page lies on both sides of the line, as around every other element: these two colors a theme chooses for each other.
 * In light and dark mode the ring has a dark and a yellow line instead.
 */
export async function checkArrowRing(page: Page): Promise<void> {
  // The engine of Safari shows no contrast theme to a test.
  if (page.context().browser()?.browserType().name() === 'webkit') return
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ forcedColors: 'active', colorScheme })
    await openCarousel(page, withFormats({}, ...COLORS.map((): [number, number] => [1600, 900])))
    const carousel = page.locator('.carousel')
    const { forward } = buttonsOf(carousel)
    // The list, the gray arrow, the other one
    for (let stop = 0; stop < 3; stop += 1) await page.keyboard.press(tabKey(page))
    await expect(forward).toBeFocused()
    const [line, canvas] = await computed(page, ['Highlight', 'Canvas'])
    for (const at of [1, 2, 3]) {
      if (at > 1) await page.keyboard.press('Enter')
      await untilAt(carousel, at, 3)
      await page.evaluate(() =>
        Promise.all(document.getAnimations().map(({ finished }) => finished)),
      )
      const [gap, width] = await page.evaluate(() =>
        ['--dbf-focus-gap', '--dbf-focus-outline'].map((name) =>
          Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)),
        ),
      )
      const { x, y, height } = (await forward.boundingBox())!
      const beside = [gap / 2, gap + width / 2, gap + width + 1, gap + width + 6]
      const seen = await shownAt(
        page,
        beside.map((distance) => ({ x: x - distance, y: y + height / 2 })),
      )
      const picture = await painted(page, [COLORS[at - 1]])
      // Where two round edges meet, Firefox leaves a trace of the picture below them that nobody sees.
      for (const [index, color] of [canvas, line, canvas, picture].entries())
        expect(
          apart(seen[index], color),
          `${colorScheme}, on picture ${at}: ${seen}`,
        ).toBeLessThanOrEqual(LOOKS_THE_SAME)
    }
  }
}

/** The shadow of a Card shows whole, also the larger one under a pointer, and the whole Card is the target of its link. */
export async function checkCardsWhole(page: Page): Promise<void> {
  const carousel = page.locator('.carousel')
  for (const [width, inView] of [
    [390, 1],
    [900, 2],
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await openCarousel(page, withCards(5))
    await untilAt(carousel, 1, 5, inView)
    const card = carousel.locator('.card').nth(inView - 1)
    await card.hover()
    const [room, targets] = await card.evaluate((element) => {
      const { left, right, top, bottom } = element.getBoundingClientRect()
      const list = element.closest('.carousel-list')!.getBoundingClientRect()
      const link = element.querySelector('a')!
      const corners = [
        [left + 4, top + 4],
        [right - 4, top + 4],
        [left + 4, bottom - 4],
        [right - 4, bottom - 4],
      ]
      return [
        [left - list.left, list.right - right, top - list.top, list.bottom - bottom],
        corners.map(([x, y]) => document.elementFromPoint(x, y) === link),
      ] as const
    })
    for (const side of room) expect(side, `px of room at ${width} px`).toBeGreaterThanOrEqual(8)
    expect(targets, `the corners of a Card at ${width} px`).toEqual([true, true, true, true])
    await expect(card).toHaveCSS('box-shadow', /8px 8px 0px 0px/)
  }
}

/**
 * The dot of the picture in view is a filled circle in every mode and at every text size: without a hole in its middle,
 * which a border of a fixed width leaves in a large one, and without the square corners that Firefox draws where a border
 * ends. The dot beside it is empty. On a page that somebody has made smaller, and in a small picture of one, the border
 * still reaches beyond the dot, or its lower edge would be flat.
 */
export async function checkDots(page: Page): Promise<void> {
  const usual = { colorScheme: 'light', contrast: 'no-preference', forcedColors: 'none' } as const
  const role = (name: string) => `var(--dbf-color-role-${name})`
  // The engine of Safari shows no contrast theme to a test.
  const hasThemes = page.context().browser()?.browserType().name() !== 'webkit'
  for (const size of ['usual', 'large']) {
    const setting = size === 'large' ? await withLargeText(page) : ''
    for (const [settings, fill, surface] of [
      [{}, role('action'), role('background')],
      [{ colorScheme: 'dark' }, role('action'), role('background')],
      [{ contrast: 'more' }, role('action'), role('background')],
      [{ forcedColors: 'active' }, 'CanvasText', 'Canvas'],
      [{ forcedColors: 'active', colorScheme: 'dark' }, 'CanvasText', 'Canvas'],
    ] as const) {
      if ('forcedColors' in settings && !hasThemes) continue
      await page.emulateMedia({ ...usual, ...settings })
      await openCarousel(page, withSlides(5), { setting })
      await untilAt(page.locator('.carousel'), 1, 5)
      const points = await page.locator('.carousel-dots').evaluate(({ children }) => {
        const [first, second] = [...children].map((dot) => dot.getBoundingClientRect())
        const { left, right, top, bottom, width, height } = first
        const at = (x: number, y: number) => ({ x, y })
        return [
          // In its middle, near its upper and its lower edge, and in its four corners
          ...[0.5, 0.15, 0.85].map((share) => at(left + width / 2, top + height * share)),
          ...[at(left + 0.5, top + 0.5), at(right - 0.5, top + 0.5)],
          ...[at(left + 0.5, bottom - 0.5), at(right - 0.5, bottom - 0.5)],
          at(second.left + second.width / 2, second.top + second.height / 2),
        ]
      })
      const [full, empty] = await computed(page, [fill, surface])
      expect(await shownAt(page, points), `${JSON.stringify(settings)}, ${size} text`).toEqual([
        ...[full, full, full],
        ...[empty, empty, empty, empty],
        empty,
      ])
    }
  }
  await page.emulateMedia(usual)
  await openCarousel(page, withSlides(5))
  await untilAt(page.locator('.carousel'), 1, 5)
  for (const zoom of [0.33, 0.42, 0.5, 0.67, 0.84, 1, 1.25]) {
    const [border, height] = await page
      .locator('.carousel-dots > [data-in-view]')
      .evaluate((dot, zoom) => {
        document.documentElement.style.zoom = String(zoom)
        const filling = getComputedStyle(dot, '::before')
        return [filling.borderTopWidth, getComputedStyle(dot).height].map(parseFloat)
      }, zoom)
    // It begins 1 px above the dot.
    expect(border - 1, `px that are filled at ${zoom * 100} %`).toBeGreaterThan(height - 0.05)
  }
}

/**
 * With text of 200 % the arrows, the dots and the words on the buttons are whole on every phone and in every window, and
 * nothing runs out of the page. Where both arrows leave no room for the dots, these have a line of their own.
 */
export async function checkLargeCarousel(page: Page): Promise<void> {
  const setting = await withLargeText(page)
  for (const [what, html, of, inView] of [
    ['arrows and dots', withSlides(5), 5, 1],
    ['arrows beside', withSlides(5, { isBeside: true }), 5, 1],
    ['Cards', withCards(5), 5, 1],
  ] as const) {
    await openCarousel(page, html, { setting })
    const carousel = page.locator('.carousel')
    for (const width of [320, 390, 768, 1280]) {
      // High enough for a Card whose text still stands in the typeface before ours, which takes more lines
      await page.setViewportSize({ width, height: 1200 })
      await untilAt(carousel, 1, of, inView)
      const at = await parts(carousel)
      checkArrowsAndDots(at, `${what} at ${width} px and 200 % text`, 2)
      const isTight = at.carousel.width < 384
      expect(at.arrows[0].top > at.dots[0].bottom, `${what} at ${width} px: arrows below`).toBe(
        isTight,
      )
    }
  }
  await openCarousel(page, CAROUSEL_WITH_WORDS, { setting })
  for (const width of [320, 390, 768, 1280]) {
    // High enough for the pictures, their captions and both buttons below each other
    await page.setViewportSize({ width, height: 1800 })
    const { arrows, free, runsOut } = await parts(page.locator('.carousel'))
    for (const { height } of arrows) expect(height).toBeGreaterThanOrEqual(96)
    expect(free, `buttons with words at ${width} px`).toEqual([true, true])
    expect(runsOut).toBeLessThanOrEqual(0)
  }
}
