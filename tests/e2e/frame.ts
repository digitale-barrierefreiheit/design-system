/**
 * What surrounds the content of a whole page – header and footer of a website (D-113), the frame of an app in the browser
 * (D-115) and in both the switch for light and dark mode (its button for more contrast: contrast-button.ts) –, looked at on
 * the sample pages (docs/.vitepress/samples.ts),
 * which consist of the HTML and the scripts that the manual prints.
 *
 * For the tests in every engine.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { PAGES } from '../../docs/.vitepress/samples/pages'
import { luminance, shownAt } from './contrast'
import { chooseAndLeave } from './leaving'
import { pressTab } from './manual-navigation'
import { untilReady } from './samples'

/** Windows in which the areas stand under „Menü“, and in which they show. */
export const PHONE = { width: 392, height: 848 }
export const WIDE = { width: 1280, height: 800 }

/** Widths of the window, among them both sides of the one from which on nothing stands under „Menü“. */
const WIDTHS = [320, 360, 392, 640, 768, 1023, 1024, 1100, 1280, 1440, 1920, 2560]

/** What the addresses of the sample pages begin with. */
const BASE = '/muster'

/** Whether a sample page belongs to one of the two apps, not to a website. */
export const isOfApp = (path: string): boolean => /^\/(pruefbuch|leihregal)/.test(path)

/** What a narrow window of a website shows under „Menü“ only, and what everybody needs at every width. */
export const WEBSITE_FOLDABLE = [
  'header a[href$="/suche"]',
  'header a[href$="/mitgliederbereich"]',
  'header .color-scheme-switch',
  'header .contrast-switch',
  'header .header-areas a[href$="/projekte"]',
]
export const WEBSITE_ALWAYS = [
  'header .header-strip a[href$="/leichte-sprache"]',
  'header .header-strip a[href$="/gebaerdensprache"]',
  'header .header-logo',
]

/**
 * Opens a sample page and waits until it is as people get it.
 *
 * @param page - The page.
 * @param path - Its address, as the links of the samples name it.
 */
export async function openSample(page: Page, path: string): Promise<void> {
  await page.goto(`${BASE}${path === '/' ? '' : path}`)
  await untilReady(page)
}

/** Waits until the browser has laid out the page anew and told its scripts about it. */
export const laidOut = (page: Page): Promise<void> =>
  page.evaluate(async () => {
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame)
  })

/** Opens or closes the menu at the top of the page, where it has one that folds, and waits for the layout. */
export async function setMenu(page: Page, isOpen: boolean): Promise<void> {
  await laidOut(page)
  await page.evaluate((value) => {
    const menu = document.querySelector<HTMLDetailsElement>('header .navigation-menu')
    if (menu && !menu.hasAttribute('data-has-room')) menu.open = value
  }, isOpen)
  await laidOut(page)
}

/** Adds sixty paragraphs to the content, so that somebody can read far below. */
async function addText(page: Page): Promise<void> {
  await page.evaluate(() => {
    const text = document.createElement('div')
    text.innerHTML = Array.from(
      { length: 60 },
      (_, i) => `<p id="paragraph-${i}">Absatz ${i}: ${'Wort '.repeat(60)}</p>`,
    ).join('')
    document.querySelector('main')!.append(text)
  })
  await laidOut(page)
}

