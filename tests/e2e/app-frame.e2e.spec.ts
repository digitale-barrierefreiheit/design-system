/**
 * The frame of an app in the browser (docs/komponenten/app-frame.md, D-115) on the sample pages, with the scripts that
 * the manual prints. app-frame.ts and frame.ts hold the checks, which also run in the engines of Firefox and Safari.
 *
 * For each of the four looks and with the organisation at the top of the column:
 *
 * - Areas, account and switch show exactly once, in the frame or under „Menü“; the name of the app, the organisation and
 *   the link that changes it always do. They stand in the HTML as people read them.
 * - The column stays in view in high windows only, scrolls by itself and leaves the focus ring its room.
 * - „Menü“ pushes the page down and stays in its place, and whoever reads keeps theirs while the window changes.
 * - The switch and the button for more contrast can be seen on every bar, and our signet fits it, whatever sets the
 *   colors.
 *
 * The small app, which takes the header of a website, passes the same checks, except for those of a column. A page
 * without organisation has the bar alone: account and switch stand in it, and under „Menü“ in a narrow window.
 *
 * Besides: the browser names page, organisation and app; the header marks the page that is open; the last row names the
 * association and stands at the lower edge of the window on a short page; a short name of an app fits beside „Menü“ on
 * every phone; the button of a search stays beside its field; a search without results names the word everywhere; what
 * does not work is said in a heading; paper shows names and content.
 *
 * A bar with long names keeps the name of the app and the controls on one line, and what stands at the end of a column
 * that holds everything shows in a low window, too.
 *
 * In the three looks with nothing but areas in the column people can shrink it to symbols (app-column.ts): no symbol moves,
 * each shows its name beside it and its whole focus ring, screen readers hear the same as before, a dot says where
 * something waits, one press counts once, whoever reads keeps the line, and the browser remembers it.
 *
 * @module
 */
import { chromium, expect, test } from '@playwright/test'
import { PAGES } from '../../docs/.vitepress/samples/pages'
import {
  checkColumnButton,
  checkColumnDot,
  checkColumnMemory,
  checkColumnPointer,
  checkColumnPresses,
  checkColumnRing,
  checkColumnSigns,
  checkColumnWithLargeText,
  checkPlaceBesideColumn,
  checkWithoutButton,
  SHRINKING,
} from './app-column'
import {
  APP_ALWAYS,
  APP_FOLDABLE,
  checkAppOrder,
  checkColumnInView,
  checkCurrentInApps,
  checkEndOfColumn,
  checkLabelOfOrganisation,
  checkLastRow,
  checkLongNames,
  checkNameBesideMenu,
  checkRingsInColumn,
  checkSwitchOnBar,
  LOOKS,
  openWithColumn,
  SMALL_APP,
  SMALL_APP_ALWAYS,
  SMALL_APP_FOLDABLE,
  WITHOUT_TENANT,
  WITHOUT_TENANT_FOLDABLE,
} from './app-frame'
import { checkContrastButton, checkContrastPlace } from './contrast-button'
import {
  checkEndOfShortPage,
  checkHeldPlace,
  checkLogos,
  checkMenuTitle,
  checkMissingSwitch,
  checkPlaceInText,
  checkSkipLink,
  checkSwitch,
  checkTop,
  isOfApp,
  laidOut,
  openSample,
  PHONE,
  WIDE,
} from './frame'
import { FORM, PAGES_OF_GROUPS } from './question-pages'

for (const { name, path, column, isTopDark } of LOOKS) {
  test(`${name}: areas, account and switch show once, in the frame or under „Menü“, and every control answers`, async ({
    page,
  }) => {
    await checkAppOrder(page, path)
    await checkTop(page, path, APP_FOLDABLE, APP_ALWAYS)
  })

  test(`${name}: the column stays in view in high windows, and nothing cuts a focus ring in it`, async ({
    page,
  }) => {
    await checkColumnInView(page, path, column)
    await checkRingsInColumn(page, path, column)
  })

  test(`${name}: „Menü“ pushes the page down and stays in its place`, async ({ page }) => {
    await checkMenuTitle(page, path)
  })

  test(`${name}: people keep their place when the window or something above them changes`, async ({
    page,
  }) => {
    await checkPlaceInText(page, path)
    await checkHeldPlace(page, path)
  })

  test(`${name}: signet and switch fit the surface below them`, async ({ page }) => {
    await checkLogos(page, path, { top: 'logo', isTopDark })
    await checkSwitchOnBar(page, path)
  })

  test(`${name}: a short name stands beside „Menü“ on every phone`, async ({ page }) => {
    await checkNameBesideMenu(page, path)
  })

  test(`${name}: the word „Organisation“ shows above its name at every width, or nowhere`, async ({
    page,
  }) => {
    await checkLabelOfOrganisation(page, path)
  })
}

