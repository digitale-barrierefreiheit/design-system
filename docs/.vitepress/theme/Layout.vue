<script setup lang="ts">
/**
 * Frame of every page of the manual: a skip link, the header with the logo, the chapter
 * navigation, the in-page navigation ("Auf dieser Seite"), the content of the page and the footer
 * with the legal links. Both navigations are native disclosures on narrow screens and plain lists
 * beside the content on wide screens, so that they work without JavaScript.
 */
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Content, useData, useRoute, withBase } from 'vitepress'

/** A link of the chapter navigation. */
interface ChapterLink {
  /** Text of the link. */
  text: string
  /** Path of the page. */
  link: string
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
 * The chapter navigation is open in the HTML, so that it works without JavaScript. With
 * JavaScript, it starts closed on narrow screens, so that the content is not pushed far down.
 */
const navigation = ref<HTMLDetailsElement>()
onMounted(() => {
  const narrow = window.matchMedia('(max-width: 63.99rem)')
  const update = (): void => {
    // On wide screens the summary is hidden, so the navigation must always be open there.
    if (navigation.value) navigation.value.open = !narrow.matches
  }
  update()
  narrow.addEventListener('change', update)
})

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
  if (outlineDisclosure.value && wideScreen) outlineDisclosure.value.open = wideScreen.matches
}

/**
 * A table region is a tab stop and a landmark only while its table is wider than the region. A
 * region with nothing to scroll would be an empty stop for keyboard users and a needless landmark
 * (Review 1b). The HTML marks every region, so that each one works without JavaScript; its name
 * waits in `data-region-name` while the region does not scroll.
 */
let regionObserver: ResizeObserver | undefined
function updateRegion(region: HTMLElement): void {
  region.dataset.regionName ??= region.getAttribute('aria-label') ?? ''
  if (region.scrollWidth > region.clientWidth + 1) {
    region.setAttribute('role', 'region')
    region.setAttribute('aria-label', region.dataset.regionName)
    region.tabIndex = 0
  } else {
    region.removeAttribute('role')
    region.removeAttribute('aria-label')
    region.removeAttribute('tabindex')
  }
}
function watchRegions(): void {
  regionObserver?.disconnect()
  regionObserver = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      const region = target.closest<HTMLElement>('.table-scroll')
      if (region) updateRegion(region)
    }
  })
  for (const region of document.querySelectorAll<HTMLElement>('.table-scroll')) {
    // The table changes its width without the region when fonts load or text is zoomed.
    regionObserver.observe(region)
    const table = region.querySelector('table')
    if (table) regionObserver.observe(table)
  }
}

onMounted(() => {
  wideScreen = window.matchMedia('(min-width: 80rem)')
  wideScreen.addEventListener('change', placeOutline)
  window.addEventListener('scroll', onScroll, { passive: true })
  placeOutline()
  findCurrentSection()
  watchRegions()
})
onUnmounted(() => {
  wideScreen?.removeEventListener('change', placeOutline)
  window.removeEventListener('scroll', onScroll)
  regionObserver?.disconnect()
})
watch(
  () => route.path,
  () =>
    nextTick(() => {
      placeOutline()
      findCurrentSection()
      watchRegions()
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
      <p class="manual-name">Design-System</p>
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
        <strong>Digitale Barrierefreiheit e.V.</strong>
        <span class="manual-footer-separator">&middot;</span>
        Design-System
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
</template>
