/**
 * What has to work in every engine where something lies above a page or explains one of its controls (D-094): the
 * dialog, the popover, the tooltip and the callout. The checks take the HTML and the scripts that the pages of
 * these components print for websites without Vue. The browser brings most of it along – it opens and closes, keeps
 * the focus in a dialog and gives it back –, and each engine does so in a way of its own: in Safari a button that people
 * click takes no focus, so nothing would come back to it, Chrome tries only the first five places for a
 * popover, Safari's engine scrolls nothing in a popover whose places have different limits, and a script that
 * stands right behind a callout is the next element for `nextElementSibling`.
 * Chromium runs these checks in above-page.e2e.spec.ts, the engines of Firefox and Safari in
 * engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { computed, shownAt } from './contrast'
import { tabKey } from './manual-navigation'
import { openWithStyles, samples } from './samples'

declare global {
  interface Window {
    /** How much of the line at the lower edge of a popover shows (`lineAtEdge()`). */
    dbfLineAtEdge(popover: Element): number | null
  }
}

/** The components whose pages print a sample and a script. */
export type Above = 'dialog' | 'popover' | 'tooltip' | 'callout'

/** A sample in HTML of a page, the first by default. */
export const sample = (name: Above, which = 0): string =>
  samples(`komponenten/${name}`, 'html')[which]

/** A script that a page prints, by default the one that every website needs. */
export const script = (name: Above, which = 0): string =>
  samples(`komponenten/${name}`, 'js')[which]

/**
 * The scripts take a click for the second one of a double click until 0.5 seconds after something has opened, and after
 * the click that has closed it.
 */
export const DOUBLE_CLICK = 550

/** In a dialog no click counts for a second after it has opened, because one there can delete something for good. */
export const DIALOG_OPENS = 1050

/** A button that shows only a symbol, as on the page of the tooltip. */
export const symbolButton = (icon: string, name: string, rest = ''): string =>
  `<button class="button-quiet" type="button" ${rest}><span class="icon icon-${icon}" aria-hidden="true"></span><span class="visually-hidden">${name}</span></button>`

/**
 * Opens a page of a test with the scripts of some components at its end. Its `<main>` can take the focus, as on every page
 * with the frame of a website or of an app: the browser gives it the focus with each click on words.
 *
 * @param page - The page.
 * @param body - HTML of its body.
 * @param names - The components whose scripts run.
 */
export const openAbove = (page: Page, body: string, names: Above[]): Promise<void> =>
  openWithStyles(
    page,
    `<main tabindex="-1" style="padding: 40px">${body}</main>${names.map((name) => `<script>${script(name)}</script>`).join('')}`,
  )

/** Waits until the page has been laid out, with whatever a script or the browser has just opened. */
export const drawn = (page: Page): Promise<unknown> =>
  page.evaluate(async () => {
    await document.fonts.ready
    for (let frame = 0; frame < 2; frame++) await new Promise(requestAnimationFrame)
  })

/** Holds a key, also with others such as „Alt+F10“, until the computer has repeated it several times. */
export const hold = async (page: Page, keys: string): Promise<void> => {
  const others = keys.split('+')
  const key = others.pop()!
  for (const other of others) await page.keyboard.down(other)
  for (let press = 0; press < 12; press++) await page.keyboard.down(key)
  await page.keyboard.up(key)
  for (const other of others) await page.keyboard.up(other)
}

/** Holds the Enter key until the computer has repeated it several times. */
export const holdEnter = (page: Page): Promise<void> => hold(page, 'Enter')

/** Lays a button of the page over the middle of a part, below whatever is above the page, and counts its clicks. */
async function layBehind(
  page: Page,
  part: Locator,
): Promise<{ at: [number, number]; clicks: () => Promise<number> }> {
  const { left, top, width, height } = await placeOf(part)
  await page.evaluate(
    (at) => {
      const behind = document.createElement('button')
      behind.id = 'behind'
      behind.type = 'button'
      behind.dataset.clicks = '0'
      behind.style.cssText = `position: fixed; left: ${at.left}px; top: ${at.top}px; width: ${at.width}px; height: ${at.height}px`
      behind.onclick = () => (behind.dataset.clicks = `${Number(behind.dataset.clicks) + 1}`)
      document.body.append(behind)
    },
    { left, top, width, height },
  )
  return {
    at: [left + width / 2, top + height / 2],
    clicks: async () => Number(await page.locator('#behind').getAttribute('data-clicks')),
  }
}

/**
 * How much of the line at the lower edge of a popover shows, as a share of its height, or `null` where the edge cuts no
 * line. In a page of a test it is `window.dbfLineAtEdge`.
 */
function lineAtEdge(popover: Element): number | null {
  const edge = popover.getBoundingClientRect().bottom - popover.clientTop
  const range = document.createRange()
  const words = document.createTreeWalker(popover, NodeFilter.SHOW_TEXT)
  let share: number | null = null
  while (words.nextNode()) {
    range.selectNode(words.currentNode)
    for (const { top, bottom, height, width } of range.getClientRects())
      if (width > 1 && top < edge - 1 && bottom > edge + 1) share = (edge - top) / height
  }
  return share
}

/** As Safari does: a button that somebody clicks takes no focus. */
export const withoutFocusByClick = (page: Page): Promise<void> =>
  page.evaluate(() => {
    addEventListener('mousedown', (event) => {
      event.preventDefault()
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    })
  })

/** Where an element stands, and the window around it. */
export const placeOf = (element: Locator) =>
  element.evaluate((node) => {
    const { top, left, right, bottom, width, height } = node.getBoundingClientRect()
    const { clientHeight, scrollHeight, scrollTop } = node
    const window = { width: innerWidth, height: innerHeight }
    return {
      ...{ top, left, right, bottom, width, height, scrollTop, window },
      scrolls: scrollHeight > clientHeight + 1,
    }
  })

/** A dialog with its button, between two others and with more page below than a window holds. */
const DIALOG_PAGE = `<p><button type="button" id="before">Davor</button></p>${sample('dialog')}
  <p><button type="button" id="after">Danach</button></p><p style="block-size: 200vh">Mehr Text</p>`

/**
 * A dialog opens with the focus on „Abbrechen“, closes with the Escape key and with „Abbrechen“, gives the focus back to its
 * button, whether or not that had it, stays open after a click beside it and keeps the focus inside. The form is sent
 * by the button of the action alone.
 *
 * @param page - A page of any engine.
 */
export async function checkDialog(page: Page): Promise<void> {
  let sent = 0
  await page.route('**/entwurf/loeschen', (route) => {
    sent++
    return route.fulfill({
      contentType: 'text/html; charset=utf-8',
      body: '<title>Gelöscht</title>',
    })
  })
  await openAbove(page, DIALOG_PAGE, ['dialog'])
  const opener = page.locator('main > button')
  const dialog = page.getByRole('dialog', { name: 'Entwurf löschen?' })
  const cancel = dialog.getByRole('button', { name: 'Abbrechen' })

  await opener.press('Enter')
  await expect(cancel, 'after the Enter key on the button').toBeFocused()
  await page.mouse.click(5, 5)
  await expect(dialog, 'after a click beside it').toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(opener, 'after the Escape key').toBeFocused()

  await opener.press('Enter')
  for (let step = 0; step < 5; step++) {
    await page.keyboard.press('Tab')
    const outside = await page.evaluate(() => {
      const focused = document.activeElement!
      return focused !== document.body && !focused.closest('dialog') ? focused.outerHTML : ''
    })
    expect(outside, 'takes the focus behind the dialog').toBe('')
  }
  await cancel.press('Enter')
  await expect(dialog).toBeHidden()
  await expect(opener, 'after „Abbrechen“').toBeFocused()

  await withoutFocusByClick(page)
  await opener.click()
  await expect(cancel).toBeFocused()
  await page.waitForTimeout(DIALOG_OPENS)
  await cancel.click()
  await expect(dialog).toBeHidden()
  await expect(opener, 'which the click has not focused').toBeFocused()
  expect(sent, 'how often „Abbrechen“ has sent the form').toBe(0)

  await page.waitForTimeout(DOUBLE_CLICK)
  await opener.click()
  await page.waitForTimeout(DIALOG_OPENS)
  await dialog.getByRole('button', { name: 'Entwurf löschen' }).click()
  await expect(page).toHaveTitle('Gelöscht')
  expect(sent).toBe(1)
}

/**
 * A double click opens a dialog and does nothing in it, even where the action then lies under the pointer, and neither
 * does a second click after 0.7 seconds, as from a slow hand. A double click on „Abbrechen“ closes the dialog and does
 * nothing on the page behind, where another button can lie, such as the one that has opened the dialog. An Enter key
 * that somebody holds opens it once: with every repetition the browser would close it and open it again, about 26 times
 * in 1.4 seconds, and the whole window would flash.
 *
 * @param page - A page of any engine.
 */
