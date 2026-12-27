/**
 * Ribbon as a component (docs/komponenten/ribbon.md, D-108).
 *
 * What has to work in every engine stands in ribbon.ts: names, groups and buttons on one line, also in blocks, a bar that
 * keeps its height, the opening between the open card and its toolbar, the keys, the ways into the text and back, also into a long
 * one and where something has changed there, a very low window, people who write while they click in the bar, and the
 * example that people can use. Here stand a page that people have enlarged with two fingers, what screen readers
 * get, the colors as they are painted in every mode, the names of groups, the focus rings of a tab and of the text, every
 * zoom, a field below the bar, a phone with usual and with large text, paper and the pictures of the page.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import {
  computed,
  farthestApart,
  LOOKS_THE_SAME,
  luminance,
  painted,
  ratio,
  shownAt,
} from './contrast'
import { comparePhones } from './phone-picture'
import { setTextSize } from './reader-settings'
import {
  checkRibbonBlocks,
  checkRibbonExample,
  checkRibbonInLowWindow,
  checkRibbonKeysElsewhere,
  checkRibbonLongText,
  checkRibbonOpening,
  checkRibbonPlaces,
  checkRibbonReturn,
  checkRibbonScript,
  checkRibbonWhileGliding,
  checkRibbonWriting,
  EDITOR,
  PHONES,
  ribbon,
  SAMPLE,
  SCRIPTS,
  SIDES,
  STATES,
} from './ribbon'
import { openWithStyles } from './samples'
import { brokenWords, openBars } from './toolbar'

const MARKDOWN = readFileSync(new URL('../../docs/komponenten/ribbon.md', import.meta.url), 'utf8')

test('names, groups and buttons begin on one line, and nothing moves when another tab opens', ({
  page,
}) => checkRibbonPlaces(page))

test('in blocks a group begins with its name, and nothing moves when another tab opens', ({
  page,
}) => checkRibbonBlocks(page))

test('the open card is open to its toolbar, and closed all around in an upper row', ({ page }) =>
  checkRibbonOpening(page))

test('the keys open a tab at once, and three ways lead between the bar and its text', ({ page }) =>
  checkRibbonScript(page))

test('whoever comes back from the bar finds their place in a long text', ({ page }) =>
  checkRibbonLongText(page))

test('whoever comes back at once finds it while the page still glides', ({ page }) =>
  checkRibbonWhileGliding(page))

test('whoever comes back finds it also where the text or the window has changed', ({ page }) =>
  checkRibbonReturn(page))

test('the keys leave a dialog and all other combinations alone', ({ page }) =>
  checkRibbonKeysElsewhere(page))

test('in a very low window a tab with the focus shows its first buttons, too', ({ page }) =>
  checkRibbonInLowWindow(page))

test('whoever has enlarged the page with two fingers comes back to the same part of it', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 820, height: 1000 } })
  const page = await context.newPage()
  const session = await context.newCDPSession(page)
  for (const kind of ['long reading', 'long editor'] as const) {
    await openBars(page, [ribbon(3, kind), ...SCRIPTS])
    const text = page.locator('.ribbon + *')
    // Somebody reads or writes in the thirtieth paragraph.
    const place = await text.evaluate((node) => {
      const paragraph = node.children[29]
      const link = paragraph.querySelector('a')
      ;(link ?? (node as HTMLElement)).focus()
      if (!link) getSelection()!.collapse(paragraph.firstChild!, 8)
      paragraph.scrollIntoView({ block: 'center', behavior: 'instant' })
      const { left, top, height } = (link ?? paragraph).getBoundingClientRect()
      return { x: Math.round(left) + 20, y: Math.round(top + height / 2) }
    })
    await session.send('Input.synthesizePinchGesture', { ...place, scaleFactor: 4 })
    /** Whether the paragraph shows in the part of the page that the window shows now, which begins at a whole pixel. */
    const isInPart = () =>
      text.evaluate((node) => {
        const { offsetTop, height, scale } = visualViewport!
        const { top, bottom } = node.children[29].getBoundingClientRect()
        return scale > 3.5 && top > offsetTop - 2 && bottom < offsetTop + height + 2
      })
    await expect.poll(isInPart, `${kind}, enlarged`).toBe(true)
    await page.keyboard.press('Alt+F10')
    await expect.poll(isInPart, `${kind}, up to the bar`).toBe(false)
    await page.keyboard.press('Escape')
    await expect.poll(isInPart, `${kind}, and back`).toBe(true)
  }
  await context.close()
})

