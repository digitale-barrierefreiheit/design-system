/**
 * Text size 200 % (WCAG 1.4.4): with the browser's text size doubled, no text runs out of the
 * screen and the page never scrolls sideways – on wide screens, where the side navigations stand
 * beside the content, at 640 px, which is as many rem wide as the narrowest screen of the reflow
 * rule (320 CSS px, WCAG 1.4.10), and at 320 px, a phone with the text size doubled as well, which
 * is more than the rule asks. In a window that narrow, the stripe of a kicker stands above its words,
 * which get the whole line, and so does the symbol of a notice where both do not fit on one; and an example
 * of the manual has neither lines nor room at its sides. Table regions, which scroll on purpose,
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
test('in a window narrower than 20 rem, the words of a kicker have the whole line, and the type of a notice stays whole', async ({
  page,
}) => {
  await setTextSize(page, 32)
  /** Where the words of each label start, and on how many lines they stand. */
  const read = (selector: string) =>
    page.locator(selector).evaluateAll((labels) =>
      labels.map((label) => {
        const words = document.createRange()
        words.selectNodeContents(label)
        const lines = [...words.getClientRects()].map((line) => Math.round(line.top))
        return {
          words: label.textContent!.trim(),
          start: Math.round(words.getBoundingClientRect().left - label.getBoundingClientRect().left),
          lines: new Set(lines).size,
        }
      }),
    )
  for (const [route, selector] of [
    ['/digital/bausteine', 'main .kicker'],
    ['/komponenten/notice', 'main .notice-label'],
  ]) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    // On a phone most symbols stand beside their word, in the narrowest window most stand above it.
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 900 })
      const labels = await read(selector)
      expect(labels.length, route).toBeGreaterThan(1)
      for (const { words, start, lines } of labels) {
        const where = `${route} at ${width} px, „${words}“`
        if (route === '/komponenten/notice') expect(lines, where).toBe(1)
        else expect(start, where).toBe(0)
      }
    }
    // From 20 rem on, stripe and symbol stand before the words.
    await page.setViewportSize({ width: 640, height: 900 })
    for (const { words, start } of await read(selector))
      expect(start, `${route} at 640 px, „${words}“`).toBeGreaterThan(20)
  }
})

/* Lines and room at the sides of an example took 1.25 rem from every line there: „Anmeldung“ broke in the
   example, though it stays whole on a page. A band has a margin of its own and runs to both edges of the
   window, as on a page: „Werde Mitglied im Verein“ broke three times between two margins. So do the panels
   that compare the usual colors with those with more contrast. A stage with a
   surface of its own keeps its room, because a logo on it needs its clear space: a quarter of the width of
   its mark (page „Logo“). */
test('in a window narrower than 20 rem, an example is as wide as its column, a band as the window, and a logo keeps its clear space on its surface', async ({
  page,
}) => {
  await setTextSize(page, 32)
  await page.setViewportSize({ width: 320, height: 900 })
  const surfaces = '.example-stage-dark-mode, .example-stage-light-mode'
  let stages = 0
  let bands = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const ends = await page.locator('main .example-stage > :is(.band, .contrast-panel)').evaluateAll((elements) =>
      elements.map((band) => {
        const { left, right } = band.getBoundingClientRect()
        return [left, right]
      }),
    )
    expect(ends, `bands of ${route}`).toEqual(ends.map(() => [0, 320]))
    bands += ends.length
    const lost = await page.locator('main .example > .example-stage').evaluateAll(
      (elements, own) =>
        elements
          .filter((stage) => !stage.matches(`${own}, :has(> .band, > .contrast-panel)`))
          .map((stage) => {
            // In the area of a Disclosure the column begins behind the line at its start.
            const inside = (box: Element) => {
              const { paddingInlineStart, paddingInlineEnd } = getComputedStyle(box)
              return box.clientWidth - parseFloat(paddingInlineStart) - parseFloat(paddingInlineEnd)
            }
            return inside(stage.parentElement!.parentElement!) - inside(stage)
          }),
      surfaces,
    )
    expect(lost, route).toEqual(lost.map(() => 0))
    stages += lost.length
  }
  expect(stages).toBeGreaterThan(80)
  expect(bands).toBeGreaterThan(5)
  await page.goto('/marke/logo')
  for (const width of [320, 640, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    const room = await page.locator(`main :is(${surfaces}) img[width="120"]`).evaluateAll((marks) =>
      marks.map((mark) => {
        const box = mark.getBoundingClientRect()
        const surface = mark.closest('.example-stage')!.getBoundingClientRect()
        const room = [box.left - surface.left, surface.right - box.right, surface.bottom - box.bottom]
        return Math.min(...room) / box.width
      }),
    )
    expect(room.length).toBeGreaterThan(0)
    for (const share of room) expect(share, `at ${width} px`).toBeGreaterThanOrEqual(0.25)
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