for (const { name, path, column } of SHRINKING) {
  test(`${name}: somebody can shrink the column to its symbols, and nothing else moves`, async ({
    page,
  }) => {
    await checkColumnButton(page, path)
    await checkRingsInColumn(page, path, column, 'symbols')
  })

  test(`${name}: a dot takes the place of a number, and symbols answer a pointer, in every mode`, async ({
    page,
  }) => {
    await checkColumnDot(page, path)
    await checkColumnPointer(page, path)
  })

  test(`${name}: a symbol with the focus has its whole ring, also in contrast themes`, async ({
    page,
  }) => {
    await checkColumnRing(page, path)
  })

  test(`${name}: long names and text spacing break neither a word nor the row of the controls`, async ({
    page,
  }) => {
    await checkLongNames(page, path)
  })
}

test('one column: switch and button at its end show in a low window of a laptop', async ({
  page,
}) => {
  await checkEndOfColumn(page, LOOKS.find(({ name }) => name === 'one column')!.path)
})

test('the column of an app has no button where it holds more than areas, in a narrow window, on paper and without JavaScript', async ({
  page,
}) => {
  await checkWithoutButton(page)
})

test('the browser remembers a shrunk column without a cookie, and shows it before the scripts of the app run', async ({
  page,
}) => {
  await checkColumnMemory(page, LOOKS[0].path, `${LOOKS[0].path}/website`)
})

test('one press changes the column once, and the second click of a double click hits nothing beside it', async ({
  page,
}) => {
  await checkColumnPresses(page, LOOKS[0].path)
})

test('whoever reads in an app keeps the line while the column changes', async ({ page }) => {
  await checkPlaceBesideColumn(page, LOOKS[0].path)
})

test('a sign beside each symbol of a shrunk column names its area', async ({ page }) => {
  await checkColumnSigns(page, LOOKS[0].path)
})

test('the column keeps its words whole and its targets inside with text of 200 %', async ({
  page,
}) => {
  await checkColumnWithLargeText(page, LOOKS[0].path)
})

test('a scrollbar takes nothing from the targets of a shrunk column', async ({ baseURL }) => {
  // Browsers without a window hide every scrollbar.
  const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] })
  const page = await browser.newPage({ baseURL, viewport: { width: 1280, height: 640 } })
  await openWithColumn(page, LOOKS[0].path, 'symbols')
  const found = await page.evaluate(() => {
    const column = document.querySelector('.app-areas')!
    const list = column.querySelector('.navigation-list')!
    for (let i = 0; i < 12; i++) list.append(list.lastElementChild!.cloneNode(true))
    const targets = [column.querySelector('.app-column-button')!, ...list.querySelectorAll('a')]
    const { left } = column.getBoundingClientRect()
    return {
      targets: targets.length,
      bar: (column as HTMLElement).offsetWidth - column.clientWidth,
      narrowest: Math.min(...targets.map((target) => target.getBoundingClientRect().width)),
      // Nothing of a target lies below the bar.
      room: left + column.clientWidth - targets[1].getBoundingClientRect().right,
      toTheSide: column.scrollWidth - column.clientWidth,
    }
  })
  expect(found.targets).toBe(19)
  expect(found.bar, 'px that the bar takes').toBeGreaterThan(5)
  expect(found.narrowest).toBe(48)
  expect(found.room, 'px between a target and the bar').toBeGreaterThanOrEqual(0)
  expect(found.toTheSide).toBe(0)
  await browser.close()
})

