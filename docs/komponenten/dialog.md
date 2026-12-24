---
title: Dialog
description: Ein Dialog legt sich über die Seite und stellt eine Frage oder eine kleine Aufgabe. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Dialog

<p class="lead">Ein Dialog ist ein Fenster, das sich über die Seite legt. Er stellt eine Frage oder eine kleine Aufgabe. Die Seite dahinter wartet, bis du geantwortet hast.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern. Einige Regeln sind schon entschieden und tragen den Zusatz „(Entscheidung …)“. Die meisten anderen sind Vorschläge und tragen den Zusatz „(Vorschlag)“. Die Vorschläge stehen gesammelt in D&#8209;094. Die Beispiele sind noch Bilder, die man nicht bedienen kann.

<figure class="example"><div class="example-stage" inert><div class="demo-window"><div class="demo-window-page stack"><h3 class="example-section-title">Beitrag bearbeiten</h3><div class="form"><div class="field"><label class="field-label" for="bild-frage-titel">Titel</label><input class="field-input" id="bild-frage-titel" type="text" value="Untertitel für dein Video" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="bild-frage-text">Text</label><textarea class="field-input" id="bild-frage-text" rows="5" aria-required="true" aria-invalid="false">Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können. Sie geben wieder, was gesprochen wird, und nennen wichtige Geräusche. Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.</textarea></div><div class="actions"><button class="button" type="button">Veröffentlichen</button><button class="button-quiet" type="button">Entwurf löschen</button></div></div></div><div class="dialog"><p class="dialog-title">Entwurf löschen?</p><p>Der Text ist dann weg. Du kannst ihn nicht zurückholen.</p><div class="actions"><button class="button" type="button">Entwurf löschen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div><figcaption class="example-caption">Eine Frage, bevor ein Entwurf für immer gelöscht wird. Die Seite dahinter tritt zurück.</figcaption></figure>

## Wann verwenden

Ein Dialog unterbricht. Deshalb gibt es nur drei Anlässe für ihn (Vorschlag):

