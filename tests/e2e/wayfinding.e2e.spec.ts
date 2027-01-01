/**
 * Navigation and breadcrumbs as components (docs/komponenten/navigation.md,
 * docs/komponenten/breadcrumbs.md, D-084); the manual's own navigations are tested in
 * navigation.e2e.spec.ts.
 *
 * A row shows its entries side by side from 40 rem on and folds under „Menü“ below, by its own width and
 * not by that of the window, and CSS alone decides it. The script that the page prints says so in the
 * HTML. It moves nothing, leaves alone what people have opened, keeps the focus and leaves the text below
 * in its place. The menu pushes the page down. In the header that the page prints, the row moves below the
 * logo as soon as it has too little room beside it. Up to four entries stay in view at every width.
 *
 * Every entry is a target of 44 × 44 CSS px. The current one shows a bar, below its words in a row and at
 * their start in a column, and semibold words, without moving another word, and takes the system colors in
 * contrast themes. In a row nobody takes the bar for the underline of a link: it is stronger, wider than
 * the words and further from them. The entries of a group move in, and its closed title carries the bar. The links in the
 * footer are underlined, all but the current one, in the colors of the surface that they stand on. The skip
 * link is in view only while it has the focus, and then whole. The pictures of states look like the real
 * ones, and nothing keeps the state of a pointer after a tap.
 *
 * Navigations have names, at most one current entry, whose group says so too, and lists, as the
 * accessibility tree has them. Breadcrumbs show their symbol between the steps and at the start of every
 * new line, also from right to left, clear of the focus ring; in a window narrower than 20 rem every step has
 * a line of its own, and no word breaks that would fit. On paper all of it is missing except in the examples.
 * The sides of a comparison are equally wide on every page, and below each other the title of a side stands
 * closest to its own.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed } from './contrast'
import { paintedSign, wordBox, type Box } from './painted-sign'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles, samples } from './samples'
import { checkFocusInFoldingRow, checkFoldingRow, checkPlaceBelowFoldingRow } from './unfolding'

const NAVIGATION = '/komponenten/navigation'
const BREADCRUMBS = '/komponenten/breadcrumbs'

/** The samples of the page: a header with „Menü“, a row without it, a column with groups. */
const [HEADER, ROW, GROUPS] = samples('komponenten/navigation', 'html')
const [SCRIPT] = samples('komponenten/navigation', 'js')
const [PAGE_HEADER] = samples('komponenten/navigation', 'css')
const [TRAIL] = samples('komponenten/breadcrumbs', 'html')

/** The same breadcrumbs with one more step, whose name is narrower than a target. */
const SHORT_STEP = TRAIL.replace(
  '<li><a href="/kb">',
  '<li><a href="/wir">Wir</a></li><li><a href="/kb">',
)

/** Breadcrumbs with long names, which need more than one line on a phone. */
const LONG_TRAIL =
  '<nav class="breadcrumbs" aria-label="Du bist hier"><ol class="breadcrumbs-list"><li><a href="/">Startseite</a></li><li><a href="/">Erklärung zur Barrierefreiheit</a></li><li><a href="/">Konformitätsberichte</a></li><li><span aria-current="page">Konformitätsbericht der Website</span></li></ol></nav>'

/** Where the symbol of a step is painted, also in the margin: its neighbours are hidden for that moment. */
const signOfStep = async (step: Locator): Promise<Box | undefined> => {
  const showOthers = (visibility: string) =>
    step.evaluate((node, visibility) => {
      for (const other of node.parentElement!.children)
        if (other !== node) (other as HTMLElement).style.visibility = visibility
    }, visibility)
  await showOthers('hidden')
  const sign = await paintedSign(step, 36)
  await showOthers('')
  return sign
}

/** The first line of a step's name. Its letters run from left to right, also in a line that runs to the left. */
const firstLine = (step: Locator): Promise<Box> =>
  step.evaluate((node) => {
    const words = document.createRange()
    words.selectNodeContents(node.querySelector('a, span')!)
    const { left, right, top, bottom } = words.getClientRects()[0]
    return { left, right, top, bottom }
  })

/** A place of a certain width for a sample, with some text below it. */
const room = (sample: string, width: string): string =>
  `<div id="room" style="inline-size: ${width}; margin: 24px">${sample}<p id="below">Danach</p></div>`

/** The boxes of all elements that a selector finds, rounded to half a pixel. */
const boxes = (
  page: Page,
  selector: string,
): Promise<{ x: number; y: number; width: number; height: number }[]> =>
  page.locator(selector).evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect()
      const round = (value: number): number => Math.round(value * 2) / 2
      return { x: round(x), y: round(y), width: round(width), height: round(height) }
    }),
  )

/** The words that break between two letters, in all elements that a selector finds and people see. */
const brokenWords = (page: Page, selector: string): Promise<string[]> =>
  page.locator(selector).evaluateAll((elements) =>
    elements
      .filter((element) => element.checkVisibility())
      .flatMap((element) => {
        const broken: string[] = []
        const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
        while (texts.nextNode()) {
          const text = texts.currentNode as Text
          for (const { 0: word, index } of text.data.matchAll(/[\p{L}\p{N}]+/gu)) {
            const range = document.createRange()
            range.setStart(text, index)
            range.setEnd(text, index + word.length)
            const parts = [...range.getClientRects()].filter(({ width }) => width > 0)
            if (new Set(parts.map(({ top }) => Math.round(top))).size > 1) broken.push(word)
          }
        }
        return broken
      }),
  )

