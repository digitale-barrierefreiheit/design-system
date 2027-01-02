/**
 * What has to work in every engine where a page shows a Code Field (docs/komponenten/code-field.md, D-121), with the HTML
 * and both scripts that the page prints. The gaps between the groups appear as somebody writes, and go together with the
 * digit behind them. Gaps and hyphens that people write themselves stay until they leave the field; letters stay for good,
 * because nothing that somebody has written gets lost. Whoever corrects a digit in the middle goes on at the same place. A
 * code that is pasted, filled in by the browser or written by the server stands in its groups at once. „Rückgängig“ leads
 * back to an empty field. The code of a QR code comes into the field and out of the address, and no server hears of it. On
 * a narrow phone, with text twice as large and with a reader's own text spacing the whole code is in view. Chromium runs
 * these checks in code-field.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { expect, type Locator, type Page } from '@playwright/test'
import { bundled } from './bundled-scripts'
import { inkIn } from './ink'
import { TEXT_SPACING, withLargeText } from './reader-settings'
import { openWithStyles, samples } from './samples'

/** The HTML that the page prints: the field for a code from a letter, and the input for one from a message. */
const [LETTER, INPUT] = samples('komponenten/code-field', 'html')

/** The field for six digits from a message, put together as the page says. */
export const MESSAGE = LETTER.replace(/<input[\s\S]*?>/, INPUT)

/** What the hint says once a QR code has filled in the field. */
export const FILLED_IN =
  'Der Code aus deinem Brief steht schon im Feld. Vergleiche ihn mit dem Brief.'

const input = (page: Page): Locator => page.locator('#code')

/** What the field holds: a line where the caret stands, or two of them around what is marked. */
const written = (page: Page): Promise<string> =>
  input(page).evaluate((field: HTMLInputElement) => {
    const [start, end] = [field.selectionStart!, field.selectionEnd!]
    const marked = start === end ? '' : `${field.value.slice(start, end)}|`
    return `${field.value.slice(0, start)}|${marked}${field.value.slice(end)}`
  })

/** Presses a key several times. */
async function press(page: Page, key: string, times = 1): Promise<void> {
  for (let time = 0; time < times; time++) await page.keyboard.press(key)
}

/**
 * Opens a form with a field on a page of its own, with both scripts of the page and a text to copy from.
 *
 * @param page - A page.
 * @param html - The fields of the form.
 * @param more - What else the body holds, such as the style of a reader.
 */
export async function openCode(page: Page, html = LETTER, more = ''): Promise<void> {
  const script = await bundled('code-field')
  await openWithStyles(
    page,
    `${more}<main class="page-content" style="padding-block: 24px">
      <form class="form" method="post" action="/page-of-a-test?sent">${html}
        <div class="field"><label class="field-label" for="phone">Telefon</label>
          <input class="field-input" id="phone" aria-required="true" aria-invalid="false"></div>
        <div class="actions"><button class="button">Weiter</button></div>
      </form>
      <textarea id="source" aria-label="Brief"></textarea>
    </main><script>${script}</script>`,
  )
}

/** Leaves the field for the button, as the Tab key does. */
const leave = (page: Page): Promise<void> => page.getByRole('button', { name: 'Weiter' }).focus()

/**
 * Checks writing digit by digit, deleting, also with a key that somebody holds, and undoing.
 *
 * @param page - A page.
 */
export async function checkTypedCode(page: Page): Promise<void> {
  await openCode(page)
  await input(page).focus()
  for (const [digit, shown] of [
    ['4', '4|'],
    ['821', '4821|'],
    // The gap comes with the digit behind it, not before somebody goes on.
    ['7', '4821 7|'],
    ['39011', '4821 7390 11|'],
    ['56', '4821 7390 1156|'],
    // One digit too many: nobody is kept from writing it, and it stands apart.
    ['3', '4821 7390 1156 3|'],
  ]) {
    await page.keyboard.type(digit)
    expect(await written(page), `after „${digit}“`).toBe(shown)
  }
  for (const left of ['4821 7390 1156|', '4821 7390 115|', '4821 7390 11|', '4821 7390 1|']) {
    await press(page, 'Backspace')
    expect(await written(page), 'one digit deleted').toBe(left)
  }
  await press(page, 'Backspace')
  expect(await written(page), 'the gap goes together with the digit behind it').toBe('4821 7390|')
  for (let times = 0; times < 5; times++) await page.keyboard.down('Backspace')
  await page.keyboard.up('Backspace')
  expect(await written(page), 'a key that somebody holds').toBe('482|')

  await press(page, 'Control+z', 40)
  await expect(input(page), 'undone').toHaveValue('')
  await press(page, 'Control+Shift+z', 40)
  await expect(input(page), 'and done again').toHaveValue('482')

  // A plain field of the same form gets no gaps.
  await page.locator('#phone').focus()
  await page.keyboard.type('0911477')
  await expect(page.locator('#phone')).toHaveValue('0911477')
}

