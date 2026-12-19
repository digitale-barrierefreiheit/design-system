/**
 * The two navigations of the manual: the chapter navigation and the in-page navigation ("Auf
 * dieser Seite"). Every link of the in-page navigation leads to a heading of the page, the
 * section being read is marked, both work without JavaScript, and on narrow screens both are
 * closed disclosures that open with the keyboard. Beside the content, the chapter navigation shows
 * the link of the current page, also after a move to another page, and a line at its top or bottom
 * edge only while entries follow there. The skip link jumps past both.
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
  await page.goto('/komponenten/meldung')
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

  // At the end only the room after the last entry follows, for the top of the page.
  await scrollTo('end')
  const end = await edgeShares(page, selector, line)
  expect(end.top, 'line at the top while entries lie above').toBeGreaterThan(0.8)
  expect(end.bottom, 'line at the bottom after the last entry').toBeLessThan(0.2)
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