test('whoever writes stays in the text while they click in the bar', ({ page }) =>
  checkRibbonWriting(page))

test('people can try a Ribbon on the page, and the recipe stays in its place', ({ page }) =>
  checkRibbonExample(page))

test('screen readers get named tabs, the open toolbar alone and the names of its groups', async ({
  page,
}) => {
  await openBars(page, [SAMPLE, ...SCRIPTS])
  const read = async (selector: string) =>
    (await accessibleElements(page, selector)).map(({ role, name }) => [role, name])
  expect(await read('.ribbon-tabs')).toEqual([['tablist', 'Rezept bearbeiten']])
  // Their words stand in `data-words` once more, for the eye alone.
  expect(await read('.ribbon-tab')).toEqual([
    ['tab', 'Start'],
    ['tab', 'Einfügen'],
  ])
  const [text] = await accessibleElements(page, '#rezept')
  expect(text).toMatchObject({
    role: 'textbox',
    name: 'Rezept',
    description: 'Zu den Buttons kommst du mit Alt+F10, zurück mit der Escape-Taste.',
  })
  const chosen = async () =>
    (await accessibleElements(page, '.ribbon-tab')).map(({ state }) => state('selected'))
  const gone = ['none', '']
  expect(await chosen()).toEqual(['true', 'false'])
  expect(await read('.toolbar')).toEqual([['tabpanel', 'Start'], gone])
  expect(await read('.toolbar-group')).toEqual([['group', 'Schrift'], gone])
  expect(await read('.toolbar :is(input, button)')).toEqual([
    ['checkbox', 'Fett'],
    ['checkbox', 'Kursiv'],
    gone,
    gone,
  ])
  // One line for all toolbars: in a closed one nobody would hear it.
  const status = [['status', '']]
  expect(await read('[role="status"]')).toEqual(status)
  await page.getByRole('tab', { name: 'Einfügen' }).click()
  expect(await chosen()).toEqual(['false', 'true'])
  expect(await read('.toolbar')).toEqual([gone, ['tabpanel', 'Einfügen']])
  expect(await read('.toolbar-group')).toEqual([gone, ['group', 'Medien']])
  expect(await read('.toolbar button')).toEqual([
    ['button', 'Bild einfügen'],
    ['button', 'Video einfügen'],
  ])
  expect(await read('[role="status"]')).toEqual(status)
})

const MODES = {
  light: { colorScheme: 'light' },
  dark: { colorScheme: 'dark' },
  'light, more contrast': { colorScheme: 'light', contrast: 'more' },
  'dark, more contrast': { colorScheme: 'dark', contrast: 'more' },
  'a light contrast theme': { colorScheme: 'light', forcedColors: 'active' },
  'a dark contrast theme': { colorScheme: 'dark', forcedColors: 'active' },
} as const

const contrast = (one: string, other: string) => ratio(luminance(one), luminance(other))

/** A contrast as the page writes it, such as „1,9“. */
const written = (one: string, other: string) => contrast(one, other).toFixed(1).replace('.', ',')

/** The boxes of the names, of the open toolbar and of the whole bar. */
const readBoxes = (page: Page) =>
  page.locator('.ribbon').evaluate((bar) => {
    const box = (part: Element) => part.getBoundingClientRect().toJSON() as DOMRect
    return {
      bar: box(bar),
      names: [...bar.querySelectorAll('.ribbon-tab')].map(box),
      toolbar: box(bar.querySelector('.toolbar:not([inert])')!),
    }
  })

