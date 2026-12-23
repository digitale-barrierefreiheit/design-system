/**
 * The script on the page of the Notice, which brings a notice into view after an action of the reader, for
 * the tests in every engine.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { openWithStyles, samples } from './samples'

/**
 * The form of the checks, with more page above and below it than a window holds. What stands right above
 * it can go when the answer arrives, as an Error Summary does; the page then moves up in every engine, as in
 * Safari, because the checks switch off what keeps the place of the text in the others (`overflow-anchor`).
 */
const FORM = `
  <div style="block-size: 90rem"></div>
  <div class="goes" style="block-size: 30rem"></div>
  <form class="form" novalidate>
    <div class="field">
      <label class="field-label" for="name">Vor- und Nachname</label>
      <input class="field-input" id="name">
    </div>
    <div class="field">
      <label class="field-label" for="email">E-Mail-Adresse</label>
      <input class="field-input" id="email">
    </div>
    <div class="actions"><button type="submit" class="button">Antrag absenden</button></div>
    <div role="alert"></div>
  </form>
  <button type="button" class="button-quiet">Entwurf löschen</button>
  <div style="block-size: 90rem"></div>`

/** What a page around the script does: it sends the form and shows the notice when the answer arrives. */
const SEND = `
  const sent = new Promise((answer) => { window.answer = answer })
  document.querySelector('form').addEventListener('submit', async (event) => {
    event.preventDefault()
    await sent
    show()
  })
  function show() {
    const region = document.querySelector('[role="alert"]')
    if (window.shrinks) document.querySelector('.goes').remove()
    region.innerHTML = '<div class="notice notice-error"><p class="notice-label">Fehler</p>' +
      '<p class="notice-title">Der Antrag wurde nicht gesendet.</p>' +
      '<p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.</p></div>'
    const before = scrollY
    scrollToNotice(region.firstElementChild)
    window.moved = scrollY - before
  }`

/**
 * Waits until the page has stopped scrolling: the engine of Safari brings a field that gets the focus into
 * view a moment later, which would undo what the script does right after it. People have been in their field
 * for longer when they press the Enter key.
 */
const settled = (page: Page): Promise<void> =>
  page.evaluate(async () => {
    for (let last = NaN; last !== scrollY;) {
      last = scrollY
      await new Promise((done) => setTimeout(done, 100))
    }
  })

/** Presses the Enter key in a field in which people have written. */
async function enter(page: Page, field: string): Promise<void> {
  await page.focus(field)
  await settled(page)
  await page.keyboard.press('Enter')
}

/** Presses the button, and then something for a script to notice. */
async function pressThen(page: Page, next: (page: Page) => Promise<unknown>): Promise<void> {
  await page.click('.button')
  await next(page)
}

/**
 * Tells the page of an event that not every engine lets a test cause: the wheel with the key Control, by
 * which people zoom, or fingers on the screen.
 */
const tell = (page: Page, type: 'wheel' | 'touchmove', detail: object): Promise<unknown> =>
  page.evaluate(
    ([type, detail]) => {
      const event = Object.assign(new Event(type, { bubbles: true }), detail)
      return document.querySelector('form')!.dispatchEvent(event)
    },
    [type, detail] as const,
  )

