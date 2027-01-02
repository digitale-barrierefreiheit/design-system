/**
 * What a Rich Text Editor has to do in every engine (docs/komponenten/rich-text-editor.md, D-109), with the field, the
 * dialog and the scripts that its page prints, bundled as for a website, and with the example that people can use: the
 * editor takes the place of its text area and keeps its name, its description and its place in the form; every button
 * does what the page says and tells screen readers what „Rückgängig“ has changed; each marked paragraph becomes an entry
 * of one list; marked words stay marked, and in view, while somebody goes to the buttons; the keys that the page names
 * work and no others; nothing turns into something else while people write; the dialog makes, changes and removes a
 * link; the bar stays in view only where it leaves room, and never covers the line with the caret; what somebody has
 * written is there again after „Zurück“; and all of this in every form of the bar, with words, symbols or both on its
 * buttons. What people paste stands in rich-text-editor-paste.ts.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, type Locator, type Page } from '@playwright/test'
import { DIALOG_OPENS, DOUBLE_CLICK, hold, nameSign } from './above-page'
import { bundled } from './bundled-scripts'
import { tabKey } from './manual-navigation'
import { openWithStyles, pictures, samples, untilScriptsHaveRun } from './samples'
import { ICONS, inLook, pressFromOutside, withLabels, type Labels, type Look } from './toolbar'

/** The field, the dialog and an entry of the list with a symbol, which the page prints as HTML. */
export const [FIELD, DIALOG, ENTRY] = samples('komponenten/rich-text-editor', 'html')

/**
 * The pictures of the page: the editor, one with every button, one with symbols in one frame, the dialog above it, the
 * caret in a heading, an editor after an error, a long text that somebody has scrolled, the questions about a text, the
 * sides of a comparison.
 */
export const [EDITOR, MORE, FRAMED, WINDOW, HEADING, ERROR, SCROLLED, QUESTIONS, SIDES] = pictures(
  'komponenten/rich-text-editor',
)

/** The pages whose scripts stand in one file with that of the editor. */
export const PAGES = ['toggle-button', 'popover', 'toolbar', 'dialog', 'rich-text-editor']

/** The field with both buttons that a website can add, as the page says it. */
export const FIELD_WITH_MORE = FIELD.replace(
  /(data-command="heading">\s*Überschrift\s*<\/label>)([\s\S]*?id="fett-grund">[\s\S]*?<\/div>)/,
  (_, heading, bold) =>
    `${heading}<label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" data-command="subheading">Unterüberschrift</label><div class="popover popover-reason" popover id="unter-grund">Über diesem Absatz fehlt noch eine Überschrift.</div>${bold}<label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" data-command="english">Englisch</label>`,
)

/** What the buttons of the bar can show. */
export const LABELS = ['words', 'symbols', 'both'] as const

/** Every form of the bar, and what its buttons can show. */
export const FORMS = LABELS.flatMap((labels) =>
  (['separate', 'in-blocks', 'in-frame'] as const).map((look) => ({ look, labels })),
)

/**
 * A field with its bar in another form, as the page says it: with symbols alone the list below the text names them, and
 * one key only that leads back, because the Escape key closes the name of a symbol first.
 */
export function inForm(field: string, look: Look, labels: Labels): string {
  const html = inLook(withLabels(field, labels), look)
  if (labels !== 'symbols') return html
  const [effect] = /<dt>[^]*<\/dt>/.exec(ENTRY)!
  return html
    .replace('>Tastenkürzel<', '>Symbole und Tastenkürzel<')
    .replace('<dd>Alt+F10 oder Escape-Taste</dd>', '<dd>Alt+F10</dd>')
    .replace(/<dt>([^<]+)<\/dt>/g, (whole, word) =>
      ICONS[word]
        ? effect.replace('icon-undo', `icon-${ICONS[word]}`).replace('Rückgängig', word)
        : whole,
    )
}

/** What stands around an editor in a page of a test. */
interface Setting {
  /** The text at the start, as HTML. */
  text?: string
  /** The field, as the page prints it unless a test needs another one. */
  field?: string
  /** What stands above the form, such as a bar of the website, and below it. */
  before?: string
  after?: string
  /** Whether the script comes, and how. */
  script?: string
}

/** Puts a text into the text area of a field, as a server writes it. */
export const withText = (field: string, text: string): string =>
  field.replace(
    /(<textarea[^>]*>)[^<]*/,
    (_, start) => start + text.replaceAll('&', '&amp;').replaceAll('<', '&lt;'),
  )

/** An editor in a form, as people get it. */
export async function openEditor(page: Page, setting: Setting = {}): Promise<void> {
  const { text = '', field = FIELD, before = '', after = '' } = setting
  const script = setting.script ?? `<script>${await bundled(...PAGES)}</script>`
  await openWithStyles(
    page,
    `${before}<main class="page-content" style="padding-block: 32px">
      <form class="form" action="/gespeichert" novalidate>${withText(field, text)}
        <div class="actions"><button class="button">Speichern</button><button class="button-secondary" type="reset">Leeren</button></div>
      </form>${after}${DIALOG}
    </main>${script}`,
  )
}

/**
 * Moves the clock forward by which the scripts of a dialog and a popover know a double click. Everything else goes on in
 * its own time.
 */
const skip = (page: Page, time: number): Promise<void> =>
  page.evaluate((time) => {
    const now = performance.now.bind(performance)
    performance.now = () => now() + time
  }, time)

/** The text in which people write, once the script has made it. */
export const textOf = (page: Page): Locator => page.locator('.rich-text-editor-text')

/** What the form sends. */
export const sentText = (page: Page): Promise<string> =>
  page.locator('.rich-text-editor > textarea').first().inputValue()

/** A button of the bar by its word. A click does not wait until it is available, because a gray one answers too. */
const press = (page: Page, word: string): Promise<void> =>
  page
    .locator('.toolbar-group > :is(button, label)')
    .filter({ hasText: new RegExp(`^\\s*${word}\\s*$`) })
    .click({ force: true })

/** The input or the button itself, which says whether it is on or available. */
const control = (page: Page, command: string): Locator =>
  page.locator(`.toolbar [data-command="${command}"]`)

/** The line that only screen readers hear. */
export const heard = (page: Page): Locator => page.locator('.toolbar > [role="status"]')

/** Where some words of the text stand in the window. */
async function placeOf(page: Page, words: string): Promise<{ x: number; y: number }> {
  return textOf(page)
    .first()
    .evaluate((element, words) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const node = walker.currentNode as Text
        const start = node.data.indexOf(words)
        if (start < 0) continue
        const range = document.createRange()
        range.setStart(node, start)
        range.setEnd(node, start + words.length)
        const { left, top, width, height } = range.getBoundingClientRect()
        return { x: left + width / 2, y: top + height / 2 }
      }
      throw new Error(`„${words}“ does not stand in the text`)
    }, words)
}

/** Sets the caret into a word, as people do it. */
export async function clickInto(page: Page, word: string): Promise<void> {
  const { x, y } = await placeOf(page, word)
  await page.mouse.click(x, y)
  await expect(textOf(page).first()).toBeFocused()
  await settled(page)
}

/**
 * Waits as long as nobody is quicker. The editor compares its selection with that of the page for a moment after a click
 * and takes back what a key has changed by then, and the script of the Toolbar tells a press by the keyboard from one
 * by an assistive program in the moment after the focus has moved.
 */
export const settled = (page: Page): Promise<void> => page.waitForTimeout(250)

/** Marks a word with a double click. */
export async function mark(page: Page, word: string): Promise<void> {
  const { x, y } = await placeOf(page, word)
  await page.mouse.dblclick(x, y)
  await expect.poll(() => marked(page), 'marked').toBe(word)
  await settled(page)
}

/** The marked words of the text, whatever has the focus. */
export const marked = (page: Page): Promise<string> =>
  textOf(page)
    .first()
    .evaluate((element) => {
      const { state } = (element as unknown as { editor: { state: any } }).editor
      return state.doc.textBetween(state.selection.from, state.selection.to, ' ')
    })

/** Sets the caret at the bar in words such as „|zwei“ or „zwei|“, or marks everything between two such places. */
export async function select(page: Page, from: string, to = from): Promise<void> {
  await textOf(page).evaluate(
    (element, places) => {
      const { editor } = element as unknown as { editor: any }
      const [start, end] = places.map((place) => {
        const words = place.replace('|', '')
        let found = 0
        editor.state.doc.descendants((node: any, position: number) => {
          const index = node.isText ? node.text.indexOf(words) : -1
          if (index >= 0) found = position + index + place.indexOf('|')
        })
        return found
      })
      editor.view.focus()
      editor.commands.setTextSelection({ from: start, to: end })
    },
    [from, to],
  )
  await settled(page)
}

/** Goes on at the end of the text, as somebody who writes there. */
async function goToEnd(page: Page): Promise<void> {
  await textOf(page).evaluate((element) => {
    ;(element as any).editor.commands.focus('end')
  })
  await settled(page)
}

/** Which toggle buttons are on, and which buttons are not available, by their commands. */
const readBar = (page: Page) =>
  page.locator('.toolbar').evaluate((bar) => {
    const names = (selector: string) =>
      [...bar.querySelectorAll<HTMLElement>(selector)].map(({ dataset }) => dataset.command)
    return { on: names('input:checked'), gray: names('[aria-disabled="true"]') }
  })

/** What has the focus: the text, a word of the bar, or the `id` of a field. */
const focused = (page: Page): Promise<string> =>
  page.evaluate(() => {
    const element = document.activeElement!
    if (element.matches('.rich-text-editor-text')) return 'text'
    const words = element.closest('label') ?? element
    return element.id || words.textContent.trim()
  })

/**
 * The editor takes the place of the text area: with its name, its description and its state, and the text area sends
 * what somebody has written, tells other scripts of every change and gives back what a form begins with.
 *
 * @param page - The page.
 */
export async function checkEditorField(page: Page): Promise<void> {
  await openEditor(page, { text: '<p>Jedes Bild braucht einen Text.</p>' })
  const text = textOf(page)
  await expect(text).toHaveRole('textbox')
  await expect(text).toHaveAccessibleName('Text des Beitrags')
  await expect(text).toHaveAccessibleDescription('Gib jedem Abschnitt eine Überschrift.')
  for (const [name, value] of [
    ['id', 'beitrag'],
    ['aria-multiline', 'true'],
    ['aria-required', 'true'],
    ['aria-invalid', 'false'],
  ])
    await expect(text).toHaveAttribute(name, value)
  await expect(page.locator('.rich-text-editor > textarea')).toBeHidden()
  await expect(text).toHaveText('Jedes Bild braucht einen Text.')
  await expect(page.locator('[id="beitrag"]'), 'one element with this id').toHaveCount(1)
  // The library brings styles along, which a strict security policy would not allow, and ours are enough.
  await expect(page.locator('style')).toHaveCount(0)

  await page.evaluate(() => {
    const changes: string[] = []
    Object.assign(window, { changes })
    document.addEventListener('input', ({ target }) => {
      if (target instanceof HTMLTextAreaElement) changes.push(target.value)
    })
  })
  await page.locator('.field-label').first().click()
  await expect(text).toBeFocused()
  await page.keyboard.type('Ja!')
  expect(await page.evaluate('changes')).toEqual([
    '<p>JJedes Bild braucht einen Text.</p>',
    '<p>JaJedes Bild braucht einen Text.</p>',
    '<p>Ja!Jedes Bild braucht einen Text.</p>',
  ])
  const sent = () =>
    page.evaluate(() => new FormData(document.querySelector('form')!).get('beitrag'))
  expect(await sent()).toBe('<p>Ja!Jedes Bild braucht einen Text.</p>')

  // Nothing but an empty line is no text: the server can ask for one.
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.press('Backspace')
  expect(await sent()).toBe('')

  await page.getByRole('button', { name: 'Leeren' }).click()
  await expect(text).toHaveText('Jedes Bild braucht einen Text.')
  expect(await sent()).toBe('<p>Jedes Bild braucht einen Text.</p>')
  // What the form begins with is no step that somebody has made.
  expect((await readBar(page)).gray).toContain('redo')

  // A text from another program can hold every level. The title of the page has the first one, and there are only two.
  await openEditor(page, { text: '<h1>Eins</h1><h2>Zwei</h2><h3>Drei</h3><h5>Fünf</h5>' })
  await expect(text.locator('> h2')).toHaveText(['Eins'])
  await expect(text.locator('> h3')).toHaveText(['Zwei', 'Drei', 'Fünf'])
}

/** What each button makes out of the second of three paragraphs, or of the word „Bild“ in it. */
const EFFECTS: { word: string; command: string; html: string; marks?: string }[] = [
  { word: 'Überschrift', command: 'heading', html: '<h2>Ein Bild</h2>' },
  { word: 'Unterüberschrift', command: 'subheading', html: '<h3>Ein Bild</h3>' },
  { word: 'Fett', command: 'bold', html: '<p>Ein <strong>Bild</strong></p>', marks: 'Bild' },
  {
    word: 'Englisch',
    command: 'english',
    html: '<p>Ein <span lang="en">Bild</span></p>',
    marks: 'Bild',
  },
  { word: 'Liste', command: 'list', html: '<ul><li><p>Ein Bild</p></li></ul>' },
  { word: 'Nummerierung', command: 'numbers', html: '<ol><li><p>Ein Bild</p></li></ol>' },
]

