/**
 * Toolbar as a component (docs/komponenten/toolbar.md, D-106).
 *
 * What has to work in every engine stands in toolbar.ts: rows, groups, targets, segments, gray buttons with the reason
 * in a popover and its places, people who write or dictate while they press a button, and the example that people can
 * use; and in toolbar-looks.ts: the measures of single buttons, of blocks and of one frame, and what blocks need whose
 * buttons share their lines. Here stand what assistive technology gets, also of symbols alone, the keys, the colors of
 * every look as they are painted in every mode, the button whose reason is open, a field right below the bar with its
 * hint and its whole focus ring, a narrow window with large text, the pictures of the page, a popover with settings
 * inside the bar, contrast themes and paper.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio, shownAt } from './contrast'
import { comparePhones } from './phone-picture'
import { setTextSize } from './reader-settings'
import { openWithStyles, untilReady } from './samples'
import {
  BLOCKS,
  brokenWords,
  CALENDAR,
  checkReasonInView,
  checkReasonPlaces,
  checkToolbarDictation,
  checkToolbarExample,
  checkToolbarReason,
  checkToolbarRow,
  checkToolbarSegments,
  checkToolbarStandsStill,
  checkToolbarWidths,
  checkToolbarWriting,
  DOCUMENT,
  EDITOR,
  FRAME,
  inLook,
  MESSAGE,
  openBars,
  PHONES,
  REASON,
  SAMPLE,
  SCRIPTS,
  SYMBOLS,
  withLabels,
} from './toolbar'
import {
  checkLineBetween,
  checkNamesInBar,
  checkToolbarBlocks,
  checkSymbolsAlone,
  checkToolbarFrame,
  checkToolbarLooks,
} from './toolbar-looks'

test('the buttons of a bar are equally high and stand in groups', ({ page }) =>
  checkToolbarRow(page))

test('whole groups wrap, and every button stays a target inside its bar', ({ page }) =>
  checkToolbarWidths(page))

test('the segments of a bar stand side by side where they have room', ({ page }) =>
  checkToolbarSegments(page))

test('single buttons, blocks and one frame have the measures and the ends of the page', ({
  page,
}) => checkToolbarLooks(page))

test('a symbol without a word stands in the middle of its button as people see it', ({ page }) =>
  checkSymbolsAlone(page))

test('in blocks every button keeps its target, its whole focus ring and its strong frame', ({
  page,
}) => checkToolbarBlocks(page))

test('in one frame every button keeps its whole focus ring, and segments stand clear of the line', ({
  page,
}) => checkToolbarFrame(page))

test('the name of a symbol shows under a pointer and goes while somebody writes and as a reason opens', ({
  page,
}) => checkNamesInBar(page))

test('in blocks a line divides two buttons that are on, also in a contrast theme', async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await checkLineBetween(page, true)
})

test('a gray button keeps the focus, changes nothing and says why', ({ page }) =>
  checkToolbarReason(page))

test('the reason stands at its button and is as wide as its words', ({ page }) =>
  checkReasonPlaces(page))

test('the reason of a gray button shows at the top where the button is out of view', ({ page }) =>
  checkReasonInView(page))

test('the reason of a button out of view shows in an enlarged page, too', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 820, height: 1000 } })
  const page = await context.newPage()
  const session = await context.newCDPSession(page)
  await openBars(page, [SAMPLE, ...SCRIPTS])
  // Both fingers part in the lower half of the window, on the side away from the button.
  await session.send('Input.synthesizePinchGesture', { x: 700, y: 900, scaleFactor: 2 })
  await expect.poll(() => page.evaluate(() => visualViewport!.scale)).toBeGreaterThan(1.8)
  const places = await page.evaluate(() => {
    const button = document.querySelector('.toolbar input[aria-disabled]')!
    ;(window as any).showReason(button)
    const { offsetLeft, offsetTop } = visualViewport!
    const reason = document.querySelector('.popover-reason:popover-open')!
    const [shown, from] = [reason, button].map((part) => part.getBoundingClientRect())
    return {
      isButtonOut: from.bottom < offsetTop,
      left: shown.left - offsetLeft,
      top: shown.top - offsetTop,
    }
  })
  expect(places.isButtonOut).toBe(true)
  expect(places.left).toBeCloseTo(20, 0)
  expect(places.top).toBeCloseTo(20, 0)
  await context.close()
})

test('whoever writes stays in the text while they click in the bar', ({ page }) =>
  checkToolbarWriting(page))

test('whoever dictates and names a button stays in the text, too', ({ page }) =>
  checkToolbarDictation(page))

test('people can try gray buttons on the page', ({ page }) => checkToolbarExample(page))

test('nothing moves when something in a bar changes', ({ page }) => checkToolbarStandsStill(page))

test('assistive technology gets a named group, its buttons and every reason', async ({ page }) => {
  await openBars(page, [SAMPLE])
  const [bar] = await accessibleElements(page, '.toolbar')
  expect(bar).toMatchObject({ role: 'group', name: 'Text gestalten', description: '' })
  const buttons = await accessibleElements(page, '.toolbar :is(button, input)')
  expect(buttons.map(({ role, name, description }) => [role, name, description])).toEqual([
    ['button', 'Rückgängig', ''],
    ['button', 'Wiederholen', 'Es gibt nichts zu wiederholen.'],
    ['checkbox', 'Überschrift', ''],
    ['checkbox', 'Fett', 'Überschriften sind immer fett.'],
  ])
  expect(buttons.map(({ state }) => state('disabled'))).toEqual(['false', 'true', 'false', 'true'])
})

test('assistive technology gets the names of symbols that stand alone', async ({ page }) => {
  await openBars(page, [SYMBOLS])
  const buttons = await accessibleElements(page, '.toolbar :is(button, input)')
  expect(buttons.map(({ role, name }) => [role, name])).toEqual([
    ['button', 'Rückgängig'],
    ['button', 'Wiederholen'],
    ['checkbox', 'Überschrift'],
    ['checkbox', 'Fett'],
    ['button', 'Verlinken'],
    ['checkbox', 'Liste'],
    ['checkbox', 'Nummerierung'],
  ])
})

test('every button is a stop of the Tab key, also one that is not available', async ({ page }) => {
  await openBars(page, [SAMPLE, '<p><a href="/">Danach</a></p>'])
  const focused = () =>
    page.evaluate(() => {
      const element = document.activeElement!
      return (element.closest('label') ?? element).textContent.trim()
    })
  const stops: string[] = []
  for (let stop = 0; stop < 5; stop += 1) {
    await page.keyboard.press('Tab')
    stops.push(await focused())
  }
  expect(stops).toEqual(['Rückgängig', 'Wiederholen', 'Überschrift', 'Fett', 'Danach'])

  // Whoever undoes until nothing is left keeps the place.
  const undo = page.getByRole('button', { name: 'Rückgängig' })
  await undo.focus()
  await undo.evaluate((button) => button.setAttribute('aria-disabled', 'true'))
  await expect(undo).toBeFocused()
})

/** The bar with a toggle button that is not available, which is off here. */
const GRAY_AND_OFF = REASON.replace(' checked aria-disabled', ' aria-disabled')

