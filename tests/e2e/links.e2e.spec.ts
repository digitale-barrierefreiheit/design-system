/**
 * Links (D-052): no link opens a new tab, and every link to another website is marked by the class
 * `link-external`, which draws the symbol "Externer Link", and by the hidden German text
 * " (externer Link)", also inside a link with an English title. The association's own websites
 * (digitale-barrierefreiheit.org and its subdomains) are not other websites. What screen readers
 * get is read from the browser's accessibility tree; what people see is read from the symbol's box,
 * which an inline link draws differently from a link laid out as flex or a call to action. Links
 * that stand alone are in link lists, as targets of 44 × 44 CSS px with 8 px between them, also
 * with the reader's text settings; links and quiet buttons keep their underline under a pointer.
 * Links with one name lead to one target; links on the calm band and in notices change their
 * color under a pointer; a call to action to a file shows one symbol. A link into a protected
 * area (D-070) shows the lock and says „Anmeldung nötig“ in its hidden text; on another website it
 * shows "Externer Link" first and the lock after it, the only link with two symbols. A link in
 * running text shows its focus as a fill, in contrast themes as the outline of D-067; a link that
 * stands alone keeps the ring (D-073). A visited link in running text and in a link list takes the
 * washed-out twin of the link color, a call to action keeps its colors (D-066); since browsers show
 * no visited link to tests, its rules are copied onto an attribute (`standInForVisited`).
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'

/** Domain of the association. */
const OWN_DOMAIN = 'digitale-barrierefreiheit.org'

/** The hidden text at the end of every link to another website. */
const HIDDEN_TEXT = ' (externer Link)'

/** The hidden text of a link into a protected area on another website. */
const HIDDEN_TEXT_PROTECTED = ' (externer Link, Anmeldung nötig)'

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
        probe.className = 'icon icon-protected'
        const protectedMask = getComputedStyle(probe).maskImage
        probe.remove()

        return anchors.map((anchor) => {
          const url = new URL((anchor as HTMLAnchorElement).href)
          const host = url.hostname
          const external =
            /^https?:$/.test(url.protocol) && host !== location.hostname && host !== own && !host.endsWith(`.${own}`)
          const hidden = anchor.querySelector(':scope > .visually-hidden')
          // The symbol: an inline box is as wide as its padding; a flex item or the symbol of a call
          // to action has a width and a height of its own. Both must draw "Externer Link", a link
          // into a protected area the lock after it, as a second layer of the same mask.
          const isProtected = anchor.classList.contains('link-protected')
          const after = getComputedStyle(anchor, '::after')
          const drawn =
            after.display !== 'none' &&
            after.maskImage === (isProtected ? `${externalMask}, ${protectedMask}` : externalMask) &&
            (after.display === 'inline'
              ? parseFloat(after.paddingInlineStart) > 0
              : parseFloat(after.width) > 0 && parseFloat(after.height) > 0)
          // A file on another website shows one symbol: the download symbol gives way.
          const details = anchor.querySelector('.file-link-details')
          const symbols = drawn
            ? (isProtected ? 2 : 1) + (details && getComputedStyle(details, '::after').display !== 'none' ? 1 : 0)
            : 0
          return {
            href: anchor.getAttribute('href'),
            external,
            isProtected,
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
      expect(link.hiddenText, `hidden text of ${link.href}`).toBe(link.isProtected ? HIDDEN_TEXT_PROTECTED : HIDDEN_TEXT)
      expect(link.hiddenLang, `language of the hidden text of ${link.href}`).toMatch(/^de\b/)
      if (link.visible) expect(link.symbols, `symbols shown by ${link.href}`).toBe(link.isProtected ? 2 : 1)
    }

    // Screen readers: the name of every link to another website ends with the hidden text, once.
    const cdp = await page.context().newCDPSession(page)
    const { nodes } = await cdp.send('Accessibility.getFullAXTree')
    const names = (nodes as AXNode[])
      .filter((node) => node.role?.value === 'link' && !node.ignored)
      .map((node) => String(node.name?.value ?? ''))
      .filter((name) => name.includes('externer Link'))
    for (const name of names) {
      expect(name, `name of the link "${name}"`).toMatch(/\S \(externer Link(, Anmeldung nötig)?\)$/)
      expect(name.split('externer Link'), `"externer Link" once in "${name}"`).toHaveLength(2)
    }
    expect(names, 'every visible link to another website in the accessibility tree').toHaveLength(
      links.filter((link) => link.external && link.visible).length,
    )
  })
}

