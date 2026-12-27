/**
 * What a Toolbar has to do in every engine (docs/komponenten/toolbar.md, D-106), with the bars that the page prints
 * and shows: all buttons equally high, 8 px apart, their groups further apart than that, whole groups on the next row
 * where one is too narrow, every button a target of 44 px that stands inside the bar, also in blocks, in one frame, with
 * large text and with the text spacing of a reader, segments side by side as soon as there is room for them, a field
 * right below the bar in one frame with it, a gray button that keeps the focus, changes nothing and says why in a
 * popover, also where it is out of view, and people who stay in their text while they click in the bar, also beside a
 * button and on a setting in a popover, or while they dictate and name a button. What only the looks of a bar have to
 * do stands in toolbar-looks.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { drawn, holdEnter } from './above-page'
import { TEXT_SPACING, withLargeText } from './reader-settings'
import { openWithStyles, pictures, samples, SCROLLING_MAIN, untilScriptsHaveRun } from './samples'

/** The bar that the page prints as HTML. */
export const [SAMPLE] = samples('komponenten/toolbar', 'html')

/**
 * The pictures of the page: the bars of a text editor, a message and a calendar, the first one in all three looks, a bar
 * with symbols and words, the first one with symbols alone and with a reason, on two phones, and the two sides of a
 * comparison.
 */
export const [EDITOR, MESSAGE, CALENDAR, LOOKS, DOCUMENT, POINTED, REASON, PHONES] =
  pictures('komponenten/toolbar')

/** The bar with symbols alone without the pointer that rests on one of them and the sign that names it. */
export const SYMBOLS = POINTED.replace(' demo-pointer', '')
  .replace(/<span class="demo-tooltip-sign".*?<\/span>/, '')
  .replace(/<svg class="demo-cursor".*?<\/svg>/, '')

/** How a bar looks: single buttons, the buttons of a group in a block, or everything in one frame. */
export type Look = 'separate' | 'in-blocks' | 'in-frame'

/** A bar in another look. */
export const inLook = (bar: string, look: Look): string =>
  bar.replace(
    /class="toolbar(?: toolbar-in-\w+)?"/,
    `class="toolbar${look === 'separate' ? '' : ` toolbar-${look}`}"`,
  )

/** The bar of the text editor in the two other looks. */
export const [BLOCKS, FRAME] = (['in-blocks', 'in-frame'] as const).map((look) =>
  inLook(EDITOR, look),
)

const BARS = {
  EDITOR,
  MESSAGE,
  CALENDAR,
  BLOCKS,
  FRAME,
  DOCUMENT,
  SYMBOLS,
  REASON,
  FRAMED_CALENDAR: inLook(CALENDAR, 'in-frame'),
}

/** The symbols of buttons in the examples, by their words. A button without one keeps its word in every bar. */
export const ICONS: Record<string, string> = {
  Rückgängig: 'undo',
  Wiederholen: 'redo',
  Überschrift: 'heading',
  Unterüberschrift: 'subheading',
  Fett: 'bold',
  Verlinken: 'link',
  Liste: 'list',
  Nummerierung: 'list-numbered',
}

/** What the buttons of a bar show. */
export type Labels = 'words' | 'symbols' | 'both'

