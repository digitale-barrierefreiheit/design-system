/**
 * Badge as a component (docs/komponenten/badge.md, D-105).
 *
 * What has to work in every engine stands in badge.ts: its place behind a name and in a table, the height of its line,
 * its shape and the room of an empty number. Here stand what assistive technology gets, the contrasts that the page
 * states, as they are painted on every surface and in every mode, the frames for people who want more contrast, in
 * contrast themes and on paper, and that the picture of the page says what it shows.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { accessibleElements } from './accessibility-tree'
import {
  CELL,
  checkBadgeInTable,
  checkBadgePlace,
  checkBadgeShape,
  checkBarAtScalings,
  checkEmptyCount,
  checkLinesWithBadges,
  checkLongBadge,
  checkNameStaysTogether,
  checkUnderlineAboveBadge,
  COUNT,
  EMPHASIS,
  ENTRY,
  FORMS,
  LIST,
  WORD,
} from './badge'
import { computed, luminance, ratio, shownAt } from './contrast'
import { openWithStyles, pictures } from './samples'

const MARKDOWN = readFileSync(new URL('../../docs/komponenten/badge.md', import.meta.url), 'utf8')

/** The quieter dot. */
const QUIET_COUNT = COUNT.replace('badge-count', 'badge-count badge-count-quiet')

/** All kinds behind a name, and the surfaces on which they may stand, in the words of the page. */
const KINDS = [WORD, EMPHASIS, ...FORMS, COUNT, QUIET_COUNT]
const ALL = KINDS.map((badge) => `<p>Lesekreis${badge}</p>`).join('')
const SURFACES = {
  'auf der Seite': `<div style="padding: 16px">${ALL}</div>`,
  'auf dem ruhigen Band': `<div class="band band-calm">${ALL}</div>`,
  'auf dem betonten Band': `<div class="band band-emphasis band-without-ring">${ALL}</div>`,
}

test('a badge stands right behind its name, and no line runs on to it', ({ page }) =>
  checkBadgePlace(page))

test('a name stays together while its badge goes to the next line', ({ page }) =>
  checkNameStaysTogether(page))

test('the whole underline of a name shows above a label on two lines', ({ page }) =>
  checkUnderlineAboveBadge(page))

test('the bar of an emphasized word is as high as its label at every scaling', ({
  browser,
  baseURL,
}) => checkBarAtScalings(browser, baseURL))

test('in a table the word of a badge stands below the words of its column', ({ page }) =>
  checkBadgeInTable(page))

test('a line with a badge is as high as every other one', ({ page }) => checkLinesWithBadges(page))

test('a word stands on a label with round ends, or with corners, and a number in a circle', ({
  page,
}) => checkBadgeShape(page))

test('a long label breaks inside a narrow window', ({ page }) => checkLongBadge(page))

/** The names of the links in a part, with the no-break space before a hidden word as a plain one. */
const linkNames = async (page: Page) =>
  (await accessibleElements(page, 'main a')).map(({ name }) => name.replaceAll('\u00a0', ' '))

test('an empty number shows nothing, keeps its room and leaves the name alone', async ({
  page,
}) => {
  await checkEmptyCount(page)
  expect(await linkNames(page)).toEqual(['Nachrichten', 'Termine'])
})

test('assistive technology gets name and badge together, with a comma between them', async ({
  page,
}) => {
  await openWithStyles(
    page,
    `<main>${LIST}${ENTRY}<table role="table"><tbody role="rowgroup"><tr role="row">${CELL}</tr></tbody></table></main>`,
  )
  expect(await linkNames(page)).toEqual([
    'Lesekreis',
    'Reparatur-Café, Abgesagt',
    'Nachrichten, 3 neue',
  ])
  const [cell] = await accessibleElements(page, 'td')
  expect(cell).toMatchObject({ role: 'cell', name: 'Ausgebucht' })
  // Whoever copies the name gets the comma, too.
  const copied = await page.locator('main a').evaluateAll((nodes) =>
    nodes.map((node) => {
      getSelection()!.selectAllChildren(node)
      return getSelection()!.toString()
    }),
  )
  expect(copied[1]).toBe('Reparatur-Café, Abgesagt')
})