/**
 * Checks the link that leads past the top of a page: the first stop of the Tab key, out of sight until then, with its
 * whole focus ring in the window and above everything else, and from there into the content, where the next press of the
 * Tab key goes on.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkSkipLink(page: Page, path: string): Promise<void> {
  for (const size of [PHONE, WIDE]) {
    await page.setViewportSize(size)
    await openSample(page, path)
    const where = `${path} at ${size.width} px`
    const link = page.locator('.skip-link')
    expect((await link.boundingBox())!.width, `${where}, without the focus`).toBeLessThan(2)
    await pressTab(page)
    await expect(link, where).toBeFocused()
    const shown = await link.evaluate((element) => {
      const { left, right, top, bottom } = element.getBoundingClientRect()
      const words = [0.1, 0.5, 0.9].map((share) =>
        document.elementFromPoint(left + (right - left) * share, (top + bottom) / 2),
      )
      return {
        room: Math.min(left, top, innerWidth - right, innerHeight - bottom),
        isOnTop: words.every((hit) => hit === element),
      }
    })
    expect(shown.room, `${where}: room for the focus ring`).toBeGreaterThanOrEqual(6)
    expect(shown.isOnTop, `${where}: nothing lies above it`).toBe(true)
    await page.keyboard.press('Enter')
    await expect(page.locator('main'), where).toBeFocused()
    await pressTab(page)
    await expect(page.locator('main :focus'), `${where}: the next stop`).toHaveCount(1)
  }
}

/**
 * Checks the top of a page at every width: what stands twice in the HTML, in the row and at the end of the menu, shows
 * once, or not at all while the menu is closed; what everybody needs always shows; and a click reaches every control.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page with a menu.
 * @param foldable - Selectors of what a narrow window shows under „Menü“ only.
 * @param always - Selectors of what shows at every width.
 */
export async function checkTop(
  page: Page,
  path: string,
  foldable: string[],
  always: string[],
): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  for (const width of WIDTHS)
    for (const isOpen of width < 1024 ? [false, true] : [true]) {
      await page.setViewportSize({ width, height: 900 })
      await setMenu(page, isOpen)
      const top = await page.evaluate(
        (selectors) => {
          const shows = (element: Element) =>
            element.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true }) &&
            element.getBoundingClientRect().width > 1
          const missed: string[] = []
          for (const control of document.querySelectorAll(
            'header :is(a, summary, button, input)',
          )) {
            const target = control.closest('label') ?? control
            const box = target.getBoundingClientRect()
            if (!shows(target) || box.bottom > innerHeight) continue
            const [x, y] = [box.left + box.width / 2, box.top + box.height / 2]
            // Browsers find what lies at whole pixels.
            const points = [
              [x, y - 21],
              [x, y + 21],
              [Math.min(x - 21, box.left + 3), y],
              [Math.max(x + 21, box.right - 3), y],
            ]
            const isReached = points.every(
              ([atX, atY]) =>
                document.elementFromPoint(atX, atY)?.closest('a, summary, button, label') ===
                target,
            )
            const name = target.textContent!.replace(/\s+/g, ' ').trim()
            if (!isReached) missed.push(`${name}: ${box.width} × ${box.height} px`)
          }
          return {
            counts: Object.fromEntries(
              selectors.map((selector) => [
                selector,
                [...document.querySelectorAll(selector)].filter(shows).length,
              ]),
            ),
            missed,
            beyond: document.documentElement.scrollWidth - innerWidth,
          }
        },
        [...foldable, ...always, 'header .navigation-menu-title'],
      )
      const where = `${path} at ${width} px${width < 1024 ? (isOpen ? ', open' : ', closed') : ''}`
      expect(top.counts, where).toEqual({
        ...Object.fromEntries(foldable.map((selector) => [selector, isOpen ? 1 : 0])),
        ...Object.fromEntries(always.map((selector) => [selector, 1])),
        'header .navigation-menu-title': width < 1024 ? 1 : 0,
      })
      expect(top.missed, where).toEqual([])
      expect(top.beyond, where).toBeLessThanOrEqual(0)
    }
}

/**
 * Checks that „Menü“ pushes the page down and stays where it is while somebody opens or closes it, also on a page that
 * they have scrolled until only a part of it shows. Whatever holds the text below in its place instead would open the
 * menu above the window.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page with a menu.
 */
