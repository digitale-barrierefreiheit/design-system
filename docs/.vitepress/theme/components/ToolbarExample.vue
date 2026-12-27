<script setup lang="ts">
/**
 * Toolbar that people can use on its page (docs/komponenten/toolbar.md, section „Nicht verfügbar“, D-106), until the
 * library of Vue components has one (D-083). Its four buttons act on one line of a recipe (line-of-text.ts). They turn
 * gray when they can do nothing, and the scripts that the page prints or names say why once somebody presses them.
 */
import { useLineOfText } from '../line-of-text'
import { usePageScripts } from '../run-page-scripts'

const scripts = usePageScripts(() => import('page-scripts:toggle-button,popover,toolbar'))
const { id, look, reasons, describe, change, changeKind, step } = useLineOfText(scripts)
</script>

<template>
  <div>
    <div class="toolbar" role="group" aria-label="Zeile gestalten">
      <div class="toolbar-group">
        <button
          type="button"
          class="button-secondary button-backward"
          v-bind="describe('undo')"
          @click="step($event, -1)"
        >
          Rückgängig
        </button>
        <div :id="`${id}-undo`" class="popover popover-reason" popover>{{ reasons.undo }}</div>
        <button
          type="button"
          class="button-secondary"
          v-bind="describe('redo')"
          @click="step($event, 1)"
        >
          Wiederholen
        </button>
        <div :id="`${id}-redo`" class="popover popover-reason" popover>{{ reasons.redo }}</div>
      </div>
      <div class="toolbar-group">
        <label class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox"
            :checked="look.kind === 'heading'"
            @click="changeKind('heading')"
          />
          Überschrift
        </label>
        <label class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox"
            :checked="look.kind === 'heading' || look.bold"
            v-bind="describe('bold')"
            @click="change({ bold: !look.bold })"
          />
          Fett
        </label>
        <div :id="`${id}-bold`" class="popover popover-reason" popover>{{ reasons.bold }}</div>
      </div>
      <p class="visually-hidden" role="status"></p>
    </div>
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
