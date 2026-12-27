/**
 * What has to work in every engine where something unfolds (docs/komponenten/disclosure.md,
 * docs/komponenten/navigation.md, D-084): the place of the sign behind the last word, which each engine
 * lays out in its own way, or at the end of the rows of an accordion; a row that shows its entries although
 * it is closed in the HTML, which CSS does with a pseudo-element that is new everywhere, and folds them in a
 * narrow place, where the entry with the focus stays in view and the text below in its place; a link that
 * leads into a closed area, whose title then shows too, also where another area above closes; the title that
 * people click in an accordion, which stays in its place, also in a dialog or a column, while the page around
 * it does not move; a held Enter key, which counts once; and paper, which shows every area. Chromium runs
 * these checks in disclosure.e2e.spec.ts and wayfinding.e2e.spec.ts, the engines of Firefox and Safari in
 * engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { paintedSign, wordBox } from './painted-sign'
import { openWithStyles, samples, untilReady, untilScriptsHaveRun } from './samples'

/**
 * Writes a disclosure with one paragraph.
 *
 * @param title - HTML of its title.
 * @param attributes - Attributes of the `<details>`, e.g. „open“.
 */
export const disclosure = (title = 'Was ist eine Audiodeskription?', attributes = ''): string =>
  `<details class="disclosure" ${attributes}><summary class="disclosure-title">${title}</summary><div class="disclosure-content"><p>Eine Stimme beschreibt, was im Bild zu sehen ist.</p></div></details>`

/**
 * Checks that the sign of a title is painted right behind its last word and on its line.
 *
 * @param title - The title.
 * @param scale - How many times larger than 16 px the text of the browser is.
 * @param name - What the report calls it.
 */
async function checkSignBehindWords(title: Locator, scale: number, name: string): Promise<void> {
  const word = await wordBox(title, 'last')
  const sign = (await paintedSign(title))!
  expect(sign, name).toBeDefined()
  // 6 px of room, and the drawing itself begins about a fifth of the symbol further in (5 of 24 units).
  expect(sign.left - word.right, name).toBeGreaterThan(6 * scale)
  expect(sign.left - word.right, name).toBeLessThan(15 * scale)
  expect(sign.top, name).toBeGreaterThan(word.top)
  expect(sign.bottom, name).toBeLessThan(word.bottom)
}

/**
 * Checks that the sign is painted right behind the last word and on its line, behind titles of one to four
 * lines, in a narrow and in a wide place.
 *
 * @param page - A page with this text size already.
 * @param textSize - The text size of the browser in px.
 */
export async function checkSigns(page: Page, textSize = 16): Promise<void> {
  await openWithStyles(
    page,
    `<main class="prose" style="padding: 24px">${[
      disclosure(),
      disclosure(
        'Wer bezahlt die Dolmetscher:innen für Deutsche Gebärdensprache bei einer Veranstaltung?',
      ),
      `<div class="accordion">${disclosure('<h3>Wem helfen Untertitel?</h3>')}${disclosure('<h3>Welche Unterlagen brauchst du für die Beratung am Telefon?</h3>')}</div>`,
      `<nav class="navigation" aria-label="Kapitel"><details class="navigation-group"><summary class="navigation-group-title">Barrierefreie Dokumente und Formulare</summary></details></nav>`,
      `<nav class="navigation" aria-label="Seiten"><details class="navigation-menu"><summary class="navigation-menu-title">Menü</summary></details></nav>`,
    ].join('')}</main>`,
  )
  const scale = textSize / 16
  for (const width of [320, 390, 700]) {
    await page.setViewportSize({ width: width * scale, height: 1600 })
    for (const title of await page.locator('summary').all())
      await checkSignBehindWords(title, scale, `${await title.innerText()} at ${width} px`)
  }
}

