# Serif typeface – research digest

Status: research input, 17 Dec 2026. Questions from the association: (1) Is it scientifically proven that long printed texts should be set in a serif? (2) Which accessible serif should the system offer where design reasons call for one (books, long reports, quotations, editorial)? Decided context: Facit in print, Inter on screens and as print fallback (D-002).

Evidence labels as in `typography-legibility.md`: **strong**, **moderate**, **weak**, **myth**. Font facts marked "measured" come from the font files (Google Fonts repository, Dec 2026), inspected with fontkit and rendered in Chromium.

---

## 1. Summary

1. **No. It is not proven that long printed texts read better in a serif.** The best evidence (systematic reviews, controlled studies that isolate the serif) finds no difference in reading speed or comprehension for practised readers at normal sizes, on paper or on screen. The claim that serifs "guide the eye along the line" has no empirical support (Richardson 2022): a **myth**.
2. **Where differences appear, they are small and come from other features:** letter spacing, x-height, stroke contrast, letter width and openness. These matter far more than the presence of serifs, especially for low-vision readers.
3. **So the design system does not need a serif for legibility.** Facit stays the text face for long print. A serif is a **design and genre choice** (books, editorial, quotations), and then it must be one that does not cost legibility.
4. **Recommendation: Literata** (OFL, variable, optical sizes, true italics): low stroke contrast, sturdy serifs, x-height almost identical to Facit.

---

## 2. Findings: serif vs sans in long text

- **Systematic review, paper and screen.** Richardson 2022, *The Legibility of Serif and Sans Serif Typefaces: Reading from Paper and Reading from Screens*, SpringerBriefs in Education, open access, https://doi.org/10.1007/978-3-030-90984-0. Conclusion: no difference in legibility between serif and sans serif, on paper or on screens; designers may use either, even where legibility is critical. **Strong.**
- **Classic print studies.** Paterson & Tinker and Tinker (*Legibility of Print*, 1963) found no reliable speed differences between common book and sans faces; Zachrisson (*Studies in the Legibility of Printed Text*, 1965) found none for Swedish children or adults. Lund's dissertation (*Recognition and legibility in typography*, University of Reading, 1999) reviewed the legibility literature and found no empirical support for either a serif or a sans advantage; most older studies are confounded by size, spacing and familiarity. Cited here via Richardson 2022 and Bigelow 2019. **Moderate–strong** (old, but consistent).
- **Controlled serif-only manipulation.** Arditi & Cho 2005, *Vision Research* 45(23):2926, https://doi.org/10.1016/j.visres.2005.06.013. Fonts identical except for serifs (0, 5, 10 % of cap height). No effect on reading speed (RSVP or continuous text). A tiny threshold benefit at 5 % serifs, explained by the extra letter spacing; "unlikely to be of significance at typical print sizes". **Moderate** (small n, rigorous design).
- **Word recognition.** Moret-Tatay & Perea 2011, *J. Cognitive Psychology* 23(5):619, https://doi.org/10.1080/20445911.2011.546781. Lucida vs Lucida Sans: small but significant advantage for sans in lexical decision. Lab task, not continuous reading. **Weak–moderate.**
- **Serif × stroke contrast.** Minakata & Beier 2022, *Acta Psychologica* 228:103623 (normal vision): best performance with low-contrast sans; if serif, high contrast did better. Minakata et al. 2023, *Acta Psychologica* 232:103810 (19 low-vision readers, optic atrophy): **serif + uniform (low-contrast) stroke** gave the lowest thresholds. Features interact; serifs alone decide nothing. **Moderate.**
- **Low vision.** Gold, Russell-Minda et al. 2007, *J. Visual Impairment & Blindness* 101(7):402: review finds no consistent typeface evidence. Mansfield, Legge & Bane 1996, *IOVS* 37(8):1492: Courier beat Times near the acuity limit, attributed to spacing, not serifs. **Moderate.**
- **Dyslexia.** Rello & Baeza-Yates 2013 (ASSETS) and 2016 (*ACM TACCESS* 8(4)): sans, roman and monospaced did better than italic; spacing was not controlled. **Weak–moderate** for serif vs sans; **moderate** against italics.
- **Older readers.** Bernard, Liao & Mills 2001 (CHI EA): size mattered (14 pt faster than 12 pt), serif vs sans made no practically relevant difference (as summarised in Wallace et al. 2022). **Moderate** (old screens).
- **Individual differences.** Wallace et al. 2022, *ACM TOCHI* 29(4):38, https://doi.org/10.1145/3502222. 16 fonts (3 serif), size-normalised, hundreds of crowd readers: 35 % speed difference between a reader's fastest and slowest font, but the best font differs per person and preference does not predict speed. EB Garamond was fastest on average and helped readers over 35 – yet individuals read fastest in it only 48 % of the time. **Moderate:** supports user choice, not a serif rule.
- **Familiarity.** Familiarity with a typeface affects performance and preference, and exposure changes it quickly (Beier & Larson 2013, *Information Design Journal* 20(1)). **Moderate.**

