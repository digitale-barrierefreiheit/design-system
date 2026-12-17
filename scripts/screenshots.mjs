/**
 * Renders pages of the built manual as screenshots for visual review: every page in light mode,
 * dark mode and print, on a wide screen (1440 CSS px) and on the narrowest supported screen
 * (320 CSS px). Writes PNG files to .review/ (ignored by git).
 *
 * Usage: node scripts/screenshots.mjs [route …] [--only=light-wide,dark-narrow,…] [--slice]
 * With --slice, long pages are also written as parts of at most 1600 CSS px height
 * (`name.part1.png`, …), because very tall images cannot be looked at in detail.
 * Without routes, all pages of the build are rendered. Requires `npm run docs:build` first.
 *
 * @module
 */
import { createServer } from 'node:http'
import { createReadStream, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

/** Root of the built manual. */
const DIST = fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))

/** Folder of the screenshots. */
const OUT = fileURLToPath(new URL('../.review/', import.meta.url))

/** Port of the temporary static server. */
const PORT = 4399

/** Content types of the files the manual consists of. */
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.json': 'application/json',
}

/** Rendering variants: color scheme or print, and viewport width. */
const VARIANTS = [
  { name: 'light-wide', scheme: 'light', width: 1440 },
  { name: 'dark-wide', scheme: 'dark', width: 1440 },
  { name: 'light-narrow', scheme: 'light', width: 320 },
  { name: 'dark-narrow', scheme: 'dark', width: 320 },
  { name: 'print', scheme: 'light', width: 1000, media: 'print' },
]

/**
 * Lists the routes of all HTML pages of the build.
 *
 * @param {string} dir - Folder to search.
 * @returns {string[]} Routes such as `/marke/farben`.
 */
function routes(dir = DIST) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === 'assets' ? [] : routes(path)
    if (!name.endsWith('.html') || name === '404.html') return []
    return ['/' + relative(DIST, path).replace(/(index)?\.html$/, '').replace(/\/$/, '')]
  })
}

/**
 * Resolves a request path to a file of the build, as a static host with clean URLs does.
 *
 * @param {string} url - Path of the request.
 * @returns {string | undefined} The file, or none.
 */
function fileFor(url) {
  const path = decodeURIComponent(url.split('?')[0])
  for (const candidate of [path, `${path}.html`, join(path, 'index.html')]) {
    const file = join(DIST, candidate)
    if (existsSync(file) && statSync(file).isFile()) return file
  }
  return undefined
}

if (!existsSync(DIST)) throw new Error('No build found: run `npm run docs:build` first.')

const args = process.argv.slice(2)
const only = args.find((arg) => arg.startsWith('--only='))?.slice(7).split(',')
const slice = args.includes('--slice')
const SLICE_HEIGHT = 1600
const selectedRoutes = args.filter((arg) => !arg.startsWith('--'))
const pages = selectedRoutes.length ? selectedRoutes : routes()
const variants = only ? VARIANTS.filter((variant) => only.includes(variant.name)) : VARIANTS

const server = createServer((request, response) => {
  const file = fileFor(request.url ?? '/')
  if (!file) {
    response.writeHead(404).end()
    return
  }
  response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(response)
}).listen(PORT)

mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch()
try {
  for (const variant of variants) {
    const context = await browser.newContext({
      viewport: { width: variant.width, height: 900 },
      colorScheme: variant.scheme,
    })
    const page = await context.newPage()
    if (variant.media) await page.emulateMedia({ media: variant.media })
    for (const route of pages) {
      await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      const name = (route.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'index') + `.${variant.name}.png`
      await page.screenshot({ path: join(OUT, name), fullPage: true })
      console.log(join('.review', name))
      if (slice) {
        const height = await page.evaluate(() => document.documentElement.scrollHeight)
        for (let y = 0, part = 1; y < height; y += SLICE_HEIGHT, part++) {
          const partName = name.replace(/\.png$/, `.part${part}.png`)
          const clip = { x: 0, y, width: variant.width, height: Math.min(SLICE_HEIGHT, height - y) }
          await page.screenshot({ path: join(OUT, partName), fullPage: true, clip })
        }
      }
    }
    await context.close()
  }
} finally {
  await browser.close()
  server.close()
}
