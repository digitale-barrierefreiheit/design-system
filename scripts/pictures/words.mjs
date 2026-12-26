/**
 * Words in a drawing, as outlines of Inter: so a picture shows the same letters everywhere, also in a program and on a
 * computer that does not have the typeface.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import * as fontkit from 'fontkit'
import { REPOSITORY } from '../slides/kit.mjs'
import { path, short } from './kit.mjs'

const inter = fontkit.openSync(REPOSITORY + 'packages/css/fonts/inter/InterVariable.woff2')

/** Big letters stand a little closer, as in the headings of our pages, and never closer than that. */
const { primitive } = JSON.parse(
  readFileSync(REPOSITORY + 'packages/tokens/json/tokens.json', 'utf8'),
)
const CLOSER = parseFloat(primitive['text.tracking.display'])
/** From this size on letters are big: what a picture shows this large is a heading. */
const BIG = 60

/** Cuts of the variable font that are in use, by their weight and optical size. */
const cuts = new Map()

/** Finds the cut for a weight and a size, as browsers choose it: Inter has optical sizes from 14 to 32. */
const cut = (weight, size) => {
  const optical = Math.min(32, Math.max(14, size))
  const key = `${weight}/${optical}`
  if (!cuts.has(key)) cuts.set(key, inter.getVariation({ wght: weight, opsz: optical }))
  return cuts.get(key)
}

/** What the commands of an outline are called in SVG. */
const COMMANDS = {
  moveTo: 'M',
  lineTo: 'L',
  quadraticCurveTo: 'Q',
  bezierCurveTo: 'C',
  closePath: 'Z',
}

/**
 * A word, or a few, on one line. They take the letter forms of our screens: an „l“ with a foot and an „I“ with bars
 * (cv08 and cv05, D-015).
 *
 * @param x, y - Where it begins, on its baseline, or where its middle lies.
 * @param size - The size of the type.
 * @param fill - Its color.
 * @param options - `weight`; `anchor`, `start` or `middle`; `space`, more room between the words, in units of the
 *   picture.
 */
export const word = (
  x,
  y,
  size,
  text,
  fill,
  { weight = 400, anchor = 'start', space = 0 } = {},
) => {
  const font = cut(weight, size)
  const scale = size / font.unitsPerEm
  const { glyphs, positions } = font.layout(String(text), { cv05: true, cv08: true })
  const track = size < BIG ? 0 : CLOSER * size
  let width = -track
  const letters = glyphs.map((glyph, i) => {
    width += track
    const place = { left: width + positions[i].xOffset * scale, up: positions[i].yOffset * scale }
    width += positions[i].xAdvance * scale + (glyph.codePoints.includes(32) ? space : 0)
    return { glyph, ...place }
  })
  const start = anchor === 'middle' ? x - width / 2 : x
  const outline = letters.map(({ glyph, left, up }) =>
    glyph.path.commands
      .map(
        ({ command, args }) =>
          COMMANDS[command] +
          args
            .map((value, i) => short(i % 2 ? y - up - value * scale : start + left + value * scale))
            .join(' '),
      )
      .join(''),
  )
  return path(outline.join(''), fill)
}
