/**
 * What the manual says about its decisions: the marks behind its rules, „(Vorschlag)“ and „(Entscheidung D-084)“, and
 * the list at the end of a page that leads from their numbers to what was decided and why (D-095). The build reads the
 * titles from DECISIONS.md, so nobody keeps such a list by hand.
 *
 * @module
 */
import { readFileSync } from 'node:fs'

/** Where the log of the decisions lies, as people type it from paper. */
const REPOSITORY = 'github.com/digitale-barrierefreiheit/design-system'

/** The log of the decisions as people read it. */
const LOG = `https://${REPOSITORY}/blob/main/DECISIONS.md`

/** The heading of every decision by its number: „D-084 Disclosure, Accordion, Navigation and Breadcrumbs“. */
const HEADINGS = new Map(
  [
    ...readFileSync(new URL('../../DECISIONS.md', import.meta.url), 'utf8').matchAll(
      /^### (D-\d{3}) .+$/gm,
    ),
  ].map(([line, number]) => [number, line.slice(4).trim()]),
)

/** The hyphen in the number of a decision, which never breaks a line: as a character or as Markdown writes it. */
const HYPHEN = '(?:\u2011|&#8209;)'

/** A number, or a range of them: „D-084“, „D-042 bis D-044“. */
const NUMBERS = new RegExp(`D${HYPHEN}(\\d{3})(?: bis D${HYPHEN}(\\d{3}))?`, 'g')

/** The words of a mark: the first one and the numbers behind it, or „…“ where a page says what the marks mean. */
const MARK = `(?:Vorschl[aä]ge?|Entscheidung(?:en)?)(?: D${HYPHEN}\\d{3}(?: (?:bis|und) D${HYPHEN}\\d{3})*|[ \u00a0]…)?`

/** The marks in a text: with their parentheses where nothing else stands in them, else the words alone. */
const MARKS = new RegExp(
  `(\\(${MARK}\\)[.,:;!?]*|(?<=\\()${MARK}(?=[,;])|(?<=[,;] )${MARK}(?=\\)))`,
)

/** German words in the titles of the log, which is written in English: they take a German voice (WCAG 3.1.2). */
const GERMAN = /Menschen mit Einschränkungen|Leichte Sprache|Wichtig|Nachhall|Ebenen/g

/**
 * A title of the log as the text of a link: no line breaks after the hyphen in a number, and German words are marked.
 *
 * @param heading - The heading of the entry.
 */
const titleOf = (heading: string): string =>
  heading
    .replace(/\bD-(?=\d{3}\b)/g, 'D&#8209;')
    .replace(GERMAN, (words) => `<span lang="de">${words}</span>`)

/**
 * The address of a heading on GitHub: small letters, hyphens for spaces, no other punctuation.
 *
 * @param heading - The words of the heading.
 */
export const anchorOnGithub = (heading: string): string =>
  heading
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-')

/**
 * The numbers of the decisions that a text names, each once and in their order.
 *
 * @param text - Markdown, or the words of a page.
 */
export function decisionsIn(text: string): string[] {
  const numbers = new Set<number>()
  for (const [, first, last = first] of text.matchAll(NUMBERS)) {
    for (let number = Number(first); number <= Number(last); number++) numbers.add(number)
  }
  return [...numbers].sort((a, b) => a - b).map((number) => `D-${String(number).padStart(3, '0')}`)
}

/**
 * Writes the section with the decisions that a page names.
 *
 * @param markdown - The Markdown of the page.
 * @returns The Markdown of the section, or an empty text for a page that names none.
 * @throws If the page names a decision that DECISIONS.md does not hold.
 */
export function decisionsOf(markdown: string): string {
  const numbers = decisionsIn(markdown)
  if (!numbers.length) return ''
  const items = numbers.map((number) => {
    const heading = HEADINGS.get(number)
    if (!heading) throw new Error(`DECISIONS.md has no entry ${number}`)
    // Whoever comes here with a number from the text finds it first.
    const words = `**${titleOf(number)}**${titleOf(heading.slice(number.length))}`
    return `- [${words}](${LOG}#${anchorOnGithub(heading)}){lang=en}`
  })
  return `\n\n## Entscheidungen\n\nNummern wie ${titleOf(numbers[0])} stehen für Einträge in der Sammlung unserer Entscheidungen auf der Website GitHub. Dort liest du auf Englisch, was der Verein entschieden hat, was noch ein Vorschlag ist und welche Gründe es gibt.<span class="example-on-paper"> Die Sammlung ist die Datei DECISIONS.md unter <span class="unbroken">${REPOSITORY}</span>.</span>\n\n${items.join('\n')}\n`
}

/**
 * Splits a text at its marks, „(Vorschlag)“ and „(Entscheidung D-081)“. Only „Vorschlag“ or „Entscheidung“ with its
 * numbers is a mark. What else stands in the same parentheses, such as a link or „noch nicht getestet“, belongs to the
 * rule and stays as it is, and so do the words in a sentence, such as „eine Ausnahme von Entscheidung D-048“.
 *
 * @param words - A piece of text, as links and code divide it.
 * @returns The pieces in their order, each mark between the tags of `.decision-mark`. A mark never breaks behind its
 *   word, but two numbers may stand on two lines: „bis D-044“ is a piece of its own. The punctuation behind a mark
 *   belongs to it, because VoiceOver on an iPhone could stop at a full stop that is a text of its own.
 */
export function splitMarks(words: string): { html: boolean; content: string }[] {
  return words.split(MARKS).flatMap((piece, index) => {
    if (!piece) return []
    if (index % 2 === 0) return [{ html: false, content: piece }]
    return piece.split(/( )(?=(?:bis|und) )/).flatMap((content) =>
      content === ' '
        ? [{ html: false, content }]
        : [
            { html: true, content: '<span class="decision-mark">' },
            { html: false, content },
            { html: true, content: '</span>' },
          ],
    )
  })
}
