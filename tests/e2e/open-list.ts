/**
 * The open list of a dropdown (docs/komponenten/dropdown.md, D-081), for tests in every engine that lets a
 * page draw it: where it stands, what people see of it, where it ends after the browser has scrolled
 * it, and whether it finds room below its field for people who come with the Tab key.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { openWithStyles } from './samples'

/**
 * Tells whether the list of a dropdown is open.
 *
 * @param select - The `<select>`.
 */
export const isOpen = (select: Locator) => select.evaluate((element) => element.matches(':open'))

/**
 * Opens the list of a dropdown with the space bar.
 *
 * @param page - The page.
 * @param select - The `<select>`.
 */
export async function open(page: Page, select: Locator): Promise<void> {
  await select.focus()
  await page.keyboard.press('Space')
  await expect.poll(() => isOpen(select), 'the list opens').toBe(true)
}

/**
 * Reads where an open list stands and what people see of it, whatever the list and the window cut off.
 *
 * @param element - The `<select>`.
 */
export const readList = (element: Element) => {
  const options = [...(element as HTMLSelectElement).options]
  const field = element.getBoundingClientRect()
  const question = element.closest('.field')!.querySelector('.field-label')!.getBoundingClientRect()
  const boxes = options.map((option) => option.getBoundingClientRect())
  const x = boxes[0].left + 30
  const visible = options.map(() => 0)
  const lines: number[] = []
  for (let y = 0; y < innerHeight; y++) {
    const option = document.elementFromPoint(x, y)?.closest('option')
    if (!option || !options.includes(option)) continue
    visible[options.indexOf(option)] += 1
    lines.push(y)
  }
  const [first, last] = [lines[0], lines.at(-1)!]
  const list = getComputedStyle(element, '::picker(select)')
  const row = boxes[0].height
  const step = boxes[1].top - boxes[0].top
  const edge = parseFloat(list.borderTopWidth) + parseFloat(list.paddingTop)
  // The room around the list is that between two possibilities, on both sides.
  const margins = 2 * (step - row)
  const all = boxes.at(-1)!.bottom - boxes[0].top + 2 * edge
  return {
    place: first > field.bottom - 2 ? 'below' : last < field.top + 2 ? 'above' : 'over',
    /** What shows of every possibility that shows at all, as a share of its height. */
    rows: visible
      .map((pixels, index) => pixels / boxes[index].height)
      .filter((share) => share > 0.03)
      .map((share) => Math.round(share * 100) / 100),
    of: options.length,
    /** The rooms beside the field, and what the list needs: five possibilities and half of the next. */
    below: innerHeight - field.bottom - margins,
    above: field.top - margins,
    needs: Math.min(5 * step + row / 2 + edge, all),
    /** Empty room at the end of a list that does not scroll. */
    empty: Math.max(0, parseFloat(list.height) - all),
    coversQuestion: first < question.bottom && last > question.top,
    questionInWindow: question.top >= 0 && question.bottom <= innerHeight,
  }
}

/**
 * Reads how much people see of the last possibility in the list, and whether the one with the focus is
 * whole, whatever the list cuts off.
 *
 * @param element - The `<select>`.
 */
const readEnd = (element: Element) => {
  const options = [...(element as HTMLSelectElement).options]
  const x = options[0].getBoundingClientRect().left + 30
  const lines = Array.from({ length: innerHeight }, (_, y) => ({
    y,
    option: document.elementFromPoint(x, y)?.closest('option'),
  })).filter(({ option }) => option && options.includes(option))
  const { y, option } = lines.at(-1)!
  const box = option!.getBoundingClientRect()
  const focused = document.activeElement!.closest('option')
  const own = focused?.getBoundingClientRect()
  return {
    focused: focused?.label,
    whole: Boolean(own && own.top >= lines[0].y - 1 && own.bottom <= y + 2),
    last: option!.label,
    share: Math.round(((y + 1 - box.top) / box.height) * 100) / 100,
    atTheEnd: option === options.at(-1),
  }
}

/**
 * Checks that a long list ends in the middle of a possibility wherever the browser scrolls it: opened with
 * each answer, and after every key on the way to its end and back. Only at its very end it ends with a
 * whole one. The possibility with the focus is always whole.
 *
 * @param page - The page.
 * @param select - The `<select>`, with more possibilities than its list has room for.
 */
