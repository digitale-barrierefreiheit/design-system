/**
 * Carousel as a component (docs/komponenten/carousel.md, D-107).
 *
 * What has to work in every engine stands in carousel.ts – steps, quick clicks, held keys, arrow keys, Home and End, a
 * phone that somebody turns, pictures of every format, links in captions, no JavaScript, less motion and paper – and in
 * carousel-looks.ts: where arrows and dots stand, and how many Cards show. Here stand what assistive technology gets, the
 * stops of the Tab key, the names of the arrows, a page that somebody has enlarged with two fingers, what shows of the
 * next picture beside buttons with words, a low window, colors, pictures that load late, printing, and the pictures of
 * the page beside the real thing.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { nameSign } from './above-page'
import { accessibleElements } from './accessibility-tree'
import {
  buttonsOf,
  CAROUSEL,
  CAROUSEL_WITH_WORDS,
  checkArrowKeys,
  checkBarWithoutScript,
  checkByHand,
  checkCarouselHeldKeys,
  checkCarouselOnPaper,
  checkCarouselSteps,
  checkCarouselWithoutJavaScript,
  checkFormats,
  checkGliding,
  checkHomeAndEnd,
  checkPressAfterRest,
  checkKeysElsewhere,
  checkLinksInCaptions,
  checkQuickClicks,
  checkRoomForControls,
  checkSaidPicture,
  checkRestWhileTurning,
  checkTurn,
  listOf,
  openCarousel,
  openExample,
  read,
  untilAt,
  withCards,
  withSlides,
} from './carousel'
import {
  checkArrowPlaces,
  checkArrowRing,
  checkArrowsBeside,
  checkCardsInView,
  checkCardsWhole,
  checkDots,
  checkLargeCarousel,
  checkRingBesideCards,
} from './carousel-looks'
import { computed, luminance, ratio, shownAt } from './contrast'
import { comparePhones } from './phone-picture'
import { setTextSize } from './reader-settings'
import { pictures } from './samples'

test('a click leads one content on, and the controls stay where they are', ({ page }) =>
  checkCarouselSteps(page))

test('three quick clicks lead three contents on', ({ page }) => checkQuickClicks(page))

test('a held key leads one content on', ({ page }) => checkCarouselHeldKeys(page))

test('the arrow keys move the list, also from right to left', ({ page }) => checkArrowKeys(page))

test('a press counts from the content before it, also just after the list has come to rest', ({
  page,
}) => checkPressAfterRest(page))

test('Home and End lead to the first and to the last content at once', ({ page }) =>
  checkHomeAndEnd(page))

test('keys elsewhere and together with others stay those of the browser', ({ page }) =>
  checkKeysElsewhere(page))

test('dots and number follow whoever moves the list by hand', ({ page }) => checkByHand(page))

test('screen readers hear number and picture or title after a click', ({ page }) =>
  checkSaidPicture(page))

test('the content in front stays when somebody turns a phone', ({ page }) => checkTurn(page))

test('a list that comes to rest while the phone turns keeps its content', ({ page }) =>
  checkRestWhileTurning(page))

test('pictures keep their format in every window, and beside words the next one shows', ({
  page,
}) => checkFormats(page))

test('the Tab key brings a link of a caption or a Card into view', ({ page }) =>
  checkLinksInCaptions(page))

test('the controls have their room before the script runs', ({ page }) =>
  checkRoomForControls(page))

test('the bar of the list shows where the script never arrives', ({ page }) =>
  checkBarWithoutScript(page))

test('without JavaScript the list moves by itself', ({ browser, baseURL }) =>
  checkCarouselWithoutJavaScript(browser, baseURL))

test('the list glides, and with less motion the content is there at once', ({ page }) =>
  checkGliding(page))

test('paper shows all contents in two columns', ({ page }) => checkCarouselOnPaper(page))

test('the arrows stand on the picture, or below it in a narrow Carousel, with the dots', ({
  page,
}) => checkArrowPlaces(page))

test('arrows beside the pictures cover nothing of them', ({ page }) => checkArrowsBeside(page))

test('one, two or three Cards show, and three that fit need no arrows', ({ page }) =>
  checkCardsInView(page))

test('the focus ring of a list of Cards is clear of both arrows', ({ page }) =>
  checkRingBesideCards(page))

test('in a contrast theme the focus ring of an arrow shows on every picture', ({ page }) =>
  checkArrowRing(page))

test('a Card has room for its shadow and is a target as a whole', ({ page }) =>
  checkCardsWhole(page))

test('with text of 200 % arrows, dots and words stay whole', ({ page }) => checkLargeCarousel(page))

for (const { form, html, contents, buttons } of [
  {
    form: 'pictures',
    html: CAROUSEL,
    contents: [
      ['image', 'Acht Menschen an einem runden Tisch'],
      ['image', 'Eine Hand zeigt auf einen Tag im Kalender'],
      ['image', 'Ein Smartphone liest einen Text vor'],
    ],
    buttons: [
      ['group', 'Zeichnungen für unsere Website'],
      ['button', 'Vorige Zeichnung', 'Zeichnung 1 von 3'],
      ['button', 'Nächste Zeichnung'],
    ],
  },
  {
    form: 'slides beside buttons with words',
    html: CAROUSEL_WITH_WORDS,
    contents: [
      ['image', 'Inklusion beginnt online'],
      ['image', 'Zu blasse Schrift können viele nicht lesen'],
      ['image', 'Ein guter Link sagt, wohin er führt'],
    ],
    buttons: [
      ['group', 'Folien des Vortrags'],
      ['button', 'Vorige Folie', 'Folie 1 von 3'],
      ['button', 'Nächste Folie'],
    ],
  },
  {
    form: 'Cards',
    html: withCards(3),
    contents: [
      ['link', 'Termin 1'],
      ['link', 'Termin 2'],
      ['link', 'Termin 3'],
    ],
    buttons: [
      ['group', 'Zeichnungen für unsere Website'],
      ['button', 'Voriger Termin', '1 bis 2 von 3'],
      ['button', 'Nächster Termin'],
    ],
  },
])
  test(`assistive technology gets a named group, a list with all ${form} and two buttons`, async ({
    page,
  }) => {
    await openCarousel(page, html)
    const elements = await accessibleElements(
      page,
      '.carousel, .carousel-list, .carousel-item, .carousel img, .carousel a, .carousel button, .carousel-dots, .carousel-dots > *, .carousel [role="status"]',
    )
    // The dots only show what the number says, so they and their row are left out.
    const isPictureOnly = ({ role }: { role: string }) => role === 'none'
    const row = html.includes('carousel-dots') ? 4 : 0
    expect(elements.filter(isPictureOnly)).toHaveLength(row)
    const said = elements.filter((element) => !isPictureOnly(element))
    const [group, back, forward] = buttons
    expect(said.map(({ role, name, description }) => [role, name, description])).toEqual(
      [
        group,
        ['list'],
        ...contents.flatMap((content) => [['listitem'], content]),
        back,
        forward,
        ['status'],
      ].map(([role, name = '', description = '']) => [role, name, description]),
    )
    const states = said.map(({ state }) => state('disabled'))
    expect(states.slice(-3, -1)).toEqual(['true', 'false'])
  })

test('the Tab key stops at the list, at links and at both buttons, also at a gray one', async ({
  page,
}) => {
  /** Where the Tab key stops from the start of the page on, until it has passed the Carousel. */
  const readStops = async () => {
    const stops: string[] = []
    for (;;) {
      await page.keyboard.press('Tab')
      const stop = await page.evaluate(() => {
        const element = document.activeElement!
        if (!element.closest('.carousel')) return
        return element.matches('.carousel-list') ? 'Liste' : element.textContent.trim()
      })
      if (!stop) return stops
      stops.push(stop)
    }
  }
  const behind = '<p><a href="/">Weiter unten</a></p>'
  await openCarousel(page, CAROUSEL + behind)
  expect(await readStops()).toEqual(['Liste', 'Vorige Zeichnung', 'Nächste Zeichnung'])
  await openCarousel(page, withCards(3) + behind)
  const cards = ['Termin 1', 'Termin 2', 'Termin 3']
  expect(await readStops()).toEqual(['Liste', ...cards, 'Voriger Termin', 'Nächster Termin'])
  // Three Cards that all show: nothing scrolls, and nothing leads on.
  await openCarousel(page, withCards(3) + behind, { widest: 1200 })
  expect(await readStops()).toEqual(cards)
})

