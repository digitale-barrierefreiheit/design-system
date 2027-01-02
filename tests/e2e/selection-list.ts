/**
 * What has to work in every engine where a page shows a Selection List (docs/komponenten/selection-list.md, D-101),
 * with its script for websites without Vue as the page prints it. The script runs on the HTML that the page prints, with
 * the possibilities of its examples.
 *
 * One line above the list says how many possibilities there are and how many are chosen; it follows every choice, also
 * that in the closed rest, and is right again after „Zurück“. A search leaves what fits, in one list, whatever people
 * write for an umlaut and also by another name. That line then says how many were found and nothing else, so that no
 * number there contradicts the list below it, and names below the list say what is chosen besides. Without words
 * the list is as it was before. Screen readers hear how many were found once people have stopped writing for a second
 * and a half, and nothing as the page loads. The Enter key in the search sends nothing. What is chosen in the rest
 * stays in view below its title while that is closed, also after somebody has taken the check mark away, until the
 * rest has been open once more. A button that clears the form empties the search too, and nothing from before is
 * counted or named; a rest that is open stays open, so that this button does not move away. No row moves with a choice,
 * or a second tap on the same place would choose another one: the line above the list keeps the room of its longest
 * words, and the title of the rest stays as it is while that is open, and is always as wide while it is closed.
 *
 * In a list of radio buttons the one that is chosen stays in view, so that the Tab key reaches the group in every
 * engine, and the arrow keys pass what does not show; where it does not fit, the line above the list names it, until
 * somebody chooses another one. A browser that can show nothing of a closed rest has the rest open as soon as something
 * in it is chosen. Without JavaScript search and numbers are missing, and paper shows every possibility, in columns far
 * enough from each other that nobody ticks the box of the neighbor. Chromium runs these checks in
 * selection-list.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts. What only a list in a box that
 * scrolls does stands in selection-list-box.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { CRITERIA, LANGUAGES } from '../../docs/.vitepress/theme/selection-options'
import { tabKey } from './manual-navigation'
import { TEXT_SPACING } from './reader-settings'
import { openWithStyles, samples } from './samples'

const PAGE = 'komponenten/selection-list'
const [SCRIPT] = samples(PAGE, 'js')

/** The first of these texts that holds a certain part, wherever it stands on the page. */
const withPart = (texts: string[], part: string): string => {
  const found = texts.find((text) => text.includes(part))
  if (!found) throw new Error(`The page shows nothing with ${part}`)
  return found
}
/** The HTML that the page prints, for a list with a title for the rest and for the frame around a box. */
const HTML = withPart(samples(PAGE, 'html'), 'class="selection-list"')
export const BOX_HTML = withPart(samples(PAGE, 'html'), 'selection-list-scrolling')

/** The rows of possibilities, on one line. */
const rowsOf = (name: string, options: typeof LANGUAGES): string =>
  options
    .map(({ value, label, synonyms }) => {
      const others = synonyms?.length ? ` data-synonyms="${synonyms.join(' ')}"` : ''
      return `<label class="field-choice"${others}><input class="field-checkbox" type="checkbox" name="${name}" value="${value}" aria-invalid="false"> ${label}</label>`
    })
    .join('')

/** Writes all rows into the HTML that the page prints, which shows one or two of them and dots for the others. */
const withAllRows = (html: string, ...rows: string[]): string =>
  html.replaceAll(
    /(<div class="field-choices"[^>]*>).*?(<\/div>)/gs,
    (_, start: string, end: string) => start + rows.shift() + end,
  )

/** The list with checkboxes that the page prints, with the languages of its first example and without an answer. */
export const LIST = withAllRows(
  HTML,
  rowsOf('sprachen', LANGUAGES.slice(0, 8)),
  rowsOf('sprachen', LANGUAGES.slice(8)),
)

/** The same list for a single answer, whose radio buttons say nothing below it. */
export const RADIOS = LIST.replaceAll(
  'class="field-checkbox" type="checkbox"',
  'class="field-radio" type="radio"',
)
  .replaceAll(' aria-invalid="false"', '')
  .replace(
    '<fieldset class="field-group"',
    '$& role="radiogroup" aria-required="true" aria-invalid="false"',
  )
  .replace(', nichts ausgewählt', '')
  .replace(/<div class="selection-list-chosen">.*?<\/div>/s, '')

/** The box that the page prints, with the criteria of its example and without an answer, and with its question. */
export const BOX = `<fieldset class="field-group" aria-describedby="kriterien-hint"><legend class="field-legend">Welche Kriterien der Stufe AA prüfst du?</legend><p class="field-hint" id="kriterien-hint">Wähle alle Kriterien aus, die du prüfst.</p>${withAllRows(BOX_HTML, rowsOf('kriterien', CRITERIA))}</fieldset>`

