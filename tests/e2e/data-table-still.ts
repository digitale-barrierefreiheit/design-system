/**
 * What does not move in a Data Table while people choose rows and act on them (docs/komponenten/data-table.md, D-099),
 * in every engine, with the scripts that the page prints and with the actions below the rows and above them.
 *
 * Whoever taps twice on one place hits one row twice, also on a phone with text of 200 %, where the number of chosen
 * rows wraps. A click on a row that heads, actions or an edge of the window half cover scrolls nothing, although
 * browsers bring into view what a click gives the focus. No click on a row shows a focus ring, also in older browsers,
 * in which older-browsers.e2e.spec.ts asks for that.
 *
 * The message of an action without a choice goes with the next choice, but its room stays, or the rows would move; so
 * it does at the very end of a page, which would get shorter otherwise, and in a page in which only its main part
 * scrolls. Where the actions stand at an edge of the window over the rows, that room goes once people have scrolled and
 * the page rests, and no row moves then either: a key, the wheel and a link to a section below the table take the page
 * as far as they do without a message. A row that the Tab key reaches shows as a whole meanwhile, also the one that
 * somebody has just clicked and where the page scrolls smoothly. That room counts in no window for the height that the
 * actions may have there, also with a reader's own text spacing. Whoever presses an action twice with the keyboard in a
 * low window sees the button and its message.
 *
 * The Tab key brings the names of the columns back that the end of the table has pushed out of the window or its upper
 * edge cuts, also from a text on which somebody has clicked. And nobody is taken back to them who reads far below the
 * table, neither on their way back from another window nor in one that changes its size.
 *
 * Where only the main part of a page scrolls, heads and actions scroll with the rows and cover nothing that the Tab key
 * reaches: the room that the script keeps free holds for the page alone.
 *
 * Chromium runs these checks in data-table.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import {
  action,
  longTable,
  openDataTable,
  scrollToMiddle,
  sortButton,
  standing,
} from './data-table'
import { tabKey } from './manual-navigation'
import { TEXT_SPACING, withLargeText } from './reader-settings'
import { SCROLLING_MAIN } from './samples'

/** The message of an action without a choice, also while only its room is left. */
const messageOf = (page: Page): Locator => page.locator('.data-table-actions .field-error')

const boxOf = (page: Page, value: string): Locator =>
  page.locator(`.data-table-choice input[value="${value}"]`)

/** A row by the value of its checkbox, and a place in the window where a click hits it. */
interface Spot {
  value: string
  x: number
  y: number
}

/** The middle one of all rows whose checkbox nothing covers; on a phone, where they are blocks, few are in view. */
const freeRow = async (page: Page): Promise<Spot> => {
  const rows = await page.locator('.data-table-choice label').evaluateAll((labels) =>
    labels.flatMap((label) => {
      const input = label.querySelector('input')!
      const { left, top, width, height } = input.getBoundingClientRect()
      const [x, y] = [left + width / 2, top + height / 2]
      const isFree = [top - 4, top + height + 4].every((edge) =>
        label.contains(document.elementFromPoint(x, edge)),
      )
      return isFree ? [{ value: input.value, x, y }] : []
    }),
  )
  expect(rows, 'rows in view').not.toEqual([])
  return rows[Math.floor(rows.length / 2)]
}

/** Clicks one place twice: the first click chooses the row there, the second one takes that back, and nothing moves. */
async function clickTwice(page: Page, { value, x, y }: Spot, where: string): Promise<void> {
  const box = boxOf(page, value)
  const top = () => box.evaluate((input) => input.getBoundingClientRect().top)
  const before = await top()
  for (const isChosen of [true, false]) {
    const when = `${where}, row ${value}, ${isChosen ? 'first' : 'second'} click`
    await page.mouse.click(x, y)
    // Some browsers scroll a moment later.
    await standing(page)
    expect(Math.abs((await top()) - before), `${when}: px that it moves`).toBeLessThan(1)
    await expect(box, when).toBeChecked({ checked: isChosen })
  }
}