/**
 * Checks the accordion whose author wants the signs at the end of the rows: every sign ends with the lines,
 * closed and open, stands at half the height of its title and as far from the words as behind them. From
 * right to left it stands at the other end. In an accordion narrower than 18 rem, however wide the window is,
 * it stands right behind the last word, where a long word has the whole line. In a flex row the accordion
 * takes its share of the line, although it is a container.
 *
 * @param page - A page with this text size already, and with four pixels for one of CSS: with one, a tip that
 *   ends between two pixels looks up to 1 px longer than it is.
 * @param textSize - The text size of the browser in px.
 */
export async function checkSignsAtEnd(page: Page, textSize = 16): Promise<void> {
  const scale = textSize / 16
  const rows = [
    disclosure('<h3>Wem helfen Untertitel?</h3>'),
    disclosure('<h3>Was steht in einem Transkript?</h3>', 'open'),
    disclosure('<h3>Welche Unterlagen brauchst du für die Beratung am Telefon?</h3>'),
  ].join('')
  await page.setViewportSize({ width: 720 * scale, height: 1600 })
  for (const direction of ['ltr', 'rtl']) {
    await openWithStyles(
      page,
      `<main dir="${direction}" class="prose" style="padding: 24px"><div id="room"><div class="accordion accordion-icons-at-end">${rows}</div></div></main>`,
    )
    let lines = 0
    for (const width of [287, 288, 342, 652]) {
      await page.locator('#room').evaluate((room, size) => {
        room.style.inlineSize = `${size}px`
      }, width * scale)
      for (const title of await page.locator('summary').all()) {
        const name = `${await title.innerText()} at ${width} px, ${direction}`
        if (width < 288) {
          // The letters run from left to right, also in a line that runs to the left.
          if (direction === 'ltr') await checkSignBehindWords(title, scale, name)
          continue
        }
        const sign = (await paintedSign(title))!
        expect(sign, name).toBeDefined()
        const row = (await page.locator('.accordion').boundingBox())!
        const { y, height } = (await title.boundingBox())!
        const words = await title.evaluate((node) => {
          const range = document.createRange()
          range.selectNodeContents(node)
          const boxes = [...range.getClientRects()].filter(({ width }) => width > 0)
          return {
            left: Math.min(...boxes.map(({ left }) => left)),
            right: Math.max(...boxes.map(({ right }) => right)),
            lines: new Set(boxes.map(({ top }) => Math.round(top))).size,
          }
        })
        lines = Math.max(lines, words.lines)
        const [end, room] =
          direction === 'ltr'
            ? [row.x + row.width - sign.right, sign.left - words.right]
            : [sign.left - row.x, words.left - sign.right]
        expect(Math.abs(end), `${name}: level with the lines`).toBeLessThanOrEqual(0.5)
        expect(room, `${name}: clear of the words`).toBeGreaterThan(9 * scale)
        expect(
          (sign.top + sign.bottom) / 2 - y - height / 2,
          `${name}: at half height`,
        ).toBeCloseTo(0, -0.5)
      }
    }
    expect(lines, 'a title of several lines').toBeGreaterThan(1)
  }
  await page.locator('#room').evaluate((room) => {
    room.style.cssText = 'display: flex; inline-size: 652px'
    room.append('Daneben')
  })
  expect((await page.locator('.accordion').boundingBox())!.width, 'in a flex row').toBeGreaterThan(
    500,
  )
}

/**
 * Checks the row that the page of the navigation prints as its first sample: side by side from 40 rem of its
 * own width on, although it is closed in the HTML; folded below, where „Menü“ opens it, pushes the page down
 * and alone closes it again.
 *
 * @param page - A page.
 */
