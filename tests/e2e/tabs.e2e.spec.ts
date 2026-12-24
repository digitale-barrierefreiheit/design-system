/**
 * Tabs as a component (docs/komponenten/tabs.md, D-090).
 *
 * What has to work in every engine stands in tabs.ts: what CSS shows before a script runs, the keys, the
 * address, the change between Tabs and a list of links, with the place and the focus of whoever reads, and paper.
 * Here stand the looks, which every engine draws alike: names are targets of at least 44 × 48 CSS px, 4 px apart in
 * one row, and keep their place whichever is chosen. The chosen one has the color of the page, a bar at its upper
 * edge and semibold words, and is open to its section at every zoom, whose text begins right below the first name;
 * the others have a quiet frame. Closed sections leave no trace, however many names there are: on 2026-12-23 a rule
 * for two or three names gave them their frame and their room back. The contrasts are those that the page states. With more contrast and in contrast themes,
 * which draw no tint, the frame of every name is strong, and that of one under a pointer stronger. A name that is
 * too long wraps inside its card, while a short one beside it stays whole, also one with a gender colon. The focus
 * ring is whole around a name and around a section. Tabs are as wide as the text of a page, and their bar keeps
 * clear of the heading above. The pictures of the page look like the real thing, also on paper and on a small
 * phone, and nothing keeps the look of a pointer after a tap. People can use the other examples of the page.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio, shownAt } from './contrast'
import { wordBox } from './painted-sign'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { samples } from './samples'
import {
  checkTabKeys,
  checkTabsAddress,
  checkTabsBeforeScript,
  checkTabsBelowChanges,
  checkTabsFocus,
  checkTabsInDialog,
  checkTabsOnPaper,
  checkTabsWidth,
  checkTextAboveTabs,
  LINKS,
  only,
  openTabs,
  seen,
  tabs,
} from './tabs'

const ROUTE = '/komponenten/tabs'

/** The pictures of the page, which show the names as cards at every width: the parts of Tabs, and their states. */
const PICTURE = 'main .example-stage[inert] .tabs'

/** The examples of the page that people can use: with two names, and with four. */
const EXAMPLE = 'main .example-stage.vp-raw .tabs'

/** The box of an element in the window. */
const box = async (element: Locator) => (await element.boundingBox())!

/** What people see of a part of the Tabs, whatever its size. */
const look = (part: Locator): Promise<Record<string, string>> =>
  part.evaluate((node) => {
    const style = getComputedStyle(node)
    const properties = [
      'color',
      'background-color',
      'font-size',
      'font-weight',
      'border-top',
      'border-right',
      'border-bottom',
      'border-left',
      'box-shadow',
      'outline',
      'outline-offset',
      'text-decoration-line',
      'padding',
      'margin-top',
      'z-index',
    ]
    return {
      ...Object.fromEntries(properties.map((name) => [name, style.getPropertyValue(name)])),
      // How far the chosen name is open to its section.
      opening: getComputedStyle(node, '::before').bottom,
    }
  })

/** Waits until the script has written the roles. */
const areTabs = (page: Page): Promise<void> => expect(page.getByRole('tablist')).toBeVisible()

test('before a script runs, CSS alone shows one section, or links above all of them in a narrow place', ({
  page,
}) => checkTabsBeforeScript(page))

test('the arrow keys, Home and End choose a section, and the Tab key reaches the open one alone', ({
  page,
}) => checkTabKeys(page))

test('the address names the chosen section, and a link to a closed one opens it', ({ page }) =>
  checkTabsAddress(page))

test('in a window that gets narrow the names become links, and people keep the place where they read', ({
  page,
}) => checkTabsWidth(page))

test('in a window that gets narrow or wide the text above the Tabs stays for whoever has gone back to it', ({
  page,
}) => checkTextAboveTabs(page))

test('what appears above the Tabs later, names at the edge of the window and a menu that closes keep the place too', ({
  page,
}) => checkTabsBelowChanges(page))

test('in a window that gets narrow or wide the focus stays or comes along to the section', ({
  page,
}) => checkTabsFocus(page))

test('in a dialog that scrolls people keep their place too, and the page behind it does not move', ({
  page,
}) => checkTabsInDialog(page))

