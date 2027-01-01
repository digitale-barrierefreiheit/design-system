/**
 * The column of an app that people shrink to the symbols of its areas (docs/layouts/app-im-browser.md, D-115), on the
 * sample pages of an invented app, which consist of the HTML and the scripts that the manual prints.
 *
 * For the tests in every engine.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { nameSign } from './above-page'
import { LOOKS, openWithColumn, SMALL_APP, WITHOUT_TENANT } from './app-frame'
import { brokenWords } from './broken-words'
import { farthestApart, LOOKS_THE_SAME, luminance, ratio, shownAt } from './contrast'
import { laidOut, openSample, PHONE, setMenu, WIDE } from './frame'
import { pressTab } from './manual-navigation'
import { setTextSize } from './reader-settings'

/** The looks with nothing but a plain list of areas in their column: only these have the button. */
export const SHRINKING = LOOKS.filter(({ canShrink }) => canShrink)

/** What the areas are called, seen or hidden, with the number of what waits there. */
const AREAS = [
  'Übersicht',
  'Prüfungen',
  'Mängel, 12 offen',
  'Berichte',
  'Vorlagen',
  'Einstellungen',
]

/** The button and the areas, from the top to the bottom. */
const TARGETS = '.app-areas :is(.app-column-button, .navigation-list:not(.app-account) a)'

/** For how long after a change no click counts, in ms, with some room for a busy computer. */
const PAUSE = 600

const columnButton = (page: Page): Locator => page.locator('.app-column-button')

/** How many areas have a name that people can read, and how many buttons of a column show. */
const shown = (page: Page): Promise<{ names: number; buttons: number }> =>
  page.evaluate(() => ({
    names: [...document.querySelectorAll<HTMLElement>('.app-area-name')].filter(
      ({ offsetWidth }) => offsetWidth > 1,
    ).length,
    buttons: [...document.querySelectorAll('.app-column-button')].filter(
      (button) => button.getClientRects().length,
    ).length,
  }))

const WITH_NAMES = { names: AREAS.length, buttons: 1 }
const WITH_SYMBOLS = { names: 0, buttons: 1 }
const WITHOUT_BUTTON = { names: AREAS.length, buttons: 0 }

/** Where everything stands that could move: the left and upper edge, width and height of each, in px. */
const places = (page: Page) =>
  page.evaluate((targets) => {
    const boxesOf = (selector: string) =>
      [...document.querySelectorAll(selector)]
        .filter((element) => element.getClientRects().length)
        .map((element) => {
          const { x, y, width, height } = element.getBoundingClientRect()
          return [x, y, width, height]
        })
    return {
      column: parseFloat(
        getComputedStyle(document.querySelector('.app-frame')!).gridTemplateColumns,
      ),
      targets: boxesOf(targets),
      symbols: boxesOf(`:is(${targets}) .icon`),
      bar: boxesOf('.app-name img, .app-tenant > *, .app-bar .app-account a, .app-bar .appearance'),
      title: boxesOf('main h1'),
    }
  }, TARGETS)

/** How far boxes lie apart at most, in px: browsers compute the same place with a rest of less than a tenth. */
const apart = (some: number[][], others: number[][]): number => {
  expect(some).toHaveLength(others.length)
  return Math.max(
    ...some.flatMap((box, i) => box.map((value, j) => Math.abs(value - others[i][j]))),
  )
}

