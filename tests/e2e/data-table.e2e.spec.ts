/**
 * Data Table as a component (docs/komponenten/data-table.md, D-099).
 *
 * What has to work in every engine stands in data-table.ts: sorting, choosing, the message of an action without a
 * choice, the kept choice, the room of the number, what stays in view and from when on, paging, names that are links,
 * the link past the rows, a notice in the place of deleted ones and what has the focus then, the HTML that the page
 * prints, and the page without JavaScript; and in data-table-still.ts what does not move while people choose rows.
 * Here stand what assistive technology gets, and the looks: the measures and contrasts that the page states, up to three columns no wider than 48 rem, a
 * Pagination below them neither; no filter that the edge of the window cuts after filtering; targets of 44 px, no
 * two of which overlap; the bar of the sorted column, as wide as its name and its arrow, clear of the focus ring,
 * also in a column of numbers and from right to left; the surface of a chosen row, in one piece beyond both ends of
 * its lines, which are as long as all others; a row that stays as it is under a pointer; blocks on a phone, with the
 * checkbox beside the name, or above it in a window narrower than 20 rem; contrast themes in the system colors; and
 * paper, which shows the filters, the order and the choice, and no button. The pictures of the page say what they
 * show: as many rows as they name, in the order of the column with the one arrow, and the first action filled only
 * where something is chosen; the picture of a table that scrolls shows rows that heads and actions cut off.
 *
 * Of the two variants, the one with the actions above the rows stands in data-table-top.ts; here is its line where no
 * heads follow. The one with stripes tints every other row, from the first one on, wherever a record stands after
 * sorting, also the blocks on a phone, and never the row of a notice. Its lines come back on paper, in contrast themes
 * and for people who have asked for more contrast, and a chosen row stands out from the stripes in both modes, with
 * the contrasts that the page states.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio, shownAt } from './contrast'
import {
  checkActionsInPictures,
  checkChoosing,
  checkClearedChoice,
  checkCoveredNames,
  checkDeletedRows,
  checkFirstRow,
  checkFocusAfterDeleting,
  checkHiddenRows,
  checkKeptChoice,
  checkLateScroll,
  checkLinkToActions,
  checkMessageOfActions,
  checkNamesAboveNumbers,
  checkPaging,
  checkPlaceAfterSorting,
  checkPrintedTable,
  checkRoomOfNumber,
  checkSortedValues,
  checkSorting,
  checkSortingOnPhone,
  checkSurfaceOfEdges,
  checkTableInView,
  checkTableWithoutScript,
  checkWideTable,
  dataTable,
  DELETED,
  LONG_TABLES,
  longTable,
  MANY,
  openDataTable,
  row,
} from './data-table'
import {
  checkClickedBoxes,
  checkCoveredRows,
  checkFirstChoiceInLargeText,
  checkFocusInMain,
  checkGoneMessage,
  checkKeysAfterClick,
  checkMessageInMain,
  checkMessageInOtherWindow,
  checkMessageInSpacedText,
  checkNamesAtEnd,
  checkNamesFromText,
  checkPressedInLowWindow,
  checkReadingBelow,
  checkScrollAfterMessage,
  checkWayAfterMessage,
} from './data-table-still'
import {
  checkBesideActions,
  checkPrintedTop,
  checkTopDeleted,
  checkTopFirstPress,
  checkTopInView,
  checkTopLink,
  checkTopMessage,
  checkTopPaging,
  checkTopSorting,
  checkTopSurface,
  checkTopWithoutScript,
  TOP_TABLES,
} from './data-table-top'
import { checkActionsInToolbar, checkPrintedToolbar } from './data-table-toolbar'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { pictures, samples } from './samples'

const ROUTE = '/komponenten/data-table'

/** The picture of a table with a column of numbers, which only sorts. */
const COLORS = pictures('komponenten/data-table').find(
  (picture) => picture.includes('class="data-table"') && picture.includes('Kontrast zu Weiß'),
)!

test('a click on the name of a column sorts, and column, address and screen readers say the same', ({
  page,
}) => checkSorting(page))

test('words follow the German alphabet, numbers their value, and what has no value stands at the end', ({
  page,
}) => checkSortedValues(page))

test('on a phone a dropdown with a button sorts in place of the heads', ({ page }) =>
  checkSortingOnPhone(page))

test('checkboxes choose rows, the one above them all or a part, and an action without a choice says what is missing', ({
  page,
}) => checkChoosing(page))

test('the same rows are chosen after a reload and after „Zurück“, and none after filtering', ({
  page,
}) => checkKeptChoice(page))

test('a button that takes all check marks away at once changes number, dash and actions too', ({
  page,
}) => checkClearedChoice(page))

test('no choice makes the actions higher or moves a button, however wide the table is', ({
  page,
}) => checkRoomOfNumber(page))

test('the message of an action without a choice stands above the buttons, in view with the pressed one, which stays under the pointer', ({
  page,
}) => checkMessageOfActions(page))

test('the actions come into view together with the first row and cover nothing that stands before it', ({
  page,
}) => checkFirstRow(page))

for (const table of LONG_TABLES)
  test(`heads and actions stay in view while the rows scroll, never above what has the focus, or neither does: ${table.name}`, ({
    page,
  }) => checkTableInView(page, table))

test('no row shines through heads and actions, not even a chosen one', ({ page }) =>
  checkSurfaceOfEdges(page))

test('nobody misses a row who pages with the keyboard', ({ page }) => checkPaging(page))

test('a name that is a link comes out from behind heads and actions as soon as it has the focus', ({
  page,
}) => checkCoveredNames(page))

test('whoever sorts further down gets the beginning of the table into view', ({ page }) =>
  checkPlaceAfterSorting(page))

test('a link that the Tab key alone shows leads past all rows to the actions', ({ page }) =>
  checkLinkToActions(page))

test('in the pictures of the page the actions stand right below their table', ({ page }) =>
  checkActionsInPictures(page))

test('a table wider than its region scrolls to the side, and its heads do not stay in view', ({
  page,
}) => checkWideTable(page))

test('a notice in the place of deleted rows has the focus and stands above all rows once somebody sorts', ({
  page,
}) => checkDeletedRows(page))

test('after deleting and after „Rückgängig machen“ nothing covers what has the focus', ({ page }) =>
  checkFocusAfterDeleting(page))

test('what has the focus in a Data Table comes into view as a whole also where the browser scrolls late, and nobody is held there', async ({
  page,
}) => checkLateScroll(page))

test('the HTML that the page prints works with its scripts, and screen readers hear a sentence without a gap', ({
  page,
}) => checkPrintedTable(page))

for (const table of TOP_TABLES)
  test(`actions above the rows stay in view with the heads right below them, never above what has the focus, or neither does: ${table.name}`, ({
    page,
  }) => checkTopInView(page, table))

test('the message of actions above the rows stands below the buttons and moves none of them', ({
  page,
}) => checkTopMessage(page))

test('the first press on actions above the rows moves no button', ({ browser, baseURL }) =>
  checkTopFirstPress(browser, baseURL))

test('no choice makes actions above the rows higher', ({ page }) =>
  checkRoomOfNumber(page, { hasActionsAtTop: true }))

for (const [hasActionsAtTop, toolbar] of [
  [false, 'separate'],
  [true, 'in-blocks'],
] as const)
  test(`no choice makes a Toolbar with actions higher, ${hasActionsAtTop ? 'above' : 'below'} the rows`, ({
    page,
  }) => checkRoomOfNumber(page, { hasActionsAtTop, toolbar }))

test('a Toolbar with actions stays in view, shows its message outside of itself and fills no button', ({
  page,
}) => checkActionsInToolbar(page))

