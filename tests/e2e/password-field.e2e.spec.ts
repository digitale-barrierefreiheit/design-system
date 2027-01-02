/**
 * Password Field as a component (docs/komponenten/password-field.md, D-121).
 *
 * What has to work in every engine stands in password-field.ts: the eye and its sign, the rules, the line for letters, the
 * suggestion and what it has replaced, what comes into view, leaving the page, two fields on one page and a script that
 * arrives late. Here stand what assistive technology gets, the measures and contrasts that the page states, the focus ring
 * inside the frame, contrast themes, paper, and a page without JavaScript. The pictures of the page show what its script
 * makes of the same words, and the two examples that people can use do what the script does.
 *
 * @module
 */
import { expect, test, type Locator } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import { bundled } from './bundled-scripts'
import {
  changedArea,
  computed,
  farthestApart,
  LOOKS_THE_SAME,
  luminance,
  painted,
  ratio,
} from './contrast'
import {
  checkDoubleClick,
  checkEye,
  checkLatePassword,
  checkLeavingPassword,
  checkPasswordLetters,
  checkPasswordRules,
  checkReplacedPassword,
  checkRoomOfEye,
  checkSentencesInView,
  checkSignOfEye,
  checkSuggestion,
  checkTwoPasswords,
  MIXTURE,
  openPassword,
  ROOMS,
} from './password-field'
import { openWithStyles, pictures, untilScriptsHaveRun } from './samples'

const ROUTE = '/komponenten/password-field'

test('the eye shows and hides a password, once for each press, and the caret stays', ({ page }) =>
  checkEye(page))

test('each rule gets its check mark, and screen readers hear after a pause what is missing', ({
  page,
}) => checkPasswordRules(page))

test('a letter that a system refuses stands in a rule and brings a line at once, which does not name it', ({
  page,
}) => checkPasswordLetters(page))

test('a suggestion is five words, shown in the field and in a sentence', ({ page }) =>
  checkSuggestion(page))

test('a password that a suggestion has replaced comes back, step by step', ({ page }) =>
  checkReplacedPassword(page))

test('a double click on „Passwort vorschlagen“ does not undo itself', ({ page }) =>
  checkDoubleClick(page))

test('what appears below the field comes into view, and the field stays there', ({ page }) =>
  checkSentencesInView(page))

test('the sign with the name of the eye stands beside it, and covers no button', ({ page }) =>
  checkSignOfEye(page))

test('whoever leaves the page finds the password hidden, and gone once it was sent', ({ page }) =>
  checkLeavingPassword(page))

test('two fields on one page do not disturb each other', ({ page }) => checkTwoPasswords(page))

test('a script that arrives late moves nothing and takes up what stands in the field', ({ page }) =>
  checkLatePassword(page))

for (let index = 0; index < ROOMS; index++)
  test(`the eye is a target of 44 px inside the field and never over its letters (${index + 1})`, ({
    page,
  }) => checkRoomOfEye(page, index))

test('the browser keeps a page with a typed password in its memory, and the eye answers after „Zurück“', async ({
  playwright,
  baseURL,
}) => {
  // Playwright switches this memory off in Chromium.
  const browser = await playwright.chromium.launch({
    channel: 'chromium',
    ignoreDefaultArgs: ['--disable-back-forward-cache'],
  })
  const page = await browser.newPage({ baseURL })
  await page.addInitScript(() =>
    addEventListener('pageshow', ({ persisted }) => Object.assign(window, { persisted })),
  )
  await openPassword(page)
  const input = page.locator('#passwort')
  const eye = page.locator('.field-password-button')
  await input.fill('Regen Tasse Wolke')
  await eye.click()
  await page.getByRole('link', { name: 'Andere Seite' }).click()
  await page.waitForURL('**/page-of-a-test?other')
  await page.evaluate(() => void setTimeout(() => history.back(), 50))
  await page.waitForTimeout(1200)
  expect(
    await page.evaluate(() => (window as unknown as { persisted: boolean }).persisted),
    'from the memory',
  ).toBe(true)
  await expect(input).toHaveValue('Regen Tasse Wolke')
  await expect(input).toHaveAttribute('type', 'password')
  await eye.click()
  await expect(input).toHaveAttribute('type', 'text')
  await browser.close()
})

