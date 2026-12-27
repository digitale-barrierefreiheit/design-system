/**
 * What has to work in every engine where the actions of a Data Table stand above its rows, a variant
 * (docs/komponenten/data-table.md, D-099), with the scripts that the page prints.
 *
 * The actions stay at the upper edge of the window while the rows scroll, below a bar of the page, and the heads stay
 * right below them. Neither covers what has the focus, and whoever pages with the keyboard misses no row, but for
 * Safari's engine. In a low window nothing stays. Where the actions, together with a bar of the page, would take more
 * than a quarter of the window, only the heads stay. On a phone a line divides the actions from the rows, because the
 * heads are missing there. The message of an action without a choice stands below the buttons, in view together with the
 * pressed one, and moves none of them, also with the first press on a page. Whoever sorts further down gets the beginning
 * of the table into view, below actions and heads, and a notice in the place of deleted rows comes out from behind both.
 * A link behind the table, out of sight until the Tab key reaches it, leads past all rows back to the actions. No piece
 * of a row shows beside the actions, above or below, while a wide table scrolls to the side. The HTML that the page
 * prints works with these scripts, and without JavaScript nothing stays in view. Chromium runs these checks in
 * data-table.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { type Browser, expect, type Page } from '@playwright/test'
import {
  action,
  checkHiddenRows,
  choice,
  dataTable,
  DELETED,
  keptFree,
  longTable,
  MANY,
  openDataTable,
  PRINTED,
  PRINTED_AT_TOP,
  ringBelowFocus,
  roomAroundFocus,
  row,
  scrollToMiddle,
  sortButton,
  standing,
} from './data-table'
import { tabKey } from './manual-navigation'
import type { Look } from './toolbar'

/** A window with a long table whose actions stand above its rows, and whether they stay in view there. */
interface TopTable {
  /** What is special about it. */
  name: string
  width: number
  height: number
  actions?: number
  columns?: string[]
  /** The look of the Toolbar in which the actions stand, if they do. */
  toolbar?: Look
  /** Whether a bar of the page, 72 px high, sticks to the upper edge of the window. */
  hasOwnBar?: boolean
  /** Whether the actions stay. */
  stays: boolean
  /** The distance of the heads from the upper edge of the window where they stay without the actions. */
  heads?: number
}

/** Windows of common devices, each at the edge of a rule. */
export const TOP_TABLES: TopTable[] = [
  { name: 'one action', width: 900, height: 700, stays: true },
  { name: 'five actions in two lines', width: 900, height: 700, actions: 5, stays: true },
  {
    name: 'heads of several lines',
    width: 860,
    height: 900,
    columns: ['Gilt seit', 'Zuletzt von uns geprüft', 'Kontrast zu Weiß'],
    stays: true,
  },
  { name: 'a page with a bar of its own', width: 900, height: 700, hasOwnBar: true, stays: true },
  // Without the bar of the page the same actions stay.
  {
    name: 'five actions and a bar of the page',
    width: 900,
    height: 700,
    actions: 5,
    hasOwnBar: true,
    stays: false,
    heads: 78,
  },
  { name: 'a low window', width: 900, height: 620, stays: false },
  { name: 'two actions on a phone', width: 390, height: 664, actions: 2, stays: true },
  { name: 'three actions on a phone', width: 390, height: 844, actions: 3, stays: false },
  {
    name: 'three actions in a Toolbar',
    width: 900,
    height: 700,
    actions: 3,
    toolbar: 'separate',
    stays: true,
  },
  {
    name: 'blocks and a bar of the page',
    width: 900,
    height: 900,
    actions: 3,
    toolbar: 'in-blocks',
    hasOwnBar: true,
    stays: true,
  },
  {
    name: 'one frame on a phone',
    width: 390,
    height: 844,
    actions: 2,
    toolbar: 'in-frame',
    stays: true,
  },
]

/** The table of a window from the list above. */
const contentOf = ({ actions, columns, toolbar }: TopTable): string =>
  longTable({ actions, columns, toolbar, hasActionsAtTop: true })

/**
 * Where actions and heads begin in the window, how far the heads begin below the actions, and where the lower one of
 * them ends, in px.
 */
