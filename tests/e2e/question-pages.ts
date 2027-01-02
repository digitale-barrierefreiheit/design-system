/**
 * Forms in steps (docs/layouts/formular-in-schritten.md), looked at on three forms of the sample pages: two that ask one
 * question per page, in an invented app and on a website, and one in another app that asks its questions in groups. They
 * consist of the HTML and the scripts that the manual prints.
 *
 * For the tests in every engine.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { laidOut, openSample, PHONE, WIDE } from './frame'

/** A question of a form. */
interface Question {
  /** Address of its page; that of the page where somebody changes the answer ends with `/aendern`. */
  path: string
  /** Its words. */
  question: string
  /** Name of its answer among all answers. */
  answer: string
  /** Fills it in and leads on, by the button or by the Enter key. */
  fillIn: (page: Page) => Promise<void>
}

/** A form of the sample pages. */
interface SampleForm {
  /** Address of its first page, its title, and the words of the link that leads to the first question. */
  start: string
  title: string
  begin: string
  questions: Question[]
  /** The page that shows all answers, and the words of its button. */
  check: string
  send: string
  /** The last page and its title. */
  sent: string
  sentTitle: string
}

const field = (page: Page, name: string) => page.getByRole('textbox', { name, exact: true })
const goOn = (page: Page) => page.getByRole('button', { name: 'Weiter', exact: true }).click()

/** Address of the form in the app, and its question that comes back with an error. */
export const FORM = '/leihregal/ausweis-beantragen'
export const WITH_ERROR = `${FORM}/adresse-mit-fehler`

/** The form in the app. */
export const APPLICATION: SampleForm = {
  start: FORM,
  title: 'Ausweis beantragen',
  begin: 'Antrag beginnen',
  questions: [
    {
      path: `${FORM}/name`,
      question: 'Wie heißt du?',
      answer: 'Name',
      fillIn: async (page) => {
        await field(page, 'Wie heißt du?').fill('Kim Beispiel')
        await page.keyboard.press('Enter')
      },
    },
    {
      path: `${FORM}/abholort`,
      question: 'Wo möchtest du Geräte abholen?',
      answer: 'Abholort',
      fillIn: async (page) => {
        await page.getByRole('radio', { name: 'Am Bücherbus', exact: true }).check()
        await page.keyboard.press('Enter')
      },
    },
    {
      path: `${FORM}/adresse`,
      question: 'Wohin schicken wir den Ausweis?',
      answer: 'Adresse',
      fillIn: async (page) => {
        await field(page, 'Postleitzahl').fill('12345')
        await goOn(page)
      },
    },
  ],
  check: `${FORM}/pruefen`,
  send: 'Ausweis beantragen',
  sent: `${FORM}/beantragt`,
  sentTitle: 'Dein Antrag ist angekommen',
}

const REPORT = '/barriere-melden/formular'

/** The form on the website. In its first field the Enter key begins a new line. */
export const BARRIER_REPORT: SampleForm = {
  start: REPORT,
  title: 'Barriere mit einem Formular melden',
  begin: 'Formular ausfüllen',
  questions: [
    {
      path: `${REPORT}/barriere`,
      question: 'Was hat nicht geklappt?',
      answer: 'Beschreibung',
      fillIn: async (page) => {
        await field(page, 'Was hat nicht geklappt?').fill('Eine Zeichnung ist stumm.')
        await goOn(page)
      },
    },
    {
      path: `${REPORT}/e-mail-adresse`,
      question: 'Wohin sollen wir antworten? (freiwillig)',
      answer: 'E-Mail-Adresse',
      fillIn: async (page) => {
        await field(page, 'Wohin sollen wir antworten? (freiwillig)').fill('kim@example.org')
        await page.keyboard.press('Enter')
      },
    },
  ],
  check: `${REPORT}/pruefen`,
  send: 'Meldung abschicken',
  sent: `${REPORT}/gemeldet`,
  sentTitle: 'Danke, deine Meldung ist da',
}