/** The bar of a sample whose buttons show symbols, alone or before their words, as the page of the Toolbar says it. */
export function withLabels(html: string, labels: Labels): string {
  if (labels === 'words') return html
  const isAlone = labels === 'symbols'
  const show = (word: string) =>
    `<span class="icon icon-${ICONS[word]}" aria-hidden="true"></span>${isAlone ? `<span class="visually-hidden">${word}</span>` : word}`
  return html
    .replace(
      /(<button[^>]*class="button-secondary)([^>]*>)\s*([^<\s]+)\s*(?=<\/button>)/g,
      (whole, start, end, word) =>
        ICONS[word] ? start + (isAlone ? ' button-icon-only' : '') + end + show(word) : whole,
    )
    .replace(
      /(class="toggle-button) toggle-button-without-check-mark("[^>]*>\s*<input[^>]*>)\s*([^<\s]+)\s*(?=<\/label>)/g,
      (whole, start, end, word) => (ICONS[word] ? start + end + show(word) : whole),
    )
}

/** The scripts that a website without Vue needs for a toolbar, as three pages print them. */
export const SCRIPTS = ['toggle-button', 'popover', 'toolbar'].map(
  (page) => `<script>${samples(`komponenten/${page}`, 'js')[0]}</script>`,
)

type Box = { name: string; left: number; right: number; top: number; bottom: number }

/** The words in the bars of a page that break between two letters. */
export const brokenWords = (page: Page): Promise<string[]> =>
  page.locator('.toolbar :is(button, label)').evaluateAll((buttons) => {
    const range = document.createRange()
    const isBroken = (text: Text, start: number, length: number) => {
      range.setStart(text, start)
      range.setEnd(text, start + length)
      const pieces = [...range.getClientRects()].filter(({ width }) => width > 0.5)
      return new Set(pieces.map(({ top }) => Math.round(top))).size > 1
    }
    return buttons
      .flatMap((button) => [...button.childNodes])
      .filter((node) => node instanceof Text)
      .flatMap((text) =>
        [...text.data.matchAll(/\S+/g)]
          .filter(({ 0: word, index }) => isBroken(text, index, word.length))
          .map(([word]) => word),
      )
  })

/** A page with bars, as wide as the window up to this width, with the side margin of a phone. */
export const openBars = (page: Page, bars: string[], setting = '') =>
  openWithStyles(
    page,
    `${setting}<main style="display: grid; gap: 32px; grid-template-columns: minmax(0, 1fr); padding: 24px 16px">${bars.join('')}</main>`,
  )

/** Every bar with its look and its groups, and in each group the boxes of its buttons or segments. */
export const readBars = (page: Page) =>
  page.locator('.toolbar').evaluateAll((bars) => {
    const box = (element: Element) => {
      const { left, right, top, bottom } = element.getBoundingClientRect()
      return { name: element.textContent.trim(), left, right, top, bottom }
    }
    return bars.map((bar) => ({
      ...box(bar),
      name: bar.ariaLabel!,
      look: (/toolbar-(in-\w+)/.exec(bar.className)?.[1] ?? 'separate') as Look,
      groups: [...bar.querySelectorAll(':scope > .toolbar-group, :scope > .segmented-button')].map(
        (group) => ({
          ...box(group),
          touching: group.matches('.segmented-button'),
          buttons: [
            ...group.querySelectorAll(':scope > :is(.button-secondary, .toggle-button), .segment'),
          ].map(box),
        }),
      ),
    }))
  })

/** How far two boxes are apart in the direction in which they do not overlap. */
const distance = (one: Box, other: Box) =>
  Math.max(
    one.left - other.right,
    other.left - one.right,
    one.top - other.bottom,
    other.top - one.bottom,
  )

/** All pairs of a list. */
const pairs = <T>(list: T[]) =>
  list.flatMap((one, index) => list.slice(index + 1).map((other) => [one, other] as const))

/** Where an element and the first of its words begin, and how strong its frame is on each side. */
const readBelow = (element: Locator) =>
  element.evaluate((node) => {
    const words = document.createRange()
    words.selectNodeContents(node.querySelector('p')!)
    const { left, right, top } = node.getBoundingClientRect()
    const { borderTopWidth, borderTopColor } = getComputedStyle(node)
    return {
      box: { left, right, top },
      words: words.getBoundingClientRect().left,
      frame: [borderTopWidth, borderTopColor],
    }
  })

/**
 * A bar in a wide window: one height for all buttons, one row, and the distances that the page names. A field shares the
 * frame of the bar, and its text begins where the first button begins; any other content begins 16 px below the bar.
 *
 * @param page - The page.
 */
export async function checkToolbarRow(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1200, height: 700 })
  await openBars(page, [EDITOR, MESSAGE])
  for (const { groups, ...bar } of await readBars(page)) {
    const buttons = groups.flatMap((group) => group.buttons)
    expect(new Set(buttons.map(({ top }) => top)).size, 'one row').toBe(1)
    for (const { top, bottom } of buttons) expect(bottom - top).toBeCloseTo(44, 1)
    const [{ left, top, bottom }] = buttons
    expect([left - bar.left, top - bar.top, bar.bottom - bottom], 'room around them').toEqual([
      14, 14, 14,
    ])
    for (const { buttons: list } of groups)
      list.slice(1).forEach(({ left }, index) => {
        expect(left - list[index].right, 'inside a group').toBeCloseTo(8, 1)
      })
    groups.slice(1).forEach(({ buttons: [first] }, index) => {
      expect(first.left - groups[index].buttons.at(-1)!.right, 'between groups').toBeCloseTo(24, 1)
    })
  }
  const [editor, message] = await readBars(page)
  const field = await readBelow(page.locator('.field-input'))
  const { left, right, bottom } = editor
  expect(field.box, 'right below the bar, equally wide').toEqual({ left, right, top: bottom })
  const [first] = editor.groups[0].buttons
  expect(field.words, 'on one line with the first button').toBeCloseTo(first.left, 1)
  const content = await readBelow(page.locator('.demo-toolbar-content'))
  expect(content.box.top - message.bottom, 'content without a frame').toBeCloseTo(16, 1)
  expect(content.box.left).toBe(message.left)

  // With more contrast both lie in one frame, with a single line between them.
  await page.emulateMedia({ contrast: 'more' })
  const bar = page.locator('.toolbar').first()
  const [width, color] = (await readBelow(page.locator('.field-input'))).frame
  for (const side of ['top', 'left', 'right']) {
    await expect(bar).toHaveCSS(`border-${side}-width`, width)
    await expect(bar).toHaveCSS(`border-${side}-color`, color)
  }
  await expect(bar).toHaveCSS('border-bottom-width', '0px')
  expect((await readBars(page))[1], 'the frame takes no room').toEqual(message)
}

/**
 * How wide every group of every bar would be on one line, and how wide the room in its bar is: for a moment all bars are
 * so wide that nothing in them wraps, and nothing in them grows.
 */
const readNeeds = (page: Page) =>
  page.locator('.toolbar').evaluateAll((bars) => {
    const rooms = (bars as HTMLElement[]).map((bar) => {
      const { paddingLeft, paddingRight } = getComputedStyle(bar)
      return bar.clientWidth - Number.parseFloat(paddingLeft) - Number.parseFloat(paddingRight)
    })
    const style = document.createElement('style')
    style.textContent =
      'main { inline-size: 9000px } .toolbar > .toolbar-group.toolbar-group, .toolbar > .toolbar-group > * { flex-grow: 0 !important }'
    document.body.append(style)
    const needs = bars.map((bar) =>
      [...bar.querySelectorAll(':scope > .toolbar-group, :scope > .segmented-button')].map(
        (group) => group.getBoundingClientRect().width,
      ),
    )
    style.remove()
    return needs.map((widths, bar) => ({ widths, room: rooms[bar] }))
  })

/**
 * How large the buttons of each look are at least, how far they are apart from each other and from those of a group
 * beside theirs and of one below it, and how far from the edge of their bar. In blocks they share a line of 2 px. In one
 * frame, where distance alone divides the groups, they stand further apart beside each other: 40 px with words, and as
 * far as elsewhere with symbols alone and in a narrow window.
 */
