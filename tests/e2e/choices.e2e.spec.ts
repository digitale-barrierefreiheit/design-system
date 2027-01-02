/**
 * Checkboxes and radio buttons (docs/komponenten/checkbox.md, docs/komponenten/radio-button.md):
 * every group is named by its question. A group of radio buttons is a radiogroup, described by its
 * hint and error message in this order, required unless its question says „(freiwillig)“ and
 * invalid only after an error. NVDA does not read the description of a group when the focus moves
 * to a checkbox, so a group of checkboxes is described by its hint only; each of its checkboxes is
 * invalid after an error and described by the message first, then by its own hint, and a single
 * checkbox is described by the hint and the message of its group itself. A group also names the
 * hint of a possibility that is not available, after its own hint and before its error, because
 * the tab key and the arrow keys skip that possibility. A single checkbox carries `aria-required`
 * unless its group says „(freiwillig)“. The accessibility tree that Chrome gives to tests reports
 * no `required` for any checkbox, not even for a native `<input type="checkbox" required>`
 * (checked with Chrome 160 on 2026-12-19, while text fields and radio groups report it), so the
 * test reads the attribute and compares the tree only where it reports the state. Every
 * possibility is named by its words.
 * Each possibility is a target of at least 44 × 44 CSS px that nothing covers, 8 px from the next,
 * with its control beside the first line of its words, also at 200 % text and with the text
 * spacing of readers. The marks of a checked control – check mark and dot – stay visible in
 * contrast themes and on paper. A possibility that is not available (D-071) is disabled, says why
 * in its hint, is neither required nor invalid, takes no focus, does not change under a pointer and
 * is drawn in the system color for what is disabled in contrast themes. A checked checkbox that is
 * not available stays filled, in a gray that differs from an empty one and from the page by 3 : 1
 * (D-078); on paper and in contrast themes, where no checkbox has a fill, its check mark remains, as
 * the dot of a radio button does everywhere. The bar beside a group with an error is one piece at
 * every scaling of the screen. Every control that shows a check mark – a checkbox, a toggle button, a
 * segment, a switch whose author wants one and the open list of a dropdown – shows the same one, and a
 * picture shows it as it is drawn, with round ends and without a hole. A checkbox that stands for a list of
 * which only a part is chosen shows a dash in its place, in the same colors in every mode (D-099). In
 * contrast themes, where browsers color controls themselves, no checkbox, radio button, switch, field or button
 * keeps the frame of the pointer or of the focus once both have left, in whatever order. What assistive technology receives is
 * read from the browser's accessibility tree.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { checkPaintedDash, checkPaintedMark } from './check-mark'
import { computed, farthestApart, LOOKS_THE_SAME, luminance, painted, ratio } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles } from './samples'

/** The pages that show groups of choices in their examples. */
const CHOICE_ROUTES = ['/komponenten/checkbox', '/komponenten/radio-button']

/** The page of the switch, whose rows are targets like those of a checkbox (switch.e2e.spec.ts tests the rest). */
const SWITCH = '/komponenten/switch'

/** What people choose in a group. The field that searches a Selection List (selection-list.md) is none of it. */
const CHOICE = 'input:not(.selection-list-search *)'

/** Text as a screen reader gets it: whitespace collapsed, ends trimmed. */
const normalize = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim()

type AXProperty = { name: string; value?: { value?: unknown } }
type AXNode = {
  role?: { value?: string }
  name?: { value?: string }
  description?: { value?: string }
  properties?: AXProperty[]
}

/**
 * Reads what assistive technology gets for each group of choices outside an inert stage.
 *
 * @param page - The page to read.
 * @returns For each group what the page shows and what the accessibility tree says about the
 *   group and each of its inputs.
 */
async function readGroups(page: Page) {
  const shown = await page.locator('main .field-group').evaluateAll((groups, choice) =>
    groups.flatMap((group, index) => {
      if (group.closest('[inert]')) return []
      const text = (element: Element | null) => (element?.textContent ?? '').replace(/\s+/g, ' ').trim()
      // A closed title hides the rest of a long list from everybody.
      const inputs = [...group.querySelectorAll<HTMLInputElement>(choice)].filter((input) => input.checkVisibility())
      return [
        {
          index,
          legend: text(group.querySelector(':scope > legend')),
          optional: Boolean(group.querySelector(':scope > legend .field-optional')),
          hint: text(group.querySelector(':scope > .field-hint')),
          error: text(group.querySelector(':scope > .field-error')),
          inputs: inputs.map((input, position) => ({
            position,
            // What a screen reader should announce: a switch is a checkbox with a role of its own.
            type: input.getAttribute('role') ?? input.type,
            name: input.name,
            ariaRequired: input.getAttribute('aria-required') === 'true',
            ariaInvalid: input.getAttribute('aria-invalid'),
            disabled: input.disabled,
            label: text(input.closest('label')),
            hint: text(
              input.closest('label')?.nextElementSibling?.matches('.field-choice-hint')
                ? input.closest('label')!.nextElementSibling
                : null,
            ),
          })),
        },
      ]
    }),
    CHOICE,
  )
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('DOM.enable')
  await cdp.send('Accessibility.enable')
  const read = async (expression: string) => {
    const { result } = await cdp.send('Runtime.evaluate', { expression })
    const { node } = await cdp.send('DOM.describeNode', { objectId: result.objectId })
    const { nodes } = await cdp.send('Accessibility.getPartialAXTree', {
      backendNodeId: node.backendNodeId,
      fetchRelatives: false,
    })
    const ax = (nodes as AXNode[])[0]
    const property = (name: string) => String(ax.properties?.find((entry) => entry.name === name)?.value?.value ?? 'false')
    return {
      role: ax.role?.value,
      name: normalize(ax.name?.value),
      description: normalize(ax.description?.value),
      invalid: property('invalid'),
      required: property('required'),
      requiredReported: Boolean(ax.properties?.some((entry) => entry.name === 'required')),
      disabled: property('disabled'),
    }
  }
  const groups = []
  for (const group of shown) {
    const element = `document.querySelectorAll('main .field-group')[${group.index}]`
    const inputs = []
    for (const input of group.inputs) {
      inputs.push({ ...input, ax: await read(`${element}.querySelectorAll('${CHOICE}')[${input.position}]`) })
    }
    groups.push({ ...group, ax: await read(element), inputs })
  }
  await cdp.detach()
  return groups
}

