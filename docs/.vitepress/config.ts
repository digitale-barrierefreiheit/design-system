/**
 * VitePress configuration of the design system manual: German, static, no third-party requests.
 * The navigation and sidebar defined here are read by the custom theme in ./theme.
 *
 * @module
 */
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

/**
 * Path under which the manual is served: "/" on its own domain, "/design-system/" on the project
 * page of GitHub Pages until the domain points there (D-055). The Pages workflow sets DOCS_BASE
 * from actions/configure-pages; locally the manual is served at "/".
 */
const base = `/${(process.env.DOCS_BASE ?? '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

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
 * Puts the base path in front of the root-relative links of raw HTML, which VitePress leaves as
 * they are (it rewrites Markdown links, and Vite rewrites the sources of images).
 *
 * @param html - Raw HTML of the manual's Markdown.
 * @returns The HTML with every `<a href="/…">` below the base path.
 */
function withBaseInHtml(html: string): string {
  if (base === '/') return html
  return html.replace(/(<a\b[^>]*?\shref=")\/(?!\/)/g, `$1${base}`)
}

/** Sidebar of the manual: chapters and their pages, in reading order. */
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
      { text: 'Sprache und Ton', link: '/marke/sprache' },
    ],
  },
  {
    text: 'Digitale Gestaltung',
    items: [
      { text: 'Bausteine für Seiten', link: '/digital/bausteine' },
      { text: 'Design-Tokens', link: '/digital/tokens' },
    ],
  },
  {
    text: 'Komponenten',
    items: [
      { text: 'Übersicht', link: '/komponenten/' },
      { text: 'Button', link: '/komponenten/button' },
      { text: 'Meldung', link: '/komponenten/meldung' },
    ],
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

/** The parts of a markdown-it token that the table renderer reads and writes. */
interface TableToken {
  type: string
  content: string
  children: TableToken[] | null
  attrGet(name: string): string | null
  attrSet(name: string, value: string): void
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
  return html.replace(/\u00ad|&shy;/g, '').replace(/[ \t\n]+/g, ' ').trim()
}

/** A heading in the page data of VitePress, with the title as HTML that the theme renders. */
interface PageHeader {
  title: string
  titleHtml?: string
  children: PageHeader[]
}

/**
 * Keeps together what German typography never separates at the end of a line: a spaced en dash
 * stays with the word before it („Wort – Wort“), a range of numbers stays whole („2001–2004“), a
 * color stays with its step („Neutral 700“), a CMYK value with its parts („C100 M60 Y0 K50“), a
 * standard with its number („DIN 32975“, „DIN SPEC 33429“, „DIN 5008:2020-03“) and a code with
 * the word before it („Leitfaden G003“).
 *
 * @param text - Plain text.
 * @returns The text with no-break spaces.
 */
function keepTogether(text: string): string {
  return text
    .replace(/ – /g, '\u00a0– ')
    .replace(/(?<=\d)–(?=\d)/g, '–\u2060')
    .replace(/(?<=\b(?:Blau|Gelb|Neutral|Rot|Grün|Bernstein)) (?=\d)/g, '\u00a0')
    .replace(/(?<=\b[CMY]\d{1,3}) (?=[MYK]\d)/g, '\u00a0')
    .replace(/(?<=\bDIN) (?=(?:SPEC|EN|ISO)\b)/g, '\u00a0')
    .replace(/(?<=\b(?:DIN|EN|ISO|IEC|SPEC)) (?=\d)/g, '\u00a0')
    .replace(/(?<=\d)-(?=\d)/g, '-\u2060')
    .replace(/(?<=\p{L}) (?=\p{Lu}\d{3}\b)/gu, '\u00a0')
}

/**
 * Applies keepTogether to the text of raw HTML, between its tags; tags and attributes stay as they
 * are.
 *
 * @param html - Raw HTML of the manual's Markdown.
 * @returns The HTML with no-break spaces in its text.
 */
function keepTogetherInHtml(html: string): string {
  return html.replace(/(<[^>]*>)|([^<]+)/g, (_match, tag?: string, text?: string) => tag ?? keepTogether(text ?? ''))
}

/**
 * Prepares a Markdown table for stacking on narrow screens (.table-scroll in bricks/layout.css):
 * each cell gets the name of its column in data-label, and each element its table role, because
 * browsers may drop the semantics of a table whose display changes. A matrix, which only works as
 * a grid, is marked with {.table-matrix} below the table and keeps scrolling. Runs when the table
 * is rendered, after every plugin has set its attributes.
 *
 * @param tokens - Tokens of the page.
 * @param start - Index of the table_open token.
 */
function labelTable(tokens: TableToken[], start: number): void {
  if ((tokens[start].attrGet('class') ?? '').split(/\s+/).includes('table-matrix')) return
  tokens[start].attrSet('role', 'table')
  const labels: string[] = []
  let column = 0
  for (let index = start + 1; index < tokens.length && tokens[index].type !== 'table_close'; index++) {
    const token = tokens[index]
    switch (token.type) {
      case 'thead_open':
      case 'tbody_open':
        token.attrSet('role', 'rowgroup')
        break
      case 'tr_open':
        column = 0
        token.attrSet('role', 'row')
        break
      case 'th_open':
        labels.push(plainText(tokens[index + 1], 'drawn'))
        token.attrSet('role', 'columnheader')
        break
      case 'td_open':
        token.attrSet('role', 'cell')
        token.attrSet('data-label', labels[column] ?? '')
        column++
        break
    }
  }
}

export default defineConfig({
  lang: 'de-DE',
  title: 'Design-System',
  titleTemplate: ':title – Digitale Barrierefreiheit e.V.',
  description:
    'Das Design-System von Digitale Barrierefreiheit e.V.: Marke, Gestaltung, Komponenten, Druck und digitale Medien.',
  base,
  cleanUrls: true,
  lastUpdated: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}brand/logo/favicon.svg` }],
  ],
  markdown: {
    anchor: { permalink: undefined },
    // External links open in the same tab, like every other link: a new tab without warning
    // disorients people who use a screen reader or a magnifier and breaks the Back button
    // (3.2.5 Change on Request, technique G201). VitePress would set target="_blank".
    externalLinks: { target: '_self', rel: 'noreferrer' },
    // Headings h2 and h3 go into the page data, so that the theme renders the in-page navigation
    // at build time: it works without JavaScript.
    headers: { level: [2, 3] },
    config(md) {
      decodeEntities = md.utils.unescapeAll

      // The custom theme has no copy function: drop VitePress's empty, English copy button, which
      // would be an invisible tab stop (2.4.7, 4.1.2).
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (...args) =>
        fence(...args).replace(/<button[^>]*class="copy"[^>]*><\/button>/, '')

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
        const base = heading ? `Tabelle: ${heading}` : 'Tabelle'
        const seen = (env.tableLabels.get(base) ?? 0) + 1
        env.tableLabels.set(base, seen)
        const label = seen > 1 ? `${base} (${seen})` : base
        labelTable(tokens, index)
        return `<div class="table-scroll" role="region" aria-label="${md.utils.escapeHtml(label)}" tabindex="0"><table${self.renderAttrs(tokens[index])}>\n`
      }
      md.renderer.rules.table_close = () => '</table></div>\n'

      // Short inline code stays on one line: browsers break after a hyphen, and `---:` or
      // `icon-close` would leave a lone piece at the end of a line. Longer code may still wrap,
      // so that it never widens the page at 320 px; a path or a qualified name breaks after a slash
      // or a dot between names, and a long name between the words of its camel case, rather than
      // inside a word (`packages/tokens/compose/DbfTokens.kt`, `AccessibilityNotification.Announcement`).
      const codeInline = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, index, options, env, self) => {
        const { content } = tokens[index]
        if (content.length <= 16 && !/\s/.test(content)) {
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
          if (block.type === 'html_block') block.content = keepTogetherInHtml(block.content)
          if (block.type !== 'inline' || !block.children) continue
          for (const token of block.children) {
            if (token.type === 'text') token.content = keepTogether(token.content)
            if (token.type === 'html_inline') token.content = keepTogetherInHtml(token.content)
          }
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

      // Root-relative links of raw HTML get the base path, as Markdown links do (D-055).
      md.core.ruler.push('base-in-html', (state) => {
        for (const block of state.tokens) {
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
      // Runs before text_join, so an escaped "\:" stays a literal colon; code is never touched.
      md.core.ruler.before('text_join', 'optical-separators', (state) => {
        for (const block of state.tokens) {
          if (block.type !== 'inline' || !block.children) continue
          block.children = block.children.flatMap((token) => {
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
    plugins: [tailwindcss()],
  },
})
