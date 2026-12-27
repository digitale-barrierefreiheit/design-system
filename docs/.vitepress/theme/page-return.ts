/**
 * „Zurück“ leads people to the place that they had left, as a browser does with a page that it has kept: the
 * router of VitePress restores only how far the page was scrolled. Here the navigations that were open open
 * again, or the page would be shorter than when its place was saved, their lists stand where people had
 * scrolled them, and the focus goes to the link that people had followed, so that the Tab key and screen
 * readers go on from there (docs/komponenten/navigation.md).
 *
 * @module
 */

/** A navigation that folds, with the width from which on it stands beside the content and is always open. */
export type FoldingNavigation = readonly [box: HTMLDetailsElement, beside: string]

/**
 * Opens or closes a navigation that folds. Beside the content it is always open, and `data-has-room` says
 * that this script has opened it, not a person: once the room is gone, the CSS package hides its entries at
 * once, before the script comes to close it, so that the text below keeps its place. Where it scrolls on its
 * own there, Firefox would stop at it with the Tab key, although it has no name and nothing to press.
 *
 * @param box - The navigation.
 * @param beside - The width from which on it stands beside the content.
 * @param open - Whether it is open where it folds.
 */
export function setOpen(box: HTMLDetailsElement, beside: string, open: boolean): void {
  const hasRoom = window.matchMedia(beside).matches
  box.open = hasRoom || open
  box.toggleAttribute('data-has-room', hasRoom)
  if (hasRoom) box.tabIndex = -1
  else box.removeAttribute('tabindex')
}

/** What a page was like when people left it by a link. */
interface LeftPage {
  /** The link: its address as the page writes it, and its place among the links with that address. */
  link?: { href: string; index: number }
  /** Each navigation: whether it was open where it folds, and how far its list was scrolled. */
  navigations: { open: boolean; scrolled: number }[]
}

/** The pages that people have left, by the name of their entry in the history of the browser. */
const leftPages = new Map<string, LeftPage>()

/**
 * Names an entry of the history: by its address and by how far its page was scrolled, which the router
 * saves with the entry when people leave it.
 *
 * @param scrolled - How far the page was scrolled, in px.
 * @returns The name.
 */
const entryName = (scrolled: number): string =>
  `${location.pathname}${location.search}${location.hash} ${scrolled}`

/**
 * Finds the links of the page with an address.
 *
 * @param href - The address as the page writes it.
 * @returns The links in their order.
 */
const linksWith = (href: string): HTMLAnchorElement[] => [
  ...document.querySelectorAll<HTMLAnchorElement>(`a[href="${CSS.escape(href)}"]`),
]

/**
 * Tells whether an element stands in the window, also in part.
 *
 * @param element - An element of the page.
 * @returns Whether people can see it.
 */
function inWindow(element: Element): boolean {
  const { top, bottom } = element.getBoundingClientRect()
  return element.checkVisibility() && bottom > 0 && top < window.innerHeight
}

/**
 * Remembers the page before people leave it by a link. The link that they follow has the focus, except after
 * a click in Safari: there it is the first one in the window that leads to the new address.
 *
 * @param address - The address of the new page.
 * @param navigations - The navigations of the page that fold.
 */
export function rememberPage(address: string, navigations: FoldingNavigation[]): void {
  const place = ({ pathname, hash }: URL | HTMLAnchorElement): string =>
    pathname.replace(/(index)?(\.html)?$/, '') + hash
  const target = place(new URL(address, location.href))
  const focused = document.activeElement
  const link =
    focused instanceof HTMLAnchorElement
      ? focused
      : [...document.querySelectorAll<HTMLAnchorElement>('a[href]')].find(
          (other) => place(other) === target && inWindow(other),
        )
  const href = link?.getAttribute('href')
  leftPages.set(entryName(window.scrollY), {
    link: link && href ? { href, index: linksWith(href).indexOf(link) } : undefined,
    navigations: navigations.map(([box, beside]) => ({
      open: box.open && !window.matchMedia(beside).matches,
      scrolled: box.scrollTop,
    })),
  })
}

/**
 * Texts from which people can go on: whole examples, and code line by line. Every window full of a page holds
 * at least one of them, which a test checks on all pages.
 */
export const TEXTS = ':is(main, footer) :is(h1, h2, h3, p, li, dt, dd, tr, figure, .line)'

/**
 * Finds the text in the window from which people go on: the first heading that they see whole, else the
 * first other text that they see whole. Where the window shows only a part of one, as inside a long
 * paragraph or example, it is that one: anything is better than the start of the page.
 *
 * @returns The text, or nothing in an empty window.
 */
function firstTextInWindow(): HTMLElement | undefined {
  const texts = [...document.querySelectorAll<HTMLElement>(TEXTS)].filter(
    (text) =>
      !text.parentElement?.closest('.example') && text.textContent?.trim() && inWindow(text),
  )
  const beginning = texts.filter((text) => text.getBoundingClientRect().top >= 0)
  const whole = beginning.filter(
    (text) => text.getBoundingClientRect().bottom <= window.innerHeight,
  )
  return (
    whole.find((text) => /^H\d$/.test(text.tagName)) ?? whole[0] ?? beginning[0] ?? texts.at(-1)
  )
}

/**
 * Restores a page that people have come back to, once the router has shown it. Without the link – after a
 * reload in between, or where the page looks different now – the focus goes to a text in the window, never
 * to a place out of sight.
 *
 * @param navigations - The navigations of the page that fold.
 */
export function restorePage(navigations: FoldingNavigation[]): void {
  const scrolled: number = history.state?.scrollPosition ?? 0
  const left = leftPages.get(entryName(scrolled))
  for (const [index, [box, beside]] of navigations.entries()) {
    const before = left?.navigations[index]
    setOpen(box, beside, before?.open ?? false)
    if (before) box.scrollTop = before.scrolled
  }
  window.scrollTo({ top: scrolled, behavior: 'instant' })
  const link = left?.link && linksWith(left.link.href)[left.link.index]
  if (link && inWindow(link)) {
    link.focus({ preventScroll: true })
    return
  }
  const text = firstTextInWindow()
  if (text) focusText(text)
}

/**
 * Moves the focus to a text of the page that is no control, without scrolling. It takes the focus only this
 * once: the Tab key does not stop there.
 *
 * @param element - A heading or another text.
 */
export function focusText(element: HTMLElement): void {
  if (!element.hasAttribute('tabindex')) {
    element.tabIndex = -1
    element.addEventListener('blur', () => element.removeAttribute('tabindex'), { once: true })
  }
  element.focus({ preventScroll: true })
}