test('the names of the arrows show under a pointer and with the focus', async ({ page }) => {
  const { back, forward } = buttonsOf(await openExample(page, 'pictures'))
  await forward.hover()
  await expect(nameSign(page)).toHaveText('Nächste Zeichnung')
  await forward.click()
  await back.focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await expect(nameSign(page)).toHaveText('Vorige Zeichnung')
})

test('nothing moves while the page prints', async ({ page }) => {
  for (const [html, of, inView] of [
    [withSlides(5), 5, 1],
    [withSlides(5, { hasWords: true }), 5, 1],
    [withCards(5), 5, 2],
  ] as const) {
    await openCarousel(page, html)
    const carousel = page.locator('.carousel')
    for (const at of [2, 3]) {
      await buttonsOf(carousel).forward.click()
      await untilAt(carousel, at, of, inView)
    }
    const before = await read(carousel)
    await page.pdf({ format: 'A4' })
    // Longer than the script waits until the list rests.
    await page.waitForTimeout(400)
    expect(await read(carousel)).toEqual(before)
    await buttonsOf(carousel).forward.click()
    await untilAt(carousel, 4, of, inView)
  }
})

/**
 * A phone on which somebody enlarges the page three times with two fingers and then moves one finger over a slide.
 * Before, the list took that finger for itself and sprang back to the start of its slide.
 */