test('the Toolbar that the page prints works in the table that it prints', ({ page }) =>
  checkPrintedToolbar(page))

test('nobody misses a row below the actions who pages with the keyboard', ({ page }) =>
  checkTopPaging(page))

test('whoever sorts further down gets the beginning of the table into view below the actions', ({
  page,
}) => checkTopSorting(page))

test('a link behind the table leads past all rows back to the actions above them', ({ page }) =>
  checkTopLink(page))

test('a notice in the place of deleted rows comes out from behind actions above the rows', ({
  page,
}) => checkTopDeleted(page))

test('no row shines through actions above the rows', ({ page }) => checkTopSurface(page))

test('no piece of a row shows beside the actions of a table that scrolls to the side, below or above it', ({
  page,
}) => checkBesideActions(page))

test('the HTML that the page prints for actions above the rows works with its scripts', ({
  page,
}) => checkPrintedTop(page))

test('a click beside a checkbox shows no focus ring', ({ page }) => checkClickedBoxes(page))

test('the keyboard shows a row whole that somebody has clicked while the edge cut it, also where the page scrolls smoothly', ({
  page,
}) => checkKeysAfterClick(page))

for (const isAtTop of [false, true]) {
  const form = `actions ${isAtTop ? 'above' : 'below'} the rows`

  test(`a click on a row that something half covers scrolls nothing, and a second one takes it back: ${form}`, ({
    page,
  }) => checkCoveredRows(page, isAtTop))

  test(`the message goes with the next choice, and no row moves, also at the end of the page: ${form}`, ({
    page,
  }) => checkGoneMessage(page, isAtTop))

  test(`the room of a message counts in no window for the height of the actions: ${form}`, ({
    page,
  }) => checkMessageInOtherWindow(page, isAtTop))

  test(`whoever presses an action in a low window sees button and message: ${form}`, ({ page }) =>
    checkPressedInLowWindow(page, isAtTop))

  test(`the Tab key brings the names of the columns back at the end of the table and at the edge of a low window: ${form}`, ({
    page,
  }) => checkNamesAtEnd(page, isAtTop))

  test(`the Tab key brings the name of the last column back from a text below the table: ${form}`, ({
    page,
  }) => checkNamesFromText(page, isAtTop))

  test(`whoever reads far below the table stays there, also with the focus on the name of a column: ${form}`, ({
    page,
  }) => checkReadingBelow(page, isAtTop))

  test(`button and message are in the window also with a reader’s own text spacing: ${form}`, ({
    page,
  }) => checkMessageInSpacedText(page, isAtTop))

  test(`the first choice moves no row on a phone with text of 200 %: ${form}`, ({ page }) =>
    checkFirstChoiceInLargeText(page, isAtTop))

  test(`the way back up shows every row whole after a choice that hides a message: ${form}`, ({
    page,
  }) => checkWayAfterMessage(page, isAtTop))

  test(`keys, wheel and links scroll as far as usual after a choice that hides a message: ${form}`, ({
    page,
  }) => checkScrollAfterMessage(page, isAtTop))

  test(`the room of a message stays where only a part of the page scrolls: ${form}`, ({ page }) =>
    checkMessageInMain(page, isAtTop))

  test(`nothing covers what the Tab key reaches where only a part of the page scrolls: ${form}`, ({
    page,
  }) => checkFocusInMain(page, isAtTop))
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  for (const width of [1000, 390])
    test.describe(`in a window of ${width} px`, () => {
      test.use({ viewport: { width, height: 800 } })

      test('the table sends its order to the server', ({ page }) => checkTableWithoutScript(page))
    })

  test.describe('with actions above the rows', () => {
    test.use({ viewport: { width: 1000, height: 800 } })

    test('nothing stays in view, and the link behind the table leads to them', ({ page }) =>
      checkTopWithoutScript(page))
  })
})

/** The first picture of the page as a table that people can use, with two rows chosen. */
async function openChosen(page: Page): Promise<void> {
  await openDataTable(page)
  for (const number of ['2.4.7', '2.4.11'])
    await page.getByRole('checkbox', { name: new RegExp(`^${number} `) }).check()
  await page.evaluate(() => (document.activeElement as HTMLElement).blur())
  await page.mouse.move(0, 0)
}

test('assistive technology gets a table with names for its heads, rows, checkboxes and actions', async ({
  page,
}) => {
  await openChosen(page)
  for (const width of [1000, 390]) {
    await page.setViewportSize({ width, height: 800 })
    const [table] = await accessibleElements(page, 'table')
    expect(table.role, `${width} px`).toBe('table')
    // On a phone the buttons are missing, and so is the sentence about them.
    expect(table.name, `${width} px`).toBe(
      width > 500
        ? 'Erfolgskriterien der WCAG 2.2. Die Buttons in der ersten Zeile sortieren die Tabelle.'
        : 'Erfolgskriterien der WCAG 2.2.',
    )
    const [all] = await accessibleElements(page, '.data-table-choose-all input')
    expect(all).toMatchObject({ role: 'checkbox', name: 'Alle 7 auswählen' })
    expect(all.state('checked'), 'only a part is chosen').toBe('mixed')
    const boxes = await accessibleElements(page, 'tbody input')
    const names = await accessibleElements(page, 'tbody th')
    expect(boxes.map(({ name }) => name)).toEqual(names.map(({ name }) => name))
    expect(boxes.filter((box) => box.state('checked') === 'true')).toHaveLength(2)
    expect(new Set(names.map(({ role }) => role))).toEqual(new Set(['rowheader']))
    const [action] = await accessibleElements(page, '.data-table-actions button')
    expect(action).toMatchObject({
      role: 'button',
      name: 'Prüfliste drucken',
      description: '2 Kriterien ausgewählt',
    })
  }
  // On a phone the name of a column stands before each value, also for screen readers.
  const [cell] = await accessibleElements(page, 'tbody tr:first-child [data-label]')
  expect(cell).toMatchObject({ role: 'cell', name: 'Stufe: A' })
  expect(await page.locator('thead').isVisible()).toBe(false)
  await page.setViewportSize({ width: 1000, height: 800 })
  const heads = await accessibleElements(page, 'thead th')
  expect(heads.map(({ role, name }) => `${role} ${name}`)).toEqual(
    ['Auswahl', 'Kriterium', 'Stufe', 'Prinzip'].map((name) => `columnheader ${name}`),
  )
})

/** The box of an element in the window. */
const box = async (element: Locator) => (await element.boundingBox())!

