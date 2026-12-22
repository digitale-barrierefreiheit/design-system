/**
 * Error Summaries (docs/komponenten/error-summary.md, D-081): each link names one error in the words of
 * the message at its field and leads to the input of that field, in a group to the first possibility
 * that is available; the links stand in the order of the fields; the title is a heading that begins with
 * „Fehler:“, larger than the words around it; and the whole ends on one edge with the fields below it. It
 * takes the focus when it appears, by `autofocus` on a page that the server returns, also without
 * JavaScript and when people send the form again after one of its links, or by the script of the page,
 * which brings it into view from wherever people have sent the form; the Tab key skips it. A link moves the
 * focus into the field, visible also after a click with the mouse, and the page shows the whole field from
 * its label or its question on, at 1280 and 320 px and at 200 % text, also where no script runs; where a
 * window is too low for the question and the input, the input is in view, and of a text area that is higher
 * than the window its beginning. A possibility that has become unavailable passes the focus on to the first
 * one that is available. The two scripts that the page shows do what it says, and its sample carries
 * `role="alert"` on the element inside the one that takes the focus.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles, samples, withoutManualScripts } from './samples'

const SUMMARY = '/komponenten/error-summary'

/** The summary of the first example, whose fields stand below it. */
const LIVE = 'main .form > .error-summary'

/**
 * Reads the links of all Error Summaries below an element and the fields that they lead to.
 *
 * @param page - The page.
 * @param root - Selector of the element that holds summaries and fields.
 */
function readLinks(page: Page, root: string) {
  return page.locator(`${root} .error-summary`).evaluateAll((summaries) =>
    summaries.map((summary) => {
      // The build joins words such as „E-Mail“ in running text with a character that nobody sees; names of
      // links stay free of it.
      const text = (element: Element | null | undefined) =>
        (element?.textContent ?? '')
          .replace(/\u2060/g, '')
          .replace(/\s+/g, ' ')
          .trim()
      const links = [...summary.querySelectorAll<HTMLAnchorElement>('.link-list a')]
      const targets = links.map((link) =>
        document.getElementById(link.getAttribute('href')!.slice(1)),
      )
      return {
        links: links.map((link, index) => {
          const target = targets[index]
          const group = target?.closest('.field-group')
          const field = group ?? target?.closest('.field')
          return {
            words: text(link),
            kind: target?.localName ?? 'nothing',
            message: text(field?.querySelector('.field-error')).replace(/^Fehler: /, ''),
            // In a group the first possibility that is available.
            first: !group || group.querySelector('input:not(:disabled)') === target,
          }
        }),
        // Every target follows the one before it in the document.
        ordered: targets.every(
          (target, index) =>
            index === 0 ||
            Boolean(
              target &&
              targets[index - 1]!.compareDocumentPosition(target) &
                Node.DOCUMENT_POSITION_FOLLOWING,
            ),
        ),
      }
    }),
  )
}

test('every link of an Error Summary names the error of the field that it leads to, in the order of the fields', async ({
  page,
}) => {
  let checked = 0
  for (const route of ROUTES) {
    await page.goto(route)
    if ((await page.locator('main .error-summary').count()) === 0) continue
    for (const summary of await readLinks(page, 'main')) {
      expect(summary.links.length, route).toBeGreaterThan(0)
      expect(summary.ordered, `${route}: links in the order of the fields`).toBe(true)
      for (const link of summary.links) {
        const where = `${route}: ${JSON.stringify(link)}`
        expect(['input', 'select', 'textarea'], where).toContain(link.kind)
        expect(link.message, where).toBe(link.words)
        expect(link.first, where).toBe(true)
        checked += 1
      }
    }
    // The title says what it is, in the list of headings too.
    for (const heading of await accessibleElements(
      page,
      'main .example-stage:not([inert]) .error-summary .notice-title',
    )) {
      expect(heading.role, route).toBe('heading')
      // Chrome names it as it is shown, in capitals, with a space before the hidden colon.
      expect(heading.name, route).toMatch(/^Fehler ?: \S/i)
    }
    // A script can move the focus to it; the Tab key passes it.
    for (const tabindex of await page
      .locator('main .example-stage:not([inert]) .error-summary')
      .evaluateAll((all) => all.map((element) => element.getAttribute('tabindex'))))
      expect(tabindex, route).toBe('-1')
  }
  expect(checked).toBeGreaterThan(3)
})

