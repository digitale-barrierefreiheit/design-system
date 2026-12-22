/**
 * The count below a Text Area with a limited length (docs/komponenten/text-area.md): it says how many
 * characters are left, or how many are too many. Nothing is cut off, and nobody is stopped while
 * writing. The script does what the one on the page does that specifies the component, and a test runs
 * that one as it is written.
 *
 * The visible count follows every character. Screen readers get the same words from a hidden region
 * (`role="status"`): it holds them from the start, for people who read the page, and speaks only while
 * the focus is in the field and people pause, so that it neither talks over what they type nor follows
 * them to the next field. Whoever comes to a text that is too long, as from a link of an Error Summary,
 * hears by how much: the error message names only the limit.
 *
 * @module
 */

/** A text area with a limit in `data-limit`. */
const LIMITED = 'textarea[data-limit]'

/** How often the script looks at the text while someone is in the field, in milliseconds. */
const LOOK = 1000

/**
 * How many looks in a row have to find the text unchanged before screen readers hear the count: a pause of
 * at least three seconds. After one second already, people who type slowly heard it after nearly every
 * letter.
 */
const PAUSE = 3

/** Looks at the text area that has the focus. */
let watching: ReturnType<typeof setInterval> | undefined

/**
 * @param target - What an event happened on.
 * @returns Whether it is a text area with a limit.
 */
function isLimited(target: EventTarget | null): target is HTMLTextAreaElement {
  return target instanceof HTMLTextAreaElement && target.matches(LIMITED)
}

/**
 * @param area - The text area.
 * @returns The hidden region that screen readers read the count from.
 */
function statusOf(area: HTMLTextAreaElement): Element | null | undefined {
  return area.parentElement?.querySelector('[role="status"]')
}

/**
 * Counts characters as people see them: a line break is one, and so is an emoji, which JavaScript stores
 * as two.
 *
 * @param area - The text area.
 * @returns How many characters are left; below zero, how many are too many.
 */
function charactersLeft(area: HTMLTextAreaElement): number {
  return Number(area.dataset.limit) - [...area.value].length
}

/**
 * Writes the visible count below its text area.
 *
 * @param area - The text area.
 * @returns The words of the count, e.g. „Noch 120 Zeichen“.
 */
function showCount(area: HTMLTextAreaElement): string {
  const left = charactersLeft(area)
  const words = left < 0 ? `${-left} Zeichen zu viel` : `Noch ${left} Zeichen`
  const count = area.parentElement?.querySelector('.field-count')
  if (count) {
    count.textContent = words
    count.classList.toggle('field-count-exceeded', left < 0)
  }
  return words
}

/**
 * Writes the words for screen readers, unless they are there already: some browsers take a region that
 * gets the same words once more for a changed one, and it speaks.
 *
 * @param area - The text area.
 * @param words - What they find in the hidden region from now on.
 */
function say(area: HTMLTextAreaElement, words: string): void {
  const status = statusOf(area)
  if (status && status.textContent !== words) status.textContent = words
}

/**
 * Writes both counts while nobody is in the field: screen readers find the words there and say nothing.
 *
 * @param area - The text area.
 */
function rest(area: HTMLTextAreaElement): void {
  statusOf(area)?.setAttribute('aria-live', 'off')
  say(area, showCount(area))
}

/**
 * Looks at the text once a second from now on. Programs for speech input change it without telling the
 * page, so an `input` event alone would miss what people dictate (GOV.UK Frontend does the same). A text
 * that is already too long leaves the hidden region empty, so that the first pause fills it: a region
 * speaks only when its words change.
 *
 * @param area - The text area, which has the focus.
 */
function watch(area: HTMLTextAreaElement): void {
  const words = showCount(area)
  say(area, charactersLeft(area) < 0 ? '' : words)
  statusOf(area)?.setAttribute('aria-live', 'polite')
  let seen = area.value
  let unchanged = 0
  clearInterval(watching)
  watching = setInterval(() => {
    // The page may have changed below the focus, which takes the field away without another event.
    if (document.activeElement !== area) return clearInterval(watching)
    const current = showCount(area)
    unchanged = area.value === seen ? unchanged + 1 : 0
    if (unchanged >= PAUSE) say(area, current)
    seen = area.value
  }, LOOK)
}

/**
 * Writes the counts of every text area with a limit, when a page has loaded or was restored. Somebody may
 * be in one of them already, before the scripts have arrived.
 */
export function showCounts(): void {
  for (const area of document.querySelectorAll<HTMLTextAreaElement>(LIMITED))
    if (area === document.activeElement) watch(area)
    else rest(area)
}

/** Writes them again after a form was reset, which empties its fields only after the event. */
export function countAfterReset(): void {
  setTimeout(showCounts)
}

/**
 * Lets the visible count follow every character.
 *
 * @param event - Something was typed anywhere on the page.
 */
export function countOnInput({ target }: Event): void {
  if (isLimited(target)) showCount(target)
}

/**
 * Lets screen readers hear the count while somebody is in the field.
 *
 * @param event - The focus has moved somewhere on the page.
 */
export function watchCount({ target }: FocusEvent): void {
  if (isLimited(target)) watch(target)
}

/**
 * Stops with the field: what is still to be said would otherwise be heard in the next one.
 *
 * @param event - The focus has left something on the page.
 */
export function leaveCount({ target }: FocusEvent): void {
  if (!isLimited(target)) return
  clearInterval(watching)
  rest(target)
}
