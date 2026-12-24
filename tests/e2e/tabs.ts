/**
 * What has to work in every engine where a page shows Tabs (docs/komponenten/tabs.md, D-090). CSS alone draws the
 * names as cards and shows one section, before any script runs: the first, or the one to which the address
 * leads. The script that the page prints for websites without Vue adds the roles, the keys and the address. Only
 * the open section has a role and takes the focus: `hidden="until-found"` leaves the box of a closed one in the
 * page, and the Tab key would stop at it. Where a column gets narrow, as when somebody zooms or turns a phone,
 * the names become links and all sections show. On 2026-12-23 people lost their place and their focus with that:
 * the paragraph that somebody read went four windows further down, a name with the focus 1,705 px above the
 * window, and the focus of a link was gone. Now both stay, also for people who have gone back to the text above
 * the Tabs: the script had taken it 2,000 px out of the window. Paper shows every section.
 * Chromium runs these checks in tabs.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { tabKey } from './manual-navigation'
import { openWithStyles, samples, untilFontsAreThere } from './samples'

const [SCRIPT] = samples('komponenten/tabs', 'js')

/** Id, name and title of each section. */
const SECTIONS = [
  ['mac', 'Mac', 'Mehr Kontrast auf dem Mac'],
  ['iphone', 'iPhone', 'Mehr Kontrast auf dem iPhone'],
  ['android', 'Android', 'Mehr Kontrast auf Android'],
  ['windows', 'Windows', 'Mehr Kontrast unter Windows'],
] as const

/**
 * Writes Tabs, as the sample of the page does with two sections.
 *
 * @param paragraphs - How many paragraphs each section has below its title.
 * @param count - How many sections there are, four at most.
 */
export const tabs = (paragraphs = 1, count = 4): string => {
  const sections = SECTIONS.slice(0, count)
  const names = sections.map(
    ([id, name]) => `<li><a class="tab" href="#${id}" data-words="${name}">${name}</a></li>`,
  )
  const paragraph =
    '<p>Öffne die Einstellungen und dort <a href="/marke/farben">Farben</a>. Das dauert nicht lange.</p>'
  const panels = sections.map(
    ([id, , title]) =>
      `<section class="tab-panel" id="${id}"><h3 id="titel-${id}">${title}</h3>${paragraph.repeat(paragraphs)}</section>`,
  )
  return `<div class="tabs"><ul class="tabs-list" role="list" aria-label="Dein Gerät">${names.join('')}</ul>${panels.join('')}</div>`
}

/**
 * Opens a page of a test with Tabs in a place of a certain width.
 *
 * @param page - The page.
 * @param options - Whether the script of the manual runs (`true` by default) or which other one, the end of the
 *   address, the width of the place, and what the page holds instead of four short sections between two links.
 */
export async function openTabs(
  page: Page,
  {
    script = true,
    hash = '',
    width = '40rem',
    content = tabs(),
  }: { script?: boolean | string; hash?: string; width?: string; content?: string } = {},
): Promise<void> {
  await openWithStyles(
    page,
    `<main style="padding: 24px"><p><a id="before" href="#windows">Windows</a> <a id="to-title" href="#titel-iphone">iPhone</a></p><div id="room" style="inline-size: ${width}">${content}</div><p><a id="after" href="/">Danach</a></p></main>${script ? `<script type="module">${script === true ? SCRIPT : script}</script>` : ''}`,
  )
  if (!hash) return
  await page.goto('about:blank')
  await page.goto(`/page-of-a-test${hash}`)
  await untilFontsAreThere(page)
}

/** What people see and hear of the Tabs, each section by its name. */
interface Seen {
  /** The sections whose text is in view. */
  shown: string[]
  /** The names that look chosen, in semibold. */
  bold: string[]
  /** The names that screen readers call chosen. */
  chosen: string[]
}

/** Reads what people see and hear of the Tabs of a page. */
export const seen = (page: Page): Promise<Seen> =>
  page.evaluate(() => {
    const names = [...document.querySelectorAll('.tab')]
    const panels = [...document.querySelectorAll('.tab-panel')]
    const those = (isMeant: (name: Element, index: number) => boolean): string[] =>
      names.filter(isMeant).map((name) => name.textContent)
    return {
      shown: those((_, index) => panels[index].querySelector('p')!.checkVisibility()),
      bold: those((name) => getComputedStyle(name).fontWeight === '600'),
      chosen: those((name) => name.getAttribute('aria-selected') === 'true'),
    }
  })

/** What `seen` reads when one section is open. */
export const only = (name: string): Seen => ({ shown: [name], bold: [name], chosen: [name] })

/** What `seen` reads where the names are links above all sections. */
export const LINKS: Seen = {
  shown: SECTIONS.map(([, name]) => name),
  bold: [],
  chosen: [],
}

