/**
 * The association: its members, how they decide, their meetings and papers, and money.
 *
 * @module
 */
import { HANDS, holding, writing } from '../hands.mjs'
import {
  c,
  circle,
  inside,
  line,
  lined,
  lines,
  move,
  path,
  picture,
  point,
  put,
  rect,
  shadow,
  stripe,
  thing,
  turn,
} from '../kit.mjs'
import { onTable, seated } from '../people.mjs'
import { button, cup, pen, phone, sheet } from '../things.mjs'
import { word } from '../words.mjs'

/**
 * A round table with nine chairs, like the nine segments of our ring. One of them is free, and yellow.
 *
 * @param seats - The angle of each chair around the table.
 * @param free - Which chair is free, counted from 0.
 * @param things - Whether something lies on the table.
 * @param accent - The color of the free chair.
 */
export function roundTable({
  shade = c.blue700,
  chair = c.blue900,
  x = 800,
  y = 450,
  s = 0.9,
  seats = [14, 54, 93, 132, 171, 210, 254, 298, 336],
  free = 1,
  tyre = c.blue900,
  tops = {},
  things = true,
  accent = c.yellow,
} = {}) {
  const guests = [
    { hair: c.ink, strand: c.gray600, top: c.blue100, hand: c.blue800 },
    {},
    { hair: c.gray300, strand: c.gray600, top: c.blue800, hand: c.blue400 },
    { hair: c.blue900, top: c.white, wears: 'curls', hand: c.blue600 },
    { hair: c.black, strand: c.gray600, top: c.blue200, wears: 'bun', hand: c.blue800 },
    { hair: c.white, strand: c.blue300, top: c.blue800, wears: 'scarf', hand: c.blue400 },
    { hair: c.gray600, strand: c.gray300, top: c.white, wheels: { tyre }, hand: c.blue400 },
    { hair: c.ink, top: c.blue300, wears: 'pony', hand: c.blue600 },
    { hair: c.gray200, strand: c.gray400, top: c.blue900, hand: c.blue400 },
  ]
  const back = (a, dx, f) =>
    turn(
      ...point(x + dx, y + dx, 436 * s, a),
      a,
      rect(-88 * s, -17 * s, 176 * s, 34 * s, 17 * s, f),
    )
  const chairs = seats
    .map((a, i) => {
      if (i === free) {
        const [sx, sy] = point(x, y, 344 * s, a),
          seat = (f) => rect(-80 * s, -60 * s, 160 * s, 120 * s, 30 * s, f)
        return (
          put(sx, sy, a, seat, seat(accent), shade) +
          shadow(back(a, 16, shade)) +
          thing(back(a, 0, accent))
        )
      }
      return chair && !guests[i].wheels ? shadow(back(a, 16, shade)) + thing(back(a, 0, chair)) : ''
    })
    .join('')
  const table =
      shadow(circle(x + 18, y + 18, 262 * s, shade)) +
      circle(x, y, 262 * s, c.blue100) +
      circle(x, y, 246 * s, c.blue75),
    k = c.blue300
  const onIt = things
    ? sheet(
        x - 86 * s,
        y - 34 * s,
        124 * s,
        166 * s,
        -24,
        lines(
          20 * s,
          26 * s,
          [84, 84, 62, 84, 48].map((v) => v * s),
          10 * s,
          14 * s,
          k,
        ),
        k,
        { far: 8 },
      ) +
      cup(x + 96 * s, y + 104 * s, 32 * s, c.blue600, k, 140, 8) +
      phone(
        x + 88 * s,
        y - 72 * s,
        134 * s,
        18,
        rect(0, 0, 440, 936, 0, c.blue800) + lines(60, 160, [320, 240, 300], 56, 60, k),
        k,
        { far: 8 },
      ) +
      cup(x - 62 * s, y + 126 * s, 30 * s, c.blue400, k, -70, 8)
    : ''
  const everybody = (draw) =>
    seats
      .map((a, i) =>
        i === free
          ? ''
          : draw(...point(x, y, 352 * s, a), s, a, {
              ...guests[i],
              ...(tops[i] && { top: tops[i] }),
            }),
      )
      .join('')
  return picture(
    c.blue500,
    everybody((...who) => seated(...who, shade, { person: false })) +
      chairs +
      table +
      inside(
        'top',
        `<circle cx="${x}" cy="${y}" r="${262 * s}"/>`,
        everybody((sx, sy, ss, a) => onTable(sx, sy, ss, a, k)),
      ) +
      onIt +
      everybody((...who) => seated(...who, shade, { floor: false })),
  )
}

