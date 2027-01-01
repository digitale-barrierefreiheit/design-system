/**
 * The chapter about layouts (docs/layouts/, D-113 to D-116) and its sample pages (docs/.vitepress/samples.ts): what stands
 * in two places says the same in both.
 *
 * - The overview shows every page of the chapter under the name and in the order of the navigation, with the sentences
 *   with which that page begins.
 * - Every picture that a page shows exists in light and in dark mode, as large as the page says, and none is left over.
 *   As many numbers stand beside a picture as the list after it has entries, on each side from top to bottom.
 * - Every sample is used, and people get to every sample page, from the page that explains it or from another one.
 * - What the pages of the components print of a list, of an event or of a Card stands on a sample page as well.
 * - Day and month of a date stay on one line in every text of the manual and of the samples.
 *
 * tests/e2e/layouts.e2e.spec.ts compares the pictures with the pages that they show.
 *
 * @module
 */
import { existsSync, globSync, readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { readParts, samplePages } from '../../docs/.vitepress/samples'
import { FRAMES, PAGES } from '../../docs/.vitepress/samples/pages'
import { ISSUE, PICTURES } from '../../scripts/layouts/pictures.mjs'

const DOCS = new URL('../../docs/', import.meta.url)
const PUBLIC = new URL('public/layouts/', DOCS)
const SAMPLES = new URL('.vitepress/samples/', DOCS)
const textOf = (path: string): string => readFileSync(new URL(path, DOCS), 'utf8')

/** The pages of the manual, by their paths below docs/. */
const MANUAL = globSync('**/*.md', { cwd: DOCS, exclude: ['node_modules', '.vitepress'] })

/** Those of the chapter. */
const CHAPTER = readdirSync(new URL('layouts/', DOCS)).filter((name) => name.endsWith('.md'))

/** Its entries in the navigation: name and address. */
const NAVIGATION = [
  ...textOf('.vitepress/config.ts').matchAll(/\{ text: '([^']+)', link: '(\/layouts\/[^']*)' \}/g),
].map(([, name, link]) => ({ name: name!, link: link! }))

/** HTML without the spaces and line breaks between its parts, which the width of a page changes. */
const inOneLine = (html: string): string =>
  html.replace(/\s+/g, ' ').replace(/ ?(<[^>]+>) ?/g, '$1')

/** The size of a picture in the format WebP, as a browser writes it. */
function sizeOf(name: string): { width: number; height: number } {
  const file = readFileSync(new URL(name, PUBLIC))
  const kind = file.toString('latin1', 8, 16)
  // Browsers write a head of its own (`VP8X`) only where the picture has a color profile or transparent parts.
  if (kind === 'WEBPVP8X')
    return { width: file.readUIntLE(24, 3) + 1, height: file.readUIntLE(27, 3) + 1 }
  expect(kind, name).toBe('WEBPVP8 ')
  return { width: file.readUInt16LE(26) & 0x3fff, height: file.readUInt16LE(28) & 0x3fff }
}

describe('the overview of the layouts', () => {
  const overview = textOf('layouts/index.md')
  const entries = [
    ...overview.matchAll(
      /<h3 class="collection-title"><a href="(\/layouts\/[^"]*)">([^<]+)<\/a><\/h3>\n<p>(.*?)<\/p>/g,
    ),
  ].map(([, link, name, words]) => ({ link: link!, name: name!, words: words! }))

  it('shows every page of the chapter under the name and in the order of the navigation', () => {
    const [own, ...others] = NAVIGATION
    expect(own).toEqual({ name: 'Alle Layouts', link: '/layouts/' })
    expect(entries.map(({ name, link }) => ({ name, link }))).toEqual(others)
    expect(others.map(({ link }) => link.replace('/layouts/', '')).sort()).toEqual(
      CHAPTER.map((name) => name.replace('.md', ''))
        .filter((name) => name !== 'index')
        .sort(),
    )
  })

  it.each(entries)('says about „$name“ what that page begins with', ({ link, name, words }) => {
    const page = textOf(`${link.slice(1)}.md`)
    expect(page).toContain(`<p class="lead">${words}</p>`)
    expect(page).toMatch(new RegExp(`^# ${name}$`, 'm'))
  })
})

