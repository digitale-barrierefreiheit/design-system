/**
 * The modules that run the printed scripts of pages in the manual and in its tests (docs/.vitepress/page-scripts.ts).
 *
 * @module
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { toModule } from '../../docs/.vitepress/page-scripts'

const VITEPRESS = new URL('../../docs/.vitepress/', import.meta.url)

/** Loads the module that the plugin makes out of scripts. */
const load = async (scripts: string[]) => {
  const code = encodeURIComponent(toModule(scripts))
  const { default: run } = await import(/* @vite-ignore */ `data:text/javascript,${code}`)
  return run as () => Record<string, (...words: string[]) => unknown>
}

it('runs the scripts in their order and returns every function that they declare', async () => {
  const run = await load([
    "const words = []\nfunction say(word) {\n  words.push(word)\n}\nsay('one')",
    "async function hear() {\n  return words.join(' ')\n}\nsay('two')\nif (words) {\n  function inner() {}\n}",
  ])
  const functions = run()
  expect(Object.keys(functions)).toEqual(['say', 'hear'])
  functions.say('three')
  expect(await functions.hear()).toBe('one two three')
  // Whoever runs them a second time begins anew.
  expect(await run().hear()).toBe('one two')
})

it('puts everything that the scripts import above the function that runs them', async () => {
  const scripts = [
    "// Two lines\nimport { join } from 'node:path'\nimport {\n  posix,\n  sep,\n} from 'node:path'\n\nfunction both() {\n  return join('a', posix.sep === sep ? 'b' : 'c')\n}",
    "import { basename } from 'node:path'\nfunction last(path) {\n  return basename(path)\n}",
  ]
  const { both, last } = (await load(scripts))()
  expect(both()).toBe('a/b')
  expect(last('a/b')).toBe('b')
  expect(toModule(scripts).split('export default')[1]).not.toContain('import')
})

it('finds a script on every page that the manual names', () => {
  const files = readdirSync(new URL('theme/', VITEPRESS), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(ts|vue)$/.test(file))
    .map((file) => readFileSync(new URL(`theme/${file}`, VITEPRESS), 'utf8'))
  const names = files.flatMap((code) =>
    [...code.matchAll(/^(?!\s*\*).*'page-scripts:([^']+)'/gm)].flatMap(([, pages]) =>
      pages.split(','),
    ),
  )
  expect(names).toContain('disclosure')
  for (const name of new Set(names)) {
    const page = new URL(`../komponenten/${name}.md`, VITEPRESS)
    expect(existsSync(page), name).toBe(true)
    expect(readFileSync(page, 'utf8'), name).toMatch(/^```js$/m)
  }
})
