# Carousel: evidence on several contents in one place

Research digest, 26 December 2026. Scope: one of the last six components of batch 2b (`ROADMAP.md`): several contents one after the other in one place with buttons to go on and back, rows that scroll sideways, and picture galleries. It is evidence, not a design; what we made of it stands in D-107. Evidence grades as in [ux-psychology.md](ux-psychology.md): **strong** (replicated or a normative standard), **moderate** (several studies or one large one), **weak** (one small study, consensus of practitioners, theory). Keys in [brackets] point to section 9, where the addresses are.

## 1. Summary: the most important takeaways

1. On a start page, content after the first carousel item gets very little use: at one university about 1 % of visitors clicked, 84 to 89 % of those on item one (moderate; one organisation, 2013).
2. This does not hold for every carousel: in shop product galleries 72 % of visitors moved it (moderate; vendor data, 2015).
3. Nothing that people must see belongs in a carousel, and it must not be the only route (NN/g, Baymard; moderate).
4. Movement that starts by itself and lasts over five seconds beside other content needs pause, stop or hide (WCAG 2.2.2, A; strong).
5. In tests, self-moving slides change before people have read or just as they click (moderate). Against that stands Baymard's advice to autorotate on desktop.
6. Dots are a weak sign of more; a cut-off next entry is stronger; even arrows are often missed on desktop (moderate).
7. Thumbnails serve picture galleries better than dots, above all on desktop (moderate).
8. Script-made dragging needs button alternatives; the browser's own scrolling is exempt from WCAG 2.5.7 (strong).
9. CSS carousel pseudo-elements run only in Chromium (strong); their accessibility was judged unfit in 2025, partly fixed since (weak to moderate).
10. Safari still does not make scroll regions keyboard focusable (strong).
11. No published test of the APG carousel with disabled users was found (weak basis).
12. Showing everything as static sections performs as well and is easier to get right (Baymard; moderate).

## 2. What people do and where they fail

### Use and notice

| Source | Data | Result |
| --- | --- | --- |
| Runyon, ND.edu, Oct 2012 to Jan 2013 | 28,928 feature clicks | about 1 % of visitors clicked a feature; 84 % of clicks on position 1 [runyon] |
| Runyon, three other manual carousels | site logs | 1.7 to 2.3 % clicked; position 1 got 48 to 62 % [runyon] |
| Runyon, one automatic carousel | site logs | 8.8 % clicked; first feature 40 %, then 18 % down to 11 % [runyon] |
| Runyon, Jan to Jun 2013 | 3,755,297 homepage visits at ND.edu | 1.07 % clicked; 89.1 % on position 1. Automatic site: 9.4 %, position 1 54.57 % [runyon-13] |
| Mobify, 11 months, shops with at least 20 million dollars yearly sales | about 7.5 million events, product galleries | 72 % advanced at least once; thumbnails 55 %, zoom 23 %; second picture got 15.7 % of zooms [mobify-smashing] |

Runyon's automatic carousel was also the only news site of the five, so automation and content are confounded. Mobify explicitly advises: "If you have a carousel, do not auto-advance." [mobify-smashing]

- NN/g (Pernice, 2013, reviewed 2026): "people often immediately scroll past these large images and miss all of the content within them, or at least the content that’s in any frame other than the first." Some metrics do show clicks. It advises five frames or fewer. https://www.nngroup.com/articles/designing-effective-carousels/ [nng-design]
- Baymard (2019, updated 2025): "Most users won’t see all the slides in a homepage carousel, even if it autorotates." Users "generally like the large imagery". 33 % of benchmarked shops had one, 46 % of those with usability issues. On mobile most participants went to search or navigation and likely never saw it; numbers of participants are not stated. https://baymard.com/blog/homepage-carousel [baymard]
- NN/g on phones (2018): "most people stop after viewing 3–4 different pages in the carousel." Long sets belong in lists. https://www.nngroup.com/articles/mobile-carousels/ [nng-mobile]
- Rows of films or products in recommender systems are another case. RecGaze (87 users, eye tracking) reports an F-shaped browsing pattern [recgaze]; a click model finds that "the user can examine more items in the carousel click model than in a single ranked list" [rahdari]. Neither is a usability test, neither names disabled participants.

