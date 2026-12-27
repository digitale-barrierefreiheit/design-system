/**
 * What lies above a page or explains one of its controls: dialog, popover, tooltip and callout (D-094), with the
 * HTML and the scripts that their pages print. What the engines do in ways of their own stands in above-page.ts and
 * runs in all three; here follows what one engine shows for all: what screen readers get, the colors above a
 * band, pictures that look like the real thing, large text, contrast themes, the lines and the foot of a callout, and
 * what is there without a script.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import {
  checkCallout,
  checkDialog,
  checkDialogAtBottom,
  checkDialogCross,
  checkDialogError,
  checkDialogFromPopover,
  checkDialogHaste,
  checkDialogPlace,
  checkDialogRing,
  checkNothingAboveOnPaper,
  checkPopover,
  checkPopoverPlaces,
  checkPopoverScroll,
  checkSessionDialog,
  checkTooltip,
  checkTooltipChanges,
  checkTooltipInDialog,
  crossFaults,
  DOUBLE_CLICK,
  drawn,
  nameSign,
  openAbove,
  placeOf,
  sample,
  script,
  symbolButton,
} from './above-page'
import { accessibleElements } from './accessibility-tree'
import { computed } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'

test('a dialog keeps the focus inside and gives it back, and only its action sends the form', ({
  page,
}) => checkDialog(page))
test('a dialog stands in the middle of the window and begins at its title in a low one', ({
  page,
}) => checkDialogPlace(page))
test('a dialog at the lower edge of a phone is as wide as the window, begins at the text of the page and leaves room below its buttons', ({
  page,
}) => checkDialogAtBottom(page))
test('a dialog as large as the window shows its own focus inside its edges, on every side', ({
  page,
}) => checkDialogRing(page))
test('the cross of a dialog closes it like „Abbrechen“, stands in the corner or on the line of the title and covers nothing', ({
  page,
}) => checkDialogCross(page))
test('a double click and a held Enter key open a dialog once and do nothing in it', ({ page }) =>
  checkDialogHaste(page))
test('after a dialog from a popover the focus is on the button of the popover', ({ page }) =>
  checkDialogFromPopover(page))
test('an error in a dialog is heard also where the field already has the focus', ({ page }) =>
  checkDialogError(page))
test('the button and the Escape key both extend a session, until its time is up', ({ page }) =>
  checkSessionDialog(page))
test('a popover opens and closes with its button, and closes once the focus has left it', ({
  page,
}) => checkPopover(page))
test('a popover scrolls to its end and keeps its place when its last setting changes', ({ page }) =>
  checkPopoverScroll(page))
test('a popover stands at its button and inside the window at every place', ({ page }) =>
  checkPopoverPlaces(page))
test('a tooltip names a symbol for the pointer and for the keyboard', ({ page }) =>
  checkTooltip(page))
test('a tooltip follows its control and gives way to a click and to the Escape key', ({ page }) =>
  checkTooltipChanges(page))
test('the Escape key closes a tooltip before the dialog around it', ({ page }) =>
  checkTooltipInDialog(page))
test('a callout closes for good and gives the focus to what it explains', ({ page }) =>
  checkCallout(page))
test('nothing above a page is printed', ({ page }) => checkNothingAboveOnPaper(page))

test('screen readers get the names, the question and nothing twice', async ({ page }) => {
  await openAbove(
    page,
    `${sample('dialog')}${sample('popover')}<div class="actions">${sample('tooltip')}</div>${sample('callout').replace(' hidden', '')}`,
    ['dialog', 'popover', 'tooltip'],
  )
  const [close] = await accessibleElements(page, '.callout button')
  expect([close.name, close.description]).toEqual([
    'Hinweis schließen',
    'Neu: Du kannst dir die Termine jetzt auch als Kalender ansehen.',
  ])
  const button = page.locator('.popover-button')
  expect((await accessibleElements(page, '.popover-button'))[0].state('expanded')).toBe('false')
  await button.click()
  expect((await accessibleElements(page, '.popover-button'))[0].state('expanded')).toBe('true')
  const [popover] = await accessibleElements(page, '.popover')
  expect([popover.role, popover.name]).toEqual(['group', 'Untertitel einstellen'])
  await page.keyboard.press('Escape')

  await page.getByRole('button', { name: 'Drucken' }).hover()
  await expect(nameSign(page)).toHaveText('Drucken')
  const [print] = await accessibleElements(page, '.button-quiet:has(> .icon-print)')
  expect([print.name, print.description]).toEqual(['Drucken', ''])
  expect(await heard(page, 'Drucken'), 'how often a screen reader finds the name').toBe(1)
  await page.keyboard.press('Escape')

  await page.locator('[commandfor]').press('Enter')
  const [dialog] = await accessibleElements(page, 'dialog')
  expect([dialog.role, dialog.name, dialog.description, dialog.state('modal')]).toEqual([
    'dialog',
    'Entwurf löschen?',
    'Der Text ist dann weg. Du kannst ihn nicht zurückholen.',
    'true',
  ])
})

/** How often a text stands in what screen readers get of a page. */
const heard = async (page: Page, text: string): Promise<number> => {
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  return nodes.filter(
    ({ ignored, role, name }) =>
      !ignored && role?.value === 'StaticText' && String(name?.value).trim() === text,
  ).length
}

