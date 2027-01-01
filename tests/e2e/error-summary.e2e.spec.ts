/**
 * Error Summaries (docs/komponenten/error-summary.md, D-081): each link names one error in the words of
 * the message at its field and leads to the input of that field, in a group to the first possibility
 * that is available; the links stand in the order of the fields; the title is a heading that begins with
 * „Fehler:“, larger than the words around it; and the whole ends on one edge with the fields below it. It
 * takes the focus when it appears, by `autofocus` on a page that the server returns, also without
 * JavaScript and when people send the form again after one of its links, or by the script of the page,
 * which brings it into view from wherever people have sent the form; the Tab key skips it. A link moves the
 * focus into the field, visible also after a click with the mouse, and the page shows the whole field from
 * its label or its question on, at 1280 and 320 px and at 200 % text, also where no script runs: in the
 * form that people can send and in the two examples of plain HTML, whose links lead there with the same
 * function of the library (theme/field-links.ts); where a
 * window is too low for the question and the input, the input is in view, and of a text area that is higher
 * than the window its beginning. A possibility that has become unavailable passes the focus on to the first
 * one that is available. The two scripts that the page shows do what it says, and its sample carries
 * `role="alert"` on the element inside the one that takes the focus.
 *
 * The page holds a form that people can send, built from the library of Vue components (D-083): it shows
 * nothing wrong before they send it, then the summary, and after the next sending only what is still
 * wrong, until a notice says that everything is right. Nothing leaves the page, not even before its
 * scripts have arrived. That notice comes into view in the window of a phone too, at 200 % text and in
 * whatever order people have answered; it ends on one edge with the fields, and the empty region that waits
 * for it takes no room and moves nothing as it fills. On paper and without JavaScript the form is left out, together with the sentences
 * that lead to it. The router of the manual stays out of the forms alone: a link in a caption is followed
 * like any other, so that „Zurück“ leads back to its place.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles, samples, withoutManualScripts } from './samples'
import { checkSentNotice } from './sent-notice'

const SUMMARY = '/komponenten/error-summary'

/** The summary of the first example, whose fields stand below it: plain HTML, as a server sends it. */
const FIRST = 'main div.form > .error-summary'

/** The summary in the picture of its parts, whose links lead to the fields of the first example too. */
const PARTS = 'main .example-stage:not([inert]) > .error-summary'

/** The form of the page that people can send, and its summary once they have. */
const FORM = 'main form.form'
const SENT = `${FORM} > .error-summary`
/** The region of that form for the good news. */
const REGION = '> :is([aria-live], [role="status"])'

/**
 * Sends the form of the page, whose components have started.
 *
 * @param page - The page of the component.
 */
async function send(page: Page): Promise<void> {
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  await page.locator(FORM).getByRole('button', { name: 'Anmeldung absenden' }).click()
}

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
 * Follows every link of an Error Summary and checks where the focus and the page end up.
 *
 * @param page - The page of the component.
 * @param summary - Selector of the summary.
 * @param follow - Follows a link, given its place in the list.
 * @param where - What the messages say about the setting.
 * @param startsAtTop - Whether the field starts at the top of the window, as a script leads it there;
 *   without one, its label only has to be in view.
 */
async function checkLinks(
  page: Page,
  summary: string,
  follow: (index: number) => Promise<void>,
  where: string,
  startsAtTop = true,
): Promise<void> {
  const links = page.locator(`${summary} .link-list a`)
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
    await send(page)
    for (const summary of [FIRST, PARTS, SENT]) {
      const links = page.locator(`${summary} .link-list a`)
      await checkLinks(page, summary, (index) => links.nth(index).click(), `mouse, ${summary}`)
      await checkLinks(
        page,
        summary,
        async (index) => {
          await links.nth(index).focus()
          await page.keyboard.press('Enter')
        },
        `keyboard, ${summary}`,
      )
    }
    expect(await page.evaluate(() => location.hash), 'the address stays').toBe('')
  })
}

