/**
 * The three layouts that look different in the variant „Zeile für Zeile“ (D-091): title, new part and quotation, light
 * and dark. The dots and stripes of the logo take the place of the ring; every other layout is that of layouts.mjs.
 *
 * Every measure stands in LINES, in points; the page docs/digital/praesentationen.md prints them, and
 * tests/unit/slides.spec.ts compares both.
 *
 * @module
 */
import {
  column,
  dotsAndStripes,
  logo,
  MARGIN,
  RIGHT,
  sets,
  slide,
  span,
  stripe,
  words,
} from './kit.mjs'
import { footer, footerOfPart, grown, link, MEASURES, PARTS } from './layouts.mjs'

export const LINES = {
  /** Left edge of the words beside the stripes: the third column. All others begin at the margin. */
  begin: column(3),
  /** The dots and stripes on the title slide, which leave it on its right, and the colors of the stripes from the upper one on. */
  motif: { x: 638, y: 92, w: 352, fills: ['quiet', 'done', 'mark'] },
  /** Widths of the title of a talk, which ends before the dots, of the line below it and of the words about the person. */
  widths: { title: span(8), subtitle: span(9), person: span(7) },
  /** The logo with the name, whose drawing is narrower than its file: it reaches from below the dots to the margin, and
      its last line shares the baseline of the last line beside it. */
  logo: { x: 634.5, y: 411, w: 286 },
  places: {
    /** Lower edges of large words, which grow upwards. */
    talkEnd: 262,
    quotationEnd: 300,
    /** Upper edges. */
    subtitle: 290,
    person: 382,
    count: 340,
    /** Middle of the list of parts, and of the stripe beside the origin of a quotation. */
    list: 268,
    origin: 388,
  },
  /** Stripes of the part that begins, of the other parts and beside the origin of a quotation. */
  stripes: { now: { w: 154, h: 84 }, other: { w: 60, h: 44 }, origin: { w: 154, h: 44 } },
  /** From the middle of one part to that of the next, for each number of parts, and how much more it is beside the part
      that begins. */
  steps: { 2: 108, 3: 108, 4: 88, 5: 76, 6: 60 },
  more: 20,
  /** The size of the part that begins, for each number of parts: two lines of its name fit between its neighbors. */
  names: { 2: 56, 3: 56, 4: 56, 5: 40, 6: 40 },
  /** The height of its stripe, which is about twice as high as the capitals beside it, like every stripe. */
  heights: { 2: 84, 3: 84, 4: 84, 5: 60, 6: 60 },
  /** From the left edge of a number to the name behind it. It is the same for all parts of a slide, so that all names
      begin on one edge, also the second line of a long one. */
  numbers: { 2: 48, 3: 48, 4: 48, 5: 36, 6: 36 },
}
const { size: SIZE, line: LINE } = MEASURES
const AT = LINES.places

/** The parts of a longer talk. Those with a line break take two lines when they begin. */
const LAW = [
  'Worum es geht',
  'Für wen das Gesetz gilt',
  'Was es verlangt',
  'Welche Ausnahmen es gibt',
  'Ab wann es gilt',
  'Wer prüft, ob sich alle daran halten',
]

/**
 * The stripes of a talk, one for each part: all stand equally far apart, a little further beside the part that begins, and
 * the list stands in the middle of the slide.
 *
 * @param now - The part that begins.
 * @param of - How many parts there are.
 * @returns The upper edge and the size of each stripe, from the first part to the last.
 */
export function stripesOf(now, of) {
  let middle = 0
  const list = Array.from({ length: of }, (_, i) => {
    const isNow = i + 1 === now
    if (i) middle += LINES.steps[of] + (isNow || i === now ? LINES.more : 0)
    const { w, h } = isNow ? { ...LINES.stripes.now, h: LINES.heights[of] } : LINES.stripes.other
    return { w, h, y: middle - h / 2 }
  })
  const [first, last] = [list[0], list.at(-1)]
  const shift = AT.list - (first.y + last.y + last.h) / 2
  return list.map((place) => ({ ...place, y: place.y + shift }))
}

/**
 * Words beside the middle of a stripe. The middle of a line of Inter is the middle of its capitals, so the lines need
 * no other shift.
 *
 * @param lines - One line, or two.
 * @param middle - The middle of the stripe.
 */
const beside = (
  lines,
  middle,
  { size, line = size > SIZE.title ? LINE.talk : LINE.title, ...more },
) =>
  words(lines.join('<br>'), {
    y: middle - (lines.length * size * line) / 2,
    size,
    line,
    ...more,
  })

/** The number of a part and its name, whose second line begins below its first. `indent`: how far behind the number. */
const numbered = (n, lines, middle, { size, indent, ...more }) => {
  const [first, ...rest] = lines
  const number = `<span style="display:inline-block;width:${indent * 2}px;text-indent:0">${n}</span>`
  return beside([number + first, ...rest], middle, {
    x: LINES.begin + indent,
    w: RIGHT - LINES.begin - indent,
    hang: indent,
    size,
    ...more,
  })
}

