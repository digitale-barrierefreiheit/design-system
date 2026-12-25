/**
 * What has to work in every engine where all possibilities of a Selection List stand in a box that scrolls
 * (docs/komponenten/selection-list.md, D-101), with the picture and the script of that page.
 *
 * The box is never higher than half of the window, and it ends in the middle of the words of a row, also where names
 * take two lines, after the window or the spacing of the text has changed, and in an area that opens later: phones
 * show no bar until somebody scrolls, and a box that ends between two rows looks like the whole list. So does the
 * picture of the page, at every width. Where only the row that it cuts would be missing, the box shows that, too, and
 * whoever has scrolled to the last row sees it whole after the window has got higher. Nothing in it scrolls to the
 * side. In a window so small that the box would show fewer than three whole rows there is none, also while somebody
 * searches: the whole list stands on the page.
 *
 * The Tab key goes through every row, and the arrow keys through a list of radio buttons, where Safari does not say
 * that a key has moved the focus; with the focus the rows before and after it show as well, also after the window has
 * changed, until somebody scrolls the box or clicks a row, also the one that is already chosen. Whoever reads on
 * further down stays there, with keys, with the wheel or as a screen reader scrolls, also when they zoom or come back
 * from another window. A click moves nothing and shows no focus ring, also one on a row that an edge of the box cuts,
 * although browsers bring into view what a click gives the focus. Nor does a row move at the very end of a page, or of
 * a part that scrolls in its place, which would get shorter with a name less. What follows the list stays right behind
 * it on a page shorter than the window, and moves by one line at most beside a longer column.
 *
 * A link before the search leads past the list; people see it only with the focus. The keys that scroll a page scroll
 * the box. A search shows what fits from its first row on, in a lower box if that is little. Below the box stand the
 * names of everything that is chosen, one on each line, also a single answer, which is in view as soon as the page has
 * loaded, and stays there until somebody scrolls the box; once a button has cleared the form, the box shows the same
 * rows as at the start. Without JavaScript search and names are missing, and the box scrolls all the same. Paper has
 * no box, nor the room that the list keeps free at the end of a page. The bar is there before anybody scrolls where the
 * browser leaves that to the page, which Firefox does not.
 *
 * Chromium runs these checks in selection-list.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { luminance, ratio, shownAt } from './contrast'
import { tabKey } from './manual-navigation'
import { TEXT_SPACING } from './reader-settings'
import { SCROLLING_MAIN } from './samples'
import { BOX, BOX_HTML, choice, clearForm, LIST, openList, shown, words } from './selection-list'

/** Room that the focus ring takes around a checkbox, in px. */
const RING = 6

/** The list with the link past it, which the picture of the page leaves out, because nobody can use it there. */
export const BOX_WITH_LINK = BOX.replace(
  '<div class="field selection-list-search">',
  '<a class="selection-list-skip" href="#liste-kasten-ende">Kriterien überspringen</a>$&',
)

/** The same list for a single answer, which already stands there when the page loads. */
const oneAnswer = (value: string): string =>
  BOX_WITH_LINK.replaceAll(
    'class="field-checkbox" type="checkbox"',
    'class="field-radio" type="radio"',
  )
    .replaceAll(' aria-invalid="false"', '')
    .replace('<fieldset class="field-group"', '$& role="radiogroup" aria-required="true"')
    .replace(`value="${value}"`, '$& checked')

/** The same list with its first rows only. */
const withRows = (count: number): string =>
  BOX_WITH_LINK.replace(
    /(<div class="field-choices"[^>]*>)(.*?)(<\/div>)/,
    (_, start: string, rows: string, end: string) =>
      start +
      rows
        .split(/(?=<label)/)
        .slice(0, count)
        .join('') +
      end,
  )

const boxOf = (page: Page): Locator => page.locator('.selection-list-scrolling > .field-choices')
const skipLink = (page: Page): Locator => page.getByRole('link', { name: 'Kriterien überspringen' })
const searchBox = (page: Page): Locator => page.getByLabel('Kriterium suchen')
/** The control that follows the list. */
const next = (page: Page): Locator => page.getByRole('button', { name: 'Weiter' })

/** Waits until the script of the page has answered to what has changed, which it does in the next frame. */
const answered = (page: Page): Promise<unknown> =>
  page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  )

/** Changes the window and waits for the script of the page. */
async function changeWindow(page: Page, width: number, height: number): Promise<void> {
  await page.setViewportSize({ width, height })
  await answered(page)
}

/** What people see of the box: its height, whether it scrolls, and which part of its rows shows. */
const look = (page: Page) =>
  boxOf(page).evaluate((box) => {
    const edge = box.getBoundingClientRect()
    const rows = [...box.children]
      .filter((row) => row.checkVisibility())
      .map((row) => {
        const words = document.createRange()
        words.selectNodeContents(row)
        return {
          row: row.getBoundingClientRect(),
          words: words.getBoundingClientRect(),
          line: words.getClientRects()[0],
        }
      })
    const { line } = rows.filter(({ row }) => row.top < edge.bottom - 1).at(-1)!
    return {
      height: edge.height,
      /** The height of everything in the box. */
      content: box.scrollHeight,
      scrolls: box.scrollHeight > box.clientHeight + 1,
      rows: rows.length,
      whole: rows.filter(({ row }) => row.top > edge.top - 1 && row.bottom < edge.bottom + 1)
        .length,
      /** The least height of a row, and the least room that it leaves above and below its words. */
      row: Math.min(...rows.map(({ row }) => row.height)),
      room: Math.min(...rows.map(({ row, words }) => row.height - words.height)),
      /** How much of the first line of the last row shows, from 0 to 1. */
      cut: (edge.bottom - line.top) / line.height,
      /** How far something reaches beyond the box or the window. Without a box the rows end where the frame does. */
      toTheSide: Math.max(
        getComputedStyle(box).overflowX === 'visible' ? 0 : box.scrollWidth - box.clientWidth,
        document.documentElement.scrollWidth - innerWidth,
      ),
    }
  })

/**
 * Checks the box in windows of several sizes: its height, the row that it cuts, a list that ends with that row, and
 * small windows, which show the whole list, also while somebody searches.
 *
 * @param page - A page.
 */
