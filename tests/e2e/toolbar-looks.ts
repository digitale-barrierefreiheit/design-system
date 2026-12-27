/**
 * What the looks of a Toolbar have to do in every engine (docs/komponenten/toolbar.md, D-106): the measures that the page
 * names for single buttons, for blocks and for one frame, with words and with symbols alone; the round ends of an action
 * and of a toggle button; and in blocks, whose buttons share their lines: 44 px of every button that no neighbor
 * covers, a whole focus ring, a line between two buttons that are on, also from right to left and with a hidden reason
 * between them, the stronger line of an available button beside a gray one, a strong frame around a gray button whose
 * reason is open, one rectangle for each block in a narrow window, and words that begin one below the other there; in one
 * frame a whole focus ring, too, and nothing right beside the line of the bar; and symbols alone, whose names a tooltip
 * shows, but never above what somebody is writing or reading, and without taking the focus from a text. What people get
 * in every look stands in toolbar.ts, the colors of each look in toolbar.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { nameSign } from './above-page'
import { computed, shownAt } from './contrast'
import { samples } from './samples'
import {
  BLOCKS,
  CALENDAR,
  EDITOR,
  inLook,
  LOOKS,
  openBars,
  readBars,
  SAMPLE,
  SCRIPTS,
  SYMBOLS,
  type Look,
} from './toolbar'

/**
 * What a bar in one row measures in a wide window, in px: its buttons, the distance between two of them, between two
 * groups, with words and with symbols alone, and to the edge of the bar.
 */
const MEASURES = {
  separate: { size: 44, inside: 8, between: { words: 24, symbols: 24 }, edge: 14 },
  'in-blocks': { size: 48, inside: -2, between: { words: 16, symbols: 16 }, edge: 14 },
  'in-frame': { size: 44, inside: 4, between: { words: 40, symbols: 24 }, edge: 6 },
} as const

/** The two ends of every button of a bar: `straight`, or `round` as far as the button is high. */
const readEnds = (bar: Locator) =>
  bar.locator(':is(.button-secondary, .toggle-button)').evaluateAll((buttons) =>
    buttons.map((button) => {
      const style = getComputedStyle(button)
      const end = (one: string, other: string) => {
        const [first, second] = [one, other].map(Number.parseFloat)
        if (first !== second) return 'mixed'
        return first === 0 ? 'straight' : first >= button.clientHeight / 2 ? 'round' : 'mixed'
      }
      return [
        end(style.borderTopLeftRadius, style.borderBottomLeftRadius),
        end(style.borderTopRightRadius, style.borderBottomRightRadius),
      ].join('–')
    }),
  )

/**
 * Checks what every look measures in a wide window, with words and with symbols alone. With more contrast a bar in one
 * frame shows the frames of its buttons and keeps the distances of single ones.
 *
 * @param page - The page.
 */