export async function checkDialogHaste(page: Page): Promise<void> {
  let sent = 0
  await page.route('**/entwurf/loeschen', (route) => {
    sent++
    return route.fulfill({ contentType: 'text/html', body: '<title>Deleted</title>' })
  })
  await openAbove(page, DIALOG_PAGE, ['dialog'])
  const opener = page.locator('main > button')
  const dialog = page.locator('dialog')
  const act = dialog.getByRole('button', { name: 'Entwurf löschen' })
  await opener.press('Enter')
  const { left, top, width, height } = await placeOf(act)
  await page.keyboard.press('Escape')
  await opener.evaluate(
    (button, at) =>
      (button.style.cssText = `position: fixed; left: ${at.left}px; top: ${at.top}px`),
    { left, top },
  )
  const middle = [left + width / 2, top + height / 2] as const
  await page.mouse.dblclick(...middle)
  await page.waitForTimeout(100)
  await expect(dialog, 'after a double click').toBeVisible()
  const cancel = dialog.getByRole('button', { name: 'Abbrechen' })
  await expect(cancel).toBeFocused()
  await page.waitForTimeout(DIALOG_OPENS)
  const behind = await layBehind(page, cancel)
  await page.mouse.dblclick(...behind.at)
  await expect(dialog, 'after a double click on „Abbrechen“').toBeHidden()
  await page.waitForTimeout(DOUBLE_CLICK)
  expect(await behind.clicks(), 'clicks on the button behind „Abbrechen“').toBe(0)
  await page.mouse.click(...behind.at)
  expect(await behind.clicks(), 'once somebody clicks it').toBe(1)

  // Where the computer is busy, the second click comes later than it should: then it is tried again.
  await expect(async () => {
    const { late, isIgnored } = await opener.evaluate(async (button: HTMLElement) => {
      const opened = performance.now()
      button.click()
      await new Promise((resolve) => setTimeout(resolve, 700))
      const second = new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 })
      const late = performance.now() - opened
      if (late < 950) document.querySelector('dialog .button')!.dispatchEvent(second)
      return { late, isIgnored: second.defaultPrevented }
    })
    await page.keyboard.press('Escape')
    expect(late, 'ms until the second click').toBeLessThan(950)
    expect(isIgnored, 'a second click on the action after 0.7 seconds').toBe(true)
  }).toPass({ timeout: 10_000 })
  await expect(dialog).toBeHidden()

  await dialog.evaluate((element) => {
    const seen = window as unknown as { changes: number }
    seen.changes = 0
    new MutationObserver((changes) => (seen.changes += changes.length)).observe(element, {
      attributes: true,
      attributeFilter: ['open'],
    })
  })
  await opener.focus()
  await holdEnter(page)
  const changes = await page.evaluate(() => (window as unknown as { changes: number }).changes)
  expect(changes, 'how often it has opened or closed').toBe(1)
  await expect(dialog, 'while somebody holds the Enter key').toBeVisible()
  expect(sent, 'how often the form was sent').toBe(0)

  await page.waitForTimeout(DIALOG_OPENS)
  await page.mouse.click(...middle)
  await expect(page, 'after a click of its own').toHaveTitle('Deleted')
}

/**
 * A dialog that opens from a popover closes it, because it belongs to the page behind. After the dialog the focus is on
 * the button of the popover: that from which the dialog was opened is no longer there.
 *
 * @param page - A page of any engine.
 */
export async function checkDialogFromPopover(page: Page): Promise<void> {
  const [opener, dialog] = sample('dialog').split(/(?=<dialog)/)
  await openAbove(
    page,
    `<button class="button-secondary popover-button" type="button" id="more-button" popovertarget="more">Entwurf</button>
      <div class="popover" id="more" popover role="group" aria-labelledby="more-button">${opener}</div>${dialog}`,
    ['dialog', 'popover'],
  )
  await withoutFocusByClick(page)
  const button = page.locator('#more-button')
  const popover = page.locator('#more')
  for (const way of ['a click', 'the Enter key'] as const) {
    if (way === 'a click') {
      await button.click()
      await page.waitForTimeout(DOUBLE_CLICK)
      await popover.locator('button').click()
    } else {
      await button.press('Enter')
      await popover.locator('button').press('Enter')
    }
    await expect(page.locator('dialog'), way).toBeVisible()
    await expect(popover, way).toBeHidden()
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog'), way).toBeHidden()
    await expect(button, `after a dialog that ${way} has opened`).toBeFocused()
  }
}

/**
 * An error in a dialog is heard: the focus goes to the field, and where it is there already, the hidden line of the
 * dialog gets the message, also the same one a second time. The next time that the dialog opens, the line is empty, or
 * people would hear of an error that they have not made. In a window as low as a zoom of 400 % leaves it, the message
 * pushes the field below the edge: it comes into view again, also with the caret in it.
 *
 * @param page - A page of any engine.
 */
export async function checkDialogError(page: Page): Promise<void> {
  await openAbove(page, sample('dialog', 1), ['dialog'])
  await page.addScriptTag({ content: script('dialog', 1) })
  const line = page.locator('dialog [aria-live="assertive"]')
  const seen = await line.evaluateHandle((element) => {
    const words: string[] = []
    new MutationObserver(() => words.push(element.textContent!)).observe(element, {
      childList: true,
    })
    return words
  })
  await page.evaluate(() => {
    document.querySelector('dialog')!.showModal()
    document.querySelector<HTMLElement>('dialog .button')!.focus()
  })
  const fail = () =>
    page.evaluate(() => {
      const { focusDialogError } = window as unknown as {
        focusDialogError: (input: Element, message: string) => void
      }
      focusDialogError(
        document.querySelector('#adresse')!,
        'Fehler: Gib die Adresse der Seite ein.',
      )
    })
  await fail()
  await expect(page.locator('#adresse')).toBeFocused()
  await page.waitForTimeout(250)
  expect(await seen.jsonValue(), 'when the focus has moved').toEqual([])
  for (let attempt = 0; attempt < 2; attempt++) {
    await fail()
    await page.waitForTimeout(250)
  }
  // Empty in between: some screen readers say the same words again only if they have been gone.
  const message = 'Fehler: Gib die Adresse der Seite ein.'
  expect(await seen.jsonValue()).toEqual([message, '', message])
  // Once the focus goes to a field, its description is heard, and nobody finds the old words in the line.
  await page.locator('dialog .button').focus()
  await fail()
  await page.waitForTimeout(250)
  expect(await seen.jsonValue()).toEqual([message, '', message, ''])

  const words = await page.evaluate(() => {
    const { openDialog } = window as unknown as { openDialog: (dialog: Element) => void }
    const dialog = document.querySelector('dialog')!
    dialog.close()
    let words = 'not opened'
    const show = dialog.showModal.bind(dialog)
    dialog.showModal = () => {
      words = dialog.querySelector('[aria-live]')!.textContent
      show()
    }
    openDialog(dialog)
    return words
  })
  expect(words, 'the hidden line as the dialog opens again').toBe('')

  await page.setViewportSize({ width: 320, height: 256 })
  const input = page.locator('#adresse')
  for (const hadFocus of [true, false]) {
    await page.evaluate((hadFocus) => {
      const dialog = document.querySelector('dialog')!
      const input = dialog.querySelector<HTMLElement>('#adresse')!
      dialog.querySelector('.field-error')?.remove()
      dialog.querySelector('.field-hint')!.textContent =
        'Kopiere die Adresse aus der Zeile oben im Browser. Sie beginnt meistens mit https://.'
      if (hadFocus) input.focus()
      else dialog.querySelector<HTMLElement>('.button')!.focus()
      input.scrollIntoView({ block: 'end' })
      const message = document.createElement('p')
      message.className = 'field-error'
      message.textContent = 'Fehler: Gib die Adresse der Seite ein, auf die der Link führt.'
      input.before(message)
    }, hadFocus)
    await fail()
    await expect(input).toBeFocused()
    await expect(input, `the field, focused before: ${hadFocus}`).toBeInViewport({ ratio: 0.99 })
  }
}

/**
 * The warning before the end of a session has one button, and the Escape key does the same: both extend the session as
 * long as it lasts. After that the way leads to the page on which people sign in. The dialog says so as the time ends:
 * the focus stays on the button, so its hidden line gets the new sentences too, or nobody would hear them.
 *
 * @param page - A page of any engine.
 */
export async function checkSessionDialog(page: Page): Promise<void> {
  await page.route('**/anmelden', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<title>Sign in</title>' }),
  )
  const load = async (): Promise<void> => {
    await openAbove(page, sample('dialog', 2), ['dialog'])
    await page.addScriptTag({
      content: `let sessionEnd = Date.now() + 120000, extended = 0
        const extendSession = () => extended++
        ${script('dialog', 2)}`,
    })
  }
  await load()
  const dialog = page.getByRole('dialog', { name: 'Möchtest du angemeldet bleiben?' })
  const open = () => page.evaluate('openDialog(sessionDialog)')
  const stay = dialog.getByRole('button')
  await open()
  await expect(stay).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect.poll(() => page.evaluate('extended'), 'after the Escape key').toBe(1)
  await open()
  await stay.press('Enter')
  await expect.poll(() => page.evaluate('extended'), 'after the button').toBe(2)
  await open()
  await page.evaluate('sessionEnd = Date.now() - 1000')
  await stay.press('Enter')
  await expect(page, 'once the time is up').toHaveTitle('Sign in')

  const ended = page.getByRole('dialog', { name: 'Wir haben dich abgemeldet.' })
  const again = ended.getByRole('button', { name: 'Wieder anmelden' })
  for (const isOpen of [true, false]) {
    const where = `the time ends ${isOpen ? 'while the dialog is open' : 'before it has opened'}`
    await page.unroute('**/page-of-a-test')
    await load()
    if (isOpen) await open()
    await page.evaluate('sessionEnd = Date.now() - 1000; showSessionEnd()')
    await expect(ended, where).toBeVisible()
    await expect(ended, where).toHaveAccessibleDescription('Dein Entwurf ist gespeichert.')
    await expect(again, where).toBeFocused()
    // Where the dialog opens only now, a screen reader reads its new title anyway.
    if (!isOpen) await page.waitForTimeout(250)
    await expect(ended.locator('[aria-live="assertive"]'), where).toHaveText(
      isOpen ? 'Wir haben dich abgemeldet. Dein Entwurf ist gespeichert.' : '',
    )
    await again.press('Enter')
    await expect(page, where).toHaveTitle('Sign in')
  }
}