/**
 * A vote. Every hand holds up the same card, because every vote counts as much as the next. Yellow is the sleeve of
 * one of them, never a card: that would look like the caution of a referee.
 *
 * @param accent - The color of that sleeve.
 */
export function vote({ accent = c.yellow } = {}) {
  const w = 262,
    h = 340,
    shape = (f) => rect(-w / 2, -h, w, h, 20, f),
    card = shape(c.white) + word(-14, -118, 236, '1', c.blue800, { weight: 800, anchor: 'middle' })
  const vote = (x, y, a, who, more) =>
      holding(x, y, 1.02, a, who, card, shape, c.blue700, { drop: 22, ...more }),
    left = { left: true }
  return picture(
    c.blue500,
    vote(170, 600, -13, { skin: c.blue300, fold: c.blue500, cuff: c.white, sleeve: c.blue800 }) +
      vote(
        1450,
        590,
        12,
        { skin: c.gray200, fold: c.gray400, cuff: c.blue900, sleeve: c.blue200 },
        left,
      ) +
      vote(480, 420, -6, { skin: c.blue800, fold: c.blue400, cuff: c.white, sleeve: accent }) +
      vote(
        1130,
        450,
        8,
        { skin: c.blue100, fold: c.blue400, cuff: c.blue300, sleeve: c.blue900 },
        left,
      ) +
      vote(810, 540, 1, { skin: c.blue900, fold: c.blue400, cuff: c.blue800, sleeve: c.white }),
  )
}

/** A topic for the assembly: somebody writes it down. */
export function myTopic() {
  const page =
    word(84, 176, 112, 'Mein Thema', c.blue900, { weight: 800 }) +
    rect(84, 214, 740, 8, 4, c.blue300) +
    lines(84, 286, [740, 640, 560], 30, 58, c.blue800)
  return picture(
    c.blue400,
    sheet(700, 629, 940, 1060, -5, '', c.blue500, { fill: c.blue100, r: 8, far: 22 }) +
      sheet(660, 604, 940, 1060, 4, page, c.blue500, { r: 8, far: 22 }) +
      cup(1420, 170, 118, c.blue700, c.blue500, 150, 24) +
      writing(
        838,
        566,
        1.36,
        -8,
        { ...HANDS.dark, sleeve: c.white, cuff: c.blue200 },
        c.yellow,
        c.blue500,
        {
          line: c.ink,
          drop: 24,
        },
      ),
  )
}

/**
 * A calendar with one month, for any date: somebody points at the day that counts. The hand has another color than the
 * days below it.
 */
export function calendar() {
  const W = 1230
  const H = 930
  /** The place of a day: seven columns, a row for each week. */
  const at = (i) => [44 + (i % 7) * 163.5, 262 + Math.floor(i / 7) * 122]
  const cell = (i, f, r = 14) => rect(...at(i), 150, 108, r, f)
  const middle = { weight: 700, anchor: 'middle' }
  /** The month begins on a Thursday, and its 14th day, a Wednesday, is the one that counts. */
  const first = 3
  const marked = first + 13
  const days = Array.from({ length: 30 }, (_, d) => {
    const [x, y] = at(first + d)
    const free = (first + d) % 7 > 4
    return (
      (first + d === marked
        ? lined((f) => cell(marked, f), 10)
        : cell(first + d, free ? c.blue75 : c.blue100)) +
      word(x + 75, y + 74, 56, d + 1, first + d === marked ? c.ink : c.blue800, middle)
    )
  }).join('')
  const front =
    rect(0, 0, W, 132, 8, c.blue700) +
    rect(0, 60, W, 72, 0, c.blue700) +
    word(W / 2, 106, 60, 'Termine', c.white, middle) +
    ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
      .map((day, i) => word(at(i)[0] + 75, 218, 44, day, c.blue700, middle))
      .join('') +
    days
  const rings = Array.from(
    { length: 11 },
    (_, i) =>
      rect(70 + i * 107, -40, 22, 76, 11, c.blue900) + circle(81 + i * 107, 26, 15, c.blue900),
  ).join('')
  return picture(
    c.blue200,
    sheet(806, 595, W, H, -5, front + rings, c.blue400, { far: 26, r: 8 }) +
      writing(
        724,
        695,
        1.16,
        -10,
        { ...HANDS.light, skin: c.blue500, fold: c.blue200 },
        c.white,
        c.blue400,
        {
          line: c.blue900,
          drop: 24,
        },
      ),
  )
}

