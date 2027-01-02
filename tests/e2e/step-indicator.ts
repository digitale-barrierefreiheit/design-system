/**
 * Step Indicators (docs/komponenten/step-indicator.md, D-124) with any number of steps, built as their page prints them,
 * for the tests in every engine: which of the three looks stands in a line of which width, that every name stays in view
 * there and whole inside its own piece, where each piece ends, also from right to left, that the line between two circles
 * reaches both, how strong thin lines are at the scalings of a screen, that the letters of a name keep clear of the frame
 * around the open arrow, also where that is stronger, that such a name carries the color of its arrow, which nobody sees,
 * and that numbers and marks stand in the middle of their piece, a check mark right before the name of its step.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { computed, farthestApart, LOOKS_THE_SAME, painted, shownAt } from './contrast'
import { TEXT_SPACING, withLargeText } from './reader-settings'
import { openWithStyles } from './samples'

/** The three looks, as the interface for Vue names them. */
export const LOOKS = ['bar', 'circles', 'arrows'] as const
export type Look = (typeof LOOKS)[number]

/**
 * Builds a Step Indicator as its page prints it.
 *
 * @param step - The open step, from 1 on.
 * @param steps - How many steps there are, or their names.
 * @param look - Its look.
 * @returns Its HTML.
 */
export function stepIndicator(
  step: number,
  steps: number | readonly string[],
  look: Look = 'bar',
): string {
  const names = typeof steps === 'number' ? [] : steps
  const count = typeof steps === 'number' ? steps : steps.length
  const each = (write: (index: number, mark: string) => string) =>
    Array.from({ length: count }, (_, index) =>
      write(index, index + 1 === step ? ' aria-current="step"' : ''),
    ).join('')
  const hidden = (words: string) => `<span class="visually-hidden">${words}</span>`
  const list = each((index, mark) => {
    const end = index + 1 < step ? hidden(', erledigt') : ''
    return `<li${mark}>${names[index]}${end}</li>`
  })
  return (
    `<div class="step-indicator${look === 'bar' ? '' : ` step-indicator-with-${look}`}">` +
    `<p class="step-indicator-words">Schritt ${step} von ${count}${names.length ? hidden(`: ${names[step - 1]}`) : ''}</p>` +
    `<div class="step-indicator-sign" aria-hidden="true">${each((_, mark) => `<span${mark}></span>`)}</div>` +
    `${names.length ? `<ol class="step-indicator-names" role="list">${list}</ol>` : ''}</div>`
  )
}

/** Opens a page with signs, each in a line of a certain width, one below the other. */
async function openInLines(
  page: Page,
  signs: { width: number; html: string }[],
  { style = '', direction = 'ltr' } = {},
): Promise<void> {
  await openWithStyles(
    page,
    `${style}<script>document.dir = '${direction}'</script><main style="display: grid; gap: 24px; padding: 24px">${signs
      .map(({ width, html }) => `<div style="inline-size: ${width}px">${html}</div>`)
      .join('')}</main>`,
  )
}

/**
 * Reads of every sign on a page which look it has, how many of its names people see, whether each of them stands at its own
 * step or all in a row below the sign, what stands in each piece and before each name – the number of the step, our check
 * mark or nothing –, and how far something leaves the line.
 *
 * @param page - A page.
 * @param selector - Which signs.
 * @returns One entry for each sign.
 */
export const readSigns = (page: Page, selector = '.step-indicator') =>
  page.locator(selector).evaluateAll((signs) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const isMirrored = document.dir === 'rtl'
    return signs.map((sign) => {
      const steps = [...sign.querySelectorAll('.step-indicator-sign > *')]
      const entries = [...sign.querySelectorAll('.step-indicator-names > li')]
      const box = sign.getBoundingClientRect()
      const startOf = (element: Element) => {
        const { left, right } = element.getBoundingClientRect()
        return isMirrored ? right : left
      }
      // The words of an entry without the hidden ones behind them, line by line.
      const words = entries.map((entry) => {
        const range = document.createRange()
        range.selectNodeContents(entry.firstChild!)
        return [...range.getClientRects()]
      })
      const beyond = (boxes: DOMRect[]) =>
        Math.max(0, ...boxes.flatMap(({ left, right }) => [box.left - left, right - box.right]))
      const isAtSteps = entries.every(
        (entry, index) => Math.abs(startOf(entry) - startOf(steps[index])) < 0.6,
      )
      const shows = (element: Element, part: string) => {
        const { content } = getComputedStyle(element, part)
        return content.includes('counter') ? 'number' : content === '""' ? 'mark' : '–'
      }
      // The box of a part or a circle stands before its check mark, and holds the number of a circle.
      const inPiece = (step: Element) =>
        shows(step, '::before') === 'number' ? 'number' : shows(step, '::after')
      return {
        look:
          getComputedStyle(steps[0]).clipPath !== 'none'
            ? 'arrows'
            : parseFloat(getComputedStyle(steps[0], '::before').height) > 2 * rem
              ? 'circles'
              : 'bar',
        names: words.filter(
          (lines, index) =>
            entries[index].checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
            // The box of a font is a little higher than its line.
            lines.every(
              ({ width, height, top, bottom }) =>
                width > 4 && height > 8 && top >= box.top && bottom <= box.bottom + height / 10,
            ) &&
            beyond(lines) < 0.1,
        ).length,
        place: !entries.length ? 'nowhere' : isAtSteps ? 'at their steps' : 'in a row',
        inPieces: steps.map(inPiece).join(' '),
        beforeNames: entries.map((entry) => shows(entry, '::before')).join(' '),
        outside: beyond([...steps.map((step) => step.getBoundingClientRect()), ...words.flat()]),
      }
    })
  })

