# Rich Text Editor: evidence on writing formatted text

Research digest, 26 December 2026. Scope: the last of the six components of batch 2b (`ROADMAP.md`): how people write text with headings, lists and links in a browser, by ear, enlarged and with the keyboard, what the standards ask of a tool with which people make content, and what browsers, screen readers, ready-made editors, Android and iOS do. It is evidence, not a design; what we made of it stands in D-109. Evidence grades as in [ux-psychology.md](ux-psychology.md): **strong** (replicated or a normative standard), **moderate** (several studies or one large one), **weak** (one small study, consensus of practitioners, theory). Keys in [brackets] point to section 9, where the addresses are. Statements about the source code of an editor come from reading it.

## 1. Summary: the most important takeaways

1. Screen reader users can write formatted text, but finding commands and checking the result is slow and error-prone (moderate, mostly big word processors).
2. No usability study found of a small web editor inside a form with disabled people (two areas are covered instead: word processors and content management systems).
3. Some popular editors capture Tab or keep their toolbar out of the tab order by default (strong for the versions read).
4. NVDA does not report bold, italics, underline or emphasis by default, but reports headings, lists, links and tables (strong).
5. Meaning must therefore not rest on bold or color; headings must be real headings (strong: WCAG 1.3.1).
6. ATAG 2.0 asks an editor to allow accessible output, guide to it, keep it through paste, handle text alternatives, check and help to repair (strong). EN 301 549 asks a shorter version (strong).
7. Prompts raise the use of headings but do not replace understanding (weak).
8. Generated alternative text as a starting point can lower authors' quality (weak: 12 authors).
9. The WAI-ARIA 1.3 draft forbids headings and links inside `textbox`, which is how these editors are built (draft, not final).
10. A textarea is native and works without JavaScript (strong); the UK Ministry of Justice archived its rich text editor as not accessible enough (weak as a general claim).
11. EditContext is missing in Firefox and Safari (strong).

## 2. What people do and where they fail

- **Collaborative writing, blind.** [Das19], 20 screen reader users: they switch between screen readers and word processors; Google Docs keystrokes: "It is accessible but is not usable." Track changes and comments read in one stream overload memory; some accept changes unread, turn announcements off or split the work into files. [Das22] (48 users): non-speech sounds and voice changes may improve awareness. (Moderate; about collaboration more than formatting.)
- **Formatting by ear.** [Lee20], 10 blind JAWS users in Word: eight Tabbed through the ribbon to find formatting; five struggled with grid menus; eight had to use arrow keys to find their place again; four at least once did not notice that focus was back in the text and changed it with shortcut keys. (Weak to moderate.) A study of layout errors by 14 blind authors is known to me only from a search summary; not verified.
- **Low vision.** [Lee21], 10 magnifier users in Office: constant panning between text and commands, trouble with the wide ribbon. The magnifier did not follow the text cursor, and "eight participants simply gave up readjusting focus". (Weak to moderate.)
- **Content management systems.** [Vera25], 3 blind or partially blind authors, WordPress: the block editor got 10 critical ratings, the older text editor 4. (The text of the study calls the block editor the worst part; in its own table 5 forms have 15 and the design settings 13.) The authors conclude that the classic TinyMCE editor did better through predictable layout and keyboard compatibility. Images were often uploaded without alternative text; training with a screen reader helped. (Weak.)
- **Authors without disability.** [IL06], 12 non-technical users, old tools: documents scored 31 % on an accessibility metric with Word, FrontPage and Contribute, 72 % with a prompting prototype. Only one of the twelve used headings in any of the other tools, and "even in the prototype, four users used bold instead of headings"; six made lists in Word by typing bullet signs. [Mack21], 12 authors and 6 screen reader users: guidance gave better alternative text; starting from automatic text gave worse. (Weak.)
- **Dyslexia.** [Wang22], 11 adults: writing needs many tools and help from others; formatting controls were not tested. No study found on toolbars and dyslexia (two searches).
- **Motor disabilities.** No user study found on formatting with switches, voice control or keyboard alone. Technical facts: a Dragon user's correction by voice destroyed the text after it in a Lexical-based editor [Lexxy]; in Microsoft's Dragon Medical SpeechKit, unsupported elements make a `contenteditable` "unusable for speech recognition" [SpeechKit]. (Weak but concrete.)

