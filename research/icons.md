# Research digest: icons and symbols

Status: 18 December 2026. Author: research agent. Scope: the evidence and the technical basis for a manual page on icons ("Symbole") and for shipping icons in the CSS package `@digitale-barrierefreiheit/css`, from sources that also serve Vue/Nuxt, Jetpack Compose and SwiftUI.

Library facts were checked on 17 and 18 December 2026 against the npm registry, the projects' GitHub repositories and the `@iconify-json/*` data packages. Rendering experiments ran in Chromium 1259 through Playwright 1.66 on this machine: forced colours were emulated per browser context (`browser.newContext({ forcedColors: 'active', colorScheme })`; `page.emulateMedia` did not apply the forced palette reliably), print was tested as PDF, and what assistive technology receives was read from the accessibility tree (`Accessibility.getFullAXTree`). Firefox and Safari were not tested.

Evidence grades follow `ux-psychology.md`: **strong** (replicated research or a normative standard), **moderate** (several studies or official platform guidance), **weak** (a single study or practitioner consensus). Standards the association does not buy (D-038) are cited from free secondary sources and marked as such.

---

## 1. Summary: recommendations

1. **Words first.** An icon stands next to a visible word that says the same thing. Icon-only controls are allowed only for a short, closed list of actions that people recognise without text (close, search, print, home). Even then they need an accessible name, a tooltip on hover and focus, and a target of 44 × 44 CSS px (48 dp, 44 pt). Everything else gets a visible label, including share, settings, favourites and "more". (Section 2.1, 2.3.)
2. **One meaning, one icon.** Icons are named by meaning (`close`, `external`, `status-error`), not by shape (`x`, `arrow-up-right`). A manifest maps each meaning to exactly one glyph. This enforces WCAG 3.2.4 and COGA's consistency rule on the website, in print and in the apps. (2.3, 5.6.)
3. **No decorative icons.** No icons as bullets, in headings, on rows of feature cards, next to key figures, or as emoji. Icons do work: controls, status, wayfinding, file types and access information. (2.9.)
4. **Library: Tabler Icons (MIT); runner-up: Lucide (ISC).** Tabler uses the construction our own icons already use and has the best accessibility coverage among the stroke sets. It also has filled variants for selected states, an official Vue package and releases every few days. (Section 3.)
5. **Own icons join Tabler on its construction:** 24-unit grid, 2-unit stroke, round caps and joins, 2 units of padding, circles of radius 9, `currentColor`. The five status icons in `packages/css/icons/` already follow it. (5.7.)
6. **Ship icons as generated CSS mask classes** (`.icon` plus `.icon-<meaning>`, with URL-encoded SVG data URIs), generated from one manifest that lists only the icons the system uses. The same build writes clean SVGs for the component library, `ImageVector`s for Compose and custom SF Symbols for SwiftUI. Not recommended: the Iconify Tailwind plugin, icon fonts, monochrome icons as `<img>`. (Section 5.)
7. **Fix forced colours for icons inside links and controls.** The package's `icon-mask` already survives contrast themes and print, but it paints every icon in `CanvasText`. Inside links the icon must be `LinkText`, and inside disabled controls `GrayText`. Verified in 5.2; the CSS is in 5.4.
8. **Size and weight:** icons are 1.25 em next to labels, where the 2-unit stroke balances Inter SemiBold. Use one stroke weight. Icons are never smaller than 1 em and align with the first line of a label. (2.6.)
9. **Native apps keep the platform's own symbols** for platform actions (share, back, close, more). They use our icons only for our own meanings (status, accessibility, brand), delivered as custom SF Symbols and `ImageVector`s so they scale with the text. (2.8, 5.8.)
10. **Accessibility symbols:**
    - the DGS logo of BITV 2.0 marks sign-language content;
    - the UN Accessibility logo stands for accessibility in general;
    - the International Symbol of Access marks physical access only;
    - the European Easy-to-Read logo only under Inclusion Europe's conditions.

    Avoid the wheelchair as a symbol for (digital) accessibility, the slashed ear, the puzzle piece, and the three dots of the armband as a UI icon. (Section 4.)

---

## 2. How to use icons, and how not to (task 1)

### 2.1 Recognition: what research says

