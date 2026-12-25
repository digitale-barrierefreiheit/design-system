/**
 * What works in Chromium and can still fail in the engines of Firefox and Safari: a script that moves
 * the focus, after which the page has to follow and people have to be able to type; `autofocus` on a form
 * that people send again; the count of a text area; the script that brings a notice into view, below a switch
 * and at the end of a form, where some engines keep the place of the page and others do not; the check
 * mark, whose size each engine rounds in its own way; the symbols behind words, which one engine masked less
 * than it had colored; and the open list of a dropdown, which the browser
 * places and scrolls and whose check mark and keys it brings along – also after somebody has come to its
 * field with the Tab key, because the engines scroll to a field in ways of their own; and what unfolds: the
 * sign behind its title, the row of a navigation that CSS alone shows although it is closed in the HTML, a
 * link into a closed area, and paper, which shows it; and the navigations of the manual, which „Zurück“, a
 * narrow window and the Tab key change in ways of their own; and Tabs, whose closed sections the browser leaves
 * in the page for its search, and where the engine of Safari does not keep the place of a text below them; and a
 * table that stops being a region while it holds the focus, which an element without `tabindex` can lose; and what lies
 * above a page, which each engine opens, places and closes in ways of its own; and a Data Table, whose heads and
 * actions stay in view while the page scrolls below them, and whose check marks one engine gives back to other rows
 * after „Zurück“; and a Tree, whose angles and bars each engine
 * places on its own; and a Selection List, where the arrow keys pass what a search has taken away and „Zurück“
 * brings back what somebody has chosen. On 2026-12-22 an
 * Error Summary that a script inserts had the focus in WebKit 27 and stayed out of sight, the open list lost
 * its frame there as soon as it stood above its field, its check marks stood 3 px too high, because the
 * engine gives them a type of their own, the Tab key dropped the possibility with the focus, in five of 16
 * cases a long list ended exactly below a possibility, and the check mark had a hole at a scaling of 80 %.
 *
 * The tests run where these browsers are installed (`npx playwright install firefox webkit`) and are
 * skipped elsewhere, as in the workflow, which installs Chromium alone.
 *
 * @module
 */
