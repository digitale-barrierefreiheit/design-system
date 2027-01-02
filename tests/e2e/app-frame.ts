/**
 * The frame of an app in the browser (docs/komponenten/app-frame.md, D-115) in its four looks and with the organisation
 * at the top of the column, on the sample pages of an invented app. frame.ts holds what it has in common with the frame
 * of a website.
 *
 * For the tests in every engine.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { brokenWords } from './broken-words'
import { luminance, painted, ratio } from './contrast'
import { PAGES } from '../../docs/.vitepress/samples/pages'
import { isOfApp, laidOut, openSample, setMenu, WIDE } from './frame'
import { TEXT_SPACING } from './reader-settings'

/**
 * The looks of the frame, each with the address of its sample page, the element that stands beside the content, and whether
 * people can shrink that to symbols (app-column.ts).
 */
export const LOOKS = [
  {
    name: 'a plain bar',
    path: '/pruefbuch/buecherei/pruefungen',
    column: '.app-areas',
    canShrink: true,
  },
  {
    name: 'a dark blue bar',
    path: '/pruefbuch-in-dunkelblau-mit-heller-spalte',
    column: '.app-areas',
    isTopDark: true,
    canShrink: true,
  },
  {
    name: 'a dark blue bar and a plain column',
    path: '/pruefbuch-in-dunkelblau',
    column: '.app-areas',
    isTopDark: true,
    canShrink: true,
  },
  { name: 'one column', path: '/pruefbuch-in-einer-spalte', column: '.app-header' },
  {
    name: 'the organisation in the column',
    path: '/pruefbuch-mit-organisation-in-der-spalte',
    column: '.app-areas',
  },
]

/** The looks in which the organisation stands at the top of a column, with the word „Organisation“ above its name. */
const LABELLED = ['/pruefbuch-in-einer-spalte', '/pruefbuch-mit-organisation-in-der-spalte']

/** What a narrow window of an app shows under „Menü“ only, and what everybody needs at every width. */
export const APP_FOLDABLE = [
  '.app-header .app-account',
  '.app-header .color-scheme-switch',
  '.app-header .contrast-switch',
  '.app-areas .navigation-list:not(.app-account)',
]
export const APP_ALWAYS = [
  '.app-header .app-name',
  '.app-header .app-tenant > strong',
  '.app-header .app-tenant > a',
]

/** The small app, which takes the header of a website, and what a narrow window of it shows under „Menü“ only. */
export const SMALL_APP = '/leihregal'
export const SMALL_APP_FOLDABLE = [
  'header .app-account',
  'header .color-scheme-switch',
  'header .contrast-switch',
  'header .header-areas .navigation-list:not(.app-account)',
]
export const SMALL_APP_ALWAYS = ['header .app-name', 'header .app-tenant > strong']

/** A page of the app without organisation, whose bar holds the account and both controls, or „Menü“ does. */
export const WITHOUT_TENANT = '/pruefbuch/organisationen'
export const WITHOUT_TENANT_FOLDABLE = [
  'header .app-account',
  'header .color-scheme-switch',
  'header .contrast-switch',
]

/**
 * Opens a page as people find it who have shrunk the column before, or have not.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page of the app.
 * @param choice - What the column shows.
 */
export async function openWithColumn(
  page: Page,
  path: string,
  choice: 'names' | 'symbols',
): Promise<void> {
  await openSample(page, path)
  await page.evaluate((value) => localStorage.setItem('dbf-app-column', value), choice)
  await openSample(page, path)
}

/**
 * Checks what the header of an app marks: the page that is open with `page`, or else the area in which it lies with
 * `true`. The account stands in the row and under „Menü“, and shows once.
 *
 * @param page - The page, in any engine.
 */
export async function checkCurrentInApps(page: Page): Promise<void> {
  await page.setViewportSize(WIDE)
  let marks = 0
  for (const { path, area, variantOf } of PAGES.filter((sample) => isOfApp(sample.path))) {
    await openSample(page, path)
    const { shown, current } = await page.evaluate(() => {
      const links = [...document.querySelectorAll<HTMLAnchorElement>('header nav a')].filter(
        (link) => link.checkVisibility({ contentVisibilityAuto: true }),
      )
      const addressOf = (link: HTMLAnchorElement) =>
        new URL(link.href).pathname.replace('/muster', '')
      return {
        shown: links.map(addressOf),
        current: links
          .filter((link) => link.ariaCurrent)
          .map((link) => `${addressOf(link)} ${link.ariaCurrent}`),
      }
    })
    const own = variantOf ?? path
    const expected = shown.includes(own) ? [`${own} page`] : area ? [`${area} true`] : []
    expect(current, `header of ${path}`).toEqual(expected)
    marks += current.length
  }
  expect(marks, 'pages with a mark').toBeGreaterThan(8)
}

