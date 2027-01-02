/**
 * Switch for light and dark mode (D-064, D-075) at the end of the header of the manual, a component of the library
 * (D-083): a segmented button (toggle-button.css) with three symbols, whose radio buttons are named „Hell“, „Wie dein
 * Gerät“ and „Dunkel“. The reader's choice overrides the setting of the device on screens and leaves paper
 * light; it is kept on the device without a cookie and shown before the page is drawn, on every page
 * and in pictures with a dark source. Contrast themes decide over the choice. The switch is invisible
 * until it works and missing without JavaScript, on paper and in contrast themes. Arrow keys, which
 * select every radio button they pass, show only the option they rest on, and a held arrow key does
 * not make the page flash (2.3.1).
 *
 * Each segment is a target of 44 × 44 px, and the segments touch; only the two outer ends are
 * rounded. The checked one is filled in the blue of the buttons, and one under a pointer stays far
 * from it (D-074). The name of a segment shows as a tooltip below it under a pointer and with the
 * keyboard focus, clear of the focus ring and inside the window; a click on it chooses nothing; one
 * press on Escape hides it until pointer or focus move on (1.4.13); after a key, the focus keeps its
 * name while a pointer rests on another segment. The header gains no row as the window widens, and a name that
 * shows moves nothing in it. The page „Farben“ shows a picture of the switch with a name, which
 * nobody can use; where the switch is missing, a sentence stands in its place.
 *
 * Beside it stands the button for more contrast (D-088), a circle as high as the switch: contrast-button.ts looks at what
 * it does and where it stands, in the same way as on a website.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { luminance, painted, ratio } from './contrast'
import { checkAppearance, checkContrastInManual } from './contrast-button'
import { checkChoiceOnLeaving } from './leaving'
import { setTextSize, TEXT_SPACING } from './reader-settings'

/** The switch in the header. */
const HEADER = '.manual-header .color-scheme-switch'

/** The picture of the switch on the page „Farben“, in an inert example. */
const PICTURE = '.example-stage[inert] > .color-scheme-switch'

/** The names of the segments, in the order shown. */
const NAMES = ['Hell', 'Wie dein Gerät', 'Dunkel']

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
    getComputedStyle(document.documentElement)
      .getPropertyValue('--dbf-color-role-background')
      .trim(),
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

/** A page with pictures in two versions, of which the browser chooses one by a media query. */
const WITH_PICTURES = { path: '/komponenten/button', name: 'Button' }

/**
 * Finds the logo in the header, of whose two versions CSS shows one.
 *
 * @param page - A page of the manual.
 * @returns The address of the one version that shows.
 */
async function shownLogo(page: Page): Promise<string> {
  const shown = page.locator('.manual-logo img').filter({ visible: true })
  await expect(shown).toHaveCount(1)
  return (await shown.getAttribute('src'))!
}

/**
 * Finds the image that the first `<picture>` of a page shows, once it is loaded.
 *
 * @param page - A page with pictures.
 * @returns The address of the image the browser chose.
 */
