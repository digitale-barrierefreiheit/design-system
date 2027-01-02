/**
 * Toggle buttons (`.toggle-button`) and segmented buttons (`.segmented-button`, `.segment`) – D-074,
 * D-078: checkboxes and radio buttons drawn as buttons. On every page that shows them: the input lies
 * over the whole button, frame included, and above its symbol, so that a click anywhere on it reaches
 * the input and the focus ring surrounds the button; every button is a target of 44 × 44 px, also
 * with 200 % text; the accessibility tree has checkboxes and radio buttons named by their labels, in
 * groups named by their legends or by the question of a form.
 *
 * On, a button is filled in the blue of the buttons right inside its frame, without a ring – a fill
 * that stands out from the page by 3 : 1 and keeps its words at 7 : 1, also on paper – and keeps its
 * symbol (the association, 2026-12-19); one whose words stand without a symbol shows a check mark
 * before them, also on paper and when it is not available, unless its author left the mark out – for people
 * who have asked their device for more contrast even then (D-103), exactly like every other mark. The
 * check mark has the room of a symbol: its lines stand as far from the frame and from the words (the
 * association, 2026-12-22), and in a line as narrow as on a phone at 200 % text it keeps clear of the
 * round end and of the words. A button keeps its width when it switches, and beside a symbol or without
 * a mark the place of its words. Not available, it is gray and does not change under a pointer; the
 * fill of one that is on stays, in a gray that differs from one that is off by 3 : 1, also in contrast
 * themes and on paper (D-078), and the divider after such a segment keeps the frame of
 * controls.
 *
 * Under a pointer a button takes a frame in the text color, twice as wide as its own, in contrast
 * themes in `Highlight` – on one that is on in `CanvasText` with a line in `HighlightText` inside it,
 * and beside a segment that is on with that line inside the fill of that segment, in a row, from
 * right to left and stacked –, and one that is off a tint that never makes it look like one that is
 * on, by the contrasts that the page states; a chosen segment stays as it is; the demonstration of
 * these states looks like a real button under a pointer, in light and dark mode and in contrast
 * themes. With the keyboard focus, the ring stands outside the frame of every button and never touches
 * its fill, also where a segment shares a divider in a row or stacked and in contrast themes, and the
 * segment before stays a target of 44 px. While arrow keys move the focus, the segments repaint late,
 * so that a key held down repaints none that it passes (2.3.1), on screens and in contrast themes,
 * measured in the pixels shown.
 *
 * The segments of a segmented button are built alike: words, a symbol and words, or only symbols
 * (D-078, proposed). They are as wide as their content, or all as wide as the widest where its author
 * chooses so (the association, 2026-12-22); then two words a segment stay side by side and wrap
 * inside it. They touch in a row, rounded at the two outer ends only; where their words would not
 * fit, as on a phone at 200 % text, they stack, rounded above and below, with their words in one
 * column, and keep every word whole wherever it fits its segment – also with text spacing and words
 * as wide as „Mittwoch“, with and without symbols, which all leave below `container.narrowest`. Where the
 * author says that all words are short, they stack later (short-segments.ts). The segments of symbols keep 44 px in a column
 * narrower than the segmented button, at 100 % and 200 % text, and never lie under the next item of a
 * toolbar. Toggle buttons with words leave their symbols out where their row is narrower than
 * `container.toggle-symbol`, with no check mark in their place, and take a line each below
 * `container.narrowest`, also beside a button. Both keep the width of their line, also as the items of
 * a flex row. The examples of narrow lines on both pages show what their measures say, at every width
 * of the window.
 *
 * What says why toggle buttons are not available stands below their row, each sentence on a line of its
 * own, in the order of the buttons and in the reading measure; below a segmented button in a form it
 * keeps 8 px. In a form both stand in a group 8 px below its question, hint or error message, with nothing
 * chosen, and print; elsewhere they print only in the examples of the manual. The Enter key switches
 * them like the space bar, once per press however long it is held, and sends no form: in the examples,
 * which the library of Vue components builds (D-083), and with the script that the page shows for
 * websites without it, also where both are there.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { computed, luminance, painted, ratio } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles, untilScriptsHaveRun } from './samples'
import { checkShortSegments } from './short-segments'

declare global {
  interface Window {
    /** The words of a button that stand on more than one line although they fit its room. */
    dbfBrokenWords(part: Element): string[]
    /** Where the first word of a button starts, in CSS px from the left of the window. */
    dbfWordStart(part: Element): number
  }
}

/** The pages that specify the two components. */
const TOGGLE = '/komponenten/toggle-button'
const SEGMENTED = '/komponenten/segmented-button'

/** Pages with toggle buttons or segmented buttons that work. */
const PAGES = [
  TOGGLE,
  SEGMENTED,
  '/komponenten/button',
  '/komponenten/toolbar',
  '/komponenten/ribbon',
  '/komponenten/rich-text-editor',
  '/komponenten/tooltip',
  '/komponenten/callout',
  '/marke/symbole',
]

/**
 * Those of them on which one is on from the start, on screens and on paper. In the examples of the bars all are off, and
 * that of the Callout does not print.
 */
const WITH_ONE_ON = PAGES.filter((route) => !/toolbar|ribbon|editor|tooltip|callout/.test(route))

/**
 * Pages that show them only in pictures, which nobody can use: as filters, in a popover, and the switch for light and dark
 * mode, on the page of the colors and in the pictures of a Header (color-scheme.e2e.spec.ts). Those in the example of the
 * Popover work, but only once somebody has opened it (usable-examples.e2e.spec.ts).
 */
const PICTURES = [
  '/komponenten/badge',
  '/komponenten/data-table',
  '/komponenten/header',
  '/komponenten/popover',
  '/marke/farben',
]

/** A toggle button or a segment. */
const BUTTON = ':is(.toggle-button, .segment)'

/** Toggle buttons and segments that work, not those of inert examples. */
const LIVE = `main .example-stage:not([inert]) ${BUTTON}`

/** Opens a page and waits until its buttons show: an editor hides them until its script has come. */
async function openPage(page: Page, route: string): Promise<void> {
  await page.goto(route)
  await expect(page.locator(LIVE).first()).toBeVisible()
  await expect(page.locator('.rich-text-editor:not([data-has-script], [inert] *)')).toHaveCount(0)
}

/** Segmented buttons that work. */
const GROUPS = 'main .example-stage:not([inert]) .segmented-button'

/** The segments of the switch for light and dark mode in the header, which have only symbols. */
const HEADER = '.manual-header .segment'

/** The widths of containers, in rem (`tokens/primitive/space.tokens.json`). */
const CONTAINERS = JSON.parse(
  readFileSync(new URL('../../tokens/primitive/space.tokens.json', import.meta.url), 'utf8'),
).container as Record<string, { $value: { value: number } }>

/** Below this width of their row, toggle buttons with words leave their symbols out. */
const SYMBOL = CONTAINERS['toggle-symbol'].$value.value

/** Below this width of their row or segmented button, buttons with words take a line each. */
const NARROWEST = CONTAINERS.narrowest.$value.value

/** Sets with words as wide as the content guidelines allow, for the sweeps of widths. */
const SETS = [
  ['Mittwoch', 'Mittwoch'],
  ['Kalender', 'Mittwoch', 'Workshop'],
  ['Mittwoch', 'Mittwoch', 'Mittwoch', 'Mittwoch'],
  ['Tag', 'Woche', 'Monat'],
]

/** Sets with two words a segment, which stay whole only where all segments are equally wide. */
const EQUAL_SETS = [
  ...SETS,
  ['Neueste zuerst', 'Älteste zuerst'],
  ['Nur heute', 'Diese Woche', 'Dieser Monat'],
]

/**
 * Reads the colors of a button and of the page behind it.
 *
 * @param page - The page.
 * @param index - The button among those that work.
 * @returns Its surface, its words, the page's background, its frame and what it draws inside the
 *   frame (`box-shadow`).
 */
async function colors(
  page: Page,
  index: number,
): Promise<{ surface: string; words: string; page: string; frame: string; inside: string }> {
  return page
    .locator(LIVE)
    .nth(index)
    .evaluate((label) => {
      let behind = 'rgb(255, 255, 255)'
      for (let element = label.parentElement; element; element = element.parentElement) {
        const background = getComputedStyle(element).backgroundColor
        if (!/rgba\(.*,\s*0\)$/.test(background) && background !== 'transparent') {
          behind = background
          break
        }
      }
      const style = getComputedStyle(label)
      return {
        surface: style.backgroundColor,
        words: style.color,
        page: behind,
        frame: style.borderTopColor,
        inside: style.boxShadow,
      }
    })
}

/**
 * Teaches the page to measure the words of buttons: which of them break although they fit the room
 * that the button leaves them, and where they start.
 *
 * @param page - The page.
 */
async function installMeasures(page: Page): Promise<void> {
  await page.evaluate(() => {
    /** The text of a part that people see, also where an element of its own holds it. */
    const texts = (part: Element) => {
      const walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT)
      const found: Node[] = []
      while (walker.nextNode()) {
        const { textContent, parentElement } = walker.currentNode
        if (textContent!.trim() && !parentElement!.closest('.visually-hidden'))
          found.push(walker.currentNode)
      }
      return found
    }
    /** The words of a part, each as a range. */
    const ranges = (part: Element) =>
      texts(part).flatMap((node) =>
        [...(node.textContent ?? '').matchAll(/\S+/g)].map((match) => {
          const range = document.createRange()
          range.setStart(node, match.index!)
          range.setEnd(node, match.index! + match[0].length)
          return { word: match[0], range }
        }),
      )
    window.dbfBrokenWords = (part) => {
      // The room of the words: the content box less the check mark, a shown symbol and the gaps.
      const style = getComputedStyle(part)
      let room =
        part.getBoundingClientRect().width -
        parseFloat(style.borderInlineStartWidth) -
        parseFloat(style.borderInlineEndWidth) -
        parseFloat(style.paddingInlineStart) -
        parseFloat(style.paddingInlineEnd)
      let items = 1
      const before = getComputedStyle(part, '::before')
      if (before.content !== 'none' && before.display !== 'none') {
        room -=
          parseFloat(before.width) +
          parseFloat(before.marginInlineStart) +
          parseFloat(before.marginInlineEnd)
        items++
      }
      for (const child of part.children) {
        const childStyle = getComputedStyle(child)
        if (childStyle.display === 'none' || childStyle.position === 'absolute') continue
        // The words themselves, not something beside them.
        if (texts(child).length > 0) continue
        room -=
          child.getBoundingClientRect().width +
          parseFloat(childStyle.marginInlineStart) +
          parseFloat(childStyle.marginInlineEnd)
        items++
      }
      room -= (parseFloat(style.columnGap) || 0) * (items - 1)
      return ranges(part).flatMap(({ word, range }) => {
        if (new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size < 2)
          return []
        const probe = document.createElement('span')
        probe.textContent = word
        probe.style.cssText = 'position: absolute; white-space: nowrap; visibility: hidden'
        part.append(probe)
        const width = probe.getBoundingClientRect().width
        probe.remove()
        return width < room - 1
          ? [`${word} (${Math.round(width)} px in ${Math.round(room)} px)`]
          : []
      })
    }
    window.dbfWordStart = (part) => ranges(part)[0].range.getClientRects()[0].left
  })
}

/**
 * Tells for each button that works whether it shows a check mark – a box of its own before its words,
 * with borders of 1 px or more in the color of its words – and whether its symbol shows.
 *
 * @param page - The page.
 * @returns Name, whether it is on and whether it is not available, whether it shows only a symbol,
 *   whether it has a symbol beside words and shows it, whether its author left the mark out, whether
 *   it stands in an example of a line so narrow that symbols leave, whether it shows a mark.
 */
async function marks(page: Page): Promise<
  {
    name: string
    on: boolean
    disabled: boolean
    symbol: boolean
    beside: boolean
    shown: boolean
    unmarked: boolean
    narrow: boolean
    mark: boolean
  }[]
> {
  return page.locator(LIVE).evaluateAll((labels) =>
    labels.map((label) => {
      const input = label.querySelector('input')!
      const before = getComputedStyle(label, '::before')
      const icon = label.querySelector(':scope > .icon')
      const symbol = label.querySelector(':scope > .visually-hidden') !== null
      return {
        name: (label.textContent ?? '').trim(),
        on: input.checked,
        // Also inside a disabled fieldset, where the property of the control itself stays false.
        disabled: input.matches(':disabled'),
        symbol,
        beside: icon !== null && !symbol,
        shown: icon !== null && getComputedStyle(icon).display !== 'none',
        unmarked: label.matches(
          '.toggle-button-without-check-mark, .segmented-button-without-check-mark *',
        ),
        narrow: label.matches('.demo-column-toggle-symbol *, .demo-column-narrowest *'),
        mark:
          before.content !== 'none' &&
          before.display !== 'none' &&
          parseFloat(before.borderTopWidth) >= 1 &&
          before.borderTopColor === getComputedStyle(label).color,
      }
    }),
  )
}

