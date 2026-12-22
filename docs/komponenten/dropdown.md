---
title: Dropdown
description: Ein Dropdown ist eine Liste zum Aufklappen, aus der du eine Möglichkeit wählst. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Dropdown

<p class="lead">Ein Dropdown ist eine Liste zum Aufklappen, aus der du eine Möglichkeit wählst. Zugeklappt zeigt es nur die gewählte. Das spart Platz, versteckt aber, was es zu wählen gibt. Nimm ein Dropdown deshalb erst, wenn eine Liste zu lang für Radio Buttons ist (Vorschlag).</p>

Status: Entwurf. Wie die offene Liste aussieht, hat der Verein im Dezember 2026 entschieden (Entscheidung D&#8209;081). Über andere Regeln hat er noch nicht entschieden. Sie tragen den Zusatz „(Vorschlag)“ und stehen ebenfalls in D&#8209;081. Die Schnittstellen können sich bis zur Prüfung durch den Verein noch ändern.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="dropdown-bundesland">In welchem Bundesland wohnst du?</label><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-bundesland" data-size="27" autocomplete="address-level1" aria-required="true" aria-invalid="false"><option value="">Bitte wählen</option><option>Baden-Württemberg</option><option>Bayern</option><option>Berlin</option><option>Brandenburg</option><option>Bremen</option><option>Hamburg</option><option>Hessen</option><option>Mecklenburg-Vorpommern</option><option>Niedersachsen</option><option>Nordrhein-Westfalen</option><option>Rheinland-Pfalz</option><option>Saarland</option><option>Sachsen</option><option>Sachsen-Anhalt</option><option>Schleswig-Holstein</option><option>Thüringen</option></select></div></div></div><figcaption class="example-caption">Ein Dropdown mit den 16 Bundesländern, so breit wie der längste Name.</figcaption></figure>

## Wann verwenden

Nimm ein Dropdown, wenn alle drei Punkte zutreffen:

- Jemand wählt genau eine Möglichkeit.
- Es gibt mehr als sechs Möglichkeiten, aber nicht viel mehr als 15 (Vorschlag).
- Man weiß schon vorher, was in der Liste steht (Vorschlag), etwa die Bundesländer oder die Wochentage.

## Wann nicht verwenden

Manche Menschen kommen mit Dropdowns schwer zurecht. In Tests der britischen Regierung (GOV.UK) konnten einige die Liste nicht wieder schließen. Andere wollten etwas hineinschreiben oder haben nicht bemerkt, dass die Liste noch weitergeht. Wieder andere haben versucht, sie auf dem Smartphone mit zwei Fingern zu vergrößern. Prüfe deshalb zuerst, ob etwas anderes passt:

- Bis zu sechs Möglichkeiten zeigst du als [Radio Buttons](/komponenten/radio-button) (Vorschlag). Dort sieht man alle auf einen Blick und wählt mit einem Klick. Für zwei bis vier kurze geht auch ein [Segmented Button](/komponenten/segmented-button) (Vorschlag D&#8209;078).
- Können mehrere Möglichkeiten zutreffen, nimmst du [Checkboxen](/komponenten/checkbox). Für eine längere Liste, die immer offen bleibt, ist die Selection List geplant.
- Was man auswendig weiß, etwa das eigene Geburtsjahr, ist in einem [Text Field](/komponenten/text-field) schneller geschrieben als in einer Liste gefunden.
- Bei sehr langen Listen, etwa allen Ländern der Welt, frag zuerst etwas, das die Liste kürzer macht (Vorschlag). Ein Feld, das beim Schreiben passende Vorschläge zeigt, gibt es im Design-System noch nicht.
- Ein Menü, das durch eine Website führt, ist kein Dropdown, sondern eine Liste von [Links](/komponenten/link) (Entscheidung D&#8209;028).

## Anatomie

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="dropdown-anatomie">Welcher Wochentag passt dir am besten?</label><p class="field-hint" id="dropdown-anatomie-hint">Wähle den Tag, an dem du meistens Zeit hast.</p><div class="demo-dropdown"><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-anatomie" data-size="17" aria-describedby="dropdown-anatomie-hint"><option value="">Bitte wählen</option><option>Montag</option><option>Dienstag</option><option selected>Mittwoch</option><option>Donnerstag</option><option>Freitag</option><option>Samstag</option><option>Sonntag</option></select></div><div class="demo-option-list"><div class="demo-option demo-option-prompt">Bitte wählen</div><div class="demo-option">Montag</div><div class="demo-option">Dienstag</div><div class="demo-option demo-option-chosen">Mittwoch</div><div class="demo-option">Donnerstag</div><div class="demo-option">Freitag</div><div class="demo-option">Samstag</div><div class="demo-option">Sonntag</div></div></div></div></div><figcaption class="example-caption">Bild eines offenen Dropdowns: Beschriftung, Hilfetext, Auswahlfeld mit Symbol, Liste und Häkchen vor „Mittwoch“.<span class="example-on-paper"> Auf Papier fehlt das Symbol.</span></figcaption></figure>

1. Beschriftung (<span lang="en">label</span>) und Hilfetext (<span lang="en">hint</span>): wie in der [Anatomie des Text Fields](/komponenten/text-field#anatomie). Der Zusatz „(freiwillig)“, die Fehlermeldung und die Leiste stehen an denselben Stellen wie dort.
2. Auswahlfeld (<span lang="en">control</span>): zeigt die gewählte Möglichkeit. Hat noch niemand gewählt, steht dort „Bitte wählen“. Rahmen und Ecken sind wie beim Text Field.
3. Symbol „Aufklappen“ (<span lang="en">icon</span>) am Ende (Vorschlag): zeigt, dass sich hier eine Liste öffnet.
4. Liste (<span lang="en">list</span>): öffnet sich unter dem Auswahlfeld (Vorschlag), damit die Frage sichtbar bleibt. Die Liste verdeckt dort den Inhalt der Seite. Nur wenn unter dem Auswahlfeld keine fünf Möglichkeiten ins Fenster passen, öffnet sie sich über dem Auswahlfeld (Vorschlag). Passen auch dort keine fünf, etwa bei starker Vergrößerung, legt sie sich auf das Auswahlfeld (Vorschlag).
5. Möglichkeit (<span lang="en">option</span>): eine Zeile der Liste.
6. Häkchen (<span lang="en">check mark</span>): steht vor der gewählten Möglichkeit (Entscheidung D&#8209;081) und sieht aus wie das Häkchen einer Checkbox.

## Varianten

### Breite

Ein Dropdown ist so breit wie seine längste Möglichkeit (Vorschlag). So passt jede Möglichkeit ganz hinein. Und das Feld bleibt gleich breit, wenn jemand etwas anderes wählt.

| Breite | So setzt du sie | Wofür |
| --- | --- | --- |
| So breit wie die längste Möglichkeit (Vorschlag) | Das Attribut `data-size` mit der Zahl ihrer Zeichen plus 5, etwa `data-size="27"` für „Mecklenburg-Vorpommern“ mit 22&nbsp;Zeichen | Für fast jedes Dropdown |
| Lesebreite, etwa 70 Zeichen (Vorschlag) | Ohne `data-size` | Wenn sich lange Möglichkeiten nicht vermeiden lassen, etwa die Titel von Veranstaltungen |

`data-size` zählt wie `size` beim Text Field in der Breite der Ziffer 0. Drei der fünf zusätzlichen Zeichen sind für das Symbol. Die anderen zwei sind für Menschen, die größere Buchstabenabstände eingestellt haben, denn Firefox schneidet ab, was nicht ins Feld passt. Haben `data-size` und `size` dieselbe Zahl, sind Dropdown und Text Field gleich breit und enden auf einer Linie. Das Attribut `size` selbst nimmst du hier nicht: Damit zeigt der Browser eine Liste, die immer offen ist.

Manche Browser können die Zahl aus `data-size` noch nicht in CSS lesen. Sie berechnen die Breite selbst: Jede Möglichkeit passt ins Feld, aber Dropdown und Text Field enden nicht genau auf einer Linie, auch wenn `data-size` und `size` dieselbe Zahl haben.

### Frage

Bei einer Frage steht am Anfang „Bitte wählen“ (Vorschlag). Keine Möglichkeit ist vorausgewählt, denn eine vorausgewählte übersieht man leicht, und sie gilt dann als Antwort. „Bitte wählen“ bleibt als erste Zeile in der Liste (Vorschlag). So kann man eine Antwort auch wieder zurücknehmen.

### Einstellung

Eine Einstellung, etwa die Reihenfolge von Terminen, hat immer einen Wert. Ausgewählt ist, was gerade gilt, und „Bitte wählen“ fehlt (Vorschlag). Eine Einstellung bekommt weder „(freiwillig)“ noch `aria-required`.

Auch eine geänderte Einstellung gilt erst, wenn jemand sie mit einem Button bestätigt (Vorschlag, siehe [Verhalten](#verhalten)). Der Button steht neben dem Feld auf derselben Linie. Reicht der Platz dafür nicht, steht er darunter. In Apps darf eine Einstellung sofort gelten (Vorschlag). Dort öffnet sich immer erst die Liste, und niemand wählt aus Versehen mit einer Taste.

<figure class="example"><div class="example-stage"><div class="field-with-action"><div class="field"><label class="field-label" for="dropdown-termine">Termine ab</label><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-termine" data-size="14"><option>Januar</option><option>Februar</option><option>März</option><option>April</option><option>Mai</option><option>Juni</option><option>Juli</option><option>August</option><option>September</option><option>Oktober</option><option>November</option><option selected>Dezember</option></select></div></div><button type="button" class="button">Anwenden</button></div></div><figcaption class="example-caption">Eine Einstellung: Gerade gilt „Dezember“. Ein anderer Monat gilt erst nach einem Klick auf „Anwenden“.</figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe des Auswahlfelds | mindestens 48&#8239;px, wie beim Text Field. Passt eine Möglichkeit nicht in eine Zeile, bricht sie um, und das Feld wird höher. Firefox und ältere Browser kürzen sie dort mit „…“. |
| Innenabstand | 12&#8239;px an den Seiten, 8&#8239;px oben und unten |
| Rahmen | 2&#8239;px, unter dem Mauszeiger 4&#8239;px, nach innen (Vorschlag) |
| Symbol „Aufklappen“ | 22,5&#8239;px groß, 12&#8239;px vom Rahmen entfernt |
| Abstand zwischen Auswahlfeld und Liste | 8&#8239;px |
| Möglichkeit in der Liste | mindestens 44&#8239;px hoch, 8&#8239;px Abstand zur nächsten |
| Häkchen | so groß und so dick wie das [Häkchen einer Checkbox](/komponenten/checkbox#größen-und-abstände) (Entscheidung D&#8209;081) |
| Breite der Liste | mindestens so breit wie das Auswahlfeld, höchstens die Lesebreite |
| Höhe der Liste | so hoch wie nötig, höchstens bis zum Rand des Fensters. Folgen unten weitere Möglichkeiten, endet der sichtbare Teil der Liste mitten in einer Möglichkeit, auch nach dem Scrollen (Vorschlag). Daran sieht man, dass die Liste weitergeht. |
| Abstand zwischen Auswahlfeld und Button | 16&#8239;px |
| Alle anderen Abstände | siehe [Größen und Abstände des Text Fields](/komponenten/text-field#größen-und-abstände) |

In Fenstern unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, steht das Symbol unter der gewählten Möglichkeit (Vorschlag). So haben die Wörter mehr Platz.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column"><div class="field"><label class="field-label" for="dropdown-breit">In welchem Bundesland wohnst du?</label><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-breit" data-size="24" aria-invalid="false"><option>Nordrhein-Westfalen</option></select></div></div></div><div class="demo-column demo-column-window"><div class="field"><label class="field-label" for="dropdown-schmal">In welchem Bundesland wohnst du?</label><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-schmal" data-size="24" aria-invalid="false"><option>Nordrhein-Westfalen</option></select></div></div></div></div></div><figcaption class="example-caption">Zweimal dasselbe Dropdown. Das zweite sieht so aus wie in einem Fenster unter 20&#8239;rem Breite.<span class="example-on-paper"> Auf Papier fehlt das Symbol.</span></figcaption></figure>

Wie jedes Feld steht auch ein Dropdown nur auf dem Hintergrund der Seite.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Fläche und Rahmen wie beim Text Field. „Bitte wählen“ steht in der Farbe für Nebentext, eine gewählte Möglichkeit in der Textfarbe. |
| Zeiger darüber | Der Rahmen bekommt die Textfarbe und wird nach innen doppelt so breit (Vorschlag), wie bei einem [Toggle Button](/komponenten/toggle-button). In der offenen Liste wird die Fläche einer Möglichkeit etwas dunkler, im dunklen Modus etwas heller: 8&#8239;% der Textfarbe (Vorschlag). Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um das Auswahlfeld, wie beim Text Field |
| Offen | Die Liste verdeckt den Inhalt darunter. Der Fokusrahmen steht um die Möglichkeit, die du gerade erreicht hast. |
| Fehler | Rahmen und Leiste in der Farbe für Fehler, darüber die Fehlermeldung |
| Nicht verfügbar | Graue Fläche, blasser Rahmen, Schrift und Symbol in der Farbe für Nebentext. Der Hilfetext sagt, warum. |
| Schreibgeschützt | Gibt es nicht. Eine Antwort, die feststeht, zeigst du als Text (Entscheidung D&#8209;071). |

### Mauszeiger und Fokus

Ein Klick öffnet hier sofort etwas, wie bei einem Button. Darum ändert ein Dropdown unter dem Mauszeiger sein Aussehen, anders als ein [Text Field](/komponenten/text-field) (Vorschlag).

<figure class="example"><div class="example-stage" inert><div class="form"><div class="field"><label class="field-label" for="dropdown-zeiger">Welcher Wochentag passt dir am besten?</label><div class="field-dropdown"><select class="field-dropdown-control demo-pointer" id="dropdown-zeiger" data-size="17" aria-invalid="false"><option value="">Bitte wählen</option><option>Montag</option><option>Dienstag</option><option>Mittwoch</option><option>Donnerstag</option><option>Freitag</option><option>Samstag</option><option>Sonntag</option></select></div></div><div class="field"><label class="field-label" for="dropdown-fokus">Welcher Monat passt dir am besten?</label><div class="field-dropdown"><select class="field-dropdown-control demo-focus" id="dropdown-fokus" data-size="17" aria-invalid="false"><option value="">Bitte wählen</option></select></div></div></div></div><figcaption class="example-caption">Oben steht der Mauszeiger dauerhaft auf dem Auswahlfeld. Das untere zeigt den Fokusrahmen, auch im Druck.</figcaption></figure>

### Offene Liste

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="dropdown-offen">Welcher Wochentag passt dir am besten?</label><div class="demo-dropdown"><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-offen" data-size="17"><option value="">Bitte wählen</option><option>Montag</option><option>Dienstag</option><option selected>Mittwoch</option><option>Donnerstag</option><option>Freitag</option><option>Samstag</option><option>Sonntag</option></select></div><div class="demo-option-list"><div class="demo-option demo-option-prompt">Bitte wählen</div><div class="demo-option">Montag</div><div class="demo-option">Dienstag</div><div class="demo-option demo-option-chosen">Mittwoch</div><div class="demo-option demo-focus">Donnerstag</div><div class="demo-option">Freitag</div><div class="demo-option demo-pointer">Samstag</div><div class="demo-option">Sonntag</div></div></div></div></div><figcaption class="example-caption">Bild einer offenen Liste: „Mittwoch“ ist gewählt, auf „Donnerstag“ liegt der Fokus, auf „Samstag“ steht der Mauszeiger.</figcaption></figure>

Die gewählte Möglichkeit steht auf einer Fläche im Blau der Buttons, in Semibold und mit einem Häkchen davor (Entscheidung D&#8209;081). Dieselbe Fläche hat ein [Toggle Button](/komponenten/toggle-button), der an ist. Am [ersten Beispiel](#dropdown) kannst du eine Liste selbst öffnen.

Öffnet man die Liste mit der Tastatur, steht der Fokus zuerst auf der gewählten Möglichkeit. Ist noch nichts gewählt, steht er auf „Bitte wählen“.

Am Computer zeichnen wir die Liste selbst: in Chrome, in Edge und ab Version&nbsp;27.3 auch in Safari (Entscheidung D&#8209;081). Firefox und ältere Browser zeigen ihre eigene. Auf Smartphone und Tablet öffnet sich die Liste des Geräts (Entscheidung D&#8209;081). Viele kennen sie aus ihren Apps, und sie lässt sich gut mit dem Finger bedienen. Auswählen kann man überall.

### Fehler

Schickt jemand das Formular ab, ohne zu wählen, sagt die Fehlermeldung, was fehlt.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="dropdown-fehler">In welchem Bundesland wohnst du?</label><p class="field-error" id="dropdown-fehler-error">Fehler: Wähle dein Bundesland aus.</p><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-fehler" data-size="27" autocomplete="address-level1" aria-required="true" aria-invalid="true" aria-describedby="dropdown-fehler-error"><option value="">Bitte wählen</option><option>Baden-Württemberg</option><option>Bayern</option><option>Berlin</option><option>Brandenburg</option><option>Bremen</option><option>Hamburg</option><option>Hessen</option><option>Mecklenburg-Vorpommern</option><option>Niedersachsen</option><option>Nordrhein-Westfalen</option><option>Rheinland-Pfalz</option><option>Saarland</option><option>Sachsen</option><option>Sachsen-Anhalt</option><option>Schleswig-Holstein</option><option>Thüringen</option></select></div></div></div><figcaption class="example-caption">Ein Dropdown nach dem Abschicken: Es ist noch nichts gewählt.</figcaption></figure>

### Nicht verfügbar

Ein Dropdown, das auf eine andere Antwort wartet, zeigst du am besten erst nach dieser Antwort. Geht das nicht, bekommt es `disabled`, und der Hilfetext sagt, wann es verfügbar ist (Entscheidung D&#8209;071).

<figure class="example"><div class="example-stage"><div class="form"><fieldset class="field-group"><legend class="field-legend">Dein Wohnort <span class="field-optional">(freiwillig)</span></legend><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="wohnort" value="deutschland" aria-invalid="false" data-enables="dropdown-land">Ich wohne in Deutschland</label></div></fieldset><div class="field"><label class="field-label" for="dropdown-land">In welchem Bundesland wohnst du? <span class="field-optional">(freiwillig)</span></label><p class="field-hint" id="dropdown-land-hint">Erst wenn du oben „Ich wohne in Deutschland“ auswählst, kannst du hier dein Bundesland wählen.</p><div class="field-dropdown"><select class="field-dropdown-control" id="dropdown-land" data-size="27" autocomplete="address-level1" disabled aria-describedby="dropdown-land-hint"><option value="">Bitte wählen</option><option>Baden-Württemberg</option><option>Bayern</option><option>Berlin</option><option>Brandenburg</option><option>Bremen</option><option>Hamburg</option><option>Hessen</option><option>Mecklenburg-Vorpommern</option><option>Niedersachsen</option><option>Nordrhein-Westfalen</option><option>Rheinland-Pfalz</option><option>Saarland</option><option>Sachsen</option><option>Sachsen-Anhalt</option><option>Schleswig-Holstein</option><option>Thüringen</option></select></div></div></div></div><figcaption class="example-caption">Das Dropdown ist nicht verfügbar, bis jemand die Checkbox darüber auswählt.</figcaption></figure>

Auch eine einzelne Möglichkeit in der Liste kann `disabled` sein. In der Liste ist aber kein Platz für den Grund. Steht er nicht im Hilfetext des Dropdowns, lässt du die Möglichkeit weg (Vorschlag).

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist das Auswahlfeld fast schwarz (Neutral 950). Die Liste ist etwas heller (Neutral 900), denn sie liegt über der Seite. Beide haben einen grauen Rahmen (Neutral 400). Die gewählte Möglichkeit steht in dunkler Schrift auf Hellblau (Blau 300).

In den Kontrastmodi von Windows stehen Auswahlfeld und Liste in den Farben des Systems. Die Fläche der gewählten Möglichkeit bekommt die Hervorhebungsfarbe. Schrift und Häkchen stehen in der Gegenfarbe dazu, wie bei einem eingeschalteten Toggle Button. Unter dem Mauszeiger bekommt der Rahmen des Auswahlfelds die Hervorhebungsfarbe (Vorschlag). In der offenen Liste umgibt eine Linie in dieser Farbe die Möglichkeit unter dem Mauszeiger (Vorschlag).

Auf Papier steht nur die gewählte Möglichkeit, das Symbol entfällt. Hat noch niemand gewählt, bleibt das Feld leer (Vorschlag). So kann man seine Antwort von Hand hineinschreiben.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf das Dropdown. In der offenen Liste: wählt die Möglichkeit mit dem Fokus aus und schließt die Liste (Entscheidung D&#8209;081, siehe [Tabulatortaste](#tabulatortaste)). |
| Leertaste | Öffnet die Liste. In der offenen Liste: wählt die Möglichkeit mit dem Fokus aus und schließt die Liste. In Firefox bewirkt die Leertaste dort nichts. |
| Eingabetaste | In der offenen Liste: wählt die Möglichkeit mit dem Fokus aus und schließt die Liste |
| Pfeil nach unten, Pfeil nach oben | In der offenen Liste: nächste oder vorige Möglichkeit |
| Pos1, Ende | In der offenen Liste: erste oder letzte Möglichkeit |
| Buchstaben | In der offenen Liste: springen zur nächsten Möglichkeit, die mit diesen Buchstaben beginnt |
| Esc-Taste | Schließt die Liste. Die Auswahl bleibt, wie sie war. |

Ist die Liste geschlossen, unterscheiden sich die Browser. Nur die Leertaste öffnet die Liste überall. Für die anderen Tasten gilt:

- Die Eingabetaste öffnet die Liste in Chrome und Edge unter Windows und Linux. Auf dem Mac schickt sie in Chrome, Edge und Safari stattdessen das Formular ab, wie in einem Text Field. So steht es im Quelltext der Browser, auf einem Mac ist es noch zu prüfen. In Firefox bewirkt die Eingabetaste nichts.
- Die Pfeiltasten öffnen die Liste in Chrome, Edge und Safari, in Firefox nur auf dem Mac. In Firefox unter Windows und Linux wählen sie sofort die nächste Möglichkeit aus.
- Ein Buchstabe wählt überall sofort aus.

Für jede Auswahl gilt:

- Eine Auswahl öffnet nie sofort eine andere Seite und schickt das Formular nicht ab (Erfolgskriterium 3.2.2). Auch was sie auf der Seite ändert, gilt erst mit einem Button (Vorschlag). Sonst ändert sich die Seite bei jeder Möglichkeit, an der jemand mit den Pfeiltasten vorbeikommt.
- Nach dem Klick auf den Button sagt die Seite in einem Bereich mit `role="status"`, was sich geändert hat (Vorschlag), etwa „12 Termine ab Dezember“. Sonst merken Menschen mit Screenreader oder mit starker Vergrößerung nicht, dass es geklappt hat.
- Was jemand in einem Dropdown wählt, ändert nie die Liste eines anderen Dropdowns (Vorschlag). Dass zwei Listen zusammenhängen, ist für viele schwer zu erkennen. Frag stattdessen auf zwei Seiten nacheinander.

Für Fehlermeldungen und Error Summary gilt dasselbe wie beim [Prüfen des Text Fields](/komponenten/text-field#prüfen).

### Tabulatortaste

In den eigenen Listen von Chrome und Firefox wählt die Tabulatortaste die Möglichkeit mit dem Fokus aus. Zeichnen wir die Liste selbst, schließt die Tabulatortaste sie nur. Die Möglichkeit mit dem Fokus wird dann nicht ausgewählt, und niemand erfährt davon. Dieses Skript gleicht das aus (Entscheidung D&#8209;081):

```js
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab' || event.defaultPrevented) return
  if (event.ctrlKey || event.altKey || event.metaKey) return
  const option = event.target.closest?.(
    '.field-dropdown-control option',
  )
  if (!option || option.selected) return
  const select = option.closest('select')
  option.selected = true
  for (const type of ['input', 'change'])
    select.dispatchEvent(new Event(type, { bubbles: true }))
})
```

Wer nichts ändern will, schließt die Liste mit der Esc-Taste. Nach der Tabulatortaste steht der Fokus wieder auf dem Dropdown. Nur in Safari geht er gleich zum nächsten Element. Ohne JavaScript wählt man mit der Eingabetaste aus.

Erreicht die Tabulatortaste ein Dropdown unterhalb des Fensters, scrollt der Browser es ins Bild. Ist das Fenster hoch genug, lässt das CSS dabei unter dem Auswahlfeld Platz für die Liste (Vorschlag). Ohne diesen Platz öffnet sich die Liste über dem Auswahlfeld und verdeckt die Frage.

## Barrierefreiheit

### Name, Beschreibung und Zustand

- Das Dropdown ist ein natives `<select>` mit einem `<label>`. Screenreader kennen es: Sie bekommen vom Browser die Beschriftung, die gewählte Möglichkeit und die Angabe, ob die Liste offen ist. Eine nachgebaute Liste aus `<div>`-Elementen nehmen wir nicht.
- Für Hilfetext, Fehlermeldung, `aria-required` und `aria-invalid` gelten dieselben Regeln wie unter [Name, Beschreibung und Zustand des Text Fields](/komponenten/text-field#name-beschreibung-und-zustand).
- „Bitte wählen“ hat einen leeren Wert (`value=""`). Daran erkennt die Prüfung, dass eine Antwort fehlt.
- Welche Möglichkeit gewählt ist, zeigen das Häkchen und die Schrift, nicht nur die Farbe (1.4.1).
- Das Symbol zeichnet das CSS, Screenreader übergehen es. Ein Klick darauf öffnet die Liste wie ein Klick auf das Feld.

### Zielgröße

Das Auswahlfeld ist mindestens 48&#8239;px hoch, jede Möglichkeit in der Liste mindestens 44&#8239;px, mit 8&#8239;px Abstand zur nächsten (Erfolgskriterium 2.5.5). Die Liste des Geräts richtet sich nach dessen Einstellungen.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Möglichkeit und Symbol `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Möglichkeit und Symbol `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| „Bitte wählen“ `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| „Bitte wählen“ `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Möglichkeit in der Liste `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| „Bitte wählen“ in der Liste `neutral-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen der Liste `neutral-400` auf `neutral-900` | dunkel | 5,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| In der Liste gewählt: Weiß `neutral-0` auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| In der Liste gewählt: `neutral-950` auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Nicht verfügbar: Schrift `neutral-700` auf `neutral-100` | hell | 6,5&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Schrift `neutral-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | keine (ausgenommen) |

Hilfetext und Fehlermeldung haben die Kontraste des Text Fields.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.5 Bestimmung des Eingabezwecks, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Darstellung, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung, 3.3.2 Beschriftungen oder Anweisungen, 3.3.3 Fehlerempfehlung, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Die Beschriftung stellt die Frage oder nennt die Angabe: „In welchem Bundesland wohnst du?“ Sie steht immer über dem Feld. „Bitte Bundesland wählen“ als erste Zeile der Liste ersetzt sie nicht.
- Für „noch nichts gewählt“ steht immer „Bitte wählen“ (Vorschlag), keine Striche und kein leeres Feld.
- Möglichkeiten sind kurz und beginnen mit dem Wort, an dem man sie erkennt. Denn wer einen Buchstaben tippt, springt zur nächsten Möglichkeit, die damit beginnt.
- Schreib die Möglichkeiten aus: „Nordrhein-Westfalen“, nicht „NRW“.
- Ordne die Möglichkeiten in einer Reihenfolge, die sich aus der Sache ergibt, etwa Wochentage ab Montag. Gibt es keine, ordne sie alphabetisch. Jede Möglichkeit steht nur einmal in der Liste (Vorschlag). Stell häufige nicht zusätzlich an den Anfang.
- Zwischenüberschriften gibt es in der Liste nicht (Vorschlag). Sie machen eine lange Liste noch länger. Brauchst du Zwischenüberschriften, frag stattdessen auf zwei Seiten nacheinander.
- „Weiß ich nicht“ oder „Keine davon“ steht am Ende, wenn das eine gültige Antwort ist.
- Die Fehlermeldung sagt, was zu wählen ist: „Wähle dein Bundesland aus.“

## So und nicht so

| So | Nicht so |
| --- | --- |
| Radio Buttons für „Vor Ort“ und „Per Videotelefonie“ (Vorschlag) | Ein Dropdown, das zwei Möglichkeiten versteckt |
| Ein Text Field für das Geburtsjahr | Ein Dropdown mit hundert Jahreszahlen |
| „Bitte wählen“ am Anfang einer Frage (Vorschlag) | „Baden-Württemberg“ vorausgewählt, weil es zuerst kommt |
| Ein Button „Anwenden“ neben dem Dropdown (Vorschlag) | Termine, die sich neu sortieren, sobald jemand etwas wählt |
| Ein natives `<select>` | Eine nachgebaute Liste, die sich nicht mit Tastatur und Screenreader bedienen lässt |
| Links zu den Unterseiten | Ein Dropdown als Menü einer Website |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Für Beschriftung, Hilfetext und Fehlermeldung nimmst du die [CSS-Klassen des Text Fields](/komponenten/text-field#schnittstelle-css-klassen).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.field-dropdown` | Das Element um das `<select>`. Es zeigt am Ende das Symbol „Aufklappen“. |
| `.field-dropdown-control` | Das Auswahlfeld auf einem `<select>` |
| `data-size` | Breite in Zeichen: die Länge der längsten Möglichkeit plus 5 (siehe [Breite](#breite)) |
| `value=""` | An der ersten Möglichkeit „Bitte wählen“: Sie zählt nicht als Antwort (Vorschlag) und steht in der Farbe für Nebentext. |
| `disabled` | Nicht verfügbar. Immer mit einem Hilfetext, der sagt, warum. |
| `.field-with-action` | Um ein Feld und den Button, der es anwendet: Beide stehen in einer Zeile. Ist sie zu schmal, steht der Button darunter. |

```html
<div class="field">
  <label class="field-label" for="wochentag">
    Welcher Wochentag passt dir am besten?
  </label>
  <div class="field-dropdown">
    <select
      class="field-dropdown-control"
      id="wochentag"
      name="wochentag"
      data-size="17"
      aria-required="true"
      aria-invalid="false">
      <option value="">Bitte wählen</option>
      <option>Montag</option>
      <option>Dienstag</option>
      <option>Mittwoch</option>
      <option>Donnerstag</option>
      <option>Freitag</option>
      <option>Samstag</option>
      <option>Sonntag</option>
    </select>
  </div>
</div>
```

Die längste Zeile der Liste ist „Bitte wählen“ mit 12&nbsp;Zeichen. Dazu kommen 5, zusammen `data-size="17"`.

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfDropdown`

```vue-html
<DbfDropdown
  v-model="federalState"
  label="In welchem Bundesland wohnst du?"
  :options="federalStates"
  :error="errors.federalState"
  autocomplete="address-level1" />
```

```ts
const federalStates: DbfOption[] = [
  { value: 'BW', label: 'Baden-Württemberg' },
  { value: 'BY', label: 'Bayern' },
  // …
]
```

```ts
defineOptions({ inheritAttrs: false })

interface DbfOption {
  value: string
  label: string
  disabled?: boolean
}

const {
  label,
  options,
  hint,
  error,
  optional = false,
  setting = false,
  disabled = false,
} = defineProps<{
  label: string
  options: DbfOption[]
  hint?: string
  error?: string
  optional?: boolean
  setting?: boolean
  disabled?: boolean
}>()

const value = defineModel<string>({ default: '' })
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `options` | Prop | `DbfOption[]` | – | Pflicht. Die Möglichkeiten in der Reihenfolge der Liste. „Bitte wählen“ setzt die Komponente selbst davor (Vorschlag). |
| `setting` | Prop | `boolean` | `false` | Macht das Dropdown zu einer [Einstellung](#einstellung): ohne „Bitte wählen“ (Vorschlag), ohne `aria-required` und ohne „(freiwillig)“. |
| `v-model` | Model | `string` | `''` | Der Wert der gewählten Möglichkeit. Leer heißt: noch nichts gewählt. |

`label`, `hint`, `error`, `optional` und `disabled` sind wie bei [`DbfTextField`](/komponenten/text-field#schnittstelle-vue-und-nuxt). Die Breite berechnet die Komponente aus der längsten Möglichkeit (Vorschlag). Auf die Tabulatortaste reagiert die Komponente von selbst, ohne das Skript aus dem Abschnitt [Tabulatortaste](#tabulatortaste). Weitere Attribute wie `name` und `autocomplete` gibt die Komponente an das `<select>` weiter. Einen Prop `readonly` gibt es nicht: Eine Antwort, die feststeht, zeigst du als Text.

## Schnittstelle: Jetpack Compose

```kotlin
data class DbfOption<T>(
    val value: T,
    val label: String,
    val enabled: Boolean = true,
)

@Composable
fun <T> DbfDropdown(
    selected: T?,
    onSelect: (T?) -> Unit,
    options: List<DbfOption<T>>,
    label: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    error: String? = null,
    optional: Boolean = false,
    setting: Boolean = false,
    enabled: Boolean = true,
)
```

```kotlin
DbfDropdown(
    selected = model.federalState,
    onSelect = { model.federalState = it },
    options = federalStates,
    label = "In welchem Bundesland wohnst du?",
    error = model.federalStateError,
)
```

- Grundlage ist `ExposedDropdownMenuBox` aus Material&nbsp;3 mit demselben `OutlinedTextField` wie beim [Text Field in Jetpack Compose](/komponenten/text-field#schnittstelle-jetpack-compose), hier mit `readOnly = true`. Es bekommt `Modifier.menuAnchor(ExposedDropdownMenuAnchorType.PrimaryNotEditable)`: Beim Öffnen geht der Fokus in die Liste.
- Am Ende steht das Symbol von Material (`ExposedDropdownMenuDefaults.TrailingIcon`), ohne eigenen Namen. Die Rolle `Role.DropdownList` sagt TalkBack, was das Feld ist.
- Jede Möglichkeit ist ein `DropdownMenuItem`, mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`). Die gewählte steht auf der Farbe `selected`, mit dem Häkchen von Material als `leadingIcon` (Vorschlag). Sie meldet TalkBack ihren Zustand (`Modifier.semantics { selected = true }`).
- Die Liste hat einen Rahmen in `borderControl`, Ecken ohne Rundung (`DbfTokens.Sizes.radiusControl`) und keinen Schatten (`shadowElevation = 0.dp`), wie auf Websites (Vorschlag).
- Ohne `setting` steht „Bitte wählen“ als erste Zeile in der Liste (Vorschlag). Diese Zeile setzt die Auswahl auf `null`.

## Schnittstelle: SwiftUI

```swift
DbfDropdown(
    "In welchem Bundesland wohnst du?",
    selection: $model.federalState,
    options: federalStates,
    error: model.federalStateError
)
```

```swift
public struct DbfDropdown<Value: Hashable>: View {
    public struct Option {
        public init(
            _ value: Value,
            _ label: LocalizedStringKey,
            isDisabled: Bool = false
        )
    }

    public init(
        _ label: LocalizedStringKey,
        selection: Binding<Value?>,
        options: [Option],
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false,
        isSetting: Bool = false
    )
}
```

- Grundlage ist ein `Picker` im Stil `.menu`. Es öffnet sich das Menü von iOS, mit einem Häkchen vor der gewählten Möglichkeit. Das Aussehen dieses Menüs ändern wir nicht, auch nicht seinen Hintergrund aus „Liquid Glass“ (Vorschlag, siehe [Feste Flächen für Inhalte in iOS](/komponenten/#ios-feste-flachen-fur-inhalte)).
- Das Auswahlfeld hat den Rahmen des Text Fields und am Ende das Symbol, das iOS dafür nimmt (`chevron.up.chevron.down`). Beschriftung, Hilfetext und Fehlermeldung stehen darüber, wie beim [Text Field in SwiftUI](/komponenten/text-field#schnittstelle-swiftui).
- `selection` darf leer sein (`nil`). Das Auswahlfeld zeigt dann „Bitte wählen“ (Vorschlag). Ohne `isSetting` ist „Bitte wählen“ außerdem immer die erste Zeile des Menüs (Vorschlag).
- Das Feld ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.

## Verwendete Design-Tokens

Das Dropdown nimmt die [Design-Tokens des Text Fields](/komponenten/text-field#verwendete-design-tokens). Dazu kommen:

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-raised` | Fläche der offenen Liste |
| `--dbf-color-role-text-muted` | „Bitte wählen“ |
| `--dbf-color-role-selected`, `--dbf-color-role-on-selected` | Fläche und Schrift der gewählten Möglichkeit in der Liste |
| `--dbf-tint-hover` | Anteil der Textfarbe, 0,08, in der Fläche einer Möglichkeit unter dem Mauszeiger |
| `--dbf-target-web` | Mindesthöhe einer Möglichkeit, 44&#8239;px |
| `--dbf-control-choice` | Größe einer Checkbox, 24&#8239;px, aus der das Häkchen seine Maße nimmt |
| `icon-expand` | Das Symbol „Aufklappen“ |

## Verwandte Komponenten

- [Radio Button](/komponenten/radio-button){lang=en} – für bis zu sechs Möglichkeiten
- [Segmented Button](/komponenten/segmented-button){lang=en} – für zwei bis vier kurze Möglichkeiten
- [Checkbox](/komponenten/checkbox) – wenn mehrere Möglichkeiten zutreffen können
- [Text Field](/komponenten/text-field){lang=en} – für Antworten, die man auswendig weiß
- <span lang="en">Selection List</span> – für eine längere Liste, die immer offen ist (geplant)
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Select](https://design-system.service.gov.uk/components/select/){lang=en} – nur als letztes Mittel, mit den Schwierigkeiten aus Tests.
- <span lang="en">U.S. General Services Administration</span> (2026): [Select | U.S. Web Design System (USWDS)](https://designsystem.digital.gov/components/select/){lang=en} – für etwa 7 bis 15 Möglichkeiten, ohne voneinander abhängige Listen.
- Wang (2026): [Does Your Form Really Need a Dropdown List?](https://www.nngroup.com/articles/dropdown-list/){lang=en} <span lang="en">Nielsen Norman Group</span>.
- Söderlund (2018): [Drop-Down Usability: When You Should (and Shouldn’t) Use Them](https://baymard.com/research-articles/drop-down-usability){lang=en}. <span lang="en">Baymard Institute</span>, überarbeitet 2025.
- Yitbarek und Nguyen (2026): [The golden rule of Customizable Select](https://webkit.org/blog/18117/the-golden-rule-of-customizable-select/){lang=en}. <span lang="en">WebKit</span> – Listen, die eine Seite selbst gestaltet, in Safari ab Version&nbsp;27. Wir nutzen sie dort ab Version&nbsp;27.3.
- MDN (2026): [Customizable select elements](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select){lang=en}.
- MDN (2026): [attr()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/attr){lang=en} – die Funktion, mit der das CSS die Zahl aus `data-size` liest. Safari kann das ab Version&nbsp;27.3, Firefox ab Version&nbsp;155, Chrome und Edge ab Version&nbsp;133.
- W3C (2026): [Select-Only Combobox Example](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – auch dort wählt die Tabulatortaste die Möglichkeit mit dem Fokus aus.
- Chromium (2026): [select_type.cc](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/html/forms/select_type.cc){lang=en}, WebKit (2026): [HTMLSelectElement.cpp](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/html/HTMLSelectElement.cpp){lang=en} – was die Eingabetaste auf dem Mac an einem geschlossenen Dropdown bewirkt.
- Apple (2026): [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass){lang=en} – auch Menüs nehmen das durchscheinende Material an.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.2.2 [On Input](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html){lang=en}.
- Google (2026): [`ExposedDropdownMenuBoxScope`](https://developer.android.com/reference/kotlin/androidx/compose/material3/ExposedDropdownMenuBoxScope). Jetpack Compose.
- Apple (2026): [Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers){lang=en}. <span lang="en">Human Interface Guidelines</span>.
