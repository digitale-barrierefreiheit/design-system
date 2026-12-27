---
title: Toolbar
description: Eine Leiste mit mehreren Buttons, die alle auf denselben Inhalt wirken – was hineingehört, wie sie aussieht und wie man sie bedient.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import ToolbarExample from '../.vitepress/theme/components/ToolbarExample.vue'
</script>

# Toolbar

<p class="lead">Eine Toolbar ist eine Leiste mit mehreren Buttons, die alle auf denselben Inhalt wirken. Sie liegt direkt über diesem Inhalt, zum Beispiel über dem Text in einem Texteditor.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div><p class="field-label demo-toolbar-label">Rezept</p><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input demo-toolbar-field"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div></div></div><figcaption class="example-caption">Die Toolbar eines Texteditors. „Fett“ ist eingeschaltet, „Wiederholen“ gerade nicht verfügbar.</figcaption></figure>

## Wann verwenden

Nimm eine Toolbar, wenn mindestens drei Buttons auf denselben Inhalt wirken und man sie dort immer wieder braucht. Beispiele sind:

- ein Text, den jemand gestaltet
- eine geöffnete Nachricht, die jemand beantwortet, weiterleitet oder löscht
- Dateien in einer Tabelle, die jemand auswählt und dann herunterlädt, verschiebt oder löscht (siehe [Aktionen in einer Toolbar](/komponenten/data-table#aktionen-in-einer-toolbar))

## Wann nicht verwenden

- Ein oder zwei Buttons brauchen keine Toolbar. Stell solche Buttons einfach neben den Inhalt oder darunter.
- Am Ende eines Formulars oder Dialogs stehen die [Buttons](/komponenten/button) nebeneinander, ohne Toolbar.
- Zu anderen Seiten führt eine [Navigation](/komponenten/navigation).
- Filter für eine Tabelle gehören nicht in eine Toolbar. Die [Data Table](/komponenten/data-table) hat dafür einen eigenen Bereich.
- Die Einträge einer Liste, etwa alle Nachrichten, bekommen keine eigenen Toolbars. Sonst drückt man die Tabulatortaste bei jedem Eintrag so oft, wie er Buttons hat. Zeig die Toolbar erst, wenn jemand einen Eintrag öffnet.
- Aktionen für eine ganze Seite einer App gehören in die Leisten, die Android und iOS dafür mitbringen.
- Für ein großes Programm mit mehr als etwa zehn Buttons gibt es das [Ribbon](/komponenten/ribbon). Es hat mehrere Toolbars. Mit Tabs wählt man, welche davon man sieht.

## Anatomie

<figure class="example"><div class="example-stage" inert><div><div class="toolbar" role="group" aria-label="Beispiel: Aktionen für die Nachricht"><div class="toolbar-group"><button type="button" class="button-secondary">Antworten</button><button type="button" class="button-secondary">Weiterleiten</button></div><div class="toolbar-group"><button type="button" class="button-secondary">Archivieren</button></div><div class="toolbar-group"><button type="button" class="button-secondary">Löschen</button></div></div><div class="demo-toolbar-content"><p class="demo-toolbar-heading">Wer bringt Kuchen mit?</p><p class="demo-toolbar-details">Jonas, 7.&nbsp;Juni 2027</p><p>Hallo zusammen, für das Sommerfest suchen wir noch drei Menschen, die einen Kuchen backen.</p></div></div></div><figcaption class="example-caption">Eine Toolbar mit drei Gruppen über einer geöffneten Nachricht</figcaption></figure>

1. Fläche (<span lang="en">container</span>): ruhig getönt und so breit wie der Inhalt, auf den die Buttons wirken
2. Gruppe (<span lang="en">group</span>): Buttons, die zusammengehören. Allein der größere Abstand trennt die Gruppen.
3. Button (<span lang="en">control</span>): löst eine Aktion aus oder bleibt eingeschaltet
4. Name (<span lang="en">label</span>): sagt, was die Buttons tun oder worauf sie wirken, etwa „Text gestalten“. Man sieht ihn nicht, aber Screenreader können ihn vorlesen.

Zwischen den Gruppen stehen keine Linien. Rutscht eine Gruppe in die nächste Zeile, stünde eine Linie dort am Rand und würde nichts mehr trennen.

## Varianten

### Was hineingehört

| Bedienelement | Wofür | Beispiel |
| --- | --- | --- |
| [Nebenbutton](/komponenten/button#varianten) | eine Aktion | „Antworten“, „Verlinken“ |
| [Toggle Button](/komponenten/toggle-button){lang=en} | etwas, das eingeschaltet bleibt | „Fett“, „Liste“ |
| [Segmented Button](/komponenten/segmented-button){lang=en} | eine von zwei bis vier Möglichkeiten | „Tag“, „Woche“, „Monat“ |
| Button eines [Popovers](/komponenten/popover) | wenige Einstellungen | „Ansicht einstellen“ |

- In einer Gruppe stehen entweder Nebenbuttons oder Toggle Buttons, nie beides. Nebenbuttons sind nur an einem Ende abgerundet und lösen eine Aktion aus. Toggle Buttons sind an beiden Enden abgerundet und bleiben eingeschaltet, bis man sie ausschaltet.
- Ein [Button ohne Richtung](/komponenten/button#richtung) ist an beiden Enden rund wie ein Toggle Button. In einer Toolbar steht ein Button ohne Richtung deshalb nie.
- Der Button eines Popovers hat gerade Ecken und steht bei den Nebenbuttons. Ein offenes Popover verdeckt den Anfang des Inhalts. Soll man beim Einstellen sehen, was sich ändert, stehen die Einstellungen direkt in der Toolbar, als Toggle Buttons oder als Segmented Button.
- Der Hauptbutton steht nicht in der Toolbar. „Speichern“ oder „Senden“ steht unter dem Inhalt. Dort ist man, wenn man fertig ist.
- Auch leise Buttons, Links, Dropdowns und Text Fields gehören nicht in eine Toolbar. Leise Buttons gehen zwischen den anderen unter, und ein Link führt vom Inhalt weg. Ein Dropdown und ein Text Field brauchen eine sichtbare Beschriftung.

Eine Toolbar hat höchstens einen Segmented Button. Er ist immer die letzte Gruppe. Passt er nicht mehr neben die anderen Gruppen, bekommt er eine eigene Zeile. Steht in jedem Segment nur ein Wort mit höchstens fünf Buchstaben und kein Symbol, gib dem Segmented Button die Zusatzklasse `.segmented-button-short-words`. Dann bleiben zwei oder drei Segmente auch auf den meisten Smartphones nebeneinander (siehe [Kurze Wörter in Segmenten](/komponenten/segmented-button#kurze-wörter)).

<figure class="example"><div class="example-stage" inert><div><div class="toolbar" role="group" aria-label="Beispiel: Kalender"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Vorige Woche</button><button type="button" class="button-secondary">Nächste Woche</button></div><div class="toolbar-group"><button type="button" class="button-secondary">Heute</button></div><fieldset class="segmented-button segmented-button-without-check-mark segmented-button-short-words" role="radiogroup"><legend class="visually-hidden">Zeitraum</legend><label class="segment"><input class="segment-control" type="radio" name="toolbar-zeitraum">Tag</label><label class="segment"><input class="segment-control" type="radio" name="toolbar-zeitraum" checked>Woche</label><label class="segment"><input class="segment-control" type="radio" name="toolbar-zeitraum">Monat</label></fieldset></div><div class="demo-toolbar-content"><p class="demo-toolbar-heading">4. bis 10.&nbsp;Januar 2027</p><p><strong>Dienstag, 5.&nbsp;Januar, 18&nbsp;Uhr</strong><br>Chorprobe</p><p><strong>Samstag, 9.&nbsp;Januar, 14&nbsp;Uhr</strong><br>Geburtstag von Samira</p></div></div></div><figcaption class="example-caption">Die Toolbar eines Kalenders. Mit dem Segmented Button wählt man, welchen Zeitraum der Kalender zeigt.</figcaption></figure>

### Drei Formen der Toolbar

Normalerweise stehen die Buttons einzeln auf einer ruhigen Fläche. Du kannst stattdessen eine von zwei anderen Formen wählen. In Blöcken stoßen die Buttons einer Gruppe aneinander. In einem Rahmen haben die Buttons keine eigenen Linien, wie in vielen Texteditoren.

<figure class="example"><div class="example-stage" inert><div class="demo-columns demo-columns-below"><div class="demo-column stack"><p class="example-side-title">Einzelne Buttons</p><div><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, mit einzelnen Buttons"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div></div></div><div class="demo-column stack"><p class="example-side-title">In Blöcken</p><div><div class="toolbar toolbar-in-blocks" role="group" aria-label="Beispiel: Text gestalten, in Blöcken"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div></div></div><div class="demo-column stack"><p class="example-side-title">In einem Rahmen</p><div><div class="toolbar toolbar-in-frame" role="group" aria-label="Beispiel: Text gestalten, in einem Rahmen"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div></div></div></div></div><figcaption class="example-caption">Dieselben Buttons in allen drei Formen. „Fett“ ist eingeschaltet, „Wiederholen“ nicht verfügbar.</figcaption></figure>

So entscheidest du dich:

| Form | Gut, wenn | Schwäche |
| --- | --- | --- |
| Einzelne Buttons | die Buttons aussehen sollen wie überall sonst | Viele Rahmen wirken unruhiger, und in eine Zeile passen die wenigsten Buttons. |
| In Blöcken | man mehrere Gruppen auf einen Blick unterscheiden soll | Alle Ecken sind gerade. An der Form sieht man nicht, welche Buttons eingeschaltet bleiben. |
| In einem Rahmen | die Toolbar direkt über einem Feld steht und viele sie so aus einem Textprogramm kennen | Ohne eigenen Rahmen erkennt man Buttons nicht so leicht. |

- In einer Toolbar haben alle Gruppen dieselbe Form.
- Toolbars für dieselbe Aufgabe sehen auf einer Website gleich aus, zum Beispiel alle Texteditoren.
- Ein Segmented Button behält in jeder Form seine runden Enden. Daran erkennt man, dass seine Segmente zusammengehören.

### Wörter oder Symbole

Du entscheidest auch, was die Buttons zeigen. In einer Toolbar ist das bei allen Buttons gleich. Nur bei Symbolen ohne Wort gibt es Ausnahmen (siehe [Nur Symbole](#nur-symbole)).

| Auf den Buttons | Gut, wenn | Schwäche | Beispiel |
| --- | --- | --- | --- |
| Symbole und Wörter | viele nur ab und zu mit der Toolbar arbeiten | Die Toolbar braucht am meisten Platz. | Dateien in einer Tabelle |
| Nur Wörter | es nicht für jeden Button ein passendes Symbol in der [Liste aller Symbole](/marke/symbole#alle-symbole) gibt | Die Toolbar ist viel breiter als mit Symbolen allein. | eine Nachricht |
| Nur Symbole | dieselben Menschen oft mit der Toolbar arbeiten und die Symbole aus anderen Programmen kennen | Wer ein Symbol nicht kennt, muss seinen Namen erst suchen. | ein Texteditor in einer Redaktion |

In einem Versuch arbeiteten Menschen mit einem Programm, das sie nicht kannten. Zeigten die Buttons nur Symbole, waren die Menschen am Anfang deutlich langsamer und brauchten öfter Hilfe. Beim zweiten Mal holten sie auf. Am einfachsten fanden sie Symbole mit Wörtern (Wiedenbeck 1999).

<figure class="example"><div class="example-stage" inert><div><div class="toolbar" role="group" aria-label="Beispiel: Dokument"><div class="toolbar-group"><button type="button" class="button-secondary button-backward"><span class="icon icon-back" aria-hidden="true"></span>Vorige Seite</button><button type="button" class="button-secondary">Nächste Seite<span class="icon icon-forward" aria-hidden="true"></span></button></div><div class="toolbar-group"><button type="button" class="button-secondary"><span class="icon icon-search" aria-hidden="true"></span>Suchen</button></div><div class="toolbar-group"><button type="button" class="button-secondary"><span class="icon icon-print" aria-hidden="true"></span>Drucken</button><button type="button" class="button-secondary"><span class="icon icon-download" aria-hidden="true"></span>Herunterladen</button></div></div><div class="demo-toolbar-content"><p class="demo-toolbar-heading">Satzung</p><p class="demo-toolbar-details">Seite 3 von 12</p></div></div></div><figcaption class="example-caption">Symbole und Wörter über einer Satzung. In sehr schmalen Fenstern fehlen die Symbole.</figcaption></figure>

Zeigen die Buttons nur Wörter, lässt du das Häkchen bei Toggle Buttons und Segmented Buttons am besten weg, und zwar auf der ganzen Seite. Dann bleibt die Toolbar ruhig, und die Wörter verrutschen beim Schalten nicht. Wer auf dem Gerät mehr Kontrast eingestellt hat, sieht das Häkchen trotzdem. Neben einem Symbol steht nie ein Häkchen.

### Nur Symbole

<figure class="example"><div class="example-stage" inert><div><p class="field-label demo-toolbar-label">Rezept</p><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, nur mit Symbolen"><div class="toolbar-group"><button type="button" class="button-secondary button-icon-only button-backward"><span class="icon icon-undo" aria-hidden="true"></span><span class="visually-hidden">Rückgängig</span></button><button type="button" class="button-secondary button-icon-only" aria-disabled="true"><span class="icon icon-redo" aria-hidden="true"></span><span class="visually-hidden">Wiederholen</span></button></div><div class="toolbar-group"><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-heading" aria-hidden="true"></span><span class="visually-hidden">Überschrift</span></label><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked><span class="icon icon-bold" aria-hidden="true"></span><span class="visually-hidden">Fett</span></label></div><div class="toolbar-group"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-link" aria-hidden="true"></span><span class="visually-hidden">Verlinken</span></button></div><div class="toolbar-group"><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-list" aria-hidden="true"></span><span class="visually-hidden">Liste</span></label><label class="toggle-button demo-pointer"><input class="toggle-button-control" type="checkbox"><span class="icon icon-list-numbered" aria-hidden="true"></span><span class="visually-hidden">Nummerierung</span><span class="demo-tooltip-sign" aria-hidden="true">Nummerierung</span><svg class="demo-cursor" viewBox="0 0 15 21" aria-hidden="true"><path d="M1.5 1.5v15.2l3.6-3.2 2.5 5.6 2.6-1.1-2.5-5.6h5z"/></svg></label></div></div><div class="field-input demo-toolbar-field"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div></div></div><figcaption class="example-caption">Der Zeiger ruht auf einem Symbol. Ein Tooltip zeigt seinen Namen: „Nummerierung“.</figcaption></figure>

- Ohne Wort stehen in einer Toolbar nur Symbole, die viele aus Textprogrammen kennen. Es sind die aus der Gruppe [„Texte bearbeiten“](/marke/symbole#texte-bearbeiten), dazu „Suchen“ und „Drucken“.
- Alle anderen Buttons behalten ihr Wort, auch zwischen Symbolen. „Löschen“ zeigt immer sein Wort.
- Der Name eines Symbols steht versteckt im HTML. Screenreader lesen ihn vor, und ein [Tooltip](/komponenten/tooltip) zeigt ihn am Bildschirm.
- Auf Touchscreens erscheint kein Tooltip. Erklär die Symbole deshalb auch in Worten, zum Beispiel in einer [Disclosure](/komponenten/disclosure) „Was bedeuten die Symbole?“ unter dem Inhalt.
- Einzelne Buttons unterscheiden sich auch ohne Wort in ihrer Form: Eine Aktion ist nur an einem Ende rund, ein Toggle Button ist ein Kreis.

### Wo eine Toolbar stehen darf

- Die Toolbar steht über ihrem Inhalt, denn man liest von oben nach unten. Toolbar und Inhalt sind gleich breit.
- Ist der Inhalt ein Feld, stehen Beschriftung, Hilfetext und Fehlermeldung über der Toolbar, in derselben Reihenfolge wie in der [Anatomie des Text Fields](/komponenten/text-field#anatomie).
- Eine Toolbar steht nur auf dem Hintergrund der Seite, nie auf einem Band, in einer Card oder in einer Notice.
- Auch in einem Dialog steht keine Toolbar. Ein Dialog stellt nur eine Frage oder eine kleine Aufgabe und braucht nicht so viele Buttons. Außerdem wäre die Toolbar dort im dunklen Modus nicht zu sehen.
- Zu jedem Inhalt gehört höchstens eine Toolbar. Nur ein Ribbon hat mehrere, und man sieht immer nur eine davon.
- In einer Data Table steht die Toolbar im [Bereich mit den Aktionen](/komponenten/data-table#aktionen-in-einer-toolbar), unter oder über den Zeilen. Dort ist sie so breit wie die Fläche einer ausgewählten Zeile, in einem Rahmen so breit wie die Tabelle.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Zahl der Buttons | drei bis etwa zehn, in einer bis vier Gruppen |
| Höhe der Buttons | mindestens 44&#8239;px (2,75&#8239;rem), auch bei Nebenbuttons, die sonst mindestens 48&#8239;px hoch sind. So sind alle gleich hoch. |
| Breite eines Buttons nur mit Symbol | 44&#8239;px |
| Abstand vom Wort zum Rahmen des Buttons | 14&#8239;px, in einem Segment 16&#8239;px |
| Abstand in einer Gruppe | 8&#8239;px |
| Abstand zwischen den Gruppen | 24&#8239;px nebeneinander, 16&#8239;px untereinander |
| Abstand der Buttons zum Rand der Toolbar | 14&#8239;px. So beginnt der erste Button dort, wo in einem Feld darunter der Text beginnt. |
| Abstand der Toolbar zum Inhalt | keiner, wenn der Inhalt ein Feld ist: Die Toolbar endet direkt am Rahmen des Feldes. Sonst 16&#8239;px |
| Schrift | 18&#8239;px, in Semibold, wie bei allen Buttons |

In den beiden anderen Formen ist manches anders:

- In Blöcken teilen sich die Buttons einer Gruppe ihre Linien. Jeder ist deshalb mindestens 48&#8239;px hoch und breit. So bleiben zwischen den Linien 44&#8239;px für jeden. Zwei Blöcke stehen 16&#8239;px auseinander, auch nebeneinander.
- In einem Rahmen stehen die Buttons einer Gruppe enger: 4&#8239;px voneinander und 4&#8239;px vom Rahmen entfernt. Die Gruppen stehen dafür weiter auseinander, denn hier trennt sie allein der Abstand: 40&#8239;px nebeneinander und 12&#8239;px untereinander. Zeigen die Buttons nur Symbole, sind es nebeneinander 24&#8239;px. Wer auf dem Gerät mehr Kontrast eingestellt hat, sieht die üblichen Abstände.

In einem Fenster unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, wird die Toolbar enger. Die Abstände wachsen dort nicht mit der Schrift: Zwischen zwei einzelnen Buttons sind es 8&#8239;px, zwischen zwei Gruppen immer 24&#8239;px, auch untereinander. Blöcke füllen dort die ganze Breite der Toolbar. Ein Button ist dann nur so hoch, wie sein Wort es braucht, aber nie niedriger als 44&#8239;px. Auch neben dem Wort ist weniger Platz, ein Häkchen ist kleiner, und Symbole neben Wörtern fehlen.

## Zustände

Die Toolbar selbst hat keine Zustände. Die Buttons sehen darin aus wie sonst, nur etwas kleiner. Ist ein Button nicht eingeschaltet, hat seine Fläche die Farbe der Seite. So hebt er sich von der Toolbar ab.

In einem Rahmen bekommt ein Button erst unter dem Mauszeiger eine eigene Linie. Eingeschaltet hat er auch dort eine blaue Fläche. Ist er nicht verfügbar, sind nur Wort und Symbol grau, und zwar deutlich blasser als bei den anderen Buttons. So erkennt man ihn auch, wenn man Blau und Grau nicht unterscheiden kann.

### Nicht verfügbar

Ein Button, der gerade nichts bewirken kann, bleibt an seinem Platz und wird grau. Sonst rücken die anderen nach, und man klickt leicht daneben.

- Drückt jemand den grauen Button, sagt ein [Popover](/komponenten/popover) direkt an ihm, warum er nichts bewirkt. Solange es offen ist, hat der Button einen Rahmen in der Textfarbe, doppelt so stark wie sonst.
- Wer ein Tastenkürzel benutzt, sieht den Button vielleicht nicht. Dann steht das Popover oben im Fenster.
- Das Popover schließt sich, sobald jemand wieder klickt, weiterschreibt oder den Fokus bewegt. So verdeckt es nicht, was man als Nächstes braucht.
- Der graue Button bleibt mit der Tastatur erreichbar, auch ein Toggle Button (`aria-disabled="true"`). Wer mehrmals „Rückgängig“ drückt, verliert so nach dem letzten Schritt nicht seinen Platz.
- Screenreader können den Grund schon vorlesen, wenn der Button den Fokus bekommt, und noch einmal, wenn jemand den Button drückt.
- In der Toolbar selbst steht der Grund nicht. Sonst würde der Inhalt jedes Mal verrutschen, wenn ein Button grau wird. Wer gerade in den Text klickt, träfe dann ein anderes Wort.
- Die Segmente eines Segmented Buttons sind in einer Toolbar immer verfügbar. Gibt es zu einem Segment nichts zu zeigen oder lädt sein Inhalt noch, steht das an der Stelle des Inhalts.

<figure class="example"><div class="example-stage" inert><div class="demo-toolbar-reason"><p class="field-label demo-toolbar-label">Rezept</p><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, in einer Überschrift"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked aria-disabled="true">Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input demo-toolbar-field"><p class="demo-toolbar-heading">Apfelkuchen vom Blech</p><p>Für den Kuchen brauchst du 250&#8239;g Mehl, vier Äpfel und etwas Zimt.</p></div><div class="popover popover-reason">Überschriften sind immer fett.</div></div></div><figcaption class="example-caption">„Fett“ ist eingeschaltet, aber nicht verfügbar. Ein Popover sagt, warum.</figcaption></figure>

<p class="example-with-script">Hier kannst du graue Buttons ausprobieren. Die Toolbar wirkt auf die Zeile „Apfelkuchen vom Blech“.</p>

<figure class="example example-with-script"><div class="example-stage"><ToolbarExample /></div><figcaption class="example-caption">Schalte „Überschrift“ ein und drück dann auf „Fett“. Danach machst du alles rückgängig.</figcaption></figure>

In einer [Data Table](/komponenten/data-table) werden Buttons nicht grau. Dort fehlt höchstens eine Auswahl, und die trifft man selbst. Deshalb bleiben die Buttons dort verfügbar, und nach dem Klick sagt eine Fehlermeldung, was fehlt.

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus ist die Toolbar etwas heller als die Seite. Die Buttons sind so dunkel wie die Seite, eingeschaltete hellblau.
- Wer auf dem Gerät mehr Kontrast eingestellt hat, sieht eine dünne Linie um die Toolbar. Über einem Feld ist sie so kräftig wie dessen Rahmen. Steht die Toolbar in einem Rahmen, hat dann auch jeder Button seine eigene Linie. All das gilt auch in den Kontrastmodi von Windows.
- Sind in einem Block zwei Buttons nebeneinander eingeschaltet, trennt sie eine Linie in der Farbe ihrer Wörter. In einem Fenster unter 20&#8239;rem Breite stehen sie meist untereinander. Dort läuft die Linie ganz um den zweiten Button.
- Auf Papier fehlt die Toolbar, denn dort kann man nichts drücken. Nur die Beispiele in diesem Handbuch sehen auch gedruckt aus wie am Bildschirm.

## Verhalten

- Reicht eine Zeile nicht, rutschen ganze Gruppen in die nächste. Erst wenn auch eine einzelne Gruppe zu breit ist, rutschen einzelne Buttons.
- Kein Button verschwindet in einem Menü wie „Mehr“. Was in einem Menü liegt, finden Menschen seltener. Das zeigt ein Versuch mit der Navigation von Websites, an dem 179 Menschen teilnahmen (<span lang="en">Nielsen Norman Group</span> 2016).
- Die Toolbar scrollt mit ihrem Inhalt weg. Bliebe sie oben im Fenster stehen, könnte sie auf einem Smartphone mit doppelter Textgröße mehr als die Hälfte des Fensters verdecken. Eine Ausnahme ist der [Rich Text Editor](/komponenten/rich-text-editor): Dort bleibt sie stehen, solange genug Platz ist.
- In einem Texteditor bleibt der Fokus im Text, wenn man „Fett“ anklickt oder antippt. Das gilt auch, wenn man knapp danebenklickt. So kann man sofort weiterschreiben. Auch wer diktiert und „Klick Fett“ sagt, bleibt im Text. Mit einem Programm zum Diktieren haben wir das aber noch nicht geprüft. Wer „Fett“ mit der Tastatur drückt, geht danach zuerst zurück in den Text.
- Was ein Button bewirkt hat, zeigt der Inhalt. Nach „Rückgängig“ und „Wiederholen“ hören Menschen mit Screenreader außerdem, was sich geändert hat, zum Beispiel: „‚Fett‘ ist wieder ausgeschaltet.“
- „Archivieren“ und „Löschen“ geschehen sofort, denn beides lässt sich zurücknehmen. An die Stelle von Toolbar und Nachricht tritt eine Notice mit [„Rückgängig machen“](/komponenten/notice#rückgängig-machen). Der Titel der Notice bekommt den Fokus.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Übliche Textgröße</p><div class="demo-phone"><div><p class="field-label demo-toolbar-label">Rezept</p><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, auf einem Smartphone"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input demo-toolbar-field"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div><div class="actions"><button type="button" class="button">Speichern</button></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Doppelte Textgröße</p><div class="demo-column-window demo-phone demo-phone-doubled"><div><p class="field-label demo-toolbar-label">Rezept</p><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, mit doppelter Textgröße"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input demo-toolbar-field"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div><div class="actions"><button type="button" class="button">Speichern</button></div></div></div></div></div></div><figcaption class="example-caption">Hier beginnt jede Gruppe in einer neuen Zeile, und kein Button fehlt.</figcaption></figure>

## Barrierefreiheit

### Name, Rolle und Zustand

- Die Toolbar hat `role="group"` und einen Namen, zum Beispiel `aria-label="Text gestalten"`. Stehen zwei Toolbars auf einer Seite, haben sie verschiedene Namen.
- Nimm nicht `role="toolbar"`. Zu dieser Rolle gehören nach der Anleitung des W3C Pfeiltasten, mit denen man von Button zu Button geht (W3C 2026). Sie wirken nur mit einem Skript. Außerdem verlässt NVDA bei dieser Rolle den Lesemodus, sobald ein Button den Fokus bekommt. Die Tasten, mit denen man eine Seite liest, wirken dann nicht mehr (NV Access 2026).
- Wähl Wörter, die auch ohne den Namen der Toolbar klar sind. Ob jeder Screenreader diesen Namen vorliest, haben wir noch nicht geprüft.
- Der Grund, warum ein Button nichts bewirkt, ist mit dem Button verknüpft (`aria-describedby`).
- Am Ende der Toolbar steht eine unsichtbare Zeile mit `role="status"`. Nach „Rückgängig“ und „Wiederholen“ steht darin, was sich geändert hat. Drückt jemand einen grauen Button, steht darin der Grund. Nach fünf Sekunden ist die Zeile wieder leer, damit niemand den alten Satz beim Weiterlesen findet.
- Bleibt der Fokus beim Schalten im Text, sagen Screenreader nicht von selbst, ob ein Toggle Button jetzt an ist. Deshalb steht auch das in dieser Zeile, zum Beispiel: „‚Fett‘ ist eingeschaltet.“
- Im HTML steht die Toolbar vor ihrem Inhalt, wie auf dem Bildschirm.

### Tastatur

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | geht zum nächsten Button, auch zu einem grauen |
| Umschalt+<wbr>Tabulatortaste | geht zum vorigen Button |
| Leertaste oder Eingabetaste | drückt den Button oder schaltet den Toggle Button um. Bei einem grauen Button öffnet sie das Popover mit dem Grund. |
| Pfeiltasten | wirken nur in einem Segmented Button: Sie wählen das nächste oder vorige Segment |
| Escape-Taste | schließt das Popover |

Die Tabulatortaste hält an jedem Button, wie überall auf einer Seite. So muss niemand für die Toolbar andere Tasten lernen. Nur die Segmente eines Segmented Buttons sind zusammen ein einziger Halt. Eine Toolbar, durch die man mit den Pfeiltasten geht, wäre ebenfalls nur ein Halt. Hier hält die Taste dagegen bei zehn Buttons zehnmal, bevor man zum Inhalt kommt. Auch deshalb hat eine Toolbar höchstens etwa zehn Buttons.

In Safari auf dem Mac erreicht die Tabulatortaste Buttons erst nach einer Einstellung (siehe [Tabulatortaste in Safari](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac)).

### Zielgröße

Jeder Button hat in allen drei Formen eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5). Einzelne Buttons stehen mindestens 8&#8239;px voneinander entfernt, in einem Rahmen mindestens 4&#8239;px. In einem Block stoßen die Trefferflächen aneinander, ebenso in einem Segmented Button. Sie überdecken sich dabei nicht.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Wort eines Nebenbuttons `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort eines Nebenbuttons `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort eines Toggle Buttons `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort eines Toggle Buttons `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-600` auf der Toolbar `blue-75` | hell | 4,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf der Toolbar `neutral-900` | dunkel | 5,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Eingeschaltet: Fläche `blue-700` auf der Toolbar `blue-75` | hell | 6,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Eingeschaltet: Fläche `blue-300` auf der Toolbar `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| In einem Rahmen: Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| In einem Rahmen: Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| In einem Rahmen: Wort eines Nebenbuttons `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| In einem Rahmen: Wort eines Nebenbuttons `blue-200` auf `neutral-950` | dunkel | 12,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| In einem Rahmen: Wort eines nicht verfügbaren Buttons `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | keine (ausgenommen) |
| In einem Rahmen: Wort eines nicht verfügbaren Buttons `neutral-500` auf `neutral-950` | dunkel | 4,6&#8239;:&#8239;1 | keine (ausgenommen) |

Die ruhige Fläche der Toolbar hebt sich nur schwach von der Seite ab. Das genügt, denn jeder Button hat seinen eigenen Rahmen, und die Abstände zeigen, was zusammengehört. In einem Rahmen haben die Buttons keinen eigenen. Dort zeigen Wort oder Symbol, wo ein Button ist, mit einem Kontrast von mindestens 7&#8239;:&#8239;1. Ein nicht verfügbarer Button hat dort weniger als halb so viel Kontrast wie die anderen.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.3 Fokus-Reihenfolge, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Ein Wort je Button genügt fast immer, mehr als zwei sind es nie. [Andere Buttons](/komponenten/button#inhaltliche-richtlinien) nennen auch, womit etwas passiert. Hier sieht man das am Inhalt darunter: „Löschen“ statt „Nachricht löschen“.
- Ein Nebenbutton sagt, was er tut oder zeigt: „Weiterleiten“, „Nächste Woche“. Ein Toggle Button heißt wie das, was er einschaltet: „Fett“, nicht „Fett machen“.
- Vorn steht, was Menschen am häufigsten brauchen.
- Was etwas löscht, steht in einer eigenen Gruppe am Ende. So trifft man es seltener aus Versehen. Nur ein Segmented Button kommt noch danach.
- Dieselbe Toolbar sieht überall gleich aus, mit denselben Wörtern in derselben Reihenfolge.
- Der Name der Toolbar sagt, was die Buttons tun oder worauf sie wirken: „Text gestalten“, „Aktionen für die Nachricht“. Das Wort „Toolbar“ kommt darin nicht vor.
- Warum ein Button nichts bewirkt, sagt ein kurzer Satz: „Es gibt nichts zu wiederholen.“

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="toolbar" role="group" aria-label="Beispiel: So"><div class="toolbar-group"><button type="button" class="button-secondary">Antworten</button><button type="button" class="button-secondary">Weiterleiten</button></div><div class="toolbar-group"><button type="button" class="button-secondary">Archivieren</button></div><div class="toolbar-group"><button type="button" class="button-secondary">Löschen</button></div></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="toolbar" role="group" aria-label="Beispiel: Nicht so"><div class="toolbar-group"><button type="button" class="button-secondary">Antworten</button><button type="button" class="button-secondary">Löschen</button><button type="button" class="button-secondary">Weiterleiten</button><button type="button" class="button-secondary">Archivieren</button></div></div></div></div></div><figcaption class="example-caption">Bei „So“ steht „Löschen“ für sich am Ende. Bei „Nicht so“ steht es in einer Gruppe mit Buttons, die viele brauchen.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| Symbole mit Wörtern oder Symbole, die viele aus Textprogrammen kennen | Symbole, die man erst ausprobieren muss |
| „Löschen“ mit seinem Wort | Ein Papierkorb ohne Wort |
| Buttons, die in die nächste Zeile rutschen | Buttons, die hinter „Mehr“ oder „…“ verschwinden |
| Ein grauer Button an seinem Platz | Buttons, die kommen und gehen, sodass die anderen verrutschen |
| Ein Popover, das sagt, warum ein Button grau ist | Ein Satz in der Toolbar, der den Text darunter wegschiebt |
| „Speichern“ als Hauptbutton unter dem Text | „Speichern“ zwischen „Fett“ und „Liste“ |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.toolbar` | Die Toolbar, auf einem `<div role="group">` mit `aria-label`. Folgt direkt auf sie ein Feld (`.field-input`), endet sie an dessen Rahmen. |
| `.toolbar-in-blocks` | Zusatz an `.toolbar`: Die Buttons jeder Gruppe bilden einen Block. |
| `.toolbar-in-frame` | Zusatz an `.toolbar`: ein Rahmen um die ganze Toolbar statt um jeden Button |
| `.toolbar-group` | Eine Gruppe in der Toolbar. Auch ein einzelner Button oder Toggle Button steht in einer Gruppe. |
| `.icon` | Das Symbol vor dem Wort, etwa `.icon-bold` für „Fett“. Nur „Weiter“ steht dahinter. Soll nur das Symbol zu sehen sein, steht das Wort dahinter in einem `<span class="visually-hidden">`. |
| `.button-icon-only` | Zusatz an einem Nebenbutton, der nur ein Symbol zeigt. In einer Toolbar bleibt er an einem Ende gerade. |
| `aria-disabled="true"` | An einem Button oder am `<input>` eines Toggle Buttons, der gerade nichts bewirken kann, nie `disabled` |
| `.popover.popover-reason` mit `popover` | Der Satz, der sagt, warum der Button grau ist: direkt hinter dem Button, beim Toggle Button hinter dem `<label>`. `aria-describedby` nennt die `id` dieses Satzes. |
| `role="status"` | An einem leeren `<p class="visually-hidden">` am Ende der Toolbar. In diese Zeile schreibt das Skript den Satz, den Screenreader nach einem Klick vorlesen. In einem Ribbon haben alle Toolbars zusammen nur eine solche Zeile. Sie steht am Ende des Ribbons. |

Ein Segmented Button steht direkt in `.toolbar`, ohne `.toolbar-group`. Toolbar und Inhalt stehen in einem gemeinsamen Element, damit sie gleich breit sind.

```html
<div
  class="toolbar"
  role="group"
  aria-label="Text gestalten">
  <div class="toolbar-group">
    <button
      type="button"
      class="button-secondary button-backward">
      Rückgängig
    </button>
    <button
      type="button"
      class="button-secondary"
      aria-disabled="true"
      aria-describedby="wiederholen-grund">
      Wiederholen
    </button>
    <div
      class="popover popover-reason"
      popover
      id="wiederholen-grund">
      Es gibt nichts zu wiederholen.
    </div>
  </div>
  <div class="toolbar-group">
    <label
      class="toggle-button toggle-button-without-check-mark">
      <input
        class="toggle-button-control"
        type="checkbox"
        checked>
      Überschrift
    </label>
    <label
      class="toggle-button toggle-button-without-check-mark">
      <input
        class="toggle-button-control"
        type="checkbox"
        checked
        aria-disabled="true"
        aria-describedby="fett-grund">
      Fett
    </label>
    <div
      class="popover popover-reason"
      popover
      id="fett-grund">
      Überschriften sind immer fett.
    </div>
  </div>
  <p class="visually-hidden" role="status"></p>
</div>
```

Kann der Button wieder etwas bewirken, nimmst du ihm `aria-disabled` und `aria-describedby` weg. Das Popover darf stehen bleiben.

Zeigen die Buttons nur Symbole, sehen zwei Gruppen so aus:

```html
<div class="toolbar-group">
  <button
    type="button"
    class="button-secondary button-icon-only">
    <span class="icon icon-link"
      aria-hidden="true"></span>
    <span class="visually-hidden">Verlinken</span>
  </button>
</div>
<div class="toolbar-group">
  <label class="toggle-button">
    <input
      class="toggle-button-control"
      type="checkbox">
    <span class="icon icon-list"
      aria-hidden="true"></span>
    <span class="visually-hidden">Liste</span>
  </label>
</div>
```

### Skript für Websites ohne Vue

`aria-disabled` allein hält keinen Klick auf. Dieses Skript fängt Klicks auf graue Buttons ab und zeigt den Grund. Außerdem bleibt damit der Fokus im Text, wenn man in die Toolbar klickt:

```js
// Klickt man beim Schreiben in die Toolbar, auch knapp neben
// einen Button, bleibt der Fokus im Text. Und was irgendwo
// markiert ist, bleibt markiert.
function isTextFocused() {
  return document.activeElement.matches(
    'textarea, [contenteditable]',
  )
}
document.addEventListener('mousedown', (event) => {
  const bar = event.target.closest?.('.toolbar, .ribbon')
  if (!bar || bar.contains(document.activeElement)) return
  if (isTextFocused() || getSelection().toString())
    event.preventDefault()
})

// Drückt ein Hilfsmittel den Button, zum Beispiel beim
// Diktieren, nimmt der Button den Fokus mit. Dann geht der
// Fokus sofort zurück in den Text.
let textBeforeToolbar
document.addEventListener('focusout', ({ target }) => {
  if (!target.matches?.('textarea, [contenteditable]')) return
  textBeforeToolbar = target
  setTimeout(() => (textBeforeToolbar = undefined))
})
function returnToText({ target }) {
  // Aus einem Popover nicht, sonst würde es sich schließen
  if (target.closest?.('dialog, [popover]')) return
  if (target.closest?.('.toolbar, .ribbon'))
    textBeforeToolbar?.focus({ preventScroll: true })
}
document.addEventListener('click', returnToText, true)

// Solange der Fokus im Text steht, sagen Screenreader nicht
// von selbst, ob ein Toggle Button jetzt an oder aus ist.
document.addEventListener('change', ({ target }) => {
  if (!target.closest('.toolbar') || !isTextFocused()) return
  const words = target.labels[0].textContent.trim()
  const state = target.checked ? 'ein' : 'aus'
  sayInToolbar(target, `„${words}“ ist ${state}geschaltet.`)
})

// Schreibt einen Satz in die Zeile mit role="status". Er
// kommt etwas später als alles andere, sonst lesen ihn manche
// Screenreader nicht vor. Nach fünf Sekunden ist er wieder
// weg, damit ihn beim Weiterlesen niemand findet.
let toolbarTimer
function sayInToolbar(element, sentence) {
  // In einem Ribbon haben alle Toolbars zusammen nur eine
  // solche Zeile.
  const bar =
    element.closest('.ribbon') ?? element.closest('.toolbar')
  const status = bar.querySelector(':scope > [role="status"]')
  if (!status) return
  const write = (words) => (status.textContent = words)
  clearTimeout(toolbarTimer)
  write('')
  if (!sentence) return
  toolbarTimer = setTimeout(() => {
    write(sentence)
    toolbarTimer = setTimeout(() => write(''), 5000)
  }, 150)
}

// Drückt jemand einen grauen Button in einer Toolbar, bewirkt
// er nichts. Ein Popover an ihm sagt, warum, und Screenreader
// lesen den Satz vor.
function showReason(button) {
  const id = button.getAttribute('aria-describedby')
  const reason = document.getElementById(id)
  if (!reason?.popover) return
  // Für Chrome und Edge vor Version 137
  button.style.anchorName = `--${id}`
  reason.style.positionAnchor = `--${id}`
  // Ist der Button nicht zu sehen, etwa nach einem
  // Tastenkürzel, steht das Popover oben in dem Teil der
  // Seite, der zu sehen ist.
  const box = button.getBoundingClientRect()
  const { offsetTop, offsetLeft, height, width } =
    visualViewport
  const isInView =
    box.bottom > offsetTop &&
    box.top < offsetTop + height &&
    box.right > offsetLeft &&
    box.left < offsetLeft + width
  const place = (start) =>
    isInView ? '' : `${start + 20}px auto`
  reason.style.insetBlock = place(offsetTop)
  reason.style.insetInline = place(offsetLeft)
  // Sonst bliebe es manchmal am alten Platz.
  reason.style.positionTryFallbacks = isInView ? '' : 'none'
  if (!reason.matches(':popover-open'))
    reason.showPopover({ source: button })
  sayInToolbar(button, reason.textContent.trim())
}

document.addEventListener(
  'click',
  (event) => {
    const button = event.target.closest?.(
      '.toolbar [aria-disabled="true"]',
    )
    if (!button) return
    event.preventDefault()
    event.stopImmediatePropagation()
    showReason(button)
  },
  true,
)

// Geht es woanders weiter, schließt sich das Popover. Sonst
// könnte es verdecken, was man als Nächstes braucht.
function closeReason() {
  document
    .querySelector('.popover-reason:popover-open')
    ?.hidePopover()
}
document.addEventListener('click', closeReason, true)
document.addEventListener('input', closeReason, true)

document.addEventListener(
  'beforetoggle',
  ({ target, newState }) => {
    const isReason = target.matches?.('.popover-reason')
    if (isReason && newState === 'closed')
      sayInToolbar(target, '')
  },
  true,
)
```

Dazu brauchst du das [Skript des Toggle Buttons](/komponenten/toggle-button#eingabetaste) für die Eingabetaste und das [Skript des Popovers](/komponenten/popover#skript-fur-websites-ohne-vue). Dieses Skript schließt das Popover mit dem Grund auch dann, wenn der Fokus weiterwandert. Zeigen Buttons nur ein Symbol, kommt das [Skript des Tooltips](/komponenten/tooltip#skript-fur-websites-ohne-vue) dazu.

Hat „Rückgängig“ oder „Wiederholen“ etwas geändert, rufst du selbst `sayInToolbar(button, satz)` auf, zum Beispiel mit dem Satz „‚Fett‘ ist wieder ausgeschaltet.“ Die Funktion schreibt ihn in die Zeile mit `role="status"`, 150&#8239;ms nach der Änderung. Kommt beides gleichzeitig, lesen manche Screenreader den Satz nicht vor, zum Beispiel Orca&nbsp;48 mit Firefox.

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

```vue-html
<DbfToolbar
  v-model:status="lastChange"
  label="Text gestalten">
  <DbfToolbarGroup>
    <DbfToolbarButton
      icon="undo"
      direction="backward"
      @click="undo">
      Rückgängig
    </DbfToolbarButton>
    <DbfToolbarButton
      icon="redo"
      :disabled-reason="canRedo
        ? undefined
        : 'Es gibt nichts zu wiederholen.'"
      @click="redo">
      Wiederholen
    </DbfToolbarButton>
  </DbfToolbarGroup>
  <DbfToolbarGroup>
    <DbfToggleButton v-model="isHeading" icon="heading">
      Überschrift
    </DbfToggleButton>
    <DbfToggleButton
      v-model="isBold"
      icon="bold"
      :disabled="isHeading"
      hint="Überschriften sind immer fett.">
      Fett
    </DbfToggleButton>
  </DbfToolbarGroup>
</DbfToolbar>
```

### `DbfToolbar`

```ts
const {
  label,
  look = 'separate',
  labels = 'both',
} = defineProps<{
  label: string
  look?: 'separate' | 'in-blocks' | 'in-frame'
  labels?: 'both' | 'words' | 'symbols'
}>()

const status = defineModel<string>('status')

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop | `string` | – | Pflicht. Der Name der Toolbar für Screenreader |
| `look` | Prop | `'separate' \| 'in-blocks' \| 'in-frame'` | `'separate'` | Die Form der Toolbar: einzelne Buttons, in Blöcken oder in einem Rahmen |
| `labels` | Prop | `'both' \| 'words' \| 'symbols'` | `'both'` | Was die Buttons zeigen. `both` zeigt das Wort und davor das Symbol, wenn der Button eins hat. Nur „Weiter“ steht dahinter. `words` zeigt nur Wörter. `symbols` zeigt nur die Symbole, die [ohne Wort stehen dürfen](#nur-symbole), mit einem Tooltip. Alle anderen Buttons behalten ihr Wort. |
| `v-model:status` | Model | `string` | – | Ein Satz dazu, was sich nach „Rückgängig“ oder „Wiederholen“ geändert hat. Man sieht ihn nicht, aber Screenreader lesen ihn vor. Danach leert die Komponente das Model. So hört man denselben Satz auch zweimal nacheinander. |
| `default` | Slot | – | – | Die Gruppen, zuletzt ein Segmented Button, wenn du einen brauchst |

### `DbfToolbarGroup`

```ts
const { label } = defineProps<{
  label?: string
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop | `string` | – | Der Name der Gruppe über den Buttons. Nur in einem Ribbon, dort ist er Pflicht. |
| `default` | Slot | – | – | Nebenbuttons (`DbfToolbarButton` und `DbfPopover` mit `variant="secondary"`) oder Toggle Buttons (`DbfToggleButton`), nie beides |

### `DbfToolbarButton`

```ts
const {
  icon,
  direction = 'forward',
  disabledReason,
} = defineProps<{
  icon?: string
  direction?: 'forward' | 'backward'
  disabledReason?: string
}>()

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `icon` | Prop | `string` | – | Der Name eines Symbols aus der Liste aller Symbole, etwa `undo` |
| `direction` | Prop | `'forward' \| 'backward'` | `'forward'` | An welchem Ende der Button rund ist, wenn die Buttons einzeln stehen. `backward` ist für „Rückgängig“ und „Vorige Seite“. |
| `disabledReason` | Prop | `string` | – | Der Grund, warum der Button gerade nichts bewirkt. Ohne diese Angabe ist er verfügbar. |
| `click` | Event | `[event: MouseEvent]` | – | Wird nicht ausgelöst, solange `disabledReason` gesetzt ist |
| `default` | Slot | – | – | Das Wort. Es steht immer im HTML, auch wenn man nur das Symbol sieht. |

Das Häkchen eines `DbfToggleButton` ohne Symbol lässt du mit `hide-check-mark` weg.

Ist ein Button in einer `DbfToolbar` nicht verfügbar, bleibt er mit der Tastatur erreichbar, auch ein `DbfToggleButton`. Den Grund aus `disabledReason` oder `hint` zeigt ein Popover, wenn jemand den Button drückt. Screenreader können den Grund schon mit dem Button vorlesen. In einem Texteditor bleibt der Fokus im Text, wenn jemand in die `DbfToolbar` klickt oder beim Diktieren einen Button nennt.

## Schnittstelle: Jetpack Compose

```kotlin
enum class DbfToolbarLook { Separate, InBlocks, InFrame }
enum class DbfToolbarLabels { Both, Words, Symbols }

@Composable
fun DbfToolbar(
    label: String,
    modifier: Modifier = Modifier,
    look: DbfToolbarLook = DbfToolbarLook.Separate,
    labels: DbfToolbarLabels = DbfToolbarLabels.Both,
    status: String? = null,
    onStatusSaid: () -> Unit = {},
    content: @Composable () -> Unit,
)

@Composable
fun DbfToolbarGroup(
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit,
)

@Composable
fun DbfToolbarButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    direction: DbfButtonDirection =
        DbfButtonDirection.Forward,
    disabledReason: String? = null,
)
```

```kotlin
DbfToolbar(label = "Text gestalten") {
    DbfToolbarGroup {
        DbfToggleButton(
            checked = model.isHeading,
            onCheckedChange = { model.isHeading = it },
            label = "Überschrift",
            icon = DbfIcons.Heading,
        )
        DbfToggleButton(
            checked = model.isBold,
            onCheckedChange = { model.isBold = it },
            label = "Fett",
            icon = DbfIcons.Bold,
        )
    }
    DbfToolbarGroup {
        DbfToolbarButton(
            label = "Verlinken",
            icon = DbfIcons.Link,
            onClick = model::addLink,
        )
    }
}
```

- Die Toolbar ist eine `FlowRow` auf der Fläche `surfaceCalm`, jede Gruppe eine `FlowRow` darin. Die Abstände sind die des Webs, in dp. Buttons und Toggle Buttons sind mindestens 48&#8239;dp hoch.
- `look` und `labels` bewirken dasselbe wie in Vue. In Blöcken sind Buttons mindestens 52&#8239;dp hoch und breit, damit zwischen den Linien 48&#8239;dp für jeden bleiben. Mit `DbfToolbarLabels.Symbols` zeigt ein Tooltip den Namen, wenn man den Finger lange auf dem Symbol hält.
- Die Toolbar ist eine Einheit (`Modifier.semantics { isTraversalGroup = true }`), damit TalkBack ihre Buttons nacheinander vorliest. `label` wird ihre `contentDescription`. Wahrscheinlich hält TalkBack deshalb auch auf der Toolbar selbst und sagt ihren Namen. Das ist auf einem Gerät noch zu prüfen.
- Ein grauer Button lässt sich in einer Toolbar weiter antippen. Dann zeigt ein Popover direkt an ihm (`Popup`), warum er nichts bewirkt. Der Button bekommt deshalb kein `disabled()`. Sonst ließe Compose nicht zu, dass man ihn mit dem Schalterzugriff oder mit der Stimme drückt. TalkBack erfährt aus der Zustandsbeschreibung (`stateDescription`), dass er nicht verfügbar ist und warum. Bei einem Toggle Button sagt sie auch, ob er an ist.
- `status` sagt, was sich nach „Rückgängig“ oder „Wiederholen“ geändert hat. Der Satz steht in einem unsichtbaren Text mit `liveRegion = LiveRegionMode.Polite`, damit TalkBack ihn vorliest. Nach fünf Sekunden ruft die Toolbar `onStatusSaid` auf. Setz `status` dort wieder auf `null`, sonst liest TalkBack denselben Satz kein zweites Mal vor.
- Aktionen für eine ganze Seite der App stehen oben in der `TopAppBar` von Material&nbsp;3, nicht in einer `DbfToolbar`.

## Schnittstelle: SwiftUI

```swift
public enum DbfToolbarLook {
    case separate, inBlocks, inFrame
}
public enum DbfToolbarLabels {
    case both, words, symbols
}

public struct DbfToolbar<Content: View>: View {
    public init(
        _ label: LocalizedStringKey,
        look: DbfToolbarLook = .separate,
        labels: DbfToolbarLabels = .both,
        status: Binding<String?> = .constant(nil),
        @ViewBuilder content: () -> Content
    )
}

public struct DbfToolbarGroup<Content: View>: View {
    public init(@ViewBuilder content: () -> Content)
}

public struct DbfToolbarButton: View {
    public init(
        _ title: LocalizedStringKey,
        icon: DbfIcon? = nil,
        direction: DbfButtonDirection = .forward,
        disabledReason: LocalizedStringKey? = nil,
        action: @escaping () -> Void
    )
}
```

```swift
DbfToolbar("Text gestalten") {
    DbfToolbarGroup {
        DbfToggleButton(
            "Überschrift",
            icon: .heading,
            isOn: $model.isHeading
        )
        DbfToggleButton(
            "Fett",
            icon: .bold,
            isOn: $model.isBold
        )
    }
    DbfToolbarGroup {
        DbfToolbarButton("Verlinken", icon: .link) {
            model.addLink()
        }
    }
}
```

- Toolbar und Gruppen ordnen ihre Buttons mit einem eigenen `Layout`, das umbricht wie im Web. Buttons und Toggle Buttons sind mindestens 44&#8239;pt hoch. Die Toolbar hat die Fläche `surfaceCalm`, immer deckend, nie Liquid Glass.
- `look` und `labels` bewirken dasselbe wie in Vue. In Blöcken sind Buttons mindestens 48&#8239;pt hoch und breit. Mit `.symbols` bekommen nur die Buttons `.labelStyle(.iconOnly)`, deren Symbol [ohne Wort stehen darf](#nur-symbole). VoiceOver liest den Namen trotzdem vor. Auf iPhone und iPad gibt es keinen Tooltip. Erklär die Symbole dort in Worten.
- Die Toolbar fasst ihre Buttons zusammen (`.accessibilityElement(children: .contain)`), mit `label` als Name. Ob VoiceOver ihn vor dem ersten Button vorliest, ist auf einem Gerät noch zu prüfen.
- Ein grauer Button bekommt in einer Toolbar kein `.disabled(true)`, denn dann ließe er sich nicht antippen. Den Grund zeigt ein `.popover` direkt am Button. Anders als sonst wird daraus auf dem iPhone kein `sheet`, denn der Satz ist kurz (`.presentationCompactAdaptation(.popover)`). VoiceOver erfährt als Wert (`.accessibilityValue`), dass der Button nicht verfügbar ist und warum. Bei einem Toggle Button sagt der Wert auch, ob er an ist.
- `status` sagt, was sich nach „Rückgängig“ oder „Wiederholen“ geändert hat. VoiceOver liest den Satz mit `AccessibilityNotification.Announcement` vor. Danach setzt die Toolbar `status` wieder auf `nil`. So hört man denselben Satz auch zweimal nacheinander.
- Aktionen für eine ganze Seite der App stehen in der Leiste des Systems, die SwiftUI mit dem Modifier `.toolbar` zeichnet, nicht in einer `DbfToolbar`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-calm` | Fläche der Toolbar |
| `--dbf-color-role-background` | Fläche der Buttons und einer Toolbar in einem Rahmen |
| `--dbf-color-role-border-control` | Rahmen um eine Toolbar, sonst die Linie um sie für Menschen, die mehr Kontrast eingestellt haben |
| `--dbf-border-hairline`, `--dbf-border-control` | Stärke dieser Linie: 1&#8239;px, über einem Feld und als Rahmen 2&#8239;px |
| `--dbf-color-role-on-selected` | Linie zwischen zwei eingeschalteten Buttons in einem Block |
| `--dbf-color-role-text` | Rahmen eines grauen Buttons, solange sein Grund zu sehen ist |
| `--dbf-color-role-action-hover`, `--dbf-color-role-selected-disabled` | In einem Rahmen: Wort und Symbol eines verfügbaren Nebenbuttons und eines Buttons, der nicht verfügbar ist |
| `--dbf-target-web`, `--dbf-target-web-floor` | Mindesthöhe der Buttons. Das zweite Token gilt in einem Fenster unter 20&#8239;rem Breite. |
| `--dbf-target-gap-floor` | Abstand zwischen zwei Buttons in einem Fenster unter 20&#8239;rem Breite, 8&#8239;px bei jeder Textgröße. Zwischen zwei Gruppen steht er dreimal. |

Die Tokens der Buttons stehen auf den Seiten [Button](/komponenten/button), [Toggle Button](/komponenten/toggle-button) und [Segmented Button](/komponenten/segmented-button).

## Verwandte Komponenten

- [Button](/komponenten/button) – löst eine Aktion aus
- [Toggle Button](/komponenten/toggle-button){lang=en} – bleibt eingeschaltet, bis man ihn ausschaltet
- [Segmented Button](/komponenten/segmented-button){lang=en} – lässt eine von wenigen Möglichkeiten wählen
- [Popover](/komponenten/popover){lang=en} – öffnet wenige Einstellungen direkt neben seinem Button
- [Ribbon](/komponenten/ribbon){lang=en} – hat Tabs, von denen jeder eine eigene Toolbar zeigt
- [Rich Text Editor](/komponenten/rich-text-editor){lang=en} – hat eine Toolbar über dem Text, den man gestaltet
- [Data Table](/komponenten/data-table){lang=en} – darf ihre Aktionen in einer Toolbar zeigen
- [Tooltip](/komponenten/tooltip) – zeigt den Namen eines Symbols ohne Wort
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2026): [Toolbar Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – die Rolle `toolbar` erst ab drei Bedienelementen und mit Pfeiltasten. Was nicht verfügbar ist, darf den Fokus bekommen, damit man es findet.
- W3C (2023): [WAI-ARIA 1.2: toolbar](https://www.w3.org/TR/wai-aria-1.2/#toolbar){lang=en}. Der Standard selbst verlangt keine Pfeiltasten.
- NV Access (2026): [browseMode.py](https://github.com/nvaccess/nvda/blob/master/source/browseMode.py){lang=en}. Der Quelltext von NVDA: Kommt der Fokus in eine Leiste mit der Rolle `toolbar`, endet der Lesemodus.
- Wiedenbeck (1999): [The use of icons and labels in an end user application program](https://doi.org/10.1080/014492999119129){lang=en}. <span lang="en">Behaviour &amp; Information Technology</span> 18(2) – mit Buttons nur aus Symbolen kamen die Menschen am Anfang deutlich schlechter zurecht. In der zweiten Sitzung holten sie auf.
- <span lang="en">Nielsen Norman Group</span> (2016): [Hamburger Menus and Hidden Navigation Hurt UX Metrics](https://www.nngroup.com/articles/hamburger-menus/){lang=en}. 179 Menschen auf sechs Websites – was in einem Menü lag, fanden sie seltener.
- Microsoft (2026): [Toolbars](https://learn.microsoft.com/en-us/windows/win32/uxguide/cmd-toolbars){lang=en}. <span lang="en">Windows User Experience Interaction Guidelines</span> – was gerade nicht geht, wird grau und bleibt stehen.
- Microsoft (2026): [Toolbar](https://fluent2.microsoft.design/components/web/react/core/toolbar/usage){lang=en}. <span lang="en">Fluent 2</span> – was etwas löscht, steht getrennt vom Rest.