/**
 * Checks that every way of writing a code stays as it is until somebody leaves the field, and stands in groups then.
 *
 * @param page - A page.
 */
export async function checkOwnGaps(page: Page): Promise<void> {
  await openCode(page)
  for (const [own, left] of [
    ['4821 7390-1156', '4821 7390 1156'],
    ['4821-7390-1156', '4821 7390 1156'],
    ['4821.7390.1156', '4821 7390 1156'],
    ['4821/7390/1156 ', '4821 7390 1156'],
    ['48 21 73 90 11 56', '4821 7390 1156'],
    // Only half of it: nothing is added.
    ['48-217', '4821 7'],
    // Letters stay, and with them everything else, so that an error message can say what is wrong.
    ['4821 7390 115O', '4821 7390 115O'],
    ['4B21-7390', '4B21-7390'],
  ]) {
    await input(page).fill('')
    await page.keyboard.type(own)
    await expect(input(page), 'while somebody writes').toHaveValue(own)
    await input(page).evaluate((field) =>
      field.dispatchEvent(new FocusEvent('focusout', { bubbles: true })),
    )
    await expect(input(page), 'while only the window has lost the focus').toHaveValue(own)
    await leave(page)
    await expect(input(page), `„${own}“, left`).toHaveValue(left)
  }
}

/**
 * Checks that whoever corrects a digit goes on at the same place, and that the groups are right again in the end.
 *
 * @param page - A page.
 */
export async function checkCorrectedCode(page: Page): Promise<void> {
  await openCode(page)
  await input(page).focus()
  await page.keyboard.type('482193901156')
  await press(page, 'Home')
  await press(page, 'ArrowRight', 6)
  expect(await written(page), 'behind the wrong digit').toBe('4821 9|390 1156')
  await press(page, 'Backspace')
  expect(await written(page), 'the wrong digit deleted').toBe('4821 |390 1156')
  await page.keyboard.type('7')
  expect(await written(page), 'the right one written').toBe('4821 7|390 1156')
  // The same with a marked digit, which the next one replaces.
  await press(page, 'Shift+ArrowLeft')
  await page.keyboard.type('5')
  expect(await written(page), 'a marked digit replaced').toBe('4821 5|390 1156')
  await page.keyboard.type('7')
  expect(await written(page), 'one digit too many').toBe('4821 57|390 1156')
  await leave(page)
  await expect(input(page), 'in new groups once somebody leaves').toHaveValue('4821 5739 0115 6')

  // A script that arrives while somebody writes leaves their caret alone, and the groups come later.
  await openWithStyles(page, `<main class="page-content">${LETTER}<button>Weiter</button></main>`)
  await input(page).focus()
  await page.keyboard.type('482193901156')
  await press(page, 'Home')
  await press(page, 'ArrowRight', 5)
  await page.addScriptTag({ content: await bundled('code-field') })
  expect(await written(page), 'the script arrives').toBe('48219|3901156')
  await press(page, 'Backspace')
  await page.keyboard.type('7')
  expect(await written(page), 'corrected without gaps').toBe('48217|3901156')
  await leave(page)
  await expect(input(page), 'and in groups in the end').toHaveValue('4821 7390 1156')
}

/**
 * Checks a code that somebody pastes, in every way in which it can have been copied.
 *
 * @param page - A page.
 */
export async function checkPastedCode(page: Page): Promise<void> {
  await openCode(page)
  /** Copies a text and pastes it where the caret is. */
  const paste = async (text: string) => {
    await page.locator('#source').fill(text)
    await press(page, 'ControlOrMeta+a')
    await press(page, 'ControlOrMeta+c')
    await input(page).focus()
    await press(page, 'End')
    await press(page, 'ControlOrMeta+v')
  }
  for (const [copied, pasted] of [
    ['482173901156', '4821 7390 1156|'],
    ['4821-7390-1156', '4821 7390 1156|'],
    [' 4821 7390 1156 ', '4821 7390 1156|'],
    // No-break spaces, as in a PDF file or on a website.
    ['4821\u00a07390\u202f1156', '4821 7390 1156|'],
    ['4821 7390 1156 3377', '4821 7390 1156 3377|'],
    ['48', '48|'],
    // Somebody has marked too much: all of it stays, and the message after sending says what is wrong.
    ['Dein Code: 4821 7390 1156', 'Dein Code: 4821 7390 1156|'],
  ]) {
    await input(page).fill('')
    await paste(copied)
    expect(await written(page), `„${copied}“`).toBe(pasted)
    await press(page, 'Control+z')
    await expect(input(page), `„${copied}“, undone in one step`).toHaveValue('')
  }
  await input(page).fill('')
  await page.keyboard.type('48217')
  await paste('3901156')
  expect(await written(page), 'the rest pasted').toBe('4821 7390 1156|')
  await press(page, 'ControlOrMeta+a')
  await page.keyboard.type('99999')
  expect(await written(page), 'everything replaced').toBe('9999 9|')
}