const KEPT = {
  separate: { size: 44, inside: 8, beside: 24, below: 16, edge: 8 },
  'in-blocks': { size: 48, inside: -2, beside: 16, below: 16, edge: 8 },
  'in-frame': { size: 44, inside: 4, beside: 24, below: 12, edge: 6 },
}

/**
 * All bars in windows from 1200 to 320 px, with usual and large text, also with the text spacing of a reader: every
 * button is a target of 44 px inside its bar and as far from every other one as its look asks for, a group wraps only
 * where it is wider than the bar, and a block stays one rectangle then.
 *
 * @param page - The page.
 */
export async function checkToolbarWidths(page: Page): Promise<void> {
  for (const large of [false, true]) {
    const setting = large ? await withLargeText(page) : ''
    for (const spacing of ['', `<style>${TEXT_SPACING}</style>`]) {
      // Only in a window narrower than 20 rem may words break between letters, and only there does a bar leave out its
      // symbols. The style that enlarges the text in the other engines does not make such a window of 320 px: there the
      // bar with symbols is missing, and both settings together stop at 390 px.
      const bars = Object.values(BARS).filter((bar) => !setting || bar !== DOCUMENT)
      await openBars(page, bars, setting + spacing)
      for (const width of [1200, 768, 600, 480, 390, ...(setting && spacing ? [] : [320])]) {
        const where = `${width} px, ${large ? 'large' : 'usual'} text${spacing && ', text spacing'}`
        await page.setViewportSize({ width, height: 900 })
        const beyond = () => document.documentElement.scrollWidth - innerWidth
        expect(await page.evaluate(beyond), `no scrolling to the side, ${where}`).toBeLessThan(1)
        const needs = await readNeeds(page)
        for (const [index, { groups, look, ...bar }] of (await readBars(page)).entries()) {
          const kept = KEPT[look]
          const at = `${bar.name}, ${where}`
          const buttons = groups.flatMap((group, of) =>
            group.buttons.map((button) => ({ ...button, of, touching: group.touching })),
          )
          for (const { name, left, right, top, bottom, touching } of buttons) {
            const least = touching ? 44 : kept.size
            expect(Math.min(right - left, bottom - top), `${name}, ${at}`).toBeGreaterThan(
              least - 0.1,
            )
            const inside = [left - bar.left, bar.right - right, top - bar.top, bar.bottom - bottom]
            expect(Math.min(...inside), `${name} in its bar, ${at}`).toBeGreaterThan(
              kept.edge - 0.1,
            )
          }
          for (const [one, other] of pairs(buttons)) {
            if (one.of === other.of && one.touching) continue
            const isBeside = one.top < other.bottom && other.top < one.bottom
            const least = one.of === other.of ? kept.inside : isBeside ? kept.beside : kept.below
            expect(distance(one, other), `${one.name}, ${other.name}, ${at}`).toBeGreaterThan(
              least - 0.1,
            )
          }
          const { widths, room } = needs[index]
          for (const [of, group] of groups.entries()) {
            const [first, ...others] = group.buttons
            if (look === 'in-blocks' && !group.touching)
              for (const { left, right, top } of group.buttons) {
                const row = group.buttons.filter((button) => Math.abs(button.top - top) < 1)
                if (left === Math.min(...row.map((button) => button.left)))
                  expect(left, `a row of a block, ${at}`).toBeCloseTo(group.left, 0)
                if (right === Math.max(...row.map((button) => button.right)))
                  expect(right, `a row of a block, ${at}`).toBeCloseTo(group.right, 0)
              }
            // Rounded by at most a pixel where the browser places the bar between two of them.
            if (group.touching || widths[of] > room - 1) continue
            for (const { name, top } of others)
              expect(top, `${name} beside ${first.name}, ${at}`).toBeCloseTo(first.top, 0)
          }
        }
      }
    }
  }
}

/**
 * The segments of a calendar, whose words are short: beside the other groups where the row has room for them, else on a
 * row of their own, side by side on a phone, too, and stacked only in a row narrower than 17.5 rem.
 *
 * @param page - The page.
 */
