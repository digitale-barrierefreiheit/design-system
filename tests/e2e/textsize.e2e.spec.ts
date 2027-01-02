/**
 * Text size 200 % (WCAG 1.4.4): with the browser's text size doubled, no text runs out of the
 * screen, no box cuts it off, such as the stage of an example, and the page never scrolls sideways – on wide screens, where the side navigations stand
 * beside the content, at 640 px, which is as many rem wide as the narrowest screen of the reflow
 * rule (320 CSS px, WCAG 1.4.10), and at 320 px, a phone with the text size doubled as well, which
 * is more than the rule asks. In a window that narrow, the stripe of a kicker stands above its words,
 * which get the whole line, and so does the symbol of a notice where both do not fit on one; and an example
 * of the manual has neither lines nor room at its sides. Table regions, which scroll on purpose,
 * and text hidden for screen readers only are left out; closed disclosures are opened first. The
 * text size is set as a reader sets it, in the browser's settings (Chrome DevTools Protocol,
 * `Page.setFontSizes`), so that media queries in rem follow it too.
 *
 * The margins of a page grow with the text only in a window of 20 rem and more. In a narrower one they take a
 * sixteenth of it, never less than 16 px, which leaves the room to long words, and what hangs into them – the bar
 * of an error or of a current entry, the padding of a title and the focus ring around it – stays inside the
 * window. There the bullets of a list stand right at the edge of the text, and a call to action keeps its words
 * whole, with its symbol behind the last of them.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { shownAt } from './contrast'
import { narrowPicture, type Part } from './narrow-picture'
import { paintedSign, wordBox } from './painted-sign'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles } from './samples'

for (const width of [2560, 1280, 640, 320]) {
  test(`at 200 % text size and ${width} px, no text runs out of the screen or of its box`, async ({ page }) => {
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

        /** Whether the text lies in a code block, a table region or a Carousel that scrolls on purpose. */
        const scrolls = (element: Element) => {
          const region = element.closest('pre, .table-scroll, .carousel-list')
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

        /** From where to where the boxes around an element show it: some cut off what is wider, such as the stage
            of an example. */
        const shownParts = new Map<Element | null, [number, number]>([[null, [0, screen]]])
        const shownPart = (element: Element | null): [number, number] => {
          const known = shownParts.get(element)
          if (known) return known
          let [start, end] = shownPart(element!.parentElement)
          if (/hidden|clip/.test(getComputedStyle(element!).overflowX)) {
            const { left, right } = element!.getBoundingClientRect()
            ;[start, end] = [Math.max(start, left), Math.min(end, right)]
          }
          shownParts.set(element, [start, end])
          return [start, end]
        }

        const found: string[] = []
        if (document.documentElement.scrollWidth > screen) {
          found.push(`the page scrolls sideways (${document.documentElement.scrollWidth} px)`)
        }
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const element = node.parentElement
          if (!element || !node.textContent?.trim() || hidden(element) || scrolls(element)) continue
          const [start, end] = shownPart(element)
          const range = document.createRange()
          range.selectNodeContents(node)
          for (const box of range.getClientRects()) {
            if (box.width > 0 && (box.right > end + 0.5 || box.left < start - 0.5)) {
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
  /** Where the words of each label start, and on how many lines they stand. What only screen readers get, such as
      the colon after the type of a notice in a heading, has a place of its own that nobody sees. */
  const read = (selector: string) =>
    page.locator(selector).evaluateAll((labels) =>
      labels.map((label) => {
        const boxes = [...label.childNodes]
          .filter((part) => !(part instanceof Element && part.matches('.visually-hidden')))
          .flatMap((part) => {
            const words = document.createRange()
            words.selectNode(part)
            return [...words.getClientRects()]
          })
        return {
          words: label.textContent!.trim(),
          start: Math.round(Math.min(...boxes.map((box) => box.left)) - label.getBoundingClientRect().left),
          lines: new Set(boxes.map((box) => Math.round(box.top))).size,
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
   that compare the usual colors with those with more contrast, and every picture that stands for a window itself,
   such as a page behind a dialog or a small phone, whose title stands beside it in the column. A stage with a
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
  let darkOnes = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const windows = ':is(.demo-window, .demo-phone-with-large-text, .demo-phone-doubled)'
    const ends = await page.locator(`main .example-stage > :is(.band, .contrast-panel), main ${windows}`).evaluateAll((elements) =>
      elements.map((band) => {
        // The browser rounds a length to a 64th of a pixel, which nobody sees.
        const { left, right } = band.getBoundingClientRect()
        return [left, right].map((end) => Math.round(end * 10) / 10)
      }),
    )
    expect(ends, `bands of ${route}`).toEqual(ends.map(() => [0, 320]))
    bands += ends.length
    // A figure that shows nothing there is a caption about nothing.
    const empty = await page.locator('main .example-stage').evaluateAll((stages) =>
      stages
        .filter((stage) => stage.checkVisibility())
        .filter((stage) => ![...stage.children].some((part) => part.getBoundingClientRect().height > 2))
        .map((stage) => stage.closest('figure')?.querySelector('figcaption')?.textContent?.trim()),
    )
    expect(empty, `figures of ${route} that show nothing`).toEqual([])
    // A dark example has its words in the column too, and its surface reaches into the margins of the page around them.
    const dark = await page.locator('main .example-mode-colors > .example-stage').evaluateAll((stages) =>
      stages.map((stage) => {
        const [surface, column] = [stage, stage.parentElement!].map((box) => box.getBoundingClientRect())
        const { paddingInlineStart, paddingInlineEnd } = getComputedStyle(stage)
        const room = [paddingInlineStart, paddingInlineEnd, column.left - surface.left, surface.right - column.right]
        return [...room.map(parseFloat), surface.left > 0 && surface.right < 320]
      }),
    )
    expect(dark, `dark examples of ${route}`).toEqual(dark.map(() => [8, 8, 8, 8, true]))
    darkOnes += dark.length
    const lost = await page.locator('main .example > .example-stage').evaluateAll(
      (elements, own) =>
        elements
          .filter((stage) => !stage.matches(`${own}, :has(> .band, > .contrast-panel, > .demo-window)`))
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
  expect(bands).toBeGreaterThan(15)
  expect(darkOnes).toBeGreaterThan(2)
  await page.goto('/marke/logo')
  for (const width of [320, 640, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    // Of the two versions of the logo, one shows on each surface.
    const shown = page.locator(`main :is(${surfaces}) img[width="120"]`).filter({ visible: true })
    const room = await shown.evaluateAll((marks) =>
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
    for (const link of document.querySelectorAll('main :is(.call-to-action, .button, .button-secondary, .button-quiet)')) {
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

/**
 * Measures the margins of a page and what hangs into them.
 *
 * @param page - A page.
 * @returns How far the text begins and ends from the edges of the window, how far the bars of the page stand from
 *   the first one, and what leaves the window together with its focus ring.
 */
const margins = (
  page: Page,
): Promise<{ start: number; end: number; bars: number[]; outside: string[] }> =>
  page.evaluate(() => {
    /** How far the focus ring reaches out of an element (D-021). */
    const RING = 6
    const { clientWidth: screen } = document.documentElement
    const text = document.querySelector('main :is(.prose, .page-content > h1)')!
    const { left, right } = text.getBoundingClientRect()
    const seen = [...document.querySelectorAll('body *')].filter((element) => element.checkVisibility())
    return {
      start: left,
      end: screen - right,
      bars: seen.flatMap((element) => {
        const own = getComputedStyle(element)
        const before = getComputedStyle(element, '::before')
        const x = element.getBoundingClientRect().left
        // The bar of an error, drawn before the field, and that of a current entry, its own border.
        if (before.position === 'absolute' && parseFloat(before.borderInlineStartWidth) === 4)
          return x + parseFloat(before.insetInlineStart)
        return element.matches('.navigation :is(a, summary)') && own.borderInlineStartWidth === '4px' ? x : []
      }),
      outside: seen
        .filter((element) => {
          if (!element.matches('a[href], button, input, select, textarea, summary, [tabindex="0"]')) return false
          // What stands in a table that scrolls comes into view inside it, and the skip link has no place until
          // it takes the focus.
          const table = element.parentElement!.closest('.table-scroll, .carousel-list')
          if (element.matches('.skip-link') || (table && table.scrollWidth > table.clientWidth + 1)) return false
          const box = element.getBoundingClientRect()
          return box.left - RING < -0.1 || box.right + RING > screen + 0.1
        })
        .map((element) => `${element.localName}.${element.className} „${element.textContent!.trim().slice(0, 30)}“`),
    }
  })

for (const [width, textSize, margin] of [
  // At normal text size as ever: 1.25 rem, from 40 rem on 2.25 rem.
  [320, 16, 20],
  [390, 16, 20],
  [639, 16, 20],
  [640, 16, 36],
  // The same sizes at 200 % text, and below 20 rem a sixteenth of the window.
  [1280, 32, 72],
  [640, 32, 40],
  [390, 32, 390 / 16],
  [320, 32, 20],
  // At 200 % zoom a sixteenth would be too little for what hangs into the margin and its focus ring.
  [195, 16, 16],
  [160, 16, 16],
] as const) {
  test(`at ${width} px and ${(textSize / 16) * 100} % text the margins are ${margin} px wide, and what hangs into them stays inside the window`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    // As on a phone at normal text size, or with the narrowest margin just the room for a focus ring.
    const least = margin < 20 ? 6 : 8
    let bars = 0
    for (const route of ['/', '/komponenten/text-field', '/komponenten/checkbox', '/komponenten/navigation', '/komponenten/disclosure', '/komponenten/breadcrumbs', '/marke/logo']) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const found = await margins(page)
      expect(found.start, `${route}: at the start`).toBeCloseTo(margin, 0)
      if (width < 640) expect(found.end, `${route}: at the end`).toBeCloseTo(margin, 0)
      expect(found.outside, route).toEqual([])
      expect(Math.min(...found.bars, least), `${route}: the bar closest to the edge`).toBeGreaterThanOrEqual(least - 0.1)
      bars += found.bars.length
    }
    expect(bars).toBeGreaterThan(8)
  })
}

/* Bullets stand clear of the edge. In a column narrower than 12 rem, as on a phone at 200 % text or 200 % zoom, the
   words behind them need that room (D-092). */
for (const [width, textSize, least, most] of [
  [390, 16, 4, 8],
  [390, 32, -3, 3],
  [195, 16, -3, 3],
] as const) {
  test(`at ${width} px and ${(textSize / 16) * 100} % text the bullets of lists stand ${most < 4 ? 'right at' : 'clear of'} the edge of the text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 700 })
    await setTextSize(page, textSize)
    await openWithStyles(
      page,
      '<main class="page-content"><div class="prose"><p>Text</p><ul><li>Punkt</li></ul></div><ul class="link-list"><li><a href="/">Seite</a></li></ul></main>',
    )
    await page.evaluate(() => document.fonts.ready)
    const edge = (await page.locator('p').boundingBox())!.x
    for (const item of await page.locator('li').all()) {
      const word = await wordBox(item, 'first')
      const middle = (word.top + word.bottom) / 2
      const row = Array.from({ length: Math.floor(word.left) - 1 }, (_, x) => ({ x: x + 0.5, y: middle + 1 }))
      const colors = await shownAt(page, row)
      const start = colors.findIndex((color) => color !== colors[0])
      const name = await item.innerText()
      expect(start, `${name}: a bullet before its words`).toBeGreaterThan(0)
      expect(start - edge, `${name}: from the edge of the text to its bullet`).toBeGreaterThanOrEqual(least)
      expect(start - edge, `${name}: from the edge of the text to its bullet`).toBeLessThanOrEqual(most)
    }
  })
}

/* On a phone at 200 % text size or 200 % zoom, a call to action as wide as the text column breaks
   between its words only. In a window narrower than 20 rem its arrow follows the last word instead of
   taking a column of its own, and below 13 rem its label moves closer to both ends (button.css): enough for
   „Mitgliedsantrag“ on a phone of 360 px at 200 % text, as the page of the Button says, and for „Komponenten“
   at 200 % zoom, where the margins of the page take a larger share, since they never get narrower than
   16 px (D-092). The test gives the call to action of the start page such a label, because its own („Wofür
   wir stehen“, D-062) has only short words. The same label is checked with the two symbols of a call to action
   into a protected area on another website (D-070), and on a secondary button. Zoom is the same as a page
   of half the width in CSS px at normal text size. The widths around both thresholds are checked too: 13 rem are
   416 px at 200 % text and 208 CSS px at 200 % zoom, 20 rem are 640 and 320. 320 px at 200 % is as narrow
   as 160 px at normal size, below the reflow rule, and is left out. */
for (const [setting, size, label, widths] of [
  ['200 % text size', 32, 'Mitgliedsantrag ansehen', [360, 375, 384, 389, 390, 412, 415, 416, 430, 500, 639, 640]],
  ['200 % zoom', 16, 'Alle Komponenten ansehen', [180, 187, 195, 196, 206, 207, 208, 215, 250, 319, 320]],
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
      await link.evaluate((element, label) => {
        element.textContent = label
      }, label)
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

/* A quiet button keeps half the room of the others beside its words, also below 13 rem (416 px here): enough for
   the longest word on a button of the manual, „Audiodeskription?“, on phones from 384 px on at 200 % text. The sign of what
   unfolds then goes to the next line rather than break the word. */
test('at 200 % text size on phones, a quiet button as wide as the column keeps a very long word whole', async ({
  page,
}) => {
  await setTextSize(page, 32)
  for (const width of [384, 390, 412, 415, 416, 430]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/popover')
    await page.evaluate(() => document.fonts.ready)
    // In a picture, and in the example that people can use.
    await expect(page.locator('main .button-quiet', { hasText: 'Audiodeskription?' })).toHaveCount(2)
    expect(await brokenWordsInActions(page), `${width} px`).toEqual([])
  }
})

/* There the symbol follows the last word in the flow of the text (D-092), whatever it says, and no rule for a
   pointer moves it up or to the side as in a wider window. */
test('in a narrow window the symbol of a call to action stands right behind its last word, also under a pointer', async ({
  page,
}) => {
  await page.setViewportSize({ width: 300, height: 700 })
  // On black, because a picture without the surface of the link shows a white symbol there.
  await openWithStyles(page, '<p style="padding: 1rem; background: black"><a class="call-to-action" href="/">Alle Komponenten ansehen</a></p>')
  await page.evaluate(() => document.fonts.ready)
  const link = page.locator('a')
  for (const kind of ['', 'file-link', 'link-external', 'file-link link-external', 'link-protected', 'link-external link-protected']) {
    await link.evaluate((element, kind) => {
      element.className = `call-to-action ${kind}`
    }, kind)
    const word = await wordBox(link, 'last')
    for (const state of ['at rest', 'under a pointer']) {
      await (state === 'at rest' ? page.mouse.move(150, 600) : link.hover())
      await link.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map(({ finished }) => finished)))
      const name = `${kind || 'to another page'}, ${state}`
      const sign = (await paintedSign(link))!
      expect(sign.left - word.right, `${name}: the gap before the symbol`).toBeGreaterThan(4)
      expect(sign.left - word.right, `${name}: the gap before the symbol`).toBeLessThan(16)
      const middle = (box: { top: number; bottom: number }) => (box.top + box.bottom) / 2
      expect(Math.abs(middle(sign) - middle(word)), `${name}: beside the middle of the word`).toBeLessThan(3)
    }
  }
})

/* A variant that the author of a page may choose (D-092): the symbol stays at the end there too, in a column of its
   own, so that the symbols of several calls to action stand one below the other, whatever their last words are. Two
   symbols and an arrow that points back stand where they stand without the variant, and in a wider window nothing
   differs. */
test('an author can keep the symbol of a call to action at its end in a narrow window too', async ({ page }) => {
  const calls = [
    ['Alle Komponenten ansehen', ''],
    ['Schriften und ihre Regeln', ''],
    ['Vorlage laden', 'file-link'],
    ['Zur Übersicht der Verbände', 'link-external'],
    ['Mitglieder verwalten', 'link-external link-protected'],
    ['Zurück zur Übersicht', 'button-backward'],
  ]
  const column = (rest: string) =>
    `<div style="width: 13rem; display: grid; gap: 1rem">${calls.map(([words, kind]) => `<p style="margin: 0"><a class="call-to-action ${kind} ${rest}" href="/">${words}</a></p>`).join('')}</div>`
  // Or an arrow would still slide to its place while the picture is taken.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  // On black, because a picture without the surface of the link shows a white symbol there.
  await openWithStyles(
    page,
    `<main style="padding: 1rem; background: black; display: flex; gap: 1rem; flex-wrap: wrap">${column('')}${column('call-to-action-icon-at-end')}</main>`,
  )
  const look = async (index: number) => {
    const link = page.locator('a').nth(index)
    await link.scrollIntoViewIfNeeded()
    const box = await link.evaluate((element) => {
      const { left, top, right, bottom } = element.getBoundingClientRect()
      return { left, top, right, bottom, width: right - left, height: bottom - top }
    })
    const sign = (await paintedSign(link))!
    return {
      width: box.width,
      height: box.height,
      // The middle, because an arrow is narrower than other symbols.
      fromEnd: box.right - (sign.left + sign.right) / 2,
      fromStart: sign.left - box.left,
      fromTop: sign.top - box.top,
      fromMiddle: Math.abs((sign.top + sign.bottom - box.top - box.bottom) / 2),
    }
  }
  for (const width of [300, 1280]) {
    await page.setViewportSize({ width, height: 1400 })
    const ends: number[] = []
    for (const [index, [words, kind]] of calls.entries()) {
      const [usual, atEnd] = [await look(index), await look(calls.length + index)]
      const name = `„${words}“ at ${width} px`
      if (width > 320 || / |backward/.test(kind)) {
        // A painted symbol begins at a whole pixel, the box around it need not.
        for (const [key, value] of Object.entries(usual)) {
          expect(Math.abs(atEnd[key as keyof typeof atEnd] - value), `${name}: ${key} as without the variant`).toBeLessThanOrEqual(1)
        }
        continue
      }
      expect(atEnd.fromMiddle, `${name}: beside the middle of the words`).toBeLessThan(3)
      ends.push(atEnd.fromEnd)
    }
    expect(ends, `calls to action with a symbol at their end at ${width} px`).toHaveLength(width > 320 ? 0 : 4)
    if (ends.length) {
      expect(Math.max(...ends) - Math.min(...ends), `one column of symbols: ${ends.join(', ')}`).toBeLessThanOrEqual(1)
    }
  }
})

/* The page of the Button promises whole words of up to nine letters for this variant; of ten, „Kommentare“ breaks
   at 360 px. */
test('at 200 % text size on phones, a call to action with its symbol at the end keeps words of nine letters whole', async ({
  page,
}) => {
  await setTextSize(page, 32)
  const broken: string[] = []
  for (const width of [360, 375, 390, 412, 430]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const link = page.locator('.home-intro .call-to-action')
    for (const word of ['Programme', 'Dokumente', 'Anmeldung', 'Bewerbung', 'Übersicht', 'Einladung']) {
      expect(word).toHaveLength(9)
      await link.evaluate((element, word) => {
        element.classList.add('call-to-action-icon-at-end')
        element.textContent = `${word} ansehen`
      }, word)
      broken.push(...(await brokenWordsInActions(page)).map((part) => `${width} px: ${part}`))
    }
  }
  expect(broken).toEqual([])
})

test('the pictures of a narrow window show what both forms of a call to action look like there', async ({ page }) => {
  // The paragraphs around them have other margins outside of an example, so only the calls are compared.
  const calls = (parts: Part[]) =>
    parts
      .filter(({ part }) => part.startsWith('call-to-action'))
      .map(({ box: [left, top, ...size], words, ...rest }) => ({
        ...rest,
        box: [left, ...size],
        words: words.map(([start, above, ...line]) => [start, above - top, ...line]),
      }))
  const widths: number[] = []
  for (const which of [0, 1]) {
    // The pictures show a phone of 392 px at 200 % text.
    const { picture, real, width } = await narrowPicture(page, '/komponenten/button', { which, window: 392 / 32 })
    expect(calls(picture)).toHaveLength(2)
    expect(calls(picture)).toEqual(calls(real))
    widths.push(width)
  }
  // Half as large as on that phone, they leave the words half as much room as a page does there.
  await setTextSize(page, 32)
  await page.setViewportSize({ width: 392, height: 900 })
  await page.goto('/komponenten/button')
  const text = await page.locator('main h1').evaluate((title) => title.getBoundingClientRect().width)
  for (const width of widths) expect(Math.abs(width - text / 2), `${width} px beside ${text} px`).toBeLessThan(1)
})
