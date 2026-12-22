/**
 * What assistive technology receives for an element, read from the browser's accessibility tree
 * (Chrome DevTools Protocol) and never inferred from the code, for the tests of components.
 *
 * @module
 */
import type { Page } from '@playwright/test'

/** An element as assistive technology gets it. */
export type AccessibleElement = {
  role: string
  /** Name and description with single spaces. */
  name: string
  description: string
  /** The value of a field: what is written in it or chosen from it. */
  value: string
  /** A state or property such as `checked`, `disabled` or `expanded`; „false“ where the browser names none. */
  state: (name: string) => string
}

type AXValue = { value?: unknown }
type AXNode = {
  role?: AXValue
  name?: AXValue
  description?: AXValue
  value?: AXValue
  properties?: { name: string; value?: AXValue }[]
}

/**
 * Reads the accessibility tree for every element that a selector finds.
 *
 * @param page - The page to read (Chromium).
 * @param selector - A CSS selector.
 * @returns One entry per element, in the order of the document.
 */
export async function accessibleElements(
  page: Page,
  selector: string,
): Promise<AccessibleElement[]> {
  const count = await page.locator(selector).count()
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('DOM.enable')
  await cdp.send('Accessibility.enable')
  const elements: AccessibleElement[] = []
  for (let index = 0; index < count; index++) {
    const { result } = await cdp.send('Runtime.evaluate', {
      expression: `document.querySelectorAll(${JSON.stringify(selector)})[${index}]`,
    })
    const { node } = await cdp.send('DOM.describeNode', { objectId: result.objectId })
    const { nodes } = await cdp.send('Accessibility.getPartialAXTree', {
      backendNodeId: node.backendNodeId,
      fetchRelatives: false,
    })
    const ax = (nodes as AXNode[])[0]
    const text = (value: AXValue | undefined) =>
      String(value?.value ?? '')
        .replace(/\s+/g, ' ')
        .trim()
    elements.push({
      role: text(ax.role),
      name: text(ax.name),
      description: text(ax.description),
      value: text(ax.value),
      state: (name) =>
        String(ax.properties?.find((entry) => entry.name === name)?.value?.value ?? 'false'),
    })
  }
  await cdp.detach()
  return elements
}
