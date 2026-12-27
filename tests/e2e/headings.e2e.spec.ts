/**
 * The sizes of headings and of what stands beside them (D-092). They grow with the window from 20 rem on. In a
 * narrower one, as on a phone at 200 % text, a heading that kept its size would leave room for nine letters in a line:
 * there none is higher than its share of the width of the window, and none falls below its least size. The levels keep
 * their order at every width, and a lead, a quotation or a large number never outgrows them. Every word in the titles
 * of this manual stays whole on phones 390 px wide and wider, and whoever enlarges a page reaches twice the usual size of
 * every heading (WCAG 1.4.4), which a size that only follows the window would prevent.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles } from './samples'

const LEVELS = ['h1', 'h2', 'h3', 'h4'] as const
type Level = (typeof LEVELS)[number]

/**
 * What stands beside headings, with its HTML, and what tells its size: the selector of the element, or of the one whose
 * `::before` it is.
 */
const BESIDE = {
  /** The title of a start page, as this manual has one. */
  display: ['<div class="home-intro"><h1>Titel</h1></div>', '.home-intro h1'],
  lead: ['<p class="lead">Vorspann</p>', '.lead'],
  figure: [
    '<ul class="key-figures"><li class="key-figure"><p class="key-figure-value">12</p></li></ul>',
    '.key-figure-value',
  ],
  step: ['<ol class="steps"><li><h4 class="step-title">Schritt</h4></li></ol>', '.steps > li'],
  quotation: [
    '<figure class="quotation"><blockquote><p>Zitat</p></blockquote></figure>',
    '.quotation blockquote',
  ],
  dialog: ['<div class="dialog"><p class="dialog-title">Frage</p></div>', '.dialog-title'],
  card: [
    '<ul class="card-list" role="list"><li class="card"><h4 class="card-title">Karte</h4></li></ul>',
    '.card-title',
  ],
} as const
type Beside = keyof typeof BESIDE

/** Every custom property of the package that holds one length in rem or one number. */
const TOKENS = new Map(
  [
    ...readFileSync('packages/css/tokens.css', 'utf8').matchAll(/--dbf-([\w-]+): ([\d.]+)(rem)?;/g),
  ].map(([, name, value]) => [name, Number(value)]),
)
const token = (name: string): number => {
  const value = TOKENS.get(name)
  if (value === undefined) throw new Error(`--dbf-${name} is no length in rem and no number`)
  return value
}

/** The levels, with the title of a start page, which is larger than that of any other page. */
const SCALE = ['display', ...LEVELS] as const
type Size = (typeof SCALE)[number]

/** What a heading grows with between its smallest and its largest size: a part in rem, and one of the window. */
const GROWTH: Record<Exclude<Size, 'h4'>, [number, number]> = {
  display: [1.6, 0.046],
  h1: [1.4, 0.036],
  h2: [1.3, 0.02],
  h3: [1.1, 0.01],
}

/** The size of a heading in rem in a window of 20 rem and more, where only the window makes it grow. */
function usual(level: Size, width: number): number {
  if (level === 'h4') return token('text-size-lead')
  const [start, share] = GROWTH[level]
  const least = token(`text-size-min-${level}`)
  return Math.min(Math.max(least, start + share * width), token(`text-size-${level}`))
}

/** The sizes of the four levels, of the text and of what stands beside headings in the window as it is, in CSS px. */
const sizes = (page: Page): Promise<Record<Level | 'p' | Beside, number>> =>
  page.evaluate(
    (parts) =>
      Object.fromEntries(
        parts.map(([name, selector]) => [
          name,
          parseFloat(
            getComputedStyle(
              document.querySelector(selector)!,
              name === 'step' ? '::before' : undefined,
            ).fontSize,
          ),
        ]),
      ) as Record<Level | 'p' | Beside, number>,
    [
      ...[...LEVELS, 'p'].map((name) => [name, `main > ${name}`]),
      ...Object.entries(BESIDE).map(([name, [, selector]]) => [name, selector]),
    ],
  )

const PAGE = `<main class="prose">${LEVELS.map((level) => `<${level}>Titel</${level}>`).join('')}<p>Text</p></main>
  ${Object.values(BESIDE)
    .map(([html]) => html)
    .join('')}`

