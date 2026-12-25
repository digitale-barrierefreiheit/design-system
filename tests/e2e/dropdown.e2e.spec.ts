/**
 * Dropdowns (docs/komponenten/dropdown.md, D-081): the names, descriptions and states that every field
 * shares are tested in fields.e2e.spec.ts; here is what only a dropdown has. The open list, which
 * Chromium draws as the CSS says: possibilities of 44 CSS px, 8 px apart, the chosen one filled in the
 * blue of the buttons, in semibold and with its check mark, words at 7 : 1 in every state, the focus ring
 * whole inside the list, and „Bitte wählen“ never as if it were chosen. The list stands below its field
 * wherever five possibilities fit there, or all of a shorter list, so that it leaves the question in view;
 * above it where they fit only there, and over it where neither side holds five. People who come with the
 * Tab key find the field where the list has room below it, if the window holds both. Where the list is
 * higher than its room, it ends in the middle of a possibility, also after the browser has scrolled it to
 * the chosen one or to the one with the focus. The pictures of an open list in the manual, which no
 * page can show otherwise, stand where the real one opens and look like it. The keys that the page names,
 * among them the Tab key, which takes the possibility with the focus through a script, also through the one
 * that the page prints. The symbol, which lets clicks through to the field and stands below the words where
 * a window is narrower than 20 rem, as a picture shows. A width that holds the longest possibility, also
 * with the text spacing of WCAG 1.4.12, and is that of a text field with the same number. A frame that
 * doubles under a pointer and moves nothing. The button that applies a setting, on one line with its field
 * or below it. Paper, where a field without an answer stays empty, and contrast themes, which fill the
 * chosen one too.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { computed, luminance, painted, ratio } from './contrast'
import { narrowPicture } from './narrow-picture'
import { checkEnds, checkTab, isOpen, open, readList } from './open-list'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { openWithStyles, samples, withoutManualScripts } from './samples'

const DROPDOWN = '/komponenten/dropdown'

/** The first example: sixteen possibilities, nothing chosen. */
const LIVE = '#dropdown-bundesland'

/** What a row of a list shows, in a picture and in the real one. */
const ROW_STYLES = [
  'color',
  'backgroundColor',
  'fontWeight',
  'fontSize',
  'lineHeight',
  'paddingLeft',
  'paddingTop',
]

/**
 * What the check mark of a row looks like, also where it is hidden. Its width and height say how large it is
 * only together with `boxSizing`: without the reset, a list would draw it a third larger with both equal.
 */
const MARK_STYLES = [
  'boxSizing',
  'width',
  'height',
  'marginTop',
  'marginLeft',
  'borderTopWidth',
  'borderTopColor',
  'clipPath',
  'visibility',
]

/** What the list itself looks like. */
const LIST_STYLES = [
  'borderTopWidth',
  'borderTopStyle',
  'borderTopColor',
  'borderTopLeftRadius',
  'backgroundColor',
  'paddingTop',
  'paddingLeft',
  'boxShadow',
]

/**
 * Reads computed styles of an element or of one of its pseudo-elements.
 *
 * @param element - The element.
 * @param options - Names of the styles, and the pseudo-element, if any.
 */