/** What a state changes on an entry or a title. */
const look = (element: Locator): Promise<Record<string, string>> =>
  element.evaluate((node) => {
    const style = getComputedStyle(node)
    return {
      color: style.color,
      surface: style.backgroundColor,
      underline:
        style.textDecorationLine === 'none' ? 'none' : `underline ${style.textDecorationThickness}`,
      frame: `${style.borderBlockStartWidth} ${style.borderBlockStartColor}`,
      sign: getComputedStyle(node, '::after').backgroundColor,
    }
  })

test('a row shows its entries side by side from 40 rem of its own width on, and folds them under „Menü“ below', ({
  page,
}) => checkFoldingRow(page))

test('the script that the page prints says in the HTML that a wide row is open, moves nothing and leaves an open menu alone', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const problems: string[] = []
    Object.assign(window, { problems })
    window.addEventListener('error', (event) => problems.push(event.message))
  })
  /** Changes the width and waits until the browser has told the script about it. */
  const resize = async (width: number): Promise<void> => {
    await page.setViewportSize({ width, height: 800 })
    await page.evaluate(
      () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
    )
  }
  const menu = page.locator('.navigation-menu')
  const title = page.locator('.navigation-menu-title')
  await resize(1000)
  await openWithStyles(page, room(HEADER, 'auto'))
  await expect(menu).not.toHaveAttribute('open')
  const before = await boxes(page, '#room, .navigation-list a, #below')
  await page.addScriptTag({ content: SCRIPT })
  await expect(menu).toHaveAttribute('open')
  expect(await boxes(page, '#room, .navigation-list a, #below')).toEqual(before)
  // A phone that is turned: the row becomes narrow, and the menu starts closed.
  await resize(500)
  await expect(title).toBeVisible()
  await expect(menu).not.toHaveAttribute('open')
  await title.click()
  await resize(450)
  await expect(menu).toHaveAttribute('open')
  await resize(1000)
  await expect(title).toBeHidden()
  await expect(menu).toHaveAttribute('open')
  await resize(500)
  await expect(menu).not.toHaveAttribute('open')
  expect(await page.evaluate(() => (window as unknown as { problems: string[] }).problems)).toEqual(
    [],
  )
  // Opened before the script arrives, as on a slow connection.
  await openWithStyles(page, room(HEADER, 'auto'))
  await title.click()
  await page.addScriptTag({ content: SCRIPT })
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)))
  await expect(menu).toHaveAttribute('open')
})

test('a row that gets narrow keeps the entry with the focus in view, by the script that the page prints', ({
  page,
}) => checkFocusInFoldingRow(page))

test('a row that folds leaves the text below it in its place, by the script that the page prints', ({
  page,
}) => checkPlaceBelowFoldingRow(page))

/** What the utilities of the printed header do; one that is missing here is new on the page. */
const UTILITIES: Record<string, string> = {
  flex: 'display: flex',
  'flex-wrap': 'flex-wrap: wrap',
  'items-start': 'align-items: start',
  'gap-x-6': 'column-gap: 1.5rem',
  'gap-y-2': 'row-gap: 0.5rem',
  grow: 'flex-grow: 1',
  'basis-48': 'flex-basis: 12rem',
  'basis-80': 'flex-basis: 20rem',
}

for (const { sample, basis } of [
  { sample: HEADER, basis: 'basis-48' },
  { sample: `<header>${ROW}</header>`, basis: 'basis-80' },
]) {
  test(`beside a logo the navigation takes the rest of the row or moves below it, with ${basis}`, async ({
    page,
  }) => {
    const styles = PAGE_HEADER.replace('basis-48', basis).replaceAll(
      /@apply ([^;]+);/g,
      (_, names: string) =>
        names
          .split(' ')
          .map((name) => `${UTILITIES[name] ?? name};`)
          .join(''),
    )
    expect(styles).not.toContain('undefined')
    for (const { width, textSize, beside } of [
      { width: 1280, textSize: 16, beside: true },
      { width: 390, textSize: 16, beside: false },
      { width: 320, textSize: 16, beside: false },
      { width: 320, textSize: 32, beside: false },
    ]) {
      await page.setViewportSize({ width, height: 700 })
      await setTextSize(page, textSize)
      await openWithStyles(
        page,
        `<style>${styles}</style><div style="padding-inline: 1.25rem">${sample.replace('<header>', '<header><a id="logo" href="/" style="inline-size: 11rem; max-inline-size: 100%; block-size: 3rem">Logo</a>')}</div>`,
      )
      const name = `${width} px, ${textSize} px text`
      const [logo] = await boxes(page, '#logo')
      const [navigation] = await boxes(page, 'header > nav')
      if (beside) expect(navigation.x, name).toBeGreaterThanOrEqual(logo.x + logo.width)
      else expect(navigation.y, name).toBeGreaterThanOrEqual(logo.y + logo.height)
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
        `${name}: nothing scrolls sideways`,
      ).toBeLessThanOrEqual(0)
      // No word is broken inside: every entry and title in view is as wide as its longest word.
      const shown = page.locator('header > nav :is(a, summary)').filter({ visible: true })
      expect(await shown.count(), name).toBeGreaterThan(0)
      for (const entry of await shown.all()) {
        const box = (await entry.boundingBox())!
        expect(box.width, `${name}: ${await entry.innerText()}`).toBeGreaterThanOrEqual(44)
        expect(box.height, `${name}: ${await entry.innerText()}`).toBeGreaterThanOrEqual(44)
      }
    }
  })
}

