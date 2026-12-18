#!/usr/bin/env python3
"""Measure x-height, stem width, thinnest strokes and stroke contrast of fonts.

Research tool of the design system of Digitale Barrierefreiheit e.V., written for
research/serif-typeface.md, section "Review 1: thin strokes and stroke contrast".

What is measured (lowercase, one instance per font and location)
-----------------------------------------------------------------
  x-height    top of the flat-topped 'x'
  cap height  top of 'H'
  stem        width of the left stem of 'n' (median of nine horizontal
              scanlines between 30 % and 50 % of the x-height; multiplied by
              the cosine of the italic angle for slanted styles)
  o top/bot   thinnest part of the upper and of the lower curve of 'o'
  n join      thinnest part of the arch of 'n'; in practice the hairline where
              the arch leaves the stem (its position is reported for checking).
              Empty for a cursive italic 'n' whose arch branches off low.
  e bar       thinnest part of the crossbar of 'e'
  serif       vertical thickness of the left foot serif of 'n', halfway between
              the stem and the tip of the serif (empty for sans faces)
  o side      thickest part of the sides of 'o' (for the "o contrast")
  contrast    stem / thinnest of (o top, o bottom, n join, e bar)
  curve contr stem / thinnest of (o top, o bottom, e bar); leaves out the join,
              which many designs thin on purpose (ink traps, sans junctions)
  blur model  share of its contrast that the thinnest stroke keeps when a
              Gaussian blur leaves the stem 80 % of its contrast. A bar of
              width w under a Gaussian blur with standard deviation s keeps
              erf(w / (2 * sqrt(2) * s)) of its contrast at its centre; s is
              chosen so that the stem keeps 0.8. A one-dimensional model to
              compare designs, not a simulation of any eye condition.

All lengths are reported in thousandths of an em (font units at 1000 UPM). The
tool also converts the thinnest stroke into CSS px at 16 px and 48 px font size
and into mm at 10 pt and 11 pt (1 pt = 0.3528 mm).

Method
------
1. A variable font is instanced with fontTools.varLib.instancer at the requested
   location. Axes that are not given are set to wght 400 and to their default
   value otherwise. The font is first subset to the measured letters (this only
   speeds up instancing; outlines are unchanged).
2. Every glyph outline is flattened into polygons: each Bezier curve becomes 32
   line segments (error below 0.1 font unit).
3. Stem and serif use scanline intersections with the flattened outline. The
   intersections are turned into ink runs with the non-zero winding rule, so
   overlapping contours (common in variable fonts) are handled correctly.
4. Thin strokes use one rule: a stroke separates two white areas, and its
   thinnest width is the shortest straight distance between these two white
   areas across the ink. This is automatically measured at right angles to the
   stroke, whatever its angle (oblique stress, diagonal joins), which plain
   horizontal or vertical scanlines are not. To find the white areas, the glyph
   is rasterized (default 4000 px per em, the non-zero rule again) and its white
   pixels are grouped into connected areas (4-neighbourhood):
     o top/bot  counter of 'o' against the space around it, in the upper and
                in the lower third of the counter height
     n join     counter of 'n' (closed by a temporary bar at 35 % of the
                x-height between the stem centres) against the space above the
                arch between the stem centres
     e bar      eye of 'e' (lower half) against the open space below the bar
   The distance between the centres of the nearest white boundary pixels minus
   one pixel is the stroke width (each centre lies on average half a pixel
   outside the ink). --selftest checks the whole chain on synthetic shapes of
   known width, including a rotated ring and overlapping contours.

Run
---
  python3 -m venv /path/to/venv
  /path/to/venv/bin/pip install fonttools brotli numpy   # brotli only for .woff2
  /path/to/venv/bin/python -I research/tools/stroke_contrast.py --selftest
  /path/to/venv/bin/python -I research/tools/stroke_contrast.py \\
      "/path/to/Literata[opsz,wght].ttf@opsz=12+24+48+72" \\
      "/path/to/SourceSerif4[opsz,wght].ttf@opsz=12+24+48+60" \\
      "brand/fonts/facit/Facit Regular.otf" \\
      "packages/css/fonts/inter/InterVariable.woff2@opsz=14+32" \\
      --json /path/to/results.json

A font argument is PATH or PATH@AXIS=VALUE,AXIS=VALUE. Several values for one
axis are joined with '+'; every combination becomes one instance. A static font
takes no location.

Font files are not part of the repository (apart from Inter): download them from
the google/fonts GitHub repository or from the foundries' own releases, into an
empty folder of their own, and treat them as untrusted data. Run Python with -I
(isolated mode: the current folder and PYTHONPATH are ignored) and keep this
script outside the download folder. Facit is licensed through Adobe Fonts: it may
be measured in place, but never copied anywhere (D-002).
"""

