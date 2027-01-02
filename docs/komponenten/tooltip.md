---
title: Tooltip
description: Ein Tooltip zeigt den Namen eines Symbols ohne Wort als kleines Schild. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import ToolbarExample from '../.vitepress/theme/components/ToolbarExample.vue'
</script>

# Tooltip

<p class="lead">Ein Tooltip ist ein kleines Schild. Es zeigt den Namen eines Symbols, neben dem kein Wort steht. Es erscheint, wenn der Mauszeiger auf dem Symbol ruht oder der Fokus dort liegt.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div class="actions"><button class="button-quiet button-icon-only" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet button-icon-only demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span><a class="button-quiet button-icon-only" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div><figcaption class="example-caption">Der Zeiger ruht auf dem Drucker. Das Schild zeigt den Namen des Symbols: „Drucken“.</figcaption></figure>

Am Bildschirm kannst du einen Tooltip ganz oben auf dieser Seite ausprobieren, mit der Maus oder mit der Tastatur. Dort zeigen der [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus) und der Button für mehr Kontrast so die Namen ihrer Symbole. Auch die beiden Pfeile auf der Seite [Carousel](/komponenten/carousel) und das Auge auf der Seite [Password Field](/komponenten/password-field) haben einen Tooltip.

## Wann verwenden

Jedes Bedienelement, das nur ein Symbol zeigt, bekommt einen Tooltip. Das sind wenige, denn fast alle Symbole brauchen ein Wort. Es sind:

