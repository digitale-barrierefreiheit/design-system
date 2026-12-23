---
title: Notice
description: Die Notice sagt, dass etwas schiefging, Vorsicht nötig ist, etwas wissenswert ist, geklappt hat oder wichtig ist – immer mit Farbe, Symbol und Wort. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Notice</span>

<p class="lead">Eine Notice ist eine Meldung auf der Seite. Sie sagt dir, dass etwas schiefging, Vorsicht nötig ist, etwas wissenswert ist oder geklappt hat. Die fünfte Art ist für Botschaften des Vereins: Sie sagt, dass etwas wichtig ist. Jede Notice zeigt ihre Art dreifach: mit Farbe, Symbol und Wort.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern.

<figure class="example"><div class="example-stage"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten. Versuch es in ein paar Minuten noch einmal.</p></div></div><figcaption class="example-caption">Eine Notice der Art „Fehler“ mit Titel und Text.</figcaption></figure>

## Wann verwenden

Nimm eine Notice, wenn eine Person etwas wissen muss, das über den normalen Inhalt hinausgeht:

- nach einer Aktion, um das Ergebnis zu melden: Es hat geklappt, oder es hat nicht geklappt
- vor einer Aktion, die Folgen hat, die man nicht rückgängig machen kann
- für eine Zusatzinformation, die an dieser Stelle hilft
- für eine Botschaft des Vereins, die alle sehen sollen, etwa eine Frist oder eine verlegte Veranstaltung

## Wann nicht verwenden

- Für Fehler in einem einzelnen Formularfeld: Die Fehlermeldung steht direkt am Feld, wie beim [Text Field](/komponenten/text-field). Eine Notice oben im Formular fasst die Fehler nur zusammen. Diese Übersicht ist eine eigene Komponente, die [Error Summary](/komponenten/error-summary).
- Für Werbung, Spendenaufrufe oder Einladungen: Dafür gibt es das betonte Band mit einem Aufruf. Eine Notice ist kein Werbeplatz. Wer sie zu oft sieht, übersieht sie, wenn es darauf ankommt.
- Für Zitate und hervorgehobene Sätze: Dafür gibt es das Zitat und die Markierung in den [Bausteinen](/digital/bausteine).
- Für kurze Einblendungen am Rand des Bildschirms, sogenannte Toasts: Sie folgen in einer späteren Etappe. Auch sie verschwinden nie von selbst.
- „Wichtig“ in einem Formular oder neben einer Fehlermeldung: Eine Botschaft des Vereins steht oben auf der Seite, ein Fehler dort, wo er passiert ist.
- Mehrere Notices untereinander: Fasse sie zu einer zusammen. Drei Notices untereinander sagen: Hier ist alles dringend.

## Anatomie

<figure class="example"><div class="example-stage"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.</p><div class="actions"><button type="button" class="button-secondary">Noch einmal senden</button></div></div></div><figcaption class="example-caption">Eine Notice mit allen Teilen: Leiste, Fläche, Symbol, Art, Titel, Text und Aktion.</figcaption></figure>