import argparse
import itertools
import json
import math
import os
import sys
from statistics import median

import numpy as np
from fontTools import subset
from fontTools.pens.basePen import BasePen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

LETTERS = "noexHl"
CURVE_STEPS = 32
PT_IN_MM = 25.4 / 72


# --- Outlines -----------------------------------------------------------------

class FlattenPen(BasePen):
  """Collects a glyph outline as closed polygons; curves become line segments."""

  def __init__(self, glyph_set=None, steps=CURVE_STEPS):
    super().__init__(glyph_set)
    self.steps = steps
    self.contours = []
    self._current = None

  def _moveTo(self, pt):
    self._current = [tuple(pt)]

  def _lineTo(self, pt):
    self._current.append(tuple(pt))

  def _curveToOne(self, p1, p2, p3):
    x0, y0 = self._current[-1]
    for i in range(1, self.steps + 1):
      t = i / self.steps
      u = 1 - t
      a, b, c, d = u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t
      self._current.append((a * x0 + b * p1[0] + c * p2[0] + d * p3[0],
                            a * y0 + b * p1[1] + c * p2[1] + d * p3[1]))

  def _qCurveToOne(self, p1, p2):
    x0, y0 = self._current[-1]
    for i in range(1, self.steps + 1):
      t = i / self.steps
      u = 1 - t
      a, b, c = u * u, 2 * u * t, t * t
      self._current.append((a * x0 + b * p1[0] + c * p2[0],
                            a * y0 + b * p1[1] + c * p2[1]))

  def _closePath(self):
    if self._current and len(self._current) > 2:
      self.contours.append(self._current)
    self._current = None

  _endPath = _closePath


def edges_of(contours):
  """All polygon edges as an array of rows (x0, y0, x1, y1)."""
  segments = []
  for contour in contours:
    for i, (x0, y0) in enumerate(contour):
      x1, y1 = contour[(i + 1) % len(contour)]
      if (x0, y0) != (x1, y1):
        segments.append((x0, y0, x1, y1))
  return np.array(segments, dtype=float)


def runs_at_y(edges, y):
  """Ink runs [(x_start, x_end), ...] of a horizontal scanline (non-zero rule)."""
  x0, y0, x1, y1 = edges.T
  crossing = (y0 <= y) != (y1 <= y)
  if not crossing.any():
    return []
  xs = x0[crossing] + (y - y0[crossing]) * (x1[crossing] - x0[crossing]) / (y1[crossing] - y0[crossing])
  direction = np.where(y1[crossing] > y0[crossing], 1, -1)
  order = np.argsort(xs, kind="stable")
  xs, winding = xs[order], np.cumsum(direction[order])
  runs = []
  for i in range(len(xs) - 1):
    if winding[i] != 0:  # inside the glyph between crossing i and i + 1
      if runs and abs(runs[-1][1] - xs[i]) < 1e-9:
        runs[-1][1] = xs[i + 1]  # overlapping contours: merge contiguous runs
      else:
        runs.append([xs[i], xs[i + 1]])
  return [(a, b) for a, b in runs if b - a > 1e-9]


def runs_at_x(edges, x):
  """Ink runs [(y_start, y_end), ...] of a vertical scanline."""
  return runs_at_y(edges[:, [1, 0, 3, 2]], x)


# --- Raster and white areas -----------------------------------------------------

