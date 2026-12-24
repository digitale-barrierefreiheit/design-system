/**
 * What lies above a page (D-094): a dialog, a popover and the sign of a tooltip. In the HTML they stand wherever
 * their button stands, also on a band whose roles they would inherit: white words on a white surface. So the
 * surface takes back every role that any other surface sets. It also has to be told from the page behind it,
 * from which a dialog takes the light with the role `backdrop`; no test of single roles sees that mixture.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { formatHex, parse, wcagContrast } from 'culori'

const read = (path: string): string =>
  readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

const REFERENCE = read('packages/css/reference.css')
const BASE = read('packages/css/base.css')
const tokens = JSON.parse(read('packages/tokens/json/tokens.json')) as {
  primitive: Record<string, number>
  roles: Record<string, Record<string, string>>
}

/** The roles that a utility sets, by its name. */
const rolesOf = new Map(
  [...REFERENCE.matchAll(/^@utility (roles-[\w-]+) \{([\s\S]*?)^\}/gm)].map(([, name, block]) => [
    name,
    [...block.matchAll(/--dbf-color-role-([\w-]+):/g)].map(([, role]) => role),
  ]),
)

describe('the roles of a surface above a page', () => {
  const page = rolesOf.get('roles-page')!
  const surfaces = [...rolesOf].filter(([name]) => name !== 'roles-page')

  it.each(surfaces)('take back what %s sets', (name, roles) => {
    // Its background is its own, that of a raised card.
    const missing = roles.filter((role) => role !== 'background' && !page.includes(role))
    expect(missing, `set by ${name} and not by roles-page`).toEqual([])
  })

  it('come from the page itself', () => {
    const missing = page.filter(
      (role) =>
        !BASE.includes(`--dbf-page-${role}: var(--dbf-color-role-${role});`) ||
        !REFERENCE.includes(`--dbf-color-role-${role}: var(--dbf-page-${role});`),
    )
    expect(page.length).toBeGreaterThan(15)
    expect(missing).toEqual([])
  })
})

/** Lays one color over another, as strongly as the token says, as the browser does. */
const over = (above: string, below: string, share: number): string => {
  const [a, b] = [parse(above)!, parse(below)!] as { r: number; g: number; b: number }[]
  const mix = (one: number, other: number) => one * share + other * (1 - share)
  return formatHex({ mode: 'rgb', r: mix(a.r, b.r), g: mix(a.g, b.g), b: mix(a.b, b.b) })
}

/** A contrast as the pages write it. */
const written = (contrast: number): string =>
  `${contrast.toFixed(1).replace('.', ',')}&#8239;:&#8239;1`

const DIALOG = read('docs/komponenten/dialog.md')

describe.each(['light', 'dark', 'light-more-contrast', 'dark-more-contrast'])(
  'what lies above a page in %s mode',
  (mode) => {
    const color = (role: string): string => tokens.roles[mode][`color.role.${role}`]
    const dark = (role: string): string =>
      tokens.roles[mode.replace('light', 'dark')][`color.role.${role}`]
    const surface = color(mode.endsWith('more-contrast') ? 'background' : 'surface-raised')
    const behind = over(color('backdrop'), color('background'), tokens.primitive['tint.backdrop'])

    it('ends with an edge of 3 : 1 against the darker page behind it', () => {
      const edges = [surface, color('border-control')].map((edge) => wcagContrast(edge, behind))
      expect(Math.max(...edges)).toBeGreaterThanOrEqual(3)
    })

    it('leaves the words behind it recognizable, and clearly weaker than its own', () => {
      const words = over(color('backdrop'), color('text'), tokens.primitive['tint.backdrop'])
      expect(wcagContrast(words, behind)).toBeGreaterThan(1.8)
      expect(wcagContrast(words, behind)).toBeLessThan(3)
    })

    it.each([
      ['error', 7],
      ['selected', 3],
      ['border-control', 3],
    ])('carries %s with %d : 1, as in a form on the page', (role, minimum) => {
      expect(wcagContrast(color(role), surface)).toBeGreaterThanOrEqual(minimum)
    })

    it('shows the sign of a tooltip on the page, with words of 7 : 1 on it', () => {
      const sign = dark('surface-calm')
      expect(wcagContrast(dark('text'), sign)).toBeGreaterThanOrEqual(7)
      const edges = [sign, dark('border-control')].map((edge) =>
        wcagContrast(edge, color('background')),
      )
      expect(Math.max(...edges)).toBeGreaterThanOrEqual(3)
    })

    if (!mode.endsWith('more-contrast'))
      it('has the contrasts that the page of the dialog names', () => {
        const words = over(color('backdrop'), color('text'), tokens.primitive['tint.backdrop'])
        const edge = mode === 'light' ? surface : color('border-control')
        const [row] = DIALOG.match(
          new RegExp(
            `^\\| Rand des Dialogs: .*\\| ${mode === 'light' ? 'hell' : 'dunkel'} \\|.*$`,
            'm',
          ),
        )!
        expect(row).toContain(`| ${written(wcagContrast(edge, behind))} |`)
        const [sentence] = DIALOG.match(/^Der Text der Seite hinter dem Dialog .*$/m)!
        expect(sentence).toContain(written(wcagContrast(words, behind)))
      })
  },
)
