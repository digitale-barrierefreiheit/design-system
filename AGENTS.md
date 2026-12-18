# AGENTS.md

Central instructions for AI agents working in this repository. The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

## Goal

This repository holds the **design system of Digitale Barrierefreiheit e.V.**, a German non-profit association (eingetragener Verein) in Nuremberg that promotes the accessibility of digital products in German-speaking regions. The design system is the DNA of every design activity of the association, in print and digital media (D-001 in `DECISIONS.md`). It consists of:

1. **The manual** (`docs/`, German): explains to humans and technical actors how to design for the association – brand, logo, color, typography, motifs, imagery, language, layout, components, print, digital media, marketing.
2. **Design tokens** (`tokens/`): the single source of all design values, compiled for CSS/Tailwind, Jetpack Compose and SwiftUI.
3. **The CSS** (`packages/css/`): domain, business and semantic classes built from Tailwind CSS utilities with `@apply`. Humans assemble layouts from these classes like bricks; utility classes never appear in markup.
4. **The UI component specification**: for every component its CSS classes, sample usage, sample rendering and the API definitions for Vue/Nuxt, Jetpack Compose and SwiftUI. **The framework implementations are not part of this project**; they live in their own component-library project. This repository specifies how components look and behave.

Audience of the association: German-speaking persons with disabilities, politics, organizations, education and science. **Every barrier in a design undermines the association's credibility.** Accessibility is never traded for aesthetics, convenience or speed.

## Status and decisions

- `ROADMAP.md` lists the milestones and their status. Work happens milestone by milestone; each ends with a review by the association. Do not start the next milestone before its review.
- `DECISIONS.md` records every decision. Decided entries are binding. Anything the association has not decided MUST be asked explicitly or added as a **proposed** entry; never guess. Key decisions:
  - Typefaces: **Facit on paper, Inter on screens** (D-002); Inter may replace Facit in print without a licence; an optional serif for design reasons (D-025).
  - **Evolve** the website's design, modernize where better (D-003). Reference website: `/home/verein/dev/website` (read its `AGENTS.md`).
  - Native apps: **Jetpack Compose and SwiftUI** (D-004).
  - Manual in **German**, repository in **English** (D-005).
  - Office suite: **Microsoft 365** (D-011).
  - Wording: **„Menschen mit Einschränkungen“**; „Behinderung“ mainly for the legal status (D-012).
  - Publication: public GitHub repository `digitale-barrierefreiheit/design-system`, manual as a GitHub Page on `design.digitale-barrierefreiheit.org` (D-022). Do not create the repository or push until the association asks.
  - Abbreviation **DBF**, technical prefix `dbf`/`Dbf`; namespace `org.digitale-barrierefreiheit` (Java-like: `org.digitale_barrierefreiheit`) or `digitale-barrierefreiheit.org` (D-023).
  - Buttons are rounded at the end they point to: the trailing end by default, the leading end for backward actions, both ends for non-directional ones (D-026).
  - Navigation: no hover or dropdown submenus; navigations are structured lists (D-028).
  - Gender-inclusive colon; the gender colon and the thousands separator are drawn by CSS and hidden from screen readers (`.gender-colon`, `.thousands-separator`, D-030). In the manual's Markdown, write "Nutzer:innen" and "10.670"; the build sets the spans (escape `\:` for a literal colon).
  - Every important page also in Leichte Sprache; technical specifications are not translated (D-032).
  - Real people first; AI images only labelled, never of real persons, checked by people with lived experience (D-033).
  - The three dots of the armband are a motif, used with respect and always rotated as in the logo (D-034).
  - Dependencies follow their latest versions without exact pins; Dependabot proposes updates weekly (D-031).
- `LESSONS.md` collects what reviews found and the rules derived from them. Read it before designing; extend it after every review round (see "Improving the system").

## Design quality

The association demands designs that a skilled human designer would make. Designs that look AI-generated ("AI slop") are defects.