/** The modes of the screen in which a surface above a band has to keep the colors of the page. */
const MODES = [
  { colorScheme: 'light', contrast: 'no-preference' },
  { colorScheme: 'dark', contrast: 'no-preference' },
  { colorScheme: 'light', contrast: 'more' },
  { colorScheme: 'dark', contrast: 'more' },
] as const

test('a dialog and a popover that belong to a band have the colors of the page', async ({
  page,
}) => {
  const surfaces = `${sample('dialog').replace('<p id', '<p><a href="/">Papierkorb</a></p><p id')}${sample('popover')}`
  const copy = (band: string) =>
    `<section class="${band}">${surfaces.replaceAll(/(id|for|by|target)="(?!show)([\w-]+)"/g, `$1="${band}-$2"`)}</section>`
  const bands = ['page', 'band-calm', 'band-emphasis']
  await openAbove(page, bands.map(copy).join(''), [])
  const read = (band: string, selector: string) =>
    page.locator(`section.${band} ${selector}`).evaluate((surface) => {
      const colors: Record<string, string> = {}
      for (const element of [surface, ...surface.querySelectorAll('*')]) {
        const style = getComputedStyle(element)
        const name = `${element.localName}.${element.className}`
        colors[name] = [style.color, style.backgroundColor, style.borderTopColor].join(' ')
      }
      return colors
    })
  for (const mode of MODES) {
    await page.emulateMedia(mode)
    for (const selector of ['dialog', '.popover']) {
      const onPage = await read('page', selector)
      for (const band of bands.slice(1)) {
        const where = `${selector} of ${band}, ${mode.colorScheme}, contrast ${mode.contrast}`
        expect(await read(band, selector), where).toEqual(onPage)
      }
    }
  }
})

test('settings in a popover have room for two segments side by side', async ({ page }) => {
  const segments = `<fieldset class="segmented-button" role="radiogroup"><legend>Größe der Untertitel</legend>
    <label class="segment"><input class="segment-control" type="radio" name="size" checked>Normal</label>
    <label class="segment"><input class="segment-control" type="radio" name="size">Groß</label></fieldset>`
  await openAbove(page, sample('popover').replace('<label', `${segments}<label`), [])
  await page.locator('.popover-button').click()
  const tops = await page
    .locator('.popover .segment')
    .evaluateAll((all) => all.map((segment) => Math.round(segment.getBoundingClientRect().top)))
  expect(tops).toHaveLength(2)
  expect(tops[0], 'in one row').toBe(tops[1])
  const { width } = await placeOf(page.locator('.popover'))
  expect(width).toBe(432)
})

/** What a picture and the real thing have in common: the size of the surface and where each part stands in it. */
const parts = (surface: Element) => {
  const origin = surface.getBoundingClientRect()
  const { color, backgroundColor, borderTopColor, borderTopWidth } = getComputedStyle(surface)
  return {
    surface: [origin.width, origin.height].map(Math.round),
    look: [color, backgroundColor, borderTopColor, borderTopWidth],
    parts: [...surface.querySelectorAll('*')].map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect()
      const { fontSize, fontWeight, color } = getComputedStyle(element)
      const box = [x - origin.x, y - origin.y, width, height].map(Math.round)
      return [element.className, ...box, fontSize, fontWeight, color].join(' ')
    }),
  }
}

/** The real dialog with the content of a picture, open in the window as it is. */
const openLikePicture = (picture: Locator) =>
  picture.evaluateHandle((element) => {
    const dialog = document.createElement('dialog')
    dialog.className = element.className
    dialog.innerHTML = element.innerHTML
    document.querySelector('main .prose, main')!.append(dialog)
    dialog.showModal()
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    dialog.scrollTop = 0
    return dialog
  })

