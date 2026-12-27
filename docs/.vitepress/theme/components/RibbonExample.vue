<script setup lang="ts">
/**
 * Ribbon that people can use on its page (docs/komponenten/ribbon.md, section „Verhalten“, D-108), until the library of
 * Vue components has one (D-083). Its tabs, its keys and the ways between it and the text come from the script that the
 * page prints. The buttons in the first tab act on one line of a recipe (line-of-text.ts), those in the others do
 * nothing, and the page says so.
 */
import { useLineOfText, type Kind, type Reason } from '../line-of-text'
import { usePageScripts } from '../run-page-scripts'

/** A button or a toggle button. */
interface Command {
  word: string
  /** What follows the word for screen readers, so that the name is clear without the tab around it. */
  hiddenWord?: string
  /** What it does. Nothing in the tabs that only show how a Ribbon works. */
  act?: (event: Event) => void
  /** Whether it is on, for a toggle button. */
  isOn?: () => boolean
  /** Why it can do nothing at times. */
  reason?: Reason
}

/** The buttons that belong together: either buttons that do something or toggle buttons, never both. */
interface Group {
  name: string
  buttons?: Command[]
  toggles?: Command[]
}

const scripts = usePageScripts(() => import('page-scripts:toggle-button,popover,toolbar,ribbon'))
const { id, look, reasons, describe, change, changeKind, step } = useLineOfText(scripts)

const words = (all: string[], hiddenWord?: string): Command[] =>
  all.map((word) => ({ word, hiddenWord }))

/** A toggle button that makes the line a heading or an entry of a list. */
const kind = (word: string, name: Kind): Command => ({
  word,
  act: () => changeKind(name),
  isOn: () => look.value.kind === name,
})

const tabs: { name: string; groups: Group[] }[] = [
  {
    name: 'Start',
    groups: [
      {
        name: 'Verlauf',
        buttons: [
          { word: 'Rückgängig', act: (event) => step(event, -1), reason: 'undo' },
          { word: 'Wiederholen', act: (event) => step(event, 1), reason: 'redo' },
        ],
      },
      {
        name: 'Schrift',
        toggles: [
          {
            word: 'Fett',
            act: () => change({ bold: !look.value.bold }),
            isOn: () => look.value.kind === 'heading' || look.value.bold,
            reason: 'bold',
          },
          {
            word: 'Kursiv',
            act: () => change({ italic: !look.value.italic }),
            isOn: () => look.value.italic,
          },
        ],
      },
      {
        name: 'Absatz',
        toggles: [
          kind('Überschrift', 'heading'),
          kind('Liste', 'list'),
          kind('Nummerierung', 'numbered'),
        ],
      },
    ],
  },
  {
    name: 'Einfügen',
    groups: [
      { name: 'Medien', buttons: words(['Bild', 'Video', 'Datei'], 'einfügen') },
      { name: 'Text', buttons: words(['Link', 'Tabelle', 'Zitat', 'Fußnote'], 'einfügen') },
    ],
  },
  {
    name: 'Überprüfen',
    groups: [
      { name: 'Barrieren', buttons: words(['Barrieren suchen', 'Alternativtexte']) },
      {
        name: 'Kommentare',
        buttons: words(['Kommentieren', 'Voriger Kommentar', 'Nächster Kommentar']),
      },
    ],
  },
]

/** What leads back is round at its start (D-026). */
const BACKWARD = ['Rückgängig', 'Voriger Kommentar']
</script>

<template>
  <div>
    <p class="field-hint demo-toolbar-label">
      Zu den Buttons kommst du mit Alt+F10, zurück mit der Escape-Taste.
    </p>
    <div>
      <div class="ribbon">
        <a class="toolbar-skip" :href="`#${id}-text`">Zum Text springen</a>
        <div class="ribbon-tabs" role="tablist" aria-label="Rezept bearbeiten">
          <button
            v-for="(tab, index) in tabs"
            :id="`${id}-tab-${index}`"
            :key="tab.name"
            type="button"
            class="ribbon-tab"
            role="tab"
            :aria-controls="`${id}-toolbar-${index}`"
            :aria-selected="index === 0"
            :tabindex="index === 0 ? 0 : -1"
            :data-words="tab.name"
          >
            {{ tab.name }}
          </button>
        </div>
        <div
          v-for="(tab, index) in tabs"
          :id="`${id}-toolbar-${index}`"
          :key="tab.name"
          class="toolbar"
          role="tabpanel"
          :aria-labelledby="`${id}-tab-${index}`"
          :inert="index > 0"
        >
          <fieldset v-for="group in tab.groups" :key="group.name" class="toolbar-group">
            <legend class="toolbar-group-label">{{ group.name }}</legend>
            <template v-for="command in group.buttons" :key="command.word">
              <button
                type="button"
                class="button-secondary"
                :class="{ 'button-backward': BACKWARD.includes(command.word) }"
                v-bind="describe(command.reason)"
                @click="command.act?.($event)"
              >
                <span v-if="command.hiddenWord">
                  {{ command.word }}
                  <span class="visually-hidden">{{ command.hiddenWord }}</span>
                </span>
                <template v-else>{{ command.word }}</template>
              </button>
              <div
                v-if="command.reason"
                :id="`${id}-${command.reason}`"
                class="popover popover-reason"
                popover
              >
                {{ reasons[command.reason] }}
              </div>
            </template>
            <template v-for="command in group.toggles" :key="command.word">
              <label class="toggle-button toggle-button-without-check-mark">
                <input
                  class="toggle-button-control"
                  type="checkbox"
                  :checked="command.isOn?.()"
                  v-bind="describe(command.reason)"
                  @click="command.act?.($event)"
                />
                {{ command.word }}
              </label>
              <div
                v-if="command.reason"
                :id="`${id}-${command.reason}`"
                class="popover popover-reason"
                popover
              >
                {{ reasons[command.reason] }}
              </div>
            </template>
          </fieldset>
        </div>
        <p class="visually-hidden" role="status"></p>
      </div>
      <section :id="`${id}-text`" class="demo-toolbar-content" aria-label="Rezept" tabindex="-1">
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
