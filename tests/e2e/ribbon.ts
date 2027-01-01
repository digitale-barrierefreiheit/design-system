/**
 * What a Ribbon has to do in every engine (docs/komponenten/ribbon.md, D-108): with the HTML and the scripts that the
 * page prints, with bars of two to four tabs that are built like it, and with the example that people can use. The names
 * are cards as wide as their words, and one stands in the next row only where it has no room beside the others; words,
 * names of groups and first buttons begin on one line; the bar is as high as its highest toolbar, so neither a name nor
 * the text below moves when another tab opens, also where the buttons of each group form a block; the open card is open to
 * its toolbar where it stands right on it; the keys open a tab at once, and a held one only the next; a link, the Escape key and Alt+F10 lead into the text and back, also
 * to the place in a long one that people had left; and whoever writes stays there while they click in the bar, also
 * beside a button.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { hold } from './above-page'
import { computed, luminance, ratio, shownAt } from './contrast'
import { pressTab, tabKey } from './manual-navigation'
import { TEXT_SPACING, withLargeText } from './reader-settings'
import { pictures, samples, untilScriptsHaveRun } from './samples'
import { openBars, SCRIPTS as TOOLBAR_SCRIPTS } from './toolbar'

/** The Ribbon that the page prints as HTML, with the text below it. */
export const [SAMPLE] = samples('komponenten/ribbon', 'html')

/**
 * The pictures of the page: above a field, above a text, with symbols and in blocks, on two phones, its states, and the
 * sides of a comparison.
 */
export const [EDITOR, PARTS, BLOCKS, PHONES, STATES, SIDES] = pictures('komponenten/ribbon')

/** The scripts that a website without Vue needs for a Ribbon: those of the toolbar and its own. */
export const SCRIPTS = [
  ...TOOLBAR_SCRIPTS,
  `<script>${samples('komponenten/ribbon', 'js')[0]}</script>`,
]

const button = (words: string) => `<button type="button" class="button-secondary">${words}</button>`
/** A button of the tab „Einfügen“, whose verb only screen readers get, with the spaces of a sample in several lines. */
const insert = (word: string) =>
  button(` <span> ${word} <span class="visually-hidden">einfügen</span> </span> `)
const toggle = (word: string) =>
  `<label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">${word}</label>`
const group = (name: string, ...buttons: string[]) =>
  `<fieldset class="toolbar-group"><legend class="toolbar-group-label">${name}</legend>${buttons.join('')}</fieldset>`
const segment = (word: string) =>
  `<label class="segment"><input class="segment-control" type="radio" name="ansicht">${word}</label>`

/**
 * Four tabs whose toolbars are of different heights. The last one ends with a segmented button, which has a name too, and
 * whose words take two lines beside a group with one, in a window of 600 px.
 */
const TABS: [string, string][] = [
  [
    'Start',
    group(
      'Verlauf',
      button('Rückgängig'),
      '<button type="button" class="button-secondary" aria-disabled="true" aria-describedby="grund">Wiederholen</button><div class="popover popover-reason" id="grund" popover>Es gibt nichts zu wiederholen.</div>',
    ) +
      group('Schrift', toggle('Fett'), toggle('Kursiv')) +
      group('Absatz', toggle('Überschrift'), toggle('Liste'), toggle('Nummerierung')),
  ],
  ['Einfügen', group('Medien', insert('Bild'), insert('Video'), insert('Datei'))],
  [
    'Überprüfen',
    group('Barrieren', button('Barrieren suchen'), button('Alternativtexte')) +
      group('Kommentare', button('Kommentieren'), button('Antworten')),
  ],
  [
    'Ansicht',
    group('Text', button('Größer'), button('Kleiner')) +
      `<fieldset class="segmented-button" role="radiogroup"><legend class="toolbar-group-label">Anzeigen</legend>${segment('Nur der Text')}${segment('Text und Bilder')}</fieldset>`,
  ],
]

/** An `id` that browsers encode in an address. */
const ID = 'rezept-für-zwölf'

/** Forty paragraphs, of which a window shows only a few. */
const STEPS = Array.from(
  { length: 40 },
  (_, index) => `Schritt ${index + 1}: Rühr den Teig um und lass ihn eine Stunde ruhen.`,
)

const field = (text: string) =>
  `<textarea class="field-input" id="${ID}" rows="3" aria-label="Rezept">${text}</textarea>`
const editor = (text: string) =>
  `<div class="field-input" id="${ID}" role="textbox" aria-multiline="true" aria-label="Rezept" contenteditable="true">${text}</div>`
const reading = (text: string) =>
  `<section id="${ID}" aria-label="Rezept" tabindex="-1">${text}</section>`

/** What can stand below a Ribbon: two kinds of text in which people write, and one that they only read. */
const TEXTS = {
  field: field('Vier Äpfel und Zimt'),
  editor: editor('Vier Äpfel und Zimt'),
  reading: reading('<p>Vier Äpfel und Zimt</p>'),
  'long field': field(STEPS.join('\n')),
  'long editor': editor(STEPS.map((step) => `<p>${step}</p>`).join('')),
  'long reading': reading(
    STEPS.map((step) => `<p>${step.replace('Teig', '<a href="/teig">Teig</a>')}</p>`).join(''),
  ),
}

/** A Ribbon like the one that the page prints, with this many tabs, in one element with a text, also in blocks. */
export const ribbon = (
  count: number,
  text: keyof typeof TEXTS = 'field',
  isInBlocks = false,
): string => {
  const tabs = TABS.slice(0, count)
  const names = tabs.map(
    ([name], index) =>
      `<button type="button" class="ribbon-tab" role="tab" id="tab-${index}" aria-controls="toolbar-${index}" aria-selected="${!index}" ${index ? 'tabindex="-1" ' : ''}data-words="${name}">${name}</button>`,
  )
  const toolbars = tabs.map(
    ([, groups], index) =>
      `<div class="toolbar${isInBlocks ? ' toolbar-in-blocks' : ''}" role="tabpanel" id="toolbar-${index}" aria-labelledby="tab-${index}"${index ? ' inert' : ''}>${groups}</div>`,
  )
  return `<div><div class="ribbon"><a class="toolbar-skip" href="#${ID}">Zum Text springen</a><div class="ribbon-tabs" role="tablist" aria-label="Rezept bearbeiten">${names.join('')}</div>${toolbars.join('')}<p class="visually-hidden" role="status"></p></div>${TEXTS[text]}</div>`
}

const engineOf = (page: Page) => page.context().browser()?.browserType().name()

/**
 * Opens each tab in turn and reads where everything stands then.
 *
 * @param bar - A Ribbon with its scripts, or the one of the example on the page.
 * @returns For each open tab the bar, its names with their words, the groups in it, the text below and the line on which
 * the words in a field begin.
 */