/**
 * Opens a page of a test with a Selection List in a form and the script for it.
 *
 * @param page - The page.
 * @param list - The list with its question, by default the one with checkboxes.
 */
export async function openList(page: Page, list = LIST): Promise<void> {
  await openWithStyles(
    page,
    `<main style="padding: 24px"><form class="form" action="/gesendet">${list}<div class="actions"><button type="submit" class="button">Weiter</button></div></form><p id="below"><a href="/">Danach</a></p></main><script>${SCRIPT}</script>`,
  )
}

const search = (page: Page): Locator => page.getByLabel('Sprache suchen')
const rest = (page: Page): Locator => page.locator('.selection-list details')
const restTitle = (page: Page): Locator => rest(page).locator('summary')
const firstTitle = (page: Page): Locator => page.locator('.selection-list-title')

/** The possibilities that show, in their order. */
export const shown = (page: Page): Promise<string[]> =>
  page
    .locator('.selection-list .field-choice')
    .evaluateAll((choices) =>
      choices
        .filter((choice) => choice.checkVisibility())
        .map((choice) => choice.textContent.trim()),
    )

/** The eight possibilities that show before anybody does anything. */
export const FIRST = [
  'Arabisch',
  'Deutsch',
  'Deutsche Gebärdensprache',
  'Englisch',
  'Polnisch',
  'Russisch',
  'Türkisch',
  'Ukrainisch',
]

/** The checkbox or the radio button of one possibility. */
export const choice = (page: Page, name: string): Locator =>
  page.locator('.selection-list').getByLabel(name, { exact: true })

/**
 * What a list says about itself: the line above it with its numbers, the title of the rest, and what stands below it
 * where something is chosen, with a bar between the parts that stand on lines of their own.
 */
export const words = (page: Page, list = page.locator('.selection-list')): Promise<string[]> =>
  list.evaluate((list) => {
    const read = (part: Element | null) => (part?.textContent ?? '–').replace(/\s+/g, ' ').trim()
    const chosen = list.querySelector('.selection-list-chosen')
    const names = chosen?.checkVisibility() ? [...chosen.querySelectorAll('p, li')] : []
    return [
      read(list.querySelector('.selection-list-count')),
      read(list.querySelector('summary')),
      chosen ? names.map(read).join(' | ') : '–',
    ]
  })

/** The distance from each row that shows to the next one, and before the first of them that to the numbers. */
const distances = (page: Page): Promise<number[]> =>
  page.locator('.selection-list').evaluate((list) => {
    const parts = [...list.querySelectorAll('.selection-list-count, .field-choice')]
      .filter((part) => part.checkVisibility())
      .map((part) => part.getBoundingClientRect())
    return parts.slice(1).map((part, index) => Math.round(part.top - parts[index].bottom))
  })

/**
 * Checks the search: what fits, in one list without titles, the number, what is chosen besides, the Enter key, and the
 * list as it was before once the words are gone.
 *
 * @param page - A page.
 */