test('the pictures of a dialog look like the real thing, in a wide window as in small ones', async ({
  page,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/komponenten/dialog')
    const small = page.locator('.demo-window:is(.demo-window-phone, .demo-window-low) > .dialog')
    const pictures = page
      .locator('.demo-window > .dialog')
      .and(page.locator(':not(.demo-window-phone, .demo-window-low) > .dialog'))
    await expect(pictures).toHaveCount(7)
    await expect(small).toHaveCount(4)
    for (const picture of await pictures.all()) {
      const drawnOne = await picture.evaluate(parts)
      const real = await openLikePicture(picture)
      expect(drawnOne, `a dialog, ${colorScheme}`).toEqual(await real.evaluate(parts))
      await real.evaluate((dialog) => dialog.remove())
    }
    // All of them are 320 px wide: a phone, a window as low as a zoom of 400 % leaves it, where the real dialog
    // scrolls, and two phones with the dialog in the middle and at the lower edge.
    for (const [index, height] of [520, 256, 520, 520].entries()) {
      await page.setViewportSize({ width: 1280, height: 900 })
      const drawnOne = await small.nth(index).evaluate(parts)
      const at = await small.nth(index).evaluate((element) => {
        const window = element.parentElement!.getBoundingClientRect()
        const { left, top } = element.getBoundingClientRect()
        return [window.width, left - window.left, top - window.top].map(Math.round)
      })
      await page.setViewportSize({ width: 320, height })
      const real = await openLikePicture(small.nth(index))
      const realOne = await real.evaluate(parts)
      const { left, top } = await real.evaluate((dialog) => dialog.getBoundingClientRect())
      const where = `in a window ${height} px high, ${colorScheme}`
      expect(at, where).toEqual([320, ...[left, top].map(Math.round)])
      expect(drawnOne.parts, where).toEqual(realOne.parts)
      expect(drawnOne.look, where).toEqual(realOne.look)
      expect(drawnOne.surface[0], where).toBe(realOne.surface[0])
      if (height > 300) expect(drawnOne.surface, where).toEqual(realOne.surface)
      await real.evaluate((dialog) => dialog.remove())
    }
  }
})

test('the pictures of a popover look like the real thing', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/popover')
    const pictures = page.locator('.demo-popover-place > .popover')
    await expect(pictures).toHaveCount(2)
    for (const picture of await pictures.all()) {
      const drawnPopover = await picture.evaluate(parts)
      const gap = await picture.evaluate(
        (element) =>
          element.getBoundingClientRect().top -
          element.previousElementSibling!.getBoundingClientRect().bottom,
      )
      const realGap = await picture.evaluate(async (element) => {
        const copy = element.parentElement!.cloneNode(true) as HTMLElement
        copy.className = 'actions copy'
        document.querySelector('main .prose, main')!.prepend(copy)
        const [button, popover] = copy.children as unknown as [HTMLButtonElement, HTMLElement]
        popover.popover = 'auto'
        button.popoverTargetElement = popover
        button.click()
        await new Promise((done) => setTimeout(done, 100))
        return popover.getBoundingClientRect().top - button.getBoundingClientRect().bottom
      })
      expect(drawnPopover, `a popover, ${colorScheme}`).toEqual(
        await page.locator('.copy > .popover').evaluate(parts),
      )
      expect(gap, 'to its button').toBeCloseTo(realGap, 0)
      await page.locator('.copy').evaluate((copy) => copy.remove())
    }
  }
})

