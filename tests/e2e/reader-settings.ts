/**
 * Settings that readers make in their browser and that tests apply: the text spacing of WCAG
 * 1.4.12 and a larger text size (1.4.4).
 *
 * @module
 */
import type { Page } from '@playwright/test'

/** The text spacing of WCAG 1.4.12, as a reader's style sheet sets it. */
export const TEXT_SPACING = `* {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
p { margin-bottom: 2em !important; }`

/**
 * Sets the browser's text size, as a reader does in the settings (Chrome DevTools Protocol,
 * `Page.setFontSizes`), so that media queries in rem follow it too.
 *
 * @param page - The page whose browser gets the setting.
 * @param standard - Size of proportional text in px; 16 is the default, 32 is 200 %.
 */
export async function setTextSize(page: Page, standard: number): Promise<void> {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Page.setFontSizes', { fontSizes: { standard, fixed: (standard * 13) / 16 } })
}
