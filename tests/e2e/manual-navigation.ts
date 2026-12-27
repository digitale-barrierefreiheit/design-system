/**
 * What the scripts of the manual do with its two navigations, the chapter navigation and „Auf dieser Seite“, and what
 * every engine does in a way of its own (docs/komponenten/navigation.md, D-084): after „Zurück“ the page is as people left
 * it, with the focus in the window even where the link that they had followed is not known any more, also after a link of
 * an example that the router leaves to the browser. A navigation that holds the focus stays open when the window gets
 * narrow, one that folds leaves the text in its place. The Tab key shows every entry of a list that scrolls on its own
 * whole, with its bar and its focus ring, and never stops at the list itself, and the lines at its edges leave no trace
 * where no entries follow. A title that opens or closes a menu above the text keeps its place, also without JavaScript,
 * and what people have opened before the scripts arrive stays open. A double click counts once. A section to which a link
 * from another website leads stays at the top of the window while the scripts of the page start, but a reload keeps the
 * place that somebody has reached below it. Chromium runs these checks in navigation.e2e.spec.ts, the engines of Firefox
 * and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Browser, type Locator, type Page } from '@playwright/test'

/**
 * Names the key that leads to the next link: in Safari the Tab key reaches links only with a setting of the
 * person, and together with the option key without it.
 *
 * @param page - A page of any engine.
 */
export const tabKey = (page: Page): string =>
  page.context().browser()?.browserType().name() === 'webkit' ? 'Alt+Tab' : 'Tab'

/**
 * Presses the Tab key and lets a timer of the browser pass, as every pause between two keys of a person does. The
 * engine of Safari brings what has the focus into view with such a timer. On a busy computer a key without any pause
 * can come before it; where that key leads into a long text, Safari then goes to the middle of this text (seen once in
 * 840 tries, WebKit 27.2).
 *
 * @param page - A page of any engine whose clock runs.
 * @param isBack - Whether to go back, with the shift key.
 */
export async function pressTab(page: Page, isBack = false): Promise<void> {
  await page.keyboard.press(`${isBack ? 'Shift+' : ''}${tabKey(page)}`)
  await page.evaluate(() => new Promise<void>((done) => setTimeout(() => done())))
}

/** Waits until the fonts are there and the page has been laid out with them. */
async function settled(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame)
  })
}

/**
 * Checks that an element has the focus and that the window shows all of it, now and a moment later: a script
 * that places the page last would take it out of sight again.
 *
 * @param element - The element.
 * @param name - What has happened before, for the message of the test.
 */
async function expectFocusInView(element: Locator, name: string): Promise<void> {
  for (const moment of ['at once', 'later']) {
    await expect(element, `${name}, ${moment}`).toBeFocused()
    await expect(element, `${name}, ${moment}`).toBeInViewport({ ratio: 0.95 })
    await element.page().waitForTimeout(200)
  }
}

/**
 * Checks that „Zurück“ leads people to the place and to the link from which they had left a page, also when
 * the link stands in a navigation that they had opened, and also on a page that had begun with a section;
 * that the Tab key goes on from there; and that „Vorwärts“ shows a heading in the window with the focus.
 *
 * @param page - A page.
 */
export async function checkReturn(page: Page): Promise<void> {
  const place = (): Promise<number> => page.evaluate(() => window.scrollY)
  for (const { name, width, address, link, menu } of [
    { name: 'a link in the text', width: 1440, link: 'main a[href*="/komponenten/disclosure"]' },
    { name: 'a link on a phone', width: 390, link: 'main a[href*="/komponenten/disclosure"]' },
    {
      name: 'an entry of the open menu',
      width: 390,
      link: '.chapter-navigation a[href*="/komponenten/segmented-button"]',
      menu: '.chapter-navigation',
    },
    {
      name: 'a link on a page that began with a section',
      width: 1440,
      address: '#verhalten',
      link: 'main a[href*="#name-rolle-und-zustand"]',
    },
  ] as { name: string; width: number; address?: string; link: string; menu?: string }[]) {
    for (const way of ['a click', 'the keyboard']) {
      const label = `${name}, left with ${way}`
      await page.setViewportSize({ width, height: 800 })
      await page.goto('about:blank')
      await page.goto(`/komponenten/navigation${address ?? ''}`)
      await settled(page)
      if (menu) await page.locator(`${menu} summary`).click()
      const origin = page.locator(link).first()
      await origin.scrollIntoViewIfNeeded()
      if (way === 'the keyboard') await origin.focus()
      const left = await place()
      expect(left, `${label}: the page was scrolled`).toBeGreaterThan(300)
      if (way === 'a click') await origin.click()
      else await page.keyboard.press('Enter')
      const heading = page.locator('main :is(h1, h2, h3):focus')
      await expect(heading, `${label}: the new page`).toBeInViewport()
      await expect(page, label).not.toHaveURL(/komponenten\/navigation/)

      await page.goBack()
      await expectFocusInView(origin, `${label}, „Zurück“`)
      expect(Math.abs((await place()) - left), `${label}: how far from the place`).toBeLessThan(3)
      if (menu) await expect(page.locator(`${menu} details`), label).toHaveAttribute('open')

      await page.keyboard.press(tabKey(page))
      const next = page.locator(':focus')
      await expect(next, `${label}: the next stop`).toBeInViewport()
      expect(
        await origin.evaluate(
          (element) =>
            !!(
              element.compareDocumentPosition(document.activeElement!) &
              Node.DOCUMENT_POSITION_FOLLOWING
            ),
        ),
        `${label}: the Tab key goes on after the link`,
      ).toBe(true)

      await page.goForward()
      await expect(page, label).not.toHaveURL(/komponenten\/navigation/)
      await expect(heading, `${label}: „Vorwärts“`).toBeInViewport()
    }
  }
}