/**
 * Checks a click on the piece of a row that heads, actions or an edge of the window leave free, at both ends of the
 * rows: however small it is, the page stays, and a second click hits the same row.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkCoveredRows(page: Page, hasActionsAtTop = false): Promise<void> {
  for (const [width, height] of [
    [1000, 800],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: longTable({ actions: 2, hasActionsAtTop }) })
    await scrollToMiddle(page)
    for (const isLower of [false, true])
      for (const free of [10, 22, 34]) {
        const spot = await page
          .locator('.data-table-choice label')
          .nth(20)
          .evaluate(
            (label, { isLower, free }) => {
              const box = (selector: string) =>
                document.querySelector(selector)!.getBoundingClientRect()
              const isAtTop = !!document.querySelector('.data-table-actions-at-top')
              const [heads, bar] = ['thead', '.data-table-actions'].map(box)
              const upper = heads.height ? heads.bottom : isAtTop ? bar.bottom : 0
              const edge = !isLower ? upper : isAtTop ? innerHeight : bar.top
              const { left, width, top, bottom } = label.getBoundingClientRect()
              // Whoever comes from another place has the focus elsewhere.
              const before = document.activeElement as HTMLElement
              before.blur()
              scrollBy({
                top: isLower ? top + free - edge : bottom - free - edge,
                behavior: 'instant',
              })
              return {
                value: label.querySelector('input')!.value,
                x: left + width / 2,
                y: edge + ((isLower ? -1 : 1) * free) / 2,
              }
            },
            { isLower, free },
          )
        await standing(page)
        await clickTwice(
          page,
          spot,
          `${free} px free at the ${isLower ? 'lower' : 'upper'} edge, ${width} × ${height} px`,
        )
      }
  }
}

/**
 * Checks that a click beside a checkbox, on its label, shows no focus ring, also where the browser does not know the
 * option with which the script asks for that. On the checkbox itself the browser gives the focus before any script.
 *
 * @param page - A page.
 */
export async function checkClickedBoxes(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1000, height: 800 })
  await openDataTable(page, { content: longTable() })
  for (let count = 0; count < 2; count++) {
    const { value, x, y } = await freeRow(page)
    await page.mouse.click(x, y - 17)
    await expect(boxOf(page, value)).toBeChecked({ checked: count === 0 })
    await expect(page.locator(':focus-visible'), 'the focus ring').toHaveCount(0)
  }
}

/** Whether the actions stand at an edge of the window over the rows, and not before or behind them. */
const areOverRows = (page: Page): Promise<boolean> =>
  page.evaluate(() => {
    const [bar, rows] = ['.data-table-actions', '.data-table-records'].map((part) =>
      document.querySelector(part)!.getBoundingClientRect(),
    )
    return rows.top <= bar.top && bar.bottom <= rows.bottom
  })

