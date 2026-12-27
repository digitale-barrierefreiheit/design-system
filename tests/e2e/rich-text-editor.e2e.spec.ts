/**
 * Rich Text Editor as a component (docs/komponenten/rich-text-editor.md, D-109).
 *
 * What has to work in every engine stands in rich-text-editor.ts: the place of the text area, the buttons and the keys,
 * lists, marked words, the ways between text and bar, writing, links, the bar that stays in view, dictation, an error,
 * an older text, „Zurück“, every form of the bar and the example that people can use; what people paste stands in
 * rich-text-editor-paste.ts.
 * Here stand what screen readers get, the words of the page beside what the script does, every element that somebody
 * could paste, the colors as they are painted in every mode, the frame and the focus ring, the sizes, narrow windows,
 * large text and a zoom with two fingers, the list of keys, paper, a browser without scripts and the pictures.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { DIALOG_OPENS } from './above-page'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio, shownAt } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { openWithStyles, untilScriptsHaveRun } from './samples'
import {
  checkEditorAddresses,
  checkEditorBar,
  checkEditorBeforeScript,
  checkEditorButtons,
  checkEditorChoice,
  checkEditorDictation,
  checkEditorError,
  checkEditorExample,
  checkEditorField,
  checkEditorForms,
  checkEditorHeld,
  checkEditorHeldByKeys,
  checkEditorKinds,
  checkEditorLinks,
  checkEditorHaste,
  checkEditorOldAddress,
  checkEditorLists,
  checkEditorNames,
  checkEditorNumbers,
  checkEditorOldText,
  checkEditorPlace,
  checkEditorReturn,
  checkEditorSelection,
  checkEditorShortcuts,
  checkEditorUndo,
  checkEditorWays,
  checkEditorWriting,
  checkTwoEditors,
  clickInto,
  EDITOR,
  ERROR,
  FIELD,
  FIELD_WITH_ERROR,
  FIELD_WITH_MORE,
  FORMS,
  LABELS,
  FRAMED,
  HEADING,
  inForm,
  LONG_TEXT,
  MORE,
  openEditor,
  SCROLLED,
  select,
  sentText,
  SHORTCUTS,
  SIDES,
  textOf,
  WINDOW,
  withText,
} from './rich-text-editor'
import {
  checkEditorLostPictures,
  checkEditorOldParts,
  checkEditorPastedAddresses,
  checkEditorPasting,
} from './rich-text-editor-paste'
import { brokenWords } from './toolbar'

const MARKDOWN = readFileSync(
  new URL('../../docs/komponenten/rich-text-editor.md', import.meta.url),
  'utf8',
)

/** Errors that the scripts of a page throw. */
let errors: string[]
test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', ({ message }) => errors.push(message))
})
test.afterEach(() => expect(errors, 'errors of the scripts').toEqual([]))

test('the editor takes the place of its text area, with its name and its state', ({ page }) =>
  checkEditorField(page))

test('every button does what the page says, and „Rückgängig“ says what has changed', ({ page }) =>
  checkEditorButtons(page))

test('one kind of paragraph takes the place of another, and a heading is always bold', ({ page }) =>
  checkEditorKinds(page))

test('„Rückgängig“ leads to what it has changed and says what stands there', ({ page }) =>
  checkEditorUndo(page))

test('each marked paragraph becomes an entry of one list, and no key leaves two in one', ({
  page,
}) => checkEditorLists(page))

test('marked words stay marked, and people see them, while they go to the buttons', ({ page }) =>
  checkEditorSelection(page))

test('whoever dictates and names a button stays in the text', ({ page }) =>
  checkEditorDictation(page))

test('the keys do what the buttons do, and no others do anything', ({ page }) =>
  checkEditorShortcuts(page))

test('the Tab key leaves the text, and three ways lead between it and the bar', ({ page }) =>
  checkEditorWays(page))

test('nothing turns into something else while people write', ({ page }) => checkEditorWriting(page))

test('the dialog makes, changes and removes a link and says what is missing', ({ page }) =>
  checkEditorLinks(page))

test('a new address of a link takes the place of the old one', ({ page }) =>
  checkEditorOldAddress(page))

test('what somebody writes the moment the dialog opens stays', ({ page }) => checkEditorHaste(page))

test('an address that somebody types is completed, and only real ones count', ({ page }) =>
  checkEditorAddresses(page))

test('two editors share one dialog', ({ page }) => checkTwoEditors(page))

test('what people paste keeps its meaning and nothing else', ({ page }) => checkEditorPasting(page))

test('an address that somebody pastes becomes a link or makes one', ({ page }) =>
  checkEditorPastedAddresses(page))

test('a picture stays out, says so and changes nothing', ({ page }) =>
  checkEditorLostPictures(page))

test('„Rückgängig“ stays under the pointer, and what has changed shows below the bar', ({ page }) =>
  checkEditorHeld(page))

test('„Rückgängig“ keeps its place for people who press it with a key', ({ page }) =>
  checkEditorHeldByKeys(page))

test('the bar stays in view where it leaves room, and never covers the caret', ({ page }) =>
  checkEditorBar(page))

test('the link of an Error Summary leads into the text', ({ page }) => checkEditorError(page))

test('after „Zurück“ the text is there again', ({ page }) => checkEditorReturn(page))

test('nobody sees HTML before the script comes, and a text area where it does not', ({ page }) =>
  checkEditorBeforeScript(page))

test('an older text says what it would lose, and stays as it is until then', ({ page }) =>
  checkEditorOldText(page))

test('an older text loses no word, and its languages stay', ({ page }) => checkEditorOldParts(page))

test('a script of the website marks a place in the text', ({ page }) => checkEditorPlace(page))

test('the numbers of a long list stand inside the text', ({ page }) => checkEditorNumbers(page))

for (const labels of LABELS)
  test(`the editor does the same in every form of its bar, and names every symbol, ${labels}`, ({
    page,
  }) => checkEditorForms(page, labels))

test('one key leads to the symbols and back, and a click on their names leaves the marked words', ({
  page,
}) => checkEditorNames(page))

test('people can try an editor on the page', ({ page }) => checkEditorExample(page))

test('people choose the form of the bar there, and get what the pages print for it', ({ page }) =>
  checkEditorChoice(page))

/** A text with everything that the editor knows, also a word in another language in a link. */
const RICH =
  '<h2>Titel</h2><p>Ein <strong>Bild</strong> mit <span lang="en">Captions</span> und ein <a href="https://www.w3.org/">Link ins <span lang="en">Web</span></a>.</p><h3>Teil</h3><ul><li><p>eins</p></li><li><p>zwei</p></li></ul><ol><li><p>drei</p></li></ol><p>Ende</p>'