export async function checkFoldingRow(page: Page): Promise<void> {
  const [header] = samples('komponenten/navigation', 'html')
  await page.setViewportSize({ width: 1200, height: 900 })
  await openWithStyles(
    page,
    `<div id="room" style="inline-size: 40rem; margin: 24px">${header}<p id="below">Danach</p></div>`,
  )
  const title = page.locator('.navigation-menu-title')
  const entries = page.locator('.navigation-list a')
  const measured = (): Promise<{ x: number; y: number; bottom: number; height: number }[]> =>
    entries.evaluateAll((links) =>
      links.map((link) => {
        const { x, y, bottom, height } = link.getBoundingClientRect()
        return { x: Math.round(x), y: Math.round(y), bottom, height: Math.round(height * 10) / 10 }
      }),
    )
  await expect(title).toBeHidden()
  expect(await entries.count()).toBeGreaterThan(4)
  for (const entry of await entries.all()) await expect(entry).toBeInViewport({ ratio: 1 })
  const wide = await measured()
  expect(new Set(wide.map(({ y }) => y)).size, 'one row').toBe(1)
  expect(new Set(wide.map(({ height }) => height)), '48 px high').toEqual(new Set([48]))

  await page.locator('#room').evaluate((box) => (box.style.inlineSize = '39.9rem'))
  await expect(title).toBeVisible()
  for (const entry of await entries.all()) await expect(entry).toBeHidden()
  const below = page.locator('#below')
  const { y: closed } = (await below.boundingBox())!
  await title.click()
  await expect(entries.last()).toBeVisible()
  const narrow = await measured()
  expect(new Set(narrow.map(({ x }) => x)).size, 'one column').toBe(1)
  // The page moves down by the height of the list: the menu covers nothing.
  expect((await below.boundingBox())!.y).toBeGreaterThanOrEqual(narrow.at(-1)!.bottom)
  expect((await below.boundingBox())!.y - closed).toBeGreaterThanOrEqual(narrow.length * 44)
  await page.keyboard.press('Escape')
  await page.mouse.click(1100, 800)
  await expect(entries.last(), 'nothing but „Menü“ closes it').toBeVisible()
  await title.click()
  await expect(entries.last()).toBeHidden()
}

/**
 * Checks the script that the page of the navigation prints for websites without Vue: a row that gets narrow
 * while one of its entries has the focus opens its menu and keeps the entry in view, and one that gets wide
 * again keeps the focus too. A closed menu would drop it to the start of the page.
 *
 * @param page - A page.
 */
export async function checkFocusInFoldingRow(page: Page): Promise<void> {
  const [header] = samples('komponenten/navigation', 'html')
  const [script] = samples('komponenten/navigation', 'js')
  const resize = async (width: number, height: number): Promise<void> => {
    await page.setViewportSize({ width, height })
    await page.evaluate(
      () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
    )
  }
  await resize(1000, 600)
  await openWithStyles(page, `<div style="margin: 24px">${header}</div>`)
  await page.addScriptTag({ content: script })
  const menu = page.locator('.navigation-menu')
  const entry = page.locator('.navigation-list a').last()
  await entry.focus()
  // As at 200 % zoom: half as wide and half as high, so that the last entry lies below the window.
  await resize(500, 250)
  await expect(page.locator('.navigation-menu-title')).toBeVisible()
  await expect(menu).toHaveAttribute('open')
  await expect(entry).toBeFocused()
  await expect(entry).toBeInViewport({ ratio: 0.95 })
  await resize(1000, 600)
  await expect(entry).toBeFocused()
  await expect(entry).toBeInViewport({ ratio: 0.95 })
  // Without the focus inside, the row folds as always.
  await page.locator('main').focus()
  await resize(500, 250)
  await expect(menu).not.toHaveAttribute('open')
}

/**
 * Checks with the script that the page prints that a row that folds does not push the text below it away: until
 * the script has closed the menu, its entries are hidden. The text has padding that changes with the window,
 * as on most websites, and browsers give up the place of the text then.
 *
 * @param page - A page.
 */
