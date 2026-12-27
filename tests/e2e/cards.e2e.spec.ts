/**
 * Cards (docs/komponenten/card.md, D-072). On every page, a list of cards is a
 * `<ul role="list">` of two to six cards of one variant with a title of level 2 to 4, on the page
 * background only, and only emphasis cards join; no card holds a control. A plain card
 * holds no link or one, in its title, and the plain cards of one list are alike. The whole
 * card is the target of its link: under a pointer anywhere on it, while pressed and with the focus
 * on its title, its crisp shadow grows from 0.25 to 0.5 rem while the card stays where it is, and
 * its frame takes the color of links, 2 px wide while pressed and with the focus, so that the card
 * with the focus stays the stronger one; a card that informs does not change. Joined emphasis cards
 * are divided by seams of 0.25 rem and cast no shadow; every other card stands 1.5 rem apart and
 * casts the shadow, emphasis cards in their own role `emphasis-shadow`; the cards of a row are
 * equally wide and high, with no card alone in a row. A plain card takes the surface
 * `surface-raised`, a frame in `border` and its quiet shadow in `shadow`, in light and dark mode;
 * where the device asks for more contrast every card has a frame in the color that lines have on the
 * page then, at least 4.5 : 1 from it, except an emphasis card in light mode, whose frame takes its
 * own surface, and the frame of a card with a link grows to 2 px under a pointer.
 * Contrast themes draw a frame in the system text color around every card and no shadow, the system
 * color of selection, 2 px wide, under a pointer, while pressed and with the focus, and joined
 * emphasis cards as one block divided by lines; paper
 * shows no shadow and no state, joined emphasis cards as such a block too, and never breaks a card.
 * The demonstrations of the states in the manual look like a card really under a pointer and
 * really with the focus. No card runs out of its list, also on a phone at 200 % text. The link in a
 * title is one box, however many lines it has, so that its focus ring covers no letter of another line.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { luminance, painted, ratio } from './contrast'
import { setTextSize } from './reader-settings'
import { ROUTES } from './routes'

/**
 * Reads the offset and the color of the shadow of a card.
 *
 * @param card - A card of the page.
 * @returns The offsets in px and the color, or `null` without a shadow.
 */
function shadow(card: Locator): Promise<{ x: number; y: number; color: string } | null> {
  return card.evaluate((element) => {
    const value = getComputedStyle(element).boxShadow
    const match = /^(rgba?\([^)]*\)) (-?[\d.]+)px (-?[\d.]+)px/.exec(value)
    return match ? { color: match[1], x: Number(match[2]), y: Number(match[3]) } : null
  })
}

/**
 * Resolves a color, such as a role or a system color, the way the page computes it.
 *
 * @param page - A page of the manual.
 * @param value - A CSS color, e.g. `var(--dbf-color-role-shadow)` or `CanvasText`.
 * @returns The computed color.
 */
function resolve(page: Page, value: string): Promise<string> {
  return page.evaluate((color) => {
    const probe = document.createElement('span')
    probe.style.forcedColorAdjust = 'none'
    probe.style.color = color
    document.body.append(probe)
    const computed = getComputedStyle(probe).color
    probe.remove()
    return computed
  }, value)
}

