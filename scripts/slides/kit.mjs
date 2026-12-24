/**
 * The drawing kit for slides: colors from the tokens, motifs from the original paths of the logo, places and sizes
 * in points as in PowerPoint. A slide is 960 × 540 pt, and the drawings have two pixels for a point.
 *
 * The slides themselves stand in layouts.mjs, the picture of their grid in grid.mjs, and draw.mjs draws them all.
 *
 * @module
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** The folder of the repository. */
export const REPOSITORY = fileURLToPath(new URL('../../', import.meta.url))
/** Where the drawings lie before the pictures are taken; git ignores this folder. */
const DRAWINGS = REPOSITORY + '.review/slides/'

// Colors ----------------------------------------------------------------------------------------------------------

const tokens = JSON.parse(readFileSync(REPOSITORY + 'packages/tokens/json/tokens.json', 'utf8'))

/**
 * Looks a value up and stops where there is none.
 *
 * @param table - Names with their values.
 * @param name - The name of a token.
 */
const found = (table, name) => {
  if (!table[name]) throw new Error('There is no token ' + name)
  return table[name]
}
/** A color of the palette, such as `blue.500`. */
export const color = (name) => found(tokens.primitive, 'color.' + name)
/** The color of a role in a set of roles, such as `text` in `dark`. */
export const role = (set, name) => found(tokens.roles[set], 'color.role.' + name)

/**
 * The colors of a slide on the background of the page. Light in a room takes contrast away, so some differ from those
 * of our websites (D-091, item 9): in the dark set sources take the gray for people who have asked their device for
 * more contrast and links blue 200; bars are blue 500, which stands apart from the bar that the title speaks of.
 *
 * @param mode - `light` or `dark`.
 * @param muted - The set of roles from which quieter words take their color.
 */
const page = (mode, muted = mode) => ({
  bg: role(mode, 'background'),
  text: role(mode, 'text'),
  head: role(mode, 'heading'),
  muted: role(muted, 'text-muted'),
  mark: role(mode, 'ornament'),
  bar: color('blue.500'),
  line: role(mode, 'border-control'),
  link: mode === 'dark' ? color('blue.200') : role(mode, 'link'),
})

/**
 * The colors of a slide on navy: title, new part, quotation and closing slide.
 *
 * @param mode - `light` or `dark`.
 */
const stage = (mode) => ({
  bg: role(mode, 'surface-emphasis'),
  text: role(mode, 'emphasis-text'),
  head: role(mode, 'emphasis-text'),
  muted: color('blue.100'),
  mark: role(mode, 'emphasis-ornament'),
  /** Segments of the ring that say nothing, or a part of the talk that is still to come. */
  quiet: color(mode === 'dark' ? 'blue.700' : 'brand.blue'),
  /** Segments of a part that is over. */
  done: color('blue.300'),
  /** The foot of the speech bubble and the segments beside it. */
  voice: color('blue.400'),
  /** The dots of the logo. */
  dots: color('brand.gray-light'),
})

/** Both sets of colors, each with its two grounds. */
export const sets = {
  light: { page: page('light'), stage: stage('light') },
  dark: { page: page('dark', 'dark-more-contrast'), stage: stage('dark') },
}
/** The four steps from blue to yellow under a key figure. */
export const steps = [
  color('brand.blue'),
  color('blue.500'),
  color('blue.300'),
  color('brand.yellow'),
]

const linear = (value) =>
  value <= 10.31475 ? value / 3294.6 : ((value / 255 + 0.055) / 1.055) ** 2.4
const luminance = (hex) =>
  [1, 3, 5].reduce(
    (sum, at, i) => sum + [0.2126, 0.7152, 0.0722][i] * linear(parseInt(hex.slice(at, at + 2), 16)),
    0,
  )
/** The contrast of two colors, as the manual writes it. */
export const contrast = (first, second) => {
  const [dark, light] = [luminance(first), luminance(second)].sort((a, b) => a - b)
  return `${((light + 0.05) / (dark + 0.05)).toFixed(1).replace('.', ',')}${THIN}:${THIN}1`
}

// Places ----------------------------------------------------------------------------------------------------------

export const WIDTH = 960
export const HEIGHT = 540
export const MARGIN = 48
export const GUTTER = 16
/** The width of one of twelve columns. */
export const COLUMN = (WIDTH - 2 * MARGIN - 11 * GUTTER) / 12
/** The left edge of a column, counted from 1. */
export const column = (n) => MARGIN + (n - 1) * (COLUMN + GUTTER)
/** The width of so many columns with the room between them. */
export const span = (n) => n * COLUMN + (n - 1) * GUTTER
export const RIGHT = WIDTH - MARGIN
/** The letter spacing of large bold words, in em. */
export const TRACK = -0.022
/** Below this line captions may lie on a slide: its lower eighth. */
export const CAPTIONS = HEIGHT * 0.875

