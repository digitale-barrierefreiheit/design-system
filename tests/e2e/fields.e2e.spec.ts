/**
 * Text fields (docs/komponenten/text-field.md), and what text areas (docs/komponenten/text-area.md) and
 * dropdowns (docs/komponenten/dropdown.md) share with them: every field is named by its visible label and
 * described by its hint, the rules of a new password (docs/komponenten/password-field.md) and its error message, in this
 * order; it is required unless its label says
 * „(freiwillig)“ or it is a setting, which always has a value; it is invalid in the accessibility tree only after an error, not while people
 * type an address that is not complete yet; no field lets the browser check it, because Firefox
 * reports a field that breaks a rule of the browser as invalid whatever `aria-invalid` says; and
 * its message begins with the word „Fehler:“. In contrast themes, message and symbol take the
 * color of text and the focus indicator the highlight color of the system. What
 * assistive technology receives is read from the browser's accessibility tree. Fields keep the
 * size of body text, at least 16 px, so that Safari on the iPhone does not zoom in, and they are
 * at least 48 px high. A field is as wide as its answer when `size` says how long it is; the
 * others end on one edge, with or without an error. The bar of a field with an error hangs in the
 * margin: on the screen, inside its example, further from the input than the focus indicator
 * reaches, in every mode and with the text settings of readers. Forms stand on the background of
 * the page, never on a band or in a notice, where the color of errors does not reach 7 : 1. An
 * input for a membership number keeps the figures of `.identifier`. A read-only field (D-071)
 * looks like text and stays in the order of the tab key; a disabled one is gray, left out of that
 * order and drawn in the system color for what is disabled in contrast themes. Neither is required
 * or invalid, and both say why in their hint.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { untilScriptsHaveRun } from './samples'

/** Text as a screen reader gets it: whitespace collapsed, ends trimmed. */
const normalize = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim()

type AXProperty = { name: string; value?: { value?: unknown } }
type AXNode = {
  role?: { value?: string }
  name?: { value?: string }
  description?: { value?: string }
  properties?: AXProperty[]
}

/** Text fields, text areas, the text of an editor and dropdowns, which share label, hint, error message and states. */
const FIELDS = 'main :is(.field-input, .field-dropdown-control)'

/** The pages that specify them. */
const FIELD_ROUTES = ['/komponenten/text-field', '/komponenten/text-area', '/komponenten/dropdown']

/** Those and the two whose input stands in a box of its own, and has the bar of an error beside all of it, too. */
const BAR_ROUTES = [...FIELD_ROUTES, '/komponenten/password-field', '/komponenten/code-field']

/**
 * Reads what assistive technology gets for each field outside an inert stage.
 *
 * @param page - The page to read.
 * @returns For each field its id, what the page shows and what the accessibility tree says.
 */
async function readFields(page: Page) {
  const shown = await page.locator(FIELDS).evaluateAll((inputs) =>
    inputs
      // Nobody gets what does not show: the text area whose place an editor takes, the fields of a closed dialog, and the
      // dropdown that sorts a Data Table only where its heads are missing.
      .filter((input) => !input.closest('[inert]') && input.checkVisibility())
      .map((input) => {
        const text = (element: Element | null) => (element?.textContent ?? '').replace(/\s+/g, ' ').trim()
        const field = input.closest('.field')
        return {
          id: input.id,
          role: input instanceof HTMLSelectElement ? 'combobox' : 'textbox',
          ariaRequired: String(input.getAttribute('aria-required') === 'true'),
          label: text(document.querySelector(`label[for="${input.id}"]`)),
          optional: Boolean(field?.querySelector('.field-label .field-optional')),
          // Two fields are settings that ask nothing: a dropdown without „Bitte wählen“, in which something is always
          // chosen, and the field that searches a Selection List.
          setting:
            input.closest('.selection-list-search') !== null ||
            (input instanceof HTMLSelectElement && ![...input.options].some(({ value }) => value === '')),
          hint: text(field?.querySelector('.field-hint') ?? null),
          // What a new password needs. The browser sets a space before the hidden comma after each rule.
          rules: [...(field?.querySelectorAll('.field-rules > li > :first-child') ?? [])]
            .map((rule) => text(rule).replace(/,$/, ' ,'))
            .join(' '),
          error: text(field?.querySelector('.field-error') ?? null),
        }
      }),
  )
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('DOM.enable')
  await cdp.send('Accessibility.enable')
  const fields = []
  for (const field of shown) {
    const { result } = await cdp.send('Runtime.evaluate', { expression: `document.getElementById(${JSON.stringify(field.id)})` })
    const { node } = await cdp.send('DOM.describeNode', { objectId: result.objectId })
    const { nodes } = await cdp.send('Accessibility.getPartialAXTree', {
      backendNodeId: node.backendNodeId,
      fetchRelatives: false,
    })
    const ax = (nodes as AXNode[])[0]
    const property = (name: string) => String(ax.properties?.find((entry) => entry.name === name)?.value?.value ?? 'false')
    fields.push({
      ...field,
      roleInTree: ax.role?.value,
      name: normalize(ax.name?.value),
      description: normalize(ax.description?.value),
      invalid: property('invalid'),
      // The tree that Chrome gives to tests never reports `required` for a `<select>`, so the
      // attribute is read there (checked with Chrome 160 on 2026-12-22).
      required: field.role === 'combobox' ? field.ariaRequired : property('required'),
      readonly: property('readonly'),
      disabled: property('disabled'),
    })
  }
  await cdp.detach()
  return fields
}