/**
 * A dialog stands in the middle of the window at every size, clear of its edges. A question and both answers fit into
 * a window 256 px high, as a zoom of 400 % leaves it. In a lower one the dialog scrolls as a whole: there its frame lies
 * outside the window, so that nobody takes the cut for the end, the focus begins at its title, and the Tab key brings
 * each button into view.
 *
 * @param page - A page of any engine.
 */
export async function checkDialogPlace(page: Page): Promise<void> {
  await openAbove(page, DIALOG_PAGE, ['dialog'])
  const opener = page.locator('main > button')
  const dialog = page.locator('dialog')
  for (const [width, height] of [
    [1280, 720],
    [768, 1024],
    [390, 700],
    [320, 568],
    [320, 256],
    [320, 200],
  ]) {
    await page.setViewportSize({ width, height })
    await opener.click()
    await drawn(page)
    const size = `${width} × ${height}`
    const at = await placeOf(dialog)
    const isTooHigh = height < 256
    expect(Math.abs(at.left - (width - at.right)), `${size}: middle`).toBeLessThanOrEqual(1)
    expect(Math.abs(at.top - (height - at.bottom)), `${size}: middle`).toBeLessThanOrEqual(1)
    expect(at.left, `${size}: room beside it`).toBeGreaterThanOrEqual(19.5)
    if (isTooHigh) expect(Math.abs(at.top + 2), `${size}: its frame above`).toBeLessThan(0.5)
    else expect(at.top, `${size}: room above it`).toBeGreaterThanOrEqual(height < 300 ? 0 : 19.5)
    expect(at.width, `${size}: width`).toBeLessThanOrEqual(512)
    expect(at.scrolls, `${size}: scrolls`).toBe(isTooHigh)
    await expect(dialog.locator(isTooHigh ? '.dialog-title' : '[autofocus]'), size).toBeFocused()
    await expect(dialog.locator('.dialog-title'), size).toBeInViewport({ ratio: 1 })
    for (const button of await dialog.locator('.actions > button').all()) {
      if (isTooHigh) {
        await page.keyboard.press('Tab')
        await expect(button, size).toBeFocused()
      }
      await expect(button, size).toBeInViewport({ ratio: 1 })
    }
    await page.keyboard.press('Escape')
  }

  // Its parts move closer together in a window lower than 24 rem, and in no higher one.
  for (const [height, room] of [
    [384, '24px'],
    [383, '8px'],
  ] as const) {
    await page.setViewportSize({ width: 320, height })
    await opener.click()
    await expect(dialog, `320 × ${height}: room above the title`).toHaveCSS('padding-top', room)
    await page.keyboard.press('Escape')
  }

  // Of a title that is higher than the window, people see its beginning.
  await page.setViewportSize({ width: 320, height: 200 })
  await page.addStyleTag({ content: 'html { font-size: 200% }' })
  await dialog.locator('.dialog-title').evaluate((title) => {
    title.textContent = 'Willst du den Entwurf für den neuen Beitrag wirklich löschen?'
  })
  await opener.click()
  await drawn(page)
  const title = await placeOf(dialog.locator('.dialog-title'))
  expect(title.bottom - title.top, 'a title higher than the window').toBeGreaterThan(200)
  expect(title.top, 'the beginning of a high title').toBeGreaterThanOrEqual(-0.5)
}

/** The question with both variants of the page – a cross, and the lower edge of a phone –, and the button that opens it. */
const VARIANTS_PAGE = `${sample('dialog').split(/(?=<dialog)/)[0]}${sample('dialog', 3)}
  <p style="block-size: 200vh">Mehr Text</p>`

/**
 * At the lower edge of a window narrower than 40 rem a dialog (`.dialog-at-bottom`) is as wide as the window and ends
 * with it, and its words begin where the text of the page begins. Only its upper edge has a line, and 44 px stay free below its buttons, where Safari on an iPhone brought up a
 * bar of its own. A window 256 px high holds the question and both answers. In a lower one the dialog scrolls, with its
 * line outside the window, and the Tab key brings every button into view. From 40 rem on it stands in the middle.
 *
 * @param page - A page of any engine.
 */
export async function checkDialogAtBottom(page: Page): Promise<void> {
  await openAbove(page, VARIANTS_PAGE, ['dialog'])
  // As wide as the page itself, outside of the room that the test page has at its sides
  await page.evaluate(() =>
    document.body.insertAdjacentHTML(
      'beforeend',
      '<div class="page-content"><p id="text">Text</p></div>',
    ),
  )
  const opener = page.locator('main > button')
  const dialog = page.locator('dialog')
  for (const [width, height, below] of [
    [640, 700, 0],
    [639, 700, 44],
    [390, 700, 44],
    [320, 384, 44],
    [320, 383, 8],
    [320, 256, 8],
    [320, 200, 8],
  ]) {
    await page.setViewportSize({ width, height })
    await opener.click()
    await drawn(page)
    const size = `${width} × ${height}`
    const at = await placeOf(dialog)
    const lines = await dialog.evaluate((element) => {
      const { borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth } =
        getComputedStyle(element)
      return [borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth].map(parseFloat)
    })
    const isTooHigh = height < 256
    expect(at.scrolls, `${size}: scrolls`).toBe(isTooHigh)
    if (width >= 640) {
      const [above, under] = [at.top, height - at.bottom]
      expect(Math.abs(above - under), `${size}: in the middle`).toBeLessThanOrEqual(1)
      expect([at.width, ...lines], `${size}: its width and its lines`).toEqual([512, 2, 2, 2, 2])
    } else {
      const sides = [at.left, width - at.right, height - at.bottom]
      for (const side of sides)
        expect(Math.abs(side), `${size}: ${sides.join(', ')} px from the edges`).toBeLessThan(0.5)
      expect(lines, `${size}: its lines`).toEqual([2, 0, 0, 0])
      const [title, text] = [
        await placeOf(dialog.locator('.dialog-title')),
        await placeOf(page.locator('#text')),
      ]
      expect(title.left, `${size}: the text of the page and of the dialog`).toBeCloseTo(
        text.left,
        0,
      )
      if (isTooHigh) expect(Math.abs(at.top + 2), `${size}: its line above`).toBeLessThan(0.5)
      else expect(at.top, `${size}: the page above it`).toBeGreaterThanOrEqual(0)
    }
    await expect(dialog.locator('.dialog-title'), size).toBeInViewport({ ratio: 1 })
    for (const button of await dialog.locator('button').all()) {
      if (isTooHigh) {
        await page.keyboard.press('Tab')
        await expect(button, size).toBeFocused()
      }
      await expect(button, size).toBeInViewport({ ratio: 1 })
    }
    if (isTooHigh) await dialog.evaluate((element) => (element.scrollTop = element.scrollHeight))
    const last = await placeOf(dialog.locator('.actions > button').last())
    if (below)
      expect(Math.abs(height - last.bottom - below), `${size}: below the buttons`).toBeLessThan(1)
    await page.keyboard.press('Escape')
    await expect(dialog, size).toBeHidden()
  }
}

/**
 * A dialog that takes the focus itself shows it. The Tab key leads to it where it scrolls, in Firefox and Safari's
 * engine everywhere, and only then do the arrow keys scroll it. Such a dialog can be as large as the window, so both
 * lines of its ring stand inside its edges, right at its frame, which stays as it is: on all four sides, in light and
 * in dark mode, in the middle and at the lower edge. In contrast themes one line remains, in the color of the system.
 * The colors come from a picture, because the browser computes the same ones for a ring that nobody sees.
 *
 * @param page - A page of any engine.
 */