test('an Error Summary ends on one edge with the fields below it, and its title is larger than its links', async ({
  page,
}) => {
  for (const { width, textSize } of [
    { width: 1280, textSize: 16 },
    { width: 320, textSize: 16 },
    { width: 1280, textSize: 32 },
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    await page.goto(SUMMARY)
    const seen = await page.locator('main').evaluate((main) => {
      const size = (selector: string) =>
        parseFloat(getComputedStyle(main.querySelector(selector)!).fontSize)
      return {
        // The pictures too, which stand outside a form.
        summaries: [...main.querySelectorAll('.error-summary')].map((element) =>
          Math.round(element.getBoundingClientRect().width),
        ),
        field: Math.round(main.querySelector('.form .field-input')!.getBoundingClientRect().width),
        title: size('.error-summary .notice-title'),
        link: size('.error-summary .link-list a'),
        root: parseFloat(getComputedStyle(document.documentElement).fontSize),
      }
    })
    const where = `at ${width} px, text ${textSize} px: ${JSON.stringify(seen)}`
    expect(seen.summaries[0], where).toBe(seen.field)
    if (width === 1280 && textSize === 16)
      for (const summary of seen.summaries) expect(summary, where).toBe(seen.field)
    expect(seen.title / seen.root, where).toBeCloseTo(1.375, 2)
    expect(seen.title, where).toBeGreaterThan(seen.link)
  }
})

test('the sample of the page keeps `role="alert"` apart from the element with the focus, and its link leads to its field', async ({
  page,
}) => {
  await page.setContent(samples('komponenten/error-summary', 'html')[0])
  await expect(page).toHaveTitle(/^Fehler: /)
  const [summary] = await readLinks(page, 'body')
  expect(summary.links).toEqual([
    {
      words: summary.links[0].message,
      kind: 'input',
      message: summary.links[0].words,
      first: true,
    },
  ])
  expect(
    await page.locator('.error-summary').evaluate((element) => ({
      tabindex: element.getAttribute('tabindex'),
      role: element.getAttribute('role'),
      inside: [...element.children].map((child) => child.getAttribute('role')),
      holds:
        Boolean(element.querySelector(':scope > [role="alert"] > .notice-title')) &&
        Boolean(element.querySelector(':scope > [role="alert"] > .link-list')),
    })),
  ).toEqual({ tabindex: '-1', role: null, inside: ['alert'], holds: true })
})

/**
 * Follows every link of the first Error Summary and checks where the focus and the page end up.
 *
 * @param page - The page of the component.
 * @param follow - Follows a link, given its place in the list.
 * @param where - What the messages say about the setting.
 * @param startsAtTop - Whether the field starts at the top of the window, as a script leads it there;
 *   without one, its label only has to be in view.
 */
async function checkLinks(
  page: Page,
  follow: (index: number) => Promise<void>,
  where: string,
  startsAtTop = true,
): Promise<void> {
  const links = page.locator(`${LIVE} .link-list a`)
  const count = await links.count()
  expect(count).toBeGreaterThan(1)
  for (let index = 0; index < count; index++) {
    const id = (await links.nth(index).getAttribute('href'))!.slice(1)
    await follow(index)
    const end = await page.locator(`#${id}`).evaluate((input) => {
      const field = input.closest('.field-group, .field')!
      const label = field.querySelector('.field-legend, .field-label')!.getBoundingClientRect()
      return {
        focus: document.activeElement === input,
        visible: input.matches(':focus-visible'),
        fieldTop: field.getBoundingClientRect().top,
        labelTop: label.top,
        inputTop: input.getBoundingClientRect().top,
        inputBottom: input.getBoundingClientRect().bottom,
        window: window.innerHeight,
      }
    })
    const text = `#${id} ${where}: ${JSON.stringify(end)}`
    expect(end.focus, `focus, ${text}`).toBe(true)
    expect(end.visible, `focus ring, ${text}`).toBe(true)
    expect(end.inputBottom, `input in the window, ${text}`).toBeLessThanOrEqual(end.window)
    expect(end.inputTop, `input in the window, ${text}`).toBeGreaterThanOrEqual(0)
    // Both fit into the window, unless the question and its message alone fill it.
    if (end.inputBottom - end.labelTop > end.window - 16) continue
    expect(end.labelTop, `label in the window, ${text}`).toBeGreaterThanOrEqual(0)
    if (startsAtTop) expect(end.fieldTop, `field at the top, ${text}`).toBeLessThan(40)
  }
}

for (const { width, textSize } of [
  { width: 1280, textSize: 16 },
  { width: 320, textSize: 16 },
  { width: 320, textSize: 32 },
]) {
  test(`a link leads to its whole field and shows the focus, at ${width} px with ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 })
    await setTextSize(page, textSize)
    await page.goto(SUMMARY)
    const links = page.locator(`${LIVE} .link-list a`)
    await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
    await checkLinks(page, (index) => links.nth(index).click(), 'with the mouse')
    await checkLinks(
      page,
      async (index) => {
        await links.nth(index).focus()
        await page.keyboard.press('Enter')
      },
      'with the keyboard',
    )
    expect(new URL(page.url()).hash, 'the address stays').toBe('')
  })
}

test('the scripts that the page shows move the focus to the summary and lead its links to the fields', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await withoutManualScripts(page)
  await page.goto(SUMMARY)
  const [focus, lead] = samples('komponenten/error-summary', 'js')
  // Whoever sends a form stands at its end, far below the summary that appears at its beginning.
  const summary = page.locator('main .error-summary').first()
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await expect(summary).not.toBeInViewport()
  await page.addScriptTag({ content: focus })
  await expect(summary).toBeFocused()
  await expect(summary).toBeInViewport({ ratio: 1 })
  expect(
    await summary.evaluate((element) => element.getBoundingClientRect().top),
    'room for the focus ring',
  ).toBeGreaterThanOrEqual(8)
  await page.addScriptTag({ content: lead })
  await checkLinks(
    page,
    (index) => page.locator(`${LIVE} .link-list a`).nth(index).click(),
    'with the script of the page',
  )
  // A click elsewhere, or on a link outside the summary, is none of its business.
  await page.locator('h1').click()
  expect(errors, 'errors of the scripts').toEqual([])
})

/**
 * Opens the page of the component with one of the two scripts that lead a link to its field.
 *
 * @param page - The page.
 * @param script - The script of the manual, or the one that the page prints, alone.
 */
async function openWithScript(
  page: Page,
  script: 'of the manual' | 'that the page prints',
): Promise<void> {
  if (script === 'that the page prints') await withoutManualScripts(page)
  await page.goto(SUMMARY)
  if (script === 'that the page prints')
    await page.addScriptTag({ content: samples('komponenten/error-summary', 'js')[1] })
  else await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
}

/**
 * Adds an error to the first example: a link at the end of its summary, and its field at the end of the form.
 *
 * @param page - The page of the component.
 * @param id - `id` of the input that the link leads to.
 * @param field - HTML of the field.
 * @returns The link.
 */
async function addError(page: Page, id: string, field: string): Promise<Locator> {
  await page.locator(LIVE).evaluate(
    (summary, error) => {
      const item = document.createElement('li')
      const link = item.appendChild(document.createElement('a'))
      link.href = `#${error.id}`
      link.textContent = 'Noch ein Fehler'
      summary.querySelector('.link-list')!.append(item)
      summary.parentElement!.insertAdjacentHTML('beforeend', error.field)
    },
    { id, field },
  )
  return page.locator(`${LIVE} .link-list a`).last()
}