test('a link into a protected area shows the lock last, says so in its name, and a call to action keeps its label clear of the symbols', async ({
  page,
}) => {
  let seen = 0
  for (const route of ROUTES) {
    await page.goto(route)
    if ((await page.locator('main a.link-protected').count()) === 0) continue
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      const links = await page.locator('main a.link-protected').evaluateAll((anchors) => {
        const probe = document.createElement('span')
        probe.className = 'icon icon-protected'
        document.body.append(probe)
        const lock = getComputedStyle(probe).maskImage
        probe.remove()
        return anchors.map((anchor) => {
          const after = getComputedStyle(anchor, '::after')
          const layers = after.maskImage.split(/,\s*(?=url\()/)
          const details = anchor.querySelector('.file-link-details')
          // On a call to action the symbols stand at the end, positioned: the visible words must
          // end before the first of them.
          let clear = true
          if (anchor.classList.contains('call-to-action')) {
            const box = anchor.getBoundingClientRect()
            const start = box.right - parseFloat(after.right) - parseFloat(after.width)
            const walker = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT)
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              if (!node.textContent?.trim() || node.parentElement?.closest('.visually-hidden')) continue
              const range = document.createRange()
              range.selectNodeContents(node)
              for (const rect of range.getClientRects()) if (rect.right > start) clear = false
            }
          }
          return {
            text: (anchor.textContent ?? '').trim(),
            external: anchor.classList.contains('link-external'),
            lockLast: layers.at(-1) === lock,
            layers: layers.length,
            hidden: anchor.querySelector(':scope > .visually-hidden')?.textContent ?? null,
            download: details ? getComputedStyle(details, '::after').display !== 'none' : false,
            clear,
          }
        })
      })
      for (const link of links) {
        const where = `${route} at ${width} px: „${link.text}“`
        expect(link.lockLast, `${where}: lock`).toBe(true)
        expect(link.layers, `${where}: symbols`).toBe(link.external ? 2 : 1)
        expect(link.hidden, `${where}: hidden text`).toBe(link.external ? HIDDEN_TEXT_PROTECTED : ' (Anmeldung nötig)')
        expect(link.download, `${where}: download symbol`).toBe(false)
        expect(link.clear, `${where}: words clear of the symbols`).toBe(true)
        seen += 1
      }
    }
  }
  expect(seen).toBeGreaterThan(3)
})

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

