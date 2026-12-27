/**
 * What a Carousel does in every engine (docs/komponenten/carousel.md, D-107), with the HTML and the script that the page
 * prints, in all its forms – pictures with arrows and dots, Cards, slides with words on the buttons –, and with the three
 * examples that people can use there: a click, an arrow key or a finger leads one content on, dots and number say which
 * ones show, a held key counts once, a button at an end turns gray and keeps the focus, the content in front stays when
 * the window changes its width, and without a script the list does what it can. How the forms look, at which width the
 * arrows stand where and how many Cards show, stands in carousel-looks.ts.
 *
 * @module
 */
import { expect, type Browser, type Locator, type Page } from '@playwright/test'
import { shownAt } from './contrast'
import { tabKey } from './manual-navigation'
import { openWithStyles, samples, untilScriptsHaveRun } from './samples'

const [PICTURES_SAMPLE, CARD_SAMPLE, , WORDS_SAMPLE] = samples('komponenten/carousel', 'html')
const [SCRIPT] = samples('komponenten/carousel', 'js')

/** The Carousel that the page prints first, with drawings of the manual in the place of its files. */
export const CAROUSEL = PICTURES_SAMPLE.replace(
  /src="([a-z-]+)\.svg"/g,
  'src="/pictures/drawings/$1.svg"',
)

/** The variant with words that the page prints, with slides of the manual in the place of its files. */
export const CAROUSEL_WITH_WORDS = ['title', 'picture', 'comparison'].reduce(
  (html, name, index) => html.replace(`folie-${index + 1}.png`, `/slides/${name}.png`),
  WORDS_SAMPLE,
)

/** A sample with other contents in its list. */
const withItems = (sample: string, items: string[]) =>
  sample.replace(/(<ul[^>]*>)[\s\S]*<\/ul>/, (_, start: string) => `${start}${items.join('')}</ul>`)

/** What a test wants of the form: words on the buttons, or arrows beside the pictures. */
export interface Look {
  hasWords?: boolean
  isBeside?: boolean
}

/** A sample in this look. */
const inLook = ({ hasWords, isBeside }: Look) =>
  hasWords
    ? WORDS_SAMPLE
    : PICTURES_SAMPLE.replace(
        'class="carousel"',
        `class="carousel${isBeside ? ' carousel-arrows-beside' : ''}"`,
      )

/** This many slides, each with its number as alternative text and with what a test puts below it. */
export const withSlides = (
  count: number,
  look: Look = {},
  below: (slide: number) => string = () => '',
) =>
  withItems(
    inLook(look),
    Array.from({ length: count }, (_, index) => {
      const picture = `<img src="/slides/${index % 2 ? 'text' : 'section'}.png" alt="Bild ${index + 1}" width="1280" height="720">`
      const caption = below(index + 1)
      return `<li class="carousel-item">${caption ? `<figure>${picture}<figcaption>${caption}</figcaption></figure>` : picture}</li>`
    }),
  )

/** This many Cards as the page prints one, each with its number in its title and a target of its own. */
export const withCards = (count: number) =>
  withItems(
    PICTURES_SAMPLE.replace('data-item-label="Zeichnung"', 'data-item-label="Termin"')
      .replace('Vorige Zeichnung', 'Voriger Termin')
      .replace('Nächste Zeichnung', 'Nächster Termin'),
    Array.from({ length: count }, (_, index) =>
      CARD_SAMPLE.replace('/termine/kochkurs', `/?termin=${index + 1}`).replace(
        'Kochkurs für alle',
        `Termin ${index + 1}`,
      ),
    ),
  )

/** The colors of the pictures that a test draws, one after the other. */
export const COLORS = ['rgb(200, 0, 0)', 'rgb(0, 130, 0)', 'rgb(0, 0, 200)']

/** Pictures of these widths and heights, each in one color. */
export const withFormats = (look: Look, ...sizes: [number, number][]) =>
  withItems(
    inLook(look),
    sizes.map(([width, height], index) => {
      const drawing = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${COLORS[index % 3]}"/></svg>`
      return `<li class="carousel-item"><img src="data:image/svg+xml,${encodeURIComponent(drawing)}" alt="Bild ${index + 1}" width="${width}" height="${height}"></li>`
    }),
  )

/**
 * Opens a page with a Carousel, with the side margin of a real page, and with the script unless told. In a wide window it
 * stands at the end of the page, as beside a navigation, and is as wide as this at most.
 */
export const openCarousel = (
  page: Page,
  html: string,
  { hasScript = true, setting = '', widest = 768 } = {},
) =>
  openWithStyles(
    page,
    `${setting}<main class="page-content" style="padding-block: 24px"><div style="max-inline-size: ${widest}px; margin-inline-start: auto">${html}<p class="after">Danach</p></div></main>${hasScript ? `<script>${SCRIPT}</script>` : ''}`,
  )

/** Adds the script of the page to one that is open already. */
export const addScript = (page: Page) => page.addScriptTag({ content: SCRIPT })

/** The examples of the page that people can use, in their order. */
const EXAMPLES = ['pictures', 'slides', 'cards'] as const