export async function checkDialogRing(page: Page): Promise<void> {
  await openAbove(page, VARIANTS_PAGE, ['dialog'])
  await page.setViewportSize({ width: 320, height: 180 })
  const dialog = page.locator('dialog')
  const engine = page.context().browser()?.browserType().name()
  for (const mode of ['light', 'dark', ...(engine === 'chromium' ? ['a contrast theme'] : [])])
    for (const place of ['in the middle', 'at the lower edge']) {
      const where = `${mode}, ${place}`
      await page.emulateMedia({
        colorScheme: mode === 'dark' ? 'dark' : 'light',
        forcedColors: mode === 'a contrast theme' ? 'active' : 'none',
      })
      await dialog.evaluate(
        (element, isLow) => element.classList.toggle('dialog-at-bottom', isLow),
        place === 'at the lower edge',
      )
      await page.locator('main > button').press('Enter')
      const hasFocus = () => dialog.evaluate((element) => element === document.activeElement)
      for (let press = 0; press < 5 && !(await hasFocus()); press++)
        await page.keyboard.press(tabKey(page).replace('Tab', 'Shift+Tab'))
      expect(await hasFocus(), `${where}: the focus on the dialog itself`).toBe(true)
      await drawn(page)

      const { left, right, top, bottom, frame, isFramed } = await dialog.evaluate((element) => {
        const box = element.getBoundingClientRect()
        const { borderLeftWidth, borderRightWidth, borderLeftColor } = getComputedStyle(element)
        const [start, end] = [borderLeftWidth, borderRightWidth].map(parseFloat)
        return {
          left: box.left + start,
          right: box.right - end,
          top: Math.max(0, box.top + element.clientTop),
          bottom: Math.min(innerHeight, box.bottom),
          frame: borderLeftColor,
          isFramed: start > 0,
        }
      })
      expect([top, bottom], `${where}: as high as the window`).toEqual([0, 180])
      // Between the ring at the start and the words, so that neither meets the points above and below
      const [x, y] = [left + 7, 90]
      // Deep enough for the one line of a contrast theme, which begins 2 px inside an edge without a frame
      const [first, second] = mode === 'a contrast theme' ? [2.5, 5.5] : [1.5, 4.5]
      const sides = (inside: number) => [
        { x: left + inside, y },
        { x: right - inside, y },
        { x, y: top + inside },
        { x, y: bottom - inside },
      ]
      const shown = await shownAt(page, [
        ...sides(first),
        ...sides(second),
        { x: isFramed ? left - 1 : left + first, y },
      ])
      const [inner, outer, system, surface] = await computed(page, [
        'var(--dbf-color-role-focus-inner)',
        'var(--dbf-color-role-focus-outer)',
        'Highlight',
        'Canvas',
      ])
      const lines = { light: [inner, outer], dark: [outer, inner] }[mode] ?? [system, surface]
      expect(
        shown,
        `${where}: both lines at the start, end, top and bottom, and the frame`,
      ).toEqual([
        ...Array(4).fill(lines[0]),
        ...Array(4).fill(lines[1]),
        isFramed ? frame : lines[0],
      ])
      await page.keyboard.press('Escape')
      await expect(dialog, where).toBeHidden()
    }
}

/**
 * What is wrong with the cross of an open dialog: too small, in another place, or over words. In a window 40 rem wide and
 * wider it stands in the corner, 0.625 rem from both edges. In a narrower one the corner has no room of its own beside
 * the title: there the cross stands on the first line of the title, and below 20 rem above it. It keeps 8 px from the
 * frame everywhere, because the dialog clips what lies outside and the focus ring, which reaches 6 px around the cross,
 * would touch the frame otherwise. In a window lower than 24 rem it stands as high as that allows.
 */
export const crossFaults = (dialog: Locator): Promise<string[]> =>
  dialog.evaluate((element) => {
    const found: string[] = []
    const cross = element.querySelector('.dialog-close')!.getBoundingClientRect()
    const { width, height } = cross
    if (Math.min(width, height) < 43.9) found.push(`only ${width} × ${height} px large`)
    const box = element.getBoundingClientRect()
    const start = box.left + element.clientLeft
    const isTurned = getComputedStyle(element).direction === 'rtl'
    const gaps = {
      above: cross.top - box.top - element.clientTop + element.scrollTop,
      end: isTurned ? cross.left - start : start + element.clientWidth - cross.right,
    }
    const range = document.createRange()
    const inCorner = 0.625 * parseFloat(getComputedStyle(document.documentElement).fontSize)
    const isWide = matchMedia('(width >= 40rem)').matches
    const isClose = matchMedia('(width < 20rem), (height < 24rem)').matches
    const places = { above: isClose ? 8 : isWide ? inCorner : null, end: isWide ? inCorner : 8 }
    for (const side of ['above', 'end'] as const) {
      const [gap, place] = [gaps[side], places[side]]
      if (place === null ? gap < 7.4 : Math.abs(gap - place) > 0.6)
        found.push(`${gap} px from the edge (${side}) instead of ${place ?? 'at least 8'}`)
    }
    if (places.above === null) {
      range.selectNodeContents(element.querySelector('.dialog-title')!)
      const [line] = range.getClientRects()
      const off = (cross.top + cross.bottom - line.top - line.bottom) / 2
      if (Math.abs(off) > 1) found.push(`${off} px off the line of the title`)
    }
    const words = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    while (words.nextNode()) {
      const node = words.currentNode as Text
      if (!node.data.trim() || node.parentElement!.closest('.dialog-close')) continue
      range.selectNodeContents(node)
      const isUnder = [...range.getClientRects()].some(
        ({ left, right, top, bottom }) =>
          right > cross.left - 6 &&
          left < cross.right + 6 &&
          bottom > cross.top &&
          top < cross.bottom,
      )
      if (isUnder) found.push(`lies over „${node.data.trim().replace(/\s+/g, ' ')}“`)
    }
    return found
  })

/**
 * The cross in the corner of a dialog does what „Abbrechen“ does: it closes the dialog, sends nothing and gives the
 * focus back, with a click as with both keys. It never has the focus first, a click in the first second does not count,
 * and the second click of a double click does nothing on the page behind. A sign shows its name, also in the corner of
 * the window. It has its place at every size of the window, also from right to left, with room for its focus ring and
 * clear of the title and the text (`crossFaults()`).
 *
 * @param page - A page of any engine.
 */
export async function checkDialogCross(page: Page): Promise<void> {
  let sent = 0
  await page.route('**/entwurf/loeschen', (route) => {
    sent++
    return route.fulfill({ contentType: 'text/html', body: '<title>Deleted</title>' })
  })
  await openAbove(page, VARIANTS_PAGE, ['dialog', 'tooltip'])
  const opener = page.locator('main > button')
  const dialog = page.getByRole('dialog', { name: 'Entwurf löschen?' })
  const cross = dialog.getByRole('button', { name: 'Schließen', exact: true })
  const cancel = dialog.getByRole('button', { name: 'Abbrechen' })
  const sign = nameSign(page)

  await page.setViewportSize({ width: 390, height: 700 })
  for (const key of ['Enter', 'Space']) {
    await opener.press('Enter')
    await expect(cancel, 'has the focus first').toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Shift+Tab')
    await expect(cross, 'right before the action').toBeFocused()
    await expect(sign, 'the name of the cross').toHaveText('Schließen')
    const name = await placeOf(sign)
    expect(Math.min(name.left, 390 - name.right), 'its name in the window').toBeGreaterThan(3.5)
    await page.keyboard.press(key)
    await expect(dialog, `after ${key} on the cross`).toBeHidden()
    await expect(opener, `after ${key} on the cross`).toBeFocused()
    await expect(sign, 'of a cross that is gone').toHaveCount(0)
  }

  await withoutFocusByClick(page)
  const { left, top, width, height } = await (async () => {
    await opener.click()
    return placeOf(cross)
  })()
  const middle = [left + width / 2, top + height / 2] as const
  await page.mouse.click(...middle)
  await expect(dialog, 'after a click in the first second').toBeVisible()
  await page.waitForTimeout(DIALOG_OPENS)
  await page.mouse.click(...middle)
  await expect(dialog, 'after a click on the cross').toBeHidden()
  await expect(opener, 'which the click has not focused').toBeFocused()

  await page.waitForTimeout(DOUBLE_CLICK)
  await opener.click()
  const behind = await layBehind(page, cross)
  await page.waitForTimeout(DIALOG_OPENS)
  await page.mouse.dblclick(...behind.at)
  await expect(dialog, 'after a double click on the cross').toBeHidden()
  await page.waitForTimeout(DOUBLE_CLICK)
  expect(await behind.clicks(), 'clicks on the button behind the cross').toBe(0)
  expect(sent, 'how often the cross has sent the form').toBe(0)
  await page.locator('#behind').evaluate((element) => element.remove())

  // A long title can run under the cross. A short one can end above its lower edge: then the text runs under it.
  await page.locator('dialog p').evaluateAll(([text]) => {
    text.textContent =
      'Der Text ist dann für immer weg. Du kannst ihn nicht zurückholen, auch nicht am nächsten Tag.'
  })
  const faults: string[] = []
  for (const title of [
    'Entwurf löschen?',
    'Willst du den Entwurf für den neuen Beitrag wirklich löschen?',
  ])
    for (const direction of ['ltr', 'rtl'])
      for (const [width, height] of [
        [1280, 720],
        [1280, 320],
        [640, 700],
        [639, 700],
        [390, 700],
        [390, 320],
        [320, 568],
        [319, 568],
        [240, 500],
        [195, 400],
        [320, 256],
      ]) {
        await page.setViewportSize({ width, height })
        await page.evaluate(
          ([title, direction]) => {
            document.documentElement.dir = direction
            document.querySelector('dialog .dialog-title')!.textContent = title
            document.querySelector('dialog')!.showModal()
          },
          [title, direction],
        )
        await drawn(page)
        const where = `„${title}“, ${direction}, ${width} × ${height}`
        faults.push(
          ...(await crossFaults(page.locator('dialog'))).map((fault) => `${where}: ${fault}`),
        )
        await page.evaluate(() => document.querySelector('dialog')!.close())
      }
  expect(faults, 'the cross in windows of several sizes').toEqual([])
}

/** Two popovers between two links, the first with a switch, as the page prints it. */
const POPOVER_PAGE = `<p id="target"><a id="before" href="#target">Davor</a></p><div class="actions">${sample('popover')}
  <button class="button-quiet popover-button" type="button" id="second" popovertarget="text">Was ist Audiodeskription?</button>
  <div class="popover" id="text" popover role="group" aria-labelledby="second"><p>Bei einer Audiodeskription beschreibt eine Stimme in den Sprechpausen, was im Bild zu sehen ist.</p></div></div>
  <p style="padding-block-start: 300px"><a id="after" href="#target">Danach</a></p>`