/**
 * Checks that no row moves when the message of an action goes: at the beginning of the table, in its middle and at the
 * very end of the page. Its room stays. Once people have scrolled, it goes where the actions stand over the rows, and
 * only there: the rows have moved by exactly what people have scrolled then, and the next choice moves nothing either.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkGoneMessage(page: Page, hasActionsAtTop = false): Promise<void> {
  const bar = page.locator<HTMLElement>('.data-table-actions')
  const height = () => bar.evaluate((element) => element.offsetHeight)
  const top = () => boxOf(page, '9.2.5').evaluate((input) => input.getBoundingClientRect().top)
  for (const [width, windowHeight] of [
    [1280, 900],
    [390, 844],
  ])
    for (const place of ['beginning', 'middle', 'end']) {
      const where = `at the ${place}, ${width} × ${windowHeight} px`
      await page.setViewportSize({ width, height: windowHeight })
      await openDataTable(page, { content: longTable({ actions: 2, hasActionsAtTop }) })
      if (place === 'middle') await scrollToMiddle(page)
      if (place === 'end') await page.evaluate(() => scrollTo(0, 1e6))
      if (place === 'beginning')
        await page
          .locator('.data-table-choose-all')
          .evaluate((all) => scrollBy(0, all.getBoundingClientRect().top - 260))
      await standing(page)
      const without = await height()
      await action(page).click()
      await expect(messageOf(page), where).toBeVisible()
      await standing(page)
      const withMessage = await height()
      expect(withMessage, `${where}: the actions with the message`).toBeGreaterThan(without + 20)
      // The browser has scrolled to the message there.
      if (place === 'end') await page.evaluate(() => scrollTo(0, 1e6))
      await standing(page)
      await clickTwice(page, await freeRow(page), where)
      await expect(messageOf(page), `${where}: after a choice`).toBeHidden()
      expect(await height(), `${where}: the room of the message`).toBe(withMessage)

      const before = await top()
      const by = place === 'end' ? -60 : 60
      await page.evaluate((by) => scrollBy(0, by), by)
      const goes = await areOverRows(page)
      if (place === 'middle') expect(goes, `${where}: actions over the rows`).toBe(true)
      await standing(page)
      await expect(messageOf(page), `${where}: after scrolling`).toHaveCount(goes ? 0 : 1)
      expect(await height(), `${where}: the actions then`).toBe(goes ? without : withMessage)
      const beyond = before - by - (await top())
      expect(Math.abs(beyond), `${where}: px that the rows move beyond that`).toBeLessThan(1)
      await clickTwice(page, await freeRow(page), `${where}, after scrolling`)
    }
}

/**
 * Checks the actions in a window that changes while they show a message: they stay in view where they would without it,
 * and nowhere else.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkMessageInOtherWindow(
  page: Page,
  hasActionsAtTop = false,
): Promise<void> {
  const [wide, narrow] = [
    [1280, 800],
    [390, 844],
  ]
  for (const [actions, from, to, stays] of [
    [3, wide, narrow, false],
    [3, narrow, wide, true],
    // Together with the message these would be higher than a quarter of the window.
    [2, wide, narrow, true],
  ] as const) {
    const where = `${actions} actions, ${from.join(' × ')} px, then ${to.join(' × ')} px`
    await page.setViewportSize({ width: from[0], height: from[1] })
    await openDataTable(page, {
      content: longTable({ actions, hasActionsAtTop }),
      below: 1000,
    })
    await action(page).click()
    await expect(messageOf(page), where).toBeVisible()
    await page.setViewportSize({ width: to[0], height: to[1] })
    const isInView = async () => {
      await scrollToMiddle(page)
      return page.locator('.data-table-actions').evaluate((bar) => {
        const { top, bottom } = bar.getBoundingClientRect()
        return top < innerHeight && bottom > 0
      })
    }
    await expect.poll(isInView, `${where}: the actions in the middle of the table`).toBe(stays)
    await expect(messageOf(page), where).toHaveCount(1)
  }
}

/**
 * Checks an action that somebody presses with the keyboard in a low window, right after the link to it has brought it
 * into view: button and message are whole then, also with more space between the letters, and a moment later.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkPressedInLowWindow(page: Page, hasActionsAtTop = false): Promise<void> {
  const link = page.getByRole('link', { name: 'Zu den Aktionen' })
  for (const [width, height] of [
    [844, 390],
    [667, 375],
  ])
    for (const styles of ['/* as usual */', TEXT_SPACING]) {
      const where = `${width} × ${height} px${styles === TEXT_SPACING ? ', text spacing' : ''}`
      await page.setViewportSize({ width, height })
      await openDataTable(page, { content: longTable({ actions: 2, hasActionsAtTop }), below: 400 })
      await page.addStyleTag({ content: styles })
      await link.focus()
      await standing(page)
      await page.keyboard.press('Enter')
      await expect(action(page), where).toBeFocused()
      await standing(page)
      await expect(action(page), `${where}: the button`).toBeInViewport({ ratio: 1 })
      await page.keyboard.press('Enter')
      await expect(messageOf(page), where).toBeVisible()
      await page.waitForTimeout(300)
      await expect(messageOf(page), `${where}: the message`).toBeInViewport({ ratio: 1 })
      await expect(action(page), `${where}: the pressed button`).toBeInViewport({ ratio: 1 })
    }
}

