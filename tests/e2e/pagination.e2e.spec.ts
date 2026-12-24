/**
 * Pagination as a component (docs/komponenten/pagination.md, D-090).
 *
 * From 38 rem of its own width on, „Vorige Seite“, the numbers and „Nächste Seite“ stand in one row, with the
 * numbers in the middle, also on the first and the last page, which have no link at one side. Below that they
 * stand one below the other, in the order in which the Tab key reaches them. A pagination is as wide as the text
 * of a page at most. Every link is a target of 44 px at least, 8 px from the next and inside the window, also on a
 * phone at 200 % text, where several numbers still share a line; „…“ stands between the targets and touches neither
 * them nor the focus ring. The current page is a link too, as in every navigation, and shows a bar as wide as its
 * target and semibold figures, on one line with the other numbers; nobody takes the bar for the underline of a
 * number under a pointer. The angles stand at the edges of the row, also from right to left, and keep to their
 * words. Screen readers get a named navigation with a list of links, „Seite 4“, and nothing of „…“. Contrast
 * themes, the pictures of the page, paper and a tap on a touchscreen are looked at too, and the table of the page
 * and its pictures show the pages that its rule names. In the variant with a filled box the whole target of the
 * current page is filled, in every mode and on paper, and nothing else changes or moves.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, ratio, shownAt } from './contrast'
import { paintedSign, wordBox } from './painted-sign'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { openWithStyles, samples } from './samples'

const ROUTE = '/komponenten/pagination'

const [MIDDLE] = samples('komponenten/pagination', 'html')
/** The same on the first and on the last page: one of the two links is missing. */
const FIRST = MIDDLE.replace(/<a class="pagination-previous"[\s\S]*?<\/a>/, '')
const LAST = MIDDLE.replace(/<a class="pagination-next"[\s\S]*?<\/a>/, '')
/** The variant with a filled box. */
const BOXED = MIDDLE.replace('class="pagination"', 'class="pagination pagination-current-in-box"')

/** The parts of a pagination: its links with words, and its list. */
const PARTS = '.pagination > *'
/** Everything that people can click. */
const TARGETS = '.pagination a'

/** A place of a certain width for a pagination. */
const room = (sample: string, width: string): string =>
  `<main style="padding: 24px"><div id="room" style="inline-size: ${width}">${sample}</div></main>`

/** The box of an element in the window. */
const box = async (element: Locator) => (await element.boundingBox())!

/** The boxes of all elements that a selector finds, in their order. */
const boxes = async (page: Page, selector: string) =>
  Promise.all((await page.locator(selector).all()).map(box))

/** What a state changes on a link. */
const look = (link: Locator): Promise<Record<string, string>> =>
  link.evaluate((node) => {
    const style = getComputedStyle(node)
    return {
      color: style.color,
      underline:
        style.textDecorationLine === 'none' ? 'none' : `underline ${style.textDecorationThickness}`,
      surface: style.backgroundColor,
      layer: `${style.position} ${style.zIndex}`,
      frame: `${style.outlineStyle} ${style.outlineColor} ${style.boxShadow}`,
    }
  })

/** The pages that the rule of the page shows: first, last, current and its neighbours; „…“ for two pages or more. */
function shownPages(current: number, pages: number): string[] {
  const always = new Set([1, current - 1, current, current + 1, pages])
  const numbers = [...always].filter((page) => page >= 1 && page <= pages).sort((a, b) => a - b)
  return numbers.flatMap((page, index) => {
    const missing = page - (numbers[index - 1] ?? 0) - 1
    if (missing === 0) return [`${page}`]
    return [missing === 1 ? `${page - 1}` : '…', `${page}`]
  })
}