for (const { setting, width, textSize, spacing } of [
  { setting: 'at 320 px', width: 320, textSize: 16, spacing: false },
  { setting: 'at 320 px with text spacing', width: 320, textSize: 16, spacing: true },
  { setting: 'at 640 px with 200 % text', width: 640, textSize: 32, spacing: false },
  { setting: 'at 640 px with 200 % text and text spacing', width: 640, textSize: 32, spacing: true },
]) {
  test(`${setting}, links that stand alone are in link lists, as targets of 44 × 44 CSS px, 8 px apart`, async ({
    page,
  }) => {
    // Outside a sentence, WCAG 2.5.5 asks for targets of 44 × 44 CSS px; research/ux-psychology.md
    // asks for 8 px between neighbouring targets. The build gives .link-list to every Markdown
    // bullet list whose items are each one link; raw HTML sets it itself. In a list that mixes links
    // and text, no item may be a bare link (a11y-auditor, 2026-12-19). Measured where links wrap
    // most, and with the reader's settings of 1.4.4 and 1.4.12.
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    let links = 0
    for (const route of ROUTES) {
      await page.goto(route)
      if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
      await page.evaluate(() => document.fonts.ready)
      const lists = await page.locator('main :is(ul, ol)').evaluateAll((elements) =>
        elements.flatMap((list) => {
          if (list.closest('nav')) return []
          const marked = list.classList.contains('link-list')
          if (!marked && list.classList.length > 0) return []
          const items = [...list.children]
          const bare = items.map((item) => {
            const anchors = item.querySelectorAll(':scope > a')
            return item.children.length === 1 && anchors.length === 1 && item.textContent?.trim() === anchors[0].textContent?.trim()
          })
          const anchors = [...list.querySelectorAll(':scope > li > a')]
          const boxes = anchors.map((anchor) => anchor.getBoundingClientRect())
          const small = marked
            ? boxes.flatMap((box, index) =>
                box.width < 43.5 || box.height < 43.5
                  ? [`${anchors[index].textContent?.trim()}: ${box.width.toFixed(1)} × ${box.height.toFixed(1)}`]
                  : [],
              )
            : []
          const close = marked
            ? boxes.slice(1).flatMap((box, index) =>
                box.top - boxes[index].bottom < 7.5 ? [`${anchors[index + 1].textContent?.trim()}: ${(box.top - boxes[index].bottom).toFixed(1)}`] : [],
              )
            : []
          return [
            {
              text: list.textContent?.trim().slice(0, 60),
              ordered: list.tagName === 'OL',
              marked,
              linkOnly: items.length > 0 && bare.every(Boolean),
              bareItems: items.flatMap((item, index) => (bare[index] ? [item.textContent?.trim()] : [])),
              small,
              close,
              markers: getComputedStyle(list).listStyleType,
              links: marked ? anchors.length : 0,
            },
          ]
        }),
      )
      for (const list of lists) {
        if (!list.ordered) expect(list.marked, `${route}: is "${list.text}" a link list?`).toBe(list.linkOnly)
        if (!list.marked) {
          expect(list.bareItems, `${route}: links that stand alone in "${list.text}"`).toEqual([])
          continue
        }
        expect(list.small, `${route}: links smaller than a target in "${list.text}"`).toEqual([])
        expect(list.close, `${route}: targets closer than 8 px in "${list.text}"`).toEqual([])
        expect(list.markers, `${route}: markers of "${list.text}"`).toBe('disc')
        links += list.links
      }
    }
    expect(links).toBeGreaterThan(20)
  })
}

test('links and quiet buttons keep their underline under a pointer, where it grows thicker', async ({ page }) => {
  // The rule that all buttons share removes the line on hover; the hover of a quiet button sets it
  // again (brand-guardian, 2026-12-19). Thickness in rem: 1 and 2 px at the default text size.
  for (const { route, name, selector } of [
    { route: '/komponenten/link', name: 'a link in running text', selector: 'main .example-stage p > a[href="/marke/farben"]' },
    { route: '/komponenten/button', name: 'a quiet button', selector: 'main .example-stage .actions .button-quiet' },
    { route: '/komponenten/button', name: 'a quiet button on the emphasis band', selector: 'main .band-emphasis .button-quiet' },
    // White is the lightest color: on the emphasis band a link keeps it, and only its underline
    // shows the pointer (a11y-auditor, 2026-12-19).
    { route: '/marke/farben', name: 'a link on the emphasis band', selector: 'main .example-stage .band-emphasis p > a' },
  ]) {
    await page.goto(route)
    const element = page.locator(selector).first()
    await element.scrollIntoViewIfNeeded()
    await page.mouse.move(0, 0)
    const underline = () =>
      element.evaluate((node) => {
        const style = getComputedStyle(node)
        return `${style.textDecorationLine} ${style.textDecorationThickness}`
      })
    expect(await underline(), `${name} at rest`).toBe('underline 1px')
    await element.hover()
    expect(await underline(), `${name} under a pointer`).toBe('underline 2px')
  }
})

