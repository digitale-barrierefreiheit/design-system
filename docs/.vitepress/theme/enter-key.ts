/**
 * The Enter key on toggle buttons, segmented buttons (D-074, D-078) and switches (D-081). They look
 * like something to press, so people press Enter on them, but they are checkboxes and radio buttons,
 * which HTML switches with the space bar only: inside a form, Enter would send it. The script does
 * what the one on the page does that specifies them (docs/komponenten/toggle-button.md, section
 * „Eingabetaste“), and a test runs that one as it is written there.
 *
 * A screen reader in its browse mode sends a click instead of a key, which this script never sees,
 * and a key that something else has answered already stays with it, such as a component that brings
 * this behavior along. So nothing switches twice, which would leave everything as it was.
 *
 * @module
 */

/** The inputs of toggle buttons, of the segments of segmented buttons and of switches. */
const CONTROLS = '.toggle-button-control, .segment-control, .switch-control'

/**
 * Switches the toggle button or the switch, or chooses the segment, that has the focus when someone
 * presses Enter. A key held down switches once: repeated, it would make the button flicker (2.3.1).
 *
 * @param event - A key pressed anywhere on the page.
 */
export function switchOnEnter(event: KeyboardEvent): void {
  if (event.key !== 'Enter' || event.defaultPrevented) return
  if (event.ctrlKey || event.altKey || event.metaKey) return
  const control = event.target instanceof Element ? event.target.closest<HTMLInputElement>(CONTROLS) : null
  if (!control) return
  event.preventDefault()
  if (!event.repeat) control.click()
}
