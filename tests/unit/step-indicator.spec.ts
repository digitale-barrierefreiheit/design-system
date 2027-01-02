/**
 * Step Indicators in the examples and code samples of the manual (D-124): the words above a sign name the step that the
 * sign shows as open and the number of its steps. The sign only repeats them and is hidden from screen readers. Where the
 * steps have names, these stand in a list with the same open step, „, erledigt“ stands at each step that is done and nowhere
 * else, and the words above name the open step too. And the widths that the page names are those of the tokens.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { glob } from 'node:fs/promises'
import { expect, it } from 'vitest'

/** The repository's root. */
const ROOT = new URL('../../', import.meta.url)

/** A whole Step Indicator: its words, its sign and, where it has them, its names. */
const INDICATOR = new RegExp(
  [
    '<div\\s+class="step-indicator(?: step-indicator-with-\\w+)?">',
    '<p\\s+class="step-indicator-words"(?:\\s+id="[\\w-]+")?>([\\s\\S]*?)</p>',
    '<div\\s+class="step-indicator-sign"\\s+aria-hidden="true">([\\s\\S]*?)</div>',
    '(?:<ol\\s+class="step-indicator-names"\\s+role="list">([\\s\\S]*?)</ol>\\s*)?</div>',
  ].join('\\s*'),
  'g',
)

/** What screen readers say at each step that is done, hidden from everybody else. */
const DONE = '<span class="visually-hidden">, erledigt</span>'

/** A piece of HTML without the line breaks and spaces with which a sample is easier to read. */
const plain = (html: string) =>
  html
    .replace(/\s+/g, ' ')
    .replace(/(?<=>) | (?=<)/g, '')
    .trim()

it('says in words what it shows, and names every step that is done', async () => {
  const found: string[] = []
  let indicators = 0
  for await (const path of glob('docs/**/*.md', { cwd: ROOT })) {
    const text = readFileSync(new URL(path, ROOT), 'utf8')
    const all = [...text.matchAll(INDICATOR)]
    indicators += all.length
    // One whose parts are in another order, or that misses one, would go unseen otherwise.
    const written = text.match(/<div\s+class="step-indicator[" ]/g)?.length ?? 0
    if (written !== all.length)
      found.push(`${path}: ${written - all.length} that are not built as the page says`)
    for (const [whole, words, sign, names] of all) {
      const tell = (fault: string) => found.push(`${path}: ${fault}: ${plain(whole).slice(0, 400)}`)
      const [, step, count, hidden = ''] =
        plain(words).match(
          /^Schritt (\d+) von (\d+)(?:<span class="visually-hidden">: (.+)<\/span>)?$/,
        ) ?? []
      if (!step) {
        tell('words that say something else')
        continue
      }
      const index = Number(step) - 1
      const expected = Array.from({ length: Number(count) }, (_, place) =>
        place === index ? '<span aria-current="step"></span>' : '<span></span>',
      )
      if (plain(sign) !== expected.join('')) tell('a sign that shows something else')
      if (names === undefined) {
        if (hidden) tell('a name without the others')
        continue
      }
      const entries = [...plain(names).matchAll(/<li([^>]*)>(.*?)<\/li>/g)].map(
        ([, mark, content]) => ({
          mark,
          isDone: content.endsWith(DONE),
          name: content.replace(DONE, ''),
        }),
      )
      if (entries.length !== expected.length) tell(`${entries.length} names`)
      if (
        entries.some(({ mark }, place) => mark !== (place === index ? ' aria-current="step"' : ''))
      )
        tell('another open step in the names')
      if (entries.some(({ isDone }, place) => isDone !== place < index)) tell('„, erledigt“')
      if (entries[index]?.name !== hidden) tell(`„${hidden}“ is not the name of the open step`)
      for (const { name } of entries)
        if (!/^[\p{L}-]{1,12}(?: [\p{L}-]{1,12})?$/u.test(name)) tell(`„${name}“ has no room`)
    }
  }
  expect(found).toEqual([])
  expect(indicators).toBeGreaterThan(12)
})

it('has room from the widths on that its page names, and ends with the fields of a form', () => {
  const page = readFileSync(new URL('docs/komponenten/step-indicator.md', ROOT), 'utf8').replaceAll(
    '&#8239;',
    ' ',
  )
  const tokens = readFileSync(new URL('packages/css/tokens.css', ROOT), 'utf8')
  const width = (name: string, unit = 'rem') =>
    Number(tokens.match(new RegExp(`--dbf-${name}: ([\\d.]+)${unit};`))![1])
  const signs = width('container-steps-signs')
  const many = width('container-steps-signs-many')
  const names = width('container-steps-names')
  const inWords = (rem: number) => `${String(rem).replace('.', ',')} rem`
  const from = (rem: number) => `ab ${inWords(rem)} (${rem * 16} px)`
  const widest = width('text-measure-reading', 'em') * width('text-size-body') * 16
  for (const part of [
    `| ${from(signs)} | ${from(names)} |\n`,
    `| ${from(signs)} | ${from(names)}, aber nicht in Pfeilen |\n`,
    `| ${from(many)} | nie |\n`,
    `${inWords(signs)} bei bis zu fünf Schritten, ${inWords(many)} bei bis zu acht |`,
    `Breite, ab der jeder Name an seinem Schritt steht, ${inWords(names)} |`,
    `| Breite | höchstens ${widest} px,`,
  ])
    expect(page).toContain(part)
  // A threshold as wide as the widest sign would depend on how a browser rounds at each zoom.
  expect(names * 16).toBeLessThan(widest - 2)
})