/** Bars in one frame, whose buttons have none of their own. */
const FRAMED = [FRAME, inLook(GRAY_AND_OFF, 'in-frame')]

/** What the window shows at a place in a button, right inside its frame, and in the bar and the page beside it. */
async function readSurfaces(page: Page) {
  const places = await page.locator('.toolbar').evaluate((bar) => {
    const { left, bottom } = bar.getBoundingClientRect()
    const inside = [...bar.querySelectorAll('.button-secondary, .toggle-button, .segment')].map(
      (button) => {
        const { left: x, top, height } = button.getBoundingClientRect()
        return { x: x + 5, y: top + height / 2 }
      },
    )
    // Between the line of the bar and its first button, which begins 6 px from the edge in one frame.
    return [{ x: left - 6, y: bottom - 6 }, { x: left + 4, y: bottom - 4 }, ...inside]
  })
  const [surface, bar, ...buttons] = await shownAt(page, places)
  return { surface, bar, buttons }
}

/** Words and frames of all buttons in a bar, as computed. */
const readLines = (page: Page) =>
  page.locator('.toolbar :is(.button-secondary, .toggle-button, .segment)').evaluateAll((buttons) =>
    buttons.map((button) => {
      const { color, borderTopColor } = getComputedStyle(button)
      return { word: color, frame: borderTopColor }
    }),
  )

