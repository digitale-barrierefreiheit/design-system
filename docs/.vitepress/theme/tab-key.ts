/**
 * The Tab key in the open list of a dropdown (D-081). In the lists that Chrome and Firefox bring along,
 * it takes the possibility with the focus and closes the list, as the ARIA Authoring Practices describe it
 * too. In a list that the page draws (`appearance: base-select`), browsers close it and drop the
 * possibility without a word: the field shows what it showed before. The script does what the one on the
 * page does that specifies the dropdown (docs/komponenten/dropdown.md, section „Tabulatortaste“), and a
 * test runs that one as it is written there.
 *
 * Without JavaScript the list closes as the browser does it, and people choose with Enter or the space
 * bar. The Escape key always leaves everything as it was.
 *
 * @module
 */

/** A possibility in a list that the page draws: there, and only there, it takes the focus itself. */
const OPTION = '.field-dropdown-control option'

/**
 * Chooses the possibility with the focus when someone presses Tab, before the browser closes the list and
 * moves on. Whatever listens to the dropdown hears of it as of every other choice.
 *
 * @param event - A key pressed anywhere on the page.
 */
export function chooseOnTab(event: KeyboardEvent): void {
  if (event.key !== 'Tab' || event.defaultPrevented) return
  if (event.ctrlKey || event.altKey || event.metaKey) return
  const option =
    event.target instanceof Element ? event.target.closest<HTMLOptionElement>(OPTION) : null
  if (!option || option.selected) return
  const select = option.closest('select')
  option.selected = true
  for (const type of ['input', 'change']) select?.dispatchEvent(new Event(type, { bubbles: true }))
}