for (const { width, textSize, spacing } of [
  { width: 320, textSize: 16, spacing: false },
  { width: 320, textSize: 16, spacing: true },
  { width: 320, textSize: 32, spacing: false },
  // A phone at 200 % zoom, where the margin of a page is at its narrowest.
  { width: 195, textSize: 16, spacing: false },
  { width: 1200, textSize: 16, spacing: false },
]) {
  test(`at ${width} px and ${textSize} px text${spacing ? ' with text spacing' : ''}, entries are targets of 44 px in view that do not overlap`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1200 })
    await setTextSize(page, textSize)
    // As much room at the edge as the pages ask for, the side margin of a page: the bar of a column hangs into
    // it, and the focus ring around that.
    await openWithStyles(
      page,
      [ROW, GROUPS, SHORT_STEP]
        .map((sample) => `<div class="page-content" style="padding-block: 1.25rem">${sample}</div>`)
        .join(''),
    )
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    await page
      .locator('details')
      .evaluateAll((all) => all.forEach((one) => ((one as HTMLDetailsElement).open = true)))
    const targets = 'nav a, nav summary'
    for (const target of await page.locator(targets).all()) await expect(target).toBeVisible()
    const all = await boxes(page, targets)
    expect(all.length).toBe(12)
    for (const [index, box] of all.entries()) {
      const name = await page.locator(targets).nth(index).innerText()
      expect(box.width, name).toBeGreaterThanOrEqual(44)
      expect(box.height, name).toBeGreaterThanOrEqual(44)
      expect(box.x - 6, `${name}: its focus ring`).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width + 6, `${name}: its focus ring`).toBeLessThanOrEqual(width)
      for (const other of all.slice(index + 1)) {
        const apart =
          other.x >= box.x + box.width - 0.5 ||
          box.x >= other.x + other.width - 0.5 ||
          other.y >= box.y + box.height - 0.5 ||
          box.y >= other.y + other.height - 0.5
        expect(apart, `${name} and the target at ${other.x}, ${other.y}`).toBe(true)
      }
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const forcedColors of ['none', 'active'] as const) {
    test(`the current entry shows a bar and semibold words and moves no other word, in a ${colorScheme} ${forcedColors === 'active' ? 'contrast theme' : 'mode'}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, forcedColors })
      await page.setViewportSize({ width: 1000, height: 1200 })
      await openWithStyles(page, room(`${HEADER}${GROUPS}`, 'auto'))
      const [bar, ordinary, heading, canvas] = await computed(
        page,
        forcedColors === 'active'
          ? ['CanvasText', 'LinkText', 'LinkText', 'Canvas']
          : [
              'var(--dbf-color-role-ornament)',
              'var(--dbf-color-role-text)',
              'var(--dbf-color-role-heading)',
              'transparent',
            ],
      )
      for (const { list, edge, other } of [
        { list: '.navigation-row .navigation-list', edge: 'BlockEnd', other: 'BlockStart' },
        { list: '.navigation-group[open] .navigation-list', edge: 'InlineStart', other: undefined },
      ] as const) {
        const read = (entry: Locator) =>
          entry.evaluate(
            (node, sides) => {
              const style = getComputedStyle(node) as unknown as Record<string, string>
              return {
                width: style[`border${sides.edge}Width`],
                color: style[`border${sides.edge}Color`],
                opposite: sides.other && style[`border${sides.other}Color`],
                weight: style.fontWeight,
                words: style.color,
                underline: style.textDecorationLine,
              }
            },
            { edge, other },
          )
        const current = await read(page.locator(`${list} a[aria-current]`))
        expect(current, list).toEqual({
          width: '4px',
          color: bar,
          opposite: other && canvas,
          weight: '600',
          words: heading,
          underline: 'none',
        })
        const plain = page.locator(`${list} a:not([aria-current])`)
        expect(await read(plain.first()), list).toEqual({
          width: '4px',
          color: canvas,
          opposite: other && canvas,
          weight: '400',
          words: ordinary,
          underline: 'none',
        })
        // All words stand on one line: at one height in a row, at one edge in a column.
        const words = []
        for (const entry of await page.locator(`${list} a`).all())
          words.push(await wordBox(entry, 'first'))
        const side = edge === 'BlockEnd' ? 'top' : 'left'
        for (const word of words) expect(word[side], list).toBeCloseTo(words[0][side], 1)
      }
    })
  }
}

for (const textSize of [16, 32]) {
  test(`with ${textSize} px text, the bar of a row is stronger than the underline of a link, wider than the words on both sides and further from them`, async ({
    page,
  }) => {
    const scale = textSize / 16
    await setTextSize(page, textSize)
    await page.setViewportSize({ width: 1000 * scale, height: 800 })
    for (const small of [false, true]) {
      const row = small
        ? HEADER.replace(
            'navigation navigation-row',
            'navigation navigation-row navigation-secondary',
          )
        : HEADER
      if (small) expect(row).not.toBe(HEADER)
      await openWithStyles(page, room(row, 'auto'))
      const current = page.locator('.navigation-list a[aria-current]')
      // Under a pointer, where the underline is strongest and both are in view.
      await current.hover()
      const { below, thick, beyond, underline } = await current.evaluate((node) => {
        const line = node.appendChild(document.createElement('span'))
        line.style.cssText = 'display: inline-block; inline-size: 1px; block-size: 0'
        const baseline = line.getBoundingClientRect().bottom
        line.remove()
        const words = document.createRange()
        words.selectNodeContents(node)
        const [text] = words.getClientRects()
        const box = node.getBoundingClientRect()
        const style = getComputedStyle(node)
        const thick = parseFloat(style.borderBlockEndWidth)
        return {
          below: box.bottom - thick - baseline,
          thick,
          beyond: [text.left - box.left, box.right - text.right].map(Math.round),
          underline: {
            line: style.textDecorationLine,
            thick: parseFloat(style.textDecorationThickness),
            below: parseFloat(style.textUnderlineOffset),
          },
        }
      })
      expect(underline.line).toBe('underline')
      expect(thick).toBe(4 * scale)
      expect(thick).toBeGreaterThanOrEqual(2 * underline.thick)
      expect(beyond).toEqual([12 * scale, 12 * scale])
      expect(below).toBeGreaterThan(2 * (underline.below + underline.thick))
    }
  })
}

test('where a row wraps, the bar stays closer to its own words than to what lies below, also above a call to action', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 })
  // The first line holds the current entry, and below it other entries or a button.
  const lines = {
    entries:
      '<li><a href="/a" aria-current="page">Barrierefreiheit prüfen</a></li><li><a href="/b">Mitmachen und spenden</a></li>',
    'a call to action':
      '<li><a href="/a" aria-current="page">Barrierefreiheit prüfen</a></li><li><a class="call-to-action" href="/b">Mitglied werden</a></li>',
  }
  for (const [name, entries] of Object.entries(lines)) {
    await openWithStyles(
      page,
      room(
        `<nav class="navigation navigation-row" aria-label="Bereiche"><ul class="navigation-list">${entries}</ul></nav>`,
        'auto',
      ),
    )
    const [current, next] = await boxes(page, '.navigation-list a')
    expect(next.y, `${name}: a line of its own`).toBeGreaterThan(current.y + current.height)
    const own = await wordBox(page.locator('[aria-current]'), 'last')
    const bar = current.y + current.height
    // A button begins with its edge, an entry with its words.
    const below =
      name === 'entries'
        ? (await wordBox(page.locator('.navigation-list a').last(), 'first')).top
        : next.y
    expect(below - bar, name).toBeGreaterThanOrEqual(24)
    expect(below - bar, name).toBeGreaterThanOrEqual(1.5 * (bar - 4 - own.bottom))
  }
})

test('the words of a column stand in line with the text around them, and those of a group move in by 1 rem', async ({
  page,
}) => {
  await openWithStyles(page, room(GROUPS, '20rem'))
  const text = await wordBox(page.locator('#below'), 'first')
  const group = page.locator('.navigation-group[open]')
  const title = await wordBox(group.locator('summary'), 'first')
  const entry = await wordBox(group.locator('a').first(), 'first')
  expect(title.left).toBeCloseTo(text.left, 0)
  expect(entry.left - title.left).toBeCloseTo(16, 0)
  // The measures of the page: the bar begins 12 px before the words, and 8 px follow an open group.
  const [column] = await boxes(page, '.navigation-group[open] summary')
  expect(title.left - column.x).toBeCloseTo(12, 0)
  await page.locator('summary').first().click()
  const last = (await boxes(page, '.navigation-group:first-child a')).at(-1)!
  const next = (await boxes(page, '.navigation-group:last-child summary'))[0]
  expect(next.y - last.y - last.height).toBeCloseTo(8, 0)
})

test('a closed group carries the bar of the current page inside it, an open one leaves it to the entry, and several stay open', async ({
  page,
}) => {
  await openWithStyles(page, room(GROUPS, '20rem'))
  const [bar, heading, text] = await computed(page, [
    'var(--dbf-color-role-ornament)',
    'var(--dbf-color-role-heading)',
    'var(--dbf-color-role-text)',
  ])
  const groups = page.locator('.navigation-group')
  const current = groups.filter({ has: page.locator('[aria-current]') })
  const other = groups.filter({ hasNot: page.locator('[aria-current]') }).first()
  const look = (title: Locator) =>
    title.evaluate((node) => {
      const { borderInlineStartColor, color, fontWeight } = getComputedStyle(node)
      return { bar: borderInlineStartColor, color, weight: fontWeight }
    })
  await expect(current).toHaveAttribute('open')
  // Semibold like every title that opens something, also without the current page inside.
  const plain = { bar: 'rgba(0, 0, 0, 0)', color: text, weight: '600' }
  expect(await look(current.locator('summary'))).toEqual(plain)
  expect(await look(other.locator('summary'))).toEqual(plain)
  await other.locator('summary').click()
  await expect(other).toHaveAttribute('open')
  await expect(current, 'the other group stays open').toHaveAttribute('open')
  await current.locator('summary').click()
  await expect(current).not.toHaveAttribute('open')
  await page.mouse.move(0, 0)
  expect(await look(current.locator('summary'))).toEqual({ bar, color: heading, weight: '600' })
  expect(await look(other.locator('summary'))).toEqual(plain)
})

test('links in a row of small text are underlined, in the color of links on their surface, and stand one below the other in a narrow place', async ({
  page,
}) => {
  await page.goto(NAVIGATION)
  // The example stands on the emphasis band, whose links are white; the footer of the manual, on a
  // light one, is tested below.
  const footer = page.locator('main .band-emphasis .navigation-row.navigation-secondary')
  const role = (name: string) =>
    footer.evaluate((node, name) => {
      const probe = node.appendChild(document.createElement('span'))
      probe.style.color = `var(--dbf-color-role-${name})`
      const { color } = getComputedStyle(probe)
      probe.remove()
      return color
    }, name)
  const link = await role('link')
  const [onThePage] = await computed(page, ['var(--dbf-color-role-link)'])
  expect(link, 'the band has a color of its own for links').not.toBe(onThePage)
  const look = (entry: Locator) =>
    entry.evaluate((node) => {
      const { color, fontSize: size, textDecorationLine: line } = getComputedStyle(node)
      return { color, size, line }
    })
  const others = await footer.locator('a:not([aria-current])').all()
  expect(others.length).toBeGreaterThan(1)
  for (const entry of others)
    expect(await look(entry)).toEqual({ color: link, size: '16px', line: 'underline' })
  expect(await look(footer.locator('[aria-current="page"]'))).toEqual({
    color: await role('heading'),
    size: '16px',
    line: 'none',
  })
  const rows = async () => {
    const all = await footer.getByRole('link').all()
    return new Set(
      await Promise.all(all.map(async (entry) => Math.round((await entry.boundingBox())!.y))),
    ).size
  }
  expect(await rows()).toBe(1)
  await page.setViewportSize({ width: 390, height: 800 })
  expect(await rows()).toBe(await footer.getByRole('link').count())
})

test('the current entry of a row of small text shows its bar and semibold words in the place of the underline, side by side and stacked', async ({
  page,
}) => {
  for (const [width, bar, side] of [
    [1200, 'borderBlockEndColor', 'borderBlockEndWidth'],
    [390, 'borderInlineStartColor', 'borderInlineStartWidth'],
  ] as const) {
    await page.setViewportSize({ width, height: 800 })
    // The footer of the manual leads to this very page.
    await page.goto('/lizenzen')
    const [ornament, heading, link] = await computed(page, [
      'var(--dbf-color-role-ornament)',
      'var(--dbf-color-role-heading)',
      'var(--dbf-color-role-link)',
    ])
    const footer = page.locator('footer .navigation-row.navigation-secondary')
    const look = (entry: Locator) =>
      entry.evaluate(
        (node, [bar, side]) => {
          const style = getComputedStyle(node)
          const { color, fontWeight: weight, textDecorationLine: line } = style
          return { bar: style[bar], thick: style[side], color, weight, line }
        },
        [bar, side] as const,
      )
    const current = footer.locator('[aria-current="page"]')
    await expect(current).toHaveCount(1)
    expect(await look(current), `${width} px`).toEqual({
      bar: ornament,
      thick: '4px',
      color: heading,
      weight: '600',
      line: 'none',
    })
    for (const entry of await footer.locator('a:not([aria-current])').all()) {
      expect(await look(entry), `${width} px`).toEqual({
        bar: 'rgba(0, 0, 0, 0)',
        thick: '4px',
        color: link,
        weight: '400',
        line: 'underline',
      })
    }
  }
})

test('the skip link comes first, shows only while it has the focus and leads into the content', async ({
  page,
}) => {
  for (const [width, textSize] of [
    [320, 16],
    [320, 32],
    [1200, 16],
  ]) {
    await page.setViewportSize({ width, height: 800 })
    await setTextSize(page, textSize)
    await openWithStyles(page, HEADER)
    const link = page.locator('.skip-link')
    const { width: hidden } = (await link.boundingBox())!
    expect(hidden, 'at rest').toBeLessThanOrEqual(1)
    await page.keyboard.press('Tab')
    await expect(link).toBeFocused()
    const box = (await link.boundingBox())!
    expect(box.height).toBeGreaterThanOrEqual(44)
    expect(box.x).toBeGreaterThanOrEqual(9)
    expect(box.y).toBeGreaterThanOrEqual(9)
    expect(box.x + box.width).toBeLessThanOrEqual(width - 9)
    // Nothing of the page covers it.
    const top = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x, y)?.className,
      [box.x + 5, box.y + 5],
    )
    expect(top).toBe('skip-link')
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
    expect((await link.boundingBox())!.width, 'after its use').toBeLessThanOrEqual(1)
  }
})

test('after a tap on a touchscreen, no entry and no title keeps the look of a pointer', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 800 },
  })
  const page = await context.newPage()
  await openWithStyles(page, room(`${HEADER}${GROUPS}`, '340px'))
  // Links that lead nowhere, so that the page stays.
  await page
    .locator('nav a')
    .evaluateAll((links) => links.forEach((link) => link.setAttribute('href', '#below')))
  for (const selector of [
    // First „Menü“, which opens the entries of the row.
    '.navigation-menu-title',
    '.navigation-row .navigation-list a',
    '.navigation-group-title',
    '.navigation-group[open] a',
  ]) {
    const element = page.locator(selector).first()
    const { sign: _sign, ...rest } = await look(element)
    await element.tap()
    const { sign: _other, ...tapped } = await look(element)
    expect(tapped, selector).toEqual(rest)
  }
  await context.close()
})

test('on a phone with 200 % text, no word of a title or of an entry breaks between two letters', async ({
  page,
}) => {
  await setTextSize(page, 32)
  for (const [width, route] of [
    [320, NAVIGATION],
    [390, NAVIGATION],
    [390, '/komponenten/disclosure'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(route)
    await page
      .locator('details')
      .evaluateAll((all) => all.forEach((one) => ((one as HTMLDetailsElement).open = true)))
    const words = '.navigation summary, .navigation a, .navigation-title, .disclosure-title'
    expect(await page.locator(words).count(), route).toBeGreaterThan(20)
    expect(await brokenWords(page, words), `${route} at ${width} px`).toEqual([])
  }
})

test('a line above a title says where its list begins only in a narrow window with groups', async ({
  page,
}) => {
  const list = (title: string, entry: string): string =>
    `<p class="navigation-title">${title}</p><ul class="navigation-list"><li>${entry}</li></ul>`
  const entry = '<a href="#below">Farben</a>'
  const group =
    '<details class="navigation-group"><summary class="navigation-group-title">Logo</summary></details>'
  for (const [width, second, expected] of [
    [300, group, ['0px', '1px']],
    [300, entry, ['0px', '0px']],
    [640, group, ['0px', '0px']],
  ] as const) {
    await page.setViewportSize({ width, height: 600 })
    const lists = list('Marke', entry) + list('Digital', second)
    await openWithStyles(page, room(`<nav class="navigation">${lists}</nav>`, 'auto'))
    const lines = await page
      .locator('.navigation-title')
      .evaluateAll((titles) => titles.map((title) => getComputedStyle(title).borderBlockStartWidth))
    const label = `${width} px wide, ${second === group ? 'with' : 'without'} groups`
    expect(lines, label).toEqual(expected)
  }
})

test('under a pointer every entry is underlined, also the current one, and no title', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1000, height: 1200 })
  await openWithStyles(page, room(`${HEADER}${GROUPS}`, 'auto'))
  for (const [selector, expected] of [
    ['.navigation-row a:not([aria-current])', 'underline'],
    ['.navigation-row a[aria-current]', 'underline'],
    ['.navigation-group[open] a:not([aria-current])', 'underline'],
    ['.navigation-group[open] a[aria-current]', 'underline'],
    ['.navigation-group:not([open]) > summary', 'none'],
  ]) {
    const element = page.locator(selector).first()
    const underline = () => element.evaluate((node) => getComputedStyle(node).textDecorationLine)
    expect(await underline(), `${selector} at rest`).toBe('none')
    await element.hover()
    expect(await underline(), selector).toBe(expected)
  }
})

for (const { name, media } of [
  { name: 'light mode', media: { colorScheme: 'light' } },
  { name: 'dark mode', media: { colorScheme: 'dark' } },
  { name: 'a contrast theme', media: { forcedColors: 'active' } },
] as const) {
  test(`the pictures of entries, titles and steps under a pointer look like the real ones, in ${name}`, async ({
    page,
  }) => {
    await page.emulateMedia(media)
    await page.setViewportSize({ width: 1280, height: 1000 })
    const live = 'main .example-stage:not([inert])'
    for (const [route, real, picture] of [
      [
        NAVIGATION,
        `${live} .navigation:not(.navigation-row) .navigation-list a:not([aria-current])`,
        '.navigation-list a.demo-pointer',
      ],
      [
        NAVIGATION,
        `${live} .demo-column-phone .navigation-menu-title`,
        '.navigation-menu-title.demo-pointer',
      ],
      [
        NAVIGATION,
        `${live} .navigation-group:not([open]) > summary`,
        '.navigation-group-title.demo-pointer',
      ],
      [BREADCRUMBS, `${live} .breadcrumbs a`, '.breadcrumbs a.demo-pointer'],
    ] as const) {
      await page.goto(route)
      const element = page.locator(real).first()
      await element.scrollIntoViewIfNeeded()
      const rest = await look(element)
      const before = await wordBox(element, 'first')
      await element.hover()
      const pointed = await look(element)
      expect(pointed, real).not.toEqual(rest)
      expect(pointed, real).toEqual(await look(page.locator(picture).first()))
      expect(await wordBox(element, 'first'), `${real}: the word stays where it is`).toEqual(before)
      await page.mouse.move(0, 0)
    }
  })
}

test('every navigation has a name of its own without the word „Navigation“ and at most one current entry, whose group says so too, on every page', async ({
  page,
}) => {
  for (const route of ROUTES) {
    await page.goto(route)
    const navigations = await accessibleElements(page, 'nav')
    const shown = navigations.filter(({ role }) => role === 'navigation')
    const names = shown.map(({ name }) => name)
    expect(names.length, route).toBeGreaterThan(0)
    expect(new Set(names).size, `${route}: ${names}`).toBe(names.length)
    for (const name of names) {
      expect(name, route).not.toBe('')
      expect(name, route).not.toMatch(/navigation/i)
    }
    const current = await page
      .locator('nav')
      .evaluateAll((all) =>
        all.map((nav) =>
          [...nav.querySelectorAll('[aria-current]:not(summary)')].map((entry) =>
            entry.getAttribute('aria-current'),
          ),
        ),
      )
    for (const values of current) {
      expect(values.length, route).toBeLessThanOrEqual(1)
      for (const value of values) expect(['page', 'true', 'location'], route).toContain(value)
    }
    // The title of a group says that the current page lies inside: of that group, and of no other.
    const groups = await page.locator('.navigation-group').evaluateAll((all) =>
      all.map((group) => ({
        marked: group.querySelector('summary')!.getAttribute('aria-current'),
        expected: group.querySelector('a[aria-current]') ? 'true' : null,
      })),
    )
    for (const { marked, expected } of groups) expect(marked, route).toBe(expected)
  }
})

test('screen readers get lists with their links, and no sign of a breadcrumb or a title', async ({
  page,
}) => {
  await page.goto(NAVIGATION)
  const live = 'main .example-stage:not([inert])'
  const lists = await accessibleElements(
    page,
    `${live} .navigation-group[open] ul, ${live} .navigation-row > ul`,
  )
  expect(lists.map(({ role }) => role)).toEqual(['list', 'list', 'list'])
  for (const [selector, name] of [
    [`${live} .demo-column-phone .navigation-menu-title`, 'Menü'],
    [`${live} .navigation-group:not([open]) > summary`, 'Marke'],
  ] as const) {
    const [title] = await accessibleElements(page, selector)
    expect(title).toMatchObject({ role: 'DisclosureTriangle', name })
    expect(title.state('expanded')).toBe('false')
  }
  await page.goto(BREADCRUMBS)
  const [trail] = await accessibleElements(page, `${live} .breadcrumbs ol`)
  expect(trail.role).toBe('list')
  const steps = await page.evaluate((selector) => {
    const list = document.querySelector(`${selector} .breadcrumbs ol`)!
    return [...list.querySelectorAll('li')].map(
      (step) => getComputedStyle(step, '::before').content,
    )
  }, live)
  expect(steps).toEqual(['none', '""', '""'])
  const current = page.locator(`${live} .breadcrumbs [aria-current]`).first()
  await expect(current).toHaveAttribute('aria-current', 'page')
  expect(await current.evaluate((node) => node.closest('a'))).toBeNull()
})

for (const [width, textSize] of [
  [1000, 16],
  [320, 16],
  [320, 32],
]) {
  test(`at ${width} px and ${textSize} px text, the focus ring of a step covers no part of the symbol beside it`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    await openWithStyles(page, `<div style="margin: 40px">${TRAIL}</div>`)
    const steps = await page.locator('.breadcrumbs li').all()
    let measured = 0
    for (const step of steps.slice(1)) {
      const link = step.locator('a')
      if (!(await link.count())) continue
      const sign = (await signOfStep(step))!
      const box = (await link.boundingBox())!
      expect(box.x - 6 - sign.right, await step.innerText()).toBeGreaterThanOrEqual(0)
      measured++
    }
    expect(measured).toBeGreaterThan(0)
  })
}

test('three steps of breadcrumbs take no more than a fifth of a phone whose text is twice as large', async ({
  page,
}) => {
  await setTextSize(page, 32)
  for (const width of [360, 392]) {
    await page.setViewportSize({ width, height: 848 })
    await openWithStyles(page, `<main style="padding: 0 20px">${TRAIL}</main>`)
    const steps = await boxes(page, '.breadcrumbs li')
    expect(steps.length).toBe(3)
    const [list] = await boxes(page, '.breadcrumbs')
    expect(list.height, `at ${width} px`).toBeLessThan(848 / 5)
    const links = await boxes(page, '.breadcrumbs a')
    for (const [i, link] of links.entries()) {
      expect(link.height, `at ${width} px`).toBeGreaterThanOrEqual(43.9)
      if (i) expect(link.y - links[i - 1].y - links[i - 1].height).toBeGreaterThanOrEqual(7.9)
    }
  }
})

for (const [width, direction] of [
  [320, 'ltr'],
  [390, 'ltr'],
  [390, 'rtl'],
] as const) {
  test(`at ${width} px and 200 % text, every step of breadcrumbs has a line of its own that begins with its symbol, the names behind the symbols begin at one edge, and words break only where they are wider than their line (${direction})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, 32)
    await openWithStyles(page, `<div dir="${direction}" style="margin: 40px">${LONG_TRAIL}</div>`)
    const list = page.locator('.breadcrumbs-list')
    const { x, width: line } = (await list.boundingBox())!
    // How far a place lies inside the edge at which people begin to read.
    const inside = (place: { left: number; right: number }): number =>
      direction === 'ltr' ? place.left - x : x + line - place.right
    const steps = await list.locator('li').all()
    expect(inside(await firstLine(steps[0]))).toBeCloseTo(0, 0)
    expect(await signOfStep(steps[0])).toBeUndefined()
    const edge = inside(await firstLine(steps[1]))
    for (const step of steps.slice(1)) {
      const name = await step.innerText()
      const word = await firstLine(step)
      const sign = (await signOfStep(step))!
      // The symbol is drawn to the edges of its box, give or take the end of a line.
      expect(Math.abs(inside(sign)), name).toBeLessThan(2)
      expect(inside(word), name).toBeCloseTo(edge, 0)
      const gap = direction === 'ltr' ? word.left - sign.right : sign.left - word.right
      expect(gap, name).toBeGreaterThan(8)
    }
    const broken = await list.locator('a, span').evaluateAll(
      (names, [line, edge]) =>
        names.flatMap((name, index) => {
          const room = index ? line - edge : line
          const text = name.firstChild as Text
          return [...text.data.matchAll(/[^\s-]+-?/g)]
            .filter(({ 0: word, index }) => {
              const range = document.createRange()
              range.setStart(text, index)
              range.setEnd(text, index + word.length)
              const parts = [...range.getClientRects()]
              return parts.length > 1 && parts.reduce((sum, { width }) => sum + width, 0) <= room
            })
            .map(([word]) => word)
        }),
      [line, edge],
    )
    expect(broken).toEqual([])
  })
}

