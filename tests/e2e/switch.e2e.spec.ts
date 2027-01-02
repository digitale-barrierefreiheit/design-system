/**
 * Switches (docs/komponenten/switch.md, D-081): names, descriptions and groups are tested with the
 * other choices in choices.e2e.spec.ts, together with the target of 44 CSS px and the words beside or
 * below the control; the Enter key in toggle-button.e2e.spec.ts. Here is what only a switch has. „On“
 * shows in two ways: the track filled in the blue of the buttons and the knob at its end. Where its author
 * wants it, and for everybody who has asked their device for more contrast, a check mark in the room that
 * the knob has left is a third. Each reaches 3 : 1 against what
 * surrounds it, also under a pointer, in light and dark mode, and all of them stay on paper; in contrast
 * themes the system color of selection fills the track, and under a pointer the frame grows to twice its
 * width. Not available, a switch is gray, on or off, and stays so under a pointer. The knob slides, unless
 * people ask for less motion, and moves to the left where text runs to the left. A list may put its
 * switches at the end of their rows: all rows are then as wide as the longest, so that the switches stand
 * right behind the longest words, and in an enlarged window a switch comes into view together with its
 * words; the whole row switches, also between the two. No switch stands in a form that people send, and
 * every one reports its state as a switch. The notice after a change that could not be saved stands right
 * below its switch, or below its hint, so that no switch above it moves; every switch of the sample has a
 * region of its own for it, which takes no room while it is empty. Both hold wherever the switches stand.
 * Where the switch stands at the lower edge of the window, the script that the page names brings the notice
 * into view. In a very narrow window the words stand below the control, as a picture shows. Where the page
 * compares two forms, the two sides stand further apart than a switch and its words.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio } from './contrast'
import { narrowPicture } from './narrow-picture'
import { ROUTES } from './routes'
import { samples } from './samples'
import { checkNotice } from './switch-notice'

const SWITCH = '/komponenten/switch'

/** The switches of the page that people can use, in the order of the page, as they are by default. */
const LIVE =
  'main .example-stage:not([inert]) .switch:not(.switch-with-check-mark) > .switch-control:not(:disabled)'

/** The same with a check mark, which the author of a page may choose: first one that is on, then one that is off. */
const WITH_CHECK_MARK =
  'main .example-stage:not([inert]) .demo-column .switch-with-check-mark > .switch-control'

/**
 * Reads what a switch shows: its track, the place of its knob and its check mark, once the knob has
 * arrived and the colors have changed.
 *
 * @param control - The input.
 */
const look = (control: Locator) =>
  control.evaluate(async (input) => {
    await Promise.all(input.getAnimations({ subtree: true }).map(({ finished }) => finished))
    const track = getComputedStyle(input)
    const knob = getComputedStyle(input, '::before')
    const mark = getComputedStyle(input, '::after')
    // The room inside the frame, which the knob slides along.
    const room = input.clientWidth
    const size = 2 * parseFloat(knob.borderTopWidth)
    const start = parseFloat(track.direction === 'rtl' ? knob.right : knob.left)
    return {
      fill: track.backgroundColor,
      frame: track.borderTopColor,
      // The focus ring; in contrast themes also what makes the frame wider under a pointer.
      outline: [track.outlineStyle, track.outlineWidth, track.outlineColor, track.outlineOffset],
      knob: knob.borderTopColor,
      size,
      // How far the knob lies from the start and from the end of the track.
      fromStart: start,
      fromEnd: room - start - size,
      // A border draws the check mark, in a box as large as the track is high: the mark itself begins a
      // quarter of that in and ends three quarters in (check-mark.ts measures it).
      mark: mark.content === 'none' ? null : mark.borderTopColor,
      markFrom:
        parseFloat(track.direction === 'rtl' ? mark.right : mark.left) + parseFloat(mark.width) / 4,
      markWidth: parseFloat(mark.width) / 2,
    }
  })