/** Both forms that ask one question per page. */
export const FORMS = [APPLICATION, BARRIER_REPORT]

/** A page of the form that asks its questions in groups. */
interface Group {
  path: string
  /** The topic of its questions. */
  title: string
  /** What its button says. */
  button: string
  fillIn: (page: Page) => Promise<void>
}

const choose = (page: Page, name: string) => page.getByRole('radio', { name, exact: true }).check()

/** The list from which the form with groups starts, its pages, and the entry that it makes. */
export const INSPECTIONS = '/pruefbuch/buecherei/pruefungen'
export const NEW_INSPECTION = `${INSPECTIONS}/ferienprogramm`
const INSPECTION = '/pruefbuch/buecherei/neu'
export const GROUPS: Group[] = [
  {
    path: INSPECTION,
    title: 'Was geprüft wird',
    button: 'Weiter',
    fillIn: async (page) => {
      await field(page, 'Name der Prüfung').fill('Website zum Ferienprogramm')
      await choose(page, 'Website')
      await page.keyboard.press('Enter')
    },
  },
  {
    path: `${INSPECTION}/anforderungen`,
    title: 'Wie viel geprüft wird',
    button: 'Weiter',
    fillIn: async (page) => {
      await choose(page, 'WCAG 2.2, Stufe AA')
      await field(page, 'Seiten und Abläufe').fill('Startseite\nKind anmelden')
      await goOn(page)
    },
  },
  {
    path: `${INSPECTION}/frist`,
    title: 'Wer bis wann prüft',
    button: 'Prüfung anlegen',
    fillIn: async (page) => {
      await choose(page, 'Alex Muster')
      await field(page, 'Frist').fill('28.5.2027')
      await page.keyboard.press('Enter')
    },
  },
]

/** Its page on which two answers are not right yet, and all of its pages. */
export const WITH_ERRORS = `${INSPECTION}/frist-mit-fehlern`
export const PAGES_OF_GROUPS = [...GROUPS.map(({ path }) => path), WITH_ERRORS]

/** All pages of a form, without the question that comes back with an error. */
export const pagesOf = ({ start, questions, check, sent }: SampleForm): string[] => [
  start,
  ...questions.flatMap(({ path }) => [path, `${path}/aendern`]),
  check,
  sent,
]

/** Where a sample page stands in the build. */
const addressOf = (path: string): RegExp => new RegExp(`/muster${path}\\??$`)

/**
 * Goes through both forms as somebody does who fills them in: from the first page to the last one, there and back, and
 * once more to an answer that is to change.
 *
 * @param page - The page, in any engine.
 */