export async function checkMenuTitle(page: Page, path: string): Promise<void> {
  for (const width of [PHONE.width, 900]) {
    await page.setViewportSize({ width, height: 700 })
    await openSample(page, path)
    await addText(page)
    const title = page.locator('header .navigation-menu-title')
    const text = page.locator('main h1')
    const start = await title.evaluate((element) => {
      const box = element.getBoundingClientRect()
      return { top: box.top + scrollY, height: box.height }
    })
    for (const share of [0, 0.1, 0.4, 0.7])
      for (const isOpen of [false, true]) {
        const y = share ? start.top + start.height * share : 1
        await setMenu(page, isOpen)
        await page.evaluate((to) => {
          scrollTo(0, 0)
          scrollTo(0, to)
        }, y)
        await laidOut(page)
        const box = (await title.boundingBox())!
        const textBefore = (await text.boundingBox())!.y
        // The lowest line that still shows, whatever part of the title the edge of the window cuts off.
        await page.mouse.click(box.x + box.width / 2, box.y + box.height - 6)
        await expect(page.locator('header .navigation-menu')).toHaveJSProperty('open', !isOpen)
        await laidOut(page)
        const where = `${path} at ${width} px, scrolled by ${Math.round(y)} px, ${isOpen ? 'closed' : 'opened'}`
        expect(Math.abs((await title.boundingBox())!.y - box.y), where).toBeLessThan(1)
        const moved = (await text.boundingBox())!.y - textBefore
        // Where a menu holds account and switch alone, it is the lowest.
        expect(isOpen ? -moved : moved, `the text below, ${where}`).toBeGreaterThan(150)
      }
  }
}

/**
 * Checks that people keep their place in a long text when the window changes its width, as when they turn a tablet and
 * the column of an app comes or goes. Safari loses the place on every page then.
 *
 * @param page - The page, in Chromium or Firefox.
 * @param path - Address of a sample page.
 */
export async function checkPlaceInText(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  await addText(page)
  const paragraph = page.locator('#paragraph-20')
  const isFirefox = page.context().browser()!.browserType().name() === 'firefox'
  for (const width of [900, WIDE.width, 1000, 1100, 700, WIDE.width]) {
    // Firefox holds no place any more once it has moved a page ten times in quick succession by next to nothing in sum,
    // which it says in its console. Nobody turns a device that fast.
    if (isFirefox) await page.waitForTimeout(600)
    await paragraph.evaluate((element) => element.scrollIntoView())
    await laidOut(page)
    await page.setViewportSize({ width, height: WIDE.height })
    await laidOut(page)
    const top = await paragraph.evaluate((element) => element.getBoundingClientRect().top)
    expect(Math.abs(top), `${path}, now ${width} px wide`).toBeLessThan(30)
  }
}

/**
 * Checks that whoever reads keeps their place when something above them gets higher or lower, such as a picture that
 * arrives late or an area that a script opens. The engine of Safari holds no place where a container stands directly
 * beside what changes its height, or beside an element around it: so neither header nor footer nor a part of the frame
 * of an app may be one.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkHeldPlace(page: Page, path: string): Promise<void> {
  await openSample(page, path)
  // A page of its own, because the first round is without a pointer: browsers lay a page out at another moment after one.
  const { origin } = new URL(page.url())
  const fresh = await page.context().browser()!.newPage({ baseURL: origin, viewport: WIDE })
  for (const size of [WIDE, PHONE]) {
    await fresh.setViewportSize(size)
    await openSample(fresh, path)
    await addText(fresh)
    // The content of the page may hold containers of its own, which this check leaves out: it stands in one box here.
    await fresh.evaluate(() => {
      const main = document.querySelector('main')!
      const [late, rest] = [document.createElement('div'), document.createElement('div')]
      late.innerHTML = '<p id="late">Kommt spät.</p>'
      rest.append(...main.childNodes)
      main.append(late, rest)
    })
    const top = () =>
      fresh.locator('#paragraph-20').evaluate((element) => element.getBoundingClientRect().top)
    await fresh.locator('#paragraph-20').evaluate((element) => element.scrollIntoView())
    await laidOut(fresh)
    for (const isWithPointer of [false, true]) {
      if (isWithPointer) {
        await fresh.mouse.move(size.width / 2, 300)
        await fresh.mouse.wheel(0, 200)
        await fresh.waitForTimeout(300)
      }
      const before = await top()
      for (const height of [400, 100, 700]) {
        await fresh.locator('#late').evaluate((element, value) => {
          element.style.height = `${value}px`
        }, height)
        await laidOut(fresh)
        expect(
          Math.abs((await top()) - before),
          `${path} at ${size.width} px, what stands above now ${height} px high`,
        ).toBeLessThan(1.5)
      }
    }
  }
  await fresh.close()
}

/**
 * Checks that the end of a short page reaches the lower edge of a high window, and that nothing scrolls there.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a page that is shorter than its window.
 */