/**
 * A popover opens with its button, which keeps the focus and turns its sign. The Tab key leads into it and then on,
 * and once the focus has left both, it closes. It also closes with the Escape key, with its button, with
 * another popover and with a click beside it, which still does what it does. A double click opens it once and closes it
 * once, and an Enter key that somebody holds does so too.
 *
 * @param page - A page of any engine.
 */
export async function checkPopover(page: Page): Promise<void> {
  await openAbove(page, POPOVER_PAGE, ['popover'])
  const button = page.locator('.popover-button').first()
  const popover = page.locator('.popover').first()
  const content = popover.getByRole('switch')
  const second = page.locator('#second')
  const sign = () =>
    button.evaluate((element) => getComputedStyle(element, '::after').maskImage.split(', url')[0])
  const tab = tabKey(page)

  const closed = await sign()
  await button.press('Enter')
  await expect(popover).toBeVisible()
  await expect(button, 'keeps the focus').toBeFocused()
  expect(await sign(), 'the sign of an open popover').not.toBe(closed)
  await page.keyboard.press(tab)
  await expect(content, 'after the Tab key').toBeFocused()
  await page.keyboard.press(`Shift+${tab}`)
  await expect(button).toBeFocused()
  await expect(popover, 'with the focus on its button').toBeVisible()
  await page.keyboard.press(tab)
  await page.keyboard.press(tab)
  await expect(second, 'the next control').toBeFocused()
  await expect(popover, 'once the focus has left it').toBeHidden()

  await button.press('Enter')
  await page.keyboard.press(tab)
  await page.keyboard.press('Escape')
  await expect(popover, 'after the Escape key').toBeHidden()
  await expect(button, 'after the Escape key').toBeFocused()

  // Only the second click of the double click that opens or closes it is ignored: two quick clicks on a setting both
  // count, and whoever has closed it with the Escape key opens it again at once.
  await button.click()
  await page.waitForTimeout(DOUBLE_CLICK)
  const isOn = await content.isChecked()
  const { left, top, width, height } = await placeOf(content)
  await page.mouse.dblclick(left + width / 2, top + height / 2)
  await expect(content, 'after two quick clicks').toBeChecked({ checked: isOn })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(DOUBLE_CLICK)
  await button.click()
  await page.keyboard.press('Escape')
  await button.click()
  await expect(popover, 'opened again right after the Escape key').toBeVisible()
  await page.keyboard.press('Escape')
  await page.waitForTimeout(DOUBLE_CLICK)

  await button.click()
  await page.waitForTimeout(DOUBLE_CLICK)
  await second.click()
  await expect(popover, 'as another one opens').toBeHidden()
  await expect(page.locator('#text')).toBeVisible()
  await page.waitForTimeout(DOUBLE_CLICK)
  await page.locator('#after').click()
  await expect(page.locator('#text'), 'after a click beside it').toBeHidden()
  expect(new URL(page.url()).hash, 'the link that somebody has clicked').toBe('#target')

  await popover.evaluate((element) => {
    const seen = window as unknown as { changes: string[] }
    seen.changes = []
    element.addEventListener('beforetoggle', (event) => {
      seen.changes.push((event as ToggleEvent).newState)
    })
  })
  const changes = () => page.evaluate(() => (window as unknown as { changes: string[] }).changes)
  // The second click can come before the browser has told the page with `toggle` that the first one has opened it.
  const isIgnored = await button.evaluate((element: HTMLElement) => {
    element.click()
    const second = new MouseEvent('click', { bubbles: true, cancelable: true, detail: 2 })
    element.dispatchEvent(second)
    return second.defaultPrevented
  })
  expect(isIgnored, 'the second click right after the first one').toBe(true)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(DOUBLE_CLICK)
  await page.evaluate(() => (window as unknown as { changes: string[] }).changes.splice(0))
  await button.dblclick()
  await page.waitForTimeout(DOUBLE_CLICK)
  expect(await changes(), 'after a double click').toEqual(['open'])
  await button.dblclick()
  await page.waitForTimeout(DOUBLE_CLICK)
  expect(await changes(), 'after a double click on the button of an open one').toEqual([
    'open',
    'closed',
  ])
  await expect(popover).toBeHidden()
  await button.focus()
  await holdEnter(page)
  expect(await changes(), 'while somebody holds the Enter key').toEqual(['open', 'closed', 'open'])
}

/**
 * A click in a popover leaves it open, also one on words, although the browser gives the focus to the `<main>` around it
 * then. Safari does so also after a click on a switch or on a button: whoever has opened a popover with the keyboard still
 * closes it with a click on its button.
 *
 * @param page - A page of any engine.
 */
export async function checkPopoverClicks(page: Page): Promise<void> {
  await openAbove(page, POPOVER_PAGE, ['popover'])
  const button = page.locator('.popover-button').first()
  const popover = page.locator('.popover').first()
  const setting = popover.getByRole('switch')
  await button.click()
  await page.waitForTimeout(DOUBLE_CLICK)
  for (const [place, target] of [
    ['on its words', popover.getByText('Dunkle Fläche')],
    ['on the switch itself', setting],
  ] as const) {
    const isOn = await setting.isChecked()
    await target.click()
    await expect(setting, `a click ${place}`).toBeChecked({ checked: !isOn })
    await expect(popover, `a click ${place}`).toBeVisible()
    await page.waitForTimeout(DOUBLE_CLICK)
  }
  await page.keyboard.press('Escape')

  await button.press('Enter')
  await expect(popover).toBeVisible()
  await page.waitForTimeout(DOUBLE_CLICK)
  await button.click()
  await drawn(page)
  await expect(popover, 'opened with a key and closed with a click').toBeHidden()

  await page.waitForTimeout(DOUBLE_CLICK)
  await page.locator('#second').click()
  await page.waitForTimeout(DOUBLE_CLICK)
  await page.locator('#text').getByText('Bei einer Audiodeskription').click()
  await drawn(page)
  await expect(page.locator('#text'), 'after a click on an explanation').toBeVisible()
}

/** A popover with settings, more than fit beside its button in a window of 600 px. */
const SETTINGS = (rest: string) => {
  const setting = (n: number) =>
    `<fieldset class="segmented-button" role="radiogroup"><legend>Größe der Untertitel</legend>
      <label class="segment"><input class="segment-control" type="radio" name="size-${n}" checked>Normal</label>
      <label class="segment"><input class="segment-control" type="radio" name="size-${n}">Groß</label></fieldset>
    <label class="switch"><input class="switch-control" type="checkbox" role="switch">Dunkle Fläche hinter den Untertiteln</label>`
  return `<p style="block-size: 90px">Ein Video</p>${sample('popover').replace(/<label[\s\S]*?<\/label>/, [1, 2, 3, 4].map(setting).join(''))}
    <p style="block-size: 200vh">${rest}</p>`
}

/**
 * What a popover holds can be reached to its end, with a wheel as with the keyboard, and stays in its place when
 * somebody changes the last setting. Safari's engine did not scroll it at all and Chromium jumped back to its start with
 * every change, as long as one place that the browser tried had no limit for its height. When it opens again, it begins
 * at its top.
 *
 * From a window 20 rem high on the button is never covered, and the popover ends in the middle of a line, so that people
 * see that something follows: its frame in the gap between two settings looked like the end of all. In a lower window
 * the button can be covered: there the popover ends with a button „Schließen“, which gives the focus back. The second
 * click of a double click on that does nothing on the page behind.
 *
 * @param page - A page of any engine.
 */
