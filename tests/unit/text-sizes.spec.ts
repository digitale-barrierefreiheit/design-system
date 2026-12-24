/**
 * The two tables of text sizes on the page „Typografie“ against the tokens: how large each level is from a narrow
 * window to a wide one, and in a window narrower than 20 rem the share of its width that a heading never exceeds, with
 * the size below which it never falls (D-092).
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

/** The repository's root. */
const ROOT = new URL('../../', import.meta.url)

const PAGE = readFileSync(new URL('docs/marke/typografie.md', ROOT), 'utf8').replaceAll(
  '&#8239;',
  ' ',
)

/** The sizes in rem and the shares of the window, by the name of their token without `text-size-`. */
const TOKENS = new Map(
  [
    ...readFileSync(new URL('packages/css/tokens.css', ROOT), 'utf8').matchAll(
      /--dbf-text-size-([\w-]+): ([\d.]+)(?:rem)?;/g,
    ),
  ].map(([, name, value]) => [name, Number(value)]),
)

/** A number as the page writes it, with a decimal comma. */
const read = (number: string): number => Number(number.replace(',', '.'))

it('names the smallest and the largest size of every level', () => {
  const rows = [...PAGE.matchAll(/^\| `(\w+)` \| (\d+)(?: bis (\d+))? px \|/gm)]
  expect(rows.map(([, level]) => level)).toEqual([
    'display',
    'h1',
    'h2',
    'h3',
    'lead',
    'body',
    'small',
    'fine',
  ])
  for (const [, level, least, most = least] of rows) {
    const smallest = TOKENS.get(`min-${level}`) ?? TOKENS.get(level)!
    expect([read(least), read(most)], level).toEqual([smallest * 16, TOKENS.get(level)! * 16])
  }
})

it('names the share of a narrow window and the least size of every heading', () => {
  const rows = [
    ...PAGE.matchAll(
      /^\| `(\w+)`(?: und `lead`)? \| ([\d,]+) % der Fensterbreite \| ([\d,]+) rem[^|]*\|/gm,
    ),
  ]
  expect(rows.map(([, level]) => level)).toEqual(['display', 'h1', 'h2', 'h3', 'h4'])
  for (const [, level, share, least] of rows) {
    expect(read(share), `the share of ${level}`).toBeCloseTo(TOKENS.get(`share-${level}`)! * 100, 6)
    expect(read(least), `the least size of ${level}`).toBe(TOKENS.get(`least-${level}`))
  }
})
