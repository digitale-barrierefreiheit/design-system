/**
 * What the forms of Progress have to do in every engine (docs/komponenten/progress.md, D-104), with the HTML and the
 * scripts as the page prints them: the loading sign, which comes after a second, stands still after five more and
 * says so, is one for everything that loads in its place, and takes no room while nothing does; the bar, whose fill
 * every engine draws in ways of its own, and which hands the focus on at its end; and a goal, whose bar is as full as
 * the goal is near and whose ring fills its segments as a whole.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { computed, shownAt } from './contrast'
import { TEXT_SPACING, withLargeText } from './reader-settings'
import { openWithStyles, samples } from './samples'

const PAGE = 'komponenten/progress'

/** The HTML that the page prints: the empty region, a bar with its region, and a goal with its bar and with a ring. */
export const [REGION, BAR, GOAL, RING] = samples(PAGE, 'html')

/** The scripts of the page: `showLoading()`, `loadEvents()` with `fetchEvents()`, and `replaceProgress()`. */
export const SCRIPT = samples(PAGE, 'js').join('\n')

/** What `showLoading()` returns for each load, kept in the window of a test. */
type Holding = { hide: Record<string, (result?: string) => void> }

/** What a page of a test declares with the scripts. */
type Declared = {
  showLoading: (region: Element, label: string) => Holding['hide'][string]
  loadEvents: (region: Element, list: Element, heading: HTMLElement) => Promise<void>
  replaceProgress: (progress: Element, result: Element) => void
}

/** Starts something that loads in the region of the page, as a website does. */
export const start = (page: Page, load = 'events'): Promise<void> =>
  page.evaluate((name) => {
    const { showLoading, hide } = window as unknown as Declared & Partial<Holding>
    ;(window as unknown as Holding).hide = {
      ...hide,
      [name]: showLoading(document.querySelector('.loading')!, 'Die Termine werden geladen.'),
    }
  }, load)

/** Ends it again. */
export const finish = (page: Page, result?: string, load = 'events'): Promise<void> =>
  page.evaluate(([name, words]) => (window as unknown as Holding).hide[name!](words), [
    load,
    result,
  ] as const)

/** The turning of the ring that the CSS draws before the sentence, for as long as the browser keeps it. */
const turning = (region: Locator) =>
  region.evaluateHandle((node) => node.getAnimations({ subtree: true })[0])

/** Whether the ring shows before the sentence. */
const showsRing = (region: Locator): Promise<boolean> =>
  region.evaluate((node) => getComputedStyle(node, '::before').content !== 'none')

/** Where an element begins, from the top of the page. */
const topOf = (element: Locator): Promise<number> =>
  element.evaluate((node) => node.getBoundingClientRect().top + scrollY)

/**
 * The loading sign in the course of time: nothing in the first second, then a ring and a sentence, five seconds
 * later more words beside a ring that stands still, and at the end a sentence for screen readers alone.
 *
 * @param page - The page.
 */
export async function checkLoadingSign(page: Page): Promise<void> {
  await page.clock.install()
  await openWithStyles(
    page,
    `<main class="stack" style="padding: 40px"><p>Davor</p>${REGION}<p id="after">Danach</p></main><script>${SCRIPT}</script>`,
  )
  const region = page.getByRole('status')
  const after = page.locator('#after')
  await page.clock.pauseAt(new Date(Date.now() + 60_000))
  const place = await topOf(after)

  await start(page)
  await page.clock.runFor(999)
  await expect(region, 'in the first second').toBeEmpty()
  await page.clock.runFor(1)
  await expect(region).toHaveText('Die Termine werden geladen.')
  expect(await showsRing(region)).toBe(true)
  expect(await topOf(after), 'the text below makes room').toBeGreaterThan(place + 40)

  await page.clock.runFor(4999)
  await expect(region).toHaveText('Die Termine werden geladen.')
  await page.clock.runFor(1)
  await expect(region).toHaveText('Die Termine werden geladen. Das dauert länger als sonst.')

  await finish(page, 'Die Termine sind geladen.')
  expect(await showsRing(region), 'no ring at the end').toBe(false)
  await page.clock.runFor(150)
  await expect(region).toHaveText('Die Termine sind geladen.')
  await expect(region).toHaveClass(/visually-hidden/)
  expect(await topOf(after), 'a sentence for screen readers takes no room').toBe(place)
  await page.clock.runFor(5000)
  await expect(region).toBeEmpty()

  // Whatever is there within a second needs no sign, neither then nor later, and nobody hears of its end.
  await start(page)
  await page.clock.runFor(900)
  await finish(page, 'Die Termine sind geladen.')
  for (const wait of [0, 150, 1000, 9000]) {
    await page.clock.runFor(wait)
    await expect(region, `a quick end, ${wait} ms further on`).toBeEmpty()
  }
  expect(await topOf(after)).toBe(place)
}

