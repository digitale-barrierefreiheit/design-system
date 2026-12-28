/**
 * Turns German as we write it into what a computer voice has to say: `say('Wir sind von 12–16 Uhr da.', 'woman')`.
 *
 * The voices read most of our texts well by themselves, but they swallow the „bis“ in 12–16, call § „Absatz“ and read a
 * telephone number as millions. This file holds the rules for that, `voice.json` the words, the pauses and the two voices.
 * It knows nothing of our recordings, so that the text reader of the website can work with the same rules.
 *
 * The answer is SSML, the markup for speech of the W3C. Nothing here calls Azure.
 */
import settings from './voice.json' with { type: 'json' }

export const { voices, pauses, words, slower } = settings

const xml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
/** A pause as people hear it. `say` takes away what the voice adds by itself. */
export const pause = (ms) => `<break time="${ms}ms"/>`
/** Marks for the parts that are spoken more slowly: addresses and numbers that somebody writes down. */
const SLOW = ['\u0001', '\u0002']
const slowly = (parts, between) => SLOW[0] + parts.join(between) + SLOW[1]

const DIGITS = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun']
/** The digits of a number in groups of two or three: that is how people dictate and remember them. */
export function groups(digits) {
  const list = []
  let rest = digits
  if (rest.length % 2 && rest.length > 1) {
    list.push(rest.slice(0, 3))
    rest = rest.slice(3)
  }
  while (rest.length) {
    list.push(rest.slice(0, 2))
    rest = rest.slice(2)
  }
  return list
}
function telephone(number) {
  const parts = number
    .replace(/\(0\)/, '')
    .trim()
    .split(/[^\d+]+/)
    .filter(Boolean)
  // +49 and the area code stay whole; what follows is dictated in small groups.
  const area = number.startsWith('+') ? 2 : 1
  const said = parts
    .flatMap((part, i) => (i < area ? [part] : groups(part)))
    .map((part) => [...part].map((c) => (c === '+' ? 'plus' : DIGITS[c])).join(' '))
  return slowly(said, `,${pause(pauses.inAddress)} `)
}
const SIGNS = {
  '.': 'Punkt',
  '-': 'Bindestrich',
  _: 'Unterstrich',
  '/': 'Schrägstrich',
  '+': 'Plus',
}
/** The pauses of an address fall where somebody who writes it down needs them: around „ät“, before „Punkt“ and „Schrägstrich“. */
const spelled = (text) =>
  text
    .split(/([.\-_/+])/)
    .filter(Boolean)
    .map((part) => (/[./]/.test(part) ? pause(pauses.inAddress) : '') + (SIGNS[part] ?? xml(part)))
    .join(' ')