test('from 38 rem on the three parts share a row, with the numbers in the middle, and stack below', async ({
  page,
}) => {
  for (const [name, sample] of Object.entries({ MIDDLE, FIRST, LAST })) {
    await openWithStyles(page, room(sample, '38rem'))
    const place = await box(page.locator('#room'))
    const middle = place.x + place.width / 2
    const row = await boxes(page, PARTS)
    expect(row.length, name).toBe(name === 'MIDDLE' ? 3 : 2)
    const centers = row.map(({ y, height }) => y + height / 2)
    for (const center of centers) expect(center, `${name}: one row`).toBeCloseTo(centers[0], 0)
    const list = await box(page.locator('.pagination-list'))
    expect(list.x + list.width / 2, `${name}: in the middle`).toBeCloseTo(middle, 0)
    if (name !== 'FIRST') expect(row[0].x, `${name}: at the start`).toBeCloseTo(place.x, 0)
    if (name !== 'LAST')
      expect(row.at(-1)!.x + row.at(-1)!.width, `${name}: at the end`).toBeCloseTo(
        place.x + place.width,
        0,
      )

    await page.locator('#room').evaluate((element) => {
      element.style.inlineSize = '37.9rem'
    })
    const stack = await boxes(page, PARTS)
    for (const [index, { y }] of stack.entries())
      if (index)
        expect(y, `${name}: a line each`).toBeGreaterThanOrEqual(
          stack[index - 1].y + stack[index - 1].height,
        )
  }
  // Across a wide page „Nächste Seite“ would stand far from the words of the list.
  await page.setViewportSize({ width: 1400, height: 900 })
  await openWithStyles(
    page,
    `<div class="prose"><p>${'Wort '.repeat(80)}</p></div>${room(MIDDLE, '70rem')}`,
  )
  const [text, widest] = await boxes(page, '.prose > p, .pagination')
  expect(widest.width, 'as wide as the text of a page').toBe(text.width)
  // The Tab key reaches the links from the top down and from the start to the end.
  await openWithStyles(page, room(MIDDLE, '20rem'))
  const targets = await boxes(page, TARGETS)
  for (const [index, { x, y }] of targets.entries())
    if (index) {
      const before = targets[index - 1]
      expect(y > before.y + 1 || (Math.abs(y - before.y) <= 1 && x > before.x)).toBe(true)
    }
})

for (const { width, textSize, spacing, inOneLine } of [
  { width: 1000, textSize: 16, spacing: false, inOneLine: 7 },
  { width: 320, textSize: 16, spacing: false, inOneLine: 7 },
  { width: 320, textSize: 16, spacing: true, inOneLine: 7 },
  { width: 390, textSize: 32, spacing: false, inOneLine: 7 },
  // Only „12“ goes on in the next line.
  { width: 320, textSize: 32, spacing: false, inOneLine: 6 },
  { width: 300, textSize: 16, spacing: false, inOneLine: 6 },
]) {
  test(`at ${width} px and ${textSize} px text${spacing ? ' with text spacing' : ''}, the links are targets of 44 px, 8 px apart, and several numbers share a line`, async ({
    page,
  }) => {
    await setTextSize(page, textSize)
    await page.setViewportSize({ width, height: 900 })
    await openWithStyles(page, `<main style="padding: 16px">${MIDDLE}</main>`)
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    const targets = await boxes(page, TARGETS)
    expect(targets.length).toBe(7)
    for (const { x, width: wide, height } of targets) {
      expect(wide).toBeGreaterThanOrEqual(44)
      expect(height).toBeGreaterThanOrEqual(44)
      expect(x).toBeGreaterThanOrEqual(16)
      expect(x + wide).toBeLessThanOrEqual(width - 16)
    }
    const numbers = await boxes(page, '.pagination-list a')
    // Browsers count in 64ths of a pixel. In a window below 20 rem a number gets only the room that it needs: its
    // width stays, and room that grows with the text would make it, and the filled box, a tall strip.
    const isNarrow = width < 20 * textSize
    for (const { width: wide, height } of numbers) {
      expect(height).toBeGreaterThan(isNarrow ? 43.9 : 47.9)
      if (isNarrow) expect(height / wide, 'no strip').toBeLessThan(1.75)
    }
    for (const [index, a] of targets.entries())
      for (const b of targets.slice(index + 1)) {
        const across = Math.max(b.x - a.x - a.width, a.x - b.x - b.width)
        const down = Math.max(b.y - a.y - a.height, a.y - b.y - b.height)
        expect(Math.max(across, down), 'room between two targets').toBeGreaterThanOrEqual(7.9)
      }
    const cells = await page.locator('.pagination-list > li').evaluateAll((items) =>
      items.map((item) => {
        const { left, right, top } = item.getBoundingClientRect()
        const words = document.createRange()
        words.selectNodeContents(item)
        const dots = words.getBoundingClientRect()
        const isGap = item.matches('.pagination-gap')
        const figures = document.createRange()
        figures.selectNodeContents((item.querySelector('a') ?? item).lastChild!)
        return {
          isGap,
          top,
          left: isGap ? dots.left : left,
          right: isGap ? dots.right : right,
          lineEnd: figures.getBoundingClientRect().bottom,
        }
      }),
    )
    const lines = [...Map.groupBy(cells, ({ top }) => Math.round(top)).values()]
    for (const line of lines)
      for (const [index, cell] of line.entries()) {
        if (!index) continue
        const before = line[index - 1]
        const between = cell.left - before.right
        // The ring of a number with the focus reaches 6 px. With text spacing a small phone has a little less room.
        if (cell.isGap || before.isGap)
          expect(between, '„…“ beside a target').toBeGreaterThan(spacing ? 4.5 : 5.9)
        else expect(between, 'between two numbers').toBeCloseTo(textSize / 2, 1)
        expect(cell.lineEnd, '„…“ on the line of the numbers').toBeCloseTo(before.lineEnd, 0)
      }
    expect(Math.max(...lines.map((line) => line.length)), 'numbers in one line').toBe(inOneLine)
    await page.evaluate(() => scrollTo(1000, 0))
    expect(await page.evaluate(() => scrollX), 'nothing beside the window').toBe(0)
  })
}