export async function checkEndOfShortPage(page: Page, path: string): Promise<void> {
  for (const width of [PHONE.width, WIDE.width]) {
    await page.setViewportSize({ width, height: 2600 })
    await openSample(page, path)
    const end = await page.evaluate(() => {
      // The line that calls a page a sample stands above the frame, in which no real page has it.
      document.querySelector('.sample-note')!.remove()
      const footer = document.querySelector('footer')!
      const box = footer.getBoundingClientRect()
      return {
        isOfApp: footer.matches('.app-footer'),
        // The surface of a footer goes on as a shadow, which nothing but a picture shows.
        color: getComputedStyle(footer).backgroundColor,
        bottom: box.bottom,
        scrolls: document.documentElement.scrollHeight - innerHeight,
      }
    })
    expect(end.scrolls, `${path} at ${width} px`).toBeLessThanOrEqual(0)
    if (end.isOfApp) expect(end.bottom).toBeCloseTo(2600, 0)
    else {
      expect(end.bottom, 'a page shorter than the window').toBeLessThan(2400)
      const points = [end.bottom + 10, 2500, 2598].flatMap((y) =>
        [2, width / 2, width - 3].map((x) => ({ x, y })),
      )
      expect(new Set(await shownAt(page, points)), `${path} at ${width} px`).toEqual(
        new Set([end.color]),
      )
    }
  }
}

/** The background color of the page. */
const background = (page: Page): Promise<string> =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor)

/** The switch in the strip of a header or in the bar of an app, and the one at the end of the menu. */
export const switches = (page: Page): { above: Locator; inMenu: Locator } => ({
  above: page.locator('header .color-scheme-switch').first(),
  inMenu: page.locator('header .color-scheme-switch').last(),
})

/** A possibility of a switch, by its name. */
const option = (group: Locator, name: string): Locator => group.getByRole('radio', { name })

/**
 * Checks what a choice at the switch does: the page changes at once, the other switch shows the same, the next page
 * begins in these colors, and „Wie dein Gerät“ takes the choice back.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 * @param next - Address of another page with the same frame.
 */
export async function checkSwitch(page: Page, path: string, next: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await page.emulateMedia({ colorScheme: 'dark' })
  await openSample(page, path)
  const dark = await background(page)
  await page.emulateMedia({ colorScheme: 'light' })
  const light = await background(page)
  expect(light).not.toBe(dark)

  const { above, inMenu } = switches(page)
  await expect(above).toBeVisible()
  await expect(option(above, 'Wie dein Gerät')).toBeChecked()
  await option(above, 'Dunkel').click()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  expect(await background(page)).toBe(dark)
  expect(await page.evaluate(() => localStorage.getItem('dbf-color-scheme'))).toBe('dark')
  expect(await page.context().cookies()).toEqual([])

  // Both switches show one choice, of which each group of radio buttons keeps a mark of its own.
  await page.setViewportSize(PHONE)
  await setMenu(page, true)
  await expect(above).toBeHidden()
  await expect(option(inMenu, 'Dunkel')).toBeChecked()

  await openSample(page, next)
  expect(await background(page), 'on the next page').toBe(dark)
  await setMenu(page, true)
  await expect(option(inMenu, 'Dunkel')).toBeChecked()
  await option(inMenu, 'Hell').click()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  expect(await background(page), 'on a dark device').toBe(light)

  await page.setViewportSize(WIDE)
  await expect(option(above, 'Hell')).toBeChecked()
  await option(above, 'Wie dein Gerät').click()
  await expect(page.locator('html')).not.toHaveAttribute('data-dbf-color-scheme')
  expect(await background(page)).toBe(dark)
  expect(await page.evaluate(() => localStorage.getItem('dbf-color-scheme'))).toBeNull()
}