const styles = (
  element: Element,
  { names, pseudo }: { names: string[]; pseudo?: string },
): Record<string, string> => {
  const style = getComputedStyle(element, pseudo) as unknown as Record<string, string>
  return Object.fromEntries(names.map((name) => [name, style[name]]))
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const { id, states } of [
    { id: 'dropdown-anatomie', states: false },
    { id: 'dropdown-offen', states: true },
  ]) {
    test(`the picture of an open list at #${id} stands where the real one opens and looks like it, in ${colorScheme} mode`, async ({
      browser,
    }) => {
      const context = await browser.newContext({
        colorScheme,
        viewport: { width: 1280, height: 1200 },
      })
      const page = await context.newPage()
      await page.goto(DROPDOWN)
      // The dropdown above the picture has the same possibilities; free it, and its own list covers the
      // picture.
      const select = page.locator(`#${id}`)
      const stage = page.locator('.example-stage').filter({ has: select })
      await stage.evaluate((element) => {
        ;(element as HTMLElement).inert = false
        element.scrollIntoView({ block: 'start' })
      })
      const read = (
        elements: (HTMLElement | SVGElement)[],
        { row, mark, pseudo }: { row: string[]; mark: string[]; pseudo: string },
      ) =>
        elements.map((element) => {
          const { x, y, width, height } = element.getBoundingClientRect()
          const pick = (names: string[], style: CSSStyleDeclaration) =>
            names.map((name) => `${name}: ${(style as unknown as Record<string, string>)[name]}`)
          return {
            words: element.textContent!.trim(),
            box: [x, y, width, height].map((value) => Math.round(value)),
            row: pick(row, getComputedStyle(element)),
            mark: pick(mark, getComputedStyle(element, pseudo)),
          }
        })
      // The focus scrolls the page, so that the label stays in view: it comes before anything is measured.
      await select.focus()
      const picture = await stage
        .locator('.demo-option')
        .evaluateAll(read, { row: ROW_STYLES, mark: MARK_STYLES, pseudo: '::before' })
      await open(page, select)
      if (states) {
        // The picture shows the focus one row below the chosen one, and the pointer further down.
        await page.keyboard.press('ArrowDown')
        await select.locator('option').nth(6).hover()
      }
      const real = await select
        .locator('option')
        .evaluateAll(read, { row: ROW_STYLES, mark: MARK_STYLES, pseudo: '::checkmark' })
      expect(real.length).toBe(8)
      expect(picture).toEqual(real)

      if (states) {
        const ring = {
          names: ['outlineStyle', 'outlineWidth', 'outlineColor', 'outlineOffset', 'boxShadow'],
        }
        const focus = await select.locator('option:focus-visible').evaluate(styles, ring)
        expect(focus.outlineStyle, 'the ring of the real list').toBe('solid')
        expect(await stage.locator('.demo-option.demo-focus').evaluate(styles, ring)).toEqual(focus)
      }

      const list = await select.evaluate(styles, { names: LIST_STYLES, pseudo: '::picker(select)' })
      expect(list.borderTopStyle).toBe('solid')
      expect(list.boxShadow, 'no shadow, which Safari would bring').toBe('none')
      expect(
        await stage.locator('.demo-option-list').evaluate(styles, { names: LIST_STYLES }),
      ).toEqual(list)
      const gap = await stage.evaluate(
        (element) =>
          element.querySelector('.demo-option-list')!.getBoundingClientRect().top -
          element.querySelector('select')!.getBoundingClientRect().bottom,
      )
      expect(gap, 'between the field and its list').toBeCloseTo(8, 0)
      await context.close()
    })
  }

  test(`in the open list, words reach 7 : 1 and only an answer looks chosen, in ${colorScheme} mode`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      colorScheme,
      viewport: { width: 1280, height: 1200 },
    })
    const page = await context.newPage()
    await page.goto(DROPDOWN)
    const [surface, selected, onSelected, text, transparent] = await computed(page, [
      'var(--dbf-color-role-surface-raised)',
      'var(--dbf-color-role-selected)',
      'var(--dbf-color-role-on-selected)',
      'var(--dbf-color-role-text)',
      'transparent',
    ])
    const select = page.locator(LIVE)
    const read = (option: Locator) =>
      option.evaluate((element) => {
        const { color, backgroundColor, fontWeight } = getComputedStyle(element)
        const mark = getComputedStyle(element, '::checkmark')
        return {
          color,
          backgroundColor,
          fontWeight,
          mark: mark.visibility === 'hidden' ? null : mark.borderTopColor,
        }
      })
    const contrast = async (row: { color: string; backgroundColor: string }) =>
      ratio(
        luminance(await painted(page, [surface, row.backgroundColor])),
        luminance(await painted(page, [surface, row.color])),
      )

    // Nothing is chosen yet, although the browser counts „Bitte wählen“ as chosen.
    await open(page, select)
    const list = await select.evaluate(styles, {
      names: ['backgroundColor'],
      pseudo: '::picker(select)',
    })
    expect(list.backgroundColor, 'the list lies above the page').toBe(surface)
    const option = (index: number) => select.locator('option').nth(index)
    const prompt = await read(option(0))
    expect(prompt.backgroundColor, '„Bitte wählen“ without a fill').toBe(transparent)
    expect(prompt.mark, '„Bitte wählen“ without a check mark').toBeNull()
    expect(prompt.fontWeight).toBe('400')
    expect(await contrast(prompt), 'contrast of „Bitte wählen“').toBeGreaterThanOrEqual(7)

    // Under a pointer every possibility takes a tint of the color of text, the prompt too; the one that
    // has the focus shows its ring alone.
    await option(0).hover()
    expect((await read(option(0))).backgroundColor, 'with the focus').toBe(transparent)
    await page.keyboard.press('ArrowDown')
    for (const index of [0, 3]) {
      await option(index).hover()
      const hovered = await read(option(index))
      const where = `row ${index} under a pointer`
      expect(hovered.backgroundColor, where).not.toBe(transparent)
      expect(hovered.color, where).toBe(text)
      expect(await contrast(hovered), `contrast of ${where}`).toBeGreaterThanOrEqual(7)
    }

    // A click chooses, and then the possibility shows it in three ways, also under a pointer.
    await option(3).click()
    await expect.poll(() => isOpen(select)).toBe(false)
    await expect(select).toHaveValue('Berlin')
    await page.mouse.move(0, 0)
    await open(page, select)
    const looksChosen = {
      color: onSelected,
      backgroundColor: selected,
      fontWeight: '600',
      mark: onSelected,
    }
    const chosen = await read(option(3))
    expect(chosen).toEqual(looksChosen)
    expect(await contrast(chosen), 'contrast of the chosen one').toBeGreaterThanOrEqual(7)
    expect((await read(option(0))).mark).toBeNull()
    await page.keyboard.press('ArrowDown')
    await option(3).hover()
    expect(await read(option(3)), 'under a pointer').toEqual(looksChosen)
    await context.close()
  })
}

