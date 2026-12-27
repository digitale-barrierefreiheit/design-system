/**
 * Disclosures and accordions (docs/komponenten/disclosure.md, docs/komponenten/accordion.md, D-084). What
 * assistive technology gets for a title: that it opens something and whether it is open, with its words
 * alone as its name, and in an accordion the heading inside it. Every title that unfolds something, also in
 * a navigation, is laid out as a block, or VoiceOver on an iPhone says nothing about its state. A click,
 * Enter and the space bar open and close it, a held Enter key once, and nothing else does; what stands below moves
 * down and stays uncovered. The sign is painted right behind the last word, on its line, at every width and text size, and
 * points up while the area is open. The measures and contrasts that the pages state, on the page, on both
 * bands and in a notice. The pictures of a title under a pointer and with the focus like the real ones.
 * Contrast themes in the system colors, where a frame shows the pointer and leaves the focus its ring, and
 * paper, which shows every area, also a closed one, and no sign. In an accordion the whole row is the target,
 * and its lines are clearer for people who want more contrast. One area is open at most, and the title that
 * people click keeps its place, by the script that the page prints and that its own examples run, also in a
 * dialog or a column that scrolls and for people who have zoomed in with two fingers; several
 * stay open where the author wants it. The author may also have the signs at the end of the rows, level with
 * the lines and clear of the words. A link to an area shows its title too.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles, samples } from './samples'
import {
  checkHeldEnter,
  checkLinkIntoArea,
  checkSigns,
  checkSignsAtEnd,
  checkTitleStays,
  checkTitleStaysInBoxes,
  disclosure,
} from './unfolding'

const DISCLOSURE = '/komponenten/disclosure'
const ACCORDION = '/komponenten/accordion'

/** The titles that people can click in the examples of a page. */
const LIVE = 'main .example-stage:not([inert]) .disclosure-title'

/** Whether somebody can see an element, also inside a closed area that CSS shows. */
const isShown = (element: Locator): Promise<boolean> =>
  element.evaluate((node) => {
    const { width, height } = node.getBoundingClientRect()
    return width > 0 && height > 0 && node.checkVisibility({ contentVisibilityAuto: true })
  })

/** Reads the colors of a title: of its words, its surface and its sign. */
const colors = (title: Locator): Promise<{ words: string; surface: string; sign: string }> =>
  title.evaluate((node) => ({
    words: getComputedStyle(node.querySelector('h2, h3, h4, h5, h6') ?? node).color,
    surface: getComputedStyle(node).backgroundColor,
    sign: getComputedStyle(node, '::after').backgroundColor,
  }))

/** The contrast of words on their surface and the page below it. */
async function contrast(page: Page, words: string, surface: string): Promise<number> {
  const [background] = await computed(page, ['var(--dbf-color-role-background)'])
  const below = await painted(page, [background, surface])
  return ratio(luminance(await painted(page, [below, words])), luminance(below))
}

test('every title that unfolds something is a block without the mark of the browser, holds no control and ends with its last word, and the areas of an accordion share a name that is theirs alone', async ({
  page,
}) => {
  for (const route of ROUTES) {
    await page.goto(route)
    const names = await page
      .locator('.accordion')
      .evaluateAll((accordions) =>
        accordions.map((accordion) => [
          ...new Set([...accordion.children].map((area) => area.getAttribute('name'))),
        ]),
      )
    // One name for all of its areas, or none where several may be open.
    for (const own of names) expect(own, route).toHaveLength(1)
    const used = names.flat().filter(Boolean)
    expect(new Set(used).size, `${route}: ${used}`).toBe(used.length)
    const wrong = await page.locator('summary').evaluateAll((titles) =>
      titles.flatMap((title) => {
        const { display, listStyleType } = getComputedStyle(title)
        const words = title.textContent ?? ''
        return [
          !['block', 'none'].includes(display) && `display: ${display}`,
          listStyleType !== 'none' && `list-style-type: ${listStyleType}`,
          !!title.querySelector('a, button, input, select, textarea, [tabindex]') &&
            'a control inside',
          words !== words.trimEnd() && 'a space before its end',
          title.hasAttribute('role') && 'a role of its own',
        ]
          .filter(Boolean)
          .map((what) => `${words.trim()}: ${what}`)
      }),
    )
    expect(wrong, route).toEqual([])
  }
})