export const readTabs = (bar: Locator) =>
  bar.evaluate(async (node) => {
    const box = (part: Element | Range) => {
      const { left, right, top, bottom } = part.getBoundingClientRect()
      return { left, right, top, bottom }
    }
    const wordsOf = (part: Element) => {
      const range = document.createRange()
      range.selectNodeContents(part)
      const lines = [...range.getClientRects()].map(({ top }) => Math.round(top))
      return { ...box(range), lines: new Set(lines).size }
    }
    const tabs = [...node.querySelectorAll<HTMLElement>('.ribbon-tab')]
    const below = node.nextElementSibling!
    const { borderInlineStartWidth, paddingInlineStart } = getComputedStyle(below)
    const states = []
    for (const tab of tabs) {
      tab.click()
      // The example changes with the next frame.
      await new Promise(requestAnimationFrame)
      const shown = [...node.querySelectorAll('.toolbar')].filter(
        (toolbar) => getComputedStyle(toolbar).visibility === 'visible',
      )
      states.push({
        open: tab.textContent.trim(),
        bar: box(node),
        names: tabs.map((name) => ({
          name: name.textContent.trim(),
          ...box(name),
          words: wordsOf(name),
        })),
        toolbars: shown.map((toolbar) => ({
          ...box(toolbar),
          groups: [...toolbar.querySelectorAll('fieldset')].map((fieldset) => ({
            ...box(fieldset),
            label: box(fieldset.querySelector('legend')!),
            words: wordsOf(fieldset.querySelector('legend')!),
            buttons: [
              ...fieldset.querySelectorAll('.button-secondary, .toggle-button, .segment'),
            ].map(box),
          })),
        })),
        text: box(below),
        line: box(below).left + parseFloat(borderInlineStartWidth) + parseFloat(paddingInlineStart),
      })
    }
    return states
  })

type Box = { left: number; right: number; top: number; bottom: number }

/** Boxes in the rows in which they stand, by their upper edges. */
const inRows = <T extends Box>(boxes: T[]): T[][] => {
  const rows = new Map<number, T[]>()
  for (const box of boxes) {
    const top = Math.round(box.top)
    rows.set(top, [...(rows.get(top) ?? []), box])
  }
  return [...rows.values()]
}

/**
 * Two to four tabs in windows from 1200 to 320 px, with usual and large text, also with the text spacing of a reader,
 * whichever tab is open. The names are cards, targets of 44 px, 4 px apart, whose words keep the same room at their
 * start, clear of the bar along the upper edge of the open one; a card begins a new row only where the one above has no
 * room for it, and the last row stands right on the toolbar. The words of the first card, the names of groups, the first
 * button of every row and the words in the field below begin on one line. Nothing moves when another tab opens, because
 * the bar is as high as its highest toolbar; a lower one begins at its top, and its rows stay as close as everywhere.
 *
 * @param page - The page.
 */
export async function checkRibbonPlaces(page: Page): Promise<void> {
  const isChromium = engineOf(page) === 'chromium'
  for (const large of [false, true]) {
    const setting = large ? await withLargeText(page) : ''
    const scale = large ? 2 : 1
    for (const spacing of ['', `<style>${TEXT_SPACING}</style>`])
      for (const count of [2, 3, 4]) {
        await openBars(page, [ribbon(count), ...SCRIPTS], setting + spacing)
        const rowsSeen = new Set<number>()
        // The style that enlarges the text in the other engines makes no window narrower than 20 rem, in which the bar
        // gives its room to the words (toolbar.ts): both settings together stop at 390 px there.
        for (const width of [1200, 700, 600, 480, 390, ...(setting && spacing ? [] : [344, 320])]) {
          const where = `${count} tabs, ${width} px, ${large ? 'large' : 'usual'} text${spacing && ', text spacing'}`
          await page.setViewportSize({ width, height: 900 })
          const beyond = () => document.documentElement.scrollWidth - innerWidth
          expect(await page.evaluate(beyond), `no scrolling to the side, ${where}`).toBeLessThan(1)
          const states = await readTabs(page.locator('.ribbon'))
          const [first] = states
          const { bar } = first
          const isNarrow = isChromium && width < 320 * scale
          const room = isNarrow ? 10 : 12 * scale + 2
          const gap = isNarrow ? 4 : 4 * scale
          const line = bar.left + room
          expect(first.text.top, `the field right below the bar, ${where}`).toBeCloseTo(
            bar.bottom,
            1,
          )
          expect(first.line, `the words in the field, ${where}`).toBeCloseTo(line, 0)

          for (const state of states) {
            const at = `${state.open} open, ${where}`
            expect(state.bar, `the bar, ${at}`).toEqual(bar)
            expect(state.text, `the text, ${at}`).toEqual(first.text)
            expect(state.toolbars, `one toolbar, ${at}`).toHaveLength(1)
            const [{ groups, ...toolbar }] = state.toolbars
            const { bottom } = toolbar
            expect(bottom, `down to the end of the bar, ${at}`).toBeCloseTo(bar.bottom, 1)

            for (const [which, { name, words, ...box }] of state.names.entries()) {
              const { words: before, ...place } = first.names[which]
              expect({ name, ...box }, `${name}, ${at}`).toEqual({ ...place })
              const { left, right, top, bottom: end } = box
              expect(right - left, `${name}, ${at}`).toBeGreaterThan(43.9)
              expect(end - top, `${name}, ${at}`).toBeGreaterThan(
                (isNarrow ? 44 : 48 * scale) - 0.1,
              )
              expect(words.left - left, `before the words of ${name}, ${at}`).toBeCloseTo(room, 0)
              // In semibold they fill their card, else a little less.
              expect(right - words.right, `behind the words of ${name}, ${at}`).toBeGreaterThan(
                room - 0.6,
              )
              expect(words.top, `the words of ${name} stay, ${at}`).toBe(before.top)
              expect(words.top - top, `clear of the bar above ${name}, ${at}`).toBeGreaterThan(
                4 * scale,
              )
              if (!isNarrow) expect(words.lines, `${name} on one line, ${at}`).toBe(1)
            }
            const rows = inRows(state.names)
            rowsSeen.add(rows.length)
            for (const [place, row] of rows.entries()) {
              const [start, ...others] = row
              expect(start.left, `a row of names, ${at}`).toBeCloseTo(bar.left, 1)
              expect(new Set(row.map(({ bottom: end }) => Math.round(end))).size, at).toBe(1)
              for (const [index, { left, name }] of others.entries())
                expect(left - row[index].right, `before ${name}, ${at}`).toBeCloseTo(gap, 1)
              if (!place) continue
              const above = rows[place - 1].at(-1)!
              expect(start.top - above.bottom, `above ${start.name}, ${at}`).toBeCloseTo(gap, 1)
              expect(
                above.right + gap + start.right - start.left,
                `no room for ${start.name} in the row above, ${at}`,
              ).toBeGreaterThan(bar.right)
            }
            // The upper line of the bar, as strong as the frame of the field below it, covers the lower ones of the cards.
            const last = rows.at(-1)![0]
            expect(last.bottom - toolbar.top, `right on the toolbar, ${at}`).toBeCloseTo(2, 1)

            expect(groups[0].top - toolbar.top, `at the top of the toolbar, ${at}`).toBeCloseTo(
              room,
              1,
            )
            for (const { label, words, buttons, ...fieldset } of groups) {
              for (const [start] of inRows(buttons))
                expect(start.left, `a row of buttons, ${at}`).toBeCloseTo(buttons[0].left, 0)
              expect(words.left, `the name of a group, ${at}`).toBeCloseTo(buttons[0].left, 0)
              expect(
                buttons[0].top - label.bottom,
                `right below the name of its group, ${at}`,
              ).toBeCloseTo(4 * scale, 0)
              for (const other of groups)
                if (other.top < fieldset.bottom && fieldset.top < other.bottom)
                  expect(other.top, `groups beside each other, ${at}`).toBeCloseTo(fieldset.top, 1)
            }
            const rowsOfGroups = inRows(groups)
            for (const [place, [start]] of rowsOfGroups.entries()) {
              expect(start.buttons[0].left, `a row of groups, ${at}`).toBeCloseTo(line, 0)
              if (!place) continue
              const above = Math.max(...rowsOfGroups[place - 1].map((group) => group.bottom))
              expect(start.top - above, `between two rows of groups, ${at}`).toBeCloseTo(
                isNarrow ? 24 : 16 * scale,
                1,
              )
            }
          }

          // The highest toolbar has no more room below its buttons than above them, the others may have.
          const free = states.map(({ toolbars: [{ groups, bottom }] }) =>
            Math.round(
              bottom -
                Math.max(...groups.flatMap(({ buttons }) => buttons.map((one) => one.bottom))),
            ),
          )
          expect(Math.min(...free), `no higher than its highest toolbar, ${where}`).toBe(room)
        }
        if (count === 4)
          expect([...rowsSeen], 'in one row and in two').toEqual(expect.arrayContaining([1, 2]))
      }
  }
}

