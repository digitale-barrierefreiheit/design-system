/**
 * What has to work in every engine where the actions of a Data Table stand in a Toolbar (docs/komponenten/data-table.md,
 * D-099 and D-106), below the rows or above them, in each look of the bar and with the scripts that the page prints. The
 * area around the bar keeps it in view and holds the message about a missing choice, which stands outside the bar, on
 * the color of the page. No button is filled, whatever is chosen, and none moves. The number stands in the bar, behind
 * its last group, on a phone on a line of its own, and in one frame it begins below the words of the buttons, not right
 * at the line of the bar. The bar is as wide as the surface of a chosen row, so that its buttons begin on the line of the
 * checkboxes, and in one frame as wide as the table. What stays in view, and how, the lists
 * `LONG_TABLES` in data-table.ts and `TOP_TABLES` in data-table-top.ts say for a bar, too. Chromium runs these checks in
 * data-table.e2e.spec.ts, the engines of Firefox and Safari in engines.e2e.spec.ts.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { longTable, openDataTable, PRINTED, PRINTED_TOOLBAR, scrollToMiddle } from './data-table'

/** How far the bar reaches beyond the lines of the table on both sides, in px. */
const BEYOND = { separate: 8, 'in-blocks': 8, 'in-frame': 0 } as const

/** The boxes of a Toolbar in a Data Table: the bar, its groups, its buttons, the number, the table and a checkbox. */
const readToolbar = (page: Page) =>
  page.locator('.data-table').evaluate((dataTable) => {
    const box = (part: Element) => {
      const { left, right, top, bottom } = part.getBoundingClientRect()
      return { left, right, top, bottom }
    }
    const all = (selector: string) => [...dataTable.querySelectorAll(selector)].map(box)
    return {
      bar: all('.toolbar')[0],
      groups: all('.toolbar-group'),
      buttons: all('.toolbar button'),
      chosen: all('.data-table-chosen')[0],
      table: all('.data-table-records')[0],
      choice: all('.data-table-choice input')[0],
      message: all('.data-table-actions .field-error')[0],
      looks: [...dataTable.querySelectorAll('.toolbar button')].map((button) => button.className),
      isMessageInBar: !!dataTable.querySelector('.toolbar .field-error'),
    }
  })

/**
 * Checks a Toolbar with four actions in each look, below the rows and above them, while it stays in view: the last
 * action, pressed without a choice, shows its message outside the bar, and no button moves; after a choice none of them
 * is filled, and the bar says how many rows are chosen.
 *
 * @param page - A page.
 */
