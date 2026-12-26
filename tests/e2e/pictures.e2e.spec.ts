/**
 * The page „Bilder“ (D-102): its overview shows every drawing small, and each of them leads to the drawing with the same
 * name, whose picture stands at the top of the window then, above its name, wide and narrow and without JavaScript. On
 * paper five small pictures stand in a row, and the words of a picture beside it, each label on the line of its words.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'

const PAGE = '/marke/bilder'

/** The names of all drawings in the list, in its order. */
const { drawings } = JSON.parse(
  readFileSync(new URL('../../pictures/pictures.json', import.meta.url), 'utf8'),
) as {
  drawings: { name: string; title: string }[]
}

for (const width of [1280, 320])
  test(`at ${width} px, every small picture leads to its drawing, with the picture at the top of the window`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto(PAGE)
    const found = await page.locator('.picture-overview a').evaluateAll(async (links) => {
      const painted = () =>
        new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const list = []
      for (const link of links as HTMLAnchorElement[]) {
        link.click()
        await painted()
        const entry = document.getElementById(location.hash.slice(1))
        const picture = entry?.querySelector('img')
        const top = picture?.getBoundingClientRect().top ?? -1
        list.push({
          title: link.textContent,
          leadsTo: entry?.querySelector('.picture-title')?.textContent,
          samePicture: picture?.src === link.querySelector('img')?.src,
          inView: top >= 0 && top <= 40,
        })
      }
      return list
    })
    expect(found).toEqual(
      drawings.map(({ title }) => ({ title, leadsTo: title, samePicture: true, inView: true })),
    )
  })

test('without JavaScript, the address of a drawing shows its picture at the top of the window', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto(`${PAGE}#${drawings.at(-1)!.name}`)
  const picture = await page.locator(`#${drawings.at(-1)!.name} img`).boundingBox()
  expect(picture!.y).toBeGreaterThanOrEqual(0)
  expect(picture!.y).toBeLessThanOrEqual(40)
  await context.close()
})

for (const width of [718, 642])
  test(`on paper ${width} px wide, five small pictures stand in a row and words beside their picture`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto(PAGE)
    await page.emulateMedia({ media: 'print' })
    const tops = await page
      .locator('.picture-overview img')
      .evaluateAll((pictures) =>
        pictures.map((picture) => Math.round(picture.getBoundingClientRect().top)),
      )
    for (const top of new Set(tops)) expect(tops.filter((other) => other === top)).toHaveLength(5)

    const wrong = await page.locator('.picture-list > li').evaluateAll((entries) =>
      entries
        .filter((entry) => {
          const picture = entry.querySelector('img')!.getBoundingClientRect()
          const words = [...entry.querySelectorAll('.picture-title, p, dl')].map((part) =>
            part.getBoundingClientRect(),
          )
          const besides = words.every(({ left, height }) => height > 0 && left > picture.right)
          const oneLine = [...entry.querySelectorAll('dt')].every((label) => {
            const [first] = label.nextElementSibling!.getClientRects()
            return Math.abs(first.top - label.getClientRects()[0].top) < 4
          })
          return !besides || !oneLine
        })
        .map((entry) => entry.id),
    )
    expect(wrong).toEqual([])
  })