test('every switch is one in the accessibility tree, reports whether it is on, and stands in no form that people send', async ({
  page,
}) => {
  let checked = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const count = await page.locator('main .switch-control').count()
    if (count === 0) continue
    // A form that people send holds a checkbox instead: a switch promises that it works at once.
    expect(
      await page
        .locator('main :is(form, .form):has([type="submit"], .button) .switch-control')
        .count(),
      `${route}: a switch in a form with a button`,
    ).toBe(0)
    // One in a closed popover is there for nobody before somebody opens it.
    const selector =
      'main .example-stage:not([inert]) .switch-control:not([popover]:not(:popover-open) *)'
    const shown = await page.locator(selector).evaluateAll((inputs) =>
      (inputs as HTMLInputElement[]).map((input) => ({
        type: input.type,
        checked: String(input.checked),
        label: input.closest('label')!.textContent!.replace(/\s+/g, ' ').trim(),
      })),
    )
    const tree = await accessibleElements(page, selector)
    shown.forEach((input, index) => {
      const where = `${route}: switch „${input.label}“`
      expect(input.type, where).toBe('checkbox')
      expect(tree[index].role, where).toBe('switch')
      expect(tree[index].name, where).toBe(input.label)
      expect(tree[index].state('checked'), where).toBe(input.checked)
      checked += 1
    })
  }
  expect(checked).toBeGreaterThan(3)
})

/**
 * Checks the signs of a switch that is on – the fill, the knob at the end and, if its author chose one or
 * the device asks for more contrast, the check mark – and those of one that is off, with their contrasts.
 *
 * @param page - The page.
 * @param control - The input.
 * @param on - Whether it is on.
 * @param where - What the messages call it.
 */
async function checkSigns(page: Page, control: Locator, on: boolean, where: string): Promise<void> {
  const marked = await control.evaluate(
    (input) =>
      Boolean(input.closest('.switch-with-check-mark')) ||
      matchMedia('(prefers-contrast: more)').matches,
  )
  const [background] = await computed(page, ['var(--dbf-color-role-background)'])
  const seen = await look(control)
  const text = `${where}: ${JSON.stringify(seen)}`
  const fill = luminance(await painted(page, [background, seen.fill]))
  const contrast = async (color: string, against = fill) =>
    ratio(luminance(await painted(page, [background, color])), against)
  const beside = luminance(background)
  expect(
    await contrast(seen.frame, beside),
    `frame against the page, ${text}`,
  ).toBeGreaterThanOrEqual(3)
  expect(await contrast(seen.knob), `knob on the track, ${text}`).toBeGreaterThanOrEqual(3)
  if (on) {
    expect(
      await contrast(seen.fill, beside),
      `track against the page, ${text}`,
    ).toBeGreaterThanOrEqual(3)
    expect(seen.fromEnd, `knob at the end, ${text}`).toBeCloseTo(2, 0)
    expect(seen.fromStart, text).toBeGreaterThan(seen.size)
    if (marked) {
      expect(seen.mark, `check mark, ${text}`).not.toBeNull()
      expect(await contrast(seen.mark!), `check mark on the track, ${text}`).toBeGreaterThanOrEqual(
        3,
      )
      // The mark stands in the middle of the room before the knob and does not touch it.
      const [before, after] = [seen.markFrom, seen.fromStart - seen.markFrom - seen.markWidth]
      expect(before, text).toBeGreaterThanOrEqual(3)
      expect(after, text).toBeGreaterThanOrEqual(3)
      expect(Math.abs(before - after), text).toBeLessThanOrEqual(1)
    } else {
      expect(seen.mark, `no check mark by default, ${text}`).toBeNull()
    }
  } else {
    expect(seen.fromStart, `knob at the start, ${text}`).toBeCloseTo(2, 0)
    expect(seen.fromEnd, text).toBeGreaterThan(seen.size)
    expect(seen.mark, `no check mark, ${text}`).toBeNull()
  }
}

