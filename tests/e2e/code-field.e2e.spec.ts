/**
 * Code Field as a component (docs/komponenten/code-field.md, D-121).
 *
 * What has to work in every engine stands in code-field.ts: writing, correcting, pasting, filling in, the code of a QR code
 * and the room for the whole code. Here stand what assistive technology gets, the measures that the page states, its two
 * pictures of a phone beside a real window of it, a letter whose code looks like the one in the field, pictures that show
 * what the scripts make of the same code, the two examples that people can use, what `maxlength` would do, paper, and a
 * page without JavaScript.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { bundled } from './bundled-scripts'
import {
  checkCorrectedCode,
  checkFilledInCode,
  checkOwnGaps,
  checkPastedCode,
  checkRoomOfCode,
  checkScannedCode,
  checkTypedCode,
  FILLED_IN,
  openCode,
  ROOMS_OF_CODE,
} from './code-field'
import { comparePhones } from './phone-picture'
import { setTextSize } from './reader-settings'
import { openWithStyles, pictures, samples, untilScriptsHaveRun } from './samples'

const ROUTE = '/komponenten/code-field'

/** The pictures of the page that nobody can use, without that of the two phones, and that one. */
const PICTURES = pictures('komponenten/code-field')
const PHONES = PICTURES.find((html) => html.includes('demo-phone'))!

const errors: string[] = []
test.beforeEach(({ page }) => {
  errors.length = 0
  page.on('pageerror', ({ message }) => errors.push(message))
})
test.afterEach(() => expect(errors, 'errors of the page').toEqual([]))

test('the gaps between the groups come and go with the digits behind them', ({ page }) =>
  checkTypedCode(page))

test('every way of writing a code stays until somebody leaves the field', ({ page }) =>
  checkOwnGaps(page))

test('whoever corrects a digit goes on at the same place', ({ page }) => checkCorrectedCode(page))

test('a pasted code stands in its groups at once', ({ page }) => checkPastedCode(page))

test('a code that a program or the server writes stands in its groups, too', ({ page }) =>
  checkFilledInCode(page))

test('the code of a QR code comes into the field and out of the address', ({ page }) =>
  checkScannedCode(page))

for (let index = 0; index < ROOMS_OF_CODE; index++)
  test(`the whole code is in view in one line (${index + 1})`, ({ page }) =>
    checkRoomOfCode(page, index))

test('assistive technology gets the name, the hint and what a QR code has changed', async ({
  page,
}) => {
  await page.goto(ROUTE)
  await untilScriptsHaveRun(page)
  const [letter] = await accessibleElements(page, '#code-brief')
  expect(letter).toMatchObject({
    role: 'textbox',
    name: 'Code',
    description: 'Er steht oben in deinem Brief und hat 12 Ziffern.',
  })
  expect(letter.state('required')).toBe('true')
  expect(letter.state('invalid')).toBe('false')
  // The address of a page with a code behind it, as a QR code opens it. The printed script reads it, and in an app the
  // page does so, not the field of the library.
  await openCode(page)
  await page.evaluate(() => void (location.hash = '#code=482173901156'))
  await expect(page.locator('#code')).toHaveValue('4821 7390 1156')
  const [scanned] = await accessibleElements(page, '#code')
  expect(scanned.description).toBe(FILLED_IN)
})

/** The lengths of the table on the page: digits, what it says about their groups, the width in px, and the HTML. */
const LENGTHS = [
  ...readFileSync(
    new URL('../../docs/komponenten/code-field.md', import.meta.url),
    'utf8',
  ).matchAll(
    /^\| (\d+)&nbsp;Ziffern[^|]*\| ([^|]+) \| (\d+)&#8239;px \| `size="(\d+)"`(?: und `data-group="(\d+)"`)? \|$/gm,
  ),
].map(([, digits, groups, width, size, group = '4']) => ({
  groups,
  ...{ digits: +digits, width: +width, size: +size, group: +group },
}))

