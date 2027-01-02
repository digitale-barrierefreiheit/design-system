/**
 * Selection List as a component (docs/komponenten/selection-list.md, D-101).
 *
 * What has to work in every engine stands in selection-list.ts: the search, the number that is said, the choice, rows
 * that stay in their places, the closed rest, also in older browsers, „Zurück“, radio buttons, the page without
 * JavaScript, and paper; and in selection-list-box.ts, for a list in a box that scrolls: where the box ends, its bar,
 * the keys, the row with the focus, the link past the list, the search and the names of what is chosen. Here stand what
 * assistive technology gets – a group named by its question, one inside it named by the title of the first
 * possibilities, a search named by its label, what is chosen in the closed rest, a box that says nothing about itself,
 * and the names below it as a list –, and the looks: the measures and contrasts that the page states, rows that are
 * targets over their whole width in both forms, a row under a pointer like the picture of one, contrast themes, also
 * with the bar of a box, and a narrow window with large text, where the frame has no sides and every word stays whole.
 * The examples of the page, which are components of the library, and its pictures say what they show, those of a search
 * show what the script finds, and the box names below it what is chosen in it.
 *
 * @module
 */
import { chromium, expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import {
  BOX,
  checkClearedList,
  checkListAfterReturn,
  checkListOnPaper,
  checkListWithoutScript,
  checkNumbers,
  checkOlderBrowser,
  checkPrintedList,
  checkRadioList,
  checkSaidAnswer,
  checkSaidNumber,
  checkSearch,
  checkStillRows,
  checkTitleAtOnce,
  checkTitleOfRest,
  FIRST,
  LIST,
  openList,
  RADIOS,
  shown,
  words,
} from './selection-list'
import {
  checkAnswerInBox,
  checkBar,
  checkBoxAfterChanges,
  checkBoxAfterZooming,
  checkBoxAtEndOfPage,
  checkBoxHeight,
  checkBoxOnPaper,
  checkBoxOnReturn,
  checkBoxExample,
  checkBoxWithoutScript,
  checkChosenNames,
  checkClearedBox,
  checkClickedAnswer,
  checkClickedRows,
  checkCutRows,
  checkFocusInBox,
  checkKeysInBox,
  checkLinkPastList,
  checkListBesideColumn,
  checkListOnShortPage,
  checkPrintedBox,
  checkSearchInBox,
} from './selection-list-box'

const ROUTE = '/komponenten/selection-list'

test('the search leaves what fits in one list, also without umlauts and by another name, and names what is chosen besides', ({
  page,
}) => checkSearch(page))

test('screen readers hear how many were found once nobody has written for a second and a half, and nothing else', ({
  page,
}) => checkSaidNumber(page))

test('while somebody searches, a list of radio buttons names no answer from before, neither in view nor aloud', ({
  page,
}) => checkSaidAnswer(page))

test('the numbers follow every choice, and the closed rest shows what is chosen in it', ({
  page,
}) => checkNumbers(page))

test('the title of the rest says how many are chosen as soon as the rest is closed, before the browser has painted it', ({
  page,
}) => checkTitleAtOnce(page))

test('no row moves with a choice on a phone, so that a second tap hits the same one', ({ page }) =>
  checkStillRows(page))

test('the title of the closed rest is as wide with every number, so that no row below it moves', ({
  page,
}) => checkTitleOfRest(page))

test('the HTML that the page prints works with its script', ({ page }) => checkPrintedList(page))

test('after „Zurück“ choice, words and numbers are there again', ({ page }) =>
  checkListAfterReturn(page))

test('a button that clears the form empties the search too, stays in its place, and nothing from before is counted', ({
  page,
}) => checkClearedList(page))

test('in a list of radio buttons the chosen one stays in view for the Tab key, and the arrow keys pass what does not show', ({
  page,
}) => checkRadioList(page))

test('a browser that can show nothing of a closed rest has it open where the answer lies', ({
  page,
}) => checkOlderBrowser(page))

test('paper shows every possibility in columns, also while somebody searches', ({ page }) =>
  checkListOnPaper(page))

test('a box that scrolls is at most half as high as the window and ends inside the words of a row, and there is none for fewer than three rows', ({
  page,
}) => checkBoxHeight(page))

test('a box ends inside the words of a row whatever changes its rows, also in an area that opens later', ({
  page,
}) => checkBoxAfterChanges(page))

test('the box in the example of the page ends inside the words of a row at every width', ({
  page,
}) => checkBoxExample(page))

test('the Tab key goes through every row of a box with its neighbors in view, and the keys that scroll a page scroll it', ({
  page,
}) => checkKeysInBox(page))

test('the row with the focus stays in view when the window changes, and a click moves nothing in the box', ({
  page,
}) => checkFocusInBox(page))

test('a click on a row in a box shows no focus ring', ({ page }) => checkClickedRows(page))

test('a click on a row that an edge of a box cuts moves nothing, and a second one hits the same row', ({
  page,
}) => checkCutRows(page))

test('no row moves with a name less below a box at the very end of a page', ({ page }) =>
  checkBoxAtEndOfPage(page))

test('a choice pushes nothing down that follows a list on a page shorter than the window', ({
  page,
}) => checkListOnShortPage(page))

test('a list beside a longer column pushes no button away at the end of the page', ({ page }) =>
  checkListBesideColumn(page))

test('a box stays where somebody reads on, also when they zoom', ({ page }) =>
  checkBoxAfterZooming(page))

test('a box stays after a click on the answer that is already chosen, also in another window', ({
  page,
}) => checkClickedAnswer(page))

test('a box stays where somebody reads when they come back from another window', ({ page }) =>
  checkBoxOnReturn(page))

test('a box shows the same rows as at the start once a button has cleared the form', ({ page }) =>
  checkClearedBox(page))

test('a link that shows with the focus leads past a box', ({ page }) => checkLinkPastList(page))

test('a box shows what a search finds from its first row on, and names below it everything that is chosen', ({
  page,
}) => checkSearchInBox(page))

test('every name below a box begins on a line of its own', ({ page }) => checkChosenNames(page))

test('the answer in a box of radio buttons is in view when the page loads and after a change of typeface or window, until somebody scrolls', ({
  page,
}) => checkAnswerInBox(page))

test('the frame with a box that the page prints works with its script', ({ page }) =>
  checkPrintedBox(page))

test('paper shows no box but every possibility in it', ({ page }) => checkBoxOnPaper(page))

test('the bar of a box is there before anybody scrolls, in the contrast that the page states, and in the colors of the system in contrast themes', async ({
  baseURL,
  page,
}) => {
  // The browser of all other tests hides every bar.
  const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] })
  await page.goto(ROUTE)
  for (const [colorScheme, mode] of [
    ['light', 'hell'],
    ['dark', 'dunkel'],
  ] as const) {
    const context = await browser.newContext({ baseURL, colorScheme })
    const stated = page
      .locator('main tr')
      .filter({ hasText: 'Schieber im Scrollbalken auf' })
      .filter({ hasText: mode })
      .locator(':scope > *')
    const claim = Number((await stated.nth(2).textContent())!.split(/\s/)[0].replace(',', '.'))
    expect(await checkBar(await context.newPage()), mode).toBeCloseTo(claim, 1)
    await context.close()
    const themed = await browser.newContext({ baseURL, colorScheme, forcedColors: 'active' })
    await checkBar(await themed.newPage(), false)
    await themed.close()
  }
  await browser.close()
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1100, height: 800 } })

  test('search and numbers are missing, the title opens the rest, and what is chosen in it shows while it is closed', ({
    page,
  }) => checkListWithoutScript(page))

  test('a box scrolls and ends inside the words of a row, and the link leads past it', ({ page }) =>
    checkBoxWithoutScript(page))
})

