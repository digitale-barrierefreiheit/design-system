/**
 * Buttons that are not available (docs/komponenten/button.md, D-071): the primary button takes the
 * pale surface and the frame of a disabled field with muted words, the secondary button muted
 * words and the frame of separators, the quiet button muted words and underline; none of them
 * changes under a pointer. In contrast themes all three take the system color for what is
 * disabled (`GrayText`) in their words, frames and underlines, which the browser keeps only when
 * the page sets it as the last word on the color. On every surface that holds buttons they stay
 * readable and look different from buttons that people can use, also with more contrast (D-088).
 *
 * @module
 */
import { expect, test, type Locator } from '@playwright/test'
import { luminance, painted, ratio } from './contrast'
import { openWithStyles } from './samples'

/** The three variants of a button that is not available, in the example of the page. */
const VARIANTS = ['.button', '.button-secondary', '.button-quiet'] as const

/**
 * Reads the colors of a button and the colors of the roles and system color it should take.
 *
 * @param button - A button of the page.
 * @returns Its colors, those of the roles of disabled controls and that of `GrayText`.
 */
function readColors(button: Locator) {
  return button.evaluate((element) => {
    const probe = (property: 'color', value: string, adjust = false) => {
      const span = document.createElement('span')
      if (adjust) span.style.forcedColorAdjust = 'none'
      span.style[property] = value
      document.body.append(span)
      const color = getComputedStyle(span).color
      span.remove()
      return color
    }
    const style = getComputedStyle(element)
    return {
      color: style.color,
      background: style.backgroundColor,
      border: style.borderTopColor,
      underline: style.textDecorationColor,
      roles: {
        surface: probe('color', 'var(--dbf-color-role-surface-disabled)'),
        border: probe('color', 'var(--dbf-color-role-border-disabled)'),
        words: probe('color', 'var(--dbf-color-role-text-disabled)'),
      },
      grayText: probe('color', 'GrayText', true),
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode, a button that is not available is gray and stays so under a pointer`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/button')
    // The example of the reason stands outside an inert stage, so that a pointer can reach it.
    const primary = page.locator('main .button[aria-describedby="button-grund-beispiel"]')
    const before = await readColors(primary)
    expect(before.background, 'surface of the primary button').toBe(before.roles.surface)
    expect(before.border, 'frame of the primary button').toBe(before.roles.border)
    expect(before.color, 'words of the primary button').toBe(before.roles.words)
    await primary.hover()
    const hovered = await readColors(primary)
    expect(hovered.background, 'surface under a pointer').toBe(before.background)
    expect(hovered.color, 'words under a pointer').toBe(before.color)
    for (const variant of VARIANTS.slice(1)) {
      const colors = await readColors(page.locator(`main ${variant}[aria-disabled="true"]`).first())
      expect(colors.color, `words of ${variant}`).toBe(colors.roles.words)
      if (variant === '.button-secondary') expect(colors.border, `frame of ${variant}`).toBe(colors.roles.border)
      if (variant === '.button-quiet') expect(colors.underline, `underline of ${variant}`).toBe(colors.roles.words)
    }
  })

  test(`in a ${colorScheme} contrast theme, a button that is not available takes the system color for what is disabled`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    await page.goto('/komponenten/button')
    for (const variant of VARIANTS) {
      const colors = await readColors(page.locator(`main ${variant}[aria-disabled="true"]`).first())
      expect(colors.color, `words of ${variant}`).toBe(colors.grayText)
      if (variant !== '.button-quiet') expect(colors.border, `frame of ${variant}`).toBe(colors.grayText)
      else expect(colors.underline, `underline of ${variant}`).toBe(colors.grayText)
    }
    await context.close()
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const contrast of ['no-preference', 'more'] as const) {
    test(`in ${colorScheme} mode${contrast === 'more' ? ' with more contrast' : ''}, a button that is not available is readable on every surface and looks unlike one that people can use`, async ({
      page,
    }) => {
      // The page, both bands, an emphasis card and two notices.
      const surfaces = ['', 'band-calm', 'band-emphasis', 'card-emphasis', 'notice notice-info', 'notice notice-error']
      const button = (kind: string, state = '') => `<button type="button" class="${kind}"${state}>Beispiel</button>`
      const pairs = VARIANTS.map((variant) => variant.slice(1))
        .map((kind) => button(kind) + button(kind, ' aria-disabled="true"'))
        .join('')
      await page.emulateMedia({ colorScheme, contrast })
      await openWithStyles(page, surfaces.map((surface) => `<div class="${surface}">${pairs}</div>`).join(''))
      const seen = await page.locator('body > div').evaluateAll((elements) => {
        /** The surfaces below the words of an element, from the page up. */
        const layers = (element: Element | null): string[] =>
          element ? [...layers(element.parentElement), getComputedStyle(element).backgroundColor] : ['white']
        return elements.map((element) =>
          [...element.children].map((button) => ({
            fill: layers(button),
            words: [...layers(button), getComputedStyle(button).color],
            frame: [...layers(element), getComputedStyle(button).borderTopColor],
          })),
        )
      })
      const between = async (one: string[], other: string[]) =>
        ratio(luminance(await painted(page, one)), luminance(await painted(page, other)))
      for (const [index, buttons] of seen.entries()) {
        const where = surfaces[index] || 'the page'
        const [primary, primaryOff, secondary, secondaryOff, quiet, quietOff] = buttons
        for (const [name, off] of Object.entries({ primaryOff, secondaryOff, quietOff })) {
          expect(await between(off.words, off.fill), `words of ${name} on ${where}`).toBeGreaterThanOrEqual(5.5)
        }
        // The primary button loses its blue fill, the secondary one the strong gray of its frame.
        expect(await between(primary.fill, primaryOff.fill), `both fills on ${where}`).toBeGreaterThanOrEqual(3)
        expect(await between(secondary.frame, secondaryOff.frame), `both frames on ${where}`).toBeGreaterThanOrEqual(2)
        // Usually the words differ by their hue alone; with more contrast they are also quieter.
        const least = contrast === 'more' ? 1.3 : 1
        expect(await between(secondary.words, secondaryOff.words), `words of both on ${where}`).toBeGreaterThanOrEqual(least)
        expect(await between(quiet.words, quietOff.words), `quiet words on ${where}`).toBeGreaterThanOrEqual(least)
      }
    })
  }
}
