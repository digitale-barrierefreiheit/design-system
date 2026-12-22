/**
 * Colors of the code samples (D-079). Samples are highlighted as people know it from their editor:
 * keywords, names, attributes, values and comments each have a color. The names that the design
 * system itself brings – its classes, components and tokens – stand out in the blue of the logo and
 * in semibold, so that a sample shows at a glance what comes from us and what from HTML, Vue,
 * Android or iOS.
 *
 * The highlighter (Shiki) writes the color role of each token into the page, so that the colors
 * follow light and dark mode, print and the reader's choice like every other color, and reach
 * 7 : 1 on the surface of code (tests/unit/contrast.spec.ts). The colors structure the code; they
 * carry nothing that the code does not say.
 *
 * A word of one kind has one color in every language, so that the samples of a component can be
 * compared across platforms: an attribute in HTML, a prop in Vue, a parameter in Kotlin and Swift.
 * The grammars of the highlighter leave some of these words plain or take them for something else;
 * `recolor` corrects them and marks the names of the design system, which no grammar knows.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** The kinds of words in code and the color role of each. */
const COLORS = {
  text: 'var(--dbf-color-role-text)',
  comment: 'var(--dbf-color-role-text-muted)',
  /** Words of the language: `val`, `if`, `@apply`, and its fixed values such as `true` and `nil`. */
  keyword: 'var(--dbf-color-role-code-keyword)',
  /** Names that the language or the platform brings: elements, types and functions. */
  name: 'var(--dbf-color-role-code-name)',
  /** Attributes, properties and parameters. */
  attribute: 'var(--dbf-color-role-code-attribute)',
  /** Texts and numbers. */
  value: 'var(--dbf-color-role-code-value)',
} as const

/**
 * The theme of the highlighter. Of several rules that match a token, the one of its innermost scope
 * applies; punctuation without a rule of its own takes the color of what it belongs to, such as the
 * `@` of `@apply` and the quotation marks of a text.
 */
export const CODE_THEME = {
  name: 'dbf-color-roles',
  type: 'light' as const,
  colors: {
    'editor.foreground': COLORS.text,
    'editor.background': 'var(--dbf-color-role-surface-code)',
  },
  tokenColors: [
    { settings: { foreground: COLORS.text } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: COLORS.comment } },
    {
      scope: ['keyword', 'storage', 'constant.language', 'variable.language', 'entity.name.type.annotation'],
      settings: { foreground: COLORS.keyword },
    },
    // Operators and arrows keep the color of text, although their scopes start like those of keywords.
    { scope: ['keyword.operator', 'storage.type.function.arrow'], settings: { foreground: COLORS.text } },
    // Words among the operators are words of the language all the same: `new`, `of`, `typeof`, in Swift `as`.
    {
      scope: ['keyword.operator.new', 'keyword.operator.expression', 'keyword.operator.type-casting'],
      settings: { foreground: COLORS.keyword },
    },
    {
      scope: [
        'entity.name.tag',
        'entity.name.type',
        'entity.name.function',
        'entity.other.inherited-class',
        'entity.other.attribute-name.pseudo-class',
        'entity.other.attribute-name.pseudo-element',
        'support.class',
        'support.function',
        'support.type',
        'variable.language.generic-parameter',
      ],
      settings: { foreground: COLORS.name },
    },
    {
      scope: [
        'entity.other.attribute-name',
        'meta.object-literal.key',
        'meta.object-binding-pattern-variable variable.other.constant',
        'meta.parameter-clause.swift entity.name.function',
        'support.type.property-name',
        'variable.argument.css',
        'variable.css',
        'variable.object.property',
        'variable.parameter.function.swift',
      ],
      settings: { foreground: COLORS.attribute },
    },
    {
      scope: ['string', 'constant.numeric', 'constant.other.color', 'constant.character', 'support.constant', 'keyword.other.unit'],
      settings: { foreground: COLORS.value },
    },
  ],
}

/** A token of the highlighter: a piece of a line with its color. */
export interface CodeToken {
  content: string
  /** Where the token starts in the code. */
  offset: number
  color?: string
  /** Attributes of the element that the token becomes. */
  htmlAttrs?: Record<string, string>
}

/** A stretch of code that takes another color than the grammar gives it. */
interface Mark {
  start: number
  end: number
  /** One of the colors, or a name of the design system. */
  kind: keyof typeof COLORS | 'own-name'
}

