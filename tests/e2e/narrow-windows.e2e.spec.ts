/**
 * What a window of 1280 px shows is there in a narrow one, too: every word, every picture with an alternative text and
 * every control. A window of 320 px is also what people see who enlarge a page to 400 % (WCAG 1.4.10), and labels that go
 * missing there are a failure (W3C, technique F102): two kinds of them had gone unnoticed, because screen readers still
 * read them. What a page may leave out stands in `isElsewhere()`, each with what says the same there.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { ROUTES, SAMPLE_ROUTES } from './routes'
import { untilReady } from './samples'

/** On the way the menus fold, columns leave and rows stack. The last width is that of WCAG 1.4.10. */
const WIDTHS = [1050, 800, 500, 320]

/**
 * Opens a page in a wide window, makes the window narrower and lists what has gone.
 *
 * @param page - A page of the test.
 * @param route - What to open.
 * @returns Each missing word, picture or control with its place and the width.
 */
async function lostOn(page: Page, route: string): Promise<string[]> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(route)
  await untilReady(page)
  const wide = await page.evaluateHandle(() => {
    const tidy = (text: string) => text.replace(/\s+/g, ' ').trim()
    const elementOf = (part: Node) => (part instanceof Element ? part : part.parentElement!)
    const nameOf = (part: Node) => {
      if (!(part instanceof Element)) return tidy(part.textContent ?? '')
      const label = (part as HTMLInputElement).labels?.[0]
      return tidy(
        part.getAttribute('aria-label') ??
          part.getAttribute('alt') ??
          (label ?? part).textContent ??
          '',
      )
    }

    /** What only screen readers get stands in a box of 1 px. An input can lie invisible over its button. */
    const isShown = (part: Node) => {
      const isWord = part instanceof Text
      const look = {
        visibilityProperty: true,
        contentVisibilityAuto: true,
        opacityProperty: isWord,
      }
      if (!elementOf(part).checkVisibility(look)) return false
      for (let box: Element | null = elementOf(part); box; box = box.parentElement) {
        const isTiny = box instanceof HTMLElement && box.offsetWidth <= 1 && box.offsetHeight <= 1
        if (isTiny && getComputedStyle(box).position === 'absolute') return false
      }
      const range = new Range()
      range.selectNodeContents(part)
      const boxes = isWord ? range.getClientRects() : (part as Element).getClientRects()
      return [...boxes].some(({ width, height }) => width > 1 && height > 1)
    }

    /** Says whether the page at an address holds these words in its content. */
    const isSaidOnPage = async (address: string, words: string) => {
      const html = await (await fetch(address)).text()
      const other = new DOMParser().parseFromString(html, 'text/html')
      return tidy(other.querySelector('main')?.textContent ?? '').includes(words)
    }

    /** Says whether a page that leaves something out has the same elsewhere. */
    const isElsewhere = (part: Node): boolean | Promise<boolean> => {
      const element = elementOf(part)
      const name = nameOf(part)
      const isSaidIn = (selector: string) =>
        [...document.querySelectorAll(selector)].some((place) =>
          tidy(place.textContent ?? '').includes(name),
        )
      // Behind a title that opens it: the title itself has to stay.
      const isBehindTitle = (area: Element | null | undefined): boolean =>
        !!area &&
        (!area.querySelector(':scope > summary')?.contains(element) ||
          isBehindTitle(area.parentElement?.closest('details:not([open])')))
      if (isBehindTitle(element.closest('details:not([open])'))) return true
      // In „Menü“, where the same entries stand once more
      if (element.closest('.header-also-in-menu, .app-bar'))
        return isSaidIn('header .navigation-menu')
      // The button that hides the names in a column, where there is no column
      if (element.closest('.app-column-button')) return true
      // Where rows stack, each value stands behind the name of its column. The first cell heads the record and is clear
      // without the name of its column (D-093), which therefore stands nowhere: a person has to look at that.
      const head = element.closest<HTMLTableCellElement>('thead th')
      if (head) {
        const rows = [...head.closest('table')!.tBodies].flatMap((body) => [...body.rows])
        return rows.every((row) => {
          const cell = [...row.cells].find(({ cellIndex }) => cellIndex === head.cellIndex)
          const isNameOfRecord = cell === [...row.cells].find(({ scope }) => scope === 'row')
          return isNameOfRecord || tidy(cell?.dataset.label ?? '') === tidy(head.textContent ?? '')
        })
      }
      // The sentence about the buttons in these heads, which a dropdown replaces
      if (element.closest('.data-table-sort-hint')) return true
      // On the page to which the title beside it leads
      const sentence = element.closest('.collection-with-pictures > .collection-item > p')
      if (sentence) return isSaidOnPage(sentence.parentElement!.querySelector('a')!.href, name)
      // In the breadcrumbs right above it
      if (element.closest('.breadcrumbs + main .kicker'))
        return name
          .split(/\W+/)
          .every((word) =>
            tidy(document.querySelector('.breadcrumbs')!.textContent!).includes(word),
          )
      return false
    }

    const describe = (part: Node) => {
      const path = []
      for (
        let box: Element | null = elementOf(part);
        box && path.length < 3;
        box = box.parentElement
      )
        if (box.className || path.length === 0)
          path.unshift([box.localName, ...box.classList].join('.'))
      return `„${nameOf(part).slice(0, 60)}“ in ${path.join(' > ')}`
    }

    const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const parts: Node[] = [
      ...document.querySelectorAll('img, a[href], button, input, select, textarea, summary'),
    ]
    while (words.nextNode()) parts.push(words.currentNode)
    // A mark between two facts, such as „·“, says nothing.
    const shown = parts.filter((part) => /[\p{L}\p{N}]/u.test(nameOf(part)) && isShown(part))
    return {
      count: shown.length,
      lost: async () => {
        const gone = shown.filter((part) => part.isConnected && !isShown(part))
        const isSaid = await Promise.all(gone.map(isElsewhere))
        return gone.filter((_, place) => !isSaid[place]).map(describe)
      },
    }
  })
  expect(await wide.evaluate(({ count }) => count), route).toBeGreaterThan(3)
  const lost: string[] = []
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 })
    // The scripts of a page answer to its new width.
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 50))),
    )
    const now = await wide.evaluate((state) => state.lost())
    lost.push(...now.map((part) => `${part} at ${width} px`))
  }
  return lost
}

for (const route of [...ROUTES, ...SAMPLE_ROUTES]) {
  test(`${route || '/'} loses no word, no picture and no control in a narrow window`, async ({
    page,
  }) => {
    expect(await lostOn(page, route)).toEqual([])
  })
}