/**
 * Checks that a stored choice shows before any script of the website runs, and that the switch waits for its own: it
 * would show „Wie dein Gerät“ until then, and nobody could use it.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkSwitchBeforeScript(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await page.emulateMedia({ colorScheme: 'dark' })
  await openSample(page, path)
  const dark = await background(page)
  await page.emulateMedia({ colorScheme: 'light' })
  // To a hundredth of a pixel: engines compute the rest in different ways.
  const place = () =>
    switches(page).above.evaluate((element) => {
      const { x, y, width, height } = element.getBoundingClientRect()
      return [x, y, width, height].map((value) => Math.round(value * 100) / 100)
    })
  const shown = await place()
  await page.evaluate(() => localStorage.setItem('dbf-color-scheme', 'dark'))
  await page.route(/\/muster\.js/, (route) => route.abort())
  await openSample(page, path)
  expect(await background(page)).toBe(dark)
  await expect(switches(page).above).toBeHidden()
  // It keeps its room, so nothing moves once it shows.
  expect(await place()).toEqual(shown)
  await page.unroute(/\/muster\.js/)
}

/**
 * Checks that arrow keys change the colors only once they rest, that a held one does not change them at all, and that
 * clicks do so at most every half second: whatever changes more often lets the whole window flash (2.3.1).
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkSwitchHaste(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  await page.evaluate(() => {
    const changes: number[] = []
    Object.assign(window, { changes })
    new MutationObserver((records) =>
      records.forEach(() => changes.push(performance.now())),
    ).observe(document.documentElement, { attributeFilter: ['data-dbf-color-scheme'] })
  })
  const changes = () =>
    page.evaluate(() => (window as unknown as { changes: number[] }).changes.splice(0))
  const { above } = switches(page)
  await option(above, 'Wie dein Gerät').focus()
  // A held key repeats about thirty times a second; here for one second, ending on „Dunkel“.
  for (let press = 0; press < 31; press++) {
    await page.keyboard.down('ArrowDown')
    await page.waitForTimeout(33)
  }
  expect(await changes(), 'changes while an arrow key is held').toEqual([])
  await page.keyboard.up('ArrowDown')
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  await expect(option(above, 'Dunkel')).toBeChecked()
  await page.waitForTimeout(600)
  expect(await changes()).toHaveLength(1)

  // The first click shows its choice at once, the last one after the pause. The page itself clicks, because the clicks
  // of a test on a busy computer can be further apart than that pause.
  await above.evaluate((group) => {
    const [light, , dark] = group.querySelectorAll('input')
    for (const [i, input] of [light, dark, light, dark].entries())
      setTimeout(() => input.click(), i * 60)
  })
  await page.waitForTimeout(1500)
  const times = await changes()
  expect(times.length).toBeLessThanOrEqual(2)
  if (times.length === 2) expect(times[1] - times[0]).toBeGreaterThanOrEqual(490)
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
}

/**
 * Checks that a choice holds on the next page, whatever moment somebody leaves.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 * @param next - Address of another page with the same frame.
 */
export async function checkSwitchOnLeaving(page: Page, path: string, next: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await page.emulateMedia({ colorScheme: 'light' })
  for (const way of ['click', 'arrow key', 'held arrow key'] as const) {
    await openSample(page, path)
    await page.evaluate(() => localStorage.clear())
    await openSample(page, path)
    const { above } = switches(page)
    await expect(above).toBeVisible()
    await chooseAndLeave(above, way, `${BASE}${next}`)
    await page.waitForURL(`**${BASE}${next}`)
    await expect(page.locator('html'), way).toHaveAttribute('data-dbf-color-scheme', 'dark')
    await expect(option(switches(page).above, 'Dunkel'), way).toBeChecked()
  }
}

/**
 * Checks that another tab with the same website follows a choice.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 * @param other - Address of the page in the other tab.
 */
