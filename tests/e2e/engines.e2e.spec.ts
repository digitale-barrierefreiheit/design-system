/**
 * What works in Chromium and can still fail in the engines of Firefox and Safari: a script that moves
 * the focus, after which the page has to follow and people have to be able to type; `autofocus` on a form
 * that people send again; the count of a text area; the script that brings a notice into view, below a switch
 * and at the end of a form, where some engines keep the place of the page and others do not; the check
 * mark, whose size each engine rounds in its own way; the symbols behind words, which one engine masked less
 * than it had colored, and the symbol for bold, whose letter follows the language of the page; and the open list of a dropdown, which the browser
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
 * brings back what somebody has chosen; and Progress, whose bar each engine draws from parts of its own and whose
 * ring stops after five seconds; and a sentence for screen readers, which has to come a moment after the change,
 * because one engine reports all new words of one moment in an order of its own; and a Badge, whose underline, gap
 * and line each engine places on its own; and the hyphen that CSS draws in a long word; and a Toolbar, whose groups and segments wrap by the width that each
 * engine gives their words and whose blocks share lines, which some engines round to whole pixels; and a Ribbon, whose names wrap by that width, too, and are open to their toolbar only
 * in the last row, and from which people come back to their place in a long text, which some engines lose; and a Rich
 * Text Editor, where each engine marks, writes, pastes and scrolls to the caret in ways of its own; and a Password Field
 * and a Code Field, whose scripts change what stands in an input while somebody writes, where each engine keeps the caret
 * and „Rückgängig“ in ways of its own; and a Step Indicator, whose look and names follow the width of its line, which each
 * engine rounds in its own way, and whose arrows and thin lines each engine cuts and paints by itself; and the pictures that are drawn larger or smaller, where one engine
 * counts a unit twice. On
 * 2026-12-22 an Error Summary that a script inserts had the focus in WebKit 27 and stayed out of sight, the open
 * list lost its frame there as soon as it stood above its field, its check marks stood 3 px too high, because the
 * engine gives them a type of their own, the Tab key dropped the possibility with the focus, in five of 16 cases a
 * long list ended exactly below a possibility, and the check mark had a hole at a scaling of 80 %.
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
  checkPopoverClicks,
  checkPopoverPlaces,
  checkPopoverScroll,
  checkSessionDialog,
  checkTooltip,
  checkTooltipChanges,
  checkTooltipInDialog,
  checkTooltipWhilePageMoves,
} from './above-page'
import {
  checkColumnButton,
  checkColumnDot,
  checkColumnMemory,
  checkColumnPointer,
  checkColumnPresses,
  checkColumnRing,
  checkColumnSigns,
  checkPlaceBesideColumn,
  checkWithoutButton,
  SHRINKING,
} from './app-column'
import {
  APP_ALWAYS,
  APP_FOLDABLE,
  checkAppOrder,
  checkColumnInView,
  checkEndOfColumn,
  checkLabelOfOrganisation,
  checkLongNames,
  checkNameBesideMenu,
  checkRingsInColumn,
  checkSwitchOnBar,
  LOOKS,
  SMALL_APP,
  SMALL_APP_ALWAYS,
  SMALL_APP_FOLDABLE,
  WITHOUT_TENANT,
  WITHOUT_TENANT_FOLDABLE,
} from './app-frame'
import {
  checkBadgeInTable,
  checkBadgePlace,
  checkBadgeShape,
  checkBarAtScalings,
  checkEmptyCount,
  checkLinesWithBadges,
  checkLongBadge,
  checkNameStaysTogether,
  checkUnderlineAboveBadge,
} from './badge'
import { checkBoldLetter } from './bold-letter'
import { checkPaintedDash, checkPaintedMark } from './check-mark'
import {
  checkCardsWithPicture,
  checkDates,
  checkListsOnPaper,
  checkPairs,
  checkPictureClicks,
  checkPicturePlace,
  checkRings,
} from './collection'
import {
  checkContrastBeforeScript,
  checkContrastButton,
  checkContrastElsewhere,
  checkContrastInManual,
  checkContrastPlace,
} from './contrast-button'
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
  checkTopFirstPress,
  checkTopInView,
  checkTopLink,
  checkTopMessage,
  checkTopPaging,
  checkTopSorting,
  checkTopSurface,
  checkTopWithoutScript,
  TOP_TABLES,
} from './data-table-top'
import { checkActionsInToolbar, checkPrintedToolbar } from './data-table-toolbar'
import {
  checkNameAfterArrowKey,
  checkRingAfterArrowKey,
  GROUPS,
  withRulesForSafari,
} from './focus-on-radio'
import {
  checkEndOfShortPage,
  checkHeldPlace,
  checkLogos,
  checkMenuTitle,
  checkMissingSwitch,
  checkPlaceInText,
  checkSkipLink,
  checkSwitch,
  checkSwitchBeforeScript,
  checkSwitchHaste,
  checkSwitchInOtherTab,
  checkSwitchNames,
  checkSwitchOnLeaving,
  checkTop,
  WEBSITE_ALWAYS,
  WEBSITE_FOLDABLE,
} from './frame'
import { checkChoiceOnLeaving } from './leaving'
import {
  checkCutOffEntries,
  checkEdgeLines,
  checkMenuBeforeScripts,
  checkPlaceAfterReload,
  checkPlaceInSections,
  checkPlaceWhenTurned,
  checkLastEntry,
  checkReturn,
  checkReturnToExample,
  checkReturnWithoutLink,
  checkSectionAtStart,
  checkTitlesAboveText,
  checkTitlesWithoutScript,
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
import {
  checkDoubleClick,
  checkEye,
  checkLatePassword,
  checkLeavingPassword,
  checkPasswordLetters,
  checkPasswordRules,
  checkReplacedPassword,
  checkRoomOfEye,
  checkSentencesInView,
  checkSignOfEye,
  checkSuggestion,
  checkTwoPasswords,
  ROOMS,
} from './password-field'
import {
  checkHelp,
  checkHighErrorSummary,
  checkLongAddress,
  checkPagesWithErrors,
  checkStepButtons,
  checkWayThroughForm,
  WITH_ERROR,
} from './question-pages'
import {
  checkRibbonBlocks,
  checkRibbonExample,
  checkRibbonInLowWindow,
  checkRibbonKeysElsewhere,
  checkRibbonLongText,
  checkRibbonOpening,
  checkRibbonPlaces,
  checkRibbonReturn,
  checkRibbonScript,
  checkRibbonWhileGliding,
  checkRibbonWriting,
} from './ribbon'
import {
  checkEditorAddresses,
  checkEditorBar,
  checkEditorBeforeScript,
  checkEditorButtons,
  checkEditorChoice,
  checkEditorDictation,
  checkEditorError,
  checkEditorExample,
  checkEditorField,
  checkEditorForms,
  checkEditorHeld,
  checkEditorHeldByKeys,
  checkEditorKinds,
  checkEditorLinks,
  checkEditorHaste,
  checkEditorOldAddress,
  checkEditorLists,
  checkEditorNames,
  checkEditorNumbers,
  checkEditorOldText,
  checkEditorPlace,
  checkEditorReturn,
  checkEditorSelection,
  checkEditorShortcuts,
  checkEditorUndo,
  checkEditorWays,
  checkEditorWriting,
  checkTwoEditors,
  LABELS,
} from './rich-text-editor'
import {
  checkEditorLostPictures,
  checkEditorOldParts,
  checkEditorPastedAddresses,
  checkEditorPasting,
} from './rich-text-editor-paste'
import {
  checkEmptyRegion,
  checkEndOfBar,
  checkGoalBar,
  checkGoalRing,
  checkGoalWords,
  checkLoadEvents,
  checkLoadingSign,
  checkOverlappingLoads,
  checkProgressBar,
  checkTurningRing,
} from './progress'
import { checkSaidLater, PLACES } from './said-later'
import { openWithStyles, samples, untilReady, untilScriptsHaveRun } from './samples'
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
  checkBoxExample,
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
import { checkStrictPolicy } from './strict-policy'
import { checkNotice } from './switch-notice'
import { checkSymbolEdges } from './symbol-edges'
import { checkTableRegions } from './table-regions'
import {
  checkArrowKeys,
  checkBarWithoutScript,
  checkByHand,
  checkCarouselHeldKeys,
  checkCarouselOnPaper,
  checkCarouselSteps,
  checkCarouselWithoutJavaScript,
  checkFormats,
  checkGliding,
  checkHomeAndEnd,
  checkPressAfterRest,
  checkKeysElsewhere,
  checkLinksInCaptions,
  checkQuickClicks,
  checkRoomForControls,
  checkSaidPicture,
  checkRestWhileTurning,
  checkTurn,
} from './carousel'
import {
  checkArrowPlaces,
  checkArrowRing,
  checkArrowsBeside,
  checkCardsInView,
  checkCardsWhole,
  checkDots,
  checkLargeCarousel,
  checkRingBesideCards,
} from './carousel-looks'
import {
  checkCorrectedCode,
  checkFilledInCode,
  checkOwnGaps,
  checkPastedCode,
  checkRoomOfCode,
  checkScannedCode,
  checkTypedCode,
  ROOMS_OF_CODE,
} from './code-field'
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
import { checkThinLines } from './phone-picture'
import { checkShortSegments } from './short-segments'
import {
  checkCirclesAboveNames,
  checkColorBehindNames,
  checkFrameOfOpenArrow,
  checkJoints,
  checkLineStrength,
  checkLooks,
  checkMiddle,
  checkNames,
  checkPieces,
  checkSharedLines,
  checkZooms,
} from './step-indicator'
import {
  checkReasonInView,
  checkReasonPlaces,
  checkToolbarDictation,
  checkToolbarExample,
  checkToolbarReason,
  checkToolbarRow,
  checkToolbarSegments,
  checkToolbarStandsStill,
  checkToolbarWidths,
  checkToolbarWriting,
} from './toolbar'
import {
  checkNamesInBar,
  checkSymbolsAlone,
  checkToolbarBlocks,
  checkToolbarFrame,
  checkToolbarLooks,
} from './toolbar-looks'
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
  checkHeldEnter,
  checkLinkIntoArea,
  checkPlaceBelowFoldingRow,
  checkSigns,
  checkSignsAtEnd,
  checkTitleStays,
  checkTitleStaysInBoxes,
} from './unfolding'
import { checkWordJoint, checkWordJointInSentence } from './word-joint'
import { checkZoomedPictures } from './zoomed-pictures'

for (const engine of [firefox, webkit]) {
  test.describe(engine.name(), () => {
    test.skip(!existsSync(engine.executablePath()), `${engine.name()} is not installed`)

    let browser: Browser
    let page: Page
    /** Errors that the scripts of the page throw. */
    let errors: string[]
    test.beforeAll(async () => {
      browser = await engine.launch()
    })
    test.beforeEach(async ({ baseURL }) => {
      page = await browser.newPage({ baseURL, viewport: { width: 1280, height: 720 } })
      errors = []
      page.on('pageerror', ({ message }) => errors.push(message))
    })
    test.afterEach(async () => {
      await page.close()
      expect(errors, 'errors of the scripts').toEqual([])
    })
    test.afterAll(() => browser.close())

    test('an Error Summary that a script inserts takes the focus and comes into view', async () => {
      const [sample] = samples('komponenten/error-summary', 'html')
      const [, focus] = samples('komponenten/error-summary', 'js')
      await openWithStyles(page, sample.replace(/\sautofocus/, ''))
      // People send a form at its end; the summary comes at its beginning, far above the window.
      await page.addScriptTag({ content: focus })
      await page.evaluate(() => {
        const summary = document.querySelector('.error-summary')!
        const form = summary.parentElement!
        summary.remove()
        form.insertAdjacentHTML(
          'beforeend',
          '<p style="block-size: 1500px"></p><button type="button">Anmelden</button>',
        )
        form.lastElementChild!.addEventListener('click', () => {
          form.prepend(summary)
          ;(window as any).showErrorSummary(summary)
        })
      })
      await page.getByRole('button', { name: 'Anmelden' }).click()
      const summary = page.locator('.error-summary')
      await expect(summary).toBeFocused()
      await expect(summary).toBeInViewport({ ratio: 1 })
    })

    test('the scripts of the page leave an Error Summary alone that the server has returned', async () => {
      const [sample] = samples('komponenten/error-summary', 'html')
      const scripts = samples('komponenten/error-summary', 'js').join('\n')
      const summary = page.locator('.error-summary')
      for (const [width, height] of [
        [392, 848],
        [1280, 800],
        [848, 392],
      ]) {
        await page.setViewportSize({ width, height })
        await openWithStyles(
          page,
          `<header style="block-size: 72px">Beispiel</header><main class="page-content"><h1>Newsletter</h1>
            ${sample}<p style="block-size: 1500px"></p></main><script type="module">${scripts}</script>`,
        )
        for (const pause of [0, 700]) {
          await page.waitForTimeout(pause)
          await expect(summary).toBeFocused()
          expect(await page.evaluate(() => Math.round(scrollY)), `at ${width} × ${height} px`).toBe(
            0,
          )
          await expect(summary).toBeInViewport({ ratio: 1 })
        }
      }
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
      await untilScriptsHaveRun(page)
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
      await page.addScriptTag({ content: samples('komponenten/error-summary', 'js')[2] })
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

    test('the symbol for bold is an F in German and a B in every other language', () =>
      checkBoldLetter(page))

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

    test('a held Enter key opens or closes a title once, by the script that the page prints and in the manual', () =>
      checkHeldEnter(page))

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

    test('on narrow screens a title that opens or closes its list stays in its place, wherever the page is scrolled to', () =>
      checkTitlesAboveText(page))

    test('without JavaScript, too, a title above the text stays in its place', ({ baseURL }) =>
      checkTitlesWithoutScript(browser, baseURL))

    test('a menu that people open before the scripts of the page arrive stays open, with the focus in it', () =>
      checkMenuBeforeScripts(page))

    test('a long word in a name breaks at its joint, with a hyphen that shows only there', () =>
      checkWordJoint(page))

    test('a long word among others in a heading never breaks at its joint without a hyphen', () =>
      checkWordJointInSentence(page))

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
      await untilScriptsHaveRun(page)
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
    test('a popover stays open while somebody clicks in it, also where the browser gives the focus to what is around it', () =>
      checkPopoverClicks(page))
    test('a popover scrolls to its end and keeps its place when its last setting changes', () =>
      checkPopoverScroll(page))
    test('a popover stands at its button and inside the window at every place', () =>
      checkPopoverPlaces(page))
    test('a choice of light or dark mode holds on the next page, however soon somebody goes there', () =>
      checkChoiceOnLeaving(page))
    test('a tooltip names a symbol for the pointer and for the keyboard', () => checkTooltip(page))
    test('a tooltip follows its control and gives way to a click and to the Escape key', () =>
      checkTooltipChanges(page))
    test('the name of what has the focus stays while the page moves under a resting pointer', () =>
      checkTooltipWhilePageMoves(page))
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
    test('the first press on actions above the rows of a Data Table moves no button', ({
      baseURL,
    }) => checkTopFirstPress(browser, baseURL))
    test('a Toolbar with the actions of a Data Table shows its message outside of itself and fills no button', () =>
      checkActionsInToolbar(page))
    test('the Toolbar of a Data Table works as the page prints it', () => checkPrintedToolbar(page))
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
    test('the loading sign comes after a second and says more after five', () =>
      checkLoadingSign(page))
    test('one loading sign stands for everything that loads in its place', () =>
      checkOverlappingLoads(page))
    test('the ring of the loading sign turns for five seconds, and not at all with less motion', () =>
      checkTurningRing(page))
    test('a region in which nothing loads takes no room', () => checkEmptyRegion(page))
    test('the script of a list says when it is there, and gives up after 15 seconds', () =>
      checkLoadEvents(page))
    test('a bar is filled as far as its value says', () => checkProgressBar(page))
    test('at the end of a bar the focus goes on to what stands in its place', () =>
      checkEndOfBar(page))
    test('the ring of a goal fills segment by segment', async ({ baseURL }) => {
      const fine = await browser.newPage({ baseURL, deviceScaleFactor: 4 })
      await checkGoalRing(fine)
      await fine.close()
    })
    test('the bar of a goal is as full as the goal is near', () => checkGoalBar(page))

    test('the words of a goal stay whole, at its bar and at its ring', () => checkGoalWords(page))

    test('a badge stands right behind its name, and no line runs on to it', () =>
      checkBadgePlace(page))
    test('a name stays together while its badge goes to the next line', () =>
      checkNameStaysTogether(page))
    test('the whole underline of a name shows above a label on two lines', () =>
      checkUnderlineAboveBadge(page))
    test('the bar of an emphasized word is as high as its label at every scaling', ({ baseURL }) =>
      checkBarAtScalings(browser, baseURL))
    test('in a table the word of a badge stands below the words of its column', () =>
      checkBadgeInTable(page))
    test('an empty number shows nothing and keeps its room', () => checkEmptyCount(page))
    test('a line with a badge is as high as every other one', () => checkLinesWithBadges(page))
    test('a word stands on a square label, a number in a circle', () => checkBadgeShape(page))
    test('a long label breaks inside a narrow window', () => checkLongBadge(page))

    test('the buttons of a bar are equally high and stand in groups', () => checkToolbarRow(page))
    test('whole groups wrap, and every button stays a target inside its bar', () =>
      checkToolbarWidths(page))
    test('the segments of a bar stand side by side where they have room', () =>
      checkToolbarSegments(page))
    test('single buttons, blocks and one frame have the measures and the ends of the page', () =>
      checkToolbarLooks(page))
    test('a symbol without a word stands in the middle of its button as people see it', () =>
      checkSymbolsAlone(page))
    test('in blocks every button keeps its target, its whole focus ring and its strong frame', () =>
      checkToolbarBlocks(page))
    test('in one frame every button keeps its whole focus ring, and segments stand clear of the line', () =>
      checkToolbarFrame(page))
    test('the name of a symbol in a bar goes while somebody writes and as a reason opens', () =>
      checkNamesInBar(page))
    test('segments with short words stand side by side on a phone', () => checkShortSegments(page))
    test('a gray button keeps the focus, changes nothing and says why', () =>
      checkToolbarReason(page))
    test('the reason stands at its button and is as wide as its words', () =>
      checkReasonPlaces(page))
    test('the reason of a gray button shows at the top where the button is out of view', () =>
      checkReasonInView(page))
    test('whoever writes stays in the text while they click in the bar', () =>
      checkToolbarWriting(page))
    test('whoever dictates and names a button stays in the text, too', () =>
      checkToolbarDictation(page))
    test('people can try gray buttons on the page', () => checkToolbarExample(page))
    test('nothing moves when something in a bar changes', () => checkToolbarStandsStill(page))
    test('names, groups and buttons of a Ribbon begin on one line, and nothing moves when another tab opens', () =>
      checkRibbonPlaces(page))
    test('in blocks a group of a Ribbon begins with its name, and nothing moves when another tab opens', () =>
      checkRibbonBlocks(page))
    test('the open card of a Ribbon is open to its toolbar, and closed all around in an upper row', () =>
      checkRibbonOpening(page))
    test('the keys open a tab of a Ribbon at once, and three ways lead between the bar and its text', () =>
      checkRibbonScript(page))
    test('whoever comes back from the bar of a Ribbon finds their place in a long text', () =>
      checkRibbonLongText(page))
    test('whoever comes back to that text at once finds it while the page still glides', () =>
      checkRibbonWhileGliding(page))
    test('whoever comes back to that text finds it also where the text or the window has changed', () =>
      checkRibbonReturn(page))
    test('the keys of a Ribbon leave a dialog and all other combinations alone', () =>
      checkRibbonKeysElsewhere(page))
    test('in a very low window a tab with the focus shows its first buttons, too', () =>
      checkRibbonInLowWindow(page))
    test('whoever writes stays in the text while they click in the bar of a Ribbon', () =>
      checkRibbonWriting(page))
    test('people can try a Ribbon on the page, and the recipe stays in its place', () =>
      checkRibbonExample(page))
    test('an editor takes the place of its text area, with its name and its state', () =>
      checkEditorField(page))
    test('every button of an editor does what its page says, and „Rückgängig“ says what has changed', () =>
      checkEditorButtons(page))
    test('in an editor one kind of paragraph takes the place of another', () =>
      checkEditorKinds(page))
    test('„Rückgängig“ in an editor leads to what it has changed and says what stands there', () =>
      checkEditorUndo(page))
    test('„Rückgängig“ in an editor stays under the pointer, and what has changed shows below', () =>
      checkEditorHeld(page))
    test('„Rückgängig“ in an editor keeps its place for people who press it with a key', () =>
      checkEditorHeldByKeys(page))
    test('each marked paragraph of an editor becomes an entry of one list', () =>
      checkEditorLists(page))
    test('marked words of an editor stay marked while people go to its buttons', () =>
      checkEditorSelection(page))
    test('whoever dictates and names a button of an editor stays in the text', () =>
      checkEditorDictation(page))
    test('the keys of an editor do what its buttons do, and no others do anything', () =>
      checkEditorShortcuts(page))
    test('the Tab key leaves the text of an editor, and three ways lead between it and the bar', () =>
      checkEditorWays(page))
    test('in an editor nothing turns into something else while people write', () =>
      checkEditorWriting(page))
    test('the dialog of an editor makes, changes and removes a link', () => checkEditorLinks(page))
    test('a new address of a link takes the place of the old one in an editor', () =>
      checkEditorOldAddress(page))
    test('what somebody writes the moment the dialog opens stays', () => checkEditorHaste(page))
    test('an address that somebody types into the dialog of an editor is completed', () =>
      checkEditorAddresses(page))
    test('two editors share one dialog', () => checkTwoEditors(page))
    test('what people paste into an editor keeps its meaning and nothing else', () =>
      checkEditorPasting(page))
    test('an address that somebody pastes into an editor becomes a link or makes one', () =>
      checkEditorPastedAddresses(page))
    test('a picture stays out of an editor, says so and changes nothing', () =>
      checkEditorLostPictures(page))
    test('the bar of an editor stays in view where it leaves room, and never covers the caret', () =>
      checkEditorBar(page))
    test('the link of an Error Summary leads into the text of an editor', () =>
      checkEditorError(page))
    test('after „Zurück“ the text of an editor is there again', () => checkEditorReturn(page))
    test('nobody sees HTML before the script of an editor comes', () =>
      checkEditorBeforeScript(page))
    test('an older text says in an editor what it would lose, and stays as it is until then', () =>
      checkEditorOldText(page))
    test('an older text loses no word in an editor', () => checkEditorOldParts(page))
    test('a script of the website marks a place in the text of an editor', () =>
      checkEditorPlace(page))
    test('the numbers of a long list stand inside the text of an editor', () =>
      checkEditorNumbers(page))
    for (const labels of LABELS)
      test(`an editor does the same in every form of its bar, and names every symbol, ${labels}`, () =>
        checkEditorForms(page, labels))
    test('one key leads to the symbols of an editor and back, and a click on their names leaves the marked words', () =>
      checkEditorNames(page))
    test('people can try an editor on the page', () => checkEditorExample(page))
    test('people choose the form of its bar there, and get what the pages print for it', () =>
      checkEditorChoice(page))
    for (const [what, place] of Object.entries(PLACES))
      test(`screen readers hear a moment after the change ${what}`, () =>
        checkSaidLater(page, place))
    test('a click in a Carousel leads one content on, and its controls stay where they are', () =>
      checkCarouselSteps(page))
    test('three quick clicks lead three contents on', () => checkQuickClicks(page))
    test('a held key leads one content on', () => checkCarouselHeldKeys(page))
    test('the arrow keys move a Carousel, also from right to left', () => checkArrowKeys(page))
    test('a press counts from the content before it, also just after the list has come to rest', () =>
      checkPressAfterRest(page))
    test('Home and End lead to the first and to the last content at once', () =>
      checkHomeAndEnd(page))
    test('keys elsewhere on a Carousel stay those of the browser', () => checkKeysElsewhere(page))
    test('dots and number follow whoever moves a Carousel by hand', () => checkByHand(page))
    test('screen readers hear number and picture or title after a click', () =>
      checkSaidPicture(page))
    test('the content in front stays when somebody turns a phone', () => checkTurn(page))

    test('a list that comes to rest while the phone turns keeps its content', () =>
      checkRestWhileTurning(page))
    test('the pictures of a Carousel keep their format, and beside words the next one shows', () =>
      checkFormats(page))
    test('the Tab key brings a link of a caption or a Card into view', () =>
      checkLinksInCaptions(page))
    test('the controls of a Carousel have their room before the script runs', () =>
      checkRoomForControls(page))
    test('the bar of a Carousel shows where its script never arrives', () =>
      checkBarWithoutScript(page))
    test('without JavaScript the pictures move by themselves', ({ baseURL }) =>
      checkCarouselWithoutJavaScript(browser, baseURL))
    test('a Carousel glides, and with less motion the next content is there at once', () =>
      checkGliding(page))
    test('paper shows all contents of a Carousel in two columns', () => checkCarouselOnPaper(page))
    test('the arrows of a Carousel stand on the picture, or below it in a narrow one', () =>
      checkArrowPlaces(page))
    test('arrows beside the pictures of a Carousel cover nothing of them', () =>
      checkArrowsBeside(page))
    test('one, two or three Cards of a Carousel show, and three that fit need no arrows', () =>
      checkCardsInView(page))
    test('the focus ring of a Carousel with Cards is clear of both arrows', () =>
      checkRingBesideCards(page))
    test('in a contrast theme the focus ring of an arrow shows on every picture', () =>
      checkArrowRing(page))
    test('a Card of a Carousel has room for its shadow and is a target as a whole', () =>
      checkCardsWhole(page))
    test('with text of 200 % arrows, dots and words of a Carousel stay whole', () =>
      checkLargeCarousel(page))
    test('the dot of the picture in view is a filled circle', () => checkDots(page))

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
    test('the box in the example of a Selection List ends inside the words of a row at every width', () =>
      checkBoxExample(page))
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
    test('search, area for members and switch of a website show once, and every control in its header answers', () =>
      checkTop(page, '/termine', WEBSITE_FOLDABLE, WEBSITE_ALWAYS))
    test('the first link of a website and of an app leads into the content', async () => {
      await checkSkipLink(page, '/termine')
      await checkSkipLink(page, LOOKS[0].path)
      await checkSkipLink(page, SMALL_APP)
    })
    test('„Menü“ of a website pushes the page down and stays in its place', () =>
      checkMenuTitle(page, '/beitraege/overlay-tools'))
    test('every logo of a website is the one for its surface', () =>
      checkLogos(page, '/termine', { top: 'logo-wordmark', end: 'logo-wordmark' }))
    test('the footer of a website reaches the lower edge of a high window', () =>
      checkEndOfShortPage(page, '/newsletter/abbestellt'))
    test('a choice at the switch for light and dark mode holds on every page', () =>
      checkSwitch(page, '/termine', '/beitraege/overlay-tools'))
    test('a stored choice shows before the scripts of a website run', () =>
      checkSwitchBeforeScript(page, '/termine'))
    test('neither a held arrow key nor quick clicks at the switch let a website flash', () =>
      checkSwitchHaste(page, '/termine'))
    test('a choice at the switch holds on the next page, however soon somebody goes there', () =>
      checkSwitchOnLeaving(page, '/termine', '/beitraege/overlay-tools'))
    test('another tab follows a choice at the switch', () =>
      checkSwitchInOtherTab(page, '/termine', '/beitraege/overlay-tools'))
    test('the symbols of the switch show their names', () => checkSwitchNames(page, '/termine'))
    test('the button for more contrast does what the setting of a device does, on every page', () =>
      checkContrastButton(page, '/termine', '/beitraege/overlay-tools'))
    test('a stored choice for more contrast shows before the scripts of a website run', () =>
      checkContrastBeforeScript(page, '/termine'))
    test('a choice for more contrast holds however soon somebody goes on, and other tabs follow it', () =>
      checkContrastElsewhere(page, '/termine', '/beitraege/overlay-tools'))
    test('switch and button for more contrast are one group of targets of 44 px at every width', async () => {
      for (const path of ['/termine', LOOKS[0].path, `${SMALL_APP}/abmelden`])
        await checkContrastPlace(page, path)
    })
    test('the button for more contrast in the header of this manual does the same', () =>
      checkContrastInManual(page))
    for (const [name, path, group, width] of GROUPS)
      test(`${name}: the focus ring after an arrow key is the one after the Tab key`, async () => {
        await withRulesForSafari(page)
        await page.setViewportSize({ width, height: 800 })
        await page.goto(path)
        await untilReady(page)
        await checkRingAfterArrowKey(page, group)
      })
    test('the name of a symbol shows after an arrow key, too', () =>
      checkNameAfterArrowKey(page, '/muster/termine'))
    test('the switch is missing on paper, in contrast themes and without JavaScript', () =>
      checkMissingSwitch(page, '/termine'))
    for (const { name, path, column, isTopDark } of LOOKS) {
      test(`an app with ${name} shows areas, account and switch once, and every control answers`, async () => {
        await checkAppOrder(page, path)
        await checkTop(page, path, APP_FOLDABLE, APP_ALWAYS)
      })
      test(`in an app with ${name} the column stays in view in high windows, with its focus rings whole`, async () => {
        await checkColumnInView(page, path, column)
        await checkRingsInColumn(page, path, column)
      })
      test(`„Menü“ of an app with ${name} stays in its place, beside a short name`, async () => {
        await checkMenuTitle(page, path)
        await checkNameBesideMenu(page, path)
      })
      test(`the word „Organisation“ of an app with ${name} shows at every width, or nowhere`, () =>
        checkLabelOfOrganisation(page, path))
      test(`signet and switch of an app with ${name} fit their surface`, async () => {
        await checkLogos(page, path, { top: 'logo', isTopDark })
        await checkSwitchOnBar(page, path)
      })
    }
    test('the column of an app shrinks to its symbols, and nothing else moves', async () => {
      for (const { path, column } of SHRINKING) {
        await checkColumnButton(page, path)
        await checkRingsInColumn(page, path, column, 'symbols')
      }
    })
    test('the column has no button where it holds more than areas, in a narrow window and on paper', () =>
      checkWithoutButton(page))
    test('the browser remembers a shrunk column and shows it before the scripts of the app run', () =>
      checkColumnMemory(page, LOOKS[0].path, `${LOOKS[0].path}/website`))
    test('one press changes the column once, also a double click and a held Enter key', () =>
      checkColumnPresses(page, LOOKS[0].path))
    test('whoever reads in an app keeps the line while the column changes', () =>
      checkPlaceBesideColumn(page, LOOKS[0].path))
    test('a sign beside each symbol of a shrunk column names its area', () =>
      checkColumnSigns(page, LOOKS[0].path))
    test('a dot takes the place of a number, and symbols answer a pointer, in every mode', async () => {
      await checkColumnDot(page, LOOKS[0].path)
      await checkColumnPointer(page, LOOKS[0].path)
      // No test can show a contrast theme in the engine of Safari.
      if (engine !== webkit) await checkColumnRing(page, LOOKS[0].path)
    })
    test('long names and text spacing break neither a word nor the row of the controls of an app', () =>
      checkLongNames(page, LOOKS[0].path))
    test('switch and button at the end of one column show in a low window of a laptop', () =>
      checkEndOfColumn(page, '/pruefbuch-in-einer-spalte'))
    test('a small app shows areas, account and switch once, and every control answers', () =>
      checkTop(page, SMALL_APP, SMALL_APP_FOLDABLE, SMALL_APP_ALWAYS))
    test('„Menü“ of a small app stays in its place, beside a short name', async () => {
      await checkMenuTitle(page, SMALL_APP)
      await checkNameBesideMenu(page, SMALL_APP)
    })
    test('signet and switch of a small app fit their surface', async () => {
      await checkLogos(page, SMALL_APP, { top: 'logo' })
      await checkSwitchOnBar(page, SMALL_APP)
    })
    test('an app shows account and switch once on a page without organisation, too', () =>
      checkTop(page, WITHOUT_TENANT, WITHOUT_TENANT_FOLDABLE, ['header .app-name']))
    test('the last line of an app stands at the lower edge of the window', async () => {
      await checkEndOfShortPage(page, '/pruefbuch/abmelden')
      await checkEndOfShortPage(page, `${SMALL_APP}/abmelden`)
    })
    test('a click on the picture of an entry follows its link', () => checkPictureClicks(page))
    test('a small picture stands beside the words of an entry where these have room, else above them', () =>
      checkPicturePlace(page))
    test('no focus ring in a list covers a letter around its link', () => checkRings(page))
    test('the day of an event stands before its title in a wide list and above it in a narrow one', () =>
      checkDates(page))
    test('the picture of a Card fills it, and the facts of a row stand on one line', () =>
      checkCardsWithPicture(page))
    test('paper shows picture and sentence of every entry', () => checkListsOnPaper(page))
    test('the pairs of a Description List keep their order in every number of columns', () =>
      checkPairs(page))
    test('the eye shows and hides a password, once for each press, and the caret stays', () =>
      checkEye(page))
    test('each rule of a password gets its check mark, and screen readers hear after a pause what is missing', () =>
      checkPasswordRules(page))
    test('a letter that a system refuses stands in a rule and brings a line at once, which does not name it', () =>
      checkPasswordLetters(page))
    test('a suggested password is five words, shown in the field and in a sentence', () =>
      checkSuggestion(page))
    test('a password that a suggestion has replaced comes back, step by step', () =>
      checkReplacedPassword(page))
    test('a double click on „Passwort vorschlagen“ does not undo itself', () =>
      checkDoubleClick(page))
    test('what appears below a Password Field comes into view, and the field stays there', () =>
      checkSentencesInView(page))
    test('the sign with the name of the eye stands beside it, and covers no button', () =>
      checkSignOfEye(page))
    test('whoever leaves the page finds the password hidden, and gone once it was sent', () =>
      checkLeavingPassword(page))
    test('two Password Fields on one page do not disturb each other', () => checkTwoPasswords(page))
    test('the script of a Password Field moves nothing when it arrives late', () =>
      checkLatePassword(page))
    test('the eye is a target of 44 px inside the field and never over its letters', async () => {
      for (let index = 0; index < ROOMS; index++) await checkRoomOfEye(page, index)
    })
    test('the gaps of a code come and go with the digits behind them', () => checkTypedCode(page))
    test('every way of writing a code stays until somebody leaves the field', () =>
      checkOwnGaps(page))
    test('whoever corrects a digit of a code goes on at the same place', () =>
      checkCorrectedCode(page))
    test('a pasted code stands in its groups at once', () => checkPastedCode(page))
    test('a code that a program or the server writes stands in its groups, too', () =>
      checkFilledInCode(page))
    test('the code of a QR code comes into the field and out of the address', () =>
      checkScannedCode(page))
    test('the whole code is in view in one line, in digits of one width', async () => {
      for (let index = 0; index < ROOMS_OF_CODE; index++) await checkRoomOfCode(page, index)
    })
    if (engine === firefox)
      test('a field for numbers hands on nothing of a code with gaps, as the page says', async () => {
        await openWithStyles(page, '<input id="code" type="number">')
        await page.locator('#code').pressSequentially('4821 7390 1156')
        expect(await page.locator('#code').evaluate((input: HTMLInputElement) => input.value)).toBe(
          '',
        )
      })
    test('a sign for the steps of a form has the look for which its line has room, and no name is missing', () =>
      checkLooks(page))
    test('each name of a step stands there in a form, also when somebody enlarges the page a little', () =>
      checkZooms(page))
    test('every name of a step stays inside its own piece', () => checkNames(page))
    test('the parts, circles and arrows of steps end at their places, also from right to left', () =>
      checkPieces(page))
    test('the line between two circles reaches both, in lines of every width and at every scaling', () =>
      checkJoints(page))
    test('the line between two empty arrows is equally strong in lines of every width', () =>
      checkSharedLines(page))
    test('circles with names share the whole line, so that a name on a phone stands below its own', () =>
      checkCirclesAboveNames(page))
    test('numbers, check marks and names of steps stand in the middle of their piece', () =>
      checkMiddle(page))
    test('the frame of the open arrow has one color, and the letters of a name keep clear of it', () =>
      checkFrameOfOpenArrow(page))
    test('a name in an arrow carries the color of its piece, and nobody sees that', () =>
      checkColorBehindNames(page))
    test('the lines of an empty arrow are as strong as those of the bar, at every scaling', () =>
      checkLineStrength(page))
    test('a picture of a phone keeps its thin lines at half size', () => checkThinLines(page))
    test('a picture that is drawn larger or smaller has the measures that it has in Chromium', ({
      playwright,
      baseURL,
    }) => checkZoomedPictures(page, playwright, baseURL))
    test('somebody gets through a form in steps, there and back', () => checkWayThroughForm(page))
    test('a page that comes back with errors stands at its top, with the focus on its Error Summary', () =>
      checkPagesWithErrors(page))
    test('an Error Summary that is higher than the window shows its beginning', () =>
      checkHighErrorSummary(page))
    test('a long address in a text area leaves the page as wide as the window', () =>
      checkLongAddress(page))
    test('„Zurück“ stands before „Weiter“, and both right below the answer', () =>
      checkStepButtons(page))
    test('every page of a form ends with the same note about help', () => checkHelp(page))
    test('whole pages keep their looks and their scripts on a website with a strict security policy', () =>
      checkStrictPolicy(page, ['/termine', '/mitglied-werden', SMALL_APP, WITH_ERROR]))
    for (const path of ['/beitraege/overlay-tools', ...LOOKS.map((look) => look.path), SMALL_APP])
      test(`people keep their place on ${path} when something above them gets higher`, () =>
        checkHeldPlace(page, path))
    // Safari loses the place of whoever reads on every page whose window changes its width.
    if (engine.name() === 'firefox')
      for (const path of ['/beitraege/overlay-tools', ...LOOKS.map((look) => look.path), SMALL_APP])
        test(`people keep their place on ${path} when the window changes its width`, () =>
          checkPlaceInText(page, path))
  })
}
