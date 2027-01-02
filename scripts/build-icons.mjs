/**
 * Builds the symbols of the design system (docs/marke/symbole.md) from the manifest
 * icons/icons.json:
 *
 * - packages/css/icons.css: one Tailwind CSS utility `icon-<name>` per symbol that sets the symbol
 *   as a mask (an SVG data URI), plus `@source inline()`, so that every symbol class exists for
 *   markup; the base class `.icon` and the utility `icon-mask` paint it in the text color. Each
 *   utility also holds its SVG in the custom property `--dbf-icon-<name>`, so that one box can draw
 *   two symbols as two layers of its mask, as a link into a protected area on another website
 *   does (D-070). The utilities hold plain declarations only, no nested selectors: components
 *   apply them to ::before and ::after, where a nested selector would compile to an empty `:is()`.
 *   Where a symbol has a drawing for a language, such as another letter, a rule for the elements that
 *   name their language sets this property, and everything inside them inherits it
 * - packages/css/icons.css, too: one utility `<name>-shape` per mark that only controls draw, such as
 *   the check mark. It clips a box to the outline of the mark, so that the border of the box draws it:
 *   a border prints, contrast themes draw it in their colors, and no security policy for images can
 *   take the mark away, which alone says that a checkbox is checked
 * - packages/icons/svg/<name>.svg, or <name>-<language>.svg for one language, and
 *   packages/icons/icons.json: clean SVGs and their metadata for the component library and the apps
 * - LICENSES/tabler-icons.txt in both packages: the MIT notice of the library glyphs
 *
 * Library glyphs come from @tabler/icons (outline style, MIT; D-048), our own symbols
 * from icons/own/. Every symbol must follow the shared construction: 24-unit grid, stroke width 2,
 * round caps and joins, no fill, `currentColor`, no path in the margin of 2 units. The build stops
 * at the first symbol that does not. An exception names the decision that allows it: a symbol with
 * `"drawing": "solid"` is a filled shape, one with `"drawing": "strong"` has lines of 3.5 units, and a
 * mark has a line of 3 units.
 *
 * Usage: node scripts/build-icons.mjs [--check]
 * With --check nothing is written; the build fails if a generated file is out of date.
 *
 * @module
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Root of the repository. */
const root = join(dirname(fileURLToPath(import.meta.url)), '..')

/** Folder of the installed @tabler/icons package. */
const tablerRoot = dirname(createRequire(import.meta.url).resolve('@tabler/icons/package.json'))

/** Folder of the generated SVGs for the component library and the apps. */
const svgDir = join(root, 'packages', 'icons', 'svg')

/**
 * A symbol of the manifest.
 *
 * @typedef {{ name: string, source: string, languages?: Record<string, string>, de: string, mirror?: boolean, drawing?: 'solid' | 'strong', status?: 'proposed', decision?: string }} Icon
 */

/**
 * A mark of the manifest, which only controls draw.
 *
 * @typedef {{ name: string, source: string, de: string, decision: string }} Mark
 */

/** What the `<svg>` element of a line drawing holds besides the width of its line. */
const LINE_ATTRIBUTES = ['fill="none"', 'stroke="currentColor"', 'stroke-linecap="round"', 'stroke-linejoin="round"']

/** What the `<svg>` element holds, by the kind of drawing. */
const DRAWINGS = {
  line: [...LINE_ATTRIBUTES, 'stroke-width="2"'],
  strong: [...LINE_ATTRIBUTES, 'stroke-width="3.5"'],
  mark: [...LINE_ATTRIBUTES, 'stroke-width="3"'],
  solid: ['fill="currentColor"'],
}

/**
 * Reads the source SVG of a symbol.
 *
 * @param {string} source - `tabler:<glyph>` or `own:<file name without .svg>`.
 * @returns {string} The SVG as written by its author.
 */
function loadSource(source) {
  const [set, glyph] = source.split(':')
  if (set === 'tabler') return readFileSync(join(tablerRoot, 'icons', 'outline', `${glyph}.svg`), 'utf8')
  if (set === 'own') return readFileSync(join(root, 'icons', 'own', `${glyph}.svg`), 'utf8')
  throw new Error(`Unknown source "${source}": use tabler:<glyph> or own:<file>.`)
}

