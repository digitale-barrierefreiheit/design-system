/**
 * What people get whose browser does not know something yet that the engines of these tests can.
 *
 * Some cannot read a number from an attribute in CSS: Safari before 27.3, Firefox before 155. For such a browser a declaration
 * with a function that it does not know is valid as long as a custom property stands beside it; only
 * when it computes the value does it drop it, and with it every earlier declaration of the same
 * property. So `min-block-size: 5lh` followed by a height from `rows` left an empty text area one line
 * high (found on 2026-12-22): such a rule has to ask with `@supports`. The tests turn the function into
 * one that nobody knows. Leaving the declarations out instead, as a first check did, hides that fault.
 *
 * - An empty text area has five lines, whatever its `rows` says, and grows with its text.
 * - A text field with a `size` has room for its answer and does not fill the line.
 * - A dropdown has room for its longest possibility on one line, keeps its width with every choice, and
 *   leaves its open list to the browser.
 * - A Code Field is as wide as a code of a usual length, and has room for twelve digits with any other number.
 *
 * Others cannot show a closed area by CSS (`::details-content`): Chrome and Edge before 131, Firefox before
 * 143, Safari before 18.4. There a navigation keeps „Menü“ at every width, which opens it; without that
 * title its entries would be lost. The manual opens its own navigations by script too.
 *
 * Again others cannot place one element at another (`anchor()`): Chrome and Edge before 125, Firefox before 147,
 * Safari before 26. There a popover lies in the middle of the window and ends with a button that closes it, and no
 * tooltip shows: far from its symbol it would name nothing.
 *
 * And some do not know the option `focusVisible`, with which a script gives the focus without showing it: Chrome and
 * Edge before 145, Safari before 18.4. There a click on a row of a Data Table or of a Selection List is left to the
 * browser. A focus given by the script would show its ring, and the box of a list would scroll as after a key.
 *
 * Firefox and Safari's engine run where they are installed, as in engines.e2e.spec.ts.
 *
 * @module
 */
import { existsSync } from 'node:fs'
import { chromium, expect, firefox, test, webkit, type Browser, type Page } from '@playwright/test'
import { openAbove, placeOf, sample } from './above-page'
import { checkClickedBoxes } from './data-table-still'
import { TEXT_SPACING } from './reader-settings'
import { openWithStyles, samples } from './samples'
import { checkClickedRows } from './selection-list-box'

/** Twelve lines, more than any text area of the examples has room for at first. */
const LONG = Array.from({ length: 12 }, (_, line) => `Zeile ${line + 1}`).join('\n')

/**
 * Turns every function that reads a typed value from an attribute into one that no browser knows.
 *
 * @param page - The page, before it opens an address.
 * @returns How many places were changed so far.
 */
