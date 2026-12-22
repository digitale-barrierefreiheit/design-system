<script setup lang="ts">
/**
 * Frame of every page of the manual: a skip link, the header with the logo and the switch for
 * light and dark mode, the chapter navigation, the in-page navigation ("Auf dieser Seite"), the
 * content of the page and the footer with the legal links. Both navigations are native disclosures on narrow screens and plain lists
 * beside the content on wide screens, so that they work without JavaScript.
 */
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Content, useData, useRoute, withBase } from 'vitepress'
import ColorSchemeSwitch from './components/ColorSchemeSwitch.vue'
import { countAfterReset, countOnInput, leaveCount, showCounts, watchCount } from './character-count'
import { clearStatus, copyAsPlainCode, copyCode } from './code-copy'
import { switchOnEnter } from './enter-key'
import { goToField } from './error-summary'
import { chooseOnTab } from './tab-key'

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

/** Chapters of the manual, from the sidebar configuration. */
const chapters = computed<Chapter[]>(() => theme.value.sidebar ?? [])

/**
 * Opens or closes one of the two navigations and keeps the content where the reader sees it: on a
 * phone, a link to a section led two windows too far in WebKit once the scripts had arrived and
 * closed the navigations above the content. Other browsers hold the place themselves
 * (`overflow-anchor`), but none of them moves the page again after this function has done it. At the
 * top of the page nothing scrolls, and the content moves up to the header.
 *
 * @param disclosure - The navigation, if the page shows it.
 * @param open - Whether it is open from now on.
 */
function setOpen(disclosure: HTMLDetailsElement | undefined, open: boolean): void {
  if (!disclosure || disclosure.open === open) return
  const content = document.getElementById('inhalt')
  const before = content?.getBoundingClientRect().top ?? 0
  disclosure.open = open
  if (content) window.scrollBy({ top: content.getBoundingClientRect().top - before, behavior: 'instant' })
}

/**
 * The chapter navigation is open in the HTML, so that it works without JavaScript. With
 * JavaScript, it starts closed on narrow screens, so that the content is not pushed far down.
 */
const navigation = ref<HTMLDetailsElement>()
onMounted(() => {
  const narrow = window.matchMedia('(max-width: 63.99rem)')
  const update = (): void => {
    // On wide screens the summary is hidden, so the navigation must always be open there.
    setOpen(navigation.value, !narrow.matches)
    revealCurrentPage()
  }
  update()
  narrow.addEventListener('change', update)
})

/**
 * Keeps the link of the current page in view where the chapter navigation stands beside the
 * content (from 64 rem on) and is taller than the window, so that it scrolls on its own. Moves
 * only the navigation, never the page or the focus, and without animation.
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
  if (!box || !column || !window.matchMedia('(min-width: 64rem)').matches) return
  box.style.removeProperty('--dbf-chapter-height')
  const start = column.getBoundingClientRect().top + window.scrollY + parseFloat(getComputedStyle(column).paddingTop)
  const overhang = Math.max(0, start - parseFloat(getComputedStyle(box).top))
  box.style.setProperty('--dbf-chapter-room', `${overhang}px`)
  const link = box.querySelector('[aria-current="page"]')
  if (link) {
    const shown = Math.min(box.clientHeight, window.innerHeight - start)
    const item = link.getBoundingClientRect()
    const itemStart = item.top - box.getBoundingClientRect().top + box.scrollTop
    // One more line of room, so that the next entry shows that the list goes on.
    if (itemStart + 2 * item.height > box.scrollTop + shown) box.scrollTop = itemStart + 2 * item.height - shown
    else if (itemStart - item.height < box.scrollTop) box.scrollTop = Math.max(0, itemStart - item.height)
  }
  fitChapterNavigation()
}

/**
 * Lets both edges of the chapter navigation lie between two entries while its list is longer than
 * its box: the lines there show that the list goes on, and a line through the letters of an entry
 * looks like a fault. The list moves on to the start of the next entry, by less than an entry, and
 * the box ends after the last entry that is whole. Scrolled by hand, the list stops where people
 * leave it.
 */