/**
 * Every button does what the page says, a second press takes it back, and so does „Rückgängig“, which says what has
 * changed. The focus stays in the text.
 *
 * @param page - The page.
 */
export async function checkEditorButtons(page: Page): Promise<void> {
  const around = (html: string) => `<h2>Titel</h2>${html}<p>Ende</p>`
  const plain = around('<p>Ein Bild</p>')
  for (const { word, command, html, marks } of EFFECTS) {
    await openEditor(page, { text: plain, field: FIELD_WITH_MORE })
    if (marks) await mark(page, marks)
    else await clickInto(page, 'Bild')
    await expect(control(page, command), word).not.toBeChecked()
    await expect(control(page, 'undo')).toHaveAttribute('aria-disabled', 'true')

    await press(page, word)
    await expect(control(page, command), word).toBeChecked()
    expect(await sentText(page), word).toBe(around(html))
    await expect(textOf(page), word).toBeFocused()
    await expect(heard(page), word).toHaveText(`„${word}“ ist eingeschaltet.`)

    await press(page, word)
    await expect(control(page, command), word).not.toBeChecked()
    expect(await sentText(page), `${word} again`).toBe(plain)

    await press(page, word)
    await press(page, 'Rückgängig')
    await expect(control(page, command), word).not.toBeChecked()
    expect(await sentText(page), `${word} and „Rückgängig“`).toBe(plain)
    await expect(heard(page), word).toHaveText(
      `„${word}“ ist wieder ausgeschaltet. Hier steht jetzt: Ein Bild`,
    )
    await press(page, 'Wiederholen')
    expect(await sentText(page), `${word} and „Wiederholen“`).toBe(around(html))
    await expect(heard(page), word).toHaveText(
      `„${word}“ ist wieder eingeschaltet. Hier steht jetzt: Ein Bild`,
    )
    await expect(textOf(page), word).toBeFocused()
  }
}

/**
 * Buttons that change the kind of a paragraph work together: one kind takes the place of another, a heading is always
 * bold and says so, and a level below it needs one above.
 *
 * @param page - The page.
 */
export async function checkEditorKinds(page: Page): Promise<void> {
  await openEditor(page, {
    text: '<p>Anfang</p><p>Ein <strong>Bild</strong></p><p>Ende</p>',
    field: FIELD_WITH_MORE,
  })
  await clickInto(page, 'Ende')
  await press(page, 'Liste')
  expect(await sentText(page)).toContain('<ul><li><p>Ende</p></li></ul>')
  await press(page, 'Nummerierung')
  expect(await sentText(page)).toContain('<ol><li><p>Ende</p></li></ol>')
  expect(await readBar(page)).toMatchObject({ on: ['numbers'] })
  await press(page, 'Überschrift')
  expect(await sentText(page)).toContain('<h2>Ende</h2>')
  expect(await readBar(page), 'a heading is always bold').toEqual({
    on: ['heading', 'bold'],
    gray: ['redo', 'subheading', 'bold'],
  })
  await press(page, 'Fett')
  await expect(page.locator('.popover-reason:popover-open')).toHaveText(
    'Überschriften sind immer fett.',
  )
  await expect(heard(page)).toHaveText('Überschriften sind immer fett.')
  await expect(textOf(page)).toBeFocused()
  await expect(control(page, 'bold')).toBeChecked()
  await page.keyboard.press('Escape')
  await expect(page.locator('.popover-reason:popover-open')).toHaveCount(0)
  await expect(textOf(page)).toBeFocused()

  // Bold words lose their mark as they become a heading, and a paragraph above every heading has no level below one.
  await skip(page, DOUBLE_CLICK)
  await clickInto(page, 'Anfang')
  expect((await readBar(page)).gray).toContain('subheading')
  await press(page, 'Unterüberschrift')
  await expect(page.locator('.popover-reason:popover-open')).toHaveText(
    'Über diesem Absatz fehlt noch eine Überschrift.',
  )
  expect(await sentText(page)).toContain('<p>Anfang</p>')
  await page.keyboard.press('Escape')
  await skip(page, DOUBLE_CLICK)
  await clickInto(page, 'Bild')
  await press(page, 'Überschrift')
  expect(await sentText(page)).toContain('<h2>Ein Bild</h2>')
  await clickInto(page, 'Ende')
  expect((await readBar(page)).gray, 'below a heading').not.toContain('subheading')
  await press(page, 'Unterüberschrift')
  expect(await sentText(page)).toBe('<p>Anfang</p><h2>Ein Bild</h2><h3>Ende</h3>')

  // Whatever is marked becomes one kind, and what „Rückgängig“ says names what is on again.
  await openEditor(page, { text: TWO_LISTS })
  await select(page, '|drei', 'vier|')
  await press(page, 'Überschrift')
  expect(await sentText(page)).toContain('</ol><h2>drei</h2><h2>vier</h2><ul><li><p>fünf</p></li>')
  await clickInto(page, 'fünf')
  await press(page, 'Überschrift')
  await press(page, 'Rückgängig')
  await expect(heard(page)).toHaveText('„Liste“ ist wieder eingeschaltet. Hier steht jetzt: fünf')

  // Of a long paragraph the first words are enough, and none of them is cut.
  const first = 'Eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf'
  await openEditor(page, { text: `<p>${first} dreizehn</p>` })
  await clickInto(page, 'drei')
  await press(page, 'Liste')
  await press(page, 'Rückgängig')
  await expect(heard(page)).toHaveText(
    `„Liste“ ist wieder ausgeschaltet. Hier steht jetzt: ${first}`,
  )

  // A level below one that is gone can still be switched off.
  await openEditor(page, { text: '<h3>Teil</h3><p>Ende</p>', field: FIELD_WITH_MORE })
  await clickInto(page, 'Teil')
  const { on, gray } = await readBar(page)
  expect(on).toContain('subheading')
  expect(gray).not.toContain('subheading')
  await press(page, 'Unterüberschrift')
  expect(await sentText(page)).toBe('<p>Teil</p><p>Ende</p>')

  // Without a button of its own that level counts as a heading like the other one.
  await openEditor(page, { text: '<h2>Titel</h2><h3>Teil</h3><p>Ende</p>' })
  await clickInto(page, 'Teil')
  expect(await readBar(page)).toEqual({ on: ['heading', 'bold'], gray: ['undo', 'redo', 'bold'] })
  await press(page, 'Überschrift')
  expect(await sentText(page)).toBe('<h2>Titel</h2><p>Teil</p><p>Ende</p>')

  // Words of another language are not English, and those of one country are.
  const parts = ['<span lang="en-GB">Colour</span>', '<span lang="fr">Rendezvous</span>']
  await openEditor(page, { text: `<p>Ein ${parts.join(' und ')}</p>`, field: FIELD_WITH_MORE })
  await clickInto(page, 'Colour')
  await expect(control(page, 'english')).toBeChecked()
  await mark(page, 'Rendezvous')
  await expect(control(page, 'english')).not.toBeChecked()
  await press(page, 'Englisch')
  await expect(control(page, 'english')).toBeChecked()
  expect(await sentText(page)).toBe(`<p>Ein ${parts.join(' und ').replace('"fr"', '"en"')}</p>`)
}

/**
 * „Rückgängig“ and „Wiederholen“ lead to the place that they have changed, also in a long text in which somebody has
 * gone on elsewhere, and say what stands there now. What is marked there stays marked.
 *
 * @param page - The page.
 */
export async function checkEditorUndo(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 700 })
  const { keyboard } = page
  /** Presses a key at the end of the text and expects people at the paragraph that begins with these words. */
  const expectThere = async (key: 'z' | 'y', says: string, there: string): Promise<void> => {
    await goToEnd(page)
    await keyboard.press(`ControlOrMeta+${key}`)
    await expect(heard(page)).toHaveText(says)
    const paragraph = await textOf(page).evaluate(
      (element) => (element as any).editor.state.selection.$head.parent.textContent as string,
    )
    expect(paragraph.slice(0, there.length), says).toBe(there)
    await expectCaretInView(page, says)
  }

  const link = '<a href="https://www.w3.org/">das W3C</a>'
  const words = 'Ein Alternativtext beschreibt ein Bild für Menschen, die es'
  await openEditor(page, { text: `<p>Mehr weiß ${link}.</p>${LONG_TEXT}` })
  await select(page, '|Absatz 3.')
  await press(page, 'Liste')
  const third = `Hier steht jetzt: Absatz 3. ${words} nicht`
  await expectThere('z', `„Liste“ ist wieder ausgeschaltet. ${third}`, 'Absatz 3.')
  await expectThere('y', `„Liste“ ist wieder eingeschaltet. ${third}`, 'Absatz 3.')

  // Where the words are others, they say enough.
  await select(page, '|Absatz 9.')
  await keyboard.type('Neu: ')
  await expectThere('z', `Hier steht jetzt: Absatz 9. ${words} nicht`, 'Absatz 9.')
  await expectThere('y', `Hier steht jetzt: Neu: Absatz 9. ${words}`, 'Neu: Absatz 9.')

  await select(page, 'das |W3C')
  await openLinkDialog(page)
  await page.getByRole('button', { name: 'Link entfernen' }).click()
  const first = 'Hier steht jetzt: Mehr weiß das W3C.'
  await expectThere('z', `Der Link ist wieder da. ${first}`, 'Mehr weiß')
  await expectThere('y', `Der Link ist wieder weg. ${first}`, 'Mehr weiß')

  // Of two equal words one goes, and nothing says which.
  await openEditor(page, { text: '<p>Brot und und Salz</p><p>Ende</p>' })
  await select(page, 'Brot und| und Salz', 'Brot und und| Salz')
  await keyboard.press('Backspace')
  expect(await sentText(page)).toBe('<p>Brot und Salz</p><p>Ende</p>')
  await expectThere('z', 'Hier steht jetzt: Brot und und Salz', 'Brot und und Salz')
  await expectThere('y', 'Hier steht jetzt: Brot und Salz', 'Brot und Salz')
  const before = await textOf(page).evaluate((element) => {
    const { $head } = (element as any).editor.state.selection
    return $head.parent.textBetween(0, $head.parentOffset) as string
  })
  expect(before, 'the caret stands where the word is missing').toBe('Brot und ')

  // Words that come back bring their look along. Nobody has switched anything.
  const looks = '<strong>altes</strong> <a href="https://www.w3.org/">Bild</a>'
  await openEditor(page, { text: `<p>Ein ${looks}</p><p>Ende</p>` })
  for (const word of ['altes', 'Bild']) {
    await mark(page, word)
    await keyboard.press('Backspace')
    await expectThere('z', 'Hier steht jetzt: Ein altes Bild', 'Ein altes Bild')
  }

  await mark(page, 'Ende')
  await press(page, 'Fett')
  for (const key of ['z', 'y']) {
    await keyboard.press(`ControlOrMeta+${key}`)
    expect(await marked(page), `after the key ${key}`).toBe('Ende')
  }

  // In a long paragraph the words around the change, or both steps would sound the same.
  const long = Array.from({ length: 30 }, (_, index) => `Wort${index + 1}`)
  await openEditor(page, { text: `<p>${long.join(' ')}</p><p>Ende</p>` })
  await select(page, 'Wort20|')
  await keyboard.type('x')
  const around = `Hier steht jetzt: ${long.slice(16, 28).join(' ')}`
  await expectThere('z', around, 'Wort1 ')
  await expectThere('y', around.replace('Wort20', 'Wort20x'), 'Wort1 ')
  // Near its beginning they begin there.
  await select(page, 'Wort6|')
  await keyboard.type('x')
  await expectThere('z', `Hier steht jetzt: ${long.slice(0, 12).join(' ')}`, 'Wort1 ')
  await expectThere('z', around, 'Wort1 ')
  await expectThere('y', around.replace('Wort20', 'Wort20x'), 'Wort1 ')
  // The browser can take back something itself, from its menu or by a gesture. Our button does it then, too.
  for (const [inputType, says] of [
    ['historyUndo', around],
    ['historyRedo', around.replace('Wort20', 'Wort20x')],
  ]) {
    await textOf(page).evaluate((element, inputType) => {
      const type = { bubbles: true, cancelable: true, inputType }
      element.dispatchEvent(new InputEvent('beforeinput', type))
    }, inputType)
    await expect(heard(page), inputType).toHaveText(says)
  }

  // The same words with another address
  await openEditor(page, { text: '<p>Ein <a href="/alt">Bild</a></p><p>Ende</p>' })
  await clickInto(page, 'Bild')
  await openLinkDialog(page)
  await page.getByLabel(ADDRESS).fill('/neu')
  await keyboard.press('Enter')
  await expectThere('z', 'Der Link führt wieder zu /alt. Hier steht jetzt: Ein Bild', 'Ein Bild')
  await expectThere('y', 'Der Link führt wieder zu /neu. Hier steht jetzt: Ein Bild', 'Ein Bild')
}

/** A page as in the frame of an app: only its main part scrolls, below a header and above a free strip. */
const SCROLLING_PART =
  '<style>html, body { block-size: 100%; margin: 0; overflow: hidden } body { display: grid; grid-template-rows: 64px minmax(0, 1fr) 48px } main { overflow: auto; box-sizing: border-box }</style><header style="background: gray"></header>'

