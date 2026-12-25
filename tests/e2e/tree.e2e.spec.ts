/**
 * Tree as a component (docs/komponenten/tree.md, D-100).
 *
 * What has to work in every engine stands in tree.ts: opening and closing, a link into a closed branch, the
 * angles, the lines, the bar of the current entry, and paper. Here stand what assistive technology gets – nested lists
 * whose titles say whether they are open –, and the looks: the measures and contrasts that the page states, on the
 * page and on both bands; rows of 44 px right below each other, none of which covers another; a title under a
 * pointer; contrast themes in the system colors; and levels that move closer together in a window narrower than
 * 20 rem, where nothing leaves the page. The pictures of the page say what they show.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { openWithStyles } from './samples'
import {
  checkBranches,
  checkCurrentEntry,
  checkLines,
  checkLinkIntoBranch,
  checkTreeOnPaper,
  checkTreeSigns,
  OPEN,
  title,
} from './tree'

const ROUTE = '/komponenten/tree'

test('a title opens its branch and closes it, and nothing else closes', ({ page }) =>
  checkBranches(page))

test('a link into a closed branch opens it together with those around it, and its title shows', ({
  page,
}) => checkLinkIntoBranch(page))

test.describe('with four pixels for one of CSS', () => {
  test.use({ deviceScaleFactor: 4 })

  test('the angles stand beside the first line and point at the words or down, also from right to left and as triangles', ({
    page,
  }) => checkTreeSigns(page))
})

test('a line runs from the angle to the words of the last entry, behind the focus ring and clear of the next title', ({
  page,
}) => checkLines(page))

test('the bar of the current entry lies on the line of its branch, or before the closed title around it', ({
  page,
}) => checkCurrentEntry(page))

test('paper shows every entry, also of a closed branch, and no angle', ({ page }) =>
  checkTreeOnPaper(page))

test('assistive technology gets nested lists, and titles that say whether their branch is open', async ({
  page,
}) => {
  await page.goto(ROUTE)
  const tree = 'main .example:nth-of-type(1) .tree'
  const titles = await accessibleElements(page, `${tree} .tree-title`)
  const read = titles.map(({ role, name, state }) => `${role} ${name} ${state('expanded')}`)
  expect(read).toEqual([
    'DisclosureTriangle Bildmarke true',
    // Inside an open branch, itself closed; those that nobody sees are not there.
    'DisclosureTriangle Einfarbige Fassungen false',
    'DisclosureTriangle Logo mit Namen false',
    'DisclosureTriangle Profilbilder false',
  ])
  const lists = await accessibleElements(
    page,
    `${tree}, ${tree} > li > .tree-branch[open] > .tree-list`,
  )
  expect(lists.map(({ role }) => role)).toEqual(['list', 'list'])
  const [entry] = await accessibleElements(page, `${tree} .tree-entry`)
  expect(entry).toMatchObject({ role: 'link', name: 'Bildmarke für helle Flächen (SVG, 5 KB)' })
  // Every list says that it is one: Safari drops a list without bullets otherwise.
  await expect(
    page.locator(`${tree}:not([role="list"]), ${tree} ul:not([role="list"])`),
  ).toHaveCount(0)
})

/** The box of an element in the window. */
const box = async (element: Locator) => (await element.boundingBox())!

/** Where the first word of an element begins. */
const wordsAt = (element: Locator): Promise<number> =>
  element.evaluate((node) => {
    const range = document.createRange()
    range.selectNodeContents(node)
    return range.getClientRects()[0].left
  })

