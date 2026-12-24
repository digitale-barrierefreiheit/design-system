/**
 * The CSS package (packages/css) as other projects get it, such as the library of Vue components
 * (D-083): it holds everything that it needs. Inside this repository a path to a folder beside the
 * package works, and so it does through a link to the working tree; a packed version has no folder
 * beside it. On 2026-12-22 the tokens lay outside, and a packed version would have lost every color;
 * and git left the ring of the logo out, so that a fresh checkout had none.
 *
 * @module
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { build } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const root = fileURLToPath(new URL('../../', import.meta.url))
const source = join(root, 'packages', 'css')
const { name } = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8')) as { name: string }

/** What the browser finds of a build: one style sheet and its files. */
interface Built {
  css: string
  files: string[]
}

/**
 * Builds a page that uses the package as its readme says, in a project without a link to this repository.
 * Its own style sheet applies a rule of the package, as the page of the Navigation tells people to do for a
 * column that stays beside the text.
 */
async function buildWith(project: string): Promise<Built> {
  const own = '@layer components {\n  .navigation:has(+ main) {\n    @apply lg:navigation-beside;\n  }\n}\n'
  writeFileSync(join(project, 'main.css'), `@import 'tailwindcss';\n@import '${name}';\n${own}`)
  writeFileSync(join(project, 'index.html'), '<!doctype html><link rel="stylesheet" href="/main.css"><p class="lead">Text</p>')
  await build({ root: project, configFile: false, logLevel: 'error', plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } })
  const files = readdirSync(join(project, 'dist', 'assets'))
  const sheet = files.find((file) => file.endsWith('.css'))!
  return { css: readFileSync(join(project, 'dist', 'assets', sheet), 'utf8'), files }
}

describe('the CSS package', () => {
  let folder = ''
  let packed = ''
  beforeAll(() => {
    folder = mkdtempSync(join(tmpdir(), 'dbf-css-'))
    const [{ filename }] = JSON.parse(
      execFileSync('npm', ['pack', '--json', '--offline', '--pack-destination', folder], { cwd: source, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }),
    ) as [{ filename: string }]
    packed = join(folder, 'node_modules', name)
    mkdirSync(packed, { recursive: true })
    execFileSync('tar', ['-xzf', join(folder, filename), '-C', packed, '--strip-components=1'])
    symlinkSync(join(root, 'node_modules', 'tailwindcss'), join(folder, 'node_modules', 'tailwindcss'))
  }, 30_000)
  afterAll(() => rmSync(folder, { recursive: true, force: true }))

  it('imports and shows only files that it holds itself', () => {
    const sheets = readdirSync(packed, { recursive: true, encoding: 'utf8' }).filter((path) => path.endsWith('.css'))
    expect(sheets.length).toBeGreaterThan(10)
    let checked = 0
    for (const sheet of sheets) {
      const css = readFileSync(join(packed, sheet), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
      for (const [, , path] of css.matchAll(/(@import|@reference|url\()\s*['"]?(\.{1,2}\/[^'")]+)/g)) {
        const target = resolve(packed, dirname(sheet), path)
        expect(relative(packed, target), `${sheet}: ${path}`).not.toMatch(/^\.\./)
        expect(existsSync(target), `${sheet}: ${path} is part of the package`).toBe(true)
        checked += 1
      }
    }
    expect(checked).toBeGreaterThan(15)
  })

  it('is complete in a fresh checkout: git leaves none of its files out', () => {
    const known = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: source, encoding: 'utf8' }).trim().split('\n')
    const files = readdirSync(packed, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(packed, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    expect(files.length).toBeGreaterThan(20)
    expect(files.filter((file) => !known.includes(file))).toEqual([])
  })

  it('holds the ring of the logo unchanged and no other motif, because others may pass on this one only (D-063)', () => {
    const ring = 'ring-outer.svg'
    expect(readdirSync(join(packed, 'motifs'))).toEqual([ring])
    expect(readFileSync(join(packed, 'motifs', ring), 'utf8')).toBe(readFileSync(join(root, 'brand', 'motifs', ring), 'utf8'))
    expect(readFileSync(join(packed, 'LICENSE.md'), 'utf8')).toContain(`motifs/${ring}`)
  })

  it('names its licence and brings the texts of all others', () => {
    const files = readdirSync(packed, { recursive: true, encoding: 'utf8' })
    const licence = readFileSync(join(packed, 'LICENSE.md'), 'utf8')
    const mit = readFileSync(join(root, 'LICENSE'), 'utf8')
    expect(licence).toContain(mit.slice(mit.indexOf('Permission is hereby granted')).trim())
    for (const [path] of licence.matchAll(/(?<=`)[\w./-]+\.txt(?=`)/g)) expect(files, path).toContain(path)
    // Every typeface has the text of its licence beside it.
    for (const font of files.filter((path) => path.endsWith('.woff2'))) {
      expect(files, font).toContain(join(dirname(font), 'LICENSE.txt'))
    }
    // Facit never leaves the computers that hold its licence (D-058).
    expect(files.filter((path) => /facit/i.test(path))).toEqual([])
  })

  it('builds in a project of its own, with its tokens, classes, symbols and typefaces', async () => {
    const { css, files } = await buildWith(folder)
    for (const part of ['--dbf-color-role-text:', '.switch-control', '.icon-sign-language', '.field-checkbox', 'clip-path:polygon(', '@font-face']) {
      expect(css, part).toContain(part)
    }
    const column = css.match(/\.navigation:has\(\+main\)\{[^}]*\}/)?.[0]
    for (const part of ['position:sticky', 'overflow-y:auto', 'overflow-anchor:none', 'padding-inline-start:'])
      expect(column, `a rule of the package in a style sheet of the project: ${part}`).toContain(part)
    expect(css, 'nothing left to import').not.toContain('@import')
    expect(css, 'nothing left to apply').not.toContain('@apply')
    for (const file of ['InterVariable', 'JetBrainsMono', 'ring']) {
      expect(files.some((path) => path.startsWith(file)), `${file} comes with the build`).toBe(true)
    }
  }, 30_000)
})
