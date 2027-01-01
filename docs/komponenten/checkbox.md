---
title: Checkbox
description: Mit Checkboxen wählst du aus wenigen Möglichkeiten alle aus, die zutreffen. Eine einzelne Checkbox steht für eine freiwillige Wahl oder eine Einwilligung. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Checkbox

<p class="lead">Eine Checkbox ist ein Kästchen, das du auswählst oder leer lässt. Mit mehreren Checkboxen sagst du, was zutrifft: eine Möglichkeit, mehrere oder alle. Mit einer einzelnen triffst du eine freiwillige Wahl oder willigst in etwas ein. Ein Häkchen zeigt, was ausgewählt ist.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><fieldset class="field-group" aria-describedby="checkbox-anliegen-hint"><legend class="field-legend">Warum meldest du dich bei uns?</legend><p class="field-hint" id="checkbox-anliegen-hint">Wähle alles aus, was zutrifft.</p><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="anliegen" value="barriere" aria-invalid="false" checked>Ich habe eine Barriere gefunden</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="anliegen" value="andere-form" aria-invalid="false">Ich brauche einen Inhalt in einer anderen Form</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="anliegen" value="anderes" aria-invalid="false">Etwas anderes</label></div></fieldset></div><figcaption class="example-caption">Eine Gruppe von Checkboxen mit Frage und Hilfetext. Jemand hat die erste Möglichkeit ausgewählt.</figcaption></figure>

## Wann verwenden

- Nimm Checkboxen für eine Frage mit wenigen Möglichkeiten, von denen mehrere zutreffen können.
- Nimm eine einzelne Checkbox für eine freiwillige Wahl oder eine Einwilligung.

## Wann nicht verwenden

