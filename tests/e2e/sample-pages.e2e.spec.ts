/**
 * The sample pages of the chapter about layouts (docs/.vitepress/samples.ts): whole pages of a website and of an app,
 * made of the HTML that the manual prints, by the checks that every page of the manual passes.
 *
 * - axe-core with the rules of WCAG 2.2 A and AA, best practices and the contrasts of level AAA, in light and in dark
 *   mode, in a wide window and in one of 320 px, where the menu is open, and where the column of an app shows symbols
 *   alone.
 * - One main heading, one `<main>`, header and footer beside it, German, a title in the browser that begins with the
 *   name of the page and says the same as its main heading, the line that calls the page a sample, and nothing for
 *   search engines. The first link of a page leads to its content, and links with one name lead to one page.
 * - Nothing is wider than a window of 320 px, also with the text spacing of WCAG 1.4.12 and with text of 200 %, and words
 *   break only between their parts, there and on phones with larger text.
 * - Every control and every link that stands alone is a target of 44 px that nothing covers.
 * - On paper only what somebody wants to read is left, and it fits.
 * - Nothing around a running text changes its measures with the window, or whoever reads would lose the place.
 * - They keep their looks and their scripts on a website that allows files from its own server only.
 *
 * Other links of a sample lead to pages with nothing but a title.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { PAGES } from '../../docs/.vitepress/samples/pages'
import { SHRINKING } from './app-column'
import { openWithColumn } from './app-frame'
import { changesAroundText } from './around-text'
import { brokenWords } from './broken-words'
import { isOfApp } from './frame'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { SAMPLE_ROUTES } from './routes'
import { untilReady } from './samples'
import { checkStrictPolicy } from './strict-policy'

/** Where a sample page stands in the build. */
const routeOf = (path: string): string => `/muster${path === '/' ? '' : path}`

/** The pages that show something. */
const SAMPLES = PAGES.map((page) => ({ ...page, route: routeOf(page.path) }))

/** Those with nothing but a title, to which the other links of the samples lead. */
const EMPTY = SAMPLE_ROUTES.filter((route) => !SAMPLES.some((page) => page.route === route))

/** What people see whole or not at all: words that stand out, and those of links and controls. */
const WORDS =
  ':is(h1, h2, h3, h4, a, .lead, figcaption, dt, dd, strong, label, legend, summary, button, th, td, .badge, .navigation-title, .notice-title, .notice-label, .facts li, .calendar-day)'

/**
 * Pages whose main heading speaks to people instead of naming the page: the openings of a landing page and an issue of
 * the newsletter. On all others it says the same as the title in the browser, or whoever hears both would wonder whether
 * this is the right page.
 */
const SPEAK_TO_PEOPLE = /^\/(?:mitglied-werden|newsletter\/2026)/

/** Opens a page and, where it has one that is closed, its menu. */
async function open(page: Page, route: string, withMenu = false): Promise<void> {
  await page.goto(route)
  await untilReady(page)
  const menu = page.locator('header .navigation-menu-title')
  if (withMenu && (await menu.count()) && (await menu.isVisible())) await menu.click()
}

