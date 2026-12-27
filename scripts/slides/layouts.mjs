/**
 * The ten layouts of slides, light and dark, filled with the talk that the manual shows (D-091). Every measure stands in
 * MEASURES, in points; the page docs/digital/praesentationen.md prints them, and tests/unit/slides.spec.ts compares both.
 *
 * @module
 */
import {
  area,
  color,
  column,
  COLUMN,
  contrast,
  GUTTER,
  logo,
  MARGIN,
  percent,
  RIGHT,
  ring,
  role,
  sets,
  slide,
  SPACE,
  span,
  steps,
  stripe,
  TRACK,
  WIDTH,
  words,
} from './kit.mjs'

export const MEASURES = {
  page: [960, 540],
  margin: MARGIN,
  columns: 12,
  gutter: GUTTER,
  column: COLUMN,
  captions: 472.5,
  /** Left edges: the title of a talk and a quotation inside the ring, the name of a part beside the number in it, what
      stands beside the ring on the title slide, and the explanation of a term. */
  begin: {
    title: column(3),
    quotation: column(4),
    words: column(5),
    beside: column(8),
    explanation: column(4),
  },
  size: {
    huge: 80,
    large: 56,
    number: 160,
    figure: 190,
    title: 40,
    body: 28,
    label: 24,
    small: 20,
  },
  /** Line heights in em. Few and large words stand closer together than lines that somebody reads. */
  line: {
    number: 1,
    talk: 1.02,
    quotation: 1.04,
    statement: 1.08,
    title: 1.12,
    /** What always takes a single line: the usual height of a line of Inter. */
    single: 1.21,
    example: 1.24,
    label: 1.25,
    source: 1.3,
    body: 1.5,
  },
  /** Letter spacing in em: of large bold words, of the number of a part and of a key figure. */
  track: { large: TRACK, number: -0.04, figure: -0.045 },
  /** How far what is round stands out to the left, so that it seems to begin at the edge, in em. */
  hang: { quotation: 0.465, figure: 9 / 190 },
  /** Widths of the words beside a picture and beside the one of an interpreter. */
  widths: { besidePicture: 390, besideInterpreter: 560 },
  /** The rings: diameter, middle and, where they do not count, the colors of their segments from the upper end on. */
  rings: {
    title: {
      d: 580,
      cx: 250,
      cy: 332,
      fills: ['quiet', 'quiet', 'quiet', 'voice', 'voice', 'quiet', 'quiet', 'quiet', 'mark'],
    },
    section: { d: 450, cx: 269, cy: 280 },
    quotation: {
      d: 400,
      cx: 244,
      cy: 231,
      fills: ['quiet', 'quiet', 'quiet', 'voice', 'voice', 'quiet', 'quiet', 'quiet', 'quiet'],
      foot: 'voice',
    },
  },
  /** How many of its nine segments the ring gives to each part of a talk, from its upper end to the yellow one. */
  shares: { 2: [5, 4], 3: [3, 3, 3], 4: [3, 2, 2, 2] },
  /** Upper edges. The title of a talk, a quotation and the name of a part grow upwards from a lower edge instead. */
  places: {
    part: 36,
    title: 70,
    body: 192,
    bodyBesidePicture: 236,
    source: 436,
    footer: 488,
    association: 42,
    talkEnd: 288,
    subtitle: 304,
    person: 382,
    quotationEnd: 231,
    sectionBaseline: 273.2,
    figure: 54,
    sentence: 318,
  },
  /** The name of the association begins so far behind the number of a slide. */
  footer: 104,
  /** In the ring: the left edges of the number of a part and of the words below it, and their upper edge. */
  counter: { number: 151, words: 160, y: 292 },
  /** Upper edges on the closing slide. */
  closing: { statement: 88, association: 296, slides: 428 },
  stripe: { w: 34, h: 12, y: 42 },
  steps: { w: MARGIN + span(8), h: 20, y: 276 },
  /** Between the explanations of two terms. */
  terms: 16,
  /** A chart: how far the bars begin behind the margin and how long one for 1 % is, and the height of a bar and of its row. */
  chart: { bars: 308, percent: 5.2, bar: 25, row: 38 },
  /** The halves of a comparison, and how far below their line the name and the example begin. */
  sides: { w: 408, gap: 48, name: 18, example: 72 },
  interpreter: { x: 630, w: 330 },
  logo: { y: 94, w: 192 },
  table: { w: span(8), row: 33 },
}
const SIZE = MEASURES.size
const LINE = MEASURES.line
const AT = MEASURES.places
const FROM = MEASURES.begin

