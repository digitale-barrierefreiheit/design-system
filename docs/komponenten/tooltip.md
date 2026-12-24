---
title: Tooltip
description: Ein Tooltip zeigt den Namen eines Symbols ohne Wort als kleines Schild. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Tooltip

<p class="lead">Ein Tooltip ist ein kleines Schild. Es zeigt den Namen eines Symbols, neben dem kein Wort steht. Es erscheint, wenn der Mauszeiger auf dem Symbol ruht oder der Fokus dort liegt.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern. Die meisten Regeln auf dieser Seite sind Vorschläge und tragen den Zusatz „(Vorschlag)“. Die Vorschläge stehen gesammelt in D&#8209;094. Die Beispiele sind noch Bilder, die man nicht bedienen kann.

<figure class="example"><div class="example-stage" inert><div class="actions"><button class="button-quiet" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span><a class="button-quiet" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div><figcaption class="example-caption">Der Zeiger ruht auf dem Drucker. Das Schild zeigt den Namen des Symbols: „Drucken“.</figcaption></figure>

Am Bildschirm kannst du einen Tooltip ganz oben auf dieser Seite ausprobieren, mit der Maus oder mit der Tastatur. Dort zeigt der [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus) so die Namen seiner drei Symbole, nur ohne die kurze Wartezeit.

## Wann verwenden

