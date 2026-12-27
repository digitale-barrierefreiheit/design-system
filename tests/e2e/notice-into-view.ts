/**
 * The script on the page of the Notice, which brings a notice into view after an action of the reader, for
 * the tests in every engine.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { DIALOG_OPENS, DOUBLE_CLICK, holdEnter, withoutFocusByClick } from './above-page'
import { tabKey } from './manual-navigation'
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
    <div aria-live="assertive"></div>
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
    const region = document.querySelector('[aria-live]')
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
  <div aria-live="assertive">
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

/** Writes a notice whose button starts the next attempt, and after a successful one the notice that says so. */
const SEND_AGAIN = `
  const region = document.querySelector('[aria-live]')
  const answered = () => new Promise((answer) => { window.answer = answer })
  const write = (type, word, title, more = '') => {
    region.innerHTML = '<div class="notice notice-' + type + '"><p class="notice-label">' + word +
      '</p><p class="notice-title">' + title + '</p>' + more + '</div>'
    return region.firstElementChild
  }
  document.querySelector('form').addEventListener('submit', async (event) => {
    event.preventDefault()
    await answered()
    const notice = write('error', 'Fehler', 'Der Antrag wurde nicht gesendet.',
      '<div class="actions"><button type="button" class="button-secondary">Noch einmal senden</button></div>')
    scrollToNotice(notice)
    notice.querySelector('button').addEventListener('click', async () => {
      await answered()
      // What gets the focus back is out of view, right above the window.
      const place = document.querySelector(focus).getBoundingClientRect()
      scrollBy({ top: place.bottom + 8, behavior: 'instant' })
      const start = scrollY
      returnFocus(notice)
      const jumped = scrollY - start
      const { top, bottom } = document.querySelector(focus).getBoundingClientRect()
      const isInView = top >= 0 && bottom <= innerHeight
      const next = write('success', 'Erfolg', 'Der Antrag ist angekommen.')
      // The next notice appears out of view too, right below the window.
      const below = next.getBoundingClientRect().top - innerHeight + 8
      scrollBy({ top: below, behavior: 'instant' })
      const before = scrollY
      scrollToNotice(next)
      window.outcome = { jumped, isInView, moved: scrollY - before }
    })
  })`

/** What the page has done after the answer to the next attempt. */
interface Outcome {
  /** By how much it has moved as the focus went back. */
  jumped: number
  /** Whether what has the focus was in view then, before the next notice came. */
  isInView: boolean
  /** By how much it has moved for the next notice. */
  moved: number
}

/** What people do before a notice with a button appears and while its button is at work. */
const RETURNS: {
  name: string
  /** How they send the form. */
  send: (page: Page) => Promise<unknown>
  /** What they do while the first attempt runs. */
  meanwhile?: (page: Page) => Promise<unknown>
  /** What they do while the next attempt runs. */
  waiting?: (page: Page) => Promise<unknown>
  /** What has the focus in the end. */
  focus: string
  /** Whether a click gives a button no focus, as in Safari. */
  noFocus?: boolean
}[] = [
  { name: 'the button', send: (page) => page.click('.button'), focus: '.button' },
  {
    name: 'the button, where a click gives no focus',
    send: (page) => page.click('.button'),
    focus: '.button',
    noFocus: true,
  },
  { name: 'the Enter key in a field', send: (page) => enter(page, '#email'), focus: '#email' },
  {
    name: 'the button, and words in a field before the notice appears',
    send: (page) => page.click('.button'),
    meanwhile: async (page) => {
      await page.click('#email')
      await page.keyboard.type('a')
    },
    focus: '#email',
  },
  {
    name: 'the Enter key in a field, and the wheel while the next attempt runs',
    send: (page) => enter(page, '#email'),
    waiting: async (page) => {
      const before = await page.evaluate(() => scrollY)
      await page.mouse.wheel(0, -120)
      await page.waitForFunction((before) => scrollY !== before, before)
      await settled(page)
    },
    focus: '#email',
  },
  {
    // As programs for speech input and screen readers move it, without a key or a click.
    name: 'the button, and the focus in a field while the next attempt runs',
    send: (page) => page.click('.button'),
    waiting: (page) =>
      page.evaluate(() => document.getElementById('name')!.focus({ preventScroll: true })),
    focus: '#name',
  },
]

