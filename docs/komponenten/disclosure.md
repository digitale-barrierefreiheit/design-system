---
title: Disclosure
description: Eine Disclosure klappt per Klick einen Bereich mit zusätzlichen Informationen auf und wieder zu. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Disclosure</span>

<p class="lead">Eine Disclosure ist ein Titel, unter dem sich per Klick ein Bereich mit zusätzlichen Informationen öffnet. Ein zweiter Klick schließt ihn wieder. So bleibt die Seite kurz, und wer mehr wissen will, findet es an Ort und Stelle.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="stack"><p>Zu einem barrierefreien Video gehören Untertitel und eine Audiodeskription.</p><details class="disclosure"><summary class="disclosure-title">Was ist eine Audiodeskription?</summary><div class="disclosure-content"><p>Eine Stimme beschreibt in den Pausen zwischen den Dialogen, was im Bild zu sehen ist. So bekommen auch blinde Menschen mit, was passiert.</p></div></details></div></div><figcaption class="example-caption">Eine Disclosure erklärt ein Wort aus dem Satz darüber.<span class="example-on-screen"> Klick auf den Titel, um die Erklärung zu öffnen.</span></figcaption></figure>

## Wann verwenden

- Nimm eine Disclosure für etwas, das nur manche Menschen brauchen, etwa die Erklärung eines Fachworts, das die meisten kennen, oder eine seltene Ausnahme.
- Die Disclosure steht direkt bei dem Text, zu dem sie gehört.

## Wann nicht verwenden

