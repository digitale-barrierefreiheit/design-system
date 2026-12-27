/**
 * The two navigations of the manual: the chapter navigation and the in-page navigation („Auf dieser
 * Seite“).
 *
 * Every link of the in-page navigation leads to a heading of the page, and the section being read is
 * marked. Both work without JavaScript. On narrow screens both are closed and open with the keyboard,
 * under titles of one width. A move to another page closes them again and leads the focus to the title of
 * the page, and „Zurück“ leads to the link and the place that people had left, or to a text in the window
 * where that link is not known any more: every page holds one wherever people have left it. One that holds the
 * focus stays open when the window gets narrow, and people who turn a tablet keep their place in the text, also in
 * the sections and bands of the start page.
 *
 * Beside the content, CSS alone keeps them open. The chapter navigation shows the link of the current
 * page, also after a move to another page. Both show a line at their top or bottom edge only while entries
 * follow there, without a trace of it elsewhere on screens of any scaling, and the edges lie between two
 * entries, also where the fonts arrive late and when the window changes its height.
 *
 * The skip link jumps past both. A link to a section from another website shows its heading at the top of
 * the window, also where the fonts or the scripts arrive after the text, and in browsers that keep no
 * place themselves.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { checkCutOffEntries, checkDoubleClick, checkEdgeLines, checkLastEntry, checkMenuBeforeScripts, checkPlaceAfterReload, checkPlaceInSections, checkPlaceWhenTurned, checkReturn, checkReturnToExample, checkReturnWithoutLink, checkSectionAtStart, checkTitlesAboveText, checkTitlesWithoutScript, checkTwoQuickReturns, checkWholeEntries, checkWidthChange } from './manual-navigation'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'
import { TEXTS } from '../../docs/.vitepress/theme/page-return'

/** Pages with their own layout and without navigations. */
const DOCUMENTATION = ROUTES.filter((route) => route !== '/')

/** The chapter navigation beside the content: the box that scrolls on its own. */
const CHAPTERS = '.chapter-navigation > .navigation-menu'

/** The in-page navigation beside the content, which scrolls on its own in a low window. */
const OUTLINE = '.page-outline > .navigation-menu'

for (const route of DOCUMENTATION) {
  test(`${route}: every link of the in-page navigation leads to a heading`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(route)

    const sections = await page.locator('main h2[id]').count()
    const outline = page.getByRole('navigation', { name: 'Auf dieser Seite', exact: true })
    if (sections < 3) {
      await expect(outline).toHaveCount(0)
      return
    }

    const targets = await outline.locator('a').evaluateAll((links) =>
      links.map((link) => {
        const id = decodeURIComponent(link.getAttribute('href')?.slice(1) ?? '')
        const heading = document.getElementById(id)
        return { id, heading: heading?.tagName ?? 'none', inMain: !!heading?.closest('main') }
      }),
    )
    expect(targets.length).toBeGreaterThanOrEqual(3)
    for (const target of targets) {
      expect(['H2', 'H3'], `target of #${target.id}`).toContain(target.heading)
      expect(target.inMain, `#${target.id} in main`).toBe(true)
    }
  })
}

test('the section being read is marked in the in-page navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/digital/bausteine')
  const outline = page.getByRole('navigation', { name: 'Auf dieser Seite', exact: true })

  await page.evaluate(() => document.getElementById('zitat-quotation')?.scrollIntoView())
  await expect(outline.locator('a[aria-current="location"]')).toHaveAttribute('href', '#zitat-quotation')
  await expect(outline.locator('a[aria-current="location"]')).toBeInViewport()
  await expect(outline.locator('a[aria-current="location"]')).toHaveCount(1)
})

