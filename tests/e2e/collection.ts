/**
 * Lists of posts and events (docs/komponenten/collection.md), Cards with a picture (card.md) and pairs of names and
 * values (description-list.md, all D-114), looked at on the sample pages, which show the HTML that the manual prints.
 *
 * For the tests in every engine.
 *
 * @module
 */
import { expect, type Locator, type Page } from '@playwright/test'
import { brokenWords } from './broken-words'
import { changedLetters } from './contrast'
import { laidOut, openSample, PHONE, WIDE } from './frame'
import { openWithStyles } from './samples'

/** A part of the window. */
type Clip = { x: number; y: number; width: number; height: number }

/** The lists whose entries have a picture. */
const WITH_PICTURES = ['/beitraege', '/beitraege-mit-grossem-bild', '/beitraege-als-cards']

/** Every entry of such a list, whatever draws it. */
const ENTRY = ':is(.collection-item, .card):has(.collection-picture, .card-picture)'

/**
 * Checks that a click on a picture follows the link of its entry: nothing on a picture answers with anything else. The
 * words of an entry in a Collection are no link, so that people can mark them; a Card is one target as a whole.
 *
 * @param page - The page, in any engine.
 */
export async function checkPictureClicks(page: Page): Promise<void> {
  for (const path of WITH_PICTURES)
    for (const size of [PHONE, WIDE]) {
      await page.setViewportSize(size)
      await openSample(page, path)
      const answers = await page.locator(ENTRY).evaluateAll((entries) =>
        entries.map((entry) => {
          const link = entry.querySelector('a')
          const picture = entry.querySelector('.collection-picture, .card-picture')!
          picture.scrollIntoView({ block: 'center', behavior: 'instant' })
          const box = picture.getBoundingClientRect()
          const at = (x: number, y: number) =>
            document.elementFromPoint(box.left + box.width * x, box.top + box.height * y)
          const onPicture = [
            [0.5, 0.5],
            [0.04, 0.06],
            [0.96, 0.06],
            [0.04, 0.94],
            [0.96, 0.94],
          ].filter(([x, y]) => at(x, y)?.closest('a') === link).length
          const facts = entry.querySelector('.facts > li')!
          facts.scrollIntoView({ block: 'center', behavior: 'instant' })
          const words = facts.getBoundingClientRect()
          const hit = document.elementFromPoint(words.left + 12, words.top + words.height / 2)
          return { onPicture, factsLead: hit?.closest('a') === link }
        }),
      )
      expect(answers.length, path).toBeGreaterThan(3)
      const factsLead = path.endsWith('cards')
      for (const answer of answers)
        expect(answer, `${path} at ${size.width} px`).toEqual({ onPicture: 5, factsLead })
    }

  await page.setViewportSize(PHONE)
  await openSample(page, '/beitraege')
  const first = page.locator(ENTRY).first()
  const target = await first.locator('a').evaluate((link: HTMLAnchorElement) => link.href)
  const picture = (await first.locator('.collection-picture').boundingBox())!
  await page.mouse.click(picture.x + picture.width / 2, picture.y + picture.height / 2)
  await page.waitForURL(target)
}

/** An entry whose title is the longest of our common words. */
const LONG_TITLE = `<main style="padding: 0"><ul class="collection collection-with-pictures" role="list"><li class="collection-item">
  <h2 class="collection-title"><a href="/muster/beitraege">Barrierefreiheit im Alltag</a></h2>
  <p>Ein Satz dazu.</p>
  <ul class="facts" role="list"><li>12. Dezember 2026</li><li>Technik</li></ul>
  <img class="collection-picture" src="/pictures/drawings/zoom.svg" alt="" width="1600" height="900">
</li></ul></main>`

/**
 * Checks where a small picture stands: before the words from a list of 16 rem on, above them in a narrower one, and
 * always so that the longest of our common words stays whole.
 *
 * @param page - The page, in any engine.
 */