export async function checkToolbarLooks(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1200, height: 900 })
  const looks = Object.keys(MEASURES) as (keyof typeof MEASURES)[]
  await openBars(page, [LOOKS])
  expect(
    (await readBars(page)).map(({ look }) => look),
    'in the picture',
  ).toEqual(looks)
  for (const contrast of ['no-preference', 'more'] as const) {
    await page.emulateMedia({ contrast })
    await openBars(
      page,
      [EDITOR, SYMBOLS].flatMap((bar) => looks.map((look) => inLook(bar, look))),
    )
    const bars = await readBars(page)
    expect(bars.map(({ look }) => look)).toEqual([...looks, ...looks])
    for (const [index, { look, groups, ...bar }] of bars.entries()) {
      const isSymbols = index >= looks.length
      const where = `${look}, ${isSymbols ? 'symbols' : 'words'}, contrast: ${contrast}`
      const measures = MEASURES[look === 'in-frame' && contrast === 'more' ? 'separate' : look]
      const buttons = groups.flatMap((group) => group.buttons)
      expect(new Set(buttons.map(({ top }) => top)).size, `one row, ${where}`).toBe(1)
      for (const { left, right, top, bottom, name } of buttons) {
        expect(bottom - top, `${name}, ${where}`).toBeCloseTo(measures.size, 1)
        if (isSymbols) expect(right - left, `${name}, ${where}`).toBeCloseTo(measures.size, 1)
      }
      const [{ left, top, bottom }] = buttons
      const around = [left - bar.left, top - bar.top, bar.bottom - bottom]
      for (const room of around) expect(room, `to the edge, ${where}`).toBeCloseTo(measures.edge, 1)
      for (const { buttons: list } of groups)
        list.slice(1).forEach(({ left }, before) => {
          expect(left - list[before].right, `inside a group, ${where}`).toBeCloseTo(
            measures.inside,
            1,
          )
        })
      groups.slice(1).forEach(({ buttons: [first] }, before) => {
        expect(
          first.left - groups[before].buttons.at(-1)!.right,
          `between two groups, ${where}`,
        ).toBeCloseTo(measures.between[isSymbols ? 'symbols' : 'words'], 1)
      })

      // „Rückgängig“ points back, „Wiederholen“ and „Verlinken“ forward, the four others are toggle buttons.
      const [back, forth, toggle] =
        look === 'in-blocks'
          ? Array<string>(3).fill('straight–straight')
          : ['round–straight', 'straight–round', 'round–round']
      expect(await readEnds(page.locator('.toolbar').nth(index)), where).toEqual([
        back,
        forth,
        toggle,
        toggle,
        forth,
        toggle,
        toggle,
      ])
    }
  }
}

/**
 * Checks where a symbol without a word stands in its button, in px from the middle in the direction in which people read:
 * in an action, which is round at one end, 1 px toward its straight end, or it seems pushed toward the round one; in the
 * middle of a toggle button, and in blocks and in one frame, where no button is round at one end only.
 *
 * @param page - The page.
 */
export async function checkSymbolsAlone(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1200, height: 900 })
  const looks = ['separate', 'in-blocks', 'in-frame'] as const
  await openBars(
    page,
    ['ltr', 'rtl'].flatMap((dir) =>
      looks.map((look) => `<div dir="${dir}">${inLook(SYMBOLS, look)}</div>`),
    ),
  )
  const readOffsets = () =>
    page.locator('.toolbar').evaluateAll((bars) =>
      bars.map((bar) => {
        const forward = getComputedStyle(bar).direction === 'rtl' ? -1 : 1
        return [...bar.querySelectorAll('.toolbar-group > :is(button, label)')].map((button) => {
          const [own, symbol] = [button, button.querySelector('.icon')!].map((part) =>
            part.getBoundingClientRect(),
          )
          const off = (symbol.left + symbol.right - own.left - own.right) / 2
          return Math.round(off * forward * 10) / 10 + 0
        })
      }),
    )
  // „Rückgängig“ points back, „Wiederholen“ and „Verlinken“ forward, the four others are toggle buttons.
  const pushed = [1, -1, 0, 0, -1, 0, 0]
  const middle = Array<number>(7).fill(0)
  const check = async (expected: number[][], when: string) => {
    const read = await readOffsets()
    // From right to left Safari sets a symbol up to half a pixel further to one side.
    const shown = read.map((offsets, bar) =>
      offsets.map((offset, button) => {
        const place = expected[bar][button]
        return Math.abs(offset - place) <= 0.5 ? place : offset
      }),
    )
    expect(shown, when).toEqual(expected)
  }
  await check([pushed, middle, middle, pushed, middle, middle], 'in the usual contrast')
  // With more contrast the buttons in one frame have frames and round ends of their own.
  await page.emulateMedia({ contrast: 'more' })
  await check([pushed, middle, pushed, pushed, middle, pushed], 'with more contrast')
}

/**
 * What covers a button of a bar between its lines, and the buttons that keep less than 44 px there. It asks 3 px from the
 * edge, because browsers round a half pixel to that of the neighbor.
 */