export async function checkPopoverScroll(page: Page): Promise<void> {
  const button = page.locator('.popover-button')
  const popover = page.locator('.popover')
  const last = popover.getByRole('switch').last()
  const close = popover.locator('.popover-close')
  await page.addInitScript(`window.dbfLineAtEdge = ${lineAtEdge}`)
  // Browsers may paint an open popover before they send `toggle`. Here that event never comes.
  await page.addInitScript(() =>
    window.addEventListener('toggle', (event) => event.stopImmediatePropagation(), true),
  )
  for (const [width, height] of [
    [1280, 600],
    [375, 553],
    [390, 350],
    [320, 256],
  ]) {
    const size = `${width} × ${height}`
    await page.setViewportSize({ width, height })
    await openAbove(page, SETTINGS('Mehr Text'), ['popover'])
    await button.click()
    await drawn(page)
    const [at, from] = [await placeOf(popover), await placeOf(button)]
    expect(at.scrolls, `${size}: higher than its room`).toBe(true)
    if (height >= 320) {
      expect(at.top >= from.bottom || at.bottom <= from.top, `${size}: clear of its button`).toBe(
        true,
      )
      expect(Math.min(at.top, height - at.bottom), `${size}: in the window`).toBeGreaterThanOrEqual(
        0,
      )
      await expect(close, size).toBeHidden()
      const share = await popover.evaluate((element) => window.dbfLineAtEdge(element))
      expect(share, `${size}: the share of its last line that shows`).toBeGreaterThan(0.4)
      expect(share, `${size}: the share of its last line that shows`).toBeLessThan(0.6)
    }
    await page.mouse.move(at.left + at.width / 2, Math.max(at.top, 0) + 40)
    await expect(async () => {
      await page.mouse.wheel(0, 200)
      const rest = await popover.evaluate(
        ({ scrollTop, clientHeight, scrollHeight }) => scrollHeight - clientHeight - scrollTop,
      )
      expect(rest, `${size}: px that a wheel leaves out of reach`).toBeLessThan(1)
    }).toPass({ timeout: 4000 })
    await expect(last, `${size}: at the end`).toBeInViewport({ ratio: 0.95 })
    await page.waitForTimeout(DOUBLE_CLICK)
    const before = await placeOf(popover)
    // With the mouse itself: `last.click()` would bring the switch into the middle of the popover first.
    const setting = await placeOf(last)
    await page.mouse.click(setting.left + setting.width / 2, setting.top + setting.height / 2)
    await expect(last, size).toBeChecked()
    await drawn(page)
    const after = await placeOf(popover)
    expect(
      Math.abs(after.scrollTop - before.scrollTop),
      `${size}: px that a change moves it`,
    ).toBeLessThan(1)
    expect(before.scrollTop, size).toBeGreaterThan(20)
    if (height < 320) {
      await close.scrollIntoViewIfNeeded()
      const behind = await layBehind(page, close)
      await page.waitForTimeout(DOUBLE_CLICK)
      await page.mouse.dblclick(...behind.at)
      await expect(popover, `${size}: after „Schließen“`).toBeHidden()
      await expect(button, `${size}: after „Schließen“`).toBeFocused()
      await page.waitForTimeout(DOUBLE_CLICK)
      expect(await behind.clicks(), `${size}: clicks behind „Schließen“`).toBe(0)
    } else await page.keyboard.press('Escape')
    await expect(popover).toBeHidden()
    await button.press('Enter')
    await drawn(page)
    expect((await placeOf(popover)).scrollTop, `${size}: when it opens again`).toBe(0)
    await page.unroute('**/page-of-a-test')
  }

  // Where the popover lies over its button, the second press of a double click hits what it holds.
  await page.setViewportSize({ width: 320, height: 256 })
  await openAbove(page, SETTINGS('Mehr Text'), ['popover'])
  await button.scrollIntoViewIfNeeded()
  const under = await placeOf(button)
  const middle = [(under.left + under.right) / 2, (under.top + under.bottom) / 2] as const
  await page.mouse.dblclick(...middle)
  await drawn(page)
  const isCovered = await page.evaluate(
    ([x, y]) => document.elementFromPoint(x, y)?.closest('.popover') !== null,
    middle,
  )
  expect(isCovered, 'the popover lies over its button').toBe(true)
  await expect(button, 'the focus after a double click').toBeFocused()
  await expect(popover.locator('input:checked'), 'after a double click').toHaveCount(4)
  await page.unroute('**/page-of-a-test')

  // Text alone: the popover itself is a stop of the Tab key, as long as it scrolls. Its focus ring has both lines,
  // though the popover casts a shadow of its own.
  const text =
    '<p>Bei einer Audiodeskription beschreibt eine Stimme in den Sprechpausen, was im Bild zu sehen ist.</p>'
  const tab = tabKey(page)
  for (const [paragraphs, scrolls] of [
    [8, true],
    [1, false],
  ] as const) {
    const body = POPOVER_PAGE.replace(/<label[\s\S]*?<\/label>/, text.repeat(paragraphs))
    await page.setViewportSize({ width: 390, height: 500 })
    await openAbove(page, body, ['popover'])
    const first = page.locator('.popover').first()
    await page.locator('.popover-button').first().press('Enter')
    // The script measures the popover a moment after it has opened, on a busy computer later than the next key.
    if (scrolls) await expect(first, 'a popover that scrolls').toHaveAttribute('tabindex', '0')
    else await drawn(page)
    await page.keyboard.press(tab)
    if (scrolls) {
      await expect(first, 'a popover that scrolls').toBeFocused()
      const ring = await first.evaluate((element) => {
        const { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(element)
        return [outlineStyle, outlineWidth, boxShadow.replace(/\w+\([^)]*\) /g, '')].join(', ')
      })
      // The dark line is an outline and runs on as a shadow below the yellow one.
      expect(ring, 'the lines of its focus ring').toBe(
        'solid, 3px, 0px 0px 0px 3px, 0px 0px 0px 6px',
      )
      await page.keyboard.press('PageDown')
      await expect.poll(async () => (await placeOf(first)).scrollTop).toBeGreaterThan(20)
      // Safari's engine lost the place whenever the page behind the popover moved.
      await page.waitForTimeout(400)
      const { scrollTop } = await placeOf(first)
      await page.evaluate(() => scrollBy(0, 12))
      await drawn(page)
      expect(await page.evaluate(() => scrollY), 'the page has scrolled').toBeGreaterThan(5)
      expect((await placeOf(first)).scrollTop, 'while the page scrolls').toBe(scrollTop)
      await page.keyboard.press(tab)
    }
    await expect(
      page.locator('#second'),
      `${paragraphs} paragraphs: the next control`,
    ).toBeFocused()
    await expect(first).toBeHidden()
    await page.unroute('**/page-of-a-test')
  }

  // Without the script it keeps its place too while the page behind it scrolls.
  await openAbove(page, POPOVER_PAGE.replace(/<label[\s\S]*?<\/label>/, text.repeat(8)), [])
  const alone = page.locator('.popover').first()
  await page.locator('.popover-button').first().click()
  await alone.evaluate((element) => (element.scrollTop = 60))
  await drawn(page)
  await page.waitForTimeout(400)
  expect((await placeOf(alone)).scrollTop, 'without the script').toBe(60)
  await page.evaluate(() => scrollBy(0, 12))
  await drawn(page)
  expect((await placeOf(alone)).scrollTop, 'without the script, while the page scrolls').toBe(60)
}

/**
 * A popover stands 8 px from its button and inside the window: below the button wherever it fits there, else above it.
 * It begins where the button begins as long as the window has room for its width, or ends where the button ends. It is
 * never higher than the room on the larger side of its button, and so it never lies over it; there it ends in the middle
 * of a line. Without its script the limit is half of what the button leaves of the window.
 *
 * Only in a window lower than 20 rem it does, where neither side holds it: there it lies in the middle, and where it
 * scrolls, its frame lies right outside the window, so that nobody takes the cut for the end. All this also holds in a
 * passage that runs the other way than the page.
 *
 * @param page - A page of any engine.
 */