export async function checkPlaceBelowFoldingRow(page: Page): Promise<void> {
  const [header] = samples('komponenten/navigation', 'html')
  const [script] = samples('komponenten/navigation', 'js')
  const text = '<p>Ein Absatz, der in jedem Fenster gleich breit ist.</p>'.repeat(60)
  await page.setViewportSize({ width: 1000, height: 600 })
  await openWithStyles(
    page,
    `<style>.text { inline-size: 400px; padding: 16px } @media (width >= 40rem) { .text { padding: 32px } }</style>${header}<div class="text">${text}</div>`,
  )
  await page.addScriptTag({ content: script })
  const menu = page.locator('.navigation-menu')
  await expect(menu).toHaveAttribute('open')
  const paragraph = page.locator('.text p').nth(30)
  const top = async (): Promise<number> => (await paragraph.boundingBox())!.y
  await page.mouse.click(700, 300)
  await page.mouse.wheel(0, (await top()) - 100)
  await expect.poll(top).toBeCloseTo(100, -1)
  const before = await top()
  await page.setViewportSize({ width: 500, height: 600 })
  await expect(menu).not.toHaveAttribute('open')
  await page.waitForTimeout(200)
  // The open menu would push the text down by more than 200 px. By the padding above it the text may move, and
  // by one line of entries: Firefox and WebKit let the row wrap before they fold it.
  const list = await page.locator('.navigation-list').evaluate((element) => element.scrollHeight)
  expect(list).toBeGreaterThan(200)
  expect(Math.abs((await top()) - before)).toBeLessThan(100)
}

/**
 * Checks that a link to a place inside a closed area opens the area and brings the place into view, and that
 * an address that leads there does so too when the page opens; and that a link to the area itself shows the
 * title above it, also one of three lines.
 *
 * @param page - A page.
 */
export async function checkLinkIntoArea(page: Page): Promise<void> {
  await page.setViewportSize({ width: 600, height: 500 })
  await openWithStyles(
    page,
    `<p><a href="#antwort">Zur Antwort</a></p><p style="block-size: 900px"></p>${disclosure().replace('<p>', '<p id="antwort">')}<p style="block-size: 900px"></p>`,
  )
  const area = page.locator('.disclosure')
  await expect(area).not.toHaveAttribute('open')
  await page.getByRole('link').click()
  await expect(area).toHaveAttribute('open')
  // Browsers scroll by whole pixels: a part of one may stay outside.
  await expect(page.locator('#antwort')).toBeInViewport({ ratio: 0.95 })
  // The address that the link has left behind, opened anew: a reload may restore the old place instead.
  const address = page.url()
  await page.goto('about:blank')
  await page.goto(address)
  await expect(area).toHaveAttribute('open')
  await expect(page.locator('#antwort')).toBeInViewport({ ratio: 0.95 })

  const long =
    '<h3>Wer bezahlt die Dolmetscher:innen für Gebärdensprache bei einer Veranstaltung?</h3>'
  for (const sample of [
    disclosure('Was ist das?'),
    `<div class="accordion">${disclosure('<h3>Was ist das?</h3>')}</div>`,
    `<div class="accordion">${disclosure(long)}</div>`,
  ]) {
    await page.setViewportSize({ width: 390, height: 500 })
    await openWithStyles(
      page,
      `<main style="padding: 20px"><p><a href="#bereich">Zum Bereich</a></p><p style="block-size: 900px"></p>${sample.replace('<div class="disclosure-content">', '<div class="disclosure-content" id="bereich">')}<p style="block-size: 900px"></p></main>`,
    )
    await page.locator('a').click()
    await expect(area).toHaveAttribute('open')
    const title = page.locator('.disclosure-title')
    const lines = (await title.boundingBox())!.height
    await expect(title, `a title ${lines} px high`).toBeInViewport({ ratio: 0.95 })
    await expect(page.locator('#bereich p')).toBeInViewport({ ratio: 0.95 })
    if (sample.includes(long)) expect(lines, 'a title of three lines').toBeGreaterThan(100)
  }

  // Where one area is open at most, the link closes a long one above, and its own title still shows.
  const one = disclosure('<h3>Eins</h3>', 'name="fragen" open').replace(
    '<p>',
    '<p style="block-size: 1500px">',
  )
  const two = disclosure('<h3>Zwei</h3>', 'name="fragen"').replace(
    '<div class="disclosure-content">',
    '<div class="disclosure-content" id="bereich">',
  )
  await openWithStyles(
    page,
    `<main style="padding: 20px"><p><a href="#bereich">Zum Bereich</a></p><div class="accordion">${one}${two}</div><p style="block-size: 900px"></p></main>`,
  )
  await page.locator('a').click()
  await expect(area.nth(1)).toHaveAttribute('open')
  await expect(area.nth(0)).not.toHaveAttribute('open')
  await expect(page.locator('.disclosure-title').nth(1)).toBeInViewport({ ratio: 0.95 })
  await expect(page.locator('#bereich p')).toBeInViewport({ ratio: 0.95 })
}