test('every list of cards holds two to six cards of one variant, on the page background only, joins emphasis cards only, and has plain cards that all lead to a page or none', async ({
  page,
}) => {
  const failures: string[] = []
  for (const route of ROUTES) {
    await page.goto(route)
    const found = await page.evaluate(() => {
      const problems: string[] = []
      for (const list of document.querySelectorAll('main .card-list')) {
        const cards = [...list.children]
        const name = list.querySelector('.card-title')?.textContent?.trim() ?? 'a list'
        if (list.tagName !== 'UL' || list.getAttribute('role') !== 'list') problems.push(`${name}: not a <ul role="list">`)
        if (cards.length < 2 || cards.length > 6) problems.push(`${name}: ${cards.length} cards`)
        if (list.closest('.band, .notice, .card, .field, .form')) problems.push(`${name}: not on the page background`)
        const variants = new Set(
          cards.map((card) =>
            card.classList.contains('card-raised') ? 'raised' : card.classList.contains('card-emphasis') ? 'emphasis' : 'none',
          ),
        )
        if (variants.size !== 1 || variants.has('none')) problems.push(`${name}: variants ${[...variants].join(', ')}`)
        if (list.classList.contains('card-list-joined') && !variants.has('emphasis')) problems.push(`${name}: joined cards that are no emphasis cards`)
        const leading = new Set<boolean>()
        for (const card of cards) {
          const title = card.querySelector(':scope > .card-title')
          if (card.tagName !== 'LI' || !card.classList.contains('card')) problems.push(`${name}: an item that is no card`)
          if (!title || !/^H[2-4]$/.test(title.tagName)) problems.push(`${name}: a card without a title of level 2 to 4`)
          if (card.querySelector('button, input, select, textarea')) problems.push(`${name}: a control in a card`)
          const inTitle = card.querySelectorAll(':scope > .card-title a[href]').length
          if (card.classList.contains('card-raised')) {
            // A card that leads to another page holds its one link in its title; a card that informs
            // may hold links in its text, as an emphasis card may.
            const links = card.querySelectorAll('a[href]').length
            if (inTitle > 1 || (inTitle === 1 && links !== 1)) problems.push(`${name}: ${links} links, ${inTitle} in the title`)
            leading.add(inTitle === 1)
          } else if (title?.querySelector('a')) {
            problems.push(`${name}: an emphasis card whose title is a link`)
          }
        }
        if (leading.size > 1) problems.push(`${name}: plain cards of which only some lead to another page`)
      }
      return problems
    })
    failures.push(...found.map((problem) => `${route}: ${problem}`))
  }
  expect(failures).toEqual([])
})

