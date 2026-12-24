/**
 * Tests the script that lists the pages of the manual in the sitemap of the association's website
 * and compares them with its sitemap for visitors, and the file with which the manual allows it
 * (D-039).
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  addressOf,
  differencesForVisitors,
  listInSitemap,
  MANUAL,
  navigationOf,
  SITEMAP,
} from '../../scripts/website-sitemap.mjs'

/** Start of a sitemap with two pages of the website, as the website writes it. */
const WEBSITE = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://digitale-barrierefreiheit.org/</loc>
  </url>
  <url>
    <loc>https://digitale-barrierefreiheit.org/sitemap</loc>
    <lastmod>2026-12-16</lastmod>
  </url>
`

/**
 * Writes the entry of a page.
 *
 * @param address - Address of the page.
 * @returns The entry as the sitemap of the website writes it.
 */
const entry = (address: string) => `  <url>\n    <loc>${address}</loc>\n  </url>\n`

describe('the sitemap of the website', () => {
  it('is named in robots.txt, without which search engines ignore the pages of the manual', () => {
    const robots = readFileSync(new URL('../../docs/public/robots.txt', import.meta.url), 'utf8')
    expect(robots.split('\n')).toContain(`Sitemap: ${SITEMAP}`)
  })

  it('gets every page under the address at which it is published', () => {
    expect(addressOf('docs/index.md')).toBe(`${MANUAL}/`)
    expect(addressOf('docs/komponenten/index.md')).toBe(`${MANUAL}/komponenten/`)
    expect(addressOf('docs/komponenten/card.md')).toBe(`${MANUAL}/komponenten/card`)
    expect(addressOf('docs/lizenzen.md')).toBe(`${MANUAL}/lizenzen`)
  })

  it('lists the pages of the manual in alphabetical order after those of the website', () => {
    const pages = [`${MANUAL}/marke/farben`, `${MANUAL}/`, `${MANUAL}/komponenten/card`]
    expect(listInSitemap(`${WEBSITE}</urlset>\n`, pages)).toBe(
      `${WEBSITE}${entry(`${MANUAL}/`)}${entry(`${MANUAL}/komponenten/card`)}${entry(`${MANUAL}/marke/farben`)}</urlset>\n`,
    )
  })

  it('loses the pages that are gone and keeps those of the website as they are', () => {
    const before = `${WEBSITE}${entry(`${MANUAL}/`)}${entry(`${MANUAL}/komponenten/karte`)}</urlset>\n`
    const after = `${WEBSITE}${entry(`${MANUAL}/`)}${entry(`${MANUAL}/komponenten/card`)}</urlset>\n`
    const pages = [`${MANUAL}/`, `${MANUAL}/komponenten/card`]
    expect(listInSitemap(before, pages)).toBe(after)
    expect(listInSitemap(after, pages)).toBe(after)
  })

  /** A list for visitors as the website writes it, with one entry over several lines. */
  const portals = [
    "  name: 'Design-System',\n  path: `${MANUAL_ORIGIN}/`,\n  description: 'So gestalten wir.',",
    "{ name: 'Card', path: `${MANUAL_ORIGIN}/komponenten/card`, lang: 'en' },",
    "{\n  name: 'Segmented Button',\n  path: `${MANUAL_ORIGIN}/komponenten/segmented-button`,\n  lang: 'en',\n},",
    "{ name: 'Lizenzen', path: `${MANUAL_ORIGIN}/lizenzen` },",
    "name: 'Anmeldung', path: `${ISMS_ORIGIN}/anmeldung`,",
  ].join('\n')
  const navigation = [
    { name: 'Über dieses Design-System', path: '/' },
    { name: 'Card', path: '/komponenten/card', lang: 'en' },
    { name: 'Segmented Button', path: '/komponenten/segmented-button', lang: 'en' },
  ]
  const pages = [...navigation.map(({ path }) => MANUAL + path), `${MANUAL}/lizenzen`]

  it('agrees with its list for visitors, where a page may have a name of its own', () => {
    expect(differencesForVisitors(portals, pages, navigation)).toEqual([])
  })

  it('names the pages that its list for visitors lacks, and those that are gone', () => {
    const [start, , ...others] = pages
    const now = [start, `${MANUAL}/komponenten/tabs`, ...others]
    expect(differencesForVisitors(portals, now, navigation.toSpliced(1, 1))).toEqual([
      `+ ${MANUAL}/komponenten/tabs`,
      `- ${MANUAL}/komponenten/card`,
    ])
  })

  it('names what stands under another name, in another language or at another place there', () => {
    const [start, , button] = navigation
    expect(
      differencesForVisitors(portals, pages, [
        start,
        { ...button, name: 'Segmente' },
        { name: 'Card', path: '/komponenten/card' },
      ]),
    ).toEqual([
      `~ ${MANUAL}/komponenten/segmented-button is called 'Segmente', lang: 'en'`,
      `~ ${MANUAL}/komponenten/card is called 'Card'`,
      `~ ${MANUAL}/komponenten/segmented-button stands at another place`,
    ])
  })

  it('reads the whole navigation of the manual, which leaves out the licences alone', () => {
    const docs = new URL('../../docs/', import.meta.url)
    const files = readdirSync(docs, { recursive: true, encoding: 'utf8' }).filter(
      (file) => file.endsWith('.md') && !file.startsWith('.'),
    )
    const entries = navigationOf(readFileSync(new URL('.vitepress/config.ts', docs), 'utf8'))
    expect(entries.map(({ path }) => MANUAL + path).sort()).toEqual(
      files
        .map((file) => addressOf(`docs/${file}`))
        .filter((address) => address !== `${MANUAL}/lizenzen`)
        .sort(),
    )
    expect(entries).toContainEqual({ name: 'Card', path: '/komponenten/card', lang: 'en' })
  })
})
