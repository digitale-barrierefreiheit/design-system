/**
 * The plan of a room on the page docs/digital/vortraege.md: seven places, each with a number, and a key beside it. It is
 * drawn in the page itself, so that its lines and words follow light and dark mode, more contrast and contrast themes
 * (`.room-plan` in docs/.vitepress/theme/manual.css).
 *
 * All numbers are centimeters. The slide is 240 wide, so 135 high, and the last row sits at five of these heights: 675.
 *
 *   node scripts/slides/room-plan.mjs     writes the plan into the page, in the place of the one that stands there
 *
 * tests/unit/slides.spec.ts compares both.
 *
 * @module
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

/** The rows of chairs, and the middle of every chair left and right of the aisle. */
const ROWS = [315, 405, 495, 585, 675]
const LEFT = [170, 230, 290, 350, 410]
const RIGHT = [590, 650, 710, 770, 830]
/** The middle of both persons in front, and how far they stand from the front wall. */
const SPEAKER = 80
const INTERPRETER = 280
const FRONT = 92
/** The box of the drawing: the room and a little more, so that no line of its walls is cut off. */
const BOX = { x: -10, y: -10, w: 1020, h: 800 }

/** What the numbers mean, in the words of the list below the plan. */
export const KEY = [
  'Du',
  'Person, die dolmetscht',
  'Folie',
  'Text zum Mitlesen',
  'Freie Plätze (ausgefüllt)',
  'Höranlage (gestrichelte Linie)',
  'Letzte Reihe',
]
/** What stands at the front wall has its number above that wall, everything else in the room. */
const ABOVE = [
  [1, SPEAKER],
  [2, INTERPRETER],
  [3, 500],
  [4, 795],
]
const INSIDE = [
  [5, 500, ROWS[0]],
  [6, 90, 540],
  [7, 955, ROWS[4]],
]
const NAME = 'Raum von oben: vorn zwei Personen, Folie und Text, dahinter fünf Sitzreihen'
const CAPTION =
  'Beispiel für einen Raum, von oben gesehen. Was du an den sieben Stellen tust, steht danach in der Liste.'

/** A chair from above, straight in front and round at its back. */
const chair = (x, y) => `M${x - 25} ${y - 25}h50v26a25 24 0 0 1-50 0z`
const chairs = (row, places) => places.map((x) => chair(x, row)).join('')
/** Shoulders and head from above. The head stands out of the shoulders, or it looks like an eye. */
const person = (x) =>
  `<ellipse class="room-plan-solid" cx="${x}" cy="${FRONT}" rx="36" ry="14"/><circle class="room-plan-head" cx="${x}" cy="${FRONT}" r="20"/>`
/** Both hands in front of the body, for signing. */
const hands = (x) =>
  `<path class="room-plan-arms" d="M${x - 30} ${FRONT + 4}q-8 26 14 34M${x + 30} ${FRONT + 4}q8 26-14 34"/>`
/** The line from a person to the number above the wall. */
const toNumber = (x) => `M${x} ${BOX.y}V${FRONT - 24}`

const percent = (share) => `${Math.round(share * 1000) / 10}%`
const start = (x) => `inset-inline-start: ${percent((x - BOX.x) / BOX.w)}`
const number = (n, place, style) =>
  `<span class="room-plan-number ${place}" style="${style}">${n}</span>`

/** The figure with the plan, its key and its caption. */
export function roomPlan() {
  const free = chairs(ROWS[0], [...LEFT, ...RIGHT.slice(2)])
  const others = ROWS.slice(1)
    .map((row) => chairs(row, [...LEFT, ...RIGHT]))
    .join('')
  const drawing = [
    `<svg viewBox="${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}" width="${BOX.w}" height="${BOX.h}" focusable="false">`,
    '<rect class="room-plan-wall" width="1000" height="780"/>',
    '<rect class="room-plan-loop" x="90" y="196" width="820" height="526" rx="40"/>',
    '<path class="room-plan-solid" d="M380 2h240v22h-240zM720 2h150v22h-150z"/>',
    person(SPEAKER) + hands(INTERPRETER) + person(INTERPRETER),
    `<path class="room-plan-line" d="${toNumber(SPEAKER)}${toNumber(INTERPRETER)}${others}M955 4v671M935 4h40"/>`,
    `<path class="room-plan-free" d="${free}"/>`,
    '<rect class="room-plan-space" x="565" y="236" width="95" height="130"/>',
    '</svg>',
    ...ABOVE.map(([n, x]) => number(n, 'room-plan-number-front', start(x))),
    ...INSIDE.map(([n, x, y]) =>
      number(
        n,
        'room-plan-number-inside',
        `${start(x)}; inset-block-start: ${percent((y - BOX.y) / BOX.h)}`,
      ),
    ),
  ].join('')
  const key = KEY.map(
    (words, i) =>
      `<span class="room-plan-entry"><span class="room-plan-number">${i + 1}</span><span>${words}</span></span>`,
  ).join('')
  return `<figure class="example"><div class="example-stage"><div class="room-plan" role="img" aria-label="${NAME}"><div class="room-plan-room" aria-hidden="true">${drawing}</div><div class="room-plan-key" aria-hidden="true">${key}</div></div></div><figcaption class="example-caption">${CAPTION}</figcaption></figure>`
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const page = new URL('../../docs/digital/vortraege.md', import.meta.url)
  const text = readFileSync(page, 'utf8')
  const lines = text.split('\n')
  const places = lines.flatMap((line, i) => (line.includes('class="room-plan"') ? [i] : []))
  if (places.length !== 1) throw new Error(`The page has ${places.length} plans`)
  lines[places[0]] = roomPlan()
  writeFileSync(page, lines.join('\n'))
}