export async function checkWayThroughForm(page: Page): Promise<void> {
  const main = page.locator('main')
  const link = (name: string) => main.getByRole('link', { name, exact: true })
  const button = (name: string) => main.getByRole('button', { name, exact: true })
  const isAt = async (path: string, title: string) => {
    await expect(page, title).toHaveURL(addressOf(path))
    await expect(page.locator('h1')).toHaveText(title)
  }

  await page.setViewportSize(PHONE)
  for (const { start, title, begin, questions, check, send, sent, sentTitle } of FORMS) {
    await openSample(page, start)
    await link(begin).click()
    // The question names its field, and the button or the Enter key leads on.
    for (const { path, question, fillIn } of questions) {
      await isAt(path, question)
      await fillIn(page)
    }
    await isAt(check, 'Prüf deine Antworten')

    // From the last question back to the beginning, a page at a time.
    await openSample(page, questions.at(-1)!.path)
    for (const { path, question } of [...questions].reverse()) {
      await isAt(path, question)
      await link('Zurück').click()
    }
    await isAt(start, title)

    // Whoever changes an answer finds it there, and both buttons lead back to all answers.
    await openSample(page, check)
    for (const { path, question, answer } of questions)
      for (const back of [link('Zurück'), button('Änderung speichern')]) {
        await link(`${answer} ändern`).click()
        await isAt(`${path}/aendern`, question)
        const answers = main.locator('input:not([type="radio"]), input:checked, textarea')
        for (const input of await answers.all()) await expect(input).not.toHaveValue('')
        expect(await answers.count(), `answers of ${path}`).toBe(
          path.endsWith('adresse') && start === FORM ? 3 : 1,
        )
        await back.click()
        await isAt(check, 'Prüf deine Antworten')
      }
    await button(send).click()
    await isAt(sent, sentTitle)
  }

  // The form with groups begins at the list and ends at the new entry; its first page leads back to the list.
  await openSample(page, INSPECTIONS)
  await link('Prüfung anlegen').click()
  for (const { path, title, fillIn } of GROUPS) {
    await isAt(path, title)
    await fillIn(page)
  }
  await isAt(NEW_INSPECTION, 'Website zum Ferienprogramm')
  await openSample(page, GROUPS.at(-1)!.path)
  for (const { path, title } of [...GROUPS].reverse()) {
    await isAt(path, title)
    await link('Zurück').click()
  }
  await isAt(INSPECTIONS, 'Prüfungen')
}

/** What the links of an Error Summary say and the answer to which each leads, with its name. */
const ERRORS = [
  {
    path: WITH_ERROR,
    links: [['Gib die Postleitzahl mit 5 Ziffern ein, etwa 12345.', 'plz', 'label[for="plz"]']],
  },
  {
    path: WITH_ERRORS,
    links: [
      ['Wähle aus, wer prüft.', 'person', 'fieldset > fieldset:has(#person) > legend'],
      ['Gib die Frist als Datum ein, etwa 30.4.2027.', 'frist', 'label[for="frist"]'],
    ],
  },
] as const

/**
 * Checks a page that comes back with an error, or with two, as a server returns it: the Error Summary has the focus and
 * stands whole in the window, and wherever it has room there, the page stands at its top, also a moment later, when all
 * scripts have run. Safari's engine left the page at chance places while a script moved the focus once more (2026-12-31).
 * The links stand in the order of the questions, say what the messages there say, and lead to the answers.
 *
 * @param page - The page, in any engine.
 */
export async function checkPagesWithErrors(page: Page): Promise<void> {
  for (const { path, links } of ERRORS)
    for (const size of [PHONE, WIDE, { width: 360, height: 640 }, { width: 848, height: 392 }]) {
      await page.setViewportSize(size)
      await openSample(page, path)
      const where = `${path} at ${size.width} × ${size.height}`
      const summary = page.locator('.error-summary')
      for (const pause of [0, 700]) {
        await page.waitForTimeout(pause)
        await expect(summary, where).toBeFocused()
        await expect(summary, where).toBeInViewport({ ratio: 1 })
        // With room for one more line: until its font is there, the text above can take one more, and then the browser
        // scrolls in a window in which the Error Summary only just has room.
        const { scrolled, hasRoom } = await summary.evaluate((element) => ({
          scrolled: Math.round(scrollY),
          hasRoom: element.getBoundingClientRect().bottom + scrollY + 32 <= innerHeight,
        }))
        if (hasRoom) expect(scrolled, `${where}: the page`).toBe(0)
      }
      await expect(summary.getByRole('link'), where).toHaveText(links.map(([words]) => words))
      await expect(page.locator('main .field-error'), where).toHaveText(
        links.map(([words]) => `Fehler: ${words}`),
      )
      for (const [words, id, name] of links) {
        await summary.getByRole('link', { name: words }).click()
        await expect(page.locator(`#${id}`), where).toBeFocused()
        for (const part of [name, `#${id}-error`, `#${id}`])
          await expect(page.locator(part), `${where}: ${part}`).toBeInViewport({ ratio: 1 })
      }
    }
}

