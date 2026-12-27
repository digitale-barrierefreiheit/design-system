/**
 * The button „Code kopieren“ of every code sample (association's wish at Review 1b). The build
 * writes it into each sample (config.ts); it needs JavaScript and a clipboard and is hidden
 * without them (manual.css). A click copies the code as plain text. „Kopiert“ appears beside the
 * button, or below it in a narrow sample, and stays until the reader copies again, in this sample
 * or another: like a notice, it never disappears by itself (docs/komponenten/notice.md). The
 * status line of the page says the same for screen readers, which would not notice the copy. When the browser
 * refuses the clipboard, the script selects the code and copies the selection instead; only when
 * that fails too does a notice of the type „Fehler“ appear below the bar, with the code still
 * selected and the way to copy it by hand. The button keeps its words, so that it can still be
 * called by them (2.5.3).
 *
 * @module
 */

/** The failure, as the notice shows it and the status line says it. */
const FAILURE = {
  title: 'Das Kopieren hat nicht geklappt.',
  text: 'Kopiere den markierten Code selbst, etwa mit Strg+C, am Mac mit Befehlstaste+C. Ist die Markierung weg, drücke noch einmal auf „Code\u00a0kopieren“.',
}

/** The message waiting to enter the status line. */
let pendingMessage: ReturnType<typeof setTimeout> | undefined

/**
 * Says something in the status line of the page, which screen readers read out politely. The line
 * is emptied first, so that the same message is read again after a second copy, and the message
 * comes a moment after the visible „Kopiert“, because Orca 48 in Firefox leaves out one that comes
 * together with other new words. A message still waiting gives way, so that two quick copies say it
 * once.
 *
 * @param message - The sentences to say.
 */
function announce(message: string): void {
  const status = document.getElementById('manual-status')
  if (!status) return
  clearTimeout(pendingMessage)
  status.textContent = ''
  pendingMessage = setTimeout(() => {
    status.textContent = message
  }, 150)
}

/**
 * Empties the status line. Its last message belongs to the page on which it was said, so a page
 * that the manual loads starts with an empty line.
 */
export function clearStatus(): void {
  clearTimeout(pendingMessage)
  const status = document.getElementById('manual-status')
  if (status) status.textContent = ''
}

/**
 * Builds the notice that the copy failed, with the symbol and the word of the type „Fehler“.
 *
 * @returns The notice, ready to be placed below the bar of the sample.
 */
function failureNotice(): HTMLElement {
  const notice = document.createElement('div')
  notice.className = 'notice notice-error code-copy-failed'
  for (const [className, text] of [
    ['notice-label', 'Fehler'],
    ['notice-title', FAILURE.title],
    ['', FAILURE.text],
  ]) {
    const paragraph = document.createElement('p')
    if (className) paragraph.className = className
    paragraph.textContent = text
    notice.append(paragraph)
  }
  return notice
}

/**
 * Selects the code and copies the selection with the browser's older command. Browsers that refuse
 * the clipboard to scripts often still allow this while the click counts as the reader's own
 * action. The command is deprecated, but nothing else copies a selection.
 *
 * @param code - The code of a sample.
 * @returns Whether the browser copied it. The code stays selected either way.
 */
function copySelectionOf(code: HTMLElement): boolean {
  getSelection()?.selectAllChildren(code)
  try {
    return document.execCommand('copy')
  } catch {
    return false
  }
}

/**
 * Copies a selection inside a code sample as the code it shows, also with the keyboard or the
 * menu of the browser. The text of the selection keeps the indentation as written; the page draws
 * it with the padding of each line and spaces without width, which a program that pastes the
 * formatted copy, such as a word processor, would take along and lose the indentation with
 * (a11y-auditor). So the formatted copy is a plain block of preformatted text. A selection that
 * reaches beyond one sample is copied as the browser does it.
 *
 * @param event - A copy anywhere on the page.
 */
export function copyAsPlainCode(event: ClipboardEvent): void {
  const selection = getSelection()
  if (!selection || selection.isCollapsed || !event.clipboardData) return
  const container = selection.getRangeAt(0).commonAncestorContainer
  const element = container instanceof Element ? container : container.parentElement
  if (!element?.closest('.code-sample pre')) return
  const text = selection.toString()
  const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  event.clipboardData.setData('text/plain', text)
  event.clipboardData.setData('text/html', `<pre>${escaped}</pre>`)
  event.preventDefault()
}

/**
 * Copies the code of a sample when its button is clicked. Listens on the document, so that it
 * covers the samples of every page the manual loads.
 *
 * @param event - A click anywhere on the page.
 */
export async function copyCode(event: MouseEvent): Promise<void> {
  const button = (event.target as Element | null)?.closest('.code-copy-button')
  const sample = button?.closest<HTMLElement>('.code-sample')
  const code = sample?.querySelector<HTMLElement>('pre code')
  if (!sample || !code) return
  // The last copy is the one that counts: earlier confirmations and failures give way to it.
  for (const other of document.querySelectorAll<HTMLElement>('.code-sample[data-copy]')) {
    delete other.dataset.copy
  }
  for (const notice of document.querySelectorAll('.code-copy-failed')) notice.remove()
  try {
    await navigator.clipboard.writeText(code.textContent ?? '')
  } catch {
    if (!copySelectionOf(code)) {
      sample.dataset.copy = 'failed'
      sample.querySelector('.code-sample-bar')?.after(failureNotice())
      announce(`Fehler. ${FAILURE.title} ${FAILURE.text}`)
      return
    }
    getSelection()?.removeAllRanges()
  }
  sample.dataset.copy = 'done'
  announce('Code kopiert.')
}