const upperEdge = (
  page: Page,
): Promise<{ bar: number; top: number; heads: number | null; covered: number }> =>
  page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
    const [bar, heads] = ['.data-table-actions', 'thead'].map(box)
    return {
      bar: Math.round(bar.top),
      top: Math.round(heads.top),
      heads: heads.height ? Math.round(heads.top - bar.bottom) : null,
      covered: Math.max(bar.bottom, heads.height ? heads.bottom : 0),
    }
  })

/**
 * Checks what stays in view while a long table scrolls: the actions at the upper edge of the window, or below the bar
 * of the page, and the heads right below them, or the heads alone, or neither. Whatever gets the focus stands below both, in either
 * direction, and a button that stays in view itself moves nothing with its focus. In a low window the page keeps
 * nothing free any more.
 *
 * @param page - A page.
 * @param table - One of `TOP_TABLES`.
 */
export async function checkTopInView(page: Page, table: TopTable): Promise<void> {
  const { width, height, hasOwnBar = false, stays, heads: headsAlone } = table
  await page.setViewportSize({ width, height })
  await openDataTable(page, { content: contentOf(table), hasOwnBar })
  await expect(page.locator('.table-scroll')).toHaveAttribute('data-fits')
  const checkEdge = async (when: string) => {
    const { bar, top, heads } = await upperEdge(page)
    if (stays) expect(bar, `the actions ${when}`).toBe(hasOwnBar ? 72 : 0)
    else expect(bar, `the actions ${when}`).toBeLessThan(-300)
    if (headsAlone !== undefined) expect(top, `the heads ${when}`).toBe(headsAlone)
    // The focus ring of a head needs this room.
    if (stays && width > 500) expect(heads, `the heads ${when}`).toBe(6)
  }

  // While people scroll to the table, the heads never lie below the actions.
  const nearest = await page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
    let nearest = Infinity
    for (let y = 0; y < 1200; y += 8) {
      scrollTo({ top: y, behavior: 'instant' })
      if (box('thead').height)
        nearest = Math.min(nearest, box('thead').top - box('.data-table-actions').bottom)
    }
    return nearest
  })
  expect(nearest, 'the heads, from the actions').toBeGreaterThan(5)

  await scrollToMiddle(page)
  await checkEdge('before a choice')
  const [start, end] = await keptFree(page)
  expect(end, 'nothing covers the lower edge').toBe('')
  if (stays || headsAlone !== undefined) {
    const { covered } = await upperEdge(page)
    // Browsers round the height of both.
    expect(Math.abs(parseFloat(start) - covered), 'room at the upper edge').toBeLessThan(2)
  } else expect(start, 'no room at the upper edge').toBe('')

  const stuck = [
    ...(hasOwnBar ? ['header a'] : []),
    ...(stays || headsAlone !== undefined ? ['thead button'] : []),
    ...(stays ? ['.data-table-actions button'] : []),
  ]
  const controls = stuck.length ? await page.locator(stuck.join(', ')).all() : []
  for (const control of controls) {
    if (!(await control.isVisible())) continue
    const before = await page.evaluate(() => scrollY)
    await control.focus()
    await page.waitForTimeout(60)
    const moved = (await page.evaluate(() => scrollY)) - before
    expect(Math.abs(moved), `the focus on ${await control.textContent()}`).toBeLessThanOrEqual(1)
  }

  // With the focus from one checkbox to the next, down and up again: nothing covers it, nor the ring around it.
  const boxes = page.locator('.data-table-choice input')
  await boxes.nth(18).click()
  await scrollToMiddle(page)
  await checkEdge('after a choice')
  await boxes.nth(18).focus()
  const step = async (key: string, name: string) => {
    await page.keyboard.press(key)
    // Browsers round the place to which they scroll.
    expect(await roomAroundFocus(page), name).toBeGreaterThan(5)
  }
  for (let count = 0; count < 10; count++) await step(tabKey(page), `step ${count} down`)
  for (let count = 0; count < 10; count++) await step(`Shift+${tabKey(page)}`, `step ${count} up`)
  await expect(boxes.nth(18), 'the focus is back').toBeFocused()

  await page.setViewportSize({ width, height: 420 })
  await expect.poll(() => keptFree(page), 'in a low window').toEqual(['', ''])
}

