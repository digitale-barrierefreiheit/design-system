/**
 * What has to work in every engine where a page shows a Data Table (docs/komponenten/data-table.md, D-099): its
 * three scripts for websites without Vue, as the page prints them, together with the one for tables that scroll.
 * They run on the table of the first picture of the page, so that the picture shows what works. A click on the name
 * of a column sorts by it, a second one turns the order round, and the address, the column and the dropdown for
 * phones all name the same order; screen readers hear it, and five seconds later it is gone. Numbers follow their
 * value, words the German alphabet, and what has no value stands at the end either way; the name of a column of
 * numbers ends above them at every width. A checkbox above the table chooses all of its rows and shows a dash while
 * only a part is chosen, and a link behind it, whose focus ring is whole, leads past all rows to the actions. The
 * first of these is filled as soon as a row is chosen; without a choice a message above them says what is missing, in
 * view together with the button that somebody has pressed; the Enter key sends nothing from a checkbox. After
 * „Zurück“ and after a reload the same rows are chosen, also where somebody has sorted them or followed a link inside
 * the page, and none after filtering or after a button that clears the form.
 *
 * The heads stay in view while the rows scroll, and so do the actions, from the first row on: never above what has
 * the focus nor above what stands before that row, in no low window, and the actions only while they take at most a
 * quarter of it. The number of chosen rows has its room from the start, so that no choice makes the actions higher.
 * Nobody misses a row who pages with the keyboard, but for Safari's engine, which does not know the room that the
 * script keeps free. A notice in the place of deleted rows, a row that somebody has brought back and names that are
 * links come out from behind heads and actions as soon as they have the focus, and a button that stays in view moves
 * nothing with its own. The heads of a table that scrolls to the side do not stay. In the pictures of the page the
 * actions stand below their table, however high the window is. The HTML that the page prints works with these scripts
 * too: there the words stand on lines of their own. Without JavaScript a click on a name sends the order to the
 * server, and nothing stays in view.
 * Chromium runs these checks in data-table.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { shownAt } from './contrast'
import { tabKey } from './manual-navigation'
import { TEXT_SPACING } from './reader-settings'
import { openWithStyles, pictures, samples, untilReady } from './samples'
import type { Look } from './toolbar'

const PAGE = 'komponenten/data-table'
const [SORT, CHOOSE, EDGES] = samples(PAGE, 'js')
const [REGIONS] = samples('digital/bausteine', 'js')

/** What the page prints for websites, by a part that only one of its samples holds. */
const printed = (part: string): string => {
  const found = samples(PAGE, 'html').filter((sample) => sample.includes(part))
  if (found.length !== 1) throw new Error(`${found.length} samples with ${part}`)
  return found[0]
}
/**
 * A Data Table, the same with the actions above its rows, its actions in a Toolbar, and the row with a notice in the
 * place of deleted ones.
 */
export const PRINTED = printed('class="data-table"')
export const PRINTED_AT_TOP = printed('data-table-actions-at-top')
export const PRINTED_TOOLBAR = printed('class="toolbar"')
export const DELETED = printed('notice-success')

/** A record of the first picture: the name of a criterion, its level and its principle. */
export type Criterion = [name: string, level: string, principle: string]

/** The criteria of the first picture, in the order of their numbers. */
export const CRITERIA: Criterion[] = [
  ['1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus', 'AA', 'Wahrnehmbar'],
  ['2.4.3 Fokus-Reihenfolge', 'A', 'Bedienbar'],
  ['2.4.7 Fokus sichtbar', 'AA', 'Bedienbar'],
  ['2.4.11 Fokus nicht verdeckt (Minimum)', 'AA', 'Bedienbar'],
  ['2.4.12 Fokus nicht verdeckt (erweitert)', 'AAA', 'Bedienbar'],
  ['2.4.13 Fokus-Aussehen', 'AAA', 'Bedienbar'],
  ['3.2.1 Bei Fokus', 'A', 'Verständlich'],
]

/** As many rows as a table needs that is higher than every window. */
export const MANY: Criterion[] = Array.from({ length: 40 }, (_, index) => [
  `9.${1 + Math.floor(index / 10)}.${1 + (index % 10)} Kriterium`,
  ['A', 'AA', 'AAA'][index % 3],
  ['Bedienbar', 'Robust', 'Verständlich', 'Wahrnehmbar'][index % 4],
])

/** Writes one row of the table. */
export const row = ([name, level, principle]: Criterion): string => {
  const [number] = name.split(' ')
  return `<tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="${number}"><span class="visually-hidden">${name}</span></label></td><th scope="row" role="rowheader">${name}</th><td role="cell" data-label="Stufe">${level}</td><td role="cell" data-label="Prinzip">${principle}</td></tr>`
}

/** Buttons below a table that has more of them than that of the first picture, with words as long as real ones. */
const MORE_ACTIONS = [
  'Als PDF speichern',
  'Per E-Mail schicken',
  'Zur Prüfliste hinzufügen',
  'Löschen',
]

/** What the Data Table of a test has instead of that of the first picture. */
interface TableOptions {
  /** Its rows as HTML. */
  rows?: string
  /** How many buttons stand below it: the one of the picture and up to four more. */
  actions?: number
  /** Names of further columns, with one word in each of their cells. */
  columns?: string[]
  /** Whether the actions stand above the rows, a variant, with a link to them behind the table. */
  hasActionsAtTop?: boolean
  /** Whether every other row has a tint instead of a line, a variant. */
  hasStripes?: boolean
  /** The look of the Toolbar in which the actions stand; without it they stand alone, as in the first picture. */
  toolbar?: Look
}

/**
 * Writes the Data Table of the first picture as a page has it when it loads: nothing chosen, its region with the
 * role, the name and the stop of the Tab key that every table begins with, and the link to the actions, which no
 * picture shows.
 *
 * @param options - What is different from the picture; by default nothing else.
 */
export function dataTable({
  rows,
  actions = 1,
  columns = [],
  hasActionsAtTop = false,
  hasStripes = false,
  toolbar,
}: TableOptions = {}): string {
  const buttons = MORE_ACTIONS.slice(0, actions - 1).map(
    (words) =>
      `<button type="submit" class="button-secondary" aria-describedby="tabelle-erste-auswahl">${words}</button>`,
  )
  const heads = columns.map(
    (words, index) =>
      `<th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-erste" name="sortierung" value="spalte${index}-aufsteigend">${words}</button></th>`,
  )
  const cells = columns.map((words) => `<td role="cell" data-label="${words}">Wort</td>`)
  const table = pictures(PAGE)[0]
    .replace(' demo-mixed" checked', '"')
    .replaceAll(/(name="kriterien" value="[\d.]+") checked/g, '$1')
    .replace(
      '<div class="table-scroll" data-fits>',
      '<div class="table-scroll" role="region" tabindex="0" aria-label="Tabelle der Erfolgskriterien">',
    )
    .replace('Alle 7 auswählen</label>', '$&<a href="#tabelle-erste-aktionen">Zu den Aktionen</a>')
    .replace(
      /class="button"( aria-describedby="tabelle-erste-auswahl">[^<]*<\/button>)/,
      `class="button-secondary"$1${buttons.join('')}`,
    )
    .replace(/(<p class="data-table-chosen"[^>]*>)[^<]*/, '$1')
    .replace(
      /(<tbody[^>]*>)(.*)(<\/tbody>)/,
      (_, start, those, end) => start + (rows ?? those) + end,
    )
    .replace('</tr></thead>', `${heads.join('')}$&`)
    .replaceAll(/data-label="Prinzip">.*?<\/td>/g, `$&${cells.join('')}`)
    .replace(
      '<div class="data-table"',
      hasStripes ? '<div class="data-table data-table-with-stripes"' : '$&',
    )
  const placed = hasActionsAtTop ? withActionsAtTop(table) : table
  return toolbar ? withToolbar(placed, toolbar) : placed
}

/** The same table with its actions in a Toolbar, as the page prints it: the last one stands in a group of its own. */
function withToolbar(table: string, look: Look): string {
  const button = '<button(?:(?!</button>).)*</button>'
  const actions = new RegExp(
    `(<div class="data-table-actions"[^>]*><div aria-live="assertive"></div>)((?:${button})+)(${button})(<p class="data-table-chosen".*?</p>)`,
  )
  if (!actions.test(table)) throw new Error('A Toolbar needs at least two actions')
  const looks = look === 'separate' ? 'toolbar' : `toolbar toolbar-${look}`
  return table.replace(
    actions,
    `$1<div class="${looks}" role="group" aria-label="Aktionen für ausgewählte Kriterien"><div class="toolbar-group">$2</div><div class="toolbar-group">$3</div>$4</div>`,
  )
}