test('the button of an open popover is square and tinted, with a frame of twice its width with more contrast and in contrast themes', async ({
  page,
}) => {
  const look = (element: Element) => {
    const { color, backgroundColor, borderTopColor, borderRadius, outline, outlineOffset } =
      getComputedStyle(element)
    return { color, backgroundColor, borderTopColor, borderRadius, outline, outlineOffset }
  }
  /** Once its colors have changed: they take a moment. */
  const settled = (button: Locator) =>
    button.evaluate(async (element) => {
      await new Promise(requestAnimationFrame)
      await Promise.all(element.getAnimations({ subtree: true }).map(({ finished }) => finished))
    })
  for (const contrast of ['no-preference', 'more'] as const)
    for (const kind of ['button-secondary', 'button-quiet']) {
      const name = `${kind}, contrast ${contrast}`
      await page.emulateMedia({ contrast })
      await openAbove(page, sample('popover').replace('button-secondary', kind), ['popover'])
      const button = page.locator('.popover-button')
      const atRest = await button.evaluate(look)
      await button.hover()
      await settled(button)
      const underPointer = await button.evaluate(look)
      expect(underPointer.color, name).not.toBe(atRest.color)
      await button.click()
      await page.mouse.move(700, 600)
      await settled(button)
      const open = await button.evaluate(look)
      expect(open.borderRadius, name).toBe('0px')
      if (kind === 'button-secondary') expect(open, name).toEqual(underPointer)
      else expect(open.color, name).toBe(underPointer.color)
      expect(open.backgroundColor, name).not.toBe(atRest.backgroundColor)
      const isWide = contrast === 'more' && kind === 'button-secondary'
      expect(open.outline.includes('4px'), `${name}: a frame of twice its width`).toBe(isWide)
      await page.unroute('**/page-of-a-test')
    }

  // In the pictures, because Chrome gives a real button that somebody has clicked the highlight color itself.
  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
  await page.goto('/komponenten/popover')
  const [highlight] = await computed(page, ['Highlight'])
  const buttons = page.locator('.demo-popover-place > .popover-button')
  await expect(buttons).toHaveCount(2)
  for (const button of await buttons.all()) {
    const { borderTopColor, outline, outlineOffset } = await button.evaluate(look)
    expect([borderTopColor, outline, outlineOffset]).toEqual([
      highlight,
      `4px solid ${highlight}`,
      '-4px',
    ])
  }
})

test('a popover casts the shadow of a card on screens and none on paper', async ({ page }) => {
  await page.goto('/komponenten/popover')
  const shadow = () =>
    page
      .locator('.demo-popover-place > .popover')
      .first()
      .evaluate((element) => getComputedStyle(element).boxShadow)
  expect(await shadow()).toContain('4px 4px 0px 0px')
  await page.emulateMedia({ media: 'print' })
  expect(await shadow()).toBe('none')
})

test('the sign in a picture looks like the one that a script shows', async ({ page }) => {
  const look = (element: Element) => {
    const { color, backgroundColor, borderTopColor, borderTopWidth, fontSize, padding } =
      getComputedStyle(element)
    return { color, backgroundColor, borderTopColor, borderTopWidth, fontSize, padding }
  }
  /** Its size and where it stands from the control. */
  const place = (sign: Element, control: Element) => {
    const [a, b] = [sign.getBoundingClientRect(), control.getBoundingClientRect()]
    return [a.width, a.height, a.top - b.bottom, a.left - b.left].map(Math.round)
  }
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/tooltip')
    const picture = page.locator('.demo-tooltip').first()
    const drawnSign = await picture.locator('.demo-tooltip-sign').evaluate(look)
    const drawnPlace = await picture.evaluate(
      (element, place) =>
        new Function(`return (${place})(...arguments)`)(
          element.querySelector('.demo-tooltip-sign'),
          element.firstElementChild,
        ),
      place.toString(),
    )
    await openAbove(
      page,
      `<div class="actions">${symbolButton('search', 'Suchen')}${sample('tooltip')}</div>`,
      ['tooltip'],
    )
    const control = page.getByRole('button', { name: 'Drucken' })
    await control.hover()
    await expect(nameSign(page)).toHaveText('Drucken')
    expect(drawnSign, colorScheme).toEqual(await nameSign(page).evaluate(look))
    const realPlace = await control.evaluate(
      (element, place) =>
        new Function(`return (${place})(...arguments)`)(
          document.querySelector('.tooltip'),
          element,
        ),
      place.toString(),
    )
    expect(drawnPlace, colorScheme).toEqual(realPlace)
    await page.unroute('**/page-of-a-test')
  }
})

/** Words that do not stand on one line as a whole, and text beyond the end of its surface. */
const cutWords = (surface: Element) => {
  const cut: string[] = []
  const edge = surface.getBoundingClientRect()
  const walker = document.createTreeWalker(surface, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (node.parentElement!.closest('.visually-hidden, script')) continue
    if (!node.parentElement!.checkVisibility()) continue
    for (const { index, 0: word } of node.data.matchAll(/[^\s-]+-?/g)) {
      const range = new Range()
      range.setStart(node, index)
      range.setEnd(node, index + word.length)
      const rows = new Set([...range.getClientRects()].map(({ top }) => Math.round(top)))
      const { left, right } = range.getBoundingClientRect()
      if (rows.size > 1) cut.push(`broken: ${word}`)
      if (left < edge.left - 0.5 || right > edge.right + 0.5) cut.push(`outside: ${word}`)
    }
  }
  const clips = getComputedStyle(surface).overflowX !== 'visible'
  if (clips && surface.scrollWidth > surface.clientWidth + 1) cut.push('scrolls to the side')
  return cut
}

