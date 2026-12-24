# Typography and legibility – research digest

Status: research input for the design system, 17 Dec 2026. Scope: readers with low vision, dyslexia, cognitive disabilities, older adults; print and screen; German-language specifics. Brand decision already taken: **Facit for print (and PDFs of print documents), Inter for everything on screens** (web, apps, slides, social graphics, video, eBooks).

Evidence labels: **strong** (replicated, peer-reviewed, or normative standard), **moderate** (single good study, or consistent expert/standards consensus), **weak** (preference data, small n, vendor claims), **myth** (contradicted by evidence).

Font facts marked "measured" come from inspecting the font files with fontTools: `assets/fonts/Facit *.otf` and Inter 4.1 (`InterVariable.ttf`, `Inter-Regular.ttf`).

---

## 1. Summary – the most important takeaways

1. **Size and spacing help low-vision and dyslexic readers more than any typeface choice.** No "dyslexia font" beats a well-made ordinary sans. Body text on screen: **18 px** (1.125 rem). Print body: **11–12 pt** Facit, **14 pt** for audience-facing material, **≥ 16 pt** for large print.
2. **Character distinctness matters for our audience (DIN 1450).** Facit's `I` and `l` are almost identical, and its tailed `l.alt` can only be reached through `aalt`/the glyph panel. In print, replace `l` with `l.alt` across a whole document in InDesign. On screen, set Inter with `cv05` (tailed l) and `cv08` (serifed I). Use the slashed zero (`zero`) only in codes, IBANs and data.
3. **Inter 4.1 (16 Nov 2024) is still the current release in Dec 2026.** It is OFL-licensed and has an optical-size axis `opsz` 14–32 ("Inter Display"). Self-host it. Use text optics at body sizes and display optics (`opsz` 32) for headings of 32 px and up. This is the cheapest way to make Inter look less generic.
4. **The Adobe Fonts licence is right for print and wrong for screens.** Print, PDF embedding and images/video are allowed. On the web, fonts may only be loaded through Adobe's hosted embed code (a third-party request, which conflicts with our GDPR rule). Self-hosting and embedding in apps are not allowed. Facit Web or app licences can be bought directly from Just Another Foundry. That is not needed while Inter covers screens.
5. **WCAG 1.4.12 is a robustness test, not a style.** Layouts must survive line height 1.5, paragraph spacing 2 em, letter spacing 0.12 em and word spacing 0.16 em without clipping. Our defaults should already be close to these values.
6. **Measure line length in characters, not `ch`.** In Inter, `1ch` (the width of "0") is about 1.3 average German characters, so `max-width: 65ch` gives about 84 characters and breaks the ≤ 80 rule of WCAG 1.4.8. Use **`max-width: 34em`** (about 70 characters).
7. **Left-aligned, ragged-right text everywhere.** No justified text, on screen or in print. Print may use hyphenation that is set up carefully. Leichte Sprache and Einfache Sprache documents use no end-of-line hyphenation.
8. **Emphasis: use semibold, not italics, all caps or underline.** Underlines are for links only. Italics are reserved for titles and citations. All caps only for labels of three words or fewer, with added letter spacing.
9. **Fluid type with `clamp()` must keep a `rem` term and a max/min ratio ≤ 2.5.** Otherwise 200 % zoom (WCAG 1.4.4) can fail.
10. **German needs specific care.** Long compounds overflow narrow screens: use `hyphens: auto` with `lang="de"` and `overflow-wrap`. Set „deutsche Anführungszeichen“, the en dash (Halbgeviertstrich), DIN 5008 number formats, and a narrow no-break space in "z. B." and "1 000". Inter contains U+202F, U+2009 and ẞ. Facit does not, so InDesign layout spaces are needed in print.
11. **The gender colon is not "accessible by default".** How it is read depends on the screen reader and its punctuation settings. The DBSV (blind and partially sighted association) prefers wording without special characters and, if one is needed, the asterisk. This is an association-level decision (see §4).
12. **Facit and Inter can work as one brand** because both are restrained sans faces. Facit is the more humanist of the two. Tie them together with shared rules: the same scale ratios, weights, colours, case and figure rules, the same disambiguation policy, and Facit set about 9 % larger than Inter to match x-heights (0.499 vs 0.546 em, measured).