/** Gives something the focus as the keyboard does, without scrolling to it. */
const focusQuietly = (element: Locator): Promise<void> =>
  element.evaluate((element: HTMLElement) =>
    element.focus({ preventScroll: true, focusVisible: true } as FocusOptions),
  )

/** Whether the upper and the lower end of a control show, so that a pointer would hit them. */
const shownEnds = (control: Locator): Promise<boolean[]> =>
  control.evaluate((control) => {
    const { left, width, top, bottom } = control.getBoundingClientRect()
    const target = control.closest('label') ?? control
    return [top + 3, bottom - 3].map((y) =>
      target.contains(document.elementFromPoint(left + width / 2, y)),
    )
  })

/** Waits until a control stands still in the window, also where only a part of the page scrolls. */
const untilStill = (control: Locator): Promise<void> =>
  control.evaluate(async (control) => {
    for (let [last, times] = [NaN, 0]; times < 8;) {
      await new Promise(requestAnimationFrame)
      const { top } = control.getBoundingClientRect()
      times = top === last ? times + 1 : 0
      last = top
    }
  })

/** Scrolls until the end of the table lies so many px above the place where the lower edge of its heads would stand. */
const scrollBeyond = (page: Page, px: number): Promise<void> =>
  page.evaluate((px) => {
    const heads = document.querySelector('thead')!
    const end = document.querySelector('.data-table-records')!.getBoundingClientRect().bottom
    const place = parseFloat(getComputedStyle(heads).insetBlockStart) + heads.offsetHeight
    scrollBy({ top: end - place + px, behavior: 'instant' })
  }, px)

/**
 * Moves the focus with the Tab key from the name of the first column to that of the next one, after the page has been
 * scrolled, and asks for its upper and its lower end in the window.
 */
async function checkNextName(
  page: Page,
  scroll: () => Promise<unknown>,
  where: string,
): Promise<void> {
  const name = sortButton(page, 'Stufe')
  await focusQuietly(sortButton(page, 'Kriterium'))
  await standing(page)
  await scroll()
  await standing(page)
  await page.keyboard.press(tabKey(page))
  await expect(name, where).toBeFocused()
  await standing(page)
  const ends = await shownEnds(name)
  expect(ends, `the upper and the lower end of the name, ${where}`).toEqual([true, true])
}