/**
 * Checks where the focus goes when the button in a notice has succeeded: back to the button or the field that
 * people used before the notice, unless they have moved it themselves. It comes into view there, also where no
 * other notice follows. The next notice comes into view together with it, because the focus that the script
 * moves is no sign that people have gone on; and the page stays where it is if they really have.
 *
 * @param page - A page of the manual; the check opens pages of its own in it.
 */
export async function checkReturnedFocus(page: Page): Promise<void> {
  const [script] = samples('komponenten/notice', 'js')
  expect(script, 'the script of the page').toContain('returnFocus')
  await openWithStyles(
    page,
    `<style>html { overflow-anchor: none }</style>${FORM}<script>${script}${SEND_AGAIN}</script>`,
  )
  await page.setViewportSize({ width: 360, height: 528 })
  const answer = () => page.evaluate(() => (window as unknown as { answer(): void }).answer())
  for (const { name, send, meanwhile, waiting, focus, noFocus } of RETURNS) {
    await page.reload()
    await page.evaluate(() => document.fonts.ready)
    if (noFocus)
      await page.evaluate(() =>
        addEventListener('mousedown', (event) => {
          event.preventDefault()
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
        }),
      )
    await page.evaluate((focus) => Object.assign(window, { focus }), focus)
    await send(page)
    await meanwhile?.(page)
    await answer()
    await page.click('.notice button')
    await waiting?.(page)
    await answer()
    const next = page.locator('.notice-success')
    await expect(next, name).toBeAttached()
    await expect(page.locator(focus), `the focus after ${name}`).toBeFocused()
    const { jumped, isInView, moved } = await page.evaluate(
      () => (window as unknown as { outcome: Outcome }).outcome,
    )
    if (waiting) {
      expect([jumped, moved], `the page stays where it is after ${name}`).toEqual([0, 0])
      continue
    }
    expect(isInView, `the focus is in view before the next notice, after ${name}`).toBe(true)
    expect(moved, `the page scrolls after ${name}`).not.toBe(0)
    await expect(next, `the next notice after ${name}`).toBeInViewport({ ratio: 0.99 })
    await expect(page.locator(focus), `what has the focus after ${name}`).toBeInViewport({
      ratio: 0.99,
    })
  }
}

/** A question in a dialog, and the region for the notice below the button that opens it. */
const QUESTION = `
  <div style="block-size: 90rem"></div>
  ${samples('komponenten/dialog', 'html')[0].replace('<dialog', '<div aria-live="polite"></div>$&')}
  <div style="block-size: 90rem"></div>`

/** What a page around the script does: it closes the dialog and then says that the action has worked. */
const ANSWER = `
  document.querySelector('dialog form').addEventListener('submit', (event) => {
    if (event.submitter.formMethod === 'dialog') return
    event.preventDefault()
    event.target.closest('dialog').close()
    const region = document.querySelector('[aria-live="polite"]')
    region.innerHTML = '<div class="notice notice-success"><p class="notice-label">Erledigt</p>' +
      '<p class="notice-title">Der Entwurf ist gelöscht.</p></div>'
    scrollToNotice(region.firstElementChild)
  })`

/**
 * Answers the question in a dialog. The button that has been pressed is gone with the dialog, so the page shows
 * the one that has opened it, together with the notice – also where somebody has scrolled the page behind the
 * dialog, as Firefox lets people do, and where a click gives no button the focus, as in Safari.
 */
export async function checkAnsweredDialog(page: Page): Promise<void> {
  const [toView] = samples('komponenten/notice', 'js')
  const [opens] = samples('komponenten/dialog', 'js')
  await openWithStyles(page, `${QUESTION}<script>${toView}${opens}${ANSWER}</script>`)
  const button = page.locator('[command="show-modal"]')
  const notice = page.locator('.notice')
  for (const isSafari of [false, true])
    for (const scrolled of [0, 900, -900]) {
      await page.reload()
      if (isSafari) await withoutFocusByClick(page)
      await button.scrollIntoViewIfNeeded()
      await settled(page)
      await button.click()
      await page.waitForTimeout(DIALOG_OPENS)
      await page.evaluate((by) => scrollBy({ top: by, behavior: 'instant' }), scrolled)
      await page.locator('dialog .button').click()
      const name = `${scrolled} px further${isSafari ? ', without the focus of a click' : ''}`
      await expect(page.locator('dialog'), name).toBeHidden()
      await expect(button, name).toBeFocused()
      await expect(button, name).toBeInViewport({ ratio: 0.99 })
      await expect(notice, name).toBeInViewport({ ratio: 0.99 })
    }
}

