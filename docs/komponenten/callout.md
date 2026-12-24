---
title: Callout
description: Ein Callout zeigt mit einer Sprechblase auf eine Stelle der Seite und erklärt sie. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Callout</span>

<p class="lead">Ein Callout ist eine Sprechblase, die auf eine Stelle der Seite zeigt und sie erklärt. Meistens geht es um eine neue Funktion. Wer den Callout gelesen hat, schließt ihn, und er kommt nicht wieder.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern. Einige Regeln sind schon entschieden und tragen den Zusatz „(Entscheidung …)“. Die meisten anderen sind Vorschläge und tragen den Zusatz „(Vorschlag)“. Die Vorschläge stehen gesammelt in D&#8209;094. Die Beispiele sind noch Bilder, die man nicht bedienen kann.

<figure class="example"><div class="example-stage" inert><div class="callout"><p><strong>Neu:</strong> Du kannst dir die Termine jetzt auch als Kalender ansehen.</p><button class="button-quiet" type="button">Hinweis schließen</button></div><fieldset class="segmented-button" role="radiogroup"><legend>Termine zeigen als</legend><label class="segment"><input class="segment-control" type="radio" name="bild-ansicht" checked>Liste</label><label class="segment"><input class="segment-control" type="radio" name="bild-ansicht">Kalender</label></fieldset></div><figcaption class="example-caption">Der Callout steht direkt über dem Segmented Button, von dem er spricht.</figcaption></figure>

## Wann verwenden

Nimm einen Callout in zwei Fällen (Vorschlag):

- Eine Funktion ist neu, und wer die Seite schon kennt, würde die Funktion übersehen (Vorschlag).
- Etwas funktioniert jetzt anders als bisher (Vorschlag).

