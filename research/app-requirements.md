# Needs of the association's app

The association has an app for Android and iOS with news, contact details and settings. It is to move to this design system and to the libraries for both systems (`../incl-android`, `../incl-ios`). This file says what the app needs and the manual does not answer yet. The agent that works on the app wrote it on 2026-12-23, as the association asked.

**These are needs, not designs.** Each section says what people must be able to do, which content and situations occur, what the association has answered and which facts are worth weighing. How a solution looks, where it stands and how it behaves is for the design system to work out, with the knowledge of design and UX experts. Neither the present app nor the example apps of the two libraries are a model for it.

| No. | Need | Where the app needs it | What the app takes until then |
| --- | --- | --- | --- |
| 1 | Rows of a list | „Nachrichten“, „Verein“ | Met: D-116, page „App auf dem Smartphone“ (`docs/layouts/app-auf-dem-smartphone.md`) |
| 2 | Frame of an app | Every screen | Met: D-116, the same page |
| 3 | Refreshing content | „Nachrichten“ | Met: D-104 and D-116, the same page |
| 4 | An animated loading indicator | „Nachrichten“, every part of a screen that waits | Met: the loading sign of D-104, page „Progress“ |
| 5 | Colors with more contrast that an app can also switch on itself | Every screen | Met: the colors of D-088 |
| 6 | Long words in headings | Titles of news and screens | Automatic hyphenation, set by the app |
| 7 | Settings for light and dark mode and for the text size | „Einstellungen“, first start | Met: D-089 and D-116, the same page |
| 8 | Symbols for the three areas | Navigation | Met: the symbols of D-087 |

When a need is met, name the page or the decision in its section.

## What the association has answered

The agent of the app had put these points to the association. These are its answers of 2026-12-23. `DECISIONS.md` holds five of them: the drawings of the symbols (D-087), the colors with more contrast (D-088), the text size (D-089), and, confirmed by the association on the same day, the two that go against older entries: the setting for light and dark mode on iOS (D-064) and the hyphenation of headings (D-017), which the association extended to every text on 2027-01-01. Where another answer goes against a decided entry, that entry binds until the answer is recorded there.

| Point | Answer | What follows |
| --- | --- | --- |
| The setting for light and dark mode: only on Android, as D-064 has it? | "We want to have the setting on both platforms. So we should keep it. Apple accepted it in review." | This app keeps it on iOS as well (recorded in D-064, whose item 4 it changes for this app). Other iOS apps are open. |
| A text size of the app's own: only on Android? | "Same as in 1, we want to keep the setting. But if we can store the setting in the app-specific system setting, we should store it there instead of our own app storage." | The app keeps it on both systems. Neither can store it (No. 7). |
| On iOS, does the text size of the app add to the one of the device, or does it replace it, as today? | "ok, add" | It adds, as on Android already (No. 7). |
| A third area „Verein“ beside „Nachrichten“ and „Einstellungen“ | "ok" | No. 8 |
| Symbols for these areas | "Create symbols in design system if not yet available", and after seeing the drawings: "Symbols are great" | The drawings of D-087 are decided (No. 8). |
| Colors with more contrast that an app can switch on itself | "So we should add it?" The agent of the app recommended it. The answer: "yes" | The design system adds them (No. 5). |
| Automatic hyphenation of headings in apps | "ok" | For headings in apps (recorded in D-017, No. 6), since 2027-01-01 for every text in them. |
| A row for lists | "Tell the design system project that you need it." | No. 1 |
| Top bar and frame of an app | "You can use current until design system has a solution. Tell design system about the requirement. Don't influence its design. Design System project should build it with design expert and UX expert knowledge, not based on current design." | No. 2 |
| Refreshing and loading | "On mobile pulling is also available with typical gestures. Please tell design system about the requirement. We also should tell design system that we require an animated loading indicator/circle." | No. 3 and 4 |

## What the app holds

| Screen | What people find and do there |
| --- | --- |
| First start | Choose light or dark mode, the text size and the contrast; allow notifications or not, in a dialog of the system; leave it at any time |
| „Nachrichten“ | Read the list, refresh it, open an item |
| One item of the news | Read title, date and text; open the original in the browser, if there is a link |
| „Verein“ | Write a mail, call, open pages of the website, get the membership form (PDF) |
| „Einstellungen“ | Change what the first start has asked for; see the version of the app |

Every screen with news can also wait, be empty, fail, or show older news without a connection.

## What holds for every solution

Many people who use the app see little or nothing, or have difficulty with their hands, their concentration or their memory. Every solution works

