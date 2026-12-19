<script setup lang="ts">
/**
 * Switch for light and dark mode (D-064): a disclosure button „Darstellung“ at the end of
 * the header shows three radio buttons in a group of the same name below it. „Wie dein Gerät“
 * follows the setting of the device; „Hell“ and „Dunkel“ override it and are kept on the device
 * (color-scheme.ts). The group is a setting of the radio button component: a `radiogroup` that
 * always has a value, so it is neither required nor optional (docs/komponenten/radiobutton.md).
 *
 * The HTML cannot know the stored choice, so the button stays invisible until the switch works.
 * Without JavaScript, on paper and in contrast themes, which decide by themselves, the switch is
 * missing (manual.css).
 *
 * Arrow keys move through radio buttons and select every option they pass. The page shows a choice
 * of the arrow keys only when they have been released and have rested for a moment: an option
 * passed on the way never shows, and a dark page does not flash white on the way from „Wie dein
 * Gerät“ to „Dunkel“. A click shows its choice at once. Between two changes of the colors the page
 * waits at least half a second, so that it cannot flash (2.3.1).
 */
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import {
  COLOR_SCHEME_KEY,
  type ColorScheme,
  adjustPictureSources,
  readColorScheme,
  showColorScheme,
  storeColorScheme,
} from '../color-scheme'

/** Shortest time between two changes of the colors, in milliseconds. */
const PAUSE = 500

/** How long the arrow keys rest before the page shows their choice, in milliseconds. */
const REST = 300

/** The keys that move through the options and select them. */
const ARROW_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'])

/** The options of the switch, in the order shown. */
const options: { value: ColorScheme; label: string }[] = [
  { value: 'auto', label: 'Wie dein Gerät' },
  { value: 'light', label: 'Hell' },
  { value: 'dark', label: 'Dunkel' },
]

/** The checked option. The page renders „Wie dein Gerät“; the stored choice follows on mounting. */
const choice = ref<ColorScheme>('auto')

/** Whether the options are shown. */
const open = ref(false)

/** The button that shows and hides the options. */
const button = ref<HTMLButtonElement>()

/** Whether the switch works and shows the stored choice. */
const ready = ref(false)

/** The choice the page shows, which may lag behind `choice` by a pause or a rest. */
let shown: ColorScheme = 'auto'

/** Pending end of the current pause. */
let pause: ReturnType<typeof setTimeout> | undefined

/** The arrow keys held down in the options, by their code: a choice waits until all are released. */
const heldArrowKeys = new Set<string>()

/** Pending end of the rest after the last arrow key. */
let rest: ReturnType<typeof setTimeout> | undefined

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

/**
 * Holds back the choices of an arrow key until it is released.
 *
 * @param event - A key pressed in the options.
 */
function holdArrowKey(event: KeyboardEvent): void {
  if (!ARROW_KEYS.has(event.key)) return
  heldArrowKeys.add(event.code)
  clearTimeout(rest)
  rest = undefined
}

/**
 * Shows the choice of the arrow keys once all of them have been released and have rested. Other
 * keys, such as Shift, release nothing.
 *
 * @param event - A key released in the options; without it, every held arrow key counts as released.
 */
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

/**
 * Releases a held arrow key when the focus leaves the options, because its release would happen
 * elsewhere. The arrow keys themselves move the focus between the options.
 *
 * @param event - The focus leaving an option.
 */
function leaveOptions(event: FocusEvent): void {
  const options = event.currentTarget as HTMLElement
  if (event.relatedTarget instanceof Node && options.contains(event.relatedTarget)) return
  releaseArrowKey()
}

/** A contrast theme decides over the choice: the switch closes and the pictures follow it. */
function followContrastTheme(): void {
  open.value = false
  adjustPictures()
}

/**
 * Closes the options with Escape, from the button or an option, and returns to the button.
 *
 * @param event - A key pressed inside the switch.
 */
function closeOnEscape(event: KeyboardEvent): void {
  if (event.key !== 'Escape' || !open.value) return
  open.value = false
  button.value?.focus()
}

watch(choice, show)

// A new page starts with the switch closed, as after loading it, and brings new pictures with
// their own media queries.
const route = useRoute()
watch(
  () => route.path,
  () => {
    open.value = false
    nextTick(adjustPictures)
  },
)

onMounted(() => {
  shown = readColorScheme()
  showColorScheme(shown)
  choice.value = shown
  ready.value = true
  window.addEventListener('storage', follow)
  contrastTheme = window.matchMedia('(forced-colors: active)')
  contrastTheme.addEventListener('change', followContrastTheme)
})

onUnmounted(() => {
  window.removeEventListener('storage', follow)
  contrastTheme?.removeEventListener('change', followContrastTheme)
  clearTimeout(pause)
  clearTimeout(rest)
})
</script>

<template>
  <div class="color-scheme" @keydown="closeOnEscape">
    <button
      ref="button"
      type="button"
      class="color-scheme-disclosure"
      :class="{ 'is-ready': ready }"
      :aria-expanded="open"
      aria-controls="color-scheme-group"
      @click="open = !open"
    >
      Darstellung
    </button>
    <fieldset
      id="color-scheme-group"
      class="color-scheme-group"
      role="radiogroup"
      @keydown="holdArrowKey"
      @keyup="releaseArrowKey"
      @focusout="leaveOptions"
    >
      <legend>Darstellung</legend>
      <div class="field-choices">
        <label v-for="option in options" :key="option.value" class="field-choice color-scheme-option">
          <input v-model="choice" class="field-radio" type="radio" name="color-scheme" :value="option.value" />
          {{ option.label }}
        </label>
      </div>
    </fieldset>
  </div>
</template>
