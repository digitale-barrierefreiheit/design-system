/**
 * Sample pages: whole pages of a website and of an app, made of the HTML that the pages of the
 * manual print. They stand below `/muster/`, where people can use them as in reality: open the
 * menu, zoom, turn the phone, print. The pictures of the chapter about layouts are taken from them
 * (scripts/layouts/), and the pictures of a header or a footer hold the same HTML, so a picture, the
 * code below it and the page never differ.
 *
 * A comment right above a sample of the manual names it: `<!-- sample: header -->`. A comment in an
 * example puts the same HTML there as a picture: `<!-- picture: header -->`, with the menu open:
 * `<!-- picture: header open -->`. What a page needs beside the printed HTML, such as more entries
 * of a list, stands in `samples/<name>.html`.
 *
 * Their style sheet holds the CSS package alone and nothing of the manual, their script what the
 * pages of the components print for websites without Vue, and a few lines for radio buttons. Search
 * engines leave them out, and so does the sitemap.
 *
 * @module
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { build, type Plugin } from 'vite'
import { readSamples } from './page-scripts.ts'
import { FRAMES, PAGES, SCRIPTS, type SamplePage } from './samples/pages.ts'

/** Folder of the Markdown pages. */
const DOCS = fileURLToPath(new URL('../', import.meta.url))

/** Folder with what no page prints: more entries of lists, and the style sheet. */
const OWN = fileURLToPath(new URL('./samples/', import.meta.url))

/** The path below which the sample pages stand, with the base path of the manual before it. */
const FOLDER = 'muster/'

/** A sample with a name: the comment, and right below it the HTML. */
const NAMED = /^<!-- sample: ([\w-]+) -->\n+```html\n([\s\S]*?)\n```$/gm

/** A comment that a picture takes the place of. */
const PICTURE = /<!-- picture: ([\w-]+)( open)? -->/g

/**
 * The form to which the radio buttons of a sample page belong. They need their names to be one group, and would send
 * them; nobody can send this form.
 */
const UNSENT = 'bleibt-hier'

/** So the Enter key would do nothing on them. On a real page it sends the form, and it does here. */
const ENTER_ON_RADIO_BUTTONS = `document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.repeat || event.defaultPrevented) return
  if (event.target.form?.id !== '${UNSENT}') return
  event.target.parentElement.closest('form')?.requestSubmit()
})`

/** What the manual serves itself for the samples: logos and drawings. */
const FILES = /^\/(?:brand|pictures|layouts)\//

/**
 * Files to which a sample leads, such as an application for membership: they are on our website.
 */
const WEBSITE = 'https://digitale-barrierefreiheit.org'

/** The addresses that have a page of their own. Every other one gets a page with nothing but a title. */
const KNOWN = new Set(PAGES.map(({ path }) => path))

/**
 * Tells links to sample pages from links to pages of the manual.
 *
 * @param href - Address of a link as the Markdown names it, without the base path.
 * @returns Whether it leads to a sample page.
 */
export const isSample = (href: string) => href.startsWith(`/${FOLDER}`)

/** What surrounds the content of the page at an address. */
const frameOf = (path: string) => FRAMES.find(({ below }) => path.startsWith(below))!

/**
 * Reads all samples that have a name, from the pages of the chapters about components, layouts and
 * digital media.
 *
 * @returns Their HTML by their names.
 */
export function readParts(): Map<string, string> {
  const parts = new Map<string, string>()
  for (const folder of ['komponenten', 'layouts', 'digital']) {
    for (const file of readdirSync(join(DOCS, folder)).filter((name) => name.endsWith('.md'))) {
      for (const [, name, html] of readFileSync(join(DOCS, folder, file), 'utf8').matchAll(NAMED)) {
        if (parts.has(name))
          throw new Error(`Two samples are called ${name}; the second stands in ${folder}/${file}.`)
        parts.set(name, html)
      }
    }
  }
  return parts
}

/**
 * Finds a piece of HTML: a printed sample, or a file of this folder with what no page prints.
 *
 * @param parts - The printed samples.
 * @param name - Its name.
 * @returns The HTML.
 */
function partOf(parts: Map<string, string>, name: string): string {
  const own = join(OWN, `${name}.html`)
  const html = parts.get(name) ?? (existsSync(own) ? readFileSync(own, 'utf8').trim() : undefined)
  if (html === undefined) throw new Error(`There is no sample called ${name}.`)
  return html
}

/**
 * Leads the links of samples to the sample pages, and their images to the files of the manual.
 *
 * @param html - HTML with addresses as a website has them, such as `/termine`.
 * @param base - Path under which the manual is served, with a slash at both ends.
 * @returns The HTML with addresses that exist here.
 */
