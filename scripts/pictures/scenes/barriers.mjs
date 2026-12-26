/**
 * Barriers on websites and in apps, how people find them, and what helps.
 *
 * @module
 */
import { HANDS, pointing } from '../hands.mjs'
import {
  c,
  circle,
  darker,
  line,
  lines,
  move,
  only,
  path,
  picture,
  put,
  rect,
  stripe,
  turn,
} from '../kit.mjs'
import { button, cross, onPhone, parasol, phone, printed, tablet, tick } from '../things.mjs'
import { word } from '../words.mjs'
import { platform } from './everyday.mjs'

/**
 * The keyboard, close up, and a finger on the key that leads through every page. The rows and their keys are those of
 * a German keyboard.
 */
export function tabKey() {
  const u = 292,
    gap = 22,
    key = (x, y, w, inner = '', { fill = c.white, low = c.blue300 } = {}) => {
      const W = w * u - gap,
        H = u - gap
      return (
        rect(x, y, W, H, 34, low) +
        rect(x, y, W, H - 16, 34, fill) +
        `<g transform="translate(${x} ${y})">${inner}</g>`
      )
    }
  const row = (x, y, keys) => {
    let p = x,
      out = ''
    for (const [w, inner, look] of keys) {
      out += key(p, y, w, inner, look)
      p += w * u
    }
    return out
  }
  const letter = (t) => word(42, 122, 100, t, c.ink, { weight: 600 }),
    side = { fill: c.blue100, low: c.blue400 },
    up = line('M44 150L104 88L164 150H132V196H76V150Z', c.ink, 13),
    light_ = circle(66, 72, 14, c.blue500)
  const tab =
    word(42, 124, 104, 'Tab', c.ink, { weight: 700 }) +
    line(
      'M262 62H372M262 38V86M290 38L268 62L290 86M262 122H372M372 98V146M344 98L366 122L344 146',
      c.ink,
      11,
    )
  const keys =
    row(0, -u, [
      [1, letter('^'), side],
      [1, letter('1')],
      [1, letter('2')],
      [1, letter('3')],
      [1, letter('4')],
      [1, letter('5')],
    ]) +
    row(0, 0, [
      [1.5, tab, { fill: c.yellow, low: c.ink }],
      ...[...'QWERT'].map((k) => [1, letter(k)]),
    ]) +
    row(0, u, [
      [1.75, light_, side],
      ...[...'ASDF'].map((k) => [
        1,
        letter(k) + (k === 'F' ? rect(92, 206, 88, 12, 6, c.gray400) : ''),
      ]),
    ]) +
    row(0, 2 * u, [
      [1.25, up, side],
      [1, letter('&lt;')],
      ...[...'YXCV'].map((k) => [1, letter(k)]),
    ])
  const board = (f) => rect(-52, -u - 56, 2400, 5 * u, 60, f)
  return picture(
    c.blue500,
    put(236, 336, -9, board, board(c.blue900) + keys, c.blue700, 34) +
      pointing(548, 441, 2.55, -30, HANDS.blue, c.blue950, { drop: 26 }),
  )
}