/** The same table as the page prints it for actions above the rows. */
function withActionsAtTop(table: string): string {
  const [actions] = table.match(/<div class="data-table-actions".*?<\/p><\/div>/)!
  const link = '<a href="#tabelle-erste-aktionen">Zu den Aktionen</a>'
  return table
    .replace(actions, link.replace('<a ', '<a class="data-table-to-actions" '))
    .replace(link, '')
    .replace(
      '<div class="data-table-choose-all">',
      () => `${actions}<div class="data-table-choose-all">`,
    )
    .replace('<div class="data-table', '$& data-table-actions-at-top')
}

/** A long table, higher than every window. */
export const longTable = (options: Omit<TableOptions, 'rows'> = {}): string =>
  dataTable({ rows: MANY.map(row).join(''), ...options })

/**
 * Opens a page of a test with a Data Table and the scripts for it.
 *
 * @param page - The page.
 * @param options - The end of the address, what the page holds instead of the table of the first picture, whether a
 *   bar of its own, 72 px high, sticks to the upper edge of the window, how many px of the page stand above all
 *   that, and how many below.
 */
export async function openDataTable(
  page: Page,
  { search = '', content = dataTable(), hasOwnBar = false, above = 0, below = 0 } = {},
): Promise<void> {
  const scripts = [SORT, CHOOSE, EDGES, REGIONS].map(
    (code) => `<script type="module">${code}</script>`,
  )
  const bar = hasOwnBar
    ? '<style>html { --dbf-sticky-top: 72px; scroll-padding-block-start: 72px } header { position: sticky; inset-block-start: 0; z-index: 5; block-size: 72px; background: Canvas } header a { scroll-margin-block-start: calc(-1 * var(--dbf-covered-start, var(--dbf-sticky-top))) }</style><header><a href="#kriterien">Zum Anfang</a></header>'
    : ''
  await openWithStyles(
    page,
    `${bar}<main style="padding: ${24 + above}px 24px 24px"><h2 id="kriterien">Erfolgskriterien</h2>${content}<p style="margin-block-end: ${below}px">Danach</p></main>${scripts.join('')}`,
  )
  if (!search) return
  await page.goto(`/page-of-a-test${search}`)
  await untilReady(page)
}

/**
 * Checks that the button in the head of the last column ends where its numbers end, or rather as far beyond them as
 * its padding, so that its words stand above them: with a name on one line and on two, in both directions, and at
 * every width of the table. Where a button is nearly as wide as its column, a margin that is `auto` does not move it
 * to the end in the engine of Safari.
 *
 * @param page - A page.
 */
export async function checkNamesAboveNumbers(page: Page): Promise<void> {
  const content = pictures(PAGE).find((html) => html.includes('data-table-with-stripes'))!
  await page.setViewportSize({ width: 1000, height: 900 })
  await openDataTable(page, { content })
  for (const direction of ['ltr', 'rtl'])
    for (const name of ['Kontrast', 'Kontrast zu Schwarz', 'Kontrast&nbsp;zu<br>Schwarz']) {
      const off = await page.locator('.data-table').evaluate(
        (dataTable: HTMLElement, [direction, name]) => {
          dataTable.dir = direction
          const button = dataTable.querySelector('th:last-child > button')!
          button.innerHTML = name
          const cells = [...dataTable.querySelectorAll('td:last-child')]
          const range = document.createRange()
          const end = direction === 'ltr' ? 'right' : 'left'
          const found: string[] = []
          for (let width = 580; width <= 900; width += 1) {
            dataTable.style.width = `${width}px`
            const numbers = cells.map((cell) => {
              range.selectNodeContents(cell)
              return range.getBoundingClientRect()[end]
            })
            const last = direction === 'ltr' ? Math.max(...numbers) : Math.min(...numbers)
            const beyond = Math.abs(button.getBoundingClientRect()[end] - last)
            if (Math.abs(beyond - 8) > 0.6) found.push(`${width} px: ${beyond.toFixed(1)}`)
          }
          return found
        },
        [direction, name],
      )
      expect(off, `${name}, ${direction}`).toEqual([])
    }
}

/** What people see of the order, and what screen readers and the address say of it. */
interface Order {
  /** The numbers of the criteria, from the first row to the last. */
  rows: string
  /** The columns that say they are sorted, each with its direction. */
  heads: string[]
  /** The order in the dropdown for phones. */
  dropdown: string
  /** The order in the address. */
  address: string | null
}

/** Reads the order of the table of a page. */
const order = (page: Page): Promise<Order> =>
  page.evaluate(() => ({
    rows: [...document.querySelectorAll('tbody th')]
      .map((name) => name.textContent.split(' ')[0])
      .join(' '),
    heads: [...document.querySelectorAll('[aria-sort]')].map(
      (head) => `${head.textContent} ${head.getAttribute('aria-sort')}`,
    ),
    dropdown: document.querySelector<HTMLSelectElement>('.data-table-sorting select')!.value,
    address: new URLSearchParams(location.search).get('sortierung'),
  }))

/** What screen readers hear after sorting, and then no more. */
const status = (page: Page): Locator => page.locator('.data-table > [role="status"]')

/** The button that sorts by a column. */
export const sortButton = (page: Page, name: string): Locator =>
  page.locator('thead').getByRole('button', { name, exact: true })

/** The numbers of the criteria in some order, as `order` reads them. */
const numbers = (criteria: Criterion[]): string =>
  criteria.map(([name]) => name.split(' ')[0]).join(' ')

/** The criteria in the order of a column; those with the same value stay in the order in which they were. */
const by = (column: 1 | 2, criteria = CRITERIA): Criterion[] =>
  [...criteria].sort((a, b) => a[column].localeCompare(b[column], 'de'))

/**
 * Checks sorting: with the pointer, with both keys, with a held key, after a reload and with an address that
 * holds nonsense.
 *
 * @param page - A page.
 */
export async function checkSorting(page: Page): Promise<void> {
  await page.clock.install()
  await openDataTable(page)
  const [level, name, principle] = ['Stufe', 'Kriterium', 'Prinzip'].map((words) =>
    sortButton(page, words),
  )

  await name.click()
  const byName: Order = {
    rows: numbers(CRITERIA),
    heads: ['Kriterium ascending'],
    dropdown: 'kriterium-aufsteigend',
    address: 'kriterium-aufsteigend',
  }
  // As numbers: 2.4.3 stands before 2.4.11.
  expect(await order(page), 'the first click').toEqual(byName)
  await expect(status(page)).toHaveText('Sortiert nach Kriterium, aufsteigend')
  await name.click()
  expect(await order(page), 'the second click').toEqual({
    rows: numbers([...CRITERIA].reverse()),
    heads: ['Kriterium descending'],
    dropdown: 'kriterium-absteigend',
    address: 'kriterium-absteigend',
  })
  await expect(status(page)).toHaveText('Sortiert nach Kriterium, absteigend')
  await name.click()
  expect(await order(page), 'the third click').toEqual(byName)

  await principle.click()
  const byPrinciple: Order = {
    rows: numbers(by(2)),
    heads: ['Prinzip ascending'],
    dropdown: 'prinzip-aufsteigend',
    address: 'prinzip-aufsteigend',
  }
  expect(await order(page), 'another column').toEqual(byPrinciple)
  await expect(status(page)).toHaveText('Sortiert nach Prinzip, aufsteigend')
  // Long enough for a screen reader that is still speaking. The clock of the page also runs by itself.
  await page.clock.fastForward(3000)
  await expect(status(page), 'three seconds later').toHaveText('Sortiert nach Prinzip, aufsteigend')
  await page.clock.fastForward(2000)
  await expect(status(page), 'five seconds later').toHaveText('')

  await page.reload()
  await expect
    .poll(() => order(page), 'after a reload')
    .toEqual({ ...byPrinciple, rows: numbers(by(2, by(1))) })
  await expect(status(page), 'nobody has sorted yet').toHaveText('')

  await level.focus()
  await page.keyboard.press('Enter')
  expect((await order(page)).heads, 'the Enter key').toEqual(['Stufe ascending'])
  await page.keyboard.press('Space')
  expect((await order(page)).heads, 'the space bar').toEqual(['Stufe descending'])
  await expect(level, 'the focus stays').toBeFocused()

  // A held key repeats itself, and each time the rows would turn round: four presses in all, so that the rows
  // would stand as before if all of them counted.
  await page.keyboard.down('Enter')
  for (let times = 0; times < 3; times++) await page.keyboard.down('Enter')
  await page.keyboard.up('Enter')
  expect((await order(page)).heads, 'a held Enter key').toEqual(['Stufe ascending'])

  for (const search of [
    '?sortierung=farbe-aufsteigend',
    '?sortierung=stufe',
    '?sortierung=stufe-toString',
  ]) {
    await page.goto(`/page-of-a-test${search}`)
    const { rows, heads } = await order(page)
    expect({ rows, heads }, search).toEqual({
      rows: numbers(by(1)),
      heads: ['Stufe ascending'],
    })
  }
}