export async function checkPopoverPlaces(page: Page): Promise<void> {
  await page.addInitScript(`window.dbfLineAtEdge = ${lineAtEdge}`)
  const faults: string[] = []
  const sizes = [
    [900, 640],
    [390, 700],
    [320, 330],
    [320, 256],
    [195, 350],
  ]
  for (const [index, [width, height]] of [...sizes, ...sizes].entries()) {
    const isMeasured = index >= sizes.length
    if (index % sizes.length === 0) {
      await page.unroute('**/page-of-a-test')
      await openAbove(page, '', isMeasured ? ['popover'] : [])
    }
    await page.setViewportSize({ width, height })
    faults.push(
      ...(await page.evaluate(async (isMeasured) => {
        const found: string[] = []
        const text = '<p>Wir zählen jede Stimme, die bis zum Ende der Versammlung da ist.</p>'
        const corners = [
          'top: 20px; left: 20px',
          'top: 20px; right: 20px',
          'top: 45%; left: 40%',
          'bottom: 20px; left: 20px',
          'bottom: 20px; right: 20px',
          // Farther from the edge than the popover has to stay: there it ends where the button ends.
          ...(innerWidth > 800 ? ['top: 20px; left: 120px', 'top: 20px; right: 120px'] : []),
        ]
        // The script measures what lies above and below the button, whatever the direction.
        const directions = [
          ['ltr', 'ltr'],
          ['rtl', 'rtl'],
          ...(isMeasured
            ? []
            : [
                ['ltr', 'rtl'],
                ['rtl', 'ltr'],
              ]),
        ]
        const places = directions.flatMap(([ofPage, ofPassage]) =>
          corners.flatMap((corner) =>
            [1, 4].map((paragraphs) => ({ ofPage, ofPassage, corner, paragraphs })),
          ),
        )
        const isLow = innerHeight < 320
        for (const { ofPage, ofPassage, corner, paragraphs } of places) {
          document.documentElement.dir = ofPage
          const holder = document.createElement('div')
          holder.dir = ofPassage
          holder.style.cssText = `position: fixed; ${corner}; max-inline-size: calc(100% - 40px)`
          holder.innerHTML = `<button class="button-secondary popover-button" type="button" popovertarget="places">Zählweise</button><div class="popover" id="places" popover>${text.repeat(paragraphs)}</div>`
          document.querySelector('main')!.append(holder)
          const button = holder.querySelector('button')!
          const popover = holder.querySelector<HTMLElement>('.popover')!
          await document.fonts.ready
          button.click()
          for (let frame = 0; frame < 2; frame++) await new Promise(requestAnimationFrame)
          const at = popover.getBoundingClientRect()
          const from = button.getBoundingClientRect()
          const say = (fault: string) =>
            found.push(
              `${innerWidth} × ${innerHeight}, ${isMeasured ? 'with' : 'without'} its script, ${ofPassage} on a page ${ofPage}, ${corner}, ${paragraphs} paragraphs: ${fault}`,
            )
          const isBelow = at.top >= from.bottom
          const isAbove = at.bottom <= from.top
          const scrolls = popover.scrollHeight > popover.clientHeight
          const beside = Math.min(at.left, innerWidth - at.right)
          if (beside < 7.5) say(`only ${beside} px from the edge beside it`)
          const ends = [at.top, innerHeight - at.bottom]
          const room = isMeasured
            ? Math.max(from.top, innerHeight - from.bottom)
            : (innerHeight - from.height) / 2
          const limit = room - 16
          // Its last line shows half: with the gap behind it, a popover ends less than one and a half lines earlier.
          const short =
            isMeasured && scrolls ? 1.5 * parseFloat(getComputedStyle(popover).lineHeight) : 1
          const isFull = at.height > limit - short && at.height < limit + 1
          if (isLow && scrolls) {
            if (ends.some((end) => Math.abs(end + 2) > 0.5))
              say(`scrolls, but its frame is ${ends.join(' and ')} px from the edges`)
          } else if (Math.min(...ends) < -0.5) say(`ends ${Math.min(...ends)} px from the edge`)
          const share = window.dbfLineAtEdge(popover)
          if (!isLow && isMeasured && scrolls && !(share !== null && share > 0.4 && share < 0.6))
            say(`shows ${share} of its last line`)
          if (!isLow && (scrolls ? !isFull : at.height > limit + 1))
            say(
              `${at.height} px high, with a limit of ${limit} px, and ${scrolls ? '' : 'not '}scrolling`,
            )
          const gap = isBelow ? at.top - from.bottom : from.top - at.bottom
          if ((isBelow || isAbove) && Math.abs(gap - 8) > 1) say(`${gap} px from its button`)
          // The browser chooses the side before the script shortens a popover to the middle of a line.
          const whole = isLow ? popover.scrollHeight + 4 : scrolls ? limit : at.height
          if (!isBelow && whole <= innerHeight - from.bottom - 8) say(`not below, where it fits`)
          if (!isBelow && !isAbove && (!isLow || whole <= from.top - 8)) say('over its button')
          const toRight = { room: innerWidth - from.left, off: at.left - from.left }
          const toLeft = { room: from.right, off: from.right - at.right }
          const [first, second] = ofPassage === 'ltr' ? [toRight, toLeft] : [toLeft, toRight]
          if (isBelow && at.width + 24 <= first.room) {
            if (Math.abs(first.off) > 1) say(`begins ${first.off} px behind its button`)
          } else if (isBelow && at.width + 24 <= second.room)
            if (Math.abs(second.off) > 1) say(`ends ${second.off} px before its button does`)
          if (at.right < from.left || at.left > from.right) say('beside its button')
          popover.hidePopover()
          holder.remove()
          found.push(isBelow ? '+below' : isAbove ? '+above' : '+over')
        }
        document.documentElement.dir = 'ltr'
        return found
      }, isMeasured)),
    )
  }
  const count = (place: string) => faults.filter((fault) => fault === place).length
  expect(faults.filter((fault) => !fault.startsWith('+'))).toEqual([])
  expect(count('+below'), 'how often it stands below its button').toBeGreaterThan(40)
  expect(count('+above'), 'how often it stands above its button').toBeGreaterThan(12)
  expect(count('+over'), 'how often it lies over its button').toBeGreaterThan(4)
}

/** The open sign with the name of a symbol. */
export const nameSign = (page: Page): Locator => page.locator('.tooltip:popover-open')

/** Far from every control. */
const AWAY = { x: 600, y: 500 }

/**
 * A tooltip names a control that shows only a symbol: a moment after a pointer has come to it, at once with the
 * keyboard. It stays while the pointer rests on it, leaves with the Escape key and comes back when somebody points again.
 * The next symbol shows its name without the wait, and what was moved last counts. A pointer that happens to lie where a
 * sign opens with the keyboard does not hold it: browsers tell the page about it although nobody has moved it.
 *
 * @param page - A page of any engine.
 */
export async function checkTooltip(page: Page): Promise<void> {
  const others = `${symbolButton('search', 'Suchen', 'id="search"')}
    <button class="button" type="button" id="word"><span class="icon icon-download" aria-hidden="true"></span>Laden</button>
    <a class="button-quiet" id="more" href="/"><span class="icon icon-external" aria-hidden="true"></span>W3C<span class="visually-hidden"> (externer Link)</span></a>`
  await openAbove(page, `<div class="actions">${sample('tooltip')}${others}</div>`, ['tooltip'])
  await page.setViewportSize({ width: 900, height: 600 })
  const print = page.locator('.button-quiet').first()
  const search = page.locator('#search')
  const sign = nameSign(page)

  await print.hover()
  await page.waitForTimeout(120)
  await expect(sign, 'as the pointer passes').toHaveCount(0)
  await expect(sign, 'once the pointer rests').toHaveText('Drucken')
  const [name, control] = [await placeOf(sign), await placeOf(print)]
  expect(Math.round(name.top - control.bottom), 'px below the control').toBe(8)
  expect(Math.abs(name.left + name.right - control.left - control.right)).toBeLessThanOrEqual(2)
  for (const [y, where] of [
    [name.top - 4, 'between both'],
    [name.bottom - 6, 'on the sign'],
  ] as const) {
    await page.mouse.move(name.left + 6, y, { steps: 6 })
    await page.waitForTimeout(450)
    await expect(sign, `with the pointer ${where}`).toHaveText('Drucken')
  }
  await search.hover()
  await expect(sign, 'without the wait').toHaveText('Suchen', { timeout: 200 })
  await page.keyboard.press('Escape')
  await expect(sign, 'after the Escape key').toHaveCount(0)
  await page.mouse.move(AWAY.x, AWAY.y)
  await search.hover()
  await expect(sign, 'when somebody points again').toHaveText('Suchen')
  for (const id of ['#word', '#more']) {
    await page.locator(id).hover()
    await page.waitForTimeout(450)
    await expect(sign, `${id}, which has words`).toHaveCount(0)
  }

  await page.mouse.move(AWAY.x, AWAY.y)
  await page.keyboard.press('Tab')
  await expect(print).toBeFocused()
  await expect(sign, 'at once with the keyboard').toHaveText('Drucken', { timeout: 200 })
  await search.hover()
  await expect(sign, 'the pointer moved last').toHaveText('Suchen')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Shift+Tab')
  await expect(sign, 'the focus moved last').toHaveText('Drucken')
  await page.mouse.move(AWAY.x, AWAY.y)
  await page.waitForTimeout(450)
  await expect(sign, 'with the focus, after the pointer has gone').toHaveText('Drucken')

  const { left, top, width, height } = await placeOf(sign)
  const leave = () => print.evaluate((button: HTMLElement) => button.blur())
  for (const isMoved of [false, true]) {
    await leave()
    await expect(sign, 'without the focus').toHaveCount(0)
    await page.mouse.move(left + width / 2, top + height / 2)
    await print.evaluate((button: HTMLElement) =>
      button.focus({ focusVisible: true } as FocusOptions),
    )
    await expect(sign, 'above the pointer').toHaveText('Drucken')
    await page.waitForTimeout(400)
    if (isMoved) await page.mouse.move(left + width / 2 + 3, top + height / 2)
    await leave()
    await page.waitForTimeout(450)
    const when = isMoved ? 'under a pointer that somebody moves' : 'under one that nobody moves'
    await expect(sign, when).toHaveCount(isMoved ? 1 : 0)
    await page.mouse.move(AWAY.x, AWAY.y)
  }
}

/**
 * The sign says what holds now: it follows a name that changes and goes with its control. A click on the sign closes it,
 * because it can lie over another control, and after the Escape key the next symbol still shows its name.
 *
 * @param page - A page of any engine.
 */
export async function checkTooltipChanges(page: Page): Promise<void> {
  const body = `<div class="actions" style="padding-block-end: 80px">${sample('tooltip')}${symbolButton('search', 'Suchen', 'id="search"')}</div>`
  await openAbove(page, body, ['tooltip'])
  const print = page.locator('.button-quiet').first()
  const search = page.locator('#search')
  const sign = nameSign(page)

  await print.hover()
  await expect(sign).toHaveText('Drucken')
  await print.evaluate((button) => (button.lastElementChild!.textContent = 'Wird gedruckt'))
  await expect(sign, 'once the control has another name').toHaveText('Wird gedruckt')
  await print.evaluate((button) => (button.lastElementChild!.textContent = 'Drucken'))

  const { left, top, width, height } = await placeOf(sign)
  await page.evaluate(
    ({ left, top, width, height }) => {
      const below = document.createElement('button')
      below.id = 'below'
      below.style.cssText = `position: fixed; left: ${left}px; top: ${top}px; width: ${width}px; height: ${height}px`
      below.onclick = () => (below.dataset.clicked = '')
      document.body.append(below)
    },
    { left, top, width, height },
  )
  await page.mouse.move(left + width / 2, top + height / 2, { steps: 4 })
  await expect(sign, 'with the pointer on it').toHaveText('Drucken')
  await page.mouse.click(left + width / 2, top + height / 2)
  await expect(sign, 'after a click on it').toHaveCount(0)
  await page.mouse.click(left + width / 2, top + height / 2)
  await expect(page.locator('#below'), 'which it has covered').toHaveAttribute('data-clicked')

  await search.press('Shift+Tab')
  await expect(sign).toHaveText('Drucken')
  await page.keyboard.press('Escape')
  await expect(sign, 'after the Escape key').toHaveCount(0)
  await page.keyboard.press('Tab')
  await expect(sign, 'on the next symbol').toHaveText('Suchen')
  await page.keyboard.press('Shift+Tab')
  await expect(sign, 'when somebody comes back').toHaveText('Drucken')

  await search.hover()
  await expect(sign).toHaveText('Suchen')
  await search.evaluate((button) => button.remove())
  await expect(
    page.locator('.tooltip', { hasText: 'Suchen' }),
    'once its control is gone',
  ).toBeHidden()
}

