/**
 * What the manual says about our own decisions: nothing (the association, 2026-12-25). People apply the manual, so a rule
 * stands there with its reason. Numbers, dates, answers and what is still open stand in DECISIONS.md, and what needs a
 * decision goes to the association as a question.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/** The folder of the manual. */
const DOCS = new URL('../../docs/', import.meta.url)

/** What people read of every page: its Markdown without comments of HTML. */
const PAGES = readdirSync(DOCS, { recursive: true })
  .map(String)
  .filter((name) => name.endsWith('.md') && !name.startsWith('.vitepress'))
  .map((name) => ({
    name,
    text: readFileSync(new URL(name, DOCS), 'utf8').replace(/<!--[\s\S]*?-->/g, ''),
  }))

/** What a pattern finds on all pages, each place with a few words around it, so that somebody can search for it. */
function found(pattern: RegExp): string[] {
  return PAGES.flatMap(({ name, text }) =>
    [...text.matchAll(pattern)].map(({ index, 0: words }) => {
      const place = text.slice(Math.max(0, index - 40), index + words.length + 20)
      return `${name}: … ${place.replace(/\s+/g, ' ').trim()} …`
    }),
  )
}

describe('no page', () => {
  it('names one of our decisions by its number: write the reason of the rule instead', () => {
    expect(PAGES.length).toBeGreaterThan(30)
    expect(found(/\bD(?:[-\u2010-\u2015]|&#82(?:08|09);)\d{3}\b/g)).toEqual([])
  })

  it('marks a rule as a proposal: ask the association where a rule needs its decision', () => {
    // „Viele Programme machen dir dafür einen Vorschlag.“ is an ordinary sentence.
    expect(found(/\(Vorschl[aä]g|[,;] Vorschlag\)|[>*]Vorschlag\b/g)).toEqual([])
  })

  it('says who has decided something, or when: write the rule and its reason instead', () => {
    // „Der Vorstand entscheidet darüber.“ in an example is no such sentence.
    const history =
      /\(Entscheidung|(?:hat der|[Dd]er) Verein (?:hat |ha(?:t|be) (?:sich|es|sie|das|noch) )?[^.!?]{0,80}\b(?:entschieden|beschlossen|freigegeben|abgenommen|gewünscht)\b/g
    expect(found(history)).toEqual([])
  })
})
