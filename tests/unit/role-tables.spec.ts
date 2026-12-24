/**
 * The tables of color roles on the page „Farben“ (docs/marke/farben.md) say what the tokens hold.
 *
 * - „Farbrollen“: every row names a role and its colors in light mode, in dark mode and on paper.
 * - „Mehr Kontrast“ (D-088): every row names roles that change for people who have asked for more contrast,
 *   their color then, and two contrasts: the one with more contrast and the usual one, rounded to one
 *   decimal. The swatches before the name show the colors of these roles in the mode of their column, and
 *   all roles of a row share both colors. „unverändert“ is true, and no role that changes is missing, except
 *   those of bands, notices, ornaments and code, which the list below the table names together.
 * - „Statusfarben“: every row names and shows the color and the surface of a kind of notice in light and in dark mode,
 *   each with its hex value, and the contrast of the color to the page.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { wcagContrast } from 'culori'

/** Resolved tokens as written by scripts/build-tokens.mjs. */
const tokens = JSON.parse(
  readFileSync(new URL('../../packages/tokens/json/tokens.json', import.meta.url), 'utf8'),
) as { primitive: Record<string, string>; roles: Record<string, Record<string, string>> }

const PAGE = readFileSync(new URL('../../docs/marke/farben.md', import.meta.url), 'utf8')

/** The scales by their German names. */
const SCALES: Record<string, string> = {
  Blau: 'blue',
  Neutral: 'neutral',
  Gelb: 'yellow',
  Rot: 'red',
  Bernstein: 'amber',
  Grün: 'green',
  Violett: 'code-violet',
  Himbeerrot: 'code-raspberry',
  Braun: 'code-brown',
  Moosgrün: 'code-moss',
}

/** The colors that have a name of their own. */
const NAMES: Record<string, string> = {
  Weiß: 'neutral.0',
  Anthrazit: 'brand.anthracite',
  Hellgrau: 'brand.gray-light',
  Gelb: 'brand.yellow',
}

/**
 * Finds a color by its German name.
 *
 * @param name - Name as the page writes it, such as „Blau 800 gedämpft“.
 * @returns Its value, or `undefined` for words that name no color, such as „kein Schatten“.
 */
function colorOf(name: string): string | undefined {
  const [, scale, step, muted] = /^(\p{L}+) (\d+)( gedämpft)?$/u.exec(name) ?? []
  const path = scale ? `${SCALES[scale]}${muted ? '-muted' : ''}.${step}` : NAMES[name]
  return path ? tokens.primitive[`color.${path}`] : undefined
}

/**
 * Finds the color that a sample shows beside a name.
 *
 * @param token - The custom property without `--dbf-color-`, such as `neutral-tinted-red`.
 * @returns Its value, or `undefined` for a property that does not exist.
 */
const sampleOf = (token: string): string | undefined =>
  Object.entries(tokens.primitive).find(
    ([path]) => path.replaceAll('.', '-') === `color-${token}`,
  )?.[1]

/** Shows a contrast as the manual writes it: one decimal, with a comma. */
const written = (contrast: number): string =>
  (Math.round(contrast * 10) / 10).toFixed(1).replace('.', ',')

/**
 * Reads the rows of the table that follows a heading.
 *
 * @param heading - The heading, as the Markdown writes it.
 * @returns For every row the roles named in its first cell and its other cells.
 */
function rowsBelow(heading: string): { roles: string[]; cells: string[] }[] {
  const start = PAGE.indexOf(`\n${heading}`)
  expect(start, heading).toBeGreaterThan(-1)
  const table = /\n\| --- \|[^\n]*\n((?:\|[^\n]*\n)+)/.exec(PAGE.slice(start))![1]
  return table
    .trim()
    .split('\n')
    .map((line) => {
      const [first, ...cells] = line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim())
      const names = first.split('<br>')[0]
      return { roles: [...names.matchAll(/`([a-z-]+)`/g)].map(([, role]) => role), cells }
    })
}

/** Value of a role in a set of roles. */
const valueOf = (set: string, role: string): string => {
  const value = tokens.roles[set][`color.role.${role}`]
  if (!value) throw new Error(`Unknown role ${role}`)
  return value
}

describe('the table of color roles', () => {
  const rows = rowsBelow('## Farbrollen')
  const cases = rows.flatMap(({ roles, cells }) =>
    (['light', 'dark', 'print'] as const).map(
      (mode, column) => [roles[0], mode, cells[column]] as const,
    ),
  )

  it('names every role once', () => {
    expect(rows.length).toBeGreaterThan(30)
    expect(rows.every(({ roles }) => roles.length === 1)).toBe(true)
    expect(new Set(rows.map(({ roles }) => roles[0])).size).toBe(rows.length)
  })

  it.each(cases)('%s in %s mode: %s', (role, mode, cell) => {
    const [, name, hex] = /^(.*?)(?: `(#[0-9a-f]{6})`)?$/.exec(cell)!
    if (['kein Schatten', 'kein Dialog', 'Unterstreichung statt Fläche'].includes(name)) return
    expect(colorOf(name), name).toBe(valueOf(mode, role))
    if (hex) expect(hex).toBe(valueOf(mode, role))
  })
})