test('assistive technology gets a group named by its question, a search and possibilities with names', async ({
  page,
}) => {
  await openList(page)
  const [group] = await accessibleElements(page, 'fieldset')
  expect(group).toMatchObject({
    role: 'group',
    name: 'Welche Sprachen kannst du?',
    description: 'Wähle alle Sprachen aus, die du kannst.',
  })
  const [search] = await accessibleElements(page, '.selection-list-search input')
  expect(search).toMatchObject({ role: 'textbox', name: 'Sprache suchen' })
  // The number that people see is not the one that is said: the region is empty until somebody searches.
  const [status] = await accessibleElements(page, '.selection-list > [role="status"]')
  expect(status.role).toBe('status')
  await expect(page.locator('[role="status"]')).toHaveText([''])
  await expect(
    page.locator('.selection-list-count [role], .selection-list-count[role]'),
  ).toHaveCount(0)
  const [title] = await accessibleElements(page, 'summary')
  expect(title).toMatchObject({ role: 'DisclosureTriangle', name: '21 weitere Sprachen' })
  expect(title.state('expanded')).toBe('false')
  const [first] = await accessibleElements(page, '.selection-list > .field-choices')
  expect(first, 'the first ones, and why they stand there').toMatchObject({
    role: 'group',
    name: 'Häufige Sprachen',
  })
  const boxes = await accessibleElements(page, '.selection-list > .field-choices input')
  expect(boxes.map(({ role }) => role)).toEqual(Array(8).fill('checkbox'))
  expect(boxes.map(({ name }) => name)).toEqual(await shown(page))
  // What only the search knows is no part of a name.
  expect(boxes[2].name).toBe('Deutsche Gebärdensprache')
  // In the closed rest screen readers find what is chosen, as people see it, and nothing else.
  await page.locator('summary').click()
  await page.getByLabel('Finnisch').check()
  await page.locator('summary').click()
  const inRest = await accessibleElements(page, '.selection-list details input')
  expect(inRest).toHaveLength(21)
  expect(inRest.filter(({ role }) => role === 'checkbox').map(({ name }) => name)).toEqual([
    'Finnisch',
  ])
  await page.getByLabel('Finnisch').uncheck()
  // The search has no name and is not sent with the form.
  const sent = await page.evaluate(() => {
    const form = document.querySelector('form')!
    form.querySelector<HTMLInputElement>('.selection-list-search input')!.value = 'dän'
    form.querySelector<HTMLInputElement>('.field-checkbox')!.checked = true
    return [...new FormData(form).keys()]
  })
  expect(sent).toEqual(['sprachen'])
})