/** What axe-core finds on the open page. */
async function violations(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .options({ rules: { 'color-contrast-enhanced': { enabled: true } } })
    .analyze()
  return results.violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`,
  )
}

/** By how many px the page is wider than its window. */
const beyond = (page: Page): Promise<number> =>
  page.evaluate(() => document.documentElement.scrollWidth - innerWidth)

for (const { route, path, title, titleStart = '' } of SAMPLES) {
  test(`${route} passes axe in light and dark mode, wide and on a phone with the menu open`, async ({
    page,
  }) => {
    for (const colorScheme of ['light', 'dark'] as const)
      for (const width of [1280, 320]) {
        await page.setViewportSize({ width, height: 800 })
        await page.emulateMedia({ colorScheme })
        await open(page, route, true)
        expect(await violations(page), `${colorScheme} at ${width} px`).toEqual([])
      }

    await expect(page).toHaveTitle(new RegExp(`^${RegExp.escape(titleStart + title)} – `))
    if (!SPEAK_TO_PEOPLE.test(path)) await expect(page.locator('main h1')).toHaveText(title)
    await expect(page.locator('html')).toHaveAttribute('lang', 'de')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    await expect(page.locator('.sample-note')).toContainText(/ (?:ist|sind) erfunden\./)
    for (const only of ['h1', 'main', 'header', 'footer', '[aria-current="page"]:is(nav a)'])
      expect(await page.locator(only).count(), only).toBeLessThanOrEqual(
        only.startsWith('[') ? 9 : 1,
      )
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('main :is(header, footer)')).toHaveCount(0)
    const [first, target] = await page.evaluate(() => {
      const link = document.querySelector('a[href], button, input, select, textarea, summary')!
      return [link.className, document.querySelector(link.getAttribute('href')!)?.localName]
    })
    expect([first, target], 'the first control and where it leads').toEqual(['skip-link', 'main'])

    // Links with one name lead to one target, whatever their case (2.4.9).
    const targets = await page.locator('a[href]').evaluateAll((links) => {
      const byName = new Map<string, Set<string>>()
      for (const link of links as HTMLAnchorElement[]) {
        const name = link.textContent!.replace(/\s+/g, ' ').trim().toLowerCase()
        if (name) byName.set(name, (byName.get(name) ?? new Set()).add(link.href))
      }
      return [...byName].filter(([, places]) => places.size > 1).map(([name]) => name)
    })
    expect(targets, 'names of links with several targets').toEqual([])
  })

  test(`${route} keeps its content and its words whole in narrow windows and with larger text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 800 })
    await open(page, route, true)
    expect(await beyond(page), 'px beyond the window').toBeLessThanOrEqual(0)
    expect(await brokenWords(page, WORDS), 'words at 320 px').toEqual([])
    const spacing = await page.addStyleTag({ content: TEXT_SPACING })
    expect(await beyond(page), 'px beyond the window with text spacing').toBeLessThanOrEqual(0)
    await spacing.evaluate((style) => (style as Element).remove())

    for (const [width, size] of [
      [390, 21],
      [390, 32],
      [360, 32],
    ]) {
      await setTextSize(page, size)
      await page.setViewportSize({ width, height: 800 })
      await open(page, route, true)
      expect(await beyond(page), `px beyond ${width} px, ${size} px text`).toBeLessThanOrEqual(0)
      expect(await brokenWords(page, WORDS), `words at ${width} px, ${size} px text`).toEqual([])
    }
    await page.setViewportSize({ width: 320, height: 800 })
    expect(await beyond(page), 'px beyond the window with 200 % text').toBeLessThanOrEqual(0)
  })

  test(`${route} has targets of 44 px that nothing covers`, async ({ page }) => {
    for (const width of [320, 392, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      await open(page, route, true)
      const small = await page
        .locator('a[href]:not(.skip-link), button, summary, input, select, textarea')
        .evaluateAll((controls) =>
          controls.flatMap((control) => {
            // The whole label is the target of a checkbox and of a segment.
            const target = control.closest('label') ?? control
            if (!target.checkVisibility({ visibilityProperty: true })) return []
            if (control instanceof HTMLInputElement && control.type === 'hidden') return []
            let block: Element = target
            while (getComputedStyle(block).display.startsWith('inline'))
              block = block.parentElement!
            const words = (element: Element) => element.textContent!.replace(/\s+/g, ' ').trim()
            // A link inside a sentence is as high as its line (2.5.8).
            if (target.matches('a') && words(block) !== words(target)) return []
            target.scrollIntoView({ block: 'center' })
            const box = target.getBoundingClientRect()
            const [x, y] = [box.left + box.width / 2, box.top + box.height / 2]
            // Browsers find what lies at whole pixels.
            const reach = 21
            const missed = [
              [x, y - reach],
              [x, y + reach],
              ...(box.width < 88
                ? [
                    [x - reach, y],
                    [x + reach, y],
                  ]
                : [
                    [box.left + 2, y],
                    [box.right - 2, y],
                  ]),
            ].filter(([atX, atY]) => {
              const hit = document.elementFromPoint(atX, atY)
              return !hit || !(target.contains(hit) || hit.closest('a, button, label') === target)
            })
            const name = words(target) || target.getAttribute('aria-label') || target.localName
            return missed.length
              ? [`${name}: ${Math.round(box.width)} × ${Math.round(box.height)} px`]
              : []
          }),
        )
      expect(small, `at ${width} px`).toEqual([])
    }
  })

  test(`${route} prints what somebody wants to read, inside the paper`, async ({ page }) => {
    // What Chrome leaves between its margins on A4, and Firefox.
    for (const width of [718, 698]) {
      await page.setViewportSize({ width, height: 1000 })
      await page.emulateMedia({ media: 'screen' })
      await open(page, route)
      await page.emulateMedia({ media: 'print' })
      expect(await beyond(page), `px beyond ${width} px`).toBeLessThanOrEqual(0)
      const shown = await page.evaluate(() => {
        // What only screen readers hear is a box of one pixel.
        const isShown = (element: Element) =>
          element.checkVisibility({ visibilityProperty: true }) &&
          element.getBoundingClientRect().width > 1
        const left = (selector: string) =>
          [...document.querySelectorAll<HTMLElement>(selector)]
            .filter(isShown)
            .map((element) => element.innerText.replace(/\s+/g, ' ').trim())
            .filter(Boolean)
        return {
          controls: left(
            'nav:not(.app-areas), .app-areas > :not(.app-tenant), .app-tenant > a, .skip-link, .sample-note, .appearance, .call-to-action, .actions',
          ),
          title: left('h1'),
          logos: [...document.querySelectorAll('header img')].filter(isShown).length,
          contact: left('.footer-contact').join(' ').includes('Postfach 4104'),
          // An app says on paper which one it is and for which organisation, and who stands behind it.
          names: left('.app-name, .app-tenant > strong, .app-footer > p'),
        }
      })
      expect(shown.controls, 'what nobody can use on paper').toEqual([])
      expect(shown.title).toHaveLength(1)
      expect(shown.logos).toBe(1)
      const app = isOfApp(route.replace('/muster', ''))
      expect(shown.contact, 'how to reach the association').toBe(!app)
      if (app) {
        const name = route.includes('leihregal') ? 'Leihregal' : 'Prüfbuch'
        expect(shown.names.filter((words) => words.startsWith(name))).toHaveLength(1)
        expect(shown.names.at(-1)).toBe('Digitale Barrierefreiheit e.V.')
      }
    }
  })
}