const tab = (page: Page, name: string): Locator => page.getByRole('tab', { name, exact: true })

/** Scrolls until the Tabs begin a little below the upper edge of the window. */
const inUpperHalf = (page: Page): Promise<void> =>
  page
    .locator('.tabs')
    .evaluate((element) => scrollBy(0, element.getBoundingClientRect().top - innerHeight / 5))

/** Waits until the script has written the roles. */
const areTabs = (page: Page): Promise<void> =>
  expect(page.getByRole('tablist', { name: 'Dein Gerät' })).toBeVisible()

/**
 * Checks what CSS shows alone, before a script runs: where each name has 9 rem, one row of them and one section,
 * the first or the one to which the address leads, with its name as the chosen one. In a narrower place links
 * stand above all sections, one in each row.
 *
 * @param page - A page.
 */
export async function checkTabsBeforeScript(page: Page): Promise<void> {
  const rows = (): Promise<number> =>
    page
      .locator('.tab')
      .evaluateAll(
        (names) => new Set(names.map((name) => Math.round(name.getBoundingClientRect().top))).size,
      )
  for (const [hash, name] of [
    ['', 'Mac'],
    ['#mac', 'Mac'],
    ['#iphone', 'iPhone'],
    ['#android', 'Android'],
    ['#windows', 'Windows'],
    ['#titel-android', 'Android'],
    ['#anderswo', 'Mac'],
  ]) {
    await openTabs(page, { script: false, hash, width: '36rem' })
    // On a busy computer the engine of Safari learns the target of the address a moment after the page has loaded.
    await expect.poll(() => seen(page), hash).toEqual({ shown: [name], bold: [name], chosen: [] })
  }

  // While a script of the page is still on its way, Chrome and Safari do not know yet where the address leads.
  const name = page.context().browser()!.browserType().name()
  await page.route('**/late.js', async (route) => {
    await new Promise((done) => setTimeout(done, 400))
    await route.fulfill({ contentType: 'text/javascript', body: '' })
  })
  await page.addInitScript(() => {
    const shown: string[] = []
    // A timer, because the engine of Safari draws no picture of a page that still holds little text.
    setInterval(() => {
      const panel = [...document.querySelectorAll('.tab-panel')].find((part) =>
        part.checkVisibility(),
      )
      if (panel && shown.at(-1) !== panel.id) shown.push(panel.id)
    }, 20)
    Object.assign(window, { shown })
  })
  await openTabs(page, {
    script: false,
    hash: '#android',
    content: `${tabs()}<script defer src="/late.js"></script>`,
  })
  await expect
    .poll(() => page.evaluate(() => Reflect.get(window, 'shown')), 'with a late script')
    .toEqual(name === 'firefox' ? ['android'] : ['mac', 'android'])

  for (const [count, width] of [
    [2, 18],
    [3, 27],
    [4, 36],
  ]) {
    await openTabs(page, { script: false, width: `${width}rem`, content: tabs(1, count) })
    expect(await rows(), `${count} names in one row`).toBe(1)
    expect((await seen(page)).shown, `${count} names`).toEqual(['Mac'])
    await page.locator('#room').evaluate((room, wide) => {
      room.style.inlineSize = `${wide - 0.1}rem`
    }, width)
    expect(await rows(), `${count} names, narrow: a row each`).toBe(count)
    const { shown, bold } = await seen(page)
    expect(shown, `${count} names, narrow`).toEqual(LINKS.shown.slice(0, count))
    expect(bold, `${count} names, narrow`).toEqual([])
  }
}

/**
 * Checks the keys that the page names and what the Tab key reaches: the open section and what it holds, no
 * closed one. From right to left the arrow keys change places. Keys with a modifier stay with the browser.
 *
 * @param page - A page.
 */
