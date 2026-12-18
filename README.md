# Design system of Digitale Barrierefreiheit e.V.

This repository is the design DNA of **Digitale Barrierefreiheit e.V.**: everything you need to design for the association, on paper and on screens – brand, logo, colors, typography, motifs, imagery, language, layouts, UI components, print products, digital media and marketing.

The manual itself is written in German; this repository's documents are in English.

**Read the manual:** [digitale-barrierefreiheit.github.io/design-system](https://digitale-barrierefreiheit.github.io/design-system/) – later at `design.digitale-barrierefreiheit.org`. It is a draft: what the association has not decided yet is marked as „Vorschlag – noch nicht beschlossen“.

## What you find here

| You want to … | Look at |
| --- | --- |
| design a flyer, post, slide deck, video or web page | the manual, online or in `docs/` |
| build a website or web app | the CSS package (`packages/css/`): semantic classes you combine like bricks |
| build an Android or iOS app | the component specifications in the manual and the generated tokens (`packages/tokens/`) |
| write a letter or document | the Microsoft 365 templates (`brand/office/`) |
| use the logo | `brand/logo/` and the logo chapter of the manual |
| use symbols (icons) | the symbol classes of the CSS package, the SVGs in `packages/icons/` and the chapter "Symbole" of the manual |
| know why something is the way it is | `DECISIONS.md` and the research digests in `research/` |
| see what is done and what comes next | `ROADMAP.md` |

## Typefaces

- **Facit** on paper and in the PDFs of print documents. The files come from the association's Adobe Fonts subscription and are not part of this repository, not even encrypted: Adobe Fonts may not be copied to servers or other computers. Install Facit through Adobe Creative Cloud on the computer where you set the document; the PDFs you make may be shared.
- **Inter** on every screen: website, apps, slides, social media, video, newsletters. Inter is free (SIL Open Font License): [rsms.me/inter](https://rsms.me/inter/).
- **Literata** (D-029) as an optional serif for books, long reports and quotations, in print and PDF only, always in its text design. Free (SIL Open Font License).
- **JetBrains Mono** (D-051) for program code. Free (SIL Open Font License); the CSS package brings it.

## Symbols

The symbols build on [Tabler Icons](https://tabler.io/icons) (MIT License, D-048) and are extended with the association's own symbols. Only the symbols listed in `icons/icons.json` are shipped; `npm run icons:build` regenerates them, and the MIT notice travels with both packages (`LICENSES/tabler-icons.txt`).

## View the manual locally

The manual is written in German and built with VitePress. Every push to `main` is tested and published on GitHub Pages by `.github/workflows/pages.yml`.

```bash
npm ci              # install dependencies once
npm run docs:dev    # start the manual on http://localhost:5173
```

To check a change before you share it:

```bash
npm run docs:build  # build the manual
npx vitest run      # contrast of every color role, also on every surface; symbols up to date;
                    # hex and contrast values on the manual's swatches
node scripts/check-links.mjs  # every link of the build leads to a file and an element
npx playwright test # accessibility, navigation, reflow and links of every page of the build
```

## Contributing

- Every design must be accessible (WCAG 2.2 AA at least, AAA where feasible) – the association's credibility depends on it.
- Decisions are recorded in `DECISIONS.md`; propose changes there instead of silently deviating.
- AI agents follow `AGENTS.md`.
- Dependencies follow their latest versions; Dependabot proposes updates every week.

## Licence

Not decided yet: the association is asked to choose the licences (proposed in D-057: MIT for code and the association's own symbols, CC BY 4.0 for the manual's texts and images, the logo and the brand excluded). Until then, all rights are reserved. Material of others keeps its licence: Inter, Literata and JetBrains Mono (SIL Open Font License), Tabler Icons (MIT).

## Work in progress

The design system is built in milestones, each reviewed by the association. See `ROADMAP.md` for the current state.