/**
 * Reads what has the focus and how much of it the window shows.
 *
 * @param page - A page.
 * @returns The name of the element; the page itself counts as out of view.
 */
const focused = (page: Page): Promise<{ name: string; inView: 'whole' | 'in part' | 'no' }> =>
  page.evaluate(() => {
    const element = document.activeElement!
    const { top, bottom } = element.getBoundingClientRect()
    const isSeen = element !== document.body && bottom > 0 && top < window.innerHeight
    const isWhole = top >= 0 && bottom <= window.innerHeight
    return { name: element.localName, inView: !isSeen ? 'no' : isWhole ? 'whole' : 'in part' }
  })

/**
 * Checks the way back where the link that people had followed is out of sight at first or not known any more.
 * An entry far up in a list that scrolls on its own has the focus again, in view. After a reload in between
 * the focus stands on a text in the window: on a heading where one shows whole, else on another whole text,
 * also inside a long code sample; inside an example that is higher than the window on the example. The Tab
 * key goes on from there.
 *
 * @param page - A page.
 */
export async function checkReturnWithoutLink(page: Page): Promise<void> {
  const entry = page.locator('.chapter-navigation a[href$="/marke/logo"]')
  /** Opens the page, scrolls to a place in it and leaves it by an entry of the chapter navigation. */
  const leave = async (height: number, target: Locator, top: number): Promise<number> => {
    await page.setViewportSize({ width: 1440, height })
    await page.goto('about:blank')
    await page.goto('/komponenten/navigation')
    await settled(page)
    const left = await target.evaluate((element, top) => {
      const by = element.getBoundingClientRect().top - top
      window.scrollBy({ top: by, behavior: 'instant' })
      return window.scrollY
    }, top)
    expect(left).toBeGreaterThan(300)
    await entry.evaluate((link: HTMLElement) => {
      link.closest('details')!.scrollTop = 0
      link.focus({ preventScroll: true })
    })
    await page.keyboard.press('Enter')
    await expect(page.locator('main h1:focus')).toBeInViewport()
    await expect(page).toHaveURL(/marke\/logo/)
    return left
  }
  const place = (): Promise<number> => page.evaluate(() => window.scrollY)

  const section = page.locator('main h2#barrierefreiheit')
  const left = await leave(600, section, -300)
  await page.goBack()
  await expectFocusInView(entry, 'an entry far up in the list, „Zurück“')
  expect(Math.abs((await place()) - left)).toBeLessThan(3)

  const sample = page
    .locator('main .code-sample')
    .filter({ hasText: 'aria-label="Kapitel"' })
    .first()
  const example = page
    .locator('main figure.example')
    .filter({ has: page.locator('[aria-label^="Beispiel: Kapitel"]') })
    .first()
  for (const { name, height, target, top, expected } of [
    {
      name: 'a heading in view',
      height: 600,
      target: section,
      top: 200,
      expected: ['h2', 'whole'],
    },
    {
      name: 'a heading that only just shows',
      height: 600,
      target: section,
      top: 570,
      expected: ['', 'whole'],
    },
    {
      name: 'inside a code sample',
      height: 240,
      target: sample,
      top: -120,
      expected: ['span', 'whole'],
    },
    {
      name: 'inside an example',
      height: 160,
      target: example,
      top: -40,
      expected: ['figure', 'in part'],
    },
  ]) {
    const left = await leave(height, target, top)
    await page.reload()
    await settled(page)
    await page.goBack()
    await expect(page).toHaveURL(/komponenten\/navigation/)
    await expect.poll(async () => (await focused(page)).inView, name).toBe(expected[1])
    await page.waitForTimeout(200)
    const { name: element, inView } = await focused(page)
    expect(inView, `${name}, later`).toBe(expected[1])
    if (expected[0]) expect(element, name).toBe(expected[0])
    else expect(element, name).not.toBe('h2')
    expect(Math.abs((await place()) - left), `${name}: how far from the place`).toBeLessThan(3)

    const text = await page.evaluateHandle(() => document.activeElement!)
    await page.keyboard.press(tabKey(page))
    await expect.poll(async () => (await focused(page)).inView, `${name}: next stop`).not.toBe('no')
    expect(
      await text.evaluate(
        (text) =>
          !!(
            text.compareDocumentPosition(document.activeElement!) & Node.DOCUMENT_POSITION_FOLLOWING
          ),
      ),
      `${name}: the Tab key goes on after the text`,
    ).toBe(true)
  }
}

/**
 * Checks „Zurück“ on the page of the Tabs. In a narrow column the names of its example are links, which the
 * browser follows without the router: people come back to the name and to its place, not to the top of the page.
 * In a wide window a chosen name stands in the address: whoever leaves the page at its very top by a link comes
 * back there, not to the section of that address.
 *
 * @param page - A page.
 */