test('every field is named by its label, described by its hint and error message, and stands on the page', async ({
  page,
}) => {
  let checked = 0
  let errors = 0
  let dropdowns = 0
  let settings = 0
  const fixed = { readonly: 0, disabled: 0 }
  for (const route of ROUTES) {
    await page.goto(route)
    await untilScriptsHaveRun(page)
    // On a band or in a notice the color of errors does not reach 7 : 1, and a notice has a bar.
    expect(
      await page.locator('main :is(.band, .notice) :is(.form, .form-section, .field, .field-group)').count(),
      `${route}: a field on a band or in a notice`,
    ).toBe(0)
    if ((await page.locator(FIELDS).count()) === 0) continue
    for (const field of await readFields(page)) {
      const where = `${route}: field „${field.label}“`
      expect(field.roleInTree, where).toBe(field.role)
      if (field.role === 'combobox') dropdowns += 1
      expect(field.name, where).toBe(field.label)
      expect(field.description, where).toBe(normalize([field.hint, field.rules, field.error].join(' ')))
      expect(field.invalid, where).toBe(field.error ? 'true' : 'false')
      // What nobody can change is neither required nor wrong, and its hint says why (D-071).
      const unchangeable = field.readonly === 'true' || field.disabled === 'true'
      expect(field.required, where).toBe(field.optional || unchangeable || field.setting ? 'false' : 'true')
      if (field.setting) {
        expect(field.optional, `${where}: a setting without „(freiwillig)“`).toBe(false)
        settings += 1
      }
      if (unchangeable) {
        expect(field.hint, `${where}: a hint that says why`).not.toBe('')
        expect(field.error, `${where}: no error`).toBe('')
        fixed[field.disabled === 'true' ? 'disabled' : 'readonly'] += 1
      }
      if (field.error) {
        expect(field.error, where).toMatch(/^Fehler: \S/)
        errors += 1
      }
      checked += 1
    }
  }
  expect(checked).toBeGreaterThan(3)
  expect(dropdowns).toBeGreaterThan(1)
  expect(settings).toBeGreaterThan(0)
  expect(errors).toBeGreaterThan(0)
  expect(fixed.readonly).toBeGreaterThan(0)
  expect(fixed.disabled).toBeGreaterThan(0)
})

/**
 * Colors, frame and focus of the first read-only and the first disabled field, and the colors of
 * the roles they should take.
 *
 * @param page - The page to read on.
 */
async function readUnchangeable(page: Page) {
  return page.evaluate(() => {
    const role = (name: string) => {
      const probe = document.createElement('span')
      probe.style.color = `var(--dbf-color-role-${name})`
      document.body.append(probe)
      const color = getComputedStyle(probe).color
      probe.remove()
      return color
    }
    const read = (input: HTMLInputElement) => {
      const style = getComputedStyle(input)
      input.focus()
      const focusable = document.activeElement === input
      input.blur()
      const box = input.getBoundingClientRect()
      // Where the value and the words of the label start, in a left-to-right page.
      const label = document.querySelector(`label[for="${input.id}"]`)
      const words = document.createRange()
      if (label?.firstChild) words.selectNodeContents(label.firstChild)
      return {
        id: input.id,
        border: style.borderTopColor,
        background: style.backgroundColor,
        color: style.color,
        height: box.height,
        valueStart: box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft),
        labelStart: words.getBoundingClientRect().left,
        focusable,
      }
    }
    return {
      readonly: read(document.querySelector('main .field-input[readonly]:not(:disabled)')!),
      disabled: read(document.querySelector('main .field-input:disabled')!),
      text: role('text'),
      muted: role('text-muted'),
      surfaceDisabled: role('surface-disabled'),
      border: role('border'),
    }
  })
}

