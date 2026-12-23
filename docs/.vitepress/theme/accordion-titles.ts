/**
 * The accordions that stand on the page of the component as plain HTML (docs/komponenten/accordion.md):
 * when an area above closes by itself, the title that people have clicked stays in its place. This is the
 * script that the page prints for websites without Vue. It goes as soon as the library of Vue components
 * has the accordion, which brings it along (D-083).
 *
 * @module
 */
import { onMounted, onUnmounted } from 'vue'

/**
 * Scrolls what stands around a title until the title is back in its place: a dialog, a column or the whole
 * page. Where scrolling does not move the title, as on the page behind a dialog, everything stays as it was.
 *
 * @param title - Title that has moved.
 * @param top - Its place in the window, from the top.
 */
function putBack(title: Element, top: number): void {
  const moved = (): number => title.getBoundingClientRect().top - top
  let box = title.parentElement
  while (box && Math.abs(moved()) >= 1) {
    const before = moved()
    const { scrollTop } = box
    if (getComputedStyle(box).overflowY !== 'hidden') {
      box.scrollBy({ top: before, behavior: 'instant' })
    }
    if (Math.abs(moved() - before) < 1) {
      box.scrollTo({ top: scrollTop, behavior: 'instant' })
    }
    box = box.parentElement
  }
}

/**
 * Holds a clicked title of an accordion in its place in the window while an area above it closes. Where
 * nothing is left to scroll, the title comes at least into what people see, also when they have zoomed in
 * with two fingers.
 *
 * @param event - A click anywhere on the page.
 */
function holdTitle(event: MouseEvent): void {
  const title =
    event.target instanceof Element
      ? event.target.closest('.accordion > [name] > .disclosure-title')
      : null
  if (!title) return
  const { top } = title.getBoundingClientRect()
  requestAnimationFrame(() => {
    putBack(title, top)
    const place = title.getBoundingClientRect()
    const { offsetTop, height } = window.visualViewport!
    if (place.top < offsetTop || place.bottom > offsetTop + height) {
      title.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
  })
}

/**
 * Holds the titles of all accordions on the page that is being set up. It listens on the document: on the
 * stage of an example, NVDA would say „anklickbar“ before every text in it.
 */
export function useTitlesThatStay(): void {
  onMounted(() => document.addEventListener('click', holdTitle))
  onUnmounted(() => document.removeEventListener('click', holdTitle))
}
