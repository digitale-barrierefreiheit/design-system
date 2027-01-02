/**
 * The scripts that the pages of components print for websites without Vue, for the examples on the same pages: what
 * people try there runs the very scripts that they read below it, so neither can do something that the other does not.
 *
 * ```ts
 * import run from 'page-scripts:toggle-button,popover,toolbar'
 * import samples from 'page-html:rich-text-editor'
 * ```
 *
 * The first gives a function that runs the scripts of these pages of docs/komponenten/, in this order, and returns all
 * functions that they declare, as another script of the same website could call them. The examples run it with
 * `usePageScripts()` (theme/run-page-scripts.ts). The second gives the samples in HTML, for an example that shows them
 * as they are written.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

/** The address of such a module, once Vite has found it: what it gives, and of which pages. */
const ADDRESS = /^\0page-(scripts|html):(.+)$/

/** Folder of the pages about components. */
const PAGES = fileURLToPath(new URL('../komponenten/', import.meta.url))

/** Folder of what these scripts import by a path of their own, such as `./password-words.js`. */
const IMPORTED = new URL('theme/', import.meta.url)

/**
 * Reads the samples in the Markdown of a page.
 *
 * @param page - The Markdown.
 * @param language - The language of the samples.
 * @returns Its code samples in this language, as they are written.
 */
export const readSamples = (page: string, language: 'js' | 'html') =>
  [...page.matchAll(/^```(\w+)\n([\s\S]*?)\n```$/gm)]
    .filter(([, name]) => name === language)
    .map(([, , sample]) => sample)

/**
 * Turns scripts into a module whose function runs all of them. What they import stands above it, because nothing can be
 * imported inside a function.
 *
 * @param scripts - The scripts, in the order in which they run.
 * @returns The code of the module.
 */
export function toModule(scripts: string[]): string {
  const imports: string[] = []
  const code = scripts
    .join('\n')
    .replaceAll(/^import\s[^']*'[^']+'\n/gm, (statement) => (imports.push(statement), ''))
  const names = [...code.matchAll(/^(?:async )?function (\w+)/gm)].map(([, name]) => name)
  return `${imports.join('')}export default function run() {\n${code}\nreturn { ${names.join(', ')} }\n}\n`
}

/**
 * Lets Vite find these modules, and build an example anew once a script on a page changes.
 *
 * @returns The plugin.
 */
export function pageScripts(): Plugin {
  return {
    name: 'dbf-page-scripts',
    resolveId(id, importer) {
      if (ADDRESS.test(`\0${id}`)) return `\0${id}`
      if (importer && ADDRESS.test(importer) && id.startsWith('./'))
        return fileURLToPath(new URL(`${id.slice(2, -3)}.ts`, IMPORTED))
    },
    load(id) {
      const [, kind, pages] = ADDRESS.exec(id) ?? []
      if (!pages) return
      const files = pages.split(',').map((page) => `${PAGES}${page}.md`)
      for (const file of files) this.addWatchFile(file)
      const read = (language: 'js' | 'html') =>
        files.flatMap((file) => readSamples(readFileSync(file, 'utf8'), language))
      return kind === 'html'
        ? `export default ${JSON.stringify(read('html'))}`
        : toModule(read('js'))
    },
  }
}