/**
 * Checks that the last row of every page of an app names the association, also on a phone and on paper.
 *
 * @param page - The page, in any engine.
 */
export async function checkLastRow(page: Page): Promise<void> {
  for (const { path } of PAGES.filter((sample) => isOfApp(sample.path))) {
    await openSample(page, path)
    for (const [width, media] of [
      [WIDE.width, 'screen'],
      [320, 'screen'],
      [718, 'print'],
    ] as const) {
      await page.setViewportSize({ width, height: WIDE.height })
      await page.emulateMedia({ media })
      const last = page.locator('.app-footer > :last-child')
      const where = `${path} at ${width} px, ${media}`
      await expect(last, where).toHaveText('Digitale Barrierefreiheit e.V.')
      await expect(last, where).toBeVisible()
    }
    await page.emulateMedia({ media: 'screen' })
  }
}

/**
 * Checks that the name of the app, that of the organisation and the areas follow each other in the HTML as people read
 * them, whatever the look.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page of the app.
 */
export async function checkAppOrder(page: Page, path: string): Promise<void> {
  await openSample(page, path)
  const order = await page
    .locator(
      '.app-name, .app-tenant, .app-areas .navigation-menu, .app-areas .navigation-list, main',
    )
    .evaluateAll((parts) => parts.map((part) => part.classList[0] + (part.id && `#${part.id}`)))
  expect(order, path).toEqual([
    'app-name',
    'app-tenant',
    'navigation-menu',
    'navigation-list',
    'navigation-list',
    'app-content#inhalt',
  ])
}

/**
 * Checks that the column stays in view while somebody scrolls the content, but only in a window that is high enough:
 * in a lower one, as at a high zoom, it goes with the page, or people would have to scroll it for its last entries.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page of the app.
 * @param column - Selector of what stands beside the content.
 */
export async function checkColumnInView(page: Page, path: string, column: string): Promise<void> {
  await page.setViewportSize(WIDE)
  await openSample(page, path)
  await page.evaluate(() => {
    const text = document.createElement('div')
    text.innerHTML = '<p>Absatz</p>'.repeat(120)
    document.querySelector('main')!.append(text)
  })
  for (const height of [1000, WIDE.height, 640, 639, 400]) {
    await page.setViewportSize({ width: WIDE.width, height })
    await page.evaluate(() => scrollTo(0, 1500))
    await laidOut(page)
    const { top, bottom } = (await page
      .locator(column)
      .evaluate((element) => element.getBoundingClientRect().toJSON())) as DOMRect
    const where = `${path} in a window ${height} px high`
    if (height >= 640) {
      expect(top, where).toBeCloseTo(0, 0)
      expect(bottom, where).toBeLessThanOrEqual(height + 0.5)
    } else expect(bottom, where).toBeLessThan(0)
  }
}

/**
 * Checks that the ring of the focus has room inside the column, which clips what reaches beyond it, for each of its
 * controls, and that people can reach them all with an app that has thirty areas.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page of the app.
 * @param column - Selector of what stands beside the content.
 * @param choice - What the column shows.
 */