/** The baseline of a line of Inter, counted from the top of its box: what stands side by side shares it. */
export const baseline = (size, line) => size * ((line - 1.21) / 2 + 0.96875)

// What the slides say ---------------------------------------------------------------------------------------------

const NAME = 'Digitale Barrierefreiheit e.V.'
export const PARTS = ['Wo Barrieren stehen', 'Wen Barrieren treffen', 'Was dagegen hilft']
/** WebAIM (2026): The WebAIM Million. */
export const ERRORS = [
  ['Zu wenig Kontrast', 83.9],
  ['Bild ohne Alternativtext', 53.1],
  ['Feld ohne Beschriftung', 51],
  ['Leerer Link', 46.3],
  ['Leerer Button', 30.6],
  ['Sprache nicht angegeben', 13.5],
]
export const TASKS = [
  ['Aufklären', 'Barrieren sichtbar machen'],
  ['Vernetzen', 'Menschen zusammenbringen'],
  ['Beraten', 'unabhängig und gemeinnützig'],
  ['Verändern', 'Übersehenes zum Thema machen'],
]
export const RULES = [
  ['Kontrast', 'Text gut lesbar'],
  ['Tastatur', 'alles erreichbar'],
  ['Untertitel', 'für jedes Video'],
  ['Sprache', 'kurze Sätze'],
]
/** How many slides the talk has. */
export const TOTAL = 13
const part = (n) => `Teil ${n}: ${PARTS[n - 1]}`

// What slides have in common --------------------------------------------------------------------------------------

const slideNumber = (n, of = TOTAL) =>
  words(`${n} von ${of}`, {
    x: MARGIN,
    y: AT.footer,
    size: SIZE.small,
    line: LINE.single,
    color: 'muted',
  })
/** The number of a slide and the name of the association. */
export const footer = (n, of) =>
  `<div class="footer">${slideNumber(n, of)}${words(NAME, { x: MARGIN + MEASURES.footer, y: AT.footer, size: SIZE.small, line: LINE.single, color: 'muted' })}</div>`
/** At a new part only the number: the ring reaches down to the name of the association, and below a list of parts the
    name would read like one more of them. */
export const footerOfPart = (n, of) => `<div class="footer">${slideNumber(n, of)}</div>`
/** The part of the talk to which a slide belongs, above its title. */
const kicker = (text, w) =>
  `${stripe('var(--mark)', MEASURES.stripe)}${words(text, { x: MARGIN, y: AT.part, w, size: SIZE.small, line: LINE.single, color: 'muted' })}`
const heading = (text, w = span(12)) =>
  words(text, {
    x: MARGIN,
    y: AT.title,
    w,
    size: SIZE.title,
    line: LINE.title,
    bold: true,
    color: 'head',
    tag: 'h1',
  })
const source = (text) =>
  words(text, {
    x: MARGIN,
    y: AT.source,
    w: span(12),
    size: SIZE.small,
    line: LINE.source,
    color: 'muted',
  })
/** Terms in bold, each with its colon and, behind a tab, its explanation. */
const terms = (rows) =>
  rows
    .map(([term, explanation], i) => {
      const row = SIZE.body * LINE.body + MEASURES.terms
      const line = { y: AT.body + i * row, size: SIZE.body, line: LINE.body }
      return (
        words(`<b style="color:var(--head)">${term}:</b>`, { x: MARGIN, ...line }) +
        words(explanation, { x: FROM.explanation, ...line })
      )
    })
    .join('')
/** Large words that end at a lower edge and grow upwards. */
export const grown = (lines, { x, end, size, line = LINE.talk, ...more }) =>
  words(lines.join('<br>'), {
    x,
    y: end - lines.length * size * line,
    w: RIGHT - x,
    size,
    line,
    bold: true,
    tag: 'h1',
    ...more,
  })
/** An address on a slide is a link, so it is underlined. */
export const link = (text) => `<span class="link">${text}</span>`

/**
 * The colors of the segments in a ring that counts: parts that are over, the one that begins, and those to come. The
 * last part ends in the yellow of the logo. With a number of parts that has no shares the ring does not count.
 *
 * @param now - The part that begins.
 * @param of - How many parts there are.
 * @param colors - The colors of the slide.
 */
const counted = (now, of, colors) =>
  MEASURES.shares[of]?.flatMap((segments, i) =>
    Array(segments).fill(i + 1 < now ? colors.done : i + 1 === now ? colors.mark : colors.quiet),
  ) ?? Array(9).fill(colors.quiet)