/**
 * The same Ribbon with the buttons of each group in a block, from 1200 to 320 px, with usual and large text: the names of
 * the groups begin with the line of their first button, on the line on which the words of the tabs and of the field
 * begin; the buttons of a group touch in every row and fill it, 4 px below that name; and nothing moves when another tab
 * opens.
 *
 * @param page - The page.
 */
export async function checkRibbonBlocks(page: Page): Promise<void> {
  const isChromium = engineOf(page) === 'chromium'
  for (const large of [false, true]) {
    const setting = large ? await withLargeText(page) : ''
    const scale = large ? 2 : 1
    await openBars(page, [ribbon(4, 'field', true), ...SCRIPTS], setting)
    for (const width of [1200, 700, 390, 320]) {
      await page.setViewportSize({ width, height: 900 })
      const states = await readTabs(page.locator('.ribbon'))
      const [first] = states
      const isNarrow = isChromium && width < 320 * scale
      const line = first.bar.left + (isNarrow ? 10 : 12 * scale + 2)
      for (const { open, bar, text, toolbars } of states) {
        const at = `${open} open, ${width} px, ${large ? 'large' : 'usual'} text`
        expect(bar, `the bar, ${at}`).toEqual(first.bar)
        expect(text, `the text, ${at}`).toEqual(first.text)
        for (const { label, words, buttons } of toolbars[0].groups) {
          const [{ left, top, bottom }] = buttons
          expect(words.left, `the name of a group, ${at}`).toBeCloseTo(left, 0)
          expect(top - label.bottom, `right below that name, ${at}`).toBeCloseTo(4 * scale, 0)
          // The segments of the last group keep their own form.
          if (open === 'Ansicht' && buttons === toolbars[0].groups.at(-1)!.buttons) continue
          expect(bottom - top, `as high as in every bar, ${at}`).toBeGreaterThan(47.9)
          const rows = inRows(buttons)
          for (const row of rows) {
            expect(row[0].left, `a row of a block, ${at}`).toBeCloseTo(left, 1)
            expect(row.at(-1)!.right, `a row of a block, ${at}`).toBeCloseTo(
              rows[0].at(-1)!.right,
              1,
            )
            for (const [index, one] of row.slice(1).entries())
              expect(one.left - row[index].right, `one line for two, ${at}`).toBeCloseTo(-2, 1)
          }
        }
        for (const [{ buttons }] of inRows(toolbars[0].groups))
          expect(buttons[0].left, `a row of groups, ${at}`).toBeCloseTo(line, 0)
      }
    }
  }
}

/**
 * With more contrast lines show around the bar and its cards. The open card is open to its toolbar where it stands right
 * on it, from one side to the other, and closed all around in an upper row, where a gap parts it from the row below.
 *
 * @param page - The page.
 */
export async function checkRibbonOpening(page: Page): Promise<void> {
  await page.emulateMedia({ contrast: 'more' })
  await page.setViewportSize({ width: 390, height: 900 })
  await openBars(page, [ribbon(4, 'reading'), ...SCRIPTS])
  const roles = ['border-control', 'surface-calm', 'background']
  const [control, calm, paper] = await computed(
    page,
    roles.map((role) => `var(--dbf-color-role-${role})`),
  )
  for (const [name, isLast] of [
    ['Start', false],
    ['Ansicht', true],
  ] as const) {
    await page.getByRole('tab', { name }).click()
    await page.mouse.move(0, 0)
    const { left, right, top, bottom } = await page
      .getByRole('tab', { name })
      .evaluate((tab) => tab.getBoundingClientRect().toJSON() as DOMRect)
    const line = await page
      .locator('.toolbar:not([inert])')
      .evaluate((toolbar) => toolbar.getBoundingClientRect().top)
    expect(bottom - 1, `${name} on the toolbar`)[isLast ? 'toBeCloseTo' : 'toBeLessThan'](line, 1)
    const middle = top + 24
    expect(
      await shownAt(page, [
        { x: left + 0.5, y: middle },
        { x: left + 5.5, y: middle },
        { x: right - 0.5, y: middle },
      ]),
      `${name}, its sides`,
    ).toEqual([control, calm, control])
    // Across its lower edge, 4 px above it to 4 px below it, near both sides and in the middle.
    for (const x of [left + 3.5, (left + right) / 2, right - 3.5]) {
      const across = await shownAt(
        page,
        Array.from({ length: 8 }, (_, step) => ({ x, y: bottom - 3.5 + step })),
      )
      const closed = [calm, calm, calm, control, paper, paper, paper, paper]
      expect(across, `${name}, ${x - left} px from its start`).toEqual(
        isLast ? Array(8).fill(calm) : closed,
      )
    }
    // Its lines go down to the end of its sides.
    for (const x of [left + 0.5, right - 0.5]) {
      const down = Array.from({ length: 6 }, (_, step) => ({ x, y: bottom - 5.5 + step }))
      expect(await shownAt(page, down), `${name}, down its sides`).toEqual(Array(6).fill(control))
    }
    // Beside the open card the line of the bar goes on, and below the names it shows from side to side, also under the
    // place of a card that is open in the upper row.
    for (const x of isLast ? [right + 10] : [(left + right) / 2, right + 10]) {
      const beside = [0.5, 2.5].map((step) => ({ x, y: line + step }))
      expect(await shownAt(page, beside), `${name}, the line of the bar`).toEqual([control, calm])
    }
  }
  expect(ratio(luminance(control), luminance(calm))).toBeGreaterThanOrEqual(4.5)
}

/** What has the focus, in the words that people read there, or the name of a text. */
const focused = (page: Page) =>
  page.evaluate(() => {
    const element = document.activeElement!
    const words = (element.closest('label') ?? element).textContent.trim()
    return element.getAttribute('aria-label') ?? words.replace(/\s+/g, ' ')
  })

/** The parts of an element that holds a Ribbon and its text. */
const partsOf = (root: Locator) => ({
  tabs: root.getByRole('tab'),
  link: root.locator('.toolbar-skip'),
  open: root.locator('.toolbar:not([inert])'),
  text: root.locator('.ribbon + *'),
})

/** One tab is open, chosen and a stop of the Tab key, and its toolbar is the only one that can be seen and reached. */
async function expectOpen(root: Locator, index: number, where: string): Promise<void> {
  const states = await root.locator('.ribbon-tab').evaluateAll((tabs) =>
    tabs.map((tab) => {
      const toolbar = document.getElementById(tab.getAttribute('aria-controls')!)!
      const { visibility } = getComputedStyle(toolbar)
      return [tab.ariaSelected, (tab as HTMLElement).tabIndex, toolbar.inert, visibility]
    }),
  )
  const expected = states.map((_, place) =>
    place === index ? ['true', 0, false, 'visible'] : ['false', -1, true, 'hidden'],
  )
  expect(states, where).toEqual(expected)
}

/** Sends a key with a modifier to an element, and says whether the page has left it to the browser. */
const isLeftToBrowser = (element: Locator, options: KeyboardEventInit) =>
  element.evaluate(
    (node, init) =>
      node.dispatchEvent(
        new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init }),
      ),
    options,
  )

