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
  rings: {
    title: { d: 580, cx: 250, cy: 332 },
    section: { d: 450, cx: 269, cy: 280 },
    quotation: { d: 400, cx: 244, cy: 231 },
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
  stripe: { w: 34, h: 12, y: 42 },
  steps: { w: MARGIN + span(8), h: 20, y: 276 },
  sides: { w: 408, gap: 48 },
  interpreter: { x: 630, w: 330 },
  logo: { y: 94, w: 192 },
  table: { w: span(8), row: 33 },
}
const SIZE = MEASURES.size
const AT = MEASURES.places
const FROM = MEASURES.begin

/** The baseline of a line of Inter, counted from the top of its box: what stands side by side shares it. */
const baseline = (size, line) => size * ((line - 1.21) / 2 + 0.96875)

// What the slides say ---------------------------------------------------------------------------------------------

const NAME = 'Digitale Barrierefreiheit e.V.'
const PARTS = ['Wo Barrieren stehen', 'Wen Barrieren treffen', 'Was dagegen hilft']
/** WebAIM (2026): The WebAIM Million. */
const ERRORS = [
  ['Zu wenig Kontrast', 83.9],
  ['Bild ohne Alternativtext', 53.1],
  ['Feld ohne Beschriftung', 51],
  ['Leerer Link', 46.3],
  ['Leerer Button', 30.6],
  ['Sprache nicht angegeben', 13.5],
]
const TASKS = [
  ['Aufklären', 'Barrieren sichtbar machen'],
  ['Vernetzen', 'Menschen zusammenbringen'],
  ['Beraten', 'unabhängig und gemeinnützig'],
  ['Verändern', 'Übersehenes zum Thema machen'],
]
const RULES = [
  ['Kontrast', 'Text gut lesbar'],
  ['Tastatur', 'alles erreichbar'],
  ['Untertitel', 'für jedes Video'],
  ['Sprache', 'kurze Sätze'],
]
/** How many slides the talk has. */
export const TOTAL = 13
const part = (n) => `Teil ${n}: ${PARTS[n - 1]}`

// What slides have in common --------------------------------------------------------------------------------------

const slideNumber = (n) =>
  words(`${n} von ${TOTAL}`, {
    x: MARGIN,
    y: AT.footer,
    size: SIZE.small,
    line: 1.21,
    color: 'muted',
  })
const footer = (n) =>
  `<div class="footer">${slideNumber(n)}${words(NAME, { x: MARGIN + 104, y: AT.footer, size: SIZE.small, line: 1.21, color: 'muted' })}</div>`
/** At a new part the ring reaches down to the name of the association, so only the number stands below it. */
const footerBesideRing = (n) => `<div class="footer">${slideNumber(n)}</div>`
/** The part of the talk to which a slide belongs, above its title. */
const kicker = (text, w) =>
  `${stripe('var(--mark)', MEASURES.stripe)}${words(text, { x: MARGIN, y: AT.part, w, size: SIZE.small, line: 1.21, color: 'muted' })}`
const heading = (text, w = span(12)) =>
  words(text, {
    x: MARGIN,
    y: AT.title,
    w,
    size: SIZE.title,
    line: 1.12,
    bold: true,
    color: 'head',
    tag: 'h1',
  })
const source = (text) =>
  words(text, { x: MARGIN, y: AT.source, w: span(12), size: SIZE.small, line: 1.3, color: 'muted' })
/** Terms in bold, each with its colon and, behind a tab, its explanation. */
const terms = (rows) =>
  rows
    .map(([term, explanation], i) => {
      const line = { y: AT.body + i * 58, size: SIZE.body, line: 1.5 }
      return (
        words(`<b style="color:var(--head)">${term}:</b>`, { x: MARGIN, ...line }) +
        words(explanation, { x: FROM.explanation, ...line })
      )
    })
    .join('')
/** Large words that end at a lower edge and grow upwards. */
const grown = (lines, { x, end, size, line = 1.02, ...more }) =>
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
const link = (text) => `<span class="link">${text}</span>`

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

/**
 * All slides of the talk in one set of colors, with the longer variants of its title and of a quotation, and with the
 * rings for two, three and four parts.
 *
 * @param mode - `light` or `dark`; the ids of the dark ones end with `-dark`.
 */