1. Leiste (<span lang="en">bar</span>): 4&#8239;px breit, am Anfang der Notice, in der Farbe der Art. Wie beim Zitat hebt die Leiste die Notice vom übrigen Text ab.
2. Fläche (<span lang="en">surface</span>): leicht getönt in der Farbe der Art, bei „Wichtig“ Neutral 50, ein sehr helles Grau. Im dunklen Modus ist sie bei allen Arten Neutral 900.
3. Symbol (<span lang="en">icon</span>): steht vor der Art, in der Farbe der Art.
4. Art (<span lang="en">label</span>): das Wort „Fehler“, „Achtung“, „Hinweis“, „Erledigt“ oder „Wichtig“. Es ist gebaut wie eine Dachzeile: klein, in Semibold und in Großbuchstaben. Wo eine Dachzeile ihren Streifen hat, steht hier das Symbol. Ist der Titel eine Überschrift, steht das Wort in ihr (siehe [Verhalten](#verhalten)).
5. Titel (<span lang="en">title</span>), optional: was passiert ist, in einem Satz.
6. Text (<span lang="en">content</span>): was jetzt zu tun ist. Er darf Links und Listen enthalten.
7. Aktionen (<span lang="en">actions</span>), optional: Buttons oder Links unter dem Text, etwa „Noch einmal senden“.

## Varianten

Es gibt fünf Arten. Jede hat eine Farbe, ein Symbol und ein Wort. Farbe und Fläche allein sagen nie, was los ist. Wir haben die Farben am Rechner für alle Formen der Farbsehschwäche geprüft: Keine Farbwahl hält alle Arten für alle Menschen auseinander. Darum gilt immer **Farbe + Symbol + Wort**.

| Art und Klasse | Symbol | Wort | Wofür |
| --- | --- | --- | --- |
| Fehler<br>`.notice-error` | Kreuz im Kreis | „Fehler“ | Etwas hat nicht geklappt. Die Person muss etwas tun oder warten. |
| Warnung<br>`.notice-warning` | Ausrufezeichen im Dreieck | „Achtung“ | Eine Aktion hat Folgen, die man nicht rückgängig machen kann. |
| Hinweis<br>`.notice-info` | „i“ im Kreis | „Hinweis“ | Eine Zusatzinformation, die an dieser Stelle hilft. |
| Erfolg<br>`.notice-success` | Haken im Kreis | „Erledigt“ | Eine Aktion hat geklappt. |
| Wichtig<br>`.notice-important` | Sprechblase aus dem Logo mit Ausrufezeichen | „Wichtig“ | Eine Botschaft des Vereins, die alle sehen sollen. Höchstens eine pro Seite. |

<figure class="example"><div class="example-stage"><div class="stack"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.</p></div><div class="notice notice-warning"><p class="notice-label">Achtung</p><p class="notice-title">Du löschst dein Konto.</p><p>Deine Anmeldungen zu Veranstaltungen werden ebenfalls gelöscht. Das lässt sich nicht rückgängig machen.</p></div><div class="notice notice-info"><p class="notice-label">Hinweis</p><p class="notice-title">Du kannst den Antrag auch auf Papier stellen.</p><p>Lade den <a class="file-link" href="https://digitale-barrierefreiheit.org/files/mitgliedsantrag.pdf">Mitgliedsantrag <span class="file-link-details">(PDF, 96&#8239;KB)</span></a> herunter und schick ihn unterschrieben an den Vorstand.</p></div><div class="notice notice-success"><p class="notice-label">Erledigt</p><p class="notice-title">Dein Antrag ist angekommen.</p><p>Der Vorstand entscheidet darüber.</p></div><div class="notice notice-important"><p class="notice-label">Wichtig</p><p class="notice-title">Die Mitgliederversammlung ist verlegt.</p><p>Sie findet am 18.&nbsp;März um 18&nbsp;Uhr statt. Die neue Einladung mit der Tagesordnung bekommst du spätestens zwei Wochen vorher.</p></div></div></div><figcaption class="example-caption">Die fünf Arten untereinander: Fehler, Warnung, Hinweis, Erfolg und Wichtig.</figcaption></figure>

### Die Farben von „Wichtig“

„Wichtig“ ist die Stimme des Vereins. Darum tragen Leiste und Symbol Farben der Marke: im hellen Modus und auf Papier Marineblau, im dunklen Modus das Gelb aus dem Logo. Die Fläche ist im hellen Modus Neutral 50, ein sehr helles Grau, im dunklen Modus wie bei allen Arten Neutral 900. So bleibt „Wichtig“ ebenso ruhig wie die anderen Notices. Grau ist die Fläche, weil getönte Flächen in Rot, Bernstein, Blau und Grün schon den anderen vier Arten gehören. Gelb ist bei uns nie eine Warnfarbe, Warnungen bekommen Bernstein.

Wer Farben nicht unterscheiden kann, erkennt „Wichtig“ an Symbol und Wort. Das Symbol ist die Sprechblase aus dem Logo mit einem Ausrufezeichen. Dieses Symbol gibt es nur bei „Wichtig“.

Die Farben von „Wichtig“ hat der Verein so beschlossen (Entscheidung D&#8209;040). Eine erste Fassung mit marineblauer Fläche war neben den blassen Flächen der anderen Arten zu kräftig.

## Größen und Abstände

Es gibt eine Größe. Die Notice ist so breit wie ihr Platz im Layout. In einem Formular ist sie nur so breit wie die Felder (Vorschlag D&#8209;081). Der Text der Notice wird nie breiter als eine gut lesbare Zeile (Lesebreite). Innen hat die Notice oben und unten 20&#8239;px Abstand und an den Seiten 16&#8239;px, damit lange Wörter auch auf schmalen Bildschirmen Platz haben. Ab 640&#8239;px Bildschirmbreite sind es 24&#8239;px oben und unten und 28 bis 32&#8239;px an den Seiten. In Fenstern unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, sind es an den Seiten 0,5&#8239;rem. Passen Symbol und Art dort nicht in eine Zeile, steht das Symbol über der Art. Zwischen Art, Titel und Text liegen 8&#8239;px.

Das Symbol ist 24&#8239;px groß und wächst mit der Schrift. Eine Notice hat keine feste Höhe: Bei 200&#8239;% Textgröße wird sie höher, nichts wird abgeschnitten.

## Zustände

Eine Notice selbst hat keine Zustände wie „Zeiger darüber“ oder „gedrückt“, und weder „nicht verfügbar“ noch „schreibgeschützt“: Sie ist Text, den man nur liest. Links und Buttons in ihr haben ihre eigenen Zustände und passen sich der Fläche an. Links sind auf allen fünf Flächen marineblau (Blau 800), im dunklen Modus Blau 300. Unter dem Mauszeiger werden sie dunkler (Blau 900), im dunklen Modus weiß, und ihre Unterstreichung wird stärker.

Eine Notice bleibt stehen, bis ihr Anlass vorbei ist. Eine Notice der Art „Fehler“ verschwindet, wenn der Fehler behoben ist, bei einem Switch schon beim nächsten Versuch (Vorschlag D&#8209;081). Nur eine [Error Summary](/komponenten/error-summary) bleibt stehen, bis jemand das Formular wieder abschickt (Entscheidung D&#8209;068). Ein Button zum Schließen für Hinweise und Erfolgsmeldungen ist geplant, zusammen mit dem Tooltip für Buttons, die nur ein Symbol zeigen.

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus ist die Fläche Neutral 900. Leiste und Symbol nehmen die hellen Statusfarben, etwa Rot 300, bei „Wichtig“ das Gelb des Logos.
- In den Kontrastmodi von Windows entfällt die Fläche. Ein Rahmen in der Systemfarbe hält die Notice zusammen, Leiste und Symbol erscheinen in der Systemtextfarbe. Das Wort sagt weiterhin, um welche Art es geht.
- Im Druck bleiben Fläche, Leiste und Symbol erhalten, denn sie tragen Bedeutung. Eine Notice wird nie über zwei Seiten getrennt.

## Verhalten

Wie eine Notice sich verhält, hängt davon ab, wann sie erscheint.

### Die Notice steht beim Laden schon auf der Seite {#die-meldung-steht-beim-laden-schon-auf-der-seite}

Dann ist sie normaler Inhalt und braucht keine ARIA-Rolle (`role`). Steht sie für sich, etwa „Wichtig“ oben auf einer Seite, wird ihr Titel eine Überschrift (`<h2 class="notice-title">`). Das Wort der Art steht dann in der Überschrift. So finden Menschen mit Screenreader die Notice über die Liste der Überschriften, mit ihrer Art: „Wichtig: Die Mitgliederversammlung findet online statt.“

### Die Notice erscheint nach einer Aktion {#die-meldung-erscheint-nach-einer-aktion}

Dann muss der Screenreader sie vorlesen, ohne dass jemand danach sucht:

- Fehler, die sofort Aufmerksamkeit brauchen, stehen in einem Bereich mit `role="alert"`. Der Screenreader unterbricht dafür, was er gerade vorliest.
- Alle anderen Notices stehen in einem Bereich mit `role="status"`. Der Screenreader liest sie vor, sobald er fertig ist.
- Der Bereich steht schon beim Laden leer im HTML. Das Skript schreibt die Notice erst hinein, wenn sie gebraucht wird. Fügt das Skript den Bereich zusammen mit der Notice ein, lesen manche Screenreader sie nicht vor.
- Der Fokus bleibt, wo er ist. Wer gerade tippt, wird nicht herausgerissen.

Auch wer auf den Bildschirm schaut, muss die Notice bemerken. Oft ist sie aber nicht ganz zu sehen, vor allem auf einem Smartphone und bei großer Schrift. Dann scrollt das Skript zuerst zum Button oder Feld, mit dem jemand die Aktion ausgelöst hat, und danach zur Notice (Entscheidung D&#8209;081). Nimm dafür beide Male `scrollIntoView({ block: 'nearest' })`. So ist auch der Button oder das Feld zu sehen, wenn das Fenster hoch genug ist.

Steht der Fokus in einem Feld, hat jemand dort die Eingabetaste gedrückt, und du scrollst zu diesem Feld. Sonst nennt dir das Ereignis den Button, beim Abschicken etwa `event.submitter`. Auf den Fokus allein kannst du dich nicht verlassen: In Safari bekommt ein Button keinen, wenn man ihn anklickt oder antippt.

Erscheint eine Notice dagegen von selbst, etwa weil beim Schreiben die Verbindung abbricht, scrollt die Seite nicht (Entscheidung D&#8209;081). Sonst könnte das Feld, in dem jemand gerade tippt, aus dem Bild rutschen. Ist die Notice beim nächsten Abschicken noch da, scrollt die Seite zu ihr (Vorschlag D&#8209;081).

### Das Formular wurde mit Fehlern abgeschickt

Dann steht oben im Formular eine Übersicht der Fehler, die Error Summary, und der Fokus springt auf sie (`tabindex="-1"`). Sie nennt jeden Fehler und verlinkt auf das Feld. Wie sie gebaut ist, steht auf der Seite [Error Summary](/komponenten/error-summary).

### Für alle Notices {#fur-alle-meldungen}

Notices verschwinden nie von selbst. Wer langsam liest, eine Vergrößerung nutzt oder gerade woanders hinschaut, würde sie sonst verpassen. Bewegung gibt es nicht: Notices erscheinen ohne Animation.

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Link oder Button in der Notice. Die Notice selbst bekommt keinen Fokus. Nur die Error Summary bekommt ihn, wenn ein Formular mit Fehlern abgeschickt wurde. |
| Eingabetaste, Leertaste | Wie bei Links und Buttons üblich |

## Barrierefreiheit

### Farbe, Symbol und Wort

Das Wort der Art steht im Text der Notice. Screenreader lesen es vor: „Fehler. Der Antrag wurde nicht gesendet.“ Je nach Browser bekommen sie das Wort in Großbuchstaben, so wie es auf dem Bildschirm steht. Darum ist es immer ein ganzes Wort, nie eine Abkürzung. Das Symbol hilft beim Sehen und ist für Screenreader verborgen, denn das Wort sagt dasselbe. Die Farbe ist die dritte Hilfe, nie die einzige.

### Kontraste

Text, Art und Titel stehen in der normalen Textfarbe. Auf ihrer eigenen getönten Fläche erreichen die Statusfarben nur 6,2 bis 6,9&#8239;:&#8239;1, weniger als die 7&#8239;:&#8239;1, die wir für Text verlangen. Darum färben sie nur Leiste und Symbol.

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Text `anthracite` auf den fünf Flächen | hell | 11,7 bis 12,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links `blue-800` auf den fünf Flächen | hell | 9,6 bis 9,9&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links unter dem Mauszeiger `blue-900` auf den fünf Flächen | hell | 12,6 bis 13,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Leiste und Symbol auf ihrer Fläche (`red-700`, `amber-700`, `blue-700`, `green-700`) | hell | 6,2 bis 6,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Leiste und Symbol von „Wichtig“ `blue-800` auf `neutral-50` | hell | 9,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Text `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links unter dem Mauszeiger `neutral-0` auf `neutral-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Leiste und Symbol (`red-300`, `amber-300`, `blue-300`, `green-300`) auf `neutral-900` | dunkel | 7,3 bis 9,2&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Leiste und Symbol von „Wichtig“ `yellow` auf `neutral-900` | dunkel | 11,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Diese Werte prüfen die automatischen Tests bei jeder Änderung, für alle fünf Flächen, auch für Links, Buttons und Fokusrahmen in der Notice.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.11 Nicht-Text-Kontrast, 2.2.1 Zeiteinteilung anpassbar, 2.2.4 Unterbrechungen, 3.3.1 Fehlererkennung, 3.3.3 Fehlerempfehlung, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Der Titel sagt, was passiert ist, in einem Satz: „Der Antrag wurde nicht gesendet.“
- Der Text sagt, was die Person jetzt tun kann: „Versuch es in ein paar Minuten noch einmal.“ Wenn es nichts zu tun gibt, sag auch das.
- Fehler sind Sache des Systems, nicht der Person (Prinzip 8). Also nicht „Du hast eine ungültige Eingabe gemacht“, sondern „Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.“
- Ruhig bleiben: kein „Ups!“, keine Witze, keine Ausrufezeichen. Wer gerade einen Fehler erlebt, will eine Lösung, keine Unterhaltung.
- Kurz bleiben: Titel und ein bis zwei Sätze. Was länger ist, gehört auf eine eigene Seite, auf die die Notice verlinkt.
- Nimm die festen Wörter für die Art. Bei Erfolg darf das Wort genauer sein, etwa „Gespeichert“ oder „Gesendet“.
- Ein Fehlercode steht am Ende in Klammern, damit man ihn bei Rückfragen nennen kann: „(Fehlercode 503)“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Fehler“ mit Symbol und Titel „Der Antrag wurde nicht gesendet.“ | Nur ein roter Rahmen um das Formular |
| Eine Notice, die drei Fehler zusammenfasst | Drei Notices übereinander |
| Die Notice bleibt stehen, bis der Fehler behoben ist | Die Notice verschwindet nach fünf Sekunden |
| Ein leerer Bereich mit `role="status"` steht im HTML, das Skript füllt ihn | Das Skript fügt den Bereich samt Notice ein |
| `role="alert"` nur für dringende Fehler | `role="alert"` für jede Erfolgsmeldung |
| „Wichtig“ für eine verlegte Mitgliederversammlung | „Wichtig“ für einen Spendenaufruf |
| „Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.“ | „Ungültige Eingabe!“ |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.notice` | Die Notice. Immer zusammen mit genau einer Art. |
| `.notice-error`, `.notice-warning`, `.notice-info`, `.notice-success`, `.notice-important` | Die Art: Fläche, Leiste, Symbol und Farbrollen für den Inhalt |
| `.notice-label` | Das Wort der Art mit dem Symbol davor. In einer Überschrift steht es als `<span>` in ihr. |
| `.notice-title` | Der Titel, auch auf `<h2>` bis `<h4>`; er behält die Größe der Notice. Als Überschrift enthält er das Wort der Art. |
| `.actions` | Reihe aus Buttons oder Links unter dem Text |
| `role="status"`, `role="alert"` | Nur auf dem Bereich, in den ein Skript Notices schreibt |

```html
<!-- Steht beim Laden auf der Seite -->
<div class="notice notice-important">
  <h2 class="notice-title">
    <span class="notice-label">Wichtig<span
      class="visually-hidden">:</span></span>
    Die Mitgliederversammlung ist verlegt.
  </h2>
  <p>
    Sie findet am 18.&nbsp;März um 18&nbsp;Uhr statt.
    Die neue Einladung mit der Tagesordnung bekommst
    du spätestens zwei Wochen vorher.
  </p>
</div>

<!-- Erscheint nach einer Aktion:
     Der Bereich steht leer im HTML … -->
<div role="status" id="meldungen"></div>

<!-- … und das Skript schreibt die Notice hinein. -->
<div role="status" id="meldungen">
  <div class="notice notice-success">
    <p class="notice-label">Erledigt</p>
    <p class="notice-title">Dein Antrag ist angekommen.</p>
    <p>Der Vorstand entscheidet darüber.</p>
  </div>
</div>

<!-- Dringender Fehler, mit Aktion -->
<div role="alert" id="fehler">
  <div class="notice notice-error">
    <p class="notice-label">Fehler</p>
    <p class="notice-title">
      Der Antrag wurde nicht gesendet.
    </p>
    <p>
      Die Verbindung ist abgebrochen.
      Deine Eingaben bleiben erhalten.
    </p>
    <div class="actions">
      <button type="button" class="button-secondary">
        Noch einmal senden
      </button>
    </div>
  </div>
</div>
```

Die Rolle steht auf dem äußeren Bereich, nicht auf der Notice. So bleibt der Bereich bestehen, auch wenn die Notice wechselt oder verschwindet. Bei einer Error Summary steht die Rolle dagegen innen, denn außen liegt der Fokus (siehe [Name, Rolle und Fokus der Error Summary](/komponenten/error-summary#name-rolle-und-fokus)).

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfNotice`

```vue-html
<DbfNotice
  v-model:open="sendFailed"
  type="error"
  live="assertive"
  title="Der Antrag wurde nicht gesendet.">
  Die Verbindung ist abgebrochen.
  Deine Eingaben bleiben erhalten.
  <template #actions>
    <DbfButton variant="secondary" @click="send">
      Noch einmal senden
    </DbfButton>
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
  type:
    'error' | 'warning' | 'info' | 'success' | 'important'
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
| `headingLevel` | Prop | `2 \| 3 \| 4` | – | Macht den Titel zur Überschrift `<h2>` bis `<h4>`, wenn die Notice für sich steht. Das Wort der Art steht dann in der Überschrift. |
| `live` | Prop | `'off' \| 'polite' \| 'assertive'` | `'off'` | `polite` ergibt `role="status"`, `assertive` ergibt `role="alert"` auf einem Bereich um die Notice |
| `open` | Model | `boolean` | `true` | Ob die Notice zu sehen ist. Mit `live` bleibt der Bereich auch bei `false` im DOM; nur die Notice darin erscheint und verschwindet. |
| `default` | Slot | – | – | Der Text |
| `actions` | Slot | – | – | Buttons oder Links unter dem Text |

Steuere eine Notice mit `live` über `v-model:open`, nicht mit `v-if` an der Komponente. Mit `v-if` würde der Bereich zusammen mit der Notice eingefügt, und manche Screenreader würden sie nicht vorlesen.

Einen Timer, der die Notice schließt, gibt es bewusst nicht.

## Schnittstelle: Jetpack Compose

```kotlin
enum class DbfNoticeType {
    Error,
    Warning,
    Info,
    Success,
    Important,
}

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
        DbfButton(
            onClick = { viewModel.send() },
            variant = DbfButtonVariant.Secondary,
        ) {
            Text("Noch einmal senden")
        }
    },
) {
    Text("Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.")
}
```

- Material&nbsp;3 hat keine Komponente für Meldungen. `DbfNotice` baut auf `Surface` auf, mit den Farben aus den Tokens, etwa `DbfTokens.LightRoles.errorSurface` und `DbfTokens.DarkRoles.errorSurface`.
- Die Leiste ist 4&#8239;dp breit (`DbfTokens.Sizes.borderAccent`) und steht am Anfang. `Start` folgt der Leserichtung.
- `liveRegion` lässt TalkBack Änderungen vorlesen: `Polite` für die meisten Notices, `Assertive` nur für dringende Fehler.
- Erscheint eine Notice nach einer Aktion, scrollt die App wie im Web zuerst zum Button oder Feld und dann zur Notice (Entscheidung D&#8209;081), mit `BringIntoViewRequester`.
- Wort der Art und Titel bilden zusammen die Überschrift: ein Element um beide mit `Modifier.semantics(mergeDescendants = true) { heading() }`. Das Symbol hat `contentDescription = null`, denn das Wort der Art steht im Text.
- Das Symbol ist 1,5&#8209;mal so groß wie die Schrift der Art (`DbfTokens.Icon.scaleStatus`), also in `sp`, damit es mit der Schrift wächst. Es kommt als `ImageVector` aus denselben SVG-Dateien wie im Web.
- Die Schrift ist in `sp` gesetzt und wächst bis 200&#8239;%. Die Notice hat keine feste Höhe.

## Schnittstelle: SwiftUI

```swift
DbfNotice(
    .error,
    title: "Der Antrag wurde nicht gesendet."
) {
    Text("Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.")
} actions: {
    DbfButton("Noch einmal senden", variant: .secondary) {
        model.send()
    }
}
```

```swift
public enum DbfNoticeType {
    case error, warning, info, success, important
}

public struct DbfNotice<
    Content: View,
    Actions: View
>: View {
    public init(
        _ type: DbfNoticeType,
        title: LocalizedStringKey? = nil,
        label: LocalizedStringKey? = nil,
        @ViewBuilder content: () -> Content,
        @ViewBuilder actions: () -> Actions = {
            EmptyView()
        }
    )
}
```

- Die Fläche ist immer deckend, nie Liquid Glass.
- Die Leiste liegt mit `.overlay(alignment: .leading)` am Anfang. `Leading` folgt der Leserichtung.
- Wort der Art und Titel bilden zusammen die Überschrift: `.accessibilityElement(children: .combine)` und `.accessibilityAddTraits(.isHeader)` um beide. Das Symbol bekommt `.accessibilityHidden(true)`.
- Erscheint eine Notice nach einer Aktion, liest VoiceOver sie über `AccessibilityNotification.Announcement` vor, mit dem Wort der Art am Anfang: „Fehler: Der Antrag wurde nicht gesendet.“ Dringende Fehler bekommen dabei die hohe Priorität (`accessibilitySpeechAnnouncementPriority = .high`).
- Erscheint eine Notice nach einer Aktion, scrollt die App wie im Web zuerst zum Button oder Feld und dann zur Notice (Entscheidung D&#8209;081), mit `ScrollViewReader`.
- Schrift und Symbol wachsen mit <span lang="en">Dynamic Type</span>, das Symbol über `@ScaledMetric(relativeTo: .body)`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-error`, `-warning`, `-info`, `-success`, `-important` | Leiste und Symbol |
| `--dbf-color-role-error-surface`, `-warning-surface`, `-info-surface`, `-success-surface`, `-important-surface` | Fläche |
| `--dbf-color-role-text` | Art, Titel und Text |
| `--dbf-color-role-calm-link`, `--dbf-color-role-calm-link-hover` | Links auf den Flächen aller fünf Arten, auch unter dem Mauszeiger |
| `--dbf-border-accent` | Leiste, 4&#8239;px |
| `--dbf-border-hairline` | Rahmen in den Kontrastmodi |
| `--dbf-text-size-small`, `--dbf-text-tracking-caps` | Wort der Art |
| `--dbf-icon-scale-status`, `icon-status-error` bis `icon-status-important` | Größe und Form des Symbols, 1,5&#8209;mal so groß wie das Wort der Art |
| `--dbf-text-measure-reading` | Lesebreite des Textes |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens) und bei den [Statusfarben](/marke/farben#statusfarben).

## Verwandte Komponenten

- [Button](/komponenten/button) – für Aktionen in einer Notice
- [Symbole](/marke/symbole) – die fünf Symbole der Arten
- [Text Field](/komponenten/text-field){lang=en} – zeigt Fehler direkt am Feld
- [Error Summary](/komponenten/error-summary){lang=en} – fasst die Fehler eines Formulars zusammen
- Toast – kurze Rückmeldung am Bildschirmrand (geplant)
- [Bausteine für Seiten](/digital/bausteine) – das Zitat, dessen Leiste die Notice aufgreift, und das betonte Band für Aufrufe
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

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
