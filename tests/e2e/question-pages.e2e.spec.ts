/**
 * Forms in steps (docs/layouts/formular-in-schritten.md), on three forms of the sample pages: two that ask one question
 * per page, in an invented app and on a website, and one in another app that asks its questions in groups.
 * question-pages.ts holds the checks that also run in the engines of Firefox and Safari.
 *
 * - People get from the first page to the last one, there and back, by the buttons and by the Enter key, also from a
 *   radio button; whoever changes an answer finds it there, and „Änderung speichern“ leads back to all answers.
 * - A question that stands alone is the title of its page and names its field or its group, so that nobody hears it twice,
 *   whatever kind of field it asks for, in an app and on a website.
 * - Where a page asks several questions, its title names their topic and every question has a label of its own.
 * - „Schritt 3 von 3“ stands 12 px above the title, whatever the page asks, and a Step Indicator 32 px above it, also on the
 *   page for checking.
 * - A page that comes back with an error, or with two, stands at its top, with the focus on its Error Summary, 48 px above
 *   the title or the step; its links lead to the answers, in the order of the questions. One that is higher than the
 *   window shows its beginning, unless somebody has read on by then.
 * - A long address in a text area breaks inside its field, and the page stays as wide as the window.
 * - „Zurück“ stands before „Weiter“, and both right below the answer, because the keyboard of a phone covers what stands
 *   far from the field.
 * - Every page ends with the same note about help, at the same distance, with number and address on lines of their own; the
 *   browser names question, form and app or website; paper leaves out what nobody can press there.
 * - On the page for checking the sentence below the title belongs to the title and the button to the whole list. Short
 *   answers are stronger than the links to change them, a longer text stays regular. Where the questions stood in groups,
 *   the title of each group stands closer to its answers than to the group before, a step smaller than that of the page.
 * - In an app the header shows no area and no account before somebody has signed in, and afterwards the area of the form
 *   stays marked. On a website header and footer stay, the footer in the same place, the first page and the last one look
 *   like all others, and between them the title is a step smaller.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { PAGES } from '../../docs/.vitepress/samples/pages'
import { accessibleElements } from './accessibility-tree'
import { laidOut, openSample, PHONE, WIDE } from './frame'
import {
  APPLICATION,
  BARRIER_REPORT,
  checkHelp,
  checkHighErrorSummary,
  checkLongAddress,
  checkPagesWithErrors,
  checkStepButtons,
  checkWayThroughForm,
  FORMS,
  GROUPS,
  PAGES_OF_GROUPS,
  pagesOf,
  WITH_ERROR,
  WITH_ERRORS,
} from './question-pages'
import { setTextSize } from './reader-settings'
import { openWithStyles, samples } from './samples'
import { stepIndicator } from './step-indicator'

/** The samples of the page: three questions, a group, the page with all answers, the last page and the note about help. */
const [NAME, PLACE, ADDRESS, GROUP, , , HELP] = samples('layouts/formular-in-schritten', 'html')

/** All pages of the application, and all of the three forms. */
const PAGES_OF_APPLICATION = [...pagesOf(APPLICATION), WITH_ERROR]
const ALL_PAGES = [...PAGES_OF_APPLICATION, ...pagesOf(BARRIER_REPORT), ...PAGES_OF_GROUPS]

test('somebody gets from the first page of a form to the last one, there and back, and changes an answer', async ({
  page,
}) => {
  await checkWayThroughForm(page)
})

test('a page that comes back with errors stands at its top, with the focus on its Error Summary', async ({
  page,
}) => {
  await checkPagesWithErrors(page)
})

test('an Error Summary that is higher than the window shows its beginning', async ({ page }) => {
  await checkHighErrorSummary(page)
})

test('a long address in a text area leaves the page as wide as the window, also with large text', async ({
  page,
}) => {
  await checkLongAddress(page)
  await setTextSize(page, 32)
  await checkLongAddress(page, [320, PHONE.width])
})

test('„Zurück“ stands before „Weiter“, and both right below the answer', async ({ page }) => {
  await checkStepButtons(page)
})