test('toggle buttons and segmented buttons appear only on the pages whose tests cover them', async ({
  page,
}) => {
  const found: string[] = []
  for (const route of ROUTES) {
    await page.goto(route)
    if ((await page.locator(`main ${BUTTON}`).count()) > 0) found.push(route)
  }
  expect(found.sort()).toEqual([...PAGES, ...PICTURES].sort())
  for (const route of PICTURES) {
    await page.goto(route)
    const working = page.locator(LIVE).filter({ visible: true })
    await expect(working, `buttons that work on ${route}`).toHaveCount(0)
  }
})

for (const route of PAGES) {
  test(`${route}: the input covers its whole button and lies above its symbol`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await openPage(page, route)
    const misses = await page.locator(LIVE).evaluateAll((labels) =>
      labels.flatMap((label) => {
        const input = label.querySelector('input')!
        label.scrollIntoView({ block: 'center' })
        const box = label.getBoundingClientRect()
        const area = input.getBoundingClientRect()
        const covers =
          Math.abs(area.left - box.left) < 0.5 &&
          Math.abs(area.right - box.right) < 0.5 &&
          Math.abs(area.top - box.top) < 0.5 &&
          Math.abs(area.bottom - box.bottom) < 0.5
        // Where the symbol or the words stand, the pointer meets the input. A symbol that a narrow row
        // leaves out is not drawn.
        const inner = [...label.children].filter(
          (child) =>
            child !== input &&
            !child.matches('.visually-hidden') &&
            child.getClientRects().length > 0,
        )
        const points = inner.length ? inner.map((child) => child.getBoundingClientRect()) : [box]
        const hits = points.every(
          (point) =>
            document.elementFromPoint(
              point.left + point.width / 2,
              point.top + point.height / 2,
            ) === input,
        )
        return covers && hits ? [] : [`${label.textContent?.trim()} covers ${covers} hits ${hits}`]
      }),
    )
    expect(misses).toEqual([])
  })

  for (const textSize of [16, 32]) {
    test(`${route}: every button is a target of 44 × 44 px at ${textSize} px text`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 900 })
      await openPage(page, route)
      await setTextSize(page, textSize)
      const small = await page.locator(LIVE).evaluateAll((labels) =>
        labels
          .map((label) => ({ name: label.textContent?.trim(), box: label.getBoundingClientRect() }))
          .filter(({ box }) => box.width < 43.5 || box.height < 43.5)
          .map(({ name, box }) => `${name}: ${box.width} × ${box.height}`),
      )
      expect(small).toEqual([])
    })
  }

  test(`${route}: the buttons are checkboxes and radio buttons named by their labels, in groups named by their legends`, async ({
    page,
  }) => {
    await openPage(page, route)
    const cdp = await page.context().newCDPSession(page)
    const { nodes } = await cdp.send('Accessibility.getFullAXTree')
    type AXNode = { role?: { value?: string }; name?: { value?: string }; ignored?: boolean }
    const named = new Map(
      (nodes as AXNode[])
        .filter((node) => !node.ignored && ['checkbox', 'radio'].includes(String(node.role?.value)))
        .map((node) => [String(node.name?.value ?? '').trim(), String(node.role?.value)]),
    )
    const expected = await page
      .locator(LIVE)
      .evaluateAll((labels) =>
        labels.map((label) => [
          (label.textContent ?? '').replace(/\s+/g, ' ').trim(),
          label.querySelector('input')!.type === 'radio' ? 'radio' : 'checkbox',
        ]),
      )
    for (const [name, role] of expected) expect(named.get(name), name).toBe(role)
    // Each segmented button is a radiogroup named by its legend, in a form by the question of the
    // group around it. Toggle buttons in a form stand in a group named by its question.
    const groups = await page.evaluate((selector) => {
      const legend = (group: Element) =>
        (group.querySelector('legend')?.textContent ?? '').replace(/\s+/g, ' ').trim()
      return [
        ...[...document.querySelectorAll(selector)].map((group) => ({
          role: 'radiogroup',
          name: legend(group.closest('.field-group') ?? group),
        })),
        ...[
          ...document.querySelectorAll(
            'main .example-stage:not([inert]) .field-group:has(.toggle-button)',
          ),
        ].map((group) => ({ role: 'group', name: legend(group) })),
      ]
    }, GROUPS)
    const tree = (nodes as AXNode[])
      .filter((node) => !node.ignored)
      .map(
        (node) =>
          `${node.role?.value}: ${String(node.name?.value ?? '')
            .replace(/\s+/g, ' ')
            .trim()}`,
      )
    for (const { role, name } of groups) {
      expect(name, 'a group has a name').not.toBe('')
      expect(tree).toContain(`${role}: ${name}`)
    }
  })
}

for (const route of WITH_ONE_ON) {
  test(`${route}: on, a button is filled in the blue of the buttons right inside its frame, 3 : 1 against the page, its words 7 : 1, also on paper`, async ({
    browser,
  }) => {
    for (const mode of ['light', 'dark', 'print'] as const) {
      const colorScheme = mode === 'dark' ? 'dark' : 'light'
      const page = await browser.newPage({ colorScheme })
      if (mode === 'print') await page.emulateMedia({ media: 'print' })
      await openPage(page, route)
      // The blue of the buttons on screens; on paper, where buttons are white, the fill of the role.
      const [blue, onBlue, frame] = await computed(page, [
        mode === 'print' ? 'var(--dbf-color-role-selected)' : 'var(--dbf-color-role-action)',
        mode === 'print' ? 'var(--dbf-color-role-on-selected)' : 'var(--dbf-color-role-on-action)',
        'var(--dbf-color-role-border-control)',
      ])
      const count = await page.locator(LIVE).count()
      let checked = 0
      for (let index = 0; index < count; index++) {
        const label = page.locator(LIVE).nth(index)
        const input = label.locator('input')
        if (!(await input.isChecked()) || (await input.isDisabled())) continue
        checked++
        const { surface, words, page: behind, frame: drawn, inside } = await colors(page, index)
        const name = `${mode}: ${await label.textContent()}`
        expect([surface, words], `${name}: fill and words`).toEqual([blue, onBlue])
        expect(drawn, `${name}: its frame`).toBe(frame)
        expect(inside, `${name}: nothing between frame and fill`).toBe('none')
        const fill = luminance(await painted(page, [behind, surface]))
        const ground = luminance(await painted(page, [behind]))
        const text = luminance(await painted(page, [behind, surface, words]))
        expect(ratio(fill, ground), `${name}: fill`).toBeGreaterThanOrEqual(3)
        expect(ratio(text, fill), `${name}: words`).toBeGreaterThanOrEqual(7)
      }
      expect(checked).toBeGreaterThan(0)
      await page.close()
    }
  })
}

for (const route of PAGES) {
  test(`${route}: a button keeps its symbol when it is on, and one whose words stand without a symbol shows a check mark exactly while it is on, also on paper and when it is not available`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await openPage(page, route)
    for (const [media, contrast] of [
      ['screen', 'no-preference'],
      ['screen', 'more'],
      ['print', 'no-preference'],
      ['print', 'more'],
    ] as const) {
      await page.emulateMedia({ media, contrast })
      const shown = await marks(page)
      expect(shown.length).toBeGreaterThan(0)
      // The pages that specify the two components show both; others only use them.
      if (route === TOGGLE || route === SEGMENTED) {
        expect(
          shown.some(({ unmarked }) => unmarked),
          'an example without the mark',
        ).toBe(true)
        expect(
          shown.some(({ on, disabled, mark }) => on && disabled && mark),
          'an example that is on and not available, with its mark',
        ).toBe(true)
      }
      for (const { name, on, symbol, beside, shown: icon, unmarked, narrow, mark } of shown) {
        // No mark takes the place of a symbol (the association, 2026-12-19), nor where a narrow line
        // leaves the symbol out.
        const wanted = !unmarked || contrast === 'more'
        expect(mark, `${media}, contrast ${contrast}: ${name}`).toBe(
          on && !symbol && !beside && wanted,
        )
        if (beside) expect(icon, `${media}: the symbol of ${name}`).toBe(!narrow)
      }
    }
  })

  test(`${route}: a button keeps its width when it switches, and beside a symbol the place of its words`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await openPage(page, route)
    await installMeasures(page)
    const changes = () =>
      page.locator(LIVE).evaluateAll((labels) =>
        labels.flatMap((label) => {
          const input = label.querySelector('input')!
          if (input.matches(':disabled')) return []
          // Beside a symbol, and where no mark shows because its author left it out, the words keep their place too.
          const beside =
            !label.querySelector(':scope > .visually-hidden') &&
            (label.querySelector(':scope > .icon') ||
              (!matchMedia('(prefers-contrast: more)').matches &&
                label.matches(
                  '.toggle-button-without-check-mark, .segmented-button-without-check-mark *',
                )))
          const width = label.getBoundingClientRect().width
          const start = beside ? window.dbfWordStart(label) : 0
          const was = input.checked
          input.checked = !was
          const widthAfter = label.getBoundingClientRect().width
          const startAfter = beside ? window.dbfWordStart(label) : 0
          input.checked = was
          const name = label.textContent?.trim()
          return [
            ...(Math.abs(widthAfter - width) < 0.5
              ? []
              : [`${name}: ${width} → ${widthAfter} px wide`]),
            ...(Math.abs(startAfter - start) < 0.5
              ? []
              : [`${name}: words from ${start} → ${startAfter} px`]),
          ]
        }),
      )
    for (const contrast of ['no-preference', 'more'] as const) {
      await page.emulateMedia({ contrast })
      expect(await changes(), `contrast ${contrast}`).toEqual([])
    }
  })
}

