/**
 * Copies the brand assets that the manual shows (logos and motifs) from brand/ into
 * docs/public/brand/, and the motifs into the CSS package, so that brand/ stays their only
 * source. Each copy replaces the folder before, so an asset removed from brand/ disappears from
 * the manual too. Never copies fonts: Facit must not be published (D-002).
 *
 * @module
 */
import { cpSync, mkdirSync, rmSync } from 'node:fs'

/** Folders of brand/ that the manual publishes. */
const PUBLISHED = ['logo', 'motifs']

/**
 * Replaces a generated folder with a fresh copy of a folder of brand/.
 *
 * @param {string} folder - Folder inside brand/.
 * @param {URL} target - Generated folder; it is deleted first.
 */
function replaceWithCopy(folder, target) {
  rmSync(target, { recursive: true, force: true })
  mkdirSync(target, { recursive: true })
  cpSync(new URL(`../brand/${folder}/`, import.meta.url), target, { recursive: true })
}

for (const folder of PUBLISHED) {
  replaceWithCopy(folder, new URL(`../docs/public/brand/${folder}/`, import.meta.url))
}
replaceWithCopy('motifs', new URL('../packages/css/motifs/', import.meta.url))
console.log(`Copied brand/motifs to packages/css/motifs/.`)
console.log(`Copied brand/${PUBLISHED.join(', brand/')} to docs/public/brand/.`)
