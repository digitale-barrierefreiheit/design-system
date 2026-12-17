# Decisions

Log of the decisions that shape the design system. Each entry states the decision, who made it and why. Entries marked **proposed** wait for the association's approval at the next milestone review; entries marked **decided** are binding until a later entry replaces them. Never edit a decided entry: add a new one that supersedes it.

| ID | Date | Status |
| --- | --- | --- |
| D-001 – D-012 | 2026-12-17 | decided by the association |
| D-013 – D-021 | 2026-12-17 | proposed by the agent (D-016 replaced by D-026) |
| D-022 – D-028 | 2026-12-17 | decided by the association (feedback on the first draft) |
| D-029 | 2026-12-17 | proposed by the agent |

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

## Proposed

Proposals are added here during Milestone 1 and confirmed or rejected at its review.

### D-013 VitePress 2 (alpha), pinned exactly

**Proposal:** The manual uses VitePress 2.0.0-alpha.21 on Vite 8 with a fully custom theme, pinned to the exact version and updated deliberately. **Reason:** VitePress 1 is tied to Vite 5 and Tailwind CSS 4 integrates best with current Vite; the custom theme uses only stable VitePress APIs (`Content`, `useData`, `useRoute`). **Alternative:** VitePress 1.6 with an older Vite.

### D-014 Own token generator instead of Style Dictionary

**Proposal:** `scripts/build-tokens.mjs` (about 300 lines, no dependencies) turns the DTCG tokens into CSS, the Tailwind theme, Jetpack Compose, SwiftUI and JSON. **Reason:** the outputs are few and specific (color roles per mode, Compose and SwiftUI types); the generator checks that every mode defines the same roles. **Alternative:** Style Dictionary 4 with custom formats.

### D-015 Inter with the alternates "tailed l" and "serifed I"

**Proposal:** Inter is set with the OpenType features `cv05` (l with tail) and `cv08` (I with serifs) so that I, l and 1 are distinct, as recommended for readers with low vision and dyslexia. Codes additionally use slashed zero and tabular figures. **Never** `ss02` or `ss04`, which change ß.

### D-016 Buttons in the shape of the logo's stripes (replaced by D-026)

**Proposal:** Buttons and other actions have fully rounded ends like the stripes of the logo (radius 999 px), at least 48 px high. Inputs keep a small radius (4 px) so that they are not mistaken for buttons.

### D-017 No automatic hyphenation on screen

**Proposal:** Text on screen is not hyphenated automatically (`hyphens: manual`, soft hyphens where needed), as on the website: browser hyphenation in German is uneven and splits words that screen-reader users and people with dyslexia read worse. Print hyphenates with care (minimum 3 + 3 letters, at most two consecutive lines). **Alternative from the research:** `hyphens: auto` with `lang="de"` for narrow columns.

### D-018 Class names without prefix

**Proposal:** Semantic classes have no prefix (`.button`, `.quotation`, `.band-emphasis`), only the CSS variables carry `--dbf-`. **Reason:** markup stays readable; the association controls all its sites. **Alternative:** `dbf-` prefix on every class for embedding in third-party systems (SaaS customization) – could be added as a build option.

### D-019 Status and chart colors

**Proposal:** Status colors red (error), amber (warning), green (success) and blue (info) are always combined with an icon and text. Charts use the Okabe–Ito palette (distinguishable with color vision deficiencies) plus patterns or direct labels.

### D-020 Own link color on calm surfaces

**Proposal:** On the pale blue calm band, links use the darker blue 800 (role `calm-link`), because blue 700 reaches only 6.87:1 there and misses AAA (7:1).

### D-021 Two-tone focus indicator

**Proposal:** The focus indicator is a 3 px outline in Neutral 950 with a 6 px yellow halo (swapped in dark mode: yellow outline, dark halo), so it is visible on every surface (2.4.13 AAA) and survives Windows contrast themes.

### D-029 Literata as the optional serif

**Proposal** (answers D-025, research in `research/serif-typeface.md`): It is **not** proven that long printed texts read better in a serif; the strongest evidence (Richardson 2022 systematic review; Arditi & Cho 2005; Tinker, Zachrisson, Lund) finds no difference in speed or comprehension. Facit therefore stays the typeface for long print, and the system needs no serif for legibility. For design reasons (books, long reports, editorial pieces, quotations) the optional serif is **Literata** (TypeTogether, SIL OFL): lowest stroke contrast of the candidates, sturdy serifs, variable with optical sizes 7–72 and weights 200–900, true italics, x-height within 1.6 % of Facit. Never for UI, forms, Leichte Sprache or large print. Runner-up: Source Serif 4. Open: Literata lacks the narrow no-break space (U+202F); browsers fall back to another font for that space, InDesign uses its own spaces.

