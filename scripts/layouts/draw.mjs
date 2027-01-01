/**
 * Takes the pictures of the chapter about layouts from the sample pages of the built manual and
 * from the screens in phone.mjs, and the picture of an issue of the newsletter that one of these
 * pages shows, into docs/public/layouts/.
 *
 * Run it after `npm run docs:build` whenever a layout, a component in it or a word of a sample or
 * of a screen has changed, for all pictures or for some:
 *
 *   node scripts/layouts/draw.mjs [name …]
 *
 * @module
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { serveBuild } from '../serve-build.mjs'
import { ISSUE, openPage, PICTURES, placesOf, takeIssue, takePicture } from './pictures.mjs'

/** What the manual serves as it is, and the folder of the pictures in it. */
const PUBLIC = fileURLToPath(new URL('../../docs/public/', import.meta.url))
const FOLDER = `${PUBLIC}layouts/`

/** Pages at a time: each takes a part of the computer. */
const AT_ONCE = 8

const wanted = process.argv.slice(2)
const isWanted = (name) => !wanted.length || wanted.includes(name)
const unknown = wanted.filter(
  (name) => name !== 'issue' && !PICTURES.some((picture) => picture.name === name),
)
if (unknown.length)
  throw new Error(`There is no picture called ${unknown.join(', ')}: see pictures.mjs.`)

mkdirSync(FOLDER, { recursive: true })
// The picture of the issue stands in a sample page, so its new file takes the place of that in the
// build.
const server = await serveBuild([PUBLIC])
const browser = await chromium.launch()

/** Writes a file and says how large it is. */
function write(file, content) {
  writeFileSync(FOLDER + file, content)
  console.log(`docs/public/layouts/${file}, ${Math.round(content.length / 1024)} KB`)
}

try {
  if (isWanted('issue')) write(ISSUE.file, await takeIssue(browser, server.address))

  const waiting = PICTURES.filter(({ name }) => isWanted(name)).flatMap((picture) => [
    [picture, 'light'],
    [picture, 'dark'],
  ])
  const takeNext = async () => {
    for (let next = waiting.shift(); next; next = waiting.shift()) {
      const [picture, scheme] = next
      const page = await openPage(browser, server.address, picture, scheme)
      // So that whoever writes the picture into the manual can set the numbers beside it.
      if (picture.parts && scheme === 'light')
        for (const { part, from, to } of await placesOf(page, picture))
          console.log(`${picture.name}: ${part} ${from.toFixed(1)}–${to.toFixed(1)} %`)
      const file = await takePicture(page, picture)
      write(`${picture.name}_${scheme}.webp`, file)
      await page.close()
    }
  }
  await Promise.all(Array.from({ length: AT_ONCE }, takeNext))
} finally {
  await browser.close()
  server.close()
}