for (const route of WITH_ONE_ON) {
  test(`${route}: under a pointer, a button takes a frame in the text color, and one that is off never looks like one that is on`, async ({
    browser,
  }) => {
    const measured: Partial<Record<'light' | 'dark', number>> = {}
    let stated: [string, string][] = []
    for (const colorScheme of ['light', 'dark'] as const) {
      const page = await browser.newPage({ colorScheme, viewport: { width: 1280, height: 900 } })
      await openPage(page, route)
      const [text, selectedHover] = await computed(page, [
        'var(--dbf-color-role-text)',
        'var(--dbf-color-role-selected-hover)',
      ])
      const count = await page.locator(LIVE).count()
      let on: number | undefined
      for (let index = 0; index < count && on === undefined; index++) {
        const input = page.locator(LIVE).nth(index).locator('input')
        if ((await input.isChecked()) && !(await input.isDisabled())) on = index
      }
      expect(on, 'a button that is on').toBeDefined()
      const checked = await colors(page, on!)
      const fill = luminance(await painted(page, [checked.page, checked.surface]))
      for (let index = 0; index < count; index++) {
        const label = page.locator(LIVE).nth(index)
        const input = label.locator('input')
        if (await input.isDisabled()) continue
        const name = `${colorScheme}: ${await label.textContent()}`
        const isOn = await input.isChecked()
        const radio = (await input.getAttribute('type')) === 'radio'
        const resting = await colors(page, index)
        await label.hover()
        await page.waitForTimeout(200)
        const hovered = await colors(page, index)
        const frame = await label.evaluate((element) => {
          const after = getComputedStyle(element, '::after')
          return {
            content: after.content,
            color: after.borderTopColor,
            width: parseFloat(after.borderTopWidth),
            control: parseFloat(getComputedStyle(element).borderBottomWidth),
          }
        })
        // A chosen segment stays as it is: it cannot be chosen again.
        if (isOn && radio) {
          expect(frame.content, name).toBe('none')
          expect(hovered, name).toEqual(resting)
          continue
        }
        expect(frame.content, name).not.toBe('none')
        expect(frame.color, name).toBe(text)
        // Twice as wide as the frame: the text color alone differs from it by less than 3 : 1.
        expect(frame.width, name).toBe(2 * frame.control)
        if (isOn) {
          // A toggle button that is on turns a step darker, in dark mode lighter.
          expect(hovered.surface, name).toBe(selectedHover)
          continue
        }
        const tint = luminance(await painted(page, [hovered.page, hovered.surface]))
        // The tint must show: a pointer that changes nothing is no state either.
        expect(
          ratio(tint, luminance(await painted(page, [hovered.page]))),
          `${name}: tint`,
        ).toBeGreaterThan(1.05)
        const distance = ratio(tint, fill)
        expect(
          distance,
          `${name} under a pointer against a button that is on`,
        ).toBeGreaterThanOrEqual(3)
        measured[colorScheme] = Math.min(measured[colorScheme] ?? Infinity, distance)
      }
      // The contrasts that the page states for a tint beside a segment that is on.
      if (colorScheme === 'light') {
        stated = await page.locator('main table tr').evaluateAll((rows) =>
          rows.flatMap((row) => {
            const cells = [...(row as HTMLTableRowElement).cells].map((cell) =>
              (cell.textContent ?? '').trim(),
            )
            return cells.length >= 3 && cells[0].includes('auf dem der Zeiger ruht')
              ? [[cells[1], cells[2]] as [string, string]]
              : []
          }),
        )
      }
      await page.close()
    }
    for (const [mode, value] of stated) {
      const colorScheme = mode === 'dunkel' ? 'dark' : 'light'
      expect(measured[colorScheme], mode).toBeDefined()
      expect(
        (Math.round(measured[colorScheme]! * 10) / 10).toFixed(1).replace('.', ','),
        `the table states for ${mode}`,
      ).toBe(value.replace(/\s.*$/, '').replace(/[\u202f\u00a0].*$/, ''))
    }
    expect(stated.length, 'values that the page states').toBe(route === SEGMENTED ? 2 : 0)
  })

  test(`${route}: contrast themes fill a button that is on with the system colors of selection, and frame one under a pointer in it, twice as wide, or with a second line where it is on`, async ({
    browser,
  }) => {
    for (const colorScheme of ['light', 'dark'] as const) {
      const page = await browser.newPage({
        colorScheme,
        forcedColors: 'active',
        viewport: { width: 1280, height: 900 },
      })
      await openPage(page, route)
      const [highlight, highlightText, canvasText] = await computed(page, [
        'Highlight',
        'HighlightText',
        'CanvasText',
      ])
      const shown = await page.locator(LIVE).evaluateAll((labels) =>
        labels.map((label) => {
          const input = label.querySelector('input')!
          const style = getComputedStyle(label)
          return {
            on: input.checked && !input.matches(':disabled'),
            surface: style.backgroundColor,
            words: style.color,
            inside: style.boxShadow,
          }
        }),
      )
      expect(shown.some(({ on }) => on)).toBe(true)
      for (const { on, surface, words, inside } of shown) {
        if (on) {
          expect(surface, colorScheme).toBe(highlight)
          expect(words, colorScheme).toBe(highlightText)
          expect(inside, `${colorScheme}: nothing between frame and fill`).toBe('none')
        } else {
          expect(surface, colorScheme).not.toBe(highlight)
        }
      }
      // Under a pointer, a button that is off takes a frame in the color of selection, twice as wide,
      // because the new hue alone may differ by 1.4 : 1. On a toggle button that is on, the color of
      // selection would melt into the fill: its frame stays in the text color, with a line in the
      // color of text on selection inside it.
      const pointer = async (label: Locator) => {
        await label.hover()
        await page.waitForTimeout(200)
        return label.evaluate((element) => {
          const after = getComputedStyle(element, '::after')
          return {
            drawn: after.content !== 'none',
            color: after.borderTopColor,
            width:
              parseFloat(after.borderTopWidth) /
              parseFloat(getComputedStyle(element).borderTopWidth),
            inside: after.boxShadow,
          }
        })
      }
      const off = page.locator(`${LIVE}:not(:has(input:checked, input:disabled))`).first()
      expect(await pointer(off), colorScheme).toEqual({
        drawn: true,
        color: highlight,
        width: 2,
        inside: 'none',
      })
      const on = page.locator(`${LIVE}:has(> input[type="checkbox"]:checked:enabled)`)
      if (route === SEGMENTED) {
        // A chosen segment stays as it is, since it cannot be chosen again.
        const chosen = page.locator(`${LIVE}:has(> input:checked:enabled)`).first()
        expect((await pointer(chosen)).drawn, `${colorScheme}: a chosen segment`).toBe(false)
        await page.close()
        continue
      }
      expect(await on.count(), 'a toggle button that is on').toBeGreaterThan(0)
      const line = await on.first().evaluate((element) => getComputedStyle(element).borderTopWidth)
      expect(await pointer(on.first()), `${colorScheme}: on`).toEqual({
        drawn: true,
        color: canvasText,
        width: 1,
        inside: `${highlightText} 0px 0px 0px ${line} inset`,
      })
      await page.close()
    }
  })
}

/**
 * Measures the lines that a button draws in the color of its words, a check mark or a symbol and then
 * its words, in the pixels shown: the eye sees the lines, not the boxes around them. It reads the
 * middle of the height and leaves out a tenth of the height at either end, where the page shows
 * beside the round ends.
 *
 * @param page - A page with four pixels per CSS px, in light mode.
 * @param button - A button that is on, with a check mark or a symbol before its words.
 * @returns The distances from the edge to the mark, from the mark to the words and from the words to
 *   the other edge, in CSS px.
 */
async function drawnRoom(
  page: Page,
  button: Locator,
): Promise<{ before: number; between: number; after: number }> {
  const picture = await button.screenshot()
  return page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(
      await (await fetch(`data:image/png;base64,${data}`)).blob(),
    )
    const { width, height } = bitmap
    const context = new OffscreenCanvas(width, height).getContext('2d')!
    context.drawImage(bitmap, 0, 0)
    const { data: pixels } = context.getImageData(0, 0, width, height)
    const drawn = (x: number) => {
      for (let y = Math.floor(height * 0.3); y < height * 0.7; y++) {
        const at = 4 * (y * width + x)
        if (Math.min(...pixels.slice(at, at + 3)) > 200) return true
      }
      return false
    }
    const columns = []
    const margin = Math.ceil(height * 0.1)
    for (let x = margin; x < width - margin; x++) if (drawn(x)) columns.push(x)
    // The mark or the symbol ends at the first gap of 4 CSS px or more.
    const end = columns.findIndex((x, at) => columns[at + 1] - x > 16)
    return {
      before: columns[0] / 4,
      between: (columns[end + 1] - columns[end]) / 4,
      after: (width - columns.at(-1)!) / 4,
    }
  }, picture.toString('base64'))
}

/**
 * Toggle buttons and a segmented button in lines of three widths, each once as usual and once without the check mark.
 * Their colors change at once here: a test that reads them after a change of the mode would read one in between.
 */
const WITH_AND_WITHOUT =
  '<style>*, ::before { transition: none !important }</style>' +
  [40, 14, 9]
    .map((width) =>
      ['', '-without-check-mark']
        .map((kind) => {
          const toggle = (word: string, state: string) =>
            `<label class="toggle-button${kind && ` toggle-button${kind}`}"><input class="toggle-button-control" type="checkbox" ${state}>${word}</label>`
          const segment = (word: string, state: string) =>
            `<label class="segment"><input class="segment-control" type="radio" name="n${width}${kind}" ${state}>${word}</label>`
          return `<form class="form" data-kind="${kind}" style="inline-size: ${width}rem">
          <fieldset class="field-group"><legend>Schrift</legend><div class="actions">${toggle('Fett', 'checked')}${toggle('Kursiv', '')}${toggle('Unterstrichen', 'checked disabled')}</div></fieldset>
          <fieldset class="field-group" role="radiogroup"><legend>Zeitraum</legend><div class="segmented-button${kind && ` segmented-button${kind}`}">${segment('Tag', 'checked')}${segment('Woche', '')}${segment('Monat', '')}</div></fieldset>
        </form>`
        })
        .join(''),
    )
    .join('')

for (const [mode, options] of [
  ['light mode', { colorScheme: 'light' }],
  ['dark mode', { colorScheme: 'dark' }],
  ['a light contrast theme', { colorScheme: 'light', forcedColors: 'active' }],
  ['a dark contrast theme', { colorScheme: 'dark', forcedColors: 'active' }],
  ['print', { media: 'print' }],
] as const) {
  test(`with more contrast, a button whose author leaves the check mark out looks like every other one, at every width of its line, in ${mode}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await openWithStyles(page, WITH_AND_WITHOUT)
    await installMeasures(page)
    /** What a button looks like: its measures, where its words begin, and the mark before them. */
    const looks = (kind: string) =>
      page.locator(`form[data-kind="${kind}"] ${BUTTON}`).evaluateAll((labels) =>
        labels.map((label) => {
          const { width, height, left } = label.getBoundingClientRect()
          const before = getComputedStyle(label, '::before')
          const drawn = before.content !== 'none' && before.display !== 'none'
          return {
            name: label.textContent!.trim(),
            on: label.querySelector('input')!.checked,
            width: Math.round(width * 100) / 100,
            height: Math.round(height * 100) / 100,
            words: Math.round((window.dbfWordStart(label) - left) * 100) / 100,
            align: getComputedStyle(label).textAlign,
            mark: drawn && [
              before.width,
              before.borderTopWidth,
              before.borderTopColor,
              before.margin,
              before.clipPath,
            ],
          }
        }),
      )
    await page.emulateMedia({ ...options, contrast: 'no-preference' })
    const usual = await looks('-without-check-mark')
    expect(usual).toHaveLength(18)
    for (const { name, mark } of usual) expect(mark, `${name}, without more contrast`).toBe(false)

    await page.emulateMedia({ ...options, contrast: 'more' })
    const marked = await looks('-without-check-mark')
    for (const { name, on, mark } of marked) expect(Boolean(mark), name).toBe(on)
    expect(marked).toEqual(await looks(''))
    // In a row, the mark and the gap behind it take 24 px, on and off, as the pages say.
    for (const index of [0, 1, 3, 4, 5])
      expect(marked[index].width - usual[index].width, marked[index].name).toBeCloseTo(24, 1)
  })
}

test('the check mark stands as far from the frame and from the words as a symbol', async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 4,
  })
  await page.goto(TOGGLE)
  await page.evaluate(async () => {
    const stage = document.querySelector('main .example-stage:not([inert])')!
    stage.insertAdjacentHTML(
      'afterbegin',
      '<div class="actions" id="room-test">' +
        '<label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Hin</label>' +
        '<label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked><span class="icon icon-captions" aria-hidden="true"></span>Hin</label></div>',
    )
    await document.fonts.ready
  })
  await page.waitForTimeout(200)
  const buttons = page.locator('#room-test .toggle-button')
  const [mark, symbol] = [
    await drawnRoom(page, buttons.nth(0)),
    await drawnRoom(page, buttons.nth(1)),
  ]
  for (const room of ['before', 'between', 'after'] as const) {
    expect(symbol[room], `${room}: measured at all`).toBeGreaterThan(8)
    expect(
      Math.abs(mark[room] - symbol[room]),
      `${room}: ${mark[room]} px, a symbol ${symbol[room]} px`,
    ).toBeLessThanOrEqual(1)
  }
  await page.close()
})

for (const textSize of [16, 32]) {
  test(`in a line as narrow as on a phone at 200 % text, the check mark keeps clear of the round end and of the words, at ${textSize} px text`, async ({
    browser,
  }) => {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 4,
    })
    // Before the page loads, as readers have it: a later change closes the navigations above.
    await setTextSize(page, textSize)
    await page.goto(TOGGLE)
    // A page has 9 rem there, beside its margins of 0.5 rem (320 px at 32 px text).
    await page.evaluate(async () => {
      const stage = document.querySelector('main .example-stage:not([inert])')!
      stage.insertAdjacentHTML(
        'afterbegin',
        '<div id="narrow-test" style="inline-size: 9rem"><div class="actions">' +
          '<label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Hin</label></div><br>' +
          '<fieldset class="segmented-button" role="radiogroup"><legend>Test</legend>' +
          '<label class="segment"><input class="segment-control" type="radio" name="narrow" checked>Hin</label>' +
          '<label class="segment"><input class="segment-control" type="radio" name="narrow">Her</label></fieldset></div>',
      )
      await document.fonts.ready
    })
    await page.waitForTimeout(200)
    const scale = textSize / 16
    for (const kind of ['.toggle-button', '.segment']) {
      const room = await drawnRoom(page, page.locator(`#narrow-test ${kind}`).first())
      expect(room.before / scale, `${kind}: to the edge`).toBeGreaterThanOrEqual(10)
      expect(room.between / scale, `${kind}: to the words`).toBeGreaterThanOrEqual(8)
    }
    await page.close()
  })
}