for (const textSize of [16, 32]) {
  test(`with ${textSize} px text, the current page stands on one line with the other numbers, and its bar is no underline`, async ({
    page,
  }) => {
    const scale = textSize / 16
    await setTextSize(page, textSize)
    await page.setViewportSize({ width: 1000 * scale, height: 800 })
    await openWithStyles(page, room(MIDDLE, '45rem'))
    const current = page.locator('[aria-current]')
    const measured = await current.evaluate((node) => {
      const style = getComputedStyle(node)
      const line = node.appendChild(document.createElement('span'))
      line.style.cssText = 'display: inline-block; inline-size: 1px; block-size: 0'
      const baseline = line.getBoundingClientRect().bottom
      line.remove()
      const figures = document.createRange()
      figures.selectNodeContents(node.lastChild!)
      const [text] = figures.getClientRects()
      const { left, right, bottom } = node.getBoundingClientRect()
      return {
        tag: node.tagName,
        weight: style.fontWeight,
        bar: parseFloat(style.borderBlockEndWidth),
        above: style.borderBlockStartColor,
        width: right - left,
        offCenter: Math.abs(text.left - left - right + text.right),
        below: bottom - parseFloat(style.borderBlockEndWidth) - baseline,
      }
    })
    expect(measured).toMatchObject({
      tag: 'A',
      weight: '600',
      bar: 4 * scale,
      above: 'rgba(0, 0, 0, 0)',
      width: 44 * scale,
    })
    expect(measured.offCenter, 'the figure above the middle of its bar').toBeLessThan(1)
    const other = page.locator('.pagination-list a').first()
    const own = await wordBox(current, 'last')
    for (const link of await page.locator('.pagination-list a').all())
      expect((await wordBox(link, 'last')).top, 'on one line').toBeCloseTo(own.top, 1)
    for (const link of [other, current]) {
      await link.hover()
      const underline = await link.evaluate((node) => {
        const style = getComputedStyle(node)
        return {
          line: style.textDecorationLine,
          thick: parseFloat(style.textDecorationThickness),
          below: parseFloat(style.textUnderlineOffset),
        }
      })
      expect(underline.line, 'every link answers a pointer').toBe('underline')
      expect(measured.bar).toBeGreaterThanOrEqual(2 * underline.thick)
      expect(measured.below).toBeGreaterThan(2 * (underline.below + underline.thick))
    }
  })
}

