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
- `DECISIONS.md` records every decision. Decided entries are binding. Anything the association has not decided MUST be asked explicitly or added as a **proposed** entry; never guess. Every sentence of the manual that states a proposed rule carries „(Vorschlag)“, also in tables and in the sections on interfaces and platforms. Key decisions:
  - Typefaces: **Facit on paper, Inter on screens** (D-002); Inter may replace Facit in print without a licence; an optional serif for design reasons (D-025).
  - **Evolve** the website's design, modernize where better (D-003). Reference website: the association's website project, a sibling checkout `../website` (read its `AGENTS.md`); never change it (D-039).
  - Native apps: **Jetpack Compose and SwiftUI** (D-004).
  - Manual in **German**, repository in **English** (D-005).
  - Office suite: **Microsoft 365** (D-011).
  - Wording: **„Menschen mit Einschränkungen“**; „Behinderung“ mainly for the legal status (D-012).
  - Publication: public GitHub repository `digitale-barrierefreiheit/design-system`, manual as a GitHub Page on `design.digitale-barrierefreiheit.org` (D-022), published since Review 1b by the workflow `.github/workflows/pages.yml` at `https://design.digitale-barrierefreiheit.org/` (D-055). The workflow takes the base path from the Pages site when it builds: after a change of the custom domain, run it again. Push only when the association asks.
  - Abbreviation **DBF**, technical prefix `dbf`/`Dbf`; namespace `org.digitale-barrierefreiheit` (Java-like: `org.digitale_barrierefreiheit`) or `digitale-barrierefreiheit.org` (D-023).
  - Buttons are rounded at the end they point to: the trailing end by default, the leading end for backward actions, both ends for non-directional ones (D-026); disclosure buttons stay square, like the summaries of the navigations (D-064).
  - Navigation: no hover or dropdown submenus; navigations are structured lists (D-028).
  - Gender-inclusive colon; the gender colon and the thousands separator are drawn by CSS and hidden from screen readers (`.gender-colon`, `.thousands-separator`, D-030). In the manual's Markdown, write "Nutzer:innen" and "10.670"; the build sets the spans (escape `\:` for a literal colon).
  - Every important page also in Leichte Sprache; technical specifications are not translated (D-032).
  - Real people first; AI images only labelled, never of real persons, checked by people with lived experience (D-033).
  - The three dots of the armband are a motif, used with respect and always rotated as in the logo (D-034).
  - Dependencies follow their latest versions without exact pins; Dependabot proposes updates weekly (D-031).
  - Fonts: Literata as the serif in print and PDF only (D-029); JetBrains Mono for code, ligatures off (D-051); body text 18 px on screens (D-059); legal footnotes 15 px (D-047); in every text set in Facit, `l.alt` replaces `l` (D-060).
  - Logo: the dark version uses Blau 400 `#60a3e6` on every dark surface (D-042); blue one-colour version in `#1d71b8` (D-043); two versions with effects for big appearances (D-044).
  - Links open in the same tab; links to other websites carry the symbol and the hidden text „(externer Link)“ (D-052). File sizes in KB and MB with 1 KB = 1,024 bytes (D-053).
  - Besides components, the system specifies layouts – app frames, slides, print – each with the reasons for its layout (D-054).
  - Licences (D-057, details in `README.md`): MIT for code – CSS, tokens and the outputs generated from tokens and symbols, the symbol manifest and the association's own symbols (also „Wichtig“), the manual's build code and code samples, scripts and tests (`LICENSE`); CC BY 4.0 for the manual's texts and images, the research digests and the repository's documents (D-063); the logo, the word mark, the name and the motifs taken from the logo keep all rights reserved – only the ring files of the CSS package may be used unchanged as part of the package (D-063). Material of others keeps its licence; Facit never leaves the computers that hold its licence (D-058).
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
- Links open in the same tab; the manual's configuration does this for external links too (3.2.5). Links to other websites get `.link-external` and `<span class="visually-hidden"> (externer Link)</span>` (D-052); the build does it for Markdown links, raw HTML sets both itself. Alternative texts and names of images stay within 80 characters, captions within 150, and both are true in every mode and in print.

