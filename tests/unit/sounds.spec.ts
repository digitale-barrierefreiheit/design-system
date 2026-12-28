/**
 * The sounds of the design system (D-119, D-120): the list sounds/sounds.json, their files and the pages
 * docs/marke/klang.md and docs/marke/gesprochene-texte.md agree.
 *
 * - Every entry has its files and every file its entry, and each lasts as long as the list says.
 * - What people hear stands beside a sound in few words. Each sound of an app has a rhythm of its own, because many
 *   people do not hear whether tones rise or fall, and its picture has the notes that its words describe.
 * - The files for telephone systems have the format that 3CX wants.
 * - Every file says in its own data that a program with artificial intelligence has composed it or speaks in it.
 * - Each page shows its groups once and every sound of them with one player; the pictures have the notes of our tune.
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/** An entry of the list. */
interface Entry {
  name: string
  group: string
  title: string
  heard: string
  for?: string
  seconds: number
  formats: ('mp3' | 'wav' | 'telephone')[]
  picture?: [height: number, from: number, long: number, home?: 'home'][]
}

const FOLDER = new URL('../../sounds/', import.meta.url)
const { sounds, made, spoken, checkedBy } = JSON.parse(
  readFileSync(new URL('sounds.json', FOLDER), 'utf8'),
) as { sounds: Entry[]; made: string; spoken: string; checkedBy: string | null }
const page = readFileSync(new URL('../docs/marke/klang.md', FOLDER), 'utf8')
const pageOfVoices = readFileSync(new URL('../docs/marke/gesprochene-texte.md', FOLDER), 'utf8')
/** The page about our computer voices shows the groups whose names begin so, the page „Klang“ all others. */
const isSpoken = ({ group }: Entry) => /^voice\b/.test(group)

/** The groups whose sounds lie in a folder of their own; everything else is music. */
const FOLDERS: Record<string, string> = {
  logo: 'logo',
  'logo-with-room': 'logo',
  jingle: 'logo',
  app: 'app',
}
const pathOf = (sound: Entry, format: string): string =>
  `${isSpoken(sound) ? 'voice' : (FOLDERS[sound.group] ?? 'music')}/${sound.name}.${format === 'mp3' ? 'mp3' : 'wav'}`
const files = sounds.flatMap((sound) =>
  sound.formats.map((format) => ({ path: pathOf(sound, format), format, sound })),
)

/** The notes of a sound of an app as its picture draws them, and its rhythm in words: a dot is short, a stripe long. */
const drawn = (name: string) => {
  const picture = sounds.find((sound) => sound.name === name)!.picture!
  // Notes that begin together are one beat.
  const beats = picture.filter(([, from], i) => i === 0 || from !== picture[i - 1][1])
  return {
    heights: picture.map(([height]) => height),
    lengths: beats.map(([, , long]) => long),
    rhythm: beats.map(([, , long]) => (long === 1 ? 'kurz' : 'lang')).join(', '),
  }
}

/** Our tune in half tones: F4, G4, D5, C5, D5. */
const TUNE = [65, 67, 74, 72, 74]

/** The mark of the IPTC for media that a model has made. */
const MADE_BY_A_MODEL = 'digitalsourcetype/trainedAlgorithmicMedia'

/** What the head of a WAV file says, and how long it lasts. */
function readWav(file: Buffer) {
  let at = 12
  let format = { channels: 0, rate: 0, bits: 0 }
  while (at < file.length) {
    const name = file.toString('latin1', at, at + 4)
    const size = file.readUInt32LE(at + 4)
    if (name === 'fmt ')
      format = {
        channels: file.readUInt16LE(at + 10),
        rate: file.readUInt32LE(at + 12),
        bits: file.readUInt16LE(at + 22),
      }
    if (name === 'data')
      return { ...format, seconds: size / ((format.channels * format.rate * format.bits) / 8) }
    at += 8 + size + (size % 2)
  }
  throw new Error('A WAV file without sound')
}

/** How long an MP3 file lasts: its first frame counts the others and says what is silence at both ends. */
function secondsOfMp3(file: Buffer): number {
  const head = Math.max(file.indexOf('Xing'), file.indexOf('Info'))
  const silence = file.readUIntBE(head + 141, 3)
  const samples = file.readUInt32BE(head + 8) * 1152
  return (samples - (silence >> 12) - (silence & 0xfff)) / 48_000
}

