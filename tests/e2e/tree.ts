/**
 * What has to work in every engine where a page shows a Tree (docs/komponenten/tree.md, D-100), without any script.
 * A click, the Enter key and the space bar on a title open its branch below it and close it again; several
 * branches stay open at once, and the Tab key passes what lies in a closed one. A link into a closed branch opens
 * it together with those around it, and its title shows. An angle stands before the words, beside their first line,
 * and in the variant a solid triangle: it points at them while the branch is closed and down while it is open, also
 * from right to left. A line runs
 * from there down to the words of the last entry, behind the focus ring, and clear of the next title. The bar of
 * the current entry lies on the line of its branch, or before the title of the outermost closed one. Paper shows
 * every entry and no sign. Chromium runs these checks in tree.e2e.spec.ts, the engines of Firefox and Safari in
 * engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { computed, shownAt } from './contrast'
import { tabKey } from './manual-navigation'
import { paintedSign, wordBox } from './painted-sign'
import { examples, openWithStyles } from './samples'

/** The first example of the page: three levels, the first branch open. */
export const [TREE] = examples('komponenten/tree')

/** The same tree with every branch closed. */
const CLOSED = TREE.replaceAll(
  '<details class="tree-branch" open>',
  '<details class="tree-branch">',
)

/** The same tree with every branch open. */
export const OPEN = TREE.replaceAll(
  '<details class="tree-branch">',
  '<details class="tree-branch" open>',
)

/** The title of a branch by its words. */
export const title = (page: Page, words: string): Locator =>
  page.locator('.tree-title').filter({ hasText: new RegExp(`^${words}$`) })

/** The titles of all open branches, in the order of the page. */
const open = (page: Page): Promise<string[]> =>
  page.locator('.tree-branch[open] > .tree-title').allTextContents()

/**
 * Checks opening and closing with the pointer and the keyboard.
 *
 * @param page - A page.
 */
export async function checkBranches(page: Page): Promise<void> {
  await openWithStyles(page, `<main style="padding: 24px">${TREE}<p id="below">Danach</p></main>`)
  expect(await open(page), 'at first').toEqual(['Bildmarke'])
  const below = async () => (await page.locator('#below').boundingBox())!.y
  const before = await below()
  await title(page, 'Profilbilder').click()
  expect(await open(page), 'a click, and nothing else closes').toEqual([
    'Bildmarke',
    'Profilbilder',
  ])
  const list = page.locator('.tree-branch[open] > .tree-list').last()
  const { height } = (await list.boundingBox())!
  expect(height).toBeGreaterThan(80)
  expect((await below()) - before, 'the page moves down, and nothing is covered').toBeCloseTo(
    height,
    0,
  )
  await title(page, 'Einfarbige Fassungen').click()
  expect(await open(page), 'a branch inside a branch').toEqual([
    'Bildmarke',
    'Einfarbige Fassungen',
    'Profilbilder',
  ])
  // The angle is a part of the target of its title.
  const box = (await title(page, 'Profilbilder').boundingBox())!
  await page.mouse.click(box.x + 8, box.y + box.height / 2)
  expect(await open(page), 'a click on the angle').toEqual(['Bildmarke', 'Einfarbige Fassungen'])

  const name = title(page, 'Logo mit Namen')
  await name.focus()
  for (const key of ['Enter', 'Space']) {
    await page.keyboard.press(key)
    expect(await open(page), `${key} opens`).toContain('Logo mit Namen')
    await expect(name, `the focus after ${key}`).toBeFocused()
    await page.keyboard.press(key)
    expect(await open(page), `${key} closes`).not.toContain('Logo mit Namen')
  }

  // What lies in a closed branch gets no focus.
  await title(page, 'Einfarbige Fassungen').click()
  await title(page, 'Bildmarke').focus()
  const stops: string[] = []
  for (let step = 0; step < 5; step++) {
    await page.keyboard.press(tabKey(page))
    stops.push(await page.evaluate(() => document.activeElement!.textContent.split('(')[0].trim()))
  }
  expect(stops, 'stops of the Tab key').toEqual([
    'Bildmarke für helle Flächen',
    'Bildmarke für dunkle Flächen',
    'Einfarbige Fassungen',
    'Logo mit Namen',
    'Profilbilder',
  ])
}