test('screen readers get a field with headings, lists and links in it, and named buttons', async ({
  page,
}) => {
  await openEditor(page, { text: RICH, field: FIELD_WITH_MORE })
  const [text] = await accessibleElements(page, '.rich-text-editor-text')
  expect(text).toMatchObject({
    role: 'textbox',
    name: 'Text des Beitrags',
    description: 'Gib jedem Abschnitt eine Überschrift.',
  })
  expect(['required', 'multiline', 'invalid'].map(text.state)).toEqual(['true', 'true', 'false'])

  const read = async (selector: string) =>
    (await accessibleElements(page, selector)).map(({ role, name }) => [role, name])
  const headings = await accessibleElements(page, '.rich-text-editor-text :is(h2, h3)')
  expect(headings.map(({ role, name, state }) => [role, name, state('level')])).toEqual([
    ['heading', 'Titel', '2'],
    ['heading', 'Teil', '3'],
  ])
  expect(await read('.rich-text-editor-text :is(ul, ol)')).toEqual([
    ['list', ''],
    ['list', ''],
  ])
  expect((await read('.rich-text-editor-text li')).map(([role]) => role)).toEqual([
    'listitem',
    'listitem',
    'listitem',
  ])
  expect(await read('.rich-text-editor-text a')).toEqual([['link', 'Link ins Web']])
  // The text area is there for the form alone.
  expect(await read('.rich-text-editor > textarea')).toEqual([['none', '']])

  expect(await read('.toolbar')).toEqual([['group', 'Text gestalten']])
  expect(await read('.toolbar-skip')).toEqual([['link', 'Zum Text springen']])
  expect(await read('.toolbar :is(button, input)')).toEqual([
    ['button', 'Rückgängig'],
    ['button', 'Wiederholen'],
    ['checkbox', 'Überschrift'],
    ['checkbox', 'Unterüberschrift'],
    ['checkbox', 'Fett'],
    ['checkbox', 'Englisch'],
    ['button', 'Verlinken'],
    ['checkbox', 'Liste'],
    ['checkbox', 'Nummerierung'],
  ])
  const reasons = async () => {
    const buttons = await accessibleElements(page, '.toolbar :is(button, input)')
    const isGray = ({ state }: (typeof buttons)[0]) => state('disabled') === 'true'
    for (const button of buttons)
      if (!isGray(button)) expect(button.description, button.name).toBe('')
    return buttons.filter(isGray).map(({ name, description }) => [name, description])
  }
  const NOTHING = [
    ['Rückgängig', 'Es gibt nichts rückgängig zu machen.'],
    ['Wiederholen', 'Es gibt nichts zu wiederholen.'],
  ]
  const ALWAYS_BOLD = ['Fett', 'Überschriften sind immer fett.']
  // The caret stands in the first heading at the start.
  expect(await reasons()).toEqual([
    ...NOTHING,
    ['Unterüberschrift', 'Über diesem Absatz fehlt noch eine Überschrift.'],
    ALWAYS_BOLD,
  ])
  await clickInto(page, 'Teil')
  expect(await reasons()).toEqual([...NOTHING, ALWAYS_BOLD])
  await clickInto(page, 'Ende')
  expect(await reasons()).toEqual(NOTHING)

  await page.keyboard.press('ControlOrMeta+k')
  await expect(page.getByRole('dialog', { name: 'Link einfügen' })).toBeVisible()
  expect(await read('dialog input')).toEqual([
    ['textbox', 'Adresse der Seite'],
    ['textbox', 'Linktext'],
  ])
  // As the page of the Dialog asks for: the first field takes the focus. Phones begin no address with a capital letter.
  const address = page.locator('dialog [autofocus]')
  await expect(address).toHaveAccessibleName('Adresse der Seite')
  await expect(address).toHaveAttribute('inputmode', 'url')
  await expect(address).toHaveAttribute('autocapitalize', 'none')
})

test('the page names the buttons, their order and all keys as they are', async ({ page }) => {
  await openEditor(page, { text: '<p>Ein Bild</p>' })
  const names = await page
    .locator('.toolbar-group > :is(button, label)')
    .evaluateAll((buttons) => buttons.map((button) => button.textContent.trim()))
  const [, table] = /in dieser Reihenfolge:\n\n([\s\S]*?)\n\n/.exec(MARKDOWN)!
  expect([...table.matchAll(/„([^“]+)“/g)].map(([, name]) => name)).toEqual(names)

  // Every key stands in the table and in the field itself, for a keyboard with „Strg“ and for a Mac.
  const words = { ControlOrMeta: 'Strg', Shift: 'Umschalt', Alt: 'Alt' } as Record<string, string>
  const keys = [
    ...SHORTCUTS,
    ['ControlOrMeta+k', 'link'],
    ['ControlOrMeta+z', 'undo'],
    ['ControlOrMeta+y', 'redo'],
  ].map(([keys, command]) => [
    keys
      .split('+')
      .map((key) => words[key] ?? key.toUpperCase())
      .join('+'),
    command,
  ])
  const list = await page
    .locator('.shortcut-list > div')
    .evaluateAll((rows) => rows.map((row) => [...row.children].map((part) => part.textContent)))
  for (const [key, command] of keys) {
    const button = page.locator(`.toolbar [data-command="${command}"]`)
    const name = await button.evaluate((node) => (node.closest('label') ?? node).textContent.trim())
    expect(MARKDOWN, key).toMatch(new RegExp(`\\| [^|]*${key.replaceAll('+', '\\+')}[^|]* \\| `))
    const [, shown] = list.find(([wish]) => wish === name)!
    expect(shown.split(' oder '), name).toContain(key)
  }
  // The other keys lead somewhere or belong to what people type, and the page names each of them, too.
  const others = list.filter(([wish]) => !names.includes(wish!)).map(([, shown]) => shown)
  expect(others).toEqual([
    'Alt+F10',
    'Alt+F10 oder Escape-Taste',
    'Umschalt+Eingabetaste',
    'Eingabetaste in einem leeren Punkt',
  ])
  const written = MARKDOWN.replaceAll('<wbr>', '')
  for (const key of ['Alt+F10', 'Escape-Taste', 'Umschalt+Eingabetaste', 'Eingabetaste'])
    expect(written, key).toMatch(new RegExp(`^\\| ${key.replaceAll('+', '\\+')}[^|]* \\| `, 'm'))
})

/** The elements that the page allows, each with the only attribute that it may have. */
const ALLOWED: Record<string, string> = {
  p: '',
  br: '',
  h2: '',
  h3: '',
  strong: '',
  a: 'href',
  ul: '',
  ol: '',
  li: '',
  span: 'lang',
}

test('whatever somebody pastes, the text holds only what the page allows', async ({ page }) => {
  await openEditor(page)
  const tags =
    'a abbr address article aside audio b base blockquote button canvas center cite code dd del details dfn dialog div dl dt em embed fieldset figcaption figure font footer form frame h1 h2 h3 h4 h5 h6 header hr i iframe img input ins kbd label legend li link main map mark marquee math menu meta meter nav object ol option output p picture pre progress q ruby s samp script section select slot small span strike strong style sub summary sup svg table td template textarea tfoot th time title tr tt u ul var video wbr xmp o:p'.split(
      ' ',
    )
  const attributes =
    'id="x" class="y" style="color:red;font-weight:700;position:fixed" lang="fr" dir="rtl" title="z" onclick="alert(1)" href="https://a.example/" src="x" data-x="1" align="center" target="_blank" contenteditable="false" tabindex="3" role="button" hidden start="4" colspan="2"'
  const found = await textOf(page).evaluate(
    (element, { tags, attributes, allowed }) => {
      const { editor } = element as unknown as { editor: any }
      const problems: string[] = []
      for (const outer of ['p', 'ul', 'table', 'div', 'h2', 'blockquote'])
        for (const tag of tags) {
          editor.commands.setContent('<p>Anfang</p>')
          editor.commands.focus('end')
          editor.view.pasteHTML(
            `<${outer} ${attributes}><${tag} ${attributes}>Wort <b ${attributes}>fett</b></${tag}></${outer}>`,
          )
          const page = new DOMParser().parseFromString(editor.getHTML(), 'text/html')
          for (const part of page.body.querySelectorAll('*'))
            for (const name of [part.localName, ...part.getAttributeNames()])
              if (name === part.localName ? !(name in allowed) : name !== allowed[part.localName])
                problems.push(`<${outer}><${tag}>: ${part.outerHTML}`)
          if (page.body.querySelector(':is(ul, ol) :is(ul, ol), li > p + p, li li'))
            problems.push(`<${outer}><${tag}>: ${page.body.innerHTML}`)
        }
      return problems
    },
    { tags, attributes, allowed: ALLOWED },
  )
  expect(found).toEqual([])
})