/** Writes a small Data Table with a column of words, one of dates and one of numbers, all of which sort. */
const plants = (rows: [name: string, date: string, height: string][]): string => {
  const heads = ['Name', 'Gepflanzt', 'Höhe'].map((words) => {
    const key = words.toLowerCase()
    return `<th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="ansicht" name="sortierung" value="${key}-aufsteigend">${words}</button></th>`
  })
  const date = (iso: string): string =>
    `<td data-value="${iso}">${iso.split('-').reverse().map(Number).join('.') || 'keine Angabe'}</td>`
  const body = rows.map(
    ([name, planted, height]) =>
      `<tr role="row"><th scope="row">${name}</th>${date(planted)}<td class="numeric">${height}</td></tr>`,
  )
  return `<div class="data-table"><form id="ansicht"></form><div class="table-scroll" role="region" tabindex="0" aria-label="Pflanzen"><table class="data-table-records" role="table"><caption class="visually-hidden">Pflanzen</caption><thead role="rowgroup"><tr role="row">${heads.join('')}</tr></thead><tbody role="rowgroup">${body.join('')}</tbody></table></div><p class="visually-hidden" role="status"></p></div>`
}

/**
 * Checks what stands before what: umlauts where the German alphabet has them, numbers by their value, dates by
 * the one that `data-value` names, and at the end in both directions an empty cell and one with „keine Angabe“,
 * whose `data-value` is empty.
 *
 * @param page - A page.
 */
export async function checkSortedValues(page: Page): Promise<void> {
  await openDataTable(page, {
    content: plants([
      ['Zeder', '2024-11-05', '9'],
      ['Ölbaum', '', '10'],
      ['Ahorn', '2023-02-28', ''],
      ['Öhrchen', '2024-02-14', '-3'],
      ['Ähre', '2024-02-05', '100'],
      ['Obst', '1998-12-01', '9'],
    ]),
  })
  const names = () => page.locator('tbody th').allTextContents()
  const sort = async (name: string) => {
    await sortButton(page, name).click()
    return names()
  }
  expect(await sort('Name')).toEqual(['Ahorn', 'Ähre', 'Obst', 'Öhrchen', 'Ölbaum', 'Zeder'])
  expect(await sort('Name')).toEqual(['Zeder', 'Ölbaum', 'Öhrchen', 'Obst', 'Ähre', 'Ahorn'])
  // Rows with the same value stay in the order in which they were.
  expect(await sort('Höhe')).toEqual(['Öhrchen', 'Zeder', 'Obst', 'Ölbaum', 'Ähre', 'Ahorn'])
  expect(await sort('Höhe')).toEqual(['Ähre', 'Ölbaum', 'Zeder', 'Obst', 'Öhrchen', 'Ahorn'])
  expect(await sort('Gepflanzt')).toEqual(['Obst', 'Ahorn', 'Ähre', 'Öhrchen', 'Zeder', 'Ölbaum'])
  expect(await sort('Gepflanzt')).toEqual(['Zeder', 'Öhrchen', 'Ähre', 'Ahorn', 'Obst', 'Ölbaum'])
}

/**
 * Checks sorting on a phone, where the heads are missing: the dropdown changes nothing by itself, its button
 * sorts, and in a wide window the column says the same.
 *
 * @param page - A page.
 */
export async function checkSortingOnPhone(page: Page): Promise<void> {
  await page.setViewportSize({ width: 390, height: 800 })
  await openDataTable(page)
  await expect(page.locator('thead'), 'the heads').toBeHidden()
  const before = await order(page)
  const dropdown = page.getByLabel('Sortieren nach')
  await dropdown.selectOption('Prinzip, absteigend')
  expect((await order(page)).rows, 'a choice alone').toBe(before.rows)
  const button = page.getByRole('button', { name: 'Sortieren', exact: true })
  await button.click()
  const expected: Order = {
    rows: numbers(by(2, by(1)).sort((a, b) => b[2].localeCompare(a[2], 'de'))),
    heads: ['Prinzip descending'],
    dropdown: 'prinzip-absteigend',
    address: 'prinzip-absteigend',
  }
  expect(await order(page)).toEqual(expected)
  await expect(status(page)).toHaveText('Sortiert nach Prinzip, absteigend')
  await page.setViewportSize({ width: 900, height: 800 })
  await expect(dropdown, 'the dropdown in a wide window').toBeHidden()
  await sortButton(page, 'Prinzip').click()
  expect((await order(page)).heads, 'the next click turns it round').toEqual(['Prinzip ascending'])
}

/**
 * What the checkbox above the table shows, what stands beside the actions, and how the first of these looks: filled
 * (`button`) as soon as it can do something.
 */
export const choice = (page: Page): Promise<string> =>
  page.evaluate(() => {
    const all = document.querySelector<HTMLInputElement>('.data-table-choose-all input')!
    const state = all.indeterminate ? 'dash' : all.checked ? 'check mark' : 'empty'
    const words = document.querySelector('.data-table-chosen')!.textContent
    return `${state}, ${words}, ${document.querySelector('.data-table-actions button')!.className}`
  })

const rowBox = (page: Page, number: string): Locator =>
  page.getByRole('checkbox', { name: new RegExp(`^${number.replaceAll('.', '\\.')} `) })

/** The first of the actions. */
export const action = (page: Page): Locator =>
  page.getByRole('button', { name: 'Prüfliste drucken' })

/**
 * Checks choosing: one row, all rows, a part of them, an action without a choice, and the Enter key on a
 * checkbox. The choice stays with its rows when somebody sorts.
 *
 * @param page - A page.
 */
export async function checkChoosing(page: Page): Promise<void> {
  await openDataTable(page)
  const all = page.getByRole('checkbox', { name: 'Alle 7 auswählen' })
  const alert = page.locator('.data-table-actions [aria-live="assertive"]')
  /** The bodies of the forms that were sent, instead of sending them. */
  const sent = () => page.evaluate(() => (window as unknown as { sent: string[] }).sent.splice(0))
  await page.evaluate(() => {
    const bodies: string[] = []
    Object.assign(window, { sent: bodies })
    document.addEventListener('submit', (event) => {
      if (event.defaultPrevented) return
      event.preventDefault()
      const data = new FormData(event.target as HTMLFormElement)
      bodies.push(data.getAll('kriterien').join(' '))
    })
  })
  expect(await choice(page), 'at first').toBe('empty, Nichts ausgewählt, button-secondary')

  await action(page).click()
  await expect(alert).toHaveText('Fehler: Wähle mindestens ein Kriterium aus.')
  await expect(alert).toBeInViewport({ ratio: 1 })
  expect(await sent(), 'without a choice').toEqual([])
  await rowBox(page, '2.4.7').check()
  await expect(alert.locator('.field-error'), 'after a choice').toBeHidden()
  expect(await choice(page), 'one row').toBe('dash, 1 Kriterium ausgewählt, button')
  await rowBox(page, '3.2.1').check()
  expect(await choice(page), 'two rows').toBe('dash, 2 Kriterien ausgewählt, button')
  // Only with JavaScript: a disabled button that sends nothing does not stop the key in every engine.
  await rowBox(page, '3.2.1').press('Enter')
  await all.press('Enter')
  expect(await sent(), 'the Enter key on a checkbox').toEqual([])
  await expect(rowBox(page, '3.2.1'), 'the Enter key on a checkbox').toBeChecked()

  await sortButton(page, 'Kriterium').click()
  expect(await choice(page), 'after sorting').toBe('dash, 2 Kriterien ausgewählt, button')
  await expect(rowBox(page, '2.4.7')).toBeChecked()
  await action(page).click()
  expect(await sent(), 'the action').toEqual(['2.4.7 3.2.1'])

  await all.click()
  expect(await choice(page), 'a click on the dash').toBe(
    'check mark, 7 Kriterien ausgewählt, button',
  )
  await all.click()
  expect(await choice(page), 'a second click').toBe('empty, Nichts ausgewählt, button-secondary')
  await all.press('Space')
  expect(await choice(page), 'the space bar').toBe('check mark, 7 Kriterien ausgewählt, button')
  await rowBox(page, '2.4.3').uncheck()
  expect(await choice(page), 'one row less').toBe('dash, 6 Kriterien ausgewählt, button')
}