test('assistive technology gets the link past a box first, and the box itself says nothing', async ({
  page,
}) => {
  await openList(page, BOX)
  const [link] = await accessibleElements(page, '.selection-list-skip')
  expect(link).toMatchObject({ role: 'link', name: 'Kriterien überspringen' })
  const first = await page
    .locator('.selection-list')
    .evaluate((list) => list.firstElementChild!.className)
  expect(first, 'before the search').toBe('selection-list-skip')
  const [box] = await accessibleElements(page, '.selection-list > .field-choices')
  expect(box).toMatchObject({ role: 'generic', name: '' })
  const boxes = await accessibleElements(page, '.selection-list > .field-choices input')
  expect(boxes.map(({ role }) => role)).toEqual(Array(24).fill('checkbox'))
  // The names of what is chosen are a list, also in Safari, which drops one without bullets that names no role.
  // Nothing says them aloud: the checkbox itself has already said it.
  for (const name of ['1.4.10 Umfluss', '2.4.7 Fokus sichtbar']) await page.getByLabel(name).check()
  const [names] = await accessibleElements(page, '.selection-list-chosen-names')
  expect(names.role).toBe('list')
  await expect(page.locator('.selection-list-chosen-names')).toHaveAttribute('role', 'list')
  const items = await accessibleElements(page, '.selection-list-chosen-names > li')
  expect(items.map(({ role }) => role)).toEqual(['listitem', 'listitem'])
  await expect(page.locator('[role="status"]')).toHaveText([''])
  const isSaid = await page
    .locator('.selection-list-chosen')
    .evaluate((chosen) => !!chosen.closest('[aria-live], [role="status"], [role="alert"]'))
  expect(isSaid).toBe(false)
})

test('a Selection List keeps the measures that its page states, and grows with the text', async ({
  page,
}) => {
  for (const scale of [1, 2]) {
    await setTextSize(page, 16 * scale)
    await page.setViewportSize({ width: 1000 * scale, height: 1600 * scale })
    await openList(page)
    await page.locator('summary').click()
    await page.locator('summary').evaluate((node: HTMLElement) => node.blur())
    const read = await page.evaluate(() => {
      const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      const list = rect('.selection-list')
      const input = rect('.selection-list-search input')
      const count = rect('.selection-list-count')
      const first = rect('.selection-list-title')
      const rows = [...document.querySelectorAll('.field-choice')].map((row) =>
        row.getBoundingClientRect(),
      )
      const title = rect('summary')
      const between = (above: DOMRect, below: DOMRect) => below.top - above.bottom
      return {
        width: list.width,
        frame: parseFloat(
          getComputedStyle(document.querySelector('.selection-list')!).borderTopWidth,
        ),
        inside: [
          input.left - list.left,
          list.right - input.right,
          rect('.selection-list-search').top - list.top,
        ],
        hint: between(rect('.field-hint'), list),
        search: input.height,
        count: [between(rect('.selection-list-search'), count), between(count, first)],
        first: between(first, rows[0]),
        rows: rows.map(({ height }) => height),
        beyond: rows.flatMap(({ left, right }) => [input.left - left, right - input.right]),
        gaps: rows
          .slice(1)
          .flatMap((row, index) => (index === 7 ? [] : [between(rows[index], row)])),
        title: title.height,
        around: [between(rows[7], title), between(title, rows[8])],
      }
    })
    const about = (value: number) => expect.closeTo(value * scale, 0)
    expect(read).toEqual({
      width: about(432),
      frame: 1,
      // The frame itself does not grow.
      inside: Array(3).fill(expect.closeTo(16 * scale + 1, 0)),
      hint: about(8),
      search: about(48),
      count: [about(12), about(16)],
      first: about(8),
      rows: Array(29).fill(about(44)),
      beyond: Array(58).fill(about(8)),
      gaps: Array(27).fill(about(8)),
      title: about(44),
      around: [about(8), about(8)],
    })
  }
})