test('a Data Table keeps the measures that its page states', async ({ page }) => {
  // So high that the actions stand at the end of the table.
  await page.setViewportSize({ width: 1280, height: 1600 })
  await openChosen(page)
  const read = await page.evaluate(() => {
    const find = (selector: string) => document.querySelector(selector)!
    const rect = (selector: string) => find(selector).getBoundingClientRect()
    const words = (element: Element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return range.getBoundingClientRect()
    }
    const button = find('thead th:nth-child(3) > .data-table-sort')
    const after = getComputedStyle(button, '::after')
    const row = find('tbody tr:nth-child(3)')
    const cell = row.querySelector('td[data-label="Stufe"]')!
    const fields = [...find('.data-table-filters').children].map((field) =>
      field.getBoundingClientRect(),
    )
    return {
      head: button.getBoundingClientRect().height,
      line: parseFloat(getComputedStyle(find('thead th')).borderBottomWidth),
      row: [...document.querySelectorAll('tbody tr')].map(
        (one) => one.getBoundingClientRect().height,
      ),
      cell: [
        words(cell).left - cell.getBoundingClientRect().left,
        parseFloat(getComputedStyle(cell).paddingTop),
        parseFloat(getComputedStyle(cell).paddingInlineEnd),
      ],
      sign: { width: after.width, size: after.fontSize, padding: after.paddingInlineStart },
      gap: parseFloat(after.marginInlineStart),
      filters: [fields[1].left - fields[0].right, fields[2].left - fields[1].right],
      parts: [
        rect('.data-table-count').top - rect('.data-table-filters').bottom,
        rect('.data-table-choose-all').top - rect('.data-table-count').bottom,
        rect('table').top - rect('.data-table-choose-all').bottom,
        rect('.data-table-actions button').top - rect('table').bottom,
      ],
      bar: rect('.data-table-actions').height,
      checkbox: rect('tbody .field-checkbox').width,
    }
  })
  const { head, line, row, cell, sign, gap, filters, parts, bar, checkbox } = read
  expect(head, 'the head').toBeCloseTo(52, 0)
  expect(line, 'the line below it').toBe(2)
  for (const height of row) expect(height, 'a row').toBeGreaterThanOrEqual(52.9)
  expect(row.at(-1), 'a row of one line').toBeCloseTo(53, 0)
  for (const room of cell) expect(room, 'the room in a cell').toBeCloseTo(12, 0)
  expect(sign, 'the box of the arrows').toMatchObject({ padding: '22.5px' })
  expect(gap, 'the arrows beside the name').toBeCloseTo(6, 1)
  for (const distance of filters) expect(distance, 'between two filters').toBeCloseTo(32, 0)
  // The line that closes the table lies over that of its last row.
  expect(parts, 'between the parts').toEqual([40, 0, 4, 15])
  expect(bar, 'the actions').toBe(76)
  expect(checkbox).toBe(24)

  // On a phone the button „Sortieren“ stands above „Alle … auswählen“, and the fields one below the other.
  await page.setViewportSize({ width: 390, height: 1600 })
  const narrow = await page.evaluate(() => {
    const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
    const fields = [...document.querySelector('.data-table-filters')!.children].map((field) =>
      field.getBoundingClientRect(),
    )
    return {
      filters: [fields[1].top - fields[0].bottom, fields[2].top - fields[1].bottom],
      parts: [
        rect('.data-table-count').top - rect('.data-table-filters').bottom,
        rect('.data-table-sorting').top - rect('.data-table-count').bottom,
        rect('.data-table-choose-all').top - rect('.data-table-sorting').bottom,
        rect('table').top - rect('.data-table-choose-all').bottom,
      ],
    }
  })
  for (const distance of narrow.filters) expect(distance, 'on a phone').toBeCloseTo(16, 0)
  expect(narrow.parts, 'between the parts on a phone').toEqual([40, 16, 32, 4])
})

test('two actions stand 16 px from each other and 24 px from the number behind them, and each further row makes their bar higher by what the page states', async ({
  page,
}) => {
  const read = () =>
    page.locator('.data-table-actions').evaluate((bar) => {
      const boxes = [...bar.querySelectorAll('button, p')].map((part) =>
        part.getBoundingClientRect(),
      )
      return {
        height: bar.getBoundingClientRect().height,
        // From one to the next: beside each other or below.
        distances: boxes.slice(1).map((part, index) => {
          const before = boxes[index]
          return part.top < before.bottom
            ? `${Math.round(part.left - before.right)} beside`
            : `${Math.round(part.top - before.bottom)} below`
        }),
      }
    })
  const [besideNext, besideNumber, below] = ['16 beside', '24 beside', '8 below']
  for (const [width, actions, height, distances] of [
    [1280, 1, 76, [besideNumber]],
    [1280, 2, 76, [besideNext, besideNumber]],
    // A second row of buttons, and in a narrower window a third one with the number alone.
    [900, 5, 76 + 56, [besideNext, besideNext, below, besideNext, besideNumber]],
    [700, 5, 76 + 56 + 36, [besideNext, below, besideNext, besideNext, below]],
    // Where the rows stack, the bar is a little lower.
    [560, 1, 72, [besideNumber]],
    [390, 1, 72 + 36, [below]],
    [390, 2, 72 + 56 + 36, [below, below]],
  ] as const) {
    await page.setViewportSize({ width, height: 1600 })
    await openDataTable(page, { content: dataTable({ actions }) })
    expect(await read(), `${width} px, number of actions: ${actions}`).toEqual({
      height: expect.closeTo(height, 0),
      distances,
    })
  }
})

test('after filtering the address leads to the number of rows, with all filters above it or none, and never a part of one', async ({
  page,
}) => {
  const third =
    '<div class="field"><label class="field-label" for="dritter">Geprüft von</label><input class="field-input" id="dritter" size="20"></div>'
  const [two, three] = ['', third].map((field) =>
    dataTable()
      .replace('<div class="data-table-count">', '<div class="data-table-count" id="treffer">')
      .replace(/<button type="submit" class="button-secondary">Filtern/, `${field}$&`),
  )
  expect(three).toContain(third)
  for (const [content, row] of [
    [two, 48],
    [three, 70],
  ] as const) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await openDataTable(page, { content, search: '?suche=Fokus#treffer' })
    for (const width of [320, 390, 480, 600, 700, 768, 840, 900, 1024, 1130, 1200, 1280, 1440]) {
      const where = `${row === 48 ? 'two' : 'three'} filters at ${width} px`
      await page.setViewportSize({ width, height: 700 })
      const read = () =>
        page.evaluate(() => {
          const boxes = [...document.querySelectorAll('.data-table-filters > *')].map((field) =>
            field.getBoundingClientRect(),
          )
          const { top } = document.querySelector('.data-table-count')!.getBoundingClientRect()
          return {
            whole: boxes.filter((field) => field.top >= 0).length,
            cut: boxes.filter((field) => field.top < 0 && field.bottom > 0).length,
            isNumberInView: top >= 0 && top < innerHeight / 3,
          }
        })
      await page.evaluate(() => {
        location.hash = ''
        location.hash = 'treffer'
      })
      // As wide as the window without the margins of the page of a test.
      const isRow = width - 48 >= row * 16
      const parts = content === two ? 3 : 4
      await expect
        .poll(read, where)
        .toEqual({ whole: isRow ? parts : 0, cut: 0, isNumberInView: true })
    }
  }
})

test('up to three columns are no wider than 48 rem, a fourth one takes the room of the page, and the actions are as wide; a Pagination below them keeps to 48 rem', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1400, height: 900 })
  const [pagination] = samples('komponenten/pagination', 'html')
  for (const [columns, wide] of [
    [[], 768],
    [['Geprüft'], 1352],
  ] as const) {
    // The Pagination stands inside the Data Table, at its end.
    const content = dataTable({ columns: [...columns] }).replace(/<\/div>$/, `${pagination}$&`)
    await openDataTable(page, { content })
    const list = await box(page.locator('.data-table > .pagination'))
    expect(list.width, 'the Pagination').toBeCloseTo(768, 0)
    const [table, bar] = [
      await box(page.locator('table')),
      await box(page.locator('.data-table-actions')),
    ]
    expect(table.width, `${3 + columns.length} columns`).toBeCloseTo(wide, 0)
    // On both sides as far beyond the words as the region of the table, or a table that scrolls to the side would
    // show pieces of its rows beside the actions.
    expect(bar.width, `${3 + columns.length} columns`).toBeCloseTo(wide + 28, 0)
    expect(bar.x).toBeCloseTo(table.x - 14, 0)
  }
})

test('the name of a column of numbers ends above them at every width of the table', ({ page }) =>
  checkNamesAboveNumbers(page))

