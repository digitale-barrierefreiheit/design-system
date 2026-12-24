# Research digest: platforms and tooling for the design system

Status: 17 December 2026. Author: research agent. Scope: technical foundations for the design system of Digitale Barrierefreiheit e.V. Versions below were checked against the npm registry and official release pages on this date, unless marked "verify".

Decisions already taken by the association and used here: native apps use Jetpack Compose and SwiftUI. Inter (self-hosted, OFL) is the screen typeface. Facit is for print only. The manual is written in German and the repository docs in English. After review, the manual goes public as a GitHub Page with the domain design.digitale-barrierefreiheit.org (D-022), with no third-party requests.

---

## 1. Summary: the most important takeaways

1. **Tailwind v4 has no "component" concept that `@apply` understands.** A class written in `@layer components { .card {…} }` is plain CSS. You cannot `@apply card` somewhere else ("Cannot apply unknown utility class"). Only built-in utilities and classes registered with `@utility` can be applied. So our semantic bricks must be composed in one of two ways: in markup (several semantic classes), or from small internal `@utility` helpers.
2. **`@layer components` vs `@utility` is the key architecture choice.** Classes in `@layer components` are always emitted (no tree-shaking). They don't get variants like `md:` or `hover:`, and their order in the cascade is predictable. That fits CMS or Markdown content, precompiled CSS for non-Tailwind consumers, and our rule "no utilities in templates". `@utility` classes are generated only when the scanner finds them. They also accept variants (`md:db-card`), which is something we don't want for semantic classes. **Recommendation: put semantic classes in `@layer components`, built with `@apply`.**
3. **Ship the CSS package as source, not compiled.** The package must **not** contain `@import "tailwindcss"`. The consumer imports Tailwind once and then our package, which avoids a duplicate preflight and duplicate theme. This is also what Tailwind maintainers recommend. For consumers without Tailwind (SaaS customisation, plain HTML, e-mail-like contexts), also publish a precompiled `dist/dbf.css`.
4. **Runtime colour roles need care with `@theme`.** With `@theme inline { --color-surface: var(--dbf-surface) }`, the utility reads `var(--dbf-surface)`, so surfaces and dark mode can override `--dbf-surface`. If you use plain `@theme` with a `var()` reference, overriding the referenced variable on a nested surface has **no effect**. Use one convention and test it.
5. **Tailwind templates-free enforcement is possible.** `source(none)` on the Tailwind import turns off scanning, so utilities typed into templates generate nothing, while `@apply` keeps working. Combine this with a lint rule. This needs to be verified in a spike.
6. **VitePress is in an awkward state.** Stable 1.6.4 dates from August 2025, still uses Vite 5 and has had no release for 16 months. 2.0 is at `2.0.0-alpha.21` (25 Oct 2026, Vite 8, Shiki 4) and still ships breaking changes in alphas (alpha.19 had about 15). **Recommendation: use VitePress 2.0 alpha, pinned exactly, with a fully custom theme built from our own design system.** Use Pagefind for search.
7. **The VitePress default theme isn't a good host for an accessibility association's manual.** Open issues: #5056 (screen reader problems, search modal hard to perceive), #2980 (VoiceOver reads headings verbosely), #3517 (nested interactive controls) and #3804 (sidebar not native `<details>`). Its CSS is also unlayered, so it overrides everything we put in Tailwind layers. A custom theme fixes all of this and lets the manual show the system in use.
8. **DTCG 2025.10 is stable** (W3C Community Group final report, 28 Oct 2025). It has a Format module, a Color module and a new **Resolver module** for modes (light/dark/print). Style Dictionary 5.8.1 supports the 2025.10 colour objects, dimension objects, `duration` and `$root`. It does **not** implement the Resolver module, so we run one Style Dictionary build per mode.
9. **Material 3 in Compose 1.5.0 is stable** (release notes 18 Nov 2026), with most Expressive components graduated. We theme it fully with our own `ColorScheme`, `Typography` (Inter) and `Shapes`. We do **not** adopt Material's dynamic colour or Expressive shape-morphing as part of the brand.
10. **iOS 26 Liquid Glass drew wide criticism for legibility.** Apple added a "Tinted" option in iOS 26.1. Our spec should use our own opaque surfaces for content, allow system glass only for system chrome (navigation and tab bars), and respect Reduce Transparency, Increase Contrast, Reduce Motion, Bold Text and Dynamic Type (`Font.custom(_:size:relativeTo:)`).
11. **Accessibility testing has to be layered.** Use axe-core 4.14.1 with `@axe-core/playwright`, tagged up to `wcag22aa`, with AAA contrast (`color-contrast-enhanced`) added explicitly. Contrast unit tests run on declared token pairs, read straight from the token source. Visual regression runs in a pinned Playwright Docker image, across light, dark, forced-colors, print, 200 % text and 320 px reflow. Stylelint 18 enforces token use and class naming.
12. **Every component gets one page with a fixed structure.** It specifies the component once, platform-neutrally (anatomy, states, behaviour, accessibility, content), and then gives four API tabs: CSS classes, Vue, Compose and SwiftUI.

---

## 2. Findings by topic

### 2.1 Tailwind CSS v4.3 (current: 4.3.5)

