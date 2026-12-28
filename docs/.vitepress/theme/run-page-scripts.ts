/**
 * Runs the scripts that the pages of components print (../page-scripts.ts) while an example shows. The manual changes
 * its pages without a reload, and on another page they would answer keys and clicks a second time, beside the components
 * of the library: so everything that they listen to ends together with the example.
 *
 * @module
 */
import { onBeforeUnmount, onMounted, shallowRef, type ShallowRef } from 'vue'

/** The functions that the scripts of these pages declare, by their names. */
export type PageFunctions = Record<string, (...values: any[]) => unknown>

/** A module that runs scripts of pages. */
type PageScripts = { default: () => PageFunctions }

/**
 * Runs scripts and ends everything that they listen to with a signal. They register their listeners while they run, as
 * on every website.
 */
function listenUntil(signal: AbortSignal, run: () => PageFunctions): PageFunctions {
  const { addEventListener } = EventTarget.prototype
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    const settings = typeof options === 'object' ? options : { capture: options }
    addEventListener.call(this, type, listener, { ...settings, signal })
  }
  try {
    return run()
  } finally {
    EventTarget.prototype.addEventListener = addEventListener
  }
}

/**
 * Runs the scripts of pages as soon as the HTML of an example is there, and as long as it is. The sign of a Tooltip,
 * which its script puts at the end of the page, goes with the example.
 *
 * @param load - Loads the module, such as `() => import('page-scripts:popover,toolbar')`.
 * @returns The functions of these scripts, once they run.
 */
export function usePageScripts(
  load: () => Promise<PageScripts>,
): ShallowRef<PageFunctions | undefined> {
  const functions = shallowRef<PageFunctions>()
  const end = new AbortController()
  onMounted(async () => {
    const { default: run } = await load()
    if (!end.signal.aborted) functions.value = listenUntil(end.signal, run)
  })
  onBeforeUnmount(() => {
    end.abort()
    // Also one that is still to come after its moment under the pointer.
    functions.value?.closeName?.()
    // The library has a sign too, which comes back by itself as soon as it names something.
    for (const sign of document.querySelectorAll('body > .tooltip')) sign.remove()
  })
  return functions
}