for (const [colorScheme, contrast] of [
  ['light', 'no-preference'],
  ['dark', 'no-preference'],
  ['light', 'more'],
  ['dark', 'more'],
] as const) {
  test(`„on“ shows in two ways, and in a third where the author wants a check mark or the device asks for more contrast, each at 3 : 1, also under a pointer, in ${colorScheme} mode${contrast === 'more' ? ' with more contrast' : ''}`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, contrast })
    const page = await context.newPage()
    await page.goto(SWITCH)
    const [action, actionHover, background, text] = await computed(page, [
      'var(--dbf-color-role-action)',
      'var(--dbf-color-role-action-hover)',
      'var(--dbf-color-role-background)',
      'var(--dbf-color-role-text)',
    ])
    const seen: boolean[] = []
    for (const selector of [LIVE, WITH_CHECK_MARK]) {
      for (const index of [0, 1]) {
        const control = page.locator(selector).nth(index)
        const on = await control.isChecked()
        seen.push(on)
        await page.mouse.move(0, 0)
        await checkSigns(page, control, on, on ? 'on' : 'off')
        expect((await look(control)).fill, on ? 'filled in the blue of the buttons' : 'empty').toBe(
          on ? action : background,
        )
        await control.hover()
        await checkSigns(page, control, on, `${on ? 'on' : 'off'}, under a pointer`)
        // On, the blue changes; off, frame and knob take the color of text and the track a tint of it.
        const hovered = await look(control)
        if (on) expect(hovered).toMatchObject({ fill: actionHover, frame: actionHover })
        else {
          expect(hovered).toMatchObject({ frame: text, knob: text })
          const tint = await painted(page, [background, hovered.fill])
          expect(tint, 'a tint of the color of text').not.toBe(background)
          expect(ratio(luminance(tint), luminance(background)), 'no fill').toBeLessThan(1.5)
        }
        // A click on the words switches as well as one on the track.
        await control.locator('xpath=..').click({ position: { x: 80, y: 22 } })
        await expect(control).toBeChecked({ checked: !on })
        await checkSigns(page, control, !on, `${on ? 'off' : 'on'} after a click on the words`)
      }
    }
    expect(seen, 'one that is on and one that is off of each kind').toEqual([
      true,
      false,
      true,
      false,
    ])
    await context.close()
  })
}

for (const [mode, options] of [
  ['light mode', { colorScheme: 'light' }],
  ['dark mode', { colorScheme: 'dark' }],
  ['a light contrast theme', { colorScheme: 'light', forcedColors: 'active' }],
  ['a dark contrast theme', { colorScheme: 'dark', forcedColors: 'active' }],
  ['print', { media: 'print' }],
] as const) {
  test(`with more contrast, every switch that is on shows the check mark that the variant has, in ${mode}`, async ({
    page,
  }) => {
    await page.emulateMedia({ ...options, contrast: 'more' })
    await page.goto(SWITCH)
    const controls = page.locator('main .switch-control')
    /** How many of each kind were seen, so that none is missing. */
    const kinds = { off: 0, on: 0, 'on, not available': 0 }
    for (const control of await controls.all()) {
      const label = control.locator('xpath=..')
      const variant = await label.evaluate((element) =>
        element.classList.contains('switch-with-check-mark'),
      )
      if (variant) continue
      const plain = await look(control)
      if (!(await control.isChecked())) {
        expect(plain.mark, 'no check mark on one that is off').toBeNull()
        kinds.off += 1
        continue
      }
      await label.evaluate((element) => element.classList.add('switch-with-check-mark'))
      expect(plain.mark).not.toBeNull()
      expect(plain).toEqual(await look(control))
      kinds[(await control.isDisabled()) ? 'on, not available' : 'on'] += 1
    }
    for (const [kind, count] of Object.entries(kinds)) expect(count, kind).toBeGreaterThan(0)
  })
}

test('where text runs from right to left, the knob of a switch that is on stands at the left', async ({
  page,
}) => {
  await page.goto(SWITCH)
  await page.locator('html').evaluate((root) => root.setAttribute('dir', 'rtl'))
  const control = page.locator(LIVE).first()
  const seen = await look(control)
  expect(seen.fromEnd, JSON.stringify(seen)).toBeCloseTo(2, 0)
  // From the left edge of the track, whatever the reading direction.
  expect(
    await control.evaluate((input) => parseFloat(getComputedStyle(input, '::before').left)),
  ).toBeCloseTo(2, 0)
})

test('the knob slides for a moment, and jumps where people ask for less motion', async ({
  page,
}) => {
  for (const [reducedMotion, seconds] of [
    ['no-preference', 0.12],
    ['reduce', 0],
  ] as const) {
    await page.emulateMedia({ reducedMotion })
    await page.goto(SWITCH)
    const slide = await page
      .locator(LIVE)
      .first()
      .evaluate((input) => {
        const { transitionProperty, transitionDuration } = getComputedStyle(input, '::before')
        return { transitionProperty, seconds: parseFloat(transitionDuration) }
      })
    expect(slide.seconds, reducedMotion).toBe(seconds)
    if (seconds > 0) expect(slide.transitionProperty).toBe('inset-inline-start')
  }
})

