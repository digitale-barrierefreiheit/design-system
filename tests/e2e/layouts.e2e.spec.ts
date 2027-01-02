/**
 * The chapter about layouts (docs/layouts/, D-113 to D-116): what its pages say about whole pages of a website holds on
 * the sample pages, and its pictures show these pages as they are now.
 *
 * - The action of a landing page shows without scrolling on laptops and on usual phones, whatever its opening. The words
 *   say how high an opening is, never the drawing. The ring of the logo shows in its whole height, ends before the words
 *   and always reaches beyond the edge. And whoever enlarges a page gets larger titles with every step.
 * - The measures that the page about the frame of a website names: width and margins of a page, lines of a text, the room
 *   around a section, two columns.
 * - A heading that begins a text has no room above itself, and what stands beside a heading begins at its height.
 * - An event that is cancelled says so first and behind its old day, and asks nobody to register any more, or to say
 *   what they need.
 * - The facts of a post stand below their names beside the text, and in a row behind them in a narrow window and on paper.
 * - Nothing in the color of the footer stands directly above it.
 * - Every picture, taken again, looks like its file, in light and in dark mode, and each number beside one stands at the
 *   part that the list explains, on a phone too. Windows side by side begin at one height, four phones stand in one row or
 *   in pairs, never three and one, and a corner of a window is as large as in the window.
 *
 * What surrounds the content is looked at in frame.e2e.spec.ts and app-frame.e2e.spec.ts, lists in
 * collection.e2e.spec.ts, and what every sample page needs in sample-pages.e2e.spec.ts.
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import {
  ISSUE,
  openPage,
  PICTURES,
  placesOf,
  takeIssue,
  takePicture,
} from '../../scripts/layouts/pictures.mjs'
import { PAGES } from '../../docs/.vitepress/samples/pages'
import { shownAt } from './contrast'
import { isOfApp, laidOut, openSample } from './frame'
import { setTextSize } from './reader-settings'
import { openWithStyles } from './samples'

/** The landing page with each of its openings. */
const OPENINGS = [
  '/mitglied-werden',
  '/mitglied-werden-mit-ring',
  '/mitglied-werden-mit-grossen-worten',
]

/** Windows of laptops and large screens as people have them, without the bars of the browser. */
const LARGE = [
  [1280, 800],
  [1366, 650],
  [1440, 789],
  [1536, 730],
  [1920, 950],
  [1024, 768],
]

/** Windows of usual phones, without the bars of the browser and with them. */
const PHONES = [
  [392, 848],
  [392, 700],
]

/** Opens a sample page without the line that calls it a sample, which no real page has. */
async function openPure(page: Page, path: string): Promise<void> {
  await openSample(page, path)
  await page.locator('.sample-note').evaluate((note) => note.remove())
  await laidOut(page)
}

/** Gives the window another size and waits for the layout. */
async function resize(page: Page, width: number, height: number): Promise<void> {
  await page.setViewportSize({ width: Math.round(width), height: Math.round(height) })
  await laidOut(page)
}

for (const path of OPENINGS) {
  test(`${path}: the action is in view without scrolling`, async ({ page }) => {
    await openPure(page, path)
    for (const [width, height] of [...LARGE, ...PHONES]) {
      await resize(page, width, height)
      const { bottom } = await page
        .locator('.opening .call-to-action')
        .evaluate((link) => link.getBoundingClientRect())
      expect(bottom, `${width} × ${height} px`).toBeLessThanOrEqual(height)
    }
  })

  test(`${path}: the title gets larger with every step in which somebody enlarges the page`, async ({
    page,
  }) => {
    await openPure(page, path)
    for (const [width, height] of LARGE) {
      const sizes: number[] = []
      for (const zoom of [1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4]) {
        await resize(page, width / zoom, height / zoom)
        const size = await page
          .locator('h1')
          .evaluate((title) => parseFloat(getComputedStyle(title).fontSize))
        sizes.push(size * zoom)
      }
      const where = `${width} × ${height} px: ${sizes.map(Math.round).join(', ')} px`
      // Two sizes that differ by less than a pixel look the same.
      for (const [step, size] of sizes.entries())
        expect(size, where).toBeGreaterThan((sizes[step - 1] ?? 0) - 1)
      expect(sizes.at(-1), where).toBeGreaterThanOrEqual(2 * sizes[0])
    }
  })
}

