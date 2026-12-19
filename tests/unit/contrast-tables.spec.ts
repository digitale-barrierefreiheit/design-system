/**
 * Contrast values in the tables of the component pages: a row whose first cell names two colors
 * as tokens in code, such as "Link `blue-700` auf Weiß `neutral-0`", shows the measured contrast of
 * those two colors, rounded to one decimal. Rows that name a color in words are left to the swatch
 * test and to the review; the colors of the roles come from tests/unit/contrast.spec.ts.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { wcagContrast } from 'culori'

/** Resolved tokens as written by scripts/build-tokens.mjs. */
const tokens = JSON.parse(
  readFileSync(new URL('../../packages/tokens/json/tokens.json', import.meta.url), 'utf8'),
) as { primitive: Record<string, string> }

/**
 * Primitive colors by the names the pages write: `blue-700` for `color.blue.700`, and the brand
 * colors also by their own name, such as `anthracite` for `color.brand.anthracite`.
 */
const colors = new Map(
  Object.entries(tokens.primitive).flatMap(([path, value]) => {
    const [kind, group, step] = path.split('.')
    if (kind !== 'color' || !/^#[0-9a-f]{6}$/i.test(value)) return []
    const names: [string, string][] = [[`${group}-${step}`, value]]
    if (group === 'brand') names.push([step, value])
    return names
  }),
)

/** The folder of the component pages. */
const FOLDER = new URL('../../docs/komponenten/', import.meta.url)

/** A row of a contrast table: the page, the first cell, the two colors and the value shown. */
interface Row {
  page: string
  pairing: string
  colors: string[]
  shown: string
}

const rows: Row[] = readdirSync(FOLDER)
  .filter((name) => name.endsWith('.md'))
  .flatMap((page) =>
    readFileSync(new URL(page, FOLDER), 'utf8')
      .split('\n')
      .flatMap((line) => {
        const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
        const shown = cells.map((cell) => /^(\d+,\d)&#8239;:&#8239;1$/.exec(cell)?.[1]).find(Boolean)
        if (!shown) return []
        const names = [...cells[0].matchAll(/`([a-z0-9-]+)`/g)].map(([, name]) => name).filter((name) => colors.has(name))
        return names.length === 2 ? [{ page, pairing: cells[0].replaceAll('`', ''), colors: names, shown }] : []
      }),
  )

describe('contrast tables of the component pages', () => {
  it('name colors as tokens on the link page', () => {
    expect(rows.filter((row) => row.page === 'link.md').length).toBeGreaterThanOrEqual(9)
  })

  it.each(rows.map((row) => [`${row.page}: ${row.pairing}`, row] as const))('%s is the measured contrast', (_, row) => {
    const [foreground, background] = row.colors.map((name) => colors.get(name)!)
    const measured = Math.round(wcagContrast(foreground, background) * 10) / 10
    expect(row.shown).toBe(measured.toFixed(1).replace('.', ','))
  })
})
