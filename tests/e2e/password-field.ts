/**
 * What has to work in every engine where a page shows a Password Field (docs/komponenten/password-field.md, D-121), with
 * the HTML and both scripts that the page prints. The eye shows and hides the password, keeps the caret and the marked
 * letters in their places and says in its name, which begins with the label of its field, what a press does; the sign with
 * that name stands beside it, where it covers no button. Each rule gets its check mark as soon as the password meets it and
 * loses it again. What is still missing, screen readers hear once people pause or leave the field, never while they write
 * and each state once. Letters that a system refuses stand as a rule above the field, and one of them brings a line at once,
 * which does not say which one it is. A suggestion is five words, shown in the field and in a sentence, and what it has
 * replaced comes back, step by step. What appears below the field comes into view, but never takes the field from somebody
 * who writes. One press counts once: a double click, also where the page moves under the pointer, and a held Enter key, too.
 * Nobody hears a password that is hidden. Whoever leaves the page finds it hidden when they come back, and gone once it was
 * sent. Nothing moves when the script arrives late, and without JavaScript the buttons are missing. Chromium runs these
 * checks in password-field.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { passwordWords } from '../../docs/.vitepress/theme/password-words'
import { nameSign } from './above-page'
import { bundled } from './bundled-scripts'
import { inkIn } from './ink'
import { tabKey } from './manual-navigation'
import { withLargeText } from './reader-settings'
import { openWithStyles, samples } from './samples'

/**
 * The HTML that the page prints: a new password below its account, a second and a third rule, the line for letters,
 * signing in.
 */
const [NEW, KINDS, ONLY_LETTERS, PROBLEM, SIGN_IN] = samples('komponenten/password-field', 'html')

/** Puts other texts into a sample. Each has to stand there, or a test would look at another field than it says. */
const swap = (html: string, texts: Record<string, string>): string =>
  Object.entries(texts).reduce((result, [old, other]) => {
    if (!result.includes(old)) throw new Error(`The sample does not hold ${old}`)
    return result.replace(old, other)
  }, html)

/** The field for a system that asks for a mixture and takes no umlauts, put together as the page says. */
export const MIXTURE = swap(NEW, {
  'Dein Passwort braucht:': 'Für dein Passwort gilt:',
  'data-least="15"': 'data-least="8"',
  '15&nbsp;Zeichen': '8&nbsp;Zeichen',
  '</ul>': `${KINDS}${ONLY_LETTERS}</ul>`,
  'passwort-hint passwort-laenge':
    'passwort-hint passwort-laenge passwort-arten passwort-buchstaben',
  '<div class="field-suggestion">': `${PROBLEM}<div class="field-suggestion">`,
})

/** Two fields, as where somebody changes a password. */
export const BOTH = `${swap(SIGN_IN.replaceAll('passwort"', 'bisher"'), {
  'Passwort\n': 'Bisheriges Passwort\n',
  '>Passwort anzeigen<': '>Bisheriges Passwort anzeigen<',
})}${NEW}`

/** A plain field of the same form, such as that for an e-mail address. */
const PLAIN = `<div class="field"><label class="field-label" for="name">Dein Name</label>
  <input class="field-input" id="name" aria-required="true" aria-invalid="false"></div>`

/** The three rules of that field in words, as people read and hear them. */
const LENGTH_IN_WORDS = 'mindestens 8 Zeichen'
const KINDS_IN_WORDS =
  'drei dieser vier Arten von Zeichen: große Buchstaben, kleine Buchstaben, Ziffern, andere wie Ausrufezeichen oder Leerzeichen'
const LETTERS_IN_WORDS = 'bei Buchstaben nur A bis Z, kein ä, ö, ü oder ß'

const IS_RIGHT = 'Dein Passwort erfüllt alle Regeln.'

const LETTERS = 'Bei Buchstaben gehen nur A bis Z. Schreib ä, ö, ü und ß als ae, oe, ue und ss.'

/** The sentence below a suggestion. */
const suggestionOf = (password: string): string =>
  `Speichere dein neues Passwort oder schreib es auf, bevor du weitergehst. So lautet es, mit großen Anfangsbuchstaben und mit Leerzeichen: ${password}`

/** The parts of the field for a new password. */
const field = (page: Page): Locator => page.locator('.field:has(#passwort)')
const input = (page: Page): Locator => page.locator('#passwort')
const eye = (page: Page): Locator => field(page).locator('.field-password-button')
const suggest = (page: Page): Locator => field(page).locator('.field-suggestion .button-secondary')
const undo = (page: Page): Locator => field(page).locator('.field-suggestion .button-quiet')
const sentence = (page: Page): Locator => field(page).locator('.field-suggestion > p')
const problem = (page: Page): Locator => field(page).locator('.field-problem')
const line = (page: Page): Locator => field(page).getByRole('status')

const rules = (page: Page): Locator => field(page).locator('.field-rules > li')

/** Which rules have their check mark. */
const met = (page: Page): Promise<boolean[]> =>
  rules(page).evaluateAll((all) => all.map((rule) => rule.hasAttribute('data-met')))

/** What the list says about each rule to people who do not see its mark. */
const states = (page: Page): Promise<string[]> =>
  rules(page).evaluateAll((all) => all.map((rule) => rule.lastElementChild!.textContent!))