test('the browser names the title of a page, then the form, then the app or the website', async ({
  page,
}) => {
  for (const [form, pages, name, end] of [
    [APPLICATION, PAGES_OF_APPLICATION, 'Ausweis beantragen', 'Leihregal'],
    [BARRIER_REPORT, pagesOf(BARRIER_REPORT), 'Barriere melden', 'Digitale Barrierefreiheit e.V.'],
  ] as const) {
    const samplePages = PAGES.filter(({ path }) => path.startsWith(form.start))
    expect(samplePages.map(({ path }) => path).sort()).toEqual([...pages].sort())
    for (const { path, title, titleStart = '' } of samplePages) {
      await openSample(page, path)
      const middle = path === form.start ? '' : ` – ${name}`
      await expect(page).toHaveTitle(`${titleStart}${title}${middle} – ${end}`)
    }
  }
  // After somebody has signed in, also for which organisation, and in this form the step.
  for (const [index, { path, title }] of [
    ...GROUPS,
    { ...GROUPS[2], path: WITH_ERRORS },
  ].entries()) {
    await openSample(page, path)
    const step = `Schritt ${Math.min(index + 1, 3)} von 3`
    await expect(page).toHaveTitle(
      `${path === WITH_ERRORS ? 'Fehler: ' : ''}${step}: ${title} – Prüfung anlegen – Bücherei Musterstadt – Prüfbuch`,
    )
    await expect(page.locator('main .kicker'), path).toHaveText(step)
  }
})

test('the question names its field or its group, and nobody hears it twice', async ({ page }) => {
  const read = async (selector: string) => (await accessibleElements(page, selector))[0]
  const [name, place, address] = APPLICATION.questions
  const [barrier, reply] = BARRIER_REPORT.questions
  for (const [{ path, question }, selector, role, required, description] of [
    [name, '#name', 'textbox', 'true', 'Vor- und Nachname, wie sie auf dem Ausweis stehen sollen.'],
    [
      place,
      'main fieldset',
      'radiogroup',
      'true',
      'Dorthin bringen wir, was du vormerkst. Zurückgeben kannst du es überall.',
    ],
    [address, 'main fieldset', 'group', '', ''],
    [
      barrier,
      '#barriere',
      'textbox',
      'true',
      'Auf welcher Seite warst du, und was wolltest du dort tun?',
    ],
    [
      reply,
      '#email',
      'textbox',
      'false',
      'Wenn du eine Antwort möchtest, gib deine E-Mail-Adresse an. Wir nutzen sie nur, um dir zu antworten. Deine Meldung lesen wir auch ohne Adresse.',
    ],
  ] as const) {
    await openSample(page, path)
    expect(await read('main h1'), path).toMatchObject({ role: 'heading', name: question })
    const answer = await read(selector)
    expect(answer, path).toMatchObject({ role, name: question, description })
    if (role !== 'group')
      expect([answer.state('required'), answer.state('invalid')], path).toEqual([required, 'false'])
    const words = await page.locator('main').innerText()
    expect(words.split(question).length - 1, `${path}: how often it says so`).toBe(1)
  }
  await openSample(page, address.path)
  const fields = await accessibleElements(page, 'main input')
  expect(fields.map((field) => field.name)).toEqual([
    'Straße und Hausnummer',
    'Postleitzahl',
    'Ort',
  ])
  await openSample(page, WITH_ERROR)
  const postcode = await read('#plz')
  expect(postcode.description).toBe('Fehler: Gib die Postleitzahl mit 5 Ziffern ein, etwa 12345.')
  expect(postcode.state('invalid')).toBe('true')
})

