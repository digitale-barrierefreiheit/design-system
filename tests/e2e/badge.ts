/**
 * What a Badge has to do in every engine (docs/komponenten/badge.md, D-105), with the HTML as the page prints it: it
 * stands 8 to 9 px behind its name, without the underline of a link between both, begins at the edge on a line of its
 * own, while the name stays together with its whole underline, and leaves every line as high as it was; its label has
 * round ends, or corners as a variant, and a straight start where a bar stands, as high as the label at every scaling of
 * the screen, its number stands in a circle, and all of it grows with the text; its word stands below the words of its
 * column in a table; and an empty number leaves its room and nothing else.
 *
 * @module
 */
import { expect, type Browser, type Locator, type Page } from '@playwright/test'
import { shownAt } from './contrast'
import { withLargeText } from './reader-settings'
import { openWithStyles, samples } from './samples'

/** The HTML that the page prints: a list with a badge, an entry of a navigation, and a cell of a table. */
export const [LIST, ENTRY, CELL] = samples('komponenten/badge', 'html')

/** The gap and the badge behind a name, as the samples of the page hold them. */
const behindName = (sample: string): string =>
  sample.slice(sample.indexOf('<span'), sample.lastIndexOf('</a>'))

/** An emphasized word, the same one quietly, and a number with its hidden words. */
export const EMPHASIS = behindName(LIST)
export const WORD = EMPHASIS.replace(' badge-emphasis', '')
export const COUNT = behindName(ENTRY)

/** The other forms of an emphasized word, each in the place of the bar. */
export const FORMS = [
  'badge-emphasis-in-frame',
  'badge-emphasis-filled',
  'badge-error',
  'badge-warning',
  'badge-info',
  'badge-success',
  'badge-important',
].map((name) => EMPHASIS.replace('badge-emphasis', name))

/** The same label with corners. */
const square = (badge: string): string =>
  badge.replace(/(class="badge [^"]*|class="badge)"/, '$1 badge-square"')

const KINDS = { WORD, EMPHASIS, COUNT }

/** One of each thickness of the frame, which must not change how high a line is. */
const FRAMES = [WORD, EMPHASIS, FORMS[0], COUNT]

/** Where a badge may stand: each with what stands behind the name. */
const PLACES: Record<string, (badge: string) => string> = {
  text: (badge) => `<p>Lesekreis${badge}</p>`,
  'small text': (badge) => `<p class="text-small">Lesekreis${badge}</p>`,
  'a title of level 2': (badge) => `<h2>Lesekreis${badge}</h2>`,
  'a title of level 3': (badge) => `<h3>Lesekreis${badge}</h3>`,
  'a title of level 4': (badge) => `<h4>Lesekreis${badge}</h4>`,
  'a list of links': (badge) =>
    `<ul class="link-list" role="list"><li><a href="/">Lesekreis${badge}</a></li></ul>`,
  'a navigation': (badge) =>
    `<nav class="navigation navigation-row" aria-label="Test"><ul class="navigation-list"><li><a href="/">Lesekreis${badge}</a></li></ul></nav>`,
  'a card': (badge) =>
    `<ul class="card-list" role="list"><li class="card card-raised"><h3 class="card-title"><a href="/">Lesekreis${badge}</a></h3></li></ul>`,
  'a cell': (badge) =>
    `<table><tbody><tr><td>${badge.replace(/^<span[^>]*>, <\/span>/, '') || 'offen'}</td></tr></tbody></table>`,
}

/** The box of an element in the window. */
const box = async (element: Locator) => (await element.boundingBox())!

/** Gives the words of a link this width in the block around them, or in the link itself where it is one. */
const setRoom = (link: Locator, width: number) =>
  link.evaluate((node, size) => {
    let block: HTMLElement = node as HTMLElement
    while (getComputedStyle(block).display === 'inline') block = block.parentElement!
    Object.assign(block.style, { boxSizing: 'content-box', inlineSize: `${size}px` })
  }, width)

/** The box of the words before the gap. */
const nameBox = (element: Locator) =>
  element.evaluate((node) => {
    const words = document.createRange()
    words.selectNodeContents(node)
    words.setEndBefore(node.querySelector('.badge-separator')!)
    const { left, right, top, bottom } = words.getBoundingClientRect()
    return { left, right, top, bottom }
  })

/**
 * The place of a badge: right behind the name in both reading directions, with a gap that the underline of the link
 * leaves out, and at the edge where it has a line of its own.
 *
 * @param page - The page.
 */
