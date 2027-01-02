/**
 * What the examples on the page of the Password Field (docs/komponenten/password-field.md, D-121) ask of a new password,
 * and the passwords that they suggest. The library (D-083) does everything else.
 *
 * @module
 */
import type { DbfPasswordRule } from '@digitale-barrierefreiheit/vue'
import { passwordWords } from './password-words'

/** How many words a suggestion has: the BSI advises five or six. */
const WORDS = 5

/** The four kinds of characters: capital and small letters, digits and all others. */
const KINDS = [/\p{Lu}/u, /\p{Ll}/u, /\d/, /[^\p{L}\d]/u]

/**
 * Says what to write instead of letters that a system does not take.
 *
 * @param password - What somebody has written.
 * @returns The sentence, or an empty text where nothing is wrong.
 */
export const findProblem = (password: string): string =>
  /(?![a-z])\p{L}/iu.test(password)
    ? 'Bei Buchstaben gehen nur A bis Z. Schreib ä, ö, ü und ß als ae, oe, ue und ss.'
    : ''

/**
 * The rule that a password is long enough.
 *
 * @param least - Smallest number of characters.
 * @returns The rule.
 */
const askForLength = (least: number): DbfPasswordRule => ({
  text: `mindestens ${least}\u00A0Zeichen`,
  least,
  count: (password) => [...password].length,
})

/** What we advise: many characters and nothing else. */
export const LONG: DbfPasswordRule[] = [askForLength(15)]

/** What some systems ask for: a mixture of characters, and no umlauts. */
export const MIXED: DbfPasswordRule[] = [
  askForLength(8),
  {
    text: 'drei dieser vier Arten von Zeichen: große Buchstaben, kleine Buchstaben, Ziffern, andere wie Satzzeichen oder Leerzeichen',
    least: 3,
    count: (password) => KINDS.filter((kind) => kind.test(password)).length,
  },
  {
    text: 'bei Buchstaben nur A bis Z, kein ä, ö, ü oder ß',
    count: (password) => Number(password !== '' && !findProblem(password)),
  },
]

/**
 * Suggests a password.
 *
 * @returns Five words that chance has chosen.
 */
export const suggestPassword = (): string =>
  Array.from(
    crypto.getRandomValues(new Uint32Array(WORDS)),
    (number) => passwordWords[number % passwordWords.length],
  ).join(' ')
