# Human design vs. AI slop: research digest

Date: 17 December 2026. Scope: Digitale Barrierefreiheit e.V. design system (print and digital).
Decision context: **Inter stays the screen typeface and Facit the print typeface.** "Inter look" is therefore treated as a risk to offset through layout, brand motifs and type styling. It is not a font to replace.

Evidence levels used below:
- **A** = empirical study or quantitative measurement.
- **B** = primary documentation from a design-system or brand team, or a canonical design text.
- **C** = consistent practitioner consensus from several independent sources.
- **D** = single opinion or anecdote.

Items marked *(not re-verified)* are cited from established literature and were not fetched again in this session.

---

## 1. Summary: the takeaways that matter

1. **"AI slop" means design with no author.** It is the statistical median of the web, not ugliness. Anthropic's own frontend team calls the cause "distributional convergence": "Safe design choices … dominate web training data" (Rajasekaran et al., 2025). Canatselis (2026) describes it as "competent interfaces that default to the statistical average". So the cure is decisions that only this association would make. Removing a list of bad patterns is not enough.
2. **The tells can be measured, and they come in clusters.** Krebs (2026) checked 1,590 Show HN sites with deterministic DOM/CSS rules and an estimated 5–10 % false positive rate. 22 % of the sites triggered 4 or more of the 16 patterns, and 32 % triggered 2–3. One trait is not a verdict, but a cluster of 4 or more is. Our checklist therefore uses a threshold rule.
3. **The most frequent visual tells** in a reported 500-site sample: gradients in backgrounds or titles (28 %), unmodified shadcn/ui (23.5 %), centered heroes (23.5 %), permanent dark mode with grey text (20.3 %), and identical icon-topped feature cards (20.1 %). Further down come glassmorphism (17.1 %), trendy display fonts (15.8 %), accent stripes on cards (13 %), stat banners (12.2 %) and purple CTAs (10.7 %). Source: GIGAZINE's report of Krebs' study (2026). These per-pattern figures are not on the current version of Krebs' post, so treat them as indicative.
4. **Our current website shows about five of these tells:**
   - Inter
   - a gradient CTA with a glow
   - radial "light" gradients on navy
   - a row of four equal cards
   - a stat row with a gradient accent bar

   Generic stock photos (paper figures, hands) come on top. The site would land in the top AI-like tier even though humans made it. Bootstrap-era sites looked the same, so the issue is genericness, not AI.
5. **The membership-banner ring is the model to follow.** It is a brand-derived motif, used with intent and in only one place. GOV.UK did exactly this in its 2025 brand refresh: the dot from the wordmark became a "guide and companion" across channels. Its rules say "do not overuse the dot", "do not apply shadows or gradients" and "do not crop the dot so that it becomes abstract" (GOV.UK brand guidelines, 2025). Our ring segments, three dots and speech-bubble foot should get the same kind of codified rules.
6. **Familiarity and distinctiveness have to be balanced, not traded off.** First impressions form in about 50 ms. Sites that are low in complexity and high in prototypicality are liked best (Lindgaard et al., 2006; Tuch et al., 2012). Aesthetic preference rises with typicality *and* novelty together: the "MAYA" principle (Hekkert et al., 2003). In practice:
   - Keep interaction patterns conventional: navigation, forms, buttons and focus. GOV.UK, NHS and KERN all do this.
   - Make the brand layer distinctive: motifs, typography, photography and voice.
7. **Distinctive brand assets work by repetition.** Brand-science research (Romaniuk, 2018 *(not re-verified)*) shows that recognition comes from a few unique assets, used consistently over years. A pile of decorative effects does not build it. Aicher's Munich 1972 work, DB and BVG show the same: few elements, rigid consistency, and wit within the system.
8. **People pay a measurable "AI penalty."**
   - Identical images are rated lower on liking, beauty, profundity and worth when labelled AI-made (Bellaiche et al., 2023).
   - AI-generated ads are often recognised, rated "annoying, boring, confusing", and produce weaker memory activation, with a "negative halo" on the brand (NIQ, 2024; EEG n ≈ 150, survey n > 2,000; company research).

   For a non-profit whose currency is trust, looking machine-made is a reputational risk.