/**
 * Checks the note about help, the last thing on every page of a form: 48 px below what stands before it, whatever holds
 * the parts of the page together, with a telephone number and an address for mail, each on a line of its own. In a sentence
 * the number broke before its last digit on phones 430 px wide, and the address in its middle on those of 412 px.
 *
 * @param page - The page, in any engine.
 */
export async function checkHelp(page: Page): Promise<void> {
  const read = () =>
    page.evaluate(() => {
      const help = document.querySelector('main .form-help')!
      const everything = [...document.querySelectorAll('main *')]
      const linesOf = (element: Element) => {
        const range = document.createRange()
        range.selectNodeContents(element)
        return new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size
      }
      return {
        isLast: help.contains(everything.at(-1)!),
        distance:
          help.getBoundingClientRect().top -
          help.previousElementSibling!.getBoundingClientRect().bottom,
        lines: [...help.querySelectorAll('a')].map(linesOf),
      }
    })
  // The address has room on every phone but the narrowest. On Linux Firefox and Safari's engine draw it up to 14 px wider
  // than Chrome.
  const isChrome = page.context().browser()!.browserType().name() === 'chromium'
  const leastWidth = isChrome ? 360 : 375
  for (const path of [...FORMS.flatMap(pagesOf), WITH_ERROR, ...PAGES_OF_GROUPS]) {
    await page.setViewportSize(WIDE)
    await openSample(page, path)
    for (const width of [320, 360, 375, 392, 412, 430, 768, WIDE.width]) {
      await page.setViewportSize({ width, height: PHONE.height })
      await laidOut(page)
      const { isLast, distance, lines } = await read()
      const where = `${path} at ${width} px`
      expect(isLast, `${where}: the last thing on the page`).toBe(true)
      expect(distance, `${where}: px above it`).toBeCloseTo(48, 0)
      const [number, address] = lines
      expect(number, `${where}: lines of the number`).toBe(1)
      expect(address, `${where}: lines of the address`).toBe(width < leastWidth ? 2 : 1)
    }
  }
}

/** The address of a page as people copy it from their browser, longer than any line on a phone. */
const LONG_ADDRESS =
  'https://www.digitale-barrierefreiheit.org/beitraege/barrierefreie-dokumente-mit-word-und-powerpoint-erstellen'

/**
 * Checks that a long address in the text area breaks inside its field and that the page stays as wide as the window (1.4.10):
 * whoever reports a barrier pastes the address of a page there. The field grows with its text, and in Chrome's and Safari's
 * engine the address had widened a page of 320 px to 393 and 416 px (2026-12-31).
 *
 * @param page - The page, in any engine.
 * @param widths - Widths of the window, in CSS pixels.
 */
export async function checkLongAddress(
  page: Page,
  widths = [320, PHONE.width, 768, WIDE.width],
): Promise<void> {
  const [{ path, question }] = BARRIER_REPORT.questions
  await openSample(page, path)
  const area = field(page, question)
  for (const words of ['', `Auf der Seite ${LONG_ADDRESS} ging etwas nicht.`]) {
    await area.fill(words)
    for (const width of widths) {
      await page.setViewportSize({ width, height: PHONE.height })
      await laidOut(page)
      const { pageWidth, windowWidth, beyond, scrolls } = await area.evaluate((element) => {
        const form = element.closest('form')!.getBoundingClientRect()
        return {
          pageWidth: document.documentElement.scrollWidth,
          windowWidth: document.documentElement.clientWidth,
          beyond: element.getBoundingClientRect().right - form.right,
          scrolls: element.scrollWidth - element.clientWidth,
        }
      })
      const where = `${words ? 'with' : 'without'} an address at ${width} px`
      expect(pageWidth, `${where}: width of the page`).toBe(windowWidth)
      expect(beyond, `${where}: px of the field beyond its form`).toBeLessThanOrEqual(0.5)
      expect(scrolls, `${where}: px of words beyond the field`).toBeLessThanOrEqual(0)
    }
  }
}