export async function checkBoxHeight(page: Page): Promise<void> {
  const windows = [
    { width: 1100, height: 800, whole: 7 },
    { width: 1100, height: 600, whole: 5 },
    // Names take two lines on phones, so fewer rows fit.
    { width: 390, height: 740, whole: 4 },
    { width: 320, height: 760, whole: 3 },
  ]
  const expectCut = async (at: { width: number; height: number; whole: number }, when: string) => {
    const where = `${at.width} × ${at.height} px, ${when}`
    const seen = await look(page)
    expect(seen.height, `half of the window at ${where}`).toBeLessThanOrEqual(at.height / 2)
    expect(seen.scrolls, where).toBe(true)
    expect(seen.rows, where).toBe(24)
    expect(seen.whole, `whole rows at ${where}`).toBeGreaterThanOrEqual(at.whole)
    expect(seen.row, `a target at ${where}`).toBeGreaterThan(43.9)
    expect(seen.room, `no row is lower than its words at ${where}`).toBeGreaterThan(8)
    expect(seen.cut, `the last row at ${where}`).toBeGreaterThan(0.35)
    expect(seen.cut, `the last row at ${where}`).toBeLessThan(0.65)
    expect(seen.toTheSide, `to the side at ${where}`).toBeLessThanOrEqual(0)
    return seen
  }
  const heights: number[] = []
  for (const size of windows) {
    await page.setViewportSize(size)
    await openList(page, BOX_WITH_LINK)
    heights.push((await expectCut(size, 'as the page loads')).height)
  }
  // Seven rows, half of the next one, and the line with the room above them.
  expect(heights[0], 'the highest box').toBeCloseTo(1 + 8 + 7 * 52 + 22, 0)
  // Whoever turns a phone or changes the window gets the same box as somebody who opens the page there.
  for (const [index, size] of windows.entries()) {
    await page.setViewportSize(size)
    await expect.poll(async () => (await look(page)).height).toBeCloseTo(heights[index], 0)
    await expectCut(size, 'after a change of the window')
  }

  await page.setViewportSize(windows[0])
  for (const [count, scrolls] of [
    [7, false],
    // The eighth would be the one that is cut, with nothing after it.
    [8, false],
    [9, true],
  ] as const) {
    await openList(page, withRows(count))
    const seen = await look(page)
    expect([seen.rows, seen.scrolls], `${count} rows`).toEqual([count, scrolls])
    if (!scrolls) expect(seen.whole, `${count} rows`).toBe(count)
  }

  for (const size of [
    { width: 1100, height: 380 },
    { width: 318, height: 800 },
    // Names in two lines: fewer than three rows would be whole.
    { width: 390, height: 440 },
    { width: 320, height: 440 },
  ]) {
    await page.setViewportSize(size)
    await openList(page, BOX_WITH_LINK)
    const where = `no box at ${size.width} × ${size.height} px`
    const expectAll = async (when: string) => {
      const seen = await look(page)
      expect([seen.scrolls, seen.whole], `${where}, ${when}`).toEqual([false, 24])
      expect(seen.height, `${where}, ${when}`).toBeGreaterThan(24 * 44 + 23 * 8 - 1)
      expect(seen.toTheSide, `${where}, ${when}`).toBeLessThanOrEqual(0)
    }
    await expectAll('as the page loads')
    await searchBox(page).fill('er')
    const found = await look(page)
    expect(found.rows, `${where}: more than a box would hold`).toBeGreaterThan(6)
    expect([found.scrolls, found.whole], `${where}, in a search`).toEqual([false, found.rows])
    await searchBox(page).fill('')
    await expectAll('after a search')
  }
  // Somebody who turns the phone gets a box, and none again in the small window.
  await changeWindow(page, 320, 760)
  await expect.poll(async () => (await look(page)).scrolls).toBe(true)
  await changeWindow(page, 320, 440)
  await expect.poll(async () => (await look(page)).scrolls).toBe(false)
}

/** Waits until the box ends in the middle of the words of a row: the script measures the rows a frame after a change. */
async function expectWordsCut(page: Page, when: string): Promise<void> {
  const fromMiddle = async () => Math.abs((await look(page)).cut - 0.5)
  await expect.poll(fromMiddle, `the last row ${when}`).toBeLessThan(0.15)
}

/**
 * Checks that the box ends inside the words of a row whatever changes its rows after the page has loaded: the spacing
 * that a reader's style sheet sets, and an area that opens later, in which an answer further down is in view, too.
 *
 * @param page - A page.
 */
export async function checkBoxAfterChanges(page: Page): Promise<void> {
  for (const width of [390, 360]) {
    await page.setViewportSize({ width, height: 740 })
    await openList(page, BOX_WITH_LINK)
    await expectWordsCut(page, `at ${width} px`)
    const { content } = await look(page)
    await page.addStyleTag({ content: TEXT_SPACING })
    const added = async () => (await look(page)).content - content
    await expect.poll(added, `more lines at ${width} px`).toBeGreaterThan(40)
    await expectWordsCut(page, `with text spacing at ${width} px`)
  }
  await openList(page, `<details><summary>Kriterien</summary>${oneAnswer('2.5.8')}</details>`)
  await expect(boxOf(page)).toBeHidden()
  await page.getByText('Kriterien', { exact: true }).click()
  const inBox = () =>
    boxOf(page).evaluate((box) => {
      const edge = box.getBoundingClientRect()
      const row = box.querySelector(':checked')!.closest('.field-choice')!.getBoundingClientRect()
      return row.top >= edge.top && row.bottom <= edge.bottom
    })
  await expect.poll(inBox, 'the answer in an area that opens later').toBe(true)
  await boxOf(page).evaluate((box) => (box.scrollTop = 0))
  await expectWordsCut(page, 'in an area that opens later')

  // The box gets higher with the window, or stays as it is: the last row stays whole at its end.
  for (const [width, height, more] of [
    [320, 760, 1],
    [390, 740, 1],
    [390, 740, 56],
  ]) {
    await page.setViewportSize({ width, height })
    await openList(page, BOX_WITH_LINK)
    const { scrolls } = await look(page)
    expect(scrolls, `a box at ${width} × ${height} px`).toBe(true)
    await boxOf(page).evaluate((box) => (box.scrollTop = box.scrollHeight))
    await changeWindow(page, width, height + more)
    const hiddenPart = await boxOf(page).evaluate((box) => {
      const last = box.lastElementChild!.getBoundingClientRect()
      return last.bottom - box.getBoundingClientRect().bottom
    })
    expect(hiddenPart, `of the last row at ${width} px, ${more} px higher`).toBeLessThan(0.5)
  }
}

/**
 * Checks the picture of the box in the manual: like the real one it ends inside the words of a row at every width, and
 * a small window shows the whole list.
 *
 * @param page - A page.
 */
