/**
 * Builds the design tokens: reads the DTCG sources in tokens/ (primitive values and the semantic
 * color roles per mode) and writes them for every platform:
 *
 * - packages/tokens/css/tokens.css: CSS custom properties `--dbf-*`, roles for light mode in
 *   `:root`, dark mode on screens by the system setting (`prefers-color-scheme`) or by the
 *   attribute `data-dbf-color-scheme` of the root element, which a switch of the page sets (D-064)
 *   and which contrast themes overrule, more contrast in both modes for people who have asked their
 *   device for it (`prefers-contrast: more`, D-088) or the page alone, by the attribute
 *   `data-dbf-contrast="more"`, and print in `@media print`
 * - packages/css/tokens.css: the same file, for the CSS package, which has to hold everything that it
 *   needs: outside this repository there is no folder beside it
 * - packages/css/theme.css: the Tailwind CSS `@theme inline` block that maps the variables to
 *   utilities, so that semantic classes can `@apply` them
 * - packages/tokens/compose/DbfTokens.kt: Jetpack Compose values, the sets with more contrast as
 *   objects of their own, because an app can switch them on itself
 * - packages/tokens/swift/DbfTokens.swift: SwiftUI values, likewise
 * - packages/tokens/json/tokens.json: resolved values for other tools (Figma, Office, tests)
 *
 * @module
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Root of the repository. */
const root = join(dirname(fileURLToPath(import.meta.url)), '..')

/** Modes of the semantic color roles, in the order in which their CSS is written. */
const MODES = ['light', 'dark', 'print']

/**
 * The modes of screens with more contrast (D-088), by the mode that each builds on. Its file holds
 * only the roles that change; every other role comes from the mode itself.
 */
const MORE_CONTRAST = { light: 'light-more-contrast', dark: 'dark-more-contrast' }

/** Pixels per rem, used to convert rem to dp, sp and pt for the apps. */
const PX_PER_REM = 16

/**
 * A flattened token: its path, type, value, description and extensions.
 *
 * @typedef {{ path: string[], type: string, value: unknown, description?: string, extensions?: Record<string, any> }} Token
 */

/**
 * Reads all `*.tokens.json` files of a folder and merges them into one tree.
 *
 * @param {string} folder - Folder relative to tokens/.
 * @returns {object} The merged token tree.
 */
function readTree(folder) {
  const dir = join(root, 'tokens', folder)
  const tree = {}
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.tokens.json')).sort()) {
    Object.assign(tree, JSON.parse(readFileSync(join(dir, file), 'utf8')))
  }
  return tree
}

/**
 * Flattens a DTCG tree into tokens, inheriting `$type` from groups.
 *
 * @param {object} node - Group or token.
 * @param {string[]} path - Path of the node.
 * @param {string | undefined} inheritedType - `$type` of the nearest group.
 * @returns {Token[]} All tokens below the node.
 */
function flatten(node, path = [], inheritedType = undefined) {
  const type = node.$type ?? inheritedType
  if ('$value' in node) {
    return [{ path, type, value: node.$value, description: node.$description, extensions: node.$extensions }]
  }
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([key, child]) => flatten(child, [...path, key], type))
}

/**
 * Builds the name of the CSS custom property of a token path.
 *
 * @param {string[]} path - Token path.
 * @returns {string} The property name, e.g. `--dbf-color-brand-blue`.
 */
function cssName(path) {
  return `--dbf-${path.join('-')}`
}

/**
 * Resolves an alias such as `{color.brand.blue}` to the token it points to.
 *
 * @param {unknown} value - Token value.
 * @param {Map<string, Token>} index - All primitive tokens by dotted path.
 * @returns {Token | undefined} The referenced token, or none if the value is no alias.
 * @throws {Error} If the alias points to no token.
 */
function aliasTarget(value, index) {
  if (typeof value !== 'string' || !/^\{.+\}$/.test(value)) return undefined
  const target = index.get(value.slice(1, -1))
  if (!target) throw new Error(`Broken token reference ${value}`)
  return target
}

/**
 * Resolves a value through aliases to its final value.
 *
 * @param {unknown} value - Token value or alias.
 * @param {Map<string, Token>} index - All primitive tokens by dotted path.
 * @returns {unknown} The final value.
 */
function resolve(value, index) {
  const target = aliasTarget(value, index)
  return target ? resolve(target.value, index) : value
}