/** The sample of the page: a list in which a notice stands in the place of an entry, and the hidden line after it. */
const DELETED = samples('komponenten/notice', 'html').find((sample) =>
  sample.includes('Rückgängig machen'),
)!

/** A list of files longer than a window, each with a link that opens it and a button that deletes it. */
const FILES = `
  <div style="block-size: 60rem"></div>
  <h2>Deine Dateien</h2>
  <ul role="list">${Array.from(
    { length: 20 },
    (_, n) =>
      `<li><a href="/datei-${n + 1}">Datei ${n + 1}</a> <button type="button" class="button-quiet" aria-label="Datei ${n + 1} löschen">Löschen</button></li>`,
  ).join('')}</ul>
  ${DELETED.split('</ul>')[1]}
  <div style="block-size: 60rem"></div>`

/** What a page around the function does: it deletes, and shows the notice once the server has answered. */
const DELETE = `
  window.done = []
  document.querySelector('ul').addEventListener('click', ({ target }) => {
    const link = target.closest('a')
    if (link) return done.push(link.textContent + ' opened')
    const name = target.getAttribute('aria-label')?.replace(' löschen', '')
    if (!name) return
    done.push(name + ' deleted')
    const holder = document.createElement('template')
    holder.innerHTML = ${JSON.stringify(DELETED)}.replace('Einladung zum Vortrag', name)
    const notice = holder.content.querySelector('.notice')
    notice.querySelector('button').addEventListener('click', () => done.push(name + ' taken back'))
    const show = () => replaceWithNotice(target.closest('li'), notice)
    if (window.answersAfter) setTimeout(show, answersAfter)
    else show()
  })
  document.querySelector('ul').addEventListener('click', (event) => {
    if (event.target.closest('a')) event.preventDefault()
  })`

/** Opens the list of files, with the scripts of the page. `answersAfter` in the window holds the server's answer back. */
export async function openFiles(page: Page): Promise<void> {
  const [toView, inPlace] = samples('komponenten/notice', 'js')
  expect(inPlace, 'the function of the page').toContain('replaceWithNotice')
  await openWithStyles(page, `${FILES}<script>${toView}${inPlace}${DELETE}</script>`)
}

/**
 * Checks what happens when a button disappears together with the entry that it has deleted: a notice stands in the
 * place of the entry, nothing jumps, and the focus goes to its title, from which the Tab key leads to „Rückgängig
 * machen“ and to the next entry. That button brings the entry back, and the focus to its title. Neither the second click
 * of a double click nor an Enter key that somebody holds does anything to what lies there then. A focus that people have
 * moved on stays where it is, and then a hidden line says to screen readers what has happened. Every notice stays, also
 * when more entries go.
 *
 * @param page - A page of the manual; the check opens pages of its own in it.
 */
