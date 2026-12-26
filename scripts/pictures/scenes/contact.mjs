/**
 * How people reach us, and where words come from.
 *
 * @module
 */
import {
  c,
  circle,
  inside,
  line,
  lined,
  lines,
  path,
  picture,
  put,
  rect,
  shadow,
  stripe,
  turn,
} from '../kit.mjs'
import {
  app,
  button,
  focus,
  glasses,
  pen,
  phone,
  printed,
  sheet,
  tablet,
  tick,
} from '../things.mjs'
import { word } from '../words.mjs'
import { roundTable, vote } from './association.mjs'

/** A telephone and a letter. The ground is that of our calm band, so that both lie on the page itself. */
export function contact() {
  const shade = c.blue500,
    key = (i) =>
      rect(-6 + (i % 3) * 118, -96 + Math.floor(i / 3) * 92, 96, 72, 16, c.white) +
      word(42 + (i % 3) * 118, -44 + Math.floor(i / 3) * 92, 44, '123456789*0#'[i], c.blue900, {
        weight: 600,
        anchor: 'middle',
      })
  // A cord in loops, from the end of the receiver to the side of the telephone.
  const loops = Array.from({ length: 205 }, (_, i) => {
    const t = i / 240,
      q = t * 9 * 2 * Math.PI,
      x = -212 + 300 * t - 25 * Math.sin(q),
      y =
        300 +
        36 * Math.min(1, t * 12) +
        70 * Math.sin(Math.PI * Math.min(1, t * 1.12)) -
        78 * t ** 3 +
        25 * Math.cos(q)
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join('')
  const base = (f) => rect(-330, -330, 720, 640, 56, f),
    hand = (f) => rect(-292, -372, 168, 724, 74, f),
    cord = (f) =>
      `<path d="${loops}" fill="none" stroke="${f}" stroke-width="12" stroke-linejoin="round"/>`
  const tel =
    shadow(turn(516, 443, -8, base(shade)) + turn(506, 433, -8, hand(shade) + cord(shade))) +
    turn(
      490,
      417,
      -8,
      cord(c.blue800) +
        base(c.blue600) +
        rect(-6, -270, 332, 134, 18, c.blue800) +
        lines(26, -236, [200, 250], 24, 22, c.blue300) +
        Array.from({ length: 12 }, (_, i) => key(i)).join('') +
        inside('telephone', base(c.black), turn(0, 0, 8, turn(16, 16, -8, hand(c.blue700)))) +
        hand(c.blue800) +
        rect(-270, -346, 124, 190, 54, c.blue900) +
        rect(-270, 136, 124, 190, 54, c.blue900),
    )
  const letter = put(
    1118,
    530,
    9,
    (f) => rect(-310, -210, 620, 420, 10, f),
    rect(-310, -210, 620, 420, 10, c.white) +
      lined((f) => rect(178, -176, 100, 124, 6, f), 7) +
      stripe(194, -124, 68, 20, c.ink) +
      lines(-20, 20, [250, 290, 210], 20, 26, c.gray400) +
      lines(-272, -172, [150, 120], 12, 14, c.blue400),
    shade,
    24,
  )
  return picture(c.blue75, letter + tel)
}

/** Where people report a barrier: the end of a website, its link in the focus, and a message on the phone. */
export function reportBarrier() {
  const shade = c.blue500,
    w = 1080,
    h = 800,
    small = (y, t) => word(64, y, 50, t, c.blue100, { weight: 600 })
  const page =
    rect(0, 0, w, h, 0, c.white) +
    stripe(64, 70, 330, 40, c.blue900) +
    lines(64, 146, [420, 380, 400, 260], 18, 22, c.gray400) +
    printed(
      'photo',
      632,
      106,
      384,
      192,
      8,
      roundTable({ s: 0.8, things: false, accent: c.blue300 }),
    ) +
    rect(0, 366, w, h - 366, 0, c.blue800) +
    small(478, 'Kontakt') +
    small(570, 'Impressum') +
    small(662, 'Datenschutz') +
    focus(474, 424, 540, 118, 20, c.yellow, c.blue800) +
    word(744, 505, 66, 'Barriere melden', c.white, { weight: 700, anchor: 'middle' }) +
    rect(500, 519, 488, 6, 0, c.white) +
    stripe(474, 606, 300, 20, c.blue400) +
    stripe(474, 646, 210, 20, c.blue400)
  const mail =
    rect(0, 0, 440, 936, 0, c.white) +
    rect(0, 0, 440, 150, 0, c.blue600) +
    `<g transform="translate(40 34) scale(.42)">${app.mail(c.white, c.blue600)}</g>` +
    stripe(150, 64, 220, 30, c.white) +
    stripe(48, 200, 180, 24, c.gray400) +
    rect(48, 252, 344, 5, 0, c.gray300) +
    stripe(48, 290, 250, 24, c.gray400) +
    rect(48, 342, 344, 5, 0, c.gray300) +
    lines(48, 396, [344, 300, 344, 220], 22, 28, c.blue900) +
    rect(280, 535, 14, 44, 0, c.ink) +
    button(206, 716, 186, 92, c.blue800) +
    stripe(249, 750, 100, 24, c.white)
  return picture(
    c.blue300,
    tablet(649, 374, w, h, -5, page, shade) + phone(1351, 478, 680, 8, mail, shade, { far: 24 }),
  )
}

/** News: a paper, a phone that reads aloud, and a pair of yellow glasses (`where` they lie). */
export function newspaper(where = [790, 734]) {
  const shade = c.blue800,
    W = 760,
    H = 1010
  const front =
    rect(48, 44, 664, 10, 0, c.ink) +
    word(48, 150, 106, 'Nachrichten', c.blue900, { weight: 800 }) +
    rect(48, 180, 664, 4, 0, c.gray300) +
    stripe(48, 222, 600, 34, c.ink) +
    stripe(48, 286, 420, 34, c.ink) +
    printed('photo', 48, 350, 320, 180, 4, vote({ accent: c.blue600 })) +
    lines(396, 354, [316, 316, 290, 316, 316, 250, 316, 316, 200], 14, 13, c.gray400) +
    lines(
      48,
      564,
      [320, 320, 280, 320, 320, 320, 240, 320, 320, 320, 290, 320],
      14,
      13,
      c.gray400,
    ) +
    lines(396, 618, [316, 316, 316, 260, 316, 316, 316, 290, 316, 316], 14, 13, c.gray400)
  const paper = sheet(684, 611, W, H, -11, front, shade, { fill: c.white, r: 2, far: 22 }),
    under = sheet(748, 591, W, H, -4, '', shade, { fill: c.gray200, r: 2, far: 22 })
  const talk =
    rect(0, 0, 440, 936, 0, c.blue900) +
    lines(44, 120, [352, 300, 330], 30, 26, c.blue100) +
    [70, 150, 230, 120, 190, 90, 160, 60]
      .map((h, i) => rect(52 + i * 44, 560 - h / 2, 22, h, 11, c.blue400))
      .join('') +
    circle(220, 800, 58, c.blue100) +
    // It reads aloud right now, so its button says „Pause“.
    rect(198, 772, 16, 56, 3, c.blue900) +
    rect(226, 772, 16, 56, 3, c.blue900)
  return picture(
    c.blue700,
    under +
      paper +
      phone(1300, 452, 590, 14, talk, shade, { far: 20 }) +
      glasses(...where, 1.14, 10, c.yellow, shade, c.blue200, 0.55, c.ink),
  )
}

/** A program writes, a person checks. */
export function aiDraft() {
  const shade = c.blue700,
    screen =
      rect(0, 0, 440, 936, 0, c.blue900) +
      rect(40, 90, 250, 92, 40, c.blue400) +
      lines(78, 126, [170], 20, 20, c.blue900) +
      rect(40, 226, 360, 470, 44, c.blue100) +
      lined((f) => rect(76, 262, 132, 100, 24, f), 8) +
      word(142, 334, 66, 'KI', c.ink, { weight: 800, anchor: 'middle' }) +
      lines(76, 396, [288, 288, 240, 288, 180], 20, 24, c.blue600) +
      rect(272, 572, 14, 40, 0, c.ink) +
      rect(40, 786, 360, 90, 0, c.blue800) +
      stripe(78, 822, 180, 20, c.blue400)
  const front =
    stripe(60, 72, 330, 34, c.blue900) +
    lines(60, 142, [500, 500, 440], 16, 20, c.gray400) +
    lines(60, 278, [500, 470, 500, 300], 16, 20, c.gray400) +
    lines(60, 450, [500, 500, 380], 16, 20, c.gray400) +
    line('M214 324H436', c.blue700, 12) +
    line('M250 268C290 236 320 262 352 244S396 256 420 240', c.blue700, 10) +
    tick(500, 560, 110, c.blue600, 20)
  return picture(
    c.blue500,
    sheet(1080, 520, 640, 860, 6, front, shade, { far: 22 }) +
      phone(520, 450, 780, -8, screen, shade, { far: 28 }) +
      pen(1521, 491, 520, 130, c.blue800, shade),
  )
}