/** The words that `aria-describedby` names, as screen readers read them. */
const description = (page: Page): Promise<string> =>
  input(page).evaluate((element) =>
    element
      .getAttribute('aria-describedby')!
      .split(' ')
      .map((id) => document.getElementById(id)!.textContent)
      .join(' ')
      .replace(/\s+/g, ' '),
  )

/** What the field holds, whether people see it, and where the caret and the focus are. */
const state = (page: Page) =>
  input(page).evaluate((element: HTMLInputElement) => ({
    value: element.value,
    shows: element.type === 'text',
    marked: [element.selectionStart, element.selectionEnd],
    hasFocus: element === document.activeElement,
  }))

/**
 * Opens a form with a field on a page of its own, with both scripts of the page.
 *
 * @param page - A page.
 * @param html - The fields of the form.
 * @param more - What else the body holds, such as the style of a reader.
 * @param scripts - The pages whose scripts run.
 */
export async function openPassword(
  page: Page,
  html = NEW,
  more = '',
  scripts = ['password-field'],
): Promise<void> {
  const script = await bundled(...scripts)
  await openWithStyles(
    page,
    `${more}<main class="page-content" style="padding-block: 24px">
      <form class="form" method="post" action="/page-of-a-test?sent">${html}
        <div class="actions"><button class="button">Speichern</button
        ><button class="button-secondary" type="reset">Leeren</button></div>
      </form>
      <p id="below"><a href="/page-of-a-test?other">Andere Seite</a></p>
    </main>${script ? `<script>${script}</script>` : ''}`,
  )
}

/**
 * Opens the same with a clock that the test sets, so that no time passes between two lines of it.
 *
 * @param page - A page that has opened nothing yet.
 * @param html - The fields of the form.
 * @param more - What else the body holds.
 */
async function openStill(page: Page, html = NEW, more = ''): Promise<void> {
  await page.clock.install()
  await openPassword(page, html, more)
  await page.clock.pauseAt(new Date(Date.now() + 3_600_000))
}

/** Lets so much time pass that the next press is a new one. */
const wait = (page: Page): Promise<void> => page.clock.runFor(600)

/** After how many ms screen readers hear something: right after a press, and once people pause for three seconds. */
const AFTER_PRESS = [150, 150]
const AFTER_PAUSE = [3000, 4200]

/** Checks when screen readers hear something, what it is, and that the line is empty again five seconds later. */
async function expectSaid(
  page: Page,
  words: string | RegExp,
  where: string,
  [least, most] = AFTER_PRESS,
): Promise<void> {
  let time = 0
  while (time < most && !(await line(page).textContent())) {
    await page.clock.runFor(50)
    time += 50
  }
  await expect(line(page), where).toHaveText(words)
  expect(time, `${where}: after so many ms`).toBeGreaterThanOrEqual(least)
  await page.clock.runFor(4950)
  await expect(line(page), `${where}: almost five seconds later`).toHaveText(words)
  await page.clock.runFor(50)
  await expect(line(page), `${where}: gone again`).toHaveText('')
}

/**
 * Checks the eye with the mouse, with the keyboard, with a double click and with a key that somebody holds.
 *
 * @param page - A page.
 */
export async function checkEye(page: Page): Promise<void> {
  // This field has no rules, so only the eye says something.
  await openStill(page, SIGN_IN)
  await input(page).click()
  await page.keyboard.type('Regen Tasse')
  expect((await state(page)).shows, 'at first').toBe(false)
  await expect(eye(page)).toHaveAccessibleName('Passwort anzeigen')
  await expect(eye(page).locator('.icon')).toHaveClass('icon icon-show')
  await input(page).evaluate((element: HTMLInputElement) => element.setSelectionRange(3, 6))

  await eye(page).click()
  expect(await state(page), 'the same letters are marked, and the focus stays').toEqual({
    value: 'Regen Tasse',
    shows: true,
    marked: [3, 6],
    hasFocus: true,
  })
  await expect(eye(page)).toHaveAccessibleName('Passwort verbergen')
  await expect(eye(page).locator('.icon')).toHaveClass('icon icon-hide')
  await expectSaid(page, 'Dein Passwort ist jetzt zu sehen.', 'after the eye')
  await page.keyboard.type('al ')
  expect((await state(page)).value, 'whoever writes goes on writing').toBe('Regal Tasse')

  await eye(page).dblclick()
  expect((await state(page)).shows, 'a double click counts once').toBe(false)
  await expect(eye(page)).toHaveAccessibleName('Passwort anzeigen')
  await expectSaid(page, 'Dein Passwort ist jetzt verborgen.', 'after the eye again')

  // The Tab key leads from the field to the eye, and with a key the focus stays there.
  await page.keyboard.press(tabKey(page))
  await expect(eye(page)).toBeFocused()
  await page.keyboard.down('Enter')
  for (let times = 0; times < 5; times++) {
    await wait(page)
    await page.keyboard.down('Enter')
  }
  await page.keyboard.up('Enter')
  expect((await state(page)).shows, 'a held Enter key counts once').toBe(true)
  await wait(page)
  await page.keyboard.press('Space')
  expect((await state(page)).shows, 'the space bar hides it again').toBe(false)
  await page.keyboard.press('Space')
  expect((await state(page)).shows, 'a second press at once does nothing').toBe(false)
  await expect(eye(page)).toBeFocused()
}