test('every group of choices is named by its question, every choice by its words, and both are described by their hints', async ({
  page,
}) => {
  const seen = { checkbox: 0, radio: 0, switch: 0, errors: 0, single: 0, disabled: 0 }
  for (const route of ROUTES) {
    await page.goto(route)
    if ((await page.locator('main .field-group').count()) === 0) continue
    for (const group of await readGroups(page)) {
      const where = `${route}: group „${group.legend}“`
      expect(group.inputs.length, where).toBeGreaterThan(0)
      const kind = group.inputs[0].type
      expect(['checkbox', 'radio', 'switch'], `${where}: kind of its inputs`).toContain(kind)
      expect(group.inputs.every(({ type }) => type === kind), `${where}: one kind of input`).toBe(true)
      const radios = kind === 'radio'
      const single = kind === 'checkbox' && group.inputs.length === 1
      expect(group.ax.role, where).toBe(radios ? 'radiogroup' : 'group')
      expect(group.ax.name, where).toBe(group.legend)
      // Only radio groups tell of an error themselves; a single checkbox carries everything. A group
      // names the hints of possibilities that are not available, which the keys skip.
      const unavailable = group.inputs.filter(({ disabled }) => disabled).map(({ hint }) => hint)
      const groupDescription = radios ? [group.hint, ...unavailable, group.error] : single ? [] : [group.hint, ...unavailable]
      expect(group.ax.description, `${where}: description`).toBe(normalize(groupDescription.join(' ')))
      if (group.error) {
        expect(group.error, where).toMatch(/^Fehler: \S/)
        seen.errors += 1
      }
      if (radios) {
        // The role radiogroup carries what a fieldset cannot: required and invalid.
        expect(group.ax.required, `${where}: required`).toBe(group.optional ? 'false' : 'true')
        expect(group.ax.invalid, `${where}: invalid`).toBe(group.error ? 'true' : 'false')
        expect(new Set(group.inputs.map(({ name }) => name)).size, `${where}: one name for all`).toBe(1)
        seen.radio += 1
      } else if (kind === 'switch') {
        // Switches are settings, not questions (docs/komponenten/switch.md): nobody has to answer them,
        // and nothing about them can be wrong.
        expect(group.optional, `${where}: „(freiwillig)“`).toBe(false)
        expect(group.error, `${where}: an error message`).toBe('')
        seen.switch += 1
      } else {
        seen.checkbox += 1
      }
      if (single) seen.single += 1
      for (const input of group.inputs) {
        const choice = `${where}, choice „${input.label}“`
        expect(input.ax.role, choice).toBe(input.type)
        expect(input.ax.name, choice).toBe(input.label)
        // A possibility that is not available says why in its hint and is neither required nor
        // invalid: nobody can change it (D-071).
        expect(input.ax.disabled, `${choice}: disabled in the tree`).toBe(String(input.disabled))
        if (input.disabled) {
          expect(input.hint, `${choice}: a hint that says why it is not available`).not.toBe('')
          expect(input.ariaInvalid, `${choice}: aria-invalid`).toBeNull()
          expect(input.ax.invalid, `${choice}: invalid in the tree`).toBe('false')
          seen.disabled += 1
        }
        const description = radios || input.disabled ? [input.hint] : single ? [group.hint, group.error, input.hint] : [group.error, input.hint]
        expect(input.ax.description, `${choice}: description`).toBe(normalize(description.join(' ')))
        if (kind === 'switch') expect(input.ariaInvalid, `${choice}: aria-invalid`).toBeNull()
        if (kind === 'checkbox' && !input.disabled) {
          // Every checkbox reports whether its group has an error, and says „false“ until then.
          expect(input.ariaInvalid, `${choice}: aria-invalid`).toBe(group.error ? 'true' : 'false')
          expect(input.ax.invalid, `${choice}: invalid in the tree`).toBe(group.error ? 'true' : 'false')
        }
        // A single checkbox that people must check says so; in a group no single one is required.
        // The tree of the test reports `required` for no checkbox: the attribute is read here.
        expect(input.ariaRequired, `${choice}: aria-required`).toBe(single && !group.optional)
        if (input.ax.requiredReported) {
          expect(input.ax.required, `${choice}: required in the tree`).toBe(String(single && !group.optional))
        }
      }
    }
  }
  expect(seen.checkbox).toBeGreaterThan(1)
  expect(seen.radio).toBeGreaterThan(1)
  expect(seen.switch).toBeGreaterThan(1)
  expect(seen.errors).toBeGreaterThan(1)
  expect(seen.single).toBeGreaterThan(0)
  expect(seen.disabled).toBeGreaterThan(1)
})

