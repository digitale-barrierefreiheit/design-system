# Navigation, breadcrumbs and what unfolds: evidence for the components of batch 2b

Research digest, 22 and 23 December 2026. Scope: how people find their way through a website or an app, and how parts of a page fold and unfold. It is the basis of the pages `docs/komponenten/navigation.md`, `breadcrumbs.md`, `disclosure.md` and `accordion.md` and of the proposals in D-084. Evidence grades as in [ux-psychology.md](ux-psychology.md): **strong** (replicated or a normative standard), **moderate** (several studies or one large one, some limits), **weak** (a single small study, practitioner consensus or theory). All sources were read on that day; numbers and quotes were checked against their text word for word. What we measured ourselves says so.

---

## 1. Summary: the most important takeaways

1. **What is hidden is found less.** A navigation behind a menu button was used about half as often on computers as a visible one, and tasks took longer on both kinds of devices. Up to four links stay visible, also on phones.
2. **A mark that its designer finds obvious is often not noticed.** The current page needs more than one sign, and none of them may be color alone.
3. **The navigation of a section is visible, but quieter than that of the website.** Every further level costs room.
4. **Breadcrumbs show the place of a page in the website, not the way that somebody has come.** One path, only real pages, the current page last and without a link. They are of no use on a website with one or two levels.
5. **A caret is the best sign for something that unfolds in place.** Without a sign, people expect another page. Words and sign have to do the same, because people tap on both.
6. **What everybody needs is never folded away.** Not everybody notices an accordion or understands how it works.
7. **Closing the other sections of an accordion has a price.** The HTML standard, Google's guide for developers and the Nielsen Norman Group name the harm. We measured one more: the title that people have clicked can leave the window. The association chose one open section nevertheless, with several as a variant (2026-12-23, D-084). A script that holds the title in its place is our proposal.
8. **Native `<details>` carries all of this without a script,** if the CSS avoids a few traps, which are listed in section 5.

---

## 2. Showing or hiding the navigation

