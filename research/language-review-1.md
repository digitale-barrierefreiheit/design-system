# Language review 1 – gender colon, number separators and Leichte Sprache

Status: research input, 18 Dec 2026, after Review 1. Two questions from the association: (1) Is the gender colon still the state of the art? How do screen readers and braille displays handle it and the thousands separator? Does the website's CSS technique really hide these characters? (2) How should the association offer Leichte Sprache, and how can the design system explain respectfully why technical specifications are not translated? Decided context: D-030 (gender colon and thousands separator drawn by CSS, in the design system with `content: ':' / ''`), D-032 (Leichte Sprache for every important page) and D-012 (wording).

Evidence labels as in `typography-legibility.md`: **strong**, **moderate**, **weak**, **myth**. Results marked **measured** were produced for this digest on 17–18 Dec 2026 with these tools:

- Chromium 160.0.8195.19 (Playwright; accessibility tree read through the DevTools protocol);
- eSpeak NG 1.52.0 (German voice, through its C API);
- liblouis 3.33.0 (German tables; NVDA uses liblouis for braille);
- Tailwind CSS 4.3.5;
- the built manual (`docs/.vitepress/dist`, build of 18 Dec 2026).

NVDA was not run. Its behaviour is read from its source code (master branch, Dec 2026; latest release 2026.3.2). JAWS, VoiceOver and TalkBack were not available.

---

## 1. Summary

### Task 1 – gender colon and separators

1. **No newer form has become the state of the art.** **Strong.**
   - The official rule book of the Rat für deutsche Rechtschreibung (2024) keeps every gender sign inside a word out of the core orthography and keeps observing them.
   - The DBSV prefers neutral wording, then pair forms, and the asterisk if a sign is used at all.
   - BFIT-Bund withdrew its 2021 vote for the asterisk in 2023 and now votes for no sign.
   - The colon remains a legitimate choice, but it is not "the accessible form".
2. **The website's technique hides nothing from screen readers.** **Strong.**
   - With `content: ':'` on `::before`, Chromium 160 exposes a text node ":". This was measured here and matches the coordinator's own CDP check.
   - Firefox 162 and Safari 27.3 put `::before` text into accessible names (web-platform-tests).
   - The technique only removes the characters from copy and paste, find in page, translation, reader views and text browsers.
3. **The design system's version (D-030) does hide the characters.** **Strong.**
   - `content: ':'; content: ':' / '';` exposes nothing in Chromium (measured).
   - Chrome 77+, Edge 79+, Firefox 128+ and Safari 17.4+ support the alternative text after the slash.
   - Older browsers use the first declaration.
   - The fallback survives the build (measured).
4. **Hiding the colon changes what the word says.** **Measured; strong.**
   - Assistive technology then gets the feminine form („Nutzerinnen“, „Leserinnen“), and the masculine form „jeder“ for „jede:r“. Braille displays show the same.
   - Measured in the built manual. This includes the table row that explains the colon: screen readers read its example as „Nutzerinnen“.
   - With a real colon, NVDA does not say „Doppelpunkt“ by default. It makes the short break that BFIT-Bund and the DBSV call the spoken gender gap.
   - JAWS says „Doppelpunkt“ (BFIT test, 2021).
5. **The thousands separator may be hidden; the meaning stays the same.** **Measured.**
   - Hiding it brings no measured benefit: NVDA removes the point itself.
   - Braille readers lose the grouping of digits.
   - The manual's rule „10 670“ with U+202F is the weakest form for assistive technology. Braille shows two numbers, and eSpeak NG without NVDA reads „zehn sechshundertsiebzig“.
6. **Recommendation.**
   - Keep `.thousands-separator` as built.
   - Bring this finding to the association before the next milestone. Proposal: write the colon as a real character, and use neutral wording in headings, link texts, labels and buttons.
   - If D-030 stays, document the caveats in § 2.8. Never hide a colon that is itself the topic.

### Task 2 – Leichte Sprache

1. **Benchmark.**
   - BITV 2.0 § 4 asks for four explanations on the start page, in Leichte Sprache and in German Sign Language. Anlage 2 Teil 2 gives 13 rules.
   - BGG § 11 asks public bodies for more Leichte Sprache. The BFSG says nothing about it.
   - The association is not a public body. These laws are a benchmark, not an obligation.
2. **Rules.**
   - DIN SPEC 33429:2025-03 is free, but it cannot be read without a DIN Media checkout. This digest uses it through the BMAS Ratgeber 2025, which states that its rules come from the DIN SPEC.
   - Further source: the rule book of the Netzwerk Leichte Sprache (2025).
   - Rules that affect the design system:
     - hyphen, not Mediopunkt;
     - every sentence on a new line, left-aligned, no hyphenation;
     - text at least 1.2 em on screen and 14 pt in print, line spacing at least 1.3;
     - images next to the text;
     - „Sie“;
     - a check by at least two people with learning difficulties, who have the last word.
3. **Pages and how readers find them.**
   - A Leichte Sprache version for every page people need to take part: start page, about us, membership, donating, contact, events, accessibility statement and barrier reporting, privacy summary.
   - A link „Leichte Sprache“ with the BMAS icon in the header of every page. It is visible without scrolling, also at 320 px, and leads to the matching page.
4. **Respect.**
   - Say „Menschen mit Lernschwierigkeiten“, the self-advocates' term.
   - Present Leichte Sprache as an offer for many people, not as a label.
   - Explain a missing translation by the purpose and audience of the text, never by the readers' abilities. Give a summary and a contact; WCAG 3.1.5 accepts a summary.

---

## 2. Task 1 – gender colon, number separators and screen readers

### 2.1 Gender-inclusive German, December 2026

- **Rat für deutsche Rechtschreibung.** **Strong.**
  - Source: the official rule book in its 2024 version, pp. 153–154. The Rat adopted the passage on 15 Dec 2023, the KMK approved it on 12 July 2024, and schools apply it by the school year 2027/28 at the latest.
  - It names the colon „ohne ein folgendes Leerzeichen (Bürger:innen)“, the asterisk and the underscore as „Wortbinnenzeichen“. These „gehören nicht zum Kernbestand der deutschen Orthografie“.
  - They „sollen eine … metasprachliche Bedeutung zur Kennzeichnung aller Geschlechtsidentitäten – männlich, weiblich, divers – vermitteln“.
  - Their use can lead to „grammatischen Folgeproblemen, die noch nicht geklärt sind“, and „[d]ie Entwicklung … wird vom Rat … weiter beobachtet werden“.
  - The KMK added that they „seien derzeit nicht wissenschaftlich eindeutig zu begründen“.
  - The Rat's website shows no newer statement on gender (checked 17 Dec 2026). Neutral forms and pair forms are standard German.