for (const scale of [1, 1.25, 1.5, 1.75, 2]) {
  test(`the bar beside a group with an error is one piece at a scaling of ${scale * 100} %`, async ({ browser }) => {
    // The legend carries a part of the bar, which meets the other part between two pixels at some
    // scalings: a pale line ran through the bar there.
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale })
    const page = await context.newPage()
    let bars = 0
    for (const route of [...CHOICE_ROUTES, '/komponenten/toggle-button', '/komponenten/segmented-button']) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const groups = page.locator('main .field-group:has(> .field-error)')
      for (let index = 0; index < (await groups.count()); index++) {
        await groups.nth(index).scrollIntoViewIfNeeded()
        const place = await groups.nth(index).evaluate((group) => {
          const bar = getComputedStyle(group, '::before')
          const legend = group.querySelector('legend')!.getBoundingClientRect()
          const start = group.getBoundingClientRect().left + parseFloat(bar.left)
          return { middle: start + parseFloat(bar.borderInlineStartWidth) / 2, joint: legend.bottom, color: bar.borderInlineStartColor }
        })
        // A strip one pixel wide down the middle of the bar, from above the joint to below it.
        const strip = await page.screenshot({
          clip: { x: Math.round(place.middle) - 1, y: Math.round(place.joint) - 8, width: 1, height: 16 },
        })
        const colors = await page.evaluate(async (data) => {
          const picture = await fetch(`data:image/png;base64,${data}`)
          const bitmap = await createImageBitmap(await picture.blob())
          const drawing = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
          drawing.drawImage(bitmap, 0, 0)
          const { data: pixels } = drawing.getImageData(0, 0, bitmap.width, bitmap.height)
          const found = new Set<string>()
          for (let at = 0; at < pixels.length; at += 4) found.add(`rgb(${pixels.slice(at, at + 3).join(', ')})`)
          return [...found]
        }, strip.toString('base64'))
        // Where both parts meet between two pixels, the browser mixes the color with itself, and rounding may
        // change it by one step of 255, which nobody sees.
        const channels = (color: string) => color.match(/\d+/g)!.map(Number)
        const others = colors.filter((color) =>
          channels(color).some((value, at) => Math.abs(value - channels(place.color)[at]) > 1),
        )
        expect(others, `${route}, group ${index + 1}: other colors than ${place.color}`).toEqual([])
        bars++
      }
    }
    expect(bars).toBeGreaterThanOrEqual(3)
    await context.close()
  })
}