## 3. What the standards ask

### ATAG 2.0 (2015) [ATAG]

Operating the editor:
- A.2.2.2 (AA): formatting that the editing view shows and authors can edit "can be programmatically determined".
- A.3.1.1 (A): "All functionality of the authoring tool is operable through a keyboard interface without requiring specific timings for individual keystrokes".
- A.3.1.2 (A): "If it requires more than unmodified arrow or tab keys or other standard exit methods, authors are advised of the method for moving focus away."
- A.3.1.3 (AA): means "more efficient than sequential keyboard access"; A.3.1.6 (AAA): keyboard commands can be found out.
- A.3.2.1 (A): no session limits, or edits are saved first. A.3.4.1 (AA): navigate by structure. A.3.5.1 (AA): text search, including alternative content.

Helping authors:
- B.1.1: automatically made content is accessible, prompted for or checked.
- B.1.2.2: in copy and paste inside the tool, accessibility information "is preserved".
- B.2.1.1: the tool "does not place restrictions on the web content that authors can specify or those restrictions do not prevent WCAG 2.0 success criteria from being met."
- B.2.2.1: "options that will result in accessible web content (WCAG) are at least as prominent as options that will not."
- B.2.2.2: ways to set accessibility properties.
- B.2.3.1: authors can edit text alternatives. B.2.3.2 (A): generic strings and file names "are not used as text alternatives"; suggestions can be accepted, changed or rejected. B.2.3.3 (AAA): save for reuse.
- B.3.1.1: where authors can violate a WCAG criterion, "accessibility checking for that success criterion is provided"; manual instructions are the minimum. B.3.1.2/3: say how to decide and where. B.3.2.1: "repair suggestion(s) are provided".
- B.4.1.1: support features "are turned on by default"; B.4.1.4: as prominent as spelling checks; B.4.2: documentation models accessible authoring.

ATAG has no list of checks. Heading structure, alternative text, link purpose, table headers and language of parts follow from B.3.1.1 with WCAG 1.1.1, 1.3.1, 2.4.4, 2.4.6 and 3.1.2.

### EN 301 549

- V3.2.1, 11.8.2 [EN321]: "Authoring tools shall enable and guide the production of content that conforms to clauses 9 (Web content) or 10 (Non-Web content) as applicable." 11.8.3: accessibility information "shall be preserved" in transformations. 11.8.4: "repair suggestion(s)" where the tool detects a failure. 11.8.5: at least one accessible template. ATAG itself is informative (11.8.0).
- V4.1.1 (September 2026) [EN411]: now clause 5.10, for ICT that "is, or includes, authoring tool functionality". A form with a formatting field can therefore fall under it (my reading). Whether V4.1.1 is cited in the Official Journal: not verified.

### WCAG 2.2, ARIA, HTML

- 2.1.2 (A): beyond arrows and Tab, "the user is advised of the method for moving focus away"; Escape is a common standard exit [Trap]. Also 1.3.1, 2.1.4, 3.3.2, 4.1.2 (A); 3.1.2, 4.1.3, 2.5.8 (AA); 1.4.8 (no justification), 2.5.5 (AAA).
- 1.4.10 reflow excepts "interfaces where it is necessary to keep toolbars in view while manipulating content" [WCAG]. It permits two-way scrolling; it does not make it good.
- ARIA 1.2 `textbox`, with `aria-multiline`, `aria-required`, `aria-invalid`, `aria-errormessage`; a name is required. HTML `label` cannot label a `contenteditable`; use `aria-labelledby` [ARIA12].
- ARIA 1.3 Working Draft, June 2026: "Authors MUST limit the children of a textbox to non-interactive, entirely presentational elements" [ARIA13]. No rich text role found.
- `application` makes screen readers pass keys through [ARIA13]; around an editor it would remove browse mode (inference).
- APG toolbar: one tab stop, arrows move, and "a documented shortcut key for moving focus from the relevant context to its corresponding toolbar is recommended" [APG]. No key is named.
- HTML: `plaintext-only` means "rich formatting is disabled". The spec's example keeps a `<textarea>` in the form and swaps in the editor by script [HTML].

