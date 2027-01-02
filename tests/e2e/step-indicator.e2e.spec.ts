/**
 * Step Indicator as a component (docs/komponenten/step-indicator.md, D-124).
 *
 * What has to work in every engine stands in step-indicator.ts: the look for which a line has room, names that are
 * never missing and stay whole inside their piece, where the pieces end, lines that reach the circles they join and how
 * strong they are, and numbers and marks in their middle. Here stand the measures that the page states, what tells the
 * steps apart in every mode, also without colors, what assistive technology gets, the two pictures of a phone beside a
 * real window of it, and the sign on the sample pages of a form in steps, each time with the number in the title of its
 * page.
 *
 * @module
 */
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { computed, farthestApart, luminance, painted, ratio, shownAt } from './contrast'
import { comparePhones } from './phone-picture'
import { setTextSize } from './reader-settings'
import { openWithStyles, pictures, samples, untilReady } from './samples'
import {
  checkCirclesAboveNames,
  checkColorBehindNames,
  checkFrameOfOpenArrow,
  checkJoints,
  checkLineStrength,
  checkLooks,
  checkMiddle,
  checkNames,
  checkPieces,
  checkSharedLines,
  checkZooms,
  LOOKS,
  readSigns,
  stepIndicator,
} from './step-indicator'

const NAMES = ['Name', 'Abholort', 'Adresse', 'Prüfen']

test('a sign has the look for which its line has room, and no name is missing in any line', ({
  page,
}) => checkLooks(page))

test('in a form each name stands at its step, also when somebody enlarges the page a little', ({
  page,
}) => checkZooms(page))

test('every name stays inside its own piece, and no word of twelve letters breaks', ({ page }) =>
  checkNames(page))

test('each piece begins and ends at its place, also from right to left', ({ page }) =>
  checkPieces(page))

test('the line between two circles reaches both, in lines of every width and at every scaling', ({
  page,
}) => checkJoints(page))

test('the line between two empty arrows is equally strong in lines of every width', ({ page }) =>
  checkSharedLines(page))

test('circles with names share the whole line, so that a name on a phone stands below its own', ({
  page,
}) => checkCirclesAboveNames(page))

test('numbers, check marks and names stand in the middle of their piece', ({ page }) =>
  checkMiddle(page))

test('the frame of the open arrow has one color, and the letters of a name keep clear of it', ({
  page,
}) => checkFrameOfOpenArrow(page))

test('a name in an arrow carries the color of its piece, and nobody sees that', ({ page }) =>
  checkColorBehindNames(page))

test('the lines of an empty arrow are as strong as those of the bar, at every scaling', ({
  page,
}) => checkLineStrength(page))

test('the signs of these tests are those that the page prints', () => {
  const plain = (html: string) => html.replace(/\s+/g, ' ').replace(/ ?(<[^>]*>) ?/g, '$1')
  const [bar, arrows] = samples('komponenten/step-indicator', 'html').filter((html) =>
    html.includes('class="step-indicator'),
  )
  expect(plain(bar)).toBe(stepIndicator(2, 4))
  expect(plain(arrows)).toBe(stepIndicator(2, NAMES, 'arrows'))
})

/** Reads the boxes of a sign and of what follows it in a form, in px. */
const measure = (page: Page) =>
  page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
    const sign = document.querySelector('.step-indicator-sign')!
    const names = document.querySelector('.step-indicator-names')
    const sizeOf = (item: Element, part: '::before' | '::after') => {
      const { width, height } = getComputedStyle(item, part)
      return [parseFloat(width), parseFloat(height)]
    }
    const [done, open, next] = [...sign.children]
    return {
      type: parseFloat(getComputedStyle(document.querySelector('.step-indicator-words')!).fontSize),
      weight: getComputedStyle(document.querySelector('.step-indicator-words')!).fontWeight,
      belowWords: sign.getBoundingClientRect().top - box('.step-indicator-words').bottom,
      belowSign: names ? box('.step-indicator-names').top - sign.getBoundingClientRect().bottom : 0,
      sizeOfNames: names ? parseFloat(getComputedStyle(names).fontSize) : 0,
      width: box('.step-indicator').width,
      field: box('.field-input').width,
      seam: open.getBoundingClientRect().left - done.getBoundingClientRect().right,
      toTitle: box('h1').top - box('.step-indicator').bottom,
      row: sign.getBoundingClientRect().height,
      pitch: open.getBoundingClientRect().left - done.getBoundingClientRect().left,
      parts: [done, open, next].map((item) => sizeOf(item, '::before')),
      mark: sizeOf(done, '::after'),
      lines: [done, open, next].map((item) =>
        parseFloat(getComputedStyle(item, '::before').borderTopWidth),
      ),
      breakInside: getComputedStyle(document.querySelector('.step-indicator')!).breakInside,
    }
  })