for (const direction of ['ltr', 'rtl'] as const) {
  test(`the angles stand at the edges of the row and beside their words, also where these wrap (${direction})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1000, height: 800 })
    for (const width of ['38rem', '20rem', '6.5rem']) {
      await openWithStyles(page, `<div dir="${direction}">${room(MIDDLE, width)}</div>`)
      const place = await box(page.locator('#room'))
      for (const [link, atStart] of [
        ['.pagination-previous', true],
        ['.pagination-next', false],
      ] as const) {
        const name = `${link} at ${width}`
        const element = page.locator(link)
        const angle = (await paintedSign(element))!
        expect(angle, name).toBeDefined()
        const isLeft = atStart === (direction === 'ltr')
        const edge = isLeft ? angle.left - place.x : place.x + place.width - angle.right
        expect(Math.abs(edge), `${name}: at the edge`).toBeLessThanOrEqual(2)
        const words = await element.evaluate((node) => {
          const range = document.createRange()
          range.selectNodeContents(node)
          const rects = [...range.getClientRects()]
          return {
            left: Math.min(...rects.map(({ left }) => left)),
            right: Math.max(...rects.map(({ right }) => right)),
            lines: rects.length,
          }
        })
        const gap = isLeft ? words.left - angle.right : angle.left - words.right
        expect(gap, `${name}: clear of the words`).toBeGreaterThanOrEqual(6)
        expect(gap, `${name}: beside the words`).toBeLessThanOrEqual(12)
        expect(words.lines, name).toBe(width === '6.5rem' ? 2 : 1)
      }
    }
  })
}

test('screen readers get a named navigation with a list of links, „Seite 4“, and nothing of „…“', async ({
  page,
}) => {
  await openWithStyles(page, room(MIDDLE, '40rem'))
  expect(await accessibleElements(page, '.pagination, .pagination-list')).toMatchObject([
    { role: 'navigation', name: 'Seiten der Suchergebnisse' },
    { role: 'list' },
  ])
  const links = await accessibleElements(page, TARGETS)
  expect(links.map(({ role, name }) => `${role}: ${name}`)).toEqual([
    'link: Vorige Seite',
    'link: Seite 1',
    'link: Seite 4',
    'link: Seite 5',
    'link: Seite 6',
    'link: Seite 12',
    'link: Nächste Seite',
  ])
  const items = await accessibleElements(page, '.pagination-list > li')
  expect(items.filter(({ role }) => role === 'listitem')).toHaveLength(5)
  const current = page.locator('.pagination-list > li > a[aria-current="page"]')
  await expect(current).toHaveText('Seite 5')
  await expect(page.locator('[aria-current]')).toHaveCount(1)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode links, current page and bar have the colors of a navigation, also in a contrast theme`, async ({
    page,
  }) => {
    // Measured before the contrast theme, which does not let a test hide the words beside the angle.
    await page.emulateMedia({ colorScheme })
    await openWithStyles(page, room(MIDDLE, '40rem'))
    const angle = (await paintedSign(page.locator('.pagination-previous')))!
    expect(angle.right - angle.left).toBeLessThan(12)
    for (const forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ colorScheme, forcedColors })
      const [paper, link, chosen, bar] = await computed(
        page,
        forcedColors === 'active'
          ? ['Canvas', 'LinkText', 'LinkText', 'CanvasText']
          : [
              'var(--dbf-color-role-background)',
              'var(--dbf-color-role-link)',
              'var(--dbf-color-role-heading)',
              'var(--dbf-color-role-ornament)',
            ],
      )
      for (const target of await page.locator(`${TARGETS}:not([aria-current])`).all())
        expect((await look(target)).color, forcedColors).toBe(link)
      const current = page.locator('[aria-current]')
      expect((await look(current)).color, forcedColors).toBe(chosen)
      const { x, y, width, height } = await box(current)
      expect(
        await shownAt(page, [
          { x: x + width / 2, y: y + height - 2 },
          { x: x + 1, y: y + height - 2 },
          { x: x + width / 2, y: y + 2 },
        ]),
        `${forcedColors}: a bar below, none above`,
      ).toEqual([bar, bar, paper])
      // The angle belongs to its link and has its color.
      const across = await shownAt(
        page,
        Array.from({ length: 24 }, (_, step) => ({
          x: angle.left + ((angle.right - angle.left) * step) / 24,
          y: (angle.top + angle.bottom) / 2,
        })),
      )
      expect(across, `${forcedColors}: the color of the angle`).toContain(link)
    }
  })
}