const contrast = (one: string, other: string) => ratio(luminance(one), luminance(other))

const NONE = 'rgba(0, 0, 0, 0)'

for (const colorScheme of ['light', 'dark'] as const)
  for (const more of ['no-preference', 'more'] as const)
    test(`the buttons stand on the color of the page, a gray one on that of the bar, ${colorScheme}, contrast: ${more}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, contrast: more })
      const roles = (names: string[]) =>
        computed(
          page,
          names.map((name) => `var(--dbf-color-role-${name})`),
        )
      for (const bar of [EDITOR, CALENDAR, REASON, GRAY_AND_OFF, BLOCKS, ...FRAMED, SYMBOLS]) {
        await openBars(page, [bar])
        // In one frame the bar has the color of the page, and its buttons have a frame only with more contrast. Without
        // one the words say what is available, and by more than their hue: people who see no colors have to notice it.
        const isInFrame = FRAMED.includes(bar)
        const hasFrames = !isInFrame || more === 'more'
        const [calm, selected, wasSelected] = await roles([
          'surface-calm',
          'selected',
          'selected-disabled',
        ])
        const [quietFrame, quietWord, quietChosen] = await roles([
          'border-disabled',
          'text-disabled',
          'on-selected-disabled',
        ])
        const { surface, bar: behind, buttons } = await readSurfaces(page)
        expect(behind, 'the bar').toBe(isInFrame ? surface : calm)
        const states = await page
          .locator('.toolbar :is(.button-secondary, .toggle-button, .segment)')
          .evaluateAll((nodes) =>
            nodes.map((node) => ({
              on: node.querySelector('input')?.checked ?? false,
              available: !node.matches('[aria-disabled], :has(> [aria-disabled])'),
            })),
          )
        const lines = await readLines(page)
        if (!hasFrames) {
          const [strong, pale] = [true, false].map((isAvailable) =>
            lines.filter(
              (_, index) => !states[index].on && states[index].available === isAvailable,
            ),
          )
          expect([strong.length > 0, pale.length], 'both kinds').toEqual([true, 1])
          for (const { word } of strong)
            expect(contrast(word, pale[0].word), 'two words').toBeGreaterThanOrEqual(2)
          expect(contrast(pale[0].word, surface), 'the paler one').toBeGreaterThanOrEqual(4.5)
        }
        for (const [index, { word, frame }] of lines.entries()) {
          const { on, available } = states[index]
          const [chosen, empty] = available ? [selected, surface] : [wasSelected, behind]
          expect(buttons[index], `button ${index}`).toBe(on ? chosen : empty)
          if (!available) {
            expect(word).toBe(on ? quietChosen : hasFrames ? quietWord : wasSelected)
            expect(frame).toBe(hasFrames ? quietFrame : NONE)
            continue
          }
          expect(contrast(word, buttons[index])).toBeGreaterThanOrEqual(more === 'more' ? 9 : 7)
          if (hasFrames)
            expect(contrast(frame, behind)).toBeGreaterThanOrEqual(more === 'more' ? 4.5 : 3)
          else expect(frame).toBe(NONE)
          if (on) expect(contrast(buttons[index], behind)).toBeGreaterThanOrEqual(3)
        }
      }
    })

for (const colorScheme of ['light', 'dark'] as const)
  test(`a button answers a pointer and stays readable, ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await openBars(page, [EDITOR])
    await page.addStyleTag({ content: '* { transition: none !important }' })
    const { surface, bar } = await readSurfaces(page)
    for (const [index, name, role] of [
      [0, 'Rückgängig', 'link'],
      [2, 'Überschrift', 'text'],
    ] as const) {
      await page.locator('.toolbar').getByText(name, { exact: true }).hover()
      const { buttons } = await readSurfaces(page)
      // A tint of the color of the page, not of that of the bar.
      const [mixed] = await computed(page, [
        `color-mix(in oklab, var(--dbf-color-role-${role}) calc(var(--dbf-tint-hover) * 100%), var(--dbf-color-role-background))`,
      ])
      expect(buttons[index], `${name}, tinted`).not.toBe(surface)
      const tinted = await painted(page, [surface, mixed])
      expect(contrast(buttons[index], tinted), `${name}, of the page`).toBeLessThan(1.02)
      const { word } = (await readLines(page))[index]
      expect(contrast(word, buttons[index]), name).toBeGreaterThanOrEqual(7)
    }
    // What is not available does not change, but the pointer promises help: a press says why.
    const redo = page.getByRole('button', { name: 'Wiederholen' })
    await redo.hover()
    expect((await readSurfaces(page)).buttons[1]).toBe(bar)
    await expect(redo).toHaveCSS('cursor', 'help')
    await openBars(page, [REASON])
    await expect(page.getByRole('checkbox', { name: 'Fett' })).toHaveCSS('cursor', 'help')
  })