export async function checkActionsInToolbar(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 760 })
  for (const hasActionsAtTop of [false, true])
    for (const toolbar of ['separate', 'in-blocks', 'in-frame'] as const) {
      const where = `${toolbar}, ${hasActionsAtTop ? 'above' : 'below'} the rows`
      await openDataTable(page, { content: longTable({ actions: 4, hasActionsAtTop, toolbar }) })
      await scrollToMiddle(page)
      const before = await readToolbar(page)
      const plain = Array<string>(4).fill('button-secondary')
      expect(before.looks, where).toEqual(plain)
      const beyond = BEYOND[toolbar]
      const ends = [before.table.left - before.bar.left, before.bar.right - before.table.right]
      for (const end of ends)
        expect(end, `${where}: as wide as a chosen row`).toBeCloseTo(beyond, 0)
      const [{ left: first }] = before.buttons
      const at = beyond ? before.choice.left : before.table.left + 6
      expect(first, `${where}: on the line of the checkboxes`).toBeCloseTo(at, 0)

      await page.locator('.toolbar button').last().click()
      const message = page.locator('.data-table-actions .field-error')
      await expect(message, where).toHaveText('Fehler: Wähle mindestens ein Kriterium aus.')
      await expect(message, `${where}: the message`).toBeInViewport({ ratio: 0.98 })
      const shown = await readToolbar(page)
      expect(shown.isMessageInBar, `${where}: the message in the bar`).toBe(false)
      const apart = hasActionsAtTop
        ? shown.message.top - shown.bar.bottom
        : shown.bar.top - shown.message.bottom
      expect(apart, `${where}: the message outside the bar`).toBeGreaterThan(3)
      for (const [index, { left, top }] of shown.buttons.entries()) {
        const { left: x, top: y } = before.buttons[index]
        expect(Math.hypot(left - x, top - y), `${where}: button ${index}`).toBeLessThanOrEqual(1)
      }

      for (const row of [19, 20]) await page.locator('.data-table-choice input').nth(row).check()
      await expect(message, `${where}: after a choice`).toBeHidden()
      const chosen = page.locator('.toolbar > .data-table-chosen')
      await expect(chosen, where).toHaveText('2 Kriterien ausgewählt')
      const after = await readToolbar(page)
      expect(after.looks, `${where}: nothing is filled`).toEqual(plain)
      const last = after.groups.at(-1)!
      const isBehind =
        after.chosen.top >= last.bottom - 1 ||
        (after.chosen.left > last.right && after.chosen.top > last.top - 1)
      expect(isBehind, `${where}: the number behind the last group`).toBe(true)
      expect(after.chosen.right, `${where}: the number in the bar`).toBeLessThan(after.bar.right)

      // On a phone the number has a line of its own and begins there where the words of the first button begin, or in
      // single buttons and blocks where the first button does.
      await page.setViewportSize({ width: 390, height: 760 })
      const starts = await page.locator('.toolbar').evaluate((bar) => {
        const wordsOf = (part: Element) => {
          const words = document.createRange()
          words.selectNodeContents(part)
          return words.getBoundingClientRect()
        }
        const [first, number] = ['button', '.data-table-chosen'].map((part) =>
          bar.querySelector(part)!,
        )
        const { left, height } = first.getBoundingClientRect()
        const line = wordsOf(number)
        const { top, bottom } = number.getBoundingClientRect()
        return {
          button: left,
          words: wordsOf(first).left,
          number: line.left,
          high: bottom - top,
          least: height,
        }
      })
      expect(starts.number, `${where}: where the number begins on a phone`).toBeCloseTo(
        toolbar === 'in-frame' ? starts.words : starts.button,
        0,
      )
      if (toolbar === 'in-frame')
        expect(starts.high, `${where}: as high as a button`).toBeGreaterThanOrEqual(starts.least)
      await page.setViewportSize({ width: 900, height: 760 })
    }
}

/**
 * Checks the Toolbar that the page prints, in the Data Table that it prints: as wide as a chosen row, although its three
 * actions need less, and at every width inside the window; an action without a choice says what is missing, and with one
 * no button is filled. Where the rows stack, the number stands below the buttons, or it would seem to belong to the last
 * one.
 *
 * @param page - A page.
 */
export async function checkPrintedToolbar(page: Page): Promise<void> {
  await page.setViewportSize({ width: 900, height: 760 })
  const actions = /<div class="data-table-actions"[\s\S]*?<\/div>(?=\s*<\/form>)/
  expect(PRINTED).toMatch(actions)
  await openDataTable(page, { content: PRINTED.replace(actions, () => PRINTED_TOOLBAR) })
  const bar = page.getByRole('group', { name: 'Aktionen für ausgewählte Dateien' })
  const buttons = bar.getByRole('button')
  await expect(buttons).toHaveText(['Herunterladen', 'Drucken', 'Löschen'])
  const wide = await readToolbar(page)
  expect(wide.bar.right, 'as wide as a chosen row').toBeCloseTo(wide.table.right + 8, 0)
  await buttons.last().click()
  await expect(page.locator('.data-table-actions > [aria-live="assertive"]')).toHaveText(
    'Fehler: Wähle mindestens ein Kriterium aus.',
  )
  await page.getByRole('checkbox', { name: 'Alle 7 auswählen', exact: true }).check()
  await expect(bar.locator('.data-table-chosen')).toHaveText('1 Kriterium ausgewählt')
  for (const button of await buttons.all()) await expect(button).toHaveClass('button-secondary')
  for (const width of [320, 390, 480, 560, 600]) {
    await page.setViewportSize({ width, height: 760 })
    const { groups, chosen, bar } = await readToolbar(page)
    expect(chosen.top, `${width} px: the number`).toBeGreaterThanOrEqual(groups.at(-1)!.bottom)
    const wide = await page.evaluate(() => document.documentElement.scrollWidth)
    expect([bar.left >= 0, bar.right <= width, wide], `${width} px`).toEqual([true, true, width])
  }
}