for (const [mode, options] of Object.entries(MODES)) {
  const isMore = 'contrast' in options
  const isForced = 'forcedColors' in options

  /** The colors of a mode: surfaces, lines and words, in a contrast theme those of the system. */
  const readColors = async (page: Page) => {
    const roles = isForced
      ? [
          ...['Canvas', 'Canvas', 'CanvasText', 'LinkText', 'CanvasText', 'CanvasText'],
          ...['LinkText', 'CanvasText', 'Highlight'],
        ]
      : [
          'background',
          'surface-calm',
          'ornament',
          'border',
          'border-control',
          'heading',
          'text',
          'text',
          'calm-link-hover',
        ].map((role) => `var(--dbf-color-role-${role})`)
    const [paper, calm, ornament, quiet, control, heading, closed, text, pointer] = await computed(
      page,
      roles,
    )
    return { paper, calm, ornament, quiet, control, heading, closed, text, pointer }
  }

  test(`the open tab is a card in the color of its toolbar, and nothing divides them, ${mode}`, async ({
    page,
  }) => {
    await page.emulateMedia(options)
    await openBars(page, [ribbon(3, 'reading'), ...SCRIPTS])
    await page.getByRole('tab', { name: 'Einfügen' }).click()
    await page.mouse.move(0, 0)
    // A click gives no ring, and the last one that a mouse has pressed is a tab: its look at rest.
    const { paper, calm, ornament, quiet, control, heading, closed, text } = await readColors(page)
    const { bar, names, toolbar } = await readBoxes(page)
    const [first, open, last] = names
    const middle = open.left + open.width / 2
    const line = isMore || isForced ? control : calm

    // Its bar, 4 px, from side to side, and below it one color down into the toolbar.
    const down = Array.from({ length: 5 }, (_, y) => ({ x: middle, y: open.top + y + 0.5 }))
    expect(await shownAt(page, down), 'the bar').toEqual([...Array(4).fill(ornament), calm])
    for (const x of [open.left + 0.5, open.right - 0.5])
      expect(await shownAt(page, [{ x, y: open.top + 3.5 }]), 'from side to side').toEqual([
        ornament,
      ])
    const across = Array.from({ length: 13 }, (_, y) => ({ x: middle, y: open.bottom - 6 + y }))
    expect(new Set(await shownAt(page, across)), 'nothing between them').toEqual(new Set([calm]))
    // At its sides a line shows where the bar has one, too.
    const sides = [open.left + 0.5, open.right - 0.5].map((x) => ({ x, y: open.top + 24 }))
    expect(await shownAt(page, sides), 'its sides').toEqual([line, line])

    // The others stand on the page, in a frame that is quiet as long as nobody asks for more contrast.
    for (const { left, right, top, bottom } of [first, last]) {
      const y = top + 24
      const [before, inside, after, above] = await shownAt(page, [
        { x: left + 0.5, y },
        { x: left + 5.5, y },
        { x: right - 0.5, y },
        { x: left + 24, y: top + 0.5 },
      ])
      const frame = isMore ? control : quiet
      expect([before, after, above], 'the frame').toEqual([frame, frame, frame])
      expect(inside, 'the color of the page').toBe(paper)
      if (!isMore && !isForced)
        expect(MARKDOWN, 'the number of the page').toContain(
          `${mode === 'dark' ? 'im dunklen Modus mit' : 'hebt sich mit'} ${written(quiet, paper)}&#8239;:&#8239;1`,
        )
      // Below them the bar begins, with a line where the bar has one.
      const below = await shownAt(page, [
        { x: left + 24, y: bottom - 0.5 },
        { x: left + 24, y: bottom + 0.5 },
      ])
      expect(below, 'the edge of the bar').toEqual([line, calm])
    }

    // Around the bar a line shows with more contrast and in contrast themes only.
    const y = toolbar.top + 30
    const edges = await shownAt(page, [
      { x: bar.left + 0.5, y },
      { x: bar.right - 0.5, y },
      { x: bar.left + 60, y: bar.bottom - 0.5 },
      { x: bar.right - 60, y: toolbar.top + 0.5 },
    ])
    expect(edges, 'around the bar').toEqual([line, line, line, line])
    if (isMore) expect(contrast(line, calm)).toBeGreaterThanOrEqual(4.5)

    const words = await page.getByRole('tab').evaluateAll((tabs) =>
      tabs.map((tab) => {
        const { color, fontWeight, cursor } = getComputedStyle(tab)
        return [color, fontWeight, cursor]
      }),
    )
    expect(words[1], 'the open one').toEqual([heading, '600', 'pointer'])
    expect(words[0], 'a closed one').toEqual([closed, '400', 'pointer'])
    expect(contrast(closed, paper)).toBeGreaterThanOrEqual(isMore ? 9 : 7)
    expect(contrast(heading, calm)).toBeGreaterThanOrEqual(isMore ? 9 : 7)
    expect(contrast(ornament, calm)).toBeGreaterThanOrEqual(isMore ? 4.5 : 3)

    // The name of a group is quieter than its buttons: no bold word, and in the size of small text.
    const label = await page
      .locator('.toolbar:not([inert]) .toolbar-group-label')
      .evaluate((legend) => {
        const { color, fontSize, fontWeight } = getComputedStyle(legend)
        return [color, fontSize, fontWeight]
      })
    expect(label).toEqual([text, '16px', '400'])
  })

  test(`a closed tab answers a pointer, and the open one does not, ${mode}`, async ({ page }) => {
    await page.emulateMedia(options)
    await openBars(page, [ribbon(3, 'reading'), ...SCRIPTS])
    const { paper, calm, control, pointer, closed: link } = await readColors(page)
    const { left, top, bottom, height } = (await readBoxes(page)).names[1]
    const closed = page.getByRole('tab', { name: 'Einfügen' })
    // From the edge inward, in the middle of its height and at its lower end.
    const read = () =>
      shownAt(page, [
        ...[0.5, 1.5, 2.5, 5.5].map((x) => ({ x: left + x, y: top + height / 2 })),
        ...[1.5, 2.5].map((y) => ({ x: left + 24, y: bottom - y })),
      ])
    const rest = await read()
    expect(rest.slice(1, 4), 'at rest').toEqual([paper, paper, paper])
    await closed.hover()
    const [one, two, three, inside, end] = await read()
    const word = await closed.evaluate((tab) => getComputedStyle(tab).color)
    if (isForced) {
      expect(word, 'still the color of a link').toBe(link)
      expect([one, two, three, inside], 'a frame of 2 px').toEqual([pointer, pointer, paper, paper])
      expect(end, 'also below').toBe(pointer)
    } else {
      // The color of the toolbar with a hint of that of links.
      const [mixed] = await computed(page, [
        'color-mix(in oklab, var(--dbf-color-role-calm-link) calc(var(--dbf-tint-hover) * 100%), var(--dbf-color-role-surface-calm))',
      ])
      expect(contrast(inside, await painted(page, [paper, mixed]))).toBeLessThan(1.02)
      expect(inside, 'a hint').not.toBe(calm)
      if (isMore) expect([one, two, three]).toEqual([control, control, inside])
      expect(word).toBe(pointer)
      const name = await painted(page, [inside, word])
      expect(contrast(name, inside)).toBeGreaterThanOrEqual(isMore ? 9 : 7)
      if (!isMore)
        expect(MARKDOWN, 'the number of the page').toContain(
          `| Unter dem Zeiger: Name auf der getönten Fläche | ${mode === 'dark' ? 'dunkel' : 'hell'} | ${written(name, inside)}&#8239;:&#8239;1 |`,
        )
    }
    // Not the open one: it does nothing when somebody clicks it.
    await page.mouse.move(0, 0)
    const start = (await readBoxes(page)).names[0]
    const look = () =>
      shownAt(
        page,
        [0.5, 1.5, 6].map((x) => ({ x: start.left + x, y: start.top + 24 })),
      )
    const before = await look()
    await page.getByRole('tab', { name: 'Start' }).hover()
    expect(await look()).toEqual(before)
    expect(before[2]).toBe(calm)
  })

  test(`the focus ring is whole around the open tab and around the text, ${mode}`, async ({
    page,
  }) => {
    await page.emulateMedia(options)
    // As far as the ring reaches: 6 px, more than the gap to the next name.
    const reach = [0, 1, 2, 3, 4, 5]
    /** What each side of a box shows, from its edge outward. */
    const sidesOf = async ({ left, right, top, bottom, width }: DOMRect, down: number) => {
      const middle = left + width / 2
      return {
        above: await shownAt(
          page,
          reach.map((step) => ({ x: middle, y: top - 0.5 - step })),
        ),
        below: await shownAt(
          page,
          reach.map((step) => ({ x: middle, y: bottom + 0.5 + step })),
        ),
        before: await shownAt(
          page,
          reach.map((step) => ({ x: left - 0.5 - step, y: top + down })),
        ),
        after: await shownAt(
          page,
          reach.map((step) => ({ x: right + 0.5 + step, y: top + down })),
        ),
      }
    }
    // Four names stand in one row, and in two on a phone.
    for (const width of [900, 390]) {
      await page.setViewportSize({ width, height: 800 })
      await openBars(page, ['<p><a href="/">Davor</a></p>', ribbon(4), ...SCRIPTS])
      const { paper } = await readColors(page)
      const expectWhole = async (box: DOMRect, down: number, where: string) => {
        const { above, ...others } = await sidesOf(box, down)
        // In a contrast theme the ring begins 2 px from the name, and what lies between them shows there.
        const steps = isForced ? reach.filter((step) => step > 1) : reach
        const ring = steps.map((step) => above[step])
        expect(new Set(ring).size, `a ring, ${where}`).toBeGreaterThan(isForced ? 0 : 1)
        expect(
          ring.some((color) => color !== paper),
          `a ring, ${where}`,
        ).toBe(true)
        for (const [side, colors] of Object.entries(others))
          expect(
            steps.map((step) => colors[step]),
            `${side}, ${where}`,
          ).toEqual(ring)
      }
      await page.getByRole('tab').first().focus()
      for (const [index, key] of ['Shift', 'ArrowRight', 'ArrowRight', 'ArrowRight'].entries()) {
        await page.keyboard.press(key)
        await expect(page.getByRole('tab').nth(index)).toBeFocused()
        const { names, toolbar } = await readBoxes(page)
        const box = names[index]
        await expectWhole(box, 12, `tab ${index}, ${width} px`)
        // Right on its toolbar the card stays open to it, although it lies above everything else now: nothing but its own
        // color down to its end, from side to side. In an upper row a line closes it where it has one.
        const isOnToolbar = box.bottom > toolbar.top
        const { calm } = await readColors(page)
        for (const x of [box.left + 4.5, box.left + box.width / 2, box.right - 4.5]) {
          const end = Array.from({ length: 5 }, (_, step) => ({ x, y: box.bottom - 4.5 + step }))
          const shown = await shownAt(page, end)
          const where = `the end of tab ${index}, ${width} px`
          if (isOnToolbar || (!isForced && !isMore))
            expect(new Set(shown), where).toEqual(new Set([calm]))
          else {
            expect(shown.slice(0, 2), where).toEqual([calm, calm])
            expect(shown.at(-1), where).not.toBe(calm)
          }
        }
      }
      // The bar lies right above the text and must not cover its ring.
      await page.keyboard.press('Escape')
      const text = page.getByRole('textbox')
      await expect(text).toBeFocused()
      const box = await text.evaluate((node) => node.getBoundingClientRect().toJSON() as DOMRect)
      await expectWhole(box, 24, `the text, ${width} px`)
    }
  })
}