test('not available, a switch is gray on or off, still shows which, and stays so under a pointer and when clicked', async ({
  page,
}) => {
  await page.goto(SWITCH)
  const [filled, onFilled, surface, border, muted] = await computed(page, [
    'var(--dbf-color-role-selected-disabled)',
    'var(--dbf-color-role-on-selected-disabled)',
    'var(--dbf-color-role-surface-disabled)',
    'var(--dbf-color-role-border)',
    'var(--dbf-color-role-text-muted)',
  ])
  const disabled = page.locator('main .switch-control:disabled')
  await expect(disabled).toHaveCount(2)
  for (const index of [0, 1]) {
    const control = disabled.nth(index)
    const label = page.locator('main .switch:has(> :disabled)').nth(index)
    const on = await control.isChecked()
    const before = await look(control)
    if (on) {
      expect(before).toMatchObject({ fill: filled, frame: filled, knob: onFilled, mark: null })
      expect(before.fromEnd).toBeCloseTo(2, 0)
      // With a check mark, which no example on the page shows for one that is not available.
      await label.evaluate((element) => element.classList.add('switch-with-check-mark'))
      expect(await look(control)).toMatchObject({
        fill: filled,
        frame: filled,
        knob: onFilled,
        mark: onFilled,
      })
      await label.evaluate((element) => element.classList.remove('switch-with-check-mark'))
    } else {
      expect(before).toMatchObject({ fill: surface, frame: border, mark: null })
      expect(before.fromStart).toBeCloseTo(2, 0)
    }
    expect(await label.evaluate((element) => getComputedStyle(element).color)).toBe(muted)
    await label.hover({ force: true })
    expect(await look(control), 'under a pointer').toEqual(before)
    await label.click({ force: true })
    expect(await control.isChecked(), 'after a click').toBe(on)
  }
})