/** Opens the page of the Carousel and finds one of the examples that people can use there. */
export async function openExample(
  page: Page,
  which: (typeof EXAMPLES)[number] = 'slides',
): Promise<Locator> {
  await page.goto('/komponenten/carousel')
  await untilScriptsHaveRun(page)
  const examples = page.locator('.example-stage:not([inert]) .carousel')
  await expect(examples).toHaveCount(EXAMPLES.length)
  const example = examples.nth(EXAMPLES.indexOf(which))
  await expect(example).toHaveAttribute('data-has-script', '')
  return example
}

/** A form of the Carousel with the script of the page: its HTML, how many contents it has and how many show at once. */
interface Form {
  what: string
  html: string
  of: number
  inView: number
}

/** All forms, each with enough contents to go through: beside its arrows the page of a test has room for two Cards. */
const FORMS: Form[] = [
  { what: 'arrows and dots', html: withSlides(7), of: 7, inView: 1 },
  { what: 'words', html: withSlides(13, { hasWords: true }), of: 13, inView: 1 },
  { what: 'Cards', html: withCards(7), of: 7, inView: 2 },
]

/** Runs a check on every form, one page after the other. */
async function forEveryForm(
  page: Page,
  check: (carousel: Locator, form: Form) => Promise<void>,
): Promise<void> {
  for (const form of FORMS) {
    await openCarousel(page, form.html)
    const carousel = page.locator('.carousel')
    await untilAt(carousel, 1, form.of, form.inView)
    await check(carousel, form)
  }
}

/** The numbers from one to another. */
const range = (from: number, to: number) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index)

/** What the Carousel says about its place: „Folie 2 von 13“, or „2 bis 3 von 7“ where several Cards show. */
export const numberAt = (label: string, at: number, of: number, inView = 1) =>
  inView > 1 ? `${at} bis ${at + inView - 1} von ${of}` : `${label} ${at} von ${of}`

/** Which contents show as a whole, what the Carousel says, which dots are filled, and which of its buttons are gray. */
export const read = (carousel: Locator) =>
  carousel.evaluate((element: HTMLElement) => {
    const list = element.querySelector('.carousel-list')!
    const area = list.getBoundingClientRect()
    const whole = [...list.children].flatMap((item, index) => {
      const { left, right } = item.getBoundingClientRect()
      return left > area.left - 1 && right < area.right + 1 ? [index + 1] : []
    })
    const dots = [...element.querySelectorAll('.carousel-dots > *')]
    return {
      whole,
      count: element.querySelector('.carousel-count')!.textContent.trim(),
      dots: dots.length,
      filled: dots.flatMap((dot, index) => (dot.hasAttribute('data-in-view') ? [index + 1] : [])),
      gray: [...element.querySelectorAll('.carousel-controls button')].map(
        (button) => button.getAttribute('aria-disabled') === 'true',
      ),
    }
  })

/** Waits until this content stands in front and everything says so. */
export async function untilAt(
  carousel: Locator,
  at: number,
  of: number,
  inView = 1,
): Promise<void> {
  const [label, hasDots] = await carousel.evaluate((element: HTMLElement) => [
    element.dataset.itemLabel ?? 'Bild',
    Boolean(element.querySelector('.carousel-dots')),
  ])
  const whole = range(at, at + inView - 1)
  await expect
    .poll(() => read(carousel), `content ${at} of ${of}`)
    .toEqual({
      whole,
      count: numberAt(String(label), at, of, inView),
      dots: hasDots ? of : 0,
      filled: hasDots ? whole : [],
      gray: [at === 1, at + inView > of],
    })
}

/** Both buttons, whatever their names are. */
export const buttonsOf = (carousel: Locator) => ({
  back: carousel.locator('.carousel-controls button').first(),
  forward: carousel.locator('.carousel-controls button').last(),
})

/** The list, which takes the focus. */
export const listOf = (carousel: Locator) => carousel.locator('.carousel-list')

/** What screen readers hear of a content that has just come: its number, and its alternative text or its title. */
async function wordsOf(carousel: Locator, number: number, of: number): Promise<string> {
  const item = carousel.locator('.carousel-item').nth(number - 1)
  const isCard = (await item.locator('.card-title').count()) > 0
  const words = isCard
    ? (await item.locator('.card-title').innerText()).trim()
    : await item.getByRole('img').getAttribute('alt')
  const label = await carousel.getAttribute('data-item-label')
  return `${label ?? 'Bild'} ${number} von ${of}: ${words}`
}

/** Moves the list as a finger does, 20 px beside a content, and reads the number a few frames later. */
const moveByHand = (carousel: Locator, at: number) =>
  carousel.evaluate(async (element, index) => {
    const list = element.querySelector('.carousel-list')!
    const { children } = list as unknown as { children: HTMLCollectionOf<HTMLElement> }
    const left = children[index].offsetLeft - children[0].offsetLeft - 20
    list.scrollTo({ left, behavior: 'instant' })
    for (let frame = 0; frame < 4; frame += 1)
      await new Promise((resolve) => requestAnimationFrame(resolve))
    return element.querySelector('.carousel-count')!.textContent.trim()
  }, at - 1)

/** The word for one of its contents. */
const labelOf = async (carousel: Locator) =>
  (await carousel.getAttribute('data-item-label')) ?? 'Bild'

/** Where the buttons, the dots and the number stand. */
const places = (carousel: Locator) =>
  carousel.evaluate((element) => {
    const area = element.getBoundingClientRect()
    return [
      ...element.querySelectorAll(
        '.carousel-controls button, .carousel-dots > *, .carousel-controls .carousel-count',
      ),
    ].map((part) => {
      const { left, top } = part.getBoundingClientRect()
      return [Math.round(left - area.left), Math.round(top - area.top)]
    })
  })

