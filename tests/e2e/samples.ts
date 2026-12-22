/**
 * The code samples of the manual, for tests that run them as the pages print them.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'

/**
 * Reads the samples of one language from the Markdown of a page, in their order.
 *
 * @param page - Name of the page below docs/, without `.md`, e.g. „komponenten/text-area“.
 * @param language - Language of the code block, e.g. „js“ or „html“.
 */
export function samples(page: string, language: string): string[] {
  const source = readFileSync(new URL(`../../docs/${page}.md`, import.meta.url), 'utf8')
  return [...source.matchAll(new RegExp(`^\`\`\`${language}\\n([\\s\\S]*?)\\n\`\`\`$`, 'gm'))].map(
    (match) => match[1],
  )
}

/**
 * Keeps the manual's own scripts from loading, so that a page stays as the server sends it, with its
 * styles, and a test can add the script of a sample alone.
 *
 * @param page - The page, before it opens an address.
 */
export async function withoutManualScripts(page: Page): Promise<void> {
  await page.route(/\/assets\/.*\.js(\?.*)?$/, (route) => route.abort())
}

/**
 * Opens a page of a test's own, such as a sample of the manual, with the styles of the manual and no
 * script but its own.
 *
 * @param page - The page.
 * @param body - HTML of its body.
 */
export async function openWithStyles(page: Page, body: string): Promise<void> {
  await page.goto('/')
  const styles = await page
    .locator('link[rel~="stylesheet"]')
    .evaluateAll((links) => links.map((link) => link.outerHTML).join(''))
  await page.route('**/page-of-a-test', (route) =>
    route.fulfill({
      contentType: 'text/html; charset=utf-8',
      body: `<!doctype html><html lang="de"><head>${styles}</head><body>${body}</body></html>`,
    }),
  )
  await page.goto('/page-of-a-test')
}