/**
 * Checks the message that an action shows when nothing is chosen: below the buttons, in the window together with the
 * button that somebody has pressed, also where that stands at an edge of the window, and no button moves by a px in
 * the bar. Once a row is chosen, nobody sees the message any more.
 *
 * @param page - A page.
 */
export async function checkTopMessage(page: Page): Promise<void> {
  for (const [width, height, actions, stays, edge] of [
    [900, 700, 1, true],
    [900, 700, 5, true],
    [390, 664, 2, true],
    [390, 844, 3, false],
    [844, 390, 1, false, 'upper'],
    [390, 844, 3, false, 'upper'],
    // The message comes below the lower edge of the window.
    [844, 390, 1, false, 'lower'],
    [390, 844, 3, false, 'lower'],
  ] as const) {
    const where = `${width} × ${height} px, number of actions: ${actions}${edge ? `, at the ${edge} edge` : ''}`
    await page.setViewportSize({ width, height })
    await openDataTable(page, {
      content: longTable({ actions, hasActionsAtTop: true }),
      above: height,
    })
    await scrollToMiddle(page)
    const buttons = page.locator('.data-table-actions button')
    const pressed = buttons.last()
    if (!stays) await pressed.focus()
    if (edge)
      await pressed.evaluate((button, isLower) => {
        const { top, bottom } = button.getBoundingClientRect()
        scrollBy(0, isLower ? bottom + 2 - innerHeight : top - 2)
      }, edge === 'lower')
    const places = () =>
      buttons.evaluateAll((all) =>
        all.map((button) => {
          const { left, top } = button.getBoundingClientRect()
          const bar = button.closest('.data-table-actions')!.getBoundingClientRect()
          return { inBar: [left - bar.left, top - bar.top].map(Math.round), top }
        }),
      )
    const before = await places()
    await pressed.click()
    const message = page.locator('.data-table-actions .field-error')
    await expect(message, where).toHaveText('Fehler: Wähle mindestens ein Kriterium aus.')
    await expect(message, `${where}: the message`).toBeInViewport({ ratio: 0.98 })
    await expect(pressed, `${where}: the button`).toBeInViewport({ ratio: 0.98 })
    const read = await message.evaluate((element) => {
      const { bottom, left, top } = element.getBoundingClientRect()
      const all = [...document.querySelectorAll('.data-table-actions button')]
      const last = Math.max(...all.map((button) => button.getBoundingClientRect().bottom))
      const found = document.elementFromPoint(left + 8, (top + bottom) / 2)
      return { isBelow: top >= last, isSeen: element.contains(found) }
    })
    expect(read, where).toEqual({ isBelow: true, isSeen: true })
    const after = await places()
    expect(
      after.map(({ inBar }) => inBar),
      `${where}: the buttons in their bar`,
    ).toEqual(before.map(({ inBar }) => inBar))
    if (stays)
      expect(
        Math.abs(after.at(-1)!.top - before.at(-1)!.top),
        `${where}: the pressed button`,
      ).toBeLessThanOrEqual(1)
    await page.locator('.data-table-choice input').nth(20).check()
    await expect(message, `${where}: after a choice`).toBeHidden()
  }
}

/**
 * Checks the first press on a page that no pointer has reached yet, while the actions stand further down in the window:
 * no button moves, because the message pushes the rows down. Safari would hold a row in its place and push the buttons
 * up, also while a script forbids that, unless something has scrolled right before (`setChoiceError()` on the page).
 *
 * @param browser - The browser.
 * @param baseURL - The address of the manual.
 */
export async function checkTopFirstPress(browser: Browser, baseURL?: string): Promise<void> {
  const moved: string[] = []
  for (const [width, height] of [
    [900, 700],
    [390, 844],
    [844, 390],
  ]) {
    const page = await browser.newPage({ baseURL, viewport: { width, height } })
    const content = longTable({ actions: 2, hasActionsAtTop: true })
    await openDataTable(page, { content, above: height })
    const pressed = action(page)
    await pressed.evaluate((button) =>
      scrollBy({ top: button.getBoundingClientRect().top - 60, behavior: 'instant' }),
    )
    await standing(page)
    const before = (await pressed.boundingBox())!
    await page.mouse.click(before.x + before.width / 2, before.y + before.height / 2)
    const message = page.locator('.data-table-actions .field-error')
    await expect(message, `${width} × ${height} px`).toBeInViewport({ ratio: 0.98 })
    await standing(page)
    const by = Math.round((await pressed.boundingBox())!.y - before.y)
    if (by) moved.push(`${width} × ${height} px: ${by} px`)
    await page.close()
  }
  expect(moved, 'buttons that move with the first press on a page').toEqual([])
}

