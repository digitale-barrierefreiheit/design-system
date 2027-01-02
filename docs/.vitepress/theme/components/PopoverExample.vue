<script setup lang="ts">
/**
 * Two popovers that people can open on their page (docs/komponenten/popover.md, section „Verhalten“, D-123), built from
 * the library of Vue components (D-083): settings, which change the subtitle in the picture of a video at once, and an
 * explanation.
 */
import {
  DbfPopover,
  DbfSegment,
  DbfSegmentedButton,
  DbfSwitch,
} from '@digitale-barrierefreiheit/vue'
import { ref } from 'vue'

/** How large the subtitle is. */
const size = ref('normal')

/** Whether a dark surface lies behind it. */
const hasDarkSurface = ref(true)
</script>

<template>
  <div class="stack">
    <div class="demo-video">
      <p class="demo-video-title">So entstehen gute Untertitel</p>
      <p
        class="demo-video-subtitle"
        :class="{
          'demo-video-subtitle-large': size === 'large',
          'demo-video-subtitle-without-surface': !hasDarkSurface,
        }"
      >
        Zuerst schreibst du auf, was gesagt wird.
      </p>
    </div>
    <div class="actions">
      <DbfPopover label="Untertitel einstellen">
        <DbfSegmentedButton v-model="size" legend="Größe der Untertitel">
          <DbfSegment value="normal">Normal</DbfSegment>
          <DbfSegment value="large">Groß</DbfSegment>
        </DbfSegmentedButton>
        <DbfSwitch v-model="hasDarkSurface" show-check-mark>
          Dunkle Fläche hinter den Untertiteln
        </DbfSwitch>
      </DbfPopover>
      <DbfPopover label="Was ist Audiodeskription?" variant="quiet">
        <p>
          Bei einer Audiodeskription beschreibt eine Stimme in den Sprechpausen, was im Bild zu
          sehen ist. Das hilft allen, die wenig oder nichts sehen.
        </p>
      </DbfPopover>
    </div>
  </div>
</template>