export async function checkSearch(page: Page): Promise<void> {
  await openList(page)
  await page.evaluate(() => {
    document.addEventListener('submit', (event) => {
      event.preventDefault()
      document.body.dataset.sent = 'true'
    })
  })
  expect(await shown(page), 'at first').toEqual(FIRST)
  expect(await words(page)).toEqual(['29 Sprachen, nichts ausgewählt', '21 weitere Sprachen', ''])

  for (const [text, found] of [
    ['dän', ['Dänisch']],
    ['dan', ['Dänisch']],
    ['daen', ['Dänisch']],
    ['DÄN', ['Dänisch']],
    ['  dän ', ['Dänisch']],
    // Letters anywhere in a word, and in both parts.
    ['nglis', ['Englisch']],
    ['ukr', ['Ukrainisch']],
    ['tisch', ['Kroatisch', 'Lettisch']],
    [
      'nisch',
      [
        'Polnisch',
        'Ukrainisch',
        'Dänisch',
        'Estnisch',
        'Finnisch',
        'Italienisch',
        'Rumänisch',
        'Slowenisch',
        'Spanisch',
      ],
    ],
    // By a name that only the search knows.
    ['Gälisch', ['Irisch']],
    ['gaelisch', ['Irisch']],
    ['dgs', ['Deutsche Gebärdensprache']],
    ['Kurdisch', []],
  ] as const) {
    await search(page).fill(text)
    expect(await shown(page), text).toEqual(found)
    const number = found.length === 1 ? '1 Sprache' : `${found.length} Sprachen`
    expect((await words(page))[0], text).toBe(`${found.length ? number : 'Nichts'} gefunden`)
    await expect(firstTitle(page), `${text}: the first title`).toBeHidden()
    await expect(restTitle(page), `${text}: the title of the rest`).toBeHidden()
    await expect(search(page), 'the focus stays').toBeFocused()
    // One list: as far apart across both parts as inside one, and always as far below the number.
    const [first, ...others] = await distances(page)
    if (found.length) expect(first, `${text}: below the number`).toBe(12)
    expect(new Set(others), `${text}: from row to row`).toEqual(
      new Set(found.length > 1 ? [8] : []),
    )
  }

  // What is chosen and does not fit is named below the list, in its order, and counted nowhere above it.
  await search(page).fill('dän')
  await choice(page, 'Dänisch').check()
  expect(await words(page)).toEqual(['1 Sprache gefunden', '21 weitere Sprachen', ''])
  await search(page).fill('pol')
  await choice(page, 'Polnisch').check()
  await search(page).fill('fin')
  expect(await shown(page)).toEqual(['Finnisch'])
  expect(await words(page)).toEqual([
    '1 Sprache gefunden',
    '21 weitere Sprachen',
    'Schon ausgewählt: | Polnisch | Dänisch',
  ])
  await search(page).press('Enter')
  expect(await page.evaluate(() => document.body.dataset.sent), 'the Enter key').toBeUndefined()

  await search(page).fill('')
  await expect(firstTitle(page)).toBeVisible()
  await expect(restTitle(page)).toBeVisible()
  await expect(rest(page), 'closed as before').not.toHaveAttribute('open')
  expect(await shown(page), 'without words').toEqual([...FIRST, 'Dänisch'])
  expect(await words(page)).toEqual([
    '29 Sprachen, 2 ausgewählt',
    '21 weitere Sprachen, 1 ausgewählt',
    '',
  ])
  // Whoever has opened the rest finds it open after a search.
  await restTitle(page).click()
  await search(page).fill('dän')
  await search(page).fill('')
  await expect(rest(page), 'the rest is open again').toHaveAttribute('open')
  expect(await shown(page)).toHaveLength(29)
}

/**
 * Opens a list in which time passes only where the test says so, however busy the computer is, and writes down what
 * its region says to screen readers.
 *
 * @param page - The page.
 * @param list - The list with its question.
 * @returns The region, and a function that returns everything that has stood in it since the last question.
 */
async function openAndListen(
  page: Page,
  list: string,
): Promise<{ status: Locator; said: () => Promise<string[]> }> {
  await page.clock.install()
  await openList(page, list)
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000))
  await page.evaluate(() => {
    const said: string[] = []
    Object.assign(window, { said })
    const region = document.querySelector('.selection-list [role="status"]')!
    new MutationObserver(() => said.push(region.textContent!)).observe(region, {
      childList: true,
      characterData: true,
      subtree: true,
    })
  })
  const said = () =>
    page.evaluate(() =>
      (window as unknown as { said: string[] }).said.splice(0).filter((text) => text),
    )
  return { status: page.locator('.selection-list [role="status"]'), said }
}

/**
 * Checks what screen readers hear: nothing as the page loads and while somebody writes or chooses, the number that was
 * found once nobody has written for a second and a half, and five seconds later nothing is left of it.
 *
 * @param page - A page.
 */
export async function checkSaidNumber(page: Page): Promise<void> {
  const { status, said } = await openAndListen(page, LIST)
  await expect(status).toHaveText('')
  await page.clock.runFor(5000)
  expect(await said(), 'as the page loads').toEqual([])
  for (const text of ['f', 'fi', 'fin']) {
    await search(page).fill(text)
    await page.clock.runFor(1400)
  }
  expect(await said(), 'while somebody writes').toEqual([])
  await page.clock.runFor(200)
  expect(await said(), 'after a pause').toEqual(['1 Sprache gefunden'])
  await expect(status).toHaveText('1 Sprache gefunden')
  await page.clock.runFor(4800)
  await expect(status, 'for a screen reader that is still speaking').toHaveText(
    '1 Sprache gefunden',
  )
  await page.clock.runFor(200)
  await expect(status, 'five seconds later').toHaveText('')
  await choice(page, 'Finnisch').check()
  await page.clock.runFor(5000)
  expect(await said(), 'after a choice').toEqual([])
  await search(page).fill('Kurdisch')
  await page.clock.runFor(1600)
  expect(await said(), 'nothing found').toEqual(['Nichts gefunden'])
}

/**
 * Checks that a list of radio buttons names no answer from before, neither above the list nor to screen readers, once
 * somebody has chosen another one while searching.
 *
 * @param page - A page.
 */