## 4. What works today

**Browsers** [BCD, December 2026]: EditContext in Chrome/Edge only (121). `plaintext-only` in all (Firefox 136). `beforeinput` and `getTargetRanges()` in all. `field-sizing`: Firefox 152, Safari 26.2. HTML Sanitizer (`setHTML`): not in Safari. Composition events cannot be cancelled [InputEvents]; Lexical's makers call input events "hardly reliable" with speech-to-text and screen readers [LexFAQ].

**Screen readers.**
- NVDA: font attributes and emphasis off by default; headings, lists, links, tables on [NVDAcfg, NVDAug].
- A `contenteditable` without role had its label read as value in Chrome (old issue, not rechecked) [NVDA7153].
- VoiceOver on macOS may join words across blocks in an editor [Tiptap].
- TinyMCE recommends NVDA with Firefox [TinySR], CKEditor NVDA with Chrome or VoiceOver with Safari [CKa11y].
- Google Docs needs its own screen reader mode switched on [GDocs].
- No reliable current source found on JAWS, TalkBack or VoiceOver on iOS inside web editors.

**Editors** (npm and one prebuilt file, gzip, without CSS or plugins, 2026-12-25) [npm, sizes]:

| Editor | Version | Licence | gzip | Accessibility |
|---|---|---|---|---|
| CKEditor 5 | 49.3.2 | GPL 2+ or commercial | 524 KB, all features | VPAT 2026, claims WCAG 2.2 AA "unless stated otherwise"; Alt+F10, help on Alt+0 |
| TinyMCE | 8.12.0 | GPL 2+ or commercial | 173 KB, core | Alt+F10, Esc back; checker "only available for paid TinyMCE subscriptions" |
| Tiptap/ProseMirror | 3.35.3 | MIT | modular | "it's up to you to make sure that the editor is accessible" |
| Lexical | 0.54.0 | MIT | modular | claims WCAG best practice; Dragon support had the bug above |
| Slate | 0.148.3 | MIT | modular | no statement found |
| Quill | 2.0.3 (2024) | BSD-3 | 59 KB | see below |
| Trix | 2.1.21 | MIT | 56 KB | see below |
| Gutenberg | 20.3.1 | GPL 2+ | large | "not currently conforming with ATAG 2.0"; planned audit dropped 2018 [WPT] |
| Froala | 5.6.1 | commercial | 160 KB | accessibility page not found |

- **Quill** [Quill src]: the default `tab` binding inserts a tab and stops the event, so Tab does not leave the text; no key to the toolbar found. Buttons set `aria-pressed`.
- **Trix** [Trix src, Trix1017]: all toolbar buttons have `tabindex="-1"`, no arrow-key handling found; shortcuts only for bold, italic, link, undo and redo. Headings, lists, quote and attach have no keyboard path without a screen reader's browse mode. The heading is `h1`.
- No independent comparison with a described method was found. CKEditor and TinyMCE bring finished keyboard operation at the price of size, copyleft or fees; MIT toolkits leave toolbar, names and tests to the builder (my assessment).

**Android** [AndroidRT, C112, C113]: rich text in `TextFieldState` since Compose 1.12 (August 2026); 1.13 saves styles and deprecates the value-based `BasicTextField`. `addStyle` is visual; the app builds toolbar and pending-style logic ("addStyle on a collapsed selection of length 0 has no effect" is the reason). The guide says nothing on TalkBack, heading semantics or lists.

**iOS**: since iOS 26 `TextEditor` edits `AttributedString`: "By default, TextEditor shows system text formatting controls in the context menu and in the keyboard toolbar on iOS." [ATE]. `AttributedTextFormattingDefinition` restricts attributes, and system controls follow [AFD]. WWDC25 names bold, italic, underline, strikethrough, fonts, colors and paragraph attributes, no heading, list or link semantics [W25]. No `TextEditor` news in the WWDC26 SwiftUI overview [W26]. No accessibility test found.

