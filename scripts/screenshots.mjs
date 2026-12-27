/**
 * Renders pages of the built manual as screenshots for visual review: every page in light mode,
 * dark mode and print, on a wide screen (1440 CSS px) and on the narrowest supported screen
 * (320 CSS px), and in a light and a dark contrast theme (forced colors, emulated per browser
 * context). Writes PNG files to .review/ (ignored by git).
 *
 * Usage: node scripts/screenshots.mjs [route …] [--only=light-wide,dark-narrow,…] [--slice] [--pdf]
 * With --slice, long pages are also written as parts of at most 1600 CSS px height
 * (`name.part1.png`, …), because very tall images cannot be looked at in detail.
 * With --pdf, every page is also printed as a real A4 PDF (`name.a4.pdf`) and its pages are
 * written as images (`name.a4-1.png`, …) with pdftoppm: the print screenshot keeps backgrounds and
 * has no page breaks, so only the PDF shows rows split across pages, captions torn from their
 * examples and colors that browsers leave out on paper.
 * Without routes, all pages of the build are rendered. Requires `npm run docs:build` first.
 *
 * @module
 */
import { createServer } from 'node:http'
import { execFileSync } from 'node:child_process'
import { createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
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
  '.webp': 'image/webp',
  '.json': 'application/json',
}

/** Rendering variants: color scheme or print, and viewport width. */
const VARIANTS = [
  { name: 'light-wide', scheme: 'light', width: 1440 },
  { name: 'dark-wide', scheme: 'dark', width: 1440 },
  // For people who have asked their device for more contrast (D-088).
  { name: 'light-more-contrast', scheme: 'light', width: 1440, contrast: 'more' },
  { name: 'dark-more-contrast', scheme: 'dark', width: 1440, contrast: 'more' },
  { name: 'light-narrow', scheme: 'light', width: 320 },
  { name: 'dark-narrow', scheme: 'dark', width: 320 },
  // Print at the printable width of A4 (210 mm less the browser's margins of about 10 mm).
  { name: 'print', scheme: 'light', width: 718, media: 'print' },
  { name: 'forced-light-wide', scheme: 'light', width: 1440, forced: true },
  { name: 'forced-dark-wide', scheme: 'dark', width: 1440, forced: true },
]

/**
 * Lists the routes of all HTML pages of the build, without the pages at old addresses, which only
 * pass the reader on (docs/.vitepress/redirects.ts).
 *
 * @param {string} dir - Folder to search.
 * @returns {string[]} Routes such as `/marke/farben`.
 */
function routes(dir = DIST) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === 'assets' ? [] : routes(path)
    if (!name.endsWith('.html') || name === '404.html') return []
    if (readFileSync(path, 'utf8').includes('http-equiv="refresh"')) return []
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
const pdf = args.includes('--pdf')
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
      contrast: variant.contrast ?? 'no-preference',
      // Emulated per context: page.emulateMedia does not apply the forced palette reliably.
      forcedColors: variant.forced ? 'active' : 'none',
    })
    const page = await context.newPage()
    if (variant.media) await page.emulateMedia({ media: variant.media })
    for (const route of pages) {
      await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      const name = (route.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'index') + `.${variant.name}.png`
      // A full-page screenshot drops Chromium's forced colors (matchMedia still reports them):
      // for contrast themes the viewport grows to the page instead.
      const fullPage = !variant.forced
      if (variant.forced) {
        const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight)
        await page.setViewportSize({ width: variant.width, height: pageHeight })
      }
      await page.screenshot({ path: join(OUT, name), fullPage })
      console.log(join('.review', name))
      if (slice) {
        const height = await page.evaluate(() => document.documentElement.scrollHeight)
        for (let y = 0, part = 1; y < height; y += SLICE_HEIGHT, part++) {
          const partName = name.replace(/\.png$/, `.part${part}.png`)
          const clip = { x: 0, y, width: variant.width, height: Math.min(SLICE_HEIGHT, height - y) }
          await page.screenshot({ path: join(OUT, partName), fullPage, clip })
        }
      }
      if (variant.forced) await page.setViewportSize({ width: variant.width, height: 900 })
    }
    await context.close()
  }
  if (pdf) {
    // Browsers leave out background colors when printing unless an element asks to keep them
    // (print-color-adjust), and so does page.pdf by default.
    const context = await browser.newContext()
    const page = await context.newPage()
    for (const route of pages) {
      await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      const base = (route.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'index') + '.a4'
      const file = join(OUT, `${base}.pdf`)
      const margin = '10mm'
      await page.pdf({ path: file, format: 'A4', margin: { top: margin, right: margin, bottom: margin, left: margin } })
      execFileSync('pdftoppm', ['-png', '-r', '60', file, join(OUT, base)])
      console.log(join('.review', `${base}.pdf`))
    }
    await context.close()
  }
} finally {
  await browser.close()
  server.close()
}
