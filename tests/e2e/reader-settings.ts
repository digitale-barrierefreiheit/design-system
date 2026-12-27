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
  await cdp.send('Page.setFontSizes', {
    fontSizes: { standard, fixed: Math.round((standard * 13) / 16) },
  })
}

/**
 * Gives a page of a test text of 200 % in every engine: in Chromium as readers do, in their settings. The other engines
 * let no test change these, so the page gets a style there, which media queries in rem do not follow.
 *
 * @param page - The page, before it opens what it shows.
 * @returns What the body of the page has to hold for that, nothing in Chromium.
 */
export async function withLargeText(page: Page): Promise<string> {
  if (page.context().browser()?.browserType().name() !== 'chromium')
    return '<style>html { font-size: 200% !important }</style>'
  await setTextSize(page, 32)
  return ''
}