/**
 * Checks the button above the areas: it says what it does next, and hides and shows their names while nothing but these
 * and the content moves. Screen readers find the areas under the same names all the time.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkColumnButton(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openWithColumn(page, path, 'names')
  const column = page.locator('.app-areas')
  const named = (name: string) => column.getByRole('button', { name, exact: true })
  const checkNames = async (when: string) => {
    for (const name of AREAS)
      await expect(column.getByRole('link', { name, exact: true }), when).toHaveCount(1)
  }

  await expect(named('Nur Symbole zeigen')).toBeVisible()
  await checkNames('with their names')
  const before = await places(page)
  expect(before.column).toBe(256)
  expect(before.targets).toHaveLength(AREAS.length + 1)
  const inColumn = ([x, y, , height]: number[], width: number) => [x, y, width, height]
  expect(
    apart(
      before.targets,
      before.targets.map(([, y]) => [12, y, 232, 48]),
    ),
  ).toBeLessThan(0.1)
  // All symbols are equally large and stand one below the other, that of the button, too.
  expect(
    apart(
      before.symbols,
      before.targets.map(([, y]) => [24, y + 12, 24, 24]),
    ),
  ).toBeLessThan(0.1)

  await named('Nur Symbole zeigen').click()
  await expect(named('Namen zeigen')).toBeVisible()
  await expect(named('Nur Symbole zeigen')).toHaveCount(0)
  await checkNames('with symbols alone')
  const after = await places(page)
  expect(after.column).toBe(72)
  expect(apart(after.symbols, before.symbols), 'px that a symbol moves').toBeLessThan(0.1)
  expect(apart(after.bar, before.bar), 'px that something in the bar moves').toBeLessThan(0.1)
  expect(
    apart(
      after.targets,
      before.targets.map((box) => inColumn(box, 48)),
    ),
  ).toBeLessThan(0.1)
  expect(before.title[0][0] - after.title[0][0], 'px more for the content').toBeCloseTo(184, 0)

  await page.waitForTimeout(PAUSE)
  await named('Namen zeigen').click()
  const again = await places(page)
  for (const part of ['targets', 'symbols', 'bar', 'title'] as const)
    expect(apart(again[part], before[part]), `${part} with the names again`).toBeLessThan(0.1)
}

/**
 * Checks where a choice from before changes nothing and no button shows: in a window without a column, on paper, without
 * JavaScript, and where the column holds more than a plain list of areas or there is none. Such a page does not even
 * load the script.
 *
 * @param page - The page, in any engine.
 */
export async function checkWithoutButton(page: Page): Promise<void> {
  const [{ path }] = SHRINKING
  await page.setViewportSize(WIDE)
  await openWithColumn(page, path, 'symbols')
  expect(await shown(page)).toEqual(WITH_SYMBOLS)
  for (const size of [{ width: 1023, height: 800 }, PHONE]) {
    await page.setViewportSize(size)
    await setMenu(page, true)
    expect(await shown(page), `at ${size.width} px`).toEqual(WITHOUT_BUTTON)
    const symbols = page.locator(`:is(${TARGETS}) .icon`).filter({ visible: true })
    await expect(symbols, `at ${size.width} px`).toHaveCount(AREAS.length)
  }
  await page.setViewportSize({ width: 1024, height: 800 })
  await laidOut(page)
  expect(await shown(page), 'at 1024 px').toEqual(WITH_SYMBOLS)
  await page.emulateMedia({ media: 'print' })
  await page.setViewportSize({ width: 718, height: 1047 })
  await expect(page.locator('.app-areas .navigation-menu, .app-column-button')).toHaveCount(2)
  for (const part of await page.locator('.app-areas .navigation-menu, .app-column-button').all())
    await expect(part).toBeHidden()
  await page.emulateMedia({ media: 'screen' })
  await page.setViewportSize(WIDE)

  const script = page.locator('script[src$="/column.js"]')
  await expect(script).toHaveCount(1)
  for (const { path: other, canShrink } of LOOKS) {
    if (canShrink) continue
    await openSample(page, other)
    expect(await shown(page), other).toEqual(WITHOUT_BUTTON)
    await expect(script, other).toHaveCount(0)
  }
  for (const other of [WITHOUT_TENANT, SMALL_APP]) {
    await openSample(page, other)
    await expect(columnButton(page), other).toHaveCount(0)
    await expect(script, other).toHaveCount(0)
  }

  const without = await page
    .context()
    .browser()!
    .newPage({
      baseURL: new URL(page.url()).origin,
      javaScriptEnabled: false,
      viewport: WIDE,
    })
  await openSample(without, path)
  expect(await shown(without), 'without JavaScript').toEqual(WITHOUT_BUTTON)
  await without.close()
}