Jedes Bedienelement, das nur ein Symbol zeigt, bekommt einen Tooltip (Entscheidung D&#8209;048). Das sind wenige, denn fast alle Symbole brauchen ein Wort. Es sind:

- Buttons und Links mit einem Symbol, das ohne Wort stehen darf, etwa „Suchen“, „Drucken“ oder „Startseite“ (siehe [Symbole ohne Wort](/marke/symbole#symbole-ohne-wort))
- die Segmente im Umschalter für den hellen und dunklen Modus (Entscheidung D&#8209;075)

## Wann nicht verwenden

- Steht neben dem Symbol schon ein Wort, gibt es keinen Tooltip (Vorschlag). Er würde nur wiederholen, was man bereits liest.
- Eine Erklärung gehört nicht in einen Tooltip (Vorschlag). Was alle wissen müssen, steht im Text. Was nur einige wissen wollen, steht in einer [Disclosure](/komponenten/disclosure) oder in einem [Popover](/komponenten/popover).
- Ein abgekürztes oder abgeschnittenes Wort bekommt keinen Tooltip (Vorschlag). Schreib es aus und gib ihm Platz.
- Ist ein Button gerade nicht verfügbar, steht der Grund sichtbar unter ihm, nie in einem Tooltip (Vorschlag, siehe [Buttons, die nicht verfügbar sind](/komponenten/button#nicht-verfugbar)).
- Was man nicht anklicken kann, bekommt keinen Tooltip (Vorschlag), etwa ein Bild oder ein Wort im Text. Dort kommt der Fokus der Tastatur nie hin. Ohne Maus sieht den Tooltip dann niemand.

Ein Tooltip macht ein unklares Symbol nicht verständlich. Er ist leicht zu übersehen. Auf Websites erscheint er auf Touchscreens gar nicht und beim Steuern mit den Augen meistens auch nicht (siehe [Quellen](#quellen)). Schreib deshalb im Zweifel das Wort neben das Symbol.

## Anatomie

1. Bedienelement (<span lang="en">control</span>): der Button, der Link oder das Segment mit dem Symbol
2. Schild (<span lang="en">sign</span>): eine dunkle Fläche mit einem feinen Rahmen, unter dem Bedienelement (Vorschlag)
3. Name (<span lang="en">label</span>): dasselbe Wort, das auch Screenreader vorlesen (Entscheidung D&#8209;048)

Eine Spitze hat das Schild nicht (Vorschlag). Es steht so nah am Symbol, dass man sieht, wozu es gehört.

## Varianten

Es gibt nur eine Form (Vorschlag). In einem Tooltip steht nie ein Symbol, ein Link oder ein zweiter Satz (Vorschlag).

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Schrift | 18&#8239;px, so groß wie der Text der Seite (Vorschlag) |
| Abstand zwischen Rahmen und Name | 8&#8239;px an den Seiten, 4&#8239;px oben und unten (Vorschlag) |
| Rahmen | 1&#8239;px, mit geraden Ecken (Vorschlag) |
| Abstand zum Bedienelement | 8&#8239;px (Vorschlag), also 2&#8239;px zum Fokusrahmen |
| Abstand zum Rand des Fensters | mindestens 4&#8239;px (Vorschlag) |
| Breite | so breit wie der Name, höchstens etwa 36 Zeichen (Vorschlag) |

Das Schild wächst mit der Schrift. Ein langer Name bricht um, statt über das Fenster hinauszuragen.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Weder Zeiger noch Fokus | Das Schild ist nicht zu sehen. |
| Zeiger ruht auf dem Symbol | Das Schild erscheint nach 0,3&nbsp;Sekunden (Vorschlag). |
| Fokus mit der Tastatur | Das Schild erscheint sofort (Vorschlag). |
| Nach der Escape-Taste | Das Schild ist weg. Es kommt erst wieder, wenn Zeiger oder Fokus neu auf ein Symbol treffen. |

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Mit dem Zeiger</p><div class="actions"><button class="button-quiet" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span><a class="button-quiet" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div><div class="demo-column stack"><p class="example-side-title">Mit dem Fokus</p><div class="actions"><button class="button-quiet" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet demo-focus" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span></span><a class="button-quiet" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div></div></div><figcaption class="example-caption">Das Schild steht in beiden Fällen an derselben Stelle. Den Fokusrahmen berührt es nicht.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Das Schild ist im hellen und im dunklen Modus dunkel (Vorschlag). So hebt es sich von einer hellen Seite ab. Und wer den dunklen Modus gewählt hat, wird nicht geblendet.

In den Kontrastmodi von Windows nimmt das Schild die Farben des Kontrastmodus an. Dort zeigt allein der Rahmen, wo es endet.

Auf Papier gibt es keinen Tooltip (Vorschlag), denn dort zeigt niemand auf etwas.

## Verhalten

- Es ist immer nur ein Schild zu sehen (Vorschlag). Liegen Zeiger und Fokus auf verschiedenen Symbolen, zählt, was zuletzt bewegt wurde (Vorschlag).
- Ist ein Schild offen und der Zeiger wandert zum nächsten Symbol, wechselt der Name ohne Wartezeit (Vorschlag).
- Das Schild bleibt stehen, solange der Zeiger auf dem Symbol oder auf dem Schild ruht (Entscheidung D&#8209;048). Auch der Weg dazwischen zählt dazu. Das hilft allen, die den Bildschirm stark vergrößern und den Zeiger zum Lesen bewegen.
- Das Schild verschwindet nie nach einer bestimmten Zeit (Vorschlag).
- Die Escape-Taste schließt nur das Schild (Entscheidung D&#8209;048). Ein [Dialog](/komponenten/dialog), in dem es steht, bleibt offen.
- Ein Klick auf das Schild schließt es ebenfalls (Vorschlag), denn es kann ein anderes Symbol verdecken.
- Ändert sich der Name eines Symbols, ändert sich auch das Schild (Vorschlag), etwa wenn aus „Abspielen“ nach einem Klick „Pause“ wird.
- Ist unter dem Symbol kein Platz, erscheint das Schild darüber (Vorschlag).
- Klickt jemand mit der Maus auf das Symbol, zählt nur der Zeiger, nicht der Fokus (Vorschlag). Sonst bliebe das Schild stehen, obwohl der Zeiger längst woanders ist.
- Auf Touchscreens erscheint auf Websites kein Tooltip (Vorschlag). In Android-Apps erscheint er, wenn man den Finger lange auf dem Symbol hält.
- Browser, die das Schild nicht am Symbol platzieren können, zeigen keines (Vorschlag): Safari vor Version&nbsp;26 und Firefox vor Version&nbsp;147. Der Name für Screenreader bleibt.

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Name steht als versteckter Text im Bedienelement, mit der Klasse `.visually-hidden`. Screenreader lesen ihn vor, und Übersetzungsprogramme übersetzen ihn.
- Das Schild selbst ist für Screenreader unsichtbar (Entscheidung D&#8209;048), mit `aria-hidden="true"`. Sonst stünde der Name ein zweites Mal auf der Seite.
- Die Rolle `tooltip` und `aria-describedby` brauchst du deshalb nicht (Vorschlag). Die Rolle ändert kaum etwas an dem, was Screenreader sagen (siehe [Quellen](#quellen)).
- Ein `title`-Attribut kommt nicht dazu (Vorschlag). Der Browser würde sonst ein zweites Schild zeigen, das niemand mit der Tastatur erreicht.

### Zielgröße

Das Schild ist kein Ziel. Das Bedienelement misst wie überall mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Name: `gray-light` auf `neutral-900` | hell und dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rand des Schilds: `neutral-900` auf Weiß `neutral-0` | hell | 14,2&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rand des Schilds: Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus, 2.1.1 Tastatur, 2.4.11 Fokus nicht verdeckt (Minimum), 2.5.3 Beschriftung im Namen, 3.2.4 Konsistente Bezeichnung, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Der Tooltip zeigt genau den Namen des Bedienelements, kein Wort mehr und keines weniger (Entscheidung D&#8209;048).
- Der Name sagt, was passiert oder wohin es geht, nicht, was das Symbol zeigt: „Suchen“, nicht „Lupe“.
- Der Name hat ein bis drei Wörter und keinen Punkt am Ende (Vorschlag).
- Ein Tastenkürzel steht nicht im Tooltip, sondern in der Hilfe der Seite (Vorschlag). Dort finden es auch alle, die keinen Tooltip sehen.

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="actions"><button class="button-quiet" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span><a class="button-quiet" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="actions"><span class="demo-tooltip"><button class="button-quiet demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span>Drucken</button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span></div></div></div></div><figcaption class="example-caption">Bei „Nicht so“ steht das Wort schon da. Der Tooltip wiederholt es nur.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| „Einstellungen“ als Wort neben dem Zahnrad (Entscheidung D&#8209;048) | Ein Zahnrad allein, das erst sein Tooltip erklärt |
| Die Regel für ein Passwort als Hilfetext am Feld (Vorschlag) | Die Regel in einem Tooltip an einem „i“ |
| Das Schild bleibt, solange der Zeiger darauf ruht (Entscheidung D&#8209;048) | Das Schild verschwindet, während man es liest |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.tooltip` | Auf dem Schild: die dunkle Fläche unter dem Bedienelement. Das Skript legt das Schild an. |
| `popover="manual"` | Auf dem Schild: Es liegt über allem anderen, auch über einem offenen Dialog. |
| `.icon` und `.visually-hidden` | Im Bedienelement: das Symbol und direkt dahinter sein Name. Daran erkennt das Skript, welches Bedienelement einen Tooltip bekommt. |

In dein HTML schreibst du nur das Bedienelement:

```html
<button class="button-quiet" type="button">
  <span class="icon icon-print" aria-hidden="true"></span>
  <span class="visually-hidden">Drucken</span>
</button>
```

### Skript für Websites ohne Vue

Ein Schild genügt für die ganze Seite (Vorschlag). Dieses Skript legt es an, schreibt den passenden Namen hinein und zeigt es am richtigen Symbol. Das gilt auch für Bedienelemente, die erst später dazukommen.

```js
// Das eine Schild der Seite. Screenreader kennen den
// Namen schon, deshalb erfahren sie nichts davon.
const nameSign = document.createElement('span')
nameSign.className = 'tooltip'
nameSign.popover = 'manual'
nameSign.setAttribute('aria-hidden', 'true')

// Das Element, dessen Name zu sehen ist, das unter dem
// Zeiger und das mit dem Fokus
let namedSymbol = null
let pointedSymbol = null
let focusedSymbol = null
let focusCounts = false
const closedSymbols = new Set()
let nameTimer = 0

// Findet ein Element, das nur ein Symbol zeigt: Hinter
// dem Symbol steht sein Name als versteckter Text, und
// sonst steht dort nichts.
function findSymbol(element) {
  const control = element?.closest?.('a, button, label')
  const hidden = control?.querySelector(
    '.icon + .visually-hidden',
  )
  const name = hidden?.textContent.trim()
  const hasOnlyName = control?.textContent.trim() === name
  return name && hasOnlyName ? control : null
}

// Ändert sich die Seite, während das Schild offen ist, kann
// das Symbol weg sein oder anders heißen
const nameObserver = new MutationObserver(() => {
  const symbol = findSymbol(namedSymbol)
  if (!symbol?.getClientRects().length) return showName(null)
  const name = symbol.textContent.trim()
  if (nameSign.textContent !== name)
    nameSign.textContent = name
})

function showName(symbol) {
  nameObserver.disconnect()
  if (namedSymbol) nameSign.hidePopover()
  namedSymbol = symbol
  if (!symbol) return
  nameSign.textContent = symbol.textContent.trim()
  // Ist ein Dialog offen, erreicht der Zeiger nur, was in
  // ihm steht
  const layer = symbol.closest('dialog, [popover]')
  const parent = layer ?? document.body
  parent.append(nameSign)
  nameSign.showPopover({ source: symbol })
  nameObserver.observe(document, {
    attributes: true,
    characterData: true,
    childList: true,
    subtree: true,
  })
}

// Nach einer Taste zählt der Fokus zuerst, sonst der
// Zeiger
function updateName(delay = 0) {
  const symbols = [pointedSymbol, focusedSymbol]
  if (focusCounts) symbols.reverse()
  const isModal = document.querySelector('dialog:modal')
  const next = symbols.find(
    (symbol) =>
      symbol?.isConnected &&
      !closedSymbols.has(symbol) &&
      (!isModal || symbol.closest('dialog:modal')),
  )
  clearTimeout(nameTimer)
  if ((next ?? null) === namedSymbol) return
  nameTimer = setTimeout(showName, delay, next ?? null)
}

// Kommt der Zeiger nur vorbei, erscheint kein Name. Auf
// dem Schild selbst darf er ruhen.
function followPointer({ target, pointerType }) {
  const isOnSign = target === nameSign
  let symbol = isOnSign ? namedSymbol : findSymbol(target)
  if (pointerType === 'touch') symbol = null
  if (symbol === pointedSymbol && !focusCounts) return
  if (symbol !== pointedSymbol && !isOnSign)
    closedSymbols.delete(symbol)
  pointedSymbol = symbol
  focusCounts = false
  updateName(namedSymbol && symbol ? 0 : 300)
}

document.addEventListener('pointerover', followPointer)
document.addEventListener('pointermove', followPointer)
document.documentElement.addEventListener(
  'pointerleave',
  followPointer,
)

document.addEventListener('focusin', ({ target }) => {
  const byKey = target.matches(':focus-visible')
  focusedSymbol = byKey ? findSymbol(target) : null
  focusCounts = focusedSymbol !== null
  closedSymbols.delete(focusedSymbol)
  updateName()
})
document.addEventListener('focusout', () => {
  focusedSymbol = null
  updateName()
})

function closeName() {
  closedSymbols.add(pointedSymbol).add(focusedSymbol)
  updateName()
}

// Das Schild kann ein anderes Bedienelement verdecken. Ein
// Klick auf das Schild schließt es deshalb.
document.addEventListener('pointerdown', ({ target }) => {
  if (target === nameSign) closeName()
})

// Die Escape-Taste schließt nur das Schild, nicht den
// Dialog, in dem es steht
document.addEventListener(
  'keydown',
  (event) => {
    const isShown = nameSign.getClientRects().length > 0
    if (event.key !== 'Escape' || !isShown) return
    event.preventDefault()
    event.stopPropagation()
    closeName()
  },
  true,
)
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue und Jetpack Compose beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

Eine eigene Komponente gibt es nicht (Vorschlag). Komponenten, die nur ein Symbol zeigen, bringen den Tooltip mit:

- der [`DbfIconButton`](/komponenten/button#dbficonbutton)
- der `DbfToggleButton` und das `DbfSegment` mit `hide-label`

Für einen eigenen Link nur mit Symbol, etwa zur Startseite, rufst du in deiner App einmal die Funktion `useTooltips()` auf (Vorschlag). Danach zeigt jedes Bedienelement nur mit Symbol seinen Namen:

```vue
<script setup lang="ts">
import { useTooltips } from '@digitale-barrierefreiheit/vue'

useTooltips()
</script>
```

## Schnittstelle: Jetpack Compose

Auch hier gibt es keine eigene Komponente (Vorschlag). `DbfIconButton`, `DbfToggleButton` und die Segmente mit `hideLabel = true` bringen den Tooltip mit:

```kotlin
DbfIconButton(
    symbol = DbfIconButtonSymbol.Print,
    label = "Drucken",
    onClick = { viewModel.print() },
)
```

- Grundlage ist `TooltipBox` mit einem `PlainTooltip` aus Material&nbsp;3 in unseren Farben (Vorschlag).
- Der Tooltip erscheint, wenn man den Finger lange auf dem Symbol hält, mit einer Maus und mit dem Fokus einer Tastatur.
- Der Tooltip steht über dem Symbol (Vorschlag). Darunter würde ihn der Finger verdecken.
- Der Tooltip bleibt stehen, bis man woanders hintippt (Vorschlag), mit `rememberTooltipState(isPersistent = true)`. Sonst verschwindet er nach einem langen Druck schon nach 1,5&nbsp;Sekunden.
- Der Tooltip übernimmt die Schriftgröße, die eine App selbst anbietet (Vorschlag, siehe [Android-Apps](/digital/android)).

## Schnittstelle: SwiftUI

Auf iPhone und iPad gibt es keinen Tooltip. Ein Symbol ohne Wort muss dort also ohne ihn verständlich sein.

- Auf dem Mac und auf der <span lang="en">Apple Vision Pro</span> zeigt `.help(label)` den Namen als Schild des Systems.
- `.help` macht den Namen auch zum Hinweis für VoiceOver. Ein leerer Hinweis dahinter soll verhindern, dass VoiceOver den Namen zweimal vorliest (Vorschlag): `.accessibilityHint("")`. Auf einem Gerät ist das noch zu prüfen.
- `DbfIconButton` und die Komponenten mit `isLabelHidden: true` bringen beides mit (Vorschlag).

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-calm` | Fläche, immer mit dem Wert des dunklen Modus |
| `--dbf-color-role-text` | Name, immer mit dem Wert des dunklen Modus |
| `--dbf-color-role-border-control`, `--dbf-border-hairline` | Farbe und Stärke des Rahmens |
| `--dbf-focus-halo` | Teil des Abstands zum Bedienelement, damit der Fokusrahmen frei bleibt |
| `--dbf-text-measure-label` | Größte Breite, 18&#8239;em |

## Verwandte Komponenten

- [Popover](/komponenten/popover){lang=en} – eine Erklärung, die sich mit einem Klick öffnet
- [Callout](/komponenten/callout){lang=en} – eine Sprechblase, die auf eine neue Funktion hinweist
- [Button](/komponenten/button) – auch Buttons nur mit Symbol
- [Segmented Button](/komponenten/segmented-button){lang=en} – mit Segmenten, die nur Symbole zeigen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2026): [Understanding SC 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html){lang=en} – schließen, darauf zeigen, stehen lassen: was die WCAG verlangen.
- Higley (2019): [Tooltips in the time of WCAG 2.1](https://sarahmhigley.com/writing/tooltips-in-wcag-21/){lang=en} – für Symbole ohne Wort geeignet; mit dem Finger und beim Steuern mit den Augen nicht erreichbar; die Rolle <code>tooltip</code> ändert wenig.
- Kendrick (2019): [Tooltip Guidelines](https://www.nngroup.com/articles/tooltip-guidelines/){lang=en}. <span lang="en">Nielsen Norman Group</span> – Tooltips sind schwer zu entdecken.
- Archibald (2026): [Fixing my tooltip accessibility mistake](https://jakearchibald.com/2026/my-tooltip-a11y-mistake/){lang=en} – warum der Name zweimal zu hören ist, wenn der Tooltip zusätzlich als Beschreibung dient.
- Google (2026): [Tooltips](https://m3.material.io/components/tooltips/guidelines){lang=en}. <span lang="en">Material Design 3</span> – am besten für Bedienelemente ohne Text.
- Apple (2026): [Offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help){lang=en}. <span lang="en">Human Interface Guidelines</span> – im Tooltip möglichst nicht den Namen des Bedienelements wiederholen. Wir folgen hier Google.
