/**
 * The links of an Error Summary (docs/komponenten/error-summary.md): each leads to the field that it
 * names. Browsers would move the focus there by themselves, but scroll the input to the top of the
 * window, so that its label, its hint and its error message lie above it, out of sight. The script does
 * what the one on the page does that specifies the component, and a test runs that one as it is written.
 *
 * @module
 */

/** What Element.focus() takes in browsers that can be told to show the focus (`focusVisible`). */
interface VisibleFocusOptions extends FocusOptions {
  /** Shows the focus indicator also after a click, where a radio button would not show one. */
  focusVisible?: boolean
}

/**
 * Leads a click on a link of an Error Summary to its field: the whole field scrolls into view, from its
 * label on, or the whole group with its question, and then the input takes the focus. Where a window is
 * too low for both, as on a phone at 200 % text, the input comes first: nobody should type out of sight.
 * A text area with a long text may be higher than the window; then its beginning counts, and the label
 * stays in view as long as the text begins in the upper half.
 *
 * A possibility that has become unavailable since the summary was written cannot take the focus: the
 * first one of its group that is available takes its place.
 *
 * @param event - A click anywhere on the page. With a modifier key it is left to the browser.
 */
export function goToField(event: MouseEvent): void {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return
  const link =
    event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>('.error-summary a[href^="#"]')
      : null
  const named = link && document.getElementById(decodeURIComponent(link.hash.slice(1)))
  if (!named) return
  const field = named.closest('.field-group, .field') ?? named
  const input = named.matches(':disabled')
    ? field.querySelector<HTMLElement>('input:enabled')
    : named
  if (!input) return
  event.preventDefault()
  field.scrollIntoView()
  const options: VisibleFocusOptions = { preventScroll: true, focusVisible: true }
  input.focus(options)
  // After the focus, whose ring brings a scroll margin of its own.
  const { top, height } = input.getBoundingClientRect()
  const needed = Math.min(height, window.innerHeight / 2)
  if (top + needed > window.innerHeight) input.scrollIntoView({ block: 'nearest' })
}
