/**
 * Contrast of the color roles in every mode: each pair of a foreground role on the surface it is
 * used on must reach its WCAG 2.2 minimum. Body text and links aim for AAA (7:1), status text and
 * large text for 4.5:1, borders, focus indicators and accents for 3:1 (1.4.11, 2.4.13). With more
 * contrast (D-088) the minimums are higher, also those of lines that only divide.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { differenceEuclidean, formatHex, interpolate, wcagContrast } from 'culori'

/** How far two colors are from each other in OKLab: 0 for the same, 1 for black and white. */
const apart = differenceEuclidean('oklab')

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
  // Disabled controls are exempt from contrast (1.4.3, 1.4.11), but their words stay readable: on the
  // surface of a disabled text field (field.css) and beside it, as in a secondary button.
  ['text-disabled', 'surface-disabled', AA_TEXT],
  ['text-disabled', 'background', AA_TEXT],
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
  ['text-disabled', 'surface-disabled', AA_TEXT],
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
  // Buttons that are not available, with and without a surface of their own: exempt from contrast, but
  // people read what they could do here. White words on the pale gray of the page had 1.2 : 1 on the
  // emphasis surface.
  ['text-disabled', 'surface-disabled', AA_TEXT],
  ['text-disabled', 'background', AA_TEXT],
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

/**
 * What has to look different, although every one of the colors is easy to see: a set of colors in which
 * all lines and words are strong enough can still make a button that is not available look like one that
 * is (D-088).
 *
 * @param color - The color of a role on the surface in question.
 * @returns The pairs that come too close, with their contrast; none when all is well.
 */
function differences(color: (role: string) => string): string[] {
  const pairs: [string, string, number][] = [
    // The frame of a control and that of one that is not available: as far apart as the usual colors.
    ['border-control', 'border-disabled', 2.5],
    ['text', 'text-disabled', 1.4],
  ]
  return pairs
    .map(([one, other, minimum]) => ({ one, other, minimum, measured: wcagContrast(color(one), color(other)) }))
    .filter(({ measured, minimum }) => measured < minimum)
    .map(({ one, other, measured }) => `${one} and ${other}: ${measured.toFixed(2)}`)
}