export async function checkBoxPicture(page: Page): Promise<void> {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/komponenten/selection-list')
  for (const width of [390, 320, 344, 360, 375, 412, 430, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await expectWordsCut(page, `of the picture at ${width} px`)
    expect((await look(page)).height, `at ${width} px`).toBeLessThanOrEqual(400)
  }
  await page.setViewportSize({ width: 390, height: 440 })
  await expect.poll(async () => (await look(page)).whole, 'in a small window').toBe(24)
}

/** The names of all rows, in their order. */
const names = (page: Page): Promise<string[]> =>
  boxOf(page)
    .locator('.field-choice')
    .evaluateAll((rows) => rows.map((row) => row.textContent!.trim()))

/** What the edges of box and window leave out of the row with the focus, and of the lines right before and after it. */
const hiddenAtFocus = (page: Page): Promise<string[]> =>
  page.evaluate((ring) => {
    const control = document.activeElement!
    const row = control.closest('.field-choice')
    if (!row) return ['the focus is elsewhere']
    const edge = row.parentElement!.getBoundingClientRect()
    const [top, bottom] = [Math.max(edge.top, 0), Math.min(edge.bottom, innerHeight)]
    const isOut = (part: DOMRect, room = 0) =>
      part.top - room < top - 0.5 || part.bottom + room > bottom + 0.5
    const lines = (of: Element) => {
      const range = document.createRange()
      range.selectNodeContents(of)
      return [...range.getClientRects()]
    }
    const { previousElementSibling: before, nextElementSibling: after } = row
    return [
      ...(isOut(control.getBoundingClientRect(), ring) ? ['its checkbox'] : []),
      ...(lines(row).some((line) => isOut(line)) ? ['its words'] : []),
      ...(before && isOut(lines(before).at(-1)!) ? ['the row before it'] : []),
      ...(after && isOut(lines(after)[0]) ? ['the row after it'] : []),
    ]
  }, RING)

/**
 * Checks the keyboard: from the link to the search, through every row to what follows, and back; and through a list of
 * radio buttons with the arrow keys. With the focus a row shows as a whole, also a name in several lines, with the ring
 * around its checkbox and with the nearest line of the rows before and after it, in the box and in the window. The keys
 * that scroll a page scroll the box, and the page stays.
 *
 * @param page - A page.
 */
export async function checkKeysInBox(page: Page): Promise<void> {
  const tab = tabKey(page)
  const hidden = () => hiddenAtFocus(page)
  for (const size of [
    { width: 1100, height: 700 },
    // A box of three rows, most of them with names in two lines.
    { width: 390, height: 664 },
  ]) {
    await page.setViewportSize(size)
    await openList(page, BOX_WITH_LINK)
    await page.keyboard.press(tab)
    await expect(skipLink(page)).toBeFocused()
    await page.keyboard.press(tab)
    await expect(searchBox(page), 'after the link').toBeFocused()
    const all = await names(page)
    expect(all).toHaveLength(24)
    for (const name of all) {
      await page.keyboard.press(tab)
      await expect(choice(page, name), 'the box itself is no stop').toBeFocused()
      await expect.poll(hidden, `${name}, ${size.width} px`).toEqual([])
    }
    await page.keyboard.press(tab)
    await expect(next(page), 'after the last row').toBeFocused()
    for (const name of all.toReversed()) {
      await page.keyboard.press(`Shift+${tab}`)
      await expect(choice(page, name), 'and back').toBeFocused()
      await expect.poll(hidden, `back to ${name}, ${size.width} px`).toEqual([])
    }

    await openList(page, oneAnswer(all[0].split(' ')[0]))
    await searchBox(page).focus()
    await page.keyboard.press(tab)
    await expect(choice(page, all[0]), 'the chosen radio button').toBeFocused()
    for (const [key, names] of [
      ['ArrowDown', all.slice(1)],
      ['ArrowUp', all.slice(0, -1).toReversed()],
    ] as const)
      for (const name of names) {
        await page.keyboard.press(key)
        await expect(choice(page, name), key).toBeFocused()
        await expect(choice(page, name), key).toBeChecked()
        await expect.poll(hidden, `${key} to ${name}, ${size.width} px`).toEqual([])
      }
    await openList(page, BOX_WITH_LINK)
  }

  const place = () => boxOf(page).evaluate((box) => Math.round(box.scrollTop))
  const end = () => boxOf(page).evaluate((box) => Math.round(box.scrollHeight - box.clientHeight))
  /** Waits until the box has come to rest: some browsers let it glide, and the next key would begin on its way. */
  const rest = async () => {
    let last = -1
    await expect
      .poll(async () => {
        const before = last
        last = await place()
        return last === before
      })
      .toBe(true)
  }
  await choice(page, (await names(page))[0]).focus()
  const above = await page.evaluate(() => scrollY)
  for (const [key, isThere] of [
    ['End', async () => Math.abs((await place()) - (await end())) <= 1],
    ['Home', async () => (await place()) === 0],
    ['PageDown', async () => (await place()) > 100],
    ['PageUp', async () => (await place()) === 0],
    ['ArrowDown', async () => (await place()) > 0],
  ] as const) {
    await page.keyboard.press(key)
    await expect.poll(isThere, `the box after ${key}`).toBe(true)
    await rest()
    expect(await page.evaluate(() => scrollY), `the page after ${key}`).toBe(above)
  }
}

/**
 * Checks that the row with the focus stays in view, with its neighbors, when the window changes and the box gets lower
 * or higher, also after a choice with the keyboard, while the page stays where somebody has scrolled it since; and that
 * a click moves nothing in the box, also right after the keyboard.
 *
 * @param page - A page.
 */
export async function checkFocusInBox(page: Page): Promise<void> {
  const rows = boxOf(page).locator('.field-choice')
  const focusRow = async (index: number) => {
    await searchBox(page).focus()
    await page.keyboard.press('Shift')
    await rows.nth(index).locator('input').focus()
  }
  for (const [from, to] of [
    // The bars of the browser come back, the phone or the tablet is turned, and the bars go.
    [
      [390, 740],
      [390, 664],
    ],
    [
      [768, 1024],
      [1024, 768],
    ],
    [
      [390, 664],
      [390, 740],
    ],
  ])
    for (const index of [5, 11, 17, 22]) {
      await page.setViewportSize({ width: from[0], height: from[1] })
      if (index === 5) await openList(page, BOX_WITH_LINK)
      await focusRow(index)
      const isChosen = index % 2 === 0
      if (isChosen) await page.keyboard.press('Space')
      await changeWindow(page, to[0], to[1])
      const where = `row ${index + 1}, ${from.join(' × ')} px, then ${to.join(' × ')} px`
      const state = isChosen ? 'chosen with the space bar' : 'with the focus alone'
      await expect.poll(() => hiddenAtFocus(page), `${where}, ${state}`).toEqual([])
    }

  await page.setViewportSize({ width: 390, height: 740 })
  await openList(page, oneAnswer(''))
  await searchBox(page).focus()
  await page.keyboard.press(tabKey(page))
  for (let count = 0; count < 9; count++) await page.keyboard.press('ArrowDown')
  await expect(rows.nth(9).locator('input')).toBeChecked()
  await changeWindow(page, 390, 664)
  const hidden = () => hiddenAtFocus(page)
  await expect.poll(hidden, 'a radio button that arrow keys have chosen').toEqual([])

  await page.setViewportSize({ width: 390, height: 740 })
  await openList(page, BOX_WITH_LINK)
  await focusRow(22)
  await page.evaluate(() => {
    document.body.style.paddingBlockEnd = '3000px'
    scrollTo(0, 1500)
  })
  const scrolled = () => page.evaluate(() => Math.round(scrollY))
  expect(await scrolled()).toBe(1500)
  await changeWindow(page, 390, 664)
  expect(await scrolled(), 'the page, with the focus out of view').toBe(1500)

  await openList(page, BOX_WITH_LINK)
  await focusRow(3)
  await boxOf(page).evaluate((box) => (box.scrollTop = 500))
  const edge = (await boxOf(page).boundingBox())!
  const [x, y] = [edge.x + edge.width / 2, edge.y + edge.height - 40]
  const under = await page.evaluate(
    ([x, y]) => document.elementFromPoint(x, y)!.closest('.field-choice')!.textContent!.trim(),
    [x, y],
  )
  await page.mouse.click(x, y)
  await expect(choice(page, under), 'the row that was clicked').toBeChecked()
  expect(await boxOf(page).evaluate((box) => box.scrollTop), 'the box after a click').toBe(500)
}

/** Where the box and the page stand as soon as both rest: some browsers scroll a moment after a click. */
const standingAt = (page: Page): Promise<{ box: number; page: number }> =>
  page.evaluate(async () => {
    const box = document.querySelector('.selection-list .field-choices')!
    const main = document.querySelector('main')!
    const read = () => `${box.scrollTop} ${scrollY} ${main.scrollTop}`
    for (let [last, times] = ['', 0]; times < 8; last = read()) {
      await new Promise(requestAnimationFrame)
      times = read() === last ? times + 1 : 0
    }
    return { box: Math.round(box.scrollTop), page: Math.round(scrollY + main.scrollTop) }
  })

/** Scrolls the page to its very end, or its `<main>` where that scrolls. */
const scrollToEnd = (page: Page): Promise<void> =>
  page.evaluate(() => {
    scrollTo(0, 1e6)
    document.querySelector('main')!.scrollTop = 1e6
  })

/**
 * Checks a click on a row that shows as a whole: it moves neither the box nor the page and shows no focus ring, also
 * where the browser does not know the option with which the script asks for that (older-browsers.e2e.spec.ts).
 *
 * @param page - A page.
 */
export async function checkClickedRows(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1100, height: 900 })
  for (const [form, list] of [
    ['checkboxes', BOX_WITH_LINK],
    ['radio buttons', oneAnswer('')],
  ]) {
    await openList(page, list)
    await boxOf(page).evaluate((box) => box.scrollIntoView({ block: 'center' }))
    const rows = boxOf(page).locator('.field-choice')
    for (const index of [6, 1, 5]) {
      const where = `${form}, row ${index + 1}`
      const { x, y, height } = (await rows.nth(index).boundingBox())!
      const before = await standingAt(page)
      await page.mouse.click(x + 90, y + height / 2)
      expect(await standingAt(page), where).toEqual(before)
      await expect(rows.nth(index).locator('input'), where).toBeChecked()
      await expect(page.locator(':focus-visible'), `${where}: the focus ring`).toHaveCount(0)
    }
  }
}

