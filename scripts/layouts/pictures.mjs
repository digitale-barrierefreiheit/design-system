/**
 * The pictures of the chapter about layouts (docs/layouts/): which sample page each of them shows,
 * or which screen of the app on a phone (phone.mjs), and in what window. draw.mjs writes their
 * files, and tests/e2e/layouts.e2e.spec.ts takes them again and compares.
 *
 * Every picture stands there twice, in light and in dark mode: `<name>_light.webp` and
 * `<name>_dark.webp`.
 *
 * @module
 */
import { screenPage, screensSideBySide } from './phone.mjs'

/**
 * The windows of the pictures, in CSS pixels, and how wide their files are as a share of them:
 * about twice as wide as the manual shows them at most, so that their words are crisp on every
 * screen. What it shows larger than others in the same window stands in `LARGER`.
 */
export const WINDOWS = {
  /** A window as on a laptop, without the bars of the browser. */
  wide: { width: 1280, height: 800, share: 0.8125 },
  /** The phone of the manual. */
  phone: { width: 392, height: 848, share: 1 },
  /** The same phone in landscape. */
  low: { width: 848, height: 392, share: 1 },
  /** A whole page in a wide window. */
  whole: { width: 1280, height: 800, share: 0.5 },
  /** The small picture of a layout in the overview, in the shape of a picture in a Collection. */
  small: { width: 1280, height: 720, share: 0.35 },
  /** The same for a part of a page, larger, because a phone shows it only 104 px wide. */
  part: { width: 1024, height: 576, share: 0.4375 },
}

/** Sample pages that the manual shows in a wide window and on a phone, side by side. */
const PAIRS = {
  'text-page': 'barriere-melden',
  'opening-with-picture': 'mitglied-werden',
  'opening-with-ring': 'mitglied-werden-mit-ring',
  'opening-with-words': 'mitglied-werden-mit-grossen-worten',
  posts: 'beitraege',
  'posts-first-large': 'beitraege-mit-grossem-bild',
  'posts-as-cards': 'beitraege-als-cards',
  post: 'beitraege/overlay-tools',
  events: 'termine',
  event: 'termine/websites-mit-der-tastatur-bedienen',
  'event-cancelled': 'abgesagter-termin',
  'event-registration': 'termine/websites-mit-der-tastatur-bedienen/anmelden',
  projects: 'projekte',
  project: 'projekte/formulare-ohne-maus',
  newsletter: 'newsletter',
  'form-question': 'leihregal/ausweis-beantragen/abholort',
  'form-on-website': 'barriere-melden/formular/barriere',
  'app-entry': 'pruefbuch/buecherei/pruefungen/website',
  'app-small': 'leihregal',
}

/** Sample pages that it shows in a wide window alone. */
const WIDE = {
  'app-emphasis': 'pruefbuch-in-dunkelblau-mit-heller-spalte',
  'app-emphasis-plain-column': 'pruefbuch-in-dunkelblau',
  'app-one-column': 'pruefbuch-in-einer-spalte',
  'app-tenant-in-column': 'pruefbuch-mit-organisation-in-der-spalte',
  'app-trouble': 'pruefbuch-mit-stoerung',
  'app-test': 'pruefbuch-testumgebung',
  'form-group': 'pruefbuch/buecherei/neu/frist',
}

/**
 * What stands for each layout in the overview: the two frames with everything around the content,
 * all others with the part that they alone have, or their small pictures would look alike.
 */
const OVERVIEW = {
  website: { page: 'barriere-melden' },
  landingpage: { page: 'mitglied-werden', from: 'main' },
  beitraege: { page: 'beitraege', from: '.collection', roomAbove: 40 },
  termine: { page: 'termine', from: '.page-parts > :nth-child(2)', roomAbove: 40 },
  projekte: { page: 'projekte/formulare-ohne-maus', from: 'main' },
  newsletter: { page: 'newsletter', from: 'main' },
  'formular-in-schritten': { page: 'leihregal/ausweis-beantragen/abholort', from: 'main' },
  'app-im-browser': { page: 'pruefbuch/buecherei/pruefungen' },
}