for (const { name, media } of [
  { name: 'light mode', media: { colorScheme: 'light' } },
  { name: 'dark mode', media: { colorScheme: 'dark' } },
  { name: 'light mode with more contrast', media: { colorScheme: 'light', contrast: 'more' } },
  { name: 'a contrast theme', media: { forcedColors: 'active' } },
] as const) {
  test(`the pictures of a number under a pointer and with the focus look like real ones, in ${name}`, async ({
    page,
  }) => {
    await page.emulateMedia(media)
    await page.goto(ROUTE)
    /** What the pictures show: a number among others, and the number of the current page in its box. */
    const pictures = []
    for (const kind of ['.pagination', '.pagination-current-in-box:not(.pagination)'])
      pictures.push({
        pointer: await look(page.locator(`main ${kind} .demo-pointer`)),
        focus: await look(page.locator(`main ${kind} .demo-focus`)),
      })
    for (const [index, { pointer, focus }] of pictures.entries()) {
      await openWithStyles(page, room(index ? BOXED : MIDDLE, '40rem'))
      const place = index ? 2 : 1
      const number = page.locator('.pagination-list a').nth(place)
      const rest = await look(number)
      await number.hover()
      const pointed = await look(number)
      expect(pointed).not.toEqual(rest)
      expect(pointed).toEqual(pointer)
      await page.mouse.move(0, 0)
      await page
        .locator('.pagination-list a')
        .nth(place - 1)
        .focus()
      await page.keyboard.press('Tab')
      await expect(number).toBeFocused()
      expect(await look(number)).toEqual(focus)
    }
  })
}

for (const { name, media } of [
  { name: 'light mode', media: { colorScheme: 'light' } },
  { name: 'dark mode', media: { colorScheme: 'dark' } },
  { name: 'a contrast theme', media: { forcedColors: 'active' } },
] as const) {
  test(`„…“ leaves the focus ring of the numbers beside it whole, on a phone and in a row, in ${name}`, async ({
    page,
  }) => {
    await page.emulateMedia(media)
    // In the narrowest place that holds all of them on one line, „…“ comes as close as 3 px.
    for (const width of ['17.25rem', '38rem']) {
      await openWithStyles(page, room(MIDDLE, width))
      const tops = (await boxes(page, '.pagination-list a')).map(({ y }) => Math.round(y))
      expect(new Set(tops).size, `${width}: numbers on one line`).toBe(1)
      const gaps = await page.locator('.pagination-gap').all()
      expect(gaps).toHaveLength(2)
      // „1“ and „4“ stand beside the first „…“, „6“ and „12“ beside the second.
      for (const index of [0, 1, 3, 4]) {
        const number = page.locator('.pagination-list a').nth(index)
        await page.locator('.pagination-previous').focus()
        await page.keyboard.press('Tab')
        await number.focus()
        const { x, y, width: wide, height } = await box(number)
        const ring = await number.evaluate((node) => {
          const style = getComputedStyle(node)
          return parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth)
        })
        expect(ring).toBeGreaterThan(0)
        const clip = {
          x: x - ring,
          y: y - ring,
          width: wide + 2 * ring,
          height: height + 2 * ring,
        }
        const shown = (await page.screenshot({ clip })).toString('base64')
        const style = await page.addStyleTag({
          content: '.pagination-gap { visibility: hidden }',
        })
        const alone = (await page.screenshot({ clip })).toString('base64')
        await style.evaluate((node: Element) => node.remove())
        expect(shown === alone, `${width}, number ${index + 1} of the list`).toBe(true)
      }
    }
  })
}