/** The widths in px, with text of the usual size, from which on a line has room, as the page names them. */
export const ROOM = { signs: 296, manySigns: 488, names: 608 }

/** As wide as the fields of a form: the widest sign. */
const WIDEST = 612

/** Names of steps, the longest first that the page allows: twelve letters. */
const NAMES = ['Anmeldedaten', 'Abholort', 'Teilnehmende', 'Adresse', 'Prüfen']

/** Names that take two lines in an arrow. */
const LONG_NAMES = [
  'Deine große Bestellung',
  'Anlage zum Antrag',
  'Persönliche Daten',
  'Prüfen und senden',
]

/**
 * Checks which look a sign has in a line of which width, and where its names stand, on both sides of every width that the
 * page names, also with text twice as large: a bar where circles and arrows have no room, and all names in a row with their
 * numbers where not each of them has room at its own step. None of them is missing in any line, as WCAG 1.4.10 asks (F102).
 * A circle and an arrow show the number of their step or a check mark. A name in an arrow takes the place of the number, and
 * the check mark stands before it.
 *
 * @param page - A page.
 */
export async function checkLooks(page: Page): Promise<void> {
  for (const scale of [1, 2]) {
    const lines = [100, 150, ...Object.values(ROOM).flatMap((width) => [width - 1, width])].flatMap(
      (width) =>
        [3, 4, 5, 6, 8, 9, 12].flatMap((count) =>
          LOOKS.flatMap((look) =>
            [false, true].map((hasNames) => ({
              width: width * scale,
              at: width,
              count,
              look,
              hasNames,
            })),
          ),
        ),
    )
    await page.setViewportSize({ width: 800 * scale, height: 900 })
    await openInLines(
      page,
      lines.map(({ width, count, look, hasNames }) => ({
        width,
        html: stepIndicator(
          2,
          hasNames ? Array.from({ length: count }, (_, index) => NAMES[index % 5]) : count,
          look,
        ),
      })),
      { style: scale === 2 ? await withLargeText(page) : '' },
    )
    const seen = await readSigns(page)
    const tell = (line: (typeof lines)[number], sign: unknown) =>
      `${line.width} px, ${line.count} ${line.look}${line.hasNames ? ' with names' : ''}: ${JSON.stringify(sign)}`
    expect(seen.map(({ outside, ...sign }, index) => tell(lines[index], sign))).toEqual(
      lines.map((line) => {
        const hasSigns =
          (line.count <= 5 && line.at >= ROOM.signs) ||
          (line.count <= 8 && line.at >= ROOM.manySigns)
        const isAtSteps = line.at >= ROOM.names && line.count <= (line.look === 'arrows' ? 4 : 5)
        const isInArrows = line.hasNames && isAtSteps && line.look === 'arrows'
        // The first step is done, the second one is open.
        const each = (done: string, others = done) =>
          [done, ...Array(line.count - 1).fill(others)].join(' ')
        return tell(line, {
          look: hasSigns ? line.look : 'bar',
          names: line.hasNames ? line.count : 0,
          place: !line.hasNames ? 'nowhere' : isAtSteps ? 'at their steps' : 'in a row',
          inPieces:
            !hasSigns || line.look === 'bar' || isInArrows ? each('–') : each('mark', 'number'),
          beforeNames: !line.hasNames
            ? ''
            : isInArrows
              ? each('mark', '–')
              : each(isAtSteps ? '–' : 'number'),
        })
      }),
    )
    expect(Math.max(...seen.map(({ outside }) => outside)), 'px beyond the line').toBeLessThan(0.1)
  }
}

/** The sign and a field below it in a form, as on a page with a question. */
const inForm = (html: string) =>
  `<main class="page-content"><div class="form">${html}<div class="field"><label class="field-label" for="name">Wie heißt du?</label><input class="field-input" id="name"></div></div></main>`

/**
 * Checks that each name stands at its step in a form as soon as the window has room for a form of the usual width, however
 * far people have enlarged the page or made it smaller: browsers round widths then, and a sign that needed all of the form
 * would change its look from one zoom to the next.
 *
 * @param page - A page, of whose browser this opens windows.
 */
export async function checkZooms(page: Page): Promise<void> {
  await openWithStyles(page, '')
  const baseURL = new URL(page.url()).origin
  for (const zoom of [0.5, 0.67, 0.75, 0.8, 0.9, 1.1, 1.25, 1.33, 1.5, 1.7]) {
    const context = await page
      .context()
      .browser()!
      .newContext({
        baseURL,
        deviceScaleFactor: zoom,
        viewport: { width: Math.round(1280 / zoom), height: 900 },
      })
    const tab = await context.newPage()
    await openWithStyles(
      tab,
      inForm(LOOKS.map((look) => stepIndicator(2, NAMES.slice(0, 4), look)).join('')),
    )
    expect(
      (await readSigns(tab)).map(({ look, place }) => `${look} ${place}`),
      `a zoom of ${zoom}`,
    ).toEqual(LOOKS.map((look) => `${look} at their steps`))
    const ends = await tab
      .locator('.step-indicator, .field-input')
      .evaluateAll((all) => all.map((element) => element.getBoundingClientRect().right))
    expect(Math.max(...ends) - Math.min(...ends), 'ends with the field').toBeLessThan(0.1)
    await context.close()
  }
}

/** How deep the tip of an arrow is, and how far a seam draws it back along the row, as shares of a rem. */
const TIP = 1.125
const SEAM = 0.25 * Math.SQRT2

/**
 * Where the slanted and the round edges of arrows lie at a height, from the start and from the end of their boxes. In a
 * page this has to be a text, because a test cannot hand on a function.
 */