**Phones, no JavaScript, paper, zoom.** No study found on editor use on touch screens by disabled people (one search). A `contenteditable` does not submit with a form; the editor has to enhance a `<textarea>`. At 320 px a toolbar must wrap or use an overflow menu, and competes with the keyboard; on paper a toolbar and a scrolling box are wrong. No measured evidence; needs testing.

## 5. What speaks against common habits, and contradictions

- **Everything in the toolbar.** GOV.UK style: "Do not use bold in other situations, for example to emphasise text." and no italics [GDSstyle]. University of Edinburgh: "never underline text on a web page" [Ed]. A dyslexia guide: "Avoid underlining and italics" and no block capitals [Wigan]. MOJ: underline is confused with links [MOJ]. Guidance, not studies. Limit: ATAG B.2.1.1 forbids cutting what WCAG needs (headings, lists, alternative text, language).
- **Font, size and color pickers** create failures that then need checks and repair. No study on removing them found.
- **"Heading 1".** CKEditor gives that name to `h2` [CKh]; Trix writes `h1`. Levels must start below the page's heading.
- **Markdown as the simple answer.** GOV.UK publisher and Notify use it in textareas [GOV236, GDSmd]; MOJ built an editor instead and archived it. No controlled study of beginners found (two searches). Symbols may be skipped or read depending on punctuation settings and must be dictated (inference).
- **Trusting a library.** MOJ: "This component is not sufficiently accessible to be used in live services." [MOJ], and "too complex for us to support" [GOV236]. The GOV.UK Design System has published none. [Vera25] found an editor that an automated tool rated accessible and users failed with.
- **Tab in lists:** indenting (word processor habit) against leaving the field (keyboard habit).
- **ARIA 1.3 against practice** (section 3).
- **AI alternative text** helped blind authors publish [Vera25] and made other authors' text worse [Mack21]: different users and tasks.

## 6. Questions that a design system has to decide

Our answers stand in D-109.

1. **Editor at all?** Textarea: native name, errors, speech input, undo, works without JavaScript, nothing to sanitize. Editor: articles need headings, lists, links; people want to paste from Word [GOV236]. Middle way: textarea for forms, comments, forums and mails; an editor only for editorial work, chosen rather than built.
2. **Markdown in the textarea?** Stays native; must be learned and previewed; no evidence on beginners.
3. **Which formats?** Structural: paragraph, two heading levels, two lists, link; perhaps quote, emphasis, table, language of a passage. Leave out underline, color, size, font, alignment. Against: iOS offers them unless restricted.
4. **Which library?** Test keyboard exit, toolbar path, names and states, voice control, VoiceOver, TalkBack, paste, 320 px, licence.
5. **Tab in the text:** always leaves (no explanation needed, list levels by button and shortcut) or indents with an explained exit (familiar, 2.1.2 risk).
6. **Way to the toolbar:** a tab stop before the text (Shift+Tab, no knowledge needed), Alt+F10 in addition (CKEditor, TinyMCE, Tiptap demo; may need Fn on a Mac). Name the keys near the field.
7. **Shortcuts:** vendors document Ctrl/Cmd+B, I, K, Z, Shift+V; no study of expectations found. Ctrl+Alt clashes with AltGr on German keyboards (inference).
8. **"On" state:** `aria-pressed` follows practice (needs screen reader tests) plus a visible sign beyond color; do not assume formatting in the text is announced.
9. **Name, required, error:** `textbox`, `aria-multiline`, `aria-labelledby`, `aria-describedby`, `aria-invalid`; a click on the label must focus the field.
10. **Paste:** clean to the allowed formats, keep structure and alternative texts, offer plain paste. Silent cleaning surprises (no study).
11. **Pictures and links:** ask for alternative text on insert, allow "decorative", never a file name, editable later. Required or checked before publishing (required may invite filler; no study). For links ask text and address.
12. **Checks:** while typing or before publishing; heading order, bold used as heading, empty alt, vague link text, table headers, language. Own checks or instructions satisfy B.3.1.1.
13. **Autosave.**