for (const { name, media } of [
  { name: 'light mode', media: { colorScheme: 'light' } },
  { name: 'dark mode', media: { colorScheme: 'dark' } },
  { name: 'light mode with more contrast', media: { colorScheme: 'light', contrast: 'more' } },
  { name: 'dark mode with more contrast', media: { colorScheme: 'dark', contrast: 'more' } },
  { name: 'a light contrast theme', media: { colorScheme: 'light', forcedColors: 'active' } },
  { name: 'a dark contrast theme', media: { colorScheme: 'dark', forcedColors: 'active' } },
] as const) {
  test(`in the variant the whole target of the current page is filled, and nothing else changes, in ${name}`, async ({
    page,
  }) => {
    const isForced = 'forcedColors' in media
    await page.emulateMedia(media)
    /** A number with four digits is wider than the smallest target, so a box with room of its own would show there. */
    const long = (sample: string) =>
      sample.replace(/(aria-current="page">[^]*?<\/span>)5/, '$11285')
    await openWithStyles(page, room(long(MIDDLE), '40rem'))
    await expect(page.locator('[aria-current]')).toHaveText('Seite 1285')
    const places = await boxes(page, TARGETS)
    await openWithStyles(page, room(long(BOXED), '40rem'))
    expect(await boxes(page, TARGETS), 'nothing moves').toEqual(places)

    await openWithStyles(page, room(MIDDLE, '40rem'))
    const other = await look(page.locator(TARGETS).nth(1))
    await openWithStyles(page, room(BOXED, '40rem'))
    expect(await look(page.locator(TARGETS).nth(1)), 'the other numbers stay').toEqual(other)

    const current = page.locator('[aria-current]')
    const { x, y, width, height } = await box(current)
    /** Right beside the figure, in its line: there browsers show the color of the page behind words in contrast themes. */
    const besideFigure = await current.evaluate((link) => {
      const line = document.createRange()
      line.selectNodeContents(link.lastChild!)
      const { left, top } = line.getBoundingClientRect()
      return { x: left + 1, y: top + 2 }
    })
    /** The box at its corners, and the page right beside them. */
    const corners = [
      [x + 1, y + 1],
      [x + width - 2, y + 1],
      [x + 1, y + height - 2],
      [x + width - 2, y + height - 2],
    ].map(([left, top]) => ({ x: left, y: top }))
    const around = [
      { x: x - 3, y: y + height / 2 },
      { x: x + width / 2, y: y + height + 3 },
    ]
    const [paper, fill, words, pointed] = await computed(
      page,
      isForced
        ? ['Canvas', 'Highlight', 'HighlightText', 'Highlight']
        : ['background', 'selected', 'on-selected', 'selected-hover'].map(
            (role) => `var(--dbf-color-role-${role})`,
          ),
    )
    expect(await shownAt(page, [besideFigure, ...corners, ...around])).toEqual([
      fill,
      fill,
      fill,
      fill,
      fill,
      paper,
      paper,
    ])
    expect(await look(current)).toMatchObject({ color: words, underline: 'none' })
    await expect(current).toHaveCSS('font-weight', '600')
    if (!isForced) {
      const [surface, ink, sheet] = [fill, words, paper].map(luminance)
      expect(ratio(ink, surface), 'the figure in the box').toBeGreaterThanOrEqual(7)
      expect(ratio(surface, sheet), 'the box on the page').toBeGreaterThanOrEqual(3)
      expect(ratio(ink, luminance(pointed)), 'under a pointer').toBeGreaterThanOrEqual(7)
      expect(pointed).not.toBe(fill)
    }

    // It is a link and answers a pointer; the figure keeps its color.
    await current.hover()
    expect(await shownAt(page, corners)).toEqual([pointed, pointed, pointed, pointed])
    expect(await look(current)).toMatchObject({
      color: words,
      underline: expect.stringMatching(/^underline/),
    })
    await page.mouse.move(0, 0)

    // The focus ring lies around the box and takes nothing of it. In contrast themes the page shows between them.
    await page.locator('.pagination-list a').nth(1).focus()
    await page.keyboard.press('Tab')
    await expect(current).toBeFocused()
    const [inside, beside] = await shownAt(page, [
      { x: x + 1, y: y + height / 2 },
      { x: x - 1, y: y + height / 2 },
    ])
    expect(inside, 'the box with the focus').toBe(fill)
    const [line] = await computed(page, ['var(--dbf-color-role-focus-inner)'])
    expect(beside, 'right beside it').toBe(isForced ? paper : line)
  })
}