/**
 * Checks the marks of the rules and when screen readers hear what is missing.
 *
 * @param page - A page.
 */
export async function checkPasswordRules(page: Page): Promise<void> {
  await openStill(page, MIXTURE)
  const save = page.getByRole('button', { name: 'Speichern' })
  const missing = (count: number) => `Noch nicht erfüllt: bisher ${count}, nötig ${KINDS_IN_WORDS}.`
  expect(await met(page), 'at first').toEqual([false, false, false])
  expect(await states(page), 'nobody has written anything yet').toEqual(['', '', ''])
  const described = await description(page)
  // Who learns of a rule only by breaking it, learns of it too late (3.3.2).
  for (const rule of [LENGTH_IN_WORDS, KINDS_IN_WORDS, LETTERS_IN_WORDS])
    expect(described).toContain(rule)
  await input(page).click()
  await page.keyboard.type('regen')
  expect(await met(page)).toEqual([false, false, true])
  expect(await states(page)).toEqual(['noch nicht erfüllt', 'noch nicht erfüllt', 'erfüllt'])
  await page.keyboard.type('tasse')
  expect(await met(page), 'long enough').toEqual([true, false, true])
  await expect(rules(page).first(), 'in the list, too').toHaveText(`${LENGTH_IN_WORDS}, erfüllt`)
  // NVDA would read the whole description again each time it changes.
  expect(await description(page), 'the description stays as it was').toBe(described)

  // Somebody who writes a letter every two seconds hears nothing in between.
  for (const letter of 'nbrett') {
    await page.clock.runFor(2000)
    await expect(line(page), 'while people write slowly').toHaveText('')
    await page.keyboard.type(letter)
  }
  await expectSaid(page, missing(1), 'after a pause', AFTER_PAUSE)
  await page.clock.runFor(20_000)
  await expect(line(page), 'each state once').toHaveText('')
  await save.focus()
  await page.clock.runFor(150)
  await expect(line(page), 'nor again on leaving the field').toHaveText('')
  await input(page).focus()
  await page.clock.runFor(AFTER_PAUSE[1] + 150)
  await expect(line(page), 'nor on coming back to it').toHaveText('')

  await page.keyboard.press('End')
  await page.keyboard.type(' K')
  expect(await met(page), 'letters of both kinds and a space').toEqual([true, true, true])
  await expectSaid(page, IS_RIGHT, 'everything there', AFTER_PAUSE)
  await page.keyboard.press('Backspace')
  expect(await met(page), 'a mark goes again').toEqual([true, false, true])
  await expect(rules(page).nth(1)).toHaveText(`${KINDS_IN_WORDS}, noch nicht erfüllt`)
  await expectSaid(page, missing(2), 'missing again', AFTER_PAUSE)

  // Programs for speech input change the text without an event that the page could hear.
  await input(page).evaluate((element: HTMLInputElement) => (element.value = 'Regen Tasse 7'))
  await page.clock.runFor(1000)
  expect(await met(page), 'changed without an event').toEqual([true, true, true])

  // Whoever goes on hears what is missing, but not on the way to the eye, nor when only the window loses the focus.
  await input(page).fill('kurz')
  await input(page).evaluate((element) =>
    element.dispatchEvent(new FocusEvent('focusout', { bubbles: true })),
  )
  await page.clock.runFor(150)
  await expect(line(page), 'the window alone').toHaveText('')
  await eye(page).focus()
  await page.clock.runFor(150)
  await expect(line(page), 'toward the eye').toHaveText('')
  await input(page).focus()
  await save.focus()
  await expectSaid(
    page,
    `Noch nicht erfüllt: bisher 4, nötig ${LENGTH_IN_WORDS}; bisher 1, nötig ${KINDS_IN_WORDS}.`,
    'on leaving',
  )
  // And what is right already and was said already, nobody hears again.
  await input(page).fill('Regen Tasse 7')
  await expectSaid(page, IS_RIGHT, 'everything there again', AFTER_PAUSE)
  await save.focus()
  await page.clock.runFor(150)
  await expect(line(page), 'right and known').toHaveText('')

  // Who has taken everything back has done nothing wrong.
  await input(page).fill('')
  expect(await met(page), 'empty again').toEqual([false, false, false])
  expect(await states(page), 'empty again').toEqual(['', '', ''])
  await page.clock.runFor(AFTER_PAUSE[1] + 150)
  await expect(line(page), 'nothing about an empty field').toHaveText('')
}

/**
 * Checks the rule about letters that a system does not take, and the line below the field once somebody has written one.
 *
 * @param page - A page.
 */