export async function checkReturnToExample(page: Page): Promise<void> {
  const place = (): Promise<number> => page.evaluate(() => window.scrollY)
  const open = async (width: number, height: number): Promise<void> => {
    await page.setViewportSize({ width, height })
    await page.goto('about:blank')
    await page.goto('/komponenten/tabs')
    await settled(page)
  }

  const name = page.locator('.vp-raw a[href="#anleitung-android"]')
  const section = page.locator('#anleitung-android')
  for (const way of ['a click', 'the keyboard']) {
    await open(390, 844)
    const left = await name.evaluate((link) => {
      const by = link.getBoundingClientRect().top - 300
      window.scrollBy({ top: by, behavior: 'instant' })
      return window.scrollY
    })
    expect(left, `${way}: the page was scrolled`).toBeGreaterThan(300)
    if (way === 'a click') await name.click()
    else {
      await name.focus()
      await page.keyboard.press('Enter')
    }
    await expect(page, way).toHaveURL(/#anleitung-android$/)
    await expect.poll(place, `${way}: the section`).toBeGreaterThan(left + 50)
    await expect(section, way).toBeInViewport()

    await page.goBack()
    await expect(page, way).not.toHaveURL(/#/)
    await expectFocusInView(name, `a name in a narrow column, ${way}, „Zurück“`)
    expect(Math.abs((await place()) - left), `${way}: how far from the place`).toBeLessThan(3)

    await page.goForward()
    await expect(page, way).toHaveURL(/#anleitung-android$/)
    await expect(section, `${way}, „Vorwärts“`).toBeInViewport()
  }

  // High enough for the names of the first example without scrolling.
  await open(1280, 1200)
  await page.locator('#kontrast-ipad-tab').click()
  await expect(page).toHaveURL(/#kontrast-ipad$/)
  expect(await place(), 'the top of the page').toBe(0)
  const link = page
    .getByRole('navigation', { name: 'Auf dieser Seite', exact: true })
    .getByRole('link', { name: 'Zustände', exact: true })
  await link.click()
  await expect(page).toHaveURL(/#zustande$/)
  await expect.poll(place).toBeGreaterThan(300)
  await page.goBack()
  await expect(page).toHaveURL(/#kontrast-ipad$/)
  await expectFocusInView(link, 'a chosen name at the top of the page, „Zurück“')
  expect(await place(), 'the top of the page again').toBe(0)
}

/**
 * Checks two steps back, the second before the page of the first has arrived: they lead to the place of the
 * second one, with the focus in the window.
 *
 * @param page - A page.
 */
export async function checkTwoQuickReturns(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1440, height: 800 })
  await page.goto('/komponenten/card')
  await settled(page)
  const places: number[] = []
  for (const address of ['/komponenten/button', '/komponenten/link']) {
    const link = page.locator(`main a[href$="${address}"]`).last()
    // First, because WebKit scrolls to a new focus only a moment later.
    await link.scrollIntoViewIfNeeded()
    await link.focus()
    places.push(await page.evaluate(() => window.scrollY))
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(new RegExp(`${address}$`))
    await expect(page.locator('main h1:focus')).toBeInViewport()
  }
  expect(places[0], 'the first page was scrolled').toBeGreaterThan(1000)
  // After a reload the browser has to fetch both pages again, and each takes a moment.
  await page.reload()
  await settled(page)
  await page.route(/\/assets\/.*\.js(\?.*)?$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 350))
    await route.continue()
  })
  await page.evaluate(() => {
    history.back()
    setTimeout(() => history.back(), 120)
  })
  await expect(page).toHaveURL(/komponenten\/card$/)
  await expect(page.locator('main h1')).toHaveText('Card')
  await expect.poll(async () => (await focused(page)).inView).toBe('whole')
  await page.waitForTimeout(300)
  expect((await focused(page)).inView, 'later').toBe('whole')
  expect(Math.abs((await page.evaluate(() => window.scrollY)) - places[0])).toBeLessThan(3)
}

/**
 * Checks that a navigation beside the content stays open while it holds the focus when the window gets as
 * narrow as at 200 % zoom, and shows the entry with the focus; and that the one without the focus folds.
 *
 * @param page - A page.
 */
export async function checkWidthChange(page: Page): Promise<void> {
  const navigation = (name: string): Locator =>
    page.getByRole('navigation', { name, exact: true, includeHidden: true })
  const wide = { width: 1440, height: 900 }
  const zoomed = { width: 720, height: 450 }
  await page.setViewportSize(wide)
  await page.goto('/komponenten/navigation')
  await settled(page)
  for (const [holder, entry, other] of [
    ['Kapitel', 'Typografie', 'Auf dieser Seite'],
    ['Kapitel', 'Switch', 'Auf dieser Seite'],
    ['Auf dieser Seite', 'Varianten', 'Kapitel'],
  ]) {
    const link = navigation(holder).getByRole('link', { name: entry, exact: true })
    await link.focus()
    await page.setViewportSize(zoomed)
    await expect(navigation(holder).locator('summary')).toBeVisible()
    await expectFocusInView(link, `„${entry}“ at 200 %`)
    await expect(navigation(other).locator('details')).not.toHaveAttribute('open')
    await page.setViewportSize(wide)
    await expect(navigation(holder).locator('summary')).toBeHidden()
    await expectFocusInView(link, `„${entry}“ at 100 % again`)
    await expect(navigation(other).locator('details')).toHaveAttribute('open')
  }
  // Without the focus inside, both fold.
  await page.locator('main a').first().focus()
  await page.setViewportSize(zoomed)
  for (const name of ['Kapitel', 'Auf dieser Seite'])
    await expect(navigation(name).locator('details')).not.toHaveAttribute('open')
}

/**
 * Checks that people who make the window wider or narrower keep their place on a page of sections and bands, such
 * as the start page, in the sizes of two phones: the margin of `.page-content` and the distance of `.section` grow
 * at 40 rem in one value that measures the width itself, because browsers give up the place as soon as a padding
 * around the text changes with the window. The entry that they read stands at the top of the window, since the
 * lines above it get longer or shorter. WebKit holds no place while the window changes its width.
 *
 * @param page - A page of an engine other than WebKit.
 */
export async function checkPlaceInSections(page: Page): Promise<void> {
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [430, 932],
    [932, 430],
  ])
    // One entry on the band, one in a section: each the first of its row where two stand side by side.
    for (const place of [
      '.band .entry-list > div:nth-child(3)',
      'section.section .entry-list > div:nth-child(5)',
    ]) {
      await page.setViewportSize({ width, height })
      await page.goto('/')
      await settled(page)
      const entry = page.locator(`main ${place} dt`).first()
      const top = async (): Promise<number> => (await entry.boundingBox())!.y
      await page.mouse.click(width / 2, 20)
      await page.mouse.wheel(0, (await top()) - 6)
      await expect.poll(top).toBeCloseTo(6, -1)
      const before = await top()
      await page.setViewportSize({ width: height, height: width })
      await settled(page)
      const moved = Math.abs((await top()) - before)
      expect(moved, `${place}, from ${width} to ${height} px`).toBeLessThan(5)
    }
}