- **Duden.** **Weak** (press report). No primary statement found. According to the Stuttgarter Zeitung (3 Aug 2025), Laura Neuhaus, head of the Duden editorial office, advised not to reduce gender-inclusive language to special characters, and Duden follows the Rat.
- **DBSV** (position set in April 2019, supplemented in 2020 and 2021, last reworded in March 2024). **Strong** as the position of the main self-help organisation of blind and partially sighted people.
  - „Damit klar wird, wie ein Text von einer Assistenz oder einem Screenreader vorgelesen werden soll, sollen Personenbezeichnungen ausformuliert werden“: first neutral wording („Team“), then pair forms.
  - Short forms are „für viele blinde und sehbehinderte Menschen problematisch … und deshalb nicht zu empfehlen“.
  - If a short form is used, „empfiehlt der DBSV, das Sternchen zu verwenden“. One reason: colon and underscore are harder to see for people with low vision.
  - The colon „steht auf einer Liste nicht empfohlener Gender-Kurzformen“, and it „hat … wichtige Funktionen, weshalb viele blinde und sehbehinderte Menschen ihn sich vorlesen lassen“.
- **BFIT-Bund.** **Strong.**
  - The 2021 recommendation (Koehler & Wahl, August 2021) preferred the asterisk. Its own screen-reader tests found „keine Vorteile zueinander“.
  - The update of 21 Nov 2023 replaces it: „Ein Votum für oder gegen ein bestimmtes Zeichen … wird nicht Gegenstand der Ausführungen sein.“
  - The update sets three principles:
    1. Barrier-free perception: visible characters must reach speech and braille consistently. Every UTF-8 character, „den *, den :, den _, den /“, is perceivable.
    2. Comprehensibility: signs used in a new function inside words are „stets irritierend“.
    3. Reproducibility: people must be able to type the sign.
  - `typography-legibility.md` § 2.10 still reports the 2021 vote.
- **bukof**, the conference of equality officers at universities (7 June 2022). **Moderate.** It is critical of the colon and prefers the asterisk. The link in `sprache.md` returns 404; the statement is online at bukof.de (§ 6).
- **Readers of easy-to-read texts.** **Moderate** (one commissioned study). Ebner (2023), Universität Graz, commissioned by capito, with 54 people who need easy-to-read texts, levels A1 to B1:
  - Neutral nouns („Mensch“, „Person“) are understood on all levels and are „die erste Wahl“.
  - The colon is „nur ganz wenigen Expert*innen bekannt“. „Die Daten der Prüfgruppen zeigen deutlich, dass der Doppelpunkt weder leichter zu lesen noch besser zu verstehen ist als der Genderstern.“
  - Read aloud, the gender star is correctly realised as a glottal stop. Most often, however, readers said „ausschließlich die weibliche Plural-Form“.
- **Politics.** In August 2025 the Federal Government Commissioner for Culture and the Media banned gender signs in his authority's official letters (Berliner Zeitung, 3 Aug 2025). The Deutscher Kulturrat opposed such bans (news4teachers, Oct 2025). These are political decisions; they do not establish a new form.
- **Corpus research** at the Leibniz-Institut für Deutsche Sprache exists, e.g. Ochs & Rüdiger 2025, „Of stars and colons“. It could not be read because of bot protection, so no trend figures are reported here.

**Verdict.** No newer form has replaced the asterisk or the colon. The colon remains a legitimate choice, but accessibility organisations point to neutral wording first. D-030 already says so: "neutral wording is used where it sounds natural".

### 2.2 How screen readers and braille displays render the forms

German, default settings.

NVDA's German symbol dictionary (`source/locale/de/symbols.dic`) decides what is spoken:
- The asterisk is spoken at the default level „einige“ (`*	Stern	some`).
- The colon is named only from level „meiste“ (`:	Doppelpunkt	most	norep`). At the default level it is not named, but it is passed on to the synthesizer.
- The Mediopunkt is named only from level „meiste“ (`·	Mittelpunkt	most`). Below that level it becomes a space.

NVDA's default synthesizer is Windows OneCore where available and eSpeak NG otherwise (`defaultSynthPriorityList = ["oneCore", "espeak", "silence"]`). Only eSpeak NG was measured.

| Written | NVDA + eSpeak NG (source + measured) | JAWS (BFIT test, March 2021) | Braille, liblouis `de-g1` (measured) |
|---|---|---|---|
| „Nutzer:innen“ | „Nutzer innen“: two words, no „Doppelpunkt“ [nˈʊtsɜ ˈɪnən] | „Doppelpunkt“ at the levels „alle“, „meiste“ and „einige“; the gap only at „keine“ | ⠝⠥⠞⠵⠑⠗⠠⠒⠊⠝⠝⠑⠝ (colon as two cells) |
| „Nutzer*innen“ | „Nutzer Stern innen“ | „Stern“ at „alle“, „meiste“, „einige“ | ⠝⠥⠞⠵⠑⠗⠠⠔⠊⠝⠝⠑⠝ (two cells) |
| colon drawn by `content: ':'` (website) | as „Nutzer:innen“: the colon is in the accessibility tree (inferred from Chromium) | as „Nutzer:innen“ (inferred) | as „Nutzer:innen“ (inferred) |
| colon hidden by `content: ':' / ''` (D-030) | „Nutzerinnen“: one word, feminine [nˈʊtseːrˌɪnən] | „Nutzerinnen“ (inferred from the accessibility tree; not tested) | ⠝⠥⠞⠵⠑⠗⠊⠝⠝⠑⠝ (no sign) |

- **The spoken gap carries the meaning.**
  - BFIT 2021: „Der Glottisschlag ist eine gesprochene Wortfuge. Durch die Sprechpause werden alle Geschlechter einbezogen.“
  - DBSV: when screen readers suppress a sign, they make „eine Pause …, die dem Glottisschlag nahekommt“, and the queer community welcomes this.
  - BFIT tested NVDA 2020.4 in April 2021. Its text says that the default „einige Satzzeichen“ produces the gap for the colon, while its table marks both signs as „gelesen“ at „einige“. NVDA's current source supports the text.
- **Pause length (measured).**
  - eSpeak NG 1.52 makes no longer pause for a colon inside a word than for the asterisk, the underscore or a space: about 41 ms in every variant.
  - Only „Nutzer: innen“, with a space after the colon, adds a pause of about 250 ms.
  - The DBSV and BFIT 2021 report a longer pause for the colon, which can sound like the end of a sentence. This was not reproduced with eSpeak NG; it may hold for other voices.
- **Braille.**
  - In contracted German braille (`de-g2`), „Nutzer:innen“ becomes ⠝⠵⠻⠠⠒⠔⠝⠉.
  - Computer braille (`de-de-comp8`) shows the colon as one cell ⠒.
  - The DBSV notes that special characters in braille need announcement signs, „was den Lesefluss behindert“.
  - BFIT 2021 found both signs output consistently on a braille display.
