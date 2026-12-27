<script setup lang="ts">
/**
 * Rich Text Editor that people can use on its page (docs/komponenten/rich-text-editor.md, section „Verhalten“, D-109),
 * until the library of Vue components has one (D-083): the HTML and the scripts that the page prints, with the words of
 * the first picture on the page, to which people can give a heading, a list and a link. Above it they choose how its bar
 * looks and what its buttons show, as the author of a website does. That changes nothing but the classes and the content
 * of the buttons, so the text stays as people have left it.
 */
import { DbfSegment, DbfSegmentedButton } from '@digitale-barrierefreiheit/vue'
import { onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import samples from 'page-html:rich-text-editor'
import { usePageScripts } from '../run-page-scripts'

const TEXT = [
  'Was in einen Alternativtext gehört',
  'Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.',
  'Bleib bei höchstens 80&nbsp;Zeichen.',
  'Beginne nicht mit „Bild von“.',
  'Nenne Namen nur mit Einverständnis.',
  'Mehr dazu steht im Abschnitt Alternativtexte für Bilder.',
]

/** The symbols of the buttons, by their words (docs/marke/symbole.md, „Texte bearbeiten“). */
const SYMBOLS: Record<string, string> = {
  Rückgängig: 'undo',
  Wiederholen: 'redo',
  Überschrift: 'heading',
  Fett: 'bold',
  Verlinken: 'link',
  Liste: 'list',
  Nummerierung: 'list-numbered',
}

const [field, dialog] = samples as string[]
const [, id] = /<textarea[^>]*\sid="([^"]+)"/.exec(field)!
const paragraphs = TEXT.map((words) => `<p>${words}</p>`).join('')
const withText = field.replace(/(<textarea[^>]*>)[^<]*/, (_, start) => start + paragraphs)

const editor = useTemplateRef<HTMLElement>('editor')
const look = ref('separate')
const labels = ref('words')

const symbolOf = (word: string) =>
  `<span class="icon icon-${SYMBOLS[word]}" aria-hidden="true"></span>`

/** Shows bar and keys as somebody has chosen it. No input is replaced, so what is on stays on. */
function showChoice() {
  const find = (selector: string) => editor.value!.querySelectorAll<HTMLElement>(selector)
  const isAlone = labels.value === 'symbols'
  const [bar] = find('.toolbar')
  for (const name of ['in-blocks', 'in-frame'])
    bar.classList.toggle(`toolbar-${name}`, look.value === name)

  for (const button of find('.toolbar-group > :is(button, label)')) {
    const word = button.textContent!.trim()
    for (const part of [...button.childNodes])
      if (!(part instanceof HTMLInputElement)) part.remove()
    const name = isAlone ? `<span class="visually-hidden">${word}</span>` : word
    button.insertAdjacentHTML('beforeend', (labels.value === 'words' ? '' : symbolOf(word)) + name)
    if (button.matches('label'))
      button.classList.toggle('toggle-button-without-check-mark', labels.value === 'words')
    else button.classList.toggle('button-icon-only', isAlone)
  }

  // Touchscreens show no tooltip, so the list below the text names the symbols. Where one shows, the first press of the
  // Escape key closes it, and whoever goes on writing would lose the letters: only Alt+F10 leads back at once.
  find('.disclosure-title')[0].textContent = isAlone ? 'Symbole und Tastenkürzel' : 'Tastenkürzel'
  for (const effect of find('.shortcut-list dt')) {
    const word = effect.textContent!.trim()
    effect.querySelector('.icon')?.remove()
    if (isAlone && Object.hasOwn(SYMBOLS, word))
      effect.insertAdjacentHTML('afterbegin', `${symbolOf(word)} `)
    if (word === 'Zurück in den Text')
      effect.nextElementSibling!.textContent = isAlone ? 'Alt+F10' : 'Alt+F10 oder Escape-Taste'
  }
}

watch([look, labels], showChoice)
usePageScripts(
  () => import('page-scripts:toggle-button,popover,toolbar,dialog,tooltip,rich-text-editor'),
)

/** The editor hangs at its text, as Tiptap leaves it there. */
onBeforeUnmount(() => {
  const text = document.getElementById(id) as { editor?: { destroy(): void } } | null
  text?.editor?.destroy()
})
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
    <div ref="editor" v-html="withText + dialog"></div>
  </div>
</template>
