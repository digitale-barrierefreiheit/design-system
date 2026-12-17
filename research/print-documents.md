# Research digest: accessible print and documents

**Scope:** print and document design for Digitale Barrierefreiheit e.V. (Nürnberg)
**Date:** 17 December 2026
**Status:** research input for the design system. These are not final decisions; section 4 lists what the association still has to decide.

Evidence levels used below:
- **A**: primary source read directly (standard text, the issuer's own publication or W3C/EU text).
- **B**: primary source paywalled; values taken from the issuer's abstract or from reputable secondary sources that agree with each other.
- **C**: practitioner consensus or a single secondary source. Check before treating it as binding.

---

## 1. Summary: the 12 most important takeaways

1. **Size text by x-height, not by point size.** DIN 1450:2024-11 (which replaced the 2013-04 edition) defines minimum x-heights as visual angles: running text 13′, consultation text (captions, footnotes, tables) 10′, display text 20′, signage 9′. The basis is visual acuity 0.7. For readers with low vision, multiply by 1.4–1.75 (DBSV, leserlich.info). Facit has an x-height of 0.499 em, which is generous. That gives these sizes for Facit:
   - General audience: **11 pt body**.
   - Readers with low vision: **12–15 pt body**.
   - Large print: **16–18 pt**.
2. **Our default rule: 12 pt minimum, 13–14 pt preferred** for anything aimed at our core audience. This follows UKAAF and the DBSV. Captions and footnotes are never below 9.5 pt. Large print is 18 pt (16 pt is the floor), and it has its own layout: we do not enlarge A5 pages to A4 or A3 on a copier.
3. **Contrast in print is measured with the Michelson formula (DIN 32975).** Text and graphical information need K ≥ 0.7. Black-and-white needs ≥ 0.8. Orientation elements need ≥ 0.4. The lighter surface needs reflectance ≥ 0.5.
   - Our blue #1d71b8 on white reaches only K ≈ 0.73 (WCAG 5.1:1). On uncoated paper it is likely to fall below 0.7.
   - So **print body text is anthracite or navy, not blue.** Blue is for headings of 14 pt and above, for rules and for areas.
   - **Yellow never carries text on white** (K 0.11). Use it as an area behind dark text (anthracite on yellow: K 0.93).
4. **Paper:** matte or natural (uncoated or matte-coated), slightly off-white, opaque. Use **≥ 100 g/m²** for text pages and ≥ 250–300 g/m² for covers and cards. Avoid gloss, thin-print paper and grey recycled stock.
5. **Typesetting:**
   - Ragged right, never justified.
   - Leading ≥ 120 % (we use 135–150 %).
   - ≤ 80 characters per line for running text and ≤ 60 for consultation text.
   - ≥ 6 mm between columns and between text and images.
   - No ALL-CAPS text and no letter-spacing of running text.
   - Light text on dark: +10 % size and +2 % tracking.
6. **Letters follow DIN 5008:2020-03.** DIN 676 has been withdrawn; its content now lives in DIN 5008. Use **Form B** (45 mm header): it leaves space for the ring logo, and our PO-box mail goes in DL window envelopes.
   - Address field: 85 × 45 mm, 20 mm from the left edge.
   - Fold marks at 105 and 210 mm; hole mark at 148.5 mm.
7. **Every published PDF is PDF/UA.**
   - Target PDF/UA-1 (ISO 14289-1:2014) now. Move to PDF/UA-2 (ISO 14289-2:2024) and Well-Tagged PDF once Word, InDesign and the checkers support it reliably.
   - Check with PAC 2024 and veraPDF, then review by hand against the Matterhorn Protocol 1.1.
   - Facit's embedding flag (fsType 4, "Preview & Print") allows embedding in PDFs.
8. **Print PDF ≠ distribution PDF.**
   - For the print shop: PDF/X-4, PSO Coated v3 (FOGRA51) or PSO Uncoated v3 (FOGRA52), 3 mm bleed, ≥ 5 mm safe zone.
   - For the web: tagged PDF/UA built from the same source.
9. **E-books are reflowable EPUB 3.3**, conforming to EPUB Accessibility 1.1 at WCAG 2.2 AA, with schema.org accessibility metadata and checked with Ace by DAISY. This is the BFSG level that has applied since 28 June 2025, even where the association is legally exempt as a microenterprise or non-commercial body. Avoid fixed layout.
10. **Accessible versions are part of the product family, not an afterthought.** Every major publication has a large-print version, a PDF/UA version and a short summary in Leichte Sprache. Leichte Sprache follows DIN SPEC 33429:2025-03 *Empfehlungen für Deutsche Leichte Sprache*, which is free of charge, and is checked by a group from the target audience. Every publication states where these versions are available.
11. **Tactile and hybrid elements:**
    - Braille follows Marburg Medium (DIN 32976): dot spacing 2.5 mm, character spacing 6 mm, line spacing 10 mm.
    - Braille on business cards is worth doing: the association's name plus a short URL, in uncontracted Braille (Vollschrift). It needs a tactile proof by a Braille reader.
    - QR codes are at least 20 mm with a 4-module quiet zone, and always have a short, readable URL next to them.
12. **Sustainability claims:**
    - Use Blauer Engel (DE-UZ 195 for print products) or recycled FSC paper with a low grey tint.
    - **Do not use "klimaneutral gedruckt" labels.** EU Directive 2024/825 has banned offset-based climate-neutral claims since 27 September 2026.

---

## 2. Findings by topic

### 2.1 Accessible print guidelines (DBSV, DIN 1450, DIN 32975, UKAAF)

**DIN 1450:2024-11 "Schriften – Leserlichkeit"** (Evidence B). The standard is paywalled; the abstract and change list come from DIN Media: https://www.dinmedia.de/de/norm/din-1450/384386718
- It replaces DIN 1450:2013-04. The revision changed Table 1 (character width, character spacing, serif spacing) and clarified Table 2 (minimum nominal sizes per text type and viewing distance).
- The values come from DBSV's **leserlich.info**, which is based on DIN 1450 (Evidence A, updated September 2024, project lead Prof. Florian Adler): https://leserlich.info/zeichen/schriftgroesse
  - The site's calculator encodes these minimum x-heights: running text (Lesetext) 13′, consultation text (Konsultationstext) 10′, display text (Schautext) 20′, signage (Signalisationstext) 9′.
  - Formula: x-height M = 2·D·tan(α/2)·K_LV. The lighting factor is 0.7 for good, 0.85 for medium and 1.0 for poor lighting, divided by the reader's visual acuity (visus).
  - Default reading distances: book 40 cm, notice board 100 cm, sign 500 cm.
- Other leserlich.info recommendations ("Gelbe Seiten" summaries; Evidence A):
  - Leading ≥ 120 %.
  - Line length ≤ 80 characters for running text, ≤ 60 for consultation text, ≤ 50 for signage.
  - Ragged right rather than justified, with sensible hyphenation.
  - Margins ≥ 10 mm on A4. Gaps between columns and between text and images ≥ 6 mm. With ragged-right columns, add rules between columns that are ≥ 1 pt thick.
  - Regular weight for running text: avoid hairline and very heavy weights, and typefaces with high stroke contrast.
  - Emphasise with semibold or italic, sparingly. Avoid all caps. Underline only links.
  - Never reduce the font's built-in letter spacing. Light text on dark: +10 % size and +2 % tracking.
  - Text on photos or gradients is not allowed.
  - Matte surfaces, opaque paper, no thin-print paper, low grey tint, slightly broken white.
- Source pages: https://leserlich.info/text/zeilenabstand, https://leserlich.info/oberflaechen, https://leserlich.info/farben

**DIN 1451-1:2018** recommends humanist sans-serifs with clearly distinct forms (I, l, a, q, g) and open forms (a, e, s). DIN press release, 10 December 2018 (Evidence A for the press release).

**DIN 32975:2009-12** "Gestaltung visueller Informationen im öffentlichen Raum zur barrierefreien Nutzung" (Evidence B, paywalled). Values quoted from the DBSV brochure *Kontrastreiche Gestaltung öffentlich zugänglicher Gebäude*, 1st edition 2016, p. 6 and pp. 25–26 (Evidence A for the brochure). It was originally published at diearchitekten.org; that link now redirects to https://www.akrp.de/fileadmin/news/user_upload/2016_05_30_Broschuere_kontrastreiche_gestaltung.pdf
- Michelson contrast: K = (L_light − L_dark) / (L_light + L_dark).
- Thresholds: K ≥ 0.7 for written and graphic information, ≥ 0.8 for black-and-white, ≥ 0.4 for orientation and guidance. Reflectance of the lighter surface ≥ 0.5.
- Size relative to distance: cap height about 20 mm per metre of reading distance at about 100 lx. Outdoors, use 30 mm per metre (Swiss SIA 500). Never go below 5 mm cap height.
- Mount readable text at 1.0–1.6 m height. Signage is designed for visual acuity 0.1.

**Brand-colour check** (my own calculation from the sRGB values; print values must be measured or derived through an ICC profile):

| Text / ground | WCAG ratio | Michelson K | Print use |
|---|---|---|---|
| Anthracite #2f3033 / white | 13.2:1 | 0.94 | body text ✔ |
| Navy #0d3f6b / white | 10.8:1 | 0.91 | body text ✔ |
| Gray #4a4a49 / white | 8.9:1 | 0.87 | secondary text ✔ |
| Blue #1d71b8 / white | 5.1:1 | 0.73 | headings ≥ 14 pt only ⚠ |
| Blue / light gray #e3e3e3 | 4.0:1 | 0.66 | ✘ |
| Blue / yellow | 4.1:1 | 0.67 | ✘ |
| Anthracite / yellow #fcea10 | 10.6:1 | 0.93 | ✔ (signal panels) |
| Yellow / navy | 8.7:1 | 0.89 | ✔ |
| Yellow / white | 1.2:1 | 0.11 | ✘ never |

**UKAAF G003 *Creating clear print and large print documents*** (2012; Evidence A): https://www.ukaaf.org/standards/creating-clear-print-and-large-print-documents/
- Clear print: minimum 12 pt, ideally 14 pt. Large print: minimum 16 pt, 18 pt preferred. 24 pt is "giant print".
- x-height references: 2.0 mm at 12 pt, 2.3 mm at 14 pt, 2.8 mm at 16 pt.
- Matte paper; 100 g/m² is usually suitable, while 80 g/m² sometimes shows through.
- A4 by default. Never enlarge to A3 on a photocopier; reformat instead.
- Bind so the document lies flat. Covers must not be glossy.
- Offer other sizes on request.

**Facit compared with these references.** I measured the OTF files in `assets/fonts`: x-height 0.499 em in Regular and 0.510 em in Bold, cap height 0.69 em.
- At 12 pt the x-height is 2.11 mm and at 14 pt it is 2.47 mm, so Facit meets the UKAAF references.
- The DBSV/BBSB guides cite 12 pt as the minimum (DBSV brochure *Klartext*, cited secondarily; Evidence C).
- Existing large-print practice: the Deutsche Bibelgesellschaft uses 14 pt for large print and 18 pt single-column for its "extra large print" edition for readers with low vision (Evidence C).

### 2.2 German business documents (DIN 5008, DIN 676, formats)

**Standards status**
- DIN 5008:2020-03 "Schreib- und Gestaltungsregeln für die Text- und Informationsverarbeitung" is the current edition.
- DIN 676 (Geschäftsbrief, Einzelvordrucke) has been withdrawn and its content incorporated into DIN 5008. DIN Media names the 2005 edition as the point of incorporation; other sources say 2011.
- A revision of DIN 5008 was announced for 2025. **Check whether a new edition exists before finalising the template.**
- Evidence B: values from DIN Media's topic page https://www.dinmedia.de/de/themenseiten/din-5008, Deutsche Post *Post & Schule – Themenheft Geschäftsbriefe* (02/2021, https://www.deutschepost.de/dam/jcr:df2156f4-6bef-4ab8-b8a1-6354b8057b4a/dp-post-und-schule-themenheft-geschaeftsbriefe-022021.pdf), and Haufe on page margins (https://www.haufe.de/id/beitrag/perfekt-strukturiert-din-gerechte-korrespondenz-5-seitenraender-HI14225527.html).
- These measurements are long-established and consistent across sources. Only the information-block position varies (124 or 125 mm).

**Formats**
- A-series follows ISO 216.
- DL (DIN lang): 110 × 220 mm envelope, 99 × 210 mm card (⅓ A4).
- Window envelopes (DIN 680, now covered by DIN EN ISO/DIN 678): window 90 × 45 mm, 20 mm from the left and 15 mm from the bottom edge (Evidence C). An A4 letter folded to ⅓ (zigzag fold at the fold marks) fits DL and C6/5.
- Business cards: 85 × 55 mm is the German and European convention. ID-1 (85.6 × 54 mm) is the cheque-card size and also fits card slots.

**Postal address (Deutsche Post / DIN 5008)**
- PO-box numbers are grouped in pairs from the right, for example "Postfach 12 34 56".
- A PO box has its own postcode, which differs from the street postcode.
- The return-address line (Rücksendeangabe) sits in the 5-line additional-information zone of the address field, in 6–8 pt.

### 2.3 Reports and annual reports for non-profits

**Social Reporting Standard (SRS)**
- SRS guide, 2014 edition, issued by the Social Reporting Initiative e.V.; supported by PHINEO, Ashoka, BMFSFJ and others (Evidence B/C): https://www.social-reporting-standard.de
- Structure:
  - (A) Overview: vision and approach.
  - (B) The social problem, our solution approach, resources, outputs, outcomes and impact (following the PHINEO "Wirkungstreppe", the impact staircase), planning and quality assurance.
  - (C) Organisation: structure, team, partners, finances (income and expenditure), risks.
  - Plus a reporting period and a reporting scope.
- PHINEO *Kursbuch Wirkung* (2013, latest edition) supplies the impact logic (Evidence B).
- **Initiative Transparente Zivilgesellschaft:** 10 information items that the association can disclose in its annual report and on its website (statutes, names of the board, activities report, finances, and so on). This is cheap credibility (Evidence B).

**Information design for statistics**
- Principles from Tufte and from WCAG 1.4.1 and 1.4.11 (Evidence A for WCAG):
  - Label series directly instead of using a legend.
  - Never encode meaning by colour alone: add patterns, shapes or labels.
  - Chart elements need ≥ 3:1 contrast, and in print K ≥ 0.4–0.7.
  - Bars start at zero. No 3D, no pie charts with more than 4 segments.
  - Each chart carries a key-message headline ("Was zeigt die Grafik?") and a data table or alt text in the PDF/EPUB version.
- Print minimums for chart text: axis labels at consultation size (≥ 9.5 pt, preferably 10 pt), lines ≥ 1 pt, gridlines ≥ 0.5 pt in a light tint.
- Colour order: navy → blue → yellow (only as an area or with a dark outline) → gray tints.

### 2.4 Book typography

**Page proportions**
- Van de Graaf canon and Tschichold (*Die Proportionen des Buches*, 1955) (Evidence A/B, classical literature): on a 2:3 page, the margins are inner 1/9, top 1/9, outer 2/9 and bottom 2/9. The type area is ⅔ of the page width and ⅔ of the height. The resulting margin ratio is roughly 2:3:4:6 (inner : top : outer : bottom).
- On A-series pages a 9×9 division gives the same "harmonious" type area. It is too small for large print and too narrow for 12–14 pt.
- Our compromise for accessibility: a modified canon in a 2:3:4:5 ratio. **For large print use the canon only as a reference.** Margins near the spine must absorb the binding (UKAAF: the text must not run into the gutter).

**Baseline grid, running heads, folios**
- One baseline grid per book: leading of body text, for example 10.5/15 pt or 12/17 pt.
- Captions and notes sit on a half-step of the grid.
- Running heads are "live" (they show the chapter title) and sit at the outer top.
- Folios sit at the outer bottom (easy to find, also for screen-reader page mapping in the EPUB page-list).

**Chapter openers**
- Recto page (right-hand side), sinking by about ⅓ of the page.
- A large chapter number taken from the logo-ring segment as a brand device.
- An introduction paragraph of 2–3 lines, no drop caps.

**German typesetting rules (Duden/Willberg & Forssman *Lesetypografie*, Evidence B)**
- No widows ("Hurenkind") and no orphans ("Schusterjunge"): keep at least 2 lines together.
- At most 3 consecutive hyphenated lines.
- Leave at least 2 characters before a hyphen and at least 3 after it.
- No hyphenation of proper names, URLs, numbers or short words.
- Use German quotation marks („…“ or »…«), non-breaking spaces in "z. B.", "S. 12", "§ 3", "10 %", and thin spaces in "12 345".
- For accessible print, keep hyphenation minimal (hyphenation zone ≥ 1.5 cm). In Leichte Sprache, **no hyphenation**.

**Covers**
- Title in Facit Bold, ≥ 36 pt, on a calm, high-contrast area. No text over photos.
- The spine is readable from bottom to top (the German convention; the English-speaking convention runs top to bottom, so decide once).
- A "Barrierefrei" badge that names which versions exist.

### 2.5 Official association documents

**Statutes (Satzung)**
- BGB §§ 57, 58 set the minimum content (Evidence A, gesetze-im-internet.de).
- Layout: § number plus heading in semibold, clauses numbered (1), (2), sentences unnumbered.
- Show the state of the text on the cover page: "Fassung vom … , eingetragen am … , Amtsgericht Nürnberg VR …".
- 11–12 pt, single column, with a table of contents.

**Minutes of the general meeting (Protokoll der Mitgliederversammlung)**
- Content: date, start and end time, place or online platform (hybrid and virtual meetings are permitted under BGB § 32 Abs. 2 since 21 March 2023), chair and minute-taker, number of members present, finding that the meeting was properly convened and has a quorum, agenda, and for each motion its wording and the result (yes/no/abstentions), signatures as required by the statutes.
- Template: a two-level heading structure following the agenda items, plus a decisions box with a coloured left rule (blue, 3 pt) and the result in semibold.

**Invitation to the general meeting (Einladung zur Mitgliederversammlung)**
- Notice period and form (Textform, § 126b BGB) as set out in the statutes.
- Agenda as a numbered list.
- Access information: step-free access, induction loop, sign-language interpreting, Leichte Sprache version and an accessible PDF, plus a contact for requests.

**Membership application (Mitgliedsantrag)**
- Content: data-protection information (GDPR Art. 13), SEPA direct-debit mandate (creditor identifier, mandate reference, the standard SEPA text).
- Handwriting fields:
  - Line pitch ≥ 9 mm for handwriting; 12 mm in the large-print version.
  - Labels above the fields, not inside them.
  - Checkboxes ≥ 5 mm.
- The digital version is a fillable, tagged PDF form (tooltips on every field) and, preferably, an HTML form on the website.

### 2.6 Accessible PDF

**Standards** (Evidence A/B; PDF Association, https://pdfa.org)
- **PDF/UA-1, ISO 14289-1:2014**: based on PDF 1.7.
- **PDF/UA-2, ISO 14289-2:2024**: based on PDF 2.0 (ISO 32000-2:2020). Adds MathML, a revised tag set and the namespace model.
- **Well-Tagged PDF (WTPDF) 1.0** (PDF Association, 2024) is the industry companion to PDF/UA-2.
- **Matterhorn Protocol 1.1** (2021): 31 checkpoints and 136 failure conditions, of which 87 can be checked by machine. The remaining 47 need human judgement: reading order, alt-text quality, heading semantics.

**Must-haves**
- Every content element is tagged (headings H1–H6 in order, lists, tables with TH and scope, figure alt text, artefacts for decoration).
- Logical reading order.
- Document title in the XMP dc:title, with DisplayDocTitle = true.
- `/Lang de-DE`, with changes of language marked.
- Every font embedded with Unicode mapping (ToUnicode). Facit's fsType 4 permits embedding.
- Bookmarks from the headings in documents longer than about 4 pages.
- No security setting that blocks assistive technology.
- A PDF/UA identifier in the XMP metadata.

**Producing it from Word (the association's current workflow)**
- Use built-in styles only (Überschrift 1–3, Listen). Set alt text, define table header rows, set the document title in File › Properties and the language.
- Export with "Save as PDF" › Options › "Dokumentstrukturtags für Barrierefreiheit" and, where Microsoft 365 offers it, "PDF/UA-kompatibel".
- Exporting through Acrobat PDFMaker works too, but always check the result with PAC 2024 (free, axes4) and fix in Acrobat, or use axesWord for a reliable PDF/UA-1 export.

**Producing it from InDesign**
- Map paragraph styles to export tags, set the reading order in the Articles panel, set alt text in the Object Export Options, set the title and language in the export settings, export as a tagged PDF.
- Finish in Acrobat, or use axesPDF / MadeToTag (Evidence C).

**Validation**
- Use PAC 2024 and veraPDF (veraPDF also validates PDF/UA-2).
- Check by hand against the Matterhorn human checkpoints.
- Test with NVDA and JAWS plus Acrobat Reader and with macOS VoiceOver.

### 2.7 eBooks

**Standards** (Evidence A)
- **EPUB 3.3**: W3C Recommendation of 25 May 2023.
- **EPUB Accessibility 1.1**: W3C Recommendation, 2023 (https://www.w3.org/TR/epub-a11y-11/). Conformance is declared as `dcterms:conformsTo` "EPUB Accessibility 1.1 – WCAG 2.2 Level AA".

**Required discovery metadata (schema.org)**
- `accessMode` (textual, visual)
- `accessModeSufficient`
- `accessibilityFeature`, for example structuralNavigation, alternativeText, tableOfContents, readingOrder, printPageNumbers/pageBreakMarkers, displayTransformability
- `accessibilityHazard` (none)
- `accessibilitySummary`
- `a11y:certifiedBy` (optional)

**Law**
- EU Directive 2019/882 (European Accessibility Act) is implemented in Germany by the BFSG and BFSGV and has applied since **28 June 2025**. E-books and e-reading software sold to consumers are explicitly covered.
- Microenterprises (< 10 employees and ≤ €2 m turnover) are exempt for services, and free non-commercial distribution is arguably out of scope. As an accessibility association we should **meet the standard anyway**.
- In practice the German book trade applies EPUB Accessibility 1.1 + WCAG 2.x AA together with the W3C *Accessibility Metadata Display Guide* (Evidence B/C).

**Reflowable vs. fixed layout**
- Reflowable is the default: it allows resizing, Facit/Inter via CSS with a system fallback, and text that reflows.
- Fixed layout is only acceptable for picture-led products, and even then needs complete alt text and reading order. Avoid it.

**Tools**
- EPUBCheck 5.x and Ace by DAISY.
- Read-aloud testing in Thorium Reader and Apple Books.
- Include a `page-list` that matches the print edition.

### 2.8 Leichte Sprache and Einfache Sprache

**DIN SPEC 33429:2025-03 "Empfehlungen für Deutsche Leichte Sprache"** (verified: DIN Media, https://dinmedia.de/de/technische-regel/din-spec-33429/387728031). Evidence A for the title and date; the content is summarised from secondary sources.
- Published March 2025 and available as a free, accessible PDF of 60 pages.
- It replaces the 2023 draft and covers writing, translation, design and images.
- A DIN SPEC is a consortium specification, not a consensus standard.

**Other rule sets**
- Netzwerk Leichte Sprache, *Die Regeln für Leichte Sprache* (2013, updated editions since).
- Inclusion Europe, *Information for all* (2009). Its Easy-to-Read logo needs a licence and a check by a review group from the target audience.

**Einfache Sprache**
- DIN 8581-1 (*Einfache Sprache – Anwendung für das Deutsche*), currently in force according to DIN Media.
- DIN ISO 24495-1 (Plain language, 2024). **Verify the editions before citing.**

**Print rules (consensus across the rule sets, Evidence B)**
- Sans-serif type, ≥ 14 pt; we use Facit 16 pt. Leading about 1.5.
- Left-aligned, **no hyphenation**: split long words with a hyphen or the middle dot (Media·punkt): "Mitglieder-Versammlung".
- One statement per line, a new line for each sentence, and space between paragraphs.
- Emphasise with bold only; no italics and no capitals.
- Numbers as digits.
- Images placed to the left of the text and directly supporting it: drawn, not decorative.
- Matte paper, no backgrounds, a page number on every page, clear headings, a table of contents in longer documents.
- Prefer A4 or A5 with only one column.

### 2.9 Production

**Colour**
- Standard printing conditions under ISO 12647-2:2013: **PSO Coated v3 (FOGRA51)** for coated paper and **PSO Uncoated v3 (FOGRA52)** for natural/uncoated paper. ECI profiles: https://www.eci.org (Evidence A/B).
- Define the brand colours as CMYK values per profile, plus a Pantone/HKS spot for the logo blue and yellow, then proof them.
- Yellow #fcea10 sits close to process yellow. Blue on uncoated paper prints duller and lighter, so check its contrast on the actual paper.

**Prepress**
- PDF/X-4 (ISO 15930-7:2010): live transparency, output intent included, fonts embedded.
- 3 mm bleed; safe zone ≥ 5 mm inside the trim, and ≥ 10 mm for running text on A4 (DBSV).
- Total ink coverage ≤ 300 % coated / 260–280 % uncoated (Evidence C, typical print-shop specifications).
- Contract proof with a Fogra media wedge for colour-critical jobs.

**Sustainability** (Evidence B)
- **Blauer Engel DE-UZ 195** for printed products; DE-UZ 14a for recycled paper.
- FSC Recycled / FSC Mix, EU Ecolabel.
- Avoid offset-based "climate-neutral" claims. Directive (EU) 2024/825 (Empowering Consumers for the Green Transition) applies from 27 September 2026 and bans generic environmental claims and offset-based neutrality claims.
- Recycled paper with high whiteness (≥ 90 ISO, for example Blauer Engel types that are not grey) satisfies both contrast and sustainability.

**Braille and tactile elements** (Evidence B)
- Marburg Medium per DIN 32976:2007 and EN ISO 17351:2013 (packaging):
  - dot diameter about 1.3–1.6 mm, dot height ≥ 0.5 mm in embossing
  - dot spacing 2.5 mm, character spacing 6.0 mm, line spacing 10.0 mm
- Production by blind embossing (very good tactile quality) or by raised UV screen varnish. Varnish must reach full dot height, and the result is read and checked by a blind person.
- Use German uncontracted Braille (Vollschrift) on cards.
- Do not put Braille across fold lines.

**QR codes**
- ISO/IEC 18004 (Evidence B/C).
- Quiet zone ≥ 4 modules; dark on light; error correction level M or Q.
- Size ≥ 20 × 20 mm at a reading distance of about 25 cm (roughly distance ÷ 10). For posters and roll-ups, scale with the viewing distance.
- No logo in the code centre unless error correction is H.
- **Always print a short, readable URL** (for example `dbev.org/mv`, a placeholder) and the purpose ("Zum Anmeldeformular").
- Place it in a consistent position (bottom right) so blind users can be told where to find it.

**Signage at events (DIN 18040-1:2010, DIN 32975)**
- K ≥ 0.7.
- Cap height 20 mm per metre of reading distance; 30 mm per metre outdoors or in poor light.
- Readable text mounted 1.0–1.6 m above the floor; matte material.
- Tactile or Braille door signs where they are permanent.
- Humanist sans in Semibold or Bold, no condensed widths.

---

## 3. Concrete specifications

### 3.1 Minimum Facit sizes derived from DIN 1450

The table uses x-height = 0.499 em and good lighting. "Visus" is the reader's visual acuity.

| Scenario | Distance | Text type | Visus 0.7 | Visus 0.5 (×1.4) | Visus 0.4 (×1.75) |
|---|---|---|---|---|---|
| Book, letter, flyer | 40 cm | Running text 13′ | 8.6 pt (x-height 1.5 mm) | 12.0 pt | 15.0 pt |
| Book, letter, flyer | 40 cm | Captions/footnotes 10′ | 6.6 pt | 9.2 pt | 11.6 pt |
| Notice / poster | 100 cm | Running text 13′ | 21.5 pt | 30 pt | 38 pt |
| Signage | 5 m | Signage 9′ | x-height 13 mm | — | DBSV rule: cap height 100 mm |

### 3.2 Our type minimums per product (Facit; body / caption-footnote / leading)

| Product | Body | Captions, footnotes | Leading | Notes |
|---|---|---|---|---|
| Letter (DIN 5008) | 11 pt (12 pt preferred) | 9 pt (footer) | 140 % | footer data ≥ 8 pt only in the footer block |
| Report / annual report | 11.5–12 pt | 9.5 pt | 140–150 % | ≤ 70 characters per line |
| Flyer (DL, A5) | 12 pt | 10 pt | 140 % | ≤ 2 columns |
| Book (core audience) | 12 pt | 10 pt | 145 % | baseline grid |
| Clear-print versions | 14 pt | 12 pt | 150 % | |
| Large print | 18 pt (≥ 16 pt) | 16 pt | 150 % | A4, one column, no footnotes but endnotes in the same size |
| Leichte Sprache | 16 pt | 14 pt | 150 % | no hyphenation, one column |
| Business card | 9.5 pt (name 11 pt Semibold) | 8.5 pt | 130 % | exception: legal minimum data only |
| Poster A2/A1 | headline ≥ 72 pt, text ≥ 24 pt | ≥ 18 pt | 130 % | readable at 1–2 m |
| Roll-up 85 × 200 cm | headline cap ≥ 60 mm | text cap ≥ 25 mm | — | readable at 3 m |
| Forms | 12 pt labels | 10 pt help text | — | line pitch 9 mm (12 mm in large print), checkbox ≥ 5 mm |

### 3.3 Letterhead A4, DIN 5008 Form B (all values in mm from the top-left corner)

| Element | Value |
|---|---|
| Header (logo zone) | 0–45 high; ring logo about 18–22 high, top right, inside a 10 mm edge margin |
| Address field | x 20, y 45, 85 × 45. Return address and notes zone: top 17.7 mm (5 lines, return address in 7–8 pt). Recipient zone: 27.3 mm (up to 6 lines, 11–12 pt) |
| Information block | x 125, y 50, width 75 (contact, date, reference) |
| Text margins | left 25, right ≥ 20 (we use 20), top of the first line about 98.4; follow-up pages: top ≥ 20 |
| Fold marks | y 105 and 210, line 5 mm long × 0.25 pt from x 3 |
| Hole mark | y 148.5, line 7 mm long |
| Footer | baseline ≥ 15 above the bottom edge, 3–4 columns: address, Vereinsregister (Amtsgericht Nürnberg), bank/IBAN, tax-exemption notice, website |
| Form A (alternative) | header 27; address field y 27; fold marks 87 / 192 |

### 3.4 Formats and paper

| Product | Format | Paper |
|---|---|---|
| Letterhead | A4 | 90–100 g/m² natural, Blauer Engel, laser-proof |
| Follow-up page | A4 | same as letterhead |
| Envelope | DL with window 90 × 45 (left 20, bottom 15); C4 for unfolded | 90–100 g/m² recycled |
| Compliment slip (Kurzmitteilung) | DL card 99 × 210 | 300 g/m² natural |
| Business card | 85 × 55 | 350–400 g/m² natural, uncoated. Braille option: 400 g/m² + blind embossing |
| Flyer | DL 6-panel (A4 folded) or A5 | 135–170 g/m² matte or natural |
| Report / annual report | A4 (or 21 × 28 cm) | text 115–120 g/m² natural or matte-coated (opacity ≥ 94 %), cover 300 g/m² matte. Binding: wire-O or PUR, lay-flat |
| Book | 15.5 × 23.5 cm or 17 × 24 cm | 90–100 g/m² slightly off-white book paper (1.2–1.5 volume), opacity ≥ 94 % |
| Large-print edition | A4 portrait | 100–120 g/m², matte, lay-flat binding |
| Poster | A2 / A1 | 135–170 g/m² matte |
| Roll-up | 85 × 200 cm | PVC-free banner film, matte |

Bleed is 3 mm. The safe zone is 5 mm, with ≥ 10 mm for running text and 8 mm on business cards. Colour: PSO Coated v3 or PSO Uncoated v3. Delivery: PDF/X-4.

### 3.5 Book page (15.5 × 23.5 cm, 12/17 pt Facit)

| | Value |
|---|---|
| Margins (inner, top, outer, bottom) | 18 / 18 / 24 / 30 mm |
| Type area | 113 × 187 mm, about 62–68 characters per line |
| Running head | 8 mm above the type area, 9.5 pt, outer |
| Folio | outer bottom, 10 pt, 12 mm below the type area |
| Chapter opener | recto; text starts at about ⅓ of the page height |

---

## 4. Open questions for the association

1. **CMYK and spot values for blue and yellow.** Do official CMYK/Pantone/HKS values exist from the logo designer? If not: should we derive them through PSO Coated v3 and Uncoated v3 and approve them with a proof?
2. **Form B confirmed for the letterhead?** It needs a postal check of the PO-box address block: which PO box number and postcode, and which return-address line?
3. **Paper and printer policy.** Is Blauer Engel/recycled mandatory, or is FSC Mix acceptable? Which print shop (a local one in Nürnberg, or an online printer)?
4. **Braille on business cards and the annual report cover?** This costs extra for embossing, and the result needs proofreading by a Braille reader. If so, which text?
5. **Which accessible versions are standard for every publication?** Large print, PDF/UA, Leichte Sprache summary, EPUB, and audio? And are they produced up front or on request?
6. **Leichte Sprache:** which review group (Prüfgruppe) and partner, and should we license the Inclusion Europe logo?
7. **Toolchain.** Is staying with Word + Acrobat enough, or will InDesign or Affinity Publisher be used for reports and books? Should we buy axesWord or axesPDF?
8. **PDF/UA-2 timing:** when do we switch? Our recommendation is to switch once both PAC and Word support it.
9. **DIN 5008 revision and Einfache Sprache standards:** should someone check access to the current editions? DIN 5008 (2025 revision?), DIN 1450:2024-11 and DIN 32975 are paywalled; we only have secondary values for them.
10. **Spine direction and binding conventions** for books, and the default trim size.