test('the line beside the actions is as long as those of the rows, also in a narrow column and at 200 % text', async ({
  page,
}) => {
  for (const hasActionsAtTop of [false, true])
    for (const [width, textSize] of [
      [390, 16],
      [320, 16],
      [280, 16],
      [390, 32],
      [320, 32],
    ] as const) {
      await setTextSize(page, textSize)
      await page.setViewportSize({ width, height: 844 })
      await openDataTable(page, { content: dataTable({ hasActionsAtTop }) })
      const short = await page.locator('.data-table-actions').evaluate((bar) => {
        const line = getComputedStyle(bar, '::before')
        const { left, right } = bar.getBoundingClientRect()
        const rows = bar.closest('form')!.querySelector('table')!.getBoundingClientRect()
        return [
          left + parseFloat(line.left) - rows.left,
          rows.right - right + parseFloat(line.right),
        ].map(Math.abs)
      })
      const where = `${width} px, text of ${textSize} px${hasActionsAtTop ? ', actions above' : ''}`
      expect(Math.max(...short), where).toBeLessThan(0.1)
    }
})

test('the bar of the sorted column is as wide as its name and its arrow, on the line of the head and clear of the focus ring', async ({
  page,
}) => {
  /** The bar of the one sorted column of a page, and where it should lie. */
  const read = () =>
    page.locator('[aria-sort] > .data-table-sort').evaluate((button) => {
      const isNumeric = !!button.closest('.numeric')
      const style = getComputedStyle(button, isNumeric ? '::after' : '::before')
      const range = document.createRange()
      range.selectNodeContents(button)
      const words = range.getBoundingClientRect()
      const frame = button.getBoundingClientRect()
      const [left, right] = [parseFloat(style.left), parseFloat(style.right)]
      return {
        height: parseFloat(style.borderTopWidth),
        // The arrow with its distance: 22.5 and 6 px beside the words.
        width: frame.width - left - right - words.width,
        // What is left at both sides of words and arrow.
        start: Math.min(words.left - frame.left - left, frame.right - right - words.right),
        below: -parseFloat(style.bottom),
        color: style.borderTopColor,
      }
    })
  for (const direction of ['ltr', 'rtl'])
    for (const [content, name] of [
      [dataTable(), 'Stufe'],
      [COLORS, 'Kontrast zu Weiß'],
    ]) {
      const where = `${name}, ${direction}`
      await openDataTable(page, { content: `<div dir="${direction}">${content}</div>` })
      const [ornament] = await computed(page, ['var(--dbf-color-role-ornament)'])
      const bar = await read()
      expect(bar, where).toMatchObject({ height: 4, below: 2, color: ornament })
      expect(bar.width, where).toBeCloseTo(28.5, 0)
      expect(bar.start, `${where}: beyond the words`).toBeCloseTo(0, 0)
      const button = page.locator('[aria-sort] > .data-table-sort')
      await button.press('Shift')
      expect((await read()).below, `${where}, with the focus`).toBe(-2)
      // From the bar down: its color, that of the page, and the first line of the ring.
      const { x, y, width, height } = await box(button)
      const [lower, gap, ring] = await shownAt(
        page,
        [-4, -1, 1].map((distance) => ({ x: x + width / 2, y: y + height + distance })),
      )
      const [background, line] = await computed(page, [
        'var(--dbf-color-role-background)',
        'var(--dbf-color-role-focus-inner)',
      ])
      expect([lower, gap, ring], `${where}: what the window shows`).toEqual([
        ornament,
        background,
        line,
      ])
    }
})

test('every checkbox, head and button is a target of 44 px, and no two of them overlap', async ({
  page,
}) => {
  for (const [width, spacing] of [
    [1000, ''],
    [1000, TEXT_SPACING],
    [390, ''],
    [320, TEXT_SPACING],
  ] as const) {
    // So high that the actions do not stay in view above a row.
    await page.setViewportSize({ width, height: 2400 })
    await openChosen(page)
    if (spacing) await page.addStyleTag({ content: spacing })
    const targets = page.locator(
      '.data-table .field-choice, .data-table-sort:visible, .data-table button:visible, .data-table-count a, .data-table .toggle-button, .data-table select:visible, .data-table .field-input',
    )
    const faults = await targets.evaluateAll((elements) => {
      const boxes = elements.map((element) => ({
        name: element.textContent?.trim() || element.id,
        box: element.getBoundingClientRect(),
      }))
      return boxes.flatMap(({ name, box }, index) => {
        const covered = boxes
          .slice(index + 1)
          .filter(
            (other) =>
              Math.min(box.right, other.box.right) - Math.max(box.left, other.box.left) > 0.5 &&
              Math.min(box.bottom, other.box.bottom) - Math.max(box.top, other.box.top) > 0.5,
          )
        return [
          (box.width < 43.9 || box.height < 43.9) &&
            `${name}: ${box.width.toFixed(1)} × ${box.height.toFixed(1)}`,
          ...covered.map((other) => `${name} and ${other.name}`),
        ].filter(Boolean)
      })
    })
    expect(faults, `${width} px`).toEqual([])
    // Each corner of the target of a checkbox answers for its row, although the next cell lies beside it.
    const missed = await page.locator('tbody .field-choice').evaluateAll((labels) =>
      labels.flatMap((label) => {
        label.scrollIntoView({ block: 'center' })
        const { left, right, top, bottom } = label.getBoundingClientRect()
        const corners = [left + 1, right - 1].flatMap((x) =>
          [top + 1, bottom - 1].map((y) => [x, y]),
        )
        return corners.filter(([x, y]) => !label.contains(document.elementFromPoint(x, y)))
      }),
    )
    expect(missed, `${width} px`).toEqual([])
  }
})

test('the surface of a chosen row reaches 8 px beyond its lines, which are as long as all others, in one piece also where the next row is chosen', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const)
    for (const width of [1000, 390]) {
      await page.emulateMedia({ colorScheme })
      await page.setViewportSize({ width, height: 1600 })
      await openChosen(page)
      const [calm, background] = await computed(page, [
        'var(--dbf-color-role-surface-calm)',
        'var(--dbf-color-role-background)',
      ])
      const where = `${colorScheme}, ${width} px`
      const rows = page.locator('tbody tr')
      const [upper, lower] = [await box(rows.nth(3)), await box(rows.nth(4))]
      const { x: left, y: top } = upper
      const right = left + upper.width
      const middle = left + upper.width / 2
      const surface = await shownAt(
        page,
        [left - 7, right + 7].map((x) => ({ x, y: top + 6 })),
      )
      expect(surface, `${where}: the surface`).toEqual([calm, calm])
      const around = await shownAt(page, [
        { x: left - 9, y: top + 6 },
        { x: right + 9, y: top + 6 },
        { x: left - 4, y: top - 6 },
      ])
      expect(around, `${where}: the page around it`).toEqual(Array(3).fill(background))
      // The lines above, between and below both rows end with the words; beyond them the surface goes on.
      for (const [name, y] of [
        ['above', upper.y - 0.5],
        ['between', lower.y - 0.5],
        ['below', lower.y + lower.height - 0.5],
      ] as const) {
        const line = await shownAt(
          page,
          [left - 1.5, left + 1.5, middle, right - 1.5, right + 1.5].map((x) => ({ x, y })),
        )
        expect(new Set(line.slice(1, 4)).size, `${where}, ${name}: ${line}`).toBe(1)
        expect([calm, background], `${where}, ${name}: the line`).not.toContain(line[1])
        for (const beyond of [line[0], line[4]])
          expect([calm, background], `${where}, ${name}: beyond the line`).toContain(beyond)
      }
      const between = await shownAt(
        page,
        [left - 7, left - 1.5, right + 1.5, right + 7].map((x) => ({ x, y: lower.y - 0.5 })),
      )
      expect(between, `${where}: the surface between both rows`).toEqual(Array(4).fill(calm))
    }
})