for (const width of [1440, 1280, 768])
  test(`the sides of a comparison that share a line are equally wide on every page, wherever each has room in its part, at ${width} px`, async ({
    page,
  }) => {
    let compared = 0
    await page.setViewportSize({ width, height: 900 })
    for (const route of ROUTES) {
      await page.goto(route)
      const figures = await page
        .locator(
          'main .demo-columns:not(:has(.demo-column-measure, .demo-column-window, .demo-column-phone))',
        )
        .evaluateAll((all) =>
          all.map((figure) => {
            const sides = [...figure.children] as HTMLElement[]
            const [{ top }] = sides.map((side) => side.getBoundingClientRect())
            const row = sides.filter((side) => side.getBoundingClientRect().top === top)
            const widths = row.map((side) => side.getBoundingClientRect().width)
            const part = widths.reduce((sum, width) => sum + width, 0) / row.length
            const needs = row.map((side) => {
              side.style.cssText = 'flex: none; inline-size: max-content'
              return side.getBoundingClientRect().width
            })
            return needs.every((need) => need <= part) ? widths : []
          }),
        )
      for (const sides of figures.filter(({ length }) => length > 1)) {
        expect(Math.max(...sides) - Math.min(...sides), route).toBeLessThan(1)
        compared++
      }
    }
    expect(compared).toBeGreaterThan(5)
  })

