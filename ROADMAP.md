# Roadmap

The design system is built in milestones. Each milestone ends with a **review by the association**: the agent presents what is ready, lists open decisions, and continues only after feedback. Status: ☐ open · ◐ in progress · ☑ done.

## M0 – Refinement and setup ☑

- ☑ Inventory: logo, Facit, letterhead, website design and conventions
- ☑ Decisions D-001 to D-010 (`DECISIONS.md`)
- ☑ Repository skeleton, `AGENTS.md`, `README.md`, this roadmap
- ☑ Research digests in `research/` (typography, color, UX psychology, human craft vs. AI slop, platforms, print, digital media)

## M1 – Foundations and first draft of the manual ☑ built (2026-12-17) → Review 1 pending

Goal: a viewable manual that shows the character of the system, so the association can judge direction before breadth.

- Brand core: mission, personality, design principles grounded in the research
- Design tokens (DTCG JSON) for color, typography, spacing, shape, motion; generated for CSS/Tailwind, Jetpack Compose and SwiftUI
- Color system with contrast matrix (light, dark, print)
- Typography for screen (Inter) and paper (Facit)
- Logo usage rules and first variant proposals
- Brand motifs derived from the logo (ring segments, speech-bubble foot, three dots, stripes)
- CSS architecture: tokens, base, semantic layout and content bricks via `@apply`
- 6–8 core UI components fully specified (web CSS, Vue/Nuxt, Compose, SwiftUI): button, link, text field, checkbox/radio, notice, card, …
- Manual: VitePress with custom theme, German, accessible
- Quality machinery: accessibility tests, contrast tests, screenshot reviews by critic agents (AI slop, accessibility, brand)

Review 1 asks for: direction of look and feel, motifs, color and type decisions, proposals in `DECISIONS.md`.

## M2 – Complete UI component library and digital media ☐ → Review 2

- Remaining components (navigation, tabs, dialog, accordion, table, pagination, forms complete, toast/snackbar, progress, badges, …)
- Mobile patterns (top bar, tab bar, lists, sheets)
- Iconography and imagery (photography, illustration, the paper figures, representation of disability)
- Digital media: social media, slides, video (titles, lower thirds, subtitles, sign language), GIFs and banners, newsletter and email signature, SaaS customization, eBooks, app-store presence

## M3 – Print and documents ☐ → Review 3

- Stationery (Microsoft 365 templates): business card, letterhead (revision of `brand/office/Briefpapier.docx`), compliment slip, envelope, email signature
- Marketing print: flyer, poster, roll-up, event signage, name badges
- Reports and official documents (annual report, statutes, minutes, invitations, membership application), books, Leichte Sprache
- Production specifications (CMYK, Pantone, paper, PDF/X, accessible PDF)

## M4 – Polish and publication readiness ☐ → Review 4

- Full review rounds (critic agents and human), consistency pass
- Legal pages links, final accessibility audit
- Public GitHub repository `digitale-barrierefreiheit/design-system`, GitHub Pages workflow and CNAME `design.digitale-barrierefreiheit.org` (D-022), when the association asks
- Handover to the component-library project and the website