test('one finger moves the view, and not the list, once somebody has enlarged the page', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  })
  const page = await context.newPage()
  const device = await context.newCDPSession(page)
  /** Where the view and the list stand, and where a finger meets the middle of the slide in the view. */
  const look = (carousel: Locator) =>
    carousel.evaluate((element) => {
      const list = element.querySelector('.carousel-list')!
      const { top, height } = list.getBoundingClientRect()
      const { offsetLeft, offsetTop, width } = visualViewport!
      return {
        view: Math.round(offsetLeft),
        list: Math.round(list.scrollLeft),
        middle: { x: width / 2, y: top + height / 2 - offsetTop },
      }
    })
  /** Moves one finger over the slide to the left, lifts it, and waits until nothing moves any more. */
  const moveFinger = async (carousel: Locator, way: number) => {
    const { x, y } = (await look(carousel)).middle
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', at?: number) =>
      device.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: at === undefined ? [] : [{ x: at, y, id: 1 }],
      })
    await touch('touchStart', x + way / 2)
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', x + way / 2 - (way * step) / 10)
      await page.waitForTimeout(15)
    }
    await page.waitForTimeout(150)
    const down = await look(carousel)
    await touch('touchEnd')
    await page.waitForTimeout(1000)
    return { down, up: await look(carousel) }
  }
  const setting = '<meta name="viewport" content="width=device-width, initial-scale=1">'
  const ownPage = async (hasWords: boolean) => {
    const html = `${withSlides(5, { hasWords })}<div style="height: 1500px"></div>`
    await openCarousel(page, html, { setting })
    return page.locator('.carousel')
  }
  for (const open of [() => ownPage(false), () => ownPage(true)]) {
    const carousel = await open()
    const { forward } = buttonsOf(carousel)
    await forward.click()
    await untilAt(carousel, 2, 5)
    // Until the list rests.
    await expect
      .poll(() =>
        carousel.evaluate((element) => {
          const [list, second] = ['.carousel-list', '.carousel-item:nth-child(2)'].map(
            (part) => element.querySelector(part)!.getBoundingClientRect().left,
          )
          return Math.abs(second - list)
        }),
      )
      .toBeLessThan(1)
    await carousel.evaluate((element) => {
      scrollTo({ top: element.getBoundingClientRect().top + scrollY - 6, behavior: 'instant' })
    })
    await device.send('Emulation.setPageScaleFactor', { pageScaleFactor: 3 })
    await expect(carousel).toHaveAttribute('data-enlarged', '')
    const before = await look(carousel)
    for (const time of ['first', 'second']) {
      const from = await look(carousel)
      const { down, up } = await moveFinger(carousel, 60)
      expect(down.view - from.view, `px that the ${time} finger moves the view`).toBeGreaterThan(30)
      expect(Math.abs(up.view - down.view), 'px that it springs back').toBeLessThan(10)
      expect(up.list, 'the list stays').toBe(before.list)
    }
    await forward.evaluate((button: HTMLElement) => button.click())
    await untilAt(carousel, 3, 5)
    await device.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
    await expect(carousel).not.toHaveAttribute('data-enlarged')
    // As a hand does, a moment later and with room to spare: the next picture is 315 or 357 px away and comes from half of
    // that on, and the first 15 px of a finger do not count.
    await page.waitForTimeout(300)
    await moveFinger(carousel, 280)
    await untilAt(carousel, 4, 5)
  }
  await context.close()
})