describe('list of sounds', () => {
  it('names every sound once, with words that fit', () => {
    expect(new Set(sounds.map(({ name }) => name)).size).toBe(sounds.length)
    for (const { name, title, heard, for: use, group } of sounds) {
      expect(title, name).toBeTruthy()
      expect(heard, name).toMatch(/\.$/)
      expect(heard.length, name).toBeLessThanOrEqual(150)
      expect(Boolean(use), `${name}: only the sounds of an app say when they are heard`).toBe(
        group === 'app',
      )
    }
  })

  it('has an entry for every file, and the other way round', () => {
    const found = ['logo', 'app', 'music', 'voice'].flatMap((folder) =>
      readdirSync(new URL(`${folder}/`, FOLDER)).map((file) => `${folder}/${file}`),
    )
    expect(found.sort()).toEqual(files.map(({ path }) => path).sort())
  })

  it('has every piece of music in the same six styles, in the same order', () => {
    const styles = ['Original', 'Klassik', 'Jazz', 'Pop', 'Techno', 'Dance']
    for (const group of ['telephone', 'video', 'event', 'countdown'])
      expect(
        sounds.filter((sound) => sound.group === group).map(({ title }) => title),
        group,
      ).toEqual(styles)
    for (const style of styles)
      expect(page, `row of ${style}`).toMatch(
        new RegExp(`^\\| (?:<span lang="en">)?${style}(?:</span>)? +\\|`, 'm'),
      )
  })

  it('gives every sound of an app a rhythm of its own, and draws what its words describe', () => {
    const signals = sounds.filter(({ group }) => group === 'app')
    for (const { name, heard } of signals) {
      const { heights, rhythm } = drawn(name)
      expect(heard.slice(0, heard.indexOf(':')).toLowerCase(), name).toBe(rhythm)
      const rises = heights.at(-1)! > heights[0]
      expect(/aufwärts|höhere/.test(heard), `${name} rises`).toBe(rises)
      expect(/abwärts/.test(heard), `${name} falls`).toBe(!rises)
    }
    expect(new Set(signals.map(({ name }) => drawn(name).rhythm)).size).toBe(signals.length)

    const [joins, leaves] = [drawn('app-somebody-joins'), drawn('app-somebody-leaves')]
    expect(joins.heights).toEqual(TUNE.slice(0, 3))
    expect(leaves.heights).toEqual(joins.heights.toReversed())
    expect(leaves.lengths).toEqual(joins.lengths.toReversed())
    expect(drawn('jingle').heights.slice(-5)).toEqual(TUNE)
  })

  it('says how the sounds were made, and the pages say as long as nobody has tried them', () => {
    expect(made).toMatch(/^\d{4}-\d{2}-\d{2}, composed by an AI agent/)
    expect(spoken).toMatch(/^\d{4}-\d{2}-\d{2}, by the computer voices/)
    for (const text of [page, pageOfVoices])
      expect(text.includes('haben sie noch nicht ausprobiert')).toBe(checkedBy === null)
  })
})

describe.each([
  { about: 'sound', text: page, shown: sounds.filter((sound) => !isSpoken(sound)) },
  { about: 'computer voices', text: pageOfVoices, shown: sounds.filter(isSpoken) },
])('page about $about', ({ text, shown }) => {
  it('shows each of its groups once, and one player for every sound', () => {
    const lists = [...text.matchAll(/<SoundList group="([a-z-]+)"([^>]*)>/g)]
    expect(lists.map(([, group]) => group).sort()).toEqual(
      [...new Set(shown.map(({ group }) => group))].sort(),
    )
    const players = [
      ...[...text.matchAll(/<SoundPlayer name="([a-z-]+)"/g)].map(([, name]) => name),
      ...lists
        .filter(([, , options]) => !options.includes(':player="false"'))
        .flatMap(([, group]) => shown.filter((sound) => sound.group === group))
        .map(({ name }) => name),
    ]
    expect(players.sort()).toEqual(shown.map(({ name }) => name).sort())
  })
})

describe('page about computer voices', () => {
  it('says how long a sample lasts that stands alone and has no title', () => {
    for (const group of ['voice-telephone', 'voice-event']) {
      const samples = sounds.filter((sound) => sound.group === group)
      expect(samples).toHaveLength(1)
      const [before] = pageOfVoices.split(`<SoundList group="${group}"`)
      const last = before.trim().split('\n').at(-1)
      expect(last).toContain(`(${Math.round(samples[0].seconds)}&nbsp;Sekunden):`)
    }
  })
})

