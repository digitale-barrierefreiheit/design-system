/**
 * Contrast values in the tables of the manual.
 *
 * - Component pages: a row whose first cell names two colors as tokens in code, such as
 *   "Link `blue-700` auf Weiß `neutral-0`", shows the measured contrast of those two colors, rounded
 *   to one decimal. Rows that name a color in words are left to the swatch test and to the review;
 *   the colors of the roles come from tests/unit/contrast.spec.ts.
 * - The page of the Notice: a row about all five surfaces shows the lowest and the highest contrast on them, and so do
 *   the sentences of the pages about links and about the Error Summary.
 * - The colors of code samples on the page about typography: each row names a color role and shows,
 *   for light and dark mode, the hex value of the role and its contrast on the surface of code.
 * - Two pictures of a Data Table that people can only sort, one of them with stripes: colors of ours with their hex
 *   values and their contrast to white, in the second one also to the background of dark mode, the highest contrast to
 *   white first, as the arrow says.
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

describe('the contrasts on the surfaces of notices', () => {
  const KINDS = ['error', 'warning', 'info', 'success', 'important']
  const table = readFileSync(new URL('notice.md', FOLDER), 'utf8')
    .split('\n')
    .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
    .filter(([pairing, mode]) => /Fläche/.test(pairing ?? '') && ['hell', 'dunkel'].includes(mode))

  it('are found in both modes', () => {
    expect(table.map(([, mode]) => mode)).toEqual(['hell', 'hell', 'hell', 'hell', 'dunkel', 'dunkel', 'dunkel', 'dunkel'])
  })

  it.each(table)('%s in %s mode: %s', (pairing, mode, shown) => {
    const role = (name: string): string => tokens.roles[mode === 'hell' ? 'light' : 'dark'][`color.role.${name}`]
    const names = [...pairing.matchAll(/`([a-z0-9-]+)`/g)].map(([, name]) => colors.get(name)!)
    // One color on all five surfaces, or the color of each kind on its own, without „Wichtig“.
    const contrasts =
      names.length === 1
        ? KINDS.map((kind) => wcagContrast(names[0], role(`${kind}-surface`)))
        : KINDS.slice(0, -1).map((kind) => wcagContrast(role(kind), role(`${kind}-surface`)))
    if (names.length > 1) expect(names).toEqual(KINDS.slice(0, -1).map(role))
    expect(shown).toBe(`${written(Math.min(...contrasts))} bis ${written(Math.max(...contrasts))}&#8239;:&#8239;1`)
  })

  /** What a sentence says about a role on the surfaces of some kinds of notices, in light and in dark mode. */
  const said = (role: string, kinds: string[]): string[] =>
    ['light', 'dark'].map((mode) => {
      const color = (name: string): string => tokens.roles[mode][`color.role.${name}`]
      const contrasts = kinds.map((kind) => wcagContrast(color(role), color(`${kind}-surface`)))
      const range = [Math.min(...contrasts), Math.max(...contrasts)].map(written)
      return `${[...new Set(range)].join(' bis ')}&#8239;:&#8239;1`
    })
  const sentenceOf = (page: string, start: string): string =>
    readFileSync(new URL(page, FOLDER), 'utf8')
      .split('\n')
      .find((line) => line.startsWith(start)) ?? ''

  it('stand in the sentences about links in notices too', () => {
    const [light, dark] = said('calm-link', KINDS)
    const [lightPointed, darkPointed] = said('calm-link-hover', KINDS)
    const sentence = sentenceOf('link.md', 'In Notices haben Links')
    expect(sentence).toContain(`Im hellen Modus erreichen sie ${light}, im dunklen ${dark}.`)
    expect(sentence).toContain(`Unter dem Mauszeiger sind es im hellen Modus ${lightPointed}, im dunklen ${darkPointed}.`)
  })

  it('stand in the sentence about the links of an Error Summary too', () => {
    const [light, dark] = said('calm-link', ['error'])
    expect(sentenceOf('error-summary.md', 'Text und Links haben')).toContain(
      `mindestens ${light} im hellen und ${dark} im dunklen Modus`,
    )
  })
})

describe.each([
  ['with lines', 'tabelle-zahlen', ['#ffffff']],
  ['with stripes', 'tabelle-streifen', ['#ffffff', colors.get('neutral-950')!]],
])('the colors in the picture of a Data Table %s', (_, id, backgrounds) => {
  /** The names of the picture and the tokens that they stand for. */
  const NAMED: Record<string, string> = {
    Anthrazit: 'anthracite',
    'Marineblau (Blau&nbsp;800)': 'blue-800',
    'Blau&nbsp;700': 'blue-700',
    Blau: 'brand-blue',
    Gelb: 'yellow',
  }
  const picture = readFileSync(new URL('data-table.md', FOLDER), 'utf8').split(`id="${id}"`)[1]?.split('</table>')[0] ?? ''
  const shown = [...picture.matchAll(/<tr role="row"><th scope="row".*?<\/tr>/g)].map(([row]) => ({
    name: /role="rowheader">([^<]+)</.exec(row)?.[1],
    hex: /<span class="identifier">([^<]+)</.exec(row)?.[1],
    contrasts: [...row.matchAll(/data-value="([^"]+)">([^<]+)</g)].map(([, value, words]) => ({ value, words })),
  }))

  it('have the values of their tokens', () => {
    expect(shown).toEqual(
      Object.keys(NAMED).map((name) => ({
        name,
        hex: colors.get(NAMED[name]),
        contrasts: backgrounds.map((background) => {
          const measured = written(wcagContrast(colors.get(NAMED[name])!, background))
          return { value: measured.replace(',', '.'), words: `${measured}&#8239;:&#8239;1` }
        }),
      })),
    )
  })

  it('begin with the highest contrast to white', () => {
    const contrasts = shown.map(({ contrasts: [{ value }] }) => Number(value))
    expect(contrasts).toEqual([...contrasts].sort((first, second) => second - first))
    expect(picture).toMatch(/aria-sort="descending"><button[^>]*value="kontrast-aufsteigend"/)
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