/**
 * Formats a resolved token value as CSS.
 *
 * @param {Token} token - The token.
 * @param {unknown} value - Its resolved value.
 * @returns {string} The CSS value.
 */
function cssValue(token, value) {
  if (Array.isArray(value) && token.type === 'cubicBezier') return `cubic-bezier(${value.join(', ')})`
  if (Array.isArray(value)) return value.map((family) => (/\s/.test(family) ? `"${family}"` : family)).join(', ')
  if (value && typeof value === 'object' && 'unit' in value) return `${value.value}${value.unit}`
  return String(value)
}

/**
 * Formats a token's value for CSS, keeping aliases as `var()` references.
 *
 * @param {Token} token - The token.
 * @param {Map<string, Token>} index - All primitive tokens by dotted path.
 * @returns {string} The CSS value.
 */
function cssValueWithReferences(token, index) {
  const target = aliasTarget(token.value, index)
  return target ? `var(${cssName(target.path)})` : cssValue(token, token.value)
}

/**
 * Converts a dimension to density-independent units of the apps (dp, sp, pt).
 *
 * @param {{ value: number, unit: string }} dimension - The dimension.
 * @returns {number | undefined} The size in dp/pt, or none for relative units such as em.
 */
function appUnits(dimension) {
  if (dimension.unit === 'rem') return dimension.value * PX_PER_REM
  if (['px', 'dp', 'pt'].includes(dimension.unit)) return dimension.value
  return undefined
}

/**
 * Builds a camel-case identifier from a token path.
 *
 * @param {string[]} path - Token path.
 * @returns {string} The identifier, e.g. `colorBrandBlue`.
 */
function identifier(path) {
  return path
    .join('-')
    .split(/[-_.]/)
    .map((part, i) => (i === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)))
    .join('')
    .replace(/^(\d)/, '_$1')
}

/**
 * Writes a generated file and creates its folder. One that would stay the same is left alone, because
 * other projects read it from here while they run (D-083).
 *
 * @param {string} relativePath - Path relative to the repository root.
 * @param {string} content - Content of the file.
 */
function write(relativePath, content) {
  const file = join(root, relativePath)
  if (existsSync(file) && readFileSync(file, 'utf8') === content) return
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}

/** Notice at the top of every generated file. */
const GENERATED = 'Generated by scripts/build-tokens.mjs from tokens/ – do not edit.'

const primitives = flatten(readTree('primitive'))
const primitiveIndex = new Map(primitives.map((token) => [token.path.join('.'), token]))

/**
 * Reads the color roles of a file in tokens/semantic/.
 *
 * @param {string} name - Name of the file without its endings.
 * @returns {Token[]} Its roles.
 */
const rolesOf = (name) => flatten(JSON.parse(readFileSync(join(root, 'tokens', 'semantic', `${name}.tokens.json`), 'utf8')))

const roles = Object.fromEntries(MODES.map((mode) => [mode, rolesOf(mode)]))

const roleNames = roles.light.map((token) => token.path.join('.'))
for (const mode of MODES) {
  const names = roles[mode].map((token) => token.path.join('.'))
  const missing = roleNames.filter((name) => !names.includes(name))
  if (missing.length) throw new Error(`Mode ${mode} lacks roles: ${missing.join(', ')}`)
}

/** The roles that change with more contrast, by mode; `roles` gets the complete sets beside them. */
const changes = Object.fromEntries(Object.entries(MORE_CONTRAST).map(([mode, name]) => [mode, rolesOf(name)]))
for (const [mode, name] of Object.entries(MORE_CONTRAST)) {
  const changed = new Map(changes[mode].map((token) => [token.path.join('.'), token]))
  const unknown = [...changed.keys()].filter((role) => !roleNames.includes(role))
  if (unknown.length) throw new Error(`${name} changes roles that do not exist: ${unknown.join(', ')}`)
  roles[name] = roles[mode].map((token) => changed.get(token.path.join('.')) ?? token)
}

/**
 * CSS declarations of a list of tokens.
 *
 * @param {Token[]} tokens - The tokens.
 * @param {string} indent - Indentation of each line.
 * @returns {string} One declaration per line.
 */
function declarations(tokens, indent) {
  return tokens.map((token) => `${indent}${cssName(token.path)}: ${cssValueWithReferences(token, primitiveIndex)};`).join('\n')
}