/** Where the bar stands as somebody presses one of its first two buttons, and with what they go on afterwards. */
interface Held {
  word?: 'Rückgängig' | 'Wiederholen'
  width: number
  height: number
  /** How far the bar stands below the upper edge of the window. */
  at?: number
  /** What stands before the page, such as styles with which only a part of it scrolls. */
  before?: string
  /** Whether a line of the text has room below the bar. */
  hasRoom?: boolean
  goOn?: (page: Page) => Promise<unknown>
}

/** Presses a button three times at the same place of the window. */
async function pressAgain(page: Page, way: 'a pointer' | 'the keyboard', held: Held) {
  const { word = 'Rückgängig', width, height, at = 40, before, hasRoom = true, goOn } = held
  const isBack = word === 'Rückgängig'
  const { keyboard, mouse } = page
  const bar = page.locator('.toolbar')
  const button = page.getByRole('button', { name: word })
  const readTop = () => bar.evaluate((element) => Math.round(element.getBoundingClientRect().top))
  const isHeld = () =>
    bar.evaluate((element) => Boolean((element as HTMLElement).style.insetBlockStart))
  const name = `${word} with ${way}, ${width} × ${height}, the bar at ${at} px`
  await page.setViewportSize({ width, height })
  await openEditor(page, { text: LONG_TEXT, before })
  const steps = ['Absatz 24.', 'Absatz 2.', 'Absatz 21.']
  for (const words of steps) {
    await select(page, `|${words}`, `${words}|`)
    await keyboard.press('ControlOrMeta+b')
  }
  if (!isBack) for (const _ of steps) await keyboard.press('ControlOrMeta+z')
  let top = NaN
  await expect(async () => {
    await bar.evaluate((element, at) => {
      const box = element.parentElement!
      for (const part of [document.scrollingElement!, element.closest('main')!])
        part.scrollBy({ top: box.getBoundingClientRect().top - at, behavior: 'instant' })
    }, at)
    await settled(page)
    top = await readTop()
    expect(Math.abs(top - at), name).toBeLessThan(2)
  }).toPass({ timeout: 5000 })
  const { x, y } = (await button.boundingBox())!
  if (way === 'the keyboard') {
    await button.focus()
    // The script of the Toolbar takes a press right after the focus has come for one by an assistive program.
    await settled(page)
  }
  for (const words of isBack ? steps.reverse() : steps) {
    if (way === 'a pointer') await mouse.click(x + 20, y + 20)
    else await keyboard.press('Enter')
    // At once, also on a website that scrolls smoothly otherwise.
    const caret = await readCaret(page)
    const bold = textOf(page).locator('strong', { hasText: words })
    await expect(bold, name).toHaveCount(isBack ? 0 : 1)
    // „Wiederholen“ marks them only where they were marked as somebody took them back. The caret is there every time.
    if (isBack) expect(await marked(page), name).toBe(words)
    else expect(Math.abs((await bold.boundingBox())!.y - caret.top), name).toBeLessThan(8)
    await settled(page)
    // A bar half out of the window comes into it as a whole and is still under the pointer.
    expect(await readTop(), `${name}: ${words}`).toBe(Math.max(top, 0))
    if (!hasRoom) continue
    expect(caret.top, `${name}: ${words}, at once`).toBeGreaterThan(caret.bar - 1)
    expect(caret.bottom, `${name}: ${words}, at once`).toBeLessThan(caret.window + 1)
  }
  await expect(textOf(page).locator('strong'), name).toHaveCount(isBack ? 0 : steps.length)
  if (!hasRoom) return expect(await isHeld(), name).toBe(false)

  // The bar goes its own way again once somebody scrolls the text or goes on there, not while the pointer or the focus
  // is still on it.
  await mouse.move(x + 20, y + 20)
  await mouse.wheel(0, 10)
  await settled(page)
  expect(await isHeld(), name).toBe(true)
  if (way === 'the keyboard') {
    await keyboard.press(tabKey(page))
    expect(await isHeld(), name).toBe(true)
  }
  await goOn?.(page)
  await expect.poll(isHeld, name).toBe(false)
}

/**
 * Whoever presses „Rückgängig“ often presses it again. The button therefore stays where it is in the window, and what
 * has changed comes into view below the bar, until somebody goes on elsewhere. Where not even one line has room there,
 * the page stays.
 *
 * @param page - The page.
 */
export async function checkEditorHeld(page: Page): Promise<void> {
  const held: Held[] = [
    {
      width: 390,
      height: 664,
      before: '<style>html { scroll-behavior: smooth }</style>',
      goOn: async ({ mouse }) => {
        await mouse.move(100, 640)
        await mouse.wheel(0, 10)
      },
    },
    // Only in a low window can the bar leave it.
    {
      width: 1280,
      height: 500,
      at: -10,
      goOn: () =>
        textOf(page).evaluate((text) =>
          text.dispatchEvent(new Event('touchmove', { bubbles: true })),
        ),
    },
    {
      word: 'Wiederholen',
      width: 820,
      height: 1000,
      goOn: () => page.setViewportSize({ width: 800, height: 1000 }),
    },
    {
      width: 1280,
      height: 800,
      at: 104,
      before: SCROLLING_PART,
      goOn: ({ keyboard }) => keyboard.press('ArrowLeft'),
    },
    { width: 320, height: 256, hasRoom: false },
  ]
  for (const place of held) await pressAgain(page, 'a pointer', place)
}

/**
 * The same holds for people who press „Rückgängig“ with the keyboard. The Escape key leads back into the text, to what
 * has changed there, also where the page has stayed.
 *
 * @param page - The page.
 */
export async function checkEditorHeldByKeys(page: Page): Promise<void> {
  const goOn = ({ keyboard }: Page) => keyboard.press('Escape')
  await pressAgain(page, 'the keyboard', { width: 390, height: 664, goOn })
  await pressAgain(page, 'the keyboard', { width: 1280, height: 800, goOn })
  await pressAgain(page, 'the keyboard', { width: 320, height: 256, hasRoom: false })
  await goOn(page)
  await expect(textOf(page)).toBeFocused()
  await expectCaretInView(page, 'the Escape key in a small window')
  // In the text the same key leads to what has changed in every window.
  await settled(page)
  for (const _ of ['Absatz 24.', 'Absatz 2.']) await page.keyboard.press('ControlOrMeta+y')
  await expect(textOf(page).locator('strong')).toHaveText(['Absatz 2.', 'Absatz 24.'])
  await expectCaretInView(page, 'a key in the text, in a small window')
}

/** A text without a list, and one with both kinds. */
const PARAGRAPHS = '<p>eins</p><p>zwei</p><h2>drei</h2><p>vier</p>'
const TWO_LISTS =
  '<ol><li><p>eins</p></li><li><p>zwei</p></li></ol><p>drei</p><ul><li><p>vier</p></li><li><p>fünf</p></li></ul>'

/** What a button for lists makes out of what is marked. */
const LISTS: { what: string; text: string; marks: [string, string]; word: string; html: string }[] =
  [
    {
      what: 'several paragraphs and a heading',
      text: PARAGRAPHS,
      marks: ['|eins', 'drei|'],
      word: 'Liste',
      html: '<ul><li><p>eins</p></li><li><p>zwei</p></li><li><p>drei</p></li></ul><p>vier</p>',
    },
    {
      what: 'a paragraph behind a list of the same kind',
      text: TWO_LISTS,
      marks: ['dr|ei', 'dr|ei'],
      word: 'Nummerierung',
      html: '<ol><li><p>eins</p></li><li><p>zwei</p></li><li><p>drei</p></li></ol><ul><li><p>vier</p></li><li><p>fünf</p></li></ul>',
    },
    {
      what: 'a paragraph before a list of the same kind',
      text: TWO_LISTS,
      marks: ['dr|ei', 'dr|ei'],
      word: 'Liste',
      html: '<ol><li><p>eins</p></li><li><p>zwei</p></li></ol><ul><li><p>drei</p></li><li><p>vier</p></li><li><p>fünf</p></li></ul>',
    },
    {
      what: 'from one list into another',
      text: TWO_LISTS,
      marks: ['z|wei', 'vie|r'],
      word: 'Liste',
      html: '<ol><li><p>eins</p></li></ol><ul><li><p>zwei</p></li><li><p>drei</p></li><li><p>vier</p></li><li><p>fünf</p></li></ul>',
    },
    {
      what: 'an entry of a list of the other kind, which changes as a whole',
      text: TWO_LISTS,
      marks: ['fü|nf', 'fü|nf'],
      word: 'Nummerierung',
      html: '<ol><li><p>eins</p></li><li><p>zwei</p></li></ol><p>drei</p><ol><li><p>vier</p></li><li><p>fünf</p></li></ol>',
    },
    {
      what: 'an entry of a list of this kind',
      text: TWO_LISTS,
      marks: ['fü|nf', 'fü|nf'],
      word: 'Liste',
      html: '<ol><li><p>eins</p></li><li><p>zwei</p></li></ol><p>drei</p><ul><li><p>vier</p></li></ul><p>fünf</p>',
    },
    {
      what: 'all entries of a list of this kind',
      text: TWO_LISTS,
      marks: ['|eins', 'zwei|'],
      word: 'Nummerierung',
      html: '<p>eins</p><p>zwei</p><p>drei</p><ul><li><p>vier</p></li><li><p>fünf</p></li></ul>',
    },
  ]

/** What a key does at an edge of a list or of a heading, together with an X that somebody types after it. */
const EDGES: [at: string, keys: string[], html: string][] = [
  [
    '|eins',
    ['Backspace'],
    '<p>vor</p><p>Xeins</p><ul><li><p>zwei</p></li></ul><p>nach</p><h2>Titel</h2><p>Ende</p>',
  ],
  [
    '|zwei',
    ['Backspace'],
    '<p>vor</p><ul><li><p>einsXzwei</p></li></ul><p>nach</p><h2>Titel</h2><p>Ende</p>',
  ],
  [
    '|nach',
    ['Backspace'],
    '<p>vor</p><ul><li><p>eins</p></li><li><p>zwei</p></li><li><p>Xnach</p></li></ul><h2>Titel</h2><p>Ende</p>',
  ],
  [
    '|Titel',
    ['Backspace'],
    '<p>vor</p><ul><li><p>eins</p></li><li><p>zwei</p></li></ul><p>nachXTitel</p><p>Ende</p>',
  ],
  [
    '|Ende',
    ['Backspace'],
    '<p>vor</p><ul><li><p>eins</p></li><li><p>zwei</p></li></ul><p>nach</p><h2>TitelXEnde</h2>',
  ],
  [
    'vor|',
    ['Delete'],
    '<p>vorX</p><p>eins</p><ul><li><p>zwei</p></li></ul><p>nach</p><h2>Titel</h2><p>Ende</p>',
  ],
  [
    'eins|',
    ['Delete'],
    '<p>vor</p><ul><li><p>einsXzwei</p></li></ul><p>nach</p><h2>Titel</h2><p>Ende</p>',
  ],
  [
    'zwei|',
    ['Delete'],
    '<p>vor</p><ul><li><p>eins</p></li><li><p>zweiX</p></li><li><p>nach</p></li></ul><h2>Titel</h2><p>Ende</p>',
  ],
  [
    'eins|',
    ['Enter', 'Enter'],
    '<p>vor</p><ul><li><p>eins</p></li></ul><p>X</p><ul><li><p>zwei</p></li></ul><p>nach</p><h2>Titel</h2><p>Ende</p>',
  ],
  [
    'ei|ns',
    ['Enter'],
    '<p>vor</p><ul><li><p>ei</p></li><li><p>Xns</p></li><li><p>zwei</p></li></ul><p>nach</p><h2>Titel</h2><p>Ende</p>',
  ],
  [
    'Titel|',
    ['Enter'],
    '<p>vor</p><ul><li><p>eins</p></li><li><p>zwei</p></li></ul><p>nach</p><h2>Titel</h2><p>X</p><p>Ende</p>',
  ],
  [
    '|Titel',
    ['Enter'],
    '<p>vor</p><ul><li><p>eins</p></li><li><p>zwei</p></li></ul><p>nach</p><p></p><h2>XTitel</h2><p>Ende</p>',
  ],
]

/**
 * A button for lists makes one entry out of each marked paragraph and one list out of all of them, together with a list
 * of the same kind beside it; it takes the entries out again, and changes a list of the other kind as a whole. What is
 * marked stays marked, and „Rückgängig“ takes one press back at a time, also where somebody goes on writing at once. No
 * key at an edge of a list leaves an entry with two paragraphs, of which one would have no sign.
 *
 * @param page - The page.
 */