for (const { name, list } of [
  { name: 'a list with a title for the rest', list: LIST },
  { name: 'a box that scrolls', list: BOX },
])
  test(`every row is a target over its whole width, none covers another, and nothing leaves the page: ${name}`, async ({
    page,
  }) => {
    for (const [width, size, spacing] of [
      [1000, 16, ''],
      [390, 16, TEXT_SPACING],
      [320, 16, ''],
      [390, 32, ''],
    ] as const) {
      await setTextSize(page, size)
      await page.setViewportSize({ width, height: 900 })
      await openList(page, list)
      if (spacing) await page.addStyleTag({ content: spacing })
      if (list === LIST) await page.locator('summary').click()
      const where = `${width} px with ${size} px text`
      const missed = await page
        .locator('.selection-list :is(.field-choice, summary, .field-input)')
        .evaluateAll((elements) =>
          elements.flatMap((element) => {
            element.scrollIntoView({ block: 'center' })
            const { left, right, top, bottom, width, height } = element.getBoundingClientRect()
            const corners = [left + 2, right - 2].flatMap((x) =>
              [top + 2, bottom - 2].map((y) => document.elementFromPoint(x, y)),
            )
            const isOwn = corners.every((found) => found !== null && element.contains(found))
            return isOwn && width > 43.9 && height > 43.9 ? [] : [element.textContent]
          }),
        )
      expect(missed, where).toEqual([])
      const frame = (await page.locator('.selection-list').boundingBox())!
      const rows = await page.locator('.field-choice').evaluateAll((elements) =>
        elements.map((element) => {
          const { left, right } = element.getBoundingClientRect()
          return [left, right]
        }),
      )
      // Without its sides the rows reach a little beyond the frame, as far as the title of the rest.
      const beyond = size === 32 ? 8.5 : 0
      for (const [left, right] of rows) {
        expect(left, where).toBeGreaterThan(frame.x - beyond)
        expect(right, where).toBeLessThan(frame.x + frame.width + beyond)
      }
      const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
      expect(fits, `nothing leaves the page at ${where}`).toBe(true)
      // In a window narrower than 20 rem the frame has no sides, and the search begins where the question does.
      const [input, question] = [
        (await page.locator('.selection-list-search input').boundingBox())!,
        (await page.locator('legend').boundingBox())!,
      ]
      expect(input.x - question.x, `the room beside the search at ${where}`).toBeCloseTo(
        size === 32 ? 0 : 17,
        0,
      )
      const sides = await page.locator('.selection-list').evaluate((node) => {
        const { borderTopWidth, borderLeftWidth, borderRightWidth, borderBottomWidth } =
          getComputedStyle(node)
        return [borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth].map(
          parseFloat,
        )
      })
      expect(sides, `the frame at ${where}`).toEqual(size === 32 ? [1, 0, 1, 0] : [1, 1, 1, 1])
      // Also „Gebärdensprache“, the longest language, on a phone at 200 % text. Some criteria have a word there that is
      // wider than the line, which has to break.
      const broken = await page.locator('.field-choice').evaluateAll((choices) =>
        choices.flatMap((choice) => {
          const text = [...choice.childNodes].find((node) => node.textContent?.trim())!
          const end =
            choice.getBoundingClientRect().right - parseFloat(getComputedStyle(choice).paddingRight)
          // A browser may also break after a hyphen.
          return [...text.textContent!.matchAll(/[^\s-]+-?/g)].flatMap(({ 0: word, index }) => {
            const range = document.createRange()
            range.setStart(text, index)
            range.setEnd(text, index + word.length)
            const parts = [...range.getClientRects()]
            const start = Math.min(...parts.map(({ left }) => left))
            const width = parts.reduce((sum, part) => sum + part.width, 0)
            const isBroken = new Set(parts.map(({ top }) => Math.round(top))).size > 1
            return isBroken ? [{ word, isTooWide: width > end - start }] : []
          })
        }),
      )
      const avoidable = broken.filter(({ isTooWide }) => list === LIST || !isTooWide)
      expect(avoidable, `words in two lines at ${where}`).toEqual([])
    }
  })