test('a possibility that is not available is gray, takes no focus and stays as it is under a pointer', async ({ page }) => {
  for (const [route, kind] of [
    ['/komponenten/checkbox', 'checkbox'],
    ['/komponenten/radio-button', 'radio'],
  ] as const) {
    await page.goto(route)
    const selector = `main .field-${kind}:disabled`
    const read = () =>
      page.locator(selector).first().evaluate((input) => {
        const role = (name: string) => {
          const probe = document.createElement('span')
          probe.style.color = `var(--dbf-color-role-${name})`
          document.body.append(probe)
          const color = getComputedStyle(probe).color
          probe.remove()
          return color
        }
        const style = getComputedStyle(input)
        ;(input as HTMLInputElement).focus()
        return {
          border: style.borderTopColor,
          background: style.backgroundColor,
          words: getComputedStyle(input.closest('label')!).color,
          focused: document.activeElement === input,
          roles: { border: role('border'), surface: role('surface-disabled'), muted: role('text-muted') },
        }
      })
    const before = await read()
    expect(before.border, `${route}: border`).toBe(before.roles.border)
    expect(before.background, `${route}: surface`).toBe(before.roles.surface)
    expect(before.words, `${route}: words`).toBe(before.roles.muted)
    expect(before.focused, `${route}: focus`).toBe(false)
    // Under a pointer nothing changes, and a click chooses nothing.
    await page.locator(`main .field-choice:has(${selector.replace('main ', '')})`).first().hover()
    const hovered = await read()
    expect(hovered.border, `${route}: border under a pointer`).toBe(before.border)
    await page.locator(`main .field-choice:has(${selector.replace('main ', '')})`).first().click({ force: true })
    expect(await page.locator(selector).first().isChecked(), `${route}: chosen by a click`).toBe(false)
  }
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme, a possibility that is not available takes the system color for what is disabled`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    for (const [route, kind] of [
      ['/komponenten/checkbox', 'checkbox'],
      ['/komponenten/radio-button', 'radio'],
    ] as const) {
      await page.goto(route)
      const colors = await page.locator(`main .field-${kind}:disabled`).first().evaluate((input) => {
        const probe = document.createElement('span')
        probe.style.forcedColorAdjust = 'none'
        probe.style.color = 'GrayText'
        document.body.append(probe)
        const grayText = getComputedStyle(probe).color
        probe.remove()
        return {
          border: getComputedStyle(input).borderTopColor,
          words: getComputedStyle(input.closest('label')!).color,
          grayText,
        }
      })
      expect(colors.border, `${route}: border`).toBe(colors.grayText)
      expect(colors.words, `${route}: words`).toBe(colors.grayText)
    }
    await context.close()
  })
}

/** How a checked choice that is not available looks: surface, border, mark and words. */
const CHECKED_UNAVAILABLE = {
  screen: {
    checkbox: ['selected-disabled', 'selected-disabled', 'on-selected-disabled', 'text-muted'],
    radio: ['surface-disabled', 'border', 'text-muted', 'text-muted'],
  },
  print: {
    checkbox: ['surface-disabled', 'border', 'text-muted', 'text-muted'],
    radio: ['surface-disabled', 'border', 'text-muted', 'text-muted'],
  },
  forced: {
    checkbox: ['Canvas', 'GrayText', 'GrayText', 'GrayText'],
    radio: ['Canvas', 'GrayText', 'GrayText', 'GrayText'],
  },
} as const

/**
 * Measures the mark of a control in the pixels shown: how much of the circle inside its border has
 * the color of the mark. Computed styles alone would also pass for a mark without content or without
 * size, with one of its two strokes missing or with a control that is half transparent.
 *
 * @param page - A page with four pixels per CSS px.
 * @param input - The control.
 * @param mark - The color of its mark, as `rgb(r, g, b)`.
 * @returns The area of the mark in CSS px².
 */
async function markArea(page: Page, input: Locator, mark: string): Promise<number> {
  const picture = await input.screenshot()
  return page.evaluate(
    async ([data, color]) => {
      const bitmap = await createImageBitmap(
        await (await fetch(`data:image/png;base64,${data}`)).blob(),
      )
      const { width, height } = bitmap
      const context = new OffscreenCanvas(width, height).getContext('2d')!
      context.drawImage(bitmap, 0, 0)
      const { data: pixels } = context.getImageData(0, 0, width, height)
      const wanted = color.match(/\d+/g)!.slice(0, 3).map(Number)
      // The border, 2 of 24 px and round on a radio button, may have the color of the mark.
      const radius = width / 2 - Math.ceil(width / 12) - 1
      let found = 0
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (Math.hypot(x + 0.5 - width / 2, y + 0.5 - height / 2) > radius) continue
          const at = 4 * (y * width + x)
          if (wanted.every((value, channel) => Math.abs(pixels[at + channel] - value) <= 8)) found++
        }
      }
      return found / 16
    },
    [picture.toString('base64'), mark],
  )
}

/** The modes of the test below: name, settings of the browser and the looks to expect. */
const MODES = [
  { name: 'the checkbox on a gray fill, in light mode', looks: 'screen' },
  { name: 'the checkbox on a gray fill, in dark mode', looks: 'screen', dark: true },
  { name: 'without a fill on paper', looks: 'print' },
  { name: 'without a fill in light contrast themes', looks: 'forced' },
  { name: 'without a fill in dark contrast themes', looks: 'forced', dark: true },
] as const

for (const mode of MODES) {
  test(`a checked checkbox or radio button that is not available shows its whole mark in gray, ${mode.name}, also in a group that is not available, and stays as it is under a pointer`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      colorScheme: 'dark' in mode ? 'dark' : 'light',
      forcedColors: mode.looks === 'forced' ? 'active' : 'none',
      deviceScaleFactor: 4,
    })
    const page = await context.newPage()
    if (mode.looks === 'print') await page.emulateMedia({ media: 'print' })
    const looks = CHECKED_UNAVAILABLE[mode.looks]
    for (const [route, kind] of [
      ['/komponenten/checkbox', 'checkbox'],
      ['/komponenten/radio-button', 'radio'],
    ] as const) {
      await page.goto(route)
      // The page of the radio button shows none that is chosen and not available: the test chooses it.
      if (kind === 'radio') {
        await page.locator('main .field-radio:disabled').first().evaluate((input) => {
          ;(input as HTMLInputElement).checked = true
        })
      }
      const input = page.locator(`main .field-${kind}:disabled:checked`).first()
      const label = page.locator(`main .field-choice:has(> .field-${kind}:disabled:checked)`).first()
      const [pageColor, empty, ...expected] = await computed(
        page,
        mode.looks === 'forced'
          ? ['Canvas', 'Canvas', ...looks[kind]]
          : ['background', 'surface-disabled', ...looks[kind]].map((role) => `var(--dbf-color-role-${role})`),
      )
      const read = async (control: Locator) => {
        const [surface, ...rest] = await control.evaluate((element) => {
          const style = getComputedStyle(element)
          const words = getComputedStyle(element.closest('label')!)
          return [
            style.backgroundColor,
            style.borderTopColor,
            getComputedStyle(element, '::before').borderTopColor,
            words.color,
            style.opacity,
            words.opacity,
          ]
        })
        return [await painted(page, [pageColor, surface]), ...rest]
      }

      // The mark of a control that is available gives the measure: a check mark or a dot, whole.
      await page
        .locator(`main .field-group:has(.field-${kind}:enabled:checked)`)
        .first()
        .evaluate((group) => {
          group.id = 'group-with-model'
        })
      const model = page.locator(`#group-with-model .field-${kind}:checked`)
      const whole = await markArea(page, model, (await read(model))[2])
      expect(whole, `${route}: the mark of an available control, in px²`).toBeGreaterThan(30)

      const before = await read(input)
      expect(before, `${route}: surface, border, mark, words and their opacity`).toEqual([
        ...expected,
        '1',
        '1',
      ])
      const area = await markArea(page, input, before[2])
      expect(area / whole, `${route}: the mark, ${area} of ${whole} px²`).toBeGreaterThan(0.9)
      await label.hover()
      expect(await read(input), `${route}: under a pointer`).toEqual(before)
      await label.click({ force: true })
      expect(await input.isChecked(), `${route}: checked after a click`).toBe(true)

      // In a group that is not available as a whole, its controls carry no attribute of their own.
      await page.locator('#group-with-model').evaluate((group) => {
        ;(group as HTMLFieldSetElement).disabled = true
      })
      expect(await read(model), `${route}: in a group that is not available`).toEqual(before)

      const [surface, , mark] = before.slice(0, 4).map(luminance)
      expect(ratio(surface, mark), `${route}: mark on its surface`).toBeGreaterThanOrEqual(3)
      if (kind === 'checkbox' && mode.looks === 'screen') {
        expect(ratio(surface, luminance(empty)), `${route}: fill against an empty box`).toBeGreaterThanOrEqual(3)
        expect(ratio(surface, luminance(pageColor)), `${route}: fill against the page`).toBeGreaterThanOrEqual(3)
      }
    }
    await context.close()
  })
}