/**
 * Checks a link to the list of a branch on the second level while everything is closed: the browser opens both
 * branches, and the title and the first entry are in view, also when the address is opened anew.
 *
 * @param page - A page.
 */
export async function checkLinkIntoBranch(page: Page): Promise<void> {
  await page.setViewportSize({ width: 600, height: 500 })
  const tree = CLOSED.replace(
    'Einfarbige Fassungen</summary><ul class="tree-list"',
    'Einfarbige Fassungen</summary><ul class="tree-list" id="fassungen"',
  )
  expect(tree).toContain('id="fassungen"')
  await openWithStyles(
    page,
    `<main style="padding: 24px"><p><a href="#fassungen">Zu den Fassungen</a></p><p style="block-size: 900px"></p>${tree}<p style="block-size: 900px"></p></main>`,
  )
  expect(await open(page), 'at first').toEqual([])
  const check = async (how: string) => {
    await expect.poll(() => open(page), how).toEqual(['Bildmarke', 'Einfarbige Fassungen'])
    await expect(title(page, 'Einfarbige Fassungen'), how).toBeInViewport({ ratio: 0.95 })
    await expect(page.locator('#fassungen a').first(), how).toBeInViewport({ ratio: 0.95 })
  }
  await page.getByRole('link', { name: 'Zu den Fassungen' }).click()
  await check('after a click')
  // Opened anew: a reload may restore the old place instead.
  const address = page.url()
  await page.goto('about:blank')
  await page.goto(address)
  await check('from another page')
}

/**
 * What a sign shows: where it points, by the corners in which something is painted, each a fifth of its height from
 * an edge, and whether it is an angle or a solid triangle, by what lies in the middle between the two corners.
 */
async function direction(
  page: Page,
  sign: { left: number; right: number; top: number; bottom: number },
) {
  const { left, right, top, bottom } = sign
  const fifth = (bottom - top) / 5
  const corners = [
    { x: left + 1.5, y: top + fifth },
    { x: right - 1.5, y: top + fifth },
    { x: left + 1.5, y: bottom - fifth },
    { x: right - 1.5, y: bottom - fifth },
    // The middle of the side that lies opposite the tip: at the left, at the right and at the top.
    { x: left + 1.5, y: (top + bottom) / 2 },
    { x: right - 1.5, y: (top + bottom) / 2 },
    { x: (left + right) / 2, y: top + 1.5 },
    // Beside it, where nothing is painted.
    { x: left - 2, y: top },
  ]
  const colors = await shownAt(page, corners)
  const filled = colors.map((color) => color !== colors[7])
  const names: Record<string, [string, number]> = {
    'true,false,true,false': ['right', 4],
    'false,true,false,true': ['left', 5],
    'true,true,false,false': ['down', 6],
  }
  const known = names[filled.slice(0, 4).join()]
  return known ? `${filled[known[1]] ? 'triangle' : 'angle'} ${known[0]}` : filled.join()
}

/**
 * Checks the signs as they are painted: in a box of 1.25 times the size of the words and 6 px before them, in the
 * middle of their first line, pointing at the words while the branch is closed and down while it is open. They are
 * angles, or solid triangles where the author of a page has chosen these.
 *
 * @param page - A page, best with four pixels for one of CSS: with one, a tip that ends between two pixels looks up
 *   to 1 px longer than it is.
 */
