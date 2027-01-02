/**
 * What only screen readers hear of a change, a sentence in a hidden line with `role="status"`, or in a dialog with
 * `aria-live="assertive"`, comes 150 ms after everything else that changes on the page (docs/komponenten/notice.md,
 * D-106). Together with other new words it is lost
 * by chance: Orca 48 takes no second text of a program within 0.1 s, and Firefox reports all texts of one moment in an
 * order of its own. Heard with the examples of the pages on 2026-12-26: 0 of 20 sentences that came at once or after
 * 100 ms, all 20 that came after 150 ms. Chromium names the line first, so nobody notices anything there. The line of a
 * bar and that of a table are empty again five seconds later: people who read on with a screen reader come past them.
 *
 * The places are those of the manual: the scripts that its pages print, and its examples.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { openAbove, sample, script } from './above-page'
import { CAROUSEL, openCarousel, openExample, untilAt } from './carousel'
import { openDataTable, sortButton } from './data-table'
import { openFiles } from './notice-into-view'
import { openPassword } from './password-field'
import { finish, REGION, SCRIPT as PROGRESS, start } from './progress'
import { ribbon, SCRIPTS as RIBBON_SCRIPTS } from './ribbon'
import { mark, openEditor, textOf } from './rich-text-editor'
import { openWithStyles, untilScriptsHaveRun } from './samples'
import { openBars, SAMPLE as TOOLBAR, SCRIPTS as TOOLBAR_SCRIPTS } from './toolbar'

/** Something that people do, what they see at once, and what screen readers say about it a moment later. */
interface Place {
  open: (page: Page) => Promise<unknown>
  press: (page: Page) => Promise<unknown>
  sees: (page: Page) => Promise<unknown>
  says: string | RegExp
  /** The line, where a page has more than one. */
  line?: (page: Page) => Locator
  /** Whether the line is empty again after five seconds. */
  isGoneLater?: boolean
}

/** The example of a page that people can use. */
const example = (page: Page): Locator => page.locator('.example-with-script .example-stage')

/** The talk in the examples of the Carousel, whose slides stand on the page without a script, too. */
const slides = (page: Page): Locator =>
  page.locator('.example-stage:not([inert]) .carousel-with-words')

const openPage = (name: string) => async (page: Page) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(`/komponenten/${name}`)
  await untilScriptsHaveRun(page)
}

const NOTHING_TO_UNDO = 'Es gibt nichts rückgängig zu machen.'

/** A gray button of a bar, whose reason shows in a popover. Playwright waits for a button that is available. */
const pressGray = (bar: (page: Page) => Locator, name: string, reason: string) => ({
  press: (page: Page) => bar(page).getByRole('button', { name }).click({ force: true }),
  sees: (page: Page) =>
    expect(bar(page).locator('.popover-reason:popover-open')).toHaveText(reason),
  says: reason,
  isGoneLater: true,
})

/** „Rückgängig“ in the example of a page, after „Fett“. */
const undoBold = (page: string): Place => ({
  open: async (tab) => {
    await openPage(page)(tab)
    await example(tab).getByRole('checkbox', { name: 'Fett' }).check()
  },
  press: (tab) => example(tab).getByRole('button', { name: 'Rückgängig' }).click(),
  sees: (tab) => expect(example(tab).getByRole('checkbox', { name: 'Fett' })).not.toBeChecked(),
  says: '„Fett“ ist wieder ausgeschaltet.',
  line: (tab) => example(tab).getByRole('status'),
  isGoneLater: true,
})

/** A toggle button beside a text in which somebody writes, and which keeps the focus. */
const heading = (page: Page): Locator => page.getByRole('checkbox', { name: 'Überschrift' })