test('at every zoom the open tab is open to its toolbar, and their lines meet', async ({
  browser,
  baseURL,
}) => {
  // Browsers round lines to whole pixels of the screen, and an overlap of one pixel shows a gap or a line.
  for (const zoom of [0.5, 0.67, 0.75, 0.8, 1, 1.25, 1.5, 2]) {
    const context = await browser.newContext({
      baseURL,
      contrast: 'more',
      deviceScaleFactor: zoom,
      viewport: { width: 900, height: 500 },
    })
    const page = await context.newPage()
    await openBars(page, [ribbon(3, 'reading'), ...SCRIPTS])
    await page.getByRole('tab', { name: 'Einfügen' }).click()
    await page.mouse.move(0, 0)
    for (const place of [0, 0.3, 0.6]) {
      await page.locator('main').evaluate((main, down) => {
        main.style.paddingBlockStart = `${24 + down}px`
      }, place)
      const { left, bottom, width } = (await readBoxes(page)).names[1]
      const state = `${zoom * 100} %, ${place} px further down`
      const reach = Math.ceil(4 * zoom)
      const rows = Array.from({ length: 2 * reach + 1 }, (_, row) => ({
        y: (Math.round(bottom * zoom) - reach + row + 0.5) / zoom,
      }))
      const across = await shownAt(
        page,
        rows.map(({ y }) => ({ x: left + width / 2, y })),
      )
      // Where the color of the card ends between two pixels, browsers mix it with the same color below it, one of 255
      // steps beside both.
      const apart = across.map((color) => contrast(color, across[0]))
      expect(Math.max(...apart), `${state}: no line across the opening`).toBeLessThan(1.02)
      // Beside the opening the line of the bar goes on, right up to the side of the open card.
      const beside = await shownAt(
        page,
        rows.map(({ y }) => ({ x: left - 3, y })),
      )
      const line = beside.map((color) => contrast(color, across[0]))
      expect(Math.max(...line), `${state}: a line beside it`).toBeGreaterThan(2)
    }
    await context.close()
  }
})