const readCovered = (page: Page) =>
  page.locator('.toolbar-group > :is(button, label)').evaluateAll((buttons) =>
    buttons.flatMap((button) => {
      button.scrollIntoView({ block: 'center' })
      const { left, right, top, bottom } = button.getBoundingClientRect()
      const name = button.textContent!.trim()
      const [x, y] = [(left + right) / 2, (top + bottom) / 2]
      const size = Math.min(right - left, bottom - top) - 4
      return [
        ...(size < 43.9 ? [`${name}: ${size} px between its lines`] : []),
        ...Object.entries({
          start: [left + 3, y],
          end: [right - 3, y],
          top: [x, top + 3],
          bottom: [x, bottom - 3],
        })
          .filter(([, [x, y]]) => !button.contains(document.elementFromPoint(x, y)))
          .map(([side]) => `${name}: covered at its ${side}`),
      ]
    }),
  )

/** The box of the button to which a control belongs. */
const boxOf = (control: Locator) =>
  control.evaluate((node) => {
    const { left, right, top, bottom } = (node.closest('label') ?? node).getBoundingClientRect()
    return { left, right, top, bottom }
  })

/** Points on each of the four sides of a box, so far outside of its edge, or inside with a negative number. */
const onSides = (
  { left, right, top, bottom }: Awaited<ReturnType<typeof boxOf>>,
  distance: number,
) => {
  const [x, y] = [(left + right) / 2, (top + bottom) / 2]
  return [
    { x: left - distance, y },
    { x: right + distance, y },
    { x, y: top - distance },
    { x, y: bottom + distance },
  ]
}

/**
 * Checks the blocks, whose buttons touch and share their lines: no neighbor takes anything of the 44 px between them,
 * the focus ring and the strong frame of an open reason show on all four sides, and between two buttons that are on a
 * line shows in the color of their words.
 *
 * @param page - The page.
 */
export async function checkToolbarBlocks(page: Page): Promise<void> {
  for (const width of [1200, 700, 390, 300]) {
    await page.setViewportSize({ width, height: 900 })
    await openBars(page, [BLOCKS, inLook(SYMBOLS, 'in-blocks')])
    expect(await readCovered(page), `${width} px`).toEqual([])
    if (width > 300) continue
    // Below 20 rem the blocks of each row fill the bar.
    for (const { groups, left, right } of await readBars(page)) {
      const rows = Map.groupBy(groups, ({ top }) => Math.round(top))
      expect(rows.size, 'rows of blocks').toBeGreaterThan(1)
      for (const row of rows.values()) {
        const [start, end] = [row[0].left - left, right - row.at(-1)!.right]
        expect(start, 'as far from both edges').toBeCloseTo(end, 0)
        expect(end, 'at the padding of the bar').toBeLessThan(12)
      }
    }
  }

  // Where a button is wider than its words, these begin at its start, so that those of all rows stand on one line.
  await page.setViewportSize({ width: 300, height: 900 })
  await openBars(page, [
    BLOCKS,
    '<style>.toolbar-group > * { min-inline-size: 100% !important }</style>',
  ])
  const starts = await page.locator('.toolbar-group > :is(button, label)').evaluateAll((buttons) =>
    buttons.map((button) => {
      const words = document.createRange()
      words.selectNode(button.lastChild!)
      return words.getBoundingClientRect().left - button.getBoundingClientRect().left
    }),
  )
  expect(starts).toHaveLength(7)
  expect(Math.max(...starts) - Math.min(...starts), 'words on one line').toBeLessThan(0.6)

  await checkRings(page, inLook(SYMBOLS, 'in-blocks'), 700)

  await page.emulateMedia({ colorScheme: 'light' })
  await checkLineBetween(page)

  // The line that a gray button shares with the available one before it is the stronger one. A click on it opens its
  // reason and gives it no focus ring, and its strong frame lies above its neighbors.
  await page.setViewportSize({ width: 700, height: 400 })
  await openBars(page, [inLook(SAMPLE, 'in-blocks'), ...SCRIPTS])
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important }' })
  const [strong, usual] = await computed(page, [
    'var(--dbf-color-role-text)',
    'var(--dbf-color-role-border-control)',
  ])
  for (const name of ['Wiederholen', 'Fett']) {
    const button = page.locator('.toolbar :is(button, label)', { hasText: name })
    const [shared] = onSides(await boxOf(button), -1)
    expect(await shownAt(page, [shared]), `the line before „${name}“`).toEqual([usual])
    await button.click({ force: true })
    await expect(page.locator('.popover-reason:popover-open'), name).toHaveCount(1)
    await page.mouse.move(5, 390)
    const box = await boxOf(button)
    const shown = await shownAt(
      page,
      [-1, -3].flatMap((inside) => onSides(box, inside)),
    )
    expect(shown, `the frame of „${name}“`).toEqual(Array(8).fill(strong))
    await page.keyboard.press('Escape')
  }
}

