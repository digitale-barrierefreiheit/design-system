/**
 * The frame of a website (docs/layouts/website.md, D-113): Header (docs/komponenten/header.md) and Footer
 * (docs/komponenten/footer.md) around the sample pages, with the scripts that the manual prints. frame.ts holds the
 * checks, which also run in the engines of Firefox and Safari.
 *
 * - The search, the area for members and the switch for light and dark mode show exactly once, in the strip or under
 *   „Menü“; Leichte Sprache and Gebärdensprache always do, side by side in the strip, and the logo.
 * - The first link of the page leads past the header into the content.
 * - Header and footer have the measures that their pages name.
 * - Each navigation marks one entry at most, and a call to action never leads to the page that is open.
 * - The surface of the footer reaches the lower edge of a high window.
 * - Every logo fits the surface below it, whatever sets the colors.
 * - The switch: a choice holds on every page of the website and in other tabs, without a cookie, and no key and no click
 *   lets the page flash.
 * - The button for more contrast beside it (contrast-button.ts) does what the setting of a device does, in the same way.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { brokenWords } from './broken-words'
import {
  checkAppearance,
  checkContrastBeforeScript,
  checkContrastButton,
  checkContrastElsewhere,
  checkContrastPlace,
} from './contrast-button'
import {
  checkCurrentEntries,
  checkEndOfShortPage,
  checkHeldPlace,
  checkLogos,
  checkMenuTitle,
  checkMissingSwitch,
  checkPlaceInText,
  checkSkipLink,
  checkSwitch,
  checkSwitchBeforeScript,
  checkSwitchHaste,
  checkSwitchInOtherTab,
  checkSwitchNames,
  checkSwitchOnLeaving,
  checkTop,
  laidOut,
  openSample,
  PHONE,
  setMenu,
  WEBSITE_ALWAYS,
  WEBSITE_FOLDABLE,
  WIDE,
} from './frame'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { openWithStyles } from './samples'

/** The page of a website that most checks open, and another one. */
const [PAGE, NEXT] = ['/termine', '/beitraege/overlay-tools']

/** A box on the page, in CSS px. */
interface Box {
  left: number
  right: number
  top: number
  bottom: number
  width: number
  height: number
}

/** The boxes of all elements of a kind that show. */
const boxes = (page: Page, selector: string): Promise<Box[]> =>
  page
    .locator(selector)
    .evaluateAll((elements) =>
      elements
        .filter((element) => element.checkVisibility({ visibilityProperty: true }))
        .map((element) => element.getBoundingClientRect().toJSON()),
    )

/** The size and the weight of the type of an element. */
const type = (page: Page, selector: string): Promise<string[]> =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const { fontSize, fontWeight } = getComputedStyle(element)
      return [fontSize, fontWeight]
    })

test('search, area for members and switch show once, in the strip or under „Menü“, and every control answers', async ({
  page,
}) => {
  await checkTop(page, PAGE, WEBSITE_FOLDABLE, WEBSITE_ALWAYS)
})

test('the first link leads past the header into the content', async ({ page }) => {
  await checkSkipLink(page, PAGE)
})

test('the header has the measures that its page names', async ({ page }) => {
  await page.setViewportSize(WIDE)
  await openSample(page, PAGE)
  const inner = (selector: string) =>
    page.locator(selector).evaluate((element) => [element.clientWidth, element.clientHeight])
  expect(await inner('.header-strip')).toEqual([WIDE.width, 60])
  expect((await inner('.header-bar'))[1]).toBe(88)
  expect((await boxes(page, '.header-logo img'))[0].width).toBe(200)
  const links = await boxes(page, '.header-strip a')
  expect(links).toHaveLength(4)
  expect(links.map(({ height }) => Math.round(height))).toEqual([48, 48, 48, 48])
  expect((await type(page, '.header-strip a'))[0]).toBe('16px')
  for (const [i, link] of links.slice(1).entries()) {
    expect(link.left - links[i].right).toBeGreaterThanOrEqual(7.9)
    expect(link.left - links[i].right).toBeLessThan(9)
  }
  expect((await boxes(page, '.header-strip .segmented-button'))[0].height).toBeCloseTo(44, 1)
  // The strip and the call to action below it end on one line of the page.
  const [appearance, call] = [
    await boxes(page, '.header-strip .appearance'),
    await boxes(page, '.header-areas .call-to-action'),
  ]
  expect(call[0].right).toBeCloseTo(appearance[0].right, 0)

  await page.setViewportSize(PHONE)
  await laidOut(page)
  expect(await inner('.header-strip')).toEqual([PHONE.width, 60])
  expect((await inner('.header-bar'))[1]).toBe(80)
  expect((await boxes(page, '.header-logo img'))[0].width).toBe(168)
  const [logo, menu] = [
    await boxes(page, '.header-logo'),
    await boxes(page, '.navigation-menu-title'),
  ]
  expect(menu[0].top, '„Menü“ beside the logo').toBeLessThan(logo[0].bottom)
  expect(menu[0].left - logo[0].right).toBeGreaterThanOrEqual(8)
})