- **VoiceOver (macOS, iOS) and TalkBack.** No current published German test was found, and they were not measured here.

### 2.3 Is CSS generated content exposed to assistive technology?

- **Specifications.**
  - The accessible name computation includes CSS generated content (Accessible Name and Description Computation 1.2, step 2F.ii).
  - CSS Generated Content Level 3 (Editor's Draft, 14 Dec 2026) defines alternative text after a slash: „If such alternative text is provided, it must be used for speech output instead. This allows, for example, purely decorative text to be elided in speech output (by providing the empty string as alternative text)“.
  - The same draft adds: „If the pseudo-element is purely decorative and its function is covered elsewhere, setting alt to the empty string can avoid reading out the decorative element.“
- **Chromium 160 (measured).**
  - `content: ':'` appears as a node `StaticText ":"`; heading and link names become „Nutzer:innen“.
  - `content: ':' / ''` exposes nothing; the names become „Nutzerinnen“. The coordinator's check found the same link name, „Für Nutzerinnen“.
  - `aria-hidden="true"` on the empty span has the same effect.
  - `content: '.'` gives „300.000“ in the tree; `content: '.' / ''` gives „300000“.
- **Firefox and WebKit (web-platform-tests, stable runs of 17 Dec 2026).** In `accname/name/comp_name_from_content.html`, three subtests pass in Chrome 159, Firefox 162.0.1 and Safari 27.3:
  - „name from content with ::before/::after“;
  - „name from fallback content with ::before and ::after“;
  - „primitive radio input with ::before containing empty alternative text“.

  So Firefox and Safari also put `::before` text into names and honour an empty alternative text. They fail only the subtests on counters in alternative text. Text exposure in browse mode was not measured in Firefox or Safari.

**Answer.** The website's `content: ':'` hides the colon from no screen-reader user. It only removes the character from the channels in § 2.7.

### 2.4 Browser support for alternative text in `content`, and the fallback

| Browser | Alternative text after `/` since (MDN browser-compat-data) |
|---|---|
| Chrome | 77 |
| Edge | 79 |
| Firefox | 128 (July 2024) |
| Safari | 17.4 (March 2024) |
| Safari on iOS | 17.4 |
| Chrome for Android, Samsung Internet, Opera | as Chromium |

- **Fallback.**
  - A browser without the syntax drops `content: ':' / ''` while parsing and keeps the earlier `content: ':'`. The character is then drawn and exposed, as on the website today.
  - Measured in Chromium with a deliberately invalid second declaration: the first one applies.
  - Chrome's guide to accessible generated content recommends the same pattern.
  - Result: users of old browsers (for example old iPads) get the real-colon behaviour, everybody else gets „Nutzerinnen“.
- **The Tailwind trap (measured).**
  - `@apply before:content-['.'_/_'']` compiles to `--tw-content: '.' / ''; content: var(--tw-content);`.
  - A browser without the syntax then finds `content` invalid when computing the value and draws nothing: old browsers lose the visible character. This follows from CSS Custom Properties; it was not tested in an old browser.
  - Write both `content` declarations in plain CSS, as `packages/css/bricks/content.css` now does.
  - The built CSS keeps both declarations (measured: `.gender-colon:before{content:":";content:":" / ""}`).

### 2.5 Does hiding the colon change the meaning?

Yes. **Measured** in the built manual (`marke/sprache.html`, Chromium 160). The accessibility tree contains:
- „Leserinnen“, „Journalistinnen“ and „Screenreader-Nutzerinnen“;
- „jeder wörtlich“ (for „jede:r“);
- „Autistinnen“;
- the example cell „Nutzerinnen“ in the table that explains the gender forms, the one place where the colon is the topic.

- **Inconsistent result.** The hidden colon yields the feminine form for words in -innen and the masculine form for „jede:r“: feminine in one word, masculine in the next.
- **No signal left.** eSpeak NG reads „Nutzerinnen“ as one word, so no gap signals inclusion. Braille shows „Nutzerinnen“ without a sign, and braille readers cannot tell the inclusive form from the feminine one.
- **The common misreading by design.** capito's study found that human readers who stumble over a gender sign most often read the feminine plural only. Hiding the sign produces that misreading for everybody.
- **CSS specification.** It reserves the empty alternative text for content that is „purely decorative and its function is covered elsewhere“. The official rule book gives the colon a meaning: all gender identities.
  - The thousands separator fits that definition: speech reads the number as a whole.
  - The gender colon does not.
- **BFIT 2023.**
  - The first principle asks that visible characters reach speech and braille consistently.
  - The third asks that people can reproduce them. A copied „Nutzer:innen“ arrives as „Nutzerinnen“.
- **What organisations of blind people say.**
  - No statement on hiding gender signs with CSS was found.
  - The DBSV's answer to the reading problem is to write person nouns out (neutral forms, then pair forms), not to hide signs.
  - The DBSV also says that many blind people let the colon be read because of its other functions.

**The trade-off.**
- Hiding spares JAWS users the word „Doppelpunkt“ and braille readers two cells. The price is the inclusive meaning for every user of assistive technology.
- A real colon costs JAWS users the word „Doppelpunkt“. In return, NVDA users hear the spoken gap by default and braille readers see the sign.

### 2.6 Numbers: „10.670“, „10 670“, „10670“

| Written | eSpeak NG 1.52 alone (measured) | NVDA before the synthesizer (source) | Braille, liblouis `de-g1` (measured) |
|---|---|---|---|
| „10.670“ | „zehntausend sechshundertsiebzig“ | the point becomes a space (complex symbol „Tausendertrennzeichen“, empty replacement); read correctly | ⠼⠁⠚⠄⠋⠛⠚ (one number with the braille thousands point) |
| „10 670“ (ordinary space) | correct | – | ⠼⠁⠚⠀⠼⠋⠛⠚ (two numbers) |
| „10 670“ (U+00A0) | „zehn sechshundertsiebzig“ (wrong) | the no-break space becomes a space; correct | two numbers |
| „10 670“ (U+202F) | „zehn sechshundertsiebzig“; „300 000“ is read as „dreihundert null null null“ (wrong) | Unicode normalization, on by default for speech since NVDA 2025.1 (#17017), turns it into a space; correct. Older NVDA versions pass it on | two numbers; computer braille ⠡⠬⡀⠫⠻⠬ |
| „10670“ (point hidden by D-030) | correct | – | ⠼⠁⠚⠋⠛⠚ (one number, no grouping) |

- **Hiding the point keeps the number.**
  - With NVDA and eSpeak NG it changes nothing, because NVDA removes the point itself.
  - It may protect users of voices that could not be tested.
  - Braille readers lose the grouping, which matters for long numbers.
- **The manual's rule is the weakest option.** `sprache.md` recommends „10 670“ with U+202F for large numbers. This contradicts D-030 and does worst with assistive technology.
- **Gaps.** No German screen-reader test of number separators by the DBSV or BFIT-Bund was found. OneCore, Vocalizer (JAWS), Apple and Google voices were not tested.

### 2.7 Side effects of characters drawn by CSS

**Measured in Chromium 160,** for the website technique and D-030 alike:
- `innerText`, `textContent` and a selection (copy) give „Nutzerinnen“ and „300000“.
- Find in page finds „Nutzerinnen“ and „300000“, but not „Nutzer:innen“ or „300.000“.

**Expected, not tested:**
- Machine translation and search engines get „Nutzerinnen“, which they translate as "female users".
- Reader views (Firefox Reader View, Safari Reader) drop the page CSS, so sighted readers also see „Nutzerinnen“ and „10670“.
- Text browsers show the same. The website's `AGENTS.md` calls this intended.

**Further points:**
- **VoiceOver.** VoiceOver on iOS has split text at inline elements (Axess Lab 2018). WebKit bug 246524, „VoiceOver splits words when a span is used in paragraph text“ (2022), was reported on 8 May 2026 as apparently resolved in Safari 26.4 on macOS. A span inside a word may still be read as two items on iOS; not tested.
- **The web only.** Office documents, PDFs, Jetpack Compose and SwiftUI have no generated content. There the colon and the point are real characters, so the same word reads differently on the website and in a PDF or an app.
- **The build's pattern.** The pattern in `docs/.vitepress/config.ts` also hides points in IP addresses and version numbers. Assistive technology then gets „192168100.1“ for „192.168.100.1“ and „Version 1100“ for „Version 1.100“ (measured with the build's pattern). Such numbers need an escape.

### 2.8 Recommendations

**Thousands separator: keep D-030 as built.**

```css
.thousands-separator::before {
  content: '.';       /* browsers without alternative text: drawn and exposed */
  content: '.' / '';  /* drawn for the eye, not exposed to assistive technology */
}
```

- Markup: `10<span class="thousands-separator"></span>670`.
- The name corrects the website's `.decimal-point`; German uses a decimal comma.
- Write it in plain CSS, never with Tailwind's `content-*` utility.
- In `sprache.md`, replace the U+202F rule for large numbers with the point.
- Write large numbers as words where possible („1,2 Millionen“). This helps braille readers and matches Leichte Sprache („fast 15 Tausend Menschen“ instead of „14.795 Menschen“, BMAS).
- Caveats to document: copy, search and translation see „10670“; braille shows no grouping.

**Gender colon: a decision for the association.** D-030 is decided, but this review found that hiding the colon changes the meaning.

Recommended (option A):
- **Real character.** Write the colon as a real character: „Nutzer:innen“, with no span and no class. Remove `.gender-colon` and the colon rule of the Markdown build.
- **Result for users.**
  - NVDA makes the spoken gap by default.
  - Braille shows the sign.
  - Copy, search and translation keep it.
  - JAWS users hear „Doppelpunkt“ unless they lower their punctuation level.
- **Neutral wording first,** as D-030 and the DBSV ask. Always use it in accessible names, where users hear a name on its own: headings, link texts, buttons, form labels, alternative texts and page titles. Examples:
  - „Mitglieder“;
  - „alle, die …“;
  - „Menschen, die einen Screenreader nutzen“ instead of „Screenreader-Nutzer:innen“.

If the association keeps D-030 (option B):
- Keep `.gender-colon` exactly as built: two declarations, plain CSS.
- Document in the manual:
  - Screen readers and braille displays get „Nutzerinnen“ (feminine) or „jeder“ (masculine).
  - Copy, search, translation, reader views and text browsers show the word without the colon.
  - Old browsers expose the colon.
- Never hide a colon that is itself the topic: escape `\:` in the table of gender forms in `sprache.md`.
- Prefer neutral wording in accessible names, as in option A.

Considered and rejected:
- **Alternative text with a space** (`content: ':' / ' '`). Measured link name: „Für Nutzer innen“. Speech gets the gap, but braille shows two words, and „innen“ on its own means "inside".
- **A real U+202F or no-break space as thousands separator.** See § 2.6.

### 2.9 What could not be confirmed

- **Current JAWS, VoiceOver and TalkBack.** Not tested. The JAWS results are BFIT's from March 2021. That JAWS uses the punctuation level „meiste“ by default comes only from secondary sources.
- **Other voices.** Windows OneCore (NVDA's default synthesizer on current Windows), Vocalizer, and the Apple and Google voices were not tested with colons or numbers.
- **Firefox and Safari.** Accessible names come from web-platform-tests only; text in browse mode was not measured.
- **Pause length.** The longer pause for the colon (DBSV, BFIT 2021) was not reproduced with eSpeak NG 1.52.
- **User research.** No study compares hidden and visible gender signs with blind readers.

---

## 3. Task 2 – Leichte Sprache

### 3.1 Legal benchmark

- **BITV 2.0 § 4.** It applies to federal public bodies; for the association it is a benchmark. „Auf der Startseite einer Website einer öffentlichen Stelle sind … folgende Erläuterungen in Deutscher Gebärdensprache und in Leichter Sprache bereitzustellen:
  1. Informationen zu den wesentlichen Inhalten,
  2. Hinweise zur Navigation,
  3. eine Erläuterung der wesentlichen Inhalte der Erklärung zur Barrierefreiheit,
  4. Hinweise auf weitere in diesem Auftritt vorhandene Informationen in Deutscher Gebärdensprache und in Leichter Sprache.“
- **BITV 2.0 Anlage 2 Teil 2.** Thirteen rules for Leichte Sprache on the web, among them:
  - avoid abbreviations, hyphenation at line end, negation, and subjunctive, passive and genitive constructions;
  - address readers personally;
  - „Zusammengesetzte Substantive sind durch Bindestrich zu trennen“;
  - avoid special characters and parentheses;
  - lists for more than three items;
  - „klare Schriftarten mit deutlichem Kontrast und mit einer Schriftgröße von mindestens 1.2 em (120 Prozent)“, at most two typefaces;
  - „Texte werden linksbündig ausgerichtet. Jeder Satz beginnt mit einer neuen Zeile. Der Hintergrund ist hell und einfarbig.“;
  - meaningful symbols and images;
  - addresses not as running text;
  - clear tables.
- **BGG § 11 (4).** „Träger öffentlicher Gewalt sollen Informationen vermehrt in Leichter Sprache bereitstellen.“
- **BFSG.** „Im BFSG steht nichts über Leichte Sprache. Aber im BFSG steht: Schreiben Sie verständlich.“ (BMAS Ratgeber, Heft 2)
- **WCAG 2.2, 3.1.5 Reading Level (AAA).** Where a text needs more than lower-secondary reading ability, supplemental content or a simpler version must be available. Sufficient techniques include:
  - a summary (G86);
  - illustrations (G103);
  - a spoken version (G79);
  - a sign-language version (G160).

  This supports a short summary for technical pages.

### 3.2 The rules: DIN SPEC 33429, the BMAS Ratgeber and the Netzwerk

**DIN SPEC 33429:2025-03 „Empfehlungen für Deutsche Leichte Sprache“.**
- Free of charge at DIN Media, but only with an account and checkout, so not read for this digest.
- The Bundesfachstelle Barrierefreiheit (4 Mar 2025) lists its content:
  - word, sentence and text level;
  - visual design;
  - media (web, PDF, print);
  - the work process;
  - qualifications of writers, checkers and designers;
  - the difference to Einfache Sprache.
- It was developed with people with reading and learning difficulties; the BMAS has funded the work since 2020.

**BMAS Ratgeber Leichte Sprache, Heft 1 and 2** (May 2025, written with the Netzwerk Leichte Sprache). „Die Regeln sind aus den Empfehlungen DIN SPEC 33429.“ The rules that matter for the design system:

- **Words.**
  - Separate long words with a hyphen: „Es gibt auch den Medio-Punkt … In diesem Ratgeber benutzen wir nur den Binde-Strich.“
  - Write numbers as digits, round large numbers and explain percentages.
  - Avoid special characters such as „“ § % & ( ).
  - The colon is a simple punctuation mark with its usual function („Bitte sagen Sie mir: Was wünschen Sie?“). A gender colon would give it a second function inside words.
- **Address.** „Benutzen Sie die Anrede Sie“, because „[d]ie meisten Texte sind für erwachsene Menschen“. „Du“ only for children, or for readers you know and already say „du“ to.
- **Gender.**
  - Neutral words („Menschen“, „Personen“).
  - Avoid neutral forms ending in -ende („schwer zu verstehen“).
  - Otherwise male and female form, „die männliche Form immer zuerst“.
  - Or only the male form, with „Wir meinen alle Menschen“.
- **Layout.**
  - one typeface with distinct letters;
  - emphasis by bold, by a frame or by one more colour;
  - „Schrift-Größe 14 oder größer“ in print;
  - „Ein guter Zeilen-Abstand ist mindestens 1,3“;
  - left-aligned; headings may be centred;
  - every sentence on a new line, no word division at line end, line breaks where the meaning allows;
  - dark text on light, matt paper of 80 g.
- **Websites.**
  - „Hinweise zu Infos in Leichter Sprache sollen auf der Start-Seite stehen.“
  - Mark them „durch den Begriff Leichte Sprache … Und durch ein Symbol oder ein Logo“.
  - A clear layout; no changing photos, advertising or images behind text.
  - Good contrasts that „sich leicht einstellen lassen. Denn manche Menschen lesen im Internet lieber Infos auf dunklem Hintergrund.“ This supports the dark mode next to the BITV's light background.
  - Images next to the text.
  - A read-aloud function that is easy to find.
  - A search with a filter for Leichte Sprache.
  - Clear link texts; link „am besten nur Internet-Seiten in Leichter Sprache“.
- **Checking.** „Lassen Sie den Text von 2 oder mehr Prüfern oder Prüferinnen prüfen.“ A checker in the guide says that the Prüfgruppe has „immer das letzte Wort“.
- **AI (Heft 2).**
  - A translator and a Prüfgruppe check every AI translation.
  - Urgent exceptions are marked: „Ein KI-Programm hat den Text geschrieben. Der Text ist nicht von einer Prüf-Gruppe geprüft.“

**Netzwerk Leichte Sprache, rule book (May 2025).**
- Hyphen in compound words; „Sie“.
- Gender: neutral words („Mensch“, „Person“, „Mitglied“).
- Or „mit dem Sternchen oder dem Doppel-Punkt: Mitarbeiter*innen, Mitarbeiter:innen. Erklären Sie im Text, was die Schreibweise bedeutet.“
- Pair forms are possible, but „[d]amit spricht man nicht alle Geschlechter an“.
- Checking by people with learning difficulties.

**Mediopunkt.**
- **The Netzwerk's information on word separators (01/2022):**
  - 80 % of people with learning difficulties in its survey prefer the hyphen.
  - Screen readers read the Mediopunkt as „Mal“ (JAWS), „Kreis“ (NVDA) or „Mittelpunkt“ (VoiceOver); versions not given.
  - OCR misses it, and braille output varies.
  - The Netzwerk does not put its seal on texts with Mediopunkt.
- **Measured.**
  - Current NVDA (German, default level) replaces „·“ with a space.
  - eSpeak NG reads „Bundes·tag“ as two words.
  - liblouis shows a blank cell in literary braille and ⡄ in computer braille.
  - „Bundes-tag“ stays one word, with the hyphen ⠤.
- **In the manual.** `sprache.md` still offers „Bindestrich oder Mediopunkt“.

**Line length.** None of these sources gives a line length for Leichte Sprache. The value „≤ 45 characters“ in `typography-legibility.md` § 2.12 has no verified source.

### 3.3 Checking, seals and logos

- **Prüfgruppe.**
  - The BMAS and the Netzwerk agree: people with learning difficulties check every text, at least two and preferably more, and they have the last word.
  - `sprache.md` already says that a text is finished only when a Prüfgruppe has read and understood it.
- **BMAS icon „Leichte Sprache“** (page of 22 Apr 2026).
  - „Die DIN SPEC 33429 empfiehlt, Medien und Materialien in Leichter Sprache eindeutig zu kennzeichnen. Dies sollte durch die Kennzeichnung "Leichte Sprache" und ein gut erkennbares und für die Nutzergruppe eindeutig zuordenbares Bildzeichen erfolgen.“
  - The BMAS provides the icon „lizenzfrei“ for media that follow the DIN SPEC, as SVG and PNG in two sizes.
  - The SVG has a single colour (`#1d1d1b`), so it can take the text colour in dark mode. Whether recolouring is allowed is not stated; no restriction was found.
- **European easy-to-read logo** (Inclusion Europe). Free to use if all of these hold:
  - the European guidelines are followed;
  - colour `#333399` (Pantone 072), at least 15 mm;
  - „One or several persons with intellectual disability whose native language is the language you are using in your publication should proofread your publication. The name of the proofreaders should appear in the brochure.“;
  - the credit line „© European Easy-to-Read Logo: Inclusion Europe. More information at https://www.inclusion-europe.eu/easy-to-read/“ appears;
  - Inclusion Europe receives the URL of electronic versions.

  Inclusion Europe can withdraw the permission. The fixed blue reaches only 1.7:1 on the dark-mode background (`color.neutral.950`, computed), so the logo needs a light plate. Light and dark mode may differ in colour only, so the plate must be there in both modes.
- **Seal of the Netzwerk Leichte Sprache.** It is bound to the Netzwerk's rules and to checking by its members, and it is not given for texts with Mediopunkt. Further conditions were not researched.

### 3.4 Respectful wording

| Say | Avoid | Source |
|---|---|---|
| Menschen mit Lernschwierigkeiten | „geistig behindert“, „geistige Behinderung“ (outside quotations of law) | Mensch zuerst in the Teilhabeempfehlungen 2024 of the Federal Government Commissioner for persons with disabilities: „Der Verein bevorzugt die Bezeichnung ‚Menschen mit Lernschwierigkeiten‘“; BMAS and Netzwerk use the same term. BGG § 11 still says „Menschen mit geistigen Behinderungen“ (legal term, D-012) |
| Menschen, die nicht gut lesen können; Erwachsene mit geringer Literalität | „Analphabet:innen“, „funktionale Analphabeten“ | LEO 2018 (Universität Hamburg) speaks of „gering literalisierte Erwachsene“ |
| Menschen mit Demenz; Menschen, die mit Demenz leben | „Demente“, „dementer Mensch“, „Leidende“, „Opfer“, „wie Kinder“ | DADO, Sprachleitfaden Demenz 2020 |
| Menschen, die nicht gut Deutsch können; Menschen, die Deutsch lernen | labels of origin as a reader group | BMAS Heft 1 (target groups) |
| Leichte Sprache, ein Angebot | „vereinfachte Fassung für Behinderte“, „Sonderfassung“, childish images and tone | editorial; BMAS: „Die meisten Texte sind für erwachsene Menschen.“ and a reader's voice: „Ich verstehe schwere Sprache. Ich lese trotzdem gerne Texte in Leichter Sprache.“ |

No guideline of an aphasia organisation was found.

### 3.5 Leichte Sprache and Einfache Sprache

| | Leichte Sprache | Einfache Sprache |
|---|---|---|
| Rules | DIN SPEC 33429:2025-03; BMAS Ratgeber; Netzwerk rule book | DIN 8581-1:2024-05, the German application of DIN ISO 24495-1:2024-03 (plain language) |
| Readers | people with learning difficulties, people with dementia, people who do not speak German well yet, people who cannot read well, and anyone who prefers it | the general public. DIN 8581-1: „Zielgruppe Einfacher Sprache sind ausdrücklich nicht Leser oder Leserinnen mit kognitiven Beeinträchtigungen.“ |
| Form | short sentences with one statement each, every sentence on a new line, hyphenated compounds, explained words, images | ordinary layout; according to the BMAS more information, longer sentences, not every difficult word explained |
| Checking | by a Prüfgruppe, always | usually no check by the target group (BMAS) |
| At the association | separate versions of important pages (D-032) | the normal style of all texts, level B1 (`sprache.md`) |

### 3.6 Which pages, and how readers find them

**Criterion.** A page needs a Leichte Sprache version when people need it to take part: to understand who the association is, and to join, give, ask, attend, complain or use a right.

**Recommended for the website** (rework after the design system):

1. **Start page,** with the four explanations of BITV § 4:
   - what the association does;
   - how the website works;
   - the essentials of the accessibility statement;
   - where else Leichte Sprache can be found.
2. **Über uns:** who we are, what we want, who we work with.
3. **Mitglied werden:**
   - what membership means;
   - what it costs;
   - how to join and how to leave;
   - the membership form, or help with filling it in.
4. **Spenden.**
5. **Kontakt,** also by phone and in person, and how to report a barrier.
6. **Veranstaltungen:**
   - what happens, and where;
   - how accessible the venue is;
   - how to register;
   - costs.
7. **Erklärung zur Barrierefreiheit** and the form for reporting a barrier.
8. **Datenschutz:** a summary in Leichte Sprache with a link to the full text.
9. **News** that affect readers' rights or daily lives, decided case by case.

**In the manual (D-032).** One page, „Das Design-System in Leichter Sprache“:
- what the design system is and whom it is for;
- why most of it is a technical text;
- whom to ask.

Component specifications and token pages are not translated.

**Findability:**
- **Header link.** A link „Leichte Sprache“ with the BMAS icon in the header of every page.
  - It is visible without scrolling, also at 320 CSS px, and not only inside a collapsed menu.
  - A BFIT-Bund handout reports that DIN SPEC 33429 (7.2.2.1) asks for exactly this. The handout returned HTTP 403, so this is unverified.
- **Target.** The link leads to the Leichte Sprache version of the current page. Where there is none, it leads to the Leichte Sprache start page, which lists all such pages.
- **The way back.** Leichte Sprache pages carry a link back to the full page, worded in Leichte Sprache. The Netzwerk calls ordinary language „Alltagssprache“; the label is to be agreed with the Prüfgruppe.
- **Label.** The visible label is the term itself, „Leichte Sprache“, never the icon alone. The icon next to the text is decorative (`alt=""`).
- **Search.** The search gets a filter for Leichte Sprache (BMAS).
- **Same quality.** Leichte Sprache pages use the same brand, header and care as all other pages. They are not a reduced special edition. On top come:
  - text of at least 1.2 em (BITV);
  - one sentence per line;
  - images next to the text;
  - one accent colour.
- **Possible classes** (English, by convention): `.easy-read` for a page or region in Leichte Sprache, and `.easy-read-link` for the header link. "Easy-to-read" is the European term (Inclusion Europe).

### 3.7 Saying why technical specifications are not translated

**Principles:**
- **Purpose and audience.** Name the purpose and audience of the text, never the limits of its readers: „Dieser Text ist für Menschen, die Internet-Seiten bauen“, not „Dieser Text ist zu schwer für Sie“.
- **The essentials anyway.** Give the essentials in Leichte Sprache (a summary, WCAG technique G86) and a person to ask.
- **No apology, no false promise.** Do not apologise in a way that talks down to readers, and do not promise translations that will not come.
- **Same wording everywhere.** Use the same text on every technical page.

**Draft in Leichte Sprache,** to be checked by a Prüfgruppe (it uses „Sie“, see § 5; „Apps“ may need an explanation). Superseded in part: at Review 1b the association chose „du“ for Leichte Sprache too (D-046).

```text
Diese Seite ist ein Fach-Text.
Der Fach-Text ist für Menschen,
die Internet-Seiten und Apps bauen.
Im Fach-Text stehen viele Fach-Wörter.
Diese Menschen brauchen die Fach-Wörter für ihre Arbeit.
Darum gibt es den Fach-Text nicht in Leichter Sprache.

Hier steht in Leichter Sprache,
worum es im Fach-Text geht:
[2 oder 3 Sätze]

Sie haben eine Frage?
Dann schreiben Sie uns.
Oder rufen Sie uns an.
```

**Draft for `sprache.md`** (ordinary German, „du“):

> Was Menschen brauchen, um bei uns mitzumachen, gibt es auch in Leichter Sprache: wer wir sind, wie du Mitglied wirst, wie du uns erreichst, unsere Veranstaltungen und unsere Erklärung zur Barrierefreiheit. Technische Spezifikationen übersetzen wir nicht. Sie richten sich an Fachleute, die Websites und Apps bauen, und brauchen genaue Fachbegriffe. Eine Seite in Leichter Sprache sagt, worum es in ihnen geht und wen man fragen kann.

**Avoid:**
- „Diese Seite ist leider zu kompliziert für Leichte Sprache.“
- „Für Menschen mit Lernschwierigkeiten ist dieser Inhalt nicht geeignet.“

### 3.8 Recommendations

1. **Rules.**
   - Take BITV 2.0 § 4 and Anlage 2 Teil 2 as the minimum.
   - Use the BMAS Ratgeber 2025 as the working rules until the DIN SPEC 33429 has been read in full. The DIN SPEC is free with a DIN Media account.
2. **Hyphen only, no Mediopunkt.** Correct `sprache.md`.
3. **No gender colon in Leichte Sprache.**
   - Use neutral words.
   - Otherwise, the Prüfgruppe decides between pair forms (BMAS) and a sign with an explanation (Netzwerk).
   - The capito study found the colon understood by very few readers. In Leichte Sprache the colon also has its ordinary function.
4. **Design-system work, once the association has decided:**
   - a layout brick for Leichte Sprache pages: text at least 1.2 rem, line spacing at least 1.3, one sentence per line, left-aligned, no hyphenation (D-017), images beside the text, no text over images, one accent colour, dark mode on request;
   - the header link with the icon;
   - print rules: 14 pt or more, matt paper of 80 g;
   - the respectful wording from §§ 3.4 and 3.7.
5. **Checking.**
   - A paid Prüfgruppe of at least two people with learning difficulties, who have the last word.
   - If the Inclusion Europe logo is used, name them.
   - AI drafts only with a translator and a Prüfgruppe.

### 3.9 What could not be confirmed

- **The full DIN SPEC 33429.** Not read: its design rules (section 6.3), its rule for the link (7.2.2.1), and its positions on line length, Mediopunkt, gender and „Sie“.
- **The BFIT-Bund handout „Leichte Sprache auf Websites“.** HTTP 403 and no archived copy; known only from a search excerpt.
- **Seal conditions** of the Netzwerk beyond the Mediopunkt rule.
- **The BMAS icon.** Whether it may be recoloured.
- **Aphasia.** No guideline from an aphasia organisation was found.

---

## 4. Corrections for existing documents (not made in this review)

**`docs/marke/sprache.md`** (line numbers as of 18 Dec 2026):
- Line 39: „Bindestrich oder Mediopunkt, zum Beispiel ‚Bundes·tag‘“ should allow the hyphen only.
- Line 43: the open decision on Leichte Sprache is decided (D-032).
- Lines 72–80: the gender section is still marked as an open decision (now D-030).
  - Line 78: the example „Nutzer:innen“ needs `\:`, otherwise screen readers get „Nutzerinnen“.
- Line 97: „10 670“ with U+202F contradicts D-030 („10.670“).
- Line 187: „Screenreader-Nutzer:innen“ is read as „Screenreader-Nutzerinnen“. Prefer „Menschen, die einen Screenreader nutzen“.
- Line 209: leichte-sprache.org now redirects to netzwerk-leichte-sprache.de.
- Line 213: the bukof link returns 404. Replace it with the bukof.de link in § 6.

**`research/typography-legibility.md`:**
- § 2.10: the BFIT-Bund position is outdated since the 2023 update.
- § 2.12: the line length of „≤ 45 characters“ for Leichte Sprache is unverified.

**`docs/.vitepress/config.ts`:** the thousands pattern also matches IP addresses and version numbers (§ 2.7).

---

## 5. Open questions for the association

1. **Gender colon.** Keep it hidden (D-030), or write it as a real character (option A, § 2.8)? A short test with three to five screen-reader users and one or two braille readers would help the decision.
2. **Form of address in Leichte Sprache.** „Sie“ (BMAS, Netzwerk), or the association's „du“?
3. **Gender in Leichte Sprache.** Neutral words, and otherwise pair forms (BMAS) or the colon with an explanation (Netzwerk)? Or does the Prüfgruppe decide?
4. **Marking.** The BMAS icon (licence-free; recommended for the link) and/or the Inclusion Europe logo on checked texts (named proofreaders, credit line)?
5. **Checking.** Who checks the texts (which Prüfgruppe or office for Leichte Sprache), and with what budget?
6. **Pages.** Which pages exactly (§ 3.6), and do news items get Leichte Sprache?
7. **German Sign Language.** BITV § 4 asks for the same start-page explanations in German Sign Language. Does the association want them?
8. **DIN SPEC 33429.** May we get it through a free DIN Media account, so that sections 6.3 and 7.2.2.1 can be checked?

---

## 6. Sources

### Gender-inclusive language

- **Rat für deutsche Rechtschreibung (2024):** Amtliches Regelwerk, aktualisierte Fassung 2024, pp. 153–154 (copy of the Lower Saxony Ministry of Education). https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf
- **Rat für deutsche Rechtschreibung:** website, checked 17 Dec 2026. https://www.rechtschreibrat.com/
- **KMK (12 Jul 2024):** Anpassung des Amtlichen Regelwerks für deutsche Rechtschreibung. https://www.kmk.org/aktuelles/pressearchiv/mitteilung/anpassung-des-amtlichen-regelwerks-fuer-deutsche-rechtschreibung.html
- **Stuttgarter Zeitung (3 Aug 2025):** Duden-Chefin: Gendern nicht auf Sonderzeichen reduzieren. https://www.stuttgarter-zeitung.de/politik/deutsche-rechtschreibung-duden-chefin-gendern-nicht-auf-sonderzeichen-reduzieren-78939463.html
- **DBSV:** Gendern (position of 2019, last reworded March 2024). https://www.dbsv.org/gendern.html
- **BFIT-Bund / Koehler, Wahl (Aug 2021):** Empfehlung zu gendergerechter, digital barrierefreier Sprache (archived copy). http://web.archive.org/web/20230906073828/https://www.bfit-bund.de/DE/Publikation/empfehlung-gendergerechte-digital-barrierefreie-sprache-studie-koehler-wahl.html
- **BFIT-Bund (21 Nov 2023):** Die digitale Barrierefreiheit auf der semiotischen Ebene der Genderzeichen. https://www.bfit-bund.de/DE/Publikation/digitale-barrierefreiheit-semiotik-genderzeichen.html
- **Universität Bremen (1 Dec 2023):** Updated report on digital accessibility and gender symbols. https://www.uni-bremen.de/en/hospo/news/details/updated-report-on-digital-accessibility-and-gender-symbols
- **bukof (7 Jun 2022):** Doppelpunkt oder Sternchen? Zur Frage der Barrierearmut einer gendersensiblen Sprache. https://bukof.de/wp-content/uploads/22-06-07-bukof-Stellungnahme-Doppelpunkt-oder-Sternchen.pdf
- **Ebner, C. (2023):** Leicht verständliche Sprache genderfair! Universität Graz, commissioned by capito. https://www.iict.uzh.ch/dam/jcr:f4c7fe19-2985-4a6f-af69-74feeac66dfc/genderstudie-2023-vollversion.pdf
  - Press release: https://www.capito.eu/app/uploads/PA_capito_Leicht-verstaendlich-gendern.pdf
- **Berliner Zeitung (3 Aug 2025):** Weimer verbietet Genderzeichen in seiner Behörde. https://www.berliner-zeitung.de/article/nicht-in-seiner-behoerde-wolfram-weimer-verbietet-genderzeichen-2346545
- **news4teachers (Oct 2025):** Kulturrat gegen Genderverbote. https://www.news4teachers.de/2025/10/kulturrat-gegen-genderverbote-in-der-juengeren-generation-vielfach-etabliert/
- **Ochs, Rüdiger (2025):** Of stars and colons (IDS). Not read; behind bot protection. https://ids-pub.bsz-bw.de/frontdoor/deliver/index/docId/13158/file/Ochs_Ruediger_Of_stars_and_colons_2025.pdf

### Screen readers, braille, browsers

- **NVDA source:**
  - German symbol dictionary: https://github.com/nvaccess/nvda/blob/master/source/locale/de/symbols.dic
  - Default configuration: https://github.com/nvaccess/nvda/blob/master/source/config/configSpec.py
  - Synthesizer order: https://github.com/nvaccess/nvda/blob/master/source/synthDriverHandler.py
  - Change log (Unicode normalization on by default, #17017): https://github.com/nvaccess/nvda/blob/master/user_docs/en/changes.md
- **eSpeak NG 1.52.0:** https://github.com/espeak-ng/espeak-ng
- **liblouis 3.33.0** (tables `de-g0.utb`, `de-g1.ctb`, `de-g2.ctb`, `de-de-comp8.ctb`): https://github.com/liblouis/liblouis
- **W3C:** Accessible Name and Description Computation 1.2. https://www.w3.org/TR/accname-1.2/
- **W3C:** CSS Generated Content Module Level 3, Editor's Draft of 14 Dec 2026 (§ 1.2, Alternative Text for Accessibility). https://drafts.csswg.org/css-content-3/
- **web-platform-tests:** `accname/name/comp_name_from_content.html`, stable runs of 17 Dec 2026. https://wpt.fyi/results/accname/name/comp_name_from_content.html
- **MDN browser-compat-data:** `css.properties.content.alt_text`. https://github.com/mdn/browser-compat-data/blob/main/css/properties/content.json
- **Chrome for Developers:** Accessible generated content. https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessible-generated-content
- **WebKit bug 246524:** AX: VoiceOver splits words when a span is used in paragraph text. https://bugs.webkit.org/show_bug.cgi?id=246524
- **Axess Lab (2018):** Text splitting causes screen reader problems. https://axesslab.com/text-splitting/

### Leichte Sprache

- **BITV 2.0 § 4:** https://www.gesetze-im-internet.de/bitv_2_0/__4.html
- **BITV 2.0 Anlage 2:** https://www.gesetze-im-internet.de/bitv_2_0/anlage_2.html
- **BGG § 11:** https://www.gesetze-im-internet.de/bgg/__11.html
- **W3C:** Understanding SC 3.1.5 Reading Level. https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html
- **DIN SPEC 33429:2025-03:** Empfehlungen für Deutsche Leichte Sprache. https://www.dinmedia.de/de/technische-regel/din-spec-33429/387728031
- **Bundesfachstelle Barrierefreiheit (4 Mar 2025):** DIN SPEC Leichte Sprache veröffentlicht. https://www.bundesfachstelle-barrierefreiheit.de/SharedDocs/Kurzmeldungen/DE/din-spec-leichte-sprache-veroeffentlicht
- **Bundesfachstelle Barrierefreiheit:** BMAS-Ratgeber Leichte Sprache veröffentlicht. https://www.bundesfachstelle-barrierefreiheit.de/SharedDocs/Kurzmeldungen/DE/bmas-ratgeber-leichte-sprache-veroeffentlicht
- **BMAS (May 2025):** Ratgeber Leichte Sprache, Heft 1: Regeln. https://www.bmas.de/SharedDocs/Downloads/DE/Publikationen/a752l-1-ratgeber-zu-den-regeln-von-leichter-sprache.pdf?__blob=publicationFile&v=3
- **BMAS (May 2025):** Ratgeber Leichte Sprache, Heft 2: Arbeit mit Leichter Sprache. https://www.bmas.de/SharedDocs/Downloads/DE/Publikationen/a752l-2-ratgeber-zur-arbeit-mit-leichter-sprache.pdf?__blob=publicationFile&v=3
- **BMAS (22 Apr 2026):** Icon „Leichte Sprache“ zum Download. https://www.bmas.de/DE/Soziales/Teilhabe-und-Inklusion/Leichte-Sprache-anwenden/icon-leichte-sprache-zum-download.html
- **Netzwerk Leichte Sprache (May 2025):** Regelwerk. https://www.netzwerk-leichte-sprache.de/fileadmin/content/documents/regeln/Regelwerk_NLS_web.pdf
- **Netzwerk Leichte Sprache (01/2022):** Information zur Verwendung von Worttrennzeichen. https://netzwerk-leichte-sprache.de/fileadmin/content/documents/regeln/Information-zur-Worttrennung_Alltagssprache.pdf
- **Inclusion Europe:** How to use the European Easy-to-Read Logo. https://www.inclusion-europe.eu/wp-content/uploads/2021/02/How-to-use-ETR-logo..pdf
- **Beauftragter der Bundesregierung für die Belange von Menschen mit Behinderungen (Jan 2024):** Teilhabeempfehlungen 2024. https://www.publikationen-bundesregierung.de/resource/blob/2277604/2331498/2f5d429ce845bb2f2df31f4c8ea49366/teilhabeempfehlungen-2024-alltagssprache-23-01-2024-download-bbmb-data.pdf?download=1
- **LEO 2018, Presseheft** (Universität Hamburg): https://leo.blogs.uni-hamburg.de/wp-content/uploads/2022/09/LEO2018-Presseheft.pdf
- **DADO (2020):** Sprachleitfaden Demenz. https://www.apothekerkammer.at/fileadmin/user_upload/SPRACHLEITFADEN_2020.pdf
- **DIN 8581-1:2024-05:** Einfache Sprache – Anwendung für das Deutsche – Teil 1: Sprachspezifische Festlegungen. https://www.dinmedia.de/de/norm/din-8581-1/377238273
- **DIN ISO 24495-1:2024-03:** Einfache Sprache – Teil 1: Grundsätze und Leitlinien. https://www.dinmedia.de/de/norm/din-iso-24495-1/375008622