/** Units that exist only in the apps (dp, pt) are not valid in CSS and stay out of it. */
const webPrimitives = primitives.filter(
  (token) => !(token.value && typeof token.value === 'object' && ['dp', 'pt'].includes(token.value.unit)),
)

/** Where the color roles of screens apply: not on paper and in no contrast theme, which decides alone. */
const SCREEN_QUERY = '@media screen and (forced-colors: none)'

/**
 * The two ways in which a page shows more contrast: the setting of the device, and a button of the page, which only adds
 * to it (D-088).
 */
const MORE_CONTRAST_QUERY = `${SCREEN_QUERY} and (prefers-contrast: more)`
const MORE_CONTRAST_CHOICE = "[data-dbf-contrast='more']"

const tokensCss = `/* ${GENERATED} */

:root {
${declarations(webPrimitives, '  ')}

${declarations(roles.light, '  ')}
}

/*
 * More contrast, on screens only, for people who have asked for it (D-088), their device or this page
 * alone: a button of the page may set data-dbf-contrast="more" on the root element. It only adds to
 * the setting of the device. Here stand the roles that change in light mode; those of dark mode follow
 * below, after dark mode itself. A contrast theme of the system decides alone, as it does between
 * light and dark.
 */
${MORE_CONTRAST_QUERY} {
  :root {
${declarations(changes.light, '    ')}
  }
}

${SCREEN_QUERY} {
  :root:where(${MORE_CONTRAST_CHOICE}) {
${declarations(changes.light, '    ')}
  }
}

/*
 * Dark mode, on screens only. A switch of the page may set data-dbf-color-scheme on the root element
 * (D-064): "light" or "dark" replaces the system setting, without the attribute the system setting
 * applies. A contrast theme of the system decides alone: it reports itself as light or dark, and a
 * choice of the page would put the colors of the other mode beside the theme's, in logos and
 * examples that keep their colors. The selectors stay as specific as :root.
 */
${SCREEN_QUERY} and (prefers-color-scheme: dark) {
  :root:where(:not([data-dbf-color-scheme='light'])) {
${declarations(roles.dark, '    ')}
  }
}

${SCREEN_QUERY} {
  :root:where([data-dbf-color-scheme='dark']) {
${declarations(roles.dark, '    ')}
  }
}

@media screen and (forced-colors: active) and (prefers-color-scheme: dark) {
  :root {
${declarations(roles.dark, '    ')}
  }
}

/* Dark mode with more contrast: both ways into dark mode, each with both ways to more contrast. */
${MORE_CONTRAST_QUERY} and (prefers-color-scheme: dark) {
  :root:where(:not([data-dbf-color-scheme='light'])) {
${declarations(changes.dark, '    ')}
  }
}

${MORE_CONTRAST_QUERY} {
  :root:where([data-dbf-color-scheme='dark']) {
${declarations(changes.dark, '    ')}
  }
}

${SCREEN_QUERY} and (prefers-color-scheme: dark) {
  :root:where(${MORE_CONTRAST_CHOICE}:not([data-dbf-color-scheme='light'])) {
${declarations(changes.dark, '    ')}
  }
}

${SCREEN_QUERY} {
  :root:where(${MORE_CONTRAST_CHOICE}[data-dbf-color-scheme='dark']) {
${declarations(changes.dark, '    ')}
  }
}

@media print {
  :root {
${declarations(roles.print, '    ')}
  }
}
`
write('packages/tokens/css/tokens.css', tokensCss)
write('packages/css/tokens.css', tokensCss)

/**
 * Tailwind theme variables: which token groups become which utility namespaces. A mapping marked
 * `literal` writes the value itself instead of a reference to the token's custom property: the
 * widths of containers, which Tailwind writes into container queries (`@variant @cards-two`), and
 * the width of a narrow window (`max-narrow:`), because a query cannot read a custom property.
 *
 * @type {Array<[string, (token: Token) => boolean, (token: Token) => string, ('literal' | undefined)?]>}
 */