/**
 * Checks that the focus ring shows on all four sides of every button of a bar, also while the pointer rests on its
 * neighbor and with all toggle buttons on: in blocks they share their lines, and in one frame the ring is wider than the
 * room between them. In dark mode every button is available, so that each neighbor answers the pointer.
 *
 * @param page - The page.
 * @param bar - The bar.
 * @param width - How wide the window is.
 */
async function checkRings(page: Page, bar: string, width: number): Promise<void> {
  await page.setViewportSize({ width, height: 400 })
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    const shown = colorScheme === 'dark' ? bar.replaceAll(' aria-disabled="true"', '') : bar
    await openBars(page, [shown.replaceAll('type="checkbox"', 'type="checkbox" checked')])
    await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important }' })
    // The dark line right at the button, the yellow one around it, in both modes
    const [dark, yellow] = await computed(page, [
      'var(--dbf-color-role-focus-inner)',
      'var(--dbf-color-role-focus-outer)',
    ])
    const controls = await page.locator('.toolbar :is(button, input)').all()
    expect(controls).toHaveLength(7)
    // A key, so that every engine shows the focus that the test gives.
    await page.keyboard.press('Shift')
    for (const [index, control] of controls.entries()) {
      const neighbor = controls[index + 1] ?? controls[index - 1]
      for (const pointer of [false, true]) {
        const at = await boxOf(neighbor)
        const away = { x: 5, y: 390 }
        const { x, y } = pointer
          ? { x: (at.left + at.right) / 2, y: (at.top + at.bottom) / 2 }
          : away
        await page.mouse.move(x, y)
        await control.evaluate((node: HTMLElement) =>
          node.focus({ focusVisible: true } as FocusOptions),
        )
        const box = await boxOf(control)
        const shown = await shownAt(page, [...onSides(box, 1.5), ...onSides(box, 4.5)])
        const where = `button ${index}, ${colorScheme}${pointer ? ', the pointer on its neighbor' : ''}`
        expect(shown, where).toEqual([...Array(4).fill(dark), ...Array(4).fill(yellow)])
      }
    }
  }
}

/**
 * Checks a bar in one frame, whose buttons have none of their own: the focus ring shows as a whole beside a neighbor
 * that is on or under a pointer, a segmented button, which keeps its frame, stands clear of the line of the bar, as
 * far as the words of a button at least, and words that wrap begin one below the other.
 *
 * @param page - The page.
 */
export async function checkToolbarFrame(page: Page): Promise<void> {
  for (const bar of [EDITOR, SYMBOLS]) await checkRings(page, inLook(bar, 'in-frame'), 390)

  await openBars(page, [inLook(CALENDAR, 'in-frame')])
  for (const width of [1200, 760, 390, 320, 300]) {
    await page.setViewportSize({ width, height: 900 })
    const { left, right, top, bottom } = await page.locator('.toolbar').evaluate((bar) => {
      const [own, part] = [bar, bar.querySelector('.segmented-button')!].map((node) =>
        node.getBoundingClientRect(),
      )
      const line = (bar as HTMLElement).clientTop
      return {
        left: part.left - own.left - line,
        right: own.right - line - part.right,
        top: part.top - own.top - line,
        bottom: own.bottom - line - part.bottom,
      }
    })
    const where = `${width} px: from the line of the bar to the segmented button`
    expect(Math.min(left, right), where).toBeGreaterThanOrEqual(11.9)
    expect(Math.min(top, bottom), where).toBeGreaterThanOrEqual(7.9)
  }

  await page.addStyleTag({ content: '.toolbar { inline-size: 9rem }' })
  const starts = await page.getByText('Nächste Woche').evaluate((button) => {
    const words = document.createRange()
    words.selectNodeContents(button)
    return [...words.getClientRects()].map(({ left }) => left)
  })
  expect(starts, 'words on two lines').toHaveLength(2)
  expect(starts[1], 'the second line below the first').toBeCloseTo(starts[0], 0)
}

