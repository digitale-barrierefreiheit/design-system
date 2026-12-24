/**
 * Typographic details of the built manual that a contrast or axe-core check does not see: figures of equal width in
 * columns of numbers only, marked words in contrast themes, the marks that say how binding a rule is, the list of
 * decisions at the end of a page, and the space around headings.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { decisionsIn } from '../../docs/.vitepress/decisions'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles } from './samples'

test('only columns of numbers get tabular figures', async ({ page }) => {
  // Inter's tabular figures also widen the hyphen and the colon: "Fast-Schwarz" fell apart in
  // tables. Text cells keep proportional figures; cells of a column aligned right in Markdown
  // (`---:`) get .numeric instead of an inline style.
  let numericCells = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const cells = await page.locator('main :is(th, td)').evaluateAll((elements) =>
      elements.map((cell) => ({
        numeric: cell.classList.contains('numeric'),
        styled: cell.hasAttribute('style'),
        tabular: getComputedStyle(cell).fontVariantNumeric.includes('tabular-nums'),
        align: getComputedStyle(cell).textAlign,
      })),
    )
    for (const cell of cells) {
      expect(cell.styled, `${route}: a table cell with an inline style`).toBe(false)
      expect(cell.tabular, `${route}: tabular figures only in .numeric cells`).toBe(cell.numeric)
      if (cell.numeric) expect(cell.align, `${route}: a number column aligned at the end`).toBe('end')
    }
    numericCells += cells.filter((cell) => cell.numeric).length
  }
  expect(numericCells).toBeGreaterThan(0)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme marked words keep the color of their text`, async ({ browser }) => {
    // Browsers give `mark` the system color MarkText, black also on the black page of a dark
    // theme: the marked words vanished (Review 1b). The marker becomes an underline in the color
    // of the text around it.
    const context = await browser.newContext({ forcedColors: 'active', colorScheme })
    const page = await context.newPage()
    let marks = 0
    for (const route of ROUTES) {
      await page.goto(route)
      const differing = await page.locator('main :is(mark, .key-phrase)').evaluateAll((elements) =>
        elements
          .filter((element) => getComputedStyle(element).color !== getComputedStyle(element.parentElement!).color)
          .map((element) => `"${element.textContent?.trim().slice(0, 30)}": ${getComputedStyle(element).color}`),
      )
      marks += await page.locator('main mark').count()
      expect(differing, `${route}`).toEqual([])
    }
    expect(marks, 'marks in the manual').toBeGreaterThan(0)
    await context.close()
  })
}

test('marks such as „(Vorschlag)“ are gray and a little smaller than the words around them, on every page', async ({
  page,
}) => {
  // On some pages more than a hundred of them stand between the words of the rules (D-095).
  let checked = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const { marks, rest } = await page.locator('main').evaluate((main) => {
      const probe = document.createElement('span')
      probe.style.color = 'var(--dbf-color-role-text-muted)'
      const found = [...main.querySelectorAll('.decision-mark')].map((mark) => {
        mark.parentElement!.append(probe)
        const [own, around] = [mark, mark.parentElement!].map((element) => getComputedStyle(element))
        return {
          words: mark.textContent.replace(/\s+/g, ' '),
          isGray: own.color === getComputedStyle(probe).color,
          sizes: [around, own].map(({ fontSize }) => parseFloat(fontSize)),
          lines: mark.closest('td') ? 1 : mark.getClientRects().length,
        }
      })
      probe.remove()
      const copy = main.cloneNode(true) as HTMLElement
      copy.querySelectorAll('.decision-mark, pre, .visually-hidden').forEach((element) => element.remove())
      return { marks: found, rest: copy.textContent.replace(/\s+/g, ' ') }
    })
    for (const { words, isGray, sizes, lines } of marks) {
      // Nothing but „Vorschlag“ or „Entscheidung“ with its number: what limits a rule looks like the rule.
      expect(words, route).toMatch(
        /^(?:\(?(?:Vorschl[aä]ge?|Entscheidung(?:en)?)(?: D‑\d{3}| …)?|(?:und|bis) D‑\d{3})\)?[.,:;!?]*$/,
      )
      expect(isGray, `${route}: ${words}`).toBe(true)
      // The number stays on the line of its word, except in a table. What the page hides has no line.
      expect(lines, `${route}: ${words}`).toBeLessThanOrEqual(1)
      // By one step, and never below 1 rem: in text of that size they are only gray.
      expect([[16, 16], [18, 16], [22, 18]], `${route}: ${words}`).toContainEqual(sizes)
    }
    expect(rest, `${route}: a mark that looks like a rule`).not.toMatch(
      /\((?:Vorschl|Entscheidung)|[,;] (?:Vorschlag|Entscheidung)(?: D‑\d{3})?\)/,
    )
    checked += marks.length
  }
  expect(checked).toBeGreaterThan(1000)
})

test('a page that names decisions ends with links to them and to no other', async ({ page }) => {
  let lists = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const { text, last, links } = await page.locator('main').evaluate((main) => {
      const list = main.querySelector('#entscheidungen ~ ul')
      const found = [...(list?.querySelectorAll('a') ?? [])].map((link) => ({
        words: link.textContent.replace(' (externer Link)', ''),
        href: link.getAttribute('href')!,
        lang: link.lang,
        isExternal: link.classList.contains('link-external'),
      }))
      const copy = main.cloneNode(true) as HTMLElement
      copy.querySelector('#entscheidungen ~ ul')?.remove()
      return { text: copy.textContent, last: [...main.querySelectorAll('h2')].at(-1)?.id, links: found }
    })
    const named = decisionsIn(text)
    expect(links.map(({ words }) => words.slice(0, 5).replace('‑', '-')), route).toEqual(named)
    if (!named.length) continue
    lists++
    expect(last, route).toBe('entscheidungen')
    for (const { words, href, lang, isExternal } of links) {
      expect(href, route).toContain(`/DECISIONS.md#${words.slice(0, 5).replace('‑', '-').toLowerCase()}-`)
      expect({ lang, isExternal }, `${route}: ${words}`).toEqual({ lang: 'en', isExternal: true })
    }
  }
  expect(lists).toBeGreaterThan(25)
})

test('on paper, where nobody can click, the list of decisions names the address of the log, on one line', async ({ page }) => {
  await page.setViewportSize({ width: 642, height: 900 })
  await page.goto('/komponenten/notice')
  const address = page.locator('#entscheidungen + p').getByText('github.com/digitale-barrierefreiheit/design-system', { exact: true })
  await expect(address).toBeHidden()
  await page.emulateMedia({ media: 'print' })
  await expect(address).toBeVisible()
  // Broken after one of its hyphens, it would read as if somebody had to leave that one out. At one width it may end on
  // its line by chance, so the page is as wide as the address, a little wider, and so on up to a sheet of A4.
  const lines = await address.evaluate((words) => {
    const page = words.closest<HTMLElement>('.prose')!
    const own = Math.ceil(words.getBoundingClientRect().width)
    return Array.from({ length: Math.floor((718 - own) / 20) + 1 }, (_, i) => {
      page.style.width = `${own + 20 * i}px`
      return words.getClientRects().length
    })
  })
  expect(lines.length, 'widths').toBeGreaterThan(10)
  expect(new Set(lines), 'lines of the address').toEqual(new Set([1]))
})

for (const { name, width, textSize, room } of [
  { name: 'on a wide screen', width: 1280, textSize: 16, room: { h2: 80, h3: 40, h4: 32 } },
  { name: 'on a phone', width: 360, textSize: 16, room: { h2: 80, h3: 40, h4: 32 } },
  // At 200 % text a window of 360 px holds 11 rem, and so few lines that every distance is smaller.
  { name: 'on a phone at 200 % text', width: 360, textSize: 32, room: { h2: 112, h3: 56, h4: 48 } },
]) {
  test(`a chapter stands further from the text above it than its parts, ${name}`, async ({ page }) => {
    await setTextSize(page, textSize)
    await page.setViewportSize({ width, height: 800 })
    const parts = ['h2', 'h3', 'h4'].map((level) => `<p>Text darüber.</p><${level}>Titel</${level}><p>Text darunter.</p>`)
    const table = '<div class="table-scroll"><table><tr><td>Wert</td></tr></table></div>'
    await openWithStyles(
      page,
      `<main class="prose"><h1>Seite</h1>${parts.join('')}<h2>Kapitel</h2><h3>Teil</h3><h4>Teil davon</h4></main>
      <main class="prose">${['h2', 'h3', 'h4'].map((level) => `<${level}>Werte</${level}>${table}`).join('')}</main>`,
    )
    const above = await page.locator('main:first-of-type > :is(h2, h3, h4)').evaluateAll((headings) =>
      headings.map((heading) => [
        heading.localName,
        Math.round(heading.getBoundingClientRect().top - heading.previousElementSibling!.getBoundingClientRect().bottom),
      ]),
    )
    // A part right below the title of its chapter belongs to it, but is no second line of that title.
    expect(above).toEqual([...Object.entries(room), ['h2', room.h2], ['h3', 1.5 * textSize], ['h4', 1.5 * textSize]])
    // The cells of a table have room of their own above their words, so a table begins right below its heading.
    const below = await page.locator('main > .table-scroll').evaluateAll((tables) =>
      tables.map((table) => table.getBoundingClientRect().top - table.previousElementSibling!.getBoundingClientRect().bottom),
    )
    expect(below).toHaveLength(3)
    for (const distance of below) expect(distance).toBeCloseTo(0.25 * textSize, 0)
  })
}

for (const { name, width, media, stacked } of [
  { name: 'beside the first on a wide screen', width: 1280, media: 'screen', stacked: false },
  { name: 'below the first on a phone', width: 390, media: 'screen', stacked: true },
  { name: 'below the first on paper', width: 718, media: 'print', stacked: true },
] as const)
  test(`a chapter that begins the second half of a surface stands ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ media })
    await openWithStyles(
      page,
      '<main><div class="split"><p>Text darüber.</p><div class="stack"><h2>Kapitel</h2><p>Text.</p></div></div></main>',
    )
    const [first, title] = await page
      .locator('.split > p, h2')
      .evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().toJSON()))
    // Below the other half it is as far away as a section from the edge of its surface, 56 px, or it would seem to
    // belong to that half.
    if (stacked) expect(title.top - first.bottom).toBeCloseTo(56, 0)
    else expect(title.top).toBeCloseTo(first.top, 0)
  })

for (const { name, width, textSize } of [
  { name: 'on a wide screen', width: 1280, textSize: 16 },
  { name: 'on a phone', width: 390, textSize: 16 },
  { name: 'at 200 % text', width: 1280, textSize: 32 },
])
  test(`a heading stands closer to its table than to the text above it, ${name}, on every page`, async ({ page }) => {
    await setTextSize(page, textSize)
    await page.setViewportSize({ width, height: 900 })
    let checked = 0
    for (const route of ROUTES) {
      await page.goto(route)
      const headings = await page.locator('main :is(h2, h3, h4):has(+ .table-scroll)').evaluateAll((found) => {
        /** The lines of the words in an element, from top to bottom. */
        const lines = (element: Element) => {
          const range = document.createRange()
          range.selectNodeContents(element)
          return [...range.getClientRects()].filter(({ width: wide }) => wide > 1).sort((a, b) => a.top - b.top)
        }
        return found.flatMap((heading) => {
          const above = heading.previousElementSibling
          if (!above?.checkVisibility()) return []
          const [first] = lines(heading.nextElementSibling!)
          const words = lines(heading)
          return {
            name: heading.textContent,
            above: words[0].top - Math.max(...lines(above).map(({ bottom }) => bottom)),
            below: first.top - words.at(-1)!.bottom,
          }
        })
      })
      for (const { name: words, above, below } of headings)
        expect(above / below, `${route}: „${words}“, ${Math.round(above)} and ${Math.round(below)} px`).toBeGreaterThan(1.5)
      checked += headings.length
    }
    expect(checked).toBeGreaterThan(15)
  })
