<script setup lang="ts">
/**
 * The color of a role in one mode as a pair of small swatches that touch: the usual color and the one
 * with more contrast (D-088). The table of these colors on the page „Farben“ shows it before their name.
 *
 * The pair keeps its colors whatever mode the page has, on paper and in contrast themes
 * (manual.css). Screen readers skip it: the cell names the color.
 */
defineProps<{
  /** Name of the role, such as `text`. */
  of: string
  /** The mode whose colors it shows. */
  mode: 'light' | 'dark'
}>()
</script>

<template>
  <span class="role-swatch" :class="`role-swatch-${mode}`" aria-hidden="true"
    ><span
      v-for="contrast in ['usual', 'more']"
      :key="contrast"
      :class="`role-swatch-${contrast}`"
      :style="{ backgroundColor: `var(--dbf-color-role-${of})` }"
    ></span
  ></span>
</template>
