/**
 * Code samples in the manual that quote a rule of the CSS package: the sample shows the rule's
 * declarations as the package holds them, so that the quotation stays true when the rule changes.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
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