export async function checkPasswordLetters(page: Page): Promise<void> {
  await openStill(page, MIXTURE)
  const top = async () => (await suggest(page).boundingBox())!.y
  const before = await top()
  await input(page).click()
  await page.keyboard.type('Gru 7!?-€')
  await expect(problem(page), 'digits, signs and spaces are fine').toBeHidden()
  expect((await met(page))[2], 'and the rule has its mark').toBe(true)
  expect(await top(), 'an empty line takes no room').toBe(before)
  for (const letter of ['ä', 'ß', 'Ö', 'é', 'Ж']) {
    await input(page).fill(`Gru${letter}`)
    await expect(problem(page), `${letter}, and the same words for each`).toHaveText(LETTERS)
    expect((await met(page))[2], `the rule after ${letter}`).toBe(false)
  }
  expect(await top(), 'the line stands above the next button').toBeGreaterThan(before + 20)
  await expectSaid(page, LETTERS, 'after a pause', AFTER_PAUSE)
  await page.keyboard.press('Backspace')
  await expect(problem(page), 'gone with the letter').toBeHidden()
  expect((await met(page))[2]).toBe(true)

  // A system that takes every letter has no such line, and nothing happens there.
  await openPassword(page, NEW)
  await input(page).fill('Grüße an alle Fische')
  expect(await met(page)).toEqual([true])
  await expect(problem(page)).toHaveCount(0)
}

/**
 * Checks what a press on „Passwort vorschlagen“ does, and what ends a suggestion.
 *
 * @param page - A page.
 */
export async function checkSuggestion(page: Page): Promise<void> {
  await openStill(page)
  await page.evaluate(() => {
    const draw = crypto.getRandomValues.bind(crypto)
    Object.assign(window, { draws: 0 })
    crypto.getRandomValues = (numbers) => {
      ;(window as unknown as { draws: number }).draws += 1
      return draw(numbers)
    }
  })
  /** How many words have been drawn since the last time. */
  const draws = () =>
    page.evaluate(() => {
      const all = window as unknown as { draws: number }
      const { draws } = all
      all.draws = 0
      return draws
    })
  const isEmpty = async (where: string) => {
    await expect(sentence(page), where).toBeHidden()
    await expect(sentence(page), where).toBeEmpty()
    await expect(suggest(page), where).toHaveText('Passwort vorschlagen')
  }
  await isEmpty('at first')
  await expect(undo(page), 'at first').toBeHidden()

  await suggest(page).click()
  const { value, shows } = await state(page)
  const words = value.split(' ')
  expect(words, 'five words, as the page says').toHaveLength(5)
  for (const word of words) {
    expect(word[0], `${word} begins with a capital`).toBe(word[0].toUpperCase())
    const isKnown = passwordWords.some((known) => known.toLowerCase() === word.toLowerCase())
    expect(isKnown, `${word} stands in the list`).toBe(true)
  }
  expect(shows, 'the field shows it').toBe(true)
  expect(await met(page), 'it meets the rule').toEqual([true])
  const says = suggestionOf(value)
  await expect(sentence(page)).toHaveText(says)
  await expect(undo(page), 'an empty field is nothing to bring back').toBeHidden()
  // A program that translates the page would change the password in the sentence and not in the field.
  await expect(sentence(page).locator('strong')).toHaveAttribute('translate', 'no')
  await expect(sentence(page).locator('strong')).toHaveText(value)
  await expect(suggest(page)).toHaveText('Anderes vorschlagen')
  await expectSaid(page, says, 'the suggestion')
  // That a suggestion meets the rules is no news, also when somebody goes back into the field.
  await input(page).focus()
  await page.clock.runFor(AFTER_PAUSE[1] + 150)
  await expect(line(page), 'nothing about its rules').toHaveText('')
  await draws()

  await suggest(page).dblclick()
  expect(await draws(), 'a double click makes one suggestion').toBe(5)
  expect((await state(page)).value).not.toBe(value)
  // Another button answers at once, however soon after the first one.
  await eye(page).click()
  expect((await state(page)).shows, 'the eye right after it').toBe(false)
  await expect(sentence(page), 'hidden together with the password').toBeHidden()
  await wait(page)
  await eye(page).click()
  await expect(sentence(page), 'and back with it').toBeVisible()
  await suggest(page).focus()
  await page.keyboard.down('Enter')
  for (let times = 0; times < 4; times++) {
    await wait(page)
    await page.keyboard.down('Enter')
  }
  await page.keyboard.up('Enter')
  expect(await draws(), 'a held Enter key makes one suggestion').toBe(5)

  // A password that somebody changes is another one.
  await input(page).focus()
  await page.keyboard.press('End')
  const { value: suggested } = await state(page)
  await page.keyboard.type('!')
  await isEmpty('after a change')
  expect((await state(page)).value).toBe(`${suggested}!`)
  await wait(page)
  await suggest(page).click()
  await page.clock.runFor(150)
  await expect(line(page)).not.toHaveText('')
  await page.getByRole('button', { name: 'Leeren' }).click()
  await page.clock.runFor(10)
  await isEmpty('after „Leeren“')
  await expect(undo(page), 'nothing to bring back after „Leeren“').toBeHidden()
  expect(await state(page), 'empty and hidden after „Leeren“').toMatchObject({
    value: '',
    shows: false,
  })
  await expect(eye(page)).toHaveAccessibleName('Neues Passwort anzeigen')
  expect(await met(page)).toEqual([false])
  await expect(line(page), 'no password stays in the hidden line').toHaveText('')
}

/**
 * Checks „Rückgängig machen“, with which a password comes back that a suggestion has replaced.
 *
 * @param page - A page.
 */