/** The contrast of the words or the sign of an element on its surface and the page below. */
async function contrast(
  page: Page,
  element: Locator,
  pseudo: '' | '::before' | '::after' = '',
): Promise<number> {
  const { color, surfaces } = await element.evaluate((node, name) => {
    const surfaces: string[] = []
    for (let each: Element | null = node; each; each = each.parentElement)
      surfaces.unshift(getComputedStyle(each).backgroundColor)
    const style = getComputedStyle(node, name || null)
    return { color: name ? style.backgroundColor : style.color, surfaces }
  }, pseudo)
  const [background] = await computed(page, ['var(--dbf-color-role-background)'])
  const below = await painted(page, [background, ...surfaces])
  return ratio(luminance(await painted(page, [below, color])), luminance(below))
}

test('names, arrows and chosen rows have the contrasts that the page states', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto(ROUTE)
    const states = page.locator('.demo-columns:has(> :nth-child(4)) .data-table-sort')
    await expect(states).toHaveCount(4)
    const [name, , pointer] = await states.all()
    const stated = await page
      .locator('.table-scroll tbody tr')
      .filter({ hasText: colorScheme === 'light' ? 'hell' : 'dunkel' })
      .evaluateAll((rows) =>
        rows
          .filter((row) => row.cells.length === 4)
          .map((row) => [row.cells[0].textContent!, row.cells[2].textContent!]),
      )
    const claim = (words: string) =>
      Number(
        stated
          .find(([first]) => first.startsWith(words))![1]
          .split(/\s/)[0]
          .replace(',', '.'),
      )
    expect(await contrast(page, name), 'a name').toBeCloseTo(claim('Name einer'), 1)
    expect(await contrast(page, pointer), 'under a pointer').toBeCloseTo(claim('Name unter'), 1)
    expect(await contrast(page, name, '::after'), 'arrows').toBeCloseTo(claim('Zwei Pfeile'), 1)
    const [bar, below] = await computed(page, [
      'var(--dbf-color-role-ornament)',
      'var(--dbf-color-role-background)',
    ])
    expect(ratio(luminance(bar), luminance(below)), 'the bar').toBeCloseTo(claim('Balken'), 1)
    // The surface of a chosen row lies in a pseudo-element: its role on the row says which one it is.
    const chosen = page.locator('.data-table-choice :checked').first()
    const [surface, words] = await chosen.evaluate((input) => {
      const row = input.closest('tr')!
      return [
        getComputedStyle(input.closest('td')!, '::before').backgroundColor,
        getComputedStyle(row.querySelector('th')!).color,
      ]
    })
    expect(ratio(luminance(surface), luminance(words))).toBeCloseTo(claim('Text'), 1)
  }
})

/**
 * What the screen shows of the rows of a table: the color of each beside its words, inside the room of 8 px that its
 * surface reaches further, and that of the line between it and the next one, below its words.
 */
async function shownRows(page: Page): Promise<{ surfaces: string[]; lines: string[] }> {
  const boxes = await page.locator('tbody tr').evaluateAll((rows) =>
    rows.map((row) => {
      const { left, width, top, bottom } = row.getBoundingClientRect()
      return { left, width, top, bottom }
    }),
  )
  const surfaces = boxes.map(({ left, top }) => ({ x: left - 5, y: top + 8 }))
  const lines = boxes.map(({ left, width, bottom }) => ({ x: left + width - 3, y: bottom - 0.5 }))
  const colors = await shownAt(page, [...surfaces, ...lines])
  return { surfaces: colors.slice(0, boxes.length), lines: colors.slice(boxes.length) }
}

/** The colors of the page, of a stripe on it, of a line, and of a chosen row between lines and between stripes. */
async function rowColors(page: Page) {
  const [background, tint, line, calm, emphasis] = await computed(page, [
    'var(--dbf-color-role-background)',
    'color-mix(in oklab, var(--dbf-color-role-text) calc(var(--dbf-tint-stripe) * 100%), transparent)',
    'var(--dbf-color-role-border)',
    'var(--dbf-color-role-surface-calm)',
    'var(--dbf-color-role-surface-emphasis)',
  ])
  return { background, stripe: await painted(page, [background, tint]), line, calm, emphasis }
}

test('stripes tint every other row, from the first one on, in place of the lines, also after sorting and on a phone, and never a notice', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const)
    for (const width of [1000, 390]) {
      const where = `${colorScheme}, ${width} px`
      await page.emulateMedia({ colorScheme })
      await page.setViewportSize({ width, height: 2000 })
      await openDataTable(page, { content: dataTable({ hasStripes: true }) })
      const { background, stripe, line } = await rowColors(page)
      const inTurn = [0, 1, 2, 3, 4, 5, 6].map((index) => (index % 2 ? background : stripe))
      const seen = await shownRows(page)
      expect(seen.surfaces, `${where}: the rows`).toEqual(inTurn)
      // Each line has the color of its own row, but for the last one, which ends the table.
      for (const [index, color] of seen.lines.slice(0, -1).entries())
        expect([background, stripe], `${where}: below row ${index}`).toContain(color)
      if (width > 500) {
        await page.getByRole('button', { name: 'Kriterium', exact: true }).click()
        expect((await shownRows(page)).surfaces, `${where}: after sorting`).toEqual(inTurn)
      }

      // The usual table shows lines and no stripe.
      await openDataTable(page)
      const plain = await shownRows(page)
      expect(new Set(plain.surfaces), `${where}: without stripes`).toEqual(new Set([background]))
      expect(new Set(plain.lines.slice(0, -1)), `${where}: its lines`).toEqual(new Set([line]))
    }

  // A notice in an odd place: no tint behind it, and the rows after it keep theirs.
  await page.emulateMedia({ colorScheme: 'light' })
  await page.setViewportSize({ width: 1000, height: 2000 })
  const rows = MANY.slice(0, 6).map(row)
  await openDataTable(page, {
    content: dataTable({
      rows: [...rows.slice(0, 2), DELETED, ...rows.slice(2)].join(''),
      hasStripes: true,
    }),
  })
  const { background, stripe } = await rowColors(page)
  expect((await shownRows(page)).surfaces, 'with a notice in the third place').toEqual([
    stripe,
    background,
    background,
    background,
    stripe,
    background,
    stripe,
  ])
})