9. **Imagery is the biggest single lever.**
   - NICE bans AI imagery, contrived stock and clip art (NICE photography guidelines).
   - NHS England requires real patients and staff, with consent.
   - Sozialhelden's Gesellschaftsbilder.de offers more than 2,500 reviewed, non-clichéd photos of disabled people.

   Paper figures and hands are exactly the "contrived stock imagery to illustrate concepts" that NICE prohibits.
10. **Copy gives itself away faster than visuals.** Typical tells:
    - "not just X, but Y" (negative parallelism)
    - reflexive groups of three
    - inflated significance ("pivotal", "testament")
    - vague attributions
    - bold-label bullet lists
    - title-case headings
    - emoji bullets

    Sources: Wikipedia, *Signs of AI writing*; vocabulary shift measured by Kobak et al., 2025. Typical German equivalents are "eintauchen", "entscheidend", "maßgeschneidert", "nahtlos", "ganzheitlich", "In der heutigen schnelllebigen Welt" and "nicht nur …, sondern auch".
11. **Disability organisations show that accessibility and character go together.** Examples: Scope's yellow icon circle and the 3,000 colour pairs it tested with disabled people (2024), and RNIB's "See differently" with humour and a sonic logo (2018). Accessibility is no excuse for blandness, and blandness is no proof of accessibility. Glassmorphism, gradient text and low-contrast dark themes are both AI tells *and* accessibility failures (NN/g, 2025).
12. **Checklists treat symptoms.** The root cause is skipping the moment of judgement between generating and shipping (Canatselis, 2026). Every review should end with three questions. Does this feel like it came from somewhere? Does it have a voice? Would anyone notice if it disappeared?

---

## 2. Findings by topic

### 2.1 Tell-tale traits of AI-generated and template-driven UI (2023–2026)

**Why convergence happens.**
- Anthropic's article "Improving frontend design through Skills" (Rajasekaran, Wei, Bricken, 12 Nov 2025, https://claude.com/blog/improving-frontend-design-through-skills) states that without guidance LLMs default to "Inter fonts, purple gradients on white backgrounds, and minimal animations". It lists "overused font families (Inter, Roboto, Arial, system fonts)", "clichéd color schemes" and "predictable layouts and component patterns". It also recommends "dominant colors with sharp accents" over "timid, evenly-distributed palettes". **B**.
- Tool defaults add to the effect. v0, Lovable and Claude Code commonly start from Inter + shadcn/ui + Lucide icons + Tailwind (dev.to/alanwest, 2025). **C**.
- The indigo default: Adam Wathan joked on 7 Aug 2025 that Tailwind UI's `bg-indigo-500` buttons led "every AI generated UI" to be indigo. The causal path through training data is plausible but not proven. **D** (illustrative).

**Measured prevalence.**
- Krebs, "Scoring Show HN submissions for AI design patterns", 20 Apr 2026, https://www.adriankrebs.ch/blog/design-slop/. **A** for the method, with limits: the sample is tech-founder sites, not NGO sites.
  - Method: Playwright plus deterministic checks on 1,590 sites.
  - Tiers: High (4+ patterns) 22 %, Medium (2–3) 32 %, Low (0–1) 46 %.
  - Pattern list in the tool (github.com/AdrianKrebs/ai-design-checker): templated display fonts (Space Grotesk, Instrument Serif, Geist, Syne, Fraunces); a single hero word in a second font, italic or colour; "vibe purple"; gradient backgrounds or gradient-clipped text; accent stripe on card top or left; glassmorphism; coloured glow shadows; emoji nav; centered hero in Inter; permanent dark mode with muted grey text; 1·2·3 steps; stat banner; pill badge above H1; FAQ accordion.