/**
 * Checks that the same rows are chosen after a reload and after „Zurück“, with their number and the filled action,
 * although they stand in other places than in the HTML of the page: WebKit gives a check mark back to the place
 * where one stood. A link inside the page changes nothing about that. After filtering, which leads to another page,
 * nothing is chosen.
 *
 * @param page - A page.
 */
export async function checkKeptChoice(page: Page): Promise<void> {
  await openDataTable(page)
  await sortButton(page, 'Kriterium').click()
  for (const number of ['1.4.13', '2.4.3']) await rowBox(page, number).check()
  const read = async () => ({
    rows: await page
      .locator('.data-table-choice :checked')
      .evaluateAll((boxes) => boxes.map((box) => (box as HTMLInputElement).value)),
    choice: await choice(page),
  })
  const before = {
    rows: ['1.4.13', '2.4.3'],
    choice: 'dash, 2 Kriterien ausgewählt, button',
  }
  expect(await read()).toEqual(before)
  await page.reload()
  await expect.poll(read, 'after a reload').toEqual(before)
  await page.evaluate(() => (location.hash = 'kriterien'))
  await page.waitForURL(/#kriterien$/)
  await page.reload()
  await expect.poll(read, 'after a link inside the page and a reload').toEqual(before)
  await page.goto('/')
  await page.goBack()
  await expect.poll(read, 'after „Zurück“').toEqual(before)
  await page.getByRole('button', { name: 'Filtern' }).click()
  await page.waitForURL(/suche=Fokus/)
  await expect
    .poll(read, 'after filtering')
    .toEqual({ rows: [], choice: 'empty, Nichts ausgewählt, button-secondary' })
}

/**
 * Checks a button that takes all check marks away at once (`type="reset"`), for which browsers fire no event at the
 * checkboxes: the number, the dash and the first action follow, and nothing is chosen again after a reload.
 *
 * @param page - A page.
 */
export async function checkClearedChoice(page: Page): Promise<void> {
  await openDataTable(page)
  for (const number of ['1.4.13', '2.4.3']) await rowBox(page, number).check()
  expect(await choice(page)).toBe('dash, 2 Kriterien ausgewählt, button')
  await action(page).evaluate((first) =>
    first.insertAdjacentHTML(
      'afterend',
      '<button type="reset" class="button-secondary">Auswahl aufheben</button>',
    ),
  )
  await page.getByRole('button', { name: 'Auswahl aufheben' }).click()
  const none = 'empty, Nichts ausgewählt, button-secondary'
  await expect.poll(() => choice(page)).toBe(none)
  await page.reload()
  await expect.poll(() => choice(page), 'after a reload').toBe(none)
  await expect(page.locator('.data-table-choice :checked')).toHaveCount(0)
}

/**
 * Checks that no choice changes the size of the actions or moves one of their buttons, however wide the table is: if
 * they got higher with the first choice, a second tap on the same place would hit a button, or above the rows another
 * row.
 *
 * @param page - A page.
 * @param options - Whether the actions stand above the rows, and in which Toolbar.
 */
export async function checkRoomOfNumber(
  page: Page,
  options: Pick<TableOptions, 'hasActionsAtTop' | 'toolbar'> = {},
): Promise<void> {
  await page.setViewportSize({ width: 960, height: 900 })
  for (const styles of ['/* as usual */', TEXT_SPACING])
    for (const actions of options.toolbar ? [3, 5] : [1, 2, 3]) {
      await openDataTable(page, { content: dataTable({ actions, ...options }) })
      await page.addStyleTag({ content: styles })
      const moved = await page.evaluate(() => {
        const bar = document.querySelector('.data-table-actions')!
        const all = document.querySelector<HTMLInputElement>('.data-table-choose-all input')!
        const first = document.querySelector<HTMLInputElement>('.data-table-choice input')!
        const read = () => {
          const from = bar.getBoundingClientRect().top
          const boxes = [bar, ...bar.querySelectorAll('button')].map((part) => {
            const { left, top, width, height } = part.getBoundingClientRect()
            return [left, top - from, width, height].map(Math.round).join(' ')
          })
          return boxes.join(', ')
        }
        const widths: number[] = []
        // Safari takes 100 changes of the history in ten seconds at most, and nobody ticks that fast.
        history.replaceState = () => {}
        for (let width = 320; width <= 900; width += 10) {
          document.querySelector('main')!.style.inlineSize = `${width}px`
          const before = read()
          // One row, then all of them, then none.
          for (const box of [first, all, all]) {
            box.click()
            if (read() !== before && widths.at(-1) !== width) widths.push(width)
          }
        }
        return widths
      })
      const where = `${actions} actions${styles === TEXT_SPACING ? ', text spacing' : ''}`
      expect(moved, `${where}: widths at which a choice changes them`).toEqual([])
    }
}

/** How far the heads stand from the upper edge of the window, and the bar with the actions from the lower one. */
const edges = (page: Page): Promise<{ heads: number; bar: number }> =>
  page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
    // Without the zero, a hair less than nothing would come back as -0, which is not 0 for a test.
    return {
      heads: Math.round(box('thead').top) + 0,
      bar: Math.round(innerHeight - box('.data-table-actions').bottom) + 0,
    }
  })

/** Scrolls until a row in the middle of a long table stands in the middle of the window. */
export const scrollToMiddle = (page: Page): Promise<void> =>
  page
    .locator('tbody tr')
    .nth(20)
    .evaluate((middle) => {
      scrollBy({ top: middle.getBoundingClientRect().top - innerHeight / 2, behavior: 'instant' })
      return new Promise<void>((done) => requestAnimationFrame(() => setTimeout(done, 50)))
    })

/**
 * How many px what has the focus is away from what could cover it: the edges of the window, a bar of the page, the
 * heads and the actions, below the rows or above them. The focus ring needs 6 of them.
 */
export const roomAroundFocus = (page: Page): Promise<number> =>
  page.evaluate(
    () =>
      new Promise((done) =>
        // WebKit scrolls a frame later than the key.
        setTimeout(() => {
          const focus = document.activeElement!
          const box = (selector: string) =>
            document.querySelector(selector)?.getBoundingClientRect()
          const isInRow = !!focus.closest('tbody')
          const isAction = !!focus.closest('.data-table-actions')
          const bar = box('.data-table-actions')!
          const isAtTop = !!document.querySelector('.data-table-actions-at-top')
          const isBelowBar = isAtTop && !isAction && !!focus.closest('[method="post"]')
          const upper = Math.max(
            box('header')?.bottom ?? 0,
            isBelowBar ? bar.bottom : 0,
            isInRow && box('thead')!.height ? box('thead')!.bottom : 0,
          )
          const lower = isAction || isAtTop ? innerHeight : bar.top
          const { top, bottom } = focus.getBoundingClientRect()
          done(Math.min(top - upper, innerHeight - bottom, lower - bottom))
        }, 60),
      ),
  )

/** A window with a long table, and what stays in view there. */
interface LongTable extends Pick<TableOptions, 'actions' | 'columns' | 'toolbar'> {
  /** What is special about it. */
  name: string
  width: number
  height: number
  /** Whether a bar of the page, 72 px high, sticks to the upper edge of the window. */
  hasOwnBar?: boolean
  /** The distance of the heads from the upper edge, or none where they do not stay. On a phone they are missing. */
  heads?: number
  /** Whether the actions stay at the lower edge. */
  staysBar: boolean
}