export async function checkTabKeys(page: Page): Promise<void> {
  const Tab = tabKey(page)
  const space = '<p style="block-size: 40rem"></p>'
  await openTabs(page, { content: `${space}${tabs()}${space}` })
  await areTabs(page)
  await expect(page.getByRole('tab')).toHaveCount(4)
  await inUpperHalf(page)
  await tab(page, 'Android').click()
  const place = await page.evaluate(() => scrollY)
  expect(place, 'a page that a key could scroll').toBeGreaterThan(0)
  for (const [key, name] of [
    ['ArrowRight', 'Windows'],
    ['ArrowRight', 'Mac'],
    ['ArrowLeft', 'Windows'],
    ['Home', 'Mac'],
    ['End', 'Windows'],
    ['ArrowLeft', 'Android'],
    ['Space', 'Android'],
    ['Enter', 'Android'],
  ]) {
    await page.keyboard.press(key)
    await expect(tab(page, name), key).toBeFocused()
    expect(await seen(page), key).toEqual(only(name))
    await expect(page.getByRole('tabpanel'), 'one section with a role').toHaveCount(1)
    await expect(page.getByRole('tabpanel', { name, exact: true }), key).toBeVisible()
    expect(await page.evaluate(() => scrollY), `${key} scrolls nothing`).toBe(place)
  }

  const panel = page.getByRole('tabpanel', { name: 'Android' })
  await page.keyboard.press(Tab)
  await expect(panel).toBeFocused()
  await page.keyboard.press(Tab)
  await expect(panel.getByRole('link')).toBeFocused()
  await page.keyboard.press(Tab)
  await expect(page.locator('#after')).toBeFocused()
  for (let steps = 0; steps < 3; steps++) await page.keyboard.press(`Shift+${Tab}`)
  await expect(tab(page, 'Android')).toBeFocused()
  await page.keyboard.press(`Shift+${Tab}`)
  await expect(page.locator('#to-title')).toBeFocused()

  // Alt with an arrow key leads back in the browser, Ctrl or Cmd with a click opens another tab of it.
  const taken = await page.evaluate(() => {
    const [first, , chosen] = document.querySelectorAll('.tab')
    const events: string[] = []
    addEventListener('click', (event) => {
      if (event.defaultPrevented) events.push('click')
      event.preventDefault()
    })
    for (const modifier of ['altKey', 'ctrlKey', 'metaKey']) {
      const options = { [modifier]: true, bubbles: true, cancelable: true }
      const isFree = chosen.dispatchEvent(
        new KeyboardEvent('keydown', { ...options, key: 'ArrowLeft' }),
      )
      if (!isFree) events.push(modifier)
      first.dispatchEvent(new MouseEvent('click', options))
    }
    return events
  })
  expect(taken).toEqual([])
  expect(await seen(page)).toEqual(only('Android'))

  await page.evaluate(() => {
    document.documentElement.dir = 'rtl'
  })
  await tab(page, 'Android').focus()
  await page.keyboard.press('ArrowLeft')
  await expect(tab(page, 'Windows')).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(tab(page, 'Android')).toBeFocused()
}

/** The section that the address names, as the page itself knows it: `page.url()` learns of a change a moment later. */
const address = (page: Page): Promise<string> => page.evaluate(() => location.hash)

/**
 * Checks the address: it names the chosen section, without a new step in the history of the browser, brings it
 * back after a reload, and a link to a closed section or to a title in it opens that section, as does the search
 * of the browser. The section of the address opens at once, also where the browser does not know it yet.
 *
 * @param page - A page.
 */
export async function checkTabsAddress(page: Page): Promise<void> {
  await openTabs(page)
  await areTabs(page)
  const steps = await page.evaluate(() => history.length)
  await tab(page, 'iPhone').click()
  await page.keyboard.press('ArrowRight')
  expect(await address(page)).toBe('#android')
  expect(await page.evaluate(() => history.length), 'steps for „Zurück“').toBe(steps)
  await page.reload()
  await areTabs(page)
  expect(await seen(page), 'after a reload').toEqual(only('Android'))
  await page.locator('#before').click()
  await expect.poll(() => seen(page), 'a link to a section').toEqual(only('Windows'))
  await page.locator('#to-title').click()
  await expect.poll(() => seen(page), 'a link to a title').toEqual(only('iPhone'))
  await expect(page.locator('#titel-iphone')).toBeInViewport({ ratio: 1 })
  // The search of the browser finds words in a closed section and tells the page about it. Some browsers open the
  // section and do not scroll to it.
  if (await page.evaluate(() => 'onbeforematch' in document.body)) {
    await expect(page.locator('#mac')).toHaveAttribute('hidden', 'until-found')
    await page.evaluate(() => {
      document.body.append(
        Object.assign(document.createElement('p'), { style: 'block-size: 200rem' }),
      )
      scrollTo(0, 1500)
    })
    await page.locator('#mac').dispatchEvent('beforematch')
    expect(await seen(page), 'found by the search').toEqual(only('Mac'))
    await expect(page.locator('#titel-mac')).toBeInViewport({ ratio: 1 })
  }

  // Whoever holds an arrow key passes many sections. The address names the last one alone: the engine of Safari
  // refuses more than 100 changes in ten seconds.
  await tab(page, 'Mac').click()
  for (let times = 0; times < 122; times++) await page.keyboard.down('ArrowRight')
  expect(await seen(page), 'while a key is held').toEqual(only('Android'))
  expect(await address(page), 'while a key is held').toBe('#iphone')
  await page.keyboard.up('ArrowRight')
  expect(await address(page), 'after that').toBe('#android')

  // The same in browsers that do not know `until-found`, such as Safari before version 26.2: they hide a closed
  // section altogether and lead nowhere.
  const older = SCRIPT.replace("'until-found'", "''")
  expect(older).not.toBe(SCRIPT)
  // The engine of Safari often learns only after the script where the address leads. On 69 of 90 pages the first
  // section opened, and in a Safari before version 26.2 that one stays open (2026-12-23). In every engine an
  // address that a script writes into a page that has loaded leads nowhere yet.
  const content = tabs().replaceAll('windows"', 'für-windows"')
  for (const [hash, name] of [
    ['#android', 'Android'],
    ['#titel-iphone', 'iPhone'],
    ['#für-windows', 'Windows'],
    ['#anderswo', 'Mac'],
  ]) {
    await openTabs(page, { script: false, content })
    await page.evaluate(
      ([address, textContent]) => {
        history.replaceState(null, '', address)
        document.body.append(
          Object.assign(document.createElement('script'), { type: 'module', textContent }),
        )
      },
      [hash, older],
    )
    await areTabs(page)
    expect(await page.locator(':target').count(), 'what the browser knows').toBe(0)
    expect(await seen(page), `${hash}, before the browser knows it`).toEqual(only(name))
  }

  await openTabs(page, { script: older })
  await areTabs(page)
  await page.locator('#before').click()
  await expect.poll(() => seen(page), 'a link to a section, older').toEqual(only('Windows'))
  await page.locator('#to-title').click()
  await expect.poll(() => seen(page), 'a link to a title, older').toEqual(only('iPhone'))
  await expect(page.locator('#titel-iphone')).toBeInViewport({ ratio: 1 })

  // Also far down the page: the link shows the name and the title of its section.
  await openTabs(page, { content: `<p style="block-size: 100rem"></p>${tabs(30)}` })
  await areTabs(page)
  await page.locator('#before').click()
  await expect.poll(() => seen(page)).toEqual(only('Windows'))
  await expect(tab(page, 'Windows')).toBeInViewport({ ratio: 1 })
  await expect(page.locator('#titel-windows')).toBeInViewport({ ratio: 1 })
}

