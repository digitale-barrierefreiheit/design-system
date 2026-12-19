/**
 * Switch for light and dark mode (D-064): a disclosure button „Darstellung“ at the end of the header
 * shows three radio buttons below it. The reader's choice overrides the setting of the device on
 * screens and leaves paper light; it is kept on the device without a cookie and shown before the
 * page is drawn, on every page and in pictures with a dark source. Contrast themes decide over the
 * choice. The switch is invisible until it works and missing without JavaScript, on paper and in
 * contrast themes. Arrow keys, which select every radio button they pass, show only the option they
 * rest on, and a held arrow key does not make the page flash (2.3.1). In the header, the options
 * open in the button's column without moving anything, and the header gains no row as the window
 * widens.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { setTextSize, TEXT_SPACING } from './reader-settings'

/**
 * Reads the background color of the page.
 *
 * @param page - The page.
 * @returns The computed color, e.g. `rgb(255, 255, 255)`.
 */
async function background(page: Page): Promise<string> {
  return page.evaluate(() => getComputedStyle(document.body).backgroundColor)
}

/**
 * Reads the color role of the background, which contrast themes do not replace like the colors
 * of elements.
 *
 * @param page - The page.
 * @returns The value of `--dbf-color-role-background` on the root element.
 */
async function backgroundRole(page: Page): Promise<string> {
  return page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--dbf-color-role-background').trim(),
  )
}

/**
 * Reads the background color of the page in both settings of the device, without a choice.
 *
 * @param page - A page of the manual without a stored choice.
 * @returns The colors of light and dark mode.
 */
async function backgrounds(page: Page): Promise<{ light: string; dark: string }> {
  await page.emulateMedia({ colorScheme: 'dark' })
  const dark = await background(page)
  await page.emulateMedia({ colorScheme: 'light' })
  const light = await background(page)
  expect(light).not.toBe(dark)
  return { light, dark }
}

/**
 * Finds the image that a picture shows, once it is loaded.
 *
 * @param image - The image of a `<picture>`.
 * @returns The address of the image the browser chose.
 */
async function chosenImage(image: Locator): Promise<string> {
  await expect(image).toHaveJSProperty('complete', true)
  return image.evaluate((element: HTMLImageElement) => element.currentSrc)
}

/**
 * Finds the image that the first example of the logo page shows.
 *
 * @param page - The logo page.
 * @returns The address of the image the browser chose.
 */
async function firstLogoExample(page: Page): Promise<string> {
  return chosenImage(page.locator('.example-stage picture img').first())
}

/**
 * Reads the color of one pixel of the screen, as the reader sees it, after every filter of the
 * browser.
 *
 * @param page - The page.
 * @param x - Horizontal position in CSS px.
 * @param y - Vertical position in CSS px.
 * @returns Red, green and blue.
 */
async function pixel(page: Page, x: number, y: number): Promise<number[]> {
  const png = await page.screenshot({ clip: { x, y, width: 1, height: 1 } })
  return page.evaluate(async (data) => {
    const image = new Image()
    image.src = `data:image/png;base64,${data}`
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const context = canvas.getContext('2d')!
    context.drawImage(image, 0, 0)
    return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)]
  }, png.toString('base64'))
}

/**
 * Records the values of the attribute that shows the choice, whenever it changes.
 *
 * @param page - A page of the manual.
 */
async function recordChoices(page: Page): Promise<void> {
  await page.evaluate(() => {
    const choices: string[] = []
    ;(window as unknown as { choices: string[] }).choices = choices
    new MutationObserver(() =>
      choices.push(document.documentElement.getAttribute('data-dbf-color-scheme') ?? 'auto'),
    ).observe(document.documentElement, { attributeFilter: ['data-dbf-color-scheme'] })
  })
}

/**
 * Reads the choices recorded so far.
 *
 * @param page - A page of the manual that records its choices.
 * @returns The values of the attribute, in order.
 */
async function recordedChoices(page: Page): Promise<string[]> {
  return page.evaluate(() => (window as unknown as { choices: string[] }).choices)
}

/**
 * Counts the rows of the header: logo, name and button share a row when their boxes overlap
 * vertically.
 *
 * @param page - A page of the manual.
 * @returns The number of rows.
 */
