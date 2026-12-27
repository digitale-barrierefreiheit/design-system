/**
 * What the page about slides (docs/digital/praesentationen.md) prints is what the tokens, the arithmetic behind it and
 * the script of its pictures give. PowerPoint knows no color roles, so people type these values by hand.
 *
 * - Colors: every name stands with the value of its token, and the square before it shows that token.
 * - Contrast: every word reaches 7 : 1 on a screen and keeps 4.5 : 1 in a very bright room, in both sets, and
 *   whatever else says something has 3 : 1. The contrasts that the page names are the measured ones.
 * - The short table for the time until there is a template says the same as the long ones.
 * - Distance: how far away a size can be read, after the calculator of leserlich.info for DIN 1450.
 * - The layouts are the same ten in the overview, in their descriptions and in the order for screen readers.
 * - Measures: sizes, places and rings are those with which scripts/slides/layouts.mjs draws the pictures. The plan of
 *   the room on the page about talks is the one that scripts/slides/room-plan.mjs draws.
 * - The variant „Zeile für Zeile“: its measures are those of scripts/slides/lines.mjs, and with two to six parts every
 *   stripe and every name has its room, whichever part begins.
 * - The talk that people can go through on the page of the Carousel has all 13 slides in their order, and all their words
 *   as text.
 *
 * The sources of both calculations are in research/presentations.md, sections 3 and 4.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { wcagContrast, wcagLuminance } from 'culori'
import { TALK } from '../../docs/.vitepress/theme/talk'
import { finishedTalk, layouts, MEASURES } from '../../scripts/slides/layouts.mjs'
import { lineLayouts, LINES, stripesOf } from '../../scripts/slides/lines.mjs'
import { KEY, roomPlan } from '../../scripts/slides/room-plan.mjs'

/** Resolved tokens as written by scripts/build-tokens.mjs. */
const tokens = JSON.parse(
  readFileSync(new URL('../../packages/tokens/json/tokens.json', import.meta.url), 'utf8'),
) as { primitive: Record<string, string> }

const PAGE = readFileSync(new URL('../../docs/digital/praesentationen.md', import.meta.url), 'utf8')

/** The colors that have a name of their own. */
const NAMES: Record<string, string> = {
  Weiß: 'neutral.0',
  Marineblau: 'blue.800',
  Anthrazit: 'brand.anthracite',
  Hellgrau: 'brand.gray-light',
  Blau: 'brand.blue',
  Gelb: 'brand.yellow',
}

/** The scales by their German names. */
const SCALES: Record<string, string> = { Blau: 'blue', Neutral: 'neutral' }

/**
 * Finds the token of a color by its German name.
 *
 * @param name - Name as the page writes it, such as „Blau 300“ or „Marineblau“.
 * @returns Its name without „color.“, such as „blue.300“.
 */
function tokenOf(name: string): string {
  const [, scale, step] = /^(\p{L}+) (\d+)$/u.exec(name) ?? []
  const token = scale ? `${SCALES[scale]}.${step}` : NAMES[name]
  if (!tokens.primitive[`color.${token}`]) throw new Error(`Unknown color ${name}`)
  return token
}

/** The value of a color by its German name. */
const colorOf = (name: string): string => tokens.primitive[`color.${tokenOf(name)}`]

/** A color as a table shows it: a square in its token, its name and its value. */
const SAMPLE =
  /<span class="color-sample" style="--sample: var\(--dbf-color-([a-z\d-]+)\)">([^<]+)<\/span> `(#[\da-f]{6})`/g

/**
 * Reads a table below a heading.
 *
 * @param heading - The heading, as the Markdown writes it.
 * @param position - Which one of the tables below it, counted from 0.
 * @returns The cells of its rows, without its head.
 */
function tableBelow(heading: string, position = 0): string[][] {
  const start = PAGE.indexOf(`\n${heading}\n`)
  expect(start, heading).toBeGreaterThan(-1)
  const tables = PAGE.slice(start).matchAll(/\n\| -{3}:? \|[^\n]*\n((?:\|[^\n]*\n)+)/g)
  return [...tables][position][1]
    .trim()
    .split('\n')
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim()),
    )
}

