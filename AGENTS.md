# AGENTS.md

Central instructions for AI agents working in this repository. The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

## Goal

This repository holds the **design system of Digitale Barrierefreiheit e.V.**, a German non-profit association (eingetragener Verein) in Nuremberg that promotes the accessibility of digital products in German-speaking regions. The design system is the DNA of every design activity of the association, in print and digital media (D-001 in `DECISIONS.md`). It consists of:

1. **The manual** (`docs/`, German): explains to humans and technical actors how to design for the association – brand, logo, color, typography, motifs, imagery, language, layout, components, print, digital media, marketing.
2. **Design tokens** (`tokens/`): the single source of all design values, compiled for CSS/Tailwind, Jetpack Compose and SwiftUI.
3. **The CSS** (`packages/css/`): domain, business and semantic classes built from Tailwind CSS utilities with `@apply`. Humans assemble layouts from these classes like bricks; utility classes never appear in markup.
4. **The UI component specification**: for every component its CSS classes, sample usage, sample rendering and the API definitions for Vue/Nuxt, Jetpack Compose and SwiftUI. **The framework implementations are not part of this project**; they live in projects of their own – for Vue and Nuxt the sibling checkout `../incl-vue` (`@digitale-barrierefreiheit/vue`, D-083) and for Android the sibling checkout `../incl-android` (D-086), whose tests compare the interfaces for Jetpack Compose in the manual with its code. This repository specifies how components look and behave and delivers their CSS (`@digitale-barrierefreiheit/css`).

Audience of the association: German-speaking persons with disabilities, politics, organizations, education and science. **Every barrier in a design undermines the association's credibility.** Accessibility is never traded for aesthetics, convenience or speed.

## Status and decisions

- `ROADMAP.md` lists the milestones and their status. Work happens milestone by milestone; each ends with a review by the association. Do not start the next milestone before its review.
- `DECISIONS.md` records every decision. Decided entries are binding. Anything the association has not decided MUST be asked explicitly or added as a **proposed** entry; never guess. An answer decides only what it says: what the agent concludes from it is a proposal. Every sentence of the manual that states a proposed rule carries „(Vorschlag)“, also in tables, in the items of a list whose introduction carries it, and in the sections on interfaces and platforms; the mark follows the rule itself, with its condition, before a reason or an example. Key decisions:
  - Typefaces: **Facit on paper, Inter on screens** (D-002); Inter may replace Facit in print without a licence; an optional serif for design reasons (D-025).
  - **Evolve** the website's design, modernize where better (D-003). Reference website: the association's website project, a sibling checkout `../website` (read its `AGENTS.md`); never change it, except for its sitemap, which follows the pages of this manual (see "Git"), and put no question or recommendation about it to the association before the design system is complete (D-039): findings go into `research/website-findings.md` for Milestone 4.
  - Native apps: **Jetpack Compose and SwiftUI** (D-004). Two rules differ there since 2026-12-23: long words in headings may be hyphenated automatically (D-017), and the association's own app offers the choice between light and dark mode on iOS too (D-064).
  - Manual in **German**, repository in **English** (D-005).
  - Office suite: **Microsoft 365** (D-011).
  - Wording: **„Menschen mit Einschränkungen“**; „Behinderung“ mainly for the legal status (D-012).
  - Publication: public GitHub repository `digitale-barrierefreiheit/design-system`, manual as a GitHub Page on `design.digitale-barrierefreiheit.org` (D-022), published since Review 1b by the workflow `.github/workflows/pages.yml` at `https://design.digitale-barrierefreiheit.org/` (D-055). The workflow takes the base path from the Pages site when it builds: after a change of the custom domain, run it again. Push only when the association asks.
  - Abbreviation **DBF**, technical prefix `dbf`/`Dbf`; namespace `org.digitale-barrierefreiheit` (Java-like: `org.digitale_barrierefreiheit`) or `digitale-barrierefreiheit.org` (D-023).
  - Buttons are rounded at the end they point to: the trailing end by default, the leading end for backward actions, both ends for non-directional ones (D-026); disclosure buttons stay square, like the summaries of the navigations (D-064).
  - What stays on until it is switched off is a **Toggle Button** (a checkbox: on and off) or a **Segmented Button** (radio buttons: two to four segments, one of them on), never a `<button>` with `aria-pressed`; „on“ is a fill in the blue of the buttons right inside the unchanged frame, never a bar under the words or the symbol, which reads as the underline of a link; a symbol stays when the button is on; words without a symbol show a check mark by default, which the author of a page may leave out; segments carry words, symbols or both; both kinds may stand in forms, and Enter switches them (D-074; details in D-078, some of them still proposed). The **Switch**, with a sliding knob, turns a setting in a list of settings on or off at once; in a form that people send a checkbox stands, and beside a content a toggle button (D-081, proposed). It shows no check mark by default, with one it is a variant, and people who have asked their device for more contrast always see it; it stands before its words on websites, where the end of the row is possible but second choice, and at the end of the row in apps (D-081, decided). On websites one check mark with round ends serves all controls (D-081, decided); in the apps lists keep the mark of the system, and so does an Android switch that shows one (proposed).
  - Components carry their established English names – Card, Notice, Text Field, Radio Button –, in the manual, in classes and in APIs; everything that describes them stays German (D-076, with the table of all names; see "Languages").
  - A symbol stands next to a word; without one only close, search, print, home and the few that D-048 names, always with a hidden name and a sign that shows it; the symbol at the end of a dropdown has neither, because the field itself says that a list opens (D-081, proposed), neither has the sign of what unfolds, because browsers say themselves whether it is open, and neither has „Weiter“ between the steps of breadcrumbs, because their numbered list tells the order (both D-084, proposed). A segmented button of three symbols switches light and dark mode, in the header of the manual and on every website of the association that has both modes, an exception for this switch only (D-075, D-078). It stands at the end of the header, and every website explains its symbols in words too, because touchscreens show no tooltip (both proposed).
  - People who have asked their device for more contrast get stronger colors, in light and in dark mode (D-088; how strong they are, what stays and how what is not available looks in them is proposed). An app may offer them itself as well; its choice only adds to the setting of the device (proposed). A text size that an app offers adds to that of the device too and never replaces it (D-089). Websites follow the device alone (proposed); whether they get a switch for more contrast is open.
  - Navigation: no hover or dropdown submenus; navigations are structured lists (D-028). How they look and behave, with breadcrumbs and with what unfolds, stands in D-084, some of it decided: in a row the bar of the current page lies below its word; the sign of what unfolds stands right behind the words, in an accordion at the end of the rows as a variant; at most one section of an accordion is open, several as a variant (see "CSS conventions").
  - Tabs show one of two to four sections of a page and look like index cards; where the names have no room beside each other and without JavaScript they are links above all sections. A Pagination leads through a long list, and the current page carries the bar of a navigation, or as a variant, which is not built yet, a filled box (D-090; the look of both is decided, everything else proposed).
  - Gender-inclusive colon; the gender colon and the thousands separator are drawn by CSS and hidden from screen readers (`.gender-colon`, `.thousands-separator`, D-030). In the manual's Markdown, write "Nutzer:innen" and "10.670"; the build sets the spans (escape `\:` for a literal colon).
  - Every important page also in Leichte Sprache; technical specifications are not translated (D-032). New texts in Leichte Sprache wait: there is no test group for now (D-056, postponed).
  - Real people first; AI images only labelled, never of real persons (D-033). For now there are no photos of people: pictures are drawn or generated, may show people with disabilities and never make a showpiece of a disability; they show what people do; somebody who lives with the disability checks an AI image (D-033), and where nobody can be found, its aids are compared with real photos (D-080). Still proposed there: a drawing is the first choice; an AI image shows signs of sign language or Braille only after somebody who knows them has checked it. Our own symbol for sign language, two solid hands (`icon-sign-language`), was adopted by the association on 2026-12-22 and is used before people who sign have tested it, on the button below a video (decided the same day); it always stands with the word. It has not been tested with people who sign yet, and the manual says so. Proposed: it stands in other controls and in details about a video or an event too, and never in the place of the logo of BITV 2.0, which marks videos and pages in German Sign Language.
  - The three dots of the armband are a motif, used with respect and always rotated as in the logo (D-034).
  - Dependencies follow their latest versions without exact pins; Dependabot proposes updates weekly (D-031).
  - Fonts: Literata as the serif in print and PDF only (D-029); JetBrains Mono for code, ligatures off (D-051); body text 18 px on screens (D-059); legal footnotes 15 px (D-047); in every text set in Facit, `l.alt` replaces `l` (D-060).
  - Code samples are highlighted as people know it from their editor, and the names that the design system brings have a color of their own (D-079).
  - Logo: the dark version uses Blau 400 `#60a3e6` on every dark surface (D-042); blue one-colour version in `#1d71b8` (D-043); two versions with effects for big appearances (D-044).
  - Links open in the same tab; links to other websites carry the symbol and the hidden text „(externer Link)“ (D-052). File sizes in KB and MB with 1 KB = 1,024 bytes (D-053).
  - A library of Vue and Nuxt components grows in `../incl-vue` (D-083). It takes the CSS from the working tree of this repository and holds the scripts of components. Those who build it write them: decided for the navigation, proposed for all later components. The examples of the manual that need a script are its components, which the online build fetches from GitHub (see "The library of Vue components").
  - Besides components, the system specifies layouts – app frames, slides, print – each with the reasons for its layout (D-054).
  - Slides and talks (D-091; decided are the look with the ring, a variant with the dots and stripes of the logo, which is not built yet, a project of its own for all Microsoft 365 templates, `../office`, whose files are placed in Microsoft 365, and a font file with our l and I; everything else is proposed): a slide accompanies somebody who speaks, and its title is a sentence. Ten layouts, light by default; Inter in Regular and Bold, 28 pt for text and never below 20; every word at 7 : 1. The ring stands on the title slide, at a new part and with a quotation, never behind words. This repository says how slides look and why; files for PowerPoint and Word do not belong here.
  - Licences (D-057, details in `README.md`): MIT for code – CSS, tokens and the outputs generated from tokens and symbols, the symbol manifest and the association's own symbols (also „Wichtig“, but no draft in `icons/proposals/`, proposed in D-080), the manual's build code and code samples, scripts and tests (`LICENSE`); CC BY 4.0 for the manual's texts and images, the research digests and the repository's documents (D-063); the logo, the word mark, the name and the motifs taken from the logo keep all rights reserved – only the ring in the CSS package may be used unchanged as part of the package (D-063). Material of others keeps its licence; Facit never leaves the computers that hold its licence (D-058).
- `LESSONS.md` collects what reviews found and the rules derived from them. Read it before designing; extend it after every review round (see "Improving the system").

## Design quality

The association demands designs that a skilled human designer would make. Designs that look AI-generated ("AI slop") are defects.