/** Three errors in place of the one of the sample: together with their title they are higher than a low window. */
const THREE_ERRORS = [
  ['strasse', 'Gib deine Straße und Hausnummer ein.'],
  ['plz', 'Gib die Postleitzahl mit 5 Ziffern ein, etwa 12345.'],
  ['ort', 'Gib deinen Ort ein.'],
]
  .map(([id, words]) => `<li><a href="#${id}">${words}</a></li>`)
  .join('')

/**
 * Checks an Error Summary that is higher than the window, as with three errors on a screen enlarged four times. Browsers
 * bring what `autofocus` names into the middle of the window, so its title stood above the edge. The script that the page
 * of the component prints shows its beginning, but only when somebody comes to the page: Chrome and Edge lead people back
 * to where they were after a reload and after „Zurück“, and it leaves that place alone. So it does where it arrives late, as
 * with a slow connection, and people may have read on by then: they were thrown back by up to 1,484 px (2026-12-31).
 *
 * @param page - The page, in any engine.
 */
export async function checkHighErrorSummary(page: Page): Promise<void> {
  const address = '**/adresse-mit-fehler'
  await page.route(address, async (route) => {
    const response = await route.fetch()
    const body = await response.text()
    const error = /<li><a href="#plz">[\s\S]*?<\/li>/
    expect(body, 'the error of the sample').toMatch(error)
    await route.fulfill({ response, body: body.replace(error, THREE_ERRORS) })
  })
  // From a server far away the scripts come later than the page. On a fast one a fault can hide: there Chrome leads
  // people back to their place only after a script has moved the page.
  let delay = 0
  const scripts = '**/muster.js'
  await page.route(scripts, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, delay))
    await route.continue()
  })
  const summary = page.locator('.error-summary')
  const place = () =>
    summary.evaluate((element) => {
      const { top, height } = element.getBoundingClientRect()
      const title = element.querySelector('.notice-title')!.getBoundingClientRect().top
      return { top, title, isHigher: height > innerHeight, scrolled: scrollY }
    })
  await page.setViewportSize({ width: 320, height: 256 })
  // Several times, because the browser and the script could each be the first.
  for (let round = 0; round < 4; round++) {
    delay = round < 2 ? 0 : 200
    await openSample(page, WITH_ERROR)
    await page.waitForTimeout(round ? 100 : 700)
    await expect(summary).toBeFocused()
    const { top, title, isHigher } = await place()
    expect(isHigher, 'higher than the window').toBe(true)
    // In Safari's engine the text above can lose a line once its font is there, so the title counts, not the edge above it.
    expect(title, 'px between the upper edge of the window and the title').toBeGreaterThanOrEqual(0)
    expect(top, 'px below the upper edge of the window').toBeLessThanOrEqual(24)
  }
  // Somebody reads on before the scripts are there.
  delay = 2500
  await page.goto(`/muster${WITH_ERROR}`, { waitUntil: 'commit' })
  await expect(summary).toBeFocused()
  await page.mouse.move(150, 120)
  const before = (await place()).scrolled
  for (let turn = 0; turn < 4; turn++) await page.mouse.wheel(0, 120)
  await expect.poll(async () => (await place()).scrolled).toBeGreaterThan(before + 300)
  await page.waitForTimeout(400)
  const readOnAt = (await place()).scrolled
  expect(await page.evaluate(() => document.readyState), 'the scripts are still to come').not.toBe(
    'complete',
  )
  await page.waitForLoadState('load')
  await page.waitForTimeout(500)
  expect((await place()).scrolled, 'where somebody has read on').toBeCloseTo(readOnAt, 0)
  delay = 200
  if (page.context().browser()!.browserType().name() === 'chromium') {
    await page.mouse.move(150, 120)
    for (let turn = 0; turn < 6; turn++) await page.mouse.wheel(0, 120)
    await expect.poll(async () => (await place()).scrolled).toBeGreaterThan(700)
    await page.waitForTimeout(300)
    const { scrolled } = await place()
    await page.reload()
    await page.waitForTimeout(500)
    expect((await place()).scrolled, 'the place after a reload').toBeCloseTo(scrolled, 0)
    await page.goto('/muster/leihregal')
    await page.goBack()
    await page.waitForTimeout(500)
    expect((await place()).scrolled, 'the place after „Zurück“').toBeCloseTo(scrolled, 0)
  }
  await page.unroute(address)
  await page.unroute(scripts)
}