test('in one frame a button has a frame of its own under a pointer, with more contrast and in a contrast theme', async ({
  page,
}) => {
  await openBars(page, [FRAME])
  await page.addStyleTag({
    content: '*, *::before, *::after { transition: none !important }',
  })
  const link = page.getByRole('button', { name: 'Verlinken' })
  const list = page.locator('.toggle-button', { hasText: 'Liste' })
  const [toLink, text, control] = await computed(
    page,
    ['link-hover', 'text', 'border-control'].map((role) => `var(--dbf-color-role-${role})`),
  )
  /** The frame at rest, and the one that comes under a pointer inside it or in its place. */
  const frames = (button: typeof link) =>
    button.evaluate((node) => {
      const [own, over] = [getComputedStyle(node), getComputedStyle(node, '::after')]
      const isDrawn = over.content !== 'none' && Number.parseFloat(over.borderTopWidth) > 0
      return [own.borderTopColor, isDrawn ? `${over.borderTopWidth} ${over.borderTopColor}` : '']
    })
  expect([await frames(link), await frames(list)]).toEqual([
    [NONE, ''],
    [NONE, ''],
  ])
  await link.hover()
  expect(await frames(link)).toEqual([toLink, ''])
  await list.hover()
  expect(await frames(list)).toEqual([NONE, `2px ${text}`])
  expect(await frames(link)).toEqual([NONE, ''])

  await page.mouse.move(0, 0)
  await expect(page.locator('.toolbar-group').first()).toHaveCSS('gap', '4px')
  await page.emulateMedia({ contrast: 'more' })
  const [strong] = await computed(page, ['var(--dbf-color-role-border-control)'])
  expect(strong).not.toBe(control)
  expect([(await frames(link))[0], (await frames(list))[0]]).toEqual([strong, strong])
  await expect(page.locator('.toolbar-group').first()).toHaveCSS('gap', '8px')

  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
  const [canvas] = await computed(page, ['Canvas'])
  for (const button of [link, list]) {
    const { x, y, width } = (await button.boundingBox())!
    const [line] = await shownAt(page, [{ x: x + width / 2, y: y + 1 }])
    expect(contrast(line, canvas), 'a frame in a contrast theme').toBeGreaterThanOrEqual(4.5)
  }
  await expect(page.locator('.toolbar-group').first()).toHaveCSS('gap', '8px')
})