/**
 * The name of the control with the focus stays while the page moves under a pointer that nobody moves, as when a key has
 * scrolled it or has made something narrower: another symbol may lie there then, and browsers tell the page that the
 * pointer has come to it. Once somebody moves the pointer, that symbol shows its name.
 *
 * @param page - A page of any engine.
 */
export async function checkTooltipWhilePageMoves(page: Page): Promise<void> {
  const body = `<div id="room" style="block-size: 200px"></div>
      <div class="actions" style="padding-block-end: 80px">${sample('tooltip')}${symbolButton('search', 'Suchen', 'id="search"')}</div>`
  await openAbove(page, body, ['tooltip'])
  const print = page.locator('.button-quiet').first()
  const search = page.locator('#search')
  const sign = nameSign(page)
  const { left, top, width, height } = await placeOf(search)
  const [x, y] = [left + width / 2, top + height / 2 - 100]
  await page.mouse.move(x, y)
  await page.keyboard.press('Tab')
  await expect(print).toBeFocused()
  await expect(sign).toHaveText('Drucken')
  await page.locator('#room').evaluate((element) => (element.style.blockSize = '100px'))
  await expect
    .poll(() => search.evaluate((button) => button.matches(':hover')), 'below the pointer now')
    .toBe(true)
  await page.waitForTimeout(450)
  await expect(sign, 'while nobody moves the pointer').toHaveText('Drucken')
  await page.mouse.move(x + 3, y)
  await expect(sign, 'once somebody moves it').toHaveText('Suchen')
}

/**
 * In a dialog the sign lies above it, and the Escape key closes the sign first and the dialog only after that. A name
 * from the page behind a dialog never shows, and where a browser shows no sign, the Escape key closes the dialog at once.
 *
 * @param page - A page of any engine.
 */
export async function checkTooltipInDialog(page: Page): Promise<void> {
  const body = `<button class="button" type="button" command="show-modal" commandfor="page">Seite</button>
      ${symbolButton('search', 'Suchen', 'id="search"')}
      <dialog class="dialog" id="page" aria-labelledby="title"><h2 class="dialog-title" id="title">Seite drucken?</h2>
        <div class="actions">${sample('tooltip')}<button class="button-secondary" type="button" command="close" commandfor="page" autofocus>Abbrechen</button></div></dialog>`
  await openAbove(page, body, ['dialog', 'tooltip'])
  const dialog = page.locator('dialog')
  const sign = nameSign(page)
  await page.locator('main > .button').press('Enter')
  await page.keyboard.press('Shift+Tab')
  await expect(sign).toHaveText('Drucken')
  const onTop = await sign.evaluate((element) => {
    const { left, top, width, height } = element.getBoundingClientRect()
    return document.elementFromPoint(left + width / 2, top + height / 2) === element
  })
  expect(onTop, 'above the dialog').toBe(true)
  await page.keyboard.press('Escape')
  await expect(sign).toHaveCount(0)
  await expect(dialog, 'after the first Escape key').toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog, 'after the second').toBeHidden()
  await expect(page.locator('main > .button')).toBeFocused()

  // A dialog that opens by itself, such as the warning before the end of a session
  await page.keyboard.press('Tab')
  await expect(sign).toHaveText('Suchen')
  await dialog.evaluate((element: HTMLDialogElement) => element.showModal())
  await expect(sign, 'behind a dialog').toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(dialog, 'which one Escape key closes').toBeHidden()

  await page.addStyleTag({ content: '.tooltip { display: none !important }' })
  await page.locator('main > .button').press('Enter')
  await page.keyboard.press('Shift+Tab')
  await page.waitForTimeout(100)
  await page.keyboard.press('Escape')
  await expect(dialog, 'in a browser that shows no sign').toBeHidden()
}

/**
 * A callout is there as the page appears, closes with „Hinweis schließen“ and stays away on the next visit. The focus
 * then goes to what it has explained: to the chosen one of several radio buttons, to the first control that is there and
 * available, or to the element itself where that holds none. It closes too where the browser stores nothing. A double
 * click and an Enter key that somebody holds only close it: what it has explained moves up under the pointer and has
 * the focus then.
 *
 * @param page - A page of any engine.
 */
export async function checkCallout(page: Page): Promise<void> {
  await page.route('**/callout.js', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: script('callout') }),
  )
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  const [bubble, explained] = sample('callout').split('<script src="/callout.js"></script>')
  const withScript = `${bubble}<script src="/callout.js"></script>`
  const callout = page.locator('.callout')
  const close = page.getByRole('button', { name: 'Hinweis schließen' })

  const ways: [string, string, string][] = [
    ['the chosen segment', explained, '[value="liste"]'],
    [
      'another chosen segment',
      explained.replace(' checked', '').replace('value="kalender"', 'value="kalender" checked'),
      '[value="kalender"]',
    ],
    ['a button', '<button type="button" id="save">Speichern</button>', '#save'],
    ['a link in a paragraph', '<p>Lies <a href="/">mehr</a>.</p>', 'p > a'],
    ['a text without a control', '<p id="text">Wir haben jetzt auch abends offen.</p>', '#text'],
    [
      'a control behind others that nobody can use',
      '<form><input type="hidden" name="token"><button type="button" disabled>Senden</button><input id="search"></form>',
      '#search',
    ],
    ['nothing', '', ''],
  ]
  for (const [name, element, focused] of ways) {
    await openWithStyles(page, `<main style="padding: 40px">${withScript}${element}</main>`)
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    await expect(callout, name).toBeVisible()
    await close.press('Enter')
    await expect(callout, name).toBeHidden()
    await expect(page.locator(`main ${focused}`), name).toBeFocused()
    await page.reload()
    await expect(page.locator('main')).toBeAttached()
    await expect(callout, `${name}, on the next visit`).toBeHidden()
    await page.unroute('**/page-of-a-test')
  }

  // Once it has gone, what follows moves up: what it has explained has the focus, and another button is under the pointer.
  const button = (id: string, height: string) =>
    `<button type="button" id="${id}" style="display: block; block-size: ${height}; inline-size: 100%" onclick="this.dataset.clicked = 1">Speichern</button>`
  await openWithStyles(
    page,
    `<main style="padding: 40px">${withScript}${button('explained', '3rem')}${button('beneath', '20rem')}</main>`,
  )
  const [target, beneath] = [page.locator('#explained'), page.locator('#beneath')]
  for (const way of ['a double click', 'an Enter key that somebody holds'] as const) {
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    const { left, top, width, height } = await placeOf(close)
    const middle = [left + width / 2, top + height / 2] as const
    if (way === 'a double click') await page.mouse.dblclick(...middle)
    else {
      await close.focus()
      await holdEnter(page)
    }
    await expect(callout, way).toBeHidden()
    await expect(target, way).toBeFocused()
    await page.waitForTimeout(DOUBLE_CLICK)
    await expect(target, way).toBeFocused()
    await expect(target, way).not.toHaveAttribute('data-clicked')
    await expect(beneath, way).not.toHaveAttribute('data-clicked')
    await page.mouse.click(...middle)
    await expect(beneath, `under the pointer after ${way}`).toHaveAttribute('data-clicked')
  }
  await page.unroute('**/page-of-a-test')

  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new DOMException('Nothing is stored here.', 'SecurityError')
      },
    })
  })
  await openWithStyles(page, `<main style="padding: 40px">${withScript}${explained}</main>`)
  await expect(callout, 'in a browser that stores nothing').toBeVisible()
  await close.click()
  await expect(callout).toBeHidden()
  expect(errors).toEqual([])
}

/**
 * On paper none of them shows, also an open one, and the page is there.
 *
 * @param page - A page of any engine.
 */
export async function checkNothingAboveOnPaper(page: Page): Promise<void> {
  await openAbove(
    page,
    `<h1>Unterlagen</h1>${sample('callout')
      .replace(' hidden', '')
      .replace(
        /<script.*?<\/script>/,
        '',
      )}${sample('dialog')}${sample('popover')}${sample('tooltip')}`,
    ['dialog', 'popover', 'tooltip'],
  )
  const above = page.locator('.dialog, .popover, .tooltip, .callout')
  const shown = () =>
    above.evaluateAll((elements) =>
      elements.filter((element) => element.checkVisibility()).map((element) => element.className),
    )
  await page.locator('.popover-button').press('Enter')
  expect(await shown()).toEqual(['callout', 'popover'])
  await page.emulateMedia({ media: 'print' })
  expect(await shown(), 'on paper').toEqual([])
  await page.emulateMedia({ media: 'screen' })
  await page.keyboard.press('Escape')
  await page.locator('[commandfor]').press('Enter')
  expect(await shown()).toEqual(['callout', 'dialog'])
  await page.emulateMedia({ media: 'print' })
  expect(await shown(), 'on paper').toEqual([])
  await expect(page.getByRole('heading', { name: 'Unterlagen' })).toBeVisible()
}