/**
 * Checks that people who turn a tablet keep their place in the text: the navigations that fold or unfold
 * then do not push it away. Chromium and Firefox hold the place to the pixel, because nothing around the text
 * changes its padding, margin or width with the window; WebKit does not hold it, and the heading moves there
 * as far as the lines above it get longer or shorter.
 *
 * @param page - A page.
 */
export async function checkPlaceWhenTurned(page: Page): Promise<void> {
  const holdsPlace = page.context().browser()?.browserType().name() !== 'webkit'
  const heading = page.locator('main h2').nth(2)
  const top = async (): Promise<number> => (await heading.boundingBox())!.y
  for (const [long, short] of [
    [1180, 820],
    [1366, 1024],
  ])
    for (const [width, height] of [
      [long, short],
      [short, long],
    ]) {
      await page.setViewportSize({ width, height })
      await page.goto('/komponenten/button')
      await settled(page)
      // A person has used the page: Chromium lays it out at another moment then.
      await page.mouse.click(width / 2, 20)
      await page.mouse.wheel(0, (await top()) - 120)
      await expect.poll(top).toBeCloseTo(120, -1)
      const before = await top()
      await page.setViewportSize({ width: height, height: width })
      await settled(page)
      const moved = Math.abs((await top()) - before)
      expect(moved, `from ${width} to ${height} px`).toBeLessThan(holdsPlace ? 5 : 400)
    }
}

/**
 * Walks with the Tab key through both navigations beside the content, forwards and backwards, in a window so
 * low that both lists scroll on their own: each entry shows whole there, with its bar and its focus ring, and no key
 * stops at the list itself. The list clips what lies outside its padding, also at its sides (`navigation-beside` in the
 * CSS package).
 *
 * @param page - A page.
 */
export async function checkWholeEntries(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1440, height: 500 })
  await page.goto('/komponenten/toggle-button')
  await settled(page)
  const key = tabKey(page)
  for (const column of ['.chapter-navigation', '.page-outline']) {
    const entries = page.locator(`${column} a`)
    const count = await entries.count()
    expect(count).toBeGreaterThan(10)
    expect(
      await page.locator(`${column} > details`).evaluate((list) => list.scrollHeight > 600),
      `${column} scrolls on its own`,
    ).toBe(true)
    for (const [way, press, first] of [
      ['forwards', key, 0],
      ['backwards', `Shift+${key}`, count - 1],
    ] as const) {
      await entries.nth(first).focus()
      if (way === 'forwards') {
        // Firefox makes every box that scrolls a stop, without a name.
        await page.keyboard.press(`Shift+${key}`)
        await expect(page.locator(`${column} > details`), `${column}: a stop`).not.toBeFocused()
        await entries.nth(first).focus()
      }
      for (let step = 0; step < count; step++) {
        const entry = await page.evaluate(async (column) => {
          for (let frame = 0; frame < 2; frame++) await new Promise(requestAnimationFrame)
          const focused = document.activeElement!
          const ring = focused.getBoundingClientRect()
          const list = focused.closest(`${column} > details`)?.getBoundingClientRect()
          // The ring lies up to 6 px outside the entry (D-021).
          return {
            words: focused.textContent!.trim(),
            above: list ? Math.max(list.top, 0) - (ring.top - 6) : NaN,
            below: list ? ring.bottom + 6 - Math.min(list.bottom, window.innerHeight) : NaN,
            before: list ? list.left - (ring.left - 6) : NaN,
            after: list ? ring.right + 6 - list.right : NaN,
          }
        }, column)
        const label = `${column}, ${way}, „${entry.words}“`
        expect(entry.above, `${label}: cut at the top`).toBeLessThan(1)
        expect(entry.below, `${label}: cut at the bottom`).toBeLessThan(1)
        expect(entry.before, `${label}: cut at its start`).toBeLessThanOrEqual(0)
        expect(entry.after, `${label}: cut at its end`).toBeLessThanOrEqual(0)
        if (step < count - 1) await page.keyboard.press(press)
      }
    }
  }
}

