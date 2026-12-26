/**
 * Things that lie on the table of our drawings: phones, paper, cups, a laptop, and what their screens show.
 *
 * Most of them take their place (`x`, `y`: their middle), their size, the angle by which they are turned, what they
 * show, and `shade`, the color of their shadow.
 *
 * @module
 */
import {
  arc,
  c,
  circle,
  inside,
  line,
  lines,
  move,
  path,
  point,
  put,
  rect,
  shadow,
  short,
  thing,
  turn,
} from './kit.mjs'

/** The outline of a rectangle around the middle. */
const box = (w, h, r) => (fill) => rect(-w / 2, -h / 2, w, h, r, fill)

/**
 * A phone that shows `screen`, drawn on 440 × 936 units.
 *
 * @param h - Its height; the width follows.
 */
export const phone = (x, y, h, a, screen, shade, { body = c.black, far } = {}) => {
  const w = h * 0.49
  const edge = h * 0.022
  const id = `phone-${Math.round(x)}-${Math.round(y)}`
  return put(
    x,
    y,
    a,
    box(w, h, h * 0.07),
    rect(-w / 2, -h / 2, w, h, h * 0.07, body) +
      move(
        edge - w / 2,
        edge - h / 2,
        inside(id, '<rect width="440" height="936" rx="46"/>', screen),
        `${+((w - 2 * edge) / 440).toFixed(5)} ${+((h - 2 * edge) / 936).toFixed(5)}`,
      ),
    shade,
    far,
  )
}

/** A piece, such as the shadow of a finger, only where a phone lies at this place. */
export const onPhone = (id, x, y, h, a, piece) =>
  inside(
    id,
    rect(
      x - h * 0.245,
      y - h / 2,
      h * 0.49,
      h,
      h * 0.07,
      c.black,
      `transform="rotate(${a} ${x} ${y})"`,
    ),
    piece,
  )

/**
 * A tablet that shows `page`, drawn on `w` × `h` units from its upper left corner. Its edge comes on top of that.
 */
export const tablet = (x, y, w, h, a, page, shade) => {
  const shell = box(w + 68, h + 68, 44)
  const id = `tablet-${Math.round(x)}-${Math.round(y)}`
  const screen = inside(id, `<rect width="${w}" height="${h}" rx="12"/>`, page)
  return put(x, y, a, shell, shell(c.black) + move(-w / 2, -h / 2, screen), shade, 26)
}

/** A sheet of paper; `inner` is drawn from its upper left corner. */
export const sheet = (x, y, w, h, a, inner, shade, { fill = c.white, r = 6, far } = {}) =>
  put(
    x,
    y,
    a,
    box(w, h, r),
    rect(-w / 2, -h / 2, w, h, r, fill) + move(-w / 2, -h / 2, inner),
    shade,
    far,
  )

/** A pen that points to the right before it is turned. */
export const pen = (x, y, len, a, color, shade) => {
  const all = (f) =>
    path(
      `M${13 - len / 2} -13H${len * 0.3}L${len / 2} -3V3L${len * 0.3} 13H${13 - len / 2}A13 13 0 0 1 ${13 - len / 2} -13Z`,
      f,
    )
  return put(
    x,
    y,
    a,
    all,
    all(c.ink) +
      path(
        `M${13 - len / 2} -13H${len * 0.1}V13H${13 - len / 2}A13 13 0 0 1 ${13 - len / 2} -13Z`,
        color,
      ) +
      rect(len * 0.1, -13, len * 0.2, 26, 0, c.white),
    shade,
    16,
  )
}

/** A cup from above; `a` says where its handle points. */
export const cup = (x, y, r, color, shade, a = 35, far = 18) => {
  const handle = (f) =>
    turn(
      0,
      0,
      a,
      `<rect x="${r * 0.8}" y="${-r * 0.32}" width="${r * 0.72}" height="${r * 0.64}" rx="${r * 0.3}" fill="none" stroke="${f}" stroke-width="${r * 0.2}"/>`,
    )
  return put(
    x,
    y,
    0,
    (f) => circle(0, 0, r, f) + handle(f),
    handle(color) +
      circle(0, 0, r, color) +
      circle(0, 0, r * 0.8, c.white) +
      circle(0, 0, r * 0.72, c.blue900) +
      arc(0, 0, r * 0.5, r * 0.58, 200, 290, c.blue700),
    shade,
    far,
  )
}

/**
 * Glasses with folded temples: open ones read as the letters „b d“ from above.
 *
 * @param s - Their size; 1 makes them 380 wide.
 * @param edge - A dark line around the frame, for yellow glasses on a light ground.
 */
