/**
 * Text areas (docs/komponenten/text-area.md, D-081): the names, descriptions and states that every field
 * shares are tested in fields.e2e.spec.ts; here is what only a text area has. It is as high as its `rows`,
 * or five of them without the attribute, and grows with the text, so that nobody scrolls inside the
 * field, at every width, at 200 % text and on paper, there also after somebody has dragged it smaller. The
 * count says how many characters are left or too many, in semibold but never in red, counts a line break
 * and an emoji as one, and cuts nothing off. It follows a text that changes without an event too, as
 * programs for speech input change it, and one that a form takes back. Screen readers find it from the
 * start and hear it only while the focus is in the field, also where it was there before the scripts, and
 * after a pause of at least three seconds, so never while people type slowly. Whoever comes to a text that
 * is too long already hears by how much. The script that the page shows does the same, and without
 * JavaScript no count is shown that nothing keeps right.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { computed } from './contrast'
import { setTextSize } from './reader-settings'
import { samples, withoutManualScripts } from './samples'

const AREA = '/komponenten/text-area'

/** The example with a limit of 80 characters. */
const LIMITED = '#textarea-alternativtext'

/** Twelve lines, more than any example has room for at first. */
const LONG = Array.from(
  { length: 12 },
  (_, line) => `Zeile ${line + 1}: Guten Tag, ich habe eine Frage zu eurer Beratung.`,
).join('\n')

for (const { width, textSize } of [
  { width: 1280, textSize: 16 },
  { width: 320, textSize: 16 },
  { width: 320, textSize: 32 },
]) {
  test(`a text area has room for its rows and grows with the text, at ${width} px with ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    await page.goto(AREA)
    const areas = page.locator('main .example-stage:not([inert]) textarea:enabled:not([readonly])')
    const read = (index: number) =>
      areas.nth(index).evaluate((area) => {
        const style = getComputedStyle(area)
        return {
          id: area.id,
          rows: area.hasAttribute('rows') ? (area as HTMLTextAreaElement).rows : 5,
          line: parseFloat(style.lineHeight),
          room: area.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom),
          height: area.getBoundingClientRect().height,
          hidden: area.scrollHeight - area.clientHeight,
          wide: area.scrollWidth - area.clientWidth,
          resize: style.resize,
        }
      })
    const count = await areas.count()
    expect(count).toBeGreaterThan(2)
    for (let index = 0; index < count; index++) {
      const area = areas.nth(index)
      await area.fill('')
      const empty = await read(index)
      const where = `#${empty.id}: ${JSON.stringify(empty)}`
      // As high as its rows, in whole lines of the text.
      expect(Math.abs(empty.room - empty.rows * empty.line), where).toBeLessThan(1)
      expect(empty.resize, where).toBe('vertical')
      await area.fill(LONG)
      const full = await read(index)
      expect(full.height, `#${full.id} grows`).toBeGreaterThan(empty.height)
      expect(full.hidden, `lines out of sight in #${full.id}`).toBeLessThanOrEqual(0)
      expect(full.wide, `words out of sight in #${full.id}`).toBeLessThanOrEqual(0)
    }
    // Without `rows`, five of them.
    await areas.first().evaluate((area) => {
      ;(area as HTMLTextAreaElement).value = ''
      area.removeAttribute('rows')
    })
    const plain = await read(0)
    expect(Math.abs(plain.room - 5 * plain.line), 'five rows without the attribute').toBeLessThan(1)
    // On paper the whole text stands in the field, without the corner to drag.
    await areas.first().fill(LONG)
    await page.emulateMedia({ media: 'print' })
    const printed = await read(0)
    expect(printed.hidden, 'lines missing on paper').toBeLessThanOrEqual(0)
    expect(printed.resize, 'no corner on paper').toBe('none')
    // Whoever drags the corner writes a height into the element itself, which holds on screens only.
    await page.emulateMedia({ media: 'screen' })
    await areas.first().evaluate((area) => ((area as HTMLElement).style.height = '7rem'))
    expect((await read(0)).hidden, 'dragged smaller on the screen').toBeGreaterThan(0)
    await page.emulateMedia({ media: 'print' })
    expect((await read(0)).hidden, 'lines missing on paper after dragging').toBeLessThanOrEqual(0)
  })
}

