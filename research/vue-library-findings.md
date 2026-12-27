# Findings of the library for Vue and Nuxt

Those who build the library of Vue and Nuxt components (`../incl-vue`, D-083) turn the pages of this design system into components. What they find in pages and CSS on the way stands here, as the association asked on 2026-12-23. Each entry says what was found, how to see it, and what they recommend. They have changed neither pages nor CSS.

| No. | Found | Where | Recommended |
| --- | --- | --- | --- |
| 1 | `DbfNotice` cannot know that an action came before it | `docs/komponenten/notice.md` | An opening notice comes into view by itself, with a prop for the exception. **Decided** (yes) |
| 2 | The last entries of a long column lie below the window when a page opens | `navigation-beside` in `packages/css/reference.css` | The utility adds the room at the end |
| 3 | Firefox cuts off an entry with the focus at the edge of such a column | `docs/komponenten/navigation.md` | One more point for the scripts on the page |
| 4 | The hint of a toggle button stands between the buttons of its row | `docs/komponenten/toggle-button.md`, `.actions` | One rule in the CSS |
| 5 | The hint of a segmented button in a form touches it | `docs/komponenten/segmented-button.md`, `.field-group` | One rule in the CSS |
| 6 | The sample of `DbfCardList` does not declare its slot | `docs/komponenten/card.md` | One line in the sample and one row in the table |
| 7 | The printed script leaves a notice out of view once the focus has gone back to a field | `docs/komponenten/notice.md` | A function in the script that gives the focus back |
| 8 | A click on an entry that is cut off at the edge of a long column gets lost | `docs/komponenten/navigation.md` | The rule of No. 3 only for `:focus-visible` |
| 9 | Firefox tells screen readers of the next notice before it tells them of the focus | `docs/komponenten/notice.md` | Two frames between the two, after a trial with a screen reader |

Everything was measured on 2026-12-23 in the engines of Chrome, Firefox and Safari, with the test app of the library (`../incl-vue/tests/app`, its pages `/guide` and `/settings`). Nothing was tried on devices or with screen readers. No. 7 to 9 were added at noon of the same day; each of them says what it was measured with.

When an entry is settled, name the page or the decision in its section. New findings follow at the end, with their date.

## What the library has done

- **The components of D-084 are on GitHub since 2026-12-23:** `DbfDisclosure`, `DbfAccordion`, `DbfNavigation` with `DbfNavigationList`, `DbfNavigationGroup`, `DbfNavigationLink` and `DbfSkipLink`, and `DbfBreadcrumbs`. The examples on the page of the Accordion can become components now, and `docs/.vitepress/theme/accordion-titles.ts` can go. *Both done on 2026-12-23, and the first example of the Navigation is a component too.*
- **Three of the four points that D-083 names for the library are done.** What people choose before the scripts have arrived stays, also after „Zurück“. A label of plain text has no `<span>` any more. The package exports `goToField()`, so the path to `src/notices/field-navigation.ts` in `docs/.vitepress/vue-library.ts` can go (*done on 2026-12-23*). The fourth point is No. 1.
- **Everything that the pages ask for in the next section is done** (commit 446843c, on GitHub since noon of 2026-12-23), also the `:key` on the title of a notice. The form on the page of the Error Summary no longer needs calls of its own: tried in a copy of the manual, in which the checks of this form pass without them in all three engines. The manual at 6656431 passes its own browser tests with this library.

## What the pages ask of the library since then

Written on 2026-12-23 by the agent that builds the design system; all of it is proposed.

- **`DbfNotice` comes into view by itself** and takes `unprompted` (No. 1, at its end). Until it does, the test of its interface fails, and the form on the page of the Error Summary keeps its own calls.
- **`headingLevel` of `DbfAccordion` takes 2 to 6,** because an accordion can stand below an `<h5>` too. Until its type follows, the test of its interface fails; with No. 6 these are two of your 509.
- **`DbfNavigation` measures `--dbf-list-room`** (No. 2) and shows an entry with the focus as a whole (No. 3).
- **The reason of a `DbfButton` looks like a hint inside `.actions`:** 8 px below the whole row, in the color of hints (D-078, item 16). Nothing has to change for that, because the component puts the paragraph right beside its button. Elsewhere the paragraph keeps the look of a text, so a single button with a reason belongs in `.actions` too.
- **`DbfTabs`, `DbfTab` and `DbfPagination`** (D-090): both pages are new, and their examples are pictures in inert stages until the components are there. What the script of the Tabs had to learn:
  - `hidden="until-found"` is written as an attribute (`:hidden.attr`). A browser that does not know the value turns the property into `hidden=""`, and Tailwind then hides the section on paper too.
  - `data-has-script` on `.tabs` tells the CSS that a script is at work.
  - The first section comes from `location.hash`, never from `:target`: the engine of Safari often knows it only after the script has run.
  - Where the names turn into links and back, the text that somebody reads keeps its place – inside a section, right below the Tabs and in a dialog –, and so does the focus.
  - What somebody has chosen counts until they have gone back up past the Tabs, not for ever.
  - `tests/e2e/tabs.ts` holds all these cases for the script that the page prints.

