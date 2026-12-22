/**
 * The links of the Error Summaries that stand on the page of the component as plain HTML
 * (docs/komponenten/error-summary.md): they lead to their fields as the links of the component do, with
 * its own function. Left to the browser, nobody could type in the field in Safari, a click would show no
 * focus on a radio button, and on a phone the question would lie above the window.
 *
 * @module
 */
import { goToField } from '@digitale-barrierefreiheit/vue/field-navigation'
import { onMounted, onUnmounted } from 'vue'

/**
 * Leads a click on a link of an Error Summary to its field. With a modifier key it is left to the browser,
 * which opens another tab or window.
 *
 * @param event - A click anywhere on the page.
 */
function leadToField(event: MouseEvent): void {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return
  const link =
    event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>('.error-summary a[href^="#"]')
      : null
  if (link && goToField(decodeURIComponent(link.hash.slice(1)))) event.preventDefault()
}

/**
 * Leads the links of all Error Summaries on the page that is being set up. It listens on the document: on
 * the stage of an example, NVDA would say „anklickbar“ before every text in it.
 */
export function useFieldLinks(): void {
  onMounted(() => document.addEventListener('click', leadToField))
  onUnmounted(() => document.removeEventListener('click', leadToField))
}