export async function checkSaidAnswer(page: Page): Promise<void> {
  const { status, said } = await openAndListen(page, RADIOS)
  await choice(page, 'Deutsch').check()
  await search(page).fill('fin')
  expect((await words(page))[0]).toBe('1 Sprache gefunden, ausgewählt ist Deutsch')
  // Chosen before the number is said: it is said as it is right then.
  await page.clock.runFor(1000)
  await choice(page, 'Finnisch').check()
  expect((await words(page))[0], 'after another answer').toBe('1 Sprache gefunden')
  expect(await shown(page), 'no row goes away under the pointer').toEqual(['Deutsch', 'Finnisch'])
  await page.clock.runFor(600)
  expect(await said()).toEqual(['1 Sprache gefunden'])
  // Chosen after it was said: nothing of it is left to be read.
  await search(page).fill('dän')
  await page.clock.runFor(1600)
  expect(await said()).toEqual(['1 Sprache gefunden, ausgewählt ist Finnisch'])
  await choice(page, 'Dänisch').check()
  await expect(status, 'after another answer').toHaveText('')
  expect(await words(page)).toEqual(['1 Sprache gefunden', '21 weitere Sprachen', '–'])
  await page.clock.runFor(10_000)
  expect(await said(), 'and nothing more').toEqual([])
}

/**
 * Checks the numbers that follow every choice, by a click on the row, by the space bar and in the rest, and what the
 * closed rest shows: only what is chosen in it, as far below its title as while it is open. A row whose check mark
 * somebody takes away there stays until the rest has been open once more.
 *
 * @param page - A page.
 */
export async function checkNumbers(page: Page): Promise<void> {
  await openList(page)
  const read = async () => (await words(page)).slice(0, 2)
  await choice(page, 'Polnisch').check()
  expect(await read()).toEqual(['29 Sprachen, 1 ausgewählt', '21 weitere Sprachen'])
  // The row answers over its whole width.
  const row = page.locator('.field-choice').filter({ hasText: 'Englisch' })
  const { x, y, width, height } = (await row.boundingBox())!
  await page.mouse.click(x + width - 3, y + height - 3)
  await expect(choice(page, 'Englisch'), 'a click at the end of the row').toBeChecked()
  await choice(page, 'Deutsch').press('Space')
  expect((await read())[0], 'the space bar').toBe('29 Sprachen, 3 ausgewählt')
  await restTitle(page).click()
  await choice(page, 'Spanisch').check()
  await choice(page, 'Ungarisch').check()
  // While the rest is open, people see what is chosen in it, and its title stays as it is.
  expect(await read()).toEqual(['29 Sprachen, 5 ausgewählt', '21 weitere Sprachen'])

  /** From the title to the rows around it. */
  const around = () =>
    rest(page).evaluate((details) => {
      const box = (element: Element) => element.getBoundingClientRect()
      const title = box(details.querySelector('summary')!)
      const above = box([...details.previousElementSibling!.children].at(-1)!)
      const below = [...details.querySelectorAll('.field-choice')].find((one) =>
        one.checkVisibility(),
      )!
      return [title.top - above.bottom, box(below).top - title.bottom].map(Math.round)
    })
  expect(await around(), 'around the open title').toEqual([8, 8])
  await restTitle(page).click()
  await expect(rest(page)).not.toHaveAttribute('open')
  await expect(restTitle(page), 'closed').toHaveText('21 weitere Sprachen, 2 ausgewählt')
  // On a phone both lines may end before the number of what is chosen, but not behind it.
  expect(await page.locator('.selection-list-count').textContent()).toContain(' 5\u00a0ausgewählt')
  expect(await restTitle(page).textContent()).toContain(' 2\u00a0ausgewählt')
  expect(await shown(page), 'closed').toEqual([...FIRST, 'Spanisch', 'Ungarisch'])
  expect(await around(), 'around the closed title').toEqual([8, 8])
  await choice(page, 'Spanisch').uncheck()
  expect(await shown(page), 'one less').toEqual([...FIRST, 'Spanisch', 'Ungarisch'])
  expect(await read()).toEqual(['29 Sprachen, 4 ausgewählt', '21 weitere Sprachen, 1 ausgewählt'])
  await choice(page, 'Ungarisch').uncheck()
  expect(await shown(page), 'none any more').toEqual([...FIRST, 'Spanisch', 'Ungarisch'])
  // As long as rows stand below it, the title says what holds for them.
  expect(await read()).toEqual(['29 Sprachen, 3 ausgewählt', '21 weitere Sprachen, 0 ausgewählt'])
  await restTitle(page).click()
  expect(await shown(page), 'open').toHaveLength(29)
  await restTitle(page).click()
  await expect.poll(() => shown(page), 'closed once more').toEqual(FIRST)
  for (const name of ['Polnisch', 'Englisch', 'Deutsch']) await choice(page, name).uncheck()
  expect(await read()).toEqual(['29 Sprachen, nichts ausgewählt', '21 weitere Sprachen'])
}

/**
 * Checks that the title of the rest says how many are chosen from the first moment in which the rest is closed, after a
 * search as after a click. Chrome tells the page with `toggle` that something has closed, and sometimes only after it
 * has painted that; here this event never comes.
 *
 * @param page - A page.
 */
