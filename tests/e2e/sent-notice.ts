/**
 * The notice of the form on the page of the Error Summary that says that everything is right, for the
 * tests in every engine.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'

/**
 * The ways in which people can put the form right: in the order of the summary or in one of their own, and
 * with the button or with the Enter key in the field for the email address. In Safari on a Mac and on an
 * iPhone, a button that people click or tap takes no focus, and what had it loses it; the engine of Safari
 * in the tests gives it the focus, so one way takes it away.
 */
const WAYS = [
  { name: 'in the order of the summary', fields: ['email', 'answer'], send: 'button' },
  { name: 'the question first', fields: ['answer', 'email'], send: 'button' },
  { name: 'the question first, sent from the field', fields: ['answer', 'email'], send: 'Enter' },
  { name: 'everything before the first sending', fields: [], send: 'button' },
  {
    name: 'with a button that takes no focus',
    fields: ['email', 'answer'],
    send: 'button without focus',
  },
] as const

/**
 * Checks that the notice is in view once everything is right, in whatever way people got there, and the
 * button or the field that has sent the form as well where the window holds both. At that moment the Error Summary and the messages go,
 * and what stands below them moves up: without the calls of the script button and notice lay outside the
 * window of a phone (design-critic and a11y-auditor, 2026-12-22).
 *
 * @param page - A page of the manual, in a window higher than the notice; the check opens the page of the
 *   Error Summary in it.
 */
export async function checkSentNotice(page: Page): Promise<void> {
  for (const { name, fields, send } of WAYS) {
    await page.goto('/komponenten/error-summary')
    await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
    const form = page.locator('main form.form')
    const links = form.locator('.error-summary').getByRole('link')
    const button = form.getByRole('button', { name: 'Anmeldung absenden' })
    const email = form.getByLabel('E-Mail-Adresse')
    if (send === 'button without focus')
      await page.evaluate(() =>
        document.addEventListener(
          'mousedown',
          (event) => {
            if (!(event.target as Element).closest('button')) return
            event.preventDefault()
            ;(document.activeElement as HTMLElement).blur()
          },
          true,
        ),
      )
    const correct = {
      email: () => email.fill('anna@example.org'),
      answer: () => form.getByRole('radio', { name: 'Ja' }).check(),
    }
    for (const field of fields) {
      await button.click()
      // As long as both are wrong, the address is the first link and the question the last.
      await (field === 'email' ? links.first() : links.last()).click()
      await correct[field]()
    }
    if (fields.length === 0) {
      await correct.email()
      await correct.answer()
    }
    await (send === 'Enter' ? email.press('Enter') : button.click())
    const sender = send === 'Enter' ? email : button
    const focused = send === 'button without focus' ? page.locator('body') : sender
    await expect(focused, `focus, ${name}`).toBeFocused()
    const notice = form.locator('> :is([aria-live="polite"], [role="status"]) > .notice')
    await expect(notice, name).toBeInViewport({ ratio: 0.99 })
    const { height, seen } = await notice.evaluate(
      (element, from) => {
        const { bottom } = element.getBoundingClientRect()
        const start = from!.getBoundingClientRect()
        const shown = Math.min(start.bottom, innerHeight) - Math.max(start.top, 0)
        // The notice asks for 16 px of room below it at the default text size.
        const room = parseFloat(getComputedStyle(element).scrollMarginBottom)
        return { height: bottom - start.top + room, seen: shown / start.height }
      },
      await sender.elementHandle(),
    )
    if (height <= page.viewportSize()!.height)
      expect(seen, `what has sent the form, ${name}`).toBeGreaterThan(0.99)
  }
}