- Derive ideas from the brand itself. The association explicitly values brand-derived ideas such as the segmented ring of the logo shining through the membership banner of the website. The logo offers: the **segmented double ring**, the blue **foot** that turns the ring into a **speech bubble** ("Wir geben digitaler Inklusion eine Stimme"), the person with the yellow **armband with three dots** (a German traffic-protection sign, best known as the sign of blind and visually impaired people), the **dots and rounded stripes** like a list or Braille, and the progression **from blue to yellow**.
- Avoid generic traits: glows, radial "light" gradients, glassmorphism, gradient text, purple gradients, uniform rows of identical cards with icons, centered everything, soft shadows on everything, emoji as icons, decorative blobs, fake statistics, generic stock imagery, empty marketing phrases. `research/human-design-vs-ai-slop.md` has the full checklists.
- Prefer craft: a clear grid, typographic hierarchy through contrast of scale and weight, deliberate asymmetry, restraint in color, consistent rhythm, real content, German typographic details.
- Ground decisions in evidence. `research/` holds the digests on typography, color, UX psychology, print, digital media and tooling; cite them in the manual where a rule needs a reason.
- Every visual result MUST be rendered and looked at (screenshots in light mode, dark mode, both with more contrast, print and the contrast themes, wide and 320 CSS px narrow; pages meant for paper also as A4 PDF) and reviewed by the critic agents before it is presented.

## Accessibility

- **WCAG 2.2 level AA is the minimum** for every design, component and state; **AAA SHOULD be met wherever feasible**: text contrast 7:1 (4.5:1 for large text), non-text contrast 3:1, targets of at least 44 × 44 CSS px (48 dp on Android, 44 pt on iOS), focus indicators meeting 2.4.13, reflow at 320 CSS px, text spacing, reduced motion, no information by color alone.
- Print and documents follow the DBSV recommendations and DIN 1450; PDFs are tagged and accessible (PDF/UA); videos have subtitles; images have text alternatives.
- The manual itself is a showcase: it is tested like the website (axe-core in light and dark mode, contrast, keyboard, 320 px, without JavaScript).
- What assistive technology receives is checked in the browser's accessibility tree (Chrome DevTools Protocol, `Accessibility.getFullAXTree`), not inferred from the code.
- Nothing but links and controls listens for clicks on itself; a script for many elements listens on the document. NVDA says „anklickbar“ before every text inside any other element that does.
- Links open in the same tab; the manual's configuration does this for external links too (3.2.5). Links to other websites get `.link-external` and `<span class="visually-hidden"> (externer Link)</span>` (D-052); the build does it for Markdown links, raw HTML sets both itself. Alternative texts and names of images stay within 80 characters, captions within 150, and both are true in every mode, at every width and in print. A sentence of a caption that sends people to a key or a click stands in `<span class="example-on-screen">`, which paper leaves out.

## Languages

- Manual content: German, readers addressed with "du", gender-inclusive colon (`Nutzer:innen`), German typography (`„…“`, en dash `–`, narrow no-break space between number and unit, e.g. `16 %`). Plain, easily understandable language.
- Everything else: English – repository documents, research, code, class names, token names, comments, commit messages.
- English words in the manual carry `lang="en"` (WCAG 3.1.2): source titles as `[Title](url){lang=en}`, other words as `<span lang="en">…</span>`. Sources read "Author (Year): [Title](url){lang=en}. Journal." – the title is the link text, never a domain. Decisions are cited as "Entscheidung D&#8209;0xx" with a non-breaking hyphen, entries that are still open as "Vorschlag D&#8209;0xx".
- Names of components are English (D-076). Where a name stands alone – title, heading, entry of a navigation, first column of a table, start of an item under „Verwandte Komponenten“ – it carries `lang="en"`; inside a German sentence it does not, because a voice that changes several times in a sentence is hard to follow, and neither do loanwords (Button, Link, Checkbox, Dropdown, Dialog, Navigation, Toolbar, Tooltip, Tabs). One grammar: die Card, die Notice, die Error Summary, die Disclosure, das Accordion, die Navigation, die Breadcrumbs (always plural), die Tabs (one of them: der Tab), die Pagination, das Text Field, die Text Area, das Dropdown, der Radio Button, der Toggle Button, der Segmented Button, das Segment, der Switch; compounds take hyphens. Every component page says in German, in its first sentence, what the component is. Ordinary words stay German (a „Fehlermeldung“ is no notice), and so does every word that visitors read in an example.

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
tokens/              Design tokens in the DTCG format – the single source of design values; for more
                     contrast semantic/ names only the roles that change (D-088)
icons/               Symbols: the manifest icons.json (meaning → glyph, German name) and our own
                     symbols in own/ – the single source of all symbol outputs (D-048). Its list
                     `marks` names what only controls draw, now the check mark (D-081); an
                     exception to the shared construction names its decision. New drafts wait in
                     proposals/, which no build reads (none now)
packages/
  css/               Tailwind CSS v4 package `@digitale-barrierefreiheit/css`: tokens (tokens.css),
                     theme and symbol utilities (icons.css), all generated; base styles, semantic
                     bricks, component classes; fonts/ holds Inter and JetBrains Mono (SIL OFL);
                     LICENSES/ holds the licence notices of reused symbols (Tabler, MIT); motifs/
                     holds the ring of the logo, the one motif that its classes show (D-063), copied
                     from brand/motifs/ by sync-docs-assets.mjs. The package holds everything that it
                     needs, because other projects get it without this repository (D-083), and git
                     leaves none of it out, also not what is generated; README.md and LICENSE.md are
                     written for them. It stays `private` until the association decides to publish it
  icons/             Generated symbols for the component library and the apps: SVGs and metadata
  tokens/            Generated token outputs for CSS, Jetpack Compose and SwiftUI
docs/                VitePress manual (German) with a custom theme; theme/manual.css holds the
                     classes of the manual itself (examples, swatches, specimens), which are not
                     part of the CSS package; theme/fonts/ holds the Literata web fonts (SIL OFL)
                     of the type specimens; theme/color-scheme.ts, theme/color-scheme-choice.ts
                     and theme/components/ColorSchemeSwitch.vue hold the switch for light and dark
                     mode (D-064, D-075), theme/components/ErrorSummaryExample.vue the form that people
                     can send on the page of the Error Summary, theme/field-links.ts what leads the
                     links of its plain examples to their fields, theme/components/RoleSwatch.vue the swatch of
                     a color role with its usual color and the one with more contrast; vue-library.ts builds the library of
                     Vue components from the folder beside this repository, theme/index.ts makes its
                     components known to every page (D-083); config.ts and code-colors.ts highlight
                     code samples with the color roles (D-079), theme/code-copy.ts copies them;
                     redirects.ts keeps every published address leading to its page;
                     public/slides/ holds the pictures of slides, which scripts/slides/ draws (D-091);
                     public/robots.txt names the sitemap of the website, which lists the pages of the manual
                     (D-039);
                     public/android/ holds the pictures of the components in apps, which
                     `../incl-android` takes on an emulator, each in light and dark mode;
                     theme/Layout.vue says in the HTML too that a navigation beside the content is open
                     (`tellWhatIsOpen()`), begins a page that changes without a reload like a new one, with
                     both navigations closed on phones and the focus on its title (`beginPage()`), ends the
                     visible part of the chapter navigation between two entries, and places its list again
                     once the fonts are there; theme/page-return.ts leads „Zurück“ to the place, the menus
                     and the link that people had left, or to a text in the window where that link is not
                     known any more, and holds `setOpen()`, with which every script opens or closes a
                     navigation