/** One message on a phone, on one half too pale. */
const phone = (mode) => {
  const colors =
    mode === 'dark'
      ? { ground: color('neutral.900'), pale: color('neutral.700'), ink: role('dark', 'text') }
      : { ground: color('neutral.0'), pale: color('neutral.300'), ink: role('light', 'text') }
  const frame = color('blue.400')
  const screen = (ink) =>
    `<div class="screen" style="color:${ink}"><p style="font-weight:700">Linie 45</p><p class="screen-message">Der Bus fällt heute aus.</p><p style="margin-top:36px">Nächster Bus:<br>morgen, 6:20${SPACE}Uhr</p></div>`
  return `<div class="abs free" style="left:960px;top:0;width:960px;height:1080px;overflow:hidden;background:${role(mode, 'surface-emphasis')};color:${color('neutral.0')}">
<p class="ratio" style="left:130px;width:350px">${contrast(colors.pale, colors.ground)}</p><p class="ratio" style="left:480px;width:350px">${contrast(colors.ink, colors.ground)}</p>
<div class="phone" style="background:${colors.ground};border-color:${frame}"><div class="half" style="clip-path:inset(0 50% 0 0)">${screen(colors.pale)}</div><div class="half" style="clip-path:inset(0 0 0 50%)">${screen(colors.ink)}</div><i class="divide" style="background:${frame}"></i></div></div>`
}

// The slides ------------------------------------------------------------------------------------------------------

/** Who speaks, where and when: on the title slide of a template everybody fills it in. */
const PERSON = words(
  `<b>Vorname Nachname</b><br><span style="color:var(--muted)">Anlass, Ort, Datum<br>Folien:</span> ${link('Adresse')}`,
  { x: FROM.beside, y: AT.person, w: span(5), size: SIZE.label, line: LINE.label },
)
/** Where the slides are, on the closing slide of a template. */
const SLIDES = words(`<span style="color:var(--muted)">Folien:</span> ${link('Adresse')}`, {
  x: FROM.words,
  y: MEASURES.closing.slides,
  w: RIGHT - FROM.words,
  size: SIZE.label,
  line: LINE.source,
})

/**
 * What the slides in one set of colors are made of: its colors and the kinds of slides that several share.
 *
 * @param mode - `light` or `dark`; the ids of the dark ones end with `-dark`.
 */
