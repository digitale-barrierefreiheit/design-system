/**
 * Symbols (docs/marke/symbole.md) in the built manual: names for assistive technology, the colors of
 * contrast themes, the reading direction, edges without a line, and a compiled stylesheet without dropped
 * rules.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import { checkSymbolEdges } from './symbol-edges'

/** Folder of the built stylesheets. */
const ASSETS = fileURLToPath(new URL('../../docs/.vitepress/dist/assets/', import.meta.url))

test('the compiled stylesheet has no selectors that browsers drop', () => {
  for (const file of readdirSync(ASSETS).filter((name) => name.endsWith('.css'))) {
    const css = readFileSync(ASSETS + file, 'utf8')
    // A nested context selector (`:any-link &`, `rtl:`) applied to ::before or ::after compiles to
    // an empty :is() or :where(), and a pseudo-class after a pseudo-element is invalid.
    expect(css, file).not.toMatch(/:(is|where)\(\)/)
    expect(css, file).not.toMatch(/::?(before|after):(?!:)[a-z-]+/)
  }
})

test('a button with a symbol only is named by its hidden text; other symbols stay silent', async ({ page }) => {
  await page.goto('/marke/symbole')
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  type AXNode = { role?: { value?: string }; name?: { value?: string }; ignored?: boolean }
  const buttons = (nodes as AXNode[]).filter((node) => node.role?.value === 'button').map((node) => node.name?.value)
  expect(buttons).toContain('Schließen')
  // The symbols in the tables stand next to their words and are hidden: the only images of the
  // page are the logo and the four construction drawings, all of them named.
  const images = (nodes as AXNode[]).filter((node) => node.role?.value === 'image' && !node.ignored)
  expect(images.every((node) => node.name?.value)).toBe(true)
  expect(images.filter((node) => node.name?.value?.includes('auf dem Raster'))).toHaveLength(4)
  expect(images).toHaveLength(5)
  // Drawn: every symbol has a shape and a size.
  const drawn = await page.locator('.icon').evaluateAll((icons) =>
    icons.map((icon) => {
      const style = getComputedStyle(icon)
      return style.maskImage.startsWith('url(') && icon.getBoundingClientRect().width >= 16
    }),
  )
  expect(drawn.length).toBeGreaterThan(25)
  expect(drawn.every(Boolean)).toBe(true)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme symbols take the color of their words`, async ({ browser }) => {
    const context = await browser.newContext({ forcedColors: 'active', colorScheme })
    const page = await context.newPage()
    await page.goto('/marke/symbole')
    const pairs = await page.evaluate(() => {
      const pick = (selector: string, pseudo?: string) => {
        const element = document.querySelector(selector)!
        const symbol = getComputedStyle(element, pseudo ?? null).backgroundColor
        const words = getComputedStyle(pseudo ? element : element.parentElement!).color
        return { selector, symbol, words }
      }
      return [
        pick('.notice .file-link-details', '::after'),
        pick('.button-secondary .icon'),
        pick('.call-to-action', '::after'),
        pick('.notice-label', '::before'),
        pick('tbody .icon'),
      ]
    })
    for (const { selector, symbol, words } of pairs) expect(symbol, selector).toBe(words)
    await context.close()
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme the dashed square of a construction drawing stands out from the grid lines below it by its width too`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ forcedColors: 'active', colorScheme })
    const page = await context.newPage()
    await page.goto('/marke/symbole')
    const drawings = await page.locator('main .construction-drawing svg').evaluateAll((all) =>
      all.map((drawing) => {
        const line = (selector: string) => {
          const style = getComputedStyle(drawing.querySelector(selector)!)
          const dashes = style.strokeDasharray.split(',').map(parseFloat)
          return { color: style.stroke, width: parseFloat(style.strokeWidth), dashes }
        }
        return {
          grid: line('.construction-drawing-grid'),
          square: line('rect.construction-drawing-keyline'),
        }
      }),
    )
    expect(drawings).toHaveLength(4)
    for (const { grid, square } of drawings) {
      expect(square.color).not.toBe(grid.color)
      expect(square.width).toBeGreaterThanOrEqual(3 * grid.width)
      // Dashes, not dots: longer than the line is wide, and so are the gaps between them.
      for (const length of square.dashes) expect(length).toBeGreaterThan(1.5 * square.width)
    }
    await context.close()
  })
}

test('a symbol behind words is painted without a line at its edges, wherever it stands', ({ browser, baseURL }) =>
  checkSymbolEdges(browser, baseURL))

test('symbols that point the way mirror in right-to-left text', async ({ page }) => {
  // Without motion: the arrow of the call to action would otherwise turn in a transition.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/marke/symbole')
  const scales = await page.evaluate(() => {
    const scaleOf = (element: Element, pseudo?: string) => getComputedStyle(element, pseudo ?? null).scale
    const cta = document.querySelector('main .call-to-action')!
    const forward = document.querySelector('tbody .icon-forward')!
    const close = document.querySelector('tbody .icon-close')!
    const before = [scaleOf(cta, '::after'), scaleOf(forward), scaleOf(close)]
    document.querySelector('main')!.setAttribute('dir', 'rtl')
    return { before, after: [scaleOf(cta, '::after'), scaleOf(forward), scaleOf(close)] }
  })
  expect(scales.before).toEqual(['1', '1', 'none'])
  expect(scales.after).toEqual(['-1 1', '-1 1', 'none'])
})