test('no opening is higher because of its drawing', async ({ page }) => {
  for (const path of ['/mitglied-werden', '/projekte/formulare-ohne-maus']) {
    await openPure(page, path)
    for (const [width, height] of [...LARGE, [2560, 1300]]) {
      await resize(page, width, height)
      const [withDrawing, without] = await page.locator('.opening').evaluate((opening) => {
        const heightOf = () => opening.getBoundingClientRect().height
        const drawing = opening.querySelector<HTMLElement>('.opening-picture > img')!
        const before = heightOf()
        drawing.style.display = 'none'
        const after = heightOf()
        drawing.style.display = ''
        return [before, after]
      })
      expect(withDrawing, `${path} at ${width} × ${height} px`).toBe(without)
    }
  }
})

test('the ring of an opening shows in its whole height, ends before the words and reaches beyond the edge', async ({
  page,
}) => {
  await openPure(page, '/mitglied-werden-mit-ring')
  for (const width of [1024, 1152, 1280, 1440, 1920, 2560])
    for (const height of [600, 768, 950, 1300]) {
      await resize(page, width, height)
      const ring = await page.locator('.opening-content').evaluate((content) => {
        const style = getComputedStyle(content, '::before')
        // The first two columns hold the ring.
        const [edge, first] = getComputedStyle(content).gridTemplateColumns.split(' ')
        const end = parseFloat(edge) + parseFloat(first) - parseFloat(style.right)
        const size = parseFloat(style.width)
        return {
          size,
          start: end - size,
          end,
          above: (content.getBoundingClientRect().height - parseFloat(style.height)) / 2,
          words: content.querySelector('.opening-text')!.getBoundingClientRect().left,
        }
      })
      const where = `${width} × ${height} px: ${JSON.stringify(ring)}`
      expect(ring.size, where).toBeGreaterThanOrEqual(500)
      expect(ring.size, where).toBeLessThanOrEqual(640)
      expect(-ring.start, where).toBeGreaterThanOrEqual(ring.size * 0.1 - 1)
      expect(ring.above, where).toBeGreaterThanOrEqual(0)
      expect(ring.words - ring.end, where).toBeGreaterThanOrEqual(32)
    }
  await resize(page, 1023, 768)
  expect(
    await page
      .locator('.opening-content')
      .evaluate((content) => getComputedStyle(content, '::before').content),
    'below 64 rem',
  ).toBe('none')
})

