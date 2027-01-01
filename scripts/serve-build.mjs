/**
 * Serves the built manual (docs/.vitepress/dist) to scripts that open its pages in a browser:
 * screenshots.mjs and layouts/draw.mjs.
 *
 * @module
 */
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Root of the built manual. */
export const DIST = fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))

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

/**
 * Resolves a request path to a file, as a static host with clean URLs does.
 *
 * @param {string[]} roots - Folders in which it may stand, the first one that has it wins.
 * @param {string} url - Path of the request.
 * @returns {string | undefined} The file, or none.
 */
function fileFor(roots, url) {
  const path = decodeURIComponent(url.split('?')[0])
  return roots
    .flatMap((root) =>
      [path, `${path}.html`, join(path, 'index.html')].map((name) => join(root, name)),
    )
    .find((file) => existsSync(file) && statSync(file).isFile())
}

/**
 * Starts the server on a free port of this computer.
 *
 * @param {string[]} [before] - Folders whose files take the place of those in the build.
 * @returns {Promise<{ address: string, close: () => void }>} Its address without a slash at the
 *   end, and what stops it.
 */
export async function serveBuild(before = []) {
  if (!existsSync(DIST)) throw new Error('No build found: run `npm run docs:build` first.')
  const server = createServer((request, response) => {
    const file = fileFor([...before, DIST], request.url ?? '/')
    if (!file) {
      response.writeHead(404).end()
      return
    }
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
    createReadStream(file).pipe(response)
  }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  return { address: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }
}