const EDGES = `(piece, y) => {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
  const { top, height } = piece.getBoundingClientRect()
  const half = height / 2
  const away = Math.min(half, Math.abs(y - top - half))
  const slant = (${TIP} * rem * away) / half
  const isDone = !piece.matches('[aria-current], [aria-current] ~ *')
  return [
    piece.previousElementSibling ? ${TIP} * rem - slant : 0,
    piece.nextElementSibling
      ? slant + (isDone ? ${SEAM} * rem : 0)
      : half - Math.sqrt(half ** 2 - away ** 2),
  ]
}`

/**
 * Checks that every name that stands at its step stays inside its own piece – below its part of the bar or its circle, or
 * within the slanted and round edges of its arrow –, and that no word of twelve letters breaks in the narrowest line where
 * it does. In a row below the sign no word breaks while its line has room for it, without its number if need be, and no
 * name touches the next.
 *
 * @param page - A page.
 */
export async function checkNames(page: Page): Promise<void> {
  await page.setViewportSize({ width: 800, height: 900 })
  const long = NAMES[0]
  for (const [setting, names, style] of [
    ['one word', [long, long, long, long, long], ''],
    [
      'two words',
      ['Deine Daten', 'Deine Wünsche', 'Ort und Zeit', 'Deine Bestellung', 'Prüfen'],
      '',
    ],
    ['text spacing', [long, 'Abholort', long, 'Adresse', long], `<style>${TEXT_SPACING}</style>`],
  ] as const)
    for (const direction of ['ltr', 'rtl']) {
      const signs = [ROOM.names, WIDEST].flatMap((width) =>
        LOOKS.flatMap((look) =>
          [3, 4, 5]
            .filter((count) => look !== 'arrows' || count < 5)
            .flatMap((count) =>
              Array.from({ length: count }, (_, index) => ({
                width,
                html: stepIndicator(index + 1, names.slice(0, count), look),
              })),
            ),
        ),
      )
      await openInLines(page, signs, { style, direction })
      const entries = await page.locator('.step-indicator').evaluateAll((all, edges) => {
        const edgesAt: (piece: Element, y: number) => number[] = new Function(`return ${edges}`)()
        const isMirrored = document.dir === 'rtl'
        return all.flatMap((sign) => {
          const pieces = [...sign.querySelectorAll('.step-indicator-sign > *')]
          return [...sign.querySelectorAll('.step-indicator-names > li')].map((entry, index) => {
            const piece = pieces[index]
            const words = document.createRange()
            words.selectNodeContents(entry.firstChild!)
            const lines = [...words.getClientRects()]
            const isArrow = getComputedStyle(piece).clipPath !== 'none'
            // A name below its circle has the room up to the next one.
            const { left, right } = (isArrow ? piece : entry).getBoundingClientRect()
            // Capitals stand in the middle of their line and are 0.72 times as high as their type.
            const half = 0.36 * parseFloat(getComputedStyle(entry).fontSize)
            const free = lines.flatMap((line) =>
              [-half, 0, half].flatMap((away) => {
                const y = (line.top + line.bottom) / 2 + away
                const sides = [line.left - left, right - line.right]
                if (isMirrored) sides.reverse()
                return (isArrow ? edgesAt(piece, y) : [0, 0]).map(
                  (edge, side) => sides[side] - edge,
                )
              }),
            )
            return { name: words.toString(), rows: lines.length, isArrow, free: Math.min(...free) }
          })
        })
      }, EDGES)
      expect(entries.length).toBeGreaterThan(50)
      expect(
        entries.filter(({ free, isArrow }) =>
          isArrow && setting !== 'text spacing' ? free < 2 : free < -0.05,
        ),
        `outside their piece, or closer than 2 px to the edge of an arrow, ${setting}, ${direction}`,
      ).toEqual([])
      if (setting === 'one word')
        expect(
          entries.filter(({ rows }) => rows > 1),
          `broken, ${direction}`,
        ).toEqual([])
    }

  const widths = Array.from({ length: 51 }, (_, index) => 100 + 10 * index)
  await openInLines(
    page,
    widths.map((width) => ({ width, html: stepIndicator(2, [...NAMES, 'Deine Bestellung']) })),
  )
  const rows = await page.locator('.step-indicator-names').evaluateAll((lists) =>
    lists.map((list) =>
      [...list.children].map((entry) => {
        const words = document.createRange()
        words.selectNodeContents(entry.firstChild!)
        const { left, right, top } = entry.getBoundingClientRect()
        const isOneWord = !/\s/.test(words.toString().trim())
        return {
          ...{ left, right, top, lines: words.getClientRects().length },
          // The number of a single word may stand alone on the line above it.
          needs: isOneWord ? words.getBoundingClientRect().width : right - left,
        }
      }),
    ),
  )
  const natural = rows.at(-1)!.map(({ needs }) => needs)
  for (const [index, entries] of rows.entries())
    for (const [step, { left, right, top, lines }] of entries.entries()) {
      const where = `name ${step + 1} in a line of ${widths[index]} px`
      if (natural[step] <= widths[index]) expect(lines, `lines of ${where}`).toBe(1)
      expect(right - left, where).toBeLessThanOrEqual(widths[index] + 0.1)
      const before = entries[step - 1]
      if (before && Math.abs(before.top - top) < 1)
        expect(left - before.right, `px before ${where}`).toBeCloseTo(16, 1)
    }
}

/**
 * Checks where the pieces of a sign end, in both directions of reading: on each place the window shows the piece that
 * belongs there. Parts of a bar stand one behind the other with a seam, a line joins circles and keeps clear of them where
 * names stand below, and arrows point at the next one, with a seam only behind what is done. Two steps are done, one is open
 * and two follow.
 *
 * @param page - A page.
 */