test('right above a field, both stand in one frame, and the name of the field stays above the bar', async ({
  page,
}) => {
  const [, inside] = ribbon(3).match(/^<div>(.*)<\/div>$/)!
  await openBars(page, [
    `<div class="field"><label class="field-label" for="rezept">Rezept</label><p class="field-hint">Mit Alt+F10 zu den Buttons</p>${inside}</div>`,
  ])
  for (const more of ['no-preference', 'more'] as const) {
    await page.emulateMedia({ contrast: more })
    const { bar, names, toolbar } = await readBoxes(page)
    const text = page.locator('textarea')
    const box = (await text.boundingBox())!
    expect([box.x, box.y, box.width], 'without a gap, equally wide').toEqual([
      bar.left,
      bar.bottom,
      bar.width,
    ])
    const hint = (await page.locator('.field-hint').boundingBox())!
    expect(bar.top - hint.y - hint.height, 'as far below the hint as an input').toBe(8)
    if (more === 'no-preference') continue
    // The lines at both sides, 2 px strong like the frame of the field, go on into those of the field, and one line alone
    // lies between them.
    const [control] = await computed(page, ['var(--dbf-color-role-border-control)'])
    const down = [toolbar.top + 40, bar.bottom - 1, box.y + 1, box.y + box.height - 20]
    for (const x of [bar.left + 0.5, bar.left + 1.5, bar.right - 1.5, bar.right - 0.5])
      expect(
        await shownAt(
          page,
          down.map((y) => ({ x, y })),
        ),
      ).toEqual(Array(4).fill(control))
    const open = [0.5, 1.5].map((x) => ({ x: names[0].left + x, y: names[0].top + 24 }))
    expect(await shownAt(page, open), 'also at the open card').toEqual([control, control])
    const lines = await shownAt(
      page,
      Array.from({ length: 12 }, (_, step) => ({ x: bar.right - 60, y: bar.bottom - 5.5 + step })),
    )
    expect(lines.filter((color) => color === control)).toHaveLength(2)
  }

  // In running text, too, which gives everything else a margin.
  await openWithStyles(page, `<main class="prose"><p>Davor</p>${inside}</main>`)
  const inText = await page.locator('textarea').evaluate((node) => {
    const bar = node.previousElementSibling!.getBoundingClientRect()
    return node.getBoundingClientRect().top - bar.bottom
  })
  expect(inText, 'in running text').toBe(0)

  // Any other text stands 16 px below the bar.
  await openBars(page, [ribbon(3, 'reading')])
  const below = await page.locator('.ribbon + *').evaluate((node) => {
    const bar = node.previousElementSibling!.getBoundingClientRect()
    return node.getBoundingClientRect().top - bar.bottom
  })
  expect(below).toBe(16)
})

