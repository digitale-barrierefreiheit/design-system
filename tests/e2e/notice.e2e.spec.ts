/**
 * Notices that appear while people use a page (docs/komponenten/notice.md, D-081): after an action they
 * come into view with the script that the page prints, together with the button or the field that has
 * started it, clear of a bar that stays at the edge of the window, and never when people have already gone
 * on to something else. Keys that move nothing and zooming are no such thing. A notice whose own button
 * starts the next attempt shows its new title, also in a window lower than the notice; when the attempt
 * succeeds, the focus goes back to where people were before, and the next notice comes into view with it.
 *
 * @module
 */
import { test } from '@playwright/test'
import { checkNoticeIntoView, checkRetriedNotice, checkReturnedFocus } from './notice-into-view'

test('the script of the page brings a notice into view after an action, and leaves the page alone when people have gone on', ({
  page,
}) => checkNoticeIntoView(page))

test('a notice whose own button starts the next attempt shows its new title, also in a window lower than the notice', ({
  page,
}) => checkRetriedNotice(page))

test('when the button in a notice has succeeded, the focus goes back and the next notice comes into view', ({
  page,
}) => checkReturnedFocus(page))