/**
 * Normalizes an SVG and checks that it follows the shared construction.
 *
 * @param {string} svg - Source SVG.
 * @param {string} name - Name of the symbol, for error messages.
 * @param {keyof typeof DRAWINGS} [drawing] - Kind of drawing.
 * @returns {string} One-line SVG without size, class and accessibility attributes.
 */
function normalize(svg, name, drawing = 'line') {
  const clean = svg
    .replace(/<\?xml[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    // Tabler's invisible bounding box.
    .replace(/<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*\/>/g, '')
    .replace(/\s(width|height|class|aria-hidden|focusable|role)="[^"]*"/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s+/g, ' ')
    .replace(/\s+\/>/g, '/>')
    .replace(/\s+>/g, '>')
    .trim()
  const svgElement = clean.match(/^<svg [^>]*>/)?.[0] ?? ''
  for (const attribute of ['viewBox="0 0 24 24"', ...DRAWINGS[drawing]]) {
    if (!svgElement.includes(attribute)) throw new Error(`${name}: the <svg> element lacks ${attribute}.`)
  }
  if (drawing === 'solid' && /\sstroke/.test(clean)) throw new Error(`${name}: a solid symbol has no line.`)
  if (/#[0-9a-f]{3,8}\b|rgb\(|<style|<script|href=|<image|<text/i.test(clean)) {
    throw new Error(`${name}: hard-coded colors, styles, scripts, links, images and text are not allowed.`)
  }
  return clean
}

/**
 * Samples an elliptical arc of a path (endpoint parameters, SVG 1.1 appendix F.6.5).
 *
 * @param {number[]} from - Start point.
 * @param {number[]} arc - rx, ry, x-axis rotation, large-arc flag, sweep flag, end x, end y.
 * @returns {number[][]} Points along the arc, end point included.
 */
function sampleArc([x1, y1], [radiusX, radiusY, rotation, largeArc, sweep, x2, y2]) {
  let rx = Math.abs(radiusX)
  let ry = Math.abs(radiusY)
  if (rx === 0 || ry === 0) return [[x2, y2]]
  const phi = (rotation * Math.PI) / 180
  const [cos, sin] = [Math.cos(phi), Math.sin(phi)]
  const dx = (x1 - x2) / 2
  const dy = (y1 - y2) / 2
  const x1p = cos * dx + sin * dy
  const y1p = -sin * dx + cos * dy
  const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry)
  if (lambda > 1) [rx, ry] = [rx * Math.sqrt(lambda), ry * Math.sqrt(lambda)]
  const numerator = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p
  const denominator = rx * rx * y1p * y1p + ry * ry * x1p * x1p
  const factor = (largeArc === sweep ? -1 : 1) * Math.sqrt(Math.max(0, numerator / denominator))
  const cxp = (factor * rx * y1p) / ry
  const cyp = (-factor * ry * x1p) / rx
  const cx = cos * cxp - sin * cyp + (x1 + x2) / 2
  const cy = sin * cxp + cos * cyp + (y1 + y2) / 2
  const angle = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)
  const [ux, uy] = [(x1p - cxp) / rx, (y1p - cyp) / ry]
  const start = angle(1, 0, ux, uy)
  let delta = angle(ux, uy, (-x1p - cxp) / rx, (-y1p - cyp) / ry)
  if (!sweep && delta > 0) delta -= 2 * Math.PI
  if (sweep && delta < 0) delta += 2 * Math.PI
  const points = []
  for (let step = 1; step <= 256; step++) {
    const t = start + (delta * step) / 256
    const [ex, ey] = [rx * Math.cos(t), ry * Math.sin(t)]
    points.push([cx + cos * ex - sin * ey, cy + sin * ex + cos * ey])
  }
  return points
}

/**
 * Samples the outline of a path's `d` attribute: every command of SVG 1.1, curves and arcs as
 * points along them.
 *
 * @param {string} d - Path data.
 * @returns {number[][]} Points on the path.
 */