/**
 * Checks the script that the page of the accordion prints for websites without Vue: when a long area above
 * closes, because only one may be open, the title that people have clicked stays in its place. First without
 * the script, where it leaves the window; at last near the top of a page, where nothing above is left to
 * scroll: there it moves up, but stays in the window.
 *
 * @param page - A page.
 */
export async function checkTitleStays(page: Page): Promise<void> {
  const [script] = samples('komponenten/accordion', 'js')
  await page.setViewportSize({ width: 600, height: 700 })
  for (const { helped, above } of [
    { helped: false, above: 800 },
    { helped: true, above: 800 },
    { helped: true, above: 0 },
  ]) {
    await openWithStyles(
      page,
      `<main style="padding: 24px"><p style="block-size: ${above}px"></p><div class="accordion">${[
        'Eins',
        'Zwei',
        'Drei',
      ]
        .map((title) =>
          disclosure(`<h2>${title}</h2>`, 'name="fragen"').replace(
            '<p>',
            '<p style="block-size: 1500px">',
          ),
        )
        .join('')}</div><p style="block-size: 2000px"></p></main>`,
    )
    if (helped) await page.addScriptTag({ content: script })
    const titles = page.locator('.disclosure-title')
    for (const way of ['a click', 'the keyboard']) {
      await titles.nth(0).click()
      await expect(page.locator('details').nth(0)).toHaveAttribute('open')
      // The second title in the middle of the window, a long area above it: once the script has finished
      // with the first one, which nobody leaves faster than a frame.
      await titles.nth(1).evaluate(async (title) => {
        for (let frame = 0; frame < 2; frame++) await new Promise(requestAnimationFrame)
        window.scrollBy(0, title.getBoundingClientRect().top - 300)
        ;(title as HTMLElement).focus({ preventScroll: true })
      })
      const place = async (): Promise<number> => (await titles.nth(1).boundingBox())!.y
      const before = await place()
      if (way === 'a click') await titles.nth(1).click()
      else await page.keyboard.press('Enter')
      await expect(page.locator('details').nth(1)).toHaveAttribute('open')
      await expect(page.locator('details').nth(0)).not.toHaveAttribute('open')
      await page.waitForTimeout(150)
      const moved = Math.abs((await place()) - before)
      if (!helped) expect(moved, `without the script, after ${way}`).toBeGreaterThan(700)
      else if (above) expect(moved, `after ${way}`).toBeLessThan(3)
      else {
        await expect(titles.nth(1), `at the top, after ${way}`).toBeInViewport({ ratio: 1 })
        expect(moved, `at the top, after ${way}`).toBeGreaterThan(100)
      }
    }
  }
}

/**
 * Checks the same script where something other than the page scrolls. In a dialog and in a column that scroll
 * by themselves the title stays in its place, and the page around them does not move. Where nothing can hold
 * it, as in a small dialog, it moves up and stays in view. Browsers treat a wrapper that only cuts off what is
 * too wide like a box that scrolls, but it does not: there the page does. What hides a part of its content
 * never scrolls, because nobody could scroll it back. And who presses Enter on a title out of sight sees it.
 *
 * @param page - A page.
 */