export async function checkRingsInColumn(
  page: Page,
  path: string,
  column: string,
  choice: 'names' | 'symbols' = 'names',
): Promise<void> {
  await page.setViewportSize(WIDE)
  await openWithColumn(page, path, choice)
  for (const dir of ['ltr', 'rtl']) {
    await page.evaluate((value) => (document.documentElement.dir = value), dir)
    const cut = await page.evaluate((selector) => {
      const outside = document.querySelector(selector)!.getBoundingClientRect()
      return [...document.querySelectorAll(`${selector} :is(a, button, label)`)]
        .filter((control) => control.checkVisibility({ contentVisibilityAuto: true }))
        .filter((control) => {
          const box = control.getBoundingClientRect()
          return box.left - 6 < outside.left || box.right + 6 > outside.right
        })
        .map((control) => control.textContent!.trim())
    }, column)
    expect(cut, `${path} with ${choice}, ${dir}`).toEqual([])
  }
  await page.evaluate(() => {
    document.documentElement.dir = 'ltr'
    const list = document.querySelector('.app-areas .navigation-list')!
    for (let i = 0; i < 24; i++) {
      const copy = list.lastElementChild!.cloneNode(true) as Element
      copy.querySelector('.app-area-name')!.textContent = `Bereich ${i}`
      list.append(copy)
    }
  })
  await laidOut(page)
  const [ends, last, beyond] = await page.evaluate((selector) => {
    const box = document.querySelector(selector)!
    box.scrollTop = 1e6
    scrollTo(0, 1e6)
    const controls = [...document.querySelectorAll('header :is(a, button, label)')]
    const end = controls.filter((control) => control.checkVisibility()).at(-1)!
    return [
      box.scrollTop > 200,
      innerHeight - end.getBoundingClientRect().bottom,
      box.scrollWidth - box.clientWidth,
    ]
  }, column)
  expect(ends, `the column of ${path} scrolls by itself`).toBe(true)
  expect(last, 'px below the last control').toBeGreaterThanOrEqual(6)
  expect(beyond, 'px to which it scrolls to the side').toBe(0)
}

/**
 * Checks the first row on a phone: a name with ten letters, as long as the page says that it may be, stands beside
 * „Menü“ on one line and clear of it, with the text spacing of WCAG 1.4.12 the shorter one of the sample, and „Menü“ is
 * 8 px from the link that changes the organisation, where there is one.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page of the app.
 */
export async function checkNameBesideMenu(page: Page, path: string): Promise<void> {
  for (const [appName, spacing] of [
    ['Mängelheft', ''],
    [path === SMALL_APP ? 'Leihregal' : 'Prüfbuch', TEXT_SPACING],
  ])
    for (const width of [320, 340, 360, 375, 392, 430]) {
      await page.setViewportSize({ width, height: 800 })
      await openSample(page, path)
      if (spacing) await page.addStyleTag({ content: spacing })
      const found = await page.evaluate(async (words) => {
        const name = document.querySelector('.app-name')!
        name.lastChild!.textContent = ` ${words} `
        await new Promise(requestAnimationFrame)
        const range = document.createRange()
        range.selectNodeContents(name.lastChild!)
        const box = range.getBoundingClientRect()
        const menu = document.querySelector('.navigation-menu-title')!.getBoundingClientRect()
        const change = document.querySelector('.app-tenant > a')?.getBoundingClientRect()
        return {
          lines: new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size,
          isBeside: menu.top < box.bottom,
          toMenu: menu.left - box.right,
          toChange: change && change.top - menu.bottom,
        }
      }, appName)
      const where = `${path} at ${width} px${spacing ? ' with text spacing' : ''}`
      expect(found.isBeside, where).toBe(true)
      expect(found.lines, `lines of the name, ${where}`).toBe(1)
      // In the engine of Firefox the longer name of the small app is 7.5 px from it, with text spacing.
      expect(found.toMenu, `px between name and „Menü“, ${where}`).toBeGreaterThanOrEqual(
        path === SMALL_APP && spacing ? 7 : 8,
      )
      if (path !== SMALL_APP)
        expect(found.toChange, `px between „Menü“ and „Wechseln“, ${where}`).toBeGreaterThan(7.9)
    }
}

/**
 * Checks the word „Organisation“. In a bar only screen readers hear it, in a wide and in a narrow window. At the top of a
 * column it stands above the name, and then in a narrow window and on paper, too: right above it, further from the signet,
 * and clear of the focus ring of „Wechseln“, also beside a short name.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page of the app.
 */