test('the script listens for clicks on the names alone, or NVDA would call the whole list clickable', async ({
  page,
}) => {
  await openTabs(page)
  await areTabs(page)
  const cdp = await page.context().newCDPSession(page)
  const { result } = await cdp.send('Runtime.evaluate', { expression: 'document.body' })
  const { listeners } = await cdp.send('DOMDebugger.getEventListeners', {
    objectId: result.objectId!,
    depth: -1,
  })
  const clicked: string[] = []
  for (const { type, backendNodeId } of listeners)
    if (type === 'click')
      clicked.push((await cdp.send('DOM.describeNode', { backendNodeId })).node.localName)
  expect(clicked).toEqual(['a', 'a', 'a', 'a'])
})

test('paper shows every section and no names', ({ page }) => checkTabsOnPaper(page))

test('the sample that the page prints works with the script that it prints', async ({ page }) => {
  const [sample] = samples('komponenten/tabs', 'html')
  await openTabs(page, { content: sample })
  await expect(page.getByRole('tablist', { name: 'Dein Gerät' })).toBeVisible()
  await expect(page.getByRole('tab')).toHaveText(['Mac', 'Android'])
  await page.getByRole('tab', { name: 'Android' }).click()
  await expect(page.getByRole('heading', { name: 'Mehr Kontrast auf Android' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Mehr Kontrast auf dem Mac' })).toBeHidden()
})

test('without JavaScript people get links above all sections, however wide the place is', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false })
  const page = await context.newPage()
  await openTabs(page, { script: false, width: '50rem' })
  expect(await seen(page)).toEqual(LINKS)
  await page.getByRole('link', { name: 'Android' }).click()
  await expect(page).toHaveURL(/#android$/)
  await expect(page.locator('#titel-android')).toBeInViewport({ ratio: 1 })
  await context.close()
})

test('screen readers get tabs with one section, and a list of links in a narrow place', async ({
  page,
}) => {
  const names = ['Mac', 'iPhone', 'Android', 'Windows']
  await openTabs(page)
  await areTabs(page)
  expect(await accessibleElements(page, '.tabs-list')).toMatchObject([
    { role: 'tablist', name: 'Dein Gerät' },
  ])
  const tabs = await accessibleElements(page, '.tab')
  expect(tabs.map(({ role, name }) => [role, name])).toEqual(names.map((name) => ['tab', name]))
  expect(tabs.map(({ state }) => state('selected'))).toEqual(['true', 'false', 'false', 'false'])
  const sections = await accessibleElements(page, '.tab-panel')
  expect(sections.map(({ role }) => role)).toEqual(['tabpanel', 'generic', 'generic', 'generic'])
  expect(sections.map(({ name }) => name)).toEqual(['Mac', '', '', ''])

  await page.locator('#room').evaluate((room) => {
    room.style.inlineSize = '20rem'
  })
  await expect(page.getByRole('tab')).toHaveCount(0)
  expect(await accessibleElements(page, '.tabs-list')).toMatchObject([
    { role: 'list', name: 'Dein Gerät' },
  ])
  const links = await accessibleElements(page, '.tab')
  expect(links.map(({ role, name }) => [role, name])).toEqual(names.map((name) => ['link', name]))
})

for (const count of [2, 3, 4]) {
  test(`with ${count} names, the closed sections take no room, with the script and before it`, async ({
    page,
  }) => {
    const names = LINKS.shown.slice(0, count)
    const heights = () =>
      page
        .locator('.tab-panel')
        .evaluateAll((panels) => panels.map((panel) => panel.getBoundingClientRect().height))
    for (const script of [false, true]) {
      await openTabs(page, { script, content: tabs(1, count) })
      if (script) await areTabs(page)
      for (const [index, name] of names.entries()) {
        await page.locator('.tab', { hasText: name }).click()
        const state = `${name}, ${script ? 'with' : 'before'} the script`
        await expect.poll(async () => (await seen(page)).shown, state).toEqual([name])
        const { [index]: open, ...closed } = await heights()
        expect(open, state).toBeGreaterThan(100)
        expect(Object.values(closed), state).toEqual(names.slice(1).map(() => 0))
        const whole = await box(page.locator('.tabs'))
        const section = await box(page.locator('.tab-panel').nth(index))
        expect(whole.y + whole.height, `${state}: nothing below it`).toBeCloseTo(
          section.y + section.height,
          1,
        )
      }
    }
  })
}

for (const textSize of [16, 32]) {
  test(`with ${textSize} px text, the names keep the measures of the page, whichever is chosen`, async ({
    page,
  }) => {
    const scale = textSize / 16
    await setTextSize(page, textSize)
    await page.setViewportSize({ width: 800 * scale, height: 900 })
    await openTabs(page)
    await areTabs(page)
    const names = page.locator('.tab')
    const boxes = async () => {
      const all = []
      for (const name of await names.all())
        all.push({ ...(await box(name)), words: await wordBox(name, 'first') })
      return all
    }
    const first = await boxes()
    for (const [index, { x, y, width, height, words }] of first.entries()) {
      expect(height, 'height').toBe(48 * scale)
      expect(width, 'width').toBeGreaterThanOrEqual(44 * scale)
      expect(y, 'one row').toBe(first[0].y)
      expect(words.left - x, 'before the words').toBeCloseTo(20 * scale + 1, 1)
      expect(x + width - words.right, 'after the words').toBeGreaterThanOrEqual(20 * scale)
      if (index)
        expect(x - first[index - 1].x - first[index - 1].width, 'gap').toBeCloseTo(4 * scale, 1)
    }
    for (const name of ['Android', 'Windows', 'iPhone', 'Mac']) {
      await names.filter({ hasText: name }).click()
      expect(await seen(page)).toEqual(only(name))
      const now = await boxes()
      expect(
        now.map(({ x, y, width, height, words: { left, top } }) => [
          x,
          y,
          width,
          height,
          left,
          top,
        ]),
        `${name} chosen`,
      ).toEqual(
        first.map(({ x, y, width, height, words: { left, top } }) => [
          x,
          y,
          width,
          height,
          left,
          top,
        ]),
      )
    }
    // The bar, and the section below the first name.
    const { bar, frame, padding, outer } = await page
      .locator('.tab-panel')
      .first()
      .evaluate((panel) => {
        const chosen = document.querySelector('.tab')!
        const style = getComputedStyle(panel)
        // The upper line of its frame is the beginning of the bar.
        const card = getComputedStyle(chosen)
        const rest = getComputedStyle(chosen, '::before')
        const sides = parseFloat(card.borderLeftWidth) + parseFloat(card.borderRightWidth)
        return {
          bar: [
            parseFloat(rest.width) + sides - chosen.getBoundingClientRect().width,
            parseFloat(card.borderTopWidth) + parseFloat(rest.borderTopWidth),
          ],
          frame: style.borderTopWidth,
          padding: [style.paddingTop, style.paddingBottom, style.paddingLeft].map(parseFloat),
          outer: panel.getBoundingClientRect().top - chosen.getBoundingClientRect().bottom,
        }
      })
    expect(bar[0], 'as wide as the name').toBeCloseTo(0, 1)
    expect(bar[1]).toBe(4 * scale)
    expect(frame).toBe('1px')
    expect(padding).toEqual([24 * scale, 24 * scale, 20 * scale])
    expect(outer, 'the section begins where the name ends').toBe(0)
    const title = await wordBox(page.locator('.tab-panel h3').first(), 'first')
    expect(title.left, 'the text begins below the first name').toBeCloseTo(first[0].words.left, 1)
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode the chosen name is open to its section, and the contrasts are those that the page states`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto(ROUTE)
    /** What the page states for the names under a pointer, which its tokens cannot tell. */
    const stated = await page.locator('main table tr').evaluateAll(
      (rows, mode) =>
        rows
          .map((row) =>
            [...(row as HTMLTableRowElement).cells].map((cell) => cell.textContent.trim()),
          )
          .filter(([pair, where]) => pair?.startsWith('Unter dem Zeiger') && where === mode)
          .map(([, , contrast]) => contrast),
      colorScheme === 'light' ? 'hell' : 'dunkel',
    )
    const surfaces = await page
      .locator('main p')
      .filter({ hasText: 'nur wenig von der Seite ab' })
      .innerText()
    await openTabs(page)
    await areTabs(page)
    const [paper, quiet] = await computed(page, [
      'var(--dbf-color-role-background)',
      'var(--dbf-color-role-border)',
    ])
    const contrast = async (above: string, ...below: string[]): Promise<string> => {
      const surface = await painted(page, [paper, ...below])
      const color = await painted(page, [paper, ...below, above])
      return ratio(luminance(color), luminance(surface)).toFixed(1).replace('.', ',')
    }
    const closed = page.locator('.tab', { hasText: 'Android' })
    const atRest = await look(closed)
    await closed.hover()
    const pointed = await look(closed)
    expect(pointed['background-color']).not.toBe(atRest['background-color'])
    expect(stated).toHaveLength(1)
    expect(stated[0]).toContain(await contrast(pointed.color, pointed['background-color']))
    const isLight = colorScheme === 'light'
    expect(surfaces).toContain(
      `${isLight ? 'mit' : 'dunklen Modus mit'} ${await contrast(atRest['background-color'])}`,
    )
    expect(atRest['border-top'], 'a quiet frame').toBe(`1px solid ${quiet}`)
    expect(surfaces).toContain(`${isLight ? 'erreicht' : 'dunklen Modus'} ${await contrast(quiet)}`)
    expect(
      Number((await contrast(atRest.color, atRest['background-color'])).replace(',', '.')),
    ).toBeGreaterThan(7)

    // The line between the names and the section is missing below the chosen name alone.
    const section = await box(page.locator('.tab-panel').first())
    const middle = async (name: string) => {
      const { x, width } = await box(page.locator('.tab', { hasText: name }))
      return { x: x + width / 2, y: section.y + 0.5 }
    }
    const [line] = await computed(page, ['var(--dbf-color-role-border-control)'])
    const end = { x: section.x + section.width - 20, y: section.y + 0.5 }
    expect(
      await shownAt(page, [
        await middle('Mac'),
        await middle('iPhone'),
        await middle('Windows'),
        end,
      ]),
    ).toEqual([paper, line, line, line])
    // Its bar is in the color of the brand, from side to side, and the frame goes down from there. In the corners
    // browsers mix the two colors.
    const chosen = await box(page.locator('.tab', { hasText: 'Mac' }))
    const [ornament] = await computed(page, ['var(--dbf-color-role-ornament)'])
    const { width } = chosen
    const at = (y: number, ...places: number[]) =>
      places.map((x) => ({ x: chosen.x + x, y: chosen.y + y }))
    expect(
      await shownAt(page, [
        ...at(0.5, 1.5, width / 2, width - 1.5),
        ...at(3.5, 1.5, width / 2, width - 1.5),
        ...at(4.5, 0.5, width / 2, width - 0.5),
      ]),
    ).toEqual([ornament, ornament, ornament, ornament, ornament, ornament, line, paper, line])
  })

  test(`with more contrast in ${colorScheme} mode every name has a frame of 4.5 : 1, which doubles under a pointer`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme, contrast: 'more' })
    await openTabs(page)
    await areTabs(page)
    const closed = page.locator('.tab', { hasText: 'Android' })
    const { x, y, height } = await box(closed)
    const inside = { x: x + 12, y: y + height / 2 }
    const [frame, second, surface] = await shownAt(page, [
      { x: x + 0.5, y: y + height / 2 },
      { x: x + 1.5, y: y + height / 2 },
      inside,
    ])
    expect(ratio(luminance(frame), luminance(surface))).toBeGreaterThanOrEqual(4.5)
    expect(second, 'one line at rest').toBe(surface)
    await closed.hover()
    const pointed = await shownAt(page, [
      { x: x + 0.5, y: y + height / 2 },
      { x: x + 1.5, y: y + height / 2 },
      { x: x + 2.5, y: y + height / 2 },
      inside,
    ])
    expect(pointed.slice(0, 2), 'two lines under a pointer').toEqual([frame, frame])
    expect(pointed[2]).toBe(pointed[3])
  })

  test(`in a ${colorScheme} contrast theme names and frames take the system colors, and Highlight under a pointer`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme, forcedColors: 'active' })
    await openTabs(page)
    await areTabs(page)
    const [linkText, canvasText, canvas, highlight] = await computed(page, [
      'LinkText',
      'CanvasText',
      'Canvas',
      'Highlight',
    ])
    const closed = page.locator('.tab', { hasText: 'Android' })
    const chosen = page.locator('.tab', { hasText: 'Mac' })
    expect(await look(closed)).toMatchObject({
      color: linkText,
      'border-top': `1px solid ${linkText}`,
    })
    expect(await look(chosen)).toMatchObject({
      color: canvasText,
      'border-left': `1px solid ${canvasText}`,
    })
    const bar = await box(chosen)
    expect(
      await shownAt(page, [
        { x: bar.x + bar.width / 2, y: bar.y + 2 },
        { x: bar.x + bar.width / 2, y: bar.y + bar.height - 0.5 },
      ]),
      'a bar above, no line below',
    ).toEqual([canvasText, canvas])
    await closed.hover()
    const { x, y, height } = await box(closed)
    expect(
      await shownAt(page, [
        { x: x + 0.5, y: y + height / 2 },
        { x: x + 1.5, y: y + height / 2 },
        { x: x + 2.5, y: y + height / 2 },
      ]),
      '2 px under a pointer',
    ).toEqual([highlight, highlight, canvas])
    await page.mouse.move(0, 0)
    expect(await look(closed)).toMatchObject({ 'border-top': `1px solid ${linkText}` })
  })
}

test('at every zoom the chosen name is open to its section, and the lines of both meet', async ({
  browser,
  baseURL,
}) => {
  // Browsers round lines to whole pixels of the screen. With an overlap of one pixel the line of the section
  // crossed the opening in eight of ten places at 50 %.
  for (const zoom of [0.5, 0.67, 0.75, 0.8, 1, 1.25, 1.5]) {
    const context = await browser.newContext({
      baseURL,
      deviceScaleFactor: zoom,
      viewport: { width: 700, height: 400 },
    })
    const page = await context.newPage()
    await openTabs(page)
    await areTabs(page)
    const chosen = page.locator('.tab', { hasText: 'iPhone' })
    await chosen.click()
    await page.mouse.move(0, 0)
    await chosen.evaluate((name: HTMLElement) => name.blur())
    for (const place of [0, 0.3, 0.6]) {
      await page.locator('#room').evaluate((room, down) => {
        room.style.marginBlockStart = `${20 + down}px`
      }, place)
      const { x, y, width, height } = await box(chosen)
      // Every pixel from 4 px above the end of the name to 5 px below it, and at each side as far as the gap.
      const reach = Math.ceil(4 * zoom)
      const columns = Math.round(width * zoom) + 2 * reach
      const points = Array.from({ length: 2 * reach + 1 }, (_, row) =>
        Array.from({ length: columns }, (_, column) => ({
          x: (Math.round(x * zoom) - reach + column + 0.5) / zoom,
          y: (Math.round((y + height) * zoom) - reach + row + 0.5) / zoom,
        })),
      )
      const colors = await shownAt(page, points.flat())
      const rows = points.map((_, row) => colors.slice(row * columns, (row + 1) * columns))
      const middle = Math.floor(columns / 2)
      const surface = rows.at(-1)![middle]
      const [above] = rows
      const left = above.slice(0, middle).findLastIndex((color) => color !== surface)
      const right = above.findIndex((color, column) => column > middle && color !== surface)
      const state = `${zoom * 100} %, ${place} px further down`
      const inside = rows.flatMap((row) => row.slice(left + 1, right))
      expect(new Set(inside).size, `${state}: no line across the opening`).toBe(1)
      // The line of the section begins at both sides, and nothing of the sides stands below it.
      const line = rows.findLastIndex((row) => row[0] !== surface)
      expect(line, `${state}: a line`).toBeGreaterThan(0)
      expect([rows[line][left], rows[line][right]], `${state}: they meet`).not.toContain(surface)
      expect(new Set(rows.slice(line + 1).flat()).size, `${state}: nothing below`).toBe(1)
    }
    await context.close()
  }
})

for (const { setting, textSize, spacing } of [
  { setting: '100 % text', textSize: 16, spacing: false },
  { setting: '200 % text', textSize: 32, spacing: false },
  { setting: 'text spacing', textSize: 16, spacing: true },
]) {
  test(`with ${setting}, a long name wraps inside its card, and a short one beside it stays whole`, async ({
    page,
  }) => {
    await setTextSize(page, textSize)
    await page.setViewportSize({ width: 640 * (textSize / 16), height: 900 })
    const content = [
      'Mac',
      'Informationen in Leichter Sprache',
      'iPad',
      'Barrierefreiheit prüfen lassen',
    ]
    const sections = content
      .map(
        (_, index) =>
          `<section class="tab-panel" id="s${index}"><h3>Titel</h3><p>Text</p></section>`,
      )
      .join('')
    const names = content
      .map(
        (name, index) =>
          `<li><a class="tab" href="#s${index}" data-words="${name}">${name}</a></li>`,
      )
      .join('')
    await openTabs(page, {
      width: '36rem',
      content: `<div class="tabs"><ul class="tabs-list" role="list" aria-label="Test">${names}</ul>${sections}</div>`,
    })
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    await areTabs(page)
    const place = await box(page.locator('.tabs'))
    let lines = 0
    for (const chosen of content) {
      await page.locator('.tab', { hasText: chosen }).click()
      for (const name of await page.locator('.tab').all()) {
        const words = await name.innerText()
        const card = await box(name)
        const text = await name.evaluate((node) => {
          const range = document.createRange()
          range.selectNodeContents(node)
          const rects = [...range.getClientRects()].filter(({ width }) => width > 0)
          return {
            left: Math.min(...rects.map(({ left }) => left)),
            right: Math.max(...rects.map(({ right }) => right)),
            top: Math.min(...rects.map(({ top }) => top)),
            bottom: Math.max(...rects.map(({ bottom }) => bottom)),
            lines: new Set(rects.map(({ top }) => Math.round(top))).size,
          }
        })
        expect(text.left, words).toBeGreaterThanOrEqual(card.x)
        expect(text.right, words).toBeLessThanOrEqual(card.x + card.width)
        expect(text.top, words).toBeGreaterThanOrEqual(card.y)
        expect(text.bottom, words).toBeLessThanOrEqual(card.y + card.height)
        expect(card.x + card.width, `${words} inside the place`).toBeLessThanOrEqual(
          place.x + place.width + 0.1,
        )
        if (words.length < 5) expect(text.lines, `${words} on one line`).toBe(1)
        lines = Math.max(lines, text.lines)
      }
    }
    expect(lines, 'a name of several lines').toBeGreaterThan(1)
  })
}

for (const { name, media } of [
  { name: 'light mode', media: { colorScheme: 'light' } },
  { name: 'dark mode', media: { colorScheme: 'dark' } },
  { name: 'a contrast theme', media: { forcedColors: 'active' } },
] as const) {
  test(`the focus ring is whole around a name and around a section, in ${name}`, async ({
    page,
  }) => {
    await page.emulateMedia(media)
    await openTabs(page)
    await areTabs(page)
    await page.locator('#to-title').focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('ArrowRight')
    const name = page.locator('.tab', { hasText: 'iPhone' })
    const [paper] = await computed(page, [
      'forcedColors' in media ? 'Canvas' : 'var(--dbf-color-role-background)',
    ])
    // As far as the ring reaches: 6 px, wider than the gap to the next name.
    const reach = [0, 1, 2, 3, 4, 5]
    /** From the edge outward: above the name nothing lies, below it its section, and beside it the other names. */
    const isWholeAroundName = async (state: string) => {
      await expect(name).toBeFocused()
      const { x, y, width, height } = await box(name)
      const middle = x + width / 2
      const free = await shownAt(
        page,
        reach.map((step) => ({ x: middle, y: y - 0.5 - step })),
      )
      // In a contrast theme the ring begins 2 px from the name. Between them shows the line of the section, except
      // below the chosen name, which is open there too.
      const steps = state === 'chosen' ? reach : reach.filter((step) => free[step] !== paper)
      const above = steps.map((step) => free[step])
      expect(new Set(above).size, 'a ring').toBeGreaterThan(state === 'chosen' ? 1 : 0)
      for (const [side, points] of Object.entries({
        below: steps.map((step) => ({ x: middle, y: y + height + 0.5 + step })),
        left: steps.map((step) => ({ x: x - 0.5 - step, y: y + 10 })),
        right: steps.map((step) => ({ x: x + width + 0.5 + step, y: y + 10 })),
      }))
        expect(await shownAt(page, points), `${state}, ${side}`).toEqual(above)
      return middle
    }
    const middle = await isWholeAroundName('chosen')

    await page.keyboard.press('Tab')
    const section = page.getByRole('tabpanel')
    await expect(section).toBeFocused()
    const panel = await box(section)
    const line = (x: number) => reach.map((step) => ({ x, y: panel.y - 0.5 - step }))
    const free = await shownAt(page, line(panel.x + panel.width - 20))
    expect(await shownAt(page, line(middle)), 'over the chosen name').toEqual(free)
    expect(new Set(free).size, 'a ring').toBeGreaterThan(1)

    // Until the script runs, the names are links, and the focus reaches one that is not chosen.
    await openTabs(page, { script: false })
    await page.locator('#to-title').focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await isWholeAroundName('not chosen')
  })
}

for (const { name, media } of [
  { name: 'light mode', media: { colorScheme: 'light' } },
  { name: 'dark mode', media: { colorScheme: 'dark' } },
  { name: 'light mode with more contrast', media: { colorScheme: 'light', contrast: 'more' } },
  { name: 'dark mode with more contrast', media: { colorScheme: 'dark', contrast: 'more' } },
  { name: 'a contrast theme', media: { forcedColors: 'active' } },
] as const) {
  test(`the pictures of the page look like the real thing, in ${name}`, async ({ page }) => {
    await page.emulateMedia(media)
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto(ROUTE)
    await expect(page.locator(PICTURE)).toHaveCount(2)
    const [parts, states] = await page.locator(PICTURE).all()
    const picture = {
      chosen: await look(parts.locator('[aria-selected="true"]')),
      closed: await look(parts.locator('[aria-selected="false"]')),
      section: await look(parts.locator('.tab-panel').first()),
    }
    const pointer = await look(states.locator('.demo-pointer'))
    const focus = await look(states.locator('.demo-focus'))

    await openTabs(page)
    await areTabs(page)
    const chosen = page.locator('.tab').first()
    const closed = page.locator('.tab').nth(1)
    expect(picture).toEqual({
      chosen: await look(chosen),
      closed: await look(closed),
      section: await look(page.locator('.tab-panel').first()),
    })
    await closed.hover()
    expect(pointer).toEqual(await look(closed))
    await page.mouse.move(0, 0)
    await page.locator('#to-title').focus()
    await page.keyboard.press('Tab')
    await expect(chosen).toBeFocused()
    expect(focus).toEqual(await look(chosen))
  })
}

for (const { where, width, media } of [
  { where: 'on a small phone', width: 320, media: 'screen' },
  { where: 'on wide paper', width: 718, media: 'print' },
  { where: 'on narrow paper', width: 642, media: 'print' },
] as const) {
  test(`${where} the pictures show cards with a frame and one section, and the examples what everybody gets there`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto(ROUTE)
    await page.emulateMedia({ media })
    const [line, ornament] = await computed(page, [
      'var(--dbf-color-role-border)',
      'var(--dbf-color-role-ornament)',
    ])
    await expect(page.locator(PICTURE)).toHaveCount(2)
    for (const [index, picture] of (await page.locator(PICTURE).all()).entries()) {
      const names = await picture.locator('.tab').all()
      for (const name of names) await expect(name).toBeVisible()
      const tops = await Promise.all(names.map(async (name) => (await box(name)).y))
      expect(new Set(tops).size, 'one row').toBe(1)
      const stage = await box(page.locator('main .example-stage[inert]').nth(index))
      const last = await box(names.at(-1)!)
      expect(last.x + last.width, 'inside its figure').toBeLessThan(stage.x + stage.width)
      const chosen = picture.locator('[aria-selected="true"]')
      const closed = picture.locator('[aria-selected="false"]:not(.demo-pointer)')
      expect((await look(closed.first()))['border-top']).toBe(`1px solid ${line}`)
      // Lines print, whatever people have set for backgrounds.
      expect(
        await chosen.evaluate((name) =>
          [undefined, '::before'].map((part) => {
            const { borderTopColor, borderTopStyle } = getComputedStyle(name, part)
            return `${borderTopStyle} ${borderTopColor}`
          }),
        ),
        'the bar',
      ).toEqual([`solid ${ornament}`, `solid ${ornament}`])
      await expect(picture.locator('.tab-panel')).toHaveCount(1)
      await expect(picture.locator('.tab-panel')).toBeVisible()
      // The section in the picture is that of the name that looks chosen, and no other.
      await expect(picture.locator('.example-panel-title')).toContainText(
        (await chosen.innerText()).trim(),
      )
    }
    // On a small phone the names are links, and paper leaves them out: both show all sections.
    await expect(page.locator(EXAMPLE)).toHaveCount(2)
    for (const example of await page.locator(EXAMPLE).all()) {
      const names = await example.locator('.tab').all()
      for (const name of names) await expect(name).toBeVisible({ visible: media === 'screen' })
      await expect(example.getByRole('tab')).toHaveCount(0)
      await expect(example.locator('.tab-panel')).toHaveCount(names.length)
      for (const section of await example.locator('.tab-panel').all())
        await expect(section).toBeVisible()
    }
    const narrow = page.locator('main .demo-column-phone .tabs')
    await expect(narrow.locator('.tab')).toHaveCount(2)
    for (const part of await narrow.locator('.tab, .tab-panel').all())
      await expect(part).toBeVisible()
    await expect(narrow.getByRole('tab')).toHaveCount(0)
  })
}

test('people can use the examples of the page, and the router of the manual leaves their links alone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(ROUTE)
  const steps = await page.evaluate(() => history.length)
  for (const example of await page.locator(EXAMPLE).all()) {
    const names = example.getByRole('tab')
    await expect(names.first()).toHaveAttribute('aria-selected', 'true')
    const last = names.last()
    await last.click()
    const place = (await box(last)).y
    const id = (await last.getAttribute('href'))!.slice(1)
    await expect(example.getByRole('tabpanel')).toHaveId(id)
    await expect(example.locator('.tab-panel:visible')).toHaveCount(1)
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    // The title of the section says for which device it is, and is one step smaller than the heading above the Tabs.
    const sizes = await example.evaluate((element, open) => {
      const size = (heading: Element) => parseFloat(getComputedStyle(heading).fontSize)
      return [
        element.previousElementSibling!,
        document.getElementById(open)!.firstElementChild!,
      ].map(size)
    }, id)
    expect(sizes[1]).toBeLessThan(sizes[0])
    await page.keyboard.press('Home')
    await expect(names.first()).toBeFocused()
    await expect(names.first()).toHaveAttribute('aria-selected', 'true')
    expect((await box(last)).y, 'the page stays where it is').toBeCloseTo(place, 0)
  }
  expect(await page.evaluate(() => history.length), 'no place in the history').toBe(steps)
})

for (const spacing of [false, true]) {
  test(`at 200 % text on a small phone the names in the pictures stay whole${spacing ? ', also with text spacing' : ''}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 900 })
    await setTextSize(page, 32)
    await page.goto(ROUTE)
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    await expect(page.locator('main .demo-tabs-as-cards')).toHaveCount(2)
    for (const picture of await page.locator('main .demo-tabs-as-cards').all()) {
      // Two names have room there. A third between them gives way.
      const names = picture.locator('.tab:visible')
      await expect(names).toHaveText([/./, 'iPad'])
      const [first] = await names.all()
      for (const name of await names.all()) {
        const lines = await name.evaluate((element) => {
          const range = document.createRange()
          range.selectNodeContents(element)
          return new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size
        })
        expect(lines, `${await name.textContent()}`).toBe(1)
      }
      // The text of the section begins right below the first name.
      const start = (part: Locator) =>
        part.evaluate((element) => {
          const range = document.createRange()
          range.selectNodeContents(element)
          return range.getBoundingClientRect().left
        })
      expect(await start(picture.locator('.tab-panel p'))).toBeCloseTo(await start(first), 0)
    }
  })
}

