# Evidence check for Review 1

*Digitale Barrierefreiheit e.V. design system. Research status: 18 December 2026. Author: research agent, for review by the association. This document checks claims and answers the questions on evidence raised at Review 1 on 17 December 2026.*

**Method.** Every source below was opened and read. Quotations are copied from the fetched text, and "…" marks an omission.

- **Sources.** Laws come from gesetze-im-internet.de and from the EU Publications Office (the EUR-Lex texts). Standards come from W3C and ETSI. Papers were opened through their DOI, and their bibliographic data was checked against Crossref and PubMed.
- **Standards that cost money.** None was bought (D-038). DIN 32975 values come from free secondary sources, which are named.
- **Contrast.** Contrast is computed with the WCAG 2.2 formula: relative luminance with the 0.04045 threshold, and the ratio (L1 + 0.05) / (L2 + 0.05). DIN 32975 uses the Michelson contrast K = (Lh − Ld) / (Lh + Ld). It is given without and with the 0.05 flare term that WCAG adds. For print, sRGB luminance only stands in for the reflectance of the printed colour.
- **Open points.** Whatever could not be confirmed is marked as such and listed in § 7.

The scratch scripts are temporary: `/tmp/claude-1000/-home-verein-dev-design-system/5adbc549-87e1-407a-9af7-5c5d5c704156/scratchpad/evidence/scripts/`.

---

## Summary

1. **The three dots.** § 2 FeV gives the yellow sign with three black dots to all physically disabled road users, not only to blind people. Other road users may not use it in road traffic, and the badges may not be attached to vehicles. No law, annex or German standard defines how the dots are arranged, and none restricts the sign in logos or designs. The manual cites § 2 under a heading the law does not have.
2. **Haigh et al. (2013)** is verified: *Vision Research* 89, 47–53, https://doi.org/10.1016/j.visres.2013.07.003. It supports avoiding dense stripes of strongly different colours. It does not support the claims about large yellow areas or single edges.
3. **The logo on navy.** No study sets a contrast for logos. WCAG, DIN 32975 and vision research all point the same way:
   - parts of a graphic that carry meaning need at least 3:1;
   - people with low vision need more;
   - making the logo bigger does not make up for missing contrast.

   On navy, use the white logo, or a variant whose blue parts are blue-400 `#60a3e6` (4.06:1). Drop the 160 px rule.
4. **AI images.** Since 2 August 2026, Article 50 (4) of the AI Act obliges the association to disclose realistic AI images in a visible and accessible way. This includes images of invented people. Research and disability organisations document stereotyped AI depictions of disability. Rules follow in § 4.7.
5. **Minimum font size.** WCAG 2.2, BITV 2.0 and the European Accessibility Act set no minimum for normal web text. EN 301 549 V4.1.1 (2026) adds an informative best-practice note: the smallest text should have an x-height of at least 8 CSS px. In Inter that means 15 px. The decided 14 px (D-037) reaches an x-height of 7.6 px. Superseded at Review 1b: the association raised it to 15 px (D-047).

---

## 1. The three dots and § 2 FeV

**Question.** What exactly does § 2 FeV say? Does a regulation or an annex define how the dots are arranged? Is there a rule against using the sign in logos or designs, or a statement by the DBSV or another blind organisation? The association has decided to use the three dots with respect (D-034); its logo shows them rotated.

### Findings

**Wording.** The heading of § 2 FeV is „Eingeschränkte Zulassung“ (restricted admission to traffic). Paragraph 1 places a duty on anyone who „sich infolge körperlicher oder geistiger Beeinträchtigungen nicht sicher im Verkehr bewegen kann“: they must take precautions so as not to endanger others. One of the precautions it names is „das Tragen von Abzeichen oder Kennzeichen“. Paragraphs 2 and 3 read in full:

> (2) Körperlich Behinderte können ihre Behinderung durch gelbe Armbinden an beiden Armen oder andere geeignete, deutlich sichtbare, gelbe Abzeichen mit drei schwarzen Punkten kenntlich machen. Die Abzeichen dürfen nicht an Fahrzeugen angebracht werden. Wesentlich sehbehinderte Fußgänger können ihre Behinderung durch einen weißen Blindenstock, die Begleitung durch einen Blindenhund im weißen Führgeschirr und gelbe Abzeichen nach Satz 1 kenntlich machen.
>
> (3) Andere Verkehrsteilnehmer dürfen die in Absatz 2 genannten Kennzeichen im Straßenverkehr nicht verwenden.

§ 75 FeV makes a breach of paragraph 3 an administrative offence: „Ordnungswidrig im Sinne des § 24 Absatz 1 des Straßenverkehrsgesetzes handelt, wer vorsätzlich oder fahrlässig … 2. entgegen § 2 Absatz 3 ein Kennzeichen der in § 2 Absatz 2 genannten Art verwendet“.

Three things follow:

- **Who may use it.** The sign belongs to all „Körperlich Behinderte“. Visually impaired pedestrians may also use it, alongside the white cane and the guide dog in its white harness. In law, it is not a sign for blind people only.
- **Where the limits are.** The restrictions concern road traffic only. Road users without a disability must not use the sign „im Straßenverkehr“, and the badges must not be attached to vehicles.
- **Logos and designs.** I found no rule on the sign in logos, print or other designs, in the FeV or anywhere else.

**Arrangement of the dots.** The FeV says only „gelbe Abzeichen mit drei schwarzen Punkten“. It has no annex with a drawing, and I found no German standard that defines the sign.

- **Berlin.** The Landesamt für Gesundheit und Soziales Berlin (LAGeSo) writes: „Die gelbe oder orangefarbene Armbinde mit drei schwarzen Punkten in Dreiecksform ist ein anerkanntes Verkehrsschutzzeichen.“ It describes wearing it as voluntary but recommended.
- **Austria.** Austria has a standard, ÖNORM V 2106:2025-07-01 „Gelbe Armbinden für Menschen mit Blindheit oder Sehbehinderung – Gestaltung und Abmessungen“. Its content is paywalled and was not checked (D-038).
- **Orientation.** No German source fixes which way the triangle points, so the rotated dots of the logo conflict with no rule.

**History.** The Allgemeiner Blinden- und Sehbehindertenverein Berlin (ABSV) writes in its 2024 anniversary publication (p. 14):

> Die ikonische Armbinde mit drei Punkten, die auch heute noch im kollektiven Gedächtnis für das Thema Blindheit steht, ist zu dieser Zeit noch in weiter Ferne: Sie wird erst in den 1920er Jahren als Verkehrsschutzzeichen zunächst für Hörgeschädigte und schließlich für alle Menschen mit einer körperlichen Behinderung eingeführt werden.

In public memory, then, the sign stands for blindness. Its origin and its legal scope are wider.