class Raster:
  """Glyph rasterized with the non-zero rule; pixel (row, col) has its centre at
  x = ox + (col + 0.5) / scale, y = oy + (row + 0.5) / scale (rows grow upwards)."""

  def __init__(self, contours, scale, margin):
    points = np.array([p for contour in contours for p in contour])
    self.scale = scale
    self.ox = points[:, 0].min() - margin
    self.oy = points[:, 1].min() - margin
    width = int(math.ceil((points[:, 0].max() + margin - self.ox) * scale)) + 1
    height = int(math.ceil((points[:, 1].max() + margin - self.oy) * scale)) + 1
    e = edges_of(contours)
    ex0, ex1 = (e[:, 0] - self.ox) * scale, (e[:, 2] - self.ox) * scale
    ey0, ey1 = (e[:, 1] - self.oy) * scale, (e[:, 3] - self.oy) * scale
    direction = np.where(ey1 > ey0, 1, -1)
    self.ink = np.zeros((height, width), dtype=bool)
    for row in range(height):
      yc = row + 0.5
      m = (ey0 <= yc) != (ey1 <= yc)
      if not m.any():
        continue
      xs = ex0[m] + (yc - ey0[m]) * (ex1[m] - ex0[m]) / (ey1[m] - ey0[m])
      order = np.argsort(xs, kind="stable")
      xs, winding = xs[order], np.cumsum(direction[m][order])
      for i in np.flatnonzero(winding[:-1] != 0):
        c0 = max(int(math.ceil(xs[i] - 0.5)), 0)
        c1 = min(int(math.ceil(xs[i + 1] - 0.5)), width)
        self.ink[row, c0:c1] = True

  def px(self, x, y):
    return (x - self.ox) * self.scale, (y - self.oy) * self.scale

  def font_units(self, px, py):
    return self.ox + px / self.scale, self.oy + py / self.scale


def white_areas(ink):
  """Label the connected white areas (4-neighbourhood) with run-length union-find.
  Returns (labels, outside_label); label 0 is ink."""
  height, width = ink.shape
  parent = []

  def find(a):
    while parent[a] != a:
      parent[a] = parent[parent[a]]
      a = parent[a]
    return a

  runs, previous = [], []
  for row in range(height):
    edges = np.diff(np.concatenate(([0], (~ink[row]).astype(np.int8), [0])))
    starts, ends = np.flatnonzero(edges == 1), np.flatnonzero(edges == -1)
    current, j = [], 0
    for s, e in zip(starts, ends):
      rid = len(parent)
      parent.append(rid)
      while j < len(previous) and previous[j][1] <= s:
        j += 1
      k = j
      while k < len(previous) and previous[k][0] < e:  # columns overlap: connected
        ra, rb = find(rid), find(previous[k][2])
        if ra != rb:
          parent[max(ra, rb)] = min(ra, rb)
        k += 1
      current.append((s, e, rid))
      runs.append((row, s, e, rid))
    previous = current
  labels = np.zeros((height, width), dtype=np.int32)
  ids = {}
  for row, s, e, rid in runs:
    labels[row, s:e] = ids.setdefault(find(rid), len(ids) + 1)
  return labels, int(labels[0, 0])


def boundary(labels, label, ink):
  """Centres (x, y) in pixels of the white pixels of an area that touch ink."""
  touches = np.zeros_like(ink)
  touches[1:, :] |= ink[:-1, :]
  touches[:-1, :] |= ink[1:, :]
  touches[:, 1:] |= ink[:, :-1]
  touches[:, :-1] |= ink[:, 1:]
  rows, cols = np.nonzero((labels == label) & touches)
  return np.column_stack((cols + 0.5, rows + 0.5))


def nearest(a, b, chunk=256):
  """Shortest distance between two point sets and the pair of points."""
  if len(a) == 0 or len(b) == 0:
    return None, None
  best, pair = np.inf, None
  for i in range(0, len(a), chunk):
    block = a[i:i + chunk]
    d2 = (block[:, None, 0] - b[None, :, 0]) ** 2 + (block[:, None, 1] - b[None, :, 1]) ** 2
    k = int(np.argmin(d2))
    if d2.flat[k] < best:
      best = d2.flat[k]
      ia, ib = divmod(k, len(b))
      pair = (block[ia], b[ib])
  return math.sqrt(best), pair