export async function checkBadgePlace(page: Page): Promise<void> {
  await openWithStyles(
    page,
    `<main style="padding: 40px">${Object.values(KINDS)
      .map((badge) => `<p><a href="/">Lesekreis${badge}</a></p>`)
      .join('')}<p dir="rtl"><a href="/">ورشة إصلاح${WORD}</a></p></main>`,
  )
  const links = page.locator('main a')
  for (const index of [0, 1, 2, 3]) {
    const link = links.nth(index)
    const name = await nameBox(link)
    const badge = await box(link.locator('.badge, .badge-count'))
    const [start, end] = index === 3 ? [badge.x + badge.width, name.left] : [name.right, badge.x]
    // 8 or 9 px in whole pixels: as wide as the comma and its space, which each engine measures on its own.
    expect([8, 9], `gap ${index}`).toContain(Math.round(end - start))

    // From the top of the badge to its lower edge: under the name a line shows, in the gap nothing does.
    const heights = Array.from({ length: Math.round(badge.height) }, (_, step) => badge.y + step)
    const column = (x: number) =>
      shownAt(
        page,
        heights.map((y) => ({ x, y })),
      )
    const gap = await column((start + end) / 2)
    expect(new Set(gap).size, `nothing in the gap ${index}`).toBe(1)
    const under = await column(index === 3 ? name.left + 4 : name.right - 4)
    expect(new Set(under).size, `the name ${index} and its line`).toBeGreaterThan(1)
  }

  // Only as wide as the name: the badge goes to the next line as a whole and begins at the edge there. (A name with a
  // hyphen would break itself in Safari, which leaves no short word alone on the last line.)
  for (const index of [0, 1, 2]) {
    const link = links.nth(index)
    const { left, right } = await nameBox(link)
    await link.evaluate(
      (node, width) => {
        node.parentElement!.style.inlineSize = `${width}px`
      },
      right - left + 12,
    )
    const name = await nameBox(link)
    const badge = await box(link.locator('.badge, .badge-count'))
    expect(badge.y, `a line of its own ${index}`).toBeGreaterThan(name.bottom - 8)
    expect(badge.x, `at the edge ${index}`).toBeCloseTo(name.left, 0)
  }
}

/** A name of several words where the name fits and the badge does not: headings, a card, lists and a text. */
const WRAPPING: Record<string, (words: string) => string> = {
  'a title of level 2': (words) => `<h2><a href="/">${words}</a></h2>`,
  'a title of level 3': (words) => `<h3><a href="/">${words}</a></h3>`,
  'a title of level 4': (words) => `<h4><a href="/">${words}</a></h4>`,
  'a card': (words) =>
    `<div class="card card-raised"><h3 class="card-title"><a href="/">${words}</a></h3></div>`,
  'a list of links': (words) =>
    `<ul class="link-list" role="list"><li><a href="/">${words}</a></li></ul>`,
  'a navigation': (words) =>
    `<nav class="navigation" aria-label="Test"><ul class="navigation-list"><li><a href="/">${words}</a></li></ul></nav>`,
  text: (words) => `<p><a href="/">${words}</a></p>`,
}

/**
 * A name of several words stays together and only its badge goes to the next line, also where the lines of a heading
 * are balanced and where a browser leaves no short last line.
 *
 * @param page - The page.
 */
export async function checkNameStaysTogether(page: Page): Promise<void> {
  await openWithStyles(
    page,
    `<main style="padding: 40px">${Object.values(WRAPPING)
      .map((place) => `<div>${place(`Kochkurs für alle${WORD}`)}</div>`)
      .join('')}</main>`,
  )
  for (const [index, place] of Object.keys(WRAPPING).entries()) {
    const link = page.locator('main a').nth(index)
    const badge = link.locator('.badge')
    const wide = await nameBox(link)
    await setRoom(link, wide.right - wide.left + 12)
    const name = await nameBox(link)
    expect(name.bottom - name.top, `the name on one line, ${place}`).toBeCloseTo(
      wide.bottom - wide.top,
      0,
    )
    expect((await box(badge)).y, `the badge below it, ${place}`).toBeGreaterThan(name.bottom - 8)
  }
}

/**
 * A label on two lines, below the name of a link: its first line begins right below that name, and the whole underline
 * shows above it, also in a heading, whose lines stand close together. A dark label would hide what lies under it. (The
 * entries of a navigation have no underline.)
 *
 * @param page - The page.
 */