test('a small app: areas, account and switch show once, in the header or under „Menü“, and every control answers', async ({
  page,
}) => {
  await checkTop(page, SMALL_APP, SMALL_APP_FOLDABLE, SMALL_APP_ALWAYS)
})

test('a small app: „Menü“ pushes the page down and stays in its place', async ({ page }) => {
  await checkMenuTitle(page, SMALL_APP)
})

test('a small app: people keep their place when the window or something above them changes', async ({
  page,
}) => {
  await checkPlaceInText(page, SMALL_APP)
  await checkHeldPlace(page, SMALL_APP)
})

test('a small app: signet and switch fit the surface below them', async ({ page }) => {
  await checkLogos(page, SMALL_APP, { top: 'logo' })
  await checkSwitchOnBar(page, SMALL_APP)
})

test('a small app: a short name stands beside „Menü“ on every phone', async ({ page }) => {
  await checkNameBesideMenu(page, SMALL_APP)
})

test('a small app: its header ends on the lines of its content, also in a very wide window', async ({
  page,
}) => {
  await openSample(page, SMALL_APP)
  for (const width of [1024, WIDE.width, 1920, 2560]) {
    await page.setViewportSize({ width, height: WIDE.height })
    await laidOut(page)
    const edges = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      const room = parseFloat(getComputedStyle(document.querySelector('main')!).paddingInlineEnd)
      return {
        start: box('.app-tenant').left - box('main h1').left,
        end: box('.header-strip .appearance').right - (box('main').right - room),
      }
    })
    expect(Math.abs(edges.start), `start at ${width} px`).toBeLessThan(1)
    expect(Math.abs(edges.end), `end at ${width} px`).toBeLessThan(1)
  }
})

test('the first link leads past the areas into the content', async ({ page }) => {
  await checkSkipLink(page, LOOKS[0].path)
  await checkSkipLink(page, SMALL_APP)
})

test('the browser names the page, then the organisation, then the app', async ({ page }) => {
  for (const { path, title, titleStart = '' } of PAGES) {
    // The pages of a form name the form, too (question-pages.e2e.spec.ts).
    if (!isOfApp(path) || path.startsWith(FORM) || PAGES_OF_GROUPS.includes(path)) continue
    await openSample(page, path)
    const organisation = (await page.locator('.app-tenant').count())
      ? ' – Bücherei Musterstadt'
      : ''
    const app = path.startsWith(SMALL_APP) ? 'Leihregal' : 'Prüfbuch'
    await expect(page).toHaveTitle(`${titleStart}${title}${organisation} – ${app}`)
  }
})

test('the header marks the page that is open, or the area in which it lies', async ({ page }) => {
  await checkCurrentInApps(page)
})

test('a page without organisation has the bar alone, with account and switch in it or under „Menü“', async ({
  page,
}) => {
  await checkTop(page, WITHOUT_TENANT, WITHOUT_TENANT_FOLDABLE, ['header .app-name'])
  await expect(page.locator('.app-tenant')).toHaveCount(0)
  await expect(page.locator('.app-areas .navigation-list:not(.app-account)')).toHaveCount(0)
  // Nothing stands beside the content, and it begins where the bar begins.
  await page.setViewportSize(WIDE)
  await laidOut(page)
  const [signet, heading] = await page.evaluate(() =>
    ['.app-name img', 'main h1'].map(
      (selector) => document.querySelector(selector)!.getBoundingClientRect().left,
    ),
  )
  expect(Math.abs(signet - heading)).toBeLessThan(1)
  await checkMenuTitle(page, WITHOUT_TENANT)
})

test('whoever has signed out finds the name of the app and the switch, and no account', async ({
  page,
}) => {
  for (const path of ['/pruefbuch/abmelden', `${SMALL_APP}/abmelden`]) {
    await openSample(page, path)
    for (const width of [320, PHONE.width, WIDE.width]) {
      await page.setViewportSize({ width, height: 800 })
      await laidOut(page)
      const where = `${path} at ${width} px`
      await expect(page.locator('header .app-name'), where).toBeVisible()
      await expect(page.locator('header .color-scheme-switch'), where).toBeVisible()
      await expect(page.locator('header .contrast-switch'), where).toBeVisible()
      await expect(page.locator('header :is(nav, .app-account, .app-tenant)'), where).toHaveCount(0)
    }
  }
})