def holes_by_size(labels, outside):
  ids, counts = np.unique(labels[labels > 0], return_counts=True)
  return [int(i) for _, i in sorted(zip(counts, ids), reverse=True) if i != outside]


def stroke_width(distance_px, scale):
  return (distance_px - 1) / scale


# --- Measurements -------------------------------------------------------------

def measure_o(contours, scale):
  """Thinnest top and bottom curve and thickest side of 'o' (font units)."""
  r = Raster(contours, scale, margin=20)
  labels, outside = white_areas(r.ink)
  holes = holes_by_size(labels, outside)
  if not holes:
    return None
  a = boundary(labels, holes[0], r.ink)
  b = boundary(labels, outside, r.ink)
  # Upper and lower third of the counter height: the curves, not the sides.
  y_upper = a[:, 1].min() + 2 / 3 * (a[:, 1].max() - a[:, 1].min())
  y_lower = a[:, 1].min() + 1 / 3 * (a[:, 1].max() - a[:, 1].min())
  top, _ = nearest(a[a[:, 1] >= y_upper], b[b[:, 1] >= y_upper])
  bottom, _ = nearest(a[a[:, 1] <= y_lower], b[b[:, 1] <= y_lower])
  # Thickest side: horizontal scanlines through the middle 30 % of the counter.
  e = edges_of(contours)
  _, y_low = r.font_units(0, a[:, 1].min())
  _, y_high = r.font_units(0, a[:, 1].max())
  sides = []
  for y in np.linspace(y_low + 0.35 * (y_high - y_low), y_low + 0.65 * (y_high - y_low), 11):
    runs = runs_at_y(e, y)
    if len(runs) >= 2:
      sides += [runs[0][1] - runs[0][0], runs[-1][1] - runs[-1][0]]
  return {
    "o_top": stroke_width(top, scale),
    "o_bottom": stroke_width(bottom, scale),
    "o_side": max(sides) if sides else None,
  }


def measure_n(contours, xh, scale, italic_angle=0.0):
  """Stem, arch hairline (join) and foot serif of 'n' (font units). Horizontal
  scanlines cut a slanted stem obliquely, so stem widths are multiplied by the
  cosine of the italic angle."""
  e = edges_of(contours)
  slant = math.cos(math.radians(italic_angle))
  left, right, roman = [], [], True
  for y in np.linspace(0.30 * xh, 0.50 * xh, 9):
    runs = runs_at_y(e, y)
    if len(runs) >= 2:
      left.append(runs[0])
      right.append(runs[-1])
      roman &= len(runs) == 2  # a cursive italic 'n' branches low: no roman join
  if not left:
    return None
  l1, r1 = median(a for a, _ in left), median(b for _, b in left)
  l2, r2 = median(a for a, _ in right), median(b for _, b in right)
  result = {"stem": slant * median(b - a for a, b in left),
            "stem_right": slant * median(b - a for a, b in right)}
  if not roman:
    return result

  # Arch: close the counter with a temporary bar, then measure counter -> space above.
  r = Raster(contours, scale, margin=20)
  ink = r.ink.copy()
  xa, _ = r.px((l1 + r1) / 2, 0)
  xb, y_close = r.px((l2 + r2) / 2, 0.35 * xh)
  ink[:int(y_close), int(xa):int(math.ceil(xb))] = True
  labels, outside = white_areas(ink)
  holes = holes_by_size(labels, outside)
  if holes:
    a = boundary(labels, holes[0], ink)
    b = boundary(labels, outside, ink)
    b = b[(b[:, 0] > xa) & (b[:, 0] < xb) & (b[:, 1] > y_close)]
    d, pair = nearest(a, b)
    if d is not None:
      mx, my = r.font_units((pair[0][0] + pair[1][0]) / 2, (pair[0][1] + pair[1][1]) / 2)
      result["n_join"] = stroke_width(d, scale)
      result["n_join_where"] = {"x_in_counter": (mx - r1) / (l2 - r1), "y_of_xheight": my / xh}

  # Foot serif: vertical scanline halfway between the serif tip and the stem.
  base_runs = runs_at_y(e, 0.01 * xh)
  if base_runs:
    tip = base_runs[0][0]
    if l1 - tip > 0.02 * xh:
      runs = runs_at_x(e, (tip + l1) / 2)
      if runs and runs[0][0] < 0.02 * xh:
        result["serif"] = runs[0][1] - runs[0][0]
  return result