/**
 * Checks paging through a long table with the keyboard: a page is no longer than the room below actions and heads.
 *
 * @param page - A page of Chromium or Firefox.
 */
export async function checkTopPaging(page: Page): Promise<void> {
  for (const table of TOP_TABLES.filter(({ stays }) => stays)) {
    const { name, width, height, hasOwnBar } = table
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: contentOf(table), hasOwnBar })
    // Far enough from the end of the page for two steps.
    await page
      .locator('tbody tr')
      .nth(8)
      .evaluate((row) => scrollBy(0, row.getBoundingClientRect().top - 300))
    for (const key of ['PageDown', 'Space']) {
      const before = await standing(page)
      await page.keyboard.press(key)
      await expect.poll(() => page.evaluate(() => scrollY), `${name}, ${key}`).not.toBe(before.y)
      const { y } = await standing(page)
      expect(y - before.y, `${name}, ${key}`).toBeGreaterThan(before.room / 2)
      expect(y - before.y, `${name}, ${key}`).toBeLessThanOrEqual(before.room)
    }
  }
}

/**
 * Checks that the page goes back to the beginning of the table when somebody sorts further down: the first row stands
 * right below the heads, and these below the actions, also with a bar of the page.
 *
 * @param page - A page.
 */
export async function checkTopSorting(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 800 })
  for (const hasOwnBar of [false, true]) {
    await openDataTable(page, { content: longTable({ hasActionsAtTop: true }), hasOwnBar })
    await scrollToMiddle(page)
    const head = sortButton(page, 'Prinzip')
    const { x, y, width, height } = (await head.boundingBox())!
    // By its place, because Playwright may scroll before it clicks an element.
    await page.mouse.click(x + width / 2, y + height / 2)
    const first = () =>
      page.evaluate(() => {
        const heads = document.querySelector('thead')!.getBoundingClientRect()
        return document.querySelector('tbody tr')!.getBoundingClientRect().top - heads.bottom
      })
    const where = hasOwnBar ? 'with a bar of the page' : 'alone at the edge'
    await expect.poll(first, `${where}: the first row below the heads`).toBeGreaterThan(-1.5)
    expect(await first(), where).toBeLessThan(2)
    const { bar, heads } = await upperEdge(page)
    expect([bar, heads], where).toEqual([hasOwnBar ? 72 : 0, 6])
    await expect(head, where).toBeInViewport({ ratio: 0.98 })
  }
}

/**
 * Checks the link behind the table: out of sight until the Tab key reaches it from the last row, then a target of 44 px
 * in the window with its whole focus ring, and in the window too where the page ends with the table; it gives the first
 * action the focus, in view. The link that stands behind „Alle … auswählen“ otherwise is missing.
 *
 * @param page - A page.
 */