/** Goes from the first content to the last one and a step back. */
async function goThrough(carousel: Locator, of: number, inView = 1): Promise<void> {
  const { back, forward } = buttonsOf(carousel)
  const label = await labelOf(carousel)
  const last = of - inView + 1
  await untilAt(carousel, 1, of, inView)
  const before = await places(carousel)
  for (const at of range(2, last)) {
    await forward.click()
    await untilAt(carousel, at, of, inView)
    expect(await places(carousel), `the controls at content ${at}`).toEqual(before)
  }
  await forward.focus()
  await forward.press('Enter')
  await untilAt(carousel, last, of, inView)
  await expect(forward, 'the gray button keeps the focus').toBeFocused()
  await expect(forward).toHaveAccessibleDescription(numberAt(label, last, of, inView))
  await back.click()
  await untilAt(carousel, last - 1, of, inView)
  await expect(forward).toHaveAccessibleDescription('')
}

/** A click leads one content on, also in the examples of the page. */
export async function checkCarouselSteps(page: Page): Promise<void> {
  await openCarousel(page, CAROUSEL)
  await goThrough(page.locator('.carousel'), 3)
  await openCarousel(page, CAROUSEL_WITH_WORDS)
  await goThrough(page.locator('.carousel'), 3)
  await openCarousel(page, withCards(5))
  await goThrough(page.locator('.carousel'), 5, 2)
  await goThrough(await openExample(page, 'pictures'), 5)
  await goThrough(await openExample(page, 'slides'), 13)
  await goThrough(await openExample(page, 'cards'), 5)
}

/**
 * Three quick clicks lead three contents on, and the number never goes back on the way. It is written once a click, and
 * not anew while the list glides: some screen readers miss the sentence that comes at that time.
 */
export async function checkQuickClicks(page: Page): Promise<void> {
  await forEveryForm(page, async (carousel, { of, inView }) => {
    const numbers = await carousel.evaluateHandle((element) => {
      const said: string[] = []
      const count = element.querySelector('.carousel-count')!
      new MutationObserver(() => said.push(count.textContent.trim())).observe(count, {
        childList: true,
        characterData: true,
        subtree: true,
      })
      return said
    })
    await buttonsOf(carousel).forward.click({ clickCount: 3, delay: 20 })
    await untilAt(carousel, 4, of, inView)
    const label = await labelOf(carousel)
    expect(await numbers.jsonValue()).toEqual(
      [2, 3, 4].map((at) => numberAt(label, at, of, inView)),
    )
  })
}

/** A key that somebody holds leads one content on. */
export async function checkCarouselHeldKeys(page: Page): Promise<void> {
  await forEveryForm(page, async (carousel, { of, inView }) => {
    const hold = async (key: string) => {
      for (let time = 0; time < 12; time += 1) await page.keyboard.down(key)
      await page.keyboard.up(key)
      // Longer than the list needs to come to rest.
      await page.waitForTimeout(700)
    }
    await buttonsOf(carousel).forward.focus()
    await hold('Enter')
    await untilAt(carousel, 2, of, inView)
    await listOf(carousel).focus()
    await hold('ArrowRight')
    await untilAt(carousel, 3, of, inView)
    await hold('ArrowLeft')
    await untilAt(carousel, 2, of, inView)
  })
}

/** On the list the arrow keys lead one content on or back, also two in quick succession and from right to left. */
export async function checkArrowKeys(page: Page): Promise<void> {
  for (const [direction, forward, back] of [
    ['ltr', 'ArrowRight', 'ArrowLeft'],
    ['rtl', 'ArrowLeft', 'ArrowRight'],
  ])
    for (const { html, of, inView } of FORMS) {
      await openCarousel(page, `<div dir="${direction}">${html}</div>`)
      const carousel = page.locator('.carousel')
      await page.keyboard.press(tabKey(page))
      await expect(listOf(carousel), 'the first stop').toBeFocused()
      await page.keyboard.press(forward)
      await untilAt(carousel, 2, of, inView)
      // Of two Cards that show, the second is the one that has come, and on the way back the first.
      const status = carousel.getByRole('status')
      await expect(status).toHaveText(await wordsOf(carousel, 1 + inView, of))
      await page.keyboard.press(forward)
      await page.keyboard.press(forward)
      await untilAt(carousel, 4, of, inView)
      await page.keyboard.press(back)
      await untilAt(carousel, 3, of, inView)
      await expect(status).toHaveText(await wordsOf(carousel, 3, of))
      await page.keyboard.press(back)
      await untilAt(carousel, 2, of, inView)
      await buttonsOf(carousel).forward.click()
      await untilAt(carousel, 3, of, inView)
    }
}

/**
 * Home and End lead to the first and to the last content, at once, or all others would flash by. A second press on End,
 * after which nothing moves, names the last content once more.
 */
