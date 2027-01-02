<script setup lang="ts">
/**
 * Frame of every page of the manual: a skip link, the header with the logo, the switch for light and
 * dark mode and the button for more contrast, the chapter navigation, the in-page navigation ("Auf dieser Seite"), the
 * content of the page and the footer with the legal links. Both navigations fold on narrow screens and
 * stand open beside the content on wide ones. CSS alone does that (`navigation-menu-open` in the CSS
 * package): they are closed in the HTML, work without JavaScript, and the page does not jump when the
 * scripts arrive. A script only repeats it in the HTML (`tellWhatIsOpen()`).
 */
import { computed, nextTick, onBeforeMount, onMounted, onUnmounted, ref, watch } from 'vue'
import { Content, useData, useRoute, useRouter, withBase } from 'vitepress'
import { DbfColorSchemeSwitch, DbfContrastSwitch } from '@digitale-barrierefreiheit/vue'
import countHeldKeyOnce from 'page-scripts:disclosure'
import { clearStatus, copyAsPlainCode, copyCode } from './code-copy'
import { focusText, rememberPage, restorePage, setOpen, type FoldingNavigation } from './page-return'
import { usePicturesInChosenMode } from './picture-sources'

/** A link of the chapter navigation. */
interface ChapterLink {
  /** Text of the link. */
  text: string
  /** Path of the page. */
  link: string
  /** Language of the text, where it is not German: the English name of a component (D-076). */
  lang?: string
}

/** A chapter of the manual with its pages. */
interface Chapter {
  /** Name of the chapter. */
  text: string
  /** Pages of the chapter. */
  items: ChapterLink[]
}

/** A heading of the page, as collected at build time (`markdown.headers` in the config). */
interface Heading {
  /** Level of the heading, 2 for h2. */
  level: number
  /** Text of the heading. */
  title: string
  /** The same as HTML, with the language of words and the optical separators (config.ts). */
  titleHtml?: string
  /** Fragment link to the heading, e.g. `#varianten`. */
  link: string
  /** Headings one level below. */
  children: Heading[]
}

/** Page data and the theme configuration of VitePress. */
const { page, theme, frontmatter } = useData()
const route = useRoute()
const router = useRouter()
usePicturesInChosenMode()

/** Chapters of the manual, from the sidebar configuration. */
const chapters = computed<Chapter[]>(() => theme.value.sidebar ?? [])

/** From these widths on a navigation stands beside the content: the chapter and the in-page navigation. */
const CHAPTERS_BESIDE = '(min-width: 64rem)'
const OUTLINE_BESIDE = '(min-width: 80rem)'

/**
 * Holds the section in its place to which the address leads while the scripts of a page start: something above it can
 * get lower then, such as the box of a Selection List that ends in the middle of a row, and pull it out of the window.
 * Browsers hold it themselves, but Safari 27.2 does not where a container (`container-type`) is a direct sibling of
 * what changes or of an element around it, as on nearly every page, where code samples and tables are containers. So
 * the page follows a section that has moved, unless it has been scrolled by then, by the browser or by a person. It
 * does so only for a section that the browser has just put at the top of the window: after a reload it stands
 * elsewhere, and the browser brings people back to the place that they had reached.
 */
onBeforeMount(() => {
  const section = document.querySelector(':target')
  if (!section) return
  const from = section.getBoundingClientRect().top
  if (Math.abs(from - Number.parseFloat(getComputedStyle(section).scrollMarginTop)) > 2) return
  const scrolled = window.scrollY
  // The first frame shows what the scripts have changed, and the browser scrolls after that.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const moved = section.getBoundingClientRect().top - from
      if (window.scrollY === scrolled) window.scrollBy({ top: moved, behavior: 'instant' })
    }),
  )
})

/** The chapter navigation, which people open and close on narrow screens. */
const navigation = ref<HTMLDetailsElement>()
onMounted(() => {
  revealCurrentPage()
  for (const width of [CHAPTERS_BESIDE, OUTLINE_BESIDE])
    window.matchMedia(width).addEventListener('change', () => foldOrUnfold(width))
})