export async function checkTopLink(page: Page): Promise<void> {
  for (const { width, height, actions } of [
    { width: 1000, height: 800, actions: 1 },
    { width: 390, height: 844, actions: 1 },
    // Nothing stays in view here.
    { width: 390, height: 600, actions: 1 },
    { width: 700, height: 664, actions: 5 },
  ]) {
    const where = `${width} × ${height}, number of actions: ${actions}`
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: longTable({ actions, hasActionsAtTop: true }) })
    const link = page.getByRole('link', { name: 'Zu den Aktionen' })
    await expect(link, where).toHaveCount(1)
    const box = async () => (await link.boundingBox())!
    expect((await box()).height, `${where}: before`).toBe(1)
    await page.locator('.data-table-choose-all input').focus()
    await page.keyboard.press(tabKey(page))
    // „Alle … auswählen“ comes after the actions here, so nothing leads to them from there.
    await expect(link, where).not.toBeFocused()
    await page.locator('.data-table-choice input').last().focus()
    await page.keyboard.press(tabKey(page))
    await expect(link, where).toBeFocused()
    await expect(link, where).toBeInViewport({ ratio: 1 })
    expect((await box()).height, `${where}: its height`).toBeGreaterThanOrEqual(43.9)
    const lastRow = (await page.locator('.data-table tbody tr').last().boundingBox())!
    expect((await box()).y, `${where}: it covers no row`).toBeGreaterThanOrEqual(
      lastRow.y + lastRow.height - 1,
    )
    // Blau-Schwarz inside and Gelb around it, as on every element (D-021).
    await page.evaluate(() => scrollBy({ top: 40, behavior: 'instant' }))
    expect(await ringBelowFocus(page), `${where}: its focus ring`).toEqual([
      'rgb(24, 25, 27)',
      'rgb(252, 234, 16)',
    ])
    await page.keyboard.press('Enter')
    await expect(action(page), where).toBeFocused()
    await expect(action(page), where).toBeInViewport({ ratio: 1 })
    expect(await roomAroundFocus(page), `${where}: the action`).toBeGreaterThan(5)

    // Only the margin of the page follows now: a line of the link shows there, and Firefox leaves it at that.
    await page.locator('main').evaluate((main) => {
      main.lastElementChild!.remove()
      main.style.paddingBlockEnd = '32px'
    })
    await page.locator('.data-table-choice input').last().focus()
    await page.keyboard.press(tabKey(page))
    await expect(link, `${where}, at the end of the page`).toBeFocused()
    await expect(link, `${where}, at the end of the page`).toBeInViewport({ ratio: 1 })
  }
}

/**
 * Checks what has the focus when a page loads after rows were deleted: the notice stands below actions and heads as a
 * whole, wherever the browser has scrolled to.
 *
 * @param page - A page.
 */
export async function checkTopDeleted(page: Page): Promise<void> {
  const rows = MANY.map(row)
  for (const [width, height] of [
    [900, 700],
    [390, 664],
  ] as const) {
    await page.setViewportSize({ width, height })
    for (const place of [1, 12]) {
      const where = `row ${place}, ${width} × ${height} px`
      const all = [...rows.slice(0, place), DELETED, ...rows.slice(place + 1)]
      await openDataTable(page, {
        content: dataTable({ rows: all.join(''), hasActionsAtTop: true }),
        above: 180,
      })
      await expect(page.locator('.notice-title'), where).toBeFocused()
      const room = () =>
        page.evaluate(() => {
          const { top, bottom } = document.querySelector('tbody .notice')!.getBoundingClientRect()
          const box = (selector: string) =>
            document.querySelector(selector)!.getBoundingClientRect()
          const upper = Math.max(box('.data-table-actions').bottom, box('thead').bottom)
          return Math.min(top - upper, innerHeight - bottom)
        })
      await expect.poll(room, where).toBeGreaterThan(-1)
      await page.waitForTimeout(100)
      expect(await room(), `${where}, a moment later`).toBeGreaterThan(-1)
    }
  }
}

/**
 * Checks that no chosen row shines through actions and heads while a long table scrolls below them.
 *
 * @param page - A page.
 */
export async function checkTopSurface(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 700 })
  await openDataTable(page, { content: longTable({ hasActionsAtTop: true }) })
  await page.locator('.data-table-choose-all input').check()
  await scrollToMiddle(page)
  // One place where the rows end at another height than at the next one.
  for (const further of [0, 20, 40]) {
    await page.evaluate((distance) => scrollBy(0, distance), further)
    await checkHiddenRows(page, page.locator('.data-table'), `${further} px further down`)
  }
}

/**
 * Checks a table that is wider than its region: its heads scroll with the rows, the actions stay, and no piece of a row
 * shows beside them at either side, where a word is cut off as the table scrolls to the side.
 *
 * @param page - A page.
 */