/** Windows of common devices, each at the edge of a rule. */
export const LONG_TABLES: LongTable[] = [
  { name: 'one action', width: 900, height: 700, heads: 6, staysBar: true },
  // In two lines the actions take less than a quarter of the window.
  { name: 'five actions', width: 900, height: 700, actions: 5, heads: 6, staysBar: true },
  {
    name: 'heads of several lines',
    width: 860,
    height: 900,
    columns: ['Gilt seit', 'Zuletzt von uns geprüft', 'Kontrast zu Weiß'],
    heads: 6,
    staysBar: true,
  },
  {
    name: 'a page with a bar of its own',
    width: 900,
    height: 700,
    hasOwnBar: true,
    heads: 78,
    staysBar: true,
  },
  // Without the bar of the page the same actions stay.
  {
    name: 'five actions and a bar of the page',
    width: 900,
    height: 700,
    actions: 5,
    hasOwnBar: true,
    heads: 78,
    staysBar: false,
  },
  { name: 'a low window', width: 900, height: 620, staysBar: false },
  // The window of an iPhone 14, whose browser shows its bars: two buttons and the number just fit into a quarter.
  { name: 'two actions on a phone', width: 390, height: 664, actions: 2, staysBar: true },
  { name: 'three actions on a phone', width: 390, height: 844, actions: 3, staysBar: false },
  {
    name: 'three actions in a Toolbar',
    width: 900,
    height: 700,
    actions: 3,
    toolbar: 'separate',
    heads: 6,
    staysBar: true,
  },
  {
    name: 'blocks and a bar of the page',
    width: 900,
    height: 700,
    actions: 3,
    toolbar: 'in-blocks',
    hasOwnBar: true,
    heads: 78,
    staysBar: false,
  },
  {
    name: 'one frame on a phone',
    width: 390,
    height: 844,
    actions: 2,
    toolbar: 'in-frame',
    staysBar: true,
  },
]

/**
 * Checks that heads and actions hide the rows behind them: what people see there is the same with these rows and
 * without them, also at both sides, where the surface of a chosen row reaches beyond the words.
 *
 * @param page - A page.
 * @param table - The Data Table, or its picture.
 * @param where - What to say when something shines through.
 */
export async function checkHiddenRows(page: Page, table: Locator, where: string): Promise<void> {
  const strips = await table.evaluate((element) => {
    const box = (selector: string) => element.querySelector(selector)!.getBoundingClientRect()
    const [region, heads, bar] = ['.table-scroll', 'thead', '.data-table-actions'].map(box)
    const isBehind = ({ top, bottom }: DOMRect) =>
      [...element.querySelectorAll('tbody tr')].some((row) => {
        const { top: start, bottom: end } = row.getBoundingClientRect()
        return start < bottom - 8 && end > top + 8
      })
    // The surface of a chosen row is 8 px wider than its line on both sides. Beside the line below the heads, 2 px
    // strong, it begins already.
    const x = box('tbody').left - 8
    const width = box('tbody').width + 16
    const start = Math.max(0, region.top)
    return {
      areBehind: [heads, bar].map(isBehind),
      heads: { x, y: start, width, height: Math.floor(heads.bottom - 2) - start },
      actions: { x, y: bar.top, width, height: Math.min(innerHeight, bar.bottom) - bar.top },
    }
  })
  expect(strips.areBehind, `${where}: rows behind heads and actions`).toEqual([true, true])
  // The first button may still be changing its color after a choice.
  const strip = async (clip: typeof strips.heads) =>
    (await page.screenshot({ clip, animations: 'disabled' })).toString('base64')
  const shown = async () => ({
    heads: await strip(strips.heads),
    actions: await strip(strips.actions),
  })
  const before = await shown()
  const rows = table.locator('tbody')
  await rows.evaluate((body) => (body.style.visibility = 'hidden'))
  const after = await shown()
  await rows.evaluate((body) => (body.style.visibility = ''))
  expect(before.heads === after.heads, `${where}: the heads hide what is behind them`).toBe(true)
  expect(before.actions === after.actions, `${where}: so do the actions`).toBe(true)
}

/**
 * Checks that no chosen row shines through heads and actions while a long table scrolls.
 *
 * @param page - A page.
 */
export async function checkSurfaceOfEdges(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 700 })
  await openDataTable(page, { content: longTable() })
  await page.locator('.data-table-choose-all input').check()
  await scrollToMiddle(page)
  // One place where the rows end at another height than at the next one.
  for (const further of [0, 20, 40]) {
    await page.evaluate((distance) => scrollBy(0, distance), further)
    await checkHiddenRows(page, page.locator('.data-table'), `${further} px further down`)
  }
}

/** What the script keeps free at the upper and at the lower edge of the window, and nothing where nothing covers it. */
export const keptFree = (page: Page): Promise<string[]> =>
  page.evaluate(() => {
    const { scrollPaddingBlockStart, scrollPaddingBlockEnd } = document.documentElement.style
    return [scrollPaddingBlockStart, scrollPaddingBlockEnd]
  })

/**
 * Checks what stays in view while a long table scrolls: the heads at the upper edge of the window and the actions at
 * the lower one, or neither. Whatever gets the focus stands between both, in either direction, and a button that stays
 * in view itself, also one in a bar of the page, moves nothing with its focus. An action without a choice says so in
 * the window, and its message, which makes the bar higher, does not loosen it. In a low window the page keeps nothing
 * free any more.
 *
 * @param page - A page.
 * @param table - One of `LONG_TABLES`.
 */
export async function checkTableInView(page: Page, table: LongTable): Promise<void> {
  const { width, height, actions, columns, toolbar, hasOwnBar, heads, staysBar } = table
  await page.setViewportSize({ width, height })
  await openDataTable(page, { content: longTable({ actions, columns, toolbar }), hasOwnBar })
  await expect(page.locator('.table-scroll')).toHaveAttribute('data-fits')
  /** Whether heads and bar stand where they should; without them, both have left the window. */
  const checkEdges = async (when: string) => {
    const { heads: top, bar } = await edges(page)
    if (width > 500 && heads !== undefined) expect(top, `the heads ${when}`).toBe(heads)
    else if (width > 500) expect(top, `the heads ${when}`).toBeLessThan(-300)
    if (staysBar) expect(bar, `the actions ${when}`).toBe(0)
    else expect(bar, `the actions ${when}`).toBeLessThan(-300)
  }

  await scrollToMiddle(page)
  await checkEdges('before a choice')
  const kept = await keptFree(page)
  expect(kept.map(Boolean), `room at the edges: ${kept}`).toEqual([heads !== undefined, staysBar])
  const stuck = [
    ...(hasOwnBar ? ['header a'] : []),
    ...(heads === undefined ? [] : ['thead button']),
    ...(staysBar ? ['.data-table-actions button'] : []),
  ]
  const controls = stuck.length ? await page.locator(stuck.join(', ')).all() : []
  for (const control of controls) {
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
  await checkEdges('after a choice')
  await boxes.nth(18).focus()
  const step = async (key: string, name: string) => {
    await page.keyboard.press(key)
    // Browsers round the place to which they scroll.
    expect(await roomAroundFocus(page), name).toBeGreaterThan(5)
  }
  for (let count = 0; count < 10; count++) await step(tabKey(page), `step ${count} down`)
  for (let count = 0; count < 10; count++) await step(`Shift+${tabKey(page)}`, `step ${count} up`)
  await expect(boxes.nth(18), 'the focus is back').toBeFocused()
  // And from the count above the table through all that stands before the first row.
  await page.locator('.data-table-count a').focus()
  while (!(await boxes.first().evaluate((box) => box === document.activeElement)))
    await step(tabKey(page), 'a step to the first row')

  await boxes.nth(18).uncheck()
  await action(page).focus()
  await page.keyboard.press('Enter')
  const message = page.locator('.data-table-actions .field-error')
  await expect(message).toBeInViewport({ ratio: 0.98 })
  await scrollToMiddle(page)
  await checkEdges('with a message')

  await page.setViewportSize({ width, height: 420 })
  await expect.poll(() => keptFree(page), 'in a low window').toEqual(['', ''])
}

/** Where the page stands as soon as it scrolls no more, and how much room heads and actions leave to the rows. */
export const standing = (page: Page): Promise<{ y: number; room: number }> =>
  page.evaluate(async () => {
    for (let [last, times] = [-1, 0]; times < 8; last = scrollY) {
      await new Promise(requestAnimationFrame)
      times = scrollY === last ? times + 1 : 0
    }
    const heads = document.querySelector('thead')!.getBoundingClientRect()
    const bar = document.querySelector('.data-table-actions')!.getBoundingClientRect()
    const isAtTop = !!document.querySelector('.data-table-actions-at-top')
    const upper = heads.height ? heads.bottom : isAtTop ? bar.bottom : 0
    return { y: scrollY, room: (isAtTop ? innerHeight : bar.top) - upper }
  })

/**
 * Checks paging through a long table with the keyboard: a page is no longer than the room between heads and actions,
 * so that nobody misses a row. Safari's engine takes a part of the whole window, whatever a page keeps free.
 *
 * @param page - A page of Chromium or Firefox.
 */
export async function checkPaging(page: Page): Promise<void> {
  for (const { name, width, height, actions, columns, hasOwnBar } of LONG_TABLES.filter(
    ({ staysBar }) => staysBar,
  )) {
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: longTable({ actions, columns }), hasOwnBar })
    await page
      .locator('tbody tr')
      .nth(10)
      .evaluate((row) => scrollBy(0, row.getBoundingClientRect().top - 200))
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
 * Checks names of records that are links: one that heads or actions partly cover as it gets the focus comes out from
 * behind them as a whole. Firefox leaves a link where it is while it sees a part of it; here no engine scrolls by
 * itself.
 *
 * @param page - A page.
 */
export async function checkCoveredNames(page: Page): Promise<void> {
  const rows = MANY.map((criterion) =>
    row(criterion).replace(
      /role="rowheader">(.*?)<\/th>/,
      'role="rowheader" class="record-link"><a href="#kriterien">$1</a></th>',
    ),
  )
  for (const [width, height, hasOwnBar] of [
    [900, 700, false],
    [900, 700, true],
    [390, 664, false],
  ] as const) {
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: dataTable({ rows: rows.join('') }), hasOwnBar })
    await scrollToMiddle(page)
    for (const edge of ['heads', 'actions'])
      for (const share of [0.25, 0.75]) {
        const link = page.locator('tbody a').nth(20)
        const covered = await link.evaluate(
          (element, { edge, share }) => {
            const box = (selector: string) =>
              document.querySelector(selector)!.getBoundingClientRect()
            const { top, bottom, height } = element.getBoundingClientRect()
            const upper = box('thead').height ? box('thead').bottom : 0
            const beyond =
              edge === 'heads'
                ? top + share * height - upper
                : bottom - share * height - box('.data-table-actions').top
            scrollBy({ top: beyond, behavior: 'instant' })
            const before = document.activeElement as HTMLElement
            before.blur()
            element.focus({ preventScroll: true, focusVisible: true } as FocusOptions)
            return height > 20
          },
          { edge, share },
        )
        const where = `${width} px${hasOwnBar ? ' with a bar of the page' : ''}, ${share} behind the ${edge}`
        expect(covered, where).toBe(true)
        await expect(link, where).toBeFocused()
        await expect.poll(() => roomAroundFocus(page), where).toBeGreaterThan(5)
      }
  }
}