test('large text and wide spacing fit into a dialog, a popover, a tooltip and a callout', async ({
  page,
}) => {
  for (const [width, height, size, spaced] of [
    [390, 700, 32, false],
    [320, 568, 32, false],
    [320, 568, 16, true],
  ] as const) {
    const where = `${width} px, ${size === 32 ? '200 %' : 'text spacing'}`
    await page.setViewportSize({ width, height })
    await setTextSize(page, size)
    await openAbove(
      page,
      `${sample('callout').replace(' hidden', '')}${sample('dialog')}${sample('popover')}<div class="actions">${sample('tooltip')}</div>`,
      ['dialog', 'popover', 'tooltip'],
    )
    if (spaced) await page.addStyleTag({ content: TEXT_SPACING })
    // As much room at the sides as a page has
    await page.addStyleTag({ content: 'main { padding: 20px !important }' })
    expect(await page.locator('.callout').evaluate(cutWords), `callout, ${where}`).toEqual([])
    await page.locator('.popover-button').press('Enter')
    await drawn(page)
    expect(await page.locator('.popover').evaluate(cutWords), `popover, ${where}`).toEqual([])
    const popover = await placeOf(page.locator('.popover'))
    expect(popover.left, `popover, ${where}`).toBeGreaterThanOrEqual(7.5)
    expect(popover.right, `popover, ${where}`).toBeLessThanOrEqual(width - 7.5)
    await page.keyboard.press('Escape')
    await page.locator('[commandfor]').press('Enter')
    await drawn(page)
    expect(await page.locator('dialog').evaluate(cutWords), `dialog, ${where}`).toEqual([])
    const dialog = await placeOf(page.locator('dialog'))
    expect(dialog.left, `dialog, ${where}`).toBeGreaterThanOrEqual(7.5)
    // Where it scrolls, its frame lies right outside the window.
    expect(dialog.bottom, `dialog, ${where}`).toBeLessThanOrEqual(
      dialog.scrolls ? height + 2 : height,
    )
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Drucken' }).hover()
    await expect(nameSign(page)).toHaveText('Drucken')
    expect(await nameSign(page).evaluate(cutWords), `tooltip, ${where}`).toEqual([])
    await page.unroute('**/page-of-a-test')
  }
})

test('with large text and wide spacing a cross covers no word of a dialog and breaks none', async ({
  page,
}) => {
  const title = 'Mitgliedschaft wirklich beenden?'
  const withCross = sample('dialog', 3).replace(/Entwurf löschen\?/, title)
  const without = withCross.replace(
    /<button class="button-quiet dialog-close"[\s\S]*?<\/button>/,
    '',
  )
  expect(without, 'a dialog without the cross').not.toContain('dialog-close')
  for (const [width, height, size, spaced] of [
    [390, 700, 32, false],
    [412, 700, 32, false],
    [320, 568, 32, false],
    [320, 568, 16, true],
    [640, 700, 32, false],
    [1280, 720, 32, true],
  ] as const) {
    const where = `${width} px, ${size === 32 ? '200 %' : '100 %'}${spaced ? ', text spacing' : ''}`
    await page.setViewportSize({ width, height })
    await setTextSize(page, size)
    const cut: string[][] = []
    for (const body of [withCross, without]) {
      await openAbove(page, body, [])
      if (spaced) await page.addStyleTag({ content: TEXT_SPACING })
      const dialog = page.locator('dialog')
      await dialog.evaluate((element: HTMLDialogElement) => element.showModal())
      await drawn(page)
      cut.push(await dialog.evaluate(cutWords))
      if (body === withCross) expect(await crossFaults(dialog), where).toEqual([])
      await page.unroute('**/page-of-a-test')
    }
    expect(cut[0], `${where}: broken words with a cross, as without one`).toEqual(cut[1])
  }
})