for (const [mode, options, color] of [
  ['light', { colorScheme: 'light' }, 'var(--dbf-color-role-text)'],
  ['dark', { colorScheme: 'dark' }, 'var(--dbf-color-role-text)'],
  ['contrast theme', { forcedColors: 'active' }, 'Highlight'],
] as const)
  test(`a strong frame shows to which button an open reason belongs, ${mode}`, async ({ page }) => {
    await page.emulateMedia(options)
    // The first bar has scripts, the second is the picture of the page, whose popover is always open.
    await openBars(page, [SAMPLE, REASON, ...SCRIPTS])
    const [strong] = await computed(page, [color])
    const [undo, redo] = ['Rückgängig', 'Wiederholen'].map((name) =>
      page.getByRole('button', { name }).first(),
    )
    const bold = page.locator('.toolbar label', { hasText: 'Fett' })
    /** Three of the 4 px at the start of a button, from its edge inward: it can begin between two pixels. */
    const edge = async (button: typeof redo) => {
      const { x, y, height } = (await button.boundingBox())!
      return shownAt(
        page,
        [1, 2, 3].map((inside) => ({ x: x + inside, y: y + height / 2 })),
      )
    }
    const marked = [strong, strong, strong]
    expect(await edge(redo)).not.toContain(strong)
    const boxes = () =>
      page
        .locator('.toolbar button, .toolbar label')
        .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().toJSON()))
    const before = await boxes()
    await redo.click({ force: true })
    expect(await edge(redo), 'after a click').toEqual(marked)
    expect(await edge(undo), 'another button').not.toContain(strong)
    expect(await boxes(), 'nothing moves').toEqual(before)
    await bold.first().click({ force: true })
    expect(await edge(redo), 'closed again').not.toContain(strong)
    expect(await edge(bold.first())).toEqual(marked)
    expect(await edge(bold.nth(1)), 'in the picture').toEqual(marked)

    // Who comes with the keyboard sees the focus ring there.
    await redo.focus()
    await page.keyboard.press('Space')
    await expect(page.locator('.popover-reason:popover-open')).toBeVisible()
    const offset = await redo.evaluate((button) => getComputedStyle(button).outlineOffset)
    expect(Number.parseFloat(offset)).toBeGreaterThanOrEqual(0)
  })

for (const [mode, options] of [
  ['light', { colorScheme: 'light' }],
  ['dark', { colorScheme: 'dark' }],
  ['contrast theme', { forcedColors: 'active' }],
] as const)
  test(`a field right below the bar stands 8 px below its hint and keeps its whole focus ring, ${mode}`, async ({
    page,
  }) => {
    await page.emulateMedia(options)
    await openBars(page, [
      `<div class="field"><label class="field-label" for="rezept">Rezept</label><p class="field-hint">Gib jedem Abschnitt eine Überschrift.</p>${SAMPLE}<textarea class="field-input" id="rezept" rows="2"></textarea></div>`,
    ])
    const { hint, bar, text } = await page.locator('.field').evaluate((field) => {
      const box = (selector: string) =>
        field.querySelector(selector)!.getBoundingClientRect().toJSON() as DOMRect
      return { hint: box('.field-hint'), bar: box('.toolbar'), text: box('textarea') }
    })
    expect(bar.top - hint.bottom, 'as far as an input').toBe(8)
    expect([text.left, text.right, text.top]).toEqual([bar.left, bar.right, bar.bottom])

    await page.getByRole('textbox').focus()
    // From the edge of the field outward; in a contrast theme the ring begins 2 px from it.
    const steps = 'forcedColors' in options ? [2, 3, 4, 5] : [0, 1, 2, 3, 4, 5]
    const [x, y] = [text.left + text.width / 2, text.top + 24]
    const above = await shownAt(
      page,
      steps.map((step) => ({ x, y: text.top - 0.5 - step })),
    )
    const beside = await shownAt(
      page,
      steps.map((step) => ({ x: text.left - 0.5 - step, y })),
    )
    expect(above, 'the bar does not cover it').toEqual(beside)
    const [paper, calm] = await computed(page, [
      'var(--dbf-color-role-background)',
      'var(--dbf-color-role-surface-calm)',
    ])
    expect(above.some((color) => color !== paper && color !== calm)).toBe(true)
  })

test('the reason stands at its button in browsers that do not know the source of a popover', async ({
  page,
}) => {
  // Chrome and Edge know it since version 137.
  await page.addInitScript(() => {
    const { showPopover } = HTMLElement.prototype
    HTMLElement.prototype.showPopover = function () {
      showPopover.call(this)
    }
  })
  await openBars(page, [SAMPLE, ...SCRIPTS])
  for (const name of ['Wiederholen', 'Fett']) {
    const button = page.locator('.toolbar :is(button, label)', { hasText: name })
    await button.click({ force: true })
    const reason = page.locator('.popover-reason:popover-open')
    await expect(reason).toHaveCount(1)
    const [at, from] = [(await reason.boundingBox())!, (await button.boundingBox())!]
    expect([at.x - from.x, at.y - from.y - from.height]).toEqual([0, 8])
    await page.keyboard.press('Escape')
  }
})