/**
 * Checks a click on the row that an edge of the box cuts, at both edges, for several answers and for a single one:
 * neither the box nor the page moves, and a second click on the same place hits the same row.
 *
 * @param page - A page.
 */
export async function checkCutRows(page: Page): Promise<void> {
  for (const [form, list] of [
    ['checkboxes', BOX_WITH_LINK],
    ['radio buttons', oneAnswer('1.2.5')],
  ])
    for (const [width, height] of [
      [1100, 900],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height })
      await openList(page, list)
      await boxOf(page).evaluate((box) => box.scrollIntoView({ block: 'center' }))
      let clicked = 0
      for (const from of [0, 120, 1e6])
        for (const isLower of [true, false]) {
          const spot = await boxOf(page).evaluate(
            (box, { from, isLower }) => {
              // Whoever comes from another place has the focus elsewhere.
              const before = document.activeElement as HTMLElement
              before.blur()
              box.scrollTop = from
              const { left, top } = box.getBoundingClientRect()
              const upper = top + box.clientTop
              const edge = isLower ? upper + box.clientHeight : upper
              const row = [...box.children].find((row) => {
                const { top, bottom } = row.getBoundingClientRect()
                return top < edge - 2 && bottom > edge + 2
              })
              const y = isLower ? edge - 4 : edge + 4
              return row && { x: left + 90, y, name: row.textContent.trim() }
            },
            { from, isLower },
          )
          // The first row and the last one are whole.
          if (!spot) continue
          const where = `${form}, ${width} px, ${isLower ? 'lower' : 'upper'} edge, from ${from} px on`
          const before = await standingAt(page)
          for (const isSecond of [false, true]) {
            const when = `${where}, ${isSecond ? 'second' : 'first'} click`
            await page.mouse.click(spot.x, spot.y)
            expect(await standingAt(page), when).toEqual(before)
            await expect(choice(page, spot.name), when).toBeChecked({
              checked: !isSecond || form === 'radio buttons',
            })
          }
          clicked++
        }
      expect(clicked, `${form}, ${width} px: rows that an edge cuts`).toBe(4)
    }
}

/**
 * Checks a box at the very end of a page, or of a part that scrolls in its place: a name less below the box makes the
 * page shorter, and yet no row moves, with several answers and with a single one whose name takes fewer lines than the
 * one before.
 *
 * @param page - A page.
 */
export async function checkBoxAtEndOfPage(page: Page): Promise<void> {
  const long = '1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus'
  const short = ['1.2.4 Untertitel (Live)', '2.4.7 Fokus sichtbar', '4.1.3 Statusmeldungen']
  await page.setViewportSize({ width: 390, height: 740 })
  for (const [form, list, first] of [
    ['checkboxes', BOX_WITH_LINK, [long, ...short]],
    ['radio buttons', oneAnswer('1.2.5'), [long]],
    [
      'checkboxes in a page whose main part scrolls',
      SCROLLING_MAIN + BOX_WITH_LINK,
      [long, ...short],
    ],
  ] as const) {
    const isSeveral = form.startsWith('checkboxes')
    await openList(page, list)
    for (const name of first) await choice(page, name).check()
    for (const name of isSeveral ? first : short) {
      const row = boxOf(page).locator('.field-choice').filter({ hasText: name })
      await scrollToEnd(page)
      await row.evaluate((row: HTMLElement) => (row.parentElement!.scrollTop = row.offsetTop - 60))
      const before = await standingAt(page)
      expect(before.page, `${form}: the page is higher than the window`).toBeGreaterThan(60)
      const place = async () => (await row.boundingBox())!
      const { x, y } = await place()
      await page.mouse.click(x + 90, y + 14)
      await standingAt(page)
      await expect(choice(page, name), `${form}: ${name}`).toBeChecked({ checked: !isSeveral })
      expect(Math.abs((await place()).y - y), `${form}: px that ${name} moves`).toBeLessThan(1)
    }
  }
}