describe('the table of status colors', () => {
  const rows = rowsBelow('## Statusfarben')

  it('names the five kinds of notices', () => {
    const kinds = PAGE.match(/^\| [^|]*<br>`(error|warning|info|success|important)` \|/gm)
    expect(kinds).toHaveLength(5)
    expect(rows).toHaveLength(5)
  })

  /** Every kind with the cell of a mode, whose names stand beside a sample of their color. */
  const cases = [
    ...PAGE.matchAll(/^\| [^|]*<br>`(error|warning|info|success|important)` \|([^\n]*)\|$/gm),
  ].flatMap(([, kind, rest]) => {
    const [, light, dark] = rest.split('|').map((cell) => cell.trim())
    return [['light', light] as const, ['dark', dark] as const].map(
      ([mode, cell]) => [kind, mode, cell] as const,
    )
  })

  it.each(cases)('%s in %s mode', (kind, mode, cell) => {
    const [, sample, name, color, contrast, surfaceSample, surfaceName, surface] =
      /^Farbe:<br><span class="color-sample" style="--sample: var\(--dbf-color-([a-z0-9-]+)\)">([^<]+)<\/span><br>`(#[0-9a-f]{6})`&nbsp;\((\d+,\d)&#8239;:&#8239;1\)<br>Fläche:<br><span class="color-sample" style="--sample: var\(--dbf-color-([a-z0-9-]+)\)">([^<]+)<\/span><br>`(#[0-9a-f]{6})`$/.exec(
        cell,
      )!
    expect(sampleOf(sample), `the sample of ${name}`).toBe(color)
    expect(sampleOf(surfaceSample), `the sample of ${surfaceName}`).toBe(surface)
    expect(color, name).toBe(valueOf(mode, kind))
    expect(surface, surfaceName).toBe(valueOf(mode, `${kind}-surface`))
    expect(contrast).toBe(written(wcagContrast(valueOf(mode, kind), valueOf(mode, 'background'))))
    if (name !== 'Marineblau') expect(colorOf(name), name).toBe(color)
    // In dark mode the surfaces are no steps of a scale: gray with a hint of the color of the kind.
    if (mode === 'light') expect(colorOf(surfaceName), surfaceName).toBe(surface)
    else expect(surfaceName).toBe(`Neutral mit ${name.replace(/ \d+$/, '')}`)
  })
})

describe('the table of the roles with more contrast', () => {
  const rows = rowsBelow('## Mehr Kontrast')
  const cases = rows.flatMap(({ roles, cells }) =>
    (['light', 'dark'] as const).map(
      (mode, column) => [roles.join(', '), mode, roles, cells[column]] as const,
    ),
  )

  /** The contrast that a row states: of the role to the page, or of words on yellow to that yellow. */
  const contrastOf = (set: string, role: string): number =>
    wcagContrast(valueOf(set, role), valueOf(set, role === 'on-accent' ? 'accent' : 'background'))

  it('names every role that changes, and the text below it the rest', () => {
    const named = rows.flatMap(({ roles }) => roles)
    expect(new Set(named).size).toBe(named.length)
    const missing = Object.keys(tokens.roles.light)
      .map((path) => path.replace('color.role.', ''))
      .filter((role) =>
        ['light', 'dark'].some(
          (mode) => valueOf(mode, role) !== valueOf(`${mode}-more-contrast`, role),
        ),
      )
      .filter((role) => !named.includes(role))
    // Bands, notices, the stripes before kickers and code.
    const inList =
      /^(calm|emphasis|ornament|code)\b|^(error|warning|info|success|important)-surface$/
    expect(missing.filter((role) => !inList.test(role))).toEqual([])
    expect(missing.length).toBeGreaterThan(10)
  })

  it.each(cases)('%s in %s mode', (_, mode, roles, cell) => {
    const more = `${mode}-more-contrast`
    if (cell === '<span class="unchanged">unverändert</span>') {
      for (const role of roles) expect(valueOf(more, role), role).toBe(valueOf(mode, role))
      return
    }
    const [, shown, shownMode, name, now, usual] =
      /^<RoleSwatch of="([a-z-]+)" mode="(\w+)" \/>([^<]+)<br>(\d+,\d) statt (\d+,\d)&#8239;:&#8239;1$/.exec(
        cell,
      )!
    expect(shownMode, 'the mode of the swatches').toBe(mode)
    expect(roles, 'the role of the swatches').toContain(shown)
    for (const role of roles) {
      expect(colorOf(name), `${role}: ${name}`).toBe(valueOf(more, role))
      expect(valueOf(mode, role), `${role} has the usual color of the swatches`).toBe(
        valueOf(mode, shown),
      )
    }
    expect(written(contrastOf(more, shown)), 'with more contrast').toBe(now)
    expect(written(contrastOf(mode, shown)), 'usually').toBe(usual)
  })
})
