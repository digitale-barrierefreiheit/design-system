/**
 * The notice below a switch whose setting could not be saved, for the tests in every engine.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { samples } from './samples'

/**
 * Checks that the script on the page of the Notice, which the page of the switch names, brings the notice
 * into view, whose switch stands at the lower edge of the window: all of it, or its title where the window
 * is lower than the notice, as at 400 % zoom. Without the script nobody sees it there.
 *
 * @param page - A page of the manual; the check opens the page of the switch in it.
 */
export async function checkNotice(page: Page): Promise<void> {
  const [script] = samples('komponenten/notice', 'js')
  for (const [width, height] of [
    [1280, 720],
    [640, 360],
    [320, 256],
    [320, 180],
  ]) {
    await page.setViewportSize({ width, height })
    await page.goto('/komponenten/switch')
    await page.evaluate(() => document.fonts.ready)
    await page.addScriptTag({ content: script })
    const seen = await page
      .locator('main .field-choices')
      .filter({ has: page.locator('.notice') })
      .evaluate((list) => {
        // The example shows the notice alone; on a page a script writes it into an empty region.
        const notice = list.querySelector('.notice')!
        const region = document.createElement('div')
        region.setAttribute('aria-live', 'assertive')
        notice.replaceWith(region)
        const control = list.querySelector<HTMLElement>('.switch-control')!
        control.focus({ preventScroll: true })
        scrollBy({
          top: control.getBoundingClientRect().bottom - innerHeight + 14,
          behavior: 'instant',
        })
        // People turn it on, and the page cannot save that.
        control.click()
        region.append(notice)
        const share = (element: Element) => {
          const { top, bottom, height } = element.getBoundingClientRect()
          return Math.max(0, Math.min(bottom, innerHeight) - Math.max(top, 0)) / height
        }
        const before = share(notice)
        ;(window as unknown as { scrollToNotice(notice: Element): void }).scrollToNotice(notice)
        return {
          before,
          notice: share(notice),
          title: share(notice.querySelector('.notice-title')!),
        }
      })
    const where = `in a window of ${width} × ${height}, ${JSON.stringify(seen)}`
    expect(seen.before, `the notice before the script, ${where}`).toBeLessThan(0.1)
    expect(seen.title, `the title of the notice, ${where}`).toBeGreaterThan(0.99)
    if (height > 200) expect(seen.notice, `the notice, ${where}`).toBeGreaterThan(0.99)
  }
}