describe('page about sound', () => {
  it('draws our tune with its notes and the nine syllables of our name', () => {
    const [figure] = page.split('<div class="melody"').slice(1)
    const picture = figure.slice(0, figure.indexOf('</figure>'))
    const notes = [
      ...picture.matchAll(
        /class="melody-note[^"]*" style="--at: (\d); [^"]*--step: (\d)">([A-Z])</g,
      ),
    ]
    expect(notes.map(([, , step]) => TUNE[0] + Number(step))).toEqual(TUNE)
    expect(notes.map(([, , , letter]) => letter).join('')).toBe('FGDCD')
    const syllables = [
      ...picture.matchAll(
        /class="melody-syllable( melody-syllable-open)?( melody-syllable-stressed)?" style="--at: (\d)">([A-Za-z]+)</g,
      ),
    ].map(([, isOpen, isStressed, at, letters]) => ({ isOpen, isStressed, at, letters }))
    expect(syllables.map(({ at }) => at).join('')).toBe('123456789')
    // An open syllable goes on in the next one, with a hyphen where there is room.
    const words = syllables.map(({ letters, isOpen }) => letters + (isOpen ? '' : ' ')).join('')
    expect(words).toBe('Digitale Barrierefreiheit ')
    // The three long notes begin with the three stressed syllables, and a line leads up to each of them.
    const stressed = syllables.flatMap(({ at, isStressed }) => (isStressed ? [at] : []))
    expect(notes.slice(2).map(([, at]) => at)).toEqual(stressed)
    const lines = [...picture.matchAll(/class="melody-beat" style="--at: (\d); --step: (\d)"/g)]
    expect(lines.map(([, at, step]) => [at, step])).toEqual(
      notes.slice(2).map(([, at, step]) => [at, step]),
    )
  })

  it('keeps each note and the syllables it lasts for in one part, and leaves out no column', () => {
    for (const figure of page.split('<div class="melody"').slice(1)) {
      const picture = figure.slice(0, figure.indexOf('</figure>'))
      let next = 1
      for (const part of picture.split('<span class="melody-part" style="').slice(1)) {
        const [from, columns] = part
          .match(/^--from: (\d+); --columns: (\d+)"/)!
          .slice(1)
          .map(Number)
        expect(from).toBe(next)
        next = from + columns
        const [at, long, room] = part
          .match(/class="melody-note[^"]*" style="--at: (\d+); --long: (\d)(?:; --room: (\d))?/)!
          .slice(1)
          .map((number) => Number(number ?? 0))
        expect([at, long + room]).toEqual([from, columns])
        for (const [, at] of part.matchAll(/class="melody-syllable[^"]*" style="--at: (\d)"/g)) {
          expect(Number(at)).toBeGreaterThanOrEqual(from)
          expect(Number(at)).toBeLessThan(next)
        }
      }
      expect(next).toBe(12)
    }
  })

  it('draws nine tones that rise to zero, one for each second before the start', () => {
    const picture = page.split('<div class="melody"')[2]
    const notes = [
      ...picture
        .slice(0, picture.indexOf('</figure>'))
        .matchAll(/class="melody-note[^"]*" style="--at: (\d+); [^"]*--step: (\d)">(\d)</g),
    ].map(([, at, step, second]) => [at, step, second].map(Number))
    expect(notes).toEqual(Array.from({ length: 10 }, (_, i) => [i + 1, i, 9 - i]))
  })

  it('says that a program has composed the sounds', () => {
    expect(page).toContain(
      'Die Klänge auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) komponiert.',
    )
  })
})

describe.each(files)('$path', ({ path, format, sound }) => {
  const file = readFileSync(new URL(path, FOLDER))

  it('lasts as long as the list says', () => {
    const seconds = format === 'mp3' ? secondsOfMp3(file) : readWav(file).seconds
    expect(Math.abs(seconds - sound.seconds)).toBeLessThanOrEqual(0.06)
  })

  it('says that a program has made it', () => {
    expect(file.includes(MADE_BY_A_MODEL)).toBe(true)
  })

  if (format !== 'mp3')
    it('has the format that its use wants', () => {
      const { channels, rate, bits } = readWav(file)
      expect({ channels, rate, bits }).toEqual(
        format === 'telephone'
          ? { channels: 1, rate: 8000, bits: 16 }
          : { channels: 2, rate: 48_000, bits: 16 },
      )
    })
})
