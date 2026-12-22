# UX psychology and usability evidence for Digitale Barrierefreiheit e.V.

Research digest, 17 December 2026. Scope: the evidence the design system builds on, for print and digital. Evidence grades: **strong** (replicated, meta-analytic or normative standard), **moderate** (several studies, some limits), **weak** (single study, practitioner consensus or theory), **myth** (popular claim the evidence does not support). Some sources were checked online. Others are cited from established literature and should be spot-checked before the manual quotes them.

---

## 1. Summary: the most important takeaways

1. **Looks shape judgements quickly, but they do not replace usability.** People judge visual appeal within 50 ms, and that judgement colours what they think of usability and trust. Later, actual usability changes what they think of the aesthetics. Beauty earns attention. Usability keeps people.
2. **Simple and prototypical beats novel in structure.** Low visual complexity and familiar layouts get the best first impressions. Put the creativity into the surface (ring motif, photography, typography, illustration), not into the navigation or the interaction (MAYA principle).
3. **Credibility is visual and factual.** Polish, a real organisation with real people, current content and transparent finances are the main trust cues. For an accessibility association, a single accessibility error costs credibility.
4. **Show disabled people as agents, never as objects of pity.** Follow Leidmedien. Use real photos (own photography or Gesellschaftsbilder.de). Use no AI-generated depictions of disability, no inspiration porn and no simulation imagery (such as blindfolds). (On AI pictures the association decided otherwise: they may show people with disabilities, labelled and checked, D-033 and D-080.)
5. **Cognitive accessibility is the biggest lever.** About 6.2 million adults in Germany have low literacy (LEO 2018). Plain language, one idea per section, no reliance on memory and human help options (W3C COGA) help everyone.
6. **Targets: 44 × 44 CSS px as the house standard** (WCAG 2.5.5 AAA). Never go below 24 × 24 px (2.5.8 AA).
7. **One dominant action per view.** Isolation (the Von Restorff effect) works only if the accent is scarce. Choice overload is real only under specific conditions, so group and label options well instead of cutting them arbitrarily.
8. **Forms decide membership conversion.** Use visible top-aligned labels, no placeholder-only labels, validation after the field is left or on submit, an error summary plus inline messages, few fields and autocomplete.
9. **Ethical persuasion only.** Use real social proof, concrete impact and honest defaults. Use no dark patterns, fake scarcity or pre-ticked consent. Treat DSA Art. 25 and the UCPD guidance as the house ethics standard, even where they may not apply legally.
10. **Motion is optional and safe.** Respect `prefers-reduced-motion`. Use no parallax, no auto-advancing carousels and nothing that flashes more than three times per second. In video and GIFs, aim for zero flashes.
11. **Measure instead of debating taste.** Use the German-developed VisAWI-S (aesthetics) and UEQ-S (UX), plus task success with disabled participants.
12. **Many popular "laws" are myths or misread.** This includes 7±2 menu items, the 8-second attention span, the 3-click rule, "blue means trust" and dyslexia fonts.

---

## 2. Findings by topic

