<script setup lang="ts">
/**
 * Switch for light and dark mode at the end of the header (D-064, D-075): a segmented button of the
 * CSS package (toggle-button.css) with three symbols – a sun for „Hell“, a screen for „Wie dein
 * Gerät“ and a moon for „Dunkel“. „Wie dein Gerät“ follows the setting of the device; „Hell“ and
 * „Dunkel“ override it and are kept on the device (color-scheme-choice.ts).
 *
 * Each radio button is named by hidden text in its label. A pointer resting on a segment, or the
 * keyboard focus, show the name as a small sign below it (docs/marke/symbole.md, section „Symbole
 * ohne Wort“), a sibling of the label that screen readers skip, so that a click on it chooses
 * nothing. Escape hides the sign until pointer or focus move on (1.4.13). After a key, the segment
 * with the focus shows its name, also while a pointer rests on another one, until the pointer moves.
 *
 * The HTML cannot know the stored choice, so the switch stays invisible until it works. Without
 * JavaScript, on paper and in contrast themes, which decide by themselves, it is missing
 * (manual.css).
 */
import { onMounted, onUnmounted, ref } from 'vue'
import type { ColorScheme } from '../color-scheme'
import { useColorSchemeChoice } from '../color-scheme-choice'

/**
 * The options, in the order of the association's sketch: from light to dark, the device between.
 * The classes of the symbols stand here in full, so that Tailwind finds them.
 */
const options: { value: ColorScheme; label: string; icon: string }[] = [
  { value: 'light', label: 'Hell', icon: 'icon-color-scheme-light' },
  { value: 'auto', label: 'Wie dein Gerät', icon: 'icon-color-scheme-device' },
  { value: 'dark', label: 'Dunkel', icon: 'icon-color-scheme-dark' },
]

const { choice, ready, holdArrowKey, releaseArrowKey, leaveOptions } = useColorSchemeChoice()

/** Whether Escape has hidden the name that a pointer or the focus show, until either moves on. */
const quiet = ref(false)

/** Whether the last input came from keys: the focus then shows its name, until the pointer moves. */
const keys = ref(false)

/**
 * Hides the shown name on Escape, wherever the focus is: a pointer shows a name without it.
 *
 * @param event - A key pressed anywhere on the page.
 */
function hideNameOnEscape(event: KeyboardEvent): void {
  if (event.key === 'Escape') quiet.value = true
}

/**
 * Notes that keys are in use, and holds an arrow key's choice until it rests.
 *
 * @param event - A key pressed in the switch.
 */
function pressKey(event: KeyboardEvent): void {
  keys.value = true
  holdArrowKey(event)
}

/**
 * Shows the name again after Escape, and notes keys when the focus came by keys.
 *
 * @param event - The focus moving into a segment.
 */
function enter(event: FocusEvent): void {
  quiet.value = false
  if (event.target instanceof Element && event.target.matches(':focus-visible')) keys.value = true
}

onMounted(() => document.addEventListener('keydown', hideNameOnEscape))
onUnmounted(() => document.removeEventListener('keydown', hideNameOnEscape))
</script>

<template>
  <fieldset
    class="segmented-button color-scheme"
    :class="{ 'is-ready': ready, 'is-quiet': quiet, 'is-keys': keys }"
    role="radiogroup"
    @keydown="pressKey"
    @keyup="releaseArrowKey"
    @focusin="enter"
    @focusout="leaveOptions"
    @pointermove="keys = false"
  >
    <legend class="visually-hidden">Darstellung</legend>
    <template v-for="option in options" :key="option.value">
      <label class="segment" @pointerenter="quiet = false">
        <input v-model="choice" class="segment-control" type="radio" name="color-scheme" :value="option.value" />
        <span class="icon" :class="option.icon" aria-hidden="true"></span>
        <span class="visually-hidden">{{ option.label }}</span>
      </label>
      <span class="color-scheme-sign" aria-hidden="true">{{ option.label }}</span>
    </template>
  </fieldset>
</template>