tests/               Unit tests: contrast of all color roles, symbols up to date, hex and contrast
                     values on the swatches of the manual, media queries of pictures rewritten for
                     the switch for light and dark mode, code samples that quote the CSS package,
                     scripts of the pages that can stand together in one file,
                     every word of a language in the color of keywords, contrast values in the
                     tables of the component pages and hex values of the colors of code, names of
                     tokens that the manual cites, which exist in CSS, Compose and SwiftUI, the tables
                     of the color roles, the colors with more contrast – stronger than the usual ones, with
                     errors, warnings, success and information still told apart and what is not
                     available quieter than a line –, a plain
                     `content` before every one with an alternative text, no `:has()` inside another
                     in the style sheets, which browsers drop, exceptions to the shared
                     construction of symbols only with their decision, the outline of the check mark
                     around the line of its drawing, controls that need a script only as components
                     of the library in the examples that people can use, the CSS package packed,
                     complete in a fresh checkout, with no motif but the unchanged ring and with its
                     licences, and built in a project outside this repository, the colors, sizes, places
                     and layouts of slides as the tokens and the script of their pictures have them, the
                     reading distances computed anew, the plan of a room as its script draws it, the pages
                     of the manual in the sitemap of the website (unit/). Tests of the
                     build: every page starting as the build has written it, with every component that
                     it names and nothing for the browser to report, and nothing but links and controls
                     listening for clicks on itself,
                     accessibility (axe-core, AAA contrast, reflow, text spacing, also with every word
                     inside the surface that it stands on, structure, the
                     focus indicator in contrast themes and at the edge of tables, focus demos
                     inert), navigation, links to a section that show its heading at the top of
                     the window however late fonts and scripts arrive, published addresses that
                     have moved and lead on with the section and the button „Zurück“, also without
                     JavaScript, headings with new words that keep their published address,
                     optical separators, print
                     at both A4 widths and page breaks, a sentence before a list or a table on their page,
                     no figure higher than a page of A4, symbols in
                     every mode, the dashed square of a
                     construction drawing wider than its grid in contrast themes, lengths of
                     alternative texts and captions (also in contrast themes), names without
                     markup or invisible characters, empty table rows, tables that fit or scroll by a
                     column, the words of a cell 8 px from the next column, no trace of the lines
                     that mark hidden columns beside a table that does not scroll (at
                     100, 125, 150 and 200 % scaling), motifs never behind text, typography, no box that sets
                     the parts of its words apart, such as a button with a gender colon, word breaks
                     at 320 px and at 640 px with 200 % text, custom properties whole after their
                     leading hyphens, dashes, links to other websites marked, links that stand
                     alone in link lists as targets of 44 px, 8 px apart (also with text spacing
                     and 200 % text), links and quiet buttons underlined under a pointer, links
                     in running text showing the focus ring at the size of text, its two lines in
                     the roles of their surface, with the area of 2.4.13, nothing in the paragraph
                     moving, every link still under the pointer, saying in `data-followed-by` what
                     follows it, and no character directly before it (every page, also with 200 %
                     text), the characters after it readable on the page, on the emphasis band and in
                     contrast themes, where the ring takes the system colors, also in text from
                     right to left, and links that stand alone the ring of every other element, the
                     whole ring inside the window at its edges, no focus on paper, visited links in
                     running text and link lists in the washed-out blue
                     of their surface and calls to action and titles of cards unchanged (their
                     rules copied onto an attribute, since browsers show no visited link to
                     tests), links with one name leading to one target, links on the calm band and in notices
                     changing color under a pointer, one symbol on a call to action to a file,
                     links into protected areas with the lock last and „Anmeldung nötig“ in
                     their names, on another website after „Externer Link“, a call to action's
                     words clear of its symbols, punctuation that stays on the line of a link
                     with a symbol wherever it fits there (200 % text), and the symbol inside
                     the line of its last word wherever both fit there (100 % and 200 % text);
                     the chapter navigation showing the current page, also its last entry at the top
                     of a page, from its first entry on
                     where the page has room there, both edges between two entries, also when
                     fonts arrive late, staying where people have moved it, and a line at an edge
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
                     of an example freed by its checkbox and taken back, both in agreement after
                     „Zurück“, a notice about a whole form as wide as its fields, with no room for its
                     empty region, which moves nothing as it fills; groups of checkboxes and radio
                     buttons named by their questions, groups of radio buttons described by
                     hint and error and required unless marked optional, checkboxes described
                     by the error of their group and invalid after it, the bar beside a group with an
                     error in one piece (at 100 to 200 % scaling), every possibility a target
                     of 44 px that nothing covers, 8 px from the next, with its control beside
                     the first line of its words (also with 200 % text and text spacing), the
                     marks of checked controls in contrast themes, with the focus and on paper,
                     also under a pointer, possibilities that are not available gray, saying why
                     in the description of their group too, neither required nor invalid, without
                     focus or change under a pointer and in `GrayText` in contrast themes, a
                     checked one then with its whole mark in gray, a checkbox on a gray fill 3 : 1 from
                     an empty one and from the page;
                     disabled buttons of all three variants gray in light and dark mode,
                     unchanged under a pointer and in `GrayText` in contrast themes, in words,
                     frame and underline, with words that can be read and look unlike those of
                     available ones on every surface, also with more contrast;
                     cards: two to six of one variant in a list, with titles of
                     level 2 to 4, on the page background only, joined lists of emphasis cards only,
                     a plain card with one link in its title reaching over the
                     card or none, all plain cards of a list alike, a shadow on
                     every card that stands apart that grows under a pointer, while pressed and with
                     the focus while the card stays in place, with a frame in the color of links, 2 px wide while
                     pressed and with the focus, also when the pointer rests on another card, a card
                     that informs and stays as it is, a frame in the role `border` and a shadow in
                     the quieter role `shadow`, an emphasis card's in `emphasis-shadow`, every card
                     framed in the color of lines on the page with more contrast, an
                     emphasis card in light mode in its own surface, and a card with a link 2 px wide
                     under a pointer there, a frame in the system text color, the system color of
                     selection 2 px wide under a pointer, while pressed and with the focus, and no
                     shadow in contrast themes,
                     no shadow and no state on paper, with the gray line around every card there for
                     everybody, the demonstrations of a card under a pointer and
                     with the focus like real ones, also with more contrast, joined emphasis cards divided by seams of 4 px
                     and one block divided by lines there, the cards of a row equally wide and high,
                     none alone in a row, inside their list at 320 px and with 200 % text; code
                     samples: every character 7 : 1 in light and dark mode and on
                     paper, one color in contrast themes, words of one kind in the color of their
                     kind in every language, seven colors that differ, the names of the design
                     system, and nothing else, in a color of their own and semibold, also on paper
                     and in contrast themes, every class in a sample one that exists, the button „Code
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
                     1280, 640 and 320 px, in a window narrower than 20 rem the stripe of a kicker
                     above its words, the type of a notice whole, beside its symbol or below it, and the
                     examples of the manual as wide as their column, a band in them as wide as the
                     window, and whole words in a call to
                     action or a button as wide as
                     the column on phones, also with the two symbols of a protected area on
                     another website and at 200 % zoom; the switch for light and dark mode: three
                     radio buttons named „Hell“, „Wie dein Gerät“ and „Dunkel“, targets of 44 px
                     that touch, inside the window, the chosen one filled in the blue of the
                     buttons and far from one under a pointer, its names shown below it under a
                     pointer and with the focus, clear of the ring, so that a click on a name
                     chooses nothing, the name of the focus after a key until the pointer moves,
                     hidden by Escape, a header that gains no row as the window widens (320 to
                     1440 px) and that no name moves (also with text spacing and 200 % text),
                     memory without cookies, before the first paint, pictures, other tabs, no
                     flashing and no option shown that arrow keys pass, no darkening by the
                     browser, print, contrast themes, without JavaScript; the picture of a name on
                     the page „Farben“, which nobody can use, inside its frame, with a sentence in
                     its place on paper, in contrast themes and without JavaScript; toggle buttons
                     and segmented buttons: checkboxes and
                     radio buttons named by their labels, in groups named by their legends or by
                     the question of a form, the
                     input over the whole button and above its symbol, targets of 44 × 44 px also
                     with 200 % text, „on“ a fill in the blue of the buttons right inside the
                     frame, 3 : 1 against the page with words at 7 : 1 in light and dark mode and
                     on paper, the symbol kept and a check mark before words without a symbol
                     unless the author leaves it out, also on paper and when not available, its lines
                     as far from the frame and the words as those of a symbol, the same width on
                     and off, segments as
                     wide as their content, or all as wide as the widest where the author chooses so,
                     whatever the legend, with two words a segment then side by side, a
                     segment under a pointer framed in the text color twice as wide as its frame, in
                     contrast themes in `Highlight`, where it is on in `CanvasText` with a line in
                     `HighlightText`, beside a segment that is on with that line inside its fill, in a
                     row, from right to left and stacked, and tinted at least 3 : 1 from one that is
                     on, the contrasts that the page states, the system colors of selection in
                     contrast themes, gray and unchanged under a pointer when not available, one
                     that is on then with a gray fill 3 : 1 from one that is off, in every mode and
                     in a `<fieldset disabled>`, the
                     divider after such a segment in the frame of controls, no segment repainted that
                     arrow keys pass, also in contrast themes, two to four segments built alike, of
                     words, of a symbol and words or of symbols,
                     that touch in a row, rounded at their outer ends only, and stack with every
                     word whole, broken only where it is wider than its segment, at 320 to 1440 px with
                     200 % text and text spacing, also in a flex row, without their symbols where
                     even the stack is narrow, toggle buttons without
                     their symbols, and with no check mark in their place, and then on a line each
                     where their row is narrow, the check mark clear of the round end and of the words in
                     a line as narrow as on a phone at 200 % text, the examples of narrow lines true to
                     their measures, with lines to scale, the focus ring clear of the fill on every segment, in a
                     row and stacked, also in contrast themes, the segment before one with the focus
                     still a target of 44 px, also with a figure as its word, segments of symbols
                     44 px wide in a narrow column at 100 % and 200 % text in a segmented button as
                     wide as they are, and never under the next item of a toolbar, the demonstrations
                     under a pointer like real buttons, also with more contrast, what says why toggle
                     buttons are not available 8 px below their row, each sentence on a line of its
                     own, in a narrow row right below its button, and 8 px below a segmented button in
                     a form; both kinds in a form 8 px below the question, the hint or
                     the message with nothing chosen, printed in examples and as the answer of a form
                     and nowhere else, Enter switching once per press, also where a page and its
                     components both answer it, and without sending the form by the script that the page
                     shows, and on switches too; text areas as high as their rows, at least five lines high
                     in browsers that cannot read that number, that grow with their text until
                     nothing scrolls inside, also on paper after somebody has dragged them lower,
                     with a count that follows the text, reaches screen readers after a pause of
                     three seconds, says nothing to people who type slowly or come back to an
                     unchanged text, tells those who come to a text that is too long by how much,
                     and is absent without JavaScript, also with the script that the page shows;
                     dropdowns: the pictures of an open list equal to the real one, which opens at
                     the same place, words at 7 : 1 in every state, „Bitte wählen“ never looking
                     chosen, possibilities of 44 px, 8 px apart, a list below its field wherever
                     five possibilities fit there, or all of a shorter one, else above it, over it
                     only where neither side holds five, ending in the middle of one where it does
                     not fit, wherever the browser scrolls it, and without room at its end where it
                     does, a field with room for its list below it after the Tab key, the whole
                     focus ring inside the list, the keys that the page names, the Tab key taking
                     the marked one, also with the script that the page shows, the longest
                     possibility on one line where a size is set, also with text spacing and in
                     browsers that cannot read that number, in a field as wide as a text field with
                     the same number, a frame that doubles under a pointer and moves no word, the
                     button beside a setting on one line with it or below it, the symbol below the
                     words in a window narrower than 20 rem, as its picture shows, no custom
                     property of Tailwind in the rules of the open list, the chosen one filled in
                     contrast themes too, empty on paper without an answer; Error Summaries: as wide
                     as the fields below, the words of the messages in the order of the fields,
                     `role="alert"` inside the element with the focus, `autofocus` with and without
                     JavaScript, also when the address already leads to a section, every link
                     leading to its whole field, to the input where the window is too low, to the
                     beginning of a text area higher than the window and past a possibility that has
                     become unavailable, in the examples of plain HTML too, also with the scripts that
                     the page shows and without JavaScript, „Zurück“ from the link in a caption leading
                     back to its place, and a form that people can send, which says what is wrong, then
                     only what is still wrong, until everything is right – with the notice that says so,
                     and the button or field that has sent it, in view in the window of a phone, at
                     200 % text and in whatever way people got there, also with a button that takes no
                     focus, as in Safari –, and is absent on paper and without
                     JavaScript; notices that appear after an action: in view by the script that the page
                     prints, with the button or field that has started it, clear of a bar that sticks, also
                     after keys that move nothing and after zooming, the page left alone once people have
                     gone on, the new title of a notice that people try again from, also in a window
                     lower than the notice, and the focus back where people were before it, with the
                     next notice in view; switches: the role `switch`, in no form that people send, „on“ in
                     two signs of 3 : 1 each, and in a third where the author wants a check mark or the
                     device asks for more contrast,
                     also under a pointer, the knob at the other end from right to left, no sliding
                     with less motion, on and off told apart when not available, on paper and in
                     contrast themes, filled in all of them when on, with a frame that doubles under
                     a pointer in contrast themes, at the end of their rows one below the other, right
                     behind the longest words, in rows no wider than a large phone that switch as a
                     whole, and with the focus in view together with their words in a window enlarged
                     four times, above their words in a window narrower than 20 rem wherever they
                     stand otherwise, the notice right below its switch, closer to it than to the
                     next, brought into view by the script of the Notice, and no room for its
                     empty region, the picture of a narrow window equal to the real one, the two sides of a
                     comparison further apart in every row than a switch and its words; one check mark,
                     equally large and strong, on every
                     control, painted as it is drawn, with round ends, and without a hole at any text
                     size and scaling; disclosures and accordions: every title that unfolds something, also
                     in a navigation, a block that says whether its area is open, named by its words alone,
                     with the sign painted right behind the last word at every width and text size, or at the
                     end of the row where the author of an accordion wants it, never over a word, up while
                     open, the measures and contrasts of the pages, also on both bands and in a notice, every
                     area on paper, also a closed one, whole rows as targets, headings one level below the one
                     above, one area open at most unless the author allows several, the title that people
                     click staying in its place by the script that the page prints and by the components in
                     its examples, also in a dialog, in a column that scrolls and for people who have zoomed in with
                     two fingers, while the page around it does not move, a link into a closed area
                     opening it with its title in view, lines that are clearer with more contrast, a frame
                     under a pointer in contrast themes; navigation and breadcrumbs as components: a row
                     that folds by its own width, also beside a logo, the script that says so in the HTML,
                     keeps the entry with the focus in view and leaves the text below in its place, a menu
                     that pushes the page down, targets of 44 × 44 px that do not overlap, the bar of the
                     current entry, below its words in a row, in every mode and on the closed title of its group, no word that moves,
                     no look of a pointer left after a tap, the skip link in view only with the focus, one
                     current entry at most, whose group says so too, and a name without „Navigation“ on every
                     page, the symbol of breadcrumbs at the start of each new line and clear of the focus
                     ring, also from right to left, and in a narrow window in the margin, where no word gives
                     way to it, none of it on paper outside the examples; Tabs: the section that the address
                     names, or the first, in view before any script runs, with its name marked, links above
                     all sections where the names have no room and without JavaScript, roles, names and the
                     focus on the open section only, the keys that the page names, also from right to left, no
                     place in the history for a change, one address at the end of a held key, a closed section
                     opened by a link and by the search of the browser, the section of the address also where
                     the browser learns late where that leads, no room for a closed one with two,
                     three and four names, the paragraph that people read and the focus in their places when
                     the column changes its width, also in a dialog, below the Tabs and above them after a
                     choice, a section with the focus that has a name in a narrow column too, every section
                     on paper, also a closed one, also without the script and in browsers that do not know
                     `until-found`, no name that moves when another one is chosen, short names whole beside
                     long ones, the chosen one open to its section at every zoom, the bar, the frames and the
                     whole focus ring in every mode,
                     and pictures that look like the real thing, also on a phone and on paper, with whole
                     names at 200 % text; Pagination:
                     three parts in a row with the numbers in its middle, or one below the other, as wide as
                     the text, targets of 44 × 44 px, 8 px apart, several numbers on a line also at 200 %
                     text, „…“ clear of them and of the focus ring, a current page that is a link and whose
                     bar is no underline, names that say „Seite“, the pages that its rule names in every
                     picture, no look of a pointer left after a tap, and none of it on paper outside the
                     examples; the sides of a comparison equally
                     wide on every page, and below each other the title of a side closest to its own; more contrast: every way into light and dark mode with the colors
                     that belong to it, surfaces that keep one mode, pictures that keep their colors, every
                     word at 9 : 1 and every line at 4.5 : 1, on every page and on every surface, a frame
                     that doubles or a second line under a pointer, the picture of both sets side by
                     side from 320 px on and on screens only, and the swatches of both in every mode;
                     the manual's own navigations opened by CSS alone, which the script then says without moving anything,
                     open while they hold the focus, every entry whole for the Tab key, a click on one that
                     an edge cuts off reaching its link, „Zurück“ leading to
                     the place, the menu and the link that people had left, and the text in its place when
                     somebody turns a tablet; symbols behind words without a line at their edges, wherever
                     they stand between two pixels;
                     no control that keeps the frame of the pointer or of the focus
                     in a contrast theme once both have left; no look of a pointer left on a link, a
                     button, a card, a checkbox or a radio button after a tap on a touchscreen; no caption on paper that sends people
                     to a key or a click (e2e/); e2e/reader-settings.ts holds the text settings of
                     readers (200 % text, text spacing), e2e/contrast.ts the contrast of computed
                     colors, computed ones and those that a picture shows (`shownAt()`),
                     e2e/accessibility-tree.ts what the browser tells assistive technology
                     about an element, e2e/samples.ts the samples of a page, so that a test can run
                     its scripts as they are written, and e2e/narrow-picture.ts a picture of a narrow
                     window beside the real thing in one, e2e/painted-sign.ts where a sign behind or before words is
                     painted, which no page can measure; e2e/unfolding.ts looks at what unfolds and at the
                     row of a navigation, with the scripts that the pages print, e2e/manual-navigation.ts at
                     the manual's own navigations („Zurück“, the focus, a tablet that is turned), and
                     e2e/symbol-edges.ts at the edges of symbols, e2e/open-list.ts opens the list of a
                     dropdown and reads where it ends, and e2e/switch-notice.ts puts a notice below a
                     switch at the edge of the window, e2e/notice-into-view.ts runs the script of the page of
                     the Notice through what people do before the answer comes, e2e/sent-notice.ts sends the form that people
                     can send in every order, e2e/check-mark.ts looks at the painted check
                     mark (e2e/check-mark-line.ts reads its drawing), e2e/tabs.ts builds Tabs as the page
                     prints them and looks at them with and without the script, all for the tests in every
                     engine; e2e/engines.e2e.spec.ts repeats in the engines of Firefox and Safari
                     what can fail there alone – the focus that a script moves and the page that has
                     to follow it, the last entry of a long column, the count of a text area, Tabs, the
                     notices that a script brings into view,
                     the painted check mark, the place, the frame and the end of the open list of a
                     dropdown and the Tab key in it –, and e2e/older-browsers.e2e.spec.ts shows what
                     people get whose browser cannot read a number from an attribute in CSS; the
                     engines of Firefox and Safari run where they are installed and are skipped
                     elsewhere, as in the workflow; slow-tests.ts names every test at the end of a run
                     that has used more than half of its time
