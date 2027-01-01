---
title: Selection List
description: Eine Selection List ist eine lange Liste mit einer Suche, aus der du eine oder mehrere Möglichkeiten wählst. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import { useBoxPicture } from '../.vitepress/theme/box-picture'

useBoxPicture()
</script>

# <span lang="en">Selection List</span>

<p class="lead">Eine Selection List ist eine lange Liste, aus der du eine oder mehrere Möglichkeiten wählst, zum Beispiel alle Sprachen, die du kannst. Sie steht offen auf der Seite, und eine Suche hilft beim Finden. Häufige Möglichkeiten stehen ganz vorn, oder die ganze Liste scrollt in einem Kasten.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern. Die Beispiele auf dieser Seite sind Bilder, die man nicht bedienen kann.

<figure class="example"><div class="example-stage" inert><fieldset class="field-group" aria-describedby="liste-erste-hint"><legend class="field-legend">Welche Sprachen kannst du?</legend><p class="field-hint" id="liste-erste-hint">Wähle alle Sprachen aus, die du kannst.</p><div class="selection-list" data-one="Sprache" data-many="Sprachen"><div class="field selection-list-search"><label class="field-label" for="liste-erste-suche">Sprache suchen</label><input class="field-input" id="liste-erste-suche" autocomplete="off" spellcheck="false"></div><p class="selection-list-count">29 Sprachen, 2&nbsp;ausgewählt</p><p class="selection-list-title" id="liste-erste-vorn">Häufige Sprachen</p><div class="field-choices" role="group" aria-labelledby="liste-erste-vorn"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="ar" aria-invalid="false">Arabisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="de" aria-invalid="false" checked>Deutsch</label><label class="field-choice" data-synonyms="DGS"><input class="field-checkbox" type="checkbox" name="liste-erste" value="gsg" aria-invalid="false" checked>Deutsche Gebärdensprache</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="en" aria-invalid="false">Englisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="pl" aria-invalid="false">Polnisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="ru" aria-invalid="false">Russisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="tr" aria-invalid="false">Türkisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="uk" aria-invalid="false">Ukrainisch</label></div><details class="disclosure"><summary class="disclosure-title">21 weitere Sprachen</summary><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="bg" aria-invalid="false">Bulgarisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="da" aria-invalid="false">Dänisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="et" aria-invalid="false">Estnisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="fi" aria-invalid="false">Finnisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="fr" aria-invalid="false">Französisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="el" aria-invalid="false">Griechisch</label><label class="field-choice" data-synonyms="Gälisch"><input class="field-checkbox" type="checkbox" name="liste-erste" value="ga" aria-invalid="false">Irisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="it" aria-invalid="false">Italienisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="hr" aria-invalid="false">Kroatisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="lv" aria-invalid="false">Lettisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="lt" aria-invalid="false">Litauisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="mt" aria-invalid="false">Maltesisch</label><label class="field-choice" data-synonyms="Holländisch Flämisch"><input class="field-checkbox" type="checkbox" name="liste-erste" value="nl" aria-invalid="false">Niederländisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="pt" aria-invalid="false">Portugiesisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="ro" aria-invalid="false">Rumänisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="sv" aria-invalid="false">Schwedisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="sk" aria-invalid="false">Slowakisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="sl" aria-invalid="false">Slowenisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="es" aria-invalid="false">Spanisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="cs" aria-invalid="false">Tschechisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-erste" value="hu" aria-invalid="false">Ungarisch</label></div></details><div class="selection-list-chosen"><p>Schon ausgewählt:</p><ul class="selection-list-chosen-names" role="list"></ul></div><p class="visually-hidden" role="status"></p></div></fieldset></div><figcaption class="example-caption">Bild einer Selection List: Zwei Sprachen sind ausgewählt.<span class="example-on-screen"> Acht Sprachen stehen vorn, 21 weitere öffnet der Titel am Ende.</span><span class="example-on-paper"> Auf Papier fehlen Suche und Zahl.</span></figcaption></figure>

## Wann verwenden

Nimm eine Selection List, wenn alle drei Punkte zutreffen:

- Es gibt mehr als etwa 15 Möglichkeiten.
- Jemand wählt eine oder mehrere davon.
- Man kennt die Möglichkeiten beim Namen und kann nach ihnen suchen, etwa Sprachen oder Länder.

In einer langen Liste hilft eine Suche allen. Auf der Website der britischen Regierung (GOV.UK) gab es Filter mit hunderten Checkboxen. Mit Tastatur oder Screenreader dauerte es lange, bis man bei der letzten war. Erst eine Suche über der Liste hat das deutlich verbessert.

## Wann nicht verwenden

- Für eine Antwort aus bis zu sechs Möglichkeiten nimmst du [Radio Buttons](/komponenten/radio-button), aus 7 bis etwa 15 ein [Dropdown](/komponenten/dropdown).
- Für mehrere Antworten aus bis zu etwa 15 Möglichkeiten genügen [Checkboxen](/komponenten/checkbox).
- Was man auswendig weiß, etwa die eigene Postleitzahl, ist in einem [Text Field](/komponenten/text-field) schneller geschrieben als in einer Liste gefunden.
- Sind es mehrere hundert Möglichkeiten oder liegen sie auf mehreren Ebenen, stellst du zwei Fragen auf zwei Seiten. Frag zum Beispiel zuerst nach dem Bundesland und dann nach der Gemeinde.
- Hat jeder Eintrag mehrere Angaben, die man vergleicht, nimmst du eine [Data Table](/komponenten/data-table).

## Anatomie

Die Selection List im Beispiel oben hat sieben Teile:

1. Frage (<span lang="en">legend</span>) und Hilfetext (<span lang="en">hint</span>): stehen über dem Rahmen, wie bei einer [Gruppe von Checkboxen](/komponenten/checkbox#anatomie). Auch „(freiwillig)“, Fehlermeldung und Leiste stehen an denselben Stellen wie dort.
2. Rahmen (<span lang="en">frame</span>): hält zusammen, was zur Liste gehört.
3. Suche (<span lang="en">search</span>): ein Text Field ganz oben im Rahmen. Die Beschriftung sagt, wonach man sucht.
4. Zahl (<span lang="en">count</span>): sagt, wie viele Möglichkeiten es gibt und wie viele davon ausgewählt sind. Solange jemand sucht, sagt sie nur, wie viele passen.
5. Titel der ersten Möglichkeiten (<span lang="en">first title</span>): sagt, warum gerade diese vorn stehen. Ohne ihn sähe die kurze Liste aus wie eine vollständige.
6. Erste Möglichkeiten (<span lang="en">first choices</span>): etwa acht, und zwar die am häufigsten gewählten. Jede ist eine Checkbox oder ein Radio Button.
7. Titel für den Rest (<span lang="en">rest</span>): öffnet alle weiteren Möglichkeiten, wie der Titel einer [Disclosure](/komponenten/disclosure). Er sagt, wie viele es sind. Ist im geschlossenen Rest etwas ausgewählt, sagt er auch das: „21 weitere Sprachen, 1 ausgewählt“.

Scrollt die Liste in einem [Kasten](#haufiges-vorn-oder-ein-kasten-zum-scrollen), hat sie statt der Teile 5 bis 7 diese beiden:

- Kasten (<span lang="en">box</span>): enthält alle Möglichkeiten in einer Reihenfolge.
- Auswahl (<span lang="en">chosen</span>): nennt unter dem Kasten alles, was ausgewählt ist, jeden Namen in einer eigenen Zeile. Ist nichts ausgewählt, fehlt dieser Teil.

## Varianten

### Häufiges vorn oder ein Kasten zum Scrollen

Welche Form passt, hängt von der Liste und vom Formular ab. Es gibt zwei:

- Die häufigsten Möglichkeiten stehen vorn, und ein Titel darunter öffnet alle weiteren. So sieht das Beispiel ganz oben auf der Seite aus.
- Alle Möglichkeiten stehen in einem Kasten, der getrennt von der Seite scrollt. So sieht das nächste Beispiel aus.

<figure class="example"><div class="example-stage" inert><fieldset class="field-group" aria-describedby="liste-kasten-hint"><legend class="field-legend">Welche Kriterien der Stufe AA prüfst du?</legend><p class="field-hint" id="liste-kasten-hint">Wähle alle Kriterien aus, die du prüfst.</p><div class="selection-list selection-list-scrolling" data-one="Kriterium" data-many="Kriterien"><div class="field selection-list-search"><label class="field-label" for="liste-kasten-suche">Kriterium suchen</label><input class="field-input" id="liste-kasten-suche" autocomplete="off" spellcheck="false"></div><p class="selection-list-count">24 Kriterien, 2&nbsp;ausgewählt</p><div class="field-choices" tabindex="-1"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.2.4" aria-invalid="false">1.2.4 Untertitel (Live)</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.2.5" aria-invalid="false">1.2.5 Audiodeskription (aufgezeichnet)</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.3.4" aria-invalid="false">1.3.4 Bildschirmausrichtung</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.3.5" aria-invalid="false">1.3.5 Bestimmung des Eingabezwecks</label><label class="field-choice" data-synonyms="Farben"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.4.3" aria-invalid="false" checked>1.4.3 Kontrast (Minimum)</label><label class="field-choice" data-synonyms="Vergrößern"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.4.4" aria-invalid="false">1.4.4 Textgröße ändern</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.4.5" aria-invalid="false">1.4.5 Bilder eines Textes</label><label class="field-choice" data-synonyms="Reflow Zoom"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.4.10" aria-invalid="false" checked>1.4.10 Umfluss</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.4.11" aria-invalid="false">1.4.11 Nicht-Text-Kontrast</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.4.12" aria-invalid="false">1.4.12 Textabstand</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="1.4.13" aria-invalid="false">1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="2.4.5" aria-invalid="false">2.4.5 Verschiedene Methoden</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="2.4.6" aria-invalid="false">2.4.6 Überschriften und Beschriftungen</label><label class="field-choice" data-synonyms="Tastatur"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="2.4.7" aria-invalid="false">2.4.7 Fokus sichtbar</label><label class="field-choice" data-synonyms="Tastatur"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="2.4.11" aria-invalid="false">2.4.11 Fokus nicht verdeckt (Minimum)</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="2.5.7" aria-invalid="false">2.5.7 Ziehbewegungen</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="2.5.8" aria-invalid="false">2.5.8 Zielgröße (Minimum)</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="3.1.2" aria-invalid="false">3.1.2 Sprache von Teilen</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="3.2.3" aria-invalid="false">3.2.3 Konsistente Navigation</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="3.2.4" aria-invalid="false">3.2.4 Konsistente Erkennung</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="3.3.3" aria-invalid="false">3.3.3 Fehlerempfehlung</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="3.3.4" aria-invalid="false">3.3.4 Fehlervermeidung (rechtliche, finanzielle, Daten)</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="3.3.8" aria-invalid="false">3.3.8 Barrierefreie Authentifizierung (Minimum)</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-kasten" value="4.1.3" aria-invalid="false">4.1.3 Statusmeldungen</label></div><div class="selection-list-chosen"><p>Ausgewählt:</p><ul class="selection-list-chosen-names" role="list"><li>1.4.3 Kontrast (Minimum)</li><li>1.4.10 Umfluss</li></ul></div><p class="visually-hidden" role="status" id="liste-kasten-ende"></p></div></fieldset></div><figcaption class="example-caption">Alle 24 Kriterien der Stufe AA.<span class="example-on-screen"> Der Kasten endet mitten in einer Zeile: So sieht man, dass es weitergeht. In kleinen Fenstern fehlt er.</span><span class="example-on-paper"> Auf Papier gibt es keinen Kasten.</span></figcaption></figure>

Häufiges steht vorn, wenn einer dieser Punkte zutrifft:

- Viele Menschen wählen dieselben wenigen Möglichkeiten, etwa bei Sprachen oder Ländern.
- Die meisten füllen das Formular nur einmal aus, oft auf dem Smartphone.

Ein Kasten passt, wenn einer dieser Punkte zutrifft:

- Keine Möglichkeit wird deutlich häufiger gewählt als die anderen.
- Die Reihenfolge hilft beim Finden und soll ganz bleiben, etwa bei Erfolgskriterien nach ihrer Nummer.
- Auf einer Seite stehen mehrere lange Listen, etwa in einem Werkzeug, mit dem man oft arbeitet.

Treffen Punkte aus beiden Aufzählungen zu oder bist du dir nicht sicher, steht das Häufige vorn.

### Was an einem Kasten schwierig ist

In Tests des <span lang="en">Baymard Institute</span> gab es mit Kästen zum Scrollen diese Schwierigkeiten. Unser Kasten soll sie verringern:

| Schwierigkeit | In den Tests | Unser Kasten |
| --- | --- | --- |
| Versteckter Scrollbalken | Vor allem auf Smartphones war er unsichtbar. Einige haben nicht bemerkt, dass es weitergeht. Sie dachten, ihre Antwort fehlt. | Der Kasten endet mitten in einer Zeile. Wo der Browser es zulässt, ist auch der Scrollbalken immer zu sehen. |
| Wenig Überblick | Man sieht nur einen Teil und muss sich den Rest merken. | Unter dem Kasten steht alles, was ausgewählt ist. |
| Zwei Bereiche zum Scrollen | Wer die Seite scrollen wollte, blieb leicht im Kasten hängen. | Der Kasten ist höchstens halb so hoch wie das Fenster. So bleibt Platz, um die Seite zu scrollen. |
| Empfindlicher Scrollbalken | Wer daran zog, hat leicht Möglichkeiten übersprungen. | Die Suche findet sie ohne Scrollen. |
| Klick in den Kasten | Einige haben hineingeklickt, um ihn zu aktivieren. Dabei haben sie oft ungewollt etwas ausgewählt. | Das kann auch hier passieren. Unter dem Kasten steht dann sofort, was ausgewählt ist, und abgeschickt ist noch nichts. |

Ob unser Kasten gut funktioniert, haben wir noch nicht mit Menschen getestet. Eine gekürzte Liste, der man die Kürzung ansieht, hat in den Tests des <span lang="en">Baymard Institute</span> dagegen gut funktioniert. Deshalb steht im Zweifel das Häufige vorn.

### Mehrere Antworten

Können mehrere Möglichkeiten zutreffen, stehen Checkboxen in der Liste. Der Hilfetext sagt es: „Wähle alle Sprachen aus, die du kannst.“ So sehen die beiden Beispiele oben aus.

### Eine Antwort

Ist nur eine Antwort möglich, stehen Radio Buttons in der Liste. Dann fehlt die Angabe, wie viele ausgewählt sind.

<figure class="example"><div class="example-stage" inert><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="false" aria-describedby="liste-eine-hint"><legend class="field-legend">In welcher Sprache hältst du deinen Vortrag?</legend><p class="field-hint" id="liste-eine-hint">Wähle eine aus.</p><div class="selection-list" data-one="Sprache" data-many="Sprachen"><div class="field selection-list-search"><label class="field-label" for="liste-eine-suche">Sprache suchen</label><input class="field-input" id="liste-eine-suche" autocomplete="off" spellcheck="false"></div><p class="selection-list-count">29 Sprachen</p><p class="selection-list-title" id="liste-eine-vorn">Häufige Sprachen</p><div class="field-choices" role="group" aria-labelledby="liste-eine-vorn"><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="ar">Arabisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="de" checked>Deutsch</label><label class="field-choice" data-synonyms="DGS"><input class="field-radio" type="radio" name="liste-eine" value="gsg">Deutsche Gebärdensprache</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="en">Englisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="pl">Polnisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="ru">Russisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="tr">Türkisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="uk">Ukrainisch</label></div><details class="disclosure"><summary class="disclosure-title">21 weitere Sprachen</summary><div class="field-choices"><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="bg">Bulgarisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="da">Dänisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="et">Estnisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="fi">Finnisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="fr">Französisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="el">Griechisch</label><label class="field-choice" data-synonyms="Gälisch"><input class="field-radio" type="radio" name="liste-eine" value="ga">Irisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="it">Italienisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="hr">Kroatisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="lv">Lettisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="lt">Litauisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="mt">Maltesisch</label><label class="field-choice" data-synonyms="Holländisch Flämisch"><input class="field-radio" type="radio" name="liste-eine" value="nl">Niederländisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="pt">Portugiesisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="ro">Rumänisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="sv">Schwedisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="sk">Slowakisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="sl">Slowenisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="es">Spanisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="cs">Tschechisch</label><label class="field-choice"><input class="field-radio" type="radio" name="liste-eine" value="hu">Ungarisch</label></div></details><p class="visually-hidden" role="status"></p></div></fieldset></div><figcaption class="example-caption">Dieselbe Liste für eine Frage, auf die es nur eine Antwort gibt.</figcaption></figure>

### Wenn in der Liste etwas fehlen kann

Keine Liste kennt alle Sprachen. Kann eine Antwort fehlen, folgt unter der Liste ein [Text Field](/komponenten/text-field), etwa „Andere Sprachen (freiwillig)“. Wer sucht und nichts findet, sieht dieses Feld gleich unter der Liste.

### Wo eine Selection List stehen darf

Eine Selection List steht nur auf dem Hintergrund der Seite. Für einen [Dialog](/komponenten/dialog) ist sie zu lang, auch mit einem Kasten.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite | so breit wie die Spalte, höchstens 432&#8239;px bei einer Schrift von 18&#8239;px |
| Rahmen | 1&#8239;px breit, 16&#8239;px Abstand zum Inhalt |
| Abstand zwischen Hilfetext und Rahmen | 8&#8239;px, ebenso zur Frage oder zur Fehlermeldung |
| Suche | 48&#8239;px hoch und so breit wie der Platz im Rahmen |
| Zahl | 12&#8239;px Abstand zur Suche darüber, 16&#8239;px zum Titel darunter |
| Titel der ersten Möglichkeiten | Semibold, 8&#8239;px Abstand zur ersten Möglichkeit |
| Möglichkeit | mindestens 44&#8239;px hoch, an beiden Seiten 8&#8239;px breiter als die Suche, 8&#8239;px Abstand zur nächsten |
| Titel für den Rest | mindestens 44&#8239;px hoch, 8&#8239;px Abstand zu den Möglichkeiten darüber und darunter |
| Namen unter der Liste | jeder in einer eigenen Zeile. Braucht einer zwei Zeilen, ist die zweite 16&#8239;px eingerückt. |
| Kasten | so breit wie der Rahmen, siebeneinhalb Zeilen hoch, aber nie höher als das halbe Fenster |
| Scrollbalken | so breit, wie der Browser ihn zeichnet, mindestens 14&#8239;px. Der Schieber darin ist mindestens 44&#8239;px lang. |

In einem Fenster unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, fehlen die Seiten des Rahmens. Dort steht nur über und unter der Liste eine Linie. So haben lange Wörter mehr Platz.

Einen Kasten gibt es nur, wo mindestens drei ganze Zeilen hineinpassen. Das Fenster muss außerdem mindestens 20&#8239;rem breit und 24&#8239;rem hoch sein. Sonst steht die Liste ohne Kasten auf der Seite, auch beim Suchen.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Checkboxen und Radio Buttons sehen aus wie in jedem Formular (siehe [Zustände der Checkbox](/komponenten/checkbox#zustande)). |
| Ausgewählt | Nur das Kästchen oder der Kreis ändert sich, nicht die ganze Zeile. Die Zahl darüber zählt mit, solange niemand sucht. Unter einem Kasten steht, was ausgewählt ist. |
| Zeiger darüber | Die Zeile bekommt einen Hauch der Textfarbe, 8&#8239;%, wie in der [offenen Liste eines Dropdowns](/komponenten/dropdown#offene-liste). Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um das Kästchen, den Kreis, die Suche oder den Titel |
| Rest geschlossen | Unter dem Titel steht nur, was im Rest schon ausgewählt ist. |
| Beim Suchen | Nur was zum Suchwort passt, bleibt stehen (siehe [Beim Suchen](#beim-suchen)). |
| Fehler | Leiste und Fehlermeldung wie bei einer [Gruppe von Checkboxen](/komponenten/checkbox#anatomie) |
| Nicht verfügbar | Gibt es nicht. Was gerade niemand wählen kann, lässt du weg. Hängt die ganze Liste von einer anderen Antwort ab, zeigst du sie erst danach. |
| Schreibgeschützt | Gibt es nicht. Eine Antwort, die feststeht, zeigst du als Text. Sonst sähe sie aus, als könnte man sie ändern. |

### Mauszeiger, Fokus und Auswahl

<figure class="example"><div class="example-stage" inert><fieldset class="field-group" aria-describedby="liste-zustaende-hint"><legend class="field-legend">Welche Sprachen kannst du?</legend><p class="field-hint" id="liste-zustaende-hint">Wähle alle Sprachen aus, die du kannst.</p><div class="selection-list" data-one="Sprache" data-many="Sprachen"><div class="field selection-list-search"><label class="field-label" for="liste-zustaende-suche">Sprache suchen</label><input class="field-input" id="liste-zustaende-suche" autocomplete="off" spellcheck="false"></div><p class="selection-list-count">29 Sprachen, 3&nbsp;ausgewählt</p><p class="selection-list-title" id="liste-zustaende-vorn">Häufige Sprachen</p><div class="field-choices" role="group" aria-labelledby="liste-zustaende-vorn"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="ar" aria-invalid="false">Arabisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="de" aria-invalid="false" checked>Deutsch</label><label class="field-choice" data-synonyms="DGS"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="gsg" aria-invalid="false" checked>Deutsche Gebärdensprache</label><label class="field-choice demo-pointer"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="en" aria-invalid="false">Englisch</label><label class="field-choice"><input class="field-checkbox demo-focus" type="checkbox" name="liste-zustaende" value="pl" aria-invalid="false">Polnisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="ru" aria-invalid="false">Russisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="tr" aria-invalid="false">Türkisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="uk" aria-invalid="false">Ukrainisch</label></div><details class="disclosure"><summary class="disclosure-title">21 weitere Sprachen, 1&nbsp;ausgewählt</summary><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="bg" aria-invalid="false">Bulgarisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="da" aria-invalid="false" checked>Dänisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="et" aria-invalid="false">Estnisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="fi" aria-invalid="false">Finnisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="fr" aria-invalid="false">Französisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="el" aria-invalid="false">Griechisch</label><label class="field-choice" data-synonyms="Gälisch"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="ga" aria-invalid="false">Irisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="it" aria-invalid="false">Italienisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="hr" aria-invalid="false">Kroatisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="lv" aria-invalid="false">Lettisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="lt" aria-invalid="false">Litauisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="mt" aria-invalid="false">Maltesisch</label><label class="field-choice" data-synonyms="Holländisch Flämisch"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="nl" aria-invalid="false">Niederländisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="pt" aria-invalid="false">Portugiesisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="ro" aria-invalid="false">Rumänisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="sv" aria-invalid="false">Schwedisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="sk" aria-invalid="false">Slowakisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="sl" aria-invalid="false">Slowenisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="es" aria-invalid="false">Spanisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="cs" aria-invalid="false">Tschechisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-zustaende" value="hu" aria-invalid="false">Ungarisch</label></div></details><div class="selection-list-chosen"><p>Schon ausgewählt:</p><ul class="selection-list-chosen-names" role="list"></ul></div><p class="visually-hidden" role="status"></p></div></fieldset></div><figcaption class="example-caption">Zwei Sprachen vorn und eine im Rest sind ausgewählt. Auf „Englisch“ steht der Mauszeiger, auf „Polnisch“ liegt der Fokus.</figcaption></figure>

### Beim Suchen

Solange jemand sucht, steht alles, was zum Suchwort passt, in einer einzigen Liste, das Häufige zuerst. Die beiden Titel fehlen dann. Die Zahl sagt nur noch, wie viele Möglichkeiten passen: „2 Sprachen gefunden“. Passt keine, steht dort „Nichts gefunden“.

Unter der Liste steht, was schon ausgewählt ist und nicht zum Suchwort passt. So verliert niemand seine Auswahl aus dem Blick, und was man sucht, steht trotzdem ganz oben.

<figure class="example example-screen-only"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Etwas gefunden</p><fieldset class="field-group" aria-describedby="liste-gefunden-hint"><legend class="field-legend">Welche Sprachen kannst du?</legend><p class="field-hint" id="liste-gefunden-hint">Wähle alle Sprachen aus, die du kannst.</p><div class="selection-list" data-one="Sprache" data-many="Sprachen" data-searching><div class="field selection-list-search"><label class="field-label" for="liste-gefunden-suche">Sprache suchen</label><input class="field-input" id="liste-gefunden-suche" autocomplete="off" spellcheck="false" value="ru"></div><p class="selection-list-count">2 Sprachen gefunden</p><p class="selection-list-title" id="liste-gefunden-vorn">Häufige Sprachen</p><div class="field-choices" role="group" aria-labelledby="liste-gefunden-vorn"><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="ar" aria-invalid="false">Arabisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="de" aria-invalid="false" checked>Deutsch</label><label class="field-choice" data-synonyms="DGS" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="gsg" aria-invalid="false" checked>Deutsche Gebärdensprache</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="en" aria-invalid="false">Englisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="pl" aria-invalid="false">Polnisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="ru" aria-invalid="false">Russisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="tr" aria-invalid="false">Türkisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="uk" aria-invalid="false">Ukrainisch</label></div><details class="disclosure" open><summary class="disclosure-title">21 weitere Sprachen</summary><div class="field-choices"><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="bg" aria-invalid="false">Bulgarisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="da" aria-invalid="false">Dänisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="et" aria-invalid="false">Estnisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="fi" aria-invalid="false">Finnisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="fr" aria-invalid="false">Französisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="el" aria-invalid="false">Griechisch</label><label class="field-choice" data-synonyms="Gälisch" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="ga" aria-invalid="false">Irisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="it" aria-invalid="false">Italienisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="hr" aria-invalid="false">Kroatisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="lv" aria-invalid="false">Lettisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="lt" aria-invalid="false">Litauisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="mt" aria-invalid="false">Maltesisch</label><label class="field-choice" data-synonyms="Holländisch Flämisch" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="nl" aria-invalid="false">Niederländisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="pt" aria-invalid="false">Portugiesisch</label><label class="field-choice"><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="ro" aria-invalid="false">Rumänisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="sv" aria-invalid="false">Schwedisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="sk" aria-invalid="false">Slowakisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="sl" aria-invalid="false">Slowenisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="es" aria-invalid="false">Spanisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="cs" aria-invalid="false">Tschechisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-gefunden" value="hu" aria-invalid="false">Ungarisch</label></div></details><div class="selection-list-chosen"><p>Schon ausgewählt:</p><ul class="selection-list-chosen-names" role="list"><li>Deutsch</li><li>Deutsche Gebärdensprache</li></ul></div><p class="visually-hidden" role="status"></p></div></fieldset></div><div class="demo-column stack"><p class="example-side-title">Nichts gefunden</p><div class="form"><fieldset class="field-group" aria-describedby="liste-nichts-hint"><legend class="field-legend">Welche Sprachen kannst du?</legend><p class="field-hint" id="liste-nichts-hint">Wähle alle Sprachen aus, die du kannst.</p><div class="selection-list" data-one="Sprache" data-many="Sprachen" data-searching><div class="field selection-list-search"><label class="field-label" for="liste-nichts-suche">Sprache suchen</label><input class="field-input" id="liste-nichts-suche" autocomplete="off" spellcheck="false" value="Isländisch"></div><p class="selection-list-count">Nichts gefunden</p><p class="selection-list-title" id="liste-nichts-vorn">Häufige Sprachen</p><div class="field-choices" role="group" aria-labelledby="liste-nichts-vorn"><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="ar" aria-invalid="false">Arabisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="de" aria-invalid="false" checked>Deutsch</label><label class="field-choice" data-synonyms="DGS" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="gsg" aria-invalid="false" checked>Deutsche Gebärdensprache</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="en" aria-invalid="false">Englisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="pl" aria-invalid="false">Polnisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="ru" aria-invalid="false">Russisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="tr" aria-invalid="false">Türkisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="uk" aria-invalid="false">Ukrainisch</label></div><details class="disclosure" open><summary class="disclosure-title">21 weitere Sprachen</summary><div class="field-choices"><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="bg" aria-invalid="false">Bulgarisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="da" aria-invalid="false">Dänisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="et" aria-invalid="false">Estnisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="fi" aria-invalid="false">Finnisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="fr" aria-invalid="false">Französisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="el" aria-invalid="false">Griechisch</label><label class="field-choice" data-synonyms="Gälisch" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="ga" aria-invalid="false">Irisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="it" aria-invalid="false">Italienisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="hr" aria-invalid="false">Kroatisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="lv" aria-invalid="false">Lettisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="lt" aria-invalid="false">Litauisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="mt" aria-invalid="false">Maltesisch</label><label class="field-choice" data-synonyms="Holländisch Flämisch" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="nl" aria-invalid="false">Niederländisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="pt" aria-invalid="false">Portugiesisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="ro" aria-invalid="false">Rumänisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="sv" aria-invalid="false">Schwedisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="sk" aria-invalid="false">Slowakisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="sl" aria-invalid="false">Slowenisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="es" aria-invalid="false">Spanisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="cs" aria-invalid="false">Tschechisch</label><label class="field-choice" data-does-not-fit><input class="field-checkbox" type="checkbox" name="liste-nichts" value="hu" aria-invalid="false">Ungarisch</label></div></details><div class="selection-list-chosen"><p>Schon ausgewählt:</p><ul class="selection-list-chosen-names" role="list"><li>Deutsch</li><li>Deutsche Gebärdensprache</li></ul></div><p class="visually-hidden" role="status"></p></div></fieldset><div class="field"><label class="field-label" for="liste-andere">Andere Sprachen <span class="field-optional">(freiwillig)</span></label><input class="field-input" id="liste-andere" size="25"></div></div></div></div></div><figcaption class="example-caption">Gesucht sind „ru“ und „Isländisch“. Unter beiden Listen steht, was schon ausgewählt ist.</figcaption></figure>

Unter einem Kasten steht auch beim Suchen alles, was ausgewählt ist. Passt nur wenig zum Suchwort, wird der Kasten niedriger.

Ein ausgewählter Radio Button bleibt stehen, auch wenn er nicht zum Suchwort passt. In Firefox und Safari käme die Tabulatortaste sonst zu keinem der anderen. Passt der ausgewählte nicht, nennt ihn die Zeile über der Liste: „1 Sprache gefunden, ausgewählt ist Englisch“. Wählt jemand eine andere Möglichkeit, steht dort nur noch die Zahl. Unter einer Liste ohne Kasten steht bei Radio Buttons kein „Schon ausgewählt“.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist der Rahmen dunkelgrau (Neutral 700).

In den Kontrastmodi von Windows bekommt die Möglichkeit unter dem Mauszeiger einen Rahmen in der Hervorhebungsfarbe, 2&#8239;px breit. Den Scrollbalken zeichnet dort das System.

Auf Papier stehen immer alle Möglichkeiten da, auch wenn der Rest geschlossen ist oder gerade jemand sucht. Sie stehen dort in Spalten und enger beieinander, damit die Liste auf eine Seite passt. Suche, Zahl und die Namen unter der Liste fehlen, und es gibt keinen Kasten.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf die Suche, dann der Reihe nach auf jede Checkbox, die zu sehen ist, und auf den Titel für den Rest. Mehrere Radio Buttons sind zusammen nur ein Halt. |
| Leertaste | Wählt die Möglichkeit aus, bei einer Checkbox auch wieder ab |
| Pfeiltasten | Bei Radio Buttons: wählen die nächste oder vorige Möglichkeit aus, die zu sehen ist |
| Eingabetaste oder Leertaste auf dem Titel | Öffnet den Rest oder schließt ihn |
| Eingabetaste in der Suche | Bewirkt nichts. Die Liste zeigt schon, was passt. |
| Eingabetaste auf „Kriterien überspringen“ | Führt hinter die Liste. Diesen Link gibt es nur bei einem Kasten, vor der Suche. |
| Pfeiltasten, „Bild auf“ und „Bild ab“ auf einer Checkbox im Kasten | Scrollen den Kasten |

### Suchen

- Die Liste ändert sich mit jedem Buchstaben in der Suche. Anders als bei den Filtern einer [Data Table](/komponenten/data-table) braucht es dafür keinen Button: Wer hier schreibt, hat die Liste direkt vor Augen.
- Die Suche findet Buchstaben an jeder Stelle eines Wortes. Umlaute, Akzente und große Buchstaben spielen keine Rolle: „dän“, „dan“ und „daen“ finden alle drei „Dänisch“.
- Eine Möglichkeit kann weitere Namen haben, die nur die Suche kennt. Wer „Gälisch“ sucht, findet „Irisch“.
- Wählt jemand etwas aus, bleibt das Suchwort stehen. Löscht man es, sieht die Liste wieder aus wie vorher.

### Auswählen

- Eine Auswahl verschiebt keine Zeile. Sonst träfe ein zweiter Klick auf dieselbe Stelle eine andere Möglichkeit. Deshalb behält die Zeile mit der Zahl den Platz für ihren längsten Text. Und solange der Rest offen ist, sagt sein Titel nicht, wie viele ausgewählt sind.
- Der Rest ist geschlossen, wenn die Seite lädt, auch wenn darin schon etwas ausgewählt ist. Unter dem Titel für den Rest steht dann nur, was ausgewählt ist. Ältere Browser können aus einem geschlossenen Bereich nichts zeigen. Dort ist der Rest dann offen.
- Nimmt jemand unter dem geschlossenen Titel ein Häkchen weg, bleibt die Zeile stehen, bis der Rest geöffnet und wieder geschlossen wird. Sonst würde sie unter dem Mauszeiger verschwinden. Der Titel bleibt dabei immer gleich breit, sonst könnten die Zeilen darunter verrutschen. Ist auch das letzte Häkchen weg, steht im Titel deshalb eine Null: „21 weitere Sprachen, 0 ausgewählt“.
- Kommt jemand mit „Zurück“ wieder auf die Seite, steht die Auswahl noch da, und die Zahlen stimmen.
- Löscht ein Button alle Eingaben im Formular, ist danach auch die Suche leer, und die Zahlen stimmen. Ein Kasten zeigt dann wieder dieselben Zeilen wie beim Laden der Seite.

Für Fehlermeldungen und Error Summary gilt dasselbe wie bei einer Gruppe von Checkboxen (siehe [Verhalten der Checkbox](/komponenten/checkbox#verhalten)). Erscheint eine Fehlermeldung, ist die Suche danach leer. Sonst könnte die [Error Summary](/komponenten/error-summary) zu einer Möglichkeit führen, die gerade fehlt.

### Im Kasten

- Solange niemand scrollt, endet der Kasten mitten in einer Zeile, auch wenn Namen zwei Zeilen brauchen. Dafür misst ein Skript die Zeilen. Kommt nach der abgeschnittenen Zeile keine mehr, zeigt der Kasten sie ganz.
- Klickt jemand auf eine Zeile, die der Rand des Kastens abschneidet, scrollt der Kasten nicht. Browser würden die Zeile sonst ganz ins Bild rücken, ältere tun das weiterhin. Ein zweiter Klick auf dieselbe Stelle träfe dann eine andere Möglichkeit.
- Nimmt jemand ein Häkchen weg, verschwindet auch der Name unter dem Kasten. Hat jemand die Seite ganz nach unten gescrollt, bleibt der Platz dieses Namens frei. Sonst würde die Seite kürzer, und alles im Fenster würde nach unten rücken.
- Ist in einem Kasten schon ein Radio Button ausgewählt, steht er gleich im Bild, wenn die Seite lädt. Auch dann endet der Kasten mitten in einer Zeile. Dreht jemand danach das Smartphone, bleibt der Radio Button im Bild. Hat inzwischen jemand im Kasten gescrollt, gesucht oder etwas angeklickt, scrollt der Kasten beim Drehen nicht.
- Ändert sich das Suchwort, beginnt der Kasten wieder oben.

### Skript für die Suche

In der Vue-Bibliothek sucht und zählt die Komponente selbst. Auf anderen Websites übernimmt das dieses Skript:

```js
const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }
const withoutMarks = (text) =>
  text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
const withLetters = (text) =>
  withoutMarks(
    text
      .toLowerCase()
      .replace(/[äöüß]/g, (umlaut) => UMLAUTS[umlaut]),
  )

// „dän“, „dan“ und „daen“ finden alle drei „Dänisch“.
function choiceFits(choice, words) {
  const { textContent, dataset } = choice
  const text = `${textContent} ${dataset.synonyms ?? ''}`
  return (
    withoutMarks(text).includes(withoutMarks(words)) ||
    withLetters(text).includes(withLetters(words))
  )
}

const isChoiceOn = (choice) =>
  choice.querySelector('input').checked
const choiceName = ({ textContent }) => textContent.trim()

// Eine Liste, die in einem Kasten scrollt
const BOXES = '.selection-list-scrolling > .field-choices'

const countChosen = (choices) =>
  choices.filter(isChoiceOn).length
// Das geschützte Leerzeichen hält Zahl und Wort zusammen.
const andChosen = (number) => `, ${number}\u00a0ausgewählt`

// Schreibt einen Text in die Zeile über der Liste. Sie hat
// immer Platz für ihren längsten Text. Sonst bräuchte sie
// nach der ersten Auswahl manchmal eine Zeile weniger: Die
// Liste rückte hoch, und ein zweiter Klick träfe etwas
// anderes.
function writeCount(list, text, longest = text) {
  const line = list.querySelector('.selection-list-count')
  line.textContent = text
  line.dataset.words = longest
}

// Zeigt, was zum Suchwort passt, und schreibt darüber, wie
// viel das ist.
function showFoundChoices(list) {
  const search = list.querySelector(
    '.selection-list-search input',
  )
  const words = search.value.trim()
  const choices = [...list.querySelectorAll('.field-choice')]
  const found = choices.filter((choice) =>
    choiceFits(choice, words),
  )
  const others = choices.filter(
    (choice) => isChoiceOn(choice) && !found.includes(choice),
  )
  // Ein ausgewählter Radio Button bleibt stehen. Ohne ihn
  // erreicht die Tabulatortaste in manchen Browsern keinen
  // anderen.
  const stays = list.querySelector('[type="radio"]')
    ? others
    : []
  for (const choice of choices)
    choice.toggleAttribute(
      'data-does-not-fit',
      ![...found, ...stays].includes(choice),
    )

  // Beim Suchen ist der Rest offen, danach wie vorher.
  const rest = list.querySelector('details')
  const wasSearching = list.hasAttribute('data-searching')
  if (rest && words && !wasSearching)
    rest.dataset.wasOpen = rest.open
  if (rest && (words || wasSearching))
    rest.open =
      words !== '' || rest.dataset.wasOpen === 'true'
  list.toggleAttribute('data-searching', words !== '')
  countChoices(list)
  // Gleich messen: So hat ein Kasten seinen Scrollbalken
  // schon, bevor der Browser die Zeilen neu anordnet.
  const box = list.querySelector(BOXES)
  if (box) cutLastChoice(box)
  if (!words) return

  const { one, many } = list.dataset
  const noun = found.length === 1 ? one : many
  const number = found.length
    ? `${found.length} ${noun} gefunden`
    : 'Nichts gefunden'
  // Bleibt ein Radio Button stehen, der nicht passt, nennt
  // ihn die Zeile. Sonst stünde mehr da, als gefunden ist.
  const [other] = stays
  writeCount(
    list,
    other
      ? `${number}, ausgewählt ist ${choiceName(other)}`
      : number,
  )
}

// Screenreader lesen die Zahl erst nach einer Pause vor,
// sonst käme nach jedem Buchstaben eine neue. Sie lesen, was
// dann in der Zeile steht, denn vielleicht hat inzwischen
// jemand etwas ausgewählt. Danach ist der Bereich wieder
// leer, damit die Zahl beim Weiterlesen nicht doppelt
// dasteht.
const foundTimers = new WeakMap()
function sayFoundLater(list) {
  const status = list.querySelector('[role="status"]')
  const line = list.querySelector('.selection-list-count')
  const wait = (milliseconds, act) =>
    foundTimers.set(list, setTimeout(act, milliseconds))
  const empty = () => {
    status.textContent = ''
  }
  clearTimeout(foundTimers.get(list))
  empty()
  wait(1500, () => {
    status.textContent = line.textContent
    wait(5000, empty)
  })
}

// Zählt, was in der Liste und was im Rest ausgewählt ist.
function countChoices(list) {
  const rest = list.querySelector('details')
  const choices = [...list.querySelectorAll('.field-choice')]
  const others = choices.filter((choice) =>
    rest?.contains(choice),
  )
  const { many } = list.dataset
  if (rest) {
    // Solange der Rest offen ist, sagt sein Titel nicht, wie
    // viele ausgewählt sind. Stehen unter dem geschlossenen
    // Titel Zeilen, nennt er die Zahl, auch eine Null. Dabei
    // bleibt der Titel immer gleich breit: Wird aus einer 10
    // eine 9, kommt davor ein Leerzeichen, so breit wie eine
    // Ziffer. Sonst bräuchte der Titel manchmal eine Zeile
    // mehr oder weniger, und alles darunter würde
    // verrutschen.
    const { length } = rest.querySelectorAll('[data-stays]')
    const number = `${countChosen(others)}`
    const wide = number.padStart(`${length}`.length, '\u2007')
    rest.querySelector('summary').textContent =
      `${others.length} weitere ${many}` +
      (length && !rest.open ? andChosen(wide) : '')
  }
  nameChosen(list, choices)

  // Beim Suchen steht über der Liste nur, wie viel passt.
  if (list.hasAttribute('data-searching')) return
  const all = `${choices.length} ${many}`
  const none = `${all}, nichts ausgewählt`
  const number = countChosen(choices)
  const some = number ? all + andChosen(number) : none
  // Von Radio Buttons ist höchstens einer ausgewählt,
  // deshalb zählt sie dort niemand.
  if (list.querySelector('[type="radio"]'))
    writeCount(list, all)
  else writeCount(list, some, none)
}

// Unter der Liste steht, was ausgewählt ist und nicht zum
// Suchwort passt, jeder Name in einer eigenen Zeile. Unter
// einem Kasten, der scrollt, steht immer alles.
function nameChosen(list, choices) {
  const isAll = list.matches('.selection-list-scrolling')
  const names = choices
    .filter(
      (choice) =>
        isChoiceOn(choice) &&
        (isAll || choice.hasAttribute('data-does-not-fit')),
    )
    .map((choice) => {
      const name = document.createElement('li')
      name.textContent = choiceName(choice)
      return name
    })
  list
    .querySelector('.selection-list-chosen-names')
    ?.replaceChildren(...names)
}

// Wie weit die Seite unter dem Fenster noch weitergeht. Auf
// mancher Website scrollt statt der Seite nur ein Teil von
// ihr. Ist nichts gescrollt, kann auch nichts nach unten
// rücken: Dann gilt die Seite als endlos.
function pageBelow(list) {
  let part = list.parentElement
  while (part && !part.scrollTop) part = part.parentElement
  if (!part) return Infinity
  const isPage = part === document.documentElement
  const height = isPage ? innerHeight : part.clientHeight
  return part.scrollHeight - part.scrollTop - height
}

// Unter einem Kasten steht für jedes Häkchen ein Name.
// Verschwindet einer, wird die Seite kürzer. Hat jemand sie
// ganz nach unten gescrollt, würde dann alles im Fenster
// nach unten rücken. Deshalb bleibt unter der Liste gerade
// so viel Platz frei, dass das nicht passiert. Geht die
// Seite unter dem Fenster weit genug weiter, bleibt keiner
// frei.
function holdPageEnd(list, change) {
  const { style } = list
  const room = '--dbf-selection-list-room'
  const height = () => list.getBoundingClientRect().height
  const below = pageBelow(list)
  const free = parseFloat(style.getPropertyValue(room)) || 0
  const before = height() + free
  // Während der Änderung ist mehr Platz frei als nötig. So
  // wird die Seite auch dabei nie kürzer.
  style.setProperty(room, `${before}px`)
  change()
  const needed = Math.max(0, before - height() - below)
  style.setProperty(room, `${needed}px`)
}

const shownChoices = (box) =>
  [...box.children].filter((choice) => choice.offsetHeight)
// Die Mitte der Zeile, in der ein Name beginnt
const lineMiddle = (choice) =>
  choice.offsetTop +
  parseFloat(getComputedStyle(choice).minBlockSize) / 2

// Ein Kasten endet mitten in einer Zeile. So sieht man auch
// ohne Scrollbalken, dass es weitergeht. Kommt nach dieser
// Zeile keine mehr, zeigt der Kasten sie ganz. Weil Browser
// auf ganze Pixel runden, ist ein Pixel mehr erlaubt.
// Passen keine drei ganzen Zeilen hinein, gibt es keinen
// Kasten, auch nicht beim Suchen.
const wholeLists = new WeakSet()
function cutLastChoice(box) {
  const height = '--dbf-selection-list-height'
  const { scrollTop } = box
  box.style.removeProperty(height)
  // Ohne Kasten fehlt die Grenze, und `shown` bleibt leer.
  const limit = parseFloat(getComputedStyle(box).maxBlockSize)
  const cuts = shownChoices(box).map(
    (choice) => box.clientTop + lineMiddle(choice),
  )
  const shown = cuts.filter((cut) => cut <= limit + 1)
  if (!box.closest('[data-searching]')) {
    if (shown.length < 4) wholeLists.add(box)
    else wholeLists.delete(box)
  }
  const isWhole =
    wholeLists.has(box) || shown.length === cuts.length
  if (shown.length)
    box.style.setProperty(
      height,
      isWhole ? 'none' : `${shown.at(-1)}px`,
    )
  // Beim Messen war der Kasten kurz höher. Wer bis zum Ende
  // gescrollt hat, sähe sonst die letzte Zeile nicht mehr.
  box.scrollTop = scrollTop
  if (boxPlaces.has(box)) showNeededRow(box)
}

// Gemessen wird sofort und dann immer, wenn sich das Fenster
// oder eine Zeile ändert: Eine Suche blendet Zeilen aus, die
// Schrift kommt manchmal spät, und manche Liste steht in
// einem Bereich, der erst später aufgeht.
const choiceSizes = new ResizeObserver((entries) => {
  const boxes = entries.map(
    ({ target }) => target.parentElement,
  )
  for (const box of new Set(boxes)) cutLastChoice(box)
})
for (const choice of document.querySelectorAll(
  `${BOXES} > .field-choice`,
))
  choiceSizes.observe(choice)
window.addEventListener('resize', () => {
  for (const box of document.querySelectorAll(BOXES))
    cutLastChoice(box)
})

// Sobald die Seite geladen ist, steht in einem Kasten der
// Radio Button im Bild, der ausgewählt ist, mit einer Zeile
// davor. Auch dann endet der Kasten mitten in einer Zeile.
function showChosenRadio(box) {
  const choices = shownChoices(box)
  const at = choices.findIndex((choice) =>
    choice.querySelector('[type="radio"]:checked'),
  )
  if (at < 1) return
  const { offsetTop, offsetHeight } = choices[at]
  const isShown = offsetTop + offsetHeight <= box.clientHeight
  const before = choices[at - 1].offsetTop
  const places = choices
    .slice(at + 1)
    .map((choice) => lineMiddle(choice) - box.clientHeight)
  box.scrollTop = isShown
    ? 0
    : (places.findLast((top) => top <= before) ??
      places[0] ??
      before)
}

// Bekommt etwas im Kasten mit der Tastatur den Fokus, steht
// seine Zeile möglichst in der Mitte. So sieht man die
// Zeilen davor und danach. Die Seite selbst scrollt dabei
// nicht.
//
// Die Zeile mit dem Fokus oder der ausgewählte Radio Button
// bleibt im Bild, wenn sich danach das Fenster ändert oder
// die Schrift spät kommt. Sobald aber jemand selbst scrollt,
// sucht oder etwas anklickt, gilt das nicht mehr. Deshalb
// merkt sich das Skript, wohin es gescrollt hat und wie hoch
// der Inhalt dabei war.
const boxPlaces = new WeakMap()
function showNeededRow(box) {
  const row = shownChoices(box).find((choice) =>
    choice.contains(document.activeElement),
  )
  if (row)
    box.scrollTop =
      row.offsetTop +
      (row.offsetHeight - box.clientHeight) / 2
  else showChosenRadio(box)
  boxPlaces.set(box, [box.scrollTop, box.scrollHeight])
}
// Ändern sich die Zeilen, scrollt auch der Browser im
// Kasten. Dann ist der Inhalt aber anders hoch als vorher.
document.addEventListener(
  'scroll',
  ({ target }) => {
    const [top, height] = boxPlaces.get(target) ?? []
    if (target.scrollTop === top) return
    if (target.scrollHeight === height)
      boxPlaces.delete(target)
  },
  true,
)

// Bewegen Pfeiltasten den Fokus zwischen Radio Buttons, gilt
// `:focus-visible` in Safari nicht. Deshalb merkt sich das
// Skript, ob zuletzt eine Taste kam oder ein Klick.
let lastUsedKeys = false
const noteKeys = ({ type }) => {
  lastUsedKeys = type === 'keydown'
}
for (const type of ['keydown', 'pointerdown'])
  document.addEventListener(type, noteKeys, true)

// Geht jemand in ein anderes Fenster und kommt zurück,
// meldet der Browser denselben Fokus noch einmal. Neu ist
// der Fokus dann nicht. Das Skript erkennt es so: Bei
// `focusout` war das Element mit dem Fokus noch
// `document.activeElement`.
let keptChoice = null
document.addEventListener('focusout', ({ target }) => {
  const isKept = target === document.activeElement
  keptChoice = isKept ? target : null
})
document.addEventListener('focusin', ({ target }) => {
  const box = target.closest?.(BOXES)
  if (!box || target === keptChoice) return
  if (lastUsedKeys || target.matches(':focus-visible'))
    showNeededRow(box)
})

// Ist der Rest zu, steht unter seinem Titel, was darin
// ausgewählt ist. Dort bleibt es, bis er aufgeht, auch wenn
// jemand das Häkchen wegnimmt.
function keepChoicesInView(rest) {
  for (const choice of rest.querySelectorAll('.field-choice'))
    choice.toggleAttribute('data-stays', isChoiceOn(choice))
}
// Das Ereignis `toggle` käme dafür zu spät: Manchmal wäre
// der Titel dann kurz ohne seine Zahl zu sehen.
new MutationObserver((changes) => {
  for (const { target } of changes) {
    if (!target.matches('.selection-list > details')) continue
    keepChoicesInView(target)
    countChoices(target.parentElement)
  }
}).observe(document, {
  subtree: true,
  attributeFilter: ['open'],
})

// Am Rand eines Kastens ist eine Zeile abgeschnitten. Klickt
// jemand sie an, rückt der Browser sie ganz ins Bild, und
// ein zweiter Klick auf dieselbe Stelle träfe eine andere
// Zeile. Deshalb gibt das Skript der angeklickten Zeile den
// Fokus selbst, ohne zu scrollen. Ältere Browser kennen
// `focusVisible` nicht: Dort würde der Kasten nach jedem
// Klick scrollen. Deshalb greift das Skript dort nicht ein.
let canFocusQuietly = false
document.createElement('input').focus({
  get focusVisible() {
    canFocusQuietly = true
    return false
  },
})
document.addEventListener('click', ({ target }) => {
  const choice = target.closest?.(
    '.selection-list .field-choice',
  )
  if (!choice) return
  // Nach einem Klick steht ein Kasten, wie jemand ihn
  // braucht. Auch manche Taste löst `click` aus, zählt hier
  // aber nicht.
  if (!lastUsedKeys) boxPlaces.delete(choice.parentElement)
  if (canFocusQuietly)
    choice
      .querySelector('input')
      .focus({ preventScroll: true, focusVisible: false })
})

// Zeigt die Liste so, wie Häkchen und Suche gerade sind.
// Ältere Browser können aus dem geschlossenen Rest nichts
// zeigen: Dort geht er auf, wenn darin etwas ausgewählt ist.
const showsPart = CSS.supports('selector(::details-content)')
function startSelectionList(list, isKept = false) {
  const rest = list.querySelector('details')
  if (!showsPart && rest?.querySelector(':checked'))
    rest.open = true
  if (rest) keepChoicesInView(rest)
  const choices = list.querySelector('.field-choices')
  // Hat der Browser die ganze Seite aufgehoben, steht ein
  // Kasten noch, wie ihn jemand verlassen hat.
  if (!isKept) boxPlaces.set(choices, [])
  list.querySelector('[role="status"]').textContent = ''
  showFoundChoices(list)
}

// Nach „Zurück“ setzt der Browser die Häkchen selbst wieder,
// mancher auch das Suchwort.
window.addEventListener('pageshow', ({ persisted }) => {
  for (const list of document.querySelectorAll(
    '.selection-list',
  ))
    startSelectionList(list, persisted)
})

// Löscht ein Button alle Eingaben, sind Suche und Auswahl
// erst nach diesem Ereignis leer. Ein Kasten zeigt danach
// wieder dieselben Zeilen wie beim Laden der Seite.
document.addEventListener('reset', ({ target }) =>
  setTimeout(() => {
    for (const list of target.querySelectorAll(
      '.selection-list',
    )) {
      list.querySelector('.field-choices').scrollTop = 0
      startSelectionList(list)
    }
  }),
)

document.addEventListener('input', ({ target }) => {
  const list = target.closest?.('.selection-list')
  if (!list) return
  const choices = list.querySelector('.field-choices')
  const isSearch = target.closest('.selection-list-search')
  if (isSearch) {
    boxPlaces.delete(choices)
    choices.scrollTop = 0
    showFoundChoices(list)
    sayFoundLater(list)
    return
  }
  // Steht oben oder im Bereich für Screenreader noch der
  // Radio Button von vorhin, stimmt das jetzt nicht mehr.
  const line = list.querySelector('.selection-list-count')
  const [number] = line.textContent.split(', ausgewählt ist')
  line.textContent = number
  list.querySelector('[role="status"]').textContent = ''
  holdPageEnd(list, () => countChoices(list))
})

// Die Eingabetaste im Suchfeld schickt nichts ab.
document.addEventListener('keydown', (event) => {
  const isSearch = event.target.closest?.(
    '.selection-list-search',
  )
  if (isSearch && event.key === 'Enter')
    event.preventDefault()
})
```

Prüfst du das Formular mit einem eigenen Skript, muss dieses Skript zuerst die Suche leeren und dann `showFoundChoices()` aufrufen.

Ohne JavaScript fehlen die Suche, die Zahl und die Namen unter der Liste. Alles andere funktioniert, auch der Titel für den Rest und der Kasten selbst.

## Barrierefreiheit

### Name, Rolle und Zustand

- Die ganze Liste ist ein `<fieldset>` mit der Frage als `<legend>`. Für Hilfetext, Fehlermeldung, Pflicht und `aria-invalid` gelten die [Regeln der Checkboxen](/komponenten/checkbox#name-beschreibung-und-zustand) und die [Regeln der Radio Buttons](/komponenten/radio-button#name-beschreibung-und-zustand).
- Die ersten Möglichkeiten bilden eine eigene Gruppe, und ihr Titel ist der Name der Gruppe. So hört man auch mit einem Screenreader, warum gerade diese Möglichkeiten vorn stehen.
- Auch die Suche steht im `<fieldset>`, vor den Möglichkeiten. Screenreader sagen dort zuerst die Frage an und dann „Sprache suchen“.
- Die Suche hat keinen `name`. Deshalb schickt das Formular das Suchwort nicht mit.
- „(freiwillig)“ steht nicht an der Suche, denn sie ist keine Frage, sondern nur eine Hilfe.
- Die sichtbare Zahl ändert sich mit jedem Buchstaben. Screenreader lesen sie aus einem versteckten Bereich mit `role="status"` vor, wenn jemand 1,5&nbsp;Sekunden lang nichts geschrieben hat. Sonst würden sie nach jedem Buchstaben eine neue vorlesen. Ein Suchfeld von GOV.UK wartet ähnlich lange, nämlich 1,4&nbsp;Sekunden (siehe [Quellen](#quellen)).
- Fünf Sekunden nach der Ansage ist der Bereich wieder leer. So steht die Zahl beim Weiterlesen nicht doppelt da.
- Wählt jemand etwas aus, sagt der Bereich nichts. Dass es ausgewählt ist, sagt schon die Checkbox oder der Radio Button selbst.
- Vor einem Kasten steht als erstes Element im Rahmen der Link „Kriterien überspringen“. Er ist nur zu sehen, wenn er den Fokus hat. Ohne diesen Link käme man mit der Tabulatortaste erst nach allen 24 Checkboxen weiter.
- Der Kasten trägt `tabindex="-1"`. In Firefox wäre er sonst ein eigener Halt für die Tabulatortaste, und zwar ohne Namen.
- Bekommt eine Möglichkeit im Kasten mit der Tastatur den Fokus, steht sie möglichst in der Mitte des Kastens. So sind auch die Zeilen davor und danach zu sehen. Ändert sich später das Fenster, bleibt die Möglichkeit im Bild, bis jemand selbst im Kasten scrollt, sucht oder etwas anklickt.
- Der Rest liegt in einem `<details>`. Screenreader erfahren vom Browser, ob es offen ist. Solange darin nichts ausgewählt ist, findet auch die Suche des Browsers (Strg+F), was darin liegt.
- Wie Screenreader die Zahl beim Suchen vorlesen, ist auf Geräten noch zu prüfen.

### Zielgröße

Jede Möglichkeit ist mindestens 44&#8239;px hoch und reicht fast über die ganze Breite des Rahmens (Erfolgskriterium 2.5.5). Zwischen zwei Möglichkeiten sind 8&#8239;px Abstand.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Möglichkeiten, Titel darüber und Namen darunter `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Möglichkeiten, Titel darüber und Namen darunter `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Möglichkeit unter dem Mauszeiger auf ihrer getönten Fläche | hell | 11,5&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Möglichkeit unter dem Mauszeiger auf ihrer getönten Fläche | dunkel | 11,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl und „Ausgewählt:“ `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl und „Ausgewählt:“ `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel für den Rest `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel für den Rest `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Schieber im Scrollbalken auf seiner getönten Spur | hell | 4,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 (AA) |
| Schieber im Scrollbalken auf seiner getönten Spur | dunkel | 5,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 (AA) |

Für Checkboxen, Radio Buttons und Suche gelten die [Kontraste der Checkboxen](/komponenten/checkbox#kontraste) und die [Kontraste des Text Fields](/komponenten/text-field#kontraste). Der Rahmen um die Liste ist blass, denn er ordnet nur.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.1 Blöcke umgehen, 2.4.3 Fokus-Reihenfolge, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung, 3.3.2 Beschriftungen oder Anweisungen, 3.3.3 Fehlerempfehlung, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Vorn stehen die Möglichkeiten, die am häufigsten gewählt werden. Welche das sind, zeigen frühere Antworten. Der Titel darüber sagt es: „Häufige Sprachen“.
- Hast du keine früheren Antworten, nimm die ersten acht nach dem Alphabet, und lass den Titel darüber weg.
- Ordne beide Teile nach dem Alphabet, wenn keine andere Reihenfolge üblich ist. Das gilt auch für einen Kasten.
- Jede Möglichkeit steht nur einmal in der Liste, entweder vorn oder im Rest.
- Prüfe, wer in deiner Liste fehlt. Zu den Sprachen gehört auch die Deutsche Gebärdensprache.
- Schreib die Möglichkeiten aus, und gib der Suche die anderen Namen dafür: „Deutsche Gebärdensprache“ steht in der Liste, und auch „DGS“ findet sie.
- Die Beschriftung der Suche besteht aus dem Wort für eine Möglichkeit und „suchen“: „Sprache suchen“, „Land suchen“.
- Außer den beiden Titeln gibt es in der Liste keine Zwischenüberschriften. Einzelne Möglichkeiten bekommen keinen Hilfetext. Beides würde die Liste noch länger machen.
- Die Fehlermeldung sagt, was zu tun ist: „Wähle mindestens eine Sprache aus.“

## So und nicht so

| So | Nicht so |
| --- | --- |
| Eine Suche über 29 Sprachen | 29 Checkboxen untereinander, ohne Suche |
| Ein Kasten, der mitten in einer Zeile endet | Ein Kasten, der genau nach einer Zeile endet: Er sieht aus wie die ganze Liste. |
| „Sprache suchen“ als Beschriftung über dem Feld | Ein blasses „Suchen“ im Feld: Beim Schreiben verschwindet das Wort. |
| „Deutsche Gebärdensprache“ in der Liste der Sprachen | Eine Liste, in der nur gesprochene Sprachen stehen |
| Radio Buttons für vier Möglichkeiten | Eine Suche über vier Möglichkeiten |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Für Frage, Möglichkeiten, Hilfetext und Fehlermeldung nimmst du die [CSS-Klassen der Checkboxen](/komponenten/checkbox#schnittstelle-css-klassen) oder die [CSS-Klassen der Radio Buttons](/komponenten/radio-button#schnittstelle-css-klassen).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.selection-list` | Der Rahmen in einem `.field-group`, unter Frage, Hilfetext und Fehlermeldung |
| `.selection-list-search` | Zusätzlich auf dem `.field` mit der Suche. Ohne JavaScript und auf Papier fehlt es. |
| `.selection-list-count` | Auf dem `<p>` mit den Zahlen, die das Skript nachführt. Ohne JavaScript und auf Papier fehlt auch diese Zeile. |
| `data-words` | An `.selection-list-count`: der längste Text, der dort stehen kann. Für ihn bleibt immer Platz. Das Skript setzt es. |
| `.selection-list-title` | Der Titel der ersten Möglichkeiten, etwa „Häufige Sprachen“. Ihre `.field-choices` trägt `role="group"` und verweist mit `aria-labelledby` auf ihn. |
| `.disclosure` | Auf dem `<details>` um den Rest |
| `.selection-list-scrolling` | Zusätzlich auf `.selection-list`: Alle Möglichkeiten stehen in einem Kasten, der scrollt. Er ist eine einzige `.field-choices` mit `tabindex="-1"`. |
| `.selection-list-skip` | Vor einem Kasten: der Link, der hinter die Liste führt, zum leeren `<p>` an ihrem Ende. Er ist nur mit dem Fokus zu sehen. |
| `.selection-list-chosen` | Unter den Möglichkeiten: ein `<p>` mit „Schon ausgewählt:“ und eine Liste mit Namen. Bei Checkboxen steht dort beim Suchen, was ausgewählt ist und nicht passt. Unter einem Kasten heißt es „Ausgewählt:“, und dort steht immer alles, auch ein Radio Button. Solange kein Name da ist, ist nichts davon zu sehen. |
| `.selection-list-chosen-names` | Die leere `<ul role="list">` darin. Das Skript schreibt die Namen hinein. |
| `--dbf-selection-list-height` | Die Höhe, bei der ein Kasten mitten in einer Zeile endet. Das Skript misst sie und setzt sie auf den Kasten. Mit `none` ist die ganze Liste zu sehen. |
| `--dbf-selection-list-room` | Der Platz, der am Ende der Seite unter der Liste frei bleibt, wenn unter einem Kasten ein Name verschwindet. Das Skript setzt den Wert auf `.selection-list`. Auf Papier bleibt nichts frei. |
| `role="status"` | An einem leeren `<p class="visually-hidden">` am Ende: Daraus lesen Screenreader die Zahl vor. |
| `data-one`, `data-many` | An `.selection-list`: das Wort für eine Möglichkeit und für mehrere, etwa „Sprache“ und „Sprachen“ |
| `data-synonyms` | An einem `.field-choice`: weitere Namen für die Suche, durch Leerzeichen getrennt |
| `data-stays` | An einem `.field-choice` im Rest: Es ist auch zu sehen, wenn der Rest geschlossen ist. Das Skript setzt es. |
| `data-searching` | An `.selection-list`, solange jemand sucht: Beide Titel fehlen. Das Skript setzt es. |
| `data-does-not-fit` | An einem `.field-choice`, das nicht zum Suchwort passt: Am Bildschirm fehlt es, auf Papier nicht. Das Skript setzt es. |

```html
<fieldset class="field-group" aria-describedby="sprachen-hint">
  <legend class="field-legend">Welche Sprachen kannst du?</legend>
  <p class="field-hint" id="sprachen-hint">
    Wähle alle Sprachen aus, die du kannst.
  </p>
  <div class="selection-list"
    data-one="Sprache" data-many="Sprachen">
    <div class="field selection-list-search">
      <label class="field-label" for="sprachen-suche">
        Sprache suchen
      </label>
      <input class="field-input" id="sprachen-suche"
        autocomplete="off" spellcheck="false">
    </div>
    <p class="selection-list-count">
      29 Sprachen, nichts ausgewählt
    </p>
    <p class="selection-list-title" id="sprachen-vorn">
      Häufige Sprachen
    </p>
    <div class="field-choices" role="group"
      aria-labelledby="sprachen-vorn">
      <label class="field-choice">
        <input class="field-checkbox" type="checkbox"
          name="sprachen" value="ar" aria-invalid="false">
        Arabisch
      </label>
      …
    </div>
    <details class="disclosure">
      <summary class="disclosure-title">
        21 weitere Sprachen
      </summary>
      <div class="field-choices">
        …
        <label class="field-choice" data-synonyms="Gälisch">
          <input class="field-checkbox" type="checkbox"
            name="sprachen" value="ga" aria-invalid="false">
          Irisch
        </label>
        …
      </div>
    </details>
    <div class="selection-list-chosen">
      <p>Schon ausgewählt:</p>
      <ul class="selection-list-chosen-names" role="list"></ul>
    </div>
    <p class="visually-hidden" role="status"></p>
  </div>
</fieldset>
```

### HTML mit einem Kasten zum Scrollen

Mit einem Kasten sieht der Rahmen so aus. Frage und Hilfetext stehen darüber wie im ersten Beispiel:

```html
<div class="selection-list selection-list-scrolling"
  data-one="Kriterium" data-many="Kriterien">
  <a class="selection-list-skip" href="#kriterien-ende">
    Kriterien überspringen
  </a>
  <div class="field selection-list-search">
    <label class="field-label" for="kriterien-suche">
      Kriterium suchen
    </label>
    <input class="field-input" id="kriterien-suche"
      autocomplete="off" spellcheck="false">
  </div>
  <p class="selection-list-count">
    24 Kriterien, nichts ausgewählt
  </p>
  <div class="field-choices" tabindex="-1">
    <label class="field-choice">
      <input class="field-checkbox" type="checkbox"
        name="kriterien" value="1.2.4" aria-invalid="false">
      1.2.4 Untertitel (Live)
    </label>
    …
  </div>
  <div class="selection-list-chosen">
    <p>Ausgewählt:</p>
    <ul class="selection-list-chosen-names" role="list"></ul>
  </div>
  <p class="visually-hidden" id="kriterien-ende"
    role="status"></p>
</div>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfSelectionList`

```vue-html
<DbfSelectionList
  v-model="languages"
  legend="Welche Sprachen kannst du?"
  hint="Wähle alle Sprachen aus, die du kannst."
  :nouns="{ one: 'Sprache', many: 'Sprachen' }"
  :options="allLanguages"
  :error="errors.languages" />

<DbfSelectionList
  v-model="talkLanguage"
  legend="In welcher Sprache hältst du deinen Vortrag?"
  hint="Wähle eine aus."
  :nouns="{ one: 'Sprache', many: 'Sprachen' }"
  :options="allLanguages"
  single />

<DbfSelectionList
  v-model="criteria"
  legend="Welche Kriterien der Stufe AA prüfst du?"
  hint="Wähle alle Kriterien aus, die du prüfst."
  :nouns="{ one: 'Kriterium', many: 'Kriterien' }"
  :options="criteriaOfLevelAA"
  scrolls />
```

```ts
const allLanguages: DbfSelectionOption[] = [
  { value: 'ar', label: 'Arabisch' },
  // … die ersten acht, dann alle anderen
  { value: 'ga', label: 'Irisch', synonyms: ['Gälisch'] },
  // …
]
```

```ts
interface DbfSelectionOption {
  value: string
  label: string
  synonyms?: string[]
}

interface DbfNouns {
  one: string
  many: string
}

const {
  legend,
  options,
  nouns,
  first = 8,
  firstTitle,
  scrolls = false,
  single = false,
  hint,
  error,
  optional = false,
  asPageTitle = false,
  name,
} = defineProps<{
  legend: string
  options: DbfSelectionOption[]
  nouns: DbfNouns
  first?: number
  firstTitle?: string
  scrolls?: boolean
  single?: boolean
  hint?: string
  error?: string
  optional?: boolean
  asPageTitle?: boolean
  name?: string
}>()

const value = defineModel<string[] | string>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `options` | Prop | `DbfSelectionOption[]` | – | Pflicht. Alle Möglichkeiten in der Reihenfolge der Liste. In `synonyms` stehen weitere Namen für die Suche. |
| `nouns` | Prop | `DbfNouns` | – | Pflicht. Das Wort für eine Möglichkeit und für mehrere. Daraus entstehen „Sprache suchen“, „29 Sprachen“, „Häufige Sprachen“, „21 weitere Sprachen“ und „Sprachen überspringen“. |
| `first` | Prop | `number` | `8` | Wie viele Möglichkeiten vorn stehen. Alle weiteren liegen im Rest. |
| `firstTitle` | Prop | `string` | „Häufige“ und `nouns.many` | Der Titel der ersten Möglichkeiten. Mit einem leeren Text fehlt er. |
| `scrolls` | Prop | `boolean` | `false` | Alle Möglichkeiten stehen in einem Kasten, der scrollt. `first` und `firstTitle` bewirken dann nichts. |
| `single` | Prop | `boolean` | `false` | Nur eine Antwort: Radio Buttons statt Checkboxen |
| `name` | Prop | `string` | – | Der gemeinsame `name` aller Möglichkeiten, unter dem das Formular die Antwort abschickt. Ohne ihn nimmt die Komponente einen aus `useId()`. |
| `v-model` | Model | `string[] \| string` | – | Die Werte der ausgewählten Möglichkeiten, mit `single` ein einzelner Wert |

`legend`, `hint`, `error`, `optional` und `asPageTitle` sind wie bei [`DbfCheckboxGroup`](/komponenten/checkbox#schnittstelle-vue-und-nuxt) und [`DbfRadioGroup`](/komponenten/radio-button#schnittstelle-vue-und-nuxt).

Gibst du der Liste eine `id`, bekommt ihre erste Möglichkeit diese `id`: Auf sie verlinkt die Error Summary. Der Server liefert die Liste schon mit der Auswahl aus. Erscheint eine Fehlermeldung, leert die Komponente die Suche selbst.

## Schnittstelle: Jetpack Compose

```kotlin
data class DbfSelectionOption<T>(
    val value: T,
    val label: String,
    val synonyms: List<String> = emptyList(),
)

@Composable
fun <T> DbfSelectionList(
    selected: Set<T>,
    onSelect: (Set<T>) -> Unit,
    options: List<DbfSelectionOption<T>>,
    legend: String,
    searchLabel: String,
    count: @Composable (Int) -> String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    error: String? = null,
    optional: Boolean = false,
    single: Boolean = false,
)
```

```kotlin
DbfSelectionList(
    selected = model.languages,
    onSelect = { model.languages = it },
    options = allLanguages,
    legend = "Welche Sprachen kannst du?",
    searchLabel = "Sprache suchen",
    count = { pluralStringResource(R.plurals.languages, it, it) },
    hint = "Wähle alle Sprachen aus, die du kannst.",
    error = model.languagesError,
)
```

- In einer App bekommt die Liste einen eigenen Bildschirm, denn im Formular wäre sie höher als ein Smartphone. Im Formular steht nur ein Feld, das aussieht wie ein [Dropdown in Jetpack Compose](/komponenten/dropdown#schnittstelle-jetpack-compose). Es nennt alles, was ausgewählt ist, oder sagt „Bitte wählen“.
- Ein Fingertipp auf das Feld öffnet den Bildschirm. Oben stehen „Zurück“, die Frage und die Suche. Darunter steht wie im Web, wie viele Möglichkeiten es gibt und wie viele ausgewählt sind, beim Suchen nur, wie viele passen. Alle Möglichkeiten folgen in einer einzigen `LazyColumn`, ohne die beiden Titel, denn die Liste hat den ganzen Bildschirm für sich. Aus demselben Grund gibt es keinen Kasten.
- Beim Suchen bleibt nur stehen, was zum Suchwort passt. Darunter steht, was sonst noch ausgewählt ist, jeder Name in einer eigenen Zeile.
- Jede Möglichkeit ist eine Zeile wie bei [Checkboxen in Jetpack Compose](/komponenten/checkbox#schnittstelle-jetpack-compose), mit `single` wie bei [Radio Buttons in Jetpack Compose](/komponenten/radio-button#schnittstelle-jetpack-compose), mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`).
- Eine Auswahl gilt sofort. „Zurück“ führt zum Formular, und die Auswahl bleibt. Auch mit `single` bleibt der Bildschirm offen, bis jemand zurückgeht. So kann man seine Wahl noch einmal prüfen.
- Für TalkBack hat die Zahl der gefundenen Möglichkeiten `liveRegion = LiveRegionMode.Polite`. Wie TalkBack sie beim Schreiben vorliest, ist auf einem Gerät noch zu prüfen.

## Schnittstelle: SwiftUI

```swift
DbfSelectionList(
    "Welche Sprachen kannst du?",
    selection: $model.languages,
    options: allLanguages,
    searchLabel: "Sprache suchen",
    count: { $0 == 1 ? "1 Sprache" : "\($0) Sprachen" },
    hint: "Wähle alle Sprachen aus, die du kannst.",
    error: model.languagesError
)
```

```swift
public struct DbfSelectionList<Value: Hashable>: View {
    public struct Option {
        public init(
            _ value: Value,
            _ label: LocalizedStringKey,
            synonyms: [String] = []
        )
    }

    public init(
        _ legend: LocalizedStringKey,
        selection: Binding<Set<Value>>,
        options: [Option],
        searchLabel: LocalizedStringKey,
        count: @escaping (Int) -> LocalizedStringKey,
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false
    )

    public init(
        _ legend: LocalizedStringKey,
        selection: Binding<Value?>,
        options: [Option],
        searchLabel: LocalizedStringKey,
        count: @escaping (Int) -> LocalizedStringKey,
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false
    )
}
```

- Auch auf iPhone und iPad bekommt die Liste einen eigenen Bildschirm. Im Formular steht eine Zeile mit allem, was ausgewählt ist, oder mit „Bitte wählen“. Sie ist ein `NavigationLink`. Auch Apple empfiehlt für viele Möglichkeiten eine eigene Ansicht.
- Auf diesem Bildschirm stehen die Möglichkeiten in einer `List` mit `.searchable`. Ausgewählte Zeilen zeigen ein Häkchen, wie bei [Checkboxen in SwiftUI](/komponenten/checkbox#schnittstelle-swiftui). Eine Auswahl gilt wie auf Android sofort. Auch hier bleibt der Bildschirm offen, bis jemand zurückgeht.
- Die Zahlen und was beim Suchen sonst noch ausgewählt ist, stehen dort wie auf Android.
- Mit `Set<Value>` kann man mehrere Möglichkeiten auswählen, mit `Value?` nur eine.
- VoiceOver sagt die Zahl der gefundenen Möglichkeiten nach einer Pause an, mit `AccessibilityNotification.Announcement` (ab iOS&nbsp;17) und niedriger Priorität. Wie das klingt, ist auf einem Gerät noch zu prüfen.
- Jede Zeile ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.

## Verwendete Design-Tokens

Die Selection List nimmt die [Design-Tokens der Checkbox](/komponenten/checkbox#verwendete-design-tokens), die [Design-Tokens des Radio Buttons](/komponenten/radio-button#verwendete-design-tokens) und die [Design-Tokens des Text Fields](/komponenten/text-field#verwendete-design-tokens). Dazu kommen:

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-border`, `--dbf-border-hairline` | Farbe und Breite des Rahmens |
| `--dbf-text-measure-setting` | Größte Breite des Rahmens |
| `--dbf-text-measure-reading` | Größte Breite auf Papier |
| `--dbf-container-tight` | Geringste Breite einer Spalte auf Papier |
| `--dbf-color-role-text-muted` | Die Zahl und die Worte über den ausgewählten Namen |
| `--dbf-tint-hover` | Anteil der Textfarbe, 0,08, in der Fläche unter dem Mauszeiger und in der Spur des Scrollbalkens |
| `--dbf-color-role-border-control` | Der Schieber im Scrollbalken |
| `--dbf-target-web` | Höhe einer Zeile, aus der die Höhe des Kastens entsteht, und kürzeste Länge des Schiebers |
| `--dbf-container-narrow`, `--dbf-container-low` | Kleinste Breite und Höhe eines Fensters, in dem es einen Kasten gibt |
| `icon-expand`, `icon-collapse` | Die Symbole am Titel für den Rest |

## Verwandte Komponenten

- [Checkbox](/komponenten/checkbox) – für mehrere Antworten aus bis zu etwa 15 Möglichkeiten
- [Radio Button](/komponenten/radio-button){lang=en} – für eine Antwort aus bis zu sechs Möglichkeiten
- [Dropdown](/komponenten/dropdown) – für eine Antwort aus 7 bis etwa 15 Möglichkeiten
- [Text Field](/komponenten/text-field){lang=en} – für Antworten, die man auswendig weiß
- [Disclosure](/komponenten/disclosure){lang=en} – der Titel, der den Rest öffnet
- [Data Table](/komponenten/data-table){lang=en} – zum Auswählen von Einträgen, die mehrere Angaben haben
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Sellick (2019): [Accessibility lessons: dealing with a large amount of form inputs](https://accessibility.blog.gov.uk/2019/04/08/accessibility-lessons-dealing-with-a-large-amount-of-form-inputs/){lang=en}. <span lang="en">Accessibility in government</span> – eine Suche über hunderten Checkboxen, bei der stehen bleibt, was ausgewählt ist.
- GOV.UK (2026): [Status announcements of the accessible autocomplete](https://github.com/alphagov/accessible-autocomplete/blob/main/src/status.js){lang=en}. <span lang="en">GitHub</span> – Programmcode eines Suchfelds, das die Zahl der Treffer erst nach 1,4&nbsp;Sekunden ansagt.
- Holst (2014): [Avoid Inline Scroll Areas (26% Get it Wrong)](https://baymard.com/blog/inline-scroll-areas){lang=en}. <span lang="en">Baymard Institute</span> – fünf Schwierigkeiten mit Kästen zum Scrollen.
- Flaherty (2016): [The Illusion of Completeness: What It Is and How to Avoid It](https://www.nngroup.com/articles/illusion-of-completeness/){lang=en}. <span lang="en">Nielsen Norman Group</span> – was nur zum Teil zu sehen ist, lädt zum Scrollen ein, dort bei ganzen Seiten.
- GOV.UK (2026): [Option select](https://github.com/alphagov/govuk_publishing_components/blob/main/app/assets/javascripts/govuk_publishing_components/components/option-select.js){lang=en}. <span lang="en">GitHub</span> – Programmcode eines Kastens mit Checkboxen, der die letzte Zeile in der Mitte abschneidet.
- Olah (2024): [B2B Electronics: Always Allow Users to Search Long Lists of Filter Options](https://baymard.com/blog/allow-search-for-long-filter-options-lists){lang=en}. <span lang="en">Baymard Institute</span> – eine Suche bei viel mehr als 15 bis 20 Möglichkeiten.
- Kaley (2020): [Listboxes vs. Dropdown Lists](https://www.nngroup.com/articles/listbox-dropdown/){lang=en}. <span lang="en">Nielsen Norman Group</span> – Listen mit Checkboxen zeigen, dass man mehrere Möglichkeiten wählen kann. In einem Kasten sieht man vielleicht nicht alles, was ausgewählt ist, deshalb steht es besser auch außerhalb.
- Microsoft (2026): [List Boxes](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-list-boxes){lang=en} – Reihenfolge der Möglichkeiten in langen Listen. Microsoft rät davon ab, Zeilen abzuschneiden. Wir tun es trotzdem, weil Smartphones den Scrollbalken verstecken.
- Apple (2026): [navigationLink](https://developer.apple.com/documentation/swiftui/pickerstyle/navigationlink){lang=en} und [searchable(text:<wbr>placement:<wbr>prompt:)](https://developer.apple.com/documentation/swiftui/view/searchable(text:placement:prompt:)-18a8f){lang=en}. <span lang="en">SwiftUI</span>.
