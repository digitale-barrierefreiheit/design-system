/**
 * The drawing kit for the pictures in pictures/drawings: colors from the tokens, shapes and shadows.
 *
 * Our drawings show things on a table and people at work, seen from above, in flat colors of the palette. Light falls
 * from the upper left, so everything throws a crisp shadow to the lower right. Exactly one thing is yellow, the one
 * that the words beside the picture are about, as the focus on a screen shows one thing at a time (D-102).
 *
 * things.mjs holds phones, sheets of paper, cups and so on, hands.mjs hands that do something, people.mjs people from
 * above, words.mjs words as outlines. The pictures themselves stand in scenes/, and draw.mjs writes their files.
 *
 * A picture is 1600 × 900 units. Every function returns a piece of SVG as text.
 *
 * @module
 */
import { color } from '../slides/kit.mjs'

/** The colors of the drawings: blue and gray with the steps of the palette, and the one yellow. */
export const c = {
  blue950: color('blue.950'),
  blue900: color('blue.900'),
  blue800: color('blue.800'),
  blue700: color('blue.700'),
  /** The blue of the logo. */
  blue600: color('blue.600'),
  blue500: color('blue.500'),
  blue400: color('blue.400'),
  blue300: color('blue.300'),
  blue200: color('blue.200'),
  blue100: color('blue.100'),
  blue75: color('blue.75'),
  white: color('neutral.0'),
  gray100: color('neutral.100'),
  gray200: color('neutral.200'),
  gray300: color('neutral.300'),
  gray400: color('neutral.400'),
  gray600: color('neutral.600'),
  gray700: color('neutral.700'),
  ink: color('brand.anthracite'),
  black: color('neutral.950'),
  yellow: color('brand.yellow'),
}

/** Shortens a number to two decimals: nobody sees more, and the files stay small. */
export const short = (v) => +v.toFixed(2)

// Shapes ----------------------------------------------------------------------------------------------------------

/** A rectangle from its upper left corner; `r` rounds its corners. */
export const rect = (x, y, w, h, r, fill, more = '') =>
  `<rect x="${short(x)}" y="${short(y)}" width="${short(w)}" height="${short(h)}" rx="${r}" fill="${fill}" ${more}/>`

export const circle = (x, y, r, fill, more = '') =>
  `<circle cx="${short(x)}" cy="${short(y)}" r="${short(r)}" fill="${fill}" ${more}/>`

export const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`

/** A line with round ends, also for arms, fingers and cables. */
export const line = (d, stroke, width, more = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`

/** A line of text as in the logo: round where it begins, straight where it ends. */
export const stripe = (x, y, w, h, fill) =>
  path(
    `M${short(x + h / 2)} ${short(y)}H${short(x + w)}V${short(y + h)}H${short(x + h / 2)}A${h / 2} ${h / 2} 0 0 1 ${short(x + h / 2)} ${short(y)}Z`,
    fill,
  )

/**
 * Several lines of text, one below the other. They stand for words that nobody has to read: invented words or
 * handwriting would look like something that people cannot make out.
 *
 * @param widths - The width of each line.
 * @param h - How strong a line is.
 * @param gap - The room between two lines.
 * @param fill - One color, or several that take turns.
 */
export const lines = (x, y, widths, h, gap, fill) =>
  widths
    .map((w, i) =>
      stripe(x, y + i * (h + gap), w, h, Array.isArray(fill) ? fill[i % fill.length] : fill),
    )
    .join('')

/** A piece of a ring between two radii and two angles in degrees; 0 is on top, and they grow clockwise. */
export const arc = (cx, cy, r1, r2, a1, a2, fill, more = '') => {
  const p = (r, a) => point(cx, cy, r, a).map(short).join(' ')
  const big = a2 - a1 > 180 ? 1 : 0
  return path(
    `M${p(r2, a1)}A${r2} ${r2} 0 ${big} 1 ${p(r2, a2)}L${p(r1, a2)}A${r1} ${r1} 0 ${big} 0 ${p(r1, a1)}Z`,
    fill,
    more,
  )
}

/** Moves a piece to a place and turns it by so many degrees, clockwise. */
export const turn = (x, y, a, inner) =>
  `<g transform="translate(${short(x)} ${short(y)}) rotate(${a})">${inner}</g>`