export async function checkTitleAtOnce(page: Page): Promise<void> {
  await openList(page)
  await page.evaluate(() =>
    window.addEventListener('toggle', (event) => event.stopImmediatePropagation(), true),
  )
  const title = async () => (await words(page))[1]
  await search(page).fill('dän')
  await choice(page, 'Dänisch').check()
  await search(page).fill('')
  expect(await title(), 'closed after a search').toBe('21 weitere Sprachen, 1 ausgewählt')
  await restTitle(page).click()
  expect(await title(), 'open').toBe('21 weitere Sprachen')
  await restTitle(page).click()
  expect(await title(), 'closed with a click').toBe('21 weitere Sprachen, 1 ausgewählt')
}

/**
 * Checks that nothing in a list moves with a choice, so that two taps on one place choose a row and take it back, and
 * never choose its neighbor. Each window is one in which the line above the list would get lower with the first choice,
 * and the title of the open rest higher, if they followed their words.
 *
 * @param page - A page.
 */
export async function checkStillRows(page: Page): Promise<void> {
  const rows = page.locator('.selection-list .field-choice')
  const places = () =>
    rows.evaluateAll((rows) => rows.map((row) => Math.round(row.getBoundingClientRect().top)))
  const chosen = page.locator('.selection-list :checked')
  /** Clicks near the lower edge of a row, where the next one would come after a move. */
  const clickTwice = async (row: Locator, where: string) => {
    await row.evaluate((row) => row.scrollIntoView({ block: 'center', behavior: 'instant' }))
    const { x, y, width, height } = (await row.boundingBox())!
    const before = await places()
    const at = [x + width / 2, y + height - 4] as const
    await page.mouse.click(...at)
    await expect(chosen, where).toHaveCount(1)
    expect(await places(), `after the first click ${where}`).toEqual(before)
    await page.mouse.click(...at)
    await expect(chosen, `after the second click ${where}`).toHaveCount(0)
    await page.mouse.click(...at)
  }
  /** How much higher an element is with these words than now. */
  const grows = (element: Locator, words: string) =>
    element.evaluate((element: HTMLElement, words) => {
      const { textContent, offsetHeight } = element
      const { words: kept } = element.dataset
      delete element.dataset.words
      element.textContent = words
      const height = element.offsetHeight
      element.textContent = textContent
      if (kept) element.dataset.words = kept
      return height - offsetHeight
    }, words)
  for (const [name, list, noun] of [
    ['a list', LIST, '29 Sprachen'],
    ['a box', BOX, '24 Kriterien'],
  ] as const)
    for (const [width, spacing] of [
      [320, ''],
      [390, TEXT_SPACING],
    ] as const) {
      const where = `${name}, ${width} px${spacing && ' with text spacing'}`
      await page.setViewportSize({ width, height: 900 })
      await openList(page, list)
      if (spacing) await page.addStyleTag({ content: spacing })
      const count = page.locator('.selection-list-count')
      expect(await grows(count, `${noun}, 1\u00a0ausgewählt`), where).toBeLessThan(-20)
      await clickTwice(rows.nth(1), `in ${where}`)
      if (list === BOX) continue
      await choice(page, 'Deutsch').uncheck()
      await restTitle(page).click()
      const title = '21 weitere Sprachen, 1\u00a0ausgewählt'
      expect(await grows(restTitle(page), title), where).toBeGreaterThan(20)
      const inRest = rest(page).locator('.field-choice').nth(1)
      await clickTwice(inRest, `in the rest of ${where}`)
      // Below the closed title the row stays, and so does its place, after its check mark has gone.
      await restTitle(page).click()
      await expect(restTitle(page), where).toHaveText(title)
      const before = await places()
      await inRest.click()
      await expect(restTitle(page), where).toHaveText('21 weitere Sprachen, 0 ausgewählt')
      expect(await places(), `below the closed title of ${where}`).toEqual(before)
    }
}

/**
 * Checks the title of the closed rest: whatever number of chosen ones it names, from ten down to none and one more
 * again, it is always as wide, to a hundredth of a pixel. Otherwise it gets a line more or less on some phone, and the
 * rows below it move; Chromium rounds the width of a line to whole pixels unless the title asks for its exact measures.
 *
 * @param page - A page.
 */