export async function checkEditorLists(page: Page): Promise<void> {
  for (const { what, text, marks, word, html } of LISTS) {
    await openEditor(page, { text })
    await select(page, ...marks)
    const before = await marked(page)
    await press(page, word)
    expect(await sentText(page), what).toBe(html)
    expect(await marked(page), what).toBe(before)
    await press(page, 'Rückgängig')
    expect(await sentText(page), `${what}, „Rückgängig“`).toBe(text)
  }

  // Everything with one key: the first press makes one list, the second takes it away.
  const words = ['eins', 'zwei', 'drei', 'vier', 'fünf']
  await page.keyboard.press('ControlOrMeta+a')
  await press(page, 'Liste')
  expect(await sentText(page)).toBe(
    `<ul>${words.map((word) => `<li><p>${word}</p></li>`).join('')}</ul>`,
  )
  await press(page, 'Liste')
  expect(await sentText(page)).toBe(words.map((word) => `<p>${word}</p>`).join(''))

  for (const [at, keys, html] of EDGES) {
    const text =
      '<p>vor</p><ul><li><p>eins</p></li><li><p>zwei</p></li></ul><p>nach</p><h2>Titel</h2><p>Ende</p>'
    await openEditor(page, { text })
    await select(page, at)
    for (const key of keys) await page.keyboard.press(key)
    await page.keyboard.type('X')
    expect(await sentText(page), `${at} ${keys}`).toBe(html)
  }

  // „Fett“ without a word stays on in a list, and each press is a step of its own.
  await openEditor(page)
  await textOf(page).click()
  await settled(page)
  for (const word of ['Fett', 'Liste', 'Liste']) await press(page, word)
  expect((await readBar(page)).on).toEqual(['bold'])
  await page.keyboard.type('Bus')
  await page.keyboard.press('ControlOrMeta+Shift+8')
  await page.keyboard.type(' 36')
  const steps = [
    '<ul><li><p><strong>Bus 36</strong></p></li></ul>',
    '<ul><li><p><strong>Bus</strong></p></li></ul>',
    '<p><strong>Bus</strong></p>',
  ]
  for (const step of steps) {
    expect(await sentText(page)).toBe(step)
    await page.keyboard.press('ControlOrMeta+z')
  }

  // A heading changes right beside the caret, where the library would join it with the words before and after it.
  await openEditor(page)
  await textOf(page).click()
  await settled(page)
  await page.keyboard.type('Bus')
  await page.keyboard.press('Shift+Alt+2')
  await page.keyboard.type(' 36')
  for (const step of ['<h2>Bus 36</h2>', '<h2>Bus</h2>', '<p>Bus</p>', '']) {
    expect(await sentText(page)).toBe(step)
    await page.keyboard.press('ControlOrMeta+z')
  }
  await expect(heard(page)).toHaveText('Es gibt nichts rückgängig zu machen.')
  await page.keyboard.press('ControlOrMeta+y')
  await page.keyboard.press('ControlOrMeta+z')
  await expect(heard(page)).toHaveText('Dieser Absatz ist jetzt leer.')
}

/**
 * Marked words stay marked while somebody clicks in the bar or goes there with the keyboard, and people see them all
 * the time. Back in the text, what they type takes the place of these words.
 *
 * @param page - The page.
 */
export async function checkEditorSelection(page: Page): Promise<void> {
  await openEditor(page, { text: '<p>Ein Alternativtext beschreibt ein Bild.</p>' })
  await mark(page, 'Alternativtext')
  await press(page, 'Fett')
  await expect(textOf(page)).toBeFocused()
  expect(await marked(page)).toBe('Alternativtext')
  expect(await page.evaluate(() => getSelection()!.toString()), 'the browser shows it').toBe(
    'Alternativtext',
  )
  const shown = page.locator('.rich-text-editor-selection')
  await expect(shown).toHaveCount(0)

  // Four buttons back from the text: „Nummerierung“, „Liste“, „Verlinken“ and „Fett“.
  for (let button = 0; button < 4; button++) await page.keyboard.press(`Shift+${tabKey(page)}`)
  expect(await focused(page)).toBe('Fett')
  await expect(shown).toHaveText('Alternativtext')
  await settled(page)
  await page.keyboard.press('Space')
  await expect(control(page, 'bold')).not.toBeChecked()
  expect(await focused(page)).toBe('Fett')
  await expect(shown).toHaveText('Alternativtext')
  // The screen reader says the state of the button itself.
  await settled(page)
  expect(await heard(page).textContent()).not.toContain('Hier steht jetzt')
  await page.keyboard.press('Escape')
  await expect(textOf(page)).toBeFocused()
  await expect(shown).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => getSelection()!.toString())).toBe('Alternativtext')
  await page.keyboard.type('Untertitel')
  expect(await sentText(page)).toBe('<p>Ein Untertitel beschreibt ein Bild.</p>')
}

/**
 * Whoever dictates and names a button stays in the text, as after a click: the same words stay marked, and the next ones
 * take their place. The dialog leads back to them, too.
 *
 * @param page - The page.
 */
export async function checkEditorDictation(page: Page): Promise<void> {
  const isWebKit = page.context().browser()!.browserType().name() === 'webkit'
  // On Linux the engine of Safari gives a control the focus only after the click on its label has ended.
  for (const through of isWebKit ? (['control'] as const) : (['control', 'label'] as const)) {
    await openEditor(page, { text: '<p>Ein Bild sagt etwas.</p>' })
    await mark(page, 'Bild')
    await pressFromOutside(control(page, 'bold'), through)
    await expect(textOf(page), through).toBeFocused()
    await expect(control(page, 'bold'), through).toBeChecked()
    await expect(heard(page), through).toHaveText('„Fett“ ist eingeschaltet.')
    await settled(page)
    await page.keyboard.type('Foto')
    expect(await sentText(page), through).toBe('<p>Ein <strong>Foto</strong> sagt etwas.</p>')
  }
  await mark(page, 'etwas')
  await pressFromOutside(control(page, 'link'), 'control')
  await expect(page.getByRole('dialog').getByLabel(WORDS)).toHaveValue('etwas')
  await page.keyboard.press('Escape')
  await expect(textOf(page)).toBeFocused()
  expect(await marked(page)).toBe('etwas')
}

/** The field after somebody has sent it without a text, as the page of the Text Field writes an error. */
export const FIELD_WITH_ERROR = FIELD.replace('aria-invalid="false"', 'aria-invalid="true"')
  .replace('aria-describedby="beitrag-hint"', 'aria-describedby="beitrag-hint beitrag-error"')
  .replace(
    /(id="beitrag-hint">[^<]*<\/p>)/,
    '$1<p class="field-error" id="beitrag-error">Fehler: Schreib den Text des Beitrags.</p>',
  )

/**
 * After an error the text says what is wrong, and the link of the Error Summary leads into it, as to every other field.
 *
 * @param page - The page.
 */
export async function checkEditorError(page: Page): Promise<void> {
  await page.setViewportSize({ width: 390, height: 844 })
  await openEditor(page, {
    field: FIELD_WITH_ERROR,
    before: `<div class="page-content"><div class="notice notice-error error-summary" tabindex="-1"><div role="alert"><h2 class="notice-title">Dein Beitrag wurde nicht gespeichert.</h2><ul class="link-list" role="list"><li><a href="#beitrag">Schreib den Text des Beitrags.</a></li></ul></div></div><div style="height: 120vh"></div></div>`,
    script: `<script>${await bundled(...PAGES, 'error-summary')}</script>`,
  })
  const text = textOf(page)
  const summary = page.locator('.error-summary')
  await summary.evaluate((element) => {
    ;(window as any).showErrorSummary(element)
  })
  await expect(summary).toBeFocused()
  await expect(text).toHaveAttribute('aria-invalid', 'true')
  await expect(text).toHaveAccessibleDescription(
    'Gib jedem Abschnitt eine Überschrift. Fehler: Schreib den Text des Beitrags.',
  )
  await page.getByRole('link', { name: 'Schreib den Text des Beitrags.' }).click()
  await expect(text).toBeFocused()
  // The label, the message and the first lines of the text show at once, although a bar stands between them.
  await expect(page.locator('.field-label').first()).toBeInViewport({ ratio: 1 })
  await expect(page.locator('.field-error').first()).toBeInViewport({ ratio: 1 })
  const { y } = (await text.boundingBox())!
  expect(y).toBeLessThan(844 - 100)
  await page.keyboard.type('Ein Bild')
  expect(await sentText(page)).toBe('<p>Ein Bild</p>')

  // So does every other link, by the browser alone.
  await openEditor(page, {
    field: FIELD_WITH_ERROR,
    before: '<a href="#beitrag">Zum Text</a><div style="height: 120vh"></div>',
    after: '<div style="height: 120vh"></div>',
  })
  await page.getByRole('link', { name: 'Zum Text', exact: true }).click()
  await expect(page.locator('.field-label').first()).toBeInViewport({ ratio: 1 })
  await expect(page.locator('.field-error').first()).toBeInViewport({ ratio: 1 })
}

/** The keys that the page names, with the command that each stands for. */
export const SHORTCUTS: [keys: string, command: string][] = [
  ['Shift+Alt+2', 'heading'],
  ['ControlOrMeta+b', 'bold'],
  ['ControlOrMeta+Shift+8', 'list'],
  ['ControlOrMeta+Shift+7', 'numbers'],
]

/** Keys that Tiptap or a browser knows, for something that this editor does not have. */
const OTHER_KEYS = [
  'ControlOrMeta+i',
  'ControlOrMeta+u',
  'ControlOrMeta+Shift+s',
  'ControlOrMeta+e',
  'ControlOrMeta+Shift+b',
  'ControlOrMeta+Alt+0',
  'ControlOrMeta+Alt+1',
  'ControlOrMeta+Alt+3',
  'ControlOrMeta+Alt+c',
  'ControlOrMeta+Shift+9',
  'ControlOrMeta+Shift+h',
]

/**
 * The keys do what the button does and say it, on a German keyboard too, where the 2 gives another sign together with
 * the shift key. Keys for something that the editor does not have change nothing.
 *
 * @param page - The page.
 */
export async function checkEditorShortcuts(page: Page): Promise<void> {
  await openEditor(page, { text: '<p>Ein Bild</p>' })
  await clickInto(page, 'Bild')
  for (const [keys, command] of SHORTCUTS) {
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.press(keys)
    await expect(control(page, command), keys).toBeChecked()
    await expect(heard(page), keys).toHaveText(/^„.+“ ist eingeschaltet\.$/)
    await page.keyboard.press('ControlOrMeta+z')
    await expect(control(page, command), keys).not.toBeChecked()
    await expect(heard(page), keys).toHaveText(
      /^„.+“ ist wieder ausgeschaltet\. Hier steht jetzt: Ein Bild$/,
    )
    for (const again of ['ControlOrMeta+y', 'ControlOrMeta+Shift+z']) {
      await page.keyboard.press(again)
      await expect(control(page, command), `${keys}, brought back with ${again}`).toBeChecked()
      await page.keyboard.press('ControlOrMeta+z')
    }
  }
  for (const text of ['<p>Ein Bild</p>', '<h2>Ein Bild</h2>']) {
    await openEditor(page, { text })
    await clickInto(page, 'Bild')
    for (const keys of OTHER_KEYS) {
      await page.keyboard.press(keys)
      expect(await sentText(page), `${keys} in ${text}`).toBe(text)
    }
  }
  await openEditor(page, { text: '<p>Ein Bild</p>' })
  await clickInto(page, 'Bild')
  const press = (event: KeyboardEventInit & { keyCode: number }) =>
    textOf(page).evaluate((element, { keyCode, ...event }) => {
      const pressed = new KeyboardEvent('keydown', { ...event, bubbles: true, cancelable: true })
      Object.defineProperty(pressed, 'keyCode', { value: keyCode })
      element.dispatchEvent(pressed)
    }, event)
  await press({ key: '"', code: 'Digit2', keyCode: 50, shiftKey: true, altKey: true })
  await expect(control(page, 'heading')).toBeChecked()

  // In a low window the buttons are far above. The reason why one is gray shows all the same, and later at its button.
  await page.setViewportSize({ width: 1280, height: 560 })
  await openEditor(page, { text: LONG_TEXT })
  await select(page, '|Abschnitt 4')
  await page.keyboard.press('End')
  await expect(page.locator('.toolbar')).not.toBeInViewport()
  await page.keyboard.press('ControlOrMeta+b')
  const reason = page.locator('.popover-reason:popover-open')
  await expect(reason).toHaveText('Überschriften sind immer fett.')
  await expect(reason).toBeInViewport({ ratio: 1 })
  await expect(textOf(page)).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(reason).toHaveCount(0)
  await expect(textOf(page)).toBeFocused()
}

/** A long text with a caption for each part, of which a window shows only a little. */
export const LONG_TEXT = Array.from(
  { length: 24 },
  (_, index) =>
    `${index % 6 ? '' : `<h2>Abschnitt ${index / 6 + 1}</h2>`}<p>Absatz ${index + 1}. Ein Alternativtext beschreibt ein Bild für Menschen, die es nicht sehen. Er sagt, was auf dem Bild wichtig ist, und bleibt kurz.</p>`,
).join('')

/** Where the line with the caret stands, and between which lines of the window people see the text. */
const readCaret = (page: Page) =>
  textOf(page).evaluate((element) => {
    const { view, state } = (element as unknown as { editor: any }).editor
    const { top, bottom } = view.coordsAtPos(state.selection.head)
    const [text, bar, main] = [
      element,
      document.querySelector('.toolbar')!,
      element.closest('main')!,
    ].map((part) => part.getBoundingClientRect())
    return {
      top,
      bottom,
      // How far down the bar reaches where it lies over the text, else where the part of the page begins that scrolls.
      bar: bar.bottom > text.top + 1 ? bar.bottom : Math.max(main.top, 0),
      window: Math.min(main.bottom, innerHeight),
    }
  })

/** Expects the line with the caret in the window and clear of the bar. */
async function expectCaretInView(page: Page, when: string): Promise<void> {
  await expect(async () => {
    const { top, bottom, bar, window } = await readCaret(page)
    // Browsers scroll by whole pixels, and lines stand between them.
    expect(top, when).toBeGreaterThan(bar - 1)
    expect(bottom, when).toBeLessThan(window + 1)
  }).toPass({ timeout: 2000 })
}