test('a read-only field looks like text and keeps the focus; a disabled one is gray and skipped', async ({ page }) => {
  await page.goto('/komponenten/text-field')
  const fields = await readUnchangeable(page)
  const transparent = 'rgba(0, 0, 0, 0)'
  // Read-only: no frame, no surface, the value in the color of text, where the words of the label
  // start; reached with the tab key and by a click, so a target of 44 px (2.5.5).
  expect(fields.readonly.border, 'frame of a read-only field').toBe(transparent)
  expect(fields.readonly.background, 'surface of a read-only field').toBe(transparent)
  expect(fields.readonly.color, 'value of a read-only field').toBe(fields.text)
  expect(fields.readonly.focusable, 'a read-only field takes the focus').toBe(true)
  expect(fields.readonly.height, 'height of a read-only field').toBeGreaterThanOrEqual(44)
  expect(Math.abs(fields.readonly.valueStart - fields.readonly.labelStart), 'value below the words of the label').toBeLessThan(1)
  // Disabled: the gray surface, the frame of separators, muted text; never focused.
  expect(fields.disabled.background, 'surface of a disabled field').toBe(fields.surfaceDisabled)
  expect(fields.disabled.border, 'frame of a disabled field').toBe(fields.border)
  expect(fields.disabled.color, 'value of a disabled field').toBe(fields.muted)
  expect(fields.disabled.focusable, 'a disabled field takes no focus').toBe(false)
})

test('the checkbox of the example frees the field that waits for it, and takes it back', async ({ page }) => {
  await page.goto('/komponenten/text-field')
  const field = page.locator('#textfeld-gdb')
  const box = page.locator('main .form').filter({ has: field }).getByRole('checkbox')
  await expect(field).toBeDisabled()
  await expect(field).not.toHaveAttribute('aria-invalid')
  await box.check()
  // Available now, it reports what every field reports until a check.
  await expect(field).toBeEnabled()
  await expect(field).toHaveAttribute('aria-invalid', 'false')
  await field.fill('50')
  await box.uncheck()
  await expect(field).toBeDisabled()
  await expect(field).not.toHaveAttribute('aria-invalid')
})

test('after „Zurück“, the field of the example and the checkbox above it agree', async ({ page }) => {
  await page.goto('/komponenten/text-field')
  const field = page.locator('#textfeld-gdb')
  const box = page.locator('main .form').filter({ has: field }).getByRole('checkbox')
  await box.check()
  await expect(field).toBeEnabled()
  await page.goto('/lizenzen')
  await page.goBack()
  await untilScriptsHaveRun(page)
  // The browser may restore the check without an event that the page could hear, or the example starts
  // anew: a field that stays gray below a check would be wrong, and so would one that is free without it.
  expect(await field.isEnabled()).toBe(await box.isChecked())
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme, a disabled field takes the system color for what is disabled`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    await page.goto('/komponenten/text-field')
    const colors = await page.locator('main .field-input:disabled').first().evaluate((input) => {
      const probe = document.createElement('span')
      probe.style.forcedColorAdjust = 'none'
      probe.style.color = 'GrayText'
      document.body.append(probe)
      const grayText = getComputedStyle(probe).color
      probe.remove()
      const style = getComputedStyle(input)
      return { color: style.color, border: style.borderTopColor, grayText }
    })
    expect(colors.color).toBe(colors.grayText)
    expect(colors.border).toBe(colors.grayText)
    await context.close()
  })
}

test('a field for an email address is not invalid while people type it, in no browser', async ({ page }) => {
  await page.goto('/komponenten/text-field')
  const input = page.locator('#textfeld-email')
  for (const text of ['a', 'anna@', 'anna@digitale-barrierefreiheit.', 'anna@digitale-barrierefreiheit.org']) {
    await input.fill(text)
    const field = (await readFields(page)).find(({ id }) => id === 'textfeld-email')
    expect(field?.invalid, `after „${text}“`).toBe('false')
    // Firefox exposes `:invalid` as the invalid state whatever `aria-invalid` says.
    expect(await input.evaluate((element) => element.matches(':invalid')), `:invalid after „${text}“`).toBe(false)
  }
})

test('no field lets the browser check it', async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route)
    const checked = await page
      .locator('main :is(.field-input, .field-dropdown-control, .field-checkbox, .field-radio)')
      .evaluateAll((inputs) =>
        inputs
          .filter(
            (input) =>
              // `maxlength` belongs here too: it cuts off what people write or paste, without a word.
              ['required', 'pattern', 'minlength', 'maxlength'].some((name) => input.hasAttribute(name)) ||
              ['email', 'url', 'number'].includes((input as HTMLInputElement).type),
          )
          .map((input) => input.id),
      )
    expect(checked, `${route}: fields that the browser checks`).toEqual([])
  }
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme, an error message and its symbol take the color of text, the focus the highlight color`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    await page.goto('/komponenten/text-field')
    const system = (name: string) =>
      page.evaluate((color) => {
        const probe = document.createElement('div')
        probe.style.color = color
        document.body.append(probe)
        const value = getComputedStyle(probe).color
        probe.remove()
        return value
      }, name)
    const message = await page.locator('main .field-error').first().evaluate((element) => ({
      text: getComputedStyle(element).color,
      symbol: getComputedStyle(element, '::before').backgroundColor,
    }))
    expect(message.text).toBe(await system('CanvasText'))
    expect(message.symbol).toBe(await system('CanvasText'))
    const input = page.locator('#textfeld-email')
    await input.focus()
    expect(await input.evaluate((element) => getComputedStyle(element).outlineColor)).toBe(await system('Highlight'))
    await context.close()
  })
}