test('a Tree keeps the measures that its page states, and grows with the text', async ({
  page,
}) => {
  for (const scale of [1, 2]) {
    await setTextSize(page, 16 * scale)
    await page.setViewportSize({ width: 1000 * scale, height: 1600 })
    await openWithStyles(page, `<main style="padding: 40px">${OPEN}</main>`)
    const tree = await box(page.locator('.tree'))
    const at = (level: number) => tree.x + level * 28.5 * scale
    const about = (value: number) => expect.closeTo(value, 0)
    const outer = title(page, 'Bildmarke')
    const inner = title(page, 'Einfarbige Fassungen')
    const second = page.locator('.tree-list > li > .tree-entry').first()
    const third = page.locator('.tree-list .tree-list .tree-entry').first()
    // A step of the indentation for each level, and the words of an entry below those of the title beside it.
    expect([(await box(outer)).x, (await box(inner)).x]).toEqual([about(at(0)), about(at(1))])
    expect([await wordsAt(outer), await wordsAt(inner)]).toEqual([about(at(1)), about(at(2))])
    expect([await wordsAt(second), await wordsAt(third)]).toEqual([about(at(2)), about(at(3))])
    for (const row of await page.locator('.tree-title, .tree-entry').all())
      expect((await box(row)).height, 'a row').toBeCloseTo(44 * scale, 0)
    const { sign, line, hair, end } = await page.evaluate(() => {
      const summary = document.querySelector('.tree-title')!
      const list = document.querySelector('.tree-list')!
      const range = document.createRange()
      range.selectNodeContents(summary)
      return {
        sign: parseFloat(getComputedStyle(summary, '::before').inlineSize),
        line: list.getBoundingClientRect().left,
        hair: parseFloat(getComputedStyle(list, '::before').borderInlineStartWidth),
        end: summary.getBoundingClientRect().right - range.getBoundingClientRect().right,
      }
    })
    expect(sign, 'the box of an angle').toBeCloseTo(22.5 * scale, 1)
    expect(hair, 'the line').toBe(1)
    expect(line - hair / 2, 'the line below the middle of the angle').toBeCloseTo(
      tree.x + (22.5 * scale) / 2,
      0,
    )
    expect(end, 'at the end of a title').toBeCloseTo(8 * scale, 0)
    // As wide as the text of a page at most.
    expect(tree.width).toBeCloseTo(34 * 18 * scale, -1)
  }
})

test('titles and entries are targets of 44 px right below each other, and none covers another', async ({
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
    await openWithStyles(page, `<main style="padding: 24px">${OPEN}</main>`)
    if (spacing) await page.addStyleTag({ content: spacing })
    const rows = await page.locator('.tree-title, .tree-entry').evaluateAll((elements) =>
      elements.map((element) => {
        element.scrollIntoView({ block: 'center' })
        const { left, right, top, bottom } = element.getBoundingClientRect()
        const corners = [left + 1, right - 1].flatMap((x) =>
          [top + 1, bottom - 1].map((y) => document.elementFromPoint(x, y)),
        )
        return {
          words: element.textContent,
          width: right - left,
          height: bottom - top,
          top: top + scrollY,
          bottom: bottom + scrollY,
          isOwn: corners.every((found) => found !== null && element.contains(found)),
        }
      }),
    )
    expect(rows).toHaveLength(13)
    for (const [index, row] of rows.entries()) {
      const where = `${row.words} at ${width} px with ${size} px text`
      expect(row.height, where).toBeGreaterThanOrEqual(43.9 * (size / 16))
      expect(row.width, where).toBeGreaterThanOrEqual(43.9 * (size / 16))
      expect(row.isOwn, `${where}: its corners`).toBe(true)
      if (index) expect(row.top, where).toBeGreaterThanOrEqual(rows[index - 1].bottom - 0.5)
    }
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    expect(fits, `nothing leaves the page at ${width} px with ${size} px text`).toBe(true)
  }
})

/** The contrast of the words or of a sign of an element with what lies behind it. */
async function contrast(
  page: Page,
  element: Locator,
  part: 'words' | '::before' | '::after' = 'words',
): Promise<number> {
  const { color, surfaces } = await element.evaluate((node, name) => {
    const surfaces: string[] = []
    for (let each: Element | null = node; each; each = each.parentElement)
      surfaces.unshift(getComputedStyle(each).backgroundColor)
    const style = getComputedStyle(node, name === 'words' ? null : name)
    const color = { words: style.color, '::before': style.backgroundColor }[name as string]
    return { color: color ?? style.borderInlineStartColor, surfaces }
  }, part)
  const [background] = await computed(page, ['var(--dbf-color-role-background)'])
  const below = await painted(page, [background, ...surfaces])
  return ratio(luminance(await painted(page, [below, color])), luminance(below))
}