export async function checkToolbarSegments(page: Page): Promise<void> {
  await openBars(page, [CALENDAR])
  for (const [width, row, beside] of [
    [1200, 'the same', true],
    [880, 'the same', true],
    [760, 'its own', true],
    [390, 'its own', true],
    [344, 'its own', true],
    [336, 'its own', false],
    [320, 'its own', false],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    const [{ groups }] = await readBars(page)
    const [first, , segments] = groups
    const [one, two, three] = segments.buttons
    if (row === 'the same') expect(one.top, `${width} px`).toBeCloseTo(first.buttons[0].top, 1)
    else expect(segments.left, `${width} px`).toBeCloseTo(first.left, 1)
    expect(two.top - one.top < 1 && three.top - two.top < 1, `beside each other, ${width}`).toBe(
      beside,
    )
    if (beside) expect(one.bottom - one.top).toBeCloseTo(44, 1)
  }

  // With two to four segments, of words alone, with symbols or of short words: they stack only where the whole bar is
  // too narrow, whose padding and transparent frame take 28 px.
  const kinds = [2, 3, 4].flatMap((count) =>
    [
      { words: ['Liste', 'Kalender', 'Karte', 'Tabelle'], icon: '', least: count * 160 },
      { words: ['Liste', 'Kalender', 'Karte', 'Tabelle'], icon: 'search', least: count * 168 },
      { words: ['Tag', 'Woche', 'Monat', 'Jahr'], icon: '', least: count * 92 + 4 },
    ].map((kind) => ({ ...kind, count })),
  )
  const bar = ({ words, icon, count }: (typeof kinds)[number], index: number) => {
    const segments = words.slice(0, count).map((word) => {
      const input = `<input class="segment-control" type="radio" name="n${index}">`
      return `<label class="segment">${input}${icon && `<span class="icon icon-${icon}" aria-hidden="true"></span>`}${word}</label>`
    })
    const short = words.includes('Tag') ? ' segmented-button-short-words' : ''
    return `<div class="toolbar" role="group" aria-label="Termine"><div class="toolbar-group"><button type="button" class="button-secondary">Drucken</button></div><fieldset class="segmented-button${short}" role="radiogroup"><legend class="visually-hidden">Ansicht</legend>${segments.join('')}</fieldset></div>`
  }
  await openBars(page, kinds.map(bar))
  for (let width = 340; width <= 1000; width += 20) {
    await page.setViewportSize({ width, height: 900 })
    const bars = await readBars(page)
    for (const [index, { words, icon, least, count }] of kinds.entries()) {
      const { groups, left, right } = bars[index]
      const tops = groups[1].buttons.map(({ top }) => Math.round(top))
      const kind = `${count} segments, ${words[0]}, ${icon || 'words'}, ${width} px`
      expect(new Set(tops).size === 1, kind).toBe(right - left - 28 >= least)
    }
  }
}

/** Where a popover stands beside its button. */
const readReason = (popover: Locator) =>
  popover.evaluate((node) => {
    const button = node.previousElementSibling!.getBoundingClientRect()
    const { left, top } = node.getBoundingClientRect()
    return { below: top - button.bottom, fromStart: left - button.left }
  })

/**
 * A gray button changes nothing, keeps the focus and says why in a popover right at it, in whatever way somebody presses
 * it: with a click, a double click, the space bar or the Enter key, also a held one. An empty line for screen readers
 * takes the reason, too, and gives it back as the popover goes: with the Escape key, a click, also on the popover, and
 * as soon as the focus moves on. Nothing in the bar or below it moves. Whatever else a script of the page does when a
 * button is pressed, does not happen. The other buttons do what they do.
 *
 * @param page - The page.
 */
export async function checkToolbarReason(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1200, height: 700 })
  await openBars(page, [
    SAMPLE,
    '<p id="content">Der Inhalt <a id="after" href="#content">Danach</a></p>',
    ...SCRIPTS,
    `<script>
      const pressed = []
      for (const button of document.querySelectorAll('.toolbar :is(button, input)'))
        button.addEventListener('click', () => pressed.push(button.type))
      for (const input of document.querySelectorAll('.toolbar input'))
        input.addEventListener('change', () => pressed.push('change'))
    </script>`,
  ])
  const pressed = () => page.evaluate('pressed.splice(0)')
  const [before] = await readBars(page)
  const contentTop = () =>
    page.locator('#content').evaluate((node) => node.getBoundingClientRect().top)
  const top = await contentTop()
  const said = page.locator('.toolbar > [role="status"]')

  for (const [button, reason] of [
    [page.getByRole('button', { name: 'Wiederholen' }), 'Es gibt nichts zu wiederholen.'],
    [page.getByRole('checkbox', { name: 'Fett' }), 'Überschriften sind immer fett.'],
  ] as const) {
    const popover = page.locator('.popover-reason', { hasText: reason })
    await expect(popover).toBeHidden()
    await expect(said).toBeEmpty()
    const ways: [string, () => Promise<void>][] = [
      // Playwright waits until a button is available, and this one is not.
      ['a click', () => button.click({ force: true })],
      ['a double click', () => button.dblclick({ force: true })],
      ['the space bar', () => button.press('Space')],
      ['the Enter key', () => button.press('Enter')],
      ['a held Enter key', () => button.focus().then(() => holdEnter(page))],
    ]
    for (const [way, press] of ways) {
      const where = `${reason} ${way}`
      await press()
      await expect(popover, where).toBeVisible()
      await drawn(page)
      await expect(popover, `${where}, still open`).toBeVisible()
      await expect(said, `${where}, for screen readers`).toHaveText(reason)
      if (await button.evaluate((node) => node instanceof HTMLInputElement))
        await expect(button, where).toBeChecked()
      expect(await pressed(), `${where}, other scripts`).toEqual([])
      const place = await readReason(popover)
      expect(place.below, `${where}, below its button`).toBeCloseTo(8, 0)
      expect(place.fromStart, `${where}, at its start`).toBeCloseTo(0, 0)
      expect((await readBars(page))[0], `${where}, the bar`).toEqual(before)
      expect(await contentTop(), `${where}, the content`).toBe(top)
      if (way.includes('click')) {
        // A click beside it closes it, and so does one on the reason itself, below which another button may lie.
        if (way === 'a click') await popover.click()
        else await page.mouse.click(1100, 600)
        await expect(popover, `${where}, and another click`).toBeHidden()
      } else {
        await expect(button, where).toBeFocused()
        await page.keyboard.press('Escape')
        await expect(popover, `${where}, the Escape key`).toBeHidden()
        await expect(button, `${where}, the Escape key`).toBeFocused()
      }
      await expect(said, `${where}, closed`).toBeEmpty()
    }
    const heard = await said.evaluateHandle((line) => {
      const words: string[] = []
      const note = () => line.textContent && words.push(line.textContent)
      new MutationObserver(note).observe(line, { childList: true })
      return words
    })
    await button.press('Space')
    await expect(popover).toBeVisible()
    // Pressed again later, it still says why, also to screen readers. Right after it has opened, the script of the
    // popover ignores every press.
    await page.waitForTimeout(600)
    await button.press('Space')
    await drawn(page)
    await expect(popover, `${reason} Pressed again.`).toBeVisible()
    await expect.poll(() => heard.jsonValue(), 'after both presses').toEqual([reason, reason])
    await page.locator('#after').focus()
    await expect(popover, `${reason} The focus has moved on.`).toBeHidden()
    await expect(said).toBeEmpty()
  }

  // One reason goes as another one comes.
  await page.getByRole('button', { name: 'Wiederholen' }).click({ force: true })
  await page.getByRole('checkbox', { name: 'Fett' }).click({ force: true })
  await expect(page.locator('.popover:popover-open')).toHaveText('Überschriften sind immer fett.')
  await expect(said).toHaveText('Überschriften sind immer fett.')
  // Some browsers give a button no focus after a click, so nothing but the click tells that people have gone on.
  await page.getByRole('button', { name: 'Rückgängig' }).dispatchEvent('click')
  await expect(page.locator('.popover:popover-open')).toHaveCount(0)
  expect(await pressed()).toEqual(['button'])

  // What can do something, does it, once per press.
  const heading = page.getByRole('checkbox', { name: 'Überschrift' })
  for (const [press, isOn] of [
    [() => heading.click(), false],
    [() => heading.press('Space'), true],
    [() => heading.press('Enter'), false],
  ] as const) {
    await press()
    await expect(heading).toBeChecked({ checked: isOn })
    expect(await pressed()).toEqual(['checkbox', 'change'])
  }
  await page.getByRole('button', { name: 'Rückgängig' }).press('Enter')
  expect(await pressed()).toEqual(['button'])
}