/**
 * Checks the names of the columns where the end of the table pushes them out of the window, or below the actions: the
 * Tab key brings the next one back as a whole. So it does in a window too low for names that stay in view, where its
 * upper edge cuts them; Firefox scrolls to nothing of which a piece is there already.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkNamesAtEnd(page: Page, hasActionsAtTop = false): Promise<void> {
  const content = longTable({ hasActionsAtTop })
  await page.setViewportSize({ width: 900, height: 700 })
  await openDataTable(page, { content, below: 1000 })
  for (const beyond of [10, 30, 50, 80, 120])
    await checkNextName(page, () => scrollBeyond(page, beyond), `${beyond} px beyond the table`)

  await page.setViewportSize({ width: 900, height: 560 })
  await openDataTable(page, { content, below: 1000 })
  for (const free of [28, 36, 44]) {
    const scroll = () =>
      page.evaluate((free) => {
        const { bottom } = document.querySelector('thead')!.getBoundingClientRect()
        scrollBy({ top: bottom - free, behavior: 'instant' })
      }, free)
    await checkNextName(page, scroll, `${free} px of them at the edge of a low window`)
  }
}

/**
 * Checks the names of the columns for people who come from a text below the table, on which they have clicked: in a
 * table that people can only sort, the Tab key goes back to the name of the last column, and it shows as a whole. No
 * element has lost the focus then, just as when somebody comes back from another window.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkNamesFromText(page: Page, hasActionsAtTop = false): Promise<void> {
  const text = '<p class="text">Ein Absatz, den jemand gerade liest.</p>'.repeat(40)
  const name = sortButton(page, 'Prinzip')
  await page.setViewportSize({ width: 900, height: 700 })
  await openDataTable(page, { content: longTable({ hasActionsAtTop }) + text })
  await page
    .locator('.data-table :is(tbody input, .data-table-actions button, a)')
    .evaluateAll((controls: HTMLElement[]) => {
      for (const control of controls) control.tabIndex = -1
    })
  for (const beyond of [10, 20, 30, 80]) {
    const where = `${beyond} px beyond the table`
    await scrollBeyond(page, beyond)
    await standing(page)
    const [x, y] = await page.locator('.text').evaluateAll((paragraphs) => {
      const places = paragraphs.map((paragraph) => paragraph.getBoundingClientRect())
      const { left, top } = places.find(({ top }) => top > innerHeight / 2)!
      return [left + 20, top + 10]
    })
    await page.mouse.click(x, y)
    await expect(page.locator(':focus'), where).toHaveCount(0)
    await page.keyboard.press(`Shift+${tabKey(page)}`)
    await expect(name, where).toBeFocused()
    await standing(page)
    expect(await shownEnds(name), `both ends of the name, ${where}`).toEqual([true, true])
  }
}

/**
 * Checks somebody who reads far below a table while the name of a column still has the focus: the paragraph stays in
 * the window when they come back from another one, where browsers say once more what has the focus, and when they turn
 * a tablet.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkReadingBelow(page: Page, hasActionsAtTop = false): Promise<void> {
  const text = Array.from({ length: 120 }, (_, index) => `<p>Absatz ${index + 1}</p>`).join('')
  const name = sortButton(page, 'Kriterium')
  const paragraph = page.getByText('Absatz 70', { exact: true })
  await page.setViewportSize({ width: 768, height: 1024 })
  await openDataTable(page, { content: longTable({ hasActionsAtTop }) + text })
  await focusQuietly(name)
  // Nobody scrolls within the two frames after which the script answers to the focus.
  await standing(page)
  await paragraph.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  await standing(page)
  // What browsers send then, in this order: the button is still `document.activeElement` at the first event.
  await name.evaluate((button) => {
    for (const type of ['focusout', 'focusin'])
      button.dispatchEvent(new FocusEvent(type, { bubbles: true }))
  })
  await standing(page)
  await expect(paragraph, 'after another window').toBeInViewport()
  await page.setViewportSize({ width: 1024, height: 768 })
  await standing(page)
  await expect(paragraph, 'on a turned tablet').toBeInViewport()
}

/**
 * Checks an action without a choice in the middle of the table where the reader's own style sheet gives the text more
 * room: the button that they have pressed and its message are in the window, as with the usual text.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkMessageInSpacedText(page: Page, hasActionsAtTop = false): Promise<void> {
  for (const [width, height, actions] of [
    [390, 844, 2],
    [768, 660, 3],
  ]) {
    const where = `${actions} actions, ${width} × ${height} px`
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: longTable({ actions, hasActionsAtTop }) })
    await page.addStyleTag({ content: TEXT_SPACING })
    await scrollToMiddle(page)
    await expect(action(page), `${where}: before`).toBeInViewport({ ratio: 1 })
    await action(page).click()
    await expect(messageOf(page), where).toBeVisible()
    await standing(page)
    await expect(messageOf(page), `${where}: the message`).toBeInViewport({ ratio: 1 })
    await expect(action(page), `${where}: the pressed button`).toBeInViewport({ ratio: 1 })
  }
}

/**
 * Checks the first choice on a phone with text of 200 %, where the number of chosen rows wraps: no row moves, with and
 * without a message before, and a second click takes it back.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkFirstChoiceInLargeText(
  page: Page,
  hasActionsAtTop = false,
): Promise<void> {
  await page.setViewportSize({ width: 390, height: 844 })
  const largeText = await withLargeText(page)
  for (const hasMessage of [false, true])
    // The beginning of the table in the lower part of the window, further up and far above it.
    for (const top of [620, 260, -2000]) {
      const where = `the table from ${top} px on, ${hasMessage ? 'after' : 'without'} a message`
      const content = largeText + longTable({ actions: 2, hasActionsAtTop })
      await openDataTable(page, { content, above: 600 })
      if (hasMessage) {
        await action(page).click()
        await expect(messageOf(page), where).toBeVisible()
      }
      await page.evaluate((top) => {
        const table = document.querySelector('.data-table-records')!.getBoundingClientRect()
        scrollBy({ top: table.top - top, behavior: 'instant' })
      }, top)
      await standing(page)
      await clickTwice(page, await freeRow(page), where)
    }
}

/** Presses an action without a choice and then chooses a row with the keyboard, in a place of the window. */
async function chooseAfterMessage(page: Page, top: number): Promise<void> {
  await focusQuietly(action(page))
  await page.keyboard.press('Enter')
  await expect(messageOf(page)).toBeVisible()
  const box = page.locator('.data-table-choice input').nth(25)
  await focusQuietly(box)
  await box.evaluate(
    (input, top) => scrollBy({ top: input.getBoundingClientRect().top - top, behavior: 'instant' }),
    top,
  )
  await standing(page)
  await page.keyboard.press('Space')
  await expect(box).toBeChecked()
  await expect(messageOf(page), 'after the choice').toBeHidden()
  await expect(messageOf(page), 'its room').toHaveCount(1)
}