function kinds(mode) {
  const { page, stage } = sets[mode]
  const id = (name) => (mode === 'dark' ? name + '-dark' : name)
  /** A ring that does not count, in the colors of the slide. */
  const ringOf = ({ fills, foot, ...place }) =>
    ring({ ...place, fills: fills.map((name) => stage[name]), foot: stage[foot] })

  const openRing = ringOf(MEASURES.rings.title)
  const title = (name, lines, subtitle, size, person = PERSON) =>
    slide(
      id(name),
      stage,
      `${openRing}
${words(NAME, { x: FROM.beside, y: AT.association, size: SIZE.label, line: LINE.label, bold: true, track: 0 })}
${grown(lines, { x: FROM.title, end: AT.talkEnd, size })}
${words(subtitle, { x: FROM.title, y: AT.subtitle, w: RIGHT - FROM.title, size: SIZE.body, line: LINE.single, color: 'muted' })}
${person}`,
    )

  const closing = (name, slides = SLIDES) =>
    slide(
      id(name),
      stage,
      `${logo('logo_dark', { x: MARGIN, ...MEASURES.logo })}
${words('Teilhabe darf nicht<br>an einem Bildschirm<br>scheitern', { x: FROM.words, y: MEASURES.closing.statement, w: RIGHT - FROM.words, size: SIZE.large, line: LINE.statement, bold: true, tag: 'h1' })}
${words(`<b>${NAME}</b><br>${link('digitale-barrierefreiheit.org')}<br>${link('verein@digitale-barrierefreiheit.org')}`, { x: FROM.words, y: MEASURES.closing.association, w: RIGHT - FROM.words, size: SIZE.body, line: LINE.source })}
${slides}`,
    )

  const section = (name, now, of, n) =>
    slide(
      id(name),
      stage,
      `${ring({ ...MEASURES.rings.section, fills: counted(now, of, stage) })}
${words(String(now), { x: MEASURES.counter.number, y: AT.sectionBaseline - baseline(SIZE.number, LINE.number), size: SIZE.number, line: LINE.number, bold: true, track: MEASURES.track.number })}
${words(`von ${of} Teilen`, { x: MEASURES.counter.words, y: MEASURES.counter.y, size: SIZE.body, line: LINE.single, color: 'muted' })}
${words(PARTS[now - 1], { x: FROM.words, y: AT.sectionBaseline - baseline(SIZE.large, LINE.talk), w: RIGHT - FROM.words, size: SIZE.large, line: LINE.talk, bold: true, tag: 'h1' })}${footerOfPart(n)}`,
    )

  const speechBubble = ringOf(MEASURES.rings.quotation)
  const quotation = (name, lines, origin, size, n) =>
    slide(
      id(name),
      stage,
      `${speechBubble}${grown(lines, { x: FROM.quotation, end: AT.quotationEnd, size, line: LINE.quotation, hang: size * MEASURES.hang.quotation })}
${words(origin, { x: MARGIN, y: AT.source, size: SIZE.body, line: LINE.single, bold: true, track: 0 })}${footer(n)}`,
    )

  const label = { size: SIZE.label, line: LINE.label, track: 0 }
  const bar = ([name, value], i) => {
    const { bars, percent: unit, bar, row } = MEASURES.chart
    const place = { x: MARGIN + bars, y: AT.body + 2 + i * row, w: value * unit, h: bar }
    return `${words(name, { x: MARGIN, y: place.y - 2, w: bars - 12, ...label, align: 'right' })}${area(i ? 'var(--bar)' : 'var(--head)', place)}${words(percent(value), { x: place.x + place.w + 10, y: place.y - 2, ...label, bold: i === 0, color: i ? 'text' : 'head' })}`
  }
  const row = (cells, i) => {
    const cell = (text, more) =>
      words(text, {
        x: MARGIN,
        y: AT.body + i * MEASURES.table.row + 1,
        w: MEASURES.table.w,
        ...label,
        bold: !i,
        color: i ? 'text' : 'head',
        ...more,
      })
    return `${cell(cells[0])}${cell(cells[1], { align: 'right' })}${area('var(--line)', { x: MARGIN, y: AT.body + (i + 1) * MEASURES.table.row - 1, w: MEASURES.table.w, h: i ? 0.75 : 2 })}`
  }

  const side = (name, sample, x) =>
    `${area('var(--line)', { x, y: AT.body, w: MEASURES.sides.w, h: 2 })}${words(name, { x, y: AT.body + MEASURES.sides.name, w: MEASURES.sides.w, size: SIZE.body, line: LINE.source, bold: true, color: 'head' })}${words(link(sample), { x, y: AT.body + MEASURES.sides.example, w: MEASURES.sides.w, size: SIZE.large, line: LINE.example, color: 'link' })}`

  const step = MEASURES.steps.w / 4
  const fromBlueToYellow = steps
    .map((fill, i) =>
      area(fill, {
        x: i * step,
        y: MEASURES.steps.y,
        w: step + (i < 3 ? 0.5 : 0),
        h: MEASURES.steps.h,
        radius: i === 3 ? '0 40px 40px 0' : undefined,
      }),
    )
    .join('')

  return { page, id, title, closing, section, quotation, bar, row, side, fromBlueToYellow }
}

/**
 * All slides of the talk in one set of colors, with the longer variants of its title and of a quotation, and with the
 * rings for two, three and four parts.
 *
 * @param mode - `light` or `dark`; the ids of the dark ones end with `-dark`.
 */