test('with five rows a text area is about 160 px high, and nobody drags one that is read-only or disabled', async ({
  page,
}) => {
  await page.goto(AREA)
  const heights = await page
    .locator('main textarea[rows="5"]')
    .evaluateAll((areas) => areas.map((area) => area.getBoundingClientRect().height))
  expect(heights.length).toBeGreaterThan(0)
  // As the page says: five lines of 27.9 px, and 20 px for padding and frame.
  for (const height of heights) expect(height).toBeCloseTo(159.5, 0)
  const fixed = page.locator('main textarea:is([readonly], :disabled)')
  expect(await fixed.count()).toBeGreaterThan(1)
  for (const resize of await fixed.evaluateAll((areas) =>
    areas.map((area) => getComputedStyle(area).resize),
  )) {
    expect(resize).toBe('none')
  }
})

/**
 * Writes into the text area with a limit of 80 characters and checks the count that people see and the
 * one that screen readers hear.
 *
 * @param page - The page of the component, with a script that counts and a clock that the test sets.
 */
async function checkCount(page: Page): Promise<void> {
  // From here on, time passes only where the test lets it.
  await page.clock.pauseAt(new Date(Date.now() + 60 * 60 * 1000))
  const area = page.locator(LIMITED)
  const field = page.locator(`.field:has(> ${LIMITED})`)
  const count = field.locator('.field-count')
  const status = field.locator('[role="status"]')
  await expect(count, 'before anyone writes').toHaveText('Noch 21 Zeichen')
  // Screen readers find the same words there and hear nothing until the focus is in the field.
  await expect(status, 'before anyone writes').toHaveText('Noch 21 Zeichen')
  await expect(status, 'silent on loading').toHaveAttribute('aria-live', 'off')
  await area.focus()
  await expect(status, 'with the focus in the field').toHaveAttribute('aria-live', 'polite')

  // A line break and an emoji count as one character each.
  await area.fill(`${'a'.repeat(70)}\n😀`)
  await expect(count).toHaveText('Noch 8 Zeichen')
  // Screen readers hear the count once people pause, and only then: the script looks once a second, and a
  // text that three looks in a row find unchanged means a pause. Somebody who types a letter every two
  // seconds hears nothing in between.
  await area.press('End')
  for (const letter of 'bcd') {
    await page.clock.runFor(2000)
    await expect(status, 'while people write slowly').toHaveText('Noch 21 Zeichen')
    await area.pressSequentially(letter)
  }
  await expect(count).toHaveText('Noch 5 Zeichen')
  await page.clock.runFor(3000)
  await expect(status, 'every character starts the pause again').toHaveText('Noch 21 Zeichen')
  await page.clock.runFor(1000)
  await expect(status, 'after a pause').toHaveText('Noch 5 Zeichen')

  // Programs for speech input change the text without an event that the page could hear.
  await area.evaluate((element) => {
    ;(element as HTMLTextAreaElement).value = 'a'.repeat(60)
  })
  await page.clock.runFor(1000)
  await expect(count, 'changed without an event').toHaveText('Noch 20 Zeichen')
  await page.clock.runFor(3000)
  await expect(status, 'changed without an event').toHaveText('Noch 20 Zeichen')

  // Too long: it says by how much, cuts nothing off and calls nothing an error.
  await area.fill('a'.repeat(85))
  await expect(count).toHaveText('5 Zeichen zu viel')
  await expect(area).toHaveValue('a'.repeat(85))
  await expect(area).toHaveAttribute('aria-invalid', 'false')
  const [text, muted] = await computed(page, [
    'var(--dbf-color-role-text)',
    'var(--dbf-color-role-text-muted)',
  ])
  const look = () =>
    count.evaluate((element) => {
      const { color, fontWeight } = getComputedStyle(element)
      return { color, fontWeight }
    })
  expect(await look(), 'too long').toEqual({ color: text, fontWeight: '600' })
  await page.clock.runFor(4000)
  await expect(status).toHaveText('5 Zeichen zu viel')
  await area.fill('a'.repeat(80))
  await expect(count).toHaveText('Noch 0 Zeichen')
  expect(await look(), 'no longer too long').toEqual({ color: muted, fontWeight: '400' })

  // Whoever leaves the field hears nothing about it in the next one, and still finds the right words.
  await area.blur()
  await expect(status, 'outside the field').toHaveAttribute('aria-live', 'off')
  await expect(status, 'outside the field').toHaveText('Noch 0 Zeichen')
  await area.evaluate((element) => {
    ;(element as HTMLTextAreaElement).value = ''
  })
  await page.clock.runFor(5000)
  await expect(status, 'nobody looks any more').toHaveText('Noch 0 Zeichen')

  // A region speaks only when its words change. Whoever comes to a text that is too long, as from a link
  // of an Error Summary, hears by how much, because the error message names only the limit; whoever comes
  // to any other text hears nothing.
  const said = () => page.evaluate(() => (window as unknown as { said: string[] }).said)
  await status.evaluate((element) => {
    const said: string[] = []
    Object.assign(window, { said })
    new MutationObserver(() => {
      if (element.getAttribute('aria-live') === 'polite') said.push(element.textContent!)
    }).observe(element, { childList: true, characterData: true, subtree: true })
  })
  for (const { length, hears } of [
    { length: 78, hears: [] },
    { length: 87, hears: ['7 Zeichen zu viel'] },
  ]) {
    await area.fill('a'.repeat(length))
    await area.blur()
    await expect(status).toHaveText(
      length > 80 ? `${length - 80} Zeichen zu viel` : `Noch ${80 - length} Zeichen`,
    )
    await page.evaluate(() => ((window as unknown as { said: string[] }).said.length = 0))
    await area.focus()
    await page.clock.runFor(2000)
    expect((await said()).filter(Boolean), `${length} characters, before a pause`).toEqual([])
    await page.clock.runFor(3000)
    expect((await said()).filter(Boolean), `${length} characters, after a pause`).toEqual(hears)
    await area.blur()
  }
}