/**
 * Clicks an entry that the lower or the upper edge of the window cuts off, in both navigations beside the
 * content. A mouse gives an entry the focus as its button goes down: if the script brought the entry into view
 * then, it would slip away under the pointer, and the click would reach no link.
 *
 * @param page - A page.
 */
export async function checkCutOffEntries(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1440, height: 500 })
  for (const column of ['.chapter-navigation', '.page-outline'])
    for (const edge of ['lower', 'upper'] as const)
      for (const inView of [6, 24]) {
        const label = `${column}, ${inView} px in view at the ${edge} edge`
        await page.goto('/komponenten/toggle-button')
        await settled(page)
        const { x, y, href, isThere } = await page.evaluate(
          ([column, edge, inView]) => {
            const list = document.querySelector(`${column} > details`)!
            // Far enough from the end of the list that it can scroll there.
            const entry = [...list.querySelectorAll('a')].at(edge === 'lower' ? -4 : 3)!
            const seen = list.getBoundingClientRect()
            const top = Math.max(seen.top, 0)
            const bottom = Math.min(seen.bottom, innerHeight)
            const box = entry.getBoundingClientRect()
            list.scrollTop +=
              edge === 'lower' ? box.top + inView - bottom : box.bottom - inView - top
            const x = box.left + 20
            const y = edge === 'lower' ? bottom - inView / 2 : top + inView / 2
            const isThere = entry.contains(document.elementFromPoint(x, y))
            return { x, y, href: entry.href, isThere }
          },
          [column, edge, inView] as const,
        )
        expect(isThere, `${label}: under the pointer`).toBe(true)
        await page.mouse.move(x, y)
        await page.mouse.down()
        // As long as a hand takes: what the script does as the focus arrives has happened by then.
        await page.evaluate(() => new Promise((done) => setTimeout(done, 80)))
        await page.mouse.up()
        await expect.poll(() => page.evaluate(() => location.href), label).toBe(href)
      }
}

/** What people see after they have opened or closed the area of a title. */
interface Pressed {
  /** How far the title has moved, in px. */
  moved: number
  /** How often the area has changed its height. */
  changes: number
  /** Whether the area is open now. */
  open: boolean
}

/**
 * Opens or closes the area of a title and measures how far it moves in the frames after that.
 *
 * @param title - The title of a menu.
 * @param by - A click, or the Enter key.
 */
async function press(title: Locator, by: 'click' | 'Enter'): Promise<Pressed> {
  const page = title.page()
  if (by === 'Enter')
    await title.evaluate((title: HTMLElement) => title.focus({ preventScroll: true }))
  const box = (await title.boundingBox())!
  // Watches before the press comes. An observer sees the layout of each frame right before the browser paints it, as
  // people see it. In between a script would measure a layout that nobody sees.
  const watcher = await title.evaluateHandle(async (title) => {
    const start = title.getBoundingClientRect().top
    const seen = { moved: 0, changes: -1 }
    const look = (): void => {
      seen.moved = Math.max(seen.moved, Math.abs(title.getBoundingClientRect().top - start))
    }
    let isReady = (): void => {}
    const ready = new Promise<void>((done) => (isReady = done))
    const observer = new ResizeObserver(() => {
      look()
      // An observer reports once as it begins.
      seen.changes++
      isReady()
    })
    observer.observe(title.parentElement!)
    await ready
    return { seen, look, observer }
  })
  if (by === 'Enter') await page.keyboard.press('Enter')
  else await page.mouse.click(box.x + 40, box.y + box.height / 2)
  return title.evaluate(async (title, { seen, look, observer }) => {
    for (let frame = 0; frame < 8; frame++) {
      await new Promise((done) => requestAnimationFrame(() => setTimeout(done)))
      // Once the area has changed its height, nothing is left to do for the script of the page.
      if (seen.changes > 0) look()
    }
    observer.disconnect()
    return { ...seen, open: (title.parentElement as HTMLDetailsElement).open }
  }, watcher)
}

/**
 * Presses a title and checks that it opens or closes its area, once, and stays where it is.
 *
 * @param title - The title of a menu.
 * @param label - What the message of the test says about it.
 * @param by - A click, or the Enter key.
 */
async function expectInPlace(title: Locator, label: string, by: 'click' | 'Enter'): Promise<void> {
  const before = await title.evaluate((title) => (title.parentElement as HTMLDetailsElement).open)
  const { moved, changes, open } = await press(title, by)
  expect(open, label).toBe(!before)
  expect(changes, `${label}: heights of its area`).toBe(1)
  expect(moved, `${label}: how far it has moved`).toBeLessThan(1)
}

/**
 * Finds the titles that stand above the text in a narrow window: those of „Kapitel“ and of „Auf dieser Seite“.
 *
 * @param page - A page in a narrow window.
 * @returns Both titles, the lower one first.
 */
const titlesAboveText = (page: Page): Locator[] =>
  [1, 0].map((index) => page.locator('.navigation-menu-title').nth(index))

/**
 * Scrolls the page until a title stands at a place of the window.
 *
 * @param title - The title.
 * @param place - How far below the upper edge of the window, in px.
 */