export async function checkPieces(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 500 })
  for (const direction of ['ltr', 'rtl']) {
    await openInLines(
      page,
      // Five parts of 116 px with seams of 4 px, or five pieces of 120 or 122 px: no edge lies between two pixels.
      [
        ...LOOKS.map((look) => ({
          width: look === 'bar' ? 596 : 600,
          html: stepIndicator(3, 5, look),
        })),
        { width: 610, html: stepIndicator(3, NAMES, 'circles') },
      ],
      { direction },
    )
    // Numbers and check marks stand in the middle of a piece, where the test reads its fill.
    await page.addStyleTag({ content: WITHOUT_MARKS })
    const signs = await page.locator('.step-indicator-sign').evaluateAll((all) =>
      all.map((sign) => {
        const isMirrored = document.dir === 'rtl'
        const outer = sign.getBoundingClientRect()
        return {
          top: outer.top,
          bottom: outer.bottom,
          edge: isMirrored ? outer.right : outer.left,
          steps: [...sign.children].map((step) => {
            const { left, right } = step.getBoundingClientRect()
            return isMirrored
              ? [outer.right - right, outer.right - left]
              : [left - outer.left, right - outer.left]
          }),
        }
      }),
    )
    const roles = ['selected', 'accent', 'background', 'text', 'border-control'].map(
      (name) => `var(--dbf-color-role-${name})`,
    )
    const [done, open, page_, frame, line] = await Promise.all(
      (await computed(page, roles)).map((color) => painted(page, [color])),
    )
    const fills = [done, done, open, page_, page_]
    const frames = [done, done, frame, line, line]
    const places: { x: number; y: number; color: string; what: string }[] = []
    for (const [index, { top, bottom, edge, steps }] of signs.entries()) {
      const look = LOOKS[index] ?? 'circles above names'
      const at = (fromStart: number, y: number, color: string, what: string) =>
        places.push({
          x: direction === 'rtl' ? edge - fromStart - 1 : edge + fromStart,
          y,
          color,
          what: `${look}: ${what}`,
        })
      const middle = Math.round((top + bottom) / 2)
      for (const [step, [start, end]] of steps.entries()) {
        const which = `step ${step + 1}`
        const isLast = step === steps.length - 1
        if (look === 'bar') {
          at((start + end) / 2, top + 10, fills[step], `fill of ${which}`)
          // A row of 20 px: the open part fills it, every other one stands in its middle, 12 px high.
          at((start + end) / 2, top + 1, step === 2 ? frame : page_, `upper edge of ${which}`)
          if (!isLast) at(end + 2, top + 10, page_, `seam behind ${which}`)
          // Straight where it begins, round where the last one ends. Chromium paints the very corner of a part with a
          // round end lighter.
          at(start + 2.5, top + 4.5, [done, done, open, line, line][step], `corner of ${which}`)
          at(
            end - 1.5,
            top + 4.5,
            isLast ? page_ : [done, done, frame, line][step],
            `end of ${which}`,
          )
        }
        if (look === 'circles') {
          at(start + 20, top + 20, fills[step], `fill of ${which}`)
          at(start + 1.5, top + 1.5, page_, `no corner of ${which}`)
          if (!isLast) at(start + 52, top + 20, step < 2 ? done : line, `line behind ${which}`)
        }
        if (look === 'circles above names' && !isLast) {
          const next = steps[step + 1][0]
          at(start + 42, top + 20, page_, `gap behind ${which}`)
          at((start + 40 + next) / 2, top + 20, step < 2 ? done : line, `line behind ${which}`)
          at(next - 3, top + 20, page_, `gap at the end of ${which}`)
        }
        if (look === 'arrows') {
          at((start + end) / 2, middle, fills[step], `fill of ${which}`)
          // The first piece begins straight, with a corner.
          at(start + (step ? 24 : 0), top + 0.5, frames[step], `upper edge of ${which}`)
          at(start + (step ? 24 : 0), bottom - 0.5, frames[step], `lower edge of ${which}`)
          if (isLast) {
            at(end - 2, top + 2, page_, 'round end')
          } else {
            // The tip reaches into the next piece at half of the height, and not at the edges.
            at(end - 12, middle, fills[step], `tip of ${which}`)
            at(end - 8, top + 4, fills[step + 1], `beside the tip of ${which}`)
            if (step < 2) at(end - 3, middle, page_, `seam behind ${which}`)
            if (step === 2) at(end - 8, middle + 6, frame, `slanted line of ${which}`)
          }
        }
      }
    }
    const shown = await shownAt(page, places)
    expect(
      places.map(({ what }, index) => `${what}: ${shown[index]}`),
      direction,
    ).toEqual(places.map(({ what, color }) => `${what}: ${color}`))
  }
}

/**
 * Checks that the line between two circles reaches both of them in lines of any width and at the scalings of a screen,
 * unless it keeps clear of them: where both only met, browsers left a gap between them at some places.
 *
 * @param page - A page, of whose browser this opens windows.
 */