function samplePath(d) {
  const counts = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }
  const points = []
  let index = 0
  const skip = () => {
    while (index < d.length && /[\s,]/.test(d[index])) index++
  }
  const readNumber = () => {
    skip()
    const match = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/i.exec(d.slice(index))
    if (!match) throw new Error(`Cannot read the path "${d}".`)
    index += match[0].length
    return Number(match[0])
  }
  // Arc flags may be written without separators ("a1 1 0 012 2").
  const readFlag = () => {
    skip()
    const flag = d[index++]
    if (flag !== '0' && flag !== '1') throw new Error(`Cannot read the arc flags of the path "${d}".`)
    return Number(flag)
  }
  let [x, y, startX, startY] = [0, 0, 0, 0]
  let command = ''
  let control = null
  while ((skip(), index < d.length)) {
    if (/[a-z]/i.test(d[index])) command = d[index++]
    else if (command === 'M') command = 'L'
    else if (command === 'm') command = 'l'
    else if (!command || /z/i.test(command)) throw new Error(`Cannot read the path "${d}".`)
    const upper = command.toUpperCase()
    const relative = command !== upper
    const values = []
    for (let i = 0; i < counts[upper]; i++) values.push(upper === 'A' && (i === 3 || i === 4) ? readFlag() : readNumber())
    const offset = (i) => (relative ? (i % 2 === 0 ? x : y) : 0)
    let previousControl = control
    control = null
    if (upper === 'Z') {
      ;[x, y] = [startX, startY]
      points.push([x, y])
      continue
    }
    if (upper === 'H') x = values[0] + (relative ? x : 0)
    else if (upper === 'V') y = values[0] + (relative ? y : 0)
    else if (upper === 'A') {
      const end = [values[5] + (relative ? x : 0), values[6] + (relative ? y : 0)]
      points.push(...sampleArc([x, y], [...values.slice(0, 5), ...end]))
      ;[x, y] = end
    } else {
      const absolute = values.map((value, i) => value + offset(i))
      const end = absolute.slice(-2)
      if (upper === 'C' || upper === 'S' || upper === 'Q' || upper === 'T') {
        const reflected = previousControl ? [2 * x - previousControl[0], 2 * y - previousControl[1]] : [x, y]
        const controls =
          upper === 'C' ? [absolute.slice(0, 2), absolute.slice(2, 4)]
          : upper === 'S' ? [reflected, absolute.slice(0, 2)]
          : upper === 'Q' ? [absolute.slice(0, 2)]
          : [reflected]
        const curve = [[x, y], ...controls, end]
        for (let step = 1; step <= 64; step++) {
          const t = step / 64
          // De Casteljau: works for quadratic and cubic curves alike.
          let level = curve
          while (level.length > 1) level = level.slice(1).map((p, i) => [level[i][0] + (p[0] - level[i][0]) * t, level[i][1] + (p[1] - level[i][1]) * t])
          points.push(level[0])
        }
        control = controls[controls.length - 1]
      }
      ;[x, y] = end
      if (upper === 'M') [startX, startY] = end
    }
    points.push([x, y])
  }
  return points
}

/**
 * Checks that no path of a symbol enters the margin of 2 units, so that a stroke reaches at most
 * half its width into it (Tabler's construction: 95 % of its glyphs). Round and straight shapes of
 * our own symbols stay out with the whole stroke; only pointed shapes such as the warning
 * triangle reach in, for optical balance. That rule is checked in the construction drawing. The
 * path of a solid symbol is its edge, which goes as far as the edge of a line: 1 unit from the end.
 *
 * @param {string} svg - Normalized SVG.
 * @param {string} name - Name of the symbol, for error messages.
 * @param {number} [margin] - Units from the end of the grid that no path enters.
 */
