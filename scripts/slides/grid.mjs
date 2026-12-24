/**
 * The grid of a slide with contents: twelve columns, the margin, every kind of text where it stands on a real slide and
 * in its own size, and the eighth of the height that captions may cover. Its measures come from layouts.mjs.
 *
 * @module
 */
import {
  area,
  CAPTIONS,
  color,
  column,
  COLUMN,
  GUTTER,
  HEIGHT,
  MARGIN,
  RIGHT,
  sets,
  slide,
  SPACE,
  span,
  THIN,
  WIDTH,
  words,
} from './kit.mjs'
import { MEASURES, TOTAL } from './layouts.mjs'

const SIZE = MEASURES.size
const AT = MEASURES.places
const points = (n) => `${String(n).replace('.', ',')}${THIN}pt`
const small = { size: SIZE.small, line: 1.21 }

/** A line at the upper edge of a field, and at its right end the distance from the top of the slide. */
const edge = (y) => area(color('blue.500'), { x: MARGIN, y: y - 0.75, w: span(12), h: 1.5 })
const from = (y, shift = 0) =>
  words(`ab ${points(y)}`, {
    x: RIGHT - 120,
    y: y + shift,
    w: 120,
    ...small,
    color: 'muted',
    align: 'right',
  })
/** A line with a stop at both ends, as long as what it measures. */
const width = (x, y, w) =>
  `<svg class="abs" style="left:${x * 2}px;top:${y * 2 - 14}px" width="${w * 2}" height="28" viewBox="0 0 ${w * 2} 28" aria-hidden="true"><path d="M2 14H${w * 2 - 2}M2 2V26M${w * 2 - 2} 2V26" stroke="${color('blue.800')}" stroke-width="4" fill="none"/></svg>`

export const grid = slide(
  'grid',
  sets.light.page,
  `
${Array.from({ length: MEASURES.columns }, (_, i) => area(color('blue.100'), { x: column(i + 1), y: 0, w: COLUMN, h: CAPTIONS })).join('')}
${area(color('neutral.200'), { x: 0, y: CAPTIONS, w: WIDTH, h: HEIGHT - CAPTIONS })}
<i class="area" style="inset:0;box-shadow:inset 0 0 0 3px ${color('neutral.400')}"></i>
${[AT.part, AT.title, AT.body, AT.source, AT.footer].map(edge).join('')}
${words(`Teil des Vortrags: ${points(SIZE.small)}`, { x: MARGIN, y: AT.part, ...small, color: 'muted' })}${from(AT.part)}
${words(`Titel: ein ganzer Satz mit${SPACE}höchstens zwei${SPACE}Zeilen, ${points(SIZE.title)}`, { x: MARGIN, y: AT.title, w: 700, size: SIZE.title, line: 1.12, bold: true, color: 'head' })}${from(AT.title, 3)}
${words(`Inhalt: höchstens fünf Zeilen, ${points(SIZE.body)}`, { x: MARGIN, y: AT.body, size: SIZE.body, line: 1.5 })}${from(AT.body, 9)}
${words(`Namen und Werte in einem Diagramm: ${points(SIZE.label)}`, { x: MARGIN, y: AT.body + 52, size: SIZE.label, line: 1.25 })}
${width(0, 316, MARGIN)}${words(`Rand: ${points(MARGIN)}`, { x: MARGIN + 12, y: 304, ...small })}
${width(column(2) + COLUMN, 366, GUTTER)}${words(`Abstand der Spalten: ${points(GUTTER)}`, { x: column(3) + 12, y: 354, ...small })}
${words(`Quelle: ${points(SIZE.small)}`, { x: MARGIN, y: AT.source, ...small, line: 1.3, color: 'muted' })}${from(AT.source, 1)}
<div class="footer">${words(`3 von ${TOTAL}`, { x: MARGIN, y: AT.footer, ...small, color: 'muted' })}${words(`Platz für Untertitel, wenn sie auf${SPACE}der${SPACE}Folie liegen`, { x: MARGIN + 104, y: AT.footer, ...small })}${from(AT.footer)}</div>`,
)