for (const [mode, pairs] of [
  ['light', SCREEN_PAIRS],
  ['light-more-contrast', SCREEN_PAIRS],
  ['dark', SCREEN_PAIRS],
  ['dark-more-contrast', SCREEN_PAIRS],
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
      it('what is not available looks unlike what is', () => {
        expect(differences(color)).toEqual([])
      })

      for (const surface of SURFACES) {
        const overrides = surfaceOverrides(surface)
        const effective = (role: string): string => color(overrides.get(role) ?? role)

        it(`with ${surface}: what is not available looks unlike what is`, () => {
          expect(differences(effective)).toEqual([])
        })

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

// D-095: the surface of a notice in dark mode is the color of the page with a hint of the color of its bar.
describe('notices in dark mode', () => {
  /** The share of the color of the bar: chosen by the association from a picture, and a little less with more contrast. */
  const SHARES = { dark: 0.12, 'dark-more-contrast': 0.1 }

  it.each(['error', 'warning', 'info', 'success', 'important'])(
    'the surface of `%s` holds a hint of the color of its bar',
    (kind) => {
      for (const [mode, share] of Object.entries(SHARES)) {
        const color = (role: string): string => tokens.roles[mode][`color.role.${role}`]
        const mixed = interpolate([color('background'), color(kind)], 'oklab')(share)
        expect(color(`${kind}-surface`), mode).toBe(formatHex(mixed))
      }
    },
  )
})

/** Minimum contrasts with more contrast (D-088): running text, all other words, lines and shapes. */
const MORE_RUNNING_TEXT = 13
const MORE_TEXT = 9
const MORE_NON_TEXT = 4.5
/**
 * Words of what is not available: WCAG exempts them, but people read what they could do here. On the gray
 * fill of what is on they keep what they have, because a stronger gray would come closer to the blue of what
 * is available.
 */
const MORE_DISABLED_TEXT = 6.4

/** The surfaces on which text stands, with the utility that sets the roles there, if there is one. */
const TEXT_SURFACES: [name: string, utility?: string][] = [
  ['background'],
  ['surface-code'],
  ...SURFACES.map((utility): [string, string] => [utility, utility]),
]

/** Pairs of words that are none: bars and symbols of notices. Only `error` is a text, on the page. */
const NO_WORDS = new Set([
  ...['error', 'warning', 'success', 'info'].map((status) => `${status} on ${status}-surface`),
  ...['warning', 'success', 'info'].map((status) => `${status} on background`),
])

/**
 * What a pair must reach with more contrast.
 *
 * @param name - The pair as the tests name it.
 * @param foreground - Role of the words or lines.
 * @param background - Role of the surface behind them.
 * @param minimum - What the pair must reach otherwise.
 * @returns The higher limit; a lower one for what is not available, which must not look available, and
 *   7 : 1 on the marker, which would sink into its surface if it were darker.
 */
function strongLimit(name: string, foreground: string, background: string, minimum: number): number {
  if (background === 'selected-disabled') return minimum
  if (foreground.endsWith('-disabled')) return minimum === AA_TEXT ? MORE_DISABLED_TEXT : minimum
  if (background.endsWith('marker')) return AAA_TEXT
  return minimum === NON_TEXT || NO_WORDS.has(name) ? MORE_NON_TEXT : MORE_TEXT
}

/** Which roles change with more contrast, as the source names them. */
const changedRoles = (mode: string): string[] => {
  const file = new URL(`../../tokens/semantic/${mode}-more-contrast.tokens.json`, import.meta.url)
  const source = JSON.parse(readFileSync(file, 'utf8')) as { color: { role: Record<string, unknown> } }
  return Object.keys(source.color.role).filter((name) => !name.startsWith('$'))
}

for (const mode of ['light', 'dark'] as const) {
  describe(`the roles with more contrast in ${mode} mode`, () => {
    const before = (role: string): string => tokens.roles[mode][`color.role.${role}`]
    const after = (role: string): string => tokens.roles[`${mode}-more-contrast`][`color.role.${role}`]
    const contrast = (color: typeof after, foreground: string, background: string): number =>
      wcagContrast(color(foreground), color(background))

    it('change only what their file names, and nothing there to the same value', () => {
      const changed = Object.keys(tokens.roles[mode])
        .map((path) => path.replace('color.role.', ''))
        .filter((role) => before(role) !== after(role))
      expect(changed.sort()).toEqual(changedRoles(mode).sort())
    })

    // Every pair of the test above, on the page and with the roles of every surface.
    const pairs = [
      ...SCREEN_PAIRS.map(([foreground, background, minimum]) => ({
        name: `${foreground} on ${background}`,
        foreground,
        background,
        minimum,
      })),
      ...SURFACES.flatMap((surface) => {
        const overrides = surfaceOverrides(surface)
        const effective = (role: string): string => overrides.get(role) ?? role
        return SURFACE_PAIRS.map(([foreground, background, minimum]) => ({
          name: `with ${surface}: ${foreground} on ${background}`,
          foreground: effective(foreground),
          background: effective(background),
          minimum,
        }))
      }),
    ]

    it.each(pairs)('$name is no weaker than without it, and strong', ({ name, foreground, background, minimum }) => {
      const measured = contrast(after, foreground, background)
      expect(measured).toBeGreaterThanOrEqual(strongLimit(name, foreground, background, minimum))
      expect(measured).toBeGreaterThanOrEqual(contrast(before, foreground, background))
    })

    it.each(TEXT_SURFACES)('running text and lines on %s', (name, utility) => {
      const overrides = utility ? surfaceOverrides(utility) : new Map<string, string>()
      const effective = (role: string): string => after(overrides.get(role) ?? role)
      const surface = utility ? effective('background') : after(name)
      expect(wcagContrast(effective('text'), surface), 'running text').toBeGreaterThanOrEqual(MORE_RUNNING_TEXT)
      // Lines that only divide are quiet otherwise (1.9 : 1). Here they reach what frames of controls have,
      // and stay clearly quieter than the frame of a control beside them.
      expect(wcagContrast(effective('border'), surface), 'lines').toBeGreaterThanOrEqual(MORE_NON_TEXT)
      expect(wcagContrast(effective('border-control'), effective('border')), 'control and line').toBeGreaterThan(1.8)
    })

    it('keep apart what is a control, what divides and what is not available', () => {
      expect(contrast(after, 'text', 'text-muted')).toBeGreaterThan(1.25)
      // One that is on, available and not: a color and a gray, clearly further apart than otherwise.
      expect(contrast(after, 'selected', 'selected-disabled')).toBeGreaterThan(contrast(before, 'selected', 'selected-disabled') * 1.3)
      // The words of a quiet button have no frame beside them: blue and gray.
      expect(apart(after('link'), after('text-disabled'))).toBeGreaterThan(apart(before('link'), before('text-disabled')))
    })

    it('keep visited links apart from new ones, a little closer than usual', () => {
      for (const prefix of ['', 'calm-']) {
        const distance = (color: typeof after): number => apart(color(`${prefix}link-visited`), color(`${prefix}link`))
        expect(distance(after), `${prefix}link`).toBeGreaterThan(0.03)
        expect(distance(after), `${prefix}link`).toBeGreaterThan(0.6 * distance(before))
      }
    })

    it('leave the marker behind words at least as strong against its surface', () => {
      for (const [marker, surface] of [
        ['marker', 'background'],
        ['emphasis-marker', 'surface-emphasis'],
      ])
        expect(contrast(after, marker, surface), marker).toBeGreaterThanOrEqual(contrast(before, marker, surface))
    })

    it.each([
      ['action', 'action-hover'],
      ['selected', 'selected-hover'],
      ['emphasis-action', 'emphasis-action-hover'],
    ])('%s changes under a pointer about as visibly as without it', (role, hover) => {
      expect(contrast(after, hover, role)).toBeGreaterThan(contrast(before, hover, role) * 0.93)
    })

    it('keep the page as it is, never pure black, and running text on a dark page never pure white', () => {
      expect(after('background')).toBe(before('background'))
      expect(after('background')).not.toBe('#000000')
      if (mode === 'dark') expect(after('text')).not.toBe('#ffffff')
    })

    it('keep the hues of errors, warnings, success and information apart', () => {
      const status = ['error', 'warning', 'success', 'info']
      for (const [index, one] of status.entries())
        for (const other of status.slice(index + 1))
          expect(apart(after(one), after(other)), `${one} and ${other}`).toBeGreaterThan(0.08)
    })
  })
}