export async function checkTreeSigns(page: Page): Promise<void> {
  const long = CLOSED.replaceAll(
    'Profilbilder',
    'Bilder für unser Profil in sozialen Netzwerken, auf Karten und in einer Mail',
  )
  for (const [dir, width, kind] of [
    ['ltr', 900, 'angle'],
    ['ltr', 360, 'angle'],
    ['ltr', 360, 'triangle'],
    ['rtl', 900, 'angle'],
    ['rtl', 360, 'angle'],
    ['rtl', 900, 'triangle'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    const tree =
      kind === 'angle' ? long : long.replace('class="tree"', 'class="tree tree-with-triangles"')
    await openWithStyles(page, `<main dir="${dir}" style="padding: 24px">${tree}</main>`)
    // The line of a branch begins inside the box of its title: `checkLines` looks at it.
    await page.addStyleTag({ content: '.tree-list::before { display: none !important }' })
    const titles = page.locator('.tree > li > .tree-branch > .tree-title')
    for (const summary of await titles.all())
      for (const isOpen of [false, true]) {
        const where = `${await summary.textContent()}, ${isOpen ? 'open' : 'closed'}, ${kind}, ${dir}, ${width} px`
        if (isOpen) await summary.click()
        await page.mouse.move(0, 0)
        await summary.evaluate((node: HTMLElement) => node.blur())
        const box = (await summary.boundingBox())!
        const size = await summary.evaluate((node) => parseFloat(getComputedStyle(node).fontSize))
        const sign = (await paintedSign(summary))!
        expect(sign, where).toBeDefined()
        // The letters run from left to right, also in a line that runs to the left.
        const [word, start] =
          dir === 'ltr'
            ? [await wordBox(summary, 'first'), sign.left - box.x]
            : [await firstLine(summary), box.x + box.width - sign.right]
        const room = dir === 'ltr' ? word.left - sign.right : sign.left - word.right
        // The drawing itself begins about a fifth of its box further in, and pixels round it outward.
        expect(start, `${where}: from the edge`).toBeGreaterThan(0.2 * size)
        expect(room, `${where}: from the words`).toBeGreaterThan(6)
        expect(start + room + (sign.right - sign.left), `${where}: box and gap`).toBeCloseTo(
          1.25 * size + 6,
          -0.5,
        )
        const middle = (sign.top + sign.bottom - word.top - word.bottom) / 2
        expect(Math.abs(middle), `${where}: beside the first line`).toBeLessThan(2)
        const points = await direction(page, sign)
        const way = isOpen ? 'down' : dir === 'ltr' ? 'right' : 'left'
        expect(points, where).toBe(`${kind} ${way}`)
      }
    if (width === 360) expect((await titles.last().boundingBox())!.height).toBeGreaterThan(80)
  }
}

/**
 * Checks the line of every open branch as it is painted: in one piece from 8 px above the lower edge of its title,
 * where the angle has ended, down to the words of the last entry, below the middle of the angle. Before the
 * next title 8 px stay free. While the title has the focus, the ring around it covers the line.
 *
 * @param page - A page.
 */
export async function checkLines(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 1000 })
  for (const dir of ['ltr', 'rtl'] as const) {
    await openWithStyles(page, `<main dir="${dir}" style="padding: 24px 40px">${OPEN}</main>`)
    const [color] = await computed(page, ['var(--dbf-color-role-border)'])
    const branches = await page.locator('.tree-branch').evaluateAll((nodes) =>
      nodes.map((node) => {
        const summary = node.querySelector('.tree-title')!
        const box = summary.getBoundingClientRect()
        const list = node.querySelector('.tree-list')!
        const { left, right, bottom } = list.getBoundingClientRect()
        const entry = [...list.querySelectorAll('.tree-entry')].at(-1)!
        const range = document.createRange()
        range.selectNodeContents(entry)
        const next = node.parentElement!.nextElementSibling?.querySelector('.tree-title')
        return {
          name: summary.textContent!,
          top: box.top,
          bottom: box.bottom,
          // In the middle of the hairline that lies before the list.
          x: getComputedStyle(node).direction === 'ltr' ? left - 0.5 : right + 0.5,
          sign: parseFloat(getComputedStyle(summary, '::before').inlineSize),
          start: getComputedStyle(node).direction === 'ltr' ? box.left : box.right,
          words: range.getBoundingClientRect().bottom,
          free: next && next.getBoundingClientRect().top - bottom,
        }
      }),
    )
    expect(branches).toHaveLength(4)
    for (const { name, top, bottom, x, sign, start, words, free } of branches) {
      const where = `${name}, ${dir}`
      expect(Math.abs(Math.abs(x - start) - sign / 2), `${where}: its place`).toBeLessThan(0.6)
      const rows = Array.from({ length: Math.ceil(words - top) + 12 }, (_, row) => top + row + 0.5)
      // Browsers round the place of a hairline to whole pixels, so one of three columns holds it.
      const columns = [x - 1, x, x + 1]
      const seen = await shownAt(
        page,
        columns.flatMap((column) => rows.map((y) => ({ x: column, y }))),
      )
      const painted = columns.map((_, index) =>
        rows.filter((_, row) => seen[index * rows.length + row] === color),
      )
      const line = painted.reduce((most, one) => (one.length > most.length ? one : most))
      expect(Math.abs(line[0] - (bottom - 8)), `${where}: its start`).toBeLessThanOrEqual(1)
      // The box of the words is a little higher than their line.
      expect(Math.abs(line.at(-1)! - words), `${where}: its end`).toBeLessThanOrEqual(4)
      expect(line.length, `${where}: in one piece`).toBe(Math.round(line.at(-1)! - line[0]) + 1)
      if (free !== undefined) expect(free, `${where}: before the next title`).toBeCloseTo(8, 0)

      await title(page, name).focus()
      const below = [1.5, 4.5].map((distance) => bottom + distance)
      const beside = dir === 'ltr' ? x + 20 : x - 20
      const ring = await shownAt(
        page,
        [beside, ...columns].flatMap((column) => below.map((y) => ({ x: column, y }))),
      )
      expect(ring[0], `${where}: two lines`).not.toBe(ring[1])
      for (let index = 2; index < ring.length; index++)
        expect(ring[index], `${where}: the ring over the line`).toBe(ring[index % 2])
    }
  }
}