Since 2026-12-27 (D-111, D-112; the pages of the Navigation and of the Disclosure say all of it):

- **A held Enter key counts once** on every title that unfolds something: `DbfDisclosure`, `DbfAccordion`, `DbfTree`, the menu of `DbfNavigation` and `DbfNavigationGroup`. Browsers open and close a `<summary>` with every repetition of the key, and up to 2.2 times the area flashes that WCAG allows (2.3.1). The space bar needs nothing.
- **`DbfNavigation` in a column beside the text:** it starts where people see the whole group of the current page, holds the title of a group under the pointer that clicks it, also near the end of a page, where the footer pushes the column up, and lets a double click on a link count once after a page change without a reload. Its box takes `tabindex="-1"` while it stands beside the text, because Firefox stops at every box that scrolls.
- **What people open before the scripts arrive stays so.** A trial with groups in the list of the manual set them back, because Vue writes a bound `open` anew when it takes over the page of the server. Nothing to do in the library: `UnfoldingArea` guards against that already.
- **`DbfNavigation` in a menu:** after such a change only the group of the new page is open. Beside the text open groups stay open. „Zurück“ shows the groups as people had left them; the notes about a page that somebody has left hold only the menu so far.
- **A script that switches `overflow-anchor` off for one change scrolls by one pixel and back before.** The engine of Safari asks for that property only while it chooses what to hold, and goes on holding what it has chosen before until something scrolls (D-111, item 5; `research/data-components.md`). This holds for a menu above the text and, since D-099, for the message of a Data Table: `setChoiceError()` on its page has the two new lines. Without them the first press on an action above the rows pushes the buttons up by the height of the message, in Safari alone. A test finds that only on a page that no pointer has reached yet (`checkTopFirstPress()` in `tests/e2e/data-table-top.ts`).
- **Links and groups in one list:** each `DbfNavigationGroup` stands in an `<li>` of its own then.
- **`.word-joint`** in the name of a link, a button or a heading. A component that takes its name as a text could accept a soft hyphen in it and render this element in its place.

## 1 `DbfNotice` cannot know that an action came before it

**Found.** After an action of the reader the page scrolls, first to the button or field, then to the notice. For a notice that appears by itself it does not (proposed, D-081). The component cannot tell the two apart, so it scrolls only inside a `DbfSwitch`. Everywhere else the app has to write the calls itself, as the form on the page of the Error Summary does. Where somebody forgets them, people on a phone do not see that something has failed.

**Recommended.**

1. A notice that opens while people use the page comes into view by itself, as soon as `v-model:open` becomes `true`. This is the usual case, and the app does nothing for it.
2. A notice that appears by itself, such as after a lost connection, says so with a prop that is off by default, for example `unprompted`. The page then stays where it is.
3. The component finds the button or field itself: the field with the focus, else the button that people have pressed last. It notes that button at the click, because Safari gives it no focus.
4. An app closes a notice when people send again, and opens it once more if that fails too. Screen readers need this as well: they read a status region again only when something in it changes. It would replace the rule for a notice that is still there at the next attempt.

The special case inside `DbfSwitch` and the calls in the form of the manual would then go.

**Weighed.** A prop with the event or the button says it more exactly. But every app would have to pass it on, and nothing shows that one has forgotten it. To forget `unprompted` does less harm: the page scrolls to the field in which somebody types first, and shows both where the window is high enough.

**To decide.** Whether an opening notice comes into view by itself, and the name of the prop.

**Asked of the association on 2026-12-23** as you recommend it (D-081, the last paragraph), with one addition: a notice with `unprompted` that is still there when people send the form closes then and opens again without it, because now an action came before it. The a11y-auditor supports it and names conditions, above all that only the answer to the last action comes into view; they stand in D-081 as well. The page of the Notice stays as it is until the answer.

**Answered on the same day: yes,** for all websites and apps; a notice that appears on its own never moves the page. The page of the Notice names the prop and the conditions next; the component follows it, and then the calls in the form of the manual go.

**Settled on the page since 2026-12-23** (`docs/komponenten/notice.md`, sections „Zur Notice scrollen“ and „Der nächste Versuch“, and the interface; the reasons stand in D-081). What the component needs:

