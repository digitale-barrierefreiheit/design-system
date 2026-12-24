---
title: Radio Button
description: Mit Radio Buttons wählst du genau eine Möglichkeit aus einer kleinen Gruppe. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Radio Button</span>

<p class="lead">Ein Radio Button ist ein runder Auswahlknopf. Mit einer Gruppe davon wählst du genau eine von wenigen Möglichkeiten. Ein Punkt im Kreis zeigt, welche ausgewählt ist.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern.

<figure class="example"><div class="example-stage"><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="false"><legend class="field-legend">Wie nimmst du an der Mitgliederversammlung teil?</legend><div class="field-choices"><label class="field-choice"><input class="field-radio" type="radio" name="teilnahme" value="vor-ort">Vor Ort</label><label class="field-choice"><input class="field-radio" type="radio" name="teilnahme" value="video" checked aria-describedby="radiobutton-video-hint">Per Videotelefonie</label><p class="field-choice-hint" id="radiobutton-video-hint">Nur Mitglieder dürfen bei dir zusehen und zuhören, außer die Versammlung stimmt zu.</p></div></fieldset></div><figcaption class="example-caption">Eine Frage mit zwei Möglichkeiten. Jemand hat „Per Videotelefonie“ gewählt.</figcaption></figure>

## Wann verwenden

- Nimm Radio Buttons für eine Frage, auf die genau eine von wenigen Antworten zutrifft.
- Nimm sie auch für eine Frage, auf die man mit Ja oder Nein antwortet. Bei einer leeren Checkbox wüsste man nicht, ob jemand Nein meint oder die Frage übersehen hat.
- Nimm sie für eine Einstellung mit wenigen Werten, von denen immer einer gilt.

## Wann nicht verwenden