test('the measures that the page states', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 900 })
  const open = (sign: string) =>
    openWithStyles(
      page,
      `<main class="page-content"><form class="form">${sign}<div class="field"><h1><label class="field-label" for="name">Wie heißt du?</label></h1><input class="field-input" id="name"></div></form></main>`,
    )
  for (const scale of [1, 2]) {
    if (scale === 2) {
      await setTextSize(page, 32)
      await page.setViewportSize({ width: 2000, height: 1200 })
    }
    const at = `${scale * 100} % text`
    await open(stepIndicator(2, 4))
    const bar = await measure(page)
    expect(bar, at).toMatchObject({
      type: 16 * scale,
      weight: '600',
      seam: 4 * scale,
      row: 20 * scale,
      // The lines of a frame stay as strong as they are: what is still to come has a thin one.
      lines: [1, 2, 1],
      // Words, sign and names stay on one page of paper.
      breakInside: 'avoid',
    })
    expect(bar.belowWords, at).toBeCloseTo(12 * scale, 1)
    expect(bar.toTitle, at).toBeCloseTo(32 * scale, 1)
    expect(
      bar.parts.map(([, height]) => height),
      at,
    ).toEqual([12 * scale, 20 * scale, 12 * scale])
    expect(bar.width, `as wide as the fields, ${at}`).toBeCloseTo(bar.field, 1)
    expect(Math.round(bar.width), at).toBe(612 * scale)

    await open(stepIndicator(2, 4, 'circles'))
    const circles = await measure(page)
    expect(circles.parts, at).toEqual(Array(3).fill([40 * scale, 40 * scale]))
    expect(circles.pitch, 'a circle and the line behind it').toBe((40 + 24) * scale)
    expect(circles.mark, `as large as in a checkbox, ${at}`).toEqual([24 * scale, 24 * scale])
    expect(circles.lines, at).toEqual([2, 2, 2])

    await open(stepIndicator(2, 4, 'arrows'))
    const arrows = await measure(page)
    expect(arrows.row, at).toBe(36 * scale)
    expect(arrows.mark, `as large as in a checkbox, ${at}`).toEqual([24 * scale, 24 * scale])
    expect(arrows.lines, at).toEqual([1, 2, 1])

    // Names: right below the steps, in the size of the words, and a row of them as far away.
    for (const [names, look, distance] of [
      [NAMES, 'bar', 6],
      [NAMES, 'circles', 8],
      [[...NAMES, 'Bezahlen', 'Senden'], 'bar', 6],
      [[...NAMES, 'Bezahlen', 'Senden'], 'circles', 8],
      [[...NAMES, 'Bezahlen', 'Senden'], 'arrows', 8],
    ] as const) {
      await open(stepIndicator(2, names, look))
      const { belowSign, sizeOfNames, width, field } = await measure(page)
      const where = `${names.length} names, ${look}, ${at}`
      expect(belowSign, where).toBeCloseTo(distance * scale, 1)
      expect(sizeOfNames, where).toBe(16 * scale)
      expect(width, `as wide as the fields, ${where}`).toBeCloseTo(field, 1)
    }
    await open(stepIndicator(2, ['Deine Daten', 'Deine Bestellung', 'Bezahlen'], 'arrows'))
    expect((await measure(page)).row, `one line each, ${at}`).toBe(36 * scale)
    await open(
      stepIndicator(2, ['Deine Daten', 'Deine große Bestellung', 'Bezahlen', 'Prüfen'], 'arrows'),
    )
    expect((await measure(page)).row, `a name on two lines, ${at}`).toBeGreaterThan(36 * scale)
  }
})