export async function checkHomeAndEnd(page: Page): Promise<void> {
  await forEveryForm(page, async (carousel, { of, inView }) => {
    const list = listOf(carousel)
    const stops = await list.evaluateHandle((element) => {
      const found: number[] = []
      element.addEventListener('scroll', () => found.push(Math.round(element.scrollLeft)))
      return found
    })
    await list.focus()
    for (const [key, at, come] of [
      ['End', of - inView + 1, of],
      ['End', of - inView + 1, of],
      ['Home', 1, 1],
      ['End', of - inView + 1, of],
    ] as const) {
      await stops.evaluate((found) => found.splice(0))
      await page.keyboard.press(key)
      await untilAt(carousel, at, of, inView)
      await expect(carousel.getByRole('status')).toHaveText(await wordsOf(carousel, come, of))
      // One place, give or take a pixel that a browser rounds.
      const [first, ...others] = await stops.jsonValue()
      for (const other of others) expect(Math.abs(other - first), key).toBeLessThan(2)
    }
  })
}

/** Everywhere else, and together with another key, these keys keep what the browser does with them. */
export async function checkKeysElsewhere(page: Page): Promise<void> {
  await forEveryForm(page, async (carousel) => {
    const taken = await page.evaluateHandle(() => {
      const keys: string[] = []
      addEventListener('keydown', (event) => event.defaultPrevented && keys.push(event.key))
      return keys
    })
    await buttonsOf(carousel).forward.focus()
    for (const key of ['ArrowRight', 'End', 'Home']) await page.keyboard.press(key)
    await listOf(carousel).focus()
    for (const key of ['Alt+ArrowRight', 'Control+End', 'Control+Home', 'ArrowDown'])
      await page.keyboard.press(key)
    // The browser may move the list itself, as Safari does with Alt and an arrow key. After a step of the script
    // screen readers would hear the number of the content.
    expect(await taken.jsonValue()).toEqual([])
    await expect(carousel.getByRole('status')).toHaveText('')
  })
}

/** Whoever moves the list by hand sees dots and number follow at once, and hears nothing. */
export async function checkByHand(page: Page): Promise<void> {
  await forEveryForm(page, async (carousel, { of, inView }) => {
    const { forward } = buttonsOf(carousel)
    const label = await labelOf(carousel)
    const number = (at: number) => numberAt(label, at, of, inView)
    expect(await moveByHand(carousel, 4)).toBe(number(4))
    await untilAt(carousel, 4, of, inView)
    await expect(carousel.getByRole('status')).toHaveText('')

    // A key that moves nothing, because the first content stands in front already, changes nothing about that. It comes
    // once the list has rested for longer than the script waits, or that would hide what the key has done.
    await moveByHand(carousel, 1)
    await page.waitForTimeout(600)
    await listOf(carousel).focus()
    await page.keyboard.press('Home')
    await page.waitForTimeout(1200)
    expect(await moveByHand(carousel, 5)).toBe(number(5))
    await untilAt(carousel, 5, of, inView)

    // Whoever takes over while the list still glides is right soon after the list has come to rest.
    await moveByHand(carousel, 1)
    await untilAt(carousel, 1, of, inView)
    const far = Math.min(8, of - inView)
    const soon = await carousel.evaluate(async (element, index) => {
      const list = element.querySelector('.carousel-list')!
      const { children } = list as unknown as { children: HTMLCollectionOf<HTMLElement> }
      element.querySelector<HTMLElement>('.carousel-controls button:last-child')!.click()
      await new Promise((resolve) => setTimeout(resolve, 80))
      const left = children[index].offsetLeft - children[0].offsetLeft
      list.scrollTo({ left, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 500))
      return element.querySelector('.carousel-count')!.textContent.trim()
    }, far - 1)
    expect(soon).toBe(number(far))
    await forward.click()
    await untilAt(carousel, far + 1, of, inView)
  })
}

/**
 * A press counts from the content before it, also when it comes just after the list has come to rest. What the script
 * has planned for that moment would set the number back, and the next press would lead to the same content again. So the
 * test holds what is planned and lets it happen right after the press.
 */
export async function checkPressAfterRest(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const { setTimeout: plan, clearTimeout: cancel } = window
    const held = new Map<number, () => void>()
    let last = 0
    Object.assign(window, {
      isHolding: false,
      setTimeout(run: () => void, time = 0, ...rest: unknown[]) {
        const isForRest = time >= 100 && time <= 500
        if (!isForRest || !(window as unknown as { isHolding: boolean }).isHolding)
          return plan(run, time, ...rest)
        held.set(--last, run)
        return last
      },
      clearTimeout(id: number) {
        if (!held.delete(id)) cancel(id)
      },
      planned: () => [...held.keys()],
      // Lets happen what was planned, and says how much of it was still to come.
      end(ids: number[]) {
        const left = ids.filter((id) => held.has(id)).map((id) => held.get(id)!)
        ids.forEach((id) => held.delete(id))
        left.forEach((run) => run())
        return left.length
      },
    })
  })
  await forEveryForm(page, async (carousel, { of, inView }) => {
    await page.evaluate(() => Object.assign(window, { isHolding: true }))
    await moveByHand(carousel, 2)
    const [number, before, left] = await carousel.evaluate(async (element) => {
      const { planned, end } = window as unknown as {
        planned: () => number[]
        end: (ids: number[]) => number
      }
      const plans = planned()
      element.querySelector<HTMLElement>('.carousel-controls button:last-child')!.click()
      const count = end(plans)
      await new Promise((resolve) => setTimeout(resolve))
      return [element.querySelector('.carousel-count')!.textContent.trim(), plans.length, count]
    })
    expect(before, 'the script has planned something for the rest').toBeGreaterThan(0)
    expect(left, 'nothing of what was planned before the press').toBe(0)
    expect(number).toBe(numberAt(await labelOf(carousel), 3, of, inView))
  })
}