const scrollTo = (title: Locator, place: number): Promise<void> =>
  title.evaluate((title, place) => {
    const top = title.getBoundingClientRect().top + scrollY - place
    window.scrollTo({ top, behavior: 'instant' })
  }, place)

/**
 * Opens and closes „Kapitel“ and „Auf dieser Seite“ in windows so narrow that they stand above the text, with the logo in
 * view and out of it: a title stays where it is. Browsers would hold the text below it otherwise, so that the list
 * opened above the window, and its title was gone, with the focus of whoever had pressed the Enter key.
 *
 * @param page - A page.
 */
export async function checkTitlesAboveText(page: Page): Promise<void> {
  for (const [width, height] of [
    [390, 844],
    [640, 512],
    // „Kapitel“ stands beside the text here, „Auf dieser Seite“ above it.
    [1100, 800],
  ]) {
    await page.setViewportSize({ width, height })
    await page.goto('/komponenten/notice')
    await settled(page)
    for (const title of titlesAboveText(page)) {
      if (!(await title.isVisible())) continue
      const name = (await title.textContent())!.trim()
      for (const [place, by, times] of [
        [2, 'click'],
        [2, 'Enter'],
        [height / 2, 'click'],
      ] as const)
        for (const state of ['opened', 'closed']) {
          await scrollTo(title, place)
          await settled(page)
          const label = `${width} px wide, „${name}“ at ${place} px, ${state} by ${by}`
          await expectInPlace(title, label, by)
        }
    }
  }
  // Safari goes on holding what it has chosen before, also while a page forbids that. It chooses when something changes,
  // such as a title under a pointer that arrives: so a list that a script had opened, as after „Zurück“, moved its title
  // with the first click on a page, each time. Every try needs a page that no pointer has reached yet.
  const browser = page.context().browser()!
  const viewport = { width: 390, height: 844 }
  const moved: string[] = []
  for (const index of [0, 1, 0, 1]) {
    const fresh = await browser.newPage({ baseURL: new URL(page.url()).origin, viewport })
    await fresh.goto('/komponenten/notice')
    await settled(fresh)
    const title = titlesAboveText(fresh)[index]
    await title.evaluate((title) => ((title.parentElement as HTMLDetailsElement).open = true))
    await scrollTo(title, 2)
    await settled(fresh)
    const before = (await title.boundingBox())!
    await fresh.mouse.click(before.x + 40, before.y + before.height / 2)
    await fresh.waitForTimeout(80)
    expect(await title.evaluate((title) => title.parentElement!.hasAttribute('open'))).toBe(false)
    const by = Math.round((await title.boundingBox())!.y - before.y)
    if (by) moved.push(`title ${index}: ${by} px`)
    await fresh.close()
  }
  expect(moved, 'titles that close a list with the first click on a page').toEqual([])
}

/**
 * Does the same without JavaScript, where the browser alone holds the title (`overflow-anchor` in manual.css).
 *
 * @param browser - The browser.
 * @param baseURL - The address of the manual.
 */
export async function checkTitlesWithoutScript(browser: Browser, baseURL?: string): Promise<void> {
  const viewport = { width: 390, height: 844 }
  const page = await browser.newPage({ baseURL, viewport, javaScriptEnabled: false })
  await page.goto('/komponenten/notice')
  const isOpen = (title: Locator): Promise<boolean> =>
    title.evaluate((title) => title.parentElement!.hasAttribute('open'))
  for (const title of titlesAboveText(page))
    for (const place of [2, 2, 400, 400]) {
      await scrollTo(title, place)
      await page.waitForTimeout(100)
      const [before, wasOpen] = [(await title.boundingBox())!, await isOpen(title)]
      await page.mouse.click(before.x + 40, before.y + before.height / 2)
      await page.waitForTimeout(100)
      const label = `„${(await title.textContent())!.trim()}“ at ${place} px`
      expect(await isOpen(title), label).toBe(!wasOpen)
      expect(Math.abs((await title.boundingBox())!.y - before.y), label).toBeLessThan(1)
    }
  await page.close()
}

/**
 * Uses both menus of a phone before the scripts of the page have arrived: what people have opened stays open once they
 * run, and the focus stays where it is.
 *
 * @param page - A page.
 */
export async function checkMenuBeforeScripts(page: Page): Promise<void> {
  await page.setViewportSize({ width: 390, height: 900 })
  for (const used of ['Kapitel', 'Auf dieser Seite']) {
    let release = (): void => {}
    const released = new Promise<void>((done) => (release = done))
    await page.route(/\/assets\/.*\.js$/, async (route) => {
      await released
      await route.continue()
    })
    await page.goto('/komponenten/notice', { waitUntil: 'commit' })
    await page.locator('.manual-footer').waitFor()
    const menu = (name: string): Locator =>
      page.locator(`nav[aria-label="${name}"] > .navigation-menu`)
    await menu(used).locator('.navigation-menu-title').click()
    const link = menu(used).getByRole('link').nth(3)
    await link.focus()
    release()
    await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
    await settled(page)
    for (const name of ['Kapitel', 'Auf dieser Seite']) {
      const label = `„${name}“, after somebody has opened „${used}“`
      if (name === used) await expect(menu(name), label).toHaveAttribute('open')
      else await expect(menu(name), label).not.toHaveAttribute('open')
    }
    await expect(link, `an entry of „${used}“`).toBeFocused()
    await page.unroute(/\/assets\/.*\.js$/)
  }
}

