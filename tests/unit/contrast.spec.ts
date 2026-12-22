/**
 * Contrast of the color roles in every mode: each pair of a foreground role on the surface it is
 * used on must reach its WCAG 2.2 minimum. Body text and links aim for AAA (7:1), status text and
 * large text for 4.5:1, borders, focus indicators and accents for 3:1 (1.4.11, 2.4.13).
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { wcagContrast } from 'culori'

/** Resolved tokens as written by scripts/build-tokens.mjs. */
const tokens = JSON.parse(
  readFileSync(new URL('../../packages/tokens/json/tokens.json', import.meta.url), 'utf8'),
) as { roles: Record<string, Record<string, string>> }

/** A foreground role, the surface role it is used on, and the minimum contrast. */
type Pair = [foreground: string, background: string, minimum: number]

/** Minimum contrasts. */
const AAA_TEXT = 7
const AA_TEXT = 4.5
const NON_TEXT = 3

/** Colors of the words in code samples (D-079); comments and everything else take those of text. */
const CODE_PAIRS: Pair[] = ['code-own-name', 'code-keyword', 'code-name', 'code-attribute', 'code-value'].map((role) => [
  role,
  'surface-code',
  AAA_TEXT,
])

/** A toggle button or a segment that is on, or a checked checkbox, while it is not available (D-078). */
const DISABLED_SELECTED_PAIRS: Pair[] = [
  ['on-selected-disabled', 'selected-disabled', AA_TEXT],
  ['selected-disabled', 'background', NON_TEXT],
  ['selected-disabled', 'surface-disabled', NON_TEXT],
]

/** Pairs that must hold on screens (light and dark mode). */
const SCREEN_PAIRS: Pair[] = [
  ['text', 'background', AAA_TEXT],
  ['on-focus-in-text', 'focus-in-text', AAA_TEXT],
  ['focus-in-text', 'background', NON_TEXT],
  ['focus-in-text', 'surface-calm', NON_TEXT],
  ['emphasis-on-focus-in-text', 'emphasis-focus-in-text', AAA_TEXT],
  ['emphasis-focus-in-text', 'surface-emphasis', NON_TEXT],
  // On websites the text after such a link may stand on the outer line of its ring (D-077).
  ['text', 'on-focus-in-text', AAA_TEXT],
  ['emphasis-text', 'emphasis-on-focus-in-text', AAA_TEXT],
  ['text', 'surface-calm', AAA_TEXT],
  ['heading', 'background', AAA_TEXT],
  ['heading', 'surface-calm', AAA_TEXT],
  ['text', 'surface-code', AAA_TEXT],
  ['text-muted', 'surface-code', AAA_TEXT],
  ...CODE_PAIRS,
  ['link', 'surface-code', AAA_TEXT],
  ['link-hover', 'surface-code', AAA_TEXT],
  ['text-muted', 'background', AAA_TEXT],
  ['link', 'background', AAA_TEXT],
  ['calm-link', 'surface-calm', AAA_TEXT],
  ['calm-link-hover', 'surface-calm', AAA_TEXT],
  ['calm-link-visited', 'surface-calm', AAA_TEXT],
  ['link-visited', 'background', AAA_TEXT],
  ['link-visited', 'surface-raised', AAA_TEXT],
  ['link-hover', 'background', AAA_TEXT],
  ['on-action', 'action', AAA_TEXT],
  ['on-action', 'action-hover', AAA_TEXT],
  // A toggle button that is on and the chosen segment (toggle-button.css, D-074): the words on the
  // fill, also under a pointer, and the fill against the page beside it and against the segments
  // beside it, which show the page.
  ['on-selected', 'selected', AAA_TEXT],
  ['on-selected', 'selected-hover', AAA_TEXT],
  ['selected', 'background', NON_TEXT],
  // Not available while it is on (D-078): the gray fill stands out from the page and from
  // the surface of one that is off, or nobody could tell what it is set to.
  ...DISABLED_SELECTED_PAIRS,
  ['emphasis-text', 'surface-emphasis', AAA_TEXT],
  ['emphasis-link', 'surface-emphasis', AAA_TEXT],
  ['emphasis-on-action', 'emphasis-action', AAA_TEXT],
  ['emphasis-on-action', 'emphasis-action-hover', AAA_TEXT],
  ['on-accent', 'accent', AAA_TEXT],
  ['text', 'marker', AAA_TEXT],
  ['heading', 'marker', AAA_TEXT],
  ['emphasis-text', 'emphasis-marker', AAA_TEXT],
  // The error message of a text field stands in this color, on the background of the page only
  // (field.css): on bands and in notices it would not reach 7 : 1.
  ['error', 'background', AAA_TEXT],
  ['warning', 'background', AA_TEXT],
  ['success', 'background', AA_TEXT],
  ['info', 'background', AA_TEXT],
  ['error', 'error-surface', AA_TEXT],
  ['warning', 'warning-surface', AA_TEXT],
  ['success', 'success-surface', AA_TEXT],
  ['info', 'info-surface', AA_TEXT],
  ['text', 'error-surface', AAA_TEXT],
  ['text', 'warning-surface', AAA_TEXT],
  ['text', 'success-surface', AAA_TEXT],
  ['text', 'info-surface', AAA_TEXT],
  ['text', 'important-surface', AAA_TEXT],
  ['important', 'important-surface', AAA_TEXT],
  // Disabled controls are exempt from contrast (1.4.3, 1.4.11), but their values stay readable:
  // the muted value on the surface of a disabled text field (field.css).
  ['text-muted', 'surface-disabled', AA_TEXT],
  ['border-control', 'background', NON_TEXT],
  ['border-control', 'surface-calm', NON_TEXT],
  // The hairline beside the rows that continue a line of code: in code indented by two spaces it
  // alone tells a continued row from the next level (manual.css).
  ['border-control', 'surface-code', NON_TEXT],
  ['action', 'background', NON_TEXT],
  ['emphasis-action', 'surface-emphasis', NON_TEXT],
  ['accent', 'surface-emphasis', NON_TEXT],
  // Ornaments, and the bars that mark the current page in the navigations.
  ['ornament', 'background', NON_TEXT],
  ['ornament', 'surface-calm', NON_TEXT],
  ['ornament-text', 'background', AAA_TEXT],
  ['ornament-text', 'surface-calm', AA_TEXT],
]