async function headerRows(page: Page): Promise<number> {
  return page.evaluate(() => {
    const rows: { top: number; bottom: number }[] = []
    for (const selector of ['.manual-logo', '.manual-name', '.color-scheme-disclosure']) {
      const box = document.querySelector(selector)!.getBoundingClientRect()
      const row = rows.find((candidate) => box.top < candidate.bottom && box.bottom > candidate.top)
      if (row) {
        row.top = Math.min(row.top, box.top)
        row.bottom = Math.max(row.bottom, box.bottom)
      } else rows.push({ top: box.top, bottom: box.bottom })
    }
    return rows.length
  })
}

/**
 * Records the background color of the page in every frame the browser draws.
 *
 * @param page - A page of the manual.
 */
async function recordFrames(page: Page): Promise<void> {
  await page.evaluate(() => {
    const frames: string[] = []
    ;(window as unknown as { frames: string[] }).frames = frames
    const record = (): void => {
      frames.push(getComputedStyle(document.body).backgroundColor)
      requestAnimationFrame(record)
    }
    requestAnimationFrame(record)
  })
}

/**
 * Opens the switch, unless it is open.
 *
 * @param page - A page of the manual.
 * @returns The group of radio buttons.
 */
async function openSwitch(page: Page): Promise<Locator> {
  const button = page.getByRole('button', { name: 'Darstellung' })
  if ((await button.getAttribute('aria-expanded')) !== 'true') await button.click()
  const group = page.getByRole('radiogroup', { name: 'Darstellung' })
  await expect(group).toBeVisible()
  return group
}

test('a disclosure button „Darstellung“ shows three radio buttons, „Wie dein Gerät“ checked', async ({
  page,
}) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Darstellung' })
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByRole('radiogroup', { name: 'Darstellung' })).toBeHidden()

  const group = await openSwitch(page)
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await expect(group.getByRole('radio')).toHaveCount(3)
  await expect(group.getByRole('radio', { name: 'Wie dein Gerät' })).toBeChecked()
  await expect(group.getByRole('radio', { name: 'Hell' })).not.toBeChecked()
  await expect(group.getByRole('radio', { name: 'Dunkel' })).not.toBeChecked()

  await button.click()
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await expect(group).toBeHidden()
})

test('Escape closes the switch from an option and returns to the button', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Darstellung' })
  await button.focus()
  await page.keyboard.press('Enter')
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('radio', { name: 'Wie dein Gerät' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await expect(button).toBeFocused()
})

test('a page that the manual loads itself starts with the switch closed, as a page loaded anew', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/marke/logo')
  await openSwitch(page)
  await page.evaluate(() => ((window as unknown as { samePage: boolean }).samePage = true))
  await page.getByRole('navigation', { name: 'Kapitel' }).getByRole('link', { name: 'Farben' }).click()
  await expect(page).toHaveURL(/\/marke\/farben$/)
  // The manual loaded the page itself: the window is still the same.
  expect(await page.evaluate(() => (window as unknown as { samePage?: boolean }).samePage)).toBe(true)
  await expect(page.getByRole('button', { name: 'Darstellung' })).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByRole('radiogroup', { name: 'Darstellung' })).toBeHidden()
})

for (const width of [320, 360, 1280]) {
  test(`at ${width} px the options open right below the button, in its column`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const button = (await page.getByRole('button', { name: 'Darstellung' }).boundingBox())!
    const group = await openSwitch(page)
    const options = (await group.locator('.field-choices').boundingBox())!
    const circle = (await group.getByRole('radio').first().boundingBox())!
    expect(button.x + button.width).toBeLessThanOrEqual(width)
    // The circles start where the button starts, and the options end where it ends.
    expect(Math.abs(circle.x - button.x)).toBeLessThanOrEqual(1)
    expect(Math.abs(options.x - button.x)).toBeLessThanOrEqual(1)
    expect(Math.abs(options.x + options.width - (button.x + button.width))).toBeLessThanOrEqual(1)
    expect(options.y).toBeGreaterThanOrEqual(button.y + button.height)
    expect(options.y - (button.y + button.height)).toBeLessThanOrEqual(16)
  })
}