test('the count follows the text, and screen readers hear it after a pause', async ({ page }) => {
  await page.clock.install()
  await page.goto(AREA)
  await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
  await checkCount(page)
})

test('the script for the count works as the page shows it', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.clock.install()
  await withoutManualScripts(page)
  await page.goto(AREA)
  // The page of the sample brings empty counts, which the script fills when the page is shown.
  await page
    .locator('.field-count, .field > [role="status"]')
    .evaluateAll((counts) => counts.forEach((count) => (count.textContent = '')))
  await page.addScriptTag({ content: samples('komponenten/text-area', 'js')[0] })
  await page.evaluate(() => window.dispatchEvent(new Event('pageshow')))
  await checkCount(page)
  // A form that takes its answers back empties its fields only after the event. The library of Vue
  // components, which the manual shows, tests that itself.
  const field = page.locator(`.field:has(> ${LIMITED})`)
  await field.evaluate((element) => {
    const form = document.createElement('form')
    element.replaceWith(form)
    form.append(element)
    form.reset()
  })
  await page.clock.runFor(100)
  await expect(field.locator('.field-count'), 'after a reset').toHaveText('Noch 21 Zeichen')
  await expect(field.locator('[role="status"]'), 'after a reset').toHaveText('Noch 21 Zeichen')
  // Writing in a field without a limit is none of its business.
  await page
    .locator('main textarea:enabled:not([data-limit], [readonly])')
    .first()
    .fill('Guten Tag')
  expect(errors, 'errors of the script').toEqual([])
})

for (const script of ['of the manual', 'that the page prints'] as const) {
  test(`whoever is in the field before the script arrives hears the count too, with the script ${script}`, async ({
    page,
  }) => {
    // On a slow line people reach a field before the scripts do, and an `autofocus` always does.
    let arrive = () => {}
    const held = new Promise<void>((resolve) => (arrive = resolve))
    if (script === 'that the page prints') await withoutManualScripts(page)
    else
      await page.route(/\/assets\/.*\.js(\?.*)?$/, async (route) => {
        await held
        await route.continue()
      })
    await page.clock.install()
    await page.goto(AREA, { waitUntil: 'commit' })
    const area = page.locator(LIMITED)
    const status = page.locator(`.field:has(> ${LIMITED}) [role="status"]`)
    await area.focus()
    await expect(area).toBeFocused()
    if (script === 'that the page prints') {
      await page.addScriptTag({ content: samples('komponenten/text-area', 'js')[0] })
      await page.evaluate(() => window.dispatchEvent(new Event('pageshow')))
    } else arrive()
    await expect(status).toHaveAttribute('aria-live', 'polite')
    await expect(area).toBeFocused()
    await area.fill('a'.repeat(70))
    await page.clock.runFor(5000)
    await expect(status, 'after a pause').toHaveText('Noch 10 Zeichen')
  })
}

test('without JavaScript no count is shown', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto(AREA)
  const counts = page.locator('main .field-count')
  expect(await counts.count()).toBeGreaterThan(0)
  for (const count of await counts.all()) await expect(count).toBeHidden()
  await context.close()
})