test('titles, angles, entries and the bar have the contrasts that the page states', async ({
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
    const tree = page.locator('.tree').filter({ has: page.locator('.tree-entry[aria-current]') })
    const summary = tree.locator('.tree-title').first()
    const entry = tree.locator('.tree-entry').nth(1)
    const current = tree.locator('.tree-entry[aria-current]')
    const near = (words: string) => expect.closeTo(claim(words), 1)
    expect({
      title: await contrast(page, tree.locator('.tree-title').last()),
      entry: await contrast(page, entry),
      angle: await contrast(page, summary, '::before'),
      current: await contrast(page, current),
      bar: await contrast(page, current, '::after'),
    }).toEqual({
      title: near('Titel anthracite'.slice(0, 5)),
      entry: near('Eintrag und Winkel'),
      angle: near('Eintrag und Winkel'),
      current: near('Aktueller Eintrag'),
      bar: near('Balken'),
    })
    const pointer = tree.locator('.tree-title').last()
    await pointer.hover()
    await expect
      .poll(() => contrast(page, pointer), mode)
      .toBeCloseTo(claim('Titel unter dem Zeiger'), 1)
  }
})

test('on both bands words reach 7 : 1, and angles and the bar 3 : 1', async ({ page }) => {
  const tree = OPEN.replace(
    'href="/brand/logo/logo_light.svg"',
    'href="/brand/logo/logo_light.svg" aria-current="true"',
  )
  for (const colorScheme of ['light', 'dark'] as const)
    for (const band of ['band-calm', 'band-emphasis band-without-ring']) {
      await page.emulateMedia({ colorScheme })
      await openWithStyles(
        page,
        `<main><section class="band ${band}"><div class="section page-content">${tree}</div></section></main>`,
      )
      const where = `${band}, ${colorScheme}`
      const summary = page.locator('.tree-title').first()
      const current = page.locator('.tree-entry[aria-current]')
      for (const words of [summary, current, page.locator('.tree-entry').last()])
        expect(await contrast(page, words), where).toBeGreaterThanOrEqual(7)
      expect(await contrast(page, summary, '::before'), `${where}: angle`).toBeGreaterThanOrEqual(3)
      expect(await contrast(page, current, '::after'), `${where}: bar`).toBeGreaterThanOrEqual(3)
      await summary.hover()
      await expect
        .poll(() => contrast(page, summary), `${where}: pointer`)
        .toBeGreaterThanOrEqual(7)
    }
})

test('a title under a pointer takes the tint of the picture, over its angle too', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto(ROUTE)
    const look = (element: Locator) =>
      element.evaluate((node) => {
        const { backgroundColor, color } = getComputedStyle(node)
        return [backgroundColor, color, getComputedStyle(node, '::before').backgroundColor]
      })
    const real = page.locator('.example-stage:not([inert]) .tree-title').first()
    const rest = await look(real)
    await real.hover()
    const drawn = await look(page.locator('.tree-title.demo-pointer'))
    await expect.poll(() => look(real)).toEqual(drawn)
    expect(drawn[0]).not.toBe(rest[0])
    expect(drawn[2]).not.toBe(rest[2])
    // The tint fills the target: its edges are those of the title.
    expect((await box(real)).height).toBeCloseTo(44, 0)
  }
})

test('contrast themes draw title and angle in the color of links, with a frame under a pointer', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, forcedColors: 'active' })
    await page.goto(ROUTE)
    const [link, highlight] = await computed(page, ['LinkText', 'Highlight'])
    const real = page.locator('.example-stage:not([inert]) .tree-title').first()
    const look = (element: Locator) =>
      element.evaluate((node) => {
        const { color, outlineStyle, outlineColor, outlineWidth } = getComputedStyle(node)
        const sign = getComputedStyle(node, '::before').backgroundColor
        return { color, sign, frame: `${outlineStyle} ${outlineColor} ${outlineWidth}` }
      })
    expect(await look(real)).toMatchObject({ color: link, sign: link })
    expect((await look(real)).frame).toMatch(/^none/)
    await real.hover()
    expect(await look(real), 'under a pointer').toMatchObject({
      sign: highlight,
      frame: `solid ${highlight} 2px`,
    })
    const drawn = page.locator('.tree-title.demo-pointer')
    expect(await look(drawn), 'the picture of it').toEqual(await look(real))
    // The bar of the current entry shows there too: the browser draws it in the color of the words, a link.
    const bar = await page
      .locator('.tree-entry[aria-current]')
      .evaluate((node) => getComputedStyle(node, '::after').borderInlineStartColor)
    expect(bar, 'the bar').toBe(link)
  }
})