const themeMappings = [
  ['color', (t) => t.path[0] === 'color' && t.path[1] !== 'role', (t) => `--color-${t.path.slice(1).join('-')}`],
  ['font family', (t) => t.path[0] === 'font' && t.path[1] === 'family', (t) => `--font-${t.path[2]}`],
  ['font weight', (t) => t.path[0] === 'font' && t.path[1] === 'weight', (t) => `--font-weight-${t.path[2]}`],
  ['text size', (t) => t.path[0] === 'text' && t.path[1] === 'size', (t) => `--text-${t.path[2]}`],
  ['line height', (t) => t.path[0] === 'text' && t.path[1] === 'line-height', (t) => `--leading-${t.path[2]}`],
  ['tracking', (t) => t.path[0] === 'text' && t.path[1] === 'tracking', (t) => `--tracking-${t.path[2]}`],
  ['measure', (t) => t.path[0] === 'text' && t.path[1] === 'measure', (t) => `--container-${t.path[2]}`],
  ['spacing', (t) => t.path[0] === 'layout' && t.type === 'dimension' && !t.path[1].endsWith('-narrow') && !t.path[1].startsWith('page-max'), (t) => `--spacing-${t.path[1]}`],
  ['page width', (t) => t.path.join('.') === 'layout.page-max', () => '--container-page'],
  ['wide page width', (t) => t.path.join('.') === 'layout.page-max-wide', () => '--container-page-wide'],
  ['container width', (t) => t.path[0] === 'container', (t) => `--container-${t.path[1]}`, 'literal'],
  ['window width', (t) => t.path.join('.') === 'container.narrow', () => '--breakpoint-narrow', 'literal'],
  ['radius', (t) => t.path[0] === 'radius', (t) => `--radius-${t.path[1]}`],
  ['easing', (t) => t.path[0] === 'motion' && t.path[1] === 'easing', (t) => `--ease-${t.path[2]}`],
]

const themeLines = themeMappings.flatMap(([, include, name, literal]) =>
  primitives
    .filter(include)
    .map((token) => `  ${name(token)}: ${literal ? cssValue(token, token.value) : `var(${cssName(token.path)})`};`),
)
const roleLines = roles.light.map((token) => `  --color-${token.path.slice(2).join('-')}: var(${cssName(token.path)});`)

/**
 * The utility for a surface that keeps one mode and follows the device and the page in its contrast.
 *
 * @param {'light' | 'dark'} mode - The mode that stays.
 * @returns {string} The utility.
 */
const keptMode = (mode) => `@utility roles-${mode} {
${declarations(roles[mode], '  ')}

  ${MORE_CONTRAST_QUERY} {
${declarations(changes[mode], '    ')}
  }

  ${SCREEN_QUERY} {
    &:where(:root${MORE_CONTRAST_CHOICE} *) {
${declarations(changes[mode], '      ')}
    }
  }
}`

/**
 * The two utilities for a surface that keeps one mode and one contrast.
 *
 * @param {'light' | 'dark'} mode - The mode that stays.
 * @returns {string} The utilities.
 */
const keptContrast = (mode) => `@utility roles-${mode}-standard-contrast {
${declarations(roles[mode], '  ')}
}

@utility roles-${mode}-more-contrast {
${declarations(roles[MORE_CONTRAST[mode]], '  ')}
}`

write(
  'packages/css/theme.css',
  `/* ${GENERATED} */
/* Maps the design tokens to Tailwind utilities. Values stay CSS variables, so color roles follow
   the color scheme, print and surfaces that override them. */

@theme inline {
  --color-*: initial;
  --font-*: initial;
  --text-*: initial;
  --radius-*: initial;
  --color-white: var(--dbf-color-neutral-0);
  --color-black: var(--dbf-color-neutral-950);
  --color-transparent: transparent;
  --color-current: currentColor;
${themeLines.join('\n')}

${roleLines.join('\n')}
}

/*
 * The color roles of one mode, for a surface that keeps that mode in every color scheme, such as
 * an example of the dark logo on the background of dark mode. The contrast still follows the device
 * and the page (D-088). Apply them for screens only: on paper the print roles stay.
 */
${keptMode('light')}

${keptMode('dark')}

/*
 * The same with a contrast that stays too, whatever the device asks for: for pictures that show both
 * beside each other.
 */
${keptContrast('light')}

${keptContrast('dark')}
`,
)

const colorTokens = (tokens) => tokens.filter((token) => token.type === 'color')

/**
 * Converts a hex color to a 0xAARRGGBB literal for Kotlin.
 *
 * @param {string} hex - Color such as `#1d71b8`.
 * @returns {string} The Kotlin literal.
 */