test('the header gains no row as the window widens, from 320 to 1440 px', async ({ page }) => {
  await page.goto('/')
  let previous = Number.POSITIVE_INFINITY
  for (let width = 320; width <= 1440; width++) {
    await page.setViewportSize({ width, height: 800 })
    const rows = await headerRows(page)
    expect(rows, `${width} px`).toBeLessThanOrEqual(previous)
    previous = rows
  }
  // The arrangements that D-064 describes: three rows, then name and button below the logo, then one.
  for (const [width, rows] of [
    [320, 3],
    [360, 2],
    [600, 1],
  ]) {
    await page.setViewportSize({ width, height: 800 })
    expect(await headerRows(page), `${width} px`).toBe(rows)
  }
})

for (const [width, textSize] of [
  [320, 16],
  [640, 16],
  [1280, 16],
  [1280, 32],
] as const) {
  test(`opening the switch moves nothing in the header at ${width} px and ${textSize} px text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    // The tops of the header's items, and the place and width of the button.
    const boxes = () =>
      page.evaluate(() => {
        const button = document.querySelector('.color-scheme-disclosure')!.getBoundingClientRect()
        return [
          ...['.manual-logo', '.manual-name'].map((selector) => document.querySelector(selector)!.getBoundingClientRect().top),
          button.top,
          button.left,
          button.width,
        ]
      })
    const closed = await boxes()
    await openSwitch(page)
    expect(await boxes()).toEqual(closed)
  })
}

for (const [textSize, spacing, step] of [
  [16, false, 1],
  [16, true, 1],
  [32, true, 2],
] as const) {
  test(`opening the switch moves nothing in the header from 320 to 1440 px, ${textSize} px text${spacing ? ', text spacing' : ''}`, async ({
    page,
  }) => {
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/marke/farben')
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    await page.evaluate(() => document.fonts.ready)
    const moved: string[] = []
    for (let width = 320; width <= 1440; width += step) {
      await page.setViewportSize({ width, height: 800 })
      // Start, top and width of logo, name and button, closed and open; the attribute alone opens
      // the options, as the switch does.
      const shift = await page.evaluate(() => {
        const button = document.querySelector('.color-scheme-disclosure')!
        const boxes = () =>
          ['.manual-logo', '.manual-name', '.color-scheme-disclosure'].flatMap((selector) => {
            const box = document.querySelector(selector)!.getBoundingClientRect()
            return [box.left, box.top, box.width]
          })
        const closed = boxes()
        button.setAttribute('aria-expanded', 'true')
        const open = boxes()
        button.setAttribute('aria-expanded', 'false')
        return Math.max(...closed.map((value, index) => Math.abs(value - open[index])))
      })
      if (shift > 0.5) moved.push(`${width} px: ${shift.toFixed(1)} px`)
    }
    expect(moved).toEqual([])
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the open switch has no violations in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/')
    await openSwitch(page)
    const results = await new AxeBuilder({ page })
      .include('.manual-header')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .withRules(['color-contrast-enhanced'])
      .analyze()
    expect(results.violations.map((violation) => violation.id)).toEqual([])
  })
}

test('„Dunkel“ overrides a light device, is kept without a cookie and leaves paper light', async ({
  page,
  context,
}) => {
  await page.goto('/')
  const mode = await backgrounds(page)
  await page.emulateMedia({ media: 'print' })
  const paper = await background(page)
  await page.emulateMedia({ media: 'screen', colorScheme: 'light' })

  await (await openSwitch(page)).getByRole('radio', { name: 'Dunkel' }).check()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  expect(await background(page)).toBe(mode.dark)
  expect(await page.evaluate(() => localStorage.getItem('dbf-color-scheme'))).toBe('dark')
  expect(await context.cookies()).toEqual([])

  await page.emulateMedia({ media: 'print' })
  expect(await background(page)).toBe(paper)
  await page.emulateMedia({ media: 'screen' })

  await page.reload()
  const group = await openSwitch(page)
  await expect(group.getByRole('radio', { name: 'Dunkel' })).toBeChecked()
  expect(await background(page)).toBe(mode.dark)

  await group.getByRole('radio', { name: 'Wie dein Gerät' }).check()
  await expect(page.locator('html')).not.toHaveAttribute('data-dbf-color-scheme')
  expect(await background(page)).toBe(mode.light)
  expect(await page.evaluate(() => localStorage.getItem('dbf-color-scheme'))).toBeNull()
})

test('„Hell“ overrides a dark device, and the browser does not darken the page', async ({ page }) => {
  await page.goto('/')
  const mode = await backgrounds(page)
  await page.emulateMedia({ colorScheme: 'dark' })
  await (await openSwitch(page)).getByRole('radio', { name: 'Hell' }).check()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'light')
  expect(await background(page)).toBe(mode.light)

  // Chrome darkens pages that declare only a light color scheme („Websites abdunkeln“ on Android).
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setAutoDarkModeOverride', { enabled: true })
  expect(await pixel(page, 2, 400)).toEqual([255, 255, 255])
})

test('the stored choice is shown before the scripts of the manual run; the switch waits for them', async ({
  page,
}) => {
  await page.goto('/marke/logo')
  const mode = await backgrounds(page)
  await page.evaluate(() => localStorage.setItem('dbf-color-scheme', 'dark'))

  // Only the script in the head of the page may act: the manual's own scripts do not load.
  await page.route(
    (url) => url.pathname.includes('/assets/') && url.pathname.endsWith('.js'),
    (route) => route.abort(),
  )
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  expect(await background(page)).toBe(mode.dark)
  expect(await firstLogoExample(page)).toMatch(/_dark\.svg$/)

  // The HTML checks „Wie dein Gerät“; a visible switch would contradict the page and do nothing.
  await expect(page.locator('.color-scheme-disclosure')).toBeHidden()
  for (let press = 0; press < 3; press++) {
    await page.keyboard.press('Tab')
    expect(await page.evaluate(() => document.activeElement?.className ?? '')).not.toContain('color-scheme')
  }
})

test('pictures with a dark source follow the choice, also on the next page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/marke/farben')
  await (await openSwitch(page)).getByRole('radio', { name: 'Dunkel' }).check()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  expect(await chosenImage(page.locator('.manual-logo img'))).toMatch(/_dark\.svg$/)

  // A page loaded by the manual itself, without reloading.
  await page
    .getByRole('navigation', { name: 'Kapitel' })
    .getByRole('link', { name: 'Logo', exact: true })
    .click()
  await expect(page).toHaveURL(/\/marke\/logo$/)
  await expect.poll(() => firstLogoExample(page)).toMatch(/_dark\.svg$/)

  // The new page starts with the switch closed, as after loading it.
  await expect(page.getByRole('button', { name: 'Darstellung' })).toHaveAttribute('aria-expanded', 'false')
  await (await openSwitch(page)).getByRole('radio', { name: 'Wie dein Gerät' }).check()
  await expect.poll(() => firstLogoExample(page)).toMatch(/_light\.svg$/)
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect.poll(() => firstLogoExample(page)).toMatch(/_dark\.svg$/)
})

test('a held arrow key changes the colors only when it is released', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    const changes: number[] = []
    ;(window as unknown as { changes: number[] }).changes = changes
    new MutationObserver(() => changes.push(performance.now())).observe(document.documentElement, {
      attributeFilter: ['data-dbf-color-scheme'],
    })
  })
  const group = await openSwitch(page)
  await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
  // A held key repeats about thirty times a second; here for one second, ending on „Hell“.
  for (let press = 0; press < 31; press++) {
    await page.keyboard.down('ArrowDown')
    await page.waitForTimeout(33)
  }
  const changes = () => page.evaluate(() => (window as unknown as { changes: number[] }).changes)
  expect(await changes(), 'changes while the key is held').toEqual([])
  await page.keyboard.up('ArrowDown')
  await page.waitForTimeout(1000)
  expect(await changes()).toHaveLength(1)

  // The page shows the option that is checked.
  await expect(group.getByRole('radio', { name: 'Hell' })).toBeChecked()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'light')
})

test('a choice waits until every arrow key is released', async ({ page }) => {
  await page.goto('/')
  await recordChoices(page)
  const group = await openSwitch(page)
  await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
  // Two arrow keys at once: „Hell“, then „Dunkel“; the first one is released before the second.
  await page.keyboard.down('ArrowDown')
  await page.keyboard.down('ArrowRight')
  await page.keyboard.up('ArrowDown')
  await page.waitForTimeout(700)
  expect(await recordedChoices(page), 'changes while an arrow key is held').toEqual([])
  await page.keyboard.up('ArrowRight')
  await expect.poll(() => recordedChoices(page)).toEqual(['dark'])
})

test('another tab follows only the option that the page shows', async ({ context }) => {
  const first = await context.newPage()
  const second = await context.newPage()
  await first.goto('/')
  await second.goto('/marke/farben')
  await recordChoices(second)
  const group = await openSwitch(first)
  await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
  // A held key passes every option many times; it ends on „Hell“.
  for (let press = 0; press < 31; press++) {
    await first.keyboard.down('ArrowDown')
    await first.waitForTimeout(33)
  }
  await first.waitForTimeout(600)
  expect(await recordedChoices(second), 'changes in the other tab while the key is held').toEqual([])
  await first.keyboard.up('ArrowDown')
  await expect.poll(() => recordedChoices(second)).toEqual(['light'])
})

for (const interval of [80, 250]) {
  test(`arrow keys pressed ${interval} ms apart do not show the option they pass`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    const dark = await background(page)
    const group = await openSwitch(page)
    await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
    await recordFrames(page)
    // From „Wie dein Gerät“ past „Hell“ to „Dunkel“, on a dark device.
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(interval)
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(1000)
    await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
    const frames = await page.evaluate(() => (window as unknown as { frames: string[] }).frames)
    expect(frames.length).toBeGreaterThan(10)
    expect(frames.filter((frame) => frame !== dark)).toEqual([])
  })
}

test('clicks change the colors at most every half second', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    const changes: number[] = []
    ;(window as unknown as { changes: number[] }).changes = changes
    new MutationObserver(() => changes.push(performance.now())).observe(document.documentElement, {
      attributeFilter: ['data-dbf-color-scheme'],
    })
  })
  const group = await openSwitch(page)
  // The first click shows its choice at once, the last one after the pause.
  for (const name of ['Dunkel', 'Hell', 'Dunkel', 'Hell']) {
    await group.getByRole('radio', { name }).click()
    await page.waitForTimeout(60)
  }
  await page.waitForTimeout(1200)
  const changes = await page.evaluate(() => (window as unknown as { changes: number[] }).changes)
  expect(changes).toHaveLength(2)
  expect(changes[1] - changes[0]).toBeGreaterThanOrEqual(450)
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'light')
})

test('a choice made in another tab follows', async ({ context }) => {
  const first = await context.newPage()
  const second = await context.newPage()
  await first.goto('/')
  await second.goto('/marke/farben')
  await (await openSwitch(first)).getByRole('radio', { name: 'Dunkel' }).check()
  await expect(second.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  await expect((await openSwitch(second)).getByRole('radio', { name: 'Dunkel' })).toBeChecked()
})

test('an open switch is not printed', async ({ page }) => {
  await page.goto('/')
  await openSwitch(page)
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.color-scheme-disclosure')).toBeHidden()
  await expect(page.locator('.color-scheme-group')).toBeHidden()
})

for (const [theme, stored, logo] of [
  ['light', 'dark', /_light\.svg$/],
  ['dark', 'light', /_dark\.svg$/],
] as const) {
  test(`a ${theme} contrast theme decides over the stored choice „${stored}“`, async ({ browser }) => {
    const context = await browser.newContext({ forcedColors: 'active', colorScheme: theme })
    const page = await context.newPage()
    await page.goto('/marke/logo')
    const role = await backgroundRole(page)
    await page.evaluate((value) => localStorage.setItem('dbf-color-scheme', value), stored)
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', stored)
    expect(await backgroundRole(page)).toBe(role)
    expect(await chosenImage(page.locator('.manual-logo img'))).toMatch(logo)
    expect(await firstLogoExample(page)).toMatch(logo)
    await expect(page.locator('.color-scheme-disclosure')).toBeHidden()
    await context.close()
  })
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the switch is missing and the setting of the device applies', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await expect(page.locator('.color-scheme-disclosure')).toBeHidden()
    await expect(page.locator('.color-scheme-group')).toBeHidden()
    await expect(page.getByRole('radiogroup', { name: 'Darstellung' })).toHaveCount(0)
    await expect(page.locator('html')).not.toHaveAttribute('data-dbf-color-scheme')
  })
})