test('on paper a switch that is on keeps its fill, whatever the settings of the printer', async ({
  page,
}) => {
  await page.emulateMedia({ media: 'print' })
  await page.goto(SWITCH)
  const [paper, selected] = await computed(page, [
    'var(--dbf-color-role-background)',
    'var(--dbf-color-role-selected)',
  ])
  for (const selector of [LIVE, WITH_CHECK_MARK]) {
    for (const index of [0, 1]) {
      const control = page.locator(selector).nth(index)
      const on = await control.isChecked()
      await checkSigns(page, control, on, `${on ? 'on' : 'off'}, on paper`)
      expect((await look(control)).fill, on ? 'filled' : 'empty').toBe(on ? selected : paper)
      // Browsers leave out backgrounds when they print, unless the page asks for them.
      if (on) {
        expect(await control.evaluate((input) => getComputedStyle(input).printColorAdjust)).toBe(
          'exact',
        )
      }
    }
  }
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme, a switch that is on is filled in the color of selection, the frame doubles under a pointer, and one that is not available takes GrayText`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    await page.goto(SWITCH)
    const [canvas, canvasText, grayText, highlight, highlightText] = await page.evaluate(() => {
      const probe = document.createElement('span')
      probe.style.forcedColorAdjust = 'none'
      document.body.append(probe)
      const names = ['Canvas', 'CanvasText', 'GrayText', 'Highlight', 'HighlightText']
      const read = names.map((color) => {
        probe.style.color = color
        return getComputedStyle(probe).color
      })
      probe.remove()
      return read
    })
    const looks = [
      {
        selector: LIVE,
        on: { fill: highlight, frame: canvasText, knob: highlightText, mark: null },
        off: { fill: canvas, frame: canvasText, knob: canvasText, mark: null },
      },
      {
        selector: WITH_CHECK_MARK,
        on: { fill: highlight, frame: canvasText, knob: highlightText, mark: highlightText },
        off: { fill: canvas, frame: canvasText, knob: canvasText, mark: null },
      },
      {
        selector: 'main .switch-control:disabled',
        on: { fill: grayText, frame: grayText, knob: canvas, mark: null },
        off: { fill: canvas, frame: grayText, knob: grayText, mark: null },
      },
    ]
    for (const { selector, on: isOn, off: isOff } of looks) {
      for (const index of [0, 1]) {
        const control = page.locator(selector).nth(index)
        const on = await control.isChecked()
        const seen = await look(control)
        const where = `${selector} ${index}: ${JSON.stringify(seen)}`
        expect(seen, where).toMatchObject(on ? isOn : isOff)
        expect(on ? seen.fromEnd : seen.fromStart, where).toBeCloseTo(2, 0)
      }
    }
    // Under a pointer the frame doubles, like that of a toggle button: an outline of 3 px that covers half
    // of the frame of 2 px, so that no line runs between them. Off, it takes the color of selection; on, it
    // keeps the color of text, or it would melt into the fill. The demonstrations show the same.
    const [{ on: isOn, off: isOff }] = looks
    const wide = (color: string) => ['solid', '3px', color, '-1px']
    for (const selector of [LIVE, 'main .demo-pointer > .switch-control']) {
      for (const index of [0, 1]) {
        const control = page.locator(selector).nth(index)
        if (selector === LIVE) {
          expect((await look(control)).outline[0], 'at rest').toBe('none')
          await control.hover()
        }
        expect(await look(control), `under a pointer: ${selector} ${index}`).toMatchObject(
          (await control.isChecked())
            ? { ...isOn, outline: wide(canvasText) }
            : { ...isOff, frame: highlight, outline: wide(highlight) },
        )
      }
    }
    // One that is not available stays as it is, and a check mark on it takes the color of the theme too.
    const disabled = page.locator('main .switch-control:disabled').first()
    await disabled.hover({ force: true })
    expect((await look(disabled)).outline[0], 'not available, under a pointer').toBe('none')
    await disabled.evaluate((input) => input.parentElement!.classList.add('switch-with-check-mark'))
    expect((await look(disabled)).mark, 'not available, with a check mark').toBe(canvas)
    // With the focus, the outline is the focus ring, also under a pointer.
    const focused = page.locator(LIVE).first()
    await focused.press('Tab')
    await page.keyboard.press('Shift+Tab')
    await expect(focused).toBeFocused()
    const ring = await look(focused)
    expect(ring.outline).toEqual(['solid', '3px', highlight, '2px'])
    await focused.hover()
    expect(await look(focused), 'the focus ring under a pointer').toEqual(ring)
    await context.close()
  })
}

for (const [kind, className] of [
  ['before their words', 'field-choices'],
  ['at the end of their rows', 'field-choices switches-at-end'],
] as const) {
  test(`with switches ${kind}, the notice after a change that could not be saved stands right below its switch, and its empty region takes no room`, async ({
    page,
  }) => {
    await page.goto(SWITCH)
    // The example shows the notice alone; on a page it comes into a region that is there from the start.
    const seen = await page
      .locator('main .field-choices')
      .filter({ has: page.locator('.notice') })
      .evaluate((list, names) => {
        list.className = names
        const notice = list.querySelector('.notice')!
        const [first, second] = [...list.querySelectorAll('.switch')]
        const read = () => {
          const [above, box, below] = [first, notice, second].map((element) =>
            element.getBoundingClientRect(),
          )
          return { switch: above.top, gaps: [box.top - above.bottom, below.top - box.bottom] }
        }
        const example = read()
        const follows = notice.previousElementSibling === first
        const region = document.createElement('div')
        region.setAttribute('aria-live', 'assertive')
        notice.replaceWith(region)
        const empty = first.getBoundingClientRect().top
        region.append(notice)
        const inRegion = read()
        region.replaceWith(notice)
        return { follows, example, empty, inRegion }
      }, className)
    const text = JSON.stringify(seen)
    expect(seen.follows, 'right below its switch').toBe(true)
    // It belongs to the switch above it, so it stands closer to that one than to the next.
    const [above, below] = seen.example.gaps
    expect(above, `below its switch, ${text}`).toBeCloseTo(8, 0)
    expect(below, `above the next switch, ${text}`).toBeCloseTo(24, 0)
    expect(seen.inRegion, 'in its region').toEqual(seen.example)
    expect(seen.empty, 'the switch stays where it is when the notice comes').toBe(
      seen.inRegion.switch,
    )

    // Empty, a region leaves the list as it is without one: between two switches, after a hint, at the
    // end. The rows are as far from each other as in a list with switches before their words.
    const measure = (parts: string[], names: string) =>
      page
        .locator('main .example-stage')
        .first()
        .evaluate(
          (stage, [html, names]) => {
            const list = document.createElement('div')
            list.className = names
            list.innerHTML = html
            stage.append(list)
            const { top, height } = list.getBoundingClientRect()
            const places = [...list.querySelectorAll('.switch')].map(
              (label) => label.getBoundingClientRect().top - top,
            )
            list.remove()
            return { places, height }
          },
          [parts.join(''), names],
        )
    const label =
      '<label class="switch"><input class="switch-control" type="checkbox" role="switch">Untertitel</label>'
    // So short that it takes one line in both kinds of lists.
    const hint = '<p class="field-choice-hint">Eine Stimme beschreibt das Bild.</p>'
    const region = '<div aria-live="assertive"></div>'
    for (const parts of [
      [label, region, label, region],
      [label, hint, region, label, hint, region],
      [label, hint, region, label, region],
    ]) {
      const plain = await measure(
        parts.filter((part) => part !== region),
        'field-choices',
      )
      expect(plain.places.length).toBe(2)
      expect(await measure(parts, className), parts.join('')).toEqual(plain)
    }
  })
}

test('every switch of the sample brings an empty region for its notice, below its hint where it has one', async ({
  page,
}) => {
  await page.goto(SWITCH)
  const regions = await page.evaluate((html) => {
    const sample = document.createElement('div')
    sample.innerHTML = html
    return [...sample.querySelectorAll('.switch')].map((element) => {
      const next = element.nextElementSibling
      const place = next?.matches('.field-choice-hint') ? next.nextElementSibling : next
      return { live: place?.getAttribute('aria-live'), empty: place?.matches(':empty') }
    })
  }, samples('komponenten/switch', 'html')[0])
  expect(regions.length).toBeGreaterThan(1)
  for (const place of regions) expect(place).toEqual({ live: 'assertive', empty: true })
})

test('below a switch at the lower edge of the window, the notice comes into view with the script that the page names', ({
  page,
}) => checkNotice(page))

/**
 * Reads where the switches of the list at the end of its rows stand, from the start of the reading direction.
 * The example has short words and no sentence about one setting: that one comes below the last switch here.
 *
 * @param page - The page of the switch.
 * @param longWords - Longer words for the last switch.
 */
const rowsAtEnd = (page: Page, longWords = '') =>
  page.locator('main .switches-at-end').evaluate((list, longWords) => {
    if (longWords) {
      const last = list.querySelector('.switch:last-child')!
      last.replaceChildren(last.querySelector('.switch-control')!, longWords)
    }
    const hint = document.createElement('p')
    hint.className = 'field-choice-hint'
    hint.textContent = 'Eine Stimme beschreibt, was im Bild zu sehen ist.'
    list.append(hint)
    const rtl = getComputedStyle(list).direction === 'rtl'
    const box = list.getBoundingClientRect()
    const place = ({ left, right, top, bottom }: DOMRect) => ({
      start: rtl ? box.right - right : left - box.left,
      end: rtl ? box.right - left : right - box.left,
      top,
      bottom,
    })
    const words = (element: Element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      const rects = [...range.getClientRects()].filter(({ width }) => width > 1).map(place)
      return {
        start: Math.min(...rects.map(({ start }) => start)),
        end: Math.max(...rects.map(({ end }) => end)),
        top: Math.min(...rects.map(({ top }) => top)),
        bottom: Math.max(...rects.map(({ bottom }) => bottom)),
      }
    }
    return {
      width: box.width,
      textSize: parseFloat(getComputedStyle(list).fontSize),
      rows: [...list.querySelectorAll('.switch')].map((label) => {
        const control = label.querySelector('.switch-control')!
        // The input stands before the words in the document, so what follows it is the label.
        const text = document.createElement('span')
        text.append(...[...label.childNodes].filter((node) => node !== control))
        label.append(text)
        return {
          row: place(label.getBoundingClientRect()),
          control: place(control.getBoundingClientRect()),
          words: words(text),
        }
      }),
      hint: words(hint),
    }
  }, longWords)

for (const [width, direction] of [
  [1280, 'ltr'],
  [1280, 'rtl'],
  [320, 'ltr'],
] as const) {
  test(`switches at the end of the row stand in one line, right behind the longest words, at ${width} px, ${direction}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(SWITCH)
    await page.locator('html').evaluate((root, dir) => root.setAttribute('dir', dir), direction)
    const { width: list, rows, hint } = await rowsAtEnd(page)
    const text = JSON.stringify({ list, rows, hint })
    expect(rows.length).toBe(3)
    const { end } = rows[0].row
    for (const { row, control, words } of rows) {
      expect(row.start, `the row at the start, ${text}`).toBeCloseTo(0, 0)
      expect(row.end, `all rows equally wide, ${text}`).toBeCloseTo(end, 0)
      expect(words.start, `words at the start, ${text}`).toBeCloseTo(0, 0)
      expect(control.end, `switch at the end, ${text}`).toBeCloseTo(end, 0)
      // Beside the first line of the words.
      expect(control.top, text).toBeLessThan(words.bottom)
      expect(words.top, text).toBeLessThan(control.bottom)
      expect(row.bottom - row.top, `a target of 44 px, ${text}`).toBeGreaterThanOrEqual(43.5)
    }
    // The longest words decide: 12 px behind them, not at the edge of the page.
    const gaps = rows.map(({ control, words }) => control.start - words.end)
    expect(Math.min(...gaps), text).toBeGreaterThan(11)
    expect(Math.min(...gaps), text).toBeLessThan(14)
    // The sentence about one setting stands below its words. It may be wider than the rows and leaves
    // them as they are.
    expect(hint.start, text).toBeCloseTo(0, 0)
    expect(hint.top, text).toBeGreaterThan(rows[2].words.bottom - 1)
    expect(hint.end, text).toBeGreaterThan(end)
    expect(hint.end, text).toBeLessThanOrEqual(list + 0.5)
  })
}