function fitChapterNavigation(): void {
  const box = navigation.value
  if (!box || !window.matchMedia('(min-width: 64rem)').matches) return
  box.style.removeProperty('--dbf-chapter-height')
  const end = box.scrollHeight
  if (end <= box.clientHeight + 1) return
  const origin = box.getBoundingClientRect().top - box.scrollTop
  // The padding of the box holds the focus ring of an entry at its edge.
  const padding = parseFloat(getComputedStyle(box).paddingTop)
  const entries = [...box.querySelectorAll('.chapter-title, .chapter a')].map((entry) => {
    const { top, bottom } = entry.getBoundingClientRect()
    return { start: top - origin - padding, end: bottom - origin + padding }
  })
  // Half a pixel of tolerance: browsers round the place of a list that has scrolled.
  const next = entries.find(({ start }) => start >= box.scrollTop - 0.5)
  const from = box.scrollTop > 0 && next ? next.start : box.scrollTop
  const last = entries.filter((entry) => entry.end <= from + box.clientHeight + 0.5).at(-1)
  const to = from + box.clientHeight >= end - 1 || !last ? end : last.end
  box.style.setProperty('--dbf-chapter-height', `${to - from}px`)
  box.scrollTop = from
}

/**
 * Fits the chapter navigation again, at most once per frame: when the window changes its height, and
 * when an entry does, such as one that wraps until Inter arrives.
 */
let fitFrame = 0
function fitChapterNavigationLater(): void {
  cancelAnimationFrame(fitFrame)
  fitFrame = requestAnimationFrame(fitChapterNavigation)
}
let chapterObserver: ResizeObserver | undefined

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
 * @returns The title as HTML. It wraps in a span: the link is a flex box, which would make each
 *   of its children a box of its own.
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

/** The in-page navigation, closed on narrow screens like the chapter navigation. */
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
}
watch(currentSection, () => nextTick(revealCurrentLink))

/** Recomputes the current section at most once per frame while scrolling. */
let scrollFrame = 0
function onScroll(): void {
  cancelAnimationFrame(scrollFrame)
  scrollFrame = requestAnimationFrame(findCurrentSection)
}
/**
 * Opens the in-page navigation where it stands beside the content (from 80 rem on) and closes it
 * on narrower screens, where it is a disclosure above the content. Without JavaScript it is open.
 */
let wideScreen: MediaQueryList | undefined
function placeOutline(): void {
  if (wideScreen) setOpen(outlineDisclosure.value, wideScreen.matches)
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
  if (region.scrollWidth > region.clientWidth + 1) {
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
  }
}

/**
 * A checkbox of an example that frees a field (`data-enables` with the id of the field), as the
 * form it shows would: checked, the field is available and reports `aria-invalid="false"` like
 * every field until a check; unchecked, it is disabled again and carries no such state (D-071).
 * Without JavaScript the field stays unavailable.
 *
 * @param box - The checkbox.
 */
function enableField(box: HTMLInputElement): void {
  const field = document.getElementById(box.dataset.enables ?? '')
  if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement))
    return
  field.disabled = !box.checked
  if (box.checked) field.setAttribute('aria-invalid', 'false')
  else field.removeAttribute('aria-invalid')
}
/** Somebody has changed a checkbox anywhere on the page. */
function onChange({ target }: Event): void {
  if (target instanceof HTMLInputElement && target.dataset.enables) enableField(target)
}
/**
 * After „Zurück“ the browser restores what was checked, without a `change`: the field would stay
 * unavailable below a checked box. The page shows (`pageshow`) once everything is restored.
 */
function restoreFields(): void {
  document.querySelectorAll<HTMLInputElement>('input[data-enables]').forEach(enableField)
  showCounts()
}