test('a card with a link is one target, and under a pointer, while pressed and with the focus its shadow grows and its frame takes the color of links, 2 px wide while pressed and with the focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/komponenten/card')
  // The first example stands outside an inert stage, so that a pointer and the keyboard reach it.
  const card = page
    .locator('main .card-raised', { has: page.getByRole('link', { name: 'Anbietervergleich', exact: true }) })
    .first()
  const text = card.locator('p')
  await text.scrollIntoViewIfNeeded()
  const hit = await text.evaluate((element) => {
    const box = element.getBoundingClientRect()
    return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)?.closest('a')?.textContent ?? null
  })
  expect(hit, 'what a click on the text of the card follows').toBe('Anbietervergleich')

  // Depth of the shadow, and the frame: its color, and the outline of 2 px inside the card that
  // makes it 2 px wide while pressed and with the focus. Under a pointer the frame keeps its width.
  const state = (target: Locator) => async () => {
    const value = await shadow(target)
    const frame = await target.evaluate((element) => {
      const computed = getComputedStyle(element)
      const outline =
        computed.outlineStyle === 'none'
          ? 'none'
          : `${computed.outlineStyle} ${computed.outlineWidth} ${computed.outlineColor} ${computed.outlineOffset}`
      return `${computed.borderTopColor} | ${outline}`
    })
    return { depth: value && [value.x, value.y], frame }
  }
  const [border, link] = await Promise.all(['border', 'link'].map((role) => resolve(page, `var(--dbf-color-role-${role})`)))
  const atRest = { depth: [4, 4], frame: `${border} | none` }
  const pointed = { depth: [8, 8], frame: `${link} | none` }
  const marked = { depth: [8, 8], frame: `${link} | solid 2px ${link} -2px` }
  const current = state(card)
  expect(await current(), 'at rest').toEqual(atRest)
  const place = await card.boundingBox()
  // The link of the title lies over the text, so the pointer goes to the place of the text.
  const box = (await text.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await expect.poll(current, { message: 'under a pointer' }).toEqual(pointed)
  expect(await card.boundingBox(), 'place of the card under a pointer').toEqual(place)
  await page.mouse.move(0, 0)
  await expect.poll(current, { message: 'after the pointer left' }).toEqual(atRest)

  // Pressed: the button held down on the card, then the pointer moved away, so that only the press
  // remains. Released elsewhere, the press follows no link.
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(0, 0)
  await expect.poll(current, { message: 'while pressed' }).toEqual(marked)
  await page.mouse.up()
  await expect.poll(current, { message: 'after the press' }).toEqual(atRest)

  await page.keyboard.press('Shift')
  await card.locator('.card-title a').focus()
  await expect.poll(current, { message: 'with the focus on the title' }).toEqual(marked)
  const outline = await card.locator('.card-title a').evaluate((element) => getComputedStyle(element).outlineStyle)
  expect(outline, 'focus indicator of the title').not.toBe('none')
  // With the pointer on another card, the card with the focus keeps the stronger frame.
  const other = page
    .locator('main .card-raised', { has: page.getByRole('link', { name: 'Overlay-Tools sind keine Lösung', exact: true }) })
    .first()
  await other.locator('p').scrollIntoViewIfNeeded()
  const words = (await other.locator('p').boundingBox())!
  await page.mouse.move(words.x + words.width / 2, words.y + words.height / 2)
  await expect.poll(state(other), { message: 'the card under the pointer' }).toEqual(pointed)
  expect(await current(), 'the card with the focus').toEqual(marked)
  await page.mouse.move(0, 0)
  await card.locator('.card-title a').blur()

  // A card that informs, without a link, stays as it is under a pointer.
  const informing = page.locator('main .card-raised:not(:has(.card-title a))').first()
  const resting = await state(informing)()
  expect(resting.depth, 'shadow of a card without a link').toEqual([4, 4])
  const informed = (await informing.locator('p').boundingBox())!
  await page.mouse.move(informed.x + informed.width / 2, informed.y + informed.height / 2)
  await page.waitForTimeout(300)
  expect(await state(informing)(), 'a card without a link under a pointer').toEqual(resting)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode, a plain card takes its roles, an emphasis card the surface and the shadow of emphasis, and only joined cards cast no shadow`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/card')
    const raised = page.locator('main .card-raised').first()
    const style = await raised.evaluate((element) => {
      const computed = getComputedStyle(element)
      return { background: computed.backgroundColor, frame: computed.borderTopColor, width: computed.borderTopWidth }
    })
    expect(style.background, 'surface').toBe(await resolve(page, 'var(--dbf-color-role-surface-raised)'))
    expect(style.frame, 'frame').toBe(await resolve(page, 'var(--dbf-color-role-border)'))
    expect(style.width, 'frame width').toBe('1px')
    expect((await shadow(raised))?.color, 'shadow').toBe(await resolve(page, 'var(--dbf-color-role-shadow)'))
    const emphasis = await page
      .locator('main .card-emphasis')
      .first()
      .evaluate((element) => getComputedStyle(element).backgroundColor)
    expect(emphasis, 'surface of an emphasis card').toBe(await resolve(page, 'var(--dbf-color-role-surface-emphasis)'))
    // An emphasis card that stands apart casts its shadow in its own role, in dark mode an edge in
    // its own hue (Blue 800) instead of the gray of other cards; joined emphasis cards cast none.
    const apart = page.locator('main .card-list:not(.card-list-joined) > .card-emphasis').first()
    const [own, gray] = await Promise.all(['emphasis-shadow', 'shadow'].map((role) => resolve(page, `var(--dbf-color-role-${role})`)))
    expect(await shadow(apart), 'shadow of an emphasis card that stands apart').toEqual({ color: own, x: 4, y: 4 })
    expect(own === gray, 'the shadow of emphasis like that of other cards').toBe(colorScheme === 'light')
    const joined = page.locator('main .card-list-joined > .card-emphasis').first()
    expect(await shadow(joined), 'shadow of a joined emphasis card').toBeNull()
  })
}

/**
 * Reads the lines around a box and the gaps of a list: style, width and color of each side.
 *
 * @param element - A card or a list of cards.
 * @returns The sides in the order top, end, bottom, start (left to right), and the gaps.
 */
function lines(element: Locator) {
  return element.evaluate((box) => {
    const computed = getComputedStyle(box)
    const side = (name: 'Top' | 'Right' | 'Bottom' | 'Left') =>
      `${computed[`border${name}Style`]} ${computed[`border${name}Width`]} ${computed[`border${name}Color`]}`
    return {
      sides: [side('Top'), side('Right'), side('Bottom'), side('Left')],
      gaps: `${computed.rowGap} ${computed.columnGap}`,
      shadow: computed.boxShadow,
    }
  })
}

test('in a contrast theme, cards have frames in the system text color, emphasis cards form one block, and no card casts a shadow', async ({
  browser,
}) => {
  const context = await browser.newContext({ forcedColors: 'active' })
  const page = await context.newPage()
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/komponenten/card')
  const line = `solid 1px ${await resolve(page, 'CanvasText')}`

  const raised = page.locator('main .card-raised').first()
  const frame = await lines(raised)
  expect(frame.sides, 'frame of a plain card').toEqual([line, line, line, line])
  expect(frame.shadow, 'shadow of a plain card').toBe('none')

  // An emphasis card that stands apart: a frame of its own, and no shadow.
  const apart = await lines(page.locator('main .card-list:not(.card-list-joined) > .card-emphasis').first())
  expect(apart.sides, 'frame of an emphasis card that stands apart').toEqual([line, line, line, line])
  expect(apart.shadow, 'shadow of an emphasis card that stands apart').toBe('none')

  // Joined emphasis cards: the list draws the lines at its top and its start, every card those at
  // its end and its bottom, and no gap lies between them.
  const list = page.locator('main .card-list-joined').first()
  const block = await lines(list)
  expect(block.gaps, 'gaps between joined emphasis cards').toBe('0px 0px')
  expect([block.sides[0], block.sides[3]], 'lines at the top and the start of the list').toEqual([line, line])
  for (const card of await list.locator('> .card').all()) {
    const parts = await lines(card)
    expect([parts.sides[1], parts.sides[2]], 'lines at the end and the bottom of an emphasis card').toEqual([line, line])
    expect(parts.sides[0].split(' ')[1], 'no line at the top of an emphasis card').toBe('0px')
    expect(parts.shadow, 'shadow of an emphasis card').toBe('none')
  }

  // Under a pointer, while pressed and with the focus the frame takes the system color of selection
  // and grows to 2 px inside the card, where the shadow cannot grow: a new hue alone would hardly show
  // a state (1.4 : 1 in the light theme). At rest the card has its frame of 1 px and no outline.
  const highlight = await resolve(page, 'Highlight')
  const state = () =>
    raised.evaluate((element) => {
      const computed = getComputedStyle(element)
      const outline =
        computed.outlineStyle === 'none'
          ? 'none'
          : `${computed.outlineStyle} ${computed.outlineWidth} ${computed.outlineColor} ${computed.outlineOffset}`
      return `${computed.borderTopColor} | ${outline}`
    })
  const marked = `${highlight} | solid 2px ${highlight} -2px`
  const pointed = marked
  const rest = () =>
    raised.evaluate((element) => {
      const computed = getComputedStyle(element)
      return `${computed.borderTopStyle} ${computed.borderTopWidth} ${computed.borderTopColor} | ${computed.outlineStyle}`
    })
  const resting = `${line} | none`
  expect(await rest(), 'frame at rest').toBe(resting)
  const text = raised.locator('p')
  await text.scrollIntoViewIfNeeded()
  const box = (await text.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await expect.poll(state, { message: 'frame under a pointer' }).toBe(pointed)
  // Pressed: the button held down on the card while the pointer leaves it; released elsewhere, it
  // opens nothing.
  await page.mouse.down()
  await page.mouse.move(0, 0)
  await expect.poll(state, { message: 'frame while pressed' }).toBe(marked)
  await page.mouse.up()
  await expect.poll(rest, { message: 'frame at rest again' }).toBe(resting)
  await page.keyboard.press('Shift')
  await raised.locator('.card-title a').focus()
  await expect.poll(state, { message: 'frame with the focus' }).toBe(marked)
  await context.close()
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode with more contrast, every card has a frame in the color of lines on the page${colorScheme === 'light' ? ', an emphasis card in its own surface' : ''}`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme, contrast: 'more' })
    await page.goto('/komponenten/card')
    // Resolved on the page: the roles of an emphasis card would turn the color white.
    const color = await resolve(page, 'var(--dbf-color-role-border)')
    const surface = await resolve(page, 'var(--dbf-color-role-background)')
    const [line, ground] = await Promise.all([painted(page, [surface, color]), painted(page, [surface])])
    expect(ratio(luminance(line), luminance(ground)), 'lines on the page').toBeGreaterThanOrEqual(4.5)
    const plain = `solid 1px ${color}`
    // In light mode the navy stands out by 14.2 : 1 on its own; a gray frame would blur its edge.
    const emphasis = colorScheme === 'light' ? `solid 1px ${await resolve(page, 'var(--dbf-color-role-surface-emphasis)')}` : plain
    for (const [selector, expected] of [
      ['main .card-raised', plain],
      ['main .card-list:not(.card-list-joined) > .card-emphasis', emphasis],
      ['main .card-list-joined > .card-emphasis', emphasis],
    ] as const) {
      const frame = await lines(page.locator(selector).first())
      expect(frame.sides, `frame of ${selector} with more contrast`).toEqual([expected, expected, expected, expected])
    }
    // Under a pointer the frame of a card with a link grows to 2 px: the color of links differs from
    // the darker frame by only about 2 : 1.
    const raised = page.locator('main .card-raised').first()
    const link = await raised.evaluate((card) => {
      const probe = document.createElement('span')
      probe.style.color = 'var(--dbf-color-role-link)'
      card.append(probe)
      const color = getComputedStyle(probe).color
      probe.remove()
      return color
    })
    const text = raised.locator('p')
    await text.scrollIntoViewIfNeeded()
    const box = (await text.boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await expect
      .poll(() =>
        raised.evaluate((element) => {
          const computed = getComputedStyle(element)
          return `${computed.borderTopColor} | ${computed.outlineStyle} ${computed.outlineWidth} ${computed.outlineColor} ${computed.outlineOffset}`
        }),
      )
      .toBe(`${link} | solid 2px ${link} -2px`)
  })
}