/**
 * Checks the way back up with the keyboard after a choice that has hidden a message, in a low window: every row with
 * the focus shows as a whole. The room of the message stays there, because nothing stands over the rows.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkWayAfterMessage(page: Page, hasActionsAtTop = false): Promise<void> {
  const content = longTable({ actions: 2, hasActionsAtTop })
  for (const [width, height] of [
    [900, 560],
    [390, 600],
  ])
    for (const top of [40, 70, 100]) {
      await page.setViewportSize({ width, height })
      await openDataTable(page, { content, below: 1000 })
      await chooseAfterMessage(page, top)
      for (let keys = 1; keys <= 4; keys++) {
        await page.keyboard.press(`Shift+${tabKey(page)}`)
        await standing(page)
        const where = `${width} × ${height} px, ${keys} rows above one at ${top} px`
        await expect(page.locator('tbody :focus'), where).toBeInViewport({ ratio: 1 })
      }
      await expect(messageOf(page), 'the room after the way back up').toHaveCount(1)
    }
}

/**
 * Checks a row that the upper edge cuts and that somebody chooses with the mouse after a message, with the actions
 * above the rows. The Tab key leads on and back to it, and it shows as a whole. So does the row before it, although the
 * space bar chooses that one while the page may still move: a page and a main part that scroll smoothly take a moment.
 * The room of the message stays in so low a window.
 *
 * @param page - A page.
 */
export async function checkKeysAfterClick(page: Page): Promise<void> {
  const smooth = '<style>:is(html, main) { scroll-behavior: smooth }</style>'
  const places = {
    'a page': '',
    'a page that scrolls smoothly': smooth,
    'a main part that scrolls smoothly': SCROLLING_MAIN + smooth,
  }
  const boxes = page.locator('tbody .data-table-choice input')
  const [on, back] = [tabKey(page), `Shift+${tabKey(page)}`]
  await page.setViewportSize({ width: 900, height: 560 })
  for (const [place, style] of Object.entries(places))
    for (const [way, row, keys] of [
      ['on and back', 20, [on, back]],
      ['one row back, and the space bar', 19, [back, 'Space']],
    ] as const) {
      const where = `${place}, ${way}`
      const content = style + longTable({ actions: 2, hasActionsAtTop: true })
      await openDataTable(page, { content, below: 1000 })
      await action(page).click()
      await expect(messageOf(page), where).toBeVisible()
      await untilStill(action(page))
      const [x, y] = await boxes.nth(20).evaluate((box) => {
        const main = document.querySelector('main')!
        const isPart = getComputedStyle(main).overflowY === 'auto'
        const by = box.getBoundingClientRect().bottom - 12
        const scrolls = isPart ? main : document.documentElement
        scrolls.scrollBy({ top: by, behavior: 'instant' })
        const { left, width, bottom } = box.getBoundingClientRect()
        return [left + width / 2, bottom - 6]
      })
      await untilStill(boxes.nth(20))
      await page.mouse.click(x, y)
      await expect(boxes.nth(20), `${where}: the clicked row`).toBeChecked()
      await expect(messageOf(page), `${where}: the room of the message`).toHaveCount(1)

      for (const key of keys) await page.keyboard.press(key)
      const box = boxes.nth(row)
      await expect(box, where).toBeFocused()
      await expect(box, where).toBeChecked()
      await untilStill(box)
      expect(await shownEnds(box), `${where}: both ends of the row`).toEqual([true, true])
      await expect(messageOf(page), `${where}: the room afterwards`).toHaveCount(1)
    }
}

