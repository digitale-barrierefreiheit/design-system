/**
 * Copies the brand assets that the manual shows (logos and motifs) from brand/ into
 * docs/public/brand/, and the ring of the logo into the CSS package, so that brand/ stays their only
 * source. An asset removed from brand/ disappears from the copies too. The copy in the package is
 * committed like the rest of the package, because others use it from a fresh checkout. Never copies
 * fonts: Facit must not be published (D-002).
 *
 * @module
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'

/** Folders of brand/ that the manual publishes. */
const PUBLISHED = ['logo', 'motifs']

/** The one motif that classes of the CSS package show. Others may pass on this one only (D-063). */
const IN_THE_PACKAGE = 'ring-outer.svg'

/**
 * Makes a generated folder a copy of a folder of brand/. Its files are never missing meanwhile, because
 * other projects read the CSS package from here while they run (D-083).
 *
 * @param {string} folder - Folder inside brand/.
 * @param {URL} target - Generated folder; what does not belong into it is deleted.
 * @param {(path: string) => boolean} [belongs] - Which files of the folder the copy holds; all by default.
 */
function replaceWithCopy(folder, target, belongs = () => true) {
  const source = new URL(`../brand/${folder}/`, import.meta.url)
  mkdirSync(target, { recursive: true })
  for (const path of readdirSync(source).filter(belongs)) {
    cpSync(new URL(path, source), new URL(path, target), { recursive: true })
  }
  for (const path of readdirSync(target, { recursive: true })) {
    if (!belongs(path) || !existsSync(new URL(path, source))) rmSync(new URL(path, target), { recursive: true, force: true })
  }
}

for (const folder of PUBLISHED) {
  replaceWithCopy(folder, new URL(`../docs/public/brand/${folder}/`, import.meta.url))
}
replaceWithCopy('motifs', new URL('../packages/css/motifs/', import.meta.url), (path) => path === IN_THE_PACKAGE)
console.log(`Copied brand/motifs/${IN_THE_PACKAGE} to packages/css/motifs/.`)
console.log(`Copied brand/${PUBLISHED.join(', brand/')} to docs/public/brand/.`)
