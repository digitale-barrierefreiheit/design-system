/**
 * How our computer voices speak (D-120): the page docs/marke/gesprochene-texte.md says what packages/voice/ does.
 *
 * - Every text that the voices read wrongly becomes what the page tells people to write in its place.
 * - Speed and pauses on the page are those of voice.json, also in its drawing, and a pause has the length that people
 *   hear, whichever voice speaks.
 * - The code samples of the page and of the package work, and what they make is sound SSML.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { pauses, say, slower, spoken, voices } from '../../packages/voice/spoken.mjs'

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
/** The page as people read it: special spaces and escaped signs as ordinary ones, no soft hyphens. */
const page = read('docs/marke/gesprochene-texte.md')
  .replaceAll('&shy;', '')
  .replaceAll('&nbsp;', ' ')
  .replaceAll('&#8239;', ' ')
  .replaceAll('\\:', ':')

/** The rows of the table whose head begins with these words, each with its cells. */
function rowsBelow(head: string): string[][] {
  const lines = page.split('\n')
  const start = lines.findIndex((line) => line.startsWith(`| ${head}`))
  const rows = lines.slice(start + 2)
  return rows
    .slice(
      0,
      rows.findIndex((line) => !line.startsWith('|')),
    )
    .map((line) =>
      line
        .slice(1, -1)
        .split('|')
        .map((cell) => cell.trim()),
    )
}