test('a page has the measures that „Rahmen einer Website“ names', async ({ page }) => {
  await openPure(page, '/barriere-melden')
  const lefts = (selector: string) =>
    page.locator(selector).evaluate((element) => {
      const { left, width } = element.getBoundingClientRect()
      // The ring of the logo begins behind the edge of its file, by 2.5 % of its width.
      return element.localName === 'img' ? left + width * 0.025 : left
    })
  for (const [width, margin] of [
    [1280, 36],
    [640, 36],
    [639, 20],
    [320, 20],
    [304, 19],
    [240, 16],
  ]) {
    await resize(page, width, 800)
    expect(await lefts('h1'), `margin at ${width} px`).toBeCloseTo(margin, 1)
    expect(await lefts('.header-logo img:visible'), `logo at ${width} px`).toBeCloseTo(margin, 1)
  }

  await resize(page, 2560, 1300)
  const head = (await page.locator('.page-head').boundingBox())!
  expect([head.x, head.width]).toEqual([640, 1280])
  const title = await page
    .locator('h1')
    .evaluate((element) => element.offsetWidth / parseFloat(getComputedStyle(element).fontSize))
  expect(title, 'a title is at most 14 em wide').toBeCloseTo(14, 1)

  for (const [width, room] of [
    [1280, 96],
    [392, 56],
  ]) {
    await resize(page, width, 800)
    const rooms = await page.locator('.section').evaluateAll((sections) =>
      sections.flatMap((section, index) => {
        const { paddingBlockStart, paddingBlockEnd } = getComputedStyle(section)
        // The first section of a page follows its title without room.
        return index ? [paddingBlockStart, paddingBlockEnd] : [paddingBlockEnd]
      }),
    )
    expect(rooms.length).toBeGreaterThan(0)
    expect(new Set(rooms), `room of a section at ${width} px`).toEqual(new Set([`${room}px`]))
  }

  await openPure(page, '/mitglied-werden')
  for (const width of [768, 1280, 1920]) {
    await resize(page, width, 900)
    for (const split of await page.locator('.split:not(.split-reverse)').all()) {
      const [columns, gap] = await split.evaluate((element) => {
        const { gridTemplateColumns, columnGap } = getComputedStyle(element)
        return [gridTemplateColumns.split(' ').map(parseFloat), columnGap] as const
      })
      expect(gap, `${width} px`).toBe('64px')
      expect(columns, `${width} px`).toHaveLength(2)
      expect(columns[1] / columns[0], `${width} px`).toBeCloseTo(1.5, 2)
    }
  }
  await resize(page, 767, 900)
  for (const split of await page.locator('.split').all())
    expect(
      await split.evaluate((element) =>
        getComputedStyle(element).gridTemplateColumns.split(' ').length.toString(),
      ),
    ).toBe('1')
})

test('no line of a text is longer than 80 characters, however wide the window', async ({
  page,
}) => {
  const texts = PAGES.filter(({ path }) => !path.startsWith('/pruefbuch'))
  for (const width of [1280, 2560]) {
    await page.setViewportSize({ width, height: 900 })
    for (const { path } of texts) {
      await openSample(page, path)
      const long = await page.locator('main p').evaluateAll((paragraphs) =>
        paragraphs.flatMap((paragraph) => {
          const lines = new Map<number, string>()
          const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT)
          const range = document.createRange()
          while (walker.nextNode()) {
            const node = walker.currentNode as Text
            for (let at = 0; at < node.length; at++) {
              range.setStart(node, at)
              range.setEnd(node, at + 1)
              const box = range.getClientRects()[0]
              if (!box || box.width === 0 || box.height < 2) continue
              const line = Math.round(box.bottom / 6)
              lines.set(line, (lines.get(line) ?? '') + node.data[at])
            }
          }
          return [...lines.values()].filter((line) => line.trim().length > 80)
        }),
      )
      expect(long, `${path} at ${width} px`).toEqual([])
    }
  }
})

test('a heading that begins a text has no room above itself', async ({ page }) => {
  await openWithStyles(
    page,
    `<main><div class="prose"><h2>Eins</h2><p>Text</p><h2>Zwei</h2><p>Text</p></div>
      <div class="prose"><h3>Eins</h3><p>Text</p><h3>Zwei</h3><p>Text</p></div></main>`,
  )
  expect(
    await page
      .locator('.prose > :is(h2, h3)')
      .evaluateAll((headings) => headings.map((heading) => getComputedStyle(heading).marginTop)),
  ).toEqual(['0px', '80px', '0px', '40px'])
})