scripts/             Build and review helpers: build-tokens.mjs, build-icons.mjs,
                     sync-docs-assets.mjs, extract-motifs.mjs, screenshots.mjs, check-links.mjs,
                     pointing-words.mjs (sentences that an edit may have cut off from their noun),
                     website-sitemap.mjs (the published pages of the manual in the sitemap of the website),
                     slides/ (draws the slides of the manual and the plan of a room, and stops where a word
                     leaves its field; layouts.mjs holds their sizes and places)
.claude/agents/      Critic agents: design-critic, a11y-auditor, brand-guardian, german-editor
.claude/skills/      review-design: build, test, render, review, fix, learn
.github/             Dependabot configuration (npm and GitHub Actions) and workflows/pages.yml:
                     tests every push and pull request, publishes main on GitHub Pages (D-055)
```

Keep this section current.

## Commands

```sh
git clone https://github.com/digitale-barrierefreiheit/incl-vue.git ../incl-vue   # once: the manual
                                     # shows its components and does not build without it (D-083)
npm run tokens:build                 # tokens → CSS, Tailwind theme, Compose, SwiftUI, JSON
npm run icons:build                  # icons/icons.json → symbol utilities, SVGs, licence notices
npm run docs:dev                     # manual on http://localhost:5173 (builds tokens and symbols)
npm run docs:build                   # static build in docs/.vitepress/dist
npx vitest run                       # contrast of all color roles, also per surface; symbols up to date;
                                     # hex and contrast values on the manual's swatches and in the
                                     # tables of component pages; samples that quote the CSS package;
                                     # names of tokens that the manual cites; fallbacks of generated
                                     # content with an alternative text; no nested :has(); the CSS
                                     # package packed and built outside this repository
npx playwright test                  # axe-core, reflow, text spacing, 200 % text, structure, symbols
                                     # (needs the build)
npx playwright install firefox webkit   # once: without them the tests in the engines of Firefox and
                                        # Safari are skipped (tests/e2e/engines and older-browsers)
node scripts/check-links.mjs         # every link of the build leads to a file and an element
DOCS_BASE=/design-system/ npm run docs:build   # build below a base path, as on GitHub Pages
node scripts/screenshots.mjs [route] --slice   # screenshots in .review/ (light, dark, more contrast, narrow, print,
                                               # light and dark contrast themes)
node scripts/screenshots.mjs [route] --pdf     # also real A4 PDFs and their pages as images:
                                               # only they show page breaks
(cd ../incl-vue && npx vitest run --configLoader native)   # tests of the library of Vue components
                                         # against our pages and CSS (D-083); without the right to write
                                         # in that folder it changes nothing there
node scripts/pointing-words.mjs [page]   # changed sentences with „er“, „sie“, „darauf“ … and the one
                                         # before each, to be read after every edit of a German text
node scripts/slides/draw.mjs             # draws the slides of the manual into docs/public/slides/ (D-091);
                                         # their sizes and places stand in scripts/slides/layouts.mjs
node scripts/slides/room-plan.mjs        # draws the plan of a room into the page „Vorträge“
node scripts/website-sitemap.mjs         # lists the published pages of the manual in the sitemap of
                                         # ../website (D-039, see "Git"); needs all of them online