- Derive ideas from the brand itself. The association explicitly values brand-derived ideas such as the segmented ring of the logo shining through the membership banner of the website. The logo offers: the **segmented double ring**, the blue **foot** that turns the ring into a **speech bubble** ("Wir geben digitaler Inklusion eine Stimme"), the person with the yellow **armband with three dots** (a German traffic-protection sign, best known as the sign of blind and visually impaired people), the **dots and rounded stripes** like a list or Braille, and the progression **from blue to yellow**.
- Avoid generic traits: glows, radial "light" gradients, glassmorphism, gradient text, purple gradients, uniform rows of identical cards with icons, centered everything, soft shadows on everything, emoji as icons, decorative blobs, fake statistics, generic stock imagery, empty marketing phrases. `research/human-design-vs-ai-slop.md` has the full checklists.
- Prefer craft: a clear grid, typographic hierarchy through contrast of scale and weight, deliberate asymmetry, restraint in color, consistent rhythm, real content, German typographic details.
- Ground decisions in evidence. `research/` holds the digests on typography, color, UX psychology, print, digital media and tooling; cite them in the manual where a rule needs a reason.
- Every visual result MUST be rendered and looked at (screenshots in light mode, dark mode, print and the contrast themes, wide and 320 CSS px narrow; pages meant for paper also as A4 PDF) and reviewed by the critic agents before it is presented.

## Accessibility

- **WCAG 2.2 level AA is the minimum** for every design, component and state; **AAA SHOULD be met wherever feasible**: text contrast 7:1 (4.5:1 for large text), non-text contrast 3:1, targets of at least 44 × 44 CSS px (48 dp on Android, 44 pt on iOS), focus indicators meeting 2.4.13, reflow at 320 CSS px, text spacing, reduced motion, no information by color alone.
- Print and documents follow the DBSV recommendations and DIN 1450; PDFs are tagged and accessible (PDF/UA); videos have subtitles; images have text alternatives.
- The manual itself is a showcase: it is tested like the website (axe-core in light and dark mode, contrast, keyboard, 320 px, without JavaScript).
- What assistive technology receives is checked in the browser's accessibility tree (Chrome DevTools Protocol, `Accessibility.getFullAXTree`), not inferred from the code.
- Links open in the same tab; the manual's configuration does this for external links too (3.2.5). Alternative texts and names of images stay within 80 characters, captions within 150, and both are true in every mode and in print.

## Languages

- Manual content: German, readers addressed with "du", gender-inclusive colon (`Nutzer:innen`), German typography (`„…“`, en dash `–`, narrow no-break space between number and unit, e.g. `16 %`). Plain, easily understandable language.
- Everything else: English – repository documents, research, code, class names, token names, comments, commit messages.
- English words in the manual carry `lang="en"` (WCAG 3.1.2): source titles as `[Title](url){lang=en}`, other words as `<span lang="en">…</span>`. Sources read "Author (Year): [Title](url){lang=en}. Journal." – the title is the link text, never a domain. Decisions are cited as "Entscheidung D&#8209;0xx" with a non-breaking hyphen.

## Structure