describe('the pictures of the layouts', () => {
  /** Every picture that a page shows, with what the page says about it. */
  const shown = MANUAL.flatMap((path) =>
    [
      ...textOf(path).matchAll(
        /(<source srcset="\/layouts\/([\w-]+)_dark\.webp" media="screen and \(prefers-color-scheme: dark\)">)?<img (?:class="[^"]*" )?src="\/layouts\/([\w-]+)_light\.webp" alt="([^"]*)" width="(\d+)" height="(\d+)"/g,
      ),
    ].map(([, source, dark, light, alt, width, height]) => ({
      path,
      source,
      dark,
      name: light!,
      alt: alt!,
      size: { width: Number(width), height: Number(height) },
    })),
  )

  it('exist in both modes, as large as the pages say', () => {
    expect(shown.length).toBeGreaterThan(PICTURES.length)
    for (const { path, dark, name, size } of shown) {
      expect(dark, `${path}: the picture of the dark mode of ${name}`).toBe(name)
      for (const mode of ['light', 'dark'])
        expect(sizeOf(`${name}_${mode}.webp`), `${path}: ${name}_${mode}.webp`).toEqual(size)
    }
    const addresses = MANUAL.flatMap(
      (path) => textOf(path).match(/<img [^>]*src="\/layouts\/[^"]+_light/g) ?? [],
    )
    expect(shown, 'pictures that this test has not understood').toHaveLength(addresses.length)
  })

  it('are all shown, and no file is left over', () => {
    const names = PICTURES.map(({ name }) => name)
    expect(new Set(names).size, 'names that differ').toBe(names.length)
    expect([...new Set(shown.map(({ name }) => name))].sort()).toEqual([...names].sort())
    expect(readdirSync(PUBLIC).sort()).toEqual(
      [...names.flatMap((name) => [`${name}_dark.webp`, `${name}_light.webp`]), ISSUE.file].sort(),
    )
    expect(readParts().get('newsletter')).toContain(`src="/layouts/${ISSUE.file}"`)
  })

  it('have as many numbers beside them as the list after them has entries', () => {
    let count = 0
    for (const name of CHAPTER) {
      const page = textOf(`layouts/${name}`)
      for (const { 1: picture, 2: list } of page.matchAll(
        /<div class="numbered-picture[^"]*">(.*?)<\/figure>\n\n((?:\d+\. .+\n)+)/g,
      )) {
        count++
        const numbers = [
          ...picture!.matchAll(
            /<span class="picture-number( picture-number-end)?" style="--at: ([\d.]+)%" aria-hidden="true">(\d+)<\/span>/g,
          ),
        ].map(([, end, at, number]) => ({ isAtEnd: Boolean(end), at: Number(at), number }))
        const listed = [...list!.matchAll(/^(\d+)\. /gm)].map(([, number]) => number)
        expect(
          numbers.map(({ number }) => number),
          name,
        ).toEqual(listed)
        for (const isAtEnd of [false, true]) {
          const places = numbers.filter((one) => one.isAtEnd === isAtEnd).map(({ at }) => at)
          expect(places, name).toEqual([...places].sort((a, b) => a - b))
        }
      }
      expect(page.split('class="numbered-picture').length - 1, name).toBe(
        page.match(/<div class="numbered-picture[^"]*">.*?<\/figure>\n\n1\. /g)?.length ?? 0,
      )
    }
    expect(count).toBe(PICTURES.filter(({ parts }) => parts).length)
  })
})

