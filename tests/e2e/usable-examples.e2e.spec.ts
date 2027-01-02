/**
 * The examples that people can use on the pages of Dialog, Popover, Tooltip, Callout and Data Table (D-123). They are
 * components of the Vue library, and everything that these do by themselves has its tests there. Here stands that each
 * example does what the words around it promise. The library takes a press right after something has opened or closed for
 * the second one of a double click (DOUBLE_CLICK), so the tests wait as people do.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { DIALOG_OPENS, DOUBLE_CLICK, nameSign } from './above-page'
import { untilScriptsHaveRun } from './samples'

/** Opens the page of a component and finds its example. */
async function openExample(page: Page, component: string) {
  await page.goto(`/komponenten/${component}`)
  await untilScriptsHaveRun(page)
  return page.locator('.example-with-script .example-stage')
}

test('the dialogs on their page put a link into the text and delete the text', async ({ page }) => {
  const example = await openExample(page, 'dialog')
  const text = example.getByRole('textbox', { name: 'Text' })
  const before = await text.inputValue()

  await example.getByRole('button', { name: 'Link einfügen' }).click()
  const task = example.getByRole('dialog', { name: 'Link einfügen' })
  const address = task.getByRole('textbox', { name: 'Adresse der Seite' })
  await expect(address).toBeFocused()
  await page.waitForTimeout(DIALOG_OPENS + 100)
  await address.press('Enter')
  await expect(task).toContainText('Fehler: Gib die Adresse der Seite ein.')
  await address.fill('w3.org')
  await address.press('Enter')
  await expect(task).toContainText('Fehler: Gib die Adresse vollständig ein')
  await address.fill('https://w3.org/')
  await address.press('Enter')
  await expect(task).toBeHidden()
  await expect(text).toHaveValue(`${before} https://w3.org/`)
  await expect(example.getByRole('button', { name: 'Link einfügen' })).toBeFocused()
  await expect(example).toContainText('Der Link steht jetzt am Ende des Textes.')

  await page.waitForTimeout(DOUBLE_CLICK)
  await example.getByRole('button', { name: 'Entwurf löschen' }).click()
  await expect(example).not.toContainText('Der Link steht jetzt am Ende des Textes.')
  const question = example.getByRole('dialog', { name: 'Entwurf löschen?' })
  await expect(question.getByRole('button', { name: 'Abbrechen' })).toBeFocused()
  await page.waitForTimeout(DIALOG_OPENS + 100)
  await question.getByRole('button', { name: 'Entwurf löschen' }).click()
  await expect(question).toBeHidden()
  await expect(text).toHaveValue('')
  await expect(example).toContainText('Der Entwurf ist gelöscht.')
})

test('the settings in the popover on its page change the subtitle at once, and the next popover closes the first', async ({
  page,
}) => {
  const example = await openExample(page, 'popover')
  const subtitle = example.getByText('Zuerst schreibst du auf, was gesagt wird.')
  const look = () =>
    subtitle.evaluate((element) => {
      const { backgroundColor, fontSize } = getComputedStyle(element)
      return { backgroundColor, size: parseFloat(fontSize) }
    })
  const before = await look()
  await example.getByRole('button', { name: 'Untertitel einstellen' }).click()
  const settings = example.getByRole('group', { name: 'Untertitel einstellen' })
  await page.waitForTimeout(DOUBLE_CLICK)
  await settings.getByText('Groß').click()
  await settings.getByText('Dunkle Fläche hinter den Untertiteln').click()
  const after = await look()
  expect(after.size).toBeGreaterThan(before.size)
  expect(before.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
  expect(after.backgroundColor).toBe('rgba(0, 0, 0, 0)')

  await page.waitForTimeout(DOUBLE_CLICK)
  await example.getByRole('button', { name: 'Was ist Audiodeskription?' }).click()
  await expect(settings).toBeHidden()
  await expect(example.getByText('Das hilft allen, die wenig oder nichts sehen.')).toBeVisible()
})

test('every symbol in the toolbar on the page of the Tooltip shows its name, and the Escape key closes it', async ({
  page,
}) => {
  const example = await openExample(page, 'tooltip')
  const controls = example.locator('.toolbar :is(button, input)')
  await expect(controls).toHaveCount(4)
  for (const [index, name] of ['Rückgängig', 'Wiederholen', 'Überschrift', 'Fett'].entries()) {
    if (index === 0) await controls.first().focus()
    else await page.keyboard.press('Tab')
    await expect(controls.nth(index)).toBeFocused()
    await expect(nameSign(page)).toHaveText(name)
  }
  await page.keyboard.press('Escape')
  await expect(nameSign(page)).toHaveCount(0)
  await expect(controls.last()).toBeFocused()
})

test('the callout on its page closes, gives the focus to what it explains and is back after a reload', async ({
  page,
}) => {
  const example = await openExample(page, 'callout')
  const callout = example.locator('.callout')
  await callout.getByRole('button', { name: 'Hinweis schließen' }).click()
  await expect(callout).toHaveCount(0)
  await expect(example.getByRole('radio', { name: 'Liste' })).toBeFocused()
  await page.reload()
  await expect(callout).toBeVisible()
})

test('the Data Table on its page sorts its files, deletes the chosen ones and brings them back', async ({
  page,
}) => {
  const example = await openExample(page, 'data-table')
  const names = example.getByRole('rowheader')
  await expect(names).toHaveCount(6)
  await example.getByRole('button', { name: 'Größe' }).click()
  await expect(names.first()).toHaveText('Untertitel für das Video')
  await expect(names.last()).toHaveText('Folien zum Vortrag')

  for (const name of ['Programm der Schulung', 'Folien zum Vortrag'])
    await example.getByRole('checkbox', { name }).check()
  await example.getByRole('button', { name: 'Dateien löschen' }).click()
  await expect(names).toHaveCount(4)
  await expect(example.getByRole('heading', { name: '2 Dateien sind gelöscht.' })).toBeFocused()
  await page.waitForTimeout(DOUBLE_CLICK)
  await example.getByRole('button', { name: 'Rückgängig machen' }).click()
  await expect(names).toHaveCount(6)
  await expect(example.getByRole('checkbox', { name: 'Programm der Schulung' })).toBeFocused()
})