async function withoutTypedAttributes(page: Page): Promise<() => number> {
  let changed = 0
  await page.route(/\.css(\?.*)?$/, async (route) => {
    const response = await route.fetch()
    const body = (await response.text()).replace(/\battr\((?=[\w-]+ type\()/g, () => {
      changed += 1
      return '-dbf-unknown('
    })
    await route.fulfill({ response, body })
  })
  return () => changed
}

for (const engine of [chromium, firefox, webkit]) {
  test.describe(`without numbers from attributes in CSS, in ${engine.name()}`, () => {
    test.skip(
      engine !== chromium && !existsSync(engine.executablePath()),
      `${engine.name()} is not installed`,
    )

    let browser: Browser
    let page: Page
    let changed: () => number
    test.beforeAll(async () => {
      browser = await engine.launch()
    })
    test.beforeEach(async ({ baseURL }) => {
      page = await browser.newPage({ baseURL, viewport: { width: 1280, height: 900 } })
      changed = await withoutTypedAttributes(page)
    })
    test.afterEach(async () => {
      expect(changed(), 'places in the style sheets that read a typed attribute').toBeGreaterThan(3)
      await page.close()
    })
    test.afterAll(() => browser.close())

    test('an empty text area has five lines and grows with its text', async () => {
      await page.goto('/komponenten/text-area')
      const areas = page.locator(
        'main .example-stage:not([inert]) textarea:enabled:not([readonly])',
      )
      expect(await areas.count()).toBeGreaterThan(2)
      for (const area of await areas.all()) {
        const read = () =>
          area.evaluate((element) => {
            const style = getComputedStyle(element)
            const room =
              element.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
            return {
              id: element.id,
              lines: room / parseFloat(style.lineHeight),
              hidden: element.scrollHeight - element.clientHeight,
            }
          })
        await area.fill('')
        const empty = await read()
        expect(empty.lines, `lines of #${empty.id}`).toBeCloseTo(5, 1)
        await area.fill(LONG)
        const full = await read()
        expect(full.lines, `lines of #${full.id} with twelve lines of text`).toBeGreaterThan(11.9)
        expect(full.hidden, `out of sight in #${full.id}`).toBeLessThanOrEqual(0)
      }
    })

    test('a text field with a size has room for its answer and does not fill the line', async () => {
      await page.goto('/komponenten/text-field')
      await page.evaluate(() => document.fonts.ready)
      const fields = await page.locator('main .field-input[size]').evaluateAll((inputs) =>
        inputs.map((input) => {
          const style = getComputedStyle(input)
          const probe = document.createElement('span')
          probe.textContent = '0'
          input.parentElement!.append(probe)
          const digit = probe.getBoundingClientRect().width
          probe.remove()
          const { width } = input.getBoundingClientRect()
          const edges = [
            'paddingLeft',
            'paddingRight',
            'borderLeftWidth',
            'borderRightWidth',
          ] as const
          const room = width - edges.reduce((sum, edge) => sum + parseFloat(style[edge]), 0)
          return {
            id: input.id,
            size: (input as HTMLInputElement).size,
            digits: room / digit,
            share: width / input.parentElement!.getBoundingClientRect().width,
          }
        }),
      )
      expect(fields.length).toBeGreaterThan(1)
      for (const { id, size, digits, share } of fields) {
        // Firefox gives 4.96 zeros to a `size` of 5; 0 is the widest digit.
        expect(digits, `digits in #${id}`).toBeGreaterThan(size - 0.1)
        expect(share, `share of the line that #${id} takes`).toBeLessThan(0.5)
      }
    })

    test('a code field is as wide as every usual code, and as wide as twelve digits otherwise', async () => {
      const [html] = samples('komponenten/code-field', 'html')
      const widths = []
      for (const size of [5, 7, 9, 11, 14, 19, 12]) {
        await openWithStyles(
          page,
          `<main class="page-content">${html.replace('size="14"', `size="${size}"`)}</main>`,
        )
        const box = await page.locator('#code').boundingBox()
        widths.push(Math.round(box!.width))
      }
      // As the table of the page says for browsers that read the number.
      expect(widths).toEqual([103, 135, 167, 199, 248, 328, 248])
    })

    test('a dropdown has room for its longest possibility, also with text spacing, keeps its width, and leaves its list to the browser', async () => {
      await page.goto('/komponenten/dropdown')
      await page.evaluate(() => document.fonts.ready)
      // The picture of a narrow window stands in a column that no possibility fits into.
      const dropdowns = page.locator(
        'main select[data-size]:enabled:not(.demo-column-window *, [inert] *)',
      )
      expect(await dropdowns.count()).toBeGreaterThan(2)
      for (const setting of ['', ' with text spacing']) {
        if (setting) await page.addStyleTag({ content: TEXT_SPACING })
        const read = await dropdowns.evaluateAll((selects) =>
          (selects as HTMLSelectElement[]).map((select) => {
            const style = getComputedStyle(select)
            const edges = [
              'paddingLeft',
              'paddingRight',
              'borderLeftWidth',
              'borderRightWidth',
            ] as const
            const probe = document.createElement('span')
            // Set as the browser sets it in the field: WebKit measured it with the kerning after a hyphen
            // and set it without, so that a tenth of a pixel was missing and the words ended in „…“.
            probe.style.cssText = `white-space: nowrap; font-kerning: ${style.fontKerning}`
            select.parentElement!.append(probe)
            const words = [...select.options].map(({ label }) => {
              probe.textContent = label
              return probe.getBoundingClientRect().width
            })
            probe.remove()
            const widths = [...select.options].map((_, index) => {
              select.selectedIndex = index
              return select.getBoundingClientRect().width
            })
            return {
              id: select.id,
              appearance: style.appearance,
              widest: Math.max(...words),
              room:
                Math.min(...widths) - edges.reduce((sum, edge) => sum + parseFloat(style[edge]), 0),
              widths: new Set(widths.map(Math.round)).size,
            }
          }),
        )
        for (const { id, appearance, widest, room, widths } of read) {
          expect(appearance, `#${id}`).toBe('none')
          expect(room, `room in #${id}${setting}`).toBeGreaterThanOrEqual(widest)
          expect(widths, `widths of #${id}${setting}`).toBe(1)
        }
      }
    })
  })
}

/**
 * Turns the pseudo-element around the content of a `<details>` into one that no browser knows.
 *
 * @param page - The page, before it opens an address.
 * @returns How many places were changed so far.
 */
async function withoutClosedAreas(page: Page): Promise<() => number> {
  let changed = 0
  await page.route(/\.css(\?.*)?$/, async (route) => {
    const response = await route.fetch()
    const body = (await response.text()).replaceAll('::details-content', () => {
      changed += 1
      return '::-dbf-unknown'
    })
    await route.fulfill({ response, body })
  })
  return () => changed
}

for (const engine of [chromium, firefox, webkit]) {
  test.describe(`without CSS that shows a closed area, in ${engine.name()}`, () => {
    test.skip(
      engine !== chromium && !existsSync(engine.executablePath()),
      `${engine.name()} is not installed`,
    )

    let browser: Browser
    let page: Page
    let changed: () => number
    test.beforeAll(async () => {
      browser = await engine.launch()
    })
    test.beforeEach(async ({ baseURL }) => {
      page = await browser.newPage({ baseURL, viewport: { width: 1280, height: 900 } })
      changed = await withoutClosedAreas(page)
    })
    test.afterEach(async () => {
      expect(changed(), 'places in the style sheets that show a closed area').toBeGreaterThan(3)
      await page.close()
    })
    test.afterAll(() => browser.close())

    test('a wide row keeps „Menü“, which shows its entries, also with the script of the page', async () => {
      const [header] = samples('komponenten/navigation', 'html')
      const [script] = samples('komponenten/navigation', 'js')
      await openWithStyles(page, `<div style="margin: 24px">${header}</div>`)
      await page.addScriptTag({ content: script })
      const title = page.locator('.navigation-menu-title')
      const entries = page.locator('.navigation-list a')
      await expect(title).toBeVisible()
      await expect(entries.first()).toBeHidden()
      await title.click()
      for (const entry of await entries.all()) await expect(entry).toBeInViewport({ ratio: 1 })
      await expect(title).toBeVisible()
      await title.click()
      await expect(entries.first()).toBeHidden()
    })

    test('the manual shows its chapters beside the content', async () => {
      await page.goto('/marke/farben')
      const chapters = page.getByRole('navigation', { name: 'Kapitel', exact: true })
      await expect(chapters.locator('.navigation-menu-title')).toBeVisible()
      await expect(chapters.getByRole('link', { name: 'Farben', exact: true })).toBeVisible()
    })
  })
}

/**
 * Turns everything that places an element at another one into something that no browser knows.
 *
 * @param page - The page, before it opens an address.
 * @returns How many places were changed so far.
 */
async function withoutAnchors(page: Page): Promise<() => number> {
  let changed = 0
  await page.route(/\.css(\?.*)?$/, async (route) => {
    const response = await route.fetch()
    const body = (await response.text())
      .replace(/\banchor(-size)?(?=\()/g, () => {
        changed += 1
        return '-dbf-unknown'
      })
      .replaceAll('position-area:', '-dbf-unknown-area:')
    await route.fulfill({ response, body })
  })
  return () => changed
}

for (const engine of [chromium, firefox, webkit]) {
  test.describe(`without places at another element, in ${engine.name()}`, () => {
    test.skip(
      engine !== chromium && !existsSync(engine.executablePath()),
      `${engine.name()} is not installed`,
    )

    let browser: Browser
    let page: Page
    let changed: () => number
    test.beforeAll(async () => {
      browser = await engine.launch()
    })
    test.beforeEach(async ({ baseURL }) => {
      page = await browser.newPage({ baseURL, viewport: { width: 1280, height: 720 } })
      changed = await withoutAnchors(page)
    })
    test.afterEach(async () => {
      expect(changed(), 'places in the style sheets that ask for another element').toBeGreaterThan(
        5,
      )
      await page.close()
    })
    test.afterAll(() => browser.close())

    test('a popover lies in the middle of the window and brings a button that closes it', async () => {
      await openAbove(page, sample('popover'), ['popover'])
      const button = page.locator('.popover-button')
      const popover = page.locator('.popover')
      const close = popover.getByRole('button', { name: 'Schließen' })
      for (const [width, height] of [
        [1280, 720],
        [390, 700],
        [320, 256],
      ]) {
        const size = `${width} × ${height}`
        await page.setViewportSize({ width, height })
        await button.press('Enter')
        const at = await placeOf(popover)
        expect(Math.abs(at.left - (width - at.right)), `${size}: middle`).toBeLessThanOrEqual(1)
        expect(Math.abs(at.top - (height - at.bottom)), `${size}: middle`).toBeLessThanOrEqual(1)
        await expect(close, size).toBeInViewport({ ratio: 1 })
        await close.press('Enter')
        await expect(popover, size).toBeHidden()
        await expect(button, size).toBeFocused()
      }
    })

    test('no tooltip shows, and the Escape key closes a dialog around its symbol at once', async () => {
      const body = `<dialog class="dialog" aria-label="Seite"><div class="actions">${sample('tooltip')}<button type="button" class="button">Weiter</button></div></dialog>`
      await openAbove(page, body, ['tooltip'])
      const dialog = page.locator('dialog')
      await dialog.evaluate((element: HTMLDialogElement) => element.showModal())
      await page.keyboard.press('Tab')
      await page.keyboard.press('Shift+Tab')
      await page.waitForTimeout(100)
      await expect(page.locator('.tooltip')).toBeHidden()
      await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
    })
  })
}

/**
 * Makes `focus()` as it is in a browser that does not know the option `focusVisible`: it never reads it, and what gets
 * the focus shows it.
 *
 * @param page - The page, before it opens an address.
 */
async function withoutFocusVisible(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const { focus } = HTMLElement.prototype
    HTMLElement.prototype.focus = function ({ preventScroll }: FocusOptions = {}) {
      focus.call(this, { preventScroll, focusVisible: true } as FocusOptions)
    }
  })
}

for (const engine of [chromium, firefox, webkit]) {
  test.describe(`without a word about the focus that a script gives, in ${engine.name()}`, () => {
    test.skip(
      engine !== chromium && !existsSync(engine.executablePath()),
      `${engine.name()} is not installed`,
    )

    let browser: Browser
    let page: Page
    test.beforeAll(async () => {
      browser = await engine.launch()
    })
    test.beforeEach(async ({ baseURL }) => {
      page = await browser.newPage({ baseURL })
      await withoutFocusVisible(page)
    })
    test.afterEach(() => page.close())
    test.afterAll(() => browser.close())

    test('a click on a row moves nothing in the box of a Selection List and shows no focus ring', () =>
      checkClickedRows(page))

    test('a click beside a checkbox of a Data Table shows no focus ring', () =>
      checkClickedBoxes(page))
  })
}
