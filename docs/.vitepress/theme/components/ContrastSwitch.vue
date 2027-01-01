<script setup lang="ts">
/**
 * Button for more contrast in the header, right beside the switch for light and dark mode (D-048, D-088): the toggle
 * button of the library of Vue components with a symbol alone, whose name the library shows in a tooltip. The class
 * `.contrast-switch` of the CSS package hides it where it could change nothing: without JavaScript, on paper, in
 * contrast themes and for people who have asked their device for more contrast. It stays invisible until it works,
 * because the HTML cannot know the stored choice.
 */
import { DbfToggleButton } from '@digitale-barrierefreiheit/vue'
import { useContrastChoice } from '../contrast-choice'

const { isOn, ready } = useContrastChoice()
</script>

<template>
  <div class="contrast-switch" :data-has-script="ready ? '' : undefined">
    <DbfToggleButton v-model="isOn" icon="contrast" hide-label>Mehr Kontrast</DbfToggleButton>
  </div>
</template>
