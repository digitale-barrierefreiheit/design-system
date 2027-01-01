/**
 * Names of tokens in the manual: every custom property `--dbf-…` that a page names exists in the
 * CSS package, in the generated tokens or in the manual's own theme, or the package reads it with a
 * fallback, because a script of the page sets it (`--dbf-list-room`), and every token of the apps
 * (`DbfTokens.Sizes.targetAndroid`) exists in the generated outputs for Compose and SwiftUI. So
 * no page sends a reader to a token that is not there.
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/** Reads a file of the repository. */
const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

/** The files below a folder of the repository that end in one of the suffixes, without build output. */
function files(folder: string, ...suffixes: string[]): string[] {
  return readdirSync(new URL(`../../${folder}`, import.meta.url), { recursive: true, encoding: 'utf8' })
    .filter((name) => suffixes.some((suffix) => name.endsWith(suffix)))
    .filter((name) => !name.split(/[\\/]/).some((part) => ['dist', 'cache', 'node_modules'].includes(part)))
    .map((name) => join(folder, name))
}

/** A whole custom property of the system: a name that ends where a following hyphen cannot extend it. */
const CUSTOM_PROPERTY = /--dbf-[a-z0-9-]*[a-z0-9](?![a-z0-9-])/g

/** A token of the apps: the objects of `DbfTokens`, then the member. */
const APP_TOKEN = /DbfTokens((?:\.[A-Z][A-Za-z0-9]*)+)\.([a-z][A-Za-z0-9]*)/g

/** The pages of the manual with their text, also without tags: swatches split a name into spans. */
const PAGES = files('docs', '.md').map((page) => {
  const text = read(page)
  return { page, text, plain: text.replaceAll(/<[^>]+>/g, '') }
})

/** Every custom property that the CSS package, the generated tokens or the manual's theme declares, and those
    that their styles take from a script or from the HTML: they read them with a fallback. */
const DECLARED = new Set([
  ...[...files('packages', '.css'), ...files('docs/.vitepress/theme', '.css', '.vue', '.ts')].flatMap((file) =>
    [...read(file).matchAll(/(--dbf-[a-z0-9-]*[a-z0-9])\s*:/g)].map(([, name]) => name),
  ),
  ...[...files('packages/css', '.css'), ...files('docs/.vitepress/theme', '.css')].flatMap((file) =>
    [...read(file).matchAll(/var\((--dbf-[a-z0-9-]*[a-z0-9])\s*,/g)].map(([, name]) => name),
  ),
])

/** The text between the braces of the first block that the pattern opens; the pattern ends with `{`. */
function block(source: string, opening: RegExp): string | undefined {
  const match = opening.exec(source)
  if (!match) return undefined
  let depth = 0
  for (let index = match.index + match[0].length - 1; index < source.length; index++) {
    if (source[index] === '{') depth++
    else if (source[index] === '}' && --depth === 0) return source.slice(match.index + match[0].length, index)
  }
  return undefined
}

/** How each platform opens an object of tokens and declares a member. */
const PLATFORMS = [
  {
    name: 'Compose',
    file: 'packages/tokens/compose/DbfTokens.kt',
    object: (name: string) => new RegExp(`\\bobject ${name}\\s*\\{`),
    member: (name: string) => new RegExp(`\\bval ${name}\\b`),
  },
  {
    name: 'SwiftUI',
    file: 'packages/tokens/swift/DbfTokens.swift',
    object: (name: string) => new RegExp(`\\b(?:enum|struct) ${name}\\s*\\{`),
    member: (name: string) => new RegExp(`\\bstatic (?:let|var) ${name}\\b`),
  },
]

describe('names of tokens in the manual', () => {
  it('every custom property that a page names is declared', () => {
    const named = PAGES.flatMap(({ page, text, plain }) =>
      [...new Set([...text.matchAll(CUSTOM_PROPERTY), ...plain.matchAll(CUSTOM_PROPERTY)].map(([name]) => name))].map(
        (name) => ({ page, name }),
      ),
    )
    expect(named.length, 'the pages name custom properties').toBeGreaterThan(50)
    expect(named.filter(({ name }) => !DECLARED.has(name))).toEqual([])
  })

  it.each(PLATFORMS.map((platform) => [platform.name, platform] as const))(
    'every token of the apps that a page names exists for %s',
    (_, platform) => {
      const source = read(platform.file)
      const named = PAGES.flatMap(({ page, plain }) =>
        [...plain.matchAll(APP_TOKEN)].map(([token, objects, member]) => ({ page, token, objects, member })),
      )
      expect(named.length, 'the pages name tokens of the apps').toBeGreaterThan(5)
      const missing = named.filter(({ objects, member }) => {
        let body = block(source, platform.object('DbfTokens'))
        for (const object of objects.slice(1).split('.')) body = body && block(body, platform.object(object))
        return !body || !platform.member(member).test(body)
      })
      expect(missing.map(({ page, token }) => `${page}: ${token}`)).toEqual([])
    },
  )
})
