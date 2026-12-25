/**
 * The picture of a Selection List that scrolls, on the page of the component
 * (docs/komponenten/selection-list.md): its box ends in the middle of the words of a row, as the real one
 * does, also where names take two lines on a phone. Nobody can use the picture, so it needs nothing else of
 * the script that the page prints. Once the library for Vue has the component, that takes its place (D-083).
 *
 * @module
 */
import { onMounted, onUnmounted } from 'vue'

const BOX = '.selection-list-scrolling > .field-choices'
const HEIGHT = '--dbf-selection-list-height'

/**
 * Ends the box at the last row whose first line it cuts in the middle, with one pixel for rounding. Where fewer than
 * three whole rows fit, as on a small phone, there is no box, and the whole list shows.
 */
function cutLastRow(box: HTMLElement): void {
  box.style.removeProperty(HEIGHT)
  // Without a box, as in a small window, there is no limit, and nothing is lower than that.
  const limit = Number.parseFloat(getComputedStyle(box).maxBlockSize)
  const cuts = Array.from(
    box.children as HTMLCollectionOf<HTMLElement>,
    (row) =>
      box.clientTop + row.offsetTop + Number.parseFloat(getComputedStyle(row).minBlockSize) / 2,
  )
  const shown = cuts.filter((cut) => cut <= limit + 1)
  if (shown.length) box.style.setProperty(HEIGHT, shown.length < 4 ? 'none' : `${shown.at(-1)}px`)
}

/** Every box of the page. */
const cutAll = () => document.querySelectorAll<HTMLElement>(BOX).forEach(cutLastRow)

/** Keeps the box cut, whatever changes its rows: the window, the size of the text or a font that arrives late. */
export function useBoxPicture(): void {
  let rows: ResizeObserver | undefined
  onMounted(() => {
    cutAll()
    rows = new ResizeObserver(cutAll)
    for (const row of document.querySelectorAll(`${BOX} > *`)) rows.observe(row)
    window.addEventListener('resize', cutAll)
  })
  onUnmounted(() => {
    rows?.disconnect()
    window.removeEventListener('resize', cutAll)
  })
}