/**
 * Says in the HTML too that a navigation beside the content is open. CSS alone shows its entries there,
 * and nothing moves; but programs that check a page, such as axe, take the entries of a `<details>`
 * without `open` for hidden.
 *
 * @param close - Whether to close a navigation that folds, as at the start of a page. Without it, one that
 * people have opened before the scripts arrived stays open.
 */
function tellWhatIsOpen(close: boolean): void {
  for (const [box, beside] of foldingNavigations()) setOpen(box, beside, !close && box.open)
}

/**
 * Opens a navigation that has got room beside the content, and folds it once it has none any more, as when
 * people turn a tablet or enlarge the page. While it holds the focus it stays open and shows the entry with
 * the focus: a closed one would drop the focus to the start of the page.
 *
 * @param beside - The width from which on the navigation stands beside the content.
 */
function foldOrUnfold(beside: string): void {
  const box = foldingNavigations().find(([, width]) => width === beside)?.[0]
  if (!box) return
  const holdsFocus = box.contains(document.activeElement)
  setOpen(box, beside, holdsFocus)
  if (box === navigation.value) revealCurrentPage()
  // Last, because the list has just moved to the current page.
  if (holdsFocus) document.activeElement?.scrollIntoView({ block: 'nearest' })
}

/**
 * Finds the navigations of the page that fold in a narrow window.
 *
 * @returns Each with the width from which on it stands beside the content.
 */
function foldingNavigations(): FoldingNavigation[] {
  const all: [HTMLDetailsElement | undefined, string][] = [
    [navigation.value, CHAPTERS_BESIDE],
    [outlineDisclosure.value, OUTLINE_BESIDE],
  ]
  return all.filter((entry): entry is [HTMLDetailsElement, string] => !!entry[0])
}

/** What a navigation holds: names of chapters, and links. */
const ENTRIES = '.navigation-title, .navigation-list a'

/**
 * Shows where the current page belongs, where the chapter navigation stands beside the content (from
 * 64 rem on) and is taller than the window, so that it scrolls on its own. It starts at its first entry
 * if the whole chapter of the page is in view then, else at the title of that chapter. Where the chapter is
 * higher than the window, the list goes on until the link stands in view with one more line. A list under
 * the pointer stays where people have scrolled it while the link is in view, or the link would slip away
 * that somebody has just clicked. Moves only the navigation, never the page or the focus, and without
 * animation.
 *
 * At the top of a page the navigation begins below the header and reaches below the window by as
 * much as it begins lower than where it sticks, so that its last links could not scroll into the
 * window: that much room at the end of its list lets them. The link is placed where the window
 * shows it at the top of the page, which it also shows once the page has scrolled and the
 * navigation sticks. The place is measured from the column of the navigation, which does not
 * stick, so that it holds whether or not the page has scrolled yet after a move to another page.
 */
function revealCurrentPage(): void {
  const box = navigation.value
  const column = box?.parentElement
  if (!box || !column || !window.matchMedia(CHAPTERS_BESIDE).matches) return
  const place = box.scrollTop
  box.style.removeProperty('--dbf-list-height')
  const start = column.getBoundingClientRect().top + window.scrollY + parseFloat(getComputedStyle(column).paddingTop)
  const overhang = Math.max(0, start - parseFloat(getComputedStyle(box).top))
  box.style.setProperty('--dbf-list-room', `${overhang}px`)
  const link = box.querySelector('[aria-current="page"]')
  if (link) {
    const shown = Math.min(box.clientHeight, window.innerHeight - start)
    const placeOf = placesIn(box)
    const current = placeOf(link)
    const isInView = current.start > place - 1 && current.end < place + shown + 1
    if (isInView && box.matches(':hover')) return showFrom(box, place)
    const chapter = link.closest('.navigation-list')!
    const title = placeOf(chapter.previousElementSibling!).start
    const { end } = placeOf(chapter)
    // One more line of room, so that the next entry shows that the list goes on.
    const least = current.end + link.getBoundingClientRect().height - shown
    box.scrollTop = [0, title].find((start) => end - start <= shown) ?? Math.max(title, least)
  }
  fitToEntries(box)
}

/**
 * Tells where something stands in the list of a navigation that scrolls on its own, however far it is scrolled.
 *
 * @param box - The navigation.
 * @returns Reads where an entry or a list of the navigation begins and ends, in px from the start of all, with the room
 * for the focus ring of an entry at the edge of the box, which its padding holds.
 */
