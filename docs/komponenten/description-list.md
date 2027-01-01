---
title: Description List
description: Eine Description List nennt zu jedem Namen einen Wert, etwa Ort, Kosten und Anmeldeschluss eines Termins. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Description List</span>

<p class="lead">Eine Description List ist eine Liste aus Namen und Werten, etwa Ort, Kosten und Anmeldeschluss eines Termins. Wer eine Angabe sucht, findet sie an ihrem Namen.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><!-- picture: facts-of-event --></div><figcaption class="example-caption">Vier Angaben zu einem erfundenen Termin. Was man sucht, steht in Semibold am Anfang.</figcaption></figure>

So sieht eine Description List auf ganzen Seiten aus: [Muster eines Termins](/muster/termine/websites-mit-der-tastatur-bedienen), [Muster eines Projekts](/muster/projekte/formulare-ohne-maus), [Muster einer Newsletter-Seite](/muster/newsletter).

## Wann verwenden

- Für Angaben, nach denen Menschen entscheiden, etwa Ort und Kosten eines Termins
- Für einen Steckbrief: Stand und Lizenz eines Projekts, Thema und Datum eines Beitrags
- Für Begriffe, die je eine kurze Erklärung brauchen, etwa „Untertitel“ und „Gebärdensprache“ bei einem Termin
- Für Antworten, die man vor dem Absenden noch einmal prüft und ändern kann

## Wann nicht verwenden

