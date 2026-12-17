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
- `LESSONS.md` collects what reviews found and the rules derived from them. Read it before designing; extend it after every review round (see "Improving the system").

## Design quality

The association demands designs that a skilled human designer would make. Designs that look AI-generated ("AI slop") are defects.

- Derive ideas from the brand itself. The association explicitly values brand-derived ideas such as the segmented ring of the logo shining through the membership banner of the website. The logo offers: the **segmented double ring**, the blue **foot** that turns the ring into a **speech bubble** ("Wir geben digitaler Inklusion eine Stimme"), the person with the yellow **armband with three dots** (the German symbol of blind people), the **dots and rounded stripes** like a list or Braille, and the progression **from blue to yellow**.
- Avoid generic traits: glows, radial "light" gradients, glassmorphism, gradient text, purple gradients, uniform rows of identical cards with icons, centered everything, soft shadows on everything, emoji as icons, decorative blobs, fake statistics, generic stock imagery, empty marketing phrases. `research/human-design-vs-ai-slop.md` has the full checklists.
- Prefer craft: a clear grid, typographic hierarchy through contrast of scale and weight, deliberate asymmetry, restraint in color, consistent rhythm, real content, German typographic details.
- Ground decisions in evidence. `research/` holds the digests on typography, color, UX psychology, print, digital media and tooling; cite them in the manual where a rule needs a reason.
- Every visual result MUST be rendered and looked at (screenshots in light mode, dark mode and print, wide and 320 CSS px narrow) and reviewed by the critic agents before it is presented.

## Accessibility

- **WCAG 2.2 level AA is the minimum** for every design, component and state; **AAA SHOULD be met wherever feasible**: text contrast 7:1 (4.5:1 for large text), non-text contrast 3:1, targets of at least 44 × 44 CSS px (48 dp on Android, 44 pt on iOS), focus indicators meeting 2.4.13, reflow at 320 CSS px, text spacing, reduced motion, no information by color alone.
- Print and documents follow the DBSV recommendations and DIN 1450; PDFs are tagged and accessible (PDF/UA); videos have subtitles; images have text alternatives.
- The manual itself is a showcase: it is tested like the website (axe-core in light and dark mode, contrast, keyboard, 320 px, without JavaScript).

## Languages

- Manual content: German, readers addressed with "du", gender-inclusive colon (`Nutzer:innen`), German typography (`„…“`, en dash `–`, narrow no-break space between number and unit, e.g. `16 %`). Plain, easily understandable language.
- Everything else: English – repository documents, research, code, class names, token names, comments, commit messages.

## Structure

```text
AGENTS.md            This file. CLAUDE.md only refers to it.
README.md            Introduction for humans
ROADMAP.md           Milestones and status
DECISIONS.md         Decision log (decided / proposed)
LESSONS.md           Findings of reviews and the rules derived from them
brand/               Original brand assets
  logo/              Logo as supplied (logo_*.svg) and with wordmark (logo-wordmark_*.svg); derived
                     variants are added as proposals
  fonts/facit/       Facit (Adobe Fonts files) – ignored by git, MUST NOT be published or copied
                     into build output
  office/            Microsoft 365 templates as currently used (e.g. Briefpapier.docx)
research/            Research digests with sources (English)
tokens/              Design tokens in the DTCG format – the single source of design values
packages/
  css/               Tailwind CSS v4 package: theme (generated), base styles, semantic bricks,
                     component classes
  tokens/            Generated token outputs for CSS, Jetpack Compose and SwiftUI
docs/                VitePress manual (German) with a custom theme
tests/               Accessibility, contrast and screenshot tests
scripts/             Build and review helpers: build-tokens.mjs, sync-docs-assets.mjs,
                     extract-motifs.mjs, screenshots.mjs
.claude/agents/      Critic agents: design-critic, a11y-auditor, brand-guardian, german-editor
.claude/skills/      review-design: build, test, render, review, fix, learn
```

Keep this section current.

## Commands

```sh
npm run tokens:build                 # tokens → CSS, Tailwind theme, Compose, SwiftUI, JSON
npm run docs:dev                     # manual on http://localhost:5173
npm run docs:build                   # static build in docs/.vitepress/dist
npx vitest run                       # contrast of all color roles, also per surface
npx playwright test                  # axe-core, reflow, text spacing, structure (needs the build)
node scripts/screenshots.mjs [route] --slice   # screenshots in .review/ (light, dark, narrow, print)
```

## CSS conventions

- Tailwind CSS v4 (latest), configured CSS-first: `@theme`, `@utility`, `@custom-variant`, `@reference`. No `tailwind.config.js`. Follow the official documentation of the installed version, not memory.
- Markup uses only **domain, business and semantic class names** that say what an element is (`membership-banner`, `key-figure`, `quotation`), never what it looks like (`blue-bar`) and never Tailwind utilities.
- Semantic classes apply Tailwind utilities with `@apply`. Raw values (colors, sizes) come from tokens only; never write a hex value or magic number outside `tokens/`.
- Colors are used through **color roles** (`--color-text`, `--color-background`, `--color-link`, …) that follow light mode, dark mode (`dark:`, screens only) and print (`print:`). A surface with a background of its own sets the roles for the content on it.
- Every class works in light mode, dark mode, print, forced colors, at 320 CSS px and at 200 % text size.
- Spacing and type sizes in rem; no text smaller than 1rem on screen, except legal footnotes (0.875rem, never interactive).
- Use logical properties (`ps-*`, `inset-s-*`, `rounded-e-*`, `border-s-*`), never left/right.
- Surfaces override every color role they change; ornaments use the roles `ornament`, `ornament-text`, never primitive colors with `dark:` overrides.
- The focus indicator is defined once and never removed or restyled by components.
- Motion only with `motion-safe:`; nothing flashes; nothing moves longer than 5 seconds without a way to stop it.

## Component specifications

Every component page in the manual follows the same template: purpose and when (not) to use it, anatomy, variants, states, behavior, accessibility (keyboard, screen readers, contrast, target size), content guidelines, web (HTML and CSS classes), Vue/Nuxt API (`defineProps`, `defineEmits`, `defineSlots`, `defineModel`), Jetpack Compose API (Material 3 based), SwiftUI API, rendered examples (web, Android, iOS), do's and don'ts, related components. Sample code shows the API; it is a specification, not an implementation.

## Improving the system

Agents work in loops that make the system and themselves better:

1. **Build** a change.
2. **Render** it (light, dark, print, wide, narrow) and look at the screenshots.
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
