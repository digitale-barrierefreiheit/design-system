<script setup lang="ts">
/**
 * Switch for light and dark mode at the end of the header (D-064, D-075): the segmented button of the
 * library of Vue components (D-083) with three symbols – a sun for „Hell“, a screen for „Wie dein
 * Gerät“ and a moon for „Dunkel“. „Wie dein Gerät“ follows the setting of the device; „Hell“ and
 * „Dunkel“ override it and are kept on the device (color-scheme-choice.ts).
 *
 * Each segment is named by hidden text in its label. A pointer resting on it, or the keyboard focus,
 * show the name as a small sign below it (docs/marke/symbole.md, section „Symbole
 * ohne Wort“), a sibling of the label that screen readers skip, so that a click on it chooses
 * nothing. Escape hides the sign until pointer or focus move on (1.4.13). After a key, the segment
 * with the focus shows its name, also while a pointer rests on another one, until the pointer moves.
 *
 * While an example on the page runs the script of the Tooltip, that one shows these names, or people would see each of
 * them twice (run-page-scripts.ts).
 *
 * The HTML cannot know the stored choice, so the switch stays invisible until it works. Without
 * JavaScript, on paper and in contrast themes, which decide by themselves, it is missing
 * (manual.css).
 */
import { DbfSegment, DbfSegmentedButton } from '@digitale-barrierefreiheit/vue'
import { onMounted, onUnmounted, ref } from 'vue'
import type { ColorScheme } from '../color-scheme'
import { useColorSchemeChoice } from '../color-scheme-choice'
import { hasTooltip } from '../run-page-scripts'

/** The options, in the order of the association's sketch: from light to dark, the device between. */
const options: { value: ColorScheme; label: string; icon: string }[] = [
  { value: 'light', label: 'Hell', icon: 'color-scheme-light' },
  { value: 'auto', label: 'Wie dein Gerät', icon: 'color-scheme-device' },
  { value: 'dark', label: 'Dunkel', icon: 'color-scheme-dark' },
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
  <DbfSegmentedButton
    v-model="choice"
    class="color-scheme"
    :class="{ 'is-ready': ready, 'is-quiet': quiet, 'is-keys': keys }"
    legend="Darstellung"
    hide-legend
    name="color-scheme"
    @keydown="pressKey"
    @keyup="releaseArrowKey"
    @focusin="enter"
    @focusout="leaveOptions"
    @pointermove="keys = false"
  >
    <template v-for="option in options" :key="option.value">
      <DbfSegment :value="option.value" :icon="option.icon" hide-label @pointerenter="quiet = false">
        {{ option.label }}
      </DbfSegment>
      <span v-if="!hasTooltip" class="color-scheme-sign" aria-hidden="true">
        {{ option.label }}
      </span>
    </template>
  </DbfSegmentedButton>
</template>