test('at the end of the row, long words wrap before their switch, in rows no wider than a large phone', async ({
  page,
}) => {
  await page.goto(SWITCH)
  const long = 'Videos immer mit Untertiteln und mit Audiodeskription abspielen'
  const { textSize, rows } = await rowsAtEnd(page, long)
  const text = JSON.stringify({ textSize, rows })
  const { control, words, row } = rows[2]
  expect(row.end, `no wider than 24 times the text, ${text}`).toBeLessThanOrEqual(
    24 * textSize + 0.5,
  )
  expect(words.bottom - words.top, `more than one line, ${text}`).toBeGreaterThan(2 * textSize)
  expect(words.end, `words clear of the switch, ${text}`).toBeLessThanOrEqual(control.start - 11)
  expect(control.top, `beside their first line, ${text}`).toBeLessThan(words.top + 1.5 * textSize)
  for (const { control: other } of rows) expect(other.end, text).toBeCloseTo(control.end, 0)
})

test('in a window enlarged four times, the Tab key brings a switch at the end of its row into view together with its words', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto(SWITCH)
  await page.evaluate(() => document.fonts.ready)
  const controls = page.locator('main .switches-at-end .switch-control')
  await controls.first().scrollIntoViewIfNeeded()
  await controls.first().evaluate((input) => (input as HTMLElement).focus({ preventScroll: true }))
  await page.keyboard.press('Shift+Tab')
  // Enlarged with two fingers, a window shows a part of the page, as a magnifier does.
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 4 })
  const inView = (control: Locator) =>
    control.evaluate((input) => {
      const { offsetLeft: left, width } = visualViewport!
      const share = (box: DOMRect) =>
        Math.max(0, Math.min(box.right, left + width) - Math.max(box.left, left)) / box.width
      // The words follow the control, between the comments that Vue leaves around them.
      const words = document.createRange()
      words.setStartAfter(input)
      words.setEndAfter(input.closest('label')!.lastChild!)
      return {
        control: Math.round(100 * share(input.getBoundingClientRect())),
        words: Math.round(100 * share(words.getBoundingClientRect())),
      }
    })
  expect(await inView(controls.first()), 'before').toEqual({ control: 0, words: 0 })
  expect(await controls.count()).toBe(3)
  for (const control of await controls.all()) {
    await page.keyboard.press('Tab')
    await expect(control).toBeFocused()
    await expect.poll(() => inView(control)).toEqual({ control: 100, words: 100 })
  }
})

