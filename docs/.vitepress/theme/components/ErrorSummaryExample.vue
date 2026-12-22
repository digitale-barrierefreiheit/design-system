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
 * everything is right, summary and messages go, and what stands below them moves up: the form then brings
 * its last notice into view, or people on a phone would see neither the button nor the good news.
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
import { nextTick, ref, useTemplateRef } from 'vue'

/** The answers. */
const name = ref('Anna Beispiel')
const email = ref('anna.example.org')
const membership = ref('')

/** What was wrong when the form was last sent: a message for each field, by its id. */
const errors = ref<Record<string, string>>({})

/** Whether the form was sent without an error. */
const isSent = ref(false)

/** The form itself. */
const form = useTemplateRef('form')

/** Checks all answers, in the order of the fields, as a form does only when people send it. */
async function send(event: Event): Promise<void> {
  const found: Record<string, string> = {}
  if (!name.value.trim()) found['anmeldung-name'] = 'Gib deinen Vor- und Nachnamen ein.'
  if (!email.value.trim()) found['anmeldung-email'] = 'Gib deine E-Mail-Adresse ein.'
  else if (!email.value.includes('@'))
    found['anmeldung-email'] = 'Gib deine E-Mail-Adresse mit @ ein, etwa name@example.org.'
  if (!membership.value) found['anmeldung-mitglied'] = 'Wähle aus, ob du schon Mitglied bist.'
  errors.value = found
  isSent.value = Object.keys(found).length === 0
  if (!isSent.value) return
  await nextTick()
  // First the field or the button with which people have sent the form, then the notice: where the window
  // holds both, both are in view. Other browsers keep the button in its place themselves, Safari does not.
  // On a Mac and on an iPhone it gives a button that people click or tap no focus: the event names it.
  const field = form.value?.contains(document.activeElement) ? document.activeElement : undefined
  const sender = field ?? (event as SubmitEvent).submitter
  sender?.scrollIntoView({ block: 'nearest' })
  form.value?.querySelector('.notice')?.scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <form ref="form" class="form" method="dialog" novalidate @submit.prevent="send">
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