export async function checkLabelOfOrganisation(page: Page, path: string): Promise<void> {
  for (const [width, media] of [
    [320, 'screen'],
    [392, 'screen'],
    [800, 'screen'],
    [1023, 'screen'],
    [1024, 'screen'],
    [1280, 'screen'],
    [718, 'print'],
  ] as const) {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ media })
    await openSample(page, path)
    const found = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      const label = document.querySelector('.app-tenant-label')!
      const words = document.createRange()
      words.selectNode(label.firstChild!)
      const name = document.querySelector('.app-tenant > strong')!
      const lines = { label: label.getBoundingClientRect(), name: name.getBoundingClientRect() }
      name.textContent = 'VdK'
      const ring = parseFloat(getComputedStyle(label).getPropertyValue('--dbf-focus-halo'))
      return {
        text: label.firstChild!.textContent,
        width: lines.label.width,
        toName: lines.name.top - lines.label.bottom,
        toSignet: lines.label.top - box('.app-name img').bottom,
        isAtStart: Math.abs(lines.name.left - words.getBoundingClientRect().left) < 1,
        toRing: box('.app-tenant > a').left - ring - words.getBoundingClientRect().right,
      }
    })
    const where = `${path} at ${width} px, ${media}`
    expect(found.text, where).toBe('Organisation')
    if (!LABELLED.includes(path)) {
      expect(found.width, `a label for screen readers alone, ${where}`).toBe(1)
      continue
    }
    expect(found.width, where).toBeGreaterThan(80)
    expect(Math.abs(found.toName), `px between the lines of label and name, ${where}`).toBeLessThan(
      1,
    )
    expect(found.toSignet, `px between signet and label, ${where}`).toBeGreaterThan(4)
    expect(found.isAtStart, `one edge for both, ${where}`).toBe(true)
    // In the column of a wide window the link stands below the name, and paper has none.
    if (width < 1024 && media === 'screen')
      expect(found.toRing, `px between the label and the focus ring, ${where}`).toBeGreaterThan(0)
  }
  await page.emulateMedia({ media: 'screen' })
}

/**
 * Checks the bar of a wide window with the longest names and with the text spacing of WCAG 1.4.12: where the row has too
 * little room, the name of the organisation takes more lines, then the account. The name of the app stays on its line,
 * no word breaks, switch and button stay side by side, and nothing leaves the window.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page whose bar shows organisation and account.
 */
export async function checkLongNames(page: Page, path: string): Promise<void> {
  const names = {
    app: 'Prüfbuch',
    tenant: 'Stadt- und Kreisbücherei Neustadt an der Aisch',
    person: 'Maximiliane Musterfrau-Beispielmann',
  }
  for (const [name, longNames, spacing] of [
    ['usual names and text spacing', {}, TEXT_SPACING],
    ['a long organisation', { tenant: names.tenant }, ''],
    ['a long organisation, a long person and text spacing', names, TEXT_SPACING],
    ['three long names', { ...names, app: 'Barrierefreiheitsprüfbuch' }, ''],
  ] as const) {
    await page.setViewportSize(WIDE)
    await openSample(page, path)
    if (spacing) await page.addStyleTag({ content: spacing })
    await page.evaluate((texts: Partial<typeof names>) => {
      const bar = document.querySelector('.app-bar')!
      if (texts.app) bar.querySelector('.app-name')!.lastChild!.textContent = ` ${texts.app} `
      if (texts.tenant) bar.querySelector('.app-tenant > strong')!.textContent = texts.tenant
      if (texts.person) bar.querySelector('.app-account a')!.textContent = texts.person
    }, longNames)
    for (const width of [1024, 1056, 1152, 1280, 1440]) {
      await page.setViewportSize({ width, height: WIDE.height })
      await laidOut(page)
      const where = `${path} with ${name} at ${width} px`
      expect(await brokenWords(page, '.app-bar'), `broken words, ${where}`).toEqual([])
      const found = await page.evaluate(() => {
        const range = document.createRange()
        range.selectNodeContents(document.querySelector('.app-bar > .app-name')!.lastChild!)
        const parts = [...document.querySelectorAll('.app-bar > .appearance > *')]
        return {
          lines: new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size,
          tops: parts.map((part) => part.getBoundingClientRect().top),
          beyond: document.documentElement.scrollWidth - innerWidth,
        }
      })
      expect(found.lines, `lines of the name of the app, ${where}`).toBe(1)
      expect(Math.abs(found.tops[0] - found.tops[1]), `on one line, ${where}`).toBeLessThan(1)
      expect(found.beyond, `px beyond the window, ${where}`).toBeLessThanOrEqual(0)
    }
  }
}

