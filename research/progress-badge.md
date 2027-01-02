# Progress and Badge: evidence on waiting, on how far something is, and on small signs beside a name

Research digest, 25 December 2026. Scope: two of the last six components of batch 2b (`ROADMAP.md`): what people do while something loads, what bars, steps and goals change, what small numbers and words beside a name do, what the standards ask, and what browsers, screen readers, Android and iOS do. It is evidence, not a design; what we made of it stands in D-104, D-105 and D-124. Evidence grades as in [ux-psychology.md](ux-psychology.md): **strong** (replicated or a normative standard), **moderate** (several studies or one large one), **weak** (one small study, consensus of practitioners, theory). Keys in [brackets] point to section 9, where the addresses are.

## 1. Summary: the most important takeaways

1. No study gives a fixed second at which a sign of waiting must appear. The common bands (nothing below about 1 s, a looped sign for about 2–10 s, a share of the work beyond 10 s with a way to stop) come from old human-factors rules and practitioner consensus. **weak to moderate**
2. People prefer to see progress, but preference and felt duration diverge: more informative displays are liked better even when they make the wait seem less reasonable. **moderate**
3. In web surveys a steady progress bar does not reduce drop-out. A bar that starts slow raises it, one that starts fast lowers it. **moderate to strong** (meta-analysis of 32 experiments)
4. No reliable speed advantage of skeleton screens over spinners is shown. The most cited test (136 people) found skeletons worst, smaller tests found them slightly ahead. No study with disabled people was found. **weak**
5. WCAG 2.2.2 applies to a loading sign that runs longer than five seconds beside other content. Note 4 exempts it only if nobody can interact during that phase and if not showing progress could make the page seem frozen. **strong** (normative)
6. `progressbar` is not a live region. Changes must not be expected to be spoken; a status message has to say that something began and ended. **strong** (W3C technique ARIA25)
7. `aria-busy` cannot be relied on. **moderate**
8. `meter` is for a measurement in a known range, `progressbar` for the progress of a task. ARIA and HTML both say not to use `meter` for progress. A donation total is a case that neither names clearly. **strong** for the rule, **weak** for how to apply it to donations
9. A badge raises the chance of a tap strongly (1,095 people). This shows that it pulls attention, not that it helps. **moderate**
10. A status tag that looks like a button gets clicked. GOV.UK changed its Tag for that reason. **weak to moderate** (research by several teams, not published)
11. Apple reserves badges on the app icon for the number of unread notifications, and on tabs for critical information. **strong** as platform guidance
12. A number alone is not a name. The words "3 new messages" have to be in the name of the control or in text that screen readers get; `aria-label` on a plain `span` is prohibited. **strong**

## 2. What people do and where they fail

**Waiting**
- **Myers 1985** [myers1985]: delays of 1–17 s, 48 people (my count from the tables). 86.1 % liked progress indicators. That they make variable delays acceptable was not significant.
- **Nah 2004** (abstract only, rebuilt from the OpenAlex index [nah-api]): feedback prolongs tolerable waiting; for information retrieval it is about 2 s. Number of people not checked; old, slow web.
- **Nielsen 1993** [nng-response], a summary of Miller 1968 and others: 0.1 s feels instantaneous; 1 s keeps the flow of thought; "percent-done progress indicators should be used for operations taking more than about 10 seconds"; for 2–10 s they may be "overkill".
- Systems disagree on the start: NN/g says a sign from about 1 s [nng-progress], Primer nothing under 1 s and a share from 3 s [primer-loading], Carbon an indicator from 3 s [carbon-loading]. All are opinion.
- **Conn 1995** coined "time affordance" and a time a person tolerates before deciding that nothing advances (as told in [harrison2007]); paper not available.

**How a bar moves**
- **Harrison 2007** [harrison2007]: 22 lab staff, bars of 5.5 s. Pauses seemed longer; speeding up, above all at the end, was preferred.
- **Harrison 2010** [harrison2010]: ribs running backwards shortened felt time by 11 %; small groups (10–20), young. It is strong motion of the kind that motion-sensitive people ask to have removed.
- **Branaghan and Sanchez 2009** (abstract [branaghan-api]; students, three experiments): "Users preferred feedback that provided more information", yet judged simpler displays the more reasonable wait; a steady bar did well on both.