/** What the list shows of its second picture beside words, and where the buttons and the number stand. */
const layout = (page: Page) =>
  page.locator('.carousel').evaluate((element) => {
    const box = (selector: string) => element.querySelector(selector)!.getBoundingClientRect()
    const list = box('.carousel-list')
    const controls = [...element.querySelectorAll('.carousel-controls button, .carousel-dots')].map(
      (part) => part.getBoundingClientRect(),
    )
    const [back, forward] = [controls[0], controls.at(-1)!]
    return {
      next: list.right - box('.carousel-item:nth-child(2)').left,
      areSideBySide: back.top === forward.top,
      heights: [back.height, forward.height],
      bottom: Math.max(...controls.map(({ bottom }) => bottom)) - list.top,
      picture: box('img').height,
      runsOut: document.documentElement.scrollWidth > innerWidth,
    }
  })

for (const textSize of [16, 32])
  test(`at ${textSize === 16 ? 100 : 200} % text the next picture shows beside words at every width`, async ({
    page,
  }) => {
    await setTextSize(page, textSize)
    await openCarousel(page, withSlides(4, { hasWords: true }))
    for (const width of [320, 344, 360, 390, 430, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 })
      const { next, areSideBySide, heights, runsOut } = await layout(page)
      expect(next, `the next picture at ${width} px`).toBeGreaterThanOrEqual(27)
      expect(runsOut, `the page scrolls sideways at ${width} px`).toBe(false)
      for (const height of heights) expect(height).toBeGreaterThanOrEqual(44)
      if (textSize === 16) expect(areSideBySide, `buttons at ${width} px`).toBe(width >= 344)
    }
  })

test('in a low window a picture and its controls stand in view together', async ({ page }) => {
  for (const [width, height] of [
    [1280, 600],
    [844, 390],
  ])
    for (const look of [{}, { isBeside: true }, { hasWords: true }]) {
      await page.setViewportSize({ width, height })
      await openCarousel(page, withSlides(4, look))
      const { picture, bottom } = await layout(page)
      expect(picture).toBeLessThanOrEqual(0.7 * height + 1)
      expect(bottom, `list and controls at ${height} px`).toBeLessThanOrEqual(height)
    }
})

/** For every picture of a Carousel whether its file has arrived. */
const arrived = (page: Page, which = '.carousel img') =>
  page
    .locator(which)
    .evaluateAll((images) =>
      (images as HTMLImageElement[]).map((image) => image.complete && image.naturalWidth > 0),
    )

test('the next pictures have loaded before they come into view', async ({ page }) => {
  const html = withSlides(9).replaceAll('height="720">', 'height="720" loading="lazy">')
  await openCarousel(page, html)
  for (const at of [1, 2, 3, 4]) {
    await untilAt(page.locator('.carousel'), at, 9)
    await expect
      .poll(async () => (await arrived(page)).slice(0, at + 1), `pictures at step ${at}`)
      .not.toContain(false)
    await buttonsOf(page.locator('.carousel')).forward.click()
  }
})

test('the examples load their first two pictures at once and the others when they are needed', async ({
  page,
}) => {
  for (const [example, others] of [
    ['pictures', 3],
    ['slides', 11],
  ] as const) {
    const images = (await openExample(page, example)).getByRole('img')
    expect(
      await images.evaluateAll((all) => all.map((image) => image.getAttribute('loading'))),
    ).toEqual([null, null, ...Array(others).fill('lazy')])
  }
})

