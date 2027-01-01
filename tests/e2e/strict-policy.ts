/**
 * The sample pages on a website that allows its pages nothing but files from its own server, as many do to keep foreign
 * scripts out (`Content-Security-Policy`; docs/layouts/website.md, „Nur eigene Dateien“): they keep their looks, their
 * symbols and their scripts, because our HTML holds none of either.
 *
 * For the tests in every engine.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { openSample, WIDE } from './frame'

/** What such a website sends with every page; pictures inside a style sheet have to be named besides. */
const policyOf = (pictures: string): string =>
  [
    `default-src 'none'`,
    `script-src 'self'`,
    `style-src 'self'`,
    `img-src ${pictures}`,
    `font-src 'self'`,
    `connect-src 'self'`,
    `form-action 'self'`,
    `base-uri 'none'`,
  ].join('; ')

/** What a page has asked for and has not got, in the words of the browser. */
type Refusal = { directive: string; what: string }

/**
 * Checks that nothing on these pages breaks where a website allows files from its own server only. What a page of the
 * manual says that people have to do themselves is all that is left: a `style` attribute that some examples show.
 *
 * @param page - The page, in any engine.
 * @param paths - Addresses of sample pages; the first one has the switch for light and dark mode.
 */
export async function checkStrictPolicy(page: Page, paths: string[]): Promise<void> {
  let pictures = `'self' data:`
  await page.addInitScript(() => {
    const refusals: Refusal[] = ((window as any).refusals = [])
    document.addEventListener('securitypolicyviolation', (event) => {
      refusals.push({ directive: event.effectiveDirective, what: event.blockedURI })
    })
  })
  await page.route('**/muster/**', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue()
    const response = await route.fetch()
    const headers = { ...response.headers(), 'content-security-policy': policyOf(pictures) }
    await route.fulfill({ response, headers })
  })
  const refusals = async (path: string) => {
    await openSample(page, path)
    // Browsers report on a page after they have painted it.
    await page.waitForTimeout(50)
    return page.evaluate(() => (window as any).refusals as Refusal[])
  }

  await page.setViewportSize(WIDE)
  let withStyle = 0
  for (const path of paths) {
    const found = await refusals(path)
    const styles = await page.locator('main [style]').count()
    expect(await page.locator('[style]').count(), `${path}: styles outside its content`).toBe(
      styles,
    )
    expect(found.length, `${path}: ${JSON.stringify(found)}`).toBe(styles)
    for (const { directive, what } of found)
      expect([directive.replace('-attr', ''), what], path).toEqual(['style-src', 'inline'])
    if (styles) withStyle += 1
  }
  expect(withStyle, 'pages with a `style` attribute, as the manual says').toBeLessThanOrEqual(4)

  // The scripts run: whoever has chosen the dark mode has it on the next page, too, from the first moment on.
  await openSample(page, paths[0])
  const dark = page.locator('.color-scheme-switch input[value="dark"]')
  await dark.filter({ visible: true }).check()
  await openSample(page, paths[0])
  const html = page.locator('html')
  await expect(html).toHaveAttribute('data-dbf-color-scheme', 'dark')
  await page.evaluate(() => localStorage.clear())

  // Without `data:` the browser would drop our symbols, so the manual asks for it.
  pictures = `'self'`
  const symbols = await refusals(paths[0])
  expect(symbols.length, 'symbols without `data:`').toBeGreaterThan(0)
  for (const { directive, what } of symbols)
    expect([directive, what.slice(0, 4)]).toEqual(['img-src', 'data'])
}
