# Roadmap

The design system is built in milestones. Each milestone ends with a **review by the association**: the agent presents what is ready, lists open decisions, and continues only after feedback. Status: ☐ open · ◐ in progress · ☑ done.

## M0 – Refinement and setup ☑

- ☑ Inventory: logo, Facit, letterhead, website design and conventions
- ☑ Decisions D-001 to D-010 (`DECISIONS.md`)
- ☑ Repository skeleton, `AGENTS.md`, `README.md`, this roadmap
- ☑ Research digests in `research/` (typography, color, UX psychology, human craft vs. AI slop, platforms, print, digital media)

## M1 – Foundations and first draft of the manual ☑ Review 1 (2026-12-17) and Review 1b (2026-12-18) held, their decisions applied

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
- ☑ Review 1b by the association (2026-12-18)

### After Review 1b

- ☑ Decisions recorded: Literata in print and PDF only (D-029), Blau 400 in every dark logo (D-042), blue logo in `#1d71b8` (D-043), both effect versions (D-044), gender colon stays hidden (D-045), „du“ also in Leichte Sprache (D-046), 15 px small print (D-047), symbols (D-048), clear space (D-049), Pantone spot colour (D-050), JetBrains Mono (D-051)
- ☑ „Wichtig“: second, pale version with the colours of the logo in bar and symbol (D-040, confirmed as it is on 2026-12-18)
- ☑ Logo files out of the proposals; dark versions with Blau 400
- ☑ JetBrains Mono embedded in the CSS package, ligatures off
- ☑ Links to other websites marked by symbol and hidden text; same tab everywhere (D-052); file sizes in KB (D-053)
- ☑ Leichte Sprache: rules attributed to their sources (BMAS, Netzwerk, DIN draft); recommendations without an own test group (D-056)
- ☑ Licences: MIT for code and own symbols, CC BY 4.0 for the manual's texts and images, the brand excluded – `LICENSE`, the README and the page „Lizenzen“, linked from the footer (D-057), applied to the letter of the decision; Facit never on servers (D-058)
- ☑ Start page: the sentence „Kommunikation beginnt mit Haltung und Prinzipien.“ introduces the call to action „Haltung und Prinzipien lesen“, whose words stay whole at 200 % text from 360 px on; the repetition of the phrase on phones is proposed for a decision (D-062)
- ☑ Publication pulled forward from M4 (D-055): public repository, GitHub Pages workflow with tests and link check, base path for the project page
- ☑ Calls to action to other websites show the symbol „Externer Link“ instead of their arrow; rounded ends of wrapped buttons no longer cut letters off (`radius-button-end`)
- ☑ Typography: body text stays at 18 px on screens (D-059); Facit's l with a tail in every text set in Facit (D-060)
- ☑ HTTPS enforced for `design.digitale-barrierefreiheit.org`
- ☑ Association (2026-12-18): pale „Wichtig“ confirmed (D-040), „du“ kept in Leichte Sprache (D-046), D-057 – D-060 decided

## M2 – Complete UI component library and digital media ☐ → Review 2

