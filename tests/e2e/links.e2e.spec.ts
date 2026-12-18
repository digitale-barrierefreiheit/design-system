/**
 * Links (D-052): no link opens a new tab, and every link to another website is marked by the class
 * `link-external`, which draws the symbol "Externer Link", and by the hidden German text
 * " (externer Link)", also inside a link with an English title. The association's own websites
 * (digitale-barrierefreiheit.org and its subdomains) are not other websites. What screen readers
 * get is read from the browser's accessibility tree; what people see is read from the symbol's box,
 * which an inline link draws differently from a link laid out as flex or a call to action.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

/** Domain of the association. */
const OWN_DOMAIN = 'digitale-barrierefreiheit.org'

/** The hidden text at the end of every link to another website. */
const HIDDEN_TEXT = ' (externer Link)'

type AXNode = { role?: { value?: string }; name?: { value?: string }; ignored?: boolean }

for (const route of ROUTES) {
  test(`${route}: links to other websites are marked, and no link opens a new tab`, async ({ page }) => {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const links = await page.locator('a[href]').evaluateAll(
      (anchors, own) => {
        // The symbol every marked link must show, read from the symbol class itself.
        const probe = document.createElement('span')
        probe.className = 'icon icon-external'
        document.body.append(probe)
        const externalMask = getComputedStyle(probe).maskImage
        probe.remove()

        return anchors.map((anchor) => {
          const url = new URL((anchor as HTMLAnchorElement).href)
          const host = url.hostname
          const external =
            /^https?:$/.test(url.protocol) && host !== location.hostname && host !== own && !host.endsWith(`.${own}`)
          const hidden = anchor.querySelector(':scope > .visually-hidden')
          // The symbol: an inline box is as wide as its padding; a flex item or the symbol of a call
          // to action has a width and a height of its own. Both must draw "Externer Link".
          const after = getComputedStyle(anchor, '::after')
          const drawn =
            after.display !== 'none' &&
            after.maskImage === externalMask &&
            (after.display === 'inline'
              ? parseFloat(after.paddingInlineStart) > 0
              : parseFloat(after.width) > 0 && parseFloat(after.height) > 0)
          // A file on another website shows one symbol: the download symbol gives way.
          const details = anchor.querySelector('.file-link-details')
          const symbols = drawn ? 1 + (details && getComputedStyle(details, '::after').display !== 'none' ? 1 : 0) : 0
          return {
            href: anchor.getAttribute('href'),
            external,
            visible: anchor.checkVisibility(),
            marked: anchor.classList.contains('link-external'),
            hiddenText: hidden?.textContent ?? null,
            hiddenLang: hidden?.closest('[lang]')?.getAttribute('lang') ?? null,
            target: anchor.getAttribute('target'),
            symbols,
          }
        })
      },
      OWN_DOMAIN,
    )
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link.target ?? '_self', `target of ${link.href}`).toBe('_self')
      expect(link.marked, `class link-external of ${link.href}`).toBe(link.external)
      if (!link.external) continue
      expect(link.hiddenText, `hidden text of ${link.href}`).toBe(HIDDEN_TEXT)
      expect(link.hiddenLang, `language of the hidden text of ${link.href}`).toMatch(/^de\b/)
      if (link.visible) expect(link.symbols, `symbols shown by ${link.href}`).toBe(1)
    }

    // Screen readers: the name of every link to another website ends with the hidden text, once.
    const cdp = await page.context().newCDPSession(page)
    const { nodes } = await cdp.send('Accessibility.getFullAXTree')
    const names = (nodes as AXNode[])
      .filter((node) => node.role?.value === 'link' && !node.ignored)
      .map((node) => String(node.name?.value ?? ''))
      .filter((name) => name.includes('externer Link'))
    for (const name of names) {
      expect(name, `name of the link "${name}"`).toMatch(/\S \(externer Link\)$/)
      expect(name.split('externer Link'), `"externer Link" once in "${name}"`).toHaveLength(2)
    }
    expect(names, 'every visible link to another website in the accessibility tree').toHaveLength(
      links.filter((link) => link.external && link.visible).length,
    )
  })
}

test('the symbol of an external link stays with its last word and is left out on paper', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/marke/sprache')
  const links = page.locator('main a.link-external')
  expect(await links.count()).toBeGreaterThan(10)

  // The symbol is drawn on ::after: an inline box with a mask, never alone on a line of its own.
  const lonely = await links.evaluateAll((anchors) =>
    anchors.flatMap((anchor) => {
      const after = getComputedStyle(anchor, '::after')
      if (after.display !== 'inline' || after.maskImage === 'none') return [`${anchor.textContent}: no symbol`]
      const walker = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT)
      let lastText: Node | null = null
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.textContent?.trim() && !node.parentElement?.closest('.visually-hidden')) lastText = node
      }
      if (!lastText) return [`${anchor.textContent}: no visible text`]
      const range = document.createRange()
      range.selectNodeContents(lastText)
      const textLine = [...range.getClientRects()].at(-1)
      const linkLine = [...anchor.getClientRects()].at(-1)
      return textLine && linkLine && linkLine.top >= textLine.bottom - 1
        ? [`${anchor.textContent}: symbol alone on its line`]
        : []
    }),
  )
  expect(lonely).toEqual([])

  await page.emulateMedia({ media: 'print' })
  const printed = await links.first().evaluate((anchor) => getComputedStyle(anchor, '::after').display)
  expect(printed).toBe('none')
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme the symbol of an external link takes the color of its link`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ forcedColors: 'active', colorScheme })
    const page = await context.newPage()
    for (const route of ['/marke/sprache', '/komponenten/button']) {
      await page.goto(route)
      const colors = await page.locator('main a.link-external').evaluateAll((anchors) =>
        anchors.map((anchor) => ({
          text: anchor.textContent,
          link: getComputedStyle(anchor).color,
          symbol: getComputedStyle(anchor, '::after').backgroundColor,
        })),
      )
      expect(colors.length, route).toBeGreaterThan(0)
      for (const { text, link, symbol } of colors) expect(symbol, `${route}: ${text}`).toBe(link)
    }
    await context.close()
  })
}