async function firstPicture(page: Page): Promise<string> {
  const image = page.locator('.example picture img').first()
  await image.scrollIntoViewIfNeeded()
  await expect(image).toHaveJSProperty('complete', true)
  return image.evaluate((element: HTMLImageElement) => element.currentSrc)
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
 * Counts the rows of the header: logo, name and the controls – switch and button – share a row when their boxes overlap
 * vertically.
 *
 * @param page - A page of the manual.
 * @returns The number of rows.
 */
async function headerRows(page: Page): Promise<number> {
  return page.evaluate(() => {
    const rows: { top: number; bottom: number }[] = []
    for (const selector of ['.manual-logo', '.manual-name', '.manual-header .appearance']) {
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
 * Notes how long the arrow keys have rested before the last press, as the page has seen it: on a busy computer a key
 * comes later than the test has asked for.
 *
 * @param page - A page of the manual.
 * @returns Reads that time, in milliseconds.
 */
async function recordRest(page: Page): Promise<() => Promise<number>> {
  await page.evaluate(() => {
    let released = 0
    addEventListener('keyup', () => (released = performance.now()), true)
    addEventListener(
      'keydown',
      () => {
        ;(window as unknown as { rest: number }).rest = performance.now() - released
      },
      true,
    )
  })
  return () => page.evaluate(() => (window as unknown as { rest: number }).rest)
}

/**
 * Waits until the switch in the header works.
 *
 * @param page - A page of the manual.
 * @returns The group of radio buttons.
 */
async function workingSwitch(page: Page): Promise<Locator> {
  await expect(page.locator(HEADER)).toHaveAttribute('data-has-script', '')
  // In the header only: roles are also found in the picture of the switch, although it is inert.
  return page.getByRole('banner').getByRole('radiogroup', { name: 'Darstellung', exact: true })
}

/**
 * The segments of the switch in the header: the labels of its radio buttons.
 *
 * @param page - The page.
 * @returns The labels, in the order shown.
 */
function segments(page: Page): Locator {
  return page.locator(`${HEADER} > .segment`)
}

/** A box on the page, in CSS px. */
interface Box {
  left: number
  right: number
  top: number
  bottom: number
}

/** The one tooltip of the page, while it shows a name. */
const TOOLTIP = 'body > .tooltip:popover-open'

/**
 * Reads where the sign with the name of a segment stands, or that it is hidden. In the header it is a tooltip, which
 * comes 0.3 seconds after a pointer has come to rest (D-094).
 *
 * @param page - The page.
 * @param index - The segment: 0 for „Hell“, 1 for „Wie dein Gerät“, 2 for „Dunkel“.
 * @param scope - The switch, by default the one in the header.
 * @returns The box of the sign, or `undefined` while it is hidden.
 */
async function sign(page: Page, index: number, scope = HEADER): Promise<Box | undefined> {
  if (scope === HEADER) await page.waitForTimeout(450)
  const signs = page.locator(scope === HEADER ? TOOLTIP : `${scope} > .demo-tooltip-sign`)
  expect(await signs.count(), 'names at once').toBeLessThanOrEqual(1)
  const named = signs.filter({ hasText: NAMES[index] })
  if ((await named.count()) === 0) return undefined
  const box = (await named.boundingBox())!
  return { left: box.x, right: box.x + box.width, top: box.y, bottom: box.y + box.height }
}

test('the switch is a group of three radio buttons „Hell“, „Wie dein Gerät“ and „Dunkel“', async ({
  page,
}) => {
  await page.goto('/')
  const group = await workingSwitch(page)
  const radios = group.getByRole('radio')
  await expect(radios).toHaveCount(3)
  for (const [index, name] of NAMES.entries()) {
    await expect(radios.nth(index)).toHaveAccessibleName(name)
    await expect(radios.nth(index)).toBeChecked({ checked: name === 'Wie dein Gerät' })
  }
  // A setting always has a value: nothing is missing until readers choose.
  await expect(group).not.toHaveAttribute('aria-required')
  // The tooltip repeats a name for the eyes only.
  for (const [index, name] of NAMES.entries()) {
    await segments(page).nth(index).hover()
    await expect(page.locator(TOOLTIP)).toHaveText([name])
    await expect(page.locator(TOOLTIP)).toHaveAttribute('aria-hidden', 'true')
  }
})

test('the checked segment is filled in the blue of the buttons, and one under a pointer never looks like it', async ({
  browser,
}) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const page = await browser.newPage({ colorScheme, viewport: { width: 1280, height: 900 } })
    await page.goto('/')
    await workingSwitch(page)
    // Surface and symbol of each segment; the header shows the background of the page.
    const read = () =>
      segments(page).evaluateAll((labels) =>
        labels.map((label) => ({
          on: label.querySelector('input')!.checked,
          surface: getComputedStyle(label).backgroundColor,
          symbol: getComputedStyle(label.querySelector('.icon')!).backgroundColor,
        })),
      )
    const paper = await background(page)
    const shown = await read()
    // „Wie dein Gerät“ until a reader chooses.
    expect(shown.map(({ on }) => on)).toEqual([false, true, false])
    const blue = await page.evaluate(() => {
      const probe = document.createElement('span')
      document.body.append(probe)
      probe.style.color = 'var(--dbf-color-role-action)'
      const color = getComputedStyle(probe).color
      probe.remove()
      return color
    })
    expect(shown[1].surface, colorScheme).toBe(blue)
    const ground = luminance(await painted(page, [paper]))
    const fill = luminance(await painted(page, [paper, shown[1].surface]))
    const symbol = luminance(await painted(page, [paper, shown[1].surface, shown[1].symbol]))
    expect(ratio(fill, ground), `${colorScheme}: fill against the page`).toBeGreaterThanOrEqual(3)
    expect(ratio(symbol, fill), `${colorScheme}: symbol on the fill`).toBeGreaterThanOrEqual(7)
    for (const index of [0, 2]) {
      // At rest, the segments that are off show the page.
      expect(await painted(page, [paper, shown[index].surface])).toBe(await painted(page, [paper]))
      await segments(page).nth(index).hover()
      await page.waitForTimeout(200)
      const hovered = (await read())[index]
      const tint = luminance(await painted(page, [paper, hovered.surface]))
      expect(
        ratio(tint, ground),
        `${colorScheme}: ${NAMES[index]} under a pointer shows a tint`,
      ).toBeGreaterThan(1.05)
      expect(
        ratio(tint, fill),
        `${colorScheme}: ${NAMES[index]} under a pointer against the checked segment`,
      ).toBeGreaterThanOrEqual(3)
    }
    await page.close()
  }
})

for (const [width, textSize] of [
  // Phones of 320 and 390 px at 200 % zoom.
  [160, 16],
  [195, 16],
  [320, 16],
  [320, 32],
  [1280, 16],
  [1280, 32],
] as const) {
  test(`the segments are targets of 44 px that touch, inside the window, at ${width} px and ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/')
    await workingSwitch(page)
    const boxes = await segments(page).evaluateAll((labels) =>
      labels.map((label) => {
        const box = label.getBoundingClientRect()
        const input = label.querySelector('input')!.getBoundingClientRect()
        const style = getComputedStyle(label)
        return {
          left: box.left,
          right: box.right,
          width: box.width,
          height: box.height,
          // The invisible input covers the whole segment, frame included.
          covered:
            Math.abs(input.left - box.left) < 0.5 &&
            Math.abs(input.right - box.right) < 0.5 &&
            Math.abs(input.top - box.top) < 0.5 &&
            Math.abs(input.bottom - box.bottom) < 0.5,
          corners: [
            style.borderStartStartRadius,
            style.borderEndStartRadius,
            style.borderStartEndRadius,
            style.borderEndEndRadius,
          ].map((radius) => parseFloat(radius) > 0),
        }
      }),
    )
    // A target grows with the text, but where the four of switch and button have no room for that, all get smaller alike.
    const least = width === 320 ? 43.9 : 44 * (textSize / 16) - 0.5
    for (const segment of boxes) {
      expect(segment.width).toBeGreaterThanOrEqual(least)
      expect(segment.height).toBeGreaterThanOrEqual(least)
      expect(segment.covered).toBe(true)
    }
    // Neighbors touch, without a gap and without covering each other.
    expect(Math.abs(boxes[1].left - boxes[0].right)).toBeLessThan(0.5)
    expect(Math.abs(boxes[2].left - boxes[1].right)).toBeLessThan(0.5)
    // Start corners, then end corners: rounded at the start of the first and the end of the last.
    expect(boxes.map((segment) => segment.corners)).toEqual([
      [true, true, false, false],
      [false, false, false, false],
      [false, false, true, true],
    ])
    expect(boxes[0].left).toBeGreaterThanOrEqual(0)
    expect(boxes[2].right).toBeLessThanOrEqual(width)
    await expect(page.locator('.manual-header .contrast-switch')).toBeVisible()
    await checkAppearance(page, `the manual at ${width} px, text of ${textSize} px`)
  })
}

test('the button for more contrast does what the setting of a device does, on every page of the manual', async ({
  page,
}) => {
  await checkContrastInManual(page)
})

test('a pointer shows the name of a segment below it, clear of the focus ring, also on the sign, until Escape', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await workingSwitch(page)
  for (let index = 0; index < 3; index++) expect(await sign(page, index)).toBeUndefined()

  await segments(page).nth(1).hover()
  const shown = await sign(page, 1)
  const segment = (await segments(page).nth(1).boundingBox())!
  expect(shown, 'the sign under a pointer').toBeDefined()
  // As far from the segment as a tooltip (D-094): clear of the focus ring, which reaches 6 px beyond it, and so
  // close that nobody takes the name for that of something else.
  expect(shown!.top - (segment.y + segment.height)).toBeCloseTo(6 + 2, 0)
  // Only the segment under the pointer shows its name.
  expect(await sign(page, 0)).toBeUndefined()
  expect(await sign(page, 2)).toBeUndefined()

  // The pointer moves down onto the sign, across the gap: the sign stays.
  for (let y = segment.y + segment.height - 2; y <= shown!.top + 4; y += 2)
    await page.mouse.move(segment.x + segment.width / 2, y)
  expect(await sign(page, 1), 'the sign under a pointer that rests on it').toBeDefined()

  await page.keyboard.press('Escape')
  expect(await sign(page, 1), 'the sign after Escape').toBeUndefined()
  // The sign comes back when the pointer moves to another segment.
  await segments(page).nth(2).hover()
  expect(await sign(page, 2)).toBeDefined()
})

test('a click on the sign of a segment, or on the gap above it, chooses nothing', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  const group = await workingSwitch(page)
  for (const index of [0, 2]) {
    await segments(page).nth(index).hover()
    const segment = (await segments(page).nth(index).boundingBox())!
    const shown = (await sign(page, index))!
    // In the gap between segment and sign, then on the sign.
    await page.mouse.move(segment.x + segment.width / 2, segment.y + segment.height + 4)
    await page.mouse.down()
    await page.mouse.up()
    await page.mouse.move(segment.x + segment.width / 2, shown.top + (shown.bottom - shown.top) / 2)
    await page.mouse.down()
    await page.mouse.up()
    await expect(group.getByRole('radio', { name: 'Wie dein Gerät' })).toBeChecked()
    await expect(page.locator('html')).not.toHaveAttribute('data-dbf-color-scheme', /light|dark/)
  }
})

test('the keyboard focus shows the name of its segment, Escape hides it, and the next one shows its own', async ({
  page,
}) => {
  await page.goto('/')
  const group = await workingSwitch(page)
  await page.mouse.move(0, 0)
  await group.getByRole('radio', { name: 'Hell' }).focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await expect(group.getByRole('radio', { name: 'Wie dein Gerät' })).toBeFocused()
  expect(await sign(page, 1)).toBeDefined()
  await page.keyboard.press('Escape')
  expect(await sign(page, 1)).toBeUndefined()
  await page.keyboard.press('ArrowRight')
  await expect(group.getByRole('radio', { name: 'Dunkel' })).toBeFocused()
  expect(await sign(page, 2)).toBeDefined()
  expect(await sign(page, 1)).toBeUndefined()
})

test('after a key, the focus keeps its name while a pointer rests on another segment, until the pointer moves', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  const group = await workingSwitch(page)
  // The pointer rests on „Dunkel“ and shows its name.
  await segments(page).nth(2).hover()
  const resting = (await segments(page).nth(2).boundingBox())!
  expect(await sign(page, 2)).toBeDefined()
  // A key on „Wie dein Gerät“, the checked segment, where the space bar changes nothing: now the
  // focus shows its name, and only its name. Nothing scrolls, so the pointer still rests on „Dunkel“.
  await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
  await page.keyboard.press('Space')
  await expect(group.getByRole('radio', { name: 'Wie dein Gerät' })).toBeChecked()
  expect(await segments(page).nth(2).boundingBox()).toEqual(resting)
  expect(await sign(page, 1), 'the name of the segment with the focus').toBeDefined()
  expect(await sign(page, 2), 'the name under the resting pointer').toBeUndefined()
  // The pointer moves: its segment shows its name again.
  await page.mouse.move(resting.x + resting.width / 2 + 3, resting.y + resting.height / 2)
  expect(await sign(page, 2)).toBeDefined()
  expect(await sign(page, 1)).toBeUndefined()
})

test('the header gains no row as the window widens, from 320 to 1440 px', async ({ page }) => {
  // Every width in steps of 1 px takes 10 to 20 seconds, longer on a computer with other work.
  test.slow()
  await page.goto('/')
  await workingSwitch(page)
  let previous = Number.POSITIVE_INFINITY
  for (let width = 320; width <= 1440; width++) {
    await page.setViewportSize({ width, height: 800 })
    const rows = await headerRows(page)
    expect(rows, `${width} px`).toBeLessThanOrEqual(previous)
    previous = rows
  }
  // The three arrangements: three rows, narrower than any phone, then name and controls below the
  // logo, already at 320 px, then one row.
  for (const [width, rows] of [
    [300, 3],
    [320, 2],
    [572, 1],
  ]) {
    await page.setViewportSize({ width, height: 800 })
    expect(await headerRows(page), `${width} px`).toBe(rows)
  }
})

for (const [textSize, spacing] of [
  [16, false],
  [16, true],
  [32, false],
  [32, true],
] as const) {
  test(`a name that shows moves nothing and stays inside the window, ${textSize} px text${spacing ? ', text spacing' : ''}`, async ({
    page,
  }) => {
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/')
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    await workingSwitch(page)
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 360, 480, 640, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      await page.mouse.move(0, 0)
      // Where everything stands in the header, and the first element below it.
      const places = () =>
        page.evaluate(() =>
          [
            '.manual-logo',
            '.manual-name',
            '.manual-header .color-scheme-switch',
            '.manual-header',
          ].flatMap((selector) => {
            const box = document.querySelector(selector)!.getBoundingClientRect()
            return [box.left, box.top, box.width, box.height].map(Math.round)
          }),
        )
      const scrollWidth = () => page.evaluate(() => document.documentElement.scrollWidth)
      const before = await places()
      const wide = Math.max(await scrollWidth(), width)
      for (const [index, name] of NAMES.entries()) {
        await segments(page).nth(index).hover()
        const box = await sign(page, index)
        expect(box, `${width} px: ${name}`).toBeDefined()
        expect(box!.left, `${width} px: ${name}`).toBeGreaterThanOrEqual(0)
        expect(box!.right, `${width} px: ${name}`).toBeLessThanOrEqual(width)
        expect(await scrollWidth(), `${width} px: ${name}`).toBeLessThanOrEqual(wide)
        expect(await places(), `${width} px: ${name}`).toEqual(before)
      }
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the switch with a name shown has no violations in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/')
    await workingSwitch(page)
    await segments(page).nth(1).hover()
    expect(await sign(page, 1)).toBeDefined()
    const results = await new AxeBuilder({ page })
      .include('.manual-header')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .withRules(['color-contrast-enhanced'])
      .analyze()
    expect(results.violations.map((violation) => violation.id)).toEqual([])
  })
}

test('the ring of the logo begins on the line of all words, and the focus ring keeps clear of it', async ({
  page,
}) => {
  await page.goto('/komponenten/header')
  for (const width of [1440, 1280, 800, 392, 320]) {
    await page.setViewportSize({ width, height: 800 })
    const { ring, link, line } = await page.evaluate(() => {
      const left = (element: Element) => element.getBoundingClientRect().left
      const logo = [...document.querySelectorAll('.manual-logo img')].find(
        (image) => image.getClientRects().length,
      )!
      // The title of the page begins on the same line where no column stands beside it.
      const beside = document.querySelector('.chapter-navigation li a')!
      const words = beside.checkVisibility() ? beside : document.querySelector('h1')!
      const { paddingInlineStart, borderInlineStartWidth } = getComputedStyle(words)
      return {
        // The file of the logo leaves a fortieth of its width free.
        ring: left(logo) + logo.getBoundingClientRect().width / 40,
        link: left(document.querySelector('.manual-logo')!),
        line: left(words) + parseFloat(paddingInlineStart) + parseFloat(borderInlineStartWidth),
      }
    })
    expect(ring, `the line of the words at ${width} px`).toBeCloseTo(line, 0)
    expect(ring - link, `room before the ring at ${width} px`).toBeCloseTo(4, 0)
  }
})

test('„Dunkel“ overrides a light device, is kept without a cookie and leaves paper light', async ({
  page,
  context,
}) => {
  await page.goto('/')
  const mode = await backgrounds(page)
  await page.emulateMedia({ media: 'print' })
  const paper = await background(page)
  await page.emulateMedia({ media: 'screen', colorScheme: 'light' })

  await (await workingSwitch(page)).getByRole('radio', { name: 'Dunkel' }).check()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  expect(await background(page)).toBe(mode.dark)
  expect(await page.evaluate(() => localStorage.getItem('dbf-color-scheme'))).toBe('dark')
  expect(await context.cookies()).toEqual([])

  await page.emulateMedia({ media: 'print' })
  expect(await background(page)).toBe(paper)
  await page.emulateMedia({ media: 'screen' })

  await page.reload()
  const group = await workingSwitch(page)
  await expect(group.getByRole('radio', { name: 'Dunkel' })).toBeChecked()
  expect(await background(page)).toBe(mode.dark)

  await group.getByRole('radio', { name: 'Wie dein Gerät' }).check()
  await expect(page.locator('html')).not.toHaveAttribute('data-dbf-color-scheme')
  expect(await background(page)).toBe(mode.light)
  expect(await page.evaluate(() => localStorage.getItem('dbf-color-scheme'))).toBeNull()
})

test('„Hell“ overrides a dark device, and the browser does not darken the page', async ({
  page,
}) => {
  await page.goto('/')
  const mode = await backgrounds(page)
  await page.emulateMedia({ colorScheme: 'dark' })
  await (await workingSwitch(page)).getByRole('radio', { name: 'Hell' }).check()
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
  await page.goto(WITH_PICTURES.path)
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
  expect(await shownLogo(page)).toMatch(/_dark\.svg$/)
  expect(await firstPicture(page)).toMatch(/_dark\.\w+$/)

  // The HTML checks „Wie dein Gerät“; a visible switch would contradict the page and do nothing.
  await expect(page.locator(HEADER)).toHaveCSS('visibility', 'hidden')
  for (let press = 0; press < 3; press++) {
    await page.keyboard.press('Tab')
    expect(
      await page.evaluate(() => Boolean(document.activeElement?.closest('.color-scheme-switch'))),
    ).toBe(false)
  }
})

test('pictures with a dark source follow the choice, also on the next page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/marke/farben')
  await (await workingSwitch(page)).getByRole('radio', { name: 'Dunkel' }).check()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  expect(await shownLogo(page)).toMatch(/_dark\.svg$/)

  // A page loaded by the manual itself, without reloading.
  await page
    .getByRole('navigation', { name: 'Kapitel', exact: true })
    .getByRole('link', { name: WITH_PICTURES.name, exact: true })
    .click()
  await page.waitForURL(`**${WITH_PICTURES.path}`)
  await expect.poll(() => firstPicture(page)).toMatch(/_dark\.\w+$/)

  await (await workingSwitch(page)).getByRole('radio', { name: 'Wie dein Gerät' }).check()
  await expect.poll(() => firstPicture(page)).toMatch(/_light\.\w+$/)
  expect(await shownLogo(page)).toMatch(/_light\.svg$/)
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect.poll(() => firstPicture(page)).toMatch(/_dark\.\w+$/)
  expect(await shownLogo(page)).toMatch(/_dark\.svg$/)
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
  const group = await workingSwitch(page)
  await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
  // A held key repeats about thirty times a second; here for one second, ending on „Dunkel“.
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
  await expect(group.getByRole('radio', { name: 'Dunkel' })).toBeChecked()
  await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
})

test('a choice waits until every arrow key is released', async ({ page }) => {
  await page.goto('/')
  await recordChoices(page)
  const group = await workingSwitch(page)
  await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
  // Two arrow keys at once: „Dunkel“, then „Hell“; the first one is released before the second.
  await page.keyboard.down('ArrowDown')
  await page.keyboard.down('ArrowRight')
  await page.keyboard.up('ArrowDown')
  await page.waitForTimeout(700)
  expect(await recordedChoices(page), 'changes while an arrow key is held').toEqual([])
  await page.keyboard.up('ArrowRight')
  await expect.poll(() => recordedChoices(page)).toEqual(['light'])
})

test('another tab follows only the option that the page shows', async ({ context }) => {
  const first = await context.newPage()
  const second = await context.newPage()
  await first.goto('/')
  await second.goto('/marke/farben')
  await recordChoices(second)
  const group = await workingSwitch(first)
  await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
  // A held key passes every option many times; it ends on „Dunkel“.
  for (let press = 0; press < 31; press++) {
    await first.keyboard.down('ArrowDown')
    await first.waitForTimeout(33)
  }
  await first.waitForTimeout(600)
  expect(await recordedChoices(second), 'changes in the other tab while the key is held').toEqual(
    [],
  )
  await first.keyboard.up('ArrowDown')
  await expect.poll(() => recordedChoices(second)).toEqual(['dark'])
})

for (const interval of [80, 250]) {
  test(`arrow keys pressed ${interval} ms apart do not show the option they pass`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    let dark = ''
    let rest = Infinity
    // The page shows a choice once the keys have rested for 300 ms: a second key that comes that late says nothing here.
    for (let attempt = 0; attempt < 20 && rest > 290; attempt++) {
      await page.goto('/')
      await page.evaluate(() => localStorage.clear())
      await page.reload()
      dark = await background(page)
      const group = await workingSwitch(page)
      await group.getByRole('radio', { name: 'Wie dein Gerät' }).focus()
      await recordFrames(page)
      const readRest = await recordRest(page)
      // From „Wie dein Gerät“ past „Hell“ to „Dunkel“, on a dark device.
      await page.keyboard.press('ArrowUp')
      await page.waitForTimeout(interval)
      await page.keyboard.press('ArrowUp')
      rest = await readRest()
    }
    expect(rest, 'the computer was too busy for this test').toBeLessThan(290)
    expect(rest).toBeGreaterThan(interval - 10)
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
  const group = await workingSwitch(page)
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

test('a choice holds on the next page, however soon somebody goes there', ({ page }) =>
  checkChoiceOnLeaving(page))

test('a choice made in another tab follows', async ({ context }) => {
  const first = await context.newPage()
  const second = await context.newPage()
  await first.goto('/')
  await second.goto('/marke/farben')
  await (await workingSwitch(first)).getByRole('radio', { name: 'Dunkel' }).check()
  await expect(second.locator('html')).toHaveAttribute('data-dbf-color-scheme', 'dark')
  await expect((await workingSwitch(second)).getByRole('radio', { name: 'Dunkel' })).toBeChecked()
})

test('the switch is not printed', async ({ page }) => {
  await page.goto('/')
  await workingSwitch(page)
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator(HEADER)).toBeHidden()
})

for (const [theme, stored, version] of [
  ['light', 'dark', /_light\.\w+$/],
  ['dark', 'light', /_dark\.\w+$/],
] as const) {
  test(`a ${theme} contrast theme decides over the stored choice „${stored}“`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ forcedColors: 'active', colorScheme: theme })
    const page = await context.newPage()
    await page.goto(WITH_PICTURES.path)
    const role = await backgroundRole(page)
    await page.evaluate((value) => localStorage.setItem('dbf-color-scheme', value), stored)
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-dbf-color-scheme', stored)
    expect(await backgroundRole(page)).toBe(role)
    expect(await shownLogo(page)).toMatch(version)
    expect(await firstPicture(page)).toMatch(version)
    await expect(page.locator(HEADER)).toBeHidden()
    await context.close()
  })
}

test('the picture on the page „Farben“ shows the name of „Wie dein Gerät“, and nobody can use it', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/marke/farben')
  const group = await workingSwitch(page)
  await expect(page.locator(PICTURE)).toBeVisible()
  await expect(page.locator('.color-scheme-missing')).toBeHidden()
  // The name stands where the switch in the header shows it under a pointer.
  await page.mouse.move(0, 0)
  const pictured = (await sign(page, 1, PICTURE))!
  expect(pictured).toBeDefined()
  expect(await sign(page, 0, PICTURE)).toBeUndefined()
  expect(await sign(page, 2, PICTURE)).toBeUndefined()
  const drawn = (await page.locator(`${PICTURE} > .segment`).nth(1).boundingBox())!
  await segments(page).nth(1).hover()
  const real = (await sign(page, 1))!
  const segment = (await segments(page).nth(1).boundingBox())!
  expect(
    Math.abs(pictured.top - (drawn.y + drawn.height) - (real.top - (segment.y + segment.height))),
  ).toBeLessThan(0.5)
  // The picture centers it on the switch, whose first two segments are 2 px wider than the last one.
  expect(Math.abs(pictured.left - drawn.x - (real.left - segment.x))).toBeLessThan(1.5)
  // Its radio buttons never join the group in the header: it checks „Wie dein Gerät“ whatever the
  // page shows.
  await group.getByRole('radio', { name: 'Dunkel' }).check()
  await expect(page.locator(`${PICTURE} input`).nth(1)).toBeChecked()
  // It is a picture: nothing of it reaches the accessibility tree of the browser.
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  type AXNode = { role?: { value?: string }; name?: { value?: string }; ignored?: boolean }
  const named = (nodes as AXNode[])
    .filter((node) => !node.ignored && ['radiogroup', 'radio'].includes(String(node.role?.value)))
    .map((node) => String(node.name?.value ?? ''))
  expect(named).toEqual(['Darstellung', ...NAMES])
})

for (const [width, textSize] of [
  [320, 16],
  [320, 32],
  [1280, 32],
] as const) {
  test(`the picture of the switch keeps its name inside its frame at ${width} px and ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/marke/farben')
    await workingSwitch(page)
    /** The inside of the frame of the example: its border box less its border. */
    const frame = await page.locator(PICTURE).evaluate((group) => {
      const stage = group.parentElement!
      const box = stage.getBoundingClientRect()
      const style = getComputedStyle(stage)
      return {
        left: box.left + parseFloat(style.borderLeftWidth),
        right: box.right - parseFloat(style.borderRightWidth),
        bottom: box.bottom - parseFloat(style.borderBottomWidth),
      }
    })
    const drawn = (await sign(page, 1, PICTURE))!
    expect(drawn).toBeDefined()
    expect(drawn.left).toBeGreaterThanOrEqual(frame.left - 0.5)
    expect(drawn.right).toBeLessThanOrEqual(frame.right + 0.5)
    expect(drawn.bottom).toBeLessThanOrEqual(frame.bottom + 0.5)
  })
}

test('on paper and in contrast themes a sentence stands in the place of the picture', async ({
  browser,
}) => {
  const context = await browser.newContext({ forcedColors: 'active' })
  const page = await context.newPage()
  await page.goto('/marke/farben')
  await expect(page.locator(PICTURE)).toBeHidden()
  await expect(page.locator('.color-scheme-missing')).toBeVisible()
  await context.close()

  const paper = await browser.newPage()
  await paper.goto('/marke/farben')
  await paper.emulateMedia({ media: 'print' })
  await expect(paper.locator(PICTURE)).toBeHidden()
  await expect(paper.locator('.color-scheme-missing')).toBeVisible()
  await paper.close()
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the switch is missing and the setting of the device applies', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await expect(page.locator(HEADER)).toBeHidden()
    await expect(page.getByRole('radiogroup', { name: 'Darstellung', exact: true })).toHaveCount(0)
    await expect(page.locator('html')).not.toHaveAttribute('data-dbf-color-scheme')
  })

  test('a sentence stands where the page „Farben“ shows a picture of the switch', async ({
    page,
  }) => {
    await page.goto('/marke/farben')
    await expect(page.locator(PICTURE)).toBeHidden()
    await expect(page.locator('.color-scheme-missing')).toBeVisible()
  })
})