test('a tooltip stays inside the window at each of its corners and above a control without room below', async ({
  page,
}) => {
  await page.setViewportSize({ width: 500, height: 400 })
  const corners = [
    'top: 4px; left: 4px',
    'top: 4px; right: 4px',
    'bottom: 4px; left: 4px',
    'bottom: 4px; right: 4px',
  ]
  const buttons = corners.map(
    (corner, index) =>
      `<div style="position: fixed; ${corner}">${symbolButton('theme-system', `Farben wie dein Gerät ${index}`, `id="corner-${index}"`)}</div>`,
  )
  await openAbove(page, buttons.join(''), ['tooltip'])
  for (const [index, corner] of corners.entries()) {
    const control = page.locator(`#corner-${index}`)
    await control.hover()
    await expect(nameSign(page)).toHaveText(`Farben wie dein Gerät ${index}`)
    const [sign, button] = [await placeOf(nameSign(page)), await placeOf(control)]
    const sides = [sign.left, sign.top, 500 - sign.right, 400 - sign.bottom]
    expect(Math.min(...sides), corner).toBeGreaterThanOrEqual(3.5)
    if (corner.startsWith('top')) expect(sign.top, corner).toBeGreaterThan(button.bottom)
    else expect(sign.bottom, corner).toBeLessThan(button.top)
  }
})

test('a finger brings no tooltip', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, hasTouch: true })
  const page = await context.newPage()
  await openAbove(page, `<div class="actions">${sample('tooltip')}</div>`, ['tooltip'])
  const button = page.getByRole('button', { name: 'Drucken' })
  await button.tap()
  await page.waitForTimeout(450)
  await expect(nameSign(page)).toHaveCount(0)
  // A finger that rests: on websites it opens the menu of the browser or selects, and brings no name.
  const { left, top } = await placeOf(button)
  const cdp = await context.newCDPSession(page)
  const touchPoints = [{ x: left + 20, y: top + 20 }]
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints })
  await page.waitForTimeout(450)
  await expect(nameSign(page), 'under a finger that rests').toHaveCount(0)
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await context.close()
})

test('a contrast theme shows with a line where each of them ends', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', colorScheme: 'dark' })
  await openAbove(
    page,
    `${sample('callout')
      .replace(' hidden', '')
      .replace(
        /<script.*?<\/script>/,
        '',
      )}${sample('dialog')}${sample('popover')}<div class="actions">${sample('tooltip')}</div>`,
    ['dialog', 'popover', 'tooltip'],
  )
  const [text] = await computed(page, ['CanvasText'])
  const frame = (selector: string) =>
    page.locator(selector).evaluate((element) => {
      const style = getComputedStyle(element)
      return [style.borderTopColor, style.borderTopStyle, parseFloat(style.borderTopWidth) >= 1]
    })
  expect(await frame('.callout')).toEqual([text, 'solid', true])
  await page.locator('.popover-button').click()
  expect(await frame('.popover')).toEqual([text, 'solid', true])
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Drucken' }).hover()
  await expect(nameSign(page)).toHaveText('Drucken')
  expect(await frame('.tooltip')).toEqual([text, 'solid', true])
  await page.locator('[commandfor]').click()
  expect(await frame('dialog')).toEqual([text, 'solid', true])
})

test('people who have zoomed in with two fingers see the title of a dialog and what has the focus', async ({
  page,
}) => {
  const zoom = await page.context().newCDPSession(page)
  for (const [width, height, pageScaleFactor] of [
    [390, 700, 2],
    [390, 700, 3],
    [320, 568, 2],
  ]) {
    await page.setViewportSize({ width, height })
    await openAbove(page, `<div style="block-size: 60rem"></div>${sample('dialog')}`, ['dialog'])
    await page.locator('main > button').scrollIntoViewIfNeeded()
    await zoom.send('Emulation.setPageScaleFactor', { pageScaleFactor })
    await page.locator('main > button').press('Enter')
    await expect(page.locator('dialog [autofocus]')).toBeFocused()
    const seen = await page.evaluate(() => {
      const { offsetTop, height } = visualViewport!
      const title = document.querySelector('dialog .dialog-title')!.getBoundingClientRect()
      const focused = document.activeElement!.getBoundingClientRect()
      return { above: title.top - offsetTop, below: offsetTop + height - focused.bottom }
    })
    const size = `${width} × ${height}, ${pageScaleFactor} times as large`
    expect(seen.above, `${size}: the title`).toBeGreaterThanOrEqual(-0.5)
    expect(seen.below, `${size}: what has the focus`).toBeGreaterThanOrEqual(-0.5)
    await zoom.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
  }
})

test('the page behind a dialog does not scroll with the wheel', async ({ page }) => {
  await openAbove(page, `${sample('dialog')}<p style="block-size: 200vh">Mehr Text</p>`, ['dialog'])
  await page.locator('[commandfor]').click()
  for (const [x, y] of [
    [20, 20],
    [640, 360],
  ]) {
    await page.mouse.move(x, y)
    await page.mouse.wheel(0, 400)
    await page.waitForTimeout(200)
    expect(await page.evaluate(() => scrollY), `the wheel at ${x}, ${y}`).toBe(0)
  }
})

