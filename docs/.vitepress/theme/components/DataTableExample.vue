<script setup lang="ts">
/**
 * Data Table that people can use on its page (docs/komponenten/data-table.md, section „Verhalten“, D-123), built from
 * the library of Vue components (D-083): a list of files, which they sort and from which they delete several at once. A
 * notice in the place of the first one takes them back.
 */
import {
  DbfButton,
  DbfDataTable,
  DbfNotice,
  type DbfDataTableColumn,
} from '@digitale-barrierefreiheit/vue'
import { computed, ref } from 'vue'

const COLUMNS: DbfDataTableColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'format', label: 'Format', sortable: true },
  { key: 'size', label: 'Größe', sortable: true, numeric: true },
]

/** The files, each with its size in KB. */
const FILES = [
  { id: '1', name: 'Anleitung für Alternativtexte', format: 'PDF', size: 240 },
  { id: '2', name: 'Checkliste für Kontraste', format: 'PDF', size: 96 },
  { id: '3', name: 'Einladung zum Vortrag', format: 'Word', size: 52 },
  { id: '4', name: 'Folien zum Vortrag', format: 'PowerPoint', size: 3277 },
  { id: '5', name: 'Programm der Schulung', format: 'Word', size: 48 },
  { id: '6', name: 'Untertitel für das Video', format: 'Text', size: 12 },
]

const order = ref('name-aufsteigend')

/** The files that somebody has chosen, and all that are deleted, by their ids. */
const chosen = ref<string[]>([])
const deleted = ref<string[]>([])

/** The files that are there. */
const files = computed(() => FILES.filter(({ id }) => !deleted.value.includes(id)))

/** Writes a size as people read it, in MB from there on. */
function writeSize(size: number): string {
  const [number, unit] = size < 1024 ? [size, 'KB'] : [size / 1024, 'MB']
  return `${number.toLocaleString('de', { maximumFractionDigits: 1 })}\u202F${unit}`
}

/** Takes back what somebody has deleted at once. */
function restore(ids: string[]): void {
  deleted.value = deleted.value.filter((id) => !ids.includes(id))
}
</script>

<template>
  <DbfDataTable
    v-model:order="order"
    v-model:chosen="chosen"
    caption="Deine Dateien"
    :nouns="{ one: 'Datei', many: 'Dateien' }"
    none-chosen="Wähle mindestens eine Datei aus."
    :columns="COLUMNS"
    :records="files"
    :actions="[{ name: 'delete', label: 'Dateien löschen' }]"
    @action="deleted = [...deleted, ...chosen]"
  >
    <template #cell="{ column, record }">
      {{ column === 'size' ? writeSize(Number(record.size)) : record[column] }}
    </template>
    <template #deleted="{ ids }">
      <DbfNotice
        type="success"
        :heading-level="3"
        takes-focus
        :title="ids.length === 1 ? '1 Datei ist gelöscht.' : `${ids.length} Dateien sind gelöscht.`"
      >
        <template #actions>
          <DbfButton variant="secondary" @click="restore(ids)">Rückgängig machen</DbfButton>
        </template>
      </DbfNotice>
    </template>
  </DbfDataTable>
</template>
