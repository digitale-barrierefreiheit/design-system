/**
 * The button „Mehr Kontrast“ (D-088, docs/komponenten/header.md) beside the switch for light and dark mode: on the sample
 * pages (docs/.vitepress/samples.ts), which consist of the HTML and the scripts that the manual prints, in the strip of a
 * header or the bar of an app and once more at the end of the menu, and in the header of the manual itself.
 *
 * For the tests in every engine.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { PHONE, WIDE, laidOut, openSample, setMenu } from './frame'
import { setTextSize } from './reader-settings'

/** Where the button stands on a sample page. In the manual both are the same one. */
export const contrastButtons = (page: Page): { above: Locator; inMenu: Locator } => ({
  above: page.locator('header .contrast-switch').first(),
  inMenu: page.locator('header .contrast-switch').last(),
})

/** The checkbox of a button, which its words name, seen or hidden. */
const box = (button: Locator): Locator =>
  button.getByRole('checkbox', { name: 'Mehr Kontrast', exact: true })

/** The color of links on the page, one of the roles that get stronger. */
const linkColor = (page: Page): Promise<string> =>
  page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--dbf-color-role-link').trim(),
  )

/** What the page has stored about more contrast. */
const stored = (page: Page): Promise<string | null> =>
  page.evaluate(() => localStorage.getItem('dbf-contrast'))

/**
 * Checks what the button does on a website or in an app: the page gets the same colors as on a device whose owner has
 * asked for more contrast, on the next page, too, both buttons show the same, and without a cookie. On such a device it
 * could add nothing and is missing.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 * @param next - Address of another page with the same frame.
 */
export async function checkContrastButton(page: Page, path: string, next: string): Promise<void> {
  const { above, inMenu } = contrastButtons(page)
  await page.emulateMedia({ colorScheme: 'light', contrast: 'more' })
  await openSample(page, path)
  for (const size of [PHONE, WIDE]) {
    await page.setViewportSize(size)
    await setMenu(page, true)
    await expect(page.locator('header .color-scheme-switch').filter({ visible: true })).toHaveCount(
      1,
    )
    for (const button of [above, inMenu]) await expect(button).toBeHidden()
  }
  const stronger = await linkColor(page)
  await page.emulateMedia({ contrast: 'no-preference' })
  const usual = await linkColor(page)
  expect(usual).not.toBe(stronger)

  await expect(box(above)).not.toBeChecked()
  // In the strip it shows a symbol alone, in the menu its words alone.
  await expect(above.locator('.icon-contrast')).toBeVisible()
  await expect(above.locator('.visually-hidden')).toHaveText('Mehr Kontrast')
  await box(above).click()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-contrast', 'more')
  expect(await linkColor(page)).toBe(stronger)
  expect(await stored(page)).toBe('more')
  expect(await page.context().cookies()).toEqual([])

  await page.setViewportSize(PHONE)
  await openSample(page, next)
  expect(await linkColor(page), 'on the next page').toBe(stronger)
  await setMenu(page, true)
  await expect(above).toBeHidden()
  await expect(box(inMenu)).toBeChecked()
  await expect(inMenu.locator('.icon, .visually-hidden')).toHaveCount(0)
  // Enter switches it once, like every toggle button, also while somebody holds the key.
  await box(inMenu).focus()
  for (let press = 0; press < 4; press++) await page.keyboard.down('Enter')
  await page.keyboard.up('Enter')
  await expect(box(inMenu)).not.toBeChecked()
  await expect(page.locator('html')).not.toHaveAttribute('data-dbf-contrast')
  expect(await linkColor(page)).toBe(usual)
  expect(await stored(page)).toBeNull()
  await page.setViewportSize(WIDE)
  await expect(box(above)).not.toBeChecked()
}

/**
 * Checks that a stored choice shows before any script of the website runs, and that the button waits for its own, because
 * nobody could use it before that.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkContrastBeforeScript(page: Page, path: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  const { above } = contrastButtons(page)
  const place = () =>
    above.evaluate((element) => {
      const { x, y, width, height } = element.getBoundingClientRect()
      return [x, y, width, height].map((value) => Math.round(value * 100) / 100)
    })
  const shown = await place()
  const usual = await linkColor(page)
  await page.evaluate(() => localStorage.setItem('dbf-contrast', 'more'))
  await page.route(/\/muster\.js/, (route) => route.abort())
  await openSample(page, path)
  expect(await linkColor(page)).not.toBe(usual)
  await expect(above).toBeHidden()
  // It keeps its room, so nothing moves once it shows.
  expect(await place()).toEqual(shown)
  await page.unroute(/\/muster\.js/)
}

/**
 * Checks that a choice holds however soon somebody leaves the page after it, that another tab follows it, and that a page
 * to which „Zurück“ leads shows what holds by then.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 * @param next - Address of another page with the same frame.
 */