```

## CSS conventions

- Tailwind CSS v4 (latest), configured CSS-first: `@theme`, `@utility`, `@custom-variant`, `@reference`. No `tailwind.config.js`. Follow the official documentation of the installed version, not memory.
- Markup uses only **domain, business and semantic class names** that say what an element is (`membership-banner`, `key-figure`, `quotation`), never what it looks like (`blue-bar`) and never Tailwind utilities.
- Semantic classes apply Tailwind utilities with `@apply`. Raw values (colors, sizes) come from tokens only; never write a hex value or magic number outside `tokens/`.
- Colors are used through **color roles** (`--color-text`, `--color-background`, `--color-link`, …) that follow light mode, dark mode (`dark:`, screens only) and print (`print:`). Dark mode follows the setting of the device, or `data-dbf-color-scheme="light"` or `"dark"` on the root element, which a switch of the page sets (D-064); contrast themes decide alone. For people who have asked their device for more contrast the roles get stronger by themselves (D-088): a component writes `more-contrast:` only for what goes beyond colors, such as the width of a line. This variant also holds on paper and in contrast themes; what is for screens alone stands in `@media screen`. With more contrast a frame at rest is so strong that the color of a pointer hardly differs from it: there it also doubles its width under a pointer (proposed) – inward, or outward around a checkbox, a radio button and a switch, whose marks stand close inside. What shows a color beside its name or its values, or compares two sets, keeps its contrast with `roles-light-standard-contrast` and its three siblings; the swatches of the page „Design-Tokens“ alone show the colors that the reader has, and the page says so. Styles and scripts of a page never ask for `prefers-color-scheme` themselves, or they miss that choice: they take the color roles or `dark:`. `dark:` adds a selector on the root: write `dark:before:…`, never `before:dark:…`, and only roles in rules for `::before` and `::after`. A surface with a background of its own sets every role that content on it can use, also those of what is not available. A role that two meanings share splits as soon as one of them changes.
- Every class works in light mode, dark mode, both with more contrast, print, forced colors, at 320 CSS px and at 200 % text size. On paper nothing scrolls: print is checked at the printable widths of A4 (718 and 642 CSS px); code wraps there as on screens (D-065). Figures and table rows do not break across pages, headings stay with their text, a sentence before a list or a table stays with it, and no last row of a table stands alone on a page.
- Light and dark mode differ in color only, never in the shape or position of an element.
- Widths at which a component changes its layout are tokens (`container.*`) and reach container queries through Tailwind's container variants (`@variant @cards-two`, `@variant @max-narrow`, named: `@variant @max-narrowest/code-sample`): a query cannot read a custom property, so the token build writes their values into the theme, never `@container (width >= 38rem)` by hand. The same goes for a narrow window (`max-narrow:`, below 20 rem, from the token `container.narrow`): a phone at 200 % text or 200 % zoom, narrower than many German words. There words wider than their line break in every layout (`overflow-wrap: anywhere`, in the base styles; tables keep their columns and scroll), what never wraps elsewhere may wrap, such as short code and the details of a file, and what stands before a word moves above it: the stripe of a kicker always, the symbol of a notice where both do not fit on one line.
- Spacing and type sizes in rem; no text smaller than 1rem on screen, except legal footnotes (0.9375rem, never interactive, D-047). Running text keeps the reading measure (about 70 characters) in every container.
- Use logical properties (`ps-*`, `inset-s-*`, `rounded-e-*`, `border-s-*`), never left/right. A rule that depends on the reading direction selects the `dir` attribute, never `:dir()`: the build rewrites it into a list of languages.
- Surfaces override every color role they change; ornaments use the roles `ornament`, `ornament-text`, never primitive colors with `dark:` overrides. A stripe or bar of the brand drawn as a background applies `ornament-fill`, so that it prints and shows in contrast themes instead of leaving a gap. An area that keeps one mode applies the generated utility `roles-light` or `roles-dark` on screens.
- Motifs never lie behind text or controls: the emphasis band ends its content before the ring. Check a motif against the real content, not against an assumed width.
- The focus indicator is defined once, in the base styles, in two forms: the ring of D-021 for every element, and for links in running text the same ring at the size of text (`focus-ring-in-text`, through the variant `in-running-text`; D-077, which replaces the fill of D-073 on websites; Compose keeps that fill): narrow enough for a word space, with a strong line below the words. Shadows draw it, because the text after a link is painted over its shadows but under its outline; in text from right to left Chrome and Safari paint that text first, so only the lines above and below the link remain there. It sets nothing that takes part in the layout of a line – padding that a negative margin takes back moves words in Firefox –, so every line is drawn twice, the second time beyond the room for a punctuation mark, and the link takes the color of its surface. CSS cannot see what follows a link: the program that renders a text writes it into `data-followed-by` (`space` or `punctuation`), in the manual `config.ts`, never an author by hand; without it the ring leaves the room and is thinner at the end. In contrast themes the ring draws the system colors itself, since the outline of D-067 would hide the punctuation. Where a link wraps, the ring stays open: `box-decoration-break: clone` switches off `text-wrap: pretty` in Safari, and the paragraph could wrap anew. Never set the link behind its text with `z-index`: where its block holds another block, the pointer no longer reaches it. The ring covers a character right before a link, so a word stands between: „(siehe [Link])“, never „([Link])“. Browsers scroll to the box of an element, not to its ring: `:focus-visible` carries a scroll margin of 0.5 rem, and a box that clips its content leaves as much room inside. Components never remove or restyle either form. It shows on screens only: on paper no element shows a focus or another state, such as a card under a pointer; demonstrations of a state apply its utilities themselves.
- Symbols come only from the manifest `icons/icons.json`, named by meaning: `<span class="icon icon-download" aria-hidden="true"></span>` next to a word. Never paste an SVG or a glyph from a library into markup or CSS (D-048). Every mask of a symbol has a second, empty layer (`linear-gradient(transparent, transparent)`), which the build writes: with one layer Safari leaves thin lines at the edges of a symbol behind words, and with `none` in its place Firefox drops the symbol.
- Figures: cells of number columns get `.numeric` (tabular, aligned at the end); codes, IBANs and membership numbers get `.identifier`. Running text and word columns keep proportional figures, because Inter's tabular figures also widen the hyphen and the colon.
- Code samples sit on the role `surface-code`, never on a primitive gray, and stand on the page background only – never in a band, a notice or an area with roles of its own, because no surface sets the roles of code. They are highlighted as people know it from their editor (D-079), with roles of their own, never with the colors of a ready-made theme: `code-keyword` for the words of a language, `code-name` for elements, types and functions, `code-attribute` for attributes, properties and parameters, `code-value` for texts and numbers, `text-muted` for comments and `text` for the rest. The names that the design system brings – its classes, components, tokens and packages – take `code-own-name` in semibold, on paper and in contrast themes semibold alone. A word of one kind has one color in every language; where a grammar misses it, `docs/.vitepress/code-colors.ts` corrects it, which reads the classes from the CSS package, so that a new class stands out by itself – in a script inside a selector, or as a text of its own if its name has a hyphen. The colors order the code and carry nothing that it does not say. Neither yellow, which never carries text on light surfaces, nor amber, which belongs to warnings, colors code. A sample that quotes a rule of the CSS package is checked against the package (`tests/unit/samples.spec.ts`). Code wraps at every width and never scrolls (D-065): a line that does not fit continues two steps of indentation further in than its code, with a hairline one step before its further rows in the role `border-control` (at least 3 : 1, because in code indented by two spaces it alone tells them from the next level) – so no block is a region or a tab stop, and a wrap adds no line break to what is copied. The build writes each line's indentation into `--dbf-code-indent` and joins it to the line's whole first word, across the tokens of the highlighter, in an element that does not break between them, so that no row holds indentation alone and no word is split for screen readers; inside its tokens the word breaks where any word breaks, after a hyphen, and between letters only where it is longer than a row. The build also keeps arrows (`->`), the delimiters of HTML comments and the prefixes of custom properties whole, since browsers break after their hyphens; the padding of the line draws the indentation, and its spaces stay in the text without width, so that copying keeps them and the reader's text spacing cannot widen them. A step is a character, a 25th of a sample narrower than 25 characters, as on a phone at 200 % text, and in a deep line at most what keeps its continuations within half the sample. Every button „Code kopieren“ is named by its words and then the language and the section of its sample (`aria-labelledby`), with an ordinal word where a language repeats in a section, because lists of buttons in screen readers show names, not descriptions. A selection inside one sample copies as plain text, also in its formatted form (`code-copy.ts`).
- Data tables that list records give every cell its column name in `data-label` and every element its table role; they stack below 36 rem. Their column heads hold no link: where the rows stack, browsers hide the heads, and the focus would go to a link that nobody sees. Only matrices scroll (in the manual's Markdown: `{.table-matrix}` after a blank line below the table): a matrix compares short values of one kind along both axes; a table with sentences or mixed values lists records, however many columns it has. A table region is a named tab stop only while it scrolls.
- Links to files use `.file-link`: what the file holds, then format and size in `.file-link-details` (KB and MB, D-053); one file per list item. A file on another website also gets `.link-external`, whose symbol replaces the download symbol, as it replaces the arrow of a call to action: one symbol per link. The one exception is a link into a protected area (`.link-protected`, D-070): it shows a lock and ends with the hidden text „(Anmeldung nötig)“; on another website it shows „Externer Link“ and then the lock, drawn as two layers of one mask from the custom properties `--dbf-icon-<name>`, and its hidden text reads „(externer Link, Anmeldung nötig)“; on a file the lock replaces the download symbol. Pages for people who are signed in leave the lock out. Write no space or line break before `</a>` of an external link, or its symbol may wrap alone, and no no-break space between its last words, except the narrow one between number and unit in `.file-link-details`: joined, they and the symbol can be wider than a line on a phone at 200 % text, and the punctuation after the link then starts a line. The symbol of such a link is an inline box around a word joiner whose alternative text is empty (`content: '\2060' / ''`, after a plain `content: ''` for browsers that cannot read the alternative text), never an empty box: browsers leave an empty box out when they break lines, and the symbol hangs over the end of a line where the words alone just fit. Links with one name lead to one target (2.4.9), whatever their case, the chapter navigation included: a link to a section names the section („Schnittstelle des Toggle Buttons in SwiftUI“), never only the page. Links that stand alone, one per list item, go into a `.link-list`, where each is a target of 44 × 44 CSS px (2.5.5) with 8 px to the next; in the manual's Markdown the build gives the class to every bullet list whose items are each one link. In a list that mixes links and text, every item says more than its link. Links in running text and in link lists are always underlined (the tokens `link.underline*` through the utility `link-underline`), never by color alone. Visited, they take the role `link-visited`, a washed-out twin of the link color at its lightness (D-066); navigation, calls to action, buttons and the titles of cards keep no visited state, and the emphasis surface keeps its links white. Rules for `:visited` change colors only. A link in an example leads to a real target that its text names; a focus demo stands in an `inert` stage.
- Forms (`.form`, `.field`) stand on the page background only, with at least 1.25 rem of room at their start for the bar of an error: never on a band, in a notice or in a container that clips its overflow. Only there does the color of errors reach 7 : 1; the error message of a field is the only text in a status color. A notice about the whole form, such as a lost connection, is as wide as the fields, and the empty region that waits for it (`role="status"` or `"alert"`, a child of `.form`) takes no room (proposed, D-081): it takes back the gap beside it with a negative margin and never leaves the flow, or Chrome and Edge lose the place of the page as it fills. A notice that appears after an action of the reader comes into view by itself, on every website and in every app, and one that appears on its own never moves the page (decided, D-081). The page of the Notice says how (proposed) and prints the script for websites without Vue: first to the button or field with which people started the action, then to the notice, at once, and to the beginning of a notice higher than the window. The script remembers the button at the click, never by the focus alone, because Safari on a Mac and on an iPhone gives a button that people click or tap no focus. It leaves the page alone when people have typed, scrolled or moved the focus since; zooming and every other key, such as those that stop a screen reader or start a magnifier, are no such thing. With a new attempt the notice closes, also one that has appeared on its own, and if that fails too, it opens anew with a title that counts the attempts; a notice whose own button starts the attempt stays open until it has succeeded, then the focus goes back first, unless people have moved it out of the notice. The function `returnFocus()` of the script does that, never the page by itself: the script would take a focus in a field that it does not know for people who have gone on, and leave the next notice out of view. In Vue `DbfNotice` does all this, and `unprompted` marks a notice that appears on its own. In a dialog the region stands inside the dialog; a page with a bar that sticks keeps room for it (`scroll-padding` on `<html>`). Required fields get `aria-required="true"` and the form `novalidate`. No field lets the browser check it – never `required`, `type="email"`, `type="url"`, `type="number"`, `pattern` or `minlength`; `inputmode` chooses the keyboard – and an input reports `aria-invalid="false"` until a check finds an error: browsers would otherwise announce fields as invalid before anyone has made a mistake, Firefox whatever `aria-invalid` says. A section of a longer form is a `<fieldset class="form-section">` with its heading in the `<legend>`. A group of checkboxes or radio buttons is a `<fieldset class="field-group">` whose `<legend>` asks the question; two to four short answers may stand in it as a segmented button (a `<div class="segmented-button">`), several short ones as toggle buttons in `.actions` (D-074, D-078); a group of radio buttons carries `role="radiogroup"`, so that it can say that it is required and invalid. NVDA does not read the description of a group when the focus moves to a checkbox: a group of checkboxes names only its hint, after an error every checkbox carries `aria-invalid="true"` with the message first in its own description, and a single checkbox carries hint and message itself. A possibility that is not available cannot take the focus, so the description of its group names its hint too. Nothing is pre-selected in a question.
- Disabled and read-only states (D-071): read-only looks like text – a text field with `readonly` loses frame and surface, keeps the full contrast of its value and the focus; checkboxes and radio buttons have no read-only state, a fixed answer is shown as text. Disabled is only for what is unavailable for now: form controls take `disabled` (never `aria-disabled`, with which a field still accepts typing), buttons take `aria-disabled="true"` and stay focusable; both take the roles `surface-disabled`, `border-disabled` and `text-disabled`, `GrayText` in contrast themes, and never change under a pointer. With more contrast their words stay as they are and their frame stays weaker than a line, or they would look available; on the emphasis surface they have no fill (both proposed, D-088). A checked checkbox keeps its fill instead, in gray (`selected-disabled`, its check mark in `on-selected-disabled`), like a toggle button that is on (D-078); on paper and in contrast themes, where no checkbox has a fill, its gray check mark remains. Every disabled or read-only control says why, in its hint or with `aria-describedby`, and carries neither `aria-required` nor `aria-invalid`. A possibility that never exists is left out, not disabled. A system color that a state takes in contrast themes, such as `GrayText`, stands in one `@media (forced-colors: active)` block at the end of the layer, after every rule that sets a role for that state: a role color set later wins, and the browser replaces it with its own text color. The frame of a native control – input, text area, checkbox, radio button – is written out there with system colors too, at rest (`CanvasText`), under a pointer and with the focus (`Highlight`): Chromium would choose the same colors itself, but does not always take them back, and a control that people have left would keep the frame of the focus. Pictures show that, computed colors do not.
- Text areas (D-081, proposed, as are the next three bullets wherever they do not name a decision): a `<textarea class="field-input">` for several lines, as wide as the reading measure and as high as its `rows`; it grows with its text (`field-sizing`), so that nobody scrolls inside it; a browser that cannot read `rows` in CSS shows at least five lines. A limit only for a reason, named in the hint and in `data-limit`; never `maxlength`, which drops what people type or paste without a word. `.field-count` below the field says how many characters are left, or how many are too many, in semibold and never in the color of errors; the error message names the limit, never the number of characters too many, which is wrong as soon as people begin to shorten. A script counts, a line break or an emoji as one; the visible count is hidden from screen readers, which hear it from a `role="status"` once people pause for at least three seconds: its `aria-live` is `off` until the focus is in the field and again when it leaves, or the count would be heard in the next one, and the script looks at the text every second, because programs for speech input change it without an event. It writes the region only when its words differ, because Firefox and Safari take the same words for a change; a text that is too long already when somebody comes to it is announced after the first pause. Without JavaScript no count shows. On paper a text area is as high as its text, also after somebody has dragged it lower.
- Dropdowns: a native `<select class="field-dropdown-control">` inside a `<div class="field-dropdown">`, which draws the symbol, for one answer out of more than six and not many more than 15 – never a menu of pages (D-028). A choice alone never opens, sends or changes anything: what it sets applies with a button beside it (`.field-with-action`), only in apps at once. In a question the first `<option value="">` says „Bitte wählen“, is no answer, never looks chosen and stays blank on paper; a setting always has a value and no such row. No `<optgroup>`; no `size`, which opens the list for good: `data-size` holds the length of the longest possibility and 5 more, 3 for the symbol and 2 for the letter spacing of 1.4.12, because Firefox cuts off what does not fit; browsers that cannot read the number get the width of the longest possibility and 3 em more. The page draws the open list (decided, D-081), but only where a mouse points and the browser knows both `appearance: base-select` and a typed `attr()`, asked in one `@supports`: Safari 27.0 to 27.2 know the first alone, and the field would change its width with every choice. Everywhere else the list of the system opens. Its possibilities are targets of 44 px, 8 px apart, on `surface-raised`. The list opens below the field while five possibilities fit there, or all of a shorter list, so that question, hint and message stay in view, else above it, and over it where neither side holds five (`@position-try`, which knows no `anchor()` in Safari); `position-try-order: normal` stands there in words, because browsers preset the side with more room. A list higher than its room ends in the middle of a possibility, wherever people scroll it: it snaps to its possibilities (`scroll-snap-type`), which give up the scroll margin of the focus. Browsers scroll a field that the Tab key reaches only just into the window, so the field carries a scroll margin as high as five possibilities, where the window also holds its question. In a list that the page draws, browsers let the Tab key drop the marked possibility, which it takes in the lists that they bring along: a script gives that back. In the rules of `::picker(select)` every declaration is plain: a utility that reads a `--tw-*` property (`shadow-*`, a border without `border-solid`) loses its value in Safari when the list opens above its field. `::checkmark` gets its `line-height` and its `box-sizing` in words, because Safari gives it a type of its own and the reset does not reach it. The picture of an open list in the manual applies the utilities of the real one (`option-list`, `option-item`, `option-chosen`, `option-mark`), and so do the pictures of a narrow window (`dropdown-narrow`, `switch-narrow`); a test compares each with the real thing.
- Error Summary: a `.notice.notice-error.error-summary` with `tabindex="-1"` at the top of a form that was sent with errors, also with a single one. It takes the focus (D-068): by `autofocus` where the server returns the page, which works without JavaScript too; where a script inserts it, by `focus({ preventScroll: true })` and then `scrollIntoView()`, because `focus()` alone leaves it out of sight in Safari 27. Heading and list stand in a `<div role="alert">` inside, because JAWS read only the heading when the role stood on the element with the focus. One link for each error, in the order of the fields and in the words of the message there, without „Fehler:“; it leads to the input, in a group to the first possibility that is available. A script scrolls the whole field into view, from its label on, or the input where the window is too low for both – of a text area higher than the window its beginning –, and shows the focus (`focusVisible`); it reads the `id` with `decodeURIComponent()`, because an umlaut in it is encoded in the address, and leads past a possibility that has become unavailable. The form names its `action`, without a `#`: browsers ignore `autofocus` when the address leads to a section, and a form without `action` keeps the one of the page. In a window narrower than 20 rem the title takes the size of the text and the links lose their bullets, so that long words stay whole; the list therefore carries `role="list"`. The title of the page begins with „Fehler:“ then.
- Switches: a `<label class="switch">` around `<input class="switch-control" type="checkbox" role="switch">`, only for a setting that applies at once and stays, in a list of settings. The settings of a page all apply at once, or all with a button; then, where a page has to work without JavaScript, and where a click by accident would already do harm, checkboxes stand in their place. „On“ shows in two ways (decided, D-081): the track filled in the blue of the buttons and the knob at its end. The fill stays on paper and takes `Highlight` in contrast themes. `.switch-with-check-mark` (a variant, decided) adds a check mark in the room that the knob leaves, for all switches of a page or for none: for people who rarely use apps, for a switch that stands alone and where a mistake has consequences. People who have asked their device for more contrast always see it, also where the page leaves it out (`more-contrast:switch-check-mark`; decided, D-081). No word „an“ or „aus“ stands beside a switch, and its label has neither a verb nor a negation. On websites the switch stands before its words (decided, D-081), above them in a window narrower than 20 rem. `.switches-at-end` on the `.field-choices` puts all switches of a list at the end of their rows instead, which is possible but second choice (decided), where a reason asks for it, such as an app with the same settings, and only beside short words: all rows are as wide as the longest, so that the switches stand one below the other right behind the longest words. At the edge of a wide row people who enlarge the screen see a switch without its words, because browsers bring what has the focus into the middle of the view; a scroll margin before the switch brings the words along. A row is at most as wide as a large phone (`text.measure.setting`), longer words wrap, and the whole row is the target. In apps the switch always stands at the end of the row. It answers Enter through the script of the toggle buttons. When a setting cannot be saved, it goes back, and a notice says what holds now, right below its switch, or below the hint of the switch, 8 px from it and 24 px from the next: there the switch stays under the pointer. The script of the Notice brings it into view, or nobody sees it below a switch at the edge of the window. After „Zurück“ and after a reload the page asks for the settings again. Every switch has a `<div role="alert">` of its own there, empty when the page loads and without room until then. In contrast themes the frame of a switch grows to twice its width under a pointer, outward.
- One check mark, `check-mark` in `choice.css`, says „on“ or „chosen“ in every control: checkbox, toggle button, segment, open list and, where its author wants it, switch (decided, D-081). It has round ends and a line an eighth of the control thick; its one drawing is `icons/own/check-mark.svg`, listed under `marks` in the manifest, so that no class for markup exists. One border as high as a box as large as the control draws it, clipped to the outline that the build computes from the drawing (`check-mark-shape`): a border prints, takes the system colors of contrast themes and needs no permission of a security policy for images, and one instead of four leaves no hole in the middle where browsers round it down to whole pixels; on paper and in contrast themes the mark alone says that a checkbox is checked. Its color is a `border-color`, never a background. Never a second one beside it, and no symbol of the manifest in its place. Its size holds its borders (`box-sizing: border-box`), in words, because the reset does not reach every pseudo-element.
- Names that hold for a whole page carry the prefix `dbf`: custom properties (`--dbf-check-mark`) and attributes on the root element (`data-dbf-color-scheme`). An attribute on an element inside the page that the package reads there needs none (`data-size`, `data-limit`, `data-label`, `data-followed-by`, `data-has-room`, `data-has-script`, `data-words`; proposed, D-081).
- What unfolds (D-084, proposed, as are the next two bullets wherever they do not name a decision) is a native `<details>` with one sign, `disclosure-sign`: „Aufklappen“, and „Zuklappen“ while it is open (`icon-expand`, `icon-collapse`), on the `::after` of the `<summary>`, right behind the last word (decided), because people who enlarge the screen do not see the end of a wide row; no space before `</summary>`, or the sign wraps alone. In an accordion its author may set the signs at the end of the rows instead (`.accordion-icons-at-end`, a variant, decided), where an app shows the same content or in a narrow column, and then in every accordion of a website; in an accordion narrower than 18 rem (`container.accordion-icons`), however wide the window is, they stand behind the words there too. The `<summary>` is a block, never `inline-block`, with which VoiceOver on an iPhone does not say whether the area is open, and never gets a `role`. Its title holds no link and no control and is never underlined, because an underline promises a page; under a pointer it takes a tint, in contrast themes, which draw none, a frame in `Highlight`; only „Menü“, which has a frame of its own, takes no tint and doubles that frame inward (`navigation-menu-pointer`). Only the title opens and closes; nothing slides, and nothing is remembered. A link to a closed area needs the `id` on the area, never on the title or the `<details>`, or the browser leaves it closed. A disclosure (`.disclosure`, `.disclosure-title`, `.disclosure-content`) holds what only some people need, never costs, deadlines, warnings, errors or what somebody has to know for a field; it stands on the page, on both bands and in a notice, not in a card. Several of them stand in an `.accordion`: rows of 52 px that are targets over their whole width, each title a heading one level below the heading that stands above every accordion, because JAWS and TalkBack leave out headings in a `<summary>`. An accordion stands on the page and on both bands, neither in a card nor in a notice. Google's guide advises against headings there; the page says so and gives our reasons. At most one area is open (decided): every `<details>` of an accordion carries the same `name`, which no other accordion of the page has. The title that somebody has clicked can leave the window when an area above it closes, so a script holds it in its place, which CSS cannot. It scrolls whatever scrolls around the title – a dialog, a column or the page –, from the inside out, and takes back what does not move the title, or the page behind a dialog would jump. Without `name` several areas may be open, a variant (decided) for areas that people compare or of which many need more than one. Paper shows every area, also a closed one.
- Navigation (`.navigation`, D-028, details in D-084): links in a `.navigation-list` inside a `<nav>` with a name of its own that does not say „Navigation“. The current entry has two signs, a bar and semibold words – the bar below the words in a `.navigation-row`, where people know it from other websites (decided; it is thicker and wider than the underline of a link, grows with the text like that one and lies further from the words), and at their start in a column, where it hangs into the margin, which needs 1.25 rem for it and the focus ring. Entries are not underlined, except in a row of small text (`.navigation-secondary`), such as the footer, where only the current one shows its two signs instead. Up to four areas always stay in view, the last of which may be a call to action; more stand in a `<details class="navigation-menu">` with the title „Menü“ and the sign of a disclosure, which folds while the row is narrower than 40 rem (`container.navigation-row`), pushes the page down and is closed only by its title. It is closed in the HTML, CSS alone shows its entries where they have room, and a script adds `open` there, because Safari tells screen readers otherwise that the menu is closed and programs that check a page take the entries for hidden, with `data-has-room`, by which CSS folds them at once when the room is gone; a navigation that holds the focus stays open then. A row is a container: in a flex row, such as beside a logo, it takes the rest of the line (`grow basis-48`, with a call to action `basis-80`), or a line of its own. A column has two levels at most; its groups (`.navigation-group`) open with a click, their titles are semibold, and a title opens its group or is a link, never both; a section with a page of its own is the first entry of its group, under a name that no other group has; the group with the current page is open at first, and while it is closed, its title carries the bar and `aria-current="true"`. A column stays in view beside the text only if it scrolls by itself: a page gives its `<nav>` the utility `navigation-beside`, which also holds the room for the bar and the focus ring, because a box that scrolls clips both. At the top of a page such a column begins below the header and reaches below the window, so its last entries could not scroll into view: a script measures by how much, writes it into `--dbf-list-room`, and the utility adds that room at the end. The script also shows an entry with the focus as a whole, which Firefox cuts off (`scrollIntoView({ block: 'nearest' })`), but only after a key (`:focus-visible`): a mouse gives an entry the focus as its button goes down, and an entry that moves then loses the click. After a page change without a reload the menu closes and the focus goes to the `<h1>`; „Zurück“ leads to the place, the menu and the link that people had left. In apps every area carries a symbol from our set, because areas are our own meanings (D-048). The skip link (`.skip-link`) is the first link of every page. Paper leaves all of it out.
- Breadcrumbs (`.breadcrumbs` with an `<ol class="breadcrumbs-list">`, D-084; the name is decided) show the place of a page in a website with at least three levels, not the pages that somebody has visited: before `<main>`, named „Du bist hier“, from „Startseite“ to the current page, which is text with `aria-current="page"`. The symbol „Weiter“ stands between the steps and before the current page, so that a line that wraps begins with it; in a window narrower than 20 rem every step has a line of its own, with the symbol in the margin before it, for which breadcrumbs need 1.25 rem at their start, and nothing is shortened.
- Tabs (`.tabs`, D-090, proposed except for their look, as is the next bullet) show one of two to four sections of a page of which most people need only one, such as the same instructions for different devices – never costs, deadlines, warnings or questions of a form. In the HTML a `<ul class="tabs-list" role="list">`, named by `aria-label`, holds one link for each section (`<a class="tab">`), and the sections (`<section class="tab-panel" id="…">`) follow it, each with a heading that is clear without the name. People get exactly that without JavaScript and where the names have no room beside each other, 9 rem each (`container.tabs-two`, `tabs-three`, `tabs-four`): links with bullets above all sections, never a row that scrolls to the side. Where they have it, and only where scripts run (`@media (scripting: enabled)`), CSS draws the names as index cards (`tabs-as-cards`) and shows one section from the first paint on, the first, or the one to which the address leads as soon as the browser knows it (Firefox at once, Chrome and Safari when all deferred scripts of the page are there), and marks its name (`tabs-before-script`, applied in three places only, because its selectors multiply with every place). The number of names stands in `:where()`: a count such as `:has(> :nth-child(3))` adds weight to a selector, and the rules for two or three names gave a closed section its frame and its room back. The script of the page adds roles, keys and the address, which it replaces instead of adding a place to the history – while a key is held only at its end, because Safari refuses more than 100 changes in ten seconds –; it reads in `--dbf-tabs` what CSS shows and takes the roles back where the names are links. The section of the address it finds by comparing `location.hash` with the ids, never by `:target`, which Safari often knows only after the script has run. It says with `data-has-script` on `.tabs` that it runs: from then on CSS alone hides no section, because in the moment in which a narrow column gets wide Chrome and Edge would take the focus from a link inside it. When the column changes its width, the paragraph that somebody reads stays in the window, and its section is the open one: the script notes what stands at the top of the window after every scroll, focus and choice and whenever something above the Tabs changes its height, and puts it back as the script of the Accordion does, in a dialog too. A choice counts only until people scroll back up or something above the Tabs unfolds: whoever reads there after a choice would be taken down to the chosen section otherwise. A focus that would stay behind goes to the section, which is a `group` named by its link while the names are links. Whoever has passed the last paragraph of a section keeps their place too: the script holds the end of the Tabs while it is in the window, because browsers would hold the section, whose end moves. Further down they hold the text themselves, except for Safari while the window changes its width, where every page loses the place; for browsers that hold nothing the script takes back what the sections have moved. Only the open section has a role, a name and `tabindex="0"`: with `hidden="until-found"` a closed one keeps its box, so the Tab key would stop there and screen readers would meet empty regions. `hidden` is written as an attribute (`setAttribute()`, in Vue `:hidden.attr`), never as a property, which older browsers turn into `hidden=""`: Tailwind hides that with `!important`, and paper would lose the section. `data-words` repeats the words of a name, so that CSS keeps the room that they take in semibold. The names stand in a grid (`grid-auto-columns: minmax(0, max-content)`), where the longest give way first; in a flex row all shrink alike, and „Mac“ breaks between its letters. The chosen name, and whatever has the focus, stands above its neighbors (`z-1`, `z-2`), or a piece of the focus ring is missing. The names that are not chosen have a quiet frame in `border`, with more contrast in `border-control`. The chosen one is open to its section, because the color of the page covers the line between them; it reaches 0.25 rem below that line, since browsers round lines to whole pixels of the screen, and with the focus it ends at the card, or it would lie over the ring (`tab-card-in-ring`). Tabs stand on the page background only, because the chosen name takes its color, 1.5 rem below a heading and as wide as the text at most.
- Pagination (`.pagination`, D-090) leads through a long list: a `<nav>` named after what its pages hold, with „Vorige Seite“, the numbers in a `<ul class="pagination-list">` and „Nächste Seite“, in this order also where they stand one below the other (narrower than `container.pagination-row`), and as wide as the text at most. Each number begins with a hidden „Seite“; the current one is a link too, with `aria-current="page"` and the two signs of a navigation, because people who go through the links with a screen reader learn there where they are. A number with the focus stands above its neighbors (`z-1`), or „…“ cuts into its ring in contrast themes. The first, the last, the current page and the two beside it show, and „…“ (`.pagination-gap`, `aria-hidden`) stands for at least two pages; it takes the room that is left, so that it stays clear of the ring of its neighbors, and gives way first on a phone. The first page has no „Vorige Seite“, the last no „Nächste Seite“: what leads nowhere is missing, never gray. No list loads more entries by itself.
- Every look under a pointer stands in `@media (hover: hover)`: browsers keep `:hover` on what somebody has tapped last, so on a touchscreen a button would stay darker and a card keep its frame until people tap something else (`tests/unit/selectors.spec.ts` reads every rule, `tests/e2e/tap.e2e.spec.ts` taps).
- Every list of a component carries a class of its own (`.navigation-list`, `.breadcrumbs-list`, `.tabs-list`, `.pagination-list`): the rules for lists in running text (`.prose`) are stronger than a selector for a child, such as `.breadcrumbs > ol`.
- Cards (`.card-list`, D-072) stand on the page background only, two to six of one variant in a `<ul role="list">` (Safari drops a list without bullets from the accessibility tree otherwise), each with a title one level below the heading above the list. Cards stand 1.5 rem apart and each casts a quiet shadow; emphasis cards may instead join into one surface (`.card-list-joined`) with seams of 0.25 rem, on the principle of the ring's segments, and no shadow, and stay one block divided by lines on paper and in contrast themes – the author chooses. Only emphasis cards join. An emphasis card (`.card-emphasis`, „betonte Card“, navy) is never a link as a whole. A plain card (`.card-raised`, „schlichte Card“, on the surface of the page) informs, or it leads as a whole to another page: then it holds exactly one link, in its title, whose pseudo-element reaches over the card, and no other link or control; on one page, all plain cards lead to another page or none does (the tests check each list). The shadow says nothing about a target: the underlined title marks the link. Frame and shadow stay quiet (the association, 2026-12-19): a crisp offset in the role `shadow`, a step closer to the page than the frame in `border`, never blurred, never a glow, never stronger than the title, and in dark mode a lighter edge that the page names as such; an emphasis card casts it in `emphasis-shadow`, in dark mode an edge in its own hue. Under a pointer, while pressed and with the focus, a card with a link deepens its shadow and its frame takes the color of links, 2 px wide while pressed and with the focus, so that the card with the focus stays the stronger one; states show on screens only. With more contrast every card has a frame in the color that lines have on the page then (`border`, D-088), which the list hands down to emphasis cards in dark mode; in light mode an emphasis card's frame takes its own surface, whose edge stands out by 14.2 : 1 then, and a gray frame would blur it; the frame of a card with a link grows to 2 px under a pointer too (`more-contrast:`), because the color of links differs from the darker frame by only about 2 : 1. Contrast themes and paper show a frame around every card and no shadow, and in contrast themes the frame of a card with a link takes `Highlight`, 2 px wide under a pointer, while pressed and with the focus: a new hue alone differs by as little as 1.4 : 1. Beside a logo with effects no card casts a shadow (D-044).
- Toggle buttons and segmented buttons (D-074 and D-078; of D-078 the gray fill and the switch for light and dark mode are decided, items 2 to 9 are still proposed, also where a sentence here does not say so) are inputs drawn as buttons: a `<label class="toggle-button">` around `<input class="toggle-button-control" type="checkbox">` for on and off; for alternatives two to four `<label class="segment">` around `<input class="segment-control" type="radio">` in a `<fieldset class="segmented-button" role="radiogroup">`, in a form in a `<div class="segmented-button">` inside the `.field-group` that asks the question; never `aria-pressed`. The input lies invisible over the whole button, frame included, with `z-1`, because the mask of a symbol makes a layer of its own that would catch the pointer; nothing that is not the target goes inside the label, such as the sign with the name of a symbol. „On“ fills the button in the roles `selected`, `on-selected` and `selected-hover` – on screens the blue of the buttons, `action` – right inside its frame, which stays as it is, so that the focus ring never touches the fill; paper keeps the fill. A symbol stays when the button is on. Words without a symbol show the check mark of a checkbox (`check-mark`, as large as `control.choice`) with the room of a symbol: in the middle of a box of 1 rem, 1 rem from the frame and 0.5 rem before the words. Off, half of that box and gap goes to either side of the words (1.75 rem of padding), so that the width stays. The mark shows by default; the author of the page leaves it out with `.toggle-button-without-check-mark`, or `.segmented-button-without-check-mark` on a segmented button, and lets the fill alone say „on“ – for all buttons without a symbol on a page or for none. Not available, one that is off takes the gray of a disabled field, and one that is on keeps its fill in gray (`selected-disabled`, `on-selected-disabled`), so that every button, with or without a mark, still shows what was chosen (D-078). What says why a toggle button, or any button in `.actions`, is not available is a `<p>` without a role in that row. It stands 8 px below the whole row, in the color of hints and on a line of its own, and names what is not available, because between two buttons nobody sees to which it belongs; with different reasons each hint begins with the words of its button, and it holds no link. In a row of toggle buttons narrower than `container.narrowest` it stands right below its button. In the HTML it follows its button, or stands once at the end of `.actions` for several, and the CSS moves it. Right below a segmented button, in a form or not, the paragraph after a segment that is not available looks the same (`.segmented-button:has(:disabled) + p`), and so does a region with `role="status"`. Paper leaves all of them out where it leaves out their buttons (all proposed). Under a pointer a button that answers takes a frame in the text color, an `::after` over the divider that a segment shares, twice as wide as its own and growing inward, because the text color differs from the frame of controls by less than 3 : 1, and one that is off a tint of the text color (`tint.hover`), never one that resembles the fill: the tint alone would equal the surface of a button that is not available. While arrow keys move the focus in a segmented button, its segments repaint after `motion.duration.moderate`, so that segments that a held key passes never flash (2.3.1). Contrast themes would switch colors at once and flash them, so every toggle button and segment takes `forced-color-adjust: none` and draws the system colors itself, on and off, in the `@media (forced-colors: active)` block at the end – one that is on in `Highlight` and `HighlightText`, not available in `GrayText` and `Canvas`, the frame under a pointer in `Highlight` and twice as wide, on a toggle button that is on in `CanvasText` with a line in `HighlightText` inside it, where `Highlight` would melt into the fill, and beside a segment that is on with that line inside the fill of that segment along their divider (an inset shadow, turned by `--dbf-reading-direction`). Segments touch and share one divider – overlapping frames shrink the targets –, and while a later segment has the keyboard focus its input covers that divider too, or the ring would lie on the fill there, so every segment but the last is at least as wide as a target and the divider, as high when stacked, and keeps 44 px; the divider after a segment that is not available keeps the frame of controls. All segments of a segmented button are built alike: words, a symbol and words, or only symbols, which need an exception to D-048 as in the header (proposed). A segmented button with words stands on a line of its own, never in `.actions`: it is a container and stacks its segments below 10 rem a segment (`container.segments-*`), which holds „Mittwoch“ with the room of its check mark, also with text spacing, with a symbol below 10.5 rem (`container.segments-symbol-*`), and leaves the symbols out below `container.narrowest`; a stacked segment starts its words after the room of the check mark, on or off, or 1 rem in without one. A container needs a definite width, so a segmented button that measures its line is never `w-fit`. Segments are as wide as their content; where the author wants them all as wide as the widest, never by default, they stand in an element inside the segmented button (`.segmented-button-equal`), a grid that takes its width from its content, as the segmented button itself cannot – so rules for segments name descendants (`.segmented-button .segment`), never children. Toggle buttons stand in `.actions`, which turns into a container while it holds them; below 15 rem (`container.toggle-symbol`) they leave their symbols out, on and off, with no check mark in their place, and the words and check marks of those without a symbol come 0.5 rem closer to the frame, and below `container.narrowest` each takes a line of its own and the room at its ends shrinks, as in a stacked segmented button, the room around a check mark with the width of the line, so that the mark stays clear of the round end. A container takes no width from its content: in a flex row, such as a toolbar, a segmented button and a row of toggle buttons take `inline-size: 100%`. A segmented button of symbols keeps 44 CSS px a segment at every text size (`target.web-floor`; `target.web` grows with the text) and stands out of a narrower column rather than shrink a target; it is never narrower than its segments at that floor, counted for two to four, or in a flex row they would slide under the next item and catch its clicks. HTML switches these inputs with the space bar only, and in a form Enter would send it: a script lets Enter click the input that has the focus, once per press and never after another script has handled the key, and a form with toggle buttons always shows a button that sends it (proposed). In a form they hold a short answer: nothing is chosen at the start, the group brings question, hint, error message and „(freiwillig)“, 8 px above them, and there they print; elsewhere paper leaves them out. No button without a direction stands beside them: rounded at both ends like them, a primary one would look almost like one that is on, a secondary one like one that is off (proposed). The manual demonstrates the states under a pointer with `.demo-pointer` in an inert stage. They stand on the page background only.
- What changes its height above the text, such as a navigation that folds, never holds the place of the page: browsers keep the first element in the window where it is while the page above it changes, and a sticky column in that role led links to a section up to 430 px too far. Sticky navigations take `overflow-anchor: none`. No script opens or closes something above the text as the page loads: WebKit loses the place when the page above gets shorter, and a link to a section led two windows too far. What folds there is closed in the HTML, and CSS opens it where it has room (`navigation-menu-open`); a script only repeats that in the attribute `open`. When the window gets narrow, as when somebody turns a tablet, the script comes too late: for one layout the open list pushes the text away. So it marks what it opens with `data-has-room`, and CSS hides that at once. Browsers also give up the place of the text when `padding`, `margin` or a width of any element around it changes in that moment: what surrounds running text keeps them at every breakpoint, and its margins and the distances between columns are tracks of a grid (`.manual-body`), whose change costs nothing. The bricks `page-width` and `.section` still change their padding at 40 rem; that is open until the layouts of batch 2c.
- A page that moves keeps its published address: `MOVES` in `docs/.vitepress/redirects.ts` names both, and the build writes a page at the old one that leads on with the section of the link. A heading that gets new words keeps its published id (`## Neue Worte {#alte-worte}`), and links inside the manual use that id.
- The labels of controls – `.button` and its kinds, `.call-to-action`, `.toggle-button`, `.segment`, `.field-choice`, `.switch`, `.notice-label` – are flex boxes, which set everything right inside them apart. As soon as a label holds another element beside its words, such as a gender colon, a thousands separator or a word with `lang`, one `<span>` holds the whole label; Vue components do that themselves, and only then: around plain text it makes Chromium give the words to screen readers twice. A kicker needs none.
- A new function of CSS beside a custom property stands in an `@supports` that asks for it, such as a typed `attr()`: `@supports (x: attr(x type(*)))`. A browser that does not know the function accepts the declaration because of the `var()` and drops it only when it computes the value, and with it every earlier declaration of the property: a plain value on the line before is no fallback. A test of older browsers therefore turns the function into an unknown one instead of leaving the declaration out (`tests/e2e/older-browsers.e2e.spec.ts`).
- A `:has()` never holds another `:has()`: browsers drop the whole rule without a warning (`tests/unit/selectors.spec.ts`). Ask for the child of a child instead (`:has(> .a > .b)`) or put a second `:not(:has(…))` beside the first. A rule asks the element that it styles, where that can answer: with `.a:has(.x) > .b` the browser styles everything in `.b` anew after each change inside it, with `.b:has(> .x)` only what has changed (measured: 287 elements against 8).
- Lines that meet or cover each other overlap by more than they are strong: browsers round every line to whole pixels of the screen, so an overlap of 1 px holds at 100 % only and shows a gap at other zooms (measured from 50 to 175 %). What lies behind the words of an element with a negative `z-index` is painted over its own shadows, also over those that draw the focus ring.
- The scripts that the pages print for websites without Vue declare different names, because people put them into one file (`tests/unit/samples.spec.ts`), and none that a website is likely to have already, such as `show`: where a name is declared twice, a script does not run at all.
- No soft hyphen in buttons, links or headings: it ends up in the accessible name. Give long words room instead.
- Utilities that components apply to `::before` or `::after` hold plain declarations: nested context selectors (`:any-link &`, `rtl:`) compile to empty `:is()`/`:where()` there and are dropped. Context comes from inherited custom properties (e.g. `--dbf-reading-direction`) or selectors on the host element.
- Motion only with `motion-safe:`; nothing flashes; nothing moves longer than 5 seconds without a way to stop it.