export async function checkReplacedPassword(page: Page): Promise<void> {
  await openStill(page)
  const own = 'Mein eigenes Wort 7'
  const isBack = 'Im Feld steht wieder das Passwort von vorhin.'
  await input(page).fill(own)
  await suggest(page).click()
  const { value: first } = await state(page)
  expect(first).not.toBe(own)
  await expect(undo(page)).toBeVisible()
  await expectSaid(page, suggestionOf(first), 'the suggestion')

  // Hidden, as it was. A double click goes one step, not two.
  await undo(page).dblclick()
  expect(await state(page), 'the own password').toMatchObject({ value: own, shows: false })
  expect(await met(page)).toEqual([true])
  await expect(eye(page)).toHaveAccessibleName('Neues Passwort anzeigen')
  await expect(sentence(page), 'no sentence about another password').toBeEmpty()
  await expect(suggest(page)).toHaveText('Passwort vorschlagen')
  await expectSaid(page, isBack, 'the own password')

  // And the suggestion again, for somebody who has written it down already, with a key that somebody holds.
  await undo(page).focus()
  await page.keyboard.down('Enter')
  for (let times = 0; times < 4; times++) {
    await wait(page)
    await page.keyboard.down('Enter')
  }
  await page.keyboard.up('Enter')
  expect(await state(page), 'the suggestion').toMatchObject({ value: first, shows: true })
  await expect(sentence(page)).toHaveText(suggestionOf(first))
  await expect(suggest(page)).toHaveText('Anderes vorschlagen')
  await expect(undo(page), 'the button keeps the focus').toBeFocused()

  // Three suggestions one after the other: every press goes one step further back, and the own password is not lost.
  const all = [own, first]
  for (let times = 0; times < 2; times++) {
    await wait(page)
    await suggest(page).click()
    all.push((await state(page)).value)
  }
  expect(new Set(all).size, 'four passwords').toBe(4)
  for (const password of [all[2], all[1], all[0], all[3], all[2]]) {
    await wait(page)
    await undo(page).click()
    expect(await state(page), 'one step back').toMatchObject({
      value: password,
      shows: password !== own,
    })
    const shown = password === own ? '' : suggestionOf(password)
    await expect(sentence(page)).toHaveText(shown)
    await expectSaid(
      page,
      `${isBack} ${shown}`,
      'one step back, with the suggestion that shows again',
    )
  }

  // Who has emptied the field gets back what a suggestion has replaced, and the button with the focus stays.
  await wait(page)
  await input(page).fill('')
  await undo(page).click()
  expect((await state(page)).value).toBe(all[1])
  await expect(undo(page)).toBeVisible()

  // A suggestion that somebody has hidden comes back hidden, and nobody in the same room hears it either.
  await wait(page)
  await eye(page).click()
  await wait(page)
  await suggest(page).click()
  await wait(page)
  await undo(page).click()
  expect(await state(page), 'hidden, as it was').toMatchObject({ value: all[1], shows: false })
  await expect(sentence(page)).toBeHidden()
  await expectSaid(page, isBack, 'nothing of a hidden password')

  // „Leeren“ forgets all of them, or somebody else could bring them back later.
  await page.getByRole('button', { name: 'Leeren' }).click()
  await wait(page)
  await suggest(page).click()
  await expect(undo(page), 'after „Leeren“').toBeHidden()
  const { value: later } = await state(page)
  await wait(page)
  await suggest(page).click()
  for (const password of [later, (await state(page)).value, later]) {
    await wait(page)
    await undo(page).click()
    expect((await state(page)).value, 'only what came after „Leeren“').toBe(password)
  }
}

/**
 * Checks that a double click on „Passwort vorschlagen“ never undoes itself. The first click can bring „Rückgängig machen“
 * under the pointer: the page moves to the sentence below both buttons, or the line about letters goes that stood above
 * them.
 *
 * @param page - A page.
 */
export async function checkDoubleClick(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 560 })
  await openStill(page, MIXTURE, '<div style="block-size: 900px">Davor</div>')
  await page.evaluate(() =>
    document.body.insertAdjacentHTML('beforeend', '<div style="block-size: 900px">Danach</div>'),
  )
  let hits = 0
  for (const own of ['Mein Wort 7', 'Grüner Tee 7'])
    for (let below = 4; below <= 148; below += 24) {
      const where = `„${own}“, the button ${below} px above the edge of the window`
      await page.evaluate(() => document.querySelector('form')!.reset())
      await wait(page)
      await input(page).fill(own)
      const at = await suggest(page).evaluate((button, below) => {
        const { bottom } = button.getBoundingClientRect()
        scrollBy({ top: bottom - innerHeight + below, behavior: 'instant' })
        const { left, top, height } = button.getBoundingClientRect()
        return { x: left + 60, y: top + height / 2 }
      }, below)
      await page.mouse.click(at.x, at.y)
      const { value: suggested } = await state(page)
      expect(suggested, where).not.toBe(own)
      hits += Number(
        await undo(page).evaluate(
          (button, { x, y }) => button.contains(document.elementFromPoint(x, y)),
          at,
        ),
      )
      await page.mouse.click(at.x, at.y)
      expect((await state(page)).value, where).toBe(suggested)
    }
  expect(hits, 'times the second click came down on „Rückgängig machen“').toBeGreaterThan(0)
}

/**
 * Checks that somebody whose field stands at the lower edge of the window sees what appears below it, that it never
 * pushes the field out of a low window while they write there, and that a program that fills in the field does not move
 * the page.
 *
 * @param page - A page.
 */
