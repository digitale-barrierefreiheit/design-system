/**
 * The sounds of the design system for the pages „Klang“ (D-119) and „Gesprochene Texte“ (D-120): the entries of
 * sounds/sounds.json with their files, read when the manual is built. So the pages always name the size that a file has.
 *
 * @module
 */
import { statSync, readFileSync } from 'node:fs'
import { defineLoader } from 'vitepress'

const FOLDER = new URL('../../sounds/', import.meta.url)

/**
 * A note as the picture of a sound draws it: its height in half tones, when it begins and how long it lasts, both in the
 * same unit. `home` marks the note on „frei“, the goal of our tune.
 */
export type Note = [height: number, from: number, long: number, home?: 'home']

/** An entry of the list. */
interface Entry {
  name: string
  group: string
  title: string
  heard: string
  for?: string
  seconds: number
  formats: string[]
  picture?: Note[]
}

/** A sound as the page shows it. */
export interface Sound extends Omit<Entry, 'formats'> {
  /** The file that the page plays. */
  audio: string
  /** All its files, with their format, their size, such as „22 KB“, and what a file is for that is not for everything. */
  files: { path: string; format: string; size: string; purpose?: string }[]
}

declare const data: Sound[]
export { data }

/** The folder of each group; everything else is music. */
const FOLDERS: Record<string, string> = {
  logo: 'logo',
  'logo-with-room': 'logo',
  jingle: 'logo',
  app: 'app',
  voice: 'voice',
  'voice-name': 'voice',
  'voice-telephone': 'voice',
  'voice-event': 'voice',
  'voice-video': 'voice',
  'voice-reading': 'voice',
}

/** What the page calls each format, and how its files end. The files for telephone systems have the format of 3CX. */
const FORMATS: Record<string, { ending: string; format: string; purpose?: string }> = {
  mp3: { ending: 'mp3', format: 'MP3' },
  wav: { ending: 'wav', format: 'WAV' },
  telephone: { ending: 'wav', format: 'WAV', purpose: 'für Telefonanlagen' },
}

/** The size of a file in KB or MB with 1 KB = 1,024 bytes (D-053), and a narrow no-break space before the unit. */
function sizeOf(path: string): string {
  const size = statSync(new URL(path, FOLDER)).size / 1024
  if (size < 1000) return `${Math.round(size)}\u202fKB`
  return `${(size / 1024).toLocaleString('de-DE', { maximumFractionDigits: 1 })}\u202fMB`
}

export default defineLoader({
  watch: ['../../sounds/sounds.json'],
  load(): Sound[] {
    const { sounds } = JSON.parse(readFileSync(new URL('sounds.json', FOLDER), 'utf8')) as {
      sounds: Entry[]
    }
    return sounds.map(({ formats, ...entry }) => {
      const files = formats.map((name) => {
        const { ending, ...words } = FORMATS[name]
        const path = `${FOLDERS[entry.group] ?? 'music'}/${entry.name}.${ending}`
        return { path: `/sounds/${path}`, size: sizeOf(path), ...words }
      })
      return { ...entry, audio: files[0].path, files }
    })
  },
})