test('both languages stand on one line of a phone, clear of each other and of the edge', async ({
  page,
}) => {
  for (const width of [320, 360, 392]) {
    await page.setViewportSize({ width, height: 800 })
    await openSample(page, PAGE)
    const [plain, sign, ...others] = await boxes(page, '.header-strip a')
    expect(others, 'nothing else in the strip').toEqual([])
    expect(sign.top, `at ${width} px`).toBe(plain.top)
    expect(sign.left - plain.right).toBeGreaterThanOrEqual(7.9)
    expect(sign.right).toBeLessThanOrEqual(width - 8)
  }
})

test('with text of 200 % on a phone „Menü“ stands below the logo, and the links of the strip stay targets', async ({
  page,
}) => {
  await setTextSize(page, 32)
  await page.setViewportSize({ width: 390, height: 800 })
  await openSample(page, PAGE)
  const [logo, menu] = [
    await boxes(page, '.header-logo'),
    await boxes(page, '.navigation-menu-title'),
  ]
  expect(menu[0].top).toBeGreaterThanOrEqual(logo[0].bottom + 8)
  for (const spacing of [false, true]) {
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    const [plain, sign] = await boxes(page, '.header-strip a')
    for (const { height } of [plain, sign]) expect(height).toBeGreaterThanOrEqual(43.9)
    expect(sign.top - plain.bottom, 'one below the other').toBeGreaterThanOrEqual(7.9)
  }
  const [header] = await boxes(page, 'header')
  expect(header.height, 'half of the window stays for the page').toBeLessThan(400)

  // Between both sizes a line is lower than a target, and only the room around the words fills it up.
  for (const size of [20, 24, 28]) {
    await setTextSize(page, size)
    await openSample(page, PAGE)
    const links = await boxes(page, '.header-strip a')
    expect(links).toHaveLength(2)
    for (const { height } of links)
      expect(height, `text of ${size} px`).toBeGreaterThanOrEqual(43.9)
  }
})

test('a strip without languages is missing while a header is narrow', async ({ page }) => {
  await openSample(page, PAGE)
  await page
    .locator('.header-strip li:not(.header-also-in-menu)')
    .evaluateAll((entries) => entries.forEach((entry) => entry.remove()))
  await expect(page.locator('.header-strip')).toBeVisible()
  await page.setViewportSize({ width: 1023, height: 800 })
  await expect(page.locator('.header-strip')).toBeHidden()
  await setMenu(page, true)
  await expect(page.locator('.header-menu-end a[href$="/suche"]')).toBeVisible()
})

/** Opens a page with the header that has at most four areas and therefore no „Menü“. */
async function openWithFewAreas(page: Page): Promise<void> {
  const header = readFileSync(
    new URL('../../docs/.vitepress/samples/header-with-few-areas.html', import.meta.url),
    'utf8',
  )
  await openWithStyles(page, `${header}<main class="page-content"><h1>Seite</h1></main>`)
  // Its scripts say so; here nothing but the look counts.
  const controls = page.locator('.color-scheme-switch, .contrast-switch')
  await expect(controls).toHaveCount(2)
  await controls.evaluateAll((both) =>
    both.forEach((control) => control.toggleAttribute('data-has-script', true)),
  )
}

/** Checks that no link of the strip runs into the switch: both have room in one row, or a row each. */
async function checkLinksBesideSwitch(page: Page, where: string): Promise<void> {
  const [group] = await boxes(page, '.header-strip .segmented-button')
  for (const link of await boxes(page, '.header-strip a'))
    expect(link.right <= group.left || link.bottom <= group.top, where).toBe(true)
}