- Buttons und Links mit einem Symbol, das ohne Wort stehen darf, etwa „Suchen“, „Drucken“ oder „Startseite“ (siehe [Symbole ohne Wort](/marke/symbole#symbole-ohne-wort))
- die Buttons einer Toolbar, die nur Symbole zeigt (siehe [Nur Symbole in einer Toolbar](/komponenten/toolbar#nur-symbole))
- die beiden Pfeile in einem [Carousel](/komponenten/carousel)
- das Auge in einem [Password Field](/komponenten/password-field)
- die Bereiche in der Spalte einer App im Browser und der Button „Namen zeigen“ darüber, solange jemand [die Namen ausgeblendet hat](/komponenten/app-frame#nur-symbole)
- im Kopf einer Website oder einer App im Browser die Segmente des Umschalters für den hellen und dunklen Modus und der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast)

## Wann nicht verwenden

- Steht neben dem Symbol schon ein Wort, gibt es keinen Tooltip. Er würde nur wiederholen, was man bereits liest.
- Eine Erklärung gehört nicht in einen Tooltip. Was alle wissen müssen, steht im Text. Was nur einige wissen wollen, steht in einer [Disclosure](/komponenten/disclosure) oder in einem [Popover](/komponenten/popover).
- Ein abgekürztes oder abgeschnittenes Wort bekommt keinen Tooltip. Schreib es aus und gib ihm Platz.
- Ist ein Button gerade nicht verfügbar, steht der Grund sichtbar unter ihm, nie in einem Tooltip (siehe [Buttons, die nicht verfügbar sind](/komponenten/button#nicht-verfugbar)). In einer Toolbar steht der Grund in einem Popover (siehe [Nicht verfügbar in einer Toolbar](/komponenten/toolbar#nicht-verfügbar)).
- Was man nicht anklicken kann, bekommt keinen Tooltip, etwa ein Bild oder ein Wort im Text. Dort kommt der Fokus der Tastatur nie hin. Ohne Maus sieht den Tooltip dann niemand.

Ein Tooltip macht ein unklares Symbol nicht verständlich. Er ist leicht zu übersehen. Auf Websites erscheint er auf Touchscreens gar nicht und beim Steuern mit den Augen meistens auch nicht (siehe [Quellen](#quellen)). Schreib deshalb im Zweifel das Wort neben das Symbol.

## Anatomie

1. Bedienelement (<span lang="en">control</span>): der Button, der Link oder das Segment mit dem Symbol
2. Schild (<span lang="en">sign</span>): eine dunkle Fläche mit einem feinen Rahmen, unter dem Bedienelement, in der Spalte einer App im Browser und in einem Password Field daneben
3. Name (<span lang="en">label</span>): dasselbe Wort, das auch Screenreader vorlesen

Eine Spitze hat das Schild nicht. Es steht so nah am Symbol, dass man sieht, wozu es gehört.

## Varianten

Es gibt nur eine Form. In einem Tooltip steht nie ein Symbol, ein Link oder ein zweiter Satz.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Schrift | 18&#8239;px, so groß wie der Text der Seite |
| Abstand zwischen Rahmen und Name | 8&#8239;px an den Seiten, 4&#8239;px oben und unten |
| Rahmen | 1&#8239;px, mit geraden Ecken |
| Abstand zum Bedienelement | 8&#8239;px, also 2&#8239;px zum Fokusrahmen |
| Abstand zum Rand des Fensters | mindestens 4&#8239;px |
| Breite | so breit wie der Name, höchstens etwa 36 Zeichen |

Das Schild wächst mit der Schrift. Ein langer Name bricht um, statt über das Fenster hinauszuragen.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Weder Zeiger noch Fokus | Das Schild ist nicht zu sehen. |
| Zeiger ruht auf dem Symbol | Das Schild erscheint nach 0,3&nbsp;Sekunden. |
| Fokus mit der Tastatur | Das Schild erscheint sofort. |
| Nach der Escape-Taste | Das Schild ist weg. Es kommt erst wieder, wenn Zeiger oder Fokus neu auf ein Symbol treffen. |

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Mit dem Zeiger</p><div class="actions"><button class="button-quiet button-icon-only" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet button-icon-only demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span><a class="button-quiet button-icon-only" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div><div class="demo-column stack"><p class="example-side-title">Mit dem Fokus</p><div class="actions"><button class="button-quiet button-icon-only" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet button-icon-only demo-focus" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span></span><a class="button-quiet button-icon-only" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div></div></div><figcaption class="example-caption">Das Schild steht in beiden Fällen an derselben Stelle. Den Fokusrahmen berührt es nicht.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Das Schild ist im hellen und im dunklen Modus dunkel. So hebt es sich von einer hellen Seite ab. Und wer den dunklen Modus gewählt hat, wird nicht geblendet.

In den Kontrastmodi von Windows nimmt das Schild die Farben des Kontrastmodus an. Dort zeigt allein der Rahmen, wo es endet.

Auf Papier gibt es keinen Tooltip, denn dort zeigt niemand auf etwas.

## Verhalten

<p class="example-with-script">Hier kannst du Tooltips ausprobieren, mit der Maus oder mit der Tabulatortaste. Die Symbole wirken auf die Zeile „Apfelkuchen vom Blech“.</p>

<figure class="example example-with-script"><div class="example-stage"><ToolbarExample labels="symbols" /></div><figcaption class="example-caption">Drück die Escape-Taste, solange ein Schild zu sehen ist: Es verschwindet, und der Fokus bleibt auf dem Symbol.</figcaption></figure>

- Es ist immer nur ein Schild zu sehen. Liegen Zeiger und Fokus auf verschiedenen Symbolen, zählt, was zuletzt bewegt wurde.
- Ist ein Schild offen und der Zeiger wandert zum nächsten Symbol, wechselt der Name ohne Wartezeit.
- Das Schild bleibt stehen, solange der Zeiger auf dem Symbol oder auf dem Schild ruht. Auch der Weg dazwischen zählt dazu. Das hilft allen, die den Bildschirm stark vergrößern und den Zeiger zum Lesen bewegen.
- Liegt der Zeiger zufällig dort, wo sich ein Schild mit der Tastatur öffnet, hält er das Schild nicht fest. Es verschwindet, sobald der Fokus weiterzieht. Der Zeiger zählt erst, wenn ihn jemand bewegt.
- Das Schild verschwindet nie nach einer bestimmten Zeit.
- Die Escape-Taste schließt nur das Schild. Ein [Dialog](/komponenten/dialog), in dem es steht, bleibt offen.
- Ein Klick auf das Schild schließt es ebenfalls, denn es kann ein anderes Symbol verdecken. Der Fokus bleibt dabei, wo er ist, etwa in einem Text.
- Schreibt jemand in ein Feld, verschwindet das Schild. Unter den Symbolen eines Texteditors würde es sonst genau den Text verdecken, der gerade entsteht.
- Öffnet sich ein Popover, verschwindet das Schild auch. Symbole außerhalb des Popovers zeigen ihre Namen erst wieder, wenn es geschlossen ist. Sonst läge ein Schild über dem Text im Popover.
- Ändert sich der Name eines Symbols, ändert sich auch das Schild, etwa wenn aus „Abspielen“ nach einem Klick „Pause“ wird.
- Ist unter dem Symbol kein Platz, erscheint das Schild darüber. In der Spalte einer App im Browser steht es daneben, denn darunter würde es das nächste Symbol verdecken. Auch beim Auge eines [Password Fields](/komponenten/password-field) steht es daneben, wenn dort Platz ist. Darunter würde es Sätze verdecken, die man beim Schreiben braucht.
- Klickt jemand mit der Maus auf das Symbol, zählt nur der Zeiger, nicht der Fokus. Sonst bliebe das Schild stehen, obwohl der Zeiger längst woanders ist.
- Auf Touchscreens erscheint auf Websites kein Tooltip. In Android-Apps erscheint er, wenn man den Finger lange auf dem Symbol hält.
- Browser, die das Schild nicht am Symbol platzieren können, zeigen keines: Safari vor Version&nbsp;26 und Firefox vor Version&nbsp;147. Der Name für Screenreader bleibt.

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Name steht als versteckter Text im Bedienelement, mit der Klasse `.visually-hidden`. Screenreader lesen ihn vor, und Übersetzungsprogramme übersetzen ihn.
- Das Schild selbst ist für Screenreader unsichtbar, mit `aria-hidden="true"`. Sonst stünde der Name ein zweites Mal auf der Seite.
- Die Rolle `tooltip` und `aria-describedby` brauchst du deshalb nicht. Die Rolle ändert kaum etwas an dem, was Screenreader sagen (siehe [Quellen](#quellen)).
- Ein `title`-Attribut kommt nicht dazu. Der Browser würde sonst ein zweites Schild zeigen, das niemand mit der Tastatur erreicht.

### Zielgröße

Das Schild ist kein Ziel. Das Bedienelement misst wie überall mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Name: `gray-light` auf `neutral-900` | hell und dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rand des Schilds: `neutral-900` auf Weiß `neutral-0` | hell | 14,2&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rand des Schilds: Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus, 2.1.1 Tastatur, 2.4.11 Fokus nicht verdeckt (Minimum), 2.5.3 Beschriftung im Namen, 3.2.4 Konsistente Erkennung, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Der Tooltip zeigt genau den Namen des Bedienelements, kein Wort mehr und keines weniger.
- Der Name sagt, was passiert oder wohin es geht, nicht, was das Symbol zeigt: „Suchen“, nicht „Lupe“.
- Der Name hat ein bis drei Wörter und keinen Punkt am Ende.
- Ein Tastenkürzel steht nicht im Tooltip, sondern in der Hilfe der Seite. Dort finden es auch alle, die keinen Tooltip sehen.

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="actions"><button class="button-quiet button-icon-only" type="button"><span class="icon icon-search" aria-hidden="true"></span><span class="visually-hidden">Suchen</span></button><span class="demo-tooltip"><button class="button-quiet button-icon-only demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span><span class="visually-hidden">Drucken</span></button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span><a class="button-quiet button-icon-only" href="/"><span class="icon icon-home" aria-hidden="true"></span><span class="visually-hidden">Startseite</span></a></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="actions"><span class="demo-tooltip"><button class="button-quiet demo-pointer" type="button"><span class="icon icon-print" aria-hidden="true"></span>Drucken</button><span class="demo-tooltip-sign" aria-hidden="true">Drucken</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></span></div></div></div></div><figcaption class="example-caption">Bei „Nicht so“ steht das Wort schon da. Der Tooltip wiederholt es nur.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| „Einstellungen“ als Wort neben dem Zahnrad | Ein Zahnrad allein, das erst sein Tooltip erklärt |
| Die Regel für ein Passwort als Hilfetext am Feld | Die Regel in einem Tooltip an einem „i“ |
| Das Schild bleibt, solange der Zeiger darauf ruht | Das Schild verschwindet, während man es liest |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.tooltip` | Auf dem Schild: die dunkle Fläche unter dem Bedienelement. Das Skript legt das Schild an. |
| `.tooltip-beside` | Auf dem Schild, zusätzlich: Es steht neben dem Bedienelement statt darunter. Das Skript setzt die Klasse in der Spalte einer App und in einem Password Field. |
| `popover="manual"` | Auf dem Schild: Es liegt über allem anderen, auch über einem offenen Dialog. |
| `.icon` und `.visually-hidden` | Im Bedienelement: das Symbol und direkt dahinter sein Name. Daran erkennt das Skript, welches Bedienelement einen Tooltip bekommt. |

In dein HTML schreibst du nur das Bedienelement:

```html
<button class="button-quiet button-icon-only" type="button">
  <span class="icon icon-print" aria-hidden="true"></span>
  <span class="visually-hidden">Drucken</span>
</button>
```

### Skript für Websites ohne Vue

Ein Schild genügt für die ganze Seite. Dieses Skript legt es an, schreibt den passenden Namen hinein und zeigt es am richtigen Symbol. Das gilt auch für Bedienelemente, die erst später dazukommen.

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

// Findet den Namen eines Elements, das nur ein Symbol zeigt:
// Er steht versteckt hinter dem Symbol, und sonst steht dort
// nichts. Versteckter Text ist 1 px breit, mit der Klasse
// „visually-hidden“ immer, in der Spalte einer App nur,
// solange jemand die Namen ausgeblendet hat.
function findName(control) {
  const behind = control?.querySelectorAll('.icon + *') ?? []
  const hidden = [...behind].find(
    ({ offsetWidth }) => offsetWidth === 1,
  )
  const lettersOf = ({ innerText }) =>
    innerText.replace(/\s/g, '')
  return hidden && lettersOf(hidden) === lettersOf(control)
    ? hidden.textContent.trim()
    : ''
}

function findSymbol(element) {
  const control = element?.closest?.('a, button, label')
  return findName(control) ? control : null
}

// Ändert sich die Seite, während das Schild offen ist, kann
// das Symbol weg sein oder anders heißen
const nameObserver = new MutationObserver(() => {
  const name = findName(namedSymbol)
  if (!name) showName(null)
  else if (nameSign.textContent !== name)
    nameSign.textContent = name
})

function showName(symbol) {
  nameObserver.disconnect()
  if (namedSymbol) nameSign.hidePopover()
  const name = findName(symbol)
  namedSymbol = name ? symbol : null
  if (!name) return
  nameSign.textContent = name
  // In einer Spalte und in einem Password Field verdeckt das
  // Schild so nicht, was darunter steht
  const isBeside =
    symbol.closest('.app-areas, .field-password') !== null
  nameSign.classList.toggle('tooltip-beside', isBeside)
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
// Zeiger. Ist ein Popover oder ein Dialog offen, zählt nur,
// was darin steht. Sonst läge das Schild über dem Text im
// Popover.
function updateName(delay = 0) {
  const symbols = [pointedSymbol, focusedSymbol]
  if (focusCounts) symbols.reverse()
  const layer = [
    '.popover:popover-open',
    'dialog:modal',
  ].find((open) => document.querySelector(open))
  const next = symbols.find(
    (symbol) =>
      findName(symbol) &&
      !closedSymbols.has(symbol) &&
      (!layer || symbol.closest(layer)),
  )
  clearTimeout(nameTimer)
  if ((next ?? null) === namedSymbol) return
  nameTimer = setTimeout(showName, delay, next ?? null)
}

// Kommt der Zeiger nur vorbei, erscheint kein Name. Auf
// dem Schild selbst darf er ruhen, wenn ihn jemand dorthin
// bewegt hat. Öffnet sich das Schild über ihm oder rückt
// die Seite unter ihm weiter, melden Browser nur
// „pointerover“: Dann zählt nach einer Taste weiter der
// Fokus.
function followPointer({ target, type, pointerType }) {
  const isOnSign = target === nameSign
  if (isOnSign && type === 'pointerover') return
  let symbol = isOnSign ? namedSymbol : findSymbol(target)
  if (pointerType === 'touch') symbol = null
  if (symbol === pointedSymbol && !focusCounts) return
  if (symbol !== pointedSymbol && !isOnSign)
    closedSymbols.delete(symbol)
  pointedSymbol = symbol
  if (type === 'pointermove') focusCounts = false
  if (focusCounts) return
  updateName(namedSymbol && symbol ? 0 : 300)
}

document.addEventListener('pointerover', followPointer)
document.addEventListener('pointermove', followPointer)
document.documentElement.addEventListener(
  'pointerleave',
  followPointer,
)

// Mit Pfeiltasten kommt der Fokus zum nächsten Radio Button.
// In Safari gilt `:focus-visible` dort nicht. Deshalb merkt
// sich das Skript, ob zuletzt eine Taste kam oder ein Klick.
let usesKeys = false
const noteKeyOrClick = ({ type }) => {
  usesKeys = type === 'keydown'
}
for (const type of ['keydown', 'pointerdown'])
  document.addEventListener(type, noteKeyOrClick, true)

function followFocus(symbol) {
  focusedSymbol = symbol
  focusCounts = symbol !== null
  closedSymbols.delete(symbol)
  updateName()
}

document.addEventListener('focusin', ({ target }) => {
  const byKey = usesKeys || target.matches(':focus-visible')
  followFocus(byKey ? findSymbol(target) : null)
})
document.addEventListener('focusout', () => {
  focusedSymbol = null
  updateName()
})

// Hat jemand die Namen mit einer Taste ausgeblendet, zeigt
// das Symbol mit dem Fokus seinen Namen gleich im Schild
document.addEventListener('click', () => {
  if (usesKeys && !findName(focusedSymbol))
    followFocus(findSymbol(document.activeElement))
})

function closeName() {
  closedSymbols.add(pointedSymbol).add(focusedSymbol)
  updateName()
}

// Das Schild kann ein anderes Bedienelement verdecken. Ein
// Klick auf das Schild schließt es deshalb. Der Fokus bleibt
// dabei, wo er ist, etwa in einem Text.
document.addEventListener('mousedown', (event) => {
  if (event.target !== nameSign) return
  event.preventDefault()
  closeName()
})

// Es kann auch verdecken, was jemand gerade schreibt, oder
// ein Popover, das sich öffnet
document.addEventListener('beforeinput', closeName)
document.addEventListener(
  'beforetoggle',
  ({ target, newState }) => {
    const opens = newState === 'open' && target !== nameSign
    if (opens) closeName()
  },
  true,
)

// Ist das Popover wieder zu, erscheint der Name des Symbols,
// auf dem der Zeiger oder der Fokus inzwischen steht
document.addEventListener(
  'toggle',
  ({ newState }) => {
    if (newState === 'closed')
      updateName(focusCounts ? 0 : 300)
  },
  true,
)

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

Eine eigene Komponente gibt es nicht. Komponenten, die nur ein Symbol zeigen, bringen den Tooltip mit:

- der [`DbfIconButton`](/komponenten/button#dbficonbutton)
- der `DbfToggleButton` und das `DbfSegment` mit `hide-label`
- die [`DbfToolbar`](/komponenten/toolbar#dbftoolbar) mit `labels="symbols"`
- das [`DbfCarousel`](/komponenten/carousel#dbfcarousel) für seine Pfeile
- das [`DbfPasswordField`](/komponenten/password-field#dbfpasswordfield) für sein Auge

Für einen eigenen Link nur mit Symbol, etwa zur Startseite, rufst du in deiner App einmal die Funktion `useTooltips()` auf. Danach zeigt jedes Bedienelement nur mit Symbol seinen Namen:

```vue
<script setup lang="ts">
import { useTooltips } from '@digitale-barrierefreiheit/vue'

useTooltips()
</script>
```

## Schnittstelle: Jetpack Compose

Auch hier gibt es keine eigene Komponente. `DbfIconButton`, `DbfToggleButton` und die Segmente mit `hideLabel = true` bringen den Tooltip mit, ebenso eine `DbfToolbar` mit `DbfToolbarLabels.Symbols`:

```kotlin
DbfIconButton(
    symbol = DbfIconButtonSymbol.Print,
    label = "Drucken",
    onClick = { viewModel.print() },
)
```

- Grundlage ist `TooltipBox` mit einem `PlainTooltip` aus Material&nbsp;3 in unseren Farben.
- Der Tooltip erscheint, wenn man den Finger lange auf dem Symbol hält, mit einer Maus und mit dem Fokus einer Tastatur.
- Der Tooltip steht über dem Symbol. Darunter würde ihn der Finger verdecken.
- Der Tooltip bleibt stehen, bis man woanders hintippt, mit `rememberTooltipState(isPersistent = true)`. Sonst verschwindet er nach einem langen Druck schon nach 1,5&nbsp;Sekunden.
- Der Tooltip übernimmt die Schriftgröße, die eine App selbst anbietet (siehe [Android-Apps](/digital/android)).

## Schnittstelle: SwiftUI

Auf iPhone und iPad gibt es keinen Tooltip. Ein Symbol ohne Wort muss dort also ohne ihn verständlich sein.

- Auf dem Mac und auf der <span lang="en">Apple Vision Pro</span> zeigt `.help(label)` den Namen als Schild des Systems.
- `.help` macht den Namen auch zum Hinweis für VoiceOver. Ein leerer Hinweis dahinter soll verhindern, dass VoiceOver den Namen zweimal vorliest: `.accessibilityHint("")`. Auf einem Gerät ist das noch zu prüfen.
- `DbfIconButton`, die Komponenten mit `isLabelHidden: true` und eine `DbfToolbar` mit `labels: .symbols` bringen beides mit.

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
- [Toolbar](/komponenten/toolbar) – ihre Buttons dürfen Symbole ohne Wort zeigen
- [Carousel](/komponenten/carousel){lang=en} – mit zwei Pfeilen ohne Wort
- [Password Field](/komponenten/password-field){lang=en} – mit einem Auge ohne Wort
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2026): [Understanding SC 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html){lang=en} – schließen, darauf zeigen, stehen lassen: was die WCAG verlangen.
- Higley (2019): [Tooltips in the time of WCAG 2.1](https://sarahmhigley.com/writing/tooltips-in-wcag-21/){lang=en} – für Symbole ohne Wort geeignet; mit dem Finger und beim Steuern mit den Augen nicht erreichbar; die Rolle <code>tooltip</code> ändert wenig.
- Kendrick (2019): [Tooltip Guidelines](https://www.nngroup.com/articles/tooltip-guidelines/){lang=en}. <span lang="en">Nielsen Norman Group</span> – Tooltips sind schwer zu entdecken.
- Archibald (2026): [Fixing my tooltip accessibility mistake](https://jakearchibald.com/2026/my-tooltip-a11y-mistake/){lang=en} – warum der Name zweimal zu hören ist, wenn der Tooltip zusätzlich als Beschreibung dient.
- Google (2026): [Tooltips](https://m3.material.io/components/tooltips/guidelines){lang=en}. <span lang="en">Material Design 3</span> – am besten für Bedienelemente ohne Text.
- Apple (2026): [Offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help){lang=en}. <span lang="en">Human Interface Guidelines</span> – im Tooltip möglichst nicht den Namen des Bedienelements wiederholen. Wir folgen hier Google.