def measure_e(contours, scale):
  """Thinnest part of the crossbar of 'e' (font units)."""
  r = Raster(contours, scale, margin=20)
  labels, outside = white_areas(r.ink)
  holes = holes_by_size(labels, outside)
  if not holes:
    return None
  eye = boundary(labels, holes[0], r.ink)
  ycen = (eye[:, 1].min() + eye[:, 1].max()) / 2
  x_min, x_max = eye[:, 0].min(), eye[:, 0].max()
  b = boundary(labels, outside, r.ink)
  b = b[(b[:, 0] >= x_min) & (b[:, 0] <= x_max) & (b[:, 1] < ycen)]
  d, _ = nearest(eye[eye[:, 1] < ycen], b)
  return None if d is None else stroke_width(d, scale)


def measure_glyphs(outline, upm, px_per_em, xh=None, italic_angle=0.0):
  """Run all measurements; outline(char) returns the flattened contours."""
  scale = px_per_em / upm  # pixels per font unit
  ymax = lambda contours: max(y for c in contours for _, y in c)
  m = {"upm": upm}
  m["x_height"] = xh if xh is not None else ymax(outline("x"))
  if xh is None:
    m["cap_height"] = ymax(outline("H"))
  m.update(measure_n(outline("n"), m["x_height"], scale, italic_angle) or {})
  m.update(measure_o(outline("o"), scale) or {})
  m["e_bar"] = measure_e(outline("e"), scale)
  return m


def derive(m):
  """Shares of the em, contrast and physical sizes."""
  upm = m["upm"]
  em = {k: (v / upm if isinstance(v, (int, float)) and k != "upm" else v) for k, v in m.items()}
  thin = {k: em.get(k) for k in ("o_top", "o_bottom", "n_join", "e_bar") if em.get(k) is not None}
  if not thin or not em.get("stem"):
    return em
  key = min(thin, key=thin.get)
  t = thin[key]
  curves = [em[k] for k in ("o_top", "o_bottom", "e_bar") if em.get(k) is not None]
  # Blur model: erf(x_stem) = 0.8 with x_stem = 0.906194; a stroke of width w keeps
  # erf(0.906194 * w / stem).
  keeps = lambda w: math.erf(0.906194 * w / em["stem"])
  em.update({
    "thinnest": t,
    "thinnest_is": key,
    "contrast": em["stem"] / t,
    "thinnest_curve": min(curves) if curves else None,
    "curve_contrast": em["stem"] / min(curves) if curves else None,
    "blur_keeps_thinnest": keeps(t),
    "blur_keeps_curve": keeps(min(curves)) if curves else None,
    "o_contrast": (em["o_side"] / min(em["o_top"], em["o_bottom"])) if em.get("o_side") else None,
    "thinnest_pct_x": 100 * t / em["x_height"],
    "stem_pct_x": 100 * em["stem"] / em["x_height"],
    "x_over_cap": em["x_height"] / em["cap_height"] if em.get("cap_height") else None,
    "px_16": t * 16,
    "px_48": t * 48,
    "mm_10pt": t * 10 * PT_IN_MM,
    "mm_11pt": t * 11 * PT_IN_MM,
  })
  return em


# --- Fonts --------------------------------------------------------------------