test('the lines of a table with stripes are as wide as the stripes, also with more contrast and on a phone', async ({
  page,
}) => {
  const picture = pictures('komponenten/data-table').find((html) =>
    html.includes('data-table-with-stripes'),
  )!
  await page.emulateMedia({ colorScheme: 'light' })
  for (const contrast of [null, 'more'] as const)
    for (const width of [1000, 390])
      for (const { name, content, rows, role, isWider } of [
        // The actions bring the line that ends their table.
        {
          name: 'stripes and actions',
          content: dataTable({ hasStripes: true }),
          rows: 7,
          role: 'border-control',
          isWider: true,
        },
        { name: 'stripes', content: picture, rows: 5, role: 'border', isWider: true },
        { name: 'lines', content: dataTable(), rows: 7, role: 'border-control', isWider: false },
      ]) {
        const where = `${name}, ${width} px${contrast ? ', more contrast' : ''}`
        await page.emulateMedia({ contrast })
        await page.setViewportSize({ width, height: 2000 })
        await openDataTable(page, { content })
        const lines = await page.locator('.data-table-records tr').evaluateAll((rows) =>
          rows
            .map((row) => row.getBoundingClientRect())
            .filter(({ height }) => height)
            .map(({ left, right, bottom }) => ({ left, right, y: bottom - 0.5 })),
        )
        expect(lines, where).toHaveLength(rows + (width > 500 ? 1 : 0))
        /** The color of each line, this far beyond the start and the end of the table. */
        const at = (beyond: number) =>
          Promise.all([
            shownAt(
              page,
              lines.map(({ left, y }) => ({ x: left - beyond, y })),
            ),
            shownAt(
              page,
              lines.map(({ right, y }) => ({ x: right + beyond, y })),
            ),
          ])
        const [atStart, atEnd] = await at(-4)
        expect(atEnd, `${where}: from the start to the end`).toEqual(atStart)
        const [line, background] = await computed(page, [
          `var(--dbf-color-role-${role})`,
          'var(--dbf-color-role-background)',
        ])
        expect(atStart.at(-1), `${where}: the line below the last row`).toBe(line)
        const beyond = isWider ? atStart : atStart.map(() => background)
        expect(await at(4), `${where}: beyond the table`).toEqual([beyond, beyond])
      }
})

test('lines come back between the stripes for people who have asked for more contrast, and in place of them on paper and in contrast themes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1000, height: 2000 })
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, contrast: 'more' })
    await openDataTable(page, { content: dataTable({ hasStripes: true }) })
    const { background, stripe, line } = await rowColors(page)
    const seen = await shownRows(page)
    expect(seen.surfaces.slice(0, 2), `${colorScheme}, more contrast`).toEqual([stripe, background])
    expect(new Set(seen.lines.slice(0, -1)), `${colorScheme}, more contrast`).toEqual(
      new Set([line]),
    )
    expect(ratio(luminance(line), luminance(stripe)), 'a line on a stripe').toBeGreaterThan(3)

    await page.emulateMedia({ colorScheme, contrast: null, forcedColors: 'active' })
    await openDataTable(page, { content: dataTable({ hasStripes: true }) })
    const [canvas, text] = await computed(page, ['Canvas', 'CanvasText'])
    const themed = await shownRows(page)
    expect(new Set(themed.surfaces), `${colorScheme}, a contrast theme`).toEqual(new Set([canvas]))
    expect(new Set(themed.lines), `${colorScheme}, a contrast theme`).toEqual(new Set([text]))
    await page.emulateMedia({ colorScheme: null, forcedColors: null })
  }
  await openDataTable(page, { content: dataTable({ hasStripes: true }) })
  await page.emulateMedia({ media: 'print' })
  const read = await page.locator('tbody tr').evaluateAll((rows) =>
    rows.map((element) => {
      const [first] = (element as HTMLTableRowElement).cells
      const { content, display } = getComputedStyle(first, '::before')
      const { borderBottomWidth, borderBottomColor } = getComputedStyle(
        element.querySelector('th')!,
      )
      return {
        hasStripe: content !== 'none' && display !== 'none',
        line: `${borderBottomWidth} ${borderBottomColor}`,
      }
    }),
  )
  const [line] = await computed(page, ['var(--dbf-color-role-border)'])
  await page.emulateMedia({ media: null })
  for (const { hasStripe, line: own } of read.slice(0, -1))
    expect({ hasStripe, line: own }, 'on paper').toEqual({ hasStripe: false, line: `1px ${line}` })
})

test('a chosen row stands out from the stripes, and everything on both has the contrast that the page states', async ({
  page,
}) => {
  const isApart = (one: string, other: string) =>
    [one, other]
      .map((color) => color.match(/\d+/g)!.map(Number))
      .reduce((a, b) => a.map((value, index) => Math.abs(value - b[index])))
      .some((difference) => difference > 8)
  for (const [colorScheme, mode] of [
    ['light', 'hell'],
    ['dark', 'dunkel'],
  ] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto(ROUTE)
    const claim = async (words: string) => {
      const cells = page
        .locator('main tr')
        .filter({ hasText: words })
        .filter({ hasText: mode })
        .locator(':scope > *')
      return Number((await cells.nth(2).textContent())!.split(/\s/)[0].replace(',', '.'))
    }
    const link = await claim('Link auf einem Streifen')
    const chosen = colorScheme === 'dark' ? await claim('wenn die Tabelle Streifen hat') : undefined
    await page.setViewportSize({ width: 1000, height: 2000 })
    await openDataTable(page, { content: dataTable({ hasStripes: true }) })
    for (const number of ['2.4.7', '2.4.11', '2.4.13'])
      await page
        .getByRole('checkbox', { name: new RegExp(`^${number.replaceAll('.', '\\.')} `) })
        .check()
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    await page.mouse.move(0, 0)
    const { background, stripe, calm, emphasis, line } = await rowColors(page)
    const own = colorScheme === 'light' ? calm : emphasis
    const { surfaces, lines } = await shownRows(page)
    const values = await page
      .locator('tbody input')
      .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).checked))
    const expected = values.map((isOn, index) => (isOn ? own : index % 2 ? background : stripe))
    expect(surfaces, colorScheme).toEqual(expected)
    for (const other of [background, stripe])
      expect(isApart(own, other), `${colorScheme}: ${own} beside ${other}`).toBe(true)
    // Two chosen rows, one below the other, keep the line between them, or they would look like one.
    const pair = values.findIndex((isOn, index) => isOn && values[index + 1])
    expect(pair, 'two chosen rows below each other').toBeGreaterThan(-1)
    expect(lines[pair], `${colorScheme}: the line between them`).toBe(line)

    // A chosen row brings its own color for links, which the calm surface needs in light mode.
    const colorsIn = (index: number) =>
      page
        .locator('tbody th')
        .nth(index)
        .evaluate((cell) => {
          const probe = document.createElement('span')
          cell.append(probe)
          const read = ['text', 'link', 'text-muted', 'border-control'].map((role) => {
            probe.style.color = `var(--dbf-color-role-${role})`
            return getComputedStyle(probe).color
          })
          probe.remove()
          return read
        })
    const on = (surface: string, color: string) => ratio(luminance(color), luminance(surface))
    for (const [surface, index] of [
      [stripe, 0],
      [own, pair],
    ] as const) {
      const [text, linkColor, muted, frame] = await colorsIn(index)
      for (const color of [text, linkColor, muted])
        expect(on(surface, color), `${colorScheme}: ${color} on ${surface}`).toBeGreaterThanOrEqual(
          7,
        )
      expect(on(surface, frame), `${colorScheme}: a checkbox on ${surface}`).toBeGreaterThan(3)
      if (surface === stripe) expect(on(surface, linkColor), colorScheme).toBeCloseTo(link, 1)
      else if (chosen) expect(on(surface, text), colorScheme).toBeCloseTo(chosen, 1)
    }
  }
})

test('below actions above the rows a line stands only where no heads follow: on a phone and above a table that scrolls to the side', async ({
  page,
}) => {
  const wide = MANY.map(([name, level, principle]) =>
    row([
      name,
      level,
      `<span style="white-space: nowrap">${principle} ${'und so weiter '.repeat(6)}</span>`,
    ]),
  ).join('')
  for (const [width, rows, hasLine] of [
    [1000, undefined, false],
    [390, undefined, true],
    [800, wide, true],
  ] as const) {
    const where = `${width} px${rows ? ', a table that scrolls to the side' : ''}`
    await page.setViewportSize({ width, height: 1600 })
    await openDataTable(page, {
      content: rows
        ? dataTable({ rows, hasActionsAtTop: true })
        : longTable({ hasActionsAtTop: true }),
    })
    const bar = page.locator('.data-table-actions')
    await expect
      .poll(() => bar.evaluate((element) => getComputedStyle(element, '::before').display), where)
      .toBe(hasLine ? 'block' : 'none')
    // As far from „Alle … auswählen“ as the page states, with the line and without it.
    const [actions, all] = [await box(bar), await box(page.locator('.data-table-choose-all'))]
    expect(all.y - actions.y - actions.height, where).toBeCloseTo(hasLine ? 8 : 0, 0)
  }
})