export async function checkJoints(page: Page): Promise<void> {
  await openWithStyles(page, '')
  const baseURL = new URL(page.url()).origin
  for (const scale of [0.8, 0.9, 1, 1.1, 1.25, 1.5, 2]) {
    const context = await page
      .context()
      .browser()!
      .newContext({ baseURL, deviceScaleFactor: scale, viewport: { width: 700, height: 900 } })
    const tab = await context.newPage()
    const widths = [296, 313, 328, 345.5, 358, 447, 530, 607]
    await openInLines(
      tab,
      widths.flatMap((width) =>
        [4, NAMES.slice(0, 4), NAMES].map((steps) => ({
          width,
          html: stepIndicator(2, steps, 'circles'),
        })),
      ),
    )
    const picture = (await tab.screenshot({ fullPage: true })).toString('base64')
    const lines = await tab.evaluate(async (data) => {
      const bitmap = await createImageBitmap(
        await (await fetch(`data:image/png;base64,${data}`)).blob(),
      )
      const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
      context.drawImage(bitmap, 0, 0)
      const scale = bitmap.width / innerWidth
      return [...document.querySelectorAll('.step-indicator-sign')].flatMap((sign, which) =>
        [...sign.children].slice(0, -1).map((step, place) => {
          const { left, top } = step.getBoundingClientRect()
          // From inside the frame of one circle to inside that of the next one.
          const from = Math.ceil((left + 39) * scale)
          const to = Math.floor((step.nextElementSibling!.getBoundingClientRect().left + 1) * scale)
          const row = Math.round((top + scrollY + 20) * scale) - 1
          const { data } = context.getImageData(from, row, to - from, 3)
          // The darkest of three rows for each column: the line may lie between two of them.
          const columns = Array.from({ length: to - from }, (_, x) =>
            Math.min(...[0, 1, 2].map((y) => data[4 * (y * (to - from) + x)])),
          )
          const middle = columns[Math.round(columns.length / 2)]
          return { which, place, paler: Math.max(...columns) - middle }
        }),
      )
    }, picture)
    expect(lines).toHaveLength(widths.length * (3 + 3 + 4))
    // The frame of the open circle is 30 paler in red than the blue line before it.
    expect(
      lines.filter(({ paler }) => paler > 40),
      `lines with a gap at ${scale * 100} %`,
    ).toEqual([])
    await context.close()
  }
}

/**
 * Checks that the slanted line that two empty arrows share is equally strong in lines of any width and in both directions
 * of reading, and that the lines above and below them have no gap where two pieces meet. Firefox puts each piece on whole
 * pixels by itself: a line that both drew together lost up to half of its width there.
 *
 * @param page - A page.
 */
export async function checkSharedLines(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 900 })
  const widths = [296, 313, 335, 341, 345.5, 350, 358, 412, 430, 517, 596, 607]
  for (const direction of ['ltr', 'rtl']) {
    await openInLines(
      page,
      widths.map((width) => ({ width, html: stepIndicator(1, 4, 'arrows') })),
      { direction },
    )
    await page.addStyleTag({ content: WITHOUT_MARKS })
    const picture = (await page.screenshot({ fullPage: true })).toString('base64')
    const signs = await page.evaluate(async (data) => {
      const bitmap = await createImageBitmap(
        await (await fetch(`data:image/png;base64,${data}`)).blob(),
      )
      const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
      context.drawImage(bitmap, 0, 0)
      const isMirrored = document.dir === 'rtl'
      // The color of these lines is 147 darker than white, in red as in green and blue.
      const darkIn = (x: number, y: number, width: number, height: number) => {
        const { data } = context.getImageData(x, y, width, height)
        return (column: number, row: number) => (255 - data[4 * (row * width + column)]) / 147
      }
      return [...document.querySelectorAll('.step-indicator-sign')].map((sign) => {
        const { top, bottom } = sign.getBoundingClientRect()
        const boxes = [...sign.children].map((step) => step.getBoundingClientRect())
        // A strip of 8 px across the slanted line at the end of the second and of the third piece
        const slanted = [1, 2].map((step) => {
          const from = isMirrored ? boxes[step].left - 4 : boxes[step].right - 24
          const darkAt = darkIn(Math.round(from), Math.round(top + scrollY) + 6, 28, 8)
          let sum = 0
          for (let row = 0; row < 8; row++)
            for (let column = 0; column < 28; column++) sum += darkAt(column, row)
          return Math.round((sum / 8) * 100) / 100
        })
        // From the middle of the open piece to where the round end begins
        const middle = (boxes[0].left + boxes[0].right) / 2
        const start = Math.round(isMirrored ? boxes[3].left + 20 : middle)
        const length = Math.round(isMirrored ? middle : boxes[3].right - 20) - start
        const palest = [top, bottom - 1].map((edge) => {
          const darkAt = darkIn(start, Math.round(edge + scrollY) - 1, length, 3)
          const columns = Array.from({ length }, (_, column) =>
            Math.max(...[0, 1, 2].map((row) => darkAt(column, row))),
          )
          return Math.min(...columns)
        })
        return { slanted, palest }
      })
    }, picture)
    expect(signs).toHaveLength(widths.length)
    for (const [index, { slanted, palest }] of signs.entries()) {
      const where = `in ${widths[index]} px, ${direction}`
      // A line of 1 px is 1.41 px wide along the row, where it runs at an angle of 45 degrees.
      for (const width of slanted) {
        expect(width, `width of a slanted line ${where}: ${slanted}`).toBeGreaterThan(1.2)
        expect(width, `width of a slanted line ${where}: ${slanted}`).toBeLessThan(1.75)
      }
      expect(Math.min(...palest), `the palest place above and below ${where}`).toBeGreaterThan(0.65)
    }
  }
}

/**
 * Checks that circles with names share the whole line in every width, so that on a phone each name of a short row stands
 * below its own circle or right beside it, and not below the one of another step.
 *
 * @param page - A page.
 */
