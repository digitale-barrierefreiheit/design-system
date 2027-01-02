/**
 * VitePress configuration of the design system manual: German, static, no third-party requests.
 * The navigation and sidebar defined here are read by the custom theme in ./theme.
 *
 * @module
 */
import { appendFileSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
import { CODE_THEME, recolor } from './code-colors.ts'
import { pageScripts, readSamples } from './page-scripts.ts'
import { writeRedirects } from './redirects.ts'
import { isSample, serveSamples, withPictures, writeSamples } from './samples.ts'
import { vueLibrary } from './vue-library.ts'
import { adaptMediaQuery, adjustPicturesEarly } from './theme/picture-sources.ts'

/**
 * Path under which the manual is served: "/" on its own domain, "/design-system/" on the project
 * page of GitHub Pages until the domain points there (D-055). The Pages workflow sets DOCS_BASE
 * from actions/configure-pages; locally the manual is served at "/".
 */
const base = `/${(process.env.DOCS_BASE ?? '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

/**
 * The script that the page about websites prints for the head of every page: it shows the reader's choice of light or dark
 * mode and of more contrast before anything is drawn (D-064, D-088). The manual runs the very script that it prints.
 */
const [COLORS] = readSamples(
  readFileSync(new URL('../layouts/website.md', import.meta.url), 'utf8'),
  'js',
)

/** File of the build with the licences of all programs that the manual holds, for the page „Lizenzen“. */
const LICENCES = 'licenses.txt'

/**
 * Adds the licence of Tailwind CSS to that file: Vite lists only what the scripts hold, and the style sheet begins with
 * the rules that Tailwind CSS brings along.
 *
 * @param outDir - Folder of the build.
 */
function addLicenceOfStyles(outDir: string): void {
  const { resolve } = createRequire(import.meta.url)
  const about = resolve('tailwindcss/package.json')
  const { name, version, license } = JSON.parse(readFileSync(about, 'utf8'))
  const text = readFileSync(join(dirname(about), 'LICENSE'), 'utf8').trim()
  appendFileSync(join(outDir, LICENCES), `\n## ${name} - ${version} (${license})\n\n${text}\n`)
}

/** Domain of the association: its websites and their subdomains are never "other websites". */
const OWN_DOMAIN = 'digitale-barrierefreiheit.org'

/**
 * Tells whether a link leads to a website that does not belong to the association (D-052).
 *
 * @param href - Target of the link as written in the Markdown.
 * @returns True for http(s) links to other hosts; false for the association's domain and its
 *   subdomains, for links within the manual and for mailto: and tel:.
 */
function isExternal(href: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false
  const host = new URL(href).hostname.toLowerCase()
  return host !== OWN_DOMAIN && !host.endsWith(`.${OWN_DOMAIN}`)
}

/**
 * Tells whether a link leads to a page that VitePress does not know: to a sample page (samples.ts), or to the demo of
 * the Vue library, which only the workflow puts among the files of the manual (D-123).
 *
 * @param href - Address of the link as the Markdown names it, without the base path.
 * @returns Whether the page is none of the manual's own.
 */
const isApart = (href: string): boolean => isSample(href) || href.startsWith('/demo/')

/**
 * Puts the base path in front of the root-relative links of raw HTML, which VitePress leaves as
 * they are (it rewrites Markdown links, and Vite rewrites the sources of images).
 *
 * @param html - Raw HTML of the manual's Markdown.
 * @returns The HTML with every `<a href="/…">`, and every component with `to="/…"`, below the base path.
 */
