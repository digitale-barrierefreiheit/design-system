/**
 * Touchscreens: a tap leaves the look of a pointer on nothing. Browsers keep `:hover` on what somebody has
 * tapped last until they tap something else, so a button would stay darker, a card would keep its frame and a
 * checkbox the color of a pointer, as if something were still going on there. Every rule for a pointer
 * therefore asks whether the device has one (`hover: hover`, tests/unit/selectors.spec.ts); this file taps.
 * The pages of Tabs, the Pagination and the Navigation have tests of their own.
 *
 * @module
 */
import { expect, test, type Locator } from '@playwright/test'
import { openWithStyles } from './samples'

/** One of each control whose look changes under a pointer; every link leads to the page itself. */
const CONTROLS = `
  <p>Mehr <a href="#hier">über uns</a> und unsere Arbeit.</p>
  <ul class="link-list"><li><a href="#hier">Kontakt</a></li></ul>
  <div class="actions">
    <button type="button" class="button">Absenden</button>
    <button type="button" class="button-secondary">Abbrechen</button>
    <button type="button" class="button-quiet">Entwurf löschen</button>
    <a class="call-to-action" href="#hier">Mitglied werden</a>
    <a class="call-to-action file-link" href="#hier">Satzung <span class="file-link-details">(PDF, 90 KB)</span></a>
    <a class="call-to-action link-external" href="#hier">Zum Vereinsregister</a>
  </div>
  <ul class="card-list" role="list">
    <li class="card card-raised"><h2 class="card-title"><a href="#hier">Farben</a></h2><p>Blau und Gelb</p></li>
    <li class="card card-raised"><h2 class="card-title"><a href="#hier">Schrift</a></h2><p>Facit und Inter</p></li>
  </ul>
  <div class="field-choices">
    <label class="field-choice"><input class="field-checkbox" type="checkbox"> Termine</label>
    <label class="field-choice"><input class="field-checkbox" type="checkbox" checked> Berichte</label>
    <label class="field-choice"><input class="field-radio" type="radio" name="art" checked> Brief</label>
  </div>
  <details class="disclosure"><summary class="disclosure-title">Was kostet das?</summary></details>
  <div class="data-table"><table class="data-table-records">
    <thead><tr><th scope="col"><button type="button" class="data-table-sort">Name</button></th></tr></thead>
    <tbody><tr><td>Satzung</td></tr></tbody>
  </table></div>
  <ul class="tree" role="list">
    <li><details class="tree-branch"><summary class="tree-title">Berichte</summary></details></li>
    <li><a class="tree-entry" href="#hier">Satzung</a></li>
  </ul>
  <div class="selection-list"><div class="field-choices">
    <label class="field-choice"><input class="field-checkbox" type="checkbox"> Deutsch</label>
  </div></div>
  <div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Zwei Tabs, wie Karten">
    <button type="button" class="ribbon-tab" role="tab" aria-selected="true">Start</button>
    <button type="button" class="ribbon-tab" role="tab" aria-selected="false">Einfügen</button>
  </div></div>
  <div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Drei Tabs, in der Leiste">
    <button type="button" class="ribbon-tab" role="tab" aria-selected="true">Text</button>
    <button type="button" class="ribbon-tab" role="tab" aria-selected="false">Medien</button>
    <button type="button" class="ribbon-tab" role="tab" aria-selected="false">Ansicht</button>
  </div></div>`

/** What people can tap in it. */
const TARGETS = '#hier a, #hier button, #hier summary, #hier .field-choice'

/** The properties that a pointer changes, of a control, what it stands in or holds, and their pseudo-elements. */
const PROPERTIES = [
  'color',
  'background-color',
  'border-top-color',
  'box-shadow',
  'outline-style',
  'outline-color',
  'text-decoration-line',
  'text-decoration-color',
  'text-decoration-thickness',
  'translate',
]

/**
 * Reads the look of a control once nothing is pressed any more and every transition has ended. Chrome keeps
 * the look of being pressed for a moment after a tap, so that people see it.
 */
const look = (control: Locator): Promise<string[]> =>
  control.evaluate(async (element, properties) => {
    while (document.querySelector(':active')) await new Promise(requestAnimationFrame)
    await Promise.all(document.getAnimations().map((animation) => animation.finished))
    const parts = [element, ...element.querySelectorAll('input')]
    const card = element.closest('.card')
    if (card) parts.push(card)
    return parts.flatMap((part) =>
      ['', '::before', '::after'].flatMap((pseudo) => {
        const style = getComputedStyle(part, pseudo || null)
        return properties.map(
          (property) =>
            `${part.className || part.localName}${pseudo} ${property}: ${style.getPropertyValue(property)}`,
        )
      }),
    )
  }, PROPERTIES)

for (const mode of ['usual', 'more contrast', 'contrast theme'] as const)
  test(`after a tap on a touchscreen nothing keeps the look of a pointer, in ${mode}`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      baseURL,
      hasTouch: true,
      isMobile: true,
      viewport: { width: 390, height: 1200 },
      contrast: mode === 'more contrast' ? 'more' : 'no-preference',
      forcedColors: mode === 'contrast theme' ? 'active' : 'none',
    })
    const page = await context.newPage()
    await openWithStyles(page, `<main id="hier" class="prose">${CONTROLS}</main>`)
    const targets = await page.locator(TARGETS).all()
    expect(targets.length).toBe(23)
    for (const target of targets) {
      // In a contrast theme the browser itself draws the frame of a native button, also after a tap.
      const isNative = await target.evaluate((element) => element.matches('button'))
      if (isNative && mode === 'contrast theme') continue
      const rest = await look(target)
      await target.tap()
      // A checkbox gets its first answer back, and what has unfolded closes; a radio button keeps the only one.
      const turns = await target.evaluate(
        (element) =>
          element.matches('summary') || element.querySelector('[type="checkbox"]') !== null,
      )
      if (turns) await target.tap()
      expect(await target.evaluate((element) => element.matches(':hover'))).toBe(true)
      expect(await look(target), await target.innerText()).toEqual(rest)
    }
    await context.close()
  })