test('the title of a side stands much closer to what it names than to the side above, on every page on a phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 900 })
  let titles = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const found = await page.locator('main .demo-column > .example-side-title').evaluateAll((all) =>
      all.map((title) => {
        const { top, bottom, left, right } = title.getBoundingClientRect()
        const sides = [...title.closest('.demo-columns')!.children]
        // Four phones stand in pairs: the side above is the last one in the same column.
        const above = sides
          .slice(0, sides.indexOf(title.parentElement!))
          .map((side) => side.getBoundingClientRect())
          .filter((side) => side.left < right && side.right > left)
          .at(-1)
        return {
          name: title.textContent,
          own: title.nextElementSibling!.getBoundingClientRect().top - bottom,
          above: above ? top - above.bottom : Infinity,
        }
      }),
    )
    for (const { name, own, above } of found) {
      expect(own, `${route}: „${name}“`).toBeGreaterThan(8)
      expect(above, `${route}: „${name}“`).toBeGreaterThan(2 * own)
      titles++
    }
  }
  expect(titles).toBeGreaterThanOrEqual(12)
})

for (const direction of ['ltr', 'rtl'] as const) {
  test(`every line of breadcrumbs but the first begins with the symbol, right at the edge, and it points on (${direction})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 400, height: 900 })
    await openWithStyles(
      page,
      `<div dir="${direction}" id="room" style="inline-size: 280px; margin: 24px">${LONG_TRAIL}</div>`,
    )
    const ltr = direction === 'ltr'
    const { x, width } = (await page.locator('#room').boundingBox())!
    const edge = ltr ? x : x + width
    const steps = await page.locator('.breadcrumbs li').all()
    const first = await firstLine(steps[0])
    expect(ltr ? first.left : first.right, 'the first word').toBeCloseTo(edge, 0)
    let line = first.top
    let newLines = 0
    for (const step of steps.slice(1)) {
      const word = await firstLine(step)
      const sign = (await paintedSign(step))!
      const gap = ltr ? word.left - sign.right : sign.left - word.right
      expect(gap, await step.innerText()).toBeGreaterThan(4)
      expect(gap, await step.innerText()).toBeLessThan(14)
      expect((sign.top + sign.bottom) / 2, await step.innerText()).toBeGreaterThan(word.top)
      expect((sign.top + sign.bottom) / 2, await step.innerText()).toBeLessThan(word.bottom)
      if (word.top <= line + 5) continue
      line = word.top
      newLines++
      // The drawing begins a third of the symbol inside its box.
      const inset = ltr ? sign.left - edge : edge - sign.right
      expect(inset, await step.innerText()).toBeGreaterThanOrEqual(0)
      expect(inset, await step.innerText()).toBeLessThan(10)
    }
    expect(newLines).toBeGreaterThan(1)
    // Two lines of targets stand 8 px apart.
    const ends = new Map<number, number>()
    for (const { y, height } of await boxes(page, '.breadcrumbs li')) ends.set(y, y + height)
    const starts = [...ends.keys()]
    for (const [index, start] of starts.slice(1).entries())
      expect(start - ends.get(starts[index])!, `line ${index + 2}`).toBe(8)
    // „Weiter“ points in the direction in which people read.
    const mirrored = await steps[1].evaluate((node) => {
      const { scale, transform } = getComputedStyle(node, '::before')
      return `${scale} ${transform}`.includes('-1')
    })
    expect(mirrored).toBe(!ltr)
  })
}

test('from right to left, the bar of a column stands at the right and the sign of a title left of its words', async ({
  page,
}) => {
  await openWithStyles(page, `<div dir="rtl" style="padding: 24px">${GROUPS}</div>`)
  const current = page.locator('.navigation-group a[aria-current]')
  expect(await current.evaluate((node) => getComputedStyle(node).borderRightWidth)).toBe('4px')
  expect(await current.evaluate((node) => getComputedStyle(node).borderLeftWidth)).toBe('0px')
  const title = page.locator('.navigation-group-title').first()
  const [word, sign] = [await wordBox(title, 'last'), (await paintedSign(title))!]
  expect(word.left - sign.right).toBeGreaterThan(6)
  expect(word.left - sign.right).toBeLessThan(15)
})

test('on paper navigations, breadcrumbs and skip link are missing, except in the examples', async ({
  page,
}) => {
  await openWithStyles(page, `${HEADER}${GROUPS}${TRAIL}`)
  await page.emulateMedia({ media: 'print' })
  for (const missing of await page.locator('nav').all()) await expect(missing).toBeHidden()
  for (const route of [NAVIGATION, BREADCRUMBS]) {
    await page.emulateMedia({ media: 'screen' })
    await page.setViewportSize({ width: 642, height: 1000 })
    await page.goto(route)
    await page.emulateMedia({ media: 'print' })
    for (const own of await page.locator('nav:not(main *)').all()) await expect(own).toBeHidden()
    for (const shown of await page.locator('main nav').all()) {
      const name = await shown.getAttribute('aria-label')
      await expect(shown, `${route}: ${name}`).toBeVisible()
    }
    // The text beside an example explains the signs of its titles, so they print there.
    const signs = await page
      .locator('main nav summary')
      .evaluateAll((titles) =>
        titles
          .filter((title) => title.checkVisibility())
          .map((title) => getComputedStyle(title, '::after').display),
      )
    expect(signs.length > 0, route).toBe(route === NAVIGATION)
    expect(signs, route).not.toContain('none')
  }
})