### 2.1 Aesthetics and usability
- **Aesthetic-usability effect** (moderate). Japanese participants rated ATM layouts, and perceived beauty correlated strongly with apparent usability ([Kurosu & Kashimura 1995](https://doi.org/10.1145/223355.223680)). An Israeli replication with real use found that perceived aesthetics predicted perceived usability after use, while actual usability did not ([Tractinsky, Katz & Ikar 2000](https://doi.org/10.1016/S0953-5438(00)00031-X)).
- **Critiques**. Some experiments find the causal arrow pointing the other way: bad usability lowers post-use beauty ratings, while aesthetics did not change perceived usability ([Tuch, Roth, Hornbæk, Opwis & Bargas-Avila 2012](https://doi.org/10.1016/j.chb.2012.03.024)). Beauty works as an inference cue, mediated by "goodness" ([Hassenzahl & Monk 2010](https://doi.org/10.1080/07370024.2010.500139)). A meta-analysis found a small-to-medium positive effect of aesthetics on objective performance across 25 studies ([Thielsch et al. 2019](https://www.uni-muenster.de/imperia/md/content/owms/2019_thielsch_et_al.pdf)). An experimental 2×2 study found that the effect weakens with use ([Grishin & Gillan 2019](https://uxpajournal.org/wp-content/uploads/sites/7/pdf/JUS_Grishin_Feb2019.pdf)).
- **Implication.** Attractive prototypes inflate satisfaction ratings in tests ([NN/g, Moran 2017](https://www.nngroup.com/articles/aesthetic-usability-effect/)). Always measure task success, not only ratings.

### 2.2 First impressions, complexity and prototypicality
- **Speed of appeal judgements** (strong). Visual appeal judged after 50 ms correlates highly with judgements made after longer viewing ([Lindgaard et al. 2006](https://doi.org/10.1080/01449290500330448)). The first impression is aesthetics-driven. Later evaluation and recommendation are driven by content and usability ([Thielsch, Blotenberg & Jaron 2014](https://doi.org/10.1093/iwc/iwt033)). *Myth:* "Users leave after 50 ms." The study measured appeal, not abandonment.
- **Complexity and prototypicality** (strong). Pages with low visual complexity and high prototypicality are rated most appealing. Complexity already has an effect at 17 ms ([Tuch et al. 2012](https://doi.org/10.1016/j.ijhcs.2012.06.003)). Complexity and colourfulness explain about half of the variance in 500 ms appeal ratings. Complexity matters far more than colour, and preferences vary by age, education and culture ([Reinecke et al. 2013](https://kgajos.seas.harvard.edu/papers/reinecke13aesthetics.pdf); [Reinecke & Gajos 2014](https://doi.org/10.1145/2556288.2557052)).
- **Mental models** (moderate). Users expect the logo top left, the navigation at the top and search top right ([Roth et al. 2010](https://doi.org/10.1016/j.intcom.2009.10.004)).
- **MAYA** (moderate). Typicality and novelty *both* raise aesthetic preference, but they suppress each other. The optimum is "most advanced yet acceptable" ([Hekkert, Snelders & van Wieringen 2003](https://doi.org/10.1348/000712603762842147)). This is the scientific case for "human creativity". Keep conventions where users act. Be distinctive where users look.
- **Processing fluency** (moderate). Easy-to-perceive stimuli are liked more ([Reber, Schwarz & Winkielman 2004](https://doi.org/10.1207/s15327957pspr0804_3)). Statements printed in high-contrast colours were judged true more often ([Reber & Schwarz 1999](https://doi.org/10.1006/ccog.1999.0386); a single study). Accessible contrast also supports credibility. *Myth:* "Disfluent fonts improve learning" (also known as the Sans Forgetica claim). Replications failed ([Meyer et al. 2015](https://doi.org/10.1037/xge0000049)).
- **Human-made vs AI-made** (moderate). People value artwork labelled as human-made more than work labelled as AI-made ([Bellaiche et al. 2023](https://doi.org/10.1186/s41235-023-00499-6)). Text-to-image models depict disability mainly through wheelchairs, sadness and passivity ([Mack et al. 2024, CHI](https://doi.org/10.1145/3613904.3642166)).

### 2.3 Gestalt, hierarchy and scanning
- **Gestalt principles** (strong). Proximity, similarity, common region, connectedness, continuity and figure/ground are well-established perceptual grouping principles ([Wagemans et al. 2012](https://doi.org/10.1037/a0029333)). Common region, such as boxes, can override proximity ([Palmer 1992](https://doi.org/10.1016/0010-0285(92)90014-S)). Do not box everything ("card soup" is a typical generic or AI-generated look). Group with spacing and type first, and use containers only for real units.
- **Scanning patterns** (strong, NN/g eye tracking). The F-pattern is a *failure* pattern that appears when text lacks structure ([Pernice 2017](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)). The layer-cake pattern (reading the headings, then diving in) is the efficient one, and it depends on descriptive headings ([Pernice 2019](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)). Users often see only the first two words or about 11 characters of a link or heading ([Nielsen 2009](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/)). *Weak:* the universal "Z-pattern".
- **Scrolling** (strong). Users scroll, but attention declines. In 2018, 57 % of viewing time was above the fold and 74 % within the first two screenfuls ([Fessenden 2018](https://www.nngroup.com/articles/scrolling-and-attention/)). *Myth:* "Users don't scroll."
- **Banner blindness** (strong). Users ignore elements that look like ads: boxed, colourful, animated, in the right rail or at the top ([Benway & Lane 1998](https://web.archive.org/web/2000/http://www.internettg.org/newsletter/dec98/banner_blindness.html); [Pernice 2018](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/)). Auto-forwarding carousels reduce visibility and annoy users ([Nielsen 2013](https://www.nngroup.com/articles/auto-forwarding/)). *Implication for the membership banner with the ring motif:* integrate it into the content flow with a real person or statement and a plain-language action. It must never be animated or look like an ad.

### 2.4 Choice, motor and memory laws
- **Hick–Hyman law** (strong in the lab, weak as a UI rule). Choice reaction time rises logarithmically with the number of *equally likely, known* alternatives ([Hick 1952](https://doi.org/10.1080/17470215208416600); [Hyman 1953](https://doi.org/10.1037/h0056940)). Novices scan unfamiliar menus roughly linearly, while experts' selection time depends on familiarity ([Cockburn, Gutwin & Greenberg 2007](https://doi.org/10.1145/1240624.1240723)). Good grouping and labels matter more than an arbitrary item count.
- **Fitts's law** (strong). Movement time grows with distance and shrinks with target size ([Fitts 1954](https://doi.org/10.1037/h0055392); [MacKenzie 1992](https://doi.org/10.1207/s15327051hci0701_3)). For one-handed thumb use, targets of about 9.2–9.6 mm performed best ([Parhi, Karlson & Bederson 2006](https://doi.org/10.1145/1152215.1152260)). Tremor and motor impairments need larger targets and spacing.
- **Target size standards** (normative). [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) (AA) requires 24 × 24 CSS px or equivalent spacing. [WCAG 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) (AAA) requires 44 × 44. Apple's HIG specifies 44 × 44 pt and Material Design 48 × 48 dp.
- **Cognitive load theory** (strong for instructional design, moderate in measurement). Working memory is limited, and extraneous load (decoration, split attention, redundancy) competes with learning ([Sweller 1988](https://doi.org/10.1207/s15516709cog1202_4); [Sweller, van Merriënboer & Paas 2019](https://doi.org/10.1007/s10648-019-09465-5)). Measuring load is hard ([de Jong 2010](https://doi.org/10.1007/s11251-009-9110-0)). Mayer's coherence, signalling and spatial-contiguity principles apply to the knowledge base, slides and eBooks.
- **"7±2"** (myth when used for UIs). Miller's paper concerned absolute judgement and span ([Miller 1956](https://doi.org/10.1037/h0043158)). Working memory holds about 4 chunks ([Cowan 2001](https://doi.org/10.1017/S0140525X01003922)). Visible menus do not need to be recalled, so "max 7 nav items" has no basis in Miller.
- **Recognition over recall** (strong). Recognition is easier than recall ([Budiu 2014](https://www.nngroup.com/articles/recognition-and-recall/)). WCAG 2.2 codifies this in [3.3.7 Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html), [3.3.8 Accessible Authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) and [1.3.5 Identify Input Purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html) (autocomplete).
- **Progressive disclosure** (moderate). Show the essentials first and advanced content on request ([Nielsen 2006](https://www.nngroup.com/articles/progressive-disclosure/)). Hidden content is seen less, so never hide what most users need (such as fees, the cancellation process or contact details).
- **Choice overload** (moderate, conditional). In the jam study, 30 % bought from 6 options vs 3 % from 24 ([Iyengar & Lepper 2000](https://doi.org/10.1037/0022-3514.79.6.995)). One meta-analysis found a mean effect of about zero with high heterogeneity ([Scheibehenne, Greifeneder & Todd 2010](https://doi.org/10.1086/651235)). Another found a reliable effect when the choice set is complex, the task difficult, preferences uncertain, or the goal is to minimise effort ([Chernev, Böckenholt & Goodman 2015](https://doi.org/10.1016/j.jcps.2014.08.002)). Membership tiers and fees meet these conditions, so keep them to 2–3 clearly differentiated options.
- **Von Restorff / isolation effect** (strong in memory research). A distinct item is remembered better, but only against a homogeneous background ([Hunt 1995](https://doi.org/10.3758/BF03214414)). If accents multiply, nothing stands out.
- **Serial position effect** (strong for list recall, weak for UI transfer). First and last items are recalled best ([Murdock 1962](https://doi.org/10.1037/h0045106)). Put key navigation items and arguments first or last. This matters more for spoken lists (podcasts, screen reader announcements) than for visible menus.

### 2.5 Defaults, nudging and dark patterns
- **Defaults** (strong). Opt-out designs massively increased organ donor consent ([Johnson & Goldstein 2003](https://doi.org/10.1126/science.1091721)). A meta-analysis found d ≈ 0.68 with large heterogeneity ([Jachimowicz et al. 2019](https://doi.org/10.1017/bpp.2018.43)).
- **Nudges in general** (weak after bias correction). One meta-analysis reported d ≈ 0.43 ([Mertens et al. 2022](https://doi.org/10.1073/pnas.2107346118)). After correction for publication bias, no overall evidence remained ([Maier et al. 2022](https://doi.org/10.1073/pnas.2200300119)). In nudge units at scale, the average effect was 1.4 pp vs 8.7 pp in academic papers ([DellaVigna & Linos 2022](https://doi.org/10.3982/ECTA18709)). Do not build strategy on tricks.
- **Dark patterns** (strong descriptive evidence). They are widespread ([Mathur et al. 2019](https://doi.org/10.1145/3359183); [Gray et al. 2018](https://doi.org/10.1145/3173574.3174108)). Legal benchmarks:
  - [DSA Art. 25](https://eur-lex.europa.eu/eli/reg/2022/2065/oj) prohibits deceptive or manipulative interfaces, but it applies to *online platforms*.
  - The [UCPD guidance 2021/C 526/01](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021XC1229(05)) covers commercial practices.
  - The [EDPB Guidelines 03/2022](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-032022-deceptive-design-patterns-social-media_en) address deceptive design in consent.
  - Pre-ticked consent boxes are invalid ([CJEU Planet49, C-673/17, 2019](https://curia.europa.eu/juris/liste.jsf?num=C-673/17)).
  - The EU Digital Fairness Act was announced for 2026. Check its status before quoting it.
  
  Whether the DSA and UCPD apply to an e.V.'s membership drive is uncertain. GDPR and § 25 TDDDG apply in any case.

### 2.6 Forms
- **Label placement** (moderate). Top-aligned labels give the fastest completion ([Penzo 2006](https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php)). They also keep label and field together under zoom or screen magnification. Placeholders used as labels harm memory, error checking and contrast ([Sherwin 2014](https://www.nngroup.com/articles/form-design-placeholders/)). Floating labels are a debated compromise. Avoid them.
- **Inline validation** (moderate). With validation after leaving a field, the success rate rose 22 %, errors fell 22 %, completion time fell 42 % and satisfaction rose 31 % in one study ([Wroblewski 2009](https://alistapart.com/article/inline-validation-in-web-forms/)). Premature validation while typing frustrates users ([Baymard](https://baymard.com/blog/inline-form-validation)). GOV.UK validates on submit, with an error summary at the top linked to the fields, and the page title prefixed with "Error:" ([GOV.UK validation pattern](https://design-system.service.gov.uk/patterns/validation/); [error summary](https://design-system.service.gov.uk/components/error-summary/)). Both approaches are defensible. Validating on submit is the safer choice for screen reader users.
- **Required and optional fields** (moderate, sources disagree). GOV.UK marks only optional fields, with "(optional)" ([question pages](https://design-system.service.gov.uk/patterns/question-pages/)). NN/g recommends an asterisk plus an explanation ([Budiu 2019](https://www.nngroup.com/articles/required-fields/)). Baymard recommends marking both ([Baymard](https://baymard.com/blog/required-optional-form-fields)). All agree: never rely on colour or an unexplained symbol.
- **Error messages** (strong consensus). Say what went wrong and how to fix it, in plain language and without blame, next to the field. Required by [WCAG 3.3.1 / 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html).
- **Progress indicators** (moderate). They do not reliably reduce breakoff, and a slow-to-fast progress indicator increases it ([Villar, Callegaro & Yang 2013](https://doi.org/10.1177/0894439313497468)). Use step indicators for orientation, not for motivation.

### 2.7 Cognitive accessibility
- **W3C COGA** (normative guidance, built on research and user input). Its eight objectives are: help users understand what things are; help them find what they need; use clear content; help them avoid and correct mistakes; help them focus; do not rely on memory; provide help and support; support adaptation and personalisation ([W3C COGA 2021](https://www.w3.org/TR/coga-usable/)).
- **German context** (strong). 6.2 million adults (12.1 %) have low literacy ([LEO-Studie 2018](https://leo.blogs.uni-hamburg.de/)). [DIN SPEC 33429:2023](https://www.din.de/de/wdc-beuth:din21:365628428) gives guidance on Leichte Sprache. GOV.UK recommends sentences of 25 words or fewer ([GOV.UK style](https://www.gov.uk/guidance/content-design/writing-for-gov-uk)).
- *Myth:* "Dyslexia fonts help." OpenDyslexic and Dyslexie showed no benefit ([Wery & Diliberto 2017](https://doi.org/10.1007/s11881-016-0127-1); [Kuster et al. 2018](https://doi.org/10.1007/s11881-017-0154-6)). Spacing, size and plain language help more.

### 2.8 Motion, flashing and vestibular disorders
- **Vestibular dysfunction** (strong). About 35 % of US adults aged 40 and over have experienced it ([Agrawal et al. 2009](https://doi.org/10.1001/archinternmed.2009.66)). Parallax, zoom effects and scroll-jacking can trigger dizziness and nausea.
- **Standards** (normative).
  - [WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) (AAA): motion triggered by interaction can be disabled.
  - [2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) (A): anything that moves for more than 5 s must be pausable.
  - [2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) (A): no more than 3 flashes per second.
  - [`prefers-reduced-motion`](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion) lets pages respond to the user's system setting.
  
  For video and GIFs, check for flashing with a PEAT/Harding-type test.

### 2.9 Credibility and trust
- **Stanford Web Credibility Guidelines** (moderate). Make accuracy verifiable. Show that you are a real organisation with real, named people. Highlight expertise. Make contact easy. Look professional. Update regularly. Keep promotion restrained. Avoid errors ([Fogg 2002](https://credibility.stanford.edu/guidelines/index.html)).
- In a study with 2,684 participants, "design look" was the most frequently mentioned credibility cue (46 %) ([Fogg et al. 2003](https://doi.org/10.1145/997078.997097)). Users only judge what they notice: prominence × interpretation ([Fogg 2003](https://doi.org/10.1145/765891.765951)).
- NN/g names four credibility factors: design quality, up-front disclosure, correct and current content, and connection to the rest of the web ([Harley 2016](https://www.nngroup.com/articles/trustworthy-design/)).
- **German nonprofit transparency.** The [Initiative Transparente Zivilgesellschaft](https://www.transparency.de/mitmachen/initiative-transparente-zivilgesellschaft) defines 10 items to publish, including statutes, decision-makers, sources of funds, use of funds and the tax-exempt notice.

### 2.10 Membership and donation psychology
- **Identifiable victim effect** (moderate, small). One meta-analysis found r ≈ .05, moderated by context ([Lee & Feeley 2016](https://doi.org/10.1080/15534510.2016.1216891); [Small, Loewenstein & Slovic 2007](https://doi.org/10.1016/j.obhdp.2006.01.005)). Sad faces raise donations ([Small & Verrochi 2009](https://doi.org/10.1509/jmkr.46.6.777)). **Ethical limit:** for a disability rights organisation, pity imagery contradicts its own message and the social model. Tell individual stories of *agency* (a member who achieved something), with consent and co-authorship. The history of "Aktion Sorgenkind", renamed "Aktion Mensch" in 2000, is the German reference case.
- **Social proof** (moderate). Information about others' giving raises contributions modestly ([Frey & Meier 2004](https://doi.org/10.1257/0002828043052187); [Shang & Croson 2009](https://doi.org/10.1111/j.1468-0297.2009.02267.x)). Use only true, dated numbers.
- **Concrete impact** (moderate). Tangible goals increase giving ([Cryder, Loewenstein & Scheines 2013](https://doi.org/10.1016/j.obhdp.2012.08.002)). Concern about overhead lowers giving ([Gneezy, Keenan & Gneezy 2014](https://doi.org/10.1126/science.1253932)), so show transparently where membership fees go.
- **Why people join** (strong theory). Collective goods such as policy change invite free-riding, so membership needs *selective* benefits (network, events, knowledge, a voice and voting rights) as well as identity ([Olson 1965](https://www.hup.harvard.edu/books/9780674537514)) and the "warm glow" of giving ([Andreoni 1990](https://doi.org/10.2307/2234133)).

### 2.11 Emotional design and measurement
- **Norman's levels** (weak as an empirical model, useful as a framework). The visceral level is appearance, the behavioural level is use, and the reflective level is meaning and identity ([Norman 2004](https://jnd.org/emotional-design-why-we-love-or-hate-everyday-things/)). For the association, the reflective level matters most: "I belong to a movement that is heard."
- **Measurable versions.** Hassenzahl's pragmatic and hedonic quality ([Hassenzahl 2004](https://doi.org/10.1207/s15327051hci1904_2)), the UEQ/UEQ-S ([Laugwitz, Held & Schrepp 2008](https://doi.org/10.1007/978-3-540-89350-9_6)) and the VisAWI, whose facets are simplicity, diversity, colourfulness and *craftsmanship* ([Moshagen & Thielsch 2010](https://doi.org/10.1016/j.ijhcs.2010.05.006)). All are available in German.
- **Peak-end rule** (moderate). Experiences are remembered by their peak and their end ([Kahneman et al. 1993](https://doi.org/10.1111/j.1467-9280.1993.tb00589.x)), so design the confirmation and welcome moments carefully.
- *Weak or myth:* colour psychology ("blue means trust", "red buttons convert"). The field is young and full of replication failures ([Elliot & Maier 2014](https://doi.org/10.1146/annurev-psych-010213-115035)). Contrast and isolation matter, not the hue as such.

### 2.12 Representation of disability
- **Leidmedien** (Sozialhelden; practice guidance by disabled journalists; strong as community norm) ([Begriffe A–Z](https://leidmedien.de/begriffe/)).
  - Avoid "leidet an", "an den Rollstuhl gefesselt", "trotz Behinderung", "Handicap", "besondere Bedürfnisse", "behindertengerecht" (say "barrierefrei"), "taubstumm" and "geistig behindert" (say "Menschen mit Lernschwierigkeiten", the self-designation used by Mensch zuerst).
  - Both "Menschen mit Behinderung(en)" (person-first; the wording of the UN-BRK translation) and "behinderte Menschen" (identity-first; social model: "disabled by barriers") are acceptable.
  - Many autistic people prefer identity-first terms such as "autistische Menschen" or "Autist:innen" ([Kenny et al. 2016](https://doi.org/10.1177/1362361315588200)). Many deaf people use "taub" or "gehörlos".
  - Rule: follow the self-designation of the person or group.
- **Images.** Show everyday life, expertise and leadership. Shoot at eye level, not from above. Show assistive technology as normal, and do not stage scenes ([Leidmedien](https://leidmedien.de/)). [Gesellschaftsbilder.de](https://gesellschaftsbilder.de/) offers photos of disabled people made with them. Check the licence terms per image.
  - Avoid inspiration porn: disabled people presented as inspiration for non-disabled people ([Young 2014](https://www.ted.com/talks/stella_young_i_m_not_your_inspiration_thank_you_very_much)).
  - Avoid the pity and "supercrip" stereotypes ([Barnes 1992](https://disability-studies.leeds.ac.uk/wp-content/uploads/sites/40/library/Barnes-disabling-imagery.pdf)).
- **"Nichts über uns ohne uns."** The principle of the disability rights movement ([Charlton 1998](https://www.ucpress.edu/books/nothing-about-us-without-us/paper)). It is codified in UN-BRK Art. 4(3) as participation in decisions, which applies to design reviews and usability tests.

### 2.13 Other myths to flag
- **The 8-second (goldfish) attention span.** It goes back to an unsourced statistic in a Microsoft Canada report ([BBC 2017](https://www.bbc.com/news/health-38896790)).
- **The 3-click rule.** Click count did not predict success or satisfaction ([Porter 2003](https://articles.centercentre.com/three_click_rule/)).
- **"Five users find 85 % of problems."** Five users found between 55 % and 99 % of the problems, depending on the sample ([Faulkner 2003](https://doi.org/10.3758/BF03195514)).
- **Accessibility overlays fix accessibility.** They do not ([Overlay Fact Sheet](https://overlayfactsheet.com/)). The FTC ordered accessiBe to pay USD 1 million for misleading claims (2025).

---

## 3. Concrete rules for the design system

| Area | Do | Don't |
|---|---|---|
| Layout | Use conventional placement: logo top left, navigation at the top, search top right. Have one H1 and descriptive H2/H3. Put the key word in the first 2 words of headings and links. | Avoid experimental navigation, mystery-meat icons and Z-pattern dogma. |
| Grouping | Group with spacing first. The space within a group should be at most half the space between groups. Use containers only for real units. | Avoid "card soup", where every block sits in a rounded, shadowed card. |
| Emphasis | Use at most 1 primary button per view or section and at most 1 accent-coloured element per viewport region. | Avoid several competing CTAs, animated badges and ad-like boxes. |
| Targets | Make targets ≥ 44 × 44 CSS px (pt or dp on apps), with ≥ 8 px between adjacent targets. Hit areas go beyond the visual edge of icons. | Never go below 24 × 24 px, and never use text-only links as the sole mobile action. |
| Choices | Offer 2–3 membership options with a recommended one, explained in plain language. Group menus into labelled categories. | Avoid a cap of "7 items", hidden fees and pre-selected paid add-ons. |
| Forms | Use visible top-aligned labels, input widths that match the expected length, `autocomplete` on all personal fields and one column. Validate on submit, or on blur after the first edit. Show an error summary at the top with links, inline messages with a text prefix "Fehler:", and the page title prefixed with "Fehler: …". | Avoid placeholder-only or floating labels, validation while typing, colour-only error marking and "Ungültige Eingabe". |
| Data | Ask only for data that is needed (GDPR Art. 5(1)(c)). Every optional field is marked in text. Allow pasting and password managers. | Avoid captchas without an alternative, CAPTCHA-style cognitive tests and memorising data across steps. |
| Language | Write German at B1 level. Sentences ≤ 20 words on average and ≤ 25 at most. One idea per paragraph. Address readers with "du" in active voice. Offer Leichte Sprache for core pages. | Avoid passive bureaucratic German, nested clauses, unexplained acronyms and metaphors in instructions. |
| Motion | Animate only for meaning, for 100–300 ms. Fully honour `prefers-reduced-motion`. Video and GIFs have 0 flashes and a pause control if they run longer than 5 s. | Avoid parallax, scroll-jacking, auto-advancing carousels, autoplay with sound and looping GIFs longer than 5 s. |
| Trust | Show named board members with photos, an imprint, ITZ transparency data, the date of last update and real, dated member numbers. | Avoid stock "team" photos, fake counters, countdowns and "only 3 places left" scarcity. |
| Consent | Make "Ablehnen" equally prominent as "Akzeptieren". Never pre-tick consent. Better still: no tracking that needs consent. | Avoid confirmshaming ("Nein, Inklusion ist mir egal"), hidden unsubscribe and roach-motel cancellation. |
| Imagery | Use real people, with consent, in active roles. Captions name the person and their role. Use own photography or Gesellschaftsbilder.de. Check Leidmedien before publishing. | Avoid AI-generated people with disabilities (decided otherwise, D-080), blindfolded "simulation" photos, wheelchair-symbol clichés, pity, inspiration porn and photos taken from above. |
| Social media and video | Add alt text to every image. Write hashtags in CamelCase (#DigitaleBarrierefreiheit). Use captions, plus audio description where needed and DGS for key videos. | Avoid Unicode "fancy fonts", rows of emojis and text only inside images. |
| Testing | Include participants with disabilities in every study, measuring task success, VisAWI-S and UEQ-S. | Do not rely only on satisfaction ratings or tests with non-disabled colleagues. |

---

## 4. Derived design principles

1. **Familiar structure, distinctive surface.** *Rationale:* prototypicality and low complexity win first impressions, and MAYA shows that novelty adds appeal only within acceptability. *Check:* all navigation and form patterns match conventions. At least one brand-derived element (ring segment, three dots, speech bubble) appears per touchpoint, but never as an interactive control.
2. **One thing stands out.** *Rationale:* Von Restorff, Hick–Hyman and choice overload. *Check:* ≤ 1 primary action per view. The accent colour covers ≤ 10 % of the area.
3. **Space groups, boxes delimit.** *Rationale:* Gestalt proximity and common region. *Check:* the space within a group is ≤ ½ the space between groups. Nested containers go no more than 1 level deep.
4. **Headings carry the message.** *Rationale:* layer-cake scanning and the first-2-words finding. *Check:* reading only the headings conveys the page's content. Every heading and link starts with its key word.
5. **Easy to hit, for every hand.** *Rationale:* Fitts's law and motor impairments. *Check:* ≥ 44 × 44 px with ≥ 8 px spacing. Exceptions are documented, and none are below 24 px.
6. **Nothing depends on memory.** *Rationale:* recognition over recall, cognitive load theory and COGA. *Check:* no information has to be remembered between steps. Autocomplete is set. Choices are always visible.
7. **Plain language first.** *Rationale:* LEO 2018 and COGA. *Check:* average sentence length ≤ 20 words. Core pages exist in Leichte Sprache. Jargon is explained on first use.
8. **Errors are the system's job.** *Rationale:* the form research and WCAG 3.3. *Check:* every error message names the field, the problem and the fix. Error summary and focus management pass a screen reader test.
9. **Calm by default.** *Rationale:* vestibular prevalence and WCAG 2.2.2, 2.3.x. *Check:* the reduced-motion mode removes all non-essential motion. 0 flashes. Nothing autoplays.
10. **Real people, real agency.** *Rationale:* Leidmedien, "Nichts über uns ohne uns" and the biases of AI imagery. *Check:* 100 % of people imagery shows real people with consent and captions. 0 AI-generated depictions of disability (decided otherwise, D-080). Disabled people make up the majority of the portrayed experts.
11. **Persuade with truth.** *Rationale:* dark-pattern law and ethics, and the weak evidence for nudges. *Check:* a dark-pattern checklist is passed (no pre-ticks, fake scarcity or confirmshaming). Every number has a source and a date.
12. **Transparency is design content.** *Rationale:* Stanford credibility guidelines and overhead aversion. *Check:* ITZ items and the use of fees are reachable within ≤ 2 clicks of the membership page.
13. **Measure beauty, don't argue it.** *Rationale:* the aesthetic-usability effect inflates ratings. *Check:* each major release is tested with ≥ 5 participants including assistive-technology users. Targets: VisAWI-S ≥ 5.5/7 (craftsmanship facet included), UEQ-S above the benchmark "good", task success ≥ 90 %.

---

## 5. Open questions the association must decide

1. **Disability terminology:** default to "Menschen mit Behinderung(en)", "behinderte Menschen" or both? And what is the policy for self-designation?
2. **Gender-inclusive language:** colon, asterisk, neutral forms or pair forms? Screen readers read special characters differently, so ask the DBSV and your own members. Bavarian authorities banned special characters in 2024, but this does not bind an e.V.
3. **Required fields:** mark only optional fields with "(optional)" (GOV.UK), or mark both?
4. **Validation timing:** on submit only (the safest option for screen reader users), or on blur after the first edit?
5. **Leichte Sprache and DGS:** which pages and videos get these versions, and who checks them (a test group of people with learning difficulties)?
6. **Imagery budget:** own photo shoots with members (preferred) vs Gesellschaftsbilder.de? What is the consent and release process?
7. **AI-generated imagery:** allow it for abstract illustration only, with a label (EU AI Act Art. 50 transparency), or ban it entirely? (Decided: allowed under rules, D-033 and D-080.)
8. **Analytics:** use no consent-requiring tracking at all, so that no cookie banner is needed?
9. **Membership offer:** how many fee tiers? Use a reduced fee? Which concrete member benefits can be promised?
10. **Testing panel:** recruit a standing panel of members with different disabilities for reviews, with paid participation?
11. **Social proof:** may the association publish real member numbers and member quotes, and how often are they updated?