export async function checkSwitchInOtherTab(
  page: Page,
  path: string,
  other: string,
): Promise<void> {
  await openSample(page, path)
  const { origin } = new URL(page.url())
  // Two tabs share what the browser keeps for a website only within one context.
  const context = await page.context().browser()!.newContext({ baseURL: origin, viewport: WIDE })
  const [first, second] = [await context.newPage(), await context.newPage()]
  await openSample(second, other)
  await openSample(first, path)
  await option(switches(first).above, 'Dunkel').click()
  await expect(second.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  await expect(option(switches(second).above, 'Dunkel')).toBeChecked()
  await context.close()
}

/**
 * Checks that the name of a symbol shows as a Tooltip, below the switch and inside the window.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkSwitchNames(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  const { above } = switches(page)
  for (const name of ['Hell', 'Wie dein Gerät', 'Dunkel']) {
    await above.locator('.segment', { hasText: name }).hover()
    const sign = page.locator('.tooltip')
    await expect(sign).toBeVisible()
    await expect(sign).toHaveText(name)
    const [box, group] = [(await sign.boundingBox())!, (await above.boundingBox())!]
    expect(box.y, name).toBeGreaterThanOrEqual(group.y + group.height)
    expect(box.x + box.width, name).toBeLessThanOrEqual(WIDE.width)
  }
}

/**
 * Checks which entry each navigation of a website marks: the area of the page in the header, the page itself with
 * `page` and one in which it lies with `true`; in the footer the page alone. A call to action to the page that is open
 * is missing. Apps have a check of their own (app-frame.ts).
 *
 * @param page - The page, in any engine.
 */
export async function checkCurrentEntries(page: Page): Promise<void> {
  for (const { path, area, variantOf } of PAGES) {
    if (isOfApp(path)) continue
    await page.goto(`${BASE}${path === '/' ? '' : path}`)
    const marked = (selector: string) =>
      page.locator(`${selector} a[aria-current]`).evaluateAll((links) =>
        links.map((link) => {
          const address = new URL((link as HTMLAnchorElement).href).pathname
          return `${address.replace('/muster', '')} ${link.getAttribute('aria-current')}`
        }),
      )
    const own = variantOf ?? path
    const inHeader = await page
      .locator('.header-areas a[href]:not(.call-to-action)')
      .evaluateAll((links) =>
        links.map((link) =>
          new URL((link as HTMLAnchorElement).href).pathname.replace('/muster', ''),
        ),
      )
    const expected = inHeader.includes(own) ? [`${own} page`] : area ? [`${area} true`] : []
    expect(await marked('header'), `header of ${path}`).toEqual(expected)
    const inFooter = await marked('footer')
    expect(inFooter.length, `footer of ${path}`).toBeLessThanOrEqual(1)
    for (const entry of inFooter) expect(entry).toBe(`${own} page`)
    const calls = await page
      .locator('header .call-to-action')
      .evaluateAll((links) =>
        links.map((link) =>
          new URL((link as HTMLAnchorElement).href).pathname.replace('/muster', ''),
        ),
      )
    expect(calls, `call to action on ${path}`).toEqual(
      own === '/mitglied-werden' ? [] : ['/mitglied-werden'],
    )
  }
}

/** The file name of the picture that shows in each of the elements, none for those that do not show. */
const shownFiles = (page: Page, selector: string): Promise<string[]> =>
  page.locator(selector).evaluateAll((images) =>
    images
      .filter((image) => image.checkVisibility({ visibilityProperty: true }))
      .map((image) => {
        const { currentSrc, src } = image as HTMLImageElement
        return new URL(currentSrc || src).pathname.split('/').pop()!
      }),
  )

/** Whether the surface below a picture is dark, read from the screen at its upper corner, where no logo has a line. */
async function isOnDark(page: Page, selector: string): Promise<boolean> {
  const image = page.locator(selector).filter({ visible: true })
  await image.scrollIntoViewIfNeeded()
  const { x, y } = (await image.boundingBox())!
  const [color] = await shownAt(page, [{ x: x + 1, y: y + 1 }])
  // At this luminance white and black stand out equally.
  return luminance(color) < 0.18
}

/**
 * Checks that every logo is the one for the surface on which it stands: in light and in dark mode, by the setting of the
 * device and by the switch, on paper and in contrast themes, which one engine cannot show to a test. The surface itself
 * is read from the screen, so that a dark logo never stands on a surface that has lost its color.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 * @param files - The start of the names of the logos at the top and at the end of the page.
 */
export async function checkLogos(
  page: Page,
  path: string,
  files: { top: string; end?: string; isTopDark?: boolean },
): Promise<void> {
  const { top, end, isTopDark = false } = files
  const hasThemes = page.context().browser()!.browserType().name() !== 'webkit'
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  const expectLogos = async (name: string, topVersion: string, endVersion: string) => {
    await laidOut(page)
    for (const [place, file, version] of [
      ['header', top, topVersion],
      ['footer', end, endVersion],
    ] as const) {
      if (!file) continue
      const image = `${place} img`
      expect(await shownFiles(page, image), `${place}, ${name}`).toEqual([`${file}_${version}.svg`])
      expect(await isOnDark(page, image), `the surface of the ${place}, ${name}`).toBe(
        version === 'dark',
      )
    }
  }
  for (const [colorScheme, choice] of [
    ['light', undefined],
    ['dark', undefined],
    ['light', 'dark'],
    ['dark', 'light'],
  ] as const) {
    await page.evaluate((value) => {
      if (value) document.documentElement.dataset.dbfColorScheme = value
      else delete document.documentElement.dataset.dbfColorScheme
    }, choice)
    await page.emulateMedia({ media: 'screen', colorScheme, forcedColors: 'none' })
    const mode = choice ?? colorScheme
    const name = `device ${colorScheme}, choice ${choice ?? 'none'}`
    await expectLogos(name, isTopDark ? 'dark' : mode, 'dark')
    if (hasThemes) {
      await page.emulateMedia({ forcedColors: 'active' })
      await expectLogos(`${name}, contrast theme`, colorScheme, colorScheme)
    }
    await page.emulateMedia({ media: 'print', forcedColors: 'none' })
    await expectLogos(`${name}, paper`, 'light', 'light')
  }
  // On a phone another element draws the surface at the top of an app.
  await page.setViewportSize(PHONE)
  await page.evaluate(() => delete document.documentElement.dataset.dbfColorScheme)
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ media: 'screen', colorScheme, forcedColors: 'none' })
    await expectLogos(`phone, device ${colorScheme}`, isTopDark ? 'dark' : colorScheme, 'dark')
  }
}

