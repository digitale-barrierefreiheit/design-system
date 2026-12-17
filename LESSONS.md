# Lessons

Findings of reviews that could recur, and the rules derived from them. Newest first. When a rule proves general, move it into `AGENTS.md`, a checklist or a test and note that here.

## 2026-12-17 – Review round 1 and the association's feedback (M1)

- **A shape rounded on one side points there** (association, D-026). The rounded end of a button is the end it leads to: trailing by default, leading for "back", both for non-directional actions. Rule: check the perceived direction of every asymmetric shape.
- **Hover and dropdown submenus** exclude people with motor impairments and people with strong magnification (association, D-028). Navigations are lists; subpages via section pages or click/keyboard disclosures.
- **Serifs are not proven to help long texts** (research/serif-typeface.md). Rule: check popular typography claims against the evidence before writing them into the manual.
- **One ring per view.** A pale hero ring plus a band ring below read as two competing motifs; the band arc also crossed text in narrow containers. The band ring now asks the band's width (container query, ≥ 64 rem), and pages with a hero ring use `.band-without-ring`.
- **Decorative `<mark>`** in a heading is announced as "markiert". `<mark>` is for relevance; brand emphasis uses `.key-phrase`.
- **Primitive colors with `dark:` overrides** in bricks missed surfaces and print (yellow numerals on white paper, 1.2 : 1). Ornaments use roles (`ornament`, `ornament-text`) that surfaces and print override.
- **Framework furniture** (VitePress copy button: 0 × 0 px, English name, invisible tab stop) slipped into the manual. Rule: inspect generated markup for elements the custom theme does not style.
- **Text spacing and 200 % text** made long German compounds overflow buttons. Buttons wrap (`overflow-wrap: anywhere`, `hyphens: auto`); a Playwright test applies the 1.4.12 spacing at 320 px.
- **Writers contradict each other** (Leitsatz vs. logo statement, marking limits, yellow share, "Dunkelmodus"/"dunkler Modus"). Rule: one term table in the German editor's review, and the brand guardian compares statements across pages.
- **Loading animations** must stop after 5 s (`animation-iteration-count`), the status text carries the information.
- **Numbers in scales must be ordered by lightness**: the pale band blue was named 150 but is lighter than 100 (now Blau 75).

## 2026-12-17 – First pages and quality gates (M1)

- **Content wrappers.** VitePress (and many CMSs) wrap page content in a plain `<div>`, so child selectors such as `.prose > *` silently matched nothing: no spacing, no line length. `.prose` now looks through a class-less only-child `<div>`. Rule: after writing child-selector CSS, check the rendered DOM, not only the Markdown.
- **Light text on yellow.** The yellow marker stripe sits behind the lower part of the letters; under white or light text (dark mode, emphasis band) the overlap is about 1.1 : 1. The marker turns into a thick yellow underline there. Rule: every accent drawn behind text is checked against every surface's text color.
- **Surfaces override all roles they break.** The emphasis band forgot `border-control` (secondary button border 2.1 : 1) and the calm band forgot `text-muted` (6.86 : 1). Rule: when a surface sets its background, check every role pair on it; the contrast test lists pairs per surface.
- **Decorative motifs crossing text.** The ring arc of the emphasis band crosses the text on narrow screens and competes with the logo's own ring. It is hidden below `sm`, and `.band-without-ring` exists for bands with a logo. Rule: one ring per view; motifs never under text.
- **Reflow.** Code blocks and Markdown tables widened pages to 760–860 px at 320 px. `pre` scrolls by itself; tables are wrapped in a named, focusable `.table-scroll` region whose name comes from the heading above (unique names, axe `landmark-unique`).
- **Lists with a class are bricks.** `.prose ul` (0,1,1) beat `.swatches` (0,1,0) and added bullets. Prose list styles apply only to lists without a class.
- **Logical properties.** Shapes "rounded at the leading end" must use `rounded-s-*`, `ps-*`, `start-*`, `border-s-*`, never left/right.
- **Token outputs.** App-only units (dp, pt) are invalid CSS and stay out of `tokens.css`; the JSON output resolves references.
- **Specimens with headings.** A type specimen with real `<h1>`–`<h4>` breaks the page outline; it is marked `role="img"` with a label.
- **Wording (D-012).** Default "Menschen mit Einschränkungen"; "Behinderung" for the legal status. Writers used "Behinderung" by habit on four pages; the German editor checks it.
- **Long screenshots** cannot be looked at in detail: `scripts/screenshots.mjs --slice` writes parts of 1600 px.

## 2026-12-17 – Inventory (M0)

- Facit has no distinct capital `I` and lowercase `l` by default (alternate `l.alt` only via `aalt`). On screens this is moot (Inter, D-002); in print avoid Facit for codes, IDs and passwords or set them in a monospace.
- Facit lacks the narrow no-break space (U+202F) and the capital ẞ; Word falls back to another font for them. Check fallbacks in print templates.
- Cross-origin font loading needs CORS; preview pages that load local fonts must be served from the same origin.
- The current letterhead uses 7 pt gray (#747474) footer text and two different postcodes (90009 vs. 90021) – inconsistencies to resolve in M3.