test('a header with at most four areas has no „Menü“ and keeps all of its strip', async ({
  page,
}) => {
  await openWithFewAreas(page)
  await expect(page.locator('summary')).toHaveCount(0)
  // The narrowest one is a phone at 200 % zoom.
  for (const width of [195, 320, 392, 768, 1023, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(page.locator('.header-strip .color-scheme-switch')).toBeVisible()
    const [logo] = await boxes(page, '.header-logo')
    const areas = await boxes(page, '.header-areas a')
    expect(areas, `at ${width} px`).toHaveLength(3)
    if (width >= PHONE.width)
      expect(new Set(areas.map(({ top }) => top)).size, `one row at ${width} px`).toBe(1)
    if (width < 1024) expect(areas[0].top).toBeGreaterThanOrEqual(logo.bottom)
    else expect(areas[0].left).toBeGreaterThan(logo.right)
    for (const box of [...areas, ...(await boxes(page, '.header-strip :is(a, .segment)'))]) {
      expect(box.height).toBeGreaterThanOrEqual(43.9)
      expect(box.right).toBeLessThanOrEqual(width)
    }
    await checkLinksBesideSwitch(page, `at ${width} px`)
    await checkAppearance(page, `few areas at ${width} px`)
  }
})

test('a header without „Menü“ keeps its words whole with larger text, also beside switch and button', async ({
  page,
}) => {
  await openWithFewAreas(page)
  // The longest link that our websites have there.
  await page.locator('.header-strip a', { hasText: 'Suche' }).evaluate((link) => {
    link.textContent = 'Gebärdensprache'
  })
  for (const textSize of [16, 24, 32]) {
    await setTextSize(page, textSize)
    for (const width of [320, 360, PHONE.width, 480, 640, 768, 1024, WIDE.width]) {
      await page.setViewportSize({ width, height: 800 })
      const where = `few areas at ${width} px, text of ${textSize} px`
      await checkAppearance(page, where)
      await checkLinksBesideSwitch(page, where)
      expect(await brokenWords(page, '.header a, .header .call-to-action'), where).toEqual([])
    }
  }
})

test('header and footer mark the page that is open, and no call to action leads to it', async ({
  page,
}) => {
  await checkCurrentEntries(page)
})

test('the names of all navigations differ', async ({ page }) => {
  await openSample(page, NEXT)
  const names = await page
    .locator('nav')
    .evaluateAll((navigations) =>
      navigations.map(
        (navigation) =>
          navigation.getAttribute('aria-label') ??
          document.getElementById(navigation.getAttribute('aria-labelledby')!)!.textContent,
      ),
    )
  expect(names).toEqual([
    'Sprachen und Suche',
    'Bereiche',
    'Du bist hier',
    'Verein',
    'Hilfen',
    'Unsere Apps und Kanäle',
    'Rechtliches',
  ])
})

test('the footer has the measures that its page names', async ({ page }) => {
  await page.setViewportSize(WIDE)
  await openSample(page, PAGE)
  const surface = (await boxes(page, 'footer'))[0]
  const parts = (await boxes(page, '.footer-parts'))[0]
  const rows = await boxes(page, 'footer .navigation-row')
  // The line at its top, which contrast themes show, takes 1 px.
  expect(parts.top - surface.top - 1).toBeCloseTo(56, 0)
  expect(surface.bottom - rows.at(-1)!.bottom).toBeCloseTo(56, 0)
  const [logo] = await boxes(page, 'footer img')
  expect(logo.width).toBe(240)
  // So the titles of the groups begin at the capitals of the logo.
  const titles = await boxes(page, '.footer-parts .navigation-title')
  expect(titles).toHaveLength(2)
  for (const title of titles) expect(title.top - logo.top).toBeCloseTo(4, 0)
  expect(await type(page, '.footer-motto')).toEqual(['22px', '600'])
  expect((await type(page, 'footer .navigation-title + ul a'))[0]).toBe('18px')
  for (const { height } of await boxes(page, 'footer .navigation-title + ul a'))
    expect(height).toBeCloseTo(44, 1)
  expect((await type(page, 'footer .navigation-row a'))[0]).toBe('16px')
  const links = await boxes(page, 'footer .navigation-row:last-child a')
  for (const [i, link] of links.entries()) {
    expect(link.height).toBeCloseTo(48, 1)
    if (i) expect(link.left - links[i - 1].right).toBeGreaterThanOrEqual(7.9)
  }

  // Beside each other as soon as its content is 40 rem wide, inside margins of 36 px.
  for (const [width, isWide] of [
    [640 + 72, true],
    [640 + 71, false],
    [PHONE.width, false],
  ] as const) {
    await page.setViewportSize({ width, height: 800 })
    await laidOut(page)
    const [contact] = await boxes(page, '.footer-contact')
    const groups = await boxes(page, '.footer-parts > .navigation')
    for (const group of groups)
      if (isWide) expect(group.left, `at ${width} px`).toBeGreaterThan(contact.right)
      else expect(group.top, `at ${width} px`).toBeGreaterThan(contact.bottom)
    // Its rows run on at every width: a link begins a new line only where the one before leaves it no room.
    for (const list of await page.locator('footer .navigation-row .navigation-list').all()) {
      const [room, links] = await list.evaluate((element) => [
        element.getBoundingClientRect().right,
        [...element.querySelectorAll('a')].map((link) => link.getBoundingClientRect().toJSON()),
      ])
      for (const [i, link] of (links as DOMRect[]).entries()) {
        const before = (links as DOMRect[])[i - 1]
        if (!before || link.top === before.top) continue
        expect(before.right + link.width, `room beside link ${i} at ${width} px`).toBeGreaterThan(
          (room as number) - 16,
        )
      }
      const lines = new Set((links as DOMRect[]).map(({ top }) => top)).size
      expect(lines, `lines at ${width} px`).toBeLessThanOrEqual(isWide ? 1 : 2)
    }
  }
})

test('phone and mail are targets of 44 px, although their lines stand closer', async ({ page }) => {
  for (const width of [320, PHONE.width, 768, WIDE.width]) {
    await page.setViewportSize({ width, height: 800 })
    await openSample(page, PAGE)
    for (const link of await page.locator('.footer-contact > p a').all()) {
      await link.scrollIntoViewIfNeeded()
      const isReached = await link.evaluate((element) => {
        const box = element.getBoundingClientRect()
        return [-21, 0, 21].map(
          (y) =>
            document
              .elementFromPoint(box.left + box.width / 2, box.top + box.height / 2 + y)
              ?.closest('a') === element,
        )
      })
      expect(isReached, `${await link.textContent()} at ${width} px`).toEqual([true, true, true])
    }
  }
})

test('the surface of the footer reaches the lower edge of a high window', async ({ page }) => {
  await checkEndOfShortPage(page, '/newsletter/abbestellt')
})

test('every logo is the one for its surface, whatever sets the colors', async ({ page }) => {
  await checkLogos(page, PAGE, { top: 'logo-wordmark', end: 'logo-wordmark' })
})

test('„Menü“ pushes the page down and stays in its place', async ({ page }) => {
  await checkMenuTitle(page, NEXT)
})

test('people keep their place in a post when the window changes its width', async ({ page }) => {
  await checkPlaceInText(page, NEXT)
})

test('people keep their place in a post when something above them gets higher', async ({
  page,
}) => {
  await checkHeldPlace(page, NEXT)
})

test('a choice at the switch holds on every page, for both switches and without a cookie', async ({
  page,
}) => {
  await checkSwitch(page, PAGE, NEXT)
})

test('a stored choice shows before the scripts of the website run, and the switch waits for them', async ({
  page,
}) => {
  await checkSwitchBeforeScript(page, PAGE)
})

test('neither a held arrow key nor quick clicks at the switch let the page flash', async ({
  page,
}) => {
  await checkSwitchHaste(page, PAGE)
})

test('a choice at the switch holds on the next page, however soon somebody goes there', async ({
  page,
}) => {
  await checkSwitchOnLeaving(page, PAGE, NEXT)
})

test('another tab follows a choice at the switch', async ({ page }) => {
  await checkSwitchInOtherTab(page, PAGE, NEXT)
})

test('the symbols of the switch show their names below them', async ({ page }) => {
  await checkSwitchNames(page, PAGE)
})

test('the button for more contrast does what the setting of a device does, on every page and without a cookie', async ({
  page,
}) => {
  await checkContrastButton(page, PAGE, NEXT)
})

test('a stored choice for more contrast shows before the scripts of the website run, and the button waits for them', async ({
  page,
}) => {
  await checkContrastBeforeScript(page, PAGE)
})

test('a choice for more contrast holds however soon somebody goes on, in other tabs and after „Zurück“', async ({
  page,
}) => {
  await checkContrastElsewhere(page, PAGE, NEXT)
})

test('switch and button for more contrast are one group of targets of 44 px at every width and text size', async ({
  page,
}) => {
  await checkContrastPlace(page, PAGE)
})

test('switch and button for more contrast are missing on paper, in contrast themes and without JavaScript', async ({
  page,
}) => {
  await checkMissingSwitch(page, PAGE)
})