function withAddresses(html: string, base: string): string {
  return html.replace(
    /(\s(?:href|src|srcset|action)=")\/(?!\/)([^"]*)/g,
    (_, start: string, path: string) => {
      if (path.startsWith('files/')) return `${start}${WEBSITE}/${path}`
      if (FILES.test(`/${path}`)) return `${start}${base}${path}`
      // Only a page of its own has sections to which a link can lead.
      const [address] = path.split('#')
      return `${start}${base}${FOLDER}${KNOWN.has(`/${address}`) ? path : address}`
    },
  )
}

/** Words of a piece of HTML, without tags and without what only screen readers hear. */
const wordsOf = (html: string) =>
  html
    .replace(/<span\s+class="(?:visually-hidden|file-link-details)">[\s\S]*?<\/span>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;|\s+/g, ' ')
    .trim()

/**
 * Marks where somebody is in the navigations of a header or a footer, as the page of the Navigation
 * says: `page` on the link to the page itself, in the header also `true` on that to the area in
 * which it lies.
 *
 * @param html - HTML of the header or the footer.
 * @param page - The page.
 * @returns The HTML with at most one current entry in each navigation.
 */
function markCurrent(html: string, page: SamplePage): string {
  const path = page.variantOf ?? page.path
  const area = html.startsWith('<header') ? page.area : undefined
  return html
    .replace(/\saria-current="[^"]*"/g, '')
    .replace(
      /<li>\s*<a\s+class="call-to-action"\s+href="([^"]*)">[^<]*<\/a>\s*<\/li>\n?/g,
      (entry, href: string) =>
        // On the page to which it leads the call to action would do nothing.
        href === path ? '' : entry,
    )
    .replace(
      /(<a\b(?![^>]*class="(?:call-to-action|header-logo|app-name)")[^>]*\shref="([^"]*)")/g,
      (link, _, href: string) => {
        if (href === path) return `${link} aria-current="page"`
        return href === area ? `${link} aria-current="true"` : link
      },
    )
}

/**
 * Fills the breadcrumbs of a page, in the form that their own page prints.
 *
 * @param html - The printed sample of a whole page, with an empty `<nav class="breadcrumbs …">`.
 * @param page - The page.
 * @returns The HTML with the steps above the page, or without breadcrumbs where it names none.
 */
function withBreadcrumbs(html: string, page: SamplePage): string {
  const above = (page.above ?? []).map((path) => PAGES.find((other) => other.path === path)!)
  const steps = [
    frameOf(page.path).start,
    ...above.map(({ path, name, title }) => [path, name ?? title]),
  ].map(([to, name]) => `<li><a href="${to}">${name}</a></li>`)
  const list = `<ol class="breadcrumbs-list">${steps.join('')}<li><span aria-current="page">${page.name ?? page.title}</span></li></ol>`
  return html.replace(
    /(<nav\s+class="breadcrumbs[^>]*>)\s*…\s*(<\/nav>)\s*/,
    (_, start: string, end: string) => (page.above ? `${start}${list}${end}\n    ` : ''),
  )
}

/**
 * Changes the HTML of a page for a variant of it.
 *
 * @param html - The content of the page.
 * @param parts - The printed samples.
 * @param changes - Pairs of what stands there and what takes its place, once each.
 * @returns The changed HTML.
 */
const withChanges = (
  html: string,
  parts: Map<string, string>,
  changes: SamplePage['changes'] = [],
) =>
  changes.reduce((text, [from, to]) => {
    if (text.search(typeof from === 'string' ? RegExp.escape(from) : from) < 0)
      throw new Error(`No sample holds “${from}”.`)
    const words = to.replace(PICTURE, (_, name: string) => partOf(parts, name))
    return text.replace(from, () => words)
  }, html)

/**
 * Puts a page together.
 *
 * @param page - What it holds.
 * @param parts - The printed samples.
 * @param base - Path under which the manual is served.
 * @returns The HTML of the whole page.
 */
function assemble(page: SamplePage, parts: Map<string, string>, base: string): string {
  const frame = frameOf(page.path)
  const content = withChanges(
    page.parts.map((name) => partOf(parts, name)).join('\n\n'),
    parts,
    page.changes,
  ).replace(/<input\b(?=[^>]*type="radio")/g, `$& form="${UNSENT}"`)
  let html = withBreadcrumbs(partOf(parts, frame.page), page)
  for (const name of frame.parts) {
    const part = markCurrent(partOf(parts, name), page)
    const [, tag] = /^<(\w+)/.exec(part)!
    // The page prints `<header class="header">…</header>` where the whole header belongs.
    html = html.replace(new RegExp(`<${tag}\\b[^>]*>\\s*…\\s*</${tag}>`), () => part)
  }
  html = withChanges(html, parts, [...(frame.changes ?? []), ...(page.frameChanges ?? [])])
  if (page.look) html = html.replace('class="app-frame"', `class="app-frame ${page.look}"`)
  if (content.includes(`form="${UNSENT}"`))
    html = html.replace('</body>', `<form id="${UNSENT}" method="dialog" hidden></form>\n  </body>`)
  html = html
    .replace(
      /(<main\b[^>]*>)\s*…\s*(<\/main>)/,
      (_, start: string, end: string) => `${start}\n${content}\n${end}`,
    )
    .replace(
      /<title>[^<]*<\/title>/,
      () =>
        `<title>${page.titleStart ?? ''}${page.title} – ${frame.titleEnd}</title>\n    <meta name="robots" content="noindex">`,
    )
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*/,
      (_, start: string) => start + page.description,
    )
    .replace(/href="\/styles\.css"/, () => 'href="/muster.css"')
    .replace(/src="\/scripts\.js"/, () => 'src="/muster.js"')
    // Only a column whose names somebody can hide takes their script.
    .replace(/\n\s*<script src="\/column\.js"><\/script>/, (line) =>
      html.includes('class="app-column-button"') ? line : '',
    )
    // Nothing that somebody types or chooses here ever leaves the page: without a name a field sends nothing.
    .replace(/(<(?:input|textarea|select)\b(?![^>]*type="radio")[^>]*?)\sname="[^"]*"/g, '$1')
    .replace(/\smethod="post"/g, '')
  // The skip link stays the first link of the page.
  return withAddresses(html, base).replace(
    /<a\s+class="skip-link"[^>]*>[^<]*<\/a>/,
    (skipLink) => `${skipLink}\n    ${noteAbout(page, base)}`,
  )
}