function placesIn(box: HTMLElement): (element: Element) => { start: number; end: number } {
  const origin = box.getBoundingClientRect().top - box.scrollTop
  const padding = parseFloat(getComputedStyle(box).paddingTop)
  return (element) => {
    const { top, bottom } = element.getBoundingClientRect()
    return { start: top - origin - padding, end: bottom - origin + padding }
  }
}

/**
 * Lets both edges of a navigation beside the content lie between two entries while its list is longer
 * than its box: the lines there show that the list goes on, and a line through the letters of an entry
 * looks like a fault. The list moves on to the start of the next entry, by less than an entry, and
 * the box ends after the last entry that is whole. Scrolled by hand, the list stops where people
 * leave it.
 *
 * @param box - The chapter navigation or the in-page navigation.
 */
function fitToEntries(box: HTMLElement): void {
  box.style.removeProperty('--dbf-list-height')
  // Half a pixel of tolerance: browsers round the place of a list that has scrolled.
  const next = [...box.querySelectorAll(ENTRIES)].map(placesIn(box)).find(({ start }) => start >= box.scrollTop - 0.5)
  showFrom(box, box.scrollTop > 0 && next ? next.start : box.scrollTop)
}

/**
 * Shows the list of a navigation from a place on, in a box that ends after the last entry that is whole, or as high as
 * the window allows where the list ends before that.
 *
 * @param box - The navigation.
 * @param from - How far the list is scrolled, in px.
 */
function showFrom(box: HTMLElement, from: number): void {
  box.style.removeProperty('--dbf-list-height')
  const end = box.scrollHeight
  if (end <= box.clientHeight + 1) return
  const most = from + box.clientHeight
  const ends = [...box.querySelectorAll(ENTRIES)].map(placesIn(box)).map((entry) => entry.end)
  const last = Math.max(...ends.filter((one) => one <= most + 0.5))
  const to = most >= end - 1 || last <= from ? end : last
  box.style.setProperty('--dbf-list-height', `${to - from}px`)
  box.scrollTop = from
}

/**
 * Fits the navigations beside the content again, at most once per frame: when the window changes its
 * height, and when a list does, such as one with an entry that wraps until Inter arrives. The list of the
 * chapters keeps its place while the pointer rests on it.
 */
let fitFrame = 0
function fitNavigationsLater(): void {
  cancelAnimationFrame(fitFrame)
  fitFrame = requestAnimationFrame(() => {
    for (const [box, width] of foldingNavigations()) {
      if (!window.matchMedia(width).matches) continue
      if (box === navigation.value && box.matches(':hover')) showFrom(box, box.scrollTop)
      else fitToEntries(box)
    }
  })
}

/**
 * Keeps the title of a menu in its place that somebody clicks, by a key too, while its list opens or closes above the
 * content. A browser would hold the text below instead, because neither navigation may hold the place of the page
 * (manual.css): once the logo was out of view, the list opened above the window, and people saw nothing of it. So the
 * browser holds nothing until the change is painted. Safari goes on holding what it has chosen before, whatever
 * `overflow-anchor` says, until something scrolls (read in the source of WebKit, measured in 27.2): one pixel and back is
 * enough, and nobody sees it.
 */
let holdFrame = 0
function holdTitle(): void {
  const { style } = document.documentElement
  const { scrollY } = window
  for (const top of [scrollY - 1, scrollY]) window.scrollTo({ top, behavior: 'instant' })
  style.overflowAnchor = 'none'
  cancelAnimationFrame(holdFrame)
  holdFrame = requestAnimationFrame(() => {
    holdFrame = requestAnimationFrame(() => (style.overflowAnchor = ''))
  })
}

/** Watches the lists of both navigations, whose heights change without the window. */
let listObserver: ResizeObserver | undefined
function watchLists(): void {
  listObserver?.disconnect()
  listObserver = new ResizeObserver(fitNavigationsLater)
  for (const [box] of foldingNavigations())
    for (const list of box.querySelectorAll(':scope > .navigation-list')) listObserver.observe(list)
}

