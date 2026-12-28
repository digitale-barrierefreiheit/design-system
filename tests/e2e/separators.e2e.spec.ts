/**
 * Optical separators drawn by CSS (D-030): the gender colon and the thousands separator are
 * visible on screen but hidden from assistive technology. Checked in Chromium's accessibility
 * tree with the CSS of the built manual, because reading the CSS is not enough: the website's
 * plain `content: ':'` looked right and was still announced.
 *
 * The build sets both in Markdown. Raw HTML, such as an example, has to write them itself.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

/** What stands as a character on the pages that speak of the characters themselves, and a version number. */
const EXPLAINED: Record<string, string[]> = {
  '/digital/bausteine': ['Nutzer:innen'],
  '/komponenten/rich-text-editor': ['Nutzer:innen'],
  '/marke/gesprochene-texte': ['Leser:innen', 'Jede:r'],
  '/marke/sprache': ['Nutzer:innen', 'jede:r', '1.100'],
}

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

test('no text of a page holds one of them as a character', async ({ page }) => {
  await page.goto('/')
  const found: string[] = []
  for (const route of ROUTES) {
    const html = await (await page.request.get(route)).text()
    const words = await page.evaluate((source) => {
      const { body } = new DOMParser().parseFromString(source, 'text/html')
      for (const code of body.querySelectorAll('pre, code, script, style, svg')) code.remove()
      const texts = document.createTreeWalker(body, NodeFilter.SHOW_TEXT)
      const all: string[] = []
      while (texts.nextNode()) {
        const text = texts.currentNode.textContent!
        all.push(...(text.match(/(?<![\d.,])\d{1,3}(?:\.\d{3})+(?![\d.])/g) ?? []))
        all.push(...(text.match(/\p{L}+:(?:innen|in|er|e|n|r)(?!\p{L})/gu) ?? []))
      }
      return all
    }, html)
    found.push(...words.filter((word) => !EXPLAINED[route]?.includes(word)).map((word) => `${route}: ${word}`))
  }
  expect(found).toEqual([])
})