/**
 * Checks a page whose `<main>` scrolls and not the page itself: nothing stands over the rows there, so the room of a
 * message stays, also after people have scrolled the rows, and neither choice moves a row.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkMessageInMain(page: Page, hasActionsAtTop = false): Promise<void> {
  await page.setViewportSize({ width: 700, height: 800 })
  await openDataTable(page, { content: SCROLLING_MAIN + longTable({ hasActionsAtTop }) })
  await action(page).click()
  await expect(messageOf(page)).toBeVisible()
  await page
    .locator('tbody tr')
    .nth(5)
    .evaluate((row) => row.scrollIntoView({ block: 'center' }))
  await standing(page)
  await clickTwice(page, await freeRow(page), 'in a page whose main part scrolls')
  await expect(messageOf(page), 'its room').toHaveCount(1)
  const box = boxOf(page, '9.1.6')
  const top = () => box.evaluate((input) => input.getBoundingClientRect().top)
  const before = await top()
  await page.locator('main').evaluate((main) => main.scrollBy({ top: 60, behavior: 'instant' }))
  await untilStill(box)
  await expect(messageOf(page), 'its room after the rows have scrolled').toHaveCount(1)
  expect(Math.abs(before - 60 - (await top())), 'px that the rows move beyond that').toBeLessThan(1)
  await clickTwice(page, await freeRow(page), 'in such a page, after scrolling')
}

/**
 * Checks the first scroll after a choice that has hidden a message, in windows where the actions stay in view and where
 * they do not, also with text of 200 %. A key that scrolls and the wheel take the rows as far as they do without a
 * message, also while the row with the focus stands at the upper edge: a script that scrolled meanwhile would take the
 * rest of the way. And whoever follows a link to a section below the table finds its heading in the window.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkScrollAfterMessage(page: Page, hasActionsAtTop = false): Promise<void> {
  const link = '<a id="zum-abschnitt" href="#abschnitt">Zum Abschnitt</a>'
  const section = `<h2 id="abschnitt">Abschnitt</h2>${'<p>Ein Absatz darunter</p>'.repeat(60)}`
  const heading = page.getByRole('heading', { name: 'Abschnitt' })
  const box = page.locator('.data-table-choice input').nth(25)
  const place = () => box.evaluate((input) => input.getBoundingClientRect().top)
  for (const { width, height, at, isLarge } of [
    { width: 900, height: 560, at: 24 },
    { width: 1000, height: 800, at: 400 },
    { width: 390, height: 844, at: 420 },
    { width: 390, height: 844, at: 200, isLarge: true },
  ]) {
    await page.setViewportSize({ width, height })
    const style = isLarge ? await withLargeText(page) : ''
    const content = style + link + longTable({ actions: 2, hasActionsAtTop }) + section
    await openDataTable(page, { content })
    await page.mouse.move(width / 2, height / 2)
    for (const way of ['End', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'wheel', 'link']) {
      const where = `${way}, ${width} × ${height} px${isLarge ? ', text of 200 %' : ''}`
      await chooseAfterMessage(page, at)
      const before = await place()
      if (way === 'link') await focusQuietly(page.locator('#zum-abschnitt'))
      if (way === 'wheel') await page.mouse.wheel(0, 100)
      else await page.keyboard.press(way === 'link' ? 'Enter' : way)
      await expect.poll(place, `${where}: the rows`).not.toBe(before)
      await untilStill(box)
      const moved = before - (await place())
      // A browser may scroll by half a pixel too far.
      if (way === 'link') await expect(heading, where).toBeInViewport({ ratio: 0.95 })
      else if (way === 'End') {
        const rest = await page.evaluate(
          () => document.documentElement.scrollHeight - innerHeight - scrollY,
        )
        expect(rest, `${where}: px below the window`).toBeLessThan(2)
      } else {
        const [least, most] = {
          PageDown: [height * 0.4, height],
          PageUp: [-height, -height * 0.4],
          ArrowDown: [20, 120],
          ArrowUp: [-120, -20],
          wheel: [99, 101],
        }[way]!
        expect(moved, `${where}: px that the rows move`).toBeGreaterThan(least)
        expect(moved, `${where}: px that the rows move`).toBeLessThan(most)
      }
      // Nothing is chosen before the next way.
      await page.locator('tbody :checked').evaluate((box: HTMLElement) => box.click())
    }
  }
}

/**
 * Checks a page whose `<main>` scrolls and not the page itself, with the keyboard: heads and actions scroll with the
 * rows there, and a row that the Tab key reaches at either edge of the window shows as a whole, as does the name of a
 * column that the upper edge has cut. So they do where only a wider window makes the main part scroll, although the
 * table keeps its size.
 *
 * @param page - A page.
 * @param hasActionsAtTop - Whether the actions stand above the rows.
 */
