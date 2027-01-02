/**
 * Pictures that follow the choice of light or dark mode which readers make with the switch in the header (D-064). The
 * switch is a component of the library (D-083): it keeps the choice and sets the attribute `data-dbf-color-scheme` of the
 * root element, which the CSS package reads.
 *
 * Images in `<picture>` choose their dark source by a media query, which cannot see the attribute: their sources get a
 * media query that answers as the device would if it were set like the choice (`adaptMediaQuery`), and get their own back
 * for „Wie dein Gerät“ and in contrast themes, which decide over any choice.
 *
 * @module
 */
import { useRoute } from 'vitepress'
import { nextTick, onMounted, onUnmounted, watch } from 'vue'

/** Attribute in which a source of a picture keeps its own media query while a choice applies. */
const OWN_MEDIA = 'data-dbf-media'

/**
 * Rewrites a media query list so that it answers on screens as if the device were set like the
 * choice, and on paper as if it were light, because paper is always light. A query with a condition
 * on `prefers-color-scheme` loses the condition where the choice fulfils it, and holds on paper
 * only, or nowhere, where the choice rules it out. Queries without the condition stay as they are,
 * and so do queries with `not` or `or`, which this function does not read.
 *
 * It stands alone, because the script in the head of every page carries it as text (config.ts).
 *
 * @param media - Media query list of a source, e.g. `screen and (prefers-color-scheme: dark)`.
 * @param choice - The chosen mode.
 * @returns The rewritten list; `not all` when no query can hold.
 */
export function adaptMediaQuery(media: string, choice: 'light' | 'dark'): string {
  const feature = /^\(\s*prefers-color-scheme\s*:\s*(light|dark)\s*\)$/i
  const type = /^(?:only\s+)?(all|screen|print)$/i
  const queries: string[] = []
  for (const query of media.split(',').map((part) => part.trim())) {
    const parts = query.split(/\s+and\s+/i)
    const condition = parts.findIndex((part) => feature.test(part))
    if (condition < 0 || /^not\s|\sor\s/i.test(query)) {
      queries.push(query)
      continue
    }
    const scheme = feature.exec(parts[condition])![1].toLowerCase()
    parts.splice(condition, 1)
    const medium = type.exec(parts[0] ?? '')?.[1].toLowerCase()
    if (medium) parts.shift()
    const onScreen = scheme === choice && medium !== 'print'
    const onPaper = scheme === 'light' && medium !== 'screen'
    if (!onScreen && !onPaper) continue
    const target = onScreen && onPaper ? medium ?? 'all' : onScreen ? 'screen' : 'print'
    queries.push(target === 'all' && parts.length ? parts.join(' and ') : [target, ...parts].join(' and '))
  }
  return queries.length ? queries.join(', ') : 'not all'
}

/**
 * Points all sources of `<picture>` elements that ask for light or dark mode at what the page shows. A source keeps its
 * own media query in `data-dbf-media`, so that „Wie dein Gerät“ and a contrast theme can give it back.
 */
function adjustPictures(): void {
  const isContrastTheme = window.matchMedia('(forced-colors: active)').matches
  const choice = document.documentElement.dataset.dbfColorScheme as 'light' | 'dark' | undefined
  for (const source of document.querySelectorAll('picture > source')) {
    const own = source.getAttribute(OWN_MEDIA) ?? source.getAttribute('media')
    if (!own || !/prefers-color-scheme/i.test(own)) continue
    if (choice && !isContrastTheme) {
      source.setAttribute(OWN_MEDIA, own)
      source.setAttribute('media', adaptMediaQuery(own, choice))
    } else {
      source.setAttribute('media', own)
      source.removeAttribute(OWN_MEDIA)
    }
  }
}

/**
 * Keeps the pictures of every page in the chosen mode while the component that calls it is mounted: after a choice, here
 * or in another tab, on the next page, which brings new pictures, and when a contrast theme comes or goes.
 */
export function usePicturesInChosenMode(): void {
  const route = useRoute()
  watch(
    () => route.path,
    () => nextTick(adjustPictures),
  )
  let choices: MutationObserver | undefined
  let contrastTheme: MediaQueryList | undefined
  onMounted(() => {
    adjustPictures()
    choices = new MutationObserver(adjustPictures)
    choices.observe(document.documentElement, { attributeFilter: ['data-dbf-color-scheme'] })
    contrastTheme = window.matchMedia('(forced-colors: active)')
    contrastTheme.addEventListener('change', adjustPictures)
  })
  onUnmounted(() => {
    choices?.disconnect()
    contrastTheme?.removeEventListener('change', adjustPictures)
  })
}

/**
 * Runs in the head of every page, before anything is drawn (config.ts), right after the script that shows the stored
 * choice: adjusts the sources of pictures while the browser reads the page, before it picks an image. It stands alone,
 * because it is written into the page as text: it repeats the attributes and the rules of `adjustPictures`, and receives
 * `adaptMediaQuery` as text as well.
 *
 * @param adapt - `adaptMediaQuery`.
 */
export function adjustPicturesEarly(adapt: typeof adaptMediaQuery): void {
  const choice = document.documentElement.dataset.dbfColorScheme as 'light' | 'dark' | undefined
  // A contrast theme decides: pictures keep their own media queries.
  if (!choice || window.matchMedia('(forced-colors: active)').matches) return
  const adjust = (source: Element): void => {
    const own = source.getAttribute('media')
    if (source.parentElement?.localName !== 'picture' || !own || !/prefers-color-scheme/i.test(own)) return
    source.setAttribute('data-dbf-media', own)
    source.setAttribute('media', adapt(own, choice))
  }
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof Element) {
          if (node.localName === 'source') adjust(node)
          else node.querySelectorAll('source').forEach(adjust)
        }
      }
    }
  })
  observer.observe(document.documentElement, { childList: true, subtree: true })
  document.addEventListener('DOMContentLoaded', () => observer.disconnect())
}