/**
 * Checks a list on a page that is shorter than the window, where nothing can move down: what follows the list stays
 * right behind it, whatever somebody chooses, and moves only with a name that comes or goes below a box.
 *
 * @param page - A page.
 */
export async function checkListOnShortPage(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1100, height: 2400 })
  for (const [form, list] of [
    ['the most frequent ones first', LIST],
    ['a box', BOX_WITH_LINK],
  ]) {
    await openList(page, list)
    expect(
      await page.evaluate(() => document.body.scrollHeight < innerHeight),
      `${form}: the page is shorter than the window`,
    ).toBe(true)
    const behind = () =>
      page.evaluate(() => {
        const { bottom } = document.querySelector('.selection-list')!.getBoundingClientRect()
        return document.querySelector('.actions')!.getBoundingClientRect().top - bottom
      })
    const before = await behind()
    const second = page.locator('.selection-list .field-choice input').nth(1)
    for (const isChosen of [true, false]) {
      await second.setChecked(isChosen)
      const words = `${form}: px between the list and the button, ${isChosen ? 'with' : 'without'} an answer`
      expect(Math.abs((await behind()) - before), words).toBeLessThan(1)
    }
  }
}

/**
 * Checks a list in a form that ends before the page does, because a column beside it is longer: at the very end of the
 * page a choice moves no row, and the button behind the list only by the line of a name.
 *
 * @param page - A page.
 */
export async function checkListBesideColumn(page: Page): Promise<void> {
  const line = 28
  await page.setViewportSize({ width: 1100, height: 800 })
  for (const [form, list] of [
    ['the most frequent ones first', LIST],
    ['a box', BOX_WITH_LINK],
  ])
    for (const longer of [80, 300]) {
      const column =
        '<div id="column" style="position: absolute; inset-block-start: 0; inline-size: 1px"></div>'
      await openList(page, list + column)
      // With the first name below a box the words before it come, too.
      await page.locator('.selection-list .field-choice input').first().check()
      await page.evaluate((longer) => {
        const { bottom } = document.querySelector('#below')!.getBoundingClientRect()
        document.getElementById('column')!.style.blockSize = `${bottom + longer}px`
        scrollTo(0, 1e6)
      }, longer)
      const row = page.locator('.selection-list .field-choice').nth(4)
      await expect(row, `${form}: at the end of the page`).toBeInViewport({ ratio: 1 })
      const places = async () => [(await row.boundingBox())!.y, (await next(page).boundingBox())!.y]
      for (const isChosen of [true, false]) {
        const before = await places()
        await row.locator('input').setChecked(isChosen)
        await standingAt(page)
        const [ofRow, ofButton] = (await places()).map((y, index) => Math.abs(y - before[index]))
        const where = `${form}, a column ${longer} px longer, ${isChosen ? 'with' : 'without'} an answer`
        expect(ofRow, `${where}: px that the row moves`).toBeLessThan(1)
        expect(ofButton, `${where}: px that the button moves`).toBeLessThan(line + 1)
      }
    }
}

/** How people read on in a box. A screen reader scrolls it without a key, a wheel or a finger. */
const WAYS_ON: Record<string, (page: Page) => Promise<unknown>> = {
  'arrow keys': async (page) => {
    for (let count = 0; count < 8; count++) await page.keyboard.press('ArrowDown')
  },
  'Page Down': (page) => page.keyboard.press('PageDown'),
  'the wheel': async (page) => {
    await boxOf(page).hover()
    await page.mouse.wheel(0, 400)
  },
  'a screen reader': (page) => boxOf(page).evaluate((box) => (box.scrollTop = 500)),
}

/**
 * Checks a box in which a click or the Tab key gives a row the focus and somebody then reads on further down: a key
 * that moves no focus, such as the one for zooming, and the smaller window after it take nobody back to that row.
 *
 * @param page - A page.
 */
export async function checkBoxAfterZooming(page: Page): Promise<void> {
  for (const [form, list] of [
    ['checkboxes', BOX_WITH_LINK],
    ['radio buttons', oneAnswer('')],
  ])
    for (const isClicked of [true, false])
      for (const [way, readOn] of Object.entries(WAYS_ON)) {
        // They move the choice there.
        if (form === 'radio buttons' && way === 'arrow keys') continue
        const where = `${form}, ${isClicked ? 'a click' : 'the Tab key'}, then ${way}`
        await page.setViewportSize({ width: 1280, height: 900 })
        await openList(page, list)
        if (isClicked) await boxOf(page).locator('.field-choice').nth(1).click()
        else {
          await searchBox(page).focus()
          await page.keyboard.press(tabKey(page))
        }
        await readOn(page)
        const place = async () => (await standingAt(page)).box
        await expect.poll(place, `${where}: the box scrolls`).toBeGreaterThan(100)
        const before = await place()
        await page.keyboard.press(isClicked ? 'Control' : 'Shift')
        await changeWindow(page, 1164, 818)
        expect(await place(), `${where}: the box in a smaller window`).toBe(before)
      }
}

/**
 * Checks a click on the answer that is already chosen, of which a page hears nothing but the click itself: the box then
 * stands as somebody needs it, and stays so in a window of another size.
 *
 * @param page - A page.
 */
export async function checkClickedAnswer(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openList(page, oneAnswer('1.4.12'))
  const place = async () => (await standingAt(page)).box
  const before = await place()
  expect(before, 'the box has scrolled to the answer').toBeGreaterThan(100)
  await boxOf(page).getByText('1.4.12').click()
  expect(await place(), 'after a click').toBe(before)
  await changeWindow(page, 1270, 900)
  expect(await place(), 'after a click, in another window').toBe(before)
}

/**
 * Checks a box that somebody has scrolled while the keyboard has the focus on one of its rows, and who then goes to
 * another window: on the way back browsers say once more what has the focus, and the box stays. Once a key gives that
 * row the focus anew, it shows again.
 *
 * @param page - A page.
 */