export async function checkTitleStaysInBoxes(page: Page): Promise<void> {
  const [script] = samples('komponenten/accordion', 'js')
  const space = (height: number): string => `<div style="block-size: ${height}px"></div>`
  const accordion = (first: number, second: number): string =>
    `<div class="accordion">${[first, second]
      .map((height, index) =>
        disclosure(`<h2>Titel ${index + 1}</h2>`, `name="fragen" ${index ? '' : 'open'}`).replace(
          '<p>',
          `<p style="block-size: ${height}px">`,
        ),
      )
      .join('')}</div>`
  const long = `${space(700)}${accordion(700, 700)}${space(700)}`
  const dialog = (content: string): string =>
    `${space(4000)}<dialog class="box" style="max-block-size: 500px; padding: 16px">${content}</dialog>`
  const column = (content: string): string =>
    `<div style="display: flex"><div class="box" style="position: sticky; top: 0; align-self: start; inline-size: 20rem; max-block-size: 100vh; padding: 16px; overflow-y: auto">${content}</div>${space(4000)}</div>`
  const inPage = (style: string, content: string): string =>
    `${space(1500)}<div class="box" style="padding: 16px; ${style}">${content}</div>${space(3000)}`
  const places = {
    'a dialog that scrolls': { body: dialog(long), stays: true, pageMoves: false },
    'a small dialog': { body: dialog(accordion(200, 80)), stays: false, pageMoves: false },
    'a dialog that scrolls from then on': {
      body: dialog(accordion(120, 700)),
      stays: false,
      pageMoves: false,
    },
    'a column that scrolls': { body: column(long), stays: true, pageMoves: false },
    'a short column that stays in view': {
      body: column(accordion(200, 80)),
      stays: false,
      pageMoves: false,
    },
    'a wrapper that cuts off what is too wide': {
      body: inPage('overflow-x: hidden', accordion(700, 700)),
      stays: true,
      pageMoves: true,
    },
    'a frame that hides what is too high, as in a slider': {
      body: inPage('overflow: hidden; block-size: 600px', `${space(300)}${accordion(300, 700)}`),
      stays: true,
      pageMoves: true,
    },
    'a title out of sight': {
      body: inPage('', accordion(700, 700)),
      stays: false,
      pageMoves: true,
    },
  }
  await page.setViewportSize({ width: 700, height: 700 })
  for (const [name, { body, stays, pageMoves }] of Object.entries(places)) {
    await openWithStyles(page, body)
    await page.addScriptTag({ content: script })
    const isAway = name === 'a title out of sight'
    // The second title in the middle of the window, or right above it, with the first area open.
    await page.evaluate((away) => {
      window.scrollTo(0, 1200)
      document.querySelector('dialog')?.showModal()
      const title = document.querySelectorAll<HTMLElement>('.disclosure-title')[1]
      const box = document.querySelector('.box')!
      const { overflowX, overflowY } = getComputedStyle(box)
      if (overflowY === 'hidden') box.scrollTop = box.scrollHeight
      const isScroller = overflowY === 'auto' && overflowX === 'auto'
      const scroller = isScroller ? box : document.scrollingElement!
      scroller.scrollBy(0, title.getBoundingClientRect().top - (away ? -100 : 300))
      title.focus({ preventScroll: true })
    }, isAway)
    const look = () =>
      page.evaluate(async () => {
        for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame)
        const [first, second] = document.querySelectorAll('details')
        return {
          top: second.getBoundingClientRect().top,
          page: window.scrollY,
          hidden: document.querySelector('.box')!.scrollTop,
          onlySecond: second.open && !first.open,
        }
      })
    const before = await look()
    if (isAway) await page.keyboard.press('Enter')
    else await page.locator('.disclosure-title').nth(1).click()
    const after = await look()
    expect(after.onlySecond, `${name}: the second area is the open one`).toBe(true)
    await expect(page.locator('.disclosure-title').nth(1), name).toBeInViewport({ ratio: 0.99 })
    if (stays) expect(Math.abs(after.top - before.top), `${name}: the title`).toBeLessThan(1.5)
    else expect(after.top, `${name}: the title moves`).not.toBeCloseTo(before.top, 0)
    if (pageMoves) expect(after.page, `${name}: the page`).not.toBe(before.page)
    else expect(after.page, `${name}: the page`).toBe(before.page)
    if (name.startsWith('a frame')) {
      expect(before.hidden, `${name}: it has moved before`).toBeGreaterThan(100)
      expect(after.hidden, `${name}: it moves no further`).toBe(before.hidden)
    }
  }
}