/** A window at 400 percent: one word fills it, and nothing sticks out at its sides. A finger presses the plus key. */
export function zoom() {
  const shade = c.blue800,
    w = 1010,
    h = 860,
    page =
      rect(0, 0, w, h, 0, c.white) +
      rect(0, 0, w, 124, 0, c.blue800) +
      circle(66, 62, 24, c.blue300) +
      stripe(122, 46, 220, 32, c.blue100) +
      rect(w - 262, 26, 222, 74, 37, c.white) +
      word(w - 151, 80, 48, '400\u202F%', c.blue900, { weight: 700, anchor: 'middle' }) +
      word(48, 384, 234, 'Kontakt', c.blue900, { weight: 700 }) +
      stripe(60, 462, 860, 76, c.gray400) +
      stripe(60, 578, 700, 76, c.gray400) +
      stripe(60, 694, 810, 76, c.gray400)
  const cap = (x, y, a, sign, yellow) => {
    const top = (f) => rect(-128, -128, 256, 236, 38, f),
      low = (f) => rect(-128, -112, 256, 240, 38, f)
    return put(
      x,
      y,
      a,
      (f) => rect(-140, -140, 280, 280, 48, f),
      (yellow
        ? `<g stroke="${c.blue900}" stroke-width="22">${low(c.blue900)}${top(c.blue900)}</g>` +
          low(c.ink) +
          top(c.yellow)
        : low(c.blue300) + top(c.white)) + sign,
      shade,
      18,
    )
  }
  return picture(
    c.blue700,
    tablet(616, 546, w, h, -5, page, shade) +
      cap(1384, 190, -6, word(-88, -26, 88, 'Strg', c.ink, { weight: 700 }), false) +
      cap(1360, 540, 7, line('M-20 -90V22M-76 -34H36', c.ink, 26), true) +
      pointing(1398, 542, 1.95, -36, { ...HANDS.pale, sleeve: c.white, cuff: c.blue400 }, shade, {
        drop: 24,
        edge: 11,
      }),
  )
}

/** Headphones, and a finger that wipes over a phone from one thing to the next, while the phone reads aloud. */
export function readingAloud() {
  const shade = c.blue400,
    screen =
      rect(0, 0, 440, 936, 0, c.blue900) +
      stripe(64, 110, 200, 30, c.blue400) +
      [60, 120, 180, 90, 150]
        .map((q, i) => rect(64 + i * 44, 280 - q / 2, 22, q, 11, c.blue200))
        .join('') +
      lines(64, 430, [312, 280, 312, 200], 24, 30, c.blue400) +
      rect(28, 672, 384, 196, 26, 'none', `stroke="${c.yellow}" stroke-width="16"`) +
      stripe(64, 722, 300, 30, c.white) +
      stripe(64, 780, 190, 30, c.white)
  // Headphones that lie flat: a band and two cushions. A finger wipes over the phone, from one thing to the next.
  const band = (f, w = 58) =>
      `<path d="M-250 150V-40A250 250 0 0 1 250 -40V150" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`,
    ear = (x, f) => rect(x - 72, 70, 144, 270, 66, f)
  // The finger throws a shadow on the phone and, beside it, on the table.
  const place = [500, 450, 770, -9],
    finger = [598, 634, 1.8, -52, { ...HANDS.blue, sleeve: c.white, cuff: c.blue400 }],
    shadowOf = (f) => only('shadows', () => pointing(...finger, f, { drop: 22 }))
  return picture(
    c.blue200,
    put(
      1180,
      337,
      12,
      (f) => move(0, 0, band(f) + ear(-250, f) + ear(250, f), 0.92),
      move(
        0,
        0,
        band(c.blue800) +
          band(c.blue600, 18) +
          ear(-250, c.blue800) +
          ear(250, c.blue800) +
          rect(-292, 112, 84, 186, 40, c.blue600) +
          rect(208, 112, 84, 186, 40, c.blue600),
        0.92,
      ),
      shade,
      26,
    ) +
      phone(...place, screen, shade, { far: 26 }) +
      shadowOf(shade) +
      onPhone('finger', ...place, shadowOf(darker(c.blue900))) +
      only('things', () => pointing(...finger, shade)),
  )
}

/**
 * The same light lies on both screens, and only one of them can still be read. The parasol stands aside, or people
 * would think that its shade makes the difference.
 */