for (const [width, height] of [
  [1440, 900],
  [1280, 800],
  [1024, 640],
] as const) {
  test(`at ${width} × ${height} px, the chapter navigation shows the link of the current page`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    const current = page.getByRole('navigation', { name: 'Kapitel', exact: true }).locator('a[aria-current="page"]')
    const links = page.getByRole('navigation', { name: 'Kapitel', exact: true }).getByRole('link')
    // Every page that the chapter navigation lists, but the start page, which has a layout of its
    // own without the navigation. Pages outside the chapters, such as „Lizenzen“, which the
    // footer links, have no current link there.
    await page.goto(DOCUMENTATION[0])
    const chapters = (
      await links.evaluateAll((all) => all.map((link) => new URL((link as HTMLAnchorElement).href).pathname))
    ).filter((route) => DOCUMENTATION.includes(route.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1')))
    expect(chapters.length).toBeGreaterThan(1)
    for (const route of chapters) {
      await page.goto(route)
      await expect(current, route).toBeInViewport({ ratio: 1 })
    }
    // After a move to another page in the browser, without loading the manual again.
    await page.goto(DOCUMENTATION[0])
    await links.last().click()
    await expect(current).toHaveAttribute('href', (await links.last().getAttribute('href'))!)
    await expect(current).toBeInViewport({ ratio: 1 })
  })
}

/**
 * Measures how much of the top and the bottom edge of an element a line 2 px high covers, from a
 * screenshot that the browser decodes. The edge may lie between two pixels, where browsers round it to
 * either side: the four rows around it are measured, and the second best of them counts.
 *
 * @param page - The page.
 * @param selector - The element.
 * @param color - The color of the line, as CSS writes it.
 * @returns The share of the line at each edge that has the color, from 0 to 1.
 */
async function edgeShares(page: Page, selector: string, color: string) {
  const box = (await page.locator(selector).boundingBox())!
  // The middle of the box: the line spans its whole width, entries do not.
  const strip = (y: number) => ({ x: Math.round(box.x + 32), y, width: Math.round(box.width - 48), height: 4 })
  const share = async (clip: { x: number; y: number; width: number; height: number }) => {
    const png = (await page.screenshot({ clip })).toString('base64')
    return page.evaluate(
      async ({ data, color }) => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob())
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
        const context = canvas.getContext('2d')!
        context.drawImage(bitmap, 0, 0)
        const pixels = context.getImageData(0, 0, bitmap.width, bitmap.height).data
        const probe = document.createElement('div')
        probe.style.color = color
        document.body.append(probe)
        const [r, g, b] = getComputedStyle(probe).color.match(/\d+/g)!.map(Number)
        probe.remove()
        const rows = new Array<number>(bitmap.height).fill(0)
        for (let index = 0; index < pixels.length; index += 4) {
          const distance = Math.abs(pixels[index] - r) + Math.abs(pixels[index + 1] - g) + Math.abs(pixels[index + 2] - b)
          if (distance <= 12) rows[Math.floor(index / 4 / bitmap.width)] += 1 / bitmap.width
        }
        return rows.sort((a, b) => b - a)[1]
      },
      { data: png, color },
    )
  }
  return { top: await share(strip(Math.floor(box.y) - 1)), bottom: await share(strip(Math.floor(box.y + box.height) - 3)) }
}