test('what stands beside a heading begins at the height of its capitals', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  let seen = 0
  for (const { path } of PAGES.filter((sample) => !isOfApp(sample.path))) {
    await openSample(page, path)
    const beside = await page.locator('.split').evaluateAll((splits) =>
      splits.flatMap((split) => {
        /** Upper edge of the capitals in the first line of an element, in Inter. */
        const capitals = (element: Element) => {
          const mark = document.createElement('span')
          mark.style.cssText = 'display: inline-block; inline-size: 0; block-size: 0'
          element.prepend(mark)
          const baseline = mark.getBoundingClientRect().bottom
          mark.remove()
          return baseline - 0.727 * parseFloat(getComputedStyle(element).fontSize)
        }
        const heading = split.querySelector(':scope > h2, :scope > :first-child > h2')
        const other = split.children[1]
        if (!heading || !other) return []
        // A list begins with its line, everything else with its first words.
        const list = other.matches('.collection, .entry-list')
          ? other
          : other.querySelector(':scope > .collection:first-child')
        if (list) {
          const first = [list, ...list.children].find(
            (element) => parseFloat(getComputedStyle(element).borderTopWidth) > 0,
          )!
          return [{ isList: true, by: first.getBoundingClientRect().top - capitals(heading) }]
        }
        const walker = document.createTreeWalker(other, NodeFilter.SHOW_TEXT)
        while (walker.nextNode())
          if (walker.currentNode.textContent!.trim())
            return [
              {
                isList: false,
                by: capitals(walker.currentNode.parentElement!) - capitals(heading),
              },
            ]
        return []
      }),
    )
    seen += beside.length
    for (const { isList, by } of beside)
      expect(Math.abs(by), `${path}: ${by.toFixed(1)} px`).toBeLessThanOrEqual(isList ? 4 : 6)
  }
  expect(seen).toBeGreaterThan(10)
})

test('a cancelled event says so right below its title and asks nobody to register', async ({
  page,
}) => {
  await openSample(page, '/termine/websites-mit-der-tastatur-bedienen')
  const register = page.locator('main a[href$="/anmelden"]')
  await expect(register).toHaveCount(1)
  const title = await page.locator('h1').innerText()
  // What nobody can do in time any more: to register, and to say what they need.
  const invitations = [
    /Anmelden bis/,
    /nach der Anmeldung/,
    /Zum Termin anmelden/,
    /Brauchst du etwas/,
    /bis zum\s/,
    /März/,
  ]
  const words = await page.locator('main').innerText()
  for (const invitation of invitations) expect(words).toMatch(invitation)

  await openSample(page, '/abgesagter-termin')
  await expect(page.locator('h1'), 'the same title').toHaveText(title)
  await expect(page.locator('.page-head > .notice-important')).toContainText(
    'Der Termin ist abgesagt.',
  )
  expect(
    await page.locator('.page-head').evaluate((head) => head.lastElementChild!.className),
    'the news come after title and lead',
  ).toContain('notice-important')
  await expect(register).toHaveCount(0)
  const text = await page.locator('main').innerText()
  for (const invitation of invitations) expect(text).not.toMatch(invitation)
  await expect(page.locator('.event-date .badge-emphasis'), 'behind the old day').toHaveText(
    'Abgesagt',
  )
  await expect(page.locator('.event-date time + .badge-separator + .badge')).toHaveCount(1)
  // Questions stay, and with them the ways to ask.
  await expect(page.getByRole('heading', { name: 'Fragen', exact: true })).toBeVisible()
  await expect(page.locator('main a[href^="tel:"], main a[href^="mailto:"]')).toHaveCount(2)
})

test('the facts of a post stand below their names, and in a row above its text behind them', async ({
  page,
}) => {
  await openSample(page, '/beitraege/overlay-tools')
  for (const [width, media] of [
    [1280, 'screen'],
    [768, 'screen'],
    [767, 'screen'],
    [392, 'screen'],
    [320, 'screen'],
    [718, 'print'],
  ] as const) {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ media })
    await laidOut(page)
    const facts = await page.locator('.post-facts > div').evaluateAll((pairs) =>
      pairs.map((pair) => {
        const [name, value] = [...pair.children].map((part) => {
          const words = document.createRange()
          words.selectNodeContents(part)
          return words.getBoundingClientRect()
        })
        return {
          name: pair.firstElementChild!.textContent,
          mark: getComputedStyle(pair.firstElementChild!, '::after').content,
          size: [name, value].map(({ width, height }) => width > 20 && height > 15),
          isBehind: Math.abs(value.top - name.top) < 1 && value.left > name.right,
          isBelow: Math.abs(value.left - name.left) < 1 && value.top >= name.bottom,
        }
      }),
    )
    const isInRow = width < 768
    expect(facts, `${width} px, ${media}`).toEqual(
      ['Thema', 'Veröffentlicht', 'Geschrieben von'].map((name) => ({
        name,
        // A mark for the eyes: screen readers hear the name, then its value.
        mark: isInRow ? '":" / ""' : 'none',
        size: [true, true],
        isBehind: isInRow,
        isBelow: !isInRow,
      })),
    )
  }
})