export async function checkBoxOnReturn(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1100, height: 800 })
  for (const [form, list] of [
    ['checkboxes', BOX_WITH_LINK],
    ['radio buttons', oneAnswer('')],
  ]) {
    await openList(page, list)
    const first = boxOf(page).locator('input').first()
    await searchBox(page).focus()
    await page.keyboard.press(tabKey(page))
    await expect(first, form).toBeFocused()
    await boxOf(page).evaluate((box) => (box.scrollTop = 500))
    await standingAt(page)
    // What browsers send then, in this order: the control is still `document.activeElement` at the first event.
    await first.evaluate((input) => {
      for (const type of ['focusout', 'focusin'])
        input.dispatchEvent(new FocusEvent(type, { bubbles: true }))
    })
    expect((await standingAt(page)).box, `${form}: the box after another window`).toBe(500)
    await page.keyboard.press(`Shift+${tabKey(page)}`)
    await expect(searchBox(page), form).toBeFocused()
    await page.keyboard.press(tabKey(page))
    await expect.poll(() => hiddenAtFocus(page), `${form}: the row once more`).toEqual([])
  }
}

/**
 * Checks a box after a button has cleared the form: it shows the same rows as when the page has loaded, the first ones
 * or those around the answer that stood there from the start.
 *
 * @param page - A page.
 */
export async function checkClearedBox(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1100, height: 900 })
  for (const [form, list] of [
    ['checkboxes', BOX_WITH_LINK],
    ['radio buttons', oneAnswer('')],
    ['a radio button that is chosen', oneAnswer('1.4.12')],
  ]) {
    await openList(page, list)
    const start = (await standingAt(page)).box
    expect(start > 0, `${form}: the box begins further down`).toBe(form.startsWith('a '))
    await choice(page, '4.1.3 Statusmeldungen').check()
    await boxOf(page).evaluate((box) => (box.scrollTop = 1e6))
    expect((await standingAt(page)).box, form).toBeGreaterThan(start + 200)
    await clearForm(page)
    await expect(choice(page, '4.1.3 Statusmeldungen'), form).not.toBeChecked()
    await expect.poll(async () => (await standingAt(page)).box, form).toBe(start)
  }
}

/**
 * Checks the link past the list: hidden until it has the focus, then a target of 44 px in view, and with the Enter key
 * the Tab key goes on behind the list, in view.
 *
 * @param page - A page.
 */
export async function checkLinkPastList(page: Page): Promise<void> {
  const tab = tabKey(page)
  for (const size of [
    { width: 1100, height: 700 },
    { width: 390, height: 740 },
    { width: 1100, height: 380 },
  ]) {
    const where = `${size.width} × ${size.height} px`
    await page.setViewportSize(size)
    await openList(page, BOX_WITH_LINK)
    const link = page.locator('.selection-list-skip')
    expect((await link.boundingBox())!.height, `without the focus at ${where}`).toBeLessThan(2)
    const before = await searchBox(page).boundingBox()
    await page.keyboard.press(tab)
    await expect(link).toBeFocused()
    await expect(link).toBeInViewport({ ratio: 1 })
    expect((await link.boundingBox())!.height, where).toBeGreaterThan(43.9)
    // Its words lie on a surface of their own, and nothing in the list moves for them.
    expect(await searchBox(page).boundingBox(), where).toEqual(before)
    const isOnTop = await link.evaluate((element) => {
      const { left, right, top, bottom } = element.getBoundingClientRect()
      const [x, y] = [(left + right) / 2, (top + bottom) / 2]
      return document.elementFromPoint(x, y) === element
    })
    expect(isOnTop, `nothing covers it at ${where}`).toBe(true)
    await page.keyboard.press('Enter')
    await expect.poll(() => page.evaluate(() => location.hash)).toBe('#liste-kasten-ende')
    // The page goes along to the end of the list, also of one without a box, which is higher than the window.
    const end = () =>
      page
        .locator('.selection-list')
        .evaluate((list) => innerHeight - list.getBoundingClientRect().bottom)
    await expect.poll(end, `the end of the list at ${where}`).toBeGreaterThanOrEqual(-1)
    await page.keyboard.press(tab)
    await expect(next(page), `after the link at ${where}`).toBeFocused()
    await expect(next(page), where).toBeInViewport({ ratio: 1 })
    expect(await boxOf(page).evaluate((box) => box.scrollTop), `the box at ${where}`).toBe(0)
  }
}

/**
 * Checks what stands around the box and in it while somebody chooses and searches: the numbers, the names of everything
 * that is chosen, in the order of the list, and what was found from its first row on, in a box that is only as high.
 *
 * @param page - A page.
 */
export async function checkSearchInBox(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1100, height: 800 })
  await openList(page, BOX_WITH_LINK)
  const line = page.locator('.selection-list-chosen')
  expect(await words(page)).toEqual(['24 Kriterien, nichts ausgewählt', '–', ''])
  await expect(line, 'nothing chosen').toBeHidden()
  const { height } = await look(page)
  // Safari reports a script that measures rows and changes them with that, and so do programs that watch a website.
  await page.evaluate(() => {
    const reports: string[] = []
    window.addEventListener('error', ({ message }) => reports.push(message))
    Object.assign(window, { reports })
  })
  await choice(page, '2.4.7 Fokus sichtbar').check()
  await choice(page, '1.4.3 Kontrast (Minimum)').check()
  const chosen = 'Ausgewählt: | 1.4.3 Kontrast (Minimum) | 2.4.7 Fokus sichtbar'
  expect(await words(page)).toEqual(['24 Kriterien, 2 ausgewählt', '–', chosen])
  await expect(line).toBeVisible()

  const scrolled = () => boxOf(page).evaluate((box) => box.scrollTop)
  await boxOf(page).evaluate((box) => (box.scrollTop = 400))
  expect(await scrolled()).toBe(400)
  await searchBox(page).fill('e')
  expect((await look(page)).scrolls, 'more than fits').toBe(true)
  expect(await scrolled(), 'more than fits, from the first row on').toBe(0)
  await searchBox(page).fill('Fokus')
  expect(await words(page)).toEqual(['3 Kriterien gefunden', '–', chosen])
  expect(await scrolled(), 'from the first row on').toBe(0)
  const found = await look(page)
  expect([found.rows, found.whole, found.scrolls], 'what fits').toEqual([3, 3, false])
  expect(found.height, 'a lower box').toBeLessThan(height / 1.5)
  // More than fits, so the box ends inside a row again.
  await searchBox(page).fill('e')
  await expectWordsCut(page, 'while somebody searches')
  const many = await look(page)
  expect([many.rows > 10, many.scrolls]).toEqual([true, true])
  await searchBox(page).fill('Kontarst')
  expect(await words(page)).toEqual(['Nichts gefunden', '–', chosen])
  await expect(boxOf(page), 'nothing fits').toBeHidden()
  await expect(line).toBeVisible()
  await searchBox(page).fill('')
  expect(await words(page)).toEqual(['24 Kriterien, 2 ausgewählt', '–', chosen])
  expect((await look(page)).height, 'as before').toBeCloseTo(height, 0)
  await searchBox(page).fill('Fokus')
  await expect.poll(async () => (await look(page)).rows).toBe(3)
  await searchBox(page).fill('')
  await expectWordsCut(page, 'after a search')
  expect(
    await page.evaluate(() => Object(window).reports),
    'nothing for the browser to report',
  ).toEqual([])
  for (const name of ['1.4.3 Kontrast (Minimum)', '2.4.7 Fokus sichtbar'])
    await choice(page, name).uncheck()
  await expect(line, 'nothing any more').toBeHidden()
}