for (const [mode, contrast] of [
  ['light', 'no-preference'],
  ['dark', 'no-preference'],
  ['light', 'more'],
  ['dark', 'more'],
  ['forced', 'no-preference'],
] as const) {
  test(`in ${mode === 'forced' ? 'a contrast theme' : `${mode} mode`}${contrast === 'more' ? ' with more contrast' : ''}, the demonstrations of a card under a pointer and with the focus look like the real states`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      colorScheme: mode === 'dark' ? 'dark' : 'light',
      forcedColors: mode === 'forced' ? 'active' : 'none',
      contrast,
    })
    const page = await context.newPage()
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/komponenten/card')
    const look = (card: Locator) =>
      card.evaluate((element) => {
        const computed = getComputedStyle(element)
        const title = getComputedStyle(element.querySelector('.card-title a')!)
        return {
          frame: `${computed.borderTopStyle} ${computed.borderTopWidth} ${computed.borderTopColor}`,
          outline: `${computed.outlineStyle} ${computed.outlineWidth} ${computed.outlineColor} ${computed.outlineOffset}`,
          shadow: computed.boxShadow,
          title: `${title.color} ${title.textDecorationLine} ${title.textDecorationThickness}`,
        }
      })
    const demo = await look(page.locator('main .card-raised.demo-pointer'))
    // A real card of the first example, under a pointer on its text; the transition ends first.
    const real = page.locator('main .card-raised', { has: page.getByRole('link', { name: 'Anbietervergleich', exact: true }) }).first()
    const text = real.locator('p')
    await text.scrollIntoViewIfNeeded()
    const box = (await text.boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await expect.poll(() => look(real), { message: 'a card under a pointer' }).toEqual(demo)

    // The demonstration of the focus: the card as with the focus on its title, and the title with the
    // focus indicator, compared with a card whose title has the focus from the keyboard.
    const withRing = (card: Locator) =>
      Promise.all([
        look(card),
        card.locator('.card-title a').evaluate((element) => {
          const computed = getComputedStyle(element)
          return `${computed.outlineStyle} ${computed.outlineWidth} ${computed.outlineColor} ${computed.outlineOffset} | ${computed.boxShadow}`
        }),
      ])
    const focusDemo = await withRing(page.locator('main .card-raised:has(.demo-focus)'))
    await page.mouse.move(0, 0)
    await page.keyboard.press('Shift')
    await real.locator('.card-title a').focus()
    await expect.poll(() => withRing(real), { message: 'a card with the focus on its title' }).toEqual(focusDemo)
    await context.close()
  })
}