import { existsSync } from 'node:fs'
import {
  expect,
  firefox,
  test,
  webkit,
  type Browser,
  type Locator,
  type Page,
} from '@playwright/test'
import {
  checkCallout,
  checkDialog,
  checkDialogAtBottom,
  checkDialogCross,
  checkDialogError,
  checkDialogFromPopover,
  checkDialogHaste,
  checkDialogPlace,
  checkDialogRing,
  checkNothingAboveOnPaper,
  checkPopover,
  checkPopoverPlaces,
  checkPopoverScroll,
  checkSessionDialog,
  checkTooltip,
  checkTooltipChanges,
  checkTooltipInDialog,
} from './above-page'
import { checkPaintedDash, checkPaintedMark } from './check-mark'
import {
  checkActionsInPictures,
  checkChoosing,
  checkClearedChoice,
  checkCoveredNames,
  checkDeletedRows,
  checkFirstRow,
  checkFocusAfterDeleting,
  checkKeptChoice,
  checkLateScroll,
  checkLinkToActions,
  checkMessageOfActions,
  checkNamesAboveNumbers,
  checkPaging,
  checkPlaceAfterSorting,
  checkPrintedTable,
  checkRoomOfNumber,
  checkSortedValues,
  checkSorting,
  checkSortingOnPhone,
  checkSurfaceOfEdges,
  checkTableInView,
  checkTableWithoutScript,
  checkWideTable,
  LONG_TABLES,
} from './data-table'
import {
  checkClickedBoxes,
  checkCoveredRows,
  checkFirstChoiceInLargeText,
  checkFocusInMain,
  checkGoneMessage,
  checkKeysAfterClick,
  checkMessageInMain,
  checkMessageInOtherWindow,
  checkMessageInSpacedText,
  checkNamesAtEnd,
  checkNamesFromText,
  checkPressedInLowWindow,
  checkReadingBelow,
  checkScrollAfterMessage,
  checkWayAfterMessage,
} from './data-table-still'
import {
  checkBesideActions,
  checkPrintedTop,
  checkTopDeleted,
  checkTopInView,
  checkTopLink,
  checkTopMessage,
  checkTopPaging,
  checkTopSorting,
  checkTopSurface,
  checkTopWithoutScript,
  TOP_TABLES,
} from './data-table-top'
import {
  checkCutOffEntries,
  checkEdgeLines,
  checkPlaceAfterReload,
  checkPlaceInSections,
  checkPlaceWhenTurned,
  checkLastEntry,
  checkReturn,
  checkReturnToExample,
  checkReturnWithoutLink,
  checkSectionAtStart,
  checkTwoQuickReturns,
  checkWholeEntries,
  checkWidthChange,
} from './manual-navigation'
import {
  checkAnsweredDialog,
  checkDeletedEntry,
  checkNoticeIntoView,
  checkRetriedNotice,
  checkReturnedFocus,
} from './notice-into-view'
import { checkEnds, checkTab } from './open-list'
import { openWithStyles, samples } from './samples'
import {
  checkClearedList,
  checkListAfterReturn,
  checkListOnPaper,
  checkListWithoutScript,
  checkNumbers,
  checkOlderBrowser,
  checkPrintedList,
  checkRadioList,
  checkSaidAnswer,
  checkSaidNumber,
  checkSearch,
  checkStillRows,
  checkTitleOfRest,
} from './selection-list'
import {
  checkAnswerInBox,
  checkBar,
  checkBoxAfterChanges,
  checkBoxAfterZooming,
  checkBoxAtEndOfPage,
  checkBoxHeight,
  checkBoxOnPaper,
  checkBoxOnReturn,
  checkBoxPicture,
  checkBoxWithoutScript,
  checkChosenNames,
  checkClearedBox,
  checkClickedAnswer,
  checkClickedRows,
  checkCutRows,
  checkFocusInBox,
  checkKeysInBox,
  checkLinkPastList,
  checkListBesideColumn,
  checkListOnShortPage,
  checkPrintedBox,
  checkSearchInBox,
} from './selection-list-box'
import { checkSentNotice } from './sent-notice'
import { checkNotice } from './switch-notice'
import { checkSymbolEdges } from './symbol-edges'
import { checkTableRegions } from './table-regions'
import {
  checkTabKeys,
  checkTabsAddress,
  checkTabsBeforeScript,
  checkTabsBelowChanges,
  checkTabsFocus,
  checkTabsInDialog,
  checkTabsOnPaper,
  checkTabsWidth,
  checkTextAboveTabs,
} from './tabs'
import {
  checkBranches,
  checkCurrentEntry,
  checkLines,
  checkLinkIntoBranch,
  checkTreeOnPaper,
  checkTreeSigns,
} from './tree'
import {
  checkClosedAreaOnPaper,
  checkFocusInFoldingRow,
  checkFoldingRow,
  checkLinkIntoArea,
  checkPlaceBelowFoldingRow,
  checkSigns,
  checkSignsAtEnd,
  checkTitleStays,
  checkTitleStaysInBoxes,
} from './unfolding'

