/**
 * The two navigations of the manual: the chapter navigation and the in-page navigation ("Auf
 * dieser Seite"). Every link of the in-page navigation leads to a heading of the page, the
 * section being read is marked, both work without JavaScript, and on narrow screens both are
 * closed disclosures that open with the keyboard. Beside the content, the chapter navigation shows
 * the link of the current page, also after a move to another page, and a line at its top or bottom
 * edge only while entries follow there; both edges lie between two entries, also where the fonts
 * arrive late and when the window changes its height. The skip link jumps past both. A link to a section from
 * another website shows its heading at the top of the window, also where the fonts arrive after the
 * text or the scripts close the navigations late, and in browsers that keep no place themselves.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { ROUTES } from './routes'

/** Pages with their own layout and without navigations. */
const DOCUMENTATION = ROUTES.filter((route) => route !== '/')

for (const route of DOCUMENTATION) {
  test(`${route}: every link of the in-page navigation leads to a heading`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(route)

    const sections = await page.locator('main h2[id]').count()
    const outline = page.getByRole('navigation', { name: 'Auf dieser Seite' })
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
  const outline = page.getByRole('navigation', { name: 'Auf dieser Seite' })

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
    const current = page.getByRole('navigation', { name: 'Kapitel' }).locator('a[aria-current="page"]')
    const links = page.getByRole('navigation', { name: 'Kapitel' }).getByRole('link')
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
 * Measures how much of a row of pixels at the top and the bottom edge of an element has a color,
 * from a screenshot that the browser decodes.
 *
 * @param page - The page.
 * @param selector - The element.
 * @param color - The color of the line, as CSS writes it.
 * @returns The share of the two rows at each edge that have the color, from 0 to 1.
 */
async function edgeShares(page: Page, selector: string, color: string) {
  const box = (await page.locator(selector).boundingBox())!
  // The middle of the box: the line spans its whole width, entries do not.
  const strip = (y: number) => ({ x: Math.round(box.x + 32), y, width: Math.round(box.width - 48), height: 2 })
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
        let matching = 0
        for (let index = 0; index < pixels.length; index += 4) {
          const distance = Math.abs(pixels[index] - r) + Math.abs(pixels[index + 1] - g) + Math.abs(pixels[index + 2] - b)
          if (distance <= 12) matching += 1
        }
        return matching / (pixels.length / 4)
      },
      { data: png, color },
    )
  }
  return { top: await share(strip(Math.round(box.y))), bottom: await share(strip(Math.round(box.y + box.height - 2))) }
}

test('the chapter navigation shows a line at an edge only while entries follow there', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/komponenten/notice')
  // Scrolled so far that the navigation sticks: all of it is in the window.
  await page.evaluate(() => window.scrollTo(0, 600))
  const selector = '.chapter-disclosure'
  const line = 'var(--dbf-color-role-border-control)'
  const scrollTo = (position: 'start' | 'end') =>
    page.locator(selector).evaluate((box, position) => {
      box.scrollTop = position === 'start' ? 0 : box.scrollHeight
    }, position)
  expect(await page.locator(selector).evaluate((box) => box.scrollHeight > box.clientHeight + 40)).toBe(true)

  await scrollTo('start')
  const start = await edgeShares(page, selector, line)
  expect(start.top, 'line at the top before any entry is hidden').toBeLessThan(0.2)
  expect(start.bottom, 'line at the bottom while entries follow').toBeGreaterThan(0.8)

  // At the end only the room after the last entry follows, for the top of the page. Where people have
  // scrolled to, the top edge may cut an entry, whose words then cover a part of the line.
  await scrollTo('end')
  const end = await edgeShares(page, selector, line)
  expect(end.top, 'line at the top while entries lie above').toBeGreaterThan(0.6)
  expect(end.bottom, 'line at the bottom after the last entry').toBeLessThan(0.2)
})

/**
 * Finds the entries of the chapter navigation whose words its top or its bottom edge cuts, while
 * the list goes on there.
 *
 * @param page - A page that shows the navigation beside its content.
 * @returns The words of each such entry with the edge.
 */
