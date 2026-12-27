/**
 * The first line of a recipe, on which the buttons of two examples act: in the Toolbar (docs/komponenten/toolbar.md,
 * section „Nicht verfügbar“, D-106) and in the first tab of the Ribbon (docs/komponenten/ribbon.md, section „Verhalten“,
 * D-108), until the library of Vue components has both (D-083).
 *
 * What every bar does by itself comes from the scripts that the pages print (run-page-scripts.ts): a button that can do
 * nothing for now says why, the focus stays in the text, and screen readers say a sentence. Here stands what the program
 * around the bar does: how the line looks, what can be taken back, and why a button can do nothing.
 *
 * @module
 */
import { computed, ref, useId, type ShallowRef } from 'vue'
import type { PageFunctions } from './run-page-scripts'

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
export type Reason = 'undo' | 'redo' | 'bold'

/** The words of the buttons, for the sentence that says what has changed. */
const WORDS = {
  heading: 'Überschrift',
  list: 'Liste',
  numbered: 'Nummerierung',
  bold: 'Fett',
  italic: 'Kursiv',
}

/**
 * Holds the looks of the line and what its buttons do.
 *
 * @param scripts - The functions of the scripts that the pages print.
 */
export function useLineOfText(scripts: ShallowRef<PageFunctions | undefined>) {
  /** All looks of the line since the page has opened, and which of them shows now. */
  const looks = ref<Look[]>([{ kind: 'paragraph', bold: false, italic: false }])
  const place = ref(0)
  const look = computed(() => looks.value[place.value])
  const id = useId()

  /** Why a button can do nothing for now. Empty for one that can. */
  const reasons = computed<Record<Reason, string>>(() => ({
    undo: place.value > 0 ? '' : 'Es gibt nichts rückgängig zu machen.',
    redo: place.value < looks.value.length - 1 ? '' : 'Es gibt nichts zu wiederholen.',
    bold: look.value.kind === 'heading' ? 'Überschriften sind immer fett.' : '',
  }))

  /** What a button says while it can do nothing. Its sentence stands behind it and is there all the time. */
  const describe = (reason?: Reason) =>
    reason && reasons.value[reason]
      ? { 'aria-disabled': 'true' as const, 'aria-describedby': `${id}-${reason}` }
      : {}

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
  function step({ currentTarget }: Event, by: -1 | 1): void {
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
    scripts.value?.sayInToolbar(
      currentTarget,
      `„${word}“ ist wieder ${isOn ? 'eingeschaltet' : 'ausgeschaltet'}.`,
    )
  }

  return { id, look, reasons, describe, change, changeKind, step }
}
