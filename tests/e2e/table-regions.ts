/**
 * The script of the page about building blocks that lets the Tab key stop at tables only while they scroll.
 * The tests run it as the page prints it, in every engine.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { openWithStyles, samples } from './samples'

/** A table as the page prints it, with as many columns; two fit into every window, eight do not. */
const table = (columns: number): string => `
  <div class="table-scroll" role="region" tabindex="0" aria-label="Tabelle mit ${columns} Spalten">
    <table>
      <thead><tr>${'<th scope="col">Spaltenname</th>'.repeat(columns)}</tr></thead>
      <tbody><tr><th scope="row">Name</th>${'<td>Wert</td>'.repeat(columns - 1)}</tr></tbody>
    </table>
  </div>`

/** Expects a table to be a region with a name at which the Tab key stops, or none of it. */
async function expectRegion(region: Locator, name: string | undefined, where: string) {
  for (const [attribute, value] of [
    ['role', 'region'],
    ['aria-label', name],
    ['tabindex', '0'],
  ])
    await expect
      .poll(() => region.getAttribute(attribute!), `${where}: ${attribute}`)
      .toBe(name === undefined ? null : value)
}

/**
 * Checks the script: a table that fits is no region and no stop, one that scrolls is both and keeps its name,
 * also when the window changes its width and back again, and a table that holds the focus keeps it until people
 * have gone on.
 *
 * @param page - A page.
 */
export async function checkTableRegions(page: Page): Promise<void> {
  const errors: string[] = []
  page.on('pageerror', ({ message }) => errors.push(message))
  const scripts = samples('digital/bausteine', 'js')
  expect(scripts).toHaveLength(1)
  await page.setViewportSize({ width: 700, height: 600 })
  await openWithStyles(page, `${table(2)}${table(8)}<button>Danach</button>`)
  const small = page.locator('.table-scroll').first()
  const large = page.locator('.table-scroll').last()
  await expectRegion(small, 'Tabelle mit 2 Spalten', 'before the script')

  await page.addScriptTag({ content: scripts[0] })
  await expectRegion(small, undefined, 'a table that fits')
  await expectRegion(large, 'Tabelle mit 8 Spalten', 'a table that scrolls')

  await page.setViewportSize({ width: 1600, height: 600 })
  await expectRegion(large, undefined, 'the same table in a wide window')
  await page.setViewportSize({ width: 700, height: 600 })
  await expectRegion(large, 'Tabelle mit 8 Spalten', 'and in the narrow one again')

  await large.focus()
  await page.setViewportSize({ width: 1600, height: 600 })
  // The script has seen the new width once the table fits and a frame has passed.
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 50))),
  )
  await expect(large, 'a table that holds the focus').toBeFocused()
  await expectRegion(large, 'Tabelle mit 8 Spalten', 'a table that holds the focus')
  await page.locator('button').focus()
  await expectRegion(large, undefined, 'after the focus has gone')
  await expect(page.locator('button')).toBeFocused()
  expect(errors).toEqual([])
}