for (const colorScheme of ['light', 'dark'] as const)
  test(`arrows and dots have the contrasts of the page in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    const isLight = colorScheme === 'light'
    for (const [html, surface, onFrame, onSelected, onArrow] of [
      [withSlides(5), 'body', ...(isLight ? [5.1, 7.7, 7.7] : [6.6, 9.4, 9.4])],
      [
        `<div class="band band-calm"><div class="section">${withSlides(5)}</div></div>`,
        '.band',
        // The words of a button are darker there, and an arrow takes their color.
        ...(isLight ? [4.5, 6.9, 9.6] : [5.3, 7.6, 7.6]),
      ],
    ] as [string, string, number, number, number][]) {
      await openCarousel(page, html)
      const carousel = page.locator('.carousel')
      // By a key: a button takes a moment to its usual color once the pointer has left it.
      await listOf(carousel).focus()
      await page.keyboard.press('ArrowRight')
      await untilAt(carousel, 2, 5)
      const colors = await page.evaluate((surface) => {
        const styles = (selector: string) => getComputedStyle(document.querySelector(selector)!)
        return [
          styles('.carousel-dots > :not([data-in-view])').borderTopColor,
          styles('.carousel-dots > [data-in-view]').borderTopColor,
          styles('.carousel-controls button:last-child').borderTopColor,
          styles('.carousel-controls button:last-child').color,
          styles('.carousel-controls button:last-child').backgroundColor,
          styles(surface).backgroundColor,
        ]
      }, surface)
      const [dot, filled, frame, arrow, button, ground] = (await computed(page, colors)).map(
        luminance,
      )
      expect(ratio(dot, ground), `an empty dot on ${surface}`).toBeCloseTo(onFrame, 1)
      expect(ratio(filled, ground), `a filled dot on ${surface}`).toBeCloseTo(onSelected, 1)
      // Whatever lies behind an arrow, it stands on a surface of its own, in the color around the picture.
      expect(button, 'the surface of an arrow').toBe(ground)
      expect(ratio(frame, button), 'the frame of an arrow').toBeCloseTo(onFrame, 1)
      expect(ratio(arrow, button), 'an arrow').toBeCloseTo(onArrow, 1)
    }
  })

test('the dot of the picture in view is a filled circle in every mode, and the others are empty', ({
  page,
}) => checkDots(page))

test('the dot of the picture in view is filled on paper too', async ({ page }) => {
  // Printers leave backgrounds out, so a border higher than the dot fills it. It takes the color of text there, because
  // that of buttons is white on paper.
  await page.emulateMedia({ media: 'print' })
  await page.goto('/komponenten/carousel')
  const drawn = await page
    .locator('.example-stage[inert] .carousel-dots > [data-in-view]')
    .evaluateAll((dots) =>
      dots.map((dot) => {
        const { borderTopWidth, borderTopColor } = getComputedStyle(dot, '::before')
        return {
          share: Number.parseFloat(borderTopWidth) / dot.offsetHeight,
          color: borderTopColor,
        }
      }),
    )
  const [text] = await computed(page, ['var(--dbf-color-role-text)'])
  expect(drawn.length).toBeGreaterThan(5)
  for (const { share, color } of drawn) {
    // In a picture that is scaled down, browsers round the border to whole pixels.
    expect(share).toBeGreaterThan(0.9)
    expect(color).toBe(text)
  }
})

test('nothing of a picture shines through an arrow, also through a gray one', async ({ page }) => {
  for (const settings of [
    { colorScheme: 'light' },
    { colorScheme: 'dark' },
    { colorScheme: 'light', forcedColors: 'active' },
  ] as const) {
    await page.emulateMedia({ forcedColors: 'none', ...settings })
    await openCarousel(page, withSlides(5))
    const carousel = page.locator('.carousel')
    // On a dark slide and on a white one, 9 px inside the edge: between the frame and the arrow.
    const seen: string[][] = []
    for (const at of [1, 2]) {
      await untilAt(carousel, at, 5)
      const boxes = [buttonsOf(carousel).back, buttonsOf(carousel).forward].map((arrow) =>
        arrow.boundingBox(),
      )
      const points = (await Promise.all(boxes)).map((box) => ({ x: box!.x + 24, y: box!.y + 9 }))
      // An arrow takes a moment to its new color, also when the script has just made it gray.
      await page.evaluate(() =>
        Promise.all(document.getAnimations().map(({ finished }) => finished)),
      )
      seen.push(await shownAt(page, points))
      await buttonsOf(carousel).forward.click()
      await page.mouse.move(0, 0)
    }
    const [[gray, available], [back, forward]] = seen
    expect(forward, 'on a white slide').toBe(available)
    expect(back, 'once it is available').toBe(available)
    const [own] = await computed(page, [
      'forcedColors' in settings ? 'Canvas' : 'var(--dbf-color-role-surface-disabled)',
    ])
    expect(gray, 'a gray arrow').toBe(own)
  }
})

for (const colorScheme of ['light', 'dark'] as const)
  test(`number and caption have the contrasts of the page in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    for (const [html, surface, onCount, onCaption] of [
      [CAROUSEL_WITH_WORDS, 'body', ...(colorScheme === 'light' ? [13.2, 7.7] : [13.7, 9.4])],
      [
        `<div class="band band-calm"><div class="section">${CAROUSEL_WITH_WORDS}</div></div>`,
        '.band',
        ...(colorScheme === 'light' ? [11.7, 11.7] : [11.1, 11.1]),
      ],
    ] as [string, string, number, number][]) {
      await openCarousel(page, html)
      const colors = await page.evaluate((surface) => {
        const styles = (selector: string) => getComputedStyle(document.querySelector(selector)!)
        return [
          styles('.carousel-count').color,
          styles('.carousel figcaption').color,
          styles(surface).backgroundColor,
        ]
      }, surface)
      const [count, caption, background] = (await computed(page, colors)).map(luminance)
      expect(ratio(count, background), `the number on ${surface}`).toBeCloseTo(onCount, 1)
      expect(ratio(caption, background), `a caption on ${surface}`).toBeCloseTo(onCaption, 1)
    }
  })