def parse_spec(spec):
  """'PATH@opsz=12+24,wght=400' -> (path, [ {opsz: 12, wght: 400}, {opsz: 24, ...} ])."""
  path, _, loc = spec.partition("@")
  if not loc:
    return path, [{}]
  axes = {}
  for part in loc.split(","):
    tag, _, values = part.partition("=")
    axes[tag.strip()] = [float(v) for v in values.split("+")]
  tags = list(axes)
  return path, [dict(zip(tags, combo)) for combo in itertools.product(*(axes[t] for t in tags))]


def load_instance(path, location):
  font = TTFont(path)
  name = font["name"]
  family = str(name.getDebugName(16) or name.getDebugName(1))
  version = str(name.getDebugName(5)).split(";")[0].replace("Version ", "")
  used = {}
  if "fvar" in font:
    opts = subset.Options()
    opts.layout_features = []
    opts.hinting = False
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    subsetter = subset.Subsetter(opts)
    subsetter.populate(text=LETTERS)
    subsetter.subset(font)
    for axis in font["fvar"].axes:
      value = location.get(axis.axisTag, 400.0 if axis.axisTag == "wght" else axis.defaultValue)
      used[axis.axisTag] = min(max(value, axis.minValue), axis.maxValue)
    unknown = set(location) - set(used)
    if unknown:
      raise SystemExit(f"{path}: no axis {', '.join(sorted(unknown))}")
    font = instancer.instantiateVariableFont(font, used, inplace=False, static=True)
  elif location:
    raise SystemExit(f"{path} is a static font and takes no location")
  glyph_set = font.getGlyphSet()
  cmap = font.getBestCmap()

  def outline(char):
    pen = FlattenPen(glyph_set)
    glyph_set[cmap[ord(char)]].draw(pen)
    return pen.contours

  return family, version, used, font["head"].unitsPerEm, outline, font["post"].italicAngle


def measure_spec(spec, px_per_em):
  path, locations = parse_spec(spec)
  results = []
  for location in locations:
    family, version, used, upm, outline, italic_angle = load_instance(path, location)
    m = measure_glyphs(outline, upm, px_per_em, italic_angle=italic_angle)
    row = derive(m)
    row.update({"family": family, "version": version, "file": os.path.basename(path),
                "location": {k: round(v, 2) for k, v in used.items()}})
    results.append(row)
    print(f"measured {family} {version} {row['location'] or 'static'}", file=sys.stderr)
  return results


# --- Output -------------------------------------------------------------------

def markdown(rows):
  def k(v):  # thousandths of an em
    return "–" if v is None else f"{1000 * v:.0f}"

  def f(v, digits=2):
    return "–" if v is None else f"{v:.{digits}f}"

  head = ("| Font | Instance | x/em | x/cap | stem | o top | o bottom | n join | e bar | serif "
          "| thinnest | stem/thinnest | stem/curve | thinnest % x | px @16 | px @48 | mm @10 pt | mm @11 pt |")
  lines = [head, "|" + "---|" * (head.count("|") - 1)]
  for r in rows:
    loc = ", ".join(f"{t} {v:g}" for t, v in r["location"].items() if t in ("opsz", "wght", "wdth", "GRAD")) or "static"
    lines.append(
      f"| {r['family']} {r['version']} | {loc} | {f(r['x_height'], 3)} | {f(r.get('x_over_cap'))} "
      f"| {k(r.get('stem'))} | {k(r.get('o_top'))} | {k(r.get('o_bottom'))} | {k(r.get('n_join'))} "
      f"| {k(r.get('e_bar'))} | {k(r.get('serif'))} | {k(r.get('thinnest'))} | {f(r.get('contrast'))} "
      f"| {f(r.get('curve_contrast'))} | {f(r.get('thinnest_pct_x'), 1)} | {f(r.get('px_16'))} "
      f"| {f(r.get('px_48'))} | {f(r.get('mm_10pt'), 3)} | {f(r.get('mm_11pt'), 3)} |")
  return "\n".join(lines)


# --- Self-test ----------------------------------------------------------------

def rect(x0, y0, x1, y1, clockwise=False):
  pts = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
  return pts[::-1] if clockwise else pts


