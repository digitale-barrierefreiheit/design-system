/**
 * Lists sentences of the manual that point back – with „er“, „sie“, „darauf“ or „dort“ – where that
 * sentence or the one before it has changed, each together with the sentence before it. After an
 * edit such a word often points to a wrong noun or to none, above all where a sentence was put in
 * or taken out (LESSONS.md, five reviews). The script judges nothing: read each pair once, and
 * repeat the noun where the two sentences do not name it.
 *
 * Usage: node scripts/pointing-words.mjs [--since=<commit or folder>] [page …]
 * Without --since, the pages are compared with the last commit. A folder holds the pages as they
 * were, laid out as in docs/ – a copy taken before a round of edits shows only what that round
 * changed. Without pages, all pages of docs/ are read; a page is named as in docs/, for example
 * komponenten/switch.md.
 *
 * @module
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Folder of the manual. */
const DOCS = fileURLToPath(new URL('../docs/', import.meta.url))

/** Words that need a noun before them. „es“ is left out where it stands for nothing: „es gibt“. */
const POINTING =
  /(?<![\p{L}\d])(?:er|ihn|ihm|sie|ihnen|es(?! gibt| gilt| geht)|ihre?[mnrs]?|seine?[mnrs]?|diese[mnrs]?|beide[mnrs]?|da(?:bei|durch|für|gegen|mit|nach|von|vor|zu)|dar(?:an|auf|aus|in|über|um|unter)|daneben|dahinter|dort|dorthin|dahin)(?![\p{L}\d])/giu

/** Phrases in which „es“ stands for nothing although the verb comes first. */
const IMPERSONAL = /(?<![\p{L}\d])(?:gibt|gilt|geht|gäbe) es(?![\p{L}\d])/giu

/**
 * Lists the Markdown files below a folder.
 *
 * @param {string} dir - Folder to search.
 * @returns {string[]} Absolute paths.
 */
function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name.startsWith('.') || name === 'node_modules') return []
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return markdownFiles(path)
    return name.endsWith('.md') ? [path] : []
  })
}

/**
 * Turns a line of Markdown into the words that people read.
 *
 * @param {string} line - Line of a page.
 * @returns {string} The line without markup.
 */
function plain(line) {
  return line
    .replace(/<[^>]*>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)(?:\{[^}]*\})?/g, '$1')
    .replace(/\*\*|\{[#.][^}]*\}/g, '')
    .replace(/&nbsp;|&#8239;/g, ' ')
    .replace(/&#8209;/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/ (?=[.,:;!?])/g, '')
    .replace(/^[\s>#-]+|\s+$/g, '')
}

/**
 * Splits a page into its sentences, in the order in which people read them. Code, comments and the
 * front matter are left out; every cell of a table is a text of its own.
 *
 * @param {string} markdown - Source of a page.
 * @returns {{ line: number, text: string }[]} The sentences with the lines they stand in.
 */
function sentencesOf(markdown) {
  const blank = (part) => part.replace(/[^\n]/g, '')
  const source = markdown
    .replace(/^---\n[\s\S]*?\n---\n/, blank)
    .replace(/^( *)(`{3,}).*\n[\s\S]*?^\1\2 *$/gm, blank)
    .replace(/<!--[\s\S]*?-->|<(script|style|pre)\b[\s\S]*?<\/\1>/g, blank)
  return source.split('\n').flatMap((line, index) =>
    line
      .split(/ ?\| ?/)
      .flatMap((cell) => plain(cell).split(/(?<=[.!?:]) +(?=[\p{Lu}\d„`])/u))
      .filter((text) => /\p{L}/u.test(text))
      .map((text) => ({ line: index + 1, text })),
  )
}

/**
 * Pairs every sentence with the one before it.
 *
 * @param {string} markdown - Source of a page.
 * @returns {{ line: number, before: string, text: string }[]} The pairs.
 */
function pairsOf(markdown) {
  const sentences = sentencesOf(markdown)
  return sentences.map(({ line, text }, index) => ({
    line,
    before: sentences[index - 1]?.text ?? '',
    text,
  }))
}

/**
 * Reads a page as it was.
 *
 * @param {string} page - Path below docs/.
 * @param {string} since - Commit or folder.
 * @returns {string} The source, or nothing for a page that did not exist.
 */
function sourceBefore(page, since) {
  if (existsSync(since) && statSync(since).isDirectory()) {
    const path = join(since, page)
    return existsSync(path) ? readFileSync(path, 'utf8') : ''
  }
  try {
    return execFileSync('git', ['show', `${since}:docs/${page}`], {
      cwd: DOCS,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    return ''
  }
}

const options = process.argv.slice(2)
const since =
  options.find((option) => option.startsWith('--since='))?.slice('--since='.length) ?? 'HEAD'
const named = options.filter((option) => !option.startsWith('--'))
const pages = named.length ? named : markdownFiles(DOCS).map((path) => relative(DOCS, path))

if (!existsSync(since)) {
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', `${since}^{commit}`], {
      cwd: DOCS,
      stdio: 'ignore',
    })
  } catch {
    console.error(`${since} is neither a folder nor a commit.`)
    process.exit(1)
  }
}

let count = 0
for (const page of pages) {
  const known = new Set(
    pairsOf(sourceBefore(page, since)).map(({ before, text }) => `${before}\n${text}`),
  )
  for (const { line, before, text } of pairsOf(readFileSync(join(DOCS, page), 'utf8'))) {
    if (known.has(`${before}\n${text}`)) continue
    const marked = text
      .replace(IMPERSONAL, (phrase) => phrase.replace(' es', ' _'))
      .replace(POINTING, '»$&«')
      .replace(/ _(?![\p{L}\d])/gu, ' es')
    if (!marked.includes('»')) continue
    count += 1
    console.log(`docs/${page}:${line}\n  ${before}\n  ${marked}\n`)
  }
}
console.log(`${count} sentences to read since ${since}.`)