const MODES = {
  light: {},
  dark: { colorScheme: 'dark' },
  'more contrast': { contrast: 'more' },
  'dark mode with more contrast': { colorScheme: 'dark', contrast: 'more' },
  'a light contrast theme': { forcedColors: 'active' },
  'a dark contrast theme': { forcedColors: 'active', colorScheme: 'dark' },
  paper: { media: 'print' },
} as const

/**
 * Checks what a picture of circles and arrows shows: the fill of a step with its number or its check mark on it, and the
 * line behind a circle. In a contrast theme a browser can draw a box behind words and leave out what is no plain color,
 * and no computed color tells it.
 */
async function checkPaint(
  page: Page,
  ground: string,
  signs: { fill: string; frame: string; sign: string }[][],
  mode: string,
): Promise<void> {
  const boxes = await page
    .locator('.step-indicator-sign')
    .evaluateAll((signs) =>
      signs.map((sign) =>
        [0, 2, 3].map((index) => sign.children[index].getBoundingClientRect().toJSON() as DOMRect),
      ),
    )
  for (const index of [1, 2])
    for (const [place, { fill, frame, sign }] of signs[index].entries()) {
      const { left, width, top, height } = boxes[index][place]
      const where = `${LOOKS[index]}, step ${[1, 3, 4][place]}, ${mode}`
      // The middle of a circle, 20 px wide and high; numbers and marks of arrows do not stand exactly in the middle.
      const middle = {
        x: LOOKS[index] === 'circles' ? left + 20 : left + width / 2,
        y: top + height / 2,
      }
      const points = Array.from({ length: 20 * 20 }, (_, point) => ({
        x: middle.x - 10 + (point % 20),
        y: middle.y - 10 + Math.floor(point / 20),
      }))
      const shown = await shownAt(page, points)
      const count = (color: string) => shown.filter((other) => other === color).length
      const filled = await painted(page, [ground, fill])
      expect(count(filled), `points of the fill, ${where}`).toBeGreaterThan(200)
      expect(
        count(await painted(page, [filled, sign])),
        `points of the sign, ${where}`,
      ).toBeGreaterThan(4)
      // Above the number there is room in its own line, which a box behind the words would take.
      expect(shown.slice(0, 4 * 20), `above the sign, ${where}`).toEqual(Array(4 * 20).fill(filled))
      if (LOOKS[index] === 'circles') {
        const line = place === 1 ? signs[index][2].frame : frame
        const [behind] = await shownAt(page, [{ x: left + 52, y: top + 20 }])
        expect(behind, `the line behind, ${where}`).toBe(await painted(page, [ground, line]))
      }
    }
}