test('the measures that the page states', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 900 })
  const measure = () =>
    page.locator('#code').evaluate((input) => {
      const { width, height } = input.getBoundingClientRect()
      return [Math.round(width), height, parseFloat(getComputedStyle(input).fontSize)]
    })
  const ofSize = (size: number, group = 4) =>
    samples('komponenten/code-field', 'html')[0].replace('"14"', `"${size}" data-group="${group}"`)
  expect(LENGTHS.map(({ digits }) => digits)).toEqual([5, 6, 8, 9, 12, 16])
  for (const { digits, groups, width, size, group } of LENGTHS) {
    const where = `${digits} digits`
    // Groups of four, of three where only three divides the number, and no gap where neither does.
    const expected = [4, 3].find((divisor) => digits % divisor === 0) ?? digits
    expect(group, where).toBe(expected)
    expect(groups, where).toBe({ 3: 'drei', 4: 'vier' }[expected] ?? 'alle fünf')
    expect(size, `digits and gaps, ${where}`).toBe(digits + digits / group - 1)
    await openCode(page, ofSize(size, group))
    expect(await measure(), where).toEqual([width, 48, 22])
  }
  // On the phone of the picture, with text twice as large: smaller than 44 px where the whole code would not fit.
  await page.setViewportSize({ width: 392, height: 704 })
  await openCode(page)
  expect((await measure())[2], 'on a phone with the usual text').toBe(22)
  await setTextSize(page, 32)
  for (const [size, digits] of [
    [7, 44],
    [14, 31],
    [19, 23],
  ]) {
    await openCode(page, ofSize(size))
    const [, height, type] = await measure()
    expect(Math.round(type), `${size} characters with text twice as large`).toBe(digits)
    expect(height, 'still a target').toBeGreaterThanOrEqual(44)
  }
})

test('the code in the picture of a letter looks like the one in the field', async ({ page }) => {
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(ROUTE)
    await page.evaluate(() => document.fonts.ready)
    const [letter, field] = await page
      .locator('.demo-letter-code, #code-im-brief')
      .evaluateAll((codes) =>
        codes.map((code) => {
          const style = getComputedStyle(code)
          return {
            code: code instanceof HTMLInputElement ? code.value : code.textContent!,
            look: [
              style.fontFamily,
              style.fontSize,
              style.fontFeatureSettings,
              style.fontVariantNumeric,
              style.letterSpacing,
              style.wordSpacing,
            ],
          }
        }),
      )
    expect(letter.look, `${width} px: size, digits, zero and gaps`).toEqual(field.look)
    // The field shows the moment before its last group is complete.
    expect(field.code).toBe('4821 7390 1')
    expect(letter.code.startsWith(field.code), 'in the same groups').toBe(true)
  }
  // Somebody who needs large text gets a large code on paper, too: its groups wrap, and none of them breaks.
  await page.setViewportSize({ width: 320, height: 900 })
  await setTextSize(page, 32)
  await page.goto(ROUTE)
  const groups = await page.locator('.demo-letter-code').evaluate((code) => {
    const words = code.firstChild!
    return [0, 5, 10].map((start) => {
      const range = document.createRange()
      range.setStart(words, start)
      range.setEnd(words, start + 4)
      return {
        rows: range.getClientRects().length,
        size: parseFloat(getComputedStyle(code).fontSize),
        isInside:
          range.getBoundingClientRect().right <= code.parentElement!.getBoundingClientRect().right,
      }
    })
  })
  for (const group of groups) expect(group).toEqual({ rows: 1, size: 44, isInside: true })
})

test('the two phones look as on a real one', async ({ page, playwright, baseURL }) => {
  const parts = '.field-label, .field-hint, .field-input, .button, .form-help p, .form-help a'
  // A page has one title, so a picture shows another one as a paragraph.
  const asOnPage = (html: string) =>
    html.replace(/<p class="example-section-title">(.*?)<\/p>/s, '<h1>$1</h1>')
  const { count, faults } = await comparePhones(playwright, baseURL, PHONES, parts, { asOnPage })
  // The telephone number and the mail address are two links.
  expect(count).toBe(7)
  expect(faults).toEqual([])
  // Their digits are as large as the test above measures them in real windows, 22 and 31 px. The phone with large text is
  // laid out at half its size.
  await page.goto(ROUTE)
  const digits = await page
    .locator('.demo-phone .field-code > .field-input')
    .evaluateAll((inputs) => inputs.map((input) => parseFloat(getComputedStyle(input).fontSize)))
  expect(digits.map((size) => Math.round(size * 10) / 10)).toEqual([22, 15.6])
})