- `unprompted`, `false` by default, and no scrolling for a notice that is open when the page loads.
- The rules of the script that the page prints, also in `DbfSwitch`, in place of the call in `src/notices/notice-reveal.ts`: which clicks count, what makes it forget them, first the button or field and then the notice, and the beginning of a notice higher than the window. The test `tests/e2e/notice-into-view.ts` holds all the cases, with one fault for each condition tried against it.
- When the notice closes after somebody has pressed a button in it, the focus goes back to what people used before the notice, if that is still there and available.
- A warning while an app is being developed, when a notice opens without `live`.
- In the engine of Safari on Linux a title whose words alone changed raised no event for screen readers; a new element did. It may be worth a `:key` on the title. Not tried in Safari itself.

## 2 The last entries of a long column lie below the window

**Found.** „Der aktuelle Eintrag ist zu sehen, wenn die Seite lädt (Vorschlag)“ does not hold for the last entries of a column with `navigation-beside`. At the top of a page the column begins below the header and reaches below the window, and what stands at its end cannot scroll any higher. On the page `/guide/bilder`, in a window 640 px high, the current entry lies at 640 to 684 px, in all three engines.

The manual solves this for its own navigation: `Layout.vue` measures the missing room (`--dbf-list-room`), and `manual.css` adds it below the last list. The utility uses the property only for the cover at its lower edge. The library has no CSS of its own, so its component cannot add the room.

**Recommended.** The utility adds the room itself, in the place of the lower half of `py-2`, and the rule in `manual.css` goes:

```css
padding-block-end: calc(var(--spacing) * 2 + var(--dbf-list-room, 0px));
```

