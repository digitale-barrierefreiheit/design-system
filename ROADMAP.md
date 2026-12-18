# Roadmap

The design system is built in milestones. Each milestone ends with a **review by the association**: the agent presents what is ready, lists open decisions, and continues only after feedback. Status: ☐ open · ◐ in progress · ☑ done.

## M0 – Refinement and setup ☑

- ☑ Inventory: logo, Facit, letterhead, website design and conventions
- ☑ Decisions D-001 to D-010 (`DECISIONS.md`)
- ☑ Repository skeleton, `AGENTS.md`, `README.md`, this roadmap
- ☑ Research digests in `research/` (typography, color, UX psychology, human craft vs. AI slop, platforms, print, digital media)

## M1 – Foundations and first draft of the manual ◐ Review 1 held (2026-12-17), rework done, Review 1b pending

Goal: a viewable manual that shows the character of the system, so the association can judge direction before breadth.

- Brand core: mission, personality, design principles grounded in the research
- Design tokens (DTCG JSON) for color, typography, spacing, shape, motion; generated for CSS/Tailwind, Jetpack Compose and SwiftUI
- Color system with contrast matrix (light, dark, print)
- Typography for screen (Inter) and paper (Facit)
- Logo usage rules and first variant proposals
- Brand motifs derived from the logo (ring segments, speech-bubble foot, three dots, stripes)
- CSS architecture: tokens, base, semantic layout and content bricks via `@apply`
- Core UI components fully specified (web CSS, Vue/Nuxt, Compose, SwiftUI): the button as the pilot; the notice added in the Review 1 rework; link, text field, checkbox/radio and card move to M2
- Manual: VitePress with custom theme, German, accessible
- Quality machinery: accessibility tests, contrast tests, screenshot reviews by critic agents (AI slop, accessibility, brand)

Review 1 asks for: direction of look and feel, motifs, color and type decisions, proposals in `DECISIONS.md`.

### Rework after Review 1

- ☑ Start page: a call to action that leads into the content
- ☑ Marker: same shape and position in every mode; deep gold behind light text
- ☑ Principle 10 "Echte Menschen zuerst": AI images allowed with rules (D-033)
- ☑ Motifs: dots and the three dots of the armband, used with respect (D-034)
- ☑ Status colors with live examples; notice component pulled forward from M2; fifth type "Wichtig" (D-036, colors proposed in D-040)
- ☑ Gender colon and thousands separator drawn by CSS, hidden from assistive technology (D-030)
- ☑ Dependencies at their latest versions, Dependabot (D-031)
- ☑ In-page navigation ("Auf dieser Seite") in the manual
- ☑ Page on symbols; symbols in the CSS package, built from a manifest on Tabler Icons with our own symbols (D-048); the call to action uses the symbol "Weiter"
- ☑ Leichte Sprache: what needs it and why (D-032); open questions in D-046
- ☑ Literata: check of the thin strokes, text design fixed for every size, specimen of a book page (D-029)
- ☑ Logo: approved variants out of the proposals (D-041); white logo on coloured dark surfaces and a variant in lighter blue (D-042), blue variant (D-043), two variants with effects (D-044)
- ☑ Evidence checks: FeV § 2 and Haigh 2013 corrected (D-038), 14 px footnotes against EN 301 549 (D-047), rules for AI images under the EU AI Act
- ☑ Gender colon: screen-reader check; real colon proposed (D-045)
- ☑ Findings of the critics: record tables stack on narrow screens and matrices scroll, nothing is cut off in print (A4), one pattern for links to files, real content in the examples, every source checked (Crossref), new tests for print, word breaks, captions and empty table rows
- ☑ Render check: the ring of the emphasis band never lies behind text (`.band-ring-start` removed), A4 PDFs keep figures, swatches and headings together, tables of records fit laptops, the steps from blue to yellow stand in one row
- ☑ Review loop (critic agents, tests), lessons, commit
- ◐ Review 1b by the association

## M2 – Complete UI component library and digital media ☐ → Review 2

- Core components from M1: link, text field, checkbox/radio, card
- Remaining components (navigation, tabs, dialog, accordion, table, pagination, forms complete, error summary, toast/snackbar, progress, badges, …)
- Mobile patterns (top bar, tab bar, lists, sheets)
- Imagery (photography, illustration, the paper figures, representation of disability)
- Symbols: tooltip component for symbol-only buttons; symbols aligned with the first line of wrapped labels; generated outputs for Jetpack Compose (`ImageVector`) and custom SF Symbols; a sign-language symbol drawn with Deaf people (D-048)
- Leichte Sprache: a page of the manual in Leichte Sprache, a layout brick for texts in Leichte Sprache and the link "Leichte Sprache" (after D-046)
- Digital media: social media, slides, video (titles, lower thirds, subtitles, sign language), GIFs and banners, newsletter and email signature, SaaS customization, eBooks, app-store presence

## M3 – Print and documents ☐ → Review 3

- Stationery (Microsoft 365 templates): business card, letterhead (revision of `brand/office/Briefpapier.docx`), compliment slip, envelope, email signature
- Logo and symbol files tested in Microsoft 365 and InDesign (effect variants, `currentColor` in the symbol SVGs)
- Marketing print: flyer, poster, roll-up, event signage, name badges
- Reports and official documents (annual report, statutes, minutes, invitations, membership application), books, Leichte Sprache
- Production specifications (CMYK, Pantone, paper, PDF/X, accessible PDF)

## M4 – Polish and publication readiness ☐ → Review 4

- Full review rounds (critic agents and human), consistency pass
- Legal pages links, final accessibility audit
- Public GitHub repository `digitale-barrierefreiheit/design-system`, GitHub Pages workflow and CNAME `design.digitale-barrierefreiheit.org` (D-022), when the association asks
- Handover to the component-library project and the website, with the findings about the website collected since Review 1 (D-039)