/** Pairs that must hold on paper. */
const PRINT_PAIRS: Pair[] = [
  ['text', 'background', AAA_TEXT],
  ['heading', 'background', AAA_TEXT],
  ['link', 'background', AAA_TEXT],
  ['text-muted', 'background', AAA_TEXT],
  ['text', 'surface-code', AAA_TEXT],
  ['text-muted', 'surface-code', AAA_TEXT],
  ...CODE_PAIRS,
  ['emphasis-text', 'surface-emphasis', AAA_TEXT],
  ['ornament-text', 'background', AAA_TEXT],
  ['emphasis-ornament', 'background', AAA_TEXT],
  // A toggle button or segment that is on keeps its fill and its words on paper, as on screens,
  // because one with a symbol shows its state in no other way.
  ['on-selected', 'selected', AAA_TEXT],
  ['selected', 'background', NON_TEXT],
  ...DISABLED_SELECTED_PAIRS,
  ['text', 'important-surface', AAA_TEXT],
  ['important', 'important-surface', NON_TEXT],
]

/**
 * Surfaces set color roles for their content with the `roles-*` utilities in
 * packages/css/reference.css (used by the bands and the notices). The roles are read
 * from the CSS, so that a role a surface forgets to override is caught here.
 */
const REFERENCE_CSS = readFileSync(
  new URL('../../packages/css/reference.css', import.meta.url),
  'utf8',
)

/**
 * Reads the role overrides of a surface utility from the CSS.
 *
 * @param utility - Name of the utility, e.g. `roles-calm`.
 * @returns Overridden role → role it now points to.
 */
function surfaceOverrides(utility: string): Map<string, string> {
  const block = REFERENCE_CSS.match(new RegExp(`@utility ${utility} \\{([\\s\\S]*?)\\n\\}`))?.[1]
  if (!block) throw new Error(`No utility ${utility}`)
  // Roles of a surface the utility builds on (`@apply roles-calm;`) first, its own roles after.
  const overrides = new Map<string, string>()
  for (const [, base] of block.matchAll(/@apply (roles-[\w-]+);/g)) {
    for (const [role, target] of surfaceOverrides(base)) overrides.set(role, target)
  }
  for (const [, role, target] of block.matchAll(
    /--dbf-color-role-([\w-]+):\s*var\(--dbf-color-role-([\w-]+)\)/g,
  )) {
    overrides.set(role, target)
  }
  return overrides
}