/**
 * The slides that look different, in one set of colors, with the longer variants of a title and of a quotation and with
 * lists of two to six parts.
 *
 * @param mode - `light` or `dark`; the ids of the dark ones end with `-dark`.
 */
export function lineLayouts(mode) {
  const { stage } = sets[mode]
  const id = (name) => `lines-${name}${mode === 'dark' ? '-dark' : ''}`

  const title = (name, lines, subtitle, size) =>
    slide(
      id(name),
      stage,
      `${dotsAndStripes({ ...LINES.motif, dots: stage.dots, fills: LINES.motif.fills.map((name) => stage[name]) })}
${grown(lines, { x: MARGIN, w: LINES.widths.title, end: AT.talkEnd, size })}
${words(subtitle, { x: MARGIN, y: AT.subtitle, w: LINES.widths.subtitle, size: SIZE.body, line: LINE.single, color: 'muted' })}
${words(`<b>Vorname Nachname</b><br><span style="color:var(--muted)">Anlass, Ort, Datum<br>Folien:</span> ${link('Adresse')}`, { x: MARGIN, y: AT.person, w: LINES.widths.person, size: SIZE.label, line: LINE.label })}
${logo('logo-wordmark_dark', LINES.logo)}`,
    )

  /** `lines` is the name of the part that begins, where it takes two lines. */
  const part = (name, parts, now, foot, lines = [parts[now - 1]]) => {
    const places = stripesOf(now, parts.length)
    const indent = LINES.numbers[parts.length]
    const fill = (n) => (n < now ? stage.done : n === now ? stage.mark : stage.quiet)
    return slide(
      id(name),
      stage,
      `${places.map((place, i) => stripe(fill(i + 1), place)).join('')}
${parts
  .map((words, i) => {
    const middle = places[i].y + places[i].h / 2
    return i + 1 === now
      ? numbered(now, lines, middle, {
          size: LINES.names[parts.length],
          indent,
          bold: true,
          tag: 'h1',
        })
      : numbered(i + 1, [words], middle, { size: SIZE.body, indent, color: 'muted' })
  })
  .join('')}${foot}`,
    )
  }

  /** With more than six parts the list would be too long, so only the part that begins stands there. */
  const single = (name, lines, now, of) =>
    slide(
      id(name),
      stage,
      `${stripe(stage.mark, { ...LINES.stripes.now, y: AT.list - LINES.stripes.now.h / 2 })}
${beside(lines, AT.list, { x: LINES.begin, w: RIGHT - LINES.begin, size: SIZE.large, bold: true, tag: 'h1' })}
${words(`Teil ${now} von ${of}`, { x: LINES.begin, y: AT.count, size: SIZE.body, line: LINE.single, color: 'muted' })}${footerOfPart(31, 40)}`,
    )

  const quotation = (name, lines, origin, size) => {
    const hang = size * MEASURES.hang.quotation
    return slide(
      id(name),
      stage,
      `${grown(lines, { x: MARGIN + hang, end: AT.quotationEnd, size, line: LINE.quotation, hang })}
${stripe(stage.mark, { ...LINES.stripes.origin, y: AT.origin - LINES.stripes.origin.h / 2 })}
${beside([origin], AT.origin, { x: LINES.begin, w: RIGHT - LINES.begin, size: SIZE.body, line: LINE.single, bold: true, track: 0 })}${footer(8)}`,
    )
  }

  return [
    title('title', ['Inklusion', 'beginnt online'], 'Wofür wir stehen', SIZE.huge),
    title(
      'title-long',
      ['Das', 'Barrierefreiheits-', 'Stärkungsgesetz'],
      'Was es verlangt und für wen es gilt',
      SIZE.large,
    ),

    part('section', PARTS, 2, footerOfPart(6)),
    part('section-1-of-3', PARTS, 1, footerOfPart(2)),
    part('section-3-of-3', PARTS, 3, footerOfPart(9)),
    part('section-1-of-2', PARTS.slice(0, 2), 1, footerOfPart(2)),
    part('section-4-of-4', LAW.slice(0, 4), 4, footerOfPart(9), ['Welche Ausnahmen', 'es gibt']),
    part('section-5-of-5', LAW.slice(0, 5), 5, footerOfPart(9)),
    part('section-1-of-6', LAW, 1, footerOfPart(2, 32)),
    part('section-3-of-6', LAW, 3, footerOfPart(12, 32)),
    part('section-6-of-6', LAW, 6, footerOfPart(28, 32), [
      'Wer prüft, ob sich alle',
      'daran halten',
    ]),
    single('section-7-of-9', ['Fragen aus', 'dem Publikum'], 7, 9),

    quotation(
      'quotation',
      ['„Nichts über uns', 'ohne uns“'],
      'Grundsatz der Behindertenbewegung',
      SIZE.huge,
    ),
    quotation(
      'quotation-long',
      // In the ring it would take a fourth line, which leaves the slide.
      ['„Menschen mit Behinderungen', 'dürfen nicht', 'benachteiligt werden.“'],
      'Bayerische Verfassung, Artikel 118a',
      SIZE.large,
    ),
  ]
}
