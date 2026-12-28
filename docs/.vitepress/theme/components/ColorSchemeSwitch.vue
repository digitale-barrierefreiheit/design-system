<script setup lang="ts">
/**
 * Switch for light and dark mode at the end of the header (D-064, D-075): the segmented button of the
 * library of Vue components (D-083) with three symbols – a sun for „Hell“, a screen for „Wie dein
 * Gerät“ and a moon for „Dunkel“. „Wie dein Gerät“ follows the setting of the device; „Hell“ and
 * „Dunkel“ override it and are kept on the device (color-scheme-choice.ts).
 *
 * Each segment is named by hidden text in its label. The library shows that name in a tooltip while a pointer rests on
 * the segment or the keyboard focus is on it (D-094).
 *
 * The HTML cannot know the stored choice, so the switch stays invisible until it works. Without
 * JavaScript, on paper and in contrast themes, which decide by themselves, it is missing
 * (manual.css).
 */
import { DbfSegment, DbfSegmentedButton } from '@digitale-barrierefreiheit/vue'
import type { ColorScheme } from '../color-scheme'
import { useColorSchemeChoice } from '../color-scheme-choice'

/** The options, in the order of the association's sketch: from light to dark, the device between. */
const options: { value: ColorScheme; label: string; icon: string }[] = [
  { value: 'light', label: 'Hell', icon: 'color-scheme-light' },
  { value: 'auto', label: 'Wie dein Gerät', icon: 'color-scheme-device' },
  { value: 'dark', label: 'Dunkel', icon: 'color-scheme-dark' },
]

const { choice, ready, holdArrowKey, releaseArrowKey, leaveOptions } = useColorSchemeChoice()
</script>

<template>
  <DbfSegmentedButton
    v-model="choice"
    class="color-scheme"
    :class="{ 'is-ready': ready }"
    legend="Darstellung"
    hide-legend
    name="color-scheme"
    @keydown="holdArrowKey"
    @keyup="releaseArrowKey"
    @focusout="leaveOptions"
  >
    <DbfSegment v-for="{ value, label, icon } in options" :key="value" :value="value" :icon="icon" hide-label>
      {{ label }}
    </DbfSegment>
  </DbfSegmentedButton>
</template>
