/**
 * What screen readers hear of a change comes a moment after it, in every script that the pages print and in every
 * example (said-later.ts). The engines of Firefox and Safari repeat this (engines.e2e.spec.ts).
 *
 * @module
 */
import { test } from '@playwright/test'
import { checkSaidLater, PLACES } from './said-later'

for (const [what, place] of Object.entries(PLACES))
  test(`screen readers hear a moment after the change ${what}`, ({ page }) =>
    checkSaidLater(page, place))