### Signs that more follows

- "Dots are generally weak signifiers"; half pictures or cut words are "a strong carousel cue". Arrows on top of pictures can blend in [nng-mobile].
- Desktop: "even strong cues such as arrows frequently remain unnoticed." (one eye tracking picture, no numbers). "Don’t make users guess how much content is left." https://www.nngroup.com/articles/horizontal-scrolling/ [nng-hscroll]
- Thumbnails: dot and text indicators give "poor information scent" on desktop; 94 % of desktop and 34 % of mobile shop sites use thumbnails. On one mobile site 78 % of participants swiped through all pictures without them. https://baymard.com/blog/always-use-thumbnails-additional-images [baymard-thumbs]
- A thumbnail row that is cut without a sign makes people think there are no more; showing all worked up to 10 to 14. https://baymard.com/blog/truncating-product-gallery-thumbnails [baymard-desktop-thumbs]
- People try to pinch, double-tap and swipe product pictures (2016) [baymard-swipe].
- No study found that compares "2 of 5" with dots.

### Automatic movement

- NN/g (Nielsen, 2013): a participant missed the largest offer on the page because the panel rotated: "I didn't have time to read it. It keeps flashing too quickly." It names motor impairments, low literacy and non-native readers, and says moving things look like adverts. One observed case plus argument. https://www.nngroup.com/articles/auto-forwarding/ [nng-auto]
- Baymard: slides "were often observed changing just before a participant clicked". Avoid on mobile, where there is no hover [baymard].
- In favour: Baymard says desktop slides "should autorotate" to spread exposure and show there are more (5 to 10 s, pause on hover, stop after interaction). NN/g (Pernice) allows it on desktop with tested timing, never on mobile. Runyon's figure is confounded.
- W3C COGA (a note) tells of a user who could not pause a photo carousel and lost concentration, and asks for "an easy to use pause option" [coga].
- WebAIM: "Animated elements can also present significant difficulty for users who need extra time to read the content, such as users with cognitive disabilities or low vision." and "We discourage the use of carousels." https://webaim.org/techniques/carousels/ [webaim]
- No controlled study of auto-rotating carousels with magnifier, screen reader or cognitively disabled users was found (three searches). Statements about them are expert judgement.

## 3. What the standards ask

### WCAG 2.2 (https://www.w3.org/TR/WCAG22/ [wcag22])

- 2.2.2 Pause, Stop, Hide (A): "For any moving, blinking or scrolling information that (1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it unless [...] essential". For auto-updating content there is no five-second exception, and the Understanding text names "auto-advancing presentations". https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html [u222]
- 2.3.1 Three Flashes or Below Threshold (A): nothing "flashes more than three times in any one second period". Relevant only to fast changes or held arrow keys with large bright pictures.
- 2.3.3 Animation from Interactions (AAA): "Motion animation triggered by interaction can be disabled, unless the animation is essential". The sliding after "next" is such motion; movement from the user's own scrolling is allowed [u233].
- 3.2.5 Change on Request (AAA): "Changes of context are initiated only by user request or a mechanism is available to turn off such changes." The Understanding text mentions slide shows and allows automatic changes "only when user preferences allow" [u325].
- 2.5.1 Pointer Gestures (A) and 2.5.7 Dragging (AA): a draggable carousel needs single-pointer buttons. "This criterion does not apply to scrolling and dragging gestures enabled by the user agent" and applies if content implements its own scrolling [u257]. So a native scroll row does not formally require arrows; people with a mouse and no horizontal wheel still need a usable way (NN/g on scrollbars).
- 1.4.10 Reflow (AA): carousels may scroll sideways, "As long as each individual panel within the carousel can fit within a 320 CSS pixel viewport". https://www.w3.org/WAI/WCAG22/Understanding/reflow.html [u145]
- 2.5.5 (AAA): 44 by 44 CSS px. 2.5.8 (AA): 24 by 24, or a 24 px circle around a smaller target that meets no other. Typical dots meet neither 44 px nor, when close, 24 px.
- Also in play: 1.3.1, 2.1.1, 2.4.11 (focus not hidden), 4.1.2, 4.1.3.