test('three signs tell the steps apart in every mode, also without colors', async ({ page }) => {
  await page.setViewportSize({ width: 700, height: 500 })
  for (const [mode, settings] of Object.entries(MODES)) {
    await page.emulateMedia({
      media: 'screen',
      colorScheme: 'light',
      contrast: 'no-preference',
      forcedColors: 'none',
      ...settings,
    })
    await openWithStyles(
      page,
      `<main class="page-content">${LOOKS.map((look) => stepIndicator(3, 5, look)).join('')}</main>`,
    )
    const ground = await page.evaluate(
      () =>
        [document.body, document.documentElement]
          .map((element) => getComputedStyle(element).backgroundColor)
          .find((color) => !/, 0\)$|transparent/.test(color)) ?? 'rgb(255, 255, 255)',
    )
    const signs = await page.locator('.step-indicator-sign').evaluateAll((all) =>
      all.map((sign) =>
        [0, 2, 3].map((index) => {
          const item = sign.children[index]
          const [own, before, after] = [undefined, '::before', '::after'].map((part) =>
            getComputedStyle(item, part),
          )
          const isArrow = own.clipPath !== 'none'
          const hasMark = after.content === '""' && parseFloat(after.borderTopWidth) > 0
          return {
            fill: before.backgroundColor,
            frame: isArrow ? own.backgroundColor : before.borderTopColor,
            line: parseFloat(before.borderTopWidth),
            height: parseFloat(before.height),
            hasMark,
            number: [before.content, after.content].find((content) => content.includes('counter')),
            sign: hasMark ? after.borderTopColor : isArrow ? after.color : before.color,
            weight: own.fontWeight,
            isPrinted:
              own.printColorAdjust === 'exact' ||
              own.getPropertyValue('-webkit-print-color-adjust') === 'exact',
          }
        }),
      ),
    )
    const [highlight, onHighlight, text, canvas] = await computed(page, [
      'Highlight',
      'HighlightText',
      'CanvasText',
      'Canvas',
    ])
    for (const [index, steps] of signs.entries()) {
      const [done, open, next] = steps
      const isBar = LOOKS[index] === 'bar'
      const where = `${LOOKS[index]}, ${mode}`
      if ('forcedColors' in settings) {
        // `Highlight` is translucent in the themes of Chromium's emulation: its contrast says nothing about a real one.
        expect(
          steps.map(({ fill, frame }) => [fill, frame]),
          where,
        ).toEqual([
          [highlight, highlight],
          [text, text],
          [canvas, text],
        ])
        if (!isBar)
          expect(
            steps.map(({ sign }) => sign),
            where,
          ).toEqual([onHighlight, canvas, text])
      } else {
        const on = (...colors: string[]) => painted(page, [ground, ...colors])
        const against = async (color: string, ...below: string[]) =>
          ratio(luminance(await on(...below, color)), luminance(await on(...below)))
        expect(await against(done.fill), `a done step, ${where}`).toBeGreaterThanOrEqual(3)
        expect(await against(open.frame), `the open one, ${where}`).toBeGreaterThanOrEqual(3)
        expect(await against(next.frame), `the next one, ${where}`).toBeGreaterThanOrEqual(3)
        expect(await on(next.fill), `which is empty, ${where}`).toBe(await on())
        if (!isBar)
          for (const step of steps)
            expect(
              await against(step.sign, step.fill),
              `number or check mark, ${where}`,
            ).toBeGreaterThanOrEqual(7)
      }
      // What tells a done step from the open one without colors: the height of a bar, otherwise a check mark.
      if (isBar) expect(steps.map(({ height }) => height)).toEqual([12, 20, 12])
      else {
        expect(steps.map(({ hasMark }) => hasMark)).toEqual([true, false, false])
        expect(steps.map(({ number }) => !!number)).toEqual([false, true, true])
        expect(steps.slice(1).map(({ weight }) => weight)).toEqual(['600', '400'])
      }
      const hasMoreContrast = 'contrast' in settings
      expect(next.line, `frame of the next one in px, ${where}`).toBe(
        hasMoreContrast || LOOKS[index] === 'circles' ? 2 : 1,
      )
      // With more contrast all frames are nearly equally dark: that of the open one is twice as strong then. The bar is
      // higher there.
      expect(open.line, `frame of the open one in px, ${where}`).toBe(
        hasMoreContrast && !isBar ? 4 : 2,
      )
      for (const step of steps) expect(step.isPrinted, where).toBe(true)
    }
    await checkPaint(page, ground, signs, mode)
  }
})