/**
 * The line above every sample page, which says what it is. It stands in the page from the start, so
 * that nobody takes an invented event for one of the association.
 */
function noteAbout(page: SamplePage, base: string): string {
  return `<aside class="sample-note" aria-label="Über diese Seite">
      <p><a href="${base}${page.explainedBy}">Muster aus dem Design-System</a>. ${frameOf(page.path).invented}</p>
    </aside>`
}

/**
 * The sentences below the titles in all lists, by the addresses to which these titles lead. A list
 * with pictures leaves its sentences out in a narrow window, because those pages begin with them.
 */
function sentencesInLists(html: string[]): Map<string, string> {
  const sentences = new Map<string, string>()
  for (const entry of html.flatMap((page) => page.split('<li class="collection-item').slice(1))) {
    const [content] = entry.split('</ul>')
    const href = /\shref="([^"#?]*)/.exec(content)?.[1]
    const sentence = /<p>\s*([\s\S]*?)\s*<\/p>/.exec(content)?.[1]
    if (href && sentence) sentences.set(href, sentence)
  }
  return sentences
}

/**
 * Writes a page for every address to which a sample leads without having it, so that no link ends
 * in an error. Its title is the name of the link.
 */
function missingPages(html: string[]): SamplePage[] {
  const sentences = sentencesInLists(html)
  const missing = new Map<string, SamplePage>()
  for (const page of html) {
    for (const [, action] of page.matchAll(/<form\b[^>]*?\saction="(\/[^"#?]*)/g)) {
      if (!KNOWN.has(action))
        throw new Error(`A form of a sample leads to ${action}, which no sample page has.`)
    }
    for (const [, href, words] of page.matchAll(
      /<a\b[^>]*?\shref="(\/[^"#?]*)[^"]*"[^>]*>([\s\S]*?)<\/a>/g,
    )) {
      if (KNOWN.has(href) || missing.has(href) || FILES.test(href) || href.startsWith('/files/'))
        continue
      const title = wordsOf(words)
      const sentence = sentences.get(href)
      if (title)
        missing.set(href, {
          path: href,
          title,
          description: title,
          parts: [frameOf(href).missing],
          changes: sentence
            ? [
                [
                  '<p>Diese Seite ist',
                  `<p class="lead">${sentence}</p>\n  <p>Der Rest der Seite ist`,
                ],
              ]
            : [],
          explainedBy: 'layouts/',
        })
    }
  }
  return [...missing.values()]
}

/** A title in which a word wider than a phone breaks at its joint (`.word-joint`). */
const withJoints = (title: string) =>
  title.replace(
    /(?<=Gebärden)(?=sprache)|(?<=Mitglieder)(?=bereich|versammlung)/,
    '<span class="word-joint"></span>',
  )

/** All sample pages with their HTML, by the paths of their files below the folder. */
export function samplePages(base: string): Map<string, string> {
  const parts = readParts()
  const sources = PAGES.flatMap((page) =>
    [...frameOf(page.path).parts, ...page.parts].map((name) => partOf(parts, name)),
  )
  const pages = [...PAGES, ...missingPages(sources)]
  return new Map(
    pages.map((page) => [
      `${page.path === '/' ? 'index' : page.path.slice(1)}.html`,
      assemble(page, parts, base).replaceAll('{title}', withJoints(page.title)),
    ]),
  )
}

/** The one script of the sample pages: what these pages of the manual print, in this order. */
export const sampleScript = () =>
  [
    ...SCRIPTS.flatMap((name) => readSamples(readFileSync(join(DOCS, `${name}.md`), 'utf8'), 'js')),
    ENTER_ON_RADIO_BUTTONS,
  ].join('\n\n')

/** What the `<head>` of every page loads first: the colors that somebody has chosen. */
export const colorsScript = () =>
  readSamples(readFileSync(join(DOCS, 'layouts/website.md'), 'utf8'), 'js')[0]

/** What the `<head>` of an app loads after it: whether somebody has hidden the names of its areas. */
export const columnScript = () =>
  readSamples(readFileSync(join(DOCS, 'komponenten/app-frame.md'), 'utf8'), 'js')[0]

/**
 * Writes the sample pages, their style sheet and their scripts into the build.
 *
 * @param outDir - Folder of the built manual.
 * @param base - Path under which the manual is served.
 */
export async function writeSamples(outDir: string, base: string): Promise<void> {
  const folder = join(outDir, FOLDER)
  for (const [path, html] of samplePages(base)) {
    const file = join(folder, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
  }
  writeFileSync(join(folder, 'muster.js'), sampleScript())
  writeFileSync(join(folder, 'colors.js'), colorsScript())
  writeFileSync(join(folder, 'column.js'), columnScript())
  await build({
    root: OWN,
    base: './',
    configFile: false,
    logLevel: 'error',
    plugins: [tailwindcss()],
    build: {
      outDir: folder,
      emptyOutDir: false,
      assetsInlineLimit: 0,
      rollupOptions: {
        input: join(OWN, 'muster.css'),
        output: { assetFileNames: '[name][extname]' },
      },
    },
  })
}

/**
 * Puts pictures of samples into the raw HTML of a page.
 *
 * @param html - Raw HTML of the Markdown, with comments such as `<!-- picture: header -->`.
 * @param page - What the renderer keeps for the page, in which the pictures are counted.
 * @returns The HTML with the samples in the place of these comments. Every picture has ids and
 *   names of its own, because radio buttons with one name would be one group on the whole page. The
 *   build puts the base path before its addresses, as before those of all raw HTML
 *   (`withBaseInHtml()` in config.ts).
 */
export function withPictures(html: string, page: { pictures?: number }): string {
  if (!html.includes('<!-- picture:')) return html
  const parts = readParts()
  return html.replace(PICTURE, (_, name: string, open?: string) => {
    page.pictures = (page.pictures ?? 0) + 1
    const picture = partOf(parts, name)
      .replace(
        /(\s(?:id|name|for|aria-labelledby|aria-describedby)=")([^"]+)/g,
        `$1$2-picture-${page.pictures}`,
      )
      // A picture runs no script: it shows the switch and the button beside it as they look once their scripts do.
      .replace(/(class="[^"]*\b(?:color-scheme|contrast)-switch\b[^"]*")/g, '$1 data-has-script=""')
      // One line, because a blank one would end the raw HTML of the Markdown; a space between two
      // words stays one.
      .replace(/\s*\n\s*/g, ' ')
    return withAddresses(open ? picture.replace(/<details\b/, '<details open') : picture, '/')
  })
}

/**
 * Serves the sample pages while somebody works on the manual (`npm run docs:dev`).
 *
 * @param base - Path under which the manual is served.
 * @returns The plugin.
 */
export function serveSamples(base: string): Plugin {
  return {
    name: 'dbf-samples',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = new URL(request.url ?? '/', 'http://localhost').pathname
        if (!path.startsWith(`${base}${FOLDER}`)) return next()
        const name = decodeURIComponent(path.slice(base.length + FOLDER.length))
        if (name === 'muster.css') {
          request.url = `${base}@fs/${OWN}muster.css?direct`
          return next()
        }
        const isScript = name.endsWith('.js')
        const content = isScript
          ? { 'muster.js': sampleScript, 'colors.js': colorsScript, 'column.js': columnScript }[
              name
            ]?.()
          : samplePages(base).get(`${name.replace(/\.html$/, '') || 'index'}.html`)
        if (!content) return next()
        response.setHeader(
          'Content-Type',
          `${isScript ? 'text/javascript' : 'text/html'}; charset=utf-8`,
        )
        response.end(content)
      })
    },
  }
}