/**
 * After a click screen readers hear number, alternative text and caption, or the title of a Card, until five seconds
 * after it, and from a gray button the number, also when somebody presses it several times.
 */
export async function checkSaidPicture(page: Page): Promise<void> {
  await page.clock.install()
  // The clock stands still, or the time between a press and the look at the line would count as well.
  const stop = () => page.clock.pauseAt(new Date(Date.now() + 3_600_000 * ++stops))
  let stops = 0
  const status = page.locator('.carousel').getByRole('status')
  for (const [html, words] of [
    [CAROUSEL, 'Zeichnung 2 von 3: Eine Hand zeigt auf einen Tag im Kalender'],
    [
      CAROUSEL_WITH_WORDS,
      'Folie 2 von 3: Zu blasse Schrift können viele nicht lesen. Zu blasse Schrift ist der häufigste Fehler auf Startseiten.',
    ],
    [withCards(5), 'Termin 3 von 5: Termin 3'],
  ]) {
    await openCarousel(page, html)
    await stop()
    await expect(status).toHaveText('')
    await buttonsOf(page.locator('.carousel')).forward.click()
    await page.clock.runFor(150)
    await expect(status).toHaveText(words)
    await page.clock.runFor(4800)
    await expect(status).toHaveText(words)
    await page.clock.runFor(100)
    await expect(status).toHaveText('')
    await page.clock.resume()
  }

  for (const { html, of, inView } of FORMS) {
    await openCarousel(page, html)
    await stop()
    const carousel = page.locator('.carousel')
    const { back, forward } = buttonsOf(carousel)
    const label = await labelOf(carousel)
    await expect(back).toHaveAttribute('aria-disabled', 'true')
    // Screen readers say the same words again only if the line was empty in between.
    for (const time of ['first', 'second', 'third']) {
      if (time !== 'first') await page.clock.runFor(1500)
      // Playwright takes a button with this attribute for one that nobody can press.
      await back.click({ force: true })
      await expect(status, `at the ${time} press`).toHaveText('')
      await page.clock.runFor(150)
      await expect(status, `after the ${time} press`).toHaveText(numberAt(label, 1, of, inView))
    }
    // A step right after such a press says its own words, and nothing old comes after them.
    await back.click({ force: true })
    await forward.click()
    await page.clock.runFor(150)
    await expect(status).toHaveText(await wordsOf(carousel, 1 + inView, of))
    await page.clock.runFor(5100)
    await expect(status).toHaveText('')
    await page.clock.resume()
  }
}

/**
 * The content in front stays there when somebody turns a phone or makes the window a little narrower, also where another
 * number of Cards has room then. Firefox let the list glide by itself, with `scroll-behavior: smooth`, and it stopped
 * between two pictures. No number counts beyond the end, not even for a moment. A Card with the focus stays in view when
 * fewer have room than before.
 */
export async function checkTurn(page: Page): Promise<void> {
  for (const { what, html, of } of FORMS) {
    const inView = (width: number) => (what !== 'Cards' || width < 700 ? 1 : width < 1100 ? 2 : 3)
    await page.setViewportSize({ width: 844, height: 390 })
    // The list as wide as the window allows, and another script that looks at the page as soon as the window changes, as
    // many do: then a browser moves the list before the observer of the Carousel hears of the new width.
    await openCarousel(page, html, { widest: 2000 })
    const carousel = page.locator('.carousel')
    await page.evaluate(() => addEventListener('resize', () => document.body.scrollHeight))
    const { forward } = buttonsOf(carousel)
    for (const at of [2, 3, 4, 5]) {
      await forward.click()
      await untilAt(carousel, at, of, inView(844))
    }
    // Where the list stands from the moment on in which it has its new width.
    const places = await listOf(carousel).evaluateHandle((list) => {
      const found: number[] = []
      new ResizeObserver(() => found.splice(0, found.length, list.scrollLeft)).observe(list)
      list.addEventListener('scroll', () => found.push(list.scrollLeft))
      return found
    })
    for (const [width, height] of [
      [390, 844],
      [844, 390],
      [390, 800],
      [844, 800],
      [1600, 900],
      [320, 800],
    ]) {
      await page.setViewportSize({ width, height })
      // Long enough for a browser that brings the list to another place late.
      await page.waitForTimeout(500)
      await untilAt(carousel, 5, of, inView(width))
      const [first, ...later] = await places.jsonValue()
      const farthest = Math.max(0, ...later.map((place) => Math.abs(place - first)))
      expect(farthest, `${what}: px that the list moves at ${width} px`).toBeLessThan(2)
    }
  }
  // Near the end more Cards can show than follow: then the last ones do.
  await page.setViewportSize({ width: 390, height: 844 })
  await openCarousel(page, withCards(5), { widest: 2000 })
  const carousel = page.locator('.carousel')
  await listOf(carousel).focus()
  await page.keyboard.press('End')
  await untilAt(carousel, 5, 5)
  const numbers = await carousel.locator('.carousel-count').evaluateHandle((count) => {
    const found: string[] = []
    new MutationObserver(() => found.push(count.textContent.trim())).observe(count, {
      childList: true,
      characterData: true,
      subtree: true,
    })
    return found
  })
  await page.setViewportSize({ width: 1600, height: 900 })
  await untilAt(carousel, 3, 5, 3)
  // Safari lets a finger pull a list further than it goes. Here only its place says so.
  await listOf(carousel).evaluate(async (list) => {
    const beyond = list.scrollLeft + list.clientWidth
    Object.defineProperty(list, 'scrollLeft', { configurable: true, get: () => beyond })
    list.dispatchEvent(new Event('scroll'))
    // The script looks once more when the list has rested for a moment.
    await new Promise((resolve) => setTimeout(resolve, 500))
    Reflect.deleteProperty(list, 'scrollLeft')
  })
  expect(await numbers.jsonValue(), 'no number beyond the end').toEqual(['3 bis 5 von 5'])

  for (const number of [1, 2, 3]) {
    await page.setViewportSize({ width: 1600, height: 900 })
    await openCarousel(page, withCards(5), { widest: 2000 })
    await untilAt(carousel, 1, 5, 3)
    const link = carousel.getByRole('link', { name: `Termin ${number}` })
    await link.focus()
    for (const [width, at, inView] of [
      [844, Math.max(1, number - 1), 2],
      [390, number, 1],
      [844, Math.min(number, 4), 2],
    ]) {
      await page.setViewportSize({ width, height: 800 })
      await untilAt(carousel, at, 5, inView)
      await expect(link, `the focus on Card ${number} at ${width} px`).toBeFocused()
      await expect(link).toBeInViewport({ ratio: 1 })
    }
  }
}