export async function checkTitleOfRest(page: Page): Promise<void> {
  await openList(page)
  const moved: string[] = []
  // On one line, and at the widths of phones, where it wraps right before the number, or nearly.
  for (const width of [900, ...Array.from({ length: 15 }, (_, index) => 380 + 5 * index)]) {
    await page.setViewportSize({ width, height: 844 })
    for (const many of [1, 2, 10]) {
      const { moves, wider } = await rest(page).evaluate(async (rest: HTMLDetailsElement, many) => {
        const change = async (isOpen: boolean) => {
          const done = new Promise((resolve) =>
            rest.addEventListener('toggle', resolve, { once: true }),
          )
          rest.open = isOpen
          await done
        }
        const inputs = [...rest.querySelectorAll('input')]
        for (const input of inputs) if (input.checked) input.click()
        await change(true)
        const some = inputs.slice(2, 2 + many)
        for (const input of some) input.click()
        await change(false)
        const place = () => Math.round(some.at(-1)!.getBoundingClientRect().top + scrollY)
        const words = document.createRange()
        const widthOfTitle = () => {
          words.selectNodeContents(rest.querySelector('summary')!)
          return words.getBoundingClientRect().width
        }
        const widths = [widthOfTitle()]
        const moves = [...some, some[0]].map((input) => {
          const before = place()
          input.click()
          widths.push(widthOfTitle())
          return place() - before
        })
        return { moves, wider: Math.max(...widths) - Math.min(...widths) }
      }, many)
      const where = `${width} px, ${many} chosen`
      expect(moves, where).toHaveLength(many + 1)
      if (moves.some(Boolean)) moved.push(`${where}: ${moves.join(' ')}`)
      expect(wider, `${where}: px between the widest and the narrowest title`).toBeLessThan(0.01)
    }
  }
  expect(moved, 'widths at which a choice moves the rows below the title').toEqual([])
}

/**
 * Checks what stands there after „Zurück“: the choice, the numbers for it, and a list that fits to its search.
 *
 * @param page - A page.
 */
export async function checkListAfterReturn(page: Page): Promise<void> {
  await openList(page)
  await choice(page, 'Polnisch').check()
  await search(page).fill('dän')
  await choice(page, 'Dänisch').check()
  await page.getByRole('link', { name: 'Danach' }).click()
  await expect(page.locator('.selection-list')).toHaveCount(0)
  await page.goBack()
  await expect(choice(page, 'Polnisch')).toBeChecked()
  await expect(choice(page, 'Dänisch')).toBeChecked()
  // Some browsers bring back what stood in the search, others only what was chosen: the list fits to both.
  const text = await search(page).inputValue()
  expect(['', 'dän'], 'the words of the search').toContain(text)
  await expect
    .poll(() => words(page))
    .toEqual([
      text ? '1 Sprache gefunden' : '29 Sprachen, 2 ausgewählt',
      text ? '21 weitere Sprachen' : '21 weitere Sprachen, 1 ausgewählt',
      text ? 'Schon ausgewählt: | Polnisch' : '',
    ])
  expect(await shown(page)).toEqual(text ? ['Dänisch'] : [...FIRST, 'Dänisch'])
}

/**
 * Clears the form around a list with a button beside „Weiter“, as many websites have it although we advise against it.
 *
 * @param page - A page that `openList()` has opened.
 */
export async function clearForm(page: Page): Promise<void> {
  await page
    .getByRole('button', { name: 'Weiter' })
    .evaluate((other) =>
      other.insertAdjacentHTML(
        'afterend',
        '<button type="reset" class="button-quiet">Eingaben löschen</button>',
      ),
    )
  await page.getByRole('button', { name: 'Eingaben löschen' }).click()
}

/**
 * Checks what stands there after a button has cleared the form, for which browsers fire no event at the fields: the
 * search is empty, so every possibility has to show again, and the numbers count nothing that is not chosen any more.
 * An open rest stays open, and the button under the pointer in its place.
 *
 * @param page - A page.
 */
export async function checkClearedList(page: Page): Promise<void> {
  for (const list of [LIST, RADIOS]) {
    await openList(page, list)
    const before = await words(page)
    await choice(page, 'Polnisch').check()
    await search(page).fill('dän')
    await choice(page, 'Dänisch').check()
    expect(await words(page), 'while somebody searches').not.toEqual(before)
    await clearForm(page)
    await expect.poll(() => words(page), 'after a search').toEqual(before)
    await expect(search(page)).toHaveValue('')
    await expect(page.locator('.selection-list :checked')).toHaveCount(0)
    expect(await shown(page), 'after a search').toEqual(FIRST)
  }
  // What was chosen in the closed rest does not stay below its title.
  await openList(page)
  await restTitle(page).click()
  await choice(page, 'Dänisch').check()
  await restTitle(page).click()
  await expect.poll(() => shown(page)).toEqual([...FIRST, 'Dänisch'])
  await clearForm(page)
  await expect.poll(() => shown(page), 'with a closed rest').toEqual(FIRST)

  await restTitle(page).click()
  await choice(page, 'Dänisch').check()
  const button = page.getByRole('button', { name: 'Eingaben löschen' })
  await button.scrollIntoViewIfNeeded()
  const before = await button.boundingBox()
  await button.click()
  await expect(choice(page, 'Dänisch'), 'with an open rest').not.toBeChecked()
  await expect(choice(page, 'Dänisch'), 'with an open rest').toBeVisible()
  await expect.poll(() => words(page)).toContain('29 Sprachen, nichts ausgewählt')
  expect(await button.boundingBox(), 'the button that somebody has pressed').toEqual(before)
}