for (const route of FIELD_ROUTES) {
  test(`fields keep the size of body text, are 48 px high, and one with a size is as wide as its answer, on ${route}`, async ({
    page,
  }) => {
    await page.goto(route)
    const fields = await page.locator(FIELDS).evaluateAll((inputs) =>
      inputs.map((input) => {
        const style = getComputedStyle(input)
        // The digit 0 in the font of the input, which inherits the font of its field.
        const probe = document.createElement('span')
        probe.textContent = '0'
        input.parentElement!.append(probe)
        const zero = probe.getBoundingClientRect().width
        probe.remove()
        const box = input.getBoundingClientRect()
        return {
          id: input.id,
          readonly: (input as HTMLInputElement).readOnly && !(input as HTMLInputElement).disabled,
          narrow: input.matches('.demo-column-window *'),
          fontSize: parseFloat(style.fontSize),
          body: parseFloat(getComputedStyle(document.querySelector('main .field-hint')!).fontSize),
          height: box.height,
          width: box.width,
          // On a `<select>` the attribute `size` would open a list for good, so it takes `data-size`.
          size: input.getAttribute('size') ?? input.getAttribute('data-size'),
          // Between two paddings like that at the start: at its end a dropdown holds its symbol too, for
          // which its number counts three characters.
          content: box.width - 2 * (parseFloat(style.paddingInlineStart) + parseFloat(style.borderInlineStartWidth)),
          zero,
        }
      }),
    )
    expect(fields.length).toBeGreaterThan(3)
    for (const field of fields) {
      expect(field.fontSize, `font size of #${field.id}`).toBeGreaterThanOrEqual(16)
      expect(field.fontSize, `font size of #${field.id}`).toBe(field.body)
      // A read-only field looks like text: its height is tested with the other read-only checks.
      if (!field.readonly) expect(field.height, `height of #${field.id}`).toBeGreaterThanOrEqual(48)
      expect(field.width, `width of #${field.id}`).toBeGreaterThanOrEqual(44)
      // The picture of a narrow window stands in a column that is narrower than the answer.
      if (!field.size || field.narrow) continue
      // Room for the characters of the answer and one more for the caret, measured in digits.
      const characters = field.content / field.zero
      expect(characters, `characters in #${field.id}`).toBeGreaterThanOrEqual(Number(field.size))
      expect(characters, `characters in #${field.id}`).toBeLessThanOrEqual(Number(field.size) + 1.5)
    }
  })
}

test('inputs without a size end on one edge, with or without an error, from 320 to 1440 px', async ({ page }) => {
  await page.goto('/komponenten/text-field')
  for (let width = 320; width <= 1440; width += 40) {
    await page.setViewportSize({ width, height: 900 })
    const inputs = await page.locator('main .field-input:not([size])').evaluateAll((elements) =>
      elements.map((input) => ({
        id: input.id,
        invalid: input.getAttribute('aria-invalid') === 'true',
        end: input.getBoundingClientRect().right,
      })),
    )
    expect(inputs.some(({ invalid }) => invalid)).toBe(true)
    expect(inputs.some(({ invalid }) => !invalid)).toBe(true)
    const ends = inputs.map(({ end }) => end)
    expect(Math.max(...ends) - Math.min(...ends), `ends at ${width} px: ${JSON.stringify(inputs)}`).toBeLessThan(0.5)
  }
})