export async function checkCirclesAboveNames(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 900 })
  const short = ['Name', 'Abholort', 'Adresse', 'Prüfen']
  const signs = [296, 340, 352, 480, 607].map((width) => ({ width, names: short }))
  signs.push({ width: 296, names: NAMES }, { width: 488, names: [...NAMES, ...NAMES.slice(1, 4)] })
  await openInLines(
    page,
    signs.map(({ width, names }) => ({ width, html: stepIndicator(2, names, 'circles') })),
  )
  const seen = await page.locator('.step-indicator').evaluateAll((all) =>
    all.map((sign) => {
      const starts = (selector: string) =>
        [...sign.querySelectorAll(selector)].map((part) => {
          const { left, top } = part.getBoundingClientRect()
          return { left: left - sign.getBoundingClientRect().left, top }
        })
      const circles = starts('.step-indicator-sign > *').map(({ left }) => left)
      const names = starts('.step-indicator-names > li')
      return { circles, names: names.filter(({ top }) => top === names[0].top) }
    }),
  )
  for (const [index, { circles, names }] of seen.entries()) {
    const { width, names: all } = signs[index]
    for (const [step, start] of circles.entries())
      expect(start, `circle ${step + 1} of ${all.length} in ${width} px`).toBeCloseTo(
        (width / all.length) * step,
        1,
      )
    if (all !== short) continue
    // From 340 px on all four names stand in one row, and up to 352 px as far apart as their circles, as on most phones.
    if (width < 340 || width > 352) continue
    expect(names, `names in one row in ${width} px`).toHaveLength(4)
    for (const [step, { left }] of names.entries())
      expect(Math.abs(left - circles[step]), `name ${step + 1} in ${width} px`).toBeLessThan(20)
  }
}

/** Takes numbers, check marks and names out of a picture, and nothing around them. */
const WITHOUT_MARKS = `
  .step-indicator-sign > *::before, .step-indicator-names > li { color: #0000 !important }
  .step-indicator-sign > *::after, .step-indicator-names > li::before { visibility: hidden }`

/**
 * Checks that numbers and check marks stand in the middle of what people see of their circle or arrow, whose notch and tip
 * are no part of it at the height of a number, and names with their check marks too, on one line and on two. A check mark
 * stands right before the first word of its name and in the line of that word, and makes that line no higher.
 *
 * @param page - A page.
 */
export async function checkMiddle(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 900 })
  await openInLines(
    page,
    [
      stepIndicator(3, 5, 'circles'),
      stepIndicator(1, 4, 'arrows'),
      stepIndicator(3, 5, 'arrows'),
      stepIndicator(3, NAMES.slice(1), 'arrows'),
      stepIndicator(1, NAMES.slice(1), 'arrows'),
      stepIndicator(1, LONG_NAMES, 'arrows'),
      stepIndicator(3, LONG_NAMES, 'arrows'),
      stepIndicator(4, LONG_NAMES, 'arrows'),
    ].map((html) => ({ width: WIDEST, html })),
  )
  const whole = await page.screenshot()
  await page.addStyleTag({
    content: '.step-indicator-names > li::before { visibility: hidden }',
  })
  const unmarked = await page.screenshot()
  await page.addStyleTag({ content: WITHOUT_MARKS })
  const empty = await page.screenshot()
  const marks = await page.evaluate(
    async ({ pictures, edges }) => {
      const edgesAt: (piece: Element, y: number) => number[] = new Function(`return ${edges}`)()
      const [one, other, third] = await Promise.all(
        pictures.map(async (data) => {
          const bitmap = await createImageBitmap(
            await (await fetch(`data:image/png;base64,${data}`)).blob(),
          )
          const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
          context.drawImage(bitmap, 0, 0)
          return context.getImageData(0, 0, bitmap.width, bitmap.height)
        }),
      )
      const isInk = (x: number, y: number, without = other) =>
        [0, 1, 2].some((channel) => {
          const at = (y * one.width + x) * 4 + channel
          return Math.abs(one.data[at] - without.data[at]) > 60
        })
      return [...document.querySelectorAll('.step-indicator-sign')].flatMap((sign, which) =>
        [...sign.children].map((piece, step) => {
          const { left, right, top, bottom } = piece.getBoundingClientRect()
          const isArrow = getComputedStyle(piece).clipPath !== 'none'
          const [columns, rows, markColumns, markRows]: Set<number>[] = Array.from(
            { length: 4 },
            () => new Set(),
          )
          // The boxes of two arrows lie one over the other: each ends at the middle of that.
          const aside = isArrow ? 9 : 0
          for (let y = Math.floor(top); y < bottom; y++)
            for (let x = Math.ceil(left + aside); x < right - aside; x++) {
              if (isInk(x, y)) {
                columns.add(x)
                rows.add(y)
              }
              if (isInk(x, y, third)) {
                markColumns.add(x)
                markRows.add(y)
              }
            }
          const middleOf = (all: Iterable<number>) => (Math.min(...all) + Math.max(...all) + 1) / 2
          // The middle of each line of the picture that the mark touches, from edge to edge.
          const middles = [...rows].map((y) => {
            const [start, end] = isArrow
              ? edgesAt(piece, y + 0.5)
              : [0, right - left - (bottom - top)]
            return (left + start + right - end) / 2
          })
          const entry = sign.nextElementSibling?.children[step]
          const words = document.createRange()
          if (entry) words.selectNodeContents(entry.firstChild!)
          const [firstLine, ...others] = entry ? words.getClientRects() : []
          return {
            what: `sign ${which + 1}, step ${step + 1}`,
            aside: middleOf(columns) - middles.reduce((sum, x) => sum + x, 0) / middles.length,
            above: middleOf(rows) - (top + bottom) / 2,
            lines: entry ? 1 + others.length : 0,
            height: bottom - top,
            mark: markColumns.size && {
              toWord: firstLine.left - Math.max(...markColumns) - 1,
              aboveWord: middleOf(markRows) - (firstLine.top + firstLine.bottom) / 2,
            },
          }
        }),
      )
    },
    {
      pictures: [whole, empty, unmarked].map((picture) => picture.toString('base64')),
      edges: EDGES,
    },
  )
  expect(marks.map(({ lines }) => lines)).toEqual([
    ...Array(5 + 4 + 5).fill(0),
    ...Array(4 + 4).fill(1),
    ...Array(4 + 4 + 4).fill(2),
  ])
  for (const { what, aside, above, lines, height } of marks) {
    // A circle of 40 px, an arrow of 36, and one of two lines of 18.4 px with 5 px above and below them.
    const expected = lines === 2 ? 46.8 : what.startsWith('sign 1,') ? 40 : 36
    expect(height, `height of ${what}`).toBeCloseTo(expected, 1)
    // Two lines stand closer to the slanted ends than one, where a piece begins and ends a little earlier.
    expect(Math.abs(aside), `px beside the middle, ${what}: ${aside}`).toBeLessThan(
      [1.5, 2, 5.5][lines],
    )
    // Letters stand higher or lower, as they have parts above or below the others.
    expect(Math.abs(above), `px above or below the middle, ${what}: ${above}`).toBeLessThan(
      lines ? 2.5 : 1.1,
    )
  }
  const beforeNames = marks.flatMap(({ what, mark }) => (mark ? [{ what, ...mark }] : []))
  expect(beforeNames).toHaveLength(2 + 2 + 3)
  for (const { what, toWord, aboveWord } of beforeNames) {
    expect(Math.abs(toWord - 8), `px from the mark to its word, ${what}: ${toWord}`).toBeLessThan(2)
    expect(Math.abs(aboveWord), `px above its line, ${what}: ${aboveWord}`).toBeLessThan(2)
  }
}