for (const script of ['of the manual', 'that the page prints'] as const) {
  test(`a link leads to the beginning of a text area that is higher than the window, with the script ${script}`, async ({
    page,
  }) => {
    for (const { width, height, textSize } of [
      { width: 1280, height: 720, textSize: 16 },
      { width: 1280, height: 400, textSize: 16 },
      { width: 320, height: 568, textSize: 16 },
      { width: 320, height: 568, textSize: 32 },
    ]) {
      await page.setViewportSize({ width, height })
      await setTextSize(page, textSize)
      await openWithScript(page, script)
      const lines = Array.from({ length: 60 }, (_, line) => `Zeile ${line + 1}`).join('\n')
      const link = await addError(
        page,
        'nachricht',
        `<div class="field"><label class="field-label" for="nachricht">Deine Nachricht</label>
          <p class="field-error">Fehler: Kürze deine Nachricht auf höchstens 500 Zeichen.</p>
          <textarea class="field-input" id="nachricht">${lines}</textarea></div>`,
      )
      await link.click()
      const seen = await page.locator('#nachricht').evaluate((area) => {
        const { top, height: high } = area.getBoundingClientRect()
        const label = area
          .closest('.field')!
          .querySelector('.field-label')!
          .getBoundingClientRect().top
        return {
          focus: document.activeElement === area && area.matches(':focus-visible'),
          height: high,
          top,
          label,
          window: innerHeight,
        }
      })
      const where = `at ${width} × ${height} px, text ${textSize} px: ${JSON.stringify(seen)}`
      expect(seen.focus, `focus, ${where}`).toBe(true)
      expect(seen.height, `higher than the window, ${where}`).toBeGreaterThan(seen.window)
      expect(seen.top, `its beginning in the window, ${where}`).toBeGreaterThanOrEqual(0)
      expect(seen.top, `half of the window for the text, ${where}`).toBeLessThanOrEqual(
        seen.window / 2 + 1,
      )
      // The question stays in view wherever it leaves that half to the text.
      if (seen.top - seen.label < seen.window / 2 - 40)
        expect(seen.label, `its label in the window, ${where}`).toBeGreaterThanOrEqual(0)
    }
  })

  test(`a link leads past a possibility that has become unavailable, and to a field with an umlaut in its id, with the script ${script}`, async ({
    page,
  }) => {
    await openWithScript(page, script)
    const link = page.locator(`${LIVE} .link-list a`).last()
    const target = page.locator(`#${(await link.getAttribute('href'))!.slice(1)}`)
    const group = page.locator('main .form .field-group').filter({ has: target }).first()
    const possibilities = group.locator('input')
    expect(await possibilities.count()).toBeGreaterThan(1)
    await link.click()
    await expect(target).toBeFocused()
    // In a `<fieldset disabled>` too, where the property `disabled` of the input itself stays false.
    for (const how of ['by itself', 'by its fieldset']) {
      await target.evaluate((input: HTMLInputElement, inFieldset) => {
        input.blur()
        input.disabled = !inFieldset
        if (!inFieldset) return
        const fieldset = document.createElement('fieldset')
        fieldset.disabled = true
        const choice = input.closest('.field-choice')!
        choice.replaceWith(fieldset)
        fieldset.append(choice)
      }, how === 'by its fieldset')
      await link.click()
      await expect(possibilities.nth(1), `unavailable ${how}`).toBeFocused()
    }
    const street = await addError(
      page,
      'straße',
      `<div class="field"><label class="field-label" for="straße">Straße</label>
        <p class="field-error">Fehler: Gib deine Straße ein.</p><input class="field-input" id="straße"></div>`,
    )
    await street.click()
    await expect(page.locator('[id="straße"]')).toBeFocused()
    // Without the script the browser finds the field too, but scrolls its label out of sight and writes the
    // address.
    await expect(page.locator('[for="straße"]')).toBeInViewport()
    expect(new URL(page.url()).hash, 'the script has led there').toBe('')
  })
}

