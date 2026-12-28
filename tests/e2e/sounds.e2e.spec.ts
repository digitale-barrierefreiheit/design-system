/**
 * The pages „Klang“ (D-119) and „Gesprochene Texte“ (D-120): nothing sounds or loads by itself. A player that somebody
 * reaches learns how long its sound is, so that it can be turned down before it sounds; whoever starts one stops the
 * others, and a link to a file downloads it instead of playing it. Every heading, every player and every link has a name
 * of its own. Without JavaScript all of them are there, and on paper, where they are of no use, neither players nor
 * links, but the address of the page.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'

const PAGE = '/marke/klang'

const { sounds } = JSON.parse(
  readFileSync(new URL('../../sounds/sounds.json', import.meta.url), 'utf8'),
) as {
  sounds: { name: string; group: string; formats: string[] }[]
}

/** What each page shows, how many files it links to, and one of its headings. Samples of a voice have no link. */
const PAGES = [
  {
    path: PAGE,
    shown: sounds.filter(({ group }) => !group.startsWith('voice')),
    linked: sounds.filter(({ group }) => !group.startsWith('voice')),
    heading: 'Original Warteschleife, 45 Sekunden',
  },
  {
    path: '/marke/gesprochene-texte',
    shown: sounds.filter(({ group }) => group.startsWith('voice')),
    linked: sounds.filter(({ group }) => group === 'voice-name'),
    heading: 'Klangzeichen mit Seraphina 4 Sekunden',
  },
].map(({ linked, ...rest }) => ({
  ...rest,
  files: linked.flatMap(({ formats }) => formats).length,
}))

for (const { path, shown } of PAGES)
  test(`on ${path} nothing sounds or loads by itself`, async ({ page }) => {
    const loaded: string[] = []
    page.on('request', (request) => {
      if (new URL(request.url()).pathname.startsWith('/sounds/')) loaded.push(request.url())
    })
    await page.goto(path, { waitUntil: 'networkidle' })
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
    const players = await page.locator('audio').evaluateAll((found) =>
      (found as HTMLAudioElement[]).map(({ autoplay, controls, loop, paused, preload }) => ({
        autoplay,
        controls,
        loop,
        paused,
        preload,
      })),
    )
    expect(players).toHaveLength(shown.length)
    for (const player of players)
      expect(player).toEqual({
        autoplay: false,
        controls: true,
        loop: false,
        paused: true,
        preload: 'none',
      })
    expect(loaded).toEqual([])
  })

test('a player that somebody reaches learns how long its sound is, and can be turned down before it sounds', async ({
  page,
}) => {
  const loaded = new Set<string>()
  page.on('request', (request) => {
    const { pathname } = new URL(request.url())
    if (pathname.startsWith('/sounds/')) loaded.add(pathname)
  })
  await page.goto(PAGE, { waitUntil: 'networkidle' })
  const [first, second] = [page.locator('audio').nth(0), page.locator('audio').nth(1)]
  const stateOf = (player: typeof first) =>
    player.evaluate((element) => {
      const { paused, preload, readyState, volume } = element as HTMLAudioElement
      return { paused, preload, knowsItsLength: readyState >= 1, volume }
    })
  await first.focus()
  await expect
    .poll(() => stateOf(first))
    .toEqual({ paused: true, preload: 'metadata', knowsItsLength: true, volume: 1 })
  await page.keyboard.press('ArrowDown')
  await expect.poll(async () => (await stateOf(first)).volume).toBeLessThan(1)
  expect((await stateOf(first)).paused).toBe(true)
  expect(await stateOf(second)).toMatchObject({ preload: 'none', knowsItsLength: false })
  expect([...loaded]).toEqual(['/sounds/logo/sound-logo.mp3'])
  // A pointer that comes to the next player does the same there.
  await second.hover()
  await expect.poll(() => stateOf(second)).toMatchObject({ paused: true, knowsItsLength: true })
})

for (const { path, shown, files, heading } of PAGES)
  test(`on ${path} every heading, player and link has a name of its own, and every link downloads its file`, async ({
    page,
  }) => {
    await page.goto(path)
    // Whoever jumps from heading to heading hears the same six styles in four lists.
    const headings = await page
      .locator('main :is(h1, h2, h3, h4)')
      .evaluateAll((found) =>
        found.map((heading) => heading.textContent!.replace(/\s+/g, ' ').trim()),
      )
    expect(headings).toContain(heading)
    expect(headings.length).toBeGreaterThan(shown.length)
    expect(headings.filter((name, i) => headings.indexOf(name) !== i)).toEqual([])
    const names = await page
      .locator('audio')
      .evaluateAll((players) => players.map((player) => player.getAttribute('aria-label')))
    expect(new Set(names).size).toBe(shown.length)

    const links = await page.locator('.sound-files a').evaluateAll((found) =>
      (found as HTMLAnchorElement[]).map((link) => ({
        name: link.textContent!.replace(/\s+/g, ' ').trim(),
        path: link.pathname,
        downloads: link.hasAttribute('download'),
      })),
    )
    expect(links).toHaveLength(files)
    expect(new Set(links.map(({ name }) => name)).size).toBe(links.length)
    expect(links.filter(({ downloads }) => !downloads)).toEqual([])
    // Each of them says its format and its size, as every link to a file of the manual does.
    expect(links.filter(({ name }) => !/\((MP3|WAV), [\d,]+\s[KM]B\)$/.test(name))).toEqual([])
    for (const { path: file } of links)
      expect((await page.request.head(file)).headers()['content-type'], file).toMatch(/^audio\//)
  })

test('the Space key starts a player, and starting another one stops it', async ({ page }) => {
  await page.goto(PAGE)
  const [first, second] = [page.locator('audio').nth(0), page.locator('audio').nth(10)]
  const playing = () =>
    page
      .locator('audio')
      .evaluateAll((players) =>
        (players as HTMLAudioElement[]).flatMap(({ paused }, index) => (paused ? [] : [index])),
      )
  await first.focus()
  await page.keyboard.press('Space')
  await expect.poll(playing).toEqual([0])
  await second.focus()
  await page.keyboard.press('Space')
  await expect.poll(playing).toEqual([10])
})

for (const { path, shown, files } of PAGES)
  test(`on ${path} every player and every link is there without JavaScript`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto(path)
    await expect(page.locator('audio[controls][src^="/sounds/"]')).toHaveCount(shown.length)
    await expect(page.locator('.sound-files a[href^="/sounds/"]')).toHaveCount(files)
    await context.close()
  })