export async function checkSentencesInView(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 560 })
  await openPassword(page, MIXTURE, '<div style="block-size: 900px">Davor</div>')
  /** Scrolls until a part ends 4 px above the edge of the window. */
  const toEdge = (part: Locator) =>
    part.evaluate((element) =>
      scrollBy({
        top: element.getBoundingClientRect().bottom - innerHeight + 4,
        behavior: 'instant',
      }),
    )
  const isWhole = (part: Locator) =>
    part.evaluate((element) => {
      const { top, bottom } = element.getBoundingClientRect()
      return bottom > top && top >= 0 && bottom <= innerHeight
    })

  await input(page).evaluate((element: HTMLInputElement) => {
    element.value = 'ä'
    element.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await expect(problem(page)).toHaveText(LETTERS)
  expect(await page.evaluate(() => scrollY), 'filled in by a program').toBe(0)

  await input(page).fill('')
  await toEdge(input(page))
  await page.keyboard.type('ä')
  await expect.poll(() => isWhole(problem(page)), 'the line about letters').toBe(true)
  expect(await isWhole(input(page)), 'together with the field').toBe(true)

  await input(page).fill('Mein Wort 7')
  await toEdge(suggest(page))
  await suggest(page).click()
  await expect.poll(() => isWhole(sentence(page)), 'the sentence about the suggestion').toBe(true)
  expect(await isWhole(suggest(page)), 'together with the button').toBe(true)

  // A low window and large text, as on a phone that shows its keyboard: field and line have no room together. On a page
  // that glides to what it shows, a second way would begin before the first one has moved anything.
  const large = await withLargeText(page)
  await page.setViewportSize({ width: 392, height: 400 })
  await openPassword(
    page,
    MIXTURE,
    `${large}<style>html { scroll-behavior: smooth }</style><div style="block-size: 900px">Davor</div>`,
  )
  await toEdge(input(page))
  await input(page).evaluate((element: HTMLInputElement) => element.focus({ preventScroll: true }))
  await page.keyboard.type('Grü')
  await expect(problem(page)).toHaveText(LETTERS)
  // As long as a page glides.
  await page.waitForTimeout(700)
  expect(await isWhole(input(page)), 'the field in which somebody writes').toBe(true)
  expect(await isWhole(problem(page)), 'no room for both').toBe(false)
  // A field keeps its label in view, up to 40 % of the window (field.css). Below it the line has all the room.
  const top = await input(page).evaluate((element) => element.getBoundingClientRect().top)
  expect(top, 'the field as high up as it goes').toBeLessThan(0.41 * 400)
  await input(page).fill('Mein Wort 7')
  await suggest(page).click()
  await expect
    .poll(
      () =>
        sentence(page).evaluate((element) => {
          const { top } = element.getBoundingClientRect()
          return top >= 0 && top < innerHeight / 4
        }),
      'the beginning of a sentence higher than the window',
    )
    .toBe(true)
}

/**
 * Checks what is left of a password when somebody leaves the page and comes back, before and after sending it.
 *
 * @param page - A page.
 */
export async function checkLeavingPassword(page: Page): Promise<void> {
  await openPassword(page)
  /** Leaves the page and comes back to it from the memory of the browser, as all engines tell a page. */
  const leave = () =>
    page.evaluate(() => {
      for (const type of ['pagehide', 'pageshow'])
        window.dispatchEvent(new PageTransitionEvent(type, { persisted: true }))
    })
  await input(page).fill('Regen Tasse Wolke')
  await eye(page).click()
  await leave()
  const { value, shows } = await state(page)
  expect({ value, shows }, 'hidden, but not lost').toEqual({
    value: 'Regen Tasse Wolke',
    shows: false,
  })
  await expect(eye(page)).toHaveAccessibleName('Neues Passwort anzeigen')
  expect(await met(page)).toEqual([true])

  // The browser stores what it gets as the page sends it: a password, never an ordinary text.
  await page.waitForTimeout(600)
  await eye(page).click()
  await page.evaluate(() =>
    document.addEventListener(
      'submit',
      (event) => {
        event.preventDefault()
        const { type, value } = document.querySelector<HTMLInputElement>('#passwort')!
        Object.assign(window, { sent: { type, value } })
      },
      { once: true },
    ),
  )
  await page.getByRole('button', { name: 'Speichern' }).click()
  expect(
    await page.evaluate(() => (window as unknown as { sent: unknown }).sent),
    'hidden and whole as it is sent',
  ).toEqual({ type: 'password', value: 'Regen Tasse Wolke' })
  expect((await state(page)).value, 'a script that finds an error keeps it').toBe(
    'Regen Tasse Wolke',
  )
  await leave()
  expect((await state(page)).value, 'gone once it was sent').toBe('')
  expect(await met(page)).toEqual([false])

  // And so is every password that a suggestion has replaced: the next person at this device gets none of them back.
  await input(page).fill('Mein eigenes Wort 7')
  await suggest(page).click()
  await expect(undo(page)).toBeVisible()
  await page.evaluate(() =>
    document.addEventListener('submit', (event) => event.preventDefault(), { once: true }),
  )
  await page.getByRole('button', { name: 'Speichern' }).click()
  await expect(sentence(page), 'hidden together with the password').toBeHidden()
  await leave()
  expect((await state(page)).value).toBe('')
  await expect(undo(page), 'nothing to bring back').toBeHidden()
  await expect(sentence(page)).toBeEmpty()
  await expect(line(page)).toBeEmpty()
  await page.waitForTimeout(600)

  // The real way: sent, and back.
  await suggest(page).click()
  await page.getByRole('button', { name: 'Speichern' }).click()
  await page.waitForURL('**/page-of-a-test?sent')
  await page.evaluate(() => void setTimeout(() => history.back(), 50))
  await expect
    .poll(() => page.evaluate(() => location.search).catch(() => 'on the way'), 'back')
    .toBe('')
  await expect(field(page)).toHaveAttribute('data-has-script', '')
  await expect(input(page), 'empty after „Zurück“').toHaveValue('')
  await expect(input(page)).toHaveAttribute('type', 'password')
  await expect(sentence(page)).toBeEmpty()
}

/**
 * Checks two fields on one page, as where somebody changes a password.
 *
 * @param page - A page.
 */
export async function checkTwoPasswords(page: Page): Promise<void> {
  await openStill(page, BOTH)
  const before = page.locator('.field:has(#bisher)')
  const said = before.getByRole('status')
  await page.locator('#bisher').fill('alt')
  await input(page).fill('neu')
  // Who goes through the buttons of a page with a screen reader hears their names alone (2.4.6).
  await expect(before.locator('.field-password-button')).toHaveAccessibleName(
    'Bisheriges Passwort anzeigen',
  )
  await expect(eye(page)).toHaveAccessibleName('Neues Passwort anzeigen')
  await before.locator('.field-password-button').click()
  await expect(before.locator('.field-password-button')).toHaveAccessibleName(
    'Bisheriges Passwort verbergen',
  )
  expect((await state(page)).shows, 'only the eye of its own field shows it').toBe(false)
  await expect(page.locator('#bisher')).toHaveAttribute('type', 'text')
  await page.clock.runFor(150)
  await expect(said).toHaveText('Dein Passwort ist jetzt zu sehen.')
  // No sentence stays behind for somebody who reads through the page later.
  await eye(page).click()
  await expect(said, 'the other line is empty at once').toHaveText('')
  await expectSaid(page, 'Dein Passwort ist jetzt zu sehen.', 'the line of this field')
}

/**
 * Checks that a script that arrives late moves nothing and takes up what somebody has written by then.
 *
 * @param page - A page.
 */
export async function checkLatePassword(page: Page): Promise<void> {
  const script = await bundled('password-field')
  await page.clock.install()
  await openWithStyles(
    page,
    `<main class="page-content"><div class="form">${MIXTURE}</div><p id="below">Danach</p></main>`,
  )
  await page.clock.pauseAt(new Date(Date.now() + 3_600_000))
  const places = () =>
    page
      .locator('.field-password, .field-suggestion, #below')
      .evaluateAll((parts) => parts.map((part) => part.getBoundingClientRect().toJSON()))
  await expect(eye(page), 'nobody sees a button that does nothing').toBeHidden()
  await expect(suggest(page)).toBeHidden()
  await input(page).focus()
  await page.keyboard.type('Regen')
  const before = await places()
  await page.addScriptTag({ content: script })
  await expect(eye(page)).toBeVisible()
  await expect(suggest(page)).toBeVisible()
  expect(await places(), 'nothing moves').toEqual(before)
  await page.keyboard.type('tasse')
  expect(await state(page), 'whoever writes goes on writing').toMatchObject({
    value: 'Regentasse',
    hasFocus: true,
  })
  expect(await met(page)).toEqual([true, false, true])
  await expectSaid(
    page,
    // A pattern sees the line breaks of the HTML, which nobody hears.
    /^Noch nicht erfüllt: bisher 2, nötig drei dieser [^;]*\.$/,
    'who was there before the script',
    AFTER_PAUSE,
  )
}

/**
 * Checks where the sign with the name of the eye stands: beside the field in a wide window, where it covers neither the
 * words above nor the button below, and above or below the eye where the field fills the window. It follows a name that
 * changes.
 *
 * @param page - A page.
 */
export async function checkSignOfEye(page: Page): Promise<void> {
  const sign = nameSign(page)
  for (const [direction, width] of [
    ['ltr', 1000],
    ['rtl', 1000],
    ['ltr', 400],
  ] as const) {
    const where = `${direction}, ${width} px`
    await page.setViewportSize({ width, height: 900 })
    await openPassword(page, NEW, `<script>document.dir = '${direction}'</script>`, [
      'tooltip',
      'password-field',
    ])
    await eye(page).hover()
    await expect(sign, where).toHaveText('Neues Passwort anzeigen')
    await eye(page).click()
    await expect(sign, `${where}: after a press`).toHaveText('Neues Passwort verbergen')
    const [target, box, button] = [
      (await eye(page).boundingBox())!,
      (await sign.boundingBox())!,
      (await suggest(page).boundingBox())!,
    ]
    const beside =
      direction === 'ltr' ? box.x - target.x - target.width : target.x - box.x - box.width
    const middle = (part: typeof box) => part.y + part.height / 2
    if (width === 1000) {
      expect(beside, `${where}: px beside the eye`).toBeCloseTo(8, 0)
      expect(Math.abs(middle(box) - middle(target)), `${where}: at its height`).toBeLessThan(1.5)
      expect(box.y + box.height, `${where}: above the button`).toBeLessThanOrEqual(button.y)
    } else {
      const apart = Math.max(box.y - target.y - target.height, target.y - box.y - box.height)
      expect(apart, `${where}: px above or below the eye`).toBeCloseTo(8, 0)
      expect(box.x, `${where}: inside the window`).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width, `${where}: inside the window`).toBeLessThanOrEqual(width)
    }
    await page.mouse.move(2, 2)
    await expect(sign, `${where}: without the pointer`).toHaveCount(0)
  }
}