test('assistive technology gets the name, the rules and what a press on the eye does', async ({
  page,
}) => {
  await page.goto(ROUTE)
  await untilScriptsHaveRun(page)
  const [input] = await accessibleElements(page, '#passwort-neu')
  expect(input).toMatchObject({
    role: 'textbox',
    name: 'Neues Passwort',
    // The browser sets a space before the hidden comma, which nobody hears.
    description: 'Dein Passwort braucht: mindestens 15 Zeichen ,',
  })
  expect(input.state('required')).toBe('true')
  expect(input.state('invalid')).toBe('false')
  const [mixture] = await accessibleElements(page, '#passwort-mischung')
  expect(mixture.description).toMatch(
    /^Für dein Passwort gilt: mindestens 8 Zeichen , drei dieser vier .* oder Leerzeichen , bei Buchstaben nur A bis Z, .* oder ß ,$/,
  )
  const eyes = await accessibleElements(page, 'button.field-password-button')
  expect(eyes.length).toBe(2)
  for (const { role, name, state } of eyes) {
    expect({ role, name }).toEqual({ role: 'button', name: 'Neues Passwort anzeigen' })
    // Its name changes, so it is no button that stays pressed.
    expect([state('pressed'), state('checked')]).toEqual(['false', 'false'])
  }
  // The description does not change while somebody writes: NVDA would read all of it again each time.
  await page.locator('#passwort-neu').fill('Regen Tasse Wolke')
  await expect(page.locator('.field:has(#passwort-neu) [data-met]')).toHaveCount(1)
  const [full] = await accessibleElements(page, '#passwort-neu')
  expect(full.description).toBe(input.description)
  const [rule] = await accessibleElements(page, '.field:has(#passwort-neu) .field-rules > li')
  expect(rule.role).toBe('listitem')
  await expect(page.locator('.field:has(#passwort-neu) .field-rules > li')).toHaveText(
    'mindestens 15 Zeichen, erfüllt',
  )
})

test('a shown password tells the letter O from a zero', async ({ page }) => {
  await openPassword(page)
  const features = await page
    .locator('#passwort')
    .evaluate((input) => getComputedStyle(input).fontFeatureSettings)
  expect(features, 'a zero with a stroke').toContain('"zero"')
})

test('the measures that the page states', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 900 })
  await openPassword(page, MIXTURE)
  await page.locator('#passwort').fill('grün')
  await page.locator('.field-suggestion .button-secondary').click()
  await page.locator('#passwort').press('End')
  const measures = await page.locator('.field:has(#passwort)').evaluate((field) => {
    const box = (selector: string) => field.querySelector(selector)!.getBoundingClientRect()
    const [first, second, third] = [...field.querySelectorAll('.field-rules > li')].map((rule) =>
      rule.getBoundingClientRect(),
    )
    const input = box('.field-password')
    const eye = field.querySelector('.field-password-button')!
    const [suggest, undo] = ['.button-secondary', '.button-quiet'].map((button) =>
      box(`.field-suggestion ${button}`),
    )
    return {
      input: [input.width, input.height],
      eye: [eye.getBoundingClientRect().width, eye.getBoundingClientRect().height],
      // A transparent border of 2 px holds the tint and the ring away from the letters.
      tint: [eye.clientWidth, eye.clientHeight],
      symbol: box('.field-password-button > .icon').width,
      betweenRules: [second.top - first.bottom, third.top - second.bottom],
      aboveInput: input.top - third.bottom,
      belowInput: suggest.top - input.bottom,
      aboveUndo: undo.top - suggest.bottom,
      aboveSentence: box('.field-suggestion > p').top - undo.bottom,
    }
  })
  expect(measures).toEqual({
    input: [432, 48],
    eye: [44, 44],
    tint: [40, 40],
    symbol: 24,
    betweenRules: [4, 4],
    aboveInput: 8,
    belowInput: 12,
    aboveUndo: 8,
    aboveSentence: 8,
  })
  // Without a tint a quiet button begins where the words begin.
  const starts = await page
    .locator('.field-suggestion .button-quiet, .field-suggestion > p')
    .evaluateAll((parts) =>
      parts.map((part) => {
        const words = document.createRange()
        words.selectNodeContents(part)
        return Math.round(words.getClientRects()[0].left)
      }),
    )
  expect(starts[0], 'the words of both begin on one line').toBe(starts[1])
  await page.locator('#passwort').fill('grün')
  const line = await page.locator('.field-problem').boundingBox()
  const input = await page.locator('.field-password').boundingBox()
  const button = await page.locator('.field-suggestion .button-secondary').boundingBox()
  expect(line!.y - input!.y - input!.height, 'between the field and its line').toBe(8)
  expect(button!.y - line!.y - line!.height, 'between that line and the button').toBe(12)
})