export async function checkUnderlineAboveBadge(page: Page): Promise<void> {
  const label = FORMS[1].replace('Abgesagt', 'Anmeldung nur noch für die Warteliste')
  /** The rows between letters and label that show the underline, in the window of a page with this margin. */
  const readRows = async (place: string, large: boolean, margin = '') => {
    const setting = large ? await withLargeText(page) : ''
    await openWithStyles(
      page,
      `${setting}<style>${margin}</style><main style="padding: 40px"><div class="prose" style="inline-size: ${large ? 480 : 240}px">${WRAPPING[place](`Kochkurs für alle${label}`)}</div></main>`,
    )
    const badge = await box(page.locator('main .badge'))
    const name = await nameBox(page.locator('main a'))
    expect(badge.height, `${place}: two lines`).toBeGreaterThan(large ? 80 : 40)
    const column = await shownAt(
      page,
      Array.from({ length: Math.ceil(name.bottom) + 60 - Math.floor(name.top) }, (_, down) => ({
        x: Math.round(badge.x) + 40,
        y: Math.floor(name.top) + down,
      })),
    )
    // From below: the label, the page, the underline, the page, the letters
    const [surface] = await shownAt(page, [{ x: 4, y: 4 }])
    const above = column.slice(0, Math.ceil(badge.y) - Math.floor(name.top) + (margin ? 0 : 1))
    const dark = column[Math.ceil(badge.y) - Math.floor(name.top) + 6]
    const rows = above.filter((color) => color !== dark).toReversed()
    const start = rows.findIndex((color) => color !== surface)
    return rows.slice(start).findIndex((color) => color === surface)
  }
  await page.setViewportSize({ width: 900, height: 700 })
  for (const large of [false, true])
    for (const place of Object.keys(WRAPPING).filter((name) => name !== 'a navigation')) {
      const whole = await readRows(place, large, '.badge.badge { margin-block-start: 40px }')
      expect(whole, `${place}: the underline shows`).toBeGreaterThan(0)
      expect(await readRows(place, large), `${place}, ${large ? 'large' : 'usual'} text`).toBe(
        whole,
      )
    }
}

/**
 * The bar of an emphasized word is as high as its label at every scaling of the screen, although browsers round the
 * edges of a frame to whole pixels of the screen, and those of a surface not always.
 *
 * @param browser - The browser.
 * @param baseURL - The address of the manual.
 */
export async function checkBarAtScalings(browser: Browser, baseURL?: string): Promise<void> {
  for (const deviceScaleFactor of [1, 1.25, 1.5, 1.75, 2]) {
    const page = await browser.newPage({
      baseURL,
      deviceScaleFactor,
      viewport: { width: 600, height: 500 },
    })
    // Labels at five places between two pixels
    await openWithStyles(
      page,
      `<main style="padding: 20.3px">${[0, 0.2, 0.4, 0.6, 0.8]
        .map((down) => `<p style="margin-block: ${8 + down}px">Lesekreis${EMPHASIS}</p>`)
        .join('')}</main>`,
    )
    const labels = await Promise.all((await page.locator('.badge').all()).map(box))
    for (const [index, { x, y, height }] of labels.entries()) {
      const steps = Array.from(
        { length: Math.ceil((height + 6) * deviceScaleFactor) },
        (_, step) => y - 3 + (step + 0.5) / deviceScaleFactor,
      )
      const [bar, label] = await Promise.all(
        [2, 7].map((across) =>
          shownAt(
            page,
            steps.map((down) => ({ x: x + across, y: down })),
          ),
        ),
      )
      const edges = (column: string[]) => [
        column.findIndex((color) => color !== column[0]),
        column.findLastIndex((color) => color !== column[0]),
      ]
      const away = edges(bar).map((edge, end) => Math.abs(edge - edges(label)[end]))
      expect(away, `label ${index + 1} at ${deviceScaleFactor * 100} %`).toEqual([0, 0])
    }
    await page.close()
  }
}

/**
 * In the cell of a table the word of a badge, whatever its form, stands below the words of the other rows, and it stays
 * on one line in a column that is meant to be narrower. Where the rows stack, its label stands a little further from the
 * name of its column than a plain word does.
 *
 * @param page - The page.
 */