**Versions.** `tailwindcss` and `@tailwindcss/vite` are at 4.3.5 (npm). v4.3 was announced 8 May 2026 with scrollbar utilities, `@container-size`, `zoom-*`, `tab-*`, stacked and compound `@variant`, and `--default()` in `@utility`. v4.2 added the `mauve`, `olive`, `mist` and `taupe` palettes, more logical-property utilities (`mbs-*`, `pbe-*`, `inset-s-*`; `start-*`/`end-*` deprecated) and `font-features-*`. v4.1 added `@source not`, `@source inline()`, text shadows, masks, the variants `pointer-coarse`, `inverted-colors`, `noscript` and `user-invalid`, and fallbacks for older browsers. Baseline browsers are Safari 16.4, Chrome 111 and Firefox 128. On 9 Sep 2026 Tailwind Labs announced it is joining Shopify. This doesn't affect usage, but it's worth watching for licence or roadmap news. Sources: https://tailwindcss.com/blog/tailwindcss-v4-3, https://tailwindcss.com/blog/tailwindcss-v4-1, https://github.com/tailwindlabs/tailwindcss/releases, https://tailwindcss.com/docs/compatibility

**Directives** (https://tailwindcss.com/docs/functions-and-directives, https://tailwindcss.com/docs/theme):
- `@theme { --color-x: … }` defines tokens that also **create utilities** (namespaces `--color-*`, `--font-*`, `--text-*`, `--spacing-*`, `--radius-*`, `--shadow-*`, `--breakpoint-*`, `--container-*`, `--ease-*`, `--animate-*` and others). It must be top level. Use `:root` for variables that should not create utilities. `--color-*: initial` clears a namespace and `--*: initial` clears the whole default theme.
  - `@theme inline`: utilities use the variable's *value*. This is needed when a token references another variable, so that the reference resolves at the element.
  - `@theme static`: always emit all variables. By default, only the variables actually used are emitted, which is dangerous for runtime tokens used only in separately processed CSS.
  - `@theme reference`: tokens are usable by utilities but are not emitted. This is what `@reference` relies on. It is mentioned in source and mirrors, not on the main theme page, so verify before using it directly.
- `@utility name {…}` adds a custom utility to the `utilities` layer. It works with variants and is sorted by property count. Functional utilities use `--value()`, `--modifier()` and `--default()`.
- `@variant dark {…}` uses a variant inside your own CSS. Since 4.3 you can stack (`@variant hover:focus`) and combine (`@variant hover, focus`).
- `@custom-variant name (selector-or-media);` or the block form with `@slot`. The website already uses `@custom-variant dark (@media screen and (prefers-color-scheme: dark));`. The `screen` keeps print output light, which is a good choice to keep.
- `@reference "path.css"` imports a stylesheet for reference only. It is required in Vue `<style>` blocks and CSS modules that use `@apply`. `@reference "tailwindcss"` only knows the default theme. Subpath imports (`"#app.css"`) are supported.
- `@source "../node_modules/@dbf/ui"` adds scan paths. `@source not` excludes paths. `@source inline("{hover:,}bg-red-{50,{100..900..100}}")` forces classes to be generated (brace expansion), and `@source not inline()` stops them. `@import "tailwindcss" source(none)` turns off automatic detection, and `source("../src")` sets the base path. The scanner ignores `.gitignore`d files, `node_modules`, CSS and binaries. https://tailwindcss.com/docs/detecting-classes-in-source-files
- `@import "tailwindcss" prefix(tw)` produces classes like `tw:flex tw:hover:bg-x`. Variables are emitted as `--tw-…`, and theme definitions are written without the prefix. https://tailwindcss.com/docs/upgrade-guide
- Individual layers can be imported instead of the whole of Tailwind:
  `@layer theme, base, components, utilities; @import "tailwindcss/theme.css" layer(theme); @import "tailwindcss/preflight.css" layer(base); @import "tailwindcss/utilities.css" layer(utilities);`
  Import options go on the matching file (`theme(static)`, `prefix(tw)`, `source(none)`). https://tailwindcss.com/docs/preflight
- Functions: `--alpha(var(--c) / 50%)` compiles to `color-mix(in oklab, …)`. `--spacing(4)` compiles to `calc(var(--spacing) * 4)`. Since 4.3.1, `m-1` compiles to `var(--spacing)`.

**`@apply` inside semantic classes: behaviour and pitfalls**
- Variants work inside `@apply`: `@apply hover:underline dark:text-x print:hidden focus-visible:outline-3`. Note that `hover:` compiles to `@media (hover: hover) { &:hover }`, so touch devices never see hover styles. That is fine, but hover must never carry information. `dark:` follows our custom variant.
- **You cannot `@apply` a class from `@layer components`.** Classes are no longer registered as utilities. To share a fragment, define it as `@utility` (for example `@utility dbf-focus-ring {…}`) and `@apply` it. Sources: upgrade guide; discussion https://github.com/tailwindlabs/tailwindcss/discussions/16278
- Cascade: native `@layer theme, base, components, utilities`. Utilities always beat components, whatever the specificity. **Unlayered CSS beats every layer.** This matters with VitePress's default theme, third-party widgets and CMS CSS.
- Tailwind's own guidance is that `@apply` is costly in per-component `<style>` blocks. Each block is a separate Tailwind run and needs `@reference`. Tailwind recommends `var(--token)` there instead (https://tailwindcss.com/docs/compatibility). For us: **keep `@apply` in the central package CSS. In Vue `<style scoped>`, prefer `var(--dbf-…)`.**
- Overriding the `--color-x` that a nested scope references only works when the utility reads that same variable. Two blog posts describe how mixing `@theme`, `@theme inline` and nested overrides breaks dark mode or surface contrast:
  - https://dev.to/forrestmiller/tailwind-v4-dark-mode-the-theme-vs-theme-inline-gotcha-that-broke-my-contrast-tests-3p3o
  - https://dev.to/7onic/design-to-code-6-when-theme-inline-killed-my-dark-mode-blp
  The shadcn pattern avoids this: runtime variables in their own namespace (`--dbf-surface`), mapped with `@theme inline { --color-surface: var(--dbf-surface) }`.
- Preflight: unstyled lists lose their list semantics in VoiceOver/Safari. The docs recommend `role="list"`. Our base layer should restore list styles inside text content (`.dbf-prose`).

**Shipping a package to other Tailwind v4 projects.** Maintainer guidance in https://github.com/tailwindlabs/tailwindcss/discussions/19398:
- Ship uncompiled CSS and don't `@import "tailwindcss"` in the package.
- Add `@source` for any package templates (only relevant if the package itself had markup with utilities, which ours won't).
- Theme tokens can be shared as a plain CSS file with `@theme` (https://tailwindcss.com/docs/theme#sharing-across-projects).
- Separately processed files (Vue `<style>`) need `@reference "@dbf/design-system/reference.css"`. That file should contain only `@theme`/`@custom-variant`/`@utility` and **no** emitted rules, so nothing is duplicated.

### 2.2 VitePress (stable 1.6.4; next 2.0.0-alpha.21)

**Status.** npm shows 1.6.4 as `latest` (5 Aug 2025; depends on Vite ^5.4, Shiki 2, MiniSearch 7) and `2.0.0-alpha.21` as `next` (25 Oct 2026; Vite ^8.3, Shiki 4, focus-trap 8, DocSearch 4). Alphas have shipped every 1–2 months in 2026 (alpha.16 Jan, alpha.17 Mar, alpha.18 Jul, alpha.19 Aug, alpha.20 Sep, alpha.21 Oct). Breaking changes are still landing:
- alpha.18: Vite 8.
- alpha.19: markdown-it plugins switched to `@mdit/*`, `codeCopyButton` options, `useData().hash` removed, a new normalize layer, include URL rebasing, and removal of deprecated theme options.
- Earlier alphas: `useLayout` replaced `useSidebar`, `vp-code` classes removed, and `postcssIsolateStyles` changed.
Most of these changes concern the default theme and Markdown configuration. Native RTL arrived in alpha.21. Sources: https://github.com/vuejs/vitepress/releases, https://github.com/vuejs/vitepress/blob/main/CHANGELOG.md

**Custom vs. extended theme** (https://vitepress.dev/guide/custom-theme, https://vitepress.dev/guide/extending-default-theme)
- A custom theme is `{ Layout, enhanceApp?, setup?, extends? }`. You keep routing, Markdown and Shiki, the `useData()` runtime (`page`, `frontmatter`, `theme`, `site`, `lang`), `<Content />`, build-time data loaders, `createContentLoader`, i18n `locales`, the sitemap, `lastUpdated` and Vue in Markdown.
- You **lose** the default theme's nav, sidebar, outline (TOC), prev/next pager, appearance toggle, local search UI, edit link, 404 page, home layout and the custom-container styles. You can still configure `themeConfig` freely and read it in your own layout.
- Extending the default theme gives you CSS variables (`--vp-c-brand-1` and so on), `vitepress/theme-without-fonts`, about 30 layout slots and component overrides through Vite aliases. Internal component names "may change between minor releases".

**Default theme accessibility** (issues open on 17 Dec 2026):
- #5056: no `aria-current`, logo alt text, the local search popup hard to perceive with screen readers, nav lists, social links.
- #2980: VoiceOver reads headings verbosely because of the anchor links.
- #3517: interactive controls nested inside each other.
- #3804: sidebar groups are not native `<details>`.
- #2085: navbar behaviour is inconsistent.
Many earlier problems were fixed (focus handling in the router, reduced motion, code blocks reachable by keyboard, skip-link label). The default theme also has a translucent nav with blur, and Inter and its colours are part of VitePress's own identity.

**Tailwind v4 integration.** `vite: { plugins: [tailwindcss()] }` in `.vitepress/config.ts`, plus `import './style.css'` in the theme entry. The scanner finds `.md` and `.vue` under the project root. `.vitepress/cache` and `dist` must be gitignored. `@tailwindcss/vite` accepts Vite ^5.2 through ^8, so it works with both VitePress lines.

**Live examples.** Markdown can contain Vue components and `<script setup>`. Global registration happens in `enhanceApp`. To isolate example CSS from the doc styles, use the `::: raw` container or `class="vp-raw"`, together with `postcssIsolateStyles()` from `vitepress` in `postcss.config.mjs` (default `includeFiles: [/vp-doc\.css/, /base\.css/]`) (https://vitepress.dev/guide/markdown#raw). With a custom theme we control the doc styles ourselves, so isolation becomes a design choice. Recommendation: an `<Example>` component that renders the live example, its HTML/Vue/Compose/Swift code tabs, and a theme switcher (light/dark/print/forced colours). Examples can also be rendered in an `<iframe srcdoc>` with only the package CSS, which isolates them fully and allows per-example `prefers-color-scheme` emulation.

**Search.**
- Built-in `provider: 'local'` uses MiniSearch (fuzzy and prefix search, `translations` per locale, `search: false` in frontmatter). Its modal is the one criticised in #5056.
- Algolia DocSearch is a third-party service, which conflicts with "no third-party requests".
- **Pagefind 1.6.0** (npm) indexes the built HTML after the build. It supports German stemming and UI translations based on `<html lang>`. Since 1.5 it has a **Component UI** made of web components (`<pagefind-modal>`, `<pagefind-searchbox>`, `<pagefind-input>`/`<pagefind-results>`, filters), documented as following the WAI-ARIA modal, combobox and listbox patterns: focus returns to the trigger, results are announced in live regions, and theming uses `--pf-*` variables. Dark mode is not automatic, so we must set the variables in our own media query. It is fully self-hosted. Sources: https://pagefind.app/, https://pagefind.app/llms-component-ui.txt, https://pagefind.app/docs/multilingual/
- Recommendation: Pagefind, ideally `<pagefind-input>` + `<pagefind-results>` on a dedicated `/suche/` page, plus a simple header trigger. A plain search page is more robust for screen readers than any modal. Run our own NVDA and VoiceOver checks.

**i18n.** `locales` with `root` (`lang: 'de-DE'`), per-locale `themeConfig`, `title` and `description`, and the Markdown container labels (https://vitepress.dev/guide/i18n). The manual is German-only for now, so set `lang: 'de-DE'` at root and keep strings in one place to allow an English locale later.

**Alternatives (brief)**

| Tool | Version (npm) | Fit for us |
|---|---|---|
| Storybook | 11.0.7 (Dec 2026; focus on "agent experience", CSF 4 factories) | Very good component workbench with an a11y addon and interaction tests. Weak for long-form brand, print and editorial guidelines, and its UI is not ours. A good *later* complement in the separate implementation project, not for the manual. |
| Astro Starlight | 0.43.3 (still 0.x) | Strong accessibility record, built-in Pagefind, i18n. But Astro rather than Vue, so live Vue examples need islands, and the theme is Starlight's. Viable runner-up. |
| Nuxt Content 3.17 / Docus 5.15 | — | Same stack as the website. Docus is built on Nuxt UI, whose look we would fight. Nuxt Content plus our own layout is possible but heavier than VitePress for a docs site. |
| Histoire | 1.0.0-beta.7 | Vue story tool, still beta and in slow development. Not recommended. |
| zeroheight | SaaS | Easy for non-developers. But it's a third-party host, paid, has limited control over accessibility, and can't be versioned in Git. Conflicts with the decisions. |

### 2.3 Design tokens: DTCG 2025.10 and Style Dictionary 5

**Spec.** First stable version **2025.10**, announced 28 Oct 2025 (https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/). It has three modules: Format (https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/), Color, and Resolver (https://www.w3.org/community/reports/design-tokens/CG-FINAL-resolver-20251028/). Index: https://www.designtokens.org/tr/2025.10/

**Format essentials**
- Files use `.tokens.json` and the media type `application/design-tokens+json`.
- A token is any object with `$value`. Optional keys are `$type` (inherited from groups, and tools must not guess it), `$description`, `$deprecated` (boolean or string) and `$extensions` (reverse-domain keys, which tools must preserve).
- Groups are objects without `$value`. `$root` is a group's base token, and `$extends` inherits a group.
- Aliases are written `"{color.brand.blue}"`. A JSON Pointer `$ref` reaches individual properties.
- Types: `color`, `dimension` (`{"value": 1.5, "unit": "rem"}`, unit `px` or `rem`), `fontFamily`, `fontWeight`, `duration` (`{"value":200,"unit":"ms"}`), `cubicBezier` and `number`. Composite types: `strokeStyle`, `border`, `transition`, `shadow`, `gradient` and `typography`.
- A colour is `{"colorSpace":"srgb","components":[0.11,0.44,0.72],"alpha":1,"hex":"#1d71b8"}`.

**Resolver.** A `.resolver.json` lists `sets` (sources merged in order) and `modifiers`, each with `contexts` such as `theme: {light, dark}` and a `default`. A `resolutionOrder` says which wins. An input like `{"theme":"dark"}` selects the context. This is the standard way to model light, dark, print, high-contrast and similar modes.

**Style Dictionary.** 5.8.1 (16 Dec 2026), requires Node ≥ 22. DTCG has been first-class since v4. In v5:
- 5.3.0: 2025.10 colour objects.
- 5.4.0: dimension objects.
- 5.7.0: `duration` and `$root` naming.
- 5.8.1: composite tokens are no longer split.
Source: https://github.com/style-dictionary/style-dictionary/blob/main/CHANGELOG.md

The docs say full 2025.10 support is "a work in progress" (https://styledictionary.com/info/dtcg/). The **Resolver module is not supported**, so run a build per mode with `source`/`include`, or write a small resolver step. Relevant built-in formats (https://styledictionary.com/reference/hooks/formats/predefined/):
- `css/variables`, with `selector`, `outputReferences` and `outputReferenceFallbacks`
- `compose/object` (Kotlin `object`), plus the 5.1 `size/compose/{sp,dp}` transforms
- `ios-swift/class.swift`, `enum.swift` and `any.swift`; with `import: 'SwiftUI'` and the SwiftUI colour transform you get `Color`
- `json/nested` and `json/flat`
A **Tailwind `@theme` block needs a custom format**, which is about 20 lines.

**Tiers.** Use three tiers, each in its own file folder:
- **Primitive** (`color.blue.600`, `space.4`, `font.family.inter`): never used directly in products.
- **Semantic** (`color.surface.default`, `color.text.default`, `color.text.on-brand`, `color.border.strong`, `color.focus.ring`, `space.section`, `type.heading.1`): this is the API that products use. The light, dark and print modes switch only this tier.
- **Component** (`button.primary.background`): add these only where a component needs a value of its own.

Record accessibility metadata in `$extensions`, for example `"org.digitale-barrierefreiheit": {"contrast": {"against": "{color.surface.default}", "min": 7}}`. Tests can then read the pairs directly from the token source.

**Modes.** Light is the default in `:root`. Dark goes in `@media screen and (prefers-color-scheme: dark)`, matching the website. Optionally add a `[data-theme]` override for the manual's example switcher. **Print** is its own mode for print CSS, PDF and office templates: a CMYK-safe palette, pure-black text, no dark backgrounds, and `pt` sizes generated by a print transform. A **forced-colors** mode isn't a token mode; it is handled with `@media (forced-colors: active)` rules using system colours.

### 2.4 Android: Jetpack Compose and Material 3

- `androidx.compose.material3:material3` **1.5.0 is stable** (notes dated 18 Nov 2026). 1.6.0-alpha03 is out (16 Dec 2026). Expressive APIs graduated in the 1.5 alphas: `ButtonGroup`, `SplitButton`, `FloatingToolbar`, flexible app bars, expressive list items and `TextField` styling, `MaterialTheme.motionScheme` (with `LocalMotionScheme` deprecated), and expressive colour schemes. `LoadingIndicator` and `MaterialShapes` are still experimental. `Slider` has a breaking API change. Press coverage calls Material 3 Expressive "stable", with Material 2 deprecated in Dec 2026 (AndroidHeadlines). Source: https://developer.android.com/jetpack/androidx/releases/compose-material3. Look up the matching Compose BOM when the implementation project starts.
- **Brand theme.** `MaterialTheme(colorScheme = DbfLightColors / DbfDarkColors, typography = DbfTypography, shapes = DbfShapes)`. Build `ColorScheme` from our semantic tokens (`primary`, `onPrimary`, `surface`, `onSurface`, `surfaceContainer*`, `outline`, `error`, and so on) and map every role explicitly so nothing falls back to the Material baseline. **Turn off dynamic colour** (`dynamicLightColorScheme`), because it replaces the brand colours. Typography uses `FontFamily(Font(R.font.inter_…, FontWeight.…))` across all 15 M3 text styles, sized in `sp`. Extra brand roles that M3 doesn't have (focus ring, brand yellow, "on-highlight") go in a `CompositionLocal` such as `LocalDbfColors`.
- **Font scaling.** Android 14 and later scale fonts nonlinearly up to 200 %. Use `sp` for text and line height, never `dp` and never fixed-height text containers. Test at 200 %. Line height must be in `sp` (or `em`) so it scales proportionally.
- **Semantics/TalkBack.** Use `Modifier.semantics { contentDescription; role; stateDescription; heading() }`, `mergeDescendants` for cards, `clearAndSetSemantics` for decorative content, `liveRegion` for status messages, `traversalIndex` only as a last resort, and `customActions` instead of swipe-only gestures.
- **Touch targets.** At least 48 × 48 dp. Material components enforce this through `minimumInteractiveComponentSize()`. Our custom components must do the same.

### 2.5 iOS: SwiftUI and HIG on iOS 26

- **Liquid Glass** (iOS 26, 2025) is a translucent, refractive material used for navigation, tab bars, toolbars and controls. Developers and users criticised it widely for low legibility and contrast (Apple Developer Forums thread 811219; MacRumors, 17 Sep 2025; heise). Apple's answers are: Reduce Transparency, Increase Contrast and, from **iOS 26.1**, a **"Tinted"** Liquid Glass option with more opacity. Spec rule for us:
  - Content surfaces are always opaque brand surfaces.
  - Standard system bars may keep system glass, but text on glass must meet contrast under the "Clear" setting.
  - Never put long text or brand colour fields on glass.
  - Custom `.glassEffect()` is only allowed for floating controls, and must provide a solid fallback when `accessibilityReduceTransparency` is true.
- **Dynamic Type with Inter.** `Font.custom("Inter", size: 17, relativeTo: .body)` scales with the user's text size, including the accessibility sizes (up to about 310 % for body). Use `@ScaledMetric(relativeTo: .body)` for spacing and icon sizes. Layouts must reflow from `HStack` to `VStack` at `dynamicTypeSize.isAccessibilitySize`, using `ViewThatFits`.
- **Environment flags to honour:**
  - `accessibilityReduceTransparency`
  - `colorSchemeContrast == .increased`, which should switch to the high-contrast token set
  - `accessibilityReduceMotion`, which should swap motion for cross-fades
  - `legibilityWeight == .bold` (Bold Text), which means one Inter weight step up
  - `accessibilityDifferentiateWithoutColor`
  - `accessibilityShowButtonShapes`
  Asset-catalog colours support "High Contrast" appearances, so generate them from tokens.
- **VoiceOver.** Use `.accessibilityLabel`, `.accessibilityHint` (sparingly), `.accessibilityValue`, `.accessibilityAddTraits(.isHeader / .isButton / .isSelected)`, `.accessibilityElement(children: .combine)`, `.accessibilityActions`, `.accessibilityRotor` for long lists, and `AccessibilityNotification.Announcement`.
- **Touch targets.** At least **44 × 44 pt** (HIG). Use `.contentShape()` to enlarge hit areas.

### 2.6 Vue 3.5 / Nuxt 4.7 component API conventions

Versions: `vue` 3.5.47, `nuxt` 4.7.1.
- Use `<script setup lang="ts">` throughout. `defineProps<Props>()` with **reactive props destructure** gives defaults (`const { variant = 'primary' } = defineProps<…>()`, stable since 3.5). Use typed `defineEmits<{ close: [] ; 'update:open': [value: boolean] }>()`, typed `defineSlots<{ default(): any; icon?(): any }>()` and `defineModel<boolean>('open')` for `v-model:open`, stable since 3.4.
- Vue 3.5 adds **`useId()`**, which gives SSR-stable ids for `aria-labelledby`/`aria-describedby`/`for`. Nuxt 4 uses it as well. Vue 3.5 also adds `useTemplateRef()` and `defineOptions({ inheritAttrs: false })`, which forwards attrs to the real control rather than to the wrapper.
- Naming: components are PascalCase with a namespace (`DbfButton`, `DbfTextField`). Props are camelCase in the API and kebab-case in templates. Events are past-tense or `update:*`. Boolean props are positive (`disabled`, `loading`, never `notX`).
- Accessibility API conventions for the spec:
  - Native elements first (`<button>`, `<a>`, `<dialog>`, `<details>`).
  - A required `label` for controls. Icon-only buttons need an `aria-label`, and the prop is not optional there.
  - `description` / `error` props wired to `aria-describedby`, with `aria-invalid`.
  - Prefer `as`/`href` props to choose between link and button, and never put a `role="button"` on an `<a>`.
  - `loading` exposes `aria-busy` and a live-region message.
  - No `tabindex > 0`.
  - Dialogs and drawers manage focus (return focus to the trigger) and use native `<dialog>` with `showModal()`. In Safari the focus returns by itself only after a key ([overlays.md](overlays.md), section 4).

### 2.7 How leading design systems document components

From reviewing Material 3, Fluent 2, Atlassian, Shopify Polaris, Adobe Spectrum 2, the GOV.UK Design System, the Porsche Design System and Deutsche Telekom Scale:
- GOV.UK uses "When to use / When not to use / How it works / Research on this component / Accessibility", and is strongest on evidence and plain language.
- Material and Spectrum use separate Overview / Specs / Guidelines / Accessibility tabs, with anatomy diagrams and numbered parts.
- Fluent and Spectrum keep per-platform implementation tabs (Web, iOS, Android) under one usage page.
- Polaris and Atlassian give content (UX writing) guidelines their own section and list do/don't pairs with images.
- Porsche and Telekom Scale (web components) show a live playground with framework tabs and a property/event/slot table generated from the source.
- All of them link related components and keep a changelog or status badge per component.

**Recommended page template.** Use one Markdown page per component, with frontmatter `status: entwurf | beta | stabil | veraltet`, `version` and `platforms`:
1. **Kurzbeschreibung + Live-Beispiel** (one sentence plus a rendered default example)
2. **Wann verwenden / Wann nicht** (with alternatives linked)
3. **Anatomie** (numbered diagram; part names reused in the APIs)
4. **Varianten** (purpose of each, rendered)
5. **Größen und Abstände** (tokens referenced by name)
6. **Zustände** (default, hover, focus-visible, active, disabled, loading, error, selected; plus dark, forced colours and print)
7. **Verhalten** (interaction, keyboard map table, touch, responsive and reflow, motion and reduced motion)
8. **Barrierefreiheit** (semantics or role, name and description, keyboard, screen reader output per platform, contrast values from tokens, target sizes, WCAG criteria covered, known limitations)
9. **Inhaltliche Richtlinien** (wording, length, Leichte or Einfache Sprache hints, gendering policy)
10. **Do / Don't** (paired visual examples)
11. **API: CSS-Klassen** (class list, modifiers and states, required markup and ARIA, HTML snippet)
12. **API: Vue/Nuxt** (props, events, slots and v-model table; usage example)
13. **API: Jetpack Compose** (signature, parameters, semantics, example)
14. **API: SwiftUI** (initialisers, modifiers, accessibility, example)
15. **Design-Tokens** (component and semantic tokens used)
16. **Verwandte Komponenten**, **Änderungshistorie**, **Quellen/Forschung**

Sections 1–10 are platform-neutral and come first. 11–14 are code tabs, which can also be generated from a single YAML/JSON component spec so that the tables stay in sync across platforms.

### 2.8 Accessibility testing tooling

- **axe-core 4.14.1 + `@axe-core/playwright` 4.14.1 + `@playwright/test` 1.66.0.** Use `new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'])`. AAA in axe is limited (`wcag2aaa` covers rules like `color-contrast-enhanced` and `identical-links-same-purpose`), and these are off by default, so enable them explicitly with `.withRules([...])` or `options({ rules: { 'color-contrast-enhanced': { enabled: true } } })` and verify in a spike. Run axe on every manual page and on every example in each state: light, dark (`page.emulateMedia({ colorScheme: 'dark' })`), `forcedColors: 'active'` and `reducedMotion: 'reduce'`. Automated checks catch only part of the WCAG issues, so the manual and each component page also need a manual test protocol (keyboard, NVDA+Firefox, VoiceOver+Safari, TalkBack, iOS VoiceOver, 200 % and 400 % zoom).
- **Contrast unit tests (Vitest).** Read the DTCG semantic tokens for each mode. For every pair declared in `$extensions` (text on surface, icon on surface, border on surface, focus ring on surface and on brand), compute the WCAG 2.x ratio with `colorjs.io` or `culori`. Assert ≥ 4.5 (text AA), ≥ 7 (our AAA target for body text), and ≥ 3 for UI components and focus indicators (SC 1.4.11 and 2.4.13). APCA (WCAG 3 draft) can be reported for information only, not as a gate.
- **Visual regression.** Use Playwright `toHaveScreenshot()` in the official Docker image `mcr.microsoft.com/playwright:v1.66.0-noble`, so fonts render the same everywhere (Docker is available). Cover these matrices:
  - light, dark, forced-colors and print (`emulateMedia({ media: 'print' })`, plus `page.pdf()` for print templates)
  - viewport 320 CSS px (reflow, SC 1.4.10)
  - text-spacing override (SC 1.4.12, by injecting the bookmarklet CSS)
  - 200 % font size
- **Stylelint 18.2.0 + `stylelint-config-standard` 41.1.0.**
  - `at-rule-no-unknown` / `at-rule-no-deprecated` should ignore `theme`, `utility`, `variant`, `custom-variant`, `apply`, `reference`, `source` and `plugin`.
  - `selector-class-pattern` enforces the `dbf-` namespace and BEM-like modifiers.
  - `color-no-hex` and `declaration-property-value-disallowed-list` in component CSS force tokens.
  - `unit-disallowed-list: ['px']` for `font-size` and `line-height`.
  - `declaration-no-important`.
  - A plugin such as `stylelint-declaration-strict-value` (verify its version) forces `var(--dbf-*)` for colour, spacing and font properties.
  - An accessibility plugin (e.g. `@double-great/stylelint-a11y`, verify it is maintained) adds `no-outline-none` and `media-prefers-reduced-motion`.
  - A custom rule or test checks that every `:focus-visible` style exists and that `:hover` never comes without `:focus-visible`.
- **Template guard.** An ESLint rule or a simple CI grep fails when Tailwind utility patterns appear in `class=""` of example templates, enforcing "semantic classes only".

---

## 3. Recommendations for the repository architecture

```
design-system/
├─ tokens/                      # DTCG 2025.10 source (single source of truth)
│  ├─ primitive/*.tokens.json   # color, space, type, radius, motion
│  ├─ semantic/{light,dark,print,high-contrast}.tokens.json
│  ├─ component/*.tokens.json
│  └─ dbf.resolver.json         # documents modes; build reads it via a small script
├─ packages/
│  ├─ tokens/   build/ → dist/css, dist/tailwind, dist/compose, dist/swift, dist/json
│  └─ css/      src/{index,reference,base,components/*}.css  (source CSS, no Tailwind import)
│               dist/dbf.css (precompiled for non-Tailwind consumers)
├─ docs/        VitePress 2 (exact pin), custom theme, German content, Pagefind
├─ specs/components/*.yaml      # platform-neutral component specs → API tables
├─ tests/       contrast (vitest), a11y + visual (playwright, docker)
└─ assets/      fonts (Facit print, Inter web), logos
```

**Style Dictionary config sketch** (one build per mode):

```js
// packages/tokens/build.mjs
import StyleDictionary from 'style-dictionary'
const modes = { light: ':root', dark: ':root', print: ':root', 'high-contrast': ':root' }
for (const mode of Object.keys(modes)) {
  const sd = new StyleDictionary({
    source: ['tokens/primitive/**/*.tokens.json', `tokens/semantic/${mode}.tokens.json`,
             'tokens/component/**/*.tokens.json'],
    usesDtcg: true,
    log: { verbosity: 'verbose', errors: { brokenReferences: 'throw' } },
    platforms: {
      css: { transformGroup: 'css', prefix: 'dbf', buildPath: 'dist/css/',
        files: [{ destination: `${mode}.css`, format: 'css/variables',
          filter: (t) => t.path[0] !== 'primitive' || mode === 'light',
          options: { selector: ':root', outputReferences: true } }] },
      compose: { transformGroup: 'compose', buildPath: 'dist/compose/',
        files: [{ destination: `DbfTokens${cap(mode)}.kt`, format: 'compose/object',
          options: { className: `DbfTokens${cap(mode)}`, packageName: 'org.digitalebarrierefreiheit.design' } }] },
      swift: { transformGroup: 'ios-swift', buildPath: 'dist/swift/',
        files: [{ destination: `DbfTokens${cap(mode)}.swift`, format: 'ios-swift/enum.swift',
          options: { import: 'SwiftUI', className: `DbfTokens${cap(mode)}` } }] },
    },
  })
  await sd.buildAllPlatforms()
}
// A custom format 'tailwind/theme' (light build only) writes:
// @theme inline { --color-surface: var(--dbf-color-surface-default); --font-sans: var(--dbf-font-family-sans); … }
```

Then a small assembler wraps the mode files: `light` as `:root{}`, `dark` inside `@media screen and (prefers-color-scheme: dark){:root{}}` plus `[data-dbf-theme=dark]`, `print` inside `@media print{}`, and `high-contrast` inside `@media (prefers-contrast: more){}`.

**Tailwind package entry** (`packages/css/src/index.css`, consumed as source):

```css
/* @dbf/design-system — do NOT @import "tailwindcss" here */
@import "./reference.css";          /* theme + variants + internal helpers, emits nothing */
@import "../../tokens/dist/css/tokens.css" layer(theme); /* runtime vars, all modes */
@import "./base.css" layer(base);   /* typography, lists in .dbf-prose, focus-visible */
@import "./components/button.css";  /* each file: @layer components { … } */
@import "./components/card.css";
```

```css
/* packages/css/src/reference.css — safe for @reference in Vue <style> */
@custom-variant dark (@media screen and (prefers-color-scheme: dark));
@theme inline {
  --color-*: initial;                       /* only brand colours exist */
  --color-surface: var(--dbf-color-surface-default);
  --color-text: var(--dbf-color-text-default);
  --color-brand: var(--dbf-color-brand-blue);
  --font-sans: var(--dbf-font-family-sans);  /* Inter */
}
@utility dbf-focus-ring {                    /* shared fragment, @apply-able */
  outline: 3px solid var(--dbf-color-focus-outer);
  outline-offset: 2px;
  box-shadow: 0 0 0 6px var(--dbf-color-focus-inner);
}
```

```css
/* packages/css/src/components/button.css */
@layer components {
  .dbf-button {
    @apply inline-flex min-h-12 items-center gap-2 rounded-md px-5 font-semibold
           bg-brand text-(--dbf-color-text-on-brand) focus-visible:dbf-focus-ring
           print:border print:bg-transparent print:text-black;
    @variant hover { background: var(--dbf-color-brand-blue-strong); }
    @media (forced-colors: active) { border: 2px solid ButtonText; }
  }
  .dbf-button--secondary { @apply bg-surface text-brand border-2 border-current; }
}
```

**Consumer (Nuxt website, VitePress docs):**

```css
/* app/assets/css/main.css */
@import "tailwindcss" source(none);   /* no utilities from templates → semantic classes only */
@import "@dbf/design-system";         /* source CSS, compiled by the consumer */
```

```vue
<style scoped>
@reference "@dbf/design-system/reference.css";
.local-tweak { margin-block: var(--dbf-space-section); } /* prefer var() over @apply here */
</style>
```

**VitePress custom theme skeleton:**

```ts
// docs/.vitepress/config.ts
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  lang: 'de-DE', title: 'Design-System', cleanUrls: true,
  themeConfig: { nav: [...], sidebar: {...} },   // read by our own components
  vite: { plugins: [tailwindcss()] },
  // build: `vitepress build docs && pagefind --site docs/.vitepress/dist`
})
```

```ts
// docs/.vitepress/theme/index.ts
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'          // skip link, header, nav, sidebar, outline, footer
import Example from './components/Example.vue'
import './style.css'                       // @import "tailwindcss" source(none); @import "@dbf/design-system";
export default { Layout, enhanceApp({ app }) { app.component('Example', Example) } } satisfies Theme
```

`Layout.vue` uses `useData()` (`page`, `frontmatter`, `theme`), and shows `<Content />` inside `<main id="inhalt">`. Native `<details>` handles sidebar groups, the active link gets `aria-current="page"`, and the outline is built from `page.headers` in `<nav aria-label="Auf dieser Seite">`. A plain link leads to `/suche/` (Pagefind Component UI). There is no JS-only navigation state.

**Playwright axe test sketch:**

```ts
for (const scheme of ['light', 'dark'] as const) test(`a11y ${scheme}`, async ({ page }) => {
  await page.emulateMedia({ colorScheme: scheme })
  await page.goto('/komponenten/button')
  const r = await new AxeBuilder({ page })
    .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'])
    .options({ rules: { 'color-contrast-enhanced': { enabled: true } } }).analyze()
  expect(r.violations).toEqual([])
})
```

Further recommendations:
- Pin exact versions (`vitepress@2.0.0-alpha.21`, `tailwindcss@4.3.5`) and use Renovate or Dependabot for controlled updates.
- Self-host Inter as WOFF2 subsets with `font-display: swap` and preload.
- Never load Google Fonts or other CDN resources (no third-party requests).
- Keep Facit outside the web bundle, because of the Adobe Fonts licence.

---

## 4. Risks and open questions

1. **VitePress 2 alpha in production.** Breaking changes are still landing (last big batch Aug 2026), and there is no announced date for 2.0 stable. A custom theme limits the risk to core and Markdown APIs. The alternative is 1.6.4: stable, but frozen since Aug 2025 on Vite 5, which is outside Vite's current support window. **Decision needed: 2.0 alpha with an exact pin (recommended), or 1.6.4.**
2. **`@layer components` vs `@utility` for semantic classes.** The recommendation is `@layer components`, which is always emitted and has no variants. Cost: the full brick set ships everywhere (likely 20–60 KB, gzip much smaller). **Confirm with the maintainers.**
3. **`source(none)` as the "no utilities in templates" guard** needs a spike to confirm that `@apply` and `@source inline()` still work, and how the website migration goes. The website currently uses utilities in templates, so migration effort has to be estimated. The website could stay mixed at first, with the guard only in docs examples.
4. **The Style Dictionary resolver gap** means our own mode assembly script. Watch Style Dictionary releases for Resolver support, and keep `dbf.resolver.json` as the documented contract.
5. **Precompiled `dist/dbf.css`.** Do non-Tailwind consumers (SaaS customisation, newsletters, Pagefind) need a stable public class contract with semver? Proposal: yes, version the class API like a component API.
6. **Material 3 mapping.** M3 has about 30 colour roles and our brand palette is small. Someone has to decide how surface containers and tonal roles map, and whether Expressive motion is allowed (proposal: standard motion scheme, honour "remove animations").
7. **iOS Liquid Glass policy.** Proposal: system bars only, content always opaque. Behaviour after iOS 26.1 "Tinted" and in iOS 27 is unverified.
8. **axe AAA coverage.** How rules tagged `wcag2aaa` behave with `withTags` vs explicit enabling must be verified. AAA criteria are mostly manual (2.4.13 focus appearance, 1.4.6 enhanced contrast is automated).
9. **Pagefind in VitePress dev mode.** The index exists only after the build, so the dev server needs a fallback message. The accessibility of the Component UI with NVDA and VoiceOver must be checked by us.
10. **Tailwind Labs joining Shopify (Sep 2026).** No impact seen yet. Monitor the licence and roadmap.
11. **Unverified items:**
    - the `@theme reference` option documentation
    - the maintenance status of the stylelint a11y plugins
    - whether `MaterialExpressiveTheme` exists in Compose Material 3 1.5.0 or only `MaterialTheme` with expressive schemes
    - the exact Compose BOM version