/**
 * The Tab key leaves the text, and there are three ways between text and bar: Alt+F10 in both directions, the Escape
 * key and the link before all buttons. They lead back to the caret, also where it has been far out of view. A held key
 * counts once, and none of them does anything elsewhere on the page.
 *
 * @param page - The page.
 */
export async function checkEditorWays(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 560 })
  await openEditor(page, { text: LONG_TEXT })
  await textOf(page).evaluate((element) => {
    const { editor } = element as unknown as { editor: any }
    let place = 0
    editor.state.doc.descendants((node: any, position: number) => {
      if (node.textContent.startsWith('Absatz 15.')) place = position + 5
    })
    editor.commands.setTextSelection(place)
    editor.view.focus()
    editor.commands.scrollIntoView()
  })
  await expectCaretInView(page, 'at the start')
  const place = () =>
    textOf(page).evaluate((element) => (element as any).editor.state.selection.head as number)
  const start = await place()
  const back = async (way: string) => {
    await expect(textOf(page), way).toBeFocused()
    expect(await place(), way).toBe(start)
    await expectCaretInView(page, way)
  }
  // In a window this low the bar scrolls away with the text.
  await page.keyboard.press('Alt+F10')
  expect(await focused(page)).toBe('Rückgängig')
  await expect(control(page, 'undo')).toBeInViewport({ ratio: 1 })
  await page.keyboard.press('Alt+F10')
  await back('Alt+F10')
  await page.keyboard.press('Alt+F10')
  await page.keyboard.press(tabKey(page))
  await page.keyboard.press(tabKey(page))
  expect(await focused(page)).toBe('Überschrift')
  await page.keyboard.press('Escape')
  await back('Escape')
  // The text has the focus at once, so that no letter gets lost that somebody types right after the key.
  await page.keyboard.press('Alt+F10')
  const isBack = await control(page, 'undo').evaluate((button) => {
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    return document.activeElement!.classList.contains('rich-text-editor-text')
  })
  expect(isBack, 'at once').toBe(true)
  await back('at once')
  // Whoever has used a mouse until then sees where the focus is, too.
  await select(page, '|Absatz 15.', 'Absatz 15.|')
  await press(page, 'Verlinken')
  await skip(page, DIALOG_OPENS)
  await page.getByLabel(ADDRESS).fill('w3.org')
  await page.locator('dialog .button').click()
  await expect(textOf(page)).toBeFocused()
  await settled(page)
  await page.keyboard.press('Alt+F10')
  await expect(page.locator('.toolbar [data-command="undo"]:focus-visible')).toHaveCount(1)
  await textOf(page).evaluate((element, start) => {
    const { editor } = element as any
    editor.chain().undo().setTextSelection(start).run()
    editor.view.focus()
  }, start)
  await settled(page)
  // F10 alone belongs to the browser.
  await page.keyboard.press('F10')
  await back('F10')
  await hold(page, 'Alt+F10')
  expect(await focused(page), 'a held key counts once').toBe('Rückgängig')
  await settled(page)

  // Another script may have answered the key already.
  await page.locator('.toolbar').evaluate((bar) => {
    bar.addEventListener('keydown', (event) => event.preventDefault(), { once: true })
  })
  await page.keyboard.press('Escape')
  expect(await focused(page)).toBe('Rückgängig')

  // The popover with a reason closes first.
  await page.keyboard.press('Enter')
  const reason = page.locator('.popover-reason:popover-open')
  await expect(reason).toHaveText('Es gibt nichts rückgängig zu machen.')
  await page.keyboard.press('Escape')
  await expect(reason).toHaveCount(0)
  expect(await focused(page)).toBe('Rückgängig')
  await page.keyboard.press('Escape')
  await back('the second Escape')

  await page.keyboard.press(`Shift+${tabKey(page)}`)
  expect(await focused(page)).toBe('Nummerierung')
  for (let button = 0; button < 7; button++) await page.keyboard.press(`Shift+${tabKey(page)}`)
  const link = page.locator('.toolbar-skip')
  await expect(link).toBeFocused()
  await expect(link).toBeInViewport({ ratio: 1 })
  await page.keyboard.press('Enter')
  await back('the link')

  // The Tab key adds nothing to the text, not even in a list, and does not get caught there.
  await page.keyboard.press('ControlOrMeta+Shift+8')
  const before = await sentText(page)
  await page.keyboard.press(tabKey(page))
  expect(await focused(page)).toBe('Tastenkürzel')
  await page.keyboard.press('Alt+F10')
  await page.keyboard.press('Escape')
  expect(await focused(page), 'elsewhere the keys do nothing').toBe('Tastenkürzel')
  await page.keyboard.press(`Shift+${tabKey(page)}`)
  await expect(textOf(page)).toBeFocused()
  await expectCaretInView(page, 'back with the Tab key')
  expect(await sentText(page)).toBe(before)

  // Neither does it move an entry in or out, whichever of them the caret stands in.
  const list = '<ul><li><p>eins</p></li><li><p>zwei</p></li></ul>'
  await openEditor(page, { text: list })
  for (const [keys, goal] of [
    [tabKey(page), 'Tastenkürzel'],
    [`Shift+${tabKey(page)}`, 'Nummerierung'],
  ]) {
    await clickInto(page, 'zwei')
    await page.keyboard.press(keys)
    expect(await focused(page), `${keys} in a list`).toBe(goal)
    expect(await sentText(page), `${keys} in a list`).toBe(list)
  }
}

/**
 * The enter key: a new paragraph, the next entry of a list, the end of a list in an empty entry, and ordinary text after
 * a heading; together with the shift key a new line in the same paragraph. Nothing that somebody types turns into
 * something else.
 *
 * @param page - The page.
 */
export async function checkEditorWriting(page: Page): Promise<void> {
  await openEditor(page)
  const { keyboard } = page
  await textOf(page).click()
  await press(page, 'Überschrift')
  await keyboard.type('Anfahrt')
  await keyboard.press('Enter')
  await keyboard.type('Muster e.V.')
  await keyboard.press('Shift+Enter')
  await keyboard.type('Nürnberg')
  await keyboard.press('Enter')
  await press(page, 'Liste')
  await keyboard.type('Bus')
  await keyboard.press('Enter')
  await keyboard.type('Bahn')
  await keyboard.press('Enter')
  await keyboard.press('Enter')
  await keyboard.type('Ende')
  expect(await sentText(page)).toBe(
    '<h2>Anfahrt</h2><p>Muster e.V.<br>Nürnberg</p><ul><li><p>Bus</p></li><li><p>Bahn</p></li></ul><p>Ende</p>',
  )
  // Typed one after the other, each at the start of a line.
  const lines = ['1. Januar', '- Bus', '* Bahn', '# Titel', '> Zitat', '**fett** und _schräg_']
  await keyboard.press('ControlOrMeta+a')
  await keyboard.press('Backspace')
  for (const line of lines) {
    await keyboard.type(line)
    await keyboard.press('Enter')
  }
  await keyboard.type('www.w3.org und https://www.w3.org/ ')
  const typed = lines.map((line) => `<p>${line.replace('>', '&gt;')}</p>`).join('')
  // In a text a space at the end of a line may stand as one that does not break.
  expect((await sentText(page)).replaceAll('&nbsp;', ' ')).toBe(
    `${typed}<p>www.w3.org und https://www.w3.org/ </p>`,
  )

  // A second space shows as soon as somebody types it, and lines may still break there.
  await keyboard.press('ControlOrMeta+a')
  await keyboard.type('Zwei')
  const caret = () =>
    textOf(page).evaluate((element) => {
      const { view, state } = (element as any).editor
      return view.coordsAtPos(state.selection.head).left as number
    })
  let last = await caret()
  for (const sign of ' ' + ' ' + 'x') {
    await keyboard.type(sign)
    const next = await caret()
    expect(next, 'every space moves the caret').toBeGreaterThan(last + 2)
    last = next
  }
  expect(await sentText(page)).toBe('<p>Zwei  x</p>')
}

/** What the open dialog shows. */
const readDialog = (page: Page) =>
  page.locator('dialog').evaluate((dialog) => {
    const field = (id: string) => dialog.querySelector<HTMLInputElement>(`#${id}`)!.value
    const words = (parts: Iterable<Element>) =>
      [...parts].filter((part) => part.checkVisibility()).map((part) => part.textContent.trim())
    return {
      title: dialog.querySelector('h2')!.textContent,
      address: field('link-adresse'),
      words: field('link-text'),
      buttons: words(dialog.querySelectorAll('button')),
      errors: words(dialog.querySelectorAll('.field-error')),
    }
  })

/** Opens the dialog with the keyboard and waits until it answers clicks. */
async function openLinkDialog(page: Page): Promise<void> {
  await page.keyboard.press('ControlOrMeta+k')
  await expect(page.getByRole('dialog')).toBeVisible()
  await skip(page, DIALOG_OPENS)
}

/** Closes the dialog with the Escape key and waits until somebody could press the next one. */
async function leaveLinkDialog(page: Page): Promise<void> {
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(page.locator('.rich-text-editor-text:focus')).toBeVisible()
  await skip(page, DOUBLE_CLICK)
}

const ADDRESS = 'Adresse der Seite'
const WORDS = 'Linktext'

/**
 * „Verlinken“ makes a link out of marked words or writes new ones, asks for what is missing, completes an address,
 * changes the link in which the caret stands, or the words behind it, and takes it away. „Abbrechen“ and the Escape key
 * lead back to where somebody was. One dialog is enough for two editors.
 *
 * @param page - The page.
 */