/** The box around the words of the first line of an element. */
const firstLine = (element: Locator) =>
  element.evaluate((node) => {
    const range = document.createRange()
    range.selectNodeContents(node)
    const boxes = [...range.getClientRects()].filter(({ width }) => width > 0)
    const line = boxes.filter(({ top }) => Math.abs(top - boxes[0].top) < 5)
    return {
      left: Math.min(...line.map(({ left }) => left)),
      right: Math.max(...line.map(({ right }) => right)),
      top: boxes[0].top,
      bottom: boxes[0].bottom,
    }
  })

/**
 * Reads what is painted in a row of pixels: from where to where it differs from the page.
 *
 * @param page - The page.
 * @param from - The first point.
 * @param length - How many px to look at, to the right.
 * @returns The distance of each painted px from the first point, and the colors.
 */
async function rowOfPixels(page: Page, from: { x: number; y: number }, length: number) {
  const places = Array.from({ length }, (_, index) => ({ x: from.x + index + 0.5, y: from.y }))
  const [background] = await computed(page, ['var(--dbf-color-role-background)'])
  const colors = await shownAt(page, places)
  const inked = colors.flatMap((color, index) => (color === background ? [] : [index]))
  return { inked, colors: inked.map((index) => colors[index]) }
}

/**
 * Checks the current entry on the third level: a bar of 4 px on the line of its branch and semibold words without
 * an underline. While a branch around it is closed, the title of the outermost closed one carries both signs.
 *
 * @param page - A page.
 */