/**
 * The keys of a Ribbon with three tabs: one of them is a stop of the Tab key, and the arrow keys, Home and End open
 * another one at once, also from right to left. A held key opens only the next one, or the bar would flash. Keys that
 * belong to the browser stay with it.
 */
async function checkKeys(page: Page, root: Locator): Promise<void> {
  const { tabs, open, text } = partsOf(root)
  await expect(tabs).toHaveCount(3)
  await tabs.first().focus()
  const press = async (key: string, index: number, where = key) => {
    await page.keyboard.press(key)
    await expect(tabs.nth(index), where).toBeFocused()
    await expectOpen(root, index, where)
  }
  for (const [key, index] of [
    ['ArrowRight', 1],
    ['ArrowRight', 2],
    ['ArrowRight', 0],
    ['ArrowLeft', 2],
    ['ArrowLeft', 1],
    ['Home', 0],
    ['End', 2],
    ['Home', 0],
    ['ArrowDown', 0],
  ] as const)
    await press(key, index)
  for (const [key, index] of [
    ['ArrowRight', 1],
    ['ArrowLeft', 0],
  ] as const) {
    await hold(page, key)
    await expect(tabs.nth(index), `${key}, held`).toBeFocused()
    await expectOpen(root, index, `${key}, held`)
  }
  await root.evaluate((node) => node.setAttribute('dir', 'rtl'))
  await press('ArrowLeft', 1, 'from right to left')
  await press('ArrowRight', 0, 'from right to left')
  await press('ArrowRight', 2, 'from right to left, around the end')
  await root.evaluate((node) => node.removeAttribute('dir'))
  await press('Home', 0)
  // With a modifier, as the keys that lead back in the history of a browser. Without one, the page keeps them, or Home
  // and End would scroll it.
  for (const modifier of ['altKey', 'ctrlKey', 'metaKey']) {
    const init = { key: 'ArrowRight', [modifier]: true }
    expect(await isLeftToBrowser(tabs.first(), init), modifier).toBe(true)
    await expectOpen(root, 0, modifier)
  }
  expect(await isLeftToBrowser(tabs.first(), { key: 'PageDown' })).toBe(true)
  expect(await isLeftToBrowser(tabs.first(), { key: 'Home' })).toBe(false)

  // From the tab through its buttons, and back again to the tab that is open.
  await press('ArrowRight', 1)
  const words = await open
    .locator('button, label')
    .evaluateAll((buttons) =>
      buttons.map(({ textContent }) => textContent.trim().replace(/\s+/g, ' ')),
    )
  const stops: string[] = []
  for (const _ of words) {
    await page.keyboard.press(tabKey(page))
    stops.push(await focused(page))
  }
  expect(stops).toEqual(words)
  expect(words.slice(0, 3)).toEqual(['Bild einfügen', 'Video einfügen', 'Datei einfügen'])
  for (const _ of words) await page.keyboard.press(`Shift+${tabKey(page)}`)
  await expect(tabs.nth(1), 'back to the open tab').toBeFocused()
  await page.keyboard.press(`Shift+${tabKey(page)}`)
  expect(await focused(page), 'and to the link before it').toBe('Zum Text springen')
  // A click opens a tab as well, wherever the focus is, except for one that this link covers as long as it shows.
  await text.focus()
  await tabs.nth(2).click()
  await expectOpen(root, 2, 'a click')
  await tabs.first().click()
  await expectOpen(root, 0, 'another click')
  await expect(text).toBeVisible()
}

/**
 * The ways between the bar and its text: the link, which shows while it has the focus and stands at the end of the bar
 * then, clear of the open tab, which comes next,
 * the Escape key and Alt+F10 from everywhere in the bar, and Alt+F10 from everywhere else to the open tab. If the toolbar
 * with the focus closes, the focus goes to the tab and is not lost.
 */
async function checkWays(page: Page, root: Locator): Promise<void> {
  const { tabs, link, open, text } = partsOf(root)
  const bar = root.locator('.ribbon')
  const area = async (part: Locator) => {
    const { width, height } = (await part.boundingBox())!
    return width * height
  }
  // The focus comes from elsewhere: right after a click on a button or a link, Shift+Tab stays on it in the engine of
  // Safari, on every page.
  await text.focus()
  await tabs.first().focus()
  expect(await area(link), 'out of view').toBeLessThanOrEqual(1)
  await page.keyboard.press(`Shift+${tabKey(page)}`)
  await expect(link).toBeFocused()
  const [inner, outer] = [(await link.boundingBox())!, (await bar.boundingBox())!]
  expect(Math.min(inner.width, inner.height), 'a target').toBeGreaterThan(43.9)
  const sides = [
    inner.x - outer.x,
    inner.y - outer.y,
    outer.x + outer.width - inner.x - inner.width,
    outer.y + outer.height - inner.y - inner.height,
  ]
  expect(Math.min(...sides), 'with its whole ring inside the bar').toBeGreaterThanOrEqual(6)
  const next = (await tabs.first().boundingBox())!
  expect(inner.x, 'clear of the open tab').toBeGreaterThan(next.x + next.width)
  const isCovered = await link.evaluate((node) => {
    const { left, right, top, bottom } = node.getBoundingClientRect()
    return [left + 2, (left + right) / 2, right - 2].some((x) =>
      [top + 2, bottom - 2].some((y) => document.elementFromPoint(x, y) !== node),
    )
  })
  expect(isCovered, 'above the names and the buttons').toBe(false)
  const address = page.url()
  await page.keyboard.press('Enter')
  await expect(text, 'the link').toBeFocused()
  expect(page.url(), 'without a place in the history').toBe(address)
  expect(await area(link), 'out of view again').toBeLessThanOrEqual(1)

  for (const [index, back] of [
    [1, 'Escape'],
    [0, 'Alt+F10'],
  ] as const) {
    await page.keyboard.press('Alt+F10')
    await expect(tabs.nth(index ? 0 : 1), 'Alt+F10').toBeFocused()
    await page.keyboard.press(index ? 'ArrowRight' : 'ArrowLeft')
    await expect(tabs.nth(index)).toBeFocused()
    await page.keyboard.press(back)
    await expect(text, `${back} on a tab`).toBeFocused()
    await expectOpen(root, index, `after ${back}`)
  }
  // Whoever has used a mouse until then sees where the focus is, too.
  await tabs.first().click()
  await text.click()
  await page.keyboard.press('Alt+F10')
  await expect(tabs.first().and(page.locator(':focus-visible'))).toBeVisible()
  for (const control of [open.locator('button').first(), open.locator('input').first()])
    for (const back of ['Escape', 'Alt+F10']) {
      await control.focus()
      await page.keyboard.press(back)
      await expect(text, `${back} on a button`).toBeFocused()
    }

  // From everywhere on the page, also where nothing has the focus. A held key counts once, or the focus would go to and fro.
  await page.evaluate(() => (document.activeElement as HTMLElement).blur())
  await page.keyboard.press('Alt+F10')
  await expect(tabs.first(), 'Alt+F10 without the focus').toBeFocused()
  await hold(page, 'Alt+F10')
  await expect(text, 'Alt+F10, held').toBeFocused()
  // These keys belong to the page only there, together with Alt and as long as no other script has taken them.
  expect(await isLeftToBrowser(text, { key: 'F10' })).toBe(true)
  await expect(text, 'F10 alone').toBeFocused()
  expect(await isLeftToBrowser(text, { key: 'Escape' })).toBe(true)
  expect(await isLeftToBrowser(text, { key: 'F10', altKey: true })).toBe(false)
  await expect(tabs.first()).toBeFocused()
  expect(await isLeftToBrowser(tabs.first(), { key: 'Escape' })).toBe(false)
  await expect(text).toBeFocused()
  await text.evaluate((node) => {
    const take = (event: KeyboardEvent) => event.preventDefault()
    node.addEventListener('keydown', take)
    const init = { key: 'F10', altKey: true, bubbles: true, cancelable: true }
    node.dispatchEvent(new KeyboardEvent('keydown', init))
    node.removeEventListener('keydown', take)
  })
  await expect(text, 'Alt+F10 that another script has taken').toBeFocused()

  // As from a click in Safari, which gives a button no focus and leaves it where it was, or from a script.
  await open.locator('button').first().focus()
  await tabs.nth(1).evaluate((tab: HTMLElement) => tab.click())
  await expect(tabs.nth(1), 'instead of a button that has gone').toBeFocused()
  await expectOpen(root, 1, 'a click without the focus')
  await tabs.first().evaluate((tab: HTMLElement) => tab.click())
  await expectOpen(root, 0, 'and back')
}