const MODES = {
  light: { colorScheme: 'light' },
  dark: { colorScheme: 'dark' },
  'light, more contrast': { colorScheme: 'light', contrast: 'more' },
  'dark, more contrast': { colorScheme: 'dark', contrast: 'more' },
  'a light contrast theme': { colorScheme: 'light', forcedColors: 'active' },
  'a dark contrast theme': { colorScheme: 'dark', forcedColors: 'active' },
} as const

const contrast = (one: string, other: string) => ratio(luminance(one), luminance(other))

/** Every word of the text with its color and what lies below it, from the surface of the field upward. */
const readWords = (page: Page) =>
  textOf(page).evaluate((text) => {
    const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT)
    const words: { word: string; kind: string; color: string; layers: string[] }[] = []
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement!
      const layers: string[] = []
      for (let part: Element | null = parent; part; part = part.parentElement)
        layers.unshift(getComputedStyle(part).backgroundColor)
      const isMarked = parent.closest('.rich-text-editor-selection')
      words.push({
        word: walker.currentNode.nodeValue!.trim(),
        kind: isMarked ? 'marked' : text.contains(parent.closest('[lang]')) ? 'English' : 'plain',
        color: getComputedStyle(parent).color,
        layers,
      })
    }
    return words
  })

for (const [mode, options] of Object.entries(MODES)) {
  const isMore = 'contrast' in options
  const isForced = 'forcedColors' in options

  test(`every word can be read, also a marked or an English one, ${mode}`, async ({ page }) => {
    await page.emulateMedia(options)
    await openEditor(page, { text: RICH, field: FIELD_WITH_MORE })
    const [surface] = await computed(page, ['var(--dbf-color-role-background)'])
    /** The contrast of every word, and that of what lies below it to the surface of the field. */
    const measure = async () => {
      const found = []
      for (const { word, kind, color, layers } of await readWords(page)) {
        const below = await painted(page, ['white', ...layers])
        found.push({
          word,
          kind,
          words: contrast(await painted(page, [below, color]), below),
          below: contrast(below, surface),
        })
      }
      return found
    }
    if (isForced) {
      const [highlight, onHighlight, text] = await computed(page, [
        'Highlight',
        'HighlightText',
        'CanvasText',
      ])
      const english = page.locator('.rich-text-editor-text [lang]').first()
      await expect(english).toHaveCSS('outline-color', text)
      await expect(english).toHaveCSS('outline-style', 'solid')
      // Clear of its own letters, and of those before and behind it: a line right at them read like a letter.
      const rooms = await english.evaluate((element) => {
        const letters = (from: Node, start: number, end: number) => {
          const range = document.createRange()
          range.setStart(from, start)
          range.setEnd(from, end)
          return range.getBoundingClientRect()
        }
        const [before, own, after] = [
          element.previousSibling!,
          element.firstChild!,
          element.nextSibling!,
        ]
        const { left, right } = element.getBoundingClientRect()
        const words = letters(own, 0, own.textContent!.length)
        const last = before.textContent!.length
        const line = Number.parseFloat(getComputedStyle(element).outlineWidth)
        return [
          words.left - left,
          right - words.right,
          left - line - letters(before, last - 1, last).right,
          letters(after, 0, 1).left - right - line,
        ]
      })
      expect(rooms).toEqual([1, 1, 0, 0].map((room) => expect.closeTo(room, 0)))
      await clickInto(page, 'Ende')
      await page.keyboard.press('ControlOrMeta+a')
      await page.keyboard.press('Alt+F10')
      const marked = page.locator('.rich-text-editor-selection')
      for (const part of await marked.all()) {
        await expect(part).toHaveCSS('background-color', highlight)
        await expect(part).toHaveCSS('color', onHighlight)
      }
      return
    }

    const least = isMore ? 9 : 7
    /** What the table on the page says, such as „8,7“, in the usual colors of this mode. */
    const stated = (name: string) =>
      new RegExp(
        `\\| ${name}[^|]* \\| ${mode === 'light' ? 'hell' : 'dunkel'} \\| ([\\d,]+)&`,
      ).exec(MARKDOWN)![1]
    const written = (value: number) => value.toFixed(1).replace('.', ',')
    const before = await measure()
    expect(before.map(({ kind }) => kind)).toEqual(expect.arrayContaining(['plain', 'English']))
    for (const { word, kind, words } of before) {
      expect(words, word).toBeGreaterThanOrEqual(least)
      if (kind === 'English' && !isMore)
        expect(written(words), word).toBe(stated('Englische Wörter'))
    }

    await clickInto(page, 'Ende')
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.press('Alt+F10')
    await expect(page.locator('.rich-text-editor-selection').first()).toBeVisible()
    const after = (await measure()).filter(({ word }) => word)
    expect(new Set(after.map(({ kind }) => kind))).toEqual(new Set(['marked']))
    for (const { word, words, below } of after) {
      expect(words, `${word}, marked`).toBeGreaterThanOrEqual(least)
      if (isMore) expect(below, `the surface of „${word}“`).toBeGreaterThanOrEqual(10)
      else expect(written(words), `${word}, marked`).toBe(stated('Markierte Wörter'))
    }
  })

  test(`one frame stands around the text, with whole corners and a whole ring, ${mode}`, async ({
    page,
  }) => {
    await page.emulateMedia(options)
    for (const isWrong of [false, true]) {
      await openEditor(page, {
        text: '<p>Ein Bild</p>',
        field: isWrong ? FIELD_WITH_ERROR : FIELD,
      })
      const role = isWrong ? 'var(--dbf-color-role-error)' : 'var(--dbf-color-role-border-control)'
      const [frame, paper] = await computed(
        page,
        isForced ? ['CanvasText', 'Canvas'] : [role, 'var(--dbf-color-role-background)'],
      )
      const { left, right, top, bottom } = await textOf(page).evaluate(
        (text) => text.getBoundingClientRect().toJSON() as DOMRect,
      )
      const corners = [left, right].flatMap((x) => [top, bottom].map((y) => ({ x, y })))
      const inward = ({ x, y }: { x: number; y: number }, across: number, down: number) => ({
        x: x + (x === left ? 1 : -1) * across,
        y: y + (y === top ? 1 : -1) * down,
      })
      const steps = [0.5, 1.5]
      const shown = await shownAt(
        page,
        corners.flatMap((corner) =>
          steps.flatMap((across) => steps.map((down) => inward(corner, across, down))),
        ),
      )
      expect(new Set(shown), `corners, with an error: ${isWrong}`).toEqual(new Set([frame]))

      // After an error a bar stands beside the whole field, from its label to the keys, as beside every other one.
      const field = (await page.locator('main .field').first().boundingBox())!
      const beside = [1, field.height / 2, field.height - 1].map((down) => ({
        x: field.x - 14,
        y: field.y + down,
      }))
      expect(new Set(await shownAt(page, beside)), `a bar, with an error: ${isWrong}`).toEqual(
        new Set([isWrong ? frame : paper]),
      )

      // From each edge inward: the frame, then the two lines of the ring, equally wide on all sides.
      await textOf(page).focus()
      const depth = Array.from({ length: 10 }, (_, step) => step + 0.5)
      const [middle, half] = [(left + right) / 2, bottom - 60]
      const sides = {
        above: depth.map((step) => ({ x: middle, y: top + step })),
        below: depth.map((step) => ({ x: middle, y: bottom - step })),
        before: depth.map((step) => ({ x: left + step, y: half })),
        after: depth.map((step) => ({ x: right - step, y: half })),
      }
      const lines = []
      for (const points of Object.values(sides)) lines.push(await shownAt(page, points))
      const [first, ...others] = lines
      for (const line of others) expect(line).toEqual(first)
      expect(first.slice(0, 2), 'the frame stays').toEqual([frame, frame])
      expect(new Set(first).size, 'frame, ring and surface').toBeGreaterThanOrEqual(3)
    }
  })
}