/**
 * Checks a list of radio buttons: one answer, no number of chosen ones and no line that names them; the one that is
 * chosen stays in view, the Tab key leads from the search to it, and the arrow keys pass what does not show.
 *
 * @param page - A page.
 */
export async function checkRadioList(page: Page): Promise<void> {
  await openList(page, RADIOS)
  expect(await words(page)).toEqual(['29 Sprachen', '21 weitere Sprachen', '–'])
  const chosen = () =>
    page
      .locator('.selection-list :checked')
      .evaluateAll((inputs) => inputs.map((input) => input.closest('label')!.textContent!.trim()))
  await choice(page, 'Deutsch').check()
  await search(page).fill('sch')
  await search(page).fill('fin')
  // The answer stays beside what fits, and is not counted: the line names it, or more would stand there than it says.
  expect(await shown(page)).toEqual(['Deutsch', 'Finnisch'])
  expect((await words(page))[0]).toBe('1 Sprache gefunden, ausgewählt ist Deutsch')
  await search(page).fill('xyz')
  expect((await words(page))[0]).toBe('Nichts gefunden, ausgewählt ist Deutsch')
  await search(page).fill('deu')
  expect((await words(page))[0], 'an answer that fits').toBe('2 Sprachen gefunden')
  await search(page).fill('fin')
  await search(page).press(tabKey(page))
  await expect(choice(page, 'Deutsch'), 'the Tab key from the search').toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(choice(page, 'Finnisch'), 'the next one that shows').toBeFocused()
  await expect(choice(page, 'Finnisch')).toBeChecked()

  await search(page).fill('')
  await expect(rest(page)).not.toHaveAttribute('open')
  // The title follows the event of the area that has closed, a moment later.
  await expect
    .poll(() => words(page))
    .toEqual(['29 Sprachen', '21 weitere Sprachen, 1 ausgewählt', '–'])
  expect(await shown(page), 'chosen in the closed rest').toEqual([...FIRST, 'Finnisch'])
  // The one stop of a group is the one that is chosen, wherever it stands: here behind the title.
  await search(page).press(tabKey(page))
  await expect(restTitle(page), 'the Tab key from the search').toBeFocused()
  await page.keyboard.press(tabKey(page))
  await expect(choice(page, 'Finnisch'), 'the Tab key into the closed rest').toBeFocused()
  // Between the last of the first ones and this one the keys pass the title and everything that does not show.
  await page.keyboard.press('ArrowUp')
  expect(await chosen(), 'before it').toEqual(['Ukrainisch'])
  await page.keyboard.press('ArrowDown')
  expect(await chosen(), 'after it').toEqual(['Finnisch'])
  await page.keyboard.press('ArrowDown')
  // The engine of Safari stays at the last one, the others go on with the first.
  expect(['Arabisch', 'Finnisch'], 'beyond the last one').toContain((await chosen())[0])
}

/**
 * Checks a browser that can show nothing of a closed `<details>` (`::details-content`: Firefox before 143, Safari
 * before 18.4): where an answer lies in the rest, the rest is open, or the Tab key would reach none of the radio
 * buttons there. The test takes the rules of the style sheet away and lets the browser say so.
 *
 * @param page - A page.
 */
export async function checkOlderBrowser(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const supports = CSS.supports.bind(CSS) as (...query: string[]) => boolean
    CSS.supports = (...query: string[]) =>
      !query.join(' ').includes('::details-content') && supports(...query)
  })
  await page.route(/\.css(\?.*)?$/, async (route) => {
    const response = await route.fetch()
    const styles = (await response.text()).replaceAll('::details-content', '::-older-browser')
    await route.fulfill({ response, body: styles })
  })
  const chosen = RADIOS.replace(/(<input class="field-radio"[^>]*? value="fi")/, '$1 checked')
  expect(chosen).not.toBe(RADIOS)
  await openList(page, chosen)
  await expect(rest(page), 'an answer in the rest').toHaveAttribute('open')
  await search(page).press(tabKey(page))
  await page.keyboard.press(tabKey(page))
  await expect(choice(page, 'Finnisch'), 'the Tab key').toBeFocused()
  await openList(page, RADIOS)
  await expect(rest(page), 'no answer').not.toHaveAttribute('open')
}

/**
 * Checks the HTML that the page prints, with the line breaks that an editor makes: the script takes it as it is, and
 * writes the names of what is chosen without them.
 *
 * @param page - A page.
 */
