/**
 * No licence covers the logo, the name and the motifs, and nobody else may look as if they were the
 * association (D-057, D-063, D-097). Whoever looks for a licence finds both, wherever they look: in the
 * file that GitHub shows, in the README, in the folder of the logo, in the package and in the manual.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * Reads a file of the repository.
 *
 * @param path - Path from the root of the repository.
 * @returns Its text with single spaces instead of line breaks.
 */
function read(path: string): string {
  return readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8').replace(/\s+/g, ' ')
}

const ENDORSED = 'look as if it came from the association or as if the association endorsed it'

describe('what no licence covers', () => {
  it.each(['LICENSE', 'README.md', 'brand/README.md', 'packages/css/LICENSE.md'])(
    '%s names logo, name and motifs and forbids to look like the association',
    (path) => {
      const text = read(path)
      for (const part of ['logo', 'Digitale Barrierefreiheit e.V.', 'motifs taken from', ENDORSED])
        expect(text, part).toContain(part)
      expect(text).toMatch(/all rights reserved|keeps all rights|all rights are reserved/i)
    },
  )

  it('the page „Lizenzen“ says it in a section of its own', () => {
    const page = read('docs/lizenzen.md')
    const section = page.split('{#im-namen-des-vereins}')[1]?.split(' ## ')[0]
    expect(page).toContain('An diesen Teilen behält der Verein alle Rechte:')
    expect(section).toContain('Keine davon erlaubt dir, als unser Verein aufzutreten.')
    expect(section).toContain('dass wir etwas gesagt haben, wenn das nicht stimmt')
    expect(section).toContain('als käme sie vom Verein oder als würde er sie empfehlen')
    expect(section).toContain('mailto:verein@digitale-barrierefreiheit.org')
  })

  it('the page about the CSS package leads to that section', () => {
    expect(read('docs/digital/bausteine.md')).toContain('](/lizenzen#im-namen-des-vereins)')
  })

  it('LICENSE takes nothing back that is free, and grants no more of the ring than the package does', () => {
    const licence = read('LICENSE')
    expect(licence).toContain(
      'the symbol "Wichtig", and the lines that the CSS draws around a callout and beside a quotation',
    )
    expect(licence).toContain(
      'only as part of the package and only in the five places that packages/css/LICENSE.md names',
    )
    const css = read('packages/css/LICENSE.md')
    expect(css).toContain(
      'in five places: the emphasis band (`.band-emphasis`), the opening of a page (`.opening-with-ring`), the loading button (`.button[aria-busy]`), the loading sign (`.loading`) and the ring of a goal (`.goal-ring`)',
    )
    // Everybody may open a page or show a goal with the ring, but nobody's page or collection may look like one of
    // the association.
    expect(css).toContain(
      'If a page begins with the ring, your own name or logo stands above it. If you collect money with such a goal, say whose collection it is.',
    )
    const page = read('docs/lizenzen.md')
    expect(page).toContain(
      'Beginnt deine Seite mit dem Ring, steht darüber dein eigener Name oder dein Logo. Sammelst du mit einem Ziel Geld, schreib dazu, wer es sammelt.',
    )
    for (const place of ['band-emphasis', 'opening-with-ring', 'loading', 'goal-ring'])
      expect(page).toContain(`(\`.${place}\`)`)
  })

  it('every class of the package that shows the ring has its place in the licence', () => {
    const styles = ['bricks/layout', 'bricks/page', 'components/button', 'components/progress']
    const shown = readdirSync(new URL('../../packages/css/', import.meta.url), { recursive: true })
      .map(String)
      .filter((file) => file.endsWith('.css') && !file.startsWith('node_modules'))
      .filter((file) => /@apply[^;]*\bmotif-ring-outer\b/.test(read(`packages/css/${file}`)))
    expect(shown.sort()).toEqual(styles.map((name) => `${name}.css`))
    // The class whose rule holds each of them, also inside a rule for a pseudo-element.
    const shownBy = (path: string) => {
      const css = readFileSync(new URL(`../../packages/css/${path}.css`, import.meta.url), 'utf8')
      return [...css.matchAll(/@apply[^;]*\bmotif-ring-outer\b/g)].map(({ index }) =>
        [...css.slice(0, index).matchAll(/^ {2}(\.[a-z-]+)/gm)].map(([, name]) => name).at(-1),
      )
    }
    expect(shownBy('components/progress')).toEqual(['.loading', '.goal-ring'])
    expect(shownBy('bricks/page')).toEqual(['.opening-with-ring'])
  })

  it('LICENSE says it before the text of the MIT License, which stays as others know it', () => {
    const licence = read('LICENSE')
    const text = (all: string) => all.slice(all.indexOf('Permission is hereby granted')).trim()
    expect(licence.indexOf('It does not cover:')).toBeGreaterThan(0)
    expect(licence.indexOf('It does not cover:')).toBeLessThan(
      licence.indexOf('MIT License Copyright'),
    )
    expect(text(licence)).toBe(text(read('packages/css/LICENSES/tabler-icons.txt')))
  })
})