/**
 * Places the list of the chapter navigation once more when the fonts are there. Before that, entries
 * that wrap push the link of the current page down, and the list would stay scrolled by an entry or
 * two although the link has room without that. As soon as people use the list, it stays where it is.
 */
let chaptersInUse = false
function placeChapterNavigation(): void {
  if (!navigation.value || chaptersInUse) return
  navigation.value.scrollTop = 0
  revealCurrentPage()
}

/**
 * Builds the id of a chapter title from its name.
 *
 * @param text - Name of the chapter.
 * @returns An id such as `kapitel-marke`.
 */
function chapterId(text: string): string {
  return 'kapitel-' + text.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-')
}

/** Whether the page is the start page, which has its own wide layout. */
const isHome = computed(() => frontmatter.value.layout === 'home')

/**
 * Deepest heading level of the in-page navigation: the page's `outline` (2, 3, [2, 3] or
 * 'deep'), else the theme's (2: only h2).
 */
const outlineDepth = computed<number>(() => {
  const setting = frontmatter.value.outline ?? theme.value.outline ?? 2
  if (setting === 'deep') return 3
  return Array.isArray(setting) ? setting[1] : Number(setting)
})

/**
 * Removes headings below the deepest level of the in-page navigation.
 *
 * @param headings - Headings of one level with their children.
 * @returns The headings to show.
 */
function limit(headings: Heading[]): Heading[] {
  return headings
    .filter((heading) => heading.level <= outlineDepth.value)
    .map((heading) => ({ ...heading, children: limit(heading.children ?? []) }))
}

/** Headings of the in-page navigation. */
const outline = computed<Heading[]>(() => limit((page.value.headers ?? []) as Heading[]))

/**
 * Title of a heading in the in-page navigation: the HTML that the build made from the Markdown of
 * the manual (config.ts, `titleHtml`), which keeps the language of words. The plain title is
 * escaped like text in VitePress, which keeps entities as written in the Markdown.
 *
 * @param heading - A heading of the page.
 * @returns The title as HTML.
 */