/** What people do before the answer arrives, and what the page does then. */
const WAYS: {
  name: string
  act: (page: Page) => Promise<unknown>
  /** Whether an `<input>` sends the form, as on many older websites, instead of a `<button>`. */
  input?: boolean
  /** What has to be in view beside the notice. */
  sees?: string
  /** Whether the page has to stay where it is. */
  stays?: boolean
  /** Whether what stands above the form goes as the answer arrives, and the form moves up. */
  shrinks?: boolean
  /** Height of the window, if the usual one does not fit the case. */
  height?: number
}[] = [
  { name: 'the button', act: (page) => page.click('.button'), sees: '.button' },
  {
    name: 'the button, which takes no focus in Safari',
    act: async (page) => {
      await page.evaluate(() => {
        addEventListener('mousedown', (event) => event.preventDefault())
      })
      await page.click('.button')
    },
    sees: '.button',
  },
  {
    name: 'an input that sends the form',
    act: (page) => page.click('.button'),
    sees: '.button',
    input: true,
  },
  {
    name: 'the Enter key in a field with an input that sends the form',
    act: (page) => enter(page, '#email'),
    sees: '#email',
    input: true,
  },
  {
    name: 'the Enter key in a field',
    act: (page) => enter(page, '#email'),
    sees: '#email',
  },
  {
    name: 'the button, while the form moves up',
    act: (page) => page.click('.button'),
    sees: '.button',
    shrinks: true,
  },
  {
    name: 'the Enter key in a field, while the form moves up',
    act: (page) => enter(page, '#email'),
    sees: '#email',
    shrinks: true,
  },
  {
    name: 'the Enter key in a field too far away to be in view with the notice',
    act: (page) => enter(page, '#name'),
    height: 260,
  },
  {
    // They stop a screen reader or belong to other programs, such as a magnifier.
    name: 'the button, then keys that move nothing',
    act: (page) =>
      pressThen(page, async ({ keyboard }) => {
        for (const key of ['Control', 'Shift', 'Alt', 'Meta', 'CapsLock']) await keyboard.press(key)
      }),
    sees: '.button',
  },
  {
    name: 'the button, then zooming with the wheel',
    act: (page) => pressThen(page, () => tell(page, 'wheel', { ctrlKey: true })),
    sees: '.button',
  },
  {
    name: 'the button, then zooming with two fingers',
    act: (page) => pressThen(page, () => tell(page, 'touchmove', { touches: [1, 2] })),
    sees: '.button',
  },
  {
    name: 'the Enter key in a field, then more words there',
    act: async (page) => {
      await enter(page, '#email')
      await page.keyboard.type('a')
    },
    stays: true,
  },
  {
    name: 'the button, then the wheel',
    act: (page) =>
      pressThen(page, async () => {
        await page.mouse.wheel(0, -120)
        await page.waitForFunction(() => scrollY !== (window as unknown as { start: number }).start)
        await settled(page)
      }),
    stays: true,
  },
  {
    name: 'the button, then a finger',
    act: (page) => pressThen(page, () => tell(page, 'touchmove', { touches: [1] })),
    stays: true,
  },
  {
    name: 'the button, then a key that scrolls',
    act: (page) =>
      pressThen(page, async () => {
        await page.keyboard.press('PageUp')
        await settled(page)
      }),
    stays: true,
  },
  {
    name: 'the button, then the Tab key',
    act: (page) =>
      pressThen(page, async () => {
        await page.keyboard.press('Tab')
        await expect(page.locator('.button-quiet')).toBeFocused()
        await settled(page)
      }),
    stays: true,
  },
  {
    name: 'the button, then a click into a field',
    act: (page) => pressThen(page, () => page.click('#email')),
    stays: true,
  },
  {
    // As programs for speech input and screen readers move it, without a key or a click.
    name: 'the button, then the focus in a field',
    act: (page) =>
      pressThen(page, () =>
        page.evaluate(() => document.getElementById('name')!.focus({ preventScroll: true })),
      ),
    stays: true,
  },
  {
    name: 'nothing',
    act: (page) => page.evaluate(() => (window as unknown as { show(): void }).show()),
    stays: true,
  },
]

/** Height of the bar at the lower edge of the window that stays there while the page of the checks scrolls. */
const BAR = '3rem'

/**
 * Checks that the script brings the notice into view after the button or the Enter key, together with what
 * has sent the form, at once also on a page that scrolls smoothly, and clear of a bar that stays at the edge
 * of the window and for which the page keeps the room that the manual asks for; and that the page stays where
 * it is when people have done something else before the answer arrives.
 *
 * @param page - A page of the manual; the check opens pages of its own in it.
 */
