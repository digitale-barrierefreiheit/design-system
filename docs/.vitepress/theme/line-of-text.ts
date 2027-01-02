/**
 * The first line of a recipe, on which the buttons of two examples act: in the Toolbar (docs/komponenten/toolbar.md,
 * section „Nicht verfügbar“, D-106) and in the first tab of the Ribbon (docs/komponenten/ribbon.md, section „Verhalten“,
 * D-108).
 *
 * What every bar does by itself comes from the library of Vue components (D-083): a button that can do nothing for now
 * says why, the focus stays in the text, and screen readers say a sentence. Here stands what the program around the bar
 * does: how the line looks, what can be taken back, and why a button can do nothing.
 *
 * @module
 */
import { computed, ref } from 'vue'

/** What the line is. Only one of these buttons is on at a time, and without any of them the line is a paragraph. */
export type Kind = 'paragraph' | 'heading' | 'list' | 'numbered'

/** How the line looks. */
interface Look {
  kind: Kind
  /** Whether it is bold as a text. Headings always are. */
  bold: boolean
  italic: boolean
}

/** The buttons that can do nothing at times. */
export type Changing = 'undo' | 'redo' | 'bold'

/** The words of the buttons, for the sentence that says what has changed. */
const WORDS = {
  heading: 'Überschrift',
  list: 'Liste',
  numbered: 'Nummerierung',
  bold: 'Fett',
  italic: 'Kursiv',
}

/** Holds the looks of the line and what its buttons do. */
export function useLineOfText() {
  /** All looks of the line since the page has opened, and which of them shows now. */
  const looks = ref<Look[]>([{ kind: 'paragraph', bold: false, italic: false }])
  const place = ref(0)
  const look = computed(() => looks.value[place.value])

  /** What has changed with the last step back or forward, for screen readers. */
  const status = ref('')

  /** Why a button can do nothing for now, as long as that is so. */
  const reasons = computed<Partial<Record<Changing, string>>>(() => ({
    undo: place.value > 0 ? undefined : 'Es gibt nichts rückgängig zu machen.',
    redo: place.value < looks.value.length - 1 ? undefined : 'Es gibt nichts zu wiederholen.',
    bold: look.value.kind === 'heading' ? 'Überschriften sind immer fett.' : undefined,
  }))

  /** Gives the line a new look, from which „Rückgängig“ leads back. */
  function change(part: Partial<Look>): void {
    looks.value = [...looks.value.slice(0, place.value + 1), { ...look.value, ...part }]
    place.value += 1
  }

  /** Makes the line a heading or an entry of a list, or a paragraph again. */
  function changeKind(kind: Kind): void {
    change({ kind: look.value.kind === kind ? 'paragraph' : kind })
  }

  /** Goes one look back or forward and says what has changed. */
  function step(by: -1 | 1): void {
    const before = look.value
    place.value += by
    const now = look.value
    const on = now.kind !== 'paragraph' ? now.kind : undefined
    const off = before.kind !== 'paragraph' ? before.kind : undefined
    const [word, isOn] =
      before.kind !== now.kind
        ? [WORDS[(on ?? off)!], !!on]
        : before.bold !== now.bold
          ? [WORDS.bold, now.bold]
          : [WORDS.italic, now.italic]
    status.value = `„${word}“ ist wieder ${isOn ? 'eingeschaltet' : 'ausgeschaltet'}.`
  }

  return { look, reasons, status, change, changeKind, step }
}
