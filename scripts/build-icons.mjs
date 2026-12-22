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
 *   apply them to ::before and ::after, where a nested selector would compile to an empty `:is()`
 * - packages/icons/svg/<name>.svg and packages/icons/icons.json: clean SVGs and their metadata for
 *   the component library and the apps
 * - LICENSES/tabler-icons.txt in both packages: the MIT notice of the library glyphs
 *
 * Library glyphs come from @tabler/icons (outline style, MIT; D-048), our own symbols
 * from icons/own/. Every symbol must follow the shared construction: 24-unit grid, stroke width 2,
 * round caps and joins, no fill, `currentColor`, no path in the margin of 2 units. The build stops
 * at the first symbol that does not.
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
 * @typedef {{ name: string, source: string, de: string, mirror?: boolean, status?: 'proposed', decision?: string }} Icon
 */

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
 * @returns {string} One-line SVG without size, class and accessibility attributes.
 */
function normalize(svg, name) {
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
  const required = ['viewBox="0 0 24 24"', 'fill="none"', 'stroke="currentColor"', 'stroke-width="2"', 'stroke-linecap="round"', 'stroke-linejoin="round"']
  for (const attribute of required) {
    if (!svgElement.includes(attribute)) throw new Error(`${name}: the <svg> element lacks ${attribute}.`)
  }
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
 * triangle reach in, for optical balance. That rule is checked in the construction drawing.
 *
 * @param {string} svg - Normalized SVG.
 * @param {string} name - Name of the symbol, for error messages.
 */
function checkMargin(svg, name) {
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
  const outside = points.filter(([px, py]) => [px, py].some((value) => value < 2 - 0.01 || value > 22 + 0.01))
  if (outside.length) {
    const [px, py] = outside[0]
    throw new Error(`${name}: a path enters the margin of 2 units at ${px.toFixed(2)} ${py.toFixed(2)}; paths stay between 2 and 22.`)
  }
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
  /** @type {{ icons: Icon[] }} */
  const manifest = JSON.parse(readFileSync(join(root, 'icons', 'icons.json'), 'utf8'))
  const names = manifest.icons.map((icon) => icon.name)
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index)
  if (duplicates.length) throw new Error(`Each meaning has one symbol; duplicate names: ${duplicates.join(', ')}.`)
  const sources = manifest.icons.map((icon) => icon.source)
  const reused = sources.filter((source, index) => sources.indexOf(source) !== index)
  if (reused.length) throw new Error(`Each symbol has one meaning; glyphs used twice: ${reused.join(', ')}.`)

  const files = new Map()
  const license = readFileSync(join(tablerRoot, 'LICENSE'), 'utf8')
  const tablerVersion = JSON.parse(readFileSync(join(tablerRoot, 'package.json'), 'utf8')).version
  let css = `/*! Symbols of the design system of Digitale Barrierefreiheit e.V. Library glyphs: Tabler Icons
 * ${tablerVersion}, Copyright (c) Paweł Kuna, MIT License (LICENSES/tabler-icons.txt). */

/*
 * Generated by scripts/build-icons.mjs from icons/icons.json. Do not edit.
 * One utility per symbol sets its shape; markup combines it with the base class:
 * <span class="icon icon-download" aria-hidden="true"></span>
 * Each utility also holds its shape in the custom property --dbf-icon-<name>, so that one box can
 * draw two symbols as two layers of its mask.
 */
@source inline("icon-{${manifest.icons.filter((icon) => !icon.status).map((icon) => icon.name).join(',')}}");
`
  const metadata = []
  for (const icon of manifest.icons) {
    const svg = normalize(loadSource(icon.source), icon.name)
    checkMargin(svg, icon.name)
    files.set(`packages/icons/svg/${icon.name}.svg`, `${svg}\n`)
    const proposal = icon.status ? { status: icon.status, decision: icon.decision } : {}
    metadata.push({ name: icon.name, de: icon.de, mirror: Boolean(icon.mirror), source: icon.source, ...proposal, svg })
    const note = icon.status ? ` – proposed (${icon.decision}), not decided: only for the examples of the manual` : ''
    css += `\n/* ${icon.de} (${icon.source})${note} */\n@utility icon-${icon.name} {\n  --dbf-icon-${icon.name}: ${dataUri(svg)};\n  mask-image: var(--dbf-icon-${icon.name});\n`
    // A plain declaration, not a nested selector: it must also work on ::before and ::after.
    if (icon.mirror) css += `\n  /* Points the way: mirrored in right-to-left text (base.css). */\n  scale: var(--dbf-reading-direction, 1) 1;\n`
    css += '}\n'
  }
  files.set('packages/css/icons.css', css)
  files.set('packages/icons/icons.json', `${JSON.stringify({ tabler: tablerVersion, icons: metadata }, null, 2)}\n`)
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
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), content)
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