- Für mehrere Dinge mit denselben Angaben, die man vergleicht: Nimm eine Tabelle, zum Filtern und Sortieren eine [Data Table](/komponenten/data-table).
- Für wenige kurze Angaben, die man auch ohne Namen versteht, etwa Uhrzeit und Ort: Nimm eine [Zeile mit Angaben](/digital/bausteine#angaben-facts).
- Für Links mit je einer Beschreibung: Nimm das [Verzeichnis](/digital/bausteine#verzeichnis-entry-list).
- Für Schritte in einer festen Reihenfolge: Nimm die [Schritte](/digital/bausteine#schritte-steps).
- Für lange Antworten, die nur wenige brauchen: Nimm eine [Disclosure](/komponenten/disclosure).

## Anatomie

1. Name (<span lang="en">name</span>): sagt in wenigen Wörtern, worum es geht, ohne Doppelpunkt
2. Wert (<span lang="en">value</span>): steht unter seinem Namen
3. Antwort (<span lang="en">answer</span>), auf Wunsch: der Teil des Werts, den man sucht, in Semibold am Anfang
4. Link zum Ändern (<span lang="en">change</span>), auf Wunsch: steht unter dem Wert

## Varianten

### Untereinander {#untereinander}

<figure class="example"><div class="example-stage"><!-- picture: facts-of-newsletter --></div><figcaption class="example-caption">Drei Angaben zu einem Newsletter, untereinander und ohne Hervorhebung.</figcaption></figure>

Das ist die übliche Form. Sie passt in eine schmale Spalte neben einem Text und zu Werten aus ganzen Sätzen.

### In Spalten {#in-spalten}

In einem breiten Fenster stehen so die Angaben zum Termin ganz oben auf dieser Seite. Die Liste bildet so viele Spalten, wie nebeneinander passen. Das lohnt sich, wenn man alles zusammen sehen will, bevor man sich entscheidet.

Dagegen spricht: Lange Werte machen die Paare verschieden hoch, und das Auge springt. Nimm diese Form nur für kurze Werte.

Neben einer Überschrift haben zwei Spalten Platz. Von drei Paaren stünde dort das letzte allein. Gib der Liste dann die ganze Breite der Seite, oder stell die Paare untereinander.

### Begriffe mit Erklärung {#begriffe}

<figure class="example"><div class="example-stage"><!-- picture: terms-of-event --></div><figcaption class="example-caption">Vier Begriffe zur Barriere&shy;freiheit eines Termins, jeder mit einer kurzen Erklärung.</figcaption></figure>

Hier sucht man den Namen selbst, etwa „Gebärdensprache“. Deshalb hat er die Größe und die Farbe des Textes. Darunter steht, was genau damit gemeint ist.

### Zum Ändern {#zum-aendern}

<figure class="example"><div class="example-stage vp-raw"><!-- picture: facts-to-change --></div><figcaption class="example-caption">Ein Name, den man ändern kann, und eine Adresse, deren Änderung noch geprüft wird.<span class="example-on-paper"> Auf Papier fehlen die Links zum Ändern.</span></figcaption></figure>

Unter dem Wert steht ein Link, der sagt, was er ändert: „Name ändern“, nicht nur „Ändern“. So ist er auch klar, wenn jemand mit einem Screenreader von Link zu Link geht. Am anderen Ende der Zeile fiele er mehr auf. Wer den Bildschirm vergrößert, sähe ihn dort aber nicht.

In so einer Liste steht jeder kurze Wert in Semibold. Sonst wären die Links auffälliger als das, was sie ändern. Ein längerer Text bleibt in Regular, etwa eine Antwort aus einer [Text Area](/komponenten/text-area), und jeder Absatz bekommt ein eigenes `<p>`. Wären alle Zeilen kräftig, fiele nichts mehr auf.

Muss der Verein eine Änderung erst prüfen, stehen beide Werte da: der alte wie bisher, darunter der neue mit einem [Badge](/komponenten/badge). Ein Satz sagt, was bis dahin gilt.

Links zum Ändern stehen auch auf der Seite, auf der man [seine Antworten prüft](/layouts/formular-in-schritten#pruefen). Eine Description List mit solchen Links gibt es nur für Websites und Apps im Browser.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Schrift des Namens | 16&#8239;px, Semibold |
| Schrift des Werts | 18&#8239;px, die Antwort in Semibold |
| Schrift eines Begriffs | 18&#8239;px, Semibold |
| Abstand zwischen Name und Wert | 4&#8239;px |
| Abstand zwischen zwei Paaren | 24&#8239;px |
| Abstand zwischen zwei Spalten | 40&#8239;px |
| Abstand zu einem Button darunter | 48&#8239;px |
| Breite einer Spalte | mindestens 14&#8239;rem |
| Breite eines Werts | höchstens die Lesebreite, etwa 70 Zeichen |

## Wo sie steht

Eine Description List steht auf der Seite, auf beiden Bändern und in einer Card. Sie bringt keine eigene Fläche mit. Auf dem ruhigen Band haben die Namen die Farbe des Textes, weil ihr Grau dort zu schwach wäre.

## Zustände

Eine Description List liest man nur, sie hat keine Zustände. Links darin verhalten sich wie alle [Links im Text](/komponenten/link).

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus sind die Namen hellgrau und die Antworten fast weiß.
- Wer mehr Kontrast einstellt, sieht auch die Namen in einer kräftigeren Farbe.
- In den Kontrastmodi von Windows haben Namen und Werte dieselbe Farbe. Größe und Schriftstärke unterscheiden sie weiter.
- Auf Papier bleibt jedes Paar zusammen auf einer Seite. Links zum Ändern fehlen dort.

## Verhalten

- In Spalten liest man Zeile für Zeile, wie in einem Text. Im HTML ist die Reihenfolge dieselbe.
- In einem schmalen Fenster stehen alle Paare untereinander.
- Lange Werte brechen um. Nichts wird gekürzt.

## Barrierefreiheit

### Name, Rolle und Zustand

- Die Liste ist ein `<dl>`, jeder Name ein `<dt>`, jeder Wert ein `<dd>`. So wissen Programme, welcher Wert zu welchem Namen gehört.
- Jedes Paar steht in einem `<div>`. Es hält Name und Wert auch in Spalten und auf Papier zusammen.
- Screenreader sagen solche Listen verschieden an: JAWS zählt die Paare, NVDA jeden Namen und jeden Wert, TalkBack nennt gar keine Liste (Roselli 2025). Deshalb muss jeder Name für sich allein klar sein. Er steht immer direkt vor seinem Wert.
- Eine Rolle (`role`) bekommt die Liste nicht. Rollen für solche Listen standen nur in einem Entwurf (Roselli 2025).

### Zielgröße

Die Liste selbst bedient man nicht. Steht in einem Wert ein Link allein in seiner Zeile, bekommt das `<dd>` die Klasse `.record-link`. Dann ist der Link eine Trefferfläche von 44&#8239;px Höhe. Sie reicht etwas in die Zeile des Namens hinein, der Fokusrahmen bleibt am Link.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Name `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wert und Begriff `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Antwort `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name und Wert `anthracite` auf dem ruhigen Band `blue-75` | hell | 11,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wert und Begriff `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Antwort `neutral-50` auf `neutral-950` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.12 Textabstand, 2.4.6 Überschriften und Beschriftungen, 2.5.5 Zielgröße (erweitert).

## Inhaltliche Richtlinien

- Nimm als Namen das Wort, nach dem Menschen suchen: „Kosten“, nicht „Konditionen“.
- Beginne mit der Antwort und erkläre sie danach: „Online. Den Link bekommst du nach der Anmeldung.“
- In Semibold steht nur die Antwort, nicht ihre Erklärung. Ist alles kräftig, fällt nichts mehr auf.
- Was am häufigsten entscheidet, steht zuerst.
- Sag auch, was es nicht gibt, wenn jemand damit rechnen könnte: „Eine Fassung in Leichter Sprache können wir für diesen Termin nicht anbieten.“
- Lass keinen Wert leer und setz keinen Strich, denn beides könnte auch ein Fehler sein. Schreib „keine Angabe“ oder lass das ganze Paar weg.
- Werden es viele Paare, bilde Gruppen und gib jeder eine Überschrift.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Kosten“, darunter „Keine“ | „Kosten“, darunter ein Strich |
| „Anmelden bis“, darunter „Mittwoch, 7.&nbsp;April“ | „Frist“, darunter „siehe unten“ |
| „Barrierefreiheit“, darunter „Untertitel, Gebärdensprache“ | „Barrierefreiheit“, darunter „ja“ |
| Eine Tabelle für drei Termine, die man vergleicht | Drei Listen nebeneinander |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse | Element | Wirkung |
| --- | --- | --- |
| `.description-list` | `<dl>` | Die Liste. Jedes Paar steht in einem `<div>` mit `<dt>` und `<dd>`. |
| `.description-list-in-columns` | mit `.description-list` | So viele Spalten, wie nebeneinander passen |
| `.description-list-of-terms` | mit `.description-list` | Die Namen in Größe und Farbe des Textes |
| `.record-link` | `<dd>` | Ein Wert, in dem ein Link allein in seiner Zeile steht. Darunter darf noch Text folgen, etwa die Zeiten einer Telefonnummer. |
| `.change-link` | mit `.record-link` | Ein Link unter dem Wert, der zum Ändern führt. Auf Papier fehlt er. |

Die Antwort steht in einem `<strong>`.

<!-- sample: facts-of-newsletter -->

```html
<dl class="description-list">
  <div>
    <dt>Wie oft</dt>
    <dd>Einmal im Monat, nie öfter</dd>
  </div>
  <div>
    <dt>Von wem</dt>
    <dd>Digitale Barrierefreiheit e.V.</dd>
  </div>
  <div>
    <dt>Abbestellen</dt>
    <dd>Mit einem Link am Ende jeder Ausgabe</dd>
  </div>
</dl>
```

<!-- sample: facts-of-event -->

```html
<dl class="description-list description-list-in-columns">
  <div>
    <dt>Wo</dt>
    <dd>
      <strong>Online</strong><br>
      Den Link bekommst du nach der Anmeldung.
    </dd>
  </div>
  <div>
    <dt>Anmelden bis</dt>
    <dd>
      <strong>Mittwoch, 7.&nbsp;April</strong><br>
      Noch 12 Plätze sind frei.
    </dd>
  </div>
  <div>
    <dt>Kosten</dt>
    <dd><strong>Keine</strong></dd>
  </div>
  <div>
    <dt>Barrierefreiheit</dt>
    <dd>
      <strong>Untertitel, Gebärdensprache</strong>
    </dd>
  </div>
</dl>
```

Der Link zum Ändern steht in einem eigenen `<dd>` unter dem Wert, der Wert selbst in einem `<strong>`:

<!-- sample: facts-to-change -->

```html
<dl class="description-list">
  <div>
    <dt>Name</dt>
    <dd><strong>Kim Beispiel</strong></dd>
    <dd class="record-link change-link">
      <a href="/leihregal/ausweis-beantragen/name/aendern">Name
        ändern</a>
    </dd>
  </div>
  <div>
    <dt>Adresse</dt>
    <dd>
      <strong>Musterweg 5<br>12345 Musterstadt</strong>
    </dd>
  </div>
  <div>
    <dt>Neue Adresse<span class="badge-separator">, </span><span
        class="badge">Wird geprüft</span></dt>
    <dd>
      <strong>Nebenweg 7<br>12345 Musterstadt</strong><br>
      Bis wir die neue Adresse geprüft haben, gilt die alte.
    </dd>
    <dd class="record-link change-link">
      <a
        href="/leihregal/ausweis-beantragen/adresse/aendern">Neue
        Adresse ändern</a>
    </dd>
  </div>
</dl>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfDescriptionList` und `DbfDescription`

```vue-html
<DbfDescriptionList columns>
  <DbfDescription name="Wo">
    <strong>Online</strong><br />
    Den Link bekommst du nach der Anmeldung.
  </DbfDescription>
  <DbfDescription name="Kosten">
    <strong>Keine</strong>
  </DbfDescription>
</DbfDescriptionList>
```

```ts
// DbfDescriptionList
const { columns = false, terms = false } = defineProps<{
  columns?: boolean
  terms?: boolean
}>()

defineSlots<{ default(): unknown }>()

// DbfDescription
const { name, onlyLink = false } = defineProps<{
  name?: string
  onlyLink?: boolean
}>()

defineSlots<{
  default(): unknown
  name?(): unknown
  change?(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `columns` | Prop der Liste | `boolean` | `false` | Stellt die Paare in Spalten nebeneinander |
| `terms` | Prop der Liste | `boolean` | `false` | Für Begriffe mit einer Erklärung |
| `default` | Slot der Liste | – | – | Die Paare, jedes ein `DbfDescription` |
| `name` | Prop des Paars | `string` | – | Der Name. Pflicht, wenn der Slot `name` leer ist; fehlen beide, warnt die Komponente beim Entwickeln. |
| `onlyLink` | Prop des Paars | `boolean` | `false` | Im Wert steht ein Link allein in seiner Zeile und wird eine Trefferfläche von 44&#8239;px |
| `default` | Slot des Paars | – | – | Pflicht. Der Wert, mit der Antwort in einem `<strong>` |
| `name` | Slot des Paars | – | – | Der Name, wenn er mehr als Text enthält, etwa ein Wort in einer anderen Sprache. Er ersetzt den Prop `name`. |
| `change` | Slot des Paars | – | – | Ein Link unter dem Wert, der zum Ändern führt (siehe [Zum Ändern](#zum-aendern)). Auf Papier fehlt er. |

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfDescription(
    name: String,
    modifier: Modifier = Modifier,
    answer: String? = null,
    url: String? = null,
    text: String? = null,
    term: Boolean = false,
)
```

```kotlin
Column(verticalArrangement = Arrangement.spacedBy(24.dp)) {
    DbfDescription(
        name = "Wo",
        answer = "Online",
        text = "Den Link bekommst du nach der Anmeldung.",
    )
    DbfDescription(
        name = "Telefon",
        answer = "+49 911 4779424-0",
        url = "tel:+4991147794240",
        text = "freitags von 12 bis 16 Uhr",
    )
}
```

- Ein Paar ist ein Element (`semantics(mergeDescendants = true)`). TalkBack liest Name und Wert in einem Zug.
- Mit `url` ist die Antwort ein Link, zum Beispiel zu einer Telefonnummer (`tel:`) oder E-Mail-Adresse (`mailto:`). Sie steht dann als [`DbfLink` in Jetpack Compose](/komponenten/link#schnittstelle-jetpack-compose) da, mindestens 48&#8239;dp hoch, und ist für TalkBack ein eigenes Element.
- In der App stehen alle Paare untereinander.

## Schnittstelle: SwiftUI

```swift
public struct DbfDescription: View {
    public init(
        _ name: LocalizedStringKey,
        answer: LocalizedStringKey? = nil,
        destination: URL? = nil,
        text: LocalizedStringKey? = nil,
        isTerm: Bool = false
    )
}
```

```swift
VStack(alignment: .leading, spacing: 24) {
    DbfDescription(
        "Wo",
        answer: "Online",
        text: "Den Link bekommst du nach der Anmeldung."
    )
    DbfDescription(
        "Telefon",
        answer: "+49 911 4779424-0",
        destination: URL(string: "tel:+4991147794240"),
        text: "freitags von 12 bis 16 Uhr"
    )
}
```

- Grundlage ist `LabeledContent`. Ein eigener `LabeledContentStyle` setzt den Namen über den Wert.
- VoiceOver liest ein Paar als ein Element (`.accessibilityElement(children: .combine)`), mit dem Namen zuerst.
- Mit `destination` ist die Antwort ein [`DbfLink` in SwiftUI](/komponenten/link#schnittstelle-swiftui), mindestens 44&#8239;pt hoch. Solche Paare fasst die Komponente nicht zusammen: VoiceOver liest den Namen, dann den Link, dann den Text.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text-muted` | Namen |
| `--dbf-color-role-text` | Werte und Begriffe |
| `--dbf-color-role-heading` | Antworten |
| `--dbf-text-size-small`, `--dbf-text-size-body` | Schrift der Namen, Schrift der Werte und Begriffe |
| `--dbf-text-measure-reading` | Lesebreite der Werte |
| `--dbf-target-web` | Mindesthöhe eines Links, der allein einen Wert bildet, 44&#8239;px |

## Verwandte Komponenten

- [Collection](/komponenten/collection){lang=en} – eine Liste von Einträgen, die zu eigenen Seiten führen
- [Data Table](/komponenten/data-table){lang=en} – viele Datensätze mit denselben Angaben
- [Disclosure](/komponenten/disclosure){lang=en} – Antworten, die nur wenige brauchen
- [Termine](/layouts/termine), [Projekte](/layouts/projekte), [Newsletter](/layouts/newsletter) und [Formular in Schritten](/layouts/formular-in-schritten) – ganze Seiten mit einer Description List
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK (2026): [Summary list](https://design-system.service.gov.uk/components/summary-list/){lang=en} – solche Listen sind für die wichtigsten Angaben gedacht, nicht für Tabellen oder einfache Aufzählungen.
- Roselli (2025): [Updated Brief Note on Description List Support](https://adrianroselli.com/2025/01/updated-brief-note-on-description-list-support.html){lang=en} – wie Screenreader ein `<dl>` vorlesen.