test('a row stays as it is under a pointer, and the head of a column does not', async ({
  page,
}) => {
  await openChosen(page)
  const look = () =>
    page
      .locator('tbody tr')
      .first()
      .evaluate((row) =>
        [row, ...row.querySelectorAll('*')].map((node) => {
          const { color, backgroundColor, borderBottomColor, cursor } = getComputedStyle(node)
          return [color, backgroundColor, borderBottomColor, cursor].join()
        }),
      )
  const rest = await look()
  await page.locator('tbody tr').first().locator('td').last().hover()
  expect(await look()).toEqual(rest)
  const button = page.locator('.data-table-sort').first()
  const before = await button.evaluate((node) => getComputedStyle(node).backgroundColor)
  await button.hover()
  await expect
    .poll(() => button.evaluate((node) => getComputedStyle(node).backgroundColor))
    .not.toBe(before)

  // In a column of numbers the arrows stand before the words, and change with them.
  await openDataTable(page, { content: COLORS })
  const [hover] = await computed(page, ['var(--dbf-color-role-link-hover)'])
  for (const [column, side] of [
    ['th:not(.numeric)', '::after'],
    ['th.numeric', '::before'],
  ]) {
    const sort = page.locator(`${column} > .data-table-sort`).first()
    const arrows = () =>
      sort.evaluate((node, at) => getComputedStyle(node, at).backgroundColor, side)
    expect(await arrows(), column).not.toBe(hover)
    await sort.hover()
    await expect.poll(arrows, `${column}, under a pointer`).toBe(hover)
  }
})

test('on a phone each row is a block with the checkbox beside the name, and above it in a very narrow window', async ({
  page,
}) => {
  const read = () =>
    page
      .locator('tbody tr')
      .nth(2)
      .evaluate((row) => {
        const [checkbox, name, level] = [
          row.querySelector('input')!,
          row.querySelector('th')!,
          row.querySelector('td[data-label]')!,
        ].map((node) => node.getBoundingClientRect())
        const quiet = getComputedStyle(row.querySelector('[data-label]')!, '::before')
        return {
          isBeside: checkbox.right < name.left && checkbox.top < name.bottom,
          isAbove: checkbox.bottom <= name.top,
          isBelowName: level.top >= name.bottom - 1 && level.left === name.left,
          weight: getComputedStyle(row.querySelector('th')!).fontWeight,
          label: quiet.content,
          color: quiet.color,
          fits: document.documentElement.scrollWidth <= innerWidth,
        }
      })
  await page.setViewportSize({ width: 390, height: 900 })
  await openChosen(page)
  const [muted] = await computed(page, ['var(--dbf-color-role-text-muted)'])
  expect(await read()).toEqual({
    isBeside: true,
    isAbove: false,
    isBelowName: true,
    weight: '600',
    label: '"Stufe: "',
    color: muted,
    fits: true,
  })
  // A phone at 200 % text: narrower than 20 rem.
  await setTextSize(page, 32)
  await openChosen(page)
  expect(await read()).toMatchObject({
    isBeside: false,
    isAbove: true,
    isBelowName: true,
    fits: true,
  })
  await setTextSize(page, 16)
  await page.setViewportSize({ width: 320, height: 900 })
  await openChosen(page)
  const dropdown = page.getByLabel('Sortieren nach')
  await dropdown.selectOption('Kriterium, absteigend')
  const field = () =>
    dropdown.evaluate((select) => ({
      height: select.clientHeight,
      isWhole: select.scrollWidth <= select.clientWidth,
    }))
  const { height, isWhole } = await field()
  expect(isWhole, 'the order in its dropdown').toBe(true)
  await page.addStyleTag({ content: TEXT_SPACING })
  expect(await read()).toMatchObject({ isBelowName: true, fits: true })
  // With wider letters the order wraps instead of being cut off.
  const wide = await field()
  expect(wide.isWhole, 'with text spacing').toBe(true)
  expect(wide.height, 'with text spacing').toBeGreaterThan(height + 20)
})

test('contrast themes draw names, arrows and the bar in the color of links, the one arrow in that of text, and no frame around a table that fits', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, forcedColors: 'active' })
    await openChosen(page)
    const [link, text, highlight] = await computed(page, ['LinkText', 'CanvasText', 'Highlight'])
    const read = () =>
      page.evaluate(() => {
        const [name, level] = [...document.querySelectorAll('.data-table-sort')]
        const after = (element: Element) => getComputedStyle(element, '::after').backgroundColor
        return {
          name: getComputedStyle(name).color,
          arrows: after(name),
          sorted: getComputedStyle(level).color,
          arrow: after(level),
          bar: getComputedStyle(level, '::before').borderTopColor,
          frame: getComputedStyle(document.querySelector('.table-scroll')!).borderTopWidth,
          surface: getComputedStyle(
            document.querySelector('tr:has(:checked) > .data-table-choice')!,
            '::before',
          ).display,
        }
      })
    expect(await read()).toEqual({
      name: link,
      arrows: link,
      sorted: link,
      arrow: text,
      bar: link,
      frame: '0px',
      surface: 'none',
    })
    // Under a pointer the words keep their color, and a frame shows it, as around the title of a disclosure.
    const look = (button: Locator) =>
      button.evaluate((node) => {
        const { color, outlineStyle, outlineColor, outlineWidth } = getComputedStyle(node)
        const arrows = getComputedStyle(node, '::after').backgroundColor
        return { color, arrows, frame: `${outlineStyle} ${outlineColor} ${outlineWidth}` }
      })
    const button = page.locator('.data-table-sort').first()
    await button.hover()
    const pointed = { color: link, arrows: highlight, frame: `solid ${highlight} 2px` }
    expect(await look(button), 'under a pointer').toEqual(pointed)
    await page.goto(ROUTE)
    const drawn = page.locator('.data-table-sort.demo-pointer')
    expect(await look(drawn), 'the picture of it').toEqual(pointed)
  }
})

test('paper shows the filters, the order and the choice, and nothing that somebody would have to click', async ({
  page,
}) => {
  await openChosen(page)
  await page.emulateMedia({ media: 'print' })
  const seen = async (selector: string) =>
    (
      await page
        .locator(selector)
        .evaluateAll((nodes) => nodes.filter((node) => node.checkVisibility()))
    ).length
  for (const part of [
    '.data-table button:not(.data-table-sort)',
    '.data-table-sorting',
    '.data-table-choose-all',
    '.data-table-count a',
    '.data-table-actions',
  ])
    expect(await seen(part), part).toBe(0)
  expect(await seen('.data-table-filters .field-input')).toBe(1)
  expect(await seen('.data-table-filters .toggle-button')).toBe(3)
  expect(await seen('.data-table-count p')).toBe(1)
  expect(await seen('tbody tr')).toBe(7)
  const signs = await page.locator('.data-table-sort').evaluateAll((buttons) =>
    buttons.map((button) => {
      const { content, borderTopWidth } = getComputedStyle(button, '::before')
      const hasBar = content !== 'none' && parseFloat(borderTopWidth) > 0
      return `${getComputedStyle(button, '::after').display}, ${hasBar ? 'a bar' : 'no bar'}`
    }),
  )
  expect(signs, 'one arrow and one bar, at the sorted column').toEqual([
    'none, no bar',
    'inline, a bar',
    'none, no bar',
  ])
  const marks = await page.locator('tbody :checked').evaluateAll((inputs) =>
    inputs.map((input) => {
      const { content, borderTopWidth } = getComputedStyle(input, '::before')
      return `${content} ${parseFloat(borderTopWidth) > 0}`
    }),
  )
  expect(marks, 'a check mark in each chosen row').toEqual(['"" true', '"" true'])
})