for (const { path, width } of PAGES.flatMap(({ path }) =>
  [718, 642].map((width) => ({ path, width })),
))
  test(`${path} on paper ${width} px wide: words stand alone and say where the sounds are`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto(path)
    await page.emulateMedia({ media: 'print' })
    for (const hidden of await page.locator('.sound-files, .sound-player').all())
      await expect(hidden).toBeHidden()
    await expect(page.getByText(`design.digitale-barrierefreiheit.org${path}`)).toBeVisible()
    // In every list the words take the whole line, because nothing stands beside them.
    const narrow = await page.locator('.sound').evaluateAll((found) =>
      found.flatMap((sound) => {
        const words = sound.querySelector('.sound-words')!.getBoundingClientRect().width
        return sound.getBoundingClientRect().width - words > 1 ? [sound.id] : []
      }),
    )
    expect(narrow).toEqual([])
  })

for (const width of [1280, 390, 320, 300])
  test(`at ${width} px, each note of our tune stands at its syllable`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(PAGE)
    // In a window narrower than 20 rem time runs from top to bottom, everywhere else from the start to the end.
    const down = width < 320
    const wrong = await page
      .locator('.melody')
      .first()
      .evaluate((melody, down) => {
        const start = (element: Element) => {
          const { top, left } = element.getBoundingClientRect()
          return down ? top : left
        }
        const end = (element: Element) => {
          const { bottom, right } = element.getBoundingClientRect()
          return down ? bottom : right
        }
        const at = (element: Element) => (element as HTMLElement).style.getPropertyValue('--at')
        const syllables = new Map(
          [...melody.querySelectorAll('.melody-syllable')].map((syllable) => [
            at(syllable),
            syllable,
          ]),
        )
        const box = melody.getBoundingClientRect()
        return [...melody.querySelectorAll('.melody-note')].flatMap((note) => {
          const { left, right } = note.getBoundingClientRect()
          const syllable = syllables.get(at(note))!
          const besides = start(note) <= end(syllable) && end(note) >= start(syllable)
          const inside = left >= box.left - 1 && right <= box.right + 1
          return besides && inside ? [] : [note.textContent]
        })
      }, down)
    expect(wrong).toEqual([])
  })

for (const width of [390, 360, 320])
  test(`at ${width} px, letters that alone get twice as large stay inside our tune`, async ({
    browser,
  }) => {
    // An iPhone enlarges only the letters and tells no query about it. Then the tune goes on in a second line.
    const context = await browser.newContext({
      viewport: { width, height: 800 },
      isMobile: true,
      hasTouch: true,
    })
    const page = await context.newPage()
    await page.goto(PAGE)
    const letters = () =>
      page
        .locator('.melody-syllable')
        .first()
        .evaluate((syllable) => {
          const range = document.createRange()
          range.selectNodeContents(syllable)
          return range.getBoundingClientRect().height
        })
    const before = await letters()
    await page.addStyleTag({ content: 'html { text-size-adjust: 200% !important }' })
    expect(await letters()).toBeGreaterThan(before * 1.8)
    const wrong = await page.locator('.melody').evaluateAll((pictures) =>
      pictures.flatMap((picture) => {
        const inside = (inner: DOMRect, outer: DOMRect) =>
          inner.left >= outer.left - 1 &&
          inner.right <= outer.right + 1 &&
          inner.top >= outer.top - 1 &&
          inner.bottom <= outer.bottom + 1
        const box = picture.getBoundingClientRect()
        const words = [...picture.querySelectorAll('.melody-note, .melody-syllable')].map(
          (element) => {
            const range = document.createRange()
            range.selectNodeContents(element)
            return {
              element,
              own: element.getBoundingClientRect(),
              text: range.getBoundingClientRect(),
            }
          },
        )
        return words.flatMap(({ element, own, text }) => {
          // Two syllables in one line never touch, and each letter of a note stays between the ends of its note.
          const touches = words.some(
            (other) =>
              other.element !== element &&
              text.left < other.text.right &&
              other.text.left < text.right &&
              text.top < other.text.bottom &&
              other.text.top < text.bottom,
          )
          const leaves = text.left < own.left - 1 || text.right > own.right + 1
          // The capitals take six tenths of a line, and the round ends need a little more than that.
          const isSmall = element.matches('.melody-note') && own.height < text.height * 0.7
          return inside(own, box) && !touches && !leaves && !isSmall ? [] : [element.textContent]
        })
      }),
    )
    expect(wrong).toEqual([])
    await context.close()
  })