### Standards and German guidance
- **DBSV / leserlich.info** (https://leserlich.info/zeichen/schriftart): humanist sans faces "werden für Lesende mit Sehbehinderungen empfohlen"; low-vision readers "favorisieren humanistische Serifenlose für alle Textarten". If a serif is used, prefer dynamic (Renaissance-Antiqua) faces with low stroke contrast; classicist faces with fine hairlines "nicht geeignet"; "Serifen sollen sich nicht berühren." **Moderate** (expert consensus, evaluated).
- **DIN 1450 has a new edition: DIN 1450:2024-11** (replaces 2013-04; changes to Table 1 on width, character spacing and serif spacing), https://www.dinmedia.de/de/norm/din-1450/384386718. According to secondary descriptions it defines legibility by measurable criteria (x-height, width, stroke, spacing, distinct forms) rather than by serif or sans. Exact values not verified (paywalled). **Strong** as a standard. `typography-legibility.md` still cites the 2013 edition and must be updated.

**Verdict on question 1:** not proven; the weight of evidence says the serif itself does not matter for long text, while size, spacing, x-height, low stroke contrast and distinct letterforms do. For readers with low vision, German guidance favours humanist sans – Facit is the right default.

---

## 3. Candidate serifs (measured)

Text instance: `opsz` 12, `wght` 400. Facit: x-height 0.499 em, stem/x 0.18, contrast 1.22. Inter: x 0.546.

| | Literata 3.103 | Source Serif 4 (4.004) | Merriweather 2.100 | Charis SIL 6.101 | IBM Plex Serif 2.6 | Newsreader 1.003 |
|---|---|---|---|---|---|---|
| Licence | OFL, no reserved name | OFL, RFN "Source" | OFL | OFL, RFN "Charis", "SIL" | OFL | OFL |
| Variable axes | `opsz` 7–72, `wght` 200–900 | `opsz` 8–60, `wght` 200–900 | `opsz` 18–144, `wght` 300–900, `wdth` 87–112 | none (4 static styles) | none (static) | `opsz` 6–72, `wght` 200–800 |
| x-height (em) | **0.507** | 0.497 | 0.555 | 0.482 | 0.516 | 0.469 |
| Stroke contrast (o) | **1.72** | 1.84 | 2.04 | 2.34 | 1.90 | 1.64 |
| True italic | yes | yes | yes | yes | yes | yes |
| ẞ U+1E9E | yes | yes | yes | yes | yes | **fake ("SS" width)** |
| U+202F narrow nbsp | **missing** | yes | yes | yes | missing | missing |
| „“ ‚‘ – NBSP | yes | yes | yes | yes | yes | yes |
| I/l/1, O/0 | distinct | distinct | distinct | distinct | distinct | distinct |
| Default figures | lining | lining | lining | lining | lining | lining |

- **Literata** (TypeTogether for Google Play Books): dynamic construction close to Facit's humanist structure; lowest contrast among the full-featured faces, firm wedge-slab serifs that survive offset and laser print; x-height stays near 0.51 across all optical sizes. At `opsz` 72 contrast rises to 5.6 (display only). Lacks U+202F and U+2011.
- **Source Serif 4** (Adobe, Frank Grießhammer): Fournier-style transitional ("Barock-Antiqua" in DBSV terms), complete German coverage including U+202F, x-height equal to Facit at text size. Narrower and more contrasted; x-height drops at larger optical sizes (0.473 at `opsz` 24).
- **Merriweather**: complete coverage, x-height matching Inter; wide and dark, heavier than Facit in print.
- **Excluded:** Charis SIL (static, no optical sizes, highest contrast), IBM Plex Serif (static, no U+202F, strong IBM association), Newsreader (small x-height, fake ẞ, no U+202F).

---

## 4. Recommendation

**Adopt Literata as the brand's optional serif** ("Lese-Antiqua") for books, long reports, editorial features and pull quotes, in print and on screen. Not for UI, forms, signage, Leichte Sprache or large-print editions; those stay Facit/Inter.

1. **Accessibility profile:** dynamic construction, low stroke contrast and sturdy serifs – exactly what DBSV asks for in a serif and what Minakata et al. 2023 found most legible for low-vision readers.
2. **Made for long reading, technically complete:** optical sizes 7–72, nine weights, true italics, variable font, OFL without reserved name (self-hosting, apps, PDF embedding, Office, Canva – all allowed).
3. **Pairs with Facit and Inter:** x-height 0.507 vs Facit 0.499 (1.6 % difference, same nominal size works), similar humanist proportions; set about 1.08× Inter to match.

Rules: `font-optical-sizing: auto`; text weights ≥ 400; restrict `opsz` above 36 to headings ≥ 32 pt / 40 px; never fine-hairline display cuts in material for low-vision readers. Narrow no-break space: in InDesign use the "Sechstelgeviert" plus no-break; on the web, either accept browser fallback for U+202F or ship a subset with the glyph added (the OFL allows a modified version; renaming is recommended). **Runner-up: Source Serif 4** if complete U+202F coverage is a hard requirement.

---

## 5. Open questions for the association

1. Approve Literata as optional serif (and Source Serif 4 as runner-up), or decide that the system has no serif at all?
2. Which document types may use it: books and long reports only, or also editorial web pages and quotations?
3. U+202F in Literata: accept fallback, or allow a modified, renamed OFL build?
4. Buy DIN 1450:2024-11 so we can check Literata against its Table 1 values (also needed for `typography-legibility.md`).

---

## Review 1: thin strokes and stroke contrast

Status: research input, 18 Dec 2026. At Review 1 the association asked: "Check if Literata can be seen as accessible. In parts of letters it has very thin lines. Can this be a problem?" This section answers with the literature and with our own measurements of the font files. Where it differs from sections 1–4, this section applies (see "Corrections to sections 1–4").

### Short answer

1. **Yes, the thin lines are a problem, but only in Literata's display designs, which software selects by itself for large type.** Literata changes its design along the optical-size axis (`opsz` 7–72). Browsers (`font-optical-sizing: auto`, the default) and InDesign (since version 16.2) set the optical size to the font size, so a 48 px heading gets `opsz` 48 and a 72 px heading gets `opsz` 72. There the thinnest curves are 6.6 % and 3.1 % of the x-height, and the stem is 3.9 and 7.1 times as thick as the thinnest stroke. Large samples of the variable font in a browser show exactly these hairlines.
2. **The text design is sturdy.** At `opsz` 12 (the default) in Regular, the stems are 18.3 % of the x-height. That is inside the DBSV range for reading text (10–20 %) and inside the range it recommends for readers with low vision (17–20 %). The thinnest curves are 11.0 % of the x-height (12.1 % at `opsz` 7). That is just under the 12 % the DBSV recommends for hairlines in texts for readers with low vision, and, shared with Roboto Serif, the best value of the eleven serifs we measured. The sans faces are sturdier (Facit 14.1 %, Inter 13.6 %). Put simply, Literata's text design has the stems of Facit Regular and the thin parts of Facit Light.
3. **Literata is acceptable as the optional serif if its optical size is fixed to the text design at every size** (`opsz` 12; lower values only for small print), in print and on screen. Regular is the lightest weight, and the minimum sizes below apply. Never the automatic optical size, never the fonts "Literata 36pt" and "Literata 72pt", never Light or ExtraLight. Texts for readers with low vision stay in Facit or Inter, as §4 already says.
4. **No study gives a numeric threshold** for stroke contrast or for the width of hairlines. The only numbers are the DBSV's, taken from DIN 1450:2024-11. The association has not bought DIN 1450, so we know its values only as leserlich.info reports them.

### Method

- **Fonts**, from official sources only (December 2026; links under "Sources for fonts and software"), at `wght` 400 unless stated:
  - **Literata 3.103.** The variable font from google/fonts (identical to the one in the TypeTogether release) and the release's static fonts.
  - **Source Serif 4.** Variable font 4.004 from google/fonts, and Adobe's static optical sizes 4.005.
  - **Merriweather.** The variable font from google/fonts (version string 2.100; the upstream project Merriweather4 is at 4.009). It now has `opsz` 18–144 and `wdth` 87–112.
  - **Further serifs.** Noto Serif 2.015, Charis 7.000 (SIL, June 2025; successor of Charis SIL), Roboto Serif 1.008, and PT Serif, Vollkorn, Lora, Andada Pro and Bitter.
  - **Sans references.** Inter (the self-hosted file in `packages/css/fonts/inter`), Atkinson Hyperlegible Next 2.001, and Facit 1.001 (measured in place in `brand/fonts/facit/`, never copied).
- **Tool.** `research/tools/stroke_contrast.py` (fontTools and numpy). Its docstring explains every step and how to rerun it.
  - **Instances.** Variable fonts are instanced with `fontTools.varLib.instancer`. Curves are flattened into 32 line segments each.
  - **Stem.** The left stem of 'n': the median of nine horizontal scanlines between 30 % and 50 % of the x-height. Scanlines use the non-zero winding rule, so overlapping contours count once. Slanted stems are corrected by the cosine of the italic angle.
  - **Thin strokes.** A stroke separates two white areas; its thinnest width is the shortest distance between them across the ink. The glyph is rasterized at 4000 px per em, its white areas are labelled, and the shortest distance between their edges is measured. This finds the true minimum at any angle (oblique stress, diagonal joins), which straight cuts through the middle miss. We measure the top and the bottom of 'o' (upper and lower third of the counter), the join where the arch of 'n' leaves the stem, and the crossbar of 'e'.
  - **Checks.** `--selftest` measures synthetic shapes of known width within 0.3 units per 1000: rectangles, rings, a rotated ring, off-centre rings and overlapping contours. Debug renders of the measured glyphs showed every minimum where a typographer would put it.
- **Metrics.** Lengths are in thousandths of an em (‰). DIN 1450 and the DBSV express stroke widths as a share of the x-height (Mittellänge), stems on „n“ and hairlines on „e“, so the key columns are "% x".
  - *Thin curve:* the thinnest of 'o' top, 'o' bottom and 'e' bar. It stands in for the DBSV's hairline (Haarstrich).
  - *Thinnest:* also includes the join of 'n', which almost every typeface thins on purpose (Inter's join is 7.0 % of the x-height, Facit's 10.7 %).
  - *Stroke contrast:* stem / thinnest and stem / thin curve.
  - *Absolute widths:* CSS px at 16 and 48 px; mm at 10 and 11 pt (1 pt = 0.3528 mm).
  - *Blur model:* under a Gaussian blur that leaves the stem 80 % of its contrast, a stroke of width w keeps erf(0.906 · w / stem) of its contrast. It compares designs; it does not simulate an eye condition.
- **Browser check (Chromium 160).** Literata at 72 px with `font-optical-sizing: auto` rendered pixel-identical to `opsz` 72. With `font-optical-sizing: none; font-variation-settings: "opsz" 12` it rendered pixel-identical to a font file instanced at `opsz` 12.

### Measurements

| Font and instance (wght 400) | x/em | x/cap | stem | o top | o bottom | n join | e bar | stem % x | thin curve % x | thinnest % x | stem / thinnest | stem / thin curve | thinnest px @16 | thinnest px @48 | thinnest mm @10 pt | thinnest mm @11 pt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Literata 3.103**, opsz 7 | 0.519 | 0.74 | 93 | 64 | 64 | 45 | 63 | 17.9 | 12.1 | 8.6 | 2.09 | 1.48 | 0.71 | 2.14 | 0.157 | 0.173 |
| Literata, opsz 12 (default) | 0.507 | 0.72 | 93 | 58 | 61 | 39 | 56 | 18.3 | 11.0 | 7.7 | 2.37 | 1.66 | 0.63 | 1.89 | 0.139 | 0.152 |
| Literata, opsz 24 | 0.508 | 0.72 | 93 | 51 | 53 | 34 | 49 | 18.3 | 9.7 | 6.8 | 2.71 | 1.89 | 0.55 | 1.65 | 0.121 | 0.133 |
| Literata, opsz 36 | 0.509 | 0.72 | 93 | 44 | 46 | 30 | 43 | 18.3 | 8.4 | 5.8 | 3.14 | 2.18 | 0.47 | 1.42 | 0.105 | 0.115 |
| Literata, opsz 48 | 0.510 | 0.71 | 93 | 35 | 36 | 24 | 34 | 18.2 | 6.6 | 4.7 | 3.91 | 2.76 | 0.38 | 1.14 | 0.084 | 0.092 |
| Literata, opsz 72 | 0.513 | 0.70 | 93 | 17 | 17 | 13 | 16 | 18.1 | 3.1 | 2.6 | 7.06 | 5.81 | 0.21 | 0.63 | 0.046 | 0.051 |
| Literata Italic, opsz 12 | 0.521 | 0.74 | 70 | 57 | 59 | – | 55 | 13.5 | 10.6 | 10.6 | 1.27 | 1.27 | 0.88 | 2.65 | 0.195 | 0.214 |
| **Source Serif 4 4.004**, opsz 12 | 0.497 | 0.74 | 92 | 55 | 55 | 22 | 49 | 18.6 | 9.8 | 4.4 | 4.18 | 1.89 | 0.35 | 1.06 | 0.078 | 0.086 |
| Source Serif 4, opsz 20 (default) | 0.475 | 0.71 | 85 | 46 | 45 | 35 | 42 | 17.9 | 8.8 | 7.4 | 2.43 | 2.03 | 0.56 | 1.68 | 0.124 | 0.136 |
| Source Serif 4, opsz 24 | 0.473 | 0.71 | 83 | 43 | 42 | 33 | 40 | 17.6 | 8.5 | 7.0 | 2.51 | 2.08 | 0.53 | 1.59 | 0.117 | 0.129 |
| Source Serif 4, opsz 48 | 0.459 | 0.68 | 73 | 28 | 28 | 22 | 28 | 15.8 | 6.1 | 4.8 | 3.30 | 2.59 | 0.35 | 1.05 | 0.077 | 0.085 |
| Source Serif 4, opsz 60 (max.) | 0.452 | 0.67 | 67 | 21 | 21 | 16 | 22 | 14.9 | 4.6 | 3.6 | 4.11 | 3.22 | 0.26 | 0.78 | 0.058 | 0.063 |
| **Merriweather 2.100**, opsz 18 (min., default) | 0.555 | 0.75 | 106 | 57 | 56 | 45 | 52 | 19.0 | 9.5 | 8.1 | 2.35 | 2.01 | 0.72 | 2.16 | 0.159 | 0.175 |
| Merriweather, opsz 24 | 0.553 | 0.74 | 105 | 55 | 55 | 44 | 51 | 19.1 | 9.2 | 7.9 | 2.42 | 2.07 | 0.70 | 2.09 | 0.153 | 0.169 |
| Merriweather, opsz 48 | 0.543 | 0.73 | 104 | 49 | 49 | 37 | 46 | 19.2 | 8.4 | 6.9 | 2.80 | 2.29 | 0.60 | 1.79 | 0.131 | 0.145 |
| Merriweather, opsz 72 | 0.533 | 0.72 | 103 | 43 | 43 | 31 | 40 | 19.3 | 7.5 | 5.8 | 3.32 | 2.59 | 0.50 | 1.49 | 0.109 | 0.120 |
| Merriweather, opsz 144 (max.) | 0.502 | 0.68 | 99 | 25 | 25 | 13 | 22 | 19.7 | 4.5 | 2.5 | 7.90 | 4.41 | 0.20 | 0.60 | 0.044 | 0.049 |
| **Noto Serif 2.015** (wdth 100) | 0.536 | 0.75 | 94 | 53 | 52 | 33 | 54 | 17.5 | 9.7 | 6.2 | 2.82 | 1.82 | 0.53 | 1.60 | 0.118 | 0.129 |
| **Charis 7.000** (static) | 0.482 | 0.72 | 93 | 45 | 45 | 36 | 45 | 19.4 | 9.3 | 7.5 | 2.58 | 2.08 | 0.58 | 1.74 | 0.128 | 0.140 |
| **Roboto Serif 1.008**, opsz 12 | 0.546 | 0.77 | 89 | 62 | 62 | 34 | 59 | 16.3 | 10.8 | 6.3 | 2.59 | 1.51 | 0.55 | 1.65 | 0.121 | 0.133 |
| Roboto Serif, opsz 20 (default) | 0.508 | 0.72 | 89 | 57 | 57 | 41 | 56 | 17.5 | 11.0 | 8.1 | 2.18 | 1.59 | 0.65 | 1.96 | 0.144 | 0.159 |
| Roboto Serif, opsz 48 | 0.510 | 0.72 | 89 | 51 | 51 | 37 | 50 | 17.4 | 9.8 | 7.2 | 2.41 | 1.77 | 0.59 | 1.77 | 0.130 | 0.143 |
| Roboto Serif, opsz 144 (max.) | 0.518 | 0.73 | 89 | 32 | 32 | 26 | 30 | 17.2 | 5.8 | 5.0 | 3.42 | 2.97 | 0.42 | 1.25 | 0.092 | 0.101 |
| *Facit 1.001 Regular* (static) | 0.499 | 0.72 | 90 | 77 | 77 | 54 | 70 | 18.1 | 14.1 | 10.7 | 1.69 | 1.28 | 0.86 | 2.57 | 0.189 | 0.208 |
| *Facit Light* (static) | 0.495 | 0.72 | 66 | 56 | 57 | 38 | 53 | 13.2 | 10.8 | 7.7 | 1.72 | 1.23 | 0.61 | 1.83 | 0.134 | 0.148 |
| *Inter 4.001*, opsz 14 | 0.546 | 0.75 | 88 | 78 | 78 | 38 | 74 | 16.1 | 13.6 | 7.0 | 2.29 | 1.19 | 0.61 | 1.84 | 0.135 | 0.149 |
| *Inter*, opsz 32 (Display) | 0.516 | 0.71 | 83 | 75 | 75 | 48 | 72 | 16.1 | 13.9 | 9.3 | 1.73 | 1.16 | 0.77 | 2.30 | 0.169 | 0.186 |
| *Inter Light* (wght 300), opsz 14 | 0.546 | 0.75 | 66 | 60 | 60 | 31 | 57 | 12.1 | 10.4 | 5.7 | 2.13 | 1.16 | 0.50 | 1.49 | 0.109 | 0.120 |
| *Atkinson Hyperlegible Next 2.001* | 0.496 | 0.74 | 84 | 74 | 74 | 46 | 67 | 16.9 | 13.5 | 9.3 | 1.81 | 1.25 | 0.74 | 2.22 | 0.163 | 0.180 |

Stem, o, n join and e bar in ‰ of the em. Source Serif 4 has ink traps at `opsz` 8–16: notches cut into the join of 'n' (22 ‰ at `opsz` 12) so that ink spreading in small print does not fill the corner. The arch of Literata Italic's cursive 'n' branches off low, so no join is given.

| Further OFL serifs (wght 400) | x/em | stem | thin curve | n join | stem % x | thin curve % x | stem / thinnest | stem / thin curve | U+202F |
|---|---|---|---|---|---|---|---|---|---|
| PT Serif 1.000W (static) | 0.500 | 90 | 43 | 25 | 18.0 | 8.6 | 3.60 | 2.10 | no |
| Vollkorn 5.001 | 0.460 | 90 | 45 | 37 | 19.6 | 9.8 | 2.45 | 1.99 | yes |
| Lora 3.008 | 0.500 | 86 | 38 | 35 | 17.2 | 7.5 | 2.46 | 2.30 | no |
| Andada Pro 3.003 | 0.494 | 76 | 47 | 44 | 15.4 | 9.5 | 1.71 | 1.63 | no |
| Bitter 3.021 (slab) | 0.532 | 80 | 56 | 42 | 15.0 | 10.6 | 1.90 | 1.42 | no |

Literata Regular across its optical sizes. The last two columns show how much of its contrast a stroke keeps in the blur model:

| Literata opsz | thinnest | thin curve | thin curve % x | stem / thinnest | stem / thin curve | thinnest keeps | thin curve keeps |
|---|---|---|---|---|---|---|---|
| 7 | 45 | 63 | 12.1 | 2.09 | 1.48 | 46 % | 61 % |
| 10 | 41 | 59 | 11.5 | 2.25 | 1.58 | 43 % | 58 % |
| 12 | 39 | 56 | 11.0 | 2.37 | 1.66 | 41 % | 56 % |
| 16 | 38 | 54 | 10.6 | 2.47 | 1.73 | 40 % | 54 % |
| 20 | 36 | 52 | 10.1 | 2.59 | 1.81 | 38 % | 52 % |
| 24 | 34 | 49 | 9.7 | 2.71 | 1.89 | 36 % | 50 % |
| 32 | 31 | 45 | 8.8 | 2.98 | 2.07 | 33 % | 46 % |
| 36 | 30 | 43 | 8.4 | 3.14 | 2.18 | 32 % | 44 % |
| 40 | 28 | 40 | 7.8 | 3.37 | 2.35 | 30 % | 41 % |
| 48 | 24 | 34 | 6.6 | 3.91 | 2.76 | 26 % | 36 % |
| 60 | 18 | 25 | 4.9 | 5.10 | 3.72 | 20 % | 27 % |
| 72 | 13 | 16 | 3.1 | 7.06 | 5.81 | 14 % | 17 % |

In the same blur model the thin curves of the other text styles keep: Facit 68 %, Inter 72 %, Atkinson Hyperlegible Next 69 %, Roboto Serif (`opsz` 20) 58 %, Noto Serif 52 %, Merriweather (`opsz` 18) 48 %, Source Serif 4 (`opsz` 20) 47 %, Charis 46 %.

Literata Regular in use. "Auto" is the default of browsers and InDesign; "opsz 12" is the recommended fixed text design:

| Situation | opsz | stem | thinnest | thin curve | stem / thinnest |
|---|---|---|---|---|---|
| Screen, 16 px, auto | 16 | 1.49 px | 0.60 px | 0.86 px | 2.47 |
| Screen, 20 px, auto | 20 | 1.86 px | 0.72 px | 1.03 px | 2.59 |
| Screen, 20 px, opsz 12 | 12 | 1.86 px | 0.79 px | 1.12 px | 2.37 |
| Screen, 20 px text at 200 % text size (40 px), auto | 40 | 3.72 px | 1.10 px | 1.58 px | 3.37 |
| Screen, 20 px text at 200 % text size (40 px), opsz 12 | 12 | 3.72 px | 1.57 px | 2.24 px | 2.37 |
| Heading, 48 px, auto | 48 | 4.46 px | 1.14 px | 1.62 px | 3.91 |
| Heading, 48 px, opsz 12 | 12 | 4.46 px | 1.89 px | 2.69 px | 2.37 |
| Heading, 72 px, auto | 72 | 6.70 px | 0.95 px | 1.15 px | 7.06 |
| Heading, 72 px, opsz 12 | 12 | 6.70 px | 2.83 px | 4.03 px | 2.37 |
| Print, 10 pt, opsz 12 | 12 | 0.328 mm | 0.139 mm | 0.198 mm | 2.37 |
| Print, 11 pt, opsz 12 | 12 | 0.361 mm | 0.152 mm | 0.217 mm | 2.37 |
| Print heading, 36 pt, auto (InDesign) | 36 | 1.181 mm | 0.376 mm | 0.543 mm | 3.14 |
| Print heading, 36 pt, opsz 12 | 12 | 1.181 mm | 0.499 mm | 0.711 mm | 2.37 |

Weights of Literata at `opsz` 12 (stem and thin curve as % of the x-height): ExtraLight 9.7 and 7.7, Light 14.0 and 9.4, Regular 18.3 and 11.0, SemiBold 26.0 and 13.8. At `opsz` 72 the thin curves are 2.8–3.1 % of the x-height at every weight from ExtraLight to SemiBold (stem / thinnest 3.8 to 9.5).

### Findings

- **Text sizes.** Literata's text design meets the DBSV stem ranges and comes within one percentage point of the 12 % hairline value; `opsz` 7 meets it. No other serif reaches it at its text size: Roboto Serif has 10.8–11.0 %, Bitter 10.6 %, the others 7.5–9.8 %. Literata's thin parts equal those of Facit Light (thin curve 56 against 53 ‰, thinnest 39 against 38 ‰), and its stems equal those of Facit Regular (93 against 90 ‰).
- **The display designs cause the thin lines.** From `opsz` 12 to 72 the stem stays at 93 ‰ while the thin curves shrink from 56 to 16 ‰, the join from 39 to 13 ‰ and the foot serifs from 54 to 17 ‰. Literata's display design is the most delicate of all fonts measured: Merriweather has 7.5 % at `opsz` 72 and Roboto Serif 5.8 % at `opsz` 144. Under auto, a 72 px heading has hairlines of 0.95–1.15 px, about as thin as those of 20 px running text (0.79–1.12 px), next to stems of 6.7 px. Fixed at `opsz` 12, they are 2.8–4.0 px.
- **Automatic optical sizing works against readers who enlarge text.** Browsers take the optical size from the font size in CSS px (CSS Fonts 4; checked in Chromium). A reader who doubles the text size, for example with the default font size in the browser settings, turns 20 px running text into 40 px and gets `opsz` 40. The thin curves fall from 10.1 % to 7.8 % of the x-height, and the stroke contrast rises from 2.6 to 3.4. So the readers who enlarge text because they see less get the most delicate design. A fixed optical size prevents this.
- **Weight does not repair the display designs.** SemiBold raises the thin curves at `opsz` 12 to 13.8 %. At `opsz` 72 they stay at about 3 % at every weight, because only the stems grow. ExtraLight's stems (9.7 %) are below the DBSV's 10 % for reading text; Light's (14.0 %) are below the 17 % for readers with low vision.
- **Blur, low vision and older readers.** Blur is an angle in the eye. A reader with blurred vision enlarges text until the stems are clear. How much contrast the hairlines then keep depends on their width relative to the stem, not on px or mm. That is why the relative values (% of the x-height, stroke contrast) matter, and why the DBSV states its values that way. In the blur model, Literata's thin curves keep 56 % of their contrast at `opsz` 12 and 17 % at `opsz` 72; Facit's keep 68 % and Inter's 72 %. Older readers lose legibility at less blur than younger ones (Wolfe et al. 2016, below).
- **Print and low-resolution screens.** At 10–11 pt, Literata's thinnest strokes are 0.14–0.15 mm and its thin curves 0.20–0.22 mm. On screen, the thin curves of 16 px text are 0.9 px wide, those of 20 px text 1.1 px. Strokes narrower than a pixel are drawn as grey edge pixels. WCAG's Understanding document for 1.4.3 warns that such text may look "much fainter" than its color. Hence at least 20 px for running text on screen.
- **Other serifs.** Roboto Serif is on a par with Literata. Its thin curves are 10.8–11.0 %, its stroke contrast is the lowest (stem / thin curve 1.51–1.59), and its display sizes are the sturdiest (9.8 % at `opsz` 48). Source Serif 4 is weaker on this question:
  - its curves are thinner (8.5–9.8 % at text sizes);
  - it has ink traps at small sizes (thinnest stroke 4.4 % of the x-height at `opsz` 12);
  - its x-height falls from 0.497 to 0.452 em as the optical size grows.

  Merriweather (9.5 %, x-height 0.555 em, wide and dark), Noto Serif (9.7 %), Vollkorn (9.8 %, x-height only 0.460 em), Charis (9.3 %), PT Serif (8.6 %) and Lora (7.5 %) all have thinner curves than Literata. Every serif with an optical-size axis gets thin display hairlines, so replacing Literata would not remove the need to fix the optical size.

### Literature and guidance

No study we found gives a numeric threshold for stroke contrast or a minimum width for hairlines. The studies vary whole typefaces or the overall stroke weight, mostly with readers who see normally. The only numbers for hairlines come from DIN 1450 as reported by the DBSV.

**German guidance and DIN 1450**

- **DBSV, leserlich.info, "Strichstärke"** (https://leserlich.info/zeichen/strichstaerke), citing DIN 1450, November 2024 edition:
  - „Grundsätzlich geeignet für Lesetexte sind Stärken der Grundstriche zwischen 10 % und 20 % der Mittellänge, für Konsultationstext 13 % bis 20 %.“
  - „Für Signalisationstexte werden Stärken der Grundstriche von 17 % bis 20 % und Stärken der Haarstriche nicht unter 12 % der Mittellänge empfohlen. … Für Menschen mit Seheinschränkungen gelten diese Empfehlungen auch für Lese- und Konsultationstext.“
  - Its summary: „Feine und fette Schriftstärken vermeiden“, „Schriften mit hohem Strichstärkenkontrast vermeiden“.

  **Moderate:** expert consensus based on a standard.
- **DBSV, leserlich.info, "Schriftart"** (https://leserlich.info/zeichen/schriftart). High contrasts between Grund- und Haarstrichen „führen in kleinen Größen, bei Überstrahlungen, schlechter Druckqualität, schwachem Hintergrundkontrast oder geringer Bildschirmauflösung dazu, dass feine Linien wegbrechen oder nicht mehr wahrgenommen werden“. Renaissance-Antiqua and sans faces have lower contrast and are therefore „für Leserinnen und Leser mit beeinträchtigtem Sehvermögen besser geeignet“. **Moderate.**
- **DIN 1450:2024-11** (DIN Media, from €105.20, https://www.dinmedia.de/de/norm/din-1450/384386718). The association cannot buy it, and we have not read it.
  - Its free table of contents (https://www.din.de/de/mitwirken/normenausschuesse/natg/veroeffentlichungen/wdc-beuth:din21:384386718/toc-3575091/download) lists „Bild 2 – Nenngrößenbereiche von Grundstrichen und Haarstrichen für verschiedene Textarten (dargestellt anhand des Schriftzeichens „e“)“. So the standard gives hairline ranges for every text type, but only the signage value (at least 12 %) is public, through the DBSV.
  - DIN's press release on DIN 1451-1 (2018, https://www.din.de/resource/blob/317896/df49e6201e9bba01e38d8bd6bfcebeb2/leserlichkeit-schriften-data.pdf): „Vor allem serifenlose Schriften mit geringem Strichstärkenkontrast … haben sich hier bewährt.“

  **Strong** as a standard; the values for reading text are unverified.

**Studies**

- **Beier & Oderkerk 2019**, *Acta Psychologica* 199:102904, https://doi.org/10.1016/j.actpsy.2019.102904: "fonts of thinner letter strokes and of extreme boldness decreased recognition for all tested font sizes"; extra boldness helped only at small visual angles. **Moderate** (normal vision, single letters).
- **Beier & Oderkerk 2021**, *Applied Ergonomics* 97:103499, https://doi.org/10.1016/j.apergo.2021.103499: in bold fonts, high stroke contrast impaired letter recognition compared with low and medium contrast, while low and medium did not differ. **Moderate.**
- **Minakata et al. 2023** (§2): 19 readers with low vision (optic atrophy, average acuity 20/110). A serif with low stroke contrast gave the lowest size thresholds and the highest sensitivity (331 points, d′ = 1.47 against 345 points, d′ = 1.15 for the low-contrast sans). **Moderate** (one diagnosis, small sample). This supports a low-contrast serif such as Literata's text design, not a high-contrast display design.
- **Bernard, Kumar, Junge & Chung 2013**, *Vision Research* 84:33–42, https://doi.org/10.1016/j.visres.2013.03.005. Courier's stroke is 0.165 × the x-height. Reading speed stayed the same from 0.72 to 1.89 times that stroke (about 12–31 % of the x-height). It fell by about 23 % at 0.27 times (about 4.5 %) and at 3.04 times. **Moderate:** six young readers with normal vision, and all strokes were thinned alike, so the result does not transfer directly to hairlines.
- **Arditi, Cagenello & Jacobs 1995** (conference paper, as reported by von Ompteda 2022): stroke widths from 2.5 % to 30 % of the cap height; "the thinnest and thickest stroke width variants are least legible". **Weak–moderate** (secondary).
- **Shaw 1969** (as reported by von Ompteda 2022): "Increased weight or boldness of type … improves legibility for most partially-sighted readers". Readers with cataract and glaucoma benefited; readers with macular degeneration did not. **Moderate** (old, secondary).
- **von Ompteda 2022**, PhD thesis, Royal College of Art, https://researchonline.rca.ac.uk/5084/: stroke widths of 22–33 % of the x-height improve legibility for low vision; regular sans faces have 13.5–19.8 %. **Moderate** (synthesis with her own measurements). Its argument is for heavier strokes.
- **Legge & Bigelow 2011**, *Journal of Vision* 11(5):8, https://doi.org/10.1167/11.5.8: fluent reading from an x-height of about 0.2° to 2°. "Tiny letters are recognized with low spatial frequencies … hence the emphasis in design on bold strokes and simple forms. Large letters … hence the greater attention to the finer details in font design." **Strong** (review). This is the reasoning behind optical sizes, and it assumes normal vision. For a reader with low vision a large heading is not large.
- **Wolfe, Dobres, Kosovicheva, Rosenholtz & Reimer 2016**, *Cognitive Research: Principles and Implications*, https://doi.org/10.1186/s41235-016-0023-6: readers aged 60–69 fell to 75 % correct at less blur than readers aged 20–29 (2.95 against 4.43 arcmin). **Moderate** (stroke width was not varied).

**Clear-print and web guidance (expert consensus, weak–moderate)**

- **UKAAF G003 v4** (https://www.ukaaf.org/wp-content/uploads/2024/12/G003-UKAAF-Creating-clear-print-and-large-print-documents-v4.pdf): "Some people will see everything as blurred, or have difficulty in distinguishing fine detail"; "Arial comes in a light version which is not accessible".
- **CNIB Clear Print Guide** (copy hosted by Mount Saint Vincent University, https://www.msvu.ca/wp-content/uploads/2020/05/CNIB20Clear20Print20Guide.pdf): "Choose fonts with medium heaviness and avoid light type with thin strokes."
- **"Exhibitions for All"** (National Museums Scotland, hosted by RNIB, https://www.rnib.org.uk/documents/1277/EXhibitions_for_all_NMScotland.pdf): "avoid light faces especially in smaller type sizes. Light letters can become indistinct".
- **Arditi, *Making Text Legible: Designing for People with Partial Sight*** (Lighthouse Guild, © 2018; PDF on a flip-book host, https://cdnc.heyzine.com/flip-book/pdf/69bbb7dbc445b4c26f9d484e0f70c05a052c82c0.pdf): "Light reduction and blurring reduce the effective contrast of the text"; "Standard serif or sans-serif fonts, with familiar, easily recognizable characters are best."
- **APH large-print guidelines** (https://media.aph.org/app/uploads/2022/04/Research-Based-Large-Print-Guidelines.pdf): "Fonts for use with persons who have low vision should not have serifs."
- **WCAG 2.2, Understanding 1.4.3** (informative, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): "particularly thin or unusual fonts may be rendered by user agents with a much fainter color than the actual text color"; "Fonts with extraordinarily thin strokes … are harder to read, especially at lower contrast levels."
- **APCA Readability Criterion** (a draft, not a standard; https://readtech.org/ARC/): the perceived contrast of strokes thinner than about 4 px (5 arc minutes) depends more on their width than on their luminance.
- **CSS Fonts Level 4** (https://www.w3.org/TR/css-fonts-4/): "Larger text often has a more delicate figure with more contrast between thicker and thinner strokes". With `font-optical-sizing: auto` the browser chooses an optical size close to the font size.

### Practice: optical size, software, weights, sizes

**Fix the optical size; do not cap it.**
- A cap (`opsz` up to a limit, automatic below it) and a fixed value differ only below the limit. Literata gets sturdier as the optical size falls, so the right limit is the text design itself, `opsz` 12, and fixing it there costs little.
- Running text at 16–20 px would get `opsz` 16–20 under auto, only slightly thinner (10.6–10.1 % instead of 11.0 %).
- Headings keep the text design: sturdier, slightly wider and plainer than the display cut.
- A cap at 24 would allow thin curves of 9.7 %, the level of Source Serif 4's text design; we do not recommend it.

**Web.** In CSS, `font-optical-sizing: none; font-variation-settings: "opsz" 12;` works in Chromium (checked). Safari is not reliable:
- WebKit bug 227353 (open, https://bugs.webkit.org/show_bug.cgi?id=227353): `font-variation-settings` has no effect on `opsz` when the value equals the font's default, and Safari then acts like auto. 12 is exactly Literata's default.
- WebKit bug 258944 (open, https://bugs.webkit.org/show_bug.cgi?id=258944): Safari sets `opsz` to the px size despite `font-variation-settings`.

So the system ships a font file without the `opsz` axis:

```sh
fonttools varLib.instancer "Literata[opsz,wght].ttf" opsz=12 wght=400:700 -o literata-text.ttf
fonttools ttLib.woff2 compress -o literata-text.woff2 literata-text.ttf
```

- The result keeps `wght` 400–700 and needs no CSS setting. It rendered pixel-identical to the CSS setting in Chromium.
- Size: about 140 KB for the full character set, about 60 KB per style for a Latin subset (the self-hosted Inter roman is 352 KB). The italic is made the same way.
- The OFL allows such modified versions. Literata has no Reserved Font Name, so the instance may keep its name.

**InDesign.**
- Since InDesign 16.2 (April 2021) the preference "Map Optical Size to Font Size in Variable Fonts" is on by default (Preferences > Type; https://web.archive.org/web/20210526134013/https://helpx.adobe.com/indesign/using/whats-new/2021-1.html). With the variable font, a 48 pt heading therefore gets `opsz` 48.
- The TypeTogether release ships static fonts per optical size: "Literata 7pt", "Literata" (= `opsz` 12), "Literata 36pt" and "Literata 72pt", each in nine weights with italics. They measure identical to the variable font at 7, 12, 36 and 72.
- Templates use the static "Literata" (and "Literata 7pt" for notes), so the result does not depend on anyone's preferences. "Literata 36pt" and "Literata 72pt" are not installed.

**Word and Microsoft 365.**
- Windows' DirectWrite supports "only named instances of a variable font" (https://learn.microsoft.com/en-us/windows/win32/directwrite/opentype-variable-fonts). All named instances of Literata sit at `opsz` 12, so Word shows the text design.
- But Office may substitute variable fonts silently when it exports a PDF (Office Watch, 16 Aug 2024, https://office-watch.com/2024/beware-variable-fonts-with-office-and-pdfs/), and DirectWrite warns that "text may display correctly on screen, but not when printed".
- So Word users install the static "Literata" fonts from the release, not the variable font. We have not checked Word for Mac.

**Weights.**
- Regular (400) for running text, SemiBold (600) for emphasis and Bold (700) for headings, as in the weight tokens. Medium is not needed.
- Never ExtraLight or Light.
- The italic has low contrast (1.27) but stems of only 13.5 % of the x-height. Use it for titles and short emphasis, not for whole paragraphs or quotations.

**Minimum sizes.**
- **Screen:** running text 1.25 rem (20 px). At that size Literata's x-height matches Inter's at the body size of 18 px (10.1 against 9.8 px), and the thin curves stay above one CSS px (1.12 px).
  - Never below 1.125 rem (18 px, 1.01 px).
  - Captions at 1 rem would have thin curves of 0.9 px, so they stay in Inter.
  - Quotations at the quotation size (2.25 rem) get thin curves of 2.0 px.
- **Print:** sizes as for Facit in `typography-legibility.md`, because the x-heights match (0.507 and 0.499 em).
  - Running text 11–12 pt, never below 10 pt.
  - Notes and captions at least 9 pt, preferably in "Literata 7pt" (thin curves 12.1 % of the x-height).
  - Large print stays Facit.

### Recommendation

**Verdict.** Literata is acceptable as the optional serif for books, long reports, editorial pieces and quotations, in its text design only. Its thin lines are a real barrier in the display designs that software picks for large sizes. Fixed to the text design, its thin strokes are as sturdy as those of any serif we measured; only Roboto Serif comes as close to the DBSV values.

**Constraints.**

1. **Optical size:** fixed at `opsz` 12 at every size, headings and quotations included; `opsz` 7–11 is allowed for small print. Never automatic, never above 12.
   - Web: a font file instanced at `opsz` 12.
   - InDesign and Word: the static "Literata" fonts (and "Literata 7pt"). "Literata 36pt" and "Literata 72pt" are never installed.
2. **Weights:** Regular for running text, SemiBold for emphasis, Bold for headings. Never ExtraLight or Light. Italic only for short passages.
3. **Sizes:** on screen, running text 1.25 rem (20 px), never below 1.125 rem. In print, as for Facit: 11–12 pt, at least 10 pt, notes at least 9 pt.
4. **Unchanged from §4:** never in UI, forms, Leichte Sprache, large print or material for readers with low vision; those stay in Facit and Inter.

**First choice: Literata.** On strokes, Literata and Roboto Serif are practically equal. Literata stays first because its dynamic construction is closer to Facit, it was made for long reading, and its 7pt design reaches the DBSV's 12 %.

**Runner-up: Roboto Serif**, fixed at `opsz` 20, its default. It replaces Source Serif 4.
- **Strengths:**
  - x-height 0.508 em, like Literata's.
  - The lowest stroke contrast measured (stem / thin curve 1.59).
  - Thin curves of 11.0 %.
  - The sturdiest display sizes.
  - A real ẞ and true italics.
  - OFL without a Reserved Font Name.
  - Static fonts per optical size (8pt, 14pt, 20pt, 60pt, 96pt) for Word.
- **Drawbacks:**
  - No U+202F and U+2011, like Literata.
  - A large variable font (3.9 MB before instancing).
  - It shares its name with Android's system font.

Source Serif 4 remains the choice only if U+202F inside the font becomes a hard requirement. On the sturdiness of thin strokes it ranks behind both.

### Corrections to sections 1–4

1. §2 cites "Gold, Russell-Minda et al. 2007". The authors are Russell-Minda, Jutai, Strong, Campbell, Gold, Pretty & Wilmot, https://doi.org/10.1177/0145482X0710100703.
2. §3's row "Stroke contrast (o)" came from a simpler measurement. With the method above:
   - Literata's 'o' contrast (thickest side / thinnest curve) is 1.83 at `opsz` 12 (not 1.72) and 6.15 at `opsz` 72 (not 5.6).
   - Its stem / thin-curve contrast (1.66) stays the lowest of the §3 candidates we measured: Source Serif 4, Merriweather and Charis have 1.89–2.08.
3. §3: Charis SIL 6.101 is superseded by Charis 7.000 (renamed "Charis"), which we measured.
4. §4's rule "`font-optical-sizing: auto` … restrict `opsz` above 36 to headings ≥ 32 pt / 40 px" is replaced by constraint 1 above.
5. §4 and D-029: the runner-up becomes Roboto Serif instead of Source Serif 4, if the association agrees.

### Open questions for the association

1. Accept Literata with the optical size fixed to the text design and the other constraints above?
2. Make Roboto Serif the runner-up (sturdier strokes) instead of Source Serif 4 (which has U+202F)?
3. Use "Literata 7pt" (`opsz` 7) for running text as well? It meets the DBSV's 12 % hairline value (12.1 %), but sets about 11 % wider than "Literata". Question 4 in §5 (buying DIN 1450) would let us check the hairline values for reading text directly.

### Sources for fonts and software

- Literata: https://github.com/google/fonts/tree/main/ofl/literata and the release with static fonts https://github.com/googlefonts/literata/releases/tag/3.103
- Source Serif 4: https://github.com/google/fonts/tree/main/ofl/sourceserif4 and https://github.com/adobe-fonts/source-serif/releases/tag/4.005R
- Merriweather: https://github.com/google/fonts/tree/main/ofl/merriweather and https://github.com/EbenSorkin/Merriweather4/releases/tag/4.009
- Roboto Serif: https://github.com/google/fonts/tree/main/ofl/robotoserif and https://github.com/googlefonts/roboto-serif/releases/tag/v1.008
- Charis 7.000: https://software.sil.org/charis/
- Noto Serif, PT Serif, Vollkorn, Lora, Andada Pro, Bitter, Atkinson Hyperlegible Next: https://github.com/google/fonts/tree/main/ofl (folders `notoserif`, `ptserif`, `vollkorn`, `lora`, `andadapro`, `bitter`, `atkinsonhyperlegiblenext`)
- InDesign help on optical sizes (archived): https://web.archive.org/web/20261104223216/https://helpx.adobe.com/indesign/desktop/fonts/apply-and-format-fonts.html – "InDesign automatically adjusts the optical size axis of variable fonts to match your font size setting".