function withBaseInHtml(html: string): string {
  if (base === '/') return html
  return html.replace(/(<(?:a\b[^>]*?\shref|Dbf\w+\b[^>]*?\sto)=")\/(?!\/)/g, `$1${base}`)
}

/** Tags that end the text of a link's block: what stands behind them follows no link. */
const BLOCK_TAG = /<\/?(?:p|div|section|ul|ol|li|dl|dt|dd|table|tr|td|th|figure|figcaption|blockquote|h[1-6])\b/i

/** Text that nobody sees on a screen: for screen readers only, or on paper only. */
const HIDDEN_ON_SCREENS = /<span class="(?:visually-hidden|example-on-paper)"[^>]*>[\s\S]*?<\/span>/gi

/**
 * Tells what follows a link in its text. The focus ring of a link in running text lies close to it
 * before a space and leaves room for a punctuation mark (`focus-ring-in-text` in the CSS package,
 * D-077), and CSS cannot see the text after an element.
 *
 * @param html - What stands behind the link, up to the end of its block or beyond.
 * @returns "space" where a space or nothing follows, "punctuation" for a mark that fits into the
 *   room, nothing for any other character.
 */
function followedBy(html: string): 'space' | 'punctuation' | undefined {
  const text = html
    .split(BLOCK_TAG)[0]
    .replace(HIDDEN_ON_SCREENS, '')
    .replace(/<br\b[^>]*>|&nbsp;|&#160;|&#8239;/gi, ' ')
    .replace(/<[^>]*>/g, '')
  if (/^(?:\s|$)/.test(text)) return 'space'
  return /^[.,:;!)]/.test(text) ? 'punctuation' : undefined
}

/**
 * Writes what follows a link into `data-followed-by` of every link in a piece of raw HTML.
 *
 * @param html - Raw HTML from a Markdown page.
 * @returns The HTML with the attribute on each `<a>` whose follower is known.
 */
function withFollowersInHtml(html: string): string {
  return html.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, (link: string, start: number) => {
    const follower = followedBy(html.slice(start + link.length))
    return follower ? link.replace(/^<a\b/i, `<a data-followed-by="${follower}"`) : link
  })
}

/**
 * Sidebar of the manual: chapters and their pages, in reading order. The components carry their
 * English names (D-076); a name that is no German word says so with `lang`, so that screen readers
 * pronounce it right (3.1.2).
 */
const sidebar = [
  {
    text: 'Einstieg',
    items: [
      { text: 'Über dieses Design-System', link: '/' },
      { text: 'Haltung und Prinzipien', link: '/marke/prinzipien' },
    ],
  },
  {
    text: 'Marke',
    items: [
      { text: 'Logo', link: '/marke/logo' },
      { text: 'Farben', link: '/marke/farben' },
      { text: 'Typografie', link: '/marke/typografie' },
      { text: 'Motive aus dem Logo', link: '/marke/motive' },
      { text: 'Symbole', link: '/marke/symbole' },
      { text: 'Bilder', link: '/marke/bilder' },
      { text: 'Klang', link: '/marke/klang' },
      { text: 'Gesprochene Texte', link: '/marke/gesprochene-texte' },
      { text: 'Sprache und Ton', link: '/marke/sprache' },
    ],
  },
  {
    text: 'Digitale Gestaltung',
    items: [
      { text: 'Bausteine für Seiten', link: '/digital/bausteine' },
      { text: 'Design-Tokens', link: '/digital/tokens' },
      { text: 'Android-Apps', link: '/digital/android' },
      { text: 'Präsentationen', link: '/digital/praesentationen' },
      { text: 'Vorträge', link: '/digital/vortraege' },
      { text: 'LaTeX-Vorlage', link: '/digital/latex' },
    ],
  },
  {
    text: 'Komponenten',
    items: [
      { text: 'Alle Komponenten', link: '/komponenten/' },
      { text: 'Card', link: '/komponenten/card', lang: 'en' },
      { text: 'Collection', link: '/komponenten/collection', lang: 'en' },
      { text: 'Description List', link: '/komponenten/description-list', lang: 'en' },
      { text: 'Notice', link: '/komponenten/notice', lang: 'en' },
      { text: 'Error Summary', link: '/komponenten/error-summary', lang: 'en' },
      { text: 'Progress', link: '/komponenten/progress', lang: 'en' },
      { text: 'Step Indicator', link: '/komponenten/step-indicator', lang: 'en' },
      { text: 'Badge', link: '/komponenten/badge', lang: 'en' },
      { text: 'Disclosure', link: '/komponenten/disclosure', lang: 'en' },
      { text: 'Accordion', link: '/komponenten/accordion', lang: 'en' },
      { text: 'Tabs', link: '/komponenten/tabs' },
      { text: 'Carousel', link: '/komponenten/carousel', lang: 'en' },
      { text: 'Dialog', link: '/komponenten/dialog' },
      { text: 'Tooltip', link: '/komponenten/tooltip' },
      { text: 'Callout', link: '/komponenten/callout', lang: 'en' },
      { text: 'Popover', link: '/komponenten/popover', lang: 'en' },
      { text: 'Link', link: '/komponenten/link' },
      { text: 'Navigation', link: '/komponenten/navigation' },
      { text: 'Breadcrumbs', link: '/komponenten/breadcrumbs', lang: 'en' },
      { text: 'Pagination', link: '/komponenten/pagination', lang: 'en' },
      { text: 'Button', link: '/komponenten/button' },
      { text: 'Toolbar', link: '/komponenten/toolbar' },
      { text: 'Text Field', link: '/komponenten/text-field', lang: 'en' },
      { text: 'Text Area', link: '/komponenten/text-area', lang: 'en' },
      { text: 'Password Field', link: '/komponenten/password-field', lang: 'en' },
      { text: 'Code Field', link: '/komponenten/code-field', lang: 'en' },
      { text: 'Switch', link: '/komponenten/switch', lang: 'en' },
      { text: 'Checkbox', link: '/komponenten/checkbox' },
      { text: 'Toggle Button', link: '/komponenten/toggle-button', lang: 'en' },
      { text: 'Segmented Button', link: '/komponenten/segmented-button', lang: 'en' },
      { text: 'Radio Button', link: '/komponenten/radio-button', lang: 'en' },
      { text: 'Dropdown', link: '/komponenten/dropdown' },
      { text: 'Selection List', link: '/komponenten/selection-list', lang: 'en' },
      { text: 'Header', link: '/komponenten/header', lang: 'en' },
      { text: 'Footer', link: '/komponenten/footer', lang: 'en' },
      { text: 'App Frame', link: '/komponenten/app-frame', lang: 'en' },
      { text: 'Ribbon', link: '/komponenten/ribbon', lang: 'en' },
      { text: 'Rich Text Editor', link: '/komponenten/rich-text-editor', lang: 'en' },
      { text: 'Data Table', link: '/komponenten/data-table', lang: 'en' },
      { text: 'Tree', link: '/komponenten/tree', lang: 'en' },
    ],
  },
  {
    text: 'Layouts',
    items: [
      { text: 'Alle Layouts', link: '/layouts/' },
      { text: 'Rahmen einer Website', link: '/layouts/website' },
      { text: 'Landingpages', link: '/layouts/landingpage' },
      { text: 'Beiträge', link: '/layouts/beitraege' },
      { text: 'Termine', link: '/layouts/termine' },
      { text: 'Projekte', link: '/layouts/projekte' },
      { text: 'Newsletter', link: '/layouts/newsletter' },
      { text: 'Formular in Schritten', link: '/layouts/formular-in-schritten' },
      { text: 'App im Browser', link: '/layouts/app-im-browser' },
      { text: 'App auf dem Smartphone', link: '/layouts/app-auf-dem-smartphone' },
    ],
  },
  {
    text: 'Praxisbeispiele',
    items: [{ text: 'Intranet mit SharePoint', link: '/praxis/intranet' }],
  },
]

/** Optical separators of German text, drawn by CSS (D-030), and the markup that replaces them. */
const SEPARATORS = {
  g: {
    // Gender colon between a lowercase letter and a gendered ending: Nutzer:innen, jede:r, ein:e.
    pattern: /(?<=\p{Ll}):(?=(?:innen|in|r|n|e)\b)/gu,
    markup: '<span class="gender-colon"></span>',
  },
  t: {
    // Thousands separator: a point between groups of three digits (10.670, 1.000.000), but not in
    // IP addresses or version numbers, whose groups go on with a point and a digit (192.168.100.1).
    // A lone "1.100" stays ambiguous: authors escape a version number as 1\.100.
    pattern: /(?<=(?:^|[^\d.,])\d{1,3}(?:\.\d{3})*)\.(?=\d{3}(?:\.\d{3})*(?!\d|\.\d))/gu,
    markup: '<span class="thousands-separator"></span>',
  },
} as const

/**
 * Splits running text at its optical separators.
 *
 * @param text - Text of one Markdown text token.
 * @returns Pieces of plain text and of separator markup, in order.
 */
function splitSeparators(text: string): { html: boolean; content: string }[] {
  let marked = text
  for (const [key, { pattern }] of Object.entries(SEPARATORS)) marked = marked.replace(pattern, `\u0000${key}\u0000`)
  return marked.split('\u0000').flatMap((piece, index) => {
    if (index % 2 === 1) return [{ html: true, content: SEPARATORS[piece as keyof typeof SEPARATORS].markup }]
    return piece ? [{ html: false, content: piece }] : []
  })
}

/** Names of the languages of code samples, as the bar above a sample shows them. */
const CODE_LANGUAGES: Record<string, string> = {
  css: 'CSS',
  html: 'HTML',
  js: 'JavaScript',
  json: 'JSON',
  kotlin: 'Kotlin',
  // Scripts of Gradle. They tell an app which packages it needs, and are no samples of components.
  kts: 'Kotlin',
  swift: 'Swift',
  ts: 'TypeScript',
  vue: 'Vue',
  // A template on its own: its grammar colors the elements inside a component as well.
  'vue-html': 'Vue',
}

/** A node of the highlighter's syntax tree, as far as its text and its elements go. */
interface TextNode {
  type: string
  value?: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: TextNode[]
}

/**
 * Reads the text of a node of the highlighter's syntax tree, such as a line of code.
 *
 * @param node - An element or a text node.
 * @returns Its text, as written.
 */
function textOf(node: TextNode): string {
  return node.type === 'text' ? (node.value ?? '') : (node.children ?? []).map(textOf).join('')
}

/**
 * Keeps the indentation of a line of code with the first word of its code (D-065). A line may
 * break after any space, also right after its indentation: where its first word does not fit
 * beside the indentation, as on a phone at 200 % text, the row would hold the indentation alone and
 * look like an empty line. In an element of their own, which the manual's CSS does not let break
 * between them, the first row always holds code; inside its tokens the word breaks where any word
 * breaks, after a hyphen, and between letters only where it is longer than a row. The element
 * holds the whole word, up to the first space, also where the highlighter has split it into tokens
 * of different colors, as `<` and `a` in `<a`: a row could otherwise start inside the word. The indentation gets an element of its own
 * too, whose spaces the manual's CSS sets without width: the padding of the line draws the
 * indentation, in steps that the reader's text spacing cannot widen (1.4.12). The spaces stay in
 * the text, so that copying keeps them, and no token is cut inside a word, so that screen readers
 * read it whole.
 *
 * @param line - A line of the highlighter's syntax tree: tokens, each an element with its text.
 * @param indentation - The spaces the line starts with.
 */
function keepIndentationWithCode(line: TextNode, indentation: string): void {
  const tokens = line.children ?? []
  // Tokens of spaces alone before the code, where the highlighter keeps them apart.
  let index = 0
  let spaces = ''
  while (index < tokens.length && /^[ \t]*$/.test(textOf(tokens[index]))) {
    spaces += textOf(tokens[index])
    index += 1
  }
  // The tokens of the first word, the first without its spaces, the last up to the first space;
  // the rest of that token stays in the line.
  const word: TextNode[] = []
  let rest: TextNode | undefined
  for (; index < tokens.length && !rest; index += 1) {
    const token = tokens[index]
    const [text] = token.children ?? []
    if (token.type !== 'element' || token.children!.length !== 1 || text.type !== 'text') return
    let value = text.value ?? ''
    if (!word.length) {
      const leading = /^[ \t]*/.exec(value)![0]
      if (spaces + leading !== indentation) return
      value = value.slice(leading.length)
    }
    const end = value.search(/\s/)
    const part = (from: number, to?: number): TextNode => ({
      ...token,
      properties: { ...token.properties },
      children: [{ type: 'text', value: value.slice(from, to) }],
    })
    if (end !== 0) word.push(part(0, end < 0 ? undefined : end))
    if (end >= 0) rest = part(end)
  }
  if (!word.length) return
  const indent: TextNode = { type: 'element', tagName: 'span', properties: { class: 'code-indent' }, children: [{ type: 'text', value: indentation }] }
  line.children = [
    { type: 'element', tagName: 'span', properties: { class: 'code-start' }, children: [indent, ...word] },
    ...(rest ? [rest] : []),
    ...tokens.slice(index),
  ]
}

/**
 * Symbols of several characters that browsers would break after a hyphen: the arrow of a function
 * type (`() -> Unit`), the delimiters of an HTML comment and the prefix of a custom property
 * (`--dbf-`). A row would end with „-“ and the next start with „>“, which reads as another
 * operator (design-critic). Kept whole like the same prefix in inline code (`code_inline`).
 */
const WHOLE_SYMBOLS = /<!--|-->|->|--[a-z]+-/g

/**
 * Keeps the symbols of several characters in a line of code whole (`WHOLE_SYMBOLS`): each one gets
 * an element that does not break, inside its token, so that its color and its text stay as they
 * are and copying is unchanged.
 *
 * @param node - A line of the highlighter's syntax tree, or an element in it.
 */
function keepSymbolsWhole(node: TextNode): void {
  node.children = (node.children ?? []).flatMap((child): TextNode[] => {
    if (child.type === 'element') {
      keepSymbolsWhole(child)
      return [child]
    }
    const value = child.type === 'text' ? (child.value ?? '') : ''
    if (!value.match(WHOLE_SYMBOLS)) return [child]
    const parts: TextNode[] = []
    let last = 0
    for (const match of value.matchAll(WHOLE_SYMBOLS)) {
      if (match.index > last) parts.push({ type: 'text', value: value.slice(last, match.index) })
      const kind = match[0].startsWith('--') && match[0] !== '-->' ? 'code-prefix' : 'code-operator'
      parts.push({ type: 'element', tagName: 'span', properties: { class: kind }, children: [{ type: 'text', value: match[0] }] })
      last = match.index + match[0].length
    }
    if (last < value.length) parts.push({ type: 'text', value: value.slice(last) })
    return parts
  })
}

/**
 * Keeps a minus sign with its word, as in `-Infinity`: browsers break after a hyphen unless a figure follows, and
 * „-“ at the end of a row reads as a calculation that goes on. The highlighter gives the word a token of its own, so
 * one element holds the sign and that token; their colors and the text stay as they are.
 *
 * @param line - A line of the highlighter's syntax tree.
 */
function keepMinusWithWord(line: TextNode): void {
  const tokens = line.children ?? []
  for (let index = tokens.length - 1; index > 0; index -= 1) {
    const [before, word] = [tokens[index - 1], tokens[index]]
    const isMinus = /(^|[\s([{=?:,])-$/.test(tokens.slice(0, index).map(textOf).join(''))
    if (before.children?.length !== 1 || !isMinus || !/^\p{L}\S*$/u.test(textOf(word))) continue
    const text = textOf(before)
    const part = (value: string): TextNode => ({ ...before, properties: { ...before.properties }, children: [{ type: 'text', value }] })
    const whole: TextNode = { type: 'element', tagName: 'span', properties: { class: 'code-operator' }, children: [part('-'), word] }
    tokens.splice(index - 1, 2, ...(text === '-' ? [whole] : [part(text.slice(0, -1)), whole]))
  }
}

/** Ordinal words for a region that repeats in a section, from the second on; later ones take figures. */
const ORDINALS = ['Zweite', 'Dritte', 'Vierte', 'Fünfte', 'Sechste', 'Siebte', 'Achte', 'Neunte', 'Zehnte', 'Elfte', 'Zwölfte']

/**
 * Names a part of a page after the section it stands in, such as the region of a wide table:
 * „Tabelle, Abschnitt „Varianten““. A part that repeats in a section starts with an ordinal word,
 * as in „Zweite Tabelle, Abschnitt „Kontraste““: a figure in parentheses after the name sounds like
 * a version, and a second colon blurs which part belongs to which (german-editor). The buttons
 * „Code kopieren“ use the same words in their names (fence rule).
 *
 * @param kind - What the part is, such as „Tabelle“.
 * @param section - Plain text of the heading above, or an empty string.
 * @param seen - How often this kind has appeared in this section, this part included.
 * @param ending - The ending of the ordinal word for the gender of the kind: none for „Tabelle“.
 * @returns The name of the part.
 */
function regionName(kind: string, section: string, seen: number, ending = ''): string {
  const ordinal = ordinalWord(seen, ending)
  return `${ordinal ? `${ordinal} ` : ''}${kind}${inSection(section)}`
}

/**
 * The ordinal word of a part that repeats in a section, from the second on: „Zweite“ with the
 * ending of its case and gender, later ones as figures („13.“).
 *
 * @param seen - How often the kind has appeared in the section, this part included.
 * @param ending - The ending of the ordinal word, such as „s“ or „n“.
 * @returns The ordinal word, or an empty string for the first part.
 */
function ordinalWord(seen: number, ending: string): string {
  return seen < 2 ? '' : seen - 2 < ORDINALS.length ? `${ORDINALS[seen - 2]}${ending}` : `${seen}.`
}

/**
 * Names the section of a part after its heading: „, Abschnitt „Kontraste““. Quotation marks inside
 * the heading become single ones inside the double pair: ‚…‘.
 *
 * @param section - Plain text of the heading above, or an empty string.
 * @returns The words that follow the name of the part, or an empty string.
 */
function inSection(section: string): string {
  return section ? `, Abschnitt „${section.replaceAll('„', '‚').replaceAll('“', '‘')}“` : ''
}

/** The parts of a markdown-it token that the table renderer reads and writes. */
interface TableToken {
  type: string
  tag: string
  content: string
  children: TableToken[] | null
  attrGet(name: string): string | null
  attrSet(name: string, value: string): void
  attrJoin(name: string, value: string): void
}

/**
 * Decodes the entities of Markdown text into characters. VitePress keeps entities in text as they
 * stand in the Markdown (restoreEntities), so that `Pantone&nbsp;C` would reach a label as written.
 * markdown-it's own decoder, set when the Markdown renderer is configured.
 */
let decodeEntities: (text: string) => string = (text) => text

/**
 * Turns the inline content of a heading or a header cell into plain text, for a name or a label.
 * It reads the parsed children when the page is rendered, after every plugin has run: attribute
 * blocks such as `{#anchor}` are gone, entities become characters, and tags such as
 * `<span lang="en">` drop out. The raw source would leak all of them into names (Review 1b).
 *
 * @param inline - The inline token after heading_open or th_open.
 * @param separators - "drawn" keeps the optical separators (D-030) as the characters they draw,
 *   for a label on screen; "spoken" leaves them out, as screen readers do.
 * @returns The text without markup, soft hyphens and line breaks.
 */
function plainText(inline: TableToken | undefined, separators: 'drawn' | 'spoken'): string {
  const text = (inline?.children ?? [])
    .map((child) => {
      if (child.type === 'text') return decodeEntities(child.content)
      if (child.type === 'code_inline') return child.content
      if (child.type === 'softbreak' || child.type === 'hardbreak') return ' '
      if (child.type !== 'html_inline' || separators === 'spoken') return ''
      if (child.content.includes('gender-colon')) return ':'
      if (child.content.includes('thousands-separator')) return '.'
      return ''
    })
    .join('')
  return text.replace(/\u00ad/g, '').replace(/[ \t\n]+/g, ' ').trim()
}

/**
 * Turns the inline content of a heading into HTML for the in-page navigation. Text is escaped;
 * of the tags only spans stay: the language of a word (`<span lang="en">MIT</span>`, 3.1.2) and
 * the optical separators (D-030). VitePress collects the titles of headings as plain text, so a
 * German voice would read „MIT-Lizenz“ in the navigation as „mit Lizenz“ (a11y-auditor), and the
 * theme showed entities such as `&nbsp;` as written: VitePress keeps them in text as they stand in
 * the Markdown (restoreEntities) and escapes text the same way as here.
 *
 * @param inline - The inline token after heading_open.
 * @returns The title as HTML, without soft hyphens and line breaks.
 */
function titleHtml(inline: TableToken | undefined): string {
  const escapeText = (text: string) =>
    text.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/&(?![\w#]+;)/g, '&amp;')
  const escapeCode = (code: string) => code.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`)
  const html = (inline?.children ?? [])
    .map((child) => {
      if (child.type === 'text') return escapeText(child.content)
      if (child.type === 'code_inline') return escapeCode(child.content)
      if (child.type === 'softbreak' || child.type === 'hardbreak') return ' '
      if (child.type === 'html_inline' && /^<\/?span\b/.test(child.content)) return child.content
      return ''
    })
    .join('')
  return html.replace(/[\u00ad\u2060]|&shy;/g, '').replace(/[ \t\n]+/g, ' ').trim()
}

/** A heading in the page data of VitePress, with the title as HTML that the theme renders. */
interface PageHeader {
  title: string
  titleHtml?: string
  children: PageHeader[]
}

/**
 * Keeps together what German typography never separates at the end of a line: a spaced en dash
 * stays with the word before it („Wort – Wort“), and so do the points for words left out („dass …“),
 * which would mean nothing alone at the start of a line; a range of numbers stays whole („2001–2004“), a
 * color stays with its step („Neutral 700“), a CMYK value with its parts („C100 M60 Y0 K50“), a
 * standard with its number („DIN 32975“, „DIN SPEC 33429“, „DIN 5008:2020-03“), a code with
 * the word before it („Leitfaden G003“), and a single capital with its hyphen stays with the word
 * after it („E-Mail“): a lone letter at the end of a line is poor typesetting.
 *
 * A hyphen and the dash of a range need an invisible character after them, the word joiner. The
 * name of a link or a control goes without it: whoever says „E-Mail“ to voice control would
 * otherwise name something else than the page does. In a link of Markdown, such as the title of a
 * source, an element keeps them whole instead (UNBROKEN).
 *
 * @param text - Plain text.
 * @param isName - Whether the text names a link or a control.
 * @returns The text with no-break spaces.
 */
function keepTogether(text: string, isName = false): string {
  const spaced = text
    .replace(/ – /g, '\u00a0– ')
    .replace(/ …/g, '\u00a0…')
    .replace(/(?<=\b(?:Blau|Gelb|Neutral|Rot|Grün|Bernstein)) (?=\d)/g, '\u00a0')
    .replace(/(?<=\b[CMY]\d{1,3}) (?=[MYK]\d)/g, '\u00a0')
    .replace(/(?<=\bDIN) (?=(?:SPEC|EN|ISO)\b)/g, '\u00a0')
    .replace(/(?<=\b(?:DIN|EN|ISO|IEC|SPEC)) (?=\d)/g, '\u00a0')
    .replace(/(?<=\p{L}) (?=\p{Lu}\d{3}\b)/gu, '\u00a0')
  if (isName) return spaced
  return spaced
    .replace(/(?<=\d)[–-](?=\d)/g, '$&\u2060')
    .replace(/(?<=(?<![\p{L}\p{N}])\p{Lu})-(?=\p{L})/gu, '-\u2060')
}

/** What stays whole in the words of a link: a number with a hyphen, a range, and „E-Mail“. */
const UNBROKEN = /(\d+[–-]\d+|(?<![\p{L}\p{N}])\p{Lu}-\p{L}+)/gu

/** Components of the library whose content names a link or a control (D-083). */
const NAMING_COMPONENTS = [
  'DbfButton',
  'DbfCallToAction',
  'DbfCheckbox',
  'DbfLink',
  'DbfRadioButton',
  'DbfSegment',
  'DbfSwitch',
  'DbfToggleButton',
]

/** Start and end tags of these components and of the elements whose text names a link or a control. */
const NAMING_TAG = new RegExp(
  `^<(/?)(?:${['a', 'button', 'label', 'legend', 'summary', ...NAMING_COMPONENTS].join('|')})\\b`,
  'i',
)

/**
 * Tells how the depth inside such elements changes at a tag.
 *
 * @param tag - A tag of HTML.
 * @returns 1 at a start tag, -1 at an end tag, 0 at every other tag.
 */
function namingDepth(tag: string): number {
  const [found, slash] = NAMING_TAG.exec(tag) ?? []
  if (found === undefined) return 0
  return slash ? -1 : 1
}

/** Attributes in which a component of the library takes the words that it shows, by what they are. */
const COMPONENT_WORDS = /(?<=\s(?:(label|legend|title)|hint|error)=")[^"]*/g

/**
 * Applies keepTogether to the text of raw HTML, between its tags, and to the words that a component
 * of the library takes in its attributes (D-083); all other attributes stay as they are.
 *
 * @param html - Raw HTML of the manual's Markdown.
 * @returns The HTML with no-break spaces in its text.
 */
function keepTogetherInHtml(html: string): string {
  let depth = 0
  return html.replace(/(<[^>]*>)|([^<]+)/g, (_match, tag?: string, text?: string) => {
    depth += namingDepth(tag ?? '')
    if (tag?.startsWith('<Dbf'))
      return tag.replace(COMPONENT_WORDS, (words, name?: string) => keepTogether(words, Boolean(name)))
    return tag ?? keepTogether(text ?? '', depth > 0)
  })
}

/**
 * Tells whether a block of raw HTML is the script of a page, in which every character is code.
 *
 * @param block - A block of the page.
 * @returns Whether the rules for text and links leave it as it is.
 */
function isScript({ type, content }: { type: string; content: string }): boolean {
  return type === 'html_block' && /^\s*<script\b/i.test(content)
}

/**
 * First columns that name no record: the table shows two versions of the same thing side by side.
 */
const VERSIONS = new Set(['So', 'Statt', 'Vermeiden'])

/**
 * The columns of all tables begin on one grid: eight lines that divide the text, so that the eye finds a column
 * where it was in the table above.
 */
const GRID_LINES = 8

/**
 * What tables pay, in shares of their lines, for columns that line up less well with those of other tables: for a
 * column that begins off the quarters of the text, and for one with a word that is wider than it is, which moves the
 * columns behind it off the grid.
 */
const PRICE = { offQuarters: 1.05, tooNarrow: 1.1 }

/** A word of wide letters needs more room than its number of characters says, „Nebenbutton“ a tenth more. */
const WIDE_WORD = 1.1

/**
 * Two tables stand on the pages of nearly all components and look the same there; the first column names them. The
 * interface has five columns, too many for the grid: its description begins at the half of the text, and
 * the four before it share the other half by their longest words, such as „v-model:open“ and „Standard“. The
 * columns of the contrasts hold their longest words on every page, such as „ausgenommen“.
 */
const COMPONENT_COLUMNS: Record<string, number[]> = {
  Name: [17.5, 9, 11.5, 12, 50],
  Paarung: [57.5, 12.5, 12.5, 17.5],
}

/** Up to this length inline code without spaces stays on one line (see the renderer of `code_inline`). */
const SHORT_CODE = 18

/** A character of code in characters of running text: JetBrains Mono is wider than Inter. */
const CODE_WIDTH = 1.2

/** What stays whole in a line: its width in characters of running text, and the space at its end, which a line drops. */
interface WholePart {
  width: number
  space: number
}

/**
 * Splits the content of a cell where browsers may break its lines: in running text after a space, a hyphen and a
 * slash; in long code also after a dot and between the words of camel case; in short code nowhere.
 *
 * @param cell - The content of the cell.
 * @returns For each line of the Markdown – a `<br>` begins a new one – the parts that stay whole.
 */
function wholeParts(cell: TableToken): WholePart[][] {
  const lines: WholePart[][] = [[]]
  let goesOn = false
  const add = (words: string, breaks?: RegExp, scale = 1) => {
    for (const part of breaks ? words.split(breaks) : [words]) {
      const width = part.length * scale
      const space = part.endsWith(' ') ? scale : 0
      const last = lines.at(-1)!.at(-1)
      if (goesOn && last) Object.assign(last, { width: last.width + width, space })
      else lines.at(-1)!.push({ width, space })
      goesOn = false
    }
    goesOn = !/[ /-]$/.test(words)
  }
  for (const { type, content } of cell.children ?? []) {
    if (type === 'text') add(decodeEntities(content).replace(/\u00ad/g, ''), /(?<=[ /-])/)
    else if (type === 'code_inline')
      add(content, isShortCode(content) ? undefined : /(?<=[^-][/.-]| )|(?<=[a-z])(?=[A-Z])/, CODE_WIDTH)
    else if (/^<br\b/.test(content)) goesOn = lines.push([]) < 0
    else if (/gender-colon|thousands-separator/.test(content)) add(':')
  }
  return lines
}

/**
 * Lists all ways to divide the grid among the columns of a table.
 *
 * @param columns - The number of columns.
 * @param lines - The number of lines of the grid that they share.
 * @returns The widths of the columns, in lines of the grid.
 */
function divisions(columns: number, lines = GRID_LINES): number[][] {
  if (columns === 1) return [[lines]]
  return Array.from({ length: lines - columns + 1 }, (_, index) => index + 1).flatMap((first) =>
    divisions(columns - 1, lines - first).map((others) => [first, ...others]),
  )
}

/**
 * Counts the lines of a table whose columns have certain widths, as a browser lays it out: a column narrower than
 * one of its parts grows to that width, and the others give the room.
 *
 * @param rows - The parts of the cells, row by row, with the header row.
 * @param longest - The width of the longest part of each column, in characters.
 * @param widths - The widths of the columns, in characters.
 * @returns The number of lines, or infinity where the parts need more room than the table has.
 */
function linesOfTable(rows: WholePart[][][][], longest: number[], widths: number[]): number {
  const least = longest.map((width, column) => width + gapIn(column, widths.length))
  const missing = widths.reduce((sum, width, column) => sum + Math.max(0, least[column] - width), 0)
  const spare = widths.reduce((sum, width, column) => sum + Math.max(0, width - least[column]), 0)
  if (missing > spare) return Infinity
  const rooms = widths.map(
    (width, column) =>
      Math.max(least[column], width - (missing * (width - least[column])) / (spare || 1)) - gapIn(column, widths.length),
  )
  const linesOf = (parts: WholePart[], room: number) => {
    let lines = 1
    let used = 0
    for (const { width, space } of parts) {
      if (used > 0 && used + width - space > room) {
        lines++
        used = 0
      }
      used += width
    }
    return lines
  }
  return rows.reduce(
    (sum, row) => sum + Math.max(...row.map((cell, column) => cell.reduce((all, line) => all + linesOf(line, rooms[column]), 0))),
    0,
  )
}

/**
 * Tells how much of a column the gap to its neighbors takes: three characters between two columns, half of it in each.
 *
 * @param column - The index of the column.
 * @param count - The number of columns.
 * @returns The width, in characters.
 */
function gapIn(column: number, count: number): number {
  return column === 0 || column === count - 1 ? 1.5 : 3
}

/**
 * Chooses the columns with which a table needs the fewest lines, on a computer and on a tablet or paper together. The
 * text is about as wide as 100 characters there and as 75 here. All tables of the manual together are as high as
 * with columns that the browser chooses for each of them alone (2026-12-23: 0.4 % higher on a computer, 0.8 %
 * lower on a tablet).
 *
 * @param rows - The contents of the cells, row by row, with the header row.
 * @param versions - Whether the table shows two versions side by side: they are equally wide.
 * @returns The element that gives the columns their widths, or nothing where their content does.
 */
function columnGroup(rows: TableToken[][], versions: boolean): string {
  const count = rows[0].length
  const group = (widths: number[]) =>
    `<colgroup>${widths.map((width) => `<col style="width: ${width}%">`).join('')}</colgroup>\n`
  if (versions && count === 2) return group([50, 50])
  const known = COMPONENT_COLUMNS[plainText(rows[0][0], 'drawn')]
  if (known?.length === count) return group(known)
  if (count > 4) return ''
  const parts = rows.map((row) => row.map(wholeParts))
  const longest = rows[0].map((_, column) =>
    Math.max(0, ...parts.flatMap((row) => row[column].flat().map(({ width, space }) => width - space))),
  )
  // Two versions are equally wide, also where a third column says why the second one is better.
  const possible = divisions(count).filter(([first, second]) => !versions || first === second)
  const costs = possible.map((division) => {
    const widthsIn = (text: number) => division.map((width) => (width * text) / GRID_LINES)
    const begins = division.slice(0, -1).map((_, column) => division.slice(0, column + 1).reduce((sum, width) => sum + width))
    let cost = linesOfTable(parts, longest, widthsIn(100)) + linesOfTable(parts, longest, widthsIn(75))
    if (begins.some((line) => line % (GRID_LINES / 4) !== 0)) cost *= PRICE.offQuarters
    if (widthsIn(100).some((width, column) => longest[column] * WIDE_WORD + gapIn(column, count) > width)) cost *= PRICE.tooNarrow
    return { division, cost }
  })
  const best = costs.reduce((least, next) => (next.cost < least.cost ? next : least))
  return best.cost === Infinity ? '' : group(best.division.map((width) => (width * 100) / GRID_LINES))
}

/**
 * Tells whether inline code is so short that it stays on one line.
 *
 * @param code - The code.
 * @returns Whether no line breaks in it.
 */
function isShortCode(code: string): boolean {
  return code.length <= SHORT_CODE && !/\s/.test(code)
}

/**
 * Splits the cell that names a record at its first line break: what follows explains the name, such as what a
 * color role is for. It gets a class of its own, so that only the name stands out where rows stack, and the
 * name alone becomes the short form of the header (`abbr`). JAWS and VoiceOver say that with the values of the
 * row, NVDA still the whole cell (nvaccess/nvda, issue 3566, open in July 2026). A column of its own for what
 * the 38 color roles are for made their table 29 % higher, and wider than a tablet (tried on 2026-12-23).
 *
 * @param cell - The token that opens the cell.
 * @param inline - The content of the cell.
 */
function markRecordNote(cell: TableToken, inline: TableToken): void {
  const parts = inline.children ?? []
  const end = parts.findIndex(({ type, content }) => type === 'html_inline' && /^<br\s*\/?>$/.test(content))
  if (end === -1) return
  const tag = (content: string): TableToken => Object.assign(Object.create(parts[end]), { content })
  cell.attrSet('abbr', plainText({ ...inline, children: parts.slice(0, end) }, 'drawn'))
  parts.splice(end + 1, 0, tag('<span class="record-note">'))
  parts.push(tag('</span>'))
}

/**
 * Turns a cell into the header of its row, which screen readers say with every other cell of it.
 *
 * @param tokens - Tokens of the page.
 * @param index - Index of the token that opens the cell; its content and its end follow.
 */
function makeRowHeader(tokens: TableToken[], index: number): void {
  for (const token of [tokens[index], tokens[index + 2]]) token.tag = 'th'
  tokens[index].attrSet('scope', 'row')
}

/**
 * Prepares a Markdown table for people who go through its cells with a screen reader and for stacking on
 * narrow screens (.table-scroll in bricks/layout.css). The first cell of a row becomes its header, because it
 * names the record, except in a table of versions; where two records share a name, such as one pair of colors in light
 * and in dark mode, the second cell becomes a header too. Every cell but the first gets the name of its column in
 * data-label, and each element its table role, because browsers may drop the semantics of a table whose
 * display changes. A matrix, which only works as a grid, is marked with {.table-matrix} below the table: it
 * keeps scrolling, so its elements need neither names nor roles. Runs when the table is rendered, after every
 * plugin has set its attributes.
 *
 * @param tokens - Tokens of the page.
 * @param start - Index of the table_open token.
 * @returns The element that gives the columns their widths, for the start of the table.
 */
function labelTable(tokens: TableToken[], start: number): string {
  const isMatrix = (tokens[start].attrGet('class') ?? '').split(/\s+/).includes('table-matrix')
  if (!isMatrix) tokens[start].attrSet('role', 'table')
  const labels: string[] = []
  const rows: TableToken[][] = []
  const secondCells: number[] = []
  let versions = false
  let column = 0
  for (let index = start + 1; index < tokens.length && tokens[index].type !== 'table_close'; index++) {
    const token = tokens[index]
    const setRole = (role: string) => isMatrix || token.attrSet('role', role)
    switch (token.type) {
      case 'thead_open':
      case 'tbody_open':
        setRole('rowgroup')
        break
      case 'tr_open':
        column = 0
        rows.push([])
        setRole('row')
        break
      case 'th_open':
        labels.push(plainText(tokens[index + 1], 'drawn'))
        rows[0].push(tokens[index + 1])
        setRole('columnheader')
        break
      case 'thead_close':
        versions = VERSIONS.has(labels[0])
        break
      case 'td_open':
        rows.at(-1)!.push(tokens[index + 1])
        if (column === 1) secondCells.push(index)
        if (column === 0 && !versions) {
          makeRowHeader(tokens, index)
          setRole('rowheader')
          markRecordNote(token, tokens[index + 1])
          if (isOneLink(tokens[index + 1].children ?? [])) token.attrJoin('class', 'record-link')
        } else if (!isMatrix) {
          setRole('cell')
          token.attrSet('data-label', labels[column] ?? '')
          const [first] = tokens[index + 1].children ?? []
          if (first?.type === 'code_inline') first.attrJoin('class', 'code-value')
        }
        break
      case 'td_close':
        column++
        break
    }
  }
  if (isMatrix) return ''
  const names = rows.slice(1).map(([name]) => plainText(name, 'drawn'))
  if (!versions && new Set(names).size < names.length)
    for (const index of secondCells) {
      makeRowHeader(tokens, index)
      tokens[index].attrSet('role', 'rowheader')
    }
  return columnGroup(rows, versions)
}

/**
 * Tells whether the content of a list item is one link and nothing else, such as a download of
 * the logo: then the link stands on its own, not in a sentence.
 *
 * @param children - Inline tokens of the item's paragraph.
 * @returns True if a link opens first, closes last and holds everything in between.
 */
function isOneLink(children: TableToken[]): boolean {
  const parts = children.filter((token) => token.type !== 'text' || token.content.trim() !== '')
  if (parts[0]?.type !== 'link_open' || parts.at(-1)?.type !== 'link_close') return false
  let depth = 0
  return parts.every((token, index) => {
    if (token.type === 'link_open') depth++
    if (token.type === 'link_close') depth--
    return depth > 0 || index === parts.length - 1
  })
}

export default defineConfig({
  lang: 'de-DE',
  title: 'Design-System',
  titleTemplate: ':title – Digitale Barrierefreiheit e.V.',
  description:
    'Das Design-System von Digitale Barrierefreiheit e.V.: Marke, Gestaltung, Komponenten, Druck und digitale Medien.',
  base,
  cleanUrls: true,
  // The sample pages and the demo come after this check; scripts/check-links.mjs follows every link of the finished build.
  ignoreDeadLinks: [isApart],
  lastUpdated: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}brand/logo/favicon.svg` }],
    // The pictures follow the choice right after the page does. These functions stand alone, so that their text runs in the
    // page.
    ['script', {}, `${COLORS}\n(${adjustPicturesEarly.toString()})(${adaptMediaQuery.toString()})`],
  ],
  markdown: {
    anchor: { permalink: undefined },
    theme: CODE_THEME,
    // VitePress highlights after the fence rule has run, so the code block itself is finished by
    // a transformer of the highlighter.
    codeTransformers: [
      {
        name: 'dbf-code-sample',
        // The names of the design system, and the words whose color a grammar misses (D-079).
        tokens(lines) {
          return recolor(lines, this.source, this.options.lang)
        },
        pre(node) {
          // The block's inline colors would cover the surface of the sample, which the manual's
          // CSS sets; the colors of the tokens come from the theme.
          delete node.properties.style
          // Code wraps at every width and never scrolls (D-065), so no block is a region or a tab
          // stop; the highlighter would make each one a tab stop.
          delete node.properties.tabindex
          // Code stays as written when a browser translates the page, so that the button
          // „Code kopieren“ copies what the sample shows.
          node.properties.translate = 'no'
        },
        line(node) {
          // A line that wraps continues two characters further in than its own start (D-065): the
          // manual's CSS reads the indentation of the line, in characters, from this property.
          const indentation = /^[ \t]*/.exec(textOf(node))![0]
          if (indentation) {
            node.properties.style = `--dbf-code-indent: ${indentation.replaceAll('\t', '    ').length}`
            keepIndentationWithCode(node, indentation)
          }
          keepMinusWithWord(node)
          keepSymbolsWhole(node)
        },
      },
    ],
    // External links open in the same tab, like every other link: a new tab without warning
    // disorients people who use a screen reader or a magnifier and breaks the Back button
    // (3.2.5 Change on Request, technique G201). VitePress would set target="_blank".
    externalLinks: { target: '_self', rel: 'noreferrer' },
    // Headings h2 and h3 go into the page data, so that the theme renders the in-page navigation
    // at build time: it works without JavaScript.
    headers: { level: [2, 3] },
    config(md) {
      decodeEntities = md.utils.unescapeAll

      // A bare email address stays text: the manual quotes addresses in examples of messages, such
      // as „etwa name@example.org“. A real address is written as a link of its own.
      md.linkify.set({ fuzzyEmail: false })

      // Code samples get a bar that names the language and holds the button „Code kopieren“
      // (code-copy.ts) instead of VitePress's empty, English copy button. The confirmation
      // „Kopiert“ stands beside the button, or below it. Every button of a page shows the same
      // words, so its name goes on to say which sample it copies, after its language and the
      // section above it: „Code kopieren aus dem Beispiel in Kotlin, Abschnitt „…““, with an
      // ordinal word where a language repeats in a section, from „ersten“ on. Lists of buttons in screen readers
      // show names, not descriptions (a11y-auditor). The visible words stand first (2.5.3); the
      // rest is hidden, so that it is heard with the button only.
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, index, options, env, self) => {
        const token = tokens[index]
        const language = /^[\w-]+/.exec(token.info.trim())?.[0] ?? ''
        const languageName = CODE_LANGUAGES[language] ?? language
        let heading = ''
        for (let i = index - 1; i >= 0; i--) {
          if (tokens[i].type === 'heading_open') {
            heading = plainText(tokens[i + 1], 'spoken')
            break
          }
        }
        env.codeCount = (env.codeCount ?? 0) + 1
        env.codeLabels ??= new Map()
        const key = `${heading}\u0000${languageName}`
        const seen = (env.codeLabels.get(key) ?? 0) + 1
        env.codeLabels.set(key, seen)
        const id = `code-sample-${env.codeCount}`
        // „aus dem Beispiel“ says that there is one: the first of several samples of a language in a
        // section is „aus dem ersten Beispiel“ (german-editor).
        let total = seen
        for (let i = index + 1; i < tokens.length && tokens[i].type !== 'heading_open'; i++) {
          const other = /^[\w-]+/.exec(tokens[i].info.trim())?.[0] ?? ''
          if (tokens[i].type === 'fence' && (CODE_LANGUAGES[other] ?? other) === languageName) total += 1
        }
        const ordinal = total > 1 && seen === 1 ? 'ersten' : ordinalWord(seen, 'n').toLowerCase()
        const context = `aus dem ${ordinal ? `${ordinal} ` : ''}Beispiel in ${languageName}${inSection(heading)}`
        const html = fence(tokens, index, options, env, self)
        const bar =
          '<div class="code-sample-bar">' +
          `<span class="code-sample-language">${languageName}</span>` +
          '<span class="code-copy">' +
          '<span class="code-copy-done" aria-hidden="true"><span class="icon icon-status-success" aria-hidden="true"></span>Kopiert</span>' +
          `<button type="button" id="${id}-copy" class="code-copy-button button-quiet button-nondirectional" aria-labelledby="${id}-copy ${id}">Code kopieren</button>` +
          `<span id="${id}" hidden>${md.utils.escapeHtml(context)}</span>` +
          '</span>' +
          '</div>'
        return html
          .replace(/<button[^>]*class="copy"[^>]*><\/button>/, '')
          .replace(/^<div class="language-/, '<div class="code-sample language-')
          .replace(/<span class="lang">[^<]*<\/span>/, bar)
      }

      // Wide tables scroll inside their own region instead of widening the page (reflow at 320 px).
      // Each region is named after the heading above the table, so that every name is unique.
      md.renderer.rules.table_open = (tokens, index, _options, env, self) => {
        let heading = ''
        for (let i = index - 1; i >= 0; i--) {
          if (tokens[i].type === 'heading_open') {
            heading = plainText(tokens[i + 1], 'spoken')
            break
          }
        }
        env.tableCount = (env.tableCount ?? 0) + 1
        env.tableLabels ??= new Map()
        const seen = (env.tableLabels.get(heading) ?? 0) + 1
        env.tableLabels.set(heading, seen)
        const label = regionName('Tabelle', heading, seen)
        const columns = labelTable(tokens, index)
        return `<div class="table-scroll" role="region" aria-label="${md.utils.escapeHtml(label)}" tabindex="0"><table${self.renderAttrs(tokens[index])}>\n${columns}`
      }
      md.renderer.rules.table_close = () => '</table></div>\n'

      // Short inline code stays on one line: browsers break after a hyphen, and `---:` or
      // `icon-close` would leave a lone piece at the end of a line. Up to 18 characters, as many
      // as the longest class name of a component (`.file-link-details`). Longer code may still wrap,
      // so that it never widens the page at 320 px; a path or a qualified name breaks after a slash
      // or a dot between names, a type before what it holds (`Record<string, string>`), and a long name
      // between the words of its camel case, rather than inside a word
      // (`packages/tokens/compose/DbfTokens.kt`, `AccessibilityNotification.Announcement`).
      // A custom property keeps its prefix whole: `--dbf-` never breaks between its hyphens. The
      // name of an ARIA attribute before its value stays whole too, so that „aria-“ never ends a
      // line; a line may break before its value (`aria-required="true"`).
      const codeInline = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, index, options, env, self) => {
        const { content } = tokens[index]
        if (isShortCode(content)) {
          tokens[index].attrJoin('class', 'code-short')
          return codeInline(tokens, index, options, env, self)
        }
        const html = codeInline(tokens, index, options, env, self)
        const start = html.indexOf('>') + 1
        const end = html.lastIndexOf('</code>')
        const breakable = html
          .slice(start, end)
          .replace(/\//g, '/<wbr>')
          .replace(/(?<=\w)\.(?=[A-Za-z])/g, '.<wbr>')
          .replace(/(?<=[a-z])(?=[A-Z])/g, '<wbr>')
          .replace(/(?<=\w)&lt;(?=[\w, ]+&gt;$)/g, '&lt;<wbr>')
          .replace(/^--[a-z]+-/, (prefix) => `<span class="code-prefix">${prefix}</span>`)
          .replace(/^aria-[a-z]+(?==)/, (name) => `<span class="code-short">${name}</span><wbr>`)
        return html.slice(0, start) + breakable + html.slice(end)
      }

      // A column aligned right (`---:`) is a column of numbers: its cells get .numeric (tabular
      // figures, aligned at the end) instead of an inline style.
      for (const type of ['th_open', 'td_open']) {
        md.renderer.rules[type] = (tokens, index, options, _env, self) => {
          const token = tokens[index]
          if (token.attrGet('style') === 'text-align:right') {
            token.attrs = (token.attrs ?? []).filter(([name]) => name !== 'style')
            token.attrJoin('class', 'numeric')
          }
          return self.renderToken(tokens, index, options)
        }
      }

      // German typography: spaces that must not break (keepTogether), in Markdown text and in the
      // text of raw HTML, which many examples use. Code is never touched.
      md.core.ruler.before('text_join', 'keep-together', (state) => {
        for (const block of state.tokens) {
          if (block.type === 'html_block') block.content = withPictures(block.content, state.env)
          if (isScript(block)) continue
          if (block.type === 'html_block') block.content = keepTogetherInHtml(block.content)
          if (block.type !== 'inline' || !block.children) continue
          const piece = (type: 'text' | 'html_inline', content: string) =>
            Object.assign(new state.Token(type, '', 0), { content })
          let links = 0
          let depth = 0
          block.children = block.children.flatMap((token) => {
            if (token.type === 'link_open' || token.type === 'link_close') links += token.nesting
            if (token.type === 'html_inline') depth += namingDepth(token.content)
            if (token.type !== 'text') return [token]
            token.content = keepTogether(token.content, links + depth > 0)
            // Controls of raw HTML keep their words in one piece: many are flex boxes, which would
            // set a word and an element inside it apart.
            if (links === 0) return [token]
            // The parts at odd places are the ones that stay whole.
            return token.content
              .split(UNBROKEN)
              .flatMap((part, index) =>
                index % 2 === 0
                  ? [piece('text', part)]
                  : [piece('html_inline', '<span class="unbroken">'), piece('text', part), piece('html_inline', '</span>')],
              )
          })
        }
      })

      // Links to other websites (D-052): they open in the same tab like every link; the class
      // link-external draws the symbol "Externer Link" after the text, and a hidden text tells
      // screen readers the same, also in their list of links. The hidden text is German even in a
      // link with an English title. A link to a file on another website keeps its format and size
      // and shows the symbol of the external link instead of the download symbol (bricks/content.css).
      // Links written as raw HTML set both themselves; a test checks every built page.
      md.core.ruler.push('external-links', (state) => {
        for (const block of state.tokens) {
          if (block.type !== 'inline' || !block.children) continue
          const children = block.children
          for (let index = 0; index < children.length; index++) {
            const open = children[index]
            if (open.type !== 'link_open' || !isExternal(open.attrGet('href') ?? '')) continue
            open.attrJoin('class', 'link-external')
            const lang = open.attrGet('lang')
            let depth = 0
            for (let close = index + 1; close < children.length; close++) {
              if (children[close].type === 'link_open') depth++
              if (children[close].type !== 'link_close') continue
              if (depth-- > 0) continue
              const hidden = new state.Token('html_inline', '', 0)
              const langAttribute = lang && !/^de\b/i.test(lang) ? ' lang="de"' : ''
              hidden.content = `<span class="visually-hidden"${langAttribute}> (externer Link)</span>`
              children.splice(close, 0, hidden)
              break
            }
          }
        }
      })

      // The router of VitePress knows neither the sample pages nor the demo: with a target it leaves the click to the
      // browser. Raw HTML sets the target itself.
      md.core.ruler.push('links-to-pages-apart', (state) => {
        for (const link of state.tokens.flatMap(({ children }) => children ?? [])) {
          if (link.type === 'link_open' && isApart(link.attrGet('href') ?? '')) link.attrSet('target', '_self')
        }
      })

      // A list whose items are each one link, such as the downloads of the logo, is a list of
      // links that stand on their own (.link-list in bricks/content.css): outside a sentence, each
      // link is a target of at least 44 × 44 CSS px (2.5.5). A list with a class keeps it; lists
      // of raw HTML set the class themselves.
      md.core.ruler.push('link-lists', (state) => {
        const tokens = state.tokens
        tokens.forEach((open, start) => {
          if (open.type !== 'bullet_list_open' || open.attrGet('class')) return
          for (let index = start + 1; tokens[index].level > open.level; index++) {
            const token = tokens[index]
            const depth = token.level - open.level
            if (depth === 1 && token.type.startsWith('list_item_')) continue
            if (depth === 2 && token.type.startsWith('paragraph_')) continue
            if (depth === 3 && token.type === 'inline' && isOneLink(token.children ?? [])) continue
            return
          }
          open.attrJoin('class', 'link-list')
        })
      })

      // What follows each link, in Markdown and in raw HTML (followedBy). Runs after the symbols and
      // the hidden texts of links are in place.
      md.core.ruler.push('link-followers', (state) => {
        const isOpen = (token: { type: string; content: string }) =>
          token.type === 'link_open' || (token.type === 'html_inline' && /^<a\b/i.test(token.content))
        const isClose = (token: { type: string; content: string }) =>
          token.type === 'link_close' || (token.type === 'html_inline' && /^<\/a>/i.test(token.content))
        for (const block of state.tokens) {
          if (isScript(block)) continue
          if (block.type === 'html_block') block.content = withFollowersInHtml(block.content)
          if (block.type !== 'inline' || !block.children) continue
          const children = block.children
          children.forEach((open, start) => {
            if (!isOpen(open)) return
            const end = children.findIndex((token, index) => index > start && isClose(token))
            const after = children
              .slice(end + 1)
              .map((token) => (/^(?:soft|hard)break$/.test(token.type) ? ' ' : token.content))
            const follower = followedBy(after.join(''))
            if (!follower) return
            if (open.type === 'link_open') open.attrSet('data-followed-by', follower)
            else open.content = open.content.replace(/^<a\b/i, `<a data-followed-by="${follower}"`)
          })
        }
      })

      // Root-relative links of raw HTML get the base path, as Markdown links do (D-055).
      md.core.ruler.push('base-in-html', (state) => {
        for (const block of state.tokens) {
          if (isScript(block)) continue
          if (block.type === 'html_block') block.content = withBaseInHtml(block.content)
          if (block.type !== 'inline' || !block.children) continue
          for (const token of block.children) {
            if (token.type === 'html_inline') token.content = withBaseInHtml(token.content)
          }
        }
      })

      // The in-page navigation repeats the h2 and h3 of the page (markdown.headers). VitePress
      // collects their titles as plain text while it renders; each title also gets its HTML, which
      // keeps the language of words and the optical separators (titleHtml). VitePress takes the
      // same headings in the same order: h2 and h3 outside of containers.
      const render = md.renderer.render.bind(md.renderer)
      md.renderer.render = (tokens, options, env) => {
        const html = render(tokens, options, env)
        const titles = tokens.flatMap((token, index) =>
          token.type === 'heading_open' && token.level === 0 && (token.tag === 'h2' || token.tag === 'h3')
            ? [titleHtml(tokens[index + 1] as unknown as TableToken)]
            : [],
        )
        const all = (headers: PageHeader[]): PageHeader[] => headers.flatMap((header) => [header, ...all(header.children)])
        all((env.headers ?? []) as PageHeader[]).forEach((header, index) => {
          header.titleHtml = titles[index]
        })
        return html
      }

      // Optical separators (D-030): authors write "Nutzer:innen" and "10.670"; the manual sets the
      // gender colon and the thousands separator as CSS-drawn characters that screen readers skip.
      // Runs before text_join, so an escaped "\:" stays a literal colon; code is never touched. A soft
      // hyphen (`&shy;`) in a heading or a link becomes one that the CSS draws, or it would stay in their
      // names (D-111); in running text it stays the character.
      md.core.ruler.before('text_join', 'optical-separators', (state) => {
        for (const [index, block] of state.tokens.entries()) {
          if (block.type !== 'inline' || !block.children) continue
          let names = state.tokens[index - 1]?.type === 'heading_open' ? 1 : 0
          block.children = block.children.flatMap((token) => {
            if (token.type === 'link_open') names++
            else if (token.type === 'link_close') names--
            if (names && token.type === 'text_special' && token.content === '\u00ad') {
              const joint = new state.Token('html_inline', '', 0)
              joint.content = '<span class="word-joint"></span>'
              return [joint]
            }
            if (token.type !== 'text') return [token]
            return splitSeparators(token.content).map(({ html, content }) => {
              const piece = new state.Token(html ? 'html_inline' : 'text', '', 0)
              piece.content = content
              return piece
            })
          })
        }
      })
    },
  },
  themeConfig: {
    sidebar,
    // In-page navigation beside the content ("Auf dieser Seite"): on for every page; a page can
    // turn it off with `aside: false` or show deeper headings with `outline: [2, 3]`.
    aside: true,
    outline: 2,
  },
  vite: {
    plugins: [tailwindcss(), pageScripts(), serveSamples(base)],
    build: { license: { fileName: LICENCES } },
    ...vueLibrary(),
  },
  async buildEnd({ outDir }) {
    // Published addresses that have changed keep leading to their pages.
    writeRedirects(outDir, base)
    addLicenceOfStyles(outDir)
    // The whole pages to which the chapter about layouts leads.
    await writeSamples(outDir, base)
  },
})
