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
 * running text shows its focus as a ring made for text, strong below the words and narrow beside
 * them, close to a space and with room for a punctuation mark, as the link says in
 * `data-followed-by` on every page. It moves nothing, leaves the link a target and the characters
 * after it readable, also in contrast themes, where it takes the system colors; a link that stands
 * alone keeps the ring of D-021 (D-077). A visited
 * link in running text and in a link list takes the washed-out twin of the link color, a call to
 * action keeps its colors (D-066); since browsers show no visited link to tests, its rules are copied
 * onto an attribute (`standInForVisited`).
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { luminance, painted, ratio } from './contrast'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'
import { untilScriptsHaveRun } from './samples'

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
        // The symbol every marked link must show, read from the symbol class itself, without the
        // empty layer that ends every mask (scripts/build-icons.mjs).
        const drawing = (mask: string) => mask.replace(/, linear-gradient\(.*\)$/, '')
        const probe = document.createElement('span')
        probe.className = 'icon icon-external'
        document.body.append(probe)
        const externalMask = drawing(getComputedStyle(probe).maskImage)
        probe.className = 'icon icon-protected'
        const protectedMask = drawing(getComputedStyle(probe).maskImage)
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
            drawing(after.maskImage) === (isProtected ? `${externalMask}, ${protectedMask}` : externalMask) &&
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
            // Assistive technology gets nothing of a picture that nobody can use.
            reachable: anchor.checkVisibility() && !anchor.closest('[inert]'),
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
      links.filter((link) => link.external && link.reachable).length,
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
        // Without the empty layer that ends the mask of every single symbol.
        const drawing = (mask: string) => mask.replace(/, linear-gradient\(.*\)$/, '')
        const probe = document.createElement('span')
        probe.className = 'icon icon-protected'
        document.body.append(probe)
        const lock = drawing(getComputedStyle(probe).maskImage)
        probe.remove()
        return anchors.map((anchor) => {
          const after = getComputedStyle(anchor, '::after')
          const layers = drawing(after.maskImage).split(/,\s*(?=url\()/)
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
          // The picture of a phone is half as large as the phone; phone-picture.ts compares it with a real window.
          if (list.closest('nav, .demo-phone')) return []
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
          // Side by side or one below the other: the wider of both gaps keeps two targets apart.
          const gap = (one: DOMRect, other: DOMRect) =>
            Math.max(other.top - one.bottom, one.top - other.bottom, other.left - one.right, one.left - other.right)
          const close = marked
            ? boxes.flatMap((box, index) =>
                boxes.slice(0, index).some((other) => gap(other, box) < 7.5)
                  ? [`${anchors[index].textContent?.trim()}: ${Math.min(...boxes.slice(0, index).map((other) => gap(other, box))).toFixed(1)}`]
                  : [],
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
              // A list of pictures with their names shows no bullets, and Safari drops a list without them
              // from the accessibility tree unless it carries the role.
              pictures: anchors.length > 0 && anchors.every((anchor) => anchor.querySelector('img')),
              role: list.getAttribute('role'),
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
        expect(list.markers, `${route}: markers of "${list.text}"`).toBe(list.pictures ? 'none' : 'disc')
        if (list.pictures) expect(list.role, `${route}: role of "${list.text}"`).toBe('list')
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
  let forms = 0
  for (const route of ROUTES) {
    await page.goto(route)
    // A form that people can send shows the links of its Error Summary once they have. Neither the form of a table nor
    // the one in a dialog has such a summary, and a dialog is closed when its page opens.
    const form = page.locator('main .example-stage:not([inert]) form.form:has([type="submit"]:visible)')
    if (await form.count()) {
      await untilScriptsHaveRun(page)
      await form.locator('[type="submit"]').click()
      await expect(form.locator('.error-summary')).toBeVisible()
      forms += 1
    }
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
  expect(forms, 'pages with a form that people can send').toBeGreaterThan(0)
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

/** Where the variant `in-running-text` of the CSS package looks for links, and which of them stand alone. */
const [, BLOCKS, ALONE] = readFileSync('packages/css/reference.css', 'utf8').match(
  /@custom-variant in-running-text \(&:where\(:where\((.+?)\) \*\):not\(:where\((.+?)\)\)\);/,
)!

/** Links in running text, as this variant finds them. */
const IN_RUNNING_TEXT = `main :is(${BLOCKS}) a:not(${ALONE}, [inert] a)`

/**
 * Links in every context of the focus (D-077): running text on the page, on the calm band, on the
 * emphasis band, in a notice and in the text of a card show the ring made for text; a link list, a
 * tree, a call to action and the title of a card or of an entry of a Collection keep the ring of every other
 * element. Placed at the start
 * of the page, so that the roles of each surface apply.
 */
const FOCUS_CONTEXTS = `
  <p>Siehe <a data-text href="/marke/farben">Farben</a>, dann weiter.</p>
  <section class="band band-calm"><div class="section page-content"><p>Siehe <a data-text href="/marke/farben">Farben</a>.</p></div></section>
  <section class="band band-emphasis band-without-ring"><div class="section page-content"><p>Siehe <a data-text href="/marke/farben">Farben</a>.</p></div></section>
  <div class="notice notice-info"><p>Siehe <a data-text href="/marke/farben">Farben</a>.</p></div>
  <ul class="card-list" role="list">
    <li class="card card-emphasis"><h3 class="card-title">Farben</h3><p>Siehe <a data-text href="/marke/farben">Farben</a>.</p></li>
    <li class="card card-emphasis"><h3 class="card-title">Schrift</h3><p>Siehe <a href="/marke/typografie">Typografie</a>.</p></li>
  </ul>
  <ul class="link-list"><li><a data-ring href="/marke/farben">Farben</a></li></ul>
  <ul class="tree" role="list"><li><a data-ring class="tree-entry" href="/marke/farben">Farben</a></li></ul>
  <ul class="collection" role="list"><li class="collection-item"><h3 class="collection-title"><a data-ring href="/marke/farben">Farben</a></h3></li></ul>
  <p><a data-ring class="call-to-action" href="/marke/farben">Zu den Farben</a></p>
  <ul class="card-list" role="list">
    <li class="card card-raised"><h3 class="card-title"><a data-ring href="/marke/farben">Farben</a></h3><p>Text</p></li>
    <li class="card card-raised"><h3 class="card-title"><a href="/marke/typografie">Typografie</a></h3><p>Text</p></li>
  </ul>`

/** What the markup says about the text after a link: nothing, a space or a punctuation mark. */
const FOLLOWERS = [null, 'space', 'punctuation'] as const

/**
 * The ring around a link in running text as the browser computes it, at the default text size.
 *
 * @param follower - What the markup says about the text after the link.
 * @param colors - Colors of the surface, the inner and the outer line.
 * @returns The shadows, the one on top first: the room for a period or a comma at the end, in the
 *   color of the surface; the inner line, 2 px wide and 5 px below the link; the outer one 1 px
 *   beyond it, 2 px below. Each line is drawn twice, the second time beyond the room. Where the
 *   markup says nothing, the inner line is 1 px wide at the end.
 */
function ringInText(
  follower: (typeof FOLLOWERS)[number],
  { surface, inner, outer }: { surface: string; inner: string; outer: string },
): string {
  const room = follower === 'space' ? 0 : 5
  const end = follower ? room : 4
  return [
    `${surface} ${room}px 0px 0px 0px`,
    ...[0, end].map((right) => `${inner} ${right}px 0px 0px 2px`),
    ...[0, end].map((right) => `${inner} ${right}px 3px 0px 2px`),
    ...[0, room].map((right) => `${outer} ${right}px 0px 0px 3px`),
    ...[0, room].map((right) => `${outer} ${right}px 4px 0px 3px`),
  ].join(', ')
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode a link in running text keeps its color and gets the ring made for text, a link that stands alone the ring`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/link')
    await page.evaluate(
      (markup) => document.querySelector('main')!.insertAdjacentHTML('afterbegin', markup),
      FOCUS_CONTEXTS,
    )
    await page.keyboard.press('Shift')
    const look = (selector: string, follower: (typeof FOLLOWERS)[number] = null) =>
      page.locator(`main ${selector}`).evaluateAll(
        (links, statement) =>
          links.map((link) => {
            if (statement) link.setAttribute('data-followed-by', statement)
            ;(document.activeElement as HTMLElement | null)?.blur()
            const before = getComputedStyle(link).color
            ;(link as HTMLElement).focus()
            const computed = getComputedStyle(link)
            // The roles of the surface around the link, read with a probe in the same place.
            const probe = document.createElement('span')
            link.parentElement!.append(probe)
            const role = (name: string) => {
              probe.style.color = `var(--dbf-color-role-${name})`
              return getComputedStyle(probe).color
            }
            // What is painted behind the link: the nearest background around it.
            let ground = link.parentElement!
            while (getComputedStyle(ground).backgroundColor === 'rgba(0, 0, 0, 0)')
              ground = ground.parentElement!
            const result = {
              before,
              text: computed.color,
              fill: computed.backgroundColor,
              ground: getComputedStyle(ground).backgroundColor,
              underline: computed.textDecorationLine,
              wraps:
                computed.boxDecorationBreak ||
                computed.getPropertyValue('-webkit-box-decoration-break'),
              outline: `${computed.outlineStyle} ${computed.outlineWidth}`,
              lines: computed.boxShadow,
              around: getComputedStyle(link.parentElement!).color,
              surface: role('background'),
              inner: role('focus-in-text'),
              outer: role('on-focus-in-text'),
              core: role('focus-inner'),
              halo: role('focus-outer'),
            }
            probe.remove()
            return result
          }),
        follower,
      )
    const inText = []
    for (const follower of FOLLOWERS)
      for (const link of await look('[data-text]', follower)) inText.push({ ...link, follower })
    expect(inText).toHaveLength(5 * FOLLOWERS.length)
    for (const link of inText) {
      expect(link.text, 'color of a link with the focus').toBe(link.before)
      // The room at the end and, where a link wraps, its further rows are painted over in the color
      // of the surface: no line runs through them, and no other color shows.
      expect(link.surface, 'the role of the background is what lies behind').toBe(link.ground)
      expect(link.fill, 'the color of the surface behind the words').toBe(link.surface)
      expect(link.outline, 'no outline, which would cover the punctuation').toMatch(/^none/)
      expect(link.lines, `both lines of the ring, followed by ${link.follower}`).toBe(
        ringInText(link.follower, link),
      )
      expect(link.underline, 'the lower line replaces the underline').toBe('none')
      // `clone` would switch off `text-wrap: pretty` in Safari, and paragraphs could wrap anew.
      expect(link.wraps, 'the ring stays open where a link wraps').toBe('slice')
      const [surface, inner, outer, around] = await Promise.all(
        [link.surface, link.inner, link.outer, link.around].map(async (color) =>
          luminance(await painted(page, [color])),
        ),
      )
      expect(ratio(inner, surface), 'the strong line against the surface').toBeGreaterThanOrEqual(3)
      expect(
        ratio(around, outer),
        'the text after the link on the outer line',
      ).toBeGreaterThanOrEqual(7)
    }
    for (const link of await look('[data-ring]')) {
      expect(link.outline, 'ring of a link that stands alone').toBe('solid 3px')
      // In dark mode the outline is the yellow line, and the shadow fills the gap before it (focus-ring.e2e.spec.ts).
      // In light mode the dark line runs on below the outline, so that no yellow shines through at round ends.
      expect(link.lines, 'the shadows of the ring of a link that stands alone').toBe(
        [`${link.core} 0px 0px 0px 3px`, ...(colorScheme === 'light' ? [`${link.halo} 0px 0px 0px 6px`] : [])].join(', '),
      )
    }
  })
}

for (const [width, textSize, spacing] of [
  [1280, 16, false],
  [320, 16, false],
  [640, 32, true],
] as const) {
  test(`on every page a link in running text says what follows it, and its ring moves nothing, leaves the link a target and is as large as 2.4.13 asks, also where the link wraps, at ${width} px with ${textSize} px text${spacing ? ' and text spacing' : ''}`, async ({
    page,
  }) => {
    test.slow()
    await page.setViewportSize({ width, height: 900 })
    if (textSize !== 16) await setTextSize(page, textSize)
    let checked = 0
    for (const route of ROUTES) {
      await page.goto(route)
      if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
      await page.evaluate(() => document.fonts.ready)
      await page.keyboard.press('Shift')
      const links = await page.locator(IN_RUNNING_TEXT).evaluateAll((anchors) =>
        (anchors as HTMLElement[]).map((link) => {
          // A link in a closed area cannot take the focus: people open the area first.
          const closed = link.closest('details:not([open])')
          closed?.setAttribute('open', '')
          const block = link.closest('p, li, dd, td, th, figcaption, blockquote')!
          const texts: Text[] = []
          const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT)
          while (walker.nextNode()) texts.push(walker.currentNode as Text)
          // Every line of every text of the block, on the page.
          const places = () =>
            texts.flatMap((text) => {
              const range = document.createRange()
              range.selectNodeContents(text)
              return [...range.getClientRects()].flatMap((box) => [
                box.left + scrollX,
                box.top + scrollY,
                box.width,
              ])
            })
          const extent = () => [
            document.documentElement.scrollWidth,
            document.documentElement.scrollHeight,
          ]
          // What takes part in the layout of a line. Browsers count it differently: padding that a
          // negative margin takes back moves words in Firefox, though not in Chromium.
          const layout = () => {
            const style = getComputedStyle(link)
            return [
              ...[style.paddingInlineStart, style.paddingInlineEnd],
              ...[style.marginInlineStart, style.marginInlineEnd],
              ...[style.borderInlineStartWidth, style.borderInlineEndWidth],
              ...[style.display, style.position, style.font, style.letterSpacing],
            ].join(' ')
          }
          link.scrollIntoView({ block: 'center' })
          ;(document.activeElement as HTMLElement | null)?.blur()
          const before = [...places(), ...extent()]
          const own = [...link.getClientRects()]
          const plain = layout()
          link.focus({ preventScroll: true })
          const after = [...places(), ...extent()]
          const boxes = [...link.getClientRects()]
          // The shadows of the ring, read as lines (`ringInText`): the room at the end; the inner line
          // beside the link, at its end and below it; and how far the ring reaches out above the link.
          const [space, frame, atEnd, base, , above] = [
            ...getComputedStyle(link).boxShadow.matchAll(
              /(-?[\d.]+)px (-?[\d.]+)px 0px ([\d.]+)px/g,
            ),
          ].map((line) => ({
            right: Number(line[1]),
            down: Number(line[2]),
            spread: Number(line[3]),
          }))
          const room = space?.right ?? 0
          const thin = frame?.spread ?? 0
          const thinEnd = atEnd ? atEnd.right + atEnd.spread - room : 0
          const strong = base ? base.down + base.spread : 0
          const reach = above ? above.spread - above.down : 0
          // The first character after the link, read from the page: a line break and the end of the
          // block count as a space, and text that nobody sees on a screen does not count.
          const behind = document.createTreeWalker(block, NodeFilter.SHOW_ALL, (node) => {
            if (link.compareDocumentPosition(node) !== Node.DOCUMENT_POSITION_FOLLOWING)
              return NodeFilter.FILTER_SKIP
            const hidden =
              node instanceof Element &&
              (node.matches('.visually-hidden') || getComputedStyle(node).display === 'none')
            return hidden ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
          })
          let next = ''
          while (!next && behind.nextNode()) {
            const node = behind.currentNode
            if (node instanceof Text) next = node.data.charAt(0)
            else if (
              node.nodeName === 'BR' ||
              getComputedStyle(node as Element).display !== 'inline'
            )
              next = ' '
          }
          const follower = /^\s?$/.test(next)
            ? 'space'
            : /[.,:;!)]/.test(next)
              ? 'punctuation'
              : null
          // The color behind the words and in the room is what is painted around them.
          let ground = link.parentElement!
          while (getComputedStyle(ground).backgroundColor === 'rgba(0, 0, 0, 0)')
            ground = ground.parentElement!

          let missed = 0
          for (const box of own)
            for (const x of [0.05, 0.5, 0.95])
              for (const y of [0.2, 0.5, 0.8]) {
                const hit = document.elementFromPoint(
                  box.left + box.width * x,
                  box.top + box.height * y,
                )
                if (!hit || !link.contains(hit)) missed++
              }

          // Where the link wraps, the lines above its next row lie on the strong line of this one.
          const last = boxes.length - 1
          const free = boxes.map((box, index) =>
            index === last
              ? strong
              : Math.max(0, Math.min(strong, boxes[index + 1].top - reach - box.bottom)),
          )

          // 2.4.13 asks for the area of a perimeter 2 px thick; a link that wraps counts as if it
          // stood on one line (definition of the minimum bounding box). The ring is open where the
          // link wraps: every row has a line above and below, the first and the last a side.
          const height = Math.max(...own.map((box) => box.height))
          const needed = 4 * (own.reduce((sum, box) => sum + box.width, 0) + height)
          const area =
            boxes.reduce((sum, box, index) => sum + (thin + free[index]) * box.width, 0) +
            (thin + strong) * room +
            thin * (boxes[0].height + thin + strong) +
            thinEnd * (boxes[last].height + thin + strong)

          // A character that touches the link lies under the ring; the manual puts a word between.
          // A link right behind a line break begins its line and touches nothing.
          const range = document.createRange()
          range.setStart(block, 0)
          range.setEndBefore(link)
          return {
            name: link.textContent!.trim(),
            follower,
            statement: link.getAttribute('data-followed-by'),
            moved:
              before.length !== after.length ||
              before.some((value, index) => Math.abs(value - after[index]) > 0.05),
            layout: { plain, focused: layout() },
            fill: getComputedStyle(link).backgroundColor,
            ground: getComputedStyle(ground).backgroundColor,
            missed,
            large: area >= needed,
            free: Math.min(...free),
            touches: link.previousSibling?.nodeName !== 'BR' && /\S$/.test(range.toString()),
          }
        }),
      )
      for (const link of links) {
        const where = `${route}: „${link.name}“`
        expect(link.statement, `${where}: what follows it`).toBe(link.follower)
        expect(link.moved, `${where} moves text while it has the focus`).toBe(false)
        expect(link.layout.focused, `${where}: what the layout counts`).toBe(link.layout.plain)
        expect(link.fill, `${where}: the color of its surface`).toBe(link.ground)
        expect(link.missed, `${where}: points of the link that the pointer does not reach`).toBe(0)
        expect(link.large, `${where}: area of the inner line`).toBe(true)
        // The strong line shows below every row, grown with the text: 1.5 px and more at the line
        // height of the manual, 1 px where the text spacing of a reader sets a smaller one.
        expect(link.free, `${where}: strong line below a row`).toBeGreaterThan(
          ((spacing ? 0.9 : 1.5) * textSize) / 16,
        )
        expect(link.touches, `${where} follows a character without a space`).toBe(false)
      }
      checked += links.length
    }
    expect(checked).toBeGreaterThan(400)
  })
}

/**
 * What may follow a link, what the markup says about it, the least share of the outline of its
 * first character that has to stand out while the link has the focus, and for Hebrew words where the
 * markup states their direction: at the text (`rtl`, or `auto`: by its letters) or at the link.
 */
const AFTER_A_LINK: (readonly [
  ending: string,
  follower: (typeof FOLLOWERS)[number],
  least: number,
  direction?: 'rtl' | 'auto' | 'link',
])[] = [
  // Punctuation stands in the room at the end of the ring, close to its line.
  ...['.', ',', ':', ';', ')', '!'].map((mark) => [mark, 'punctuation', 0.8] as const),
  // Before a space the ring ends short of the next word.
  ...[' und', ' der', ' wie', ' ist', ' lesen'].map((word) => [word, 'space', 0.95] as const),
  // Where the markup says nothing, the thin line at the end may cross a wide mark or touch a word.
  ...['.', ',', ':', ';', ')', '!', '?', '“', ' und', ' der', ' wie', ' ist', ' lesen'].map(
    (text) => [text, null, 0.75] as const,
  ),
  // From right to left Chromium paints the text after a link before its shadows.
  ...(['rtl', 'auto', 'link'] as const).flatMap((direction) => [
    ['.', 'punctuation', 0.85, direction] as const,
    [',', null, 0.85, direction] as const,
    [' –', 'space', 0.95, direction] as const,
  ]),
]

/**
 * A paragraph with a link and what follows it.
 *
 * @param entry - An entry of `AFTER_A_LINK`.
 * @returns Its markup.
 */
function paragraphWithLink([ending, follower, , direction]: (typeof AFTER_A_LINK)[number]) {
  const statement = follower ? ` data-followed-by="${follower}"` : ''
  const link = (attributes: string, name: string) =>
    `<a href="/marke/farben"${attributes}${statement}>${name}</a>${ending}`
  if (direction === 'link')
    return `<p data-after>Siehe ${link(' lang="he" dir="rtl"', 'צבעים')} dann</p>`
  if (direction)
    return `<p data-after lang="he" dir="${direction}">ראו גם ${link('', 'צבעים')} ועוד</p>`
  return `<p data-after>Siehe ${link('', 'Farben')} dann.</p>`
}

for (const { mode, options } of [
  { mode: 'light mode', options: { colorScheme: 'light' } },
  { mode: 'dark mode', options: { colorScheme: 'dark' } },
  { mode: 'a light contrast theme', options: { colorScheme: 'light', forcedColors: 'active' } },
  { mode: 'a dark contrast theme', options: { colorScheme: 'dark', forcedColors: 'active' } },
] as const) {
  test(`in ${mode} the characters after the ring of a link in running text stay readable, on the page and on the emphasis band`, async ({
    browser,
  }) => {
    test.slow()
    const context = await browser.newContext({ ...options, deviceScaleFactor: 4 })
    const page = await context.newPage()
    await page.goto('/komponenten/link')
    await page.evaluate(
      (lines) =>
        document
          .querySelector('main')!
          .insertAdjacentHTML(
            'afterbegin',
            `${lines}<section class="band band-emphasis band-without-ring"><div class="section page-content">${lines}</div></section>`,
          ),
      AFTER_A_LINK.map(paragraphWithLink).join(''),
    )
    await page.evaluate(() => document.fonts.ready)
    await page.keyboard.press('Shift')
    const paragraphs = await page.locator('[data-after]').all()
    expect(paragraphs).toHaveLength(2 * AFTER_A_LINK.length)
    for (const [index, paragraph] of paragraphs.entries()) {
      const [ending, follower, least, direction] = AFTER_A_LINK[index % AFTER_A_LINK.length]
      const clip = await paragraph.evaluate((element) => {
        ;(document.activeElement as HTMLElement | null)?.blur()
        element.scrollIntoView({ block: 'center' })
        const text = element.lastChild as Text
        const first = text.data.search(/\S/)
        const range = document.createRange()
        range.setStart(text, first)
        range.setEnd(text, first + 1)
        const box = range.getBoundingClientRect()
        return { x: box.left - 1, y: box.top, width: box.width + 2, height: box.height }
      })
      const without = (await page.screenshot({ clip })).toString('base64')
      await paragraph
        .locator('a')
        .evaluate((link: HTMLElement) => link.focus({ preventScroll: true }))
      const withFocus = (await page.screenshot({ clip })).toString('base64')
      const { outline, visible } = await page.evaluate(
        async (pictures) => {
          const channel = (value: number) =>
            value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
          const [plain, ringed] = await Promise.all(
            pictures.map(async (base64) => {
              const image = new Image()
              image.src = `data:image/png;base64,${base64}`
              await image.decode()
              const canvas = document.createElement('canvas')
              canvas.width = image.width
              canvas.height = image.height
              const drawing = canvas.getContext('2d')!
              drawing.drawImage(image, 0, 0)
              const { data } = drawing.getImageData(0, 0, canvas.width, canvas.height)
              const light = Array.from(
                { length: data.length / 4 },
                (_, pixel) =>
                  0.2126 * channel(data[pixel * 4] / 255) +
                  0.7152 * channel(data[pixel * 4 + 1] / 255) +
                  0.0722 * channel(data[pixel * 4 + 2] / 255),
              )
              return { light, width: canvas.width, height: canvas.height }
            }),
          )
          const contrast = (a: number, b: number) =>
            (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
          // Ink: the pixels that differ from the surface by more than the smoothed edge of a letter.
          const surface = plain.light[0]
          const strongest = Math.max(...plain.light.map((value) => contrast(value, surface)))
          const isInk = (pixel: number) =>
            contrast(plain.light[pixel], surface) >= Math.sqrt(strongest)
          let outline = 0
          let visible = 0
          for (let y = 0; y < plain.height; y++)
            for (let x = 0; x < plain.width; x++) {
              const pixel = y * plain.width + x
              if (!isInk(pixel)) continue
              // Beside the ink, two pixels away: beyond its smoothed edge.
              for (const [right, down] of [
                [2, 0],
                [-2, 0],
                [0, 2],
                [0, -2],
              ]) {
                if (x + right < 0 || x + right >= plain.width) continue
                if (y + down < 0 || y + down >= plain.height) continue
                const beside = pixel + right + down * plain.width
                if (isInk(beside)) continue
                outline++
                if (contrast(ringed.light[pixel], ringed.light[beside]) >= 3) visible++
              }
            }
          return { outline, visible }
        },
        [without, withFocus],
      )
      const place = `${index < AFTER_A_LINK.length ? 'on the page' : 'on the emphasis band'}${
        direction ? `, from right to left (${direction})` : ''
      }`
      expect(outline, `outline of „${ending.trim()}“ ${place}`).toBeGreaterThan(20)
      expect(
        visible / outline,
        `share of the outline of „${ending.trim()}“ that stands out ${place}, followed by ${follower}`,
      ).toBeGreaterThan(least)
    }
    await context.close()
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in a ${colorScheme} contrast theme a link in running text shows its ring in the system colors, and what stands inside it keeps those of the theme`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme, forcedColors: 'active' })
    const page = await context.newPage()
    await page.goto('/komponenten/link')
    await page.evaluate(
      (markup) => document.querySelector('main')!.insertAdjacentHTML('afterbegin', markup),
      FOCUS_CONTEXTS,
    )
    await page.keyboard.press('Shift')
    const [canvas, highlight, highlightText, linkText] = await page.evaluate(() =>
      ['Canvas', 'Highlight', 'HighlightText', 'LinkText'].map((color) => {
        const probe = document.createElement('span')
        probe.style.forcedColorAdjust = 'none'
        probe.style.color = color
        document.body.append(probe)
        const value = getComputedStyle(probe).color
        probe.remove()
        return value
      }),
    )
    let checked = 0
    for (const follower of FOLLOWERS) {
      const looks = await page.locator('main [data-text]').evaluateAll((links, statement) => {
        return links.map((link) => {
          if (statement) link.setAttribute('data-followed-by', statement)
          // Something with a color of its own inside the link, which the theme takes away.
          if (!link.querySelector('[data-inside]'))
            link.insertAdjacentHTML('beforeend', '<b data-inside style="color: #123456">!</b>')
          ;(link as HTMLElement).focus()
          const computed = getComputedStyle(link)
          return {
            text: computed.color,
            inside: getComputedStyle(link.querySelector('[data-inside]')!).color,
            fill: computed.backgroundColor,
            outline: computed.outlineStyle,
            lines: computed.boxShadow,
          }
        })
      }, follower)
      for (const look of looks)
        expect(look, `followed by ${follower}`).toEqual({
          text: linkText,
          inside: linkText,
          fill: canvas,
          outline: 'none',
          lines: ringInText(follower, { surface: canvas, inner: highlight, outer: canvas }),
        })
      checked += looks.length
    }
    expect(checked).toBe(5 * FOLLOWERS.length)

    // Selected words inside the link take the colors of the theme, too.
    const selected = await page.locator('main [data-text]').evaluateAll((links) =>
      links.map((link) => {
        ;(link as HTMLElement).focus()
        const { color, backgroundColor } = getComputedStyle(link, '::selection')
        return `${color} on ${backgroundColor}`
      }),
    )
    expect(selected).toEqual(Array(5).fill(`${highlightText} on ${highlight}`))

    // So does a visited link. Chromium gives it the color of a new one; in Firefox readers choose a
    // color for it. The test therefore reads the rule.
    const visited = await page.evaluate(() => {
      const colors: string[] = []
      const visit = (rules: CSSRuleList, forced: boolean) => {
        for (const rule of Array.from(rules)) {
          if (forced && rule instanceof CSSStyleRule && rule.selectorText.includes(':visited'))
            colors.push(rule.style.color)
          if (rule instanceof CSSMediaRule)
            visit(rule.cssRules, rule.conditionText.includes('forced-colors: active'))
          else if ('cssRules' in rule) visit((rule as CSSGroupingRule).cssRules, forced)
        }
      }
      for (const sheet of Array.from(document.styleSheets)) visit(sheet.cssRules, false)
      return colors
    })
    expect(new Set(visited), 'color of visited links with the focus').toEqual(
      new Set(['visitedtext']),
    )
    await context.close()
  })
}

for (const textSize of [16, 32]) {
  test(`with ${textSize} px text an element that takes the focus at the edge of the window shows its whole ring`, async ({
    page,
  }) => {
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/komponenten/link')
    await page.evaluate(() => document.fonts.ready)
    await page.keyboard.press('Shift')
    const rings = await page.locator('main :is(a[href], button)').evaluateAll((elements) =>
      (elements as HTMLElement[])
        .filter((element) => !element.closest('[inert]') && element.getClientRects().length)
        .flatMap((element) =>
          (['above', 'below'] as const).map((edge) => {
            ;(document.activeElement as HTMLElement | null)?.blur()
            // The box of the element touches the edge of the window from inside: browsers take it
            // for visible and would leave it there, with its ring outside.
            const place = element.getBoundingClientRect()
            scrollBy({
              top: edge === 'above' ? place.top : place.bottom - innerHeight,
              behavior: 'instant',
            })
            element.focus()
            const shadows = [
              ...getComputedStyle(element).boxShadow.matchAll(
                /(-?[\d.]+)px (-?[\d.]+)px 0px (-?[\d.]+)px/g,
              ),
            ].map(([, , down, spread]) => ({ down: Number(down), spread: Number(spread) }))
            const box = element.getBoundingClientRect()
            const reach = Math.max(
              ...shadows.map(({ down, spread }) =>
                edge === 'above' ? spread - down : spread + down,
              ),
            )
            return {
              name: element.textContent!.trim(),
              edge,
              reach,
              outside: edge === 'above' ? reach - box.top : box.bottom + reach - innerHeight,
            }
          }),
        ),
    )
    expect(rings.length).toBeGreaterThan(60)
    for (const ring of rings) {
      expect(ring.reach, `ring ${ring.edge} „${ring.name}“`).toBeGreaterThan(2)
      expect(ring.outside, `ring ${ring.edge} „${ring.name}“, outside the window`).toBeLessThan(0.5)
    }
  })
}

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
 * the emphasis band and in a notice, a link list, a tree and the titles of a list of pages take the role
 * `link-visited` of their surface;
 * a call to action, the current entry of a tree, the title of a card and a link in a text that somebody
 * writes keep their colors.
 */
const VISITED_CONTEXTS = `
  <p>Siehe <a data-washed href="/marke/farben">Farben</a>, dann weiter.</p>
  <section class="band band-calm"><div class="section page-content"><p>Siehe <a data-washed href="/marke/farben">Farben</a>.</p></div></section>
  <section class="band band-emphasis band-without-ring"><div class="section page-content"><p>Siehe <a data-washed data-stays-white href="/marke/farben">Farben</a>.</p></div></section>
  <div class="notice notice-info"><p>Siehe <a data-washed href="/marke/farben">Farben</a>.</p></div>
  <ul class="link-list"><li><a data-washed href="/marke/farben">Farben</a></li></ul>
  <ul class="tree" role="list">
    <li><a data-washed class="tree-entry" href="/marke/farben">Farben</a></li>
    <li><a data-kept class="tree-entry" href="/marke/typografie" aria-current="true">Typografie</a></li>
  </ul>
  <ul class="collection" role="list"><li class="collection-item"><h2 class="collection-title"><a data-washed href="/marke/farben">Farben</a></h2><p>Text</p></li></ul>
  <p><a data-kept class="call-to-action" href="/marke/farben">Zu den Farben</a></p>
  <div class="field-input rich-text-editor-text"><p>Siehe <a data-kept href="/marke/farben">Farben</a>.</p></div>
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
    expect(washed).toHaveLength(7)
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
    for (const selector of ['p > [data-washed]', '.link-list [data-washed]', '.tree [data-washed]', '.collection [data-washed]']) {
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