/** Widths and text settings in which every possibility must stay a whole target. */
const TARGET_SETTINGS = [
  { name: 'at 320 px', width: 320 },
  { name: 'at 1280 px', width: 1280 },
  { name: 'at 320 px with 200 % text', width: 320, textSize: 32 },
  { name: 'at 1280 px with 200 % text', width: 1280, textSize: 32 },
  { name: 'at 320 px with text spacing', width: 320, spacing: true },
] as const

for (const setting of TARGET_SETTINGS) {
  test(`every choice is a target of 44 px that nothing covers, 8 px from the next, with its control beside its first line ${setting.name}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: setting.width, height: 900 })
    if ('textSize' in setting) await setTextSize(page, setting.textSize)
    let checked = 0
    let wrapped = 0
    for (const route of [...CHOICE_ROUTES, SWITCH]) {
      await page.goto(route)
      if ('spacing' in setting) await page.addStyleTag({ content: TEXT_SPACING })
      const lists = await page.locator('main .field-choices').evaluateAll((elements) =>
        elements
          .filter((list) => !list.closest('[inert]'))
          .map((list) =>
            [...list.querySelectorAll(':scope > :is(.field-choice, .switch)')].map((label) => {
              // Points across the whole target: what a click there reaches. Each point is scrolled
              // into the window first, because a label with many lines can be taller than it.
              const covered = []
              const page = label.getBoundingClientRect()
              const pageTop = page.top + window.scrollY
              for (const y of [pageTop + 1, pageTop + page.height / 2, pageTop + page.height - 1]) {
                window.scrollTo({ top: y - window.innerHeight / 2, behavior: 'instant' })
                for (const x of [page.left + 1, page.left + page.width / 2, page.right - 1]) {
                  const hit = document.elementFromPoint(x, y - window.scrollY)
                  if (!hit || !label.contains(hit)) covered.push(`${Math.round(x)},${Math.round(y)}: ${hit?.className}`)
                }
              }
              label.scrollIntoView({ block: 'start' })
              const box = label.getBoundingClientRect()
              const input = label.querySelector('input')!
              const control = input.getBoundingClientRect()
              // The first line of the words: the line boxes of the text after the input.
              const range = document.createRange()
              range.setStartAfter(input)
              range.setEndAfter(label.lastChild!)
              const lines = [...range.getClientRects()].filter((rect) => rect.height > 0)
              const top = Math.min(...lines.map((rect) => rect.top))
              const first = lines.filter((rect) => rect.top < top + 1)
              const firstCenter = (Math.min(...first.map((rect) => rect.top)) + Math.max(...first.map((rect) => rect.bottom))) / 2
              return {
                words: (label.textContent ?? '').trim().slice(0, 40),
                top: box.top + window.scrollY,
                bottom: box.bottom + window.scrollY,
                width: box.width,
                height: box.height,
                covered,
                offset: control.top + control.height / 2 - firstCenter,
                // In a window narrower than 20 rem the words of a switch stand below its stripe.
                stacked: label.matches('.switch') && matchMedia('(width < 20rem)').matches,
                below: control.bottom <= top + 1,
                lines: new Set(lines.map((rect) => Math.round(rect.top))).size,
              }
            }),
          ),
      )
      for (const list of lists) {
        list.forEach((choice, index) => {
          const where = `${route}: „${choice.words}“`
          expect(choice.height, `${where}: height`).toBeGreaterThanOrEqual(43.5)
          expect(choice.width, `${where}: width`).toBeGreaterThanOrEqual(43.5)
          expect(choice.covered, `${where}: points of the target that another element covers`).toEqual([])
          if (choice.stacked) expect(choice.below, `${where}: words below the control`).toBe(true)
          else expect(Math.abs(choice.offset), `${where}: control beside the first line`).toBeLessThanOrEqual(2)
          if (index > 0) expect(choice.top - list[index - 1].bottom, `${where}: room to the one before`).toBeGreaterThanOrEqual(7.5)
          if (choice.lines > 1) wrapped += 1
          checked += 1
        })
      }
    }
    expect(checked).toBeGreaterThan(6)
    // Somewhere the words wrap, so that „beside the first line“ is put to the test.
    if (setting.width === 320) expect(wrapped).toBeGreaterThan(0)
  })
}

/**
 * Colors of a checked checkbox and a checked radio button: box, ring and mark.
 *
 * @param page - The page to read on.
 * @param hover - Whether the pointer rests on the checked possibility while the colors are read.
 */
async function readMarks(page: Page, hover = false) {
  const read = async (route: string, selector: string) => {
    await page.goto(route)
    if (hover) await page.locator(`main .field-choice:has(${selector})`).first().hover()
    return page.locator(`main ${selector}`).first().evaluate((input) => {
      const style = getComputedStyle(input)
      const mark = getComputedStyle(input, '::before')
      return {
        background: style.backgroundColor,
        border: style.borderTopColor,
        // Borders draw both: one as high as its box, which a shape clips to the check mark, and one
        // all around for the dot.
        mark: mark.borderTopColor,
        markWidth: parseFloat(mark.borderTopWidth),
        page: getComputedStyle(document.body).backgroundColor,
      }
    })
  }
  return {
    checkbox: await read('/komponenten/checkbox', '.field-checkbox:checked'),
    radio: await read('/komponenten/radio-button', '.field-radio:checked'),
  }
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme, checked checkboxes and radio buttons keep their marks`, async ({ browser }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    const marks = await readMarks(page)
    for (const [kind, mark] of Object.entries(marks)) {
      const where = `${kind}: ${JSON.stringify(mark)}`
      expect(mark.markWidth, where).toBeGreaterThan(0)
      expect(mark.mark, where).not.toBe(mark.background)
      expect(mark.border, where).not.toBe(mark.page)
    }
    // With the focus the border takes the highlight color of the theme, as D-067 describes, and
    // the mark keeps the color of text.
    for (const [route, selector] of [
      ['/komponenten/checkbox', 'main .field-checkbox:checked'],
      ['/komponenten/radio-button', 'main .field-radio:checked'],
    ]) {
      await page.goto(route)
      await page.locator(selector).first().focus()
      const focused = await page.locator(selector).first().evaluate((input) => {
        const probe = document.createElement('span')
        probe.style.forcedColorAdjust = 'none'
        document.body.append(probe)
        probe.style.color = 'Highlight'
        const highlight = getComputedStyle(probe).color
        probe.style.color = 'CanvasText'
        const canvasText = getComputedStyle(probe).color
        probe.remove()
        return {
          border: getComputedStyle(input).borderTopColor,
          mark: getComputedStyle(input, '::before').borderTopColor,
          highlight,
          canvasText,
        }
      })
      expect(focused.border, `${route}: border with the focus`).toBe(focused.highlight)
      expect(focused.mark, `${route}: mark with the focus`).toBe(focused.canvasText)
    }
    await context.close()
  })
}

