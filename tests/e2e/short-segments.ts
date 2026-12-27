/**
 * What a segmented button does whose author says that all its words are short (docs/komponenten/segmented-button.md,
 * section „Kurze Wörter“, D-078): its segments stand side by side on a phone, too, and stack only below 5.75 rem a
 * segment and a quarter more. Each engine gives the words another width and shares out a row in its own way, so
 * Chromium runs this in toggle-button.e2e.spec.ts and the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { TEXT_SPACING } from './reader-settings'
import { openWithStyles } from './samples'

/** The widest German words of five letters that we have found for segments. */
const WIDEST = ['Namen', 'Woche', 'Thema', 'Datum']

/** The words of a calendar. */
const CALENDAR = ['Tag', 'Woche', 'Monat', 'Jahr']

/** A segmented button in a column of this width, with its second segment on. */
const group = (words: string[], width: number, classes: string) =>
  `<div style="inline-size: ${width}px"><fieldset class="segmented-button ${classes}" role="radiogroup">${words
    .map(
      (word, index) =>
        `<label class="segment"><input class="segment-control" type="radio" name="${words.length}-${width}-${classes}-${words[0]}"${index === 1 ? ' checked' : ''}>${word}</label>`,
    )
    .join('')}</fieldset></div>`

/** Every segmented button with its segments, each with its box, its words and the lines on which they stand. */
const readSegments = (page: Page) =>
  page.locator('.segmented-button').evaluateAll((groups) =>
    groups.map((element) =>
      [...element.querySelectorAll('.segment')].map((segment) => {
        const words = document.createRange()
        words.selectNode(segment.lastChild!)
        const { left, right, top, width } = segment.getBoundingClientRect()
        const text = words.getBoundingClientRect()
        const lines = new Set([...words.getClientRects()].map((line) => Math.round(line.top)))
        return {
          ...{ left, right, top, width, lines: lines.size },
          start: text.left - left - segment.clientLeft,
          end: left + segment.clientLeft + segment.clientWidth - text.right,
        }
      }),
    ),
  )

/** Whether all segments stand side by side. */
const isRow = (segments: { top: number }[]) =>
  segments.every(({ top }) => Math.abs(top - segments[0].top) < 1)

/**
 * Segments with short words: side by side from 11.75, 17.5 and 23.25 rem on, stacked in a column 1 px narrower, every
 * word whole and inside its segment, also the widest ones with the text spacing of a reader; as wide with the check mark
 * as without; and none that moves when another one is chosen.
 *
 * @param page - The page.
 */
export async function checkShortSegments(page: Page): Promise<void> {
  const SHORT = 'segmented-button-short-words'
  await page.setViewportSize({ width: 1000, height: 900 })
  for (const spacing of ['', `<style>${TEXT_SPACING}</style>`]) {
    for (const words of [WIDEST, CALENDAR]) {
      for (const count of [2, 3, 4]) {
        const least = count * 92 + 4
        const some = words.slice(0, count)
        const where = `${some.join(', ')}${spacing && ', text spacing'}`
        await openWithStyles(
          page,
          `${spacing}<main>${[
            group(some, least, SHORT),
            group(some, least - 1, SHORT),
            group(some, 600, SHORT),
            group(some, 600, `${SHORT} segmented-button-without-check-mark`),
          ].join('')}</main>`,
        )
        const before = await readSegments(page)
        const [narrow, narrower, wide, unmarked] = before
        expect(isRow(narrow), `${where}, side by side at ${least} px`).toBe(true)
        expect(isRow(narrower), `${where}, stacked at ${least - 1} px`).toBe(false)
        for (const segments of before)
          for (const { lines } of segments) expect(lines, `${where}, whole words`).toBe(1)
        for (const { start, end } of narrow) {
          // Safari's engine draws „Namen“ a pixel wider than its segment there, with its check mark and text spacing.
          expect(Math.min(start, end), `${where}, words inside their segments`).toBeGreaterThan(-2)
        }
        for (const [index, { start, end, width }] of unmarked.entries()) {
          expect([start, end].map(Math.round), `${where}, 16 px beside the words`).toEqual([16, 16])
          expect(width, `${where}, as wide with the mark`).toBeCloseTo(wide[index].width, 1)
        }

        // Another one is chosen: the check mark comes and goes, and nothing moves.
        for (const input of await page.locator('.segment:first-of-type input').all())
          await input.check()
        for (const [index, segments] of (await readSegments(page)).entries())
          for (const [of, { left, width }] of segments.entries()) {
            expect(left, `${where}, in its place`).toBeCloseTo(before[index][of].left, 1)
            expect(width, `${where}, as wide as before`).toBeCloseTo(before[index][of].width, 1)
          }
      }
    }
  }
}