export async function checkContrastElsewhere(
  page: Page,
  path: string,
  next: string,
): Promise<void> {
  await openSample(page, path)
  const { origin } = new URL(page.url())
  // Two tabs share what the browser keeps for a website only within one context.
  const context = await page.context().browser()!.newContext({ baseURL: origin, viewport: WIDE })
  const [first, second] = [await context.newPage(), await context.newPage()]
  await openSample(second, next)
  await openSample(first, path)
  await contrastButtons(first).above.evaluate((button, address) => {
    button.querySelector('input')!.click()
    location.assign(address)
  }, `/muster${next}`)
  await first.waitForURL(`**/muster${next}`)
  for (const tab of [first, second]) {
    await expect(tab.locator('html')).toHaveAttribute('data-dbf-contrast', 'more')
    await expect(box(contrastButtons(tab).above)).toBeChecked()
  }
  await box(contrastButtons(first).above).click()
  await first.evaluate(() => setTimeout(() => history.back()))
  await first.waitForURL(`**/muster${path}`)
  await expect(first.locator('html')).not.toHaveAttribute('data-dbf-contrast')
  await expect(box(contrastButtons(first).above)).not.toBeChecked()
  await context.close()
}

/**
 * Checks that the switch and the button stand side by side as one group, equally high and 8 px apart, that the button is
 * a circle and every part of both a target of 44 px, that all of it stays between the margins of the page, and that all
 * symbols are equally large. Only where four such targets are wider than the window, as on a phone at 200 % zoom, does the
 * button stand below the switch. In the menu it shows its words, below the switch.
 *
 * @param page - The page, in any engine, already open at the width to look at.
 * @param where - What the message of a failure says about it.
 */
export async function checkAppearance(page: Page, where: string): Promise<void> {
  await laidOut(page)
  const found = await page.evaluate(() => {
    const appearance = [...document.querySelectorAll('header .appearance')].find(
      (element) => element.getClientRects().length > 0,
    )!
    const boxOf = (element: Element) => {
      const { left, right, top, width, height } = element.getBoundingClientRect()
      return { left, right, top, width, height }
    }
    const group = appearance.querySelector('.segmented-button')!
    const button = appearance.querySelector('.toggle-button')!
    const content = document.querySelector('main :is(h1, p)')!
    // Words that only screen readers get have a box of 1 px.
    const showsWords = [...button.childNodes].some((node) =>
      node instanceof HTMLElement
        ? !node.matches('input, .icon') && node.offsetWidth > 1
        : node.textContent!.trim() !== '',
    )
    return {
      group: boxOf(group),
      button: boxOf(button),
      segments: [...group.querySelectorAll('.segment')].map(boxOf),
      showsWords,
      symbols: [...appearance.querySelectorAll('.icon')].map((icon) => boxOf(icon).width),
      margin: content.getBoundingClientRect().left,
      beyond: document.documentElement.scrollWidth - innerWidth,
      window: innerWidth,
    }
  })
  const { group, button, segments, showsWords, symbols } = found
  expect(segments, where).toHaveLength(3)
  for (const { width, height } of [...segments, button]) {
    expect(width, `width of a target, ${where}`).toBeGreaterThanOrEqual(43.9)
    expect(height, `height of a target, ${where}`).toBeGreaterThanOrEqual(43.9)
  }
  // In a window of 160 px even the three targets of the switch are wider than the room between the margins. They never
  // get smaller: they reach into the margin, which keeps enough room for the focus ring.
  const last = Math.max(group.right, showsWords ? 0 : button.right)
  const least = group.left + group.width > found.window - 16 ? 6 : Math.min(found.margin, 16) - 0.5
  expect(last, `inside the margin of the page, ${where}`).toBeLessThanOrEqual(found.window - least)
  expect(found.beyond, `nothing scrolls to the side, ${where}`).toBeLessThanOrEqual(0)
  expect(symbols.length, `symbols, ${where}`).toBeGreaterThanOrEqual(3)
  for (const symbol of symbols)
    expect(symbol, `width of a symbol, ${where}`).toBeCloseTo(symbols[0], 1)
  if (showsWords) {
    expect(button.top, `below the switch, ${where}`).toBeGreaterThan(group.top + group.height + 8)
    return
  }
  // Two margins of 16 px, four targets with the frame around three of them, and the gap.
  if (found.window < 2 * 16 + 4 * 44 + 2 * 2 + 8) {
    expect(button.top - group.top - group.height, `below the switch, ${where}`).toBeCloseTo(8, 0)
    expect(Math.abs(button.left - group.left), `at its start, ${where}`).toBeLessThan(1)
  } else {
    expect(button.left - group.right, `between both, ${where}`).toBeCloseTo(8, 0)
    expect(Math.abs(button.top - group.top), `on one line, ${where}`).toBeLessThan(1)
  }
  expect(Math.abs(button.height - group.height), `equally high, ${where}`).toBeLessThan(1)
  expect(Math.abs(button.width - button.height), `a circle, ${where}`).toBeLessThan(1)
}