/** The words of an SSML text, without its markup. */
const wordsOf = (ssml: string) =>
  ssml
    .replace(/<[^>]*>/g, '')
    // The marks around what is spoken more slowly.
    .replace(/[\u0001\u0002]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/** The pauses that a voice is told to make, in milliseconds. */
const breaksIn = (ssml: string) =>
  [...ssml.matchAll(/<break time="(\d+)ms"\/>/g)].map(([, ms]) => Number(ms))

/** The elements that open and close in an order that does not fit, and those that stay open. */
function mistakesOf(ssml: string): string[] {
  const open: string[] = []
  const mistakes: string[] = []
  for (const [tag, closes, name, , empty] of ssml.matchAll(
    /<(\/?)([\w:]+)((?:\s[\w:]+="[^"<]*")*)(\/?)>/g,
  ))
    if (empty) continue
    else if (!closes) open.push(name)
    else if (open.pop() !== name) mistakes.push(tag)
  return [...mistakes, ...open]
}

describe('what the voices read wrongly', () => {
  const rows = rowsBelow('Im Text')

  it('stands on the page', () => {
    expect(rows.length).toBeGreaterThan(8)
  })

  it.each(rows)('%s becomes %s', (written, said) => {
    for (const one of written.split(', ')) expect(wordsOf(spoken(one))).toBe(said)
  })

  it('is read as the page says it for addresses', () => {
    expect(page).toContain('„ät“, „Punkt“, „Bindestrich“ und „Schrägstrich“')
    expect(wordsOf(spoken('verein@digitale-barrierefreiheit.org'))).toBe(
      'verein ät digitale Bindestrich barrierefreiheit Punkt org',
    )
    expect(wordsOf(spoken('digitale-barrierefreiheit.org/klang'))).toBe(
      'digitale Bindestrich barrierefreiheit Punkt org Schrägstrich klang',
    )
  })

  it('leaves our colon and what the voices read well as it is', () => {
    for (const text of ['Leser:innen', 'WCAG 2.2', '18:30 Uhr', 'z. B.'])
      expect(spoken(text)).toBe(text)
  })
})

describe('speed and pauses', () => {
  /** A pause as the page writes it: „0,55 Sekunden“. */
  const inWords = (ms: number) => `${(ms / 1000).toLocaleString('de-DE')} Sekunden`

  it('in the drawing are those of voice.json, and each room is as high as its number says', () => {
    const drawing = page.slice(page.indexOf('<ol class="spoken-text"'), page.indexOf('</ol>'))
    const parts = drawing
      .split('<li>')
      .slice(1)
      .map((part) => ({
        said: part.match(/class="spoken-stripe[^>]*>([^<]+)</)![1],
        high: Number(part.match(/--seconds: ([\d.]+)/)?.[1] ?? 0) * 1000,
        pause: part.match(/<strong[^>]*>[\d,]+<\/strong> Sekunden/)?.[0].replace(/<[^>]*>/g, ''),
      }))
    const { afterHeading, sentence, paragraph, item, beforeHeading } = pauses
    const drawn = [
      ['Überschrift', afterHeading],
      ['Satz', sentence],
      ['Letzter Satz', paragraph],
      ['Listenpunkt', item],
      ['Listenpunkt', beforeHeading],
    ] as const
    expect(parts).toEqual([
      ...drawn.map(([said, ms]) => ({ said, high: ms, pause: inWords(ms) })),
      { said: 'Überschrift', high: 0, pause: undefined },
    ])
    expect(Math.max(...Object.values({ ...pauses, beforeDictation: 0 }))).toBe(beforeHeading)
    expect(drawing).toContain(
      `<strong class="key-phrase">${beforeHeading / 1000}`.replace('.', ','),
    )
  })

  it('in the text are those of voice.json', () => {
    const { inAddress, beforeAction, beforeDictation } = pauses
    expect(page).toContain(`${inWords(inAddress)} in einer Adresse oder Telefonnummer`)
    expect(page).toContain(`${inWords(beforeAction)} vor dem, was jemand tun soll`)
    expect(page).toContain(`etwas aufschreibt, sind es ${inWords(beforeDictation)}.`)
    expect(beforeDictation).toBe(3000)
    expect(page).toContain('Lass dann drei Sekunden Zeit')

    const { syllablesPerSecond } = JSON.parse(read('packages/voice/voice.json'))
    expect(page).toContain(`${syllablesPerSecond.toLocaleString('de-DE')} Silben pro Sekunde`)
    const [faster, slowed] = [parseFloat(voices.woman.rate), -parseFloat(voices.man.rate)]
    expect(page).toContain(
      `Seraphina um ${faster} % schneller und Florian um ${slowed} % langsamer`,
    )
    expect(page).toContain(`noch einmal ${Math.round((1 - slower) * 100)} % langsamer`)
  })

  it.each(['woman', 'man'] as const)('are what people hear from the voice of the %s', (who) => {
    const ssml = say(
      [
        { kind: 'heading', text: 'Termine' },
        { kind: 'paragraph', text: 'Wir treffen uns oft. ‖‖ Schreib mit.' },
        { kind: 'item', text: 'Montag' },
        { kind: 'item', text: 'Freitag' },
        { kind: 'heading', text: 'Kontakt' },
      ],
      who,
    )
    // After each block the voice makes the pause of a sentence, and a break makes it longer.
    const { afterHeading, beforeDictation, paragraph, item, beforeHeading, sentence } = pauses
    expect(breaksIn(ssml).map((ms) => ms + sentence)).toEqual([
      afterHeading,
      beforeDictation,
      paragraph,
      item,
      beforeHeading,
    ])
    // Each voice adds something by itself, so it is asked for that much less.
    const { adds } = voices[who]
    expect(ssml).toContain(`type="Sentenceboundary-exact" value="${sentence - adds}ms"`)
    expect(breaksIn(say('Zuerst, ‖ dann.', who))).toEqual([pauses.beforeAction - adds])
    // A colon ends no sentence, so the voice makes no pause of its own there.
    const list = [
      { kind: 'paragraph', text: 'Ruf uns an:' },
      { kind: 'item', text: 'freitags' },
    ] as const
    expect(breaksIn(say([...list], who))).toEqual([paragraph - adds])
  })
})

describe('the code samples', () => {
  const samples = ['docs/marke/gesprochene-texte.md', 'packages/voice/README.md'].map(
    (path) => [path, read(path).match(/```js\n([\s\S]*?)```/)![1]] as const,
  )

  it.each(samples)('of %s works', (_, code) => {
    expect(code).toContain("import { say } from './spoken.mjs'")
    const ssml: string = new Function('say', `${code.replace(/^import .*$/m, '')}\nreturn ssml`)(
      say,
    )
    expect(mistakesOf(ssml)).toEqual([])
    expect(ssml).toContain(`<voice name="${voices.woman.azure}">`)
    expect(wordsOf(ssml)).toContain('freitags von 12 bis 16 Uhr.')
  })

  it('stay sound SSML with signs that are markup there', () => {
    const ssml = say('Barrieren < 3 & „Mut“ > Angst: 0911 4779424-0.', 'man')
    expect(mistakesOf(ssml)).toEqual([])
    expect(ssml).toContain('Barrieren &lt; 3 &amp; „Mut“ &gt; Angst')
  })
})