/**
 * A list comes to rest in the very moment in which it gets another width, as under a finger that turns the phone. A
 * browser has moved it by then, and the script does not know yet that it has another width.
 */
export async function checkRestWhileTurning(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1600, height: 900 })
  for (const { what, html, from, to, at, then, inView } of [
    { what: 'pictures', html: withSlides(5), from: 700, to: 350, at: 4, then: 4, inView: 1 },
    { what: 'Cards', html: withCards(5), from: 350, to: 1500, at: 5, then: 3, inView: 3 },
  ]) {
    await openCarousel(page, html, { widest: from })
    const carousel = page.locator('.carousel')
    await listOf(carousel).focus()
    await page.keyboard.press('End')
    await untilAt(carousel, 5, 5)
    if (at === 4) {
      await buttonsOf(carousel).back.click()
      await untilAt(carousel, 4, 5)
    }
    const numbers = await listOf(carousel).evaluate(async (list, width) => {
      const found: string[] = []
      const count = list.closest('.carousel')!.querySelector('.carousel-count')!
      new MutationObserver(() => found.push(count.textContent.trim())).observe(count, {
        childList: true,
        characterData: true,
        subtree: true,
      })
      // What the script does once the list has rested for 200 ms happens here right after the new width.
      const later = window.setTimeout
      const rests: (() => void)[] = []
      window.setTimeout = ((answer: () => void, time: number) => {
        if (time === 200) rests.push(answer)
        return later(answer, time)
      }) as typeof window.setTimeout
      list.dispatchEvent(new Event('scroll'))
      window.setTimeout = later
      const room = list.closest('.carousel')!.parentElement!
      room.style.maxInlineSize = `${width}px`
      for (const rest of rests) rest()
      await new Promise((resolve) => setTimeout(resolve, 600))
      return rests.length ? found : ['the script has not waited for the list']
    }, to)
    await untilAt(carousel, then, 5, inView)
    const last = numberAt('Termin', then, 5, inView)
    expect(numbers, `${what}: no number of another content`).toEqual(at === then ? [] : [last])
  }
}

/** How far the edges of the list are from a link in it, beyond the room that its focus ring takes. */
const roomForRing = (link: Locator) =>
  link.evaluate((element) => {
    const halo = Number.parseFloat(getComputedStyle(element).getPropertyValue('--dbf-focus-halo'))
    const area = element.closest('.carousel-list')!.getBoundingClientRect()
    const { left, right, bottom } = element.getBoundingClientRect()
    return Math.min(left - area.left, area.right - right, area.bottom - bottom) - halo
  })

/** The Tab key brings a link of a caption or of a Card into view, with its whole focus ring, and the number follows. */
export async function checkLinksInCaptions(page: Page): Promise<void> {
  const caption = (slide: number) =>
    slide % 2 ? `<a href="/">Mehr zu Bild ${slide}</a>` : `Bild ${slide}`
  for (const look of [{}, { isBeside: true }, { hasWords: true }]) {
    await openCarousel(page, withSlides(4, look, caption))
    const carousel = page.locator('.carousel')
    await listOf(carousel).focus()
    for (const slide of [1, 3]) {
      await page.keyboard.press(tabKey(page))
      const link = carousel.getByRole('link', { name: `Mehr zu Bild ${slide}` })
      await expect(link).toBeFocused()
      await untilAt(carousel, slide, 4)
      expect(await roomForRing(link), `room for the ring of link ${slide}`).toBeGreaterThan(-0.6)
    }
  }
  // Browsers choose which of two Cards stands in front then. Whichever it is, everything says the same.
  await openCarousel(page, withCards(7))
  const carousel = page.locator('.carousel')
  await listOf(carousel).focus()
  for (const number of range(1, 7)) {
    await page.keyboard.press(tabKey(page))
    const link = carousel.getByRole('link', { name: `Termin ${number}` })
    await expect(link).toBeFocused()
    await expect
      .poll(async () => {
        const { whole, count, filled } = await read(carousel)
        const [first] = whole
        const isRight =
          whole.includes(number) &&
          count === numberAt('Termin', first, 7, 2) &&
          filled.join() === whole.join()
        return isRight || JSON.stringify({ whole, count, filled })
      }, `Card ${number}`)
      .toBe(true)
    expect(await roomForRing(link), `room for the ring of Card ${number}`).toBeGreaterThan(-0.6)
  }
}