/** Widths of the window, among them both sides of the one from which on nothing stands under „Menü“. */
const WIDTHS = [320, 360, 392, 480, 640, 1023, 1024, WIDE.width, 1920]

/** Widths of a phone at 200 % zoom, and the one from which on the four targets have room side by side. */
const ZOOMED = [160, 195, 219, 220]

/**
 * Checks switch and button of a page as `checkAppearance()` does, at every width, and in Chromium also with text of 150
 * and 200 %: no other engine lets a test change the text size of the browser, which media queries in rem follow. Where
 * nothing asks for them, as in a header without „Menü“, the others get larger text by a style sheet, at many widths:
 * Firefox rounds each target by itself, and without a reserve the row breaks at every other one.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page.
 */
export async function checkContrastPlace(page: Page, path: string): Promise<void> {
  const isChromium = page.context().browser()!.browserType().name() === 'chromium'
  await openSample(page, path)
  for (const textSize of isChromium ? [16, 24, 32] : [16]) {
    if (isChromium) await setTextSize(page, textSize)
    for (const width of textSize === 16 ? [...ZOOMED, ...WIDTHS] : WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      await setMenu(page, true)
      await checkAppearance(page, `${path} at ${width} px, text of ${textSize} px`)
    }
  }
  if (isChromium || (await page.locator('header .navigation-menu').count())) return
  await page.addStyleTag({ content: 'html { font-size: 200% !important }' })
  for (let width = 320; width <= 420; width += 5) {
    await page.setViewportSize({ width, height: 900 })
    await checkAppearance(page, `${path} at ${width} px, text twice as large`)
  }
}

/**
 * Checks the button in the header of this manual: it does the same there, also on the next page, which comes without a
 * reload, in another tab, and after a reload before any script runs.
 *
 * @param open - A page of any engine, whose browser opens two tabs of its own here.
 */
export async function checkContrastInManual(open: Page): Promise<void> {
  await open.goto('/komponenten/card')
  const context = await open
    .context()
    .browser()!
    .newContext({ baseURL: new URL(open.url()).origin, viewport: WIDE })
  const page = await context.newPage()
  const problems: string[] = []
  page.on('pageerror', ({ message }) => problems.push(message))
  await page.emulateMedia({ colorScheme: 'light', contrast: 'more' })
  await page.goto('/komponenten/card')
  const button = page.locator('.manual-header .contrast-switch')
  await expect(page.locator('.manual-header .color-scheme-switch[data-has-script]')).toBeVisible()
  await expect(button).toBeHidden()
  const stronger = await linkColor(page)
  await page.emulateMedia({ contrast: 'no-preference' })
  const usual = await linkColor(page)
  await expect(box(button)).not.toBeChecked()
  await box(button).click()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-contrast', 'more')
  expect(await linkColor(page)).toBe(stronger)
  expect(await stored(page)).toBe('more')
  expect(await page.context().cookies()).toEqual([])

  await page.locator('.chapter-navigation a[href$="/komponenten/notice"]').click()
  await page.waitForURL('**/komponenten/notice')
  await expect(box(button)).toBeChecked()
  expect(await linkColor(page)).toBe(stronger)

  const other = await context.newPage()
  await other.goto('/komponenten/card')
  const inOther = box(other.locator('.manual-header .contrast-switch'))
  await expect(inOther).toBeChecked()
  await box(button).click()
  await expect(inOther).not.toBeChecked()
  await expect(other.locator('html')).not.toHaveAttribute('data-dbf-contrast')
  await inOther.click()
  await expect(box(button)).toBeChecked()
  await other.close()

  // Without the scripts of the manual the choice shows, too, and the button does not: it could do nothing.
  await page.route(/\/assets\/.*\.js/, (route) => route.abort())
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-contrast', 'more')
  await expect(button).toBeHidden()
  await page.unroute(/\/assets\/.*\.js/)
  await page.reload()
  await box(button).click()
  await expect(page.locator('html')).not.toHaveAttribute('data-dbf-contrast')
  expect(await linkColor(page)).toBe(usual)
  expect(await stored(page)).toBeNull()
  expect(problems).toEqual([])
  await context.close()
}