function titleOf(heading: Heading): string {
  return (
    heading.titleHtml ??
    heading.title.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/&(?![\w#]+;)/g, '&amp;')
  )
}

/**
 * Whether the page shows the in-page navigation: on by default (`aside: true`), off on the start
 * page, with `aside: false` and on pages with fewer than three sections.
 */
const showOutline = computed(
  () =>
    !isHome.value &&
    (frontmatter.value.aside ?? theme.value.aside ?? true) !== false &&
    outline.value.length >= 3,
)

/** The in-page navigation, which folds on narrow screens like the chapter navigation. */
const outlineDisclosure = ref<HTMLDetailsElement>()

/** Fragment link of the section being read, marked in the in-page navigation. */
const currentSection = ref('')

/**
 * Finds the section being read: the last heading of the navigation that has scrolled past the
 * upper third of the window, or the last heading once the page is scrolled to its end.
 */
function findCurrentSection(): void {
  const links = outline.value.flatMap((heading) => [heading, ...heading.children]).map((h) => h.link)
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  let current = ''
  for (const link of links) {
    const target = document.getElementById(decodeURIComponent(link.slice(1)))
    if (target && target.getBoundingClientRect().top < window.innerHeight / 3) current = link
  }
  currentSection.value = atEnd && current ? links[links.length - 1] : current
}

/**
 * Keeps the marked link visible when the in-page navigation is taller than the window and scrolls
 * on its own. Moves only the navigation, never the page, and without animation.
 */
function revealCurrentLink(): void {
  const box = outlineDisclosure.value
  const link = box?.querySelector('[aria-current="location"]')
  if (!box || !link || !wideScreen?.matches) return
  const visible = box.getBoundingClientRect()
  const item = link.getBoundingClientRect()
  if (item.top < visible.top) box.scrollTop -= visible.top - item.top + item.height
  else if (item.bottom > visible.bottom) box.scrollTop += item.bottom - visible.bottom + item.height
  else return
  fitToEntries(box)
}
watch(currentSection, () => nextTick(revealCurrentLink))

/**
 * Brings an entry of a navigation that the Tab key reaches into view with its whole focus ring: at the edge
 * of a list that scrolls on its own, Firefox shows only a part of it.
 *
 * @param event - The focus has come to an element of the page.
 */
function showWholeEntry({ target }: FocusEvent): void {
  if (!(target instanceof Element) || !target.matches(':focus-visible')) return
  if (foldingNavigations().some(([box]) => box.contains(target))) target.scrollIntoView({ block: 'nearest' })
}

/** Recomputes the current section at most once per frame while scrolling. */
let scrollFrame = 0
function onScroll(): void {
  cancelAnimationFrame(scrollFrame)
  scrollFrame = requestAnimationFrame(findCurrentSection)
}
/** Whether the in-page navigation stands beside the content, where it can scroll on its own. */
let wideScreen: MediaQueryList | undefined

/**
 * Starts a new page as if the browser had loaded it (docs/komponenten/navigation.md): the manual changes
 * its pages without a reload, and the link that people have followed stays or disappears with the old
 * page. On narrow screens both navigations close, so that the new page begins below the header. The
 * focus moves to its title: screen readers read it, and the Tab key goes on from there. A link to a
 * section moves the focus to the heading of that section itself (router of VitePress). A page that people
 * have come back to is no new one: `restorePage()` shows it as they left it.
 */
function beginPage(): void {
  if (isReturning) return
  tellWhatIsOpen(true)
  const title = document.querySelector<HTMLElement>('main h1')
  if (title && !location.hash) focusText(title)
}

/** Whether people have come to the page with „Zurück“ or „Vorwärts“ and had left it by a link before. */
let isReturning = false
function noticeReturn({ state }: PopStateEvent): void {
  isReturning = state?.scrollPosition !== undefined
}

/**
 * Remembers a page that people leave by a link of an example to its own section, such as a name of Tabs in a
 * narrow column: the router leaves these links to the browser (`vp-raw`) and saves no place for them, so that
 * „Zurück“ would lead to the top of the page. A script of the example that has shown the section in its place
 * has already answered the click.
 */
function rememberExample(event: MouseEvent): void {
  if (event.defaultPrevented || !(event.target instanceof Element)) return
  const link = event.target.closest<HTMLAnchorElement>('.vp-raw a[href^="#"]')
  if (!link) return
  rememberPage(link.href, foldingNavigations())
  history.replaceState({ ...history.state, scrollPosition: window.scrollY }, '')
}

/** When the page has changed last, as `performance.now()` tells it. */
let changedAt = -Infinity

/** Remembers each page that people leave by a link, and restores it when they come back. */
function watchHistory(): void {
  // Before the router, which listens to the same event and begins to change the page at once.
  window.addEventListener('popstate', noticeReturn, { capture: true })
  window.addEventListener('click', rememberExample)
  router.onBeforeRouteChange = (address) => {
    // One press counts once in the column beside the text. A new page begins at its top, where the column stands lower
    // than beside a text that somebody was reading: the second click of a double click would follow another link.
    const isInColumn = window.matchMedia(CHAPTERS_BESIDE).matches && navigation.value?.matches(':hover')
    if (isInColumn && performance.now() - changedAt < 500) return false
    isReturning = false
    rememberPage(address, foldingNavigations())
  }
  router.onAfterRouteChange = async (address) => {
    // Somebody who goes back twice, faster than the pages arrive, has left the first of them again.
    const isLeft = normalize(new URL(address, location.href).pathname) !== normalize(location.pathname)
    if (!isReturning || isLeft) return
    // The router scrolls once the page has changed. It takes the top of a page for no place at all and leads to
    // the section of the address there, a frame later.
    await nextTick()
    if (history.state?.scrollPosition === 0 && location.hash) await new Promise(requestAnimationFrame)
    restorePage(foldingNavigations())
    isReturning = false
  }
}

/**
 * A table region is a tab stop and a landmark only while its table is wider than the region; code
 * wraps and never scrolls (D-065). A region with nothing to scroll would be an empty stop for keyboard users and a
 * needless landmark (Review 1b). The HTML marks every region, so that each one works without
 * JavaScript; its name waits in `data-region-name` while the region does not scroll. A region
 * that has the focus keeps role, name and tab stop until the focus leaves it: taking them away
 * would drop the focus to the page (2.4.3, 2.4.7), e.g. when a phone turns or the text gets smaller.
 */
const REGIONS = '.table-scroll'
let regionObserver: ResizeObserver | undefined
function updateRegion(region: HTMLElement): void {
  region.dataset.regionName ??= region.getAttribute('aria-label') ?? ''
  const fits = region.scrollWidth <= region.clientWidth + 1
  // Only then does the head of a Data Table stay in view (D-099): a region that can scroll would hold it. Its height
  // keeps what gets the focus below it.
  region.toggleAttribute('data-fits', fits)
  region.style.setProperty('--dbf-table-head', `${region.querySelector('thead')?.offsetHeight ?? 0}px`)
  if (!fits) {
    region.setAttribute('role', 'region')
    region.setAttribute('aria-label', region.dataset.regionName)
    region.tabIndex = 0
  } else if (region === document.activeElement) {
    region.addEventListener('focusout', updateRegionLater, { once: true })
  } else {
    region.removeAttribute('role')
    region.removeAttribute('aria-label')
    region.removeAttribute('tabindex')
  }
}
/** Checks a region again once the focus has moved on, after the event that announced it. */
function updateRegionLater(event: FocusEvent): void {
  const region = event.currentTarget as HTMLElement
  setTimeout(() => updateRegion(region))
}
function watchRegions(): void {
  regionObserver?.disconnect()
  regionObserver = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      const region = target.closest<HTMLElement>(REGIONS)
      if (region) updateRegion(region)
    }
  })
  for (const region of document.querySelectorAll<HTMLElement>(REGIONS)) {
    // The table changes its width without the region when fonts load or text is zoomed.
    regionObserver.observe(region)
    const content = region.querySelector(':scope > table')
    if (content) regionObserver.observe(content)
    // The observer says nothing about a table in a closed area until somebody opens that.
    if (region.checkVisibility?.() === false) updateRegion(region)
  }
}

