/**
 * Words break only where German allows it: on the narrowest screen, the labels of buttons and
 * calls to action, headings, links, lead paragraphs and captions wrap between words, after a
 * hyphen or at a soft hyphen, never in the middle of a word (D-017: no automatic hyphenation) –
 * at 320 px, and at 640 px with 200 % text, which is as many rem wide. A spaced en dash never
 * starts a line, the name of a custom property never breaks between its leading hyphens, and a
 * punctuation mark after a link with a symbol stays on the line of the link wherever it fits there.
 * On a phone with 200 % text, where many German words are wider than the screen, headings and links of
 * the manual and the entries of its navigations break at a joint that CSS draws (`.word-joint`).
 * No button, label or kicker sets a word and an element inside it apart, such as the drawn colon of
 * „Nutzer:innen“.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'
import { checkWordJoint, checkWordJointInSentence } from './word-joint'

test('no box sets the parts of its words apart', async ({ page }) => {
  // Buttons, checkboxes and segments lay out what they hold as flex boxes. Words beside an element
  // with words of its own, such as an English word, would become items with a gap between them.
  for (const route of ROUTES) {
    await page.goto(route)
    const apart = await page.locator('body *').evaluateAll((elements) =>
      elements.flatMap((element) => {
        if (!/flex|grid/.test(getComputedStyle(element).display)) return []
        const items = [...element.childNodes].filter((node) => {
          if (!node.textContent?.trim()) return false
          if (node.nodeType === Node.TEXT_NODE) return true
          if (node.nodeType !== Node.ELEMENT_NODE) return false
          const { display, position } = getComputedStyle(node as Element)
          return display !== 'none' && position !== 'absolute'
        })
        // Format and size of a file are an item of their own in a call to action, with a gap.
        const words = items.filter((node) => !(node instanceof Element && node.matches('.file-link-details')))
        const hasText = words.some((node) => node.nodeType === Node.TEXT_NODE)
        return hasText && words.length > 1 ? [`${element.className}: ${words.map((node) => node.textContent!.trim()).join(' | ')}`] : []
      }),
    )
    expect(apart, route).toEqual([])
  }
})

test('an element inside a word leaves no gap: in a kicker as it is, in a control inside one element', async ({
  page,
}) => {
  await page.goto('/digital/bausteine')
  await page.evaluate(() => document.fonts.ready)
  const gaps = await page.evaluate(() => {
    const word = 'Autor<span class="gender-colon"></span>innen'
    const label = `<span>${word}</span>`
    const examples: Record<string, string> = {
      kicker: `<p class="kicker">Für ${word}</p>`,
      button: `<button class="button" type="button">${label}</button>`,
      'button-secondary': `<button class="button-secondary" type="button">${label}</button>`,
      'button-quiet': `<button class="button-quiet" type="button">${label}</button>`,
      'call-to-action': `<a class="call-to-action" href="#inhalt">${label}</a>`,
      'toggle-button': `<div class="actions"><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>${label}</label></div>`,
      segment: `<fieldset class="segmented-button"><legend>Für</legend><label class="segment"><input class="segment-control" type="radio" name="wort"><span class="icon icon-mail" aria-hidden="true"></span>${label}</label><label class="segment"><input class="segment-control" type="radio" name="wort"><span class="icon icon-phone" aria-hidden="true"></span>Vereine</label></fieldset>`,
      'field-choice': `<label class="field-choice"><input class="field-checkbox" type="checkbox">${label}</label>`,
      switch: `<label class="switch"><input class="switch-control" type="checkbox" role="switch">${label}</label>`,
    }
    const found: Record<string, number> = {}
    for (const [name, html] of Object.entries(examples)) {
      const host = document.createElement('div')
      host.innerHTML = html
      document.querySelector('main')!.append(host)
      const colon = host.querySelector('.gender-colon')!
      const edge = (node: ChildNode, side: 'left' | 'right') => {
        const range = document.createRange()
        range.selectNodeContents(node)
        return range.getBoundingClientRect()[side]
      }
      const size = parseFloat(getComputedStyle(colon).fontSize)
      found[name] = (edge(colon.nextSibling!, 'left') - edge(colon.previousSibling!, 'right')) / size
      host.remove()
    }
    return found
  })
  expect(Object.keys(gaps)).toHaveLength(9)
  // The drawn colon is about 0.3 em wide; the gap of a flex box would add at least 0.8 em.
  for (const [name, gap] of Object.entries(gaps)) {
    expect(gap, `${name}: from „Autor“ to „innen“ in em`).toBeGreaterThan(0.1)
    expect(gap, `${name}: from „Autor“ to „innen“ in em`).toBeLessThan(0.5)
  }
})

/** Labels, headings, links in running text and lists, lead paragraphs and captions. */
const WORDS =
  'main :is(.button, .button-secondary, .button-quiet, .call-to-action, h1, h2, h3, h4, p > a, li > a, .lead, figcaption)'