**Blind organisations.** I found no statement by the DBSV or another German-speaking blind organisation on using the sign in logos or designs. The only statement I found is a comment by the Austrian association BSVÖ on a road traffic bill. It treats the yellow armband purely as a sign of recognition in traffic. It also notes that many people who use a cane or a guide dog do not wear an armband as well.

### Conclusion

- **The motif is lawful.** Using the three dots in the logo and as a motif is lawful, and the legal limit is narrow:
  - Do not make anything with the sign that people without a disability could wear or carry in road traffic: armbands, badges, bags, clothing or stickers.
  - Do not put the sign on vehicles.

  `docs/marke/motive.md` (line 147) already draws this line; it should add vehicles, such as stickers for bikes and cars.
- **Correct the manual.** The sign is the traffic protection sign for people with disabilities, best known as the sign of blind and visually impaired people. Cite it as „Fahrerlaubnis-Verordnung, § 2 Eingeschränkte Zulassung, Absatz 2 und 3“.
- **Suggested wording** for `logo.md` line 16 and `motive.md` line 129 (the german-editor should check it): „Die gelbe Armbinde mit drei schwarzen Punkten ist in Deutschland ein Verkehrsschutzzeichen. Menschen mit Behinderungen dürfen sie im Straßenverkehr tragen. Bekannt ist sie vor allem als Zeichen blinder und sehbehinderter Menschen.“

### Sources

- Fahrerlaubnis-Verordnung (FeV), § 2 Eingeschränkte Zulassung. https://www.gesetze-im-internet.de/fev_2010/__2.html
- FeV, § 75 Ordnungswidrigkeiten. https://www.gesetze-im-internet.de/fev_2010/__75.html
- Landesamt für Gesundheit und Soziales Berlin: Verkehrsschutzzeichen. https://www.berlin.de/lageso/behinderung/schwerbehinderung-versorgungsamt/merkzeichen/verkehrsschutzzeichen/
- ÖNORM V 2106:2025-07-01, catalogue entry only. https://www.din.de/en/wdc-beuth:din21:393677672
- ABSV (2024): Ansichten – Aussichten. 150 Jahre gelebte Selbsthilfe. https://www.absv.de/files/content/publikationen/Festschrift-150%20Jahre%20ABSV_barrierefrei.pdf
- BSVÖ: Stellungnahme zu Entwurf, 11/SN-69/ME XXVI. GP (Austrian Parliament). https://www.parlament.gv.at/dokument/XXVI/SNME/2245/imfname_709768.pdf

---

## 2. Haigh et al. (2013)

### Verified citation

Haigh, S. M., Barningham, L., Berntsen, M., Coutts, L. V., Hobbs, E. S. T., Irabor, J., Lever, E. M., Tang, P., & Wilkins, A. J. (2013). Discomfort and the cortical haemodynamic response to coloured gratings. *Vision Research*, 89, 47–53. https://doi.org/10.1016/j.visres.2013.07.003

### What the study did

- **Stimuli:** circular gratings of stripes "with bars that differed in chromaticity but not in luminance". The stripes repeated about 2 times per degree of visual angle (1.36–1.70 in some experiments), viewed from 1 m.
- **Participants:** students aged 18–48. "None had a history of seizures."
  - Their contrast sensitivity for letters was at least 2.00 on the Pelli-Robson chart.
  - None had a colour vision deficiency.
- **Result:** discomfort ratings rose with the distance between the two bar colours in the CIE 1976 UCS diagram. So did the haemodynamic response of the visual cortex, measured with near-infrared spectroscopy. Neither varied consistently with cone activation or with colour-opponent signals.

### Check of `research/color-contrast.md`, line 97

| Claim | Verdict |
| --- | --- |
| "Gratings with a large chromaticity difference between bars are more uncomfortable and raise cortical haemodynamic responses (Haigh et al. 2013, Vision Research 89)." | Correct. Add pages and DOI. |
| "This supports the website's instinct that saturated yellow 'glares' on large areas." | Not supported. The study used repeating stripes, not large uniform areas. |
| "As a full-bleed field next to blue or black it produces exactly this kind of high-chroma edge." | Not supported. A single edge is not a grating. The study's bars had equal luminance; yellow differs from blue and black mainly in luminance (4.12:1 to the brand blue). The participants were healthy students. |

**A later paper by the same group** extends the finding from gratings to pictures. Penacchio et al. (2021) write: "We average the local differences in chromaticity in an image and show that this average is a good predictor of visual discomfort from the image." This supports avoiding busy layouts with many small patches of strongly different colours: stripes, checkerboards, or the ring segments repeated as a texture. A large, calm area of one colour adds only one edge. So this evidence speaks against breaking colour into many small pieces, not against large areas.

**The 10 % rule.** The decided rule that yellow covers at most 10 % of an area (D-037) can stay. It is a design rule that keeps yellow an accent, not a finding of this research.

**Proposed replacement for line 97:**