test('the chapter navigation shows a line at an edge only while entries follow there', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/komponenten/notice')
  // Scrolled so far that the navigation sticks: all of it is in the window.
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }))
  await settled(page)
  const scrollTo = (position: 'start' | 'end') =>
    page.locator(CHAPTERS).evaluate((box, position) => {
      box.scrollTop = position === 'start' ? 0 : box.scrollHeight
    }, position)
  expect(await page.locator(CHAPTERS).evaluate((box) => box.scrollHeight > box.clientHeight + 40)).toBe(true)

  // Contrast themes drop the gradients that draw both lines, unless the box asks for its own colors.
  for (const [theme, line] of [
    ['none', 'var(--dbf-color-role-border-control)'],
    ['active', 'CanvasText'],
  ] as const) {
    await page.emulateMedia({ forcedColors: theme })
    const label = (words: string): string => `${words}, forced colors: ${theme}`
    // Chromium also lays a plate in the color of the page behind words there.
    const least = theme === 'none' ? 0.6 : 0.4
    // Where people have scrolled to, an edge may cut an entry, whose words then cover a part of the line.
    await scrollTo('start')
    const start = await edgeShares(page, CHAPTERS, line)
    expect(start.top, label('line at the top before any entry is hidden')).toBeLessThan(0.2)
    expect(start.bottom, label('line at the bottom while entries follow')).toBeGreaterThan(least)

    // At the end only the room after the last entry follows, for the top of the page.
    await scrollTo('end')
    const end = await edgeShares(page, CHAPTERS, line)
    expect(end.top, label('line at the top while entries lie above')).toBeGreaterThan(least)
    expect(end.bottom, label('line at the bottom after the last entry')).toBeLessThan(0.2)
  }
})

test('„Auf dieser Seite“ shows a line at an edge only while entries follow there', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 500 })
  await page.goto('/komponenten/navigation')
  // Scrolled so far that the navigation sticks: all of it is in the window.
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }))
  await settled(page)
  const line = 'var(--dbf-color-role-border-control)'
  const start = await edgeShares(page, OUTLINE, line)
  expect(start.top, 'line at the top before any entry is hidden').toBeLessThan(0.2)
  expect(start.bottom, 'line at the bottom while entries follow').toBeGreaterThan(0.8)
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await expect(page.locator(`${OUTLINE} li:last-child > [aria-current]`), 'the last section is marked').toBeVisible()
  // Back up by the footer, which pushes the navigation out of the window.
  await page.evaluate(() =>
    window.scrollBy({ top: -1.2 * document.querySelector('footer')!.offsetHeight, behavior: 'instant' }),
  )
  await settled(page)
  const end = await edgeShares(page, OUTLINE, line)
  expect(end.top, 'line at the top while entries lie above').toBeGreaterThan(0.6)
  expect(end.bottom, 'line at the bottom after the last entry').toBeLessThan(0.2)
})

test('at 100 to 200 % scaling, neither navigation shows a trace of its lines where no entries follow', async ({
  browser,
  baseURL,
}) => {
  test.slow() // 32 screenshots, which take longer on a busy computer
  await checkEdgeLines(browser, baseURL)
})

/**
 * Finds the entries of a navigation whose words its top or its bottom edge cuts, while the list goes on
 * there.
 *
 * @param page - A page that shows the navigation beside its content.
 * @param selector - The box of the navigation that scrolls on its own.
 * @returns The words of each such entry with the edge, and how many of its edges have more behind them.
 */
function readEdges(page: Page, selector: string): Promise<{ cut: string[]; goingOn: number }> {
  return page.locator(selector).evaluate((box) => {
    const { top, bottom } = box.getBoundingClientRect()
    const edges = [
      { name: 'top', y: top, goesOn: box.scrollTop > 0 },
      { name: 'bottom', y: bottom, goesOn: box.scrollTop + box.clientHeight < box.scrollHeight - 1 },
    ]
    const cut = [...box.querySelectorAll('.navigation-title, .navigation-list a')].flatMap((entry) => {
      const range = document.createRange()
      range.selectNodeContents(entry)
      const words = range.getBoundingClientRect()
      return edges
        .filter(({ y, goesOn }) => goesOn && words.top < y && words.bottom > y)
        .map(({ name }) => `„${entry.textContent!.trim()}“ at the ${name}`)
    })
    return { cut, goingOn: edges.filter(({ goesOn }) => goesOn).length }
  })
}

/** Finds the entries of the chapter navigation that one of its edges cuts. */
const cutEntries = async (page: Page): Promise<string[]> => (await readEdges(page, CHAPTERS)).cut

/** Waits until the fonts are there and the navigation has fitted itself to them. */
async function settled(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame)
  })
}