test('the last row of every page of an app names the association', async ({ page }) => {
  await checkLastRow(page)
})

test('the last line of an app stands at the lower edge of the window on a short page', async ({
  page,
}) => {
  await checkEndOfShortPage(page, '/pruefbuch/abmelden')
  await checkEndOfShortPage(page, '/pruefbuch/buecherei/pruefungen')
  await checkEndOfShortPage(page, `${SMALL_APP}/abmelden`)
})

test('a search without results names the word in the title, in its field and at the number, and leads back', async ({
  page,
}) => {
  await openSample(page, '/pruefbuch-ohne-treffer')
  await expect(page).toHaveTitle(/^Suche nach „Rathaus“ – /)
  await expect(page.locator('#suche')).toHaveValue('Rathaus')
  const count = page.locator('#treffer')
  await expect(count).toContainText('Keine Prüfung passt zu „Rathaus“.')
  const back = count.getByRole('link', { name: /^Alle \d+ Prüfungen zeigen$/ })
  await expect(back).toHaveAttribute('href', '/muster/pruefbuch/buecherei/pruefungen')
  await expect(page.locator('main table')).toHaveCount(0)
})

test('what does not work stands in a heading right below the title of the page', async ({
  page,
}) => {
  await openSample(page, '/pruefbuch-mit-stoerung')
  const notice = page.locator('.app-head + .notice-error')
  await expect(notice.getByRole('heading', { level: 2 })).toHaveText(/^\s*Fehler:\s+Berichte /)
  // It stands there when the page loads, so nothing announces it again.
  await expect(page.locator('[aria-live], [role="alert"], [role="status"]')).toHaveCount(0)
})

test('the button of a search stays beside its field from 20 rem on, and paper leaves both out', async ({
  page,
}) => {
  await openSample(page, '/pruefbuch/buecherei/pruefungen')
  const [field, button] = [page.locator('#suche'), page.getByRole('button', { name: 'Suchen' })]
  for (const width of [360, PHONE.width, 768, WIDE.width]) {
    await page.setViewportSize({ width, height: 800 })
    await laidOut(page)
    const [left, right] = [(await field.boundingBox())!, (await button.boundingBox())!]
    expect(right.x, `at ${width} px`).toBeGreaterThanOrEqual(left.x + left.width + 8)
    expect(right.y + right.height, `at ${width} px`).toBeCloseTo(left.y + left.height, 0)
  }
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('[role="search"]')).toBeHidden()
  await expect(page.locator('.app-tenant > strong')).toBeVisible()
  await expect(page.locator('.app-tenant > a')).toBeHidden()
})

test('a choice at the switch of an app holds on its next page', async ({ page }) => {
  await checkSwitch(page, LOOKS[0].path, `${LOOKS[0].path}/website`)
})

test('the button for more contrast does in an app what the setting of a device does, on its next page, too', async ({
  page,
}) => {
  await checkContrastButton(page, LOOKS[0].path, `${LOOKS[0].path}/website`)
})

for (const { path } of [...LOOKS, { path: SMALL_APP }, { path: `${SMALL_APP}/abmelden` }])
  test(`${path}: switch and button are one group of targets of 44 px at every width and text size`, async ({
    page,
  }) => {
    await checkContrastPlace(page, path)
  })

test('the switch of an app is missing on paper, in contrast themes and without JavaScript', async ({
  page,
}) => {
  await checkMissingSwitch(page, LOOKS[0].path)
})

test('the looks have the measures that the page names', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 })
  for (const { path, column } of LOOKS) {
    await openSample(page, path)
    const width = async (selector: string) => (await page.locator(selector).boundingBox())!.width
    // 16 rem, of which 1 px is the line at its end.
    expect(await width(column), path).toBeCloseTo(255, 0)
    // The content with its margins of 36 px.
    expect(await width('main'), path).toBeCloseTo(1152 + 72, 0)
  }
})