test('whoever has enlarged the page with two fingers gets the window for the text', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 820, height: 1000 } })
  const page = await context.newPage()
  const session = await context.newCDPSession(page)
  await openEditor(page, { text: LONG_TEXT })
  await select(page, '|Absatz 9.')
  await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }))
  /** Where the bar stands, and how much room the browser keeps free for it. */
  const read = () =>
    page.evaluate(() => [
      document.querySelector('.toolbar')!.getBoundingClientRect().top < 0 ? 'gone' : 'stays',
      document.documentElement.style.scrollPaddingBlockStart,
    ])
  await expect.poll(read).toEqual(['stays', '140px'])
  await session.send('Input.synthesizePinchGesture', { x: 400, y: 500, scaleFactor: 3 })
  await expect.poll(read, 'enlarged').toEqual(['gone', ''])
  // Both fingers lie in the part of the page that shows now.
  await session.send('Input.synthesizePinchGesture', { x: 130, y: 160, scaleFactor: 0.3 })
  await expect.poll(read, 'as before').toEqual(['stays', '140px'])
  await context.close()
})

test('the bar that stays in view takes the upper line of the frame along', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await openEditor(page, { text: LONG_TEXT })
  await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }))
  const [frame, paper] = await computed(page, [
    'var(--dbf-color-role-border-control)',
    'var(--dbf-color-role-background)',
  ])
  const bar = (await page.locator('.toolbar').boundingBox())!
  expect(bar.y, 'the bar stays at the top').toBe(0)
  const { left, right } = await textOf(page).evaluate(
    (text) => text.getBoundingClientRect().toJSON() as DOMRect,
  )
  const line = (y: number) => [left + 0.5, (left + right) / 2, right - 0.5].map((x) => ({ x, y }))
  for (const y of [bar.height + 0.5, bar.height + 1.5])
    expect(await shownAt(page, line(y))).toEqual([frame, frame, frame])
  expect(await shownAt(page, [{ x: left - 1, y: bar.height + 1 }])).toEqual([paper])
})

/** Numbers in words, as the page writes them. */
const IN_WORDS = ['null', 'eine', 'zwei', 'drei', 'vier', 'fünf', 'sechs']

test('the bar takes as many rows as the page says, in a wide window and on usual phones', async ({
  playwright,
  baseURL,
}) => {
  // Without this, Chromium on Linux rounds the width of every letter to whole pixels.
  const browser = await playwright.chromium.launch({ args: ['--font-render-hinting=none'] })
  const page = await browser.newPage({ baseURL })
  const read = async (sizes: number[], labels: 'words' | 'symbols' | 'both') => {
    const rows = new Set<number>()
    for (const { look } of FORMS.filter((form) => form.labels === labels)) {
      await openEditor(page, { field: inForm(FIELD, look, labels) })
      for (const width of sizes) {
        await page.setViewportSize({ width, height: 900 })
        rows.add(
          await page
            .locator(BUTTONS)
            .evaluateAll(
              (buttons) =>
                new Set(buttons.map((button) => Math.round(button.getBoundingClientRect().top)))
                  .size,
            ),
        )
      }
    }
    return [...rows].sort()
  }
  const numbersIn = (words: string) =>
    [...words.matchAll(/\p{L}+/gu)].map(([word]) => IN_WORDS.indexOf(word)).filter((n) => n > 0)
  for (const [name, labels] of [
    ['Wörter', 'words'],
    ['Symbole und Wörter', 'both'],
  ] as const) {
    const [, wide, phone] = new RegExp(
      `^\\| ${name} \\|.*braucht (\\S+) Zeilen, auf einem Smartphone ([^.]+)\\.`,
      'm',
    ).exec(MARKDOWN)!
    expect(await read([1280], labels), `${name}, a wide window`).toEqual(numbersIn(wide))
    const rows = await read([360, 375, 390, 412, 430], labels)
    const [least, most = least] = numbersIn(phone)
    expect([rows[0], rows.at(-1)], `${name}, phones`).toEqual([least, most])
  }
  expect(await read([1280], 'symbols'), 'symbols, a wide window').toEqual([1])
  await browser.close()
})

test('the line below the bar ends with the frame of the text at every scaling of a screen', async ({
  playwright,
  baseURL,
}) => {
  for (const scale of [0.8, 0.9, 1.25, 1.75]) {
    // Pages that a test only tells of a scaling are drawn in another way than on such a screen.
    const browser = await playwright.chromium.launch({
      args: [`--force-device-scale-factor=${scale}`, '--window-size=1280,900'],
    })
    const context = await browser.newContext({ baseURL, viewport: null })
    const page = await context.newPage()
    for (const [state, top, isFramed] of [
      ['at rest', 0, false],
      ['while it stays in view', 700, false],
      ['at rest, in one frame', 0, true],
      ['while it stays in view, in one frame', 700, true],
    ] as const) {
      await openEditor(page, {
        text: LONG_TEXT,
        field: isFramed ? inForm(FIELD, 'in-frame', 'symbols') : FIELD,
      })
      const [frame] = await computed(page, ['var(--dbf-color-role-border-control)'])
      await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), top)
      const [bar, text] = await page
        .locator('.toolbar, .rich-text-editor-text')
        .evaluateAll((parts) =>
          parts.map((part) => part.getBoundingClientRect().toJSON() as DOMRect),
        )
      /** The first and the last point of the screen in one row that have the color of the frame. */
      const ends = async (y: number) => {
        const reach = 6 / scale
        const points = [text.left, text.right].flatMap((edge) =>
          Array.from({ length: 12 }, (_, step) => ({ x: edge - reach + (step + 0.5) / scale, y })),
        )
        const colors = await shownAt(page, points)
        return [colors.indexOf(frame), colors.lastIndexOf(frame)]
      }
      const [line, sides] = [await ends(bar.bottom + 1), await ends(bar.bottom + 40)]
      expect(sides[0], 'a frame at all').toBeGreaterThan(0)
      expect(line, `${scale}, ${state}`).toEqual(sides)
      // The frame of the bar goes on in that of the text, without a step.
      const middle = (bar.top + bar.bottom) / 2
      if (isFramed) expect(await ends(middle), `${scale}, ${state}: its sides`).toEqual(sides)
    }
    await browser.close()
  }
})