/**
 * One sign stands for everything that loads in its place: it goes with the last of it, turns for five seconds in
 * all, and says the end once, also where the next load begins before it has said so.
 *
 * @param page - The page.
 */
export async function checkOverlappingLoads(page: Page): Promise<void> {
  await page.clock.install()
  await openWithStyles(page, `<main>${REGION}</main><script>${SCRIPT}</script>`)
  const region = page.getByRole('status')
  await page.clock.pauseAt(new Date(Date.now() + 60_000))

  await start(page, 'one')
  await page.clock.runFor(800)
  await start(page, 'two')
  await page.clock.runFor(200)
  await expect(region, 'a second after the first').toHaveText('Die Termine werden geladen.')
  const first = await turning(region)
  const goesOn = async () => {
    const now = await turning(region)
    return page.evaluate(([one, other]) => one !== undefined && one === other, [first, now])
  }
  await page.clock.runFor(2000)
  expect(await goesOn(), 'the second brings no other ring').toBe(true)

  await finish(page, 'Eins ist geladen.', 'one')
  await start(page, 'three')
  await page.clock.runFor(2000)
  expect(await goesOn(), 'neither does the third').toBe(true)
  await expect(region).toHaveText('Die Termine werden geladen.')
  await finish(page, 'Zwei ist geladen.', 'two')
  await finish(page, 'Zwei ist geladen.', 'two')
  await page.clock.runFor(1000)
  await expect(region).toHaveText('Die Termine werden geladen. Das dauert länger als sonst.')
  expect(await goesOn(), 'nor the longer sentence').toBe(true)

  await finish(page, 'Alles ist geladen.', 'three')
  expect(await showsRing(region)).toBe(false)
  await page.clock.runFor(150)
  await expect(region).toHaveText('Alles ist geladen.')

  // The next one begins from the start, also while the end of the last one still stands there.
  await page.clock.runFor(100)
  await start(page)
  await expect(region).toBeEmpty()
  await page.clock.runFor(5500)
  await expect(region).toHaveText('Die Termine werden geladen.')
  await expect(region).not.toHaveClass(/visually-hidden/)

  // A quick one right after it, before anybody has heard how that one ended: they hear the end of both.
  await finish(page, 'Alles ist geladen.')
  await page.clock.runFor(100)
  await start(page, 'quick')
  await page.clock.runFor(400)
  await expect(region, 'nothing about the first of two').toBeEmpty()
  await finish(page, 'Auch der Rest ist geladen.', 'quick')
  await page.clock.runFor(150)
  await expect(region).toHaveText('Auch der Rest ist geladen.')
  await expect(region).toHaveClass(/visually-hidden/)

  // Nobody waits for an end any more, neither after that one nor after an error, about which a notice speaks.
  for (const isError of [false, true]) {
    if (isError) {
      await start(page)
      await page.clock.runFor(1000)
      await expect(region).toHaveText('Die Termine werden geladen.')
      await finish(page)
    }
    await start(page, 'quick')
    await page.clock.runFor(400)
    await finish(page, 'Auch der Rest ist geladen.', 'quick')
    await page.clock.runFor(150)
    await expect(region, isError ? 'after an error' : 'after the end').toBeEmpty()
  }
}

/**
 * The ring turns for five seconds and then stands still, and not at all for people who have asked for less motion.
 *
 * @param page - The page.
 */
