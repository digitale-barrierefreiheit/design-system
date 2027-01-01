/**
 * Collection, Cards with a picture and Description List (D-114). What collection.ts looks at, the tests in the engines of
 * Firefox and Safari look at as well. Here stand the measures too that the pages name, and which color a title has once
 * somebody has read its page.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import {
  checkCardsWithPicture,
  checkDates,
  checkListsOnPaper,
  checkPairs,
  checkPictureClicks,
  checkPicturePlace,
  checkRings,
} from './collection'
import { openSample, PHONE, WIDE } from './frame'

test('a click on the picture of an entry follows the link of its title', ({ page }) =>
  checkPictureClicks(page))

test('a small picture stands beside the words, and above them where a long word has no room beside it', ({
  page,
}) => checkPicturePlace(page))

test('the focus ring of a title and of a link that is a whole value covers no letter', ({ page }) =>
  checkRings(page))

test('the day of an event stands before its title, in a narrow list in a line above it', ({
  page,
}) => checkDates(page))

test('the pictures of Cards reach their frame, and the facts of a row stand on one line', ({
  page,
}) => checkCardsWithPicture(page))

test('paper shows every entry with its picture and its sentence', ({ page }) =>
  checkListsOnPaper(page))

test('names and values stand together, in columns of one width', ({ page }) => checkPairs(page))

test('a Collection has the measures that its page names', async ({ page }) => {
  /** Sizes of an entry, in the order of the table on the page. */
  const measures = (path: string) =>
    openSample(page, path).then(() =>
      page.evaluate(() => {
        const item = document.querySelectorAll('.collection-item')[1]
        const box = (part: string) => item.querySelector(part)!.getBoundingClientRect()
        const size = (part: string) =>
          Math.round(parseFloat(getComputedStyle(item.querySelector(part)!).fontSize))
        const picture = item.querySelector('.collection-picture')
        const title = box('.collection-title')
        return {
          title: size('.collection-title'),
          facts: size('.facts'),
          ...(picture
            ? {
                picture: [box('.collection-picture').width, box('.collection-picture').height].map(
                  Math.round,
                ),
                gap: Math.round(title.left - box('.collection-picture').right),
              }
            : { day: size('.calendar-number') }),
          room: Math.round(parseFloat(getComputedStyle(item).paddingBlockStart)),
        }
      }),
    )
  await page.setViewportSize(WIDE)
  expect(await measures('/beitraege')).toEqual({
    title: 28,
    facts: 16,
    picture: [224, 126],
    gap: 40,
    room: 28,
  })
  expect(await measures('/termine')).toEqual({ title: 28, facts: 16, day: 70, room: 28 })
  await page.setViewportSize(PHONE)
  expect(await measures('/beitraege')).toEqual({
    title: 22,
    facts: 16,
    picture: [104, 59],
    gap: 16,
    room: 28,
  })
  expect(await measures('/termine')).toEqual({ title: 22, facts: 16, day: 44, room: 28 })
})

test('on a phone the sentence of an entry with a picture is missing, and its page begins with it', async ({
  page,
}) => {
  await page.setViewportSize(PHONE)
  await openSample(page, '/beitraege')
  const first = page.locator('.collection-item').first()
  await expect(first.locator('p')).toBeHidden()
  const sentence = (await first.locator('p').textContent())!.replace(/\s+/g, ' ').trim()
  await first.locator('a').click()
  await expect(page.locator('main .lead')).toHaveText(sentence)
})