/**
 * Windows with the size of their text, the height of the bar in them, the room at the sides of the text and the sizes of
 * both levels of headings. In a narrow window the larger one follows the share of level 2 of a page.
 */
const SIZES = [
  { width: 1280, text: 16, bar: 132, side: 12, headings: [28, 22] },
  { width: 390, text: 16, bar: 252, side: 12, headings: [28, 22] },
  { width: 320, text: 16, bar: 304, side: 12, headings: [28, 22] },
  { width: 390, text: 24, bar: 348.75, side: 8, headings: [40.95, 33] },
  { width: 390, text: 32, bar: 498, side: 8, headings: [40.95, 36] },
  { width: 320, text: 32, bar: 571, side: 8, headings: [40, 36] },
]

test('sizes and distances are those of the page, in every window', async ({ page }) => {
  for (const { width, text, bar, side, headings } of SIZES) {
    const where = `${width} px, text of ${text} px`
    const em = text / 16
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, text)
    await openEditor(page, {
      text: '<h2>Titel</h2><p>Wort</p><p>Wort</p><h2>Titel</h2><p>Wort</p><h3>Teil</h3><p>Wort</p><ul><li><p>eins</p></li><li><p>zwei</p></li></ul>',
    })
    const seen = await textOf(page).evaluate((element) => {
      const box = (part: Element) => part.getBoundingClientRect()
      const gap = (one: Element, other: Element) => box(other).top - box(one).bottom
      const [title, first, second, next, , small, under, list] = element.children
      const field = element.closest('.rich-text-editor')!
      const { fontSize, fontWeight } = getComputedStyle(small)
      const frame = Number.parseFloat(getComputedStyle(element).borderBlockStartWidth)
      return {
        widths: [field, field.querySelector('.toolbar')!, element].map((part) => box(part).width),
        bar: box(field.querySelector('.toolbar')!).height,
        padding: getComputedStyle(element).paddingInlineStart,
        // Browsers may balance the lines of a finished text: here one above the caret would change while somebody writes.
        lines: [title, first, list.children[0]].map((part) => getComputedStyle(part).textWrapStyle),
        gaps: {
          aboveFirst: box(title).top - box(element).top - frame,
          belowLast: box(element).bottom - box(list).bottom - frame,
          paragraphs: gap(first, second),
          aboveHeading: gap(second, next),
          belowHeading: gap(title, first),
          aboveSmall: gap(element.children[4], small),
          belowSmall: gap(small, under),
          entries: gap(list.children[0], list.children[1]),
          keys: gap(element, field.nextElementSibling!),
        },
        heading: Number.parseFloat(getComputedStyle(next).fontSize),
        small: { size: Number.parseFloat(fontSize), fontWeight },
        overflow: document.documentElement.scrollWidth - innerWidth,
      }
    })
    expect(new Set(seen.widths).size, `${where}: one width`).toBe(1)
    if (width === 1280) expect(seen.widths[0]).toBe(612)
    expect(seen.bar, `${where}: the bar`).toBe(bar)
    expect(await brokenWords(page), `${where}: words on two lines`).toEqual([])
    expect(seen.padding, where).toBe(`${side}px`)
    expect(seen.lines, where).toEqual(['stable', 'stable', 'stable'])
    const gaps = {
      aboveFirst: 16,
      belowLast: 16,
      paragraphs: 20,
      aboveHeading: 32,
      belowHeading: 8,
      aboveSmall: 24,
      belowSmall: 8,
      entries: 8,
      keys: 16,
    }
    for (const [name, value] of Object.entries(gaps))
      expect(seen.gaps[name as keyof typeof gaps], `${where}: ${name}`).toBeCloseTo(value * em, 1)
    expect(seen.heading, `${where}: a heading is larger than one below it`).toBeGreaterThan(
      seen.small.size * 1.05,
    )
    expect(seen.heading, where).toBeCloseTo(headings[0], 1)
    expect(seen.small.size, where).toBeCloseTo(headings[1], 1)
    expect(seen.small.fontWeight, `${where}: always bold`).toBe('700')
    expect(seen.overflow, where).toBeLessThanOrEqual(0)
  }

  // With the two buttons that a website can add, too: „Unterüberschrift“ is the longest word of all.
  await page.setViewportSize({ width: 360, height: 900 })
  await setTextSize(page, 32)
  await openEditor(page, { field: FIELD_WITH_MORE })
  await expect(page.getByText('Unterüberschrift')).toBeVisible()
  expect(await brokenWords(page), 'with all buttons').toEqual([])

  // Ten lines when it is empty; then the text grows, and nobody scrolls inside it.
  await page.setViewportSize({ width: 1280, height: 900 })
  await setTextSize(page, 16)
  await openEditor(page)
  const height = () => textOf(page).evaluate((text) => [text.offsetHeight, text.scrollHeight])
  const [empty] = await height()
  expect(empty).toBeCloseTo(315, 0)
  await textOf(page).click()
  for (let line = 0; line < 12; line++) await page.keyboard.press('Enter')
  const [full, inside] = await height()
  expect(full).toBeGreaterThan(empty + 200)
  expect(inside).toBeLessThanOrEqual(full)
})

test('lists and links look as on a page, and a link like text that somebody can change', async ({
  page,
}) => {
  const text =
    '<p>Ein <a href="https://www.w3.org/">Link</a></p><ul><li><p>eins</p></li></ul><ol><li><p>zwei</p></li></ol>'
  await openEditor(page, { text, after: `<div class="prose">${text}</div>` })
  const read = (selector: string) =>
    page.locator(selector).evaluate((element) => {
      const style = (part: string, pseudo?: string) =>
        getComputedStyle(element.querySelector(part)!, pseudo)
      const { color, textDecorationLine, textDecorationThickness, textUnderlineOffset } = style('a')
      return {
        link: { color, textDecorationLine, textDecorationThickness, textUnderlineOffset },
        signs: ['ul', 'ol'].map((list) => [
          style(list).listStyleType,
          style(`${list} li`, '::marker').color,
        ]),
      }
    })
  const inText = await read('.rich-text-editor-text')
  expect(inText).toEqual(await read('main > .prose'))
  expect(inText.link.textDecorationLine).toBe('underline')
  expect(inText.signs.map(([sign]) => sign)).toEqual(['disc', 'decimal'])
  // A click there sets the caret and opens nothing, so a link does not answer a pointer.
  await page.locator('main > .prose a').hover()
  expect(await read('main > .prose')).not.toEqual(inText)
  await textOf(page).locator('a').hover()
  expect(await read('.rich-text-editor-text')).toEqual(inText)
})

