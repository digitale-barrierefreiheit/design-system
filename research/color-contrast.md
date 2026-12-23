# Research digest: color, contrast and accessibility

*Digitale Barrierefreiheit e.V. design system. Research status: 17 December 2026. Author: research agent; for review by the association.*

**Method.** Contrast values come from a script (WCAG 2.x relative luminance; APCA-W3 0.0.98G-4g constants, as in the `apca-w3` reference code). OKLCH values use Björn Ottosson's OKLab. Color-vision-deficiency (CVD) simulations use the Machado, Oliveira & Fernandes (2009) matrices at severity 1.0. CMYK values come from LittleCMS 2 (WASM build) with the official ECI ICC profiles, sRGB → CMYK, relative colorimetric with black-point compensation. Nearest Pantone/HKS swatches were found by CIEDE2000 against Adobe colour-book Lab data (PANTONE+ V3, 2014). Nearest RAL swatches were found by CIEDE2000 against published screen approximations. **Every print value in this document must be checked against a print-shop proof.** The scratch scripts were temporary and are not part of the repository.

---

## 1. Summary: the 11 key takeaways

1. **WCAG 2.2 AA is the legal baseline, and EN 301 549 now points to it.** WCAG 2.2 has been ISO/IEC 40500:2025 since October 2025. EN 301 549 V4.1.1, published in September 2026, adopts WCAG 2.2. It is not yet cited in the EU Official Journal: the expected date has slipped from 30 Nov / 16 Dec 2026 to about 22 Jan 2027. Design to WCAG 2.2 AA everywhere and AAA (7:1) for body text.
2. **APCA is not a standard.** The WCAG 3 Working Draft of 10 September 2026 says the contrast measure is "to be determined". Use APCA only as a **second, advisory check**, mainly to catch weak light-on-dark text in dark mode. Never use it to justify a pair that fails WCAG 2.
3. **The existing palette already forms a clean OKLCH ramp.** blue `#1d71b8` = L 53.7 %, blue-dark = 44.1 %, navy = 36.1 %, navy-dark = 28.7 % (all at hue ≈ 250). blue-light (79.8 %) and blue-pale (95.9 %) shift slightly towards cyan (hue ≈ 243). This can be formalized as a 50–950 scale with almost no change to the website (§3.2).
4. **Brand blue `#1d71b8` is not a body-text color on white.** It reaches 5.11:1 (AA only) and only 4.54:1 on blue-pale. Body text and links should use **blue-700 `#11558e`** (7.74:1) or navy. Use `#1d71b8` for surfaces with white text (5.11:1), large type, icons and UI.
5. **Yellow never carries text or meaning on a light background** (1.24:1 on white). On navy, anthracite or near-black it is excellent: 8.7–14.2:1. Yellow on blue is 4.12:1, which is enough for large text and UI only. The brand's two signature colors together are therefore a *large/graphic* pairing, not a reading pairing.
6. **Blue/yellow is the most CVD-robust color axis there is.** It survives protan, deutan and achromat simulation through its luminance difference of 4.1:1. This is a real strength of the brand. Red/green status colors are the weak spot: no hue choice made error, success and info separable for all CVD types in our simulations. **Icons and text are mandatory.**
7. **Okabe–Ito and cividis already contain our brand.** Okabe–Ito blue `#0072B2` and yellow `#F0E442` are near-twins of our blue and yellow. Cividis runs from dark blue to yellow, like the website's blue→yellow divider. The data-visualization palette can be "ours" and still follow the evidence.
8. **Dark mode is an option, not the default.** Positive polarity (dark text on light) gives better reading performance (strong evidence). Some low-vision readers, especially with media opacities, read better in negative polarity (moderate evidence). Keep the `#18191b` background, never pure black, and use off-white text (`#e3e3e3`, 13.7:1). Desaturate and lighten accents in dark mode.
9. **Avoid high-contrast stripe patterns and dense patterns of strongly different colours** (Wilkins' pattern-glare research; Haigh et al. 2013; Penacchio et al. 2021; moderate to strong evidence). The logo's ring segments must not become yellow/black or blue/white stripe textures. The studies tested stripes, gratings and pictures, not large uniform areas; the limit of 10 % yellow per area (D-037) is a design rule that keeps yellow an accent, not a finding of this research (corrected after Review 1, `review-1-evidence.md` § 2). **Colored overlays / Irlen lenses: evidence is weak; do not promote them.**
10. **Forced colors / Windows contrast themes remove `box-shadow` and background colors.** Focus rings must use `outline`. Every control needs a real (or transparent) border. The website's current focus ring is anthracite outline + yellow shadow; in dark mode the outline is nearly invisible (1.33:1), so the shadow carries all the visibility. Use a two-tone outline instead (§3.4).
11. **Print: the logo was almost certainly built in CMYK on ISO Coated v2 (FOGRA39).** Clean builds predict it within ΔE00 ≈ 1–2: blue ≈ C88 M50 Y0 K0, yellow ≈ C5 M0 Y100 K0, logo gray = K85, `#e3e3e3` = K15. On uncoated paper, blue, navy and anthracite fall out of gamut (ΔE00 7–14). Use a Pantone spot color for the blue if uncoated quality matters. Nearest Pantone: 2175 U / 2383 C; nearest RAL: 5015 Himmelblau.

---

## 2. Findings by topic

### 2.1 WCAG 2.2 contrast criteria — evidence quality: normative standard

| SC | Level | Requirement (short) | Implication for us |
|---|---|---|---|
| 1.4.1 Use of Color | A | Color is not the only means of conveying information. Links inside body text need a non-color cue, or 3:1 lightness contrast against the surrounding text (technique G183 as updated on 27 July 2026, which no longer asks for an extra cue on hover and focus). | Underline links in running text (the website already does this). Status always needs an icon plus a word. Charts need labels or patterns. |
| 1.4.3 Contrast (Minimum) | AA | Text 4.5:1. Large text 3:1 (≥ 24 px, or ≥ 18.66 px bold). | Floor for everything. |
| 1.4.6 Contrast (Enhanced) | AAA | Text 7:1. Large text 4.5:1. | Our target for body text. |
| 1.4.11 Non-text Contrast | AA | 3:1 for UI component boundaries/states and for graphics needed for understanding. | Input borders, icons, chart marks, focus rings. |
| 2.4.7 Focus Visible | AA | A visible keyboard focus indicator. | Never `outline: none` without a replacement. |
| 2.4.11 Focus Not Obscured (Minimum) | AA | The focused item is not *entirely* hidden by author content (sticky header, cookie banner). | Sticky bars need `scroll-padding`. |
| 2.4.12 Focus Not Obscured (Enhanced) | AAA | No part is hidden. | Target. |
| 2.4.13 Focus Appearance | AAA | Indicator area ≥ a 2 CSS px perimeter of the component, and ≥ 3:1 change of contrast between focused and unfocused pixels. | Adopt as our rule: a 2–3 px solid outline. |

Note: in early WCAG 2.2 drafts, "Focus Appearance" was numbered 2.4.11 at AA. In the final Recommendation it is 2.4.13 at AAA, and 2.4.11 is "Focus Not Obscured". Third-party material often mixes the two up.

Sources: W3C, WCAG 2.2 (2023, updated 12 Dec 2024), https://www.w3.org/TR/WCAG22/; W3C, Understanding Focus Appearance, https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html; W3C news, ISO/IEC 40500:2025 (21 Oct 2025), https://www.w3.org/WAI/news/2025-10-21/wcag22-iso; AccessibleEU, EN 301 549 v4.1.1 update (7 Sep 2026), https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en; Deque (2026) on the citation date moving to 22 Jan 2027, https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/. *Verify the Official Journal status on EUR-Lex before publishing statements about legal force.*

**German print and signage standard (relevant for events, exhibitions and signage).** DIN 32975:2009-12 uses the Michelson contrast K = (L₁ − L₂)/(L₁ + L₂). It requires:
- K ≥ 0.7 for written/graphic information and warnings, which is a luminance ratio of about 5.7:1;
- K ≥ 0.8 for black/white presentations, about 9:1;
- K ≥ 0.4 for orientation elements;
- a reflectance of at least 0.5 for the lighter surface.

Source: DBSV, *Kontrastreiche Gestaltung öffentlich zugänglicher Gebäude* (2016), https://www.diearchitekten.org/fileadmin/news/user_upload/2016_05_30_Broschuere_kontrastreiche_gestaltung.pdf. For signage this is stricter than WCAG AA and needs matte surfaces. Evidence quality: normative.

### 2.2 APCA and WCAG 3: status December 2026 — evidence: moderate (APCA's psychophysics); normative status: none

- The WCAG 3.0 Working Draft of 10 Sep 2026 has the requirements "Text contrast sufficient (minimum)" and "(enhanced)". Both say "meets @@[contrast measure to be determined]", with the note "The contrast algorithm used in WCAG 3 is yet to be determined". The draft expects a size/weight factor. It says a separate red/green CVD requirement may be needed. W3C still describes "several years of work" before WCAG 3 is final. APCA was in the 2021 draft and was removed in 2023. https://www.w3.org/TR/wcag-3.0/
- APCA (Myndex) is maintained independently. Its Readability Criterion "Bronze simple mode" sets:
  - body text: Lc 75 minimum, Lc 90 preferred;
  - other content text: Lc 60;
  - large or heavy text: Lc 45;
  - spot or non-content text: Lc 30;
  - non-text: Lc 15 (the invisibility point).

  The ARC pages call themselves beta. https://a11yreadtech.github.io/ARC/tests/bronze-simple-mode, https://github.com/Myndex/SAPC-APCA
- **Why APCA is still useful:** it is polarity-aware. In our data, light blue `#8cc4f0` on navy passes WCAG AA at 5.81:1 but reaches only Lc −58 (below the Lc 60 threshold for content text). Text in dark mode really does need more margin than WCAG 2 suggests.
- **Recommendation:** WCAG 2.2 is binding. APCA is reported alongside as a "second opinion". In dark mode, body text should reach |Lc| ≥ 75 in addition to ≥ 7:1.

### 2.3 Color vision deficiencies — evidence: strong

- **Prevalence** (Northern European ancestry), per Birch 2012 and Sharpe et al. 1999:
  - Red-green CVD affects about 8 % of males and 0.4–0.5 % of females.
  - Among males: deuteranomaly ≈ 5 %, deuteranopia ≈ 1 %, protanomaly ≈ 1 %, protanopia ≈ 1 %.
  - Congenital tritan defects are rare (estimates range from 1:10,000 to 1:50,000; the figure is imprecise).
  - Achromatopsia ≈ 1:30,000.

  Sources: Birch, J. (2012), JOSA A 29(3), https://doi.org/10.1364/JOSAA.29.000313; Sharpe, Stockman, Jägle & Nathans (1999), *Color Vision: From Genes to Perception*, Cambridge UP.
- **Acquired blue-yellow (tritan-like) loss is common in older people.** It comes from lens yellowing and from diabetes, glaucoma and cataract. The aging lens absorbs short wavelengths (Pokorny, Smith & Lutze 1987, Applied Optics 26(8), https://doi.org/10.1364/AO.26.001437). For our audience this matters more than congenital tritanopia. Navy vs near-black, and pale yellow vs white, become hard to tell apart.
- **Simulation results for our brand** (Machado et al. 2009, https://doi.org/10.1109/TVCG.2009.113):
  - Blue vs yellow stays separated under every simulation. Contrast ratio 3.5–4.5; OKLab ΔE 39–51 (×100) under protan, deutan, tritan and achromat.
  - Yellow vs white collapses to ΔE 7–10 under tritan/achromat. A yellow element on white is therefore invisible to some users, not just low in contrast.
  - Navy `#0d3f6b` vs `#18191b`: ΔE 15–18, contrast 1.63:1. Never use the two to encode a difference.
  - Status colors (error red, warning amber, success teal-green, info blue): we tested eight success variants (hue 130–165, L 55–62 %). Every variant left at least one pair below a ΔE of 10 under deutan, tritan or achromat. **No hue choice makes four status colors safe without icons and text.**

### 2.4 Dark mode — evidence: strong (polarity), moderate (halation mechanism), weak (most "best practice" numbers)

- **Positive polarity advantage.** Dark text on a light background gives better proofreading and legibility, especially for small text and for older adults. The proposed mechanism is the smaller pupil, which gives sharper retinal images. Sources:
  - Piepenbrock, Mayr, Mund & Buchner (2013), Ergonomics 56(7), https://doi.org/10.1080/00140139.2013.790485;
  - Piepenbrock, Mayr & Buchner (2014), Human Factors 56(5), https://doi.org/10.1177/0018720813515509;
  - Dobres et al. (2016), Ergonomics 59(10), https://pmc.ncbi.nlm.nih.gov/articles/PMC5213401: black-on-white was more legible in a dim room;
  - Dobres, Chahine & Reimer (2017), Applied Ergonomics 60: negative polarity under dark ambient light was the weakest condition, https://pubmed.ncbi.nlm.nih.gov/28166901/.
- **Low vision exception.** Some readers with cloudy ocular media (e.g. cataract) read faster with reversed polarity, because light scatter is reduced (Legge, Rubin, Pelli & Schleske 1985, Vision Research 25(2), https://doi.org/10.1016/0042-6989(85)90118-X). The evidence-based answer is to offer both modes and respect `prefers-color-scheme`.
- **Halation / astigmatism.** About 40 % of adults have astigmatism of 0.5 D or more (Hashemi et al. 2018, J Curr Ophthalmol 30(1), https://doi.org/10.1016/j.joco.2017.08.009). A dilated pupil in a dark interface increases aberrations, and bright thin strokes "bloom". This is plausible optics with little direct UX testing. The resulting practice: no pure white on pure black, slightly heavier text weights in dark mode, and lighter, desaturated accents.
- **Pure black vs dark gray.** Material Design recommends `#121212` for dark surfaces, with elevation shown by lighter surfaces rather than shadows, and lighter, desaturated (200-level) accents (https://m2.material.io/design/color/dark-theme.html). Apple uses dimmer "base" and lighter "elevated" backgrounds (https://developer.apple.com/design/human-interface-guidelines/dark-mode). Our `#18191b` (OKLCH L 21 %) is in line with this. These are practitioner guidance (weak/moderate evidence) but consistent with each other.
- **Energy.** OLED dark mode saves only 3–9 % battery at typical brightness, and up to about 40 % at 100 % brightness (Dash & Hu 2021, MobiSys, https://doi.org/10.1145/3458864.3467682). "Dark mode saves lots of energy" is overstated.

### 2.5 Visual discomfort, pattern glare, yellow — evidence: moderate–strong (stripes), moderate (chromatic), weak/myth (overlays)

- **Striped patterns.** Stripes with high contrast, a duty cycle of about 50 % and a spatial frequency of about 3 cycles/degree cause discomfort and illusions. In susceptible people (migraine, photosensitive epilepsy) they can trigger symptoms (Wilkins et al. 1984, Brain 107(4), https://doi.org/10.1093/brain/107.4.989). Lines of text are themselves striped; wider line spacing reduces the effect (Wilkins & Nimmo-Smith 1987, Ophthalmic Physiol Opt 7(3)). Images whose Fourier energy departs from natural-image statistics are rated uncomfortable (Penacchio & Wilkins 2015, Vision Research 115).
- **Chromatic discomfort.** Gratings whose bars differ in chromaticity but not in luminance are rated more uncomfortable, and raise the haemodynamic response of the visual cortex more, the further apart the two colours lie in the CIE 1976 UCS diagram (Haigh et al. 2013, *Vision Research* 89, 47–53, https://doi.org/10.1016/j.visres.2013.07.003; healthy students, gratings of about 2 cycles per degree). In pictures, the average local chromaticity difference predicts discomfort (Penacchio et al. 2021, *Frontiers in Neuroscience* 15, 711064, https://doi.org/10.3389/fnins.2021.711064). Both support avoiding dense patterns of strongly different colours, such as the logo's ring segments repeated as a blue-and-yellow texture. Neither tested large uniform areas or single edges. The limit of 10 % yellow per area (D-037) is a design rule that keeps yellow an accent. (Corrected after Review 1: an earlier version claimed that this research supports the impression that large yellow areas glare; it does not, see `review-1-evidence.md` § 2.)
- **Colored overlays / "Irlen syndrome".** Systematic reviews find no reliable evidence that colored overlays or lenses improve reading:
  - Griffiths, Taylor, Henderson & Barrett (2016), Ophthalmic Physiol Opt 36(5), https://doi.org/10.1111/opo.12316;
  - Suttle, Lawrenson & Conway (2018), Clin Exp Optom 101(4), https://doi.org/10.1111/cxo.12676.

  **Myth / weak evidence.** Do not advertise "dyslexia colors". The defensible alternative is to let users change colors: high-contrast modes, browser and reader settings (cf. WCAG 1.4.8 AAA).
- **Background tints.** Rello & Bigham (2017, ASSETS, https://doi.org/10.1145/3132525.3132546; n = 341, 89 with dyslexia) found warm backgrounds (peach, orange, yellow) gave slightly better reading than cool ones (blue, blue-gray, green), for readers with and without dyslexia. This is a single online study (weak–moderate evidence). It is a mild argument against large blue-pale reading areas and for white or a very slightly warm paper tone in long documents.

### 2.6 Forced colors, increase contrast, OS settings — evidence: normative/platform documentation

- **Windows contrast themes (CSS `@media (forced-colors: active)`).** The browser replaces colors with system colors: `Canvas`, `CanvasText`, `LinkText`, `ButtonFace`, `ButtonText`, `ButtonBorder`, `Highlight`, `HighlightText`, `GrayText`, `Field`, `Mark` and others. **`box-shadow` and `text-shadow` are removed.** Background colors are flattened. Background images remain. `forced-color-adjust: none` opts an element out; use it only for things like color swatches and the logo. Supported in Chromium and Firefox; Safari does not support it. Specification: W3C CSS Color Adjustment Module Level 1, https://www.w3.org/TR/css-color-adjust-1/; MDN, https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors.
- **`prefers-contrast: more | less | custom`.** On macOS and iOS, "Increase Contrast" maps to `more`. Apple describes where people find it: https://support.apple.com/de-de/guide/iphone/iph3e2e1fb0/ios and https://support.apple.com/de-de/guide/mac-help/unac089/mac (read on 2026-12-23). On Linux, Chromium and Firefox follow the setting of the desktop, `contrast` in the namespace `org.freedesktop.appearance` of the XDG settings portal, which GNOME fills, for example.
- **iOS/iPadOS.** Platform settings: Increase Contrast (SwiftUI `colorSchemeContrast == .increased`; asset-catalog "High Contrast" color variants), Differentiate Without Color, Reduce Transparency, Smart Invert (images need `accessibilityIgnoresInvertColors`), Button Shapes. Reference: https://developer.apple.com/documentation/swiftui/colorschemecontrast
- **Android.**
  - Android 14 (API 34) added a system contrast level, read via `UiModeManager.getContrast()`, which returns −1 to 1. Material 3 generates standard, medium and high-contrast schemes.
  - People find the three levels („Standard“, „Mittel“, „Hoch“) since Android 15 on the page „Farbkontrast“ in the settings under „Display“; in the source of Android 14 only the interface for apps exists. Manufacturers may place it elsewhere. Source code of the settings of Android 14, 15 and 16 (`res/xml/display_settings.xml`, `res/values-de/strings.xml`), read on 2026-12-23: https://android.googlesource.com/platform/packages/apps/Settings
  - Websites learn less than apps: Chrome and Firefox report `prefers-contrast: more` only at the highest of the three levels (`getContrast()` returns 1) or with the setting for high-contrast text. Source code of both, read on 2026-12-22: Chromium, `AccessibilityStateDelegateImpl.java`, https://github.com/chromium/chromium/blob/main/ui/accessibility/android/java/src/org/chromium/ui/accessibility/AccessibilityStateDelegateImpl.java; Firefox, `GeckoSystemStateListener.java`, https://github.com/mozilla-firefox/firefox/blob/main/mobile/android/geckoview/src/main/java/org/mozilla/gecko/GeckoSystemStateListener.java.
  - **Android 16 replaced "High contrast text" with "Outline text"**, which draws a contrasting outline around text (https://developer.android.com/about/versions/16/features). In German the setting is called „Text mit hohem Kontrast“ up to Android 15 and „Text mit Kontur“ from Android 16 on (https://support.google.com/accessibility/android/answer/11183305?hl=de, read on 2026-12-23). It is the same switch under a new name: in the source of the settings of Android 15 and 16 it has the key `toggle_high_text_contrast_preference`, and browsers ask for it in the same way.
  - An app need not ask for this setting: "You need to query this only if you application is doing its own rendering and does not rely on the platform rendering pipeline" (`AccessibilityManager.isHighContrastTextEnabled()`, public since API 36, https://developer.android.com/reference/android/view/accessibility/AccessibilityManager#isHighContrastTextEnabled()).
  - Color correction and color inversion also exist.
- **Who needs more contrast.** That people with low vision need more is measured; how much a set of colors for them needs is not.
  - Rubin & Legge (1989) let 19 people with low vision read at falling contrast: "In 16 of 19 cases, critical contrasts were higher for low-vision observers than for normal observers (averaging 3.9 times higher)". The critical contrast is the one at which the reading rate drops to half. **Moderate** (few people, very large letters). https://doi.org/10.1016/0042-6989(89)90175-2
  - Crossland & Rubin (2012) compared the contrast of texts with the contrast sensitivity of 2,520 people aged 65 to 84. A text on a monitor had enough contrast for 98 % of them to read it with high fluency, but 29.6 % "were still unlikely to be able to read this text with optimal fluency". Calculated, not observed. https://doi.org/10.1097/OPX.0b013e318264cc62
- **What standards and platforms ask** (read on 2026-12-23).
  - EN 301 549 V4.1.1 (2026-09), clause 11.7: the user interface of an app "shall follow the values of the user preference settings for documented platform accessibility features"; contrast and text size are among the examples (note 6), and further values in the app are fine as long as one mode follows the system (note 5). Clause 9.7 asks web pages not to "explicitly override" such settings. https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf
  - Apple: "If you offer your own in-app setting, it should either support similar functionality to the systemwide settings, or offer more granular user interface customization." https://developer.apple.com/help/app-store-connect/manage-app-accessibility/sufficient-contrast-evaluation-criteria/
  - Material 3 raises contrast in two steps, for the medium and the high level of Android: text from 7 to 11 and 21 : 1, secondary text from 4.5 to 7 and 11, links and buttons from 4.5 to 7 and 7, outlines from 3 to 4.5 and 7, quiet lines from 1 to 3 and 4.5 (`ContrastCurve` in the color specification of 2021). https://github.com/material-foundation/material-color-utilities
- **Implication.** Every color token set needs a **high-contrast variant** (`prefers-contrast: more`, iOS increased, Android high). Light and dark mode have one since 2026-12-23 (D-088). Both come close to what Material asks for at its high level or exceed it, except for running text, which Material turns black or white; halation speaks against that (section 2.4). What is not available stays quiet on purpose, or it would look available. Every component must still make sense with its colors replaced (borders, outlines, icons with `currentColor`).

### 2.7 Color psychology — evidence: mostly weak–moderate; several myths

- **Color-in-context theory.** The meaning of a color depends on context. Many single effects are fragile and the field is "in its infancy" (Elliot & Maier 2012, Adv Exp Soc Psychol 45, https://doi.org/10.1016/B978-0-12-394286-9.00002-0; Elliot & Maier 2014, Annu Rev Psychol 65, https://doi.org/10.1146/annurev-psych-010213-115035). Well-publicized effects have failed replication, such as "red impairs test performance" and "red boosts attractiveness". Treat specific behavioral claims as **weak**.
- **Blue → competence and trust.** Blue in logos was associated with competence (Labrecque & Milne 2012, J Acad Mark Sci 40, https://doi.org/10.1007/s11747-010-0245-y). Blue is the most widely preferred hue, which an ecological account explains through associations with sky and clean water (Palmer & Schloss 2010, PNAS 107(19), https://doi.org/10.1073/pnas.0906172107). These associations are **moderate** evidence, not causal "trust generators".
- **Yellow → joy and attention.** Across 30 nations, yellow is reliably associated with joy (Jonauskaite et al. 2020, Psychol Sci 31(10), https://doi.org/10.1177/0956797620948810). The association is stronger in rainy, high-latitude countries such as Germany (Jonauskaite et al. 2019, J Environ Psychol 66, https://doi.org/10.1016/j.jenvp.2019.101350). Yellow's attention value comes mainly from its luminance: it gives maximum contrast with black, as in hazard signs (ISO 3864 / DIN EN ISO 7010) and the blind armband. **Moderate.**
- **Dark yellows are disliked.** In Palmer & Schloss (2010), dark yellow (olive or brown) was the *least* preferred color. Darkening our yellow at constant hue produces olive (`#a19501`, `#817701`). Our dark yellow steps therefore shift towards amber (§3.2). **Moderate.**
- **Myths to avoid in the manual:** "blue lowers blood pressure", "yellow makes babies cry or causes anxiety", "color X increases conversions by Y %". These are unsupported.

### 2.8 Status colors — evidence: strong (CVD), normative (WCAG 1.4.1)

These are proposed and computed, not yet tested with users. Text values are measured on white or the status background (light mode) and on `#18191b` (dark mode).

| Role | Text, light | UI/icon, light | Background, light | Text, dark | Non-color cue |
|---|---|---|---|---|---|
| Error | `#a51e24` (7.47:1; 6.60:1 on its bg) | `#cc2827` (5.38:1) | `#ffedeb` | `#f8a49d` (9.04:1) | ✕ or "!" icon plus the word "Fehler" |
| Warning | `#854a00` (7.05:1; 6.39:1 on its bg) | `#d38401` (2.97:1, **too light for UI**; use only as fill behind dark text or icon) | `#fff3d3` | `#fec766` (11.4:1) | ⚠ triangle plus "Achtung" |
| Success | `#02684a` (6.81:1; 6.21:1 on its bg) | `#038660` (4.58:1) | `#e2faee` | `#79dbb2` (10.6:1) | ✓ plus "Erledigt / Gespeichert" |
| Info | `#11558e` (7.74:1; 6.87:1 on its bg) | `#1d71b8` (5.11:1) | `#e8f3fc` | `#8cc4f0` (9.44:1) | "i" in a circle plus "Hinweis" |

- Status text on its own tinted background lands at 6.2–6.9:1. That is AA, not AAA. For AAA in alert bodies, use anthracite body text and the status color only for the icon and title.
- Success is a bluish green (hue 165, Okabe–Ito style), which keeps it further from error red under deutan simulation. It is confusable with info blue under tritan simulation (ΔE ≈ 3), which is one more reason icons and labels are required.
- Warning deliberately avoids brand yellow. Yellow is the brand's joyful accent, and an amber warning keeps "brand highlight" and "caution" apart.

### 2.9 Data-visualization palettes — evidence: strong

- **Okabe & Ito (2008), "Color Universal Design"**: https://jfly.uni-koeln.de/color/
- **Paul Tol (2021), *Colour Schemes*, SRON**: https://personal.sron.nl/~pault/ (his "high-contrast" scheme is blue `#004488`, yellow `#DDAA33`, red `#BB5566`, and works for CVD and in grayscale)
- **cividis, a blue→yellow map optimized for CVD**: Nuñez, Anderton & Renslow (2018), PLoS ONE 13(7), https://doi.org/10.1371/journal.pone.0199239
- **Against rainbow/jet color maps**: Crameri, Shephard & Heron (2020), Nat Commun 11, https://doi.org/10.1038/s41467-020-19160-7

**Proposed categorical palette** ("Okabe–Ito, Verein edition"), in order of use:
1. blue `#1d71b8`
2. orange `#e69f00`
3. sky `#56b4e9`
4. bluish green `#009e73`
5. vermillion `#d55e00`
6. reddish purple `#cc79a7`
7. anthracite `#2f3033`
8. yellow `#fcea10`, **dark backgrounds only**

Minimum pairwise OKLab ΔE (×100) in simulation:
- normal vision: 15.6 (orange/vermillion);
- protan: 9.6 (green/purple);
- deutan: 7.5 (green/purple);
- tritan: 8.4 (blue/green).

**Do not use green and purple as an adjacent pair.** Orange, sky, yellow and purple are below 3:1 on white. In light mode they need direct labels, a dark outline or a 1 px separator. That is acceptable under 1.4.11 only if the information is also available as text.

**Sequential:** a single-hue blue scale (blue-100 → blue-900).
**Diverging:** blue-700 ↔ neutral-100 ↔ amber (yellow-700).
**"Brand heatmap":** an OKLab ramp from navy-dark to yellow (`#0a2c4b #304b53 #546857 #7c8857 #a6a951 #cfc842 #fcea10`), essentially a brand cividis. The olive midtones are the price of perceptual uniformity, so use it for continuous data only.

### 2.10 Print color management — evidence: strong method; values to be verified by print-shop proof

Target Lab (D50) of the sRGB values:

| Color | L* | a* | b* |
|---|---|---|---|
| `#1d71b8` | 45.7 | −4.5 | −45.2 |
| `#fcea10` | 92.0 | −7.3 | 88.2 |
| `#2f3033` | 19.9 | 0.1 | −2.1 |
| `#4a4a49` | 31.4 | −0.2 | 0.6 |
| `#e3e3e3` | 90.2 | 0 | 0 |
| `#0d3f6b` | 25.4 | −2.6 | −30.8 |

Profiles: ECI, https://www.eci.org/en/downloads (PSOcoated_v3.icc, PSOuncoated_v3_FOGRA52.icc, ISOcoated_v2_eci.icc).

| Color | Automatic conversion, rel. col. + BPC: FOGRA51 / FOGRA52 / FOGRA39 | **Proposed clean build** (ΔE00 predicted, FOGRA51 / FOGRA52 / FOGRA39) | Pantone (ΔE00) | HKS (ΔE00) | RAL (screen approx.) |
|---|---|---|---|---|---|
| blue `#1d71b8` | 83/49/0/0 · 90/46/0/0 (**ΔE 7.3: out of gamut**) · 84/49/1/0 | **C88 M50 Y0 K0** (0.7 / 7.7 / 0.7) | 2383 C (2.5), 285 C (3.8); **2175 U (1.4)**, 300 U (3.4) | 39 N (3.0); 39 K (8.5, poor) | **5015 Himmelblau** (≈1.4) |
| yellow `#fcea10` | 4/1/88/0 · 2/0/91/0 · 4/0/90/0 | **C5 M0 Y100 K0** (1.5 / 2.5 / 1.3) | **3945 C (1.7)**, 107 C (2.7); **3965 U (0.8)**, 102 U (1.5) | 2 K (5.3), 2 N (3.7) | 1016 Schwefelgelb (≈3.7) |
| anthracite `#2f3033` | 66/55/43/68 · 73/57/38/68 · 73/62/55/65 | **C60 M50 Y40 K80** (3.2 / 13 / 1.7) | 426 C (3.3); uncoated: none (≥ 10) | 88 K (6.6) | **7021 Schwarzgrau** (≈2.2) |
| logo gray `#4a4a49` | 57/48/43/54 · 61/49/38/50 · 63/52/52/50 | **K85** (2.5 / 10.4 / 1.9) | 2336 C (2.2); 419 U (5.1) | 97 N (3.5) | 7024 Graphitgrau (≈4.3) |
| light gray `#e3e3e3` | 12/9/8/0 · 10/6/6/0 · 13/9/10/0 | **K15** (0.5 / 1.2 / 0.2) | Cool Gray 1 C (3.0) / U (2.5) | none (≥ 18) | 7047 Telegrau 4 (≈4.5) |
| navy `#0d3f6b` | 91/63/14/39 · 100/63/5/30 (**ΔE 14**) · 92/61/14/42 | **C100 M60 Y0 K50** (1.1 / 13.9 / 0.5) | 654 C (2.4); 295 U (6.5) | 41 K (5.0) | 5010 Enzianblau (≈2.7) |

How to read this table:
- The near-perfect fit of round CMYK numbers on FOGRA39 (ΔE ≤ 2) strongly suggests the logo was designed in Illustrator with ISO Coated v2. The original source file should confirm the CMYK values. *Ask the original designer.*
- Pantone/HKS data are the 2014 Adobe libraries. Pantone changed Lab references in 2019 and later. **Choose spot colors from a current physical Formula Guide under D50 light.**
- RAL values are screen approximations; use a physical RAL K7 fan deck for textiles, signage and booth construction.
- Black-point-compensated darks cannot match screen L* < 25 on uncoated stock. This is physics, not an error.

**Paper.** Matte or silk-matte coated paper, or uncoated paper, avoids specular glare that hides text for low-vision readers. Avoid gloss lamination on text pages. Use ≥ 90–100 g/m² (or opaque stock) to avoid show-through, 12 pt minimum and 14 pt recommended for general audiences, and 16–18 pt for large print. Sources: UKAAF/RNIB clear-print guidance, https://www.ukaaf.org/; DBSV and DIN 32975 for signage. Evidence: moderate (expert consensus plus optics), not trial-based.

---

## 3. Concrete rules for our design system

### 3.1 Contrast matrix (WCAG 2 ratio, level, APCA Lc; text color = row, background = column)

Levels: **AAA** = ≥ 7 (body text OK) · **AA** = ≥ 4.5 (body text minimum; AAA for large text) · **L/UI** = ≥ 3 (large text ≥ 24 px or ≥ 18.66 px bold, icons, borders) · ✗ = < 3, never for meaning. APCA Lc is negative for light-on-dark.

| FG \ BG | white `#ffffff` | blue-pale `#e8f3fc` | navy `#0d3f6b` | navy-dark `#0a2c4b` | anthr-dark `#18191b` | anthracite `#2f3033` | blue `#1d71b8` | blue-dark `#11558e` | yellow `#fcea10` |
|---|---|---|---|---|---|---|---|---|---|
| **white** | — | 1.13 ✗ / Lc 0 | 10.82 AAA / −99 | 14.24 AAA / −104 | 17.59 AAA / −107 | 13.20 AAA / −103 | 5.11 AA / −80 | 7.74 AAA / −91 | 1.24 ✗ / −14 |
| **anthracite** `#2f3033` | 13.20 AAA / 100 | 11.72 AAA / 91 | 1.22 ✗ | 1.08 ✗ | 1.33 ✗ | — | 2.58 ✗ / 23 | 1.71 ✗ | 10.63 AAA / 85 |
| **anthr-dark** `#18191b` | 17.59 AAA / 104 | 15.63 AAA / 96 | 1.63 ✗ | 1.24 ✗ | — | 1.33 ✗ | 3.44 L/UI / 28 | 2.27 ✗ | 14.17 AAA / 90 |
| **gray-light** `#e3e3e3` | 1.28 ✗ | 1.14 ✗ | 8.43 AAA / −81 | 11.10 AAA / −86 | 13.71 AAA / −89 | 10.28 AAA / −85 | 3.98 L/UI / −62 | 6.03 AA / −73 | 1.03 ✗ |
| **blue** `#1d71b8` | 5.11 AA / 75 | 4.54 AA / 67 | 2.12 ✗ | 2.78 ✗ | 3.44 L/UI / −26 | 2.58 ✗ | — | 1.51 ✗ | 4.12 L/UI / 61 |
| **blue-dark** `#11558e` | 7.74 AAA / 86 | 6.87 AA / 78 | 1.40 ✗ | 1.84 ✗ | 2.27 ✗ | 1.71 ✗ | 1.51 ✗ | — | 6.23 AA / 72 |
| **navy** `#0d3f6b` | 10.82 AAA / 95 | 9.61 AAA / 87 | — | 1.32 ✗ | 1.63 ✗ | 1.22 ✗ | 2.12 ✗ | 1.40 ✗ | 8.72 AAA / 80 |
| **blue-light** `#8cc4f0` | 1.86 ✗ | 1.66 ✗ | 5.81 AA / −58 | 7.64 AAA / −63 | 9.44 AAA / −66 | 7.08 AAA / −62 | 2.74 ✗ | 4.15 L/UI / −51 | 1.50 ✗ |
| **yellow** `#fcea10` | 1.24 ✗ | 1.10 ✗ | 8.72 AAA / −83 | 11.47 AAA / −88 | 14.17 AAA / −91 | 10.63 AAA / −87 | 4.12 L/UI / −65 | 6.23 AA / −76 | — |
| *logo gray* `#4a4a49` | 8.87 AAA / 90 | 7.88 AAA / 82 | 1.22 ✗ | 1.60 ✗ | 1.98 ✗ | 1.49 ✗ | 1.73 ✗ | 1.15 ✗ | 7.15 AAA / 76 |

**Body text (≥ 7:1, and |Lc| ≥ 75 recommended):**
- anthracite, anthr-dark or navy on white, blue-pale or yellow;
- blue-dark on white;
- white on navy, navy-dark, anthr-dark, anthracite or blue-dark;
- gray-light, yellow or blue-light on navy-dark, anthr-dark or anthracite;
- gray-light or yellow on navy.

Caveat: blue-light on navy-dark and on anthracite passes 7:1 but only reaches Lc ≈ −62. Use those for links and short text, not long body text.

**AA only (4.5–7; large text or short UI text, not long reading):**
- white on blue (5.11);
- blue on white (5.11) and on blue-pale (4.54, avoid);
- blue-dark on blue-pale (6.87) and on yellow (6.23);
- yellow on blue-dark (6.23);
- gray-light on blue-dark (6.03);
- blue-light on navy (5.81).

**Large text, icons and borders only (3–4.5):**
- yellow on blue / blue on yellow (4.12);
- blue-light on blue-dark (4.15);
- gray-light on blue (3.98);
- blue on anthr-dark / anthr-dark on blue (3.44).

**Never (< 3):**
- yellow, blue-light or gray-light on white or blue-pale;
- any dark-on-dark pair (navy / anthracite / anthr-dark / blue-dark / navy-dark among each other);
- anthracite on blue;
- navy on blue;
- white on blue-pale or yellow.

### 3.2 Palette extension (OKLCH; anchors are the existing website colors)

Lightness targets are shared by all hues, so the same step number gives the same contrast: steps ≤ 400 are light, 600 is ≥ 4.5:1 on white, and ≥ 700 is ≥ 7:1 on white.

| Step | L | Blue (hue 250; light steps 243) | Neutral (hue ≈ 260, C ≈ 0.005) | Yellow → amber (hue 104 → 55) | Contrast vs white / vs `#18191b` |
|---|---|---|---|---|---|
| 50 | 97 % | `#edf7ff` (≈ blue-pale `#e8f3fc`) | `#f4f5f7` | `#fffcdd` | 1.09 / 16.2 |
| 100 | 94 % | `#daeeff` | `#eaebed` | `#fff8ba` | 1.19 / 14.8 |
| 200 | 88.5 % | `#b8dffe` | `#d7d9dc` | `#fef37d` | 1.40 / 12.5 |
| 300 | 80 % | `#8dc5f1` (≈ blue-light) | `#bcbec1` | **`#fcea10` brand yellow** (L 92) | 1.84 / 9.5 |
| 400 | 70 % | `#60a3e6` | `#9d9ea2` | `#f1cb1c` (L 85) | 2.67 / 6.6 |
| 500 | 61 % | `#3887d0` | `#818387` | `#dea805` (L 76) | 3.79 / 4.6 |
| 600 | 53.7 % | **`#1d71b8` brand blue** | `#6c6e71` | `#c38401` (L 66) | 5.11 / 3.44 |
| 700 | 44 % | `#11558e` (= blue-dark) | `#515356` | `#a26403` (L 56) | 7.74 / 2.27 |
| 800 | 36 % | `#0d3f6b` (= navy) | `#3c3d41` | `#814800` (L 46; 7.34:1) | 10.8 / 1.62 |
| 900 | 28.7 % | `#0a2c4b` (= navy-dark) | `#292b2e` (≈ anthracite) | `#613201` | 14.2 / 1.24 |
| 950 | 22 % | `#061c31` | `#191b1d` (≈ `#18191b`) | `#452001` | 17.2 / 1.02 |

(The yellow column uses its own lightness values, given in brackets. Contrast figures in the last column refer to the blue and neutral columns.)

- Keep the existing hex values as named anchors (`brand-blue` = blue-600, etc.). The computed steps match them within 1/255.
- Neutral: use a cool undertone (hue ≈ 260, chroma ≤ 0.007) matching anthracite `#2f3033` (OKLCH 30.9 % 0.006 271). The logo gray `#4a4a49` is neutral-warm because it is a K-only gray. Keep it for the logo only.
- Yellow: brand yellow is step 300. Darker steps **rotate towards amber** (hue 95 → 55) instead of turning olive. These amber steps feed warning and data-visualization roles, never the brand accent itself.

### 3.3 Do / Don't

| Do | Don't |
|---|---|
| Body text: anthracite `#2f3033` on white (13.2:1); in dark mode `#e3e3e3` on `#18191b` (13.7:1) | Pure `#000` on `#fff` or `#fff` on `#000` for long text (halation in dark mode) |
| Links: blue-700 `#11558e` underlined (light); blue-300 `#8cc4f0` underlined (dark) | Brand blue `#1d71b8` as small body-text or link color on blue-pale (4.54:1) |
| Yellow as a *small* accent: dots, a rule, focus halo, highlight behind dark text, on navy or anthracite surfaces | Yellow text or icons on white; yellow areas > ~15 % of a layout; yellow/black or yellow/blue stripe textures |
| Logo-ring motif as a single curved element or a few segments with breathing room | Repeating ring segments as a dense, high-contrast pattern (pattern glare) |
| Status = color + icon + word; errors also described in text next to the field | Red/green as the only difference; brand yellow as "warning" |
| Charts: Okabe–Ito-based palette, direct labels, ≥ 3:1 or outlined marks | Rainbow/jet color maps; green next to purple; legend-only identification |
| Dark mode: `#18191b` base, lighter surfaces for elevation (+3–6 % L), accents from steps 200–400 | Shadows as the only elevation cue; saturated 600-level blue on dark (3.44:1) for text |
| Provide `prefers-contrast: more` and `forced-colors` styles; borders on all controls | Meaning carried only by background color or `box-shadow` |
| Print: matte or silk paper, ≥ 12 pt (14 pt recommended), clean CMYK builds, proof before every new paper stock | Gloss-laminated text pages; trusting screen hex values for spot colors |

### 3.4 Focus indicator (all media with keyboard or remote focus)

- Use a **two-tone outline**: 2 px `#18191b` inner plus 3 px yellow `#fcea10` outer. Implement it as `outline` plus `outline-offset` and a second ring via `box-shadow`, *and* make the outline itself carry the visibility so that it survives forced colors.
- This works on every surface in the palette: yellow vs navy 8.7:1, yellow vs blue 4.12:1, `#18191b` vs white 17.6:1, `#18191b` vs yellow 14.2:1.
- The rule: at least one ring always reaches ≥ 3:1 against the adjacent color.
- It meets 2.4.13 (AAA) because the ring is ≥ 2 px thick on the full perimeter.

### 3.5 Focus of a link in running text (added 2026-12-22, for D-077)

The question: may a link inside a sentence take the same ring as a button, or does it need a look of its own?

**What sources say**

- Color guides visual search without doubt; shape and closure, which make a frame, only probably (Wolfe and Horowitz 2017, table 1). A filled word is therefore the surer signal from afar.
- Around words in a text, though, a border and a yellow background both belong to the techniques that stand out most, together with a larger font size (Strobelt et al. 2016; first study with 45 people). No study compares them as focus indicators.
- Of 248 people with low vision, 60 % navigate with the keyboard always or often, 48 % use screen magnification, 51 % a high contrast mode (WebAIM 2018). A focus indicator in text is for them first of all, not only for people who cannot use a mouse.
- GOV.UK fills links with yellow and sets a thick black line below: yellow stands out from dark backgrounds, black from light ones. Fields and radio buttons take a yellow outline with a thick black border instead (GOV.UK Design System, „Focus states“). Practice elsewhere is split: some systems treat links apart, others show one ring everywhere.
- `box-decoration-break: clone` closes a frame on every line of a link that wraps. WebKit then leaves out `text-wrap: balance` and `pretty` for the whole paragraph (`InlineContentConstrainer.cpp`, read on 2026-12-22), and GOV.UK saw a paragraph wrap anew when its link took the focus (govuk-frontend, issue 5878).

**What we measured** (Chromium, the manual's 486 links in running text, Inter at 18 px with a line height of 27.9 px)

- A word space is 4.5 px wide (5 px on a screen at 100 % scaling, where Chromium rounds the widths of characters), a period 4 px with its ink from 0.8 to 3.1 px. The ring of D-021 reaches 6 px: it covers what follows a link directly, which is a period, a comma, a bracket, a colon or a semicolon in 76 % of the cases.
- Below a link there is more room: the umlaut dots of capitals in the next line begin 6.4 px below it, other capitals 10.3 px.
- Seen through a blur of 2 px (Gaussian, in linear light; roughly an acuity of 0.25, an estimate), the focus still changes a white page by 1.9 : 1 with a ring of two lines of 2 px, by 2.8 : 1 with the ring of D-021, by 4.3 : 1 when the lower line is 5 px high, as built, and by 7 to 8 : 1 with a yellow fill and a dark line of 0.4375 em below. On a dark page by 7.0, 9.4, 11.0 and 13 to 14 : 1. The height of the darkest line decides on white, not the length of the frame. This is a calculation, not a test with people.
- The outline that contrast themes show around every other element (D-067), 3 px wide and 2 px away, lies over the text: of the outline of the punctuation mark after a link it leaves less than half visible at 316 of 369 links, of a period on average a quarter. The ring at the size of text leaves 90 to 99 % visible on average, nowhere less than 73 %.

Sources: Wolfe and Horowitz (2017), Five factors that guide attention in visual search, https://doi.org/10.1038/s41562-017-0058 (full text: https://pmc.ncbi.nlm.nih.gov/articles/PMC9879335); Strobelt et al. (2016), Guidelines for Effective Usage of Text Highlighting Techniques, https://doi.org/10.1109/TVCG.2015.2467759; WebAIM (2018), Survey of Users with Low Vision #2 Results, https://webaim.org/projects/lowvisionsurvey2/; GOV.UK Design System, Focus states, https://design-system.service.gov.uk/get-started/focus-states/; GOV.UK Frontend, issue 5878, https://github.com/alphagov/govuk-frontend/issues/5878; WebKit bug 274145, https://bugs.webkit.org/show_bug.cgi?id=274145; all read on 2026-12-22.

---

## 4. Open questions the association must decide

1. **Accessibility target wording.** Is the official promise "WCAG 2.2 AA, AAA for text", with APCA as advisory, or should the manual also publish APCA Lc targets (e.g. body text Lc ≥ 75)? Recommendation: WCAG binding, APCA advisory.
2. **Body link color.** Change the link color to blue-700 everywhere? The website already does this, but brand materials sometimes use `#1d71b8` for text.
3. **Original logo CMYK.** Does anyone have the original Illustrator/InDesign source? Our reconstruction (C88 M50 / C5 Y100 / K85 / K15 on FOGRA39) should be confirmed. Should the brand get an official Pantone spot blue (candidate 2175 U / 2383 C, or a modern match) for uncoated stationery and merchandise?
4. **Political color association.** Blue + yellow echoes the EU and Ukraine flags. Saturated yellow + blue is also part of a German political party's identity (FDP: yellow, blue, magenta; *to be checked*). As a non-partisan association: keep blue and anthracite dominant, keep yellow an accent, and never add magenta as a third accent color. Is this acceptable, or is a stronger differentiation wanted?
5. **Paper tone.** Pure white, or a very slightly warm off-white (e.g. `#fbfaf7`) for long reports and eBooks? The evidence is weak (Rello & Bigham 2017), so this is a brand-taste decision. Contrast loss is negligible.
6. **Dark mode for which media?** Web and apps follow the OS setting. Should slides, video lower thirds and social media also get an official dark variant (navy-dark or anthracite base), or only a light variant?
7. **Warning color.** Is a distinct amber (`#854a00` text, `#fff3d3` background) for warnings acceptable, keeping brand yellow purely positive and decorative?
8. **Data-visualization palette.** Adopt the "Okabe–Ito, Verein edition" and the brand blue→yellow heatmap ramp as the official chart colors?
9. **Signage and event material.** Should DIN 32975 (K ≥ 0.7 for text, matte surfaces) become a binding rule for roll-ups, booth walls and signage?
10. **Validation with users.** Will the association test the palette with members who have low vision or CVD (e.g. via DBSV contacts) before the manual is final? The simulations here are models, not people.