/**
 * Checks a code that a program or the server writes, groups of three and of the author's own size, and text that
 * somebody drags into the field.
 *
 * @param page - A page.
 */
export async function checkFilledInCode(page: Page): Promise<void> {
  /** Writes into the field as a program does: a browser that fills in forms, or a password manager. */
  const fillIn = (code: string, type?: 'event' | 'input event') =>
    input(page).evaluate(
      (field: HTMLInputElement, [code, type]) => {
        field.value = code!
        if (type === 'event') field.dispatchEvent(new Event('input', { bubbles: true }))
        else if (type)
          field.dispatchEvent(
            new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText' }),
          )
      },
      [code, type],
    )
  await openCode(page, LETTER.replace('size="14"', 'size="14" value="482173901156"'))
  await expect(input(page), 'from the server').toHaveValue('4821 7390 1156')
  for (const type of ['event', 'input event'] as const) {
    await fillIn('111122223333', type)
    await expect(input(page), `filled in, with an ${type}`).toHaveValue('1111 2222 3333')
  }
  await input(page).focus()
  await fillIn('482173901156')
  await leave(page)
  await expect(input(page), 'dictated, without any event').toHaveValue('4821 7390 1156')

  // Where somebody drags a text to, only the browser knows.
  await input(page).fill('')
  await page.keyboard.type('48217390')
  const isDropped = await input(page).evaluate((field) =>
    field.dispatchEvent(
      new InputEvent('beforeinput', {
        bubbles: true,
        cancelable: true,
        inputType: 'insertFromDrop',
        data: '1156',
      }),
    ),
  )
  expect(isDropped, 'left to the browser').toBe(true)
  await expect(input(page), 'the script writes nothing').toHaveValue('4821 7390')

  await openCode(page, MESSAGE)
  await input(page).focus()
  await page.keyboard.type('482173')
  expect(await written(page), 'groups of three').toBe('482 173|')
  await fillIn('482173', 'event')
  await expect(input(page), 'proposed by the browser').toHaveValue('482 173')

  for (const [size, group, digits, code] of [
    [11, 3, '482173901', '482 173 901'],
    [11, 5, '4821739011', '48217 39011'],
    [5, 5, '48217', '48217'],
  ] as const) {
    await openCode(
      page,
      MESSAGE.replace('size="7"', `size="${size}"`).replace(
        'data-group="3"',
        `data-group="${group}"`,
      ),
    )
    await input(page).focus()
    await page.keyboard.type(digits)
    expect(await written(page), `${digits.length} digits, ${group} in a group`).toBe(`${code}|`)
  }
}

/**
 * Checks the code that a QR code brings along in the address. A server of the test's own hears what the browser asks for.
 *
 * @param page - A page.
 */
