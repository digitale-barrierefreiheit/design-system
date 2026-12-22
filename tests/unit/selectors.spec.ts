/**
 * Selectors that browsers drop: `:has()` cannot hold another `:has()`, and a rule with one is
 * dropped as a whole, without a warning – a container query for a row of toggle buttons and the
 * dividers after unavailable parts silently did nothing that way. Every style sheet of the CSS
 * package and the manual's own classes are checked; comments are left out.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/** The repository's root. */
const ROOT = new URL('../../', import.meta.url)

/** The style sheets that the package and the manual write by hand. */
const SHEETS = [
  ...readdirSync(new URL('packages/css/', ROOT), { recursive: true })
    .map(String)
    .filter((name) => name.endsWith('.css'))
    .map((name) => `packages/css/${name}`),
  'docs/.vitepress/theme/manual.css',
]

/**
 * Finds every `:has(` that opens inside the parentheses of another.
 *
 * @param css - A style sheet.
 * @returns The selectors around each nested `:has(`, shortened.
 */
function nested(css: string): string[] {
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const found: string[] = []
  for (const match of code.matchAll(/:has\(/g)) {
    let depth = 1
    for (let index = match.index + match[0].length; depth > 0 && index < code.length; index++) {
      if (code.startsWith(':has(', index)) {
        found.push(code.slice(match.index, match.index + 100).replace(/\s+/g, ' '))
        break
      }
      if (code[index] === '(') depth++
      else if (code[index] === ')') depth--
    }
  }
  return found
}

describe('selectors', () => {
  it('finds the style sheets', () => {
    expect(SHEETS.length).toBeGreaterThan(5)
  })

  for (const sheet of SHEETS) {
    it(`${sheet}: no :has() inside another :has()`, () => {
      expect(nested(readFileSync(new URL(sheet, ROOT), 'utf8'))).toEqual([])
    })
  }

  it('would find one', () => {
    expect(nested('.a:has(+ .b:not(:has(> .c))) {}')).toHaveLength(1)
    expect(nested('.a:has(+ .b > .c:enabled):not(:has(> .d)) {}')).toEqual([])
  })
})