/** Two windows, one with room for four names and one without, and how the script calls the list there. */
const WIDE = { width: 1000, height: 700, role: 'tablist' }
const NARROW = { width: 400, height: 700, role: 'list' }

/** Waits until the browser has told the page about a scroll, a focus or a new width. */
const twoFrames = (page: Page): Promise<void> =>
  page.evaluate(
    () =>
      new Promise<void>((done) => {
        requestAnimationFrame(() => requestAnimationFrame(() => done()))
      }),
  )

/** Changes the width of the window and waits until the script has answered. */
async function turn(page: Page, { role, ...size }: typeof WIDE): Promise<void> {
  await page.setViewportSize(size)
  await expect(page.locator('.tabs-list')).toHaveAttribute('role', role)
  await twoFrames(page)
}

/** How far below the upper edge of the window an element begins. */
const top = (page: Page, selector: string): Promise<number> =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => element.getBoundingClientRect().top)

/** Scrolls until an element begins at a certain place in the window. */
async function placeAt(page: Page, selector: string, place: number): Promise<void> {
  await page
    .locator(selector)
    .first()
    .evaluate((element, y) => scrollBy(0, element.getBoundingClientRect().top - y), place)
  await twoFrames(page)
}

/** Gives an element the focus as the Tab key does, without scrolling to it. */
async function focusByKeys(page: Page, selector: string): Promise<void> {
  await page.locator('#before').focus()
  await page.keyboard.press(tabKey(page))
  await page
    .locator(selector)
    .first()
    .evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
  await twoFrames(page)
}

/** A page with something to read above and below long Tabs. */
const longPage = (paragraphs: number): string =>
  `<p style="block-size: 60rem"></p>${tabs(paragraphs)}<p id="below" style="block-size: 100rem">Danach</p>`

/**
 * Checks that a window that gets narrow turns the Tabs into links above all sections, and back, and that whoever
 * reads keeps the place: the names, a paragraph far down in a section, the middle of a very long one, or a text
 * above or below the Tabs. The section that somebody has read last is the open one when there is room again.
 *
 * @param page - A page.
 */