for (const [width, textSize] of [
  [1280, 16],
  [320, 16],
  [320, 32],
] as const) {
  test(`the examples of narrow lines show what their measures say, at ${width} px and ${textSize} px text`, async ({
    page,
  }) => {
    const expected = {
      [TOGGLE]: [
        { measure: SYMBOL, lines: undefined, symbols: 'out' },
        { measure: NARROWEST, lines: 'full', symbols: 'none' },
      ],
      [SEGMENTED]: [
        { measure: CONTAINERS['segments-three'].$value.value, lines: 'stacked', symbols: 'none' },
        {
          measure: CONTAINERS['segments-symbol-two'].$value.value,
          lines: 'stacked',
          symbols: 'in',
        },
        { measure: NARROWEST, lines: 'stacked', symbols: 'out' },
      ],
    }
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    for (const [route, columns] of Object.entries(expected)) {
      await openPage(page, route)
      const columnsOfAMeasure = page.locator('.demo-column:has(> .demo-column-measure)')
      const shown = await columnsOfAMeasure.evaluateAll((elements) => {
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
        return elements.map((column) => {
          const box = column.getBoundingClientRect()
          const parts = [...column.querySelectorAll('.toggle-button, .segment')]
          const rects = parts.map((part) => part.getBoundingClientRect())
          const icons = parts.map((part) => part.querySelector(':scope > .icon'))
          return {
            // „Unter 15 rem“, with a narrow no-break space before the unit
            measure: Number(
              /^Unter (\d+)\u202frem$/.exec(
                column.querySelector('.demo-column-measure')?.textContent ?? '',
              )?.[1],
            ),
            wide: box.width / rem,
            gaps: rects.slice(1).map((rect, index) => rect.top - rects[index].bottom),
            full: rects.every((rect) => Math.abs(rect.width - box.width) < 0.5),
            symbols: icons.map((icon) =>
              icon === null ? 'none' : getComputedStyle(icon).display === 'none' ? 'out' : 'in',
            ),
          }
        })
      })
      expect(shown.length, route).toBe(columns.length)
      for (const [index, { measure, lines, symbols }] of columns.entries()) {
        const name = `${route}, column ${index + 1}`
        const column = shown[index]
        expect(column.measure, name).toBe(measure)
        expect(column.wide, `${name}: narrower than its measure`).toBeLessThan(measure)
        // Where there is room, the lines are true to scale: a longer one has a greater measure.
        if (width / textSize >= 60)
          expect(column.wide, `${name}: true to scale`).toBeGreaterThanOrEqual(measure - 1.01)
        // A window narrower than 10 rem makes every column so narrow that its symbols leave.
        const left = symbols === 'in' && column.wide < NARROWEST ? 'out' : symbols
        expect([...new Set(column.symbols)], name).toEqual([left])
        if (lines === undefined) continue
        expect(column.full, `${name}: each as wide as its line`).toBe(true)
        for (const gap of column.gaps)
          if (lines === 'stacked') expect(Math.abs(gap), name).toBeLessThan(0.5)
          else expect(gap, name).toBeGreaterThan(8)
      }
    }
  })
}

test('every segment is as wide as its content, or as the widest where its author chooses so, whatever the legend, and keeps its width when it switches', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(SEGMENTED)
  const measured = await page.evaluate(async () => {
    await document.fonts.ready
    const stage = document.querySelector('main .example-stage:not([inert])')!
    const found = []
    for (const words of [
      ['Tag', 'Woche', 'Monat'],
      ['Liste', 'Kalender'],
      ['Kalender', 'Liste'],
    ]) {
      for (const legend of [
        'Test',
        'Eine Gruppenbeschriftung, die viel breiter ist als alle Segmente zusammen',
      ]) {
        for (const equal of [false, true, false, true]) {
          // Once with words only, then with a symbol before the words of every segment.
          const symbol =
            found.length % 4 < 2 ? '' : '<span class="icon icon-date" aria-hidden="true"></span>'
          const parts = words
            .map(
              (word, index) =>
                `<label class="segment"><input class="segment-control" type="radio" name="widths"${index === 0 ? ' checked' : ''}>${symbol}${word}</label>`,
            )
            .join('')
          stage.insertAdjacentHTML(
            'beforeend',
            `<fieldset class="segmented-button" role="radiogroup"><legend>${legend}</legend>${equal ? `<div class="segmented-button-equal">${parts}</div>` : parts}</fieldset>`,
          )
          const group = stage.lastElementChild!
          const labels = [...group.querySelectorAll('.segment')]
          const widths = () => labels.map((label) => label.getBoundingClientRect().width)
          const switched = labels.map((label) => {
            label.querySelector('input')!.checked = true
            return widths()
          })
          found.push({
            name: `${words.join(' | ')}${symbol ? ' with symbols' : ''}, legend of ${legend.length} letters`,
            equal,
            switched,
          })
          group.remove()
        }
      }
    }
    return found
  })
  for (let at = 0; at < measured.length; at += 2) {
    const [natural, equal] = [measured[at], measured[at + 1]]
    expect([natural.equal, equal.equal]).toEqual([false, true])
    // By default, segments with words of different lengths differ.
    const [words] = natural.switched
    expect(Math.max(...words) - Math.min(...words), natural.name).toBeGreaterThan(4)
    for (const widths of natural.switched)
      widths.forEach((width, index) =>
        expect(Math.abs(width - words[index]), `${natural.name}: keeps its width`).toBeLessThan(
          0.5,
        ),
      )
    for (const widths of equal.switched)
      for (const width of widths)
        expect(
          Math.abs(width - Math.max(...words)),
          `${equal.name}: as wide as the widest`,
        ).toBeLessThan(0.5)
  }
})

test('in contrast themes, the frame under a pointer beside a segment that is on stays over the divider, and a line in the color of text on selection runs inside the fill along it, in a row, from right to left and stacked', async ({
  browser,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    for (const [width, textSize, direction, stacked, equal] of [
      [1280, 16, 'ltr', false, false],
      [1280, 16, 'rtl', false, false],
      [320, 32, 'ltr', true, false],
      [1280, 16, 'ltr', false, true],
      [320, 32, 'ltr', true, true],
    ] as const) {
      const page = await browser.newPage({
        colorScheme,
        forcedColors: 'active',
        viewport: { width, height: 900 },
      })
      await page.goto(SEGMENTED)
      await setTextSize(page, textSize)
      const [highlight, highlightText] = await computed(page, ['Highlight', 'HighlightText'])
      await page.evaluate(
        ({ direction, equal }) => {
          const stage = document.querySelector('main .example-stage:not([inert])')!
          const parts =
            '<label class="segment"><input class="segment-control" type="radio" name="beside-test">Tag</label>' +
            '<label class="segment"><input class="segment-control" type="radio" name="beside-test" checked>Woche</label>' +
            '<label class="segment"><input class="segment-control" type="radio" name="beside-test">Monat</label>'
          stage.insertAdjacentHTML(
            'afterbegin',
            `<fieldset class="segmented-button" role="radiogroup" id="beside-test" dir="${direction}"><legend>Zeitraum</legend>${equal ? `<div class="segmented-button-equal">${parts}</div>` : parts}</fieldset>`,
          )
        },
        { direction, equal },
      )
      const parts = page.locator('#beside-test .segment')
      const name = `${colorScheme}, ${width} px, ${textSize} px text, ${direction}${equal ? ', equal widths' : ''}`
      const shape = await parts.evaluateAll((labels) => ({
        stacked: labels[1].getBoundingClientRect().top > labels[0].getBoundingClientRect().top + 1,
        // The first segment has a frame on every side, in a row and stacked.
        line: getComputedStyle(labels[0]).borderTopWidth,
      }))
      expect(shape.stacked, `${name}: stacked`).toBe(stacked)
      // What the segment that is on draws inside its frame, and the frame of the one under a pointer.
      const read = (hovered: number) =>
        parts.evaluateAll((labels, hovered) => {
          const after = getComputedStyle(labels[hovered], '::after')
          return {
            inside: getComputedStyle(labels[1]).boxShadow,
            frame: `${after.borderTopWidth} ${after.borderTopColor}`,
            over: [after.top, after.right, after.bottom, after.left],
          }
        }, hovered)
      const line = parseFloat(shape.line)
      const toward = (sign: number) => {
        // An inset shadow draws its line on the side opposite to its offset: beside the segment after
        // the one that is on (sign -1), the offset points to the start of a row – left, or right
        // from right to left – or upward where the segments stack; beside the segment before, the
        // other way.
        const across = stacked ? 0 : sign * (direction === 'rtl' ? -1 : 1) * line
        const down = stacked ? sign * line : 0
        return `${highlightText} ${across}px ${down}px 0px 0px inset`
      }
      for (const [hovered, sign] of [
        [2, -1],
        [0, 1],
      ] as const) {
        await parts.nth(hovered).hover()
        await page.waitForTimeout(200)
        expect(await read(hovered), `${name}: segment ${hovered + 1} under a pointer`).toEqual({
          inside: toward(sign),
          frame: `${2 * line}px ${highlight}`,
          over: Array(4).fill(`${-line}px`),
        })
      }
      await page.mouse.move(0, 0)
      await page.waitForTimeout(200)
      expect((await read(0)).inside, `${name}: without a pointer`).toBe('none')
      await page.close()
    }
  }
})

for (const mode of ['light', 'dark', 'print', 'forced'] as const) {
  test(`a button that is not available is gray and stays as it is under a pointer, and one that is on keeps a fill that differs from one that is off by 3 : 1, ${{ light: 'in light mode', dark: 'in dark mode', print: 'on paper', forced: 'in contrast themes' }[mode]}`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      colorScheme: mode === 'dark' ? 'dark' : 'light',
      forcedColors: mode === 'forced' ? 'active' : 'none',
      viewport: { width: 1280, height: 900 },
    })
    const page = await context.newPage()
    if (mode === 'print') await page.emulateMedia({ media: 'print' })
    for (const route of [TOGGLE, SEGMENTED]) {
      await openPage(page, route)
      const [pageColor, off, offWords, offFrame, on, onWords] = await computed(
        page,
        mode === 'forced'
          ? ['Canvas', 'Canvas', 'GrayText', 'GrayText', 'GrayText', 'Canvas']
          : [
              'background',
              'surface-disabled',
              'text-muted',
              'border',
              'selected-disabled',
              'on-selected-disabled',
            ].map((role) => `var(--dbf-color-role-${role})`),
      )
      const seen = { on: 0, off: 0 }
      const count = await page.locator(LIVE).count()
      for (let index = 0; index < count; index++) {
        const label = page.locator(LIVE).nth(index)
        const input = label.locator('input')
        if (!(await input.isDisabled())) continue
        const checked = await input.isChecked()
        seen[checked ? 'on' : 'off']++
        const name = `${route}: ${await label.textContent()}`
        const read = () =>
          label.evaluate((element) => {
            const style = getComputedStyle(element)
            return [
              style.backgroundColor,
              style.color,
              style.borderTopColor,
              getComputedStyle(element, '::after').content,
            ]
          })
        const before = await read()
        // The frame under a pointer is missing, now and when a pointer comes.
        expect(before, name).toEqual([
          checked ? on : off,
          checked ? onWords : offWords,
          offFrame,
          'none',
        ])
        await label.hover({ force: true })
        await page.waitForTimeout(200)
        expect(await read(), `${name} under a pointer`).toEqual(before)
      }
      expect(seen.on, `${route}: an example that is on`).toBeGreaterThan(0)
      expect(seen.off, `${route}: an example that is off`).toBeGreaterThan(0)
      const light = async (color: string) => luminance(await painted(page, [pageColor, color]))
      expect(ratio(await light(on), await light(off)), 'on against off').toBeGreaterThanOrEqual(3)
      expect(
        ratio(await light(on), await light(pageColor)),
        'on against the page',
      ).toBeGreaterThanOrEqual(3)
      expect(
        ratio(await light(on), await light(onWords)),
        'words on the gray fill',
      ).toBeGreaterThanOrEqual(4.5)
    }
    await context.close()
  })
}

for (const forcedColors of ['none', 'active'] as const) {
  test(`the divider after a segment that is not available keeps the frame of controls, in a row and stacked${forcedColors === 'active' ? ', in contrast themes' : ''}`, async ({
    browser,
  }) => {
    for (const [width, textSize, stacked] of [
      [1280, 16, false],
      [320, 32, true],
    ] as const) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, forcedColors })
      await page.goto(SEGMENTED)
      await setTextSize(page, textSize)
      const [control, border] =
        forcedColors === 'active'
          ? await computed(page, ['CanvasText', 'GrayText'])
          : await computed(page, [
              'var(--dbf-color-role-border-control)',
              'var(--dbf-color-role-border)',
            ])
      const sides = await page.evaluate(() => {
        const stage = document.querySelector('main .example-stage:not([inert])')!
        stage.insertAdjacentHTML(
          'beforeend',
          '<fieldset class="segmented-button" role="radiogroup" id="divider-test"><legend>Zeitraum</legend>' +
            '<label class="segment"><input class="segment-control" type="radio" name="divider-test" disabled>Tag</label>' +
            '<label class="segment"><input class="segment-control" type="radio" name="divider-test" checked>Woche</label>' +
            '<label class="segment"><input class="segment-control" type="radio" name="divider-test">Monat</label></fieldset>',
        )
        const [first, second] = document.querySelectorAll('#divider-test > .segment')
        const style = getComputedStyle(first)
        return {
          stacked: second.getBoundingClientRect().top > first.getBoundingClientRect().top + 1,
          start: style.borderInlineStartColor,
          end: style.borderInlineEndColor,
          top: style.borderBlockStartColor,
          bottom: style.borderBlockEndColor,
        }
      })
      const name = `${width} px, ${textSize} px text`
      expect(sides.stacked, name).toBe(stacked)
      // The divider is the end of the segment in a row and its bottom when the segments stack.
      expect(sides, name).toEqual({
        stacked,
        start: border,
        end: stacked ? border : control,
        top: border,
        bottom: stacked ? control : border,
      })
      await page.close()
    }
  })
}