/**
 * Clicks a link of the chapter navigation twice, at the top of a page and while people read. A new page begins at its top,
 * where the column stands lower: the second click of a double click counted for another link there. The list itself stays
 * where it is while the link is in view, or the second click would miss it at the top of a page, too.
 *
 * @param page - A page.
 */
export async function checkDoubleClick(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1440, height: 900 })
  const list = page.locator('.chapter-navigation .navigation-menu')
  const heading = page.locator('main h1')
  /** Names a link of the list that shows whole, counted from the last one. */
  const linkInView = (index: number): Promise<string> =>
    list.evaluate((list, index) => {
      const bottom = Math.min(list.getBoundingClientRect().bottom, innerHeight)
      const links = [...list.querySelectorAll('a')]
      return links.filter((link) => link.getBoundingClientRect().bottom < bottom).at(index)!
        .textContent!
    }, index)
  /**
   * Clicks twice at one place, the second time a moment after the page has changed, or at once without a moment.
   *
   * @returns Whether the second click came within the half second in which the list answers none. The page itself takes the
   *   time and waits: on a busy computer a test would come too late.
   */
  const clickTwice = async (x: number, y: number, pause: number): Promise<boolean> => {
    const times = await page.evaluateHandle(() => {
      const times = { changed: Infinity, clicked: 0 }
      const heading = () => document.querySelector('main h1')?.textContent
      const before = heading()
      new MutationObserver(() => {
        if (heading() !== before) times.changed = Math.min(times.changed, performance.now())
      }).observe(document.body, { childList: true, characterData: true, subtree: true })
      window.addEventListener('click', () => (times.clicked = performance.now()), true)
      return times
    })
    await page.mouse.click(x, y)
    if (pause)
      await page.waitForFunction(([{ changed }, pause]) => performance.now() - changed >= pause, [
        times,
        pause,
      ] as const)
    await page.mouse.click(x, y)
    return times.evaluate(({ changed, clicked }) => clicked - changed < 450)
  }
  for (const scrolled of [0, 900])
    for (const pause of [0, 120, 300]) {
      const label = `scrolled by ${scrolled} px, ${pause} ms`
      let isInTime = false
      for (let turn = 0; turn < 10 && !isInTime; turn++) {
        await page.goto('/komponenten/notice')
        await settled(page)
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), scrolled)
        await settled(page)
        // At the top of a page the last one, for whose page the list used to move on. While people read, one in the middle:
        // on the new page the list goes on below that place, so another link stands there.
        const name = await linkInView(scrolled ? -8 : -1)
        const link = list.getByRole('link', { name, exact: true })
        const place = await list.evaluate((list) => list.scrollTop)
        const { x, y, height } = (await link.boundingBox())!
        isInTime = await clickTwice(x + 40, y + height / 2, pause)
        if (!isInTime) continue
        await page.waitForTimeout(600)
        await expect(heading, label).toHaveText(name)
        if (!scrolled) expect(await list.evaluate((list) => list.scrollTop), label).toBe(place)
      }
      expect(isInTime, `${label}, a second click in time`).toBe(true)
    }
  // Later a click counts again.
  await list.getByRole('link', { name: 'Card' }).click()
  await expect(heading).toHaveText('Card')
  // A list that somebody has scrolled stays there, also in the middle of an entry.
  const place = (): Promise<number> => list.evaluate((list) => list.scrollTop)
  const before = await place()
  await page.mouse.wheel(0, 70)
  await expect.poll(place).toBe(before + 70)
  await page.waitForTimeout(600)
  await list.getByRole('link', { name: 'Tabs', exact: true }).click()
  await expect(heading).toHaveText('Tabs')
  await settled(page)
  expect(await place(), 'a list that somebody has scrolled').toBe(before + 70)
}

/**
 * Opens the page of the last chapter entry in a low window. At its top the navigation begins below the header
 * and reaches below the window, so its last entries only come into view because the list has room at its end
 * (`--dbf-list-room`, `navigation-beside` in the CSS package).
 *
 * @param page - A page.
 */
export async function checkLastEntry(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 640 })
  await page.goto('/')
  const last = page.locator('.chapter-navigation .navigation-list a').last()
  await page.goto((await last.getAttribute('href'))!)
  await settled(page)
  await expect(last).toHaveAttribute('aria-current', 'page')
  await expect(last).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => window.scrollY), 'the page has not moved').toBe(0)
}

/**
 * Checks that the lines at the edges of both navigations, which say that more entries follow, leave no trace
 * where none do, wherever an edge falls between two pixels: on screens with 1, 1.25, 1.5 and 2 pixels for
 * each CSS px, in a window of an even and of an odd width. Browsers round a line and the cover that hides it
 * differently there: on 2026-12-23 „Auf dieser Seite“ had a faint line along its lower edge at 125 and 150 %,
 * in WebKit also at 100 and 200 %, and a dot at each corner in a window of an odd width.
 *
 * @param browser - The browser.
 * @param baseURL - The address of the manual.
 */