/**
 * Checks what has the focus when a page loads after rows were deleted or brought back, wherever it stands: the notice
 * comes out from behind the actions as a whole, with its button, and so does the checkbox of a row. Browsers scroll
 * before the actions stand at the edge of the window, or a moment after that.
 *
 * @param page - A page.
 */
export async function checkFocusAfterDeleting(page: Page): Promise<void> {
  const rows = MANY.map(row)
  for (const [width, height, place] of [
    [1100, 800, 8],
    // Here the browser is content with the title of the notice and leaves its button behind the actions.
    [800, 700, 5],
    [390, 664, 1],
  ] as const) {
    await page.setViewportSize({ width, height })
    const back = rows[place].replace('<input ', '<input autofocus ')
    for (const above of [0, 90, 180, 270])
      for (const [what, entry] of [
        ['the notice', DELETED],
        ['a row that is back', back],
      ]) {
        const where = `${what}, ${width} × ${height} px, ${above} px further down`
        const all = [...rows.slice(0, place), entry, ...rows.slice(place + 1)]
        await openDataTable(page, { content: dataTable({ rows: all.join('') }), above })
        await expect(page.locator('tbody :focus'), where).toHaveCount(1)
        const room = () =>
          page.evaluate(() => {
            const focus = document.activeElement!
            const { top, bottom } = (focus.closest('.notice') ?? focus).getBoundingClientRect()
            const heads = document.querySelector('thead')!.getBoundingClientRect()
            const bar = document.querySelector('.data-table-actions')!.getBoundingClientRect()
            return Math.min(top - (heads.height ? heads.bottom : 0), bar.top - bottom)
          })
        await expect.poll(room, where).toBeGreaterThan(-1)
        await page.waitForTimeout(100)
        expect(await room(), `${where}, a moment later`).toBeGreaterThan(-1)
      }
  }
}

/**
 * Checks what has the focus where the browser scrolls to it late: Safari does so on a busy device, up to a second after
 * the script has looked, and then only as far as the title of the notice. Whoever scrolls away after that stays there,
 * also when the table changes its size.
 *
 * @param page - A page.
 */
export async function checkLateScroll(page: Page): Promise<void> {
  const rows = MANY.map(row)
  const notice = DELETED.replace(' autofocus', '')
  const content = dataTable({ rows: [...rows.slice(0, 5), notice, ...rows.slice(6)].join('') })
  await page.setViewportSize({ width: 800, height: 700 })
  await openDataTable(page, { content, above: 900 })
  /** Where the notice begins, the room between it and the actions, and how far the page is scrolled, all in px. */
  const places = () =>
    page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      const { top, bottom } = box('tbody .notice')
      return { top, room: box('.data-table-actions').top - bottom, scrolled: scrollY }
    })
  await page
    .locator('tbody .notice-title')
    .evaluate((title: HTMLElement) =>
      title.focus({ preventScroll: true, focusVisible: true } as FocusOptions),
    )
  await page.waitForTimeout(200)
  expect((await places()).scrolled, 'the browser has not scrolled yet').toBe(0)
  const covered = await page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
    const moveTitleTo = (y: number) =>
      scrollBy({ top: box('.notice-title').bottom - y, behavior: 'instant' })
    // Only once the table is in the window do its actions stand at the edge.
    moveTitleTo(innerHeight - 100)
    moveTitleTo(box('.data-table-actions').top - 4)
    return box('tbody .notice').bottom - box('.data-table-actions').top
  })
  expect(covered, 'px of the notice behind the actions').toBeGreaterThan(20)
  await expect
    .poll(async () => (await places()).room, 'px between the notice and the actions')
    .toBeGreaterThan(-1)

  // From now on the page belongs to its reader.
  const { scrolled } = await places()
  const scrollTo = async (by: number, what: string) => {
    const top = scrolled + by
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), top)
    await page.waitForTimeout(200)
    expect(Math.abs((await places()).scrolled - top), what).toBeLessThan(1)
  }
  await scrollTo(-60, 'px that a notice half behind the actions has moved')
  await scrollTo(-300, 'px that a notice below the window has moved')
  await page.setViewportSize({ width: 760, height: 700 })
  await page.waitForTimeout(200)
  expect((await places()).top, 'the notice, still below the window').toBeGreaterThan(700)
  await scrollTo(-500, 'px that a notice further down has moved')
}

/**
 * Checks what people see of a long table that begins further down while they scroll to it: the actions come into view
 * once the first row is whole, and never lie above it, the heads or „Alle … auswählen“. Otherwise the table would look
 * empty until people have scrolled further.
 *
 * @param page - A page.
 */
export async function checkFirstRow(page: Page): Promise<void> {
  for (const { name, width, height, actions, columns, hasOwnBar, staysBar } of LONG_TABLES) {
    const where = `${name}, ${width} × ${height} px`
    await page.setViewportSize({ width, height })
    const content = longTable({ actions, columns })
    await openDataTable(page, { content, hasOwnBar, above: height })
    const { covered, sticks } = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      let [covered, sticks] = [-Infinity, false]
      for (let y = 0; box('tbody tr').bottom > 0; y += 8) {
        scrollTo({ top: y, behavior: 'instant' })
        const bar = box('.data-table-actions')
        // What has left the window at its upper edge cannot be covered any more.
        if (bar.top >= innerHeight || box('tbody tr').bottom <= 0) continue
        covered = Math.max(covered, box('tbody tr').bottom - bar.top)
        sticks ||= Math.abs(innerHeight - bar.bottom) < 1
      }
      return { covered, sticks }
    })
    expect(sticks, `${where}: the actions at the lower edge of the window`).toBe(staysBar)
    expect(covered, `${where}: px of the first row below the actions`).toBeLessThanOrEqual(0.5)
  }
}

/**
 * Checks the message that an action shows when nothing is chosen: above the buttons, as above a field, and in the
 * window together with the button that somebody has pressed, also where that button stands at the upper edge of the
 * window. While the actions stand at the lower edge, it stays under the pointer. Once a row is chosen, nobody sees the
 * message any more, and its room goes as soon as somebody scrolls (data-table-still.ts).
 *
 * @param page - A page.
 */