test('a callout moves nothing as the page appears', async ({ page }) => {
  await page.route('**/callout.js', (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: `new PerformanceObserver((list) => { window.shifts = (window.shifts ?? 0) + list.getEntries().length }).observe({ type: 'layout-shift', buffered: true });\n${script('callout')}`,
    }),
  )
  await openAbove(page, `<h1>Termine</h1>${sample('callout')}<p>Mehr Text</p>`, [])
  await expect(page.locator('.callout')).toBeVisible()
  await drawn(page)
  await page.waitForTimeout(200)
  expect(await page.evaluate(() => (window as { shifts?: number }).shifts ?? 0)).toBe(0)
})

test('without JavaScript a callout is missing, because nothing could close it', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false })
  const page = await context.newPage()
  await openAbove(page, sample('callout'), [])
  await expect(page.getByRole('radio', { name: 'Kalender' })).toBeVisible()
  await expect(page.locator('.callout')).toBeHidden()
  await context.close()
})

test('a button that is not available and names no dialog opens none', async ({ page }) => {
  const body = sample('dialog').replace(
    /command="show-modal" commandfor="[\w-]+"/,
    'aria-disabled="true"',
  )
  await openAbove(page, body, ['dialog'])
  const button = page.locator('main > button')
  await expect(button).toHaveAttribute('aria-disabled', 'true')
  await button.click({ force: true })
  await button.press('Enter')
  await expect(page.locator('dialog')).toBeHidden()
})

test('the region that waits for a notice takes no room in a dialog', async ({ page }) => {
  const heights = []
  for (const region of [
    '',
    '<div aria-live="polite"></div>',
    '<div role="status"></div>',
    '<div role="alert"></div>',
  ]) {
    await openAbove(page, sample('dialog').replace('</dialog>', `${region}</dialog>`), ['dialog'])
    await page.locator('[commandfor]').click()
    heights.push((await placeOf(page.locator('dialog'))).height)
    await page.unroute('**/page-of-a-test')
  }
  expect(new Set(heights).size, `heights: ${heights.join(', ')} px`).toBe(1)
})

test('a tooltip has the same colors on every surface', async ({ page }) => {
  for (const mode of MODES) {
    await page.emulateMedia(mode)
    const seen = []
    for (const band of ['', 'band-calm', 'band-emphasis']) {
      await openAbove(page, `<section class="${band}">${sample('tooltip')}</section>`, ['tooltip'])
      await page.getByRole('button', { name: 'Drucken' }).hover()
      await expect(nameSign(page)).toHaveText('Drucken')
      seen.push(
        await nameSign(page).evaluate((sign) => {
          const { color, backgroundColor, borderTopColor } = getComputedStyle(sign)
          return [color, backgroundColor, borderTopColor].join(' ')
        }),
      )
      await page.unroute('**/page-of-a-test')
    }
    expect(new Set(seen).size, `${mode.colorScheme}, ${mode.contrast}: ${seen.join(' | ')}`).toBe(1)
  }
})

test('the signs in the header of the manual stand as far from their button as a tooltip', async ({
  page,
}) => {
  await page.goto('/')
  const control = page.locator('.color-scheme')
  await control.locator('.segment').first().hover()
  const sign = page.locator('.color-scheme-sign').first()
  await expect(sign).toBeVisible()
  expect(Math.round((await placeOf(sign)).top - (await placeOf(control)).bottom)).toBe(8)
})

/**
 * What a screenshot shows of the lines of a callout: for each CSS pixel along a line whether it has the color of the
 * line. Pictures alone show a gap between two lines, or a foot on the wrong side.
 */