test('an input for a membership number keeps the figures of an identifier', async ({ page }) => {
  await page.goto('/komponenten/text-field')
  const features = await page.evaluate(() => {
    const field = document.querySelector('main .field')!
    const input = document.createElement('input')
    input.className = 'field-input identifier'
    field.append(input)
    const value = getComputedStyle(input).fontFeatureSettings
    input.remove()
    return value
  })
  expect(features).toContain('"tnum"')
  expect(features).toContain('"zero"')
})

/** Modes and text settings in which the bar of an error must hang in the margin. */
const BAR_SETTINGS = [
  { name: 'at 320 px', width: 320 },
  { name: 'at 320 px in dark mode', width: 320, colorScheme: 'dark' },
  { name: 'at 320 px in a contrast theme', width: 320, forcedColors: 'active' },
  { name: 'at 320 px with text spacing', width: 320, spacing: true },
  { name: 'at 640 px with 200 % text', width: 640, textSize: 32 },
  { name: 'at 1280 px', width: 1280 },
  { name: 'at 1280 px with 200 % text', width: 1280, textSize: 32 },
  { name: 'on paper', width: 718, print: true },
] as const

for (const setting of BAR_SETTINGS) {
  test(`the bar of a field with an error hangs in the margin ${setting.name}`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: setting.width, height: 900 },
      colorScheme: 'colorScheme' in setting ? setting.colorScheme : 'light',
      forcedColors: 'forcedColors' in setting ? setting.forcedColors : 'none',
    })
    const page = await context.newPage()
    if ('textSize' in setting) await setTextSize(page, setting.textSize)
    if ('print' in setting) await page.emulateMedia({ media: 'print' })
    for (const route of BAR_ROUTES) {
      await page.goto(route)
      if ('spacing' in setting) await page.addStyleTag({ content: TEXT_SPACING })
      // No example of a dropdown shows an error: the first one gets it here.
      if (route === '/komponenten/dropdown')
        await page.locator(FIELDS).first().evaluate((field) => field.setAttribute('aria-invalid', 'true'))
      const invalid =
        'main .field:has(> .field-input[aria-invalid="true"], > :is(.field-dropdown, .field-password, .field-code) > [aria-invalid="true"])'
      const bars = await page.locator(invalid).evaluateAll((fields) =>
        fields.map((field) => {
          const bar = getComputedStyle(field, '::before')
          const box = field.getBoundingClientRect()
          const parent = field.parentElement!
          const parentStyle = getComputedStyle(parent)
          const contentStart =
            parent.getBoundingClientRect().left + parseFloat(parentStyle.paddingInlineStart) + parseFloat(parentStyle.borderInlineStartWidth)
          const stage = field.closest('.example-stage')!
          // How far the focus indicator reaches out of an element: its halo, or in contrast themes
          // the outline beyond its gap (the room of `.table-scroll`).
          const probe = document.createElement('div')
          probe.style.inlineSize = 'max(var(--dbf-focus-halo), var(--dbf-focus-outline) + var(--dbf-focus-gap))'
          document.body.append(probe)
          const focus = probe.getBoundingClientRect().width
          probe.remove()
          const left = box.left + parseFloat(bar.left)
          const width = parseFloat(bar.borderInlineStartWidth)
          return {
            text: field.querySelector('.field-label')!.textContent?.trim(),
            width,
            color: bar.borderInlineStartColor,
            background: getComputedStyle(document.body).backgroundColor,
            left,
            frame: stage.getBoundingClientRect().left,
            gap: box.left - (left + width),
            focus,
            labelOffset: field.querySelector('.field-label')!.getBoundingClientRect().left - contentStart,
            high: parseFloat(bar.height) >= box.height - 0.5,
          }
        }),
      )
      expect(bars.length).toBeGreaterThan(0)
      for (const bar of bars) {
        const where = `bar of „${bar.text}“: ${JSON.stringify(bar)}`
        expect(bar.width, where).toBeGreaterThanOrEqual(4)
        expect(bar.color, where).not.toBe(bar.background)
        expect(bar.high, where).toBe(true)
        expect(bar.left, where).toBeGreaterThanOrEqual(0)
        // Further from the frame of its example than from its input, so that it reads as part of
        // the field and not as a second frame line.
        expect(bar.left - bar.frame, where).toBeGreaterThanOrEqual(bar.gap)
        expect(bar.gap, where).toBeGreaterThan(bar.focus)
        expect(Math.abs(bar.labelOffset), where).toBeLessThan(0.5)
      }
    }
    await context.close()
  })
}