export async function checkEnds(page: Page, select: Locator): Promise<void> {
  const check = (where: string) =>
    expect(async () => {
      const seen = await select.evaluate(readEnd)
      const message = `${where}: ${JSON.stringify(seen)}`
      expect(seen.whole, `the one with the focus is whole, ${message}`).toBe(true)
      if (seen.atTheEnd && seen.share > 0.97) return
      expect(seen.share, `the last one is cut in its middle, ${message}`).toBeGreaterThan(0.35)
      expect(seen.share, `the last one is cut in its middle, ${message}`).toBeLessThan(0.65)
    }).toPass({ timeout: 1500 })
  await select.evaluate((element) => {
    ;(element as HTMLElement).focus({ preventScroll: true })
    scrollBy({ top: element.getBoundingClientRect().top - 200, behavior: 'instant' })
  })
  const values = await select.evaluate((element) =>
    [...(element as HTMLSelectElement).options].map(({ value }) => value),
  )
  for (const value of values) {
    await select.selectOption(value)
    await open(page, select)
    await check(`opened with „${value}“`)
    await page.keyboard.press('Escape')
    await expect.poll(() => isOpen(select)).toBe(false)
  }
  await select.selectOption(values[0])
  await open(page, select)
  for (const key of ['ArrowDown', 'ArrowUp'])
    for (let times = 1; times < values.length; times++) {
      await page.keyboard.press(key)
      await check(`${key}, pressed ${times} times`)
    }
  for (const key of ['End', 'Home', 's']) {
    await page.keyboard.press(key)
    await check(key)
  }
  await page.keyboard.press('Escape')
}

/**
 * Checks what people find who come to a dropdown with the Tab key, from far above it, from far below it
 * or from the control before it while the field stands at the lower edge of the window: the field and its
 * question are in the window, and where the window holds them together with five possibilities, the list
 * opens below the field and leaves the question in view.
 *
 * @param page - The page.
 * @param room - Whether the window holds the question, the field and five possibilities.
 */
export async function checkTab(page: Page, room: boolean): Promise<void> {
  const cities = [
    'Augsburg',
    'Bamberg',
    'Coburg',
    'Erlangen',
    'Fürth',
    'Hof',
    'Landshut',
    'Nürnberg',
  ]
  await openWithStyles(
    page,
    `<main style="padding-inline: 1.25rem">
      <button type="button" id="far-above">Davor</button><div style="block-size: 100rem"></div>
      <button type="button" id="before" tabindex="-1">Direkt davor</button>
      <div class="field"><label class="field-label" for="city">In welcher Stadt wohnst du?</label>
        <p class="field-hint">Wähle die Stadt, die dir am nächsten liegt.</p>
        <div class="field-dropdown"><select class="field-dropdown-control" id="city" data-size="17">
          <option value="">Bitte wählen</option>${cities.map((city) => `<option>${city}</option>`).join('')}
        </select></div></div>
      <div style="block-size: 100rem"></div><button type="button" id="far-below">Danach</button></main>`,
  )
  await page.evaluate(() => document.fonts.ready)
  const select = page.locator('#city')
  for (const { from, key } of [
    { from: 'far-above', key: 'Tab' },
    { from: 'far-below', key: 'Shift+Tab' },
    { from: 'before', key: 'Tab' },
  ]) {
    await page.locator(`#${from}`).focus()
    // The field stands at the lower edge of the window, in view, when people come from right before it.
    if (from === 'before')
      await select.evaluate((element) =>
        scrollBy({
          top: element.getBoundingClientRect().bottom - innerHeight + 4,
          behavior: 'instant',
        }),
      )
    await page.keyboard.press(key)
    await expect(select).toBeFocused()
    const question = page.locator('.field-label')
    await expect(select, `the field, from ${from}`).toBeInViewport({ ratio: 1 })
    await expect(question, `the question, from ${from}`).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Space')
    await expect.poll(() => isOpen(select), 'the list opens').toBe(true)
    if (room) {
      const seen = await select.evaluate(readList)
      const message = `from ${from}: ${JSON.stringify(seen)}`
      expect(seen.place, `the place of the list, ${message}`).toBe('below')
      expect(seen.coversQuestion, `the question behind the list, ${message}`).toBe(false)
      expect(seen.questionInWindow, `the question in the window, ${message}`).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect.poll(() => isOpen(select)).toBe(false)
  }
}