test('possibilities are targets of 44 px, 8 px apart, and their focus ring is whole inside the list, also in a narrow window', async ({
  page,
}) => {
  for (const { width, textSize } of [
    { width: 1280, textSize: 16 },
    { width: 320, textSize: 16 },
    { width: 320, textSize: 32 },
    // Twice as wide as a phone at 200 % zoom: narrower than 20 rem at the usual text size.
    { width: 240, textSize: 16 },
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    await page.goto(DROPDOWN)
    const select = page.locator(LIVE)
    await open(page, select)
    const list = await select.evaluate((element) => {
      const style = getComputedStyle(element, '::picker(select)')
      const probe = document.createElement('div')
      // How far the ring reaches: its halo, or in contrast themes the outline beyond its gap.
      probe.style.inlineSize =
        'max(var(--dbf-focus-halo), var(--dbf-focus-outline) + var(--dbf-focus-gap))'
      document.body.append(probe)
      const ring = probe.getBoundingClientRect().width
      probe.remove()
      return {
        ring,
        padding: Math.min(
          ...[style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].map(
            parseFloat,
          ),
        ),
        width: parseFloat(style.width),
        window: document.documentElement.clientWidth,
      }
    })
    const where = `at ${width} px, text ${textSize} px`
    expect(list.padding, `room for the ring ${where}`).toBeGreaterThanOrEqual(list.ring)
    expect(list.width, `the list inside the window ${where}`).toBeLessThanOrEqual(list.window)
    const boxes = await select.locator('option').evaluateAll((options) =>
      options.map((option) => {
        const { top, bottom, width: inline, height } = option.getBoundingClientRect()
        return { top, bottom, inline, height, cut: option.scrollWidth - option.clientWidth }
      }),
    )
    boxes.forEach((box, index) => {
      expect(box.height, `height of row ${index} ${where}`).toBeGreaterThanOrEqual(44)
      expect(box.inline, `width of row ${index} ${where}`).toBeGreaterThanOrEqual(44)
      expect(box.cut, `row ${index} cut off ${where}`).toBeLessThanOrEqual(0)
      if (index > 0)
        expect(
          box.top - boxes[index - 1].bottom,
          `room above row ${index} ${where}`,
        ).toBeGreaterThan(7.5)
    })
    await page.keyboard.press('Escape')
  }
})

/**
 * Checks that a list stands where the page says, ends in the middle of a possibility where it goes on,
 * and leaves its question in view wherever it stands below its field.
 *
 * @param seen - What {@link readList} found.
 * @param where - Which list, for the message of a failure.
 */
function checkPlace(seen: ReturnType<typeof readList>, where: string): void {
  const message = `${where}: ${JSON.stringify(seen)}`
  const place = seen.below >= seen.needs ? 'below' : seen.above >= seen.needs ? 'above' : 'over'
  // Half a pixel decides nothing.
  if (Math.min(Math.abs(seen.below - seen.needs), Math.abs(seen.above - seen.needs)) > 1)
    expect(seen.place, `the place of the list, ${message}`).toBe(place)
  const whole = seen.rows.filter((share) => share > 0.97).length
  if (whole < seen.of) {
    const last = seen.rows.at(-1)!
    expect(seen.rows.length, `one possibility is cut, ${message}`).toBe(whole + 1)
    expect(last, `in its middle, ${message}`).toBeGreaterThan(0.35)
    expect(last, `in its middle, ${message}`).toBeLessThan(0.65)
  }
  expect(whole, message).toBeGreaterThanOrEqual(seen.place === 'over' ? 2 : Math.min(5, seen.of))
  expect(seen.empty, `no empty room at its end, ${message}`).toBeLessThan(1)
  if (seen.place === 'below')
    expect(seen.coversQuestion, `the question in view, ${message}`).toBe(false)
}

/** Windows from a usual one down to a phone at 400 % zoom. */
const WINDOWS = [
  { width: 1280, height: 900, textSize: 16 },
  { width: 1280, height: 720, textSize: 16 },
  { width: 1280, height: 900, textSize: 32 },
  { width: 640, height: 360, textSize: 16 },
  { width: 455, height: 217, textSize: 16 },
  { width: 320, height: 256, textSize: 16 },
]

for (const { width, height, textSize } of WINDOWS) {
  test(`a long list stands below its field wherever five possibilities fit there, and ends in the middle of one, at ${width} × ${height} px with ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height })
    await setTextSize(page, textSize)
    // Where the field stands: at the edges, in the middle, and where the room below it holds five while
    // the one above it is larger, which is where browsers by themselves turn a list over the question.
    for (const place of ['top', 'middle', 'past the middle', 'bottom'] as const) {
      await page.goto(DROPDOWN)
      await page.evaluate(() => document.fonts.ready)
      const select = page.locator(LIVE)
      await select.evaluate((element, where) => {
        ;(element as HTMLElement).focus({ preventScroll: true })
        const { top, height: high } = element.getBoundingClientRect()
        const middle = (innerHeight - high) / 2
        const goal = {
          top: 4,
          middle,
          'past the middle': middle * 1.1,
          bottom: innerHeight - high - 4,
        }
        scrollBy({ top: top - goal[where], behavior: 'instant' })
      }, place)
      await open(page, select)
      checkPlace(await select.evaluate(readList), `field at the ${place}`)
      await page.keyboard.press('Escape')
    }
  })
}

test('wherever the browser scrolls a long list, it ends in the middle of a possibility, and the one with the focus is whole', async ({
  page,
}) => {
  test.slow()
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto(DROPDOWN)
  await page.evaluate(() => document.fonts.ready)
  await checkEnds(page, page.locator(LIVE))
})

for (const { width, height, textSize, room } of [
  { width: 1366, height: 625, textSize: 16, room: true },
  { width: 1280, height: 720, textSize: 16, room: true },
  { width: 640, height: 500, textSize: 16, room: true },
  { width: 1280, height: 1000, textSize: 32, room: true },
  { width: 640, height: 360, textSize: 16, room: false },
  { width: 320, height: 256, textSize: 16, room: false },
]) {
  test(`whoever comes with the Tab key finds the question in view${room ? ', also while the list is open' : ''}, at ${width} × ${height} px with ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height })
    await setTextSize(page, textSize)
    await checkTab(page, room)
  })
}