const linesOf = async (page: Page, scale: number) => {
  const callout = page.locator('.callout')
  const box = (await callout.boundingBox())!
  const clip = { x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 48 }
  const image = await page.screenshot({ clip })
  return callout.evaluate(
    async (element, { data, scale, box }) => {
      const picture = new Image()
      picture.src = `data:image/png;base64,${data}`
      await picture.decode()
      const canvas = document.createElement('canvas')
      canvas.width = picture.width
      canvas.height = picture.height
      const context = canvas.getContext('2d', { willReadFrequently: true })!
      context.drawImage(picture, 0, 0)
      const probe = document.createElement('canvas').getContext('2d')!
      probe.fillStyle = getComputedStyle(element).borderTopColor
      probe.fillRect(0, 0, 1, 1)
      const wanted = probe.getImageData(0, 0, 1, 1).data
      const isLine = (x: number, y: number) => {
        const { data } = context.getImageData(
          Math.round((x + 8) * scale),
          Math.round((y + 8) * scale),
          1,
          1,
        )
        return [0, 1, 2].every((part) => Math.abs(data[part] - wanted[part]) < 24)
      }
      const isRight = getComputedStyle(element).direction === 'rtl'
      const at = (x: number) => (isRight ? box.width - x - 1 / scale : x)
      const steps = (from: number, to: number) =>
        Array.from({ length: Math.floor((to - from) * scale) }, (_, step) => from + step / scale)
      const runs = (cells: boolean[]) =>
        cells.reduce((n, on, i) => n + Number(on && !cells[i - 1]), 0)
      // The line at the start, from above the callout to below its foot, 1 px inside
      const start = steps(-4, box.height + 36).map((y) => isLine(at(1), y))
      // The lower edge, in the middle of its line
      const lower = steps(0, box.width).map((x) => isLine(at(x), box.height - 1))
      // What stands beside the foot, in its middle
      const foot = steps(0, 60).map((x) => isLine(at(x), box.height + 11))
      const length = (cells: boolean[]) => cells.filter(Boolean).length / scale
      return {
        start: { runs: runs(start), length: length(start) },
        gap: lower.slice(Math.ceil(5 * scale), Math.floor(15 * scale)).some(Boolean),
        lower: { runs: runs(lower), length: length(lower) },
        foot: { runs: runs(foot), length: length(foot) },
      }
    },
    { data: image.toString('base64'), scale, box },
  )
}

test('all words of a callout begin on one line, and its lines grow with the text', async ({
  page,
}) => {
  /** Where the words of an element begin, in CSS pixels from the edge of the window. */
  const startOf = (element: Locator) =>
    element.evaluate((node) => {
      const range = document.createRange()
      range.selectNodeContents(node)
      return range.getClientRects()[0].left
    })
  for (const [size, lines] of [
    [16, ['2px', '4px']],
    [32, ['4px', '8px']],
  ] as const)
    for (const forcedColors of ['none', 'active'] as const) {
      const where = `${size === 32 ? '200 % text' : '100 %'}, contrast theme ${forcedColors}`
      await setTextSize(page, size)
      await page.emulateMedia({ forcedColors })
      await openAbove(page, sample('callout').replace(' hidden', ''), [])
      const callout = page.locator('.callout')
      const button = callout.getByRole('button')
      const words = await startOf(callout.locator('p').first())
      // There „Hinweis schließen“ has a frame, which begins on that line instead.
      const start = forcedColors === 'active' ? (await placeOf(button)).left : await startOf(button)
      expect(Math.abs(start - words), `${where}: px from the text`).toBeLessThan(0.6)
      await expect(callout, where).toHaveCSS('border-top-width', lines[0])
      await expect(callout, where).toHaveCSS('border-left-width', lines[1])
      await page.unroute('**/page-of-a-test')
    }
})

test('the foot of a callout is the line at its start, running on past a gap in the lower edge', async ({
  browser,
  baseURL,
}) => {
  for (const [scale, dir, forcedColors] of [
    [1, 'ltr', 'none'],
    [1.25, 'ltr', 'none'],
    [1.5, 'rtl', 'none'],
    [2, 'ltr', 'active'],
  ] as const) {
    const context = await browser.newContext({ baseURL, deviceScaleFactor: scale, forcedColors })
    const page = await context.newPage()
    await openAbove(
      page,
      `<div dir="${dir}">${sample('callout')
        .replace(' hidden', '')
        .replace(/<script.*?<\/script>/, '')}</div>`,
      [],
    )
    await drawn(page)
    const { height, width } = await placeOf(page.locator('.callout'))
    const lines = await linesOf(page, scale)
    const where = `${dir}, ${scale * 100} %, contrast theme ${forcedColors}`
    expect(lines.start.runs, `${where}: one line without a gap`).toBe(1)
    expect(Math.abs(lines.start.length - height - 22), `${where}: length of the foot`).toBeLessThan(
      1.5,
    )
    expect(lines.gap, `${where}: a line in the gap beside the foot`).toBe(false)
    expect(lines.lower.runs, `${where}: the foot, then the lower edge`).toBe(2)
    expect(Math.abs(lines.lower.length - (width - 12)), `${where}: the lower edge`).toBeLessThan(2)
    expect([lines.foot.runs, Math.round(lines.foot.length)], `${where}: a foot of 4 px`).toEqual([
      1, 4,
    ])
    await context.close()
  }
})