/**
 * Checks that the browser remembers the choice, without a cookie: the next page shows it from the start, before the other
 * scripts of the app run, and so does a page to which „Zurück“ leads. Where the browser keeps nothing for a website, as some
 * do in a private window, the choice holds on the page that is open.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose column shrinks.
 * @param next - Address of another page with the same frame.
 */
export async function checkColumnMemory(page: Page, path: string, next: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  expect(await shown(page), 'at first').toEqual(WITH_NAMES)
  await columnButton(page).click()
  expect(await page.evaluate(() => localStorage.getItem('dbf-app-column'))).toBe('symbols')
  expect(await page.context().cookies()).toEqual([])

  await page.route(/\/muster\.js/, (route) => route.abort())
  await openSample(page, next)
  expect(await shown(page), 'on the next page').toEqual(WITH_SYMBOLS)
  // Nothing is painted before this script has run.
  const script = page.locator('head > script[src$="/column.js"]')
  expect(
    await script.evaluate(({ async, defer, type }: HTMLScriptElement) => [async, defer, type]),
  ).toEqual([false, false, ''])
  await columnButton(page).click()
  expect(await shown(page), 'after a press there').toEqual(WITH_NAMES)
  await page.unroute(/\/muster\.js/)
  await page.evaluate(() => setTimeout(() => history.back()))
  await page.waitForURL(`**/muster${path}`)
  await expect.poll(() => shown(page), 'after „Zurück“').toEqual(WITH_NAMES)
  // Browsers that bring a page back from their memory run no script of it again, but tell it so.
  await page.evaluate(() => {
    localStorage.setItem('dbf-app-column', 'symbols')
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))
  })
  expect(await shown(page), 'after „Zurück“ from the memory').toEqual(WITH_SYMBOLS)

  const forgetful = await page
    .context()
    .browser()!
    .newPage({
      baseURL: new URL(page.url()).origin,
      viewport: WIDE,
    })
  await forgetful.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Nothing is kept here.', 'SecurityError')
      },
    }),
  )
  const errors: string[] = []
  forgetful.on('pageerror', ({ message }) => errors.push(message))
  await openSample(forgetful, path)
  await columnButton(forgetful).click()
  expect(await shown(forgetful), 'where nothing is kept').toEqual(WITH_SYMBOLS)
  await forgetful.waitForTimeout(PAUSE)
  await columnButton(forgetful).click()
  expect(await shown(forgetful), 'where nothing is kept').toEqual(WITH_NAMES)
  expect(errors).toEqual([])
  await forgetful.close()
}