- Können mehrere Möglichkeiten zutreffen, nimmst du [Checkboxen](/komponenten/checkbox).
- Bestätigt jemand nur etwas oder willigt in etwas ein, nimmst du eine einzelne Checkbox.
- Für zwei bis vier kurze Möglichkeiten ohne Hilfetext kannst du auch einen [Segmented Button](/komponenten/segmented-button) nehmen, in einem Formular ebenso (Vorschlag).
- Für mehr als sechs Möglichkeiten nimmst du ein [Dropdown](/komponenten/dropdown), das du aufklappst (Vorschlag D&#8209;081). Geplant ist außerdem die Selection List, die immer offen ist.
- Frag nur, was du wirklich brauchst: Jede Frage kostet Zeit und Kraft.

## Anatomie

<figure class="example"><div class="example-stage"><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="true" aria-describedby="radiobutton-anatomie-hint radiobutton-anatomie-error"><legend class="field-legend">Wie nimmst du an der Mitgliederversammlung teil?</legend><p class="field-hint" id="radiobutton-anatomie-hint">Die Satzung gibt dir das Recht, per Videotelefonie teilzunehmen.</p><p class="field-error" id="radiobutton-anatomie-error">Fehler: Wähle aus, ob du vor Ort oder per Videotelefonie teilnimmst.</p><div class="field-choices"><label class="field-choice"><input class="field-radio" type="radio" name="teilnahme-anatomie" value="vor-ort">Vor Ort</label><label class="field-choice"><input class="field-radio" type="radio" name="teilnahme-anatomie" value="video" aria-describedby="radiobutton-anatomie-video-hint">Per Videotelefonie</label><p class="field-choice-hint" id="radiobutton-anatomie-video-hint">Nur Mitglieder dürfen bei dir zusehen und zuhören, außer die Versammlung stimmt zu.</p></div></fieldset></div><figcaption class="example-caption">Eine Gruppe nach einer Prüfung, mit Leiste, Gruppenbeschriftung, Hilfetext, Fehlermeldung und zwei Möglichkeiten, die zweite mit Hilfetext.</figcaption></figure>

1. Gruppenbeschriftung (<span lang="en">legend</span>): stellt die Frage, auf die die Möglichkeiten antworten. Sie steht in Semibold über der Gruppe.
2. Zusatz „(freiwillig)“ (<span lang="en">optional</span>), nur bei einer freiwilligen Gruppe: steht am Ende der Gruppenbeschriftung, in Regular.
3. Hilfetext (<span lang="en">hint</span>), optional: ein kurzer Satz, der bei der Antwort hilft.
4. Fehlermeldung (<span lang="en">error</span>), nur nach einer Prüfung: wie beim [Text Field](/komponenten/text-field), mit dem Symbol „Fehler“ und dem Wort „Fehler:“.
5. Möglichkeit (<span lang="en">choice</span>): Kreis und Beschriftung nebeneinander. Die ganze Möglichkeit ist die Trefferfläche für Klick und Fingertipp.
6. Kreis (<span lang="en">radio</span>): 24&#8239;px groß, mit einem Rahmen von 2&#8239;px. Ausgewählt nimmt der Rahmen die Farbe für Aktionen an, und in der Mitte erscheint ein Punkt von 12&#8239;px. Radio Buttons sind rund wie die Punkte neben den Streifen im Logo, Checkboxen eckig (siehe [Abgerundete Streifen](/marke/motive#abgerundete-streifen); Entscheidung D&#8209;069).
7. Beschriftung (<span lang="en">label</span>): die Antwort, in Regular.
8. Hilfetext zur Möglichkeit (<span lang="en">choice hint</span>), optional: ein kurzer Satz unter der Beschriftung, in der Farbe für Nebentext.
9. Leiste (<span lang="en">bar</span>), nur bei einem Fehler: 4&#8239;px breit, in der Farbe für Fehler. Sie reicht von der Gruppenbeschriftung bis zum Ende der Gruppe und hängt im Rand, wie beim Text Field.

Gruppenbeschriftung, Hilfetext und Fehlermeldung stehen über den Möglichkeiten, in dieser Reihenfolge, wie beim Text Field und bei Checkboxen. Der Kreis steht neben der ersten Zeile seiner Beschriftung, auch wenn sie umbricht.

## Varianten

### Frage

Am Anfang ist keine Möglichkeit ausgewählt. Wer eine Frage beantwortet, wählt die Antwort selbst. Eine vorausgewählte Antwort übersieht man leicht, und sie gilt dann als gegeben.

Eine Auswahl lässt sich nicht wieder aufheben, nur ändern. Ist „Keine davon“ oder „Weiß ich nicht“ eine gültige Antwort, steht sie deshalb als letzte Möglichkeit in der Gruppe. Sonst müsste jemand eine falsche Antwort wählen, um weiterzukommen.

### Einstellung

Eine Einstellung hat immer einen Wert. Dort ist der Wert ausgewählt, der gerade gilt. Darum bekommt eine Einstellung weder „(freiwillig)“ noch `aria-required`.

Ein Beispiel steht oben auf jeder Seite dieses Handbuchs: der [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus). Seine drei Radio Buttons sehen aus wie ein [Segmented Button](/komponenten/segmented-button) (Entscheidung D&#8209;075). „Wie dein Gerät“ ist dort ausgewählt, bis du etwas anderes wählst.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Kreis | 24&#8239;px, Rahmen 2&#8239;px |
| Punkt | 12&#8239;px, mit 4&#8239;px Abstand zum Rahmen |
| Abstand zwischen Kreis und Beschriftung | 12&#8239;px |
| Höhe einer Möglichkeit | mindestens 44&#8239;px, mit 8&#8239;px Innenabstand oben und unten |
| Abstand vor der ersten Möglichkeit | 24&#8239;px zwischen ihren Wörtern und den Wörtern darüber, nach einer Fehlermeldung 32&#8239;px |
| Abstand zwischen zwei Möglichkeiten | 8&#8239;px zwischen ihren Trefferflächen, 24&#8239;px zwischen ihren Wörtern |
| Hilfetext zur Möglichkeit | direkt unter der Beschriftung, 36&#8239;px eingerückt wie ihre Wörter |
| Abstand zwischen einer Gruppe und den Feldern davor und danach | 48&#8239;px, doppelt so viel wie zwischen den Wörtern zweier Möglichkeiten |
| Leiste bei einem Fehler | wie beim Text Field: 4&#8239;px breit, mit 8&#8239;px Abstand zur Gruppe, ab 40&#8239;rem 12&#8239;px |
| Größte Breite | die Lesebreite, etwa 70 Zeichen |

Die Möglichkeiten stehen immer untereinander, auch wenn es nur zwei kurze sind. Nebeneinander verrutschen sie bei 200&#8239;% Text, und welcher Kreis zu welchen Wörtern gehört, ist dann schwer zu sehen. Eine Möglichkeit ist nur so breit wie ihre Wörter. Die Schrift der Beschriftung ist so groß wie der Fließtext, 18&#8239;px.

Eine Gruppe steht nur auf dem Hintergrund der Seite, in einem [Dialog](/komponenten/dialog) oder in einem [Popover](/komponenten/popover) (Vorschlag D&#8209;094). Vor ihr bleibt genug Platz für die Leiste, die bei einem Fehler erscheint (siehe [Größen und Abstände des Text Fields](/komponenten/text-field#größen-und-abstände)).

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Kreis in der Farbe der Seite mit einem Rahmen in Neutral 600, im dunklen Modus Neutral 400 |
| Zeiger darüber | Der Rahmen nimmt die Textfarbe an. Ist der Radio Button ausgewählt, werden Rahmen und Punkt dunkler: Blau 800, im dunklen Modus heller: Blau 200. Mit [mehr Kontrast](/marke/farben#mehr-kontrast) wird der Rahmen außerdem nach außen doppelt so breit (Vorschlag D&#8209;088). Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um den Kreis, wie bei Buttons: eine dunkle Linie mit gelbem Saum. In den Kontrastmodi von Windows eine Linie in der Hervorhebungsfarbe des Systems, 2&#8239;px vom Kreis entfernt (Entscheidung D&#8209;067). |
| Ausgewählt | Rahmen und Punkt in der Farbe für Aktionen, Blau 700, im dunklen Modus Blau 300. Dazwischen bleibt die Farbe der Seite. |
| Fehler | Leiste und Fehlermeldung an der Gruppe. Die Kreise bleiben, wie sie sind. |
| Nicht verfügbar | Kreis mit einer Fläche in Neutral 100 und einem Rahmen in Neutral 300, im dunklen Modus Neutral 900 und Neutral 700. Ausgewählt zeigt er seinen Punkt in der Farbe für Nebentext (Neutral 700, im dunklen Modus Neutral 300). Die Beschriftung steht in der Farbe für Nebentext, ein Hilfetext zur Möglichkeit sagt, warum. Unter dem Mauszeiger ändert sich nichts. |
| Schreibgeschützt | Gibt es nicht. Eine Antwort, die feststeht, zeigst du als Text. |

### Fokus

<figure class="example"><div class="example-stage" inert><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="false"><legend class="field-legend">Wie nimmst du an der Mitgliederversammlung teil?</legend><div class="field-choices"><label class="field-choice"><input class="field-radio demo-focus" type="radio" name="teilnahme-fokus" value="vor-ort">Vor Ort</label></div></fieldset></div><figcaption class="example-caption">Der Kreis zeigt den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> An den Radio Buttons der anderen Beispiele siehst du ihn mit der Tabulatortaste.</span></figcaption></figure>

Erfolgskriterium 2.4.13 „Fokus-Aussehen“ verlangt einen Fokusrahmen, der mindestens so viel Fläche bedeckt wie ein Rahmen von 2&#8239;px um das Bedienelement. Als Bedienelement werten wir den Kreis, denn er hat den Fokus. Ein solcher Rahmen hätte etwa 151&#8239;px². Im hellen Modus bedeckt schon die dunkle Linie etwa 254&#8239;px², im dunklen der gelbe Saum etwa 311&#8239;px².

### Nicht verfügbar

Ist eine Möglichkeit nur im Moment nicht zu haben, etwa weil ihre Frist abgelaufen ist, darf sie stehen bleiben. So sieht man, dass es sie gibt. Sie ist dann nicht verfügbar (`disabled`, Entscheidung D&#8209;071): Ihr Kreis bekommt eine graue Fläche und einen blassen Rahmen, ihre Beschriftung die Farbe für Nebentext. Ein Hilfetext zur Möglichkeit sagt, warum man sie nicht wählen kann. Eine Möglichkeit, die es gar nicht gibt, lässt du weg.

<figure class="example"><div class="example-stage"><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="false" aria-describedby="radiobutton-vorstand-hint"><legend class="field-legend">Möchtest du die Tagesordnung ergänzen?</legend><div class="field-choices"><label class="field-choice"><input class="field-radio" type="radio" name="tagesordnung" value="vorstand" disabled aria-describedby="radiobutton-vorstand-hint">Ja, mit einem Antrag an den Vorstand</label><p class="field-choice-hint" id="radiobutton-vorstand-hint">Einen Antrag an den Vorstand kannst du nur bis eine Woche vor der Versammlung stellen.</p><label class="field-choice"><input class="field-radio" type="radio" name="tagesordnung" value="versammlung">Ja, mit einem Antrag in der Versammlung</label><label class="field-choice"><input class="field-radio" type="radio" name="tagesordnung" value="nein">Nein</label></div></fieldset></div><figcaption class="example-caption">Die Frist für Anträge an den Vorstand ist abgelaufen. Diese Möglichkeit ist nicht verfügbar, ihr Hilfetext sagt, warum.</figcaption></figure>

Die Tabulatortaste und die Pfeiltasten überspringen eine Möglichkeit, die nicht verfügbar ist, und ein Klick wählt sie nicht aus. Deshalb nennt auch die Gruppe den Hilfetext dieser Möglichkeit in `aria-describedby`, damit man den Grund schon an der Gruppe hören kann. Ob Screenreader ihn dort vorlesen, ist noch zu prüfen. Wer die Seite mit dem Screenreader liest, findet die Möglichkeit dennoch. Der Screenreader sagt dazu, dass sie nicht verfügbar ist, und ihr Hilfetext folgt direkt danach. Die WCAG nehmen nicht verfügbare Bedienelemente von den Kontrastanforderungen aus. Die Beschriftung einer solchen Möglichkeit erreicht trotzdem 7,7&#8239;:&#8239;1, im dunklen Modus 9,4&#8239;:&#8239;1.

### Schreibgeschützt

Einen schreibgeschützten Zustand haben Radio Buttons nicht: Das Attribut `readonly` gilt für sie nicht, und ein Radio Button, den man nicht ändern kann, sähe aus wie einer, den man ändern kann. Steht eine Antwort fest, zeigst du sie als Text, wie ein [schreibgeschütztes Text Field](/komponenten/text-field#schreibgeschützt): oben die Frage, darunter die Antwort (Entscheidung D&#8209;071).

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus wird der Kreis fast schwarz (Neutral 950), sein Rahmen grau (Neutral 400). Ausgewählt sind Rahmen und Punkt hellblau (Blau 300).

In den Kontrastmodi von Windows stehen Rahmen und Punkt in der Textfarbe des Systems. Unter dem Mauszeiger und mit dem Fokus nimmt der Rahmen die Hervorhebungsfarbe des Systems an (Entscheidung D&#8209;067). Kreis, Punkt und Beschriftung einer Möglichkeit, die nicht verfügbar ist, stehen dort in der Systemfarbe für nicht verfügbaren Text (`GrayText`).

Im Druck bleibt der Kreis weiß, mit einem grauen Rahmen (Neutral 600). Ausgewählt hat er einen Rahmen und einen Punkt in der Textfarbe. Eine Möglichkeit, die nicht verfügbar ist, behält ihren blassen Rahmen (Neutral 300). Ihre Schrift und ihr Punkt stehen in der Farbe für Nebentext.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus in die Gruppe: auf die ausgewählte Möglichkeit, sonst auf die erste, die verfügbar ist. Drückst du sie noch einmal, verlässt der Fokus die Gruppe. |
| Umschalt+<wbr>Tabulatortaste | Fokus von hinten in die Gruppe: auf die ausgewählte Möglichkeit, sonst auf die letzte, die verfügbar ist |
| Pfeiltasten | Fokus zur nächsten oder vorigen Möglichkeit, die verfügbar ist. Sie ist damit auch ausgewählt. Nach der letzten kommt wieder die erste. |
| Leertaste | Wählt die Möglichkeit mit dem Fokus aus, wenn noch keine ausgewählt ist |

Ein Klick oder Fingertipp auf den Kreis oder auf die Beschriftung wählt die Möglichkeit aus. Die vorher ausgewählte verliert dabei ihren Punkt.

Die Pfeiltasten wählen jede Möglichkeit aus, an der sie vorbeikommen. Eine Auswahl öffnet deshalb nie sofort eine andere Seite und schickt das Formular nicht ab (3.2.2). Auch was sie auf der Seite ändert, gilt erst mit einem Button (Vorschlag D&#8209;081).

Eine Ausnahme ist eine Einstellung wie die Darstellung: Sie darf sofort gelten, denn sie ändert nur das Aussehen. Auch ein [Segmented Button](/komponenten/segmented-button) gilt außerhalb eines Formulars sofort. Ändert eine Einstellung die Farben der ganzen Seite, wartet sie, bis du die Pfeiltaste losgelassen hast. So flackert die Seite nicht (siehe [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus); Entscheidung D&#8209;064).

Das Formular prüft eine Gruppe wie jedes Feld erst, wenn jemand es abschickt (Entscheidung D&#8209;068). Hat die Gruppe dann einen Fehler, zeigt sie ihre Fehlermeldung und die Leiste. Die Übersicht der Fehler oben im Formular, die [Error Summary](/komponenten/error-summary), verlinkt auf die erste verfügbare Möglichkeit der Gruppe. Der Link setzt den Fokus auf diese Möglichkeit. Die Seite scrollt so, dass auch Frage und Fehlermeldung zu sehen sind (Vorschlag D&#8209;081).

## Barrierefreiheit

### Name, Beschreibung und Zustand

- Jeder Radio Button ist ein natives `<input type="radio">` in einem `<label>`. Die Wörter des Labels werden sein zugänglicher Name. Alle Radio Buttons einer Gruppe haben denselben `name`: Daran erkennt der Browser, dass nur einer ausgewählt sein kann.
- Die Gruppe ist ein `<fieldset>` mit der Rolle `radiogroup`, die Gruppenbeschriftung seine `<legend>`. Screenreader auf dem Computer – JAWS, NVDA und VoiceOver auf dem Mac – sagen die Frage an, sobald der Fokus in die Gruppe kommt. Zu jeder Möglichkeit sagen sie, die wievielte sie ist, etwa „2 von 2“. In den Tests von a11ysupport.io aus dem Jahr 2019 nannte VoiceOver auf dem iPhone nur diese Stelle, nicht die Frage. TalkBack nannte keins von beiden. Getestet wurde dort eine Gruppe aus `div`-Elementen mit der Rolle `radiogroup`, kein `<fieldset>`. Auf aktuellen Geräten ist das noch zu prüfen.
- Hilfetext und Fehlermeldung der Gruppe sind über `aria-describedby` mit dem `<fieldset>` verbunden, erst der Hilfetext, dann die Fehlermeldung. Ein Hilfetext zu einer Möglichkeit ist über `aria-describedby` mit ihrem `<input>` verbunden.
- Muss man eine Möglichkeit wählen, hat die Gruppe `aria-required="true"`. Die Rolle `radiogroup` erlaubt das, die Rolle eines einfachen `<fieldset>` nicht. Chrome gibt das Attribut an Screenreader weiter (nachgeprüft im Dezember 2026). Das HTML-Attribut `required` nehmen wir nicht, wie beim Text Field.
- Die Gruppe hat `aria-invalid="false"`, bis eine Prüfung einen Fehler findet, dann `aria-invalid="true"`.
- Eine Möglichkeit, die nicht verfügbar ist, hat das Attribut `disabled`, und ihr Hilfetext ist über `aria-describedby` mit ihrem `<input>` verbunden. Die Gruppe nennt ihn in ihrem `aria-describedby` nach ihrem eigenen Hilfetext, denn Tabulator- und Pfeiltasten überspringen die Möglichkeit.
- Welche Möglichkeit ausgewählt ist, zeigt eine Form, der Punkt, nicht nur die Farbe des Rahmens (1.4.1).

### Zielgröße

Jede Möglichkeit ist eine Trefferfläche von mindestens 44&#8239;px Höhe. Mit dem Kreis, dem Abstand und ihren Wörtern ist sie auch breiter als 44&#8239;px. Zwischen zwei Möglichkeiten bleiben 8&#8239;px (Erfolgskriterium 2.5.5 und [Prinzip 5 „Leicht zu treffen, für jede Hand“](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand)). Der Kreis allein wäre mit 24&#8239;px zu klein.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Beschriftung `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Beschriftung `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Ausgewählt: Rahmen und Punkt `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Ausgewählt: Rahmen und Punkt `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen und Punkt `blue-800` auf Weiß `neutral-0` (Zeiger darüber) | hell | 10,8&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen und Punkt `blue-200` auf `neutral-950` (Zeiger darüber) | dunkel | 12,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Nicht verfügbar: Beschriftung `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Beschriftung `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Rahmen `neutral-300` auf Weiß `neutral-0` | hell | 1,9&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Rahmen `neutral-700` auf `neutral-950` | dunkel | 2,3&#8239;:&#8239;1 | keine (ausgenommen) |

Hilfetext und Fehlermeldung haben die Kontraste des Text Fields. Die Werte beziehen sich auf den Hintergrund der Seite. Dass eine Möglichkeit nicht verfügbar ist, zeigen ihre Farben, und ihr Hilfetext sagt es in Worten.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung, 3.3.2 Beschriftungen oder Anweisungen, 3.3.3 Fehlerempfehlung, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Die Gruppenbeschriftung ist eine Frage: „Wie nimmst du an der Mitgliederversammlung teil?“ Bei einer Einstellung nennt sie, was man einstellt, etwa „Darstellung“.
- Beschriftungen sind kurz und enden ohne Punkt. Sie antworten auf die Frage: „Vor Ort“, nicht „Ich komme vor Ort“.
- Ordne die Möglichkeiten in einer Reihenfolge, die sich aus der Sache ergibt. Gibt es keine, ordne sie alphabetisch. Die häufigste Antwort nach vorn zu stellen, lenkt leicht zu ihr.
- In einer Frage ist keine Möglichkeit vorausgewählt (siehe [Frage](#frage)).
- Links gehören nicht in Beschriftung und Hilfetext. Wer den Radio Button antippen will, trifft sonst leicht den Link.
- Die Fehlermeldung nennt die Möglichkeiten: „Wähle aus, ob du vor Ort oder per Videotelefonie teilnimmst.“ Nicht „Bitte eine Auswahl treffen“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Die Gruppe in einem `<fieldset>` mit der Frage in der `<legend>` | Eine Überschrift über losen Radio Buttons |
| Möglichkeiten untereinander | Zwei Möglichkeiten nebeneinander, die bei 200&#8239;% Text verrutschen |
| In einer Frage keine Möglichkeit vorausgewählt | Die häufigste Antwort vorausgewählt |
| „Weiß ich nicht“ als letzte Möglichkeit, wenn das eine gültige Antwort ist | Eine Pflichtfrage, auf die keine Möglichkeit zutrifft |
| Eine Auswahl, die mit dem Formular abgeschickt wird | Eine Auswahl, die sofort eine andere Seite öffnet |
| Checkboxen, wenn mehrere Möglichkeiten zutreffen können | Radio Buttons mit „Beides“ als dritter Möglichkeit |
| Eine nicht verfügbare Möglichkeit nach ihrer Frist, mit einem Hilfetext, der sagt, warum | Eine Möglichkeit, bei der man erst nach dem Abschicken erfährt, dass ihre Frist abgelaufen ist |
| Eine Antwort, die feststeht, als Text | Ein ausgewählter Radio Button, neben dem alle anderen nicht verfügbar sind |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Gruppe, Gruppenbeschriftung, Hilfetexte und Fehlermeldung teilen sich Radio Buttons und [Checkboxen](/komponenten/checkbox).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.field-group` | Die Gruppe auf einem `<fieldset>`. In einem `.form` hält sie 48&#8239;px Abstand zu den Feldern davor und danach. |
| `.field-legend` | Die Gruppenbeschriftung auf der `<legend>` |
| `.field-optional` | „(freiwillig)“ in der Gruppenbeschriftung, in Regular (Entscheidung D&#8209;068) |
| `.field-hint`, `.field-error` | Hilfetext und Fehlermeldung, wie beim Text Field. Mit einer Fehlermeldung bekommt die Gruppe die Leiste. |
| `.field-choices` | Die Möglichkeiten untereinander |
| `.field-choice` | Eine Möglichkeit: ein `<label>` um Kreis und Beschriftung. Steht in der Beschriftung ein weiteres Element, etwa ein Wort mit `lang`, setzt du die ganze Beschriftung in ein `<span>`. Sonst rücken ihre Teile auseinander. |
| `.field-choice-hint` | Der Hilfetext zu einer Möglichkeit, direkt nach ihrem `<label>` |
| `.field-radio` | Der Kreis auf einem `<input type="radio">` |
| `role="radiogroup"` | Am `<fieldset>`, damit es `aria-required` und `aria-invalid` tragen kann |
| `aria-required` | `true` an einer Gruppe, in der man eine Möglichkeit wählen muss (Entscheidung D&#8209;068), nie an einer Einstellung |
| `aria-invalid` | `false`, bis eine Prüfung einen Fehler findet, dann `true` |
| `aria-describedby` | Am `<fieldset>`: Hilfetext und Fehlermeldung. Am `<input>`: der Hilfetext zur Möglichkeit. |
| `disabled` | An einer Möglichkeit, die gerade nicht zu haben ist: graue Fläche, blasser Rahmen, Beschriftung in der Farbe für Nebentext. Immer mit einem Hilfetext zur Möglichkeit, der sagt, warum. |

```html
<!-- Nach einer Prüfung mit Fehler -->
<fieldset
  class="field-group"
  role="radiogroup"
  aria-required="true"
  aria-invalid="true"
  aria-describedby="teilnahme-hint teilnahme-error">
  <legend class="field-legend">
    Wie nimmst du an der Mitgliederversammlung teil?
  </legend>
  <p class="field-hint" id="teilnahme-hint">
    Die Satzung gibt dir das Recht, per Videotelefonie
    teilzunehmen.
  </p>
  <p class="field-error" id="teilnahme-error">
    Fehler: Wähle aus, ob du vor Ort oder per
    Videotelefonie teilnimmst.
  </p>
  <div class="field-choices">
    <label class="field-choice">
      <input
        class="field-radio"
        type="radio"
        name="teilnahme"
        value="vor-ort">
      Vor Ort
    </label>
    <label class="field-choice">
      <input
        class="field-radio"
        type="radio"
        name="teilnahme"
        value="video"
        aria-describedby="video-hint">
      Per Videotelefonie
    </label>
    <p class="field-choice-hint" id="video-hint">
      Nur Mitglieder dürfen bei dir zusehen und
      zuhören, außer die Versammlung stimmt zu.
    </p>
  </div>
</fieldset>

<!-- Eine Möglichkeit, die nicht verfügbar ist -->
<fieldset
  class="field-group"
  role="radiogroup"
  aria-required="true"
  aria-invalid="false"
  aria-describedby="vorstand-hint">
  <legend class="field-legend">
    Möchtest du die Tagesordnung ergänzen?
  </legend>
  <div class="field-choices">
    <label class="field-choice">
      <input
        class="field-radio"
        type="radio"
        name="tagesordnung"
        value="vorstand"
        disabled
        aria-describedby="vorstand-hint">
      Ja, mit einem Antrag an den Vorstand
    </label>
    <p class="field-choice-hint" id="vorstand-hint">
      Einen Antrag an den Vorstand kannst du nur bis
      eine Woche vor der Versammlung stellen.
    </p>
    <label class="field-choice">
      <input
        class="field-radio"
        type="radio"
        name="tagesordnung"
        value="versammlung">
      Ja, mit einem Antrag in der Versammlung
    </label>
    <label class="field-choice">
      <input
        class="field-radio"
        type="radio"
        name="tagesordnung"
        value="nein">
      Nein
    </label>
  </div>
</fieldset>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfRadioGroup` und `DbfRadioButton`

```vue-html
<DbfRadioGroup
  v-model="participation"
  legend="Wie nimmst du an der Mitgliederversammlung teil?"
  hint="Die Satzung gibt dir das Recht, per Videotelefonie teilzunehmen."
  :error="errors.participation">
  <DbfRadioButton value="vor-ort">Vor Ort</DbfRadioButton>
  <DbfRadioButton
    value="video"
    hint="Nur Mitglieder dürfen bei dir zusehen …">
    Per Videotelefonie
  </DbfRadioButton>
</DbfRadioGroup>
```

```ts
// DbfRadioGroup
const {
  legend,
  hint,
  error,
  optional = false,
  setting = false,
  name,
} = defineProps<{
  legend: string
  hint?: string
  error?: string
  optional?: boolean
  setting?: boolean
  name?: string
}>()

const value = defineModel<string>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfRadioButton
const { value, hint, disabled = false } = defineProps<{
  value: string
  hint?: string
  disabled?: boolean
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `legend` | Prop der Gruppe | `string` | – | Pflicht. Die Frage |
| `hint` | Prop der Gruppe | `string` | – | Der Hilfetext der Gruppe |
| `error` | Prop der Gruppe | `string` | – | Die Fehlermeldung ohne das Wort „Fehler:“, das die Komponente davorsetzt. Ist sie gesetzt, bekommt die Gruppe `aria-invalid="true"` und die Leiste, sonst `aria-invalid="false"`. |
| `optional` | Prop der Gruppe | `boolean` | `false` | Setzt „(freiwillig)“ in die Gruppenbeschriftung. Ohne `optional` bekommt die Gruppe `aria-required="true"`, außer bei einer Einstellung (Entscheidung D&#8209;068). |
| `setting` | Prop der Gruppe | `boolean` | `false` | Macht die Gruppe zu einer [Einstellung](#einstellung). Sie hat immer einen Wert und bekommt weder `aria-required` noch „(freiwillig)“. |
| `name` | Prop der Gruppe | `string` | – | Der gemeinsame `name` der Radio Buttons, unter dem das Formular die Antwort abschickt. Ohne ihn nimmt die Gruppe einen aus `useId()`. |
| `v-model` | Model der Gruppe | `string` | – | Der Wert der ausgewählten Möglichkeit. Ohne Wert ist keine ausgewählt, was nur bei einer Frage vorkommt. |
| `value` | Prop des Radio Buttons | `string` | – | Pflicht. Sein Wert im Model der Gruppe |
| `hint` | Prop des Radio Buttons | `string` | – | Der Hilfetext zur Möglichkeit |
| `disabled` | Prop des Radio Buttons | `boolean` | `false` | Nicht verfügbar. Nur mit `hint`, der sagt, warum; fehlt er, warnt die Komponente beim Entwickeln. Die Gruppe nennt seinen Hilfetext dann auch in ihrem eigenen `aria-describedby`. |
| `default` | Slot des Radio Buttons | – | – | Die Beschriftung. Enthält sie mehr als Text, setzt die Komponente sie in ein `<span>`. Reiner Text bekommt keins, weil Chrome ihn sonst doppelt an Screenreader weitergibt. |

Ein `DbfRadioButton` steht immer in einer `DbfRadioGroup`. Statt der Radio Buttons kann dort auch ein `DbfSegmentedButton` stehen (Vorschlag, siehe [Segmented Button in einem Formular](/komponenten/segmented-button#in-einem-formular)). Die Gruppe vergibt die `id`s selbst (`useId()`) und verbindet Hilfetexte und Fehlermeldung. Gibst du der Gruppe eine `id`, bekommt ihre erste verfügbare Möglichkeit diese `id`: Auf sie verlinkt die Error Summary. Einen Prop `readonly` gibt es nicht: Eine Antwort, die feststeht, zeigst du als Text.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfRadioGroup(
    legend: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    error: String? = null,
    optional: Boolean = false,
    content: @Composable ColumnScope.() -> Unit,
)

@Composable
fun DbfRadioButton(
    selected: Boolean,
    onClick: () -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    enabled: Boolean = true,
)
```

```kotlin
DbfRadioGroup(
    legend = "Wie nimmst du an der Mitgliederversammlung teil?",
    hint = "Die Satzung gibt dir das Recht, per Videotelefonie teilzunehmen.",
    error = model.participationError,
) {
    DbfRadioButton(
        selected = model.participation == Participation.OnSite,
        onClick = { model.participation = Participation.OnSite },
        label = "Vor Ort",
    )
    DbfRadioButton(
        selected = model.participation == Participation.Video,
        onClick = { model.participation = Participation.Video },
        label = "Per Videotelefonie",
        hint = "Nur Mitglieder dürfen bei dir zusehen …",
    )
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/radio-button_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/radio-button_light.png" alt="Eine Frage mit zwei Radio Buttons, „Per Videotelefonie“ ist gewählt" width="360" height="360"></picture></div><figcaption class="example-caption">Die Frage aus dem Beispiel in einer Android-App.</figcaption></figure>

- Grundlage für den Kreis ist `RadioButton` aus Material&nbsp;3. Er ist rund wie unser Kreis (Entscheidung D&#8209;069) und behält die Größe von Android. Die Farben kommen aus den Rollen, über `RadioButtonDefaults.colors()`, im hellen Modus aus `DbfTokens.LightRoles`, im dunklen aus `DbfTokens.DarkRoles`: `action` für einen ausgewählten, `borderControl` für einen nicht ausgewählten Radio Button (etwa `DbfTokens.DarkRoles.borderControl`).
- Die Möglichkeiten stehen in einer `Column` mit `Modifier.selectableGroup()`. So weiß TalkBack, dass sie zusammengehören.
- Die ganze Zeile ist die Trefferfläche: `Modifier.selectable(selected = selected, onClick = onClick, role = Role.RadioButton)` an der Zeile, `onClick = null` am `RadioButton`. Sie ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`). Ein Hilfetext zur Möglichkeit steht in der Zeile unter der Beschriftung. `selectable` fasst alles in der Zeile zusammen, so liest TalkBack Beschriftung, Zustand und Hilfetext in einem.
- Unter dem Mauszeiger, etwa auf einem Tablet mit Maus, ändert sich der Kreis wie im Web, auch mit mehr Kontrast.
- Hat die Zeile den Fokus, etwa über eine Tastatur, zeigt der Kreis den Fokusrahmen wie im Web: eine Linie in `focusInner` von 3&#8239;dp (`DbfTokens.Sizes.focusOutline`) mit einem Saum in `focusOuter` bis 6&#8239;dp (`DbfTokens.Sizes.focusHalo`, Entscheidung D&#8209;021).
- Die Gruppenbeschriftung ist für TalkBack eine Überschrift (`Modifier.semantics { heading() }`). So findet man die Fragen eines Formulars schnell. Die Gruppe ist eine Einheit (`Modifier.semantics { isTraversalGroup = true }`), damit TalkBack ihre Teile nacheinander vorliest. Zeigt die Gruppe einen Fehler, kann ihre Frage den Fokus bekommen (`Modifier.focusable(enabled = error != null)`). So führt die [Error Summary in Jetpack Compose](/komponenten/error-summary#schnittstelle-jetpack-compose) zu ihr.
- Bei einem Fehler setzt die Komponente `Modifier.semantics { error(error) }` an jede Möglichkeit. Den sichtbaren Text der Fehlermeldung blendet sie für TalkBack aus (`Modifier.clearAndSetSemantics {}`), damit TalkBack ihn nicht noch einmal vorliest. Ob TalkBack den Fehler an jeder Möglichkeit ansagt und die Gruppenbeschriftung mit der ersten, ist auf einem Gerät noch zu prüfen.
- Statt der Radio Buttons kann in der Gruppe auch ein `DbfSegmentedButton` stehen (Vorschlag, siehe [Schnittstelle des Segmented Buttons in Jetpack Compose](/komponenten/segmented-button#schnittstelle-jetpack-compose)).
- Ohne `optional` muss man eine Möglichkeit wählen. Eine Eigenschaft dafür bietet die Semantik von Compose noch nicht an, wie beim Text Field. Bis dahin zeigt nur „(freiwillig)“ den Unterschied.
- Mit `enabled = false` ist eine Möglichkeit nicht verfügbar. Mit `selectable(enabled = false)` wählt ein Fingertipp die Zeile nicht aus, und TalkBack meldet sie als nicht verfügbar. Ein leerer Kreis bekommt die Farbe `borderDisabled` (`disabledUnselectedColor`), ein ausgewählter `textDisabled` (`disabledSelectedColor`). Auch die Beschriftung steht in `textDisabled`. Die halb durchsichtigen Farben von Material nehmen wir dafür nicht. Ihr Hilfetext sagt, warum.

## Schnittstelle: SwiftUI

```swift
DbfRadioGroup(
    "Wie nimmst du an der Mitgliederversammlung teil?",
    selection: $model.participation,
    options: [
        .init(.onSite, "Vor Ort"),
        .init(
            .video,
            "Per Videotelefonie",
            hint: "Nur Mitglieder dürfen bei dir zusehen …"
        ),
    ],
    hint: "Die Satzung gibt dir das Recht, per Videotelefonie teilzunehmen.",
    error: model.participationError
)
```

```swift
public enum DbfRadioGroupStyle {
    case list
    case segmentedButton(
        isCheckMarkHidden: Bool = false,
        isEqualWidth: Bool = false
    )
}

public struct DbfRadioGroup<Value: Hashable>: View {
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
        selection: Binding<Value?>,
        options: [Option],
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false,
        style: DbfRadioGroupStyle = .list
    )
}
```

- Grundlage ist ein `Picker` im Stil `.inline` in einer `Form`. Die Möglichkeiten stehen als Zeilen untereinander, die ausgewählte mit einem Häkchen, wie in den Einstellungen von iOS. Einen Kreis mit Punkt kennt iOS nicht.
- `selection` darf leer sein (`nil`): Am Anfang ist keine Möglichkeit ausgewählt. Bei einer Einstellung übergibst du den Wert, der gerade gilt.
- Gruppenbeschriftung, Hilfetext und Fehlermeldung stehen über den Möglichkeiten, wie im Web. Ein Hilfetext zu einer Möglichkeit steht unter ihrer Beschriftung und wird mit ihr vorgelesen. Bei einem Fehler liest VoiceOver nach der Beschriftung jeder Möglichkeit „Fehler:“ und die Fehlermeldung vor, wie beim Text Field. Ob VoiceOver die Gruppenbeschriftung mit der ersten Möglichkeit ansagt, ist auf einem Gerät noch zu prüfen.
- Mit `style: .segmentedButton()` zeichnet die Gruppe ihre Möglichkeiten als Segmented Button (Vorschlag, siehe [Schnittstelle des Segmented Buttons in SwiftUI](/komponenten/segmented-button#schnittstelle-swiftui)). Nur dort steht vor der Beschriftung ein Symbol (`icon`).
- Ohne `isOptional` muss man eine Möglichkeit wählen. Eine Eigenschaft, mit der VoiceOver das ansagt, bietet SwiftUI nicht. Darum zeigt nur „(freiwillig)“ den Unterschied.
- Eine Möglichkeit mit `isDisabled: true` ist nicht verfügbar: Ihre Zeile bekommt `.disabled(true)` und Schrift in der Farbe `textDisabled`. Ihr Hilfetext sagt, warum. Ob `Picker` eine einzelne Zeile so ausgraut und VoiceOver sie dann als nicht verfügbar ansagt, ist auf einem Gerät noch zu prüfen. Sonst zeichnet die Komponente die Zeilen selbst.
- Jede Zeile ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text`, `--dbf-color-role-background` | Beschriftung, Fläche des Kreises, Rahmen unter dem Mauszeiger |
| `--dbf-color-role-border-control` | Rahmen des Kreises |
| `--dbf-color-role-action` | Rahmen und Punkt eines ausgewählten Radio Buttons |
| `--dbf-color-role-action-hover` | Rahmen und Punkt eines ausgewählten Radio Buttons unter dem Mauszeiger |
| `--dbf-color-role-text-muted` | Hilfetexte |
| `--dbf-color-role-text-disabled` | Beschriftung und Punkt einer Möglichkeit, die nicht verfügbar ist |
| `--dbf-color-role-surface-disabled`, `--dbf-color-role-border-disabled` | Fläche und Rahmen des Kreises einer Möglichkeit, die nicht verfügbar ist |
| `--dbf-color-role-error` | Fehlermeldung, Symbol und Leiste |
| `--dbf-border-control`, `--dbf-radius-dot` | Rahmen von 2&#8239;px, Kreis und Punkt |
| `--dbf-border-accent` | Leiste von 4&#8239;px |
| `--dbf-target-web` | Mindesthöhe einer Möglichkeit, 44&#8239;px |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Fokusrahmen |
| `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindesthöhe in den Apps |
| `DbfTokens.Sizes.focusOutline`, `DbfTokens.Sizes.focusHalo` | Fokusrahmen in Android-Apps |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Checkbox](/komponenten/checkbox) – wenn mehrere Möglichkeiten zutreffen können
- [Segmented Button](/komponenten/segmented-button){lang=en} – für zwei bis vier kurze Möglichkeiten
- [Text Field](/komponenten/text-field){lang=en} – mit denselben Hilfetexten, Fehlermeldungen und Regeln für Pflichtangaben und freiwillige Angaben
- [Button](/komponenten/button) – schickt das Formular ab
- [Error Summary](/komponenten/error-summary){lang=en} – nennt oben im Formular alle Fehler und verlinkt auf ihre Felder
- [Dropdown](/komponenten/dropdown) – für eine Möglichkeit aus einer längeren Liste
- <span lang="en">Selection List</span> – für eine längere Liste, die immer offen ist (geplant)
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Radios](https://design-system.service.gov.uk/components/radios/){lang=en}.
- W3C (2026): [H71: Providing a description for groups of form controls using fieldset and legend elements](https://www.w3.org/WAI/WCAG22/Techniques/html/H71){lang=en}. Technik zu den WCAG.
- W3C (2026): [ARIA in HTML](https://www.w3.org/TR/html-aria/){lang=en}. Erlaubte Rollen für `fieldset`.
- W3C (2023): [Accessible Rich Internet Applications (WAI-ARIA) 1.2](https://www.w3.org/TR/wai-aria-1.2/#radiogroup){lang=en}. Die Rolle `radiogroup`.
- W3C (2026): [Radio Group Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
- a11ysupport.io (2021): [aria-required attribute on role=radiogroup](https://a11ysupport.io/tests/tech__aria__aria-required-radiogroup){lang=en}. Tests mit Screenreadern auf Computern und Smartphones.
- Digitale Barrierefreiheit e.V. (2026): [Satzung <span class="file-link-details">(PDF, 388&#8239;KB)</span>](https://digitale-barrierefreiheit.org/files/satzung.pdf){.file-link}. Fassung vom 6.&nbsp;Mai 2026, §&#8239;13 Absatz&nbsp;2.
- Google (2026): [Radio button](https://developer.android.com/develop/ui/compose/components/radio-button){lang=en}. Jetpack Compose.
- Apple (2026): [InlinePickerStyle](https://developer.apple.com/documentation/swiftui/inlinepickerstyle){lang=en}. SwiftUI.
