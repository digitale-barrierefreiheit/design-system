<script setup lang="ts">
/**
 * Rich Text Editor that people can use on its page (docs/komponenten/rich-text-editor.md, section „Verhalten“, D-109),
 * built from the library of Vue components (D-083): the words of the first picture on the page, to which people can give
 * a heading, a list and a link. Above it they choose how its bar looks and what its buttons show, as the author of a
 * website does. That changes only the looks, so the text stays as people have left it.
 */
import { DbfRichTextEditor, DbfSegment, DbfSegmentedButton } from '@digitale-barrierefreiheit/vue'
import { ref } from 'vue'

const PARAGRAPHS = [
  'Was in einen Alternativtext gehört',
  'Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.',
  'Bleib bei höchstens 80&nbsp;Zeichen.',
  'Beginne nicht mit „Bild von“.',
  'Nenne Namen nur mit Einverständnis.',
  'Mehr dazu steht im Abschnitt Alternativtexte für Bilder.',
]

const text = ref(PARAGRAPHS.map((words) => `<p>${words}</p>`).join(''))
const look = ref<'separate' | 'in-blocks' | 'in-frame'>('separate')
const labels = ref<'words' | 'symbols' | 'both'>('words')
</script>

<template>
  <div>
    <div class="demo-choices">
      <DbfSegmentedButton v-model="look" legend="Form der Toolbar" hide-check-mark>
        <DbfSegment value="separate">Einzeln</DbfSegment>
        <DbfSegment value="in-blocks">In Blöcken</DbfSegment>
        <DbfSegment value="in-frame">Im Rahmen</DbfSegment>
      </DbfSegmentedButton>
      <DbfSegmentedButton v-model="labels" legend="Auf den Buttons" hide-check-mark>
        <DbfSegment value="words">Wörter</DbfSegment>
        <DbfSegment value="symbols">Symbole</DbfSegment>
        <DbfSegment value="both">Beides</DbfSegment>
      </DbfSegmentedButton>
    </div>
    <DbfRichTextEditor
      v-model="text"
      label="Text des Beitrags"
      hint="Gib jedem Abschnitt eine Überschrift."
      :look
      :labels
    />
  </div>
</template>
