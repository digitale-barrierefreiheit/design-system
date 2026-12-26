/**
 * Draws the pictures of the design system into pictures/drawings, each as SVG and as PNG (D-102).
 *
 * Run it again after a change of a drawing, of a color or of the list pictures/pictures.json, for all of them or for
 * some:
 *
 *   node scripts/pictures/draw.mjs
 *   node scripts/pictures/draw.mjs round-table vote
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { REPOSITORY } from '../slides/kit.mjs'
import { drawings } from './drawings.mjs'
import { CC_BY, writeDrawings } from './files.mjs'

const list = JSON.parse(readFileSync(REPOSITORY + 'pictures/pictures.json', 'utf8'))
const names = process.argv.slice(2)
const unknown = names.filter((name) => !drawings[name])
if (unknown.length) {
  console.error(`No drawing has the name ${unknown.join(', ')}.`)
  process.exit(1)
}

const entries = list.drawings.filter(({ name }) => !names.length || names.includes(name))
const wrong = await writeDrawings(entries, drawings, {
  folder: REPOSITORY + 'pictures/drawings/',
  licence: CC_BY,
})

console.log(`${entries.length} drawings in pictures/drawings/`)
if (wrong.length) {
  console.error(wrong.join('\n'))
  process.exit(1)
}