## 7. Limits

- Small studies, mostly United States, mostly blind users of JAWS and Word; one low-vision study. Nothing on switches, voice control, keyboard alone, cognitive or learning disabilities, older or Deaf people, Braille displays, German.
- Editor studies predate current versions.
- Not read (downloads blocked): an ACM paper on format tools for blind authors (2013) and one assessing TinyMCE and Atto against ATAG.
- Source readings show defaults only. Of the screen readers only Orca was run (section 8), and no real phone.

## 8. What we measured while we built it

On 26 December 2026, with Tiptap 3.35.3, Chromium 160, Firefox 162, the engine of Safari (WebKit 27.2) and the screen reader Orca 48.1 on Linux; no phone and no other screen reader. What holds for every bar and every text beside it stands in section 8 of [toolbar-ribbon.md](toolbar-ribbon.md), what holds for every message in section 9 of [overlays.md](overlays.md).

- **With its defaults the library changes words by itself.** What people typed became something else: „1. “ and „- “ a list, „# “ a heading of level 1, `**fett**` a bold word and „www.w3.org “ a link to `http://`. The plain text „1. Januar 2027: Neujahr“ was pasted as a numbered list without its „1.“, and „AGENTS.md“ as a link to `http://AGENTS.md` (Chromium and the engine of Safari). Ctrl+Alt+2 made a heading, whatever buttons the page had.
- **With its defaults the Tab key belongs to the list.** In the second entry it made a list in the list, and Shift+Tab lifted the entry out of its list; the focus stayed in the text (Chromium and Firefox). In the engine of Safari we pressed Option+Tab, which goes on.
- **It swallows the Escape key.** While the focus is in the text, the browser learns nothing of this key, and an open popover stays open, in all three engines.
- **„Rückgängig“ took back three things at once.** Words, a heading and more words, all within half a second, went with one press, because the library joins changes that follow each other so quickly. Two presses on two buttons went together as well. Since our script ends a step before and after each press, every press has a step of its own.
- **„Liste“ did nothing when several paragraphs were marked** and an entry may hold only one paragraph. The command of the library first puts all of them into one entry, and that rule forbids it. Our own command makes one entry after the other.
- **Pasted words stuck together.** Our first script took lists out of lists and made a paragraph of every row of a table. The cases that we had written all passed. Then we pasted 4,000 pages made at random, with lists in lists and with cells that hold several lines: in 1,357 of them two words had become one („Montagund Dienstag“). After the correction no word was lost, none stuck to another one, and all stood in their old order, in all three engines.
- **Programs send hardly any list and few headings as such.** We pasted 104 contents with which Microsoft tests an editor of its own [Rooster], 85 of them from Word on a computer and in the browser, and 17 with which WordPress tests its editor [WPfix], among them Google Docs, Evernote and Slack; not the programs themselves. Word on a computer sends the entries of a list as paragraphs, each with its sign as text („1.“, „a.“, „·“, „o“) and with the number of its list in the style. Word in the browser sends every entry as a list of its own and headings as paragraphs that name their style. PowerPoint sends a `<div>` with a sign for each entry, and Google Docs puts everything into one `<b>` whose weight is normal. Blank lines come as paragraphs of their own.
- **What nobody meant to publish comes along,** too: the comments of a document from Word with all their words, and what somebody had struck out.
- **One pass through the contents is safer than many repairs.** Our script first repaired one habit after the other. Now and then a step lost a cell of a table or changed the order of two parts, which the pages made at random showed. Now it reads the contents once, line by line, and asks of each line what it is.
- **What somebody pastes can be nothing for a text.** With a picture alone the library put nothing in the place of the marked words, so they were gone. A file that somebody drops there opens in the place of the page, unless a script answers.
- **A stored text comes in as badly as a pasted one.** The library read words of two cells, of a `<summary>` or of a `<dt>` as one, because it does not know these elements as blocks; the end of a numbered list with a list inside became one with bullets, and a heading in an entry left an empty entry. Since a stored text goes through the same function as a pasted one, all 21 kinds that we tried come in right, in all three engines.
- **With its defaults a pasted address turns every marked word into a link,** also over several paragraphs. This has a switch of its own (`linkOnPaste`), beside the one for pasting.
- **„Rückgängig“ leads elsewhere.** The library brings back the place of the caret from before the step, which can be another paragraph, so people would not see what has changed. Our script compares both texts and sets the caret where they differ.
- **The numbers of a list need room.** At 18 px a number with its dot is 18 to 20.5 px wide with one digit, 29 to 32 with two and 40 to 43 with three, in all three engines. With the 24 px of our lists two digits stood outside the text.
- **A bar that stays in view covers the line in which people write.** In a text of 24 paragraphs we went up with the arrow key from the end, in a window of 1280 × 800 px. The bar covered the line with the caret in 44 of 60 lines, by up to 132 px, in all three engines. With room for the bar in none: `scroll-padding` on `<html>` for the browser, `scrollMargin` and `scrollThreshold` for the library. Where only `<main>` scrolled, below a header of 64 px, a bar that stays covered 41 lines in Chromium and 42 in the other two all the same, by up to 24 px, so there it scrolls along.
- **Rules for links reach into the text.** A link in it changed its color under a pointer and looked visited like any other link of the page, although a click there only sets the caret.
- **What it weighs.** The parts of the library that our page uses take 364 KB, 115 KB with gzip and 98.5 KB with Brotli; our own script takes 15 KB, 6.5 KB with gzip.
- **Screen readers find the structure.** Both browsers on Linux put headings with their level, lists and links into the accessibility tree inside the text field, although the draft of ARIA 1.3 forbids them there (section 3).
- **What Orca said, counted in two runs in each browser.** All 20 ways between text and bar, by Shift+Tab, Alt+F10 and the Escape key, ended with the name of the button, or with „Text des Beitrags Eingabefeld Eingabe erforderlich.“ and the hint. All 24 sentences after a press were heard, such as „„Fett“ ist eingeschaltet.“ and „„Fett“ ist wieder ausgeschaltet. Hier steht jetzt: Ein Schluss“. The link dialog was silent as it opened in Firefox, and its first error too, until we changed the line for errors; the reasons stand in [overlays.md](overlays.md).
- **NVDA may say „anklickbar“ once before the text in Firefox.** Read in its source, not tried: ProseMirror listens for the mouse on the text itself, Firefox reports the action `click` for such an element and Chromium `activate`, and NVDA names only the first, in its reading mode.

