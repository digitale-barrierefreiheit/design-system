/**
 * Every word of a language takes the color of keywords in code samples (D-079), also a word that no
 * sample of the manual uses yet. The grammars of the highlighter file some words under other names –
 * `new`, `of` and `typeof` among the operators –, and these looked like plain text until 2026-12-22.
 * The samples of the manual are tested in e2e/code.e2e.spec.ts, on their pages. `shiki` comes with
 * VitePress, so the test asks the same highlighter as the manual.
 *
 * @module
 */
import { codeToTokens } from 'shiki'
import { describe, expect, it } from 'vitest'
import { CODE_THEME, recolor } from '../../docs/.vitepress/code-colors.ts'

/** The color of keywords. */
const KEYWORD = 'var(--dbf-color-role-code-keyword)'

/** Code of each language that holds its words. All other names are single letters. */
const SAMPLES = {
  ts: {
    words:
      'import type as from export default abstract class extends implements static readonly new async await yield return this super private constructor interface keyof typeof enum const satisfies let var null undefined function is instanceof throw if else true false for of in continue break do while delete switch case try catch finally void declare',
    code: `
import type { A as B } from 'c'
declare const Z: A
export default abstract class D extends E implements F {
  static readonly g = new H()
  private constructor() { super() }
  async *i() { yield await this.j; return super.k }
}
interface L {}
type M = keyof typeof n
enum O {}
const p = q satisfies R
let s = null
var t = undefined
function u(v: X): v is Y { if (v instanceof W) throw v; else return true }
for (const x of y) { if (x in z) continue; else break }
do { delete a.b } while (false)
switch (c) { case d: default: }
try { void 0 } catch { } finally { }
`,
  },
  js: {
    words:
      'import as from export default class extends static new async await yield return this super const let var null undefined function typeof instanceof throw if else true false for of in continue break do while delete switch case try catch finally void',
    code: `
import { A as B } from 'c'
export default class D extends E {
  static g = new H()
  async *i() { yield await this.j; return super.k }
}
const p = null
let s = undefined
var t = typeof n
function u(v) { if (v instanceof W) throw v; else return true }
for (const x of y) { if (x in z) continue; else break }
do { delete a.b } while (false)
switch (c) { case d: default: }
try { void 0 } catch { } finally { }
`,
  },
  kotlin: {
    words:
      'package import public sealed interface internal data class private val var override fun if else is as null companion object const true false init for in continue break enum while do when return try throw catch finally this super by suspend',
    code: `
package a
import b.c
public sealed interface A
internal data class B(private val c: C, var d: D) : A {
  override fun e(): E = if (c is F) c as G else null
  companion object { const val f = true }
  init { for (i in h) { if (i !in g) continue else break } }
}
enum class H { I }
fun j() {
  while (false) { }
  do { } while (true)
  when (k) { else -> return }
  try { throw l } catch (m: M) { } finally { }
  this.o()
  super.p()
}
val q by lazy { r }
suspend fun s() { }
`,
  },
  swift: {
    words:
      'import public struct private var nil let some static func async throws guard else return for in where continue init self true enum case extension protocol final class override super if is as switch break default repeat while false do try await catch throw',
    code: `
import A
public struct B: C {
  private var d: D? = nil
  let e: some E
  static func g() async throws -> G {
    guard let i else { return j }
    for k in l where m { continue }
  }
  init() { self.n = true }
}
enum O { case p }
extension Q { }
protocol R { }
final class T {
  override func u() {
    super.u()
    if v is V { w = x as? X }
    switch z { case .a: break; default: break }
    repeat { } while false
    do { try await b() } catch { throw c }
  }
}
`,
  },
  css: {
    words:
      '@import @reference @theme @layer @utility @apply @variant @custom-variant @media and not or @supports @container @font-face @keyframes',
    code: `
@import 'a';
@reference 'b';
@theme { --c: 1px; }
@custom-variant d (&:hover);
@layer e { .f { @apply g; } }
@utility h { @variant i { color: red; } }
@media not (forced-colors: active) { .j { color: red; } }
@media (width >= 20rem) and (hover: hover) { .k { color: red; } }
@media (width >= 20rem) or (hover: hover) { .l { color: red; } }
@supports (color: red) { .m { color: red; } }
@container (width >= 20rem) { .n { color: red; } }
@font-face { font-family: o; }
@keyframes p { to { opacity: 1; } }
`,
  },
} as const

describe('words of the languages in code samples', () => {
  it.each(Object.entries(SAMPLES))(
    'every word of %s takes the color of keywords',
    async (lang, { words, code }) => {
      const { tokens } = await codeToTokens(code, {
        lang: lang as keyof typeof SAMPLES,
        theme: CODE_THEME,
      })
      const colors: (string | undefined)[] = []
      for (const { content, offset, color } of recolor(tokens, code, lang).flat()) {
        for (let index = 0; index < content.length; index++) colors[offset + index] = color
      }
      const wrong = words.split(' ').flatMap((word) => {
        const places = [...code.matchAll(new RegExp(`(?<![\\w@'-])${word}(?![\\w'-])`, 'g'))]
        if (places.length === 0) return [`${word} is missing in the code`]
        return places
          .filter(({ index }) => [...word].some((_, at) => colors[index + at] !== KEYWORD))
          .map(
            ({ index }) =>
              `${word} in „${code.slice(index - 12, index + word.length + 12).trim()}“: ${colors[index]}`,
          )
      })
      expect(wrong).toEqual([])
    },
  )
})