test('the title of several questions names their topic, and every question has a label of its own', async ({
  page,
}) => {
  /** Role, name, whether somebody has to answer, and the description of every question of a page. */
  const questionsOf = async () =>
    (await accessibleElements(page, 'main :is(.field-group, .field-input)')).map((question) => [
      question.role,
      question.name,
      question.state('required'),
      question.description,
    ])
  for (const [{ path, title }, questions] of [
    [
      GROUPS[0],
      [
        ['textbox', 'Name der Prüfung', 'true', 'So steht sie später in der Liste.'],
        ['radiogroup', 'Art', 'true', ''],
        ['textbox', 'Adresse im Internet (freiwillig)', 'false', 'Zum Beispiel www.example.org'],
      ],
    ],
    [
      GROUPS[1],
      [
        ['radiogroup', 'Anforderungen', 'true', ''],
        [
          'textbox',
          'Seiten und Abläufe',
          'true',
          'Je Zeile eine Seite oder ein Ablauf, zum Beispiel „Startseite“ oder „Kind anmelden“.',
        ],
      ],
    ],
    [
      GROUPS[2],
      [
        ['radiogroup', 'Person', 'true', ''],
        ['textbox', 'Frist', 'true', 'Zum Beispiel 30.4.2027'],
      ],
    ],
  ] as const) {
    await openSample(page, path)
    const [heading] = await accessibleElements(page, 'main h1')
    const [section] = await accessibleElements(page, 'main .form-section')
    expect([heading.role, heading.name], path).toEqual(['heading', title])
    expect([section.role, section.name], path).toEqual(['group', title])
    expect(await questionsOf(), path).toEqual(questions)
    // Nothing is chosen or filled in yet, and nothing is wrong.
    await expect(page.locator('main :checked'), path).toHaveCount(0)
    await expect(page.locator('main [aria-invalid="true"]'), path).toHaveCount(0)
  }
  await openSample(page, WITH_ERRORS)
  expect(await questionsOf()).toEqual([
    ['radiogroup', 'Person', 'true', 'Fehler: Wähle aus, wer prüft.'],
    [
      'textbox',
      'Frist',
      'true',
      'Zum Beispiel 30.4.2027 Fehler: Gib die Frist als Datum ein, etwa 30.4.2027.',
    ],
  ])
  await expect(page.locator('main [aria-invalid="true"]')).toHaveCount(2)
})

test('every page of a form ends with the same note about help', async ({ page }) => {
  await checkHelp(page)
  const notes = new Set<string>()
  for (const path of ALL_PAGES) {
    await openSample(page, path)
    const help = page.locator('main .form-help')
    await expect(help.getByRole('link'), path).toHaveCount(2)
    notes.add((await help.innerText()).trim().replace(/\s+/g, ' '))
  }
  expect([...notes]).toEqual([
    'Hast du Fragen? Ruf uns freitags von 12 bis 16 Uhr an oder schreib uns: ' +
      '+49 911 4779424-0 verein@digitale-barrierefreiheit.org',
  ])
})

test('before somebody has signed in, the header shows app, organisation and switch, and nothing else', async ({
  page,
}) => {
  for (const path of PAGES_OF_APPLICATION) {
    await openSample(page, path)
    for (const width of [320, PHONE.width, WIDE.width]) {
      await page.setViewportSize({ width, height: 800 })
      await laidOut(page)
      const where = `${path} at ${width} px`
      for (const part of [
        '.app-name',
        '.app-tenant > strong',
        '.color-scheme-switch',
        '.contrast-switch',
      ])
        await expect(page.locator(`header ${part}`), `${where}: ${part}`).toBeVisible()
      await expect(page.locator('header :is(nav, details, .app-account)'), where).toHaveCount(0)
    }
  }
})

test('after somebody has signed in, the area of the form stays marked, and no breadcrumbs stand above its pages', async ({
  page,
}) => {
  await page.setViewportSize(WIDE)
  for (const path of PAGES_OF_GROUPS) {
    await openSample(page, path)
    const area = page.locator('header nav [aria-current]')
    await expect(area, path).toHaveText('Prüfungen')
    await expect(area, path).toHaveAttribute('aria-current', 'true')
    await expect(page.locator('.breadcrumbs'), path).toHaveCount(0)
  }
})

/** Size of the title of a page, in CSS pixels. */
const titleSize = (page: Page) =>
  page.locator('main h1').evaluate((title) => {
    const words = title.querySelector('label') ?? title
    return parseFloat(getComputedStyle(words).fontSize)
  })

test('on a website header and footer stay, and only the title between the first page and the last is smaller', async ({
  page,
}) => {
  const { start, sent } = BARRIER_REPORT
  for (const width of [320, PHONE.width, WIDE.width]) {
    await page.setViewportSize({ width, height: 800 })
    await openSample(page, '/barriere-melden')
    const usual = await titleSize(page)
    const areas = await page.locator('header nav').allTextContents()
    for (const path of pagesOf(BARRIER_REPORT)) {
      await openSample(page, path)
      const where = `${path} at ${width} px`
      expect(await page.locator('header nav').allTextContents(), where).toEqual(areas)
      await expect(page.locator('.footer .footer-contact'), where).toBeVisible()
      await expect(page.locator('.breadcrumbs'), where).toHaveCount(path === start ? 1 : 0)
      const size = await titleSize(page)
      if ([start, sent].includes(path)) expect(size, where).toBe(usual)
      else expect(size, where).toBeLessThan(usual * 0.85)
    }
  }
})

