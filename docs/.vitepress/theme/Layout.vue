<script setup lang="ts">
/**
 * Frame of every page of the manual: a skip link, the header with the logo, the chapter
 * navigation, the content of the page and the footer with the legal links. The chapter navigation
 * is a native disclosure on narrow screens, so that it works without JavaScript.
 */
import { computed, onMounted, ref } from 'vue'
import { Content, useData, withBase } from 'vitepress'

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

/** Page data and the theme configuration of VitePress. */
const { page, theme, frontmatter } = useData()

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
    <div class="manual-header-bar">
      <a :href="withBase('/')" class="manual-logo" rel="home">
        <picture>
          <source
            srcset="/brand/logo/logo-wordmark_dark.svg"
            media="screen and (prefers-color-scheme: dark)"
          />
          <img
            src="/brand/logo/logo-wordmark_light.svg"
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

    <main id="inhalt" class="manual-main" tabindex="-1">
      <Content :class="isHome ? 'home' : 'prose'" />
    </main>
  </div>

  <footer class="manual-footer">
    <div class="manual-footer-content">
      <p><strong>Digitale Barrierefreiheit e.V.</strong> &middot; Design-System</p>
      <nav aria-label="Rechtliches">
        <ul>
          <li><a href="https://digitale-barrierefreiheit.org/legal-notice">Impressum</a></li>
          <li><a href="https://digitale-barrierefreiheit.org/privacy-policy">Datenschutz</a></li>
          <li>
            <a href="https://digitale-barrierefreiheit.org/accessibility-statement"
              >Erklärung zur Barrierefreiheit</a
            >
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
