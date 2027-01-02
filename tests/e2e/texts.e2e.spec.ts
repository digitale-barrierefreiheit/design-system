/**
 * Texts for assistive technology that axe-core does not judge: their length, and whether captions
 * stay true in contrast themes and on paper.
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

for (const [mode, options] of [
  ['', {}],
  [' in a contrast theme', { forcedColors: 'active' }],
  [' with more contrast', { contrast: 'more' }],
] as const) {
  test(`captions stay short${mode}`, async ({ browser }) => {
    // A caption names what an example shows. Explanations belong in the text next to it, where
    // nobody hears them twice (Review 1 rework). In a contrast theme a caption also says what the
    // theme leaves out (.example-in-contrast-theme), and where the device asks for more contrast what
    // looks different then (.example-with-more-contrast); it stays short there too (Review 1b).
    const context = await browser.newContext(options)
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

test('on paper no caption sends people to a key or a click', async ({ page }) => {
  // „Schreib mehr, und sie wird höher.“ or „siehst du ihn mit der Tabulatortaste“ is an invitation that
  // paper cannot keep: such a sentence stands in `.example-on-screen`, and the rest describes the example.
  const invitation = /Tabulatortaste|hineinklickst|(^|[.:!?] )(Probier|Schalte|Schreib|Klick|Drück)\b/
  let onScreens = 0
  for (const route of ROUTES) {
    await page.goto(route)
    for (const media of ['screen', 'print'] as const) {
      await page.emulateMedia({ media })
      const captions = await page
        .locator('figure > figcaption')
        .evaluateAll((elements) =>
          elements
            .filter((element) => element.checkVisibility())
            .map((element) => (element as HTMLElement).innerText.replace(/\s+/g, ' ').trim()),
        )
      const inviting = captions.filter((caption) => invitation.test(caption))
      if (media === 'screen') onScreens += inviting.length
      else expect(inviting, `${route}: invitations on paper`).toEqual([])
    }
  }
  expect(onScreens).toBeGreaterThan(8)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme every logo has the version for its surface`, async ({ browser }) => {
    // The dark logo was made for dark surfaces; in a light contrast theme the emphasis band behind it
    // turned white, the light grey of the ring vanished and the caption's contrast values were
    // false (Review 1b). A stage whose surface belongs to the example keeps its colors, everywhere else
    // the logo follows the theme. App symbols and profile pictures bring their own ground, which no theme changes.
    const context = await browser.newContext({ forcedColors: 'active', colorScheme })
    const page = await context.newPage()
    let kept = 0
    let following = 0
    for (const route of ROUTES) {
      await page.goto(route)
      const logos = await page
        .locator('.manual-logo img, figure .example-stage img[src*="/brand/logo/logo"]:is([src*="_dark."], [src*="_light."])')
        .evaluateAll((images) =>
          (images as HTMLImageElement[])
            .filter((image) => image.checkVisibility())
            .map((image) => ({
              src: image.getAttribute('src')!,
              version: /_(light|dark)\./.exec(image.currentSrc || image.src)?.[1],
              stage: getComputedStyle(image).forcedColorAdjust === 'none' && image.closest('.example-stage')!.className,
            })),
        )
      for (const { src, version, stage } of logos) {
        if (stage) {
          expect(version, `${route}: ${src}`).toBe(stage.includes('example-stage-light-mode') ? 'light' : 'dark')
          kept += 1
        } else {
          expect(version, `${route}: ${src}`).toBe(colorScheme)
          following += 1
        }
      }
    }
    expect(kept, 'logos on a surface that stays').toBeGreaterThan(0)
    expect(following, 'logos that follow the theme').toBeGreaterThan(ROUTES.length)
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

// In two halves, because reading the whole accessibility tree of every page takes long.
for (const half of [0, 1]) {
  test(`names carry no markup, half ${half + 1} of the pages`, async ({ page }) => {
    // The build names regions after headings and labels cells after header cells. Raw Markdown such
    // as `{#anchor}`, tags, entities or soft hyphens in a name are read aloud or keep voice control
    // from matching it (Review 1b). The names are read where assistive technology reads them.
    const client = await page.context().newCDPSession(page)
    const roles = [
      ...['region', 'link', 'button', 'heading', 'table', 'columnheader', 'figure', 'image', 'navigation'],
      'DisclosureTriangle',
    ]
    // What people name to voice control also goes without the word joiner, which keeps „E-Mail“ whole
    // in running text: it can neither be seen nor said.
    const spoken = ['link', 'button', 'checkbox', 'radio', 'textbox']
    let checked = 0
    for (const route of ROUTES.filter((_, index) => index % 2 === half)) {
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
}