test('a title says whether its area is open, and its name is its words alone', async ({ page }) => {
  await page.goto(DISCLOSURE)
  const title = page.locator(LIVE).first()
  const read = async () => (await accessibleElements(page, LIVE))[0]
  expect(await read()).toMatchObject({
    role: 'DisclosureTriangle',
    name: 'Was ist eine Audiodeskription?',
  })
  expect((await read()).state('expanded')).toBe('false')
  await title.click()
  expect((await read()).state('expanded')).toBe('true')
  expect((await read()).name).toBe('Was ist eine Audiodeskription?')
})

test('a click, Enter and the space bar open and close an area, and nothing else does', async ({
  page,
}) => {
  await page.goto(DISCLOSURE)
  const title = page.locator(LIVE).first()
  const area = page.locator('main .disclosure-content').first()
  const caption = page.locator('main .example-caption').first()
  const place = async () => (await caption.boundingBox())!.y
  const closed = await place()
  await title.click()
  await expect(area).toBeVisible()
  // At once and below the title: what follows moves down by the height of the area and stays uncovered.
  const { y, height } = (await area.boundingBox())!
  expect(await place()).toBeGreaterThan(y + height)
  await page.keyboard.press('Escape')
  await page.mouse.click(5, 400)
  await expect(area).toBeVisible()
  await title.click()
  await expect(area).toBeHidden()
  expect(await place()).toBeCloseTo(closed, 0)
  for (const key of ['Enter', 'Space']) {
    await title.focus()
    await page.keyboard.press(key)
    await expect(area, key).toBeVisible()
    await expect(title, key).toBeFocused()
    await page.keyboard.press(key)
    await expect(area, key).toBeHidden()
  }
})

for (const textSize of [16, 32]) {
  test(`the sign stands right behind the last word and on its line, with ${textSize} px text`, async ({
    page,
  }) => {
    await setTextSize(page, textSize)
    await checkSigns(page, textSize)
  })

  test.describe('in a fine picture', () => {
    test.use({ deviceScaleFactor: 4 })

    test(`the signs of an accordion stand at the end of the rows where its author wants it, with ${textSize} px text`, async ({
      page,
    }) => {
      await setTextSize(page, textSize)
      await checkSignsAtEnd(page, textSize)
    })
  })
}

test('a held Enter key opens or closes a title once, by the script that the page prints and in the manual', ({
  page,
}) => checkHeldEnter(page))

test('a link that leads into a closed area opens it and shows its title', ({ page }) =>
  checkLinkIntoArea(page))

test('the title that people click in an accordion stays in its place while an area above closes', ({
  page,
}) => checkTitleStays(page))

test('the title of an accordion in a dialog or a column stays in view, and the page around it does not move', ({
  page,
}) => checkTitleStaysInBoxes(page))

test('people who have zoomed in with two fingers still see the title, also near the top of the page', async ({
  browser,
  baseURL,
}) => {
  const phone = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 664 },
    hasTouch: true,
    isMobile: true,
  })
  const page = await phone.newPage()
  const [script] = samples('komponenten/accordion', 'js')
  const [first, second] = ['open', ''].map((open) =>
    disclosure('<h2>Titel</h2>', `name="fragen" ${open}`).replace(
      '<p>',
      '<p style="block-size: 900px">',
    ),
  )
  await openWithStyles(
    page,
    `<meta name="viewport" content="width=device-width, initial-scale=1"><main style="padding: 24px"><p style="block-size: 100px"></p><div class="accordion">${first}${second}</div><p style="block-size: 2500px"></p></main>`,
  )
  await page.addScriptTag({ content: script })
  const title = page.locator('.disclosure-title').nth(1)
  await title.evaluate((node) => window.scrollBy(0, node.getBoundingClientRect().top - 420))
  const session = await phone.newCDPSession(page)
  await session.send('Input.synthesizePinchGesture', { x: 60, y: 440, scaleFactor: 3 })
  /** Whether the title lies in the part of the page that people see now, and how large that part is. */
  const look = () =>
    title.evaluate(async (node) => {
      for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame)
      const { offsetTop, height, scale } = window.visualViewport!
      const { top, bottom } = node.getBoundingClientRect()
      return { scale, seen: top >= offsetTop - 1 && bottom <= offsetTop + height + 1 }
    })
  await expect.poll(async () => (await look()).scale).toBeGreaterThan(2.5)
  expect((await look()).seen, 'before').toBe(true)
  await title.evaluate((node) => (node as HTMLElement).click())
  await expect(page.locator('details').nth(0)).not.toHaveAttribute('open')
  expect((await look()).seen, 'after').toBe(true)
  await phone.close()
})