export async function checkTurningRing(page: Page): Promise<void> {
  const turns = () =>
    page
      .locator('.loading')
      .evaluate((node) =>
        node
          .getAnimations({ subtree: true })
          .map((animation) => animation.effect!.getComputedTiming().endTime),
      )
  for (const [reducedMotion, times] of [
    ['no-preference', [5000]],
    ['reduce', []],
  ] as const) {
    await page.emulateMedia({ reducedMotion })
    await openWithStyles(page, '<div class="loading" role="status">Text</div>')
    expect(await turns(), reducedMotion).toEqual(times)
  }
}

/**
 * A region in which nothing loads takes no room, wherever it stands, neither while it is empty nor with a sentence
 * that only screen readers get. Neither does the region that waits for a notice, which stands beside it.
 *
 * @param page - The page.
 */
export async function checkEmptyRegion(page: Page): Promise<void> {
  const around: Record<string, (region: string) => string> = {
    stack: (region) => `<div class="stack"><p>Davor</p>${region}<p id="after">Danach</p></div>`,
    'the start of a stack': (region) =>
      `<div class="stack">${region}<p id="after">Danach</p></div>`,
    prose: (region) => `<div class="prose"><p>Davor</p>${region}<p id="after">Danach</p></div>`,
    form: (region) =>
      `<form class="form"><p>Davor</p>${region}<div class="actions" id="after"><button class="button">Senden</button></div></form>`,
    dialog: (region) => `<div class="dialog"><p>Davor</p>${region}<p id="after">Danach</p></div>`,
  }
  for (const [name, build] of Object.entries(around)) {
    const places: Record<string, number> = {}
    for (const [state, region] of Object.entries({
      none: '',
      empty: REGION,
      'after the end': REGION.replace('"loading"', '"loading visually-hidden"').replace(
        '></div>',
        '>Die Termine sind geladen.</div>',
      ),
      'with that of a notice': `${REGION}<div role="status"></div>`,
      'with that of an urgent notice': `${REGION}<div aria-live="assertive"></div>`,
    })) {
      await openWithStyles(page, `<main style="padding: 40px">${build(region)}</main>`)
      places[state] = await topOf(page.locator('#after'))
    }
    for (const [state, place] of Object.entries(places))
      expect(place, `${name}: ${state}`).toBe(places.none)
  }
}

/**
 * The second script of the page: it fills a list and says so, and gives up after 15 seconds without an answer or after
 * an error of the server, without leaving a sign behind. An answer that has begun may take longer. The focus goes to the
 * heading above the list when the entry that held it goes, and nowhere else does it move.
 *
 * @param page - The page.
 */
export async function checkLoadEvents(page: Page): Promise<void> {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(String(error)))
  await page.clock.install()
  await openWithStyles(
    page,
    `<main><button>Filtern</button>${REGION}<h2 tabindex="-1">Termine</h2><ul id="list"></ul></main><script>${SCRIPT}</script>`,
  )
  const region = page.getByRole('status')
  const entries = page.locator('#list > li')
  const entry = (title: string) => `<li><a href="/termin.html">${title}</a></li>`
  await page.getByRole('button').focus()
  await page.clock.pauseAt(new Date(Date.now() + 60_000))
  // The answer of a server that a test can hold back: its beginning and its end after so many milliseconds.
  await page.evaluate(() => {
    window.fetch = (address, options) => {
      const { begins, ends, status, body } = (window as unknown as { answer: Answer }).answer
      const { signal } = options!
      const stopped = (stop: (reason: unknown) => void) =>
        signal!.addEventListener('abort', () => stop(signal!.reason))
      return new Promise((resolve, reject) => {
        stopped(reject)
        if (begins === undefined || !String(address).endsWith('/termine.html')) return
        const content = new ReadableStream({
          start(stream) {
            stopped((reason) => stream.error(reason))
            setTimeout(() => {
              stream.enqueue(new TextEncoder().encode(body))
              stream.close()
            }, ends)
          },
        })
        setTimeout(() => resolve(new Response(content, { status })), begins)
      })
    }
  })
  type Answer = { begins?: number; ends?: number; status?: number; body?: string }
  const load = (answer: Answer) =>
    page.evaluate((given) => {
      ;(window as unknown as { answer: Answer }).answer = given
      void (window as unknown as Declared).loadEvents(
        document.querySelector('.loading')!,
        document.querySelector('#list')!,
        document.querySelector('h2')!,
      )
    }, answer)

  await load({
    begins: 1900,
    ends: 2000,
    body: ['Erster', 'Zweiter', 'Dritter'].map(entry).join(''),
  })
  await page.clock.runFor(1500)
  await expect(region).toHaveText('Die Termine werden geladen.')
  await page.clock.runFor(500)
  await expect(entries).toHaveCount(3)
  await page.clock.runFor(150)
  await expect(region).toHaveText('Die Termine sind geladen.')
  await expect(page.getByRole('button'), 'a focus outside the list stays').toBeFocused()

  const last = entries.last().getByRole('link')
  await last.focus()
  await load({ begins: 1500, ends: 1500, status: 500, body: '' })
  await page.clock.runFor(1500)
  await expect(region, 'after an error of the server').toBeEmpty()
  await expect(entries, 'what was there stays').toHaveCount(3)

  await load({})
  await page.clock.runFor(14_999)
  await expect(region).toHaveText('Die Termine werden geladen. Das dauert länger als sonst.')
  await page.clock.runFor(1)
  await expect(region, 'after 15 seconds without an answer').toBeEmpty()
  await expect(entries).toHaveCount(3)
  await expect(last, 'an entry that stays keeps the focus').toBeFocused()

  await load({ begins: 14_000, ends: 40_000, body: entry('Vierter') })
  await page.clock.runFor(39_999)
  await expect(region).toHaveText('Die Termine werden geladen. Das dauert länger als sonst.')
  await page.clock.runFor(1)
  await expect(entries, 'an answer that has begun may take longer').toHaveText(['Vierter'])
  await expect(page.getByRole('heading'), 'the focus of an entry that has gone').toBeFocused()
  expect(errors).toEqual([])
}