test('long words wrap, and wider letters fit, in a window of 320 px and with large text', async ({
  page,
}) => {
  const word = 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen'
  for (const [width, text] of [
    [320, 16],
    [390, 32],
    [320, 32],
    [1280, 16],
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, text)
    await openEditor(page, {
      text: `<h2>${word}</h2><p>${word} <a href="https://www.w3.org/">https://www.w3.org/WAI/standards-guidelines/wcag/glance/</a></p><ol><li><p>${word}</p></li></ol>`,
      before: `<style>${TEXT_SPACING}</style>`,
    })
    const cut = await page.locator('.rich-text-editor').evaluate((field) => {
      const { left, right } = field.getBoundingClientRect()
      const parts = [
        ...field.querySelectorAll('.rich-text-editor-text *, .toolbar :is(button, label)'),
      ]
      return parts
        .filter((part) => {
          const words = document.createRange()
          words.selectNodeContents(part)
          return [...words.getClientRects()].some((box) => box.left < left || box.right > right + 1)
        })
        .map((part) => part.textContent.trim())
    })
    expect(cut, `${width} px, text of ${text} px`).toEqual([])
    const overflow = () =>
      page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
    expect(await overflow(), `${width} px, text of ${text} px`).toBeLessThanOrEqual(0)
  }
})

/** The open list of keys: whether the keys stand beside what they do, and which words are cut or broken. */
const readKeys = (page: Page, selector: string) =>
  page.locator(selector).evaluate((list) => {
    const field = list.closest('.disclosure')!.getBoundingClientRect()
    const cut: string[] = []
    const broken: string[] = []
    const walker = document.createTreeWalker(list, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      for (const { 0: word, index } of node.data.matchAll(/\S+/g)) {
        const range = document.createRange()
        range.setStart(node, index)
        range.setEnd(node, index + word.length)
        const parts = [...range.getClientRects()]
        if (parts.some(({ left, right }) => left < field.left - 1 || right > field.right + 1))
          cut.push(word)
        // „Strg+“ may stand at the end of a line, and so may the first part of a word with a hyphen.
        if (parts.length > 1 && !/[-+]./.test(word)) broken.push(word)
      }
    }
    const [wish, key] = [...list.firstElementChild!.children].map((part) =>
      part.getBoundingClientRect(),
    )

    // Where the list names symbols: where its words and its keys begin, and how far each symbol stands before the words
    // and from the middle of their first line.
    const firstLine = (part: Node) => {
      const words = document.createRange()
      words.selectNodeContents(part)
      return [...words.getClientRects()].find(({ width }) => width > 0)!
    }
    const lines = [...list.querySelectorAll('dt')].map((effect) => {
      const line = firstLine(effect.lastChild!)
      const symbol = effect.querySelector('.icon')?.getBoundingClientRect()
      return {
        start: Math.round(line.left - list.getBoundingClientRect().left),
        keys: Math.round(
          firstLine(effect.nextElementSibling!).left - list.getBoundingClientRect().left,
        ),
        before: symbol && Math.round(line.left - symbol.right),
        aside: symbol && Math.abs(symbol.top + symbol.height / 2 - line.top - line.height / 2) < 1,
      }
    })
    return { beside: key.left > wish.right, cut, broken, lines }
  })

test('the list of keys fits in every window, in whole words', async ({ page }) => {
  for (const [width, text] of [
    [1280, 16],
    [480, 16],
    [390, 16],
    [360, 16],
    [320, 16],
    [1280, 32],
    [640, 32],
    [390, 32],
    [320, 32],
  ])
    for (const spacing of ['', TEXT_SPACING]) {
      const where = `${width} px, text of ${text} px${spacing && ', wider letters'}`
      await page.setViewportSize({ width, height: 900 })
      await setTextSize(page, text)
      for (const field of [FIELD, inForm(FIELD, 'separate', 'symbols')]) {
        await openEditor(page, { field, before: `<style>${spacing}</style>` })
        await page.locator('.disclosure-title').click()
        const { beside, cut, broken, lines } = await readKeys(page, '.shortcut-list')
        const { width: room } = (await page.locator('.shortcut-list').boundingBox())!
        const needed = field === FIELD ? 20 : 22
        expect(beside, `${where}: keys beside what they do`).toBe(room >= needed * text)
        expect(cut, where).toEqual([])
        // Only there a word can be wider than its whole line.
        if (!(spacing && text === 32 && width < 390)) expect(broken, where).toEqual([])

        const symbols = lines.filter(({ before }) => before !== undefined)
        expect(symbols, `${where}: symbols`).toHaveLength(field === FIELD ? 0 : 7)
        // In a very narrow window a symbol stands before its word like a letter, or above it, and the keys at the edge.
        if (field === FIELD || width < 20 * text) {
          if (!beside) expect(new Set(lines.map(({ keys }) => keys)), where).toEqual(new Set([0]))
          continue
        }
        expect(new Set(lines.map(({ start }) => start)).size, `${where}: one line`).toBe(1)
        // Keys below their words begin on the line of these words.
        if (!beside)
          for (const { start, keys } of lines) expect(keys, `${where}: the keys`).toBe(start)
        const gap = 8 * (text / 16)
        for (const { before, aside } of symbols)
          expect([before, aside], where).toEqual([expect.closeTo(gap, 0), true])
      }
    }

  // The example on the page has less room than a field on a website.
  await setTextSize(page, 16)
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/rich-text-editor')
    await untilScriptsHaveRun(page)
    await page.locator('.example-with-script .disclosure-title').click()
    const { cut, broken } = await readKeys(page, '.example-with-script .shortcut-list')
    expect([cut, broken], `the example, ${width} px`).toEqual([[], []])
  }
})

test('paper shows the whole text in its frame, without bar and keys', async ({ page }) => {
  await openEditor(page, { text: LONG_TEXT })
  await page.emulateMedia({ media: 'print' })
  await page.setViewportSize({ width: 718, height: 1000 })
  await expect(page.locator('.toolbar')).toBeHidden()
  await expect(page.locator('.disclosure')).toBeHidden()
  await expect(page.locator('dialog')).toBeHidden()
  const text = textOf(page)
  await expect(text).toBeVisible()
  await expect(text).not.toHaveCSS('border-top-style', 'none')
  expect(
    await text.evaluate((element) => element.scrollHeight <= element.offsetHeight),
    'nothing is cut off',
  ).toBe(true)
  // The picture on the page shows bar and keys there, too.
  await openWithStyles(
    page,
    `<main><figure class="example"><div class="example-stage" inert>${EDITOR}</div></figure></main>`,
  )
  await expect(page.locator('.toolbar')).toBeVisible()
  await expect(page.locator('.disclosure')).toBeVisible()
})

test('without JavaScript a text area stands there, without a bar that does nothing', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false })
  const page = await context.newPage()
  await openWithStyles(
    page,
    `<main class="page-content"><form class="form">${withText(FIELD, 'Ein Text')}</form></main>`,
  )
  const area = page.getByRole('textbox', { name: 'Text des Beitrags' })
  await expect(area).toBeVisible()
  await expect(area).toHaveValue('Ein Text')
  await expect(page.locator('.toolbar')).toBeHidden()
  await expect(page.locator('.disclosure')).toBeHidden()
  await context.close()
})