test('pages to which a sample only leads say so in their title and hold nothing else', async ({
  page,
}) => {
  expect(EMPTY.length).toBeGreaterThan(20)
  await page.setViewportSize({ width: 320, height: 800 })
  for (const route of EMPTY) {
    await page.goto(route)
    const [title, heading, text] = await page.evaluate(() => [
      document.title,
      document.querySelector('h1')!.textContent!,
      document.querySelector('main')!.textContent!,
    ])
    expect(title.startsWith(`${heading} – `), `${route}: ${title}`).toBe(true)
    expect(text, route).toContain('Diese Seite ist im Muster leer.')
    expect(await beyond(page), route).toBeLessThanOrEqual(0)
    expect(await brokenWords(page, WORDS), route).toEqual([])
  }
})

for (const [name, first] of [
  ['website', EMPTY.find((route) => !route.startsWith('/muster/pruefbuch'))!],
  ['app', EMPTY.find((route) => route.startsWith('/muster/pruefbuch'))!],
])
  test(`an empty page of the ${name} passes axe`, async ({ page }) => {
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      await open(page, first)
      expect(await violations(page), colorScheme).toEqual([])
    }
  })

for (const { name, path } of SHRINKING)
  test(`${name}: an app whose column shows symbols alone passes axe, also with more contrast`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    for (const colorScheme of ['light', 'dark'] as const)
      for (const contrast of ['no-preference', 'more'] as const) {
        await page.emulateMedia({ colorScheme, contrast })
        await openWithColumn(page, path, 'symbols')
        expect(await violations(page), `${colorScheme}, contrast ${contrast}`).toEqual([])
      }
  })

test('every page keeps its looks and its scripts on a website with a strict security policy', async ({
  page,
}) => {
  const paths = SAMPLES.map(({ path }) => path).filter((path) => path !== '/termine')
  await checkStrictPolicy(page, ['/termine', ...paths])
})

test('nothing around the text of a sample gets another padding, margin or width as the window changes', async ({
  page,
}) => {
  // The top of a page, where nobody has scrolled yet, and the boxes of a few lines that get narrower inside.
  const leftOut = '.page-head, .opening-text, .post-facts, .card, .notice'
  const changes: string[] = []
  for (const { route } of SAMPLES) changes.push(...(await changesAroundText(page, route, leftOut)))
  expect(changes).toEqual([])
})