test('the names have the color of their place in every mode, and the open one stands out', async ({
  page,
}) => {
  await page.setViewportSize({ width: 700, height: 600 })
  for (const [mode, settings] of Object.entries(MODES)) {
    await page.emulateMedia({
      media: 'screen',
      colorScheme: 'light',
      contrast: 'no-preference',
      forcedColors: 'none',
      ...settings,
    })
    // The last one in a row below its sign, as on a phone.
    await openWithStyles(
      page,
      `<main class="page-content">${LOOKS.map((look) => stepIndicator(2, NAMES, look)).join('')}<div style="width: 300px">${stepIndicator(2, NAMES, 'arrows')}</div></main>`,
    )
    expect((await readSigns(page)).map(({ place }) => place)).toEqual([
      ...Array(3).fill('at their steps'),
      'in a row',
    ])
    const isForced = 'forcedColors' in settings
    const colors = async (values: string[]) =>
      Promise.all((await computed(page, values)).map((color) => painted(page, [color])))
    const below = await colors(
      isForced
        ? Array(4).fill('CanvasText')
        : ['text-muted', 'text', 'text-muted', 'text-muted'].map(
            (role) => `var(--dbf-color-role-${role})`,
          ),
    )
    const inArrows = await colors(
      isForced
        ? ['HighlightText', 'Canvas', 'CanvasText', 'CanvasText']
        : ['on-selected', 'on-accent', 'text-muted', 'text-muted'].map(
            (role) => `var(--dbf-color-role-${role})`,
          ),
    )
    const names = await page.locator('.step-indicator-names > li').evaluateAll((entries) =>
      entries.map((entry) => {
        const words = document.createRange()
        words.selectNodeContents(entry.firstChild!)
        const { left, top, width, height } = words.getBoundingClientRect()
        const style = getComputedStyle(entry)
        const isPrinted =
          style.printColorAdjust === 'exact' ||
          style.getPropertyValue('-webkit-print-color-adjust') === 'exact'
        return { left, top, width, height, isPrinted, weight: style.fontWeight }
      }),
    )
    const [ground] = await colors([isForced ? 'Canvas' : 'var(--dbf-color-role-background)'])
    const fills = await Promise.all(
      (
        await computed(
          page,
          isForced
            ? ['Highlight', 'CanvasText', 'Canvas', 'Canvas']
            : ['selected', 'accent', 'background', 'background'].map(
                (role) => `var(--dbf-color-role-${role})`,
              ),
        )
      ).map((color) => painted(page, [ground, color])),
    )
    for (const [index, { left, top, width, height, weight, isPrinted }] of names.entries()) {
      const where = `name ${(index % 4) + 1} of sign ${Math.floor(index / 4) + 1}, ${mode}`
      const isInArrow = index >= 8 && index < 12
      const color = (isInArrow ? inArrows : below)[index % 4]
      const points = Array.from({ length: Math.floor(width) * Math.floor(height) }, (_, point) => ({
        x: left + (point % Math.floor(width)),
        y: top + Math.floor(point / Math.floor(width)),
      }))
      const shown = await shownAt(page, points)
      const channels = (value: string) => value.match(/\d+/g)!.map(Number)
      const apart = (value: string) =>
        Math.max(...channels(value).map((part, at) => Math.abs(part - channels(color)[at])))
      // Most points of thin letters are a mixture with their ground, but some show their color.
      expect(Math.min(...shown.map(apart)), `${color} for ${where}`).toBeLessThan(28)
      expect(weight, where).toBe(index % 4 === 1 ? '600' : '400')
      // Right around the letters: in a contrast theme a browser can draw a box of its own behind words.
      const behind = isInArrow ? fills[index % 4] : ground
      const count = shown.filter((other) => other === behind).length
      expect(count / shown.length, `${behind} behind ${where}`).toBeGreaterThan(0.4)
      // White words on a blue arrow: without this a printer may get them dark.
      if (isInArrow) expect(isPrinted, where).toBe(true)
    }
  }
})

test('a program that measures contrasts finds the color of its arrow behind every name', async ({
  page,
}) => {
  await page.setViewportSize({ width: 700, height: 600 })
  for (const colorScheme of ['light', 'dark'] as const)
    for (const contrast of ['no-preference', 'more'] as const) {
      await page.emulateMedia({ colorScheme, contrast })
      await openWithStyles(
        page,
        `<main class="page-content">${NAMES.map((_, index) => stepIndicator(index + 1, NAMES, 'arrows')).join('')}</main>`,
      )
      // The stricter rule keeps silent where a contrast already fails the other one.
      const results = await new AxeBuilder({ page })
        .withRules(['color-contrast', 'color-contrast-enhanced'])
        .include('.step-indicator-names')
        .analyze()
      // Once it compared gray words with the gray frame, 1.5 : 1, and could not tell what lies behind the open name.
      const where = `${colorScheme}, contrast ${contrast}`
      expect(results.violations, where).toEqual([])
      expect(results.incomplete, where).toEqual([])
      const passed = results.passes.map(({ id, nodes }) => [
        id,
        nodes.filter(({ html }) => html.startsWith('<li')).length,
      ])
      expect(Object.fromEntries(passed), where).toEqual({
        'color-contrast': 16,
        'color-contrast-enhanced': 16,
      })
    }
})