export async function checkTabsWidth(page: Page): Promise<void> {
  const problems: string[] = []
  page.on('pageerror', ({ message }) => problems.push(message))
  const isSafari = page.context().browser()!.browserType().name() === 'webkit'
  /** Where something begins in the window, and where it does after a change of the width. */
  const stays = async (name: string, selector: string, to: typeof WIDE): Promise<void> => {
    const before = await top(page, selector)
    await turn(page, to)
    expect(Math.abs((await top(page, selector)) - before), name).toBeLessThan(3)
  }
  const half = 'Öffne die Einstellungen. '.repeat(90)
  const long = `<p id="long">${half}<b id="word">Wort</b> ${half}</p>`
  await page.setViewportSize(WIDE)
  await openTabs(page, {
    width: 'auto',
    content: longPage(12).replace(/(id="android">.*?<\/h3>)/, `$1${long}`),
  })
  await areTabs(page)

  await placeAt(page, '.tabs-list', 100)
  await stays('the names', '.tabs-list', NARROW)
  await stays('the names, wide again', '.tabs-list', WIDE)

  await tab(page, 'Android').click()
  // A section takes the focus along with its role (`checkTabsFocus`); without it nothing of the Tabs is left.
  await tab(page, 'Android').evaluate((name) => name.blur())
  await twoFrames(page)
  await stays('the title of the chosen section', '#titel-android', NARROW)
  expect(await seen(page)).toEqual(LINKS)
  const left = await page
    .locator('.tabs :is(li, .tab, .tab-panel)')
    .evaluateAll((parts) =>
      parts.flatMap((part) =>
        ['role', 'tabindex', 'hidden', 'aria-selected', 'aria-controls', 'aria-labelledby'].filter(
          (name) => part.hasAttribute(name),
        ),
      ),
    )
  expect(left, 'what is left of the Tabs').toEqual([])

  // Read on to the next section, as people do in a list: with room again it is the open one, below its names.
  // The title stands so high in the window that they have no room above it.
  await placeAt(page, '#windows', 30)
  await turn(page, WIDE)
  expect(await seen(page), 'the section that somebody has read last').toEqual(only('Windows'))
  expect(await top(page, '.tabs-list'), 'its names').toBeGreaterThanOrEqual(0)
  await expect(page.locator('#titel-windows')).toBeInViewport({ ratio: 1 })

  await placeAt(page, '#windows p:nth-of-type(9)', 8)
  await stays('a paragraph far down', '#windows p:nth-of-type(9)', NARROW)
  await stays('a paragraph far down, wide again', '#windows p:nth-of-type(9)', WIDE)

  // The paragraph above gets three times as high: what stood at the upper edge of the window is still there.
  await tab(page, 'Android').click()
  await placeAt(page, '#word', 20)
  await turn(page, NARROW)
  expect(Math.abs((await top(page, '#word')) - 20), 'in a very long paragraph').toBeLessThan(90)

  // The end of a section is still in view while the next one has begun in the upper third. The address names
  // „Android“, which is out of sight.
  await placeAt(page, '#mac p:last-of-type', 60)
  await turn(page, WIDE)
  expect(await seen(page), 'the title in the upper third').toEqual(only('iPhone'))
  await turn(page, NARROW)
  await placeAt(page, '#mac p:last-of-type', 210)
  await turn(page, WIDE)
  expect(await seen(page), 'the title below the upper third').toEqual(only('Mac'))

  // Above the Tabs somebody reads something else.
  await page.evaluate(() => scrollTo(0, 100))
  await twoFrames(page)
  await turn(page, { ...NARROW, height: 300 })
  expect(await page.evaluate(() => scrollY), 'the place above the Tabs').toBe(100)

  // So does somebody below them. While the end of the Tabs is in the window, the script holds it: browsers would
  // hold the section, whose end moves. On 2026-12-23 that text went 2,261 px away in the engine of Safari. Further
  // down Chrome and Firefox keep the place themselves, the engine of Safari 27 only while the window stays as wide
  // as it is. Where a browser does not keep it, the text moves by what the names and the open sections gain or
  // lose, never by the sections that appear.
  for (const place of [5, -200]) {
    for (const anchor of ['auto', 'none']) {
      const name = `a text at ${place} px, overflow-anchor: ${anchor}`
      await page.setViewportSize(WIDE)
      await openTabs(page, {
        width: 'auto',
        content: longPage(1).replace('</section>', `${long}</section>`),
      })
      await page.addStyleTag({ content: `html { overflow-anchor: ${anchor} }` })
      await areTabs(page)
      await tab(page, 'Windows').click()
      await tab(page, 'Windows').evaluate((element) => element.blur())
      await placeAt(page, '#below', place)
      await turn(page, NARROW)
      const isHeld = place > 0 || (anchor === 'auto' && !isSafari)
      const narrow = Math.abs((await top(page, '#below')) - place)
      expect(narrow, name).toBeLessThan(isHeld ? 3 : 330)
      const height = await page.locator('#mac').evaluate((section) => section.offsetHeight)
      expect(height, 'one of the sections that appear').toBeGreaterThan(900)

      // On the way back the open section gets its frame, with 24 px below its text.
      await placeAt(page, '#below', place)
      await turn(page, WIDE)
      const wide = Math.abs((await top(page, '#below')) - place)
      expect(wide, `${name}, wide again`).toBeLessThan(isHeld ? 30 : height)
    }
  }

  // A link to the last section cannot scroll to it where the page ends before.
  await page.setViewportSize(NARROW)
  await openTabs(page, { width: 'auto' })
  await page.getByRole('link', { name: 'Windows' }).last().click()
  await twoFrames(page)
  await turn(page, WIDE)
  expect(await seen(page), 'a section at the end of the page').toEqual(only('Windows'))
  expect(problems).toEqual([])
}