onMounted(() => {
  // The buttons „Code kopieren“ appear only where the browser offers a clipboard.
  if (navigator.clipboard?.writeText) {
    document.documentElement.dataset.codeCopy = 'ready'
    document.addEventListener('click', copyCode)
  }
  // A selection of code copies as the code it shows, in every browser.
  document.addEventListener('copy', copyAsPlainCode)
  // A held Enter key opens or closes a title once, or the window would flash (2.3.1): the script that the page of the
  // Disclosure prints, for the menus of the manual and all of its examples.
  countHeldKeyOnce()
  wideScreen = window.matchMedia(OUTLINE_BESIDE)
  tellWhatIsOpen(false)
  watchHistory()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', fitNavigationsLater)
  watchLists()
  for (const use of ['wheel', 'touchstart', 'pointerdown', 'focusin'])
    navigation.value?.addEventListener(use, () => (chaptersInUse = true), { once: true, passive: true })
  document.addEventListener('focusin', showWholeEntry)
  void document.fonts.ready.then(placeChapterNavigation)
  findCurrentSection()
  watchRegions()
})
onUnmounted(() => {
  window.removeEventListener('popstate', noticeReturn, { capture: true })
  window.removeEventListener('click', rememberExample)
  document.removeEventListener('focusin', showWholeEntry)
  document.removeEventListener('click', copyCode)
  document.removeEventListener('copy', copyAsPlainCode)
  window.removeEventListener('resize', fitNavigationsLater)
  listObserver?.disconnect()
  window.removeEventListener('scroll', onScroll)
  regionObserver?.disconnect()
})
watch(
  () => route.path,
  () =>
    nextTick(() => {
      changedAt = performance.now()
      clearStatus()
      beginPage()
      findCurrentSection()
      watchRegions()
      watchLists()
      revealCurrentPage()
    }),
)

/**
 * Normalizes a path for comparison: no `.html`, no `index`, no trailing slash.
 *
 * @param path - Path of a page or link.
 * @returns The normalized path.
 */
function normalize(path: string): string {
  return (
    '/' +
    path
      .replace(/\.(md|html)$/, '')
      .replace(/(^|\/)index$/, '')
      .replace(/^\/|\/$/g, '')
  )
}

/**
 * Tells whether a link of the chapter navigation leads to the current page.
 *
 * @param link - Path of the link.
 * @returns Whether it is the current page.
 */
function isCurrent(link: string): boolean {
  return normalize(page.value.relativePath) === normalize(link)
}
</script>