for (const contrast of ['no-preference', 'more'] as const)
test(`on paper, a card has no shadow and no state and does not break across pages, and joined emphasis cards form one block${contrast === 'more' ? ', also with more contrast' : ''}`, async ({
  page,
}) => {
  await page.emulateMedia({ media: 'print', contrast })
  await page.goto('/komponenten/card')
  // Someone prints while the pointer rests on one card and another has the focus: on paper neither
  // shows a state.
  const first = page.locator('main .card-raised', { has: page.getByRole('link', { name: 'Overlay-Tools sind keine Lösung', exact: true }) }).first()
  const second = page.locator('main .card-raised', { has: page.getByRole('link', { name: 'Anbietervergleich', exact: true }) }).first()
  await first.locator('p').scrollIntoViewIfNeeded()
  const words = (await first.locator('p').boundingBox())!
  await page.mouse.move(words.x + words.width / 2, words.y + words.height / 2)
  expect(await first.locator('.card-title a').evaluate((element) => element.matches(':hover')), 'the pointer on a card').toBe(true)
  await page.keyboard.press('Shift')
  await second.locator('.card-title a').focus()
  for (const selector of ['main .card-raised', 'main .card-list-joined > .card-emphasis', 'main .card-list:not(.card-list-joined) > .card-emphasis']) {
    const style = await page
      .locator(selector)
      .first()
      .evaluate((element) => {
        const computed = getComputedStyle(element)
        return { shadow: computed.boxShadow, breaks: computed.breakInside }
      })
    expect(style.shadow, `shadow of ${selector}`).toBe('none')
    expect(style.breaks, `break inside ${selector}`).toBe('avoid')
  }
  // The frame of a plain card in the gray of separators, also under the pointer and with the
  // focus, and no focus indicator on the title.
  const line = `solid 1px ${await resolve(page, 'var(--dbf-color-role-border)')}`
  for (const card of [first, second]) {
    expect((await lines(card)).sides, 'frame of a plain card').toEqual([line, line, line, line])
    expect(await card.evaluate((element) => getComputedStyle(element).outlineStyle), 'outline of a card').toBe('none')
  }
  const ring = await second
    .locator('.card-title a')
    .evaluate((element) => `${getComputedStyle(element).outlineStyle} | ${getComputedStyle(element).boxShadow}`)
  expect(ring, 'focus indicator of a title on paper').toBe('none | none')
  // An emphasis card that stands apart: the same gray frame on every side. With more contrast it was white once.
  const apart = page.locator('main .card-list:not(.card-list-joined) > .card-emphasis').first()
  const frame = (await lines(apart)).sides
  expect(frame, 'the gray frame around an emphasis card that stands apart').toEqual([line, line, line, line])
  // Joined emphasis cards: every line of the block in one color, which is not the color of the text.
  const list = page.locator('main .card-list-joined').first()
  const block = await lines(list)
  expect(block.gaps, 'gaps between joined emphasis cards').toBe('0px 0px')
  const cards = await list.locator('> .card').all()
  const joint = (await lines(cards[0])).sides[2]
  const text = await cards[0].evaluate((element) => getComputedStyle(element).color)
  expect(joint.startsWith('solid 1px '), 'line below an emphasis card').toBe(true)
  expect(joint.endsWith(text), 'a line in the color of the text').toBe(false)
  expect([block.sides[0], block.sides[3]], 'lines at the top and the start of the list').toEqual([joint, joint])
  for (const card of cards) {
    const parts = (await lines(card)).sides
    expect(parts[0].split(' ')[1], 'no line at the top of an emphasis card').toBe('0px')
    expect([parts[1], parts[2]], 'lines at the end and the bottom of an emphasis card').toEqual([joint, joint])
  }
})