/**
 * Checks where the switch and the button for more contrast are missing: on paper, in contrast themes, which decide by
 * themselves, and without JavaScript.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkMissingSwitch(page: Page, path: string): Promise<void> {
  const browser = page.context().browser()!
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  const both = [switches(page).above, page.locator('header .contrast-switch').first()]
  for (const control of both) await expect(control).toBeVisible()
  await page.emulateMedia({ media: 'print' })
  for (const control of both) await expect(control).toBeHidden()
  await page.emulateMedia({ media: 'screen' })
  if (browser.browserType().name() !== 'webkit') {
    await page.emulateMedia({ forcedColors: 'active' })
    for (const control of both) await expect(control).toBeHidden()
    await page.emulateMedia({ forcedColors: 'none' })
  }
  const without = await browser.newPage({
    baseURL: new URL(page.url()).origin,
    javaScriptEnabled: false,
    viewport: PHONE,
  })
  await openSample(without, path)
  await without.locator('header .navigation-menu-title').click()
  await expect(without.locator('header .navigation-menu .navigation-list').first()).toBeVisible()
  for (const control of await without.locator('.color-scheme-switch, .contrast-switch').all())
    await expect(control).toBeHidden()
  await without.setViewportSize(WIDE)
  await expect(without.locator('header .navigation-menu .navigation-list').first()).toBeVisible()
  await without.close()
}
