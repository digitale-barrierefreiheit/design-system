/**
 * Tables: a table of records fits its column from tablets on and stacks on phones; only a matrix
 * scrolls, and then by at least one column (bricks/layout.css, Review 1b); every word of a cell stays
 * whole and clear of the next column; a table that does not scroll shows nothing of the lines that mark
 * hidden columns. The cell that names a record is its row header, also in a matrix, and so is a second
 * one where records share a name. Where rows stack, the name heads the record, with the names of the
 * columns quietly before their values. The columns of all tables begin on one grid (`columnGroup()` in
 * docs/.vitepress/config.ts), and a link that is the whole name of a record is a target of 44 px. With the
 * script that the page about building blocks prints, the Tab key stops at a table only while it scrolls.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { checkTableRegions } from './table-regions'

/** A stretch of a page that is looked at from top to bottom, in CSS px from the start of the page. */
interface Strip {
  x: number
  top: number
  bottom: number
}

/**
 * The colors in a strip 5 px wide. The window moves along it: a picture of the whole page would be
 * up to 66,000 px high at a scaling of 200 %, and the browser stalled for seconds over it, in the
 * online build until the time was up. The window stands at multiples of 4 px, whole pixels of the
 * screen at every scaling of the test, so that an edge between two pixels stays between them.
 */
async function colorsAlong(page: Page, { x, top, bottom }: Strip): Promise<Set<string>> {
  const found = new Set<string>()
  const step = 896
  for (let from = Math.floor(top / 4) * 4; from < bottom; from += step) {
    const at = await page.evaluate((y) => {
      window.scrollTo({ top: y, behavior: 'instant' })
      return scrollY
    }, from)
    const [start, end] = [Math.max(from, top), Math.min(from + step, bottom)]
    const picture = await page.screenshot({
      clip: { x, y: start - at, width: 5, height: end - start },
    })
    const colors = await page.evaluate(async (data) => {
      const file = await fetch(`data:image/png;base64,${data}`)
      const bitmap = await createImageBitmap(await file.blob())
      const drawing = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
      drawing.drawImage(bitmap, 0, 0)
      const { data: pixels } = drawing.getImageData(0, 0, bitmap.width, bitmap.height)
      const colors = new Set<string>()
      for (let pixel = 0; pixel < pixels.length; pixel += 4)
        colors.add(pixels.slice(pixel, pixel + 3).join(','))
      return [...colors]
    }, picture.toString('base64'))
    for (const color of colors) found.add(color)
  }
  return found
}