test('on a website the footer stays in its place from one short question to the next', async ({
  page,
}) => {
  const { questions, sent } = BARRIER_REPORT
  for (const size of [WIDE, { width: 1920, height: 950 }]) {
    await page.setViewportSize(size)
    const places = new Set<number>()
    for (const path of [...questions.flatMap(({ path }) => [path, `${path}/aendern`]), sent]) {
      await openSample(page, path)
      places.add(
        await page
          .locator('.footer')
          .evaluate((footer) => Math.round(footer.getBoundingClientRect().top + scrollY)),
      )
    }
    expect([...places], `${size.width} px: where it begins`).toHaveLength(1)
  }
})

test('paper shows question, answers and help, and leaves out what nobody can press', async ({
  page,
}) => {
  await page.setViewportSize({ width: 718, height: 1047 })
  await page.emulateMedia({ media: 'print' })
  for (const path of ALL_PAGES) {
    await openSample(page, path)
    await expect(page.locator('main h1'), path).toBeVisible()
    await expect(page.locator('main .form-help').getByRole('link').first(), path).toBeVisible()
    for (const control of await page.locator('main :is(.button, .button-secondary)').all())
      await expect(control, path).toBeHidden()
  }
  for (const [{ check, questions }, ...answers] of [
    [APPLICATION, 'Kim Beispiel', 'Am Bücherbus', '12345 Musterstadt'],
    [BARRIER_REPORT, 'hat eine Zeichnung keinen Alternativtext', 'kim@example.org'],
  ] as const) {
    await openSample(page, check)
    const changes = page.locator('main .change-link')
    await expect(changes).toHaveCount(questions.length)
    for (const change of await changes.all()) await expect(change).toBeHidden()
    for (const answer of answers) await expect(page.getByText(answer)).toBeVisible()
  }
})

test('on the page for checking short answers are stronger than their links, and a longer text stays regular', async ({
  page,
}) => {
  const weights = (selector: string) =>
    page
      .locator(selector)
      .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).fontWeight))
  await openSample(page, APPLICATION.check)
  await expect(page.locator('main dd strong')).toHaveCount(3)
  await openSample(page, BARRIER_REPORT.check)
  await expect(page.locator('main dd:not(.change-link)')).toHaveCount(2)
  await expect(page.locator('main dd:not(.change-link):has(strong)')).toHaveText('kim@example.org')
  expect(await weights('main dd:not(.change-link):not(:has(strong)), main dd strong')).toEqual([
    '400',
    '600',
  ])
  expect(await weights('main .change-link a')).toEqual(['400', '400'])
})

test('on the page for checking the first sentence belongs to the title and the button to all answers', async ({
  page,
}) => {
  for (const { check } of FORMS)
    for (const width of [320, PHONE.width, WIDE.width]) {
      await page.setViewportSize({ width, height: 800 })
      await openSample(page, check)
      const distances = await page.evaluate(() => {
        const box = (element: Element) => element.getBoundingClientRect()
        const list = document.querySelector('main .description-list')!
        const [first, second] = list.children
        const button = document.querySelector('main form')!
        const sentence = list.previousElementSibling!
        return {
          title: box(sentence).top - box(document.querySelector('main h1')!).bottom,
          list: box(list).top - box(sentence).bottom,
          pairs: box(second).top - box(first).bottom,
          before: box(button).top - box(list).bottom,
          after: box(button.nextElementSibling!).top - box(button).bottom,
        }
      })
      for (const [name, distance] of [
        ['title', 16],
        ['list', 48],
        ['pairs', 24],
        ['before', 48],
        ['after', 48],
      ] as const)
        expect(distances[name], `${check} at ${width} px: ${name}`).toBeCloseTo(distance, 0)
    }
})