/**
 * Checks that one press counts once: the second click of a double click hits neither the button nor the link that lies
 * under the pointer by then, and a held Enter key and two quick presses of a key change the column once.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkColumnPresses(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  await page.evaluate(() => {
    const link = document.createElement('a')
    Object.assign(link, { id: 'beside', href: '#beside' })
    link.style.cssText = 'display: block; block-size: 300px; margin-block-start: -40px'
    document.querySelector('main')!.prepend(link)
  })
  const { x, y, height } = (await columnButton(page).boundingBox())!
  // On the last of its words
  const at = [x + 150, y + height / 2] as const
  await page.mouse.dblclick(...at)
  expect(await shown(page), 'after a double click').toEqual(WITH_SYMBOLS)
  expect(
    await page.evaluate(([left, top]) => document.elementFromPoint(left, top)?.id, at),
    'what lies under the pointer now',
  ).toBe('beside')
  expect(page.url()).not.toContain('#')
  await page.waitForTimeout(PAUSE)
  await page.mouse.click(...at)
  await expect(page, 'the next click counts').toHaveURL(/#beside$/)

  await columnButton(page).focus()
  for (let press = 0; press < 4; press++) {
    await page.keyboard.down('Enter')
    await page.waitForTimeout(press ? 40 : PAUSE)
  }
  await page.keyboard.up('Enter')
  expect(await shown(page), 'after a held Enter key').toEqual(WITH_NAMES)
  await page.waitForTimeout(PAUSE)
  for (let press = 0; press < 2; press++) await page.keyboard.press('Space')
  expect(await shown(page), 'after the space bar, twice at once').toEqual(WITH_SYMBOLS)
  // Whoever goes on with the keyboard at once hits what they have chosen.
  await page.locator('#beside').evaluate((link) => {
    history.replaceState(null, '', location.pathname)
    link.focus()
  })
  await page.keyboard.press('Enter')
  await expect(page, 'a key on something else right after it').toHaveURL(/#beside$/)
}

/**
 * Checks that the focus ring around a symbol is whole in contrast themes: the entries stand right below each other there,
 * and the border at the start of the next one would lie over a piece of its lower line.
 *
 * @param page - The page, in an engine that can show contrast themes in a test.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkColumnRing(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await page.emulateMedia({ forcedColors: 'active' })
  await openWithColumn(page, path, 'symbols')
  await page.addStyleTag({ content: '.tooltip { display: none !important }' })
  for (const index of [0, 1, 3]) {
    const target = page.locator(TARGETS).nth(index)
    await target.evaluate((element) => (element as HTMLElement).focus({ focusVisible: true }))
    const { x, y, width, height } = (await target.boundingBox())!
    // The ring is 3 px wide and 2 px away.
    const points = Array.from({ length: 24 }, (_, step) => ({
      x: x + 1 + (step * (width - 2)) / 23,
      y: y + height + 3.5,
    }))
    const colors = new Set(await shownAt(page, points))
    expect([...colors], `the lower line of the ring around target ${index}`).toHaveLength(1)
    const [surface] = await shownAt(page, [{ x: x + width + 12, y: y + height / 2 }])
    expect([...colors][0], 'the ring beside the surface').not.toBe(surface)
  }
  await page.emulateMedia({ forcedColors: 'none' })
}

/**
 * Checks that whoever reads keeps the line while the column changes: what begins at the top of the window stays there,
 * between texts and tables whose lines break anew.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkPlaceBesideColumn(page: Page, path: string): Promise<void> {
  await page.setViewportSize({ width: 1100, height: 800 })
  await openSample(page, path)
  await page.evaluate(() => {
    const main = document.querySelector('main')!
    const table = main.querySelector('.table-scroll')!.outerHTML
    const sentence =
      'Wer mit einem Screenreader arbeitet, hört zuerst den Namen des Feldes und danach den Hinweis dazu. '
    for (let i = 0; i < 40; i++)
      main.insertAdjacentHTML(
        'beforeend',
        `${i % 4 ? '' : table}<p class="long" style="max-inline-size: none">${sentence.repeat(3 + ((i * 7) % 9))}</p>`,
      )
    scrollTo({ top: 2600, behavior: 'instant' })
  })
  await laidOut(page)
  await page.evaluate(() => {
    const first = [...document.querySelectorAll('.long')].find(
      (paragraph) => paragraph.getBoundingClientRect().top > 0,
    )!
    first.id = 'first'
  })
  const first = page.locator('#first')
  const measure = () =>
    first.evaluate((paragraph) => {
      const { top, width } = paragraph.getBoundingClientRect()
      return { top, width }
    })
  const before = await measure()
  for (let press = 1; press <= 4; press++) {
    // At its symbol, which stays under the pointer.
    await columnButton(page).click({ position: { x: 20, y: 20 } })
    await laidOut(page)
    const now = await measure()
    expect(now.width - before.width, 'px more for the text').toBeCloseTo(press % 2 ? 184 : 0, 0)
    // The engine of Safari scrolls by whole pixels only, and always rounds down by itself.
    expect(
      Math.abs(now.top - before.top),
      `px that the text has moved after ${press} presses`,
    ).toBeLessThan(0.6)
    await page.waitForTimeout(PAUSE)
  }
}

/**
 * Checks the signs beside the symbols: each names its area, with the number, 8 px beside the target and at half its height,
 * on the side of the content, also from right to left. With the keyboard the sign of the button appears in the moment in
 * which its words go. Where the names show, there is none, and none stays without a word once they are back, by the
 * keyboard or under a pointer that rests on the button.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkColumnSigns(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openWithColumn(page, path, 'symbols')
  const targets = page.locator(TARGETS)
  const sign = nameSign(page)
  for (const direction of ['ltr', 'rtl']) {
    await page.evaluate((value) => (document.documentElement.dir = value), direction)
    for (const [index, name] of ['Namen zeigen', ...AREAS].entries()) {
      await targets.nth(index).hover()
      await expect(sign).toHaveText(name)
      const [target, box] = [(await targets.nth(index).boundingBox())!, (await sign.boundingBox())!]
      const where = `${name}, ${direction}`
      const gap =
        direction === 'ltr' ? box.x - target.x - target.width : target.x - box.x - box.width
      expect(gap, `px beside ${where}`).toBeCloseTo(8, 0)
      expect(
        Math.abs(box.y + box.height / 2 - target.y - target.height / 2),
        `px from the middle of ${where}`,
      ).toBeLessThan(1.5)
    }
    await page.mouse.move(640, 700)
    await expect(sign).toHaveCount(0)
  }

  await openWithColumn(page, path, 'names')
  for (let index = 0; index <= AREAS.length; index++) {
    await targets.nth(index).hover()
    await page.waitForTimeout(350)
    await expect(sign, 'beside a name that shows').toHaveCount(0)
  }
  await page.mouse.move(640, 700)
  await page.locator('.contrast-switch input').first().focus()
  await pressTab(page)
  await expect(columnButton(page)).toBeFocused()
  await expect(sign).toHaveCount(0)
  await page.keyboard.press('Enter')
  await expect(sign, 'as its words go').toHaveText('Namen zeigen', { timeout: 300 })
  await pressTab(page)
  await expect(sign).toHaveText(AREAS[0])
  await pressTab(page, true)
  await expect(sign).toHaveText('Namen zeigen')
  await page.waitForTimeout(PAUSE)
  await page.keyboard.press('Enter')
  expect(await shown(page)).toEqual(WITH_NAMES)
  await expect(sign, 'once the names are back').toHaveCount(0)
  await page.waitForTimeout(350)
  await expect(sign, 'nor a moment later, without a word').toHaveCount(0)

  // The pointer rests on the button with which somebody brings the names back, and then on an area beside it.
  for (const [index, name] of ['Namen zeigen', AREAS[0]].entries()) {
    await openWithColumn(page, path, 'symbols')
    await targets.nth(index).hover()
    await expect(sign).toHaveText(name)
    await columnButton(page).evaluate((button: HTMLElement) => button.click())
    expect(await shown(page)).toEqual(WITH_NAMES)
    await expect(sign, `beside „${name}“, which shows again`).toHaveCount(0)
    await page.waitForTimeout(350)
    await expect(sign, `a moment later, without a word beside „${name}“`).toHaveCount(0)
  }
}

/**
 * Checks the dot that takes the place of a number: it stands out from the column by 3 : 1 in every mode, in both colors of
 * such numbers, and is missing where nothing waits.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkColumnDot(page: Page, path: string): Promise<void> {
  const usual = { contrast: 'no-preference', forcedColors: 'none' } as const
  const hasForcedColors = page.context().browser()!.browserType().name() !== 'webkit'
  await page.setViewportSize(WIDE)
  await openWithColumn(page, path, 'symbols')
  const area = page.locator('.app-areas a', { has: page.locator('.badge-count') })
  const number = area.locator('.badge-count')
  const { x, y } = (await area.boundingBox())!
  for (const colorScheme of ['light', 'dark'] as const)
    for (const setting of [
      {},
      { contrast: 'more' } as const,
      ...(hasForcedColors ? [{ forcedColors: 'active' } as const] : []),
    ])
      for (const isQuiet of [false, true]) {
        await page.emulateMedia({ ...usual, colorScheme, ...setting })
        await number.evaluate(
          (element, value) => element.classList.toggle('badge-count-quiet', value),
          isQuiet,
        )
        await page.mouse.move(640, 700)
        const [middle, edge, surface] = await shownAt(page, [
          { x: x + 42, y: y + 12 },
          { x: x + 48.5, y: y + 12 },
          { x: x + 44, y: y + 42 },
        ])
        const against = (color: string) => ratio(luminance(color), luminance(surface))
        expect(
          Math.max(against(middle), against(edge)),
          `${middle} with an edge in ${edge} on ${surface}, ${colorScheme}, ${JSON.stringify(setting)}, ${isQuiet ? 'quiet' : 'usual'}`,
        ).toBeGreaterThanOrEqual(3)
      }
  await page.emulateMedia({ ...usual, colorScheme: 'light' })
  const dot = () => area.evaluate((link) => getComputedStyle(link, '::after').content)
  expect(await dot()).not.toBe('none')
  await number.evaluate((element) => element.replaceChildren())
  expect(await dot(), 'the dot where nothing waits').toBe('none')
}

/**
 * Checks that the button, and a symbol alone, answer a pointer in every mode.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkColumnPointer(page: Page, path: string): Promise<void> {
  const hasForcedColors = page.context().browser()!.browserType().name() !== 'webkit'
  await page.setViewportSize(WIDE)
  for (const choice of ['names', 'symbols'] as const) {
    await openWithColumn(page, path, choice)
    // The sign with the name is not what this check is about.
    await page.addStyleTag({ content: '.tooltip { display: none !important }' })
    for (const forcedColors of hasForcedColors
      ? (['none', 'active'] as const)
      : (['none'] as const)) {
      await page.emulateMedia({ forcedColors })
      for (const index of choice === 'names' ? [0] : [0, 1, 3]) {
        const target = page.locator(TARGETS).nth(index)
        const { x, y, width, height } = (await target.boundingBox())!
        const picture = async () => {
          await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)))
          return page.screenshot({ clip: { x, y, width, height } })
        }
        await page.mouse.move(640, 700)
        const before = await picture()
        await target.hover()
        expect(
          await farthestApart(page, before, await picture()),
          `target ${index} with ${choice}, forced colors ${forcedColors}`,
        ).toBeGreaterThan(LOOKS_THE_SAME)
      }
    }
    await page.emulateMedia({ forcedColors: 'none' })
  }
}

/**
 * Checks the column with text of 200 %, in the narrowest window that still has one and in a wider one: no word breaks,
 * and every target stays inside. Only Chromium lets a test change the text size that media queries follow.
 *
 * @param page - The page, in Chromium.
 * @param path - Address of a sample page whose column shrinks.
 */
export async function checkColumnWithLargeText(page: Page, path: string): Promise<void> {
  await setTextSize(page, 32)
  for (const width of [2048, 2560])
    for (const choice of ['names', 'symbols'] as const) {
      await page.setViewportSize({ width, height: 1400 })
      await openWithColumn(page, path, choice)
      const where = `${choice} at ${width} px`
      expect(await shown(page), where).toEqual(choice === 'names' ? WITH_NAMES : WITH_SYMBOLS)
      expect(await brokenWords(page, TARGETS), where).toEqual([])
      const beyond = await page.evaluate((targets) => {
        const column = document.querySelector('.app-areas')!
        const end = column.getBoundingClientRect().right
        const widest = Math.max(
          ...[...document.querySelectorAll(targets)].map((e) => e.getBoundingClientRect().right),
        )
        return [widest - end, column.scrollWidth - column.clientWidth]
      }, TARGETS)
      expect(Math.max(...beyond), `px beyond the column, ${where}`).toBeLessThanOrEqual(0)
    }
}