## The library of Vue components

`../incl-vue` turns this system into components for Vue and Nuxt (`@digitale-barrierefreiheit/vue`, D-083). It is a project of its own with its own rules. Those who build it write its scripts (decided for the navigation, D-083); this repository changes nothing there and names what it finds in the report.

- **It builds what our pages say.** Its tests read them: they compare every component with the section „Schnittstelle: Vue und Nuxt“ of its page, and what it renders with the HTML of the samples. So the page changes first and the component after it, also where a rule is still proposed. After a change to an interface, a sample or a class, run its tests (see "Commands") and name in the report what no longer agrees.
- **It takes `packages/css` from the working tree of this repository,** through a link: every change reaches it at once. Finish an edit there quickly, keep the names of classes, attributes and properties that it uses, and name every change of them in the report.
- **A script that a component needs goes there, not here** – that of the navigation as decided, those of dialogs, popovers and whatever comes next in the same way (proposed, D-083): this repository specifies in the manual what the script does and brings the CSS.
- **The manual shows its components** (decided, D-083). `docs/.vitepress/vue-library.ts` builds them from the sources in the folder beside this repository; every page can use them by their names: `<DbfSwitch :model-value="true">Untertitel</DbfSwitch>` keeps a state of its own without `v-model`. An example that needs a script is such a component; the test `tests/unit/examples.spec.ts` finds one that is not. An example that needs none, and a picture in an `inert` stage, stay plain HTML, like the sample below them (proposed). The build puts the base path before the `to` of a component, as before the `href` of raw HTML (`config.ts`). A component that takes the focus when it appears, such as an Error Summary, never stands there when a page opens; the links of its plain examples lead to their fields with the function of the library (`theme/field-links.ts`), because typing after such a link is lost in Safari otherwise. The stage of an example whose links lead to its own fields carries `vp-raw`, or the router of VitePress catches the click – never the whole figure, or „Zurück“ from a link in the caption leads to the top of the page. An example that does nothing without a script leaves paper and pages without JavaScript with `.example-with-script`.
- **Always its newest state** (proposed): the workflow fetches its branch `main` from GitHub beside this repository and publishes the very commit that its tests have seen. After a change of the library alone, somebody starts the workflow by hand (`gh workflow run Manual`), or the manual keeps the state of its last run.
- **The order of a change** (proposed): the page first, then the library, then the examples. Each project is tested online with the published state of the other; an example that shows what the library has not published yet stops the publication of the manual.
- The scripts that the pages print for websites without Vue stay (proposed), and the tests run them as they are written. They do what the components do.
- Its demo is planned below `/demo/` of the manual's address; the workflow does nothing of that yet (open, D-083).
- TypeScript stays at version 6 (proposed, an exception to D-031): Vue's compiler reads the types of the library's props with an interface that TypeScript 7 does not offer yet.
- The package holds every file that it imports or shows. Inside this repository a path to a folder beside it works, in a packed version it leads nowhere; `tests/unit/css-package.spec.ts` packs it and builds it outside.

