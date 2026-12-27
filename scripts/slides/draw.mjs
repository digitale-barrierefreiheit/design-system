/**
 * Draws the pictures of slides for the page docs/digital/praesentationen.md into docs/public/slides/, twice as wide as
 * the page shows them, and names every word that stands outside the margins, on a motif, or where captions may lie.
 * The page docs/komponenten/carousel.md shows the whole talk, all 13 slides in their order, three of them as they look
 * once somebody has given it.
 *
 * Run it again after a change of a color, a motif, a measure or a word in layouts.mjs:
 *
 *   node scripts/slides/draw.mjs
 *
 * `optipng` makes the files about a fifth smaller. Where it is not installed, they stay as the browser writes them.
 *
 * @module
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { grid } from './grid.mjs'
import { draw, REPOSITORY } from './kit.mjs'
import { finishedTalk, layouts, STYLES } from './layouts.mjs'
import { lineLayouts } from './lines.mjs'

const FOLDER = REPOSITORY + 'docs/public/slides/'
/** The slides that the pages show. The other ones are drawn too, so that the check sees them. */
const SHOWN = [
  'title',
  'title-long',
  'section',
  'section-1-of-3',
  'section-3-of-3',
  'text',
  'picture',
  'chart',
  'chart-values',
  'key-figure',
  'quotation',
  'quotation-long',
  'comparison',
  'sign-language',
  'closing',
  'lines-title',
  'lines-title-long',
  'lines-section',
  'lines-section-3-of-6',
  'lines-quotation',
  'lines-quotation-long',
  'talk-title',
  'talk-rules',
  'talk-closing',
  'grid',
]
const pictures = Object.fromEntries(SHOWN.map((id) => [id, `${FOLDER}${id}.png`]))
for (const id of ['chart', 'lines-title', 'lines-section'])
  pictures[id + '-dark'] = `${FOLDER}dark-${id}.png`

mkdirSync(FOLDER, { recursive: true })
const browser = await chromium.launch()
const slides = ['light', 'dark'].flatMap((mode) => [...layouts(mode), ...lineLayouts(mode)])
const wrong = await draw(browser, [...slides, ...finishedTalk(), grid], STYLES, pictures)
await browser.close()

try {
  execFileSync('optipng', ['-quiet', '-o2', ...Object.values(pictures)])
} catch (error) {
  if (error.code !== 'ENOENT') throw error
  console.log('optipng is not installed, so the pictures are larger than they could be')
}
console.log(`${Object.keys(pictures).length} pictures in docs/public/slides/`)
if (wrong.length) {
  console.error(wrong.join('\n'))
  process.exit(1)
}