/**
 * Checks that everything at the end of a column that holds the whole frame shows in a low window of a laptop, without the
 * line that only the sample pages have: only the column itself scrolls there, and nobody would look below its edge.
 *
 * @param page - The page, in any engine.
 * @param path - Address of the sample page with everything in one column.
 */
export async function checkEndOfColumn(page: Page, path: string): Promise<void> {
  await page.setViewportSize({ width: 1366, height: 650 })
  await openSample(page, path)
  await page.evaluate(() => document.querySelector('.sample-note')!.remove())
  await laidOut(page)
  const ends = await page.evaluate(() =>
    [...document.querySelectorAll('.app-menu-end .appearance > *')].map(
      (part) => innerHeight - part.getBoundingClientRect().bottom,
    ),
  )
  expect(ends).toHaveLength(2)
  for (const end of ends) expect(end, 'px to the edge of the window').toBeGreaterThanOrEqual(6)
}

/**
 * Checks that the switch for light and dark mode and the button for more contrast can be seen on every bar, also while the
 * button is on, which makes their colors stronger: their frames and the fill of what is chosen or on stand out from the
 * surface around them by 3 : 1, every symbol and every word from what lies below it by 7 : 1.
 *
 * @param page - The page, in any engine.
 * @param path - Address of a sample page of the app.
 */
export async function checkSwitchOnBar(page: Page, path: string): Promise<void> {
  for (const colorScheme of ['light', 'dark'] as const)
    for (const isWide of [true, false]) {
      await page.emulateMedia({ media: 'screen', colorScheme, forcedColors: 'none' })
      await page.setViewportSize(isWide ? WIDE : { width: 392, height: 1200 })
      await openSample(page, path)
      await setMenu(page, true)
      const button = page.locator('header .contrast-switch').filter({ visible: true })
      for (const isOn of [false, true]) {
        await button.getByRole('checkbox').setChecked(isOn)
        await page.mouse.move(0, 0)
        const { layers, controls } = await page.evaluate(async () => {
          await Promise.all(document.getAnimations().map(({ finished }) => finished))
          const shown = (selector: string) =>
            [...document.querySelectorAll(selector)].find((element) =>
              element.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true }),
            )!
          const group = shown('.color-scheme-switch')
          const layers: string[] = []
          for (let element: Element | null = group; element; element = element.parentElement)
            layers.unshift(getComputedStyle(element).backgroundColor)
          // The surface of a column is a box of its own behind it.
          const column = document.querySelector('.app-areas')
          if (column?.contains(group) || group.closest('.app-frame-in-one-column'))
            layers.splice(
              1,
              0,
              getComputedStyle(document.querySelector('.app-frame')!, '::after').backgroundColor,
            )
          const segment = (control: string) =>
            group.querySelector(`.segment:has(> .segment-control${control})`)!
          const controls = Object.entries({
            'a segment': segment(':not(:checked)'),
            'the chosen segment': segment(':checked'),
            'the button': shown('.contrast-switch'),
          }).map(([name, control]) => {
            const { borderBlockStartColor: frame, backgroundColor: fill } =
              getComputedStyle(control)
            // In the menu the button shows its words in place of a symbol.
            const { color: sign } = getComputedStyle(control.querySelector('.icon') ?? control)
            return { name, frame, fill, sign, isFilled: control.matches(':has(> :checked)') }
          })
          return { layers: ['rgb(255, 255, 255)', ...layers], controls }
        })
        const surface = await painted(page, layers)
        const against = async (color: string, below: string) =>
          ratio(luminance(await painted(page, [below, color])), luminance(below))
        expect(controls.filter(({ isFilled }) => isFilled)).toHaveLength(isOn ? 2 : 1)
        for (const { name, frame, fill, sign, isFilled } of controls) {
          const where = `${name} on ${path}, ${colorScheme}, ${isWide ? 'wide' : 'on a phone'}, the button ${isOn ? 'on' : 'off'}`
          expect(await against(frame, surface), `frame of ${where}`).toBeGreaterThanOrEqual(3)
          if (isFilled)
            expect(await against(fill, surface), `fill of ${where}`).toBeGreaterThanOrEqual(3)
          const own = await painted(page, [surface, fill])
          expect(await against(sign, own), `sign of ${where}`).toBeGreaterThanOrEqual(7)
        }
      }
      await button.getByRole('checkbox').setChecked(false)
    }
}