describe('the sample pages', () => {
  const parts = readParts()
  const own = readdirSync(SAMPLES).filter((name) => name.endsWith('.html'))

  it('use every sample', () => {
    const inPages = PAGES.flatMap((page) => [
      ...page.parts,
      ...[...(page.changes ?? []), ...(page.frameChanges ?? [])].flatMap(([, to]) =>
        [...to.matchAll(/<!-- picture: ([\w-]+)/g)].map(([, name]) => name!),
      ),
    ])
    const inFrames = FRAMES.flatMap(({ page, parts: frame, missing }) => [page, ...frame, missing])
    const inPictures = MANUAL.flatMap((path) =>
      [...textOf(path).matchAll(/<!-- picture: ([\w-]+)/g)].map(([, name]) => name!),
    )
    const used = new Set([...inPages, ...inFrames, ...inPictures])
    expect([...parts.keys()].filter((name) => !used.has(name))).toEqual([])
    expect(own.map((name) => name.replace('.html', '')).filter((name) => !used.has(name))).toEqual(
      [],
    )
  })

  it('have a link on the page that explains them, or on another one', () => {
    const samples = [
      ...parts.values(),
      ...own.map((name) => readFileSync(new URL(name, SAMPLES), 'utf8')),
    ]
    const missing = PAGES.filter(({ path, explainedBy }) => {
      const file = explainedBy.endsWith('/') ? `${explainedBy}index.md` : `${explainedBy}.md`
      expect(existsSync(new URL(file, DOCS)), file).toBe(true)
      return (
        !textOf(file).includes(`](/muster${path})`) &&
        !samples.some((html) => new RegExp(`(?:href|action)="${path}"`).test(html))
      )
    }).map(({ path }) => path)
    expect(missing).toEqual([])
  })

  it('hold what the pages of the components print of them', () => {
    const everything = inOneLine(
      [...parts.values(), ...own.map((name) => readFileSync(new URL(name, SAMPLES), 'utf8'))].join(
        '\n',
      ),
    )
    /** A list that begins with a heading of another level is the same list. */
    const withoutLevels = (html: string) => html.replace(/<(\/?)h[2-4]/g, '<$1h')
    let count = 0
    for (const name of ['collection', 'description-list']) {
      const page = textOf(`komponenten/${name}.md`)
      for (const [, sample] of page.matchAll(/```html\n([\s\S]*?)\n```/g))
        for (const [entry] of sample!.matchAll(
          /^( *)<(?:li class="collection-item[^>]*|div)>\n[\s\S]*?\n\1<\/(?:li|div)>/gm,
        )) {
          count++
          expect(withoutLevels(everything), `${name}.md prints`).toContain(
            withoutLevels(inOneLine(entry)),
          )
        }
    }
    expect(count).toBeGreaterThanOrEqual(9)
  })

  it('are all written, each with one title and one main heading', () => {
    const pages = samplePages('/')
    expect(pages.size).toBeGreaterThan(PAGES.length)
    for (const [path, html] of pages) {
      expect(html.match(/<title>[^<]+<\/title>/g), path).toHaveLength(1)
      expect(html.match(/<h1\b/g), path).toHaveLength(1)
      expect(html, `${path}: what no sample has filled in`).not.toMatch(
        /…\s*<\/(?:main|header|footer|nav)>|<!-- picture:|\{title\}/,
      )
    }
  })
})

describe('dates', () => {
  const MONTHS =
    'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember'

  it('keep day and month together', () => {
    const apart = [...MANUAL, ...globSync('.vitepress/samples/*.html', { cwd: DOCS })].flatMap(
      (path) => {
        const words = textOf(path)
          .replace(/^---\n[\s\S]*?\n---\n/, '')
          // What only screen readers get, attributes and comments of code have no lines.
          .replace(/<span class="visually-hidden">[^<]*<\/span>/g, '')
          .replace(/ [\w-]+="[^"]*"/g, '')
          .replace(/^\s*\/\/.*$/gm, '')
          // A date that is a whole fact of an entry begins a line of its own before it breaks.
          .replace(/<li><time>[^<]*<\/time><\/li>/g, '')
        return [
          ...words.matchAll(new RegExp(`.{0,20}\\b\\d{1,2}\\.\\s+(?:${MONTHS})\\b`, 'g')),
        ].map(([found]) => `${path}: ${found}`)
      },
    )
    expect(apart).toEqual([])
  })
})