export async function checkScannedCode(page: Page): Promise<void> {
  const script = await bundled('code-field')
  const asked: string[] = []
  const server = createServer(({ url, headers }, response) => {
    asked.push(`${url} ${headers.referer ?? ''}`)
    const field = {
      '/ohne-hilfetext': LETTER.replace(/<p class="field-hint"[\s\S]*?<\/p>/, ''),
      '/ohne-feld': '',
    }[url!]
    response.setHeader('Content-Type', 'text/html; charset=utf-8')
    response.end(`<!doctype html><html lang="de"><head><title>Code</title><link rel="icon" href="data:,">
      </head><body><form>${field ?? LETTER}<button>Weiter</button></form><script>${script}</script></body></html>`)
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  const hint = page.locator('#code-hint')
  try {
    await page.goto(`${origin}/ausweis?brief=1#code=482173901156`)
    await expect(input(page)).toHaveValue('4821 7390 1156')
    await expect(hint).toHaveText(FILLED_IN)
    expect(page.url(), 'out of the address, which keeps the rest').toBe(`${origin}/ausweis?brief=1`)
    // Nobody has pressed the button yet.
    await page.waitForTimeout(400)
    expect(asked, 'what the server hears').toEqual(['/ausweis?brief=1 '])

    // Nothing else behind a `#` comes into the field.
    for (const section of ['#code-hint', '#code=12ab', '#code=', '#xcode=1234']) {
      await page.evaluate((section) => void (location.hash = section), section)
      await page.waitForTimeout(100)
      await expect(input(page), section).toHaveValue('4821 7390 1156')
      expect(page.url(), section).toContain(section)
    }
    // Another code scanned while the page is open takes the place of the first.
    await page.evaluate(() => void (location.hash = '#code=111122223333'))
    await expect(input(page), 'another code').toHaveValue('1111 2222 3333')
    await expect.poll(() => page.evaluate(() => location.hash), 'out of the address again').toBe('')
    await page.reload()
    await expect(hint, 'the page opened without a code').toContainText('hat 12 Ziffern')

    // On a page without the field or its hint nothing happens: there nobody would know where the code has come from.
    for (const path of ['/ohne-hilfetext', '/ohne-feld']) {
      await page.goto(`${origin}${path}#code=482173901156`)
      await page.waitForTimeout(100)
      expect(await input(page).evaluateAll((fields) => fields.map(({ value }) => value))).toEqual(
        path === '/ohne-feld' ? [] : [''],
      )
    }
    expect(asked.join('\n'), 'no code for the server').not.toContain('code')
  } finally {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  }
}

/**
 * The codes of the page, each with its `size` and its groups, then two whose long groups keep more room free for the text
 * spacing of a reader: up to two thirds of a digit.
 */
const CODES = [
  { size: 5, group: 5, value: '48217' },
  { size: 7, group: 3, value: '482 173' },
  { size: 9, group: 4, value: '4821 7390' },
  { size: 11, group: 3, value: '482 173 901' },
  { size: 14, group: 4, value: '4821 7390 1156' },
  { size: 19, group: 4, value: '4821 7390 1156 3377' },
  { size: 11, group: 5, value: '48217 39011' },
  { size: 13, group: 13, value: '4821739011563' },
]
const WITH_LONG_GROUPS = 6

/** The windows and settings in which the whole code has to be in view, 196 px as on a phone enlarged to 200 %. */
const SETTINGS = [
  { width: 1280 },
  { width: 360 },
  { width: 320 },
  { width: 320, hasSpacing: true },
  { width: 392, isLarge: true },
  { width: 320, isLarge: true },
  { width: 320, isLarge: true, hasSpacing: true },
  { width: 196 },
  { width: 160, hasSpacing: true },
]

/**
 * Checks that a field shows its whole code in one line, in digits of one width with gaps between its groups, from left
 * to right on every page, and that nobody has to enlarge the page to read it. Behind the last digit as much stays free as
 * before the first, or one more would seem to be missing, and the digits stand in the middle of a field that is only as
 * high as they need.
 *
 * @param page - A page.
 * @param index - Which of the settings.
 */
export async function checkRoomOfCode(page: Page, index: number): Promise<void> {
  const { width, isLarge = false, hasSpacing = false } = SETTINGS[index]
  // High enough for all eight fields, or a picture would miss the last one.
  await page.setViewportSize({ width, height: 3200 })
  const style = [
    isLarge ? await withLargeText(page) : '',
    hasSpacing ? `<style>${TEXT_SPACING}</style>` : '',
  ].join('')
  for (const direction of ['ltr', 'rtl']) {
    const where = `${width} px${isLarge ? ', 200 % text' : ''}${hasSpacing ? ', text spacing' : ''}, ${direction}`
    await openWithStyles(
      page,
      `${style}<script>document.dir = '${direction}'</script><main class="page-content"><div class="form">${CODES.map(
        ({ size, group, value }, index) =>
          LETTER.replaceAll('code', `code-${index}`)
            .replaceAll(`field-code-${index}`, 'field-code')
            .replace('size="14"', `size="${size}" data-group="${group}" value="${value}"`),
      ).join('')}</div></main>`,
    )
    const fields = await page.locator('.field-code > input').evaluateAll((inputs) =>
      inputs.map((input: HTMLInputElement) => {
        const style = getComputedStyle(input)
        // The same text in the same type, in a box that is as wide as it needs.
        const probe = document.createElement('span')
        for (const property of [
          'fontFamily',
          'fontSize',
          'fontFeatureSettings',
          'fontVariantNumeric',
          'letterSpacing',
          'wordSpacing',
          'textRendering',
        ] as const)
          probe.style.setProperty(
            property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`),
            style[property],
            'important',
          )
        probe.style.whiteSpace = 'pre'
        probe.style.position = 'absolute'
        document.body.append(probe)
        const widthOf = (text: string) => {
          probe.textContent = text
          return probe.getBoundingClientRect().width
        }
        const box = input.getBoundingClientRect()
        const [before, after, frame] = [
          style.paddingInlineStart,
          style.paddingInlineEnd,
          style.borderInlineStartWidth,
        ].map(parseFloat)
        const digits = [...'0123456789'].map((digit) => widthOf(digit.repeat(20)) / 20)
        const seen = {
          size: input.size,
          room: box.width - before - after - 2 * frame,
          code: widthOf(input.value),
          before,
          after,
          frame,
          digit: digits[0],
          unequal: Math.max(...digits) - Math.min(...digits),
          gap: widthOf('0 0') - 2 * digits[0],
          type: parseFloat(style.fontSize),
          body: parseFloat(getComputedStyle(document.querySelector('.field-label')!).fontSize),
          direction: style.direction,
          // With the text size of a reader in Chromium alone: the trial in the other engines leaves media queries out.
          isNarrow: matchMedia('(width < 20rem)').matches,
          height: box.height,
          outside: Math.max(
            box.right - input.closest('.form')!.getBoundingClientRect().right,
            input.closest('.form')!.getBoundingClientRect().left - box.left,
          ),
        }
        probe.remove()
        return seen
      }),
    )
    expect(fields.map(({ size }) => size)).toEqual(CODES.map(({ size }) => size))
    for (const [index, field] of fields.entries()) {
      const seen = `${where}: ${JSON.stringify(field)}`
      expect(field.code, `the whole code in view, ${seen}`).toBeLessThanOrEqual(field.room)
      const behind = field.room - field.code + field.after
      const most = field.isNarrow ? 5 : field.digit / 2
      if (hasSpacing)
        expect(behind, `as if one digit were missing, ${seen}`).toBeLessThan(field.digit)
      else if (!isLarge || field.isNarrow)
        // On a phone with large text the digits fill the window, and every pixel of room would make them smaller.
        expect(
          Math.abs(behind - field.before),
          `as much room behind the code as before it, ${seen}`,
        ).toBeLessThan(index < WITH_LONG_GROUPS ? most : (field.digit * 2) / 3)
      expect(field.unequal, `digits of one width, ${seen}`).toBeLessThan(0.05)
      if (!hasSpacing)
        expect(Math.abs(field.gap / field.digit - 1), `a gap like a digit, ${seen}`).toBeLessThan(
          0.1,
        )
      expect(field.gap, `a gap that people see, ${seen}`).toBeGreaterThan(field.digit / 2)
      // Safari on an iPhone enlarges the page for a field with smaller type, unless somebody has done so already.
      if (width >= 320) expect(field.type, seen).toBeGreaterThanOrEqual(16)
      if (!isLarge && width > 320) expect(field.type, seen).toBeGreaterThan(field.body)
      // Where the digits are smaller than the text around them, the field gets lower, but stays a target.
      expect(field.height, seen).toBeGreaterThanOrEqual(field.isNarrow ? 43.9 : 47.9)
      if (field.isNarrow)
        expect(field.height, `no half empty field, ${seen}`).toBeLessThan(
          Math.max(44.1, (hasSpacing ? 1.6 : 1.3) * field.type + 30),
        )
      expect(field.direction, `as on paper, ${seen}`).toBe('ltr')
      expect(field.outside, `inside its column, ${seen}`).toBeLessThan(0.5)
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      `${where}: no wider than the window`,
    ).toBeLessThanOrEqual(0)
    // A reader's own line height sets the digits where that reader wants them.
    if (hasSpacing) continue
    for (const [index, { frame, size }] of fields.entries()) {
      const box = (await page.locator('.field-code > input').nth(index).boundingBox())!
      // Browsers paint the frame on whole pixels, wherever the field lies. A picture has to begin on one, too, or it is
      // drawn anew between two of them.
      const [left, top] = [box.x, box.y].map((edge) => Math.round(edge) + frame)
      const [right, bottom] = [box.x + box.width, box.y + box.height].map(
        (edge) => Math.round(edge) - frame,
      )
      const { above, below } = await inkIn(page, {
        x: left,
        y: top,
        width: right - left,
        height: bottom - top,
      })
      // At most 1 px out of the middle: browsers round the height of a line to whole pixels.
      expect(
        Math.abs(above - below),
        `${where}, size ${size}: ${above} px above the digits, ${below} px below them`,
      ).toBeLessThanOrEqual(2)
    }
  }
}

/** How many settings there are. */
export const ROOMS_OF_CODE = SETTINGS.length
