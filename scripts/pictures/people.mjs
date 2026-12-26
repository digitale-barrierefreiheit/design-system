/**
 * People from above, at a table and on their way. Forward is down before they are turned; the middle lies between their
 * shoulders. Each has hair, a top and hands in colors of the palette (`hair`, `strand` for the lines in it, `top`,
 * `hand`), and `wears` says how the hair is worn. What somebody does is a pose: a trunk, on which the shadow of the head
 * falls, two arms and two hands.
 *
 * Aids follow photos of real ones: the wheelchair has rims beside its wheels, and the long cane reaches the ground a
 * step ahead. Nobody who uses them has looked at these drawings yet (D-080).
 *
 * @module
 */
import {
  arc,
  c,
  cast,
  circle,
  darker,
  inside,
  line,
  lined,
  move,
  path,
  rect,
  shadow,
  short,
  thing,
  turn,
} from './kit.mjs'

const curls = (f) =>
  Array.from({ length: 9 }, (_, i) =>
    circle(35 * Math.sin((i * 40 * Math.PI) / 180), 35 * Math.cos((i * 40 * Math.PI) / 180), 19, f),
  ).join('') + circle(0, 0, 36, f)

/** The outline of a head from above, for each way to wear the hair. */
const crown = {
  plain: (f) => circle(0, 0, 47, f),
  bun: (f) => circle(0, 0, 47, f) + circle(0, -44, 25, f),
  curls,
  pony: (f) =>
    circle(0, 0, 47, f) + path('M-15 -46C-34 -86 -22 -116 0 -124C22 -116 34 -86 15 -46Z', f),
  long: (f) => path('M-47 2A47 47 0 0 0 47 2C48 -40 44 -104 0 -108C-44 -104 -48 -40 -47 2Z', f),
  scarf: (f) =>
    path('M-51 0A51 51 0 0 0 51 0C51 -34 42 -62 24 -80Q0 -98 -24 -80C-42 -62 -51 -34 -51 0Z', f),
  bald: (f) => circle(0, 0, 45, f),
}

/** A parting or a band, so that a head does not look like a ball. */
const strands = {
  plain: (k) => line('M8 38C2 20 0 6 4 -8', k, 5),
  bun: (k) => circle(0, -44, 25, 'none', `stroke="${k}" stroke-width="5"`),
  curls: () => '',
  pony: (k) => line('M-16 -47H16', k, 9) + line('M10 36C4 20 2 6 4 -8', k, 5),
  long: (k) => line('M0 40V-14', k, 5),
  scarf: (k) => line('M-34 -4Q0 -42 34 -4M-24 -40Q0 -62 24 -40', k, 5),
  bald: (k) => arc(0, 0, 36, 45, 130, 230, k),
}

/** How far the shadow of a head falls on the shoulders, and that of a person on the floor. */
const HEAD = 10
const FLOOR = 14

/** Which way a shadow falls in the directions of somebody who is turned by so many degrees: light does not turn. */
const falls = (a, far) => {
  const [sin, cos] = [Math.sin, Math.cos].map((f) => f((a * Math.PI) / 180))
  return [far * (cos + sin), far * (cos - sin)]
}

/** The outline of a head at its place, in one color. */
const outlineOf = (p, up, f) => move(0, up, crown[p.wears ?? 'plain'](f))

/**
 * A head with its shadow on the trunk, in a color darker than that of the top. The shadow ends with the trunk: what falls
 * beside it lies on the floor.
 *
 * @param up - How far behind the middle of the shoulders the head is.
 */
const head = (id, a, p, trunk, up) => {
  const [dx, dy] = falls(a, HEAD)
  return (
    shadow(inside(id, path(trunk, c.black), move(dx, dy, outlineOf(p, up, darker(p.top))))) +
    outlineOf(p, up, p.hair) +
    move(0, up, strands[p.wears ?? 'plain'](p.strand ?? c.blue400))
  )
}

const palms = (at) => (f) => at.map(([x, y]) => circle(x, y, 18, f)).join('')

/** The trunk of somebody who is up. */
const TRUNK =
  'M-68 -58C-40 -66 40 -66 68 -58C98 -48 96 -2 82 14C66 30 -66 30 -82 14C-96 -2 -98 -48 -68 -58Z'