for (const forcedColors of ['none', 'active'] as const) {
  test(`while arrow keys move the focus, the segments repaint late, and a key held down repaints none that it passes${forcedColors === 'active' ? ', in contrast themes' : ''}`, async ({
    browser,
  }) => {
    const page = await browser.newPage({ forcedColors, viewport: { width: 1280, height: 900 } })
    await page.goto(SEGMENTED)
    const cdp = await page.context().newCDPSession(page)
    const parts = page.locator(GROUPS).first().locator('.segment')
    await parts.first().scrollIntoViewIfNeeded()
    // What the screen shows of each segment: its surface above its words, clear of the check mark and of
    // every focus ring. The pixels count, because contrast themes can paint other colors than the
    // computed ones (a11y-auditor).
    const points = await parts.evaluateAll((labels) =>
      labels.map((label) => {
        const box = label.getBoundingClientRect()
        return [box.left + box.width / 2, box.top + 6]
      }),
    )
    const paints = async () => {
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' })
      return page.evaluate(
        async ({ data, points }) => {
          const bitmap = await createImageBitmap(
            await (await fetch(`data:image/png;base64,${data}`)).blob(),
          )
          const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
          const context = canvas.getContext('2d')!
          context.drawImage(bitmap, 0, 0)
          const scale = bitmap.width / window.innerWidth
          return points.map(([x, y]) =>
            [
              ...context
                .getImageData(Math.round(x * scale), Math.round(y * scale), 1, 1)
                .data.slice(0, 3),
            ].join(','),
          )
        },
        { data, points },
      )
    }
    // Durations in milliseconds, whether the browser writes them in s or ms.
    const delays = () =>
      parts.evaluateAll((labels) =>
        labels.map((label) => parseFloat(getComputedStyle(label).transitionDelay) * 1000),
      )
    const moderate = await page.evaluate(() => {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue('--dbf-motion-duration-moderate')
        .trim()
      return value.endsWith('ms') ? parseFloat(value) : parseFloat(value) * 1000
    })
    expect(moderate).toBeGreaterThan(0)
    // A click shows no focus ring and repaints at once. The pointer then leaves the segments.
    await parts.nth(1).click()
    expect(await delays()).toEqual([0, 0])
    await page.mouse.move(0, 0)
    await page.waitForTimeout(600)
    const resting = await paints()
    // Ten times slower, the delay outlasts a picture also on a busy computer.
    await cdp.send('Animation.enable')
    await cdp.send('Animation.setPlaybackRate', { playbackRate: 0.1 })
    // The keys show the focus ring: until the segments repaint, a key that comes soon undoes the
    // change.
    await page.keyboard.press('ArrowLeft')
    expect(await paints(), 'right after the key').toEqual(resting)
    expect(await delays()).toEqual([moderate, moderate])
    for (let press = 0; press < 4; press++) {
      await page.keyboard.press(press % 2 === 0 ? 'ArrowRight' : 'ArrowLeft')
      expect(await paints(), `after key ${press + 2}`).toEqual(resting)
    }
    // The last key chose the first segment: it repaints once the keys rest.
    await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 })
    await page.waitForTimeout(600)
    expect(await parts.nth(0).locator('input').isChecked()).toBe(true)
    expect(await paints()).not.toEqual(resting)
    await page.close()
  })
}

test('two to four segments that are built alike: words, a symbol and words, or only symbols', async ({
  page,
}) => {
  const seen = { words: 0, both: 0, symbols: 0 }
  for (const route of [...PAGES, '/marke/farben']) {
    await page.goto(route)
    const groups = await page.locator('.segmented-button').evaluateAll((elements) =>
      elements.map((group) => ({
        name: (group.closest('.field-group') ?? group).querySelector('legend')?.textContent?.trim(),
        segments: [...group.querySelectorAll('.segment')].map((segment) => {
          const symbol = segment.querySelector(':scope > .icon[aria-hidden="true"]') !== null
          const hidden = segment.querySelector(':scope > .visually-hidden') !== null
          return symbol && hidden ? 'symbols' : symbol ? 'both' : 'words'
        }),
      })),
    )
    for (const { name, segments } of groups) {
      expect(segments.length, `${route}: ${name}`).toBeGreaterThanOrEqual(2)
      expect(segments.length, `${route}: ${name}`).toBeLessThanOrEqual(4)
      expect(new Set(segments).size, `${route}: ${name}: ${segments.join(', ')}`).toBe(1)
      seen[segments[0] as keyof typeof seen]++
    }
  }
  for (const [kind, count] of Object.entries(seen)) expect(count, kind).toBeGreaterThan(0)
})

test('segments with short words stand side by side on a phone', ({ page }) =>
  checkShortSegments(page))

test('the segments touch in a row, and only the two outer ends are rounded', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(SEGMENTED)
  // The segments in the examples of narrow lines stack.
  const groups = await page.locator(`${GROUPS}:not(.demo-column *)`).evaluateAll((elements) =>
    elements.map((group) =>
      [...group.querySelectorAll('.segment')].map((part) => {
        const rect = part.getBoundingClientRect()
        const corners = getComputedStyle(part)
        return {
          left: rect.left,
          right: rect.right,
          top: rect.top,
          rounded: [
            corners.borderStartStartRadius,
            corners.borderEndStartRadius,
            corners.borderStartEndRadius,
            corners.borderEndEndRadius,
          ].map((radius) => parseFloat(radius) > 0),
        }
      }),
    ),
  )
  expect(groups.length).toBeGreaterThan(0)
  for (const parts of groups) {
    for (const [index, part] of parts.slice(1).entries()) {
      expect(Math.abs(part.left - parts[index].right)).toBeLessThan(0.5)
      expect(Math.abs(part.top - parts[index].top)).toBeLessThan(0.5)
    }
    expect(parts[0].rounded).toEqual([true, true, false, false])
    expect(parts.at(-1)!.rounded).toEqual([false, false, true, true])
    for (const middle of parts.slice(1, -1))
      expect(middle.rounded).toEqual([false, false, false, false])
  }
})

for (const [width, textSize] of [
  [320, 32],
  [640, 32],
  [320, 16],
] as const) {
  test(`at ${width} px with ${textSize} px text a segmented button stays in its column and keeps every word whole that fits its segment`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(SEGMENTED)
    await setTextSize(page, textSize)
    await installMeasures(page)
    const groups = await page.locator(GROUPS).evaluateAll((elements) =>
      elements.map((group) => {
        const stage = group.closest('.example-stage')!
        const style = getComputedStyle(stage)
        const room = stage.getBoundingClientRect()
        const box = group.getBoundingClientRect()
        const parts = [...group.querySelectorAll('.segment')]
        const broken = parts.flatMap((part) => window.dbfBrokenWords(part))
        const rects = parts.map((part) => part.getBoundingClientRect())
        const stacked = rects.length > 1 && rects[1].top > rects[0].top + 1
        const corners = parts.map((part) => {
          const radii = getComputedStyle(part)
          return [
            radii.borderStartStartRadius,
            radii.borderStartEndRadius,
            radii.borderEndStartRadius,
            radii.borderEndEndRadius,
          ].map((radius) => parseFloat(radius) > 0)
        })
        const starts = parts.map((part) => window.dbfWordStart(part))
        return {
          legend: (group.closest('.field-group') ?? group).querySelector('legend')?.textContent,
          inside:
            box.left >= room.left + parseFloat(style.paddingLeft) - 0.5 &&
            box.right <= room.right - parseFloat(style.paddingRight) + 0.5,
          broken,
          stacked,
          // Stacked segments touch from above and are as wide as the segmented button.
          touching: rects
            .slice(1)
            .every((rect, index) => Math.abs(rect.top - rects[index].bottom) < 0.5),
          full: rects.every((rect) => Math.abs(rect.width - box.width) < 0.5),
          // Their words stand in one column, whether a segment is on or off.
          column: starts.every((start) => Math.abs(start - starts[0]) < 0.5),
          corners,
        }
      }),
    )
    expect(groups.length).toBeGreaterThan(0)
    for (const group of groups) {
      expect(group.inside, String(group.legend)).toBe(true)
      expect(group.broken, String(group.legend)).toEqual([])
      if (!group.stacked) continue
      expect(group.touching, String(group.legend)).toBe(true)
      expect(group.full, String(group.legend)).toBe(true)
      expect(group.column, String(group.legend)).toBe(true)
      // start-start, start-end, end-start, end-end: the top of the first segment, the bottom of the
      // last.
      expect(group.corners[0]).toEqual([true, true, false, false])
      expect(group.corners.at(-1)).toEqual([false, false, true, true])
    }
    // On a phone at 200 % text the segments of the page stack.
    if (width === 320 && textSize === 32) expect(groups.every((group) => group.stacked)).toBe(true)
  })
}

for (const textSize of [16, 32]) {
  for (const spacing of [false, true]) {
    for (const symbols of [false, true]) {
      test(`with ${textSize} px text${spacing ? ' and text spacing' : ''}, segments with wide words${symbols ? ' after symbols' : ''} stand in a row or stack whole, also in a flex row, and break a word only where it is wider than its segment`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: 1280, height: 900 })
        await page.goto(SEGMENTED)
        await setTextSize(page, textSize)
        if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
        await installMeasures(page)
        const groups = [
          ...SETS.map((words) => ({ words, equal: false, symbols })),
          ...EQUAL_SETS.map((words) => ({ words, equal: true, symbols })),
        ]
        const problems = await page.evaluate(sweepSegments, { groups, narrowest: NARROWEST })
        expect(problems.slice(0, 10)).toEqual([])
      })
    }
  }
}

/**
 * Lays segmented buttons out in lines of every width and tells what goes wrong. Runs in the page.
 *
 * @param options - The segmented buttons: the words of their segments, whether all segments are
 *   equally wide and whether each has a symbol before its words; and the width, in rem, below which
 *   a segmented button leaves its symbols out.
 * @returns What goes wrong, with the width of the line.
 */
function sweepSegments({
  groups,
  narrowest,
}: {
  groups: { words: string[]; equal: boolean; symbols: boolean }[]
  narrowest: number
}): string[] {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
  const stage = document.querySelector('main .example-stage:not([inert])')!
  const found: string[] = []
  groups.forEach(({ words, equal, symbols }, set) => {
    // In a block, and as the item of a flex row, such as a toolbar.
    for (const display of ['block', 'flex']) {
      const box = document.createElement('div')
      box.style.display = display
      const labels = words
        .map(
          (word, index) =>
            `<label class="segment"><input class="segment-control" type="radio" name="sweep-${display}-${set}"${index === 1 ? ' checked' : ''}>${symbols ? '<span class="icon icon-date" aria-hidden="true"></span>' : ''}${word}</label>`,
        )
        .join('')
      box.innerHTML = `<fieldset class="segmented-button" role="radiogroup"><legend>Test</legend>${equal ? `<div class="segmented-button-equal">${labels}</div>` : labels}</fieldset>`
      stage.append(box)
      const group = box.firstElementChild!
      const parts = [...group.querySelectorAll('.segment')]
      const name = `${words.join(' | ')} (${display}${equal ? ', equal widths' : ''}${symbols ? ', symbols' : ''})`
      for (
        let width = Math.ceil(parseFloat(getComputedStyle(parts[0]).minWidth));
        width <= 1200;
        width += 3
      ) {
        box.style.inlineSize = `${width}px`
        const whole = group.getBoundingClientRect().width
        if (Math.abs(whole - box.getBoundingClientRect().width) >= 1)
          found.push(`${name}: ${Math.round(whole)} px wide in a line of ${width} px`)
        const rects = parts.map((part) => part.getBoundingClientRect())
        const row = rects.every((rect) => Math.abs(rect.top - rects[0].top) < 1)
        const stacked = rects.every(
          (rect, index) =>
            (index === 0 || rect.top >= rects[index - 1].bottom - 1) &&
            Math.abs(rect.width - whole) < 1,
        )
        if (!row && !stacked) found.push(`${name}: half in a row at ${width} px`)
        if (equal && row && !stacked) {
          if (!rects.every((rect) => Math.abs(rect.width - rects[0].width) < 0.5))
            found.push(`${name}: segments of different widths at ${width} px`)
          if (rects.at(-1)!.right > group.getBoundingClientRect().right + 0.5)
            found.push(`${name}: wider than its line at ${width} px`)
        }
        if (stacked && !row) {
          const starts = parts.map((part) => window.dbfWordStart(part))
          if (!starts.every((start) => Math.abs(start - starts[0]) < 0.5))
            found.push(`${name}: words out of their column at ${width} px`)
        }
        for (const part of parts)
          for (const word of window.dbfBrokenWords(part))
            found.push(`${name}: ${word} at ${width} px`)
        // Its symbols leave together, only where nothing else keeps the words whole.
        const shown = parts.filter((part) => {
          const icon = part.querySelector(':scope > .icon')
          return icon !== null && getComputedStyle(icon).display !== 'none'
        }).length
        if (Math.abs(whole - narrowest * rem) > 0.5) {
          const expected = symbols && whole > narrowest * rem ? parts.length : 0
          if (shown !== expected)
            found.push(`${name}: ${shown} instead of ${expected} symbols at ${width} px`)
        }
      }
      box.remove()
    }
  })
  return found
}