export async function checkFocusInMain(page: Page, hasActionsAtTop = false): Promise<void> {
  await page.setViewportSize({ width: 1000, height: 800 })
  const content = SCROLLING_MAIN + longTable({ actions: 2, hasActionsAtTop })
  await openDataTable(page, { content, below: 1000 })
  const boxes = page.locator('tbody .data-table-choice input')
  for (const isUp of [true, false])
    // Heads and actions are further away from these rows than the window is high.
    for (const row of [18, 21]) {
      const where = `the Tab key ${isUp ? 'back' : 'on'} from row ${row + 1}`
      await focusQuietly(boxes.nth(row))
      await boxes.nth(row).evaluate((box, isUp) => {
        const { top, bottom } = box.getBoundingClientRect()
        const by = isUp ? top - 12 : bottom + 12 - innerHeight
        document.querySelector('main')!.scrollBy({ top: by, behavior: 'instant' })
      }, isUp)
      await standing(page)
      for (const part of ['thead', '.data-table-actions'])
        await expect(page.locator(part), `${part}, ${where}`).not.toBeInViewport()
      await page.keyboard.press(isUp ? `Shift+${tabKey(page)}` : tabKey(page))
      const box = boxes.nth(isUp ? row - 1 : row + 1)
      await expect(box, where).toBeFocused()
      await standing(page)
      expect(await shownEnds(box), `both ends of the next one, ${where}`).toEqual([true, true])
    }

  for (const free of [10, 30]) {
    const scroll = () =>
      page.evaluate((free) => {
        const { bottom } = document.querySelector('thead')!.getBoundingClientRect()
        document.querySelector('main')!.scrollBy({ top: bottom - free, behavior: 'instant' })
      }, free)
    await checkNextName(page, scroll, `${free} px of it where only the main part scrolls`)
  }

  const fromHereOn = SCROLLING_MAIN.replace(
    /(?<=<style>)(.*)(?=<)/,
    '@media (width >= 950px) { $1 }',
  )
  const asWide = '<style>.data-table { inline-size: 800px }</style>'
  await page.setViewportSize({ width: 900, height: 800 })
  await openDataTable(page, { content: fromHereOn + asWide + longTable({ hasActionsAtTop }) })
  const heads = page.locator('thead')
  await scrollToMiddle(page)
  await expect(heads, 'the heads where the page scrolls').toBeInViewport()
  await page.setViewportSize({ width: 1000, height: 800 })
  await page.locator('main').evaluate((main) => main.scrollTo({ top: 1200, behavior: 'instant' }))
  await expect(heads, 'the heads in a wider window').not.toBeInViewport()
}