type AXLink = AXNode & { properties?: { name: string; value?: { value?: unknown } }[] }

test('links with the same name lead to the same target on every page', async ({ page }) => {
  // Screen readers list the links of a page by name: two links with one name must lead to one
  // target, or the name does not say where each of them leads (2.4.9; a11y-auditor, 2026-12-19).
  // Names and targets come from the accessibility tree. Targets are compared as the browser
  // resolves them, with the section after #, but without a trailing slash or .html.
  const clashes: string[] = []
  let links = 0
  for (const route of ROUTES) {
    await page.goto(route)
    const cdp = await page.context().newCDPSession(page)
    const { nodes } = await cdp.send('Accessibility.getFullAXTree')
    await cdp.detach()
    const targets = new Map<string, Set<string>>()
    for (const node of nodes as AXLink[]) {
      if (node.ignored || node.role?.value !== 'link') continue
      const name = String(node.name?.value ?? '').replace(/\s+/g, ' ').trim()
      const url = node.properties?.find((property) => property.name === 'url')?.value?.value
      if (!name || typeof url !== 'string') continue
      const target = new URL(url)
      target.pathname = target.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/(.)\/$/, '$1')
      const key = name.toLocaleLowerCase('de')
      targets.set(key, (targets.get(key) ?? new Set()).add(target.href))
      links += 1
    }
    for (const [name, hrefs] of targets) {
      if (hrefs.size > 1) clashes.push(`${route}: „${name}“ leads to ${[...hrefs].join(' and ')}`)
    }
  }
  expect(links).toBeGreaterThan(500)
  expect(clashes).toEqual([])
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode a link on the calm band and in a notice changes its color under a pointer`, async ({
    page,
  }) => {
    // The calm band and the notices set their own link color, and so they must set its color under
    // a pointer as well: without it, such a link kept its color in light mode (a11y-auditor,
    // 2026-12-19). The expected colors are read from the roles themselves.
    await page.emulateMedia({ colorScheme })
    for (const { route, selector } of [
      { route: '/komponenten/link', selector: 'main .example-stage .notice a' },
      { route: '/marke/farben', selector: 'main .example-stage .band-calm a' },
    ]) {
      await page.goto(route)
      const link = page.locator(selector).first()
      await link.scrollIntoViewIfNeeded()
      await page.mouse.move(0, 0)
      const roles = await link.evaluate((element) => {
        const color = (role: string) => {
          const probe = document.createElement('span')
          probe.style.color = `var(--dbf-color-role-${role})`
          element.parentElement!.append(probe)
          const value = getComputedStyle(probe).color
          probe.remove()
          return value
        }
        return { rest: color('calm-link'), hover: color('calm-link-hover') }
      })
      expect(roles.hover, `${route}: two colors`).not.toBe(roles.rest)
      await expect(link, `${route}: at rest`).toHaveCSS('color', roles.rest)
      await link.hover()
      await expect(link, `${route}: under a pointer`).toHaveCSS('color', roles.hover)
    }
  })
}

for (const { setting, textSize } of [
  { setting: 'at 320 px', textSize: 16 },
  { setting: 'at 320 px with 200 % text', textSize: 32 },
]) {
  test(`${setting}, a call to action to a file shows one symbol, the download symbol in place of its arrow`, async ({
    page,
  }) => {
    // One symbol per link: the call to action draws "Herunterladen" where its arrow stands, and the
    // details of the file give up their own. They stand in regular weight and inside the button.
    // Where the label leaves them no room, they move to the next line as a whole; only where even a
    // line of their own is too narrow, as with 200 % text on phones below about 390 px, do they wrap.
    await page.setViewportSize({ width: 320, height: 900 })
    await setTextSize(page, textSize)
    let checked = 0
    for (const route of ['/komponenten/button', '/digital/bausteine']) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      const found = await page.locator('main a.call-to-action.file-link:not(.link-external, .link-protected)').evaluateAll((anchors) => {
        const probe = document.createElement('span')
        probe.className = 'icon icon-download'
        document.body.append(probe)
        const download = getComputedStyle(probe).maskImage
        probe.remove()
        return anchors.map((anchor) => {
          const details = anchor.querySelector('.file-link-details')!
          const box = anchor.getBoundingClientRect()
          const inner = details.getBoundingClientRect()
          return {
            text: anchor.textContent?.trim(),
            symbol: getComputedStyle(anchor, '::after').maskImage === download,
            detailsSymbol: getComputedStyle(details, '::after').display,
            weight: getComputedStyle(details).fontWeight,
            lines: details.getClientRects().length,
            inside: inner.left >= box.left - 0.5 && inner.right <= box.right + 0.5,
          }
        })
      })
      for (const link of found) {
        expect(link.symbol, `${route}: download symbol of „${link.text}“`).toBe(true)
        expect(link.detailsSymbol, `${route}: symbol of the details of „${link.text}“`).toBe('none')
        expect(link.weight, `${route}: weight of the details of „${link.text}“`).toBe('400')
        expect(link.inside, `${route}: details of „${link.text}“ inside the button`).toBe(true)
        if (textSize === 16) expect(link.lines, `${route}: lines of the details of „${link.text}“`).toBe(1)
      }
      checked += found.length
    }
    expect(checked).toBeGreaterThan(1)
  })
}

/**
 * Links in every context of the focus (D-073): running text on the page, on the calm band, on the
 * emphasis band, in a notice and in the text of a card show a fill; a link list, a call to action
 * and the title of a card keep the ring. Placed at the start of the page, so that the roles of
 * each surface apply.
 */
const FOCUS_CONTEXTS = `
  <p>Siehe <a data-fill href="/marke/farben">Farben</a>, dann weiter.</p>
  <section class="band band-calm"><div class="section page-content"><p>Siehe <a data-fill href="/marke/farben">Farben</a>.</p></div></section>
  <section class="band band-emphasis band-without-ring"><div class="section page-content"><p>Siehe <a data-fill href="/marke/farben">Farben</a>.</p></div></section>
  <div class="notice notice-info"><p>Siehe <a data-fill href="/marke/farben">Farben</a>.</p></div>
  <ul class="card-list" role="list">
    <li class="card card-emphasis"><h3 class="card-title">Farben</h3><p>Siehe <a data-fill href="/marke/farben">Farben</a>.</p></li>
    <li class="card card-emphasis"><h3 class="card-title">Schrift</h3><p>Siehe <a href="/marke/typografie">Typografie</a>.</p></li>
  </ul>
  <ul class="link-list"><li><a data-ring href="/marke/farben">Farben</a></li></ul>
  <p><a data-ring class="call-to-action" href="/marke/farben">Zu den Farben</a></p>
  <ul class="card-list" role="list">
    <li class="card card-raised"><h3 class="card-title"><a data-ring href="/marke/farben">Farben</a></h3><p>Text</p></li>
    <li class="card card-raised"><h3 class="card-title"><a href="/marke/typografie">Typografie</a></h3><p>Text</p></li>
  </ul>`

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode a link in running text shows its focus as a fill, and a link that stands alone the ring`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/link')
    await page.evaluate((markup) => document.querySelector('main')!.insertAdjacentHTML('afterbegin', markup), FOCUS_CONTEXTS)
    await page.keyboard.press('Shift')
    const look = (selector: string) =>
      page.locator(`main ${selector}`).evaluateAll((links) =>
        links.map((link) => {
          ;(link as HTMLElement).focus()
          const computed = getComputedStyle(link)
          // The roles of the surface around the link, read with a probe in the same place.
          const probe = document.createElement('span')
          link.parentElement!.append(probe)
          const role = (name: string) => {
            probe.style.color = `var(--dbf-color-role-${name})`
            return getComputedStyle(probe).color
          }
          const result = {
            fill: computed.backgroundColor,
            text: computed.color,
            underline: computed.textDecorationColor,
            outline: computed.outlineStyle,
            halo: computed.boxShadow,
            lines: computed.boxDecorationBreak || computed.getPropertyValue('-webkit-box-decoration-break'),
            roleFill: role('focus-fill'),
            roleText: role('focus-fill-text'),
          }
          probe.remove()
          return result
        }),
      )
    const filled = await look('[data-fill]')
    expect(filled).toHaveLength(5)
    for (const link of filled) {
      expect(link.fill, 'fill of a link in running text').toBe(link.roleFill)
      expect(link.text, 'text on the fill').toBe(link.roleText)
      expect(link.underline, 'underline in the color of the text').toBe(link.text)
      expect([link.outline, link.halo], 'no ring around a link in running text').toEqual(['none', 'none'])
      expect(link.lines, 'a fill on every line of a link that wraps').toBe('clone')
    }
    // Yellow on the emphasis band and in an emphasis card, also in light mode, where the page shows
    // a dark fill; in dark mode one yellow fill everywhere.
    const [onPage, , onBand, , inCard] = filled
    expect(inCard.fill, 'fill in an emphasis card').toBe(onBand.fill)
    expect(onBand.fill === onPage.fill, 'the same fill on the emphasis band as on the page').toBe(colorScheme === 'dark')

    for (const link of await look('[data-ring]')) {
      expect(link.outline, 'ring of a link that stands alone').toBe('solid')
      expect(link.fill, 'no fill behind a link that stands alone').not.toBe(link.roleFill)
    }
  })
}

