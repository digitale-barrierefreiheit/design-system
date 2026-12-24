/**
 * No licence covers the logo, the name and the motifs, and nobody else may look as if they were the
 * association (D-057, D-063, D-097). Whoever looks for a licence finds both, wherever they look: in the
 * file that GitHub shows, in the README, in the folder of the logo, in the package and in the manual.
 */
import { readFileSync } from 'node:fs'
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
      'only as part of the package and only in the two components that show it',
    )
    expect(read('packages/css/LICENSE.md')).toContain('in the two components that show it')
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