test('circles, arrows and the names in a row show the number of their own step', async ({
  page,
}) => {
  await page.setViewportSize({ width: 700, height: 400 })
  await openWithStyles(
    page,
    `<main class="page-content">${stepIndicator(3, 8, 'circles')}${stepIndicator(3, 8, 'arrows')}${stepIndicator(3, [...NAMES, ...NAMES])}</main>`,
  )
  const signs = page.locator('main')
  const counted = await signs.screenshot()
  // The same numbers written by hand: those of a browser's counter stand in no property that a test can read.
  await page.addStyleTag({
    content: [1, 2, 3, 4, 5, 6, 7, 8]
      .map((step) => {
        const mark = `> .step-indicator-sign > :nth-child(${step})`
        const places = [
          `.step-indicator-names > :nth-child(${step})::before`,
          ...(step < 3
            ? []
            : [
                `.step-indicator-with-circles ${mark}::before`,
                `.step-indicator-with-arrows ${mark}::after`,
              ]),
        ]
        return `${places.join()} { content: '${step}' !important }`
      })
      .join('\n'),
  })
  expect(await farthestApart(page, counted, await signs.screenshot())).toBe(0)
})

/** What a page says to screen readers, in its order: each text, and each list and entry by its role. */
async function spoken(page: Page): Promise<string[]> {
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  await cdp.detach()
  const byId = new Map(nodes.map((node) => [node.nodeId, node]))
  const said: string[] = []
  const walk = (id: string) => {
    const node = byId.get(id)
    if (!node) return
    const role = node.role?.value
    if (!node.ignored && (role === 'list' || role === 'listitem')) said.push(role)
    if (!node.ignored && role === 'StaticText') said.push(String(node.name?.value))
    else node.childIds?.forEach(walk)
  }
  walk(nodes[0].nodeId)
  return said
}

test('screen readers get the words, the name of the open step with them, and a list only where it has names', async ({
  page,
}) => {
  for (const look of LOOKS) {
    await page.setViewportSize({ width: 900, height: 600 })
    await openWithStyles(page, `<main class="page-content">${stepIndicator(2, 4, look)}</main>`)
    expect(await spoken(page), look).toEqual(['Schritt 2 von 4'])
    await openWithStyles(page, `<main class="page-content">${stepIndicator(2, NAMES, look)}</main>`)
    const all = [
      ...['Schritt 2 von 4', ': Abholort'],
      'list',
      ...['listitem', 'Name', ', erledigt'],
      ...['listitem', 'Abholort'],
      ...['listitem', 'Adresse'],
      ...['listitem', 'Prüfen'],
    ]
    expect(await spoken(page), `${look} with names`).toEqual(all)
    await expect(page.locator('.step-indicator-names > :nth-child(2)')).toHaveAttribute(
      'aria-current',
      'step',
    )
    // In a row below the sign each name has its number, which the list counts anyway.
    await page.setViewportSize({ width: 390, height: 600 })
    expect(await spoken(page), `${look} with names on a phone`).toEqual(all)
  }
})

test('the two phones look as on a real one', async ({ playwright, baseURL }) => {
  const phones = pictures('komponenten/step-indicator').find((html) => html.includes('demo-phone'))!
  // A page has one title, so a picture shows another one as a text.
  const asOnPage = (html: string) =>
    html.replace(/<span class="example-section-title">(.*?)<\/span>/s, '<h1>$1</h1>')
  const { count, faults } = await comparePhones(
    playwright,
    baseURL,
    phones,
    '.step-indicator-words, .step-indicator-sign > *, .step-indicator-names > li, legend > *, .field-hint, .field-choice, .actions > *',
    { asOnPage },
  )
  expect(count).toBe(16)
  expect(faults).toEqual([])
})