export async function checkMessageOfActions(page: Page): Promise<void> {
  for (const [width, height, actions, sticks, edge] of [
    [900, 700, 1, true],
    [900, 700, 5, true],
    [390, 664, 2, true],
    [390, 844, 3, false],
    // A phone held sideways, and a laptop at a zoom of 200 %.
    [844, 390, 1, false],
    [640, 400, 5, false],
    [844, 390, 1, false, 'upper'],
    [390, 844, 3, false, 'upper'],
    // The message pushes the button down.
    [844, 390, 1, false, 'lower'],
    [390, 844, 3, false, 'lower'],
  ] as const) {
    const where = `${width} × ${height} px, number of actions: ${actions}${edge ? `, at the ${edge} edge` : ''}`
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: longTable({ actions }), below: height })
    await scrollToMiddle(page)
    const buttons = page.locator('.data-table-actions button')
    // The last one, which a message below the buttons would cover first.
    const pressed = buttons.last()
    const bars = async () => (await edges(page)).bar
    expect((await bars()) === 0, `${where}: the actions in view`).toBe(sticks)
    if (!sticks) await pressed.focus()
    if (edge)
      await pressed.evaluate((button, isLower) => {
        const { top, bottom } = button.getBoundingClientRect()
        scrollBy(0, isLower ? bottom + 2 - innerHeight : top - 2)
      }, edge === 'lower')
    const top = () => pressed.evaluate((button) => Math.round(button.getBoundingClientRect().top))
    const before = await top()
    await pressed.click()
    const message = page.locator('.data-table-actions .field-error')
    await expect(message, where).toHaveText('Fehler: Wähle mindestens ein Kriterium aus.')
    await expect(message, `${where}: the message`).toBeInViewport({ ratio: 0.98 })
    await expect(pressed, `${where}: the button`).toBeInViewport({ ratio: 0.98 })
    const read = await message.evaluate((element) => {
      const { bottom, left, top } = element.getBoundingClientRect()
      const first = document.querySelector('.data-table-actions button')!.getBoundingClientRect()
      const found = document.elementFromPoint(left + 8, (top + bottom) / 2)
      return { isAbove: bottom <= first.top, isSeen: element.contains(found) }
    })
    expect(read, where).toEqual({ isAbove: true, isSeen: true })
    if (sticks) {
      expect(Math.abs((await top()) - before), `${where}: the button moves`).toBeLessThanOrEqual(1)
      expect(await bars(), `${where}: the bar`).toBe(0)
    }
    await page.locator('.data-table-choice input').nth(20).check()
    await expect(message, `${where}: after a choice`).toBeHidden()
    if (!sticks) continue
    await page.evaluate(() => scrollBy(0, 20))
    await expect(message, `${where}: after scrolling`).toHaveCount(0)
    expect(Math.abs((await top()) - before), `${where}: back again`).toBeLessThanOrEqual(1)
  }
}

/**
 * Checks that the page goes back to the beginning of the table when somebody sorts further down: the first row and
 * the heads are in view, below a bar of the page too. The same holds where only the first row lies behind the heads.
 *
 * @param page - A page.
 */
export async function checkPlaceAfterSorting(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 700 })
  for (const hasOwnBar of [false, true]) {
    const place = hasOwnBar ? 78 : 6
    await openDataTable(page, { content: longTable(), hasOwnBar })
    const tableTop = () =>
      page.locator('table').evaluate((table) => table.getBoundingClientRect().top)
    for (const from of ['the middle', 'the first row behind the heads']) {
      const where = `${from}${hasOwnBar ? ', with a bar of the page' : ''}`
      await scrollToMiddle(page)
      if (from !== 'the middle')
        // The table still begins in the window below a bar of the page.
        await page.evaluate((beyond) => scrollBy(0, beyond), (await tableTop()) - (place - 30))
      // By its place, because Playwright may scroll before it clicks an element.
      const head = sortButton(page, 'Prinzip')
      const { x, y, width, height } = (await head.boundingBox())!
      await page.mouse.click(x + width / 2, y + height / 2)
      // Browsers round the place to which they scroll, so half a pixel may be missing.
      await expect.poll(tableTop, where).toBeGreaterThan(place - 1)
      const { heads } = await edges(page)
      expect(Math.abs(heads - place), `${where}: the heads`).toBeLessThanOrEqual(1)
      const [first] = await page
        .locator('tbody tr')
        .evaluateAll((rows) => rows.map((row) => row.getBoundingClientRect().top))
      const below = await page
        .locator('thead')
        .evaluate((element) => element.getBoundingClientRect().bottom)
      expect(first, `${where}: the first row below the heads`).toBeGreaterThan(below - 1)
      await expect(head, `${where}: the head that somebody has clicked`).toBeInViewport({
        ratio: 0.98,
      })
    }
  }
}

/**
 * The colors in the middle of both lines of the focus ring along the lower side of what has the focus, from the start
 * to the end, each once.
 */
export async function ringBelowFocus(page: Page): Promise<string[]> {
  const { left, right, bottom } = await page.evaluate(() =>
    document.activeElement!.getBoundingClientRect().toJSON(),
  )
  const points = [1.5, 4.5].flatMap((distance) =>
    [left + 8, (left + right) / 2, right - 8].map((x) => ({ x, y: bottom + distance })),
  )
  return [...new Set(await shownAt(page, points))]
}

/**
 * Checks the link to the actions behind „Alle … auswählen“: out of sight until the Tab key reaches it, then whole in
 * the window with its focus ring, and free of heads and actions; it gives the first action the focus. Where the
 * actions stay in view, the page stays where it is, or moves by the part of them that the first row has kept out of
 * the window until then. „Alle … auswählen“ is a target of 44 px down to its lower edge, although the heads follow.
 *
 * @param page - A page.
 */
export async function checkLinkToActions(page: Page): Promise<void> {
  const link = page.getByRole('link', { name: 'Zu den Aktionen' })
  const windows = [
    { width: 1000, height: 800, actions: 1, staysBar: true },
    { width: 390, height: 844, actions: 1, staysBar: true },
    { width: 390, height: 600, actions: 1, staysBar: false },
    { width: 700, height: 664, actions: 5, staysBar: false },
  ]
  for (const { width, height, actions, staysBar, isInMiddle } of windows.flatMap((size) => [
    { ...size, isInMiddle: true },
    // As a page has just loaded: there one engine leaves a part of the button out of the window.
    { ...size, isInMiddle: false },
  ])) {
    const where = `${width} × ${height}, number of actions: ${actions}, from the ${isInMiddle ? 'middle' : 'top'}`
    await page.setViewportSize({ width, height })
    await openDataTable(page, { content: longTable({ actions }) })
    const box = () =>
      link.evaluate((node) => {
        const { width, height } = node.getBoundingClientRect()
        return [width, height]
      })
    expect(await box(), `${where}: before`).toEqual([1, 1])
    const all = await page.locator('.data-table-choose-all label').evaluate((label) => {
      label.scrollIntoView({ block: 'center' })
      const { left, top, bottom } = label.getBoundingClientRect()
      const isHit = (y: number) => label.contains(document.elementFromPoint(left + 60, y))
      return { height: bottom - top, isWhole: isHit(top + 1) && isHit(bottom - 1) }
    })
    expect(all.isWhole, `${where}: the target before the link`).toBe(true)
    expect(all.height, `${where}: the target before the link`).toBeGreaterThanOrEqual(43.9)
    if (!isInMiddle) await page.evaluate(() => scrollTo(0, 0))
    await page.locator('.data-table-choose-all input').focus()
    await page.keyboard.press(tabKey(page))
    await expect(link, where).toBeFocused()
    await expect(link, where).toBeInViewport({ ratio: 1 })
    expect((await box())[1], `${where}: its height`).toBeGreaterThanOrEqual(43.9)
    expect(await roomAroundFocus(page), where).toBeGreaterThan(5)
    // Blau-Schwarz inside and Gelb around it, as on every element (D-021).
    expect(await ringBelowFocus(page), `${where}: its focus ring`).toEqual([
      'rgb(24, 25, 27)',
      'rgb(252, 234, 16)',
    ])
    const place = () => page.evaluate(() => Math.round(scrollY))
    const before = await place()
    await page.keyboard.press('Enter')
    await expect(action(page), where).toBeFocused()
    await expect(action(page), where).toBeInViewport({ ratio: 1 })
    expect(await roomAroundFocus(page), `${where}: the action`).toBeGreaterThan(5)
    const moved = (await place()) - before
    if (staysBar) expect(Math.abs(moved), `${where}: the page`).toBeLessThan(72)
    else expect(moved, `${where}: the page`).toBeGreaterThan(300)
  }
}

/**
 * Checks that the actions stand right below their table in every picture of the page, and in that of the variant above
 * it, as far from the table as „Alle … auswählen“ is high: nothing sticks there, however high the window is. Only the
 * picture of a table that scrolls shows them over its rows.
 *
 * @param page - A page.
 */