for (const [width, height] of [
  [1440, 900],
  [1366, 650],
  [1280, 720],
] as const) {
  test(`at ${width} × ${height} px, both edges of both navigations lie between two entries`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    let edges = 0
    let outlineEdges = 0
    for (const route of DOCUMENTATION) {
      await page.goto(route)
      await settled(page)
      expect(await cutEntries(page), route).toEqual([])
      const hasOutline = (await page.locator(OUTLINE).count()) > 0
      if (hasOutline) expect((await readEdges(page, OUTLINE)).cut, `${route}, „Auf dieser Seite“`).toEqual([])
      // While people read, the navigation sticks, and both of its edges are in the window.
      await page.evaluate(() => window.scrollTo({ top: 800, behavior: 'instant' }))
      const chapters = await readEdges(page, CHAPTERS)
      expect(chapters.cut, `${route}, scrolled`).toEqual([])
      edges += chapters.goingOn
      if (!hasOutline) continue
      // Near the end of the page the marked section is one of the last, and the list has moved there.
      await page.evaluate(() =>
        window.scrollTo({ top: document.body.scrollHeight - 1.5 * window.innerHeight, behavior: 'instant' }),
      )
      await settled(page)
      const outline = await readEdges(page, OUTLINE)
      expect(outline.cut, `${route}, „Auf dieser Seite“ near the end of the page`).toEqual([])
      outlineEdges += outline.goingOn
    }
    expect(edges, 'edges where the list goes on').toBeGreaterThan(DOCUMENTATION.length / 2)
    if (height < 800) expect(outlineEdges, 'edges where „Auf dieser Seite“ goes on').toBeGreaterThan(0)
  })
}

test('on phones the titles of both navigations are equally wide', async ({ page }) => {
  for (const width of [320, 390, 600]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/komponenten/button')
    const titles = await page
      .locator('.manual-body > nav .navigation-menu-title')
      .evaluateAll((all) => all.map((title) => title.getBoundingClientRect().width))
    expect(titles, `${width} px`).toHaveLength(2)
    expect(titles[0], `${width} px`).toBe(titles[1])
  }
})

/** Lets the fonts arrive late, so that the page is first laid out in a font of the device. */
async function delayFonts(page: Page, milliseconds: number): Promise<void> {
  await page.route(/\.woff2$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, milliseconds))
    await route.continue()
  })
}

test('the chapter navigation fits itself to fonts that arrive late and to a window of another height', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await delayFonts(page, 400)
  await page.goto('/marke/logo')
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  await settled(page)
  expect(await cutEntries(page), 'after the fonts').toEqual([])
  for (const height of [860, 700, 1000]) {
    await page.setViewportSize({ width: 1440, height })
    await settled(page)
    await page.evaluate(() => window.scrollTo({ top: 800, behavior: 'instant' }))
    expect(await cutEntries(page), `${height} px high`).toEqual([])
    // It uses the window: less than one entry with its title stays free below it.
    const free = await page
      .locator(CHAPTERS)
      .evaluate((box) => window.innerHeight - box.getBoundingClientRect().bottom)
    expect(free, `${height} px high: room below the navigation`).toBeLessThan(120)
  }
})