export async function checkPicturePlace(page: Page): Promise<void> {
  await page.setViewportSize({ width: 800, height: 800 })
  await openWithStyles(page, LONG_TITLE)
  for (const share of [1, 1.3, 1.5, 2]) {
    await page.evaluate((share) => {
      document.documentElement.style.fontSize = `${share * 100}%`
    }, share)
    for (let width = 224; width <= 392; width += 8) {
      const place = await page.locator('main').evaluate((main, width) => {
        main.style.inlineSize = `${width}px`
        const [picture, title, facts] = ['.collection-picture', '.collection-title', '.facts'].map(
          (part) => main.querySelector(part)!.getBoundingClientRect(),
        )
        return {
          isBeside: title.left > picture.right,
          isAbove: picture.bottom < title.top,
          format: picture.width / picture.height,
          share: picture.width / width,
          startsTogether: Math.abs(facts.left - title.left) < 1,
        }
      }, width)
      const name = `a list of ${width} px, text of ${share * 100} %`
      const isBeside = width >= 256 * share
      expect(place, name).toMatchObject({ isBeside, isAbove: !isBeside, startsTogether: true })
      expect(place.format, name).toBeCloseTo(16 / 9, 1)
      if (isBeside) expect(place.share, name).toBeLessThan(0.36)
      else expect(place.share, name).toBe(1)
      if (width >= 192 * share)
        expect(await brokenWords(page, '.collection-title'), name).toEqual([])
    }
  }
}

/**
 * Checks that the focus ring of a title, and that of a link that is a whole value, covers no letter around it.
 *
 * @param page - The page, in any engine.
 */
export async function checkRings(page: Page): Promise<void> {
  for (const [path, link, around] of [
    ['/beitraege', '.collection-title a', 'p, .facts'],
    ['/termine', '.collection-title a', 'p, .facts'],
    [
      '/projekte/formulare-ohne-maus',
      '.description-list .record-link a',
      'dt, dd > :not(.record-link)',
    ],
  ])
    for (const width of [320, 392, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      await openSample(page, path)
      const links = page.locator(`main ${link}`)
      for (let index = 0; index < Math.min(2, await links.count()); index++) {
        const one = links.nth(index)
        const parts = one
          .locator('xpath=ancestor::*[self::li or self::div][1]')
          .locator(around)
          .filter({ visible: true })
        // What the link itself lies in changes with it.
        const words: Locator[] = []
        for (const part of await parts.all())
          if (!(await part.evaluate((element) => Boolean(element.querySelector('a')))))
            words.push(part)
        expect(words.length, `${path}: words around a link`).toBeGreaterThan(0)
        await one.evaluate((element) =>
          element.scrollIntoView({ block: 'center', behavior: 'instant' }),
        )
        await page.mouse.move(0, 0)
        const before: { picture: Buffer; clip: Clip }[] = []
        for (const part of words) {
          const clip = (await part.boundingBox())!
          before.push({ clip, picture: await page.screenshot({ clip }) })
        }
        await one.evaluate((element: HTMLElement) =>
          element.focus({ focusVisible: true, preventScroll: true } as FocusOptions),
        )
        await laidOut(page)
        for (const { clip, picture } of before)
          expect(
            await changedLetters(page, picture, await page.screenshot({ clip })),
            `${path} at ${width} px: letters beside link ${index + 1}`,
          ).toBeLessThan(4)
      }
    }
}

/** Day, month and day of the week of a moment in Germany: „Freitag, 9. April“. */
const DATE = new Intl.DateTimeFormat('de', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'Europe/Berlin',
})

/**
 * Checks a list of events: the day as a large number before the title in a wide list and in one line above it in a
 * narrow one, while the HTML begins with the title. Screen readers get the date in one piece, and it is the one that
 * people see and that the browser reads.
 *
 * @param page - The page, in any engine.
 */
