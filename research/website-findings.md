# Findings about the website (handover in Milestone 4)

The website (`/home/verein/dev/website`) is reworked only when the design system is finished (D-039). Until then, findings about it are collected here and handed over in Milestone 4, together with the design system. Each entry says what was found, where, and what the design system recommends.

| # | Found | Where | Recommendation |
| --- | --- | --- | --- |
| 1 | Key figures without a source | Start page, key figures | Every number names its source and date (principle 11 "Mit Wahrheit überzeugen"); the brick `.key-figures` requires a `.key-figure-source`. |
| 2 | A stock photo labelled "Symbolbild" | Content images | Real people first (principle 10, D-033). AI images only labelled and never of real persons; stock photos only when they show real situations of the topic. |
| 3 | The CSS classes that should hide the gender colon and the thousands separator from screen readers do not hide them: `content: ':'` is exposed to assistive technology (checked in the Chromium accessibility tree, 2026-12-17) | Gender colon and number formatting classes | Use generated content with an empty alternative text, `content: ':' / ''`, after the plain fallback (D-030, `packages/css/bricks/content.css`). |
| 4 | The class `.decimal-point` draws the separator of thousands, not a decimal point | Number formatting | Rename to `.thousands-separator`, as in the design system (D-030). |

Add new findings at the end, with the date when they were found if it differs.
