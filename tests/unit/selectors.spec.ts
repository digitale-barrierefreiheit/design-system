/**
 * Selectors that browsers drop: `:has()` cannot hold another `:has()`, and a rule with one is
 * dropped as a whole, without a warning – a container query for a row of toggle buttons and the
 * dividers after unavailable parts silently did nothing that way. And rules for a pointer that hold
 * on a touchscreen too: browsers keep `:hover` on what somebody has tapped last, so every such rule
 * stands in `@media (hover: hover)`. Every style sheet of the CSS package and the manual's own
 * classes are checked; comments are left out.
 *
 * More contrast has two ways, the setting of a device and the button of a page (D-088): a rule that asked
 * the device alone would miss the button, so every rule takes the variants `more-contrast:` and
 * `standard-contrast:` of reference.css, which ask both. Like `dark:` they put a selector on the root
 * element, and no browser knows such a selector behind a pseudo-element: `before:dark:…` holds nowhere.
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

/**
 * Finds every rule for a pointer that does not ask whether the device has one. What holds only while no
 * pointer rests on something (`:not(:hover)`) is no such rule.
 *
 * @param css - A style sheet.
 * @returns The selectors of these rules, shortened.
 */
function unguarded(css: string): string[] {
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const found: string[] = []
  const around: string[] = []
  let start = 0
  for (let index = 0; index < code.length; index++) {
    if (code[index] === ';') start = index + 1
    else if (code[index] === '}') {
      around.pop()
      start = index + 1
    } else if (code[index] === '{') {
      const rule = code.slice(start, index).trim()
      around.push(rule)
      start = index + 1
      const isForPointer = rule.replaceAll(':not(:hover)', '').includes(':hover')
      if (isForPointer && !around.some((outer) => outer.includes('(hover: hover)')))
        found.push(rule.slice(0, 100).replace(/\s+/g, ' '))
    }
  }
  return found
}

/** Where a style sheet asks the device itself for more contrast, and how often. */
const ASKS_FOR_CONTRAST: Record<string, number> = {
  // The variants themselves.
  'packages/css/reference.css': 2,
  // The button is missing where the device asks already.
  'packages/css/components/color-scheme-switch.css': 1,
  // A frame that only people see whose device knows the question.
  'packages/css/components/dialog.css': 1,
  // Written by the token build, which asks both ways itself; contrast.spec.ts and more-contrast.e2e.spec.ts look at it.
  'packages/css/theme.css': 2,
  'packages/css/tokens.css': 3,
}

/** The variants that put a selector on the root element, written behind one that leads to a pseudo-element. */
const BEHIND_PSEUDO_ELEMENT =
  /(?:before|after|placeholder|marker|selection|backdrop|file|first-letter|first-line):(?:[\w-]+:)*(?:dark|more-contrast|standard-contrast|contrast-more):[^\s;]+/g

describe('selectors', () => {
  it('finds the style sheets', () => {
    expect(SHEETS.length).toBeGreaterThan(5)
  })

  for (const sheet of SHEETS) {
    it(`${sheet}: no :has() inside another :has()`, () => {
      expect(nested(readFileSync(new URL(sheet, ROOT), 'utf8'))).toEqual([])
    })
  }

  for (const sheet of SHEETS) {
    it(`${sheet}: no look of a pointer on a touchscreen`, () => {
      expect(unguarded(readFileSync(new URL(sheet, ROOT), 'utf8'))).toEqual([])
    })
  }

  for (const sheet of SHEETS) {
    it(`${sheet}: asks for more contrast by the variants, in front of a pseudo-element`, () => {
      const code = readFileSync(new URL(sheet, ROOT), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
      expect(code.match(/prefers-contrast/g)?.length ?? 0).toBe(ASKS_FOR_CONTRAST[sheet] ?? 0)
      expect(code.match(BEHIND_PSEUDO_ELEMENT) ?? []).toEqual([])
    })
  }

  it('would find a variant behind a pseudo-element', () => {
    expect('before:dark:bg-text'.match(BEHIND_PSEUDO_ELEMENT)).toHaveLength(1)
    expect('after:hover:more-contrast:border-2'.match(BEHIND_PSEUDO_ELEMENT)).toHaveLength(1)
    expect('more-contrast:before:border-2 dark:after:bg-text'.match(BEHIND_PSEUDO_ELEMENT)).toBeNull()
  })

  it('would find a rule for a pointer that does not ask for one', () => {
    expect(unguarded('.a { &:hover { color: red; } }')).toEqual(['&:hover'])
    expect(unguarded('@media (hover: hover) { .a { &:hover { color: red; } } }')).toEqual([])
    expect(unguarded('.a:is(.b, :not(:hover)) > .c { color: red; }')).toEqual([])
  })

  it('would find one', () => {
    expect(nested('.a:has(+ .b:not(:has(> .c))) {}')).toHaveLength(1)
    expect(nested('.a:has(+ .b > .c:enabled):not(:has(> .d)) {}')).toEqual([])
  })
})