export async function checkEditorLinks(page: Page): Promise<void> {
  await openEditor(page, { text: '<p>Ein Bild sagt etwas.</p>' })
  const { keyboard } = page
  const dialog = page.getByRole('dialog')
  const address = dialog.getByLabel(ADDRESS)
  const words = dialog.getByLabel(WORDS)
  const opened: Page[] = []
  page.on('popup', (other) => opened.push(other))

  await mark(page, 'Bild')
  await press(page, 'Verlinken')
  expect(await readDialog(page)).toEqual({
    title: 'Link einfügen',
    address: '',
    words: 'Bild',
    buttons: ['Link einfügen', 'Abbrechen'],
    errors: [],
  })
  await expect(address).toBeFocused()
  await skip(page, DIALOG_OPENS)
  await keyboard.type('www.w3.org')
  await keyboard.press('Enter')
  await expect(dialog).toBeHidden()
  await expect(textOf(page)).toBeFocused()
  expect(await sentText(page)).toBe('<p>Ein <a href="https://www.w3.org">Bild</a> sagt etwas.</p>')
  await expect(heard(page)).toHaveText('Link eingefügt.')
  // The caret stands behind the link, and what somebody types there is no part of it.
  await keyboard.type('er')
  expect(await sentText(page)).toContain('Bild</a>er sagt')
  // Making it is a step of its own, whatever somebody types right behind it.
  for (const step of ['Bild</a> sagt', '<p>Ein Bild sagt']) {
    await keyboard.press('ControlOrMeta+z')
    expect(await sentText(page)).toContain(step)
  }
  for (const step of ['Bild</a> sagt', 'Bild</a>er sagt']) {
    await keyboard.press('ControlOrMeta+y')
    expect(await sentText(page)).toContain(step)
  }

  // The caret stands in the link now: the dialog changes it.
  await clickInto(page, 'Bild')
  await openLinkDialog(page)
  expect(await readDialog(page)).toEqual({
    title: 'Link ändern',
    address: 'https://www.w3.org',
    words: 'Bild',
    buttons: ['Link ändern', 'Abbrechen', 'Link entfernen'],
    errors: [],
  })
  await words.fill('Ein Foto')
  await address.fill('/marke/bilder')
  await keyboard.press('Enter')
  await expect(heard(page)).toHaveText('Link geändert.')
  expect(await sentText(page)).toBe('<p>Ein <a href="/marke/bilder">Ein Foto</a>er sagt etwas.</p>')
  await clickInto(page, 'Foto')
  await openLinkDialog(page)
  await dialog.getByRole('button', { name: 'Link entfernen' }).click()
  await expect(heard(page)).toHaveText('Link entfernt.')
  expect(await sentText(page)).toBe('<p>Ein Ein Fotoer sagt etwas.</p>')
  await expect(textOf(page)).toBeFocused()

  // Without a word, what is missing is said, one after the other.
  await skip(page, DOUBLE_CLICK)
  await clickInto(page, 'etwas')
  await keyboard.press('End')
  await openLinkDialog(page)
  await dialog.locator('.button').click()
  await leaveLinkDialog(page)
  await openLinkDialog(page)
  expect(await readDialog(page), 'errors stay away once somebody has given up').toMatchObject({
    words: '',
    errors: [],
  })
  for (const field of [address, words]) await expect(field).toHaveAttribute('aria-invalid', 'false')
  await dialog.locator('.button').click()
  expect((await readDialog(page)).errors).toEqual([
    'Fehler: Gib die Adresse der Seite ein, etwa https://w3.org/.',
    'Fehler: Gib die Wörter ein, die zum Link werden.',
  ])
  await expect(address).toBeFocused()
  for (const field of [address, words]) await expect(field).toHaveAttribute('aria-invalid', 'true')
  await address.fill('kein Link')
  await words.fill('Schreib uns')
  await keyboard.press('Enter')
  const incomplete = 'Fehler: Gib die Adresse vollständig ein, etwa https://w3.org/.'
  expect((await readDialog(page)).errors).toEqual([incomplete])
  await expect(words).toHaveAttribute('aria-invalid', 'false')
  await expect(address).toBeFocused()
  // The focus stays where it is, so screen readers hear the message in the line that the dialog has for that.
  await keyboard.press('Enter')
  await expect(dialog.locator('[aria-live="assertive"]')).toHaveText(incomplete)
  await address.fill('name@example.org')
  await words.fill('')
  await keyboard.press('Enter')
  expect((await readDialog(page)).errors).toEqual([
    'Fehler: Gib die Wörter ein, die zum Link werden.',
  ])
  await expect(words).toBeFocused()
  await words.fill('Schreib uns')
  await keyboard.press('Enter')
  expect(await sentText(page)).toBe(
    '<p>Ein Ein Fotoer sagt etwas.<a href="mailto:name@example.org">Schreib uns</a></p>',
  )

  // Whoever gives up is back in the text, with the same words marked, or on the button.
  await skip(page, DOUBLE_CLICK)
  await mark(page, 'sagt')
  for (const leave of [
    () => keyboard.press('Escape'),
    () => dialog.getByRole('button', { name: 'Abbrechen' }).click(),
  ]) {
    await openLinkDialog(page)
    await leave()
    await expect(dialog).toBeHidden()
    await expect(textOf(page)).toBeFocused()
    expect(await marked(page)).toBe('sagt')
    await skip(page, DOUBLE_CLICK)
  }

  // What somebody has typed is there again, but no word that the script had filled in for another place.
  await openLinkDialog(page)
  await address.fill('w3.org')
  await leaveLinkDialog(page)
  await clickInto(page, 'etwas')
  await openLinkDialog(page)
  expect(await readDialog(page)).toMatchObject({ address: 'w3.org', words: '' })
  await leaveLinkDialog(page)

  // More words than those of a link are no longer this link.
  await select(page, 'Schrei|b uns', 'Schreib uns|')
  await openLinkDialog(page)
  expect(await readDialog(page)).toMatchObject({ title: 'Link ändern', words: 'Schreib uns' })
  await leaveLinkDialog(page)
  await select(page, 'etwa|s', 'Schreib|')
  await openLinkDialog(page)
  expect(await readDialog(page)).toMatchObject({ title: 'Link einfügen', words: 's.Schreib' })
  await leaveLinkDialog(page)
  await openEditor(page, { text: '<p>Ein <a href="https://www.w3.org/">Bild</a> sagt etwas.</p>' })
  for (const [from, to, words] of [
    ['B|ild', 'sagt|', 'ild sagt'],
    [' |sagt', 'sagt|', 'sagt'],
    ['Bild|', 'sagt|', 'sagt'],
  ]) {
    await select(page, from, to)
    await openLinkDialog(page)
    const read = await readDialog(page)
    expect({ ...read, words: read.words.trim() }, `${from} … ${to}`).toMatchObject({
      title: 'Link einfügen',
      address: '',
      words,
    })
    await leaveLinkDialog(page)
  }
  // A click there sets the caret, so nothing promises a page.
  await expect(textOf(page).locator('a')).toHaveCSS('cursor', 'text')

  await control(page, 'link').focus()
  await settled(page)
  await keyboard.press('Enter')
  await expect(dialog).toBeVisible()
  await skip(page, DIALOG_OPENS)
  await keyboard.press('Escape')
  await settled(page)
  await expect(control(page, 'link')).toBeFocused()

  // After a link the text has the focus at once, also for somebody who has come from the button. What they type right
  // away is a step of its own.
  await skip(page, DOUBLE_CLICK)
  await keyboard.press('Enter')
  await skip(page, DIALOG_OPENS)
  await address.fill('w3.org')
  await words.fill('Mehr')
  const goesOn = await dialog.locator('form').evaluate((form: HTMLFormElement) => {
    form.requestSubmit(form.querySelector<HTMLButtonElement>('.button'))
    const { editor } = document.activeElement as any
    editor?.view.dispatch(editor.state.tr.insertText('!'))
    return Boolean(editor)
  })
  expect(goesOn, 'at once').toBe(true)
  expect(await sentText(page)).toContain('>Mehr</a>!')
  await keyboard.press('ControlOrMeta+z')
  expect(await sentText(page)).toMatch(/>Mehr<\/a>(?!!)/)

  // Words that become a link stay bold.
  await openEditor(page, { text: '<p>Ein <strong>Bild</strong> sagt etwas.</p>' })
  await mark(page, 'Bild')
  await openLinkDialog(page)
  await keyboard.type('w3.org')
  await keyboard.press('Enter')
  await expect(textOf(page).locator('a')).toHaveText('Bild')
  expect(await sentText(page)).toContain('<strong>')

  // Every click on a link has set the caret there and nothing else.
  expect(opened).toHaveLength(0)
  await expect(page).toHaveURL('/page-of-a-test')
}

/**
 * Whoever changes a link sees the beginning of its address, marked as a whole, so that a new one takes its place. Both
 * together would pass for an address, too, and lead nowhere.
 *
 * @param page - The page.
 */
export async function checkEditorOldAddress(page: Page): Promise<void> {
  const old = '/marke/sprache#alternativtexte-fuer-bilder-und-was-sonst-noch-dazugehoert'
  await page.setViewportSize({ width: 390, height: 800 })
  await openEditor(page, { text: `<p>Ein <a href="${old}">Bild</a> sagt etwas.</p>` })
  const address = page.getByRole('dialog').getByLabel(ADDRESS)
  const read = () =>
    address.evaluate((input: HTMLInputElement) => ({
      marked: input.value.slice(input.selectionStart!, input.selectionEnd!),
      hidden: input.scrollLeft,
      isLong: input.scrollWidth > input.clientWidth,
    }))
  await clickInto(page, 'Bild')
  // Safari marks nothing in a dialog that opens for the first time, unless it is asked right after that.
  for (const when of ['the first time', 'the second time']) {
    await openLinkDialog(page)
    await expect(address).toBeFocused()
    await settled(page)
    expect(await read(), when).toEqual({ marked: old, hidden: 0, isLong: true })
    await leaveLinkDialog(page)
  }
  await press(page, 'Verlinken')
  await skip(page, DIALOG_OPENS)
  await settled(page)
  await page.keyboard.insertText('https://www.w3.org/')
  await expect(address).toHaveValue('https://www.w3.org/')
  await page.keyboard.press('Enter')
  expect(await sentText(page)).toBe('<p>Ein <a href="https://www.w3.org/">Bild</a> sagt etwas.</p>')
}

/**
 * Whoever writes at the very moment in which the dialog opens loses nothing, as programs do that write for people, or
 * the browser of a slow device, where letters and scripts wait for each other: the script marks an old address, and
 * never what stands there since.
 *
 * @param page - A page.
 */
export async function checkEditorHaste(page: Page): Promise<void> {
  const address = page.getByRole('dialog').getByLabel(ADDRESS)
  for (const [link, text] of [
    ['a new link', '<p>Ein Bild sagt etwas.</p>'],
    ['an old one', '<p>Ein <a href="https://old.example/">Bild</a> sagt etwas.</p>'],
  ]) {
    await openEditor(page, { text })
    await clickInto(page, 'Bild')
    for (const when of ['the first time', 'the second time']) {
      await page.evaluate(async () => {
        document.querySelector<HTMLElement>('.toolbar [data-command="link"]')!.click()
        // Before any other task, also before a timer: a letter cannot come sooner.
        await null
        document.execCommand('insertText', false, 'https://new.exam')
      })
      await settled(page)
      await page.keyboard.insertText('ple/')
      await expect(address, `${link}, ${when}`).toHaveValue('https://new.example/')
      await address.fill('')
      await leaveLinkDialog(page)
    }
  }
}

/** What the script makes out of an address that somebody types, or `''` where it is none. */
export const ADDRESSES: [typed: string, href: string][] = [
  ['https://w3.org/', 'https://w3.org/'],
  ['  http://w3.org ', 'http://w3.org'],
  ['HTTPS://W3.org/', 'HTTPS://W3.org/'],
  ['w3.org/WAI/', 'https://w3.org/WAI/'],
  ['www.w3.org?a=b#c', 'https://www.w3.org?a=b#c'],
  ['w3.org:8080', 'https://w3.org:8080'],
  ['münchen.de', 'https://münchen.de'],
  ['name@example.org', 'mailto:name@example.org'],
  ['mailto:name@example.org', 'mailto:name@example.org'],
  ['tel:+49911123456', 'tel:+49911123456'],
  ['/marke/bilder', '/marke/bilder'],
  ['#anfahrt', '#anfahrt'],
  ['kein Link', ''],
  ['https://w3.org/ein Bild', ''],
  ['hier', ''],
  ['', ''],
  ['javascript:alert(1)', ''],
  ['data:text/html,x', ''],
  ['file:///etc/passwd', ''],
  ['https://', ''],
  ['https:/w3.org', ''],
  ['https://https://w3.org/', ''],
  ['mailto:', ''],
  ['tel:', ''],
  ['#', ''],
]

/**
 * The script takes only what leads somewhere, and completes the beginning of an address.
 *
 * @param page - The page.
 */
export async function checkEditorAddresses(page: Page): Promise<void> {
  await openEditor(page)
  const made = await page.evaluate(
    (list) => list.map((typed) => (window as any).completeAddress(typed) as string),
    ADDRESSES.map(([typed]) => typed),
  )
  expect(made.map((href, index) => [ADDRESSES[index][0], href])).toEqual(ADDRESSES)
}

/**
 * Two editors on a page share one dialog: the link goes into the text whose button somebody has pressed.
 *
 * @param page - The page.
 */
export async function checkTwoEditors(page: Page): Promise<void> {
  const other = FIELD.replaceAll('beitrag', 'antwort').replaceAll('-grund', '-grund-2')
  await openEditor(page, {
    text: '<p>Eins</p>',
    field: `${FIELD}${withText(other, '<p>Zwei</p>')}`,
  })
  const values = () =>
    page
      .locator('.rich-text-editor > textarea')
      .evaluateAll((fields) => fields.map((field) => (field as HTMLTextAreaElement).value))
  expect(await values()).toEqual(['<p>Eins</p>', '<p>Zwei</p>'])
  // Somebody has given up in the first text: the dialog has nothing to do with it any more.
  await textOf(page).first().click()
  await openLinkDialog(page)
  await leaveLinkDialog(page)
  for (const [index, id, address] of [
    [1, 'antwort', 'https://b.example/'],
    [0, 'beitrag', 'https://a.example/'],
  ] as const) {
    const text = page.locator(`.rich-text-editor-text#${id}`)
    await text.click()
    await page.keyboard.press('ControlOrMeta+a')
    await openLinkDialog(page)
    await page.keyboard.type(address)
    await page.keyboard.press('Enter')
    await expect(text).toBeFocused()
    expect((await values())[index]).toContain(`<a href="${address}">`)
    if (index) expect((await values())[0]).toBe('<p>Eins</p>')
    await skip(page, DOUBLE_CLICK)
  }
  expect(await values()).toEqual([
    '<p><a href="https://a.example/">Eins</a></p>',
    '<p><a href="https://b.example/">Zwei</a></p>',
  ])
  for (const index of [0, 1]) {
    await page.locator('.toolbar-skip').nth(index).focus()
    await page.keyboard.press('Enter')
    await expect(textOf(page).nth(index)).toBeFocused()
    // So does a label.
    await page.locator('body').click({ position: { x: 2, y: 2 } })
    await page.locator('.field-label:not(dialog *)').nth(index).click()
    await expect(textOf(page).nth(index)).toBeFocused()
  }
  await openLinkDialog(page)
  await page.getByRole('button', { name: 'Link entfernen' }).click()
  await expect(textOf(page).nth(1)).toBeFocused()
  expect(await values()).toEqual(['<p><a href="https://a.example/">Eins</a></p>', '<p>Zwei</p>'])
}

/**
 * Windows, with the height of a bar that the website itself keeps at the top, with a page of which only a part scrolls,
 * and whether the buttons stay in view.
 */
const WINDOWS: {
  width: number
  height: number
  site?: number
  isPart?: boolean
  stays: boolean
}[] = [
  { width: 1280, height: 800, stays: true },
  { width: 1280, height: 640, stays: true },
  { width: 1280, height: 639, stays: false },
  { width: 1280, height: 800, site: 64, stays: true },
  // Both bars together would take more than a quarter of this window.
  { width: 1280, height: 700, site: 64, stays: false },
  { width: 390, height: 844, stays: false },
  { width: 1280, height: 1000, isPart: true, stays: false },
]

/** On a phone a bar with symbols has two rows and leaves enough room, also below the address and above the buttons. */
const PHONES = [
  { width: 390, height: 844, stays: true },
  { width: 390, height: 664, stays: true },
]

/**
 * The bar stays at the top of the window while the text scrolls, in a high window and as long as it takes a quarter of
 * it at most. It never covers the line with the caret, which „Rückgängig“ can bring back from far away either. Outside
 * the text the page keeps no room for it.
 *
 * @param page - The page.
 */
