/**
 * The pictures of the design system for the page „Bilder“ (D-102): the entries of pictures/pictures.json with their
 * files, read when the manual is built. So the page always names the size that a file has.
 *
 * @module
 */
import { readFileSync, statSync } from 'node:fs'
import { defineLoader } from 'vitepress'

const FOLDER = new URL('../../pictures/', import.meta.url)

/** An entry of the list, as far as the page needs it. */
interface Entry {
  name: string
  group?: string
  title: string
  alt: string
  shows?: string
  for: string
  opening?: Opening
  compared?: string
  checkedBy?: string | null
}

/** How a drawing stands at the beginning of a landing page, where a part of it is cut off (D-114). */
export interface Opening {
  /** Its `object-position`, such as „23%“; without it the middle shows. */
  position?: string
  /** The color around a drawing in which nothing touches the upper or the lower edge, such as `blue-500`. */
  ground?: string
}

/** A picture as the page shows it. */
export interface Picture {
  /** The name of its files, which is its place on the page too. */
  name: string
  group?: string
  title: string
  alt: string
  /** What the alternative text leaves out. */
  shows?: string
  for: string
  /** Missing where a word, a face or an aid would be cut off at the beginning of a landing page. */
  opening?: Opening
  /** What of it was compared with real photos, where it shows how people with a disability do something. */
  compared?: string
  /** Whether somebody who lives with that disability has checked it. Their name stays in the list. */
  checked: boolean
  /** The file that the page shows. */
  image: string
  width: number
  height: number
  /** All its files, with their format and their size, such as „22 KB“. */
  files: { path: string; format: string; size: string }[]
}

declare const data: Picture[]
export { data }

/** The size of a file in KB with 1 KB = 1,024 bytes (D-053), and a narrow no-break space before the unit. */
const sizeOf = (path: string): string => `${Math.round(statSync(new URL(path, FOLDER)).size / 1024)}\u202fKB`

/** Adds its files to an entry. */
const withFiles = (entry: Entry, folder: string, formats: Record<string, string>, width: number, height: number): Picture => {
  const { name, group, title, alt, shows, for: use, opening, compared, checkedBy } = entry
  const files = Object.entries(formats).map(([ending, format]) => {
    const path = `${folder}/${name}.${ending}`
    return { path: `/pictures/${path}`, format, size: sizeOf(path) }
  })
  return { name, group, title, alt, shows, for: use, opening, compared, checked: Boolean(checkedBy), image: files.at(-1)!.path, width, height, files }
}

export default defineLoader({
  watch: ['../../pictures/pictures.json'],
  load(): Picture[] {
    const { drawings, photoLike } = JSON.parse(readFileSync(new URL('pictures.json', FOLDER), 'utf8')) as {
      drawings: Entry[]
      photoLike: Entry[]
    }
    return [
      ...drawings.map((entry) => withFiles(entry, 'drawings', { png: 'PNG', svg: 'SVG' }, 1600, 900)),
      ...photoLike.map((entry) => withFiles(entry, 'photo-like', { jpg: 'JPEG' }, 1536, 1024)),
    ]
  },
})