/**
 * Checks that whoever reads the text above the Tabs keeps it when the window gets narrow or wide, although the
 * address still names a section whose title is in the window: after scrolling back up from it, and after something
 * above the Tabs has unfolded or arrived late, which moves them without a scroll. A movement of a few pixels is no
 * going back.
 *
 * @param page - A page.
 */
export async function checkTextAboveTabs(page: Page): Promise<void> {
  const stays = async (name: string, selector: string, to: typeof WIDE): Promise<void> => {
    const before = await top(page, selector)
    await turn(page, to)
    expect(Math.abs((await top(page, selector)) - before), name).toBeLessThan(3)
  }
  const above =
    '<details><summary id="question">Was heißt das?</summary><p style="block-size: 20rem">Das hier.</p></details><p id="above">Davor</p>'
  await page.setViewportSize(WIDE)
  await openTabs(page, {
    width: 'auto',
    content: longPage(12).replace('<div class="tabs">', `${above}<div class="tabs">`),
  })
  await areTabs(page)
  await placeAt(page, '.tabs-list', 60)
  await tab(page, 'Android').click()
  await placeAt(page, '#above', 300)
  await expect(page.locator('#titel-android'), 'still in the window').toBeInViewport({ ratio: 1 })
  await stays('the text above, after a choice', '#above', NARROW)
  await stays('the text above, wide again', '#above', WIDE)

  await placeAt(page, '.tabs-list', 330)
  await tab(page, 'Windows').click()
  await page.evaluate(() => scrollBy(0, -4))
  await twoFrames(page)
  for (const times of ['once', 'twice']) {
    await turn(page, NARROW)
    const title = await top(page, '#titel-windows')
    const state = `the chosen section, after a small movement, ${times}`
    expect(title, state).toBeGreaterThanOrEqual(0)
    expect(title, state).toBeLessThan(NARROW.height / 3 + 1)
    await turn(page, WIDE)
  }

  for (const [from, to] of [
    [WIDE, NARROW],
    [NARROW, WIDE],
  ]) {
    await turn(page, from)
    await page.locator('details').evaluate((details: HTMLDetailsElement) => {
      details.open = false
    })
    await placeAt(page, '#question', 10)
    await page.locator('#question').click()
    await twoFrames(page)
    await stays('what has unfolded above', '#question', to)
  }

  // A picture that loads late, here in the line above the place of the Tabs.
  await page.setViewportSize(WIDE)
  await openTabs(page, { width: 'auto', content: tabs(12) })
  await areTabs(page)
  await twoFrames(page)
  await page
    .locator('main > p')
    .first()
    .evaluate((line) => {
      line.style.blockSize = '25rem'
    })
  await twoFrames(page)
  await stays('what has arrived late above', '#before', NARROW)
}

/**
 * Checks Tabs on a page whose other parts change too. A notice that appears above them later counts like everything
 * else there: on 2026-12-23 the script did not know of it, and a window that got narrow scrolled it out of view.
 * Names at the upper edge of the window are in it, although browsers round their place to half a pixel above it. And
 * a navigation of ours above them, whose menu closes at the same moment, leads to no error: the engine of Safari
 * reported one to the page, because the height of the header changed twice before the next picture.
 *
 * @param page - A page.
 */
export async function checkTabsBelowChanges(page: Page): Promise<void> {
  await page.setViewportSize(WIDE)
  await openTabs(page, { width: 'auto', content: tabs(12) })
  await areTabs(page)
  await page.evaluate(() => {
    const notice = document.createElement('p')
    notice.id = 'notice'
    notice.style.blockSize = '20rem'
    document.querySelector('main')!.before(notice)
  })
  await twoFrames(page)
  await turn(page, NARROW)
  expect(await page.evaluate(() => scrollY), 'with a notice that has appeared above').toBe(0)
  await page.evaluate(() => {
    document.querySelector('#notice')!.style.blockSize = '40rem'
  })
  await twoFrames(page)
  await turn(page, WIDE)
  expect(await page.evaluate(() => scrollY), 'with a notice that has grown').toBe(0)

  for (const height of [500.2, 500.4, 500.6, 500.8]) {
    await openTabs(page, {
      width: 'auto',
      content: longPage(12).replace('60rem', `${height}px`),
    })
    await turn(page, NARROW)
    await placeAt(page, '#titel-mac', 0)
    await turn(page, WIDE)
    expect(Math.abs(await top(page, '.tabs-list')), 'names at the upper edge').toBeLessThan(1)
    await turn(page, NARROW)
    const name = `names below a text ${height} px high`
    expect(Math.abs(await top(page, '.tabs-list')), name).toBeLessThan(1.5)
    await page.setViewportSize(WIDE)
  }

  const [header] = samples('komponenten/navigation', 'html')
  const [script] = samples('komponenten/navigation', 'js')
  await openWithStyles(
    page,
    `${header}<main style="padding: 24px">${tabs(12)}</main><script type="module">${script}\n${SCRIPT}</script>`,
  )
  await areTabs(page)
  await page.evaluate(() => {
    const reported: string[] = []
    addEventListener('error', ({ message }) => reported.push(message))
    Object.assign(window, { reported })
  })
  await turn(page, NARROW)
  await expect(page.locator('.navigation-menu-title')).toBeVisible()
  await turn(page, WIDE)
  expect(await page.evaluate(() => Reflect.get(window, 'reported'))).toEqual([])
}