test('in a contrast theme a link in running text shows the outline of D-067 instead of its fill', async ({ browser }) => {
  const context = await browser.newContext({ forcedColors: 'active' })
  const page = await context.newPage()
  await page.goto('/komponenten/link')
  await page.evaluate((markup) => document.querySelector('main')!.insertAdjacentHTML('afterbegin', markup), FOCUS_CONTEXTS)
  await page.keyboard.press('Shift')
  const link = page.locator('main [data-fill]').first()
  await link.focus()
  const outline = await link.evaluate((element) => {
    const computed = getComputedStyle(element)
    return `${computed.outlineStyle} ${computed.outlineColor} ${computed.outlineOffset}`
  })
  const highlight = await page.evaluate(() => {
    const probe = document.createElement('span')
    probe.style.forcedColorAdjust = 'none'
    probe.style.color = 'Highlight'
    document.body.append(probe)
    const value = getComputedStyle(probe).color
    probe.remove()
    return value
  })
  expect(outline).toBe(`solid ${highlight} 2px`)
  await context.close()
})

/**
 * Copies every rule of the page's style sheets that names `:visited` right after itself, with the
 * attribute `[data-visited]` in its place: same cascade layer, media query, nesting and order, so
 * that a link with the attribute gets what a visited link gets. Browsers hide the colors of visited
 * links from scripts, and Chromium under automation shows no link as visited at all.
 *
 * @param page - A page of the manual.
 * @returns The number of rules copied.
 */