const address = (text) =>
  slowly(
    text
      .replace(/^https?:\/\//, '')
      .replace(/\/$/, '')
      .split('@')
      .map(spelled),
    `${pause(pauses.inAddress)} ät${pause(pauses.inAddress)} `,
  )

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll(' ', '\\s')
const letter = '[\\p{L}\\p{N}]'
const known = [...words]
  .sort((a, b) => b.write.length - a.write.length)
  .map(({ write, say, ipa, before }) => ({
    find: `${/^[\p{L}]/u.test(write) ? `(?<!${letter})` : ''}${escaped(write)}${/[\p{L}\p{N}]$/u.test(write) ? `(?!${letter})` : ''}${before === 'number' ? '(?=\\s?\\d)' : ''}`,
    say: () =>
      ipa
        ? `<phoneme alphabet="ipa" ph="${ipa}">${xml(write)}</phoneme>`
        : xml(say) + (/^\W/u.test(write) ? ' ' : ''),
  }))
const MONTHS = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember'
/** What is looked for, in this order; the first rule that fits at a place wins there, the rest stays as it is. */
const RULES = [
  { find: '[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+', say: address },
  {
    find: '(?:https?:\\/\\/)?(?:[\\w-]+\\.)+(?:org|de|eu|com|net|at|ch)(?:\\/[\\w\\/-]*)?(?![\\w])',
    say: address,
  },
  {
    find: '(?<![\\d+])(?:\\+\\d{2}|0\\d{2,4})(?:\\s?\\(0\\))?[\\s/-]+\\d[\\d\\s/-]{3,}\\d',
    say: telephone,
  },
  ...known,
  // 3.–5. Mai, 12–16 Uhr, 2025–2027
  {
    find: `\\d+\\.\\s?[–-]\\s?\\d+\\.(?=\\s(?:${MONTHS}))`,
    say: (found) => found.replace(/\s?[–-]\s?/, ' bis '),
  },
  {
    find: '(?<![\\d.])\\d+(?:,\\d+)?\\s?–\\s?\\d+(?:,\\d+)?',
    say: (found) => found.replace(/\s?–\s?/, ' bis '),
  },
  // 4,5 : 1 and 3:1, but not 18:30
  {
    find: '\\d+(?:,\\d+)?\\s:\\s\\d+|\\d+,\\d+:\\d+|(?<![\\d:])\\d+:\\d(?![\\d:])',
    say: (found) => found.replace(/\s?:\s?/, ' zu '),
  },
  { find: '−\\s?(?=\\d)', say: () => 'minus ' },
  { find: '\\s?→\\s?', say: () => ', dann ' },
  // „Drück die 1.“ would become „Drück die erste“
  {
    find: '(?<=(?:rück|rücke|ähl|ähle)\\sdie\\s)\\d(?![\\d,:])',
    say: (found) => DIGITS[found].replace(/^./, (c) => c.toUpperCase()),
  },
  // Our colon makes the short pause by itself, other signs would be read aloud.
  { find: `(?<=${letter})[*_](?=innen|in(?!${letter}))`, say: () => ':' },
  { find: `(?<!${letter})([Ee])ine:n(?!${letter})`, say: (found) => `${found[0]}ine oder einen` },
  { find: `(?<!${letter})([Jj])ede:r(?!${letter})`, say: (found) => `${found[0]}ede und jeder` },
]
const every = new RegExp(
  RULES.map(({ find }) => `(${find.replace(/\((?!\?)/g, '(?:')})`).join('|'),
  'gu',
)

/** Soft hyphens go, special spaces become normal ones. */
export const clean = (text) =>
  text
    .replace(/\u00ad|\u200b|\u2060/g, '')
    .replace(/[\u00a0\u202f\u2009\s]+/g, ' ')
    .trim()

/** The words of a text as SSML, without voice and speed. `‖` stands for the pause before what somebody can do. */
export function spoken(text) {
  const plain = clean(text)
  let made = '',
    from = 0
  for (const found of plain.matchAll(every)) {
    made +=
      xml(plain.slice(from, found.index)) +
      RULES[found.slice(1).findIndex((group) => group !== undefined)].say(found[0])
    from = found.index + found[0].length
  }
  return (made + xml(plain.slice(from)))
    .replace(/\s*‖\s*/g, ` ${pause(pauses.beforeAction)} `)
    .replace(/ {2,}/g, ' ')
}

const percent = (rate) => `${rate >= 0 ? '+' : ''}${Math.round(rate)}%`
/** Speed of a voice in percent, for addresses and numbers slower by the factor `slower`. */
const speeds = (rate) => {
  const usual = 1 + parseFloat(rate) / 100
  return [percent((usual - 1) * 100), percent((usual * slower - 1) * 100)]
}

/**
 * The whole document for one voice. `text` is one text or a list of blocks: `{ kind: 'heading' | 'paragraph' | 'item', text }`.
 * Between them come the pauses of voice.json. `‖‖` in a text, after a sentence, gives people time to fetch a pen. `rate`,
 * `as` and `adds` are for tests: another speed, another voice of Azure.
 */
export function say(
  text,
  who,
  {
    rate = voices[who].rate,
    as = voices[who].azure,
    adds = voices[who].adds,
    sentence = pauses.sentence,
  } = {},
) {
  const [usual, slow] = speeds(rate)
  const blocks = (typeof text === 'string' ? [{ kind: 'paragraph', text }] : text).flatMap(
    (block) => block.text.split('‖‖').map((part, i) => ({ ...block, text: part, dictated: i > 0 })),
  )
  const less = (ms) => Math.max(0, ms - adds)
  // A heading and an item of a list have no full stop. With one the voice goes down at their end, as people do.
  const whole = (one) => (/[.!?:…]["“”‘’)]*$/.test(one) ? one : `${one}.`)
  const wanted = (one, next) =>
    next.dictated
      ? pauses.beforeDictation
      : next.kind === 'heading'
        ? pauses.beforeHeading
        : one.kind === 'heading'
          ? pauses.afterHeading
          : one.kind === 'item' && next.kind === 'item'
            ? pauses.item
            : pauses.paragraph
  // After most blocks a sentence has ended, so only what is missing to the longer pause is added. A colon ends none: there
  // the voice makes no pause of its own, and the whole one is needed.
  const between = (one, next) =>
    /:["“”‘’)]*$/.test(clean(one.text))
      ? less(wanted(one, next))
      : wanted(one, next) - pauses.sentence
  const inside = (text) =>
    spoken(whole(clean(text))).replace(/<break time="(\d+)ms"\/>/g, (_, ms) =>
      less(ms) ? pause(less(ms)) : '',
    )
  const body = blocks
    .map((block, i) => (i ? pause(between(blocks[i - 1], block)) : '') + inside(block.text))
    .join('')
  // Speeds do not lie inside each other: a slow part closes the usual speed and opens it again.
  const paced =
    `<prosody rate="${usual}">${body.replaceAll(SLOW[0], `</prosody><prosody rate="${slow}">`).replaceAll(SLOW[1], `</prosody><prosody rate="${usual}">`)}</prosody>`.replace(
      /<prosody rate="[^"]*">([\s.,!?]*)<\/prosody>/g,
      '$1',
    )
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="http://www.w3.org/2001/mstts" xml:lang="de-DE"><voice name="${as}"><mstts:silence type="Sentenceboundary-exact" value="${less(sentence)}ms"/><mstts:silence type="Leading-exact" value="0ms"/><mstts:silence type="Tailing-exact" value="0ms"/>${paced}</voice></speak>`
}
