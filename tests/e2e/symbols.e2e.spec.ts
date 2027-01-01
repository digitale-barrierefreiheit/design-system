/**
 * Symbols (docs/marke/symbole.md) in the built manual: names for assistive technology, the colors of
 * contrast themes, the reading direction, edges without a line, drawings without a hole, buttons that show only a
 * symbol as circles, the letter for bold in the language of the page, and a compiled stylesheet without
 * dropped rules.
 *
 * @module
 */
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import { boldLetters, checkBoldLetter } from './bold-letter'
import { setTextSize } from './reader-settings'
import { checkSymbolEdges } from './symbol-edges'

/** Folder of the built stylesheets. */
const ASSETS = fileURLToPath(new URL('../../docs/.vitepress/dist/assets/', import.meta.url))

/** Folder of the drawings of all symbols. */
const DRAWINGS = fileURLToPath(new URL('../../packages/icons/svg/', import.meta.url))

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
  // page are the logo and the eight construction drawings, all of them named.
  const images = (nodes as AXNode[]).filter((node) => node.role?.value === 'image' && !node.ignored)
  expect(images.every((node) => node.name?.value)).toBe(true)
  expect(images.filter((node) => node.name?.value?.includes('auf dem Raster'))).toHaveLength(8)
  expect(images).toHaveLength(9)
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

for (const [width, textSize] of [
  [1280, 16],
  [1280, 32],
  [390, 32],
] as const) {
  test(`a button or a link that shows only a symbol is a circle, in both looks, at ${width} px and ${textSize} px text`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    // Pages that show them, among them the cross of a dialog.
    for (const route of ['/marke/symbole', '/komponenten/button', '/komponenten/dialog', '/komponenten/tooltip']) {
      await page.goto(route)
      await setTextSize(page, textSize)
      const shapes = await page.evaluate(() => {
        // In a Toolbar one keeps the shape of the actions beside it (toolbar.e2e.spec.ts).
        const all = document.querySelectorAll('main :is(.button, .button-secondary, .button-quiet):not(.toolbar *)')
        const alone = [...all].filter((button) => {
          const seen = button.cloneNode(true) as Element
          for (const hidden of seen.querySelectorAll('.visually-hidden')) hidden.remove()
          return !seen.textContent!.trim()
        })
        return ['', 'button-secondary'].flatMap((look) =>
          alone.map((button) => {
            // No page shows one with a frame, which the interface for Vue offers.
            if (look && !button.matches('.dialog-close')) button.classList.replace('button-quiet', look)
            const { width, height } = button.getBoundingClientRect()
            const style = getComputedStyle(button)
            const corners = [
              style.borderTopLeftRadius,
              style.borderTopRightRadius,
              style.borderBottomRightRadius,
              style.borderBottomLeftRadius,
            ].map((radius) => Math.min(parseFloat(radius), height / 2))
            return { name: `${button.textContent!.trim()} ${look}`, width, height, corners }
          }),
        )
      })
      expect(shapes.length, route).toBeGreaterThan(0)
      for (const { name, width, height, corners } of shapes) {
        expect(width, `${route}: ${name}, as wide as it is high`).toBeCloseTo(height, 1)
        for (const corner of corners) expect(corner, `${route}: ${name}, round everywhere`).toBeCloseTo(height / 2, 1)
      }
    }
  })
}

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
    expect(drawings).toHaveLength(8)
    for (const { grid, square } of drawings) {
      expect(square.color).not.toBe(grid.color)
      expect(square.width).toBeGreaterThanOrEqual(3 * grid.width)
      // Dashes, not dots: longer than the line is wide, and so are the gaps between them.
      for (const length of square.dashes) expect(length).toBeGreaterThan(1.5 * square.width)
    }
    await context.close()
  })
}

test('the symbol for bold is an F in German and a B in every other language', async ({ page }) => {
  await checkBoldLetter(page)
  await page.goto('/marke/symbole')
  // In the list of all symbols, and in the picture of a bar in both languages.
  expect(await boldLetters(page)).toEqual(['F', 'F', 'B'])
})

test('a symbol behind words is painted without a line at its edges, wherever it stands', ({ browser, baseURL }) =>
  checkSymbolEdges(browser, baseURL))

test('no symbol has a hole that nobody has drawn', async ({ page }) => {
  // Browsers leave the middle of a circle free whose radius is smaller than half of its line. On a
  // button such a dot only looks pale, and the hole shows as soon as somebody enlarges the page.
  const drawings = readdirSync(DRAWINGS).map((file) => [file, readFileSync(DRAWINGS + file, 'utf8')])
  expect(drawings.length).toBeGreaterThan(40)
  await page.goto('/marke/symbole')
  const enclosed = await page.evaluate(async (drawings) => {
    /** Side of a picture: 20 px for each unit of the grid. */
    const side = 480
    const found: Record<string, number[]> = {}
    for (const [name, svg] of drawings) {
      const image = new Image()
      const sized = svg.replace('<svg ', `<svg width="${side}" height="${side}" `).replaceAll('currentColor', 'black')
      image.src = `data:image/svg+xml,${encodeURIComponent(sized)}`
      await image.decode()
      const context = Object.assign(document.createElement('canvas'), { width: side, height: side }).getContext('2d')!
      context.drawImage(image, 0, 0)
      const { data } = context.getImageData(0, 0, side, side)
      const isFree = Array.from({ length: side * side }, (_, index) => data[index * 4 + 3] < 128)
      found[name] = []
      for (let start = isFree.indexOf(true); start >= 0; start = isFree.indexOf(true, start)) {
        // Everything free around this point, in square units; what reaches the edge lies outside.
        let [area, isOutside] = [0, false]
        const points = [start]
        isFree[start] = false
        while (points.length) {
          const point = points.pop()!
          const [x, y] = [point % side, Math.floor(point / side)]
          area += 1 / 400
          if (!x || !y || x === side - 1 || y === side - 1) isOutside = true
          for (const [next, isInside] of [[point - 1, x > 0], [point + 1, x < side - 1], [point - side, y > 0], [point + side, y < side - 1]] as const) {
            if (!isInside || !isFree[next]) continue
            isFree[next] = false
            points.push(next)
          }
        }
        if (!isOutside) found[name].push(area)
      }
    }
    return found
  }, drawings)
  // The test sees what a symbol encloses: the frame of the calendar and its two rows.
  expect(enclosed['date.svg']).toHaveLength(2)
  // The smallest area that somebody has drawn is that in the letters „AD“, 1.9 square units.
  const holes = Object.entries(enclosed).filter(([, areas]) => areas.some((area) => area > 0.02 && area < 1.5))
  expect(holes).toEqual([])
})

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