for (const textSize of [16, 32]) {
  for (const spacing of [false, true]) {
    const setting = `${textSize} px text${spacing ? ' and text spacing' : ''}`

    test(`with ${setting}, toggle buttons leave their symbols out, with no check mark in their place, and then take a line each where their row is narrow, also in a flex row and beside a button, and break a word only where it is wider than its line`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 900 })
      await page.goto(TOGGLE)
      await setTextSize(page, textSize)
      if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
      await installMeasures(page)
      const problems = await page.evaluate(
        ({ symbol, narrowest }) => {
          const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
          // The rows of the examples, with symbols and without them, and a row beside a button with a
          // direction; each once in a block and once as the item of a flex row, such as the bar under
          // a video.
          const rows = [
            ...document.querySelectorAll(
              'main .example-stage:not([inert]) .actions:has(> .toggle-button)',
            ),
          ]
          const beside = document.createElement('div')
          beside.className = 'actions'
          beside.innerHTML =
            '<label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Fett</label>' +
            '<label class="toggle-button"><input class="toggle-button-control" type="checkbox">Kursiv</label>' +
            '<button type="button" class="button">Speichern</button>'
          rows.push(beside)
          const stage = document.querySelector('main .example-stage:not([inert])')!
          const box = document.createElement('div')
          for (const display of ['block', 'flex']) {
            for (const row of rows) {
              const holder = document.createElement('div')
              holder.style.display = display
              holder.append(row.cloneNode(true))
              box.append(holder)
            }
          }
          for (const input of box.querySelectorAll('input')) input.disabled = false
          stage.append(box)
          const found: string[] = []
          for (let width = Math.ceil(2.75 * rem); width <= 900; width += 3) {
            box.style.inlineSize = `${width}px`
            for (const holder of box.children as HTMLCollectionOf<HTMLElement>) {
              const row = holder.firstElementChild!
              const style = getComputedStyle(row)
              const outer = row.getBoundingClientRect().width
              if (Math.abs(outer - holder.getBoundingClientRect().width) >= 1)
                found.push(
                  `a row ${Math.round(outer)} px wide in a ${holder.style.display} of ${width} px`,
                )
              const line =
                outer - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd)
              for (const part of row.querySelectorAll(':scope > .toggle-button')) {
                const name = `${part.textContent?.trim()} at ${width} px (${holder.style.display})`
                const icon = part.querySelector(':scope > .icon')
                const on = part.querySelector('input')!.checked
                const shown = icon !== null && getComputedStyle(icon).display !== 'none'
                // No check mark takes the place of a symbol that the row leaves out.
                const before = getComputedStyle(part, '::before')
                const mark =
                  before.content !== 'none' &&
                  before.display !== 'none' &&
                  parseFloat(before.borderTopWidth) >= 1 &&
                  before.borderTopColor === getComputedStyle(part).color
                if (icon && !shown && mark)
                  found.push(`${name}: a check mark in the place of its symbol`)
                const wide = part.getBoundingClientRect().width
                // As wide as its words, measured on a copy beside it that nothing squeezes.
                const copy = part.cloneNode(true) as HTMLElement
                copy.style.cssText =
                  'position: absolute; visibility: hidden; inline-size: max-content'
                row.append(copy)
                const natural = copy.getBoundingClientRect().width
                copy.remove()
                if (line < narrowest * rem - 0.5) {
                  if (Math.abs(wide - line) >= 1) found.push(`${name}: not as wide as its row`)
                  if (shown) found.push(`${name}: keeps its symbol`)
                } else if (line > narrowest * rem + 0.5) {
                  if (Math.abs(wide - Math.min(natural, line)) >= 1)
                    found.push(
                      `${name}: ${Math.round(wide)} px instead of the ${Math.round(natural)} px of its words`,
                    )
                  if (line < symbol * rem - 0.5 && shown) found.push(`${name}: keeps its symbol`)
                  if (line > symbol * rem + 0.5 && icon && !shown)
                    found.push(`${name}: loses its symbol${on ? ' while on' : ''}`)
                }
                for (const word of window.dbfBrokenWords(part)) found.push(`${name}: ${word}`)
              }
            }
          }
          box.remove()
          return found
        },
        { symbol: SYMBOL, narrowest: NARROWEST },
      )
      expect(problems.slice(0, 10)).toEqual([])
    })
  }
}