Der Callout steht direkt an der Stelle, um die es geht (Entscheidung D&#8209;094).

## Wann nicht verwenden

- Fehler, Warnungen und Ergebnisse stehen in einer [Notice](/komponenten/notice) (Vorschlag).
- Was man für eine Aufgabe wissen muss, steht im Text oder im Hilfetext eines Felds (Vorschlag). Wer den Callout geschlossen hat, sieht ihn nicht mehr.
- Mehrere Callouts nacheinander, also ein Rundgang durch die Seite, gibt es nicht (Vorschlag). In einem Test mit 70 Menschen und vier Apps half auch eine Einführung am Anfang nicht (siehe [Quellen](#quellen)).
- Werbung und Spendenaufrufe stehen nie in einem Callout (Vorschlag).
- Ist das Neue ganz oben im Seitenkopf, fehlt darüber der Platz. Dann erklärt eine Notice am Anfang der Seite, was neu ist (Vorschlag).
- Ein Callout steht nur auf dem Hintergrund der Seite, nie in einem Band, einer [Card](/komponenten/card) oder einer Notice (Vorschlag).

## Anatomie

1. Sprechblase (<span lang="en">bubble</span>): ein Umriss in Blau ohne Füllung (Entscheidung D&#8209;094)
2. Fuß (<span lang="en">foot</span>): die kräftige Linie links, die unter der Sprechblase weiterläuft und auf das Element darunter zeigt (Entscheidung D&#8209;094)
3. Text (<span lang="en">text</span>): ein oder zwei Sätze, die mit „Neu:“ beginnen (Vorschlag)
4. Button (<span lang="en">close</span>): „Hinweis schließen“ (Vorschlag)

Die Sprechblase stammt aus dem Logo (siehe [Motive aus dem Logo](/marke/motive)). Im Logo steht sie dafür, dass der Verein digitaler Inklusion eine Stimme gibt. Auch hier spricht der Verein: Er erklärt, was neu ist. Für ein Zitat oder als Schmuck nimmst du den Callout nicht (Vorschlag).

Der Fuß ist vereinfacht nachgezeichnet. Wie im Logo steht er senkrecht, endet unten gerade und hat eine Lücke zum Rest der Form.

## Varianten

Es gibt nur eine Form (Vorschlag). Der Callout steht immer über dem, was er erklärt (Entscheidung D&#8209;094). Deshalb sitzt sein Fuß immer unten, am Anfang der Zeile (Vorschlag): im Deutschen links, im Arabischen rechts.

Der Callout beginnt genau dort, wo sein Element beginnt (Vorschlag). Steht das Neue mitten in einer Reihe von Buttons, bekommt es eine eigene Zeile (Vorschlag). Sonst würde der Fuß auf den falschen Button zeigen.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite | so breit wie seine Wörter, höchstens 432&#8239;px bei normaler Schriftgröße (Vorschlag) |
| Linien | links 4&#8239;px, sonst 2&#8239;px (Vorschlag) |
| Länge des Fußes | 22&#8239;px unter der Sprechblase (Vorschlag) |
| Lücke zwischen dem Fuß und der unteren Linie | 12&#8239;px (Vorschlag) |
| Abstand zwischen Linie und Text | links 18&#8239;px, rechts 20&#8239;px, oben 16&#8239;px (Vorschlag). In Fenstern unter 20&#8239;rem Breite an den Seiten 8&#8239;px (Vorschlag). |
| Abstand zwischen Fuß und Element | 8&#8239;px (Vorschlag) |

Alle Maße wachsen mit der Schrift, auch die Linien.

## Zustände

Der Callout ist da, oder jemand hat ihn geschlossen. Andere Zustände hat er nicht. Unter dem Zeiger und mit dem Fokus ändert sich nur sein Button.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind die Linien hellblau. In den Kontrastmodi von Windows nehmen sie die Farbe des Textes an (Vorschlag). Andere Motive aus dem Logo fehlen dort. Die Linien des Callouts bleiben, denn sie zeigen, was zusammengehört.

Auf Papier fehlt der Callout (Vorschlag). Er spricht von etwas, das man nur am Bildschirm tut.

## Verhalten

- Der Callout steht im Text der Seite wie jeder Absatz (Entscheidung D&#8209;094). Er verdeckt nichts und schiebt nichts weg, während jemand liest (Vorschlag).
- Er ist schon da, wenn die Seite erscheint (Vorschlag). Später taucht er nicht mehr auf.
- „Hinweis schließen“ blendet den Callout aus, und der Browser merkt sich das (Vorschlag). Beim nächsten Besuch erscheint der Callout nicht mehr.
- Nach dem Schließen geht der Fokus zu dem Element, das der Callout erklärt hat (Vorschlag).
- Wer doppelt klickt oder die Eingabetaste gedrückt hält, schließt nur den Callout (Vorschlag). Sonst löst der zweite Klick aus, was danach an dieser Stelle liegt.
- Auf einer Seite steht höchstens ein Callout (Vorschlag).
- Solange jemand auf der Seite ist, verschwindet der Callout nie von selbst (Vorschlag).
- Nach drei Monaten ist nichts mehr neu. Dann nimmst du den Callout aus der Seite (Vorschlag).
- Ohne JavaScript erscheint kein Callout (Vorschlag), denn niemand könnte ihn schließen.

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Callout steht im HTML direkt vor dem Element, das er erklärt (Vorschlag). Wer mit einem Screenreader Zeile für Zeile liest, hört den Callout also kurz vor dem Element.
- Wer mit der Tabulatortaste weitergeht, kommt nur zum Button. Deshalb ist der Text des Callouts auch die Beschreibung des Buttons (Vorschlag), mit `aria-describedby`.
- Eine Rolle bekommt der Callout nicht, und er meldet sich nicht von selbst (Vorschlag). Er unterbricht also niemanden.
- Das Wort „Neu:“ steht im Text. Auch ohne Farbe und Form versteht man, dass etwas neu ist.

### Zielgröße

Der Button „Hinweis schließen“ misst mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Text: `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text: `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Linien: Blau `blue-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Linien: Hellblau `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.2.3 Keine Zeiteinteilung, 2.2.4 Unterbrechungen, 2.4.3 Fokus-Reihenfolge, 2.5.5 Zielgröße (erweitert), 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Schreib, was man jetzt tun kann, nicht, was neu gebaut wurde (Vorschlag). Gut ist „Du kannst dir die Termine jetzt auch als Kalender ansehen“, nicht „Neue Kalenderansicht verfügbar“.
- Ein oder zwei Sätze genügen (Vorschlag). Wer mehr wissen will, bekommt einen Link (Vorschlag).
- Auf Websites und in Android-Apps heißt der Button immer „Hinweis schließen“ (Vorschlag). „Verstanden“ und „Los geht’s“ sagen nicht, was der Button tut.

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div><div class="callout"><p><strong>Neu:</strong> Du kannst dir die Termine jetzt auch als Kalender ansehen.</p><button class="button-quiet" type="button">Hinweis schließen</button></div><fieldset class="segmented-button" role="radiogroup"><legend>Termine zeigen als</legend><label class="segment"><input class="segment-control" type="radio" name="bild-so" checked>Liste</label><label class="segment"><input class="segment-control" type="radio" name="bild-so">Kalender</label></fieldset></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div><div class="callout"><p><strong>Willkommen!</strong> Wir zeigen dir jetzt in fünf Schritten alles, was neu ist.</p><button class="button-quiet" type="button">Weiter</button></div><fieldset class="segmented-button" role="radiogroup"><legend>Termine zeigen als</legend><label class="segment"><input class="segment-control" type="radio" name="bild-nicht-so" checked>Liste</label><label class="segment"><input class="segment-control" type="radio" name="bild-nicht-so">Kalender</label></fieldset></div></div></div></div><figcaption class="example-caption">Bei „So“ erklärt ein Satz eine neue Funktion. Bei „Nicht so“ beginnt ein Rundgang, bevor jemand Hilfe braucht.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| Ein Callout über dem Button, um den es geht (Entscheidung D&#8209;094) | Eine Sprechblase, die einen anderen Button verdeckt |
| Eine Notice für eine Warnung (Vorschlag) | Ein Callout mit „Achtung“ |
| Der Callout bleibt, bis jemand „Hinweis schließen“ drückt (Vorschlag) | Der Callout verschwindet nach fünf Sekunden |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.callout` | Die Sprechblase mit dem Fuß. Sie steht direkt vor dem Element, das sie erklärt. |
| `hidden` | Auf `.callout`: Die Sprechblase ist nicht zu sehen, bis das Skript sie zeigt. |
| `id` | Auf `.callout`: ein eigener Name für jeden Callout. Unter diesem Namen merkt sich der Browser, dass der Callout geschlossen ist. |
| `aria-describedby` | Auf dem Button: die `id` des Textes |

```html
<div class="callout" id="neu-kalender" hidden>
  <p id="neu-kalender-text">
    <strong>Neu:</strong> Du kannst dir die Termine jetzt
    auch als Kalender ansehen.
  </p>
  <button class="button-quiet" type="button"
    aria-describedby="neu-kalender-text">
    Hinweis schließen
  </button>
</div>
<script src="/callout.js"></script>
<fieldset class="segmented-button" role="radiogroup">
  <legend>Termine zeigen als</legend>
  <label class="segment">
    <input class="segment-control" type="radio"
      name="ansicht" value="liste" checked>
    Liste
  </label>
  <label class="segment">
    <input class="segment-control" type="radio"
      name="ansicht" value="kalender">
    Kalender
  </label>
</fieldset>
```

### Skript für Websites ohne Vue

Das Skript steht im HTML direkt hinter dem Callout, ohne `defer` und ohne `type="module"` (Vorschlag). So ist der Callout schon da, wenn der Browser die Seite zum ersten Mal zeichnet. Käme er später, würde der Text darunter springen.

```js
// Welche Callouts jemand schon geschlossen hat, merkt
// sich der Browser. Lässt er das nicht zu, erscheinen
// sie beim nächsten Besuch wieder.
function isCalloutClosed(callout) {
  try {
    return (
      localStorage.getItem(`dbf-${callout.id}`) === 'closed'
    )
  } catch {
    return false
  }
}

let calloutClosedAt = -Infinity
function closeCallout(callout) {
  callout.hidden = true
  calloutClosedAt = performance.now()
  try {
    localStorage.setItem(`dbf-${callout.id}`, 'closed')
  } catch {}

  // Der Fokus geht zu dem, was der Callout erklärt hat.
  // Dazwischen steht nur dieses Skript.
  let explained = callout.nextElementSibling
  if (explained?.matches('script'))
    explained = explained.nextElementSibling
  // Von mehreren Radio Buttons zählt der gewählte. Was
  // versteckt oder nicht verfügbar ist, zählt nicht.
  const controls =
    ':is(a[href], button, input, select, summary, textarea)' +
    ':not(:disabled, [type="hidden"])' +
    ':not([type="radio"]:not(:checked))'
  const control = explained?.matches(controls)
    ? explained
    : explained?.querySelector(controls)
  const target = control ?? explained ?? callout.parentElement
  if (!control) target.tabIndex = -1
  target.focus()
}

for (const callout of document.querySelectorAll('.callout')) {
  callout.hidden = isCalloutClosed(callout)
  callout
    .querySelector('button')
    .addEventListener('click', () => closeCallout(callout))
}

// Der zweite Klick eines Doppelklicks löst sonst aus, was
// jetzt an der Stelle des Buttons liegt. Klicks durch eine
// Taste zählen immer: Bei ihnen ist detail gleich 0.
function ignoreEarlyCalloutClick(event) {
  const isEarly = performance.now() - calloutClosedAt < 500
  if (event.detail === 0 || !isEarly) return
  event.preventDefault()
  event.stopPropagation()
}
document.addEventListener(
  'mousedown',
  ignoreEarlyCalloutClick,
  true,
)
document.addEventListener(
  'click',
  ignoreEarlyCalloutClick,
  true,
)

// Wer die Eingabetaste gedrückt hält, löst nur einmal etwas
// aus. Sonst drückt die Taste gleich, was jetzt den Fokus
// hat.
document.addEventListener(
  'keydown',
  (event) => {
    const writes = event.target.closest?.(
      'textarea, [contenteditable]',
    )
    if (event.key === 'Enter' && event.repeat && !writes)
      event.preventDefault()
  },
  true,
)
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue und Jetpack Compose beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfCallout`

```vue-html
<DbfCallout v-model:open="showsNews">
  <strong>Neu:</strong> Du kannst dir die Termine jetzt
  auch als Kalender ansehen.
</DbfCallout>
```

```ts
const { closeLabel = 'Hinweis schließen' } = defineProps<{
  closeLabel?: string
}>()

const open = defineModel<boolean>('open', { default: true })

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `closeLabel` | Prop | `string` | `'Hinweis schließen'` | Die Beschriftung des Buttons, etwa in einer anderen Sprache |
| `v-model:open` | Model | `boolean` | `true` | Ob der Callout da ist. Der Button setzt den Wert auf `false`. |
| `default` | Slot | – | – | Ein oder zwei Sätze |

Den Fokus setzt die Komponente nach dem Schließen selbst (Vorschlag). Wer doppelt klickt oder die Eingabetaste gedrückt hält, löst danach nichts weiter aus (Vorschlag). Die Komponente macht auch den Text zur Beschreibung des Buttons (Vorschlag).

Ob jemand den Callout schon geschlossen hat, merkt sich deine App, zum Beispiel in einem Cookie. In Nuxt entscheidet deine App schon auf dem Server, ob der Callout erscheint (Vorschlag). So springt der Text beim Laden nicht.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfCallout(
    text: AnnotatedString,
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    closeLabel: String = "Hinweis schließen",
)
```

```kotlin
if (state.showsNews) {
    DbfCallout(
        text = buildAnnotatedString {
            withStyle(SpanStyle(fontWeight = FontWeight.SemiBold)) {
                append("Neu: ")
            }
            append("Du kannst dir die Termine jetzt ")
            append("auch als Kalender ansehen.")
        },
        onClose = { viewModel.closeNews() },
    )
}
```

- Material&nbsp;3 kennt keinen Callout. Die Linien und den Fuß zeichnet die Komponente selbst (Vorschlag), in der Farbe `ornament` und mit denselben Maßen wie auf Websites.
- Der Callout steht in der Spalte über dem Element, das er erklärt, nicht in einem eigenen Fenster (Vorschlag).
- Ob jemand den Callout schon geschlossen hat, merkt sich deine App.

## Schnittstelle: SwiftUI

Auf iOS nimmt die App `TipView` aus dem <span lang="en">Framework</span> TipKit (Vorschlag). Das System merkt sich dann, welche Tipps schon geschlossen sind.

```swift
struct CalendarTip: Tip {
    var title: Text {
        Text("Neu: Termine als Kalender ansehen")
    }
    var message: Text? {
        Text("Im Kalender siehst du einen ganzen Monat auf einmal.")
    }
}

TipView(CalendarTip(), arrowEdge: .bottom)
DbfSegmentedButton(
    "Termine zeigen als",
    selection: $model.view,
    options: viewOptions
)
```

- Ein Tipp erscheint nur, wenn die App beim Start `Tips.configure()` aufruft.
- `TipView` steht in der Ansicht über dem Element und verdeckt nichts. `popoverTip` nimmst du nicht (Vorschlag), denn es legt sich über den Inhalt.
- Form, Pfeil und das Kreuz zum Schließen kommen von iOS (Vorschlag), so wie Menschen sie aus anderen Apps kennen.
- Die Fläche hat unsere Farbe und ist nicht durchscheinend (Vorschlag), mit `.tipBackground(.dbf(.surfaceRaised))`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-ornament` | Farbe der Linien |
| `--dbf-border-accent`, `--dbf-border-control` | Stärke der linken Linie und der anderen Linien |
| `--dbf-layout-speech-foot` | Länge des Fußes, 1,375&#8239;rem |
| `--dbf-color-role-text` | Text |
| `--dbf-text-measure-setting` | Größte Breite, 24&#8239;em |

## Verwandte Komponenten

- [Notice](/komponenten/notice){lang=en} – Fehler, Warnungen und Ergebnisse
- [Popover](/komponenten/popover){lang=en} – eine Erklärung, die man selbst öffnet
- [Tooltip](/komponenten/tooltip) – der Name eines Symbols ohne Wort
- [Motive aus dem Logo](/marke/motive) – woher die Sprechblase kommt
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Kendrick (2020): [Mobile Tutorials: Wasted Effort or Efficiency Boost?](https://www.nngroup.com/articles/mobile-tutorials/){lang=en} <span lang="en">Nielsen Norman Group</span> – mit einer Einführung am Anfang der App lösten 91&#8239;% ihre Aufgabe, ohne Einführung 94&#8239;%. Der Unterschied kann Zufall sein.
- Harley (2014): [Instructional Overlays and Coach Marks for Mobile Apps](https://www.nngroup.com/articles/mobile-instructional-overlay/){lang=en}. <span lang="en">Nielsen Norman Group</span> – Hinweise, die sich über eine App legen, schließen viele schnell und lesen sie nicht genau.
- Laubheimer (2023): [Onboarding Tutorials vs. Contextual Help](https://www.nngroup.com/articles/onboarding-tutorials/){lang=en}. <span lang="en">Nielsen Norman Group</span> – Hilfe an der richtigen Stelle, kurz, leicht zu schließen und leicht wiederzufinden.
- Andersen und andere (2012): [The Impact of Tutorials on Games of Varying Complexity](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/chi2012.pdf){lang=en}. <span lang="en">CHI</span> – Hilfe im richtigen Moment half im kompliziertesten von drei Spielen. In den beiden anderen änderte sie nichts.
- Apple (2026): [Offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help){lang=en}. <span lang="en">Human Interface Guidelines</span> – ein oder zwei Sätze, keine Werbung.