export async function checkNoticeIntoView(page: Page): Promise<void> {
  const [script] = samples('komponenten/notice', 'js')
  expect(script, 'the script of the page').toContain('scrollToNotice')
  await openWithStyles(
    page,
    `<style>
      html { scroll-behavior: smooth; overflow-anchor: none; scroll-padding-block-end: ${BAR} }
      .bar { position: fixed; inset: auto 0 0; block-size: ${BAR} }
    </style>${FORM}<div class="bar"></div><script>${script}${SEND}</script>`,
  )
  for (const { name, act, input, sees, stays, shrinks, height = 528 } of WAYS) {
    await page.setViewportSize({ width: 360, height })
    await page.reload()
    await page.evaluate(() => document.fonts.ready)
    // The button stands right above the bar at the edge, so that the notice appears out of view.
    await page.evaluate(
      ({ shrinks, input }) => {
        const button = document.querySelector('.button')!
        if (input) button.outerHTML = '<input type="submit" class="button" value="Antrag absenden">'
        const { bottom } = document.querySelector('.button')!.getBoundingClientRect()
        const { top } = document.querySelector('.bar')!.getBoundingClientRect()
        scrollBy({ top: bottom - top + 8, behavior: 'instant' })
        Object.assign(window, { start: scrollY, shrinks })
      },
      { shrinks, input },
    )
    await act(page)
    await page.evaluate(() => (window as unknown as { answer(): void }).answer())
    const notice = page.locator('.notice')
    await expect(notice, name).toBeAttached()
    const moved = await page.evaluate(() => (window as unknown as { moved: number }).moved)
    if (stays) {
      expect(moved, `the page stays where it is after ${name}`).toBe(0)
      continue
    }
    expect(moved, `the page scrolls at once after ${name}`).not.toBe(0)
    await expect(notice, `the notice after ${name}`).toBeInViewport({ ratio: 0.99 })
    const covered = await notice.evaluate(
      (element) =>
        element.getBoundingClientRect().bottom -
        document.querySelector('.bar')!.getBoundingClientRect().top,
    )
    expect(covered, `the bar over the notice after ${name}`).toBeLessThan(1)
    if (sees)
      await expect(page.locator(sees), `what has sent the form, ${name}`).toBeInViewport({
        ratio: 0.99,
      })
  }
}

/** A notice with a button for the next attempt, whose title counts the attempts, as the page asks for it. */
const RETRY = `
  <div style="block-size: 90rem"></div>
  <div role="alert">
    <div class="notice notice-error">
      <p class="notice-label">Fehler</p>
      <p class="notice-title">Der Antrag wurde nicht gesendet.</p>
      <p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.</p>
      <div class="actions"><button type="button" class="button-secondary">Noch einmal senden</button></div>
    </div>
  </div>
  <div style="block-size: 90rem"></div>`

/** What a page around the script does when the next attempt has failed too. */
const FAIL_AGAIN = `
  document.querySelector('button').addEventListener('click', () => {
    document.querySelector('.notice-title').textContent =
      'Der Antrag wurde wieder nicht gesendet (Versuch 2).'
    scrollToNotice(document.querySelector('.notice'))
  })`

/**
 * Checks that people see what is new in a notice whose own button starts the next attempt: its title, also
 * where the window is lower than the notice and shows only its button, as on a laptop at 400 %.
 *
 * @param page - A page of the manual; the check opens pages of its own in it.
 */
export async function checkRetriedNotice(page: Page): Promise<void> {
  const [script] = samples('komponenten/notice', 'js')
  await openWithStyles(page, `${RETRY}<script>${script}${FAIL_AGAIN}</script>`)
  for (const [width, height] of [
    [320, 180],
    [640, 180],
    [360, 640],
  ]) {
    const size = `${width} × ${height} px`
    await page.setViewportSize({ width, height })
    await page.reload()
    await page.evaluate(() => document.fonts.ready)
    await page.locator('button').scrollIntoViewIfNeeded()
    await page.click('button')
    const title = page.locator('.notice-title')
    await expect(title, size).toContainText('Versuch 2')
    await expect(title, `the title in a window of ${size}`).toBeInViewport({ ratio: 0.99 })
    await expect(page.locator('.notice-label'), `the type at ${size}`).toBeInViewport({
      ratio: 0.99,
    })
  }
}
