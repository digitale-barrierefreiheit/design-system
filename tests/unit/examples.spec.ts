/**
 * Examples of the manual (D-083): a control that needs a script to do what its page says – to answer the
 * Enter key, to count, to take a possibility with the Tab key, to free a field – comes from the library of
 * Vue components wherever people can use it. As plain HTML it would look right and do less than its page
 * says. Only pictures, which nobody can use, hold such a control as plain HTML.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { glob } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/** Folder of the manual's pages. */
const DOCS = fileURLToPath(new URL('../../docs/', import.meta.url))

/** What gives a control away that needs a script: its class, or the attribute that a script reads. */
const NEEDS_SCRIPT =
  /class="[^"]*\b(?:toggle-button-control|segment-control|switch-control|field-dropdown-control)\b|\sdata-(?:limit|enables)=/

/** The start tag of a stage, and whether people can use what it holds. */
const STAGE = /<div class="example-stage[^>]*>/

/** An example of a page. */
interface Example {
  /** Page and caption, to find it. */
  name: string
  /** Its HTML. */
  html: string
  /** Whether it is a picture, which nobody can use. */
  isPicture: boolean
}

/**
 * Reads the examples of all pages, without the code samples.
 *
 * @returns The examples, page by page.
 */
async function readExamples(): Promise<Example[]> {
  const examples: Example[] = []
  for await (const path of glob('**/*.md', { cwd: DOCS })) {
    const text = readFileSync(DOCS + path, 'utf8').replaceAll(/^```[\s\S]*?^```$/gm, '')
    for (const [html] of text.matchAll(/<figure class="example\b[\s\S]*?<\/figure>/g)) {
      const caption = /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/.exec(html)?.[1] ?? ''
      examples.push({
        name: `${path}: ${caption.replaceAll(/<[^>]*>/g, '')}`,
        html,
        isPicture: /\sinert\b/.test(STAGE.exec(html)?.[0] ?? ''),
      })
    }
  }
  return examples
}

describe('the examples of the manual', () => {
  it('hold a control that needs a script only as a component of the library or in a picture', async () => {
    const examples = await readExamples()
    const plain = examples.filter(({ html }) => NEEDS_SCRIPT.test(html))
    expect(plain.length).toBeGreaterThan(0)
    expect(plain.filter(({ isPicture }) => !isPicture).map(({ name }) => name)).toEqual([])
    expect(examples.some(({ html }) => html.includes('<Dbf'))).toBe(true)
  })
})