/** A row of a table of colors: what it colors, and the two colors for the light and the dark set. */
interface Row {
  what: string
  colors: { name: string; hex: string }[]
}

/** Reads the table of colors below a heading; its first row names the ground. */
const colorsBelow = (heading: string): Row[] =>
  tableBelow(heading).map(([what, ...cells]) => ({
    what,
    colors: cells.map((cell) => {
      const [[sample, , name, hex] = []] = [...cell.matchAll(SAMPLE)]
      expect(cell.replace(sample ?? '', '').trim(), `${what}: ${cell}`).toBe('')
      return { name, hex }
    }),
  }))

/** Shows a number as the manual writes it: one decimal, with a comma. */
const written = (value: number): string =>
  (Math.round(value * 10) / 10).toFixed(1).replace('.', ',')

/**
 * What stray light in a room leaves of a contrast: it brightens both colors alike.
 *
 * @param room - How far white and black are apart on the wall: 7 in a very bright room, 15 in a classroom.
 */
function contrastInRoom(first: string, second: string, room: number): number {
  const stray = 1 / (room - 1)
  const [dark, light] = [wcagLuminance(first), wcagLuminance(second)].sort((a, b) => a - b)
  return (light + stray) / (dark + stray)
}

const TABLES = {
  '### Folien auf Weiß': colorsBelow('### Folien auf Weiß'),
  '### Folien auf Marineblau': colorsBelow('### Folien auf Marineblau'),
}
const SETS = ['Helle Fassung', 'Dunkle Fassung']

/** Rows that color words. The others color areas, bars, lines and segments of the ring, which carry no words. */
const WORDS = /Titel|Text|Quelle|Unterzeile|Links/

/** Rows that color parts of a picture that say something. The quiet segments of the ring and the areas behind a
    picture say nothing that the words beside them do not say. */
const SIGNS = /Balken|Streifen|Linien|Gelbe|vergangener|Fuß/