- Jemand will etwas tun, das sich nicht rückgängig machen lässt (Entscheidung D&#8209;094) und ernste Folgen hat (Vorschlag). Zwei Beispiele: einen Entwurf für immer löschen oder die Fassung eines anderen Menschen durch die eigene ersetzen.
- Eine kleine Aufgabe gehört zu einer Stelle der Seite und hat höchstens drei Felder (Vorschlag), etwa „Link einfügen“.
- Jemand wird bald automatisch abgemeldet (Vorschlag, siehe [Das Ende einer Sitzung](#das-ende-einer-sitzung)).

## Wann nicht verwenden

- Was sich rückgängig machen lässt, passiert sofort und ohne Rückfrage (Entscheidung D&#8209;094). Danach sagt eine [Notice](/komponenten/notice), was passiert ist, und bietet „Rückgängig machen“ an (Entscheidung D&#8209;094).
- Hat eine Aktion ihre eigene Seite, etwa „Konto löschen“, warnt dort eine Notice mit „Achtung“ über dem Button (Vorschlag). Ein Dialog fragt dann nicht noch einmal nach (Vorschlag).
- Verlässt jemand ein Formular, speicherst du die Eingaben als Entwurf, statt nachzufragen (Vorschlag).
- Von selbst öffnet sich kein Dialog, außer vor dem Ende einer Sitzung (Vorschlag). In Tests schlossen die allermeisten Menschen solche Fenster sofort, ohne hinzusehen (siehe [Quellen](#quellen)). Und wer gerade tippt, würde Buchstaben verlieren.
- Werbung, Umfragen und Newsletter stehen nie in einem Dialog (Vorschlag).
- Was man nur wissen soll, steht auf der Seite selbst (Vorschlag), etwa in einer Notice oder einer [Disclosure](/komponenten/disclosure).
- Ein Bild zum Vergrößern bekommt einen Link zur Bilddatei oder zu einer eigenen Seite (Vorschlag). Dort kann man beliebig vergrößern, und „Zurück“ führt wieder zum Text.
- Was mehr als drei Felder, eine lange Erklärung oder mehrere Schritte braucht, bekommt eine eigene Seite (Vorschlag).
- Aus einem Dialog öffnet sich kein zweiter (Vorschlag). Nur die Warnung vor dem Ende einer Sitzung darf über einem offenen Dialog erscheinen (Vorschlag).

Warum so selten? Auf Fragen, die oft kommen, achten viel weniger Menschen. In einem Versuch mit 2.567 Menschen kam derselbe Dialog immer wieder, und dann stand darin eine neue Anweisung. Diese Anweisung bemerkten nach vielen Wiederholungen weniger als ein Drittel so viele Menschen wie nach wenigen (siehe [Quellen](#quellen)). Eine Frage schützt also nur, wenn sie selten ist.

## Anatomie

Der Dialog im Beispiel oben hat fünf Teile:

1. Fläche (<span lang="en">surface</span>): der Dialog selbst, in der Mitte des Fensters (Entscheidung D&#8209;094) und mit geraden Ecken (Vorschlag)
2. Abdunkelung (<span lang="en">backdrop</span>): auf Websites ein dunkles Blau, das über der Seite liegt (Vorschlag). In Apps dunkelt das System die Seite ab. Man erkennt noch, wo man ist, kann dort aber gerade nichts tun.
3. Titel (<span lang="en">title</span>): die Frage oder die Aufgabe, hier „Entwurf löschen?“
4. Text (<span lang="en">text</span>): ein oder zwei Sätze (Vorschlag), hier „Der Text ist dann weg. Du kannst ihn nicht zurückholen.“
5. Buttons (<span lang="en">actions</span>): zuerst die Aktion, hier „Entwurf löschen“, danach „Abbrechen“ (Entscheidung D&#8209;094)

Ein Kreuz in der Ecke gibt es nur als Variante (Entscheidung D&#8209;094), siehe [Ohne Kreuz oder mit Kreuz](#ohne-kreuz-oder-mit-kreuz).

## Varianten

### Eine Frage

Unter einer Frage stehen genau zwei Buttons (Vorschlag). Nur vor dem Ende einer Sitzung ist es einer (Vorschlag, siehe [Das Ende einer Sitzung](#das-ende-einer-sitzung)). Der Hauptbutton tut, wonach der Titel fragt. Der Nebenbutton ändert nichts und heißt meistens „Abbrechen“ (Vorschlag).

Auf Websites steht überall zuerst die Aktion, danach „Abbrechen“ (Entscheidung D&#8209;094). So beginnt der Hauptbutton an derselben Kante wie der Text darüber. Stehen die Buttons untereinander, ist der Hauptbutton oben. Auf dem Mac und auf Smartphones ist es oft umgekehrt, wenn beide Buttons nebeneinanderstehen. In einem Versuch mit 23 Menschen funktionierten Formulare am besten, in denen beide Buttons links standen und die Aktion zuerst kam. Andere kleine Studien sprechen eher für „Abbrechen“ an erster Stelle (siehe [Quellen](#quellen)).

Keiner der beiden Buttons ist rot (Vorschlag). Wer hier ankommt, hat sich schon für die Aktion entschieden, und die Wörter sagen deutlich, was passiert. Rot ist bei uns die Farbe für Fehler.

### Eine kleine Aufgabe

<figure class="example"><div class="example-stage" inert><div class="demo-window"><div class="demo-window-page stack"><div class="form"><div class="actions"><button class="button-secondary" type="button">Link einfügen</button></div><div class="field"><label class="field-label" for="bild-aufgabe-text">Text</label><textarea class="field-input" id="bild-aufgabe-text" rows="11" aria-required="true" aria-invalid="false">Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können. Sie geben wieder, was gesprochen wird, und nennen wichtige Geräusche.&#10;&#10;Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.&#10;&#10;Zeig das Video danach jemandem, der es noch nicht kennt. Kann diese Person alles mitlesen, ohne anzuhalten? Dann sind die Untertitel lang genug zu sehen.</textarea></div></div></div><div class="dialog"><p class="dialog-title">Link einfügen</p><div class="form"><div class="field"><label class="field-label" for="bild-adresse">Adresse der Seite</label><p class="field-hint" id="bild-adresse-hint">Zum Beispiel https://w3.org/</p><input class="field-input" id="bild-adresse" type="text" inputmode="url" autocomplete="off" aria-required="true" aria-invalid="false" aria-describedby="bild-adresse-hint"></div><div class="actions"><button class="button" type="button">Link einfügen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div></div><figcaption class="example-caption">Eine Aufgabe mit einem Feld. Den Dialog hat der Button „Link einfügen“ auf der Seite dahinter geöffnet.</figcaption></figure>

Für die Felder gilt dasselbe wie in jedem Formular: Beschriftung, Hilfetext und Fehlermeldung stehen am Feld (siehe [Text Field](/komponenten/text-field)).

Ist eine Eingabe falsch, bleibt der Dialog offen, und das erste Feld mit einem Fehler bekommt den Fokus (Vorschlag). Oft liegt der Fokus dort schon, und dann sagen viele Screenreader nichts. Deshalb steht im Dialog eine leere, versteckte Zeile mit `role="alert"`, in die das Skript die Fehlermeldung schreibt (Vorschlag).

Eine [Error Summary](/komponenten/error-summary) braucht der Dialog nicht (Vorschlag, eine Ausnahme von Entscheidung D&#8209;068). Denn bei höchstens drei Feldern findet man jeden Fehler schnell.

### Das Ende einer Sitzung

<figure class="example"><div class="example-stage" inert><div class="demo-window"><div class="demo-window-page stack"><h3 class="example-section-title">Beitrag bearbeiten</h3><div class="form"><div class="field"><label class="field-label" for="bild-sitzung-titel">Titel</label><input class="field-input" id="bild-sitzung-titel" type="text" value="Untertitel für dein Video" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="bild-sitzung-text">Text</label><textarea class="field-input" id="bild-sitzung-text" rows="5" aria-required="true" aria-invalid="false">Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können. Sie geben wieder, was gesprochen wird, und nennen wichtige Geräusche. Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.</textarea></div><div class="actions"><button class="button" type="button">Veröffentlichen</button><button class="button-quiet" type="button">Entwurf löschen</button></div></div></div><div class="dialog"><p class="dialog-title">Möchtest du angemeldet bleiben?</p><p>Sonst melden wir dich um 14:35&nbsp;Uhr ab. Deinen Entwurf haben wir gespeichert.</p><div class="actions"><button class="button" type="button">Angemeldet bleiben</button></div></div></div></div><figcaption class="example-caption">Die Warnung nennt die Uhrzeit und hat nur einen Button.</figcaption></figure>

Eine Sitzung ist die Zeit, in der jemand angemeldet ist. Am besten läuft sie gar nicht ab (Vorschlag). Muss eine Sitzung aus Sicherheitsgründen enden, gelten diese Regeln:

- Wer tippt, klickt oder scrollt, ist noch da. Das verlängert die Sitzung ohne Rückfrage (Vorschlag). Der Dialog erscheint nur, wenn länger nichts geschehen ist.
- Der Dialog erscheint mindestens zwei Minuten vor dem Ende (Vorschlag). Manche Menschen brauchen so lange, um ihn zu finden, zu lesen und zu antworten.
- Der Dialog nennt die Uhrzeit, zu der die Sitzung endet, und zählt nicht herunter (Vorschlag). Ein Countdown drängt, und Screenreader lesen ihn womöglich immer wieder vor.
- Es gibt nur einen Button (Vorschlag). Auch die Escape-Taste verlängert die Sitzung (Vorschlag), denn wer sie drückt, ist noch da.
- Verlängern kann man beliebig oft (Vorschlag). Die WCAG verlangen mindestens zehnmal (Erfolgskriterium 2.2.1).
- Ist die Zeit um, bleibt der Dialog offen (Vorschlag) und sagt: „Wir haben dich abgemeldet. Dein Entwurf ist gespeichert.“ Das Skript schreibt beide Sätze auch in eine versteckte Zeile mit `role="alert"` (Vorschlag), damit Screenreader sie vorlesen. Der Button heißt dann „Wieder anmelden“ (Vorschlag).
- War der Laptop lange zugeklappt, kann die Zeit schon um sein. Bevor die Seite die Sitzung verlängert, prüft sie deshalb die Uhrzeit (Vorschlag).
- Was jemand geschrieben hat, ist nach der nächsten Anmeldung wieder da (Vorschlag). Es bleibt länger als 20&nbsp;Stunden gespeichert (Vorschlag). Sonst müsste die Seite vorher sagen, nach welcher Zeit die Eingaben verloren gehen (Erfolgskriterium 2.2.6).

### Schmale und niedrige Fenster

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Auf einem Smartphone</p><div class="demo-window demo-window-phone"><div class="demo-window-page stack"><h3 class="example-section-title">Dein Beitrag</h3><div class="form"><div class="field"><label class="field-label" for="bild-schmal-titel">Titel</label><input class="field-input" id="bild-schmal-titel" type="text" value="Gute Untertitel" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="bild-schmal-text">Text</label><textarea class="field-input" id="bild-schmal-text" rows="5" aria-required="true" aria-invalid="false">Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können. Sie geben wieder, was gesprochen wird, und nennen wichtige Geräusche. Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.</textarea></div><div class="actions"><button class="button" type="button">Veröffentlichen</button><button class="button-quiet" type="button">Entwurf löschen</button></div></div></div><div class="dialog"><p class="dialog-title">Entwurf löschen?</p><p>Der Text ist dann weg. Du kannst ihn nicht zurückholen.</p><div class="actions"><button class="button" type="button">Entwurf löschen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div><div class="demo-column stack"><p class="example-side-title">In einem niedrigen Fenster</p><div class="demo-window demo-window-low"><div class="demo-window-page stack"><div class="form"><div class="actions"><button class="button-secondary" type="button">Link einfügen</button></div><div class="field"><label class="field-label" for="bild-niedrig-text">Text</label><textarea class="field-input" id="bild-niedrig-text" rows="11" aria-required="true" aria-invalid="false">Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können. Sie geben wieder, was gesprochen wird, und nennen wichtige Geräusche.&#10;&#10;Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.&#10;&#10;Zeig das Video danach jemandem, der es noch nicht kennt. Kann diese Person alles mitlesen, ohne anzuhalten? Dann sind die Untertitel lang genug zu sehen.</textarea></div></div></div><div class="dialog"><p class="dialog-title">Link einfügen</p><div class="form"><div class="field"><label class="field-label" for="bild-niedrig-adresse">Adresse der Seite</label><p class="field-hint" id="bild-niedrig-adresse-hint">Zum Beispiel https://w3.org/</p><input class="field-input" id="bild-niedrig-adresse" type="text" inputmode="url" autocomplete="off" aria-required="true" aria-invalid="false" aria-describedby="bild-niedrig-adresse-hint"></div><div class="actions"><button class="button" type="button">Link einfügen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div></div></div></div><figcaption class="example-caption">Auf dem Smartphone steht der Dialog in der Mitte. In dem niedrigen Fenster geht er unter dem Rand weiter.</figcaption></figure>

Wer eine Seite auf 400&#8239;% vergrößert, hat oft nur ein Fenster von 256&#8239;px Höhe. In Fenstern unter 24&#8239;rem Höhe rücken die Teile des Dialogs deshalb näher zusammen (Vorschlag). So passen eine kurze Frage und beide Antworten hinein.

Passt der Dialog trotzdem nicht ganz ins Fenster, scrollt er als Ganzes (Vorschlag). Titel und Buttons bleiben dabei nicht stehen, denn feste Teile würden den Text verdecken.

Oben und unten reicht die Fläche des Dialogs dann über das Fenster hinaus (Vorschlag), wie bei einer Webseite, die man scrollt. Mit einem Rand direkt unter dem ersten Button sähe der Dialog fertig aus. Dass darunter noch „Abbrechen“ kommt, würde niemand ahnen.

### In der Mitte oder am unteren Rand

Auch auf einem Smartphone steht der Dialog normalerweise in der Mitte des Fensters (Entscheidung D&#8209;094), wie am Computer. Die Mitte des Bildschirms trifft man mit dem Finger am leichtesten (siehe [Quellen](#quellen)).

Auf Smartphones kannst du den Dialog auch an den unteren Rand legen (Entscheidung D&#8209;094). Der Dialog ist dann so breit wie das Fenster, und viele kennen das aus Apps. Manche Browser haben am unteren Rand aber eigene Leisten. Sinnvoll ist diese Form vor allem, wenn Menschen deine Website wie eine App vom Startbildschirm aus öffnen (Vorschlag). Dann fehlen die Leisten des Browsers.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">In der Mitte</p><div class="demo-window demo-window-phone"><div class="demo-window-page stack"><h3 class="example-section-title">Dein Beitrag</h3><div class="form"><div class="field"><label class="field-label" for="bild-mitte-titel">Titel</label><input class="field-input" id="bild-mitte-titel" type="text" value="Gute Untertitel" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="bild-mitte-text">Text</label><textarea class="field-input" id="bild-mitte-text" rows="5" aria-required="true" aria-invalid="false">Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können. Sie geben wieder, was gesprochen wird, und nennen wichtige Geräusche. Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.</textarea></div><div class="actions"><button class="button" type="button">Veröffentlichen</button><button class="button-quiet" type="button">Entwurf löschen</button></div></div></div><div class="dialog"><p class="dialog-title">Entwurf löschen?</p><p>Der Text ist dann weg. Du kannst ihn nicht zurückholen.</p><div class="actions"><button class="button" type="button">Entwurf löschen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Am unteren Rand</p><div class="demo-window demo-window-phone"><div class="demo-window-page stack"><h3 class="example-section-title">Dein Beitrag</h3><div class="form"><div class="field"><label class="field-label" for="bild-rand-titel">Titel</label><input class="field-input" id="bild-rand-titel" type="text" value="Gute Untertitel" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="bild-rand-text">Text</label><textarea class="field-input" id="bild-rand-text" rows="5" aria-required="true" aria-invalid="false">Untertitel helfen allen, die nicht oder schlecht hören oder den Ton gerade nicht einschalten können. Sie geben wieder, was gesprochen wird, und nennen wichtige Geräusche. Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.</textarea></div><div class="actions"><button class="button" type="button">Veröffentlichen</button><button class="button-quiet" type="button">Entwurf löschen</button></div></div></div><div class="dialog dialog-at-bottom"><p class="dialog-title">Entwurf löschen?</p><p>Der Text ist dann weg. Du kannst ihn nicht zurückholen.</p><div class="actions"><button class="button" type="button">Entwurf löschen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div></div></div><figcaption class="example-caption">Dieselbe Frage auf einem Smartphone: in der Mitte und am unteren Rand.</figcaption></figure>

Soll der Dialog am unteren Rand liegen, gibst du ihm die Zusatzklasse `.dialog-at-bottom` (Vorschlag). Dann gilt:

- Am unteren Rand liegt der Dialog nur in Fenstern unter 40&#8239;rem Breite (Vorschlag), das sind 640&#8239;px bei normaler Schrift. In breiteren steht er in der Mitte.
- Unter den Buttons bleiben 44&#8239;px frei (Vorschlag). In Safari auf dem iPhone holte ein Fingertipp so nah am Rand nämlich nur die Leiste des Browsers hervor (Stand 2019, siehe [Quellen](#quellen)). Ob das noch so ist, wissen wir nicht.
- Der Dialog ist sofort da und schiebt sich nicht herein (Vorschlag). Man kann ihn auch nicht nach unten wegwischen (Vorschlag), denn beim Scrollen würde man ihn leicht aus Versehen schließen (siehe [Quellen](#quellen)).
- Ein Dialog mit Feldern steht immer in der Mitte (Vorschlag). Am unteren Rand könnte ihn die Bildschirmtastatur verdecken (siehe [Quellen](#quellen)).
- Auf einer Website liegen alle Dialoge ohne Felder am unteren Rand oder keiner (Vorschlag).

Auf echten Smartphones haben wir beide Formen noch nicht ausprobiert.

### Ohne Kreuz oder mit Kreuz

Normalerweise hat ein Dialog kein Kreuz in der Ecke (Entscheidung D&#8209;094). „Abbrechen“ sagt genauer, was passiert, und ist leichter zu treffen. Wer eine Sprachsteuerung nutzt, kann das Wort einfach sagen.

Du kannst zusätzlich ein Kreuz zeigen (Entscheidung D&#8209;094). Viele kennen es aus anderen Programmen. Mit dem Kreuz tun aber zwei Buttons dasselbe. Und wer den Bildschirm stark vergrößert, kann das Kreuz übersehen, weil es weit vom Text entfernt ist. Sinnvoll ist diese Form, wenn mindestens einer dieser Punkte zutrifft (Vorschlag):

- Menschen haben beim Ausprobieren deiner Website nach einem Kreuz gesucht.
- Der Dialog erscheint in einem Programm, in dem alle anderen Fenster ein Kreuz haben.

<figure class="example"><div class="example-stage" inert><div class="demo-window"><div class="demo-window-page"></div><div class="dialog"><p class="dialog-title">Entwurf löschen?</p><button class="button-quiet dialog-close" type="button"><span class="icon icon-close" aria-hidden="true"></span><span class="visually-hidden">Schließen</span></button><p>Der Text ist dann weg. Du kannst ihn nicht zurückholen.</p><div class="actions"><button class="button" type="button">Entwurf löschen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div><figcaption class="example-caption">Das Kreuz steht oben in der Ecke. „Abbrechen“ bleibt trotzdem da.</figcaption></figure>

Das Kreuz ist ein [leiser Button](/komponenten/button#varianten) mit der Zusatzklasse `.dialog-close` und steht im HTML direkt hinter dem Titel (Vorschlag). Für das Kreuz gilt:

- Es tut dasselbe wie „Abbrechen“ (Vorschlag). „Abbrechen“ fehlt trotzdem nie (Vorschlag).
- Sein versteckter Name ist „Schließen“, und ein [Tooltip](/komponenten/tooltip) zeigt ihn (Entscheidung D&#8209;048).
- Beim Öffnen geht der Fokus nie zuerst auf das Kreuz (Vorschlag).
- In Fenstern unter 20&#8239;rem Breite beginnt der Titel unter dem Kreuz (Vorschlag). So bleiben lange Wörter eher ganz.
- Auf einer Website haben alle Dialoge ein Kreuz oder keiner (Vorschlag). Nur die Warnung vor dem Ende einer Sitzung hat nie eines (Vorschlag), denn dort wäre nicht klar, ob man sich damit abmeldet.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite | höchstens 32&#8239;rem (Vorschlag), das sind 512&#8239;px bei normaler Schrift |
| Abstand zum Rand des Fensters | an beiden Seiten mindestens 20&#8239;px (Vorschlag), in Fenstern unter 20&#8239;rem Breite halb so viel (Vorschlag) |
| Variante am unteren Rand | so breit wie das Fenster (Entscheidung D&#8209;094). An den Seiten beginnt der Inhalt dort, wo auch der Text der Seite beginnt (Vorschlag). Unter den Buttons bleiben 44&#8239;px frei (Vorschlag), in Fenstern unter 24&#8239;rem Höhe 8&#8239;px (Vorschlag). |
| Variante mit Kreuz | Das Kreuz ist mindestens 44&#8239;×&#8239;44&#8239;px groß und mindestens 8&#8239;px vom Rahmen entfernt (Vorschlag). So passt sein Fokusrahmen in den Dialog. In einem Fenster unter 40&#8239;rem Breite steht das Kreuz auf der Zeile des Titels (Vorschlag), in einem breiteren in der Ecke, 10&#8239;px von beiden Rändern entfernt (Vorschlag). |
| Abstand zwischen Rahmen und Inhalt | 24&#8239;px, ab einem 640&#8239;px breiten Fenster 32&#8239;px (Vorschlag). In Fenstern unter 24&#8239;rem Höhe sind es oben und unten 8&#8239;px (Vorschlag). In Fenstern unter 20&#8239;rem Breite sind es an den Seiten mindestens 8&#8239;px (Vorschlag). |
| Rahmen | 2&#8239;px, mit geraden Ecken (Vorschlag). Im hellen Modus hat er die Farbe der Fläche (Vorschlag). In der Variante am unteren Rand gibt es nur oben eine Linie (Vorschlag). |
| Titel | so groß wie eine [Überschrift der Ebene&nbsp;3](/marke/typografie#schriftgroßen-am-bildschirm) (Vorschlag) |
| Abstand zwischen den Teilen | 16&#8239;px, vor dem ersten Feld und zwischen Text und Buttons 24&#8239;px (Vorschlag). In Fenstern unter 24&#8239;rem Höhe ist es die Hälfte (Vorschlag). |
| Abstand zwischen Feldern und Buttons | 32&#8239;px, wie in jedem Formular |
| Abstand zwischen den Buttons | 16&#8239;px, in Fenstern unter 24&#8239;rem Höhe untereinander 8&#8239;px (Vorschlag) |

Haben beide Buttons nebeneinander keinen Platz, stehen sie untereinander, der Hauptbutton oben.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Geschlossen | Der Dialog ist nicht zu sehen, und Screenreader finden ihn nicht. |
| Offen | Der Dialog steht in der Mitte des Fensters. Nur in der Variante mit `.dialog-at-bottom` liegt er auf Smartphones am unteren Rand. Die Seite dahinter ist abgedunkelt (Vorschlag). |
| Mit einem Fehler | Am Feld steht die Fehlermeldung. Betrifft der Fehler kein Feld, steht eine [Notice](/komponenten/notice) unter den Buttons (Vorschlag). |
| Wartet | Der Button der Aktion zeigt den [Ring](/komponenten/button#ladt), bis die Antwort da ist (Vorschlag). So lange heißt der Nebenbutton „Schließen“ (Vorschlag). |

Während der Dialog wartet, läuft die Aktion schon. Stünde auf dem Nebenbutton noch „Abbrechen“, würde man glauben, dass er sie aufhält. Er schließt aber nur den Dialog, genau wie die Escape-Taste (Vorschlag). Eine Notice auf der Seite sagt danach, ob die Aktion geklappt hat (Vorschlag).

Unter dem Zeiger ändern sich nur die Buttons und Felder im Dialog. Den Fokus kann auch die Fläche selbst bekommen, zum Beispiel wenn der Dialog höher ist als das Fenster. Dann kann man den Dialog mit den Pfeiltasten scrollen. Der Fokusrahmen steht dabei innen am Rand der Fläche (Vorschlag), weil er außen nicht ins Fenster passen würde.

<figure class="example"><div class="example-stage" inert><div class="demo-window"><div class="demo-window-page"></div><div class="dialog"><p class="dialog-title">Link einfügen</p><div class="form"><div class="field"><label class="field-label" for="bild-fehler">Adresse der Seite</label><p class="field-hint" id="bild-fehler-hint">Zum Beispiel https://w3.org/</p><p class="field-error" id="bild-fehler-error">Fehler: Gib die Adresse der Seite ein.</p><input class="field-input" id="bild-fehler" type="text" inputmode="url" autocomplete="off" aria-required="true" aria-invalid="true" aria-describedby="bild-fehler-hint bild-fehler-error"></div><div class="actions"><button class="button" type="button">Link einfügen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div></div><figcaption class="example-caption">Das Feld war leer. Der Dialog bleibt offen, und am Feld steht, was fehlt.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im hellen Modus hebt sich die weiße Fläche deutlich von der abgedunkelten Seite ab. Im dunklen Modus hat die Fläche die Farbe Neutral 900. Sie ist etwas heller als die Seite, und ein grauer Rahmen zeigt, wo sie endet.

Hat jemand auf dem Gerät mehr Kontrast eingestellt, hat die Fläche die Farbe der Seite (Vorschlag). Dafür bekommt der Dialog in beiden Modi einen kräftigen Rahmen (Vorschlag, siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)).

In den Kontrastmodi von Windows zeigt allein der Rahmen, wo der Dialog endet. Die Seite dahinter tritt auch dort zurück, in den Farben des Kontrastmodus.

Auf Papier fehlt ein offener Dialog (Vorschlag). Gedruckt wird die Seite dahinter.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Escape-Taste | Schließt den Dialog, wie „Abbrechen“. Steht am Kreuz gerade sein Name, schließt der erste Druck nur den Namen (Entscheidung D&#8209;048). Vor dem Ende einer Sitzung verlängert die Taste die Sitzung (Vorschlag). |
| Tabulatortaste | Geht zum nächsten Feld oder Button im Dialog. Die Seite dahinter erreicht sie nicht. |
| Eingabetaste in einem Feld | Löst die Aktion aus, wie der Hauptbutton (Vorschlag) |

Wohin der Fokus zuerst geht, ist nicht immer gleich:

| Fall | Der Fokus geht zuerst auf |
| --- | --- |
| Eine Frage | „Abbrechen“ (Vorschlag). So geht nichts verloren, wenn jemand die Eingabetaste einmal zu oft drückt. |
| Eine kleine Aufgabe | das erste Feld (Vorschlag) |
| Das Ende einer Sitzung | „Angemeldet bleiben“ (Vorschlag) |
| Das Fenster ist zu niedrig, um den Titel zusammen mit diesem Button oder Feld zu zeigen | den Titel (Vorschlag) |

- Auf Websites ist der Dialog sofort da, ohne Bewegung (Vorschlag).
- Klicks in der ersten Sekunde nach dem Öffnen zählen nicht (Vorschlag). So löst ein Doppelklick auf den Button zum Öffnen im Dialog nichts aus.
- Auch nach dem Klick, der den Dialog schließt, zählt der nächste Klick erst nach 0,5&nbsp;Sekunden (Vorschlag). Sonst löst ein Doppelklick auf „Abbrechen“ auch aus, was auf der Seite dahinter liegt.
- Wer die Eingabetaste gedrückt hält, löst nur einmal etwas aus (Vorschlag). Sonst öffnet und schließt sich der Dialog viele Male in der Sekunde, und das ganze Fenster blitzt.
- Ein Klick neben den Dialog schließt ihn nicht (Entscheidung D&#8209;094). So bleibt der Dialog offen, auch wenn jemandem die Hand zittert oder die Maus abrutscht.
- Auf Android schließt in Chrome auch die Zurück-Geste den Dialog. Auf anderen Geräten führt „Zurück“ im Browser zur vorigen Seite.
- Was jemand eingegeben hat, bleibt beim Schließen erhalten (Vorschlag). Öffnet man den Dialog wieder, steht es noch da.
- Nach dem Schließen ist der Fokus wieder auf dem Button, der den Dialog geöffnet hat. Gibt es diesen Button nicht mehr, etwa nach dem Löschen eines Eintrags in einer Liste, steht an seiner Stelle eine Notice (Vorschlag). Dann geht der Fokus auf ihren Titel (Vorschlag), wie beim [Rückgängigmachen](/komponenten/notice#rückgängig-machen).
- Erscheint nach dem Schließen eine Notice auf der Seite, steht sie unter dem Button, der den Dialog geöffnet hat (Vorschlag). Die Seite scrollt dann zu beiden (Vorschlag, siehe [Zur Notice scrollen](/komponenten/notice#zur-notice-scrollen)).
- Öffnet sich ein Dialog, schließt sich ein offenes Popover. Nach dem Dialog ist der Fokus dann auf dem Button des Popovers (Vorschlag).
- Die Seite hinter dem Dialog kann man nicht anklicken. Scrollen lässt sie sich in manchen Browsern trotzdem, etwa in Firefox.
- Alles, was zu einem Dialog gehört, steht im HTML in ihm (Vorschlag), auch eine Notice oder ein [Popover](/komponenten/popover). Außerhalb könnte man es nicht anklicken, und Screenreader würden es nicht vorlesen.
- Ist der Button zum Öffnen gerade nicht verfügbar, lässt du sein Attribut `commandfor` weg (Vorschlag). Mit `aria-disabled` allein öffnet der Browser den Dialog trotzdem.
- Muss eine Website auch ohne JavaScript funktionieren, steht die Frage auf einer eigenen Seite (Vorschlag). Ohne Skript öffnen nämlich nur neuere Browser einen Dialog.

## Barrierefreiheit

### Name, Rolle und Zustand

- Ein Dialog ist ein natives `<dialog>`, das der Browser modal öffnet (Vorschlag). „Modal“ heißt: Der Browser hält den Fokus im Dialog und sperrt die Seite dahinter, auch für Screenreader. Eine Rolle oder `aria-modal` schreibst du nicht dazu (Vorschlag).
- Der Titel ist eine Überschrift `<h2>` und gibt dem Dialog seinen Namen (Vorschlag), mit `aria-labelledby`.
- Der Text unter dem Titel ist die Beschreibung des Dialogs (Vorschlag), mit `aria-describedby`. Das gilt auch für einen Satz vor dem ersten Feld, den man sonst überspringen würde.
- Felder gehören nicht zur Beschreibung (Vorschlag). Sonst würden Screenreader alles als einen einzigen langen Satz vorlesen.
- Viele Screenreader am Computer lesen beim Öffnen zuerst den Titel vor, dann das Element mit dem Fokus. TalkBack und VoiceOver nannten in einem Test von 2023 nur das Element mit dem Fokus (siehe [Quellen](#quellen)). Wir haben das noch nicht geprüft.
- Das Wort „Dialog“ sagen nicht alle Screenreader. In einem Test von 2026 taten es JAWS, NVDA und VoiceOver auf dem Mac, TalkBack und VoiceOver auf dem iPad dagegen nicht (siehe [Quellen](#quellen)). Deshalb muss der Titel auch ohne dieses Wort verständlich sein (Vorschlag).

### Zielgröße

Buttons und Felder im Dialog sind so groß wie überall, mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Titel: `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel: `neutral-50` auf `neutral-900` | dunkel | 13,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text: `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text: `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Fehlermeldung: `red-700` auf Weiß `neutral-0` | hell | 7,5&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Fehlermeldung: `red-300` auf `neutral-900` | dunkel | 7,3&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rand des Dialogs: Weiß auf der abgedunkelten Seite | hell | 6,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rand des Dialogs: Rahmen auf der abgedunkelten Seite | dunkel | 6,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Der Text der Seite hinter dem Dialog hat nur noch 2,3&#8239;:&#8239;1, im dunklen Modus 2,2&#8239;:&#8239;1. Das ist Absicht, denn dort geht es gerade nicht weiter. Was man für die Antwort wissen muss, steht deshalb immer im Dialog (Vorschlag).

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.1.2 Keine Tastaturfalle, 2.2.1 Zeiteinteilung anpassbar, 2.2.4 Unterbrechungen, 2.2.5 Erneute Authentifizierung, 2.2.6 Zeitüberschreitung, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.3 Fokus-Reihenfolge, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert), 3.2.5 Änderung auf Anfrage, 3.3.4 Fehlervermeidung (rechtlich, finanziell, Daten), 3.3.6 Fehlervermeidung (alle), 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Der Titel nennt, worum es geht (Vorschlag): „Entwurf löschen?“ statt „Bist du sicher?“.
- Der Text sagt, was danach anders ist, und wiederholt nicht den Titel (Vorschlag).
- Jeder Button sagt, was er tut (Vorschlag), nie „Ja“, „Nein“ oder „OK“.
- Der Button auf der Seite, der Titel und der Hauptbutton verwenden dieselben Wörter (Vorschlag), hier „Entwurf löschen“. So merkt man sofort, dass man richtig ist.
- Geht es im Titel selbst ums Abbrechen, heißt der Nebenbutton anders (Vorschlag). „Abstimmung abbrechen?“ hat zum Beispiel die Buttons „Abstimmung abbrechen“ und „Abstimmung fortsetzen“. Stünde auf beiden Buttons „Abbrechen“, wüsste man nicht, welcher was tut.

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="demo-window"><div class="demo-window-page"></div><div class="dialog"><p class="dialog-title">Entwurf löschen?</p><p>Der Text ist dann weg. Du kannst ihn nicht zurückholen.</p><div class="actions"><button class="button" type="button">Entwurf löschen</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="demo-window"><div class="demo-window-page"></div><div class="dialog"><p class="dialog-title">Bist du sicher?</p><p>Diese Aktion kann nicht rückgängig gemacht werden.</p><div class="actions"><button class="button" type="button">OK</button><button class="button-secondary" type="button">Abbrechen</button></div></div></div></div></div></div><figcaption class="example-caption">Bei „So“ sagt schon der Button, was passiert. Bei „Nicht so“ erfährt man nicht einmal, was gelöscht wird.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| Eine Datei kommt sofort in den Papierkorb, und eine Notice bietet „Rückgängig machen“ an (Entscheidung D&#8209;094). | „Datei wirklich in den Papierkorb legen?“ |
| Eine Frage, bevor jemand den Papierkorb leert (Entscheidung D&#8209;094) | Ein Hinweis, den man mit „OK“ wegklicken muss |
| „Entwurf löschen“ zuerst, dann „Abbrechen“ (Entscheidung D&#8209;094) | Ein roter Button und ein Kreuz in der Ecke statt „Abbrechen“ |
| Vier Felder auf einer eigenen Seite (Vorschlag) | Ein Formular mit mehreren Schritten im Dialog |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.dialog` | Auf `<dialog>`: die Fläche in der Mitte des Fensters. Die Abdunkelung zeichnet das CSS dazu. |
| `.dialog-at-bottom` | Zusätzlich auf `<dialog>`, nur für die Variante am unteren Rand: In Fenstern unter 40&#8239;rem Breite liegt der Dialog dort (Vorschlag). Nicht für Dialoge mit Feldern (Vorschlag). |
| `.dialog-title` | Auf der Überschrift `<h2>`: der Titel |
| `.dialog-close` | Zusätzlich auf einem leisen Button direkt hinter dem Titel, nur für die Variante mit Kreuz (Vorschlag) |
| `.actions` | Am Ende des Dialogs: die Buttons, zuerst die Aktion |
| `aria-labelledby`, `aria-describedby` | Auf `<dialog>`: die `id` des Titels und die des Textes |
| `command="show-modal"`, `commandfor` | Auf dem Button, der den Dialog öffnet: was er tut und die `id` des Dialogs |
| `command="close"`, `commandfor` | Auf dem Kreuz: Es schließt den Dialog mit dieser `id`. |
| `formmethod="dialog"` | Auf „Abbrechen“: Der Button schließt den Dialog, statt das Formular abzuschicken. |
| `autofocus` | Auf dem Element, das den Fokus zuerst bekommt |

Eine Frage und der Button, der den Dialog öffnet:

```html
<button class="button-quiet" type="button"
  command="show-modal" commandfor="entwurf-loeschen">
  Entwurf löschen
</button>

<dialog class="dialog" id="entwurf-loeschen"
  aria-labelledby="loeschen-titel"
  aria-describedby="loeschen-text">
  <h2 class="dialog-title" id="loeschen-titel">
    Entwurf löschen?
  </h2>
  <p id="loeschen-text">
    Der Text ist dann weg.
    Du kannst ihn nicht zurückholen.
  </p>
  <form class="actions" method="post"
    action="/entwurf/loeschen">
    <button class="button">Entwurf löschen</button>
    <button class="button-secondary"
      formmethod="dialog" autofocus>Abbrechen</button>
  </form>
</dialog>
```

Eine kleine Aufgabe, am Ende mit der leeren Zeile für die Fehlermeldung:

```html
<dialog class="dialog" id="link-einfuegen"
  aria-labelledby="link-titel">
  <h2 class="dialog-title" id="link-titel">Link einfügen</h2>
  <form class="form" method="post"
    action="/entwurf/link" novalidate>
    <div class="field">
      <label class="field-label" for="adresse">
        Adresse der Seite
      </label>
      <p class="field-hint" id="adresse-hint">
        Zum Beispiel https://w3.org/
      </p>
      <input class="field-input" id="adresse" name="adresse"
        type="text" inputmode="url" autocomplete="off"
        aria-required="true" aria-invalid="false"
        aria-describedby="adresse-hint" autofocus>
    </div>
    <div class="actions">
      <button class="button">Link einfügen</button>
      <button class="button-secondary"
        formmethod="dialog">Abbrechen</button>
    </div>
    <p class="visually-hidden" role="alert"></p>
  </form>
</dialog>
```

Die Warnung vor dem Ende einer Sitzung, auch hier mit einer leeren Zeile:

```html
<dialog class="dialog" id="sitzung"
  aria-labelledby="sitzung-titel"
  aria-describedby="sitzung-text">
  <h2 class="dialog-title" id="sitzung-titel">
    Möchtest du angemeldet bleiben?
  </h2>
  <p id="sitzung-text">
    Sonst melden wir dich um 14:35&nbsp;Uhr ab.
    Deinen Entwurf haben wir gespeichert.
  </p>
  <form class="actions" method="dialog">
    <button class="button" autofocus>Angemeldet bleiben</button>
  </form>
  <p class="visually-hidden" role="alert"></p>
</dialog>
```

Eine Frage mit Kreuz, die auf Smartphones am unteren Rand liegt. Den Namen des Kreuzes zeigt das [Skript des Tooltips](/komponenten/tooltip#skript-fur-websites-ohne-vue):

```html
<dialog class="dialog dialog-at-bottom" id="entwurf-loeschen"
  aria-labelledby="loeschen-titel"
  aria-describedby="loeschen-text">
  <h2 class="dialog-title" id="loeschen-titel">
    Entwurf löschen?
  </h2>
  <button class="button-quiet dialog-close" type="button"
    command="close" commandfor="entwurf-loeschen">
    <span class="icon icon-close" aria-hidden="true"></span>
    <span class="visually-hidden">Schließen</span>
  </button>
  <p id="loeschen-text">
    Der Text ist dann weg.
    Du kannst ihn nicht zurückholen.
  </p>
  <form class="actions" method="post"
    action="/entwurf/loeschen">
    <button class="button">Entwurf löschen</button>
    <button class="button-secondary"
      formmethod="dialog" autofocus>Abbrechen</button>
  </form>
</dialog>
```

### Skript für Websites ohne Vue

Neuere Browser öffnen den Dialog ohne Skript: Chrome und Edge ab Version&nbsp;135, Firefox ab Version&nbsp;144 und Safari ab Version&nbsp;26.2. Mit dem folgenden Skript öffnet sich der Dialog auch in älteren Browsern (Vorschlag).

Das Skript ergänzt außerdem, was die Browser nicht von selbst tun (Vorschlag):

- In Safari kommt der Fokus nach dem Schließen auch dann zurück, wenn jemand den Button mit der Maus angeklickt hat.
- In einem niedrigen Fenster und bei starker Vergrößerung sieht man zuerst den Titel, nicht nur die Buttons.
- Ein Doppelklick wirkt wie ein einzelner Klick. Wer die Eingabetaste gedrückt hält, löst nur einmal etwas aus.
- Lag der Fokus in einem Popover, geht er nach dem Dialog zum Button des Popovers.
- Eine alte Fehlermeldung in der versteckten Zeile verschwindet, bevor sich der Dialog wieder öffnet. Sonst würden Screenreader sie noch einmal vorlesen.

```js
let dialogOpenedAt = -Infinity

// Öffnet einen Dialog. In Safari hat ein angeklickter
// Button keinen Fokus. Hier bekommt er ihn, damit der
// Browser den Fokus nach dem Schließen zurückgibt.
function openDialog(dialog, opener) {
  if (dialog.open) return
  opener?.focus({ preventScroll: true })
  const before = document.activeElement
  const popover = before?.closest('[popover]')
  // Eine alte Meldung würde ein Screenreader beim Öffnen noch
  // einmal vorlesen
  dialog
    .querySelector('.visually-hidden[role="alert"]')
    ?.replaceChildren()
  dialog.showModal()
  dialogOpenedAt = performance.now()
  showDialogTitle(dialog)

  // Ein Popover schließt sich, wenn ein Dialog aufgeht. Dann
  // geht der Fokus danach zum Button des Popovers.
  const returnToPopover = () => {
    if (popover && !before.getClientRects().length)
      popover.previousElementSibling?.focus()
  }
  dialog.addEventListener('close', returnToPopover, {
    once: true,
  })
}

// Titel und Fokus sollen beide zu sehen sein, auch in einem
// niedrigen Fenster und wenn jemand mit zwei Fingern
// vergrößert hat. Ist dafür kein Platz, bekommt der Titel
// den Fokus.
function showDialogTitle(dialog) {
  const title = dialog.querySelector('.dialog-title')
  const focused = document.activeElement
  const start = title.getBoundingClientRect().top
  const end = focused.getBoundingClientRect().bottom
  const room = Math.min(
    dialog.clientHeight,
    window.visualViewport.height,
  )
  if (end - start > room) {
    title.tabIndex = -1
    title.focus({ preventScroll: true })
    dialog.scrollTop = 0
  }
  title.scrollIntoView({
    block: 'nearest',
    inline: 'nearest',
  })
}

// Buttons mit command="show-modal" oder command="close",
// auch in Browsern, die diese Attribute nicht kennen
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('button[commandfor]')
  if (!button || event.defaultPrevented) return
  const id = button.getAttribute('commandfor')
  const dialog = document.getElementById(id)
  if (dialog?.tagName !== 'DIALOG') return
  const command = button.getAttribute('command')
  if (command !== 'show-modal' && command !== 'close') return
  event.preventDefault()
  if (command === 'show-modal') openDialog(dialog, button)
  else dialog.close()
})

// Der zweite Klick eines Doppelklicks zählt nicht: weder im
// Dialog, der gerade aufgegangen ist, noch auf der Seite,
// wenn der erste Klick ihn geschlossen hat. Er nimmt auch
// „Abbrechen“ den Fokus nicht weg. Klicks durch eine Taste
// zählen immer: Bei ihnen ist detail gleich 0.
let dialogClickedAt = -Infinity
function ignoreEarlyDialogClick(event) {
  if (event.detail === 0) return
  const now = performance.now()
  const isOpen = document.querySelector('dialog:modal')
  const isEarly = isOpen
    ? now - dialogOpenedAt < 1000
    : now - dialogClickedAt < 500
  if (isEarly) {
    event.preventDefault()
    event.stopPropagation()
  } else if (isOpen && event.type === 'click') {
    dialogClickedAt = now
  }
}
document.addEventListener(
  'mousedown',
  ignoreEarlyDialogClick,
  true,
)
document.addEventListener(
  'click',
  ignoreEarlyDialogClick,
  true,
)

// Wer die Eingabetaste gedrückt hält, löst nur einmal etwas
// aus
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

Für eine kleine Aufgabe kommt diese Funktion dazu. Ruf sie auf, sobald die Fehlermeldung am Feld steht:

```js
// Liegt der Fokus schon im Feld, sagen viele Screenreader
// nichts. Dann lesen sie die Meldung aus der leeren Zeile.
function focusDialogError(input, message) {
  const hadFocus = document.activeElement === input
  input.focus({ preventScroll: true })
  // Die Meldung hat das Feld nach unten geschoben. Zu sehen
  // sein soll beides, und auf jeden Fall das Feld.
  const field = input.closest('.field, .field-group')
  field.scrollIntoView({ block: 'nearest' })
  input.scrollIntoView({ block: 'nearest' })
  if (!hadFocus) return
  const dialog = input.closest('dialog')
  const line = dialog.querySelector(
    '.visually-hidden[role="alert"]',
  )
  line.textContent = ''
  setTimeout(() => {
    line.textContent = message
  }, 100)
}
```

Wer die Warnung rechtzeitig schließt, mit dem Button oder mit der Escape-Taste, verlängert damit die Sitzung. `sessionEnd` und `extendSession()` gehören zu deiner Website: die Uhrzeit, zu der die Sitzung endet, und die Anfrage an den Server. Ruf `showSessionEnd()` auf, sobald diese Zeit um ist.

```js
const sessionDialog = document.querySelector('#sitzung')

// Auch die Escape-Taste schließt den Dialog. Ist die Zeit
// schon um, geht es zur Anmeldung.
sessionDialog.addEventListener('close', () => {
  if (Date.now() < sessionEnd) extendSession()
  else location.assign('/anmelden')
})

// Die Zeit ist um. Der Fokus bleibt auf dem Button, deshalb
// stehen die neuen Sätze auch in der leeren Zeile, aus der
// Screenreader sie vorlesen.
function showSessionEnd() {
  const title = 'Wir haben dich abgemeldet.'
  const text = 'Dein Entwurf ist gespeichert.'
  const write = (selector, words) => {
    const part = sessionDialog.querySelector(selector)
    part.textContent = words
  }
  write('.dialog-title', title)
  write('#sitzung-text', text)
  write('.button', 'Wieder anmelden')
  if (sessionDialog.open)
    write('[role="alert"]', `${title} ${text}`)
  else openDialog(sessionDialog)
}
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue und Jetpack Compose beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfDialog`

```vue-html
<DbfButton variant="quiet" @click="isAsking = true">
  Entwurf löschen
</DbfButton>

<DbfDialog
  v-model:open="isAsking"
  title="Entwurf löschen?"
  text="Der Text ist dann weg.
    Du kannst ihn nicht zurückholen."
  action-label="Entwurf löschen"
  @action="deleteDraft" />

<DbfDialog
  v-model:open="isLinking"
  title="Link einfügen"
  action-label="Link einfügen"
  @action="insertLink">
  <DbfTextField
    v-model="address"
    label="Adresse der Seite"
    hint="Zum Beispiel https://w3.org/"
    :error="addressError" />
</DbfDialog>
```

```ts
const {
  title,
  text,
  actionLabel,
  cancelLabel = 'Abbrechen',
  closeLabel = 'Schließen',
  hideCancel = false,
  showClose = false,
  atBottom = false,
  loading = false,
} = defineProps<{
  title: string
  text?: string
  actionLabel: string
  cancelLabel?: string
  closeLabel?: string
  hideCancel?: boolean
  showClose?: boolean
  atBottom?: boolean
  loading?: boolean
}>()

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  action: []
}>()

defineSlots<{
  default?(): any
  notice?(): any
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `title` | Prop | `string` | – | Pflicht. Die Frage oder die Aufgabe |
| `text` | Prop | `string` | – | Ein oder zwei Sätze unter dem Titel. Sie sind die Beschreibung des Dialogs (Vorschlag). |
| `actionLabel` | Prop | `string` | – | Pflicht. Die Beschriftung des Hauptbuttons |
| `cancelLabel` | Prop | `string` | `'Abbrechen'` | Die Beschriftung des Nebenbuttons |
| `closeLabel` | Prop | `string` | `'Schließen'` | Die Beschriftung des Nebenbuttons, solange der Dialog wartet (Vorschlag), und der versteckte Name des Kreuzes (Vorschlag) |
| `hideCancel` | Prop | `boolean` | `false` | Lässt den Nebenbutton weg, nur für das Ende einer Sitzung (Vorschlag). Die Escape-Taste löst dann ebenfalls `action` aus (Vorschlag). |
| `showClose` | Prop | `boolean` | `false` | Zeigt zusätzlich ein [Kreuz in der Ecke](#ohne-kreuz-oder-mit-kreuz) mit seinem Tooltip (Vorschlag), aber nie zusammen mit `hideCancel` (Vorschlag). |
| `atBottom` | Prop | `boolean` | `false` | Legt den Dialog in Fenstern unter 40&#8239;rem Breite an den [unteren Rand](#in-der-mitte-oder-am-unteren-rand) (Vorschlag), aber nie einen Dialog mit Feldern (Vorschlag). |
| `loading` | Prop | `boolean` | `false` | Der Dialog wartet: Der Hauptbutton zeigt den Ring und ignoriert weitere Klicks, wie beim [`DbfButton`](/komponenten/button#dbfbutton). |
| `v-model:open` | Model | `boolean` | `false` | Ob der Dialog offen ist |
| `action` | Event | – | – | Jemand hat den Hauptbutton gedrückt oder in einem Feld die Eingabetaste. |
| `default` | Slot | – | – | Ein bis drei Felder (Vorschlag) |
| `notice` | Slot | – | – | Eine Notice unter den Buttons (Vorschlag), etwa wenn das Speichern nicht geklappt hat. Den leeren Bereich dafür bringt die Komponente mit. |

Nach `action` bleibt der Dialog offen, bis deine App `open` auf `false` setzt (Vorschlag). So kann sie zuerst die Eingaben prüfen oder auf die Antwort des Servers warten. „Abbrechen“ und die Escape-Taste schließen den Dialog sofort. Nur mit `hideCancel` löst die Escape-Taste stattdessen `action` aus (Vorschlag).

Eigene Buttons kannst du nicht einsetzen (Vorschlag). Dadurch stimmen Reihenfolge, Aussehen und erster Fokus immer.

Die Komponente macht alles selbst, was das [Skript für Websites ohne Vue](#skript-fur-websites-ohne-vue) ergänzt (Vorschlag). Auch die Fehlermeldung eines Felds, das den Fokus schon hat, gibt die Komponente an Screenreader weiter (Vorschlag). Dasselbe gilt für Titel und Text, wenn sie sich bei offenem Dialog ändern (Vorschlag), etwa am Ende einer Sitzung.

Den Fokus setzt die Komponente nach den Regeln im Abschnitt [Verhalten](#verhalten) (Vorschlag). Nur wenn es den Button zum Öffnen nicht mehr gibt, setzt deine App den Fokus (Vorschlag), etwa mit `takesFocus` an der [`DbfNotice`](/komponenten/notice#dbfnotice). Beim Entwickeln warnt die Komponente, wenn schon ein anderer Dialog offen ist (Vorschlag).

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfDialog(
    title: String,
    actionLabel: String,
    onAction: () -> Unit,
    onDismissRequest: () -> Unit,
    modifier: Modifier = Modifier,
    text: String? = null,
    cancelLabel: String = "Abbrechen",
    closeLabel: String = "Schließen",
    hideCancel: Boolean = false,
    loading: Boolean = false,
    notice: (@Composable () -> Unit)? = null,
    content: (@Composable ColumnScope.() -> Unit)? = null,
)
```

```kotlin
if (state.isAsking) {
    DbfDialog(
        title = "Entwurf löschen?",
        text = "Der Text ist dann weg. " +
            "Du kannst ihn nicht zurückholen.",
        actionLabel = "Entwurf löschen",
        onAction = { viewModel.deleteDraft() },
        onDismissRequest = { viewModel.stopAsking() },
    )
}
```

- Grundlage ist `BasicAlertDialog` aus Material&nbsp;3 mit unserer Fläche, geraden Ecken und unserem Rahmen (Vorschlag). In einem `AlertDialog` scrollt der Text nicht von selbst, wenn die Schrift groß ist.
- Der Dialog scrollt als Ganzes (Vorschlag). Material&nbsp;3 hält dagegen Titel und Buttons fest, und nur der Text scrollt.
- Die Varianten mit dem Kreuz und am unteren Rand gibt es nur auf Websites (Vorschlag). In einer Android-App steht der Dialog in der Mitte und hat kein Kreuz, wie die einfachen Dialoge von Material&nbsp;3.
- In einer Zeile steht „Abbrechen“ vor der Aktion, untereinander steht die Aktion oben (Vorschlag). So kennen es Menschen aus anderen Android-Apps.
- Ein Fingertipp neben den Dialog schließt ihn nicht (Vorschlag), mit `DialogProperties(dismissOnClickOutside = false)`. Die Zurück-Geste schließt ihn.
- Der Dialog ist ein eigenes Fenster. Er übernimmt die Schriftgröße, die eine App selbst anbietet (Vorschlag, siehe [Android-Apps](/digital/android)).
- Material&nbsp;3 gibt jedem solchen Fenster den Namen „Dialogfeld“. Ob TalkBack ihn vorliest, haben wir noch nicht geprüft. Der Titel ist auch in Android-Apps eine Überschrift (Vorschlag), mit `Modifier.semantics { heading() }`.

## Schnittstelle: SwiftUI

Für iOS gibt es keine eigene Komponente (Vorschlag). Für eine Frage nimmt die App den Dialog des Systems (Vorschlag), den Menschen aus anderen Apps kennen:

```swift
.alert("Entwurf löschen?", isPresented: $isAsking) {
    Button("Entwurf löschen") {
        model.deleteDraft()
    }
    Button("Abbrechen", role: .cancel) {}
} message: {
    Text("Der Text ist dann weg. Du kannst ihn nicht zurückholen.")
}
```

Eine kleine Aufgabe steht in einem `sheet` (Vorschlag), das sich vom unteren Rand hereinschiebt:

```swift
.sheet(isPresented: $isLinking) {
    NavigationStack {
        LinkForm(address: $address)
            .navigationTitle("Link einfügen")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Abbrechen") { isLinking = false }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Link einfügen") { insertLink() }
                }
            }
    }
    .presentationBackground(.dbf(.surfaceRaised))
}
```

- Das Fenster einer Frage (`alert`) darf auf „Liquid Glass“ stehen, dem durchscheinenden Material von iOS (Vorschlag). Das ist eine Ausnahme von der Regel [Feste Flächen für Inhalte](/komponenten/#ios-feste-flachen-fur-inhalte). Ein `sheet` bekommt unsere Fläche (Vorschlag).
- Der Button zum Löschen bekommt kein `role: .destructive` (Vorschlag), sonst würde er rot. Auch Apple lässt das Rot weg, wenn jemand die Aktion selbst gewählt hat (siehe [Quellen](#quellen)).
- Im `sheet` stehen beide Buttons oben, „Abbrechen“ am Anfang und die Aktion am Ende (Vorschlag), beide mit Wort statt nur mit einem Symbol (Entscheidung D&#8209;048).
- Ein `sheet` schließt sich auch, wenn man es nach unten wischt. Was jemand eingegeben hat, bleibt dabei erhalten (Vorschlag).
- Die Varianten mit dem Kreuz und am unteren Rand gibt es nur auf Websites (Vorschlag). Wo ein `alert` und ein `sheet` stehen, bestimmt iOS.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-raised` | Fläche |
| `--dbf-color-role-border-control`, `--dbf-border-control` | Farbe des Rahmens im dunklen Modus und mit mehr Kontrast, Stärke des Rahmens |
| `--dbf-color-role-backdrop`, `--dbf-tint-backdrop` | Abdunkelung und wie stark sie deckt, 0,72 |
| `--dbf-color-role-heading`, `--dbf-color-role-text` | Titel und Text |
| `--dbf-layout-dialog` | Größte Breite, 32&#8239;rem |
| `--dbf-layout-card-narrow`, `--dbf-layout-card` | Abstand zwischen Rahmen und Inhalt |
| `--dbf-layout-gutter-narrow`, `--dbf-layout-gutter-share` | Abstand zum Rand des Fensters, in der Variante am unteren Rand auch der des Inhalts |
| `--dbf-target-web`, `--dbf-target-web-floor` | Größe des Kreuzes und in der Variante am unteren Rand der freie Platz unter den Buttons |
| `--dbf-focus-halo`, `--dbf-focus-gap` | Kleinster Abstand zwischen Kreuz und Rahmen |

## Verwandte Komponenten

- [Notice](/komponenten/notice){lang=en} – sagt nach einer Aktion, was passiert ist, und unterbricht nicht
- [Popover](/komponenten/popover){lang=en} – eine kleine Fläche, neben der die Seite bedienbar bleibt
- [Disclosure](/komponenten/disclosure){lang=en} – eine Erklärung, die man bei Bedarf aufklappt
- [Button](/komponenten/button) – die Buttons im Dialog
- [Text Field](/komponenten/text-field){lang=en} – die Felder in einer kleinen Aufgabe
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Bravo-Lillo und andere (2014): [Harder to Ignore? Revisiting Pop-Up Fatigue and Approaches to Prevent It](https://www.usenix.org/system/files/conference/soups2014/soups14-paper-bravo-lillo.pdf){lang=en}. <span lang="en">USENIX SOUPS</span> – ein Versuch mit 2.567 Menschen: Nach vielen Wiederholungen bemerkten viel weniger Menschen, was in einem Dialog neu war.
- Nielsen (2018, 2026 überprüft): [Confirmation Dialogs Can Prevent User Errors – If Not Overused](https://www.nngroup.com/articles/confirmation-dialog/){lang=en}. <span lang="en">Nielsen Norman Group</span> – nur vor ernsten Folgen fragen; Buttons sagen, was passiert, statt „Ja“ und „Nein“.
- Holst (2014): [Avoid These 5 Types of E-Commerce Graphics](https://baymard.com/research-articles/avoid-these-ecommerce-graphics){lang=en}. <span lang="en">Baymard Institute</span> – Fenster, die sich von selbst öffnen, schlossen die allermeisten Menschen ungelesen.
- Roselli (2025, Tests von 2026): [Where to Put Focus When Opening a Modal Dialog](https://adrianroselli.com/2025/06/where-to-put-focus-when-opening-a-modal-dialog.html){lang=en} – was Screenreader beim Öffnen vorlesen und welche die Rolle nennen.
- <span lang="en">Accessibility Support</span> (2023): [APG modal dialog example](https://a11ysupport.io/tests/apg__modal-dialog-example){lang=en} – was zwölf Paare aus Screenreader und Browser beim Öffnen sagen.
- W3C (2026): [Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – Tasten, Fokus und ein sichtbarer Button zum Schließen.
- Harley (2019): [Cancel vs Close: Design to Distinguish the Difference](https://www.nngroup.com/articles/cancel-vs-close/){lang=en}. <span lang="en">Nielsen Norman Group</span> – ein Kreuz kann „Abbrechen“ oder „Schließen“ bedeuten, ein Wort ist eindeutig; neben einem Kreuz bleibt „Abbrechen“ nötig.
- Nielsen (2008): [OK-Cancel or Cancel-OK? The Trouble With Buttons](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/){lang=en}. <span lang="en">Nielsen Norman Group</span> – für beide Reihenfolgen gibt es gute Gründe; wichtiger ist, was Menschen von ihren Geräten kennen.
- Suoranta (2022): [Accept all cookies – The effect of user interface component saliency on user performance](https://helda.helsinki.fi/server/api/core/bitstreams/76d788d7-43f2-4f31-9a9e-66998d3b1e55/content){lang=en}. Masterarbeit, Universität Helsinki – mit der zustimmenden Antwort rechts waren 20 Menschen um 0,02&nbsp;Sekunden schneller; die beiden Buttons standen weit auseinander.
- Wroblewski (2007): [Primary & Secondary Actions in Web Forms](https://www.lukew.com/ff/entry.asp?571){lang=en} – 23 Menschen füllten ein Formular in sechs Fassungen aus. Am besten funktionierten die drei, in denen beide Buttons links standen und die Aktion zuerst kam. Standen „Abbrechen“ links und die Aktion ganz rechts, klickten sechs Menschen auf den falschen Button.
- Tullis (2008): [OK and Cancel Buttons: What’s the Right Order?](https://web.archive.org/web/20130519184146/http://measuringuserexperience.com/SubmitCancel/index.htm){lang=en} – 58&#8239;% von 64 Fachleuten setzten „Abschicken“ hinter „Abbrechen“, wenn beide beieinanderstanden. Bei „OK“ und „Abbrechen“ waren sie geteilter Meinung.
- Laubheimer (2023): [Bottom Sheets: Definition and UX Guidelines](https://www.nngroup.com/articles/bottom-sheet/){lang=en}. <span lang="en">Nielsen Norman Group</span> – die Mitte des Bildschirms trifft man am leichtesten, nicht den unteren Rand; beim Scrollen schließt man ein Fenster zum Wegwischen leicht aus Versehen.
- Stankiewicz (2019): [Bottom 44px area is not clickable and shows navbar](https://bugs.webkit.org/show_bug.cgi?id=194235){lang=en}. <span lang="en">WebKit Bugzilla</span> – in Safari auf dem iPhone holte ein Fingertipp in den untersten 44&#8239;px nur die Leiste des Browsers hervor.
- <span lang="en">Chrome for Developers</span> (2022): [Prepare for viewport resize behavior changes coming to Chrome on Android](https://developer.chrome.com/blog/viewport-resize-behavior){lang=en} – die Bildschirmtastatur kann verdecken, was am unteren Rand des Fensters steht, in Chrome auf Android und in Safari auf dem iPhone.
- <span lang="en">Department for Work and Pensions</span> (2025): [Manage a session timeout](https://design-system.dwp.gov.uk/patterns/manage-a-session-timeout/how-it-works){lang=en} – mindestens zwei Minuten vorher warnen; auch die Escape-Taste verlängert die Sitzung.
- Apple (2024): [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts){lang=en}. <span lang="en">Human Interface Guidelines</span> – nicht nachfragen, wenn sich etwas rückgängig machen lässt; kein roter Button, wenn jemand die Aktion selbst gewählt hat.
- Google (2026): [Dialogs](https://m3.material.io/components/dialogs/guidelines){lang=en}. <span lang="en">Material Design 3</span> – sparsam verwenden; ein Titel wie „Bist du sicher?“ reicht nicht.