/** Pictures that the manual shows larger than others in the same window, and the share of each. */
const LARGER = [
  // As large as the phone itself, beside a list or alone.
  {
    share: 2,
    names: [
      ...['phone-news', 'phone-news-large', 'phone-news-low', 'phone-start'],
      ...['form-name-phone', 'form-error-phone', 'form-check-phone', 'form-sent-phone'],
      // Side by side in the first figure of their page, so they have one size.
      ...['form-question-phone', 'form-group-phone'],
    ],
  },
  // A corner of a window, as large as there.
  {
    share: 2,
    names: ['app-column-names', 'app-column-symbols', 'contrast-off', 'contrast-on'],
  },
  // Two or three phones side by side.
  {
    share: 1.45,
    names: [
      ...['message', 'association', 'settings', 'display', 'offline', 'failed'].map(
        (screen) => `phone-${screen}`,
      ),
      ...['app-menu-phone', 'app-tenants-phone', 'app-not-found-phone'],
      ...['newsletter-sent-phone', 'newsletter-confirmed-phone', 'newsletter-leave-phone'],
      ...['text-page-phone', 'menu-phone', 'large-text-phone'],
    ],
  },
  // A wide window that fills the column.
  {
    share: 1.25,
    names: ['app', 'app-tenant-in-column', 'app-test', 'app-trouble'],
  },
]

/**
 * How wide the file of a picture is.
 *
 * @param {Picture} picture - The picture.
 * @returns {number} Its width as a share of that of the window.
 */
export const shareOf = ({ name, window }) =>
  (LARGER.find(({ names }) => names.includes(name)) ?? WINDOWS[window]).share

/**
 * @typedef {object} Picture
 * @property {string} name - Name of its files, without the mode.
 * @property {string} [page] - Address of the sample page below `/muster/`.
 * @property {string} [screen] - Name of the screen of the app on a phone, in place of a page.
 * @property {string[]} [screens] - Names of several screens, side by side.
 * @property {keyof typeof WINDOWS} window - The window.
 * @property {string} [from] - Selector of the element with which the picture begins, if it does not
 *   begin with the page.
 * @property {number} [roomAbove] - What it shows above that element, in CSS pixels.
 * @property {Corner} [corner] - The corner of the window that it shows, if it shows only a part of
 *   it.
 * @property {boolean} [isMenuOpen] - Whether somebody has opened the menu.
 * @property {boolean} [isColumnNarrow] - Whether somebody has hidden the names in the column of an
 *   app, so that only its symbols show.
 * @property {string} [pointedAt] - Selector of the symbol on which the pointer rests, with its name
 *   beside it.
 * @property {boolean} [hasMoreContrast] - Whether somebody has switched more contrast on.
 * @property {boolean} [keepsFocus] - Whether what has taken the focus as the page opened keeps it,
 *   such as an Error Summary. Nothing has the focus in any other picture.
 * @property {boolean} [hasLargeText] - Whether the text is twice as large as usual.
 * @property {string[]} [parts] - Selectors of the parts beside which the manual sets numbers, from
 *   the top to the bottom.
 */

/**
 * @typedef {object} Corner
 * @property {number} width - How wide the part is, in CSS pixels.
 * @property {number} height - How high it is.
 * @property {boolean} [isAtEnd] - Whether it is the upper corner at the end of the window, in place
 *   of that at its start.
 */

/** The column of an app, with the bar above it and the beginning of the content beside it. */
const COLUMN = { width: 304, height: 470 }

/** The end of the header of a website: the strip, the call to action below it, and the line. */
const END_OF_HEADER = { width: 304, height: 164, isAtEnd: true }