for (const hover of [false, true]) {
  test(`on paper, checked checkboxes and radio buttons keep their marks and a border in the color of text${hover ? ', also under a pointer' : ''}`, async ({
    page,
  }) => {
    await page.emulateMedia({ media: 'print' })
    const marks = await readMarks(page, hover)
    const text = await page.evaluate(() => getComputedStyle(document.body).color)
    for (const [kind, mark] of Object.entries(marks)) {
      const where = `${kind}: ${JSON.stringify(mark)}`
      expect(mark.markWidth, where).toBeGreaterThan(0)
      expect(mark.mark, where).not.toBe(mark.background)
      expect(mark.border, where).toBe(text)
    }
  })
}

/** Every control that says „on“ or „chosen“ with a check mark: its page, itself and what draws the mark. */
const CHECK_MARKS = [
  { route: '/komponenten/checkbox', control: '.field-checkbox:checked', pseudo: '::before' },
  {
    route: '/komponenten/toggle-button',
    control: '.toggle-button:has(> :checked):not(.toggle-button-without-check-mark, :has(> .icon))',
    pseudo: '::before',
  },
  {
    route: '/komponenten/segmented-button',
    control:
      '.segment:has(> :checked):not(.segmented-button-without-check-mark *, :has(> .icon, > .visually-hidden))',
    pseudo: '::before',
  },
  { route: SWITCH, control: '.switch-with-check-mark > .switch-control:checked', pseudo: '::after' },
  { route: '/komponenten/dropdown', control: '.demo-option-chosen', pseudo: '::before' },
  { route: '/komponenten/dropdown', control: 'option:checked:not([value=""])', pseudo: '::checkmark' },
]

/** The outline of the check mark as the package writes it; a unit test holds it to the drawing. */
const OUTLINE = readFileSync(new URL('../../packages/css/icons.css', import.meta.url), 'utf8').match(
  /@utility check-mark-shape \{\s*clip-path: (polygon\([^)]*\));/,
)![1]

test('the check mark is painted as it is drawn, with round ends, and without a hole at any size', ({ browser, baseURL }) =>
  checkPaintedMark(browser, baseURL))

