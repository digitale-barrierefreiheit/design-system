/**
 * The focus on a radio button that an arrow key has reached, for the tests in the engines of Firefox and Safari.
 *
 * In Safari `:focus-visible` does not match it, so a condition that only browsers on devices of Apple fulfil lets our
 * rules ask for `:focus` there (the variants `focus-seen` and `focus-seen-inside` of packages/css/reference.css). The
 * engine has the same fault on every system, but fulfils the condition on none that can run these tests: the style
 * sheets get a true one in its place here.
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { farthestApart, LOOKS_THE_SAME } from './contrast'
import { openWithStyles, samples } from './samples'

/** Groups of radio buttons in the examples of the manual that people can use, and the switch in its header, with the
    width of the window in which each is looked at. */
export const GROUPS: [name: string, path: string, group: string, width: number][] = [
  ['radio buttons', '/komponenten/radio-button', '.example-stage:not([inert]) .field-group', 1280],
  [
    'segments in a row',
    '/komponenten/segmented-button',
    '.example-stage:not([inert]) .segmented-button',
    1280,
  ],
  [
    'stacked segments',
    '/komponenten/segmented-button',
    '.example-stage:not([inert]) .segmented-button',
    320,
  ],
  ['a switch with symbols', '/komponenten/radio-button', '.manual-header .color-scheme', 1280],
]

/** How far the ring reaches out of its element, and a pixel more. The name of a symbol opens further away. */
const RING = 7

/**
 * Lets a page take the rules that only Safari takes. Call it before the page opens.
 *
 * @param page - A page of any engine.
 */
export async function withRulesForSafari(page: Page): Promise<void> {
  const condition = /\(font:\s*-apple-system-body\)/g
  await page.route(/\.css(?:\?|$)/, async (route) => {
    const response = await route.fetch()
    const css = await response.text()
    await route.fulfill({ response, body: css.replace(condition, '(display: block)') })
  })
}

/** What a group shows once nothing in it moves or changes its color any more. */
async function pictureOf(page: Page, group: Locator): Promise<Buffer> {
  await group.evaluate((element) =>
    Promise.all(element.getAnimations({ subtree: true }).map(({ finished }) => finished)),
  )
  const { x, y, width, height } = (await group.boundingBox())!
  return page.screenshot({
    clip: { x: x - RING, y: y - RING, width: width + 2 * RING, height: height + 2 * RING },
  })
}

/**
 * Looks at every radio button of a group twice: once as the Tab key leaves it, and once after an arrow key. Each time
 * it also looks with the pointer above the next one, whose frame then lies over the line that two segments share.
 *
 * @param page - A page that has opened with `withRulesForSafari()`.
 * @param selector - Selector of the group, of which the first in view counts.
 */
export async function checkRingAfterArrowKey(page: Page, selector: string): Promise<void> {
  const group = page.locator(selector).filter({ visible: true }).first()
  await group.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  const radios = group.locator('input[type="radio"]:enabled')
  const count = await radios.count()
  expect(count).toBeGreaterThan(1)
  /** Chooses a radio button as a script does, without the focus and without a pointer above it. */
  const choose = async (index: number) => {
    await radios.nth(index).evaluate((radio: HTMLInputElement) => {
      ;(document.activeElement as HTMLElement | null)?.blur()
      radio.click()
    })
    // The switch for light and dark mode answers at most twice a second.
    if (selector.includes('color-scheme')) await page.waitForTimeout(600)
  }
  const focus = (index: number) =>
    radios.nth(index).evaluate((radio) => radio.focus({ focusVisible: true } as FocusOptions))
  const withPointerOnNext = async (index: number) => {
    if (index + 1 === count) return
    await radios.nth(index + 1).hover()
    const picture = await pictureOf(page, group)
    await page.mouse.move(0, 0)
    return picture
  }

  for (let i = 0; i < count; i++) {
    await choose(i)
    const without = await pictureOf(page, group)
    await focus(i)
    const afterTab = await pictureOf(page, group)
    expect(
      await farthestApart(page, without, afterTab),
      `radio button ${i}: its ring`,
    ).toBeGreaterThan(100)
    const besidePointer = await withPointerOnNext(i)

    const neighbor = i ? i - 1 : 1
    await choose(neighbor)
    await focus(neighbor)
    await page.keyboard.press(i ? 'ArrowDown' : 'ArrowUp')
    await expect(radios.nth(i)).toBeFocused()
    await expect(radios.nth(i)).toBeChecked()
    if (selector.includes('color-scheme')) await page.waitForTimeout(600)
    const afterArrow = await pictureOf(page, group)
    expect(
      await farthestApart(page, afterTab, afterArrow),
      `radio button ${i} after an arrow key and after the Tab key`,
    ).toBeLessThanOrEqual(LOOKS_THE_SAME)
    if (!besidePointer) continue
    expect(
      await farthestApart(page, besidePointer, (await withPointerOnNext(i))!),
      `radio button ${i} after both keys, with the pointer above the next one`,
    ).toBeLessThanOrEqual(LOOKS_THE_SAME)
  }
}

/** Segments that show a symbol each, with its name behind it. */
const SYMBOLS = [
  ['list', 'Liste'],
  ['date', 'Kalender'],
  ['location', 'Karte'],
]
  .map(
    ([symbol, name], i) => `<label class="segment">
      <input class="segment-control" type="radio" name="view" value="${symbol}"${i ? '' : ' checked'}>
      <span class="icon icon-${symbol}" aria-hidden="true"></span><span class="visually-hidden">${name}</span></label>`,
  )
  .join('')

/**
 * Looks at the name of a symbol while arrow keys lead from one to the next, with the script that the page of the
 * Tooltip prints.
 *
 * @param page - A page of any engine.
 */
export async function checkNameAfterArrowKey(page: Page): Promise<void> {
  await openWithStyles(
    page,
    `<main class="page-content" style="padding-block: 80px"><fieldset class="segmented-button" role="radiogroup">
      <legend class="visually-hidden">Ansicht</legend>${SYMBOLS}</fieldset></main>`,
  )
  await page.addScriptTag({ content: samples('komponenten/tooltip', 'js').join('\n') })
  const options = page.getByRole('radio')
  const sign = page.locator('.tooltip')
  await options.first().evaluate((radio) => radio.focus({ focusVisible: true } as FocusOptions))
  await expect(sign).toHaveText('Liste')
  for (const [key, name] of [
    ['ArrowRight', 'Kalender'],
    ['ArrowRight', 'Karte'],
    ['ArrowLeft', 'Kalender'],
  ]) {
    await page.keyboard.press(key)
    await expect(sign).toBeVisible()
    await expect(sign).toHaveText(name)
  }
  // Who clicks sees the name of the symbol under the pointer, and none once the pointer has gone.
  await options.last().click()
  await page.mouse.move(5, 400)
  await expect(sign).toBeHidden()
}
