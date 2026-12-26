/**
 * Laws and standards, signing in, and travelling.
 *
 * @module
 */
import {
  arc,
  c,
  circle,
  darker,
  inside,
  line,
  lined,
  lines,
  move,
  only,
  path,
  picture,
  put,
  rect,
  shadow,
  stripe,
  turn,
} from '../kit.mjs'
import { walking } from '../people.mjs'
import { button, laptop, lens, portrait, sheet } from '../things.mjs'
import { word } from '../words.mjs'

/** An open book of laws with the sign for a paragraph, one line marked, and a magnifier for people who need it larger. */
export function law() {
  const shade = c.blue950,
    w = 590,
    h = 760
  const page = (x, inner) => rect(x, -h / 2, w, h, 3, c.white) + inner,
    cover = (f, more) => rect(-w - 34, -h / 2 - 28, 2 * w + 68, h + 56, 20, f, more)
  const book = put(
    740,
    450,
    0,
    cover,
    cover(c.blue600) +
      rect(-w - 14, -h / 2 + 8, 2 * w + 28, h, 3, c.gray300) +
      rect(-w - 7, -h / 2 + 4, 2 * w + 14, h, 3, c.gray100) +
      page(-w, word(-w + 128, 178, 560, '§', c.blue700, { weight: 800 })) +
      page(
        0,
        stripe(74, -304, 300, 32, c.ink) +
          lines(74, -230, [440, 440, 390], 16, 18, c.gray400) +
          lined((f) => rect(60, -118, 440, 112, 6, f), 6) +
          lines(74, -100, [410, 400, 250], 18, 15, c.ink) +
          lines(74, 36, [440, 440, 420, 440, 300], 16, 18, c.gray400) +
          lines(74, 234, [440, 410], 16, 18, c.gray400),
      ) +
      rect(-34, -h / 2, 34, h, 0, c.gray100) +
      rect(0, -h / 2, 22, h, 0, c.gray100) +
      rect(-250, h / 2 + 4, 56, 200, 0, c.blue400),
    shade,
    26,
  )
  const glass = () =>
    lens(
      1064,
      412,
      214,
      -42,
      rect(-300, -300, 600, 600, 0, c.white) +
        stripe(-250, -166, 460, 46, c.gray400) +
        lined((f) => rect(-300, -96, 600, 186, 0, f), 10) +
        word(0, 44, 132, 'Recht', c.ink, { weight: 700, anchor: 'middle' }) +
        stripe(-190, 118, 400, 46, c.gray400),
      c.blue800,
    )
  // The shadow of the magnifier ends with the cover. Beyond it lies the shadow of the book, on which it would glow.
  return picture(
    c.blue800,
    book +
      shadow(
        inside('cover', cover(c.black, 'transform="translate(740 450)"'), only('shadows', glass)),
      ) +
      only('things', glass),
  )
}

/** Rules that take their time: a page with numbered sections, and a clock with a yellow span. */
export function standard() {
  const shade = c.blue500,
    front =
      word(60, 128, 68, 'Norm', c.blue900, { weight: 700 }) +
      [0, 1, 2, 3, 4]
        .map(
          (i) =>
            word(60, 226 + i * 128, 38, `${Math.floor(i / 2) + 1}.${(i % 2) + 1}`, c.blue700, {
              weight: 700,
            }) +
            lines(150, 198 + i * 128, [430, 460, [300, 380, 260, 340, 420][i]], 15, 16, c.gray400),
        )
        .join('')
  const R = 268,
    ticks = Array.from({ length: 12 }, (_, i) =>
      turn(0, 0, i * 30, rect(-6, -R + 44, 12, i % 3 ? 26 : 44, 6, c.blue900)),
    ).join('')
  const clock = put(
    1130,
    420,
    0,
    (f) => circle(0, 0, R, f),
    circle(0, 0, R, c.blue900) +
      circle(0, 0, R - 26, c.white) +
      arc(
        0,
        0,
        0,
        R - 110,
        0,
        120,
        c.yellow,
        `stroke="${c.blue900}" stroke-width="9" stroke-linejoin="round"`,
      ) +
      ticks +
      line('M0 0V-158', c.blue900, 18) +
      turn(0, 0, 120, line('M0 0V-112', c.blue900, 18)) +
      circle(0, 0, 20, c.blue900),
    shade,
    24,
  )
  return picture(c.blue300, sheet(630, 570, 680, 960, -8, front, shade, { far: 24 }) + clock)
}

