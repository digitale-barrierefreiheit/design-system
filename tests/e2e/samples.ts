/**
 * The code samples of the manual, for tests that run them as the pages print them.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, type Page, type Route } from '@playwright/test'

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
 * Reads what the stages of a page hold, each with these attributes behind its class.
 */
function stages(page: string, attributes: string): string[] {
  const source = readFileSync(new URL(`../../docs/${page}.md`, import.meta.url), 'utf8')
  const pattern = new RegExp(`<div class="example-stage"${attributes}>(.*?)</div><figcaption`, 'g')
  return [...source.matchAll(pattern)].map((match) => match[1])
}

/**
 * Reads the pictures of a page from its Markdown: the examples that nobody can use, as the HTML of the
 * component in them. A test that uses one like the real thing sees what the page shows.
 *
 * @param page - Name of the page below docs/, without `.md`, e.g. „komponenten/data-table“.
 * @returns The content of each stage that is inert, in their order.
 */
export const pictures = (page: string): string[] => stages(page, ' inert')

/**
 * Reads the examples of a page that people can use from its Markdown, as the HTML in them.
 *
 * @param page - Name of the page below docs/, without `.md`, e.g. „komponenten/tree“.
 * @returns The content of each stage that is not inert, in their order.
 */
export const examples = (page: string): string[] => stages(page, '')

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
 * Waits until a page of a test is as people get it. Its words stand in their own typefaces then: a place that
 * a test measures earlier is another one once they are there. And its scripts know how large its parts are:
 * browsers tell them just before they paint, on a busy device long after they call the page loaded.
 *
 * @param page - The page, after it has loaded.
 */
export async function untilReady(page: Page): Promise<void> {
  // It asks again and again, because `document.fonts.ready` never answers in Firefox without JavaScript.
  const state = () => {
    // A browser fetches a font only when it places words that need it.
    document.body.getBoundingClientRect()
    return document.fonts.status
  }
  await expect.poll(() => page.evaluate(state), 'fonts of the page').toBe('loaded')
  await page.evaluate(
    () =>
      matchMedia('(scripting: none)').matches ||
      // Browsers tell about places after they have told about sizes. One more observer of sizes would
      // change when Safari reports a loop of them.
      new Promise<void>((resolve) => {
        new IntersectionObserver((_, observer) => {
          observer.disconnect()
          resolve()
        }).observe(document.body)
      }),
  )
}

/**
 * Waits until the scripts of a page of the manual have run once (`onMounted()` in Layout.vue). On a busy
 * device that is long after the browser calls the page loaded. Until then CSS alone shows that a navigation
 * is open, and programs that check a page, such as axe, take its entries for hidden. An editor fetches its
 * library before it takes the place of its text area.
 *
 * @param page - A page of the manual with its scripts, after it has loaded.
 */
export async function untilScriptsHaveRun(page: Page): Promise<void> {
  await page.locator('html[data-code-copy]').waitFor({ state: 'attached' })
  await expect(page.locator('main .rich-text-editor:not([data-has-script])')).toHaveCount(0)
}

/** For the body of a page of a test: its `<main>` scrolls and not the page itself, as in the frame of an app. */
export const SCROLLING_MAIN =
  '<style>html, body { block-size: 100%; overflow: hidden } main { block-size: 100%; box-sizing: border-box; overflow: auto }</style>'

/**
 * Opens a page of a test's own, such as a sample of the manual, with the styles of the manual and no
 * script but its own, and waits until it is ready.
 *
 * @param page - The page.
 * @param body - HTML of its body.
 */
export async function openWithStyles(page: Page, body: string): Promise<void> {
  await page.goto('/')
  const styles = await page
    .locator('link[rel~="stylesheet"]')
    .evaluateAll((links) => links.map((link) => link.outerHTML).join(''))
  const answer = (route: Route) =>
    route.fulfill({
      contentType: 'text/html; charset=utf-8',
      body: `<!doctype html><html lang="de"><head>${styles}</head><body>${body}</body></html>`,
    })
  await page.route('**/page-of-a-test', answer)
  // Also with a query, such as the order in which a table is sorted.
  await page.route(/\/page-of-a-test\?/, answer)
  await page.goto('/page-of-a-test')
  await untilReady(page)
}