for (const colorScheme of ['light', 'dark'] as const)
  for (const contrast of ['no-preference', 'more'] as const)
    test(`the eye, its tint and the marks of the rules stand out in ${colorScheme} mode (${contrast})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, contrast })
      await openPassword(page, MIXTURE)
      await page.locator('#passwort').fill('grünertee')
      const surface = await page
        .locator('#passwort')
        .evaluate((input) => getComputedStyle(input).backgroundColor)
      const [ground] = await computed(page, ['var(--dbf-color-role-background)'])
      const eye = page.locator('.field-password-button')
      const contrastOf = async () => {
        const [color, tint] = await eye.evaluate((button) => [
          getComputedStyle(button.firstElementChild!).color,
          getComputedStyle(button).backgroundColor,
        ])
        const below = await painted(page, [ground, surface, tint])
        return ratio(luminance(await painted(page, [below, color])), luminance(below))
      }
      const atRest = await contrastOf()
      await eye.hover()
      await page.evaluate(() =>
        Promise.all(document.getAnimations().map(({ finished }) => finished)),
      )
      const underPointer = await contrastOf()
      // As the table of the page says, for the usual colors.
      if (contrast === 'no-preference')
        expect([atRest, underPointer].map((value) => value.toFixed(1))).toEqual(
          colorScheme === 'light' ? ['7.7', '9.6'] : ['9.4', '15.3'],
        )
      else expect(Math.min(atRest, underPointer)).toBeGreaterThan(9)
      // A dot and a check mark, both at least 3 : 1, and nothing in the color of errors.
      const marks = await page.locator('.field-rules > li').evaluateAll((rules) =>
        rules.map((rule) => {
          const { color, borderTopColor, maskImage } = getComputedStyle(rule, '::before')
          return { color, borderTopColor, isSymbol: maskImage !== 'none' }
        }),
      )
      expect(marks.map(({ isSymbol }) => isSymbol)).toEqual([true, false, false])
      const [success, muted, error] = await computed(
        page,
        ['success', 'text-muted', 'error'].map((role) => `var(--dbf-color-role-${role})`),
      )
      expect(marks[0].color).toBe(success)
      for (const dot of marks.slice(1)) expect(dot.borderTopColor).toBe(muted)
      for (const color of [success, muted])
        expect(ratio(luminance(color), luminance(ground))).toBeGreaterThan(3)
      const inError = await page
        .locator('.field:has(#passwort)')
        .evaluate(
          (field, error) =>
            [...field.querySelectorAll('*')].filter(
              (part) => getComputedStyle(part).color === error,
            ).length,
          error,
        )
      expect(inError, 'nothing is wrong while somebody writes').toBe(0)
    })

test('the focus ring of the eye stays inside the frame of the field, in every mode, and is as large as 2.4.13 asks', async ({
  page,
}) => {
  for (const media of [
    { colorScheme: 'light' },
    { colorScheme: 'dark' },
    { colorScheme: 'dark', contrast: 'more' },
    { forcedColors: 'active' },
  ] as const) {
    await page.emulateMedia(media)
    await openPassword(page)
    const box = (await page.locator('.field-password').boundingBox())!
    // The frame of the field, 2 px, and what surrounds it at its end.
    const frame = [
      { x: box.x + box.width - 2, y: box.y, width: 12, height: box.height },
      { x: box.x + box.width - 60, y: box.y - 10, width: 60, height: 12 },
      { x: box.x + box.width - 60, y: box.y + box.height - 2, width: 60, height: 12 },
    ]
    const shots = () => Promise.all(frame.map((clip) => page.screenshot({ clip })))
    const inside = { x: box.x + box.width - 46, y: box.y + 2, width: 44, height: 44 }
    await page.mouse.move(1, 1)
    const [before, eyeBefore] = [await shots(), await page.screenshot({ clip: inside })]
    await page.locator('.field-password-button').focus()
    await page.keyboard.press('Shift')
    await page.locator('.field-password-button').evaluate((button: HTMLElement) => {
      button.blur()
      button.focus({ focusVisible: true } as FocusOptions)
    })
    const after = await shots()
    const where = JSON.stringify(media)
    const eyeAfter = await page.screenshot({ clip: inside })
    expect(
      await farthestApart(page, eyeBefore, eyeAfter),
      `${where}: the ring shows`,
    ).toBeGreaterThan(80)
    // A line of 2 px around a target of 44 px has 336 px², and each of them differs by 3 : 1 from before.
    expect(
      await changedArea(page, eyeBefore, eyeAfter),
      `${where}: px² that change by 3 : 1`,
    ).toBeGreaterThanOrEqual(336)
    for (const [index, shot] of after.entries())
      expect(
        await farthestApart(page, before[index], shot),
        `${where}: side ${index}`,
      ).toBeLessThanOrEqual(LOOKS_THE_SAME)
  }
})

test('under a pointer the eye answers 2 px inside its target, with a tint or a thin frame in contrast themes', async ({
  page,
}) => {
  for (const media of [
    { colorScheme: 'light' },
    { colorScheme: 'dark' },
    { forcedColors: 'active' },
  ] as const) {
    await page.emulateMedia(media)
    await openPassword(page)
    await page.mouse.move(1, 1)
    const eye = page.locator('.field-password-button')
    const box = (await eye.boundingBox())!
    // Across the upper end of the circle: the 2 px at the edge of the target, the next 2 px, and what lies inside them,
    // 1 px lower, because the circle bends into the line right below.
    const lines = [0, 2, 5].map((below) => ({
      x: box.x + box.width / 2 - 4,
      y: box.y + below,
      width: 8,
      height: 2,
    }))
    const shots = async () => {
      const taken: Buffer[] = []
      for (const clip of lines) taken.push(await page.screenshot({ clip }))
      return taken
    }
    const before = await shots()
    await eye.hover()
    await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)))
    const after = await shots()
    const changes: number[] = []
    for (const [index, shot] of after.entries())
      changes.push(await farthestApart(page, before[index], shot))
    const where = JSON.stringify(media)
    expect(changes[0], `${where}: nothing at the edge`).toBeLessThanOrEqual(LOOKS_THE_SAME)
    expect(changes[1], `${where}: a tint or a frame`).toBeGreaterThan(LOOKS_THE_SAME)
    if ('forcedColors' in media)
      expect(changes[2], 'a frame of 2 px').toBeLessThanOrEqual(LOOKS_THE_SAME)
  }
})

test('paper shows the password only while the screen does, and no button', async ({ page }) => {
  await openPassword(page)
  // With a password that a suggestion has replaced, so that all three buttons are there.
  await page.locator('#passwort').fill('Mein eigenes Wort 7')
  await page.locator('.field-suggestion .button-secondary').click()
  await expect(page.locator('.field-suggestion .button-quiet')).toBeVisible()
  await page.emulateMedia({ media: 'print' })
  const sentence = page.locator('.field-suggestion > p')
  const buttons = page.locator('.field-password-button, .field-suggestion button')
  for (const button of await buttons.all()) await expect(button).toBeHidden()
  await expect(sentence, 'to keep it on paper').toBeVisible()
  // The room of the button is free for the letters.
  await page.emulateMedia({ media: 'screen' })
  await page.locator('.field-password-button').click()
  await page.emulateMedia({ media: 'print' })
  await expect(sentence, 'hidden on paper, too').toBeHidden()
  await expect(page.locator('#passwort')).toHaveAttribute('type', 'password')
  // Without a suggestion nothing takes room below the field.
  await page.emulateMedia({ media: 'screen' })
  await page.locator('#passwort').fill('Regen')
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.field-suggestion')).toBeHidden()
})

test('the pictures show what the script makes of the same words', async ({ page }) => {
  const stages = pictures('komponenten/password-field').filter((html) =>
    html.includes('field-password'),
  )
  const script = await bundled('password-field')
  const seen: (string | null)[] = []
  for (const html of stages) {
    await openWithStyles(page, `<main class="page-content">${html}</main>`)
    const fields = await page.locator('.field:has(.field-password)').all()
    const read = (field: Locator) =>
      field.evaluate((field) => {
        const text = (selector: string) =>
          field.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim()
        return {
          rules: [...field.querySelectorAll('.field-rules > li')].map((rule) => [
            rule.hasAttribute('data-met'),
            rule.textContent!.replace(/\s+/g, ' ').trim(),
          ]),
          problem: text('.field-problem'),
          buttons: [...field.querySelectorAll('.field-suggestion > [class*="button"]')].map(
            (button) => !button.hasAttribute('hidden') && button.textContent!.trim(),
          ),
          sentence: text('.field-suggestion > p'),
          eye: text('.field-password-button'),
          symbol: field.querySelector('.field-password-button > .icon')!.className,
        }
      })
    const before = await Promise.all(fields.map(read))
    // In a picture the eye is a `<span>`, which no script answers; here it becomes the real one.
    for (const field of fields)
      await field.evaluate((field) => {
        const picture = field.querySelector('.field-password-button')!
        const eye = document.createElement('button')
        eye.className = picture.className.replace(/demo-\w+/, '')
        eye.append(...picture.childNodes)
        picture.replaceWith(eye)
        field.insertAdjacentHTML('beforeend', '<p class="visually-hidden" role="status"></p>')
      })
    await page.addScriptTag({ content: script })
    expect(await Promise.all(fields.map(read)), html.slice(0, 200)).toEqual(before)
    // The symbol and the name of the eye, too: one press and another one lead back to what the picture shows.
    for (const [index, field] of fields.entries()) {
      const input = field.locator('.field-password > input')
      const isShown = (await input.getAttribute('type')) === 'text'
      for (const shows of [!isShown, isShown]) {
        await field.locator('.field-password-button').click()
        await expect(input).toHaveAttribute('type', shows ? 'text' : 'password')
        await page.waitForTimeout(550)
      }
      const { eye, symbol } = await read(field)
      expect([eye, symbol]).toEqual([before[index].eye, before[index].symbol])
      seen.push(await input.getAttribute('id'))
    }
  }
  expect(seen.sort()).toEqual([
    'passwort-anatomie',
    'passwort-anmelden',
    'passwort-fehler',
    'passwort-fokus',
    'passwort-sichtbar',
    'passwort-verborgen',
    'passwort-vorschlag',
    'passwort-zeiger',
  ])
})

test('the examples on the page do what the script does, and the eye shows its name in one sign', async ({
  page,
}) => {
  await page.goto(ROUTE)
  await untilScriptsHaveRun(page)
  const field = page.locator('.field:has(#passwort-neu)')
  await expect(field).toHaveAttribute('data-has-script', '')
  await page.locator('#passwort-neu').fill('Regen Tasse Wolke')
  await expect(field.locator('[data-met]')).toHaveCount(1)
  await field.getByRole('button', { name: 'Passwort vorschlagen' }).click()
  const suggested = await page.locator('#passwort-neu').inputValue()
  await expect(field.locator('strong')).toHaveText(suggested)
  const eye = field.getByRole('button', { name: 'Neues Passwort verbergen' })
  await eye.hover()
  const signs = page.locator('.tooltip, .color-scheme-sign').filter({ visible: true })
  await expect(signs).toHaveText('Neues Passwort verbergen')
  await expect(signs).toHaveCount(1)
  await eye.click()
  await expect(page.locator('#passwort-neu')).toHaveAttribute('type', 'password')
  // Both buttons of a suggestion share the half second in which a second press does not count.
  await page.waitForTimeout(600)
  await field.getByRole('button', { name: 'Rückgängig machen' }).click()
  await expect(page.locator('#passwort-neu')).toHaveValue('Regen Tasse Wolke')
  await expect(field.locator('strong')).toHaveCount(0)
  // What people see and what the page prints is the same list of words, and nothing in a picture answers.
  await page.locator('#passwort-mischung').fill('Grüße')
  await expect(page.locator('.field:has(#passwort-mischung) .field-problem')).toContainText('ä, ö')
  expect(await page.locator('.example-stage[inert] button.field-password-button').count()).toBe(0)
})

test('without JavaScript all buttons are missing, and the field takes a password', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  const page = await context.newPage()
  await page.goto(ROUTE)
  const field = page.locator('.field:has(#passwort-neu)')
  await expect(field.locator('.field-password-button')).toBeHidden()
  await expect(field.locator('.field-suggestion')).toBeHidden()
  await field.locator('input').fill('Regen Tasse Wolke')
  await expect(field.locator('input')).toHaveValue('Regen Tasse Wolke')
  // The pictures show both all the same.
  const picture = page.locator('.field:has(#passwort-anatomie)')
  await expect(picture.locator('.field-password-button')).toBeVisible()
  await expect(picture.locator('.field-suggestion [class*="button"]')).toBeVisible()
  await context.close()
})