test('people can send the form of the page: it names what is wrong, then only what is still wrong, until everything is right', async ({
  page,
}) => {
  const said: string[] = []
  page.on('console', (message) => said.push(message.text()))
  page.on('pageerror', (error) => said.push(error.message))
  await page.setViewportSize({ width: 1280, height: 700 })
  await page.goto(SUMMARY)
  const title = await page.title()
  const form = page.locator(FORM)
  const summary = page.locator(SENT)
  const links = summary.getByRole('link')
  const region = form.locator(REGION)
  const email = form.getByLabel('E-Mail-Adresse')
  const wrongEmail = 'Gib deine E-Mail-Adresse mit @ ein, etwa name@example.org.'
  const missingAnswer = 'Wähle aus, ob du schon Mitglied bist.'

  // Nothing is wrong before people send it, and the region for the good news waits empty.
  await expect(summary).toHaveCount(0)
  await expect(form.locator('.field-error')).toHaveCount(0)
  await expect(region).toBeEmpty()
  await send(page)
  await expect(summary).toBeFocused()
  await expect(summary).toBeInViewport({ ratio: 1 })
  await expect(summary.getByRole('alert')).toContainText('Deine Anmeldung wurde nicht gesendet.')
  await expect(links).toHaveText([wrongEmail, missingAnswer])
  await expect(form.locator('.field-error')).toHaveText([
    `Fehler: ${wrongEmail}`,
    `Fehler: ${missingAnswer}`,
  ])
  await expect(email).toHaveAttribute('aria-invalid', 'true')

  // Correcting takes no error away: only sending does, and the summary takes the focus once more.
  await email.fill('anna@example.org')
  await expect(links).toHaveCount(2)
  await email.press('Enter')
  await expect(links).toHaveText([missingAnswer])
  await expect(summary).toBeFocused()
  await expect(email).toHaveAttribute('aria-invalid', 'false')
  await links.click()
  await page.keyboard.press('Space')
  await expect(form.getByRole('radio', { name: 'Ja' })).toBeChecked()
  await send(page)
  await expect(summary).toHaveCount(0)
  await expect(form.locator('.field-error')).toHaveCount(0)
  await expect(region).toContainText('Deine Anmeldung wäre jetzt gesendet.')
  await expect(region).toBeInViewport({ ratio: 1 })
  await expect(form.getByRole('button', { name: 'Anmeldung absenden' })).toBeFocused()

  // With nothing in the fields, every one has its message, and the good news is gone.
  await form.getByLabel('Vor- und Nachname').fill('')
  await email.fill(' ')
  await send(page)
  await expect(links).toHaveText([
    'Gib deinen Vor- und Nachnamen ein.',
    'Gib deine E-Mail-Adresse ein.',
  ])
  await expect(region).toBeEmpty()
  // Nothing has left the page, and its title and address stay, as the caption says.
  expect(await page.title()).toBe(title)
  expect(await page.evaluate(() => location.hash)).toBe('')
  expect(said, 'messages of the browser').toEqual([])
})

test('the form of the page sends nothing, also when people press its button before the scripts have arrived', async ({
  page,
}) => {
  const visited: string[] = []
  page.on('request', (request) => {
    if (request.isNavigationRequest()) visited.push(request.url())
  })
  let arrive = () => {}
  const scripts = new Promise<void>((resolve) => (arrive = resolve))
  await page.route(/\/assets\/.*\.js$/, async (route) => {
    await scripts
    await route.continue()
  })
  await page.goto(SUMMARY, { waitUntil: 'commit' })
  const form = page.locator(FORM)
  const name = form.getByLabel('Vor- und Nachname')
  await name.fill('Anna Muster')
  await form.getByRole('radio', { name: 'Ja' }).check()
  await form.getByRole('button', { name: 'Anmeldung absenden' }).click()
  arrive()
  await send(page)
  await expect(page.locator(SENT)).toBeFocused()
  await expect(name, 'what somebody has typed by then').toHaveValue('Anna Muster')
  expect(visited, 'pages that the browser has asked for').toHaveLength(1)
})