export async function checkEdgeLines(browser: Browser, baseURL?: string): Promise<void> {
  const traces: string[] = []
  let looked = 0
  for (const deviceScaleFactor of [1, 1.25, 1.5, 2]) {
    for (const width of [1440, 1441]) {
      const page = await browser.newPage({
        baseURL,
        deviceScaleFactor,
        viewport: { width, height: 1000 },
      })
      await page.goto('/komponenten/')
      await settled(page)
      for (const [shift, place] of [
        [0, 'start'],
        [0.25, 'end'],
        [0.5, 'start'],
        [0.75, 'end'],
      ] as const) {
        const edges = await page.evaluate(
          async ({ shift, place }) => {
            document.querySelector<HTMLElement>('.manual-body')!.style.marginBlockStart =
              `${shift}px`
            const boxes = ['.chapter-navigation', '.page-outline'].map((navigation) =>
              document.querySelector(`${navigation} > .navigation-menu`)!,
            )
            boxes[0].scrollTop = place === 'start' ? 0 : boxes[0].scrollHeight
            for (let frame = 0; frame < 2; frame++) await new Promise(requestAnimationFrame)
            return boxes.flatMap((box) => {
              const { left, right, top, bottom } = box.getBoundingClientRect()
              const name = box.closest('nav')!.getAttribute('aria-label')
              const rest = box.scrollHeight - box.clientHeight - box.scrollTop
              return [
                { name: `${name}, top`, left, right, y: top, more: box.scrollTop > 0 },
                { name: `${name}, bottom`, left, right, y: bottom, more: rest > 1 },
              ].filter(({ more }) => !more)
            })
          },
          { shift, place },
        )
        const data = (await page.screenshot()).toString('base64')
        const found = await page.evaluate(
          async ({ data, edges, scale }) => {
            const picture = await fetch(`data:image/png;base64,${data}`)
            const bitmap = await createImageBitmap(await picture.blob())
            const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
            context.drawImage(bitmap, 0, 0)
            return edges.flatMap(({ name, left, right, y }) => {
              const start = Math.round((left - 2) * scale)
              const end = Math.round((right + 2) * scale)
              const above = Math.round((y - 4) * scale)
              const rows = Math.round(8 * scale)
              const { data: pixels } = context.getImageData(start, above, end - start, rows)
              const isPage = (index: number) =>
                [0, 1, 2].every((channel) => pixels[index + channel] === pixels[channel])
              let odd = 0
              for (let index = 0; index < pixels.length; index += 4) if (!isPage(index)) odd += 1
              return odd ? [`${name}: ${odd} pixels`] : []
            })
          },
          { data, edges, scale: deviceScaleFactor },
        )
        looked += edges.length
        const where = `at ${deviceScaleFactor * 100} %, ${width} px wide, ${shift} px lower`
        traces.push(...found.map((trace) => `${trace} ${where}`))
      }
      await page.close()
    }
  }
  expect(looked, 'edges without more entries').toBeGreaterThan(90)
  expect(traces).toEqual([])
}

/**
 * Checks that a link from another website shows the heading of its section at the top of the window although the
 * scripts of the page make something above it lower while they start: the box in the picture of a Selection List. The
 * engine of Safari does not hold the place of a section there (docs/.vitepress/theme/Layout.vue).
 *
 * @param page - A page.
 */
export async function checkSectionAtStart(page: Page): Promise<void> {
  for (const width of [390, 360]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('about:blank')
    await page.goto('/komponenten/selection-list#verhalten')
    await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
    const lower = () =>
      page.locator('.selection-list-scrolling > .field-choices').evaluate((box) => {
        const height = box.getBoundingClientRect().height
        const { style } = box as HTMLElement
        const set = style.getPropertyValue('--dbf-selection-list-height')
        style.removeProperty('--dbf-selection-list-height')
        const before = box.getBoundingClientRect().height
        style.setProperty('--dbf-selection-list-height', set)
        return before - height
      })
    expect(await lower(), `the box gets lower at ${width} px`).toBeGreaterThan(10)
    const off = () =>
      page.locator('#verhalten').evaluate((heading) => {
        const margin = parseFloat(getComputedStyle(heading).scrollMarginBlockStart)
        return Math.abs(heading.getBoundingClientRect().top - margin)
      })
    for (const moment of ['at once', 'later']) {
      await expect.poll(off, `the heading at ${width} px, ${moment}`).toBeLessThan(2)
      await page.waitForTimeout(200)
    }
  }
}

/**
 * Checks that a reload keeps the place that somebody has reached below the section of the address: the script that
 * holds this section while the page starts leaves it alone then. The fonts arrive a little later each time, in two
 * windows, because only what they move right after the script has started could mislead it. Safari goes back to the
 * section by itself, on every website.
 *
 * @param page - A page.
 */
export async function checkPlaceAfterReload(page: Page): Promise<void> {
  let delay = 0
  await page.route(/\.woff2/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, delay))
    await route.continue()
  })
  const heading = page.locator('#barrierefreiheit')
  const top = () => heading.evaluate((element) => element.getBoundingClientRect().top)
  for (const width of [1440, 1100]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('about:blank')
    await page.goto('/komponenten/selection-list#barrierefreiheit')
    await settled(page)
    for (delay = 0; delay < 45; delay += 5) {
      await heading.evaluate((element) => {
        const below = element.getBoundingClientRect().top + 150
        scrollBy({ top: below, behavior: 'instant' })
      })
      await settled(page)
      const before = await top()
      expect(before, 'the heading above the window').toBeCloseTo(-150, -1)
      await page.reload()
      await settled(page)
      await page.waitForTimeout(100)
      const moved = Math.abs((await top()) - before)
      expect(moved, `at ${width} px with fonts ${delay} ms late`).toBeLessThan(20)
    }
  }
}
