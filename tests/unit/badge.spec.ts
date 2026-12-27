/**
 * Badges in the examples, tables and code samples of the manual (D-105): between a name and its badge stands a comma
 * that nobody sees, without any other space. A space or a line break before it would be underlined in a link up to the
 * badge, and without the comma screen readers would read both as one word. A badge alone in the cell of a table has
 * none. The hidden words behind a number begin with a no-break space.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { glob } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'

/** Folder of the manual's pages. */
const DOCS = fileURLToPath(new URL('../../docs/', import.meta.url))

/** The comma, and the start tags of a badge, whose attributes may stand on another line in a sample. */
const SEPARATOR = /<span\s+class="badge-separator">([^<]*)<\/span>/g
const BADGE = /<span\s+class="badge(?:-count)?(?: badge-[a-z-]+)*">/g

/** Where a badge stands alone: in a cell, in Markdown and in HTML, and in the picture of its parts. */
const ALONE = /(?:\| |<td[^>]*>\s*|<div>)$/

/** A number whose hidden words begin with a plain space, which browsers drop there: „3neue“. */
const PLAIN_SPACE =
  /<span\s+class="badge-count(?: badge-count-quiet)?">[^<]*<span\s+class="visually-hidden">\s/g

it('stands right behind its name with a comma between them, or alone in a cell', async () => {
  const found: string[] = []
  let badges = 0
  for await (const path of glob('**/*.md', { cwd: DOCS })) {
    const text = readFileSync(DOCS + path, 'utf8')
    const tell = (index: number) =>
      found.push(`${path}: ${text.slice(Math.max(0, index - 40), index + 60)}`)
    for (const { 0: tag, 1: comma, index } of text.matchAll(SEPARATOR)) {
      const next = text.slice(index + tag.length)
      if (comma !== ', ' || /\s$/.test(text.slice(0, index)) || next.search(BADGE) !== 0)
        tell(index)
    }
    for (const { index } of text.matchAll(PLAIN_SPACE)) tell(index)
    for (const { index } of text.matchAll(BADGE)) {
      badges++
      const before = text.slice(0, index)
      if (!before.endsWith('>, </span>') && !ALONE.test(before)) tell(index)
    }
  }
  expect(found).toEqual([])
  expect(badges).toBeGreaterThan(10)
})