// Records are read row by row: a description cut off at the edge of the region hides exactly the
// part that explains the row. Short code stays whole, longer code wraps (manual.css).
for (const width of [768, 1024, 1440])
  test(`tables of records fit their column on tablets and laptops, at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const overflowing = await page.locator('.table-scroll:has(td[data-label])').evaluateAll((regions) =>
        regions
          .filter((region) => region.scrollWidth > region.clientWidth + 1)
          .map((region) => `"${(region as HTMLElement).dataset.regionName ?? region.getAttribute('aria-label')}": ${region.scrollWidth} px in ${region.clientWidth} px`),
      )
      expect(overflowing, route).toEqual([])
    }
  })

test('the cell that names a record is its row header, except where a table compares versions', async ({ page }) => {
  // People who go down a column with a screen reader hear the name of the record with every value. Where two
  // records share a name, such as one pair of colors in light and in dark mode, they hear what tells them apart
  // as well. In a table of two versions („So“ and „Nicht so“) no cell names the row. A matrix, which never stacks,
  // needs no roles. In a Data Table a checkbox may stand before the name: data-table.e2e.spec.ts looks at that one.
  let [records, versions, matrices, pairs] = [0, 0, 0, 0]
  for (const route of ROUTES) {
    await page.goto(route)
    const tables = await page.locator('main .table-scroll > table:not(.data-table-records)').evaluateAll((elements) =>
      (elements as HTMLTableElement[]).map((table) => ({
        first: table.tHead!.rows[0].cells[0].textContent.trim(),
        isMatrix: !table.querySelector('[data-label]'),
        names: [...table.tBodies[0].rows].map((row) => row.cells[0].textContent.trim()),
        rows: [...table.tBodies[0].rows].map((row) =>
          [...row.cells].map((cell) => [cell.localName, cell.scope, cell.getAttribute('role')].filter(Boolean).join(' ')),
        ),
      })),
    )
    for (const { first, isMatrix, names, rows } of tables) {
      const compares = ['So', 'Statt', 'Vermeiden'].includes(first)
      const shares = !compares && new Set(names).size < names.length
      const [header, cell] = isMatrix ? ['th row', 'td'] : ['th row rowheader', 'td cell']
      const expected = rows[0].map((_, column) => ((column === 0 && !compares) || (column === 1 && shares) ? header : cell))
      expect(rows, `${route}: every row below „${first}“`).toEqual(rows.map(() => expected))
      if (compares) versions++
      else records += rows.length
      if (isMatrix) matrices++
      if (shares) pairs++
    }
  }
  expect(records).toBeGreaterThan(1000)
  expect(versions).toBeGreaterThan(20)
  expect(matrices).toBeGreaterThan(3)
  expect(pairs).toBeGreaterThan(10)
  // Browsers may drop the meaning of a table whose display changes: it stays, wide and stacked.
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/notice')
    const [header] = await accessibleElements(page, 'main tbody th')
    expect(header, `at ${width} px`).toMatchObject({ role: 'rowheader', name: 'Fehler .notice-error' })
    await expect(page.locator('main tbody th').first()).toHaveAttribute('abbr', 'Fehler')
  }
})

test('the columns of all tables begin on one grid', async ({ page }) => {
  // The columns of a page began at ten different places on average (design-critic, 2026-12-22). Now they begin on
  // eight lines. A word wider than its column still moves the next one, in one of twenty tables. The interface of a
  // component has a grid of its own, and the contrasts of all components look the same.
  await page.setViewportSize({ width: 1440, height: 900 })
  const off: string[] = []
  const contrasts = new Set<string>()
  let tables = 0
  for (const route of ROUTES) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const found = await page.locator('main .table-scroll > table:has(> colgroup)').evaluateAll((elements) =>
      (elements as HTMLTableElement[])
        .filter((table) => table.checkVisibility() && getComputedStyle(table.querySelector('colgroup')!).display !== 'none')
        .map((table) => {
          const { left, width } = table.getBoundingClientRect()
          const heads = [...table.tHead!.rows[0].cells]
          return {
            name: heads.map((head) => head.textContent.trim()).join(' | '),
            starts: heads.slice(1).map((head) => (100 * (head.getBoundingClientRect().left - left)) / width),
          }
        }),
    )
    for (const { name, starts } of found) {
      if (name.startsWith('Paarung')) contrasts.add(starts.map((start) => start.toFixed(1)).join(' '))
      else if (starts.length < 4) {
        tables++
        // Browsers round widths to 1/64 px, and the last column takes what is left.
        if (starts.some((start) => Math.abs(start / 12.5 - Math.round(start / 12.5)) > 0.03)) off.push(`${route} ${name}`)
      }
    }
  }
  expect(tables).toBeGreaterThan(150)
  expect(off.length, off.join('\n')).toBeLessThan(tables / 12)
  expect([...contrasts]).toEqual(['57.5 70.0 82.5'])
})

test('where rows stack, the name of a record heads it, and quiet names of columns stand before their values', async ({
  page,
}) => {
  // The names of the columns stood in semibold above every value, stronger than the term that heads
  // the record (design-critic, 2026-12-22). In a table of two versions they are what tells them apart; a third
  // column there explains them. A cell of several lines has the name of its column on a line of its own: „Hell und
  // Druck: Farbe:“ stood before a color. A Data Table without its heads says the names of its columns to screen
  // readers too (data-table.e2e.spec.ts).
  await page.setViewportSize({ width: 390, height: 900 })
  const looks = new Map<string, number>()
  for (const route of ROUTES) {
    await page.goto(route)
    const found = await page.locator('main .table-scroll > table:has(td[data-label]):not(.data-table-records)').evaluateAll((elements) =>
      (elements as HTMLTableElement[])
        .filter((table) => table.checkVisibility() && !table.closest('.contrast-table'))
        .flatMap((table) =>
          [...table.tBodies[0].rows].flatMap((row) =>
            [...row.cells].map((cell) => {
              const label = getComputedStyle(cell, '::before')
              const note = cell.querySelector('.record-note')
              const own = getComputedStyle(cell)
              if (cell.cellIndex === 0 && cell.localName === 'th')
                return `name ${own.fontWeight}, ${label.content}${note ? `, its note ${getComputedStyle(note).fontWeight}` : ''}`
              const hasLines = [...cell.children].some(({ localName }) => localName === 'br')
              const named = label.content === (hasLines ? `"${cell.dataset.label}" / ""` : `"${cell.dataset.label}: " / ""`)
              const color = label.color === own.color ? 'color of the value' : 'color of its own'
              const kind = row.cells[0].localName === 'th' ? 'column' : cell.cellIndex < 2 ? 'version' : 'column beside versions'
              const lines = hasLines ? ' of several lines' : ''
              return `${kind}${lines}, value ${own.fontWeight}: ${label.fontWeight}, ${label.display}, ${color}${named ? '' : `, ${label.content}`}`
            }),
          ),
        ),
    )
    for (const look of found) looks.set(look, (looks.get(look) ?? 0) + 1)
  }
  expect([...looks.keys()].sort()).toEqual([
    'column beside versions, value 400: 400, inline, color of its own',
    'column of several lines, value 400: 400, block, color of its own',
    'column, value 400: 400, inline, color of its own',
    'name 600, none',
    'name 600, none, its note 400',
    'version, value 400: 600, inline, color of the value',
  ])
})

// 21 px high, such a link was a smaller target than one in a list of links (a11y-auditor, 2026-12-23).
for (const { width, textSize } of [
  { width: 1440, textSize: 16 },
  { width: 390, textSize: 16 },
  { width: 390, textSize: 32 },
])
  test(`a link that is the whole name of a record is a target of 44 px, in a row as high as its words, at ${width} px and ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    let links = 0
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const found = await page.locator('main .table-scroll th:first-child').evaluateAll((cells) =>
        cells.flatMap((cell) => {
          const link = cell.querySelector('a')
          if (!link || !cell.checkVisibility() || link.textContent !== cell.textContent) return []
          const target = link.getBoundingClientRect()
          const row = cell.parentElement!
          const before = row.getBoundingClientRect().height
          link.style.display = 'inline'
          const grown = Math.round(before - row.getBoundingClientRect().height)
          link.style.display = ''
          return [{ name: link.textContent, height: target.height, width: target.width, grown }]
        }),
      )
      links += found.length
      const small = found.filter((link) => link.height < 43.9 || link.width < 43.9 || link.grown !== 0)
      expect(small, route).toEqual([])
    }
    expect(links).toBeGreaterThan(30)
  })