/**
 * How high the first letter of a shown password is: a capital is high, a full stop is not. On a page that runs from right
 * to left, browsers move the full stops at the end of „WWW....“ to its start unless the field keeps them where somebody has
 * written them.
 */
async function heightAtStart(page: Page): Promise<number> {
  await input(page).fill('WWW....')
  await eye(page).click()
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.mouse.move(1, 1)
  const { x, y, width, height } = (await input(page).boundingBox())!
  const size = (await eye(page).boundingBox())!.width
  const isLeft = await page.evaluate(() => document.dir === 'rtl')
  const part = {
    x: x + (isLeft ? size + 4 : 4),
    y: y + 4,
    width: width - size - 8,
    height: height - 8,
  }
  return (await inkIn(page, part, 6)).height
}

/** The widths at which the field is looked at, with the text size of a reader. */
const WIDTHS = [
  { width: 1280, isLarge: false },
  { width: 320, isLarge: false },
  { width: 360, isLarge: true },
  { width: 320, isLarge: true },
]

/** A notice about the whole form, as wide as its fields. */
const NOTICE = `<div class="notice notice-error"><h2 class="notice-title">
  <span class="notice-label">Fehler<span class="visually-hidden">:</span></span> Das Passwort ließ sich nicht
  speichern</h2><p>Versuch es in ein paar Minuten noch einmal. Was du geschrieben hast, steht noch hier.</p></div>`