- Per-pattern shares as reported by GIGAZINE (23 Apr 2026, https://gigazine.net/gsc_news/en/20260423-design-slop): see Summary point 3, plus all-caps labels 10.5 %, numbered steps 9.4 %, pill badge 4.7 %, glow 4.3 % and emoji nav 3.8 %. **B–C** (secondary source).
- How to read the numbers: gradients, default component libraries, centered heroes and identical feature grids are *very common*, at roughly 1 in 4–5 sites. Glows and emoji navigation are *rarer, but highly diagnostic*.

**Practitioner catalogues.**
- Canatselis, "Spot the Slop", 23 Jul 2026, https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c, lists:
  - typography with no opinion
  - purple-to-blue gradients
  - generic headlines ("Build the future of work")
  - "uniform everything": identical padding, radius and card heights
  - missing empty, error and loading states
  - absent motion, or identical motion everywhere
  - everything visible at once

  **C**: it agrees with Krebs and Anthropic.

**Glass, glow and gradient effects.**
- NN/g, "Glassmorphism: Definition and Best Practices" (https://www.nngroup.com/articles/glassmorphism/): overuse creates "significant accessibility and usability problems".
- NN/g, Budiu, "Liquid Glass Is Cracked, and Usability Suffers in iOS 26" (Oct 2025, https://www.nngroup.com/articles/liquid-glass/): translucent layers make elements "often invisible". Apple added a reduce-transparency toggle within about two months. **B**.
- Gradient text inherits the same contrast problem. Contrast varies along the gradient, so the weakest point decides. **C**.

**Copy patterns.**
- Wikipedia, "Signs of AI writing" (WikiProject AI Cleanup, 2025, https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). **B** (curated from thousands of cases). Tells it lists:
  - inflated significance ("stands as a testament", "pivotal role", "underscores")
  - trailing "-ing" clauses ("highlighting…", "fostering…")
  - vague attributions ("experts argue")
  - negative parallelisms ("not just X, but Y")
  - rule of three
  - copula avoidance ("serves as", "boasts")
  - title-case headings
  - overused bold
  - inline-header bullet lists
  - emoji in headings

  The page itself warns that the signs are indicators, not proof, and that human judges score near chance.
- Vocabulary shift: Kobak et al., *Science Advances* 11(27), 2025, doi:10.1126/sciadv.adt3813. 15 M PubMed abstracts show "excess" style words such as delve, showcasing and underscore. A lower bound of more than 10 % of 2024 abstracts was LLM-processed. **A**.
- German: t3n (https://t3n.de/news/ki-texte-erkennen-phrasen-chatgpt-claude-1766310/) and drweb.de note "eintauchen", "entscheidend", "Potenzial", "Erkenntnisse", "Lass uns gemeinsam…" and exaggerated enthusiasm. Their key point: the clustering is diagnostic, single words are not. **C**.
- Em dashes: the Wikipedia page now lists overused em dashes among "historical" indicators. They are suspicious only in formulaic use. **C**.

**AI imagery.**
- Kamali, Nakamura, Chatzimparmpas, Hullman, Groh, "How to Distinguish AI-Generated Images from Authentic Photographs" (arXiv 2406.08651, 2024) gives five artifact classes:
  - anatomical (hands, teeth, ears)
  - stylistic (waxy or glossy skin, over-smooth "cinematic" lighting)
  - functional (objects that cannot work)
  - physics (shadows, reflections)
  - sociocultural (implausible scenes)

  A CHI 2025 follow-up collected about 750k judgements from 50k participants and shows humans are fooled more and more. **A**.
- Implication: we cannot rely on spotting AI images. We need a provenance rule: real photos, documented source and consent.

**Audience response.**
- Bellaiche et al., "Humans versus AI…", *Cognitive Research* 8:42 (2023), https://pubmed.ncbi.nlm.nih.gov/37401999/. The same images were rated lower when labelled AI. Perceived effort and story moderated the effect. **A**.
- NIQ press release, 12 Dec 2024 (https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/). **A−** (vendor research, no full paper).
- Fake testimonials and statistics: the US FTC's 2024 rule bans fake (including AI-generated) reviews. In the EU and Germany, fake reviews are unfair commercial practices under the Omnibus Directive and the UWG *(not re-verified)*. Unsourced "10,000+ users" banners are a known template trope (Krebs). **B/C**.

### 2.2 What characterises human craft

- **Grid as a tool for order *and* tension.** Müller-Brockmann, *Grid Systems in Graphic Design* (1981). The grid gives proportion and rhythm, and deliberate breaks of it create emphasis. Tschichold, *Die neue Typographie* (1928), made asymmetry the dynamic default. **B** (canonical).
- **Hierarchy through strong scale contrast**, not through boxes, shadows and colour fills. Bringhurst, *The Elements of Typographic Style*, covers scale, measure, vertical rhythm, hanging punctuation and optical alignment. On the web, `text-wrap: balance/pretty` and the grid now make this feasible. `hanging-punctuation` is Safari-only. **B**.
- **Real content first.** Zeldman: "Content precedes design. Design in the absence of content is not design, it's decoration." NN/g eyetracking showed that users ignore generic stock photos and look at photos of real people and real things (Nielsen, "Photos as Web Content", 2010 *(not re-verified)*). **A/B**.
- **Few motifs, consistently applied.**
  - Otl Aicher, Munich 1972: a restricted "cheerful" palette that deliberately avoided red and black, grid-based pictograms, and one system across every medium.
  - Deutsche Bahn: strict CD; DB Type by Spiekermann and Schwartz.
  - BVG: system yellow, plus the witty "Weil wir dich lieben" campaign, which shows that a strict system can carry humour.

  *(Facts well documented; not re-verified this session.)* **B**.
- **Wit and surprise.** McAlhone & Stuart, *A Smile in the Mind* (1996/2016): the "idea" engages the reader to complete the meaning. RNIB's 2018 rebrand used humorous films; BVG uses self-irony. **B/C**.
- **Handmade and tactile elements**: real paper, print textures, handwriting, physical photography. They signal effort, which Bellaiche et al. found raises liking. **A** (mechanism), **C** (trend).
- **Restraint.** Anthropic's own guidance favours dominant colours with sharp accents. GOV.UK says: "It should always serve a clear purpose." **B**.

### 2.3 Exemplary public-sector, non-profit and disability systems

| Organisation | Learn | Avoid |
|---|---|---|
| **GOV.UK Design System + 2025 brand refresh** (brand.design-system.service.gov.uk) | Conventional, tested components. One brand device (the dot) with written roles (guides, highlights, illustrates, informs) and explicit don'ts (no overuse, no gradients or shadows, no distortion, no strokes, no abstract crops). "One brand. Many places." | Copying its austerity for campaign work. Even GOV.UK separates service UI from brand expression. |
| **KERN UX-Standard** (kern-ux.de) | Open (EUPL), technology-independent, themeable kit for German administration. Becomes an IT-Planungsrat product on 1 Jan 2027, with a community of more than 650 members. Basis of DIN SPEC 66336. Use it as the reference for German form and interaction conventions. | Its neutrality as a brand. It is a base layer, not an identity. |
| **Corporate Design der Bundesregierung** (styleguide.bundesregierung.gov.de; MetaDesign; BundesSans/BundesSerif 2012) | "Basiselemente gelten überall, unabhängig vom Medium", and each medium still gets an appropriate form. The flag bar shows how a single striped element can carry a whole identity. | Rigidity that makes ministries indistinguishable. Restrictive font licensing; we should prefer licensable fonts. |
| **NHS service manual and identity** | Functional colour roles: yellow focus state; aim for AAA where possible; "make sure what the colour is saying is available in other ways". Voice: "calm and reassuring", "you", no patronising "should". Imagery shows real patients and staff with consent. Principle: "Do the hard work to make it simple." | Overextending one blue. Their extended palette is "not tested for digital". |
| **NICE** (indepth.nice.org.uk/photography) | "Do not use AI-generated imagery". No contrived concept stock, no clip art or stickers, no overlays on photos. | Nothing; adopt it nearly verbatim. |
| **Aktion Mensch** | Renamed from "Aktion Sorgenkind" around 2000. Language and identity moved from pity to rights; the redesign was by select communications. | Lottery-style campaign loudness. |
| **Sozialhelden** (Leidmedien, Wheelmap, Gesellschaftsbilder) | Leidmedien: language without pity ("leidet an", "an den Rollstuhl gefesselt", "trotz Behinderung"). Gesellschaftsbilder: more than 2,500 reviewed, licensable photos. Wheelmap: a colour code that is also labelled. | Traffic-light semantics that rely on red and green alone. |
| **DBSV / Lebenshilfe** | DBSV is the institutional home of blind people's symbols; our armband motif must be used respectfully and never trivially. Lebenshilfe pioneered Leichte Sprache; provide easy-language versions as part of the system. *(Visual details of their current identities not verified.)* | Dated, low-energy charity aesthetics. |
| **W3C WAI site** (redesign launched May 2018, Henry & Eggert) | Content-first, sober, accessible by construction, iterated in public. | Low brand character. Good for documentation, too plain for campaigns. |
| **Scope (UK)** | 2018 (The Team): equals-sign idea, custom face "Hargreaves" named after a disabled council member, off-white to reduce glare. 2024 refresh: about 1,000 disabled people consulted, 3,000+ colour pairs tested, Labil Grotesk, and "icons always sit on a yellow circle". | Sources conflict on agency and font history. |
| **RNIB** | 2018, The&Partnership: logo letter spacing and shape tested with partially sighted people; "See differently" means seeing the person; humour; later a sonic logo, which matters for video and audio. | Nothing major. |

---

## 3. Checklists for reviewing screenshots

**How to score:** flag ≥ 4 slop indicators, or fewer than 8 craft indicators, as "rework". Each item can be seen on a screenshot. The "Fix" column says what to do. ★ marks a trait the current website (2026) shows.

### 3.1 AI slop indicators (30)

| # | Indicator | Fix |
|---|---|---|
| 1 | ★ Gradient fill on a button or CTA | Flat brand blue #1d71b8 with white text. Hover = darker shade. Strong focus ring. |
| 2 | ★ Coloured glow or blurred box-shadow behind buttons or cards | Remove it. If depth is needed, use a 1px border or a solid offset. |
| 3 | ★ Radial "light" or "aurora" gradients on dark bands | Flat anthracite or navy plus one cropped ring segment or a stripe pattern. |
| 4 | Gradient-clipped (gradient) text | Solid text. Emphasis through size, weight, or a yellow underline stripe. |
| 5 | Glassmorphism: translucent panels over blurred backgrounds | Opaque surfaces. |
| 6 | Purple, indigo or violet accents outside the palette | Brand tokens only. |
| 7 | ★ Inter set uniformly in default weights with medium scale contrast ("Inter look") | Keep Inter, but use a tight weight pair (400/700), a scale ratio ≥ 1.333, tighter tracking on display sizes, `font-feature-settings` (ss01/cv11, tabular figures), and Facit in all fixed artwork that is printed. |
| 8 | Centered hero: huge headline + subline + two buttons | Left-aligned, grid-anchored hero. One primary action. A real photo or a motif crop. |
| 9 | Pill badge above the H1 ("New · …") | Delete it, or put a real date or dateline as small text. |
| 10 | One hero word in a different font, italic or gradient | Emphasise with content, not effects. |
| 11 | ★ Row of 3, 4 or 6 identical cards with an icon on top | Vary the weights: one lead item plus a list. Or use a numbered editorial list with ring-segment markers. |
| 12 | Bento grid of rounded tiles with no content rationale | Use it only when content sizes differ for real reasons. Otherwise use a column grid. |
| 13 | Rounded-2xl plus soft shadow on every container | Define 2–3 radius tokens. Most content needs no box. |
| 14 | Coloured accent stripe on the top or left edge of cards | Reserve stripes for the brand stripe motif, used semantically (e.g., a quote or a status). |
| 15 | ★ Stat banner ("10,000+ … · 99 % …"), especially unsourced | Fewer figures, with source and year, set large in tabular figures. Turn one figure into a story. |
| 16 | Generic 1·2·3 "how it works" steps | Only for real processes; show the actual steps. |
| 17 | Emoji used as icons or bullet points | Brand icon set, or no icons (screen readers announce emoji names). |
| 18 | Sparkle ✨ / magic icons, abstract 3D blobs, floating orbs | Remove them. Use logo-derived geometry. |
| 19 | Permanent dark mode with grey body text | Light default; body text ≥ 7:1 where possible. |
| 20 | Uniform spacing everywhere, so that section, card and element gaps feel equal | A spacing scale with clear proximity steps (e.g., 8/16/32/64/128). |
| 21 | ★ Every section a full-width band, alternating colour (zebra stacking) | Vary the structure: open white space, an inset section, a band that breaks the grid. |
| 22 | Everything centered and symmetric | Asymmetric, grid-anchored layout with one deliberate tension point. |
| 23 | ★ Generic stock photos (handshakes, hands, paper figures, puzzle pieces, light bulbs) | Real members, events and work. Gesellschaftsbilder.de. Otherwise use typography or motifs, not a cliché. |
| 24 | AI-generated imagery (waxy skin, odd hands, garbled text, over-smooth light) | These flaws are always a finding. AI pictures only under the rules of principle 10 (D-033, D-080); otherwise photography with provenance, or drawings. |
| 25 | Corporate-Memphis-style flat people with oversized limbs | Brand illustration built from the logo's person, dots and stripes. |
| 26 | Fake or anonymous testimonials ("Anna M., Berlin") | Named, consented quotes with role and photo, or none at all. |
| 27 | Copy: "Empower / Unlock / Seamless / Elevate"; German "nahtlos, maßgeschneidert, ganzheitlich, eintauchen, Mehrwert"; "In der heutigen digitalen Welt" | Concrete verbs and facts: who does what, by when. |
| 28 | Copy: "not just X, it's Y" / "nicht nur …, sondern auch"; reflexive triplets; title-case headings; bold-label bullets | Plain sentences; German sentence case; bullets only for real lists. |
| 29 | FAQ accordion as filler; generic "Get started" / "Jetzt starten" | Write a specific action: "Mitglied werden – 5 € im Monat". |
| 30 | Identical fade-in animation on every element | Motion only where it explains something; respect `prefers-reduced-motion`. |

### 3.2 Human craft indicators (24)

| # | Indicator | If missing |
|---|---|---|
| 1 | A visible column grid: edges line up across sections | Define a 12/6/4-column grid with baseline units. |
| 2 | Strong scale contrast: display size ≥ 3× body size somewhere on the page | Set a type scale with a large display step. |
| 3 | At most two weights and one family per medium (Inter on screen, Facit in print) | Prune the weights. |
| 4 | Asymmetric composition with intentional white space | Move content off-centre; let one element break the grid. |
| 5 | Exactly one brand motif per view, used with a clear role (guides, highlights, illustrates, informs) | Pick one; remove the rest. |
| 6 | The motif is crisp and geometric (no blur, no glow, no gradient) | Use the motif in solid fills. |
| 7 | Colour has a hierarchy (dominant blue or anthracite, yellow as a sharp accent, < 10 % of the area) | Reduce yellow to an accent. |
| 8 | Colour never carries meaning alone | Add a label or icon. |
| 9 | Real photographs of identifiable people or events, with consent | Commission or source them; otherwise use typography. |
| 10 | Consistent art direction across photos (light, crop, eye level, colour grade) | Write a photo brief. |
| 11 | Disabled people shown as active agents, not objects of pity | Leidmedien check. |
| 12 | Specific, sourced numbers and dates | Add the source. |
| 13 | A recognisable voice in headlines (concrete, maybe witty) | Rewrite as something a member would say aloud. |
| 14 | Text set with care: line length 45–75 characters, no orphans (`text-wrap: pretty`), real quotes „…" and dashes | Fix the typesetting. |
| 15 | Consistent vertical rhythm (spacing in multiples of the base unit) | Apply the spacing tokens. |
| 16 | Hanging punctuation or optical alignment in print and large display text | Set it in InDesign; adjust display text manually. |
| 17 | Tabular figures in tables and statistics | Use `font-variant-numeric: tabular-nums`. |
| 18 | Designed empty, error and loading states | Add them. |
| 19 | Visible, strong focus states (e.g., yellow + anthracite, as the NHS does) | Add them. |
| 20 | Contrast ≥ 4.5:1 for text (aim for 7:1), ≥ 3:1 for UI elements | Fix the tokens. |
| 21 | One surprising idea per piece (a smile in the mind) | Brainstorm with the motif rules (Section 4). |
| 22 | Evidence of hand or material (real paper texture, handwriting, a physical object photographed) in at least campaign work | Add a tactile element. |
| 23 | Same elements recognisable across media (poster, slide, post, app) | Check against the system. |
| 24 | Easy-language or plain-language version offered where relevant | Add it. |

---

## 4. Recommendations for our brand

1. **Write a "graphic device" chapter modelled on GOV.UK's dot.** It defines five motifs, each with roles and don'ts. General don'ts for all of them: no gradients, glows, blur or shadows; no distortion; no crop so severe that the shape becomes abstract.

   | Motif | Role | Use |
   |---|---|---|
   | Ring segment | Frame and highlight | Cropped at the edge of bands (as in the membership banner, but crisp instead of glowing). Section markers. Progress ("3 of 5 segments filled" for goals and fundraising). Loading indicator built from segments. |
   | Speech-bubble foot | Voice | Shapes quotes, testimonials, member voices, comment and chat UI, and the Callout, in which the association explains something new (D-094, proposed). Never decoration without speech. |
   | Three dots (armband) | Guide and companion, our "dot" | Step indicators, list bullets, slide pagination, the video end frame (three dots assemble into the logo), loading animation. Respectful rule: always black on yellow or yellow-and-black, never comic. Document the meaning in the manual. |
   | Rounded stripes | Rhythm and emphasis | Text highlight (yellow stripe behind a key phrase), dividers, print margin bands, chart bars. |
   | Blue→yellow progression | Change over time | Used as **discrete steps, not a smooth gradient**: e.g., timeline stages and the before/after of accessibility audits. This replaces the gradient bar under the key figures. |

2. **Replace the website's flagged traits.**

   | Current trait | Replacement |
   |---|---|
   | Gradient glow CTA | Flat blue button; yellow focus ring with an anthracite outline. |
   | Radial light navy band | Flat navy with a large crisp ring arc entering from one corner, as the counterpart to the membership banner. |
   | Four equal cards | Lead topic plus three as a list with ring-segment numerals. |
   | Key figures with gradient bar | 2–3 sourced figures; blue→yellow shown as stepped segments. |
   | Stock photos of paper figures and hands | Member and event photography, or Gesellschaftsbilder. Otherwise a large typographic quote inside a speech-bubble shape. |

3. **Offset the Inter look**, since Inter stays:
   - Use Inter's stylistic sets (e.g., `cv05`/`cv08`/`ss01`, tabular numbers).
   - Track display sizes negatively (−1 to −2 %).
   - Use a bold/regular pairing only and a large-ratio scale.
   - Use left-aligned headlines.
   - Use Facit wherever an artwork is rendered for print.
   - Give headlines a yellow stripe highlight as the brand signature.

   The typeface matters less than how it is set.
4. **Codify the imagery policy (copy NICE):** no AI-generated imagery; no concept stock; consent and provenance logged; disabled people as actors; a photo brief with eye-level camera, natural light and real settings. (On AI pictures the association decided otherwise: allowed under the rules of principle 10, D-033 and D-080.)
5. **Codify the voice:** NHS-style calm "you"/"Sie" decision, Leidmedien vocabulary, a banned-phrase list (EN and DE, from Section 3.1 #27–29), and a plain-language default with Leichte Sprache variants.
6. **Keep interaction patterns conventional.** Align forms, errors and navigation with KERN and GOV.UK patterns, and spend distinctiveness on the brand layer (the MAYA balance).
7. **Make the review process explicit:** the threshold rule from Section 3, the three Canatselis questions, and one "smile in the mind" idea required per campaign piece.

---

## 5. Open questions (decisions needed)

1. **Armband motif:** may the three-dot armband symbol be used as a free graphic device (bullets, loaders), or should it stay reserved for meaning-bearing places? Ask blind members and DBSV contacts.
2. **Photography:** budget for a commissioned shoot with members, or rely on Gesellschaftsbilder plus event photos?
3. **Inter styling:** which Inter features and stylistic sets should be standard? Should we self-host Inter (variable) for the website?
4. **Humour:** how much wit is acceptable in the voice (BVG/RNIB level, or calmer NHS level)?
5. **Dark surfaces:** keep the navy bands as a brand surface, and if so, which navy value? It is not in the logo palette; anthracite #2f3033 could replace it.
6. **Should the checklist be enforced in CI?** For example, an automated DOM/CSS checker such as Krebs' tool, adapted to our tokens.
7. **Evidence gaps:** some details are unconfirmed (Aktion Mensch's and Lebenshilfe's current identity details, and Scope's agency and font history). Should someone contact these organisations directly before the manual cites them?