/** A window with a Ribbon of three tabs above a text, and with a link before and after both. */
const openBetweenLinks = async (
  page: Page,
  text: keyof typeof TEXTS,
  size = { width: 1200, height: 700 },
  setting = '',
): Promise<Locator> => {
  await page.setViewportSize(size)
  const link = (word: string) => `<p><a href="/${word}">${word}</a></p>`
  await openBars(page, [link('Davor'), ribbon(3, text), link('Danach'), ...SCRIPTS], setting)
  return page.locator('main > div')
}

/**
 * The keys and the ways with the script that the page prints, above a field, an editor and a text that people only read.
 *
 * @param page - The page.
 */
export async function checkRibbonScript(page: Page): Promise<void> {
  for (const text of ['field', 'editor', 'reading'] as const) {
    const root = await openBetweenLinks(page, text)
    await expectOpen(root, 0, 'at first')
    await checkKeys(page, root)
    await checkWays(page, root)
    await page.getByRole('link', { name: 'Davor' }).focus()
    await page.keyboard.press('Alt+F10')
    await expect(partsOf(root).tabs.first(), 'Alt+F10 on another link').toBeFocused()
  }

  // All stops of the Tab key: a text that people only read is none.
  for (const [text, last] of [
    ['field', ['Rezept', 'Danach']],
    ['reading', ['Danach']],
  ] as const) {
    await openBetweenLinks(page, text)
    await page.getByRole('link', { name: 'Davor' }).focus()
    const stops: string[] = []
    for (let stop = 0; stop < 9 + last.length; stop += 1) {
      await page.keyboard.press(tabKey(page))
      stops.push(await focused(page))
    }
    const buttons = ['Rückgängig', 'Wiederholen', 'Fett', 'Kursiv', 'Überschrift', 'Liste']
    expect(stops).toEqual(['Zum Text springen', 'Start', ...buttons, 'Nummerierung', ...last])
  }

  // What had the focus in the text can be gone, such as a link that a program has replaced. Then the text itself gets it.
  {
    const { tabs, text } = partsOf(await openBetweenLinks(page, 'long reading'))
    const link = text.getByRole('link').first()
    await link.focus()
    await page.keyboard.press('Alt+F10')
    await expect(tabs.first()).toBeFocused()
    await link.evaluate((node) => node.remove())
    await page.keyboard.press('Escape')
    await expect(text, 'instead of a link that has gone').toBeFocused()
  }

  // A popover closes first, whether the focus is on its button or inside. The one line for screen readers says why the
  // button does nothing.
  const root = await openBetweenLinks(page, 'field')
  const { text } = partsOf(root)
  const reason = page.locator('.popover-reason')
  const redo = page.getByRole('button', { name: 'Wiederholen' })
  const said = page.locator('.ribbon > [role="status"]')
  await redo.press('Enter')
  await expect(reason).toBeVisible()
  await expect(said).toHaveText('Es gibt nichts zu wiederholen.')
  await page.keyboard.press('Escape')
  await expect(reason).toBeHidden()
  await expect(said).toBeEmpty()
  await expect(redo, 'the popover first').toBeFocused()
  await page.keyboard.press('Escape')
  await expect(text, 'then the text').toBeFocused()
}

/**
 * A long text, of which the window shows a small part, also in one as small as on a screen enlarged four times, here on a
 * page that scrolls smoothly. Whoever comes for the first time begins at its beginning. Whoever comes back from the bar finds
 * the place that they had left: the focus, how far everything had scrolled and, where people write, the caret. An element
 * that is nothing but editable loses the caret in the engine of Safari, as the page says.
 *
 * @param page - The page.
 */
export async function checkRibbonLongText(page: Page): Promise<void> {
  const isWebKit = engineOf(page) === 'webkit'
  for (const [size, setting] of [
    [{ width: 1280, height: 800 }, ''],
    [{ width: 320, height: 256 }, '<style>html { scroll-behavior: smooth }</style>'],
  ] as const)
    for (const kind of ['long field', 'long editor', 'long reading'] as const) {
      const where = `${kind}, ${size.width} px`
      const open = () => openBetweenLinks(page, kind, size, setting)
      for (const way of ['the link', 'the Escape key']) {
        const { text } = partsOf(await open())
        await page.getByRole('link', { name: 'Davor' }).focus()
        await pressTab(page)
        if (way === 'the link') await page.keyboard.press('Enter')
        else {
          await pressTab(page)
          await page.keyboard.press('Escape')
        }
        await expect(text, `${where}, ${way}`).toBeFocused()
        const isAtStart = () =>
          text.evaluate((node) => {
            const { top } = (node.firstElementChild ?? node).getBoundingClientRect()
            return node.scrollTop === 0 && top >= 0 && top < innerHeight - 20
          })
        await expect.poll(isAtStart, `${where}, ${way}, at first`).toBe(true)
      }

      const { tabs, text } = partsOf(await open())
      // In the thirtieth paragraph, on its link or behind a letter that somebody has just written.
      await text.evaluate((node) => {
        if (node instanceof HTMLTextAreaElement) {
          const place = node.value.indexOf('Schritt 30') + 12
          node.focus()
          return node.setSelectionRange(place, place)
        }
        const paragraph = node.children[29]
        const link = paragraph.querySelector('a')
        ;(link ?? (node as HTMLElement)).focus()
        if (!link) getSelection()!.collapse(paragraph.firstChild!, 12)
        paragraph.scrollIntoView({ block: 'center' })
      })
      if (kind !== 'long reading') await page.keyboard.type('X')
      const read = () =>
        text.evaluate((node) => {
          const { focusNode, focusOffset } = getSelection()!
          const { activeElement, documentElement } = document
          const isField = node instanceof HTMLTextAreaElement
          const paragraph = [...node.children].findIndex((part) => part.contains(focusNode))
          return {
            focus: [...node.querySelectorAll('*')].indexOf(activeElement!),
            isInside: node.contains(activeElement),
            window: Math.round(documentElement.scrollTop),
            inside: Math.round(node.scrollTop),
            caret: isField ? [node.selectionStart] : [paragraph, focusOffset],
          }
        })
      // Once the page has scrolled there.
      const down = async () => {
        const { window: scrolled, inside } = await read()
        return scrolled + inside
      }
      await expect.poll(down, `${where}, far down`).toBeGreaterThan(200)
      const isAtRest = async () => {
        const before = await down()
        await page.waitForTimeout(150)
        return (await down()) === before
      }
      await expect.poll(isAtRest, where).toBe(true)
      const before = await read()
      expect(before.isInside, where).toBe(true)

      for (const [way, key] of [
        ['the Escape key', 'Escape'],
        ['Alt+F10', 'Alt+F10'],
        ['the link', 'Enter'],
      ]) {
        await page.keyboard.press('Alt+F10')
        await expect(tabs.first(), where).toBeFocused()
        if (setting) await expect.poll(isAtRest, where).toBe(true)
        expect(await down(), `${where}, the bar in view`).toBeLessThan(100)
        if (way === 'the link') await pressTab(page, true)
        await page.keyboard.press(key)
        const { caret, ...after } = await read()
        const { caret: earlier, ...place } = before
        expect(after, `${where}, back by ${way}`).toEqual(place)
        const isForgotten = isWebKit && kind === 'long editor'
        if (kind !== 'long reading')
          expect(caret, `${where}, the caret, ${way}`).toEqual(isForgotten ? [0, 0] : earlier)
        // Where something has changed meanwhile, the script brings the place into view a moment later. Here nothing has,
        // and nothing moves, also where the edge of the window cuts the paragraph.
        await page.waitForTimeout(120)
        const { caret: _, ...later } = await read()
        expect(later, `${where}, still there, ${way}`).toEqual(place)
      }
    }
}