## Languages

- Manual content: German, readers addressed with "du", gender-inclusive colon (`Nutzer:innen`), German typography (`„…“`, en dash `–`, narrow no-break space between number and unit, e.g. `16 %`). Plain, easily understandable language.
- Everything else: English – repository documents, research, code, class names, token names, comments, commit messages.
- English words in the manual carry `lang="en"` (WCAG 3.1.2): source titles as `[Title](url){lang=en}`, other words as `<span lang="en">…</span>`. Sources read "Author (Year): [Title](url){lang=en}. Journal." – the title is the link text, never a domain. Decisions are cited as "Entscheidung D&#8209;0xx" with a non-breaking hyphen.

## Structure

```text
AGENTS.md            This file. CLAUDE.md only refers to it.
README.md            Introduction for humans, with the licence section
LICENSE              MIT licence text; what it covers, the CC BY 4.0 texts and the excluded brand:
                     README.md, section „Licence“ (D-057)
ROADMAP.md           Milestones and status
DECISIONS.md         Decision log (decided / proposed)
LESSONS.md           Findings of reviews and the rules derived from them
brand/               Original brand assets
  logo/              Logo files: the designer's originals for light surfaces (logo_light.svg,
                     logo-wordmark_light.svg), the dark versions with Blau 400 (D-042; the dark
                     originals stay in the git history) and the approved variants (D-041 – D-044);
                     new variants wait for a decision in proposals/ (none now)
  fonts/facit/       Facit (Adobe Fonts files) – ignored by git, MUST NOT be published, copied
                     into build output, stored as secrets or committed encrypted (D-058)
  motifs/            Motifs cut from the original logo paths (ring, speech bubble, three dots, dots
                     and stripes); scripts/extract-motifs.mjs writes them
  office/            Microsoft 365 templates as currently used (e.g. Briefpapier.docx)
research/            Research digests with sources (English); website-findings.md collects findings
                     about the website for the handover in Milestone 4 (D-039); tools/ holds the
                     measurement and font scripts the digests used
tokens/              Design tokens in the DTCG format – the single source of design values
icons/               Symbols: the manifest icons.json (meaning → glyph, German name) and our own
                     symbols in own/ – the single source of all symbol outputs (D-048)
packages/
  css/               Tailwind CSS v4 package: theme and symbol utilities (icons.css), both
                     generated; base styles, semantic bricks, component classes; fonts/ holds
                     Inter and JetBrains Mono (SIL OFL); LICENSES/ holds the licence notices of
                     reused symbols (Tabler, MIT)
  icons/             Generated symbols for the component library and the apps: SVGs and metadata
  tokens/            Generated token outputs for CSS, Jetpack Compose and SwiftUI
docs/                VitePress manual (German) with a custom theme; theme/manual.css holds the
                     classes of the manual itself (examples, swatches, specimens), which are not
                     part of the CSS package; theme/fonts/ holds the Literata web fonts (SIL OFL)
                     of the type specimens; theme/color-scheme.ts and theme/components/ hold the
                     switch for light and dark mode (D-064); config.ts highlights code samples
                     with the color roles, theme/code-copy.ts copies them; theme/Layout.vue lets
                     a checkbox in an example free the field that its `data-enables` names
tests/               Unit tests: contrast of all color roles, symbols up to date, hex and contrast
                     values on the swatches of the manual, media queries of pictures rewritten for
                     the switch for light and dark mode, code samples that quote the CSS package,
                     contrast values in the tables of the component pages, names of tokens that
                     the manual cites, which exist in CSS, Compose and SwiftUI, a plain `content`
                     before every one with an alternative text (unit/). Tests of the build:
                     accessibility (axe-core, AAA contrast, reflow, text spacing, structure, the
                     focus indicator in contrast themes and at the edge of tables, focus demos
                     inert), navigation, optical separators, print
                     at both A4 widths and page breaks, symbols in every mode, lengths of
                     alternative texts and captions (also in contrast themes), names without
                     markup, empty table rows, tables that fit or scroll by a column, motifs
                     never behind text, typography, word breaks
                     at 320 px and at 640 px with 200 % text, custom properties whole after their
                     leading hyphens, dashes, links to other websites marked, links that stand
                     alone in link lists as targets of 44 px, 8 px apart (also with text spacing
                     and 200 % text), links and quiet buttons underlined under a pointer, links
                     in running text showing their focus as a fill in the roles of their surface,
                     in contrast themes as an outline, and links that stand alone the ring, no focus
                     on paper, visited links in running text and link lists in the washed-out blue
                     of their surface and calls to action and titles of cards unchanged (their
                     rules copied onto an attribute, since browsers show no visited link to
                     tests), links with one name leading to one target, links on the calm band and in notices
                     changing color under a pointer, one symbol on a call to action to a file,
                     links into protected areas with the lock last and „Anmeldung nötig“ in
                     their names, on another website after „Externer Link“, a call to action's
                     words clear of its symbols, punctuation that stays on the line of a link
                     with a symbol wherever it fits there (200 % text), and the symbol inside
                     the line of its last word wherever both fit there (100 % and 200 % text);
                     the chapter navigation showing the current page and a line at an edge
                     only while entries follow there; text fields named by
                     their labels and described by hints and error messages in the
                     accessibility tree, required unless marked optional, invalid after an
                     error and never while people type, none that the browser checks itself,
                     in the size of body text, 48 px high, as wide as their answer, ending on
                     one edge with or without an error, figures of equal width with
                     `.identifier`, the bar of an error in the margin in every mode and text
                     setting, message, symbol and focus in the colors of contrast themes,
                     forms never on a band or in a notice, read-only fields that look like
                     text, 44 px high with their value where the label starts, and keep the
                     focus, disabled fields gray, skipped and in `GrayText` in contrast themes,
                     neither required nor invalid and both saying why in their hints, the field
                     of an example freed by its checkbox and taken back; groups of checkboxes and radio
                     buttons named by their questions, groups of radio buttons described by
                     hint and error and required unless marked optional, checkboxes described
                     by the error of their group and invalid after it, every possibility a target
                     of 44 px that nothing covers, 8 px from the next, with its control beside
                     the first line of its words (also with 200 % text and text spacing), the
                     marks of checked controls in contrast themes, with the focus and on paper,
                     also under a pointer, possibilities that are not available gray, saying why
                     in the description of their group too, neither required nor invalid, without
                     focus or change under a pointer and in `GrayText` in contrast themes;
                     disabled buttons of all three variants gray in light and dark mode,
                     unchanged under a pointer and in `GrayText` in contrast themes, in words,
                     frame and underline; cards: two to six of one variant in a list, with titles of
                     level 2 to 4, on the page background only, joined lists of emphasis cards only
                     (proposed), a card with a shadow with one link in its title reaching over the
                     card or none, all cards with a shadow of a list alike (proposed), a shadow on
                     every card that stands apart that grows under a pointer, while pressed and with
                     the focus while the card stays in place, with a frame in the color of links, 2 px wide while
                     pressed and with the focus, also when the pointer rests on another card, a card
                     that informs and stays as it is, a frame in the role `border` and a shadow in
                     the quieter role `shadow`, an emphasis card's in `emphasis-shadow`, every card
                     framed in the color of a text field's frame on the page with more contrast, an
                     emphasis card in light mode in its own surface, and a card with a link 2 px wide
                     under a pointer there, a frame in the system text color, the system color of
                     selection 2 px wide under a pointer, while pressed and with the focus, and no
                     shadow in contrast themes,
                     no shadow and no state on paper, the demonstrations of a card under a pointer and
                     with the focus like real ones, joined emphasis cards divided by seams of 4 px
                     and one block divided by lines there, the cards of a row equally wide and high,
                     none alone in a row, inside their list at 320 px and with 200 % text; code
                     samples: every character 7 : 1 in light and dark mode and on
                     paper, one color in contrast themes, highlighting, the button „Code
                     kopieren“ with „Kopiert“ beside or below it and a notice when copying fails, language
                     and button on one row wherever both fit (320 to 1440 px, also with text
                     spacing and 200 % text), code that wraps two steps beyond the start of its
                     code with a hairline in `border-control` beside its further rows, also with
                     text spacing and on paper, its indentation with its first word and no word
                     split, a word broken between letters only where no hyphen of it fits, no
                     arrow or comment delimiter broken inside itself, and never scrolls (every
                     page with code), a copy as written in the Markdown, also by the keyboard
                     and as plain formatted text, buttons „Code kopieren“ told apart by their
                     names, no block a region or a tab stop (320 and 1440 px,
                     200 % text, without JavaScript), a copy that keeps the lines as written,
                     samples on the page background only; at
                     200 % text size (browser setting) no text off the screen at 2560,
                     1280 and 640 px, and whole words in a call to action or a button as wide as
                     the column on phones, also with the two symbols of a protected area on
                     another website and at 200 % zoom; the switch for light and dark mode: choices,
                     options in the button's column, a header that gains no row as the window
                     widens (320 to 1440 px) and does not move when the switch opens (also with
                     text spacing and 200 % text), memory
                     without cookies, before the first paint, pictures, no flashing and no option
                     shown that arrow keys pass, no darkening by the browser, print, contrast
                     themes, without JavaScript, closed on every page that the manual loads
                     (e2e/); e2e/reader-settings.ts holds the text settings of readers (200 %
                     text, text spacing) that the tests share
scripts/             Build and review helpers: build-tokens.mjs, build-icons.mjs,
                     sync-docs-assets.mjs, extract-motifs.mjs, screenshots.mjs, check-links.mjs
.claude/agents/      Critic agents: design-critic, a11y-auditor, brand-guardian, german-editor
.claude/skills/      review-design: build, test, render, review, fix, learn
.github/             Dependabot configuration (npm and GitHub Actions) and workflows/pages.yml:
                     tests every push and pull request, publishes main on GitHub Pages (D-055)
```