---

## 2. Findings by topic

### 2.1 Minimum sizes and x-height
- **Print size matters most, up to a "critical print size".** Above it, reading speed plateaus. People with low vision have a much larger critical print size. Legge & Bigelow 2011, *J. Vision* 11(5):8, https://doi.org/10.1167/11.5.8. **Strong.**
- **Dyslexia:** in an eye-tracking study (n = 104, 46 with dyslexia), readability and comprehension improved up to **18 pt (about 24 px)** on screen. Line spacing (0.8–1.8) had no significant effect. Rello, Pielot & Marcos 2016, CHI, https://doi.org/10.1145/2858036.2858204. **Moderate.**
- **Older adults:** read 14 pt screen text faster and preferred it over 12 pt. Bernard, Liao & Mills 2001, CHI EA, https://doi.org/10.1145/634067.634173. **Moderate** (old screens).
- **Practice:** GOV.UK uses 19 px body text on desktop and 16 px on mobile (https://design-system.service.gov.uk/styles/type-scale/). The BDA Dyslexia Style Guide 2023 recommends 12–14 pt body text, or 16–19 px on screen (https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide). DBSV's leserlich.info gives size by reading distance and recommends larger sizes for partially sighted readers, with 12 pt as an absolute lower limit for reading text (https://www.leserlich.info). **Moderate** (consensus). Verify exact DBSV figures before quoting them.
- **x-height sets the apparent size.** Measured: Facit x-height/UPM is **0.499** (x/cap 0.72); Inter text is **0.546** (x/cap 0.75); Inter Display is 0.516. At the same nominal size, Facit looks about 9 % smaller than Inter.

### 2.2 Character differentiation; DIN 1450
- **DIN 1450:2024-11 "Schriften – Leserlichkeit"** (replaces 2013-04; see research/print-documents.md) sets legibility criteria for four uses: reading text, consultation sizes, display text and signage. The criteria are x-height, stroke width, character width, spacing, open apertures and clearly distinct confusable characters (I/l/1, O/0, rn/m, 6/8/9). This summary comes from secondary descriptions. The normative text is paywalled (https://www.dinmedia.de). Before we cite any number from DIN 1450, buy or borrow it. **Strong** as a standard; exact values unverified here.
- **Confusable letters measurably cause misreadings.** Small changes to letterforms (tails, open apertures, spurs) reduce errors at threshold sizes. Beier & Larson 2010, *Information Design Journal* 18(2); Bigelow 2019 review, *Vision Research* 165:162, https://doi.org/10.1016/j.visres.2019.05.003. **Moderate.**
- **Facit (measured):** `I` is 261 units wide and `l` is 254, with near-identical shapes. `l.alt` exists but only through `aalt`. Facit has no ss01 or salt. Default figures are tabular (every digit 553 units). Facit has no ẞ (U+1E9E), no U+202F, no U+2009 and no U+00A0 glyph.
- **Inter 4.1 (measured):** `cv05` gives the tailed l, `cv08` the serifed I, `zero` the slashed zero, `cv01` an alternate one. `ss04` is "disambiguation without slashed zero" and `ss02` adds the slashed zero. Both stylistic sets **also replace ß with the cv07 alternate**, which is why we use individual `cv05` and `cv08` instead. Inter also has `cv14` (ẞ alternate), `case`, `tnum`, `frac`, `sups`/`subs`, ẞ, U+202F, U+2009 and U+2011. Default figures are proportional.

### 2.3 Spacing: letter, word, line, paragraph; WCAG 1.4.12
- **WCAG 2.2, SC 1.4.12 (AA):** no loss of content or function when users set line height 1.5×, paragraph spacing 2×, letter spacing 0.12× and word spacing 0.16× the font size. https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html. **Strong** (normative; part of EN 301 549, BITV 2.0 and the BFSG).
- **Letter spacing and dyslexia:** extra letter spacing raised reading speed by about 20 % and roughly halved errors in Italian and French children with dyslexia. Zorzi et al. 2012, *PNAS* 109(28):11455, https://doi.org/10.1073/pnas.1205566109. Replications are mixed. The benefit comes from spacing, not from a special font (Marinus et al. 2016, *Dyslexia* 22(3):233, https://doi.org/10.1002/dys.1527). Galliussi et al. 2020 (*Ann. Dyslexia* 70:141, https://doi.org/10.1007/s11881-020-00194-x) found an effect of letter spacing in good and poor readers alike, and an interaction with word spacing. **Moderate:** a small, real effect. Very wide spacing hurts typical readers and looks broken. Generous defaults are reasonable; extreme values are not.
- **Line height:** WCAG 1.4.8 (AAA) asks for at least 1.5 within paragraphs and paragraph spacing at least 1.5× the line spacing. https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html. The empirical effect for dyslexia is small (Rello 2016, see above). **Moderate.**

### 2.4 Line length, alignment
- **WCAG 1.4.8 (AAA):** at most 80 characters per line, no justified text, and text resizable to 200 % without horizontal scrolling. **Strong** (normative at AAA).
- **Characters per line:** reading speed rises with longer lines (up to about 100 cpl) but comprehension and preference favour medium lengths (about 55–70). Dyson & Haselgrove 2001, *Int. J. Human-Computer Studies* 54(4):585, https://doi.org/10.1006/ijhc.2001.0458. **Moderate.**
- **`ch` pitfall (measured):** Inter "0" is 0.631 em wide, while an average German text character is 0.486 em. So `65ch` is about 84 characters. In Facit, "0" is 0.553 em and an average character is 0.450 em.
- **Justified text** creates rivers and uneven word spacing, which are especially disruptive for dyslexic readers (BDA 2023; WCAG 1.4.8). **Moderate.**

### 2.5 Italics, all caps, bold, underline
- **Italics:** reduced readability for readers with dyslexia. Rello & Baeza-Yates 2013, ASSETS, https://doi.org/10.1145/2513383.2513447; 2016, *ACM TACCESS* 8(4), https://doi.org/10.1145/2897736. **Moderate.**
- **All caps:** about 10–14 % slower reading of running text because word shapes are lost (Tinker, *Legibility of Print*, 1963). Advised against by the BDA and by Leichte Sprache rules. **Moderate** (old but consistent). Short labels are fine.
- **Bold** is the recommended form of emphasis (BDA 2023). Light weights reduce effective contrast. WCAG 2.x contrast ignores stroke weight; the WCAG 3 draft and APCA (https://git.apcacontrast.com) account for it. **Moderate.**
- **Underline:** links must be identifiable without relying on colour alone (WCAG 1.4.1; technique F73). Underlines used for emphasis would be mistaken for links. **Strong** for links.

### 2.6 "Dyslexia fonts"
- **OpenDyslexic** had no effect on reading rate or accuracy. Wery & Diliberto 2017, *Ann. Dyslexia* 67:114, https://doi.org/10.1007/s11881-016-0127-1 (n = 12). Rello & Baeza-Yates 2013 also found no benefit; Arial, Verdana, Helvetica and roman (upright) styles did well. **Moderate–strong.**
- **Dyslexie** gave no benefit in Dutch children once spacing was controlled for (Kuster et al. 2018, *Ann. Dyslexia* 68:25, https://doi.org/10.1007/s11881-017-0154-6; Marinus 2016). **Strong.**
- **Conclusion:** "dyslexia fonts help" is a **myth**. Spacing, size, short lines, plain language and user control over presentation do help.

### 2.7 Atkinson Hyperlegible (Next) – reference only
The Braille Institute released Atkinson Hyperlegible in 2019 and **Atkinson Hyperlegible Next** in Feb 2025: 7 weights plus italics, 150+ languages, a Mono companion, SIL OFL (https://www.brailleinstitute.org/freefont/). It was designed for character differentiation. Evidence for better reading is vendor testing; we found no independent peer-reviewed comparison. **Weak.** Its tailed l and serifed I approach is the same one we copy into Inter with `cv05` and `cv08`. It is no longer a candidate after the Inter decision, but it is worth offering as a reading font in user preference settings later (see §4).

### 2.8 Humanist vs grotesque sans
Comprehensive reviews find no robust legibility difference between serif and sans, or between humanist and grotesque, for practised readers at normal sizes (Bigelow 2019). Differences appear at threshold conditions (small sizes, distance, low vision, glance reading). There, open apertures and distinct forms help: Beier 2012 (*Reading Letters*); Reimer et al. 2014, MIT AgeLab/Monotype, *Ergonomics* 57(11):1643, https://doi.org/10.1080/00140139.2014.940000 (humanist faster for glance reading in cars). **Moderate.** Facit is humanist. Inter is a neo-grotesque tuned for screens: large x-height and fairly open apertures, but closed-ish `a`, `e`, `c`, `s` in the bold weights. Small UI sizes therefore need weight ≥ 400 and the cv settings.

### 2.9 Type scales and fluid type
- **Modular ratios** (for example 1.2 or 1.25) are a design convention for consistency, not an empirical finding. **Weak** as science, useful as a system. Use a smaller ratio on small screens, because large ratios inflate headings and with them overflow of long German compounds.
- **Zoom (WCAG 1.4.4):** viewport-only units (`vw`) do not grow with browser zoom. Roselli 2019, https://adrianroselli.com/2019/12/responsive-type-and-zoom.html. With `clamp(min, rem + vw, max)`, 200 % zoom is always reachable if max ≤ 2.5 × min. Barvian 2023, https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/. **Strong** (follows from the arithmetic; documented by testing).

### 2.10 German specifics
- **Compounds and hyphenation:** `hyphens: auto` needs a correct `lang="de"` and works in current Chromium, Firefox and Safari. `hyphenate-limit-chars` is not supported everywhere, so treat it as progressive enhancement. Soft hyphens (`&shy;`) can make some screen reader and braille combinations split words. Use them sparingly, in headings with very long compounds. **Moderate.**
- **Typographic rules** (Duden; DIN 5008:2020-03 *Schreib- und Gestaltungsregeln für die Text- und Informationsverarbeitung*; check for a newer edition before publishing): German quotation marks „…“ and ‚…‘ (or »…« for display); the Halbgeviertstrich (en dash) with spaces as a dash; the en dash without spaces for ranges ("10–12 Uhr") or the word "bis"; a space between number and unit ("12,50 €", "5 %"); a decimal comma; thousands grouped with a (narrow) space ("10 000") or a point for money ("10.000 €"); dates "17.12.2026" (numeric) or ISO "2026-12-17"; phone numbers "+49 911 1234567"; a narrow no-break space in "z. B.", "d. h.", "S. 12". **Strong** (normative house practice).
- **ẞ:** the capital sharp s is official orthography (Rat für deutsche Rechtschreibung 2017). It is needed for all-caps labels such as "STRAẞE". Inter has it; Facit does not, so avoid all-caps Facit text that contains ß. **Strong.**
- **Gender characters:** screen readers handle the colon and the asterisk differently depending on the product, voice and punctuation level. Claims that the colon is the barrier-free option are not supported (bukof 2022 statement, https://bukof.de/wp-content/uploads/22-06-07-bukof-Stellungnahme-Doppelpunkt-oder-Sternchen.pdf). The DBSV (position of 2019, last reworded March 2024, https://www.dbsv.org/gendern.html) prefers forms without special characters and, if one is used, the asterisk. The BFIT-Bund preferred the asterisk in 2021 but withdrew that vote in its update of 21 Nov 2023 and now votes for no sign (https://www.bfit-bund.de/DE/Publikation/digitale-barrierefreiheit-semiotik-genderzeichen.html; corrected after Review 1, see `language-review-1.md` § 2.1). Hiding the colon with CSS changes what assistive technology receives (`language-review-1.md` § 2.5). The Rat für deutsche Rechtschreibung does not include characters inside words in the core orthography (2023/2024 rules update, https://www.rechtschreibrat.com). **Moderate.**

### 2.11 Figures
Tabular lining figures (`tnum lnum`) align columns and suit tables, prices and timetables. Proportional figures look better in running text. Old-style figures (`onum`) are less clear for low-vision readers and should not appear in public material. Practice; **moderate.** Facit's default figures are tabular; Inter's are proportional (measured).

### 2.12 Leichte Sprache and print guidance
- **DIN SPEC 33429:2025-03 "Empfehlungen für Deutsche Leichte Sprache"** is published and free as an accessible PDF from DIN Media. It replaces the 2023 draft. Section 6.3 covers typeface (https://www.dinmedia.de/de/technische-regel/din-spec-33429/387728031). We have not read §6.3 in full: obtain it and copy its recommendations verbatim. The BMAS Ratgeber Leichte Sprache (2025), which states that its rules come from the DIN SPEC, and the rule book of the Netzwerk Leichte Sprache (2025, https://www.netzwerk-leichte-sprache.de) agree: one typeface with distinct letters, at least 14 pt in print, line spacing at least 1.3, one sentence per line, left-aligned, no hyphenation at line end, compounds split with a hyphen only (the Netzwerk gives no seal to texts with a Mediopunkt; corrected after Review 1, see `language-review-1.md` § 3.2), no italics, no text over images. BITV 2.0 Anlage 2 asks for at least 1.2 em on screen. **Moderate** (standard read through the BMAS guide).
- **DBSV / leserlich.info:** for print, high contrast, matt paper, sans serif with distinct characters, no justified text, no text over images, size chosen by reading distance, and large-print editions on request. **Moderate.**

### 2.13 Licensing (verified Dec 2026)
- **Adobe Fonts** (https://helpx.adobe.com/fonts/using/font-licensing.html and /webfont-licensing.html). Allowed: print with unlimited impressions; images and video; PDF and protected eBook embedding (these files keep working after the subscription ends). Not allowed: self-hosting; uploading to third-party design platforms (Canva and similar); embedding in apps (only an Adobe-hosted web view works); handing font files to printers or partners (each needs their own licence). Web use only through Adobe's embed code, which is a request to Adobe and fails our "no third-party requests" rule. **Strong.**
- **Our files:** Adobe Fonts desktop syncs (`typekit.com/eulas` in name ID 14, fsType 4). Do not copy them into the website or apps, or give them to external parties.
- **Just Another Foundry** (https://justanotherfoundry.com/buy, /facit): Facit comes in 6 weights plus italics, "from €59" per style. A **desktop** licence (OTF) is scaled by users from 1 to 750 and covers print, non-editable subset PDFs and images. A **web** licence (WOFF2, "Facit Web", screen-optimised) is scaled by monthly pageviews from 20k to 50M, covers one domain, and allows self-hosting. An **app** licence (TTF) is one-off with unlimited apps and downloads. No eBook tier is listed. This route is only needed if Facit ever has to appear outside Adobe's terms, for example in templates for volunteers without a Creative Cloud subscription.
- **Inter:** SIL OFL 1.1. Free to self-host, embed, subset and modify; reserved font name rules do not apply. Source: https://rsms.me/inter/, https://github.com/rsms/inter/releases. **Strong.**

---

## 3. Rules for the design system

### 3.1 Typeface roles
| Role | Print / print-PDF | Screen (web, apps, slides, social, video, eBook) |
|---|---|---|
| Text and UI | Facit Regular / Semibold, Italic sparingly | Inter text optics (`opsz` auto, 14–20) |
| Headings | Facit Semibold / Bold | Inter Display (`opsz` 32) Semibold or Bold for 32 px and up |
| Code, data | Monospace companion (see §3.8) | same |

- **DO** set Facit about **1.09×** the Inter size to match x-heights (for example Inter 18 px ↔ Facit 11.5–12 pt in parallel print and screen materials).
- **DON'T** use Facit Extralight or Light for text below 24 pt, or Inter weights below 400 below 24 px. Never use Extrabold in running text.
- **DON'T** load Facit from Adobe on the website, or put the Adobe-synced files into repositories, apps or Canva.

### 3.2 Sizes
- **Screen** (1 rem = 16 px, never fixed in px for text): body **1.125 rem (18 px)**; small/meta **1 rem**; absolute minimum **0.875 rem (14 px)**, only for legal footnotes and secondary captions, never for interactive labels. (Superseded: 0.9375 rem, 15 px, since Review 1b, D-047.) Buttons and inputs: **≥ 1 rem**, with 44×44 px targets.
- **Apps:** respect Dynamic Type (iOS) and the font scale setting (Android, `sp`); body ≥ 17 pt (iOS) / 16–18 sp (Android); test at 200 % font scale.
- **Print (Facit):** body **11–12 pt** for reports and official documents; **14 pt** for flyers and material aimed at people with disabilities; **≥ 16 pt** for large-print editions; footnotes **≥ 9 pt**; nothing below 8 pt (legal imprint only).
- **Slides and video:** text ≥ **28 pt** on slides, which are 56 px at 1080p, 24 pt in charts and 20 pt only for sources and page numbers; ≥ 36 px for video captions/titles; no more than about 5 lines below the title of a slide. (Corrected on 23 December 2026: "28 px at 1080p" would be only 14 pt, see [presentations.md](presentations.md), section 3.)
- **Social graphics:** minimum cap height about **3 % of the image height** (about 32 px on a 1080 px image); check readability at phone thumbnail size.

### 3.3 Scale (modular, two ratios)
- **Screen:** 1.2 below 40 rem viewport width and 1.25 above. Steps: 14 · 16 · **18** · 22 · 28 · 35 · 44 (desktop px). Fluid: `clamp(<min rem>, <a rem> + <b vw>, <max rem>)` with max/min **≤ 2.5**, and test 200 % zoom and 400 % reflow (WCAG 1.4.10).
- **Print:** 1.25 for reports (11 · 14 · 17 · 22 · 27 · 34 pt); 1.333 for posters and covers.

### 3.4 Spacing and measure
- Line height: body **1.5** on screen and **1.4** in print (11/15.5 pt). Headings **1.15–1.25**. Large display type (≥ 44 px) **1.05–1.1**.
- Paragraph spacing **≥ 0.75 em** (screen ≥ 1 em). No first-line indent on screen.
- Letter spacing: body **0** (Inter is tight-fitted; consider +0.01 em at 14 px and below). All-caps labels **+0.06 to +0.08 em**. Display sizes in Inter Display: no negative tracking beyond −0.01 em. **DON'T** squeeze the default tracking of Facit body text.
- Measure: screen **`max-width: 34em`** (about 70 characters; hard limit 80). Print **60–75 characters** (Facit 11 pt ≈ 110–120 mm column). Leichte Sprache: none of the checked sources (BITV 2.0, BMAS Ratgeber 2025, Netzwerk Leichte Sprache) gives a line length; an earlier value of ≤ 45 characters had no verified source and was dropped after Review 1.
- **Robustness:** every text container must pass the WCAG 1.4.12 bookmarklet test (no fixed heights on text, no `overflow: hidden` on labels).

### 3.5 Alignment and hyphenation
- **Always left-aligned, ragged right.** Centred only for ≤ 3 short lines (cover titles, quotes). **Never justified**, including in print.
- **Screen:** `hyphens: auto` with correct `lang` on body text and long compound headings; `overflow-wrap: break-word` as a safety net. No manual `&shy;` except in a curated list of long brand terms.
- **Print:** InDesign hyphenation limited to words of ≥ 7 letters, ≥ 3/3 characters before/after the break, ≤ 2 consecutive hyphens. No hyphenation in headings.
- **Leichte Sprache:** no automatic hyphenation. Split long words with a hyphen, never a Mediopunkt (BMAS Ratgeber 2025, based on DIN SPEC 33429; Netzwerk Leichte Sprache 2022).

### 3.6 Emphasis and links
- **DO** emphasise with Semibold (600).
- **DON'T** use italics for emphasis. Italics are for work titles, foreign terms and quotes; no more than one sentence of italic.
- **DON'T** use all caps for anything longer than three words. Write it in normal case in the source and set it with `text-transform`, so that the text stays right where it is copied, searched or shown without the style. That does not hide the capitals from screen readers (corrected on 2026-12-23): Chromium and WebKit hand on „MARKE“ (measured in their accessibility data), and a voice may spell out a short word in capitals. So only whole words take capitals, never abbreviations or names that could be read as one.
- **Links:** always underlined in running text (`text-underline-offset: 0.2em`, thickness 1–2 px). Never underline anything that is not a link.

### 3.7 Character settings
- **Inter global:** `font-feature-settings: "cv05" 1, "cv08" 1;` (tailed l, serifed I); `font-optical-sizing: auto`.
- **Codes, IBANs, membership numbers, URLs in forms:** add `"zero" 1, "tnum" 1` (and consider `"cv01"` for the 1).
- **Tables and numeric UI:** `font-variant-numeric: tabular-nums lining-nums`. Running text: proportional.
- **Facit print:** replace `l` with `l.alt` in body and labels (InDesign Find/Change → Glyph, as a saved query in the template; superseded: in every text set in Facit, D-060); `lnum` on; `tnum` is the default and is right for tables. Running text may use `pnum`.
- **`case`** on for all-caps labels (Inter and Facit) so hyphens and brackets sit at cap height.
- **Quotes and spacing:** „…“; dash " – "; ranges "–"; narrow no-break space (U+202F) in abbreviations and number groups on screen. In print, use InDesign's thin/sixth space plus a no-break style, because Facit lacks U+202F and U+2009.

### 3.8 Monospace companion
Recommended: **JetBrains Mono** (OFL; tall x-height, distinct 0/O, 1/l/I; https://www.jetbrains.com/lp/mono/). Alternative: **Atkinson Hyperlegible Mono** (OFL, 2025), which is very distinct but has less code-specific tuning. Use mono only for code, never for data tables; Inter `tnum` covers data. Size the monospace font at about 0.9 em next to Inter to match x-height (verify visually).

### 3.9 One brand, two typefaces
- **Shared rules,** so the two faces read as one voice: the same scale ratios, colour tokens, weight mapping (Regular 400 ↔ Facit Regular; Semibold 600 ↔ Facit Semibold; Bold 700 ↔ Facit Bold), and the same case, figure, quote and emphasis rules.
- **Distinctiveness comes from layout and brand motifs, not from the typeface:** Inter Display headings set tight with generous whitespace, the logo's ring and speech-bubble geometry, dot-and-stripe ("Braille list") rhythm in bullets and dividers, and the yellow armband dots as a list or step marker. This avoids the generic "Inter + rounded card" SaaS look.
- **PDFs:** print-derived PDFs use Facit and must be tagged (PDF/UA-1, and PDF/UA-2 where the tools support it). Screen-only documents (online reports, eBooks/EPUB) use Inter, embedded under the OFL.

---

## 4. Open questions for the association

1. **Gender-inclusive form:** keep the colon (current website), switch to the asterisk (DBSV preference), or require neutral wording first with a fallback character? This needs a board decision and possibly a consultation with DBSV contacts.
2. **Body size:** 18 px screen body is our recommendation. Accept it, or go up to 19–20 px given the low-vision audience (at the cost of more scrolling)? (Decided: 18 px, D-059.)
3. **Facit `l.alt` in print:** apply it globally, which changes the typeface's look slightly, or only in body text and forms? (Decided: globally, D-060.)
4. **Large print and Leichte Sprache:** should every major publication have a large-print (16 pt+) and a Leichte Sprache edition, or only on request?
5. **Reader preferences on the website:** offer a "reading settings" panel (size, line spacing, letter spacing, optional Atkinson Hyperlegible Next as a reading font), or rely only on browser settings?
6. **Facit for volunteers without Creative Cloud:** buy a small JAF desktop licence pack (and later Facit Web, if wanted), or declare Inter the fallback for all non-Adobe tools (Canva, Office)?
7. **Standards purchase:** buy DIN 1450:2024-11 (and the current DIN 5008) so that the guideline can quote exact values instead of secondary sources?
8. **Monospace:** JetBrains Mono or Atkinson Hyperlegible Mono?