/** The title of a page with what it asks: a question for each kind of field that has room for one, and several. */
const KINDS = {
  'a text field with a hint': NAME,
  'a text field that nobody has to fill in':
    '<div class="field"><h1><label class="field-label" for="a">Wie lautet deine Telefonnummer? <span class="field-optional">(freiwillig)</span></label></h1><input class="field-input" id="a" size="20"></div>',
  'a text area with an error':
    '<div class="field"><h1><label class="field-label" for="b">Was brauchst du, damit du gut teilnehmen kannst?</label></h1><p class="field-error" id="b-error">Fehler: Schreib auf, was du brauchst.</p><textarea class="field-input" id="b" rows="3" aria-invalid="true" aria-describedby="b-error"></textarea></div>',
  'a dropdown':
    '<div class="field"><h1><label class="field-label" for="c">In welchem Bundesland wohnst du?</label></h1><div class="field-dropdown"><select class="field-dropdown-control" id="c" data-size="27"><option value="">Bitte wählen</option><option>Bayern</option></select></div></div>',
  'radio buttons with a hint': PLACE,
  'checkboxes without a hint':
    '<fieldset class="field-group"><legend class="field-legend"><h1>Warum meldest du dich bei uns?</h1></legend><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox">Etwas anderes</label></div></fieldset>',
  'a segmented button with an error':
    '<fieldset class="field-group" role="radiogroup" aria-invalid="true"><legend class="field-legend"><h1>Wie sollen wir dir antworten?</h1></legend><p class="field-error">Fehler: Wähle aus, wie wir dir antworten sollen.</p><div class="segmented-button"><label class="segment"><input class="segment-control" type="radio" name="s">E-Mail</label><label class="segment"><input class="segment-control" type="radio" name="s">Brief</label></div></fieldset>',
  'several fields': ADDRESS,
  'several questions': GROUP.replace(/<p class="kicker">.*?<\/p>/, ''),
}

/** Both places in which a form stands, and what a question looks like there: a heading or a title of the page. */
const PLACES = [
  {
    place: 'in an app',
    start: '<main class="app-content">',
    end: '</main>',
    model: '<div class="app-head"><h1>Titel</h1></div>',
  },
  {
    place: 'on a website',
    start: '<main><div class="page-head">',
    end: '</div></main>',
    model: '<h2>Titel</h2>',
  },
]

/** An Error Summary as the first thing in a form. */
const SUMMARY =
  '<div class="notice notice-error error-summary" tabindex="-1"><div role="alert"><h2 class="notice-title"><span class="notice-label">Fehler<span class="visually-hidden">:</span></span> Deine Antwort ist noch nicht gespeichert.</h2><ul class="link-list" role="list"><li><a href="#a">Gib deine Antwort ein.</a></li></ul></div></div>'

/** The step above a title, or none. */
const STEPS = ['', '<p class="kicker">Schritt 2 von 5</p>']

test('a question looks like the title of its page with every kind of field, in an app and on a website', async ({
  page,
}) => {
  const forms = PLACES.flatMap((place) =>
    Object.entries(KINDS).flatMap(([kind, html]) =>
      STEPS.map((step) => ({ ...place, kind, html, step })),
    ),
  )
  for (const { place, start, end, model, kind, html, step } of forms) {
    const question = html.replace(/<\/?form[^>]*>/g, '')
    await page.setViewportSize(WIDE)
    await openWithStyles(
      page,
      `${start}<form class="form" novalidate>${SUMMARY}${step}${question}</form><p id="sentence">Ein Satz.</p>${HELP}${end}<section id="model" class="page-width">${model}</section>`,
    )
    for (const width of [320, PHONE.width, WIDE.width]) {
      await page.setViewportSize({ width, height: 800 })
      await laidOut(page)
      const found = await page.evaluate(() => {
        const type = (element: Element) => {
          const style = getComputedStyle(element)
          return [style.fontSize, style.fontWeight, style.lineHeight, style.color].join(' ')
        }
        const heading = document.querySelector('main h1')!
        const words = heading.querySelector('label') ?? heading
        const box = (element: Element) => element.getBoundingClientRect()
        // What follows: a hint, a message, or the answer itself.
        const field = heading.closest('.field, fieldset')!
        const next = [...field.children].find(
          (child) => !child.contains(heading) && box(child).top >= box(heading).bottom,
        )!
        const step = document.querySelector('main .kicker')
        return {
          question: type(words),
          expected: type(document.querySelector('#model :is(h1, h2)')!),
          next: next.className,
          distance: box(next).top - box(heading).bottom,
          belowSummary:
            box(step ?? heading).top - box(document.querySelector('.error-summary')!).bottom,
          belowStep: step && box(heading).top - box(step).bottom,
          linesOfText: ['#sentence', '.form-help > p'].map(
            (selector) => box(document.querySelector(`main ${selector}`)!).width,
          ),
        }
      })
      const where = `${kind} ${place} at ${width} px${step ? ' below a step' : ''}`
      expect(found.question, where).toBe(found.expected)
      expect(found.belowSummary, `${where}: px below the Error Summary`).toBeCloseTo(48, 0)
      if (step) expect(found.belowStep, `${where}: px below the step`).toBeCloseTo(12, 0)
      // An error message keeps 4 px more above it, as below every other label.
      const room = { 'field-hint': 16, 'field-error': 20 }[found.next]
      if (room) expect(found.distance, `${where}: px above ${found.next}`).toBeCloseTo(room, 0)
      expect(found.distance, `${where}: px below the question`).toBeGreaterThanOrEqual(12)
      expect(found.distance, `${where}: px below the question`).toBeLessThanOrEqual(32)
      for (const line of found.linesOfText)
        expect(line, `${where}: the reading measure`).toBeLessThanOrEqual(34 * 18 + 1)
    }
  }
})