test('hidden words leave a button as wide as its visible one', async ({ page }) => {
  await openBars(page, [ribbon(2).replaceAll(' inert', '')])
  const widths = () =>
    page
      .locator('#toolbar-1 button')
      .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().width))
  const before = await widths()
  await page
    .locator('#toolbar-1 .visually-hidden')
    .evaluateAll((words) => words.forEach((word) => word.remove()))
  expect(await widths()).toEqual(before)
})

test('on a phone a Ribbon takes almost half of the window, with large text nearly all of it', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const [text, least, most] of [
    [16, 0.44, 0.5],
    [32, 0.85, 1],
  ]) {
    await setTextSize(page, text)
    await page.goto('/komponenten/ribbon')
    const { height } = (await page.locator('.example-with-script .ribbon').boundingBox())!
    expect(height / 844, `${text} px`).toBeGreaterThan(least)
    expect(height / 844, `${text} px`).toBeLessThan(most)
    // Three names stand beside each other at the usual size. A tab is as high as its word needs.
    const { names } = await page.locator('.example-with-script .ribbon').evaluate((bar) => ({
      names: [...bar.querySelectorAll('.ribbon-tab')].map((name) => {
        const { top, height: high } = name.getBoundingClientRect()
        return { top: Math.round(top), high }
      }),
    }))
    expect(new Set(names.map(({ top }) => top)).size, 'rows').toBe(text === 16 ? 1 : 2)
    for (const { high } of names) expect(high).toBeLessThan(text === 16 ? 49 : 70)
  }

  // Also on the narrowest phone no word of a button breaks, such as „Alternativtexte“ and „Kommentieren“.
  await page.setViewportSize({ width: 320, height: 844 })
  const margin = '<style>main { padding-inline: 6.25vw !important }</style>'
  await openBars(page, [ribbon(4), margin, ...SCRIPTS])
  await expect(page.locator('.toolbar', { hasText: 'Alternativtexte' })).toHaveCount(1)
  expect(await brokenWords(page)).toEqual([])
})