<template>
  <a href="#inhalt" class="skip-link">Zum Inhalt springen</a>
  <header class="manual-header">
    <div class="manual-header-bar" :class="{ 'is-documentation': !isHome }">
      <a :href="withBase('/')" class="manual-logo" rel="home">
        <img
          class="in-light-mode"
          :src="withBase('/brand/logo/logo-wordmark_light.svg')"
          alt="Digitale Barrierefreiheit e.V. &ndash; Startseite des Design-Systems"
          width="200"
          height="45"
        />
        <img
          class="in-dark-mode"
          :src="withBase('/brand/logo/logo-wordmark_dark.svg')"
          alt="Digitale Barrierefreiheit e.V. &ndash; Startseite des Design-Systems"
          width="200"
          height="45"
          loading="lazy"
        />
      </a>
      <div class="manual-name-and-settings">
        <p class="manual-name">Design-System</p>
        <div class="appearance">
          <DbfColorSchemeSwitch hide-legend />
          <DbfContrastSwitch hide-label />
        </div>
      </div>
    </div>
  </header>

  <div class="manual-body" :class="{ 'is-home': isHome }">
    <nav class="navigation chapter-navigation" aria-label="Kapitel">
      <details ref="navigation" class="navigation-menu">
        <summary class="navigation-menu-title" @click="holdTitle">Kapitel</summary>
        <template v-for="chapter in chapters" :key="chapter.text">
          <p :id="chapterId(chapter.text)" class="navigation-title">{{ chapter.text }}</p>
          <ul class="navigation-list" :aria-labelledby="chapterId(chapter.text)">
            <li v-for="item in chapter.items" :key="item.link">
              <a
                :href="withBase(item.link)"
                :lang="item.lang"
                :aria-current="isCurrent(item.link) ? 'page' : undefined"
                >{{ item.text }}</a
              >
            </li>
          </ul>
        </template>
      </details>
    </nav>

    <nav v-if="showOutline" class="navigation navigation-secondary page-outline" aria-label="Auf dieser Seite">
      <details ref="outlineDisclosure" class="navigation-menu">
        <summary class="navigation-menu-title" @click="holdTitle">Auf dieser Seite</summary>
        <p class="navigation-title page-outline-title" aria-hidden="true">Auf dieser Seite</p>
        <ul class="navigation-list">
          <li v-for="heading in outline" :key="heading.link">
            <a
              :href="heading.link"
              :aria-current="currentSection === heading.link ? 'location' : undefined"
              v-html="titleOf(heading)"
            ></a>
            <ul v-if="heading.children.length" class="navigation-list">
              <li v-for="child in heading.children" :key="child.link">
                <a
                  :href="child.link"
                  :aria-current="currentSection === child.link ? 'location' : undefined"
                  v-html="titleOf(child)"
                ></a>
              </li>
            </ul>
          </li>
        </ul>
      </details>
    </nav>

    <main id="inhalt" class="manual-main" tabindex="-1">
      <Content :class="isHome ? 'home' : 'prose'" />
    </main>
  </div>

  <footer class="manual-footer">
    <div class="manual-footer-content" :class="{ 'is-documentation': !isHome }">
      <p>
        <!-- One line: Vue drops spaces between elements that a line break follows. -->
        <strong>Digitale Barrierefreiheit e.V.</strong> <span class="manual-footer-separator">&middot;</span> Design-System
      </p>
      <nav class="navigation navigation-row navigation-secondary" aria-label="Rechtliches">
        <ul class="navigation-list">
          <li><a href="https://digitale-barrierefreiheit.org/legal-notice">Impressum</a></li>
          <li><a href="https://digitale-barrierefreiheit.org/privacy-policy">Datenschutz</a></li>
          <li>
            <a href="https://digitale-barrierefreiheit.org/accessibility-statement"
              >Erklärung zur Barrierefreiheit</a
            >
          </li>
          <li>
            <a :href="withBase('/lizenzen')" :aria-current="isCurrent('/lizenzen') ? 'page' : undefined">Lizenzen</a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
  <!-- Status line of the page: screen readers read out what the manual confirms, e.g. a copy. -->
  <p id="manual-status" class="visually-hidden" role="status"></p>
</template>