test('every figure of the page is as high before its pictures arrive as afterwards', async ({
  page,
}) => {
  let deliver = () => {}
  const arrival = new Promise<void>((resolve) => (deliver = resolve))
  await page.route(/\/(slides|pictures)\//, async (route) => {
    await arrival
    await route.continue()
  })
  await page.goto('/komponenten/carousel', { waitUntil: 'commit' })
  await expect(page.locator('.example-stage:not([inert]) [data-has-script]')).toHaveCount(3)
  await page.evaluate(() => document.fonts.ready)
  const heights = () =>
    page
      .locator('.example-stage')
      .evaluateAll((stages) => stages.map((stage) => stage.getBoundingClientRect().height))
  const before = await heights()
  expect(before).toHaveLength(9)
  expect(await arrived(page), 'pictures at the start').not.toContain(true)
  deliver()
  await expect.poll(() => arrived(page, '.carousel img:not([loading])')).not.toContain(false)
  const after = await heights()
  for (const [index, height] of after.entries())
    expect(height, `px of figure ${index + 1}`).toBeCloseTo(before[index], 0)
})

test('pictures, captions and the number have the look that the page describes', async ({
  page,
}) => {
  await openCarousel(
    page,
    withSlides(
      13,
      { hasWords: true },
      () => 'Ein Satz zu diesem Bild, der länger ist als eine Zeile auf einem Smartphone',
    ),
  )
  await page.setViewportSize({ width: 390, height: 844 })
  const look = await page.locator('.carousel').evaluate((element) => {
    const [first, second] = [...element.querySelectorAll('figure')]
    const image = first.querySelector('img')!
    const box = image.getBoundingClientRect()
    const words = document.createRange()
    words.selectNodeContents(first.querySelector('figcaption')!)
    const next = second.querySelector('figcaption')!.getBoundingClientRect()
    const sample = document.createElement('span')
    const colorOf = (role: string) => {
      sample.style.color = `var(--dbf-color-role-${role})`
      element.append(sample)
      return getComputedStyle(sample).color
    }
    const { outlineColor, outlineStyle, outlineWidth, outlineOffset, backgroundColor, objectFit } =
      getComputedStyle(image)
    const list = getComputedStyle(element.querySelector('.carousel-list')!)
    return {
      line: [outlineStyle, outlineWidth, outlineOffset, outlineColor === colorOf('border')],
      surface: backgroundColor === colorOf('surface-calm'),
      objectFit,
      figure: getComputedStyle(first).margin,
      captionBelow: Math.round(words.getBoundingClientRect().top - box.bottom),
      captionsApart: next.left - words.getBoundingClientRect().right,
      // What a swipe beyond the end of the list moves, and whether the browser may let the list glide by itself.
      list: [list.overscrollBehaviorX, list.scrollBehavior, list.scrollbarWidth],
    }
  })
  expect(look).toEqual({
    line: ['solid', '1px', '-1px', true],
    surface: true,
    objectFit: 'contain',
    figure: '0px',
    captionBelow: expect.any(Number),
    captionsApart: expect.any(Number),
    list: ['contain', 'auto', 'none'],
  })
  // The room in the line above the first letters comes on top of the 8 px.
  expect(look.captionBelow).toBeGreaterThanOrEqual(8)
  expect(look.captionBelow).toBeLessThanOrEqual(14)
  expect(look.captionsApart).toBeGreaterThanOrEqual(16)

  // The figures have one width, so „Folie 11“ is as wide as „Folie 10“. Chromium on Linux rounds letters to whole
  // pixels; with proportional figures the 1 would be 3 px narrower than every other one.
  const carousel = page.locator('.carousel')
  const widths: number[] = []
  for (let at = 2; at <= 13; at += 1) {
    await page.getByRole('button', { name: 'Nächste Folie' }).click()
    await untilAt(carousel, at, 13)
    widths.push((await page.locator('.carousel-count').boundingBox())!.width)
  }
  const twoFigures = widths.slice(8)
  expect(Math.max(...twoFigures) - Math.min(...twoFigures)).toBeLessThanOrEqual(1)
})

