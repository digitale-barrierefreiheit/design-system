<script setup lang="ts">
/**
 * Toolbar that people can use on two pages, built from the library of Vue components (D-083): with words on its own
 * (docs/komponenten/toolbar.md, section „Nicht verfügbar“, D-106), and with symbols alone, whose names a sign shows, on
 * that of the Tooltip (docs/komponenten/tooltip.md, section „Verhalten“, D-123). Its four buttons act on one line of a
 * recipe (line-of-text.ts). They turn gray when they can do nothing, and say why once somebody presses them.
 */
import {
  DbfToggleButton,
  DbfToolbar,
  DbfToolbarButton,
  DbfToolbarGroup,
} from '@digitale-barrierefreiheit/vue'
import { useLineOfText } from '../line-of-text'

const { labels = 'words' } = defineProps<{
  /** What the buttons show. */
  labels?: 'words' | 'symbols'
}>()

const { look, reasons, status, change, changeKind, step } = useLineOfText()
</script>

<template>
  <div>
    <DbfToolbar v-model:status="status" label="Zeile gestalten" :labels="labels">
      <DbfToolbarGroup>
        <DbfToolbarButton
          icon="undo"
          direction="backward"
          :disabled-reason="reasons.undo"
          @click="step(-1)"
        >
          Rückgängig
        </DbfToolbarButton>
        <DbfToolbarButton icon="redo" :disabled-reason="reasons.redo" @click="step(1)">
          Wiederholen
        </DbfToolbarButton>
      </DbfToolbarGroup>
      <DbfToolbarGroup>
        <DbfToggleButton
          :model-value="look.kind === 'heading'"
          icon="heading"
          hide-check-mark
          @update:model-value="changeKind('heading')"
        >
          Überschrift
        </DbfToggleButton>
        <DbfToggleButton
          :model-value="look.kind === 'heading' || look.bold"
          :disabled="!!reasons.bold"
          :hint="reasons.bold"
          icon="bold"
          hide-check-mark
          @update:model-value="change({ bold: $event })"
        >
          Fett
        </DbfToggleButton>
      </DbfToolbarGroup>
    </DbfToolbar>
    <div class="demo-toolbar-content">
      <h4 v-if="look.kind === 'heading'" class="demo-toolbar-heading">Apfelkuchen vom Blech</h4>
      <p v-else>
        <strong v-if="look.bold">Apfelkuchen vom Blech</strong>
        <template v-else>Apfelkuchen vom Blech</template>
      </p>
      <p>Für den Kuchen brauchst du 250&#8239;g Mehl, vier Äpfel und etwas Zimt.</p>
    </div>
  </div>
</template>
