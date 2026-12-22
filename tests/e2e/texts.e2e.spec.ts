/**
 * Texts for assistive technology that axe-core does not judge: their length, and whether captions
 * stay true in contrast themes.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

/** Longest alternative text: screen readers cannot pause inside one, and social media cut longer ones. */
const MAX_ALTERNATIVE_TEXT = 80

test('alternative texts stay short', async ({ page }) => {
  // Images, inline drawings and symbols that speak for themselves get a short name. A longer
  // description belongs in the caption, where everybody can read it (Review 1).
  let checked = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const names = await page
      .locator('img[alt]:not([alt=""]), [role="img"][aria-label]')
      .evaluateAll((elements) =>
        elements.map((element) =>
          (element.getAttribute('alt') ?? element.getAttribute('aria-label') ?? '').replace(/\s+/g, ' ').trim(),
        ),
      )
    for (const name of names) {
      expect(name.length, `${route}: "${name}" is longer than ${MAX_ALTERNATIVE_TEXT} characters`).toBeLessThanOrEqual(
        MAX_ALTERNATIVE_TEXT,
      )
    }
    checked += names.length
  }
  expect(checked).toBeGreaterThan(0)
})

/** Longest caption: Firefox and Safari read a caption again as the name of its figure. */
const MAX_CAPTION = 150

for (const forcedColors of ['none', 'active'] as const) {
  test(`captions stay short${forcedColors === 'active' ? ' in a contrast theme' : ''}`, async ({ browser }) => {
    // A caption names what an example shows. Explanations belong in the text next to it, where
    // nobody hears them twice (Review 1 rework). In a contrast theme a caption also says what the
    // theme leaves out (.example-in-contrast-theme), and it stays short there too (Review 1b).
    const context = await browser.newContext({ forcedColors })
    const page = await context.newPage()
    let checked = 0
    for (const route of ROUTES) {
      await page.goto(route)
      const captions = await page
        .locator('figure > figcaption')
        .evaluateAll((elements) =>
          elements.map((element) => (element as HTMLElement).innerText.replace(/\s+/g, ' ').trim()),
        )
      for (const caption of captions) {
        expect(caption.length, `${route}: "${caption}" is longer than ${MAX_CAPTION} characters`).toBeLessThanOrEqual(
          MAX_CAPTION,
        )
      }
      checked += captions.length
    }
    expect(checked).toBeGreaterThan(0)
    await context.close()
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme every dark logo keeps the surface its caption names`, async ({
    browser,
  }) => {
    // The dark logo was made for dark surfaces; in a light contrast theme the emphasis band behind it
    // turned white, the light grey of the ring vanished and the caption's contrast values were
    // false (Review 1b). A stage whose surface belongs to the example keeps its colors. App
    // symbols and profile pictures bring their own dark ground, which no theme changes.
    const context = await browser.newContext({ forcedColors: 'active', colorScheme })
    const page = await context.newPage()
    let checked = 0
    for (const route of ROUTES) {
      await page.goto(route)
      const loose = await page
        .locator('figure .example-stage img[src*="_dark."]:not([src*="app-icon"]):not([src*="avatar"])')
        .evaluateAll((images) =>
          images
            .filter((image) => (image as HTMLImageElement).checkVisibility())
            .map((image) => ({ src: image.getAttribute('src'), adjust: getComputedStyle(image).forcedColorAdjust })),
        )
      for (const { src, adjust } of loose) expect(adjust, `${route}: ${src}`).toBe('none')
      checked += loose.length
    }
    expect(checked).toBeGreaterThan(0)
    await context.close()
  })
}

test('tables have no empty rows', async ({ page }) => {
  // A line right below a Markdown table, such as an attribute block without a blank line before
  // it, becomes an extra row of empty cells, which screen readers announce (Review 1 rework).
  for (const route of ROUTES) {
    await page.goto(route)
    const empty = await page
      .locator('main tr')
      .evaluateAll((rows) => rows.filter((row) => !row.textContent?.trim() && !row.querySelector('img, svg, .icon')).length)
    expect(empty, `${route}: empty table rows`).toBe(0)
  }
})

test('names carry no markup', async ({ page }) => {
  // The build names regions after headings and labels cells after header cells. Raw Markdown such
  // as `{#anchor}`, tags, entities or soft hyphens in a name are read aloud or keep voice control
  // from matching it (Review 1b). The names are read where assistive technology reads them.
  const client = await page.context().newCDPSession(page)
  const roles = ['region', 'link', 'button', 'heading', 'table', 'columnheader', 'figure', 'image', 'navigation']
  // What people name to voice control also goes without the word joiner, which keeps „E-Mail“ whole
  // in running text: it can neither be seen nor said.
  const spoken = ['link', 'button', 'checkbox', 'radio', 'textbox']
  let checked = 0
  for (const route of ROUTES) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const { nodes } = await client.send('Accessibility.getFullAXTree')
    const namesOf = (kinds: string[]) =>
      nodes
        .filter((node) => kinds.includes(String(node.role?.value)) && node.name?.value)
        .map((node) => String(node.name?.value))
    const names = namesOf(roles)
    for (const name of names) {
      expect(name, `${route}: "${name}"`).not.toMatch(/[{}\u00ad]|&(?:#\d+|#x[\da-f]+|[a-z]+);/i)
    }
    for (const name of namesOf(spoken)) expect(name, `${route}: "${name}"`).not.toContain('\u2060')
    checked += names.length
  }
  expect(checked).toBeGreaterThan(0)
})