test('a short list stands below its field wherever all of it fits there, and has no empty room at its end', async ({
  page,
}) => {
  const days = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag']
  await openWithStyles(
    page,
    `<main style="padding-inline: 1.25rem"><div id="above"></div><div class="field">
      <label class="field-label" for="day">Welcher Wochentag passt dir am besten?</label>
      <p class="field-hint">Wähle den Tag, an dem du meistens Zeit hast.</p>
      <div class="field-dropdown"><select class="field-dropdown-control" id="day" data-size="17"></select></div>
    </div><div style="block-size: 90rem"></div></main>`,
  )
  await page.evaluate(() => document.fonts.ready)
  const select = page.locator('#day')
  const places = new Set<string>()
  for (const { width, height } of [
    { width: 1280, height: 720 },
    { width: 640, height: 360 },
    { width: 320, height: 256 },
  ]) {
    await page.setViewportSize({ width, height })
    for (const count of [2, 4, 5, 7]) {
      for (const share of [0.02, 0.4, 0.8]) {
        await select.evaluate(
          (element, { words, top }) => {
            element.innerHTML = `<option value="">Bitte wählen</option>${words.map((day) => `<option>${day}</option>`).join('')}`
            document.getElementById('above')!.style.blockSize = `${top}px`
            // Without the focus, so that the next focus brings the field into the window again.
            ;(element as HTMLElement).blur()
            scrollTo({ top: 0, behavior: 'instant' })
          },
          { words: days.slice(0, count), top: Math.round(share * height) },
        )
        await open(page, select)
        const seen = await select.evaluate(readList)
        checkPlace(seen, `${count + 1} possibilities, field at ${share} of ${width} × ${height} px`)
        places.add(seen.place)
        await page.keyboard.press('Escape')
        await expect.poll(() => isOpen(select)).toBe(false)
      }
    }
  }
  expect([...places].sort(), 'every place was tried').toEqual(['above', 'below', 'over'])
})

