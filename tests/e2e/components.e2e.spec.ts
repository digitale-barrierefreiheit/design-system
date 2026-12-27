/**
 * The components of the library of Vue components in the manual (D-083). The build writes their HTML into
 * the pages, and the scripts take it over in the browser: on every page they find what they expect, so
 * that nothing on it changes as it starts, and the browser has nothing to report. Every component that a
 * page names is one that the library has; Vue would write any other into the page as an element that does
 * nothing.
 *
 * The scripts that the pages print for websites without Vue stand in one file, which such a website loads on every page,
 * also on those that have none of these components: there they report nothing and take no key and no click from anybody.
 *
 * Only links and controls, also the text of an editor, listen for clicks on themselves. NVDA says „anklickbar“ before
 * every text in any other element that does, such as the stage of an example, and TalkBack may stop at it.
 *
 * @module
 */
import { readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { bundled } from './bundled-scripts'
import { ROUTES } from './routes'
import { openWithStyles, samples, untilScriptsHaveRun } from './samples'

/** Every page that can print a script, as `samples()` takes it. */
const PAGES = ['digital', 'komponenten'].flatMap((folder) =>
  readdirSync(new URL(`../../docs/${folder}/`, import.meta.url))
    .filter((name) => name.endsWith('.md'))
    .map((name) => `${folder}/${name.replace(/\.md$/, '')}`),
)

test('every page starts as the build has written it, with every component that it names', async ({
  page,
}) => {
  const said: string[] = []
  let route = ''
  // Vue says „Hydration completed but contains mismatches.“ in the published manual too.
  page.on('console', (message) => said.push(`${route}: ${message.type()}: ${message.text()}`))
  page.on('pageerror', (error) => said.push(`${route}: ${error.message}`))
  let components = 0
  for (route of ROUTES) {
    await page.goto(route)
    await expect(page.locator('.manual-header .color-scheme'), route).toHaveClass(/is-ready/)
    const unknown = await page.evaluate(() =>
      [...document.querySelectorAll('*')]
        .map((element) => element.localName)
        .filter((name) => name.startsWith('dbf')),
    )
    expect(unknown, `${route}: components that the library does not have`).toEqual([])
    components += await page.locator('main :is(.toggle-button, .segment, .switch)').count()
  }
  expect(components).toBeGreaterThan(0)
  expect(said, 'messages of the browser').toEqual([])
})

test('the printed scripts leave a page alone that has none of their components', async ({
  page,
}) => {
  const said: string[] = []
  page.on('console', (message) => said.push(`${message.type()}: ${message.text()}`))
  page.on('pageerror', (error) => said.push(error.message))
  const scripts = PAGES.filter((name) => samples(name, 'js').length)
  expect(scripts.length).toBeGreaterThan(15)
  await openWithStyles(
    page,
    `<main style="min-height: 3000px">
      <p><a href="#ende">Link</a></p>
      <form action="/" onsubmit="event.preventDefault()">
        <label>Name <input type="text"></label>
        <label><input type="checkbox"> Newsletter</label>
        <label><input type="radio" name="tag" checked> Montag</label>
        <label><input type="radio" name="tag"> Dienstag</label>
        <label>Ort <select><option>Nürnberg</option><option>Fürth</option></select></label>
        <label>Nachricht <textarea></textarea></label>
        <button type="button">Weiter</button>
        <button type="reset">Leeren</button>
        <button type="submit">Senden</button>
      </form>
      <details><summary>Mehr</summary><p id="ende">Text</p></details>
      <table><tbody><tr><td>Zelle</td></tr></tbody></table>
    </main><script>${await bundled(...scripts.map((name) => `../${name}`))}</script>`,
  )
  // The last listener of all: what a script has taken for itself shows there.
  await page.evaluate(() => {
    const taken: string[] = []
    Object.assign(window, { taken })
    for (const type of ['keydown', 'mousedown', 'click'])
      addEventListener(type, (event) => {
        const { key = '' } = event as KeyboardEvent
        if (event.defaultPrevented)
          taken.push(`${type} ${key} on ${(event.target as Element).outerHTML}`)
      })
  })
  const controls = page.locator('main :is(a, input, select, textarea, button, summary)')
  for (const control of await controls.all()) {
    await control.focus()
    for (const key of ['ArrowDown', 'ArrowRight', 'Home', 'End', 'a', 'Alt+F10', 'Escape', 'Enter'])
      await page.keyboard.press(key)
    await control.click()
    await page.keyboard.press('Escape')
  }
  await page.getByText('Zelle').click()
  await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }))
  await page.setViewportSize({ width: 390, height: 600 })
  await page.emulateMedia({ media: 'print' })
  await page.evaluate(() => new Promise(requestAnimationFrame))
  expect(await page.evaluate('taken'), 'keys and clicks').toEqual([])
  expect(said, 'messages of the browser').toEqual([])
})

test('a notice stands on the page or on the calm band, where its text takes the color of the page', async ({
  page,
}) => {
  // On the emphasis band and in an emphasis card the text is white, also on the pale surface of a notice (D-095).
  let notices = 0
  for (const route of ROUTES) {
    await page.goto(route)
    expect(await page.locator('main :is(.band-emphasis, .card) .notice').count(), route).toBe(0)
    notices += await page.locator('main .notice').count()
  }
  expect(notices).toBeGreaterThan(15)
})

test('nothing but links and controls listens for clicks on itself', async ({ page }) => {
  const cdp = await page.context().newCDPSession(page)
  const others: string[] = []
  let controls = 0
  for (const route of ROUTES) {
    await page.goto(route)
    await expect(page.locator('.manual-header .color-scheme'), route).toHaveClass(/is-ready/)
    await untilScriptsHaveRun(page)
    const { result } = await cdp.send('Runtime.evaluate', { expression: 'document.body' })
    const { listeners } = await cdp.send('DOMDebugger.getEventListeners', {
      objectId: result.objectId!,
      depth: -1,
    })
    for (const { type, backendNodeId } of listeners) {
      if (!['click', 'mousedown', 'mouseup'].includes(type)) continue
      const { node } = await cdp.send('DOM.describeNode', { backendNodeId })
      const attributes = node.attributes?.join(' ') ?? ''
      const isControl = /^(a|button|input|label|select|summary|textarea)$/i.test(node.nodeName)
      if (isControl || /\brole textbox\b/.test(attributes)) controls += 1
      else others.push(`${route}: ${type} on ${node.localName} ${attributes}`)
    }
  }
  expect(controls).toBeGreaterThan(0)
  expect(others).toEqual([])
})