async function standInForVisited(page: Page): Promise<number> {
  return page.evaluate(() => {
    let copies = 0
    const visit = (container: CSSStyleSheet | CSSGroupingRule) => {
      for (let index = 0; index < container.cssRules.length; index += 1) {
        const rule = container.cssRules[index]
        if (rule instanceof CSSStyleRule && rule.selectorText.includes(':visited')) {
          container.insertRule(rule.cssText.replaceAll(':visited', '[data-visited]'), index + 1)
          index += 1
          copies += 1
        } else if ('cssRules' in rule) {
          visit(rule as CSSGroupingRule)
        }
      }
    }
    for (const sheet of Array.from(document.styleSheets)) visit(sheet)
    return copies
  })
}

/**
 * Links in every context of a visited link (D-066): running text on the page, on the calm band, on
 * the emphasis band and in a notice, and a link list take the role `link-visited` of their surface;
 * a call to action and the title of a card keep their colors.
 */
const VISITED_CONTEXTS = `
  <p>Siehe <a data-washed href="/marke/farben">Farben</a>, dann weiter.</p>
  <section class="band band-calm"><div class="section page-content"><p>Siehe <a data-washed href="/marke/farben">Farben</a>.</p></div></section>
  <section class="band band-emphasis band-without-ring"><div class="section page-content"><p>Siehe <a data-washed data-stays-white href="/marke/farben">Farben</a>.</p></div></section>
  <div class="notice notice-info"><p>Siehe <a data-washed href="/marke/farben">Farben</a>.</p></div>
  <ul class="link-list"><li><a data-washed href="/marke/farben">Farben</a></li></ul>
  <p><a data-kept class="call-to-action" href="/marke/farben">Zu den Farben</a></p>
  <ul class="card-list" role="list">
    <li class="card card-raised"><h3 class="card-title"><a data-kept href="/marke/farben">Farben</a></h3><p>Text</p></li>
    <li class="card card-raised"><h3 class="card-title"><a href="/marke/typografie">Typografie</a></h3><p>Text</p></li>
  </ul>`

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode a visited link in running text and in a link list takes the washed-out blue, and a call to action does not`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/link')
    await page.evaluate((markup) => document.querySelector('main')!.insertAdjacentHTML('afterbegin', markup), VISITED_CONTEXTS)
    expect(await standInForVisited(page), 'rules for visited links').toBeGreaterThan(1)
    const look = (selector: string) =>
      page.locator(`main ${selector}`).evaluateAll((links) =>
        links.map((link) => {
          const probe = document.createElement('span')
          link.parentElement!.append(probe)
          const role = (name: string) => {
            probe.style.color = `var(--dbf-color-role-${name})`
            return getComputedStyle(probe).color
          }
          const fresh = getComputedStyle(link).color
          link.setAttribute('data-visited', '')
          const visited = getComputedStyle(link)
          const result = {
            fresh,
            visited: visited.color,
            underline: visited.textDecorationColor,
            stays: link.hasAttribute('data-stays-white'),
            roleLink: role('link'),
            roleVisited: role('link-visited'),
          }
          probe.remove()
          return result
        }),
      )
    const washed = await look('[data-washed]')
    expect(washed).toHaveLength(5)
    for (const link of washed) {
      expect(link.fresh, 'a new link').toBe(link.roleLink)
      expect(link.visited, 'a visited link').toBe(link.roleVisited)
      expect(link.underline, 'underline of a visited link in the color of its text').toBe(link.visited)
      // Only the emphasis band keeps its links white, visited or not.
      expect(link.visited === link.fresh, 'a visited link like a new one').toBe(link.stays)
    }
    for (const link of await look('[data-kept]')) {
      expect(link.visited, 'a call to action and the title of a card keep their colors').toBe(link.fresh)
    }
    // Under a pointer a visited link takes the color of every link under a pointer.
    for (const selector of ['p > [data-washed]', '.link-list [data-washed]']) {
      const link = page.locator(`main ${selector}`).first()
      await link.hover()
      const [color, hover] = await link.evaluate((element) => {
        const probe = document.createElement('span')
        element.parentElement!.append(probe)
        probe.style.color = 'var(--dbf-color-role-link-hover)'
        const result = [getComputedStyle(element).color, getComputedStyle(probe).color]
        probe.remove()
        return result
      })
      expect(color, `a visited link under a pointer (${selector})`).toBe(hover)
    }
  })
}