/**
 * At the end of a bar something else stands in its place. If „Abbrechen“ had the focus, it goes on to the link, the
 * button or the title of the notice there, and nowhere else does a focus move.
 *
 * @param page - The page.
 */
export async function checkEndOfBar(page: Page): Promise<void> {
  const results: Record<string, [html: string, focused: string]> = {
    'a link': ['<p><a href="/protokoll">Protokoll.pdf ansehen</a></p>', 'Protokoll.pdf ansehen'],
    'a link alone': ['<a href="/protokoll">Protokoll.pdf ansehen</a>', 'Protokoll.pdf ansehen'],
    'a button': ['<div><button class="button" type="button">Hochladen</button></div>', 'Hochladen'],
    'a notice': [
      '<div class="notice notice-error"><p class="notice-label">Fehler</p><h3 class="notice-title" tabindex="-1">Protokoll.pdf ist nicht hochgeladen.</h3><div class="actions"><button class="button-secondary" type="button">Erneut versuchen</button></div></div>',
      'Protokoll.pdf ist nicht hochgeladen.',
    ],
  }
  const focused = page.locator(':focus')
  for (const [name, [html, words]] of Object.entries(results))
    for (const from of ['Abbrechen', 'Weiter unten']) {
      await openWithStyles(
        page,
        `<main>${BAR}<button type="button">Weiter unten</button></main><script>${SCRIPT}</script>`,
      )
      await page.getByRole('button', { name: from }).focus()
      await page.evaluate((result) => {
        const template = document.createElement('template')
        template.innerHTML = result
        const { replaceProgress } = window as unknown as Declared
        replaceProgress(document.querySelector('.progress')!, template.content.firstElementChild!)
      }, html)
      await expect(page.locator('.progress'), name).toHaveCount(0)
      await expect(page.getByText(words, { exact: true }), name).toBeVisible()
      await expect(focused, `${name}, from ${from}`).toHaveText(from === 'Abbrechen' ? words : from)
    }
}

/**
 * A bar is filled as far as its value says, begins flat and ends round, on screens and on paper and also from right
 * to left. Without a value, which our pages never show, nothing moves in it and nothing looks finished.
 *
 * @param page - The page.
 */
