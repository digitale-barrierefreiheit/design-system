/**
 * Words that a browser breaks in the middle, because they are wider than their line: German allows a break only
 * between two parts of a word, after a hyphen or at a soft hyphen (D-017). For the pages of the manual and for the
 * sample pages.
 *
 * @module
 */
import type { Page } from '@playwright/test'

/**
 * Lists the words that break in the middle on the page, and those that break at a joint (`.word-joint`) without the
 * hyphen that CSS draws there, which the engine of Safari alone does not tell.
 *
 * @param page - The page.
 * @param selector - The elements whose words count.
 * @returns The broken words.
 */
export function brokenWords(page: Page, selector: string): Promise<string[]> {
  return page.evaluate((selector) => {
    const found: string[] = []
    for (const element of document.querySelectorAll(selector)) {
      for (const joint of element.querySelectorAll('.word-joint')) {
        if (navigator.vendor.startsWith('Apple') || joint.getBoundingClientRect().width >= 1)
          continue
        const [before, after] = [joint.previousSibling, joint.nextSibling].map((node, index) => {
          const range = document.createRange()
          range.selectNodeContents(node!)
          const rects = [...range.getClientRects()].filter((rect) => rect.width > 0)
          return index ? rects[0] : rects.at(-1)
        })
        if (before && after && Math.abs(before.top - after.top) > 5)
          found.push(`${joint.parentElement!.textContent!.trim()} (without its hyphen)`)
      }
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? ''
        // Parts between spaces, hyphens, dashes, slashes and soft hyphens: each must stay on one line. Neighbouring
        // letters are compared, because a part after a soft hyphen also reports the hyphen that
        // the browser draws at the end of the line before.
        const boxes = (index: number) => {
          const range = document.createRange()
          range.setStart(node!, index)
          range.setEnd(node!, index + 1)
          return [...range.getClientRects()].filter((rect) => rect.width > 0)
        }
        const part = /[^\s\u00ad/–-]+/g
        for (let match = part.exec(text); match; match = part.exec(text)) {
          for (let index = match.index + 1; index < match.index + match[0].length; index++) {
            const before = boxes(index - 1).at(-1)
            const after = boxes(index).at(0)
            if (before && after && Math.round(before.top) !== Math.round(after.top)) {
              found.push(match[0])
              break
            }
          }
        }
      }
    }
    return found
  }, selector)
}