export async function checkBesideActions(page: Page): Promise<void> {
  await page.setViewportSize({ width: 800, height: 700 })
  const words = 'und sonst noch so einiges, was in keine schmale Spalte passt'
  const rows = MANY.map(([name, level, principle]) =>
    row([name, level, `<span style="white-space: nowrap">${principle} ${words}</span>`]),
  ).join('')
  for (const hasActionsAtTop of [false, true]) {
    const where = hasActionsAtTop ? 'above the rows' : 'below them'
    await openDataTable(page, { content: dataTable({ rows, hasActionsAtTop }) })
    await expect(page.locator('.table-scroll'), where).not.toHaveAttribute('data-fits')
    await scrollToMiddle(page)
    const bar = page.locator('.data-table-actions')
    const { top, height } = await bar.evaluate((element) => {
      const { top, height } = element.getBoundingClientRect()
      return { top: Math.round(top), height: Math.floor(height) }
    })
    expect(top, `the actions ${where} stay`).toBe(hasActionsAtTop ? 0 : 700 - height)
    // Over the whole width of the window, with letters cut off at another place each time.
    const clip = { x: 0, y: top + 1, width: 800, height: height - 2 }
    const strip = async () =>
      (await page.screenshot({ clip, animations: 'disabled' })).toString('base64')
    for (const distance of [3, 40, 77]) {
      await page.locator('.table-scroll').evaluate((region, left) => {
        region.scrollLeft = left
      }, distance)
      const before = await strip()
      await page.locator('tbody').evaluate((body) => (body.style.visibility = 'hidden'))
      const after = await strip()
      await page.locator('tbody').evaluate((body) => (body.style.visibility = ''))
      expect(before === after, `beside the actions ${where}, ${distance} px to the side`).toBe(true)
    }
  }
}

/**
 * Checks the HTML that the page prints for this variant, with what it leaves out taken from the first sample: the
 * actions come first, choosing works, and the link behind the table leads to them.
 *
 * @param page - A page in a window in which the rows do not stack.
 */
export async function checkPrintedTop(page: Page): Promise<void> {
  const [, start, meldung] = PRINTED.match(
    /(<form id="ansicht"[\s\S]*?<\/form>)[\s\S]*?<div class="data-table-actions"[^>]*>([\s\S]*?)<\/div>\s*<\/form>/,
  )!
  const [table] = PRINTED.match(/<div class="table-scroll"[\s\S]*?<\/table>\s*<\/div>/)!
  const content = PRINTED_AT_TOP.replace(/<!-- Filter[^>]*-->/, () => start)
    .replace(/<!-- Meldung[^>]*-->/, () => meldung)
    .replace(/<!-- Bereich[^>]*-->/, () => table)
  expect(content.match(/<!--/g), 'nothing else is left out').toHaveLength(
    PRINTED.match(/<!--/g)!.length,
  )
  await openDataTable(page, { content })
  expect(await choice(page)).toBe('empty, Nichts ausgewählt, button-secondary')
  await action(page).click()
  await expect(page.locator('.data-table-actions [aria-live="assertive"]')).toHaveText(
    'Fehler: Wähle mindestens ein Kriterium aus.',
  )
  await page.getByRole('checkbox', { name: 'Alle 7 auswählen', exact: true }).check()
  expect(await choice(page)).toBe('check mark, 1 Kriterium ausgewählt, button')
  await page.getByRole('link', { name: 'Zu den Aktionen' }).focus()
  await page.keyboard.press('Enter')
  await expect(action(page)).toBeFocused()
}

/**
 * Checks the variant without JavaScript: nothing stays in view while the rows scroll, no line stands where the heads
 * follow, and the link behind the table leads to the actions.
 *
 * @param page - A page whose browser runs no scripts, 1000 px wide.
 */
export async function checkTopWithoutScript(page: Page): Promise<void> {
  await openDataTable(page, { content: longTable({ hasActionsAtTop: true }) })
  await expect(action(page), 'above a long table').toBeInViewport({ ratio: 1 })
  const line = () =>
    page.locator('.data-table-actions').evaluate((bar) => getComputedStyle(bar, '::before').display)
  expect(await line(), 'a line below the actions').toBe('none')
  const link = page.getByRole('link', { name: 'Zu den Aktionen' })
  await link.focus()
  await expect(link).toBeInViewport({ ratio: 1 })
  await expect(action(page), 'at the end of the table').not.toBeInViewport()
  await page.keyboard.press('Enter')
  await expect(action(page), 'after the link').toBeInViewport()
  await page.keyboard.press(tabKey(page))
  await expect(action(page), 'the next stop').toBeFocused()
}
