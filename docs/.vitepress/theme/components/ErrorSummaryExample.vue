<script setup lang="ts">
/**
 * Form with two wrong answers on the page of the Error Summary (docs/komponenten/error-summary.md,
 * section „Verhalten“), built from the library of Vue components (D-083). People send it and see where
 * focus and page go, follow the links, correct the answers and send it again.
 *
 * Nothing leaves the page, also before the scripts have arrived: outside a dialog, a form with
 * `method="dialog"` does nothing by itself. A real form names its address instead, as the page says.
 *
 * It starts without a summary: one that is there when the page opens would take the focus at once. When
 * everything is right, summary and messages go, and what stands below them moves up: the notice then comes
 * into view by itself, or people on a phone would see neither the button nor the good news.
 *
 * Its messages differ from those of the other examples on the page, because links with one name lead to one
 * target (2.4.9).
 */
import {
  DbfButton,
  DbfErrorSummary,
  DbfNotice,
  DbfRadioButton,
  DbfRadioGroup,
  DbfTextField,
} from '@digitale-barrierefreiheit/vue'
import { ref } from 'vue'

/** The answers. */
const name = ref('Anna Beispiel')
const email = ref('anna.example.org')
const membership = ref('')

/** What was wrong when the form was last sent: a message for each field, by its id. */
const errors = ref<Record<string, string>>({})

/** Whether the form was sent without an error. */
const isSent = ref(false)

/** Checks all answers, in the order of the fields, as a form does only when people send it. */
function send(): void {
  const found: Record<string, string> = {}
  if (!name.value.trim()) found['anmeldung-name'] = 'Gib deinen Vor- und Nachnamen ein.'
  if (!email.value.trim()) found['anmeldung-email'] = 'Gib deine E-Mail-Adresse ein.'
  else if (!email.value.includes('@'))
    found['anmeldung-email'] = 'Gib deine E-Mail-Adresse mit @ ein, etwa name@example.org.'
  if (!membership.value) found['anmeldung-mitglied'] = 'Wähle aus, ob du schon Mitglied bist.'
  errors.value = found
  isSent.value = Object.keys(found).length === 0
}
</script>

<template>
  <form class="form" method="dialog" novalidate @submit.prevent="send">
    <DbfErrorSummary
      title="Deine Anmeldung wurde nicht gesendet."
      :errors="errors"
      :heading-level="3"
    />
    <DbfTextField
      id="anmeldung-name"
      v-model="name"
      label="Vor- und Nachname"
      :error="errors['anmeldung-name']"
      autocomplete="name"
      spellcheck="false"
    />
    <DbfTextField
      id="anmeldung-email"
      v-model="email"
      label="E-Mail-Adresse"
      :error="errors['anmeldung-email']"
      inputmode="email"
      autocomplete="email"
    />
    <DbfRadioGroup
      id="anmeldung-mitglied"
      v-model="membership"
      legend="Bist du schon Mitglied bei uns?"
      :error="errors['anmeldung-mitglied']"
    >
      <DbfRadioButton value="ja">Ja</DbfRadioButton>
      <DbfRadioButton value="nein">Nein</DbfRadioButton>
    </DbfRadioGroup>
    <div class="actions">
      <DbfButton type="submit">Anmeldung absenden</DbfButton>
    </div>
    <DbfNotice
      v-model:open="isSent"
      type="success"
      title="Deine Anmeldung wäre jetzt gesendet."
      live="polite"
    >
      In diesem Beispiel wird nichts gesendet.
    </DbfNotice>
  </form>
</template>
