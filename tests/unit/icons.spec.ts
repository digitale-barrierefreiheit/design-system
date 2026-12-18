/**
 * The generated symbol files (scripts/build-icons.mjs) must match the manifest icons/icons.json
 * and the installed library: a changed glyph after a dependency update, or a forgotten build,
 * shows up as a failing test.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { buildIcons, generateIcons } from '../../scripts/build-icons.mjs'

describe('symbols', () => {
  it('generated files are up to date', () => {
    expect(buildIcons({ check: true })).toEqual([])
  })

  it('every symbol has a German name and a utility class', () => {
    const files: Map<string, string> = generateIcons()
    const css = files.get('packages/css/icons.css') ?? ''
    const { icons } = JSON.parse(files.get('packages/icons/icons.json') ?? '{}') as { icons: { name: string; de: string }[] }
    expect(icons.length).toBeGreaterThan(0)
    for (const icon of icons) {
      expect(icon.de, icon.name).toMatch(/\S/)
      expect(css, icon.name).toContain(`@utility icon-${icon.name} {`)
    }
  })
})