export async function checkDates(page: Page): Promise<void> {
  for (const [width, isWide] of [
    [320, false],
    [392, false],
    [1280, true],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await openSample(page, '/termine')
    const entries = await page
      .locator('.collection-by-date > .collection-item')
      .evaluateAll((items) =>
        items.map((item) => {
          const box = (part: string) => item.querySelector(part)!.getBoundingClientRect()
          const [number, month, weekday, title] = [
            '.calendar-number',
            '.calendar-month',
            '.calendar-weekday',
            '.collection-title a',
          ].map(box)
          const date = item.querySelector('time')!
          const wordsOf = (parts: Element[]) =>
            parts.map((part) => part.textContent!.trim()).join(' ')
          const pieces = [...date.children]
          return {
            moment: date.dateTime,
            heard: wordsOf(pieces.filter((part) => !part.ariaHidden)),
            seen: wordsOf(pieces.filter((part) => part.ariaHidden)),
            startsWithTitle: item.firstElementChild!.matches('.collection-title'),
            namesYearAndTime: /^2027-\d\d-\d\dT\d\d:\d\d[+-]\d\d:\d\d$/.test(date.dateTime),
            isBefore: number.right < title.left && month.top > number.bottom - number.height * 0.3,
            isOneLine: Math.abs(month.bottom - weekday.bottom) < 1 && number.bottom < title.top + 4,
            comma: getComputedStyle(item.querySelector('.calendar-month')!, '::after').content,
          }
        }),
      )
    expect(entries.length).toBeGreaterThan(2)
    for (const { moment, heard, seen, ...entry } of entries) {
      const whole = DATE.format(new Date(moment))
      const [weekday, dayAndMonth] = whole.split(', ')
      expect(heard, `what is heard at ${width} px`).toBe(whole)
      expect(seen, `what is seen at ${width} px`).toBe(`${dayAndMonth} ${weekday}`)
      expect(entry, `at ${width} px`).toEqual({
        startsWithTitle: true,
        namesYearAndTime: true,
        isBefore: isWide,
        isOneLine: !isWide,
        comma: isWide ? 'none' : '","',
      })
    }
  }
}

/** A Card whose picture has a version for each mode. */
const TWO_VERSIONS = `<main><ul class="card-list" role="list"><li class="card card-raised">
  <div class="card-picture">
    <img class="in-light-mode" src="/pictures/drawings/zoom.svg" alt="" width="1600" height="900">
    <img class="in-dark-mode" src="/pictures/drawings/law.svg" alt="" width="1600" height="900">
  </div>
  <h2 class="card-title"><a href="/muster/beitraege">Ein Titel</a></h2><p>Ein Satz dazu.</p>
</li><li class="card card-raised"><h2 class="card-title"><a href="/muster/termine">Noch einer</a></h2><p>Ein Satz.</p></li></ul></main>`

/**
 * Checks Cards with a picture: it fills the Card up to its frame, and the facts of all Cards in a row stand on one line
 * at their lower edge. Of a picture in two versions the one for the mode of the page shows, as large as a single one.
 *
 * @param page - The page, in any engine.
 */
export async function checkCardsWithPicture(page: Page): Promise<void> {
  for (const [width, columns] of [
    [320, 1],
    [392, 1],
    [768, 2],
    [1280, 3],
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await openSample(page, '/beitraege-als-cards')
    const cards = await cardsOf(page)
    expect(new Set(cards.map(({ left }) => left)).size, `columns at ${width} px`).toBe(columns)
    for (const card of cards) {
      expect(card.beside, `room beside a picture at ${width} px`).toBeLessThanOrEqual(1)
      expect(card.format, `format at ${width} px`).toBeCloseTo(16 / 9, 1)
    }
    for (const top of new Set(cards.map((card) => card.top))) {
      const row = cards.filter((card) => card.top === top)
      expect(new Set(row.map(({ factsBottom }) => factsBottom)).size, `facts at ${width} px`).toBe(
        1,
      )
    }
  }

  await openWithStyles(page, TWO_VERSIONS)
  for (const [colorScheme, choice, file] of [
    ['light', '', 'zoom.svg'],
    ['dark', '', 'law.svg'],
    ['light', 'dark', 'law.svg'],
    ['dark', 'light', 'zoom.svg'],
  ] as const) {
    await page.emulateMedia({ colorScheme })
    const shown = await page.locator('.card-picture').evaluate((picture, mode) => {
      if (mode) document.documentElement.dataset.dbfColorScheme = mode
      else delete document.documentElement.dataset.dbfColorScheme
      const room = picture.getBoundingClientRect()
      return [...picture.querySelectorAll('img')]
        .filter((image) => image.checkVisibility())
        .map((image) => {
          const { width, height } = image.getBoundingClientRect()
          const beyond = Math.abs(room.width - width) + Math.abs(room.height - height)
          return { file: image.src.split('/').pop(), beyond: Math.round(beyond) }
        })
    }, choice)
    expect(shown, `device ${colorScheme}, choice ${choice || 'none'}`).toEqual([
      { file, beyond: 0 },
    ])
  }
  await page.emulateMedia({ colorScheme: 'light' })
}

/**
 * Checks that paper shows the picture and the sentence of every entry, and Cards with a picture in two columns, whatever
 * the width of the window from which somebody prints. At twice the size they stand in one column, with whole words.
 *
 * @param page - The page, in any engine.
 */
export async function checkListsOnPaper(page: Page): Promise<void> {
  for (const path of WITH_PICTURES) {
    await page.setViewportSize({ width: 718, height: 1000 })
    await page.emulateMedia({ media: 'screen' })
    await openSample(page, path)
    await page.emulateMedia({ media: 'print' })
    const missing = await page.locator(ENTRY).evaluateAll((entries) =>
      entries.flatMap((entry) =>
        ['.collection-picture, .card-picture', 'a', 'p', '.facts'].filter((part) => {
          const box = entry.querySelector(part)!.getBoundingClientRect()
          return box.width < 40 || box.height < 12
        }),
      ),
    )
    expect(missing, `${path} on paper`).toEqual([])
    if (!path.endsWith('cards')) continue
    for (const [width, columns] of [
      [718, 2],
      [642, 2],
      [359, 1],
    ]) {
      await page.setViewportSize({ width, height: 1000 })
      const cards = await cardsOf(page)
      expect(new Set(cards.map(({ left }) => left)).size, `columns at ${width} px`).toBe(columns)
      expect(await brokenWords(page, '.card-title'), `titles at ${width} px`).toEqual([])
    }
  }
  await page.emulateMedia({ media: 'screen' })
}

/** Where the Cards of a page and their parts stand, in whole pixels. */
const cardsOf = (page: Page) =>
  page.locator('.card-list > .card').evaluateAll((cards) =>
    cards.map((card) => {
      const [box, picture, facts] = [
        card,
        card.querySelector('.card-picture')!,
        card.querySelector('.facts')!,
      ].map((element) => element.getBoundingClientRect())
      const frame = parseFloat(getComputedStyle(card).borderLeftWidth)
      return {
        left: Math.round(box.left),
        top: Math.round(box.top + scrollY),
        beside: Math.max(
          Math.abs(picture.left - box.left - frame),
          Math.abs(box.right - frame - picture.right),
          Math.abs(picture.top - box.top - frame),
        ),
        format: picture.width / picture.height,
        factsBottom: Math.round(facts.bottom + scrollY),
      }
    }),
  )

/**
 * Checks the pairs of a Description List: a name 4 px above its value, columns of one width, and pairs that keep their
 * order from the start of a line to its end.
 *
 * @param page - The page, in any engine.
 */
export async function checkPairs(page: Page): Promise<void> {
  for (const [width, columns] of [
    [320, 1],
    [392, 1],
    [768, 1],
    [1024, 2],
    [1280, 2],
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await openSample(page, '/termine/websites-mit-der-tastatur-bedienen')
    const pairs = await page
      .locator('.event-facts .description-list-in-columns > div')
      .evaluateAll((all) =>
        all.map((pair) => {
          const [name, value] = ['dt', 'dd'].map((part) =>
            pair.querySelector(part)!.getBoundingClientRect(),
          )
          const { left, top, width } = pair.getBoundingClientRect()
          return { left, top, width, gap: value.top - name.bottom }
        }),
      )
    expect(pairs).toHaveLength(4)
    expect(new Set(pairs.map(({ left }) => Math.round(left))).size, `at ${width} px`).toBe(columns)
    for (const { width: column, gap } of pairs) {
      expect(gap, `between name and value at ${width} px`).toBeCloseTo(4, 0)
      expect(column, `columns at ${width} px`).toBeCloseTo(pairs[0].width, 0)
    }
    const order = [...pairs].sort((a, b) => a.top - b.top || a.left - b.left)
    expect(order, `order at ${width} px`).toEqual(pairs)
  }
}