test('at the end of the row, a click between the words and the switch switches it', async ({
  page,
}) => {
  await page.goto(SWITCH)
  const label = page.locator('main .switches-at-end .switch').first()
  const control = label.locator('.switch-control')
  const on = await control.isChecked()
  // Short words beside longer ones: a gap stands between them and their switch.
  const between = await label.evaluate((element) => {
    const input = element.querySelector('.switch-control')!
    const words = document.createRange()
    words.setStartAfter(input)
    words.setEndAfter(element.lastChild!)
    const row = element.getBoundingClientRect()
    const [start, end] = [
      words.getBoundingClientRect().right - row.left,
      input.getBoundingClientRect().left - row.left,
    ]
    return { gap: end - start, x: (start + end) / 2, y: row.height / 2 }
  })
  expect(between.gap).toBeGreaterThan(40)
  await label.click({ position: between })
  await expect(control).toBeChecked({ checked: !on })
  // Before its words, a switch is only as wide as both: a click beside them switches nothing.
  const plain = page.locator(LIVE).first()
  const before = await plain.isChecked()
  await plain.scrollIntoViewIfNeeded()
  const beside = await plain.evaluate((input) => {
    const words = document.createRange()
    words.selectNodeContents(input.closest('label')!)
    const { right, top, bottom } = [...words.getClientRects()].at(-1)!
    return { x: right + 24, y: (top + bottom) / 2 }
  })
  await page.mouse.click(beside.x, beside.y)
  await expect(plain).toBeChecked({ checked: before })
  // The same click on the words switches it, so it is the place that makes the difference.
  await page.mouse.click(beside.x - 32, beside.y)
  await expect(plain).toBeChecked({ checked: !before })
})

