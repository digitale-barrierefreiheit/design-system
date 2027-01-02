/**
 * Examples of the manual (D-083): what needs a script to do what its page says – to answer the Enter key, to
 * count, to take a possibility with the Tab key, to free a field, to say why a gray button in a toolbar does
 * nothing, to hold the title of an accordion in its place, to tell screen readers that a menu with room is open or that names in a row are Tabs, to open a dialog
 * or to close a popover that the focus has left – comes from the library of Vue components wherever people can
 * use it. As plain HTML it would look right and do less than its page says. Only pictures, which nobody can
 * use, hold it as plain HTML.
 *
 * And a button or a link that shows only a symbol carries the class that makes it round, in examples and in code
 * samples: CSS cannot tell it from one with a symbol and words. Nor can it count letters: segments that promise short
 * words have none longer than five letters, no symbol and no frame around them that makes all equally wide.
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
  /class="[^"]*(?:\b(?:toggle-button-control|segment-control|switch-control|field-dropdown-control|field-password-button|field-code|popover-button|dialog|callout|data-table|selection-list)\b|(?<=[" ])accordion[" ])|<dialog\b|\scommandfor=|\sdata-(?:limit|enables)=|stage"><nav class="navigation navigation-row"[^>]*><details|class="toolbar"[\s\S]*?\saria-disabled=|(?<!demo-column-phone">)<div class="tabs["\s]|<div class="(?:carousel|ribbon|field rich-text-editor)["\s]/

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

describe('the examples and the code samples of the manual', () => {
  it('name every button and link that shows only a symbol, which is round then', async () => {
    const alone =
      /<(button|a)\b[^>]*\bclass="([^"]*\bbutton(?:-secondary|-quiet)?\b[^"]*)"[^>]*>\s*<span class="icon [^>]*><\/span>\s*<span class="visually-hidden">[^<]*<\/span>\s*<\/\1>/g
    const found: string[] = []
    const nameless: string[] = []
    for await (const path of glob('**/*.md', { cwd: DOCS }))
      for (const [html, , classes] of readFileSync(DOCS + path, 'utf8').matchAll(alone)) {
        found.push(path)
        // The cross of a dialog and the eye in a password field have classes of their own, which do the same.
        if (!/\b(?:button-icon-only|dialog-close|field-password-button)\b/.test(classes))
          nameless.push(`${path}: ${html}`)
      }
    expect(new Set(found).size, 'pages that show one').toBeGreaterThan(3)
    expect(nameless).toEqual([])
  })

  it('promise short words only for segments whose words have at most five letters', async () => {
    const groups =
      /<(fieldset|div)\b[^>]*\bclass="[^"]*\bsegmented-button-short-words\b[\s\S]*?<\/\1>/g
    const counts: number[] = []
    const wrong: string[] = []
    for await (const path of glob('**/*.md', { cwd: DOCS }))
      for (const [html] of readFileSync(DOCS + path, 'utf8').matchAll(groups)) {
        const words = [...html.matchAll(/<input\b[^>]*>([^<]*)<\/label>/g)].map(([, word]) =>
          word.trim(),
        )
        counts.push(words.length)
        const isLong = words.some((word) => word.length > 5)
        if (isLong || /class="icon |segmented-button-equal/.test(html))
          wrong.push(`${path}: ${words.join(', ')}`)
      }
    expect(counts.length).toBeGreaterThan(1)
    expect(Math.min(...counts), 'segments in each').toBeGreaterThan(1)
    expect(wrong).toEqual([])
  })
})
