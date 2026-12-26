/**
 * Hands. In a drawing somebody does something: presses a key, holds up a card, writes. Seen from above, the arm leaves
 * the picture at its edge.
 *
 * Hands take colors of our palette and stand for nobody: never a color of skin, and never the color of their shadow or
 * of what lies below them, or they melt into it.
 *
 * @module
 */
import { c, line, path, put, rect, turn } from './kit.mjs'

/** Colors for a hand (`skin`), the lines between its fingers and its nails (`fold`), and its clothes. */
export const HANDS = {
  light: { skin: c.blue300, fold: c.blue500, cuff: c.white, sleeve: c.blue800 },
  pale: { skin: c.blue100, fold: c.blue400, cuff: c.blue400, sleeve: c.blue600 },
  dark: { skin: c.blue800, fold: c.blue500, cuff: c.blue200, sleeve: c.white },
  blue: { skin: c.blue700, fold: c.blue400, cuff: c.white, sleeve: c.blue200 },
}

/**
 * The cuff and the sleeve below a hand. The sleeve lies over the cuff, or the cuff would look like a bracelet.
 *
 * @param half - Half the width of the cuff: 12 more than that of the wrist, which ends below it.
 * @param far - How long the arm is, so that it leaves the picture.
 * @param f - One color for everything, for the shadow.
 */
export const forearm = (x, y, half, far, who, f) => {
  const col = (k) => f ?? who[k]
  return (
    rect(x - half, y, 2 * half, 56, 7, col('cuff')) +
    path(
      `M${x - half - 7} ${y + 38}L${x - half - 7 - far * 0.09} ${y + far}H${x + half + 7 + far * 0.09}L${x + half + 7} ${y + 38}Z`,
      col('sleeve'),
    )
  )
}

/**
 * A finger that presses: `x` and `y` are the tip of the finger, the arm comes from below.
 *
 * @param s - Its size; 1 makes a finger 56 wide.
 * @param options - `left`, a left hand, which is the same, mirrored; `far`, how long the arm is; `drop`, how far its
 *   shadow falls; `edge`, how strong a dark line around the hand is: a light finger on the yellow thing needs one, as
 *   the yellow thing has one, because the two differ in their hue only.
 */
export const pointing = (
  x,
  y,
  s,
  a,
  who,
  shade,
  { far = 1700, left = false, drop = 18, edge = 0 } = {},
) => {
  const hand = (f, more = 0) =>
    line('M0 30V280', f, 58 + 2 * more) +
    line('M62 196V320', f, 58 + 2 * more) +
    line('M122 210V330', f, 56 + 2 * more) +
    line('M176 244V340', f, 48 + 2 * more) +
    line('M22 452L-58 352L-54 300', f, 56 + 2 * more) +
    path(
      'M-29 270C-29 330 -34 380 -8 440C10 490 14 520 14 580H166C168 520 200 470 200 400V270Z',
      f,
      more ? `stroke="${f}" stroke-width="${2 * more}"` : '',
    )
  const all = (f) =>
    `<g transform="scale(${left ? -s : s} ${s})">${edge ? hand(f ?? c.blue900, edge / s) : ''}${hand(f ?? who.skin)}${forearm(90, 540, 90, far, who, f)}${line('M31 192V322M92 212V336M150 244V340', f ?? who.fold, 6)}${f ? '' : rect(-16, 14, 32, 40, 14, who.fold)}</g>`
  return put(x, y, a, (f) => all(f), all(), shade, drop)
}

/**
 * A hand that holds something flat, such as a voting card.
 *
 * @param inner - The thing, drawn between palm and thumb: its lower edge at y = 0, its middle at x = 0.
 * @param outline - Draws the outline of that thing in the color that it gets, for the shadow.
 */
export const holding = (
  x,
  y,
  s,
  a,
  who,
  inner,
  outline,
  shade,
  { far = 1700, left = false, drop = 18 } = {},
) => {
  const palm = (f) =>
      path(
        'M-78 -60C-96 20 -92 104 -68 162C-58 188 -56 206 -56 232V300H56V232C56 158 95 142 95 80C95 12 60 -12 44 -64A26 26 0 0 0 -7 -56L-10 -60Z',
        f,
      ),
    thumb = (f) => path('M95 80C95 12 60 -12 44 -64A26 26 0 0 0 -7 -56C4 -14 20 24 12 74Z', f)
  const all = (f) =>
    `<g transform="scale(${left ? -s : s} ${s})">${palm(f ?? who.skin)}${forearm(0, 196, 68, far, who, f)}</g>`
  const over = `<g transform="scale(${left ? -s : s} ${s})">${thumb(who.skin)}${turn(17, -64, -20, rect(-15, -15, 30, 38, 13, who.fold))}</g>`
  return put(x, y, a, (f) => all(f) + outline(f), all() + inner + over, shade, drop)
}

/**
 * A hand that writes: `x` and `y` are the tip of the pen, which leans to the shoulder of the person.
 *
 * @param pen - The color of the pen; `line` is the one around it.
 */
export const writing = (
  x,
  y,
  s,
  a,
  who,
  pen,
  shade,
  { far = 1700, line: edge, drop = 18 } = {},
) => {
  const tool = (f) =>
    turn(
      0,
      0,
      -23,
      path('M-27 92L-4 3Q0 -3 4 3L27 92V470A27 27 0 0 1 -27 470Z', f ?? edge ?? c.ink) +
        (f ? '' : path('M-18 96H18V468A18 18 0 0 1 -18 468Z', pen)),
    )
  const back = (f) =>
    path(
      'M-60 268C-44 200 0 130 60 96L112 128C130 150 152 156 172 172C236 208 276 308 300 420C312 480 330 540 356 590L206 676C166 590 70 540 -10 452C-68 388 -76 330 -60 268Z',
      f,
    )
  const front = (f) =>
    line('M56 92C88 120 122 156 146 214', f, 58) + line('M4 150C-20 190 -36 244 -26 316', f, 60)
  const all = (f) =>
    `<g transform="scale(${s})">${back(f ?? who.skin)}${turn(268, 596, -31, forearm(0, 0, 98, far, who, f))}${tool(f)}${front(f ?? who.skin)}${f ? '' : turn(56, 94, -40, rect(-14, -15, 28, 37, 13, who.fold)) + turn(3, 154, 20, rect(-14, -17, 28, 37, 13, who.fold)) + line('M196 226C214 250 226 272 234 296', who.fold, 6)}</g>`
  return put(x, y, a, (f) => all(f), all(), shade, drop)
}