for (const { width, height, textSize } of [
  { width: 320, height: 568, textSize: 16 },
  { width: 390, height: 664, textSize: 16 },
  { width: 1280, height: 800, textSize: 16 },
  { width: 1280, height: 400, textSize: 16 },
  { width: 390, height: 664, textSize: 32 },
  { width: 1280, height: 800, textSize: 32 },
]) {
  test(`the notice that everything is right comes into view, at ${width} × ${height} px with ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height })
    await setTextSize(page, textSize)
    await checkSentNotice(page)
  })
}

test('a notice about a whole form ends on one edge with its fields, and the empty region that waits for it takes no room', async ({
  page,
}) => {
  // The library gives the region a role until it follows the page of the Notice, and many websites do so, too.
  for (const { width, textSize, region } of [
    { width: 1280, textSize: 16, region: 'aria-live="polite"' },
    { width: 1280, textSize: 16, region: 'aria-live="assertive"' },
    { width: 1280, textSize: 16, region: 'role="alert"' },
    { width: 320, textSize: 16, region: 'aria-live="polite"' },
    { width: 1280, textSize: 32, region: 'role="status"' },
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    await page.goto(SUMMARY)
    const form = page.locator(FORM)
    await form.locator(REGION).evaluate((element, attribute) => {
      for (const name of ['role', 'aria-live']) element.removeAttribute(name)
      const [name, value] = attribute.replaceAll('"', '').split('=')
      element.setAttribute(name, value)
    }, region)
    const measure = () =>
      form.evaluate((element) => {
        const box = (selector: string) => element.querySelector(selector)?.getBoundingClientRect()
        return {
          root: parseFloat(getComputedStyle(document.documentElement).fontSize),
          end: element.getBoundingClientRect().bottom,
          button: box('.actions')!.bottom,
          field: box('.field-input')!.right,
          notice: box('.notice')?.right,
          top: box('.notice')?.top,
        }
      })
    const before = await measure()
    const where = `${region}, at ${width} px, text ${textSize} px: `
    expect(Math.abs(before.end - before.button), where + JSON.stringify(before)).toBeLessThan(0.5)
    await form.getByLabel('E-Mail-Adresse').fill('anna@example.org')
    await form.getByRole('radio', { name: 'Ja' }).check()
    await send(page)
    await expect(form.locator(`> [${region}] > .notice`)).toBeVisible()
    const after = await measure()
    const seen = where + JSON.stringify(after)
    expect(Math.abs(after.notice! - after.field), seen).toBeLessThan(0.5)
    expect(after.top! - after.button, `as far below the button as two fields, ${seen}`).toBeCloseTo(
      2 * after.root,
      0,
    )
  }
})

test('the page stays in place while the summary goes and the region for the last notice fills', async ({
  page,
}) => {
  // Without a script that scrolls: Chromium keeps the place itself, but not when the region leaves the flow.
  await page.setViewportSize({ width: 390, height: 664 })
  await openWithStyles(
    page,
    `<p style="block-size: 40rem">Vor dem Formular</p>
    <div class="form">
      <div class="notice notice-error error-summary"><h2 class="notice-title">Nicht gesendet</h2></div>
      <div class="field"><label class="field-label" for="name">Name</label><input class="field-input" id="name"></div>
      <div class="actions"><button class="button button-primary" type="button">Absenden</button></div>
      <div aria-live="polite"></div>
    </div>
    <p style="block-size: 40rem">Nach dem Formular</p>`,
  )
  const button = page.getByRole('button')
  await page.locator('.field').evaluate((field) => field.scrollIntoView())
  const { y: before } = (await button.boundingBox())!
  await page.evaluate(async () => {
    document.querySelector('.error-summary')!.remove()
    document.querySelector('[aria-live]')!.innerHTML =
      '<div class="notice notice-success"><p class="notice-title">Gesendet</p></div>'
    // The browser corrects the place as it draws the next frame.
    for (let frame = 0; frame < 2; frame++) await new Promise(requestAnimationFrame)
  })
  await expect(page.locator('.notice-success')).toBeVisible()
  expect((await button.boundingBox())!.y).toBeCloseTo(before, 0)
})

test('on paper and without JavaScript, the form that people can send is left out, with the sentences that lead to it', async ({
  browser,
}) => {
  for (const { javaScriptEnabled, media } of [
    { javaScriptEnabled: true, media: 'screen' },
    { javaScriptEnabled: true, media: 'print' },
    { javaScriptEnabled: false, media: 'screen' },
  ] as const) {
    const context = await browser.newContext({ javaScriptEnabled })
    const page = await context.newPage()
    await page.goto(SUMMARY)
    await page.emulateMedia({ media })
    const works = javaScriptEnabled && media === 'screen'
    const where = `${media}, ${javaScriptEnabled ? 'with' : 'without'} JavaScript`
    const parts = page.locator('main .example-with-script')
    await expect(parts, where).toHaveCount(3)
    for (const part of await parts.all()) await expect(part, where).toBeVisible({ visible: works })
    await expect(page.locator(FIRST), where).toBeVisible()
    await context.close()
  }
})

test('the scripts that the page shows move the focus to the summary and lead its links to the fields', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await withoutManualScripts(page)
  await page.goto(SUMMARY)
  const [, focus, lead] = samples('komponenten/error-summary', 'js')
  // Whoever sends a form stands at its end, far below the summary that appears at its beginning.
  const summary = page.locator('main .error-summary').first()
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await expect(summary).not.toBeInViewport()
  await page.addScriptTag({ content: focus })
  // The script alone does nothing, because on a page from a server the browser has moved the focus already.
  await expect(summary).not.toBeFocused()
  await expect(summary).not.toBeInViewport()
  await summary.evaluate((element) => {
    ;(window as any).showErrorSummary(element)
  })
  await expect(summary).toBeFocused()
  await expect(summary).toBeInViewport({ ratio: 1 })
  expect(
    await summary.evaluate((element) => element.getBoundingClientRect().top),
    'room for the focus ring',
  ).toBeGreaterThanOrEqual(8)
  await page.addScriptTag({ content: lead })
  await checkLinks(
    page,
    FIRST,
    (index) => page.locator(`${FIRST} .link-list a`).nth(index).click(),
    'with the script of the page',
  )
  // A click elsewhere, or on a link outside the summary, is none of its business.
  await page.locator('h1').click()
  expect(errors, 'errors of the scripts').toEqual([])
})

/**
 * Opens the page of the component with the script that it shows for the links, and with no other.
 *
 * @param page - The page.
 */
async function openWithScript(page: Page): Promise<void> {
  await withoutManualScripts(page)
  await page.goto(SUMMARY)
  await page.addScriptTag({ content: samples('komponenten/error-summary', 'js')[2] })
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
  await page.locator(FIRST).evaluate(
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
  return page.locator(`${FIRST} .link-list a`).last()
}

test('with the script that the page shows, a link leads to the beginning of a text area that is higher than the window', async ({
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
    await openWithScript(page)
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

test('with the script that the page shows, a link leads past a possibility that has become unavailable, and to a field with an umlaut in its id', async ({
  page,
}) => {
  await openWithScript(page)
  const link = page.locator(`${FIRST} .link-list a`).last()
  const target = page.locator(`#${(await link.getAttribute('href'))!.slice(1)}`)
  const group = page.locator('main div.form .field-group').filter({ has: target }).first()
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
  // Without the script the browser finds the field too, but writes the address.
  await expect(page.locator('[for="straße"]')).toBeInViewport()
  expect(await page.evaluate(() => location.hash), 'the script has led there').toBe('')
})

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
    expect(await page.evaluate(() => location.hash)).toBe('#email')
    await page.locator('#email').press('Enter')
    await page.waitForURL('**/anmeldung', { timeout: 5000 })
    await expect(summary, 'the second time').toBeFocused()
    await expect(summary).toBeInViewport({ ratio: 1 })
    await context.close()
  })
}

test('without JavaScript, the browser alone leads a link of the first example to the input, with its label in view', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 800 },
  })
  const page = await context.newPage()
  await page.goto(SUMMARY)
  const links = page.locator(`${FIRST} .link-list a`)
  // With the keyboard, because browsers show no focus on a radio button after a click.
  await checkLinks(
    page,
    FIRST,
    async (index) => {
      await links.nth(index).focus()
      await page.keyboard.press('Enter')
    },
    'without JavaScript',
    false,
  )
  await context.close()
})

test('after „Zurück“ from the link in the caption of a form, the page is where it was', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 700 })
  await page.goto(SUMMARY)
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  const link = page.locator('main .example-caption').getByRole('link', { name: 'Verhalten' })
  await link.scrollIntoViewIfNeeded()
  const place = () => page.evaluate(() => Math.round(scrollY))
  const before = await place()
  expect(before, 'the caption stands below the first window').toBeGreaterThan(200)
  await link.click()
  await expect.poll(place).toBeGreaterThan(before + 200)
  await page.goBack()
  await expect.poll(place).toBe(before)
  // The browser puts the page back; the router of the manual would move it to the top only after that.
  await page.waitForTimeout(500)
  expect(await place()).toBe(before)
})