- Darf nur eine Möglichkeit gewählt werden, nimmst du [Radio Buttons](/komponenten/radio-button).
- Für mehr als etwa 15 Möglichkeiten nimmst du eine [Selection List](/komponenten/selection-list), die eine Suche hat.
- Für eine Frage, auf die man mit Ja oder Nein antwortet, nimmst du ebenfalls Radio Buttons. Bei einer leeren Checkbox weiß man nicht, ob jemand Nein meint oder die Frage übersehen hat.
- Für eine Erklärung, die alle abgeben müssen, nimmst du keine Checkbox, etwa für die Zusage, den Mitgliedsbeitrag zu zahlen. Sie steht als Satz über dem Button, der das Formular abschickt: Wer abschickt, gibt sie ab. Eine Checkbox, die alle auswählen müssen, wäre nur ein Schritt mehr.
- Eine Einwilligung ist nie eine solche Erklärung. Sie bleibt freiwillig und bekommt ihre eigene Checkbox (Artikel&nbsp;7 Absatz&nbsp;4 und Erwägungsgrund&nbsp;43 der Datenschutz-Grundverordnung).
- Für kurze Möglichkeiten ohne Hilfetext, etwa Wochentage, kannst du auch [Toggle Buttons](/komponenten/toggle-button#in-einem-formular) nehmen.
- Für etwas, das sofort gilt, nimmst du keine Checkbox. Direkt neben einem Inhalt steht ein [Toggle Button](/komponenten/toggle-button), etwa für die Untertitel eines Videos. In einer Liste von Einstellungen steht ein [Switch](/komponenten/switch).
- Frag nur, was du wirklich brauchst: Jede Frage kostet Zeit und Kraft.

## Anatomie

<figure class="example"><div class="example-stage"><fieldset class="field-group" aria-describedby="checkbox-anatomie-hint"><legend class="field-legend">Warum meldest du dich bei uns?</legend><p class="field-hint" id="checkbox-anatomie-hint">Wähle alles aus, was zutrifft.</p><p class="field-error" id="checkbox-anatomie-error">Fehler: Wähle aus, warum du dich meldest.</p><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="anliegen-anatomie" value="barriere" aria-invalid="true" aria-describedby="checkbox-anatomie-error">Ich habe eine Barriere gefunden</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="anliegen-anatomie" value="andere-form" aria-invalid="true" aria-describedby="checkbox-anatomie-error checkbox-anatomie-form-hint">Ich brauche einen Inhalt in einer anderen Form</label><p class="field-choice-hint" id="checkbox-anatomie-form-hint">Zum Beispiel in Leichter Sprache.</p><label class="field-choice"><input class="field-checkbox" type="checkbox" name="anliegen-anatomie" value="anderes" aria-invalid="true" aria-describedby="checkbox-anatomie-error">Etwas anderes</label></div></fieldset></div><figcaption class="example-caption">Eine Gruppe nach einer Prüfung, mit Leiste, Gruppenbeschriftung, Hilfetext, Fehlermeldung und drei Möglichkeiten, die zweite mit Hilfetext.</figcaption></figure>

1. Gruppenbeschriftung (<span lang="en">legend</span>): stellt die Frage, auf die die Möglichkeiten antworten. Bei einer einzelnen Checkbox nennt sie das Thema. Sie steht in Semibold über der Gruppe.
2. Zusatz „(freiwillig)“ (<span lang="en">optional</span>), nur bei einer freiwilligen Gruppe: steht am Ende der Gruppenbeschriftung, in Regular.
3. Hilfetext (<span lang="en">hint</span>), optional: ein kurzer Satz, etwa „Wähle alles aus, was zutrifft.“
4. Fehlermeldung (<span lang="en">error</span>), nur nach einer Prüfung: wie beim [Text Field](/komponenten/text-field), mit dem Symbol „Fehler“ und dem Wort „Fehler:“.
5. Möglichkeit (<span lang="en">choice</span>): Kästchen und Beschriftung nebeneinander. Die ganze Möglichkeit ist die Trefferfläche für Klick und Fingertipp.
6. Kästchen (<span lang="en">checkbox</span>): ein Quadrat von 24&#8239;px mit einem Rahmen von 2&#8239;px. Seine Ecken sind gerade, wie beim Text Field: Rund ist im Design-System nur, was auch im Logo rund ist. Ausgewählt füllt sich das Kästchen in der Farbe für Aktionen und zeigt ein Häkchen.
7. Beschriftung (<span lang="en">label</span>): sagt, was man auswählt, in Regular.
8. Hilfetext zur Möglichkeit (<span lang="en">choice hint</span>), optional: ein kurzer Satz unter der Beschriftung, in der Farbe für Nebentext.
9. Leiste (<span lang="en">bar</span>), nur bei einem Fehler: 4&#8239;px breit, in der Farbe für Fehler. Sie reicht von der Gruppenbeschriftung bis zum Ende der Gruppe und hängt im Rand, wie beim Text Field.

Gruppenbeschriftung, Hilfetext und Fehlermeldung stehen über den Möglichkeiten, in dieser Reihenfolge, wie beim Text Field. Das Kästchen steht neben der ersten Zeile seiner Beschriftung, auch wenn sie umbricht.

## Varianten

### Gruppe von Checkboxen

Mehrere Möglichkeiten zu einer Frage. Der Hilfetext „Wähle alles aus, was zutrifft.“ sagt, dass mehr als eine Antwort möglich ist.

Muss man in der Gruppe etwas auswählen, braucht sie eine Möglichkeit für alle, auf die keine andere zutrifft, etwa „Etwas anderes“. Sonst käme nicht weiter, wer zu keiner Möglichkeit passt. Gibt es so eine Möglichkeit nicht, machst du die Gruppe freiwillig.

### Einzelne Checkbox

Mit einer einzelnen Checkbox trifft jemand eine freiwillige Wahl oder willigt in etwas ein. Auch sie steht in einer Gruppe: Die Gruppenbeschriftung nennt das Thema, der Hilfetext erklärt, was daraus folgt. Die Beschriftung der Checkbox ist die Erklärung selbst, auch wenn sie ein ganzer Satz ist.

<figure class="example"><div class="example-stage"><fieldset class="field-group"><legend class="field-legend">Angaben zu Behinderung und Gesundheit <span class="field-optional">(freiwillig)</span></legend><p class="field-hint" id="checkbox-einwilligung-hint">Du kannst die Einwilligung jederzeit widerrufen. Ab dann nutzen wir diese Angaben nicht mehr.</p><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="einwilligung-gesundheit" value="ja" aria-invalid="false" aria-describedby="checkbox-einwilligung-hint">Ich willige ein, dass der Verein meine Angaben zu Behinderung und Gesundheit nutzt, um meine Interessen besser zu vertreten.</label></div></fieldset></div><figcaption class="example-caption">Eine einzelne Checkbox für eine freiwillige Einwilligung. Die Texte folgen der Datenschutzerklärung des Vereins.</figcaption></figure>

Muss man eine einzelne Checkbox auswählen, bekommt sie `aria-required="true"`, wie ARIA es vorsieht. Ob Screenreader das bei einer Checkbox ansagen, ist noch zu prüfen: Chrome zeigt den Zustand in seinen Entwicklerwerkzeugen bei keiner Checkbox, auch nicht beim HTML-Attribut `required`. Dass man sie auswählen muss, erkennt man deshalb vor allem am fehlenden Zusatz „(freiwillig)“. Nötig ist so eine Checkbox selten: Eine Erklärung, ohne die niemand das Formular abschicken kann, steht besser als Satz über dem Button (siehe [Wann nicht verwenden](#wann-nicht-verwenden)).

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Kästchen | 24&#8239;×&#8239;24&#8239;px, Rahmen 2&#8239;px, Ecken ohne Rundung |
| Häkchen | 12&#8239;px breit und 10&#8239;px hoch, der Strich 3&#8239;px dick, mit runden Enden (siehe [Das Häkchen in Bedienelementen](/marke/symbole#das-häkchen-in-bedienelementen)) |
| Strich für „teilweise ausgewählt“ | 12&#8239;px breit und 4&#8239;px dick, mit runden Enden |
| Abstand zwischen Kästchen und Beschriftung | 12&#8239;px |
| Höhe einer Möglichkeit | mindestens 44&#8239;px, mit 8&#8239;px Innenabstand oben und unten |
| Abstand vor der ersten Möglichkeit | 24&#8239;px zwischen ihren Wörtern und den Wörtern darüber, nach einer Fehlermeldung 32&#8239;px |
| Abstand zwischen zwei Möglichkeiten | 8&#8239;px zwischen ihren Trefferflächen, 24&#8239;px zwischen ihren Wörtern |
| Hilfetext zur Möglichkeit | direkt unter der Beschriftung, 36&#8239;px eingerückt wie ihre Wörter |
| Abstand zwischen einer Gruppe und den Feldern davor und danach | 48&#8239;px, doppelt so viel wie zwischen den Wörtern zweier Möglichkeiten |
| Leiste bei einem Fehler | wie beim Text Field: 4&#8239;px breit, mit 8&#8239;px Abstand zur Gruppe, ab 40&#8239;rem 12&#8239;px |
| Größte Breite | die Lesebreite, etwa 70 Zeichen |

Eine Möglichkeit ist nur so breit wie ihre Wörter. Ein Klick neben die Wörter wählt nichts aus. Die Schrift der Beschriftung ist so groß wie der Fließtext, 18&#8239;px. Bricht sie um, steht das Kästchen neben ihrer ersten Zeile.

Auf Websites sieht das Häkchen überall gleich aus, in Checkboxen wie in der offenen Liste eines Dropdowns. Auch Toggle Buttons, Segmente und Switches zeigen dieses Häkchen, wenn sie eines haben.

Eine Gruppe steht nur auf dem Hintergrund der Seite oder in einem [Dialog](/komponenten/dialog). Vor ihr bleibt genug Platz für die Leiste, die bei einem Fehler erscheint (siehe [Größen und Abstände des Text Fields](/komponenten/text-field#größen-und-abstände)).

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Kästchen in der Farbe der Seite mit einem Rahmen in Neutral 600, im dunklen Modus Neutral 400 |
| Zeiger darüber | Der Rahmen nimmt die Textfarbe an. Ist das Kästchen ausgewählt, wird seine Fläche dunkler: Blau 800, im dunklen Modus heller: Blau 200. Mit [mehr Kontrast](/marke/farben#mehr-kontrast) wird der Rahmen außerdem nach außen doppelt so breit. Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um das Kästchen, wie bei Buttons: eine dunkle Linie mit gelbem Saum. In den Kontrastmodi von Windows eine Linie in der Hervorhebungsfarbe des Systems, 2&#8239;px vom Kästchen entfernt. |
| Ausgewählt | Fläche und Rahmen in der Farbe für Aktionen, Blau 700, im dunklen Modus Blau 300. Darin ein Häkchen in Weiß, im dunklen Modus in Neutral 950. |
| Teilweise ausgewählt | Wie „Ausgewählt“, aber mit einem Strich statt des Häkchens. Mehr dazu steht unter [Teilweise ausgewählt](#teilweise-ausgewahlt). |
| Fehler | Leiste und Fehlermeldung an der Gruppe. Die Kästchen bleiben, wie sie sind. |
| Nicht verfügbar, leer | Kästchen mit einer Fläche in Neutral 100 und einem Rahmen in Neutral 300, im dunklen Modus Neutral 900 und Neutral 700. Die Beschriftung steht in der Farbe für Nebentext, ein Hilfetext zur Möglichkeit sagt, warum. Unter dem Mauszeiger ändert sich nichts. |
| Nicht verfügbar, ausgewählt | Das Kästchen bleibt gefüllt, aber Fläche und Rahmen sind grau: Neutral 600 mit einem Häkchen in Weiß, im dunklen Modus Neutral 500 mit einem Häkchen in Neutral 950. Sonst wie „Nicht verfügbar, leer“. |
| Schreibgeschützt | Gibt es nicht. Eine Antwort, die feststeht, zeigst du als Text. |

Nur das Kästchen füllt sich, nie die ganze Möglichkeit. So fällt in einem Formular der Hauptbutton am meisten auf (siehe [Prinzip 2 „Eine Sache fällt auf“](/marke/prinzipien#_2-eine-sache-fallt-auf)).

### Teilweise ausgewählt

Eine Checkbox kann für eine ganze Liste stehen, etwa „Alle 7 auswählen“ über einer [Data Table](/komponenten/data-table). Ist nur ein Teil der Liste ausgewählt, zeigt die Checkbox einen Strich statt des Häkchens.

<figure class="example"><div class="example-stage" inert><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" aria-describedby="checkbox-alle-leer">Alle 7 auswählen</label><p class="field-choice-hint" id="checkbox-alle-leer">Noch ist keine Zeile ausgewählt.</p><label class="field-choice"><input class="field-checkbox demo-mixed" type="checkbox" checked aria-describedby="checkbox-alle-teilweise">Alle 7 auswählen</label><p class="field-choice-hint" id="checkbox-alle-teilweise">Zwei Zeilen sind ausgewählt.</p><label class="field-choice"><input class="field-checkbox" type="checkbox" checked aria-describedby="checkbox-alle-voll">Alle 7 auswählen</label><p class="field-choice-hint" id="checkbox-alle-voll">Alle sieben Zeilen sind ausgewählt.</p></div></div><figcaption class="example-caption">Dreimal dieselbe Checkbox über einer Liste mit sieben Zeilen. Der Strich steht für einen Teil davon.</figcaption></figure>

- Ein Klick auf eine Checkbox mit Strich wählt auch den Rest der Liste aus. Der nächste Klick wählt alles wieder ab.
- In einer Frage gibt es den Strich nicht. Dort steht jede Checkbox nur für sich selbst.
- Auch in Apps für Android und iOS gibt es den Strich nicht, denn dort gibt es keine Data Table.
- Den Zustand setzt ein Skript mit der Eigenschaft `indeterminate`. Ein HTML-Attribut gibt es dafür nicht. Screenreader erfahren vom Browser, dass nur ein Teil ausgewählt ist.

### Fokus

<figure class="example"><div class="example-stage" inert><fieldset class="field-group"><legend class="field-legend">Warum meldest du dich bei uns?</legend><div class="field-choices"><label class="field-choice"><input class="field-checkbox demo-focus" type="checkbox" name="anliegen-fokus" value="barriere" aria-invalid="false">Ich habe eine Barriere gefunden</label><label class="field-choice"><input class="field-checkbox demo-focus" type="checkbox" name="anliegen-fokus" value="anderes" aria-invalid="false" checked>Etwas anderes</label></div></fieldset></div><figcaption class="example-caption">Zwei Kästchen zeigen den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> An den Checkboxen der anderen Beispiele siehst du ihn mit der Tabulatortaste.</span></figcaption></figure>

Erfolgskriterium 2.4.13 „Fokus-Aussehen“ verlangt einen Fokusrahmen, der mindestens so viel Fläche bedeckt wie ein Rahmen von 2&#8239;px um das Bedienelement. Als Bedienelement werten wir das Kästchen, denn es hat den Fokus. Ein solcher Rahmen hätte 192&#8239;px². Im hellen Modus bedeckt schon die dunkle Linie 324&#8239;px², im dunklen der gelbe Saum 396&#8239;px².

### Nicht verfügbar

Ist eine Möglichkeit nur im Moment nicht zu haben, etwa weil ihre Frist abgelaufen ist, darf sie stehen bleiben. So sieht man, dass es sie gibt. Sie ist dann nicht verfügbar (`disabled`): Ihr Kästchen bekommt eine graue Fläche und einen blassen Rahmen, ihre Beschriftung die Farbe für Nebentext. Ein Hilfetext zur Möglichkeit sagt, warum man sie nicht wählen kann. Eine Möglichkeit, die es gar nicht gibt, lässt du weg.

<figure class="example"><div class="example-stage"><fieldset class="field-group" aria-describedby="checkbox-tagesordnung-hint"><legend class="field-legend">Was beantragst du für die Mitgliederversammlung? <span class="field-optional">(freiwillig)</span></legend><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="antraege" value="video" aria-invalid="false">Teilnahme per Videotelefonie</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="antraege" value="tagesordnung" disabled aria-describedby="checkbox-tagesordnung-hint">Ergänzung der Tagesordnung</label><p class="field-choice-hint" id="checkbox-tagesordnung-hint">Eine Ergänzung der Tagesordnung kannst du nur bis eine Woche vor der Versammlung beantragen.</p></div></fieldset></div><figcaption class="example-caption">Die Frist für eine Ergänzung der Tagesordnung ist abgelaufen. Diese Möglichkeit ist nicht verfügbar, ihr Hilfetext sagt, warum.</figcaption></figure>

Auch eine ausgewählte Möglichkeit kann im Moment nicht verfügbar sein. Am Bildschirm bleibt ihr Kästchen dann gefüllt, wird aber grau, wie ein [eingeschalteter Toggle Button, der nicht verfügbar ist](/komponenten/toggle-button#nicht-verfügbar). So siehst du auf einen Blick, was ausgewählt ist. Wäre das Kästchen so blass wie ein leeres, würde nur das kleine Häkchen den Unterschied zeigen. Lass den Hilfetext auch hier nie weg: Das Grau hebt sich nur wenig vom Blau eines ausgewählten Kästchens ab, das verfügbar ist (siehe [Kontraste](#kontraste)).

<figure class="example"><div class="example-stage"><fieldset class="field-group" aria-describedby="checkbox-termine-hint"><legend class="field-legend">Angezeigte Termine</legend><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="termine" value="online" checked aria-invalid="false">Termine online</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="termine" value="vor-ort" checked disabled aria-describedby="checkbox-termine-hint">Termine vor Ort</label><p class="field-choice-hint" id="checkbox-termine-hint" role="status">Die Termine vor Ort werden noch geladen. Danach kannst du sie abwählen.</p></div></fieldset></div><figcaption class="example-caption">Ein Filter mit zwei ausgewählten Checkboxen. Die zweite ist nicht verfügbar, ihr Hilfetext sagt, warum.<span class="example-on-paper"> Auf Papier ist kein Kästchen gefüllt.</span><span class="example-in-contrast-theme"> Im Kontrastmodus ist kein Kästchen gefüllt.</span></figcaption></figure>

Ändert sich der Grund, solange die Seite offen ist, steht der Hilfetext in einem Statusbereich (`role="status"`), wie bei einem [Segment, das nicht verfügbar ist](/komponenten/segmented-button#nicht-verfügbar). Der Statusbereich bleibt dabei auf der Seite, nur sein Text ändert sich. So lesen Screenreader die Änderung von selbst vor. Der Hilfetext meldet auch, wenn es weitergeht: „Die Termine vor Ort sind geladen.“

Die Tabulatortaste überspringt eine Möglichkeit, die nicht verfügbar ist, und ein Klick ändert sie nicht. Deshalb nennt auch die Gruppe den Hilfetext dieser Möglichkeit in `aria-describedby`. NVDA liest die Beschreibung einer Gruppe nicht vor, wenn der Fokus auf eine Checkbox kommt. Ob andere Screenreader den Hilfetext dort vorlesen, ist noch zu prüfen. Wer die Seite mit dem Screenreader liest, findet die Möglichkeit dennoch. Der Screenreader sagt dazu, dass sie nicht verfügbar ist, und ihr Hilfetext folgt direkt danach. Die WCAG nehmen nicht verfügbare Bedienelemente von den Kontrastanforderungen aus. Die Beschriftung einer solchen Möglichkeit erreicht trotzdem 7,7&#8239;:&#8239;1, im dunklen Modus 9,4&#8239;:&#8239;1.

Eine Möglichkeit, die nicht verfügbar ist, schickt der Browser nicht mit dem Formular ab, auch wenn sie ausgewählt ist. Soll die Auswahl trotzdem zählen, schickst du sie in einem versteckten Feld mit (`<input type="hidden">`).

### Schreibgeschützt

Einen schreibgeschützten Zustand haben Checkboxen nicht: Das Attribut `readonly` gilt für sie nicht, und eine Checkbox, die man nicht ändern kann, sähe aus wie eine, die man ändern kann. Steht eine Antwort fest, zeigst du sie als Text, wie ein [schreibgeschütztes Text Field](/komponenten/text-field#schreibgeschützt): oben die Frage, darunter die Antwort.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus wird das Kästchen fast schwarz (Neutral 950), sein Rahmen grau (Neutral 400). Ausgewählt ist es hellblau (Blau 300) mit einem fast schwarzen Häkchen.

In den Kontrastmodi von Windows entfallen die Flächen: Rahmen und Häkchen stehen in der Textfarbe des Systems. Unter dem Mauszeiger und mit dem Fokus nimmt der Rahmen die Hervorhebungsfarbe des Systems an. Rahmen, Häkchen und Beschriftung einer Möglichkeit, die nicht verfügbar ist, stehen dort in der Systemfarbe für nicht verfügbaren Text (`GrayText`).

Im Druck bleibt das Kästchen weiß, mit einem grauen Rahmen (Neutral 600). So kann man ein ausgedrucktes Formular von Hand ankreuzen. Ausgewählt hat das Kästchen einen Rahmen und ein Häkchen in der Textfarbe. Ist eine Möglichkeit nicht verfügbar, hat ihr Kästchen auch ausgewählt einen blassen Rahmen (Neutral 300). Beschriftung und Häkchen stehen dann in der Farbe für Nebentext.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus zur nächsten Checkbox, die verfügbar ist |
| Leertaste | Wählt die Checkbox aus oder hebt die Auswahl auf |

Ein Klick oder Fingertipp auf das Kästchen oder auf die Beschriftung wählt aus oder hebt die Auswahl auf. Eine Checkbox ändert nur ihren eigenen Zustand: Sie schickt nichts ab und öffnet nichts (3.2.2).

Das Formular prüft eine Gruppe wie jedes Feld erst, wenn jemand es abschickt. Hat die Gruppe dann einen Fehler, zeigt sie ihre Fehlermeldung und die Leiste. Die Übersicht der Fehler oben im Formular, die [Error Summary](/komponenten/error-summary), verlinkt auf die erste verfügbare Checkbox der Gruppe. Der Link setzt den Fokus auf diese Checkbox. Die Seite scrollt so, dass auch Frage und Fehlermeldung zu sehen sind.

## Barrierefreiheit

### Name, Beschreibung und Zustand

- Jede Checkbox ist ein natives `<input type="checkbox">` in einem `<label>`. Die Wörter des Labels werden ihr zugänglicher Name, und ein Klick auf sie wählt die Checkbox aus.
- Die Gruppe ist ein `<fieldset>`, die Gruppenbeschriftung seine `<legend>`. Screenreader auf dem Computer sagen die Gruppenbeschriftung an, sobald der Fokus in die Gruppe kommt.
- Der Hilfetext der Gruppe ist über `aria-describedby` mit dem `<fieldset>` verbunden. NVDA liest diese Beschreibung aber nicht vor, wenn der Fokus mit der Tabulatortaste auf eine Checkbox kommt (Fehlerbericht von 2023, noch offen). Was alle wissen müssen, gehört deshalb in die Frage.
- Aus demselben Grund ist die Fehlermeldung mit jeder Checkbox selbst verbunden: Bei einem Fehler bekommt jede Checkbox der Gruppe `aria-invalid="true"`, und ihre Beschreibung beginnt mit der Fehlermeldung. Bis dahin hat jede Checkbox `aria-invalid="false"`.
- Ein Hilfetext zu einer Möglichkeit ist über `aria-describedby` mit ihrem `<input>` verbunden, nach der Fehlermeldung. Bei einer einzelnen Checkbox sind auch Hilfetext und Fehlermeldung der Gruppe mit dem `<input>` verbunden, nicht mit dem `<fieldset>`.
- An einem einfachen `<fieldset>` ist `aria-required` nicht erlaubt. Ob man in einer Gruppe etwas auswählen muss, erkennt man deshalb vor allem am fehlenden Zusatz „(freiwillig)“: Eine Gruppe ohne ihn verlangt mindestens eine Auswahl. Eine einzelne Checkbox, die man auswählen muss, bekommt `aria-required="true"`. Ob Screenreader das bei einer Checkbox ansagen, ist in Chrome, Firefox und Safari noch zu prüfen.
- Das HTML-Attribut `required` nehmen wir nicht, wie beim Text Field.
- Eine Möglichkeit, die nicht verfügbar ist, hat das Attribut `disabled`, und ihr Hilfetext ist über `aria-describedby` mit ihrem `<input>` verbunden. `aria-invalid` und `aria-required` bekommt sie nicht, auch nicht nach einem Fehler in ihrer Gruppe: Was niemand ändern kann, ist weder Pflicht noch falsch.
- Ob eine Checkbox ausgewählt ist, zeigt eine Form, das Häkchen, nicht nur die Farbe der Fläche (1.4.1).

### Zielgröße

Jede Möglichkeit ist eine Trefferfläche von mindestens 44&#8239;px Höhe. Mit dem Kästchen, dem Abstand und ihren Wörtern ist sie auch breiter als 44&#8239;px. Zwischen zwei Möglichkeiten bleiben 8&#8239;px (Erfolgskriterium 2.5.5 und [Prinzip 5 „Leicht zu treffen, für jede Hand“](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand)). Das Kästchen allein wäre mit 24&#8239;px zu klein.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Beschriftung `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Beschriftung `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Ausgewählt: Fläche `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Ausgewählt: Fläche `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Häkchen `neutral-0` auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Häkchen `neutral-950` auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Häkchen `neutral-0` auf `blue-800` (Zeiger darüber) | hell | 10,8&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Häkchen `neutral-950` auf `blue-200` (Zeiger darüber) | dunkel | 12,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Nicht verfügbar: Beschriftung `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Beschriftung `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Rahmen `neutral-300` auf Weiß `neutral-0` | hell | 1,9&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Rahmen `neutral-700` auf `neutral-950` | dunkel | 2,3&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, ausgewählt: Häkchen Weiß `neutral-0` auf `neutral-600` | hell | 5,1&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, ausgewählt: Häkchen `neutral-950` auf `neutral-500` | dunkel | 4,6&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Fläche ausgewählt `neutral-600` neben Fläche leer `neutral-100` | hell | 4,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Nicht verfügbar: Fläche ausgewählt `neutral-500` neben Fläche leer `neutral-900` | dunkel | 3,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Ausgewählt: Fläche nicht verfügbar `neutral-600` neben Fläche verfügbar `blue-700` | hell | 1,5&#8239;:&#8239;1 | keine, der Hilfetext nennt den Unterschied |
| Ausgewählt: Fläche nicht verfügbar `neutral-500` neben Fläche verfügbar `blue-300` | dunkel | 2,0&#8239;:&#8239;1 | keine, der Hilfetext nennt den Unterschied |

Hilfetext und Fehlermeldung haben die Kontraste des Text Fields, und der Strich für „teilweise ausgewählt“ hat die des Häkchens. Die Werte beziehen sich auf den Hintergrund der Seite. Dass eine Möglichkeit nicht verfügbar ist, zeigen ihre Farben, und ihr Hilfetext sagt es in Worten.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung, 3.3.2 Beschriftungen oder Anweisungen, 3.3.3 Fehlerempfehlung, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen (nur wenn sich ein Hilfetext ändert).

## Inhaltliche Richtlinien

- Die Gruppenbeschriftung ist eine Frage („Warum meldest du dich bei uns?“) oder nennt das Thema („Angaben zu Behinderung und Gesundheit“). Kein Doppelpunkt am Ende.
- Beschriftungen enden ohne Punkt, auch wenn sie ein Satz sind: „Ich habe eine Barriere gefunden“. Nur der Text einer Einwilligung endet mit Punkt.
- Ordne die Möglichkeiten in einer Reihenfolge, die sich aus der Sache ergibt. Gibt es keine, ordne sie alphabetisch. „Etwas anderes“ steht immer am Ende.
- In einer Frage ist am Anfang keine Checkbox ausgewählt. Wer sie übersieht, gäbe sonst ungewollt eine Antwort. Nur in einer Einstellung oder einem Filter ist schon ausgewählt, was gerade gilt. Eine Einwilligung gibt man immer selbst: Ein schon angekreuztes Kästchen ist keine Einwilligung (Erwägungsgrund 32 der Datenschutz-Grundverordnung).
- Links gehören nicht in Beschriftung und Hilfetext. Wer die Checkbox antippen will, trifft sonst leicht den Link. Steht mehr in einem anderen Text, etwa in der Datenschutzerklärung, verlinkst du ihn vor der Gruppe.
- Die Fehlermeldung sagt, was zu tun ist: „Wähle aus, warum du dich meldest.“ Nicht „Bitte eine Auswahl treffen“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Die Gruppe in einem `<fieldset>` mit der Frage in der `<legend>` | Eine Überschrift über losen Checkboxen |
| Die ganze Möglichkeit mit ihren Wörtern als Trefferfläche | Nur das Kästchen von 24&#8239;px als Trefferfläche |
| Alle Checkboxen einer Frage am Anfang leer | Eine Einwilligung, die schon angekreuzt ist |
| „Wähle alles aus, was zutrifft.“ als Hilfetext | Erst die Fehlermeldung sagt, dass mehrere Antworten möglich sind |
| Möglichkeiten untereinander | Möglichkeiten nebeneinander, die bei 200&#8239;% Text umbrechen |
| Radio Buttons, wenn nur eine Möglichkeit zutreffen kann | Checkboxen, die sich per Skript gegenseitig abwählen |
| Eine Erklärung, die alle abgeben müssen, als Satz über dem Button | Eine Checkbox, die alle auswählen müssen |
| Eine nicht verfügbare Möglichkeit mit einem Hilfetext, der sagt, warum | Eine graue Möglichkeit ohne Erklärung |
| Eine Antwort, die feststeht, als Text | Eine ausgewählte Checkbox, die man nie abwählen kann |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Gruppenbeschriftung, Hilfetext und Fehlermeldung teilen sich Checkboxen und [Radio Buttons](/komponenten/radio-button).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.field-group` | Die Gruppe auf einem `<fieldset>`. In einem `.form` hält sie 48&#8239;px Abstand zu den Feldern davor und danach. |
| `.field-legend` | Die Gruppenbeschriftung auf der `<legend>`. Auf einer Seite, die nur eine Frage stellt, enthält sie die `<h1>` (siehe [Eine Frage mit Antworten zur Auswahl](/layouts/formular-in-schritten#html-auswahl)). |
| `.field-optional` | „(freiwillig)“ in der Gruppenbeschriftung, in Regular |
| `.field-hint`, `.field-error` | Hilfetext und Fehlermeldung, wie beim Text Field. Mit einer Fehlermeldung bekommt die Gruppe die Leiste. |
| `.field-choices` | Die Möglichkeiten untereinander |
| `.field-choice` | Eine Möglichkeit: ein `<label>` um Kästchen und Beschriftung. Steht in der Beschriftung ein weiteres Element, etwa ein Wort mit `lang`, setzt du die ganze Beschriftung in ein `<span>`. Sonst rücken ihre Teile auseinander. |
| `.field-choice-hint` | Der Hilfetext zu einer Möglichkeit, direkt nach ihrem `<label>` |
| `.field-checkbox` | Das Kästchen auf einem `<input type="checkbox">` |
| `aria-describedby` | Am `<fieldset>` einer Gruppe: ihr Hilfetext. An jeder Checkbox: bei einem Fehler die Fehlermeldung, dann ihr eigener Hilfetext. Bei einer einzelnen Checkbox stehen alle an ihrem `<input>`. |
| `aria-invalid` | An jeder Checkbox `false`, bis eine Prüfung in ihrer Gruppe einen Fehler findet, dann `true` |
| `aria-required` | `true` nur an einer einzelnen Checkbox, die man auswählen muss |
| `indeterminate` | Kein Attribut, sondern eine Eigenschaft, die nur ein Skript setzen kann: Das Kästchen zeigt den Strich |
| `disabled` | An einer Möglichkeit, die gerade nicht zu haben ist: blassgraue Fläche, blasser Rahmen, Beschriftung in der Farbe für Nebentext. Immer mit einem Hilfetext zur Möglichkeit, der sagt, warum. Ein ausgewähltes Kästchen bleibt gefüllt, aber in Grau. |

```html
<!-- Nach einer Prüfung mit Fehler -->
<fieldset
  class="field-group"
  aria-describedby="anliegen-hint">
  <legend class="field-legend">
    Warum meldest du dich bei uns?
  </legend>
  <p class="field-hint" id="anliegen-hint">
    Wähle alles aus, was zutrifft.
  </p>
  <p class="field-error" id="anliegen-error">
    Fehler: Wähle aus, warum du dich meldest.
  </p>
  <div class="field-choices">
    <label class="field-choice">
      <input
        class="field-checkbox"
        type="checkbox"
        name="anliegen"
        value="barriere"
        aria-invalid="true"
        aria-describedby="anliegen-error">
      Ich habe eine Barriere gefunden
    </label>
    <label class="field-choice">
      <input
        class="field-checkbox"
        type="checkbox"
        name="anliegen"
        value="andere-form"
        aria-invalid="true"
        aria-describedby="anliegen-error andere-form-hint">
      Ich brauche einen Inhalt in einer anderen Form
    </label>
    <p class="field-choice-hint" id="andere-form-hint">
      Zum Beispiel in Leichter Sprache.
    </p>
    <label class="field-choice">
      <input
        class="field-checkbox"
        type="checkbox"
        name="anliegen"
        value="anderes"
        aria-invalid="true"
        aria-describedby="anliegen-error">
      Etwas anderes
    </label>
  </div>
</fieldset>

<!-- Eine einzelne Checkbox für eine freiwillige Einwilligung -->
<fieldset class="field-group">
  <legend class="field-legend">
    Angaben zu Behinderung und Gesundheit
    <span class="field-optional">(freiwillig)</span>
  </legend>
  <p class="field-hint" id="gesundheit-hint">
    Du kannst die Einwilligung jederzeit widerrufen. …
  </p>
  <div class="field-choices">
    <label class="field-choice">
      <input
        class="field-checkbox"
        type="checkbox"
        name="einwilligung-gesundheit"
        value="ja"
        aria-invalid="false"
        aria-describedby="gesundheit-hint">
      Ich willige ein, dass der Verein … vertreten.
    </label>
  </div>
</fieldset>

<!-- Eine Möglichkeit, die nicht verfügbar ist -->
<label class="field-choice">
  <input
    class="field-checkbox"
    type="checkbox"
    name="antraege"
    value="tagesordnung"
    disabled
    aria-describedby="tagesordnung-hint">
  Ergänzung der Tagesordnung
</label>
<p class="field-choice-hint" id="tagesordnung-hint">
  Eine Ergänzung der Tagesordnung kannst du nur
  bis eine Woche vor der Versammlung beantragen.
</p>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfCheckboxGroup` und `DbfCheckbox`

```vue-html
<DbfCheckboxGroup
  v-model="reasons"
  legend="Warum meldest du dich bei uns?"
  hint="Wähle alles aus, was zutrifft."
  :error="errors.reasons">
  <DbfCheckbox value="barriere">
    Ich habe eine Barriere gefunden
  </DbfCheckbox>
  <DbfCheckbox
    value="andere-form"
    hint="Zum Beispiel in Leichter Sprache.">
    Ich brauche einen Inhalt in einer anderen Form
  </DbfCheckbox>
  <DbfCheckbox value="anderes">Etwas anderes</DbfCheckbox>
</DbfCheckboxGroup>

<DbfCheckboxGroup
  v-model="requests"
  legend="Was beantragst du für die Mitgliederversammlung?"
  optional>
  <DbfCheckbox value="video">Teilnahme per Videotelefonie</DbfCheckbox>
  <DbfCheckbox
    value="tagesordnung"
    hint="Eine Ergänzung der Tagesordnung kannst du nur …"
    disabled>
    Ergänzung der Tagesordnung
  </DbfCheckbox>
</DbfCheckboxGroup>

<DbfCheckboxGroup
  legend="Angaben zu Behinderung und Gesundheit"
  hint="Du kannst die Einwilligung jederzeit widerrufen. …"
  optional>
  <DbfCheckbox v-model="healthConsent">
    Ich willige ein, dass der Verein … vertreten.
  </DbfCheckbox>
</DbfCheckboxGroup>
```

```ts
// DbfCheckboxGroup
const {
  legend,
  hint,
  error,
  optional = false,
  asPageTitle = false,
} = defineProps<{
  legend: string
  hint?: string
  error?: string
  optional?: boolean
  asPageTitle?: boolean
}>()

const values = defineModel<string[]>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfCheckbox
const { value, hint, disabled = false } = defineProps<{
  value?: string
  hint?: string
  disabled?: boolean
}>()

const checked = defineModel<boolean>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `legend` | Prop der Gruppe | `string` | – | Pflicht. Die Gruppenbeschriftung |
| `hint` | Prop der Gruppe | `string` | – | Der Hilfetext der Gruppe |
| `error` | Prop der Gruppe | `string` | – | Die Fehlermeldung ohne das Wort „Fehler:“, das die Komponente davorsetzt. Ist sie gesetzt, bekommt die Gruppe die Leiste und jede Checkbox `aria-invalid="true"`, sonst `aria-invalid="false"`. |
| `optional` | Prop der Gruppe | `boolean` | `false` | Setzt „(freiwillig)“ in die Gruppenbeschriftung. Ohne `optional` bekommt eine einzelne Checkbox `aria-required="true"`. |
| `asPageTitle` | Prop der Gruppe | `boolean` | `false` | Setzt die Gruppenbeschriftung in eine `<h1>`. Nur auf einer Seite, die allein diese Frage stellt (siehe [Eine Seite mit einer Frage](/layouts/formular-in-schritten#eine-frage)). |
| `v-model` | Model der Gruppe | `string[]` | – | Die Werte der ausgewählten Checkboxen |
| `value` | Prop der Checkbox | `string` | – | Ihr Wert im Model der Gruppe |
| `hint` | Prop der Checkbox | `string` | – | Der Hilfetext zur Möglichkeit. Er steht in einem Statusbereich: Ändert er sich, lesen Screenreader ihn vor. |
| `disabled` | Prop der Checkbox | `boolean` | `false` | Nicht verfügbar. Nur mit `hint`, der sagt, warum; fehlt er, warnt die Komponente beim Entwickeln. Die Checkbox bekommt dann weder `aria-invalid` noch `aria-required`, und die Gruppe nennt ihren Hilfetext auch in ihrem eigenen `aria-describedby`. |
| `v-model` | Model der Checkbox | `boolean` | – | Ob eine einzelne Checkbox ausgewählt ist, wenn die Gruppe kein Model hat |
| `default` | Slot der Checkbox | – | – | Die Beschriftung. Enthält sie mehr als Text, setzt die Komponente sie in ein `<span>`. Reiner Text bekommt keins, weil Chrome ihn sonst doppelt an Screenreader weitergibt. |

Eine `DbfCheckbox` steht immer in einer `DbfCheckboxGroup`. Statt der Checkboxen können dort auch `DbfToggleButton` stehen (siehe [Toggle Button in einem Formular](/komponenten/toggle-button#in-einem-formular)). Die Gruppe vergibt die `id`s selbst (`useId()`) und verbindet Hilfetexte und Fehlermeldung, wie unter [Name, Beschreibung und Zustand](#name-beschreibung-und-zustand) beschrieben. Gibst du der Gruppe eine `id`, bekommt ihre erste verfügbare Checkbox diese `id`: Auf sie verlinkt die Error Summary. Weitere Attribute wie `name` gibt die Gruppe an jedes `<input>` weiter. Einen Prop `readonly` gibt es nicht: Eine Antwort, die feststeht, zeigst du als Text. Einen Prop `indeterminate` gibt es auch nicht: Den Strich setzt [`DbfDataTable`](/komponenten/data-table#dbfdatatable) selbst.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfCheckboxGroup(
    legend: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    error: String? = null,
    optional: Boolean = false,
    content: @Composable ColumnScope.() -> Unit,
)

@Composable
fun DbfCheckbox(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    enabled: Boolean = true,
)
```

```kotlin
DbfCheckboxGroup(
    legend = "Warum meldest du dich bei uns?",
    hint = "Wähle alles aus, was zutrifft.",
    error = model.reasonsError,
) {
    DbfCheckbox(
        checked = model.foundBarrier,
        onCheckedChange = { model.foundBarrier = it },
        label = "Ich habe eine Barriere gefunden",
    )
    DbfCheckbox(
        checked = model.needsOtherForm,
        onCheckedChange = { model.needsOtherForm = it },
        label = "Ich brauche einen Inhalt in einer anderen Form",
        hint = "Zum Beispiel in Leichter Sprache.",
    )
    DbfCheckbox(
        checked = model.somethingElse,
        onCheckedChange = { model.somethingElse = it },
        label = "Etwas anderes",
    )
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/checkbox_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/checkbox_light.png" alt="Eine Frage mit drei Checkboxen, die erste ist angekreuzt" width="360" height="332"></picture></div><figcaption class="example-caption">Die Frage aus dem Beispiel in einer Android-App.</figcaption></figure>

- `DbfCheckbox` zeichnet das Kästchen selbst: 24&#8239;dp groß, mit einem Rahmen von 2&#8239;dp (`DbfTokens.Sizes.borderControl`), Ecken ohne Rundung (`DbfTokens.Sizes.radiusControl`) und dem Häkchen wie im Web (`packages/icons/svg/check-mark.svg`). `Checkbox` aus Material&nbsp;3 hat leicht gerundete Ecken und keinen Parameter für ihre Form.
- Die Farben kommen aus den Rollen, im hellen Modus aus `DbfTokens.LightRoles`, im dunklen aus `DbfTokens.DarkRoles`: `action` für die Fläche (etwa `DbfTokens.DarkRoles.action`), `onAction` für das Häkchen und `borderControl` für den Rahmen.
- Die ganze Zeile ist die Trefferfläche: `Modifier.toggleable(value = checked, role = Role.Checkbox, onValueChange = onCheckedChange)` an der Zeile. Sie ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`). Ein Hilfetext zur Möglichkeit steht in der Zeile unter der Beschriftung. `toggleable` fasst alles in der Zeile zusammen, so liest TalkBack Beschriftung, Zustand und Hilfetext in einem.
- Unter dem Mauszeiger, etwa auf einem Tablet mit Maus, ändert sich das Kästchen wie im Web, auch mit mehr Kontrast.
- Hat die Zeile den Fokus, etwa über eine Tastatur, zeigt das Kästchen den Fokusrahmen wie im Web: eine Linie in `focusInner` von 3&#8239;dp (`DbfTokens.Sizes.focusOutline`) mit einem Saum in `focusOuter` bis 6&#8239;dp (`DbfTokens.Sizes.focusHalo`).
- Die Gruppenbeschriftung ist für TalkBack eine Überschrift (`Modifier.semantics { heading() }`). So findet man die Fragen eines Formulars schnell. Die Gruppe ist eine Einheit (`Modifier.semantics { isTraversalGroup = true }`), damit TalkBack ihre Teile nacheinander vorliest. Zeigt die Gruppe einen Fehler, kann ihre Frage den Fokus bekommen (`Modifier.focusable(enabled = error != null)`). So führt die [Error Summary in Jetpack Compose](/komponenten/error-summary#schnittstelle-jetpack-compose) zu ihr.
- Bei einem Fehler setzt die Komponente `Modifier.semantics { error(error) }` an jede Möglichkeit. Den sichtbaren Text der Fehlermeldung blendet sie für TalkBack aus (`Modifier.clearAndSetSemantics {}`), damit TalkBack ihn nicht noch einmal vorliest. Ob TalkBack den Fehler an jeder Möglichkeit ansagt und die Gruppenbeschriftung mit der ersten, ist auf einem Gerät noch zu prüfen.
- Statt der Checkboxen können in der Gruppe auch `DbfToggleButton` stehen (siehe [Schnittstelle des Toggle Buttons in Jetpack Compose](/komponenten/toggle-button#schnittstelle-jetpack-compose)).
- Mit `enabled = false` ist eine Möglichkeit nicht verfügbar. Mit `toggleable(enabled = false)` wählt ein Fingertipp die Zeile nicht aus, und TalkBack meldet sie als nicht verfügbar. Ein leeres Kästchen bekommt die Fläche `surfaceDisabled` und den Rahmen `borderDisabled`, ein ausgewähltes die Fläche `selectedDisabled` und das Häkchen `onSelectedDisabled`. Die Beschriftung steht in `textDisabled`. Die halb durchsichtigen Farben von Material nehmen wir dafür nicht. Der Hilfetext der Möglichkeit sagt, warum sie nicht verfügbar ist. Einen Fehler setzt die Komponente an ihr nicht.

## Schnittstelle: SwiftUI

```swift
DbfCheckboxGroup(
    "Warum meldest du dich bei uns?",
    selection: $model.reasons,
    options: [
        .init(.barrier, "Ich habe eine Barriere gefunden"),
        .init(
            .otherForm,
            "Ich brauche einen Inhalt in einer anderen Form",
            hint: "Zum Beispiel in Leichter Sprache."
        ),
        .init(.somethingElse, "Etwas anderes"),
    ],
    hint: "Wähle alles aus, was zutrifft.",
    error: model.reasonsError
)

DbfCheckbox(
    "Ich willige ein, dass der Verein … vertreten.",
    isOn: $model.healthConsent,
    legend: "Angaben zu Behinderung und Gesundheit",
    hint: "Du kannst die Einwilligung jederzeit widerrufen. …",
    isOptional: true
)
```

```swift
public enum DbfCheckboxGroupStyle {
    case list
    case toggleButtons(isCheckMarkHidden: Bool = false)
}

public struct DbfCheckboxGroup<Value: Hashable>: View {
    public struct Option {
        public init(
            _ value: Value,
            _ label: LocalizedStringKey,
            icon: DbfIcon? = nil,
            hint: LocalizedStringKey? = nil,
            isDisabled: Bool = false
        )
    }

    public init(
        _ legend: LocalizedStringKey,
        selection: Binding<Set<Value>>,
        options: [Option],
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false,
        style: DbfCheckboxGroupStyle = .list
    )
}

public struct DbfCheckbox: View {
    public init(
        _ label: LocalizedStringKey,
        isOn: Binding<Bool>,
        legend: LocalizedStringKey,
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false
    )
}
```

- Eine Gruppe von Checkboxen zeigt ihre Möglichkeiten als Zeilen einer Liste. Eine ausgewählte Zeile zeigt ein Häkchen, so wie iOS eine Auswahl aus einer Liste zeigt, und VoiceOver sagt sie als ausgewählt an (`.accessibilityAddTraits(.isSelected)`). Switches, also Schalter mit einem Knopf, der hin- und hergleitet, nimmt die Komponente dafür nicht. Apple sieht sie für Zustände vor, die man ein- und ausschaltet, nicht für eine Auswahl aus einer Liste.
- Eine einzelne Checkbox ist ein `Toggle` mit einem eigenen Stil: ein Kästchen von 24&#8239;pt mit einem Rahmen von 2&#8239;pt (`DbfTokens.Sizes.borderControl`) und Ecken ohne Rundung (`DbfTokens.Sizes.radiusControl`). Ausgewählt füllt es sich in der Farbe für Aktionen und zeigt das Häkchen wie im Web (`packages/icons/svg/check-mark.svg`). So beschreibt Apple die Checkbox auf dem Mac. iOS hat keine Checkbox: Dort ist das Kästchen ein eigenes Bedienelement, ein Button, der sich ein- und ausschalten lässt. Das empfiehlt Apple außerhalb einer Liste statt eines Switches. Wie VoiceOver die Checkbox ansagt, ist auf einem Gerät noch zu prüfen.
- Gruppenbeschriftung, Hilfetext und Fehlermeldung stehen über den Möglichkeiten, wie im Web. Ein Hilfetext zu einer Möglichkeit steht unter ihrer Beschriftung und wird mit ihr vorgelesen. Bei einem Fehler liest VoiceOver nach der Beschriftung jeder Möglichkeit „Fehler:“ und die Fehlermeldung vor, wie beim Text Field. Ob VoiceOver die Gruppenbeschriftung mit der ersten Möglichkeit ansagt, ist auf einem Gerät noch zu prüfen.
- Mit `style: .toggleButtons()` zeichnet die Gruppe ihre Möglichkeiten als Toggle Buttons (siehe [Schnittstelle des Toggle Buttons in SwiftUI](/komponenten/toggle-button#schnittstelle-swiftui)). Nur dort steht vor der Beschriftung ein Symbol (`icon`).
- Ohne `isOptional` muss man etwas auswählen. Eine Eigenschaft, mit der VoiceOver das ansagt, bietet SwiftUI nicht. Darum zeigt nur „(freiwillig)“ den Unterschied.
- Eine Möglichkeit mit `isDisabled: true` ist nicht verfügbar. Ihre Zeile bekommt `.disabled(true)`, Schrift und Häkchen stehen in der Farbe `textDisabled`. VoiceOver sagt an, dass man die Möglichkeit nicht wählen kann, und ihr Hilfetext sagt, warum. Eine einzelne Checkbox wird mit `.disabled(true)` nicht verfügbar, wie jede Ansicht in SwiftUI. Leer bekommt ihr Kästchen dann die Farben `surfaceDisabled` und `borderDisabled`, ausgewählt die Farben `selectedDisabled` und `onSelectedDisabled`.
- Jede Zeile ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text`, `--dbf-color-role-background` | Beschriftung, Fläche des Kästchens, Rahmen unter dem Mauszeiger |
| `--dbf-color-role-border-control` | Rahmen des Kästchens |
| `--dbf-color-role-action`, `--dbf-color-role-on-action` | Fläche und Häkchen einer ausgewählten Checkbox |
| `--dbf-color-role-action-hover` | Fläche einer ausgewählten Checkbox unter dem Mauszeiger |
| `--dbf-color-role-text-muted` | Hilfetexte |
| `--dbf-color-role-text-disabled` | Beschriftung einer Möglichkeit, die nicht verfügbar ist |
| `--dbf-color-role-surface-disabled`, `--dbf-color-role-border-disabled` | Fläche und Rahmen eines leeren Kästchens, das nicht verfügbar ist |
| `--dbf-color-role-selected-disabled`, `--dbf-color-role-on-selected-disabled` | Fläche und Häkchen eines ausgewählten Kästchens, das nicht verfügbar ist |
| `--dbf-color-role-error` | Fehlermeldung, Symbol und Leiste |
| `--dbf-border-control`, `--dbf-radius-control` | Rahmen von 2&#8239;px, Ecken ohne Rundung |
| `--dbf-border-accent` | Leiste von 4&#8239;px |
| `--dbf-target-web` | Mindesthöhe einer Möglichkeit, 44&#8239;px |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Fokusrahmen |
| `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindesthöhe in den Apps |
| `DbfTokens.Sizes.borderControl`, `DbfTokens.Sizes.radiusControl` | Rahmen und Ecken des Kästchens in den Apps |
| `DbfTokens.Sizes.focusOutline`, `DbfTokens.Sizes.focusHalo` | Fokusrahmen in Android-Apps |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Radio Button](/komponenten/radio-button){lang=en} – für genau eine Möglichkeit
- [Toggle Button](/komponenten/toggle-button){lang=en} – für kurze Möglichkeiten und für etwas, das man neben einem Inhalt ein- und ausschaltet
- [Switch](/komponenten/switch){lang=en} – für eine Einstellung, die sofort gilt
- [Text Field](/komponenten/text-field){lang=en} – mit denselben Hilfetexten, Fehlermeldungen und Regeln für Pflichtangaben und freiwillige Angaben
- [Button](/komponenten/button) – schickt das Formular ab
- [Error Summary](/komponenten/error-summary){lang=en} – nennt oben im Formular alle Fehler und verlinkt auf ihre Felder
- [Selection List](/komponenten/selection-list){lang=en} – für mehr als etwa 15 Möglichkeiten, mit einer Suche
- [Data Table](/komponenten/data-table){lang=en} – mit Checkboxen, die Zeilen auswählen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Checkboxes](https://design-system.service.gov.uk/components/checkboxes/){lang=en}.
- GOV.UK Design System (2026): [Check answers](https://design-system.service.gov.uk/patterns/check-answers/){lang=en}. Die Erklärung steht dort als Satz über dem Button, der abschickt.
- GOV.UK Design System (2023): [NVDA does not read hints or error messages when tabbing to checkboxes](https://github.com/alphagov/govuk-frontend/issues/3625){lang=en}. Fehlerbericht, im Dezember 2026 noch offen.
- W3C (2026): [H71: Providing a description for groups of form controls using fieldset and legend elements](https://www.w3.org/WAI/WCAG22/Techniques/html/H71){lang=en}. Technik zu den WCAG.
- W3C (2023): [Accessible Rich Internet Applications (WAI-ARIA) 1.2](https://www.w3.org/TR/wai-aria-1.2/#checkbox){lang=en}. Die Rolle `checkbox`.
- Europäische Union (2016): [Verordnung (EU) 2016/679, Datenschutz-Grundverordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679). Artikel&nbsp;7 Absatz&nbsp;4, Erwägungsgründe 32 und 43.
- Digitale Barrierefreiheit e.V. (2026): [Datenschutz&shy;erklärung](https://digitale-barrierefreiheit.org/privacy-policy). Abschnitt „Mitgliedschaft“.
- Google (2026): [Checkbox](https://developer.android.com/develop/ui/compose/components/checkbox){lang=en}. Jetpack Compose.
- Apple (2024): [Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles){lang=en}. <span lang="en">Human Interface Guidelines</span>.
- Apple (2026): [Toggle](https://developer.apple.com/documentation/swiftui/toggle){lang=en}. SwiftUI.