for (const textSize of [16, 32]) {
  test(`headings keep their sizes from 20 rem on and take a share of a narrower window, at ${textSize * 6.25} % text`, async ({
    page,
  }) => {
    await setTextSize(page, textSize)
    await openWithStyles(page, PAGE)
    // From a phone at 200 % zoom to a wide window, with both sides of the threshold.
    for (const width of [160, 180, 195, 240, 300, 319, 320, 360, 390, 412, 639, 640, 1024, 1920]) {
      await page.setViewportSize({ width, height: 700 })
      const found = await sizes(page)
      const rem = width / textSize
      for (const level of SCALE) {
        const name = `${level} at ${width} px`
        const size = found[level] / textSize
        if (rem >= 20) {
          expect(size, name).toBeCloseTo(usual(level, rem), 2)
          continue
        }
        const limit = Math.max(
          token(`text-size-least-${level}`),
          token(`text-size-share-${level}`) * rem,
        )
        expect(size, name).toBeCloseTo(Math.min(usual(level, rem), limit), 2)
      }
      // The third and the fourth level are equally large on a phone; there the weight tells them apart.
      const inOrder = [found.display, found.h1, found.h2, found.h3, found.h4, found.p]
      for (const [index, least] of [0.999, 1.14, 1.1, 0.999, 0.999].entries())
        expect(
          inOrder[index] / inOrder[index + 1],
          `level ${index} beside what follows it, at ${width} px`,
        ).toBeGreaterThanOrEqual(least)
      const where = `at ${width} px`
      expect(found.lead, `the lead ${where}`).toBeCloseTo(found.h4, 1)
      expect(found.card, `the title of a card ${where}`).toBeCloseTo(found.h4, 1)
      expect(found.dialog, `the title of a dialog ${where}`).toBeCloseTo(found.h3, 1)
      if (rem >= 20) continue
      expect(found.quotation, `a quotation ${where}`).toBeCloseTo(found.h3, 1)
      expect(found.figure, `the number of a key figure ${where}`).toBeCloseTo(found.display, 1)
      expect(found.step, `the number of a step ${where}`).toBeLessThanOrEqual(found.display + 0.1)
    }
  })
}

test('below 20 rem the room below a heading of running text shrinks and the text keeps its own margin', async ({
  page,
}) => {
  await openWithStyles(
    page,
    `<main class="prose">${LEVELS.map((level) => `<${level}>Titel</${level}><p>Text</p>`).join('')}</main>`,
  )
  for (const [width, room] of [
    [320, 16],
    [319, 10],
    [195, 10],
  ]) {
    await page.setViewportSize({ width, height: 700 })
    const found = await page.locator('main > :is(h2, h3, h4)').evaluateAll((headings) =>
      headings.map((heading) => {
        const text = heading.nextElementSibling!
        const gap = text.getBoundingClientRect().top - heading.getBoundingClientRect().bottom
        return [heading.localName, Math.round(gap), getComputedStyle(text).marginTop]
      }),
    )
    expect(found, `at ${width} px`).toEqual(
      ['h2', 'h3', 'h4'].map((level) => [level, room, '16px']),
    )
  }
})

test('whoever enlarges a page reaches twice the usual size of every heading and of what stands beside it', async ({
  page,
}) => {
  await openWithStyles(page, PAGE)
  // A zoom makes the window as many times narrower in CSS px, and everything as many times larger. The largest
  // titles come closest to the limit in a window of 870 to 1,050 px.
  for (const width of [320, 390, 768, 873, 934, 1000, 1044, 1280, 1920]) {
    await page.setViewportSize({ width, height: 700 })
    const before = Object.entries(await sizes(page))
    const largest = new Map<string, number>()
    for (const zoom of [1.5, 1.75, 2, 2.5, 3, 4, 5]) {
      await page.setViewportSize({ width: Math.round(width / zoom), height: 700 })
      const found: Record<string, number> = await sizes(page)
      for (const [name, size] of before)
        largest.set(name, Math.max(largest.get(name) ?? 0, (found[name] * zoom) / size))
    }
    for (const [name, times] of largest)
      expect(times, `${name} in a window of ${width} px`).toBeGreaterThanOrEqual(2)
  }
})

