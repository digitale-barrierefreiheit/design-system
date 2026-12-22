/**
 * Pages that have moved (docs/.vitepress/redirects.ts): every address of the manual that was
 * published once leads to its page today, with the section and the query of the link and without
 * stopping the button „Zurück“ of the browser, also without JavaScript; a browser that blocks
 * refreshes shows a sentence with a link that names the page. Published addresses of sections whose
 * headings have new words lead to those headings.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { MOVED, ROUTES } from './routes'

/** Addresses published before the components took their English names (D-076). */
const PUBLISHED = {
  '/komponenten/karte': '/komponenten/card',
  '/komponenten/meldung': '/komponenten/notice',
  '/komponenten/radiobutton': '/komponenten/radio-button',
  '/komponenten/textfeld': '/komponenten/text-field',
}

/** Published addresses of sections whose headings have new words since, and the headings today. */
const PUBLISHED_SECTIONS = {
  '/komponenten/karte#betonte-karten': 'Betonte Cards',
  '/komponenten/karte#karten-mit-schatten': 'Schlichte Cards',
  '/komponenten/meldung#die-meldung-steht-beim-laden-schon-auf-der-seite':
    'Die Notice steht beim Laden schon auf der Seite',
  '/komponenten/meldung#die-meldung-erscheint-nach-einer-aktion':
    'Die Notice erscheint nach einer Aktion',
  '/komponenten/meldung#fur-alle-meldungen': 'Für alle Notices',
  '/komponenten/link#auf-bandern-und-in-meldungen': 'Auf Bändern und in Notices',
  '/komponenten/#schon-festgelegt-navigation-ohne-ausklappmenus': 'Navigation ohne Ausklappmenüs',
}

test('every address that has moved is one of the published addresses, and leads to a page that exists', () => {
  expect([...MOVED].sort()).toEqual(Object.keys(PUBLISHED).sort())
  for (const target of Object.values(PUBLISHED)) expect(ROUTES).toContain(target)
})

for (const [from, to] of Object.entries(PUBLISHED)) {
  test(`${from} leads to ${to} and keeps the section of the link and the button „Zurück“`, async ({
    page,
    baseURL,
  }) => {
    await page.goto('/')
    await page.goto(`${from}?quelle=test#barrierefreiheit`)
    await page.waitForURL(`${baseURL}${to}?quelle=test#barrierefreiheit`)
    await expect(page.locator('#barrierefreiheit')).toBeInViewport()
    // The old address leaves no entry in the history, which would lead forward again.
    await page.goBack()
    await expect(page).toHaveURL(`${baseURL}/`)
  })

  test(`${from} leads to ${to} without JavaScript`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
    const page = await context.newPage()
    await page.goto(from)
    await page.waitForURL(`${baseURL}${to}`)
    await expect(page.locator('h1')).toBeVisible()
    await context.close()
  })

  test(`${from} shows a sentence with a link that names the page where a browser blocks the way`, async ({
    request,
    browser,
    baseURL,
  }) => {
    const html = await (await request.get(from)).text()
    // Without the two ways that lead on by themselves.
    const still = html
      .replace(/<script>.*?<\/script>/s, '')
      .replace(/<noscript>.*?<\/noscript>/s, '')
    expect(still.length).toBeLessThan(html.length)
    const context = await browser.newContext({ baseURL })
    const page = await context.newPage()
    await page.route(`**${from}`, (route) =>
      route.fulfill({ contentType: 'text/html', body: still }),
    )
    await page.goto(from)
    await expect(page.locator('html')).toHaveAttribute('lang', 'de-DE')
    await expect(page).toHaveTitle(/^Diese Seite ist umgezogen/)
    const link = page.getByRole('link')
    await expect(link).toHaveCount(1)
    const name = (await link.textContent())!.replace(/^Zur Seite /, '')
    await link.click()
    await expect(page).toHaveURL(`${baseURL}${to}`)
    // The page is called as the link said.
    await expect(page.locator('h1')).toContainText(name)
    await context.close()
  })
}

for (const [address, heading] of Object.entries(PUBLISHED_SECTIONS)) {
  test(`${address} still leads to its section`, async ({ page }) => {
    await page.goto(address)
    await expect(page.locator(':target')).toContainText(heading)
    await expect(page.locator(':target')).toBeInViewport()
  })
}