export function layouts(mode) {
  const { page, id, title, closing, section, quotation, bar, row, side, fromBlueToYellow } =
    kinds(mode)
  return [
    title('title', ['Inklusion', 'beginnt online'], 'Wofür wir stehen', SIZE.huge),
    title(
      'title-long',
      ['Barrierefreie Dokumente', 'in der Verwaltung'],
      'Was Word schon kann und was du prüfen musst',
      SIZE.large,
    ),

    section('section', 2, 3, 6),
    section('section-1-of-3', 1, 3, 2),
    section('section-3-of-3', 3, 3, 9),
    section('section-1-of-2', 1, 2, 2),
    section('section-3-of-4', 3, 4, 9),

    slide(
      id('chart'),
      page,
      `${kicker(part(1))}${heading(`Zu wenig Kontrast ist der${SPACE}häufigste${SPACE}Fehler auf${SPACE}Startseiten`)}
${ERRORS.map(bar).join('')}
${source('Anteil der Startseiten mit diesem Fehler. Quelle: WebAIM Million 2026')}${footer(3)}`,
    ),
    slide(
      id('chart-values'),
      page,
      `${kicker('Alle Werte zu Folie 3')}${heading('So oft haben Startseiten diese Fehler')}
${[['Fehler', 'Anteil der Startseiten'], ...ERRORS.map(([name, value]) => [name, percent(value)])].map(row).join('')}
${source('Quelle: WebAIM Million 2026')}${footer(13)}`,
    ),

    slide(
      id('picture'),
      page,
      `${kicker(part(1), MEASURES.widths.besidePicture)}${heading(`Zu blasse Schrift können viele nicht${SPACE}lesen`, MEASURES.widths.besidePicture)}
${words('Links: zu wenig Kontrast<br>Rechts: genug Kontrast', { x: MARGIN, y: AT.bodyBesidePicture, w: MEASURES.widths.besidePicture, size: SIZE.body, line: LINE.body })}
${phone(mode)}${footer(4)}`,
    ),

    slide(
      id('comparison'),
      page,
      `${kicker(part(1))}${heading(`Ein guter Link sagt, wohin${SPACE}er${SPACE}führt`)}
${side('Unklar', 'Hier klicken', MARGIN)}${side('Klar', `Fahrplan der Linie${SPACE}45`, MARGIN + MEASURES.sides.w + MEASURES.sides.gap)}${footer(5)}`,
    ),

    slide(
      id('key-figure'),
      page,
      `${kicker(part(2))}
<div class="free">${words(`6,2 <span style="font-size:${SIZE.large * 2}px;letter-spacing:${TRACK}em">Millionen</span>`, { x: MARGIN - SIZE.figure * MEASURES.hang.figure, y: AT.figure, size: SIZE.figure, line: LINE.number, bold: true, track: MEASURES.track.figure, color: 'head', extra: 'white-space:nowrap' })}</div>
${fromBlueToYellow}
${words('Erwachsene in Deutschland können nur<br>eingeschränkt lesen und schreiben', { x: MARGIN, y: AT.sentence, w: span(12), size: SIZE.title, line: LINE.title, bold: true, color: 'head', tag: 'h1' })}
${source('Deutsch sprechende Erwachsene von 18 bis 64 Jahren. Quelle: LEO-Studie 2018')}${footer(7)}`,
    ),

    quotation(
      'quotation',
      ['„Nichts über uns', 'ohne uns“'],
      'Grundsatz der Behindertenbewegung',
      SIZE.huge,
      8,
    ),
    quotation(
      'quotation-long',
      ['„Niemand darf wegen', 'seiner Behinderung', 'benachteiligt werden.“'],
      'Grundgesetz, Artikel 3, Absatz 3',
      SIZE.large,
      8,
    ),

    slide(
      id('text'),
      page,
      `${kicker(part(3))}${heading(`Gegen digitale Barrieren tun${SPACE}wir${SPACE}vier${SPACE}Dinge`)}${terms(TASKS)}${footer(10)}`,
    ),

    slide(
      id('sign-language'),
      page,
      `${kicker(part(3), MEASURES.widths.besideInterpreter)}${heading(`Vier Regeln helfen auf${SPACE}jeder${SPACE}Website`, MEASURES.widths.besideInterpreter)}${terms(RULES)}
${area(color('blue.800'), { ...MEASURES.interpreter, y: 0, h: MEASURES.captions })}
${words('Platz für das Bild der Person, die in Gebärdensprache dolmetscht', { x: MEASURES.interpreter.x + 32, y: 190, w: WIDTH - MEASURES.interpreter.x - 64, size: SIZE.label, line: 1.35, color: color('neutral.0') })}${footer(11)}`,
    ),

    closing('closing'),
  ]
}

/**
 * Three slides as they look once somebody has given the talk: without the places that a template keeps free for a name,
 * for addresses and for the person who interprets into sign language. The page of the Carousel shows them.
 */
export function finishedTalk() {
  const { page, title, closing } = kinds('light')
  return [
    title('talk-title', ['Inklusion', 'beginnt online'], 'Wofür wir stehen', SIZE.huge, ''),
    slide(
      'talk-rules',
      page,
      `${kicker(part(3))}${heading(`Vier Regeln helfen auf${SPACE}jeder${SPACE}Website`)}${terms(RULES)}${footer(11)}`,
    ),
    closing('talk-closing', ''),
  ]
}

/** What only these slides need: the phone, and links. */
export const STYLES = `
.phone { position: absolute; left: 130px; top: 150px; width: 700px; height: 1200px; border: 18px solid; border-radius: 92px; overflow: hidden; }
.half { position: absolute; inset: 0; }
.screen { position: absolute; left: 60px; top: 96px; width: 570px; font-size: 60px; line-height: 1.3; }
.screen-message { font-size: 108px; font-weight: 700; line-height: 1.06; letter-spacing: -.022em; margin-top: 28px; }
.divide { position: absolute; left: calc(50% - 3px); top: 0; width: 6px; height: 100%; }
.ratio { position: absolute; top: 66px; text-align: center; font-size: 48px; font-weight: 700; line-height: 58px; }
.link { text-decoration: underline; text-decoration-thickness: .06em; text-underline-offset: .14em; }`