/** At a table: both arms lie on it, and one outline holds them and the shoulders. */
const sitting = {
  trunk:
    'M-92 -34C-92 -66 -52 -74 0 -74S92 -66 92 -34C96 14 84 58 66 92C56 108 34 100 38 82C46 50 50 30 46 12H-46C-50 30 -46 50 -38 82C-34 100 -56 108 -66 92C-84 58 -96 14 -92 -34Z',
  arms: () => '',
  hands: palms([
    [-50, 105],
    [50, 105],
  ]),
}

/** In a wheelchair on the way: both hands on the rims. */
const rolling = {
  trunk:
    'M-68 -58C-40 -66 40 -66 68 -58C96 -48 92 -2 76 14C60 30 -60 30 -76 14C-92 -2 -96 -48 -68 -58Z',
  arms: (f) =>
    line('M54 -38C84 -40 112 -18 112 18', f, 36) + line('M-54 -38C-84 -40 -112 -18 -112 18', f, 36),
  hands: palms([
    [-112, 30],
    [112, 30],
  ]),
}

/** Walking: one arm swings to the front and one to the back. With both in front people would seem to grope. */
const striding = {
  trunk: TRUNK,
  arms: (f) =>
    line('M72 -24C74 4 80 28 75 56', f, 38) + line('M-72 -24C-84 -40 -90 -58 -85 -78', f, 38),
  hands: palms([
    [74, 74],
    [-84, -96],
  ]),
}

/**
 * With a long cane: one arm hangs down. The other hand holds the grip in front of the middle of the body, and the tip
 * touches the ground a step ahead.
 */
const leading = {
  trunk: TRUNK,
  arms: (f) =>
    line('M72 -24C78 -14 82 -4 82 6', f, 38) + line('M-72 -24C-72 14 -86 52 -56 72L-18 96', f, 38),
  hands: palms([
    [83, 25],
    [6, 112],
  ]),
}

/** With a suitcase: one arm stretches back to its handle, because it rolls behind. */
const pulling = {
  trunk: TRUNK,
  arms: (f) =>
    line('M72 -24C72 8 82 38 74 66', f, 38) + line('M-62 -30C-78 -44 -80 -78 -68 -104', f, 38),
  hands: palms([
    [72, 84],
    [-64, -120],
  ]),
}

/** A body without its head, in one color or with hands of another. */
const body = (pose, f, hand = f) => pose.hands(hand) + path(pose.trunk, f) + pose.arms(f)

/**
 * A wheelchair: tyres, a back with two handles. While it is `moving`, people see the small wheels, the rest for the
 * feet and the legs too.
 */
const wheels =
  ({ tyre = c.gray300, seat = c.gray600, moving = false } = {}) =>
  (f) => {
    const k = (own) => f ?? own
    return (
      rect(-126, -92, 28, 168, 14, k(tyre)) +
      rect(98, -92, 28, 168, 14, k(tyre)) +
      rect(-90, -84, 180, 24, 10, k(seat)) +
      rect(-84, -118, 16, 44, 8, k(seat)) +
      rect(68, -118, 16, 44, 8, k(seat)) +
      (moving
        ? line('M-62 0V92H-75V104M62 0V92H75V104', k(seat), 9) +
          rect(-84, 96, 18, 40, 9, k(tyre)) +
          rect(66, 96, 18, 40, 9, k(tyre)) +
          rect(-52, 134, 104, 22, 10, k(seat)) +
          rect(-40, 102, 32, 56, 14, k(c.ink)) +
          rect(8, 102, 32, 56, 14, k(c.ink)) +
          rect(-44, 30, 36, 88, 16, k(c.blue900)) +
          rect(8, 30, 36, 88, 16, k(c.blue900))
        : '')
    )
  }

/** Draws a person in their own size and directions. */
const own = (x, y, s, a, inner) => turn(x, y, a, `<g transform="scale(${s})">${inner}</g>`)

/** A name for what only one person of a picture has. */
const named = (what, x, y) => `${what}-${Math.round(x)}-${Math.round(y)}`

/**
 * The shadow of a person on the floor, that of the head farther away, because it is higher.
 *
 * @param inner - Draws everything but the head, in the color that it gets.
 * @param on - What else than the floor the shadow falls on, each with a name, its shape and the color of a shadow there:
 *   the color for a light floor would glow on something dark.
 */
const onFloor = (x, y, s, a, p, up, inner, shade, on = []) => {
  const all = (f) =>
    cast(x, y, a, (k) => `<g transform="scale(${s})">${inner(k)}</g>`, f, FLOOR * s) +
    cast(
      x,
      y,
      a,
      (k) => `<g transform="scale(${s})">${outlineOf(p, up, k)}</g>`,
      f,
      (FLOOR + HEAD) * s,
    )
  return shadow(
    all(shade) + on.map(([id, shape, f]) => inside(`${named(id, x, y)}`, shape, all(f))).join(''),
  )
}

