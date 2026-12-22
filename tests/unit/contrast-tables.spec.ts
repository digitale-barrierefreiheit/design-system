/**
 * Contrast values in the tables of the manual.
 *
 * - Component pages: a row whose first cell names two colors as tokens in code, such as
 *   "Link `blue-700` auf Weiß `neutral-0`", shows the measured contrast of those two colors, rounded
 *   to one decimal. Rows that name a color in words are left to the swatch test and to the review;
 *   the colors of the roles come from tests/unit/contrast.spec.ts.
 * - The colors of code samples on the page about typography: each row names a color role and shows,
 *   for light and dark mode, the hex value of the role and its contrast on the surface of code.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { wcagContrast } from 'culori'

/** Resolved tokens as written by scripts/build-tokens.mjs. */
const tokens = JSON.parse(
  readFileSync(new URL('../../packages/tokens/json/tokens.json', import.meta.url), 'utf8'),
) as { primitive: Record<string, string>; roles: Record<string, Record<string, string>> }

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

/** Shows a contrast as the manual writes it: one decimal, with a comma. */
const written = (contrast: number): string => (Math.round(contrast * 10) / 10).toFixed(1).replace('.', ',')

describe('contrast tables of the component pages', () => {
  it('name colors as tokens on the link page', () => {
    expect(rows.filter((row) => row.page === 'link.md').length).toBeGreaterThanOrEqual(9)
  })

  it.each(rows.map((row) => [`${row.page}: ${row.pairing}`, row] as const))('%s is the measured contrast', (_, row) => {
    const [foreground, background] = row.colors.map((name) => colors.get(name)!)
    expect(row.shown).toBe(written(wcagContrast(foreground, background)))
  })
})

describe('the colors of code samples', () => {
  /** Rows of the table: words, role, color in light mode, color in dark mode. */
  const table = readFileSync(new URL('../../docs/marke/typografie.md', import.meta.url), 'utf8')
    .split('\n')
    .flatMap((line) => {
      const [, role, light, dark] = line.split('|').slice(1, -1).map((cell) => cell.trim())
      return /^`code-[a-z-]+`$/.test(role ?? '') ? [{ role: role.replaceAll('`', ''), shown: { light, dark } }] : []
    })

  it('are all in the table of the manual', () => {
    const roles = Object.keys(tokens.roles.light)
      .map((path) => path.replace('color.role.', ''))
      .filter((role) => role.startsWith('code-'))
    expect(table.map(({ role }) => role).sort()).toEqual(roles.sort())
  })

  it.each(table.flatMap(({ role, shown }) => (['light', 'dark'] as const).map((mode) => [role, mode, shown[mode]] as const)))(
    '%s in %s mode shows its value and its contrast',
    (role, mode, shown) => {
      const color = tokens.roles[mode][`color.role.${role}`]
      const surface = tokens.roles[mode]['color.role.surface-code']
      expect(shown).toContain(`\`${color}\`, ${written(wcagContrast(color, surface))}&#8239;:&#8239;1`)
    },
  )
})
