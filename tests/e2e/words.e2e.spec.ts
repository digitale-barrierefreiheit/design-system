/**
 * Words break only where German allows it: on the narrowest screen, the labels of buttons and
 * calls to action, headings, links, lead paragraphs and captions wrap between words, after a
 * hyphen or at a soft hyphen, never in the middle of a word (D-017: no automatic hyphenation) –
 * at 320 px, and at 640 px with 200 % text, which is as many rem wide. A spaced en dash never
 * starts a line.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { ROUTES } from './routes'

/**
 * Lists the words that break in the middle on the page.
 *
 * @param page - A page of the manual.
 * @returns The broken words.
 */
function brokenWords(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const found: string[] = []
    // Labels, headings, links in running text and lists, lead paragraphs and captions.
    const selector =
      'main :is(.button, .button-secondary, .button-quiet, .call-to-action, h1, h2, h3, h4, p > a, li > a, .lead, figcaption)'
    for (const element of document.querySelectorAll(selector)) {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? ''
        // Parts between spaces, hyphens and soft hyphens: each must stay on one line. Neighbouring
        // letters are compared, because a part after a soft hyphen also reports the hyphen that
        // the browser draws at the end of the line before.
        const boxes = (index: number) => {
          const range = document.createRange()
          range.setStart(node!, index)
          range.setEnd(node!, index + 1)
          return [...range.getClientRects()].filter((rect) => rect.width > 0)
        }
        const part = /[^\s\u00ad-]+/g
        for (let match = part.exec(text); match; match = part.exec(text)) {
          for (let index = match.index + 1; index < match.index + match[0].length; index++) {
            const before = boxes(index - 1).at(-1)
            const after = boxes(index).at(0)
            if (before && after && Math.round(before.top) !== Math.round(after.top)) {
              found.push(match[0])
              break
            }
          }
        }
      }
    }
    return found
  })
}

for (const [width, textSize] of [
  [320, 16],
  [640, 32],
] as const) {
  test(`words break only between their parts at ${width} px and ${textSize === 16 ? '100' : '200'} % text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    if (textSize !== 16) {
      const cdp = await page.context().newCDPSession(page)
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: textSize, fixed: (textSize * 13) / 16 } })
    }
    const failures: string[] = []
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      failures.push(...(await brokenWords(page)).map((word) => `${route}: ${word}`))
    }
    expect(failures, 'words broken in the middle').toEqual([])
  })
}

test('a spaced en dash never starts a line', async ({ page }) => {
  // The build joins the dash to the word before it with a no-break space, in Markdown and in raw
  // HTML (config.ts); a plain space before it would let the dash start the next line.
  for (const route of ROUTES) {
    await page.goto(route)
    const loose = await page.evaluate(() => {
      const found: string[] = []
      const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement?.closest('pre, code, script, style')) continue
        const text = node.textContent ?? ''
        const index = text.indexOf(' \u2013 ')
        if (index >= 0) found.push(text.slice(Math.max(0, index - 20), index + 20))
      }
      return found
    })
    expect(loose, `${route}: en dashes after a plain space`).toEqual([])
  }
})
