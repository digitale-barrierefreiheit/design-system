/**
 * Tests the words out of which the example on the page of the Password Field suggests a password (D-121), and what that
 * page says about suggested passwords: every one has to meet the rules that the same page names.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { passwordWords } from '../../docs/.vitepress/theme/password-words'

const page = readFileSync(
  new URL('../../docs/komponenten/password-field.md', import.meta.url),
  'utf8',
)

/** How many words the script of the page takes. */
const taken = Number(/const WORDS_OF_A_PASSWORD = (\d+)/.exec(page)?.[1])

describe('the words of a suggested password', () => {
  it('are as many as the page says, and none stands there twice', () => {
    expect(new Set(passwordWords).size).toBe(passwordWords.length)
    expect(page).toContain(`hat nur ${passwordWords.length}&nbsp;Wörter`)
  })

  it('begin with a capital and hold only letters that every system takes', () => {
    for (const word of passwordWords) expect(word).toMatch(/^[A-Z][a-z]+$/)
  })

  it('meet every rule of the page, also the shortest of them', () => {
    const lengths = passwordWords.map(({ length }) => length).sort((one, other) => one - other)
    const shortest = lengths.slice(0, taken).reduce((sum, length) => sum + length, taken - 1)
    const least = [...page.matchAll(/data-rule="length" data-least="(\d+)"/g)].map(([, number]) =>
      Number(number),
    )
    expect(least.length).toBeGreaterThan(0)
    expect(shortest).toBeGreaterThanOrEqual(Math.max(...least))
    // Capital letters, small letters and the spaces between the words: three kinds of characters.
    const kinds = [...page.matchAll(/data-rule="kinds" data-least="(\d+)"/g)].map(([, number]) =>
      Number(number),
    )
    expect(Math.max(...kinds)).toBeLessThanOrEqual(3)
  })

  it('come from a list with the possibilities that the page names', () => {
    expect(page).toContain('Liste mit 7.776 deutschen Wörtern')
    expect(taken).toBe(5)
    expect(page).toContain(`${Math.floor(7776 ** taken / 1e18)}&nbsp;Trillionen Möglichkeiten`)
  })
})
