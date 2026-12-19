/**
 * Generated content with an alternative text, such as `content: '\2060' / ''` on the symbol of a
 * link to another website or `content: ':' / ''` on the gender colon, has a fallback declaration
 * without one before it in the same rule. Browsers that do not know the syntax (Safari before 17.4,
 * Firefox before 128) drop the whole declaration and would draw no symbol and no colon at all.
 *
 * @module
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/** Root of the repository. */
const ROOT = fileURLToPath(new URL('../../', import.meta.url))

/**
 * Lists the style sheets below a folder.
 *
 * @param dir - Folder relative to the root of the repository.
 * @returns Paths relative to the root.
 */
function styleSheets(dir: string): string[] {
  return readdirSync(join(ROOT, dir)).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(join(ROOT, path)).isDirectory()) return styleSheets(path)
    return name.endsWith('.css') ? [path] : []
  })
}

/** The package's style sheets and the manual's own. */
const FILES = [...styleSheets('packages/css'), 'docs/.vitepress/theme/manual.css']

/**
 * Finds `content` declarations with an alternative text that no plain `content` declaration
 * precedes in the same block.
 *
 * @param css - A style sheet.
 * @returns The declarations without a fallback.
 */
function withoutFallback(css: string): string[] {
  let rest = css.replaceAll(/\/\*[\s\S]*?\*\//g, '')
  // The declarations of every block, from the innermost out: each nested block is cut out of the
  // block around it, which keeps its own declarations, such as those of a rule with an `@media`.
  const bodies: string[] = []
  for (let found = true; found; ) {
    found = false
    rest = rest.replaceAll(/\{([^{}]*)\}/g, (_, body: string) => {
      found = true
      bodies.push(body)
      return ';'
    })
  }
  const missing: string[] = []
  for (const body of bodies) {
    let fallback = false
    for (const declaration of body.split(';').map((part) => part.trim())) {
      const content = /^content\s*:\s*(.+)$/s.exec(declaration)?.[1]
      if (content === undefined) continue
      // A slash outside quotes starts the alternative text.
      const alternative = /^(?:'[^']*'|"[^"]*"|[^'"/])*\//.test(content)
      if (!alternative) fallback = true
      else if (!fallback) missing.push(declaration.replaceAll(/\s+/g, ' '))
    }
  }
  return missing
}

describe('generated content with an alternative text', () => {
  it('finds a declaration without a fallback', () => {
    expect(withoutFallback(".a::after { content: '\\2060' / ''; }")).toEqual(["content: '\\2060' / ''"])
    expect(withoutFallback(".a::after { content: ''; content: '\\2060' / ''; }")).toEqual([])
    expect(withoutFallback(".a::after { content: 'a/b'; }")).toEqual([])
    expect(withoutFallback(".a::after { content: '\\2060' / ''; @media print { display: none; } }")).toEqual([
      "content: '\\2060' / ''",
    ])
  })

  it.each(FILES)('%s gives every such declaration a fallback before it', (file) => {
    expect(withoutFallback(readFileSync(join(ROOT, file), 'utf8'))).toEqual([])
  })
})
