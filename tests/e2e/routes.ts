/**
 * Routes of all pages of the built manual, read from docs/.vitepress/dist, and those of the sample pages,
 * which are whole pages of a website and of an app and no pages of the manual.
 *
 * @module
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Root of the built manual. */
const DIST = fileURLToPath(new URL('../../docs/.vitepress/dist/', import.meta.url))

/** Folder of the sample pages (docs/.vitepress/samples.ts). */
const SAMPLES = 'muster'

/**
 * Lists the routes of the HTML pages below a folder, also of pages that have moved, without the sample pages.
 *
 * @param dir - Folder to search.
 * @returns Routes such as `/marke/farben`.
 */
function findRoutes(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return ['assets', 'brand', SAMPLES].includes(name) ? [] : findRoutes(path)
    if (!name.endsWith('.html') || name === '404.html') return []
    return ['/' + relative(DIST, path).replace(/(index)?\.html$/, '').replace(/\/$/, '')]
  })
}

/**
 * Tells whether a page only passes the reader on to the new address of a page that has moved
 * (docs/.vitepress/redirects.ts).
 *
 * @param route - Route of a page.
 * @returns True for the page at an old address.
 */
function hasMoved(route: string): boolean {
  const file = join(DIST, `${route === '/' ? '/index' : route}.html`)
  return statSync(file, { throwIfNoEntry: false }) !== undefined && readFileSync(file, 'utf8').includes('http-equiv="refresh"')
}

/** Addresses of pages that have moved: they lead to the new address. */
export const MOVED = findRoutes(DIST).filter(hasMoved)

/** All routes of the manual, without the addresses of pages that have moved. */
export const ROUTES = findRoutes(DIST).filter((route) => !hasMoved(route))

/** All sample pages: whole pages of a website and of an app, such as `/muster/termine`. */
export const SAMPLE_ROUTES = findRoutes(join(DIST, SAMPLES))