test('the examples on the page of the accordion are the components of the library, whose titles stay in their place too', async ({
  page,
}) => {
  await page.goto(ACCORDION)
  const accordions = page.locator('main .example-stage:not([inert]) .accordion')
  // The library gives the areas of an accordion a name that no author would write.
  const names = await accordions
    .locator('details[name]')
    .evaluateAll((areas) => areas.map((area) => area.getAttribute('name')!))
  expect(names.length).toBeGreaterThan(8)
  expect(names.filter((name) => !/^v-/.test(name))).toEqual([])
  const titles = accordions.first().locator('summary')
  /** Two frames later a click has had its whole effect: until then the script holds the clicked title. */
  const settle = () =>
    page.evaluate(
      () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
    )
  await titles.nth(0).click()
  await settle()
  await titles.nth(1).evaluate((title) => {
    window.scrollBy({ top: title.getBoundingClientRect().top - 300, behavior: 'instant' })
  })
  for (const next of [1, 2]) {
    await settle()
    const area = titles.nth(next - 1).locator('xpath=following-sibling::*')
    const { height } = (await area.boundingBox())!
    expect(height, 'the area that closes').toBeGreaterThan(40)
    const { y } = (await titles.nth(next).boundingBox())!
    await titles.nth(next).click()
    await expect(area).toBeHidden()
    await expect
      .poll(async () => Math.abs((await titles.nth(next).boundingBox())!.y - y))
      .toBeLessThan(1.5)
  }
})

test('the sign points down, and up while the area is open', async ({ page }) => {
  await openWithStyles(
    page,
    `${disclosure()}${disclosure('Offen', 'open')}<nav class="navigation" aria-label="Kapitel">${[
      'group',
      'menu',
    ]
      .flatMap((kind) =>
        ['', 'open'].map(
          (open) =>
            `<details class="navigation-${kind}" ${open}><summary class="navigation-${kind}-title">Titel</summary><ul class="navigation-list"><li><a href="/">Eintrag</a></li></ul></details>`,
        ),
      )
      .join('')}</nav>`,
  )
  const [down, up] = await page.evaluate(() =>
    ['icon-expand', 'icon-collapse'].map((name) => {
      const probe = document.createElement('span')
      probe.className = `icon ${name}`
      document.body.append(probe)
      const mask = getComputedStyle(probe).maskImage
      probe.remove()
      return mask
    }),
  )
  expect(down).not.toBe(up)
  const masks = await page
    .locator('summary')
    .evaluateAll((titles) => titles.map((title) => getComputedStyle(title, '::after').maskImage))
  expect(masks).toEqual([down, up, down, up, down, up])
})

