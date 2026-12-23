/**
 * Tests the script that lists the pages of the manual in the sitemap of the association's website,
 * and the file with which the manual allows it (D-039).
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { addressOf, listInSitemap, MANUAL, SITEMAP } from '../../scripts/website-sitemap.mjs'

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
})