test('in a window narrower than 20 rem the levels move closer together, and entries begin below the angles', async ({
  page,
}) => {
  await setTextSize(page, 32)
  await page.setViewportSize({ width: 390, height: 900 })
  await openWithStyles(page, `<main style="padding: 24px">${OPEN}</main>`)
  const tree = await box(page.locator('.tree'))
  const outer = title(page, 'Bildmarke')
  const inner = title(page, 'Einfarbige Fassungen')
  const second = page.locator('.tree-list > li > .tree-entry').first()
  const third = page.locator('.tree-list .tree-list .tree-entry').first()
  expect((await box(outer)).x).toBeCloseTo(tree.x, 0)
  // An entry begins where the angles of the titles beside it stand.
  expect(await wordsAt(second)).toBeCloseTo((await box(inner)).x, 0)
  // A step is about half as wide as usual: the text stays readable on the third level.
  const step = (await box(inner)).x - tree.x
  expect(step).toBeLessThan(40)
  expect((await wordsAt(third)) - tree.x).toBeCloseTo(2 * step, 0)
  expect(tree.width - 2 * step).toBeGreaterThan(260)
})

test('the pictures of the page say what they show', async ({ page }) => {
  await page.goto(ROUTE)
  const read = await page.locator('main figure:has(.tree)').evaluateAll((figures) =>
    figures.map((figure) => {
      const titles = [...figure.querySelectorAll('.tree-title')].filter((node) =>
        node.checkVisibility(),
      )
      const levels = (node: Element | null): number =>
        node ? 1 + levels(node.parentElement!.closest('ul')) : 0
      return {
        caption: figure.querySelector('figcaption')!.textContent!,
        open: titles.filter((node) => node.parentElement!.hasAttribute('open')).length,
        closed: titles.filter((node) => !node.parentElement!.hasAttribute('open')).length,
        levels: Math.max(
          ...[...figure.querySelectorAll('.tree-entry')].map((node) => levels(node.closest('ul'))),
        ),
        current: figure.querySelector('.tree-entry[aria-current]')?.textContent,
        withTriangles: figure.querySelectorAll('.tree-with-triangles').length,
        /** What each Tree of the picture shows: its titles, open or not, and its entries. */
        trees: [...figure.querySelectorAll('.tree')].map((tree) =>
          [...tree.querySelectorAll('.tree-title, .tree-entry')]
            .filter((node) => node.checkVisibility())
            .map((node) => [node.textContent, node.parentElement!.hasAttribute('open')]),
        ),
        around: [...figure.querySelectorAll('.tree-title[aria-current]')].map(
          (node) => node.textContent,
        ),
      }
    }),
  )
  expect(read).toHaveLength(5)
  const [first, anatomy, current, triangles, states] = read
  expect(first).toMatchObject({ levels: 3, open: 1 })
  expect(first.caption).toContain('auf drei Ebenen')
  expect(anatomy).toMatchObject({ levels: 3, open: 2, closed: 2 })
  expect(anatomy.caption).toContain('Zwei Zweige sind offen, zwei sind geschlossen.')
  expect(current.current).toMatch(/^Bildmarke für helle Flächen/)
  expect(current.caption).toContain('Der aktuelle Eintrag ist „Bildmarke für helle Flächen“.')
  expect(current.around, 'titles around it').toEqual(['Bildmarke'])
  expect(triangles).toMatchObject({ open: 2, closed: 2, withTriangles: 1 })
  expect(triangles.caption).toContain('Zweimal derselbe Tree.')
  expect(triangles.trees).toHaveLength(2)
  expect(triangles.trees[0], 'the same Tree').toEqual(triangles.trees[1])
  // Nowhere else, or the variant that we advise against would seem usual.
  for (const { withTriangles } of [first, anatomy, current, states]) expect(withTriangles).toBe(0)
  expect(states).toMatchObject({ open: 0, closed: 3 })
  expect(states.caption).toContain('Dreimal derselbe Titel')
})
