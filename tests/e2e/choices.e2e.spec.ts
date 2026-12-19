/**
 * Checkboxes and radio buttons (docs/komponenten/checkbox.md, docs/komponenten/radiobutton.md):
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
 * is drawn in the system color for what is disabled in contrast themes. What assistive technology
 * receives is read from the browser's accessibility tree.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'

/** The pages that show groups of choices in their examples. */
const CHOICE_ROUTES = ['/komponenten/checkbox', '/komponenten/radiobutton']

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
  const shown = await page.locator('main .field-group').evaluateAll((groups) =>
    groups.flatMap((group, index) => {
      if (group.closest('[inert]')) return []
      const text = (element: Element | null) => (element?.textContent ?? '').replace(/\s+/g, ' ').trim()
      const inputs = [...group.querySelectorAll('input')]
      return [
        {
          index,
          legend: text(group.querySelector(':scope > legend')),
          optional: Boolean(group.querySelector(':scope > legend .field-optional')),
          hint: text(group.querySelector(':scope > .field-hint')),
          error: text(group.querySelector(':scope > .field-error')),
          inputs: inputs.map((input, position) => ({
            position,
            type: input.type,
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
      inputs.push({ ...input, ax: await read(`${element}.querySelectorAll('input')[${input.position}]`) })
    }
    groups.push({ ...group, ax: await read(element), inputs })
  }
  await cdp.detach()
  return groups
}

test('every group of choices is named by its question, every choice by its words, and both are described by their hints', async ({
  page,
}) => {
  const seen = { checkbox: 0, radio: 0, errors: 0, single: 0, disabled: 0 }
  for (const route of ROUTES) {
    await page.goto(route)
    if ((await page.locator('main .field-group').count()) === 0) continue
    for (const group of await readGroups(page)) {
      const where = `${route}: group „${group.legend}“`
      const radios = group.inputs.every(({ type }) => type === 'radio')
      expect(group.inputs.length, where).toBeGreaterThan(0)
      expect(radios || group.inputs.every(({ type }) => type === 'checkbox'), `${where}: one kind of input`).toBe(true)
      const single = !radios && group.inputs.length === 1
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
        if (!radios && !input.disabled) {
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
  expect(seen.errors).toBeGreaterThan(1)
  expect(seen.single).toBeGreaterThan(0)
  expect(seen.disabled).toBeGreaterThan(1)
})

test('a possibility that is not available is gray, takes no focus and stays as it is under a pointer', async ({ page }) => {
  for (const [route, kind] of [
    ['/komponenten/checkbox', 'checkbox'],
    ['/komponenten/radiobutton', 'radio'],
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
      ['/komponenten/radiobutton', 'radio'],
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
    for (const route of CHOICE_ROUTES) {
      await page.goto(route)
      if ('spacing' in setting) await page.addStyleTag({ content: TEXT_SPACING })
      const lists = await page.locator('main .field-choices').evaluateAll((elements) =>
        elements
          .filter((list) => !list.closest('[inert]'))
          .map((list) =>
            [...list.querySelectorAll(':scope > .field-choice')].map((label) => {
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
          expect(Math.abs(choice.offset), `${where}: control beside the first line`).toBeLessThanOrEqual(2)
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
        // The check mark is drawn by the borders at the end of the block and the start of the
        // line, the dot by a border all around.
        mark: mark.borderBottomColor,
        markWidth: parseFloat(mark.borderBottomWidth),
        page: getComputedStyle(document.body).backgroundColor,
      }
    })
  }
  return {
    checkbox: await read('/komponenten/checkbox', '.field-checkbox:checked'),
    radio: await read('/komponenten/radiobutton', '.field-radio:checked'),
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
      ['/komponenten/radiobutton', 'main .field-radio:checked'],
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
          mark: getComputedStyle(input, '::before').borderBottomColor,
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