/**
 * Lists the words that break in the middle on the page.
 *
 * @param page - A page of the manual.
 * @param selector - The elements whose words count.
 * @returns The broken words.
 */
function brokenWords(page: Page, selector = WORDS): Promise<string[]> {
  return page.evaluate((selector) => {
    const found: string[] = []
    for (const element of document.querySelectorAll(selector)) {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? ''
        // Parts between spaces, hyphens, dashes, slashes and soft hyphens: each must stay on one line. Neighbouring
        // letters are compared, because a part after a soft hyphen also reports the hyphen that
        // the browser draws at the end of the line before.
        const boxes = (index: number) => {
          const range = document.createRange()
          range.setStart(node!, index)
          range.setEnd(node!, index + 1)
          return [...range.getClientRects()].filter((rect) => rect.width > 0)
        }
        const part = /[^\s\u00ad/–-]+/g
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
  }, selector)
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

test('on phones with 200 % text, the words of headings, links and navigations break at a joint only', async ({
  page,
}) => {
  // Not in the examples, which show the HTML that stands below them, and not in the address of a mail. The title of a
  // page gets smaller on such a phone and has no joint (D-092): from 390 px on each of its words is whole.
  const others =
    ':is(h2, h3, h4, a:not([href^="mailto:"]), .navigation-title, .navigation-group-title, .navigation-menu-title)'
  // Nobody may split a name of code or the number of a standard.
  const isWhole = (word: string) => /\p{Ll}\p{Lu}|\p{Lu}{2}\p{Ll}|\d/u.test(word)
  await setTextSize(page, 32)
  const failures: string[] = []
  for (const route of ROUTES) {
    await page.goto(route)
    await page.evaluate(async () => {
      for (const closed of document.querySelectorAll<HTMLDetailsElement>('nav details')) closed.open = true
      await document.fonts.ready
    })
    for (const [width, names] of [
      [360, others],
      [390, `:is(h1, ${others})`],
    ] as const) {
      await page.setViewportSize({ width, height: 844 })
      const words = await brokenWords(page, `${names}:not(.example-stage *)`)
      failures.push(...words.filter((word) => !isWhole(word)).map((word) => `${route} at ${width} px: ${word}`))
    }
  }
  expect(failures, 'write &shy; between two parts of the word').toEqual([])
})

test('a long word in a name breaks at its joint, with a hyphen that shows only there', ({ page }) =>
  checkWordJoint(page))

test('a long word among others in a heading never breaks at its joint without a hyphen', ({ page }) =>
  checkWordJointInSentence(page))

test('neither a spaced en dash nor the points for words left out start a line', async ({ page }) => {
  // The build joins both to the word before them with a no-break space, in Markdown and in raw HTML
  // (config.ts); a plain space before them would let them start the next line.
  for (const route of ROUTES) {
    await page.goto(route)
    const loose = await page.evaluate(() => {
      const found: string[] = []
      const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement?.closest('pre, code, script, style')) continue
        const text = node.textContent ?? ''
        const index = text.search(/ (?:\u2013 |\u2026)/)
        if (index >= 0) found.push(text.slice(Math.max(0, index - 20), index + 20))
      }
      return found
    })
    expect(loose, `${route}: en dashes and points after a plain space`).toEqual([])
  }
})

