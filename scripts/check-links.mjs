/**
 * Checks the links of the built manual (docs/.vitepress/dist): every link, image and source within
 * the site lies below the base path, points to a file that exists and, with a fragment, to an
 * element with that id. Run it after `npm run docs:build`, with the same DOCS_BASE as the build
 * (D-055). Examples are left out: their links show markup for the association's website, such as
 * `/mitglied-werden`, and lead nowhere in the manual. Code is left out as well. The workflow puts the
 * demo of the Vue library into the build (D-123), whose links are checked there, too. Without it, as
 * after a build on one's own computer, the links that lead to it are left out.
 *
 * Usage: DOCS_BASE=/design-system/ node scripts/check-links.mjs
 *
 * @module
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Root of the built manual. */
const DIST = fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))

/** Base path of the build, as in docs/.vitepress/config.ts. */
const BASE = `/${(process.env.DOCS_BASE ?? '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

/** Folder of the demo below the root of the build, which only the workflow fills. */
const DEMO = 'demo/'

/**
 * Lists the HTML files below a folder.
 *
 * @param {string} dir - Folder to search.
 * @returns {string[]} Absolute paths.
 */
function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return htmlFiles(path)
    return name.endsWith('.html') ? [path] : []
  })
}

/**
 * Removes the parts of a page whose links are not links of the manual: examples and code.
 *
 * @param {string} html - HTML of a page.
 * @returns {string} The HTML without examples and code blocks.
 */
function withoutExamples(html) {
  return html.replace(/<figure class="example[\s\S]*?<\/figure>/g, '').replace(/<pre[\s\S]*?<\/pre>/g, '')
}

/**
 * Lists the URLs a page refers to in href, src and srcset.
 *
 * @param {string} html - HTML of a page.
 * @returns {string[]} The URLs, with HTML entities of ampersands resolved.
 */
function urlsOf(html) {
  const urls = []
  for (const [, name, value] of html.matchAll(/\s(href|src|srcset)="([^"]*)"/g)) {
    const values = name === 'srcset' ? value.split(',').map((candidate) => candidate.trim().split(/\s+/)[0]) : [value]
    urls.push(...values.map((url) => url.replace(/&amp;/g, '&')))
  }
  return urls
}

/**
 * Finds the file that a path of the site serves, as the preview server and GitHub Pages do with
 * clean URLs.
 *
 * @param {string} sitePath - Path below the base path, without query and fragment.
 * @returns {string | undefined} Absolute path of the file, if it exists.
 */
function fileFor(sitePath) {
  const path = join(DIST, decodeURIComponent(sitePath))
  const candidates = sitePath.endsWith('/') || sitePath === '' ? [join(path, 'index.html')] : [path, `${path}.html`, join(path, 'index.html')]
  return candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile())
}

const problems = []
const idCache = new Map()

/**
 * Tells whether an HTML file has an element with an id.
 *
 * @param {string} file - Absolute path of an HTML file.
 * @param {string} id - The id, decoded.
 * @returns {boolean} True if the id exists.
 */
function hasId(file, id) {
  if (!idCache.has(file)) {
    const ids = new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]*)"/g)].map(([, value]) => value))
    idCache.set(file, ids)
  }
  return idCache.get(file).has(id)
}

for (const page of htmlFiles(DIST)) {
  const pageName = relative(DIST, page)
  for (const url of urlsOf(withoutExamples(readFileSync(page, 'utf8')))) {
    if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) continue
    const [pathAndQuery, fragment] = url.split('#')
    const path = pathAndQuery.split('?')[0]
    let target = page
    if (path) {
      if (path.startsWith('/') && !path.startsWith(BASE)) {
        problems.push(`${pageName}: ${url} lies outside the base path ${BASE}`)
        continue
      }
      const sitePath = path.startsWith('/') ? path.slice(BASE.length) : relative(DIST, join(dirname(page), path))
      if (sitePath.startsWith(DEMO) && !existsSync(join(DIST, DEMO))) continue
      target = fileFor(sitePath)
      if (!target) {
        problems.push(`${pageName}: ${url} leads to no file`)
        continue
      }
    }
    if (fragment && target.endsWith('.html') && !hasId(target, decodeURIComponent(fragment))) {
      problems.push(`${pageName}: ${url} leads to no element with the id "${decodeURIComponent(fragment)}"`)
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} broken links in the build at base ${BASE}:\n${problems.join('\n')}`)
  process.exit(1)
}
console.log(`All links of the build at base ${BASE} lead to a file and an element.`)