- Was die meisten brauchen, steht offen auf der Seite. Nicht alle bemerken, dass sich etwas aufklappen lässt. Manche klicken nicht auf den Titel, weil sie denken, dass sie dann die Seite verlassen.
- Kosten, Fristen, Warnungen und Fehler stehen nie in einer Disclosure. Auch was man für ein Eingabefeld wissen muss, steht offen da, als [Hilfetext](/komponenten/text-field#anatomie).
- Für mehrere Bereiche untereinander nimmst du ein [Accordion](/komponenten/accordion).
- Darf sich an dieser Stelle nichts verschieben, etwa in einer Leiste mit Buttons, nimmst du ein [Popover](/komponenten/popover).
- Steht der Inhalt auf einer anderen Seite, nimmst du einen [Link](/komponenten/link).
- Soll man etwas auswählen, nimmst du ein [Dropdown](/komponenten/dropdown) oder [Radio Buttons](/komponenten/radio-button).
- Für die Unterseiten einer Website hat die Navigation eigene [Gruppen zum Aufklappen](/komponenten/navigation#gruppen-zum-aufklappen).

## Anatomie

<figure class="example"><div class="example-stage"><details class="disclosure" open><summary class="disclosure-title">Was ist ein Screenreader?</summary><div class="disclosure-content"><p>Ein Screenreader liest vor, was auf dem Bildschirm steht, oder gibt es in Brailleschrift aus.</p><p>Damit arbeiten vor allem Menschen, die blind sind oder sehr schlecht sehen.</p></div></details></div><figcaption class="example-caption">Eine offene Disclosure mit Titel, Linie und Bereich.<span class="example-on-screen"> Hinter dem Titel steht das Symbol „Zuklappen“.</span></figcaption></figure>

1. Titel (<span lang="en">title</span>): sagt, was der Bereich enthält. Die Wörter stehen in Semibold und in der Farbe von Links, aber ohne Unterstreichung. Eine Unterstreichung verspricht eine andere Seite.
2. Symbol (<span lang="en">icon</span>): „Aufklappen“, ein Winkel nach unten. Ist der Bereich offen, zeigt der Winkel nach oben und heißt „Zuklappen“.
3. Bereich (<span lang="en">content</span>): was der Titel öffnet.
4. Linie (<span lang="en">line</span>): läuft vor den Zeilen des Bereichs von oben bis unten. So sieht man, wo der Bereich aufhört.

Das Symbol steht auf Websites direkt hinter dem letzten Wort des Titels, nicht am Ende der Zeile. Wer den Bildschirm stark vergrößert, sieht nur einen Teil der Zeile. Steht das Symbol weit weg, sehen diese Menschen nur die Wörter und erfahren nicht, dass sich dort etwas öffnen lässt. Google empfiehlt aus demselben Grund denselben Platz.

Unter den üblichen Symbolen zeigt der Winkel am deutlichsten, dass sich etwas auf derselben Seite öffnet. In einer Untersuchung mit 136 Menschen erwarteten die meisten eine neue Seite, wenn neben dem Titel kein Symbol stand. Bei einem Winkel nach unten waren es weniger. Eindeutig war die Erwartung aber auch dort nicht. Der Winkel stand am Ende der Zeile. Für den Platz direkt hinter dem Wort kennen wir keine Untersuchung.

Auf Websites kannst du die [Symbole eines Accordions ans Ende der Zeilen](/komponenten/accordion#symbol-hinter-dem-titel-oder-am-ende-der-zeile) stellen, das einer einzelnen Disclosure nicht. Ihr Titel ist nur so breit wie seine Wörter. Das Symbol steht also schon am Ende.

## Varianten

Eine Disclosure gibt es nur in einer Form. Stehen mehrere direkt untereinander, machst du daraus ein [Accordion](/komponenten/accordion).

Eine Disclosure darf auf dem Hintergrund der Seite stehen, auf dem ruhigen und dem betonten Band und in einer [Notice](/komponenten/notice). Titel und Symbol haben dann dieselbe Farbe wie ein Link auf dieser Fläche. In einer [Card](/komponenten/card) steht keine Disclosure. Beim Aufklappen würden alle Cards daneben mitwachsen.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Trefferfläche des Titels | mindestens 44&#8239;px hoch, so breit wie Wörter und Symbol, dazu 8&#8239;px auf jeder Seite. Die Ecken sind gerade. |
| Abstand zum Text darüber und darunter | Wie zwischen zwei Absätzen. Die Trefferfläche reicht 8&#8239;px in diesen Abstand hinein. |
| Symbol | 1,25&#8209;mal so groß wie die Schrift, also 22,5&#8239;px bei einer Schrift von 18&#8239;px. Abstand zum letzten Wort: 6&#8239;px |
| Abstand zwischen Titel und Bereich | 8&#8239;px |
| Linie | 2&#8239;px breit, 16&#8239;px vor dem Text, in Fenstern unter 20&#8239;rem Breite 8&#8239;px |
| Breite des Bereichs | höchstens die Lesebreite, etwa 70 Zeichen |

Alles wächst mit der Schrift, nur die Linie bleibt 2&#8239;px breit. In Fenstern unter 20&#8239;rem Breite wachsen auch die 8&#8239;px auf beiden Seiten des Titels nicht mit. Ist der Titel länger als eine Zeile, bricht er um. Das Symbol steht dann hinter dem letzten Wort. Nur wenn beide zusammen nicht in eine Zeile passen, rutscht es allein in die nächste.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Geschlossen | Nur der Titel ist zu sehen, mit dem Symbol „Aufklappen“. |
| Offen | Der Bereich steht unter dem Titel, das Symbol zeigt „Zuklappen“. |
| Zeiger darüber | Die Trefferfläche bekommt einen Hauch der Linkfarbe, 8&#8239;%, wie bei einem [Nebenbutton](/komponenten/button#varianten). Titel und Symbol nehmen die Farbe an, die Links unter dem Zeiger haben. Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um die Trefferfläche des Titels |
| Nicht verfügbar, schreibgeschützt | Gibt es nicht. Eine Disclosure zeigt Text, den alle lesen dürfen. |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Normal</p><details class="disclosure"><summary class="disclosure-title">Was ist Braille?</summary><div class="disclosure-content"><p>Eine Schrift aus Punkten, die man mit den Fingern liest.</p></div></details></div><div class="demo-column stack"><p class="example-side-title">Zeiger darüber</p><details class="disclosure"><summary class="disclosure-title demo-pointer">Was ist Braille?</summary><div class="disclosure-content"><p>Eine Schrift aus Punkten, die man mit den Fingern liest.</p></div></details></div><div class="demo-column stack"><p class="example-side-title">Fokus</p><details class="disclosure"><summary class="disclosure-title demo-focus">Was ist Braille?</summary><div class="disclosure-content"><p>Eine Schrift aus Punkten, die man mit den Fingern liest.</p></div></details></div></div></div><figcaption class="example-caption">Dreimal dieselbe Disclosure in verschiedenen Zuständen.<span class="example-in-contrast-theme"> Im Kontrastmodus steht unter dem Zeiger ein Rahmen um den Titel.</span></figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist der Titel hellblau (Blau 300) und unter dem Zeiger weiß.

In den Kontrastmodi von Windows haben Titel und Symbol die Systemfarbe für Links. Unter dem Zeiger steht um den Titel ein Rahmen von 2&#8239;px in der Hervorhebungsfarbe, und auch das Symbol nimmt sie an.

Auf Papier kann niemand klicken. Deshalb druckt der Browser auch einen geschlossenen Bereich mit. Das Symbol fehlt im Druck. Ältere Browser können einen geschlossenen Bereich nicht mitdrucken: Chrome und Edge vor Version&nbsp;131, Firefox vor Version&nbsp;143 und Safari vor Version&nbsp;18.4.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den Titel, danach auf den nächsten Link oder das nächste Bedienelement. Die Taste überspringt, was in einem geschlossenen Bereich steht. |
| Eingabetaste oder Leertaste | Öffnet den Bereich oder schließt ihn. Der Fokus bleibt auf dem Titel. Hält jemand die Eingabetaste gedrückt, zählt nur der erste Druck (siehe [Gedrückte Eingabetaste](#gedruckte-eingabetaste)). |

- Ein Klick oder Fingertipp auf den Titel öffnet den Bereich und schließt ihn wieder. Von selbst schließt er sich nie. Nur in einem Accordion schließt er sich normalerweise, sobald man dort einen anderen Bereich öffnet. Die Escape-Taste und ein Klick an eine andere Stelle ändern nichts.
- Der Bereich ist sofort da, ohne Bewegung. Was darunter steht, rückt nach unten, und nichts wird verdeckt.
- Wenn die Seite lädt, ist der Bereich geschlossen. Soll er von Anfang an offen sein, brauchst du keine Disclosure.
- Die Seite merkt sich nicht, was jemand geöffnet hat.
- Führt ein Link zu einem geschlossenen Bereich, öffnet der Browser ihn selbst. Du brauchst dafür eine `id` auf dem Bereich (siehe [CSS-Klassen](#schnittstelle-css-klassen)).
- Auch die Suche des Browsers (Strg+F, am Mac Befehlstaste+F) findet Wörter in einem geschlossenen Bereich und öffnet ihn. Ältere Browser öffnen den Bereich weder bei einem Link noch bei der Suche. Safari öffnet ihn bei der Suche, scrollt aber nicht immer zur gefundenen Stelle.

## Barrierefreiheit

### Name, Rolle und Zustand

- Eine Disclosure ist im HTML ein `<details>` mit einem `<summary>`. Beides kennt jeder Browser. Deshalb funktioniert sie ohne Skript und ohne zusätzliche Angaben für Screenreader (ARIA).
- Screenreader erfahren vom Browser, dass man den Titel anklicken kann und ob der Bereich offen ist. NVDA sagt „Schalter“ und dazu „eingeklappt“ oder „ausgeklappt“. Andere Screenreader haben eigene Wörter dafür.
- Statt des Dreiecks, das Browser mitbringen, zeigen wir ein eigenes Symbol. Ohne dieses Dreieck nannten VoiceOver, JAWS und NVDA den Zustand im Jahr 2022 nicht immer. Wie sie und TalkBack eine Disclosure heute ansagen, ist auf Geräten noch zu prüfen, auch in einem Accordion.
- Screenreader lesen das Symbol nicht vor: Ob der Bereich offen ist, sagt ihnen der Browser.
- Der Titel enthält keinen Link und kein anderes Bedienelement. Wer mit dem Finger tippt, wüsste sonst nicht, was passiert, und Screenreader nennen einen Link im Titel nicht zuverlässig.
- Auch eine Überschrift gehört nicht in den Titel einer einzelnen Disclosure. Brauchen mehrere Bereiche eigene Überschriften, nimmst du ein [Accordion](/komponenten/accordion).

### Zielgröße

Der Titel ist eine Trefferfläche von mindestens 44&#8239;px Höhe (Erfolgskriterium 2.5.5). Auch das Symbol gehört dazu.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Titel und Symbol `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel und Symbol `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem ruhigen Band: `blue-800` auf `blue-75` | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem ruhigen Band: `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem betonten Band: Weiß `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem betonten Band: Weiß `neutral-0` auf `blue-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Unter dem Zeiger: Titel auf seiner getönten Fläche | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Unter dem Zeiger: Titel auf seiner getönten Fläche | dunkel | 15,3&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Linie vor dem Bereich `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Linie vor dem Bereich `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Der Titel sagt, was der Bereich enthält: „Was ist eine Audiodeskription?“, nicht „Mehr“ und nicht „Details“.
- Der Titel bleibt gleich, ob der Bereich offen ist oder nicht. Den Zustand zeigt das Symbol.
- Die Seite ist auch verständlich, wenn man die Disclosure nicht öffnet.
- Im Bereich stehen ein bis drei kurze Absätze oder eine Liste. Überschriften und eine weitere Disclosure gehören nicht hinein, ebenso wenig Tabs. Ein längerer Text bekommt eine eigene Seite.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Was ist eine Audiodeskription?“ als Titel | „Mehr erfahren“ als Titel |
| Die Erklärung eines Fachworts, das die meisten kennen | Ein Preis oder eine Frist: Das müssen alle wissen. |
| Ein Titel ohne Unterstreichung, mit Winkel dahinter | Ein unterstrichener Titel, der aussieht wie ein Link auf eine andere Seite |
| Der Winkel direkt hinter dem letzten Wort | Der Winkel am rechten Rand, weit weg von den Wörtern |
| Der Bereich bleibt offen, bis jemand auf den Titel klickt | Der Bereich schließt sich, sobald jemand woanders hinklickt |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.disclosure` | Auf `<details>`: die ganze Disclosure |
| `.disclosure-title` | Auf `<summary>`: der Titel mit dem Symbol |
| `.disclosure-content` | Auf einem `<div>` hinter dem Titel: der Bereich mit der Linie |
| `open` | Der Bereich ist offen. Der Browser setzt und entfernt das Attribut selbst. |
| `id` | Auf dem Bereich, wenn ein Link zu ihm führen soll. Der Browser öffnet ihn dann, und der Titel darüber bleibt im Fenster. |

```html
<details class="disclosure">
  <summary class="disclosure-title">Was ist eine
    Audiodeskription?</summary>
  <div class="disclosure-content">
    <p>
      Eine Stimme beschreibt in den Pausen zwischen
      den Dialogen, was im Bild zu sehen ist.
    </p>
  </div>
</details>
```

- Vor `</summary>` steht kein Leerzeichen und kein Zeilenumbruch. Sonst kann das Symbol allein in die nächste Zeile rutschen.
- Eine `id` auf dem `<details>` oder auf dem Titel öffnet nichts. Der Link führt dann zu einem geschlossenen Bereich.
- Gib dem Titel kein eigenes `display`. Mit `inline-block` sagte VoiceOver auf dem iPhone nicht zuverlässig, ob der Bereich offen ist, zuletzt gemeldet für iOS&nbsp;17.1.
- Ein `role="button"` gehört nicht auf den Titel. Safari auf dem Mac verschwieg damit im Jahr 2022, ob der Bereich offen ist.

### Gedrückte Eingabetaste

Eine Disclosure öffnet sich ohne Skript. Ein kurzes Skript gehört trotzdem auf die Seite: Hält jemand die Eingabetaste gedrückt, öffnet und schließt der Browser den Bereich bis zu 30-mal in der Sekunde. Ist der Bereich hoch, flackert dabei ein großer Teil des Fensters. Bei manchen Menschen kann das einen epileptischen Anfall auslösen (Erfolgskriterium 2.3.1). Mit dem Skript zählt nur der erste Druck:

```js
// Wer die Eingabetaste gedrückt hält, öffnet oder schließt nur
// einmal. Sonst flackert die Seite.
document.addEventListener('keydown', (event) => {
  const title = event.target.closest?.('summary')
  if (event.key === 'Enter' && event.repeat && title)
    event.preventDefault()
})
```

Das Skript gilt für alles, was sich mit einem Titel öffnet und schließt, auch in einem [Accordion](/komponenten/accordion), einem [Tree](/komponenten/tree) und einer [Navigation](/komponenten/navigation).

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfDisclosure`

```vue-html
<DbfDisclosure title="Was ist eine Audiodeskription?">
  <p>
    Eine Stimme beschreibt in den Pausen zwischen den
    Dialogen, was im Bild zu sehen ist.
  </p>
</DbfDisclosure>
```

```ts
const { title, id } = defineProps<{
  title?: string
  id?: string
}>()

const open = defineModel<boolean>('open', { default: false })

defineSlots<{
  default(): unknown
  title?(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `title` | Prop | `string` | – | Der Titel. Pflicht, wenn der Slot `title` leer ist; fehlen beide, warnt die Komponente beim Entwickeln. |
| `id` | Prop | `string` | – | Die `id` des Bereichs, etwa `audiodeskription`, wenn ein Link zu ihm führen soll. Sie steht auf dem Bereich, nicht auf dem `<details>`. |
| `v-model:open` | Model | `boolean` | `false` | Ob der Bereich offen ist. Ohne `v-model` merkt sich die Komponente den Zustand selbst. |
| `default` | Slot | – | – | Was der Titel öffnet |
| `title` | Slot | – | – | Der Titel, wenn er mehr als Text enthält, etwa ein Wort in einer anderen Sprache. Er ersetzt den Prop `title`. |

Die Komponente rendert ein `<details>`. Sie funktioniert deshalb schon, bevor die Skripte der Seite geladen sind. Öffnet oder schließt der Browser den Bereich selbst, folgt das Model. Er öffnet ihn etwa bei einer Suche mit Strg+F und schließt ihn, wenn sich im selben Accordion ein anderer öffnet. Wechselt die Website ihre Seiten ohne Neuladen, öffnet der Browser bei einem Link nichts. Dann öffnet die Komponente den Bereich, dessen `id` in der Adresse steht. Hält jemand die Eingabetaste gedrückt, zählt nur der erste Druck.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfDisclosure(
    expanded: Boolean,
    onExpandedChange: (Boolean) -> Unit,
    title: String,
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
)
```

```kotlin
var showsExplanation by rememberSaveable {
    mutableStateOf(false)
}

DbfDisclosure(
    expanded = showsExplanation,
    onExpandedChange = { showsExplanation = it },
    title = "Was ist eine Audiodeskription?",
) {
    Text("Eine Stimme beschreibt, was im Bild zu sehen ist.")
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/disclosure_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/disclosure_light.png" alt="Zwei Fragen, unter der zweiten steht die Antwort" width="360" height="516"></picture></div><figcaption class="example-caption">Eine Disclosure in einer Android-App, geschlossen und offen. Das Symbol steht am Ende der Zeile.</figcaption></figure>

- Material&nbsp;3 hat dafür keine fertige Komponente. Der Titel ist eine Zeile mit `Modifier.clickable(role = Role.Button)`, mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`).
- Damit TalkBack den Zustand kennt, setzt die Zeile die Aktionen `expand` oder `collapse` in `Modifier.semantics`. Wie TalkBack das ansagt, ist auf einem Gerät noch zu prüfen.
- Das Symbol steht in Apps am Ende der Zeile, wie in den Listen von Android: Material Symbols `keyboard_arrow_down`, offen `keyboard_arrow_up`, mit `contentDescription = null`. Hat ein langes Wort daneben keinen Platz, steht es unter den Wörtern. Das kommt bei großer Schrift auf einem Smartphone vor und in einer schmalen Spalte.
- Der Titel steht in Semibold und in der Farbe `link`, auf Bändern und in Notices in der Linkfarbe der Fläche (`LocalDbfSurface`).
- Der Bereich erscheint ohne Bewegung, also ohne `AnimatedVisibility`.

## Schnittstelle: SwiftUI

```swift
public struct DbfDisclosure<Content: View>: View {
    public init(
        _ title: LocalizedStringKey,
        isExpanded: Binding<Bool>? = nil,
        @ViewBuilder content: @escaping () -> Content
    )
}
```

```swift
DbfDisclosure("Was ist eine Audiodeskription?") {
    Text("Eine Stimme beschreibt, was im Bild zu sehen ist.")
}
```

- Grundlage ist `DisclosureGroup` mit einem eigenen `DisclosureGroupStyle`. Der Stil von iOS gibt dem Symbol die Akzentfarbe der App, auch wenn `.tint()` eine andere setzt (siehe [Quellen](#quellen)). Auf dem betonten Band wäre es kaum zu sehen.
- VoiceOver bekommt über `.accessibilityRepresentation` die `DisclosureGroup` von iOS und erfährt von ihr, ob der Bereich offen ist. Auf einem Gerät ist das noch zu prüfen.
- Das Symbol steht am Ende der Zeile und kommt von iOS: `chevron.forward`, solange der Bereich geschlossen ist, und `chevron.down`, wenn er offen ist. Es dreht sich nicht, denn auch hier ist der Bereich sofort da.
- Titel und Symbol stehen in der Farbe `link`, der Titel in Semibold. Unter dem Finger oder einem Zeiger ändern sie sich wie im Web.
- Ohne `isExpanded` merkt sich die Komponente den Zustand selbst.
- Die Zeile ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Titel und Symbol, auch unter dem Zeiger. Bänder und Notices setzen beide Rollen neu. |
| `--dbf-tint-hover` | Anteil der Linkfarbe, 0,08, in der Fläche unter dem Zeiger |
| `--dbf-color-role-border-control`, `--dbf-border-control` | Farbe und Breite der Linie vor dem Bereich |
| `--dbf-target-web`; in Compose `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), in SwiftUI `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindesthöhe der Trefferfläche |
| `--dbf-text-measure-reading` | Größte Breite des Bereichs |
| `--dbf-icon-scale-default`, `icon-expand`, `icon-collapse` | Größe und Form der Symbole „Aufklappen“ und „Zuklappen“ |

## Verwandte Komponenten

- [Accordion](/komponenten/accordion){lang=en} – für mehrere Bereiche untereinander
- [Popover](/komponenten/popover){lang=en} – öffnet sich neben einem Button und verschiebt nichts
- [Navigation](/komponenten/navigation) – mit eigenen Gruppen zum Aufklappen
- [Dropdown](/komponenten/dropdown) – klappt eine Liste auf, aus der man etwas wählt
- [Text Field](/komponenten/text-field){lang=en} – mit einem Hilfetext, der immer zu sehen ist
- [Symbole](/marke/symbole) – die Symbole „Aufklappen“ und „Zuklappen“
- [Tree](/komponenten/tree){lang=en} – für Links auf mehreren Ebenen, etwa Dateien in Ordnern
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Details](https://design-system.service.gov.uk/components/details/){lang=en} – nur für das, was manche brauchen; einige klicken nicht auf den Titel, weil sie denken, dass sie dann die Seite verlassen.
- GOV.UK Design System (2026): [Accordion](https://design-system.service.gov.uk/components/accordion/){lang=en} – nicht alle bemerken, dass sich etwas aufklappen lässt.
- Google (2026): [Modern Web Guidance: Accordion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/accordion){lang=en}. <span lang="en">Chrome for Developers</span> – das Symbol gehört direkt neben den Titel, auch für Menschen, die den Bildschirm vergrößern.
- Laubheimer, Budiu (2020): [Accordion Icons: Which Signifiers Work Best?](https://www.nngroup.com/articles/accordion-icons/){lang=en} <span lang="en">Nielsen Norman Group</span> – Untersuchung mit 136 Menschen auf Smartphones.
- W3C (2026): [Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
- O’Hara (2022): [The details and summary elements, again](https://www.scottohara.me/blog/2022/09/12/details-summary.html){lang=en} – wie Screenreader einen Titel ansagen, was ohne das Dreieck des Browsers fehlt und was `role="button"` in Safari bewirkt.
- NV Access (2026): [Deutsche Übersetzung von NVDA](https://github.com/nvaccess/nvda/blob/master/source/locale/de/LC_MESSAGES/nvda.po) – mit den Wörtern „Schalter“, „eingeklappt“ und „ausgeklappt“.
- WebKit (2021): [iOS VoiceOver doesn’t correctly announce expanded state of details element if summary has display: inline-block](https://bugs.webkit.org/show_bug.cgi?id=230408){lang=en}. Fehlerbericht, zuletzt bestätigt für iOS&nbsp;17.1, im Dezember 2026 noch offen.
- Mozilla (2026): [`<details>`: The Details disclosure element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details){lang=en} – welche Browser einen Bereich bei der Suche öffnen – und [`::details-content`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content){lang=en} – ab welcher Version CSS einen geschlossenen Bereich zeigen kann.
- Google (2026): [Semantics in Compose](https://developer.android.com/develop/ui/compose/accessibility/semantics){lang=en}.
- Apple (2026): [Disclosure controls](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls){lang=en}. <span lang="en">Human Interface Guidelines</span>, und [`DisclosureGroup`](https://developer.apple.com/documentation/swiftui/disclosuregroup){lang=en} in SwiftUI.
- Apple (2026): [DisclosureGroup chevron no longer responds to tint color](https://developer.apple.com/forums/thread/828613){lang=en}. <span lang="en">Apple Developer Forums</span> – Apple rät dort zu einem eigenen `DisclosureGroupStyle`.