export async function checkEditorBar(page: Page): Promise<void> {
  const windows = [
    ...WINDOWS.map((window) => ({ ...window, field: FIELD })),
    ...PHONES.map((window) => ({ ...window, field: inForm(FIELD, 'separate', 'symbols') })),
  ] as ((typeof WINDOWS)[number] & { field: string })[]
  for (const { width, height, site = 0, isPart, stays, field } of windows) {
    const name = `${width} × ${height}${site ? `, below a bar of ${site} px` : ''}${isPart ? ', a part scrolls' : ''}`
    await page.setViewportSize({ width, height })
    await openEditor(page, {
      field,
      text: LONG_TEXT,
      before: site
        ? `<style>html { --dbf-sticky-top: ${site}px }</style><header style="position: sticky; top: 0; height: ${site}px; z-index: 9; background: gray"></header>`
        : isPart
          ? SCROLLING_PART
          : '',
    })
    const bar = page.locator('.toolbar')
    await textOf(page).evaluate((element) => {
      ;(element as any).editor.commands.focus('end')
    })
    await page.waitForFunction(() => scrollY || document.querySelector('main')!.scrollTop)
    await expectCaretInView(page, `${name}: the end`)
    const top = () => bar.evaluate((element) => element.getBoundingClientRect().top)
    if (stays) await expect.poll(top, name).toBeCloseTo(site, 0)
    else expect(await top(), name).toBeLessThan(-200)
    // The text rises with the focus, and the bar stands above it all the same.
    const covered = await bar.evaluate((bar) => {
      const { left, width, top, height } = bar.getBoundingClientRect()
      const parts = [0.05, 0.5, 0.95]
      return parts
        .flatMap((x) => parts.map((y) => [left + x * width, top + y * height] as const))
        .filter(([x, y]) => y > 0 && !bar.contains(document.elementFromPoint(x, y))).length
    })
    expect(covered, `${name}: the text over the bar`).toBe(0)

    // Going up line by line and jumping leave the line below the bar.
    for (let line = 0; line < 30; line++) {
      await page.keyboard.press('ArrowUp')
      if (line % 3 === 0) await expectCaretInView(page, `${name}: ${line} lines up`)
    }
    // A change far above comes back into view with „Rückgängig“.
    await textOf(page).evaluate((element) => {
      const { editor } = element as any
      let place = 0
      editor.state.doc.descendants((node: any, position: number) => {
        if (node.textContent.startsWith('Absatz 9.')) place = position + 1
      })
      editor.commands.insertContentAt(place, 'Neu: ')
      editor.commands.focus('end')
    })
    await expectCaretInView(page, `${name}: the end again`)
    await page.keyboard.press('ControlOrMeta+z')
    expect(await sentText(page)).not.toContain('Neu: ')
    await expectCaretInView(page, `${name}: „Rückgängig“`)

    const room = () => page.evaluate(() => document.documentElement.style.scrollPaddingBlockStart)
    const barHeight = () => bar.evaluate((element) => (element as HTMLElement).offsetHeight)
    expect(parseFloat(await room()) || 0, `${name}: room in the text`).toBe(
      stays ? site + (await barHeight()) + 8 : 0,
    )
    if (stays) {
      // A change behind the bar comes out from under it.
      const { top, bar: covered } = await readCaret(page)
      await page.evaluate((way) => scrollBy({ top: way, behavior: 'instant' }), top - covered + 60)
      await page.keyboard.press('ControlOrMeta+y')
      expect(await sentText(page)).toContain('Neu: ')
      await expectCaretInView(page, `${name}: a change behind the bar`)

      // In a narrower window the buttons take more rows, and the room follows.
      const before = await barHeight()
      await page.setViewportSize({ width: width === 1280 ? 520 : 250, height: 1200 })
      await expect.poll(barHeight, name).toBeGreaterThan(before)
      await expect
        .poll(async () => parseFloat(await room()), name)
        .toBe(site + (await barHeight()) + 8)
    }
    await page.getByRole('button', { name: 'Speichern' }).focus()
    await expect.poll(room, `${name}: room elsewhere`).toBe('')
  }

  // It goes with the text and never lies over the keys below it.
  await page.setViewportSize({ width: 1280, height: 800 })
  await openEditor(page, { text: LONG_TEXT, after: '<div style="height: 100vh"></div>' })
  const keys = page.locator('.rich-text-editor + .disclosure')
  await keys.locator('summary').click()
  const over = await keys.evaluate((keys) => {
    const bar = document.querySelector('.toolbar')!
    return [200, 100, 0, -200].map((goal) => {
      scrollBy({ top: keys.getBoundingClientRect().top - goal, behavior: 'instant' })
      return Math.round(bar.getBoundingClientRect().bottom - keys.getBoundingClientRect().top)
    })
  })
  expect(Math.max(...over), 'the bar over the keys').toBeLessThanOrEqual(0)
}

/**
 * After „Zurück“ the editor shows what somebody had written, whether the browser keeps the page or loads it again, and
 * whether it fills the text area before the script runs or later.
 *
 * @param page - The page.
 */
export async function checkEditorReturn(page: Page): Promise<void> {
  const code = await bundled(...PAGES)
  await page.route('**/editor.js', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: code }),
  )
  for (const script of [
    '<script src="/editor.js"></script>',
    '<script type="module" src="/editor.js"></script>',
  ]) {
    await openEditor(page, { text: '<p>Ein Bild</p>', script })
    await clickInto(page, 'Bild')
    await page.keyboard.press('Home')
    await page.keyboard.type('Neu: ')
    await page.goto('/')
    await page.goBack()
    await expect(textOf(page), script).toHaveText('Neu: Ein Bild')
    expect(await sentText(page), script).toBe('<p>Neu: Ein Bild</p>')
    // Whoever has not written anything since has nothing to take back, or one press would delete all of it.
    if (await page.evaluate(() => performance.getEntriesByType('navigation').length))
      expect((await readBar(page)).gray, script).toContain('undo')
  }
}

/**
 * Until the script comes, nobody sees HTML in the place of a text, and nothing moves when it is there. Where it does not
 * come, the text area shows after three seconds, without a bar that does nothing.
 *
 * @param page - The page.
 */
export async function checkEditorBeforeScript(page: Page): Promise<void> {
  const text = '<p>Ein Bild</p>'
  await openEditor(page, { text, script: '' })
  const field = page.locator('.rich-text-editor')
  const area = field.locator('> textarea')
  const parts = [field.locator('> .toolbar'), page.locator('.rich-text-editor + .disclosure')]
  /** Where the bar stands, and what follows the text. */
  const places = () =>
    page
      .locator('.toolbar, .disclosure')
      .evaluateAll((parts) => parts.map((part) => part.getBoundingClientRect().top))
  const before = await places()
  // The animation runs on the time of the browser.
  const shows = (part: Locator) => part.evaluate((element) => getComputedStyle(element).visibility)
  if ((await shows(area)) === 'hidden')
    for (const part of parts) expect(await shows(part)).toBe('hidden')
  await expect.poll(() => shows(area), { timeout: 5000 }).toBe('visible')
  for (const part of parts) expect(await shows(part)).toBe('hidden')
  await expect(area).toHaveValue(text)

  // Whoever writes there meanwhile, line by line and without HTML, goes on at the same place, without a lost letter.
  const code = await bundled(...PAGES)
  const comeLate = () =>
    page.evaluate((code) => {
      const script = document.createElement('script')
      script.textContent = code
      document.body.append(script)
      return document.activeElement!.className || document.activeElement!.localName
    }, code)
  await area.fill('eins\nzwei <3 & mehr')
  await area.evaluate((area: HTMLTextAreaElement) => area.setSelectionRange(9, 9))
  expect(await comeLate()).toContain('rich-text-editor-text')
  await page.keyboard.type('!')
  expect(await sentText(page)).toBe('<p>eins</p><p>zwei! &lt;3 &amp; mehr</p>')
  for (const part of parts) expect(await shows(part)).toBe('visible')
  expect(await places(), 'nothing moves').toEqual(before.map((place) => expect.closeTo(place, 0)))

  // From everybody else the text takes no focus.
  await openEditor(page, { text, script: '' })
  expect(await comeLate()).toBe('body')
}

/** A text with parts that the editor does not have, and one without. */
const OLD_TEXT =
  '<p>Unser Fest</p><p><img src="fest.jpg" alt="Zwei Menschen tanzen"></p><table><tbody><tr><td>Montag</td><td>18 Uhr</td></tr></tbody></table><blockquote><p>Bis bald</p></blockquote>'
const FITTING_TEXT =
  '<h2>Titel</h2><p>Ein <strong>Bild</strong><br>mit <a href="https://www.w3.org/">Link</a></p><ul><li>eins</li></ul><ol><li><p><span lang="en">two</span></p></li></ol>'

/**
 * An older text can hold something that this editor does not have. The field says so before anybody changes it, and
 * until then the form sends the text as it was, also after „Leeren“.
 *
 * @param page - The page.
 */