test('a disclosure keeps the measures that its page states', async ({ page }) => {
  await openWithStyles(
    page,
    `<main class="prose" style="padding: 24px; max-width: 700px"><p>Davor</p>${disclosure('Was ist das?', 'open')}<p>Danach</p>${disclosure('Und das?')}<p>Danach</p></main>`,
  )
  const measures = await page.evaluate(() => {
    const [open, closed] = [...document.querySelectorAll('.disclosure')]
    const box = (node: Element) => node.getBoundingClientRect()
    const title = open.querySelector('summary')!
    const area = open.querySelector('.disclosure-content')!
    const words = document.createRange()
    words.selectNodeContents(title)
    const paragraphs = [...document.querySelectorAll('main > p')]
    return {
      height: box(title).height,
      before: box(title).left - words.getBoundingClientRect().left,
      behind: box(title).right - words.getBoundingClientRect().right,
      edge: words.getBoundingClientRect().left - box(paragraphs[0]).left,
      toArea: box(area).top - box(title).bottom,
      line: parseFloat(getComputedStyle(area).borderInlineStartWidth),
      toText:
        box(area.querySelector('p')!).left -
        box(area).left -
        parseFloat(getComputedStyle(area).borderInlineStartWidth),
      sign:
        parseFloat(getComputedStyle(title, '::after').paddingInlineStart) /
        parseFloat(getComputedStyle(title).fontSize),
      closed: box(closed.querySelector('summary')!).height,
      measure: box(area).width,
      reading: (() => {
        const probe = document.createElement('div')
        probe.style.inlineSize = 'var(--dbf-text-measure-reading)'
        document.querySelector('main')!.append(probe)
        const { width } = probe.getBoundingClientRect()
        probe.remove()
        return width
      })(),
    }
  })
  expect(measures.height).toBeCloseTo(44, 1)
  expect(measures.closed).toBeCloseTo(44, 1)
  expect(measures.before).toBeCloseTo(-8, 1)
  // Behind the words: 6 px, the sign 1.25 times as large as the type, and 8 px.
  expect(measures.behind).toBeCloseTo(6 + 1.25 * 18 + 8, 0)
  expect(measures.edge, 'the words stand in line with the text above').toBeCloseTo(0, 1)
  expect(measures.sign).toBeCloseTo(1.25, 2)
  expect(measures.toArea).toBeCloseTo(8, 1)
  expect(measures.line).toBe(2)
  expect(measures.toText).toBeCloseTo(16, 1)
  expect(measures.measure).toBeLessThanOrEqual(measures.reading + 0.5)

  // Half as far in a window narrower than 20 rem, where long words need the room.
  for (const [width, room] of [
    [320, 16],
    [319, 8],
  ]) {
    await page.setViewportSize({ width, height: 700 })
    const area = page.locator('.disclosure-content').first()
    await expect(area, `${width} px`).toHaveCSS('padding-inline-start', `${room}px`)
  }
})

for (const { colorScheme, onPage, inAccordion } of [
  { colorScheme: 'light', onPage: 9.6, inAccordion: 9.6 },
  { colorScheme: 'dark', onPage: 15.3, inAccordion: 14.0 },
] as const) {
  test(`in ${colorScheme} mode, a title under a pointer looks like its picture and has the contrast that the page states`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    for (const [route, stated] of [
      [DISCLOSURE, onPage],
      [ACCORDION, inAccordion],
    ] as const) {
      await page.goto(route)
      const title = page.locator(LIVE).first()
      const rest = await colors(title)
      await title.hover()
      const pointed = await colors(title)
      expect(pointed, route).toEqual(
        await colors(page.locator('.disclosure-title.demo-pointer').first()),
      )
      expect(pointed.surface, route).not.toBe(rest.surface)
      expect(await contrast(page, pointed.words, pointed.surface), route).toBeCloseTo(stated, 1)
      // Never like a link that leads to another page.
      expect(await title.evaluate((node) => getComputedStyle(node).textDecorationLine), route).toBe(
        'none',
      )
    }
  })
}