/** Where the contents, the arrows and the dots stand, measured from the edges of the list. */
const parts = (page: Page, carousel: string) =>
  page.locator(carousel).evaluate((element) => {
    const area = element.querySelector('.carousel-list')!.getBoundingClientRect()
    return [
      ...element.querySelectorAll('.carousel-item, .carousel-controls button, .carousel-dots > *'),
    ].map((part) => {
      const { left, top, width, height } = part.getBoundingClientRect()
      return [left - area.left, top - area.top, width, height].map(Math.round)
    })
  })

/** Places between two pixels round to one side or to the other. */
const areClose = (real: number[][], drawn: number[][]) => {
  expect(real.length).toBe(drawn.length)
  const apart = real.flat().map((value, index) => Math.abs(value - drawn.flat()[index]))
  expect(Math.max(...apart), 'px between the picture and the real thing').toBeLessThanOrEqual(1)
}

test('the picture of the last drawing shows what the real thing shows there', async ({ page }) => {
  const [, , , LAST] = pictures('komponenten/carousel')
  await openCarousel(page, LAST, { hasScript: false })
  const drawn = await parts(page, '.carousel')
  expect((await read(page.locator('.carousel'))).filled).toEqual([5])
  await openCarousel(page, withSlides(5))
  const carousel = page.locator('.carousel')
  await listOf(carousel).focus()
  await page.keyboard.press('End')
  await untilAt(carousel, 5, 5)
  // The two last pictures, both arrows and five dots
  areClose((await parts(page, '.carousel')).slice(-9), drawn)
})

test('the picture of arrows beside the pictures shows what the real thing shows', async ({
  page,
}) => {
  const [, BESIDE] = pictures('komponenten/carousel')
  await page.setViewportSize({ width: 1280, height: 900 })
  // The width of the page in the picture
  const wide = '.demo-wide-page { zoom: 1 !important; inline-size: 47rem }'
  await openCarousel(page, BESIDE, { hasScript: false, setting: `<style>${wide}</style>` })
  const drawn = await parts(page, '.carousel')
  await openCarousel(page, withSlides(5, { isBeside: true }), { widest: 752 })
  const carousel = page.locator('.carousel')
  for (const at of [2, 3, 4]) {
    await buttonsOf(carousel).forward.click()
    await untilAt(carousel, at, 5)
  }
  const real = await parts(page, '.carousel')
  // The picture leaves out the three pictures before.
  areClose(real.slice(3), drawn)
})

