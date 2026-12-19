# Decisions

Log of the decisions that shape the design system. Each entry states the decision, who made it and why. Entries marked **proposed** wait for the association's approval at the next milestone review; entries marked **decided** are binding until a later entry replaces them. Never edit a decided entry: add a new one that supersedes it.

| ID | Date | Status |
| --- | --- | --- |
| D-001 – D-012 | 2026-12-17 | decided by the association |
| D-013 – D-021 | 2026-12-17 | proposed by the agent; decided at Review 1 (D-014, D-015, D-017 – D-021 as proposed; D-013 changed by D-031; D-016 replaced by D-026) |
| D-022 – D-028 | 2026-12-17 | decided by the association (feedback on the first draft) |
| D-029 | 2026-12-17 | proposed by the agent; revised on 2026-12-18 after Review 1; decided at Review 1b on 2026-12-18 (print and PDF only) |
| D-030 – D-039 | 2026-12-17 | decided by the association at Review 1 |
| D-040 | 2026-12-18 | proposed by the agent; revised after Review 1b on 2026-12-18 (pale surface); decided by the association on 2026-12-18 (the pale version as it is) |
| D-041 | 2026-12-17 | decided by the association at Review 1 (recorded on 2026-12-18) |
| D-042 – D-051 | 2026-12-18 | proposed by the agent in the rework after Review 1; decided at Review 1b on 2026-12-18 (D-045 declined, so D-030 stays; the open parts of D-046 and D-048 proposed again in D-056 and D-057) |
| D-052 – D-055 | 2026-12-18 | decided by the association at Review 1b |
| D-056 | 2026-12-18 | proposed by the agent after Review 1b |
| D-057, D-058 | 2026-12-18 | proposed by the agent after Review 1b; decided by the association on 2026-12-18, as proposed |
| D-059, D-060 | 2026-12-18 | decided by the association (the open questions of the typography page; D-060 as the agent recommended) |
| D-061, D-062 | 2026-12-19 | proposed by the agent; decided by the association on 2026-12-19 (D-061 as proposed; D-062 with the association's own wording of the label) |
| D-063 | 2026-12-19 | decided by the association (the licence questions left open by D-057) |

## Decided

### D-001 Scope: one design system for every medium

The design system is the DNA of all design work of the association: print (marketing material, reports, official documents, books) and digital (website, apps, slide shows, video, social media, SaaS customization, banners, GIFs, eBooks, newsletters, …).

### D-002 Typefaces: paper Facit, screen Inter

- **Facit** (Just Another Foundry) for everything printed on paper and for the PDFs of print documents.
- **Inter** (SIL Open Font License, self-hosted) for everything seen on a screen: website, apps, slides, social-media graphics, video, banners, GIFs, eBooks, newsletters, SaaS tools.

Reason: the Facit files come from Adobe Fonts, which allows print and PDF but neither self-hosting on websites nor embedding in apps, and only members of the Creative Cloud subscription can use them. Inter is free for everyone and every tool. Inter's disambiguation features (e.g. tailed `l`, capital `I` with serifs, slashed zero) are used where characters must not be confused.

Consequence: the Facit font files are not committed and never published (`brand/fonts/facit/` is ignored by git).

### D-003 Direction: evolve the website's design, modernize where better

The current website design (colors, bands, color roles, focus indicator, accessibility rules) is the starting point. It is made explicit and evolved; where the agent finds something better or more modern, a refresh is welcome. Every change against the website is marked for review.

### D-004 Mobile apps: native Jetpack Compose and SwiftUI

Component specifications speak the vocabulary of Jetpack Compose (Material 3) on Android and SwiftUI on iOS. The implementations are not part of this project.

### D-005 Languages

- The manual is written in **German** (du, gender-inclusive colon, German typography as on the website).
- Repository documents (`README.md`, `AGENTS.md`, this file, research), code, class names and commit messages are **English**.

### D-006 Publication: public after review

The manual is built publication-ready (legal notice and privacy links, no third-party requests, full accessibility tests) and published by the association after its review (hosting: see D-022).

### D-007 Logo variants as proposals

The agent may derive logo variants (one-color, lockups, app icon, avatar, favicon) from the original vector paths, never redrawing them. Every variant stays a proposal until approved.

### D-008 Git: local repository, commit per milestone

Local git repository, branch `main`, one commit at the end of each milestone, no remote and no push unless asked.

### D-009 Tooling of the manual: VitePress with a custom theme

Chosen by the agent within the association's suggestion: VitePress (Vue, Markdown, static output) with a custom theme built from the design system's own CSS, so that the manual is itself an accessible showcase of the system.

### D-010 Work in milestones with human review

See `ROADMAP.md`. Decisions open to the association are asked explicitly, never guessed.

### D-011 Office suite: Microsoft 365

Office templates (letterhead, documents, slides) are Word and PowerPoint templates (`.dotx`, `.potx`) for Microsoft 365. The current templates in `brand/office/` may be improved but must stay Microsoft 365 files; tools such as LibreOffice may only be used locally to render previews.

### D-012 Wording: "Menschen mit Einschränkungen"

Decided by the association on 2026-12-17. The default term for the people the association works for is **"Menschen mit Einschränkungen"**, which is more humane and polite. **"Behinderung"** is used primarily for the legal status ("behindert", "schwerbehindert", Grad der Behinderung, laws such as BGG and SGB IX). Proper names, quotations and self-designations stay unchanged.

### D-013 VitePress 2 (alpha), pinned exactly

**Proposal:** The manual uses VitePress 2.0.0-alpha.21 on Vite 8 with a fully custom theme, pinned to the exact version and updated deliberately. **Reason:** VitePress 1 is tied to Vite 5 and Tailwind CSS 4 integrates best with current Vite; the custom theme uses only stable VitePress APIs (`Content`, `useData`, `useRoute`). **Alternative:** VitePress 1.6 with an older Vite.

Decided at Review 1 on 2026-12-17: VitePress 2 yes, exact pinning no – replaced by D-031.

### D-014 Own token generator instead of Style Dictionary

`scripts/build-tokens.mjs` (about 300 lines, no dependencies) turns the DTCG tokens into CSS, the Tailwind theme, Jetpack Compose, SwiftUI and JSON. **Reason:** the outputs are few and specific (color roles per mode, Compose and SwiftUI types); the generator checks that every mode defines the same roles. **Alternative:** Style Dictionary 4 with custom formats.

Decided by the association at Review 1 on 2026-12-17, as proposed.

### D-015 Inter with the alternates "tailed l" and "serifed I"

Inter is set with the OpenType features `cv05` (l with tail) and `cv08` (I with serifs) so that I, l and 1 are distinct, as recommended for readers with low vision and dyslexia. Codes additionally use slashed zero and tabular figures. **Never** `ss02` or `ss04`, which change ß.

Decided by the association at Review 1 on 2026-12-17, as proposed.

### D-016 Buttons in the shape of the logo's stripes (replaced by D-026)

**Proposal:** Buttons and other actions have fully rounded ends like the stripes of the logo (radius 999 px), at least 48 px high. Inputs keep a small radius (4 px) so that they are not mistaken for buttons.

Replaced by D-026 on 2026-12-17.

### D-017 No automatic hyphenation on screen

Text on screen is not hyphenated automatically (`hyphens: manual`, soft hyphens where needed), as on the website: browser hyphenation in German is uneven and splits words that screen-reader users and people with dyslexia read worse. Print hyphenates with care (minimum 3 + 3 letters, at most two consecutive lines). **Alternative from the research:** `hyphens: auto` with `lang="de"` for narrow columns.

Decided by the association at Review 1 on 2026-12-17, as proposed.

### D-018 Class names without prefix

Semantic classes have no prefix (`.button`, `.quotation`, `.band-emphasis`), only the CSS variables carry `--dbf-`. **Reason:** markup stays readable; the association controls all its sites. **Alternative:** `dbf-` prefix on every class for embedding in third-party systems (SaaS customization) – could be added as a build option.

Decided by the association at Review 1 on 2026-12-17, as proposed.

### D-019 Status and chart colors

Status colors red (error), amber (warning), green (success) and blue (info) are always combined with an icon and text. Charts use the Okabe–Ito palette (distinguishable with color vision deficiencies) plus patterns or direct labels.

Decided by the association at Review 1 on 2026-12-17, as proposed.

### D-020 Own link color on calm surfaces

On the pale blue calm band, links use the darker blue 800 (role `calm-link`), because blue 700 reaches only 6.87:1 there and misses AAA (7:1).

Decided by the association at Review 1 on 2026-12-17, as proposed.

### D-021 Two-tone focus indicator

The focus indicator is a 3 px outline in Neutral 950 with a 6 px yellow halo (swapped in dark mode: yellow outline, dark halo), so it is visible on every surface (2.4.13 AAA) and survives Windows contrast themes.

Decided by the association at Review 1 on 2026-12-17, as proposed.

### D-022 Publication on GitHub Pages (replaces the hosting example in D-006)

Decided by the association on 2026-12-17. The design system becomes the **public GitHub repository `digitale-barrierefreiheit/design-system`**. The manual is published as a **GitHub Page** with the custom domain **`design.digitale-barrierefreiheit.org`** (CNAME), not on Azure Static Web Apps: the audience is mainly creators and developers. Publication still happens only after the review (D-006); creating the repository and pushing is done when the association asks for it.

### D-023 Abbreviation and technical names

Decided by the association on 2026-12-17. The official abbreviation is **DBF**; it is also the technical prefix where a short one is needed (CSS variables `--dbf-*`, Compose and SwiftUI types `Dbf…`). The official namespace is **`org.digitale-barrierefreiheit`** in reverse-domain (Java-like) systems and **`digitale-barrierefreiheit.org`** elsewhere, following each system's conventions: where a hyphen is not allowed in identifiers (Java and Kotlin packages), it becomes an underscore (`org.digitale_barrierefreiheit.design`) as the Java Language Specification recommends; Apple bundle identifiers keep the hyphen; npm uses the scope `@digitale-barrierefreiheit`.

### D-024 Blue and yellow: no political concern

Decided by the association on 2026-12-17, answering the question from `research/color-contrast.md` §5.4. The association sees no risk of confusion with a political party; an association with the EU is welcome (human rights, accessibility). No stronger color differentiation is needed. Yellow stays an accent for reasons of legibility, not politics.

### D-025 Typefaces in print: Facit, Inter as fallback, plus a serif

Decided by the association on 2026-12-17, extending D-002. **Facit** stays the preferred print typeface. **Inter** may be used in print when an author or editor has no Facit licence. The system also defines a well-matching, very accessible **serif** for cases where design reasons call for it; if science shows that long printed texts read better in a serif, the serif is defined for that use too (research: `research/serif-typeface.md`).

### D-026 Button shape follows the reading direction (replaces proposal D-016)

Decided by the association on 2026-12-17. A shape rounded on one side looks as if it points there. Buttons and calls to action are therefore rounded at the **trailing end** (right in German), matching the reading direction and the arrow of the call to action. Variants: **backward** (rounded at the leading end, e.g. "Zurück") and, not as default, **non-directional** (rounded at both ends). The square end keeps the stripe idea from the logo.

### D-027 Marker with a soft edge

Decided by the association on 2026-12-17. The yellow marker stripe behind text gets a slightly blurred edge, so that it flows into the background like a real text marker.

### D-028 Navigation without hover or dropdown submenus

Decided by the association on 2026-12-17, from the experience with the website. Main navigations have no submenus that open on hover or as dropdowns: they are hard for people with motor impairments and are missed by people using strong screen magnification. Navigations are always structured lists with an accessible concept (e.g. a section page with its own list of subpages, or a disclosure button opened by click or keyboard).

### D-029 Literata as the optional serif

**Proposal** (answers D-025, research in `research/serif-typeface.md`; would extend D-002 and D-025 to screens, see the last paragraph): It is **not** proven that long printed texts read better in a serif; the strongest evidence (Richardson 2022 systematic review; Arditi & Cho 2005; Tinker, Zachrisson, Lund) finds no difference in speed or comprehension. Facit therefore stays the typeface for long print, and the system needs no serif for legibility. For design reasons (books, long reports, editorial pieces, quotations) the optional serif is **Literata** (TypeTogether, SIL OFL): lowest stroke contrast of the candidates, sturdy serifs, variable with optical sizes 7–72 and weights 200–900, true italics, x-height within 1.6 % of Facit. Never for UI, forms, Leichte Sprache or large print. Runner-up: Source Serif 4. Open: Literata lacks the narrow no-break space (U+202F); browsers fall back to another font for that space, InDesign uses its own spaces.

**Revised on 2026-12-18** after Review 1 asked whether the thin strokes of Literata are a barrier (measurements in `research/serif-typeface.md`, section "Review 1: thin strokes and stroke contrast"). The hairlines belong to the display designs (optical sizes 36–72), which browsers (`font-optical-sizing: auto`) and InDesign choose by themselves at large sizes; people who enlarge text would get exactly the finest design. The text design (optical size 12) is sturdy: its stems match Facit Regular, its thinnest strokes Facit Light, within the DBSV range for reading text. The proposal is therefore Literata **with the optical size fixed at 12 for every size**: on the web a font file instanced at optical size 12 (`docs/.vitepress/theme/fonts/literata/`, made with `research/tools/literata_webfonts.py`); in InDesign and Word only the families "Literata" and "Literata 7pt" are installed, never "Literata 36pt" or "72pt". Weights Regular, Semibold and Bold, never Light or ExtraLight; running text at least 18 px on screen (better 20 px) and 11.5 pt in print, like Facit. Never for controls, forms, Leichte Sprache, large print or texts for people with low vision. The runner-up becomes **Roboto Serif**, equally sturdy and with the sturdiest display designs of the candidates; Source Serif 4 has thinner strokes. The manual shows a book page and the display and text designs side by side (`docs/marke/typografie.md`).

**Screens:** D-002 sets Inter for everything seen on a screen, eBooks included, and D-025 added the serif for print. Literata on screens (eBooks, editorial pages of the website, long reports read as PDF on screen) would extend both decisions. To decide: Literata on screens as well, or in print and PDF only, with the web font serving only the specimen in this manual.

**Decided by the association at Review 1b on 2026-12-18** ("Yes, it's ok"): Literata with the optical size fixed at 12, as revised, **in print and PDF only**. On screens Inter stays (D-002); the web font of Literata serves only the specimens in this manual.

### D-030 Gender-inclusive language: the colon, drawn by CSS

Decided by the association at Review 1 on 2026-12-17. The association writes gender-inclusive German with the colon ("Nutzer:innen"), as long as gender research does not establish a newer form as the state of the art; neutral wording is used where it sounds natural. From its website the design system takes the convention that optical separators are drawn by CSS so that screen readers do not announce them: the gender colon (`.gender-colon`) and the thousands separator, a point as in "10.670" (`.thousands-separator`, called `.decimal-point` on the website). Review 1 found that the website's technique (`content: ':'`) still exposes the character to screen readers in Chromium; the design system therefore gives the generated character an empty text alternative (`content: ':' / ''`) and keeps the website's declaration as the fallback.

### D-031 Dependencies at their latest versions, no exact pins (changes D-013)

Decided by the association at Review 1 on 2026-12-17. Dependencies are not pinned to exact versions; they follow their latest releases (caret ranges; VitePress follows its 2.x prereleases until 2.0 is stable). Dependabot (`.github/dependabot.yml`) proposes updates every week, as on the website.

### D-032 Leichte Sprache for every important page

Decided by the association at Review 1 on 2026-12-17. Every important page and document of the association is also offered in Leichte Sprache. Complex technical descriptions, such as the component specifications of this manual, are not translated; the design system describes respectfully which content needs a version in Leichte Sprache and why technical specifications do not.

### D-033 Real people first; AI images with care (changes principle 10)

Decided by the association at Review 1 on 2026-12-17. Photos of real people are valued more than AI-generated images, but the association cannot afford a photo shoot for every topic and does not promise never to use AI images. Principle 10 therefore says "real people first" and sets rules for AI images instead of banning them.

### D-034 The three dots of the armband may be used, with respect

Decided by the association at Review 1 on 2026-12-17. The three dots and the sign of the armband (Verkehrsschutzzeichen) may be used as motifs, always with a respectful, humanistic mindset. The association's version shows the dots rotated, as in the logo. The motif file `three-dots.svg` is published again.

### D-035 Principles and motifs confirmed

Decided by the association at Review 1 on 2026-12-17. The twelve design principles are confirmed, with principle 10 as changed by D-033. The motifs derived from the logo and their rules are confirmed, with the three dots as decided in D-034.

### D-036 A fifth status type for urgent notices

Decided by the association at Review 1 on 2026-12-17. Besides error, warning, information and success, notices ("Meldungen") get a fifth type with its own colour for urgent or important announcements. Its colour is proposed in D-040.

### D-037 Small type and accents

Decided by the association at Review 1 on 2026-12-17: legal footnotes may use 0.875 rem (14 px) on screen, which WCAG 2.2 allows because it sets no minimum font size; footnotes in print are set in 9 pt; yellow covers at most 10 % of an area; Microsoft PowerPoint cannot switch on Inter's alternates `cv05` and `cv08`, which is accepted.

### D-038 No purchase of standards

Decided by the association at Review 1 on 2026-12-17. The association has no budget to buy standards such as DIN 1450:2024-11. The design system relies on freely available secondary sources and says so where a value comes from one. Claims that cannot be confirmed by at least one secondary source are dropped.

### D-039 No changes to the website yet

Decided by the association at Review 1 on 2026-12-17. The website is reworked when the design system is finished. Until then the design system only collects findings about the website (for example key figures without sources, a stock "Symbolbild") for the handover in Milestone 4.

### D-040 Colours and symbol of the fifth status type "Wichtig"

**Proposal** (answers D-036): The fifth type of notice is called "Wichtig" (code `important`). It is the voice of the association and wears the colours of the logo: a navy surface (blue-800 `#0d3f6b`, in dark mode blue-900 `#0a2c4b`) with a yellow bar and a yellow symbol (brand yellow, 8.7 : 1 and 11.5 : 1 to the surface) and white text (10.8 : 1 and 14.2 : 1). Reasons: yellow already means "highlighted" in the system (the marker) and never "warning" (warnings are amber); in light mode the inverted luminance tells this type apart from the four light ones without relying on colour vision; its symbol, the speech bubble of the logo with an exclamation mark, is unique to it. On paper the notice is white with an anthracite bar and symbol. At most one per page; never for advertising or appeals for donations. Alternative: a violet of its own, which would add a hue without a reason in the brand. The notice component (`docs/komponenten/meldung.md`, `packages/css/components/notice.css`) implements this proposal; the tokens are the roles `important` and `important-surface`.

**Revised after Review 1b on 2026-12-18.** The association found the navy surface too dominant next to the four pale types ("All other status colors are pale, the navy is too dominant with this strength"). Second version: the notice is pale like the others, in neutral instead of a hue of its own, and keeps colours of the brand in its bar and symbol: the navy of the website (blue-800, 9.9 : 1 to the surface) on neutral-50 in light mode and on paper; the yellow of the logo (11.4 : 1) on neutral-900 in dark mode; the text and links keep the calm roles (text 12.1 : 1 and 11.1 : 1). It differs from the four other types by the grey surface, its symbol and its word, never by colour alone. The symbol was accepted with D-048.

**Open point for the confirmation.** The critics found that colour now helps little to tell "Wichtig" apart; WCAG 1.4.1 is met through word and symbol. In light mode and on paper its navy bar is close to the blue-700 bar of "Hinweis" (OKLab ΔE 8, contrast between the bars 1.4 : 1), and the two surfaces differ by about one just-noticeable step (ΔE 1.8). In dark mode its yellow is close to the amber of "Achtung" (ΔE 11, 7.9 for people with red-green or blue-yellow colour blindness), and both symbols carry an exclamation mark. Options, for the association to choose: (a) keep the second version; (b) a yellow marker behind the word "Wichtig", the brand's sign for "highlighted" (D-027), which keeps the surface pale; (c) a filled symbol, which would break the outline style of the approved symbol set (D-048). The critics recommend (b).

**Decided by the association on 2026-12-18** ("Great. a)!"): the second, pale version as it is, option (a) of the open point. „Wichtig“ stands apart from „Hinweis“ and „Achtung“ by its word and its symbol and, in light mode and on paper, by its grey surface (in dark mode all five surfaces are neutral-900); its colours support word and symbol but do not carry the difference (WCAG 1.4.1). No marker behind the word, no filled symbol.

### D-041 Logo variants approved

Decided by the association at Review 1 on 2026-12-17 ("The variants are great"), approving the proposals made under D-007: the one-colour logo in black and in white, each with and without the name; the stacked logo with the name below the mark, for light and dark surfaces; the app icons for iOS and Android; the profile pictures; and the favicon. The files moved from `brand/logo/proposals/` to `brand/logo/`; `brand/logo/proposals/` keeps only what is still proposed. The association also asked for a blue one-colour variant and for a modern variant with gradients, shadows or other effects that keeps the character and shape of the logo (proposed in D-043 and D-044), and whether science recommends how to show the logo on navy (answered in D-042).

### D-042 The logo on coloured dark surfaces

**Proposal** (answers the question at Review 1 whether science recommends how to show the logo on navy; evidence in `research/review-1-evidence.md`). No study tests logos on navy, but the rules for graphics apply: parts of a graphic that are needed to recognise it need 3 : 1 against their surroundings (WCAG 1.4.11), and size does not make up for missing contrast (Pelli & Bex 2013; Mohammed & Dickinson 2000). On navy, blue 900, anthracite and neutral 900 (the calm band and the notices in dark mode) the blue of the dark-mode logo reaches only 2.1–2.8 : 1, and the foot of the speech bubble, the part that makes the ring a voice, is the thinnest shape. WCAG exempts logos because authors usually have to follow a brand's rules; the association writes those rules itself, so the logo meets the same limits as every other graphic.

- **Rule now** (within the variants approved in D-041): on coloured and grey dark surfaces (navy, blue 900, anthracite, neutral 900) the logo appears in white; the colour version for dark mode stays on near-black, where its blue reaches 3.4 : 1.
- **Proposal:** a colour version for coloured dark surfaces with the blue lightened to blue 400 `#60a3e6` (4.1–5.3 : 1 on these surfaces, 6.6 : 1 on near-black; `brand/logo/proposals/logo_dark-navy.svg`, `logo-wordmark_dark-navy.svg`). It changes a colour of the logo. To decide: whether this version exists, and if so whether the lightened blue then replaces the logo blue in the dark-mode version everywhere, also on near-black. In print the white logo stays on navy, because only white is light enough on paper.

**Decided by the association at Review 1b on 2026-12-18** ("Yes" to both questions): the colour version with blue 400 `#60a3e6` exists, and it replaces the logo blue in the dark-mode version everywhere, also on near-black, where it reaches 6.6 : 1 instead of 3.4 : 1. The dark files (`logo_dark.svg`, `logo-wordmark_dark.svg`, `logo-stacked_dark.svg`, `avatar_dark.svg`, `app-icon-ios_dark.svg`, `app-icon-android_dark.svg`) use it; the proposals `logo_dark-navy.svg` and `logo-wordmark_dark-navy.svg` were removed, because the dark version is now that version. The white logo stays for dark photos and one-colour use, and on navy in print. The original files of the designer remain in the history of the repository.

### D-043 Shade of the blue one-colour logo

**Proposal** (answers the request at Review 1 for a blue variant): the blue one-colour logo (`brand/logo/proposals/logo_blue.svg`, `logo-wordmark_blue.svg`, `logo-stacked_blue.svg`) is drawn in the logo's own blue `#1d71b8`, which reaches 5.1 : 1 on white and 4.5 : 1 on light blue and already has print values (CMYK, Pantone). **Alternative:** blue 700 `#11558e`, 7.7 : 1 on white, with more contrast but no longer the blue of the logo and without print values of its own.

**Decided by the association at Review 1b on 2026-12-18** ("Yes"): the logo's own blue `#1d71b8`. The files moved from `brand/logo/proposals/` to `brand/logo/`.

### D-044 Logo versions with effects: "Nachhall" and "Ebenen"

**Proposal** (answers the request at Review 1 for a modern version with gradients, shadows or other effects that keeps the logo's character and shape). Both versions keep the paths and the structure of the logo:

- **Nachhall** (echo): the speech bubble – the foot and the two blue segments – in lightened blue, which fades through the neighbouring segments into the grey, as if the voice echoed in the ring; the yellow keeps its hard edge. For dark surfaces.
- **Ebenen** (layers): the logo in three layers – the outer ring with the foot behind, the inner ring with dots and stripes in the middle, the person in front – each casting a soft shadow, light from the top left. Light and dark; in video the layers can move separately.

Rules: only for big appearances (stage, video, posters, social media, merchandise), never in letters, reports, the website or apps; the mark at least 300 px wide on screen or 100 mm in print (the versions with the name only on very large surfaces); one logo with effects per view and no other effects beside it. The dark versions use the lightened blue of D-042 and depend on that decision. Open: the "Ebenen" files are about 120 KB; neither version has been tested in Microsoft 365. Rejected during the work: grey-to-yellow gradients on light surfaces, bevel reliefs and shadows that end in the gaps between the segments (`LESSONS.md`). The design critic recommends offering "Nachhall" alone: it grows from the logo's own idea (the speech bubble), whereas soft drop shadows are a generic trait (`research/human-design-vs-ai-slop.md`) and almost vanish on near-black.

**Decided by the association at Review 1b on 2026-12-18** ("Both"): both versions, under the rules above; the files moved to `brand/logo/`. Still to do in Milestone 3: the test in Microsoft 365 and a smaller file for "Ebenen".

### D-045 The gender colon as a real character (would revise D-030)

**Proposal** (from the language research after Review 1, `research/language-review-1.md`). D-030 hides the gender colon from screen readers. The research found that this changes the meaning: screen readers then read "Nutzerinnen" and "jeder", so the inclusive form is heard as the feminine or the masculine one. With a real colon, NVDA in its default settings makes a short pause, which the DBSV and the federal accessibility office (BFIT-Bund) describe as the spoken gender gap; JAWS says "Doppelpunkt". Proposal: write the gender colon as a real character again, so that the manual's build no longer draws it by CSS; the thousands separator stays drawn by CSS, because hiding it does not change the number that is read. Before deciding, the association could ask members who use screen readers which version they prefer. Until the association decides, D-030 applies; the manual explains both (`docs/marke/sprache.md`).

**Declined by the association at Review 1b on 2026-12-18** ("It should stay hidden"): the gender colon stays drawn by CSS and hidden from screen readers; D-030 applies unchanged. The manual explains what screen readers say with a real colon (`docs/marke/sprache.md`).

### D-046 Leichte Sprache: open questions

**Proposal** (follows D-032; rules in `docs/marke/sprache.md`, section "Leichte Sprache"). The manual describes what needs Leichte Sprache and how it is written (BMAS rules and DIN SPEC 33429 as summarised by free sources, D-038). Still to decide:

- **Sie or du:** the BMAS and the Netzwerk Leichte Sprache recommend "Sie" for adults; the association's voice is "du".
- **Who checks the texts:** the rules ask for a test group of at least two people with learning difficulties who have the last word; an own group or an external office.
- **Link on every page:** a link "Leichte Sprache" at the top of every page, with or without the BMAS sign "Leichte Sprache" (free to use for texts that follow DIN SPEC 33429; listed on the symbols page, `docs/marke/symbole.md`).
- **German Sign Language:** whether the most important explanations are also offered as DGS videos.
- **No gender characters** (an exception to D-030): texts in Leichte Sprache use neutral words such as "Menschen" and "Mitglieder" instead of the gender colon, as the BMAS rules ask.

After these decisions the manual gets its own page in Leichte Sprache.

**Decided in part by the association at Review 1b on 2026-12-18**: texts in Leichte Sprache say **"du"**, like every text of the association. For the other questions the association asked for recommendations, given that it has no people with disabilities who could check its texts; they are proposed in D-056. The Leichte Sprache version of the DIN SPEC 33429 draft (2023), which the association linked, was read for this: it advises "Sie" for readers of 14 years and older and notes that "du" can make them feel devalued (page 77). The manual names the recommendations of the BMAS, the Netzwerk Leichte Sprache and the DIN draft next to the decision, and attributes each rule to its source.

**Confirmed by the association on 2026-12-18** ("Keep"), after the recommendations of the BMAS, the Netzwerk Leichte Sprache and the DIN draft for „Sie“ had been laid out to it: texts in Leichte Sprache keep „du“.

### D-047 Small print on screen: 15 px instead of 14 px

**Proposal** (refines D-037, which allows 0.875 rem for legal footnotes because WCAG 2.2 sets no minimum font size). Since 2026 a note in EN 301 549 (V4.1.1, cited from free secondary sources, D-038) recommends an x-height of at least 8 px for the smallest text. Inter's lowercase letters are 7.6 px high at 14 px and 8.2 px at 15 px. Proposal: raise the token `fine` from 0.875 rem to 0.9375 rem (15 px); it costs hardly any space.

**Decided by the association at Review 1b on 2026-12-18** ("Yes"): the token `fine` is 0.9375 rem (15 px), for legal footnotes only. This refines D-037.

### D-048 Symbols: library, delivery and rules

**Proposal** (answers Review 1: "a page about icons / symbols" and "can we include icons directly into our CSS package, even when an existing library is reused and extended with own icons?"; research in `research/icons.md`, manual page `docs/marke/symbole.md`).

- **Library:** Tabler Icons (MIT), outline style: the same construction as the system's own symbols (24-unit grid, stroke 2, round caps and joins, circles of radius 9), the widest coverage of accessibility subjects among stroke sets, active maintenance and a Vue package. Runner-up: Lucide (fewer accessibility symbols, larger circles, part of the default stack of AI tools).
- **Delivery:** yes, the symbols are part of the CSS package. One manifest `icons/icons.json` names each symbol by its meaning, never by its shape (one meaning, one symbol: WCAG 3.2.4), with its German name and whether it follows the reading direction. `scripts/build-icons.mjs` checks the construction of every glyph and generates the Tailwind utilities `icon-<meaning>` with SVG data URIs (`packages/css/icons.css`), clean SVGs and metadata for the component library and the apps (`packages/icons/`) and the MIT notices; a test fails when the generated files are out of date. Own symbols live in `icons/own/` and join on Tabler's construction; the five status symbols are the first. Markup: `<span class="icon icon-download" aria-hidden="true"></span>`. Outputs for Jetpack Compose (`ImageVector`) and custom SF Symbols follow later.
- **Rules:** words first – a symbol stands next to a word that says the same; symbols without a visible word only for close (in the top corner of a dialog, a popover or a notice, where the cross has long been usual), search, print and home, plus play and pause in a media player and, in the top bar of an app, back, share and more as the platforms do – always with a hidden name and a tooltip; delete always keeps its word, because it destroys data; 1.25 em next to labels, 1.5 em for the status symbol of a notice, 1.125 em in running text, never smaller than the text, one stroke weight; native apps use the platform's symbols for platform actions and ours only for our own meanings; accessibility signs of others (the DGS logo of BITV 2.0, the UN accessibility logo, the International Symbol of Access for buildings only, the European Easy-to-Read logo under its conditions, the BMAS sign "Leichte Sprache", free for texts that follow DIN SPEC 33429) are used as their publishers allow; never the slashed ear, the puzzle piece, the wheelchair for accessibility in general or the three dots of the armband as a symbol.
- **Construction:** no path enters the margin of 2 units, which the build checks; round and straight shapes keep the whole stroke out of it, pointed shapes such as the warning triangle may reach in by half a stroke for optical balance. This is Tabler's own practice: 95 % of its 5,683 outline glyphs keep their paths out of the margin, 64 % their whole stroke (measured with the checker of `scripts/build-icons.mjs`).
- **"Wichtig":** redrawn after the design review. The first version joined the foot to a smaller circle and let it run below the ring like a descender, so it read as a "p". The foot now hangs on the circle of radius 9 and ends on its bottom line. In the logo the foot stands apart from the ring; at 18–24 px such a gap closes or reads as a loose stroke, so the symbol joins them.
- **Open:** the licence under which others may use the association's own symbols (and the design system as a whole); which accessibility signs the association uses; a sign-language symbol drawn with Deaf people; a group of members who test new symbols for recognition, starting with "Wichtig" (shown first without its word).

**Decided by the association at Review 1b on 2026-12-18** ("Symbols looking great"): library, delivery, rules, construction and the symbol "Wichtig" as proposed. The licence of the association's own symbols is proposed in D-057. The accessibility signs for Leichte Sprache and German Sign Language are proposed in D-056; a sign-language symbol drawn with Deaf people and tests of new symbols wait for the partnerships proposed there.

### D-049 Clear space and minimum sizes of the logo

**Proposal** (recorded on 2026-12-18; the manual marked both as open since Milestone 1, `docs/marke/logo.md`). Clear space on every side: ¼ of the width of the logo mark, measured from the visible edge; in very tight places such as an app bar at least the height of the head of the person in the logo (about 1/7 of the width). Minimum sizes: the logo mark alone 24 px on screen and 10 mm in print, the logo with name 120 px and 35 mm (its capitals are then 8 px high); 200 px or more where there is room. To decide: whether ¼ of the width is the rule or the head height; the minimum sizes after test prints.

**Decided by the association at Review 1b on 2026-12-18** ("Yes"): ¼ of the width of the logo mark is the rule, the head height only in very tight places. The minimum sizes stay provisional until test prints in Milestone 3.

### D-050 Print colours of the logo and the palette

**Proposal** (recorded on 2026-12-18; open in the manual since Milestone 1, `docs/marke/logo.md` and `docs/marke/farben.md`). The CMYK values were reconstructed for ISO Coated v2 (FOGRA39) and meet the screen colours within ΔE 2 on coated paper; the nearest Pantone colours of the blue are 2175 U and 2383 C. Before they become binding they are compared with the original artwork of the logo's designer and checked with proof prints on the papers the association uses. To decide: whether the association fixes a Pantone spot colour for the blue.

**Decided by the association at Review 1b on 2026-12-18** ("Yes" to both questions): the association has the original artwork of the logo's designer, and the blue gets a Pantone spot colour. Next steps: the artwork joins the repository in `brand/`, the CMYK and Pantone values are compared with it, and the spot colour is chosen with proof prints in Milestone 3. Until then the manual marks the print values as provisional.

### D-051 Typeface for program code

**Proposal** (recorded on 2026-12-18; open in the manual since Milestone 1, `docs/marke/typografie.md`). **JetBrains Mono** (SIL Open Font License) for program code only, never for data: large lowercase letters, clearly distinct 0/O and 1/l/I; set about 10 % smaller than Inter so that the x-heights match. The token `font.family.mono` already names it; the manual shows code in the system's monospace font until it is embedded. Alternative: Atkinson Hyperlegible Mono.

**Decided by the association at Review 1b on 2026-12-18** ("JetBrains Mono is great"): JetBrains Mono, embedded in the CSS package as a Latin subset of the variable font (`packages/css/fonts/jetbrains-mono/`, SIL Open Font License, made with `research/tools/jetbrains_mono_webfont.py`), with ligatures switched off so that every character appears as typed.

### D-052 Links open in the same tab; links to other websites are marked

Decided by the association at Review 1b on 2026-12-18 ("Yes, but external should be marked as external (Symbol, ARIA information)"). On every website of the association, links open in the same tab, links to other websites included (WCAG 3.2.5, technique G201): a tab that opens unasked disorients people who use a screen reader or a magnifier and breaks the Back button. Links to other websites are marked twice: the symbol "Externer Link" (`icon-external`) after the link text, and a hidden text " (externer Link)" inside the link. Screen readers then announce it with the link, also in their list of links, and the name still begins with the visible text for voice control (2.5.3); `aria-describedby` would be missing from link lists, and `aria-label` would replace the visible text. Websites on `digitale-barrierefreiheit.org` and its subdomains are not other websites. The CSS class `link-external` draws the symbol (`packages/css/bricks/content.css`); a link to a file on another website shows this symbol instead of the download symbol. The manual's build marks its Markdown links itself, and a test checks every built page. The Leichte Sprache version of the DIN SPEC 33429 draft asks for the same: links to other offers must be marked (page 148).

### D-053 File sizes in KB and MB, counted in 1,024

Decided by the association at Review 1b on 2026-12-18 ("Yes, KB"). File sizes are written "KB" and "MB", with 1 KB = 1,024 bytes and 1 MB = 1,024 KB, as on the association's website and in Windows, and with a narrow no-break space between number and unit ("120 KB", "2,6 MB").

### D-054 Layouts are part of the design system

Decided by the association at Review 1b on 2026-12-18, as a requirement. Besides the UI components, the design system specifies layouts: **app frames (app shells)** for the website and the apps, **slide layouts** for presentations and **print layouts** for documents. Each layout explains why it is laid out that way: its grid, reading order and priorities, how it works with assistive technology, at 320 CSS px, at 200 % text size and on paper, and the evidence behind it. App frames follow in Milestone 2 with the components, slides in Milestone 2 with the digital media, print layouts in Milestone 3.

### D-055 The drafts are published now

Decided by the association at Review 1b on 2026-12-18 ("Please also commit and push your drafts to GitHub so they are available as GitHub page"). This carries out D-022 before Milestone 4: the repository `digitale-barrierefreiheit/design-system` is public, and a GitHub Actions workflow (`.github/workflows/pages.yml`) tests the manual on every push to `main` and publishes it on GitHub Pages. Until the domain `design.digitale-barrierefreiheit.org` points to GitHub Pages (a CNAME record that the association sets), the manual is served at `https://digitale-barrierefreiheit.github.io/design-system/`; the workflow takes the base path from `actions/configure-pages`. The manual keeps marking what is not decided ("Vorschlag – noch nicht beschlossen", "Vorläufig"). Commits carry no co-author lines.

**Custom domain since 2026-12-18.** Right after the first deployment, the custom domain was entered in the repository's Pages settings; its DNS record already pointed to GitHub Pages. The first build, made for the base path `/design-system/` of the project page, was built again for the root of the domain. The manual is served at `https://design.digitale-barrierefreiheit.org/`; the project page redirects there. The deploy job fails when the path of the published address differs from the path the manual was built for; after a change of the custom domain, the workflow runs again.

**HTTPS enforced since 2026-12-18**, as the association approved: the repository's Pages settings answer plain http with a permanent redirect to https.

### D-057 Licences of the design system

**Proposal** (answers the question at Review 1b: "Do you have a recommendation about license for our own symbols/icons? Creative Commons, MIT?"). This is not legal advice.

- **Code and own symbols: MIT.** The CSS, the tokens and their generated outputs, the scripts and the association's own symbols. MIT is the licence of Tabler Icons, so the symbol package has one licence for all its symbols; it is short, known to developers and allows the use in apps. Creative Commons itself advises against its licences for software, and the symbols ship as code (CSS, SVG, Compose, SwiftUI).
- **Texts and images of the manual: CC BY 4.0.** Others may reuse and adapt them if they name the source, which serves the association's aim of spreading accessible design.
- **Excluded: the brand.** The logo, the word mark, the name and the motifs taken from the logo (the segmented ring, the speech bubble, the three dots of the armband) keep all rights reserved; they identify the association. Material of others keeps its licence: Inter, Literata and JetBrains Mono (SIL Open Font License), Tabler Icons (MIT), Facit (Adobe Fonts, never distributed, D-058).
- **Files:** `LICENSE` (MIT) and a licence section in `README.md` for the texts and the exclusions; optionally the REUSE convention (`LICENSES/` and SPDX lines) to state the licence of every file.

Until the association decides, the repository is public without a licence, which means that others may read it but not reuse it.

**Decided by the association on 2026-12-18** ("Ok"), as proposed. Applied on 2026-12-19, to the letter of the proposal, because a licence once granted cannot be taken back: `LICENSE` (MIT) at the root of the repository; the licence section of `README.md`, which lists what each licence covers; the manual's page „Lizenzen“ (`docs/lizenzen.md`), linked from the footer of every page and from the pages on the CSS package, the tokens and the symbols, which also names the authors of the fonts and symbols of others with links to their licence texts, because the manual ships them; and a short notice in the first comment of the CSS package (`packages/css/index.css`) that names the brand as not covered. Built stylesheets lose that comment (the manual's own build keeps only Tailwind's banner), so the page asks everyone to pass the `LICENSE` file on. How the agent read the proposal:

- **Code** includes the code that builds the manual (`docs/.vitepress/`, without the Literata fonts), the manual's code samples, so that they can be copied into projects like the CSS package, the symbol manifest `icons/icons.json`, the measuring scripts of the research (`research/tools/`) and the tests.
- **The symbol „Wichtig“** is one of the association's own symbols and so under MIT, although it is drawn after the speech bubble of the logo; the speech bubble as a motif stays reserved.
- **The motif files inside the CSS package** (`packages/css/motifs/`: the ring of `.band-emphasis` and of a loading `.button`) stay reserved like every motif. Whoever uses the package for something other than the association replaces them or asks first.
- **Texts the proposal does not name** – the research digests (`research/`, without its tools) and the repository's documents (`README.md`, `AGENTS.md`, `DECISIONS.md`, `LESSONS.md`, `ROADMAP.md`) – are not licensed until the association decides; asked on 2026-12-19. Neither are the Microsoft 365 templates in `brand/office/`, which carry the logo.

The REUSE convention is not applied yet; it can follow when someone needs the licence of every single file.

### D-058 Facit stays on the computers that hold its licence

**Proposal** (answers the request on 2026-12-18 to keep the Facit files in GitHub secrets or encrypted in the repository, so that only the build can use them). Facit comes from Adobe Fonts. Adobe's licensing FAQ says that fonts from Adobe Fonts may not be installed on a server, copied to another computer or a shared drive, or packaged with files; a GitHub Actions runner is a server, and a secret or an encrypted copy still copies the files there. Documents made with the fonts, such as PDFs with embedded fonts and images, may be shared. The build does not need Facit: the manual shows Inter on screens (D-002), and no step of the build or of the tests reads Facit. Rules:

- The Facit files are never committed, neither in clear text nor encrypted, never stored as secrets and never copied into build output.
- Printed matter is set on computers with an Adobe Creative Cloud subscription; its PDFs with embedded fonts are shared.
- If the association ever needs Facit on a server, for example to make PDFs automatically, it licenses that use from Just Another Foundry, the publisher of Facit.

Source: Adobe, Font licensing FAQs (https://helpx.adobe.com/ca/fonts/web/font-licensing/font-licensing.html), the questions on servers, other computers and shared documents (read through search results on 2026-12-18; the page refuses automated requests).

**Decided by the association on 2026-12-18** ("Ok"), as proposed.

### D-059 Body text on screens stays at 18 px

Decided by the association on 2026-12-18 ("18px"), answering an open question of the typography page since Milestone 1: whether body text on screens grows from 18 px to 19–20 px for the association's readers with low vision. It stays at 1.125 rem (18 px), the token `text.size.body`. Readers who need larger text enlarge it in the browser or the operating system, so every page has to work at 200 % text size (WCAG 1.4.4).

### D-060 Facit's l with a tail throughout

Decided by the association on 2026-12-18 ("as you recommend"), answering the other open question of the typography page since Milestone 1: whether Facit's alternate `l.alt`, the l with a tail, which Facit offers only through `aalt` and the glyph panel, replaces the plain `l` in the whole document or only in body text and forms. The agent recommended the whole document: in every text set in Facit – headings, body text, tables, captions and forms – `l` becomes `l.alt`. Reasons: Inter carries its l with a tail (`cv05`, D-015) in every text on screens, so paper and screen look alike; headings, names and short labels are where letters have the least context around them; and one saved query for the whole document is simpler and safer than a choice by paragraph style. The query runs again before every PDF export, because new text gets the plain `l`. Word cannot reach `l.alt` (Facit has no stylistic set for it); which typeface the Word templates use is settled with the templates in Milestone 3.

### D-061 Paper tone of long reports and eBooks: pure white

**Proposal** (answers the open question of the colours page since Milestone 1: pure white, or a very slightly warm white such as `#fbfaf7` for long reports and eBooks). The agent proposes pure white. The evidence for a warm tone is weak: a single online study found slightly better reading on warm backgrounds than on cool ones, for readers with and without dyslexia (Rello and Bigham 2017, n = 341; `research/color-contrast.md`, background tints and open question 5); it compared tints, not white against a nearly white tone, and the contrast lost is negligible either way. Against a tone of the association's own: on paper the stock decides the tone, and a printed tint costs an extra colour or turns into a raster; eBook readers set their own background and override a tone in the document; a second white is one more value to keep in step across Word, InDesign and the screen. If a special print wants a warm tone, the print shop chooses a warm paper; the file stays white.

**Decided by the association on 2026-12-19** ("Pure white"), as proposed: long reports and eBooks get no paper tone of their own; the file stays pure white, and a warm effect in print comes from the paper. Applied on the colours page (section „Papier“), whose open question is closed.

### D-062 Label of the start page's call to action

**Proposal** (a finding of the design critic on the decision of 2026-12-18 to introduce the call to action with the sentence „Kommunikation beginnt mit Haltung und Prinzipien.“ and to give it the short label „Haltung und Prinzipien lesen“). On the most common phone widths, from 340 to 400 px, the sentence breaks before „Haltung und Prinzipien.“, which then stands directly above the button's „Haltung und Prinzipien lesen“: the same words twice in a row, made by the line break rather than by the design. On wide screens and on paper the repetition reads as intended, a statement followed by the action. No spacing, line break or no-break space removes it. Options: (a) keep the label and accept the repetition on phones; (b) the label „Lesen, wofür wir stehen“, the start page's own description of the target page in „Wo du anfängst“. With (b) the sentence still names „Haltung“, as the association asked at Review 1b; the label fits on one line from 360 px, and at 200 % text its words stay whole even at 320 px. The agent recommends (b). Until the association decides, the start page keeps the decided label.

**Decided by the association on 2026-12-19** ("As you recommended "Wofür wir stehen""): option (b), in the association's own wording. The label is „Wofür wir stehen“, without the „Lesen,“ that the agent had proposed; a call to action already shows by its arrow and its rounded end that it leads somewhere (D-026). The sentence „Kommunikation beginnt mit Haltung und Prinzipien.“ stays above it. The test of the narrow call to action no longer relies on the label of the start page: it sets a label with a wide word itself.

### D-063 Licences of the research, the repository's documents and the ring in the CSS package

Decided by the association on 2026-12-19 ("Yes"), answering the two questions that the application of D-057 left open:

- **Research and documents: CC BY 4.0.** The research digests (`research/`, without its tools, which are code under MIT) and the documents of the repository – `README.md`, `AGENTS.md`, `DECISIONS.md`, `LESSONS.md`, `ROADMAP.md` – are under CC BY 4.0 like the texts of the manual. The agent counted the definitions of the critic agents and of the review skill in `.claude/` as documents of the repository too, and the workflows in `.github/` and the configuration files as code under D-057.
- **The ring in the CSS package.** Others may use the CSS package with the ring of the logo that two of its components show: the emphasis band (`.band-emphasis`) and the loading button (`.button[aria-busy]`). Applied narrowly, because MIT would let anyone take the ring out and use it anywhere, against the exclusion of the brand in D-057: the motif files in `packages/css/motifs/` may be used and passed on unchanged as part of the package, in the components that show them, also in products that are not the association's. Taken out of the package, the ring stays reserved like every motif. No use may look as if it came from the association or as if the association endorsed it.

The logo, the word mark, the name, the other motifs and the Microsoft 365 templates in `brand/office/`, which carry the logo, stay excluded as decided in D-057. Applied in `README.md`, on the page „Lizenzen“, in the first comment of `packages/css/index.css`, on the pages on the CSS package and on the motifs, and in `AGENTS.md`.

## Proposed

Proposals wait for the association's decision at the next milestone review.

### D-056 Leichte Sprache without a test group of the association's own

**Proposal** (answers the question at Review 1b: what we recommend for the open parts of D-046, given that the association has no people with disabilities who could check texts):

- **Checking:** an office for Leichte Sprache translates the texts and has its own test group of people with learning difficulties check them; the checkers are paid. Start with the start page, membership and contact; the other pages of D-032 follow as the budget allows. A text that no test group has checked is not published as Leichte Sprache. AI programs may prepare drafts; the BMAS asks that a translator and a test group check every AI translation (Ratgeber, Heft 2).
- **Link and sign:** a link "Leichte Sprache" at the top of every page, with the BMAS sign "Leichte Sprache" (free for texts that follow DIN SPEC 33429). The DIN draft asks for the marking in the upper area of a website (page 128); the BMAS asks for the term and a symbol or logo. The European Easy-to-Read logo only where its conditions are met.
- **Gender:** neutral words first ("Menschen", "Mitglieder"), otherwise pair forms ("Mitarbeiter und Mitarbeiterinnen"); no gender colon in Leichte Sprache, an exception to D-030, because there the colon keeps its one function as a punctuation mark (BMAS). The DIN draft also allows gender characters if the text explains them; the test group can be asked.
- **German Sign Language:** DGS videos only with Deaf people whose first language is DGS, never with signing avatars: the World Federation of the Deaf and WASLI caution against avatars as a replacement for human signers (2018), and German Deaf associations advised urgently against the avatars on the German market in 2024. The first video explains the start page, with BITV 2.0 § 4 as the benchmark, once there is a budget; the DGS logo of BITV 2.0 marks the link "Gebärdensprache".
- **Partnerships:** in the long run, paid partnerships with self-advocacy organisations of people with disabilities, which also check images (D-033) and test new symbols (D-048).

After these decisions the manual gets its own page in Leichte Sprache.