test('paper leaves a Ribbon out and shows its pictures, with lines around the bar and its tabs', async ({
  page,
}) => {
  await page.emulateMedia({ media: 'print' })
  await openBars(page, [ribbon(3), ...SCRIPTS])
  await expect(page.locator('.ribbon')).toBeHidden()
  await expect(page.locator('textarea'), 'its text').toBeVisible()
  await expect(page.locator('textarea')).toHaveCSS('border-top-width', '2px')

  await openWithStyles(
    page,
    `<main><figure class="example"><div class="example-stage" inert>${EDITOR}</div></figure></main>`,
  )
  await expect(page.locator('.ribbon')).toBeVisible()
  const { bar, names, toolbar } = await readBoxes(page)
  const [control, quiet, ornament] = await computed(page, [
    'var(--dbf-color-role-border-control)',
    'var(--dbf-color-role-border)',
    'var(--dbf-color-role-ornament)',
  ])
  const [open, closed] = names
  expect(
    await shownAt(page, [
      { x: open.left + 20, y: open.top + 2 },
      { x: names.at(-1)!.right + 30, y: toolbar.top + 0.5 },
      { x: bar.left + 0.5, y: toolbar.top + 30 },
      { x: open.left + 0.5, y: open.top + 30 },
      { x: closed.left + 0.5, y: closed.top + 30 },
    ]),
  ).toEqual([ornament, control, control, control, quiet])
  // No line between the open tab and its buttons, there either.
  const across = Array.from({ length: 7 }, (_, step) => ({
    x: open.left + 20,
    y: toolbar.top - 3 + step,
  }))
  expect(new Set(await shownAt(page, across)).size).toBe(1)
  // Printers leave out surfaces, except where a rule says that they matter.
  const piece = await page
    .getByRole('tablist')
    .evaluate((list) => getComputedStyle(list, '::after').printColorAdjust)
  expect(piece, 'what covers that line').toBe('exact')
})