for (const [width, textSize, forcedColors] of [
  [1280, 16, 'none'],
  [320, 16, 'none'],
  [320, 32, 'none'],
  [1280, 16, 'active'],
  [320, 32, 'active'],
] as const) {
  test(`at ${width} px with ${textSize} px text${forcedColors === 'active' ? ' in contrast themes' : ''}, the focus ring of every button stands outside its frame and never touches its fill, in a row and stacked, and the segment before keeps a target of 44 px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ forcedColors })
    let measured = 0
    let stacked = 0
    for (const route of PAGES) {
      await openPage(page, route)
      await setTextSize(page, textSize)
      // The switch in the header has segments too, the same on every page.
      const all = route === SEGMENTED ? `${HEADER}, ${LIVE}` : LIVE
      const count = await page.locator(all).count()
      for (let index = 0; index < count; index++) {
        const label = page.locator(all).nth(index)
        const input = label.locator('input')
        // Contrast themes leave the switch in the header out.
        if ((await input.isDisabled()) || !(await label.isVisible())) continue
        // A key first, so that the focus shows as it does for people who use the keyboard.
        await page.keyboard.press('Shift')
        await input.focus()
        const found = await label.evaluate((element) => {
          const control = element.querySelector('input')!
          const style = getComputedStyle(element)
          const ring = getComputedStyle(control)
          // The outline is the inner line of the ring; its offset moves it away from the input.
          const offset = parseFloat(ring.outlineOffset) || 0
          const box = element.getBoundingClientRect()
          const area = control.getBoundingClientRect()
          const borders = [
            style.borderLeftWidth,
            style.borderRightWidth,
            style.borderTopWidth,
            style.borderBottomWidth,
          ].map(parseFloat)
          const fill = {
            left: box.left + borders[0],
            right: box.right - borders[1],
            top: box.top + borders[2],
            bottom: box.bottom - borders[3],
          }
          const before = element.previousElementSibling
          // The segment before, also where a sign with a name stands between them.
          let previous = element.matches('.segment') ? element.previousElementSibling : null
          while (previous && !previous.matches('.segment'))
            previous = previous.previousElementSibling
          /** How far a click reaches the input of the segment before, across its middle. */
          const reach = (part: Element, vertical: boolean) => {
            const input = part.querySelector('input')
            const rect = part.getBoundingClientRect()
            const step = 0.25
            let hits = 0
            for (
              let at = (vertical ? rect.top : rect.left) - 4;
              at <= (vertical ? rect.bottom : rect.right) + 4;
              at += step
            ) {
              const hit = vertical
                ? document.elementFromPoint(rect.left + rect.width / 2, at)
                : document.elementFromPoint(at, rect.top + rect.height / 2)
              if (hit === input) hits++
            }
            return hits * step
          }
          const stackedNow =
            previous !== null &&
            element.getBoundingClientRect().top >= previous.getBoundingClientRect().bottom - 1
          return {
            previous: previous === null ? null : reach(previous, stackedNow),
            name: (element.textContent ?? '').trim() || control.getAttribute('aria-label') || '?',
            visible: control.matches(':focus-visible') && ring.outlineStyle !== 'none',
            frame: Math.max(...borders),
            below:
              before !== null &&
              before.matches('.segment') &&
              element.getBoundingClientRect().top >= before.getBoundingClientRect().bottom - 1,
            // left, right, top, bottom: how far the ring stays from the fill.
            gaps: [
              fill.left - (area.left - offset),
              area.right + offset - fill.right,
              fill.top - (area.top - offset),
              area.bottom + offset - fill.bottom,
            ],
          }
        })
        expect(found.visible, `${route}: ${found.name} shows the focus`).toBe(true)
        for (const [side, gap] of ['left', 'right', 'top', 'bottom'].map(
          (side, at) => [side, found.gaps[at]] as const,
        ))
          expect(gap, `${route}: ${found.name}, ${side}`).toBeGreaterThanOrEqual(found.frame - 0.5)
        // The input of a later segment covers the divider before it while it has the focus: the one
        // before stays a target of 44 px for people who move the focus with keys and then point.
        if (found.previous !== null)
          expect(
            found.previous,
            `${route}: the segment before ${found.name}`,
          ).toBeGreaterThanOrEqual(43.75)
        measured++
        if (found.below) stacked++
      }
    }
    expect(measured).toBeGreaterThan(5)
    // On a phone at 200 % text the segments stack, and the ring passes the divider above one too.
    if (width === 320) expect(stacked).toBeGreaterThan(0)
  })
}

for (const textSize of [16, 32]) {
  test(`segments of symbols keep 44 px in a column narrower than their segmented button at ${textSize} px text, which is as wide as they are`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 900 })
    await page.goto(SEGMENTED)
    await setTextSize(page, textSize)
    const parts = await page.evaluate(() => {
      const stage = document.querySelector('main .example-stage:not([inert])')!
      const found: { column: number; widths: number[]; heights: number[]; group: number }[] = []
      for (const column of [100, 150, 200]) {
        const box = document.createElement('div')
        box.style.inlineSize = `${column}px`
        box.innerHTML = `<fieldset class="segmented-button" role="radiogroup"><legend class="visually-hidden">Test</legend>${[
          'captions',
          'audio-description',
          'captions',
        ]
          .map(
            (icon, index) =>
              `<label class="segment"><input class="segment-control" type="radio" name="floor-${column}"${index === 0 ? ' checked' : ''}><span class="icon icon-${icon}" aria-hidden="true"></span><span class="visually-hidden">Teil ${index + 1}</span></label>`,
          )
          .join('')}</fieldset>`
        stage.append(box)
        const rects = [...box.querySelectorAll('.segment')].map((part) =>
          part.getBoundingClientRect(),
        )
        found.push({
          column,
          widths: rects.map((rect) => rect.width),
          heights: rects.map((rect) => rect.height),
          group: box.querySelector('.segmented-button')!.getBoundingClientRect().width,
        })
        box.remove()
      }
      return found
    })
    for (const { column, widths, heights, group } of parts) {
      // A segment before another is wider by the divider that the next one covers with the focus.
      widths.forEach((width, index) =>
        expect(width, `segment ${index + 1} in a column of ${column} px`).toBeGreaterThanOrEqual(
          index < widths.length - 1 ? 45.5 : 43.5,
        ),
      )
      for (const height of heights)
        expect(height, `a segment in a column of ${column} px`).toBeGreaterThanOrEqual(43.5)
      // The segmented button is as wide as its segments, so that none reaches beyond it, as into a
      // flex row.
      expect(group, `the segmented button in a column of ${column} px`).toBeGreaterThanOrEqual(
        widths.reduce((sum, width) => sum + width, 0) - 0.5,
      )
    }
    // Where the column leaves them less than their size at 200 % text, they shrink, down to 44 px.
    if (textSize === 32) expect(Math.min(...parts[0].widths)).toBeLessThan(44.5)
  })
}

for (const [column, layout] of [
  [800, 'in a row'],
  [300, 'stacked'],
] as const) {
  test(`while a later segment has the keyboard focus, the one before keeps a target of 44 px, ${layout}, also with a figure as its word`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto(SEGMENTED)
    await page.evaluate((width) => {
      const stage = document.querySelector('main .example-stage:not([inert])')!
      const box = document.createElement('div')
      box.id = 'short-words'
      box.style.inlineSize = `${width}px`
      box.innerHTML = `<fieldset class="segmented-button" role="radiogroup"><legend>Spalten</legend>${[
        '1',
        '2',
        '3',
      ]
        .map(
          (word, index) =>
            `<label class="segment"><input class="segment-control" type="radio" name="short-words"${index === 0 ? ' checked' : ''}>${word}</label>`,
        )
        .join('')}</fieldset>`
      stage.append(box)
      box.scrollIntoView({ block: 'center' })
    }, column)
    const parts = page.locator('#short-words .segment')
    for (const index of [1, 2]) {
      // A key first, so that the focus shows as it does for people who use the keyboard.
      await page.keyboard.press('Shift')
      await parts.nth(index).locator('input').focus()
      const reach = await parts.nth(index - 1).evaluate((part, stacked) => {
        const input = part.querySelector('input')
        const rect = part.getBoundingClientRect()
        const step = 0.25
        let hits = 0
        for (
          let at = (stacked ? rect.top : rect.left) - 4;
          at <= (stacked ? rect.bottom : rect.right) + 4;
          at += step
        ) {
          const hit = stacked
            ? document.elementFromPoint(rect.left + rect.width / 2, at)
            : document.elementFromPoint(at, rect.top + rect.height / 2)
          if (hit === input) hits++
        }
        return hits * step
      }, layout === 'stacked')
      expect(reach, `${layout}: the segment before segment ${index + 1}`).toBeGreaterThanOrEqual(
        43.75,
      )
    }
    // The column decides the layout: side by side in a row, one below the other when stacked.
    const [first, second] = [await parts.nth(0).boundingBox(), await parts.nth(1).boundingBox()]
    expect(second!.y >= first!.y + first!.height - 1, layout).toBe(layout === 'stacked')
  })
}

for (const textSize of [16, 32]) {
  test(`at ${textSize} px text, segments of symbols in a flex row never lie under the next item`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 900 })
    await page.goto(SEGMENTED)
    await setTextSize(page, textSize)
    const problems = await page.evaluate(() => {
      const stage = document.querySelector('main .example-stage:not([inert])')!
      const found: string[] = []
      for (const count of [2, 3, 4]) {
        // A toolbar: the segmented button and a button in a flex row that does not wrap.
        const row = document.createElement('div')
        row.style.cssText = 'display: flex; flex-wrap: nowrap; align-items: center; gap: 1rem'
        row.innerHTML = `<fieldset class="segmented-button" role="radiogroup"><legend class="visually-hidden">Test</legend>${Array.from(
          { length: count },
          (_, index) =>
            `<label class="segment"><input class="segment-control" type="radio" name="toolbar-${count}"${index === 0 ? ' checked' : ''}><span class="icon icon-captions" aria-hidden="true"></span><span class="visually-hidden">Teil ${index + 1}</span></label>`,
        ).join('')}</fieldset><button type="button" class="button">Speichern</button>`
        stage.append(row)
        row.scrollIntoView({ block: 'center' })
        const button = row.querySelector('button')!
        const next = button.getBoundingClientRect()
        for (const part of row.querySelectorAll('.segment')) {
          const reach = part.getBoundingClientRect().right - next.left
          if (reach > 0.5)
            found.push(
              `${count} segments: ${part.textContent} reaches ${reach.toFixed(1)} px under the button`,
            )
        }
        // A click on the button reaches it wherever it shows in the window.
        const end = Math.min(next.right, window.innerWidth) - 2
        for (const x of [next.left + 2, (next.left + end) / 2, end]) {
          const hit = document.elementFromPoint(x, next.top + next.height / 2)
          if (x < next.left || !hit || !button.contains(hit))
            found.push(
              `${count} segments: a click at ${Math.round(x)} px reaches ${hit?.outerHTML.slice(0, 60) ?? 'nothing'}`,
            )
        }
        row.remove()
      }
      return found
    })
    expect(problems).toEqual([])
  })
}

// Also where the segments stack, as on a phone at 200 % text: the line beside a segment that is on
// runs along the bottom of its fill there.
for (const [mode, width, textSize, contrast] of [
  ['light', 1280, 16, 'no-preference'],
  ['dark', 1280, 16, 'no-preference'],
  ['light', 1280, 16, 'more'],
  ['dark', 1280, 16, 'more'],
  ['forced', 1280, 16, 'no-preference'],
  ['forced', 320, 32, 'no-preference'],
] as const) {
  test(`the demonstrations under a pointer look like real buttons under a pointer, ${mode === 'forced' ? 'in contrast themes' : `in ${mode} mode`}${contrast === 'more' ? ' with more contrast' : ''}${width === 320 ? ', where the segments stack' : ''}`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      colorScheme: mode === 'dark' ? 'dark' : 'light',
      forcedColors: mode === 'forced' ? 'active' : 'none',
      contrast,
      viewport: { width, height: 900 },
    })
    const page = await context.newPage()
    const look = (label: Locator) =>
      label.evaluate((element) => {
        const style = getComputedStyle(element)
        const after = getComputedStyle(element, '::after')
        return {
          surface: style.backgroundColor,
          words: style.color,
          frame: `${style.borderTopWidth} ${style.borderTopColor}`,
          pointer:
            after.content === 'none'
              ? 'none'
              : `${after.borderTopStyle} ${after.borderTopWidth} ${after.borderTopColor}`,
          inside: after.content === 'none' ? 'none' : after.boxShadow,
          // What the segment before draws inside its frame: in contrast themes a line beside the
          // frame where it is on.
          before:
            element.matches('.segment') && element.previousElementSibling?.matches('.segment')
              ? getComputedStyle(element.previousElementSibling).boxShadow
              : 'none',
        }
      })
    // Real buttons in the same states, with the check mark and no symbol.
    for (const [route, name, input, kind] of [
      [
        TOGGLE,
        'a toggle button that is on',
        'input[type="checkbox"]:checked',
        ':not(.toggle-button-without-check-mark):not(:has(> .icon))',
      ],
      [
        TOGGLE,
        'a toggle button that is off',
        'input[type="checkbox"]:not(:checked)',
        ':not(.toggle-button-without-check-mark):not(:has(> .icon))',
      ],
      [
        SEGMENTED,
        'a segment that is off, after one that is on',
        'input[type="radio"]:not(:checked)',
        ':is(.segment:has(> input:checked:enabled) + *):not(:has(> .icon))',
      ],
    ] as const) {
      await openPage(page, route)
      await setTextSize(page, textSize)
      expect(await page.locator(`main ${BUTTON}.demo-pointer`).count(), route).toBe(
        route === TOGGLE ? 2 : 1,
      )
      const demo = page.locator(`main ${BUTTON}.demo-pointer:has(> ${input})`)
      const real = page.locator(`${LIVE}${kind}:has(> ${input}:enabled)`).first()
      const resting = await look(real)
      await real.scrollIntoViewIfNeeded()
      await real.hover()
      // Colors change in a short transition, whose first frame still shows the resting colors: the
      // comparison waits for its end.
      await real.evaluate(async (element) => {
        await new Promise(requestAnimationFrame)
        await Promise.all(
          element.getAnimations({ subtree: true }).map((animation) => animation.finished),
        )
      })
      const shown = await look(demo)
      expect(shown, `${name}: the demonstration shows a state`).not.toEqual(resting)
      expect(await look(real), `${name} under a pointer`).toEqual(shown)
      await page.mouse.move(0, 0)
    }
    await context.close()
  })
}

test('on paper, both print in the examples of the manual and as the answer of a form, and nowhere else, with what says why they are not available', async ({
  page,
}) => {
  await page.emulateMedia({ media: 'print' })
  const reasons = '.actions > p, .segmented-button + :is(p, [role="status"]):not(:empty)'
  for (const [route, selector] of [
    [TOGGLE, '.toggle-button'],
    [SEGMENTED, '.segmented-button'],
  ]) {
    await openPage(page, route)
    for (const label of await page.locator(LIVE).all()) await expect(label).toBeVisible()
    const said = page.locator('main .example-stage').locator(reasons)
    expect(await said.count(), `${route}: examples with a reason`).toBeGreaterThan(1)
    for (const reason of await said.all()) await expect(reason).toBeVisible()
    const printed = await page.evaluate((selector) => {
      const copy = document.querySelector(`main .example-stage ${selector}`)!.cloneNode(true)
      const main = document.querySelector('main')!
      const shows = (parent: HTMLElement) => {
        parent.append(copy)
        main.append(parent)
        const shown = getComputedStyle(copy as Element).display !== 'none'
        parent.remove()
        return shown
      }
      const group = document.createElement('fieldset')
      group.className = 'field-group'
      return { alone: shows(document.createElement('div')), inForm: shows(group) }
    }, selector)
    expect(printed, selector).toEqual({ alone: false, inForm: true })
  }
  // Without its button nobody would know what a reason is about.
  const toggle =
    '<label class="toggle-button"><input type="checkbox" disabled>Fett</label><p>Warum</p>'
  const segments = (state: string) =>
    `<div class="segmented-button"><input type="radio" ${state}></div>`
  const reason = `${segments('disabled')}<p>Warum</p>${segments('')}<div role="status"><p>Warum</p></div>`
  await openWithStyles(
    page,
    `<main><div class="actions">${toggle}</div><div class="actions"><button type="button" class="button" aria-disabled="true">Senden</button><p>Warum</p></div>${reason}` +
      `<fieldset class="field-group"><div class="actions">${toggle}</div>${reason}</fieldset>${segments('')}<p>Ein Satz im Text</p></main>`,
  )
  const shown = await page
    .locator(reasons)
    .evaluateAll((all) => all.map((reason) => getComputedStyle(reason).display !== 'none'))
  expect(shown, 'four alone, three in a form, and a text that is no reason').toEqual([
    ...Array(4).fill(false),
    ...Array(4).fill(true),
  ])
})

for (const [width, textSize] of [
  [1280, 16],
  [320, 16],
  [320, 32],
] as const) {
  test(`in a form, both stand 8 px below the question, the hint or the message, with nothing chosen for the reader, at ${width} px and ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    let groups = 0
    for (const route of [TOGGLE, SEGMENTED]) {
      await openPage(page, route)
      await setTextSize(page, textSize)
      const found = await page
        .locator('main .example-stage:not([inert]) .field-group')
        .evaluateAll((elements) =>
          elements.map((group) => {
            const row = group.querySelector(':scope > :is(.segmented-button, .actions)')!
            // The legend of a fieldset is laid out before the rest: the element above is the one
            // before in the document.
            const above = row.previousElementSibling!
            const stage = group.closest('.example-stage')!.getBoundingClientRect()
            return {
              name: (group.querySelector('legend')?.textContent ?? '').trim(),
              gap: row.getBoundingClientRect().top - above.getBoundingClientRect().bottom,
              rem: parseFloat(getComputedStyle(document.documentElement).fontSize),
              inside:
                row.getBoundingClientRect().left >= stage.left &&
                row.getBoundingClientRect().right <= stage.right,
              // In a form the segmented button is a plain element: the group around it has the role.
              roles: [group.getAttribute('role'), row.getAttribute('role'), row.localName],
            }
          }),
        )
      for (const { name, gap, rem, inside, roles } of found) {
        groups++
        expect(Math.abs(gap - rem / 2), `${route}: „${name}“, gap of ${gap} px`).toBeLessThan(0.75)
        expect(inside, `${route}: „${name}“ inside its example`).toBe(true)
        expect(roles, `${route}: „${name}“`).toEqual(
          route === SEGMENTED ? ['radiogroup', null, 'div'] : [null, null, 'div'],
        )
      }
    }
    expect(groups).toBeGreaterThanOrEqual(3)
    // A question starts without an answer: what the example of the toggle buttons shows as chosen
    // is the answer of somebody, and its caption says so.
    await page.goto(SEGMENTED)
    await expect(page.locator('main .field-group input:checked')).toHaveCount(0)
  })
}