/** Every place of the manual where a script says something in such a line together with another change. */
export const PLACES: Record<string, Place> = {
  'why a button of a Toolbar is gray': {
    open: (page) => openBars(page, [TOOLBAR, ...TOOLBAR_SCRIPTS]),
    ...pressGray((page) => page.locator('main'), 'Wiederholen', 'Es gibt nichts zu wiederholen.'),
  },
  'whether a toggle button is on, while the focus stays in the text': {
    open: async (page) => {
      const field = '<textarea class="field-input" aria-label="Rezept"></textarea>'
      await openBars(page, [`<div>${TOOLBAR}${field}</div>`, ...TOOLBAR_SCRIPTS])
      await heading(page).setChecked(false)
      await page.getByRole('textbox').focus()
    },
    press: (page) => heading(page).click(),
    sees: (page) => expect(heading(page)).toBeChecked(),
    says: '„Überschrift“ ist eingeschaltet.',
    isGoneLater: true,
  },
  'why a button of a Ribbon is gray': {
    open: (page) =>
      openWithStyles(
        page,
        `<main style="padding: 24px">${ribbon(2)}</main>${RIBBON_SCRIPTS.join('')}`,
      ),
    ...pressGray((page) => page.locator('main'), 'Wiederholen', 'Es gibt nichts zu wiederholen.'),
  },
  'why a button is gray in the example of the Toolbar': {
    open: openPage('toolbar'),
    ...pressGray(example, 'Rückgängig', NOTHING_TO_UNDO),
    line: (page) => example(page).getByRole('status'),
  },
  'why a button is gray in the example of the Ribbon': {
    open: openPage('ribbon'),
    ...pressGray(example, 'Rückgängig', NOTHING_TO_UNDO),
    line: (page) => example(page).getByRole('status'),
  },
  'what „Rückgängig“ has changed in the example of the Toolbar': undoBold('toolbar'),
  'what „Rückgängig“ has changed in the example of the Ribbon': undoBold('ribbon'),
  'what „Rückgängig“ has changed in an editor': {
    open: async (page) => {
      await openEditor(page, { text: '<p>Ein Bild</p>' })
      await textOf(page).click()
      await heading(page).click()
      await expect(page.locator('.rich-text-editor-text h2')).toHaveText('Ein Bild')
    },
    press: (page) => page.getByRole('button', { name: 'Rückgängig' }).click(),
    sees: (page) => expect(page.locator('.rich-text-editor-text p')).toHaveText('Ein Bild'),
    says: '„Überschrift“ ist wieder ausgeschaltet. Hier steht jetzt: Ein Bild',
    line: (page) => page.locator('.toolbar > [role="status"]'),
    isGoneLater: true,
  },
  'that a link stands in the text of an editor': {
    open: async (page) => {
      await openEditor(page, { text: '<p>Ein Bild</p>' })
      await mark(page, 'Bild')
      await page.getByRole('button', { name: 'Verlinken' }).click()
      await page.getByLabel('Adresse der Seite').fill('https://www.w3.org/')
    },
    press: (page) => page.keyboard.press('Enter'),
    sees: (page) => expect(page.locator('.rich-text-editor-text a')).toHaveText('Bild'),
    says: 'Link eingefügt.',
    line: (page) => page.locator('.toolbar > [role="status"]'),
    isGoneLater: true,
  },
  'what is wrong in a dialog, while its field has the focus': {
    open: async (page) => {
      await openAbove(page, sample('dialog', 1), ['dialog'])
      await page.addScriptTag({ content: script('dialog', 1) })
      await page.evaluate(`document.querySelector('dialog').showModal(), adresse.focus()`)
    },
    press: (page) =>
      page.evaluate(`adresse.setAttribute('aria-invalid', 'true')
        document.querySelector('.dialog-title').textContent = 'Fehler: Link einfügen'
        focusDialogError(adresse, 'Fehler: Gib eine Adresse ein.')`),
    sees: (page) => expect(page.locator('dialog')).toHaveAccessibleName('Fehler: Link einfügen'),
    says: 'Fehler: Gib eine Adresse ein.',
    line: (page) => page.locator('dialog [aria-live="assertive"]'),
  },
  'that a session has ended, while its dialog is open': {
    open: async (page) => {
      await openAbove(page, sample('dialog', 2), ['dialog'])
      await page.addScriptTag({ content: `let sessionEnd = Infinity\n${script('dialog', 2)}` })
      await page.evaluate('openDialog(sessionDialog)')
    },
    press: (page) => page.evaluate('showSessionEnd()'),
    sees: (page) => expect(page.getByRole('button', { name: 'Wieder anmelden' })).toBeFocused(),
    says: 'Wir haben dich abgemeldet. Dein Entwurf ist gespeichert.',
    line: (page) => page.locator('dialog [aria-live="assertive"]'),
  },
  'which picture of a Carousel has come': {
    open: (page) => openCarousel(page, CAROUSEL),
    press: (page) => page.getByRole('button', { name: /Nächste/ }).click(),
    sees: (page) => untilAt(page.locator('.carousel'), 2, 3),
    says: 'Zeichnung 2 von 3: Eine Hand zeigt auf einen Tag im Kalender',
  },
  'which slide of the example of the Carousel has come': {
    open: (page) => openExample(page, 'slides'),
    press: (page) => slides(page).getByRole('button', { name: 'Nächste Folie' }).click(),
    sees: (page) => untilAt(slides(page), 2, 13),
    says: /^Folie 2 von 13: ./,
    line: (page) => slides(page).getByRole('status'),
  },
  'how a Data Table is sorted': {
    open: (page) => openDataTable(page),
    press: (page) => sortButton(page, 'Stufe').click(),
    sees: (page) => expect(page.locator('[aria-sort]')).toHaveText('Stufe'),
    says: 'Sortiert nach Stufe, absteigend',
    line: (page) => page.locator('.data-table > [role="status"]'),
    isGoneLater: true,
  },
  'that an entry is deleted, while the focus is elsewhere': {
    open: async (page) => {
      await openFiles(page)
      await page.evaluate('answersAfter = 300')
    },
    press: async (page) => {
      await page.getByRole('button', { name: 'Datei 15 löschen' }).click()
      await page.getByRole('link', { name: 'Datei 3', exact: true }).focus()
      await page.clock.runFor(300)
    },
    sees: (page) => expect(page.getByRole('heading', { name: /Datei 15/ })).toHaveCount(1),
    says: 'Erledigt: Die Datei „Datei 15“ ist gelöscht.',
  },
  'that a password shows now': {
    open: async (page) => {
      await openPassword(page)
      // Without the focus: whoever writes hears after a pause whether anything is missing.
      const field = page.locator('#passwort')
      await field.evaluate((input: HTMLInputElement) => (input.value = 'Regen Tasse Wolke'))
    },
    press: (page) => page.getByRole('button', { name: 'Neues Passwort anzeigen' }).click(),
    sees: (page) => expect(page.locator('#passwort')).toHaveAttribute('type', 'text'),
    says: 'Dein Passwort ist jetzt zu sehen.',
    isGoneLater: true,
  },
  'which password is suggested in the example of the Password Field': {
    open: openPage('password-field'),
    press: (page) => page.locator('.field:has(#passwort-neu) .button-secondary').click(),
    sees: (page) => expect(page.locator('.field:has(#passwort-neu) strong')).toBeVisible(),
    says: /^Speichere dein neues Passwort oder schreib es auf, bevor du weitergehst\. So lautet es, mit großen Anfangsbuchstaben und mit Leerzeichen: (\S+ ){4}\S+$/,
    line: (page) => page.locator('.field:has(#passwort-neu)').getByRole('status'),
    isGoneLater: true,
  },
  'that a password is back that a suggestion has replaced': {
    open: async (page) => {
      await openPassword(page)
      await page.locator('#passwort').evaluate((input: HTMLInputElement) => (input.value = 'Meins'))
      await page.locator('.field-suggestion .button-secondary').click()
      await page.clock.runFor(6000)
    },
    press: (page) => page.getByRole('button', { name: 'Rückgängig machen' }).click(),
    sees: (page) => expect(page.locator('#passwort')).toHaveValue('Meins'),
    says: 'Im Feld steht wieder das Passwort von vorhin.',
    isGoneLater: true,
  },
  'that a list has loaded': {
    open: async (page) => {
      await openWithStyles(
        page,
        `<main>${REGION}<ul id="list"></ul></main><script>${PROGRESS}</script>`,
      )
      await start(page)
      await page.clock.runFor(1000)
    },
    press: async (page) => {
      await page.evaluate(() => {
        document.querySelector('#list')!.innerHTML = '<li>Erster</li><li>Zweiter</li>'
      })
      await finish(page, 'Die Termine sind geladen.')
    },
    sees: (page) => expect(page.getByRole('listitem')).toHaveCount(2),
    says: 'Die Termine sind geladen.',
  },
  'that code has been copied': {
    open: openPage('button'),
    press: async (page) => {
      await page.evaluate(() =>
        Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} } }),
      )
      await page
        .getByRole('button', { name: /^Code kopieren/ })
        .first()
        .click()
    },
    sees: (page) => expect(page.locator('.code-copy-done').first()).toBeVisible(),
    says: 'Code kopiert.',
    line: (page) => page.locator('#manual-status'),
  },
}

