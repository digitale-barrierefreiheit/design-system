/**
 * The generated symbol files (scripts/build-icons.mjs) must match the manifest icons/icons.json
 * and the installed library: a changed glyph after a dependency update, or a forgotten build,
 * shows up as a failing test. An exception to the shared construction – a solid symbol, a thicker
 * line – stands here with the decision that allows it, or with the proposal that asks for it, so
 * that nobody adds one in passing. The outline of the check mark, which CSS clips a box to, follows
 * its drawing.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { buildIcons, generateIcons } from '../../scripts/build-icons.mjs'
import { checkMarkLine } from '../e2e/check-mark-line'

type Entry = {
  name: string
  de: string
  svg: string
  drawing?: string
  decision?: string
  languages?: Record<string, { svg: string }>
}

const files: Map<string, string> = generateIcons()
const css = files.get('packages/css/icons.css') ?? ''
const { icons, marks } = JSON.parse(files.get('packages/icons/icons.json') ?? '{}') as {
  icons: Entry[]
  marks: Entry[]
}

describe('symbols', () => {
  it('generated files are up to date', () => {
    expect(buildIcons({ check: true })).toEqual([])
  })

  it('every symbol has a German name and a utility class', () => {
    expect(icons.length).toBeGreaterThan(0)
    for (const icon of icons) {
      expect(icon.de, icon.name).toMatch(/\S/)
      expect(css, icon.name).toContain(`@utility icon-${icon.name} {`)
    }
  })

  it('only the exceptions named here leave the shared construction, each with its entry in the log', () => {
    const log = readFileSync(new URL('../../DECISIONS.md', import.meta.url), 'utf8')
    const exceptions = icons.filter((icon) => icon.drawing)
    expect(exceptions.map(({ name, drawing, decision }) => [name, drawing, decision])).toEqual([
      ['branch-closed', 'solid', 'D-100'],
      ['branch-open', 'solid', 'D-100'],
      ['bold', 'strong', 'D-117'],
      ['sign-language', 'solid', 'D-080'],
    ])
    expect(marks.map(({ name, decision }) => [name, decision])).toEqual([['check-mark', 'D-081']])
    for (const { name, decision } of [...exceptions, ...marks]) {
      expect(log, `${name}: the decision that it names`).toContain(`### ${decision} `)
    }
    // The dots of „Liste“ are larger than a line is wide, or the symbol reads as „Menü“ (D-106).
    const withDots: Record<string, string[]> = { list: ['2', '3.25'] }
    const ofDrawing: Record<string, string[]> = { solid: [], strong: ['3.5'] }
    for (const { name, svg, drawing, languages = {} } of icons) {
      const lines = drawing ? ofDrawing[drawing] : (withDots[name] ?? ['2'])
      for (const file of [svg, ...Object.values(languages).map((language) => language.svg)]) {
        expect([...file.matchAll(/stroke-width="([^"]*)"/g)].map(([, width]) => width), name).toEqual(lines)
      }
    }
  })

  it('a symbol with a drawing for a language takes it from the page, as a file of its own for the apps', () => {
    const withLanguages = icons.filter((icon) => icon.languages)
    expect(withLanguages.map(({ name, languages }) => [name, Object.keys(languages!)])).toEqual([['bold', ['de']]])
    const { name, svg, languages } = withLanguages[0]
    expect(files.get(`packages/icons/svg/${name}.svg`)?.trim(), 'the letter of every other language').toBe(svg)
    expect(files.get(`packages/icons/svg/${name}-de.svg`)?.trim(), 'the letter on German pages').toBe(languages!.de.svg)
    expect(svg).not.toBe(languages!.de.svg)
    // Pseudo-elements drop a nested selector, so the elements that name their language hold the drawing,
    // and the class of the symbol only reads it.
    const utility = css.match(new RegExp(`@utility icon-${name} \\{([^}]*)\\}`))![1]
    expect(utility).toContain(`var(--dbf-icon-${name})`)
    expect(utility, 'no drawing of its own').not.toContain('data:image')
    expect(css).toMatch(/:is\(:root, \[lang\]\):lang\(de\)/)
  })

  it('the page of the symbols draws our letters for „Fett“ as the files have them', () => {
    const page = readFileSync(new URL('../../docs/marke/symbole.md', import.meta.url), 'utf8')
    for (const file of ['bold', 'bold-de']) {
      const [, path] = files.get(`packages/icons/svg/${file}.svg`)!.match(/ d="([^"]*)"/)!
      expect(page.split(`<path d="${path}"/>`).length - 1, `${file}: its line and its path`).toBe(2)
    }
  })

  it('a mark belongs to controls: no class for markup shows it', () => {
    expect(marks.length).toBeGreaterThan(0)
    for (const { name, de } of marks) {
      expect(de, name).toMatch(/\S/)
      expect(css, name).toContain(`@utility ${name}-shape {`)
      expect(css, name).not.toContain(`icon-${name}`)
      expect(css.match(/@source inline\("icon-\{([^}]*)\}"\)/)![1].split(','), name).not.toContain(name)
      expect(files.has(`packages/icons/svg/${name}.svg`), `${name}: the drawing for the apps`).toBe(true)
    }
  })

  it('the outline of the check mark runs around its line, round at both ends', () => {
    const outline = css
      .match(/@utility check-mark-shape \{\s*clip-path: polygon\(([^)]*)\)/)![1]
      .split(',')
      .map((corner) => corner.trim().split(' ').map((value) => (parseFloat(value) / 100) * 24))
    const { points, radius } = checkMarkLine()
    /** Distance of a point from the line of the drawing. */
    const distance = ([x, y]: number[]) =>
      Math.min(
        ...points.slice(1).map(([x2, y2], index) => {
          const [x1, y1] = points[index]
          const [dx, dy] = [x2 - x1, y2 - y1]
          const along = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)
          const at = Math.min(1, Math.max(0, along))
          return Math.hypot(x - x1 - at * dx, y - y1 - at * dy)
        }),
      )
    for (const corner of outline) expect(distance(corner), `${corner}`).toBeCloseTo(radius, 2)
    // Between two corners the edge runs straight and cuts the round part by no more than this.
    outline.forEach((corner, index) => {
      const [x, y] = outline[(index + 1) % outline.length]
      const middle = [(corner[0] + x) / 2, (corner[1] + y) / 2]
      expect(distance(middle), `between ${corner} and ${x} ${y}`).toBeGreaterThan(radius - 0.02)
      expect(distance(middle)).toBeLessThan(radius + 0.01)
    })
  })
})