function kotlinColor(hex) {
  return `Color(0xFF${hex.replace('#', '').toUpperCase()})`
}

/**
 * Converts a hex color to a SwiftUI `Color` initializer in sRGB.
 *
 * @param {string} hex - Color such as `#1d71b8`.
 * @returns {string} The Swift expression.
 */
function swiftColor(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4))
  return `Color(.sRGB, red: ${r}, green: ${g}, blue: ${b})`
}

/**
 * Tells whether a token is meant for websites only, such as the gap of the focus indicator in
 * contrast themes, which apps do not have: `$extensions` names its platforms.
 *
 * @param {Token} token - A token.
 * @returns {boolean} True when the apps leave it out.
 */
function webOnly(token) {
  const platforms = token.extensions?.['org.digitale-barrierefreiheit']?.platforms
  return Array.isArray(platforms) && !platforms.some((platform) => platform !== 'web')
}

/** The tokens of Compose and SwiftUI: every primitive that is not meant for websites only. */
const appPrimitives = primitives.filter((token) => !webOnly(token))

/**
 * Tells whether a size grows with the text: sizes of text, and the widths of containers, which
 * the web counts in rem. Compose writes them in sp, which follows the font size of the device.
 *
 * @param {Token} token - A dimension token.
 * @returns {boolean} True for text sizes and container widths.
 */
function grows(token) {
  return token.path[0] === 'text' || token.path[0] === 'container'
}

const dimensionTokens = appPrimitives.filter(
  (token) => token.type === 'dimension' && appUnits(token.value) !== undefined && token.path[0] !== 'print',
)

/** Symbol sizes as multiples of the font size of their text (`icon.scale.*`). */
const iconScales = appPrimitives.filter((token) => token.type === 'number' && token.path[0] === 'icon')

/** Shares of a color that a control mixes into its surface, as an opacity (`tint.*`). */
const tints = appPrimitives.filter((token) => token.type === 'number' && token.path[0] === 'tint')

/** Shares of a width or of a height, such as the part of a Carousel that one picture takes (`layout.*-share`). */
const layoutShares = appPrimitives.filter((token) => token.type === 'number' && token.path[0] === 'layout')

/** Angles from which none to nine segments of the logo's ring are filled (`ring.filled.*`, D-104). */
const ringAngles = appPrimitives.filter((token) => token.type === 'number' && token.path[0] === 'ring').map((token) => token.value)

const roleObject = (mode, format) =>
  colorTokens(roles[mode])
    .filter((token) => !webOnly(token))
    .map((token) => `        ${format(identifier(token.path.slice(2)), resolve(token.value, primitiveIndex))}`)
    .join('\n')

write(
  'packages/tokens/compose/DbfTokens.kt',
  `// ${GENERATED}
package org.digitale_barrierefreiheit.design

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Design tokens of Digitale Barrierefreiheit e.V. for Jetpack Compose. */
object DbfTokens {
    /** Brand and neutral colors. */
    object Colors {
${colorTokens(appPrimitives).map((t) => `        val ${identifier(t.path.slice(1))} = ${kotlinColor(resolve(t.value, primitiveIndex))}`).join('\n')}
    }

    /** Color roles in light mode. */
    object LightRoles {
${roleObject('light', (name, hex) => `val ${name} = ${kotlinColor(hex)}`)}
    }

    /** Color roles in dark mode. */
    object DarkRoles {
${roleObject('dark', (name, hex) => `val ${name} = ${kotlinColor(hex)}`)}
    }

    /** Color roles in light mode with more contrast, for people who ask for it on their device or in the app. */
    object LightRolesMoreContrast {
${roleObject('light-more-contrast', (name, hex) => `val ${name} = ${kotlinColor(hex)}`)}
    }

    /** Color roles in dark mode with more contrast, for people who ask for it on their device or in the app. */
    object DarkRolesMoreContrast {
${roleObject('dark-more-contrast', (name, hex) => `val ${name} = ${kotlinColor(hex)}`)}
    }

    /** Sizes: spacing, targets, radii in dp; text sizes and widths of containers, which grow with the text, in sp. */
    object Sizes {
${dimensionTokens.map((t) => `        val ${identifier(t.path)} = ${appUnits(t.value)}.${grows(t) ? 'sp' : 'dp'}`).join('\n')}
    }

    /** Symbols next to text: size as a multiple of the font size of that text, so in sp. */
    object Icon {
${iconScales.map((t) => `        const val ${identifier(t.path.slice(1))} = ${t.value}f`).join('\n')}
    }

    /** Tints: the share of a color that a control mixes into its surface, as an alpha. */
    object Tint {
${tints.map((t) => `        const val ${identifier(t.path.slice(1))} = ${t.value}f`).join('\n')}
    }

    /** Layout: the part of a width or of a height that something takes, such as a picture in a Carousel. */
    object Layout {
${layoutShares.map((t) => `        const val ${identifier(t.path.slice(1))} = ${t.value}f`).join('\n')}
    }

    /** The ring of a goal: the angle, clockwise from the top, from which a sweep up to 360 degrees fills none to nine segments. */
    object Ring {
        val filledFrom = listOf(${ringAngles.map((angle) => `${angle}f`).join(', ')})
    }
}
`,
)