- **Icons with labels beat icons alone** (strong). In Wiedenbeck's study of an end-user application, label-only and icon-plus-label interfaces performed best in the first session. Icon-only was much poorer in time and in help requests and only caught up in the second session. Its advantage didn't last: retention was worse. Users rated icon-plus-label easiest to use in every session ([Wiedenbeck 1999, Behaviour & IT 18(2)](https://doi.org/10.1080/014492999119129)).
- **Few icons are universal** (moderate; practitioner research). NN/g found only a handful of icons that people recognise without a label: home, print and the magnifying glass for search. At the time the hamburger was "striving to become universally known". Hearts and stars were "frequently misunderstood" (favourite? rating? save?). NN/g's rules: "a text label must be present alongside an icon"; "Icon labels should be visible at all times"; "Don't rely on hover to reveal text labels". They also give a five-second test: if you need more than five seconds to think of an icon, it doesn't communicate ([Harley 2014, "Icon Usability", NN/g](https://www.nngroup.com/articles/icon-usability/)).
- **Meaning closeness first, familiarity later** (moderate). Icon characteristics explained up to 69 % of the variance in identification. Semantic distance (how directly the picture shows the function) mattered most at first, familiarity later. Concreteness mattered less ([Isherwood, McDougall & Curry 2007, Human Factors 49(3)](https://doi.org/10.1518/001872007X200102); norms for 239 symbols in [McDougall, Curry & de Bruijn 1999](https://doi.org/10.3758/BF03200730)).
- **Older adults have more trouble with icons** (moderate). Labels, familiar and concrete pictures and semantically close icons helped them most ([Leung, McGrenere & Graf 2011, Behaviour & IT 30(5)](https://doi.org/10.1080/01449290903171308)).

**Consequence.** Icons speed up recognition for people who already know them; they never teach a meaning. The label carries the meaning, the icon helps to find it again. For an audience that includes people with cognitive impairments, older people and people who use screen magnification, unlabelled icons are a barrier.

### 2.2 Cognitive accessibility and Leichte Sprache

- W3C COGA ([Making Content Usable for People with Cognitive and Learning Disabilities, WG Note 29 Apr 2021](https://www.w3.org/TR/coga-usable/)) asks for icons, but on conditions (strong as consensus guidance). 4.2.7 says "Add familiar icons, images, and symbols to important content such as controls and section headings". An icon sits next to the content it stands for, has one meaning, and must be "clear and unambiguous… easy to see and enlarge". 4.2.3.4 says "Icons, controls, and menu items that have same function and role have the same look and style". 4.3.3.4 says "Icons should be used consistently". The user stories also include personalised symbols (3.1.3, 3.8.1).
- BITV 2.0, Anlage 2, Teil 2, Nr. 11 (rules for Leichte Sprache on federal websites): "Es sind aussagekräftige Symbole und Bilder zu verwenden" ([gesetze-im-internet.de](https://www.gesetze-im-internet.de/bitv_2_0/anlage_2.html)).

**Consequence.** Pages in Leichte Sprache (D-032) may use icons more generously, for example next to telephone, e-mail, address and date. They use the same icons with the same meanings as the standard pages, always next to the word. Icons are no substitute for the illustrations of Leichte Sprache (a separate imagery topic).

### 2.3 WCAG 2.2: the criteria that bind icons

| Criterion | Level | What it means for icons | Rule for the system |
| --- | --- | --- | --- |
| [1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) | A | Decorative icons must be ignorable by assistive technology; informative icons need a text alternative. An icon that is the only content of a control needs a name that describes its purpose. | Icons are decorative by default, because the word next to them carries the meaning. Icon-only controls are named by function („Schließen“), never by shape („X“). |
| [1.3.3 Sensory Characteristics](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html) | A | Instructions must not rely on shape or position alone ("click the gear"). | Instructions name the label („Wähle ‚Einstellungen‘“); the icon may be mentioned in addition. |
| [1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | A | Status must not depend on colour alone. | Colour + distinct shape + word (D-019). The five status icons differ in shape, not only in colour. |
| [1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | AA | Icons needed to understand content or operate a control need 3 : 1 against adjacent colours. "Status icons on an application's dashboard (without associated text) have a 3:1 minimum". An icon whose information is also given by adjacent text is exempt. | Every icon has at least 3 : 1 anyway: it takes the text colour (≥ 7 : 1 in our roles) or a status colour (≥ 7 : 1 on white, see `notice.css`). |
| [1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) | AA | Tooltips must be dismissible, hoverable and persistent. | See 2.5. |
| [2.4.4 Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) | A | Icon-only links need a name. Information that an icon adds to a link (external site, PDF) must reach screen-reader users too. | File type and size go into the link text: „Satzung (PDF, 2 MB)“. |
| [2.4.6 Headings and Labels](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) | AA | A label must describe its purpose; an icon that serves as the visible label must be clear. | Only icons from the closed list (2.4) stand alone. |
| [2.5.3 Label in Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) | A | If a control has a visible text label, its accessible name must contain that text. Icons and symbolic characters are not text labels. For icon-only controls the advisory is: "consider using its hover text as its accessible name". | Never give an icon-plus-word control an `aria-label` that differs from the visible word. For icon-only controls, the tooltip text is the accessible name. |
| [2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | AA | 24 × 24 CSS px or enough spacing ([2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) AAA: 44 × 44). | Every icon-only control is 44 × 44 CSS px (48 dp, 44 pt); the drawn icon can be smaller. |
| [3.2.4 Consistent Identification](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html) | AA | Same function, same icon and same text alternative on every page. The Understanding document's failure example: a floppy disk for "save" on one page and a check mark on another. The same icon may have different alternatives when it means different things (a check mark for "approved", "completed", "included"). | Enforced by naming icons by meaning in the manifest (5.6). |
| 4.1.2 Name, Role, Value | A | A toggle that only swaps its icon (eye / eye crossed out) must expose its state or change its name. | The eye in a Password Field changes its symbol and its hidden name („Passwort anzeigen“ / „Passwort verbergen“), which a tooltip shows (the association, 2027-01-01, D-121). Everything else that stays on is a toggle button with a word. |
| 1.4.4 Resize Text, 1.4.10 Reflow | AA | Icons are not text, but they belong to it. | Size icons in em so they grow with the text; at 320 px nothing overlaps. |

### 2.4 Markup on the web

Checked in Chromium's accessibility tree (18 December 2026):

| Markup | What assistive technology receives |
| --- | --- |
| `<button><span class="icon icon-close" aria-hidden="true"></span><span class="visually-hidden">Schließen</span></button>` | button "Schließen" |
| `<button aria-label="Schließen"><span class="icon icon-close"></span></button>` | button "Schließen" |
| `<button><svg aria-hidden="true" focusable="false">…</svg> Suchen</button>` | button "Suchen" |
| `<button><svg role="img"><title>Schließen</title>…</svg></button>` | button "Schließen" with a child image "Schließen" |
| `.notice-label::before { content: '' }` with a mask, label text „Fehler“ | an unnamed generic node, then the text "Fehler" – nothing is announced for the icon |
| `<span class="icon icon-status-success" role="img" aria-label="Erledigt"></span>` | image "Erledigt" |
| `<a href="…">Satzung<span class="visually-hidden"> (PDF, 2 MB)</span> <span class="icon icon-download" aria-hidden="true"></span></a>` | link "Satzung (PDF, 2 MB)" |
| an empty mask `<span class="icon">` without `aria-hidden` next to text | ignored |

Rules:

- **Decorative (the default).** CSS-mask icons are empty elements and add nothing to the tree. Still write `aria-hidden="true"` on every icon element: it documents intent and protects against content added later. Inline SVG gets `aria-hidden="true" focusable="false"`; `focusable` only matters for old Internet Explorer and Edge, and is harmless ([O'Hara 2019/2021](https://www.scottohara.me/blog/2019/05/22/contextual-images-svgs-and-a11y.html)).
- **Icon-only controls.** Name the control, not the icon: visible text that is visually hidden, `aria-labelledby`, or `aria-label` ([O'Hara](https://www.scottohara.me/blog/2019/05/22/contextual-images-svgs-and-a11y.html)). Prefer **visually hidden text**. Automatic page translation does not reliably translate `aria-label` ([Roselli, "aria-label Does Not Translate", updated 2025](https://adrianroselli.com/2019/11/aria-label-does-not-translate.html)), and hidden text also appears when CSS fails, which the website tests ("without scripts and styles"). The button spec (`docs/komponenten/button.md`) uses `aria-label`; that conforms, but the package should get a `.visually-hidden` class and the spec should prefer it.
- **Informative icons without text** (rare, e.g. a status column in a table): `role="img"` plus `aria-label` on the element, or `<svg role="img">` with `<title>`. Better: add the word.
- **The closed list of icon-only actions:** close, search, print, home, plus media controls (play, pause) inside a player. NN/g's "universal" icons plus the conventional close. Not on the list: share, settings, favourites, filter, "more", menu. The hamburger needs the word „Menü“; navigation is a structured list anyway (D-028).
- Never use `title` attributes as the only label: they show no tooltip on focus or touch.

### 2.5 Tooltips

For icon-only buttons the tooltip shows the accessible name. It opens on hover **and** keyboard focus, closes with Esc, stays while the pointer moves onto it, holds no interactive content and never holds information that exists nowhere else ([Higley, "Tooltips in the time of WCAG 2.1"](https://sarahmhigley.com/writing/tooltips-in-wcag-21/); WCAG 1.4.13). On touch screens websites have no tooltips; in Android apps a long press shows them ([overlays.md](overlays.md), section 6). That is one more reason to keep the closed list short.

### 2.6 Size, alignment and stroke weight

**Platforms.** Android's `Icon` defaults to 24 dp and tints with `LocalContentColor`. Material icons are drawn on a 24 dp grid ([Vector Asset Studio](https://developer.android.com/studio/write/vector-asset-studio)). SF Symbols come in nine weights that "correspond to a weight of the San Francisco system font, helping you achieve precise weight matching between symbols and adjacent text". They come in three scales relative to the cap height, and they follow Dynamic Type ([HIG: SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)). The HIG on icons: "In general, match the weights of interface icons and adjacent text" ([HIG: Icons](https://developer.apple.com/design/human-interface-guidelines/icons)). Material Symbols has a grade axis "to match grade levels between text and symbols" ([Material Symbols guide](https://developers.google.com/fonts/docs/material_symbols)).

**Measured: Inter's stems vs icon strokes.** Stem widths were measured in Inter 4 (variable, 2048 units per em, opsz 14; the vertical stem of "H"):

| Inter weight | Stem (em) | at 16 px | at 18 px |
| --- | --- | --- | --- |
| Light 300 | 0.066 | 1.06 px | 1.19 px |
| Regular 400 | 0.088 | 1.41 px | 1.58 px |
| Medium 500 | 0.107 | 1.71 px | 1.93 px |
| SemiBold 600 | 0.127 | 2.03 px | 2.29 px |
| Bold 700 | 0.146 | 2.34 px | 2.63 px |

At opsz 32 the stems are about 4 % thinner (Regular 0.083 em). An icon with a 2-unit stroke on the 24-unit grid draws a stroke of size ÷ 12. At 1 em that is 0.083 em (≈ Regular), at 1.25 em 0.104 em (≈ Medium), at 1.5 em 0.125 em (≈ SemiBold).

**Seen, not only measured.** In a rendered comparison next to 18 px Inter, a 1.25 em icon with a 2-unit stroke balanced SemiBold labels. Next to Regular it looked slightly heavy; 1.75 units or a 1.125 em icon balanced better there. Icons look heavier than their stroke suggests because their strokes are long and closed, while letter stems are short and broken up by counters. The notice label already shows a perfect match: a 24 px status icon next to 16 px SemiBold text draws 2 px strokes against a 2.03 px stem.

**Rules.**

- One stroke weight (2 units on the 24 grid). Icons mostly sit next to SemiBold labels (buttons, notice labels, navigation).
- Default size 1.25 em; 1.5 em for status icons in notices; 1.125 em when an icon sits in Regular running text, which should be rare. Never below 1 em.
- Sizes in em, so icons follow the text size. Rendering is crisp at multiples of 24 px, but on high-resolution screens and at zoom that matters less than proportion.
- Align the icon with the first line of a label, not the centre of a wrapped label: at 320 px labels wrap.
- An icon-only control has a 44 × 44 CSS px target, whatever the icon size.

### 2.7 Right to left

Mirror icons that show reading direction or forward/backward motion (arrows, chevrons, "back", "next", "undo"). Don't mirror logos, universal signs such as the check mark, or real-world objects such as clocks ([HIG: Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left)). SF Symbols have right-to-left variants. Android vector drawables have "Enable auto mirroring for RTL layout" ([Vector Asset Studio](https://developer.android.com/studio/write/vector-asset-studio)). The status icon "important" is derived from the logo and keeps its direction. The manual is German only today, but the button shape (D-026) and the call-to-action arrow already follow the reading direction, so icons should too. The manifest carries a `mirror` flag (5.5).

### 2.8 Platform conventions: should brand icons replace system icons in apps?

- **iOS.** The HIG's standard icons include `xmark` (close), `trash` (delete), `ellipsis` (more), `magnifyingglass` (search), `square.and.arrow.up` (share), `printer` (print) and `arrow.uturn.backward` (undo). Interface icons need "a consistent size, level of detail, stroke thickness (or weight), and perspective". Custom symbols must be "consistent with the ones the system provides in level of detail, optical weight, alignment, position, and perspective". The HIG says "Provide alternative text labels for custom symbols" and "Prefer depicting gender-neutral human figures". SF Symbols must not be used in app icons or logos ([HIG: Icons](https://developer.apple.com/design/human-interface-guidelines/icons), [HIG: SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)).
- **Android.** Material 3 components draw Material Symbols. Android discourages the old `material-icons-extended` library ("no longer maintained or recommended … can increase build time significantly"). Instead it recommends Google Font Icons downloaded as XML vector drawables ([Android: Material icons in Compose](https://developer.android.com/develop/ui/compose/graphics/images/material)). Material Symbols also offers `share` (nodes) and `ios_share` (box and arrow), and `more_vert` and `more_horiz`: the platforms differ on purpose. (Material 3's own web pages are a single-page app and could not be read as text; the Android documentation was used instead.)
- **Scaling.** In Compose, font scaling grows "only text elements … while all other layout components—such as containers, padding, and icons—remain a fixed size" ([Android: scalable content](https://developer.android.com/develop/ui/compose/accessibility/scalable-content)). Icons that belong to a line of text should therefore be sized from `sp` (for example `with(LocalDensity.current) { 24.sp.toDp() }`); this pattern still needs to be verified in the component library. SF Symbols and custom symbols scale with Dynamic Type by themselves. SVG image assets do not; they need `@ScaledMetric` (see `platforms-tooling.md`).

**Recommendation** (moderate: official platform guidance). Brand icons do **not** replace system icons. In native apps:

- Platform actions (back, close, share, more, search, delete) use the platform's symbols: SF Symbols on iOS, Material Symbols Rounded on Android. Rounded has round terminals like the logo's stripes.
- Our own meanings use our icons, generated from the same sources as the web: the five status types, access information (sign language, audio description, Leichte Sprache) and brand-derived icons. On iOS they are custom SF Symbols, so they take the text's weight and size like system symbols.
- Across platforms, the same meaning keeps the same metaphor wherever the platforms don't have their own convention.

### 2.9 Rules for the manual page (do and don't)

Do:

- Put a word next to every icon; use icons for controls, status, wayfinding, file types and access information.
- Use one icon per meaning everywhere: website, print, apps, Leichte Sprache.
- Use the text colour for icons, and status colours only for status.
- Test new icons with members: the five-second test (NN/g), recognition without the label, then with it.
- Show what is provided, not what is missing: „Gebärdensprache“, „Untertitel“, „Audiodeskription“.

Don't:

- Decorate: no icons as bullets, in headings, in rows of identical cards (`human-design-vs-ai-slop.md`, pattern 11), next to key figures, in tinted circles, or as emoji (pattern 17). The NHS service manual puts it as "Use icons sparingly, and not for decoration" ([NHS: Icons](https://service-manual.nhs.uk/design-system/styles/icons)).
- Use an icon whose meaning depends on hover.
- Give one icon two meanings, or one meaning two icons.
- Use the three dots of the armband or the logo's dots as "more", as bullets or as a menu icon (D-034, `docs/marke/motive.md`).
- Use deficit symbols: a slashed ear, an eye crossed out to mean "blind", the puzzle piece. Don't use the wheelchair for "Barrierefreiheit" in general (Section 4).
- Treat brand logos of other organisations (Mastodon, LinkedIn …) as icons: they come from the brands' own resources or the CC0 Simple Icons, as on the website. They are not part of the icon set.

---

## 3. Icon libraries (task 2)

### 3.1 Criteria

Licence and conditions; size; construction (grid, stroke, terminals) and fit with Inter and the logo's round-ended stripes; filled variants (selected states, tab bars); adjustable weight; maintenance; packages for Vue, Compose and SwiftUI; and coverage of accessibility concepts, the association's own subject.

### 3.2 Comparison (as of 17–18 December 2026)

| Set | Licence | Icons | Construction | Styles / weight | Latest release | Official packages | A11y concepts (of 14) | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Tabler Icons** | MIT | ≈ 5,600 outline + ≈ 1,400 filled | 24 grid, stroke 2, round caps/joins, circles r 9 (2-unit padding) | outline, filled; stroke attribute adjustable, "every path is drawn so that it also renders well at other stroke widths" | 3.59.0, 14 Dec 2026 | `@tabler/icons` (SVG files, metadata), `@tabler/icons-vue`, webfont, sprite; no Android/iOS (community Compose: composables.com) | 10 | **First choice** |
| **Lucide** | ISC (MIT notice for Feather-derived icons) | ≈ 2,300 | 24 grid, stroke 2, round, ≥ 1-unit padding, circles r 10; strict published design guide | outline only; stroke adjustable | 1.94.0, 17 Dec 2026 | `lucide-static`, `@lucide/vue` (replaces `lucide-vue-next`); no Android/iOS (community Compose) | 9 | **Runner-up** |
| Material Symbols | Apache-2.0 | ≈ 4,100 symbols × 3 styles | 24 dp, outlined shapes (960-unit grid) | outlined, rounded, sharp; variable FILL, wght 100–700, GRAD, opsz 20–48 | repo updated 23 Oct 2026 | Google Fonts; Android: XML download (recommended by Android); SVG on npm only via community packages | 11 | Android-native companion, not the web set |
| Phosphor | MIT | ≈ 1,500 × 6 weights | 256 grid, outlined shapes | thin, light, regular, bold, fill, duotone | core 2.1.1, Mar 2024 | Vue, official Swift package; Android repo stale | 6 | No: hardly maintained |
| Heroicons | MIT | ≈ 320 × 4 | 24 grid, stroke 1.5; 20/16 solid | outline, solid, mini, micro | 2.2.0, Nov 2024 | `@heroicons/vue` | 0 | No: too small, no accessibility icons |
| Iconoir | MIT | ≈ 1,680 | 24 grid, stroke 1.5, round | stroke style | 7.12.2, 4 Nov 2026 | `@iconoir/vue` | 3 | No: no keyboard icon, little coverage |
| Remix Icon | Remix Icon License v1.0 (since 25 Jan 2026; before Apache-2.0) | ≈ 3,200 | 24 grid, outlined shapes | line, fill | 4.9.1, Jan 2026 | `@remixicon/vue` | – | **Excluded**: licence (below) |
| Bootstrap Icons | MIT | ≈ 2,080 (≈ 1,400 concepts) | 16 grid, outlined shapes | outline, fill | 1.13.2, 8 Oct 2026 | `bootstrap-icons` (SVG, font, sprite) | 6 | No: 16 grid, filled look |
| Fluent UI System Icons | MIT | ≈ 3,100 concepts (20,700 files) | size-specific drawings 10–48 | regular, filled, light | 1.1.348, 9 Dec 2026 | official Android and iOS; no Vue | 6 | No: Microsoft look, no Vue |
| Hugeicons (free) | MIT for the free set | ≈ 6,100 free (rest paid) | 24 grid, stroke 1.5, rounded | free: stroke rounded only | core-free 4.5.0 | `@hugeicons/vue` | 8 | No: freemium, 1.5 stroke |
| MDI (Pictogrammers) | Apache-2.0 | ≈ 7,400 | 24 grid, filled | one | `@mdi/svg` 7.4.47, Dec 2023 | community | 11 | No: stale, filled look |
| Font Awesome Free 7 | icons CC BY 4.0 | 2,000 solid (free) | 512/640 grid, filled | solid (free) | 7.3.1 | Vue | 12 | No: attribution duty, style |
| Health Icons | CC0 1.0 (icons; Iconify lists MIT) | ≈ 815 concepts | 48/24, filled and outline | filled, outline | 3.1.0, 31 Oct 2026 | npm incl. Vue | 6 | Reference for gaps (cane, guide dog, hearing aid, low vision) |

Also checked: MingCute (Apache-2.0, ≈ 4,500, outlined shapes), Carbon (IBM, Apache-2.0, 32 grid), Solar (CC BY 4.0). None changes the result. "A11y concepts" counts the 14 concepts of the brief in 3.3; a deficit-only symbol (the slashed ear) counts as present but is marked there.

**Remix Icon's licence** (2026) allows commercial use and modification. But it forbids using the icons "to create, distribute, or sell a competing icon library or icon set" and "as a logo, trademark, or brand identifier", and it can be replaced by later versions ([License](https://github.com/Remix-Design/RemixIcon/blob/master/License)). A design system that publishes an icon set is too close to the first clause. The npm package `remixicon` still declares Apache-2.0 while `@remixicon/vue` declares the new licence. This uncertainty alone excludes it.

### 3.3 Coverage of accessibility concepts

| Concept | Tabler | Lucide | Material Symbols | Where all three fail |
| --- | --- | --- | --- | --- |
| Physical access (wheelchair) | `disabled` (static, like the ISA), `disabled-2` (dynamic), `wheelchair` (chair only) | `person-wheelchair`, `person-wheelchair-mobility` | `accessible`, `accessible_forward` | – |
| Accessibility in general | `accessible` (figure in a circle) | `circle-person-arms-spread` | `accessibility_new`, `accessibility` | – |
| Blind / white cane | `blind` (person with cane) | `person-walking-cane` | `blind` | – |
| Hearing, assistive listening | only `deaf`: an ear crossed out (avoid, 4.2) | – | `hearing`, `hearing_aid` | Health Icons: hearing aid, cochlear implant |
| Ear | `ear` | `ear` | `ear_sound` | – |
| Sign language | – | – | `sign_language`, `interpreter_mode` | own icon, or the DGS logo (4.2) |
| Braille | `braille` | – | – | – |
| Captions | `badge-cc`, `subtitles` | `captions`, `closed-caption` | `closed_caption`, `subtitles` | – |
| Audio description | `badge-ad` | `ad` (tagged "audio description") | `audio_description` | – |
| Leichte Sprache / easy read | – | – | – | no library has one: the word, or the ETR logo under its conditions |
| Low vision | – | – | – | Health Icons `low-vision`, Font Awesome; better: the word |
| Keyboard | `keyboard` | `keyboard` | `keyboard`, `highlight_keyboard_focus` | – |
| Screen reader / read aloud | – | `speech` | `text_to_speech` | own icon if needed |
| Contrast | `contrast`, `circle-half` | `contrast` | `contrast` | – |
| Text size | `text-size`, `text-increase` | `a-large-small` | `format_size`, `text_increase` | – |

### 3.4 First choice and runner-up

**First choice: Tabler Icons.**

- MIT with a single copyright notice.
- The largest well-maintained stroke set: ≈ 5,600 outline icons plus ≈ 1,400 filled ones for selected states.
- The same construction as our own icons. Circles of radius 9 and 2 units of padding match the five status icons exactly (rendered side by side at 48 px). The website's hand-drawn close and menu icons draw the same lines as Tabler's `x` and `menu-2`, so the base set changes nothing visible there.
- The best accessibility coverage of the stroke sets (braille, blind, cane, audio description, captions, text size), an official Vue package and SVG files with metadata on npm, and very active maintenance.
- It is not the default of AI tools. Lucide is: v0, Lovable and Claude Code commonly start from Inter + shadcn/ui + Lucide + Tailwind (`human-design-vs-ai-slop.md`). The icons alone don't make a page look generated, but the association asked to avoid default stacks.

**Runner-up: Lucide.** It has the stricter public design guide ([icon design guide](https://lucide.dev/guide/design/icon-design-guide)), the larger community and good metadata, including an accessibility category. Against it: fewer accessibility icons (no braille, no sign language, no hearing aid); no filled variants; 1 unit of padding (circles r 10), so our status icons look about 10 % smaller next to Lucide's; and its association with the AI default stack.

**Material Symbols** is the right set for Android-native platform actions (2.8), not the web base set. Its outlined shapes and 960-unit grid don't match our stroke icons, and it would make the website look like a Google product.

---

## 4. Accessibility symbols as standards (task 3)

### 4.1 Overview

| Symbol | Origin | May the association use it? | Conditions | Concerns |
| --- | --- | --- | --- | --- |
| International Symbol of Access (ISA) | Susanne Koefoed 1968, head added by an ICTA committee (Karl Montan), Rehabilitation International 1969; in ISO 7001 (AC 001 in the 2023 edition) | Yes, for **physical** access: step-free entrance, accessible toilet, parking | Reproduce as standardised. Its copyright is unclear: Wikimedia Commons marks it public domain, but an upload log names ICTA as copyright holder | Shows wheelchair users only; criticised as static and passive; not a symbol for digital accessibility |
| Accessible Icon (dynamic ISA) | Sara Hendren, Brian Glenney, Tim Ferguson Sauder, from 2010/11 | Yes | "free for use in the public domain" ([accessibleicon.org](https://accessibleicon.org/)) | Adopted by New York (2014) and Connecticut (2016), rejected by ISO and the US FHWA in 2015 (Wikipedia, secondary); still wheelchair-only; not official in Germany |
| UN Accessibility logo | UN Department of Public Information, 2015 | Yes, for accessibility **in general**: information, services, communication technology, physical access | "use of the logo … does not imply endorsement by the United Nations"; use the UN's original. The Wikimedia Commons vector is a CC BY-SA redraw | A symmetric figure in a circle, not a wheelchair: the best fit for the association's subject |
| Graphic Artists Guild: 12 Disability Access Symbols | Graphic Artists Guild Foundation with the NEA | As supplied, for information and signage | Free download; the page states no licence and nothing about modification. Ask before redrawing | US-centric (TTY, volume-control telephone); sign language drawn as ASL hands |
| DGS logo (BITV 2.0) | Federal ordinance BITV 2.0, Anlage 2, Teil 1, Nr. 4 | Yes, to mark content in German Sign Language | "Die farbliche Gestaltung des Logos kann dem jeweiligen Design des Auftritts angepasst werden." The source named in BITV (dgs-filme.de) is a parked domain; the image is in the Bundesgesetzblatt version | – |
| European Easy-to-Read logo | Inclusion Europe | Only under its conditions | Follow the ETR guidelines; proofreading by people with intellectual disabilities, named in the publication; colour Pantone 072 / CMYK 100-87-0-6 / RGB 26-63-147 / web #333399; at least 15 mm; the copyright line; send the URL of electronic versions; permission can be withdrawn | Fixed blue that differs from our palette |
| Gütesiegel of Netzwerk Leichte Sprache | Netzwerk Leichte Sprache e.V. | Only as a member, after application | Sample texts checked by the network's quality group with a test group of people with learning difficulties; contract; renewal every two years | – |
| ISO 7001 accessibility symbols (category AC) | ISO 7001:2023 | For wayfinding and signage, reproduced as presented | The standard is sold (D-038: not bought); symbol list cited from Wikipedia: AC 001 accessible facility, AC 004 limited walking, AC 007 hard of hearing, AC 008 vision impaired, AC 009 blind or low vision, AC 015 hearing loop, AC 024 sign language. Modification only for national or cultural needs, keeping the key elements | – |
| Slashed ear | widespread, still in US ADA signage | **Avoid** | – | Rejected by the Canadian Association of the Deaf in 1990; the World Federation of the Deaf withdrew its support in 1991 (4.2) |
| Puzzle piece (autism) | – | **Avoid** | – | Evokes negative associations (4.2) |
| Yellow armband with three dots | FeV § 2 | Motif only (D-034), never a UI icon | FeV § 2 (3): other road users must not use the signs in road traffic | – |

### 4.2 Details and evidence

- **Slashed ear.** The Canadian Association of the Deaf (CAD-ASC) "formally rejected the use of the slashed-ear universal symbol of access in 1990" and persuaded the WFD to withdraw its support in 1991. Its reasons: the symbol doesn't say which access is provided; "The slash across the ear implies that hearing loss is a defect or a negative, i.e. 'can't hear'". It is misunderstood ("No Deaf people allowed", "No listening allowed"). And deaf and hard-of-hearing people need different things. CAD-ASC suggests hands making the sign for "Sign" ([position, approved 3 July 2015; archived copy](https://web.archive.org/web/2024/https://cad.ca/issues-positions/universal-symbols-of-access/)). Moderate: one national organisation, but with the WFD's withdrawal behind it. Tabler's `deaf`, Lucide's `ear-off` and Material's `hearing_disabled` are this symbol: not in our manifest.
- **Puzzle piece.** In two studies (N = 400), puzzle-piece imagery evoked negative implicit and explicit associations, even in people who weren't primed to think of autism ([Gernsbacher et al. 2018, Autism 22(2)](https://doi.org/10.1177/1362361317727125)). Moderate.
- **ISA history and criticism.** Design by Koefoed (1968), head added by Karl Montan's ICTA committee, adopted by Rehabilitation International in 1969 and by the UN in 1974. Critics say the dynamic Accessible Icon "does not represent all disabled people"; defenders say the abstract ISA "can represent any disability" ([Wikipedia: International Symbol of Access](https://en.wikipedia.org/wiki/International_Symbol_of_Access), secondary). Commons treats the ISA SVG as public domain, but its upload log names ICTA ([Commons](https://commons.wikimedia.org/wiki/File:International_Symbol_of_Access.svg)).
- **UN Accessibility logo.** Created "for use on printed and electronic public information products to raise awareness about disability related issues, and symbolize anything that is 'disability-friendly' or Accessible". It covers information, services, communication technologies and physical access, and was chosen with focus groups including Rehabilitation International, Human Rights Watch, DPI and IDA ([UN page, archived July 2015](https://web.archive.org/web/20150712222651/https://www.un.org/webaccessibility/logo.shtml)). Commons treats the original as public domain under UN rules, but its vector redraw is CC BY-SA 4.0 ([Commons](https://commons.wikimedia.org/wiki/File:Accessibility_logo.svg)). Use an original or draw our own.
- **DGS logo.** BITV 2.0, Anlage 2, Teil 1, Nr. 4: "Das Video ist durch das Logo für die Deutsche Gebärdensprache gekennzeichnet. Die farbliche Gestaltung des Logos kann dem jeweiligen Design des Auftritts angepasst werden." The source BITV names is dead; the image is in the official version ([BGBl. I 2011, image](https://www.gesetze-im-internet.de/normengrafiken/bgbl1_2011/j1843_0010.jpg)). The federal guide recommends a link labelled „Gebärdensprache“ next to the logo ([BFIT-Bund guide, PDF](https://handreichungen.bfit-bund.de/bfit-leitfaeden/1.0/pdf/bfmb_gebaerdesprachevideos_nach_bitv.pdf)). It is not a free-style icon: draw it faithfully in our colours and use it as a logo, not as a 24-grid icon.
- **Leichte Sprache.** BITV prescribes no logo for Leichte Sprache. Inclusion Europe's conditions are quoted from its [usage PDF](http://www.inclusion-europe.eu/wp-content/uploads/2021/02/How-to-use-ETR-logo..pdf). The Netzwerk Leichte Sprache's seal is for members whose texts passed its checks ([Qualitätssiegel](https://www.netzwerk-leichte-sprache.de/de/infos-zur-leichten-sprache/das-qualitaetssiegel)).
- **The yellow armband.** FeV § 2 (2): "Körperlich Behinderte können ihre Behinderung durch gelbe Armbinden an beiden Armen oder andere geeignete, deutlich sichtbare, gelbe Abzeichen mit drei schwarzen Punkten kenntlich machen…". The sign therefore marks physically disabled road users in general, not only blind people. § 2 (3) forbids other road users to use it in road traffic ([FeV § 2](https://www.gesetze-im-internet.de/fev_2010/__2.html)). The brand's motif use (D-034) is outside road traffic. As a UI icon it would be ambiguous ("blind"? "more"?) and would wear out a sign that people rely on.

### 4.3 Recommendations

1. **Prefer words.** „Gebärdensprache“, „Leichte Sprache“, „Untertitel“, „Audiodeskription“, „stufenloser Zugang“. A symbol is added, never instead.
2. **Digital accessibility in general:** no wheelchair. In running UI use the word; where a symbol is needed (an accessibility settings entry, an event's access information), use the figure in a circle (Tabler `accessible`; on iOS the SF Symbol `accessibility`, on Android `accessibility_new`), which follows the UN logo's idea. In print, the UN Accessibility logo itself.
3. **Physical access:** the ISA, as in ISO 7001, only for real physical facilities.
4. **Sign language:** the DGS logo (BITV), coloured with our roles, for DGS videos and links to DGS content. A 24-grid sign-language icon for the UI should be drawn with Deaf people, not taken from ASL-based sets.
5. **Leichte Sprache:** the link text „Leichte Sprache“. The ETR logo only for publications that meet all of Inclusion Europe's conditions (including named proofreaders). The network's seal only if the association joins and passes its checks.
6. **Never:** the slashed ear, the puzzle piece, crossed-out people or eyes to mean a disability, the three dots as an icon, and the wheelchair for "accessibility" in general.

### 4.4 A symbol of our own for sign language (added 22 December 2026)

The association lets the agent draft one (D-080). What the drafts rest on:

- **The signs themselves.** In German Sign Language, „gebärden“ is signed with both open hands, all five fingers spread, palms facing each other in front of the chest, swinging ([DW-DGS, entry 1009](https://www.sign-lang.uni-hamburg.de/korpusdict/bags/bag1009.html), University of Hamburg; its strongest level of evidence). „Gebärdensprache“ too uses two open hands with spread fingers in motion ([entry 15](https://www.sign-lang.uni-hamburg.de/korpusdict/bags/bag15.html); medium evidence, more common among younger people). Strong for the form of the signs: the dictionary rests on a corpus of conversations between Deaf people. Its pictures are all rights reserved: looked at, nothing copied.
- **Other signs for the same thing.** The DGS logo of BITV 2.0 shows two overlapping open hands with spread fingers beside „DGS“, seen from the side: one above the other, both thumbs up, the fingers to the right. ISO 7001, AC 024 „Sign language accessibility provided“, shows two open hands in the same view, one light and one dark (seen in a [redraw on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ISO_7001_PI_AC_024.svg), CC0; the standard itself is not bought, D-038; whether AC 024 is still in force could not be checked, because ISO's page did not answer). The [Deaf flag](https://wfdeaf.org/deaf-flag/), which the World Federation of the Deaf approved in 2023, shows one open hand, again from the side with its thumb up. Open hands with spread fingers, seen from the side, are the common core.
- **What Deaf people say about it.** In a small study with interviews, Deaf people preferred hands to the slashed ear: "use our hands as a symbol of sign language would be much better"; "hand symbols are more relevant" ([Swannack and Macdonald 2015](https://journals.uct.ac.za/index.php/UR/article/download/35/75), UR@UCT 1(1), [doi:10.15641/ur-at-uct.v1i1.35](https://doi.org/10.15641/ur-at-uct.v1i1.35)). Weak: nine interviews face to face and some online, most of them in South Africa, none said to be from Germany. The Canadian Association of the Deaf suggests "a pair of hands making the sign for “Sign”" ([position of 2015](https://web.archive.org/web/20230321211639/https://cad.ca/issues-positions/universal-symbols-of-access/); see 4.2).
- **What the sets draw.** Health Icons calls its symbol `american-sign-language`; Material's `sign_language` draws each finger as one stroke and hides part of the second hand behind the first. The second idea solves the space problem at 24 units and is not tied to one language.

**What failed.** A palm with five equal rays read as a sun, a flower or a hemp leaf; outlines around each finger closed at 24 px; two hands from the side with all fingers parallel ran together at 24 px. Two upright hands beside each other, our first draft, come close to the German sign for applause, two raised open hands that turn ([DGS-Korpus, type 15474](https://www.sign-lang.uni-hamburg.de/meinedgs/types/type15474_de.html); inference of the a11y-auditor): the number of hands alone does not carry the meaning, the way they are held does too. What kept the lines apart: each finger one stroke of 2 units, at least 1 unit of room between all strokes, fingers that fan out at angles of their own, and a palm as an open contour. That made drafts A and B legible, but not good (see below).

**The first two drafts**, both in lines, were rejected by the association on 22 December 2026 ("Both symbols aren't very well"); the git history keeps them (commit 3c54930):

- **A, two hands** (`sign-language-two-hands.svg`): seen from the side, one above the other, both thumbs up; the front hand with five fingers, the back hand with the four that the front one leaves visible. Each finger was one line, which makes a hand look like a rake (our reading; the association gave no reasons), and in a button on a screen with one pixel per CSS px the fingers were hard to tell apart.
- **B, one hand** (`sign-language-speech-bubble.svg`): its edge and palm took up the foot, the gap and part of the arc of the speech bubble of the logo. The easiest to read as a hand, but one raised hand can also mean „stop“ or „hello“ (in German Sign Language, too, one raised hand waves, [type 14910](https://www.sign-lang.uni-hamburg.de/meinedgs/types/type14910_de.html), or, with its fingers closed, says „Stopp“, [type 15376](https://www.sign-lang.uni-hamburg.de/meinedgs/types/type15376_de.html)), and sign language is not signed with one flat hand held still.

**The third draft** follows the picture that the association sent instead: two open hands seen from the side, one above the other, solid, with fingers apart. The association adopted it the same day ("Looks good! We take it."); it is `icons/own/sign-language.svg` now, `icon-sign-language` in markup.

- **Solid, because ten fingers leave no room for lines.** In outlines each finger needs a line on both sides and a gap to the next one. At 24 units they ran together, and what remained at the size of a button were two raised thumbs: a sign that people know, with another meaning. Solid fingers with gaps between them stay apart. All other symbols of the set are drawn in lines, so this one is an exception to D-048 (decided in D-080). The manifest marks it with `"drawing": "solid"` and the decision; `scripts/build-icons.mjs` lets nothing solid pass without one.
- **A drawing of its own.** The author and the licence of the picture are unknown. Laid over each other in the same size, our first version in outlines shared 90 % of its area with it, far too close; it was discarded. The adopted drawing shares 55 %, no more than two hand symbols that have nothing to do with each other (60 %). What both have in common – two open hands from the side – is the pose of the signs themselves and of the official logos above.
- **It never stands in the place of the BITV logo**, because we do not redraw signs of others.

The symbol has not been tested with people who sign yet; the association uses it before that (D-080, 22 December 2026). When people who use German Sign Language can be asked, also from Austria and Switzerland, whose sign languages differ, four questions wait for them in D-080. The symbol never stands without its word.

### 4.5 The check mark of controls (added 22 December 2026)

The check mark of a checkbox had square ends, because two borders of a turned box drew it, while every symbol of the set has round ones. The association chose round ends (D-081). The check mark of the set (Tabler `check`) is too thin for that: its line of 2 units is 2 px in a checkbox of 24 px, where the frame alone is 2 px wide. Our own drawing, `icons/own/check-mark.svg`, stands on the same grid with a line of 3 units.

Three ways to draw it with CSS, measured in Chrome on 22 December 2026:

| | Prints without a setting | Contrast themes | Security policy without `img-src data:` |
| --- | --- | --- | --- |
| The border of a box, clipped to the outline of the mark (`clip-path: polygon()`) | yes | drawn in the system colors | shows |
| A mask with the drawing, painted with a background | no, it needs `print-color-adjust: exact` | vanishes, it needs system colors in words | vanishes |
| A background picture | no, it needs `print-color-adjust: exact` | keeps its color, dark on a dark theme | vanishes |

The first way was taken, because on paper and in contrast themes the check mark alone says that a checkbox is checked: it must not depend on anything. The build computes the outline from the drawing, with a corner every 15° on its round parts; at 24 px it strays by 0.013 px from the circle. The box has one border, as high as the box. A first version had four that met in the middle, and because browsers round a border down to whole pixels, the fill showed through a hole there at a text size of 17 or 18 px, in all three engines, and in WebKit at a scaling of 80 %.

---

## 5. Shipping icons in the Tailwind v4 package (task 4)

### 5.1 Options compared

| | (a) CSS mask + data URI, generated classes | (b) Iconify Tailwind 4 plugin | (c) SVG sprite with `<use>` | (d) Inline SVG through components |
| --- | --- | --- | --- | --- |
| Markup | `<span class="icon icon-close" aria-hidden="true"></span>`, or a pseudo-element in component CSS | `class="icon-[tabler--x]"` or `class="iconify tabler--x"` | `<svg aria-hidden="true" focusable="false"><use href="/icons.svg#close"/></svg>` | `<DbfIcon name="close" />` renders `<svg>` |
| Semantic class names only | **yes** | no: glyph names, utilities in markup | no: SVG markup | yes, in the component library |
| Forced colours | vanishes unless fixed; fix verified (5.2) | vanishes (same technique, no fix documented) | follows `currentColor` | follows `currentColor` |
| Print | needs `print-color-adjust: exact` (verified) | same, not handled | prints | prints |
| Without CSS | nothing shows; the text stays | nothing | full-size SVG unless `width`/`height` attributes | full-size SVG unless attributes |
| Size and caching | ≈ 50 bytes gzip per icon inside the CSS; cached with it | only icons used in scanned markup | about the same, plus one request; same origin only | repeated in the HTML at every use |
| Own icons | same pipeline | `icon-sets` option | same pipeline | same pipeline |
| Native reuse | from the same generated SVGs | no | from the same SVGs | from the same SVGs |

**Choice: (a) in the CSS package, (d) in the component-library project, both generated from one manifest.** (a) works in Markdown, CMS content and the precompiled `dist/dbf.css`, without JavaScript, and fits the rule that markup carries only semantic classes. (d) serves cases where a component wants inline SVG (animation, two colours); it is the other project's choice. (c) adds a same-origin constraint for no gain. (b) names icons by glyph and lets any of 200,000 icons appear ad hoc, which breaks 3.2.4. It has no answer for forced colours or native apps, and it only generates icons it finds by scanning markup. Its data packages (`@iconify-json/tabler`) could still serve as a source, but the official `@tabler/icons` package is closer to the origin. `@egoist/tailwindcss-icons` (prefix `i-`) has the same problems.

**Icon fonts** (Tabler webfont, Material Symbols as a font) are not recommended. If the font doesn't load, ligature fonts show their names ("home"), and screen readers can read that text unless it is hidden. User font overrides break them. Fonts also bring their own baseline metrics.

**`<img src="icon.svg">`** is not recommended for monochrome icons: an image keeps its colours in forced colours. A black icon disappears on a dark contrast theme (verified).

### 5.2 Experiments

**Forced colours.** Chromium with a dark and a light forced palette. Icons inside plain text, a link, a button and a disabled button, and as a `::before` with an own colour (like the notice label):

| Variant | Text | Link | Button | Disabled | Result |
| --- | --- | --- | --- | --- | --- |
| Mask, `background-color: currentColor`, no fix | invisible | invisible | invisible | invisible | fails: `background-color` is forced to the canvas |
| `forced-color-adjust: none; background-color: CanvasText` (**the package today**) | CanvasText | CanvasText, but the link text is LinkText | CanvasText | CanvasText, but the text is GrayText | visible, wrong colour in links and disabled controls |
| `forced-color-adjust: preserve-parent-color` | follows | follows | follows | follows | right, but only if the icon sets no colour of its own |
| The same, icon with its own colour (status red) | red | red | red | red | wrong: the author colour survives, unforced |
| The same plus `color: inherit` | follows | LinkText | ButtonText | GrayText | right (Chromium only) |
| `none` + context rules + `preserve-parent-color` with `color: inherit` where supported | CanvasText | LinkText | ButtonText | GrayText | **right; recommended (5.4)** |
| `forced-color-adjust: none; background-color: currentColor` | author colours | author link blue | invisible | – | fails |
| Inline SVG / sprite with `currentColor` | follows | follows | follows | follows | right |
| `<img>` with a black SVG | invisible on the dark palette | | | | fails |

Background: in forced colours `background-color`, `fill` and `stroke` are forced, and `background-image` survives only if it contains `url()`. The specification says nothing about masks. The UA style sheet sets `svg { forced-color-adjust: preserve-parent-color }`, which is why inline SVG with `currentColor` follows its context while hard-coded colours such as `stroke="#000"` would survive unforced ([CSS Color Adjustment 1, CR Snapshot 16 Dec 2025](https://www.w3.org/TR/css-color-adjust-1/)). Support: `forced-color-adjust` in Chrome 89 and Firefox 113, not in Safari; `preserve-parent-color` only in Chromium (from 106); Safari has no forced-colours mode (MDN browser-compat-data 8.1.14; [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/forced-color-adjust)). The context rules therefore carry the fix; `preserve-parent-color` only refines it. In the emulated palette ButtonText equals CanvasText, so the button column can't show a difference. Windows contrast themes define them separately.

**Print.** PDF without "background graphics": mask icons without `print-color-adjust: exact` disappear, with it they print. Inline SVG and sprites always print ([MDN: print-color-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/print-color-adjust); unprefixed since Chrome 136, Firefox 97 and Safari 15.4, prefixed before).

**Size.** 69 icons (64 Lucide, 5 own):

| Encoding | Raw | gzip | Brotli |
| --- | --- | --- | --- |
| CSS with URL-encoded data URIs | 24,007 B | 3,370 B | 2,993 B |
| CSS with base64 data URIs | 29,693 B | 4,775 B | 4,409 B |
| SVG sprite | 18,448 B | 3,290 B | 2,920 B |

URL-encoding beats base64 after compression. An icon costs about 350 bytes raw and 50 bytes compressed. A manifest of 50–80 icons adds 3–4 KB to the CSS, which is render-blocking but small. The whole Tabler set as CSS would be megabytes: only the manifest ships. Vite already inlines files under 4,096 bytes as URL-encoded data URIs (`assetsInlineLimit`; this is what happens today with `url('./icons/status-error.svg')` and the motifs). Generating the data URIs ourselves makes the CSS independent of the consumer's bundler and ready for the precompiled `dist/dbf.css`. Content Security Policy: CSS images fall under `img-src`. The website allows `img-src 'self' data:`; other consumers with stricter policies need the same.

### 5.3 Architecture

```text
icons/                         sources (like tokens/): reviewed by people
  icons.json                   manifest: meaning → source glyph, flags, German name
  own/*.svg                    our own icons (the five status icons move here)
scripts/build-icons.mjs        generator (like build-tokens.mjs, D-014)
packages/css/icons.css         generated: @utility icon-<name> with data URIs, @source inline
packages/icons/                generated, for the component library and the apps
  svg/<name>.svg               normalised SVG (currentColor, no size attributes)
  icons.json                   name → SVG body, mirror flag, German label
  compose/                     ImageVectors (Valkyrie) or vector drawables
  swift/DbfIcons.xcassets/     custom SF Symbols (SwiftDraw)
```

Keeping the own icons in `packages/css/icons/` also works. A root-level `icons/` follows the tokens pattern: sources in one place, every platform output generated from them. Library glyphs come from `@tabler/icons` as a dev dependency (it exports `icons/outline/*.svg`, `icons/filled/*.svg` and `icons.json` with tags and categories). Under D-031 Dependabot proposes Tabler updates weekly. If the generated CSS is committed like `theme.css`, a test that regenerates and compares it turns a redrawn or renamed glyph into a visible diff.

### 5.4 CSS

The base class sets the mask and the fixes; the generated utilities only set the image:

```css
/* reference.css: replaces today's icon-mask */
@utility icon-mask {
  display: inline-block;
  flex-shrink: 0;
  inline-size: 1.25em;
  block-size: 1.25em;
  background-color: currentColor;
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  /* Symbols carry meaning on paper too. */
  print-color-adjust: exact;

  /* Contrast themes force the background to the canvas: paint the system color of the context. */
  @media (forced-colors: active) {
    forced-color-adjust: none;
    background-color: CanvasText;

    :any-link & {
      background-color: LinkText;
    }

    :is(button, [role='button']) & {
      background-color: ButtonText;
    }

    :disabled & {
      background-color: GrayText;
    }

    /* Where supported, follow every context: also selected items, marks and the like. */
    @supports (forced-color-adjust: preserve-parent-color) {
      forced-color-adjust: preserve-parent-color;
      color: inherit;
      background-color: currentColor;
    }
  }
}

/* index.css or components: the class for markup */
@layer components {
  .icon {
    @apply icon-mask;
  }
}
```

The `color: inherit` matters: the status icons set their own colour (`text-error` …), which `preserve-parent-color` would otherwise keep unforced. In a notice, `CanvasText` is right as it is. Sizes are em values, so the base class stays free of tokens. Status icons in notices keep `size-6` (1.5 em of the 16 px label). The selectors above were verified as plain CSS (5.2); their nesting inside `@utility` and use through `@apply` on `::before` still needs a build check.

### 5.5 Build step (sketch)

```js
// scripts/build-icons.mjs (sketch, not an implementation)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const manifest = JSON.parse(readFileSync('icons/icons.json', 'utf8'))

/** Reads the source SVG of a manifest entry: "tabler:x" or "own:status-error". */
function load(source) {
  const [set, glyph] = source.split(':')
  const file = set === 'own' ? `icons/own/${glyph}.svg` : require.resolve(`@tabler/icons/icons/outline/${glyph}.svg`)
  return readFileSync(file, 'utf8')
}

/** Normalises an SVG and checks that it follows the shared construction. */
function normalize(svg, name) {
  const clean = svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s(width|height|class|aria-hidden|focusable)="[^"]*"/g, '')
    .replace(/(stroke|fill)="(#000|#000000|black)"/g, '$1="currentColor"')
    .replace(/\s+/g, ' ')
    .trim()
  if (!clean.includes('viewBox="0 0 24 24"')) throw new Error(`${name}: not on the 24 grid`)
  if (!/stroke-width="2"/.test(clean)) throw new Error(`${name}: stroke is not 2`)
  if (/(stroke|fill)="#/.test(clean)) throw new Error(`${name}: hard-coded colour`)
  return clean
}

/** URL-encodes an SVG for a data URI (smaller than base64 after compression). */
const dataUri = (svg) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg.replace(/"/g, "'"))
    .replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/').replace(/%27/g, "'")}")`

const names = manifest.icons.map((icon) => icon.name)
let css = '/* Generated by scripts/build-icons.mjs from icons/icons.json. Do not edit. */\n'
css += `@source inline("icon-{${names.join(',')}}");\n`
mkdirSync('packages/icons/svg', { recursive: true })
for (const icon of manifest.icons) {
  const svg = normalize(load(icon.source), icon.name)
  writeFileSync(`packages/icons/svg/${icon.name}.svg`, svg)
  css += `@utility icon-${icon.name} {\n  mask-image: ${dataUri(svg)};\n`
  if (icon.mirror) css += `  :where([dir='rtl']) & {\n    scale: -1 1;\n  }\n`
  css += '}\n'
}
writeFileSync('packages/css/icons.css', css)
// Then: Valkyrie CLI → Compose ImageVectors (autoMirror for icon.mirror),
// SwiftDraw --format sfsymbol → custom SF Symbols (5.8).
```

The manifest:

```json
{
  "icons": [
    { "name": "close", "source": "tabler:x", "de": "Schließen" },
    { "name": "search", "source": "tabler:search", "de": "Suchen" },
    { "name": "back", "source": "tabler:arrow-left", "mirror": true, "de": "Zurück" },
    { "name": "external", "source": "tabler:external-link", "de": "Externer Link" },
    { "name": "download", "source": "tabler:download", "de": "Herunterladen" },
    { "name": "status-error", "source": "own:status-error", "de": "Fehler" },
    { "name": "status-important", "source": "own:status-important", "de": "Wichtig" }
  ]
}
```

`@source inline()` makes Tailwind emit every icon utility even when a consumer turns scanning off (`source(none)`, see `platforms-tooling.md`); whether it works from an imported package file needs a spike. A further check could compute each path's bounding box and enforce the 2-unit padding.

### 5.6 Class naming

- `.icon`: base class for markup (size, mask, fixes).
- `.icon-<meaning>`: one per manifest entry. English, by meaning, never by shape, no prefix (D-018): `icon-close`, `icon-search`, `icon-back`, `icon-forward`, `icon-external`, `icon-download`, `icon-mail`, `icon-phone`, `icon-location`, `icon-calendar`, `icon-sign-language`, `icon-audio-description`, `icon-captions`, `icon-status-error`, `icon-status-warning`, `icon-status-info`, `icon-status-success`, `icon-status-important`.
- Components use the same utilities in their CSS (`@apply icon-mask icon-status-error`), as the notice does today.
- The manual's icon page lists every entry with its meaning, German name, class, Compose name and SF Symbol name.
- `icon-*` sits next to `motif-*`: motifs are decorative and hidden in forced colours; icons carry meaning and are shown.

### 5.7 How our own icons join the library

1. **Construction:** `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, 2 units of padding, circles of radius 9, dots as zero-length segments (`h.01`) like Tabler's.
2. **The five status icons already follow it.** Two clean-ups, both done by the build: `stroke="#000"` becomes `currentColor` (a mask ignores colour, but inline SVG and native outputs don't), and `aria-hidden` leaves the source file (markup decides). The warning triangle has straight sides, Tabler's `alert-triangle` rounded corners. Ours wins because the status icons are named by meaning.
3. **Brand-derived icons** follow `status-important`: logo geometry (the speech bubble's foot) simplified to the grid. Never the logo itself, never the three dots.
4. **Fill gaps with own icons rather than mixing sets:** sign language (with Deaf people), screen reader / read aloud, and any later need. Health Icons (CC0) can serve as a reference to redraw from.
5. **Review:** the critic agents plus a recognition test with members before an icon enters the manifest.

### 5.8 Native pipelines

- **Android.** VectorDrawable supports stroked paths (Tiny SVG 1.2 except text; no dashes, filters or patterns), so our SVGs convert without expanding strokes. For Compose, [Valkyrie](https://github.com/ComposeGears/Valkyrie) (Apache-2.0, IDE plugin, CLI and Gradle plugin, active) turns SVG into `ImageVector` source; [svg-to-compose](https://github.com/rafaeltonholo/svg-to-compose) (MIT) is an alternative. Directional icons get auto-mirroring. Decorative icons get `contentDescription = null`; an `IconButton` gets the action's name. Platform actions use Material Symbols Rounded, downloaded as XML (2.8).
- **iOS.** Two ways:
  - SVG in the asset catalog as a template image with "Preserve Vector Data". Simple, but no weights and no Dynamic Type of its own.
  - **Custom SF Symbols** (recommended). Apple treats a symbol as path-based only if all shapes are filled and have no strokes. Weights interpolate from Ultralight, Regular and Black sources with the same number of paths and points; guides align the symbol with the baseline and cap height ([Apple: Creating custom SF Symbols](https://developer.apple.com/documentation/technologyoverviews/creating-custom-sf-symbols.md)). [SwiftDraw](https://github.com/swhitty/SwiftDraw) (zlib licence, 0.31.0, 2 Dec 2026) "expands strokes, winds paths using the non-zero rule and aligns elements generating a symbol that can be imported directly into Xcode". It can synthesise the Ultralight and Black variants by scaling the stroke (`--ultralight-stroke-width 50% --black-stroke-width 2.0`).

  Custom symbols then take the text's weight and size like system symbols. Icon-only buttons use `Label("Schließen", systemImage: …)` with `.labelStyle(.iconOnly)`, so VoiceOver keeps the name. Directional images use `.flipsForRightToLeftLayoutDirection(true)`.

### 5.9 Licence notices

- **Tabler (MIT)** requires the copyright and permission notice in all copies or substantial portions. Ship `LICENSE` notices with the package (for example `packages/css/LICENSES/tabler-icons.txt`), name Tabler on the manual's icon page, and keep a `/*! … */` comment in the generated CSS (check that the minifier keeps it).
- **Lucide (ISC)**, if chosen instead, needs the same, plus the MIT notice for Feather-derived icons.
- **Our own icons** have no licence yet, and neither does the repository. Open question 6.

### 5.10 Changes the package needs now

- `icon-mask` → the forced-colours rules of 5.4. Today icons in links and disabled controls show CanvasText.
- A `.visually-hidden` class for icon-only controls (2.4).
- Own SVG sources with `currentColor` and without `aria-hidden`, or a build that normalises them.
- A screenshot test of an icon page in forced colours (light and dark palettes) and in print, plus an accessibility-tree check that icon-only controls have names.

---

## 6. Open questions for the association

1. **Base library:** Tabler Icons (proposed) or Lucide?
2. **Sizes:** 1.25 em next to labels, 1.5 em for status icons, one stroke weight. Accept?
3. **Icon-only buttons:** only close, search, print and home (plus media controls), always with a tooltip. Accept?
4. **Native apps:** platform symbols for platform actions, our icons only for our meanings. Accept?
5. **Accessibility symbols:** which ones will the association use?
   - the DGS logo (BITV);
   - the UN Accessibility logo;
   - the ISA (physical access only);
   - the ETR logo (with named proofreaders);
   - membership in the Netzwerk Leichte Sprache.
6. **Licence of our own icons** and of the design system as a whole (for example MIT or CC BY 4.0), so others may reuse them.
7. **A sign-language icon for the UI:** draw one with Deaf members, or use only the DGS logo? (2026-12-22: the association lets the agent draft one, D-080. It rejected the first two drafts and adopted the third, two solid hands, 4.4.)
8. **A test panel** of members to check the recognition of new icons (`ux-psychology.md`, open question 10).

---

## 7. Sources

Usage and accessibility

- Harley, A. (2014): Icon Usability. Nielsen Norman Group. https://www.nngroup.com/articles/icon-usability/
- Wiedenbeck, S. (1999): The use of icons and labels in an end user application program: an empirical study of learning and retention. Behaviour & Information Technology 18(2), 68–82. https://doi.org/10.1080/014492999119129
- Isherwood, S. J., McDougall, S. J. P., Curry, M. B. (2007): Icon identification in context: the changing role of icon characteristics with user experience. Human Factors 49(3), 465–476. https://doi.org/10.1518/001872007X200102
- McDougall, S. J. P., Curry, M. B., de Bruijn, O. (1999): Measuring symbol and icon characteristics: norms for concreteness, complexity, meaningfulness, familiarity, and semantic distance for 239 symbols. Behavior Research Methods, Instruments & Computers 31(3), 487–519. https://doi.org/10.3758/BF03200730
- Leung, R., McGrenere, J., Graf, P. (2011): Age-related differences in the initial usability of mobile device icons. Behaviour & Information Technology 30(5), 629–642. https://doi.org/10.1080/01449290903171308
- Gernsbacher, M. A. et al. (2018): Do puzzle pieces and autism puzzle piece logos evoke negative associations? Autism 22(2), 118–125. https://doi.org/10.1177/1362361317727125
- W3C (2021): Making Content Usable for People with Cognitive and Learning Disabilities. https://www.w3.org/TR/coga-usable/
- W3C: Understanding WCAG 2.2 – 1.1.1, 1.3.3, 1.4.1, 1.4.11, 1.4.13, 2.4.4, 2.4.6, 2.5.3, 2.5.5, 2.5.8, 3.2.4 (links in 2.3).
- O'Hara, S. (2019, updated 2021): Contextually marking up accessible images and SVGs. https://www.scottohara.me/blog/2019/05/22/contextual-images-svgs-and-a11y.html
- Roselli, A. (2019, updated 2025): aria-label Does Not Translate. https://adrianroselli.com/2019/11/aria-label-does-not-translate.html
- Higley, S. (2019): Tooltips in the time of WCAG 2.1. https://sarahmhigley.com/writing/tooltips-in-wcag-21/
- NHS digital service manual: Icons (updated June 2026). https://service-manual.nhs.uk/design-system/styles/icons
- Apple Human Interface Guidelines: Icons, SF Symbols, Right to left. https://developer.apple.com/design/human-interface-guidelines/icons · https://developer.apple.com/design/human-interface-guidelines/sf-symbols · https://developer.apple.com/design/human-interface-guidelines/right-to-left
- Apple: Creating custom SF Symbols. https://developer.apple.com/documentation/technologyoverviews/creating-custom-sf-symbols.md
- Android: Material icons in Compose. https://developer.android.com/develop/ui/compose/graphics/images/material · Scalable content. https://developer.android.com/develop/ui/compose/accessibility/scalable-content · Vector Asset Studio. https://developer.android.com/studio/write/vector-asset-studio
- Google Fonts: Material Symbols guide. https://developers.google.com/fonts/docs/material_symbols
- BITV 2.0, Anlage 2. https://www.gesetze-im-internet.de/bitv_2_0/anlage_2.html

Libraries

- Tabler Icons: https://tabler.io/icons · https://github.com/tabler/tabler-icons (LICENSE, README)
- Lucide: https://lucide.dev/guide/design/icon-design-guide · https://github.com/lucide-icons/lucide/blob/main/LICENSE
- Material Symbols: https://github.com/google/material-design-icons
- Phosphor: https://github.com/phosphor-icons/core · https://github.com/phosphor-icons/swift
- Heroicons: https://github.com/tailwindlabs/heroicons · Iconoir: https://github.com/iconoir-icons/iconoir · Bootstrap Icons: https://github.com/twbs/icons · Fluent UI System Icons: https://github.com/microsoft/fluentui-system-icons · Hugeicons: https://github.com/hugeicons/hugeicons · MDI: https://github.com/Templarian/MaterialDesign · Font Awesome: https://github.com/FortAwesome/Font-Awesome · Health Icons: https://github.com/resolvetosavelives/healthicons
- Remix Icon License v1.0: https://github.com/Remix-Design/RemixIcon/blob/master/License
- Community Compose packages: https://github.com/composablehorizons/compose-icons
- npm registry metadata (versions, dates, licences), 17–18 Dec 2026; Iconify JSON packages `@iconify-json/*` (icon names, counts).

Accessibility symbols

- Canadian Association of the Deaf: Universal Symbols of Access (approved 3 July 2015), archived: https://web.archive.org/web/2024/https://cad.ca/issues-positions/universal-symbols-of-access/
- Wikipedia: International Symbol of Access (secondary). https://en.wikipedia.org/wiki/International_Symbol_of_Access · ISO 7001 (secondary, D-038). https://en.wikipedia.org/wiki/ISO_7001
- Wikimedia Commons: International Symbol of Access; Accessibility logo. https://commons.wikimedia.org/wiki/File:International_Symbol_of_Access.svg · https://commons.wikimedia.org/wiki/File:Accessibility_logo.svg
- Accessible Icon Project. https://accessibleicon.org/
- United Nations: Accessibility logo (2015), archived. https://web.archive.org/web/20150712222651/https://www.un.org/webaccessibility/logo.shtml
- Graphic Artists Guild: Downloadable Disability Access Symbols. https://graphicartistsguild.org/downloadable-disability-access-symbols/
- DGS logo in BGBl. I 2011: https://www.gesetze-im-internet.de/normengrafiken/bgbl1_2011/j1843_0010.jpg · BFIT-Bund guide on sign-language videos: https://handreichungen.bfit-bund.de/bfit-leitfaeden/1.0/pdf/bfmb_gebaerdesprachevideos_nach_bitv.pdf
- DW-DGS, Digitales Wörterbuch der Deutschen Gebärdensprache, University of Hamburg: „gebärden“ and „Gebärdensprache“ (read 22 December 2026). https://www.sign-lang.uni-hamburg.de/korpusdict/bags/bag1009.html · https://www.sign-lang.uni-hamburg.de/korpusdict/bags/bag15.html
- Swannack, R. and Macdonald, I. (2015): "No ears allowed?" UR@UCT 1(1). https://doi.org/10.15641/ur-at-uct.v1i1.35
- Inclusion Europe: How to use the European Easy-to-Read logo (2021). http://www.inclusion-europe.eu/wp-content/uploads/2021/02/How-to-use-ETR-logo..pdf · https://www.inclusion-europe.eu/easy-to-read/
- Netzwerk Leichte Sprache: Das Qualitätssiegel. https://www.netzwerk-leichte-sprache.de/de/infos-zur-leichten-sprache/das-qualitaetssiegel
- Fahrerlaubnis-Verordnung § 2. https://www.gesetze-im-internet.de/fev_2010/__2.html

Shipping

- W3C: CSS Color Adjustment Module Level 1, CR Snapshot 16 Dec 2025. https://www.w3.org/TR/css-color-adjust-1/
- MDN: forced-color-adjust, print-color-adjust; @mdn/browser-compat-data 8.1.14. https://developer.mozilla.org/en-US/docs/Web/CSS/forced-color-adjust · https://developer.mozilla.org/en-US/docs/Web/CSS/print-color-adjust
- Vite: build options (`assetsInlineLimit`). https://vite.dev/config/build-options
- Iconify for Tailwind CSS 4 (`@iconify/tailwind4` 1.2.3). https://iconify.design/docs/usage/css/tailwind/tailwind4/ · https://github.com/iconify/iconify-tailwind
- `@egoist/tailwindcss-icons` 1.9.2. https://github.com/hyoban/tailwindcss-icons
- Valkyrie. https://github.com/ComposeGears/Valkyrie · svg-to-compose. https://github.com/rafaeltonholo/svg-to-compose · SwiftDraw. https://github.com/swhitty/SwiftDraw