**Skeleton screens**
- **Viget 2017** [viget2017]: 136 people, same real wait. Estimated wait: skeleton 2.82 s, spinner 2.41 s, blank 2.29 s; "loaded quickly" 59 % against 74 % (skeleton, spinner). One interface, not peer reviewed.
- **Chung 2018** (80 + 80 people) found skeletons modestly ahead; **Mejtoft and others 2018** higher perceived speed with skeletons but faster finding with the spinner (both second hand, [builder-aws]). They contradict Viget in part.
- NN/g recommends skeletons for whole pages under 10 s [sherwin-skeleton]; opinion.

**Steps in surveys and forms**
- **Villar, Callegaro, Yang 2013** [villar-google]: "using a constant progress indicator does not significantly help reduce drop-offs"; "Fast-to-slow indicators reduced drop-offs, whereas slow-to-fast indicators increased drop-offs." With a small incentive a constant bar raised drop-out.
- **Conrad and others 2010** [conrad2010]: 3,179 people, 57 question pages. Drop-out 21.8 % with a slow start, 11.3 % with a fast start, 14.4 % steady, 12.7 % none. It depends on whether the bar beats expectations. The second experiment gave nearly the same: 19.9, 11.3, 14.4 and 14.3 %. Of both they write: "The constant speed progress indicator also did not reliably reduce breakoffs compared to no progress feedback".
- **GOV.UK 2014** [govuk-progress-blog]: most did not see the indicator; some who did were confused or "intimidated". Without it "completion rates stayed exactly the same". One service, no A/B test.
- **GOV.UK today** [govuk-qpages]: "Start by testing your form without a progress indicator"; if needed, words such as "Question 3 of 9", the total only "if you can do so reliably". A row of all steps is "often not noticed" and scales badly on small screens.
- **USWDS** [uswds-step]: a step indicator for three or more sections in a linear order, not where conditions change the number; hidden text says the state of each step. Read again on 2 January 2027 for the Step Indicator (D-124): "The current segment should be the most visually prominent segment in the step indicator." "If labelling the step indicators, stick to very short words." "Each step needs an explicit heading. The step indicator segments (even with labels and counters) are not sufficient as a heading for a page or screen." Unlabelled segments are hidden from screen readers (`aria-hidden`), and it is "not to be navigation of its own". Numbers in circles draw "more attention to the indicator bar, but more strongly \[communicate\] step-by-step progression". Practice; it names no test.
- **W3C 2019** (<https://www.w3.org/WAI/tutorials/forms/multi-page/>): "If possible, the first step of a form should explain how many steps will follow. Each step should inform the user about the progress they are making." The progress "should precede other information provided in the title, such as the name of the step or any error notifications". "If possible, provide a link to steps already completed, so the user can review them. In this case, any data already entered in the current step should be saved." A tutorial, no standard.
- **Names of steps that a narrow window leaves out fail WCAG 1.4.10 (AA).** W3C 2026, [F102](https://www.w3.org/WAI/WCAG22/Techniques/failures/F102), updated on 16 November 2026: "a failure that occurs when a change of the viewport width to 320px makes content disappear that was available at wider viewport widths". It "should still be available after reflow to 320px viewport width, either by being repositioned in a single column view, or through some interaction offering the information in some other way".
- **Which step is the open one:** NVDA says „Aktueller Schritt“ for `aria-current="step"` (read in its [German translation](https://github.com/nvaccess/nvda/blob/master/source/locale/de/LC_MESSAGES/nvda.po) on 2 January 2027). Orca 48.1 said nothing for any value of `aria-current` in our trials, in Chromium as in Firefox.
- **A title that changes:** where a script wrote a new title into the same `<h1>` and then moved the focus there, Orca 48.1 read the title before in Chromium 161 (4 times of 4, also 150 ms later) and the step beside it right. A new `<h1>` it read right every time (3 of 3), new names of a button, of a link and of a `<summary>` as well, and everything in Firefox 162 (2 January 2027).
- **No study was found** that compares a bar, circles and arrows, or signs with and without names.
- Surveys may be left freely; an application that people need is another case.

**A goal that fills up**
- **Cryder, Loewenstein, Seltman 2013** [cryder]: giving rises near the goal. In a mail experiment (about 1 % response, N = 4500 per comparison) naming 10 % or 66 % changed nothing against naming nothing; 85 % raised the share of givers. A bar at a low level is not shown to help.

**Badges**
- **Bartoli and Benedetto 2022** [plos-badge2]: 1,095 people, a pictured phone with 15 icons and one badge, one first click. The badged app got far more clicks (WhatsApp 79.7 % against 38.2 %, Teams 18.5 % against 0.6 %). No real use, only the digit 1.
- **Dekker and others 2024** (abstract [dekker-api]): 205 people, one week without push notifications. Checking and screen time unchanged, perceived checking habit fell, fear of missing out rose. About notifications, **not badges**.
- **No study found** that compares counts with dots or red with other colours, or measures stress from badges alone (searches for badge and stress experiments, red dot against number, removing badges). "Red causes anxiety" came only from blogs.

## 3. What the standards ask

- **2.2.2 (A)** [wcag22]: moving information that "(1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content" needs a way to pause, stop or hide it, unless it "is essential".
- **Note 4** [wcag222]: a preload animation "can be considered essential if interaction cannot occur during that phase for all users and if not indicating progress could confuse users or cause them to think that content was frozen or broken." Both conditions count; a spinner in one card or button, with the rest usable, is not covered.
- **2.3.3 (AAA)** [wcag233]: "Motion animation triggered by interaction can be disabled, unless the animation is essential". Whether `prefers-reduced-motion` alone meets 2.2.2 is disputed: a working group member wrote in 2025 "I believe current thinking is that yes, it's a valid mechanism"; others in the issue question it [wcag-issue4319-api].
- **2.3.1:** a shimmer must not flash.
- **4.1.3 (AA)** [wcag413]: covers "the waiting state of an application, on the progress of a process"; an example is that the reader "provides intermittent announcements of the progress".
- **1.4.1, 1.4.11:** state not by colour alone; filled part against track and a dot against its surroundings at 3:1 where needed to understand.
- **ARIA** [aria13 draft, aria12]: `progressbar` and `meter` need a name; their children are presentational. Indeterminate: omit `aria-valuenow`. For a loading region "authors SHOULD both use aria-describedby to reference the progressbar status, and set the aria-busy attribute to true on the region". "Authors SHOULD NOT use the meter role to indicate progress". With `aria-busy`, assistive technologies only "could wait". `generic` (plain `span`) must not be named by `aria-label`.
- **HTML** [html-progress]: `progress` is "the completion progress of a task", indeterminate without `value`; `meter` "should not be used to indicate progress". Name with `<label>`; inner text is no name [mdn-progress].

## 4. What works today

**Web**
- Native `<progress>` gives role and value without script; styling needs vendor pseudo-elements [uelements-progress].
- **NVDA 2026.3** [nvda-guide]: "Progress bar output" is Off, Speak, Beep, or Beep and speak; with Speak "Each time the progress bar changes, NVDA will speak the new value." Frequency depends on the reader's setting.
- **JAWS, VoiceOver, Narrator, TalkBack:** no current test with a method found. **Not verified**, also what each says for an indeterminate bar.
- **`aria-busy`:** in Roselli's test (2020, article updated 2023) only JAWS honoured it [roselli-busy]; a11ysupport shows partial support, dated 2021 [a11ysup-busy]. Nothing newer found.
- **`ariaNotify()`** is "Baseline 2026" [mdn-arianotify]; W3C says use it only as an addition to more reliable techniques [aria27].
- **Reliable:** a `role="status"` element present before it is filled; text at start and end [aria25]. Primer: one announcement for a whole set of skeletons; none where focus moves to the result [primer-loading].

**Android (Compose, Material 3)**
- `LinearProgressIndicator`, `CircularProgressIndicator`, wavy variants, `LoadingIndicator` (Expressive). The loading indicator is for waits "under five seconds" [m3-loading-android] and "should replace most uses of the indeterminate circular progress indicator" [mdc-loading]; it is a morphing shape. Wavy "can make longer processes feel less static" [mdc-progress]; no study given.
- The composables set progress semantics but no name [compose-progress-src]. TalkBack's words not verified.
- With the animation scale at 0, motion "will end in the next frame callback" [compose-motionscale]; developer reports of a spinner frozen as a dot are unverified. Test on a device.
- `PullToRefreshBox` [compose-ptr]; a gesture needs a second way (button or menu).
- `Badge` (dot, or text) in `BadgedBox` [m3-compose-badge]; I found no description set in its source [compose-badge-src], so "3" stays "3" unless the app writes one. The View-based `BadgeDrawable` has setters for descriptions, plurals, overflow and the dot [mdc-badgedrawable].
- Launcher dots appear by default since Android 8, can be off per channel [android-badges].

**iOS (SwiftUI, HIG)**
- `ProgressView`, `Gauge` ("a current level of a value in relation to a specified finite capacity" [swiftui-gauge]), `.refreshable`.
- HIG [hig-progress]: "When possible, use a determinate progress indicator." "Keep progress indicators moving so people know something is continuing to happen." Even pace, no vague "loading", Cancel where possible; also refresh automatically.
- Reduced Motion criteria [apple-reducemotion] name "scaling, spinning, or peripheral motion" and say "make them optional or provide alternative animations".
- Badges: `.badge(_:)` on list rows, tabs, toolbar items, menus [swiftui-badge]; icon count by `setBadgeCount` [ios-setbadge]. "Use a badge only to show people how many unread notifications they have"; people can turn it off, so do not imitate it [hig-notif]. Tabs: "Reserve badges for critical information" [hig-tabbars]. VoiceOver's words not verified.

**Loading signs longer than five seconds**
- Keep turning: Primer says they "should not be disabled when for users that prefer reduced motion" (sic), but be subtle. Apple's criteria point the other way.
- Stop: Roselli stops the skeleton shimmer after 5 s and shows it only without a reduced-motion wish [roselli-busy].
- A stopped spinner can look like a crash (Note 4, HIG). Words ("still sending") or a step count keep the information without movement. No evidence found on slowing or fading instead; slow movement is still movement under 2.2.2.

## 5. What speaks against common habits, and contradictions

- **A spinner for everything** says nothing about progress or a hang (NN/g tells of a tester waiting 15 minutes).
- **A flash of a spinner** under 1 s disturbs (NN/g, Primer). The delay of a few hundred milliseconds is practice, not studied.
- **"Skeletons feel faster"** is not shown. Shimmer is endless motion; empty shapes tell screen readers nothing; a failed request leaves them forever.
- **Apple's "keep moving" against WCAG's stop after 5 s:** they agree only where nothing else can be used.
- **Faked pace** works in surveys, and HIG calls uneven pace deceptive.
- **A row of all steps:** GOV.UK advises against, USWDS offers it for chapters.
- **Announcing every percent** interrupts and may double NVDA's own output.
- **Trusting `aria-busy`** although ARIA recommends it.
- **A count without a noun; "99+"**, which may be heard without its meaning (practitioner reports only). The name can say "more than 99".
- **A dot alone** says only "something", needs text for screen readers and is easily missed at high zoom.
- **Red for urgency** is convention (HIG, Compose sample), not studied; it also means error.
- **Badges that stay after reading** (HIG warns).
- **Tags that look like buttons.** GOV.UK: "Research from multiple teams found that some users perceived these as buttons and tried to click on them." It now uses light backgrounds, dark text, sentence case (capitals "can be harder to read") and, since February 2026, more contrast and difference from buttons; "Use adjectives" and no verbs [govuk-tag]. Its task list shows "Completed" without a background so that open tasks stand out [govuk-tasklist].
- **"New" and "Beta":** no study on lasting labels or on whether "Beta" is understood was found. Rules of those who use them differ: the American health authority CDC takes a badge away after two weeks and leaves the link [cdc-badges], Mozilla shows "New" for four releases, about two months, or until people have used it [acorn-badge].

## 6. Questions that a design system has to decide

Our answers stand in D-104 (1 to 9, 15) and D-105 (10 to 14).

1. **When does a sign show?** Words at once on the control, a moving sign after about 1 s, or both at once. For a delay: no flashing; against: no study for a value, and feedback for screen readers must not wait.
2. **Is a moving sign used on websites?** Words only avoid 2.2.2 and motion problems and reach every reader; they may look hung. A spinner is familiar but needs a stop or the case of Note 4.
3. **After 10 or 60 s?** New sentence, Cancel, then an error with retry. Cancel may be impossible after sending.
4. **Reduced motion:** still sign with words (Apple's triggers, 2.3.3) or keep turning (Primer; looks alive).
5. **Share or count?** A bar only when true; "File 3 of 50" where items are known.
6. **Skeletons:** none, or still ones. No study separates still from moving.
7. **Announcements:** start and end only, or also at intervals. No study on the interval; long silence against interruption.
8. **Form steps:** nothing, "Step 2 of 5" as text, or named steps. Evidence favours trying none, then text; lists orient but are often unseen. Leave out an uncertain total.
9. **Donation goal:** `meter` (a level in a range), `progress` (on the way to a goal) or words with a decorative bar. Words work everywhere; reader support of `meter` not checked. Decide what happens over 100 % (`meter` clamps) and at low levels.
10. **Badge as words, count or dot?** Words are clearest and longest, counts fit tabs, dots say least.
11. **Where is its text?** Hidden words inside the link rather than `aria-label` on the badge; visible words must be in the name (2.5.3).
12. **Is a changing count announced?** Politely, only after the reader's own action, or never. No study.
13. **How does a tag differ from a button?** No button shape, light surface, adjective. A border is needed where fills vanish.
14. **When does "New" go?** By date or visit; no study, only rules between two weeks and two months (section 5).
15. **Pull to refresh:** always with a visible second way.

## 7. Limits

- No study of loading signs, skeletons, progress bars or badges with blind, low-vision, motion-sensitive or cognitively disabled participants was found, nor on step indicators and cognitive disability.
- Waiting studies are old, small, mostly students or lab staff, on desktops, with delays of seconds.
- Not read in full: Conn, Nah, Branaghan and Sanchez, Dekker (abstract or record), Mejtoft, Chung (second hand).
- No current screen reader test of web or app progress and badges found beyond the NVDA guide. m3.material.io needs JavaScript and is not quoted. The German federal handbook page on progress bars answered "403 Forbidden".

## 8. What we measured while we built them

On 25 and 26 December 2026, with Chromium 160, Firefox 162 and WebKit 27.2 on Linux, the first two also with the screen reader Orca 48.1; no phone and no other screen reader.

- **A bar needs its own style in every engine.** Without a value Firefox draws `<progress>` full once its look is switched off (`::-moz-progress-bar` with a width of 100 %), Chromium and WebKit draw it empty.
- **More contrast can take contrast away.** With the stronger colors of D-088 the empty segments of a goal got darker, and the filled ones differed from them by 2.9 : 1 in light and 2.7 : 1 in dark mode, a third less than without. Each color alone had become better against the page. Now it is 4.6 and 3.5 : 1.
- **An empty region is not nothing.** In a column whose distances are gaps (`gap`), a region for a status that is still empty takes one of them: 24 px in our `.stack`.
- **Browsers tell the value of a bar in different ways.** For `<progress value="12" max="20">` Chromium passes „12“ on to screen readers and Firefox „60%“ (read at the accessibility interface of Linux). With `aria-valuetext` both pass exactly its words on. The protocol of Chromium, with which tests read its tree, reports an empty value in words for every bar.
- **What a screen reader says about a region that fills later depends on its form.** Orca in Firefox left out the first sentence when a script put an element with the words into the region, and said all three when the words stood in the region itself. In Chromium it said none of them, in either form. Its log shows why: it notes as the page loads that the region holds no text, and drops what comes then. (That it says none of our Notices in both browsers, as stood here, was true only of a tiny page on which nobody had pressed anything; section 9 of `overlays.md` holds the counts of 26 December.) With an invisible character in the region from the start it said everything. In a page that loads something several times only the first load stays silent in Chromium: of four loads it said the beginning and the end of the last three in two sessions, and in a third one also the first end; in Firefox all of them. The code of version 51.2, which we have read and not tried, is new in both places.
- **The ring of the logo has nine segments of unequal length.** It covers three quarters of a circle, and equal steps of 30 degrees would cut four of the nine; the angles that fill it lie in the gaps, measured on the paths of the logo.

- **A browser underlines the space inside a link,** also the one before an element that is no text (`inline-block`), and the line then seems to belong to the label. A transparent element takes its share of the line along, and a line of text may still end behind its space.
- **A small label makes its line higher** as soon as its box is higher than the line, up to 2 px in our small headings and up to 4 px with text of 200 %, because its own line has a height, too. With a negative margin above and below it no line of ours changes, in Chromium, Firefox and WebKit.
- **Orca 48.1 reads a link with a badge in one go,** in Chromium and in Firefox: „Reparatur-Café, Abgesagt“, „Nachrichten, 3 neue“. A heading comes in two pieces, each as a heading: „Kochkurs für alle, Überschrift 2“, „Ausgebucht Überschrift 2“, because the label is a box of its own (`inline-block`).
- **A plain space at the edge of a hidden box is lost.** Orca said „3neue“ in a heading in Chromium for `3<span class="visually-hidden"> neue</span>`; with a no-break space it said „3 neue“.
- **An empty dot keeps the room of a full one,** because it has a least width. Without a rule of its own it left a yellow line at the height of the words.
- **A PDF file that Chromium saves leaves out text with `opacity: 0`,** and with it the comma between name and badge. With 0.01 it stays, and nobody sees it.
- **A name of several words lost its last one to the next line** in headings, whose lines browsers balance („Kochkurs für“, „alle Ausgebucht“), until lines with a badge got `text-wrap: wrap`.

## 9. Sources

Standards: W3C (2023/2024) WCAG 2.2, https://www.w3.org/TR/WCAG22/ [wcag22]. Understanding 2.2.2, https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html [wcag222]; 2.3.3, .../animation-from-interactions.html [wcag233]; 4.1.3, .../status-messages.html [wcag413]. Techniques ARIA25, https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA25 [aria25]; ARIA27, .../ARIA27 [aria27]. WAI-ARIA 1.2, https://www.w3.org/TR/wai-aria-1.2/ [aria12]; 1.3 draft, https://w3c.github.io/aria/ [aria13]. HTML Standard, https://html.spec.whatwg.org/multipage/form-elements.html [html-progress]. APG Meter, https://www.w3.org/WAI/ARIA/apg/patterns/meter/ [apg-meter]. W3C issue 4319 (2025), https://github.com/w3c/wcag/issues/4319 [wcag-issue4319, wcag-issue4319-api].

Studies: Myers (1985), The importance of percent-done progress indicators, CHI, https://www.cs.cmu.edu/~bam/papers/percentdoneCHI85.pdf [myers1985]. Conn (1995), Time affordances, CHI, doi 10.1145/223904.223928 [conn-api, record only]. Nah (2004), A study on tolerable waiting time, Behaviour & IT 23(3), https://api.openalex.org/works/doi:10.1080/01449290410001669914 [nah-api]. Harrison, Amento, Kuznetsov, Bell (2007), Rethinking the progress bar, UIST, https://chrisharrison.net/projects/progressbars/ProgBarHarrison.pdf [harrison2007]. Harrison, Yeo, Hudson (2010), Faster progress bars, CHI, https://chrisharrison.net/projects/progressbars2/ProgressBarsHarrison.pdf [harrison2010]. Branaghan, Sanchez (2009), Feedback preferences and impressions of waiting, Human Factors 51(4), https://api.openalex.org/works/doi:10.1177/0018720809345684 [branaghan-api]. Conrad, Couper, Tourangeau, Peytchev (2010), The impact of progress indicators on task completion, https://pmc.ncbi.nlm.nih.gov/articles/PMC2910434 [conrad2010]. Villar, Callegaro, Yang (2013), Where am I?, Social Science Computer Review 31(6), https://research.google/pubs/pub41653 [villar-google, villar-city]. Cryder, Loewenstein, Seltman (2013), Goal gradient in helping behavior, JESP 49, https://www.cmu.edu/dietrich/sds/docs/loewenstein/GoalGradBeh.pdf [cryder]. Bartoli, Benedetto (2022), Driven by notifications, PLOS ONE, https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0270888&type=printable [plos-badge2]. Dekker et al. (2024), Beyond the buzz, Media Psychology, https://api.openalex.org/works/doi:10.1080/15213269.2024.2334025 [dekker-api].

Practitioners and design systems: Faulkner, Olvera (2017), https://web.archive.org/web/2024/https://www.viget.com/articles/a-bone-to-pick-with-skeleton-screens [viget2017, partial text]. AWS Builder article on loading feedback, https://builder.aws.com/content/3M2CqltW6KlyigfOOolCKaohj0D/stop-treating-a-spinner-as-a-default-design-loading-feedback-by-how-long-the-wait-is [builder-aws]. Nielsen (1993), https://www.nngroup.com/articles/response-times-3-important-limits/ [nng-response]. NN/g, Progress indicators, https://www.nngroup.com/articles/progress-indicators/ [nng-progress]; Skeleton screens 101, .../skeleton-screens/ [sherwin-skeleton]. Roselli (2020, updated 2023), More accessible skeletons, https://adrianroselli.com/2020/11/more-accessible-skeletons.html [roselli-busy]. a11ysupport, aria-busy, https://a11ysupport.io/tech/aria/aria-busy_attribute.json [a11ysup-busy]. GOV.UK Design Notes (2014), https://designnotes.blog.gov.uk/2014/07/07/do-less-problems-as-shared-spaces/ [govuk-progress-blog]. GOV.UK Design System: https://design-system.service.gov.uk/patterns/question-pages/ [govuk-qpages], .../components/tag/ [govuk-tag], .../components/task-list/ [govuk-tasklist]. CDC (last reviewed 16 February 2023), Badges, WCMS Template Feature Gallery, https://www.cdc.gov/wcms/4.0/cdc-wp/image-types/badges.html [cdc-badges, read through a service, because the site refused a download]. Mozilla Acorn, Badge, https://acorn.firefox.com/latest/desktop/components/badge-xbYTPKlB-xbYTPKlB [acorn-badge]. USWDS, https://designsystem.digital.gov/components/step-indicator/ [uswds-step]. Primer, https://primer.style/product/ui-patterns/loading/ [primer-loading]. Carbon, https://carbondesignsystem.com/components/loading/usage/ [carbon-loading].

Platforms and software: NVDA 2026.3.3 User Guide, https://download.nvaccess.org/documentation/userGuide.html [nvda-guide]. MDN: progress [mdn-progress], aria-busy [mdn-busy], ariaNotify, https://developer.mozilla.org/en-US/docs/Web/API/Element/ariaNotify [mdn-arianotify]. u-elements, https://u-elements.github.io/u-elements/elements/u-progress [uelements-progress]. Android: https://developer.android.com/develop/ui/compose/components/progress [m3-compose-progress], .../loading-indicator [m3-loading-android], .../badges [m3-compose-badge], .../pull-to-refresh [compose-ptr], https://developer.android.com/develop/ui/views/notifications/badges [android-badges], https://developer.android.com/reference/kotlin/androidx/compose/ui/MotionDurationScale [compose-motionscale]. Material components docs on GitHub: LoadingIndicator.md [mdc-loading], ProgressIndicator.md [mdc-progress], BadgeDrawable.md [mdc-badgedrawable]; androidx source ProgressIndicator.kt [compose-progress-src], Badge.kt [compose-badge-src]. Apple HIG: https://developer.apple.com/design/human-interface-guidelines/progress-indicators [hig-progress], /loading [hig-loading], /motion [hig-motion], /notifications [hig-notif], /tab-bars [hig-tabbars]; SwiftUI badge(_:), ProgressView, Gauge, refreshable [swiftui-*], setBadgeCount [ios-setbadge]; Reduced Motion evaluation criteria, https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria/ [apple-reducemotion].