/** Whether the thirtieth paragraph, or the link in it, stands whole in the window. */
const isInView = (text: Locator, part = '') =>
  text.evaluate((node, selector) => {
    const paragraph = node.children[29]
    const box = (selector ? paragraph.querySelector(selector)! : paragraph).getBoundingClientRect()
    return box.top > -1 && box.bottom < innerHeight + 1
  }, part)

/** Brings the thirtieth paragraph into the middle of the window. */
const readThirtieth = (text: Locator) =>
  text.evaluate((node) =>
    node.children[29].scrollIntoView({ block: 'center', behavior: 'instant' }),
  )

/** How far the page is scrolled, in both directions. */
const scrolledTo = (page: Page) => () =>
  page.evaluate(() => [Math.round(scrollX), Math.round(scrollY)])

/**
 * Keys in quick succession on a page that scrolls smoothly. As long as it glides, Chrome and Edge add a part of its way to
 * every jump of a script: whoever went to the bar and came straight back stood up to 190 px away from their line. The way
 * back leads to the very place all the same – to the beginning of the text, to the place that people had left and to one
 * to which a button has led –, and whoever goes to the bar again at once stays there.
 *
 * @param page - The page.
 */
export async function checkRibbonWhileGliding(page: Page): Promise<void> {
  const setting = '<style>html { scroll-behavior: smooth }</style>'
  const size = { width: 320, height: 256 }
  const open = async () => partsOf(await openBetweenLinks(page, 'long reading', size, setting))
  const scrolled = () => page.evaluate(() => Math.round(scrollY))
  /** Goes to the text for the first time, the last key a moment after the others, and says where the page rests then. */
  const beginAfter = async (pause: number) => {
    const { text } = await open()
    await page.getByRole('link', { name: 'Davor' }).focus()
    await pressTab(page)
    await pressTab(page)
    await page.waitForTimeout(pause)
    await page.keyboard.press('Escape')
    await expect(text, `${pause} ms, at first`).toBeFocused()
    await page.waitForTimeout(400)
    return scrolled()
  }
  const beginning = await beginAfter(800)
  expect(beginning).toBeGreaterThan(100)
  for (const pause of [0, 20, 40])
    expect(await beginAfter(pause), `${pause} ms, the beginning of the text`).toBe(beginning)

  const { tabs, text } = await open()
  for (const pause of [0, 60, 150]) {
    await readThirtieth(text)
    await page.waitForTimeout(100)
    const before = await scrolled()
    await page.keyboard.press('Alt+F10')
    await page.waitForTimeout(pause)
    await page.keyboard.press('Escape')
    await expect(text, `${pause} ms, back`).toBeFocused()
    await page.waitForTimeout(400)
    expect(await scrolled(), `${pause} ms, the place that people had left`).toBe(before)
  }

  await page.keyboard.press('Alt+F10')
  await page.waitForTimeout(150)
  await text.evaluate((node) => {
    const paragraph = node.children[29]
    paragraph.setAttribute('tabindex', '-1')
    paragraph.setAttribute('aria-current', 'true')
  })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
  expect(await isInView(text), 'the place to which a button has led').toBe(true)

  await page.keyboard.press('Alt+F10')
  await expect(tabs.first()).toBeFocused()
  await page.waitForTimeout(800)
  const above = await scrolled()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Alt+F10')
  await page.waitForTimeout(900)
  await expect(tabs.first(), 'to the bar again at once').toBeFocused()
  await expect(tabs.first(), 'to the bar again at once').toBeInViewport({ ratio: 1 })
  expect(await scrolled(), 'to the bar again at once').toBeLessThan(above + 60)
}

/**
 * The way back into a long text where something is in the way of it. Whoever only reads never has the focus in the text,
 * and comes back to what they were reading. What had the focus can be hidden or written anew; then the text itself takes
 * it, in the same place. The window can have become narrower or the text longer meanwhile; then the place comes into view.
 * Where a button leads to another place, such as the next comment, the way back leads there. A page that is scrolled to
 * the side comes back there, too.
 *
 * @param page - The page.
 */