test('one check mark, equally large and strong, on every control that shows one', async ({ page }) => {
  const drawn: string[] = []
  for (const { route, control, pseudo } of CHECK_MARKS) {
    await page.goto(route)
    if (pseudo === '::checkmark') {
      // The list draws its marks once it is open.
      await page.locator('#dropdown-bundesland').selectOption({ index: 5 })
      await page.locator('#dropdown-bundesland').focus()
      await page.keyboard.press('Space')
    }
    const marks = await page.locator(`main :is(${control})`).evaluateAll(
      (elements, name) =>
        elements
          // A dash says that only a part of a list is chosen: the tests below look at it.
          .filter((element) => element.checkVisibility() && !element.matches('.demo-mixed'))
          .map((element) => {
            const style = getComputedStyle(element, name)
            const size = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5
            const drawn = parseFloat(style.width)
            const part = (value: string) => Math.round((parseFloat(value) / drawn) * 1000) / 1000
            // Browsers round a border down to whole pixels.
            const fills = drawn - parseFloat(style.borderTopWidth) < 1
            return {
              where: `„${(element.closest('label') ?? element).textContent!.trim().slice(0, 40)}“`,
              whole: drawn === size,
              // In a line as narrow as on a phone at 200 % text, toggle buttons and segments draw it smaller.
              narrow: Boolean(element.closest('.demo-column-narrowest')),
              shape: [
                // Its width and height hold its border; if they did not, equal ones would draw it larger.
                style.boxSizing,
                `height ${part(style.height)}`,
                // One border: several would meet in the middle, where rounding leaves a hole.
                `one border ${fills ? 'fills it' : `of ${style.borderTopWidth}`}`,
                `other sides ${style.borderBottomWidth} ${style.borderLeftWidth} ${style.borderRightWidth}`,
                `turned ${style.rotate}`,
                `drawn ${style.content !== 'none'}`,
                style.clipPath,
              ].join(', '),
            }
          }),
      pseudo,
    )
    expect(marks.length, `${route}: ${control} with a check mark`).toBeGreaterThan(0)
    for (const mark of marks) {
      expect(mark.whole || mark.narrow, `${route}: ${mark.where} has a mark of full size`).toBe(true)
      drawn.push(mark.shape)
    }
  }
  // As the browser writes the outline of the package.
  const outline = await page.evaluate((shape) => {
    const probe = document.createElement('span')
    probe.style.clipPath = shape
    document.body.append(probe)
    const { clipPath } = getComputedStyle(probe)
    probe.remove()
    return clipPath
  }, OUTLINE)
  expect([...new Set(drawn)], 'the shapes of all check marks').toEqual([
    `border-box, height 1, one border fills it, other sides 0px 0px 0px, turned none, drawn true, ${outline}`,
  ])
})

test('the dash for a part of a list is painted in the middle of its checkbox, with round ends, and without a hole at any size', ({
  browser,
  baseURL,
}) => checkPaintedDash(browser, baseURL))

/** Checkboxes above a list, of which everything or a part is chosen, and radio buttons without an answer. */
const PARTS = `
  <main style="padding: 24px">
    <label class="field-choice"><input class="field-checkbox" type="checkbox" id="all" checked>Alle 7 auswählen</label>
    <label class="field-choice"><input class="field-checkbox" type="checkbox" id="part">Alle 7 auswählen</label>
    <label class="field-choice"><input class="field-checkbox" type="checkbox" id="all-disabled" checked disabled>Alle 7 auswählen</label>
    <label class="field-choice"><input class="field-checkbox" type="checkbox" id="part-disabled" disabled>Alle 7 auswählen</label>
    <label class="field-choice"><input class="field-radio" type="radio" name="offen" id="open">Ja</label>
    <label class="field-choice"><input class="field-radio" type="radio" name="offen">Nein</label>
    <label class="field-choice"><input class="field-radio" type="radio" name="beantwortet" id="empty">Ja</label>
    <label class="field-choice"><input class="field-radio" type="radio" name="beantwortet" checked>Nein</label>
  </main>`