export async function checkProgressBar(page: Page): Promise<void> {
  const [fill, empty] = ['var(--dbf-color-role-selected)', 'var(--dbf-color-role-background)']
  const bar = page.locator('.progress-bar')
  for (const media of ['screen', 'print'] as const)
    for (const direction of ['ltr', 'rtl']) {
      const name = `${media}, ${direction}`
      await openWithStyles(
        page,
        `<main dir="${direction}" style="padding: 40px">${BAR.replace(/value="\d+"/, 'value="5"')}</main>`,
      )
      await page.emulateMedia({ media })
      const [filled, free] = await computed(page, [fill, empty])
      const { x, y, width, height } = (await bar.boundingBox())!
      const at = (share: number, down = 0.5) => ({
        x: x + (direction === 'rtl' ? 1 - share : share) * width,
        y: y + down * height,
      })
      const corner = 2.5 / width
      const points = [
        // Five of 20: a quarter of the way.
        at(corner),
        at(0.23),
        at(0.27),
        at(1 - corner),
        // The corners: flat at the start, round at the end of the fill.
        at(corner, 2.5 / height),
        at(0.248, 2.5 / height),
      ]
      expect(await shownAt(page, points), name).toEqual([filled, filled, free, free, filled, free])
    }

  await page.emulateMedia({ media: 'screen' })
  await openWithStyles(
    page,
    `<main style="padding: 40px">${BAR.replace(/\s+value="\d+"/, '').replace(/max="20"/, '')}</main>`,
  )
  await expect(bar).toHaveJSProperty('position', -1)
  const [free] = await computed(page, [empty])
  const { x, y, width, height } = (await bar.boundingBox())!
  for (let look = 0; look < 3; look++) {
    const points = [0.02, 0.25, 0.5, 0.75, 0.97].map((share) => ({
      x: x + share * width,
      y: y + height / 2,
    }))
    expect(await shownAt(page, points), 'a bar without a value').toEqual(points.map(() => free))
    await page.waitForTimeout(150)
  }
}

/**
 * The bar of a goal is as full as the goal is near, and full as soon as people have reached it or more.
 *
 * @param page - The page.
 */
export async function checkGoalBar(page: Page): Promise<void> {
  const max = Number(/max="(\d+)"/.exec(GOAL)![1])
  for (const [value, share] of [
    [4300, 0.86],
    [5000, 1],
    [5350, 1],
  ]) {
    expect(Math.min(value / max, 1), `${value} of ${max}`).toBe(share)
    await openWithStyles(
      page,
      `<main style="padding: 40px">${GOAL.replace(/value="\d+"/, `value="${value}"`)}</main>`,
    )
    const { x, y, width, height } = (await page.locator('.goal > .progress-bar').boundingBox())!
    const at = (part: number) => ({ x: x + part * width, y: y + height / 2 })
    const [fill, free] = await computed(page, [
      'var(--dbf-color-role-selected)',
      'var(--dbf-color-role-background)',
    ])
    expect(await shownAt(page, [at(0.02), at(share - 0.02)]), `${value} of ${max}`).toEqual([
      fill,
      fill,
    ])
    if (share < 1) expect(await shownAt(page, [at(share + 0.02), at(0.98)])).toEqual([free, free])
  }
}

/** The filled segments of the ring of a goal, as a picture of it shows them, and how many there are at all. */
async function segments(page: Page, ring: Locator): Promise<{ filled: string; mixed: number }> {
  const [fill, empty, free] = await computed(page, [
    'var(--dbf-color-role-selected)',
    'var(--dbf-color-role-border-disabled)',
    'var(--dbf-color-role-background)',
  ])
  const { x, y, width } = (await ring.boundingBox())!
  // Along the middle of the segments, against the clock from the upper end.
  const steps = Array.from({ length: 720 }, (_, step) => -step / 2)
  const radius = 0.4438 * width
  const colors = await shownAt(
    page,
    steps.map((angle) => ({
      x: x + width / 2 + radius * Math.sin((angle * Math.PI) / 180),
      y: y + width / 2 - radius * Math.cos((angle * Math.PI) / 180),
    })),
  )
  const runs: string[][] = [[]]
  for (const color of colors)
    if (color !== free) runs.at(-1)!.push(color)
    else if (runs.at(-1)!.length > 0) runs.push([])
  // Three degrees at each end of a segment are its edges, where colors mix.
  const inside = runs.filter((run) => run.length > 20).map((run) => new Set(run.slice(6, -6)))
  return {
    filled: inside
      .map((colorsOfOne) => (colorsOfOne.has(fill) ? '■' : colorsOfOne.has(empty) ? '□' : '?'))
      .join(''),
    mixed: inside.filter((colorsOfOne) => colorsOfOne.size !== 1).length,
  }
}