/** A folder with our statutes and an application, and the flag that shows where to sign. */
export function papers() {
  const shade = c.blue700
  const rules =
    word(64, 128, 66, 'Satzung', c.blue900, { weight: 700 }) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          word(64, 226 + i * 150, 44, `§ ${i + 1}`, c.blue700, { weight: 700 }) +
          lines(160, 196 + i * 150, [380, 400, 300], 16, 18, c.gray400),
      )
      .join('')
  const form =
    word(56, 118, 54, 'Antrag', c.blue900, { weight: 700 }) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          stripe(56, 160 + i * 104, 130, 14, c.gray400) +
          rect(56, 186 + i * 104, 400, 54, 0, 'none', `stroke="${c.blue500}" stroke-width="5"`),
      )
      .join('') +
    rect(56, 640, 300, 6, 0, c.ink) +
    stripe(56, 662, 150, 12, c.gray400)
  const folder = put(
    700,
    500,
    -5,
    (f) => rect(-560, -390, 1120, 860, 26, f) + rect(-560, -450, 330, 110, 26, f),
    rect(-560, -450, 330, 110, 26, c.blue400) +
      rect(-560, -390, 1120, 860, 26, c.blue400) +
      rect(-6, -390, 12, 860, 0, c.blue500),
    c.blue700,
    24,
  )
  // The flag that shows where somebody has to sign.
  const flag = (f) => path('M0 0L58 -48H300A8 8 0 0 1 308 -40V40A8 8 0 0 1 300 48H58Z', f),
    here = turn(
      1016,
      530,
      6,
      turn(112, 246, -4, shadow(move(10, 10, flag(shade))) + lined(flag, 9)),
    )
  const clip = turn(
    1118,
    178,
    9,
    line('M-18 -30V40A26 26 0 0 0 34 40V-74A18 18 0 0 0 -2 -74V-34', c.blue900, 10),
  )
  return picture(
    c.blue600,
    folder +
      sheet(1010, 590, 520, 900, 6, form, shade, { far: 14 }) +
      clip +
      here +
      sheet(436, 580, 590, 920, -9, rules, shade, { far: 14 }) +
      pen(1420, 360, 520, 74, c.blue800, shade),
  )
}

/** Money on a phone beside the cash that stays. */
export function money() {
  const shade = c.blue700,
    coin = (x, y, r, ground, rim, ink, a = 0, size = r * 1.25) =>
      put(
        x,
        y,
        a,
        (f) => circle(0, 0, r, f),
        circle(0, 0, r, rim) +
          circle(0, 0, r * 0.84, ground) +
          word(0, size * 0.36, size, '€', ink, { weight: 700, anchor: 'middle' }),
        shade,
        18,
      )
  const screen =
    rect(0, 0, 440, 936, 0, c.blue900) +
    stripe(60, 110, 200, 34, c.blue100) +
    lines(60, 172, [300, 230], 16, 18, c.blue400) +
    circle(220, 434, 158, c.ink) +
    circle(220, 420, 158, c.yellow) +
    circle(220, 420, 130, 'none', `stroke="${c.ink}" stroke-width="8"`) +
    word(220, 486, 190, '€', c.ink, { weight: 800, anchor: 'middle' }) +
    button(60, 690, 320, 96, c.blue400) +
    stripe(120, 728, 200, 20, c.blue900)
  const note = put(
    1180,
    614,
    -14,
    (f) => rect(-330, -170, 660, 340, 10, f),
    rect(-330, -170, 660, 340, 10, c.blue200) +
      rect(-300, -140, 600, 280, 6, c.blue100) +
      circle(150, 0, 92, c.blue300) +
      word(-270, 20, 120, '20', c.blue700, { weight: 800 }) +
      lines(-270, 60, [180, 130], 16, 18, c.blue400),
    shade,
    18,
  )
  return picture(
    c.blue600,
    note +
      coin(1010, 250, 150, c.gray100, c.gray300, c.blue800, -8) +
      coin(1310, 330, 116, c.blue75, c.blue300, c.blue800, 12) +
      coin(1100, 440, 92, c.white, c.gray400, c.blue800, 20) +
      phone(560, 450, 780, -8, screen, shade, { far: 28 }),
  )
}