/** The contrast of the words of an element with what lies behind them. */
async function contrast(page: Page, element: Locator): Promise<number> {
  const { color, surfaces } = await element.evaluate((node) => {
    const surfaces: string[] = []
    for (let each: Element | null = node; each; each = each.parentElement)
      surfaces.unshift(getComputedStyle(each).backgroundColor)
    return { color: getComputedStyle(node).color, surfaces }
  })
  const [background] = await computed(page, ['var(--dbf-color-role-background)'])
  const below = await painted(page, [background, ...surfaces])
  return ratio(luminance(await painted(page, [below, color])), luminance(below))
}

test('possibilities, numbers and the title have the contrasts that the page states, and a real row under a pointer looks like the picture', async ({
  page,
}) => {
  for (const [colorScheme, mode] of [
    ['light', 'hell'],
    ['dark', 'dunkel'],
  ] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto(ROUTE)
    const stated = await page
      .locator('main tr')
      .filter({ hasText: mode })
      .evaluateAll((rows) =>
        (rows as HTMLTableRowElement[])
          .filter((row) => row.cells.length === 4)
          .map((row) => [row.cells[0].textContent!, row.cells[2].textContent!]),
      )
    const claim = (words: string) =>
      Number(
        stated
          .find(([first]) => first.startsWith(words))![1]
          .split(/\s/)[0]
          .replace(',', '.'),
      )
    const list = page.locator('main .selection-list').first()
    const box = page.locator('main .selection-list-scrolling')
    for (const words of [
      list.locator('.field-choice').first(),
      list.locator('.selection-list-title'),
      box.locator('.selection-list-chosen li').first(),
    ])
      expect(await contrast(page, words), mode).toBeCloseTo(claim('Möglichkeiten, Titel'), 1)
    for (const words of [
      list.locator('.selection-list-count'),
      box.locator('.selection-list-chosen > p'),
    ])
      expect(await contrast(page, words), mode).toBeCloseTo(claim('Zahl und'), 1)
    expect(await contrast(page, list.locator('summary')), mode).toBeCloseTo(
      claim('Titel für den Rest'),
      1,
    )
    const drawn = page.locator('.selection-list .field-choice.demo-pointer')
    expect(await contrast(page, drawn), mode).toBeCloseTo(claim('Möglichkeit unter dem'), 1)
    const look = (element: Locator) =>
      element.evaluate((node) => {
        const { backgroundColor, color, outlineStyle } = getComputedStyle(node)
        return [backgroundColor, color, outlineStyle]
      })
    const picture = await look(drawn)
    await openList(page)
    const real = page.locator('.selection-list .field-choice').nth(3)
    const rest = await look(real)
    await real.hover()
    await expect.poll(() => look(real)).toEqual(picture)
    expect(picture).not.toEqual(rest)
  }
})

test('in contrast themes a row under a pointer has a frame in the color of selection, and a chosen one its check mark', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, forcedColors: 'active' })
    await openList(page)
    const [highlight] = await computed(page, ['Highlight'])
    const row = page.locator('.selection-list .field-choice').nth(3)
    const frame = () =>
      row.evaluate((node) => {
        const { outlineStyle, outlineColor, outlineWidth } = getComputedStyle(node)
        return `${outlineStyle} ${outlineColor} ${outlineWidth}`
      })
    expect(await frame()).toMatch(/^none/)
    await row.hover()
    expect(await frame()).toBe(`solid ${highlight} 2px`)
  }
})