export async function checkBadgeInTable(page: Page): Promise<void> {
  const IN_CELLS = [
    'badge',
    'badge badge-emphasis',
    'badge badge-emphasis-in-frame',
    'badge badge-warning',
  ].flatMap((classes) => [classes, `${classes} badge-square`])
  const row = (name: string, cell: string) =>
    `<tr role="row"><th scope="row" role="rowheader">${name}</th><td role="cell" data-label="Tag">Freitag</td>${cell}</tr>`
  const table = `<table role="table"><thead role="rowgroup"><tr role="row"><th scope="col">Termin</th><th scope="col">Tag</th><th scope="col">Status</th></tr></thead><tbody role="rowgroup">${[
    row('Lesekreis', '<td role="cell" data-label="Status"><span>Plätze frei</span></td>'),
    ...IN_CELLS.map((classes) => row('Reparatur-Café', CELL.replace('"badge"', `"${classes}"`))),
  ].join('')}</tbody></table>`
  const places = async (width: number) => {
    await page.setViewportSize({ width, height: 900 })
    await openWithStyles(
      page,
      `<main class="prose" style="padding: 16px"><div class="table-scroll">${table}</div></main>`,
    )
    const spans = page.locator('td > span')
    const boxes = await Promise.all((await spans.all()).map(box))
    const words = await spans.evaluateAll((nodes) =>
      nodes.map((node) => {
        const range = document.createRange()
        range.selectNodeContents(node)
        return range.getBoundingClientRect().left
      }),
    )
    return { plain: words[0], words: words.slice(1), labels: boxes.slice(1).map(({ x }) => x) }
  }
  const wide = await places(1000)
  for (const x of wide.words) expect(x, 'below the words above').toBeCloseTo(wide.plain, 0)
  const columns = [75, 20, 5].map((share) => `<col style="width: ${share}%">`).join('')
  await page.locator('table').evaluate((node, html) => {
    node.insertAdjacentHTML('afterbegin', `<colgroup>${html}</colgroup>`)
  }, columns)
  const heights = await page
    .locator('td > .badge')
    .evaluateAll((labels) => labels.map((label) => label.getBoundingClientRect().height))
  expect(new Set(heights.map(Math.round)), 'on one line in a narrow column').toEqual(new Set([26]))
  const stacked = await places(400)
  for (const x of stacked.labels) expect(x - stacked.plain, 'where rows stack').toBeCloseTo(2, 0)
}

/**
 * When everything is read while somebody is on the page, a script empties the dot: nothing of it is painted then, and
 * the entry behind it stays where it is.
 *
 * @param page - The page.
 */
export async function checkEmptyCount(page: Page): Promise<void> {
  await openWithStyles(
    page,
    `<main style="padding: 40px"><nav class="navigation navigation-row" aria-label="Test"><ul class="navigation-list"><li>${ENTRY}</li><li><a href="/">Termine</a></li></ul></nav></main>`,
  )
  const dot = page.locator('.badge-count')
  const next = page.locator('li').nth(1)
  const [before, place] = [await box(next), await box(dot)]
  await dot.evaluate((node) => node.replaceChildren())
  expect(await box(next), 'the entry behind it').toEqual(before)
  const steps = Array.from({ length: Math.round(place.height) }, (_, step) => step)
  const painted = await shownAt(
    page,
    steps.flatMap((down) => [4, 13, 22].map((x) => ({ x: place.x + x, y: place.y + down }))),
  )
  const [surface] = await shownAt(page, [{ x: 8, y: 8 }])
  expect(new Set(painted), 'nothing in its place').toEqual(new Set([surface]))
}

/**
 * A line with a badge is as high as the same line without one, wherever a badge may stand, in every window and also with
 * large text. (With text of 200 % in a window of a phone, where the headings of level 3 and 4 are as small as the text,
 * their lines are up to 6 px higher of 52: there the underline of a link counts more.)
 *
 * @param page - The page.
 */
export async function checkLinesWithBadges(page: Page): Promise<void> {
  const lines = Object.values(PLACES)
    .flatMap((place) => ['', ...FRAMES].map(place))
    .map((line) => `<div class="prose" style="padding: 8px">${line}</div>`)
    .join('')
  for (const [width, large] of [
    [1280, false],
    [390, false],
    [320, false],
    [1280, true],
  ] as const) {
    await page.setViewportSize({ width, height: 800 })
    const setting = large ? await withLargeText(page) : ''
    await openWithStyles(page, `${setting}<main>${lines}</main>`)
    const heights = await page
      .locator('main > div')
      .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().height))
    Object.keys(PLACES).forEach((place, index) => {
      const [without, ...others] = heights.slice(index * 5, index * 5 + 5)
      const about = expect.closeTo(without, 1)
      const where = `${place}, ${large ? 'large' : 'usual'} text at ${width} px`
      expect(others, where).toEqual(FRAMES.map(() => about))
    })
  }
}

/**
 * The shape of a badge: one height for all, round ends around a word, corners in the variant, a straight start where a
 * bar of 4 px stands, a circle around a figure, which gets wider with more of them, and the same measures twice as
 * large with text of 200 %.
 *
 * @param page - The page.
 */
