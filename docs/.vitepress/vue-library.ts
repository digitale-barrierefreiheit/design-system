/**
 * The library of Vue components (`@digitale-barrierefreiheit/vue`, D-083), whose components the
 * manual shows in its examples. It is a project of its own in the folder `incl-vue` beside this
 * repository. The manual builds it from its sources: nobody has to install or build it first, and
 * what changes there shows here at once.
 *
 * @module
 */
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { UserConfig } from 'vite'

/** Name under which apps import the library. */
const NAME = '@digitale-barrierefreiheit/vue'

/** Folder of the library beside this repository. */
const FOLDER = fileURLToPath(new URL('../../../incl-vue/', import.meta.url))

/** Everything that apps can import from it. */
const ENTRY = `${FOLDER}src/index.ts`

/**
 * Lets Vite find the library. Vue comes from this repository alone: with a second copy, from the
 * dependencies of the library, its groups would not find what they share with their controls.
 *
 * @returns The part of Vite's configuration that belongs to the library.
 * @throws If the folder beside this repository is missing, with the command that gets it.
 */
export function vueLibrary(): UserConfig {
  if (!existsSync(ENTRY))
    throw new Error(
      `The examples of the manual need the library of Vue components in ${FOLDER}. Get it with:\n` +
        `git clone https://github.com/digitale-barrierefreiheit/incl-vue.git ${FOLDER}`,
    )
  return {
    resolve: { alias: { [NAME]: ENTRY }, dedupe: ['vue'] },
    server: { fs: { allow: [FOLDER] } },
  }
}