test('the figures of the page show every look, in a wide window and on a phone', async ({
  page,
}) => {
  const figures = '.example .step-indicator:not(.demo-phone *)'
  for (const width of [1280, 1440, 1920, 360, 375, 412]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/step-indicator')
    await untilReady(page)
    const looks = await page.locator(figures).evaluateAll((signs) =>
      signs.map((sign) => ({
        look: sign.className.match(/with-(\w+)/)?.[1] ?? 'bar',
        hasNames: !!sign.querySelector('.step-indicator-names'),
      })),
    )
    const seen = await readSigns(page, figures)
    expect(
      seen.map(({ look, names, place }) => `${look}, ${names} names ${place}`),
      `${width} px`,
    ).toEqual(
      looks.map(({ look, hasNames }) => {
        const place = width >= 1280 ? 'at their steps' : 'in a row'
        return `${look}, ${hasNames ? `4 names ${place}` : '0 names nowhere'}`
      }),
    )
    expect(new Set(looks.map(({ look }) => look)).size).toBe(3)
    // Arrows have room on most phones, and with text twice as large the bar stands there.
    expect(
      (await readSigns(page, '.demo-phone .step-indicator')).map(
        ({ look, names, place }) => `${look}, ${names} names ${place}`,
      ),
      `two phones, ${width} px`,
    ).toEqual(['arrows, 4 names in a row', 'bar, 4 names in a row'])
  }
})

const FORM = '/muster/leihregal/ausweis-beantragen'

test('the sample pages of a form show its steps, on the page and in the title of the browser', async ({
  page,
}) => {
  for (const [path, step, title] of [
    ['name', 1, 'Wie heißt du?'],
    ['abholort', 2, 'Wo möchtest du Geräte abholen?'],
    ['adresse', 3, 'Wohin schicken wir den Ausweis?'],
    ['adresse-mit-fehler', 3, 'Wohin schicken wir den Ausweis?'],
    ['pruefen', 4, 'Prüf deine Antworten'],
  ] as const)
    for (const width of [1280, 360]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`${FORM}/${path}`)
      await page.evaluate(() => document.fonts.ready)
      const hasErrors = path.endsWith('fehler')
      const where = `${path}, ${width} px`
      await expect(page, where).toHaveTitle(
        `${hasErrors ? 'Fehler: ' : ''}Schritt ${step} von 4: ${title} – Ausweis beantragen – Leihregal`,
      )
      await expect(page.locator('.step-indicator-words'), where).toHaveText(`Schritt ${step} von 4`)
      const seen = await page.evaluate(() => {
        const sign = document.querySelector('.step-indicator')!
        const box = sign.getBoundingClientRect()
        const title = document.querySelector('h1')!.getBoundingClientRect()
        const fields = [...document.querySelectorAll('.field-input:not([size])')]
        return {
          open:
            [...sign.querySelectorAll('.step-indicator-sign > *')].findIndex((step) =>
              step.matches('[aria-current="step"]'),
            ) + 1,
          count: sign.querySelectorAll('.step-indicator-sign > *').length,
          isFirst: !sign.previousElementSibling,
          before: sign.previousElementSibling?.className,
          above: box.top - (sign.previousElementSibling?.getBoundingClientRect().bottom ?? box.top),
          below: title.top - box.bottom,
          start: title.left - box.left,
          ends: fields.map((field) => field.getBoundingClientRect().right - box.right),
        }
      })
      expect(seen, where).toMatchObject({
        open: step,
        count: 4,
        isFirst: !hasErrors,
        start: 0,
        ends: path === 'adresse' || hasErrors ? [0, 0] : path === 'name' ? [0] : [],
      })
      if (hasErrors) expect(seen.before, where).toContain('error-summary')
      expect(seen.above, `below an Error Summary, ${where}`).toBeCloseTo(hasErrors ? 48 : 0, 1)
      expect(seen.below, `above the title, ${where}`).toBeCloseTo(32, 1)
    }
  // Neither the beginning nor the end is a step, and whoever changes an answer does not go through all of them again.
  for (const path of ['', '/beantragt', '/name/aendern', '/abholort/aendern', '/adresse/aendern']) {
    await page.goto(FORM + path)
    await expect(page.locator('h1'), path).toBeVisible()
    await expect(page.locator('.step-indicator'), path).toHaveCount(0)
    expect(await page.title(), path).not.toContain('Schritt')
  }
})