test('axe finds nothing in any state, in every mode', async ({ page }) => {
  const look = async (state: string) => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .options({ rules: { 'color-contrast-enhanced': { enabled: true } } })
      // The page of a test has no title and no heading of its own.
      .disableRules(['document-title', 'page-has-heading-one', 'region', 'heading-order'])
      .analyze()
    expect(
      violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`),
      state,
    ).toEqual([])
  }
  for (const [mode, options] of Object.entries(MODES)) {
    if ('forcedColors' in options) continue
    await page.emulateMedia(options)
    await openEditor(page, { text: RICH, field: FIELD_WITH_MORE })
    await look(`${mode}, at the start`)
    await clickInto(page, 'Titel')
    await page.locator('.toolbar label', { hasText: 'Fett' }).click({ force: true })
    await expect(page.locator('.popover-reason:popover-open')).toBeVisible()
    await look(`${mode}, a reason`)
    await page.keyboard.press('Escape')
    await page.keyboard.press('ControlOrMeta+a')
    await page.locator('.disclosure-title').click()
    await look(`${mode}, everything marked, the keys open`)
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('ControlOrMeta+k')
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.waitForTimeout(DIALOG_OPENS)
    await page.getByLabel('Adresse der Seite').fill('')
    await page.locator('dialog .button').click()
    await expect(page.locator('dialog .field-error').first()).toBeVisible()
    await look(`${mode}, the dialog with an error`)
  }
})

test('axe finds nothing in any form of the bar, with the list of symbols open', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    for (const { look, labels } of FORMS) {
      await openEditor(page, { text: RICH, field: inForm(FIELD_WITH_MORE, look, labels) })
      await page.locator('.disclosure-title').click()
      const { violations } = await new AxeBuilder({ page })
        .include('.field')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .options({ rules: { 'color-contrast-enhanced': { enabled: true } } })
        .disableRules(['region', 'heading-order'])
        .analyze()
      expect(
        violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`),
        `${labels}, ${look}, ${colorScheme}`,
      ).toEqual([])
    }
  }
})

/** The text of a picture of an editor. */
const textIn = (picture: string): string =>
  /rich-text-editor-text[^>]*>(.*?)<\/div>/.exec(picture)![1]

/** The parts of an editor, and those that a window shows where somebody has scrolled a long text. */
const BUTTONS = '.toolbar-group > :is(button, label)'
const LINES = '.rich-text-editor-text > *, .rich-text-editor-text li'
const PARTS = `.field-label, .field-hint, .field-error, .toolbar, ${BUTTONS}, .rich-text-editor-text, ${LINES}, .disclosure-title`

/** Where the parts of an editor stand, from the start of this element on, and how large they are. */
const readPlaces = (page: Page, selector: string, parts = PARTS) =>
  page.locator(selector).evaluate((field, parts) => {
    const { left, top } = field.getBoundingClientRect()
    return [...field.parentElement!.querySelectorAll(parts)].map((part) => {
      const box = part.getBoundingClientRect()
      return [box.left - left, box.top - top, box.width, box.height]
    })
  }, parts)

/** The same places, to half a pixel. */
const like = (places: number[][]) =>
  places.map((place) => place.map((value) => expect.closeTo(value, 0)))

for (const width of [1280, 390])
  test(`the pictures of the page look like the real editor, ${width} px`, async ({ page }) => {
    // The bar takes a quarter of a window of this height at most, also on a phone.
    await page.setViewportSize({ width, height: 1100 })
    /** Shows a picture as on the page, and then the real editor, equally wide and with the same text. */
    const draw = async (picture: string) => {
      await openWithStyles(
        page,
        `<main class="page-content"><figure class="example"><div class="example-stage" inert>${picture}</div></figure></main>`,
      )
      return (await page.locator('.field').boundingBox())!.width
    }
    const open = (picture: string, field: string, room: number, more = '') => {
      const text = textIn(picture)
        .replace(/<span class="[^"]*">(.*?)<\/span>/g, '$1')
        .replace(/<li>(.*?)<\/li>/g, '<li><p>$1</p></li>')
      return openEditor(page, {
        text: text.includes('Alternativtext') ? text + more : '',
        field: `<style>main > .form > .field { max-inline-size: ${room}px }</style>${field}`,
      })
    }
    for (const [picture, field, lastWords] of [
      [EDITOR, FIELD, 'Nenne Namen nur mit Einverständnis.'],
      [MORE, FIELD_WITH_MORE, 'Tabelle im Text'],
      [FRAMED, inForm(FIELD, 'in-frame', 'symbols'), 'Nenne Namen nur mit Einverständnis.'],
      [HEADING, FIELD, 'was ein Bild an dieser Stelle mitteilt'],
      [ERROR, FIELD_WITH_ERROR, ''],
    ]) {
      const room = await draw(picture)
      const drawn = await readPlaces(page, '.field')
      await open(picture, field, room)
      expect(await sentText(page)).toContain(lastWords)
      expect(await readPlaces(page, 'main > .form > .field')).toEqual(like(drawn))
    }

    /** The colors from the edge of the text inward: its frame, both lines of the focus ring, and its surface. */
    const readRing = async () => {
      const { x, y, height } = (await textOf(page).boundingBox())!
      const depth = [1, 3, 5, 7, 9]
      return shownAt(
        page,
        depth.map((step) => ({ x: x + step, y: y + height - 40 })),
      )
    }

    // The reason why „Fett“ is gray: as wide as the real one and as far below its button.
    const readReason = () =>
      page.locator('.popover-reason:visible').evaluate((reason) => {
        const button = document
          .querySelector('.toggle-button:has([aria-disabled="true"])')!
          .getBoundingClientRect()
        const { left, top, width, height } = reason.getBoundingClientRect()
        const start = innerWidth > 640 ? left - button.left : 'as far as it fits'
        return { start, below: Math.round(top - button.bottom), width, height }
      })
    const room = await draw(HEADING)
    const drawn = await readReason()
    const ring = await readRing()
    await open(HEADING, FIELD, room)
    await clickInto(page, 'gehört')
    await page.keyboard.press('ControlOrMeta+b')
    expect(await readReason()).toEqual(drawn)
    expect(await readRing()).toEqual(ring)

    // A long text that somebody has scrolled: the same lines show below the bar.
    const roomOfText = await draw(SCROLLED)
    const parts = `${BUTTONS}, .rich-text-editor-text > :nth-child(-n + 5)`
    const shown = await readPlaces(page, '.toolbar', parts)
    await open(SCROLLED, FIELD, roomOfText, LONG_TEXT)
    await page.evaluate((behind) => {
      const bar = document.querySelector('.toolbar')!.getBoundingClientRect()
      scrollTo({ top: scrollY + bar.top + behind, behavior: 'instant' })
    }, 56)
    expect(await page.locator('.toolbar').evaluate((bar) => bar.getBoundingClientRect().top)).toBe(
      0,
    )
    expect(await readPlaces(page, '.toolbar', parts)).toEqual(like(shown))
  })