/** Signing in: a laptop with a form, and the key of a front door. */
export function signIn() {
  const shade = c.blue700,
    dots = [0, 1, 2, 3, 4, 5, 6].map((i) => circle(346 + i * 34, 372, 10, c.blue900)).join('')
  const screen =
    rect(0, 0, 900, 560, 0, c.blue800) +
    rect(250, 40, 400, 480, 22, c.white) +
    circle(450, 124, 54, c.blue100) +
    inside('who', circle(450, 124, 54, c.white), portrait(450, 140, 0.62, c.blue600)) +
    stripe(300, 206, 120, 16, c.gray400) +
    rect(300, 236, 300, 60, 0, c.white, `stroke="${c.blue500}" stroke-width="6"`) +
    stripe(322, 256, 190, 20, c.blue900) +
    stripe(300, 314, 90, 16, c.gray400) +
    rect(300, 342, 300, 60, 0, c.white, `stroke="${c.blue500}" stroke-width="6"`) +
    dots +
    button(300, 434, 300, 58, c.blue700) +
    stripe(384, 453, 132, 20, c.white)
  // The key of a front door: bow, shaft, two teeth.
  const key = (f) =>
    circle(0, 0, 118, f) +
    rect(80, -30, 400, 60, 12, f) +
    rect(330, 10, 46, 92, 8, f) +
    rect(416, 10, 46, 68, 8, f)
  return picture(
    c.blue500,
    laptop(590, 700, 0.98, 0, screen, shade, { far: 26 }) +
      put(
        1262,
        236,
        96,
        (f) => key(f),
        lined(key, 11) + circle(-24, 0, 42, c.blue500, `stroke="${c.blue900}" stroke-width="11"`),
        shade,
        22,
      ),
  )
}

/**
 * A platform, drawn to scale: shoulders are about 47 cm wide, and the guiding strip begins 90 cm from the edge, as a rule
 * of Deutsche Bahn asks. How wide the strip is, 30 cm here, is our own guess. Nobody walks between it and the train.
 * Somebody with a long cane walks beside the strip and feels its ribs with the tip. The suitcase is yellow.
 *
 * @param accent - The color of the suitcase.
 * @param alone - Only the person with the cane, for a small picture.
 */
export function platform({ accent = c.yellow, alone = false } = {}) {
  const shade = c.blue600,
    size = 0.8,
    metre = 404 * size,
    edge = 150,
    strip = edge + 0.9 * metre,
    wide = 0.3 * metre,
    below = strip + wide
  /** The platform is tilted around the middle of the picture. Each shadow still falls to the lower right. */
  const tilt = -9,
    [sin, cos] = [Math.sin, Math.cos].map((f) => f((tilt * Math.PI) / 180)),
    at = (x, y) => [
      800 + (x - 800) * cos - (y - 450) * sin,
      450 + (x - 800) * sin + (y - 450) * cos,
    ]
  const along = (y, h, f) => rect(-300, y, 2200, h, 0, f)
  const ground =
    along(edge - 500, 500, c.blue800) +
    Array.from({ length: 24 }, (_, i) =>
      rect(i * 96 - 300, edge - 400, 44, 352, 4, c.blue900),
    ).join('') +
    along(edge - 300, 16, c.gray300) +
    along(edge - 118, 16, c.gray300) +
    along(edge, 24, c.white) +
    along(strip, wide, c.blue900) +
    [1, 3, 5, 7, 9].map((i) => along(strip + (i * wide) / 11, wide / 11, c.blue500)).join('')
  const roof = (f) => path('M130 0H1500V330H130A130 165 0 0 1 130 0Z', f)
  const train = put(
    ...at(640, edge - 364),
    tilt,
    roof,
    roof(c.white) +
      path('M130 0H260V330H130A130 165 0 0 1 130 0Z', c.blue600) +
      rect(96, 60, 70, 210, 26, c.blue200) +
      rect(260, 270, 1300, 26, 0, c.blue600),
    c.blue950,
    20,
  )
  /** The strip, on which the shadow of the cane falls. */
  const ribs = [
    'strip',
    rect(-300, strip, 2200, wide, 0, c.black, `transform="rotate(${tilt} 800 450)"`),
    darker(c.blue900),
  ]
  const people = [
    [
      [480, below + 88, -90],
      { top: c.white, hair: c.ink, shoes: c.blue800, hand: c.blue900, cane: 400, tip: 150 },
      [ribs],
    ],
    [
      [1150, below + 246, -84],
      { top: c.blue900, hair: c.gray200, strand: c.gray600, hand: c.white, pulls: accent },
    ],
    [
      [1415, below + 122, 80],
      { top: c.blue100, hair: c.black, wears: 'pony', wheels: { tyre: c.ink }, hand: c.blue700 },
    ],
    [
      [205, below + 128, -70],
      { top: c.blue800, hair: c.gray600, strand: c.gray300, hand: c.white },
    ],
  ]
  return picture(
    c.blue400,
    turn(800, 450, tilt, move(-800, -450, ground)) +
      train +
      (alone ? people.slice(0, 1) : people)
        .map(([[x, y, a], who, on]) => walking(...at(x, y), size, a + tilt, who, shade, on))
        .join(''),
  )
}