Keep this section current.

## Commands

```sh
npm run tokens:build                 # tokens → CSS, Tailwind theme, Compose, SwiftUI, JSON
npm run icons:build                  # icons/icons.json → symbol utilities, SVGs, licence notices
npm run docs:dev                     # manual on http://localhost:5173 (builds tokens and symbols)
npm run docs:build                   # static build in docs/.vitepress/dist
npx vitest run                       # contrast of all color roles, also per surface; symbols up to date;
                                     # hex and contrast values on the manual's swatches and in the
                                     # tables of component pages; samples that quote the CSS package;
                                     # names of tokens that the manual cites; fallbacks of generated
                                     # content with an alternative text
npx playwright test                  # axe-core, reflow, text spacing, 200 % text, structure, symbols
                                     # (needs the build)
node scripts/check-links.mjs         # every link of the build leads to a file and an element
DOCS_BASE=/design-system/ npm run docs:build   # build below a base path, as on GitHub Pages
node scripts/screenshots.mjs [route] --slice   # screenshots in .review/ (light, dark, narrow, print,
                                               # light and dark contrast themes)
node scripts/screenshots.mjs [route] --pdf     # also real A4 PDFs and their pages as images:
                                               # only they show page breaks
```

## CSS conventions

- Tailwind CSS v4 (latest), configured CSS-first: `@theme`, `@utility`, `@custom-variant`, `@reference`. No `tailwind.config.js`. Follow the official documentation of the installed version, not memory.
- Markup uses only **domain, business and semantic class names** that say what an element is (`membership-banner`, `key-figure`, `quotation`), never what it looks like (`blue-bar`) and never Tailwind utilities.
- Semantic classes apply Tailwind utilities with `@apply`. Raw values (colors, sizes) come from tokens only; never write a hex value or magic number outside `tokens/`.
- Colors are used through **color roles** (`--color-text`, `--color-background`, `--color-link`, …) that follow light mode, dark mode (`dark:`, screens only) and print (`print:`). Dark mode follows the setting of the device, or `data-dbf-color-scheme="light"` or `"dark"` on the root element, which a switch of the page sets (D-064); contrast themes decide alone. `dark:` adds a selector on the root: write `dark:before:…`, never `before:dark:…`, and only roles in rules for `::before` and `::after`. A surface with a background of its own sets the roles for the content on it.
- Every class works in light mode, dark mode, print, forced colors, at 320 CSS px and at 200 % text size. On paper nothing scrolls: print is checked at the printable widths of A4 (718 and 642 CSS px); code wraps there as on screens (D-065). Figures and table rows do not break across pages, and headings stay with their text.
- Light and dark mode differ in color only, never in the shape or position of an element.
- Spacing and type sizes in rem; no text smaller than 1rem on screen, except legal footnotes (0.9375rem, never interactive, D-047). Running text keeps the reading measure (about 70 characters) in every container.
- Use logical properties (`ps-*`, `inset-s-*`, `rounded-e-*`, `border-s-*`), never left/right.
- Surfaces override every color role they change; ornaments use the roles `ornament`, `ornament-text`, never primitive colors with `dark:` overrides. A stripe or bar of the brand drawn as a background applies `ornament-fill`, so that it prints and shows in contrast themes instead of leaving a gap. An area that keeps one mode applies the generated utility `roles-light` or `roles-dark` on screens.
- Motifs never lie behind text or controls: the emphasis band ends its content before the ring. Check a motif against the real content, not against an assumed width.
- The focus indicator is defined once, in the base styles, in two forms: the ring of D-021 for every element, and a fill for links in running text (D-073, through the variant `in-running-text`), whose color roles every surface sets with its other roles. Components never remove or restyle either. It shows on screens only: on paper no element shows a focus or another state, such as a card under a pointer; demonstrations of a state apply its utilities themselves.
- Symbols come only from the manifest `icons/icons.json`, named by meaning: `<span class="icon icon-download" aria-hidden="true"></span>` next to a word. Never paste an SVG or a glyph from a library into markup or CSS (D-048).
- Figures: cells of number columns get `.numeric` (tabular, aligned at the end); codes, IBANs and membership numbers get `.identifier`. Running text and word columns keep proportional figures, because Inter's tabular figures also widen the hyphen and the colon.
- Code samples sit on the role `surface-code`, never on a primitive gray, and stand on the page background only – never in a band, a notice or an area with roles of its own, because no surface sets the roles of code. They are highlighted with the roles `text`, `text-muted` and `code-keyword` only (the manual's Shiki theme in `docs/.vitepress/config.ts`), never with the colors of a ready-made theme; values keep the color of text: yellow never carries text on light surfaces and stays a small accent in dark mode, and amber belongs to warnings. A sample that quotes a rule of the CSS package is checked against the package (`tests/unit/samples.spec.ts`). Code wraps at every width and never scrolls (D-065): a line that does not fit continues two steps of indentation further in than its code, with a hairline one step before its further rows in the role `border-control` (at least 3 : 1, because in code indented by two spaces it alone tells them from the next level) – so no block is a region or a tab stop, and a wrap adds no line break to what is copied. The build writes each line's indentation into `--dbf-code-indent` and joins it to the line's whole first word, across the tokens of the highlighter, in an element that does not break between them, so that no row holds indentation alone and no word is split for screen readers; inside its tokens the word breaks where any word breaks, after a hyphen, and between letters only where it is longer than a row. The build also keeps arrows (`->`), the delimiters of HTML comments and the prefixes of custom properties whole, since browsers break after their hyphens; the padding of the line draws the indentation, and its spaces stay in the text without width, so that copying keeps them and the reader's text spacing cannot widen them. A step is a character, a 25th of a sample narrower than 25 characters, as on a phone at 200 % text, and in a deep line at most what keeps its continuations within half the sample. Every button „Code kopieren“ is named by its words and then the language and the section of its sample (`aria-labelledby`), with an ordinal word where a language repeats in a section, because lists of buttons in screen readers show names, not descriptions. A selection inside one sample copies as plain text, also in its formatted form (`code-copy.ts`).
- Data tables that list records give every cell its column name in `data-label` and every element its table role; they stack below 36 rem. Only matrices scroll (in the manual's Markdown: `{.table-matrix}` after a blank line below the table): a matrix compares short values of one kind along both axes; a table with sentences or mixed values lists records, however many columns it has. A table region is a named tab stop only while it scrolls.
- Links to files use `.file-link`: what the file holds, then format and size in `.file-link-details` (KB and MB, D-053); one file per list item. A file on another website also gets `.link-external`, whose symbol replaces the download symbol, as it replaces the arrow of a call to action: one symbol per link. The one exception is a link into a protected area (`.link-protected`, D-070): it shows a lock and ends with the hidden text „(Anmeldung nötig)“; on another website it shows „Externer Link“ and then the lock, drawn as two layers of one mask from the custom properties `--dbf-icon-<name>`, and its hidden text reads „(externer Link, Anmeldung nötig)“; on a file the lock replaces the download symbol. Pages for people who are signed in leave the lock out. Write no space or line break before `</a>` of an external link, or its symbol may wrap alone, and no no-break space between its last words, except the narrow one between number and unit in `.file-link-details`: joined, they and the symbol can be wider than a line on a phone at 200 % text, and the punctuation after the link then starts a line. The symbol of such a link is an inline box around a word joiner whose alternative text is empty (`content: '\2060' / ''`, after a plain `content: ''` for browsers that cannot read the alternative text), never an empty box: browsers leave an empty box out when they break lines, and the symbol hangs over the end of a line where the words alone just fit. Links that stand alone, one per list item, go into a `.link-list`, where each is a target of 44 × 44 CSS px (2.5.5) with 8 px to the next; in the manual's Markdown the build gives the class to every bullet list whose items are each one link. In a list that mixes links and text, every item says more than its link. Links in running text and in link lists are always underlined (the tokens `link.underline*` through the utility `link-underline`), never by color alone. Visited, they take the role `link-visited`, a washed-out twin of the link color at its lightness (D-066); navigation, calls to action, buttons and the titles of cards keep no visited state, and the emphasis surface keeps its links white. Rules for `:visited` change colors only. A link in an example leads to a real target that its text names; a focus demo stands in an `inert` stage.
- Forms (`.form`, `.field`) stand on the page background only, with at least 1.25 rem of room at their start for the bar of an error: never on a band, in a notice or in a container that clips its overflow. Only there does the color of errors reach 7 : 1; the error message of a field is the only text in a status color. Required fields get `aria-required="true"` and the form `novalidate`. No field lets the browser check it – never `required`, `type="email"`, `type="url"`, `type="number"`, `pattern` or `minlength`; `inputmode` chooses the keyboard – and an input reports `aria-invalid="false"` until a check finds an error: browsers would otherwise announce fields as invalid before anyone has made a mistake, Firefox whatever `aria-invalid` says. A section of a longer form is a `<fieldset class="form-section">` with its heading in the `<legend>`. A group of checkboxes or radio buttons is a `<fieldset class="field-group">` whose `<legend>` asks the question; a group of radio buttons carries `role="radiogroup"`, so that it can say that it is required and invalid. NVDA does not read the description of a group when the focus moves to a checkbox: a group of checkboxes names only its hint, after an error every checkbox carries `aria-invalid="true"` with the message first in its own description, and a single checkbox carries hint and message itself. A possibility that is not available cannot take the focus, so the description of its group names its hint too. Nothing is pre-selected in a question.
- Disabled and read-only states (D-071): read-only looks like text – a text field with `readonly` loses frame and surface, keeps the full contrast of its value and the focus; checkboxes and radio buttons have no read-only state, a fixed answer is shown as text. Disabled is only for what is unavailable for now: form controls take `disabled` (never `aria-disabled`, with which a field still accepts typing), buttons take `aria-disabled="true"` and stay focusable; both take the role `surface-disabled`, the frame `border` and the text `text-muted`, `GrayText` in contrast themes, and never change under a pointer. Every disabled or read-only control says why, in its hint or with `aria-describedby`, and carries neither `aria-required` nor `aria-invalid`. A possibility that never exists is left out, not disabled. A system color that a state takes in contrast themes, such as `GrayText`, stands in one `@media (forced-colors: active)` block at the end of the layer, after every rule that sets a role for that state: a role color set later wins, and the browser replaces it with its own text color.
- Cards (`.card-list`, D-072, partly decided) stand on the page background only, two to six of one variant in a `<ul role="list">` (Safari drops a list without bullets from the accessibility tree otherwise), each with a title one level below the heading above the list. Cards stand 1.5 rem apart and each casts a quiet shadow; emphasis cards may instead join into one surface (`.card-list-joined`) with seams of 0.25 rem, on the principle of the ring's segments, and no shadow, and stay one block divided by lines on paper and in contrast themes – the author chooses (the association, 2026-12-19). Only emphasis cards join (proposed). An emphasis card (`.card-emphasis`, „betonte Karte“, navy) is never a link as a whole. A card with a shadow (`.card-raised`; its name is still open) informs, or it leads as a whole to another page: then it holds exactly one link, in its title, whose pseudo-element reaches over the card, and no other link or control; on one page, all cards with a shadow lead to another page or none does (proposed; the tests check each list). The shadow says nothing about a target: the underlined title marks the link. Frame and shadow stay quiet (the association, 2026-12-19): a crisp offset in the role `shadow`, a step closer to the page than the frame in `border`, never blurred, never a glow, never stronger than the title, and in dark mode a lighter edge that the page names as such; an emphasis card casts it in `emphasis-shadow`, in dark mode an edge in its own hue. Under a pointer, while pressed and with the focus, a card with a link deepens its shadow and its frame takes the color of links, 2 px wide while pressed and with the focus, so that the card with the focus stays the stronger one (D-072 (f), for the association's review); states show on screens only. With more contrast (`more-contrast:`) every card has a frame in the page's `border-control`, which the list hands down to emphasis cards in dark mode; in light mode an emphasis card's frame takes its own surface, whose edge already stands out by 10.8 : 1, and a gray frame would blur it; the frame of a card with a link grows to 2 px under a pointer too, because the color of links differs from the darker frame by only 1.5 : 1. Contrast themes and paper show a frame around every card and no shadow, and in contrast themes the frame of a card with a link takes `Highlight`, 2 px wide under a pointer, while pressed and with the focus: a new hue alone differs by as little as 1.4 : 1. Beside a logo with effects no card casts a shadow (D-044).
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

- Branch `main`, remote `origin` = `github.com/digitale-barrierefreiheit/design-system` (D-055). Commit at the end of each milestone (D-008); push only when the association asks. Every push to `main` deploys the manual.
- Commit messages are one English sentence in the past tense ending with a period, without co-author lines or other trailers.
- Never commit the Facit font files, secrets or generated build output.

## About this file

- `AGENTS.md` is the single source of instructions for all AI agents. Tool-specific files (`CLAUDE.md`, …) only refer to it.
- A change to conventions, structure or commands updates this file in the same commit.