test('on both bands and in a notice, the title takes the color of links of its surface, at 7 : 1', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await openWithStyles(
      page,
      `<section class="band band-calm">${disclosure()}</section><section class="band band-emphasis">${disclosure()}</section><div class="notice notice-info"><p class="notice-label">Hinweis</p>${disclosure()}</div>`,
    )
    for (const surface of ['.band-calm', '.band-emphasis', '.notice']) {
      const title = page.locator(`${surface} .disclosure-title`)
      const read = async () =>
        title.evaluate((node, selector) => {
          const role = (name: string) => {
            const probe = document.createElement('span')
            probe.style.color = `var(--dbf-color-role-${name})`
            node.parentElement!.append(probe)
            const { color } = getComputedStyle(probe)
            probe.remove()
            return color
          }
          return {
            words: getComputedStyle(node).color,
            sign: getComputedStyle(node, '::after').backgroundColor,
            link: role('link'),
            pointed: role('link-hover'),
            tint: getComputedStyle(node).backgroundColor,
            below: getComputedStyle(node.closest(selector)!).backgroundColor,
          }
        }, surface)
      const rest = await read()
      const name = `${surface} in ${colorScheme} mode`
      expect(rest.words, name).toBe(rest.link)
      expect(rest.sign, name).toBe(rest.link)
      const measure = async ({
        words,
        tint,
        below,
      }: {
        words: string
        tint: string
        below: string
      }) => {
        const ground = await painted(page, [below, tint])
        return ratio(luminance(await painted(page, [ground, words])), luminance(ground))
      }
      expect(await measure(rest), name).toBeGreaterThanOrEqual(7)
      await title.hover()
      const pointed = await read()
      expect(pointed.words, `${name}, under a pointer`).toBe(pointed.pointed)
      expect(await measure(pointed), `${name}, under a pointer`).toBeGreaterThanOrEqual(7)
      await page.mouse.move(0, 0)
    }
  }
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme, words and sign take the system color of links, and sign and frame show the pointer`, async ({
    page,
  }) => {
    const frame = (title: Locator) =>
      title.evaluate((node) => {
        const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(node)
        return outlineStyle === 'none' ? 'none' : `${outlineWidth} ${outlineColor}`
      })
    await page.emulateMedia({ forcedColors: 'active', colorScheme })
    for (const route of [DISCLOSURE, ACCORDION]) {
      await page.goto(route)
      const [link, highlight] = await computed(page, ['LinkText', 'Highlight'])
      const title = page.locator(LIVE).first()
      expect(await colors(title), route).toMatchObject({ words: link, sign: link })
      expect(await frame(title), route).toBe('none')
      await title.hover()
      const picture = page.locator('.disclosure-title.demo-pointer').first()
      for (const pointed of [title, picture]) {
        expect((await colors(pointed)).sign, route).toBe(highlight)
        expect(await frame(pointed), route).toBe(`2px ${highlight}`)
      }
      // With the focus the ring stands there, wider and further out, also under the pointer.
      await page.keyboard.press('Tab')
      await title.focus()
      expect(await frame(title), `${route}, with the focus`).toBe(`3px ${highlight}`)
      await title.blur()
      await page.mouse.move(0, 0)
      expect(await frame(title), `${route}, left again`).toBe('none')
    }
  })
}

test('the lines of an accordion are clearer for people who want more contrast', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    for (const contrast of ['no-preference', 'more'] as const) {
      await page.emulateMedia({ colorScheme, contrast })
      await page.goto(ACCORDION)
      const [line, background] = await computed(page, [
        'var(--dbf-color-role-border)',
        'var(--dbf-color-role-background)',
      ])
      const [drawn, surface] = [
        await painted(page, [background, line]),
        await painted(page, [background]),
      ]
      const strength = ratio(luminance(drawn), luminance(surface))
      if (contrast === 'more') expect(strength, colorScheme).toBeGreaterThanOrEqual(4.5)
      else expect(strength, colorScheme).toBeLessThan(3)
      const lines = await page
        .locator('main .accordion')
        .first()
        .evaluate((accordion) => [
          getComputedStyle(accordion).borderTopColor,
          ...[...accordion.children].map((row) => getComputedStyle(row).borderBottomColor),
        ])
      expect(new Set(lines), `${colorScheme}, ${contrast}`).toEqual(new Set([line]))
    }
  }
})

test('on paper every area shows, also the closed ones of an accordion, and no sign, for which no room stays either', async ({
  page,
}) => {
  await page.emulateMedia({ media: 'print' })
  const inspect = async (where: string): Promise<void> => {
    const box = 'main :not(.example-screen-only) > .example-stage, main.sample'
    const areas = await page.locator(`:is(${box}) .disclosure-content`).all()
    expect(areas.length, where).toBeGreaterThan(2)
    for (const area of areas) {
      expect(await isShown(area), `${where}: ${await area.textContent()}`).toBe(true)
    }
    const signs = await page
      .locator(`:is(${box}) .disclosure-title`)
      .evaluateAll((titles) => titles.map((title) => getComputedStyle(title, '::after').display))
    expect(new Set(signs), where).toEqual(new Set(['none']))
  }
  for (const route of [DISCLOSURE, ACCORDION]) {
    await page.goto(route)
    await inspect(route)
  }
  const one = 'name="one"'
  const rooms = []
  for (const variant of ['', ' accordion-icons-at-end']) {
    await openWithStyles(
      page,
      `<main class="sample"><div class="accordion${variant}">${disclosure('Eins', one)}${disclosure('Zwei', `${one} open`)}${disclosure('Drei', one)}</div></main>`,
    )
    await inspect(`an accordion${variant}`)
    rooms.push(
      await page
        .locator('summary')
        .evaluateAll((titles) => titles.map((title) => getComputedStyle(title).paddingInlineEnd)),
    )
  }
  expect(rooms[1]).toEqual(rooms[0])
})

test('in an accordion one area is open at most, and several where its author wants it', async ({
  page,
}) => {
  await page.goto(ACCORDION)
  const live = page.locator('main .example-stage:not([inert]) .accordion')
  const states = (accordion: Locator) =>
    accordion
      .locator('details')
      .evaluateAll((areas) => areas.map((area) => (area as HTMLDetailsElement).open))
  const accordion = live.first()
  expect(await states(accordion), 'closed when the page loads').toEqual([false, false, false])
  for (const [index, title] of (await accordion.locator('summary').all()).entries()) {
    await title.click()
    expect(await states(accordion)).toEqual([0, 1, 2].map((other) => other === index))
  }
  // Screen readers learn from the other titles that their areas have closed.
  const titles = await accessibleElements(page, `${LIVE}:has(h3)`)
  expect(titles.slice(0, 3).map((title) => title.state('expanded'))).toEqual([
    'false',
    'false',
    'true',
  ])
  await accordion.locator('summary').last().click()
  expect(await states(accordion), 'a second click closes it').toEqual([false, false, false])

  const several = live.filter({ hasNot: page.locator('details[name]') })
  await expect(several).toHaveCount(1)
  for (const title of await several.locator('details:not([open]) > summary').all())
    await title.click()
  expect(await states(several)).toEqual([true, true, true])
})

test('in an accordion each title holds a heading one level below the one above it, and its whole row is the target', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(ACCORDION)
  const titles = 'main .example-stage:not([inert]) .accordion > details > summary'
  const headings = await accessibleElements(page, `${titles} > :is(h2, h3, h4, h5)`)
  expect(headings.length).toBe(await page.locator(titles).count())
  for (const heading of headings) expect(heading).toMatchObject({ role: 'heading' })
  const wrong = await page.locator('main .accordion').evaluateAll((accordions) =>
    accordions.flatMap((accordion) => {
      const first = accordion.querySelector('summary :is(h2, h3, h4, h5)')!
      // In a comparison the titles of the other side come right before: only a heading of the page counts.
      const all = [...document.querySelectorAll('main :is(h1, h2, h3, h4, h5, h6)')].filter(
        (heading) => heading === first || !heading.closest('summary'),
      )
      const above = all[all.indexOf(first) - 1]
      const levels = [...accordion.querySelectorAll('summary :is(h2, h3, h4, h5)')].map((node) =>
        Number(node.tagName[1]),
      )
      const rows = [...accordion.querySelectorAll('summary')].map((node) => {
        const { left, right, height } = node.getBoundingClientRect()
        // 52 px with one line of words, and higher by a line for each further one.
        const line = parseFloat(getComputedStyle(node).lineHeight)
        return { left, right, height: height - Math.round((height - 52) / line) * line }
      })
      const { left, right } = accordion.getBoundingClientRect()
      return [
        levels.some((level) => level !== Number(above.tagName[1]) + 1) &&
          `h${levels} below an ${above.tagName}`,
        rows.some((row) => row.left > left || row.right < right) &&
          'a row narrower than the accordion',
        rows.some((row) => Math.abs(row.height - 52) > 0.5) &&
          `rows of ${rows.map((row) => row.height)} px`,
      ].filter(Boolean)
    }),
  )
  expect(wrong).toEqual([])
})

test('at 320 px, with 200 % text and with text spacing, no title is wider than its line or lower than a target', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await setTextSize(page, 32)
  for (const route of [DISCLOSURE, ACCORDION]) {
    for (const spacing of [false, true]) {
      await page.goto(route)
      if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
      const wrong = await page
        .locator('main .disclosure-title')
        .evaluateAll((titles) =>
          titles
            .filter(
              (title) =>
                title.scrollWidth > title.clientWidth + 1 ||
                title.getBoundingClientRect().height < 44,
            )
            .map(
              (title) => `${title.textContent}: ${title.scrollWidth} px in ${title.clientWidth} px`,
            ),
        )
      expect(wrong, `${route}${spacing ? ' with text spacing' : ''}`).toEqual([])
    }
  }
})