### WAI-ARIA

There is no carousel role. ARIA 1.2: "Authors SHOULD limit use of aria-roledescription to clarifying the purpose of non-interactive container roles like group or region, or to providing a more specific description of a widget." Misuse "may inhibit users' ability to understand or interact with an element" [aria-rd]. The value is free text, so it must be translated. The 1.3 draft keeps the property [aria13].

### APG pattern (not a standard) https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ [apg]

- Container `region` or `group` with `aria-roledescription="carousel"`; each slide `group` with `aria-roledescription="slide"` and a name or "3 of 10".
- Optional live region: `aria-atomic="false"`, `aria-live` `off` while rotating, else `polite`.
- With rotation: a stop/start button, "the first element in the Tab sequence inside the carousel"; rotation stops on keyboard focus and "does not restart unless the user explicitly requests it", and stops on hover. The label changes; no `aria-pressed`.
- Previous and next do not move focus.
- Styles: basic; tabbed (one tab stop, slides are `tabpanel`); grouped (a button per slide, "the least friendly for keyboard users", current one `aria-disabled`).
- The example starts paused under reduced motion [rotation-example].
- Warning: with rotation, a screen reader user may go to the next element and land on another slide without knowing.

### W3C WAI tutorial (2015, updated to 2019)

`<button>` controls, a hidden polite live region "Item x of y", numbered pickers that move focus to the chosen slide (the APG's previous and next leave focus), play/stop, pause on hover and focus [w3c-func, w3c-anim]. https://www.w3.org/WAI/tutorials/carousels/

## 4. What works today

### Scrolling with `scroll-snap`, no script

- Swipe, wheel and trackpad work without script.
- "From Chrome 130, scrollers are keyboard focusable by default if they have no keyboard focusable children." https://developer.chrome.com/blog/keyboard-focusable-scrollers [chrome-kfs]. Firefox has long done this.
- Safari does not: WebKit bug 277290 is open (status NEW, changed 20 November 2026), a pull request with only a feature flag is unmerged, and the Safari 27.3 notes (14 December 2026) list no change [webkit-277290, webkit-277290-api, webkit-pr-66624, s27-3].
- So `tabindex="0"` is still needed. Roselli (5 October 2026) reports a WCAG working group decision that a focusable generic element needs no role to pass; a name may still help users. https://adrianroselli.com/2022/06/keyboard-only-scrolling-areas.html [roselli-scroll]. Pickering (2017) uses a named `region`, `tabindex="0"`, a visible arrow-key hint and a cut picture [heydon].
- Tab: links out of view stay focusable and scroll into view. Good for rows showing several items, confusing for one-at-a-time. Chrome advises `inert` for off-view slides in the latter only, because in rows `inert` changes the announced item count [chrome-a11y].

### CSS carousel features

| Feature | Chrome/Edge | Firefox 162 | Safari 27.3 |
| --- | --- | --- | --- |
| `::scroll-button()`, `::scroll-marker`, `scroll-marker-group`, `:target-current` | 135+ | no | no |
| `interactivity: inert` | 135+ | no | no |
| `scroll-target-group` | 140+ | no | no |

Sources: https://caniuse.com/mdn-css_selectors_scroll-marker (usage 73.65 %), caniuse pages for the others [caniuse-*, wf-sm]. Not Baseline.

What experts found:

- Soueidan (May 2025, updated August 2025): markers are exposed as tabs without tabpanels; one tab is "selected" while several items show; dots often share one name; added buttons falsify the list's item count; a disabled button was not exposed as disabled. "this implementation of a horizontal list carousel is not accessible, and not ready for production." https://www.sarasoueidan.com/blog/css-carousels-accessibility/ [soueidan]
- Chrome (September 2025) says it fixed several of these announcement bugs; container roles must still be written by hand [chrome-a11y]. Its March 2025 post had claimed: "It'd be very difficult to make a more accessible carousel than this." [chrome-carousel]
- The draft now has `links` and `tabs` modes [css-overflow5]; which browsers ship the choice was not verified.
- MDN: an empty `content` gives a blank name (4.1.2 failure) [mdn-carousels].

### Screen readers

Reading is sequential; NN/g names carousels as an example [nng-sr-mobile]. No current support table for `aria-roledescription` or the APG carousel in JAWS, NVDA, VoiceOver and TalkBack was found, and nothing was tested.

### Android

Compose Material 3 has `HorizontalMultiBrowseCarousel` and `HorizontalUncontainedCarousel`; layouts are multi-browse, uncontained, hero, full-screen. The page shows `contentDescription` and no TalkBack or keyboard rules [m3]. With `HorizontalPager` the app builds its own indicator [pager]; `collectionInfo` and `collectionItemInfo` announce positions [compose-a11y]. Material's guideline pages need JavaScript and could not be read; a search summary (not verified) says they ask for a "Show all" button.

### iOS

- HIG page controls: for "an ordered list of pages"; "More than about 10 dots are hard to count at a glance"; do not colour them. People tap left or right of the current dot or scrub, so single dots are not the targets [apple-pc].
- HIG scroll views: "displaying partial content at the edge of a view indicates that there’s more content"; no scroll view inside one of the same direction [apple-sv].
- SwiftUI: `.tabViewStyle(.page)`, `scrollTargetBehavior` [swiftui-page]. VoiceOver behaviour: not verified.

### Without JavaScript, 320 px, 200 % text, paper

A snapping scroll row works without script; CSS pseudo-element controls only in Chromium; APG and WAI carousels need script. At 320 px each panel must fit [u145]. By reasoning, not from a study: fixed-height panels clip with large text, overlaid controls cover text, and paper prints only what is in view unless print styles release the row into a list.

## 5. What speaks against common habits, and contradictions

- "Everyone gets a place at the top": most see the first item only, and one image of a set can give a wrong picture of an organisation (NN/g).
- Full-width swiping collides with the iOS back gesture [nng-mobile].
- Pause on hover does not help touch users; Pickering argues a pause button comes too late for people with vestibular disorders.
- Contradictions: autorotation (Baymard yes on desktop, Nielsen only on request, Mobify never); Chrome's claim of built-in accessibility against Soueidan's audit; the APG's role description against ARIA's caution; tabs as pickers, which the APG allows with one slide per panel but which break the tab pattern on rows with several visible items (Soueidan).

## 6. Questions that a design system has to decide

Our answers stand in D-107.

1. **A carousel at all?** For: picture galleries, where people choose to look. Against: hidden content, complexity. A possible split: none for messages, a gallery for pictures.
2. **May anything move by itself?** For: exposure (Baymard, desktop). Against: 2.2.2 duties, misclicks, reading time, extra controls. No need of disabled people is served by it.
3. **What replaces a start page carousel?** Static sections or a list or grid (Baymard: perform as well; moderate); one strong content (NN/g; no controlled comparison); a disclosure hides content too (no study for this case).
4. **Sideways row or wrapping grid?** Row: saves height, native swiping, no script. Against: unexpected on desktop, Safari keyboard gap, print. Grid: direct access, no controls, costs height.
5. **One item or several per view?** Several need fewer steps; one allows clear naming and "2 of 5".
6. **Which signs?** Cut-off next entry (stronger, but may look like a fault and must not break reflow); a number (says how much is left; unstudied against dots); arrows of 44 px; dots at most as decoration.
7. **Picture picker:** thumbnails (more information, direct access; need space and names) or numbers. On phones swipe plus count is defensible.
8. **Keyboard on a scroll row:** named focusable region (works in Safari; an extra stop) or rely on focusable items (fails if there are none).
9. **Hide off-view items?** Yes for one at a time; no for rows.
10. **Semantics:** a list with buttons (native, robust) or APG roles (says "carousel", relies on translated free text) or tabs.
11. **Announce changes?** A polite live region when not rotating; reading whole slides can be long, the WAI tutorial says only "Item x of y".
12. **CSS carousel features?** At most as enhancement: one engine only, semantics disputed.
13. **Galleries:** an alternative text per picture, captions, and a name for the set (nested `figure`, `role="group"`) [wai-group]; enlargement is expected in shops [baymard-swipe, nng-gallery]; whether by link or dialog is unstudied.
14. **Apps:** platform pager with a "show all" way, or the same list as on the web.

## 7. Limits

- Key click numbers are from 2012 to 2015, from a university and shops, and count clicks, not seeing or understanding.
- No A/B test with published numbers for association, public or information sites was found.
- No study with screen reader, magnifier, switch, speech input or cognitively disabled users on carousels was found. A mobile study by Alajarmeh, mentioned in search results, could not be located and is not used.
- No study on "2 of 5" against dots, arrow size and place, print, or large text in carousels.
- NN/g and Baymard mostly publish conclusions without participant numbers.
- Of the screen readers only Orca was run (section 8). Jason Webb: no source found. WiderFunnel and Beaconfire A/B reports could not be fetched and are not used.

## 8. What we measured while we built it

On 26 December 2026, with Chromium 160, Firefox 162, the engine of Safari (WebKit 27.2) and the screen reader Orca 48.1 on Linux; no phone and no other screen reader. The list held 13 slides, each 88 % of its width, with `scroll-snap-type: inline mandatory`.

- **The arrow keys lead exactly one picture on without any script,** in all three engines and in both directions of reading. But Chromium loses a second press that comes while the list still glides, and a key held for one second leads far: over 3 pictures in Chromium, 5 to 6 in Firefox and 12, to the last one, in Safari’s engine. Light and dark slides that pass so fast can be flashes: computed from the 13 pictures, one run through all of them gives four on 32 % of the slide. Only Safari’s engine, with 12 steps in a second, would pass the limit of WCAG 2.3.1.
- **Safari’s engine loses the picture when the window gets narrower:** after a turn of the phone from 844 to 390 px the last slide stood where the seventh had been. Chromium and Firefox kept it. It sends the scroll event of its own correction before a `ResizeObserver` hears of the new width, so a script that reads the number from every scroll event believes it; ours leaves out events of a list that has another width than before.
- **Firefox loses it with `scroll-behavior: smooth`:** when the window changed its width a little, it let the list glide to its picture by itself and went on after a script had put it there, so that the list stopped 89 to 196 px beside the picture and in two of six runs 1,201 px. Without that property, and with a script that asks for the glide itself after a press, none of 124 runs with four changes of the width lost the picture.
- **An enlarged page lost its place on a slide.** With the page enlarged three times by two fingers (Chromium with the window and the touches of a phone, 390 × 844 px) one finger moved the list and not the view, and as it left the screen, the list sprang back to the start of the slide: 0 to 35 % of the width of the part that people had been reading stayed in view. While the page is enlarged, `overflow-x: hidden` and `overscroll-behavior: auto` on the list give the finger to the view, upright and turned; buttons and keys still move the list. Not tried on a phone or in Safari.
- **The browser’s zoom hardly enlarges a slide,** because it is never higher than 70 % of the window: in a window of 1280 × 720 px it was 554 px wide on the screen at 100 %, 884 at 200 % and 866 at 400 %. Its smallest words grew from 16 to 26 px, the text of the page from 18 to 72.
- **Buttons and picture are in view together with usual text only.** On a turned phone (844 × 390 px) with text of 200 % both need 473 px.
- **Where the height limited a picture inside a box as wide as the list allows, the strip at the edge showed nothing:** on the turned phone 68 px of plain surface stood on both sides of each slide. With one format for all pictures and a narrower list instead, a tenth of the list showed the next picture in windows of 1280 × 800, 844 × 390 and 390 × 844 px, each with pictures of 16 : 9, 1 : 1 and 9 : 16, in all three engines.
- **The bar of a list can come late without a script:** an animation of 0 seconds with a delay of three sets `scrollbar-width` back to `auto` in Chromium, in Safari’s engine and in Firefox.
- **Pictures with `loading="lazy"`** come early enough: three (Firefox, Safari’s engine) or four (Chromium) of the 13 were there at the start and one more with each step, and all of them in a PDF from Chromium.
- **A list that scrolls has to take the focus itself.** axe-core 4.14 reported it as serious (`scrollable-region-focusable`) without a `tabindex` and with `tabindex="-1"`, because none of its pictures can take the focus, and nothing with `tabindex="0"`.
- **Two buttons with words fit on a phone.** „Vorige Folie“ and „Nächste Folie“ need 330 to 334 px with 24 px beside their words and 290 to 294 px with 14 px, so that they stand side by side in every window from about 340 px on. The strip of the next picture is 28 px wide in a window of 320 px and 34 px in one of 390 px.
- **What a screen reader says** (Orca in Chromium and Firefox): the name of the group and the number of entries as the list gets the focus, then the words of each button, and after every press number, alternative text and caption: „Folie 2 von 3: Zu blasse Schrift können viele nicht lesen. Zu blasse Schrift ist der häufigste Fehler auf Startseiten.“ A press on the gray button at the end said nothing until our script repeated the number there, and of three presses within three seconds only the first was heard until the script emptied the line for 100 ms in between. With the last step Chromium says the number twice, because it has become the description of the button as well. The same words came after arrow keys, Home and End, but the test program sends keys straight to the browser, past Orca: by its source Orca keeps the arrow keys for itself in its reading mode, and there people read the list.

## 9. Sources

| Author, year, title | Address | Key |
| --- | --- | --- |
| Runyon 2013, Carousel Interaction Stats | https://erikrunyon.com/2013/01/carousel-interaction-stats/ | runyon |
| Runyon 2013, June update | https://erikrunyon.com/2013/07/carousel-interaction-stats/ | runyon-13 |
| Peatt, Maclachlan (Mobify) 2015, Carousel Usage on Mobile E-Commerce | https://www.smashingmagazine.com/2015/02/carousel-usage-exploration-on-mobile-e-commerce-websites/ | mobify-smashing |
| Nielsen 2013, Auto-Forwarding Carousels | https://www.nngroup.com/articles/auto-forwarding/ | nng-auto |
| Pernice 2013/2026, Carousel Usability | https://www.nngroup.com/articles/designing-effective-carousels/ | nng-design |
| Budiu 2018, Carousels on Mobile Devices | https://www.nngroup.com/articles/mobile-carousels/ | nng-mobile |
| Sherwin 2014, Beware Horizontal Scrolling | https://www.nngroup.com/articles/horizontal-scrolling/ | nng-hscroll |
| NN/g, Illusion of Completeness; Direct vs Sequential Access; Screen-Reader Users on Mobile; Product Pages | https://www.nngroup.com/articles/illusion-of-completeness/ (and /direct-vs-sequential-access/, /screen-reader-users-on-mobile/, /ecommerce-product-pages/) | nng-illusion, nng-direct, nng-sr-mobile, nng-gallery |
| Scott (Baymard) 2019/2025, Homepage Carousel | https://baymard.com/blog/homepage-carousel | baymard |
| Baymard 2020/2026, Thumbnails | https://baymard.com/blog/always-use-thumbnails-additional-images | baymard-thumbs |
| Baymard 2017/2026, Truncated thumbnails | https://baymard.com/blog/truncating-product-gallery-thumbnails | baymard-desktop-thumbs |
| Baymard 2016, Mobile gestures | https://baymard.com/blog/mobile-image-gestures | baymard-swipe |
| de Leon-Martinez et al. 2025, RecGaze | https://arxiv.org/abs/2504.20792 | recgaze |
| de Leon-Martinez 2023, research proposal on carousels | https://arxiv.org/pdf/2307.01866 | leon-martinez |
| Rahdari, Kveton, Brusilovsky 2022, Carousel Click Model | https://arxiv.org/pdf/2209.13426 | rahdari |
| W3C, WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | wcag22 |
| W3C, Understanding 1.4.10, 2.2.2, 2.3.1, 2.3.3, 2.5.1, 2.5.7, 2.5.8, 3.2.5 | https://www.w3.org/WAI/WCAG22/Understanding/ | u145, u222, u231, u233, u251, u257, u258, u325 |
| W3C, WAI-ARIA 1.2 and 1.3 | https://www.w3.org/TR/wai-aria-1.2/ , https://w3c.github.io/aria/ | aria-rd, aria13 |
| W3C, APG carousel and rotation example | https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ | apg, rotation-example |
| W3C WAI, Carousels tutorial | https://www.w3.org/WAI/tutorials/carousels/ | w3c-tut, w3c-struct, w3c-func, w3c-anim |
| W3C WAI, Images tutorial | https://www.w3.org/WAI/tutorials/images/groups/ | wai-group, wai-complex, wai-gallery-tut |
| W3C 2021, Making Content Usable | https://www.w3.org/TR/coga-usable/ | coga |
| WebAIM, Animation and Carousels | https://webaim.org/techniques/carousels/ | webaim |
| Texas HHS, Carousel acid test | https://accessibility.hhs.texas.gov/acidtests/aria/info/carousel.htm | hhs |
| Smith (WebAIM), Should I Use a Carousel | https://shouldiuseacarousel.com/ | shouldi |
| Soueidan 2025, Are CSS Carousels accessible? | https://www.sarasoueidan.com/blog/css-carousels-accessibility/ | soueidan |
| Pickering 2017, A Content Slider | https://inclusive-components.design/a-content-slider/ | heydon |
| Roselli 2022/2026, Keyboard-Only Scrolling Areas; 2025, Request to Google | https://adrianroselli.com/2022/06/keyboard-only-scrolling-areas.html | roselli-scroll, roselli-google |
| Argyle 2025, Carousels with CSS; Chrome 2025, Make accessible carousels | https://developer.chrome.com/blog/carousels-with-css , /accessible-carousel | chrome-carousel, chrome-a11y |
| Chrome, Keyboard focusable scrollers | https://developer.chrome.com/blog/keyboard-focusable-scrollers | chrome-kfs |
| CSSWG, CSS Overflow 5 | https://drafts.csswg.org/css-overflow-5/ | css-overflow5 |
| MDN, carousels, pseudo-elements, properties | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Overflow/Carousels | mdn-* |
| caniuse; Web features explorer | https://caniuse.com/ ; https://web-platform-dx.github.io/web-features-explorer/features/scroll-markers/ | caniuse-*, wf-sm |
| WebKit bugs and pull request; Safari release notes | https://bugs.webkit.org/show_bug.cgi?id=277290 | webkit-*, s27, s27-3 |
| Android Developers, Carousel; Pager; Semantics | https://developer.android.com/develop/ui/compose/components/carousel | m3, pager, compose-a11y |
| Apple, HIG page controls, scroll views; API pages | https://developer.apple.com/design/human-interface-guidelines/page-controls | apple-pc, apple-sv, apple-pc-a11y, swiftui-page |