test('the examples of the page say what they show, and the pictures of a search show what the script finds', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await page.goto(ROUTE)
  await expect(page.locator('main .example-stage .selection-list')).toHaveCount(6)
  await expect(page.locator('main .example-stage[inert] .selection-list')).toHaveCount(3)
  const lists = page.locator('.example-stage .selection-list:not(.selection-list-scrolling)')
  const read = await lists.evaluateAll((elements) =>
    elements.map((list) => {
      const text = (selector: string) =>
        list.querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim()
      const rows = [...list.querySelectorAll('.field-choice')]
      const isOn = (row: Element) => row.querySelector('input')!.checked
      const inRest = rows.filter((row) => row.closest('details'))
      const titles = [...list.querySelectorAll('.selection-list-title, summary')]
      return {
        search: list.querySelector<HTMLInputElement>('.selection-list-search input')!.value,
        firstTitle: text('.selection-list-title'),
        isOpen: list.querySelector('details')!.open,
        status: text('[role="status"]'),
        titles: titles.filter((title) => title.checkVisibility()).length,
        all: rows.length,
        on: rows.filter(isOn).length,
        inRest: inRest.length,
        onInRest: inRest.filter(isOn).map((row) => row.textContent.trim()),
        kind: rows[0].querySelector('input')!.type,
        shown: rows.filter((row) => row.checkVisibility()).map((row) => row.textContent.trim()),
        caption: list.closest('figure')!.querySelector('figcaption')!.textContent,
      }
    }),
  )
  const said: string[][] = []
  for (const list of await lists.all()) said.push(await words(page, list))
  for (const [index, list] of read.entries()) {
    const { search, firstTitle, isOpen, status, titles, all, caption } = list
    const { on, inRest, onInRest, kind } = list
    const [count, title, names] = said[index]
    expect(firstTitle, caption).toBe('Häufige Sprachen')
    // An open rest shows what is chosen in it, and its title does not count it.
    const chosenInRest = onInRest.length && !isOpen ? `, ${onInRest.length} ausgewählt` : ''
    expect(title, caption).toBe(`${inRest} weitere Sprachen${chosenInRest}`)
    expect(status, `${caption}: nothing is said`).toBe('')
    if (kind === 'radio') expect([on, names], caption).toEqual([1, '–'])
    if (!search) {
      const chosen = kind === 'radio' ? '' : `, ${on} ausgewählt`
      expect(count, caption).toBe(`${all} Sprachen${chosen}`)
      expect(['', '–'], caption).toContain(names)
      expect(titles, caption).toBe(2)
      expect(list.shown, caption).toEqual([...FIRST, ...onInRest])
      continue
    }
    // The same words in the same list, with the script of the page.
    await openList(page)
    for (const name of ['Deutsch', 'Deutsche Gebärdensprache'])
      await page.locator('.selection-list').getByLabel(name, { exact: true }).check()
    await page.getByLabel('Sprache suchen').fill(search)
    expect(await words(page), search).toEqual(said[index])
    expect(await shown(page), search).toEqual(list.shown)
    expect(titles, search).toBe(0)
    expect(caption).toContain(search)
  }
  const [first, , states] = read
  expect(first.caption).toContain(
    'Zwei von 29 Sprachen sind ausgewählt. Acht Sprachen stehen vorn, 21 weitere öffnet der Titel am Ende.',
  )
  expect([first.on, first.shown.length, first.inRest]).toEqual([2, 8, 21])
  expect(states.caption).toMatch(/^Zwei Sprachen vorn und eine im Rest sind ausgewählt\./)
  expect([states.on, states.onInRest]).toEqual([3, ['Dänisch']])
})

test('the box in the example of the page says what is chosen in it, as the script does', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await page.goto(ROUTE)
  const box = page.locator('.example-stage .selection-list-scrolling')
  const read = await box.evaluate((list) => ({
    rows: list.querySelectorAll('.field-choice').length,
    on: [...list.querySelectorAll(':checked')].map((input) =>
      input.closest('label')!.textContent!.trim(),
    ),
    caption: list.closest('figure')!.querySelector('figcaption')!.textContent,
  }))
  expect(read.rows).toBe(24)
  expect(read.on).toHaveLength(2)
  expect(read.caption).toMatch(/^Alle 24 Kriterien /)
  const said = await words(page, box)
  await openList(page, BOX)
  for (const name of read.on) await page.getByLabel(name, { exact: true }).check()
  expect(await words(page)).toEqual(said)
})

test('the lists that the tests use have all possibilities and nothing chosen', () => {
  for (const [list, rows] of [
    [LIST, 29],
    [RADIOS, 29],
    [BOX, 24],
  ] as const) {
    expect(list.match(/<label class="field-choice/g)).toHaveLength(rows)
    expect(list).not.toMatch(
      / checked|demo-|data-searching|data-does-not-fit|\d(&nbsp;| )ausgewählt|<li/,
    )
  }
})