/**
 * The ring of a goal has nine segments, which fill one after the other against the clock, each as a whole.
 *
 * @param page - The page, with at least three pixels for one of CSS.
 */
export async function checkGoalRing(page: Page): Promise<void> {
  const all = Array.from({ length: 10 }, (_, filled) => filled)
  const ring = (filled: number) => `<span class="goal-ring" data-filled="${filled}"></span>`
  await openWithStyles(
    page,
    `<main style="padding: 20px; display: grid; grid-template-columns: repeat(5, 130px)">${all.map(ring).join('')}</main>`,
  )
  for (const filled of all)
    expect(await segments(page, page.locator('.goal-ring').nth(filled)), `${filled}`).toEqual({
      filled: '■'.repeat(filled) + '□'.repeat(9 - filled),
      mixed: 0,
    })
}

/**
 * The words of a goal stand above and below its bar, or beside its ring where the longest of them has room there, and
 * below it otherwise. No word breaks that has room on a line, and nothing leaves the window.
 *
 * @param page - The page.
 */
export async function checkGoalWords(page: Page): Promise<void> {
  const seen: Record<string, string> = {}
  for (const [large, spaced] of [
    [false, false],
    [false, true],
    [true, false],
  ]) {
    const style = large ? await withLargeText(page) : spaced ? `<style>${TEXT_SPACING}</style>` : ''
    for (const width of [1280, 640, 390, 320]) {
      await page.setViewportSize({ width, height: 900 })
      for (const [form, html] of Object.entries({ bar: GOAL, ring: RING })) {
        await openWithStyles(
          page,
          `${style}<main style="padding: 16px">${html.replace(/\s*\n\s*/g, ' ')}</main>`,
        )
        const found = await page.locator('.goal').evaluate((goal) => {
          const picture = goal.querySelector('.goal-ring, .progress-bar')!.getBoundingClientRect()
          const lines = (range: Range) =>
            new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size
          const broken: string[] = []
          /** How wide a word is on a line of its own. */
          const widthOf = (word: string, beside: Element) => {
            const probe = document.createElement('span')
            probe.style.cssText = 'position: absolute; white-space: nowrap'
            probe.textContent = word
            beside.append(probe)
            const { width } = probe.getBoundingClientRect()
            probe.remove()
            return width
          }
          const texts = document.createTreeWalker(goal, NodeFilter.SHOW_TEXT)
          while (texts.nextNode())
            for (const word of texts.currentNode.textContent!.matchAll(/[^\s\u00a0]+/g)) {
              const range = document.createRange()
              range.setStart(texts.currentNode, word.index)
              range.setEnd(texts.currentNode, word.index + word[0].length)
              const wide = widthOf(word[0], texts.currentNode.parentElement!)
              if (lines(range) > 1 && wide <= goal.clientWidth) broken.push(word[0])
            }
          // The number with its drawn separator and its unit.
          const value = goal.querySelector('.goal-value')!
          const whole = document.createRange()
          whole.selectNodeContents(value)
          if (lines(whole) > 1) broken.push(value.textContent!.trim())
          const { top, left } = value.getBoundingClientRect()
          return {
            broken,
            beside: top < picture.bottom && left > picture.right,
            overflow: document.documentElement.scrollWidth - innerWidth,
          }
        })
        const setting = large ? '200' : spaced ? 'spaced' : '100'
        expect(found, `${width} px, ${setting}, ${form}`).toMatchObject({ broken: [], overflow: 0 })
        if (form === 'bar') expect(found.beside, 'the number above the bar').toBe(false)
        else if (!spaced) seen[`${width} ${setting}`] = found.beside ? 'beside' : 'below'
      }
    }
  }
  expect(seen).toEqual({
    '1280 100': 'beside',
    '640 100': 'beside',
    '390 100': 'beside',
    '320 100': 'beside',
    '1280 200': 'beside',
    '640 200': 'beside',
    '390 200': 'below',
    '320 200': 'below',
  })
}
