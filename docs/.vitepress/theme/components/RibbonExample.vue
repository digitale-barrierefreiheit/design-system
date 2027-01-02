<script setup lang="ts">
/**
 * Ribbon that people can use on its page (docs/komponenten/ribbon.md, section „Verhalten“, D-108), built from the library
 * of Vue components (D-083). The buttons in the first tab act on one line of a recipe (line-of-text.ts), those in the
 * others do nothing, and the page says so.
 */
import {
  DbfRibbon,
  DbfRibbonTab,
  DbfToggleButton,
  DbfToolbarButton,
  DbfToolbarGroup,
} from '@digitale-barrierefreiheit/vue'
import { useId } from 'vue'
import { useLineOfText, type Kind } from '../line-of-text'

const { look, reasons, status, change, changeKind, step } = useLineOfText()
const textId = useId()

/** The toggle buttons that make the line a heading or an entry of a list. */
const KINDS: { word: string; kind: Kind }[] = [
  { word: 'Überschrift', kind: 'heading' },
  { word: 'Liste', kind: 'list' },
  { word: 'Nummerierung', kind: 'numbered' },
]
</script>

<template>
  <div>
    <p class="field-hint demo-toolbar-label">
      Zu den Buttons kommst du mit Alt+F10, zurück mit der Escape-Taste.
    </p>
    <div>
      <DbfRibbon
        v-model:status="status"
        label="Rezept bearbeiten"
        :content-id="textId"
        labels="words"
      >
        <DbfRibbonTab id="start" label="Start">
          <DbfToolbarGroup label="Verlauf">
            <DbfToolbarButton
              direction="backward"
              :disabled-reason="reasons.undo"
              @click="step(-1)"
            >
              Rückgängig
            </DbfToolbarButton>
            <DbfToolbarButton :disabled-reason="reasons.redo" @click="step(1)">
              Wiederholen
            </DbfToolbarButton>
          </DbfToolbarGroup>
          <DbfToolbarGroup label="Schrift">
            <DbfToggleButton
              :model-value="look.kind === 'heading' || look.bold"
              :disabled="!!reasons.bold"
              :hint="reasons.bold"
              hide-check-mark
              @update:model-value="change({ bold: $event })"
            >
              Fett
            </DbfToggleButton>
            <DbfToggleButton
              :model-value="look.italic"
              hide-check-mark
              @update:model-value="change({ italic: $event })"
            >
              Kursiv
            </DbfToggleButton>
          </DbfToolbarGroup>
          <DbfToolbarGroup label="Absatz">
            <DbfToggleButton
              v-for="{ word, kind } in KINDS"
              :key="word"
              :model-value="look.kind === kind"
              hide-check-mark
              @update:model-value="changeKind(kind)"
            >
              {{ word }}
            </DbfToggleButton>
          </DbfToolbarGroup>
        </DbfRibbonTab>
        <DbfRibbonTab id="einfuegen" label="Einfügen">
          <DbfToolbarGroup
            v-for="[name, words] in [
              ['Medien', ['Bild', 'Video', 'Datei']],
              ['Text', ['Link', 'Tabelle', 'Zitat', 'Fußnote']],
            ] as const"
            :key="name"
            :label="name"
          >
            <DbfToolbarButton v-for="word in words" :key="word">
              {{ word }} <span class="visually-hidden">einfügen</span>
            </DbfToolbarButton>
          </DbfToolbarGroup>
        </DbfRibbonTab>
        <DbfRibbonTab id="ueberpruefen" label="Überprüfen">
          <DbfToolbarGroup label="Barrieren">
            <DbfToolbarButton>Barrieren suchen</DbfToolbarButton>
            <DbfToolbarButton>Alternativtexte</DbfToolbarButton>
          </DbfToolbarGroup>
          <DbfToolbarGroup label="Kommentare">
            <DbfToolbarButton>Kommentieren</DbfToolbarButton>
            <DbfToolbarButton direction="backward">Voriger Kommentar</DbfToolbarButton>
            <DbfToolbarButton>Nächster Kommentar</DbfToolbarButton>
          </DbfToolbarGroup>
        </DbfRibbonTab>
      </DbfRibbon>
      <section :id="textId" class="demo-toolbar-content" aria-label="Rezept" tabindex="-1">
        <h3 v-if="look.kind === 'heading'" class="demo-toolbar-heading">
          <component :is="look.italic ? 'em' : 'span'">Apfelkuchen vom Blech</component>
        </h3>
        <component :is="{ paragraph: 'div', list: 'ul', numbered: 'ol' }[look.kind]" v-else>
          <component :is="look.kind === 'paragraph' ? 'p' : 'li'">
            <component :is="look.bold ? 'strong' : 'span'">
              <component :is="look.italic ? 'em' : 'span'">Apfelkuchen vom Blech</component>
            </component>
          </component>
        </component>
        <p>Für den Kuchen brauchst du 250&#8239;g Mehl, vier Äpfel und etwas Zimt.</p>
      </section>
    </div>
  </div>
</template>