test('nothing directly above the footer has its color, or both would be one surface', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  let seen = 0
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    for (const { path } of PAGES.filter((sample) => !isOfApp(sample.path))) {
      await openSample(page, path)
      const { top, color } = await page.locator('body > footer').evaluate((footer) => {
        footer.scrollIntoView({ block: 'center', behavior: 'instant' })
        return {
          top: footer.getBoundingClientRect().top,
          color: getComputedStyle(footer).backgroundColor,
        }
      })
      if (top < 12) continue
      const points = [2, 100, 640, 1180, 1277].map((x) => ({ x, y: top - 8 }))
      expect(await shownAt(page, points), `${path}, ${colorScheme}`).not.toContain(color)
      seen++
    }
  }
  expect(seen).toBeGreaterThan(30)
})

/** Edge of the squares whose mean colors are compared, in pixels of a file. */
const SQUARE = 16

/**
 * How far these may be apart, of 255: a browser does not paint the edges of letters alike every time. A dark number on
 * yellow that lies a quarter of a pixel further to the side changes a square by 11.
 */
const TOLERANCE = 20

/**
 * Compares two pictures square by square.
 *
 * @param page - A page of the browser, which reads the pictures.
 * @param now - A picture as it looks now.
 * @param file - The one in the manual.
 * @returns What is different, in words: their sizes, or how many squares and where the first one lies.
 */
async function differences(page: Page, now: Buffer, file: Buffer): Promise<string> {
  return page.evaluate(
    async ({ files, square, tolerance }) => {
      const [a, b] = await Promise.all(
        files.map(async (data) => {
          const bitmap = await createImageBitmap(
            await (await fetch(`data:image/webp;base64,${data}`)).blob(),
          )
          const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d')!
          context.drawImage(bitmap, 0, 0)
          return context.getImageData(0, 0, bitmap.width, bitmap.height)
        }),
      )
      if (a.width !== b.width || a.height !== b.height)
        return `now ${a.width} × ${a.height} px, the file ${b.width} × ${b.height} px`
      const apart: string[] = []
      for (let top = 0; top < a.height; top += square)
        for (let left = 0; left < a.width; left += square) {
          const [right, bottom] = [
            Math.min(left + square, a.width),
            Math.min(top + square, a.height),
          ]
          const sums = [0, 0, 0]
          for (let y = top; y < bottom; y++)
            for (let x = left; x < right; x++)
              for (const channel of sums.keys()) {
                const at = (y * a.width + x) * 4 + channel
                sums[channel] += a.data[at] - b.data[at]
              }
          const pixels = (right - left) * (bottom - top)
          const by = Math.max(...sums.map((sum) => Math.abs(sum) / pixels))
          if (by > tolerance) apart.push(`${Math.round(by)} of 255 at ${left}, ${top}`)
        }
      return apart.length ? `${apart.length} squares, the first by ${apart[0]}` : ''
    },
    {
      files: [now, file].map((picture) => picture.toString('base64')),
      square: SQUARE,
      tolerance: TOLERANCE,
    },
  )
}

/** Reads a picture of the manual. */
const fileOf = (name: string): Buffer =>
  readFileSync(new URL(`../../docs/public/layouts/${name}`, import.meta.url))