// In a table of fixed columns a name that is too long for its column runs into the next one, and
// no other test notices: nothing overflows. The name of a symbol did (design-critic, 2026-12-22), and with the
// text spacing of WCAG 1.4.12 a longer one still did (a11y-auditor, 2026-12-23). In a column narrower than its
// word a label broke before its last letters, „Abgesa-gt“ without a hyphen, at every width (2026-12-27).
for (const { width, media, spacing } of [
  { width: 1440, media: 'screen' },
  { width: 1024, media: 'screen' },
  { width: 800, media: 'screen' },
  { width: 718, media: 'print' },
  { width: 1440, media: 'screen', spacing: true },
  { width: 800, media: 'screen', spacing: true },
] as const)
  test(`the words of a cell stay whole, 8 px from the next column, at ${width} px ${media === 'print' ? 'on paper' : `on screens${spacing ? ' with text spacing' : ''}`}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ media })
    for (const route of ROUTES) {
      await page.goto(route)
      if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
      await page.evaluate(() => document.fonts.ready)
      const close = await page.locator('main :is(td, th)').evaluateAll((cells) =>
        cells.flatMap((cell) => {
          const next = cell.nextElementSibling
          if (!next || getComputedStyle(cell).display !== 'table-cell') return []
          const start = next.getBoundingClientRect().left + parseFloat(getComputedStyle(next).paddingLeft)
          const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (node.parentElement!.closest('.visually-hidden')) continue
            const range = document.createRange()
            range.selectNodeContents(node)
            const end = Math.max(...[...range.getClientRects()].filter((rect) => rect.width > 1).map((rect) => rect.right))
            if (start - end < 8) return [`„${node.textContent!.trim()}“ ${(start - end).toFixed(1)} px before the next column`]
            // Long code may break between its parts (config.ts).
            if (node.parentElement!.closest('code')) continue
            for (const { 0: word, index } of node.textContent!.matchAll(/[^\s\u00ad/-]+/g)) {
              range.setStart(node, index)
              range.setEnd(node, index + word.length)
              const lines = [...range.getClientRects()].filter((rect) => rect.width > 1).map((rect) => Math.round(rect.top))
              if (new Set(lines).size > 1) return [`„${word}“ on two lines`]
            }
          }
          return []
        }),
      )
      expect(close, route).toEqual([])
    }
  })

test('the Tab key stops at a table only while it scrolls, with the script of the page', ({ page }) => checkTableRegions(page))

// An overflow narrower than the narrowest column is a layout bug, not a case for scrolling: the
// edge line then cuts single letters off values such as „10 mm“ (Review 1b).
for (const width of [320, 768, 1024, 1440])
  test(`a matrix scrolls by at least one column, at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const slight = await page.locator('.table-scroll').evaluateAll((regions) =>
        regions.flatMap((region) => {
          const overflow = region.scrollWidth - region.clientWidth
          const columns = [...region.querySelectorAll('thead th')].map((cell) => cell.getBoundingClientRect().width)
          const narrowest = Math.min(...columns.filter((column) => column > 0))
          if (overflow <= 1 || !Number.isFinite(narrowest) || overflow >= narrowest) return []
          return [`"${(region as HTMLElement).dataset.regionName ?? region.getAttribute('aria-label')}" overflows by ${overflow} px`]
        }),
      )
      expect(slight, route).toEqual([])
    }
  })

