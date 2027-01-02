/**
 * What axe-core finds on a page, for every test that asks it for more than one rule.
 *
 * Its builder for Playwright drops what it has been told with every further call: `.withTags(…).options(…)` had lost the
 * tags and with them the rule about the size of targets (2.5.8), and `.disableRules(…)` the contrasts of level AAA. So one
 * object holds all options here.
 *
 * @module
 */
import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'

/** The rules for level A and AA of WCAG 2.2, and what axe-core calls best practices. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

/**
 * Takes the lines away that a box that scrolls draws at its edges, such as that around a table: they are gradients, and
 * axe-core gives no verdict on words anywhere above a gradient.
 *
 * @param page - An open page.
 * @returns Puts them back.
 */
export async function takeScrollEdgesAway(page: Page): Promise<() => Promise<void>> {
  const boxes = await page.evaluateHandle(() =>
    [...document.querySelectorAll<HTMLElement>('body *')].filter((element) =>
      getComputedStyle(element).backgroundAttachment.includes('local'),
    ),
  )
  const draw = (image: string) =>
    boxes.evaluate(
      (list, value) =>
        list.forEach((box) => box.style.setProperty('background-image', value, 'important')),
      image,
    )
  await draw('none')
  return () => draw('')
}

/**
 * Lets axe-core look at a page, with the contrasts of level AAA as well.
 *
 * @param page - An open page.
 * @param where - Only `part` of it, by a selector, and `without` rules that say nothing there, such as those about a whole
 *   page where a test shows a piece of one.
 * @returns Each rule that something fails, with the elements.
 */
export async function axeViolations(
  page: Page,
  { part, without = [] }: { part?: string; without?: string[] } = {},
): Promise<string[]> {
  const axe = new AxeBuilder({ page }).options({
    runOnly: { type: 'tag', values: TAGS },
    rules: Object.fromEntries([
      ['color-contrast-enhanced', { enabled: true }],
      ...without.map((rule) => [rule, { enabled: false }]),
    ]),
  })
  if (part) axe.include(part)
  const putEdgesBack = await takeScrollEdgesAway(page)
  const { violations } = await axe.analyze()
  await putEdgesBack()
  return violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`,
  )
}