/** The size of a heading in rem, and whether its first word stands on one line. */
const look = (heading: Locator): Promise<{ size: number; whole: boolean }> =>
  heading.evaluate((element) => {
    const [first] = element.textContent!.trim().split(/\s/)
    const node = [...element.childNodes].find((child) => child.textContent!.includes(first))!
    const range = new Range()
    range.setStart(node, node.textContent!.indexOf(first))
    range.setEnd(node, node.textContent!.indexOf(first) + first.length)
    const lines = new Set([...range.getClientRects()].map((box) => Math.round(box.top)))
    const inRem = (of: Element) => parseFloat(getComputedStyle(of).fontSize)
    return { size: inRem(element) / inRem(document.documentElement), whole: lines.size === 1 }
  })

test('the picture of both sizes shows headings as they are on a phone at 200 % text', async ({
  page,
}) => {
  const column = (kind: string) => page.locator(`main .demo-column-window${kind}`)
  const read = async (kind: string) => ({
    title: await look(column(kind).locator('.example-page-title')),
    section: await look(column(kind).locator('.example-section-title')),
  })
  await page.goto('/marke/typografie')
  await page.evaluate(() => document.fonts.ready)
  const before = await read('.demo-column-usual-headings')
  const now = await read(':not(.demo-column-usual-headings)')

  await setTextSize(page, 32)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/marke/typografie')
  await page.evaluate(() => document.fonts.ready)
  const title = await look(page.locator('main h1').first())
  const section = await look(page.locator('main h2').first())

  // The share of the window is a little more than the least size there: 0.03 rem for a section.
  expect(Math.abs(now.title.size - title.size), 'the title').toBeLessThan(0.05)
  expect(Math.abs(now.section.size - section.size), 'the section').toBeLessThan(0.05)
  expect([now.title.whole, now.section.whole, title.whole]).toEqual([true, true, true])

  // Beside it the sizes from 20 rem on, at which both words break.
  expect(before.title.size).toBeCloseTo(usual('h1', 390 / 32), 3)
  expect(before.section.size).toBeCloseTo(usual('h2', 390 / 32), 3)
  expect([before.title.whole, before.section.whole]).toEqual([false, false])
})

/** The words of an element that stand on more than one line. */
const brokenWords = (element: Element): string[] => {
  const cut: string[] = []
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (node.parentElement!.closest('.visually-hidden')) continue
    for (const { index, 0: word } of node.data.matchAll(/[\p{L}\d]+/gu)) {
      const range = new Range()
      range.setStart(node, index)
      range.setEnd(node, index + word.length)
      const rows = [...range.getClientRects()].filter((box) => box.width > 0)
      if (new Set(rows.map((box) => Math.round(box.top))).size > 1) cut.push(word)
    }
  }
  return cut
}

test('the name of the association stays whole in a kicker, with large text and with 200 % zoom on a phone', async ({
  page,
}) => {
  await openWithStyles(
    page,
    '<div class="page-content"><p class="kicker">Mitglied bei Digitale Barrierefreiheit e.V.</p></div>',
  )
  for (const [textSize, width] of [
    [32, 360],
    [32, 390],
    [16, 195],
    [16, 320],
  ]) {
    await setTextSize(page, textSize)
    await page.setViewportSize({ width, height: 800 })
    const kicker = page.locator('.kicker')
    await expect(kicker).toContainText('Digitale Barrierefreiheit')
    expect(await kicker.evaluate(brokenWords), `${width} px, ${textSize * 6.25} % text`).toEqual([])
  }
})

test('on phones from 390 px on every word in the title of a page stays whole at 200 % text', async ({
  page,
}) => {
  await setTextSize(page, 32)
  const broken: string[] = []
  for (const route of ROUTES) {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    for (const width of [390, 412]) {
      await page.setViewportSize({ width, height: 844 })
      const words = await page.locator('main h1').first().evaluate(brokenWords)
      broken.push(...words.map((word) => `${route} at ${width} px: ${word}`))
    }
  }
  expect(broken).toEqual([])
})