/** What the page looks like at the badges of each surface: the color of the words and what lies behind them. */
async function readColors(page: Page) {
  const badges = page.locator('.badge, .badge-count')
  const places = await badges.evaluateAll((nodes) =>
    nodes.map((node) => {
      const { left, top, height } = node.getBoundingClientRect()
      return { x: left + 7, y: top + height / 2, color: getComputedStyle(node).color }
    }),
  )
  const surfaces = await shownAt(page, places)
  return places.map(({ color }, index) => ({ color, surface: surfaces[index] }))
}

/** The contrast that the page states for a pairing in a mode. */
function stated(pairing: string, mode: string): string {
  const row = MARKDOWN.split('\n').find((line) => line.startsWith(`| ${pairing} | ${mode} |`))
  return row!.split('|')[3].replaceAll('&#8239;', ' ').trim()
}

for (const [mode, colorScheme] of [
  ['hell', 'light'],
  ['dunkel', 'dark'],
] as const) {
  for (const contrast of ['no-preference', 'more'] as const) {
    test(`words and numbers can be read on every surface, ${colorScheme}, contrast: ${contrast}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, contrast })
      await page.setViewportSize({ width: 1000, height: 3000 })
      await openWithStyles(page, `<main>${Object.values(SURFACES).join('')}</main>`)
      const colors = await readColors(page)
      const values = colors.map(({ color, surface }) => ratio(luminance(color), luminance(surface)))
      for (const value of values) expect(value).toBeGreaterThanOrEqual(contrast === 'more' ? 9 : 7)
      if (contrast === 'more') return

      const written = (value: number) => `${value.toFixed(1).replace('.', ',')} : 1`
      Object.keys(SURFACES).forEach((surface, index) => {
        const [word, emphasis, inFrame, filled, ...others] = values.slice(
          index * KINDS.length,
          (index + 1) * KINDS.length,
        )
        const count = others.at(-2)!
        const quiet = others.at(-1)!
        expect(written(word), surface).toBe(stated(`Wort auf dem Etikett, ${surface}`, mode))
        expect([emphasis, inFrame], 'the same surface with a bar or a frame').toEqual([word, word])
        const least = Math.min(...others.slice(0, -2))
        expect(written(least)).toBe(
          stated('Wort auf einem Etikett in Statusfarben, mindestens', mode),
        )
        const [dark, light] =
          mode === 'hell' ? ['anthracite', 'neutral-0'] : ['neutral-950', 'gray-light']
        expect(written(count)).toBe(stated(`Zahl auf Gelb: \`${dark}\` auf \`yellow\``, mode))
        if (index > 0) return
        const pair = mode === 'hell' ? [light, dark] : [dark, light]
        expect(written(filled)).toBe(
          stated(`Wort auf einem gefüllten Etikett: \`${pair[0]}\` auf \`${pair[1]}\``, mode),
        )
        const dot =
          mode === 'hell' ? '`neutral-0` auf `blue-800`' : '`neutral-950` auf `neutral-50`'
        expect(written(quiet)).toBe(stated(`Zahl im leisen Punkt: ${dot}`, mode))
      })
    })
  }
}

/** Width and color of the frames, and the color of the words. */
const frames = (page: Page) =>
  page.locator('.badge, .badge-count').evaluateAll((nodes) =>
    nodes.map((node) => {
      const { borderTopWidth, borderTopColor, color } = getComputedStyle(node)
      return { width: borderTopWidth, frame: borderTopColor, color }
    }),
  )