/**
 * Checks the frame of the open arrow, which is twice as strong with more contrast and grows inward: nothing of the yellow
 * fill shines through it, not even in its corners, every letter of a name keeps clear of it, and a row with a name on two
 * lines gets as much higher as the frame takes.
 *
 * @param page - A page.
 */
export async function checkFrameOfOpenArrow(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 900 })
  const sets = [
    [NAMES[0], NAMES[2], NAMES[0], NAMES[2]],
    ['Deine Bestellung', 'Ort und Zeit', 'Deine Wünsche', 'Deine Bestellung'],
    LONG_NAMES,
  ]
  const signs = [ROOM.names, WIDEST].flatMap((width) =>
    sets.flatMap((names) =>
      names.map((_, index) => ({ width, html: stepIndicator(index + 1, names, 'arrows') })),
    ),
  )
  for (const [contrast, frame, heights] of [
    ['no-preference', 2, [36, 46.8]],
    ['more', 4, [36, 50.8]],
  ] as const)
    for (const direction of ['ltr', 'rtl']) {
      await page.emulateMedia({ contrast })
      await openInLines(page, signs, { direction })
      const whole = await page.screenshot({ fullPage: true })
      await page.addStyleTag({ content: WITHOUT_MARKS })
      const empty = await page.screenshot({ fullPage: true })
      const pieces = await page.evaluate(
        async (pictures) => {
          const [one, other] = await Promise.all(
            pictures.map(async (data) => {
              const bitmap = await createImageBitmap(
                await (await fetch(`data:image/png;base64,${data}`)).blob(),
              )
              const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
              context.drawImage(bitmap, 0, 0)
              return context.getImageData(0, 0, bitmap.width, bitmap.height)
            }),
          )
          const colorAt = ({ data, width }: ImageData, x: number, y: number) =>
            data.slice(4 * (y * width + x), 4 * (y * width + x) + 3)
          return [...document.querySelectorAll('.step-indicator')].map((sign) => {
            const piece = sign.querySelector('.step-indicator-sign > [aria-current]')!
            const box = piece.getBoundingClientRect()
            const line = parseFloat(getComputedStyle(piece, '::before').borderTopWidth)
            // How much of the yellow shows in the rows of the straight lines: all dark and light grays have none of it.
            let yellow = -255
            for (const from of [Math.round(box.top), Math.round(box.bottom) - line])
              for (let y = from; y < from + line; y++)
                for (let x = Math.floor(box.left); x < box.right; x++) {
                  const [red, green, blue] = colorAt(other, x, y)
                  yellow = Math.max(yellow, Math.min(red, green) - blue)
                }
            // How many pixels stay free between a letter and the frame, 4 and more as 4.
            const entry = sign.querySelector('.step-indicator-names > [aria-current]')!
            const words = document.createRange()
            words.selectNodeContents(entry.firstChild!)
            const { left, right, top, bottom } = words.getBoundingClientRect()
            let free = 4
            for (let y = Math.floor(top) - 2; y < bottom + 2; y++)
              for (let x = Math.floor(left) - 1; x < right + 1; x++) {
                const without = colorAt(other, x, y)
                if (
                  colorAt(one, x, y).every((value, index) => Math.abs(value - without[index]) < 60)
                )
                  continue
                for (let down = -5; down <= 5; down++)
                  for (let aside = -5; aside <= 5; aside++)
                    if (colorAt(other, x + aside, y + down)[0] < 200)
                      free = Math.min(free, Math.hypot(aside, down) - 1)
              }
            return {
              ...{ name: words.toString(), line, yellow, free: Math.round(free * 10) / 10 },
              ...{ height: box.height, lines: words.getClientRects().length },
            }
          })
        },
        [whole, empty].map((picture) => picture.toString('base64')),
      )
      const where = `${contrast === 'more' ? 'with more contrast' : 'usually'}, ${direction}`
      expect(pieces).toHaveLength(signs.length)
      for (const { name, line, yellow, free, height, lines } of pieces) {
        expect(line, `frame around „${name}“, ${where}`).toBe(frame)
        expect(yellow, `yellow in the frame around „${name}“, ${where}`).toBeLessThan(6)
        expect(free, `px between „${name}“ and its frame, ${where}`).toBeGreaterThan(1.4)
        // Where the open name takes one line, another one of its row can take two.
        const possible = lines > 1 ? [heights[1]] : heights
        expect(
          possible.some((one) => Math.abs(one - height) < 0.1),
          `height around „${name}“, ${where}: ${height} px`,
        ).toBe(true)
      }
    }
  await page.emulateMedia({ contrast: null })
}