/** What every surface must offer its content: foreground role, background role, minimum. */
const SURFACE_PAIRS: Pair[] = [
  ['text', 'background', AAA_TEXT],
  ['heading', 'background', AAA_TEXT],
  ['text-muted', 'background', AAA_TEXT],
  ['link', 'background', AAA_TEXT],
  ['link-hover', 'background', AAA_TEXT],
  ['link-visited', 'background', AAA_TEXT],
  ['on-action', 'action', AAA_TEXT],
  ['on-action', 'action-hover', AAA_TEXT],
  ['border-control', 'background', NON_TEXT],
  ['action', 'background', NON_TEXT],
  ['ornament', 'background', NON_TEXT],
  ['ornament-text', 'background', AA_TEXT],
  ['text', 'marker', AAA_TEXT],
  ['heading', 'marker', AAA_TEXT],
  // The focus of a link in running text: in apps its text on the fill (D-073); on websites the inner
  // line of its ring against the surface, as 2.4.13 asks of the change of a focus indicator, and the
  // text after the link on the outer line (D-077).
  ['on-focus-in-text', 'focus-in-text', AAA_TEXT],
  ['focus-in-text', 'background', NON_TEXT],
  ['text', 'on-focus-in-text', AAA_TEXT],
]

const SURFACES = [
  'roles-calm',
  'roles-emphasis',
  'roles-notice-error',
  'roles-notice-warning',
  'roles-notice-info',
  'roles-notice-success',
  'roles-notice-important',
  'roles-raised',
]

/** Focus indicator: at least one of its two rings must stand out from every surface (2.4.13). */
const FOCUS_SURFACES = [
  'background',
  'surface-calm',
  'surface-code',
  'surface-emphasis',
  'surface-raised',
  'action',
]

for (const [mode, pairs] of [
  ['light', SCREEN_PAIRS],
  ['dark', SCREEN_PAIRS],
  ['print', PRINT_PAIRS],
] as const) {
  describe(`color roles in ${mode} mode`, () => {
    const roles = tokens.roles[mode]
    const color = (role: string): string => {
      const value = roles[`color.role.${role}`]
      if (!value) throw new Error(`Unknown role ${role}`)
      return value
    }

    it.each(pairs)('%s on %s reaches %d:1', (foreground, background, minimum) => {
      expect(wcagContrast(color(foreground), color(background))).toBeGreaterThanOrEqual(minimum)
    })

    if (mode !== 'print') {
      for (const surface of SURFACES) {
        const overrides = surfaceOverrides(surface)
        const effective = (role: string): string => color(overrides.get(role) ?? role)
        it.each(SURFACE_PAIRS)(`with ${surface}: %s on %s reaches %d:1`, (foreground, background, minimum) => {
          expect(wcagContrast(effective(foreground), effective(background))).toBeGreaterThanOrEqual(
            minimum,
          )
        })

        // Both lines of the ring turn pixels of the surface into their color; one of them must differ
        // from it by 3 : 1, as 2.4.13 asks of the change.
        it(`with ${surface}: a line of the focus ring stands out`, () => {
          const lines = ['focus-inner', 'focus-outer'].map((role) => wcagContrast(effective(role), effective('background')))
          expect(Math.max(...lines)).toBeGreaterThanOrEqual(NON_TEXT)
        })
      }

      // A plain card (D-072): frame and shadow decorate, and the link of a card is known
      // by the underline of its title, so 1.4.11 asks no contrast of them. The frame takes
      // the color of separators, and the shadow stays a step quieter, subtle and shy (the
      // association, 2026-12-19), yet differs from the page it falls on.
      it('the shadow of a card is quieter than its frame', () => {
        const shadow = wcagContrast(color('shadow'), color('background'))
        expect(shadow).toBeGreaterThan(1)
        expect(shadow).toBeLessThan(wcagContrast(color('border'), color('background')))
      })

      // An emphasis card that stands apart casts its shadow in its own role: as quiet against the
      // page as the shadow of other cards, and still an edge against the card itself.
      it('the shadow of an emphasis card is as quiet as other shadows and differs from the card', () => {
        const shadow = wcagContrast(color('emphasis-shadow'), color('background'))
        expect(shadow).toBeGreaterThan(1)
        expect(Math.abs(shadow - wcagContrast(color('shadow'), color('background')))).toBeLessThan(0.1)
        expect(wcagContrast(color('emphasis-shadow'), color('surface-emphasis'))).toBeGreaterThan(1.2)
      })

      // Visited links (D-066): a washed-out twin of the link color, never the gray of muted text,
      // which means secondary or unavailable.
      it('a visited link differs from a new one and from muted text', () => {
        for (const [visited, link] of [
          ['link-visited', 'link'],
          ['calm-link-visited', 'calm-link'],
        ]) {
          expect(color(visited)).not.toBe(color(link))
          expect(color(visited)).not.toBe(color('text-muted'))
        }
      })

      it.each(FOCUS_SURFACES)('focus indicator stands out on %s', (surface) => {
        const best = Math.max(
          wcagContrast(color('focus-inner'), color(surface)),
          wcagContrast(color('focus-outer'), color(surface)),
        )
        expect(best).toBeGreaterThanOrEqual(NON_TEXT)
      })
    }
  })
}