onMounted(() => {
  // The buttons „Code kopieren“ appear only where the browser offers a clipboard.
  if (navigator.clipboard?.writeText) {
    document.documentElement.dataset.codeCopy = 'ready'
    document.addEventListener('click', copyCode)
  }
  // A selection of code copies as the code it shows, in every browser.
  document.addEventListener('copy', copyAsPlainCode)
  document.addEventListener('change', onChange)
  window.addEventListener('pageshow', restoreFields)
  document.addEventListener('keydown', switchOnEnter)
  document.addEventListener('keydown', chooseOnTab)
  document.addEventListener('click', goToField)
  document.addEventListener('input', countOnInput)
  document.addEventListener('focusin', watchCount)
  document.addEventListener('focusout', leaveCount)
  document.addEventListener('reset', countAfterReset)
  wideScreen = window.matchMedia('(min-width: 80rem)')
  wideScreen.addEventListener('change', placeOutline)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', fitChapterNavigationLater)
  chapterObserver = new ResizeObserver(fitChapterNavigationLater)
  navigation.value?.querySelectorAll('.chapter').forEach((chapter) => chapterObserver?.observe(chapter))
  for (const use of ['wheel', 'touchstart', 'pointerdown', 'focusin'])
    navigation.value?.addEventListener(use, () => (chaptersInUse = true), { once: true, passive: true })
  void document.fonts.ready.then(placeChapterNavigation)
  placeOutline()
  findCurrentSection()
  restoreFields()
  watchRegions()
})
onUnmounted(() => {
  document.removeEventListener('click', copyCode)
  document.removeEventListener('copy', copyAsPlainCode)
  document.removeEventListener('change', onChange)
  window.removeEventListener('pageshow', restoreFields)
  window.removeEventListener('resize', fitChapterNavigationLater)
  chapterObserver?.disconnect()
  document.removeEventListener('keydown', switchOnEnter)
  document.removeEventListener('keydown', chooseOnTab)
  document.removeEventListener('click', goToField)
  document.removeEventListener('input', countOnInput)
  document.removeEventListener('focusin', watchCount)
  document.removeEventListener('focusout', leaveCount)
  document.removeEventListener('reset', countAfterReset)
  wideScreen?.removeEventListener('change', placeOutline)
  window.removeEventListener('scroll', onScroll)
  regionObserver?.disconnect()
})
watch(
  () => route.path,
  () =>
    nextTick(() => {
      clearStatus()
      showCounts()
      placeOutline()
      findCurrentSection()
      watchRegions()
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
        <picture>
          <source
            :srcset="withBase('/brand/logo/logo-wordmark_dark.svg')"
            media="screen and (prefers-color-scheme: dark)"
          />
          <img
            :src="withBase('/brand/logo/logo-wordmark_light.svg')"
            alt="Logo des Vereins Digitale Barrierefreiheit e.V. &ndash; Startseite des Design-Systems"
            width="200"
            height="45"
          />
        </picture>
      </a>
      <div class="manual-name-and-settings">
        <p class="manual-name">Design-System</p>
        <ColorSchemeSwitch />
      </div>
    </div>
  </header>

  <div class="manual-body" :class="{ 'is-home': isHome }">
    <nav class="chapter-navigation" aria-label="Kapitel">
      <details ref="navigation" class="chapter-disclosure" open>
        <summary>Kapitel</summary>
        <div v-for="chapter in chapters" :key="chapter.text" class="chapter">
          <p :id="chapterId(chapter.text)" class="chapter-title">{{ chapter.text }}</p>
          <ul :aria-labelledby="chapterId(chapter.text)">
            <li v-for="item in chapter.items" :key="item.link">
              <a
                :href="withBase(item.link)"
                :lang="item.lang"
                :aria-current="isCurrent(item.link) ? 'page' : undefined"
                >{{ item.text }}</a
              >
            </li>
          </ul>
        </div>
      </details>
    </nav>

    <nav v-if="showOutline" class="page-outline" aria-label="Auf dieser Seite">
      <details ref="outlineDisclosure" class="page-outline-disclosure" open>
        <summary>Auf dieser Seite</summary>
        <p class="page-outline-title" aria-hidden="true">Auf dieser Seite</p>
        <ul>
          <li v-for="heading in outline" :key="heading.link">
            <a :href="heading.link" :aria-current="currentSection === heading.link ? 'location' : undefined"
              ><span v-html="titleOf(heading)"></span
            ></a>
            <ul v-if="heading.children.length">
              <li v-for="child in heading.children" :key="child.link">
                <a :href="child.link" :aria-current="currentSection === child.link ? 'location' : undefined"
                  ><span v-html="titleOf(child)"></span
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
      <nav aria-label="Rechtliches">
        <ul>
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
