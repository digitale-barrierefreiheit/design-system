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