> **Chromatic discomfort.** Gratings whose bars differ in chromaticity but not in luminance are rated more uncomfortable, and raise the haemodynamic response of the visual cortex more, the further apart the two colours lie in the CIE 1976 UCS diagram (Haigh et al. 2013, *Vision Research* 89, 47–53, https://doi.org/10.1016/j.visres.2013.07.003; healthy students, gratings of about 2 cycles per degree). In pictures, the average local chromaticity difference predicts discomfort (Penacchio et al. 2021, https://doi.org/10.3389/fnins.2021.711064). Both support avoiding dense patterns of strongly different colours, such as the logo's ring segments repeated as a blue-and-yellow texture. Neither tested large uniform areas or single edges. The limit of 10 % yellow per area (D-037) is a design rule that keeps yellow an accent.

Takeaway 9 in the same digest (line 19) has the same problem. It cites "Wilkins' pattern-glare research" for "large saturated yellow areas", and needs the same correction.

**`docs/marke/farben.md`, line 185.** The line reads: „Große gelbe Flächen, vor allem direkt neben Blau oder Schwarz, empfinden viele Menschen als grell. Streifen und Kanten mit starkem Farbunterschied können Unbehagen auslösen, bei Menschen mit Migräne oder Epilepsie auch Beschwerden (Wilkins und andere, 1984; Haigh und andere, 2013).“ Three problems:

- **Glare.** No source here supports the claim that many people find large yellow areas glaring. Under D-038 it should be dropped, or stated as our design rule.
- **„Kanten“ (edges).** This goes beyond both sources.
  - Wilkins et al. (1984) deals with striped patterns: "Certain patterns of stripes are judged to be unpleasant to look at." People with frequent headaches see more visual illusions in them. The patterns resemble those that provoke epileptiform EEG abnormalities in photosensitive epilepsy.
  - Haigh et al. (2013) tested healthy students only.
- **Suggested wording:** „Dichte Streifen und viele kleine Flächen mit starkem Farbunterschied können Unbehagen auslösen (Haigh und andere 2013; Penacchio und andere 2021). Menschen mit häufigen Kopfschmerzen sehen in Streifenmustern mehr Täuschungen von Farbe, Form und Bewegung. Ähnliche Muster lösen bei fotosensitiver Epilepsie auffällige EEG-Befunde aus (Wilkins und andere 1984).“

The Haigh entries in the source lists of `farben.md` (line 348) and `motive.md` (line 214) need pages and the DOI.

### Sources

- Haigh et al. (2013), see above. Open copy: https://gala.gre.ac.uk/id/eprint/16158
- Penacchio, O., Haigh, S. M., Ross, X., Ferguson, R., & Wilkins, A. J. (2021). Visual discomfort and variations in chromaticity in art and nature. *Frontiers in Neuroscience*, 15, 711064. https://doi.org/10.3389/fnins.2021.711064
- Wilkins, A., Nimmo-Smith, I., Tait, A., McManus, C., Della Sala, S., Tilley, A., Arnold, K., Barrie, M., & Scott, S. (1984). A neurological basis for visual discomfort. *Brain*, 107(4), 989–1017. https://doi.org/10.1093/brain/107.4.989

---

## 3. The logo on navy

**Question.** The blue foot `#1d71b8` of the logo reaches 2.12:1 on navy `#0d3f6b` and 3.44:1 on near-black `#18191b`. At Review 1 the association asked (question 7): "Is there a scientific recommendation?"

### 3.1 What WCAG says about logos

- **SC 1.4.3 Contrast (Minimum)** makes an exception: "Logotypes: Text that is part of a logo or brand name has no contrast requirement."
- **SC 1.4.11 Non-text Contrast** requires 3:1 for "Parts of graphics required to understand the content, except when a particular presentation of graphics is essential to the information being conveyed."
- **Understanding 1.4.11** (updated 16 November 2026):
  - "Logos are exempted from contrast requirements, under the assumption that they must comply with stricter color choices mandated by corporate identity or brand guidelines."
  - "Logos and logotypes: The brand logo of an organization or product is the representation of that organization, and is generally presented in the brand's specific colors; it is therefore exempt."
  - "In the case of logos, authors are encouraged to choose a variant of the logo that has sufficient contrast, if variants are allowed by the relevant corporate identity or brand guidelines."
  - "If logos normally have sufficient contrast but are presented with an insufficient contrast as an author choice, rather than because of corporate identity or brand guidelines, then that particular low contrast presentation is not "essential", and the logo is not exempt from the contrast requirements."

WCAG exempts logos because brand guidelines bind the author. The association writes its own brand guidelines, so it can allow a variant with enough contrast, and WCAG encourages exactly that. „WCAG verlangt für Logos keinen Mindestkontrast“ (`logo.md`, line 88) is true in the letter but leaves this out.

### 3.2 Where 3:1 comes from

Understanding 1.4.3 explains it:

> A contrast ratio of 3:1 is the minimum level recommended by [ISO-9241-3] and [ANSI-HFES-100-1988] for standard text and vision. The 4.5:1 ratio is used in this success criterion to account for the loss in contrast that results from moderately low visual acuity, congenital or acquired color deficiencies, or the loss of contrast sensitivity that typically accompanies aging.

> … visual acuity of 20/40 is associated with a contrast sensitivity loss of roughly 1.5 [ARDITI-FAYE]. A user with 20/40 would thus require a contrast ratio of 3 * 1.5 = 4.5 to 1. Following analogous empirical findings and the same logic, the user with 20/80 visual acuity would require contrast of about 7:1.

The same document adds:

- "Calculations in [ISO-9241-3] and [ANSI-HFES-100-1988] are for body text."
- The 0.05 term in the formula "is based on Typical Viewing Flare from [IEC-4WD]".
- [ARDITI-FAYE] is Arditi & Faye (2004), *Optometry and Vision Science* 81 (12S), 287, a conference abstract.

ISO 9241-3:1992 has been withdrawn. ISO names ISO 9241-302, -303, -304, -305 and -307 (2008) and ISO/TR 9241-311:2022 as its successors.

So 3:1 is the minimum for observers with normal vision. By WCAG's own reasoning, people with moderately low vision need 4.5:1 or more.

### 3.3 Measured contrast

The dark version of the logo has three blue parts: the foot and two segments of the outer ring. Its grey, white and yellow parts are not the problem, and neither are the dark dots on the yellow armband (10.63:1).

| Blue part on navy `#0d3f6b` | WCAG ratio | K without flare | K with 0.05 flare | WCAG 1.4.11 (3:1) | DIN 32975, graphics (K ≥ 0.7) |
| --- | --- | --- | --- | --- | --- |
| Logo blue `#1d71b8` | 2.12:1 | 0.535 | 0.358 | no | no |
| blue-500 `#3887d0` | 2.86:1 | 0.657 | 0.482 | no | no |
| Tint `#4897e1` (no token) | 3.50:1 | 0.721 | 0.555 | yes | without flare only |
| blue-400 `#60a3e6` | 4.06:1 | 0.759 | 0.605 | yes | without flare only |
| blue-300 `#8cc4f0` | 5.81:1 | 0.832 | 0.706 | yes | yes |
| White `#ffffff` | 10.82:1 | 0.910 | 0.831 | yes | yes |

At the logo's hue, a tint needs an OKLCH lightness above about 0.62 to reach 3:1 on navy. blue-500 has 0.61, blue-400 has 0.70.

| Surface | Logo blue `#1d71b8` | blue-400 `#60a3e6` | White |
| --- | --- | --- | --- |
| Near-black `#18191b` (dark mode background) | 3.44:1 | 6.60:1 | 17.59:1 |
| Anthracite `#2f3033` | 2.58:1 | 4.95:1 | 13.20:1 |
| Navy `#0d3f6b` (`band-emphasis`, light mode) | 2.12:1 | 4.06:1 | 10.82:1 |
| blue-900 `#0a2c4b` (`band-emphasis`, dark mode) | 2.78:1 | 5.34:1 | 14.24:1 |

**Size of the foot.** The table below gives the size of the foot at common logo sizes. It rests on three measurements:

- The foot is 22.6 units wide in a mark 439.4 units wide (5.15 %).
- In the logo with name, the mark takes 16.7 % of the width.
- One CSS pixel is "about 0.0213 degrees" of visual angle at arm's length (CSS Values 4).

| Use | Width | Width of the foot | Visual angle |
| --- | --- | --- | --- |
| Mark alone, minimum size | 24 px | 1.2 px | 0.03° |
| Mark alone | 160 px | 8.2 px | 0.18° |
| Mark alone | 240 px | 12.4 px | 0.26° |
| Logo with name, minimum size | 120 px | 1.0 px | 0.02° |
| Logo with name, navy rule in `logo.md` | 160 px | 1.4 px | 0.03° |
| Logo with name | 320 px | 2.7 px | 0.06° |
| Logo with name, print | 45 mm | 0.39 mm | 0.06° at 40 cm |

A foot of 0.25° would need a mark 228 px wide, or a logo with name 1,367 px wide.

### 3.4 Vision research: size and contrast

- **Contrast sensitivity depends on size.** The contrast sensitivity function describes how the contrast needed to see a pattern depends on its spatial frequency (Campbell & Robson 1968).
- **Normal vision, reading.** Legge, Rubin & Luebker (1987): "Reading rates were highest (about 350 words/min) for letters ranging in size from 0.25° to 2°. Within this range, reading was very tolerant to contrast reduction …". They add: "People with low vision usually require large characters to read, so high contrast is particularly important for them."
- **Beyond a certain size, bigger stops helping.** Pelli & Bex (2013) report a constant "threshold contrast (log contrast −1.8±0.1, about 1.6%) for identification of Sloan letters over a sixteen-fold range of size (0.75° to 12°)". With ageing and with age-related macular degeneration, the peak of the contrast sensitivity function moves to larger sizes.
- **Low vision.** Rubin & Legge (1989) tested large letters: "In 16 of 19 cases, critical contrasts were higher for low-vision observers than for normal observers (averaging 3.9 times higher)". Alabdulkader & Leat (2010) summarise: "for 6 degree letters the majority of patients with low vision have a 0.10 or higher contrast threshold".
- **Contrast reserve.** Contrast reserve is how many times the reader's threshold the contrast of the print is.
  - Whittaker & Lovie-Kitchin (1993): fluent reading "requires that print size and contrast should be several times threshold".
  - Alabdulkader & Leat (2010) summarise their work: "the optimum contrast reserve for maximum reading rate is higher than 30:1 and for high fluent reading a reserve of 10:1 is required".
- **Magnification does not replace contrast.** Mohammed & Dickinson (2000) tested normally sighted readers using magnifiers: "when the contrast reserve is low, providing magnification higher than that required for letter recognition (that is, increasing the acuity reserve) will not improve the reading performance."
- **Older adults.** Crossland & Rubin (2012) studied 2,520 adults aged 65 to 84. 98 % had enough contrast sensitivity to read text on a monitor with high fluency, at 160 words per minute or more. "However, 29.6% were still unlikely to be able to read this text with optimal fluency."

**What this means for the foot.** Recognising a shape is not reading, so these numbers cannot be transferred one to one. But every finding points the same way:

- The foot is thin, 0.02–0.26° at the sizes in § 3.3. That is mostly below the range of 0.25° to 2° in which reading tolerated low contrast.
- From about 0.75° upward, more size does not lower the contrast a viewer needs.
- People with low vision need several times more contrast, and magnification does not replace it.

An illustration in Michelson contrast: suppose someone needs a contrast of 0.10 to see large letters. The foot on navy (K 0.36–0.54) gives them only about four to five times that. blue-400 (0.61–0.76) gives six to eight times, and white (0.83–0.91) gives eight to nine times. No minimum size makes 2.12:1 enough.

### 3.5 DIN 32975, from free secondary sources

DIN 32975, „Gestaltung visueller Informationen im öffentlichen Raum zur barrierefreien Nutzung“, covers visual information in public spaces, such as signs. I have not seen the standard itself (D-038). The DBSV brochure of 2016 reports:

> Die DIN 32975 … fordert u. a. für Elemente, die der Markierung von Hindernissen und schriftlichen und grafischen Informationen dienen, einen Mindestkontrastwert von 0,7 (bei Schwarz-Weiß-Darstellungen 0,8) und für Flächen, die als Orientierungs- und Leitsysteme dienen … von 0,4. Die hellere der beiden kontrastgebenden Flächen muss einen Reflexionsgrad von mindestens 0,5 haben.

It adds: „Der Kontrast muss auf die Größe des Objekts abgestimmt werden. Feine Objekte, wie z. B. Schriften, müssen höhere Kontraste aufweisen als großflächige Informationen und Markierungen.“ A figure caption says: „Je gröber die Struktur, umso geringer kann der Kontrast sein.“ DGUV Information 215-112 (chapter 2.1) gives the same values, and says that size diagrams are in an annex of the standard.

What this means for the logo:

- **On screen.** The foot on navy (K 0.535) fails the 0.7 for graphic information. It would pass only the 0.4 for large orientation areas, and a thin foot is not one.
- **In print on navy,** the lighter colour of a pair must reflect at least half of the light. White does. blue-400 does not: its luminance is 0.34. Printed values must be measured.

### 3.6 Brand guidance

The University of Arizona's guidance "Accessible Branding" advises: "Provide multiple versions: Full color, single color (for dark backgrounds), and reversed (white on dark)" and "Logo should be recognizable in grayscale". It sets no number. I found no brand or accessibility guidance that gives a numeric contrast for logos.

### 3.7 Conclusion and answer to question 7

There is no study on the contrast of logos. The best available basis is the evidence for graphics:

- at least 3:1, from WCAG 1.4.11, which takes the ISO/ANSI minimum for normal vision;
- better 4.5:1 for people with moderately low vision, by WCAG's own reasoning;
- K ≥ 0.7 for graphic information in public spaces, from DIN 32975.

Size cannot replace contrast.

Recommendation:

1. **On navy, use the white logo.** All its parts reach 10.82:1. It works on screen and in print, and in print it is the only option that also meets DIN 32975. `logo.md` line 155 already gives navy to the white version; line 85 contradicts it.
2. **If the association wants colour on navy,** make a variant for navy in which the three blue parts use blue-400 `#60a3e6`: the foot and the two ring segments.
   - It reaches 4.06:1 on navy (K 0.759 without flare) and 5.34:1 on blue-900.
   - It keeps the speech bubble and the progression from blue to yellow.
   - It changes the logo, so it needs a decision.

   blue-500 `#3887d0` (2.86:1) is not enough. In print on navy, use the white logo anyway.
3. **For the colour logo on dark screens, prefer `#18191b`.** The foot reaches 3.44:1 there, against 2.12:1 on navy and 2.58:1 on anthracite.
4. **Drop the rule „mindestens 160 px oder 45 mm breit mit Namen“** (`logo.md`, line 85) as a way to fix contrast. At that size the foot is 1.4 px wide. Minimum sizes still matter for the details of the logo (24 px, 120 px).
5. **Update the manual's own example.** It shows the colour logo on the emphasis band, which is navy in light mode and blue-900 in dark mode (`logo.md`, line 55). Change it along with the decision.

### Sources

- W3C (2024). Web Content Accessibility Guidelines (WCAG) 2.2, W3C Recommendation of 12 December 2024. https://www.w3.org/TR/WCAG22/
- W3C. Understanding SC 1.4.3 Contrast (Minimum), updated 16 November 2026. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C. Understanding SC 1.4.11 Non-text Contrast, updated 16 November 2026. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- W3C. CSS Values and Units Module Level 4, reference pixel. https://www.w3.org/TR/css-values-4/#reference-pixel
- ISO 9241-3:1992, status: withdrawn. https://www.iso.org/standard/16875.html
- Campbell, F. W., & Robson, J. G. (1968). Application of Fourier analysis to the visibility of gratings. *The Journal of Physiology*, 197(3), 551–566. https://doi.org/10.1113/jphysiol.1968.sp008574
- Legge, G. E., Rubin, G. S., & Luebker, A. (1987). Psychophysics of reading – V. The role of contrast in normal vision. *Vision Research*, 27(7), 1165–1177. https://doi.org/10.1016/0042-6989(87)90028-9
- Rubin, G. S., & Legge, G. E. (1989). Psychophysics of reading. VI – The role of contrast in low vision. *Vision Research*, 29(1), 79–91. https://doi.org/10.1016/0042-6989(89)90175-2
- Pelli, D. G., & Bex, P. (2013). Measuring contrast sensitivity. *Vision Research*, 90, 10–14. https://doi.org/10.1016/j.visres.2013.04.015
- Whittaker, S. G., & Lovie-Kitchin, J. (1993). Visual requirements for reading. *Optometry and Vision Science*, 70(1), 54–65. https://doi.org/10.1097/00006324-199301000-00010
- Mohammed, Z., & Dickinson, C. M. (2000). The inter-relationship between magnification, field of view and contrast reserve: the effect on reading performance. *Ophthalmic and Physiological Optics*, 20(6), 464–472. https://doi.org/10.1046/j.1475-1313.2000.00580.x
- Alabdulkader, B., & Leat, S. J. (2010). Reading in children with low vision. *Journal of Optometry*, 3(2), 68–73. https://doi.org/10.1016/S1888-4296(10)70010-8
- Crossland, M. D., & Rubin, G. S. (2012). Text accessibility by people with reduced contrast sensitivity. *Optometry and Vision Science*, 89(9), 1276–1281. https://doi.org/10.1097/OPX.0b013e318264cc62
- DBSV (2016). Kontrastreiche Gestaltung öffentlich zugänglicher Gebäude, 1st edition (secondary source for DIN 32975). https://www.diearchitekten.org/fileadmin/news/user_upload/2016_05_30_Broschuere_kontrastreiche_gestaltung.pdf
- DGUV Information 215-112, chapter 2.1 (secondary source for DIN 32975). https://www.dguv.de/medien/barrierefrei/anforderungen/bau_gestaltung/gestaltung/visuell/kapitel2-1.pdf
- University of Arizona, Digital Accessibility: Accessible Branding. https://accessibility.arizona.edu/documents-media/accessible-branding

---

## 4. AI-generated images

**Question.** What does the law require when the association publishes AI-generated images? What do the press council, research and disability organisations say? Which rules should the manual set? The association has decided (D-033): real people first, AI images with care.

### 4.1 EU AI Act, Regulation (EU) 2024/1689

**Who is obliged.** A "deployer" is "a natural or legal person, public authority, agency or other body using an AI system under its authority except where the AI system is used in the course of a personal non-professional activity" (Article 3 (4)). An association that generates images for its publications is a deployer.

**The obligation.** Article 50 (4), first subparagraph:

> Deployers of an AI system that generates or manipulates image, audio or video content constituting a deep fake, shall disclose that the content has been artificially generated or manipulated. … Where the content forms part of an evidently artistic, creative, satirical, fictional or analogous work or programme, the transparency obligations set out in this paragraph are limited to disclosure of the existence of such generated or manipulated content in an appropriate manner that does not hamper the display or enjoyment of the work.

Article 3 (60) defines a deep fake as "AI-generated or manipulated image, audio or video content that resembles existing persons, objects, places, entities or events and would falsely appear to a person to be authentic or truthful".

**How.** Article 50 (5): "The information referred to in paragraphs 1 to 4 shall be provided to the natural persons concerned in a clear and distinguishable manner at the latest at the time of the first interaction or exposure. The information shall conform to the applicable accessibility requirements."

**Texts.** Article 50 (4), second subparagraph, also covers AI-generated text published to inform the public on matters of public interest. Such text must be disclosed unless "the AI-generated content has undergone a process of human review or editorial control and where a natural or legal person holds editorial responsibility for the publication of the content". Texts that the association's people review and publish need no label.

**Dates.**

- Article 50 applies from 2 August 2026 (Article 113).
- The Digital Omnibus on AI, Regulation (EU) 2026/1744 of 8 July 2026 (Official Journal of 24 July 2026), leaves Article 50 (4) unchanged.
  - Providers of systems placed on the market before 2 August 2026 have until 2 December 2026 to mark their output in machine-readable form (new Article 111 (4)).
  - From 2 December 2026, it prohibits AI systems that generate realistic intimate images of an identifiable person without consent (new Article 5 (1) (ba)).
- Breaches of Article 50 can be fined (Article 99 (4) (g)).

**Commission Guidelines on Article 50** (C/2026/6005, Official Journal C of 12 November 2026):

- **Invented people count.** "it is sufficient for simulated persons, objects, places, entities or events to resemble someone or something that exists, can plausibly exist or could have plausibly existed in reality to be considered a deep fake" (para. 113). Dragons or humans flying without aids fall outside.
- **No intent to deceive needed.** "photorealism alone is not determinative for the assessment". The assessment "does not require the intention of the deployer to deceive or mislead" (para. 114).
- **The audience counts.** The content may reach "children, the elderly, or other groups of persons with lower digital and AI literacy or general knowledge levels". Then it is enough if it would deceive that part of the audience (para. 115).
- **Small edits are no deep fake,** for example "editing background details (e.g. removing passerby), lighting adjustments, … colour correction, noise reduction or removal, improving accessibility" (para. 116).
- **The label must be visible.** Disclosures "should be understandable and perceivable by natural persons (e.g. with visible or audible labels), without them needing to rely on any specific technical tools or performing dedicated actions". And: "deployers cannot rely on the machine-readable marking embedded in the content by the provider" (para. 117).
- **"Clear" includes accessible.** "Clear" means "noticeable, easy to understand by and accessible for the natural person concerned (including persons with disabilities)" (para. 142). Article 50 "does not impose distinct or additional accessibility requirements" (para. 144).
- **No retroactive labels.** Content generated before 2 August 2026 does "not need to be marked or labelled retroactively" (para. 154).

**Code of Practice and EU icons.**

- **Code of Practice.** The final version of the Code of Practice on Transparency of AI-generated Content was published on 10 June 2026, and signing it is voluntary. In July 2026 the Commission and the AI Board assessed it as adequate.
- **EU icons.** The Commission also offers icons, "Fully AI-Generated" and "Partially AI-Modified", and using them is optional. The icons should carry alt text or an ARIA label, and stay visible when content is shared.

### 4.2 Deutscher Presserat

The association is not press. Its magazine, press releases and social media can still take the press code as a benchmark.

- **Preamble** of the Pressekodex (version of 19 March 2025): „Diese Verantwortung gilt auch für künstlich generierte Inhalte.“
- **Ziffer 2:** „Symbolfotos müssen als solche kenntlich sein oder erkennbar gemacht werden.“
- **Richtlinie 2.2 Symbolbild:** „Kann eine Illustration, insbesondere eine Fotografie, beim flüchtigen Lesen als dokumentarische Abbildung aufgefasst werden, obwohl es sich um ein Symbolbild handelt, so ist eine entsprechende Klarstellung geboten.“ This covers, among other things, „symbolische Illustrationen (nachgestellte Szene, künstlich visualisierter Vorgang zum Text etc.)“. They must be made recognisable „deutlich wahrnehmbar in Bildlegende bzw. Bezugstext“.
- **Ziffer 12:** „Niemand darf wegen seines Geschlechts, einer Behinderung oder seiner Zugehörigkeit zu einer ethnischen, religiösen, sozialen oder nationalen Gruppe diskriminiert werden.“
- **A reprimand.** In December 2023 the Presserat reprimanded the magazine LISA for unlabelled AI images of dishes: „Nach Ansicht des Presserats hätten die Bilder als symbolische Illustrationen im Sinne von Ziffer 2, Richtlinie 2.2 des Pressekodex gekennzeichnet werden müssen.“

### 4.3 Research on AI images of disability

- **Mack et al. (CHI 2024)** held eight focus groups with 25 people with disabilities. They found that "models repeatedly presented reductive archetypes for different disabilities. Often these representations reflected broader societal stereotypes and biases". Participants suggested "showing multiple, heterogeneous images for a single prompt and including the prompt with images generated".
- **Bianchi et al. (FAccT 2023)** show that widely used text-to-image models amplify demographic stereotypes. The stereotypes persist even when prompts ask for the opposite and with the providers' safeguards in place.
- **Thieme et al. (CHI 2026)** worked with disability organisations so that communities themselves define how disability should be shown in AI image generation.
- **Two preprints of 2026**, not yet peer-reviewed:
  - Tian et al. compared Stable Diffusion XL and DALL-E 3 and found "persistent representational imbalances".
  - Lichtenberg, Gatt & Masthoff built INCLUDE-BENCH, with 119,000 images from 17 models. They found that "mobility-impaired and default disability prompts predominantly yield wheelchair depictions across all models" and that "disability-conditioned generations consistently exhibit less diversity".
- **Toolbox Barrierefreie Digitalisierung** („Bilder generieren mit KI“; the Bundesfachstelle Barrierefreiheit and the Kompetenzzentrum Barrierefreiheit Volmarstein are named as partners):
  - AI-generated blind people wear sunglasses „fast verpflichtend als Erkennungszeichen“.
  - They hold the long cane more like a Nordic walking pole.
  - Its advice: „Bilder prüfen! Bilder vor der Veröffentlichung kritisch prüfen und ggf. den Prompt zur Bilderzeugung überarbeiten“.
  - Errors it lists: long canes that do not reach the ground, guide dogs held on a loose lead, sunglasses indoors, wheelchair users with backpacks on their backs instead of on the backrest.

### 4.4 Disability organisations

- **Leidmedien** offers a „Bilder-Check“, in a handout published by the Deutsches Institut für Menschenrechte. Its points include „Selbstreflexion: Will ich selbst so dargestellt werden?“, „Behinderte Menschen: aktiv statt passiv“ and „Schaffen Sie neue Bilder.“ I found no Leidmedien guidance specific to AI images.
- **Andi Weiland** of Gesellschaftsbilder.de (Sozialhelden) tested Midjourney in 2023 and got stereotyped images (reported by Barrierekompass on 10 April 2023).
- **AFP** reported on 27 March 2026 on AI images that fetishise disabled women.
  - The chief executive of Disability Rights UK, Kamran Mallick, called them "exploitation".
  - The Vitiligo Society said that presenting fictional AI people as real "crosses into the territory of misinformation".

### 4.5 C2PA content credentials

C2PA lets tools embed signed provenance data in a file. The C2PA Implementation Guidance warns: "Asset metadata (including any C2PA Manifest Store present) may be routinely removed or corrupted by legacy or non-C2PA capable platforms during distribution. This is common, for example, on social media platforms …". Content credentials therefore cannot replace a visible label, which agrees with para. 117 of the Guidelines.

### 4.6 State of the manual

D-033 changed principle 10 in `docs/marke/prinzipien.md`; this check read it on 18 December 2026. It already requires:

- that every AI image is labelled;
- that no AI image shows a real, identifiable person;
- that no AI image passes as a photo of a real event;
- that someone who lives with the impairment shown reviews any AI image of people with impairments.

These rules match the evidence. The points below add to them.

### 4.7 Conclusion: rules for AI images

1. **Label visibly, at first sight.** Every AI-generated or substantially AI-altered image gets a visible label next to it in the caption, for example „KI-generiertes Bild“. The label is real text, so screen readers read it too. Where a medium has no caption, as in social media or thumbnails, do two things:
   - start the alt text with „KI-generiertes Bild:“;
   - put the label in the text of the post.

   A machine-readable mark alone is not enough (AI Act Art. 50 (4) and (5); Guidelines para. 117 and 142; Pressekodex Richtlinie 2.2).
2. **Small edits need no label:** colour correction, cropping, light, noise reduction, removing passers-by (Guidelines para. 116). Anything that changes who is shown or what happened needs one.
3. **Never generate:**
   - real or identifiable people;
   - images that pretend to document a real event, project or member, or a quotation;
   - intimate or sexualised images of anyone. For identifiable people these are prohibited from 2 December 2026.
4. **Have people with lived experience check before publication.** If an AI image shows people with impairments, someone who lives with the impairment shown checks it (D-033). They use two lists:
   - the Leidmedien questions: „Will ich selbst so dargestellt werden?“, active rather than passive;
   - the Toolbox checks: the long cane reaches the ground, sunglasses only where plausible, the guide dog is led by its harness, the backpack hangs on the wheelchair's backrest.
5. **Choose against the stereotype.** Generate several variants and choose against the stereotype, for example not a wheelchair by default for "disability" (Mack et al.; INCLUDE-BENCH).
6. **Keep records.** For each AI image, record internally the tool, the date, the prompt and who reviewed it.
7. **Keep content credentials, but do not rely on them.** Keep the C2PA data the tool embeds and do not strip it on export. It is never the label.
8. **The EU icon is optional.** It may be added, with alt text, in addition to the text label.
9. **Texts.** AI-assisted texts that the association's people review and publish under the association's editorial responsibility need no label (Art. 50 (4), second subparagraph).

### Sources

- Regulation (EU) 2024/1689 (AI Act). https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689 (text retrieved via https://publications.europa.eu/resource/celex/32024R1689)
- Regulation (EU) 2026/1744 (Digital Omnibus on AI). https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng (text retrieved via https://publications.europa.eu/resource/celex/32026R1744)
- European Commission (2026). Guidelines on the implementation of the transparency obligations for certain AI systems under Article 50 of Regulation (EU) 2024/1689, C/2026/6005. https://publications.europa.eu/resource/celex/52026XC06005
- European Commission: Code of Practice on transparency of AI-generated content. https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content ; Commission opinion on its assessment: https://digital-strategy.ec.europa.eu/en/library/commission-opinion-assessment-code-practice-transparency-ai-generated-content
- European Commission: EU icons for labelling AI-generated content. https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content
- Deutscher Presserat: Pressekodex, version of 19 March 2025. https://www.presserat.de/pressekodex.html
- Deutscher Presserat: Rügen für Verstöße gegen die Sorgfaltspflicht und den Opferschutz (LISA, December 2023). https://www.presserat.de/presse-nachrichten-details/ruegen-fuer-verstoesse-gegen-die-sorgfaltspflicht-und-den-opferschutz.html
- Mack, K. A., Qadri, R., Denton, R., Kane, S. K., & Bennett, C. L. (2024). "They only care to show us the wheelchair": disability representation in text-to-image AI models. *Proceedings of CHI 2024*, 1–23. https://doi.org/10.1145/3613904.3642166
- Bianchi, F., Kalluri, P., Durmus, E., Ladhak, F., Cheng, M., Nozza, D., Hashimoto, T., Jurafsky, D., Zou, J., & Caliskan, A. (2023). Easily accessible text-to-image generation amplifies demographic stereotypes at large scale. *FAccT 2023*, 1493–1504. https://doi.org/10.1145/3593013.3594095
- Thieme, A., Faia Marques, R., Grayson, M., et al. (2026). Engaging communities meaningfully in defining disability representation for AI image generation. *Proceedings of CHI 2026*, 1–29. https://doi.org/10.1145/3772318.3790768
- Tian, Y., Fan, Y., Zavolokina, L., & Ebling, S. (2026). Investigating disability representations in text-to-image models. Preprint. https://arxiv.org/abs/2602.04687
- Lichtenberg, S., Gatt, A., & Masthoff, J. (2026). Beyond wheelchairs and blindfolds: Investigating disability stereotypes in T2I models with INCLUDE-BENCH. Preprint. https://arxiv.org/abs/2607.08515
- Toolbox Barrierefreie Digitalisierung: Bilder generieren mit KI. https://toolbox-barrierefrei.de/tools/bilder-generieren-mit-ki
- Leidmedien: Handout „Sprache über Behinderung“ with „Bilder-Check“, published by the Deutsches Institut für Menschenrechte. https://www.institut-fuer-menschenrechte.de/fileadmin/Redaktion/PDF/Bibliothek/Inklusive_Bibliotheken/Handout_Sprache_ueber_Behinderung_Leidmedien.pdf
- Barrierekompass (10 April 2023): KI generiert stereotype Bilder von Menschen mit Behinderung. https://barrierekompass.de/aktuelles/detail/ki-generiert-stereotype-bilder-von-menschen-mit-behinderung.html
- AFP via eNCA (27 March 2026): AI used to make fetishised images of disabled women. https://www.enca.com/lifestyle/ai-used-make-fetishised-images-disabled-women
- C2PA: Implementation Guidance. https://spec.c2pa.org/specifications/specifications/2.4/guidance/Guidance.html

---

## 5. Minimum font size

**Question.** Do WCAG 2.2, EN 301 549 or BITV 2.0 set a minimum font size on screen? The design system allows 0.875 rem (14 px) for legal footnotes only (D-037).

### 5.1 WCAG 2.2 has no minimum

WCAG 2.2 sets no minimum font size. The three criteria on text size and spacing read in full:

**1.4.4 Resize Text (AA):** "Except for captions and images of text, text can be resized without assistive technology up to 200 percent without loss of content or functionality."

**1.4.8 Visual Presentation (AAA):**

> For the visual presentation of blocks of text, a mechanism is available to achieve the following:
>
> - Foreground and background colors can be selected by the user.
> - Width is no more than 80 characters or glyphs (40 if CJK).
> - Text is not justified (aligned to both the left and the right margins).
> - Line spacing (leading) is at least space-and-a-half within paragraphs, and paragraph spacing is at least 1.5 times larger than the line spacing.
> - Text can be resized without assistive technology up to 200 percent in a way that does not require the user to scroll horizontally to read a line of text on a full-screen window.
>
> Note 1: Content is not required to use these values. The requirement is that a mechanism is available for users to change these presentation aspects. The mechanism can be provided by the browser or other user agent. Content is not required to provide the mechanism.
>
> Note 2: Writing systems for some languages use different presentation aspects to improve readability and legibility. If a presentation aspect in this success criterion is not used in a writing system, content in that writing system does not need to use that presentation setting and can conform without it. Authors are encouraged to follow guidance for improving readability and legibility of text in their writing system.

**1.4.12 Text Spacing (AA):**

> In content implemented using markup languages that support the following text style properties, no loss of content or functionality occurs by setting all of the following and by changing no other style property:
>
> - Line height (line spacing) to at least 1.5 times the font size;
> - Spacing following paragraphs to at least 2 times the font size;
> - Letter spacing (tracking) to at least 0.12 times the font size;
> - Word spacing to at least 0.16 times the font size.
>
> Exception: Human languages and scripts that do not make use of one or more of these text style properties in written text can conform using only the properties that exist for that combination of language and script.
>
> Note 1: Content is not required to use these text spacing values. The requirement is to ensure that when a user overrides the authored text spacing, content or functionality is not lost.
>
> Note 2: Writing systems for some languages use different text spacing settings, such as paragraph start indent. Authors are encouraged to follow locally available guidance for improving readability and legibility of text in their writing system.

Understanding 1.4.4 explains why: "The scaling of content is primarily a user agent responsibility." The author's responsibility "is to create web content that does not prevent the user agent from scaling the content effectively."

### 5.2 EN 301 549

**The best-practice note.** EN 301 549 V4.1.1 (2026-09, adopted on 24 August 2026) adds a note to 9.1.4.4 Resize text for the web:

> NOTE: Best practice is for the smallest text to have an x-height of at least 8 CSSpx which corresponds to an x-height of 1,2 mm, at a viewing distance of 400 mm, with no zooming or screen scaling. This is the smallest font size - not the recommended font size for body text which should be larger.

The same note appears in 4.2.2 (usage with limited vision), 10.1.4.4 (documents) and 11.1.4.4 (software). It is a note worded as best practice, without "shall", so it is not a conformance requirement. The earlier version V3.2.1 (2021) has no such note.

**Closed functionality.** Only clause 5.1.4, "Functionality closed to text enlargement", makes size a requirement: text must be displayed "in such a way that the x-height of the text is at least 16 CSSpx". This applies only to closed functionality, not to web pages. V3.2.1 asked there for a capital "H" of at least 0.7 degrees.

**Measured in Inter 4.1.** The x-height is 1118 of 2048 units, that is 0.546 em (OS/2 `sxHeight` of `InterVariable.ttf`).

| Font size | x-height | Note met (≥ 8 CSS px) |
| --- | --- | --- |
| 14 px (0.875 rem, `fine`) | 7.64 px | no |
| 15 px (0.9375 rem) | 8.19 px | yes |
| 16 px (1 rem) | 8.73 px | yes |
| 18 px (1.125 rem, `body`) | 9.83 px | yes |

An x-height of 8 px needs a font size of 14.65 px (0.916 rem).

### 5.3 BITV 2.0

BITV 2.0, last amended on 24 October 2023, applies to federal public bodies, not to the association. For content, it relies on the harmonised European standards (§ 3) and sets no font size of its own.

Its only number concerns the explanations in Leichte Sprache that public websites must offer (§ 4 and Anlage 2, Teil 2):

- **Nr. 9:** „Es sind klare Schriftarten mit deutlichem Kontrast und mit einer Schriftgröße von mindestens 1.2 em (120 Prozent) zu verwenden. Wichtige Informationen und Überschriften sind hervorzuheben. Es sind maximal zwei verschiedene Schriftarten zu verwenden.“
- **Nr. 10:** „Texte werden linksbündig ausgerichtet. Jeder Satz beginnt mit einer neuen Zeile. Der Hintergrund ist hell und einfarbig.“

1.2 em of the 16 px default is 19.2 px, more than our 18 px body text. This is a benchmark for the Leichte Sprache pages (D-032). The rule of a light, plain background also bears on dark mode for those pages.

### 5.4 European Accessibility Act

Directive (EU) 2019/882, Annex I, asks for information "presented in fonts of adequate size and suitable shape, taking into account foreseeable conditions of use, and using sufficient contrast, as well as adjustable spacing between letters, lines and paragraphs". It gives no number.

### 5.5 Conclusion

- **D-037 is right about the rules.** WCAG 2.2 sets no minimum font size, and neither do BITV 2.0 (for general content) nor the European Accessibility Act.
- **EN 301 549 V4.1.1 asks for a little more, as best practice.** It recommends an x-height of at least 8 CSS px for the smallest text. In Inter, 14 px gives 7.64 px and 15 px (0.9375 rem) gives 8.19 px. Raising `fine` from 0.875 rem to 0.9375 rem would follow the note at almost no cost in space. It would change D-037, so it is for the association to decide.
- **Leichte Sprache pages.** BITV's 1.2 em (at least 19.2 px) is the benchmark. 1.25 rem (20 px) would meet it.

### Sources

- W3C (2024). Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/
- W3C. Understanding SC 1.4.4 Resize Text. https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- W3C. Understanding SC 1.4.8 Visual Presentation. https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
- W3C. Understanding SC 1.4.12 Text Spacing. https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- ETSI EN 301 549 V4.1.1 (2026-09). https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf
- ETSI EN 301 549 V3.2.1 (2021-03). https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf
- Barrierefreie-Informationstechnik-Verordnung (BITV 2.0). https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html
- Directive (EU) 2019/882 (European Accessibility Act). https://publications.europa.eu/resource/celex/32019L0882
- Inter 4.1 (font files used for the x-height). https://github.com/rsms/inter/releases

---

## 6. Claims in the manual found wrong or imprecise

Line numbers as of 18 December 2026; other agents are editing some of these files.

| # | Where | Claim | Finding | Fix |
| --- | --- | --- | --- | --- |
| 1 | `docs/marke/logo.md` 249; `docs/marke/motive.md` 216 | „Fahrerlaubnis-Verordnung, § 2 (Abzeichen blinder Verkehrsteilnehmer)“ | The heading is „Eingeschränkte Zulassung“. The sign belongs to all physically disabled road users. | Cite „§ 2 Eingeschränkte Zulassung, Absatz 2 und 3“ (§ 1). |
| 2 | `logo.md` 16; `motive.md` 129 | „das Verkehrsschutzzeichen blinder Menschen“ | In law it is for all „Körperlich Behinderte“; it is best known as the sign of blind people. | Wording in § 1. |
| 3 | `research/color-contrast.md` 97 and takeaway 9 (line 19) | Haigh 2013 and Wilkins support rules on large yellow areas and high-chroma edges | Not supported: both studies are about stripes and gratings. | Replacement text in § 2. |
| 4 | `docs/marke/farben.md` 185 | „Große gelbe Flächen … empfinden viele Menschen als grell. Streifen und Kanten …“ | The glare claim has no source. „Kanten“ is not supported. The migraine and epilepsy part rests on Wilkins 1984 and concerns stripes. | Drop or reframe the glare claim (D-038); wording in § 2. |
| 5 | `farben.md` 348; `motive.md` 214 | Haigh et al. (2013) without pages or DOI | Incomplete | Add „47–53“ and https://doi.org/10.1016/j.visres.2013.07.003. |
| 6 | `logo.md` 85 | „Setze das Logo dort groß ein, mindestens 160 px oder 45 mm breit mit Namen.“ | Size does not make up for contrast; at 160 px the foot is 1.4 px wide. The line contradicts line 155. | Use the white logo on navy, or a variant in blue-400 (§ 3.7). |
| 7 | `logo.md` 88 | „WCAG verlangt für Logos keinen Mindestkontrast.“ | True in the letter. But WCAG encourages a variant with enough contrast, and it does not exempt a low contrast that the author chose. | Add this. |
| 8 | `farben.md` 357; `research/color-contrast.md` 50 | DBSV (2016) cited without a link | The values are correct. | Add the URL from § 3.5. |

For decision, not an error: the 14 px of `fine` (D-037; `docs/marke/typografie.md` lines 62 and 75) is below the informative best-practice note of EN 301 549 V4.1.1 (§ 5).

---

## 7. Not confirmed

- **The orientation of the three dots.** No official German definition was found. The Austrian ÖNORM V 2106:2025 may define it, but it is paywalled and was not seen.
- **A position of the DBSV** on the sign in logos or designs. None was found; the association could ask.
- **The size diagrams in DIN 32975.** They are in an annex of the standard, which was not seen (D-038).
- **Pelli-Robson norm values.** They were not used, because the primary sources could not be retrieved.
- **EN 301 549 V4.1.1 in the Official Journal.** Whether it has been cited there yet was not checked. It does not affect § 5, because the note is informative either way.
- **The current C2PA version.** The C2PA website lists specification versions up to 2.5 but offers 2.3 for download. The version does not affect the rules in § 4.7.
