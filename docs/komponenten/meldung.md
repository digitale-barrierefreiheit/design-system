---
title: Meldung
description: Die Meldung sagt, dass etwas schiefging, Vorsicht nötig ist, etwas wissenswert ist, geklappt hat oder wichtig ist – immer mit Farbe, Symbol und Wort. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Meldung

<p class="lead">Eine Meldung sagt dir, dass etwas schiefging, Vorsicht nötig ist, etwas wissenswert ist oder geklappt hat. Die fünfte Art ist für Botschaften des Vereins: Sie sagt, dass etwas wichtig ist. Jede Meldung zeigt ihre Art dreifach: mit Farbe, Symbol und Wort.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern.

<figure class="example"><div class="example-stage"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung zum Server ist abgebrochen. Deine Eingaben bleiben erhalten. Versuch es in ein paar Minuten noch einmal.</p></div></div><figcaption class="example-caption">Eine Fehlermeldung mit Art, Titel und Text.</figcaption></figure>

## Wann verwenden

Nimm eine Meldung, wenn eine Person etwas wissen muss, das über den normalen Inhalt hinausgeht:

- nach einer Aktion, um das Ergebnis zu melden: Es hat geklappt, oder es hat nicht geklappt
- vor einer Aktion, die Folgen hat, die man nicht rückgängig machen kann
- für eine Zusatzinformation, die an dieser Stelle hilft
- für eine Botschaft des Vereins, die alle sehen sollen, etwa eine Frist oder eine verlegte Veranstaltung

## Wann nicht verwenden

- Für Fehler in einem einzelnen Formularfeld: Die Fehlermeldung steht direkt am Feld. Eine Meldung oben im Formular fasst die Fehler nur zusammen. Textfeld und Fehlerübersicht sind noch in Planung.
- Für Werbung, Spendenaufrufe oder Einladungen: Dafür gibt es das betonte Band mit einem Aufruf. Eine Meldung ist kein Werbeplatz. Wer sie zu oft sieht, übersieht sie, wenn es darauf ankommt.
- Für Zitate und hervorgehobene Sätze: Dafür gibt es das Zitat und die Markierung in den [Bausteinen](/digital/bausteine).
- Für kurze Einblendungen am Rand des Bildschirms, sogenannte Toasts: Sie folgen in einer späteren Etappe. Auch sie verschwinden nie von selbst.
- „Wichtig“ in einem Formular oder neben einer Fehlermeldung: Die dunkle Fläche zöge den Blick vom Fehler weg. Eine Botschaft des Vereins steht oben auf der Seite, ein Fehler dort, wo er passiert ist.
- Mehrere Meldungen untereinander: Fasse sie zu einer zusammen. Drei Meldungen untereinander sagen: Hier ist alles dringend.

## Anatomie

<figure class="example"><div class="example-stage"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung zum Server ist abgebrochen. Deine Eingaben bleiben erhalten.</p><div class="actions"><button type="button" class="button-secondary">Noch einmal senden</button></div></div></div><figcaption class="example-caption">Eine Meldung mit allen Teilen: Leiste, Fläche, Symbol, Art, Titel, Text und Aktion.</figcaption></figure>