write(
  'packages/tokens/swift/DbfTokens.swift',
  `// ${GENERATED}
import SwiftUI

/// Design tokens of Digitale Barrierefreiheit e.V. for SwiftUI.
public enum DbfTokens {
    /// Brand and neutral colors.
    public enum Colors {
${colorTokens(appPrimitives).map((t) => `        public static let ${identifier(t.path.slice(1))} = ${swiftColor(resolve(t.value, primitiveIndex))}`).join('\n')}
    }

    /// Color roles in light mode.
    public enum LightRoles {
${roleObject('light', (name, hex) => `    public static let ${name} = ${swiftColor(hex)}`)}
    }

    /// Color roles in dark mode.
    public enum DarkRoles {
${roleObject('dark', (name, hex) => `    public static let ${name} = ${swiftColor(hex)}`)}
    }

    /// Color roles in light mode with more contrast, for people who ask for it on their device or in the app.
    public enum LightRolesMoreContrast {
${roleObject('light-more-contrast', (name, hex) => `    public static let ${name} = ${swiftColor(hex)}`)}
    }

    /// Color roles in dark mode with more contrast, for people who ask for it on their device or in the app.
    public enum DarkRolesMoreContrast {
${roleObject('dark-more-contrast', (name, hex) => `    public static let ${name} = ${swiftColor(hex)}`)}
    }

    /// Sizes in points. Text sizes are base sizes that scale with Dynamic Type.
    public enum Sizes {
${dimensionTokens.map((t) => `        public static let ${identifier(t.path)}: CGFloat = ${appUnits(t.value)}`).join('\n')}
    }

    /// Symbols next to text: size as a multiple of the font size of that text. SF Symbols scale
    /// with the text by themselves; our own symbols use these factors.
    public enum Icon {
${iconScales.map((t) => `        public static let ${identifier(t.path.slice(1))}: CGFloat = ${t.value}`).join('\n')}
    }

    /// Tints: the share of a color that a control mixes into its surface, as an opacity.
    public enum Tint {
${tints.map((t) => `        public static let ${identifier(t.path.slice(1))}: Double = ${t.value}`).join('\n')}
    }

    /// Layout: the part of a width or of a height that something takes, such as a picture in a Carousel.
    public enum Layout {
${layoutShares.map((t) => `        public static let ${identifier(t.path.slice(1))}: CGFloat = ${t.value}`).join('\n')}
    }

    /// The ring of a goal: the angle, clockwise from the top, from which a sweep up to 360 degrees fills none to nine segments.
    public enum Ring {
        public static let filledFrom: [Double] = [${ringAngles.join(', ')}]
    }
}
`,
)

const resolvedTree = {
  primitive: Object.fromEntries(primitives.map((t) => [t.path.join('.'), cssValue(t, resolve(t.value, primitiveIndex))])),
  roles: Object.fromEntries(
    Object.entries(roles).map(([mode, tokens]) => [mode, Object.fromEntries(tokens.map((t) => [t.path.join('.'), cssValue(t, resolve(t.value, primitiveIndex))]))]),
  ),
}
write('packages/tokens/json/tokens.json', `${JSON.stringify(resolvedTree, null, 2)}\n`)

console.log(
  `Built ${primitives.length} primitive tokens and ${roleNames.length} color roles in ${MODES.length} modes, ` +
    `${changes.light.length} of them in light and ${changes.dark.length} in dark mode with more contrast.`,
)
