/**
 * Accessibility of every page of the manual in light and dark mode, on a wide and on the
 * narrowest supported screen: axe-core with the WCAG 2.2 A/AA rules, best practices and the AAA
 * contrast rule, no horizontal scrolling at 320 CSS px (1.4.10), exactly one main heading and one
 * main landmark, the German page language, and scrolling table regions that are named, reachable
 * with the keyboard and not nested. With the text spacing of 1.4.12, nothing scrolls
 * sideways at 320 CSS px and no button cuts off its text.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { ROUTES } from './routes'

/** Screen widths: wide and the narrowest supported (400 % zoom of 1280 px). */
const WIDTHS = [1440, 320]

for (const route of ROUTES) {
  for (const colorScheme of ['light', 'dark'] as const) {
    for (const width of WIDTHS) {
      test(`${route} in ${colorScheme} mode at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.emulateMedia({ colorScheme })
        await page.goto(route)
        await page.evaluate(() => document.fonts.ready)

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .options({ rules: { 'color-contrast-enhanced': { enabled: true } } })
          .analyze()
        expect(
          results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
        ).toEqual([])

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(overflow, 'horizontal scrolling').toBeLessThanOrEqual(0)

        // Type specimens are hidden from assistive technology (aria-hidden) and described in text,
        // so their headings do not enter the outline.
        await expect(page.locator('h1:not([aria-hidden="true"] h1)')).toHaveCount(1)
        await expect(page.locator('main')).toHaveCount(1)
        await expect(page.locator('html')).toHaveAttribute('lang', 'de-DE')

        // A table region that scrolls is a named region in the tab order; one with nothing to
        // scroll is neither, so that keyboard users meet no empty stops (Layout.vue). None sits
        // inside another (the build wraps each table; a second wrapper in Markdown was redundant).
        await expect(page.locator('.table-scroll .table-scroll')).toHaveCount(0)
        await expect
          .poll(() =>
            page.locator('.table-scroll').evaluateAll((regions) =>
              regions
                .filter((region) => {
                  const scrolls = region.scrollWidth > region.clientWidth + 1
                  const marked =
                    region.getAttribute('role') === 'region' &&
                    region.getAttribute('tabindex') === '0' &&
                    !!region.getAttribute('aria-label')
                  const unmarked = !['role', 'tabindex', 'aria-label'].some((name) => region.hasAttribute(name))
                  return scrolls ? !marked : !unmarked
                })
                .map((region) => (region as HTMLElement).dataset.regionName ?? region.getAttribute('aria-label')),
            ),
          )
          .toEqual([])
      })
    }
  }
}

/** Text spacing of WCAG 1.4.12, applied by users with their own style sheets. */
const TEXT_SPACING = `* {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
p { margin-bottom: 2em !important; }`

for (const route of ROUTES) {
  test(`${route} keeps its content with text spacing at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 })
    await page.goto(route)
    await page.addStyleTag({ content: TEXT_SPACING })
    await page.evaluate(() => document.fonts.ready)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, 'horizontal scrolling (1.4.10, 1.4.12)').toBeLessThanOrEqual(0)

    // Buttons and calls to action must not cut off or spill their text.
    const spilled = await page.evaluate(() =>
      [...document.querySelectorAll('.button, .button-secondary, .button-quiet, .call-to-action')]
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .map((element) => element.textContent?.trim()),
    )
    expect(spilled, 'buttons with cut-off text').toEqual([])
  })
}