test('the chapter navigation starts where people see the whole chapter of the current page, whenever the fonts arrive', async ({
  browser,
}) => {
  const starts = new Set<string>()
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
  ]) {
    for (const route of ['/marke/farben', '/digital/latex', '/komponenten/card', '/komponenten/toggle-button', '/komponenten/tree']) {
      const places = []
      for (const late of [0, 300]) {
        const page = await browser.newPage({ viewport: { width, height } })
        if (late) await delayFonts(page, late)
        await page.goto(route)
        await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
        await settled(page)
        places.push(
          await page.locator(CHAPTERS).evaluate((box) => {
            const { top, bottom } = box.getBoundingClientRect()
            const link = box.querySelector('[aria-current="page"]')!
            const chapter = link.closest('.navigation-list')!
            const title = chapter.previousElementSibling!
            const seen = (one: Element): boolean => {
              const place = one.getBoundingClientRect()
              return place.top >= top - 1 && place.bottom <= Math.min(bottom, window.innerHeight) + 1
            }
            const start = title.getBoundingClientRect().top
            // With the room for the focus ring at both edges, 8 px each.
            const fits = (bottom: number): boolean => bottom - start + 16 <= window.innerHeight - top
            const { bottom: linkBottom, height } = link.getBoundingClientRect()
            return {
              start: !box.scrollTop ? 'list' : Math.abs(start - top - 8) < 2 ? 'chapter' : 'entry',
              isWhole: [title, ...chapter.querySelectorAll('a')].every(seen),
              hasRoom: fits(chapter.getBoundingClientRect().bottom),
              // One more line shows that the list goes on.
              linkHasRoom: fits(linkBottom + height),
              isLinkInView: seen(link),
            }
          }),
        )
        await page.close()
      }
      const name = `${route} at ${width} × ${height} px`
      expect(places[1], `${name}: late fonts as early ones`).toEqual(places[0])
      const [{ start, isWhole, hasRoom, linkHasRoom, isLinkInView }] = places
      starts.add(start)
      expect(isLinkInView, `${name}: the link`).toBe(true)
      expect(isWhole, `${name}: the whole chapter, where the window is high enough`).toBe(hasRoom)
      if (!isWhole) expect(start, `${name}: its title first, where the link shows then`).toBe(linkHasRoom ? 'chapter' : 'entry')
    }
  }
  expect([...starts].sort(), 'places at which the list starts').toEqual(['chapter', 'entry', 'list'])
})

test('a double click on a link of the chapter navigation leads to its page, and the list stays under the pointer', ({ page }) =>
  checkDoubleClick(page))

test('fonts that arrive late do not move the chapter navigation while people use it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 700 })
  await delayFonts(page, 1200)
  await page.goto('/marke/logo', { waitUntil: 'commit' })
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  const list = page.locator(CHAPTERS)
  await list.hover()
  await page.mouse.wheel(0, 200)
  await expect.poll(() => list.evaluate((box) => box.scrollTop)).toBeGreaterThan(150)
  expect(await page.evaluate(() => document.fonts.status), 'the fonts are still on their way').toBe('loading')
  await settled(page)
  expect(await list.evaluate((box) => box.scrollTop)).toBeGreaterThan(100)
})

test('without JavaScript, both navigations show their links, on narrow screens after a click', async ({ browser }) => {
  for (const width of [1440, 320]) {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 900 } })
    const page = await context.newPage()
    await page.goto('/komponenten/button')
    for (const [name, entry] of [
      ['Kapitel', 'Farben'],
      ['Auf dieser Seite', 'Varianten'],
    ]) {
      const navigation = page.getByRole('navigation', { name, exact: true })
      const link = navigation.getByRole('link', { name: entry })
      const title = navigation.locator('.navigation-menu-title')
      if (width === 1440) {
        await expect(title).toBeHidden()
      } else {
        await expect(link).toBeHidden()
        await title.click()
      }
      await expect(link).toBeVisible()
    }
    // Without the script that unmarks regions with nothing to scroll, every table region stays a
    // named tab stop, so that each one that scrolls can be reached.
    await expect(page.locator('.table-scroll')).not.toHaveCount(0)
    await expect(page.locator('.table-scroll:not([tabindex="0"][role="region"][aria-label])')).toHaveCount(0)
    await context.close()
  }
})

test('on narrow screens, both navigations are closed and open with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/komponenten/button')
  const outline = page.getByRole('navigation', { name: 'Auf dieser Seite', exact: true })
  const variants = outline.getByRole('link', { name: 'Varianten' })

  await expect(page.getByRole('navigation', { name: 'Kapitel', exact: true }).getByRole('link', { name: 'Farben' })).toBeHidden()
  await expect(variants).toBeHidden()

  await outline.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(variants).toBeVisible()
})