## Component specifications

Every component page in the manual follows the same template: purpose and when (not) to use it, anatomy, variants, states, behavior, accessibility (keyboard, screen readers, contrast, target size), content guidelines, web (HTML and CSS classes), Vue/Nuxt API (`defineProps`, `defineEmits`, `defineSlots`, `defineModel`), Jetpack Compose API (Material 3 based), SwiftUI API, rendered examples (web, Android, iOS), do's and don'ts, related components. Sample code shows the API; it is a specification, not an implementation.

## Improving the system

Agents work in loops that make the system and themselves better:

1. **Build** a change.
2. **Render** it (light, dark, both with more contrast, print, wide, narrow, contrast themes) and look at the screenshots.
3. **Review** it with the critic agents in `.claude/agents/` (design craft and AI slop, accessibility, brand consistency, German language) and with the automated tests.
4. **Fix** what they find, repeat until no critical finding remains.
5. **Learn**: add every finding that could recur as a rule to `LESSONS.md`; when a rule proves general, move it into this file, a checklist or a test.

Ask the association whenever a finding needs a decision.

## Git

- Branch `main`, remote `origin` = `github.com/digitale-barrierefreiheit/design-system` (D-055). Commit at the end of each milestone (D-008); push only when the association asks. Every push to `main` deploys the manual.
- Commit messages are one English sentence in the past tense ending with a period, without co-author lines or other trailers.
- Never commit the Facit font files, secrets or generated build output. What `packages/css`, `packages/icons` and `packages/tokens` hold is committed, also where a script writes it, because others use these packages without building them.
- The workflow starts from a fresh checkout and runs the unit tests before anything is built. Before a push, run its steps once in a temporary folder, with a clone of this repository and a fresh clone of the library from GitHub beside it (`git clone`, `npm ci`, then the steps of `.github/workflows/pages.yml`): only there a file is missing that git leaves out, or something that the library has not published yet.
- **The sitemap of the website follows the pages of this manual** (decided, D-039; the details are proposed). When a push has added, moved or removed a page and the workflow has published it, bring the checkout `../website` up to date (branch `dev`) and run `node scripts/website-sitemap.mjs`: it lists the published pages in `public/sitemap.xml`, the sitemap for search engines, and changes nothing while one of them is not online. Then run the checks that the `AGENTS.md` of the website asks for, commit this one change there, with a message as above, and push it to `dev`, which publishes the website. The association has allowed this for the sitemap only. Search engines accept the pages there because `docs/public/robots.txt` names that sitemap.

## About this file

- `AGENTS.md` is the single source of instructions for all AI agents. Tool-specific files (`CLAUDE.md`, …) only refer to it.
- A change to conventions, structure or commands updates this file in the same commit.
