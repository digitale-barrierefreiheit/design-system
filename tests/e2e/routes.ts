/**
 * Routes of all pages of the built manual, read from docs/.vitepress/dist.
 *
 * @module
 */
import { readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Root of the built manual. */
const DIST = fileURLToPath(new URL('../../docs/.vitepress/dist/', import.meta.url))

/**
 * Lists the routes of the HTML pages below a folder.
 *
 * @param dir - Folder to search.
 * @returns Routes such as `/marke/farben`.
 */
function findRoutes(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === 'assets' || name === 'brand' ? [] : findRoutes(path)
    if (!name.endsWith('.html') || name === '404.html') return []
    return ['/' + relative(DIST, path).replace(/(index)?\.html$/, '').replace(/\/$/, '')]
  })
}

/** All routes of the manual. */
export const ROUTES = findRoutes(DIST)