test('a gray button whose reason always shows opens nothing', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  // As in a popover with settings, which has room for a hint below them.
  await openBars(page, [
    `<div class="toolbar" role="group" aria-label="Protokoll"><div class="toolbar-group"><button type="button" class="button-secondary" aria-disabled="true" aria-describedby="grund">Zurücksetzen</button></div><p id="grund">Alles ist, wie es am Anfang war.</p><p class="visually-hidden" role="status"></p></div>`,
    ...SCRIPTS,
  ])
  await page.getByRole('button').click({ force: true })
  await page.mouse.click(5, 5)
  expect(errors).toEqual([])
  await expect(page.getByRole('status')).toBeEmpty()
})

test('a bar has a thin line with more contrast and in contrast themes, and paper leaves it out', async ({
  page,
}) => {
  await openBars(page, [MESSAGE])
  const bar = page.locator('.toolbar')
  await expect(bar).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)')
  const { height } = (await bar.boundingBox())!

  // Thinner than the frames of its buttons, or the bar would be the strongest thing on the page.
  await page.emulateMedia({ contrast: 'more' })
  const [line] = await computed(page, ['var(--dbf-color-role-border-control)'])
  await expect(bar).toHaveCSS('border-top-color', line)
  await expect(bar).toHaveCSS('border-top-width', '1px')
  await expect(bar.getByRole('button').first()).toHaveCSS('border-top-width', '2px')
  expect((await bar.boundingBox())!.height, 'the line takes no room').toBe(height)

  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
  const [text, canvas] = await computed(page, ['CanvasText', 'Canvas'])
  const { x, y, width } = (await bar.boundingBox())!
  expect(
    await shownAt(
      page,
      [0.5, 2].map((down) => ({ x: x + width / 2, y: y + down })),
    ),
  ).toEqual([text, canvas])

  await page.emulateMedia({ forcedColors: 'none', media: 'print' })
  await expect(bar).toBeHidden()

  // An example of the manual shows it there, with a frame, because its surface does not print.
  await openWithStyles(
    page,
    `<main><figure class="example"><div class="example-stage" inert>${MESSAGE}</div></figure></main>`,
  )
  await expect(bar).toBeVisible()
  const [printed] = await computed(page, ['var(--dbf-color-role-border-control)'])
  await expect(bar).toHaveCSS('border-top-color', printed)

  // In every look its words stand out from the paper. The colors of buttons on a screen are white there, like the words
  // of a toggle button on its fill, so all of them are off here.
  const off = EDITOR.replaceAll(' checked', '')
  for (const look of ['separate', 'in-blocks', 'in-frame'] as const) {
    await openWithStyles(
      page,
      `<main><figure class="example"><div class="example-stage" inert>${inLook(off, look)}</div></figure></main>`,
    )
    const [paper] = await computed(page, ['var(--dbf-color-role-background)'])
    for (const { word } of await readLines(page))
      expect(contrast(word, paper), `${look}, on paper`).toBeGreaterThanOrEqual(4.5)
  }
})

/** Symbols beside words, and one alone, in the bar of a message. */
const WITH_SYMBOLS = `<div class="toolbar" role="group" aria-label="Protokoll">
  <div class="toolbar-group">
    <button type="button" class="button-secondary"><span class="icon icon-print" aria-hidden="true"></span>Drucken</button>
    <button type="button" class="button-secondary"><span class="icon icon-download" aria-hidden="true"></span>Herunterladen</button>
  </div>
  <div class="toolbar-group">
    <button type="button" class="button-secondary button-icon-only"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button>
  </div>
</div>`