/**
 * Checks that the focus survives a change of the width: a section or a link that has it keeps it, in the window,
 * and a section that would close stays open. Where the focus would stay behind, on a name far above or on a link in
 * another section than the one that somebody reads, it comes along to that section, as the Tab key would lead
 * there – also after a click with the mouse, then without a ring. In a narrow place the section is a group then,
 * with the name of its link, or screen readers would have nothing but its whole text to say.
 *
 * @param page - A page.
 */
export async function checkTabsFocus(page: Page): Promise<void> {
  const Tab = tabKey(page)
  const focused = (): Promise<string> =>
    page.evaluate(() => {
      const element = document.activeElement!
      const section = element.closest('.tab-panel')
      return section && section !== element ? `link in ${section.id}` : element.id
    })
  const isInWindow = (): Promise<boolean> =>
    page.evaluate(() => {
      const { top: start } = document.activeElement!.getBoundingClientRect()
      return start >= 0 && start < innerHeight - 40
    })
  const group = page.getByRole('group', { name: 'Android', exact: true })
  await page.setViewportSize(WIDE)
  await openTabs(page, { width: 'auto', content: longPage(12) })
  await areTabs(page)
  await placeAt(page, '.tabs-list', 100)

  // On a name: the list is out of sight, and the next step with the Tab key would lead back up to it.
  await focusByKeys(page, '.tab')
  for (let steps = 0; steps < 2; steps++) await page.keyboard.press('ArrowRight')
  // The engine of Safari scrolls to what has the focus a moment after the key.
  await twoFrames(page)
  await turn(page, NARROW)
  expect(await focused(), 'the focus of a name').toBe('android')
  expect(await isInWindow(), 'the focus of a name').toBe(true)
  await expect(group, 'a section with the focus').toBeFocused()
  await turn(page, WIDE)
  expect(await seen(page)).toEqual(only('Android'))
  expect(await focused(), 'the focus of a section, wide again').toBe('android')
  await expect(page.getByRole('tabpanel', { name: 'Android', exact: true })).toBeFocused()
  await turn(page, NARROW)
  expect(await focused(), 'the focus of a section').toBe('android')
  await expect(group, 'a section that keeps the focus').toBeFocused()
  await page.keyboard.press(Tab)
  expect(await focused(), 'the next step').toBe('link in android')

  // After a click with the mouse, too: the Tab key would lead back up to the list otherwise.
  await turn(page, WIDE)
  await placeAt(page, '.tabs-list', 100)
  await tab(page, 'iPhone').click()
  await twoFrames(page)
  await turn(page, NARROW)
  expect(await focused(), 'the focus of a name that was clicked').toBe('iphone')
  expect(
    await page.locator('#iphone').evaluate((section) => section.matches(':focus-visible')),
    'a ring after a click',
  ).toBe(false)
  await page.keyboard.press(Tab)
  expect(await focused(), 'the next step after a click').toBe('link in iphone')

  // On a link far down in a section.
  await page.locator('#android a').nth(7).focus()
  await twoFrames(page)
  for (const window of [WIDE, NARROW, WIDE]) {
    await turn(page, window)
    expect(await focused(), 'the focus of a link').toBe('link in android')
    expect(await isInWindow(), 'the focus of a link').toBe(true)
    if (window === WIDE) expect(await seen(page)).toEqual(only('Android'))
  }

  // On a link in the lower half, while the section before it still ends above: its own section is the open one.
  await turn(page, NARROW)
  await focusByKeys(page, '#windows a')
  await placeAt(page, '#windows', 400)
  await turn(page, WIDE)
  expect(await seen(page), 'the section of a link in the lower half').toEqual(only('Windows'))
  expect(await focused(), 'a link in the lower half').toBe('link in windows')
  expect(await isInWindow(), 'a link in the lower half').toBe(true)

  // Whoever has scrolled on reads another section, and the focus comes along.
  await turn(page, NARROW)
  await placeAt(page, '#iphone', 100)
  await turn(page, WIDE)
  expect(await seen(page), 'the section that somebody reads').toEqual(only('iPhone'))
  expect(await focused(), 'the focus comes along').toBe('iphone')

  // Below the Tabs nobody reads a section: the one with the focus stays open.
  await turn(page, NARROW)
  await focusByKeys(page, '#iphone a')
  await placeAt(page, '#below', -200)
  await turn(page, WIDE)
  expect(await seen(page), 'the section with the focus').toEqual(only('iPhone'))
  expect(await focused(), 'the section with the focus').toBe('link in iphone')

  // On a name in the list: with room again it is the chosen one, as every name with the focus.
  await turn(page, NARROW)
  await placeAt(page, '.tabs-list', 100)
  await focusByKeys(page, '.tab >> nth=2')
  await turn(page, WIDE)
  expect(await seen(page), 'a name with the focus').toEqual(only('Android'))
  expect(await focused(), 'a name with the focus').toBe('android-tab')
}