test('the pictures of the page say what they show', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(ROUTE)
  const tables = page.locator('main .example-stage[inert] .data-table')
  // All pictures but that of the heads of one column.
  await expect(tables).toHaveCount(pictures('komponenten/data-table').length - 1)
  for (const table of await tables.all()) {
    const { count, all, chosen, action, bar, rows, checked, heads, sorted, dropdown, mark } =
      await table.evaluate((element) => {
        const text = (selector: string) =>
          element.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim()
        const rows = [...element.querySelectorAll<HTMLTableRowElement>('tbody tr')].filter(
          (row) => row.cells.length > 1,
        )
        const head = element.querySelector<HTMLTableCellElement>('[aria-sort]')
        const all = element.querySelector('.data-table-choose-all input')
        return {
          count: text('.data-table-count p'),
          all: text('.data-table-choose-all'),
          chosen: text('.data-table-chosen'),
          action: element.querySelector('.data-table-actions > button')?.className,
          bar: [...element.querySelectorAll('.data-table-actions > .toolbar button')].map(
            (button) => button.className,
          ),
          rows: rows.length,
          checked: rows.filter((row) => row.querySelector(':checked')).length,
          heads: element.querySelectorAll('[aria-sort]').length,
          sorted: head && {
            direction: head.getAttribute('aria-sort'),
            values: rows.map(
              ({ cells }) =>
                cells[head.cellIndex].dataset.value ?? cells[head.cellIndex].textContent!,
            ),
          },
          dropdown: text('.data-table-sorting option:checked'),
          mark: all && {
            isOn: (all as HTMLInputElement).checked,
            isDash: all.classList.contains('demo-mixed'),
          },
        }
      })
    if (!rows) {
      expect(count).toBe('Kein Kriterium passt zu deinen Filtern.')
      continue
    }
    // The picture of a table that scrolls shows neither the number nor the dropdown.
    if (count) expect(count).toMatch(new RegExp(`^${rows} `))
    if (all) expect(all).toBe(`Alle ${rows} auswählen`)
    const [one, many] = count?.includes('Datei') ? ['Datei', 'Dateien'] : ['Kriterium', 'Kriterien']
    if (chosen)
      expect(chosen).toBe(
        checked ? `${checked} ${checked > 1 ? many : one} ausgewählt` : 'Nichts ausgewählt',
      )
    if (action) expect(action, count).toBe(checked ? 'button' : 'button-secondary')
    // In a Toolbar no button is filled, also once something is chosen.
    if (bar.length) expect(new Set(bar), count).toEqual(new Set(['button-secondary']))
    if (mark)
      expect(mark, count).toEqual({ isOn: checked > 0, isDash: checked > 0 && checked < rows })
    expect(heads, `${count}: one sorted column`).toBe(1)
    const collator = new Intl.Collator('de', { numeric: true })
    const turned = sorted!.direction === 'descending' ? -1 : 1
    expect(sorted!.values, `${count}, ${dropdown}`).toEqual(
      [...sorted!.values].sort((a, b) => turned * collator.compare(a, b)),
    )
    if (dropdown) expect(dropdown).toContain(turned > 0 ? 'aufsteigend' : 'absteigend')
  }
})

test('the picture of a table that scrolls shows rows cut off by the heads and by the actions, as on a real page', async ({
  page,
}) => {
  const picture = page.locator('.demo-scrolled')
  for (const colorScheme of ['light', 'dark'] as const)
    for (const width of [1280, 390]) {
      const where = `${colorScheme}, ${width} px`
      await page.emulateMedia({ colorScheme })
      await page.setViewportSize({ width, height: 900 })
      await page.goto(ROUTE)
      await picture.scrollIntoViewIfNeeded()
      const read = await picture.evaluate((element) => {
        const box = (selector: string) => element.querySelector(selector)!.getBoundingClientRect()
        const [region, heads, bar] = ['.table-scroll', 'thead', '.data-table-actions'].map(box)
        // Where the heads are missing, the edge of the picture cuts the rows off.
        const start = heads.height ? heads.bottom : region.top
        const rows = [...element.querySelectorAll('tbody tr')].map((row) =>
          row.getBoundingClientRect(),
        )
        const isCutAt = (edge: number) =>
          rows.some(({ top, bottom }) => top < edge - 8 && bottom > edge + 8)
        return {
          isCutByHeads: isCutAt(start),
          isCutByActions: isCutAt(bar.top),
          heads: heads.height ? heads.top - region.top : undefined,
          // From the lower edge of the heads to the first name that shows as a whole.
          left: region.left,
          top: region.top,
          words: box('tbody th').left,
        }
      })
      expect(read, where).toMatchObject({ isCutByHeads: true, isCutByActions: true })
      if (width < 500) continue
      expect(read.heads, `${where}: the heads`).toBe(6)
      // Above the heads nothing of the row shows that lies behind them.
      const [background] = await computed(page, ['var(--dbf-color-role-background)'])
      const strip = await shownAt(
        page,
        Array.from({ length: 40 }, (_, index) => ({ x: read.words + index * 6, y: read.top + 3 })),
      )
      expect(new Set(strip), `${where}: above the heads`).toEqual(new Set([background]))
      await checkHiddenRows(page, picture, where)
    }
})

test('the table with its actions above the rows holds the same parts, in the order of its picture', () => {
  /** What stands in the second form, in its order. */
  const parts = (html: string) =>
    [
      ...html
        .slice(html.indexOf('<form method="post"'))
        .matchAll(
          /class="(data-table-(?:actions|choose-all|chosen|to-actions)|table-scroll)"|<button type="submit" class="button/g,
        ),
    ].map(([whole, name]) => name ?? whole.split(' ')[0])
  const picture = pictures('komponenten/data-table').find((html) =>
    html.includes('data-table-actions-at-top'),
  )!
  // No picture shows a link that only the focus brings into view.
  expect(parts(dataTable({ hasActionsAtTop: true }))).toEqual([
    ...parts(picture),
    'data-table-to-actions',
  ])
})

test('the table of the first picture is the one that the tests use, with nothing chosen and the link that no picture shows', () => {
  const table = dataTable({ actions: 5, columns: ['Geprüft', 'Gilt seit'] })
  expect(table).toContain('Alle 7 auswählen</label><a href="#tabelle-erste-aktionen">')
  expect(table).toMatch(/id="tabelle-erste-aktionen" tabindex="-1"/)
  expect(table).toContain('<div class="table-scroll" role="region" tabindex="0"')
  expect(table).not.toMatch(/demo-|data-fits|<input[^>]*\schecked|class="button"|ausgewählt/)
  expect(table.match(/<div class="data-table-actions".*/)![0].match(/<button/g)).toHaveLength(5)
  expect(table.match(/<th scope="col"/g), 'the heads of the columns').toHaveLength(5)
  expect(table.match(/data-label="Gilt seit"/g), 'one cell for each row').toHaveLength(7)
})