for (const [width, textSize] of [
  [320, 16],
  [640, 32],
] as const) {
  test(`at ${width} px and ${textSize === 16 ? '100' : '200'} % text, a custom property never breaks between its leading hyphens, nor an ARIA attribute before its value`, async ({
    page,
  }) => {
    // Browsers may break after a hyphen: in a table at 320 px, `--dbf-color-role-emphasis-link`
    // broke into „-“ and „-dbf-…“ (german-editor, 2026-12-19). The renderer keeps the prefix whole.
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    let names = 0
    for (const route of ROUTES) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const found = await page.evaluate(() =>
        [...document.querySelectorAll('main :not(pre) > code')].flatMap((code) => {
          const text = code.textContent ?? ''
          // The leading hyphens of a custom property, or the whole name of an ARIA attribute
          // before its value, such as `aria-required` in `aria-required="true"`.
          const length = text.startsWith('--') ? 3 : (/^aria-[a-z]+(?==)/.exec(text)?.[0].length ?? 0)
          if (length === 0) return []
          const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT)
          const tops: number[] = []
          for (let node = walker.nextNode(); node && tops.length < length; node = walker.nextNode()) {
            for (let index = 0; index < (node.textContent ?? '').length && tops.length < length; index++) {
              const range = document.createRange()
              range.setStart(node, index)
              range.setEnd(node, index + 1)
              tops.push(Math.round(range.getClientRects()[0]?.top ?? -1))
            }
          }
          return [{ name: text, whole: tops.length === length && new Set(tops).size === 1 }]
        }),
      )
      for (const { name, whole } of found) expect(whole, `${route}: ${name}`).toBe(true)
      names += found.length
    }
    expect(names).toBeGreaterThan(20)
  })
}

/*
 * At 200 % text on a phone, the last word of a link and its symbol can be wider than the line, as
 * „(Enhanced)“ plus the symbol „Externer Link“ at 320 px: then the browser lets the punctuation mark go
 * to the next line, because the line has no other place to break, and no style prevents that
 * without the link running out of its column. Wherever the last word, the symbol and the mark fit
 * the line together, the mark stays: an inline block for the symbol or the details of a file
 * would let it go there too (LESSONS.md, „An inline block lets go of its punctuation“).
 */
for (const widths of [
  [320, 344, 360, 375],
  [390, 400, 418, 1280],
]) {
  test(`a punctuation mark after a link with a symbol stays on the line of the link wherever it fits there, also at 200 % text, from ${widths[0]} to ${widths[3]} px`, async ({
    page,
  }) => {
    await setTextSize(page, 32)
    let checked = 0
    for (const route of ROUTES) {
      await page.goto(route)
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 })
        const marks = await page.evaluate(() => {
          const found: { link: string; alone: boolean }[] = []
          for (const link of document.querySelectorAll('main :is(p, li, td, th, figcaption) > a:is(.file-link, .link-external)')) {
            const next = link.nextSibling
            if (!(next instanceof Text) || !/^[.,;:!?)“]/.test(next.data)) continue
            const range = document.createRange()
            range.setStart(next, 0)
            range.setEnd(next, 1)
            const mark = range.getBoundingClientRect()
            const lines = link.getClientRects()
            const last = lines[lines.length - 1]
            if (mark.top < last.bottom - 1) {
              found.push({ link: `${(link.textContent ?? '').trim()}${next.data[0]}`, alone: false })
              continue
            }
            // The unit that must fit the line: the details of a file, which break only in a window
            // narrower than 20 rem (then their last row), or else the last word of the visible text
            // after its last space (a no-break space joins), with the symbol and the mark.
            let start: number
            const details = link.querySelector('.file-link-details')
            if (details) start = [...details.getClientRects()].at(-1)!.left
            else {
              let text: Text | undefined
              const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT)
              for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                if (!node.parentElement?.closest('.visually-hidden') && (node.textContent ?? '').trim()) text = node as Text
              }
              if (!text) continue
              const data = text.data.trimEnd()
              const word = document.createRange()
              word.setStart(text, data.lastIndexOf(' ') + 1)
              word.setEnd(text, data.length)
              start = word.getBoundingClientRect().left
            }
            const column = link.parentElement!
            const style = getComputedStyle(column)
            const room = column.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd)
            found.push({
              link: `${(link.textContent ?? '').trim()}${next.data[0]}`,
              alone: last.right - start + mark.width <= room,
            })
          }
          return found
        })
        checked += marks.length
        for (const { link, alone } of marks) expect(alone, `${route} at ${width} px: „${link}“`).toBe(false)
      }
    }
    expect(checked).toBeGreaterThan(0)
  })
}