test('beside the content, CSS alone opens both navigations, and the script that says so in the HTML moves nothing', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  let release = (): void => {}
  const released = new Promise<void>((resolve) => (release = resolve))
  await page.route(/\.js$/, async (route) => {
    await released
    await route.continue()
  })
  // One of the first chapters, to which the chapter navigation need not scroll.
  await page.goto('/marke/farben', { waitUntil: 'commit' })
  await expect(page.locator('footer')).toBeAttached()
  await page.evaluate(() => document.fonts.ready)
  const navigations = ['Kapitel', 'Auf dieser Seite'].map((name) => page.getByRole('navigation', { name, exact: true }))
  const places = (): Promise<string[]> =>
    page.locator('.navigation-menu a, main h1, main h2').evaluateAll((elements) =>
      elements.map((element) => {
        const { x, y, width, height } = element.getBoundingClientRect()
        return `${element.textContent}: ${[x, y, width, height].map(Math.round).join(' ')}`
      }),
    )
  for (const navigation of navigations) {
    await expect(navigation.locator('.navigation-menu')).not.toHaveAttribute('open')
    await expect(navigation.locator('.navigation-menu-title')).toBeHidden()
    await expect(navigation.getByRole('link').first()).toBeVisible()
    expect(await navigation.getByRole('link').count()).toBeGreaterThan(5)
  }
  const before = await places()
  release()
  // Programs that check a page, such as axe, take the entries of a `<details>` without `open` for hidden.
  for (const navigation of navigations) {
    await expect(navigation.locator('.navigation-menu')).toHaveAttribute('open')
    await expect(navigation.locator('.navigation-menu-title')).toBeHidden()
  }
  expect(await places()).toEqual(before)
  // The Tab key reaches the entries, and none of the hidden titles.
  await page.getByRole('navigation', { name: 'Kapitel', exact: true }).getByRole('link', { name: 'Farben' }).focus()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('navigation', { name: 'Kapitel', exact: true }).getByRole('link', { name: 'Typografie' })).toBeFocused()
})

for (const width of [1440, 390]) {
  test(`at ${width} px, a link of the chapter navigation leads the focus to the title of the new page`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/komponenten/button')
    const chapters = page.getByRole('navigation', { name: 'Kapitel', exact: true })
    const outline = page.getByRole('navigation', { name: 'Auf dieser Seite', exact: true })
    if (width === 390) {
      await outline.locator('summary').click()
      await chapters.locator('.navigation-menu-title').click()
    }
    await chapters.getByRole('link', { name: 'Farben' }).focus()
    await page.keyboard.press('Enter')
    const title = page.getByRole('heading', { level: 1, name: 'Farben' })
    await expect(title).toBeFocused()
    // The page starts at its top, with both navigations closed again.
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
    if (width === 390) {
      await expect(chapters.getByRole('link', { name: 'Farben' })).toBeHidden()
      await expect(outline.getByRole('link').first()).toBeHidden()
      await expect(title).toBeInViewport({ ratio: 1 })
    }
    // The Tab key goes on from the title, which is no stop of its own afterwards.
    await page.keyboard.press('Tab')
    expect(await page.evaluate(() => !!document.activeElement?.closest('main'))).toBe(true)
    expect(await title.evaluate((heading: HTMLElement) => heading.tabIndex)).toBe(-1)
  })
}

test('„Zurück“ leads to the link and the place that people had left', ({ page }) => checkReturn(page))

test('„Zurück“ leaves the focus in the window where the link is out of sight or not known any more', ({ page }) => checkReturnWithoutLink(page))