```text
AGENTS.md            This file. CLAUDE.md only refers to it.
README.md            Introduction for humans
ROADMAP.md           Milestones and status
DECISIONS.md         Decision log (decided / proposed)
LESSONS.md           Findings of reviews and the rules derived from them
brand/               Original brand assets
  logo/              Logo as supplied (logo_*.svg, logo-wordmark_*.svg) and the approved variants
                     (D-041); proposals/ holds the variants still waiting for a decision
  fonts/facit/       Facit (Adobe Fonts files) – ignored by git, MUST NOT be published or copied
                     into build output
  motifs/            Motifs cut from the original logo paths (ring, speech bubble, three dots, dots
                     and stripes); scripts/extract-motifs.mjs writes them
  office/            Microsoft 365 templates as currently used (e.g. Briefpapier.docx)
research/            Research digests with sources (English); website-findings.md collects findings
                     about the website for the handover in Milestone 4 (D-039); tools/ holds the
                     measurement and font scripts the digests used
tokens/              Design tokens in the DTCG format – the single source of design values
icons/               Symbols: the manifest icons.json (meaning → glyph, German name) and our own
                     symbols in own/ – the single source of all symbol outputs (proposed in D-048)
packages/
  css/               Tailwind CSS v4 package: theme and symbol utilities (icons.css), both
                     generated; base styles, semantic bricks, component classes; LICENSES/ holds
                     the licence notices of reused symbols (Tabler, MIT)
  icons/             Generated symbols for the component library and the apps: SVGs and metadata
  tokens/            Generated token outputs for CSS, Jetpack Compose and SwiftUI
docs/                VitePress manual (German) with a custom theme; theme/manual.css holds the
                     classes of the manual itself (examples, swatches, specimens), which are not
                     part of the CSS package; theme/fonts/ holds the Literata web fonts (SIL OFL)
                     of the type specimens
tests/               Unit tests: contrast of all color roles, symbols up to date, hex and contrast
                     values on the swatches of the manual (unit/). Tests of the build:
                     accessibility (axe-core, AAA contrast, reflow, text spacing, structure),
                     navigation, optical separators, print at both A4 widths and page breaks,
                     symbols in every mode, lengths of alternative texts and captions (also in
                     contrast themes), names without markup, empty table rows, tables that fit
                     or scroll by a column, motifs never behind text, typography, word breaks
                     and dashes at 320 px (e2e/)
scripts/             Build and review helpers: build-tokens.mjs, build-icons.mjs,
                     sync-docs-assets.mjs, extract-motifs.mjs, screenshots.mjs
.claude/agents/      Critic agents: design-critic, a11y-auditor, brand-guardian, german-editor
.claude/skills/      review-design: build, test, render, review, fix, learn
.github/             Dependabot configuration (the GitHub Pages workflow follows in Milestone 4)
```

Keep this section current.

## Commands

```sh
npm run tokens:build                 # tokens → CSS, Tailwind theme, Compose, SwiftUI, JSON
npm run icons:build                  # icons/icons.json → symbol utilities, SVGs, licence notices
npm run docs:dev                     # manual on http://localhost:5173 (builds tokens and symbols)
npm run docs:build                   # static build in docs/.vitepress/dist
npx vitest run                       # contrast of all color roles, also per surface; symbols up to date;
                                     # hex and contrast values on the manual's swatches
npx playwright test                  # axe-core, reflow, text spacing, structure, symbols (needs the build)
node scripts/screenshots.mjs [route] --slice   # screenshots in .review/ (light, dark, narrow, print,
                                               # light and dark contrast themes)
node scripts/screenshots.mjs [route] --pdf     # also real A4 PDFs and their pages as images:
                                               # only they show page breaks
```

## CSS conventions

