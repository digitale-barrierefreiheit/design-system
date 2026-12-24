/**
 * The components of the library of Vue components in the manual (D-083). The build writes their HTML into
 * the pages, and the scripts take it over in the browser: on every page they find what they expect, so
 * that nothing on it changes as it starts, and the browser has nothing to report. Every component that a
 * page names is one that the library has; Vue would write any other into the page as an element that does
 * nothing.
 *
 * Only links and controls listen for clicks on themselves. NVDA says „anklickbar“ before every text in any
 * other element that does, such as the stage of an example, and TalkBack may stop at it.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'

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
    const { result } = await cdp.send('Runtime.evaluate', { expression: 'document.body' })
    const { listeners } = await cdp.send('DOMDebugger.getEventListeners', {
      objectId: result.objectId!,
      depth: -1,
    })
    for (const { type, backendNodeId } of listeners) {
      if (!['click', 'mousedown', 'mouseup'].includes(type)) continue
      const { node } = await cdp.send('DOM.describeNode', { backendNodeId })
      if (/^(a|button|input|label|select|summary|textarea)$/i.test(node.nodeName)) controls += 1
      else others.push(`${route}: ${type} on ${node.localName} ${node.attributes?.join(' ')}`)
    }
  }
  expect(controls).toBeGreaterThan(0)
  expect(others).toEqual([])
})