/**
 * Checks the room of the eye: a target of 44 px inside the field, at its end, never over the letters, also in text from
 * right to left, where the password still reads as it was written. Everything in the form ends on one edge.
 *
 * @param page - A page.
 * @param index - Which of the widths.
 */
export async function checkRoomOfEye(page: Page, index: number): Promise<void> {
  const { width, isLarge } = WIDTHS[index]
  await page.setViewportSize({ width, height: 900 })
  const style = isLarge ? await withLargeText(page) : ''
  for (const direction of ['ltr', 'rtl']) {
    const where = `${width} px${isLarge ? ' with 200 % text' : ''}, ${direction}`
    await openPassword(
      page,
      `${NOTICE}${PLAIN}${BOTH}`,
      `${style}<script>document.dir = '${direction}'</script>`,
    )
    for (const part of await page.locator('.field-password').all()) {
      const box = await part.evaluate((element) => {
        const [input, eye] = [...element.children].map((child) => child.getBoundingClientRect())
        const style = getComputedStyle(element.firstElementChild!)
        const isLeft = style.direction === 'rtl'
        return {
          width: eye.width,
          height: eye.height,
          above: eye.top - input.top,
          below: input.bottom - eye.bottom,
          atEnd: isLeft ? eye.left - input.left : input.right - eye.right,
          room: parseFloat(style.paddingInlineEnd) + parseFloat(style.borderInlineEndWidth),
          // As wide as the text of the page, which a plain paragraph behind the form shows.
          column: document.querySelector('#below')!.getBoundingClientRect().width,
          input: input.width,
        }
      })
      const seen = `${where}: ${JSON.stringify(box)}`
      expect(Math.min(box.width, box.height), seen).toBeGreaterThanOrEqual(43.9)
      expect(Math.abs(box.width - box.height), `a circle, ${seen}`).toBeLessThan(0.1)
      for (const edge of [box.above, box.below, box.atEnd])
        expect(edge, `inside the frame, ${seen}`).toBeGreaterThan(1.9)
      expect(box.atEnd, `at the end, ${seen}`).toBeLessThan(2.1)
      // 4 px before the target, whose tint and ring end 2 px inside it.
      expect(box.room, `the letters end before it, ${seen}`).toBeGreaterThanOrEqual(
        box.width + box.atEnd + 3.9,
      )
      const most = isLarge ? 864 : 432
      expect(box.input, seen).toBeCloseTo(Math.min(most, box.column), 0)
    }
    // All fields of the form in which people write one line end on one edge, and so does a notice.
    const ends = await page
      .locator('input.field-input:not([readonly]), .form > .notice')
      .evaluateAll((parts) =>
        parts.map((part) =>
          Math.round(part.getBoundingClientRect()[document.dir === 'rtl' ? 'left' : 'right']),
        ),
      )
    expect(ends.length).toBe(4)
    expect(new Set(ends).size, `${where}: ${ends}`).toBe(1)
    expect(
      await heightAtStart(page),
      `${where}: a letter stands before the full stops`,
    ).toBeGreaterThan(8)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      `${where}: no wider than the window`,
    ).toBeLessThanOrEqual(0)
  }
}

/** How many widths there are. */
export const ROOMS = WIDTHS.length