// Pieces ----------------------------------------------------------------------------------------------------------

/** A no-break space, and a narrow one between a number and its unit. */
export const SPACE = '\u00a0'
export const THIN = '\u202f'
export const percent = (value) => value.toFixed(1).replace('.', ',') + THIN + '%'

const px = (points) => +(points * 2).toFixed(3)
const css = (properties) =>
  Object.entries(properties)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name}:${value}`)
    .join(';')

/**
 * Words on a slide.
 *
 * @param text - The words, as HTML.
 * @param options - Place (`x`, `y`) and width (`w`) of the box and `size` of the type in points; `line`, the line
 *   height, and `track`, the letter spacing, in em; `color`, one of the slide or a hex value; `hang`, by how many
 *   points the first line stands out to the left, as a quotation mark does.
 */
export function words(
  text,
  {
    x,
    y,
    w,
    size,
    line = 1.3,
    bold = false,
    color: ink = 'text',
    track,
    hang = 0,
    tag = 'p',
    align,
    extra = '',
  },
) {
  const spacing = track ?? (bold && size >= 30 ? TRACK : 0)
  return `<${tag} class="words" style="${css({
    left: px(x - hang) + 'px',
    top: px(y) + 'px',
    width: w ? px(w + hang) + 'px' : undefined,
    'font-size': px(size) + 'px',
    'line-height': line,
    'font-weight': bold ? 700 : 400,
    'letter-spacing': spacing ? spacing + 'em' : undefined,
    color: ink.startsWith('#') ? ink : `var(--${ink})`,
    'padding-left': hang ? px(hang) + 'px' : undefined,
    'text-indent': hang ? px(-hang) + 'px' : undefined,
    'text-align': align,
  })};${extra}">${text}</${tag}>`
}

/** A plain area. */
export const area = (fill, { x, y, w, h, radius, name = 'area' }) =>
  `<i class="${name}" style="${css({
    left: px(x) + 'px',
    top: px(y) + 'px',
    width: px(w) + 'px',
    height: px(h) + 'px',
    background: fill,
    'border-radius': radius,
  })}"></i>`

/** A stripe of the logo that runs in from the left edge of the slide: straight at that edge, round where it ends. */
export const stripe = (fill, { y, w, h, x = 0 }) =>
  area(fill, { x, y, w, h, radius: `0 ${px(h)}px ${px(h)}px 0`, name: 'area stripe' })

const pathsOf = (file) =>
  [...readFileSync(REPOSITORY + 'brand/motifs/' + file, 'utf8').matchAll(/<path d="([^"]+)"/g)].map(
    ([, path]) => path,
  )
/** The nine segments of the outer ring, counter-clockwise from its upper end; the last one is yellow in the logo. */
const SEGMENTS = pathsOf('ring-outer.svg')
const FOOT = pathsOf('speech-bubble.svg').at(-1)
if (SEGMENTS.length !== 9) throw new Error(`The ring has ${SEGMENTS.length} segments`)

/**
 * The outer ring of the logo, with the foot where somebody speaks.
 *
 * @param options - `d`, the diameter; `cx` and `cy`, the middle; `fills`, a color for each segment; `foot`, the color
 *   of the foot.
 */
export function ring({ d, cx, cy, fills, foot }) {
  const place = css({
    left: px(cx - d / 2) + 'px',
    top: px(cy - d / 2) + 'px',
    width: px(d) + 'px',
    height: px(d) + 'px',
  })
  const outer = SEGMENTS.map((path, i) => `<path d="${path}" fill="${fills[i]}"/>`).join('')
  return `<svg class="motif" aria-hidden="true" style="${place}" viewBox="0 0 439.3701 439.3701">${outer}${foot ? `<path d="${FOOT}" fill="${foot}"/>` : ''}</svg>`
}

const LIST = readFileSync(REPOSITORY + 'brand/motifs/dots-and-stripes.svg', 'utf8')
const [, , LIST_WIDTH, LIST_HEIGHT] = /viewBox="([^"]+)"/.exec(LIST)[1].split(' ').map(Number)

/**
 * The dots and stripes of the logo, like the lines of a list.
 *
 * @param options - `x` and `y`, the upper left corner; `w`, the width; `dots`, the color of the dots; `fills`, the
 *   colors of the three stripes from the upper one, which is the longest, to the lower one.
 */
export function dotsAndStripes({ x, y, w, dots, fills }) {
  const place = css({
    left: px(x) + 'px',
    top: px(y) + 'px',
    width: px(w) + 'px',
    height: px((w * LIST_HEIGHT) / LIST_WIDTH) + 'px',
  })
  // The file of the motif begins with the lower stripe.
  const colors = [...fills].reverse()
  const shapes = LIST.match(/<(?:circle|path) [^>]*\/>/g).map((shape) =>
    shape.replace('/>', ` fill="${shape.startsWith('<circle') ? dots : colors.shift()}"/>`),
  )
  if (shapes.length !== 7) throw new Error(`The list of the logo has ${shapes.length} shapes`)
  return `<svg class="motif" aria-hidden="true" style="${place}" viewBox="${/viewBox="([^"]+)"/.exec(LIST)[1]}">${shapes.join('')}</svg>`
}