/** @type {Picture[]} */
export const PICTURES = [
  ...Object.entries(PAIRS).flatMap(([name, page]) => [
    { name, page, window: 'wide' },
    { name: `${name}-phone`, page, window: 'phone' },
  ]),
  ...Object.entries(WIDE).map(([name, page]) => ({ name, page, window: 'wide' })),
  {
    name: 'app',
    page: 'pruefbuch/buecherei/pruefungen',
    window: 'wide',
    parts: ['.app-name', '.app-account', '.app-areas', '.app-head', '.table-scroll', '.app-footer'],
  },
  {
    name: 'app-column-names',
    page: 'pruefbuch/buecherei/pruefungen',
    window: 'wide',
    corner: COLUMN,
  },
  {
    name: 'app-column-symbols',
    page: 'pruefbuch/buecherei/pruefungen',
    window: 'wide',
    corner: COLUMN,
    isColumnNarrow: true,
    pointedAt: '.app-areas a[href$="maengel"]',
  },
  { name: 'contrast-off', page: 'barriere-melden', window: 'wide', corner: END_OF_HEADER },
  {
    name: 'contrast-on',
    page: 'barriere-melden',
    window: 'wide',
    corner: END_OF_HEADER,
    hasMoreContrast: true,
  },
  { name: 'app-phone', page: 'pruefbuch/buecherei/pruefungen', window: 'phone' },
  {
    name: 'app-menu-phone',
    page: 'pruefbuch/buecherei/pruefungen',
    window: 'phone',
    isMenuOpen: true,
  },
  { name: 'app-tenants-phone', page: 'pruefbuch/organisationen', window: 'phone' },
  { name: 'app-not-found-phone', page: 'pruefbuch/buecherei/nicht-gefunden', window: 'phone' },
  { name: 'newsletter-sent-phone', page: 'newsletter/bestellt', window: 'phone' },
  { name: 'newsletter-confirmed-phone', page: 'newsletter/bestaetigt', window: 'phone' },
  { name: 'newsletter-leave-phone', page: 'newsletter/abbestellen', window: 'phone' },
  {
    name: 'form-name-phone',
    page: 'leihregal/ausweis-beantragen/name',
    window: 'phone',
    parts: ['.header', '.step-indicator', 'h1', '.field-hint', '.actions', '.form-help'],
  },
  {
    name: 'form-group-phone',
    page: 'pruefbuch/buecherei/neu/frist',
    window: 'phone',
    parts: ['.kicker', 'h1', '.field-group', '.actions'],
  },
  { name: 'form-start-phone', page: 'leihregal/ausweis-beantragen', window: 'phone' },
  { name: 'form-address-phone', page: 'leihregal/ausweis-beantragen/adresse', window: 'phone' },
  {
    name: 'form-error-phone',
    page: 'leihregal/ausweis-beantragen/adresse-mit-fehler',
    window: 'phone',
    keepsFocus: true,
  },
  { name: 'form-check-phone', page: 'leihregal/ausweis-beantragen/pruefen', window: 'phone' },
  { name: 'form-sent-phone', page: 'leihregal/ausweis-beantragen/beantragt', window: 'phone' },
  { name: 'menu-phone', page: 'barriere-melden', window: 'phone', isMenuOpen: true },
  { name: 'large-text-phone', page: 'barriere-melden', window: 'phone', hasLargeText: true },
  {
    name: 'phone-news',
    screen: 'news',
    window: 'phone',
    parts: ['h1', '.phone-refresh', '.phone-newest', '.phone-rows', '.phone-areas'],
  },
  ...['message', 'association', 'settings', 'display', 'start', 'offline', 'failed'].map(
    (screen) => ({ name: `phone-${screen}`, screen, window: 'phone' }),
  ),
  { name: 'phone-news-large', screen: 'news', window: 'phone', hasLargeText: true },
  { name: 'phone-news-low', screen: 'news', window: 'low' },
  ...Object.entries(OVERVIEW).map(([name, shown]) => ({
    name: `small-${name}`,
    window: shown.from ? 'part' : 'small',
    ...shown,
  })),
  {
    name: 'small-app-auf-dem-smartphone',
    screens: ['news', 'message', 'settings'],
    window: 'small',
  },
  {
    name: 'text-page-whole',
    page: 'barriere-melden',
    window: 'whole',
    parts: ['.header', '.page-head', '.section', '.footer'],
  },
  {
    name: 'landing-page-whole',
    page: 'mitglied-werden',
    window: 'whole',
    parts: ['.opening', '.opening + .section', '.band', '.band + .section', '.band ~ .band'],
  },
  {
    name: 'post-whole',
    page: 'beitraege/overlay-tools',
    window: 'whole',
    parts: ['.page-head', '.post-facts', '.post-text', '.band'],
  },
  {
    name: 'event-whole',
    page: 'termine/websites-mit-der-tastatur-bedienen',
    window: 'whole',
    parts: [
      '.page-head',
      '.event-facts',
      ...[1, 2, 3].map((n) => `.page-parts > :nth-child(${n})`),
    ],
  },
  {
    name: 'project-whole',
    page: 'projekte/formulare-ohne-maus',
    window: 'whole',
    parts: ['.opening-text', '.opening + .section', '.band', '.band + .section'],
  },
]