export async function checkDeletedEntry(page: Page): Promise<void> {
  await openFiles(page)
  const entry = (number: number) => page.locator('li').nth(number - 1)
  const button = (number: number) => page.getByRole('button', { name: `Datei ${number} löschen` })
  const title = (number: number) =>
    page.getByRole('heading', {
      name: new RegExp(`^Erledigt ?: Die Datei „Datei ${number}“ ist gelöscht`),
    })
  const undo = page.getByRole('button', { name: 'Rückgängig machen' })
  const done = () => page.evaluate('done')
  const line = page.getByRole('status')
  /** Opens the page anew, with the middle of an entry at a share of the height of the window. */
  const open = async (number: number, share: number): Promise<void> => {
    await page.reload()
    await page.evaluate(() => document.fonts.ready)
    await entry(number).evaluate((element, share) => {
      const { top, height } = element.getBoundingClientRect()
      scrollBy({ top: top + height / 2 - innerHeight * share, behavior: 'instant' })
    }, share)
    await settled(page)
  }
  const place = async (number: number): Promise<number[]> => [
    await entry(number).evaluate((element) => Math.round(element.getBoundingClientRect().top)),
    await page.evaluate(() => Math.round(scrollY)),
  ]
  const middleOf = async (element: Locator): Promise<[number, number]> => {
    const { x, y, width, height } = (await element.boundingBox())!
    return [x + width / 2, y + height / 2]
  }
  const tab = tabKey(page)

  for (const [width, height] of [
    [1280, 720],
    [360, 640],
  ]) {
    await page.setViewportSize({ width, height })
    for (const way of ['the pointer', 'the Enter key'] as const) {
      const where = `with ${way} at ${width} × ${height}`
      await open(15, 0.4)
      const before = await place(15)
      if (way === 'the pointer') await page.mouse.click(...(await middleOf(button(15))))
      else {
        await button(15).focus()
        await page.keyboard.press('Enter')
      }
      await expect(title(15), `the focus after deleting ${where}`).toBeFocused()
      await expect(line, 'what the focus says already').toBeEmpty()
      await expect(page.locator('.notice'), `the notice ${where}`).toBeInViewport({ ratio: 0.99 })
      expect(await place(15), `its place and that of the page ${where}`).toEqual(before)
      await page.keyboard.press(tab)
      await expect(undo, `the first Tab key ${where}`).toBeFocused()
      await page.keyboard.press(tab)
      await expect(entry(16).getByRole('link'), `the second Tab key ${where}`).toBeFocused()
      await undo.focus()
      await page.waitForTimeout(DOUBLE_CLICK)
      if (way === 'the pointer') await page.mouse.click(...(await middleOf(undo)))
      else await page.keyboard.press('Enter')
      const link = entry(15).getByRole('link', { name: 'Datei 15' })
      await expect(link, `the focus after taking back ${where}`).toBeFocused()
      await expect(link, `the entry ${where}`).toBeInViewport({ ratio: 0.99 })
      await expect(page.locator('.notice'), `after taking back ${where}`).toHaveCount(0)
      expect(await done(), where).toEqual(['Datei 15 deleted', 'Datei 15 taken back'])
    }

    // Near the lower edge the page scrolls as the notice appears, so that something else lies under the pointer.
    for (const share of [0.4, 0.9]) {
      const where = `at ${share * 100} % of ${width} × ${height}`
      await open(15, share)
      await page.mouse.dblclick(...(await middleOf(button(15))))
      await expect(title(15), `the focus after a double click ${where}`).toBeFocused()
      await expect(page.locator('.notice'), where).toBeInViewport({ ratio: 0.99 })
      await page.waitForTimeout(DOUBLE_CLICK)
      expect(await done(), `a double click ${where}`).toEqual(['Datei 15 deleted'])
      await page.mouse.dblclick(...(await middleOf(undo)))
      await expect(entry(15).getByRole('link'), where).toBeFocused()
      await page.waitForTimeout(DOUBLE_CLICK)
      expect(await done(), `a double click on the way back ${where}`).toEqual([
        'Datei 15 deleted',
        'Datei 15 taken back',
      ])
    }
  }

  await open(15, 0.4)
  await button(15).focus()
  await holdEnter(page)
  await page.keyboard.press(tab)
  await expect(undo).toBeFocused()
  await holdEnter(page)
  await expect(entry(15).getByRole('link')).toBeFocused()
  expect(await done(), 'while somebody holds the Enter key').toEqual([
    'Datei 15 deleted',
    'Datei 15 taken back',
  ])

  await open(15, 0.4)
  await page.evaluate('answersAfter = 300')
  await button(15).focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press(tab)
  await expect(page.locator('.notice'), 'after a late answer').toHaveCount(1)
  await expect(entry(16).getByRole('link'), 'to which people have gone on').toBeFocused()
  await expect(line, 'for people who have gone on').toHaveText(
    'Erledigt: Die Datei „Datei 15“ ist gelöscht.',
  )
  await page.waitForTimeout(DOUBLE_CLICK)
  await undo.click()
  await expect(line, 'once the entry is back').toBeEmpty()

  // Taken back at once, before the line has said that it is gone.
  await open(15, 0.4)
  await entry(3).getByRole('link').focus()
  await page.evaluate(() => {
    document.querySelector<HTMLElement>('li:nth-child(15) button')!.click()
    document.querySelector<HTMLElement>('.notice button')!.click()
  })
  await expect(entry(15).getByRole('link')).toHaveCount(1)
  await page.waitForTimeout(300)
  await expect(line, 'nothing about an entry that is back').toBeEmpty()

  await open(15, 0.4)
  await withoutFocusByClick(page)
  for (const number of [15, 16, 17]) {
    await button(number).click()
    await expect(title(number), 'after a click that has not focused the button').toBeFocused()
    await page.waitForTimeout(DOUBLE_CLICK)
  }
  await undo.first().click()
  await expect(entry(15).getByRole('link'), 'the first one of three').toBeFocused()
  await expect(page.locator('.notice'), 'the others stay').toHaveCount(2)
}
