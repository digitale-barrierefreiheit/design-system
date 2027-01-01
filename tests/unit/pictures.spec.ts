/**
 * The pictures of the design system (D-102): the list pictures/pictures.json, the scripts that draw them, their files
 * and the page docs/marke/bilder.md agree.
 *
 * - Every entry has its files and every file its entry. The drawings are those that the scripts draw now, and each PNG
 *   was made from the SVG beside it.
 * - Alternative texts fit on a line of a Braille display, as everywhere on our websites.
 * - Whoever adds a picture of people with a disability says what of it was compared with real photos, and whether
 *   somebody who lives with that disability has checked it (D-080).
 * - Drawings are flat and take the colors of the palette only, and their words are outlines, so that they look alike
 *   without the typeface.
 * - Every file says in its own data that a program with artificial intelligence has made it.
 * - The page shows every group, and all drawings at a glance.
 * - Where a drawing fits the beginning of a landing page, the list names the part that shows, or the color that goes on
 *   around it, and every sample has the same.
 *
 * @module
 */
import { globSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { drawings } from '../../scripts/pictures/drawings.mjs'
import { CC_BY, markOf, svgFile } from '../../scripts/pictures/files.mjs'
import { c } from '../../scripts/pictures/kit.mjs'

/** An entry of the list. */
interface Entry {
  name: string
  group?: string
  title: string
  alt: string
  shows?: string
  for: string
  made: string
  compared?: string
  with?: string
  checkedBy?: string | null
  /** For the beginning of a landing page: `object-position` along the width, and the token of what lies around. */
  opening?: { position?: string; ground?: string }
}

const FOLDER = new URL('../../pictures/', import.meta.url)
const list = JSON.parse(readFileSync(new URL('pictures.json', FOLDER), 'utf8')) as {
  drawings: Entry[]
  photoLike: Entry[]
}
const fileOf = (path: string): string => readFileSync(new URL(path, FOLDER), 'utf8')
const namesOf = (entries: Entry[]): string[] => entries.map(({ name }) => name)

/** Aids that people with a disability use, in the words of our texts. */
const AIDS = /Rollstuhl|Langstock|Hörgerät|Führhund|Braille|Prothese/

/** The mark of the IPTC for media that a model has made. */
const MADE_BY_A_MODEL = 'digitalsourcetype/trainedAlgorithmicMedia'

describe('list of pictures', () => {
  const entries = [...list.drawings, ...list.photoLike]

  it('names every picture once, with words that fit', () => {
    expect(new Set(namesOf(entries)).size).toBe(entries.length)
    expect(new Set(entries.map(({ title }) => title)).size).toBe(entries.length)
    for (const { name, title, alt, shows, for: use, made } of entries) {
      for (const words of [title, alt, use, made]) expect(words, name).toBeTruthy()
      expect(alt.length, `alternative text of ${name}`).toBeLessThanOrEqual(80)
      // The page writes „Passt zu Texten über … .“ around it.
      expect(use, name).not.toMatch(/^(für|über) |\.$/i)
      if (shows) expect(shows, name).toMatch(/\.$/)
    }
  })

  it('says what was compared with real photos and who has checked it, wherever a picture shows an aid', () => {
    for (const { name, alt, shows = '', compared, with: photos, checkedBy } of entries) {
      if (AIDS.test(alt + shows)) expect(compared, name).toBeTruthy()
      if (compared === undefined) continue
      // The page writes „Mit echten Fotos verglichen haben wir … .“ around it.
      expect(compared, name).not.toMatch(/\.$/)
      expect(photos, name).toBeTruthy()
      expect(checkedBy === null || Boolean(checkedBy), name).toBe(true)
    }
  })

  it('has an entry for every drawing and every file, and the other way round', () => {
    expect(namesOf(list.drawings).sort()).toEqual(Object.keys(drawings).sort())
    expect(readdirSync(new URL('drawings/', FOLDER)).sort()).toEqual(
      namesOf(list.drawings)
        .flatMap((name) => [`${name}.png`, `${name}.svg`])
        .sort(),
    )
    expect(readdirSync(new URL('photo-like/', FOLDER)).sort()).toEqual(
      namesOf(list.photoLike)
        .map((name) => `${name}.jpg`)
        .sort(),
    )
  })

  it('marks what looks like a photo in the name of its file too', () => {
    for (const name of namesOf(list.photoLike)) expect(name).toMatch(/^ki-bild-/)
  })

  it('has all its groups on the page', () => {
    const page = readFileSync(new URL('../docs/marke/bilder.md', FOLDER), 'utf8')
    const shown = [...page.matchAll(/<PictureList group="([a-z]+)" \/>/g)].map(([, group]) => group)
    expect(shown.sort()).toEqual([...new Set(list.drawings.map(({ group }) => group))].sort())
    expect(page).toContain('<PictureList />')
    expect(page).toContain('<PictureOverview />')
  })
})

describe('drawings at the beginning of a landing page', () => {
  const openings = new Map(
    list.drawings.flatMap(({ name, opening }) => (opening ? [[name, opening] as const] : [])),
  )

  it('name the part that shows, the color of their ground, or both', () => {
    expect(openings.size).toBeGreaterThan(10)
    for (const [name, { position, ground }] of openings) {
      expect(position ?? ground, name).toBeTruthy()
      if (position) expect(position, name).toMatch(/^\d{1,2}%$/)
      if (!ground) continue
      const drawn = /<rect x="-10" y="-10" width="1620" height="920" fill="([^"]+)"/.exec(
        fileOf(`drawings/${name}.svg`),
      )
      expect(c[ground.replace('-', '') as keyof typeof c], name).toBe(drawn![1])
    }
  })

  it('stand in every sample as the list says', () => {
    const docs = new URL('../docs/', FOLDER)
    const figures = globSync(['**/*.md', '.vitepress/samples/*.html'], {
      cwd: docs,
      exclude: ['node_modules'],
    }).flatMap((path) => [
      ...readFileSync(new URL(path, docs), 'utf8').matchAll(
        /<figure\s[^>]*opening-picture[^>]*>[\s\S]*?<\/figure>/g,
      ),
    ])
    expect(figures.length).toBeGreaterThan(1)
    for (const [html] of figures) {
      const name = /\/drawings\/([a-z-]+)\.svg/.exec(html)![1]!
      const ground = /--dbf-picture-ground: var\(--dbf-color-([a-z]+-\d+)\)/.exec(html)?.[1]
      const position = /object-position: (\d+%)/.exec(html)?.[1]
      expect({ position, ground }, name).toEqual({
        position: undefined,
        ground: undefined,
        ...openings.get(name),
      })
      expect(html.includes('opening-picture-on-ground'), name).toBe(Boolean(ground))
    }
  })
})

describe.each(list.drawings)('drawing $name', (entry) => {
  const svg = fileOf(`drawings/${entry.name}.svg`)

  it('is the one that the script draws', () => {
    expect(svgFile(entry, drawings[entry.name as keyof typeof drawings](), CC_BY)).toBe(svg)
    expect(fileOf(`drawings/${entry.name}.png`)).toContain(`${entry.name}.svg ${markOf(svg)}`)
  })

  it('is flat, in the colors of the palette, with something yellow', () => {
    expect(svg).not.toMatch(/<(?:text|image|filter|linearGradient|radialGradient)\b/)
    const colors = [...svg.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(([, color]) => color)
    const palette = Object.values(c) as string[]
    expect(colors.filter((color) => color !== 'none' && !palette.includes(color))).toEqual([])
    expect(colors).toContain(c.yellow)
  })
})

describe.each([
  ...namesOf(list.drawings).flatMap((name) => [`drawings/${name}.svg`, `drawings/${name}.png`]),
  ...namesOf(list.photoLike).map((name) => `photo-like/${name}.jpg`),
])('%s', (path) => {
  it('says that a program has made it', () => {
    expect(fileOf(path)).toContain(MADE_BY_A_MODEL)
  })
})