/**
 * An issue of the newsletter as a program for e-mail shows it: its sample page without what
 * surrounds it on the website. The page about ordering the newsletter shows this picture.
 */
export const ISSUE = {
  file: 'newsletter-2026-12.webp',
  page: 'newsletter/2026-12',
  width: 684,
  height: 778,
  share: 1.26,
  style: `
    .sample-note, .header-strip, .header-areas, .breadcrumbs { display: none !important }
    .header { border: 0 !important }
    .header-bar { padding-block: 2.5rem 0 !important }
    .page-head { padding-block: 2rem !important }`,
}

/**
 * What a picture leaves out: the line that calls the page a sample stands in the words beside the
 * picture.
 */
const LEFT_OUT = '.sample-note { display: none !important }'

/** Lets a page find a screen at `/screen/<name>`, which no server holds. */
const serve = (page, name, body) =>
  page.route(`**/screen/${name}`, (route) =>
    route.fulfill({ body, contentType: 'text/html; charset=utf-8' }),
  )

/**
 * Loads a page with everything that belongs to it, up to three times: when the network breaks off
 * for a moment, a page comes without its style sheet, and nobody would notice before the picture.
 *
 * @param {import('@playwright/test').Page} page - The page.
 * @param {string} address - Its address.
 */
async function load(page, address) {
  const missing = []
  const note = (request) => missing.push(request.url())
  page.on('requestfailed', note)
  for (let attempt = 1; attempt <= 3; attempt++) {
    missing.length = 0
    await page.goto(address).catch(({ message }) => missing.push(message))
    if (!missing.length) break
  }
  page.off('requestfailed', note)
  if (missing.length) throw new Error(`${address} has not loaded: ${missing.join(', ')}`)
}

/**
 * Opens a sample page, or a screen of the app on a phone, as a picture shows it.
 *
 * @param {import('@playwright/test').Browser} browser - The browser.
 * @param {string} address - Where the built manual is served, without a slash at the end.
 * @param {Picture} picture - The picture.
 * @param {'light' | 'dark'} colorScheme - The mode.
 * @returns {Promise<import('@playwright/test').Page>} The page, ready for the picture.
 */
export async function openPage(browser, address, picture, colorScheme) {
  const { width, height } = WINDOWS[picture.window]
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 2,
    colorScheme,
  })
  if (picture.hasLargeText && picture.page) {
    const devTools = await page.context().newCDPSession(page)
    await devTools.send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } })
  }
  if (picture.isColumnNarrow)
    await page.addInitScript(() => localStorage.setItem('dbf-app-column', 'symbols'))
  if (picture.hasMoreContrast)
    await page.addInitScript(() => localStorage.setItem('dbf-contrast', 'more'))
  const screens = picture.screens ?? (picture.screen ? [picture.screen] : [])
  for (const screen of screens) await serve(page, screen, screenPage(screen, picture.hasLargeText))
  if (picture.screens) await serve(page, 'all', screensSideBySide(picture.screens))
  const [screen] = picture.screens ? ['all'] : screens
  await load(page, `${address}/${screen ? `screen/${screen}` : `muster/${picture.page}`}`)
  await page.addStyleTag({ content: LEFT_OUT })
  if (picture.isMenuOpen) await page.locator('.navigation-menu-title').click()
  // Nothing under the pointer looks different.
  await page.mouse.move(0, 0)
  if (!picture.keepsFocus) await page.evaluate(() => document.activeElement?.blur())
  await page.evaluate(async () => {
    await document.fonts.ready
    // The logo for the other mode does not show, and browsers never load it.
    const shown = [...document.images].filter((image) => image.getClientRects().length)
    await Promise.all(shown.map((image) => image.decode()))
  })
  if (picture.from)
    await page.evaluate(
      ([part, roomAbove]) => {
        const { top } = document.querySelector(part).getBoundingClientRect()
        scrollTo({ top: scrollY + top - roomAbove, behavior: 'instant' })
      },
      [picture.from, picture.roomAbove ?? 0],
    )
  if (picture.pointedAt) {
    await page.locator(picture.pointedAt).hover()
    await page.locator('.tooltip:popover-open').waitFor()
  }
  return page
}