/**
 * Checks the names below a box on a phone: each begins on a line of its own, and the further lines of a long one stand
 * 16 px further in, or they would look like the next name.
 *
 * @param page - A page.
 */
export async function checkChosenNames(page: Page): Promise<void> {
  await page.setViewportSize({ width: 320, height: 800 })
  await openList(page, BOX_WITH_LINK)
  const long = '1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus'
  for (const name of ['1.2.4 Untertitel (Live)', long, '2.4.7 Fokus sichtbar'])
    await choice(page, name).check()
  const [label, ...names] = await page
    .locator('.selection-list-chosen')
    .locator('p, li')
    .evaluateAll((parts) =>
      parts.map((part) => {
        const range = document.createRange()
        range.selectNodeContents(part)
        return [...range.getClientRects()].map(({ left, top, bottom }) => ({ left, top, bottom }))
      }),
    )
  expect(
    names.map((lines) => lines.length > 1),
    'only the long one wraps',
  ).toEqual([false, true, false])
  for (const [index, lines] of names.entries()) {
    const above = [label, ...names][index].at(-1)!
    expect(lines[0].top, `name ${index + 1} on a line of its own`).toBeGreaterThan(above.top + 20)
    expect(lines[0].left, `name ${index + 1} at the start`).toBeCloseTo(label[0].left, 0)
    for (const line of lines.slice(1))
      expect(line.left - lines[0].left, 'a further line').toBeCloseTo(16, 0)
  }
}

/**
 * Checks a box with a single answer: wherever it stands in the list, it is in view with the row before it when the page
 * loads, and the box ends inside the words of a row all the same. So it does after the names have got another typeface,
 * as when a font comes late, and after somebody has turned a phone, until somebody scrolls the box; and again once a
 * button has cleared the form. The page itself stays at its top, and the name of the answer stands below the box. One
 * at the beginning moves nothing.
 *
 * @param page - A page.
 */
export async function checkAnswerInBox(page: Page): Promise<void> {
  const expectAnswer = async (value: string, where: string) => {
    const read = await boxOf(page).evaluate((box) => {
      const edge = box.getBoundingClientRect()
      const row = box.querySelector(':checked')!.closest('.field-choice')!
      const isWhole = [row.previousElementSibling!, row].map((part) => {
        const { top, bottom } = part.getBoundingClientRect()
        return top > edge.top - 0.5 && bottom < edge.bottom + 0.5
      })
      const isAtEnd = box.scrollTop > box.scrollHeight - box.clientHeight - 2
      return { isWhole, isAtEnd, page: scrollY }
    })
    expect(read.isWhole, `the row before it and ${value}, ${where}`).toEqual([true, true])
    expect(read.page, where).toBe(0)
    if (!read.isAtEnd) await expectWordsCut(page, `with ${value}, ${where}`)
    return read
  }
  for (const [value, name] of [
    ['4.1.3', 'Statusmeldungen'],
    ['3.3.8', 'Barrierefreie Authentifizierung (Minimum)'],
    ['2.5.8', 'Zielgröße (Minimum)'],
  ])
    for (const width of [1100, 390]) {
      await page.setViewportSize({ width, height: 800 })
      await openList(page, oneAnswer(value))
      expect(await words(page)).toEqual(['24 Kriterien', '–', `Ausgewählt: | ${value} ${name}`])
      const { isAtEnd } = await expectAnswer(value, `${width} px`)
      expect(isAtEnd, `${value} at ${width} px`).toBe(value === '4.1.3')
    }
  // An answer that does not fit the search stays, as in the other form of the list. The line above the box names it
  // until somebody chooses another one, and then keeps its room: no row moves.
  await searchBox(page).fill('Fokus')
  expect(await words(page)).toEqual([
    '3 Kriterien gefunden, ausgewählt ist 2.5.8 Zielgröße (Minimum)',
    '–',
    'Ausgewählt: | 2.5.8 Zielgröße (Minimum)',
  ])
  const found = await shown(page)
  expect(found).toHaveLength(4)
  const place = async () => (await boxOf(page).boundingBox())!.y
  const before = await place()
  await choice(page, '2.4.7 Fokus sichtbar').check()
  expect(await words(page), 'another answer').toEqual([
    '3 Kriterien gefunden',
    '–',
    'Ausgewählt: | 2.4.7 Fokus sichtbar',
  ])
  expect(await shown(page), 'the rows after another answer').toEqual(found)
  expect(await place(), 'the box after another answer').toBeCloseTo(before, 0)

  await openList(page, oneAnswer('1.2.5'))
  expect(await boxOf(page).evaluate((box) => box.scrollTop), 'an answer at the top').toBe(0)

  // Names that wrap anew push the answer up or down, and browsers shift the box by themselves then, each in its way.
  const other = '<style id="other">form * { font-family: monospace !important }</style>'
  for (const value of ['1.4.5', '3.1.2', '3.2.3']) {
    await page.setViewportSize({ width: 390, height: 844 })
    await openList(page, other + oneAnswer(value))
    await page.locator('#other').evaluate((style) => style.remove())
    await answered(page)
    await expectAnswer(value, 'in another typeface')
    await changeWindow(page, 844, 390)
    await expectAnswer(value, 'on a turned phone')
  }
  // As a screen reader scrolls it, without the wheel or a finger that a script could notice.
  await boxOf(page).evaluate((box) => (box.scrollTop = 200))
  await answered(page)
  await changeWindow(page, 844, 420)
  expect(await boxOf(page).evaluate((box) => box.scrollTop), 'a place of one’s own').toBe(200)

  await page.setViewportSize({ width: 1100, height: 1000 })
  await openList(page, oneAnswer('2.5.8'))
  await choice(page, '1.2.4 Untertitel (Live)').check()
  expect(await boxOf(page).evaluate((box) => box.scrollTop), 'another answer').toBeLessThan(20)
  await clearForm(page)
  await expect.poll(() => words(page)).toContain('Ausgewählt: | 2.5.8 Zielgröße (Minimum)')
  await expectAnswer('2.5.8', 'in a form that somebody has cleared')
}