function checkMargin(svg, name, margin = 2) {
  const points = []
  for (const [element, tag] of svg.matchAll(/<(path|circle|ellipse|line|polyline|polygon|rect)\b[^>]*>/g)) {
    const attribute = (key, fallback = '0') => Number(element.match(new RegExp(`\\s${key}="([^"]*)"`))?.[1] ?? fallback)
    if (tag === 'path') points.push(...samplePath(element.match(/\sd="([^"]*)"/)?.[1] ?? ''))
    else if (tag === 'line') points.push([attribute('x1'), attribute('y1')], [attribute('x2'), attribute('y2')])
    else if (tag === 'rect') {
      const [x, y] = [attribute('x'), attribute('y')]
      points.push([x, y], [x + attribute('width'), y + attribute('height')])
    } else if (tag === 'polyline' || tag === 'polygon') {
      const values = (element.match(/\spoints="([^"]*)"/)?.[1] ?? '').trim().split(/[\s,]+/).map(Number)
      for (let i = 0; i + 1 < values.length; i += 2) points.push([values[i], values[i + 1]])
    } else {
      const [rx, ry] = tag === 'circle' ? [attribute('r'), attribute('r')] : [attribute('rx'), attribute('ry')]
      points.push([attribute('cx') - rx, attribute('cy') - ry], [attribute('cx') + rx, attribute('cy') + ry])
    }
  }
  const outside = points.filter(([px, py]) => [px, py].some((value) => value < margin - 0.01 || value > 24 - margin + 0.01))
  if (outside.length) {
    const [px, py] = outside[0]
    throw new Error(`${name}: a path enters the margin of ${margin} units at ${px.toFixed(2)} ${py.toFixed(2)}; paths stay between ${margin} and ${24 - margin}.`)
  }
}

/**
 * Outlines a line of straight pieces with round ends and round corners, as a browser draws a stroke.
 *
 * @param {number[][]} points - Start, corners and end of the line.
 * @param {number} radius - Half the width of the line.
 * @returns {number[][]} Corners of the outline, one every 15° on its round parts: at 24 px the edge
 *   strays by 0.013 px from the circle.
 */
function outlineLine(points, radius) {
  const step = Math.PI / 12
  const directions = points.slice(1).map(([x, y], index) => Math.atan2(y - points[index][1], x - points[index][0]))
  const at = ([x, y], angle, distance = radius) => [x + distance * Math.cos(angle), y + distance * Math.sin(angle)]
  const arc = (center, from, turn) => {
    const steps = Math.ceil(Math.abs(turn) / step - 0.001)
    return Array.from({ length: steps + 1 }, (_, index) => at(center, from + (turn * index) / steps))
  }
  // One side of the line: a corner is round where the side runs around it, and a point inside it.
  const side = (corners, courses) =>
    corners.flatMap((corner, index) => {
      const turn = Math.atan2(Math.sin(courses[index + 1] - courses[index]), Math.cos(courses[index + 1] - courses[index]))
      if (turn > 0) return arc(corner, courses[index] - Math.PI / 2, turn)
      return [at(corner, courses[index] - Math.PI / 2 + turn / 2, radius / Math.cos(turn / 2))]
    })
  const corners = points.slice(1, -1)
  const back = directions.map((direction) => direction + Math.PI).reverse()
  return [
    ...side(corners, directions),
    ...arc(points[points.length - 1], directions[directions.length - 1] - Math.PI / 2, Math.PI),
    ...side([...corners].reverse(), back),
    ...arc(points[0], back[back.length - 1] - Math.PI / 2, Math.PI),
  ]
}

/**
 * Writes the shape of a mark for CSS: the outline of its line in percent of the box, so that it grows
 * with the control.
 *
 * @param {string} svg - Normalized SVG of the mark.
 * @param {string} name - Name of the mark, for error messages.
 * @returns {string} A CSS `polygon()` value.
 */
function shapeOf(svg, name) {
  const path = svg.match(/^<svg [^>]*><path d="([MmLlHhVv\d\s.,-]+)"\s?\/><\/svg>$/)?.[1]
  if (!path) throw new Error(`${name}: a mark is one path of straight lines.`)
  const width = Number(svg.match(/stroke-width="([^"]+)"/)?.[1])
  const percent = (value) => `${Number(((value / 24) * 100).toFixed(2))}%`
  return `polygon(${outlineLine(samplePath(path), width / 2).map(([x, y]) => `${percent(x)} ${percent(y)}`).join(', ')})`
}

/**
 * Encodes an SVG as a data URI for CSS. URL encoding is smaller than base64 after compression.
 *
 * @param {string} svg - Normalized SVG.
 * @returns {string} A CSS `url()` value.
 */
function dataUri(svg) {
  const encoded = encodeURIComponent(svg.replace(/"/g, "'"))
    .replace(/%20/g, ' ')
    .replace(/%3D/g, '=')
    .replace(/%3A/g, ':')
    .replace(/%2F/g, '/')
    .replace(/%2C/g, ',')
    .replace(/%27/g, "'")
  return `url("data:image/svg+xml,${encoded}")`
}

/**
 * Generates every output of the symbols in memory.
 *
 * @returns {Map<string, string>} File contents by path relative to the repository root.
 */
export function generateIcons() {
  /** @type {{ icons: Icon[], marks: Mark[] }} */
  const manifest = JSON.parse(readFileSync(join(root, 'icons', 'icons.json'), 'utf8'))
  const names = [...manifest.icons, ...manifest.marks].map((icon) => icon.name)
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index)
  if (duplicates.length) throw new Error(`Each meaning has one symbol; duplicate names: ${duplicates.join(', ')}.`)
  const sources = [...manifest.icons, ...manifest.marks].flatMap((icon) => [icon.source, ...Object.values(icon.languages ?? {})])
  const reused = sources.filter((source, index) => sources.indexOf(source) !== index)
  if (reused.length) throw new Error(`Each symbol has one meaning; glyphs used twice: ${reused.join(', ')}.`)
  const unfounded = [...manifest.icons.filter((icon) => icon.drawing), ...manifest.marks].filter((icon) => !icon.decision)
  if (unfounded.length) throw new Error(`An exception to the shared construction names its decision: ${unfounded.map((icon) => icon.name).join(', ')}.`)

  const files = new Map()
  const license = readFileSync(join(tablerRoot, 'LICENSE'), 'utf8')
  // No file names the version of Tabler Icons, which package-lock.json holds: a newer one would make them out of
  // date although no drawing has changed, and every weekly proposal of Dependabot would fail (D-031).
  let css = `/*! Symbols of the design system of Digitale Barrierefreiheit e.V. Library glyphs: Tabler Icons,
 * Copyright (c) Paweł Kuna, MIT License (LICENSES/tabler-icons.txt). */

/*
 * Generated by scripts/build-icons.mjs from icons/icons.json. Do not edit.
 * One utility per symbol sets its shape; markup combines it with the base class:
 * <span class="icon icon-download" aria-hidden="true"></span>
 * Each utility also holds its shape in the custom property --dbf-icon-<name>, so that one box can
 * draw two symbols as two layers of its mask.
 *
 * Every mask has a second, empty layer. With a single one, Safari masks an inline box, such as the symbol
 * behind a link, only where the drawing lies, and thin lines in the color of the symbol stay at its edges
 * where they fall between two pixels (WebKit, InlineBoxPainter::paintMask). The layer is a transparent
 * gradient, not \`none\`: with that, Firefox draws no symbol at all.
 */
@source inline("icon-{${manifest.icons.filter((icon) => !icon.status).map((icon) => icon.name).join(',')}}");
`
  /**
   * Reads and checks a drawing and writes its file for the component library and the apps.
   *
   * @param {Icon} icon - The symbol.
   * @param {string} [language] - The language for which it is drawn; without one, the drawing for all others.
   * @returns {string} The SVG.
   */
  const draw = (icon, language) => {
    const name = language ? `${icon.name}-${language}` : icon.name
    const svg = normalize(loadSource(language ? icon.languages[language] : icon.source), name, icon.drawing)
    checkMargin(svg, name, icon.drawing === 'solid' ? 1 : undefined)
    files.set(`packages/icons/svg/${name}.svg`, `${svg}\n`)
    return svg
  }
  const metadata = []
  for (const icon of manifest.icons) {
    const svg = draw(icon)
    const languages = Object.entries(icon.languages ?? {}).map(([language, source]) => ({ language, source, svg: draw(icon, language) }))
    const exception = icon.drawing ? { drawing: icon.drawing, decision: icon.decision } : {}
    const proposal = icon.status ? { status: icon.status, decision: icon.decision } : {}
    const forLanguages = languages.length ? { languages: Object.fromEntries(languages.map(({ language, ...drawing }) => [language, drawing])) } : {}
    metadata.push({ name: icon.name, de: icon.de, mirror: Boolean(icon.mirror), source: icon.source, ...exception, ...proposal, svg, ...forLanguages })
    const note = icon.status ? ` – proposed (${icon.decision}), not decided: it may still change` : ''
    const property = `--dbf-icon-${icon.name}`
    if (languages.length) {
      // No selector for a language in the utility: on ::before and ::after it would be dropped.
      const rule = (selector, drawing) => `  ${selector} {\n    ${property}: ${dataUri(drawing)};\n  }\n`
      css += `\n/* ${icon.de}: every element that names its language sets the drawing for all symbols inside it. */\n@layer base {\n`
      css += [rule(':is(:root, [lang])', svg), ...languages.map(({ language, svg: drawing }) => rule(`:is(:root, [lang]):lang(${language})`, drawing))].join('\n')
      css += '}\n'
    }
    const names = [icon.source, ...languages.map(({ language, source }) => `${source} in „${language}“`)].join(', ')
    css += `\n/* ${icon.de} (${names})${note} */\n@utility icon-${icon.name} {\n`
    if (!languages.length) css += `  ${property}: ${dataUri(svg)};\n`
    css += `  mask-image: var(${property}), linear-gradient(transparent, transparent);\n`
    // A plain declaration, not a nested selector: it must also work on ::before and ::after.
    if (icon.mirror) css += `\n  /* Points the way: mirrored in right-to-left text (base.css). */\n  scale: var(--dbf-reading-direction, 1) 1;\n`
    css += '}\n'
  }
  const marks = manifest.marks.map((mark) => {
    const svg = normalize(loadSource(mark.source), mark.name, 'mark')
    checkMargin(svg, mark.name)
    files.set(`packages/icons/svg/${mark.name}.svg`, `${svg}\n`)
    css += `\n/* ${mark.de} (${mark.source}, ${mark.decision}): only components draw it, with the border of a square box, as\n   large as the control, that this shape clips. No class for markup. */\n@utility ${mark.name}-shape {\n  clip-path: ${shapeOf(svg, mark.name)};\n}\n`
    return { ...mark, svg }
  })
  files.set('packages/css/icons.css', css)
  files.set('packages/icons/icons.json', `${JSON.stringify({ icons: metadata, marks }, null, 2)}\n`)
  files.set('packages/css/LICENSES/tabler-icons.txt', license)
  files.set('packages/icons/LICENSES/tabler-icons.txt', license)
  return files
}

/**
 * Writes the generated files, or with `check` compares them with the files on disk.
 *
 * @param {{ check?: boolean }} [options] - `check`: write nothing, report stale files.
 * @returns {string[]} Paths of stale files (check) or of written files.
 */
export function buildIcons({ check = false } = {}) {
  const files = generateIcons()
  const existing = existsSync(svgDir) ? readdirSync(svgDir).map((file) => `packages/icons/svg/${file}`) : []
  const extra = existing.filter((path) => !files.has(path))
  if (check) {
    const stale = [...files].filter(([path, content]) => !existsSync(join(root, path)) || readFileSync(join(root, path), 'utf8') !== content)
    return [...stale.map(([path]) => path), ...extra]
  }
  for (const path of extra) rmSync(join(root, path))
  for (const [path, content] of files) {
    const file = join(root, path)
    // One that would stay the same is left alone: other projects read it from here while they run (D-083).
    if (existsSync(file) && readFileSync(file, 'utf8') === content) continue
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content)
  }
  return [...files.keys()]
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') {
  const check = process.argv.includes('--check')
  const paths = buildIcons({ check })
  if (check && paths.length) {
    console.error(`Out of date, run npm run icons:build: ${paths.join(', ')}`)
    process.exit(1)
  }
  console.log(check ? 'Symbols are up to date.' : `Wrote ${paths.length} files for ${paths.filter((p) => p.endsWith('.svg')).length} symbols.`)
}
