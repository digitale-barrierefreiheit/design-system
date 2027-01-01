/**
 * Code samples in the manual that quote a rule of the CSS package: the sample shows the rule's
 * declarations as the package holds them, so that the quotation stays true when the rule changes.
 * And the scripts that the pages print for websites without Vue: people put several of them into one file,
 * and two that gave one name to different functions would stop all of it.
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/** A rule the manual quotes: the page, the selector and the file of the CSS package. */
const QUOTATIONS = [{ page: 'docs/marke/typografie.md', selector: '.numeric', file: 'packages/css/bricks/content.css' }]

/** Reads a file of the repository. */
const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

/** The declarations of the first rule with this selector, without comments, one per entry. */
function declarations(css: string, selector: string): string[] | undefined {
  const plain = css.replaceAll(/\/\*[\s\S]*?\*\//g, '')
  const escaped = selector.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const body = new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^{}]*)\\}`).exec(plain)?.[1]
  return body
    ?.split(';')
    .map((declaration) => declaration.trim().replaceAll(/\s+/g, ' '))
    .filter(Boolean)
}

describe('code samples that quote the CSS package', () => {
  it.each(QUOTATIONS.map((quotation) => [`${quotation.page}: ${quotation.selector}`, quotation] as const))(
    '%s shows the rule as the package holds it',
    (_, { page, selector, file }) => {
      const samples = [...read(page).matchAll(/```css\n([\s\S]*?)```/g)].map(([, sample]) => sample)
      const quoted = samples.map((sample) => declarations(sample, selector)).find(Boolean)
      expect(quoted, `${page} has no sample of ${selector}`).toBeDefined()
      expect(quoted).toEqual(declarations(read(file), selector))
    },
  )
})

describe('regions that screen readers read out', () => {
  // Heard with Orca 48.1 on 2026-12-26: in Firefox none of 12 messages in `role="alert"` and all 24 in a `<div>` with
  // `aria-live="assertive"`, as in the tests of Roselli (2026); in Chromium a whole Notice in `role="status"` 7 times
  // of 20 and with `aria-live="polite"` 12 times of 12. Only an Error Summary has a role: it comes together with its
  // content and takes the focus.
  const pages = readdirSync(new URL('../../docs/komponenten', import.meta.url)).filter((page) => page.endsWith('.md'))
  it.each(pages)('%s has no role around a Notice or an urgent error', (page) => {
    const code = [...read(`docs/komponenten/${page}`).matchAll(/^```(\w+)\n([\s\S]*?)^```|^<figure[\s\S]*?^<\/figure>/gm)]
    const uses = code.filter(([block]) => /role=["']alert|role=["']status["'][^>]*>\s*<div class="notice/.test(block))
    expect(uses.length).toBe(page === 'error-summary.md' ? 1 : 0)
  })
})

describe('HTML that the pages print', () => {
  // Many websites allow their pages files from their own server only, which keeps foreign scripts out
  // (docs/layouts/website.md, „Nur eigene Dateien“). There no script, no style sheet and no handler inside the HTML
  // works, and no `style` attribute either: these three pages show one, which the page about websites names.
  const WITH_STYLE = ['docs/digital/bausteine.md', 'docs/layouts/landingpage.md', 'docs/layouts/projekte.md']
  const pages = ['digital', 'komponenten', 'layouts', 'marke'].flatMap((folder) =>
    readdirSync(new URL(`../../docs/${folder}/`, import.meta.url))
      .filter((name) => name.endsWith('.md'))
      .map((name) => `docs/${folder}/${name}`),
  )
  const htmlOf = (page: string) => [...read(page).matchAll(/^```html\n([\s\S]*?)^```/gm)].map(([, html]) => html).join('\n')

  it('names scripts and style sheets by their files', () => {
    const inside = pages.flatMap((page) =>
      [...htmlOf(page).matchAll(/<script\b(?![^>]*\ssrc=)[^>]*>|<style\b|\son[a-z]+="|href="javascript:/g)].map(
        ([part]) => `${page}: ${part}`,
      ),
    )
    expect(inside).toEqual([])
    expect(pages.filter((page) => /<script\b/.test(htmlOf(page))).length).toBeGreaterThan(2)
  })

  it('holds a `style` attribute only where the author of a page decides', () => {
    expect(pages.filter((page) => /\sstyle="/.test(htmlOf(page)))).toEqual(WITH_STYLE)
  })

  it('gets no style from a script as text, which such a website would drop as well', () => {
    const scripts = pages.flatMap((page) => [...read(page).matchAll(/```js\n([\s\S]*?)```/g)].map(([, script]) => `${page}: ${script}`))
    expect(scripts.filter((script) => /setAttribute\(\s*'style'|createElement\('style'\)|cssText|<style/.test(script))).toEqual([])
  })
})

describe('scripts that the pages print', () => {
  it('can stand in one file, without two of them giving one name to different things', () => {
    const pages = ['digital', 'komponenten', 'layouts'].flatMap((folder) =>
      readdirSync(new URL(`../../docs/${folder}/`, import.meta.url))
        .filter((name) => name.endsWith('.md'))
        .map((name) => `docs/${folder}/${name}`),
    )
    const scripts = pages
      .flatMap((page) => [...read(page).matchAll(/```js\n([\s\S]*?)```/g)].map(([, script]) => script))
      // The names that a script imports stand in the same file as all others.
      .map((script) =>
        script.replaceAll(/^import (\{[^}]*\}) from '[^']+'$/gm, (_, names) => `const ${names.replaceAll(' as ', ': ')} = {}`),
      )
    expect(scripts.length).toBeGreaterThan(6)
    // Like a module, a block in strict mode takes no second function or constant with the same name. It is read, not run.
    const inOneFile = () => new Function(`'use strict'; {${scripts.join('\n')}}`)
    expect(inOneFile).not.toThrow()
  })
})