## 9. Sources

- [ATAG] W3C (2015): ATAG 2.0. https://www.w3.org/TR/ATAG20/
- [WCAG] W3C: WCAG 2.2. https://www.w3.org/TR/WCAG22/
- [Trap] W3C: Understanding 2.1.2. https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html
- [ARIA12] https://www.w3.org/TR/wai-aria-1.2/; [ARIA13] WD 2026-06-04, https://www.w3.org/TR/wai-aria-1.3/
- [APG] https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/
- [HTML] https://html.spec.whatwg.org/multipage/interaction.html
- [InputEvents] https://www.w3.org/TR/input-events-2/
- [EN321] ETSI (2021): EN 301 549 V3.2.1. https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf
- [EN411] ETSI (2026): V4.1.1. https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf
- [Das19] M. Das, D. Gergle, A. M. Piper (2019): "It doesn't win you friends". https://dgergle.soc.northwestern.edu//resources/Maitraye-CSCW2019.pdf
- [Das22] M. Das, A. M. Piper, D. Gergle (2022): Accessible collaborative writing techniques. https://dgergle.soc.northwestern.edu/resources/Das-BVI_CW_TOCHI22.pdf
- [Lee20] H.-N. Lee, V. Ashok et al. (2020): Repurposing visual input modalities. https://pmc.ncbi.nlm.nih.gov/articles/PMC7871701/
- [Lee21] H.-N. Lee, V. Ashok et al. (2021): Low-vision interaction with office applications. https://pmc.ncbi.nlm.nih.gov/articles/PMC8871469/
- [Vera25] G. Vera-Amaro, J. R. Rojano-Cáceres (2025): Blind authors on CMS websites. https://arxiv.org/pdf/2508.15045
- [IL06] M. A. Scott (project director), Marucco, Stoddard, Ferenbach & Walsh (2006): Development of an authoring tool that promotes accessibility. https://onenet.illinois.gov/OneNetLibrary/27897/documents/Initiatives/IITAA/OneNet-White-Paper-Development-of-an-Authoring-Tool-that-Promotes-Accessibility.pdf
- [Mack21] K. Mack, E. Cutrell, B. Lee, M. R. Morris (2021): High-quality alt text authoring. https://kmack3.github.io/mack_etal_high_quality_alt_text.pdf
- [Wang22] E. Q. Wang, A. M. Piper (2022): Invisible labor of access in academic writing. https://greenteawarrior.github.io/pdfs/WangPiper_CSCW_2022.pdf
- [Lexxy] https://github.com/basecamp/lexxy/pull/1101
- [SpeechKit] Microsoft. https://learn.microsoft.com/en-us/industry/healthcare/speechkit/browser/implement/content-editable
- [BCD] MDN browser-compat-data 8.1.14. https://unpkg.com/@mdn/browser-compat-data/data.json
- [NVDAug] https://download.nvaccess.org/documentation/userGuide.html; [NVDAcfg] https://raw.githubusercontent.com/nvaccess/nvda/master/source/config/configSpec.py
- [NVDA7153] https://github.com/nvaccess/nvda/issues/7153
- [Tiptap] https://tiptap.dev/docs/guides/accessibility
- [CKa11y] https://ckeditor.com/docs/ckeditor5/latest/features/accessibility.html; [CKh] https://ckeditor.com/docs/ckeditor5/latest/features/headings.html
- [TinySR] https://www.tiny.cloud/docs/tinymce/latest/tinymce-and-screenreaders/
- [LexFAQ] https://lexical.dev/docs/faq
- [Quill src] https://unpkg.com/quill@2.0.3/modules/keyboard.js, …/toolbar.js
- [Trix src] https://unpkg.com/trix@2.1.21/dist/trix.esm.js; [Trix1017] https://github.com/basecamp/trix/issues/1017
- [npm, sizes] https://registry.npmjs.org/
- [WPT] S. Gooding (2018). https://wptavern.com/gutenberg-accessibility-audit-postponed-indefinitely; WordPress statement https://wordpress.org/about/accessibility/
- [GDocs] https://support.google.com/docs/answer/6282736?hl=en
- [MOJ] https://design-patterns.service.justice.gov.uk/archive/rich-text-editor
- [Rooster] Microsoft: contents of Word, PowerPoint, Excel, Google Sheets and OneNote for the tests of roosterjs, an editor under the MIT licence. https://github.com/microsoft/roosterjs/tree/master/packages/roosterjs-content-model-plugins/test/paste
- [WPfix] WordPress: contents of other programs for the tests of its block editor. https://github.com/WordPress/gutenberg/tree/trunk/test/integration/fixtures/documents
- [GOV236] https://github.com/alphagov/govuk-design-system-backlog/issues/236
- [GDSstyle] https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style; [GDSmd] https://www.gov.uk/guidance/how-to-publish-on-gov-uk/markdown
- [Ed] https://information-services.ed.ac.uk/editorial-style-guide/formatting/bold-italic-and-underlined-text
- [Wigan] Dyslexia style guide. https://www.wigan.gov.uk/Docs/PDF/Business/Professionals/SEN/HEFA/Dyslexia-Style-Guide.pdf
- [AndroidRT] https://developer.android.com/develop/ui/compose/text/rich-text-input; [C112] https://developer.android.com/blog/posts/what-s-new-in-the-jetpack-compose-august-26-release; [C113] https://developer.android.com/blog/posts/jetpack-compose-november-2026-release
- [ATE] https://developer.apple.com/documentation/swiftui/texteditor; [AFD] …/attributedtextformattingdefinition
- [W25] https://developer.apple.com/videos/play/wwdc2025/280/; [W26] https://developer.apple.com/videos/play/wwdc2026/269/
