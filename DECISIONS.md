# Decisions

Log of the decisions that shape the design system. Each entry states the decision, who made it and why. Entries marked **proposed** wait for the association's approval at the next milestone review; entries marked **decided** are binding until a later entry replaces them. Never edit a decided entry: add a new one that supersedes it.

| ID | Date | Status |
| --- | --- | --- |
| D-001 – D-011 | 2026-12-17 | decided by the association |
| D-012 – | 2026-12-17 | proposed by the agent |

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

The manual is built publication-ready (legal notice and privacy links, no third-party requests, full accessibility tests) and published by the association after its review, e.g. on Azure Static Web Apps.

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

## Proposed

Proposals are added here during Milestone 1 and confirmed or rejected at its review.