export const logo = (file, { x, y, w }) =>
  `<img class="logo" alt="" src="file://${REPOSITORY}brand/logo/${file}.svg" style="${css({ left: px(x) + 'px', top: px(y) + 'px', width: px(w) + 'px' })}">`

/** A whole slide: its colors as custom properties, and what stands on it. */
export const slide = (id, colors, html) =>
  `<section class="slide" id="${id}" style="${css(Object.fromEntries(Object.entries(colors).map(([name, value]) => ['--' + name, value])))}">${html}</section>`

const STYLES = `
@font-face { font-family: Inter; font-weight: 100 900; src: url('file://${REPOSITORY}packages/css/fonts/inter/InterVariable.woff2') format('woff2'); }
* { box-sizing: border-box; margin: 0; padding: 0; }
/* The text cut of Inter at every size, without our l and I: what PowerPoint shows with the usual files of the typeface. */
body { background: #888; font-family: Inter, sans-serif; font-synthesis: none; font-optical-sizing: none; -webkit-font-smoothing: antialiased; }
.slide { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: var(--bg); color: var(--text); }
.words, .area, .motif, .logo, .abs { position: absolute; }
.words { text-wrap: wrap; font-variant-numeric: lining-nums; }
.motif { overflow: visible; }
.area { display: block; }
b { font-weight: 700; }`

// Drawing ---------------------------------------------------------------------------------------------------------

/**
 * Runs in the page: names every word that stands outside the margins, on a motif or a stripe, or where captions may lie.
 * The number and the name at the foot of a slide (`.footer`) may stand there; `.free` is left out.
 *
 * @param captions - The line below which captions may lie, in points.
 */
function misplaced(captions) {
  const list = []
  for (const frame of document.querySelectorAll('.slide')) {
    const edge = frame.getBoundingClientRect()
    const shapes = [...frame.querySelectorAll('.motif path, .motif circle')]
    const stripes = [...frame.querySelectorAll('.stripe')].map((one) => one.getBoundingClientRect())
    const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.data.trim() || node.parentElement.closest('svg, .free')) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      for (const box of range.getClientRects()) {
        const [left, top, right, bottom] = [
          box.left - edge.left,
          box.top - edge.top,
          box.right - edge.left,
          box.bottom - edge.top,
        ].map(Math.round)
        const say = (what) =>
          list.push(
            `${frame.id}: ${what}: „${node.data.trim().slice(0, 44)}“ ${left} ${top} ${right} ${bottom}`,
          )
        if (left < 88 || right > 1826 || top < 40 || bottom > 1040) say('outside the margins')
        if (bottom > captions * 2 + 8 && !node.parentElement.closest('.footer'))
          say('where captions may lie')
        for (const one of stripes)
          if (
            box.left < one.right &&
            box.right > one.left &&
            box.top < one.bottom &&
            box.bottom > one.top
          )
            say('on a stripe')
        for (const shape of shapes) {
          const matrix = shape.getScreenCTM().inverse()
          let hit = false
          for (let x = box.left; x <= box.right && !hit; x += 6)
            for (
              let y = box.top + box.height * 0.2;
              y <= box.bottom - box.height * 0.2 && !hit;
              y += 6
            )
              hit = shape.isPointInFill(new DOMPoint(x, y).matrixTransform(matrix))
          if (hit) say('on a motif')
        }
      }
    }
  }
  return [...new Set(list)]
}

/**
 * Draws slides, checks the place of every word, and takes a picture of those that the manual shows.
 *
 * @param browser - An open browser.
 * @param slides - The slides, as `slide()` writes them.
 * @param styles - Styles that only these slides need.
 * @param pictures - The files to write, each under the id of its slide.
 * @returns What is wrong; the pictures are taken all the same.
 */
export async function draw(browser, slides, styles, pictures) {
  mkdirSync(DRAWINGS, { recursive: true })
  const file = DRAWINGS + 'slides.html'
  writeFileSync(
    file,
    `<!doctype html><html lang="de"><meta charset="utf-8"><title>Folien</title><style>${STYLES}${styles}</style><body>${slides.join('\n')}`,
  )
  const view = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 0.75,
  })
  await view.goto('file://' + file)
  await view.evaluate(() =>
    Promise.all([document.fonts.load('400 20px Inter'), document.fonts.load('700 20px Inter')]),
  )
  const wrong = await view.evaluate(misplaced, CAPTIONS)
  for (const [id, path] of Object.entries(pictures))
    await view.locator('#' + id).screenshot({ path })
  await view.close()
  return wrong
}