- with TalkBack and VoiceOver, with switches, by voice, with a keyboard, and with the screen magnifier, which shows only a part of the screen;
- in windows from 320 dp or points wide, in portrait and landscape, on tablets, and while somebody changes the size of the window;
- up to the largest text size, without losing a word: 200 % on Android and about 310 % on iOS, by the setting of the device alone;
- in light and dark mode, with more contrast, with bold text and with less motion;
- for hands that tremble: targets have at least 48 dp on Android and 44 points on iOS, and the rules of the app ask for 56;
- without haste: messages stay until people have read them;
- the way people know it from other apps on their device: the association wants the guidelines of both systems respected (Material 3, Apple's Human Interface Guidelines).

## 1 Rows of a list

**Situation.** Lists lead to news, to screens of the app, to websites, to a mail address and a phone number. Some rows only inform. `docs/komponenten/navigation.md` proposes such lists for the pages of an area, on Android with rows of at least 48 dp, and batch 2c names them, but no page describes them yet.

**Content.**

- News: a title of 38 to 75 characters, with words of up to 34 („Behindertengleichstellungsgesetzes“), a date and a text of 270 to 600 characters. The newest come first. There are ten items today, and their number grows (feed of the association, read on 2026-12-23).
- Contact: „E-Mail“ with an address of 36 characters without a space, „Telefon“ with a number and the hours when somebody answers.
- Links to pages of the website and to a PDF.

**People can**

- tell which rows lead somewhere and which only inform;
- know before they tap whether they leave the app (D-066), and where to;
- skim the list, find the newest item, and tell title, date and text apart;
- read every word, at every text size;
- hit the row they mean;
- open a row with every way of operating a phone, and hear its words first and then what it does (WCAG 2.5.3, 4.1.2);
- come back to the row from which they left.

**To weigh.** On a phone 360 dp wide, 320 dp remain between the margins, in a window 320 dp wide 280. „Behindertengleichstellungsgesetzes“ takes 295 dp in running text (18 sp) and 316 dp in semibold.

**To settle.** How much of a news text a row shows; whether the titles are headings; whether settings stand in rows as well.

**Met on 2026-12-27** (D-116, item 3), section „Zeilen“ of the page. Four kinds of rows look different: one that opens a page of the app, one that leaves the app, one that starts a mail or a call, and one that only informs. A row of the news shows title and date and none of the text. Only the titles of groups are headings. Settings stand in rows, too, and each says what holds now.

## 2 Frame of an app

**Situation.** D-054 asks for the frames of apps, and batch 2c plans them. The app has the screens named above.

**People can**

- know where they are, on every screen, by seeing and by hearing, also right after the screen has changed;
- go back to where they were, with something they see and with the gesture, button or key of the system;
- reach the other areas from wherever they are, once the first start is over;
- leave the first start at any time, go back in it, and know how long it takes (a rule of the app: nobody has to go through it);
- read and use the content at the largest text size, also in a window only 360 dp high, as a phone in landscape has it;
- meet the same parts in the same order on every screen, also with a screen reader;
- reach everything: nothing is hidden behind the camera, the bars of the system or the keyboard, and no part of the app covers what has the focus (WCAG 2.4.11);
- understand a screen that waits, is empty or has failed, and see what they can do there.

**Met on 2026-12-27** (D-116), on the same page, with the interface of a `DbfScreen` for Compose and for SwiftUI: title, way back, „Stand“ with „Aktualisieren“, and the content, inside the navigation that the manual had already. The first start is one page, already set like the device, with one button that leads on. The page shows our app as drawings on Android. In a real app, with a screen reader and with people nobody has tried it yet.

## 3 Refreshing content

**Situation.** The news comes from the internet. The app keeps the last items, so that people can read them without a connection. Today it looks for news when it starts and when somebody refreshes. Pulling down is the usual gesture for this on phones, and the app keeps it.

**People can**

- refresh without pulling, too: with a single tap, with a keyboard, with switches or by voice (WCAG 2.1.1, 2.5.7), and find this way without instructions;
- know that the app is looking for news, that it has finished, also when there is nothing new, and that it has failed and what they can do then, by seeing and by hearing (WCAG 4.1.3);
- go on reading meanwhile: the content stays and does not jump;
- tell how old the news is when the app shows the items it has kept.

**To weigh.**

- WCAG 2.5.7 does not cover gestures that the platform brings and the author does not change (W3C, guidance for software). Whether pulling in an app is one of them is open. The need is there either way: some people cannot pull.
- On iOS the list shows the system's own indicator as long as the refresh lasts (`refreshable`), and other parts of a view can start the same refresh (`RefreshAction`). On Android the app can draw its own (`PullToRefreshBox`, parameter `indicator`).
- Apple asks apps to refresh by themselves as well: "Don't make people responsible for initiating every update."

**Settled in part** (D-104). While somebody pulls, both systems show their own indicator. Beside the gesture there is always a button „Aktualisieren“. Where it stands belongs to the frame of an app (No. 2).

**Met on 2026-12-27** (D-116, item 4). The button stands at the top of the list, beside „Stand“, which says when the app has last looked and, after a tap, whether something new has come. While somebody reads, the list never changes by itself.

## 4 An animated loading indicator

**Situation.** The first news loads while the screen is still empty. A refresh runs while people read (No. 3). Later, other parts of a screen will wait, on websites as well. The manual has a sign for this only inside a button: the ring of the logo, which turns for at most five seconds and then stands still (`docs/komponenten/button.md`, `docs/marke/motive.md`).

**People can**

- know that something is going on and what it is, also without seeing movement;
- get the same information when they have asked for less motion;
- tell waiting from failing, also when it takes much longer than five seconds: the app gives up only after 15 seconds without an answer;
- hear that it has begun and that it has ended, without interruptions in between (WCAG 4.1.3);
- see it on every surface, in light and dark mode and with more contrast, at 3 : 1 at least (WCAG 1.4.11).

**To weigh.** Two rules contradict each other here.

- Ours stops every movement after five seconds. WCAG 2.2.2 asks for a way to pause, stop or hide what moves longer than that beside other content. A loading animation "can be considered essential if interaction cannot occur during that phase for all users and if not indicating progress could confuse users or cause them to think that content was frozen or broken" (note 4). In this app people can reach the other areas while a screen waits.
- Apple advises against stopping: "Keep progress indicators moving so people know something is continuing to happen. People tend to associate a stationary indicator with a stalled process or a frozen app."

**Met** by the page „Progress“ (D-104). The ring of the logo turns for five seconds and then stands still, and in the same moment the sentence beside it says „Das dauert länger als sonst.“ So nothing moves for long beside a text, and nobody takes the ring for a page that hangs. After 15 seconds without an answer a Notice with „Erneut versuchen“ takes its place. The sentence is announced once at the start, once when it grows and once at the end. It stands on the page, on the calm band and in a dialog, at 3 : 1 at least in every mode, but not on the emphasis band or in an emphasis card, where its blue would hardly show.

## 5 Colors with more contrast

**Situation.** `docs/marke/farben.md` says that a version of the colors for people who have set more contrast is missing, and `research/color-contrast.md` (section 2.6) asks for one for every set of color tokens. The app offers „Hoher Kontrast“ in its own settings today, in light and dark mode.

The association decided on 2026-12-23 that the design system adds this version. Without it the app would lose this choice with the new design, and the setting of the device changes only a few lines and marks so far.

**People can**

- get these colors through the setting of their device, on both systems;
- choose them in the app itself: Android has the setting only since version 14, and the library runs from Android 8 on;
- combine them with light and with dark mode;
- still tell apart what is a control, what is selected and what has failed.

**What the app needs from the tokens.** The values in the outputs for Compose and SwiftUI, in a form that an app can switch on itself and not only the system.

**To weigh.** More contrast is not better for everybody: `research/color-contrast.md` advises against white on pure black (section 2.4), above all for long texts (section 3.3). Android has three levels of contrast, iOS has one switch.

**Met on 2026-12-23** (D-088). Light and dark mode each have a second set of colors. The outputs for Compose and SwiftUI hold them as `LightRolesMoreContrast` and `DarkRolesMoreContrast`, so an app can switch them on itself; its choice only adds to the setting of the device (proposed). Text does not turn white on black in dark mode, and what is quiet otherwise, such as lines, moves furthest. A picture and the most important values stand in `docs/marke/farben.md`, section „Mehr Kontrast“, how an app takes them in `docs/digital/tokens.md`. The colors that a picture showed are decided since the same day; the others are proposals.

What the libraries for apps have to take over from it (proposed, D-088 and D-078, item 15):

- `textDisabled` and `borderDisabled` color what is not available. In the usual sets they equal `textMuted` and `border`; with more contrast they stay quieter, or such a control would look available.
- `emphasisBorder` colors lines on the emphasis surface, instead of white at 35 %. `emphasisTextDisabled` colors the words of a button that is not available there; it has no fill.
- With more contrast the frame of a control under a pointer doubles, because its color at rest is almost that of a pointer.
- Hints of toggle buttons and segmented buttons, and the reason below a button that is not available, stand 8 dp or 8 pt below their row, in the color of hints. The sections for Compose and SwiftUI still say 16.

## 6 Long words in headings

**Situation.** On a phone 360 dp wide, 320 dp remain between the margins. At the size of a title there (level 1, 38 sp), „Behindertengleichstellungsgesetzes“ takes about 630 dp, „Barrierefreiheitsstärkungsgesetz“ about 570 and „Benachrichtigungen“ about 350. The first two stand in titles of the news today. So far such a word breaks between any two letters, without a hyphen. A size that keeps „Barrierefreiheitsstärkungsgesetz“ whole would be about 21 sp, hardly larger than running text (18 sp).

The association agreed to automatic hyphenation of headings in apps (recorded in D-017 on 2026-12-23). For all other text in apps D-017 („No automatic hyphenation on screen“) went on then; for websites it still holds.

**Known so far.** On Android, Compose hyphenates if the language of the text is German (`Hyphens.Auto`): „Barrierefreiheits-stärkungsgesetz“. The text itself stays as it is, so screen readers get the whole word (tried in a test environment, not on a phone). Without this setting, Android does not even end a line after a hyphen that is there: „E-Mail-Adresse“ and „Mecklenburg-Vorpommern“ break between any two letters where they do not fit (measured by the agent of the Android library, also in a test environment). On iOS, `Text` in SwiftUI does not hyphenate German by itself: at the largest text size, „Mitgliederversammlung“ broke into „Mitgliederversa“ and „mmlung“, without a hyphen (seen by the agent of the iOS library in the simulator, iPhone 17 with iOS 27.2). It takes another way there, and none has been tried yet. That agent offers to measure two of them once the exception to D-017 is recorded.

**Met on 2027-01-01** (D-017), section „Silbentrennung am Bildschirm“ of `docs/marke/typografie.md`. A word that is longer than its line gets a hyphen in every text of an app, and a word that fits into a line stays whole. So nobody has to decide which titles count as headings (cards, notices, rows), and nobody sets how short a part of a word may be, because iOS offers no such choice.

## 7 Settings for light and dark mode and for the text size

**Situation.** The app offers both on both systems and keeps them. `docs/marke/farben.md` says that iOS apps offer no choice between light and dark mode, and since 2026-12-23 that this app is the exception. The manual has nothing on a text size that an app sets itself.

The text size of the app adds to the one of the device (answer of the association, 2026-12-23): „Groß“ means larger than the device shows, not a fixed size. On Android the app works like this already. On iOS it still replaces the size of the device; that will change.

**People can**

- make the text larger in this app alone;
- see at once what a choice does;
- rely on the settings of their device: light or dark mode follows the device until they choose something else, and they can return to that; the text size of the device always stays the base.

**To settle.**

- How people choose the text size, and in which words.
- How the settings for light and dark mode (D-064), text size and more contrast (No. 5) belong together, and which of them the first start asks for.

**Known so far.** An app cannot store its text size in the system. iOS lets it only read the size; people can set one for a single app themselves, in the accessibility settings of the iPhone („Per-App Settings“). Android has no text size for a single app. So the app keeps this choice itself. iOS has twelve text sizes: at the largest one, an app that goes up in these steps cannot add anything, so the choice shows no effect there. On Android the sizes of device and app multiply. Up to 200 % in total, large headings grow much less than running text; beyond that, all sizes grow alike (measured by the agent of the Android library in a test environment). So headings can grow much more than the text from one step of the app to the next.

**Partly met on 2026-12-23** (D-089): the text size of an app adds to that of the device and never replaces it (`docs/marke/typografie.md`, section „Schriftgrößen am Bildschirm“). What stands under „To settle“ comes with the frames of apps (batch 2c).

**Met on 2026-12-27** (D-116, items 6 and 7), section „Einstellungen“ of the page „App auf dem Smartphone“. People choose among four sizes (decided by the association): that of the device and about 1.2, 1.4 and 1.6 times that, on iOS two, three or four of its text sizes more. Each choice is shown in its own size. Text size, light and dark mode and more contrast stand together on one page, „Darstellung“, and the first start asks for the same three.

## 8 Symbols for the three areas

The app has three areas: „Nachrichten“, „Verein“ (contact, membership, links to the website) and „Einstellungen“. Their symbols come from this design system.

**Met.** The association decided on the three drawings on 2026-12-23 (D-087).

## Sources

Read on 2026-12-23. The widths of words were measured the same day in Inter, with the sizes, weights and letter spacing of the tokens.

- W3C: [Understanding SC 2.5.7 Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements), [Understanding SC 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), [Guidance on Applying WCAG 2 to Non-Web Information and Communications Technologies](https://www.w3.org/TR/wcag2ict-22/) (2.5.7)
- Apple, Human Interface Guidelines: [Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) (both quotations), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) (text sizes)
- Apple, developer documentation: [`refreshable(action:)`](https://developer.apple.com/documentation/swiftui/view/refreshable(action:)), [`preferredContentSizeCategory`](https://developer.apple.com/documentation/uikit/uiapplication/preferredcontentsizecategory)
- Apple, iPhone User Guide: [Customize visual accessibility settings for specific apps](https://support.apple.com/guide/iphone/customize-per-app-visual-settings-iph1f48544ab/ios)
- Android Developers: [Pull to refresh](https://developer.android.com/develop/ui/compose/components/pull-to-refresh), [`UiModeManager`](https://developer.android.com/reference/android/app/UiModeManager)