export function sunlight() {
  const shade = c.blue500
  const towel = put(
    640,
    520,
    -7,
    (f) => rect(-690, -330, 1380, 900, 12, f),
    rect(-690, -330, 1380, 900, 12, c.blue100) +
      rect(-690, -270, 1380, 60, 0, c.white) +
      rect(-690, 180, 1380, 60, 0, c.white),
    shade,
    18,
  )
  // A beam of light crosses both screens in one line: over the pale words, which vanish in it, and below the dark ones. `on` gives the points of a phone on its own screen.
  const on =
    (x, y, h, a) =>
    ([X, Y]) => {
      const w = h * 0.49,
        e = h * 0.022,
        q = (-a * Math.PI) / 180,
        [dx, dy] = [X - x, Y - y]
      return [
        ((dx * Math.cos(q) - dy * Math.sin(q) + w / 2 - e) * 440) / (w - 2 * e),
        ((dx * Math.sin(q) + dy * Math.cos(q) + h / 2 - e) * 936) / (h - 2 * e),
      ]
        .map((v) => v.toFixed(1))
        .join(' ')
    }
  const beam = (place) =>
    path(
      `M${[
        [0, 705],
        [1200, 145],
        [1200, 325],
        [0, 885],
      ]
        .map(place)
        .join('L')}Z`,
      c.blue100,
    )
  // What people look for on a beach: a cornet with three scoops.
  const ice = turn(
    206,
    528,
    58,
    path('M-44 0H44L0 128Z', c.blue200) +
      line('M-26 22L8 92M4 14L20 46M26 22L-8 92M-4 14L-20 46', c.blue500, 5) +
      circle(-24, -14, 34, c.white) +
      circle(25, -16, 34, c.blue300) +
      circle(0, -58, 34, c.blue100),
  )
  const left = [370, 535, 860, -11],
    right = [850, 555, 860, 5]
  const pale =
      rect(0, 0, 440, 936, 0, c.gray100) +
      stripe(48, 120, 230, 36, c.gray200) +
      lines(48, 200, [344, 300, 344, 260], 20, 26, c.gray200) +
      rect(48, 420, 344, 180, 20, c.gray200) +
      button(48, 662, 240, 92, c.gray200) +
      beam(on(...left)),
    clear =
      rect(0, 0, 440, 936, 0, c.white) +
      beam(on(...right)) +
      stripe(48, 120, 230, 36, c.blue900) +
      lines(48, 200, [344, 300, 344, 260], 20, 26, c.ink) +
      rect(48, 420, 344, 180, 20, c.blue600) +
      ice +
      button(48, 662, 240, 92, c.blue900, 8) +
      button(48, 662, 240, 92, c.yellow) +
      stripe(98, 696, 140, 24, c.ink)
  return picture(
    c.blue300,
    towel +
      phone(...left, pale, c.blue400, { far: 26 }) +
      phone(...right, clear, c.blue400, { far: 26 }) +
      parasol(1484, 62, 300, c.blue600, shade),
  )
}

/** A film in which a telephone rings: it says so in words. The remote control shows the key that takes the sound away. */
export function subtitles() {
  const shade = c.blue950,
    w = 1120,
    h = 690
  const face = (x, y, k, skin, top, hair) =>
    `<g transform="translate(${x} ${y}) scale(${k})">${path('M-84 104C-78 40 -48 22 0 22S78 40 84 104Z', top)}${hair(rect(-16, 0, 32, 36, 12, skin) + circle(0, -30, 42, skin))}</g>`
  const bob = (head) =>
      path('M-54 20C-62 -84 -30 -86 0 -86S62 -84 54 20Z', c.blue900) +
      head +
      path('M-42 -34C-34 -66 -4 -72 42 -44C40 -78 20 -84 0 -84S-44 -76 -42 -34Z', c.blue900),
    cropped = (head) =>
      head +
      path(
        'M-44 -30C-46 -78 -24 -86 0 -86S46 -78 44 -30C36 -52 20 -58 0 -58S-36 -52 -44 -30Z',
        c.ink,
      )
  const ringing = `<g transform="translate(560 392)">${rect(-30, -58, 60, 116, 12, c.black)}${rect(-24, -48, 48, 92, 6, c.blue200)}${line('M-58 -34Q-74 0 -58 34M58 -34Q74 0 58 34M-86 -50Q-110 0 -86 50M86 -50Q110 0 86 50', c.white, 11)}</g>`
  const video =
    rect(0, 0, w, h, 0, c.blue500) +
    rect(0, 440, w, 250, 0, c.blue600) +
    face(270, 300, 2.3, c.blue100, c.white, bob) +
    face(860, 290, 2.3, c.blue300, c.blue800, cropped) +
    rect(0, 430, w, 270, 0, c.blue700) +
    ringing +
    rect(182, 470, 756, 158, 14, c.blue950) +
    word(560, 534, 58, '[Telefon klingelt]', c.yellow, { weight: 600, anchor: 'middle' }) +
    word(560, 604, 58, 'Gehst du bitte ran?', c.yellow, { weight: 600, anchor: 'middle' }) +
    rect(0, 650, w, 40, 0, c.blue900) +
    rect(40, 663, w - 80, 14, 7, c.blue500) +
    rect(40, 663, 420, 14, 7, c.white) +
    circle(460, 670, 17, c.white)
  // A remote control with the key that takes the sound away.
  const body = (f) => rect(-104, -330, 208, 700, 60, f),
    remote = put(
      1396,
      620,
      13,
      body,
      body(c.white) +
        circle(0, -262, 30, c.blue400) +
        rect(-72, -196, 144, 132, 34, c.blue800) +
        path('M-46 -146H-26L4 -172V-88L-26 -114H-46Z', c.white) +
        line('M24 -148L52 -112M52 -148L24 -112', c.white, 11) +
        // Three keys in a row: two columns of three round keys would look like a cell of Braille.
        Array.from({ length: 12 }, (_, i) =>
          circle(-56 + (i % 3) * 56, -4 + Math.floor(i / 3) * 62, 22, c.blue200),
        ).join(''),
      shade,
      22,
    )
  return picture(c.blue800, tablet(668, 450, w, h, 0, video, shade) + remote)
}