test('on the page for checking the title of each group belongs to its answers, in an app and on a website', async ({
  page,
}) => {
  const list = (names: string[]) =>
    `<dl class="description-list">${names
      .map(
        (name) =>
          `<div><dt>${name}</dt><dd><strong>Antwort</strong></dd><dd class="record-link change-link"><a href="#${name}">${name} ändern</a></dd></div>`,
      )
      .join('')}</dl>`
  for (const { place, start, end } of PLACES) {
    const title = '<h1>Prüf deine Angaben</h1>'
    await openWithStyles(
      page,
      `${start}${place === 'in an app' ? `<div class="app-head">${title}</div>` : title}<p>Noch ist nichts gespeichert.</p><h2>Was geprüft wird</h2>${list(['Name', 'Art'])}<h2>Wer bis wann prüft</h2>${list(['Person', 'Frist'])}<form action="/" method="post"><button class="button">Prüfung anlegen</button></form>${HELP}${end}`,
    )
    for (const width of [320, PHONE.width, WIDE.width]) {
      await page.setViewportSize({ width, height: 800 })
      await laidOut(page)
      const { groups, size } = await page.evaluate(() => {
        const box = (element: Element) => element.getBoundingClientRect()
        const fontSize = (element: Element) => parseFloat(getComputedStyle(element).fontSize)
        return {
          size: fontSize(document.querySelector('main h1')!),
          groups: [...document.querySelectorAll('main h2')].map((heading) => ({
            size: fontSize(heading),
            before: box(heading).top - box(heading.previousElementSibling!).bottom,
            after: box(heading.nextElementSibling!).top - box(heading).bottom,
          })),
        }
      })
      expect(groups).toHaveLength(2)
      for (const [index, group] of groups.entries()) {
        const where = `title ${index + 1} ${place} at ${width} px`
        expect(group.size, where).toBeLessThan(size * 0.8)
        expect(group.before, `${where}: px above it`).toBeCloseTo(48, 0)
        expect(group.after, `${where}: px below it`).toBeCloseTo(16, 0)
      }
    }
  }
})

test('on the page for checking the step stands above the title, in words or as a sign, as far away as in a form', async ({
  page,
}) => {
  for (const { place, start, end } of PLACES)
    for (const [step, distance] of [
      ['<p class="kicker">Schritt 4 von 4</p>', 12],
      [stepIndicator(4, 4), 32],
      [stepIndicator(4, ['Name', 'Abholort', 'Adresse', 'Prüfen'], 'arrows'), 32],
    ] as const) {
      const title = '<h1>Prüf deine Antworten</h1>'
      await openWithStyles(
        page,
        `${start}${step}${place === 'in an app' ? `<div class="app-head">${title}</div>` : title}<p>Noch ist nichts abgeschickt.</p><dl class="description-list"><div><dt>Name</dt><dd><strong>Kim Beispiel</strong></dd></div></dl><form action="/" method="post"><button class="button">Antrag abschicken</button></form>${HELP}${end}`,
      )
      for (const width of [320, PHONE.width, WIDE.width]) {
        await page.setViewportSize({ width, height: 800 })
        await laidOut(page)
        const found = await page.evaluate(() => {
          const above = document.querySelector('main :is(.kicker, .step-indicator)')!
          const [box, title] = [above, document.querySelector('main h1')!].map((element) =>
            element.getBoundingClientRect(),
          )
          return { below: title.top - box.bottom, aside: title.left - box.left }
        })
        const where = `${step.slice(0, 40)}… ${place} at ${width} px`
        expect(found.below, `${where}: px above the title`).toBeCloseTo(distance, 0)
        expect(found.aside, `${where}: begins with the title`).toBeCloseTo(0, 1)
      }
    }
})