export async function checkBadgeShape(page: Page): Promise<void> {
  const counts = ['3', '12', '250'].map((figure) => COUNT.replace('3<', `${figure}<`))
  const round = [WORD, EMPHASIS, ...FORMS]
  const labels = [...round, ...round.map(square)]
  for (const scale of [1, 2]) {
    const setting = scale === 2 ? await withLargeText(page) : ''
    // Every label has to be in the window: a point outside it has no color.
    await page.setViewportSize({ width: 1000, height: 3000 })
    await openWithStyles(
      page,
      `${setting}<main style="padding: 40px">${[...labels, ...counts]
        .map((badge) => `<p>Lesekreis${badge}</p>`)
        .join('')}</main>`,
    )
    const badges = page.locator('.badge, .badge-count')
    const boxes = await Promise.all((await badges.all()).map(box))
    const about = (value: number) => expect.closeTo(value * scale, 0)
    expect(boxes.map(({ height }) => height)).toEqual(boxes.map(() => about(26)))
    const [one, two, three] = boxes.slice(-3)
    expect(one.width, 'a circle').toBeCloseTo(one.height, 1)
    expect(two.width).toBeGreaterThan(one.width)
    expect(three.width).toBeGreaterThan(two.width)

    // The room before the first letter and after the last one, equally wide in a strong frame and with a bar.
    for (const index of labels.keys()) {
      const [before, after] = await badges.nth(index).evaluate((node) => {
        const words = document.createRange()
        words.selectNodeContents(node)
        const [inner, outer] = [words.getBoundingClientRect(), node.getBoundingClientRect()]
        return [inner.left - outer.left, outer.right - inner.right]
      })
      const [corners, bar] = [index >= round.length, index % round.length === 1]
      const [lead, room] = [!corners || bar ? 10 : 8, corners ? 8 : 10]
      expect([before, after], labels[index]).toEqual([about(lead), about(room)])
    }

    // At a round end the corner belongs to the page, everywhere else to the label. The start of a bar is straight.
    const [surface] = await shownAt(page, [{ x: 4, y: 4 }])
    const corners = await shownAt(
      page,
      boxes.flatMap(({ x, y, width }) => [
        { x: Math.ceil(x) + 1, y: Math.ceil(y) + 1 },
        { x: Math.floor(x + width) - 2, y: Math.ceil(y) + 1 },
      ]),
    )
    const free = boxes.map((_, index) => [0, 1].map((end) => corners[2 * index + end] === surface))
    expect(free).toEqual([
      ...round.map((_, index) => [index !== 1, true]),
      ...round.map(() => [false, false]),
      ...counts.map(() => [true, true]),
    ])

    // The bar is 4 px wide at every text size. It covers the frame of the label over its whole height, from the first
    // pixel on, and the label begins straight behind it, without the curve of a round end.
    for (const index of [1, round.length + 1]) {
      const { x, y, height } = boxes[index]
      const at = (across: number, down: number) => ({
        x: Math.round(x) + across,
        y: Math.round(y) + down,
      })
      const last = Math.round(height) - 1
      const [top, middle, bottom, edge, ...behind] = await shownAt(page, [
        at(0, 0),
        at(0, height / 2),
        at(0, last),
        at(3, height / 2),
        at(5, height / 2),
        at(5, 1),
        at(5, last - 1),
      ])
      expect([top, bottom, edge], 'one bar').toEqual([middle, middle, middle])
      expect(behind[0], 'the label behind it').not.toBe(middle)
      expect(behind, 'a straight start').toEqual([behind[0], behind[0], behind[0]])
    }

    // A label of several lines keeps the curve of one line, which does not cut into its words.
    const [curve] = await badges.evaluateAll((nodes) =>
      nodes.map((node) => parseFloat(getComputedStyle(node).borderTopRightRadius)),
    )
    expect(curve).toBeCloseTo(13 * scale, 1)
  }
}

/**
 * Long words in a narrow column: the label takes the width that there is, breaks inside it and leaves the page as wide
 * as the window.
 *
 * @param page - The page.
 */
export async function checkLongBadge(page: Page): Promise<void> {
  const setting = await withLargeText(page)
  await page.setViewportSize({ width: 320, height: 800 })
  await openWithStyles(
    page,
    `${setting}<main style="padding: 16px"><h3>Lesekreis${EMPHASIS.replace('Abgesagt', 'Anmeldefrist verlängert')}</h3></main>`,
  )
  const label = await box(page.locator('.badge'))
  const heading = await box(page.locator('h3'))
  expect(label.x, 'at the edge').toBeCloseTo(heading.x, 0)
  expect(label.x + label.width).toBeLessThanOrEqual(heading.x + heading.width + 0.5)
  expect(label.height, 'on several lines').toBeGreaterThan(52)
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0)
}
