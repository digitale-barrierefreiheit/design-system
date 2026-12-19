/**
 * Light and dark mode of the manual, chosen by the reader (D-064). The choice sets the attribute
 * `data-dbf-color-scheme` of the root element, which the CSS package reads: the color roles, the
 * `dark` variant and `color-scheme` follow it on screens. Without the attribute, the setting of the
 * device applies, and a contrast theme of the device decides over any choice.
 *
 * Images in `<picture>` choose their dark source by a media query, which cannot see the attribute:
 * their sources get a media query that answers as the device would if it were set like the choice
 * (`adaptMediaQuery`), and get their own back for „Wie dein Gerät“ and in contrast themes.
 *
 * The choice is kept in `localStorage`, not in a cookie: it never leaves the device.
 *
 * @module
 */

/** A choice of the switch: the setting of the device, or light or dark mode. */
export type ColorScheme = 'auto' | 'light' | 'dark'

/** Key of the choice in `localStorage`. Not set for „Wie dein Gerät“. */
export const COLOR_SCHEME_KEY = 'dbf-color-scheme'

/** Attribute in which a source of a picture keeps its own media query while a choice applies. */
const OWN_MEDIA = 'data-dbf-media'

/**
 * Reads the stored choice.
 *
 * @returns The choice, or `auto` when nothing usable is stored or the storage is blocked.
 */
export function readColorScheme(): ColorScheme {
  try {
    const value = localStorage.getItem(COLOR_SCHEME_KEY)
    return value === 'light' || value === 'dark' ? value : 'auto'
  } catch {
    return 'auto'
  }
}

/**
 * Stores a choice; „Wie dein Gerät“ removes it.
 *
 * @param choice - The choice to keep.
 */
export function storeColorScheme(choice: ColorScheme): void {
  try {
    if (choice === 'auto') localStorage.removeItem(COLOR_SCHEME_KEY)
    else localStorage.setItem(COLOR_SCHEME_KEY, choice)
  } catch {
    // Storage is blocked: the choice holds until the page is left.
  }
}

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
 * Tells whether a contrast theme of the device is active, which decides over any choice.
 *
 * @returns Whether forced colors are active.
 */
function contrastTheme(): boolean {
  return window.matchMedia('(forced-colors: active)').matches
}

/**
 * Points the sources of `<picture>` elements that ask for light or dark mode at a choice. A source
 * keeps its own media query in `data-dbf-media`, so that „Wie dein Gerät“ and a contrast theme can
 * give it back.
 *
 * @param scope - Element or document whose sources to adjust.
 * @param choice - The choice to show.
 */
export function adjustPictureSources(scope: ParentNode, choice: ColorScheme): void {
  const applied = contrastTheme() ? 'auto' : choice
  for (const source of scope.querySelectorAll('picture > source')) {
    const own = source.getAttribute(OWN_MEDIA) ?? source.getAttribute('media')
    if (!own || !/prefers-color-scheme/i.test(own)) continue
    if (applied === 'auto') {
      source.setAttribute('media', own)
      source.removeAttribute(OWN_MEDIA)
    } else {
      source.setAttribute(OWN_MEDIA, own)
      source.setAttribute('media', adaptMediaQuery(own, applied))
    }
  }
}

/**
 * Shows a choice: sets or removes the attribute of the root element and adjusts the pictures.
 *
 * @param choice - The choice to show.
 */
export function showColorScheme(choice: ColorScheme): void {
  const root = document.documentElement
  if (choice === 'auto') root.removeAttribute('data-dbf-color-scheme')
  else root.setAttribute('data-dbf-color-scheme', choice)
  adjustPictureSources(document, choice)
}

/**
 * Runs in the head of every page, before anything is drawn (config.ts): shows the stored choice,
 * and adjusts the sources of pictures while the browser reads the page, before it picks an image.
 * It stands alone, because it is written into the page as text: it repeats the key, the attribute
 * and the rules of `adjustPictureSources`, and receives `adaptMediaQuery` as text as well.
 *
 * @param adapt - `adaptMediaQuery`.
 */
export function showStoredColorSchemeEarly(adapt: typeof adaptMediaQuery): void {
  try {
    const choice = localStorage.getItem('dbf-color-scheme')
    if (choice !== 'light' && choice !== 'dark') return
    const root = document.documentElement
    root.setAttribute('data-dbf-color-scheme', choice)
    // A contrast theme decides: pictures keep their own media queries.
    if (window.matchMedia('(forced-colors: active)').matches) return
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
    observer.observe(root, { childList: true, subtree: true })
    document.addEventListener('DOMContentLoaded', () => observer.disconnect())
  } catch {
    // Storage is blocked: the setting of the device applies.
  }
}