/** Width and color of the bar at the start of an emphasized word. */
const barOf = (page: Page) =>
  page.locator('.badge-emphasis').evaluate((node) => {
    const { borderInlineStartWidth, borderInlineStartColor } = getComputedStyle(node, '::before')
    return { width: borderInlineStartWidth, color: borderInlineStartColor }
  })

test('only an emphasized word and a number are bolder than the name', async ({ page }) => {
  await openWithStyles(page, `<main>${ALL}</main>`)
  const weights = await page
    .locator('.badge, .badge-count')
    .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).fontWeight))
  expect(weights).toEqual(['400', ...KINDS.slice(1).map(() => '600')])
})

test('every form of an emphasized word keeps its own frame, all others get one with more contrast, in contrast themes and on paper', async ({
  page,
}) => {
  // Inside links: in contrast themes a word in a frame in their color would look like a button.
  const links = KINDS.map((badge) => `<p><a href="/">Lesekreis${badge}</a></p>`)
  await openWithStyles(page, `<main>${links.join('')}</main>`)

  // The strong frame and the filled label take the color of the text, the others that of their notice. The strong frame
  // and that of „Wichtig“, whose color is the faintest, are twice as wide.
  const own = async () => {
    const roles = ['text', 'text', 'error', 'warning', 'info', 'success', 'important']
    const colors = await computed(
      page,
      roles.map((role) => `var(--dbf-color-role-${role})`),
    )
    return colors.map((frame, index) => ({ width: [0, 6].includes(index) ? '2px' : '1px', frame }))
  }
  const shown = async () => (await frames(page)).map(({ width, frame }) => ({ width, frame }))
  /** Word, word with a bar, the seven other forms, both dots. */
  const expected = async (frame: string, besideBar = '1px') => {
    const thin = { width: '1px', frame }
    return [thin, { width: besideBar, frame }, ...(await own()), thin, thin]
  }
  const textColor = async () => (await computed(page, ['var(--dbf-color-role-text)']))[0]

  // At rest nobody sees a frame, and beside the bar there is none, because browsers would round it by itself.
  expect(await shown()).toEqual(await expected('rgba(0, 0, 0, 0)', '0px'))
  expect(await barOf(page)).toEqual({ width: '4px', color: await textColor() })

  await page.emulateMedia({ contrast: 'more' })
  const [border] = await computed(page, ['var(--dbf-color-role-border)'])
  expect(await shown()).toEqual(await expected(border))
  expect(await barOf(page)).toEqual({ width: '4px', color: await textColor() })

  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
  const [text] = await computed(page, ['CanvasText'])
  const strong = (index: number) => index > 1 && index < KINDS.length - 2
  expect(await frames(page)).toEqual(
    KINDS.map((_, index) => ({ width: strong(index) ? '2px' : '1px', frame: text, color: text })),
  )
  expect(await barOf(page)).toEqual({ width: '4px', color: text })

  await page.emulateMedia({ forcedColors: 'none', media: 'print' })
  const [control] = await computed(page, ['var(--dbf-color-role-border-control)'])
  expect(await shown()).toEqual(await expected(control))
  expect(await barOf(page)).toEqual({ width: '4px', color: await textColor() })
  // Chromium leaves transparent text out of a PDF file, and with it the comma.
  await expect(page.locator('.badge-separator').first()).toHaveCSS('opacity', '0.01')
})

test('the first picture shows what its caption says', async ({ page }) => {
  const [picture] = pictures('komponenten/badge')
  await openWithStyles(page, `<main>${picture}</main>`)
  expect(await linkNames(page)).toEqual([
    'Start',
    'Nachrichten, 3 neue',
    'Protokolle, 2 neue',
    'Kochkurs für alle, Ausgebucht',
    'Lesekreis',
    'Reparatur-Café, Abgesagt',
  ])
  expect(MARKDOWN).toContain(
    'drei neue Nachrichten, zwei neue Protokolle, ein ausgebuchter und ein abgesagter Termin.</figcaption>',
  )
})