test('on a phone the bar of a picture has as many rows as a real one, which has more room', async ({
  playwright,
  baseURL,
}) => {
  // Without this, Chromium on Linux rounds the width of every letter to whole pixels.
  const browser = await playwright.chromium.launch({ args: ['--font-render-hinting=none'] })
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 900 } })
  const height = async () => (await page.locator('.toolbar').boundingBox())!.height
  await openEditor(page)
  const real = await height()
  await openWithStyles(
    page,
    `<main class="page-content"><figure class="example"><div class="example-stage" inert>${EDITOR}</div></figure></main>`,
  )
  expect(await height()).toBe(real)
  await browser.close()
})

test('on a phone a picture begins on the line of its caption, and one with an error keeps its bar', async ({
  page,
}) => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const picture of [EDITOR, ERROR]) {
      await openWithStyles(
        page,
        `<main class="page-content"><figure class="example"><div class="example-stage" inert>${picture}</div><figcaption class="example-caption">Eine Bildunterschrift</figcaption></figure></main>`,
      )
      const seen = await page.locator('.example-stage').evaluate((stage) => {
        const [frame, label, box] = ['', '.field-label', '.rich-text-editor'].map((part) =>
          (part ? stage.querySelector(part)! : stage).getBoundingClientRect(),
        )
        const caption = document.createRange()
        caption.selectNodeContents(document.querySelector('.example-caption')!)
        return {
          fromCaption: label.left - caption.getBoundingClientRect().left,
          before: box.left - frame.left,
          after: frame.right - box.right,
        }
      })
      const where = `${width} px, with an error: ${picture === ERROR}`
      if (picture === EDITOR) {
        expect(seen.fromCaption, where).toBeCloseTo(0, 0)
        expect(seen.after, where).toBeCloseTo(seen.before, 0)
        continue
      }
      // The bar, 4 px wide, begins 12 px before the field, and as far from the edge of the stage.
      const beside = await page
        .locator('.field')
        .evaluate((field) =>
          Number.parseFloat(getComputedStyle(field, '::before').insetInlineStart),
        )
      expect(seen.before + beside, where).toBeGreaterThanOrEqual(12)
      expect(seen.after, where).toBeGreaterThanOrEqual(4)
    }
  }
})

test('the picture of a scrolled text shows lines and a heading below the bar at every width', async ({
  page,
}) => {
  for (const width of [1280, 718, 390, 344, 320]) {
    await page.setViewportSize({ width, height: 1100 })
    await openWithStyles(
      page,
      `<main class="page-content"><figure class="example"><div class="example-stage" inert>${SCROLLED}</div></figure></main>`,
    )
    const shown = await page.locator('.rich-text-editor').evaluate((box) => {
      const { bottom } = box.getBoundingClientRect()
      const bar = box.querySelector('.toolbar')!.getBoundingClientRect()
      const lines = { h2: new Set<number>(), p: new Set<number>() }
      for (const part of box.querySelectorAll('.rich-text-editor-text > *')) {
        const words = document.createRange()
        words.selectNodeContents(part)
        for (const { top, bottom: end } of words.getClientRects())
          if (top >= bar.bottom && end <= bottom)
            lines[part.localName === 'h2' ? 'h2' : 'p'].add(Math.round(top))
      }
      const { scrollHeight, clientHeight } = box.querySelector('.rich-text-editor-text')!
      return {
        ofHeading: lines.h2.size,
        ofText: lines.p.size,
        goesOn: scrollHeight - clientHeight,
      }
    })
    expect(shown.ofHeading, `${width} px`).toBeGreaterThanOrEqual(1)
    expect(shown.ofText, `${width} px`).toBeGreaterThanOrEqual(3)
    expect(shown.goesOn, `${width} px`).toBeGreaterThan(8)
  }
})

test('the picture of the dialog leaves the words of its link in view and fills its stage', async ({
  page,
}) => {
  for (const [width, media] of [
    [1280, 'screen'],
    [390, 'screen'],
    [718, 'print'],
    [642, 'print'],
  ] as const) {
    await page.emulateMedia({ media })
    await page.setViewportSize({ width, height: 1400 })
    await openWithStyles(
      page,
      `<main class="page-content"><figure class="example"><div class="example-stage" inert>${WINDOW}</div></figure></main>`,
    )
    const seen = await page.locator('.demo-window').evaluate((demo) => {
      const [picture, dialog, link] = [
        demo,
        demo.querySelector('.dialog')!,
        demo.querySelector('.rich-text-editor-text a')!,
      ].map((part) => part.getBoundingClientRect())
      const { paddingInlineStart, paddingInlineEnd } = getComputedStyle(demo.parentElement!)
      return {
        room: demo.parentElement!.getBoundingClientRect().width - picture.width,
        paddings: [paddingInlineStart, paddingInlineEnd],
        isShown:
          link.bottom <= picture.bottom && (link.top >= dialog.bottom || link.bottom <= dialog.top),
      }
    })
    expect(seen.isShown, `the words of the link, ${width} px`).toBe(true)
    if (width === 390) expect(seen.room, 'a strip beside it').toBeLessThanOrEqual(2)
    expect(seen.paddings[0], `${width} px`).toBe(seen.paddings[1])
  }
})

test('the picture of the dialog says what the real one says about the same link', async ({
  page,
}) => {
  /** The words of a dialog, what its fields hold, and the buttons that show. */
  const read = (selector: string) =>
    page.locator(selector).evaluate((dialog) => ({
      title: dialog.querySelector('.dialog-title')!.textContent,
      fields: [...dialog.querySelectorAll('.field')].map((field) => [
        ...[...field.querySelectorAll('.field-label, .field-hint')].map((part) =>
          part.textContent.trim().replace(/\s+/g, ' '),
        ),
        field.querySelector('input')!.value,
      ]),
      buttons: [...dialog.querySelectorAll('button')]
        .filter((button) => button.getClientRects().length)
        .map((button) => button.textContent.trim()),
    }))
  await openWithStyles(page, `<main>${WINDOW}</main>`)
  const drawn = await read('.dialog')
  await openEditor(page, { text: textIn(EDITOR) })
  await clickInto(page, 'Alternativtexte')
  await page.keyboard.press('ControlOrMeta+k')
  await expect(page.getByRole('dialog', { name: 'Link ändern' })).toBeVisible()
  expect(await read('dialog')).toEqual(drawn)
})

test('the sides of the comparison differ in what they are made of, not in their room', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 })
  await setTextSize(page, 32)
  await openEditor(page, {
    after: `<figure class="example"><div class="example-stage" inert>${SIDES}</div></figure>`,
  })
  const [real, ...sides] = await page.locator('.rich-text-editor-text').evaluateAll((texts) =>
    texts.map((text) => ({
      room: getComputedStyle(text).padding,
      parts: [...new Set([...text.querySelectorAll('*')].map(({ localName }) => localName))].sort(),
    })),
  )
  expect(sides.map(({ room }) => room)).toEqual([real.room, real.room])
  expect(sides.map(({ parts }) => parts)).toEqual([
    ['a', 'h2', 'li', 'p', 'ul'],
    ['a', 'br', 'p', 'strong'],
  ])
})
