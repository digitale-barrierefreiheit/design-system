/**
 * Copies the brand assets that the manual shows (logos and motifs) from brand/ into
 * docs/public/brand/, the pictures of the design system from pictures/ into docs/public/pictures/, its
 * sounds from sounds/ into docs/public/sounds/, and the ring of the logo into the CSS package, so that
 * brand/, pictures/ and sounds/ stay their only source. What is
 * removed there disappears from the copies too. The copy in the package is committed like the rest of
 * the package, because others use it from a fresh checkout. Never copies fonts: Facit must not be
 * published (D-002).
 *
 * @module
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'

/**
 * Folders that the manual publishes: pictures/ holds the pictures of the design system (D-102), sounds/ its
 * sounds (D-119) and what its computer voices say (D-120).
 */
const PUBLISHED = [
  'brand/logo',
  'brand/motifs',
  'pictures/drawings',
  'pictures/photo-like',
  'sounds/logo',
  'sounds/app',
  'sounds/music',
  'sounds/voice',
]

/** The one motif that classes of the CSS package show. Others may pass on this one only (D-063). */
const IN_THE_PACKAGE = 'ring-outer.svg'

/**
 * Makes a generated folder a copy of another folder. Its files are never missing meanwhile, because
 * other projects read the CSS package from here while they run (D-083).
 *
 * @param {string} folder - Folder to copy, from the root of the repository, such as `brand/logo`.
 * @param {URL} target - Generated folder; what does not belong into it is deleted.
 * @param {(path: string) => boolean} [belongs] - Which files of the folder the copy holds; all by default.
 */
function replaceWithCopy(folder, target, belongs = () => true) {
  const source = new URL(`../${folder}/`, import.meta.url)
  mkdirSync(target, { recursive: true })
  for (const path of readdirSync(source).filter(belongs)) {
    cpSync(new URL(path, source), new URL(path, target), { recursive: true })
  }
  for (const path of readdirSync(target, { recursive: true })) {
    if (!belongs(path) || !existsSync(new URL(path, source))) rmSync(new URL(path, target), { recursive: true, force: true })
  }
}

for (const folder of PUBLISHED) {
  replaceWithCopy(folder, new URL(`../docs/public/${folder}/`, import.meta.url))
}
replaceWithCopy('brand/motifs', new URL('../packages/css/motifs/', import.meta.url), (path) => path === IN_THE_PACKAGE)
console.log(`Copied brand/motifs/${IN_THE_PACKAGE} to packages/css/motifs/.`)
console.log(`Copied ${PUBLISHED.join(', ')} to docs/public/.`)