/** The settings in which people come back to a form with errors: with and without JavaScript. */
for (const javaScriptEnabled of [true, false]) {
  test(`on a page that the server returns, \`autofocus\` moves the focus to the summary, ${javaScriptEnabled ? 'with' : 'without'} JavaScript`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled,
      viewport: { width: 1280, height: 600 },
    })
    const page = await context.newPage()
    // The form of the sample below content that is higher than the window.
    const [sample] = samples('komponenten/error-summary', 'html')
    await openWithStyles(page, `<p style="block-size: 1500px">Anmeldung</p>${sample}`)
    const summary = page.locator('.error-summary')
    await expect(summary).toBeFocused()
    await expect(summary).toBeInViewport({ ratio: 1 })
    expect(
      await summary.evaluate((element) => getComputedStyle(element).outlineStyle),
      'the focus ring',
    ).toBe('solid')

    // People follow a link of the summary and send the form again: the address now carries the field after
    // its `#`, and a form without `action` would keep it. Then browsers go there and ignore `autofocus`.
    await page.route('**/anmeldung', (route) =>
      route.fulfill({
        contentType: 'text/html; charset=utf-8',
        body: `<!doctype html><html lang="de"><body><p style="block-size: 1500px">Anmeldung</p>${sample}</body></html>`,
      }),
    )
    await summary.getByRole('link').click()
    expect(new URL(page.url()).hash).toBe('#email')
    await page.locator('#email').press('Enter')
    await page.waitForURL('**/anmeldung', { timeout: 5000 })
    await expect(summary, 'the second time').toBeFocused()
    await expect(summary).toBeInViewport({ ratio: 1 })
    await context.close()
  })
}

test('without JavaScript a link leads to the input, with its label in view', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 800 },
  })
  const page = await context.newPage()
  await page.goto(SUMMARY)
  const links = page.locator(`${LIVE} .link-list a`)
  // With the keyboard, because browsers show no focus on a radio button after a click.
  await checkLinks(
    page,
    async (index) => {
      await links.nth(index).focus()
      await page.keyboard.press('Enter')
    },
    'without JavaScript',
    false,
  )
  await context.close()
})