/**
 * Checks the line between two toggle buttons that are on: in the color of their words, right beside the line that they
 * share, whichever way the bar runs, also when a reason hides between both. In a window narrower than 20 rem, where most
 * of them stand one below the other, it runs around the whole second one.
 *
 * @param page - The page.
 * @param isForced - Whether a contrast theme gives the colors.
 */
export async function checkLineBetween(page: Page, isForced = false): Promise<void> {
  const [bold, italic] = ['bold', 'heading'].map(
    (icon) =>
      `<label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked><span class="icon icon-${icon}" aria-hidden="true"></span><span class="visually-hidden">${icon}</span></label>`,
  )
  const reason = '<div class="popover popover-reason" popover>Überschriften sind immer fett.</div>'
  const bars = ['ltr', 'rtl'].flatMap((dir) =>
    ['', reason].map(
      (between) =>
        `<div dir="${dir}"><div class="toolbar toolbar-in-blocks" role="group" aria-label="Text"><div class="toolbar-group">${bold}${between}${italic}</div></div></div>`,
    ),
  )
  await openBars(page, bars)
  const [words, fill] = await computed(
    page,
    isForced
      ? ['HighlightText', 'Highlight']
      : ['var(--dbf-color-role-on-selected)', 'var(--dbf-color-role-selected)'],
  )
  for (const [index, bar] of (await page.locator('.toolbar').all()).entries()) {
    const [first, second] = await Promise.all(
      (await bar.locator('.toggle-button-control').all()).map(boxOf),
    )
    const isBack = index > 1
    expect(isBack ? second.right - first.left : first.right - second.left, 'one line').toBe(2)
    const [edge, on] = isBack ? [second.right, -1] : [second.left, 1]
    const y = second.top + 7
    const shown = await shownAt(
      page,
      [3, 5].map((step) => ({ x: edge + on * step, y })),
    )
    expect(shown, `${isBack ? 'from right to left' : 'from left to right'}, bar ${index}`).toEqual([
      words,
      fill,
    ])
  }

  const { width, height } = page.viewportSize()!
  await page.setViewportSize({ width: 300, height: 700 })
  for (const [index, bar] of (await page.locator('.toolbar').all()).entries()) {
    const second = await boxOf(bar.locator('.toggle-button-control').last())
    const shown = await shownAt(page, [...onSides(second, -3), ...onSides(second, -5)])
    expect(shown, `around the second, bar ${index}`).toEqual([
      ...Array(4).fill(words),
      ...Array(4).fill(fill),
    ])
  }
  await page.setViewportSize({ width, height })
}

/**
 * Checks the names of symbols that stand alone in a bar right above a text, with the scripts that the pages print: a
 * tooltip shows the name while the pointer rests, also after a click on a toggle button, which leaves the focus in the
 * text. It goes with the next letter, because it can cover the words, and does not come back until somebody points
 * again. A click on it leaves the focus and the marked words in the text. It goes as well when a gray button opens its
 * reason, in whatever way somebody has pressed it, and no other name comes until that is closed, and then not at once.
 *
 * @param page - The page.
 */