/**
 * Checks the bar of the box before anybody has scrolled: at least 14 px wide, with a thumb that people can tell from
 * its track. Where the page draws it, the thumb is as long as a target also in a very long list.
 *
 * @param page - A page in a browser that lets the page draw its bars and does not hide them.
 * @param isDrawn - Whether the page draws the bar; in contrast themes the system does.
 * @returns The contrast between the thumb and its track, as the screen shows both.
 */
export async function checkBar(page: Page, isDrawn = true): Promise<number> {
  await page.setViewportSize({ width: 1100, height: 800 })
  const contrasts: number[] = []
  for (const times of [1, 12]) {
    const rows = BOX_WITH_LINK.match(/<label class="field-choice.*?<\/label>/g)!.join('')
    await openList(page, BOX_WITH_LINK.replace(rows, rows.repeat(times)))
    const { left, width, top, bottom } = await boxOf(page).evaluate((box) => {
      const edge = box.getBoundingClientRect()
      // Beside the content, which ends where the bar begins.
      const left = edge.left + box.clientLeft + box.clientWidth
      return { left, width: edge.right - left, top: edge.top, bottom: edge.bottom }
    })
    expect(width, 'the bar').toBeGreaterThanOrEqual(14)
    const points = Array.from({ length: Math.floor(bottom - top) - 4 }, (_, index) => ({
      x: left + width / 2,
      y: top + 2 + index,
    }))
    const lengths = new Map<string, number>()
    for (const color of await shownAt(page, points))
      lengths.set(color, (lengths.get(color) ?? 0) + 1)
    // Most of the bar is its track, and most of the rest its thumb: a system may add arrows at both ends.
    const [[track], [thumb, length]] = [...lengths].sort(([, a], [, b]) => b - a)
    contrasts.push(ratio(luminance(thumb), luminance(track)))
    // Its ends are round, and 3 px at each of them belong to it that show the track.
    if (isDrawn)
      expect(length, `the thumb with ${times * 24} rows`).toBeGreaterThan(times === 1 ? 90 : 34)
  }
  expect(contrasts[1]).toBeCloseTo(contrasts[0], 1)
  expect(contrasts[0], 'the thumb on its track').toBeGreaterThan(3)
  return contrasts[0]
}

/**
 * Checks the frame that the page prints as HTML: the link leads to the end of the list that it names, and script and
 * box take it as it is.
 *
 * @param page - A page.
 */
export async function checkPrintedBox(page: Page): Promise<void> {
  await openList(
    page,
    `<fieldset class="field-group"><legend class="field-legend">Welche Kriterien der Stufe AA prüfst du?</legend>${BOX_HTML}</fieldset>`,
  )
  expect(await words(page)).toEqual(['1 Kriterien, nichts ausgewählt', '–', ''])
  await page.getByLabel('1.2.4 Untertitel (Live)').check()
  expect((await words(page))[2]).toBe('Ausgewählt: | 1.2.4 Untertitel (Live)')
  await page.reload()
  await page.keyboard.press(tabKey(page))
  await expect(skipLink(page)).toBeFocused()
  await page.keyboard.press('Enter')
  await page.keyboard.press(tabKey(page))
  await expect(next(page)).toBeFocused()
}

/**
 * Checks a box without JavaScript: search, numbers and names are missing, and the box is there, ends inside a row and
 * can be scrolled with the keyboard. The link leads past it.
 *
 * @param page - A page whose browser runs no scripts, 1100 px wide and 800 px high.
 */
export async function checkBoxWithoutScript(page: Page): Promise<void> {
  await openList(page, BOX_WITH_LINK)
  for (const part of ['search', 'count', 'chosen'])
    await expect(page.locator(`.selection-list-${part}`), part).toBeHidden()
  const seen = await look(page)
  expect([seen.rows, seen.whole, seen.scrolls]).toEqual([24, 7, true])
  expect(seen.cut).toBeGreaterThan(0.35)
  expect(seen.cut).toBeLessThan(0.65)
  const tab = tabKey(page)
  await page.keyboard.press(tab)
  await expect(skipLink(page)).toBeFocused()
  await page.keyboard.press(tab)
  await expect(choice(page, '1.2.4 Untertitel (Live)')).toBeFocused()
  await page.keyboard.press('End')
  await expect.poll(() => boxOf(page).evaluate((box) => box.scrollTop)).toBeGreaterThan(400)
}

/**
 * Checks paper: no box, no link and no names below it, but every possibility in columns, also after somebody has
 * scrolled the box and searched in it. The room that the list keeps free at the end of a page is for screens only.
 *
 * @param page - A page.
 */
export async function checkBoxOnPaper(page: Page): Promise<void> {
  await page.setViewportSize({ width: 390, height: 740 })
  await openList(page, BOX_WITH_LINK)
  const names = ['1.2.4 Untertitel (Live)', '1.2.5 Audiodeskription (aufgezeichnet)']
  for (const name of names) await choice(page, name).check()
  await scrollToEnd(page)
  await choice(page, names[1]).uncheck()
  const room = () =>
    page
      .locator('.selection-list')
      .evaluate((list) => parseFloat(getComputedStyle(list).marginBlockEnd))
  expect(await room(), 'the room of the name that has gone').toBeGreaterThan(20)
  await page.emulateMedia({ media: 'print' })
  expect(await room(), 'that room on paper').toBe(0)
  await page.emulateMedia({ media: null })

  // As wide as a sheet of A4 between the margins of the manual.
  await page.setViewportSize({ width: 718, height: 1000 })
  await openList(page, BOX_WITH_LINK)
  await choice(page, '1.4.3 Kontrast (Minimum)').check()
  await boxOf(page).evaluate((box) => (box.scrollTop = 300))
  await searchBox(page).fill('Fokus')
  await page.emulateMedia({ media: 'print' })
  const read = await page.locator('.selection-list').evaluate((list) => {
    const box = list.querySelector('.field-choices')!
    const edge = box.getBoundingClientRect()
    const rows = [...box.children].map((row) => row.getBoundingClientRect())
    return {
      rows: rows.filter(({ height }) => height > 20).length,
      columns: new Set(rows.map(({ left }) => Math.round(left))).size,
      isInside: rows.every(({ top, bottom }) => top >= edge.top - 1 && bottom <= edge.bottom + 1),
      overflow: getComputedStyle(box).overflowY,
      line: getComputedStyle(box).borderTopWidth,
      parts: ['skip', 'search', 'count', 'chosen'].filter((part) =>
        list.querySelector(`.selection-list-${part}`)!.checkVisibility(),
      ),
    }
  })
  await page.emulateMedia({ media: null })
  expect(read).toEqual({
    rows: 24,
    columns: 2,
    isInside: true,
    overflow: 'visible',
    line: '0px',
    parts: [],
  })
}