/**
 * The reason stands right at its button, wherever that is in the window and whichever way the text runs: 8 px below it,
 * or above it where there is no room; from its start on, or up to the edge of the window where that leaves too little
 * room. It is as wide as its words, and none of its lines is shorter than it has to be.
 *
 * @param page - The page.
 */
export async function checkReasonPlaces(page: Page): Promise<void> {
  const faults: string[] = []
  await openBars(page, ['', ...SCRIPTS])
  for (const [width, height] of [
    [1280, 800],
    [390, 700],
    [320, 480],
  ] as const) {
    await page.setViewportSize({ width, height })
    faults.push(
      ...(await page.evaluate(async () => {
        const found: string[] = []
        const main = document.querySelector('main')!
        await document.fonts.ready
        const places = ['ltr', 'rtl'].flatMap((dir) =>
          ['top', 'bottom'].flatMap((side) =>
            ['left: 24px', 'left: 45%', 'right: 24px'].flatMap((beside) =>
              [
                'Alles ist gespeichert.',
                'Diese Überschrift ist die erste der Seite. Sie bleibt auf der obersten Stufe, damit die Reihenfolge stimmt.',
              ].map((reason) => ({ dir, side, beside, reason })),
            ),
          ),
        )
        for (const { dir, side, beside, reason } of places) {
          document.documentElement.dir = dir
          main.innerHTML = `<div class="toolbar" role="group" aria-label="Text gestalten" style="position: fixed; margin: 0; ${side}: 24px; ${beside}"><div class="toolbar-group"><button type="button" class="button-secondary" aria-disabled="true" aria-describedby="grund">Ab</button><div class="popover popover-reason" id="grund" popover>${reason}</div></div><p class="visually-hidden" role="status"></p></div>`
          const button = main.querySelector('button')!
          button.click()
          for (let frame = 0; frame < 2; frame += 1) await new Promise(requestAnimationFrame)
          const popover = document.querySelector('.popover-reason:popover-open')
          const say = (fault: string) =>
            found.push(`${innerWidth} px, ${dir}, ${side}, ${beside}, „${reason}“: ${fault}`)
          if (!popover) {
            say('not open')
            continue
          }
          const from = button.getBoundingClientRect()
          const at = popover.getBoundingClientRect()
          const gap = side === 'top' ? at.top - from.bottom : from.top - at.bottom
          if (Math.abs(gap - 8) > 0.6) say(`${gap} px from its button`)
          const [ahead, behind] = [at.left, innerWidth - at.right]
          const [first, last] = dir === 'ltr' ? [ahead, behind] : [behind, ahead]
          if (Math.min(ahead, behind) < 7.5) say(`${ahead} and ${behind} px from the edges`)
          const start = dir === 'ltr' ? from.left : innerWidth - from.right
          const fromStart = Math.abs(first - start) < 0.6
          if (Math.min(from.right, at.right) - Math.max(from.left, at.left) < 20)
            say('beside its button')
          const words = document.createRange()
          words.selectNodeContents(popover)
          const lines = new Set([...words.getClientRects()].map(({ top }) => Math.round(top))).size
          const room = at.width - words.getBoundingClientRect().width - 36
          const isShort = reason.length < 40
          if (isShort && (room > 1 || lines > 1)) say(`${lines} lines, ${room} px free`)
          // Words that take several lines get all the width there is: 20 rem, or the window without its margins.
          const widest = Math.min(320, innerWidth - 2 * last)
          if (!isShort && at.width < widest - 1) say(`${at.width} px wide`)
          // It leaves the start of its button only where the window ends.
          if (!fromStart && start + at.width < innerWidth - last - 1) say('not from its start on')
        }
        return found
      })),
    )
  }
  expect(faults).toEqual([])
}

/**
 * Whoever presses a button that is out of view, as the keys of an editor do, sees the reason at the upper edge of the
 * window, also where only a part of the page scrolls. Pressed in view, it stands at its button. That holds as well while
 * the reason is open from the last time, whose place some browsers would keep.
 *
 * @param page - The page.
 */