/** Folder of the CSS package. */
const CSS_PACKAGE = new URL('../../packages/css/', import.meta.url)

/**
 * Reads the names of the classes that the CSS package offers: every class in a selector, and the
 * symbols, which are utilities (`icon-download`).
 *
 * @returns The names, without the point.
 */
function readClassNames(): Set<string> {
  const files = readdirSync(fileURLToPath(CSS_PACKAGE), { recursive: true, encoding: 'utf8' })
  const names = new Set<string>()
  for (const file of files.filter((name) => name.endsWith('.css') && !name.includes('node_modules'))) {
    // Comments and texts name files and classes of others.
    const css = readFileSync(new URL(file, CSS_PACKAGE), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(['"])(?:\\.|(?!\1).)*\1/g, '')
    for (const match of css.matchAll(/\.([a-z][a-z0-9-]*)|@utility (icon-[a-z0-9-]+)/g)) names.add(match[1] ?? match[2])
  }
  return names
}

/** Names of the classes that the CSS package offers. */
export const CLASS_NAMES = readClassNames()

/**
 * Names of the design system that are known by their prefix, in every language: tokens
 * (`--dbf-color-blue-700`, `DbfTokens.Sizes.space4`), symbols (`DbfIcons.Mail`), attributes
 * (`data-dbf-color-scheme`), components and their types (`DbfButton`, `.dbfPrimary`) and the
 * packages. A token or a symbol is a name with its whole path.
 */
const PREFIXED_NAME =
  /(?:--|data-)dbf-[\w-]*\w|(?<![\w-])(?:Dbf(?:Tokens|Icons)(?:\.\w+)+|(?:Local)?Dbf\w+|dbf[A-Z]\w*)|@digitale-barrierefreiheit\/[\w-]+/g

/**
 * Finds the words of a sample whose color the grammar misses: the names of the design system, and in
 * Kotlin, Swift and TypeScript the parameters, properties and types that it leaves plain.
 *
 * @param code - The sample.
 * @param language - Its language.
 * @param colorAt - Tells the color that the grammar gives a character of the sample.
 * @returns The stretches, in order and without overlaps.
 */
function findMarks(code: string, language: string, colorAt: (index: number) => string | undefined): Mark[] {
  const marks: Mark[] = []
  const mark = (start: number, length: number, kind: Mark['kind']): void => {
    const end = start + length
    if (marks.every((other) => end <= other.start || start >= other.end)) marks.push({ start, end, kind })
  }
  const isComment = (index: number): boolean => colorAt(index) === COLORS.comment
  const isValue = (index: number): boolean => colorAt(index) === COLORS.value

  for (const { index, 0: name } of code.matchAll(PREFIXED_NAME)) {
    if (!isComment(index)) mark(index, name.length, 'own-name')
  }
  // Classes: in the attribute `class`, in a selector of CSS, and in a script in a selector or as a text of
  // their own, such as `classList.toggle('field-count-exceeded')`. Without a hyphen, a text such as
  // 'button' may mean anything.
  if (/^(?:html|vue|vue-html)$/.test(language)) {
    for (const { index, 0: attribute, 1: value } of code.matchAll(/(?<![\w:-])class="([^"]*)"/g)) {
      const start = index + attribute.length - value.length - 1
      for (const { index: at, 0: name } of value.matchAll(/\S+/g)) {
        if (CLASS_NAMES.has(name)) mark(start + at, name.length, 'own-name')
      }
    }
  }
  if (/^(?:css|vue|js|ts)$/.test(language)) {
    for (const { index, 0: selector, 1: name } of code.matchAll(/\.([a-z][a-z0-9-]*)/g)) {
      const inSelector = /^(?:js|ts)$/.test(language) ? isValue(index) : !isComment(index) && !isValue(index)
      if (CLASS_NAMES.has(name) && inSelector) mark(index, selector.length, 'own-name')
    }
  }
  if (/^(?:js|ts)$/.test(language)) {
    for (const { index, 1: name } of code.matchAll(/'([a-z][a-z0-9]*(?:-[a-z0-9]+)+)'/g)) {
      if (CLASS_NAMES.has(name) && isValue(index)) mark(index + 1, name.length, 'own-name')
    }
  }

  /** Whether a word belongs to the code itself: not to a comment, a text or the words of the language. */
  const isWord = (index: number): boolean => !isComment(index) && !isValue(index) && colorAt(index) !== COLORS.keyword
  // The short forms of Vue's directives belong to the name of their attribute: `:loading`, `@click`.
  if (/^vue/.test(language)) {
    for (const { index, 0: sign } of code.matchAll(/(?<=\s)[:@#](?=[a-z][\w-]*[=\s>])/g)) {
      if (isWord(index)) mark(index, sign.length, 'attribute')
    }
  }
  // The condition of a query: `and (forced-colors: none)`. The grammar knows only older features.
  if (language === 'css') {
    for (const { index, 0: query } of code.matchAll(/@(?:container|media)\b[^{;]*/g)) {
      for (const { index: at, 0: word } of query.matchAll(/(?<![\w@-])[a-z][a-z-]*/g)) {
        const kind = /^(?:and|not|or)$/.test(word) ? 'keyword' : query[at - 1] === '(' ? 'attribute' : 'value'
        if (!isComment(index + at)) mark(index + at, word.length, kind)
      }
    }
  }
  // The first property after a union type reads like a type to the grammar.
  if (language === 'ts') {
    for (const { index, 0: line, 1: name } of code.matchAll(/^[ \t]*([a-z]\w*)(?=\??:)/gm)) {
      const start = index + line.length - name.length
      if (isWord(start)) mark(start, name.length, 'attribute')
    }
  }
  if (language === 'kotlin' || language === 'swift') {
    for (const { index, 0: name } of code.matchAll(/@[A-Z]\w*/g)) {
      if (!isComment(index) && !isValue(index)) mark(index, name.length, 'keyword')
    }
    // A parameter or property has its type or its value behind it: `onClick: () -> Unit`,
    // `enabled = false`, in Swift also `let action = …`. After a point the name is one of a type or
    // an object: `model.view = …`.
    const property =
      language === 'kotlin'
        ? /(?<![\w.@$])[a-z]\w*(?=:(?!:)| =(?!=))/g
        : /(?<![\w.@$])[a-z]\w*(?=:(?!:))|(?<=\b(?:let|var) )[a-z]\w*(?= =(?!=))/g
    for (const { index, 0: name } of code.matchAll(property)) {
      if (isWord(index)) mark(index, name.length, 'attribute')
    }
    // Types start with a capital. The constants of an enumeration do too in Kotlin: they are values
    // and keep the color of text, also where they follow their type (`DbfSurface.Calm`).
    const constants = [...code.matchAll(/\benum class \w+[^{]*\{[^}]*\}/g)].map(({ index, 0: body }) => [
      index + body.indexOf('{'),
      index + body.length,
    ])
    for (const { index, 0: name } of code.matchAll(/(?<![\w.@$])[A-Z]\w*/g)) {
      if (isWord(index) && !constants.some(([start, end]) => index > start && index < end)) mark(index, name.length, 'name')
    }
  }
  return marks.sort((a, b) => a.start - b.start)
}

/**
 * Gives the words that `findMarks` finds their color: cuts the tokens of the highlighter at the ends
 * of each word. A name of the design system gets a class instead of a color, because it is semibold
 * as well (`.code-own-name` in manual.css).
 *
 * @param lines - The tokens of each line.
 * @param code - The sample.
 * @param language - Its language.
 * @returns The tokens of each line, with the same text.
 */
export function recolor<Token extends CodeToken>(lines: Token[][], code: string, language: string): Token[][] {
  const colors: (string | undefined)[] = Array.from({ length: code.length })
  for (const { offset, content, color } of lines.flat()) colors.fill(color, offset, offset + content.length)
  const marks = findMarks(code, language, (index) => colors[index])

  return lines.map((line) =>
    line.flatMap((token) => {
      const end = token.offset + token.content.length
      const pieces: Token[] = []
      let position = token.offset
      const take = (until: number, change: Partial<CodeToken> = {}): void => {
        if (until <= position) return
        const content = token.content.slice(position - token.offset, until - token.offset)
        pieces.push({ ...token, content, offset: position, ...change })
        position = until
      }
      for (const { start, end: stop, kind } of marks) {
        if (stop <= position || start >= end) continue
        take(start)
        const change = kind === 'own-name' ? { color: undefined, htmlAttrs: { class: 'code-own-name' } } : { color: COLORS[kind] }
        take(Math.min(stop, end), change)
      }
      take(end)
      return pieces
    }),
  )
}