/** What to do about a picture that shows an older state. */
const drawAgain = (name: string): string =>
  `docs/public/layouts/${name} is out of date: node scripts/layouts/draw.mjs draws it again after npm run docs:build`

for (const picture of PICTURES)
  test(`the picture „${picture.name}“ shows its page as it is now`, async ({
    page,
    browser,
    baseURL,
  }) => {
    for (const mode of ['light', 'dark'] as const) {
      const sample = await openPage(browser, baseURL!, picture, mode)
      const now = await takePicture(sample, picture)
      await sample.close()
      const name = `${picture.name}_${mode}.webp`
      expect(await differences(page, now, fileOf(name)), drawAgain(name)).toBe('')
    }
  })

test('the picture of an issue of the newsletter shows it as it is now', async ({
  page,
  browser,
  baseURL,
}) => {
  const now = await takeIssue(browser, baseURL!)
  expect(await differences(page, now, fileOf(ISSUE.file)), drawAgain(ISSUE.file)).toBe('')
})

/** The pages of the manual that show windows side by side, each below a title of its own. */
const SIDE_BY_SIDE = ['layouts', 'komponenten'].flatMap((folder) => {
  const files = new URL(`../../docs/${folder}/`, import.meta.url)
  return readdirSync(files)
    .filter((file) => file.endsWith('.md'))
    .filter((file) =>
      /demo-columns.*window-picture/.test(readFileSync(new URL(file, files), 'utf8')),
    )
    .map((file) => `/${folder}/${file.replace(/(index)?\.md$/, '')}`)
})

test('windows side by side begin at one height, also where one title takes a line more', async ({
  page,
}) => {
  expect(SIDE_BY_SIDE).toContain('/layouts/app-im-browser')
  for (const path of SIDE_BY_SIDE) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    for (const [width, media] of [
      [1280, 'screen'],
      [1024, 'screen'],
      [768, 'screen'],
      [718, 'print'],
      [642, 'print'],
    ] as const) {
      await page.setViewportSize({ width, height: 900 })
      await page.emulateMedia({ media })
      const figures = await page
        .locator('.demo-columns:has(.window-picture)')
        .evaluateAll((all) =>
          all.map((figure) =>
            [...figure.querySelectorAll('.window-picture')].map((picture) =>
              picture.getBoundingClientRect().toJSON(),
            ),
          ),
        )
      expect(figures.length, path).toBeGreaterThan(0)
      for (const windows of figures)
        for (const one of windows)
          for (const other of windows)
            if (one.top < other.bottom && other.top < one.bottom)
              expect(
                Math.abs(one.top - other.top),
                `${path} at ${width} px, ${media}`,
              ).toBeLessThan(0.5)
    }
  }
})

test('four phones stand in one row or in pairs, equally wide, and on paper always in one row', async ({
  page,
}) => {
  await page.goto('/layouts/formular-in-schritten')
  await page.evaluate(() => document.fonts.ready)
  const pictures = page.locator('.demo-columns-of-phones:has(> :nth-child(4)) .window-picture')
  for (const [width, inRow, media, text] of [
    [1280, 4, 'screen', 16],
    [768, 4, 'screen', 16],
    [480, 2, 'screen', 16],
    [392, 2, 'screen', 16],
    [320, 2, 'screen', 16],
    [718, 4, 'print', 16],
    [642, 4, 'print', 16],
    // The last one, because pages do not turn into paper any more after a change of this setting.
    [392, 2, 'screen', 32],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ media })
    if (text !== 16) await setTextSize(page, text)
    const where = `at ${width} px, ${media}, text of ${text} px`
    const boxes = await pictures.evaluateAll((all) =>
      all.map((picture) => picture.getBoundingClientRect().toJSON()),
    )
    expect(boxes, where).toHaveLength(4)
    const rows = new Set(boxes.map(({ bottom }) => Math.round(bottom)))
    expect(boxes.length / rows.size, where).toBe(inRow)
    for (const box of boxes) {
      expect(box.width, where).toBeCloseTo(boxes[0].width, 0)
      expect(box.width, where).toBeGreaterThan(110)
    }
  }
})