for (const { name, media } of [
  { name: 'in light mode', media: { colorScheme: 'light' } },
  { name: 'in dark mode', media: { colorScheme: 'dark' } },
  { name: 'in light mode with more contrast', media: { colorScheme: 'light', contrast: 'more' } },
  { name: 'in dark mode with more contrast', media: { colorScheme: 'dark', contrast: 'more' } },
  { name: 'in a light contrast theme', media: { colorScheme: 'light', forcedColors: 'active' } },
  { name: 'in a dark contrast theme', media: { colorScheme: 'dark', forcedColors: 'active' } },
  { name: 'on paper', media: { media: 'print' } },
] as const) {
  test(`${name} the dash for a part of a list has every color of the check mark and stands out by 3 : 1, and a group without an answer looks empty`, async ({
    page,
  }) => {
    await page.emulateMedia(media)
    await openWithStyles(page, PARTS)
    await page.locator('#part, #part-disabled').evaluateAll((boxes) => {
      for (const box of boxes as HTMLInputElement[]) box.indeterminate = true
    })
    const look = (id: string) =>
      page.locator(`#${id}`).evaluate((box) => {
        const frame = getComputedStyle(box)
        const mark = getComputedStyle(box, '::before')
        return {
          fill: frame.backgroundColor,
          frame: `${frame.borderTopColor} ${frame.borderTopWidth} ${frame.outline}`,
          mark: mark.content === 'none' ? 'none' : `${mark.borderTopColor} ${mark.display} ${mark.width} ${mark.height}`,
          color: mark.borderTopColor,
          shape: mark.clipPath,
        }
      })
    const [background] = await computed(page, ['var(--dbf-color-role-background)'])
    for (const [all, part] of [
      ['all', 'part'],
      ['all-disabled', 'part-disabled'],
    ]) {
      for (const pointer of [false, true]) {
        if (pointer) await page.locator(`#${all}`).hover({ force: true })
        const checked = await look(all)
        if (pointer) await page.locator(`#${part}`).hover({ force: true })
        const mixed = await look(part)
        await page.mouse.move(0, 0)
        expect({ ...mixed, shape: '' }, `${part}${pointer ? ' under a pointer' : ''}`).toEqual({ ...checked, shape: '' })
        expect(mixed.shape, `${part}: a dash`).toMatch(/^inset\(/)
        expect(checked.shape, `${all}: a check mark`).toMatch(/^polygon\(/)
        const surface = await painted(page, [background, mixed.fill])
        const mark = await painted(page, [surface, mixed.color])
        expect(ratio(luminance(mark), luminance(surface)), `${part}: the dash on its box`).toBeGreaterThanOrEqual(3)
      }
    }
    // Radio buttons match `:indeterminate` as long as nobody has chosen one of them.
    expect(await look('open'), 'a radio button in a group without an answer').toEqual(await look('empty'))
  })
}

test('screen readers hear „teilweise ausgewählt“ from the browser, and the picture of it looks like the real one', async ({ page }) => {
  await openWithStyles(page, PARTS)
  await page.locator('#part').evaluate((box: HTMLInputElement) => (box.indeterminate = true))
  const [part] = await accessibleElements(page, '#part')
  expect(part).toMatchObject({ role: 'checkbox', name: 'Alle 7 auswählen' })
  expect(part.state('checked')).toBe('mixed')
  const look = (box: Locator) =>
    box.evaluate((element) => {
      const { backgroundColor, borderTopColor } = getComputedStyle(element)
      const { clipPath, borderTopColor: color, width } = getComputedStyle(element, '::before')
      return [backgroundColor, borderTopColor, clipPath, color, width]
    })
  const real = await look(page.locator('#part'))
  await page.goto('/komponenten/checkbox')
  expect(await look(page.locator('.demo-mixed'))).toEqual(real)
})

/** Every control whose frame the browser colors itself in contrast themes, on a page that does not scroll. */
const CONTROLS = `
  <main class="form" style="padding: 2rem">
    <div class="field">
      <label class="field-label" for="text">Name</label>
      <input class="field-input" id="text">
    </div>
    <div class="field">
      <label class="field-label" for="area">Nachricht</label>
      <textarea class="field-input" id="area" rows="2"></textarea>
    </div>
    <div class="field-choices">
      <label class="field-choice"><input class="field-checkbox" type="checkbox" id="checkbox">Programm</label>
      <label class="field-choice"><input class="field-radio" type="radio" name="radio" id="radio">Vor Ort</label>
      <label class="field-choice"><input class="field-radio" type="radio" name="radio">Per Videotelefonie</label>
      <label class="switch"><input class="switch-control" type="checkbox" role="switch" id="switch">Untertitel</label>
    </div>
    <div class="actions">
      <button class="button-secondary" type="button" id="secondary">Entwurf speichern</button>
      <button class="button-quiet" type="button" id="quiet">Abbrechen</button>
    </div>
  </main>`

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme no control keeps the frame of the pointer or of the focus once both have left`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    let middle: [number, number] = [0, 0]
    await openWithStyles(page, CONTROLS)
    const deleted = () => page.keyboard.press('A').then(() => page.keyboard.press('Backspace'))
    for (const [id, use] of [
      ['text', deleted],
      ['area', deleted],
      // Switched on by the click below, and off again.
      ['checkbox', () => page.mouse.click(...middle)],
      ['switch', () => page.mouse.click(...middle)],
      // Chosen by the click below; the next one takes its place.
      ['radio', () => page.keyboard.press('ArrowDown')],
      ['secondary', async () => {}],
      ['quiet', async () => {}],
    ] as [string, () => Promise<void>][]) {
      const { x, y, width, height } = (await page.locator(`#${id}`).boundingBox())!
      middle = [x + 12, y + 12]
      // Only a picture shows it: the computed colors are right while Chromium still paints the old ones.
      const picture = () =>
        page.screenshot({
          clip: { x: x - 4, y: y - 4, width: Math.min(width, 80) + 8, height: height + 8 },
        })
      const beside = () => page.mouse.click(2, 2)
      await beside()
      const rest = await picture()
      const away = () => page.mouse.move(2, 2)
      for (const [how, leave] of [
        ['the Tab key, then the pointer', () => page.keyboard.press('Tab').then(picture).then(away)],
        ['the pointer, then a click beside it', () => away().then(beside)],
        // The usual order after a click. Chromium kept the frame of a button then, but not in the two above.
        ['the pointer, then the Tab key', () => away().then(picture).then(() => page.keyboard.press('Tab'))],
      ] as [string, () => Promise<void>][]) {
        await beside()
        await page.mouse.move(...middle)
        await picture()
        await page.mouse.click(...middle)
        await use()
        const difference = async () => farthestApart(page, await picture(), rest)
        expect(await difference(), `${id}: it answers`).toBeGreaterThan(LOOKS_THE_SAME)
        await leave()
        await expect.poll(difference, `${id}: as before, left with ${how}`).toBeLessThanOrEqual(LOOKS_THE_SAME)
      }
    }
    await context.close()
  })
}