/*
 * The symbol of a link to a file, to another website or into a protected area follows the last
 * word of the link, joined to it by a word joiner in its box (content.css). Wherever that word and
 * the symbol fit a line together, the symbol stays inside the line: an empty box would hang over
 * its end where the words alone just fit, as „BITV 2.0“ did out of a card at 390 px with 200 % text
 * (LESSONS.md, „An empty inline box is not measured with its word“). The details of a file, which
 * stay on one line elsewhere, wrap in a window narrower than 20 rem, so that their symbol stays
 * inside there too.
 */
for (const { textSize, widths } of [
  { textSize: 16, widths: [320, 1280] },
  { textSize: 32, widths: [320, 360, 375, 390, 414, 430] },
]) {
  test(`at ${textSize * 6.25} % text, the symbol of a link stays inside the line of its last word wherever both fit there`, async ({
    page,
  }) => {
    if (textSize !== 16) await setTextSize(page, textSize)
    let checked = 0
    for (const route of ROUTES) {
      await page.goto(route)
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 })
        const links = await page.evaluate(() => {
          const found: { link: string; over: number }[] = []
          for (const link of document.querySelectorAll<HTMLElement>('main a:is(.file-link, .link-external, .link-protected)')) {
            // Links laid out as boxes, such as a call to action, keep their symbol in their own box.
            if (getComputedStyle(link).display !== 'inline') continue
            const lines = link.getClientRects()
            if (!lines.length) continue
            const last = lines[lines.length - 1]
            let column = link.parentElement!
            while (/^(inline|contents)/.test(getComputedStyle(column).display)) column = column.parentElement!
            const style = getComputedStyle(column)
            const box = column.getBoundingClientRect()
            const end = box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight)
            const room = end - (box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft))
            // The unit that the symbol follows: the last row of the details of a file, or the last
            // piece of the last word of the visible text.
            let start: number
            const details = link.querySelector('.file-link-details')
            if (details) start = [...details.getClientRects()].at(-1)!.left
            else {
              let text: Text | undefined
              const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT)
              for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                if (!node.parentElement?.closest('.visually-hidden') && (node.textContent ?? '').trim()) text = node as Text
              }
              if (!text) continue
              const data = text.data.trimEnd()
              const word = document.createRange()
              word.setStart(text, Math.max(data.lastIndexOf(' '), data.lastIndexOf('\u00a0')) + 1)
              word.setEnd(text, data.length)
              start = [...word.getClientRects()].at(-1)!.left
            }
            if (last.right - start > room) continue
            found.push({ link: (link.textContent ?? '').trim(), over: last.right - end })
          }
          return found
        })
        checked += links.length
        for (const { link, over } of links) {
          expect(over, `${route} at ${width} px: „${link}“ runs over the end of its line`).toBeLessThanOrEqual(0.5)
        }
      }
    }
    expect(checked).toBeGreaterThan(0)
  })
}