test('the keys open the list, move in it, choose and close it as the page says', async ({
  page,
}) => {
  await page.goto(DROPDOWN)
  const select = page.locator(LIVE)
  const focused = () => select.locator('option:focus').evaluate((option) => option.textContent)
  await open(page, select)
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  expect(await focused(), 'arrow keys move the focus').toBe('Bayern')
  await expect(select, 'and choose nothing').toHaveValue('')
  await page.keyboard.press('End')
  expect(await focused()).toBe('Thüringen')
  await page.keyboard.press('Home')
  expect(await focused()).toBe('Bitte wählen')
  // Escape closes the list and leaves everything as it was.
  await page.keyboard.press('Escape')
  await expect.poll(() => isOpen(select)).toBe(false)
  await expect(select).toHaveValue('')
  // The Enter key and the space bar choose the possibility with the focus.
  for (const [key, state] of [
    ['Enter', 'Baden-Württemberg'],
    ['Space', 'Bayern'],
  ]) {
    await open(page, select)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press(key)
    await expect.poll(() => isOpen(select), `${key} closes the list`).toBe(false)
    await expect(select, `${key} chooses`).toHaveValue(state)
  }
  // The first row takes the answer back.
  await open(page, select)
  await page.keyboard.press('Home')
  await page.keyboard.press('Enter')
  await expect(select).toHaveValue('')
  // A letter leads to the next possibility that begins with it. It comes last, because for a second
  // afterwards the browser takes the space bar for a part of the word that somebody types.
  await open(page, select)
  await page.keyboard.press('h')
  expect(await focused()).toBe('Hamburg')
})

for (const script of ['of the manual', 'that the page prints'] as const) {
  test(`the Tab key takes the possibility with the focus, with the script ${script}`, async ({
    page,
  }) => {
    // In a list that the page draws, browsers close it and drop the possibility without a word.
    if (script === 'that the page prints') await withoutManualScripts(page)
    await page.goto(DROPDOWN)
    if (script === 'that the page prints')
      await page.addScriptTag({ content: samples('komponenten/dropdown', 'js')[0] })
    const select = page.locator(LIVE)
    // Whatever listens to the dropdown hears of it as of every other choice, and once.
    await page.evaluate(() => {
      const heard: string[] = []
      Object.assign(window, { heard })
      for (const type of ['input', 'change'])
        document.addEventListener(type, ({ target }) =>
          heard.push(`${type}: ${(target as HTMLSelectElement).value}`),
        )
    })
    const heard = () => page.evaluate(() => (window as unknown as { heard: string[] }).heard)
    const closeWith = async (...keys: string[]) => {
      await open(page, select)
      for (const key of keys) await page.keyboard.press(key)
      await expect.poll(() => isOpen(select), `${keys.join(', ')} closes the list`).toBe(false)
    }

    await closeWith('ArrowDown', 'ArrowDown', 'Tab')
    await expect(select).toHaveValue('Bayern')
    await expect(select, 'the focus is on the field again').toBeFocused()
    expect(await heard()).toEqual(['input: Bayern', 'change: Bayern'])
    await closeWith('ArrowDown', 'Shift+Tab')
    await expect(select, 'also backwards').toHaveValue('Berlin')
    expect((await heard()).length).toBe(4)

    // On the chosen one nothing changes, and nobody hears of a change; Escape leaves everything as it was.
    await closeWith('Tab')
    await closeWith('ArrowDown', 'Escape')
    await expect(select).toHaveValue('Berlin')
    expect((await heard()).length).toBe(4)
    // The first row takes the answer back, as with every other key.
    await closeWith('Home', 'Tab')
    await expect(select).toHaveValue('')
    // On the closed field the key moves on and chooses nothing.
    await select.selectOption('Hessen')
    await page.keyboard.press('Tab')
    await expect(select).not.toBeFocused()
    await expect(select).toHaveValue('Hessen')
  })
}

test('screen readers get the answer and whether the list is open, and the symbol lets clicks through', async ({
  page,
}) => {
  await page.goto(DROPDOWN)
  const select = page.locator(LIVE)
  const read = async () => (await accessibleElements(page, LIVE))[0]
  expect(await read()).toMatchObject({ role: 'combobox', value: 'Bitte wählen' })
  expect((await read()).state('expanded')).toBe('false')
  await select.selectOption('Hessen')
  expect((await read()).value).toBe('Hessen')
  // A click in the middle of the symbol lands on the field below it.
  const symbol = await page.locator(`.field-dropdown:has(> ${LIVE})`).evaluate((element) => {
    element.scrollIntoView({ block: 'center' })
    const box = element.getBoundingClientRect()
    const style = getComputedStyle(element, '::after')
    return {
      x: box.right - parseFloat(style.right) - parseFloat(style.width) / 2,
      y: box.top + parseFloat(style.top) + parseFloat(style.height) / 2,
    }
  })
  await page.mouse.click(symbol.x, symbol.y)
  await expect.poll(() => isOpen(select), 'a click on the symbol opens the list').toBe(true)
  expect((await read()).state('expanded')).toBe('true')
})