test('on a phone with large text the bar takes more than half of the window and less than two thirds', async ({
  page,
}) => {
  await setTextSize(page, 32)
  await page.setViewportSize({ width: 390, height: 844 })
  // With the side margin of a page there. With distances that grow with the text the bar filled the window.
  await openBars(page, [
    EDITOR,
    WITH_SYMBOLS,
    '<style>main { padding-inline: 24px !important }</style>',
  ])
  const bars = page.locator('.toolbar')
  const { height } = (await bars.first().boundingBox())!
  expect(height).toBeLessThan((844 * 2) / 3)
  expect(height, 'why it does not stay in view while the page scrolls').toBeGreaterThan(844 / 2)

  // The gaps stay as wide as on every other phone, and a button is as high as its word needs.
  await expect(bars.first()).toHaveCSS('gap', '24px')
  await expect(bars.first().locator('.toolbar-group').first()).toHaveCSS('gap', '8px')
  for (const button of await bars.locator('button, label').all()) {
    const box = (await button.boundingBox())!
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
  }

  // Symbols beside words make room for them; one that stands alone stays, as wide as its button is high.
  await expect(bars.nth(1).locator('.icon:visible')).toHaveCount(1)
  const alone = (await bars.nth(1).locator('.button-icon-only').boundingBox())!
  expect(alone.width).toBeCloseTo(alone.height, 0)
  const download = bars.nth(1).getByText('Herunterladen')
  const lines = await download.evaluate((node) => {
    const words = document.createRange()
    words.selectNodeContents(node)
    return new Set([...words.getClientRects()].map(({ top }) => Math.round(top))).size
  })
  expect(lines, 'a long word on one line').toBe(1)
})

test('on a phone with large text every word stays whole, in every form and beside its check mark', async ({
  page,
}) => {
  await setTextSize(page, 32)
  // The side margin of a page is a sixteenth of the window there.
  const margin = '<style>main { padding-inline: 6.25vw !important }</style>'
  await page.setViewportSize({ width: 320, height: 844 })
  const forms = (['words', 'symbols', 'both'] as const).flatMap((labels) =>
    (['separate', 'in-blocks', 'in-frame'] as const).map((look) =>
      inLook(withLabels(SAMPLE, labels), look),
    ),
  )
  await openBars(page, [EDITOR, MESSAGE, CALENDAR, DOCUMENT, WITH_SYMBOLS, ...forms, margin])
  expect(await brokenWords(page), '320 px').toEqual([])
  // A toggle button with a symbol has no check mark, so no room waits for one where the symbol is missing, and also
  // the longest word is whole.
  const withBoth = withLabels(SAMPLE, 'both').replace('Überschrift', 'Nummerierung')
  expect(withBoth).toMatch(/<\/span>Nummerierung/)
  for (const contrast of ['no-preference', 'more'] as const) {
    await page.emulateMedia({ contrast })
    const bars = (['separate', 'in-blocks', 'in-frame'] as const).map((look) =>
      inLook(withBoth, look),
    )
    await openBars(page, [...bars, margin])
    expect(await brokenWords(page), `320 px, beside symbols, contrast: ${contrast}`).toEqual([])
  }
  await page.emulateMedia({ contrast: 'no-preference' })

  await page.setViewportSize({ width: 360, height: 844 })
  const withMarks = EDITOR.replaceAll(' toggle-button-without-check-mark', '').replaceAll(
    'type="checkbox"',
    'type="checkbox" checked',
  )
  expect(withMarks).not.toBe(EDITOR)
  for (const contrast of ['no-preference', 'more'] as const) {
    await page.emulateMedia({ contrast })
    for (const bar of [EDITOR, withMarks]) {
      await openBars(page, [bar, margin])
      expect(await brokenWords(page), `contrast: ${contrast}`).toEqual([])
    }
  }

  // The check mark is a third smaller there and stands between the frame and the word without touching either.
  const mark = await page.locator('.toggle-button', { hasText: 'Fett' }).evaluate((label) => {
    const style = getComputedStyle(label, '::before')
    const words = document.createRange()
    words.selectNode(label.lastChild!)
    const start = label.getBoundingClientRect().left + label.clientLeft
    const width = Number.parseFloat(style.width)
    return { width, room: words.getBoundingClientRect().left - start }
  })
  expect(mark.width).toBeCloseTo(32, 0)
  expect(mark.room, 'half of it shows, 8 px from the frame and from the word').toBeCloseTo(32, 0)
})

test('the picture of a phone with large text keeps every word whole', async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await openPicture(page, PHONES)
    await expect(page.locator('.toolbar')).toHaveCount(2)
    expect(await brokenWords(page), `${width} px`).toEqual([])
  }
})

/** What a page shows in a figure of the manual, as wide as in its text. */
function openPicture(page: Page, picture: string): Promise<void> {
  return openWithStyles(
    page,
    `<main style="padding: 24px 16px"><figure class="example" style="max-inline-size: 700px"><div class="example-stage" inert>${picture}</div></figure></main>`,
  )
}