export async function checkCurrentEntry(page: Page): Promise<void> {
  const current = 'aria-current="true"'
  const tree = OPEN.replace('>Bildmarke</summary>', ` ${current}>Bildmarke</summary>`)
    .replace('>Einfarbige Fassungen</summary>', ` ${current}>Einfarbige Fassungen</summary>`)
    .replace('href="/brand/logo/logo_blue.svg"', `href="/brand/logo/logo_blue.svg" ${current}`)
  await page.setViewportSize({ width: 900, height: 900 })
  await openWithStyles(page, `<main style="padding: 24px 40px">${tree}</main>`)
  await expect(page.locator('[aria-current]')).toHaveCount(3)
  const [ornament] = await computed(page, ['var(--dbf-color-role-ornament)'])
  /** What an element shows: how wide its bar is, how far it lies from a line, and how its words look. */
  const read = async (element: Locator, line: number) => {
    const { y, height } = (await element.boundingBox())!
    const from = { x: Math.round(line) - 12, y: y + 3 }
    const { inked, colors } = await rowOfPixels(page, from, 20)
    const look = await element.evaluate((node) => {
      const { fontWeight, textDecorationLine } = getComputedStyle(node)
      return `${fontWeight} ${textDecorationLine}`
    })
    const bar = colors.filter((color) => color === ornament).length
    const middle = inked.length ? from.x + (inked[0] + inked.at(-1)! + 1) / 2 : NaN
    // As high as the target: it still shows close to the lower edge.
    const { colors: end } = await rowOfPixels(page, { ...from, y: y + height - 3 }, 20)
    return { bar, isWhole: end.filter((color) => color === ornament).length === bar, middle, look }
  }
  // The hairline lies right before the list.
  const lineOf = (list: Locator) => list.evaluate((node) => node.getBoundingClientRect().left - 0.5)
  const entry = page.locator('.tree-entry[aria-current]')
  const inner = title(page, 'Einfarbige Fassungen')
  const outer = title(page, 'Bildmarke')
  const innerLine = await lineOf(page.locator('.tree-list .tree-list').first())
  const outerLine = await lineOf(page.locator('.tree-list').first())
  const tree0 = (await page.locator('.tree').boundingBox())!.x

  const here = await read(entry, innerLine)
  expect(here).toMatchObject({ bar: 4, isWhole: true, look: '600 none' })
  expect(Math.abs(here.middle - innerLine), 'the bar on the line').toBeLessThanOrEqual(1)
  expect((await read(inner, outerLine)).bar, 'an open title').toBe(0)

  await inner.click()
  await page.mouse.move(0, 0)
  await inner.evaluate((node: HTMLElement) => node.blur())
  const closed = await read(inner, outerLine)
  expect(closed, 'the closed title of its branch').toMatchObject({ bar: 4, isWhole: true })
  expect(
    Math.abs(closed.middle - outerLine),
    'on the line of the branch around it',
  ).toBeLessThanOrEqual(1)
  expect((await read(outer, tree0 - 6)).bar, 'the open title above').toBe(0)

  await outer.click()
  await page.mouse.move(0, 0)
  await outer.evaluate((node: HTMLElement) => node.blur())
  const outermost = await read(outer, tree0 - 6)
  expect(outermost, 'the closed title of the first level').toMatchObject({ bar: 4, isWhole: true })
  expect(outermost.middle, 'in the margin').toBeLessThan(tree0 - 4)
  await outer.click()
  await inner.click()
  await page.mouse.move(0, 0)
  expect((await read(entry, innerLine)).bar, 'open again').toBe(4)
}

/**
 * Checks paper: every entry shows below its title, also in a closed branch, and no title has an angle or the bar
 * of an entry in it.
 *
 * @param page - A page.
 */
export async function checkTreeOnPaper(page: Page): Promise<void> {
  const tree = CLOSED.replace(
    '>Bildmarke</summary>',
    ' aria-current="true">Bildmarke</summary>',
  ).replace(
    'href="/brand/logo/logo_light.svg"',
    'href="/brand/logo/logo_light.svg" aria-current="true"',
  )
  await openWithStyles(page, `<main style="padding: 24px">${tree}<p id="below">Danach</p></main>`)
  await expect(page.locator('.tree-entry').first(), 'on a screen').toBeHidden()
  await page.emulateMedia({ media: 'print' })
  const read = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('.tree-title, .tree-entry, #below')].map(
      (element) => {
        const { top, bottom, height } = element.getBoundingClientRect()
        return { words: element.textContent, top, bottom, height, shown: element.checkVisibility() }
      },
    )
    const signs = [...document.querySelectorAll('.tree-title')].flatMap((element) =>
      ['::before', '::after'].map((name) => {
        const { display, content } = getComputedStyle(element, name)
        return display === 'none' || content === 'none'
      }),
    )
    const bar = getComputedStyle(document.querySelector('.tree-entry[aria-current]')!, '::after')
    return { rows, signs, bar: `${bar.display} ${bar.borderInlineStartWidth}` }
  })
  await page.emulateMedia({ media: null })
  expect(read.rows).toHaveLength(4 + 9 + 1)
  for (const [index, { words, top, height, shown }] of read.rows.entries()) {
    expect(shown, words).toBe(true)
    expect(height, words).toBeGreaterThan(20)
    if (index)
      expect(top, `${words} below the one before`).toBeGreaterThanOrEqual(
        read.rows[index - 1].bottom - 0.5,
      )
  }
  expect(new Set(read.signs), 'signs of a title').toEqual(new Set([true]))
  expect(read.bar, 'the bar of the current entry').toBe('block 4px')
}