/** Behind the shoulders of somebody who sits is their head. */
const SITTING_UP = -14

/**
 * Somebody who sits, on a chair or in a wheelchair (`p.wheels`).
 *
 * @param s - Their size; 1 makes shoulders 190 wide.
 * @param floor, person - Shadow and person can be drawn apart, so that a table comes between them. Chair and person
 *   throw one shadow, on the floor: both come before the chair, or the person would throw one on the chair.
 */
export const seated = (x, y, s, a, p, shade, { floor = true, person = true } = {}) => {
  const pose = p.wheels?.moving ? rolling : sitting,
    chair = p.wheels && wheels(p.wheels)
  return (
    (floor
      ? onFloor(x, y, s, a, p, SITTING_UP, (f) => (chair ? chair(f) : '') + body(pose, f), shade)
      : '') +
    (person
      ? thing(own(x, y, s, a, (chair ? chair() : '') + body(pose, p.top, p.hand ?? c.blue100))) +
        own(x, y, s, a, head(named('trunk', x, y), a, p, pose.trunk, SITTING_UP))
      : '')
  )
}

/** The shadow of somebody who sits at a table, on that table. */
export const onTable = (x, y, s, a, shade) =>
  shadow(cast(x, y, a, (f) => `<g transform="scale(${s})">${body(sitting, f)}</g>`, shade, 9 * s))

/** A suitcase in the color `color`. */
const suitcase = (color) => (f) =>
  line('M-84 -120V-196M-44 -120V-196M-84 -120H-44', f ?? c.ink, 9) +
  rect(-116, -388, 28, 30, 8, f ?? c.ink) +
  rect(-40, -388, 28, 30, 8, f ?? c.ink) +
  (f
    ? rect(-138, -362, 148, 176, 20, f)
    : lined((k) => rect(-138, -362, 148, 176, 20, k), 9, c.blue900, color) +
      rect(-106, -362, 10, 176, 0, c.ink) +
      rect(-32, -362, 10, 176, 0, c.ink))

/**
 * A long cane, white with a dark grip.
 *
 * @param len - Its length on the ground.
 * @param to - Where its tip is, beside the middle of the person: it swings from one side to the other, and it touches
 *   a guiding strip beside which somebody walks.
 * @param lift - How far its shadow is from it in the hand. At the tip, which touches the ground, both meet.
 */
const longCane =
  (len = 420, to = -30, lift = [0, 0]) =>
  (f) => {
    const end = f ? [to - lift[0], 92 + len - lift[1]] : [to, 92 + len]
    /** A point on the cane: 0 is the hand, 1 the tip. */
    const at = (t) => `${short(6 + t * (end[0] - 6))} ${short(92 + t * (end[1] - 92))}`
    return (
      line(`M${at(0)}L${at(1)}`, f ?? c.white, 15) +
      line(`M${at(-0.05)}L${at(0.22)}`, f ?? c.ink, 19) +
      circle(...end, 14, f ?? c.white)
    )
  }

/**
 * Somebody on their way: with a cane (`p.cane`, its length, and `p.tip`, where it ends), a suitcase (`p.pulls`, its color) or in a
 * wheelchair (`p.wheels`).
 *
 * @param on - What else than the floor their shadow falls on, as `onFloor` takes it.
 */
export const walking = (x, y, s, a, p, shade, on) => {
  if (p.wheels)
    return seated(
      x,
      y,
      s,
      a,
      { ...p, wheels: { moving: true, ...(p.wheels === true ? {} : p.wheels) } },
      shade,
    )
  const pose = p.cane ? leading : p.pulls ? pulling : striding,
    feet = (f) => rect(-46, 26, 34, 74, 16, f) + rect(14, -96, 34, 70, 16, f),
    extra = p.cane
      ? longCane(p.cane, p.tip, falls(a, FLOOR))
      : p.pulls
        ? suitcase(p.pulls)
        : () => ''
  return (
    onFloor(x, y, s, a, p, 0, (f) => feet(f) + extra(f) + body(pose, f), shade, on) +
    thing(
      own(x, y, s, a, feet(p.shoes ?? c.ink) + extra() + body(pose, p.top, p.hand ?? c.blue100)),
    ) +
    own(x, y, s, a, head(named('trunk', x, y), a, p, pose.trunk, 0))
  )
}
