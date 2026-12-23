/**
 * Lists the pages of the published manual in the sitemap for search engines of the association's
 * website, a sibling checkout of this repository (D-039). The manual has an address of its own, and
 * search engines accept its pages in that sitemap only because docs/public/robots.txt names it
 * (https://www.sitemaps.org/protocol.html#sitemaps_cross_submits).
 *
 * The pages are those of the branch `main` on GitHub, because every push there publishes the
 * manual, never those of the working tree. Run it once the workflow has published them: as long as
 * one of them is not online, it changes nothing. It writes the file only; a commit of the website
 * publishes it.
 *
 * Usage: node scripts/website-sitemap.mjs [path of sitemap.xml]
 *
 * @module
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** Address of the published manual (D-022). */
export const MANUAL = 'https://design.digitale-barrierefreiheit.org'

/** Address of the sitemap that lists the pages of the manual. */
export const SITEMAP = 'https://digitale-barrierefreiheit.org/sitemap.xml'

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
 * Reads the addresses of all pages that the branch `main` on GitHub holds.
 *
 * @returns {string[]} Addresses of the pages of the manual.
 */
function publishedPages() {
  const cwd = fileURLToPath(new URL('..', import.meta.url))
  execFileSync('git', ['fetch', '--quiet', 'origin', 'main'], { cwd })
  return execFileSync('git', ['ls-tree', '-r', '--name-only', 'origin/main', 'docs'], { cwd })
    .toString()
    .split('\n')
    .filter((file) => file.endsWith('.md'))
    .map(addressOf)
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
  const pages = publishedPages()
  const online = await Promise.all(pages.map(isOnline))
  const missing = pages.filter((_, index) => !online[index])
  if (missing.length > 0) {
    console.error(`Nothing changed, because these pages are not online:\n${missing.join('\n')}`)
    process.exit(1)
  }
  const before = readFileSync(file, 'utf8')
  const after = listInSitemap(before, pages)
  const added = pages.filter((address) => !before.includes(`<loc>${address}</loc>`))
  if (after !== before) writeFileSync(file, after)
  console.log(
    after === before
      ? `${file} already lists all ${pages.length} pages of the manual.`
      : `${file} lists all ${pages.length} pages of the manual now.${added.map((address) => `\n+ ${address}`).join('')}`,
  )
}