for (const { width, textSize } of [
  { width: 320, textSize: 16 },
  { width: 390, textSize: 16 },
  { width: 390, textSize: 32 },
]) {
  test(`at ${width} px and ${textSize * 6.25} % text, the link in the title of a card is one box around all its lines, as wide as its words at most`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/card')
    if (textSize !== 16) await setTextSize(page, textSize)
    const links = await page.locator('main .card-title a').evaluateAll((elements) =>
      elements.map((link) => {
        const words = document.createRange()
        words.selectNodeContents(link)
        // Every line of the words has a rectangle of its own; hidden words take one pixel.
        const lines = new Set([...words.getClientRects()].filter((line) => line.width > 1).map((line) => Math.round(line.top)))
        const title = link.parentElement!
        return {
          title: link.textContent,
          boxes: link.getClientRects().length,
          lines: lines.size,
          isWhole: [...title.childNodes].every((node) => node === link || !node.textContent?.trim()),
          room: title.getBoundingClientRect().width - link.getBoundingClientRect().width,
        }
      }),
    )
    expect(links.length).toBeGreaterThanOrEqual(6)
    expect(links.filter((link) => link.boxes !== 1), 'links with a ring around every line').toEqual([])
    expect(links.filter((link) => !link.isWhole), 'titles with words beside their link').toEqual([])
    expect(links.filter((link) => link.lines > 1).length, 'titles of several lines').toBeGreaterThan(0)
    // A short title keeps a ring around its words alone, not around the whole line.
    expect(links.filter((link) => link.lines === 1 && link.room < 1), 'short titles whose ring is as wide as the card').toEqual([])
  })
}