test('the picture of a wide page shows what its example shows there', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openExample(page, 'cards')
  // Both as wide as that page
  await page.addStyleTag({
    content:
      '.demo-wide-page { zoom: 1 !important } .example-stage:has(.card) { inline-size: 47rem; padding-inline: 0 !important; container-type: normal !important } .example-stage:has(.card) > * { inline-size: 47rem }',
  })
  const example = page.locator('.example-stage:not([inert]) .carousel:has(.card)')
  await untilAt(example, 1, 5, 2)
  await buttonsOf(example).forward.click()
  await untilAt(example, 2, 5, 2)
  const picture = '.demo-wide-page .carousel:has(.card)'
  const { whole, filled, dots, gray } = await read(page.locator(picture))
  expect({ whole, filled, dots, gray }).toEqual({
    whole: [1, 2],
    filled: [2, 3],
    dots: 5,
    gray: [false, false],
  })
  // Without the first and the last Card of the example, which the picture leaves out.
  const real = await parts(page, '.example-stage:not([inert]) .carousel:has(.card)')
  areClose([...real.slice(1, 4), ...real.slice(5)], await parts(page, picture))
})

test('the picture of two phones shows what a phone shows', async ({ playwright, baseURL }) => {
  const [, , , , PHONES] = pictures('komponenten/carousel')
  const parts = 'p:not(.visually-hidden), .carousel-item, .carousel button, .carousel-dots > *'
  const { count, faults } = await comparePhones(playwright, baseURL, PHONES, parts)
  expect(faults).toEqual([])
  expect(count).toBe(10)
})

test('the pictures of the page look on paper as on screens', async ({ page }) => {
  await page.setViewportSize({ width: 718, height: 1000 })
  await page.goto('/komponenten/carousel')
  const read = () =>
    page.locator('.example-stage .carousel').evaluateAll((carousels) =>
      carousels.map((carousel) => {
        const list = carousel.querySelector('.carousel-list')!
        const area = list.getBoundingClientRect()
        const items = [...list.children].map((item) => item.getBoundingClientRect())
        const whole = items.filter(
          ({ left, right }) => left > area.left - 1 && right < area.right + 1,
        )
        const [back, forward] = [
          carousel.querySelector('.carousel-controls button:first-child')!,
          carousel.querySelector('.carousel-controls button:last-child')!,
        ].map((button) => button.getBoundingClientRect())
        return {
          whole: whole.length,
          share: Math.round((100 * whole[0].width) / area.width),
          gap: Math.round((100 * (items[1].left - items[0].right)) / area.width),
          controls: getComputedStyle(carousel.querySelector('.carousel-controls')!).display,
          // Whether the arrows stand on the picture, beside it or below it.
          arrows:
            back.top > area.bottom - 1
              ? 'below'
              : back.right > whole[0].left && forward.left < whole.at(-1)!.right
                ? 'on'
                : 'beside',
        }
      }),
    )
  const onScreens = await read()
  expect(onScreens.map(({ whole, arrows }) => [whole, arrows].join(' '))).toEqual([
    '1 on',
    '1 on',
    '1 below',
    '1 beside',
    '1 beside',
    '2 beside',
    '1 on',
    '1 below',
    '1 below',
    '1 below',
    '1 on',
  ])
  await page.emulateMedia({ media: 'print' })
  expect(await read()).toEqual(onScreens)
  // The dot of what shows is filled there too: the blue of buttons is white on paper.
  const dots = page.locator('.example-stage .carousel-dots > [data-in-view]')
  expect(await dots.count()).toBeGreaterThan(6)
  const colors = await dots.evaluateAll((all) =>
    all.map((dot) => getComputedStyle(dot).borderTopColor),
  )
  const [white, ...filled] = (await computed(page, ['white', ...new Set(colors)])).map(luminance)
  for (const color of filled) expect(ratio(color, white)).toBeGreaterThan(7)
})
