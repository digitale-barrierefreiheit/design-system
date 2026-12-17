/**
 * Copies the brand assets that the manual shows (logos and motifs) from brand/ into
 * docs/public/brand/, and the motifs into the CSS package, so that brand/ stays their only source. Never copies fonts: Facit must not
 * be published (D-002).
 *
 * @module
 */
import { cpSync, mkdirSync } from 'node:fs'

/** Folders of brand/ that the manual publishes. */
const PUBLISHED = ['logo', 'motifs']

/**
 * Motifs that stay unpublished until the association has decided on them: the three dots of the
 * armband wait for the consultation with blind members and the DBSV.
 */
const UNPUBLISHED = ['three-dots.svg']
const filter = (source) => !UNPUBLISHED.some((name) => source.endsWith(name))

for (const folder of PUBLISHED) {
  const target = new URL(`../docs/public/brand/${folder}/`, import.meta.url)
  mkdirSync(target, { recursive: true })
  cpSync(new URL(`../brand/${folder}/`, import.meta.url), target, { recursive: true, filter })
}
cpSync(new URL('../brand/motifs/', import.meta.url), new URL('../packages/css/motifs/', import.meta.url), {
  recursive: true,
  filter,
})
console.log(`Copied brand/motifs to packages/css/motifs/.`)
console.log(`Copied brand/${PUBLISHED.join(', brand/')} to docs/public/brand/.`)