export async function checkPrintedList(page: Page): Promise<void> {
  await openList(page, HTML)
  // The page prints two of the possibilities, and the script counts them in the words of the server.
  expect((await words(page))[0]).toBe('2 Sprachen, nichts ausgewählt')
  await expect(choice(page, 'Irisch')).toBeHidden()
  await search(page).fill('gäl')
  expect(await shown(page), 'by another name').toEqual(['Irisch'])
  await choice(page, 'Irisch').check()
  await search(page).fill('ara')
  await choice(page, 'Arabisch').check()
  await search(page).fill('xyz')
  expect((await words(page))[2]).toBe('Schon ausgewählt: | Arabisch | Irisch')
  const names = page.locator('.selection-list-chosen-names li')
  expect(await names.evaluateAll((names) => names.map((name) => name.textContent))).toEqual([
    'Arabisch',
    'Irisch',
  ])
}

/**
 * Checks a list without JavaScript: no search and no number, which nothing could answer, and a title that opens the
 * rest. What the server has chosen in the rest shows below its title while that is closed.
 *
 * @param page - A page whose browser runs no scripts.
 */
export async function checkListWithoutScript(page: Page): Promise<void> {
  await openList(page)
  for (const part of ['.selection-list-search', '.selection-list-count'])
    await expect(page.locator(part), part).toBeHidden()
  expect(await shown(page), 'nothing chosen').toEqual(FIRST)
  await restTitle(page).click()
  await choice(page, 'Dänisch').check()
  await restTitle(page).click()
  expect(await shown(page), 'chosen by hand').toEqual([...FIRST, 'Dänisch'])

  const chosen = LIST.replace('value="fi" aria-invalid="false"', '$& checked')
  expect(chosen).not.toBe(LIST)
  await openList(page, chosen)
  expect(await shown(page), 'chosen by the server').toEqual([...FIRST, 'Finnisch'])
}

/**
 * Checks paper: every possibility shows, in columns, also while the rest is closed and somebody searches; the
 * search, the numbers and the names of what is chosen are missing, and both titles are there. A box stands closer to
 * its own words than to those of the column before it.
 *
 * @param page - A page.
 */
export async function checkListOnPaper(page: Page): Promise<void> {
  // As wide as a sheet of A4 between the margins of the manual.
  await page.setViewportSize({ width: 718, height: 1000 })
  await openList(page)
  await choice(page, 'Polnisch').check()
  await search(page).fill('dän')
  expect(await shown(page), 'on a screen').toEqual(['Dänisch'])
  await page.emulateMedia({ media: 'print' })
  const read = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.field-choice')].map((row) =>
      row.getBoundingClientRect(),
    )
    const list = document.querySelector('.selection-list')!.getBoundingClientRect()
    /** Where the words of the longest possibility in each column end, and where the boxes of the columns begin. */
    const columns = new Map<number, number>()
    for (const row of document.querySelectorAll('.field-choice')) {
      const words = document.createRange()
      words.selectNodeContents(row)
      const start = Math.round(row.querySelector('input')!.getBoundingClientRect().left)
      const { right } = words.getBoundingClientRect()
      columns.set(start, Math.max(columns.get(start) ?? 0, right))
    }
    const places = [...columns].sort(([a], [b]) => a - b)
    return {
      gaps: places.slice(1).map(([start], index) => start - places[index][1]),
      heights: boxes.map(({ height }) => height),
      columns: new Set(boxes.map(({ left }) => Math.round(left))).size,
      isInside: boxes.every(
        ({ left, right, bottom }) =>
          left >= list.left && right <= list.right + 8 && bottom <= list.bottom,
      ),
      height: list.height,
      parts: [
        '.selection-list-search',
        '.selection-list-count',
        '.selection-list-chosen',
        '.selection-list-title',
        'summary',
      ].filter((selector) => document.querySelector(selector)!.checkVisibility()),
      below: document.querySelector('#below')!.getBoundingClientRect().top - list.bottom,
    }
  })
  expect(await shown(page)).toHaveLength(29)
  await page.emulateMedia({ media: null })
  for (const height of read.heights) expect(height, 'a possibility').toBeGreaterThan(20)
  expect(read.columns, 'columns').toBeGreaterThanOrEqual(2)
  expect(read.gaps, 'one distance between two columns').toHaveLength(read.columns - 1)
  for (const gap of read.gaps) expect(gap, 'between two columns').toBeGreaterThanOrEqual(31.5)
  expect(read.isInside, 'inside the frame').toBe(true)
  // In one column it would take a whole page of A4, which holds 1047 px.
  expect(read.height, 'the list').toBeLessThan(700)
  expect(read.parts, 'no search and no numbers').toEqual(['.selection-list-title', 'summary'])
  expect(read.below, 'what follows stands below it').toBeGreaterThanOrEqual(0)
}
