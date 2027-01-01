/**
 * The letter that stands for bold: an F where people read German, a B in every other language
 * (docs/marke/symbole.md). The language of the page decides, or that of a part of it, and nobody writes
 * another class: every element that names its language holds the drawing for the symbols inside it.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, type Page } from '@playwright/test'
import { openWithStyles } from './samples'

/**
 * Reads the path of a drawing, which the mask of its symbol holds.
 *
 * @param file - Name of the file without its ending.
 * @returns Its path data.
 */
const pathOf = (file: string) =>
  readFileSync(new URL(`../../packages/icons/svg/${file}.svg`, import.meta.url), 'utf8').match(
    / d="([^"]*)"/,
  )![1]

/** Both letters and the path of each. */
const LETTERS = { F: pathOf('bold-de'), B: pathOf('bold') }

/**
 * Reads which letter each symbol for bold shows, in their order on the page.
 *
 * @param page - The page.
 * @returns F, B, or nothing where a symbol shows neither.
 */
export const boldLetters = (page: Page): Promise<string[]> =>
  page.locator('.icon-bold').evaluateAll((symbols, letters) => {
    return symbols.map((symbol) => {
      const mask = decodeURIComponent(getComputedStyle(symbol).maskImage)
      return Object.entries(letters)
        .filter(([, path]) => mask.includes(`'${path}'`) || mask.includes(`"${path}"`))
        .map(([letter]) => letter)
        .join()
    })
  }, LETTERS)

/**
 * Checks the letter on pages in several languages, in parts in another one and after a script has changed
 * the language, as in an app that offers several.
 *
 * @param page - A page of its own.
 */
export async function checkBoldLetter(page: Page): Promise<void> {
  const symbol = '<span class="icon icon-bold"></span>'
  await openWithStyles(
    page,
    [
      symbol,
      `<p lang="en">${symbol}</p>`,
      `<p lang="de">${symbol}</p>`,
      `<p lang="fr">${symbol} <span lang="de-AT">${symbol}</span></p>`,
      '<span class="icon icon-bold" lang="en"></span>',
    ].join(''),
  )
  for (const [language, letter] of [
    ['de', 'F'],
    ['de-CH', 'F'],
    ['en', 'B'],
    ['nl', 'B'],
    ['', 'B'],
    ['de', 'F'],
  ]) {
    await page.evaluate((language) => {
      if (language) document.documentElement.lang = language
      else document.documentElement.removeAttribute('lang')
    }, language)
    expect(await boldLetters(page), `a page in „${language}“`).toEqual([
      letter,
      'B',
      'F',
      'B',
      'F',
      'B',
    ])
  }
}