/** Where the first picture stands, how wide the list is, and how much of it the next picture takes at its edge. */
const edges = (carousel: Locator) =>
  carousel.evaluate((element) => {
    const list = element.querySelector('.carousel-list')!.getBoundingClientRect()
    const [first, next] = [...element.querySelectorAll('img')].map((image) =>
      image.getBoundingClientRect(),
    )
    const isRtl = next.left < first.left
    const strip = isRtl ? [list.left, next.right] : [next.left, list.right]
    return {
      width: first.width,
      height: first.height,
      share: (strip[1] - strip[0]) / list.width,
      // Three points in the middle of what shows of the next picture.
      points: [0.25, 0.5, 0.75].map((part) => ({
        x: (strip[0] + strip[1]) / 2,
        y: next.top + part * next.height,
      })),
    }
  })

/**
 * With words on the buttons the next picture shows at the edge of the list in every window, never an empty surface: where
 * a picture would be too high for the window, the whole list gets narrower. In the other forms the picture alone does. A
 * picture with another format shows whole, from the start of its place on.
 */
export async function checkFormats(page: Page): Promise<void> {
  const carousel = page.locator('.carousel')
  const words = { hasWords: true }
  const showsNext = async (what: string) => {
    const { share, points } = await edges(carousel)
    expect(share, `${what}: what shows of the next picture`).toBeCloseTo(0.1, 2)
    expect(await shownAt(page, points), `${what}: its color at the edge`).toEqual(
      Array(3).fill(COLORS[1]),
    )
  }
  for (const [width, height] of [
    [1280, 800],
    [844, 390],
    [390, 844],
  ])
    for (const [wide, high] of [
      [1280, 720],
      [1000, 1000],
      [900, 1600],
    ])
      for (const look of [words, {}, { isBeside: true }]) {
        await page.setViewportSize({ width, height })
        await openCarousel(page, withFormats(look, ...Array(3).fill([wide, high])))
        const what = `pictures of ${wide} × ${high} px in a window of ${width} × ${height} px`
        const picture = await edges(carousel)
        expect(picture.height, `${what}: their height`).toBeLessThanOrEqual(0.7 * height + 1)
        expect(picture.width / picture.height, `${what}: their format`).toBeCloseTo(wide / high, 1)
        if (look === words) await showsNext(what)
        else expect(picture.share, `${what}: nothing of the next one`).toBeLessThanOrEqual(0)
      }
  await page.setViewportSize({ width: 1280, height: 800 })
  for (const direction of ['ltr', 'rtl']) {
    const inDirection = (html: string) => `<div dir="${direction}">${html}</div>`
    await openCarousel(page, inDirection(withFormats(words, [1280, 720], [900, 1600], [1280, 720])))
    await showsNext(`an upright picture between two others, ${direction}`)
    await openCarousel(page, inDirection(withFormats(words, [900, 1600], [1280, 720], [900, 1600])))
    await showsNext(`a wide picture between two upright ones, ${direction}`)
  }
}

/**
 * Nothing below moves when the script begins: the controls have their room before, and nobody sees them. Nobody hears
 * the number either, which would stay wrong while somebody scrolls. Upright pictures have their format in the HTML for
 * that, as the page says.
 */
export async function checkRoomForControls(page: Page): Promise<void> {
  const upright = withFormats({}, [900, 1600], [900, 1600]).replace(
    'class="carousel"',
    'class="carousel" style="--dbf-carousel-format: 9 / 16"',
  )
  for (const [html, width, height] of [
    [CAROUSEL, 1280, 720],
    [CAROUSEL, 844, 390],
    [CAROUSEL, 390, 844],
    [CAROUSEL_WITH_WORDS, 1280, 720],
    [CAROUSEL_WITH_WORDS, 844, 390],
    [withSlides(5, { isBeside: true }), 1280, 720],
    [withCards(5), 1280, 720],
    [withCards(5), 390, 844],
    [withFormats({}, [1000, 1000], [1000, 1000]), 1280, 800],
    [upright, 1280, 720],
    [withFormats({ hasWords: true }, [900, 1600], [900, 1600]), 1280, 720],
  ] as const) {
    await page.setViewportSize({ width, height })
    await openCarousel(page, html, { hasScript: false })
    const after = page.locator('.after')
    const { back } = buttonsOf(page.locator('.carousel'))
    const count = page.locator('.carousel-count')
    await expect(back).toBeHidden()
    await expect(count).toHaveCSS('visibility', 'hidden')
    const before = (await after.boundingBox())!
    await addScript(page)
    await expect(back).toBeVisible()
    await expect(count).toHaveCSS('visibility', 'visible')
    const { y } = (await after.boundingBox())!
    // The height of a picture between two pixels rounds to one side or to the other.
    expect(Math.abs(y - before.y), `px that the text below moves at ${width} px`).toBeLessThan(1)
  }
}