for (const contrast of ['no-preference', 'more'] as const)
  test(`the picture of two phones shows what a phone shows, contrast: ${contrast}`, async ({
    playwright,
    baseURL,
  }) => {
    const parts = '.field-label, .toolbar, .toolbar :is(button, label), .field-input, .actions *'
    // Before the button of a form stand 1.5 rem.
    const style = '.actions { margin-block-start: 1.5rem }'
    const { count, faults } = await comparePhones(playwright, baseURL, PHONES, parts, {
      contrast,
      style,
    })
    expect(faults).toEqual([])
    expect(count).toBe(11)
  })

test('the picture of a reason keeps it in its column, at its button and in whole words', async ({
  page,
}) => {
  for (const [width, text] of [
    [1280, 16],
    [718, 16],
    [390, 16],
    [320, 16],
    [600, 32],
    [390, 32],
  ]) {
    await setTextSize(page, text)
    await page.setViewportSize({ width, height: 900 })
    await openPicture(page, REASON)
    const seen = await page.locator('.popover-reason').evaluate((popover) => {
      const box = popover.getBoundingClientRect()
      const column = popover.parentElement!.getBoundingClientRect()
      const button = popover
        .parentElement!.querySelector('.toggle-button:has([aria-disabled="true"])')!
        .getBoundingClientRect()
      const words = document.createRange()
      words.selectNodeContents(popover)
      const hasRoom = column.right - button.left >= box.width
      const style = getComputedStyle(popover)
      return {
        around: [style.paddingBlockStart, style.paddingInlineStart],
        below: box.top - button.bottom,
        beside: Math.min(box.right, button.right) - Math.max(box.left, button.left),
        inside: Math.min(box.left - column.left, column.right - box.right),
        // From the start of its button on, or up to the end of its column.
        off: hasRoom ? box.left - button.left : column.right - box.right,
        lines: new Set([...words.getClientRects()].map(({ top }) => Math.round(top))).size,
      }
    })
    const where = `${width} px, text of ${text} px`
    // Less room around its single sentence than in a larger popover in a wide window: with 16 px it was so high that it
    // covered the text below a bar, or left it by the breadth of a hair.
    const room = width / text < 20 ? 8 : 12
    expect(seen.around, where).toEqual(Array(2).fill(`${(text / 16) * room}px`))
    expect(seen.below, where).toBeCloseTo(text / 2, 0)
    expect(seen.beside, where).toBeGreaterThan(20)
    expect(seen.inside, where).toBeGreaterThanOrEqual(-0.5)
    expect(seen.off, where).toBeCloseTo(0, 0)
    expect(seen.lines, where).toBeLessThanOrEqual(2)
  }
})

test('a symbol alone is 44 px wide, and its neighbors are as high', async ({ page }) => {
  await openBars(page, [WITH_SYMBOLS])
  for (const button of await page.locator('.toolbar button').all())
    expect((await button.boundingBox())!.height).toBe(44)
  expect((await page.locator('.button-icon-only').boundingBox())!.width).toBe(44)
})

test('a popover in a bar keeps the sizes and the surface of its own', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  const inside =
    '<label class="toggle-button"><input class="toggle-button-control" type="checkbox">Zeilen</label><button type="button" class="button-secondary">Zurücksetzen</button>'
  await openBars(page, [
    `<div class="toolbar" role="group" aria-label="Protokoll"><div class="toolbar-group"><button type="button" class="button-secondary popover-button" popovertarget="ansicht">Ansicht</button><div class="popover" popover role="group" aria-label="Ansicht" id="ansicht">${inside}</div></div></div>`,
  ])
  await page.getByRole('button', { name: 'Ansicht' }).click()
  await untilReady(page)
  const popover = page.locator('.popover')
  await expect(popover).toBeVisible()
  const reset = popover.getByRole('button')
  expect((await reset.boundingBox())!.height, 'as high as every button').toBe(48)
  const none = 'rgba(0, 0, 0, 0)'
  await expect(reset).toHaveCSS('background-color', none)
  await expect(popover.locator('.toggle-button')).toHaveCSS('background-color', none)
})