export async function checkNamesInBar(page: Page): Promise<void> {
  const symbol = (icon: string, name: string) =>
    `<span class="icon icon-${icon}" aria-hidden="true"></span><span class="visually-hidden">${name}</span>`
  await page.setViewportSize({ width: 900, height: 600 })
  await openBars(page, [
    `<div><div class="toolbar" role="group" aria-label="Text gestalten"><div class="toolbar-group"><button type="button" class="button-secondary button-icon-only" aria-disabled="true" aria-describedby="grund">${symbol('redo', 'Wiederholen')}</button><div class="popover popover-reason" id="grund" popover>Es gibt nichts zu wiederholen.</div></div><div class="toolbar-group"><label class="toggle-button"><input class="toggle-button-control" type="checkbox">${symbol('bold', 'Fett')}</label></div><p class="visually-hidden" role="status"></p></div><textarea class="field-input" rows="6" aria-label="Rezept"></textarea></div>`,
    ...SCRIPTS,
    `<script>${samples('komponenten/tooltip', 'js')[0]}</script>`,
  ])
  const text = page.getByRole('textbox')
  const bold = page.locator('.toggle-button')
  const redo = page.getByRole('button', { name: 'Wiederholen' })
  const reason = page.locator('.popover-reason:popover-open')
  const sign = nameSign(page)

  await text.focus()
  await bold.hover()
  await expect(sign, 'under a pointer').toHaveText('Fett')
  await bold.click()
  await expect(page.getByRole('checkbox', { name: 'Fett' })).toBeChecked()
  await expect(text, 'after a click on the button').toBeFocused()
  await page.waitForTimeout(400)
  await expect(sign, 'after a click on the button').toHaveText('Fett')
  await page.keyboard.type('Z')
  await expect(sign, 'with the first letter').toHaveCount(0)
  await page.keyboard.type('imt')
  await page.waitForTimeout(400)
  await expect(sign, 'while somebody goes on').toHaveCount(0)
  await expect(text).toHaveValue('Zimt')
  await page.mouse.move(600, 500)
  await bold.hover()
  await expect(sign, 'when somebody points again').toHaveText('Fett')

  await text.evaluate((node: HTMLTextAreaElement) => node.select())
  const { x, y, width, height } = (await sign.boundingBox())!
  await page.mouse.move(x + width / 2, y + height / 2, { steps: 5 })
  await page.mouse.click(x + width / 2, y + height / 2)
  await expect(sign, 'after a click on it').toHaveCount(0)
  await expect(text, 'after a click on the sign').toBeFocused()
  await page.keyboard.type('Salz')
  await expect(text, 'the marked words, once somebody goes on').toHaveValue('Salz')

  await redo.hover()
  await expect(sign, 'the next symbol').toHaveText('Wiederholen')
  await redo.click({ force: true })
  await expect(reason).toHaveText('Es gibt nichts zu wiederholen.')
  await expect(sign, 'while the reason is open').toHaveCount(0)
  await page.waitForTimeout(400)
  await expect(sign, 'while the reason is still open').toHaveCount(0)
  const isOnTop = await reason.evaluate((popover) => {
    const { left, top, width, height } = popover.getBoundingClientRect()
    return document.elementFromPoint(left + width / 2, top + height / 2) === popover
  })
  expect(isOnTop, 'nothing covers the reason').toBe(true)
  await bold.hover()
  await page.waitForTimeout(500)
  await expect(sign, 'on another symbol, beside the open reason').toHaveCount(0)
  // The page itself measures how long the name waits then, whatever else the computer does.
  await page.evaluate(() => {
    let closed = 0
    const waited = new Promise((resolve) => {
      const look = (event: Event) => {
        const { target, newState } = event as ToggleEvent
        const isSign = (target as Element).matches('.tooltip')
        if (isSign && newState === 'open') resolve(performance.now() - closed)
        if (!isSign && newState === 'closed') closed = performance.now()
      }
      document.addEventListener('beforetoggle', look, true)
    })
    Object.assign(window, { waited })
  })
  await page.keyboard.press('Escape')
  await expect(reason).toHaveCount(0)
  await expect(sign, 'once the reason is closed').toHaveText('Fett')
  const waited = await page.evaluate(() => (window as unknown as { waited: number }).waited)
  expect(waited, 'after a moment, as under every pointer').toBeGreaterThan(290)

  // With the keyboard the name comes at once.
  await page.mouse.move(600, 500)
  await page.waitForTimeout(600)
  await redo.evaluate((button: HTMLElement) => button.focus({ focusVisible: true } as FocusOptions))
  await expect(sign, 'with the focus').toHaveText('Wiederholen')
  await page.keyboard.press('Enter')
  await expect(reason).toHaveCount(1)
  await expect(sign, 'after the Enter key').toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(reason, 'the Escape key closes the reason').toHaveCount(0)
  await expect(redo).toBeFocused()
}