function cutEntries(page: Page): Promise<string[]> {
  return page.locator('.chapter-disclosure').evaluate((box) => {
    const { top, bottom } = box.getBoundingClientRect()
    const edges = [
      { name: 'top', y: top, goesOn: box.scrollTop > 0 },
      { name: 'bottom', y: bottom, goesOn: box.scrollTop + box.clientHeight < box.scrollHeight - 1 },
    ]
    return [...box.querySelectorAll('.chapter-title, .chapter a')].flatMap((entry) => {
      const range = document.createRange()
      range.selectNodeContents(entry)
      const words = range.getBoundingClientRect()
      return edges
        .filter(({ y, goesOn }) => goesOn && words.top < y && words.bottom > y)
        .map(({ name }) => `„${entry.textContent!.trim()}“ at the ${name}`)
    })
  })
}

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
  test(`at ${width} × ${height} px, both edges of the chapter navigation lie between two entries`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    let edges = 0
    for (const route of DOCUMENTATION) {
      await page.goto(route)
      await settled(page)
      expect(await cutEntries(page), route).toEqual([])
      // While people read, the navigation sticks, and both of its edges are in the window.
      await page.evaluate(() => window.scrollTo({ top: 800, behavior: 'instant' }))
      expect(await cutEntries(page), `${route}, scrolled`).toEqual([])
      edges += await page
        .locator('.chapter-disclosure')
        .evaluate((box) => Number(box.scrollTop > 0) + Number(box.scrollTop + box.clientHeight < box.scrollHeight - 1))
    }
    expect(edges, 'edges where the list goes on').toBeGreaterThan(DOCUMENTATION.length / 2)
  })
}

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
      .locator('.chapter-disclosure')
      .evaluate((box) => window.innerHeight - box.getBoundingClientRect().bottom)
    expect(free, `${height} px high: room below the navigation`).toBeLessThan(120)
  }
})

test('the chapter navigation starts at its first entry where the current page has room, whenever the fonts arrive', async ({
  browser,
}) => {
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
  ]) {
    for (const route of ['/marke/farben', '/komponenten/', '/komponenten/card', '/komponenten/toggle-button']) {
      const places = []
      for (const late of [0, 300]) {
        const page = await browser.newPage({ viewport: { width, height } })
        if (late) await delayFonts(page, late)
        await page.goto(route)
        await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
        await settled(page)
        places.push(
          await page.locator('.chapter-disclosure').evaluate((box) => {
            const link = box.querySelector('[aria-current="page"]')!
            const { bottom, height } = link.getBoundingClientRect()
            // Without scrolling, the link and one more line fit into the window.
            const fits = bottom + box.scrollTop + height <= window.innerHeight
            return { fits, scrolled: Math.round(box.scrollTop) }
          }),
        )
        await page.close()
      }
      const name = `${route} at ${width} × ${height} px`
      expect(places[1], `${name}: late fonts as early ones`).toEqual(places[0])
      if (places[0].fits) expect(places[0].scrolled, name).toBe(0)
      else expect(places[0].scrolled, name).toBeGreaterThan(0)
    }
  }
})

test('fonts that arrive late do not move the chapter navigation while people use it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 700 })
  await delayFonts(page, 1200)
  await page.goto('/marke/logo', { waitUntil: 'commit' })
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  const list = page.locator('.chapter-disclosure')
  await list.hover()
  await page.mouse.wheel(0, 200)
  await expect.poll(() => list.evaluate((box) => box.scrollTop)).toBeGreaterThan(150)
  expect(await page.evaluate(() => document.fonts.status), 'the fonts are still on their way').toBe('loading')
  await settled(page)
  expect(await list.evaluate((box) => box.scrollTop)).toBeGreaterThan(100)
})

test('without JavaScript, both navigations show their links', async ({ browser }) => {
  for (const width of [1440, 320]) {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 900 } })
    const page = await context.newPage()
    await page.goto('/komponenten/button')
    await expect(page.getByRole('navigation', { name: 'Kapitel' }).getByRole('link', { name: 'Farben' })).toBeVisible()
    await expect(
      page.getByRole('navigation', { name: 'Auf dieser Seite' }).getByRole('link', { name: 'Varianten' }),
    ).toBeVisible()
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
  const outline = page.getByRole('navigation', { name: 'Auf dieser Seite' })
  const variants = outline.getByRole('link', { name: 'Varianten' })

  await expect(page.getByRole('navigation', { name: 'Kapitel' }).getByRole('link', { name: 'Farben' })).toBeHidden()
  await expect(variants).toBeHidden()

  await outline.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(variants).toBeVisible()
})

for (const { name, width, late, holds } of [
  { name: 'when the fonts arrive after the text', width: 1440, late: /\.woff2$/, holds: true },
  { name: 'when the fonts arrive after the text, at 1280 px', width: 1280, late: /\.woff2$/, holds: true },
  { name: 'when the fonts arrive after the text, on a phone', width: 390, late: /\.woff2$/, holds: true },
  { name: 'when the scripts close the navigations late', width: 390, late: /\.js$/, holds: true },
  // As in WebKit, which loses the place when the page above the window becomes shorter.
  { name: 'when the scripts close the navigations late in a browser that keeps no place', width: 390, late: /\.js$/, holds: false },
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