/**
 * Takes the picture of the issue of the newsletter.
 *
 * @param {import('@playwright/test').Browser} browser - The browser.
 * @param {string} address - Where the built manual is served, without a slash at the end.
 * @returns {Promise<Buffer>} A WebP file.
 */
export async function takeIssue(browser, address) {
  const { page: path, width, height, style } = ISSUE
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 2,
    colorScheme: 'light',
  })
  await load(page, `${address}/muster/${path}`)
  await page.addStyleTag({ content: style })
  await page.evaluate(() => document.fonts.ready)
  const picture = await takePicture(page, ISSUE)
  await page.close()
  return picture
}

/**
 * Where the parts of a picture stand beside which the manual sets numbers.
 *
 * @param {import('@playwright/test').Page} page - The page, as `openPage()` returns it.
 * @param {Picture} picture - The picture.
 * @returns {Promise<{ part: string, from: number, to: number }[]>} The selector of each part, and
 *   its upper and its lower edge in percent of the height of the picture.
 */
export async function placesOf(page, { parts = [], window }) {
  return page.evaluate(
    ([selectors, isWhole]) => {
      const height = isWhole ? document.documentElement.scrollHeight : innerHeight
      return selectors.map((part) => {
        const { top, bottom } = document.querySelector(part).getBoundingClientRect()
        return { part, from: (100 * top) / height, to: (100 * bottom) / height }
      })
    },
    [parts, window === 'whole'],
  )
}

/** Where a corner lies in the window of a page, for a screenshot. */
const placeOf = (page, { width, height, isAtEnd }) => ({
  x: isAtEnd ? page.viewportSize().width - width : 0,
  y: 0,
  width,
  height,
})

/**
 * Takes a picture of an open page and makes it as small as its file.
 *
 * @param {import('@playwright/test').Page} page - The page, as `openPage()` returns it.
 * @param {Picture | typeof ISSUE} picture - The picture.
 * @returns {Promise<Buffer>} A WebP file.
 */
export async function takePicture(page, picture) {
  const { window, corner, share = shareOf(picture) } = picture
  const screenshot = await page.screenshot({
    animations: 'disabled',
    fullPage: window === 'whole',
    ...(corner && { clip: placeOf(page, corner) }),
  })
  const data = await page.evaluate(
    async ([png, scale]) => {
      const blob = await (await fetch(png)).blob()
      const { width, height } = await createImageBitmap(blob)
      const size = {
        resizeWidth: Math.round(width * scale),
        resizeHeight: Math.round(height * scale),
      }
      const bitmap = await createImageBitmap(blob, { ...size, resizeQuality: 'high' })
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
      canvas.getContext('2d').drawImage(bitmap, 0, 0)
      const file = await canvas.convertToBlob({ type: 'image/webp', quality: 0.9 })
      return btoa(
        Array.from(new Uint8Array(await file.arrayBuffer()), (byte) =>
          String.fromCharCode(byte),
        ).join(''),
      )
    },
    [`data:image/png;base64,${screenshot.toString('base64')}`, share / 2],
  )
  return Buffer.from(data, 'base64')
}
