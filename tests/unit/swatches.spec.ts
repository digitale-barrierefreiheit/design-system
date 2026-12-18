/**
 * Values the manual prints on its color swatches: every hex value is the value of the token the
 * swatch shows, and every contrast value is the ratio of that color to white or to Neutral 950,
 * rounded to one decimal. Two values had been rounded twice and were a tenth too high (Review 1b).
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { wcagContrast } from 'culori'

/** Resolved tokens as written by scripts/build-tokens.mjs. */
const tokens = JSON.parse(
  readFileSync(new URL('../../packages/tokens/json/tokens.json', import.meta.url), 'utf8'),
) as { primitive: Record<string, string> }

/** Primitive token values by the name of their custom property, e.g. `--dbf-color-blue-50`. */
const byProperty = new Map(
  Object.entries(tokens.primitive).map(([name, value]) => [`--dbf-${name.replaceAll('.', '-')}`, value]),
)

/** The colors the manual measures contrast against, as its swatches name them. */
const REFERENCES: Record<string, string | undefined> = {
  Weiß: byProperty.get('--dbf-color-neutral-0'),
  'Neutral&nbsp;950': byProperty.get('--dbf-color-neutral-950'),
}

/** Pages with swatches of primitive colors. */
const PAGES = ['docs/marke/farben.md', 'docs/marke/motive.md']

/** A swatch as written in a page: the token it shows, its name, hex value and contrast values. */
interface Swatch {
  page: string
  property: string
  name: string
  hex: string
  contrasts: { shown: string; reference: string }[]
}

const swatches: Swatch[] = PAGES.flatMap((page) => {
  const source = readFileSync(new URL(`../../${page}`, import.meta.url), 'utf8')
  return [...source.matchAll(/<li class="swatch">([\s\S]*?)<\/li>/g)].flatMap(([, swatch]) => {
    const property = /var\((--dbf-color-[a-z0-9-]+)\)/.exec(swatch)?.[1]
    const hex = /<code>(#[0-9a-f]{6})<\/code>/.exec(swatch)?.[1]
    // Swatches of color roles show no hex value: their value depends on the mode.
    if (!property || !hex || property.startsWith('--dbf-color-role-')) return []
    const name = /<strong>(.*?)<\/strong>/.exec(swatch)?.[1] ?? property
    const contrasts = [...swatch.matchAll(/(\d+,\d)&#8239;:&#8239;1 zu&nbsp;(Weiß|Neutral&nbsp;950)</g)].map(
      ([, shown, reference]) => ({ shown, reference }),
    )
    return [{ page, property, name, hex, contrasts }]
  })
})

describe('color swatches in the manual', () => {
  it('are found on every page', () => {
    for (const page of PAGES) expect(swatches.some((swatch) => swatch.page === page), page).toBe(true)
  })

  it.each(swatches.map((swatch) => [`${swatch.page}: ${swatch.name}`, swatch] as const))(
    '%s shows the value of its token',
    (_, swatch) => {
      expect(byProperty.get(swatch.property), swatch.property).toBe(swatch.hex)
    },
  )

  const contrasts = swatches.flatMap((swatch) =>
    swatch.contrasts.map(
      (contrast) => [`${swatch.name} to ${contrast.reference.replace('&nbsp;', ' ')}`, swatch.hex, contrast] as const,
    ),
  )

  it('print contrast values', () => {
    expect(contrasts.length).toBeGreaterThan(60)
  })

  it.each(contrasts)('%s is the measured contrast, rounded', (_, hex, contrast) => {
    const reference = REFERENCES[contrast.reference]
    expect(reference).toBeDefined()
    const measured = Math.round(wcagContrast(hex, reference!) * 10) / 10
    expect(contrast.shown).toBe(measured.toFixed(1).replace('.', ','))
  })
})
