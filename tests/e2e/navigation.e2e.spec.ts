/**
 * The two navigations of the manual: the chapter navigation and the in-page navigation ("Auf
 * dieser Seite"). Every link of the in-page navigation leads to a heading of the page, the
 * section being read is marked, both work without JavaScript, and on narrow screens both are
 * closed disclosures that open with the keyboard. The skip link jumps past both.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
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
