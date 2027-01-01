/**
 * The page „Bilder“ (D-102): its overview shows every drawing small, and each of them leads to the drawing with the same
 * name, whose picture stands at the top of the window then, above its name, wide and narrow and without JavaScript. On
 * paper five small pictures stand in a row, and the words of a picture beside it, each label on the line of its words.
 *
 * At the top of a landing page a drawing is cut at its sides. With the part that the page names for it, its yellow thing
 * stays whole in every usual window.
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
  drawings: { name: string; title: string; opening?: { position?: string; ground?: string } }[]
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

/** Windows as people have them, from a small phone and a tablet to a large screen, without the bars of the browser. */
const WINDOWS = [
  [320, 640],
  [392, 848],
  [768, 1024],
  [1024, 768],
  [1024, 1366],
  [1280, 800],
  [1366, 650],
  [1440, 789],
  [1536, 730],
  [1920, 950],
  [2560, 1300],
]

test('at the top of a landing page, the yellow thing of a drawing stays whole in every usual window', async ({
  page,
}) => {
  const fitting = drawings.filter(({ opening }) => opening)
  expect(fitting.length).toBeGreaterThan(10)
  await page.goto('/muster/mitglied-werden')
  /** Edges of everything yellow in each drawing, which is 1600 × 900 px large. */
  const yellow = await page.evaluate(
    (names) =>
      Promise.all(
        names.map(async (name) => {
          const image = new Image(1600, 900)
          image.src = `/pictures/drawings/${name}.svg`
          await image.decode()
          const context = new OffscreenCanvas(1600, 900).getContext('2d')!
          context.drawImage(image, 0, 0, 1600, 900)
          const { data } = context.getImageData(0, 0, 1600, 900)
          const edges = { left: 1600, right: 0, top: 900, bottom: 0 }
          for (let y = 0; y < 900; y++)
            for (let x = 0; x < 1600; x++) {
              const at = (y * 1600 + x) * 4
              if (data[at] < 0xf6 || data[at + 1] < 0xe4 || data[at + 2] > 0x20) continue
              edges.left = Math.min(edges.left, x)
              edges.right = Math.max(edges.right, x)
              edges.top = Math.min(edges.top, y)
              edges.bottom = Math.max(edges.bottom, y)
            }
          return edges
        }),
      ),
    fitting.map(({ name }) => name),
  )
  for (const { left, right } of yellow) expect(right - left).toBeGreaterThan(80)

  let narrowest = 1
  for (const [width, height] of WINDOWS) {
    await page.setViewportSize({ width, height })
    const found = await page.evaluate(
      ({ fitting, yellow }) => {
        const figure = document.querySelector<HTMLElement>('.opening-picture')!
        const image = figure.querySelector('img')!
        return fitting.map(({ name, opening }, i) => {
          figure.classList.toggle('opening-picture-on-ground', Boolean(opening!.ground))
          image.style.objectPosition = opening!.position ?? ''
          const { objectFit, objectPosition } = getComputedStyle(image)
          const [x, y] = objectPosition.split(' ').map((part) => parseFloat(part) / 100)
          const box = image.getBoundingClientRect()
          const scale = Math.max(box.width / 1600, box.height / 900)
          const [shownWidth, shownHeight] = [box.width / scale, box.height / scale]
          const [left, top] = [x * (1600 - shownWidth), y * (900 - shownHeight)]
          const edges = yellow[i]
          return {
            name,
            objectFit,
            share: shownWidth / 1600,
            room: Math.round(
              Math.min(
                edges.left - left,
                left + shownWidth - edges.right,
                edges.top - top,
                top + shownHeight - edges.bottom,
              ),
            ),
          }
        })
      },
      { fitting, yellow },
    )
    for (const { name, objectFit, share, room } of found) {
      const where = `${name} in a window of ${width} × ${height} px`
      expect(objectFit, where).toBe('cover')
      expect(room, `px of the drawing beside its yellow thing, ${where}`).toBeGreaterThan(0)
      narrowest = Math.min(narrowest, share)
    }
  }
  // Or the windows above would say nothing: in one of them hardly more than a third of a drawing shows.
  expect(narrowest).toBeLessThan(0.42)
})