/**
 * Notes when words come into a page, and when something opens or closes, except in lines for screen readers. The clock
 * of the page tells the time.
 */
const watch = (page: Page) =>
  page.evaluateHandle(() => {
    const changes: [time: number, words: string][] = []
    const note = (node: Node, words: string) => {
      const element = node instanceof Element ? node : node.parentElement
      if (!element?.closest('[role="status"], [aria-live]'))
        changes.push([performance.now(), words])
    }
    new MutationObserver((records) =>
      records.forEach(({ target }) => note(target, target.textContent!.trim().slice(0, 60))),
    ).observe(document.body, { childList: true, characterData: true, subtree: true })
    addEventListener('beforetoggle', ({ target }) => note(target as Element, 'toggle'), true)
    return changes
  })

/**
 * Checks one place: after the press everything else changes at once, and the sentence comes 150 ms later, into a line
 * that has been empty in between, and leaves it after five seconds where the place says so.
 *
 * @param page - The page.
 * @param place - What people do there.
 */
export async function checkSaidLater(page: Page, place: Place): Promise<void> {
  const { open, press, sees, says, line = () => page.getByRole('status'), isGoneLater } = place
  await page.clock.install()
  await open(page)
  await page.clock.pauseAt(new Date(Date.now() + 3_600_000))
  const changes = await watch(page)
  await press(page)
  await sees(page)
  const now = await page.evaluate(() => performance.now())
  await expect(line(page), 'at once').toBeEmpty()
  await page.clock.runFor(149)
  await expect(line(page), 'after 149 ms').toBeEmpty()
  await page.clock.runFor(1)
  await expect(line(page), 'after 150 ms').toHaveText(says)
  const later = (await changes.jsonValue()).filter(([time]) => time > now)
  expect(later, 'nothing else comes between them').toEqual([])
  if (!isGoneLater) return
  await page.clock.runFor(4999)
  await expect(line(page), 'almost five seconds later').toHaveText(says)
  await page.clock.runFor(1)
  await expect(line(page), 'five seconds later').toBeEmpty()
}