export async function checkRibbonReturn(page: Page): Promise<void> {
  const isWebKit = engineOf(page) === 'webkit'
  const toBar = async (root: Locator, where: string) => {
    await page.keyboard.press('Alt+F10')
    await expect(partsOf(root).tabs.first(), where).toBeFocused()
  }
  /** Leads back and waits until the page rests: the script looks at the place once more after a moment. */
  const back = async () => {
    await page.keyboard.press('Escape')
    await page.waitForTimeout(120)
  }
  for (const size of [
    { width: 1280, height: 800 },
    { width: 320, height: 256 },
  ]) {
    const where = `${size.width} px`
    const scrolled = scrolledTo(page)

    // Whoever only reads.
    {
      const root = await openBetweenLinks(page, 'long reading', size)
      const { text } = partsOf(root)
      await readThirtieth(text)
      const reading = await scrolled()
      expect(reading[1], where).toBeGreaterThan(400)
      await toBar(root, where)
      expect(await scrolled(), `${where}, up to the bar`).not.toEqual(reading)
      await back()
      await expect(text, `${where}, a reader`).toBeFocused()
      expect(await scrolled(), `${where}, a reader`).toEqual(reading)
    }

    // A button at a picture that hides, or is gone, as soon as the focus has left it, and a program that writes the text
    // anew while somebody is in the bar.
    for (const change of ['hidden', 'removed', 'written anew']) {
      const root = await openBetweenLinks(page, 'long reading', size)
      const { text } = partsOf(root)
      await text.evaluate((node, which) => {
        const link = node.children[29].querySelector('a')!
        link.addEventListener('focusout', () => {
          if (which === 'hidden') link.style.display = 'none'
          if (which === 'removed') link.remove()
        })
        link.focus()
      }, change)
      await readThirtieth(text)
      await toBar(root, `${where}, ${change}`)
      if (change === 'written anew')
        await text.evaluate((node) => {
          const { innerHTML } = node
          node.innerHTML = innerHTML
        })
      await back()
      await expect(text, `${where}, ${change}`).toBeFocused()
      expect(await isInView(text), `${where}, ${change}`).toBe(true)
    }

    for (const kind of isWebKit
      ? (['long reading'] as const)
      : (['long reading', 'long editor'] as const))
      for (const change of ['a narrower window', 'a longer text'] as const) {
        const root = await openBetweenLinks(page, kind, size)
        const { text } = partsOf(root)
        await text.evaluate((node) => {
          const paragraph = node.children[29]
          const link = paragraph.querySelector('a')
          ;(link ?? (node as HTMLElement)).focus()
          if (!link) getSelection()!.collapse(paragraph.firstChild!, 12)
        })
        await readThirtieth(text)
        await toBar(root, `${where}, ${kind}, ${change}`)
        if (change === 'a narrower window') await page.setViewportSize({ width: 280, height: 250 })
        else
          await text.evaluate((node) => {
            const first = node.firstElementChild as HTMLElement
            first.style.paddingBlockEnd = '1500px'
          })
        await back()
        const part = kind === 'long reading' ? 'a' : ''
        expect(await isInView(text, part), `${where}, ${kind}, ${change}`).toBe(true)
      }

    // An editor that sets its caret itself, a moment after it has got the focus, as those built with ProseMirror do.
    {
      const root = await openBetweenLinks(page, 'long editor', size)
      const { text } = partsOf(root)
      await text.evaluate((node) => {
        const setCaret = (index: number) =>
          getSelection()!.collapse(node.children[index].firstChild!, 5)
        node.addEventListener('focus', () => {
          setCaret(0)
          setTimeout(() => setCaret(29), 20)
        })
        ;(node as HTMLElement).focus()
      })
      await page.waitForTimeout(40)
      await readThirtieth(text)
      await toBar(root, where)
      await page.setViewportSize({ width: 280, height: 250 })
      await back()
      expect(await isInView(text), `${where}, a late caret`).toBe(true)
    }

    // „Nächster Kommentar“: the program shows another place, and marks it. Once people have gone on from there, the mark
    // is nothing new, and the way back leads to where they were.
    const root = await openBetweenLinks(page, 'long reading', size)
    const { text, open } = partsOf(root)
    await text.getByRole('link').nth(4).focus()
    await toBar(root, where)
    await open
      .locator('button')
      .first()
      .evaluate((button) =>
        button.addEventListener('click', () => {
          const comment = document.querySelector('.ribbon + *')!.children[34]
          comment.setAttribute('aria-current', 'true')
          comment.setAttribute('tabindex', '-1')
          comment.scrollIntoView({ block: 'center' })
        }),
      )
    await open.locator('button').first().press('Enter')
    const [, shown] = await scrolled()
    await back()
    const comment = text.locator('[aria-current]')
    await expect(comment, `${where}, the comment`).toBeFocused()
    expect(await scrolled(), `${where}, the comment`).toEqual([0, shown])
    await text.getByRole('link').nth(9).focus()
    await toBar(root, where)
    await back()
    await expect(text.getByRole('link').nth(9), `${where}, and on from there`).toBeFocused()
  }

  // A page that is wider than its window.
  const wide = await openBetweenLinks(
    page,
    'long reading',
    { width: 500, height: 500 },
    '<style>main { inline-size: 1500px }</style>',
  )
  const { text } = partsOf(wide)
  await text.evaluate((node) => {
    const paragraph = node.children[29] as HTMLElement
    paragraph.style.paddingInlineStart = '900px'
    paragraph.querySelector('a')!.focus()
  })
  const scrolled = scrolledTo(page)
  await expect.poll(async () => (await scrolled())[0]).toBeGreaterThan(400)
  const reading = await scrolled()
  await toBar(wide, 'a wide page')
  expect((await scrolled())[0], 'the bar at its start').toBeLessThan(100)
  await back()
  expect(await scrolled(), 'to the side, too').toEqual(reading)
}

/**
 * The keys of a Ribbon leave a dialog alone: Alt+F10 does nothing while one is open, whether the bar holds it or not,
 * and the page behind it stays where it is. They also leave every other combination to the browser and to the program.
 *
 * @param page - The page.
 */
export async function checkRibbonKeysElsewhere(page: Page): Promise<void> {
  const root = await openBetweenLinks(page, 'long editor')
  const { tabs, text } = partsOf(root)
  for (const place of ['.ribbon', 'main']) {
    await page.locator(place).evaluate((node) => {
      node.insertAdjacentHTML('beforeend', '<dialog><button type="button">Bild</button></dialog>')
      node.querySelector('dialog')!.showModal()
    })
    const scrolled = await page.evaluate(() => {
      scrollTo({ top: 600, behavior: 'instant' })
      return scrollY
    })
    const button = page.getByRole('button', { name: 'Bild', exact: true })
    await expect(button).toBeFocused()
    expect(await isLeftToBrowser(button, { key: 'F10', altKey: true }), place).toBe(true)
    await expect(button, place).toBeFocused()
    expect(await page.evaluate(() => scrollY), place).toBe(scrolled)
    await page.locator('dialog').evaluate((dialog) => dialog.remove())
  }

  await tabs.first().focus()
  for (const modifier of ['shiftKey', 'ctrlKey', 'metaKey']) {
    for (const init of [{ key: 'Escape' }, { key: 'F10', altKey: true }])
      expect(await isLeftToBrowser(tabs.first(), { ...init, [modifier]: true })).toBe(true)
    await expect(tabs.first(), modifier).toBeFocused()
  }
  await page.keyboard.press('Escape')
  await expect(text).toBeFocused()
}

/**
 * In a window as low as on a screen enlarged four times, whoever reaches a tab with the keyboard sees the first buttons
 * of its toolbar, too, from whichever side they come.
 *
 * @param page - The page.
 */
export async function checkRibbonInLowWindow(page: Page): Promise<void> {
  const root = await openBetweenLinks(page, 'long reading', { width: 320, height: 256 })
  const { tabs, open } = partsOf(root)
  // The engine of Safari scrolls a moment after the key.
  const firstInView = async (where: string) => {
    await expect(tabs.locator('visible=true')).toHaveCount(3)
    await expect(async () => {
      const boxes = await Promise.all([
        page.locator('.ribbon-tab:focus').boundingBox(),
        open.locator('button, label').first().boundingBox(),
      ])
      for (const box of boxes) {
        expect(box!.y, where).toBeGreaterThan(-1)
        expect(box!.y + box!.height, where).toBeLessThan(257)
      }
    }).toPass({ timeout: 2000 })
  }
  const fromTop = () => page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  const fromBelow = () =>
    page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  for (const [where, scroll] of [
    ['from above', fromTop],
    ['from below', fromBelow],
  ] as const) {
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    await scroll()
    await page.keyboard.press('Alt+F10')
    await expect(tabs.first()).toBeFocused()
    await firstInView(`${where}, Alt+F10`)
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowRight']) {
      await scroll()
      await page.keyboard.press(key)
      await firstInView(`${where}, ${key}`)
    }
  }
  await fromTop()
  await page.getByRole('link', { name: 'Davor' }).focus()
  for (const _ of [1, 2]) await page.keyboard.press(tabKey(page))
  await expect(tabs.first()).toBeFocused()
  await firstInView('the Tab key')
}

/**
 * Whoever writes stays in the text while they click in the bar, in a field and in an editor: on a tab, on a button in its
 * toolbar, and right beside them. The marked words stay marked, and what people type arrives there. The keyboard leads
 * into the bar and back to the same marked words, except in the engine of Safari, which forgets those of an element that
 * is nothing but editable as long as nobody has clicked. While nobody writes, a click moves the focus as everywhere.
 *
 * @param page - The page.
 */
