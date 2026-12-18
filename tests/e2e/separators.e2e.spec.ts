/**
 * Optical separators drawn by CSS (D-030): the gender colon and the thousands separator are
 * visible on screen but hidden from assistive technology. Checked in Chromium's accessibility
 * tree with the CSS of the built manual, because reading the CSS is not enough: the website's
 * plain `content: ':'` looked right and was still announced.
 *
 * @module
 */
import { expect, test } from '@playwright/test'

test('the gender colon and the thousands separator are drawn but not announced', async ({ page }) => {
  await page.goto('/marke/sprache')
  await page.evaluate(() => {
    const link = document.createElement('a')
    link.id = 'separator-check'
    link.href = '#separator-check'
    link.innerHTML =
      'Für Nutzer<span class="gender-colon"></span>innen 10<span class="thousands-separator"></span>670 Euro'
    document.querySelector('main')?.append(link)
  })

  // Drawn on screen: the generated characters are there.
  const drawn = await page.evaluate(() =>
    ['.gender-colon', '.thousands-separator'].map(
      (selector) => getComputedStyle(document.querySelector(`#separator-check ${selector}`)!, '::before').content,
    ),
  )
  expect(drawn[0]).toMatch(/^":"/)
  expect(drawn[1]).toMatch(/^"\."/)

  // Not announced: the accessible name of the link contains neither character.
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  const names = nodes
    .filter((node: { role?: { value?: string } }) => node.role?.value === 'link')
    .map((node: { name?: { value?: string } }) => node.name?.value ?? '')
  expect(names).toContain('Für Nutzerinnen 10670 Euro')
})