export const glasses = (x, y, s, a, color, shade, lens = 'none', clear = 0.55, edge) => {
  const f = (k, w = 16) =>
      `<g fill="none" stroke="${k}" stroke-width="${w * s}" stroke-linecap="round"><rect x="${-190 * s}" y="${-60 * s}" width="${160 * s}" height="${125 * s}" rx="${56 * s}"/><rect x="${30 * s}" y="${-60 * s}" width="${160 * s}" height="${125 * s}" rx="${56 * s}"/><path d="M${-30 * s} ${-14 * s}Q0 ${-40 * s} ${30 * s} ${-14 * s}"/></g>`,
    folded = (k, w) =>
      `<path fill="none" stroke="${k}" stroke-width="${w * s}" stroke-linecap="round" stroke-linejoin="round" d="M${-196 * s} ${-34 * s}L${96 * s} ${-14 * s}Q${132 * s} ${-10 * s} ${146 * s} ${30 * s}M${196 * s} ${-34 * s}L${-96 * s} ${12 * s}Q${-134 * s} ${18 * s} ${-148 * s} ${52 * s}"/>`
  return put(
    x,
    y,
    a,
    (k) => f(k, edge ? 38 : 16) + folded(k, 16),
    folded(edge ?? color, 16) +
      (lens === 'none'
        ? ''
        : `<g opacity="${clear}"><rect x="${-190 * s}" y="${-60 * s}" width="${160 * s}" height="${125 * s}" rx="${56 * s}" fill="${lens}"/><rect x="${30 * s}" y="${-60 * s}" width="${160 * s}" height="${125 * s}" rx="${56 * s}" fill="${lens}"/></g>`) +
      (edge ? f(edge, 38) : '') +
      f(color, edge ? 20 : 16),
    shade,
    12,
  )
}

/** An open laptop: the screen lies behind the keys. `screen` is drawn on 900 × 560 units. */
export const laptop = (x, y, s, a, screen, shade, { body = c.gray100, far = 20 } = {}) => {
  const top = (f) => rect(-470, -640, 940, 630, 34, f)
  const base = (f) => rect(-490, 0, 980, 640, 40, f)
  const id = `laptop-${Math.round(x)}-${Math.round(y)}`
  const keys =
    [0, 1, 2, 3]
      .map((r) =>
        Array.from({ length: 12 }, (_, i) =>
          rect(-420 + i * 70.5, 50 + r * 66, 62, 56, 10, c.gray700),
        ).join(''),
      )
      .join('') +
    rect(-420, 314, 132, 56, 10, c.gray700) +
    rect(-279, 314, 485, 56, 10, c.gray700) +
    rect(214.5, 314, 203.5, 56, 10, c.gray700)
  return put(
    x,
    y,
    a,
    (f) => move(0, 0, top(f) + base(f), s),
    move(
      0,
      0,
      top(c.black) +
        move(-450, -600, inside(id, '<rect width="900" height="560" rx="10"/>', screen)) +
        base(body) +
        rect(-120, -10, 240, 20, 6, c.gray400) +
        rect(-440, 34, 880, 354, 16, c.gray300) +
        keys +
        rect(-150, 420, 300, 180, 16, c.gray200),
      s,
    ),
    shade,
    far,
  )
}

/** Signs of apps on 200 × 200 units, in one color `f`; `g` is that of the ground, for what is cut out. */
export const app = {
  mail: (f, g) => rect(36, 56, 128, 90, 12, f) + line('M44 68L100 112L156 68', g, 9),
  chat: (f) =>
    path(
      'M36 62A18 18 0 0 1 54 44H146A18 18 0 0 1 164 62V112A18 18 0 0 1 146 130H92L62 160V130H54A18 18 0 0 1 36 112Z',
      f,
    ),
  date: (f, g) =>
    rect(40, 48, 120, 112, 12, f) +
    rect(40, 76, 120, 8, 0, g) +
    [0, 1, 2, 3, 4, 5]
      .map((i) => circle(66 + (i % 3) * 34, 106 + Math.floor(i / 3) * 30, 8, g))
      .join(''),
  page: (f, g) => rect(52, 36, 96, 128, 10, f) + lines(68, 64, [64, 64, 44, 64], 9, 13, g),
  cloud: (f) =>
    circle(76, 112, 34, f) +
    circle(112, 92, 42, f) +
    circle(140, 116, 30, f) +
    rect(76, 108, 66, 38, 0, f),
  table: (f, g) =>
    rect(40, 48, 120, 104, 10, f) +
    rect(40, 78, 120, 7, 0, g) +
    rect(40, 112, 120, 7, 0, g) +
    rect(82, 48, 7, 104, 0, g),
  people: (f) =>
    circle(78, 78, 24, f) +
    circle(130, 84, 18, f) +
    path('M36 152C36 120 54 110 78 110S120 120 120 152Z', f) +
    path('M128 152C128 134 124 122 118 114C150 108 166 126 166 152Z', f),
  note: (f, g) =>
    rect(46, 42, 108, 116, 10, f) + line('M72 80L84 92L106 68M72 122L84 134L106 110', g, 9),
}

/** An app with its sign, as on the first page of a phone. */
export const tile = (x, y, s, name, ground, f, g) =>
  move(x, y, rect(0, 0, 200, 200, 44, ground) + app[name](f, g), s / 200)