- Tailwind CSS v4 (latest), configured CSS-first: `@theme`, `@utility`, `@custom-variant`, `@reference`. No `tailwind.config.js`. Follow the official documentation of the installed version, not memory.
- Markup uses only **domain, business and semantic class names** that say what an element is (`membership-banner`, `key-figure`, `quotation`), never what it looks like (`blue-bar`) and never Tailwind utilities.
- Semantic classes apply Tailwind utilities with `@apply`. Raw values (colors, sizes) come from tokens only; never write a hex value or magic number outside `tokens/`.
- Colors are used through **color roles** (`--color-text`, `--color-background`, `--color-link`, …) that follow light mode, dark mode (`dark:`, screens only) and print (`print:`). A surface with a background of its own sets the roles for the content on it.
- Every class works in light mode, dark mode, print, forced colors, at 320 CSS px and at 200 % text size. On paper nothing scrolls: print is checked at the printable widths of A4 (718 and 642 CSS px), and code wraps with `break-word`. Figures and table rows do not break across pages, and headings stay with their text.
- Light and dark mode differ in color only, never in the shape or position of an element.
- Spacing and type sizes in rem; no text smaller than 1rem on screen, except legal footnotes (0.875rem, never interactive). Running text keeps the reading measure (about 70 characters) in every container.
- Use logical properties (`ps-*`, `inset-s-*`, `rounded-e-*`, `border-s-*`), never left/right.
- Surfaces override every color role they change; ornaments use the roles `ornament`, `ornament-text`, never primitive colors with `dark:` overrides. A stripe or bar of the brand drawn as a background applies `ornament-fill`, so that it prints and shows in contrast themes instead of leaving a gap. An area that keeps one mode applies the generated utility `roles-light` or `roles-dark` on screens.
- Motifs never lie behind text or controls: the emphasis band ends its content before the ring. Check a motif against the real content, not against an assumed width.
- The focus indicator is defined once and never removed or restyled by components.
- Symbols come only from the manifest `icons/icons.json`, named by meaning: `<span class="icon icon-download" aria-hidden="true"></span>` next to a word. Never paste an SVG or a glyph from a library into markup or CSS (proposed in D-048).
- Figures: cells of number columns get `.numeric` (tabular, aligned at the end); codes, IBANs and membership numbers get `.identifier`. Running text and word columns keep proportional figures, because Inter's tabular figures also widen the hyphen and the colon.
- Code samples sit on the role `surface-code`, never on a primitive gray.
- Data tables that list records give every cell its column name in `data-label` and every element its table role; they stack below 36 rem. Only matrices scroll (in the manual's Markdown: `{.table-matrix}` after a blank line below the table): a matrix compares short values of one kind along both axes; a table with sentences or mixed values lists records, however many columns it has. A table region is a named tab stop only while it scrolls.
- Links to files use `.file-link`: what the file holds, then format and size in `.file-link-details`; one file per list item.
- No soft hyphen in buttons, links or headings: it ends up in the accessible name. Give long words room instead.
- Utilities that components apply to `::before` or `::after` hold plain declarations: nested context selectors (`:any-link &`, `rtl:`) compile to empty `:is()`/`:where()` there and are dropped. Context comes from inherited custom properties (e.g. `--dbf-reading-direction`) or selectors on the host element.
- Motion only with `motion-safe:`; nothing flashes; nothing moves longer than 5 seconds without a way to stop it.

## Component specifications

Every component page in the manual follows the same template: purpose and when (not) to use it, anatomy, variants, states, behavior, accessibility (keyboard, screen readers, contrast, target size), content guidelines, web (HTML and CSS classes), Vue/Nuxt API (`defineProps`, `defineEmits`, `defineSlots`, `defineModel`), Jetpack Compose API (Material 3 based), SwiftUI API, rendered examples (web, Android, iOS), do's and don'ts, related components. Sample code shows the API; it is a specification, not an implementation.

## Improving the system

Agents work in loops that make the system and themselves better:

1. **Build** a change.
2. **Render** it (light, dark, print, wide, narrow, contrast themes) and look at the screenshots.
3. **Review** it with the critic agents in `.claude/agents/` (design craft and AI slop, accessibility, brand consistency, German language) and with the automated tests.
4. **Fix** what they find, repeat until no critical finding remains.
5. **Learn**: add every finding that could recur as a rule to `LESSONS.md`; when a rule proves general, move it into this file, a checklist or a test.

Ask the association whenever a finding needs a decision.

## Git

- Local repository, branch `main`. Commit at the end of each milestone (D-008); do not push or add remotes unless asked.
- Commit messages are one English sentence in the past tense ending with a period.
- Never commit the Facit font files, secrets or generated build output.

## About this file

- `AGENTS.md` is the single source of instructions for all AI agents. Tool-specific files (`CLAUDE.md`, …) only refer to it.
- A change to conventions, structure or commands updates this file in the same commit.