export async function checkReasonInView(page: Page): Promise<void> {
  const room = '<div style="block-size: 1600px"></div>'
  const reason = page.locator('.popover-reason:popover-open')
  for (const setting of ['', SCROLLING_MAIN])
    for (const [width, dir] of [
      [1280, 'ltr'],
      [390, 'ltr'],
      [1280, 'rtl'],
    ] as const) {
      const where = `${width} px, ${dir}, ${setting ? 'a part of the page' : 'the page'} scrolls`
      await page.setViewportSize({ width, height: 700 })
      // Where the bar stands in the window each time. In the lower part of it the reason opens above its button.
      for (const tops of [
        [-900, 200, 900, 200],
        [600, 900, 600, -900],
      ]) {
        await openBars(page, [room, SAMPLE, room, ...SCRIPTS], setting)
        await page.evaluate((dir) => (document.documentElement.dir = dir), dir)
        for (const top of tops) {
          const when = `${where}, the bar at ${top} px, in ${tops}`
          await page.evaluate((top) => {
            const bar = document.querySelector('.toolbar')!
            for (const part of [document.scrollingElement!, bar.closest('main')!])
              part.scrollBy({ top: bar.getBoundingClientRect().top - top, behavior: 'instant' })
          }, top)
          await drawn(page)
          await page.evaluate("showReason(document.querySelector('.toolbar input[aria-disabled]'))")
          await drawn(page)
          await expect(reason, when).toHaveText('Überschriften sind immer fett.')
          await expect(reason, when).toBeInViewport({ ratio: 1 })
          const place = await reason.evaluate((node) => {
            const button = node.previousElementSibling!.getBoundingClientRect()
            const { left, right, top, bottom } = node.getBoundingClientRect()
            const isBack = getComputedStyle(node).direction === 'rtl'
            return {
              start: isBack ? document.documentElement.clientWidth - right : left,
              top,
              gap: Math.max(top - button.bottom, button.top - bottom),
            }
          })
          if (Math.abs(top) === 900) expect(place, when).toMatchObject({ top: 20, start: 20 })
          else expect(place.gap, when).toBeCloseTo(8, 0)
        }
      }
    }
}

/**
 * Whoever writes stays in the text while they click in the bar, in a field and in an editor: on a button, right beside
 * one, and on the words of a setting in a popover, which still changes. The marked words stay marked, and what people
 * type arrives there. The reason of a gray button goes with the next letter.
 *
 * @param page - The page.
 */
export async function checkToolbarWriting(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1200, height: 700 })
  const text = 'Vier Äpfel und Zimt'
  const settings = `<div class="toolbar" role="group" aria-label="Ansicht"><div class="toolbar-group"><button type="button" class="button-secondary popover-button" popovertarget="ansicht">Ansicht</button><div class="popover" popover role="group" aria-label="Ansicht" id="ansicht"><label class="switch"><input class="switch-control" type="checkbox" role="switch">Linien</label></div></div></div>`
  await openBars(page, [
    settings,
    `<div>${SAMPLE}<textarea class="field-input" rows="3" aria-label="Rezept">${text}</textarea></div>`,
    `<div class="field-input" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Notiz">${text}</div>`,
    ...SCRIPTS,
  ])
  const reason = page.locator('.popover-reason', { hasText: 'nichts zu wiederholen' })
  const heading = page.getByRole('checkbox', { name: 'Überschrift' })
  const bar = page.getByRole('group', { name: 'Text gestalten' })
  const misses = await bar.evaluate((node) => {
    const box = (part: Element) => part.getBoundingClientRect()
    const [undo, redo] = [...node.querySelectorAll('button')].map(box)
    return {
      'between two buttons': [(undo.right + redo.left) / 2, undo.top + 20],
      'below a button': [undo.left + 20, undo.bottom + 3],
      'at the edge of the bar': [box(node).left + 4, box(node).top + 4],
      'at the end of the bar': [box(node).right - 20, box(node).top + 20],
    }
  })
  for (const name of ['Rezept', 'Notiz']) {
    const place = page.getByRole('textbox', { name })
    const marked = () =>
      place.evaluate((node) =>
        node instanceof HTMLTextAreaElement
          ? node.value.slice(node.selectionStart, node.selectionEnd)
          : getSelection()!.toString(),
      )
    const written = () =>
      place.evaluate((node) =>
        node instanceof HTMLTextAreaElement ? node.value : node.textContent,
      )
    await place.focus()
    await page.keyboard.press('ControlOrMeta+a')
    expect(await marked(), name).toBe(text)
    const wasOn = await heading.isChecked()
    await bar.getByText('Überschrift', { exact: true }).click()
    await expect(heading, name).toBeChecked({ checked: !wasOn })
    await expect(place, name).toBeFocused()
    expect(await marked(), `${name}, after a click in the bar`).toBe(text)
    for (const [where, [x, y]] of Object.entries(misses)) {
      await page.mouse.click(x, y)
      await expect(place, `${name}, a click ${where}`).toBeFocused()
      expect(await marked(), `${name}, a click ${where}`).toBe(text)
    }

    await page.getByRole('button', { name: 'Ansicht' }).click()
    const lines = page.getByRole('switch', { name: 'Linien' })
    const hadLines = await lines.isChecked()
    // The script of the popover takes a click that follows its opening or another one at once for a double click.
    await page.waitForTimeout(600)
    await page.getByText('Linien').click()
    await expect(lines, `${name}, a click on the words of a setting`).toBeChecked({
      checked: !hadLines,
    })
    await expect(page.locator('#ansicht'), `${name}, for the next setting`).toBeVisible()
    expect(await marked(), `${name}, after a setting`).toBe(text)
    await page.keyboard.press('Escape')
    await expect(page.locator('#ansicht')).toBeHidden()
    await page.waitForTimeout(600)

    await page.getByRole('button', { name: 'Wiederholen' }).click({ force: true })
    await expect(reason, name).toBeVisible()
    await expect(place, name).toBeFocused()
    await page.keyboard.type('Zimt')
    await expect(reason, `${name}, with the next letter`).toBeHidden()
    expect(await written(), name).toBe('Zimt')
  }

  // A text that stands in the bar itself, such as one in a dialog behind the button that opens it, takes the pointer.
  await bar.evaluate((node) =>
    node.insertAdjacentHTML(
      'beforeend',
      '<dialog class="dialog" aria-label="Bild einfügen"><textarea class="field-input" aria-label="Alternativtext">Vier Äpfel und Zimt</textarea></dialog>',
    ),
  )
  await bar.locator('dialog').evaluate((dialog: HTMLDialogElement) => dialog.showModal())
  const description = page.getByRole('textbox', { name: 'Alternativtext' })
  await description.press('ControlOrMeta+End')
  await description.click({ position: { x: 14, y: 20 } })
  const caret = await description.evaluate((node: HTMLTextAreaElement) => node.selectionStart)
  expect(caret, 'at the click').toBeLessThan(2)
  await bar.locator('dialog').evaluate((dialog: HTMLDialogElement) => dialog.close())

  // While nobody writes, a click in the bar moves the focus as everywhere.
  await heading.focus()
  await page.evaluate(() =>
    addEventListener('mousedown', ({ defaultPrevented }) =>
      Object.assign(window, { isHeld: defaultPrevented }),
    ),
  )
  await bar.getByText('Überschrift', { exact: true }).click()
  expect(await page.evaluate('isHeld')).toBe(false)
}