for (const { width, textSize } of [
  { width: 320, textSize: 16 },
  { width: 1280, textSize: 16 },
  { width: 320, textSize: 32 },
]) {
  test(`at ${width} px and ${textSize * 6.25} % text, joined cards have seams, other cards stand apart, and the cards of a row are equally wide and high, within their list`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/komponenten/card')
    if (textSize !== 16) await setTextSize(page, textSize)
    const lists = await page.locator('main .card-list').evaluateAll((elements) =>
      elements.map((list) => {
        const edges = list.getBoundingClientRect()
        const boxes = [...list.children].map((card) => card.getBoundingClientRect())
        const outside = boxes.filter((box) => box.left < edges.left - 0.5 || box.right > edges.right + 0.5).length
        const rows = new Map<number, DOMRect[]>()
        for (const box of boxes) rows.set(Math.round(box.top), [...(rows.get(Math.round(box.top)) ?? []), box])
        const gaps: number[] = []
        for (const row of rows.values()) {
          for (let index = 1; index < row.length; index++) gaps.push(Math.round(row[index].left - row[index - 1].right))
        }
        const tops = [...rows.keys()].sort((a, b) => a - b)
        for (let index = 1; index < tops.length; index++) {
          const above = rows.get(tops[index - 1])!
          const below = rows.get(tops[index])!
          gaps.push(Math.round(Math.min(...below.map((box) => box.top)) - Math.max(...above.map((box) => box.bottom))))
        }
        return {
          outside,
          overflow: list.scrollWidth - list.clientWidth,
          joined: list.classList.contains('card-list-joined'),
          rows: [...rows.values()].map((row) => row.length),
          widths: [...rows.values()].map((row) => row.map((box) => Math.round(box.width))),
          heights: [...rows.values()].map((row) => row.map((box) => Math.round(box.height))),
          gaps,
        }
      }),
    )
    expect(lists.length).toBeGreaterThanOrEqual(6)
    // Seams of 0.25 rem and gaps of 1.5 rem, which grow with the text.
    const rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))
    for (const list of lists) {
      expect(list.outside, 'cards that run out of their list').toBe(0)
      expect(list.overflow, 'width that the list overflows').toBeLessThanOrEqual(0)
      for (const gap of list.gaps) expect(gap, list.joined ? 'seam between joined cards' : 'gap between cards').toBe(Math.round((list.joined ? 0.25 : 1.5) * rem))
      for (const row of list.widths) expect(new Set(row).size, 'widths of the cards of a row').toBe(1)
      for (const row of list.heights) expect(new Set(row).size, 'heights of the cards of a row').toBe(1)
      if (list.rows.some((count) => count > 1)) expect(list.rows, 'no card alone in a row').not.toContain(1)
    }
  })
}
