/**
 * What the manual says about its decisions (docs/.vitepress/decisions.ts, D-095): which words of a text are marks, which
 * decisions a page names, and the addresses of their entries on GitHub. The expected addresses are those that GitHub
 * itself gave the headings of DECISIONS.md on 2026-12-24.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  anchorOnGithub,
  decisionsIn,
  decisionsOf,
  splitMarks,
} from '../../docs/.vitepress/decisions'

/** The repository's root. */
const ROOT = new URL('../../', import.meta.url)

/** The headings of all decisions. */
const HEADINGS = [
  ...readFileSync(new URL('DECISIONS.md', ROOT), 'utf8').matchAll(/^### (D-\d{3} .+)$/gm),
].map(([, heading]) => heading.trim())

/** The Markdown of every page of the manual. */
const PAGES = readdirSync(new URL('docs/', ROOT), { recursive: true })
  .map(String)
  .filter((name) => name.endsWith('.md') && !name.startsWith('.vitepress'))
  .map((name) => ({ name, text: readFileSync(new URL(`docs/${name}`, ROOT), 'utf8') }))

/** Splits a text in pieces, as links and code divide it, and writes „[…]“ around its marks. */
function marked(...pieces: string[]): string {
  return pieces
    .flatMap(splitMarks)
    .map(({ html, content }) => (!html ? content : content.startsWith('</') ? ']' : '['))
    .join('')
}

describe('the marks in a text', () => {
  it.each([
    [['Regel (Vorschlag). Und (siehe oben).'], 'Regel [(Vorschlag).] Und (siehe oben).'],
    [
      ['Zwei (Vorschläge D‑081 und D‑084), drei (Entscheidungen D‑042 bis D‑044).'],
      'Zwei [(Vorschläge D‑081] [und D‑084),] drei [(Entscheidungen D‑042] [bis D‑044).]',
    ],
    // The build joins „…“ to the word before it.
    [['„(Entscheidung\u00a0…)“ heißt'], '„[(Entscheidung\u00a0…)]“ heißt'],
    // With other words in the parentheses only „Vorschlag“ or „Entscheidung“ with its number is the mark.
    [
      ['Regel (Vorschlag D‑081, siehe ', 'Symbole (neu)', '). Weiter'],
      'Regel ([Vorschlag D‑081], siehe Symbole (neu)). Weiter',
    ],
    [
      ['Symbol (Vorschlag D‑056, vorerst zurückgestellt)'],
      'Symbol ([Vorschlag D‑056], vorerst zurückgestellt)',
    ],
    [
      ['Feld (', 'disabled', ', Entscheidung D‑071): so'],
      'Feld (disabled, [Entscheidung D‑071]): so',
    ],
    [
      ['(1 KB sind 1.024 Byte; Entscheidung D‑053)'],
      '(1 KB sind 1.024 Byte; [Entscheidung D‑053])',
    ],
    [
      ['(Vorschlag, eine Ausnahme von Entscheidung D‑074)'],
      '([Vorschlag], eine Ausnahme von Entscheidung D‑074)',
    ],
    // In a sentence the words say something about the matter.
    [
      ['Nach Entscheidung D‑068 (siehe oben), gesammelt im Vorschlag D‑081.'],
      'Nach Entscheidung D‑068 (siehe oben), gesammelt im Vorschlag D‑081.',
    ],
    // As raw HTML writes the hyphen.
    [['Folie (Entscheidung D&#8209;091).'], 'Folie [(Entscheidung D&#8209;091).]'],
  ])('%j', (pieces, expected) => {
    expect(marked(...pieces)).toBe(expected)
  })
})

describe('the decisions that a page names', () => {
  it('are each listed once, in the order of their numbers, with every number of a range', () => {
    expect(decisionsIn('D&#8209;042 bis D&#8209;044, D‑091, D&#8209;008, D‑091')).toEqual([
      'D-008',
      'D-042',
      'D-043',
      'D-044',
      'D-091',
    ])
  })

  it('become links with the title of their entry, and a page without any gets no list', () => {
    expect(decisionsOf('Keine Nummer.')).toBe('')
    expect(decisionsOf('Aufrufe (Entscheidung D&#8209;026).')).toContain(
      '- [**D&#8209;026** Button shape follows the reading direction (replaces proposal D&#8209;016)](https://github.com/digitale-barrierefreiheit/design-system/blob/main/DECISIONS.md#d-026-button-shape-follows-the-reading-direction-replaces-proposal-d-016){lang=en}',
    )
    expect(() => decisionsOf('(Entscheidung D&#8209;999)')).toThrow('D-999')
  })

  it('are introduced with the first number of the list as an example', () => {
    expect(decisionsOf('Erst D&#8209;091, dann D&#8209;026.')).toContain(
      'Nummern wie D&#8209;026 stehen',
    )
  })

  it('keep German words in their English titles in a German voice', () => {
    const list = decisionsOf(
      HEADINGS.map((heading) => heading.slice(0, 5).replace('-', '\u2011')).join(' '),
    )
    const titles = [...list.matchAll(/^- \[(.+)\]\(/gm)].map(([, title]) => title)
    expect(titles.length).toBe(HEADINGS.length)
    expect(titles.join('\n')).toContain(
      '**D&#8209;032** <span lang="de">Leichte Sprache</span> for every important page',
    )
    // German letters stand in German words only, so a new title with such a word fails here.
    const english = titles.map((title) => title.replace(/<span lang="de">[^<]*<\/span>/g, ''))
    expect(english.filter((title) => /[äöüß]|D-\d{3}/i.test(title))).toEqual([])
    expect(
      english.filter((title) => /Sprache|Wichtig|Nachhall|Ebenen|Einschr/.test(title)),
    ).toEqual([])
  })

  it('are written on every page with a hyphen that the list knows, and all have an entry', () => {
    expect(PAGES.length).toBeGreaterThan(30)
    for (const { name, text } of PAGES) {
      expect(text.match(/\bD[-–]\d{3}\b/g), `${name}: a hyphen that breaks`).toBeNull()
      expect(() => decisionsOf(text), name).not.toThrow()
    }
    expect(PAGES.filter(({ text }) => decisionsOf(text)).length).toBeGreaterThan(25)
  })
})

describe('the addresses of the entries', () => {
  it.each([
    ['D-012 Wording: „Menschen mit Einschränkungen“', 'd-012-wording-menschen-mit-einschränkungen'],
    [
      "D-016 Buttons in the shape of the logo's stripes (replaced by D-026)",
      'd-016-buttons-in-the-shape-of-the-logos-stripes-replaced-by-d-026',
    ],
    [
      'D-053 File sizes in KB and MB, counted in 1,024',
      'd-053-file-sizes-in-kb-and-mb-counted-in-1024',
    ],
    [
      'D-074 Switch buttons and their „on“ state (today Toggle Button and Segmented Button)',
      'd-074-switch-buttons-and-their-on-state-today-toggle-button-and-segmented-button',
    ],
  ])('%s', (heading, address) => {
    expect(HEADINGS).toContain(heading)
    expect(anchorOnGithub(heading)).toBe(address)
  })

  it('differ from each other, or GitHub would number them', () => {
    expect(new Set(HEADINGS.map(anchorOnGithub)).size).toBe(HEADINGS.length)
    expect(new Set(HEADINGS.map((heading) => heading.slice(0, 5))).size).toBe(HEADINGS.length)
  })
})
