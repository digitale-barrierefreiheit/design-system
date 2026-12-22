/**
 * Text size 200 % (WCAG 1.4.4): with the browser's text size doubled, no text runs out of the
 * screen and the page never scrolls sideways – on wide screens, where the side navigations stand
 * beside the content, at 640 px, which is as many rem wide as the narrowest screen of the reflow
 * rule (320 CSS px, WCAG 1.4.10), and at 320 px, a phone with the text size doubled as well, which
 * is more than the rule asks. In a window that narrow, the stripe of a kicker and the symbol of a
 * notice stand above their words, which get the whole line. Table regions, which scroll on purpose,
 * and text hidden for screen readers only are left out; closed disclosures are opened first. The
 * text size is set as a reader sets it, in the browser's settings (Chrome DevTools Protocol,
 * `Page.setFontSizes`), so that media queries in rem follow it too.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'

for (const width of [2560, 1280, 640, 320]) {
  test(`at 200 % text size and ${width} px, no text runs out of the screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, 32)

    const failures: string[] = []
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const rootSize = await page.evaluate(
        () => getComputedStyle(document.documentElement).fontSize,
      )
      if (rootSize !== '32px') failures.push(`${route}: root font size ${rootSize}`)

      const outside = await page.evaluate(() => {
        for (const disclosure of document.querySelectorAll('details')) disclosure.open = true
        const screen = document.documentElement.clientWidth

        /** Whether the text lies in a code block or a table region that scrolls on purpose. */
        const scrolls = (element: Element) => {
          const region = element.closest('pre, .table-scroll')
          return region !== null && region.scrollWidth > region.clientWidth
        }
        /** Whether the element is hidden visually but read by screen readers, such as the hidden
            text of a link or the skip link before it gets the focus (both `sr-only`). */
        const hidden = (element: Element) => {
          for (let node: Element | null = element; node; node = node.parentElement) {
            if (getComputedStyle(node).clipPath === 'inset(50%)') return true
          }
          return false
        }

        const found: string[] = []
        if (document.documentElement.scrollWidth > screen) {
          found.push(`the page scrolls sideways (${document.documentElement.scrollWidth} px)`)
        }
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const element = node.parentElement
          if (!element || !node.textContent?.trim() || hidden(element) || scrolls(element)) continue
          const range = document.createRange()
          range.selectNodeContents(node)
          for (const box of range.getClientRects()) {
            if (box.width > 0 && (box.right > screen + 0.5 || box.left < -0.5)) {
              found.push(
                `${element.tagName.toLowerCase()} „${node.textContent.trim().slice(0, 40)}“`,
              )
              break
            }
          }
        }
        return found
      })
      failures.push(...outside.map((text) => `${route}: ${text}`))
    }
    expect(failures).toEqual([])
  })
}

/* The stripe and the symbol are drawn before the words, in a row with them. In a window narrower than
   20 rem that row left a word such as „Fehler“ three letters a line: „FEH / LER“. */
test('in a window narrower than 20 rem, the words of a kicker and the type of a notice start at the edge of their column', async ({
  page,
}) => {
  await setTextSize(page, 32)
  const starts = (selector: string) =>
    page.locator(selector).evaluateAll((labels) =>
      labels.map((label) => {
        const words = document.createRange()
        words.selectNodeContents(label)
        return Math.round(words.getBoundingClientRect().left - label.getBoundingClientRect().left)
      }),
    )
  for (const [route, selector] of [
    ['/digital/bausteine', 'main .kicker'],
    ['/komponenten/notice', 'main .notice-label'],
  ]) {
    await page.setViewportSize({ width: 320, height: 900 })
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const stacked = await starts(selector)
    expect(stacked.length, route).toBeGreaterThan(1)
    expect(stacked, `${route} at 320 px`).toEqual(stacked.map(() => 0))
    // From 20 rem on, stripe and symbol stand before the words.
    await page.setViewportSize({ width: 640, height: 900 })
    for (const start of await starts(selector)) expect(start, `${route} at 640 px`).toBeGreaterThan(20)
  }
})

/**
 * Lists the words of the calls to action and the buttons on the page that break across lines.
 *
 * @param page - A page of the manual.
 * @returns The broken words.
 */
function brokenWordsInActions(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const found: string[] = []
    for (const link of document.querySelectorAll('main :is(.call-to-action, .button, .button-secondary)')) {
      const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? ''
        const top = (index: number) => {
          const range = document.createRange()
          range.setStart(node!, index)
          range.setEnd(node!, index + 1)
          const box = [...range.getClientRects()].find((rect) => rect.width > 0)
          return box ? Math.round(box.top) : undefined
        }
        const part = /[^\s\u00ad-]+/g
        for (let match = part.exec(text); match; match = part.exec(text)) {
          const first = top(match.index)
          const last = top(match.index + match[0].length - 1)
          if (first !== undefined && last !== undefined && first !== last) found.push(match[0])
        }
      }
    }
    return found
  })
}

/* On a phone at 200 % text size or 200 % zoom, a call to action as wide as the text column breaks
   between its words only. Below 13 rem of width its label gets more room (button.css), enough for a
   word as wide as „Prinzipien“ on a phone of 360 px. The test gives the call to action of the start
   page such a label, „Haltung und Prinzipien lesen“, because its own label („Wofür wir stehen“,
   D-062) has only short words. The same label is checked with the two symbols of a call to action
   into a protected area on another website (D-070), which follow the words instead of taking room
   at the end, and on a secondary button, which takes the narrow padding at both ends (button.css).
   Zoom is the same as a page of half the width in CSS px at normal text size. The
   widths around the threshold are checked too: 415 and 416 px at 200 % text, 207 and 208 CSS px at
   200 % zoom. 320 px at 200 % is as narrow as 160 px at normal size, below the reflow rule, and is
   left out. */
for (const [setting, size, widths] of [
  ['200 % text size', 32, [360, 375, 384, 389, 390, 412, 415, 416, 430]],
  ['200 % zoom', 16, [180, 187, 195, 196, 206, 207, 208, 215]],
] as const) {
  test(`at ${setting} on phones, a call to action or a button as wide as the column keeps its words whole`, async ({
    page,
  }) => {
    await setTextSize(page, size)
    const broken: string[] = []
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      await page.evaluate(() => document.fonts.ready)
      const link = page.locator('.home-intro .call-to-action')
      await link.evaluate((element) => {
        element.textContent = 'Haltung und Prinzipien lesen'
      })
      broken.push(...(await brokenWordsInActions(page)).map((word) => `${width} px: ${word}`))
      await link.evaluate((element) => element.classList.add('link-external', 'link-protected'))
      broken.push(...(await brokenWordsInActions(page)).map((word) => `${width} px, two symbols: ${word}`))
      await link.evaluate((element) => {
        element.className = 'button-secondary'
      })
      broken.push(...(await brokenWordsInActions(page)).map((word) => `${width} px, button: ${word}`))
    }
    expect(broken).toEqual([])
  })
}