/** Where scripts run and that of the Carousel does not arrive, the bar of the list shows after three seconds. */
export async function checkBarWithoutScript(page: Page): Promise<void> {
  // Playwright hides all bars in Firefox by a style of its own.
  if (page.context().browser()!.browserType().name() === 'firefox') return
  const list = page.locator('.carousel-list')
  /** The bar at this time after the list has appeared, or now where nothing waits for it. */
  const barAt = (time: number) =>
    list.evaluate((element, time) => {
      for (const animation of element.getAnimations()) animation.currentTime = time
      return getComputedStyle(element).scrollbarWidth
    }, time)
  for (const { what, html } of FORMS) {
    await openCarousel(page, html, { hasScript: false })
    expect([await barAt(2900), await barAt(3100)], what).toEqual(['none', 'auto'])
    await addScript(page)
    expect([await barAt(2900), await barAt(3100)], `${what}, with the script`).toEqual([
      'none',
      'none',
    ])
  }
}

/** Without JavaScript the controls and the number are missing, and the list moves by touch, by its bar and by keys. */
export async function checkCarouselWithoutJavaScript(
  browser: Browser,
  baseURL?: string,
): Promise<void> {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false })
  const page = await context.newPage()
  for (const html of [CAROUSEL, CAROUSEL_WITH_WORDS, withCards(5)]) {
    await openCarousel(page, html)
    const list = page.locator('.carousel-list')
    const shown = () =>
      list.evaluate((element) => {
        const area = element.getBoundingClientRect()
        return [...element.children].findIndex((item) => {
          const { left, right } = item.getBoundingClientRect()
          return left > area.left - 1 && right < area.right + 1
        })
      })
    await expect(page.locator('.carousel-controls')).toHaveCSS('display', 'none')
    await expect(page.locator('.carousel-count')).toBeHidden()
    // Playwright hides all bars in Firefox by a style of its own.
    if (browser.browserType().name() !== 'firefox')
      await expect(list).toHaveCSS('scrollbar-width', 'auto')
    await page.keyboard.press(tabKey(page))
    await expect(list).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect.poll(shown).toBe(1)
  }
  await context.close()
}

/** The list glides, unless people have asked their device for less motion: then the next content is there at once. */
export async function checkGliding(page: Page): Promise<void> {
  for (const isCalm of [false, true]) {
    await page.emulateMedia({ reducedMotion: isCalm ? 'reduce' : 'no-preference' })
    await forEveryForm(page, async (carousel, { of, inView }) => {
      const atOnce = await carousel.evaluate((element) => {
        const list = element.querySelector('.carousel-list')!
        element.querySelector<HTMLElement>('.carousel-controls button:last-child')!.click()
        return Math.round(list.scrollLeft) > 0
      })
      expect(atOnce, isCalm ? 'with less motion' : 'with the usual motion').toBe(isCalm)
      await untilAt(carousel, 2, of, inView)
    })
  }
}

/** On paper all contents stand in two columns, pictures as high as their format wants them, without the controls. */
export async function checkCarouselOnPaper(page: Page): Promise<void> {
  const caption = (slide: number) => `Bild ${slide}`
  for (const [what, html] of [
    ['arrows and dots', withSlides(4, {}, caption)],
    ['arrows beside', withSlides(4, { isBeside: true }, caption)],
    ['words', withSlides(4, { hasWords: true }, caption)],
    ['Cards', withCards(4)],
  ]) {
    await page.emulateMedia({ media: 'screen' })
    // A window as low as this one would make them narrower on a screen.
    await page.setViewportSize({ width: 718, height: 200 })
    await openCarousel(page, html)
    await buttonsOf(page.locator('.carousel')).forward.click()
    await untilAt(page.locator('.carousel'), 2, 4)
    await page.emulateMedia({ media: 'print' })
    await expect(page.locator('.carousel-controls'), what).toBeHidden()
    const items = await page.locator('.carousel-item').evaluateAll((elements) =>
      elements.map((element) => {
        const { left, right, top } = element.getBoundingClientRect()
        const picture = element.querySelector('img')?.getBoundingClientRect()
        const { breakInside } = getComputedStyle(element)
        return { left, right, top, picture, breakInside }
      }),
    )
    const [one, two, three, four] = items
    expect([two.top, four.top], `${what}: side by side`).toEqual([one.top, three.top])
    expect([three.left, four.left], `${what}: below each other`).toEqual([one.left, two.left])
    expect(one.left).toBeGreaterThanOrEqual(0)
    expect(two.left - one.right, `${what}: px between two columns`).toBeCloseTo(24, 0)
    expect(two.right).toBeLessThanOrEqual(718)
    const text = await page.locator('.after').evaluate((element) => element.clientWidth)
    expect(two.right - one.left, `${what}: as wide as the text`).toBeCloseTo(text, 0)
    for (const { left, right, picture, breakInside } of items) {
      if (picture) {
        expect(picture.width, `${what}: as wide as its column`).toBeCloseTo(right - left, 0)
        expect(picture.width / picture.height, `${what}: its format`).toBeCloseTo(16 / 9, 1)
      }
      expect(breakInside, 'what belongs together stays together').toBe('avoid')
    }
  }
}