test('the pictures show what the scripts make of the same code', async ({ page }) => {
  const script = await bundled('code-field')
  /** Two pictures show a moment while somebody still writes. */
  const written: Record<string, number> = { 'code-im-brief': 9, 'code-schreiben': 5 }
  const fields = []
  for (const html of PICTURES) {
    await openWithStyles(page, `<main class="page-content">${html}</main>`)
    const read = () =>
      page.locator('.field:has(.field-code)').evaluateAll((all) =>
        all.map((field) => ({
          id: field.querySelector('input')!.id,
          value: field.querySelector('input')!.value,
          hint: field.querySelector('.field-hint')!.textContent!.replace(/\s+/g, ' ').trim(),
          error: field.querySelector('.field-error')?.textContent?.replace(/\s+/g, ' '),
        })),
      )
    const before = await read()
    // The same digits as somebody would write them, without a gap.
    await page.locator('.field-code > input').evaluateAll((inputs) => {
      for (const input of inputs as HTMLInputElement[]) input.value = input.value.replace(/ /g, '')
    })
    await page.addScriptTag({ content: script })
    expect(await read(), html.slice(0, 200)).toEqual(before)
    fields.push(...before)
  }
  expect(fields.length).toBe(7)
  const digits = ({ value }: { value: string }) => value.replace(/ /g, '').length
  for (const field of fields) {
    // What an error message says about the number of digits is true, and every other code has all of them.
    const [, all, here] = /alle (\d+) Ziffern .* erst (\d+)\.$/.exec(field.error ?? '') ?? []
    expect(field.error === undefined, JSON.stringify(field)).toBe(all === undefined)
    expect(digits(field), JSON.stringify(field)).toBe(Number(here ?? written[field.id] ?? 12))
    if (all) expect(field.hint).toContain(`hat ${all} Ziffern`)
  }
  expect(
    fields.some(({ hint }) => hint === FILLED_IN),
    'the words of the script',
  ).toBe(true)
})

test('the examples on the page do what the scripts do', async ({ page }) => {
  await page.goto(ROUTE)
  await untilScriptsHaveRun(page)
  await page.locator('#code-brief').pressSequentially('482173901156')
  await expect(page.locator('#code-brief')).toHaveValue('4821 7390 1156')
  await page.locator('#code-sms').pressSequentially('482173')
  await expect(page.locator('#code-sms')).toHaveValue('482 173')
  // A link to a section of the page is no code.
  await page.goto(`${ROUTE}#fehler`)
  await expect(page.locator('#code-brief-hint')).toContainText('hat 12 Ziffern')
})

test('a limit of the browser would cut off a pasted code, as the page says', async ({ page }) => {
  await openWithStyles(page, '<input id="limited" maxlength="12"><input id="free">')
  for (const id of ['free', 'limited']) {
    await page.locator('#free').fill('4821 7390 1156')
    await page.locator('#free').press('ControlOrMeta+a')
    await page.locator('#free').press('ControlOrMeta+c')
    await page.locator(`#${id}`).focus()
    await page.keyboard.press('ControlOrMeta+v')
    await expect(page.locator(`#${id}`)).toHaveValue(
      id === 'limited' ? '4821 7390 11' : '4821 7390 1156',
    )
  }
  // Nothing on the page limits a field, neither in the samples nor in the examples.
  await page.goto(ROUTE)
  await expect(page.locator('main input[maxlength]')).toHaveCount(0)
  for (const html of samples('komponenten/code-field', 'html'))
    expect(html).not.toMatch(/maxlength/)
})

test('paper shows the code as the screen does', async ({ page }) => {
  await page.setViewportSize({ width: 718, height: 900 })
  await openCode(page)
  await page.locator('#code').pressSequentially('482173901156')
  const read = () =>
    page.locator('#code').evaluate((input: HTMLInputElement) => {
      const { borderTopStyle, borderTopWidth, fontSize } = getComputedStyle(input)
      return [input.value, borderTopStyle, borderTopWidth, fontSize]
    })
  const onScreen = await read()
  await page.emulateMedia({ media: 'print' })
  expect(await read()).toEqual(onScreen)
  await expect(page.locator('#code')).toBeVisible()
})

test('without JavaScript the field takes a code in every way of writing it', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  const page = await context.newPage()
  await page.goto(`${ROUTE}#code=482173901156`)
  await expect(page.locator('#code-brief')).toHaveValue('')
  await page.locator('#code-brief').fill('4821-73901156')
  await expect(page.locator('#code-brief')).toHaveValue('4821-73901156')
  await expect(page.locator('#code-anatomie')).toHaveValue('4821 7390 1156')
  await context.close()
})