// The scalings of screens that people often choose, each in an even and an odd window width: in an
// odd one a centered column starts at half a pixel. Browsers place edges between two pixels there.
for (const scale of [1, 1.25, 1.5, 2]) {
  test(`a table that does not scroll shows nothing of the lines that mark hidden columns, at a scaling of ${scale * 100} %`, async ({
    browser,
  }) => {
    test.slow() // many screenshots, which take longer on a busy computer
    // Where an edge of a table falls between two pixels, the browser rounds a line and its cover
    // differently: a small stroke then shows beside the first or the last row, or a faint line along
    // a whole side. So each side is looked at from above the first row to below the last one.
    const between = { rows: 0, sides: 0 }
    const isBetween = (edge: number) => Math.abs(edge * scale - Math.round(edge * scale)) > 0.05
    for (const width of [1440, 1441]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        deviceScaleFactor: scale,
      })
      const page = await context.newPage()
      for (const route of ['/komponenten/', '/marke/farben', '/komponenten/toggle-button']) {
        await page.goto(route)
        await page.evaluate(() => document.fonts.ready)
        const regions = await page.locator('.table-scroll').evaluateAll((elements) =>
          elements
            .filter((region) => region.scrollWidth <= region.clientWidth)
            .map((region) => {
              const { left, right, top, bottom } = region.getBoundingClientRect()
              const name = region.getAttribute('aria-label')
              return { name, left, right, top: top + scrollY, bottom: bottom + scrollY }
            }),
        )
        expect(regions.length, `${route}: tables that do not scroll`).toBeGreaterThan(0)
        for (const { name, left, right, top, bottom } of regions) {
          between.rows += [top, bottom].filter(isBetween).length
          between.sides += [left, right].filter(isBetween).length
          for (const [side, x] of [
            ['start', left - 1],
            ['end', right - 4],
          ] as const) {
            const colors = await colorsAlong(page, { x, top: top - 4, bottom: bottom + 4 })
            expect([...colors], `${route}: ${name}, its ${side} at ${width} px`).toHaveLength(1)
          }
        }
      }
      await context.close()
    }
    expect(between.rows, 'first and last rows between two pixels').toBeGreaterThan(0)
    // At 200 % the half pixel of an odd window width is a whole pixel of the screen.
    if (scale !== 2) expect(between.sides, 'sides between two pixels').toBeGreaterThan(0)
  })
}
