/**
 * A choice at the switch for light and dark mode that somebody makes right before they leave the page, for the tests in
 * every engine.
 */
import { expect, type Locator, type Page } from '@playwright/test'

/** How somebody chooses at a switch right before they leave the page. */
type Way = 'click' | 'arrow key' | 'held arrow key'

/**
 * Chooses at a switch and leaves the page in the same moment, before the page has shown the choice: right after a second
 * click, while the page still waits before it changes its colors again, right after an arrow key, or while that key is
 * still down. The page itself does all of it, because a test on a busy computer can be slower than that wait.
 *
 * @param group - The switch, whose third possibility is „Dunkel“.
 * @param way - How somebody chooses.
 * @param next - Address of the page to which they go.
 */
export const chooseAndLeave = (group: Locator, way: Way, next: string): Promise<void> =>
  group.evaluate(
    (element, { way, next }) => {
      const [light, , dark] = element.querySelectorAll('input')
      const leave = () => location.assign(next)
      if (way === 'click') {
        light.click()
        setTimeout(() => dark.click(), 100)
        setTimeout(leave, 120)
        return
      }
      const key = (type: string) => {
        const options = { key: 'ArrowRight', code: 'ArrowRight', bubbles: true }
        dark.dispatchEvent(new KeyboardEvent(type, options))
      }
      key('keydown')
      dark.click()
      if (way === 'arrow key') key('keyup')
      leave()
    },
    { way, next },
  )

/**
 * Checks that a choice at the switch of this manual holds on the next page, whatever moment somebody leaves.
 *
 * @param page - A page of any engine.
 */
export async function checkChoiceOnLeaving(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.emulateMedia({ colorScheme: 'light' })
  const group = page.locator('.manual-header .color-scheme-switch[data-has-script]')
  for (const way of ['click', 'arrow key', 'held arrow key'] as const) {
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    await expect(group).toBeVisible()
    await chooseAndLeave(group, way, '/marke/farben')
    await page.waitForURL('**/marke/farben')
    await expect(page.locator('html'), way).toHaveAttribute('data-dbf-color-scheme', 'dark')
    await expect(group.getByRole('radio', { name: 'Dunkel' }), way).toBeChecked()
  }
}