export async function checkActionsInPictures(page: Page): Promise<void> {
  for (const height of [600, 900, 2400]) {
    await page.setViewportSize({ width: 1280, height })
    await page.goto(`/${PAGE}`)
    const read = await page
      .locator('main .example-stage[inert] .data-table:not(.demo-scrolled > *) .data-table-actions')
      .evaluateAll((bars) =>
        bars.map((bar) => {
          const { top, bottom } = bar.getBoundingClientRect()
          const table = bar.closest('form')!.querySelector('table')!.getBoundingClientRect()
          return bar.closest('.data-table-actions-at-top')
            ? { above: table.top - bottom }
            : { below: top - table.bottom }
        }),
      )
    const [below, above] = (['below', 'above'] as const).map((place) =>
      read.flatMap((picture) => picture[place as keyof typeof picture] ?? []),
    )
    expect(below, `pictures with actions at ${height} px`).toHaveLength(4)
    // The line that closes the table lies over that of its last row.
    for (const distance of below)
      expect(Math.abs(distance + 1), `${below} at ${height} px`).toBeLessThanOrEqual(1)
    // The variant, and the one whose actions stand in a Toolbar
    expect(above, `the pictures with actions above the rows at ${height} px`).toEqual([
      expect.closeTo(48, 0),
      expect.closeTo(48, 0),
    ])
  }
}

/**
 * Checks a table that is wider than its region: it scrolls to the side, as every table does, and the heads do not
 * stay in view, because a box that scrolls holds what sticks. Once the window has room for it, they do.
 *
 * @param page - A page.
 */
export async function checkWideTable(page: Page): Promise<void> {
  await page.setViewportSize({ width: 800, height: 700 })
  const wide = MANY.map(([name, level, principle]): Criterion => [
    name,
    level,
    `<span style="white-space: nowrap">${principle} und sonst noch so einiges, was in keine schmale Spalte passt</span>`,
  ])
  await openDataTable(page, {
    content: dataTable({ rows: wide.map(row).join(''), columns: ['Geprüft'] }),
  })
  const region = page.locator('.table-scroll')
  const read = () =>
    region.evaluate((element) => {
      const head = element.querySelector('thead')!.getBoundingClientRect()
      return {
        scrolls: element.scrollWidth > element.clientWidth,
        overflow: getComputedStyle(element).overflowX,
        fits: element.hasAttribute('data-fits'),
        role: element.getAttribute('role'),
        isInView: head.top > -5,
        // Nothing is wider than the window.
        page: document.documentElement.scrollWidth <= innerWidth,
      }
    })
  await scrollToMiddle(page)
  expect(await read(), 'a table that scrolls to the side').toEqual({
    scrolls: true,
    overflow: 'auto',
    fits: false,
    role: 'region',
    isInView: false,
    page: true,
  })
  await page.setViewportSize({ width: 1500, height: 700 })
  await expect(region).toHaveAttribute('data-fits')
  await scrollToMiddle(page)
  expect(await read(), 'the same table in a wide window').toMatchObject({
    scrolls: false,
    overflow: 'visible',
    role: null,
    isInView: true,
    page: true,
  })
}

/**
 * Checks a notice in the place of deleted rows, as the server sends it: its title has the focus, the count and the
 * checkbox above the table leave it out, and once somebody sorts, it stands above all rows.
 *
 * @param page - A page.
 */
export async function checkDeletedRows(page: Page): Promise<void> {
  const rows = CRITERIA.map(row)
  await openDataTable(page, {
    content: dataTable({ rows: [...rows.slice(0, 2), DELETED, ...rows.slice(4)].join('') }),
  })
  const title = page.locator('.notice-title')
  await expect(title).toBeFocused()
  await expect(title).toBeInViewport({ ratio: 1 })
  const place = () =>
    page
      .locator('tbody tr:has(.notice)')
      .evaluate((node) => (node as HTMLTableRowElement).sectionRowIndex)
  expect(await place(), 'in the place of the first one').toBe(2)
  await page.locator('.data-table-choose-all input').check()
  expect(await choice(page)).toBe('check mark, 5 Kriterien ausgewählt, button')
  await sortButton(page, 'Kriterium').click()
  await sortButton(page, 'Kriterium').click()
  expect(await place(), 'after sorting').toBe(0)
  expect((await order(page)).rows).toBe('3.2.1 2.4.13 2.4.12 2.4.3 1.4.13')
}

/**
 * Checks the HTML that the page prints, with its scripts: somebody copies it with the line breaks inside its words.
 * A second row stands where it says that more follow.
 *
 * @param page - A page in a window in which the rows do not stack.
 */
export async function checkPrintedTable(page: Page): Promise<void> {
  const [first] = PRINTED.match(/<tr role="row">\s*<td[\s\S]*?<\/tr>/)!
  const second = first
    .replaceAll('2.4.7 Fokus sichtbar', '2.4.13 Fokus-Aussehen')
    .replace('value="2.4.7"', 'value="2.4.13"')
    .replace('>AA<', '>AAA<')
  await openDataTable(page, { content: PRINTED.replace('<!-- weitere Zeilen -->', second) })
  const boxes = page.locator('.data-table-choice input')
  const values = () => boxes.evaluateAll((all) => all.map((box) => (box as HTMLInputElement).value))
  const chosen = page.locator('.data-table-chosen')
  expect(await values()).toEqual(['2.4.7', '2.4.13'])
  await expect(chosen).toHaveText('Nichts ausgewählt')

  // The value of the button says what a click does next.
  await sortButton(page, 'Stufe').click()
  expect(await values(), 'the higher level first').toEqual(['2.4.13', '2.4.7'])
  // Letter by letter: line breaks of the HTML would be pauses in what screen readers say.
  await expect.poll(() => status(page).textContent()).toBe('Sortiert nach Stufe, absteigend')

  await page.getByRole('checkbox', { name: '2.4.13 Fokus-Aussehen', exact: true }).check()
  await expect(chosen).toHaveText('1 Kriterium ausgewählt')
  const all = page.getByRole('checkbox', { name: 'Alle 7 auswählen', exact: true })
  await expect(all).toBeChecked({ indeterminate: true })
  await all.click()
  await expect(chosen).toHaveText('2 Kriterien ausgewählt')
  await expect(action(page), 'the action is filled').toHaveClass('button')
  await all.click()
  await action(page).click()
  await expect(page.locator('.data-table-actions [aria-live="assertive"]')).toHaveText(
    'Fehler: Wähle mindestens ein Kriterium aus.',
  )

  // Without a script the link behind „Alle 7 auswählen“ leads to an area that can take the focus.
  const id = await page.getByRole('link', { name: 'Zu den Aktionen' }).getAttribute('href')
  const area = page.locator(id!)
  await area.focus()
  await expect(area).toBeFocused()
}

/**
 * Checks a Data Table without JavaScript: a click on the name of a column, or in the window of a phone the button
 * beside the dropdown, sends the order together with the filters, what only a script could answer is missing, and
 * the actions stand at the end of the table alone. The link to them works too.
 *
 * @param page - A page whose browser runs no scripts, as wide as it stays: Firefox changes the size of a window
 *   with a script.
 */
export async function checkTableWithoutScript(page: Page): Promise<void> {
  await openDataTable(page, { content: longTable() })
  for (const part of ['.data-table-choose-all label', '.data-table-chosen'])
    await expect(page.locator(part), part).toBeHidden()
  await expect(page.locator('.data-table-choice input').first()).toBeVisible()
  await expect(action(page)).toBeVisible()
  await expect(action(page), 'below a long table').not.toBeInViewport()
  await page.getByRole('link', { name: 'Zu den Aktionen' }).focus()
  await page.keyboard.press('Enter')
  await expect(action(page), 'after the link').toBeInViewport()
  await page.keyboard.press(tabKey(page))
  await expect(action(page), 'the next stop').toBeFocused()

  const search = () => new URL(page.url()).searchParams
  await page.getByLabel('Name oder Nummer').fill('Fokus sichtbar')
  if (page.viewportSize()!.width > 500) {
    await sortButton(page, 'Prinzip').click()
    await expect.poll(() => search().getAll('sortierung').at(-1)).toBe('prinzip-aufsteigend')
  } else {
    await page.getByLabel('Sortieren nach').selectOption('Kriterium, absteigend')
    await page.getByRole('button', { name: 'Sortieren', exact: true }).click()
    await expect.poll(() => search().getAll('sortierung')).toEqual(['kriterium-absteigend'])
  }
  expect(search().get('suche')).toBe('Fokus sichtbar')
}