/**
 * Checks „Zurück“ and the button behind it: in this order in the HTML and on the page, on one line where both have room
 * there and one below the other elsewhere, as with large text, beginning where the answer begins, and right below it,
 * because the keyboard of a phone covers what stands far from the field. Below several fields they stand 48 px away,
 * further than the fields from each other, because they belong to all of them. „Weiter“ has room beside „Zurück“ on a
 * phone, the longer „Änderung speichern“ and „Prüfung anlegen“ in every engine only on a tablet.
 *
 * @param page - The page, in any engine.
 */
export async function checkStepButtons(page: Page): Promise<void> {
  const places = () =>
    page.evaluate(() => {
      const box = (element: Element) => {
        const { left, right, top, bottom, width } = element.getBoundingClientRect()
        return { left, right, top, bottom, width }
      }
      const actions = document.querySelector('main .actions')!
      return {
        names: [...actions.children].map((child) => child.textContent!.trim()),
        boxes: [...actions.children].map(box),
        gap: parseFloat(getComputedStyle(actions).columnGap),
        form: box(actions.closest('form')!),
        answer: box(actions.previousElementSibling!),
        isSection: actions.previousElementSibling!.matches('.form-section'),
      }
    })
  for (const [address, name] of [
    ...FORMS.flatMap(({ questions }) => questions).flatMap(({ path }) => [
      [path, 'Weiter'],
      [`${path}/aendern`, 'Änderung speichern'],
    ]),
    ...GROUPS.map(({ path, button }) => [path, button]),
  ]) {
    const least = name === 'Weiter' ? PHONE.width : 768
    await page.setViewportSize(WIDE)
    await openSample(page, address)
    for (const hasLargeText of [false, true]) {
      if (hasLargeText) await page.addStyleTag({ content: 'html { font-size: 200% !important }' })
      for (const width of [320, 360, PHONE.width, 768, WIDE.width]) {
        await page.setViewportSize({ width, height: PHONE.height })
        await laidOut(page)
        const { names, boxes, gap, form, answer, isSection } = await places()
        const [back, next] = boxes
        const where = `${address} at ${width} px${hasLargeText ? ' with large text' : ''}`
        expect(names, where).toEqual(['Zurück', name])
        expect(back.left, `${where}: the start of the line`).toBeCloseTo(form.left, 0)
        const below = (back.top - answer.bottom) / (hasLargeText ? 2 : 1)
        if (isSection) expect(below, `${where}: px below all fields`).toBeCloseTo(48, 0)
        else expect(below, `${where}: px below the answer`).toBeLessThanOrEqual(40.25)
        const hasRoom = back.width + gap + next.width <= form.width
        if (width >= least && !hasLargeText) expect(hasRoom, where).toBe(true)
        if (width <= PHONE.width && hasLargeText) expect(hasRoom, where).toBe(false)
        if (hasRoom) expect(next.top, `${where}: on one line`).toBeCloseTo(back.top, 0)
        else expect(next.left, `${where}: below each other`).toBeCloseTo(back.left, 0)
        expect(
          hasRoom ? next.left - back.right : next.top - back.bottom,
          `${where}: px between them`,
        ).toBeGreaterThanOrEqual(8)
      }
    }
  }
}