/**
 * Presses a control as a program does with which people dictate or use a switch, through the accessibility interface of
 * the system: the control takes the focus, and all of it happens within one task. Chromium presses the control and
 * Firefox its label, which hands the click on (measured on 2026-12-26 with the interface of Linux).
 */
export const pressFromOutside = (control: Locator, through: 'control' | 'label') =>
  control.evaluate((node: HTMLInputElement | HTMLButtonElement, way) => {
    const click = (target: HTMLElement) => {
      for (const type of ['mousedown', 'mouseup'])
        target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }))
      target.click()
    }
    const label = way === 'label' && node.closest('label')
    if (!label) {
      node.focus()
      return click(node)
    }
    // The browser gives the control the focus after the click on its label and before it hands that click on.
    label.addEventListener('click', ({ target }) => target === label && node.focus(), {
      once: true,
    })
    click(label)
  }, through)

/**
 * Whoever dictates and names a button stays in the text, too: the next words replace the marked ones. Because the focus
 * does not stay on a toggle button then, the line for screen readers says whether it is on, as after a click with a
 * mouse. A setting in a popover keeps the focus, or the popover would close. A press on the keyboard leaves the focus on
 * the button, whose state a screen reader says by itself, and the line stays empty.
 *
 * @param page - The page.
 */
export async function checkToolbarDictation(page: Page): Promise<void> {
  const text = 'Vier Äpfel und Zimt'
  const setting = `<div class="toolbar-group"><button type="button" class="button-secondary popover-button" popovertarget="ansicht">Ansicht</button><div class="popover" popover role="group" aria-label="Ansicht" id="ansicht"><label class="switch"><input class="switch-control" type="checkbox" role="switch">Linien</label></div></div>`
  await openBars(page, [
    `<div>${SAMPLE.replace('<p class="visually-hidden"', `${setting}$&`)}<textarea class="field-input" rows="3" aria-label="Rezept"></textarea></div>`,
    '<div class="field-input" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Notiz"></div>',
    ...SCRIPTS,
  ])
  const heading = page.getByRole('checkbox', { name: 'Überschrift' })
  const redo = page.getByRole('button', { name: 'Wiederholen' })
  const said = page.locator('.toolbar > [role="status"]')
  const isWebKit = page.context().browser()!.browserType().name() === 'webkit'
  const state = async () => ((await heading.isChecked()) ? 'eingeschaltet' : 'ausgeschaltet')
  for (const name of ['Rezept', 'Notiz']) {
    const place = page.getByRole('textbox', { name })
    const write = () =>
      place.evaluate((node, words) => {
        if (node instanceof HTMLTextAreaElement) {
          node.value = words
          node.focus()
          return node.setSelectionRange(5, 10)
        }
        node.textContent = words
        ;(node as HTMLElement).focus()
        getSelection()!.setBaseAndExtent(node.firstChild!, 5, node.firstChild!, 10)
      }, text)
    // The engine of Safari forgets the marked words of an element that is nothing but editable.
    const isForgotten = name === 'Notiz' && isWebKit
    const typeOver = async (where: string) => {
      await expect(place, where).toBeFocused()
      await page.keyboard.type('Birnen')
      const written = await place.evaluate((node) =>
        node instanceof HTMLTextAreaElement ? node.value : node.textContent,
      )
      if (isForgotten) expect(written, where).toContain('Birnen')
      else expect(written, where).toBe('Vier Birnen und Zimt')
    }
    // A program that people speak to presses the control itself, in Firefox its label. In the engine of Safari the
    // control gets the focus only after a click on its label, and nobody presses that one there.
    for (const through of ['control', ...(isWebKit ? [] : ['label'])] as ('control' | 'label')[]) {
      const where = `${name}, through its ${through}`
      await write()
      const before = await state()
      await pressFromOutside(heading, through)
      expect(await state(), where).not.toBe(before)
      await typeOver(where)
      await expect(said, where).toHaveText(`„Überschrift“ ist ${await state()}.`)
    }
    await write()
    await pressFromOutside(redo, 'control')
    await expect(page.locator('.popover-reason:popover-open'), name).toBeVisible()
    await expect(said, name).toHaveText('Es gibt nichts zu wiederholen.')
    await typeOver(`${name}, a gray button`)
    await expect(said, `${name}, gone with the popover`).toBeEmpty()

    await write()
    await heading.click()
    await typeOver(`${name}, with a mouse`)
    await expect(said, `${name}, with a mouse`).toHaveText(`„Überschrift“ ist ${await state()}.`)

    await write()
    await page.getByRole('button', { name: 'Ansicht' }).click()
    // The script of the popover takes a click that follows its opening at once for the second one of a double click.
    await page.waitForTimeout(600)
    const lines = page.getByRole('switch', { name: 'Linien' })
    const hadLines = await lines.isChecked()
    await pressFromOutside(lines, 'control')
    await expect(lines, name).toBeChecked({ checked: !hadLines })
    await expect(page.locator('#ansicht'), `${name}, still open`).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#ansicht')).toBeHidden()

    // With the keyboard: the focus moves in one task and the press comes in another one.
    await write()
    await heading.focus()
    await expect(said, name).toBeEmpty({ timeout: 7000 })
    await page.keyboard.press('Space')
    await expect(heading, `${name}, with the keyboard`).toBeFocused()
    await page.waitForTimeout(400)
    // Asked once: any sentence would be gone after five seconds.
    expect(await said.textContent(), `${name}, with the keyboard`).toBe('')
  }
}

