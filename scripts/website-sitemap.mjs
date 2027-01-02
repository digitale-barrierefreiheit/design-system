/**
 * Lists the pages of the published manual in the sitemap for search engines of the association's
 * website, a sibling checkout of this repository (D-039). The manual has an address of its own, and
 * search engines accept its pages in that sitemap only because docs/public/robots.txt names it
 * (https://www.sitemaps.org/protocol.html#sitemaps_cross_submits).
 *
 * The sitemap for visitors lists the same pages, in the file app/portals.ts of the website, under
 * the names and in the order of the manual's navigation. People write that one: the script says
 * what differs there and ends with an error until both agree.
 *
 * The pages are those of the branch `main` on GitHub, because every push there publishes the
 * manual, never those of the working tree. Run it once the workflow has published them: as long as
 * one of them is not online, it changes nothing. It writes the first file only; a commit of the
 * website publishes both.
 *
 * Usage: node scripts/website-sitemap.mjs [path of sitemap.xml]
 *
 * @module
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Address of the published manual (D-022). */
export const MANUAL = 'https://design.digitale-barrierefreiheit.org'

/** Address of the sitemap that lists the pages of the manual. */
export const SITEMAP = 'https://digitale-barrierefreiheit.org/sitemap.xml'

/**
 * Pages whose names in the navigation of the manual would say too little among those of the website,
 * or something else: visitors would take „Termine“ for the events of the association, and „Beiträge“
 * for what a membership costs.
 */
const NAMES_FOR_VISITORS = new Map([
  ['/', 'Design-System'],
  ['/komponenten/', 'Komponenten'],
  ['/komponenten/link', 'Komponente Link'],
  ['/layouts/', 'Layouts'],
  ['/layouts/beitraege', 'Layout für Beiträge'],
  ['/layouts/termine', 'Layout für Termine'],
  ['/layouts/projekte', 'Layout für Projekte'],
  ['/layouts/newsletter', 'Layout für Newsletter'],
  ['/layouts/app-im-browser', 'Layout für Apps im Browser'],
  ['/layouts/app-auf-dem-smartphone', 'Layout für Apps auf dem Smartphone'],
])

/**
 * A page as a navigation or a sitemap for people lists it.
 *
 * @typedef {{ name: string, path: string, lang?: string }} Page
 */

/**
 * Turns the file of a page into its published address.
 *
 * @param {string} file - Path in this repository, such as `docs/komponenten/card.md`.
 * @returns {string} The address, which ends with a slash for the first page of a chapter.
 */