describe('the colors of slides', () => {
  const samples = [...PAGE.matchAll(SAMPLE)].map(([, token, name, hex]) => [name, token, hex])

  it('stand in four tables, each with its square, its name and its value', () => {
    expect(samples.length).toBe(PAGE.split('color-sample').length - 1)
    expect(Object.values(TABLES).map((rows) => rows.length)).toEqual([10, 7])
    expect(samples.length).toBeGreaterThanOrEqual(45)
  })

  it.each(samples)('%s is the token %s with the value %s', (name, token, hex) => {
    expect(token).toBe(tokenOf(name).replace('.', '-'))
    expect(hex).toBe(colorOf(name))
  })

  /** Every row that the pattern names, once for each set, with its color and that of the ground. */
  const pairs = (kind: RegExp) =>
    Object.values(TABLES).flatMap(([ground, ...rows]) =>
      rows
        .filter(({ what }) => kind.test(what))
        .flatMap(({ what, colors }) =>
          colors.map(({ hex }, i) => [what, SETS[i], hex, ground.colors[i].hex] as const),
        ),
    )

  it.each(pairs(WORDS))(
    '%s, %s, can be read on a screen and in a very bright room',
    (_, __, word, ground) => {
      expect(wcagContrast(word, ground)).toBeGreaterThanOrEqual(7)
      expect(contrastInRoom(word, ground, 7)).toBeGreaterThanOrEqual(4.5)
    },
  )

  it.each(pairs(SIGNS))('%s, %s, stands out from its ground', (_, __, sign, ground) => {
    expect(wcagContrast(sign, ground)).toBeGreaterThanOrEqual(3)
  })

  it('has the contrasts that the page names', () => {
    const [blue, white] = [colorOf('Blau'), colorOf('Weiß')]
    const shown = [...PAGE.matchAll(/(\d+(?:,\d)?)&#8239;:&#8239;1\b/g)].map(([, value]) => value)
    const expected = [
      written(wcagContrast(blue, white)),
      written(contrastInRoom(blue, white, 7)),
      written(wcagContrast(colorOf('Neutral 300'), white)),
      written(wcagContrast(colorOf('Anthrazit'), white)),
      '7',
      '4,5',
    ]
    expect([...new Set(shown)].sort()).toEqual([...new Set(expected)].sort())
  })
})

describe('the values for the time until there is a template', () => {
  /** Each row of the short table, with the rows of the long tables that say the same. */
  const SAME: Record<string, { size: string; color: string; ground: string }> = {
    'Titel des Vortrags': {
      size: 'Titel des Vortrags',
      color: 'Titel, Namen, Text und Links',
      ground: '### Folien auf Marineblau',
    },
    'Titel einer Folie': {
      size: 'Titel einer Folie, Satz zu einer Kennzahl',
      color: 'Titel, Begriffe, Überschriften, hervorgehobener Balken und sein Wert',
      ground: '### Folien auf Weiß',
    },
    'Text und Stichwörter': {
      size: 'Text, Stichwörter, Unterzeile der Titelfolie, andere Teile in der Variante',
      color: 'Text, Namen und Werte in Diagrammen',
      ground: '### Folien auf Weiß',
    },
    Diagramme: {
      size: 'Diagramme, Tabellen, Angaben auf der Titelfolie, Adresse der Folien',
      color: 'Balken',
      ground: '### Folien auf Weiß',
    },
    'Quelle und Foliennummer': {
      size: 'Quelle, Bildunterschrift, Foliennummer, Teil des Vortrags',
      color: 'Quelle, Bildunterschrift, Foliennummer, Teil des Vortrags',
      ground: '### Folien auf Weiß',
    },
  }
  const sizes = Object.fromEntries(tableBelow('## Schriftgrößen'))
  const rows = tableBelow(
    '## Bis es eine Vorlage für PowerPoint gibt {#bis-es-eine-vorlage-gibt}',
    1,
  )

  /** The fields in which PowerPoint takes the colors of a file, and what each colors on a light slide. */
  const FIELDS: Record<string, string> = {
    'Text/Hintergrund – dunkel 1': 'Text, Namen und Werte in Diagrammen',
    'Text/Hintergrund – hell 1': 'Hintergrund',
    'Text/Hintergrund – dunkel 2':
      'Titel, Begriffe, Überschriften, hervorgehobener Balken und sein Wert',
    'Akzent 1': 'Balken',
    Link: 'Text von Links',
  }

  it('give each field of PowerPoint the color of the long table', () => {
    const fields = tableBelow(
      '## Bis es eine Vorlage für PowerPoint gibt {#bis-es-eine-vorlage-gibt}',
    )
    expect(fields.map(([field]) => field)).toEqual(Object.keys(FIELDS))
    for (const [field, cell] of fields) {
      const [[, , name] = []] = [...cell.matchAll(SAMPLE)]
      const row = TABLES['### Folien auf Weiß'].find(({ what }) => what === FIELDS[field])
      expect(name, field).toBe(row!.colors[0].name)
    }
  })

  it('stand in a table of five rows', () => {
    expect(rows.map(([what]) => what)).toEqual(Object.keys(SAME))
  })

  it.each(rows)('%s: %s is a size of the long table, and so is the color', (what, size, color) => {
    const same = SAME[what]
    const [, points, weight] = /^(\d+), (fett|normal)$/.exec(size)!
    expect(sizes[same.size]).toMatch(new RegExp(`\\b${points}\\b.*\\b${weight}\\b`))
    // The first color of a row is that of the words or the bars; the ground follows it.
    const name = [...color.matchAll(SAMPLE)][0]?.[2]
    const row = TABLES[same.ground as keyof typeof TABLES].find(({ what }) => what === same.color)!
    expect(name).toBe(row.colors[0].name)
  })
})

describe('how far a size of type can be read', () => {
  /** A slide is 540 pt high; on the wall it is 3 m wide. */
  const POINTS = 540
  const HEIGHT = 3 / (16 / 9)
  /** Height of the small letters of Inter in em. */
  const X_HEIGHT = 0.546
  /** Arc minutes that small letters need in good light at 70 % of the usual eyesight, and more in medium light. */
  const ARC_MINUTES = 13
  const MEDIUM_LIGHT = 0.85 / 0.7

  const meters = (size: number): number => {
    const angle = ((ARC_MINUTES / 60) * Math.PI) / 180
    return ((size * X_HEIGHT) / POINTS / (2 * Math.tan(angle / 2) * MEDIUM_LIGHT)) * HEIGHT
  }
  const rows = [...PAGE.matchAll(/^\| (\d+)[^|]*\| (\d+,\d)&#8239;m \|$/gm)].map(
    ([, size, shown]) => [Number(size), shown] as const,
  )

  it('stands in a table', () => {
    expect(rows.map(([size]) => size)).toEqual([18, 20, 24, 28, 40])
  })

  it.each(rows)('%i pt reach %s m', (size, shown) => {
    expect(shown).toBe(written(meters(size)))
  })

  it('is enough for text and charts at five heights of the slide, not for sources', () => {
    const last = 5 * HEIGHT
    expect(PAGE).toContain(
      `Eine Folie, die 3&#8239;m breit ist, ist knapp ${written(HEIGHT)}&#8239;m hoch. Die letzte Reihe sitzt dann höchstens ${written(last)}&#8239;m weit weg.`,
    )
    expect(HEIGHT).toBeLessThan(1.7)
    expect(meters(28)).toBeGreaterThan(last)
    expect(meters(24)).toBeGreaterThan(last)
    expect(meters(20)).toBeLessThan(last)
    // Light words on a dark ground have to be a tenth larger.
    const dark = meters(24) / 1.1
    expect(PAGE).toContain(`Schriftgröße 24 reicht dann bis ${written(dark)}&#8239;m, nicht ganz`)
    expect(dark).toBeLessThan(last)
  })
})

describe('the layouts of slides', () => {
  const overview = [...PAGE.matchAll(/<img class="slide-picture"[^>]*>([^<]+)<\/a><\/li>/g)].map(
    ([, name]) => name,
  )

  it('are ten, each with a description of its own', () => {
    const [, details] = /\n## Die Layouts im Einzelnen\n(.*?)\n## /s.exec(PAGE)!
    expect(overview).toHaveLength(10)
    expect([...details.matchAll(/^### (.+)$/gm)].map(([, name]) => name)).toEqual(overview)
    // Every description says once how much fits.
    for (const description of details.split(/^### /m).slice(1)) {
      const [name] = description.split('\n')
      expect(description.match(/^\*\*Platz:\*\* .+/gm), name).toHaveLength(1)
    }
  })

  it('have an order for screen readers, which begins with the title or the main words', () => {
    const rows = tableBelow('### Reihenfolge beim Vorlesen')
    expect(rows.flatMap(([names]) => names.split(', ')).sort()).toEqual([...overview].sort())
    for (const [names, order] of rows) {
      expect(order, names).toMatch(/^(Titel|Name des Teils|Zahl und Satz|Zitat|Aussage)\b/)
    }
  })
})

describe('the example of a chart keeps the rules of the page', () => {
  const rows = tableBelow('### Diagramm')

  it('has at most six bars, sorted by their size, with names of at most 24 characters', () => {
    const values = rows.map(([, value]) => Number(value.replace('&#8239;%', '').replace(',', '.')))
    expect(values.length).toBeLessThanOrEqual(6)
    expect(values).toEqual([...values].sort((a, b) => b - a))
    for (const [name] of rows) expect(name.length, name).toBeLessThanOrEqual(24)
  })

  it('has an alternative text of at most 120 characters with the first value', () => {
    const [, text] = /im Beispiel: „([^“]+)“/.exec(PAGE)!
    const plain = text.replaceAll('&#8239;', ' ').replaceAll('&nbsp;', ' ')
    expect(plain.length).toBeLessThanOrEqual(120)
    expect(text).toContain(rows[0][1])
  })
})

describe('the measures of the page are those of its pictures', () => {
  const { size, places, rings } = MEASURES
  const numbers = (text: string): number[] =>
    [...text.replace(/D&#8209;\d+/g, '').matchAll(/\d+/g)].map(([value]) => Number(value))
  /** The page without its no-break spaces. */
  const plain = PAGE.replaceAll('&nbsp;', ' ').replaceAll('&#8239;', ' ')

  it('in the sizes of type', () => {
    expect(tableBelow('## Schriftgrößen').map(([what, sizes]) => [what, numbers(sizes)])).toEqual([
      ['Kennzahl', [size.figure, size.large]],
      ['Nummer eines Teils im Ring', [size.number]],
      ['Titel des Vortrags', [size.huge, size.large]],
      ['Zitat', [size.huge, size.large]],
      ['Name eines Teils, Aussage auf der Schlussfolie', [size.large, LINES.names[5]]],
      ['Beispiele in einem Vergleich', [size.large, size.title]],
      ['Titel einer Folie, Satz zu einer Kennzahl', [size.title]],
      ['Text, Stichwörter, Unterzeile der Titelfolie, andere Teile in der Variante', [size.body]],
      ['Diagramme, Tabellen, Angaben auf der Titelfolie, Adresse der Folien', [size.label]],
      ['Quelle, Bildunterschrift, Foliennummer, Teil des Vortrags', [size.small]],
    ])
  })

  it('in the grid', () => {
    const [width, height] = MEASURES.page
    expect(plain).toContain(`oder ${width} × ${height} Punkt`)
    expect(plain).toContain(`Links und rechts bleiben ${MEASURES.margin} Punkt Rand`)
    expect(MEASURES.columns).toBe(12)
    expect(plain).toContain(`liegen zwölf Spalten mit ${MEASURES.gutter} Punkt Abstand`)
    expect(MEASURES.captions).toBe((height * 7) / 8)
  })

  it('in the places of the fields', () => {
    expect(tableBelow('## Maße für die Vorlage').map(([what, y]) => [what, numbers(y)])).toEqual([
      ['Teil des Vortrags', [places.part]],
      ['Titel', [places.title]],
      ['Inhalt', [places.body]],
      ['Quelle', [places.source]],
      ['Foliennummer und Name des Vereins', [places.footer]],
    ])
    expect(plain).toContain(`erst bei ${places.bodyBesidePicture} Punkt`)
    expect(plain).toContain(
      `die Zahl bei ${places.figure} und der Satz bei ${places.sentence} Punkt`,
    )
  })

  it('in the columns where words begin', () => {
    const { margin, column, gutter, begin } = MEASURES
    const columns = Object.entries(begin).map(([what, x]) => [
      what,
      Math.round((x - margin) / (column + gutter)) + 1,
    ])
    expect(Object.fromEntries(columns)).toMatchObject({
      title: 3,
      quotation: 4,
      words: 5,
      explanation: 4,
    })
    expect(plain).toContain('Erklärungen von Begriffen beginnen in der vierten Spalte')
    expect(plain).toContain(
      'auf der Titelfolie in der dritten Spalte, beim Zitat in der vierten, beim Namen eines Teils in der fünften',
    )
  })

  it('in the rings', () => {
    const shown = tableBelow('## Maße für die Vorlage', 1)
    expect(shown.map(([what, ...cells]) => [what, ...cells.flatMap(numbers)])).toEqual([
      ['Titelfolie', rings.title.d, rings.title.cx, rings.title.cy],
      ['Neuer Teil', rings.section.d, rings.section.cx, rings.section.cy],
      ['Zitat', rings.quotation.d, rings.quotation.cx, rings.quotation.cy],
    ])
    expect(MEASURES.shares).toEqual({ 2: [5, 4], 3: [3, 3, 3], 4: [3, 2, 2, 2] })
    expect(plain).toContain('Bei zwei Teilen bekommt der erste fünf und der zweite vier')
    expect(plain).toContain('Bei drei Teilen bekommt jeder drei')
    expect(plain).toContain('bei vier Teilen der erste drei und die anderen je zwei')
  })
})

describe('the variant „Zeile für Zeile“', () => {
  const HEADING = '## Variante „Zeile für Zeile“ {#variante-zeile-fur-zeile}'
  const section = PAGE.slice(PAGE.indexOf(`\n${HEADING}\n`)).split(/\n## /)[1]
  const { margin, size, line: lineHeights, captions } = MEASURES
  const { motif, widths, logo, places, stripes, steps, more, names, heights, numbers } = LINES
  const [width, height] = MEASURES.page
  /** How many parts a list can have. */
  const lists = [2, 3, 4, 5, 6] as const
  /** The numbers in a cell, also those with a decimal comma. */
  const values = (cell: string): number[] =>
    [...cell.matchAll(/\d+(?:,\d+)?/g)].map(([value]) => Number(value.replace(',', '.')))

  it('says for each of its three layouts how much fits', () => {
    const layouts = section.split(/^### /m).slice(1, 4)
    expect(layouts.map((one) => one.split('\n')[0])).toEqual([
      'Titelfolie mit Punkten und Streifen',
      'Neuer Teil als Liste',
      'Zitat mit Streifen',
    ])
    for (const one of layouts) expect(one.match(/^\*\*Platz:\*\* .+/gm)).toHaveLength(1)
  })

  it('has the places with which its pictures are drawn', () => {
    const rows = tableBelow('## Maße für die Vorlage', 2)
    expect(rows.map(([what, cell]) => [what, values(cell)])).toEqual([
      ['Titel', [places.talkEnd]],
      ['Unterzeile', [places.subtitle]],
      ['Angaben zur Person', [places.person]],
      ['Punkte und Streifen', [motif.y, motif.x, motif.w]],
      ['Logo mit Namen', [logo.y, logo.x, logo.w]],
      ['Zitat', [places.quotationEnd]],
      ['Zahl der Teile ohne Liste', [places.count]],
    ])
    const columns = (w: number) => (w + MEASURES.gutter) / (MEASURES.column + MEASURES.gutter)
    expect(columns(widths.title)).toBeCloseTo(8)
    expect(columns(widths.subtitle)).toBeCloseTo(9)
    expect(rows[0][1]).toContain('acht Spalten breit')
    expect(rows[1][1]).toContain('neun Spalten breit')
    expect(LINES.begin).toBe(MEASURES.begin.title)
    expect(PAGE).toContain('die Wörter neben einem Streifen in der dritten Spalte.')
    expect(PAGE).toContain(
      `ragt rechts ${motif.x + motif.w - width}&nbsp;Punkt über die Folie hinaus`,
    )
    expect(PAGE).toContain(`liegt die Mitte des Streifens bei ${places.origin}&nbsp;Punkt`)
    expect(PAGE).toContain(`von Teilen liegt immer bei ${places.list}&nbsp;Punkt`)
  })

  it('has the stripes with which its pictures are drawn', () => {
    const rows = tableBelow('## Maße für die Vorlage', 3)
    expect(rows.map(([what, ...cells]) => [what, ...cells.flatMap(values)])).toEqual([
      ['Teil, der beginnt', stripes.now.w, stripes.now.h, heights[5]],
      ['Andere Teile', stripes.other.w, stripes.other.h],
      ['Herkunft eines Zitats', stripes.origin.w, stripes.origin.h],
    ])
    const shown = tableBelow('## Maße für die Vorlage', 4).flatMap(([parts, ...cells]) =>
      values(parts).map((of) => [of, ...cells.flatMap(values)]),
    )
    expect(shown).toEqual(lists.map((of) => [of, steps[of], names[of], numbers[of]]))
    // The table of stripes names one height for up to four parts, and one for five and six.
    expect(lists.map((of) => heights[of])).toEqual([84, 84, 84, 60, 60])
    expect(stripes.now.h).toBe(84)
    expect(PAGE).toContain(`Neben dem Teil, der beginnt, sind es ${more}&nbsp;Punkt mehr`)
    expect(PAGE).toContain(`Die anderen Teile stehen in Schriftgröße ${size.body}`)
  })

  it('ends the title of a talk before the dots, a word space away from them', () => {
    const file = readFileSync(
      new URL('../../brand/motifs/dots-and-stripes.svg', import.meta.url),
      'utf8',
    )
    const [left, , wide] = /viewBox="([^"]+)"/.exec(file)![1].split(' ').map(Number)
    const dots = [...file.matchAll(/cx="([\d.]+)" cy="[\d.]+" r="([\d.]+)"/g)]
    expect(dots).toHaveLength(4)
    const first = Math.min(...dots.map(([, cx, r]) => Number(cx) - Number(r)))
    const edge = motif.x + ((first - left) * motif.w) / wide
    expect(edge - (margin + widths.title)).toBeGreaterThan(0.25 * size.huge)
    // The stripes leave the slide: nobody sees where they end.
    expect(motif.x + motif.w).toBeGreaterThan(width)
  })

  it('has room for the lines that the page names', () => {
    const lines: Record<string, number> = { zwei: 2, drei: 3, vier: 4 }
    const rooms = [...section.matchAll(/^\*\*Platz:\*\* (.+)$/gm)].map(([, room]) => room)
    for (const [room, end, line] of [
      [rooms[0], places.talkEnd, lineHeights.talk],
      [rooms[2], places.quotationEnd, lineHeights.quotation],
    ] as const) {
      const counts = [...room.matchAll(/(zwei|drei|vier) Zeilen/g)].map(([, count]) => lines[count])
      expect(counts).toHaveLength(2)
      for (const [i, points] of [size.huge, size.large].entries())
        expect(end - counts[i] * points * line, room).toBeGreaterThanOrEqual(margin)
    }
  })

  /** Every list with every part that can begin. */
  const cases = lists.flatMap((of) => Array.from({ length: of }, (_, i) => [i + 1, of] as const))

  it.each(cases)('keeps part %i of %i and its neighbors clear of each other', (now, of) => {
    const list = stripesOf(now, of)
    expect(list.map(({ h }) => h)).toEqual(
      list.map((_, i) => (i + 1 === now ? heights[of] : stripes.other.h)),
    )
    // The list stands in the middle, wherever its large stripe is.
    expect((list[0].y + list.at(-1)!.y + list.at(-1)!.h) / 2).toBeCloseTo(places.list)
    // Every stripe is about twice as high as the capitals beside it.
    for (const [i, { h }] of list.entries())
      expect(h / (0.727 * (i + 1 === now ? names[of] : size.body))).toBeCloseTo(2.1, 0)
    expect(list[0].y).toBeGreaterThanOrEqual(margin)
    expect(list.at(-1)!.y + list.at(-1)!.h).toBeLessThanOrEqual(captions)

    // Capitals are 0.727 em high; they stand in the middle of a line, and what hangs below it takes 0.21 em more.
    const middle = ({ y, h }: { y: number; h: number }) => y + h / 2
    const line = names[of] > size.title ? lineHeights.talk : lineHeights.title
    const half = (names[of] * (line + 0.727)) / 2
    const own = middle(list[now - 1])
    expect(own - half).toBeGreaterThanOrEqual(margin)
    expect(own + half + 0.21 * names[of]).toBeLessThanOrEqual(captions)
    for (const other of [list[now - 2], list[now]].filter(Boolean)) {
      const room = Math.abs(middle(other) - own) - half - (size.body * 0.727) / 2
      expect(room).toBeGreaterThanOrEqual(size.body)
    }
  })

  /** The slides that begin a part, with what stands on them. */
  const parts = lineLayouts('light').filter((slide) => /id="lines-section/.test(slide))

  it('says how a screen reader reads a new part: the part that begins, the others in their order, the number', () => {
    const heard = [...parts[0].matchAll(/<(h1|p) [^>]*>(?:<span[^>]*>(\d)<\/span>)?([^<]+)</g)].map(
      ([, element, number, words]) => ({ element, words: number ? `${number} ${words}` : words }),
    )
    const [title, ...others] = [...heard].sort((a, b) => a.element.localeCompare(b.element))
    expect([title.element, others.length]).toEqual(['h1', 3])
    expect(PAGE.replaceAll('&nbsp;', ' ')).toContain(
      `: „${[title, ...others].map(({ words }) => words).join(', ')}“`,
    )
  })

  it('begins all names of a list on one edge, also that of the part that begins', () => {
    const edges = parts.map((slide) =>
      [...slide.matchAll(/class="words" style="left:([\d.]+)px[^"]*padding-left:([\d.]+)px/g)].map(
        ([, left, padding]) => Number(left) + Number(padding),
      ),
    )
    expect(edges.map((list) => list.length)).toEqual([3, 3, 3, 2, 4, 5, 6, 6, 6, 0])
    for (const list of edges) expect(new Set(list).size).toBeLessThanOrEqual(1)
  })

  it('shows at a new part the number of the slide alone, as the ring does', () => {
    const rings = layouts('light').filter((slide) => /id="section/.test(slide))
    expect([rings.length, parts.length]).toEqual([5, 10])
    for (const slide of [...rings, ...parts]) {
      expect(slide).toMatch(/<div class="footer"><p[^>]*>\d+ von \d+<\/p><\/div>/)
      expect(slide).not.toContain('Digitale Barrierefreiheit')
    }
  })

  it('keeps yellow far below a tenth of a slide', () => {
    expect((stripes.now.w * stripes.now.h) / (width * height)).toBeLessThan(0.03)
  })
})

describe('the plan of the room', () => {
  const talks = readFileSync(
    new URL('../../docs/digital/vortraege.md', import.meta.url),
    'utf8',
  ).split('\n')

  it('is the one that the script draws', () => {
    expect(talks.filter((line) => line.includes('class="room-plan"'))).toEqual([roomPlan()])
  })

  it('has a key in the order and with the words of the list below it', () => {
    const list = talks.flatMap((line) => /^\d+\. \*\*(.+):\*\*/.exec(line)?.[1] ?? [])
    expect(KEY.map((words) => words.replace(/ \(.+\)$/, ''))).toEqual(list)
  })

  it('keeps the limits of a name and a caption', () => {
    expect(/aria-label="([^"]+)"/.exec(roomPlan())![1].length).toBeLessThanOrEqual(80)
    expect(/<figcaption[^>]*>([^<]+)</.exec(roomPlan())![1].length).toBeLessThanOrEqual(150)
  })
})

describe('the talk that people can go through on the page of the Carousel', () => {
  const slides = [...layouts('light'), ...finishedTalk()]
  const slideOf = (name: string) => slides.find((slide) => slide.includes(` id="${name}"`))!
  /** What a slide says, without its foot and the name of its part above the title, which has a slide of its own. */
  const said = (slide: string) =>
    slide
      .replace(/<div class="footer">[\s\S]*?<\/div>/, ' ')
      .replace(/>Teil \d: [^<]+</, '> <')
      .replaceAll(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ')
      .replaceAll(/\s+/g, ' ')
  /** The words and numbers of a text, each once. */
  const wordsOf = (text: string) => new Set(text.match(/[\p{L}\d]+(?:[.,:@-][\p{L}\d]+)*/gu))

  it('has the 13 slides in the order of their numbers', () => {
    expect(TALK).toHaveLength(13)
    TALK.forEach(({ name }, index) => {
      const number = /<div class="footer"><p[^>]*>(\d+) von (\d+)</.exec(slideOf(name))
      // Only the first slide and the one with the logo show no number.
      if (['talk-title', 'talk-closing'].includes(name)) expect(number, name).toBeNull()
      else expect(number!.slice(1), name).toEqual([`${index + 1}`, '13'])
    })
  })

  it('has every word of the slides as text', () => {
    const text = wordsOf(TALK.map((slide) => `${slide.title} ${slide.text}`).join(' '))
    for (const { name } of TALK)
      expect(
        [...wordsOf(said(slideOf(name)))].filter((word) => !text.has(word)),
        `words of the slide „${name}“ that its text lacks`,
      ).toEqual([])
  })

  it('is a finished talk without a field that somebody still has to fill', () => {
    for (const { name, text } of TALK)
      expect(`${said(slideOf(name))} ${text}`, name).not.toMatch(/Vorname|Anlass|Adresse|Platz für/)
  })

  it('names every slide by its title in at most 80 characters', () => {
    for (const { alt, title } of TALK) {
      expect(alt.length, alt).toBeLessThanOrEqual(80)
      const words = wordsOf(alt)
      expect(
        [...wordsOf(title)].some((word) => words.has(word)),
        alt,
      ).toBe(true)
    }
  })
})