export function layouts(mode) {
  const { page, stage } = sets[mode]
  const id = (name) => (mode === 'dark' ? name + '-dark' : name)
  const { quiet, voice, mark } = stage

  const openRing = ring({
    ...MEASURES.rings.title,
    fills: [quiet, quiet, quiet, voice, voice, quiet, quiet, quiet, mark],
  })
  const title = (name, lines, subtitle, size) =>
    slide(
      id(name),
      stage,
      `${openRing}
${words(NAME, { x: FROM.beside, y: AT.association, size: SIZE.label, line: 1.25, bold: true, track: 0 })}
${grown(lines, { x: FROM.title, end: AT.talkEnd, size })}
${words(subtitle, { x: FROM.title, y: AT.subtitle, w: RIGHT - FROM.title, size: SIZE.body, line: 1.21, color: 'muted' })}
${words(`<b>Vorname Nachname</b><br><span style="color:var(--muted)">Anlass, Ort, Datum<br>Folien:</span> ${link('Adresse')}`, { x: FROM.beside, y: AT.person, w: span(5), size: SIZE.label, line: 1.25 })}`,
    )

  const section = (name, now, of, n) =>
    slide(
      id(name),
      stage,
      `${ring({ ...MEASURES.rings.section, fills: counted(now, of, stage) })}
${words(String(now), { x: 151, y: AT.sectionBaseline - baseline(SIZE.number, 1), size: SIZE.number, line: 1, bold: true, track: -0.04 })}
${words(`von ${of} Teilen`, { x: 160, y: 292, size: SIZE.body, line: 1.21, color: 'muted' })}
${words(PARTS[now - 1], { x: FROM.words, y: AT.sectionBaseline - baseline(SIZE.large, 1.02), w: RIGHT - FROM.words, size: SIZE.large, line: 1.02, bold: true, tag: 'h1' })}${footerBesideRing(n)}`,
    )

  const speechBubble = ring({
    ...MEASURES.rings.quotation,
    fills: [quiet, quiet, quiet, voice, voice, quiet, quiet, quiet, quiet],
    foot: voice,
  })
  const quotation = (name, lines, origin, size, n) =>
    slide(
      id(name),
      stage,
      `${speechBubble}${grown(lines, { x: FROM.quotation, end: AT.quotationEnd, size, line: 1.04, hang: size * 0.465 })}
${words(origin, { x: MARGIN, y: AT.source, size: SIZE.body, line: 1.21, bold: true, track: 0 })}${footer(n)}`,
    )

  const label = { size: SIZE.label, line: 1.25, track: 0 }
  const bar = ([name, value], i) => {
    const place = { x: MARGIN + 308, y: AT.body + 2 + i * 38, w: value * 5.2, h: 25 }
    return `${words(name, { x: MARGIN, y: place.y - 2, w: 296, ...label, align: 'right' })}${area(i ? 'var(--bar)' : 'var(--head)', place)}${words(percent(value), { x: place.x + place.w + 10, y: place.y - 2, ...label, bold: i === 0, color: i ? 'text' : 'head' })}`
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
    `${area('var(--line)', { x, y: AT.body, w: MEASURES.sides.w, h: 2 })}${words(name, { x, y: AT.body + 18, w: MEASURES.sides.w, size: SIZE.body, line: 1.3, bold: true, color: 'head' })}${words(link(sample), { x, y: AT.body + 72, w: MEASURES.sides.w, size: SIZE.large, line: 1.24, color: 'link' })}`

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
      `${kicker(part(1), 400)}${heading(`Zu blasse Schrift können viele nicht${SPACE}lesen`, 390)}
${words('Links: zu wenig Kontrast<br>Rechts: genug Kontrast', { x: MARGIN, y: AT.bodyBesidePicture, w: 390, size: SIZE.body, line: 1.5 })}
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
<div class="free">${words(`6,2 <span style="font-size:${SIZE.large * 2}px;letter-spacing:-.022em">Millionen</span>`, { x: MARGIN - 9, y: AT.figure, size: SIZE.figure, line: 1, bold: true, track: -0.045, color: 'head', extra: 'white-space:nowrap' })}</div>
${fromBlueToYellow}
${words('Erwachsene in Deutschland können nur<br>eingeschränkt lesen und schreiben', { x: MARGIN, y: AT.sentence, w: span(12), size: SIZE.title, line: 1.12, bold: true, color: 'head', tag: 'h1' })}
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
      `${kicker(part(3), 560)}${heading(`Vier Regeln helfen auf${SPACE}jeder${SPACE}Website`, 560)}${terms(RULES)}
${area(color('blue.800'), { ...MEASURES.interpreter, y: 0, h: MEASURES.captions })}
${words('Platz für das Bild der Person, die in Gebärdensprache dolmetscht', { x: MEASURES.interpreter.x + 32, y: 190, w: WIDTH - MEASURES.interpreter.x - 64, size: SIZE.label, line: 1.35, color: color('neutral.0') })}${footer(11)}`,
    ),

    slide(
      id('closing'),
      stage,
      `${logo('logo_dark', { x: MARGIN, ...MEASURES.logo })}
${words('Teilhabe darf nicht<br>an einem Bildschirm<br>scheitern', { x: FROM.words, y: 88, w: RIGHT - FROM.words, size: SIZE.large, line: 1.08, bold: true, tag: 'h1' })}
${words(`<b>${NAME}</b><br>${link('digitale-barrierefreiheit.org')}<br>${link('verein@digitale-barrierefreiheit.org')}`, { x: FROM.words, y: 296, w: RIGHT - FROM.words, size: SIZE.body, line: 1.3 })}
${words(`<span style="color:var(--muted)">Folien:</span> ${link('Adresse')}`, { x: FROM.words, y: 428, w: RIGHT - FROM.words, size: SIZE.label, line: 1.3 })}`,
    ),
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