/**
 * A button of our websites that leads on: straight where it begins, round where it points to (D-026).
 *
 * @param grow - By how much it is larger on every side, for the rings of the focus around it.
 */
export const button = (x, y, w, h, fill, grow = 0) => {
  const r = h / 2 + grow,
    end = short(x + w + grow - r),
    [top, bottom] = [y - grow, y + h + grow].map(short)
  return path(
    `M${short(x - grow)} ${top}H${end}A${r} ${r} 0 0 1 ${end} ${bottom}H${short(x - grow)}Z`,
    fill,
  )
}

/**
 * One of our drawings as a small picture, in a newspaper or on a website. It fills its place, and it brings nothing
 * yellow: only one thing of the large picture is yellow.
 *
 * @param id - A name that no other piece of the picture has.
 * @param svg - A whole drawing, as `picture()` returns it.
 * @param part - Which part of it shows, from its upper left corner: `x`, `y` and the width. Without it, its middle.
 */
export const printed = (id, x, y, w, h, r, svg, part) => {
  const [, W, H] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number),
    k = part ? w / part[2] : Math.max(w / W, h / H),
    [left, top] = part ?? [(W - w / k) / 2, (H - h / k) / 2],
    inner = svg
      .replace(/^<svg[^>]*>|<\/svg>$/g, '')
      .replace(/ id="/g, ` id="${id}-`)
      .replace(/url\(#/g, `url(#${id}-`)
  return inside(
    id,
    rect(x, y, w, h, r, c.black),
    move(x - left * k, y - top * k, inner, +k.toFixed(4)),
  )
}

/** The focus as people see it on our pages: a ring around one thing, with a gap. */
export const focus = (x, y, w, h, r, ring, gap) =>
  rect(x - 18, y - 18, w + 36, h + 36, r + 18, ring) +
  rect(x - 8, y - 8, w + 16, h + 16, r + 8, gap)

/** Somebody in a picture or a video, in one color `f`, or with clothes in `g`. */
export const portrait = (x, y, s, f, g) =>
  move(
    x,
    y,
    path('M-74 86C-74 34 -44 16 0 16S74 34 74 86Z', g ?? f) +
      (g && g !== f ? path('M-17 -10H17V18A17 15 0 0 1 -17 18Z', f) : '') +
      circle(0, -34, 40, f),
    s,
  )

/** The sign for „yes“ on a list. */
export const tick = (x, y, s, color, w = 12) =>
  line(`M${x} ${y + s * 0.5}L${x + s * 0.38} ${y + s * 0.88}L${x + s} ${y + s * 0.1}`, color, w)

/** The sign for „no“ on a list. */
export const cross = (x, y, s, color, w = 12) =>
  line(
    `M${x + s * 0.1} ${y + s * 0.1}L${x + s * 0.9} ${y + s * 0.9}M${x + s * 0.9} ${y + s * 0.1}L${x + s * 0.1} ${y + s * 0.9}`,
    color,
    w,
  )

/** A magnifier; `seen` is what people see through it, larger, and turned as the text below it. */
export const lens = (x, y, r, a, seen, shade) =>
  put(
    x,
    y,
    a,
    (f) => circle(0, 0, r, f) + rect(-24, r - 10, 48, r * 1.05, 24, f),
    rect(-17, r - 14, 34, 60, 0, c.gray400) +
      rect(-24, r + 34, 48, r * 0.8, 24, c.blue900) +
      circle(0, 0, r, c.blue900) +
      inside(
        `lens-${Math.round(x)}`,
        `<circle r="${r - 22}"/>`,
        rect(-r, -r, 2 * r, 2 * r, 0, c.white) + turn(0, 0, -a, seen),
      ),
    shade,
    20,
  )

/** A parasol from above, white and `color`. It stands high, so its shadow falls far away from it. */
export function parasol(x, y, R, color, shade, far = 120) {
  const spoke = (r, a) => point(0, 0, r, a).map(short).join(' ')
  const arch = (i) => `Q${spoke(R * 0.86, i * 45)} ${spoke(R, i * 45 + 22.5)}`
  const eight = (draw) => Array.from({ length: 8 }, (_, i) => draw(i)).join('')
  const wedge = (i, f) => path(`M0 0L${spoke(R, i * 45 - 22.5)}${arch(i)}Z`, f)
  const around = `M${spoke(R, -22.5)}${eight(arch)}Z`
  return (
    shadow(turn(x + far, y + far, 10, path(around, shade))) +
    thing(
      turn(
        x,
        y,
        10,
        `<g stroke="${c.blue900}" stroke-width="18" stroke-linejoin="round">${path(around, c.blue900)}</g>` +
          `<g stroke="${c.blue900}" stroke-width="9" stroke-linejoin="round">${eight((i) => wedge(i, i % 2 ? c.white : color))}</g>` +
          circle(0, 0, 22, c.blue900),
      ),
    )
  )
}
