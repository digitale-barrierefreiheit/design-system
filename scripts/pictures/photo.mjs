/**
 * Makes the file of a picture that looks like a photo and comes from an image generator: a JPEG that says in its own
 * data that a program has made it (D-102). The mark that some generators put into their files gets lost as soon as a
 * program converts them.
 *
 * The picture has its entry under `photoLike` in pictures/pictures.json before, with a name that begins with
 * `ki-bild-`, so that people know it also without its caption:
 *
 *   node scripts/pictures/photo.mjs <file of the generator> ki-bild-sound-check
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { REPOSITORY } from '../slides/kit.mjs'
import { CC_BY, writePhoto } from './files.mjs'

const [original, name] = process.argv.slice(2)
const { photoLike } = JSON.parse(readFileSync(REPOSITORY + 'pictures/pictures.json', 'utf8'))
const entry = photoLike.find((picture) => picture.name === name)
if (!entry) {
  console.error('Usage: node scripts/pictures/photo.mjs <file> <name in pictures/pictures.json>')
  process.exit(1)
}
const size = await writePhoto(entry, original, {
  folder: REPOSITORY + 'pictures/photo-like/',
  licence: CC_BY,
})
console.log(`pictures/photo-like/${name}.jpg, ${size} KB`)