def rotated_square(cx, cy, half, angle_deg, clockwise=False):
  a = math.radians(angle_deg)
  pts = []
  for dx, dy in ((-half, -half), (half, -half), (half, half), (-half, half)):
    pts.append((cx + dx * math.cos(a) - dy * math.sin(a), cy + dx * math.sin(a) + dy * math.cos(a)))
  return pts[::-1] if clockwise else pts


def circle(cx, cy, radius, clockwise=False, steps=720):
  pts = [(cx + radius * math.cos(2 * math.pi * i / steps), cy + radius * math.sin(2 * math.pi * i / steps))
         for i in range(steps)]
  return pts[::-1] if clockwise else pts


def selftest(px_per_em):
  """Synthetic letters with known stroke widths (font units, UPM 1000)."""
  glyphs = {
    # 'o': a rectangular ring, 50 units top and bottom, 100 units at the sides.
    "o": [rect(0, 0, 600, 700), rect(100, 50, 500, 650, clockwise=True)],
    # 'n': three overlapping rectangles (tests the non-zero rule): stems 100,
    # flat arch 30 units thick, foot serif 20 units thick reaching 60 units left.
    "n": [rect(0, 0, 100, 500), rect(300, 0, 400, 470), rect(50, 440, 350, 470), rect(-60, 0, 100, 20)],
    # 'e': rectangles forming an eye above a 40 units bar and an open aperture.
    "e": [rect(0, 0, 100, 500), rect(0, 400, 500, 500), rect(400, 220, 500, 500),
          rect(100, 220, 500, 260), rect(0, 0, 500, 100)],
  }
  expected = {"stem": 100, "o_top": 50, "o_bottom": 50, "o_side": 100, "n_join": 30, "e_bar": 40, "serif": 20}
  m = measure_glyphs(lambda c: glyphs[c], 1000, px_per_em, xh=500)
  ok = True
  for key, want in expected.items():
    got = m.get(key)
    good = got is not None and abs(got - want) <= 1.0
    ok &= good
    print(f"{'ok  ' if good else 'FAIL'} {key:9s} expected {want:6.1f} measured {got if got is None else round(got, 2)}")
  # Rotated square ring: perpendicular width 37 units at every angle.
  # Eccentric circular rings: the curve is 30 units at the top (counter moved up)
  # or at the bottom (counter moved down) and grows towards the sides.
  rings = [
    ("ring rotated by 30 degrees", [rotated_square(400, 400, 300, 30),
                                    rotated_square(400, 400, 263, 30, clockwise=True)], ("o_top", "o_bottom"), 37),
    ("circular ring, counter moved up", [circle(400, 400, 300), circle(400, 415, 255, True)], ("o_top",), 30),
    ("circular ring, counter moved down", [circle(400, 400, 300), circle(400, 385, 255, True)], ("o_bottom",), 30),
  ]
  for label, contours, keys, want in rings:
    o = measure_o(contours, px_per_em / 1000)
    for key in keys:
      good = abs(o[key] - want) <= 1.0
      ok &= good
      print(f"{'ok  ' if good else 'FAIL'} {key:9s} expected {want:6.1f} measured {round(o[key], 2)} ({label})")
  print("self-test passed" if ok else "self-test FAILED")
  return ok


def main():
  parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
  parser.add_argument("fonts", nargs="*", help="PATH or PATH@axis=value+value,axis=value")
  parser.add_argument("--px-per-em", type=float, default=4000, help="raster resolution (default 4000)")
  parser.add_argument("--json", help="write all values to this JSON file")
  parser.add_argument("--selftest", action="store_true", help="check the method on synthetic shapes")
  args = parser.parse_args()
  if args.selftest:
    sys.exit(0 if selftest(args.px_per_em) else 1)
  if not args.fonts:
    parser.error("give at least one font, or --selftest")
  rows = [row for spec in args.fonts for row in measure_spec(spec, args.px_per_em)]
  print(markdown(rows))
  if args.json:
    with open(args.json, "w", encoding="utf-8") as out:
      json.dump(rows, out, indent=2, ensure_ascii=False)


if __name__ == "__main__":
  main()