for (const { width, height } of [{ width: 1440, height: 600 }, { width: 320, height: 568 }]) {
  test(`wherever people have left a page of ${width} × ${height} px, the window holds a text that can take the focus`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    const empty: string[] = []
    for (const route of ROUTES) {
      await page.goto(route)
      const { from, to } = await page.evaluate(async (texts) => {
        await document.fonts.ready
        const places = [...document.querySelectorAll(texts)]
          .filter((text) => !text.parentElement?.closest('.example') && text.textContent?.trim() && text.checkVisibility())
          .map((text) => text.getBoundingClientRect())
          .sort((one, other) => one.top - other.top)
        // The highest part of the page without a text: from the end of all texts so far to the next one.
        let end = 0
        let gap = { from: 0, to: 0 }
        for (const { top, bottom } of [...places, { top: document.documentElement.scrollHeight, bottom: 0 }]) {
          if (top - end > gap.to - gap.from) gap = { from: end, to: top }
          end = Math.max(end, bottom)
        }
        return gap
      }, TEXTS)
      if (to - from >= height) empty.push(`${route}: from ${Math.round(from)} to ${Math.round(to)} px`)
    }
    expect(empty).toEqual([])
  })
}

test('„Zurück“ leads to the place of a link in an example and to the top of a page with a section in its address', ({ page }) => checkReturnToExample(page))

test('two steps back, faster than the pages arrive, leave the focus in the window', ({ page }) => checkTwoQuickReturns(page))

test('a navigation that holds the focus stays open when the window gets narrow', ({ page }) => checkWidthChange(page))

test('people who turn a tablet keep their place in the text', ({ page }) => checkPlaceWhenTurned(page))

for (const textSize of [16, 32])
  test(`a window that gets wider or narrower keeps the place in sections and bands, at ${textSize} px text`, async ({ page }) => {
    await setTextSize(page, textSize)
    await checkPlaceInSections(page)
  })

/* A browser gives up that place as soon as a padding, a margin or a width of an element around the text becomes another
   value with the window, also by a unit such as `vw`. Percentages and lengths that depend on them stay one value. Only
   the rows and cells of a table, which stack in a narrow window, change theirs. */
test('nothing around a text gets another padding, margin or width as the window changes', async ({ page }) => {
  const changes = new Set<string>()
  for (const route of ['/', '/marke/farben', '/marke/logo', '/marke/sprache', '/digital/bausteine', '/komponenten/button', '/lizenzen']) {
    await page.setViewportSize({ width: 256, height: 800 })
    await page.goto(route)
    const around = await page.evaluateHandle(() => {
      const texts = [...document.querySelectorAll('main :is(p, li, dt, dd, td, h1, h2, h3)')]
      const elements = new Set<Element>()
      for (const text of texts.filter((text) => !text.closest('[inert], figure, nav')))
        for (let element = text.parentElement; element; element = element.parentElement) elements.add(element)
      return [...elements].filter((element) => !element.matches('tr, th, td'))
    })
    const read = (): Promise<string[]> =>
      around.evaluate((elements) => {
        const sides = ['top', 'right', 'bottom', 'left']
        const names = ['margin', 'padding'].flatMap((name) => sides.map((side) => `${name}-${side}`))
        return elements.flatMap((element) => {
          const style = element.computedStyleMap()
          return [...names, 'width', 'min-width', 'max-width', 'position'].map(
            (name) => `${element.localName}.${element.className} { ${name}: ${style.get(name)} }`,
          )
        })
      })
    const first = await read()
    expect(first.length, route).toBeGreaterThan(40)
    for (const width of [300, 330, 600, 660, 1000, 1040, 1260, 1300]) {
      await page.setViewportSize({ width, height: 800 })
      const now = await read()
      now.forEach((value, i) => value !== first[i] && changes.add(`${route}: ${first[i]} → ${value}`))
    }
  }
  expect([...changes]).toEqual([])
})

test('the Tab key shows every entry of a navigation that scrolls on its own whole', ({ page }) => checkWholeEntries(page))

test('a click on an entry that the edge of the window cuts off reaches its link', ({ page }) => checkCutOffEntries(page))