1. Leiste (bar): 4&#8239;px breit, am Anfang der Meldung, in der Farbe der Art. Wie beim Zitat hebt die Leiste die Meldung vom übrigen Text ab.
2. Fläche (surface): leicht getönt in der Farbe der Art. Im dunklen Modus ist sie Neutral 900, bei der Art „Wichtig“ Blau 900.
3. Symbol (icon): steht vor der Art, in der Farbe der Art.
4. Art (label): das Wort „Fehler“, „Achtung“, „Hinweis“, „Erledigt“ oder „Wichtig“. Es ist gebaut wie eine Dachzeile: klein, in Semibold und in Großbuchstaben. Wo eine Dachzeile ihren Streifen hat, steht hier das Symbol. Ist der Titel eine Überschrift, steht das Wort in ihr (siehe [Verhalten](#verhalten)).
5. Titel (title), optional: was passiert ist, in einem Satz.
6. Text (content): was jetzt zu tun ist. Er darf Links und Listen enthalten.
7. Aktionen (actions), optional: Buttons oder Links unter dem Text, etwa „Noch einmal senden“.

Die englischen Namen in Klammern sind die Namen in allen Schnittstellen.

## Varianten

Es gibt fünf Arten. Jede hat eine Farbe, ein Symbol und ein Wort. Farbe und Fläche allein sagen nie, was los ist. Wir haben die Farben am Rechner für alle Formen der Farbsehschwäche geprüft: Keine Farbwahl hält alle Arten für alle Menschen auseinander. Darum gilt immer **Farbe + Symbol + Wort**.

| Art und Klasse | Symbol | Wort | Wofür |
| --- | --- | --- | --- |
| Fehler<br>`.notice-error` | Kreuz im Kreis | „Fehler“ | Etwas hat nicht geklappt. Die Person muss etwas tun oder warten. |
| Warnung<br>`.notice-warning` | Ausrufezeichen im Dreieck | „Achtung“ | Eine Aktion hat Folgen, die man nicht rückgängig machen kann. |
| Hinweis<br>`.notice-info` | „i“ im Kreis | „Hinweis“ | Eine Zusatzinformation, die an dieser Stelle hilft. |
| Erfolg<br>`.notice-success` | Haken im Kreis | „Erledigt“ | Eine Aktion hat geklappt. |
| Wichtig<br>`.notice-important` | Sprechblase aus dem Logo mit Ausrufezeichen | „Wichtig“ | Eine Botschaft des Vereins, die alle sehen sollen. Höchstens eine pro Seite. |

<figure class="example"><div class="example-stage"><div class="stack"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung zum Server ist abgebrochen. Deine Eingaben bleiben erhalten.</p></div><div class="notice notice-warning"><p class="notice-label">Achtung</p><p class="notice-title">Du löschst dein Konto.</p><p>Deine Anmeldungen zu Veranstaltungen werden ebenfalls gelöscht. Das lässt sich nicht rückgängig machen.</p></div><div class="notice notice-info"><p class="notice-label">Hinweis</p><p class="notice-title">Du kannst den Antrag auch auf Papier stellen.</p><p>Lade den <a class="file-link" href="#varianten">Mitgliedsantrag <span class="file-link-details">(PDF, 120&#8239;KB)</span></a> herunter und schick ihn per Post an die Geschäftsstelle.</p></div><div class="notice notice-success"><p class="notice-label">Erledigt</p><p class="notice-title">Dein Antrag ist angekommen.</p><p>Du bekommst in den nächsten Tagen eine Bestätigung per E-Mail.</p></div><div class="notice notice-important"><p class="notice-label">Wichtig</p><p class="notice-title">Die Mitgliederversammlung findet online statt.</p><p>Am 14.&nbsp;März um 18&nbsp;Uhr. Den Link zur Teilnahme bekommst du eine Woche vorher per E-Mail. <a href="#varianten">Tagesordnung ansehen</a></p></div></div></div><figcaption class="example-caption">Die fünf Arten untereinander: Fehler, Warnung, Hinweis, Erfolg und Wichtig.</figcaption></figure>

### Warum „Wichtig“ marineblau ist

„Wichtig“ ist die Stimme des Vereins. Darum trägt diese Art Blau und Gelb wie das Logo: eine marineblaue Fläche mit gelber Leiste und gelbem Symbol. Gelb steht bei uns ohnehin für das, was hervorgehoben ist – wie die Markierung im Text. Eine Warnfarbe ist Gelb nie, Warnungen bekommen Bernstein.

Im hellen Modus hebt sich „Wichtig“ durch die dunkle Fläche von den vier hellen Arten ab. Das sehen auch Menschen, die Farben nicht unterscheiden können. Im dunklen Modus tragen Symbol und Wort den Unterschied. Das Symbol ist die Sprechblase aus dem Logo mit einem Ausrufezeichen. Dieses Symbol gibt es nur bei „Wichtig“.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Über Farbe und Symbol der Art „Wichtig“ entscheidet der Verein (Entscheidung D&#8209;040). Die Alternative wäre ein eigenes Violett.</p>

## Größen und Abstände

Es gibt eine Größe. Die Meldung ist so breit wie ihr Platz im Layout. Ihr Text wird nie breiter als eine gut lesbare Zeile (Lesebreite). Innen hat sie oben und unten 20&#8239;px Abstand und an den Seiten 16&#8239;px, damit lange Wörter auch auf schmalen Bildschirmen Platz haben. Ab 640&#8239;px Bildschirmbreite sind es 24&#8239;px oben und unten und 28 bis 32&#8239;px an den Seiten. Zwischen Art, Titel und Text liegen 8&#8239;px.

Das Symbol ist 24&#8239;px groß und wächst mit der Schrift. Eine Meldung hat keine feste Höhe: Bei 200&#8239;% Textgröße wird sie höher, nichts wird abgeschnitten.

## Zustände

Eine Meldung selbst hat keine Zustände wie „Zeiger darüber“ oder „gedrückt“. Links und Buttons in ihr haben ihre eigenen Zustände und passen sich der Fläche an: Auf den getönten Flächen sind Links marineblau, auf „Wichtig“ weiß.

Eine Meldung bleibt stehen, bis ihr Anlass vorbei ist. Eine Fehlermeldung verschwindet, wenn der Fehler behoben ist. Ein Button zum Schließen für Hinweise und Erfolgsmeldungen folgt in der nächsten Etappe, zusammen mit dem Tooltip für Buttons, die nur ein Symbol zeigen.

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus ist die Fläche Neutral 900. Leiste und Symbol nehmen die hellen Statusfarben, etwa Rot 300. „Wichtig“ wird Blau 900 mit Gelb.
- In den Kontrastmodi von Windows entfällt die Fläche. Ein Rahmen in der Systemfarbe hält die Meldung zusammen, Leiste und Symbol erscheinen in der Systemtextfarbe. Das Wort sagt weiterhin, um welche Art es geht.
- Im Druck bleiben Fläche, Leiste und Symbol erhalten, denn sie tragen Bedeutung. „Wichtig“ wird auf Papier weiß mit anthrazitfarbener Leiste. Eine Meldung wird nie über zwei Seiten getrennt.

## Verhalten

Wie eine Meldung sich verhält, hängt davon ab, wann sie erscheint.

### Die Meldung steht beim Laden schon auf der Seite

Dann ist sie normaler Inhalt und braucht keine ARIA-Rolle (`role`). Steht sie für sich, etwa „Wichtig“ oben auf einer Seite, wird ihr Titel eine Überschrift (`<h2 class="notice-title">`). Das Wort der Art steht dann in der Überschrift. So finden Menschen mit Screenreader die Meldung über die Liste der Überschriften, mit ihrer Art: „Wichtig: Die Mitgliederversammlung findet online statt.“

### Die Meldung erscheint nach einer Aktion

Dann muss der Screenreader sie vorlesen, ohne dass jemand danach sucht:

- Fehler, die sofort Aufmerksamkeit brauchen, stehen in einem Bereich mit `role="alert"`. Der Screenreader unterbricht dafür, was er gerade vorliest.
- Alle anderen Meldungen stehen in einem Bereich mit `role="status"`. Der Screenreader liest sie vor, sobald er fertig ist.
- Der Bereich steht schon beim Laden leer im HTML. Das Skript schreibt die Meldung erst hinein, wenn sie gebraucht wird. Fügt das Skript den Bereich zusammen mit der Meldung ein, lesen manche Screenreader sie nicht vor.
- Der Fokus bleibt, wo er ist. Wer gerade tippt, wird nicht herausgerissen.

### Das Formular wurde mit Fehlern abgeschickt

Dann steht oben im Formular eine Fehlerübersicht, und der Fokus springt auf sie (`tabindex="-1"`). Sie nennt jeden Fehler und verlinkt auf das Feld. Diese Fehlerübersicht wird eine eigene Komponente.

### Für alle Meldungen

Meldungen verschwinden nie von selbst. Wer langsam liest, eine Vergrößerung nutzt oder gerade woanders hinschaut, würde sie sonst verpassen. Bewegung gibt es nicht: Meldungen erscheinen ohne Animation.

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Link oder Button in der Meldung. Die Meldung selbst bekommt keinen Fokus. Nur die Fehlerübersicht bekommt ihn, wenn ein Formular mit Fehlern abgeschickt wurde. |
| Eingabetaste, Leertaste | Wie bei Links und Buttons üblich |

## Barrierefreiheit

### Farbe, Symbol und Wort

Das Wort der Art steht im Text der Meldung. Screenreader lesen es vor: „Fehler. Der Antrag wurde nicht gesendet.“ Je nach Browser bekommen sie das Wort in Großbuchstaben, so wie es auf dem Bildschirm steht. Darum ist es immer ein ganzes Wort, nie eine Abkürzung. Das Symbol hilft beim Sehen und ist für Screenreader verborgen, denn das Wort sagt dasselbe. Die Farbe ist die dritte Hilfe, nie die einzige.

### Kontraste

Text, Art und Titel stehen in der normalen Textfarbe. Auf ihrer eigenen getönten Fläche erreichen die Statusfarben nur 6,2 bis 6,9&#8239;:&#8239;1, weniger als die 7&#8239;:&#8239;1, die wir für Text verlangen. Darum färben sie nur Leiste und Symbol.

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | --- | --- |
| Text (Anthrazit) auf den getönten Flächen | hell | 11,7 bis 12,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links (Marineblau) auf den getönten Flächen | hell | 9,6 bis 9,9&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Leiste und Symbol auf ihrer Fläche (Rot, Bernstein, Blau, Grün 700) | hell | 6,2 bis 6,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Text (Hellgrau) auf Neutral 900 | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links (Blau 300) auf Neutral 900 | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Leiste und Symbol auf Neutral 900 (Rot, Bernstein, Blau, Grün 300) | dunkel | 7,3 bis 9,2&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Weiß auf Marineblau („Wichtig“) | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Gelb auf Marineblau („Wichtig“) | hell | 8,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Weiß und Gelb auf Blau 900 („Wichtig“) | dunkel | 14,2 und 11,5&#8239;:&#8239;1 | 7&#8239;:&#8239;1 und 3&#8239;:&#8239;1 |

Diese Werte prüfen die automatischen Tests bei jeder Änderung, für alle fünf Flächen, auch für Links, Buttons und Fokusrahmen in der Meldung.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erweitert), 1.4.11 Nicht-Text-Kontrast, 2.2.1 Zeiteinteilung anpassbar, 2.2.4 Unterbrechungen, 3.3.1 Fehlererkennung, 3.3.3 Fehlerempfehlung, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Der Titel sagt, was passiert ist, in einem Satz: „Der Antrag wurde nicht gesendet.“
- Der Text sagt, was die Person jetzt tun kann: „Versuch es in ein paar Minuten noch einmal.“ Wenn es nichts zu tun gibt, sag auch das.
- Fehler sind Sache des Systems, nicht der Person (Prinzip 8). Also nicht „Du hast eine ungültige Eingabe gemacht“, sondern „Die Postleitzahl hat fünf Ziffern. Bitte prüfe sie.“
- Ruhig bleiben: kein „Ups!“, keine Witze, keine Ausrufezeichen. Wer gerade einen Fehler erlebt, will eine Lösung, keine Unterhaltung.
- Kurz bleiben: Titel und ein bis zwei Sätze. Was länger ist, gehört auf eine eigene Seite, auf die die Meldung verlinkt.
- Nimm die festen Wörter für die Art. Bei Erfolg darf das Wort genauer sein, etwa „Gespeichert“ oder „Gesendet“.
- Ein Fehlercode steht am Ende in Klammern, damit man ihn bei Rückfragen nennen kann: „(Fehlercode 503)“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Fehler“ mit Symbol und Titel „Der Antrag wurde nicht gesendet.“ | Nur ein roter Rahmen um das Formular |
| Eine Meldung, die drei Fehler zusammenfasst | Drei Meldungen übereinander |
| Die Meldung bleibt stehen, bis der Fehler behoben ist | Die Meldung verschwindet nach fünf Sekunden |
| Ein leerer Bereich mit `role="status"` steht im HTML, das Skript füllt ihn | Das Skript fügt den Bereich samt Meldung ein |
| `role="alert"` nur für dringende Fehler | `role="alert"` für jede Erfolgsmeldung |
| „Wichtig“ für eine verlegte Mitgliederversammlung | „Wichtig“ für einen Spendenaufruf |
| „Die Postleitzahl hat fünf Ziffern.“ | „Ungültige Eingabe!“ |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.notice` | Die Meldung. Immer zusammen mit genau einer Art. |
| `.notice-error`, `.notice-warning`, `.notice-info`, `.notice-success`, `.notice-important` | Die Art: Fläche, Leiste, Symbol und Farbrollen für den Inhalt |
| `.notice-label` | Das Wort der Art mit dem Symbol davor. In einer Überschrift steht es als `<span>` in ihr. |
| `.notice-title` | Der Titel, auch auf `<h2>` bis `<h4>`; er behält die Größe der Meldung. Als Überschrift enthält er das Wort der Art. |
| `.actions` | Reihe aus Buttons oder Links unter dem Text |
| `role="status"`, `role="alert"` | Nur auf dem Bereich, in den ein Skript Meldungen schreibt |

```html
<!-- Steht beim Laden auf der Seite -->
<div class="notice notice-important">
  <h2 class="notice-title">
    <span class="notice-label">Wichtig<span class="visually-hidden">:</span></span>
    Die Mitgliederversammlung findet online statt.
  </h2>
  <p>Am 14.&nbsp;März um 18&nbsp;Uhr. <a href="/mitgliederversammlung">Tagesordnung ansehen</a></p>
</div>

<!-- Erscheint nach einer Aktion: Der Bereich steht leer im HTML … -->
<div role="status" id="meldungen"></div>

<!-- … und das Skript schreibt die Meldung hinein. -->
<div role="status" id="meldungen">
  <div class="notice notice-success">
    <p class="notice-label">Erledigt</p>
    <p class="notice-title">Dein Antrag ist angekommen.</p>
    <p>Du bekommst in den nächsten Tagen eine Bestätigung per E-Mail.</p>
  </div>
</div>

<!-- Dringender Fehler, mit Aktion -->
<div role="alert" id="fehler">
  <div class="notice notice-error">
    <p class="notice-label">Fehler</p>
    <p class="notice-title">Der Antrag wurde nicht gesendet.</p>
    <p>Die Verbindung zum Server ist abgebrochen. Deine Eingaben bleiben erhalten.</p>
    <div class="actions">
      <button type="button" class="button-secondary">Noch einmal senden</button>
    </div>
  </div>
</div>
```

Die Rolle steht auf dem äußeren Bereich, nicht auf der Meldung. So bleibt der Bereich bestehen, auch wenn die Meldung wechselt oder verschwindet.

## Schnittstelle: Vue und Nuxt

Die folgenden Beispiele beschreiben die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfNotice`

```vue
<DbfNotice v-model:open="sendFailed" type="error" live="assertive"
  title="Der Antrag wurde nicht gesendet.">
  Die Verbindung zum Server ist abgebrochen. Deine Eingaben bleiben erhalten.
  <template #actions>
    <DbfButton variant="secondary" @click="send">Noch einmal senden</DbfButton>
  </template>
</DbfNotice>
```

```ts
const {
  type,
  title,
  label,
  headingLevel,
  live = 'off',
} = defineProps<{
  type: 'error' | 'warning' | 'info' | 'success' | 'important'
  title?: string
  label?: string
  headingLevel?: 2 | 3 | 4
  live?: 'off' | 'polite' | 'assertive'
}>()

const open = defineModel<boolean>('open', { default: true })

defineSlots<{
  default(): any
  actions?(): any
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `type` | Prop | `'error' \| 'warning' \| 'info' \| 'success' \| 'important'` | – | Pflicht. Die Art; `error` ergibt `.notice-error` und so weiter |
| `title` | Prop | `string` | – | Der Titel |
| `label` | Prop | `string` | Wort der Art | Ein genaueres Wort, etwa „Gespeichert“ statt „Erledigt“. Es muss die Art eindeutig nennen. |
| `headingLevel` | Prop | `2 \| 3 \| 4` | – | Macht den Titel zur Überschrift `<h2>` bis `<h4>`, wenn die Meldung für sich steht. Das Wort der Art steht dann in der Überschrift. |
| `live` | Prop | `'off' \| 'polite' \| 'assertive'` | `'off'` | `polite` ergibt `role="status"`, `assertive` ergibt `role="alert"` auf einem Bereich um die Meldung |
| `open` | Model | `boolean` | `true` | Ob die Meldung zu sehen ist. Mit `live` bleibt der Bereich auch bei `false` im DOM; nur die Meldung darin erscheint und verschwindet. |
| `default` | Slot | – | – | Der Text |
| `actions` | Slot | – | – | Buttons oder Links unter dem Text |

Steuere eine Meldung mit `live` über `v-model:open`, nicht mit `v-if` an der Komponente. Mit `v-if` würde der Bereich zusammen mit der Meldung eingefügt, und manche Screenreader würden sie nicht vorlesen.

Einen Timer, der die Meldung schließt, gibt es bewusst nicht.

## Schnittstelle: Jetpack Compose

Die folgenden Beispiele beschreiben die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

```kotlin
enum class DbfNoticeType { Error, Warning, Info, Success, Important }

@Composable
fun DbfNotice(
    type: DbfNoticeType,
    modifier: Modifier = Modifier,
    title: String? = null,
    label: String = dbfNoticeLabel(type),
    liveRegion: LiveRegionMode? = null,
    actions: (@Composable RowScope.() -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
)
```

```kotlin
DbfNotice(
    type = DbfNoticeType.Error,
    title = "Der Antrag wurde nicht gesendet.",
    liveRegion = LiveRegionMode.Assertive,
    actions = {
        DbfButton(onClick = { viewModel.send() }, variant = DbfButtonVariant.Secondary) {
            Text("Noch einmal senden")
        }
    },
) {
    Text("Die Verbindung zum Server ist abgebrochen. Deine Eingaben bleiben erhalten.")
}
```

- Material&nbsp;3 hat keine Komponente für Meldungen. `DbfNotice` baut auf `Surface` auf, mit den Farben aus den Tokens, etwa `DbfTokens.LightRoles.errorSurface` und `DbfTokens.DarkRoles.errorSurface`.
- Die Leiste ist 4&#8239;dp breit (`DbfTokens.Sizes.borderAccent`) und steht am Anfang. `Start` folgt der Leserichtung.
- `liveRegion` lässt TalkBack Änderungen vorlesen: `Polite` für die meisten Meldungen, `Assertive` nur für dringende Fehler.
- Wort der Art und Titel bilden zusammen die Überschrift: ein Element um beide mit `Modifier.semantics(mergeDescendants = true) { heading() }`. Das Symbol hat `contentDescription = null`, denn das Wort der Art steht im Text.
- Das Symbol ist 1,5-mal so groß wie die Schrift der Art (`DbfTokens.Icon.scaleStatus`), also in `sp`, damit es mit der Schrift wächst. Es kommt als `ImageVector` aus denselben SVG-Dateien wie im Web.
- Die Schrift ist in `sp` gesetzt und wächst bis 200&#8239;%. Die Meldung hat keine feste Höhe.

## Schnittstelle: SwiftUI

Die folgenden Beispiele beschreiben die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

```swift
DbfNotice(.error, title: "Der Antrag wurde nicht gesendet.") {
    Text("Die Verbindung zum Server ist abgebrochen. Deine Eingaben bleiben erhalten.")
} actions: {
    DbfButton("Noch einmal senden", variant: .secondary) { model.send() }
}
```

```swift
public enum DbfNoticeType { case error, warning, info, success, important }

public struct DbfNotice<Content: View, Actions: View>: View {
    public init(_ type: DbfNoticeType,
                title: LocalizedStringKey? = nil,
                label: LocalizedStringKey? = nil,
                @ViewBuilder content: () -> Content,
                @ViewBuilder actions: () -> Actions = { EmptyView() })
}
```

- Die Fläche ist immer deckend, nie Liquid Glass.
- Die Leiste liegt mit `.overlay(alignment: .leading)` am Anfang. `Leading` folgt der Leserichtung.
- Wort der Art und Titel bilden zusammen die Überschrift: `.accessibilityElement(children: .combine)` und `.accessibilityAddTraits(.isHeader)` um beide. Das Symbol bekommt `.accessibilityHidden(true)`.
- Erscheint eine Meldung nach einer Aktion, liest VoiceOver sie über `AccessibilityNotification.Announcement` vor, mit dem Wort der Art am Anfang: „Fehler: Der Antrag wurde nicht gesendet.“ Dringende Fehler bekommen dabei die hohe Priorität (`accessibilitySpeechAnnouncementPriority = .high`).
- Schrift und Symbol wachsen mit Dynamic Type, das Symbol über `@ScaledMetric(relativeTo: .body)`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-error`, `-warning`, `-info`, `-success`, `-important` | Leiste und Symbol |
| `--dbf-color-role-error-surface`, `-warning-surface`, `-info-surface`, `-success-surface`, `-important-surface` | Fläche |
| `--dbf-color-role-text` | Art, Titel und Text |
| `--dbf-color-role-calm-link` | Links auf den getönten Flächen |
| `--dbf-color-role-emphasis-text`, `--dbf-color-role-emphasis-link`, `--dbf-color-role-emphasis-action` | Text, Links und Buttons der Art „Wichtig“ |
| `--dbf-border-accent` | Leiste, 4&#8239;px |
| `--dbf-border-hairline` | Rahmen in den Kontrastmodi |
| `--dbf-text-size-small`, `--dbf-text-tracking-caps` | Wort der Art |
| `--dbf-icon-scale-status`, `icon-status-error` bis `icon-status-important` | Größe und Form des Symbols, 1,5-mal so groß wie das Wort der Art |
| `--dbf-text-measure-reading` | Lesebreite des Textes |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens) und bei den [Statusfarben](/marke/farben#statusfarben).

## Verwandte Komponenten

- [Button](/komponenten/button) – für Aktionen in einer Meldung
- [Symbole](/marke/symbole) – die fünf Symbole der Arten
- Textfeld – zeigt Fehler direkt am Feld (geplant)
- Fehlerübersicht – fasst die Fehler eines Formulars zusammen (geplant)
- Toast – kurze Rückmeldung am Bildschirmrand (geplant)
- [Bausteine für Seiten](/digital/bausteine) – das Zitat, dessen Leiste die Meldung aufgreift, und das betonte Band für Aufrufe
- [Alle Komponenten](/komponenten/)

## Quellen

- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 4.1.3 [Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 1.4.1 [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.2.1 [Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.3.3 [Error Suggestion](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html){lang=en}.
- W3C (2023): [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/), Rollen `alert` und `status`.
- Mozilla (2026): [ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions){lang=en}.
- GOV.UK Design System (2026): [Notification banner](https://design-system.service.gov.uk/components/notification-banner/){lang=en} und [Error summary](https://design-system.service.gov.uk/components/error-summary/){lang=en}.
- Google (2026): [Semantics in Compose](https://developer.android.com/develop/ui/compose/accessibility/semantics){lang=en}.
- Apple (2026): [`AccessibilityNotification.Announcement`](https://developer.apple.com/documentation/accessibility/accessibilitynotification/announcement).