export function addressOf(file) {
  const page = file
    .replace(/^docs\//, '')
    .replace(/\.md$/, '')
    .replace(/(^|\/)index$/, '$1')
  return `${MANUAL}/${page}`
}

/**
 * Lists pages of the manual in a sitemap, in alphabetical order after all other pages. Pages of the
 * manual that it listed before and that are gone leave it; everything else stays as it is.
 *
 * @param {string} sitemap - The sitemap as XML.
 * @param {string[]} addresses - Addresses of all pages of the manual.
 * @returns {string} The sitemap with these pages.
 */
export function listInSitemap(sitemap, addresses) {
  const others = sitemap.replace(
    /[ \t]*<url>\s*<loc>\s*(\S+?)\s*<\/loc>[\s\S]*?<\/url>\r?\n?/g,
    (entry, address) => (address.startsWith(`${MANUAL}/`) ? '' : entry),
  )
  const pages = [...addresses]
    .sort()
    .map((address) => `  <url>\n    <loc>${address}</loc>\n  </url>\n`)
    .join('')
  return others.replace('</urlset>', `${pages}</urlset>`)
}

/**
 * Reads the navigation of the manual.
 *
 * @param {string} config - The file docs/.vitepress/config.ts.
 * @returns {Page[]} The pages in their order.
 */
export function navigationOf(config) {
  const entries = config.matchAll(/\{ text: '([^']+)', link: '(\/[^']*)'(?:, lang: '(\w+)')? \}/g)
  return [...entries].map(([, name, path, lang]) => ({ name, path, lang }))
}

/**
 * Compares the pages of the manual with those that the website's sitemap for visitors lists.
 *
 * @param {string} portals - The file app/portals.ts of the website, which writes the address of
 * the manual as `${MANUAL_ORIGIN}`.
 * @param {string[]} addresses - Addresses of all pages of the manual.
 * @param {Page[]} navigation - The navigation of the manual, which leaves out a page such as the
 * licences.
 * @returns {string[]} A line for every page that is missing there (`+ …`), gone (`- …`), or listed
 * under another name, in another language or at another place (`~ …`).
 */
export function differencesForVisitors(portals, addresses, navigation) {
  const entries = portals.matchAll(
    /name: '([^']+)',\s*path: `\$\{MANUAL_ORIGIN\}(\/[^`]*)`(?:,\s*lang: '(\w+)')?/g,
  )
  const listed = [...entries].map(([, name, path, lang]) => ({ name, path, lang }))
  const inBoth = navigation.filter(({ path }) => listed.some((page) => page.path === path))
  const places = listed.filter(({ path }) => inBoth.some((page) => page.path === path))
  const misplaced = inBoth.find(({ path }, index) => places[index].path !== path)
  return [
    ...addresses
      .filter((address) => !listed.some(({ path }) => MANUAL + path === address))
      .map((address) => `+ ${address}`),
    ...listed
      .filter(({ path }) => !addresses.includes(MANUAL + path))
      .map(({ path }) => `- ${MANUAL}${path}`),
    ...inBoth.flatMap(({ name, path, lang }) => {
      const wanted = NAMES_FOR_VISITORS.get(path) ?? name
      const page = places.find((place) => place.path === path)
      if (page.name === wanted && page.lang === lang) return []
      return [`~ ${MANUAL}${path} is called '${wanted}'${lang ? `, lang: '${lang}'` : ''}`]
    }),
    ...(misplaced ? [`~ ${MANUAL}${misplaced.path} stands at another place`] : []),
  ]
}

/**
 * Reads what the branch `main` on GitHub holds.
 *
 * @returns {{ pages: string[], navigation: Page[] }} The addresses of all pages of the manual, and
 * its navigation.
 */
function published() {
  const git = (...args) =>
    execFileSync('git', args, { cwd: fileURLToPath(new URL('..', import.meta.url)) }).toString()
  git('fetch', '--quiet', 'origin', 'main')
  const files = git('ls-tree', '-r', '--name-only', 'origin/main', 'docs').split('\n')
  return {
    pages: files.filter((file) => file.endsWith('.md')).map(addressOf),
    navigation: navigationOf(git('show', 'origin/main:docs/.vitepress/config.ts')),
  }
}

/**
 * Finds out whether a page is online under its own address, without a redirect to another one.
 *
 * @param {string} address - Address of the page.
 * @returns {Promise<boolean>} True if the page is online.
 */
async function isOnline(address) {
  const { status } = await fetch(address, { method: 'HEAD', redirect: 'manual' })
  return status === 200
}

if (import.meta.main) {
  const file =
    process.argv[2] ?? fileURLToPath(new URL('../../website/public/sitemap.xml', import.meta.url))
  const { pages, navigation } = published()
  const online = await Promise.all(pages.map(isOnline))
  const missing = pages.filter((_, index) => !online[index])
  if (missing.length > 0) {
    console.error(`Nothing changed, because these pages are not online:\n${missing.join('\n')}`)
    process.exit(1)
  }
  const portals = join(dirname(file), '../app/portals.ts')
  const differences = differencesForVisitors(readFileSync(portals, 'utf8'), pages, navigation)
  const before = readFileSync(file, 'utf8')
  const after = listInSitemap(before, pages)
  const added = pages.filter((address) => !before.includes(`<loc>${address}</loc>`))
  if (after !== before) writeFileSync(file, after)
  console.log(
    after === before
      ? `${file} already lists all ${pages.length} pages of the manual.`
      : `${file} lists all ${pages.length} pages of the manual now.${added.map((address) => `\n+ ${address}`).join('')}`,
  )
  if (differences.length > 0) {
    console.error(
      `${portals}, the list for visitors, still differs. Change it by hand, under the names and in the order of the manual's navigation:\n${differences.join('\n')}`,
    )
    process.exitCode = 1
  }
}