test('after a tap on a touchscreen no link keeps the look of a pointer', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 800 },
  })
  const page = await context.newPage()
  for (const sample of [MIDDLE, BOXED]) {
    // The list of a page that changes without a reload stays where it is.
    await openWithStyles(page, room(sample.replaceAll(/href="[^"]*"/g, 'href="#room"'), '20rem'))
    for (const link of await page.locator(TARGETS).all()) {
      const rest = await look(link)
      await link.tap()
      expect(await link.evaluate((node) => node.matches(':hover'))).toBe(true)
      expect(await look(link), await link.innerText()).toEqual(rest)
    }
  }
  await context.close()
})

test('on paper a pagination is missing, except in the examples, which look like on a screen', async ({
  page,
}) => {
  await openWithStyles(page, room(MIDDLE, '40rem'))
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.pagination')).toBeHidden()
  await page.emulateMedia({ media: 'screen' })
  for (const width of [718, 642]) {
    await page.emulateMedia({ media: 'screen' })
    await page.setViewportSize({ width, height: 1000 })
    await page.goto(ROUTE)
    await page.emulateMedia({ media: 'print' })
    const pictures = page.locator('main .example-stage .pagination')
    await expect(pictures).toHaveCount(5)
    // The filled box prints as such, also where the browser leaves out backgrounds otherwise.
    const filled = page.locator('main .pagination.pagination-current-in-box [aria-current]')
    await expect(filled).toHaveCSS('print-color-adjust', 'exact')
    const [fill] = await computed(page, ['var(--dbf-color-role-selected)'])
    expect((await look(filled)).surface).toBe(fill)
    for (const [index, picture] of (await pictures.all()).entries()) {
      const links = await picture.locator('a').all()
      for (const link of links) await expect(link).toBeVisible()
      const centers = await Promise.all(
        [links[0], links.at(-1)!].map(async (link) => {
          const { y, height } = await box(link)
          return y + height / 2
        }),
      )
      const isNarrow = await picture.evaluate((node) => node.closest('.demo-column-phone') !== null)
      // On the narrower of the two sheets a figure has less than 38 rem inside.
      expect(centers[1] - centers[0] < 2, `${width} px, picture ${index + 1}: a row`).toBe(
        width === 718 && !isNarrow,
      )
    }
  }
})

test('the table of the page and its pictures show the pages that its rule names', async ({
  page,
}) => {
  await page.goto(ROUTE)
  const table = await page
    .locator('main table tbody tr')
    .evaluateAll((rows) =>
      rows
        .map((row) =>
          [...(row as HTMLTableRowElement).cells].map((cell) => cell.textContent.trim()),
        )
        .filter(([current]) => /^Seite \d+ von \d+$/.test(current)),
    )
  expect(table.length).toBeGreaterThan(3)
  for (const [where, pages] of table) {
    const [current, last] = where.match(/\d+/g)!.map(Number)
    // Before „…“ the build sets a space that does not break.
    expect(pages.split(/,\s/), where).toEqual(shownPages(current, last))
  }
  const pictures = await page.locator('main .example-stage .pagination').evaluateAll((all) =>
    all.map((navigation) => {
      const figure = (item: Element) => item.textContent.replace('Seite ', '')
      const items = [...navigation.querySelectorAll('.pagination-list > li')]
      return {
        current: Number(figure(navigation.querySelector('[aria-current]')!)),
        shown: items.map(figure),
        hasPrevious: navigation.querySelector('.pagination-previous') !== null,
        hasNext: navigation.querySelector('.pagination-next') !== null,
      }
    }),
  )
  expect(pictures).toHaveLength(5)
  for (const { current, shown, hasPrevious, hasNext } of pictures) {
    const last = Number(shown.at(-1))
    expect(shown).toEqual(shownPages(current, last))
    expect(hasPrevious).toBe(current > 1)
    expect(hasNext).toBe(current < last)
  }
  // At most seven numbers, however long the list is.
  for (let last = 1; last <= 60; last++)
    for (let current = 1; current <= last; current++)
      expect(
        shownPages(current, last).filter((item) => item !== '…').length,
        `${current} von ${last}`,
      ).toBeLessThanOrEqual(7)
})