test('the last entry of the chapters is in view on its own page', ({ page }) => checkLastEntry(page))

test('the chapter „Komponenten“ lists what the overview shows, in its order and with the languages of the names', async ({ page }) => {
  await page.goto('/komponenten/')
  const [menu, overview] = await page.evaluate(() =>
    ['.chapter-navigation a[href*="/komponenten/"]', 'main .component-table tbody tr > :first-child a'].map((links) =>
      [...document.querySelectorAll(links)].map((link) =>
        [link.textContent!.trim(), link.getAttribute('href'), link.getAttribute('lang')].join(' '),
      ),
    ),
  )
  expect(menu.shift()).toMatch(/^Alle Komponenten /)
  expect(menu).toEqual(overview)
  expect(menu.length).toBeGreaterThan(30)
})

test('on narrow screens a title that opens or closes its list stays in its place, wherever the page is scrolled to', ({ page }) => checkTitlesAboveText(page))

test('without JavaScript, too, a title above the text stays in its place', ({ browser, baseURL }) => checkTitlesWithoutScript(browser, baseURL))

test('a menu that people open before the scripts of the page arrive stays open, with the focus in it', ({ page }) => checkMenuBeforeScripts(page))

test('a page opened by its address leaves the focus where the browser puts it', async ({ page }) => {
  await page.goto('/komponenten/button')
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true)
})

for (const { name, width, late, holds } of [
  { name: 'when the fonts arrive after the text', width: 1440, late: /\.woff2$/, holds: true },
  { name: 'when the fonts arrive after the text, at 1280 px', width: 1280, late: /\.woff2$/, holds: true },
  { name: 'when the fonts arrive after the text, on a phone', width: 390, late: /\.woff2$/, holds: true },
  { name: 'when the scripts arrive after the text, on a phone', width: 390, late: /\.js$/, holds: true },
  // As in WebKit, which loses the place when the page above the window becomes shorter.
  { name: 'when the scripts arrive after the text, on a phone in a browser that keeps no place', width: 390, late: /\.js$/, holds: false },
]) {
  test(`a link to a section from another website shows its heading at the top of the window, ${name}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.route(late, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 400))
      await route.continue()
    })
    if (!holds) {
      await page.addInitScript(() => {
        const sheet = new CSSStyleSheet()
        sheet.replaceSync(':root { overflow-anchor: none }')
        document.adoptedStyleSheets = [sheet]
      })
    }
    for (const address of [
      '/komponenten/card#barrierefreiheit',
      '/komponenten/segmented-button#barrierefreiheit',
      '/komponenten/selection-list#verhalten',
      '/digital/bausteine#zitat-quotation',
    ]) {
      await page.goto('about:blank')
      await page.goto(address)
      await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
      const top = await page.evaluate(async () => {
        await document.fonts.ready
        for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame)
        const heading = document.getElementById(location.hash.slice(1))!
        return heading.getBoundingClientRect().top - parseFloat(getComputedStyle(heading).scrollMarginBlockStart)
      })
      expect(Math.abs(top), `${address}: ${Math.round(top)} px off`).toBeLessThan(2)
    }
  })
}

test('a section to which a link leads stays in its place while the scripts of the page start', ({ page }) =>
  checkSectionAtStart(page))

test('a reload keeps the place that somebody has reached below the section of the address', ({ page }) =>
  checkPlaceAfterReload(page))

test('the skip link jumps past both navigations to the content', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/komponenten/button')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Zum Inhalt springen' })).toBeFocused()
  await page.keyboard.press('Enter')
  // The router of VitePress moves the focus to the target after the click, not at once.
  await expect(page.locator('main')).toBeFocused()
  await page.keyboard.press('Tab')
  const focused = await page.evaluate(() => !!document.activeElement?.closest('main'))
  expect(focused, 'focus inside main after the skip link').toBe(true)
})
