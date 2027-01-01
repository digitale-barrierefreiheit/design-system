/**
 * Where a long word may break in the name of a link, a button or a heading (`.word-joint`): a soft hyphen that CSS
 * draws. Each engine breaks lines and draws such text in ways of its own.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import { farthestApart } from './contrast'

/** A heading of the manual with such a place, and the parts of its word. */
const HEADING = '#anzeigekomponenten'
const PARTS = ['Anzeige', 'komponenten']

/** Blocks around such a word, each of which evens out its lines by a rule of its own. */
const LONG_WORD = 'Barriere<span class="word-joint"></span>freiheit'
const BLOCKS = [
  `<p>Mehr dazu steht unter ${LONG_WORD} und auf anderen Seiten.</p>`,
  `<ul><li>Mehr dazu steht unter ${LONG_WORD} und auf anderen Seiten.</li></ul>`,
  `<h2>Was digitale ${LONG_WORD} für alle bedeutet</h2>`,
  `<h3 class="card-title">Was digitale ${LONG_WORD} für alle bedeutet</h3>`,
  `<ul class="collection collection-with-pictures"><li class="collection-item collection-item-large">
    <h3 class="collection-title">Was digitale ${LONG_WORD} für alle bedeutet</h3></li></ul>`,
]

/**
 * Compares a heading whose long word has a joint with the same heading without one, and with a soft hyphen as a
 * character. Where the word fits, nothing shows and nothing moves. Where it does not, it breaks at the joint, with a
 * hyphen, just as at the character. The text of the page stays one word.
 *
 * @param page - A page.
 */
export async function checkWordJoint(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/komponenten/')
  await page.evaluate(() => document.fonts.ready)
  const heading = page.locator(HEADING)
  expect(await heading.textContent()).toBe(PARTS.join(''))
  /** Takes a picture of the heading, with other text in the place of the joint if there is any. */
  const picture = async (inItsPlace?: string): Promise<Buffer> => {
    const html = await heading.innerHTML()
    if (inItsPlace !== undefined)
      await heading.evaluate((node, text) => {
        node.querySelector('.word-joint')!.replaceWith(text)
        node.normalize()
      }, inItsPlace)
    const shot = await heading.screenshot()
    await heading.evaluate((node, before) => (node.innerHTML = before), html)
    return shot
  }
  const apart = async (inItsPlace: string): Promise<number> =>
    farthestApart(page, await picture(), await picture(inItsPlace))
  /** Reads the words of each line. */
  const lines = (): Promise<string[]> =>
    heading.evaluate((node) => {
      const found: { top: number; text: string }[] = []
      const texts = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
      while (texts.nextNode()) {
        const text = texts.currentNode as Text
        for (let index = 0; index < text.length; index++) {
          const range = document.createRange()
          range.setStart(text, index)
          range.setEnd(text, index + 1)
          const { top } = range.getBoundingClientRect()
          if (!found.length || Math.abs(found.at(-1)!.top - top) > 10) found.push({ top, text: '' })
          found.at(-1)!.text += text.data[index]
        }
      }
      return found.map(({ text }) => text)
    })

  expect(await lines(), 'where the word fits').toEqual([PARTS.join('')])
  expect(await apart(''), 'where the word fits').toBe(0)

  await heading.evaluate((node: HTMLElement) => (node.style.inlineSize = '12rem'))
  expect(await lines(), 'where the word does not fit').toEqual(PARTS)
  expect(await apart('\u00ad'), 'where the word does not fit').toBe(0)
  // Without either, the word breaks between any two letters.
  expect(await apart(''), 'without a place to break').toBeGreaterThan(100)

  await heading.evaluate((node: HTMLElement) => node.style.removeProperty('inline-size'))
  await checkHyphenAtEveryWidth(page)
}

/**
 * Chromium breaks a word at its joint without the hyphen where it evens out the lines of the block around it, at a
 * width of about one in four. The engine of Safari does not tell how wide the hyphen is, so nothing is checked there.
 */
async function checkHyphenAtEveryWidth(page: Page): Promise<void> {
  const found = await page.evaluate(async (blocks) => {
    if (navigator.vendor.startsWith('Apple')) return []
    const host = document.createElement('div')
    document.querySelector('main')!.append(host)
    const results: { block: string; broken: number; withoutHyphen: number[] }[] = []
    for (const block of blocks) {
      host.innerHTML = block
      await document.fonts.ready
      const joint = host.querySelector('.word-joint')!
      const part = document.createElement('span')
      part.style.cssText = 'position: absolute; white-space: nowrap'
      part.textContent = 'Barriere-'
      joint.parentElement!.append(part)
      const least = part.getBoundingClientRect().width
      part.remove()
      const letter = (node: ChildNode, index: number): DOMRect => {
        const range = document.createRange()
        range.setStart(node, index)
        range.setEnd(node, index + 1)
        return range.getBoundingClientRect()
      }
      const result = { block, broken: 0, withoutHyphen: [] as number[] }
      for (let width = Math.ceil(least) + 40; width < 760; width += 4) {
        host.style.inlineSize = `${width}px`
        const before = letter(
          joint.previousSibling!,
          joint.previousSibling!.textContent!.length - 1,
        )
        if (Math.abs(letter(joint.nextSibling!, 0).top - before.top) < 5) continue
        result.broken++
        if (joint.getBoundingClientRect().width < 1) result.withoutHyphen.push(width)
      }
      results.push(result)
    }
    host.remove()
    return results
  }, BLOCKS)
  for (const { block, broken, withoutHyphen } of found) {
    expect(broken, `widths at which the word breaks at its joint: ${block}`).toBeGreaterThan(5)
    expect(withoutHyphen, `widths at which its hyphen is missing: ${block}`).toEqual([])
  }
}

/** A heading of the manual in which other words stand beside the long one. */
const SENTENCE = { path: '/marke/sprache', id: '#uber-einschrankungen-sprechen' }

/**
 * Compares a heading of several words in the windows of phones with the same heading whose joint is a soft hyphen as a
 * character. Chromium broke balanced lines at the joint, without a hyphen: „Über Ein“ stood alone in the first line.
 *
 * @param page - A page.
 */
export async function checkWordJointInSentence(page: Page): Promise<void> {
  await page.goto(SENTENCE.path)
  await page.evaluate(() => document.fonts.ready)
  const heading = page.locator(SENTENCE.id)
  const html = await heading.innerHTML()
  /** Takes a picture of the heading, as it is or with a character in the place of its joint. */
  const picture = async (character?: string): Promise<Buffer> => {
    await heading.evaluate(
      (node, { html, character }) => {
        node.innerHTML = html
        if (character === undefined) return
        node.querySelector('.word-joint')!.replaceWith(character)
        node.normalize()
      },
      { html, character },
    )
    return heading.screenshot()
  }
  let broken = 0
  for (const width of [480, 440, 412, 390, 375, 360, 340, 320]) {
    await page.setViewportSize({ width, height: 800 })
    const lines = await picture()
    expect(await farthestApart(page, lines, await picture('\u00ad')), `${width} px wide`).toBe(0)
    if ((await farthestApart(page, lines, await picture(''))) > 0) broken++
  }
  expect(broken, 'windows in which the word breaks at its joint').toBeGreaterThan(0)
}