/**
 * Checks that every name in an arrow carries the color of its piece, where programs that measure contrasts look for it, and
 * that nobody sees this. In a contrast theme it carries none: `Highlight` of Firefox is translucent and would show twice.
 *
 * @param page - A page.
 */
export async function checkColorBehindNames(page: Page): Promise<void> {
  await page.setViewportSize({ width: 700, height: 1300 })
  const signs = [NAMES.slice(0, 4), LONG_NAMES.slice(0, 4)].flatMap((names) =>
    names.map((_, index) => ({
      width: WIDEST,
      html: stepIndicator(index + 1, names, 'arrows'),
    })),
  )
  const usual = { media: 'screen', colorScheme: 'light', contrast: 'no-preference' } as const
  for (const settings of [
    {},
    { colorScheme: 'dark' },
    { contrast: 'more' },
    { colorScheme: 'dark', contrast: 'more' },
    { media: 'print' },
    { forcedColors: 'active' },
    { forcedColors: 'active', colorScheme: 'dark' },
  ] as const) {
    const mode = JSON.stringify(settings)
    await page.emulateMedia({ ...usual, forcedColors: 'none', ...settings })
    await openInLines(page, signs)
    const colors = await page.evaluate(() => {
      const isForced = matchMedia('(forced-colors: active)').matches
      return [...document.querySelectorAll('.step-indicator')].flatMap((sign) => {
        const pieces = sign.querySelectorAll('.step-indicator-sign > span')
        return [...sign.querySelectorAll('.step-indicator-names > li')].map((name, index) => ({
          ofName: getComputedStyle(name).backgroundColor,
          ofPiece: isForced
            ? 'rgba(0, 0, 0, 0)'
            : getComputedStyle(pieces[index], '::before').backgroundColor,
        }))
      })
    })
    expect(colors, mode).toHaveLength(signs.length * 4)
    for (const { ofName, ofPiece } of colors) expect(ofName, mode).toBe(ofPiece)
    const withColor = await page.screenshot({ fullPage: true })
    await page.addStyleTag({
      content: '.step-indicator-names > li { background: none !important }',
    })
    const without = await page.screenshot({ fullPage: true })
    expect(await farthestApart(page, withColor, without), mode).toBeLessThanOrEqual(LOOKS_THE_SAME)
  }
  await page.emulateMedia({ media: null, colorScheme: null, contrast: null, forcedColors: null })
}

/**
 * Checks that the straight lines of an empty arrow are as strong as those of an empty part of the bar at every scaling of a
 * screen, wherever they fall between two pixels: browsers put the line of a border on whole pixels, but not the edge of a
 * shape that something is clipped to.
 *
 * @param page - A page, of whose browser this opens windows.
 */
export async function checkLineStrength(page: Page): Promise<void> {
  await openWithStyles(page, '')
  const baseURL = new URL(page.url()).origin
  for (const scale of [1, 1.25, 1.5, 1.75, 2]) {
    const context = await page
      .context()
      .browser()!
      .newContext({ baseURL, deviceScaleFactor: scale, viewport: { width: 700, height: 200 } })
    const tab = await context.newPage()
    await openWithStyles(
      tab,
      `<main>${(['bar', 'arrows'] as const).map((look) => stepIndicator(2, 4, look)).join('')}</main>`,
    )
    const found: number[][] = []
    for (const offset of [0, 0.25, 0.5, 0.75]) {
      await tab.evaluate((offset) => {
        document.querySelector('main')!.style.cssText =
          `display: grid; gap: 20px; padding: ${20 + offset}px 36px`
      }, offset)
      // The whole window: a part of it that begins between two pixels would be drawn anew, with every line blurred.
      const picture = (await tab.screenshot()).toString('base64')
      const strengths = await tab.evaluate(async (data) => {
        const bitmap = await createImageBitmap(
          await (await fetch(`data:image/png;base64,${data}`)).blob(),
        )
        const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
        context.drawImage(bitmap, 0, 0)
        const scale = bitmap.width / innerWidth
        return [...document.querySelectorAll('.step-indicator-sign > :last-child')].map((step) => {
          const { left, top, bottom } = step.getBoundingClientRect()
          const darkest = (from: number, to: number) => {
            const start = Math.floor(from * scale)
            const { data } = context.getImageData(
              Math.round((left + 60) * scale),
              start,
              1,
              Math.ceil(to * scale) - start,
            )
            // All of these grays have nearly the same red, green and blue.
            return 255 - Math.min(...data.filter((_, index) => index % 4 === 0))
          }
          const middle = (top + bottom) / 2
          return [darkest(top - 2, middle - 2), darkest(middle + 2, bottom + 2)]
        })
      }, picture)
      found.push(strengths.flat())
    }
    // The color of these lines is 147 darker than white. Where a pixel of the screen is no whole part of a CSS px, a line
    // with a round end can be paler, in the bar as in the arrows, but never by more than a third.
    const where = `at ${scale * 100} %, above and below the bar and the arrow: ${JSON.stringify(found)}`
    expect(Math.min(...found.flat()), `the palest line ${where}`).toBeGreaterThan(
      Number.isInteger(scale) ? 140 : 100,
    )
    const mean = (from: number) =>
      found.reduce((sum, lines) => sum + lines[from] + lines[from + 1], 0) / (2 * found.length)
    expect(mean(2), `the lines of the arrow ${where}`).toBeGreaterThan(mean(0) - 15)
    await context.close()
  }
}