/**
 * Checks Tabs in a dialog that scrolls: there too somebody keeps the paragraph that they read, and the page behind
 * the dialog stays where it is, also where the dialog ends before the paragraph is back in its place.
 *
 * @param page - A page.
 */
export async function checkTabsInDialog(page: Page): Promise<void> {
  await page.setViewportSize(WIDE)
  await openTabs(page, {
    width: 'auto',
    content: `<p style="block-size: 200rem"></p><div id="dialog" style="position: fixed; inset: 40px 16px; overflow: auto; background: Canvas">${longPage(12)}</div>`,
  })
  await areTabs(page)
  await page.evaluate(() => scrollTo(0, 400))
  await page.locator('#dialog').evaluate((dialog) => {
    const list = dialog.querySelector('.tabs-list')!
    dialog.scrollTop += list.getBoundingClientRect().top - 100
  })
  await tab(page, 'iPhone').click()
  const read = async (selector: string): Promise<void> => {
    await page.locator('#dialog').evaluate((dialog, paragraph) => {
      dialog.scrollTop += dialog.querySelector(paragraph)!.getBoundingClientRect().top - 10
    }, selector)
    await twoFrames(page)
  }
  await read('#iphone p:nth-of-type(6)')
  for (const window of [NARROW, WIDE]) {
    await turn(page, window)
    const place = await top(page, '#iphone p:nth-of-type(6)')
    expect(Math.abs(place - 10), 'the paragraph').toBeLessThan(3)
    expect(await page.evaluate(() => scrollY), 'the page behind').toBe(400)
  }

  // Wide again, only two paragraphs follow the one that somebody reads.
  await turn(page, NARROW)
  await page.locator('#below').evaluate((element) => element.remove())
  await read('#iphone p:nth-of-type(10)')
  await turn(page, WIDE)
  expect(await seen(page), 'at the end of the dialog').toEqual(only('iPhone'))
  expect(await top(page, '#iphone p:nth-of-type(10)'), 'at the end of it').toBeGreaterThan(300)
  expect(await page.evaluate(() => scrollY), 'the page behind the end of the dialog').toBe(400)
}

/**
 * Checks that paper shows every section with its title, whichever is chosen, and leaves the names out: with the
 * script, without it, and by CSS alone, because a browser may print before the script has answered – also one that
 * does not know `until-found`.
 *
 * @param page - A page.
 */
export async function checkTabsOnPaper(page: Page): Promise<void> {
  await openTabs(page)
  await areTabs(page)
  await tab(page, 'Android').click()
  const chosen = await page.locator('#room').innerHTML()
  expect(chosen).toContain('hidden="until-found"')
  for (const [name, options] of Object.entries({
    'with the script': { script: true },
    'without a script': { script: false },
    'before the script': { script: false, content: chosen },
    // They hide every element with the attribute, whatever its value: a rule of the browser, weaker than ours.
    'in older browsers': {
      script: false,
      content: `<style>@layer theme { [hidden] { display: none } }</style>${chosen}`,
    },
  })) {
    await page.emulateMedia({ media: null })
    await openTabs(page, options)
    if (options.script) await areTabs(page)
    await page.emulateMedia({ media: 'print' })
    for (const [id, , title] of SECTIONS) {
      await expect(page.locator(`#titel-${id}`), name).toHaveText(title)
      await expect(page.locator(`#titel-${id}`), name).toBeVisible()
      await expect(page.locator(`#${id} p`), name).toBeVisible()
    }
    await expect(page.locator('.tabs-list'), name).toBeHidden()
    const heights = await page
      .locator('.tab-panel')
      .evaluateAll((panels) => panels.map((panel) => panel.getBoundingClientRect().height))
    for (const height of heights)
      expect(height, `${name}: a section with its text`).toBeGreaterThan(50)
  }
}
