/**
 * Examples of the manual (D-083): what needs a script to do what its page says – to answer the Enter key, to
 * count, to take a possibility with the Tab key, to free a field, to hold the title of an accordion in its
 * place, to tell screen readers that a menu with room is open or that names in a row are Tabs, to open a dialog
 * or to close a popover that the focus has left – comes from the library of Vue components wherever people can
 * use it. As plain HTML it would look right and do less than its page says. Only pictures, which nobody can
 * use, hold it as plain HTML.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { glob } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/** Folder of the manual's pages. */
const DOCS = fileURLToPath(new URL('../../docs/', import.meta.url))

/**
 * What gives away that a script is needed: a class, or the attribute that a script reads. A row that folds
 * under a menu needs one where it has room for all entries, as in the whole width of a stage; in a column as
 * narrow as on a phone its menu is always there. So do Tabs, except in such a column (`demo-column-phone`), where
 * they are links above their sections.
 */
const NEEDS_SCRIPT =
  /class="[^"]*(?:\b(?:toggle-button-control|segment-control|switch-control|field-dropdown-control|popover-button)\b|(?<=[" ])accordion[" ])|<dialog\b|\scommandfor=|\sdata-(?:limit|enables)=|stage"><nav class="navigation navigation-row"[^>]*><details|(?<!demo-column-phone">)<div class="tabs["\s]/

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
  it('hold what needs a script only as a component of the library or in a picture', async () => {
    const examples = await readExamples()
    const plain = examples.filter(({ html }) => NEEDS_SCRIPT.test(html))
    expect(plain.length).toBeGreaterThan(0)
    expect(plain.filter(({ isPicture }) => !isPicture).map(({ name }) => name)).toEqual([])
    expect(examples.some(({ html }) => html.includes('<Dbf'))).toBe(true)
  })
})