- ☐ Open decisions of the association: D-056 before the Leichte Sprache page; D-061 (paper tone), D-062 (label of the start page's call to action); whether the research digests and the repository's documents get a licence (D-057)
- Core components from M1: link, text field, checkbox/radio, card
- Layouts (D-054): app frames (app shells) for the website, web apps and the Android and iOS apps – header, navigation, content, footer, the order in which assistive technology reads them, their behaviour at 320 CSS px and 200 % text – each with the reasons for its layout
- Remaining components (navigation, tabs, dialog, accordion, table, pagination, forms complete, error summary, toast/snackbar, progress, badges, …)
- Buttons that fit their own room: the narrow padding of the call to action follows the width of its container, not of the screen (container queries), and applies to `.button` and `.button-secondary` too; at 200 % text, labels in bands, examples and notices still break inside words up to about 540 px (a11y-auditor, 2026-12-19)
- Mobile patterns (top bar, tab bar, lists, sheets)
- Imagery (photography, illustration, the paper figures, representation of disability)
- Symbols: tooltip component for symbol-only buttons; symbols aligned with the first line of wrapped labels; generated outputs for Jetpack Compose (`ImageVector`) and custom SF Symbols; a sign-language symbol drawn with Deaf people (D-048)
- Leichte Sprache: a page of the manual in Leichte Sprache, a layout brick for texts in Leichte Sprache and the link "Leichte Sprache" (after D-056)
- Digital media: social media, slides, video (titles, lower thirds, subtitles, sign language), GIFs and banners, newsletter and email signature, SaaS customization, eBooks, app-store presence
- Slide layouts for PowerPoint (D-054): title, section, text, image, quotation, key figure, closing – each with the reasons for its layout (reading order in PowerPoint, contrast on projectors, size for the back row)
- Manual (association's wishes at Review 1b):
  - a switch for light and dark mode that overrides the system setting, remembers the choice without cookies and keeps the system setting without JavaScript
  - code samples with syntax highlighting and a copy button: VitePress's built-in highlighter with a theme of our own that reaches 7 : 1 on `surface-code` in both modes, and a button „Code kopieren“ that confirms the copy to screen readers; not Monaco, which is an editor of several megabytes and not meant for reading
  - „Ausprobieren“: open an example in an online editor (CodePen or JSFiddle for HTML and CSS; the Vue Playground once the component library exists). The editor loads the CSS package from the published manual; the manual itself still makes no request to others until someone clicks
  - examples shown as they look on the web, on a phone and on paper, side by side or to switch, so that people apply the system the right way on each medium

## M3 – Print and documents ☐ → Review 3

- Stationery (Microsoft 365 templates): business card, letterhead (revision of `brand/office/Briefpapier.docx`), compliment slip, envelope, email signature
- Logo and symbol files tested in Microsoft 365 and InDesign (effect variants, `currentColor` in the symbol SVGs)
- Marketing print: flyer, poster, roll-up, event signage, name badges
- Reports and official documents (annual report, statutes, minutes, invitations, membership application), books, Leichte Sprache
- Print layouts (D-054): grids for A4 and A5, letter, report, flyer and poster – each with the reasons for its layout (DIN 5008, reading distance, DBSV recommendations)
- Logo: compare the print values with the designer's original artwork, which the association sends, choose the Pantone spot colour with proof prints, fix the minimum sizes (D-049, D-050)
- Production specifications (CMYK, Pantone, paper, PDF/X, accessible PDF); check that Facit's `l.alt` is still read as „l“ in a tagged PDF (copying, screen reader, PAC)
- Typeface of the Word templates: Word cannot set Facit's l with a tail, so either way the association decides anew – Facit with its plain l would be an exception to D-060, Inter for everyone would go beyond D-025, which allows Inter in print where there is no licence for Facit
- Paper tone of long reports and eBooks: pure white, if the association decides D-061
- Printed links: on paper, where the symbol „Externer Link“ is left out, a link to another website shows its address (for example its host after the link text), so that a printed source can still be found

## M4 – Polish and publication readiness ☐ → Review 4

- Full review rounds (critic agents and human), consistency pass
- Legal pages links, final accessibility audit, including the colour of visited links in the Windows contrast themes, checked by hand (headless browsers keep no history)
- A weekly check of the links to other websites that reports dead sources without blocking a deployment
- ☑ Public GitHub repository `digitale-barrierefreiheit/design-system` and GitHub Pages workflow (D-022), pulled forward at Review 1b (D-055)
- ☑ Custom domain `design.digitale-barrierefreiheit.org`, live since the first deployment on 2026-12-18, HTTPS enforced (D-055)
- An accessibility statement of the manual itself
- Narrower than 20 rem (a phone at 200 % text, beyond the reflow rule): kickers, code names, entry lists, swatches and notice labels run out of the screen, and headings, leads and the call to action break inside words (at 320 px: drop the arrow's column below a threshold, or let the arrow follow the last word); new bricks get `min-w-0` or `overflow-wrap: anywhere`
- The 200 % text test also checks that text grows (body text twice, headings at least twice their minimum in rem) and finds text that is clipped or overlaps other text
- Page titles name the manual („Lizenzen – Design-System – Digitale Barrierefreiheit e.V.“), and decisions cited in the manual („Entscheidung D‑057“) can be looked up from it
- ☑ Licences (D-057), decided and applied at the end of M1
- Handover to the component-library project and the website, with the findings about the website collected since Review 1 (D-039)
