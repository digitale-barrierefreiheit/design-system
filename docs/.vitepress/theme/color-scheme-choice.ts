/**
 * The choice of the switch for light and dark mode in the header (D-064, D-075): reads and keeps
 * it, shows it on the page and follows other tabs.
 *
 * Arrow keys move through radio buttons and select every option they pass. The page shows a choice
 * of the arrow keys only when they have been released and have rested for a moment: an option
 * passed on the way never shows, and a dark page does not flash white on the way from „Wie dein
 * Gerät“ to „Dunkel“. A click shows its choice at once. Between two changes of the colors the page
 * waits at least half a second, so that it cannot flash (2.3.1). Whoever leaves the page before that keeps the choice.
 *
 * @module
 */
import { type Ref, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import {
  COLOR_SCHEME_KEY,
  type ColorScheme,
  adjustPictureSources,
  readColorScheme,
  showColorScheme,
  storeColorScheme,
} from './color-scheme'

/** Shortest time between two changes of the colors, in milliseconds. */
const PAUSE = 500

/** How long the arrow keys rest before the page shows their choice, in milliseconds. */
const REST = 300

/** The keys that move through the options and select them. */
const ARROW_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'])

/** What the switch needs to show and change the choice. */
export interface ColorSchemeChoice {
  /** The checked option. The page renders „Wie dein Gerät“; the stored choice follows on mounting. */
  choice: Ref<ColorScheme>
  /** Whether the switch works and shows the stored choice. */
  ready: Ref<boolean>
  /**
   * Holds back the choices of an arrow key until it is released.
   *
   * @param event - A key pressed in the options.
   */
  holdArrowKey(event: KeyboardEvent): void
  /**
   * Shows the choice of the arrow keys once all of them have been released and have rested. Other
   * keys, such as Shift, release nothing.
   *
   * @param event - A key released in the options; without it, every held arrow key counts as
   *   released.
   */
  releaseArrowKey(event?: KeyboardEvent): void
  /**
   * Releases a held arrow key when the focus leaves the options, because its release would happen
   * elsewhere. The arrow keys themselves move the focus between the options.
   *
   * @param event - The focus leaving an option.
   */
  leaveOptions(event: FocusEvent): void
}

/**
 * Connects the choice to the page while the component that calls it is mounted.
 *
 * @returns The choice and the handlers of its keys.
 */
export function useColorSchemeChoice(): ColorSchemeChoice {
  const choice = ref<ColorScheme>('auto')
  const ready = ref(false)

  /** The choice the page shows, which may lag behind `choice` by a pause or a rest. */
  let shown: ColorScheme = 'auto'

  /** Pending end of the current pause. */
  let pause: ReturnType<typeof setTimeout> | undefined

  /** Pending end of the rest after the last arrow key. */
  let rest: ReturnType<typeof setTimeout> | undefined

  /** The arrow keys held down in the options, by their code: a choice waits until all are released. */
  const heldArrowKeys = new Set<string>()

  /** Whether a contrast theme is active; it decides over the choice, also for pictures. */
  let contrastTheme: MediaQueryList | undefined

  /**
   * Shows the checked option, unless a pause runs or the arrow keys have not rested yet: the end of
   * the pause or of the rest shows it then. Only what the page shows is stored, so that other tabs
   * never follow an option that the arrow keys merely passed.
   */
  function show(): void {
    if (pause !== undefined || rest !== undefined || heldArrowKeys.size > 0 || choice.value === shown) return
    shown = choice.value
    storeColorScheme(shown)
    showColorScheme(shown)
    pause = setTimeout(() => {
      pause = undefined
      show()
    }, PAUSE)
  }

  /**
   * Takes over a choice made in another tab of the manual.
   *
   * @param event - Change of the storage.
   */
  function follow(event: StorageEvent): void {
    if (event.key !== COLOR_SCHEME_KEY && event.key !== null) return
    choice.value = readColorScheme()
  }

  /** Points the pictures of the page at the choice, or back at the device in a contrast theme. */
  function adjustPictures(): void {
    adjustPictureSources(document, shown)
  }

  function holdArrowKey(event: KeyboardEvent): void {
    if (!ARROW_KEYS.has(event.key)) return
    heldArrowKeys.add(event.code)
    clearTimeout(rest)
    rest = undefined
  }

  function releaseArrowKey(event?: KeyboardEvent): void {
    const released = event ? heldArrowKeys.delete(event.code) : heldArrowKeys.size > 0
    if (!event) heldArrowKeys.clear()
    if (!released || heldArrowKeys.size > 0) return
    clearTimeout(rest)
    rest = setTimeout(() => {
      rest = undefined
      show()
    }, REST)
  }

  function leaveOptions(event: FocusEvent): void {
    const options = event.currentTarget as HTMLElement
    if (event.relatedTarget instanceof Node && options.contains(event.relatedTarget)) return
    releaseArrowKey()
  }

  /** Shows and stores what still waits for the end of a pause or of a rest, because the page goes away. */
  function leavePage(): void {
    clearTimeout(pause)
    clearTimeout(rest)
    pause = rest = undefined
    heldArrowKeys.clear()
    show()
  }

  watch(choice, show)

  // A new page brings new pictures with their own media queries.
  const route = useRoute()
  watch(
    () => route.path,
    () => nextTick(adjustPictures),
  )

  onMounted(() => {
    shown = readColorScheme()
    showColorScheme(shown)
    choice.value = shown
    ready.value = true
    window.addEventListener('storage', follow)
    window.addEventListener('pagehide', leavePage)
    contrastTheme = window.matchMedia('(forced-colors: active)')
    contrastTheme.addEventListener('change', adjustPictures)
  })

  onUnmounted(() => {
    window.removeEventListener('storage', follow)
    window.removeEventListener('pagehide', leavePage)
    contrastTheme?.removeEventListener('change', adjustPictures)
    clearTimeout(pause)
    clearTimeout(rest)
  })

  return { choice, ready, holdArrowKey, releaseArrowKey, leaveOptions }
}