for (const [width, textSize] of [
  [1280, 16],
  [360, 16],
  [320, 32],
] as const) {
  test(`why buttons are not available stands 8 px below their row in the color of hints, each reason on a line of its own, in a narrow column below its own button, and 8 px below a segmented button, at ${width} px and ${textSize} px text`, async ({
    page,
  }) => {
    const toggle = (words: string, more = '') =>
      `<label class="toggle-button"><input class="toggle-button-control" type="checkbox" ${more}>${words}</label>`
    const segments = ['', 'disabled']
      .map(
        (state) =>
          `<label class="segment"><input class="segment-control" type="radio" name="s" ${state}>Telefon</label>`,
      )
      .join('')
    const long = 'Die Audiodeskription zu diesem Video entsteht noch. '.repeat(4)
    await page.setViewportSize({ width, height: 900 })
    await openWithStyles(
      page,
      `<main style="padding: 16px"><div class="actions" id="own">${toggle('Untertitel', 'disabled')}<p>Untertitel: Sie entstehen noch.</p>${toggle('Fett', 'disabled')}<p>${long}</p>${toggle('Kursiv')}</div>` +
        `<div class="actions" id="shared">${toggle('Fett', 'disabled')}${toggle('Kursiv', 'disabled')}<p>In einer Überschrift geht das nicht.</p></div>` +
        `<div class="actions" id="plain"><button type="button" class="button" aria-disabled="true">Senden</button><p>${long}</p><button type="button" class="button-secondary">Zurück</button></div>` +
        `<div class="stack" id="paragraph"><div class="segmented-button">${segments}</div><p>Ab Januar.</p></div>` +
        `<div class="stack" id="region"><div class="segmented-button">${segments}</div><div role="status"><p>Ab Januar.</p></div></div>` +
        `<div class="stack" id="text"><div class="segmented-button">${segments.replaceAll('disabled', '')}</div><p>${long}</p></div>` +
        `<fieldset class="field-group" id="filled"><legend class="field-legend">Frage</legend><div class="segmented-button">${segments}</div><div role="status"><p>Ab Januar.</p></div></fieldset>` +
        `<fieldset class="field-group" id="empty"><legend class="field-legend">Frage</legend><div class="segmented-button">${segments}</div><div role="status"></div></fieldset>` +
        `<p id="reading" style="max-width: var(--dbf-text-measure-reading)">${long}</p><p class="field-hint" id="hint">Hinweis</p></main>`,
    )
    await setTextSize(page, textSize)
    const colors = await page.evaluate(() => {
      const color = (selector: string) =>
        [...document.querySelectorAll(selector)].map((node) => getComputedStyle(node).color)
      const hints = color('.actions p, #paragraph p, .segmented-button + [role] > p')
      return { hints, hint: color('#hint')[0], text: color('#reading, #text p') }
    })
    expect(colors.hint, 'a hint is quieter than the text').not.toBe(colors.text[0])
    expect(colors.hints).toEqual(Array(7).fill(colors.hint))
    expect(colors.text[1], 'a text below segments that are all available').toBe(colors.text[0])
    const found = await page.evaluate(() => {
      const box = (node: Element) => node.getBoundingClientRect()
      const words = (node: Element) => {
        const range = document.createRange()
        range.selectNodeContents(node)
        return range.getBoundingClientRect()
      }
      const rows = ['own', 'shared', 'plain'].map((id) => {
        const row = document.getElementById(id)!
        const buttons = [...row.querySelectorAll('.toggle-button, button')].map(box)
        const hints = [...row.querySelectorAll('p')]
        const below = Math.max(...buttons.map(({ bottom }) => bottom))
        // Where every toggle button has a line of its own, a hint follows its button there, as in the HTML.
        const own =
          id !== 'plain' && row.clientWidth < 10 * parseFloat(getComputedStyle(row).fontSize)
        return {
          own,
          gaps: hints.map((hint, index) =>
            Math.round(
              box(hint).top -
                (own
                  ? box(hint.previousElementSibling!).bottom
                  : index
                    ? box(hints[index - 1]).bottom
                    : below),
            ),
          ),
          toNext: hints
            .filter((hint) => own && hint.nextElementSibling)
            .map((hint) => Math.round(box(hint.nextElementSibling!).top - box(hint).bottom)),
          starts: hints.map((hint) => Math.round(words(hint).left - box(row).left)),
          widest: Math.max(...hints.map((hint) => words(hint).width)),
          // Side by side wherever two of them fit on one line.
          lines: new Set(buttons.map(({ top }) => Math.round(top))).size,
        }
      })
      const groups = ['filled', 'empty', 'text', 'paragraph', 'region'].map((id) => {
        const group = document.getElementById(id)!
        const button = group.querySelector('.segmented-button')!
        return {
          toHint: box(button.nextElementSibling!).top - box(button).bottom,
          toEnd: box(group).bottom - box(button).bottom,
        }
      })
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      return { rows, groups, rem, reading: box(document.getElementById('reading')!).width }
    })
    const [own, shared, plain] = found.rows
    expect(own.own, 'a narrow column at 200 % text on a phone').toBe(textSize === 32)
    expect(own.gaps, 'the row and its two hints').toEqual([found.rem / 2, found.rem / 2])
    expect(own.toNext, 'further from the next button than from its own').toEqual(
      own.own ? [found.rem, found.rem] : [],
    )
    expect(shared.gaps, 'one hint for all').toEqual([found.rem / 2])
    expect(plain.gaps, 'a button that starts an action').toEqual([found.rem / 2])
    expect([...own.starts, ...shared.starts, ...plain.starts]).toEqual([0, 0, 0, 0])
    expect(own.widest, 'the reading measure').toBeLessThanOrEqual(found.reading + 1)
    if (width === 1280) expect([own.lines, shared.lines]).toEqual([1, 1])
    const [filled, empty, plainText, ...alone] = found.groups
    expect(plainText.toHint, 'a text, as far away as in any stack').toBeCloseTo(1.5 * found.rem, 0)
    for (const { toHint } of [filled, ...alone])
      expect(toHint, 'below the segmented button').toBeCloseTo(found.rem / 2, 0)
    expect(empty.toEnd, 'an empty region takes no room').toBeCloseTo(0, 0)
  })
}

/**
 * Presses keys on toggle buttons, a switch, segments and a text field of a form and checks what they do.
 *
 * @param page - A page with the script that lets the Enter key switch toggle buttons, switches and segments.
 */
async function checkEnterKey(page: Page): Promise<void> {
  await page.evaluate(() => {
    const form = document.createElement('form')
    form.id = 'enter-test'
    form.innerHTML =
      '<div class="actions"><label class="toggle-button"><input class="toggle-button-control" type="checkbox" id="enter-toggle">Fett</label></div>' +
      '<fieldset class="field-group" role="radiogroup"><legend class="field-legend">Frage</legend><div class="segmented-button">' +
      '<label class="segment"><input class="segment-control" type="radio" name="enter" id="enter-first">Eins</label>' +
      '<label class="segment"><input class="segment-control" type="radio" name="enter" id="enter-second">Zwei</label></div></fieldset>' +
      '<label class="switch"><input class="switch-control" type="checkbox" role="switch" id="enter-switch">Untertitel</label>' +
      '<label>Text <input type="text" id="enter-text"></label><label><input type="checkbox" class="field-checkbox" id="enter-box">Checkbox</label>' +
      '<button type="submit">Senden</button>'
    ;(document.querySelector('main') ?? document.body).prepend(form)
    const counts = { sent: 0, changed: 0 }
    ;(window as unknown as { counts: typeof counts }).counts = counts
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      counts.sent++
    })
    form.addEventListener('change', () => counts.changed++)
  })
  const counts = () =>
    page.evaluate(() => (window as unknown as { counts: { sent: number; changed: number } }).counts)
  const toggle = page.locator('#enter-toggle')
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(toggle).toBeChecked()
  expect(await counts(), 'Enter switches on and sends nothing').toEqual({ sent: 0, changed: 1 })
  await page.keyboard.press('Enter')
  await expect(toggle).not.toBeChecked()
  // The space bar still switches, and only once.
  await page.keyboard.press('Space')
  await expect(toggle).toBeChecked()
  expect(await counts()).toEqual({ sent: 0, changed: 3 })
  // A key held down switches once: a browser repeats `keydown` until the key is released.
  for (let press = 0; press < 12; press++) await page.keyboard.down('Enter')
  await page.keyboard.up('Enter')
  await expect(toggle).not.toBeChecked()
  expect(await counts(), 'a key held down').toEqual({ sent: 0, changed: 4 })
  // With Ctrl, Alt or the system key, Enter belongs to the browser or the page.
  for (const modifier of ['Control', 'Alt', 'Meta']) {
    await toggle.evaluate(
      (element, key) =>
        element.dispatchEvent(
          new KeyboardEvent('keydown', {
            key: 'Enter',
            bubbles: true,
            cancelable: true,
            [`${key}Key`]: true,
          }),
        ),
      { Control: 'ctrl', Alt: 'alt', Meta: 'meta' }[modifier]!,
    )
  }
  await expect(toggle).not.toBeChecked()

  // Nothing is chosen yet: Enter chooses the segment with the focus, as the space bar does, and a
  // second press changes nothing.
  const first = page.locator('#enter-first')
  await first.focus()
  await page.keyboard.press('Enter')
  await expect(first).toBeChecked()
  await page.keyboard.press('Enter')
  await expect(first).toBeChecked()
  expect(await counts(), 'segments').toEqual({ sent: 0, changed: 5 })

  // A switch answers like a toggle button.
  const setting = page.locator('#enter-switch')
  await setting.focus()
  await page.keyboard.press('Enter')
  await expect(setting).toBeChecked()
  await page.keyboard.press('Space')
  await expect(setting).not.toBeChecked()
  expect(await counts(), 'a switch').toEqual({ sent: 0, changed: 7 })

  // Everything else keeps the behavior of the browser: in a text field and on a checkbox that looks
  // like one, Enter sends the form.
  await page.locator('#enter-text').focus()
  await page.keyboard.press('Enter')
  expect((await counts()).sent, 'a text field').toBe(1)
  await page.locator('#enter-box').focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#enter-box')).not.toBeChecked()
  expect((await counts()).sent, 'a checkbox').toBe(2)
}

/** A control of each kind that people switch in the examples of the manual, and the page that shows it. */
const EXAMPLES = [
  { route: TOGGLE, control: '.toggle-button-control' },
  { route: SEGMENTED, control: '.segment-control:not(:checked)' },
  { route: '/komponenten/switch', control: '.switch-control' },
]

/**
 * Presses the Enter key on the first control of an example and checks that it switches once per press.
 *
 * @param page - The page that shows the example.
 * @param selector - Selector of the control.
 */
async function checkExample(page: Page, selector: string): Promise<void> {
  const name = await page
    .locator(`main .example-stage:not([inert]) ${selector}:not(:disabled)`)
    .first()
    .evaluate((input) => {
      input.setAttribute('data-test', '')
      const counts = { changed: 0 }
      ;(window as unknown as { counts: typeof counts }).counts = counts
      input.addEventListener('change', () => counts.changed++)
      return input.closest('label')!.textContent!.trim()
    })
  const control = page.locator('[data-test]')
  const changed = () =>
    page.evaluate(() => (window as unknown as { counts: { changed: number } }).counts.changed)
  const was = await control.isChecked()
  const chooses = (await control.getAttribute('type')) === 'radio'
  await control.focus()
  // A key held down switches once: a browser repeats `keydown` until the key is released.
  for (let press = 0; press < 12; press++) await page.keyboard.down('Enter')
  await page.keyboard.up('Enter')
  await expect(control, `„${name}“ after a press`).toBeChecked({ checked: !was })
  expect(await changed(), `„${name}“ after a press`).toBe(1)
  // The next press switches back, or chooses once more the segment that is on, which changes nothing.
  await page.keyboard.press('Enter')
  await expect(control, `„${name}“ after another`).toBeChecked({ checked: chooses || was })
  expect(await changed(), `„${name}“ after another`).toBe(chooses ? 1 : 2)
}

for (const { route, control } of EXAMPLES) {
  test(`${route}: in the examples the Enter key switches once per press, also where the page brings the script that it shows`, async ({
    page,
  }) => {
    await page.goto(route)
    await untilScriptsHaveRun(page)
    await checkExample(page, control)
    // A page and its components may both answer the key.
    await page.reload()
    await untilScriptsHaveRun(page)
    await page.addScriptTag({ content: shownScript() })
    await checkExample(page, control)
  })
}

/** The script for the Enter key as the page of the toggle button shows it. */
function shownScript(): string {
  const source = readFileSync(
    new URL('../../docs/komponenten/toggle-button.md', import.meta.url),
    'utf8',
  )
  return /^```js\n([\s\S]*?)\n```$/m.exec(source)![1]
}

test('the script that the page shows lets the Enter key switch a toggle button, a segment and a switch, once per press, and sends no form', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('about:blank')
  await page.setContent(
    `<!doctype html><title>Eingabetaste</title><main></main><script>${shownScript()}</script>`,
  )
  await checkEnterKey(page)
  // A key without an element that has the focus reaches the document itself.
  await page.evaluate(() =>
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })),
  )
  expect(errors, 'errors of the script').toEqual([])
})