test('every dropdown with a size holds its longest possibility on one line, also with text spacing, and its size is 5 more than its length', async ({
  page,
}) => {
  let checked = 0
  for (const route of ROUTES) {
    await page.goto(route)
    // The picture of a narrow window stands in a column that no possibility fits into.
    const sized = page.locator('main select[data-size]:not(.demo-column-window *)')
    if ((await sized.count()) === 0) continue
    await page.evaluate(() => document.fonts.ready)
    for (const spacing of [false, true]) {
      if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
      const dropdowns = await sized.evaluateAll((selects) =>
        // A Data Table shows its dropdown in a narrow place alone.
        (selects as HTMLSelectElement[])
          .filter((select) => select.checkVisibility())
          .map((select) => {
            const style = getComputedStyle(select)
            const probe = document.createElement('span')
            probe.style.whiteSpace = 'nowrap'
            // Inside the box of the field, whose type the `<select>` inherits.
            select.parentElement!.append(probe)
            const words = [...select.options].map(({ label }) => {
              probe.textContent = label
              return { label, width: probe.getBoundingClientRect().width }
            })
            probe.remove()
            return {
              id: select.id,
              isPhone: select.closest('.demo-column-phone') !== null,
              size: Number(select.dataset.size),
              longest: Math.max(...words.map(({ label }) => label.length)),
              widest: Math.max(...words.map(({ width }) => width)),
              room:
                select.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
            }
          }),
      )
      for (const { id, isPhone, size, longest, widest, room } of dropdowns) {
        // Three characters hold the symbol, two the letter spacing of WCAG 1.4.12: Firefox cuts off what
        // does not fit.
        expect(size, `${route}: data-size of #${id}`).toBe(longest + 5)
        // In the picture of a phone the words of a Data Table fit as they are; set wider they wrap, as the page
        // says (data-table.e2e.spec.ts looks at that).
        if (isPhone && spacing) continue
        expect(
          room,
          `${route}: room in #${id}${spacing ? ' with text spacing' : ''}`,
        ).toBeGreaterThanOrEqual(widest)
        checked += 1
      }
    }
  }
  expect(checked).toBeGreaterThan(6)
})

test('a dropdown is as wide as a text field with the same number, also with 200 % text', async ({
  page,
}) => {
  for (const textSize of [16, 32]) {
    await setTextSize(page, textSize)
    await page.goto(DROPDOWN)
    const widths = await page
      .locator('main .example-stage')
      .first()
      .evaluate((stage) =>
        [5, 10, 20].map((size) => {
          const form = document.createElement('div')
          form.className = 'form'
          form.innerHTML = `
            <div class="field"><label class="field-label">Text</label>
              <input class="field-input" size="${size}"></div>
            <div class="field"><label class="field-label">Auswahl</label>
              <div class="field-dropdown"><select class="field-dropdown-control" data-size="${size}">
                <option>Montag</option></select></div></div>`
          stage.append(form)
          const [input, select] = ['input', 'select'].map(
            (name) => form.querySelector(name)!.getBoundingClientRect().width,
          )
          form.remove()
          return { size, input, select }
        }),
      )
    for (const { size, input, select } of widths)
      expect(select, `size ${size}, text ${textSize} px`).toBeCloseTo(input, 0)
  }
})

test('the button that applies a setting ends on one line with its field or stands below it, and nothing leaves the row', async ({
  page,
}) => {
  for (const { width, textSize, below } of [
    { width: 1280, textSize: 16, below: false },
    { width: 1280, textSize: 32, below: false },
    { width: 320, textSize: 16, below: true },
    { width: 320, textSize: 32, below: true },
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    await page.goto(DROPDOWN)
    const rows = await page.locator('main .field-with-action').evaluateAll((all) =>
      all.map((row) => {
        const box = (element: Element) => {
          const { left, right, top, bottom } = element.getBoundingClientRect()
          return { left, right, top, bottom }
        }
        return {
          row: box(row),
          field: box(row.querySelector('select, input')!),
          button: box(row.querySelector('.button')!),
          gap: parseFloat(getComputedStyle(document.documentElement).fontSize),
        }
      }),
    )
    expect(rows.length).toBeGreaterThan(0)
    for (const { row, field, button, gap } of rows) {
      const where = `at ${width} px, text ${textSize} px: ${JSON.stringify({ row, field, button })}`
      expect(field.right, where).toBeLessThanOrEqual(row.right + 0.5)
      expect(button.right, where).toBeLessThanOrEqual(row.right + 0.5)
      if (below) {
        expect(button.left, where).toBeCloseTo(field.left, 0)
        expect(button.top - field.bottom, where).toBeCloseTo(gap, 0)
      } else {
        expect(button.bottom, where).toBeCloseTo(field.bottom, 0)
        expect(button.left - field.right, where).toBeCloseTo(gap, 0)
      }
    }
  }
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`under a pointer the frame doubles in the color of text and moves nothing, as the picture shows, in ${colorScheme} mode`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme })
    const page = await context.newPage()
    await page.goto(DROPDOWN)
    const [control, text, error] = await computed(page, [
      'var(--dbf-color-role-border-control)',
      'var(--dbf-color-role-text)',
      'var(--dbf-color-role-error)',
    ])
    const select = page.locator(LIVE)
    const read = (element: Locator) =>
      element.evaluate((field) => {
        const style = getComputedStyle(field)
        const { width, height } = field.getBoundingClientRect()
        return {
          frame: `${style.borderTopWidth} ${style.borderTopColor}`,
          // Where the words begin, the room behind them, and the size of the field.
          place: [
            parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft),
            parseFloat(style.borderRightWidth) + parseFloat(style.paddingRight),
            parseFloat(style.borderTopWidth) + parseFloat(style.paddingTop),
            width,
            height,
          ],
        }
      })
    const before = await read(select)
    expect(before.frame).toBe(`2px ${control}`)
    await select.hover()
    expect(await read(select), 'under a pointer').toEqual({
      frame: `4px ${text}`,
      place: before.place,
    })
    expect((await read(page.locator('#dropdown-zeiger'))).frame, 'in the picture').toBe(
      `4px ${text}`,
    )
    // After an error the frame keeps its color.
    await select.evaluate((field) => field.setAttribute('aria-invalid', 'true'))
    expect(await read(select), 'after an error').toEqual({
      frame: `4px ${error}`,
      place: before.place,
    })
    await context.close()
  })
}

