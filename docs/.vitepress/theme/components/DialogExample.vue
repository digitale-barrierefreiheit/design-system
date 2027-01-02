<script setup lang="ts">
/**
 * Two dialogs that people can open on their page (docs/komponenten/dialog.md, section „Verhalten“, D-123), built from
 * the library of Vue components (D-083): a small task, which starts in its field and says what is wrong with an answer,
 * and a question, which starts on „Abbrechen“. Both change the text above their buttons, so that everybody sees what an
 * answer does.
 */
import {
  DbfButton,
  DbfDialog,
  DbfNotice,
  DbfTextArea,
  DbfTextField,
} from '@digitale-barrierefreiheit/vue'
import { ref, watch } from 'vue'

/** The draft. */
const text = ref(
  'Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können.',
)

/** Which dialog is open. */
const isLinking = ref(false)
const isAsking = ref(false)

/** The address that somebody writes in the dialog, and what is wrong with it. */
const address = ref('')
const error = ref('')

/** What the last answer has changed. */
const result = ref('')

/** As soon as a dialog opens, neither the last answer nor what was wrong with it is news any more. */
watch([isLinking, isAsking], (dialogs) => {
  if (!dialogs.includes(true)) return
  error.value = ''
  result.value = ''
})

/** Puts the address at the end of the draft as soon as it is a whole one. */
function insertLink(): void {
  error.value = !address.value.trim()
    ? 'Gib die Adresse der Seite ein.'
    : URL.canParse(address.value)
      ? ''
      : 'Gib die Adresse vollständig ein, etwa https://w3.org/.'
  if (error.value) return
  text.value = `${text.value} ${address.value}`.trim()
  address.value = ''
  isLinking.value = false
  result.value = 'Der Link steht jetzt am Ende des Textes.'
}

/** Empties the draft. */
function deleteDraft(): void {
  text.value = ''
  isAsking.value = false
  result.value = 'Der Entwurf ist gelöscht.'
}
</script>

<template>
  <div class="form">
    <DbfTextArea v-model="text" label="Text" :rows="4" />
    <div class="actions">
      <DbfButton variant="secondary" @click="isLinking = true">Link einfügen</DbfButton>
      <DbfButton variant="quiet" @click="isAsking = true">Entwurf löschen</DbfButton>
    </div>
    <DbfNotice type="success" live="polite" :open="!!result" :title="result" />
  </div>
  <DbfDialog
    v-model:open="isLinking"
    title="Link einfügen"
    action-label="Link einfügen"
    @action="insertLink"
  >
    <DbfTextField
      v-model="address"
      label="Adresse der Seite"
      hint="Zum Beispiel https://w3.org/"
      :error="error"
      inputmode="url"
      autocomplete="off"
    />
  </DbfDialog>
  <DbfDialog
    v-model:open="isAsking"
    title="Entwurf löschen?"
    text="Der Text ist dann weg. Du kannst ihn nicht zurückholen."
    action-label="Entwurf löschen"
    @action="deleteDraft"
  />
</template>