/** All names of a Ribbon as they are painted, with everything around them that a frame or a ring can cover. */
async function portrait(page: Page): Promise<Buffer> {
  const { x, y, width, height } = (await page.getByRole('tablist').boundingBox())!
  return page.screenshot({ clip: { x: x - 8, y: y - 8, width: width + 16, height: height + 16 } })
}

for (const [mode, options] of Object.entries(MODES))
  test(`the picture of the states shows what pointer and focus do, ${mode}`, async ({ page }) => {
    await page.emulateMedia({ ...options, reducedMotion: 'reduce' })
    const figure = (stage: string) =>
      `<main><figure class="example"><div class="example-stage">${stage}</div></figure></main>`
    for (const width of [900, 390]) {
      await page.setViewportSize({ width, height: 800 })
      await openWithStyles(page, figure(STATES))
      const picture = await portrait(page)
      await openWithStyles(page, figure(STATES.replaceAll(' demo-', ' without-')))
      const rest = await portrait(page)
      const apart = async (other: Buffer) => farthestApart(page, await portrait(page), other)
      expect(await apart(picture), `${width} px, before`).toBeGreaterThan(LOOKS_THE_SAME)

      const [open, closed] = await page.getByRole('tab').all()
      await open.focus()
      await page.keyboard.press('Shift')
      await closed.hover()
      expect(await apart(picture), `${width} px`).toBeLessThan(LOOKS_THE_SAME)

      // Nothing of both stays once they have left, also not in a contrast theme, in which the browser colors the
      // frames of a button itself.
      await page.mouse.move(0, 0)
      await open.evaluate((tab: HTMLElement) => tab.blur())
      expect(await apart(rest), `${width} px, afterwards`).toBeLessThan(LOOKS_THE_SAME)
    }
  })

for (const more of ['no-preference', 'more'] as const)
  test(`the picture of two phones shows what a phone shows, contrast: ${more}`, async ({
    playwright,
    baseURL,
  }) => {
    const parts =
      '.field-label, .ribbon, .ribbon-tab, .toolbar, .toolbar :is(legend, button, label), .field-input'
    const { count, faults } = await comparePhones(playwright, baseURL, PHONES, parts, {
      contrast: more,
    })
    expect(faults).toEqual([])
    expect(count).toBe(17)
  })

test('a Ribbon alone in its box leaves no room below it', async ({ page }) => {
  await openWithStyles(page, `<main style="display: flow-root">${STATES}</main>`)
  const below = await page.locator('.ribbon').evaluate((bar) => {
    const box = bar.parentElement!.getBoundingClientRect()
    return box.bottom - bar.getBoundingClientRect().bottom
  })
  expect(below).toBe(0)
})

test('two Ribbons of a comparison stand one below the other, as wide as the column', async ({
  page,
}) => {
  await openWithStyles(
    page,
    `<main><figure class="example" style="max-inline-size: 700px"><div class="example-stage" inert>${SIDES}</div></figure></main>`,
  )
  const [one, other] = await page
    .locator('.ribbon')
    .evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().toJSON() as DOMRect))
  expect(other.left).toBe(one.left)
  expect(other.top).toBeGreaterThan(one.bottom)
  // Side by side each would have the width of a phone, in which its buttons take several rows more.
  expect(one.width).toBeGreaterThan(500)
})