/** A website under test: a page with the focus on its button, and a list of what works and what does not. */
export function websiteCheck() {
  const shade = c.blue800,
    w = 960,
    h = 640
  const page =
    rect(0, 0, w, h, 0, c.white) +
    rect(0, 0, w, 84, 0, c.blue800) +
    circle(56, 42, 20, c.blue300) +
    [0, 1, 2, 3].map((i) => stripe(470 + i * 118, 34, 84, 16, c.blue100)).join('') +
    printed('photo', 48, 126, 440, 250, 8, platform({ alone: true }), [230, 330, 800]) +
    stripe(540, 134, 330, 34, c.blue900) +
    stripe(540, 184, 240, 34, c.blue900) +
    lines(540, 250, [360, 360, 300], 15, 16, c.gray400) +
    button(560, 372, 260, 78, c.yellow, 26) +
    button(560, 372, 260, 78, c.ink, 15) +
    button(560, 372, 260, 78, c.white, 8) +
    button(560, 372, 260, 78, c.blue700) +
    stripe(600, 402, 180, 18, c.white) +
    [0, 1, 2]
      .map(
        (i) =>
          rect(48 + i * 292, 508, 268, 96, 8, c.blue75) +
          stripe(72 + i * 292, 536, 150, 18, c.blue500) +
          stripe(72 + i * 292, 566, 190, 12, c.blue300),
      )
      .join('')
  const list = [1, 0, 1, 0, 0]
    .map(
      (ok, i) =>
        (ok
          ? tick(40, 146 + i * 108, 54, c.blue600, 13)
          : cross(42, 150 + i * 108, 46, c.ink, 13)) +
        lines(130, 154 + i * 108, [220, [150, 180, 120, 170, 140][i]], 14, 14, c.gray400),
    )
    .join('')
  const board = put(
    1312,
    472,
    7,
    (f) => move(0, 0, rect(-215, -370, 430, 740, 22, f), 0.93),
    move(
      0,
      0,
      rect(-215, -370, 430, 740, 22, c.blue400) +
        rect(-190, -330, 380, 676, 6, c.white) +
        `<g transform="translate(-190 -330)">${stripe(40, 84, 200, 24, c.ink)}${list}</g>` +
        rect(-84, -396, 168, 96, 16, c.gray300) +
        rect(-40, -420, 80, 44, 16, c.gray300),
      0.93,
    ),
    shade,
    22,
  )
  return picture(c.blue700, tablet(640, 450, w, h, -7, page, shade) + board)
}