/**
 * The example that people can use, on the page itself: a button that has nothing left to do turns gray, keeps the focus
 * and says why, also to screen readers, „Rückgängig“ and „Wiederholen“ say to them what has changed, and no button moves.
 *
 * @param page - The page.
 */
export async function checkToolbarExample(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/komponenten/toolbar')
  await untilScriptsHaveRun(page)
  const example = page.locator('.example-with-script .example-stage')
  const [undo, redo] = ['Rückgängig', 'Wiederholen'].map((name) =>
    example.getByRole('button', { name }),
  )
  const [heading, bold] = ['Überschrift', 'Fett'].map((name) =>
    example.getByRole('checkbox', { name }),
  )
  const line = example.getByText('Apfelkuchen vom Blech')
  const element = () => line.evaluate((node) => node.localName)
  const said = example.getByRole('status')
  const places = () =>
    example.locator('.toolbar :is(button, label)').evaluateAll((buttons) => {
      const { left, top } = buttons[0].getBoundingClientRect()
      return buttons.map((button) => {
        const box = button.getBoundingClientRect()
        return [box.left - left, box.top - top, box.width, box.height].map(Math.round)
      })
    })
  await undo.scrollIntoViewIfNeeded()
  const before = await places()

  const reasons = example.locator('.popover-reason:popover-open')
  for (const away of [
    () => redo.focus(),
    () => example.getByText('Zimt').click(),
    // As from a screen reader or by voice: without a pointer and without the focus.
    () => example.getByText('Zimt').evaluate((words: HTMLElement) => words.click()),
    () => reasons.click(),
    () => page.keyboard.press('Escape'),
  ]) {
    await undo.press('Enter')
    await expect(reasons).toHaveText('Es gibt nichts rückgängig zu machen.')
    await expect(said).toHaveText('Es gibt nichts rückgängig zu machen.')
    await expect(undo).toBeFocused()
    await away()
    await expect(reasons, `gone after ${away}`).toHaveCount(0)
    await expect(said, `gone after ${away}`).toBeEmpty()
  }

  await undo.press('Enter')
  await heading.click()
  await expect(heading).toBeChecked()
  await expect(reasons).toHaveCount(0)
  expect(await element()).toBe('h4')
  await expect(said).toBeEmpty()
  await expect(bold, 'headings are bold').toBeChecked()
  await bold.press('Space')
  await expect(reasons).toHaveText('Überschriften sind immer fett.')
  await expect(bold).toBeChecked()
  await expect(bold).toBeFocused()

  await undo.press('Enter')
  await expect(said).toHaveText('„Überschrift“ ist wieder ausgeschaltet.')
  await expect(heading).not.toBeChecked()
  await expect(bold).not.toBeChecked()
  expect(await element()).toBe('p')
  await expect(undo, 'nothing left to undo').toHaveAttribute('aria-disabled', 'true')
  await expect(undo).toBeFocused()

  await redo.press('Enter')
  await expect(said).toHaveText('„Überschrift“ ist wieder eingeschaltet.')
  await expect(redo, 'nothing left to repeat').toBeFocused()
  await redo.press('Enter')
  await expect(reasons).toHaveText('Es gibt nichts zu wiederholen.')
  await expect(said).toHaveText('Es gibt nichts zu wiederholen.')

  await heading.focus()
  await holdEnter(page)
  await expect(heading, 'once, however long the key is held').not.toBeChecked()
  await bold.press('Enter')
  await expect(bold).toBeChecked()
  expect(await element()).toBe('strong')
  await undo.click()
  await expect(said).toHaveText('„Fett“ ist wieder ausgeschaltet.')
  expect(await places(), 'no button has moved').toEqual(before)
}

/**
 * Nothing in a bar moves when something in it is switched on or becomes unavailable, also for people who see the check
 * marks because their device asks for more contrast.
 *
 * @param page - The page.
 */
export async function checkToolbarStandsStill(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 900 })
  for (const contrast of ['no-preference', 'more'] as const) {
    await page.emulateMedia({ contrast })
    await openBars(page, [EDITOR, BLOCKS, FRAME, SYMBOLS])
    const before = await readBars(page)
    await page.locator('main').evaluate((bars) => {
      for (const input of bars.querySelectorAll<HTMLInputElement>('input'))
        input.checked = !input.checked
      for (const button of bars.querySelectorAll('button, input'))
        if (button.ariaDisabled) button.removeAttribute('aria-disabled')
        else button.setAttribute('aria-disabled', 'true')
    })
    expect(await readBars(page), `contrast: ${contrast}`).toEqual(before)
  }
}