test('the symbol stands beside the words, and below them in a window narrower than 20 rem', async ({
  page,
}) => {
  for (const { width, textSize, below } of [
    { width: 320, textSize: 16, below: false },
    { width: 320, textSize: 32, below: true },
    { width: 1280, textSize: 32, below: false },
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    await page.goto(DROPDOWN)
    // The picture of a narrow window shows the symbol below the words in a wide one too.
    const boxes = page.locator('main .field-dropdown:not(.demo-column-window *)')
    const fields = await boxes.evaluateAll((elements) =>
      elements.map((box) => {
        const select = box.querySelector('select')!
        const symbol = getComputedStyle(box, '::after')
        const style = getComputedStyle(select)
        const height = box.getBoundingClientRect().height
        return {
          id: select.id,
          height: select.getBoundingClientRect().height,
          // The lower edge of the room for the words, and where the symbol begins below the upper edge.
          words: height - parseFloat(style.paddingBottom) - parseFloat(style.borderBottomWidth),
          symbolTop: parseFloat(symbol.top),
          symbolBottom: height - parseFloat(symbol.top) - parseFloat(symbol.height),
          sides: [parseFloat(style.paddingLeft), parseFloat(style.paddingRight)],
          symbol: parseFloat(symbol.width),
          fits: select.scrollWidth <= select.clientWidth,
          inside: box.getBoundingClientRect().right <= document.documentElement.clientWidth,
        }
      }),
    )
    for (const field of fields) {
      const where = `#${field.id} at ${width} px, text ${textSize} px: ${JSON.stringify(field)}`
      expect(field.height, where).toBeGreaterThanOrEqual(48)
      expect(field.fits && field.inside, where).toBe(true)
      if (below) {
        expect(field.symbolTop, where).toBeGreaterThanOrEqual(field.words - 0.5)
        expect(field.symbolBottom, where).toBeGreaterThan(0)
        expect(field.sides[0], where).toBe(field.sides[1])
      } else {
        expect(field.sides[1], where).toBeGreaterThanOrEqual(field.symbol + field.sides[0])
      }
    }
  }
})

test('the picture of a narrow window shows what a dropdown looks like there', async ({ page }) => {
  const { picture, real } = await narrowPicture(page, DROPDOWN)
  expect(picture.length).toBeGreaterThan(3)
  expect(picture).toEqual(real)
})

test('the open list takes its frame and its shadow from plain declarations', async ({ page }) => {
  await page.goto(DROPDOWN)
  // Safari loses registered custom properties, such as `--tw-border-style`, in a list that it moves
  // above its field, and the frame with them. Only its engine shows that, so the rule itself is read.
  const rules = await page.evaluate(() => {
    const found: string[] = []
    const visit = (list: CSSRuleList) => {
      for (const rule of list) {
        if (rule instanceof CSSStyleRule && rule.selectorText.includes('::picker(select)'))
          found.push(rule.cssText)
        if ('cssRules' in rule) visit(rule.cssRules as CSSRuleList)
      }
    }
    for (const sheet of document.styleSheets) visit(sheet.cssRules)
    return found
  })
  expect(rules.length).toBeGreaterThan(0)
  for (const rule of rules) expect(rule).not.toContain('var(--tw-')
  expect(rules.join('\n')).toMatch(/border-style:\s*solid|border:[^;]*solid/)
})

test('a disabled dropdown is gray with its symbol, unchanged under a pointer, and its checkbox frees it', async ({
  page,
}) => {
  await page.goto(DROPDOWN)
  const [surface, border, muted] = await computed(page, [
    'var(--dbf-color-role-surface-disabled)',
    'var(--dbf-color-role-border)',
    'var(--dbf-color-role-text-muted)',
  ])
  const select = page.locator('#dropdown-land')
  const box = page.locator('main .form').filter({ has: select }).getByRole('checkbox')
  const read = () =>
    select.evaluate((element) => {
      const { color, backgroundColor, borderTopColor } = getComputedStyle(element)
      return {
        color,
        backgroundColor,
        borderTopColor,
        symbol: getComputedStyle(element.parentElement!, '::after').color,
      }
    })
  const gray = { color: muted, backgroundColor: surface, borderTopColor: border, symbol: muted }
  await expect(select).toBeDisabled()
  expect(await read()).toEqual(gray)
  await select.hover({ force: true })
  expect(await read(), 'under a pointer').toEqual(gray)
  await box.check()
  await expect(select).toBeEnabled()
  await expect(select).toHaveAttribute('aria-invalid', 'false')
  // After „Zurück“ the two agree, whether the browser restores the check or the example starts anew.
  await page.goto('/lizenzen')
  await page.goBack()
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  expect(await select.isEnabled(), 'after „Zurück“').toBe(await box.isChecked())
  await box.check()
  await expect(select).toBeEnabled()
  await box.uncheck()
  await expect(select).toBeDisabled()
  await expect(select).not.toHaveAttribute('aria-invalid')
})

test('on paper a dropdown shows its answer without the symbol, and stays empty without an answer', async ({
  page,
}) => {
  await page.goto(DROPDOWN)
  await page.emulateMedia({ media: 'print' })
  const [text, transparent] = await computed(page, ['var(--dbf-color-role-text)', 'transparent'])
  const read = (id: string) =>
    page.locator(id).evaluate((element) => ({
      color: getComputedStyle(element).color,
      symbol: getComputedStyle(element.parentElement!, '::after').display,
    }))
  expect(await read(LIVE), 'without an answer').toEqual({ color: transparent, symbol: 'none' })
  await page.locator(LIVE).selectOption('Hessen')
  expect(await read(LIVE), 'with an answer').toEqual({ color: text, symbol: 'none' })
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme, the list fills the chosen one in the color of selection, frames what is under a pointer, and what is disabled takes GrayText`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      colorScheme,
      forcedColors: 'active',
      viewport: { width: 1280, height: 1200 },
    })
    const page = await context.newPage()
    await page.goto(DROPDOWN)
    const [grayText, highlight, highlightText] = await page.evaluate(() => {
      const probe = document.createElement('span')
      probe.style.forcedColorAdjust = 'none'
      document.body.append(probe)
      const read = ['GrayText', 'Highlight', 'HighlightText'].map((color) => {
        probe.style.color = color
        return getComputedStyle(probe).color
      })
      probe.remove()
      return read
    })
    const disabled = await page.locator('#dropdown-land').evaluate((element) => ({
      color: getComputedStyle(element).color,
      border: getComputedStyle(element).borderTopColor,
      symbol: getComputedStyle(element.parentElement!, '::after').backgroundColor,
    }))
    expect(disabled).toEqual({ color: grayText, border: grayText, symbol: grayText })
    const select = page.locator(LIVE)
    // The closed one under a pointer, whose frame doubles as in the other modes.
    await select.hover()
    expect(
      await select.evaluate(styles, { names: ['borderTopWidth', 'borderTopColor'] }),
      'closed, under a pointer',
    ).toEqual({ borderTopWidth: '4px', borderTopColor: highlight })
    await select.selectOption('Bayern')
    await open(page, select)
    const row = (index: number) =>
      select
        .locator('option')
        .nth(index)
        .evaluate((element) => {
          const mark = getComputedStyle(element, '::checkmark')
          const style = getComputedStyle(element)
          return {
            weight: style.fontWeight,
            fill: style.backgroundColor,
            words: style.color,
            mark: mark.visibility === 'hidden' ? null : mark.borderTopColor,
            outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
          }
        })
    const chosen = await row(2)
    expect(chosen, 'the chosen one, with the focus').toMatchObject({
      weight: '600',
      fill: highlight,
      words: highlightText,
      mark: highlightText,
    })
    expect(chosen.outline).toContain(highlight)
    await select.locator('option').nth(4).hover()
    expect((await row(4)).outline, 'under a pointer').toBe(`solid 2px ${highlight}`)
    await context.close()
  })
}