for (const engine of [firefox, webkit]) {
  test.describe(engine.name(), () => {
    test.skip(!existsSync(engine.executablePath()), `${engine.name()} is not installed`)

    let browser: Browser
    let page: Page
    test.beforeAll(async () => {
      browser = await engine.launch()
    })
    test.beforeEach(async ({ baseURL }) => {
      page = await browser.newPage({ baseURL, viewport: { width: 1280, height: 720 } })
    })
    test.afterEach(() => page.close())
    test.afterAll(() => browser.close())

    test('an Error Summary that a script inserts takes the focus and comes into view', async () => {
      const [sample] = samples('komponenten/error-summary', 'html')
      const [focus] = samples('komponenten/error-summary', 'js')
      await openWithStyles(page, sample.replace(/\sautofocus/, ''))
      // People send a form at its end; the summary comes at its beginning, far above the window.
      await page.evaluate((script) => {
        const summary = document.querySelector('.error-summary')!
        const form = summary.parentElement!
        summary.remove()
        form.insertAdjacentHTML(
          'beforeend',
          '<p style="block-size: 1500px"></p><button type="button">Anmelden</button>',
        )
        form.lastElementChild!.addEventListener('click', () => {
          form.prepend(summary)
          new Function(script)()
        })
      }, focus)
      await page.getByRole('button', { name: 'Anmelden' }).click()
      const summary = page.locator('.error-summary')
      await expect(summary).toBeFocused()
      await expect(summary).toBeInViewport({ ratio: 1 })
    })

    test('`autofocus` moves the focus to an Error Summary that the server returns, and into view', async () => {
      const [sample] = samples('komponenten/error-summary', 'html')
      await openWithStyles(page, `<p style="block-size: 1500px">Anmeldung</p>${sample}`)
      const summary = page.locator('.error-summary')
      await expect(summary).toBeFocused()
      await expect(summary).toBeInViewport({ ratio: 1 })
      // The same again after one of its links, when the address carries the field after its `#`.
      await page.route('**/anmeldung', (route) =>
        route.fulfill({
          contentType: 'text/html; charset=utf-8',
          body: `<!doctype html><html lang="de"><body><p style="block-size: 1500px">Anmeldung</p>${sample}</body></html>`,
        }),
      )
      await summary.getByRole('link').click()
      expect(await page.evaluate(() => location.hash)).toBe('#email')
      const field = page.locator('#email')
      await field.click()
      await field.press('Enter')
      await page.waitForURL('**/anmeldung', { timeout: 5000 })
      await expect(summary, 'the second time').toBeFocused()
      await expect(summary).toBeInViewport({ ratio: 1 })
    })

    // In every summary of the page: two stand there as plain HTML, the third belongs to the form that
    // people can send. Without a script WebKit shows the focus in the field and drops what people type.
    test('after a link of an Error Summary people can type at once', async () => {
      await page.goto('/komponenten/error-summary')
      await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
      await page.getByRole('button', { name: 'Anmeldung absenden' }).click()
      const summaries = page.locator('main .example-stage:not([inert]) .error-summary')
      await expect(summaries).toHaveCount(3)
      for (const summary of await summaries.all()) {
        const link = summary.getByRole('link').first()
        const id = (await link.getAttribute('href'))!.slice(1)
        const field = page.locator(`[id="${id}"]`)
        for (const follow of [() => link.click(), () => link.press('Enter')]) {
          await follow()
          await expect(field).toBeFocused()
          await expect(field).toBeInViewport({ ratio: 1 })
          // A character that the field does not hold yet, or nobody would notice that it is missing.
          const before = await field.inputValue()
          expect(before).not.toContain('7')
          await page.keyboard.type('7')
          // WebKit selects what stands in a field that gets the focus, as every browser does after Tab.
          expect(await field.inputValue(), `#${id}`).toContain('7')
          await field.fill(before)
        }
      }
    })

    test('a link of an Error Summary leads to the beginning of a text area that is higher than the window', async () => {
      const lines = Array.from({ length: 60 }, (_, line) => `Zeile ${line + 1}`).join('\n')
      await openWithStyles(
        page,
        `<main class="form"><div class="error-summary"><a href="#text">Kürze deine Nachricht.</a></div>
          <p style="block-size: 1500px"></p>
          <div class="field"><label class="field-label" for="text">Deine Nachricht</label>
            <textarea class="field-input" id="text">${lines}</textarea></div></main>`,
      )
      await page.addScriptTag({ content: samples('komponenten/error-summary', 'js')[1] })
      await page.getByRole('link').click()
      const area = page.locator('#text')
      await expect(area).toBeFocused()
      const { top, height, label } = await area.evaluate((element) => ({
        top: element.getBoundingClientRect().top,
        height: element.getBoundingClientRect().height,
        label: document.querySelector('label')!.getBoundingClientRect().top,
      }))
      expect(height, 'higher than the window').toBeGreaterThan(720)
      expect(label, 'its label in view').toBeGreaterThanOrEqual(0)
      expect(top, 'its beginning in the upper half').toBeLessThan(360)
      await page.keyboard.type('x')
      expect(await area.inputValue()).toContain('x')
    })

    test('the count of a text area follows the text, and its hidden twin after a pause', async () => {
      await page.goto('/komponenten/text-area')
      const area = page.locator('#textarea-alternativtext')
      const field = page.locator('.field').filter({ has: area })
      const status = field.locator('[role="status"]')
      await expect(status).toHaveText('Noch 21 Zeichen')
      await area.fill('Ein Brief')
      await expect(field.locator('.field-count')).toHaveText('Noch 71 Zeichen')
      await expect(status, 'once people pause').toHaveText('Noch 71 Zeichen', { timeout: 8000 })
      // Whoever comes back to the field hears nothing: a region that gets the same words once more counts as
      // changed. Chromium alone spares itself that.
      await area.blur()
      await status.evaluate((element) => {
        element.dataset.writes = '0'
        new MutationObserver((records) => {
          element.dataset.writes = String(Number(element.dataset.writes) + records.length)
        }).observe(element, { childList: true, characterData: true, subtree: true })
      })
      await area.focus()
      await expect(status).toHaveAttribute('aria-live', 'polite')
      await expect(status, 'written again').toHaveAttribute('data-writes', '0')
    })

    /**
     * Opens the page of the dropdown, or skips the test where the browser shows a list of its own.
     *
     * @returns The first dropdown of the page, and a function that opens its list with the space bar.
     */
    const openDropdowns = async () => {
      await page.goto('/komponenten/dropdown')
      test.skip(
        !(await page.evaluate(() => CSS.supports('appearance', 'base-select'))),
        'the browser shows a list of its own',
      )
      await page.evaluate(() => document.fonts.ready)
      const isOpen = (select: Locator) => select.evaluate((element) => element.matches(':open'))
      return {
        select: page.locator('#dropdown-bundesland'),
        isOpen,
        open: async (select: Locator) => {
          await page.keyboard.press('Space')
          await expect.poll(() => isOpen(select)).toBe(true)
        },
      }
    }

    test('the notice below a switch comes into view with the script that the page names', () =>
      checkNotice(page))

    test('the script of the page of the Notice brings a notice into view after an action, and leaves the page alone when people have gone on', () =>
      checkNoticeIntoView(page))

    test('a notice whose own button starts the next attempt shows its new title, also in a window lower than the notice', () =>
      checkRetriedNotice(page))

    test('when the button in a notice has succeeded, the focus goes back and the next notice comes into view', () =>
      checkReturnedFocus(page))

    test('a notice takes the place of a deleted entry and the focus, and brings both back', () =>
      checkDeletedEntry(page))

    test('after an answered dialog the notice comes into view with the button that has opened it', () =>
      checkAnsweredDialog(page))

    test('the notice that a form is right comes into view in the window of a phone', async () => {
      await page.setViewportSize({ width: 320, height: 568 })
      await checkSentNotice(page)
    })

    test('the check mark is painted as it is drawn, with round ends, and without a hole at any size', ({
      baseURL,
    }) => checkPaintedMark(browser, baseURL))

    test('the dash of a checkbox for a part of a list has round ends and no hole at any size', ({
      baseURL,
    }) => checkPaintedDash(browser, baseURL))

    test('a symbol behind words is painted without a line at its edges, wherever it stands', ({
      baseURL,
    }) => checkSymbolEdges(browser, baseURL))

    test('the sign of a title that unfolds something stands right behind its last word', () =>
      checkSigns(page))

    test('the signs of an accordion stand at the end of the rows where its author wants it', async ({
      baseURL,
    }) => {
      const fine = await browser.newPage({ baseURL, deviceScaleFactor: 4 })
      await checkSignsAtEnd(fine)
      await fine.close()
    })

    test('a row of a navigation shows its entries where they have room, and folds them below', () =>
      checkFoldingRow(page))

    test('a row of a navigation that gets narrow keeps the entry with the focus in view', () =>
      checkFocusInFoldingRow(page))

    test('a row of a navigation that folds leaves the text below it in its place', () =>
      checkPlaceBelowFoldingRow(page))

    test('a link that leads into a closed area opens it and shows its title', () =>
      checkLinkIntoArea(page))

    test('the title that people click in an accordion stays in its place while an area above closes', () =>
      checkTitleStays(page))

    test('the title of an accordion in a dialog or a column stays in view, and the page around it does not move', () =>
      checkTitleStaysInBoxes(page))

    test('paper shows a closed area', () => checkClosedAreaOnPaper(page))

    test('Tabs show one section before a script runs, or links above all of them in a narrow place', () =>
      checkTabsBeforeScript(page))

    test('the keys of Tabs choose a section, and the Tab key reaches the open one alone', () =>
      checkTabKeys(page))

    test('the address names the chosen section of Tabs, and a link to a closed one opens it', () =>
      checkTabsAddress(page))

    test('Tabs that get narrow become links, and people keep the place where they read', () =>
      checkTabsWidth(page))

    test('the text above Tabs stays for whoever has gone back to it', () =>
      checkTextAboveTabs(page))

    test('what appears above Tabs later, names at the edge of the window and a menu that closes keep the place too', () =>
      checkTabsBelowChanges(page))

    test('the focus in Tabs that get narrow or wide stays or comes along to the section', () =>
      checkTabsFocus(page))

    test('Tabs in a dialog that scrolls keep the place too', () => checkTabsInDialog(page))

    test('paper shows every section of Tabs', () => checkTabsOnPaper(page))

    test('the Tab key stops at a table only while it scrolls, and a table keeps the focus that it holds', () =>
      checkTableRegions(page))

    test('„Zurück“ leads to the link and the place that people had left', () => checkReturn(page))

    test('„Zurück“ leaves the focus in the window where the link is out of sight or not known any more', () =>
      checkReturnWithoutLink(page))

    test('„Zurück“ leads to the place of a link in an example and to the top of a page with a section in its address', () =>
      checkReturnToExample(page))

    test('two steps back, faster than the pages arrive, leave the focus in the window', () =>
      checkTwoQuickReturns(page))

    test('a navigation that holds the focus stays open when the window gets narrow', () =>
      checkWidthChange(page))

    test('people who turn a tablet keep their place in the text', () => checkPlaceWhenTurned(page))

    test('a window that gets wider or narrower keeps the place in sections and bands', () => {
      test.skip(engine === webkit, 'Safari holds no place while the window changes its width')
      return checkPlaceInSections(page)
    })

    test('the Tab key shows every entry of a navigation that scrolls on its own whole', () =>
      checkWholeEntries(page))

    test('a click on an entry that the edge of the window cuts off reaches its link', () =>
      checkCutOffEntries(page))

    test('the last entry of the chapters is in view on its own page', () => checkLastEntry(page))

    test('a section to which a link leads stays in its place while the scripts of the page start', () =>
      checkSectionAtStart(page))

    test('a reload keeps the place that somebody has reached below the section of the address', () => {
      test.skip(engine === webkit, 'Safari goes back to the section, on every website')
      return checkPlaceAfterReload(page)
    })

    test('a navigation that scrolls on its own shows no trace of its lines where no entries follow', ({
      baseURL,
    }) => {
      test.slow() // 32 screenshots, which take longer on a busy computer
      return checkEdgeLines(browser, baseURL)
    })

    test('the Tab key takes the possibility with the focus in the open list of a dropdown', async () => {
      const { select, open, isOpen } = await openDropdowns()
      await expect(page.locator('.manual-header .color-scheme')).toHaveClass(/is-ready/)
      await select.focus()
      await open(select)
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Tab')
      await expect.poll(() => isOpen(select)).toBe(false)
      await expect(select).toHaveValue('Bayern')
    })

    test('the open list of a dropdown stands below its field, with its check mark where the picture shows it', async () => {
      const { open } = await openDropdowns()
      const select = page.locator('#dropdown-anatomie')
      const stage = page.locator('.example-stage').filter({ has: select })
      // The middle of the window: five possibilities fit below the field, and the room above it is larger.
      await stage.evaluate((element) => {
        ;(element as HTMLElement).inert = false
        const field = element.querySelector('select')!
        field.focus({ preventScroll: true })
        scrollBy({
          top: field.getBoundingClientRect().top - innerHeight / 2 + 20,
          behavior: 'instant',
        })
      })
      await open(select)
      const { rows, picture, field, first } = await stage.evaluate((element) => {
        const list = element.querySelector('select')!
        const mark = (row: Element, pseudo: string) => {
          const style = getComputedStyle(row, pseudo)
          const { marginTop, marginLeft, width, height, boxSizing } = style
          const { borderTopWidth, clipPath, visibility } = style
          return {
            marginTop,
            marginLeft,
            width,
            height,
            boxSizing,
            borderTopWidth,
            clipPath,
            visibility,
          }
        }
        return {
          rows: [...list.options].map((option) => mark(option, '::checkmark')),
          picture: [...element.querySelectorAll('.demo-option')].map((option) =>
            mark(option, '::before'),
          ),
          field: list.getBoundingClientRect().bottom,
          first: list.options[0].getBoundingClientRect().top,
        }
      })
      expect(first, 'below its field').toBeGreaterThan(field)
      expect(rows.filter(({ visibility }) => visibility === 'visible').length).toBe(1)
      expect(rows).toEqual(picture)
    })

    test('wherever the browser scrolls the open list of a dropdown, it ends in the middle of a possibility', async () => {
      const { select } = await openDropdowns()
      await checkEnds(page, select)
    })

    test('whoever comes to a dropdown with the Tab key finds room for the list below it', async () => {
      await openDropdowns()
      await checkTab(page, true)
    })

    test('the open list of a dropdown keeps its frame above its field too, and ends in the middle of a possibility', async () => {
      const { select, open } = await openDropdowns()
      await select.focus()
      // At the lower edge of the window, where the list can only stand above it.
      await select.evaluate((element) =>
        scrollBy({
          top: element.getBoundingClientRect().bottom - innerHeight + 8,
          behavior: 'instant',
        }),
      )
      await open(select)
      const { field, first, last } = await select.evaluate((element: HTMLSelectElement) => {
        const row = (y: number) => {
          const { left } = element.options[0].getBoundingClientRect()
          return document.elementFromPoint(left + 8, y)?.closest('option')
        }
        const top = element.getBoundingClientRect().top
        const seen = Array.from({ length: Math.floor(top) }, (_, y) => ({ y, option: row(y) }))
        const rows = seen.filter(({ option }) => option)
        const end = rows.at(-1)!
        const box = end.option!.getBoundingClientRect()
        return { field: top, first: rows[0].y, last: (end.y - box.top) / box.height }
      })
      expect(first, 'the list stands above its field').toBeLessThan(field)
      expect(last, 'the last possibility is cut').toBeGreaterThan(0.3)
      expect(last, 'the last possibility is cut').toBeLessThan(0.7)
      // The frame, read from the screen: computed styles name it even where it is not drawn.
      const box = (await select.boundingBox())!
      const image = await page.screenshot({
        clip: { x: box.x, y: first, width: 2, height: 2 },
      })
      const frame = await page.evaluate(async (data) => {
        const picture = new Image()
        picture.src = `data:image/png;base64,${data}`
        await picture.decode()
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d')!
        context.drawImage(picture, 0, 0)
        const probe = document.createElement('canvas').getContext('2d')!
        probe.fillStyle = getComputedStyle(document.querySelector('select')!).borderTopColor
        probe.fillRect(0, 0, 1, 1)
        return {
          drawn: [...context.getImageData(0, 0, 1, 1).data],
          wanted: [...probe.getImageData(0, 0, 1, 1).data],
        }
      }, image.toString('base64'))
      expect(frame.drawn, 'the frame of the list').toEqual(frame.wanted)
    })

    test('a dialog keeps the focus inside and gives it back, and only its action sends the form', () =>
      checkDialog(page))
    test('a dialog stands in the middle of the window and begins at its title in a low one', () =>
      checkDialogPlace(page))
    test('a dialog at the lower edge of a phone is as wide as the window, begins at the text of the page and leaves room below its buttons', () =>
      checkDialogAtBottom(page))
    test('a dialog as large as the window shows its own focus inside its edges, on every side', () =>
      checkDialogRing(page))
    test('the cross of a dialog closes it like „Abbrechen“, stands in the corner or on the line of the title and covers nothing', () =>
      checkDialogCross(page))
    test('a double click and a held Enter key open a dialog once and do nothing in it', () =>
      checkDialogHaste(page))
    test('after a dialog from a popover the focus is on the button of the popover', () =>
      checkDialogFromPopover(page))
    test('an error in a dialog is heard also where the field already has the focus', () =>
      checkDialogError(page))
    test('the button and the Escape key both extend a session, until its time is up', () =>
      checkSessionDialog(page))
    test('a popover opens and closes with its button, and closes once the focus has left it', () =>
      checkPopover(page))
    test('a popover scrolls to its end and keeps its place when its last setting changes', () =>
      checkPopoverScroll(page))
    test('a popover stands at its button and inside the window at every place', () =>
      checkPopoverPlaces(page))
    test('a tooltip names a symbol for the pointer and for the keyboard', () => checkTooltip(page))
    test('a tooltip follows its control and gives way to a click and to the Escape key', () =>
      checkTooltipChanges(page))
    test('the Escape key closes a tooltip before the dialog around it', () =>
      checkTooltipInDialog(page))
    test('a callout closes for good and gives the focus to what it explains', () =>
      checkCallout(page))
    test('nothing above a page is printed', () => checkNothingAboveOnPaper(page))

    test('a click on the name of a column sorts a Data Table', () => checkSorting(page))
    test('a Data Table sorts words, numbers and dates by their value', () =>
      checkSortedValues(page))
    test('the name of a column of numbers ends above them at every width of a Data Table', () =>
      checkNamesAboveNumbers(page))
    test('on a phone a dropdown sorts a Data Table', () => checkSortingOnPhone(page))
    test('checkboxes choose rows, and an action without a choice says what is missing', () =>
      checkChoosing(page))
    test('the message of an action without a choice stands above the buttons, in view with the pressed one', () =>
      checkMessageOfActions(page))
    test('no choice makes the actions of a Data Table higher', () => checkRoomOfNumber(page))
    test('the same rows of a Data Table are chosen after a reload and after „Zurück“', () =>
      checkKeptChoice(page))
    test('a button that takes all check marks away at once changes the number of a Data Table too', () =>
      checkClearedChoice(page))
    test('the actions of a Data Table come into view together with its first row', () =>
      checkFirstRow(page))
    for (const table of LONG_TABLES)
      test(`the heads and the actions of a Data Table stay in view and cover nothing with the focus, or neither does: ${table.name}`, () =>
        checkTableInView(page, table))
    test('no row of a Data Table shines through its heads and actions', () =>
      checkSurfaceOfEdges(page))
    test('nobody misses a row of a Data Table who pages with the keyboard', () => {
      test.skip(engine === webkit, 'Safari pages by the window, whatever `scroll-padding` says')
      return checkPaging(page)
    })
    test('a name in a Data Table that is a link comes out from behind heads and actions with the focus', () =>
      checkCoveredNames(page))
    test('after deleting and after „Rückgängig machen“ nothing covers what has the focus in a Data Table', () =>
      checkFocusAfterDeleting(page))
    test('what has the focus in a Data Table comes into view as a whole also where the browser scrolls late, and nobody is held there', () =>
      checkLateScroll(page))
    test('whoever sorts further down gets the beginning of a Data Table into view', () =>
      checkPlaceAfterSorting(page))
    test('a link leads past all rows of a Data Table to the actions', () =>
      checkLinkToActions(page))
    test('in the pictures of a Data Table the actions stand right below it', () =>
      checkActionsInPictures(page))
    test('a Data Table wider than its region scrolls to the side', () => checkWideTable(page))
    test('a notice in the place of deleted rows has the focus', () => checkDeletedRows(page))
    test('a Data Table works as the page prints it', () => checkPrintedTable(page))
    for (const width of [1000, 390])
      test(`without JavaScript a Data Table sends its order to the server, at ${width} px`, async ({
        baseURL,
      }) => {
        const viewport = { width, height: 800 }
        const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false })
        await checkTableWithoutScript(await context.newPage())
        await context.close()
      })

    for (const table of TOP_TABLES)
      test(`actions above the rows of a Data Table stay in view with the heads right below them, or neither does: ${table.name}`, () =>
        checkTopInView(page, table))
    test('the message of actions above the rows of a Data Table moves no button', () =>
      checkTopMessage(page))
    test('nobody misses a row of a Data Table below its actions who pages with the keyboard', () => {
      test.skip(engine === webkit, 'Safari pages by the window, whatever `scroll-padding` says')
      return checkTopPaging(page)
    })
    test('whoever sorts a Data Table further down gets its beginning into view below the actions', () =>
      checkTopSorting(page))
    test('a link behind a Data Table leads back to the actions above its rows', () =>
      checkTopLink(page))
    test('a notice in a Data Table comes out from behind the actions above its rows', () =>
      checkTopDeleted(page))
    test('no row of a Data Table shines through the actions above its rows', () =>
      checkTopSurface(page))
    test('no piece of a row of a Data Table shows beside its actions', () =>
      checkBesideActions(page))
    test('a Data Table with the actions above its rows works as the page prints it', () =>
      checkPrintedTop(page))
    test('without JavaScript a link leads to the actions above the rows of a Data Table', async ({
      baseURL,
    }) => {
      const viewport = { width: 1000, height: 800 }
      const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false })
      await checkTopWithoutScript(await context.newPage())
      await context.close()
    })

    test('a click beside a checkbox of a Data Table shows no focus ring', () =>
      checkClickedBoxes(page))
    test('the keyboard shows a row of a Data Table whole that somebody has clicked while the edge cut it', () =>
      checkKeysAfterClick(page))
    for (const isAtTop of [false, true]) {
      const form = `actions ${isAtTop ? 'above' : 'below'} the rows`
      test(`a click on a row of a Data Table that something half covers scrolls nothing: ${form}`, () =>
        checkCoveredRows(page, isAtTop))
      test(`no row of a Data Table moves when a message goes: ${form}`, () =>
        checkGoneMessage(page, isAtTop))
      test(`the room of a message in a Data Table counts in no window for the height of its actions: ${form}`, () =>
        checkMessageInOtherWindow(page, isAtTop))
      test(`whoever presses an action of a Data Table in a low window sees button and message: ${form}`, () =>
        checkPressedInLowWindow(page, isAtTop))
      test(`the Tab key brings the names of the columns of a Data Table back: ${form}`, () =>
        checkNamesAtEnd(page, isAtTop))
      test(`the Tab key brings the name of the last column back from a text below a Data Table: ${form}`, () =>
        checkNamesFromText(page, isAtTop))
      test(`whoever reads far below a Data Table stays there with the focus on the name of a column: ${form}`, () =>
        checkReadingBelow(page, isAtTop))
      test(`button and message of a Data Table are in the window with a reader’s own text spacing: ${form}`, () =>
        checkMessageInSpacedText(page, isAtTop))
      test(`the first choice moves no row of a Data Table with text of 200 %: ${form}`, () =>
        checkFirstChoiceInLargeText(page, isAtTop))
      test(`the way back up shows every row of a Data Table whole after a choice that hides a message: ${form}`, () =>
        checkWayAfterMessage(page, isAtTop))
      test(`keys, wheel and links scroll a Data Table as far as usual after a choice that hides a message: ${form}`, () =>
        checkScrollAfterMessage(page, isAtTop))
      test(`the room of a message in a Data Table stays where only a part of the page scrolls: ${form}`, () =>
        checkMessageInMain(page, isAtTop))
      test(`nothing covers what the Tab key reaches in a Data Table where only a part of the page scrolls: ${form}`, () =>
        checkFocusInMain(page, isAtTop))
    }

    test('a title opens the branch of a Tree and closes it', () => checkBranches(page))
    test('a link into a closed branch opens it and shows its title', () =>
      checkLinkIntoBranch(page))
    test('the angles of a Tree point at the words or down', async ({ baseURL }) => {
      test.slow() // 72 screenshots, which take longer on a busy computer
      const fine = await browser.newPage({ baseURL, deviceScaleFactor: 4 })
      await checkTreeSigns(fine)
      await fine.close()
    })
    test('the line of a branch runs from its angle to its last entry, behind the focus ring', () =>
      checkLines(page))
    test('the bar of the current entry lies on the line of its branch', () =>
      checkCurrentEntry(page))
    test('paper shows every branch of a Tree', () => checkTreeOnPaper(page))

    test('the search of a Selection List leaves what fits', () => checkSearch(page))
    test('screen readers hear how many were found once nobody has written for a moment', () =>
      checkSaidNumber(page))
    test('a Selection List of radio buttons names no answer from before while somebody searches', () =>
      checkSaidAnswer(page))
    test('the numbers of a Selection List follow every choice, and its closed rest shows what is chosen', () =>
      checkNumbers(page))
    test('no row of a Selection List moves with a choice', () => checkStillRows(page))
    test('the title of the closed rest of a Selection List is as wide with every number', () =>
      checkTitleOfRest(page))
    test('a Selection List works as the page prints it', () => checkPrintedList(page))
    test('after „Zurück“ the choice and its numbers are there again', () =>
      checkListAfterReturn(page))
    test('a button that clears the form empties the search of a Selection List too', () =>
      checkClearedList(page))
    test('the Tab key reaches the radio buttons of a Selection List, and the arrow keys pass what does not show', () =>
      checkRadioList(page))
    test('a browser that can show nothing of the closed rest of a Selection List has it open where the answer lies', () =>
      checkOlderBrowser(page))
    test('paper shows a whole Selection List', () => checkListOnPaper(page))
    test('without JavaScript a title opens the rest of a Selection List', async ({ baseURL }) => {
      const context = await browser.newContext({ baseURL, javaScriptEnabled: false })
      await checkListWithoutScript(await context.newPage())
      await context.close()
    })
    test('the box of a Selection List ends inside the words of a row and is at most half as high as the window', () =>
      checkBoxHeight(page))
    test('the box of a Selection List ends inside the words of a row whatever changes its rows', () =>
      checkBoxAfterChanges(page))
    test('the picture of the box of a Selection List ends inside the words of a row at every width', () =>
      checkBoxPicture(page))
    test('the Tab key goes through the box of a Selection List, and the box is no stop of its own', () =>
      checkKeysInBox(page))
    test('the row with the focus stays in view in the box of a Selection List, and a click moves nothing', () =>
      checkFocusInBox(page))
    test('a click on a row in the box of a Selection List shows no focus ring', () =>
      checkClickedRows(page))
    test('a click on a row that an edge of the box of a Selection List cuts moves nothing', () =>
      checkCutRows(page))
    test('no row moves with a name less below the box of a Selection List at the very end of a page', () =>
      checkBoxAtEndOfPage(page))
    test('a choice pushes nothing down that follows a Selection List on a page shorter than the window', () =>
      checkListOnShortPage(page))
    test('a Selection List beside a longer column pushes no button away at the end of the page', () =>
      checkListBesideColumn(page))
    test('the box of a Selection List stays where somebody reads on, also when they zoom', () =>
      checkBoxAfterZooming(page))
    test('the box of a Selection List stays after a click on the answer that is already chosen', () =>
      checkClickedAnswer(page))
    test('the box of a Selection List stays where somebody reads when they come back from another window', () =>
      checkBoxOnReturn(page))
    test('the box of a Selection List shows the same rows as at the start once a button has cleared the form', () =>
      checkClearedBox(page))
    test('every name below the box of a Selection List begins on a line of its own', () =>
      checkChosenNames(page))
    test('a link leads past the box of a Selection List', () => checkLinkPastList(page))
    test('a search in the box of a Selection List begins at its first row', () =>
      checkSearchInBox(page))
    test('an answer further down in the box of a Selection List is in view', () =>
      checkAnswerInBox(page))
    test('the frame of a Selection List with a box works as the page prints it', () =>
      checkPrintedBox(page))
    test('paper shows no box of a Selection List but every row', () => checkBoxOnPaper(page))
    test('the bar of the box of a Selection List is there before anybody scrolls', async () => {
      test.skip(engine === firefox, 'Firefox leaves the bar to the device')
      await checkBar(page)
    })
    test('without JavaScript the box of a Selection List scrolls', async ({ baseURL }) => {
      const viewport = { width: 1100, height: 800 }
      const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false })
      await checkBoxWithoutScript(await context.newPage())
      await context.close()
    })
  })
}