/** Moves a piece to a place and makes it `s` times as large; `s` may name both directions, as SVG does. */
export const move = (x, y, inner, s = 1) =>
  `<g transform="translate(${short(x)} ${short(y)})${s === 1 ? '' : ` scale(${s})`}">${inner}</g>`

/** The point on a circle at an angle, as `arc` counts it. */
export const point = (cx, cy, r, a) => [
  cx + r * Math.sin((a * Math.PI) / 180),
  cy - r * Math.cos((a * Math.PI) / 180),
]

// Things and their shadows ----------------------------------------------------------------------------------------

/**
 * The shadow of a thing on the table: its outline in one color, always to the lower right, however the thing is turned.
 *
 * @param outline - Draws the outline in the color that it gets.
 * @param shade - The color of the shadow: a step darker than what it falls on.
 * @param far - How far it falls: the higher something stands, the farther.
 */
export const cast = (x, y, a, outline, shade, far) =>
  `<g fill="${shade}">${turn(x + far, y + far, a, outline(shade))}</g>`

/**
 * The color of a shadow on something that has a color itself. One color for all shadows of a picture would glow on
 * everything that is darker than it, and draw.mjs says where one does.
 */
const DARKER = new Map([
  [c.white, c.blue300],
  [c.blue75, c.blue300],
  [c.blue100, c.blue300],
  [c.blue200, c.blue400],
  [c.blue300, c.blue500],
  [c.blue400, c.blue600],
  [c.blue500, c.blue700],
  [c.blue600, c.blue800],
  [c.blue700, c.blue900],
  [c.blue800, c.blue950],
  [c.blue900, c.blue950],
])

/** The color of a shadow on a color. */
export const darker = (color) => {
  if (!DARKER.has(color)) throw new Error('No color is named for a shadow on ' + color)
  return DARKER.get(color)
}

/** What `only` asks for at the moment: `shadows`, `things`, or everything. */
let part = ''

/**
 * Draws only the shadows or only the things. Where something runs below several things, such as a cable, all shadows
 * come first, then the cable, then the things: a shadow would cut it off otherwise.
 */
export const only = (which, draw) => {
  if (part && part !== which) return ''
  const before = part
  part = which
  try {
    return draw()
  } finally {
    part = before
  }
}

/** How many shadows the drawing has so far, and which of them `withoutEachShadow` leaves out. */
let shadows = 0
let missing = -1

/** Marks a piece as a shadow, so that `only` and `withoutEachShadow` can leave it out. */
export const shadow = (piece) => (part === 'things' || shadows++ === missing ? '' : piece)

/** The same drawing once for each of its shadows, without this one: it shows what the shadow falls on. */
export const withoutEachShadow = (draw) => {
  const without = (which) => {
    shadows = 0
    missing = which
    try {
      return draw()
    } finally {
      missing = -1
    }
  }
  without(-1)
  return Array.from({ length: shadows }, (_, which) => without(which))
}

/** Marks a piece as a thing, so that `only` can leave it out. */
export const thing = (piece) => (part === 'shadows' ? '' : piece)

/**
 * Puts a thing on the table, with its shadow below it.
 *
 * @param x, y - Its place.
 * @param a - By how many degrees it is turned.
 * @param outline - Draws its outline in the color that it gets.
 * @param inner - The thing itself.
 * @param shade - The color of the shadow.
 * @param far - How far the shadow falls.
 */
export const put = (x, y, a, outline, inner, shade, far = 16) =>
  shadow(cast(x, y, a, outline, shade, far)) + thing(turn(x, y, a, inner))

/**
 * The one yellow thing, with a dark line around it, as our focus has one: yellow alone has only 1.2 : 1 on white and
 * would be missing for some people.
 *
 * @param shape - Draws the shape in the color that it gets.
 * @param w - How strong the line is.
 */
export const lined = (shape, w = 12, edge = c.blue900, color = c.yellow) =>
  `<g stroke="${edge}" stroke-width="${2 * w}" stroke-linejoin="round">${shape(edge)}</g>${shape(color)}`

/**
 * Keeps a piece inside a shape.
 *
 * @param id - A name that no other piece of the picture has; draw.mjs puts the name of the picture before it.
 * @param shape - The shape, in any color.
 */
export const inside = (id, shape, piece) =>
  `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${piece}</g>`

/** A whole picture: its ground, one color, and what lies on it. */
export const picture = (ground, inner, w = 1600, h = 900) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect x="-10" y="-10" width="${w + 20}" height="${h + 20}" fill="${ground}"/>${inner}</svg>`