test('a corner of a window is as large as in the window, and never so small that nobody can read it', async ({
  page,
}) => {
  const corners = PICTURES.filter(({ corner }) => corner)
  expect(corners.length).toBeGreaterThanOrEqual(4)
  for (const path of ['/komponenten/app-frame', '/komponenten/header']) {
    await page.goto(path)
    for (const width of [1440, 1280, 768, 392, 320]) {
      await page.setViewportSize({ width, height: 900 })
      const shown = await page
        .locator('.demo-columns-of-corners .window-picture')
        .filter({ visible: true })
        .evaluateAll((all) => all.map((picture) => picture.getBoundingClientRect().width))
      expect(shown, path).toHaveLength(2)
      for (const size of shown) {
        expect(size, `${path} at ${width} px`).toBeLessThanOrEqual(corners[0].corner!.width)
        expect(size, `${path} at ${width} px`).toBeGreaterThanOrEqual(width < 360 ? 236 : 256)
      }
    }
  }
})

/** The page of the manual that sets numbers beside a picture. */
function pageWithNumbers(name: string): string {
  const folder = new URL('../../docs/layouts/', import.meta.url)
  const file = readdirSync(folder).find((entry) =>
    new RegExp(`class="numbered-picture[^>]*>.*?/${name}_light\\.webp`).test(
      readFileSync(new URL(entry, folder), 'utf8'),
    ),
  )
  return `/layouts/${file!.replace(/(index)?\.md$/, '')}`
}

for (const picture of PICTURES.filter(({ parts }) => parts))
  test(`the numbers beside the picture „${picture.name}“ stand at its parts, clear of each other on a phone`, async ({
    page,
    browser,
    baseURL,
  }) => {
    const sample = await openPage(browser, baseURL!, picture, 'light')
    const parts = await placesOf(sample, picture)
    await sample.close()

    await page.goto(pageWithNumbers(picture.name))
    const figure = page.locator('.numbered-picture', {
      has: page.locator(`img[src$="/${picture.name}_light.webp"]`),
    })
    const numbers = await figure
      .locator('.picture-number')
      .evaluateAll((all) =>
        all.map((number) => parseFloat((number as HTMLElement).style.getPropertyValue('--at'))),
      )
    expect(numbers).toHaveLength(parts.length)
    for (const [index, { part, from, to }] of parts.entries()) {
      expect(numbers[index], `${part} begins`).toBeGreaterThanOrEqual(from - 0.5)
      expect(numbers[index], `${part} ends`).toBeLessThanOrEqual(to + 0.5)
    }

    for (const [width, text] of [
      [1280, 16],
      [768, 16],
      [392, 16],
      [320, 16],
      [392, 32],
      [320, 32],
    ]) {
      const window = `${width} px, text of ${text} px`
      await page.setViewportSize({ width, height: 800 })
      await setTextSize(page, text)
      await figure.scrollIntoViewIfNeeded()
      const boxes = await figure
        .locator('.picture-number')
        .evaluateAll((all) => all.map((number) => number.getBoundingClientRect().toJSON()))
      for (const [index, one] of boxes.entries()) {
        expect(one.left, `number ${index + 1} at ${window}`).toBeGreaterThanOrEqual(0)
        expect(one.right, `number ${index + 1} at ${window}`).toBeLessThanOrEqual(width)
        // Two numbers on one side: a digit is 0.727 of its line high, and 4 px stay between two of them.
        for (const [next, other] of boxes.entries())
          if (next > index && one.left < other.right && other.left < one.right)
            expect(
              Math.abs(one.top - other.top),
              `numbers ${index + 1} and ${next + 1} at ${window}`,
            ).toBeGreaterThanOrEqual(0.727 * one.height + 4)
      }
    }
  })