The component then measures and sets the property, as `Layout.vue` does. Tried with 68 px of room: the entry stands at 572 to 616 px in all three engines, and the line at the lower edge still disappears at the end of the list (seen in Chrome's engine).

**Settled on 2026-12-23** (D-084, proposed): `navigation-beside` adds the room as you recommend, and the rule in `manual.css` is gone. What the script measures and sets stands on the page of the Navigation, section „Spalte, die stehen bleibt“. A test opens the page of the last chapter in all three engines.

## 3 Firefox cuts off an entry at the edge of a long column

**Found.** The page says of the same column: „Der Balken und der Fokusrahmen sind ganz zu sehen.“ In Firefox this fails at the upper and the lower edge, because Firefox scrolls only to what is completely out of sight. With all groups of `/guide` open, at six heights of the window from 600 to 650 px, the Tab key always left one entry cut off, by 2 to 14 of its 44 px and with the frame on that side. The other two engines show every entry as a whole.

The manual answers this with `showWholeEntry()` in `Layout.vue`. No page asks for it, so the component does not do it.

**Recommended.** One more point in the list of what the scripts of the navigation do: an entry that gets the focus is completely visible, with `scrollIntoView({ block: 'nearest' })`. Tried with the script of the manual at the same six heights: no entry was cut off. The component takes it over as soon as the page says so.

**Settled on 2026-12-23** (D-084, proposed): the page of the Navigation says so in the sections „Verhalten“ and „Spalte, die stehen bleibt“ and in the list of what the components do.

## 4 The hint of a toggle button stands between the buttons of its row

**Found.** The page says of `hint`: „Er steht darunter“. In a row (`.actions`) the paragraph is one more item of the row. It stands beside its toggle button, and the next button follows right after it, so nobody sees to which of the two it belongs. The examples of the page avoid this with `hintId` and a sentence below the row.

**Recommended.** The row moves such hints below all of its buttons, each to a line of its own:

```css
.actions > .toggle-button + p {
  order: 1;
  flex-basis: 100%;
}
```

Tried with two hints in all three engines: the buttons stay side by side, and the hints follow in their order. In the HTML each one still comes right after its toggle button, for screen readers. Its words then have to name what is not available, as in „Untertitel gibt es zu diesem Video nicht.“

**Settled on 2026-12-23** (D-078, item 15, proposed): the row moves every paragraph that follows a toggle button, not only the one right behind it (`.actions > .toggle-button ~ p`). So a hint for several buttons may stand at the end of the row too. All of them stand 8 px below the row, in the color of hints, so that they read as a remark on it and not as its next item; in a row narrower than 10 rem, where every button has a line of its own, right below their button. The hints keep the reading measure and hold no link. The page of the Toggle Button says it in the section „Nicht verfügbar“, where the first example has a `hint` now.

## 5 The hint of a segmented button in a form touches it

**Found.** In a form (`.field-group`), the hint that says why a segment is not available begins right at the lower edge of the segmented button, 0 px below it. The page gives 8 px between the other parts of such a group and names no distance for this one.

**Recommended.** The same 8 px:

```css
.field-group > .segmented-button + [role='status']:not(:empty) {
  @apply mt-2;
}
```

Tried in all three engines.

**Settled on 2026-12-23** (D-078, item 16, proposed): 8 px, as you recommend, and in the color of hints, also outside a form. The rule stands in `packages/css/components/toggle-button.css` and also holds for a paragraph after a segment that is not available. The distance stands on the page of the Segmented Button, section „Größen und Abstände“.

## 6 The sample of `DbfCardList` does not declare its slot

**Found.** The text says that two to six `DbfCard` stand in the slot of `DbfCardList`, and every example does it. But the sample declares only the slots of `DbfCard`, and the table has no row for the slot of the list.

**Recommended.** `defineSlots<{ default(): any }>()` in the sample of `DbfCardList`, and a row for it in the table. The library has the slot; until then its test of the interfaces carries an exception (`UNDECLARED` in `../incl-vue/src/__tests__/contract.spec.ts`).

**Settled on 2026-12-23** on the page of the Card. The exception has to go now: with the changed page that test fails.

## 7 The printed script leaves a notice out of view once the focus has gone back to a field

**Found** (2026-12-23). When people try again with the button in a notice and it works, the focus goes back to what they used before, and then the next notice appears („Der nächste Versuch“). If they had sent the form with the Enter key, that is a field. `scrollToNotice()` then does nothing: the field is neither `focused` nor `pressed`, so `isNew` takes it for one that they have gone on to. The next notice stays out of view, in all three engines. After a button it comes into view. Measured with the script as the page prints it, in a window of 360 × 300 px.

**Recommended.** The script also gives the focus back, and remembers where it has gone:

```js
// Gibt den Fokus zurück, bevor die Notice verschwindet
function returnFocus(control) {
  control.focus({ preventScroll: true })
  if (pressed) pressed = focused = control
}
```

Tried in all three engines, after a button and after a field: the next notice is in view, together with what has the focus again. If people have scrolled or typed in the meantime, `pressed` is empty and the page stays where it is.

The page also leaves open what happens when people have moved the focus out of the notice while they wait. The component then leaves it where it is, and gives it back only if it is still in the notice, or nowhere because Safari gives a clicked button no focus. One sentence about this would help websites without Vue.

**Settled on 2026-12-23** on the page of the Notice (D-081), with `returnFocus(notice)`. The function remembers by itself what people used last outside of a notice, so nobody has to pass the button or field on, and it leaves the focus where people have moved it. The component does the same already; nothing has to change there.

## 8 A click on an entry that is cut off at the edge of a long column gets lost

**Found** (2026-12-23). Since No. 3 is settled, the page asks for `scrollIntoView({ block: 'nearest' })` whenever an entry gets the focus. A mouse gives an entry the focus as soon as its button goes down. The entry then moves away from the pointer before the button comes up, and the click reaches no link. Measured on the page `/guide` of the test app in a window 500 px high, with a script that does what the page says: with 4 to 40 of the 44 px of an entry in view at the lower edge, and 20 to 40 px at the upper edge, every click was lost in all three engines.

`Layout.vue` avoids this, because it scrolls only to an entry with `:focus-visible`. With this condition every click reached its link. The page does not mention it, so whoever writes the script from its words builds the fault.

**Recommended.** The condition in the rule in „Spalte, die stehen bleibt“, such as: „Bekommt ein Eintrag mit der Tastatur den Fokus (`:focus-visible`), ruft das Skript für diesen Eintrag `scrollIntoView({ block: 'nearest' })` auf.“ The component does it this way already.

**Settled on 2026-12-23** on the page of the Navigation, with the condition and its reason (D-084). A test clicks entries that an edge cuts off, in all three engines.

## 9 Firefox tells screen readers of the next notice before it tells them of the focus

**Found** (2026-12-23). The page lets the focus go back first and the next notice appear after it: „So unterbricht der Fokus den Screenreader nicht beim Vorlesen.“ In Firefox this order gets lost when both happen at the same moment. It collects the changes of the page and reports the notice first, then the focus, whichever came first in the code. The focus can then still interrupt the reading, with `DbfNotice` as well as without Vue.

Recorded in Firefox 153 ESR, from the events that it passes on to assistive technology (`accessible-event`), four times each:

| Between the focus and the notice | What Firefox reports first |
| --- | --- |
| Nothing, or a microtask | The notice |
| One `requestAnimationFrame()` | The notice |
| Two `requestAnimationFrame()`, one inside the other | The focus |
| `setTimeout()` with 0 or 50 ms | The focus |

Chrome reports the focus first by itself, according to its source code (`browser_accessibility_manager.cc`; not measured). Safari was not looked at.

**Recommended.** First a trial with NVDA and Firefox that shows whether the focus really interrupts the reading. If it does, the page asks for two frames between the focus and the next notice, and the old notice stays until then. That is a thirtieth of a second, so people who look at the page see no difference. The component follows as soon as the page says so.

**To decide.** Whether to wait, after the trial.

**Open.** The trial needs somebody with NVDA; it stands in `ROADMAP.md`. Until then nothing waits, neither the script of the page nor the component (D-081).