test('a name with a gender colon stays on one line, and none moves when it is chosen', async ({
  page,
}) => {
  const name = 'Nutzer<span class="gender-colon"></span>innen'
  await openTabs(page, {
    width: '18rem',
    content: tabs(1, 2)
      .replace('data-words="Mac">Mac', `data-words="Nutzer:innen">${name}`)
      .replace('<h3 id="titel-mac">', '<h3>'),
  })
  await areTabs(page)
  const [first, second] = await page.locator('.tab').all()
  const before = await box(second)
  const lines = await first.evaluate((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    return new Set([...range.getClientRects()].map((rect) => Math.round(rect.bottom))).size
  })
  expect(lines).toBe(1)
  await second.click()
  expect((await box(second)).x).toBeCloseTo(before.x, 0)
})

test('Tabs are as wide as the text of a page, and their bar keeps clear of the heading above', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openTabs(page, {
    width: 'auto',
    content: `<div class="prose"><p>${'Wort '.repeat(80)}</p><h2>Mehr Kontrast einstellen</h2>${tabs()}</div>`,
  })
  await areTabs(page)
  const text = await box(page.locator('.prose > p'))
  const heading = await box(page.locator('.prose > h2'))
  for (const part of ['.tabs', '#mac']) {
    const { x, width } = await box(page.locator(part))
    expect([x, width], part).toEqual([text.x, text.width])
  }
  const names = await box(page.locator('.tabs-list'))
  expect(names.y - heading.y - heading.height, 'below the heading').toBeCloseTo(24, 0)
})

test('after a tap on a touchscreen no name keeps the look of a pointer', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    hasTouch: true,
    isMobile: true,
    viewport: { width: 700, height: 800 },
  })
  const page = await context.newPage()
  await openTabs(page)
  await areTabs(page)
  const [first, second] = await page.locator('.tab').all()
  const [chosen, closed] = [await look(first), await look(second)]
  await second.tap()
  expect(await look(second), 'tapped').toEqual(chosen)
  await first.tap()
  expect(await look(second), 'left').toEqual(closed)
  // A long press opens the menu of a link and leaves the pointer on it.
  await second.hover()
  expect(await second.evaluate((name) => name.matches(':hover'))).toBe(true)
  expect(await look(second), 'pressed for long').toEqual(closed)
  await context.close()
})