- **Hidden navigation is used less** (moderate). In a remote study with 179 people and six websites, people on computers used hidden navigation in 27 % of the cases, visible navigation in 48 % and a combination of both in 50 %; on smartphones hidden navigation in 57 % and the combination in 86 % ([Pernice & Budiu 2016](https://www.nngroup.com/articles/hamburger-menus/)). Discoverability of content fell by more than 20 %, people rated tasks 21 % more difficult than with visible navigation, and they were at least 39 % slower on computers and 15 % slower on smartphones. The authors' rule: "If your site has 4 or fewer top-level navigation links, display them as visible links."
  - *Limits:* one study by one firm, ten years old; people may be more used to the menu button today. The direction of the result fits everything else we know about hidden content, but the exact numbers are no laws.
- **A menu that pushes the page down hides nothing.** GOV.UK introduced a menu bar in November 2021 "that avoids obscuring content by shifting the page down" ([GOV.UK 2026](https://design-system.service.gov.uk/patterns/navigate-a-service/)). People who enlarge the screen keep one column to read, and the order of the page stays the order of the keyboard. The same page says: "Navigation is not a site map and does not need to list every part of your service."
- **A website navigation is no menu of a program.** The ARIA Authoring Practices show it as a list of links with disclosure buttons and advise against `role="menu"` there, because screen readers then expect the keys of a program ([W3C 2026](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)). In their example the Escape key closes an open part, which lies over the page there. We left that out, because our menu covers nothing: somebody who presses Escape for another reason would lose the place.
- **Names of landmarks** do not repeat the word "navigation": a landmark named "Site Navigation" is announced as "Site Navigation Navigation" ([W3C 2026](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)).
- **Submenus on hover or as dropdowns are out** (decided, D-028): they need a steady hand, cover the page and are hard to reach with speech input.

## 3. Knowing where you are

- **Location signals are too weak on most websites** (weak, but from many tests). "Many web designs use location indicators that are too subtle to communicate well", because designers know their website and visitors do not ([Farrell 2015](https://www.nngroup.com/articles/navigation-you-are-here/)). Hence two signs for the current entry: a bar and heavier words.
- **A line below the words** means "link" in this design system (D-066). That speaks for a bar above the words of the current entry, and the first build had it there. KERN, the design system of German public administration, puts its bar below (read in version 2.10.1), and so does our own website. The association chose the place below for a row (2026-12-23, D-084), because people know it better. The bar differs from an underline: it is 4 px thick instead of 1 px, lies 14 px below the line on which the letters stand and is 24 px wider than the words. In a column it stands at the start of the entry.
- **Local navigation** (weak, practitioner tests) is a valuable aid: "Local Navigation Should Be Visible, but Less Salient than the Global Navigation". In one test people overlooked the global one because the local one was stronger ([Laubheimer 2021](https://www.nngroup.com/articles/local-navigation/)). In a column every further level is indented more and takes room from the content; deep websites use breadcrumbs beside it. How many levels a column can hold, the article does not say: two is our choice.
- **Breadcrumbs** (weak, practitioner consensus) help people who arrive on a deep page from a search engine ([Laubheimer 2018](https://www.nngroup.com/articles/breadcrumbs/)):
  - They show the hierarchy, not the history of the visit, and one path, even if a page belongs to several sections.
  - Only steps with a page of their own.
  - The current page comes last and is no link. GOV.UK ends with the parent page instead and removed the current page from its guidance ([GOV.UK 2026](https://design-system.service.gov.uk/components/breadcrumbs/)); WCAG allows both ([G65](https://www.w3.org/WAI/WCAG22/Techniques/general/G65)). We show the current page: whoever arrives in the middle of a website then reads the whole path, and the association's website does the same.
  - They stand before `<main>`, so that the skip link passes them (GOV.UK).
  - Not needed on websites with one or two levels, nor for a sequence of steps.
  - On phones the Nielsen Norman Group advises against trails that wrap, and GOV.UK can show the first and the last step only. We let them wrap and say so on the page: a narrow window is also the window of somebody who has enlarged the screen, and for these people a link would be missing without a word.

## 4. What unfolds: Disclosure and Accordion

- **The sign** (moderate). In a study with 136 people on smartphones, a caret "most clearly indicated to users that it would open an accordion in place" ([Laubheimer & Budiu 2020](https://www.nngroup.com/articles/accordion-icons/)). It is the best sign, not a clear one: "None of the standard-icon rates were significantly different from 50%", so about as many people expected another page as not. Without a sign, significantly more expected one. With the caret, 29 % of the taps still fell on the words. A title whose words lead to a page while its sign unfolds something therefore surprises people: no split buttons.
  - *Limit:* every sign in that study stood at the end of the row. Nobody has tested the place right behind the last word. Our reason for it is another one: in a window enlarged several times the end of a wide row is out of sight. Google's guide gives the same advice: "Prefer keeping the marker directly next to the label text", because a marker far from it "falls outside the field of view of users with low vision or screen magnification" ([Google 2026](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/accordion)).
- **People avoid it or miss it** (moderate, tests by GOV.UK). "There is evidence that some users avoid clicking the link to show more details, as they think it will take them away from the page" ([GOV.UK Details 2026](https://design-system.service.gov.uk/components/details/)). Hence no underline on the title. "Not all users will notice them or understand how they work" ([GOV.UK Accordion 2026](https://design-system.service.gov.uk/components/accordion/)): an accordion only where there is evidence that it helps, never one inside another.
- **Good for questions that are independent of each other;** bad for long texts of which people need most ([Wang 2023](https://www.nngroup.com/articles/accordions-on-desktop/)).
- **One section open or several?**
  - *Several:* "Allow users to open or collapse multiple sections at a time" (Wang 2023). The HTML standard warns that a group in which only one element is open "can also frustrate users who have to open many items to find what they want", or who want to see several at once ([WHATWG 2026](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element)). Google's guide says "Avoid exclusive accordions" ([Google 2026](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/accordion)). In GOV.UK's accordion several sections can be open.
  - *One:* "I feel strongly that an accordion means only one in the set can be open at a time", otherwise it is only a group of disclosures ([Roselli 2023](https://adrianroselli.com/2023/08/progressively-enhanced-html-accordion.html)). That is a definition, not a finding about people. The page stays shorter.
  - *Measured by us* (2026-12-22, window of 400 × 700 px, a first section of 300 words open, a click on the third title): the clicked title jumped from 324 px below the upper edge of the window to 927 px above it in Chromium, 932 px in Firefox and 1,094 px in WebKit. The section that people have just opened starts out of sight. A script can hold the title in its place; plain HTML cannot. CSS cannot either: with `overflow-anchor` in four forms the title still jumped by 840 px in Chromium 160 and by 1,104 px in Firefox 162 and WebKit 27.2 (2026-12-23).
  - *Decided by the association* (2026-12-23, D-084): at most one section is open; several may be where the author of a page wants it. That the script belongs to the first is our proposal.
- **A button "open all"** exists at GOV.UK and is recommended by the Nielsen Norman Group. We left it out for now: on paper all sections print anyway, and the search of the browser opens closed ones by itself in the browsers that section 5 names. It can come back when an accordion grows longer than about ten sections.

## 5. HTML, browsers and screen readers

What `<details>` and `<summary>` can do, and where they fail:

| Fact | Browsers | Source |
| --- | --- | --- |
| CSS can show the content of a closed `<details>` (`::details-content`) | Chrome and Edge 131, Firefox 143, Safari 18.4 | MDN |
| Elements with one `name` close each other | Chrome and Edge 120, Firefox 130, Safari 17.2 | MDN |
| The search in the page opens a closed `<details>` | Chrome 97, Firefox 148, Safari 26.2 (partly) | MDN |
| A link or an address that leads into a closed `<details>` opens it | Chromium, Firefox, WebKit | measured on 2026-12-22 |

- **`display: inline-block` on `<summary>` silences VoiceOver** on the iPhone: it does not reliably say whether the element is open ([WebKit bug 230408](https://bugs.webkit.org/show_bug.cgi?id=230408), still open; the last report is of 25 October 2023, with iOS 17.1; GOV.UK took it out of its component for that reason). With `display: block`, VoiceOver says it since iOS 17.1, as the same report shows. Our titles stay `display: block`. Whether `flex` has the same effect is unknown.
- **`role="button"` on `<summary>`** took the state away in Safari on a Mac in 2022, and without the triangle of the browser VoiceOver, JAWS and NVDA did not always name it ([O'Hara 2022](https://www.scottohara.me/blog/2022/09/12/details-summary.html)). Newer reports exist only for VoiceOver (January 2026, next bullet).
- **Headings in a `<summary>`** (thin evidence): allowed by HTML. JAWS and TalkBack drop them; NVDA and Narrator name them, as reported in 2020, and VoiceOver on the Mac and the iPhone, as one person reported on 11 January 2026 ([Freedom Scientific 2018](https://github.com/FreedomScientific/standards-support/issues/105); [W3C 2021](https://github.com/w3c/html-aam/issues/345)). Google's guide therefore says "Do not put headings inside `summary`" and recommends a heading with a button and `aria-expanded` instead ([Google 2026](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/accordion)). We decided against that advice, and say so on the page: the heading helps with the other screen readers and takes nothing away in these two, while the button needs a script, does not print its area and stays closed for the search in the page unless more is built. Therefore every accordion has a heading of its own above it, and what people should find through the list of headings does not belong into one.
- **Programs that check a page,** such as axe, look for the attribute `open` and take everything else in a `<details>` for hidden, also when CSS shows it (read in the code of axe-core, 2026-12-22). For the scrolling chapter navigation of the manual axe even reported an error: a scrolling area without anything that can take the focus. Where CSS shows the entries, a script sets `open` too.
- **The engine of Safari tells screen readers that a row is closed** although CSS shows its entries: its accessibility data say `expanded=false` while the attribute `open` is missing (measured on 2026-12-22). The same script answers this.
- **What the script opens has to fold without it.** The first version closed the menu once the window had become narrow. Browsers lay the page out before that: for a moment the open list stood above the text, and where the padding around the text changes at the same width, they do not hold the place of the text. Whoever turned a tablet lost it by up to about 1,600 px (measured on 2026-12-23 in Chromium, Firefox and WebKit). So the script marks what it has opened (`data-has-room`), CSS hides it without waiting, and nothing around the text changes its padding, margin or width with the window: with both, Chromium and Firefox hold the place to the pixel. WebKit held no place in our test; whether Safari on an iPad does it by itself has not been checked.
- **The Tab key in Safari** reaches a `<summary>`, but links only with a setting (read in WebKit's source, `HTMLSummaryElement` and `HTMLAnchorElement`, and measured).
- **A symbol drawn with a mask behind words shows thin lines at its edges in WebKit,** depending on where it stands between two pixels: the painter clears what lies outside the mask of an inline box only when there is more than one mask layer (read in `InlineBoxPainter.cpp` and measured on 2026-12-22). A second, empty layer (`linear-gradient(transparent, transparent)`) removes them; `none` in its place makes the symbol vanish in Firefox.
- **A link opens a closed area only if its `id` stands on or inside the area.** On the `<summary>` or on the `<details>` it leads to a closed area (measured on 2026-12-22 in three engines).
- **Lists without bullets:** Safari drops them from the accessibility tree, but not inside a `<nav>` (read in WebKit's source on 2026-12-22, `determineListRoleWithCleanChildren`). A navigation needs no `role="list"`.
- **Closed in the HTML, opened by CSS:** the manual used to open its navigations in the HTML and closed them by script on phones. The page then jumped when the script arrived; WebKit lost the place of a link to a section by up to two windows. Closed in the HTML and opened by CSS where they have room, nothing moves.

## 6. Apps

- **Android** (Google's guidance): a bar for three to five destinations of equal importance, at the lower edge in a narrow window and as a rail at the side in a wide one; `NavigationSuiteScaffold` switches between them ([Google 2026](https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation)).
- **iOS** (Apple's guidance): the words in a tab bar do not grow with the text size: "buttons in a tab bar remain small to leave more room for the main app content"; a long press shows one large ([Apple 2026](https://developer.apple.com/documentation/swiftui/view/accessibilityshowslargecontentviewer())). "Avoid overflow tabs." Where there is no room, the last tab becomes "More" and "makes it harder for people to reach and notice content on tabs that are hidden" ([Apple 2026](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- **What unfolds** carries its sign at the end of the row on both systems, where people know it from every list.

## 7. What follows for the design system

| Finding | Rule (D-084, partly decided on 2026-12-23) |
| --- | --- |
| Hidden navigation is used less | Up to four sections always visible; more than four under „Menü“ in a narrow window only |
| Three lines without a word are a riddle to some | The word „Menü“ with the sign of a disclosure |
| Weak signals are missed | A bar and semibold words; the bar below the words in a row (decided), at their start in a column |
| Local navigation is quieter | Small text in a column where the header has a navigation too, two levels at most |
| People tap on words and sign | A title opens its group or is a link, never both |
| Breadcrumbs show the hierarchy | One path, real pages, current page last, no link; they wrap |
| Without a sign people expect another page | „Aufklappen“ right behind the last word, in an accordion at the end of the row as a variant (both decided); no underline |
| What is folded is missed | Never costs, deadlines, warnings, errors or questions of a form |
| Closing others moves the page | One section is open at a time (decided), and a script holds the clicked title in its place; the author may let several stay open (decided) |

## 8. Limits

- Nothing here was tested with people, with a real screen reader, with a magnifier or on a phone. What screen readers announce comes from the sources above and from the accessibility trees of three browser engines.
- The studies of the Nielsen Norman Group are the best numbers that we found. We know of no replication, and none of them reports on participants with disabilities.
- Open questions for tests with people: does everybody recognize the sign right behind the words as something to click? Do people take the bar below the current section for „you are here“ or for the underline of a link? Does the menu that pushes the page down confuse anybody who enlarges the screen?