export async function checkRibbonWriting(page: Page): Promise<void> {
  const isWebKit = engineOf(page) === 'webkit'
  for (const kind of ['field', 'editor'] as const) {
    const root = await openBetweenLinks(page, kind)
    const { tabs, text } = partsOf(root)
    const read = () =>
      text.evaluate((node) => {
        const isField = node instanceof HTMLTextAreaElement
        return {
          marked: isField
            ? node.value.slice(node.selectionStart, node.selectionEnd)
            : getSelection()!.toString(),
          written: isField ? node.value : node.textContent,
        }
      })
    // Marks a word in the middle, which a browser that forgets the place would not find again.
    const mark = async () => {
      await text.focus()
      await text.evaluate((node) => {
        if (node instanceof HTMLTextAreaElement) return node.setSelectionRange(5, 10)
        getSelection()!.setBaseAndExtent(node.firstChild!, 5, node.firstChild!, 10)
      })
      expect((await read()).marked, kind).toBe('Äpfel')
    }
    const goThroughBar = async () => {
      await mark()
      await page.keyboard.press('Alt+F10')
      await expect(tabs.first(), kind).toBeFocused()
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('Home')
      await page.keyboard.press('Escape')
      await expect(text, kind).toBeFocused()
      return (await read()).marked
    }
    const isForgotten = isWebKit && kind === 'editor'
    expect(await goThroughBar(), `${kind}, through the bar`).toBe(isForgotten ? '' : 'Äpfel')
    await text.click()
    expect(await goThroughBar(), `${kind}, through the bar, after a click`).toBe('Äpfel')

    await mark()
    for (const index of [2, 0]) {
      await tabs.nth(index).click()
      await expectOpen(root, index, `${kind}, a click while somebody writes`)
      await expect(text, kind).toBeFocused()
      expect((await read()).marked, `${kind}, after a click on a tab`).toBe('Äpfel')
    }
    const misses = await root.evaluate((node) => {
      const box = (part: Element) => part.getBoundingClientRect()
      const names = [...node.querySelectorAll('.ribbon-tab')].map(box)
      const toolbar = node.querySelector('.toolbar')!
      const [bold, italic] = [...toolbar.querySelectorAll('.toggle-button')].map(box)
      const label = box(toolbar.querySelectorAll('legend')[1])
      const last = names.at(-1)!
      return {
        'between two tabs': [(names[0].right + names[1].left) / 2, last.top + 20],
        'behind the last tab': [last.right + 20, last.top + 20],
        'between two buttons': [(bold.right + italic.left) / 2, bold.top + 20],
        'below a button': [bold.left + 20, bold.bottom + 2],
        'on the name of a group': [label.left + 10, label.top + 10],
        'at the edge of the bar': [box(toolbar).left + 4, box(toolbar).top + 4],
      }
    })
    for (const [where, [x, y]] of Object.entries(misses)) {
      await page.mouse.click(x, y)
      await expect(text, `${kind}, a click ${where}`).toBeFocused()
      expect((await read()).marked, `${kind}, a click ${where}`).toBe('Äpfel')
    }
    await root.locator('.toolbar').first().getByText('Fett', { exact: true }).click()
    await expect(root.getByRole('checkbox', { name: 'Fett' })).toBeChecked()
    await expect(text, `${kind}, after a click on a button`).toBeFocused()
    await page.keyboard.type('Birnen')
    expect((await read()).written, kind).toBe('Vier Birnen und Zimt')

    await tabs.first().focus()
    await page.evaluate(() =>
      addEventListener('mousedown', ({ defaultPrevented }) =>
        Object.assign(window, { isHeld: defaultPrevented }),
      ),
    )
    await tabs.nth(1).click()
    expect(await page.evaluate('isHeld'), `${kind}, while nobody writes`).toBe(false)
  }
}

/**
 * The example that people can use, on the page itself: its keys and its ways do what the script of the page does, the
 * buttons of its first tab act on the recipe and say why one of them can do nothing, a toggle button stays on while
 * another toolbar shows, and neither a name nor the recipe moves, whichever tab is open.
 *
 * @param page - The page.
 */
export async function checkRibbonExample(page: Page): Promise<void> {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/ribbon')
    await untilScriptsHaveRun(page)
    const root = page.locator('.example-with-script .example-stage > div')
    const { tabs, text } = partsOf(root)
    await expectOpen(root, 0, 'at first')
    await expect(root.getByRole('region', { name: 'Rezept' })).toHaveCount(1)

    // From the top of the bar down to the text, which also stays in its place in the window.
    await root.scrollIntoViewIfNeeded()
    const [undo, redo] = ['Rückgängig', 'Wiederholen'].map((name) =>
      root.getByRole('button', { name }),
    )
    const [bold, heading] = ['Fett', 'Überschrift'].map((name) =>
      root.getByRole('checkbox', { name }),
    )
    const line = root.getByText('Apfelkuchen vom Blech')
    const element = () => line.evaluate((node) => node.closest('strong, h3')?.localName)
    const reasons = root.locator('.popover-reason:popover-open')
    const said = root.locator('.ribbon > [role="status"]')
    await expect(root.getByRole('status')).toHaveCount(1)
    await undo.press('Enter')
    await expect(reasons).toHaveText('Es gibt nichts rückgängig zu machen.')
    await expect(said).toHaveText('Es gibt nichts rückgängig zu machen.')
    await page.keyboard.press('Escape')
    await expect(reasons).toHaveCount(0)
    await expect(said, 'gone with its popover').toBeEmpty()
    await expect(undo, 'the reason first').toBeFocused()

    await bold.focus()
    await hold(page, 'Enter')
    await expect(bold, 'once, however long the key is held').toBeChecked()
    expect(await element()).toBe('strong')
    const states = await readTabs(root.locator('.ribbon'))
    expect(states.map(({ open }) => open)).toEqual(['Start', 'Einfügen', 'Überprüfen'])
    const boxes = states.map(({ names, text: box }) => [
      ...names.map(({ left, right, top, bottom }) => [left, right, top, bottom]),
      box,
    ])
    for (const [index, state] of boxes.entries())
      expect(state, `${states[index].open}, ${width} px`).toEqual(boxes[0])
    await tabs.first().click()
    await expect(bold, 'still on').toBeChecked()

    await undo.click()
    await expect(bold).not.toBeChecked()
    await expect(said).toHaveText('„Fett“ ist wieder ausgeschaltet.')
    await redo.click()
    await expect(said).toHaveText('„Fett“ ist wieder eingeschaltet.')
    await heading.click()
    expect(await element()).toBe('h3')
    await expect(said, 'gone after five seconds').toBeEmpty({ timeout: 7000 })
    await bold.press('Space')
    await expect(reasons).toHaveText('Überschriften sind immer fett.')
    await heading.click()
    await expect(reasons).toHaveCount(0)
    expect(await element()).toBe('strong')
    // What leads back is round at its start.
    await expect(root.locator('.button-backward')).toHaveText(['Rückgängig', 'Voriger Kommentar'])

    await checkKeys(page, root)
    await checkWays(page, root)
    for (const [index, name] of ['Start', 'Einfügen', 'Überprüfen'].entries()) {
      await tabs.nth(index).click()
      await expect(root.getByRole('tabpanel', { name })).toBeVisible()
    }
    await expect(text).toBeVisible()

    // In a window lower than both, as on a screen enlarged several times, the way back ends where people were reading.
    await page.setViewportSize({ width, height: 240 })
    await text.focus()
    await text.evaluate((node) => node.scrollIntoView({ block: 'end', behavior: 'instant' }))
    const scrolled = () => page.evaluate(() => Math.round(scrollY))
    const reading = await scrolled()
    await page.keyboard.press('Alt+F10')
    await expect.poll(scrolled, 'up to the open tab').toBeLessThan(reading - 40)
    await page.keyboard.press('Escape')
    await expect(text).toBeFocused()
    await expect.poll(scrolled, 'and back to the same place').toBe(reading)
  }
}