/**
 * Holds the Enter key on every kind of title that opens and closes something. Browsers do so with every repetition of the
 * key, up to 30 times a second, and much of the window flashes (2.3.1, D-112). With the script that the page of the
 * Disclosure prints, the first press alone counts, and so it does everywhere in the manual, which runs this script itself.
 *
 * @param page - A page.
 */
export async function checkHeldEnter(page: Page): Promise<void> {
  /** Holds a key on a title and counts how often that opens or closes. */
  const changes = async (title: Locator, key = 'Enter'): Promise<number> => {
    await title.focus()
    const watcher = await title.evaluateHandle((title) => {
      const seen = { count: 0 }
      new MutationObserver((records) => (seen.count += records.length)).observe(
        title.parentElement!,
        { attributeFilter: ['open'] },
      )
      return seen
    })
    for (let press = 0; press < 30; press++) {
      await page.keyboard.down(key)
      await page.waitForTimeout(15)
    }
    await page.keyboard.up(key)
    await page.waitForTimeout(100)
    return watcher.evaluate(({ count }) => count)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  const [script] = samples('komponenten/disclosure', 'js')
  const titles = ['disclosure', 'accordion', 'tree', 'navigation']
    .flatMap((name) => samples(`komponenten/${name}`, 'html'))
    .join('\n')
  await openWithStyles(page, titles)
  expect(
    await changes(page.locator('summary').first()),
    'without the script, so that this check would find a fault',
  ).toBeGreaterThan(20)
  expect(
    await changes(page.locator('summary').first(), 'Space'),
    'the space bar, which browsers answer when it is let go',
  ).toBe(1)
  await openWithStyles(page, `${titles}<script>${script}</script>`)
  const kinds = new Set<string>()
  for (const title of await page.locator('summary').all()) {
    // Those of a closed branch or menu show only once somebody has opened that.
    if (!(await title.isVisible())) continue
    const name = (await title.getAttribute('class'))!
    expect(await changes(title), `${name}: „${(await title.textContent())!.trim()}“`).toBe(1)
    kinds.add(name)
  }
  expect([...kinds].sort()).toEqual([
    'disclosure-title',
    'navigation-group-title',
    'navigation-menu-title',
    'tree-title',
  ])
  await page.goto('/komponenten/disclosure')
  await untilReady(page)
  await untilScriptsHaveRun(page)
  for (const title of [
    '.chapter-navigation .navigation-menu-title',
    '.page-outline .navigation-menu-title',
    'main .example-stage:not([inert]) .disclosure-title',
  ])
    expect(await changes(page.locator(title).first()), `the manual: ${title}`).toBe(1)
}

/**
 * Checks that paper shows an area that is closed on the screen, at its place below its title.
 *
 * @param page - A page.
 */
export async function checkClosedAreaOnPaper(page: Page): Promise<void> {
  await openWithStyles(page, `${disclosure()}<p id="below">Danach</p>`)
  await expect(page.locator('.disclosure-content p')).toBeHidden()
  await page.emulateMedia({ media: 'print' })
  const boxes = await page
    .locator('.disclosure-title, .disclosure-content p, #below')
    .evaluateAll((elements) =>
      elements.map((element) => {
        const { top, bottom, height } = element.getBoundingClientRect()
        return { top, bottom, height, shown: element.checkVisibility() }
      }),
    )
  await page.emulateMedia({ media: null })
  const [title, text, below] = boxes
  expect(text.shown, 'the text of the closed area shows').toBe(true)
  expect(text.height).toBeGreaterThan(15)
  expect(text.top).toBeGreaterThanOrEqual(title.bottom)
  expect(below.top).toBeGreaterThanOrEqual(text.bottom)
}
