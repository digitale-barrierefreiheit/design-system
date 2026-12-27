/**
 * The scripts that the pages print for websites without Vue, in one file for the browser, as a program such as Vite makes
 * it for a website: for tests of scripts that import something, such as that of the Rich Text Editor, and of all of them
 * together.
 *
 * @module
 */
import { build } from 'vite'
import { pageScripts } from '../../docs/.vitepress/page-scripts'

/** What has been bundled already in this process: nothing but the pages decides what comes out. */
const bundles = new Map<string, Promise<string>>()

/**
 * Bundles the scripts of these pages in this order, and runs them where the result stands. A test can call every
 * function that they declare.
 *
 * @param pages - Names of pages below docs/komponenten/, without `.md`, or their paths from there.
 * @returns A classic script, to stand below what it works with, or in a `<script defer>`.
 */
export function bundled(...pages: string[]): Promise<string> {
  const key = pages.join(',')
  const known = bundles.get(key)
  if (known) return known
  const bundle = build({
    configFile: false,
    logLevel: 'error',
    plugins: [
      pageScripts(),
      {
        name: 'entry-of-a-test',
        resolveId: (id) => (id === 'entry-of-a-test' ? '\0entry-of-a-test' : undefined),
        load: (id) =>
          id === '\0entry-of-a-test'
            ? `import run from 'page-scripts:${key}'\nObject.assign(globalThis, run())`
            : undefined,
      },
    ],
    build: {
      write: false,
      rolldownOptions: { input: 'entry-of-a-test', output: { format: 'iife' } },
    },
  }).then((result) => {
    const [{ output }] = [result].flat() as { output: { code?: string }[] }[]
    return output[0].code!
  })
  bundles.set(key, bundle)
  return bundle
}