export async function checkEditorOldText(page: Page): Promise<void> {
  const text = textOf(page)
  const warning = page.locator('.field > .notice-warning')
  const hint = 'Gib jedem Abschnitt eine Überschrift.'
  for (const [value, isOld] of [
    ['', false],
    ['nur Wörter', false],
    [FITTING_TEXT, false],
    [OLD_TEXT, true],
  ] as const) {
    await openEditor(page, { text: value })
    await expect(warning, value).toBeVisible({ visible: isOld })
    const says =
      'Achtung Nicht alles aus diesem Text passt in den Editor. Der Editor kennt zum Beispiel keine Bilder, Tabellen und Zitate. Wenn du den Text änderst und speicherst, verschwinden die Bilder. Von Tabellen und Zitaten bleiben nur die Wörter.'
    await expect(text, value).toHaveAccessibleDescription(isOld ? `${hint} ${says}` : hint)
  }
  await openEditor(page, { text: '<P>Ein altes Programm</P>' })
  await expect(text).toHaveText('Ein altes Programm')

  await openEditor(page, { text: OLD_TEXT })
  await expect(text).toHaveText('Unser FestMontag; 18 UhrBis bald')
  expect(await sentText(page), 'nobody has changed it').toBe(OLD_TEXT)
  await clickInto(page, 'Unser')
  await page.keyboard.press('Home')
  await page.keyboard.type('Neu: ')
  expect(await sentText(page)).toBe('<p>Neu: Unser Fest</p><p>Montag; 18 Uhr</p><p>Bis bald</p>')
  await page.keyboard.press('ControlOrMeta+z')
  expect(await sentText(page), 'everything taken back').toBe(OLD_TEXT)
  await page.keyboard.press('ControlOrMeta+y')
  expect(await sentText(page)).toContain('Neu: ')
  await page.getByRole('button', { name: 'Leeren' }).click()
  await expect(text).toHaveText('Unser FestMontag; 18 UhrBis bald')
  await settled(page)
  expect(await sentText(page), 'after „Leeren“').toBe(OLD_TEXT)
  await clickInto(page, 'Unser')
  await page.keyboard.type('x')
  await page.keyboard.press('ControlOrMeta+z')
  expect(await sentText(page), 'taken back after „Leeren“').toBe(OLD_TEXT)

  // A field without this message works, too, and so does one without a hint.
  for (const field of [
    FIELD.replace(/<div\s+class="notice[\s\S]*?<\/div>/, ''),
    FIELD.replace(/<p class="field-hint[\s\S]*?<\/p>/, '').replace(
      /aria-describedby="beitrag-hint"/,
      '',
    ),
  ]) {
    await openEditor(page, { text: OLD_TEXT, field })
    await clickInto(page, 'Unser')
    await expect(warning).toHaveCount(field.includes('notice') ? 1 : 0)
    if (!field.includes('notice')) continue
    await expect(text).toHaveAccessibleDescription(/^Achtung Nicht alles/)
    await expect(text).toHaveAttribute('aria-describedby', /^\s*beitrag-warning$/)
  }

  // It is as wide as the text, also with a single sentence.
  await openEditor(page, {
    text: OLD_TEXT,
    field: FIELD.replace(/<p>\s*Der Editor kennt[\s\S]*?<\/p>/, ''),
  })
  await expect(warning).toHaveText(/passt in den Editor\.\s*$/)
  const widths = [warning, text].map(async (part) => (await part.boundingBox())!.width)
  expect(await widths[0]).toBeCloseTo(await widths[1], 1)
}

/** The two lines with which the page shows how a script of the website reaches the editor and marks a place in it. */
const [, REACH, SHOW] =
  /`(document\.getElementById\('beitrag'\)\.editor)`[\s\S]*?`(editor\.chain\(\)[^`]+)`/.exec(
    readFileSync(new URL('../../docs/komponenten/rich-text-editor.md', import.meta.url), 'utf8'),
  )!

/**
 * A question before a text goes online leads to its place in the text, with two lines that the page prints for a script
 * of the website: the words are marked and in view, and somebody can change them at once.
 *
 * @param page - The page.
 */
export async function checkEditorPlace(page: Page): Promise<void> {
  for (const height of [560, 800]) {
    await page.setViewportSize({ width: 1280, height })
    await openEditor(page, { text: LONG_TEXT })
    await goToEnd(page)
    await page.getByRole('button', { name: 'Speichern' }).focus()
    await page.evaluate(
      ([reach, show]) => {
        const find = new Function(
          'words',
          `
          const editor = ${reach}
          let from
          editor.state.doc.descendants((node, place) => {
            if (node.isText && node.text.startsWith(words)) from = place
          })
          const to = from + words.length
          ${show}
        `,
        )
        find('Absatz 14.')
      },
      [REACH, SHOW],
    )
    await expect(textOf(page)).toBeFocused()
    expect(await marked(page)).toBe('Absatz 14.')
    await expectCaretInView(page, `a place, ${height} px`)
    await page.keyboard.press('ControlOrMeta+b')
    expect(await sentText(page)).toContain('<p><strong>Absatz 14.</strong> Ein')
  }
}

/**
 * The numbers of a long list stand inside the frame of the text, and on a page inside its column, not in the margin.
 *
 * @param page - The page.
 */
export async function checkEditorNumbers(page: Page): Promise<void> {
  await page.setViewportSize({ width: 390, height: 1600 })
  const items = Array.from({ length: 24 }, (_, index) => `<li><p>Punkt ${index + 1}</p></li>`)
  const list = `<ol>${items.join('')}</ol>`
  await openEditor(page, { text: list, after: `<div class="prose">${list}</div>` })
  for (const [where, box, inside] of [
    ['the editor', '.rich-text-editor-text', 2],
    ['a page', 'main > .prose', 0],
  ] as const) {
    const list = page.locator(`${box} > ol`)
    await list.scrollIntoViewIfNeeded()
    // From the edge of the window to that of the column, or to the frame and the first pixels behind it.
    const { left, top, height } = await list.evaluate((list, box) => {
      const { top, height } = list.getBoundingClientRect()
      return { left: list.closest(box)!.getBoundingClientRect().left, top, height }
    }, box)
    const strip = () =>
      page.screenshot({ clip: { x: left + inside - 8 * +!inside, y: top, width: 8, height } })
    const shown = await strip()
    await page.addStyleTag({ content: `${box} > ol { list-style: none !important }` })
    expect((await strip()).equals(shown), `a number in the margin of ${where}`).toBe(true)
  }
}

/** The pages whose scripts stand in one file where the buttons show symbols alone. */
const PAGES_WITH_NAMES = PAGES.toSpliced(-1, 0, 'tooltip')

/**
 * In every form of its bar the editor does the same, and says it in the same words, also when somebody hits the symbol
 * inside a button. The reason of a gray button opens right below it, and a tooltip names a symbol without a word.
 *
 * @param page - The page.
 * @param labels - What the buttons show.
 */
export async function checkEditorForms(page: Page, labels: (typeof LABELS)[number]): Promise<void> {
  await page.setViewportSize({ width: 1000, height: 900 })
  const script = `<script>${await bundled(...PAGES_WITH_NAMES)}</script>`
  for (const { look } of FORMS.filter((form) => form.labels === labels)) {
    const form = `${labels}, ${look}`
    await openEditor(page, {
      field: inForm(FIELD_WITH_MORE, look, labels),
      text: '<p>Ein Bild</p>',
      script,
    })
    await mark(page, 'Bild')
    await press(page, 'Verlinken')
    await expect(page.getByRole('dialog').getByLabel(WORDS), form).toHaveValue('Bild')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog'), form).toHaveCount(0)

    await clickInto(page, 'Ein')
    await press(page, 'Überschrift')
    expect(await sentText(page), form).toBe('<h2>Ein Bild</h2>')
    await expect(heard(page), form).toHaveText('„Überschrift“ ist eingeschaltet.')
    await expect(textOf(page), form).toBeFocused()

    const bold = page.locator('.toolbar label', { has: page.locator('[data-command="bold"]') })
    await press(page, 'Fett')
    const reason = page.locator('.popover-reason:popover-open')
    await expect(reason, form).toHaveText('Überschriften sind immer fett.')
    const [button, below] = [(await bold.boundingBox())!, (await reason.boundingBox())!]
    expect(below.y - button.y - button.height, `${form}: below its button`).toBeCloseTo(8, 0)
    expect(below.x, `${form}: at its start`).toBeCloseTo(button.x, 0)
    await page.keyboard.press('Escape')

    await press(page, 'Rückgängig')
    expect(await sentText(page), form).toBe('<p>Ein Bild</p>')
    await expect(heard(page), form).toHaveText(
      '„Überschrift“ ist wieder ausgeschaltet. Hier steht jetzt: Ein Bild',
    )

    // A name shows beside a symbol without a word only, and „Englisch“, which has no symbol, keeps its word.
    await page.mouse.move(500, 890)
    const names: [string, number][] = [
      ['Fett', labels === 'symbols' ? 1 : 0],
      ['Englisch', 0],
    ]
    for (const [word, count] of names) {
      await page.locator('.toolbar label').filter({ hasText: word }).hover()
      await page.waitForTimeout(400)
      await expect(nameSign(page), `${form}: the name of „${word}“`).toHaveCount(count)
    }
  }
}

/**
 * With symbols alone the name of the button that Alt+F10 leads to shows at once, and the Escape key closes it first. The
 * list below the text therefore names Alt+F10 alone, which leads there and back with one press each, so that whatever
 * somebody types then stands in the text. The name of a symbol can lie over what somebody wants to click: a click on it
 * takes neither the focus nor the marked words from the text.
 *
 * @param page - The page.
 */
export async function checkEditorNames(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1000, height: 900 })
  await openEditor(page, {
    field: inForm(FIELD, 'separate', 'symbols'),
    text: '<p>Ein Bild</p>',
    script: `<script>${await bundled(...PAGES_WITH_NAMES)}</script>`,
  })
  const ways = page.locator('.shortcut-list > div').filter({ hasText: /Zu den Buttons|Zurück in/ })
  await expect(ways.locator('dd')).toHaveText(['Alt+F10', 'Alt+F10'], { useInnerText: false })
  const sign = nameSign(page)

  await clickInto(page, 'Bild')
  await page.keyboard.press('End')
  await page.keyboard.press('Alt+F10')
  await expect(sign, 'the name of the first button').toHaveText('Rückgängig')
  // The pointer still lies on the words, where the name has opened: browsers tell the page so after a moment.
  await page.waitForTimeout(400)
  await page.keyboard.press('Alt+F10')
  await expect(sign, 'gone with the focus').toHaveCount(0)
  await page.keyboard.type('er')
  expect(await sentText(page), 'back with one press').toBe('<p>Ein Bilder</p>')

  await page.keyboard.press('Alt+F10')
  await expect(sign).toHaveText('Rückgängig')
  await page.keyboard.press('Escape')
  await expect(sign, 'the first Escape closes the name').toHaveCount(0)
  await expect(control(page, 'undo'), 'and nothing else').toBeFocused()
  await page.keyboard.press('Escape')
  await page.keyboard.type('n')
  expect(await sentText(page), 'the second Escape leads back').toBe('<p>Ein Bildern</p>')

  await mark(page, 'Bildern')
  const button = page.locator('.toolbar label', { has: page.locator('[data-command="bold"]') })
  await button.hover()
  await expect(sign).toHaveText('Fett')
  const { x, y, width, height } = (await sign.boundingBox())!
  await page.mouse.move(x + width / 2, y + height / 2, { steps: 4 })
  await expect(sign, 'a pointer may rest on it').toHaveCount(1)
  await page.mouse.down()
  await page.mouse.up()
  await expect(sign, 'a click closes the name').toHaveCount(0)
  await expect(textOf(page), 'and leaves the focus').toBeFocused()
  expect(await marked(page), 'and the marked words').toBe('Bildern')
  await page.keyboard.type('Foto')
  expect(await sentText(page)).toBe('<p>Ein Foto</p>')
}

/**
 * What a part of a page consists of: its elements with their classes and their words, whatever stands between them.
 * Without the words that a script writes into a line for screen readers, the comments that Vue leaves, and the reasons of
 * gray buttons, which the library takes away with the gray.
 */
const readStructure = (part: Locator): Promise<unknown> =>
  part.evaluate((root) => {
    const read = (node: Node): unknown[] => {
      if (node instanceof Comment) return []
      if (node instanceof Element && node.matches('.popover-reason')) return []
      if (node instanceof Element && node.matches('[role="status"]')) return [node.localName]
      if (node instanceof Element)
        return [[node.localName, [...node.classList].sort(), [...node.childNodes].flatMap(read)]]
      const words = node.textContent!.trim().replace(/\s+/g, ' ')
      return words ? [words] : []
    }
    return read(root)
  })

/** The parts of the example that change with the form of the bar. */
const CHANGING = ['.toolbar', '.disclosure-title', '.shortcut-list']

/**
 * Above the example people choose the form of its bar. Its HTML is then what the pages print for this form, and what
 * somebody has written stays. A browser that shows a choice again after a reload shows the bar that belongs to it.
 *
 * @param page - The page.
 */
export async function checkEditorChoice(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  const segments = {
    separate: 'Einzeln',
    'in-blocks': 'In Blöcken',
    'in-frame': 'Im Rahmen',
    words: 'Wörter',
    symbols: 'Symbole',
    both: 'Beides',
  }
  const expected: Record<string, unknown[]> = {}
  for (const { look, labels } of FORMS) {
    await openWithStyles(page, inForm(FIELD, look, labels))
    expected[`${labels}, ${look}`] = await Promise.all(
      CHANGING.map((part) => readStructure(page.locator(part))),
    )
  }

  await page.goto('/komponenten/rich-text-editor')
  await untilScriptsHaveRun(page)
  const stage = page.locator('.example-with-script .example-stage')
  const read = () => Promise.all(CHANGING.map((part) => readStructure(stage.locator(part))))
  const choose = (word: string) => stage.getByRole('radio', { name: word, exact: true }).check()
  await stage.locator('.rich-text-editor-text > *').first().click()
  await settled(page)
  await stage.locator('.toolbar label').filter({ hasText: 'Überschrift' }).click()
  const isOn = stage.locator('[data-command="heading"]')
  for (const { look, labels } of FORMS) {
    const form = `${labels}, ${look}`
    await choose(segments[look])
    await choose(segments[labels])
    expect(await read(), form).toEqual(expected[form])
    await expect(isOn, `${form}: what is on stays on`).toBeChecked()
    await expect(stage.locator('.rich-text-editor-text h2'), form).toHaveCount(1)
  }

  // A symbol of the bar and one in the header: each has one sign with its name, and none stays on another page.
  await choose(segments.symbols)
  const signs = page.locator('.tooltip').filter({ visible: true })
  await stage.locator('.toolbar label').filter({ hasText: 'Fett' }).hover()
  await expect(signs).toHaveText(['Fett'])
  const header = page.locator('.manual-header .segment').filter({ hasText: 'Dunkel' })
  await header.hover()
  await expect(signs).toHaveText(['Dunkel'])

  await page.reload()
  await untilScriptsHaveRun(page)
  const words = await stage.locator('.segment:has(:checked)').allTextContents()
  const chosen = words.map(
    (word) => Object.entries(segments).find(([, name]) => name === word.trim())![0],
  )
  expect(chosen, 'one form after a reload').toHaveLength(2)
  await expect.poll(read, 'after a reload').toEqual(expected[chosen.reverse().join(', ')])

  await choose(segments.symbols)
  await stage.locator('.toolbar label').filter({ hasText: 'Fett' }).hover()
  await expect(signs).toHaveText(['Fett'])
  await page
    .getByRole('link', { name: 'Toolbar', exact: true })
    .first()
    .evaluate((link: HTMLElement) => link.click())
  await expect(page.locator('h1')).toHaveText('Toolbar')
  await expect(signs).toHaveCount(0)
  await header.hover()
  await expect(signs).toHaveText(['Dunkel'])
}

/**
 * The example on the page: people can do there what the sentence above it suggests, and find the text of the first
 * picture then. It leaves nothing behind when they go to another page.
 *
 * @param page - The page.
 */
export async function checkEditorExample(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/komponenten/rich-text-editor')
  await untilScriptsHaveRun(page)
  const stage = page.locator('.example-with-script .example-stage')
  const text = stage.locator('.rich-text-editor-text')
  await expect(text).toHaveText(/^Was in einen Alternativtext gehört/)
  const button = (word: string) => stage.locator('.toolbar label').filter({ hasText: word })
  const lines = text.locator('> *')
  await lines.first().click()
  await button('Überschrift').click()
  await expect(text.locator('h2')).toHaveText('Was in einen Alternativtext gehört')
  await lines.nth(2).click()
  await settled(page)
  await page.keyboard.press('Home')
  for (let line = 0; line < 2; line++) await page.keyboard.press('Shift+ArrowDown')
  await page.keyboard.press('Shift+End')
  await button('Liste').click()
  await expect(text.locator('li')).toHaveCount(3)
  const pictured = page.locator('.example-stage[inert] .rich-text-editor-text').first()
  const read = async (part: Locator) => (await part.innerText()).split(/\n+/)
  expect(await read(text)).toEqual(await read(pictured))

  // The dialog belongs to the example, too.
  await lines.last().click()
  await settled(page)
  await page.keyboard.press('End')
  await stage.getByRole('button', { name: 'Verlinken' }).click()
  const dialog = page.getByRole('dialog', { name: 'Link einfügen' })
  await expect(dialog).toBeVisible()
  // The library waits with a timer, which no test moves forward.
  await page.waitForTimeout(DIALOG_OPENS)
  await dialog.locator('.button').click()
  await expect(dialog.locator('.field-error').first()).toBeVisible()
  await dialog.getByLabel(ADDRESS).fill('w3.org')
  await dialog.getByLabel(WORDS).fill('W3C')
  await page.keyboard.press('Enter')
  await expect(text.locator('a')).toHaveText('W3C')

  await page.getByRole('link', { name: 'Toolbar', exact: true }).first().click()
  await expect(page.locator('h1')).toHaveText('Toolbar')
  await page.goBack()
  await expect(text).toHaveText(/^Was in einen Alternativtext gehört/)
  await expect(text.locator('h2')).toHaveCount(0)
}