test('in a window narrower than 20 rem, switches stand above their words, wherever they stand otherwise', async ({
  page,
}) => {
  await page.setViewportSize({ width: 19 * 16, height: 900 })
  await page.goto(SWITCH)
  const { rows, hint } = await rowsAtEnd(page)
  const text = JSON.stringify({ rows, hint })
  for (const { control, words } of rows) {
    expect(control.start, `switch at the start, ${text}`).toBeCloseTo(0, 0)
    expect(words.start, `words at the start, ${text}`).toBeCloseTo(0, 0)
    expect(words.top, `words below the switch, ${text}`).toBeGreaterThanOrEqual(control.bottom)
  }
  expect(hint.start, text).toBeCloseTo(0, 0)
  // The same rows as in a list whose switches stand before their words.
  const heights = (selector: string) =>
    page
      .locator(selector)
      .evaluateAll((labels) => labels.map((label) => label.getBoundingClientRect().height))
  const [first] = await heights('main .switches-at-end .switch')
  const [plain] = await heights('main .field-choices:not(.switches-at-end) .switch')
  expect(first).toBeCloseTo(plain, 0)
})

test('the picture of a narrow window shows what switches look like there', async ({ page }) => {
  const { picture, real } = await narrowPicture(page, SWITCH)
  expect(picture.length).toBeGreaterThan(5)
  expect(picture).toEqual(real)
})

for (const [width, media] of [
  [1280, 'screen'],
  [640, 'screen'],
  [642, 'print'],
] as const) {
  test(`in every row of a comparison, the two sides stand further apart than a switch and its words, at ${width} px on ${media === 'print' ? 'paper' : 'screens'}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ media })
    await page.goto(SWITCH)
    // The picture of a narrow window keeps its width and stands below its neighbour where there is no room.
    const figures = page.locator('main .demo-columns:not(:has(.demo-column-window))')
    const comparisons = await figures.evaluateAll((all) =>
      all.map((figure) => {
        const [left, right] = [...figure.children].map((side) =>
          [...side.querySelectorAll('.switch')].map((label) => {
            const input = label.querySelector('input')!
            const words = document.createRange()
            words.setStartAfter(input)
            words.setEndAfter(label.lastChild!)
            const [first, second] = [words, input]
              .map((part) => part.getBoundingClientRect())
              .sort((a, b) => a.left - b.left)
            const name = label.textContent!.trim()
            return { name, start: first.left, end: second.right, gap: second.left - first.right }
          }),
        )
        return left.map((row, i) => ({
          name: row.name,
          sides: Math.round(right[i].start - row.end),
          inside: Math.round(Math.max(row.gap, right[i].gap)),
        }))
      }),
    )
    expect(comparisons).toHaveLength(3)
    for (const row of comparisons.flat()) {
      expect(row.sides, JSON.stringify(row)).toBeGreaterThan(1.5 * row.inside)
    }
  })
}
