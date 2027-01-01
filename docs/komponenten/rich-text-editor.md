---
title: Rich Text Editor
description: Ein Eingabefeld für Text, den man beim Schreiben gestaltet – mit Überschriften, Listen und Links. Was dazugehört, wie man es bedient und wie es Barrieren vermeidet.
status: entwurf
platforms: [web, vue]
---

<script setup>
import RichTextEditorExample from '../.vitepress/theme/components/RichTextEditorExample.vue'
</script>

# <span lang="en">Rich Text Editor</span>

<p class="lead">Ein Rich Text Editor ist ein Eingabefeld für Text, den du beim Schreiben gestaltest. Du gibst jedem Abschnitt eine Überschrift, machst Listen und setzt Links. Der Text sieht dabei fast so aus wie später auf der Seite.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div class="field"><p class="field-label">Text des Beitrags</p><p class="field-hint">Gib jedem Abschnitt eine Überschrift.</p><div class="rich-text-editor" data-has-script><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input rich-text-editor-text" aria-invalid="false"><h2>Was in einen Alternativtext gehört</h2><p>Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.</p><ul><li>Bleib bei höchstens 80&nbsp;Zeichen.</li><li>Beginne nicht mit „Bild von“.</li><li>Nenne Namen nur mit Einverständnis.</li></ul><p>Mehr dazu steht im Abschnitt <a href="/marke/sprache#alternativtexte-fur-bilder">Alternativtexte für Bilder</a>.</p></div></div><details class="disclosure"><summary class="disclosure-title">Tastenkürzel</summary><div class="disclosure-content"></div></details></div></div><figcaption class="example-caption">Ein Rich Text Editor für einen Beitrag im Blog. Mit der Toolbar gestaltet man den Text darunter.</figcaption></figure>

## Wann verwenden

Nimm einen Rich Text Editor, wenn jemand einen längeren Text schreibt, den andere später auf einer Seite lesen. Beispiele sind ein Beitrag im Blog, die Beschreibung einer Veranstaltung und eine Anleitung. In solchen Texten findet man sich nur mit Überschriften, Listen und Links gut zurecht.

Ein Editor muss doppelt barrierefrei sein: Menschen mit Einschränkungen schreiben damit, und Menschen mit Einschränkungen lesen, was dabei entsteht. Beides fordern die Richtlinien des W3C für solche Programme und die europäische Norm EN&nbsp;301&nbsp;549 (siehe [Quellen](#quellen)).

## Wann nicht verwenden

- Für eine Nachricht, einen Kommentar oder einen Antrag genügt eine [Text Area](/komponenten/text-area). Dort muss man nichts Neues lernen, und sie funktioniert auch ohne JavaScript.
- Für eine einzelne Zeile, etwa den Titel des Beitrags, nimmst du ein [Text Field](/komponenten/text-field).
- Lange Dokumente, etwa eine Satzung oder ein Jahresbericht, entstehen in einem Textprogramm wie Word.
- Braucht ein Programm viel mehr Buttons, gibt es das [Ribbon](/komponenten/ribbon).
- In Apps für Android und iOS gibt es keinen Rich Text Editor. Die Textfelder von Jetpack Compose und SwiftUI ändern nur, wie Text aussieht. Von echten Überschriften und Listen steht in ihren Anleitungen nichts (Google 2026, Apple 2026). Wer unterwegs an einem Beitrag schreibt, öffnet die Website im Browser.

## Anatomie

1. Beschriftung (<span lang="en">label</span>), Hilfetext (<span lang="en">hint</span>) und bei einem Fehler auch Fehlermeldung (<span lang="en">error</span>) und Leiste am Rand (<span lang="en">bar</span>): wie in der [Anatomie des Text Fields](/komponenten/text-field#anatomie), auch in derselben Reihenfolge
2. [Toolbar](/komponenten/toolbar): Buttons, die den Text gestalten
3. Text (<span lang="en">text</span>): die Fläche, in die man schreibt. Sie wächst mit dem Text, und ihr Rahmen ist wie beim Text Field.
4. Sprunglink (<span lang="en">skip link</span>): „Zum Text springen“. Er steht vor allen Buttons. Man sieht ihn erst, wenn man mit der Tabulatortaste zu ihm kommt.
5. Tastenkürzel (<span lang="en">shortcuts</span>): eine [Disclosure](/komponenten/disclosure) unter dem Text. Sie nennt alle Tasten, die man sonst nur zufällig findet. Zeigen die Buttons nur Symbole, erklärt sie auch diese.
6. Dialog (<span lang="en">dialog</span>): fragt nach Adresse und Linktext, wenn jemand „Verlinken“ drückt

## Varianten

### Was der Text kann

Jeder Rich Text Editor hat diese sieben Buttons, in dieser Reihenfolge:

| Button | Wirkung | HTML |
| --- | --- | --- |
| „Rückgängig“, „Wiederholen“ | nimmt den letzten Schritt zurück oder stellt ihn wieder her | – |
| „Überschrift“ | macht aus jedem markierten Absatz eine Überschrift | `<h2>` |
| „Fett“ | hebt Wörter hervor | `<strong>` |
| „Verlinken“ | macht aus Wörtern einen Link | `<a href="…">` |
| „Liste“ | macht aus jedem markierten Absatz einen Punkt | `<ul>` |
| „Nummerierung“ | macht aus jedem markierten Absatz einen Schritt mit Nummer | `<ol>` |

Ist nichts markiert, gelten „Überschrift“, „Liste“ und „Nummerierung“ für den Absatz, in dem die blinkende Schreibmarke steht. „Fett“ gilt dann für die nächsten Wörter, die man schreibt.

Mehr als diese sieben Buttons braucht ein Beitrag selten. Zwei weitere sind möglich:

- „Unterüberschrift“ teilt einen langen Abschnitt (`<h3>`). Fehlt darüber eine Überschrift, ist der Button nicht verfügbar.
- „Englisch“ kennzeichnet Wörter in dieser Sprache (`<span lang="en">`). Dann können Screenreader sie richtig aussprechen (Erfolgskriterium 3.1.2). Nimm den Button dazu, sobald in deinen Texten englische Titel, Zitate oder Sätze vorkommen. Beim Schreiben sind die Wörter leicht getönt, auf der fertigen Seite sehen sie aus wie alle anderen.

<figure class="example"><div class="example-stage" inert><div class="field"><p class="field-label">Text des Beitrags</p><p class="field-hint">Gib jedem Abschnitt eine Überschrift.</p><div class="rich-text-editor" data-has-script><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, mit allen Buttons"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Unterüberschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Fett</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Englisch</label></div><div class="toolbar-group"><button type="button" class="button-secondary demo-focus">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input rich-text-editor-text" aria-invalid="false"><h2>Was in einen Alternativtext gehört</h2><p>Auf Englisch heißt er <span lang="en">alt text</span>.</p><h3>Bei einem Foto</h3><p>Nenne, was auf dem Foto wichtig ist.</p><h3>Bei einem Diagramm</h3><p>Nenne die Aussage. Alle Werte stehen in einer <span class="rich-text-editor-selection">Tabelle im Text</span>.</p></div></div><details class="disclosure"><summary class="disclosure-title">Tastenkürzel</summary><div class="disclosure-content"></div></details></div></div><figcaption class="example-caption">Alle neun Buttons. Der Fokus liegt auf „Verlinken“, und die markierten Wörter bleiben zu sehen. Als englisch gekennzeichnet ist „<span lang="en">alt text</span>“.</figcaption></figure>

Anderes fehlt mit Absicht:

- Schriften, Schriftgrößen, Farben und Ausrichtung gibt es nicht. Wie ein Text aussieht, bestimmt die Website. So sind alle Beiträge gleich gut lesbar.
- Unterstreichen kann man nichts, denn Unterstrichenes hält man für einen Link. Auch „Kursiv“ fehlt, weil Menschen mit Legasthenie kursive Schrift schwerer lesen (siehe [Hervorheben](/marke/typografie#hervorheben)). Buchtitel, die sonst kursiv sein dürfen, stehen hier in Anführungszeichen.
- Der Button heißt nur „Überschrift“, ohne Nummer. Ebene&nbsp;1 gehört dem Titel der Seite. Im Text beginnen die Überschriften deshalb mit Ebene&nbsp;2.
- Bilder fügt man nicht in den Text ein. Jedes Bild braucht einen Alternativtext, oft auch eine Bildunterschrift und eine Quelle. Dafür bekommt es im Formular eigene Felder.

### Wie die Toolbar aussieht

Auch die Toolbar eines Editors hat eine von [drei Formen](/komponenten/toolbar#drei-formen-der-toolbar). Du entscheidest auch, was ihre Buttons zeigen. In den Bildern oben stehen einzelne Buttons mit Wörtern. Viele Textprogramme zeigen stattdessen Symbole in einem Rahmen:

<figure class="example"><div class="example-stage" inert><div class="field"><p class="field-label">Text des Beitrags</p><p class="field-hint">Gib jedem Abschnitt eine Überschrift.</p><div class="rich-text-editor" data-has-script><div class="toolbar toolbar-in-frame" role="group" aria-label="Beispiel: Text gestalten, mit Symbolen in einem Rahmen"><div class="toolbar-group"><button type="button" class="button-secondary button-icon-only button-backward"><span class="icon icon-undo" aria-hidden="true"></span><span class="visually-hidden">Rückgängig</span></button><button type="button" class="button-secondary button-icon-only" aria-disabled="true"><span class="icon icon-redo" aria-hidden="true"></span><span class="visually-hidden">Wiederholen</span></button></div><div class="toolbar-group"><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-heading" aria-hidden="true"></span><span class="visually-hidden">Überschrift</span></label><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-bold" aria-hidden="true"></span><span class="visually-hidden">Fett</span></label></div><div class="toolbar-group"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-link" aria-hidden="true"></span><span class="visually-hidden">Verlinken</span></button></div><div class="toolbar-group"><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked><span class="icon icon-list" aria-hidden="true"></span><span class="visually-hidden">Liste</span></label><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-list-numbered" aria-hidden="true"></span><span class="visually-hidden">Nummerierung</span></label></div></div><div class="field-input rich-text-editor-text" aria-invalid="false"><h2>Was in einen Alternativtext gehört</h2><p>Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.</p><ul><li>Bleib bei höchstens 80&nbsp;Zeichen.</li><li>Beginne nicht mit „Bild von“.</li><li>Nenne Namen nur mit Einverständnis.</li></ul><p>Mehr dazu steht im Abschnitt <a href="/marke/sprache#alternativtexte-fur-bilder">Alternativtexte für Bilder</a>.</p></div></div><details class="disclosure"><summary class="disclosure-title">Symbole und Tastenkürzel</summary><div class="disclosure-content"></div></details></div></div><figcaption class="example-caption">Derselbe Text wie im ersten Beispiel, mit Symbolen in einem Rahmen. „Liste“ ist eingeschaltet.</figcaption></figure>

| Auf den Buttons | Gut, wenn | Schwäche |
| --- | --- | --- |
| Wörter | viele Menschen nur ab und zu etwas schreiben | Die Toolbar braucht zwei Zeilen, auf einem Smartphone drei oder vier. |
| Symbole | dieselben Menschen oft schreiben, etwa in einer Redaktion | Wer ein Symbol nicht kennt, muss seinen Namen erst suchen. |
| Symbole und Wörter | manche sich eher Symbole merken und andere eher Wörter | Die Toolbar braucht drei Zeilen, auf einem Smartphone vier bis sechs. Dieser Platz fehlt dem Text. |

- Im Zweifel nimm Wörter. Mit ihnen kommen auch Menschen zurecht, die selten schreiben. Symbole mit Wörtern sind noch einfacher, brauchen hier aber mindestens drei Zeilen.
- „Englisch“ behält immer sein Wort, denn dafür gibt es kein bekanntes Symbol.
- Zeigen die Buttons nur Symbole, heißt die Disclosure unter dem Text „Symbole und Tastenkürzel“. In ihrer Liste steht vor dem Namen jedes Buttons sein Symbol. Das hilft auf Touchscreens, denn dort erscheint kein [Tooltip](/komponenten/tooltip).

### Links

<figure class="example"><div class="example-stage" inert><div class="demo-window"><div class="demo-window-page stack"><div class="form"><div class="field"><p class="field-label">Text des Beitrags</p><p class="field-hint">Gib jedem Abschnitt eine Überschrift.</p><div class="rich-text-editor" data-has-script><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, hinter dem Dialog"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input rich-text-editor-text" aria-invalid="false"><h2>Was in einen Alternativtext gehört</h2><p>Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.</p><ul><li>Bleib bei höchstens 80&nbsp;Zeichen.</li><li>Beginne nicht mit „Bild von“.</li><li>Nenne Namen nur mit Einverständnis.</li></ul><h2>Bei einem Foto</h2><p>Nenne, was auf dem Foto wichtig ist. Der Screenreader sagt schon, dass ein Bild folgt.</p><h2>Bei einem Diagramm</h2><p>Nenne die Aussage, nicht jeden Wert.</p><p>Mehr dazu steht im Abschnitt <a href="/marke/sprache#alternativtexte-fur-bilder">Alternativtexte für Bilder</a>.</p></div></div><details class="disclosure"><summary class="disclosure-title">Tastenkürzel</summary><div class="disclosure-content"></div></details></div></div></div><div class="dialog"><p class="dialog-title">Link ändern</p><div class="form"><div class="field"><label class="field-label" for="bild-adresse">Adresse der Seite</label><p class="field-hint" id="bild-adresse-hint">Zum Beispiel https://w3.org/</p><input class="field-input" id="bild-adresse" type="text" inputmode="url" autocomplete="off" value="/marke/sprache#alternativtexte-fur-bilder" aria-required="true" aria-invalid="false" aria-describedby="bild-adresse-hint"></div><div class="field"><label class="field-label" for="bild-linktext">Linktext</label><p class="field-hint" id="bild-linktext-hint">Diese Wörter werden zum Link. Nenne das Ziel, etwa „Programm des Sommerfests“.</p><input class="field-input" id="bild-linktext" type="text" autocomplete="off" value="Alternativtexte für Bilder" aria-required="true" aria-invalid="false" aria-describedby="bild-linktext-hint"></div><div class="actions"><button class="button" type="button">Link ändern</button><button class="button-secondary" type="button">Abbrechen</button><button class="button-quiet" type="button">Link entfernen</button></div></div></div></div></div><figcaption class="example-caption">Der Dialog für einen Link, der schon im Text steht. Bei einem neuen Link fehlt „Link entfernen“.</figcaption></figure>

„Verlinken“ öffnet einen [Dialog für eine kleine Aufgabe](/komponenten/dialog#eine-kleine-aufgabe). Er hat zwei Felder:

- In das erste kommt die Adresse. Fehlt vorn `https://`, setzt das Skript es davor. Eine Adresse, die mit `/` oder `#` beginnt, bleibt so: Sie führt zu einer Seite oder einer Stelle der eigenen Website. Vor eine E-Mail-Adresse kommt `mailto:`.
- In das zweite kommt der Linktext. Hat jemand Wörter markiert, stehen sie schon darin. Markieren muss man aber nichts, denn das ist mühsam, wenn die Hand zittert.

Steht die Schreibmarke schon in einem Link, heißt der Dialog „Link ändern“, und es gibt einen dritten Button: „Link entfernen“. Die alte Adresse ist dann schon markiert. Wer eine neue einfügt, ersetzt sie damit.

### Wo ein Rich Text Editor stehen darf

Er steht in einem Formular auf dem Hintergrund der Seite, nie auf einem Band, in einer Card oder in einer Notice. Auch in einem Dialog steht kein Editor, denn dort ist für lange Texte zu wenig Platz.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite | wie andere Eingabefelder, höchstens 612&#8239;px (38,25&#8239;rem) |
| Höhe des Textes | mindestens zehn Zeilen, bei normaler Schrift etwa 315&#8239;px. Danach wächst die Fläche mit dem Text. |
| Toolbar | siehe [Größen und Abstände der Toolbar](/komponenten/toolbar#größen-und-abstände) |
| Rahmen | 2&#8239;px, mit geraden Ecken. Zwischen Toolbar und Text steht dieselbe Linie. |
| Innenabstand | 12&#8239;px an den Seiten, wie beim Text Field, und 16&#8239;px oben und unten |
| Überschrift | 28&#8239;px. Auf der fertigen Seite ist sie größer. Darüber bleiben 32&#8239;px frei, darunter 8&#8239;px. |
| Unterüberschrift | 22&#8239;px. Darüber bleiben 24&#8239;px frei, darunter 8&#8239;px. |
| Abstand zwischen zwei Absätzen | 20&#8239;px |
| Abstand vom Text zu „Tastenkürzel“ | 16&#8239;px |

In einem Fenster unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, wird die Toolbar enger. Auch der Text beginnt dort näher am Rahmen, 8&#8239;px davon entfernt.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | wie im ersten Beispiel |
| Fokus im Text | Der Fokusrahmen liegt innen an den Rändern des Textes. Außen läge ein Teil davon unter der Toolbar. |
| Fokus in der Toolbar | Der Button hat den Fokusrahmen. Was im Text markiert ist, bleibt grau hinterlegt. |
| Fehler | Rahmen, Fehlermeldung und die Leiste am Rand haben die Farbe für Fehler. Die Meldung steht über der Toolbar. |

<figure class="example"><div class="example-stage" inert><div class="demo-toolbar-reason"><div class="field"><p class="field-label">Text des Beitrags</p><p class="field-hint">Gib jedem Abschnitt eine Überschrift.</p><div class="rich-text-editor" data-has-script><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, in einer Überschrift"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked aria-disabled="true">Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input rich-text-editor-text demo-focus" aria-invalid="false"><h2>Was in einen Alternativtext gehört<span class="demo-caret"></span></h2><p>Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.</p></div></div><details class="disclosure"><summary class="disclosure-title">Tastenkürzel</summary><div class="disclosure-content"></div></details></div><div class="popover popover-reason">Überschriften sind immer fett.</div></div></div><figcaption class="example-caption">Der Fokus liegt im Text, und die Schreibmarke steht in einer Überschrift. Ein Popover nennt den Grund, warum „Fett“ dort nicht verfügbar ist.</figcaption></figure>

<figure class="example"><div class="example-stage" inert><div class="field"><p class="field-label">Text des Beitrags</p><p class="field-hint">Gib jedem Abschnitt eine Überschrift.</p><p class="field-error">Fehler: Schreib den Text des Beitrags.</p><div class="rich-text-editor" data-has-script><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, nach einem Fehler"><div class="toolbar-group"><button type="button" class="button-secondary button-backward" aria-disabled="true">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input rich-text-editor-text" aria-invalid="true"><p><br></p></div></div><details class="disclosure"><summary class="disclosure-title">Tastenkürzel</summary><div class="disclosure-content"></div></details></div></div><figcaption class="example-caption">Jemand hat das Formular ohne Text abgeschickt. Die Fehlermeldung steht vor der Toolbar.</figcaption></figure>

Einen nicht verfügbaren oder schreibgeschützten Editor gibt es nicht. Wer einen Text nicht ändern darf, sieht ihn als gewöhnlichen Text auf der Seite.

### Dunkler Modus, Kontrastmodi und Druck

- Die Toolbar sieht aus wie [jede Toolbar in diesen Modi](/komponenten/toolbar#dunkler-modus-kontrastmodi-und-druck), der Rahmen wie bei [jedem Text Field in diesen Modi](/komponenten/text-field#dunkler-modus-kontrastmodi-und-druck). Nur in den Kontrastmodi von Windows behält er seine Farbe, wenn der Fokus im Text steht.
- Wer mehr Kontrast eingestellt hat, sieht markierte Wörter auf Blau statt auf Grau, wenn der Fokus auf einem Button liegt.
- In den Kontrastmodi von Windows haben diese Wörter die Farben, die das System für Markiertes vorsieht.
- Auf Papier steht der ganze Text im Rahmen, ohne Toolbar und Tastenkürzel.

## Verhalten

<p class="example-with-script">Hier kannst du einen Rich Text Editor ausprobieren. Mach aus der ersten Zeile eine Überschrift und aus den drei kurzen Sätzen eine Liste. Gespeichert wird nichts. Ganz oben wählst du, wie die Toolbar aussieht. Auf einer Website gibt es diese Auswahl nicht.</p>

<figure class="example example-with-script"><div class="example-stage vp-raw"><RichTextEditorExample /></div><figcaption class="example-caption">Derselbe Text wie im ersten Beispiel, aber noch nicht gestaltet. Alles lässt sich mit „Rückgängig“ zurücknehmen.</figcaption></figure>

### Schreiben

- Die Eingabetaste beginnt einen neuen Absatz, in einer Liste den nächsten Punkt. Drückt man sie in einem leeren Punkt noch einmal, endet die Liste. Nach einer Überschrift geht es mit gewöhnlichem Text weiter.
- Umschalt+<wbr>Eingabetaste beginnt nur eine neue Zeile im selben Absatz, etwa in einer Anschrift.
- Klickt jemand auf einen Button, bleibt der Fokus im Text, und markierte Wörter bleiben markiert. So kann man gleich weiterschreiben.
- Überschriften sind immer fett. Steht die Schreibmarke in einer Überschrift, ist „Fett“ nicht verfügbar. Drückt man den Button trotzdem, nennt ein Popover den Grund.
- Was ein Button geändert hat, nimmt „Rückgängig“ einzeln wieder zurück, auch wenn jemand mehrere Buttons schnell nacheinander drückt.
- „Rückgängig“ und „Wiederholen“ führen zu der Stelle, die sie ändern. Dort steht danach auch die Schreibmarke. Drückt jemand einen der beiden Buttons, bleibt die Toolbar im Fenster, wo sie ist. So kann man gleich noch einmal drücken. Hat unter der Toolbar keine Zeile Platz, bleibt die ganze Seite stehen.
- Beim Schreiben verwandelt sich nichts von selbst. Aus „1.&nbsp;Januar“ am Anfang eines Absatzes wird also keine Liste.
- Die Rechtschreibprüfung des Browsers bleibt an.
- Lass die Website den Text alle paar Sekunden als Entwurf speichern, solange jemand schreibt. Dann geht nichts verloren, wenn die Verbindung abbricht oder die Sitzung endet.

### Die Toolbar bleibt sichtbar

<figure class="example"><div class="example-stage" inert><div class="demo-scrolled"><div class="field"><div class="rich-text-editor" data-has-script><div class="toolbar" role="group" aria-label="Beispiel: Text gestalten, in einem langen Text"><div class="toolbar-group"><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Fett</label></div><div class="toolbar-group"><button type="button" class="button-secondary">Verlinken</button></div><div class="toolbar-group"><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></div></div><div class="field-input rich-text-editor-text" aria-invalid="false"><p>Ein Alternativtext ersetzt das Bild für Menschen, die es nicht sehen. Er sagt, was das Bild in diesem Zusammenhang mitteilt. Er beschreibt nicht jedes Detail.</p><h2>Bei einem Foto</h2><p>Nenne, was auf dem Foto wichtig ist. Beginne nicht mit „Bild von“. Der Screenreader sagt schon, dass ein Bild folgt.</p><h2>Bei einem Diagramm</h2><p>Nenne die Aussage, nicht jeden Wert. Die Werte stehen im Text daneben oder in einer Tabelle. So findet sie auch, wer das Diagramm sieht.</p></div></div></div></div></div><figcaption class="example-caption">Der obere Teil eines hohen Fensters. Jemand hat ein Stück gescrollt: Beschriftung und Hilfetext sind nicht mehr zu sehen, die Toolbar schon.</figcaption></figure>

In einem langen Text bleibt die Toolbar oben im Fenster stehen. So ist der Weg vom Text zu den Buttons kurz. Wer den Bildschirm stark vergrößert, sieht oft nur eines von beiden und muss ständig hin und her (Lee und andere 2021).

Die Toolbar bleibt nur stehen, wenn alle drei Bedingungen erfüllt sind:

- Das Fenster ist mindestens 40&#8239;rem hoch, bei normaler Schrift 640&#8239;px.
- Die Toolbar braucht höchstens ein Viertel der Höhe des Fensters. Vergrößert jemand die Seite mit zwei Fingern, zählt die Höhe der vergrößerten Toolbar. Eine Tastatur auf dem Bildschirm zählt nicht mit.
- Es scrollt die ganze Seite und nicht nur ein Teil von ihr. In so einem Teil läge die Toolbar beim Schreiben oft über der Zeile mit der Schreibmarke.

Sonst scrollt die Toolbar mit dem Text weg, zum Beispiel auf den meisten Smartphones, wenn die Buttons Wörter zeigen. In keinem Fall verdeckt sie die Zeile, in der jemand schreibt.

### Einfügen

Fügt jemand Text aus Word, aus PowerPoint oder von einer Website ein, bleiben Überschriften, Listen, Links und fette Wörter erhalten. Alles andere fällt weg, zum Beispiel Schriften, Farben und leere Absätze. Dabei gilt:

- Kommentare aus Word und durchgestrichene Wörter kommen nicht mit. So landet nichts davon aus Versehen auf der Website.
- Die höchste Ebene von Überschriften im kopierten Text wird zu „Überschrift“ (Ebene&nbsp;2), jede andere zu „Unterüberschrift“ (Ebene&nbsp;3). Fehlt der Button „Unterüberschrift“, ist „Überschrift“ bei beiden Ebenen eingeschaltet.
- Aus einer Liste, in der noch eine Liste steckt, wird eine einzige Liste.
- Aus jeder Zeile einer Tabelle wird ein Absatz. Zwischen den Zellen stehen Semikolons.
- Eine Web- oder E-Mail-Adresse wird zum Link. Sind gerade Wörter markiert, bleiben die Wörter stehen und führen zu dieser Adresse. Sind mehrere Absätze oder eine alte Adresse markiert, tritt die neue Adresse an ihre Stelle.
- Die Kennzeichnung für englische Wörter kommt nicht mit. Word und andere Programme setzen sie oft von selbst, und sie stimmt nicht immer.
- Bilder und andere Dateien kommen nicht mit. Bilder lädt man in den Feldern hoch, die es im Formular dafür gibt. Wer einen Screenreader nutzt, hört beim Einfügen, wie viele Bilder oder Dateien fehlen.

### Ältere Texte

Ein Text aus einem anderen Editor kann etwas enthalten, das unser Editor nicht kennt. Ändert und speichert jemand so einen Text, geht etwas davon verloren:

- Bilder verschwinden.
- Von Tabellen und Zitaten bleiben nur die Wörter.
- Nummerierungen beginnen wieder bei 1.
- Links zu einer Stelle im selben Text finden diese Stelle nicht mehr.

Davor warnt eine [Notice](/komponenten/notice) über der Toolbar. Im Editor sieht man schon, was übrig bleibt. Dafür gilt dasselbe wie beim [Einfügen](#einfügen), nur die Kennzeichnung für andere Sprachen bleibt erhalten. Bis jemand etwas ändert und speichert, bleibt der gespeicherte Text, wie er war. Das gilt auch, wenn jemand alle Änderungen wieder zurücknimmt.

### Vor dem Veröffentlichen

Manche Barrieren kann ein Programm finden. Die Website sollte deshalb nachfragen, bevor sie einen Text veröffentlicht. Der Editor bringt diese Fragen nicht mit. Wer die Website programmiert, baut sie ein:

- Ein ganzer Absatz ist fett: „Soll das eine Überschrift sein?“
- Der Text ist lang und hat keine einzige Überschrift: „Welche Abschnitte hat der Text?“
- Über einer Unterüberschrift fehlt die Überschrift: „Zu welchem Abschnitt gehört dieser Teil?“
- Ein Linktext heißt „hier“ oder „mehr“, oder er ist nur eine Adresse: „Wohin führt der Link?“
- Mehrere Zeilen beginnen mit einem Strich: „Soll das eine Liste sein?“

<figure class="example"><div class="example-stage" inert><div class="notice notice-info"><p class="notice-label">Hinweis</p><p class="notice-title">Dein Beitrag ist noch nicht veröffentlicht.</p><p>Sieh dir vorher diese drei Stellen an:</p><ul class="link-list" role="list"><li><a href="#nicht-so-titel">Soll „Was in einen Alternativtext gehört“ eine Überschrift sein?</a></li><li><a href="#nicht-so-liste">Sollen die drei Zeilen mit Strichen eine Liste sein?</a></li><li><a href="#nicht-so-link">Wohin führt der Link „hier“?</a></li></ul><div class="actions"><button type="button" class="button-secondary">Trotzdem veröffentlichen</button></div></div></div><figcaption class="example-caption">Fragen zu einem Text, den jemand veröffentlichen will.</figcaption></figure>

Der Text zu diesen Fragen steht weiter unten, im Abschnitt [So und nicht so](#so-und-nicht-so) unter „Nicht so“.

Die Fragen stehen in einer Notice am Anfang des Formulars, wo nach Fehlern die [Error Summary](/komponenten/error-summary) steht. Wie diese hat auch die Notice `tabindex="-1"` und bekommt nach dem Absenden den Fokus. Jede Frage ist ein Link. Er führt zu der Stelle im Text und markiert sie. Dann genügt ein Druck auf einen Button wie „Überschrift“.

Es sind Fragen, keine Fehlermeldungen. Mit „Trotzdem veröffentlichen“ kommt der Text so auf die Seite, wie er ist, denn auch ein Programm irrt sich.

Solche Fragen helfen. In einem Versuch machten zwölf Menschen dasselbe Dokument mit vier Programmen. Fragte das Programm beim Schreiben nach, erreichten die Dokumente im Mittel 72&#8239;% der Punkte für Barrierefreiheit, sonst nur 31&#8239;%. Echte Überschriften setzte in den anderen Programmen nur einer der zwölf (Scott 2006).

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Text ist ein Eingabefeld mit mehreren Zeilen (`role="textbox"`, `aria-multiline="true"`). Seinen Namen bekommt er von der Beschriftung, seine Beschreibung von Hilfetext und Fehlermeldung.
- Überschriften, Listen und Links sind schon beim Schreiben echte HTML-Elemente. Deshalb können Screenreader sie im Text nennen.
- Dass Wörter fett sind, sagt NVDA nur, wenn man es einstellt (NV Access 2026). Dass etwas wichtig ist, sagst du deshalb auch mit Worten, etwa mit „Wichtig:“ am Anfang.
- Drückt jemand „Fett“ mit der Maus oder mit Strg+B, bleibt der Fokus im Text. Dann schreibt das Skript in eine unsichtbare Zeile der Toolbar, was sich geändert hat. Screenreader lesen sie vor: „‚Fett‘ ist eingeschaltet.“
- Nach „Rückgängig“ und „Wiederholen“ stehen dort auch die Wörter an der geänderten Stelle, höchstens zwölf: „Hier steht jetzt: Ein Alternativtext sagt …“
- Diese Sätze haben wir im Dezember 2026 mit Orca&nbsp;48, einem Screenreader für Linux, in Chrome und Firefox geprüft, mit anderen Screenreadern noch nicht.

### Tastatur

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | verlässt den Text und geht zum nächsten Element |
| Umschalt+<wbr>Tabulatortaste | geht vom Text zum letzten Button der Toolbar |
| Alt+F10 | geht vom Text zum ersten Button und wieder zurück |
| Escape-Taste in der Toolbar | geht zurück in den Text. Ein offenes Popover oder ein offener Tooltip schließt sich beim ersten Druck, und erst der zweite führt in den Text. |
| Eingabetaste | beginnt einen neuen Absatz, in einer Liste den nächsten Punkt. In einem leeren Punkt beendet sie die Liste. |
| Umschalt+<wbr>Eingabetaste | beginnt eine neue Zeile im selben Absatz |
| Strg+Z | „Rückgängig“ |
| Strg+Y oder Strg+Umschalt+Z | „Wiederholen“ |
| Umschalt+Alt+2 | „Überschrift“ |
| Strg+B | „Fett“ |
| Strg+K | „Verlinken“ |
| Strg+Umschalt+8, Strg+Umschalt+7 | „Liste“ und „Nummerierung“ |

Auf dem Mac nimmst du statt Strg die Befehlstaste und statt Alt die Wahltaste. Eine Überschrift machst du dort mit Befehlstaste+<wbr>Wahltaste+2. Für F10 brauchst du oft zusätzlich die Taste fn. In Safari erreicht die Tabulatortaste Buttons erst nach einer Einstellung (siehe [Tabulatortaste in Safari](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac)).

- Die Tabulatortaste rückt nichts ein. Sonst käme man mit ihr nicht mehr aus dem Text heraus (Erfolgskriterium 2.1.2). Listen in Listen gibt es deshalb nicht.
- Zurück im Text ist die Schreibmarke an derselben Stelle wie vorher.
- Zeigen die Buttons nur Symbole, ist nach Alt+F10 der Tooltip des ersten Buttons zu sehen. Die Escape-Taste führt dann erst beim zweiten Druck zurück. Nenne in der Liste unter dem Text deshalb nur Alt+F10.
- In vielen Programmen macht Strg+Alt+2 eine Überschrift. Auf deutschen Tastaturen schreibt man damit aber das Zeichen „²“, deshalb gibt es hier Umschalt+Alt+2.
- Mit Alt+F10 kommt man auch in anderen Editoren zur Toolbar, etwa in CKEditor. Auf manchen Computern hat Alt+F10 schon eine andere Aufgabe, zum Beispiel unter Linux. Dann hilft Umschalt+<wbr>Tabulatortaste.

### Zielgröße

Alle Buttons sind mindestens 44&#8239;×&#8239;44&#8239;px groß (Erfolgskriterium 2.5.5). Ein Klick auf die Beschriftung setzt den Fokus in den Text.

### Kontraste

Die Buttons haben die [Kontraste der Toolbar](/komponenten/toolbar#kontraste). Rahmen, Hilfetext und Fehlermeldung haben die [Kontraste des Text Fields](/komponenten/text-field#kontraste). Dazu kommt, was im Text getönt ist:

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Markierte Wörter, wenn der Fokus auf einem Button liegt | hell | 8,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Markierte Wörter, wenn der Fokus auf einem Button liegt | dunkel | 8,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Englische Wörter, auch in einem Link | hell | 11,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Englische Wörter, auch in einem Link | dunkel | 10,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

Beide Tönungen heben sich nur wenig vom Hintergrund ab. Wer mehr Kontrast eingestellt hat, sieht Markiertes deshalb auf Blau, das sich mit mindestens 10&#8239;:&#8239;1 abhebt. Ob ein Wort englisch ist, zeigt auch der Button „Englisch“, sobald die Schreibmarke darin steht.

### Fertige Editoren prüfen

Viele Redaktionssysteme bringen einen eigenen Editor mit. Prüf ihn mit diesen Fragen, bevor du dich für ein System entscheidest:

- Erreichst du alle Buttons mit der Tastatur, und kommst du mit ihr auch wieder aus dem Text heraus?
- Sagt ein Screenreader, wie jeder Button heißt und ob er eingeschaltet ist?
- Entstehen echte Überschriften und Listen, oder sieht der Text nur so aus?
- Kannst du Schriften, Farben und Ausrichtung abschalten?
- Kannst du alles bedienen, wenn du die Seite auf 400&#8239;% vergrößerst?
- Fragt das Programm bei jedem Bild nach dem Alternativtext? Ein Vorschlag von einer KI sollte nicht schon im Feld stehen: Zwölf Menschen schrieben damit schlechtere Alternativtexte als ohne (Mack und andere 2021).

Verlass dich nicht auf Prüfprogramme allein. Eines hielt den neueren Editor von WordPress für barrierefrei. In einem Versuch mit drei Menschen, die blind sind oder sehr wenig sehen, hatte dieser Editor aber zehn schwere Barrieren, der ältere nur vier (Vera-Amaro und Rojano-Cáceres 2025).

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: alle [Erfolgskriterien des Text Fields](/komponenten/text-field#angestrebte-erfolgskriterien) außer 1.3.5 und 3.3.8 und alle [Erfolgskriterien der Toolbar](/komponenten/toolbar#angestrebte-erfolgskriterien), dazu 2.1.2 Keine Tastaturfalle, 2.4.1 Blöcke umgehen, 2.4.4 Linkzweck (im Kontext), 3.1.2 Sprache von Teilen und 3.2.5 Änderung auf Anfrage.

ATAG&nbsp;2.0, die Richtlinien für Programme, mit denen man Inhalte macht: A.2.2.2 (Gestaltung des Textes erkennen), A.3.1.1 bis A.3.1.3 und A.3.1.6 (Tastatur), A.4.1.1 und A.4.1.3 (Rückgängig), B.1.2.2 (Einfügen), B.2.1.1 und B.2.2.1 (barrierefreie Möglichkeiten). Für zwei Aufgaben sorgt die Website: Sie speichert Entwürfe (A.3.2.1, A.3.2.4), und sie fragt vor dem Veröffentlichen nach (B.3.1.1 bis B.3.1.3, B.3.2.1).

3.1.2 und B.2.1.1 erfüllt der Editor nur für englische Wörter. Wörter in anderen Sprachen kann man in ihm nicht kennzeichnen.

## Inhaltliche Richtlinien

- Die Beschriftung sagt, um welchen Text es geht: „Text des Beitrags“, nicht „Editor“ oder „Inhalt“.
- Der Hilfetext erinnert an das, was viele vergessen: „Gib jedem Abschnitt eine Überschrift.“
- Die Buttons heißen überall gleich, auch wenn man nur ihre Symbole sieht. Screenreader, Tooltip und die Liste unter dem Text nennen diese Namen.
- Sätze für Screenreader sind kurz und sagen, wie es jetzt ist: „‚Liste‘ ist ausgeschaltet.“

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="field-input rich-text-editor-text"><h2>Was in einen Alternativtext gehört</h2><p>Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.</p><ul><li>Bleib bei höchstens 80&nbsp;Zeichen.</li><li>Beginne nicht mit „Bild von“.</li><li>Nenne Namen nur mit Einverständnis.</li></ul><p>Mehr dazu steht im Abschnitt <a href="/marke/sprache#alternativtexte-fur-bilder">Alternativtexte für Bilder</a>.</p></div><p>Ein Screenreader findet eine Überschrift, eine Liste mit drei Punkten und den Link „Alternativtexte für Bilder“.</p></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="field-input rich-text-editor-text"><p id="nicht-so-titel"><strong>Was in einen Alternativtext gehört</strong></p><p>Ein Alternativtext sagt, was ein Bild an dieser Stelle mitteilt. Er beschreibt nicht jedes Detail.</p><p id="nicht-so-liste">– Bleib bei höchstens 80&nbsp;Zeichen.<br>– Beginne nicht mit „Bild von“.<br>– Nenne Namen nur mit Einverständnis.</p><p>Mehr dazu steht <a id="nicht-so-link" href="/marke/sprache#alternativtexte-fur-bilder">hier</a>.</p></div><p>Ein Screenreader findet keine Überschrift und keine Liste, nur einen Link mit dem Namen „hier“.</p></div></div></div><figcaption class="example-caption">Zweimal derselbe Text. Bei „So“ sind Überschrift und Liste echt, und der Link nennt sein Ziel. „Nicht so“ sieht nur ähnlich aus.</figcaption></figure>

Mit den Augen findet man sich in beiden Texten zurecht. Wer einen Screenreader nutzt, springt oft von Überschrift zu Überschrift oder von Link zu Link. Das hilft nur bei „So“.

| So | Nicht so |
| --- | --- |
| „Überschrift“ für jeden Abschnitt | Ein fetter Absatz, der aussieht wie eine Überschrift |
| Sieben Buttons, etwa für Überschriften, Listen und Links | Dreißig Buttons für Schriften, Farben und Ausrichtung |
| Die Tabulatortaste verlässt den Text | Die Tabulatortaste rückt ein, und man sitzt fest |
| Beim Einfügen bleibt, was der Text bedeutet | Beim Einfügen kommen fremde Schriften und Farben mit |
| Fragen, bevor der Text veröffentlicht wird | Eine Liste von Fehlern, wenn der Text schon online ist |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Dazu brauchst du die [Klassen des Text Fields](/komponenten/text-field#schnittstelle-css-klassen), die [Klassen der Toolbar](/komponenten/toolbar#schnittstelle-css-klassen), die [Klassen der Disclosure](/komponenten/disclosure#schnittstelle-css-klassen) und die [Klassen des Dialogs](/komponenten/dialog#schnittstelle-css-klassen).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.rich-text-editor` | Um Toolbar und Text: Beide bilden einen Kasten, und die Toolbar bleibt oben stehen, wo genug Platz ist. |
| `data-command` | Auf jedem Button und auf dem `<input>` jedes Toggle Buttons: was er bewirkt, etwa `bold` |
| `.toolbar-skip` | Auf dem Link vor allen Buttons, der zum Text führt |
| `.rich-text-editor-text` | Die Fläche, in die man schreibt. Das Skript legt sie an und gibt ihr die `id` und alle `aria-*`-Attribute der Text Area. |
| `.rich-text-editor-selection` | Markierte Wörter, solange der Fokus nicht im Text ist. Auch diese Klasse setzt das Skript. |
| `.shortcut-list` | Auf dem `<dl>` mit den Tastenkürzeln: Neben jeder Wirkung stehen ihre Tasten, in einer Spalte unter 20&#8239;rem Breite darunter. Vor der Wirkung kann ein Symbol stehen, dann stehen die Tasten schon unter 22&#8239;rem darunter. |

Im HTML steht eine Text Area. Darin steht der Text als HTML, und das Skript setzt den Editor an ihre Stelle. Schickt jemand das Formular ab, schickt die Text Area den Text mit.

```html
<div class="field">
  <label
    class="field-label"
    id="beitrag-label"
    for="beitrag">
    Text des Beitrags
  </label>
  <p class="field-hint" id="beitrag-hint">
    Gib jedem Abschnitt eine Überschrift.
  </p>
  <div
    class="notice notice-warning"
    id="beitrag-warning"
    hidden>
    <p class="notice-label">Achtung</p>
    <p class="notice-title">
      Nicht alles aus diesem Text passt in den Editor.
    </p>
    <p>
      Der Editor kennt zum Beispiel keine Bilder, Tabellen
      und Zitate. Wenn du den Text änderst und speicherst,
      verschwinden die Bilder. Von Tabellen und Zitaten
      bleiben nur die Wörter.
    </p>
  </div>
  <div class="rich-text-editor">
    <div
      class="toolbar"
      role="group"
      aria-label="Text gestalten">
      <a class="toolbar-skip" href="#beitrag">
        Zum Text springen
      </a>
      <div class="toolbar-group">
        <button
          type="button"
          class="button-secondary button-backward"
          data-command="undo"
          aria-disabled="true"
          aria-describedby="undo-grund">
          Rückgängig
        </button>
        <div
          class="popover popover-reason"
          popover
          id="undo-grund">
          Es gibt nichts rückgängig zu machen.
        </div>
        <button
          type="button"
          class="button-secondary"
          data-command="redo"
          aria-disabled="true"
          aria-describedby="redo-grund">
          Wiederholen
        </button>
        <div
          class="popover popover-reason"
          popover
          id="redo-grund">
          Es gibt nichts zu wiederholen.
        </div>
      </div>
      <div class="toolbar-group">
        <label
          class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox"
            data-command="heading">
          Überschrift
        </label>
        <label
          class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox"
            data-command="bold">
          Fett
        </label>
        <div
          class="popover popover-reason"
          popover
          id="fett-grund">
          Überschriften sind immer fett.
        </div>
      </div>
      <div class="toolbar-group">
        <button
          type="button"
          class="button-secondary"
          data-command="link"
          command="show-modal"
          commandfor="link-dialog">
          Verlinken
        </button>
      </div>
      <div class="toolbar-group">
        <label
          class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox"
            data-command="list">
          Liste
        </label>
        <label
          class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox"
            data-command="numbers">
          Nummerierung
        </label>
      </div>
      <p class="visually-hidden" role="status"></p>
    </div>
    <textarea
      class="field-input"
      id="beitrag"
      name="beitrag"
      rows="10"
      aria-required="true"
      aria-invalid="false"
      aria-describedby="beitrag-hint"
    >&lt;p&gt;Jedes Bild braucht einen Text.&lt;/p&gt;</textarea>
  </div>
  <details class="disclosure">
    <summary class="disclosure-title">Tastenkürzel</summary>
    <div class="disclosure-content">
      <dl class="shortcut-list">
        <div>
          <dt>Rückgängig</dt>
          <dd>Strg+Z</dd>
        </div>
        <div>
          <dt>Wiederholen</dt>
          <dd>Strg+Y oder Strg+<wbr>Umschalt+Z</dd>
        </div>
        <div>
          <dt>Überschrift</dt>
          <dd>Umschalt+<wbr>Alt+2</dd>
        </div>
        <div>
          <dt>Fett</dt>
          <dd>Strg+B</dd>
        </div>
        <div>
          <dt>Verlinken</dt>
          <dd>Strg+K</dd>
        </div>
        <div>
          <dt>Liste</dt>
          <dd>Strg+<wbr>Umschalt+8</dd>
        </div>
        <div>
          <dt>Nummerierung</dt>
          <dd>Strg+<wbr>Umschalt+7</dd>
        </div>
        <div>
          <dt>Zu den Buttons</dt>
          <dd>Alt+F10</dd>
        </div>
        <div>
          <dt>Zurück in den Text</dt>
          <dd>Alt+F10 oder Escape-Taste</dd>
        </div>
        <div>
          <dt>Neue Zeile im selben Absatz</dt>
          <dd>Umschalt+<wbr>Eingabetaste</dd>
        </div>
        <div>
          <dt>Liste beenden</dt>
          <dd>Eingabetaste in einem leeren Punkt</dd>
        </div>
      </dl>
      <p>
        Auf dem Mac nimmst du statt Strg die Befehlstaste
        und statt Alt die Wahltaste. „Überschrift“ ist dort
        Befehlstaste+<wbr>Wahltaste+2. Für F10 brauchst du
        oft zusätzlich die Taste fn.
      </p>
    </div>
  </details>
</div>
```

- Für „Unterüberschrift“ und „Englisch“ kommt je ein Toggle Button in die zweite Gruppe, mit `data-command="subheading"` und `data-command="english"`.
- Hinter „Unterüberschrift“ steht wie hinter „Fett“ ein Popover mit dem Grund: „Über diesem Absatz fehlt noch eine Überschrift.“
- Die verborgene Notice warnt, wenn aus einem [älteren Text](#ältere-texte) etwas wegfiele. Ihre `id` ist die der Text Area mit dem Zusatz `-warning`.

Der Dialog steht außerhalb des Formulars, am besten am Ende von `<main>`. Auch mehrere Editoren auf einer Seite brauchen nur einen:

```html
<dialog
  class="dialog"
  id="link-dialog"
  aria-labelledby="link-titel">
  <h2 class="dialog-title" id="link-titel">Link einfügen</h2>
  <form class="form" novalidate>
    <div class="field">
      <label class="field-label" for="link-adresse">
        Adresse der Seite
      </label>
      <p class="field-hint" id="link-adresse-hint">
        Zum Beispiel https://w3.org/
      </p>
      <p
        class="field-error"
        id="link-adresse-error"
        hidden></p>
      <input
        class="field-input"
        id="link-adresse"
        name="adresse"
        type="text"
        inputmode="url"
        autocomplete="off"
        autocapitalize="none"
        spellcheck="false"
        aria-required="true"
        aria-invalid="false"
        aria-describedby="link-adresse-hint link-adresse-error"
        autofocus>
    </div>
    <div class="field">
      <label class="field-label" for="link-text">
        Linktext
      </label>
      <p class="field-hint" id="link-text-hint">
        Diese Wörter werden zum Link. Nenne das Ziel, etwa
        „Programm des Sommerfests“.
      </p>
      <p class="field-error" id="link-text-error" hidden></p>
      <input
        class="field-input"
        id="link-text"
        name="linktext"
        type="text"
        autocomplete="off"
        aria-required="true"
        aria-invalid="false"
        aria-describedby="link-text-hint link-text-error">
    </div>
    <div class="actions">
      <button class="button">Link einfügen</button>
      <button class="button-secondary" formmethod="dialog">
        Abbrechen
      </button>
      <button
        class="button-quiet"
        type="button"
        data-command="unlink"
        hidden>
        Link entfernen
      </button>
    </div>
    <div class="visually-hidden" aria-live="assertive"></div>
  </form>
</dialog>
```

Ohne JavaScript bleibt die Text Area stehen, und Toolbar und Tastenkürzel fehlen. Wer dort schreibt, schickt meist reinen Text ab. Enthält der Text kein HTML-Element, mach auf dem Server aus jeder Zeile einen Absatz.

Auf der Seite steht der fertige Text in einem Element mit [`.prose`](/digital/bausteine#fließtext-prose). So sieht er aus wie jeder andere Text der Website. Vorher bringt ihn der Server in Form:

- Absätze, Überschriften und Punkte ohne Text fallen weg.
- Der Doppelpunkt in „Nutzer\:innen“ und der Punkt in großen Zahlen werden zu `.gender-colon` und `.thousands-separator` (siehe [Klassen für Doppelpunkt und Tausenderpunkt](/digital/bausteine#doppelpunkt-und-tausenderpunkt-gender-colon-thousands-separator)).
- Jeder Link bekommt `data-followed-by`, ein Link zu einer anderen Website auch `.link-external` und den versteckten Text „(externer Link)“ (siehe [Klassen des Links](/komponenten/link#schnittstelle-css-klassen)).

### HTML für Symbole

Das HTML oben zeigt Wörter auf den Buttons. Für die anderen Formen änderst du nur die Klassen und den Inhalt der Buttons (siehe [HTML einer Toolbar mit Symbolen](/komponenten/toolbar#schnittstelle-css-klassen)). Das Skript des Editors bleibt gleich.

Zeigen die Buttons nur Symbole, heißt die Disclosure „Symbole und Tastenkürzel“. In ihrer Liste steht hinter „Zurück in den Text“ dann nur „Alt+F10“, und vor dem Namen jedes Buttons steht sein Symbol:

```html
<div>
  <dt>
    <span class="icon icon-undo"
      aria-hidden="true"></span>
    Rückgängig
  </dt>
  <dd>Strg+Z</dd>
</div>
```

### Skript für Websites ohne Vue

Das Skript baut auf Tiptap auf, einem Baukasten für Editoren. Er steht unter der <span lang="en">MIT</span>-Lizenz und bringt weder Buttons noch ein Aussehen mit. Was der Text können soll, wählt man aus. Fertige Editoren wie TinyMCE und CKEditor sind größer. Sie stehen unter der <span lang="en">GNU General Public License</span> oder kosten Geld.

```sh
npm install \
  @tiptap/core \
  @tiptap/extension-bold \
  @tiptap/extension-document \
  @tiptap/extension-hard-break \
  @tiptap/extension-heading \
  @tiptap/extension-link \
  @tiptap/extension-list \
  @tiptap/extension-paragraph \
  @tiptap/extension-text \
  @tiptap/extensions \
  @tiptap/pm
```

Die folgenden fünf Teile stehen zusammen in einer Datei, die ein Programm wie Vite für den Browser bündelt. Der erste Teil legt fest, was im Text vorkommen darf:

```js
import {
  Editor,
  Extension,
  getAttributes,
  getMarkRange,
  isActive,
  isMacOS,
  Mark,
} from '@tiptap/core'
import { Bold } from '@tiptap/extension-bold'
import { Document } from '@tiptap/extension-document'
import { HardBreak } from '@tiptap/extension-hard-break'
import { Heading } from '@tiptap/extension-heading'
import { Link } from '@tiptap/extension-link'
import {
  BulletList,
  ListItem,
  OrderedList,
} from '@tiptap/extension-list'
import { Paragraph } from '@tiptap/extension-paragraph'
import { Text } from '@tiptap/extension-text'
import { Selection, UndoRedo } from '@tiptap/extensions'
import {
  closeHistory,
  redoNoScroll,
  undoNoScroll,
} from '@tiptap/pm/history'
import { EditorState, TextSelection } from '@tiptap/pm/state'

// Was jemand einfügt, wird nur zum Link, wenn es sicher eine
// Adresse ist. „AGENTS.md“ zum Beispiel ist keine.
const wholeAddress =
  /^(https?:\/\/|www\.|mailto:)\S+$|^[^\s@]+@[^\s@]+\.\w+$/i

// Tiptap bringt eigene Tastenkürzel mit, die an den Buttons
// vorbeigehen. Unsere stehen unten.
const withoutKeys = { addKeyboardShortcuts: () => ({}) }

// Tiptap kann viel mehr. Was hier nicht steht, gibt es im
// Text nicht. Auch beim Einfügen fällt es weg, zum Beispiel
// Farben, Schriften und Bilder.
const textParts = [
  Document,
  Paragraph.extend(withoutKeys),
  Text,
  HardBreak,
  Bold,
  BulletList,
  // Aus „1. Januar“ soll keine Liste werden, wenn jemand es
  // einfügt.
  OrderedList.extend({
    addAttributes: () => ({}),
    addProseMirrorPlugins: () => [],
  }),
  UndoRedo,
  // Ebene 1 gehört dem Titel der Seite. Überschriften sind
  // immer fett, deshalb gibt es in ihnen kein „Fett“.
  Heading.extend({
    ...withoutKeys,
    marks: 'link language',
  }).configure({ levels: [2, 3] }),
  // Die Tabulatortaste rückt nichts ein. So kommt man mit ihr
  // immer aus dem Text heraus.
  ListItem.extend({
    content: 'paragraph',
    addKeyboardShortcuts: () => ({
      Enter: ({ editor }) =>
        editor.commands.splitListItem('listItem'),
    }),
  }),
  // Links öffnen sich im selben Tab. Sonst setzt Tiptap
  // target="_blank", und beim Einfügen käme es mit.
  Link.extend({
    addAttributes() {
      return { href: this.parent().href }
    },
  }).configure({
    openOnClick: false,
    // Das übernimmt pasteTextAddress().
    linkOnPaste: false,
    autolink: false,
    defaultProtocol: 'https',
    shouldAutoLink: (words) => wholeAddress.test(words),
    HTMLAttributes: { rel: null, target: null },
  }),
  // Wörter in einer anderen Sprache: Damit können
  // Screenreader sie richtig aussprechen.
  Mark.create({
    name: 'language',
    addAttributes: () => ({ lang: { default: 'en' } }),
    // Die Seite ist deutsch. Was so gekennzeichnet ist, steht
    // in keiner anderen Sprache.
    parseHTML: () => [
      { tag: 'span[lang]:not([lang|="de"])' },
    ],
    renderHTML: ({ HTMLAttributes }) => [
      'span',
      HTMLAttributes,
      0,
    ],
  }),
  // Zeigt auch dann, was markiert ist, wenn der Fokus auf
  // einem Button liegt
  Selection.configure({
    className: 'rich-text-editor-selection',
  }),
]

// Daran erkennt das Skript einen Text, der nicht aus diesem
// Editor stammt: an allem, was es hier nicht gibt.
const unknownParts = [
  ':not(h2, h3, p, ul, ol, li, a, b, br, span, strong)',
  // Listen und Überschriften in Listen, mehrere Absätze in
  // einem Punkt
  ':is(ul, ol) :is(ul, ol, h2, h3), li p ~ p',
  // Ziele von Links und Listen, die nicht bei 1 beginnen
  '[id], [name], ol[start], ol[type], li[value]',
  'span:empty, [lang]:not(span, [lang|="de"])',
].join()

function fitsEditor(html) {
  const page = new DOMParser().parseFromString(
    html,
    'text/html',
  )
  return !page.body.querySelector(unknownParts)
}
```

Der zweite Teil räumt auf, was jemand [einfügt](#einfügen) oder was noch aus einem anderen Editor stammt:

```js
// Alles, was auf einer Seite untereinander steht
const pastedBlocks = [
  '[role="heading"], address, article, aside, blockquote',
  'caption, center, dd, details, dialog, div, dl, dt',
  'fieldset, figcaption, figure, footer, form, h1, h2, h3',
  'h4, h5, h6, header, hgroup, hr, legend, li, main, menu',
  'nav, ol, p, pre, section, summary, table, tbody, td',
  'tfoot, th, thead, tr, ul',
].join()

// Räumt einen Text auf, der nicht aus diesem Editor stammt:
// was jemand einfügt oder was schon gespeichert war.
function repairText(html, isPasted) {
  // Zwei Zeilenumbrüche nacheinander sind ein neuer Absatz.
  const gap = /(<br\b[^>]*>(\s|&nbsp;)*){2,}/gi
  const page = new DOMParser().parseFromString(
    html.replace(gap, '<p>'),
    'text/html',
  )
  const find = (parts) => [
    ...page.body.querySelectorAll(parts),
  ]

  // Das soll niemand aus Versehen veröffentlichen:
  // Kommentare aus Word und Durchgestrichenes. Wörter, die
  // nur Screenreader vorlesen, setzt die Website neu. Word im
  // Browser beendet jeden Absatz mit einem Leerzeichen
  // (.EOP), Chrome manchen Text mit einem Zeilenumbruch.
  const unwanted = [
    '[style*=":comment"]',
    '.MsoCommentReference, .msocomanchor',
    'del, s, strike, [style*="line-through"]',
    '.visually-hidden, .EOP, script, style, svg',
    'audio, iframe, noscript, object, video',
    '.Apple-interchange-newline',
  ]
  for (const part of find(unwanted)) part.remove()
  // Diese beiden Zeichen zeichnet auf unseren Seiten das CSS.
  for (const colon of find('.gender-colon'))
    colon.replaceWith(':')
  for (const point of find('.thousands-separator'))
    point.replaceWith('.')
  if (isPasted) {
    // Diese Links führen zu einer Stelle, die nicht mitkommt.
    for (const link of find('a[href^="#"]'))
      link.replaceWith(...link.childNodes)
    // Welche Wörter englisch sind, sagt hier nur der Button
    // „Englisch“.
    for (const words of find('[lang]'))
      words.removeAttribute('lang')
  } else
    // In einem gespeicherten Text stimmt diese Angabe. Hier
    // steht sie immer an einem <span>.
    for (const part of find('[lang]:not(span)')) {
      const words = page.createElement('span')
      words.lang = part.lang
      words.append(...part.childNodes)
      part.append(words)
    }
  // Auch damit steht etwas untereinander. Ohne Leerzeichen
  // klebte es hier aneinander.
  for (const part of find('[style*="display: block"]'))
    part.replaceWith(' ', part, ' ')
  // In diesen Kästen steht jede Zeile für sich.
  for (const box of find('pre'))
    box.innerHTML = box.innerHTML
      .trim()
      .replaceAll('\n', '<br>')
  // Mit vielen Leerzeichen rückt Word etwas ein.
  const texts = page.createTreeWalker(page.body, 4)
  while (texts.nextNode()) {
    const text = texts.currentNode
    text.data = text.data.replace(/[ \u00a0]{2,}/g, ' ')
  }

  // Word im Browser schickt Überschriften als Absätze.
  const styled = 'p [data-ccp-parastyle^="heading"]'
  for (const part of find(styled)) {
    const level = /\d/.exec(part.dataset.ccpParastyle)
    const title = part.closest('p')
    title.setAttribute('role', 'heading')
    title.setAttribute('aria-level', level)
  }
  const titles = '[role="heading"], h1, h2, h3, h4, h5, h6'
  const levelOf = (title) =>
    title.getAttribute('aria-level') ?? title.localName[1]
  const [top] = find(titles).map(levelOf).sort()

  // Sagt, was aus einem Teil der Seite hier wird: eine
  // Überschrift, ein Punkt in einer Liste oder ein Absatz.
  const paragraph = { name: 'p' }
  const readKind = (part, kind) => {
    // Die höchste Ebene wird zu Ebene 2, jede andere zu
    // Ebene 3.
    if (part.matches(titles))
      return { name: levelOf(part) === top ? 'h2' : 'h3' }
    // In einem Punkt steht hier keine Überschrift.
    if (part.matches('li') && part.querySelector(titles))
      return paragraph
    // Listen in Listen gibt es hier nicht. Ihre Punkte rücken
    // in die äußere Liste.
    if (kind.list) return kind
    if (part.matches('li')) return { name: 'ul', list: part }
    if (part.matches('ul, ol')) {
      const point = part.querySelector('li')
      return {
        name: part.localName,
        list: part,
        level: point?.dataset.ariaLevel,
        goesOn: part.start > 1,
      }
    }
    // Word und PowerPoint schicken Listen als Absätze, vor
    // denen ein Punkt oder eine Zahl steht. In Word hat jede
    // Liste eine Nummer.
    if (part.querySelector(pastedBlocks)) return kind
    const style = part.getAttribute('style')
    const [, id, level] =
      /\bl(\d+) level(\d)/.exec(style) ?? []
    const sign = part.querySelector(
      '[style*="mso-list"], [style*="mso-special-format"]',
    )
    if (!level && !sign) return kind
    sign?.remove()
    return {
      // Das „o“ vor Punkten der zweiten Ebene ist keine Zahl.
      name: /\d|\w[.)]/.test(sign?.textContent) ? 'ol' : 'ul',
      list: id ?? sign.getAttribute('style'),
      level: level ?? (/\d/.test(part.className) ? 2 : 1),
    }
  }

  // Liest einen Teil der Seite Zeile für Zeile. Ein Link oder
  // etwas Fettes kann mehrere Zeilen umfassen und steht dann
  // um jede davon.
  const read = (box, kind, around = []) => {
    const lines = []
    let end
    const add = (...more) => {
      lines.push(...more)
      end = undefined
    }
    for (const part of [...box.childNodes])
      if (part.cells?.length > 1)
        add({ kind, words: readRow(part) })
      else if (part.matches?.(pastedBlocks))
        add(...read(part, readKind(part, kind), around))
      else if (part.querySelector?.(pastedBlocks))
        add(...read(part, kind, [...around, part]))
      else {
        if (!end) {
          const words = page.createElement('div')
          add({ kind, words })
          end = words
          for (const mark of around)
            end = end.appendChild(mark.cloneNode())
        }
        end.append(part)
      }
    return lines
  }
  // Aus jeder Zeile einer Tabelle wird ein Absatz.
  const readRow = (row) => {
    for (const line of row.querySelectorAll('br'))
      line.replaceWith(' ')
    const cells = [...row.cells].map((cell) =>
      read(cell, paragraph)
        .filter(({ words }) => words.textContent.trim())
        .map(({ words }) => words.innerHTML.trim())
        .join(' '),
    )
    const words = page.createElement('div')
    words.innerHTML = cells.join('; ')
    return words
  }

  const text = page.createElement('div')
  let open = {}
  for (const { kind, words } of read(page.body, paragraph)) {
    // Was keine Wörter hat, soll meist nur Abstand schaffen.
    // Den bestimmt hier das CSS.
    if (!/[^;\s]/.test(words.textContent)) continue
    const { name, list, level, goesOn } = kind
    let box = text
    if (list) {
      // Word im Browser macht aus jedem Punkt eine eigene
      // Liste. Hier wird daraus wieder eine, aber nur, wenn
      // die Zahlen weitergehen.
      const isSame =
        name === open.name &&
        (name === 'ul' || goesOn || list === open.list)
      const isInner = level > 1 && open.list
      if (!isSame && !isInner) {
        const element = page.createElement(name)
        open = { name, list, element }
        text.append(element)
      }
      box = open.element
    } else open = {}
    const line = page.createElement(list ? 'li' : name)
    line.append(...words.childNodes)
    box.append(line)
  }
  return text.innerHTML
}
```

Der dritte Teil verbindet die Buttons mit dem Text:

```js
// Was die Buttons mit data-command="…" bewirken. Ein Button
// mit `can` bewirkt manchmal nichts und ist dann grau.
const isHeading = (state, level) =>
  isActive(state, 'heading', level ? { level } : {})
const changeHeading = (level) => (chain, isOn) =>
  isOn
    ? chain.setParagraph()
    : chain.clearNodes().setHeading({ level })
// Tiptap legt alle markierten Absätze zuerst in einen Punkt.
// Hier hat ein Punkt aber nur einen Absatz. Deshalb wird ein
// Absatz nach dem anderen zu einem Punkt.
const makeItems = (name, { chain, tr }) => {
  chain().clearNodes().run()
  const { from, to } = tr.selection
  const marked = tr.selection.getBookmark()
  const done = tr.steps.length
  const places = []
  tr.doc.nodesBetween(from, to, (node, place) => {
    if (node.isTextblock) places.unshift(place + 1)
  })
  for (const place of places)
    chain()
      .setTextSelection(place)
      .toggleList(name, 'listItem')
      .run()
  const moved = marked.map(tr.mapping.slice(done))
  tr.setSelection(moved.resolve(tr.doc))
  return true
}
const changeList = (name, other) => (chain, isOn, editor) => {
  const { storedMarks } = editor.state
  if (isOn) chain.clearNodes()
  // Eine Liste der anderen Art wechselt als Ganzes.
  else if (editor.isActive(other))
    chain.toggleList(name, 'listItem')
  else chain.command((state) => makeItems(name, state))
  // „Fett“ bleibt an, wenn es gerade eingeschaltet war.
  return chain.command(({ tr }) =>
    tr.setStoredMarks(storedMarks),
  )
}
// Zu der Stelle, die sich ändert, führt showChange().
const takeTextStep = (step) => (chain) =>
  chain.command(({ state, dispatch }) =>
    step(state, dispatch),
  )
const textCommands = {
  undo: {
    can: (editor) => editor.can().undo(),
    run: takeTextStep(undoNoScroll),
  },
  redo: {
    can: (editor) => editor.can().redo(),
    run: takeTextStep(redoNoScroll),
  },
  heading: {
    // Fehlt der Button „Unterüberschrift“, zählt für diesen
    // auch Ebene 3.
    isOn: (state, names) =>
      isHeading(state, names.includes('subheading') ? 2 : 0),
    run: changeHeading(2),
  },
  subheading: {
    isOn: (state) => isHeading(state, 3),
    // Nur unter einer Überschrift
    can: ({ state }) => {
      const { doc, selection } = state
      const above = selection.$from.index(0)
      return (
        isHeading(state, 3) ||
        doc.children
          .slice(0, above)
          .some(({ attrs }) => attrs.level === 2)
      )
    },
    run: changeHeading(3),
  },
  bold: {
    isOn: (state) =>
      isActive(state, 'bold') || isHeading(state),
    can: ({ state }) => !isHeading(state),
    run: (chain) => chain.toggleBold(),
  },
  english: {
    isOn: (state) =>
      isActive(state, 'language', { lang: /^en/i }),
    run: (chain, isOn) =>
      isOn
        ? chain.unsetMark('language')
        : chain.setMark('language', { lang: 'en' }),
  },
  list: {
    isOn: (state) => isActive(state, 'bulletList'),
    run: changeList('bulletList', 'orderedList'),
  },
  numbers: {
    isOn: (state) => isActive(state, 'orderedList'),
    run: changeList('orderedList', 'bulletList'),
  },
}

// Trennt zwei Schritte. „Rückgängig“ nähme sonst mit, was
// jemand gleich davor oder danach geschrieben hat.
const endTextStep = ({ state, view }) =>
  view.dispatch(closeHistory(state.tr))

// Vergleicht den Text vor und nach „Rückgängig“: Wo hat er
// sich geändert, und was galt dort vorher und nachher?
function findTextChange(before, after) {
  const from = before.content.findDiffStart(after.content)
  if (from === null) return null
  const ends = before.content.findDiffEnd(after.content)
  // Fehlt in „und und“ ein Wort, weiß niemand, welches. Dann
  // liegt das Ende vor dem Anfang.
  const overlap = Math.max(0, from - Math.min(ends.a, ends.b))
  // Es gilt, was für den ersten geänderten Buchstaben gilt.
  const states = [before, after].map((doc) => {
    const place = doc.resolve(
      Math.min(from, doc.content.size),
    )
    const { $from } = TextSelection.near(place)
    const end = Math.min($from.pos + 1, $from.end())
    const selection = TextSelection.create(
      doc,
      $from.pos,
      end,
    )
    return EditorState.create({ doc, selection })
  })
  return { from, to: ends.b + overlap, states }
}

// Tasten drücken die Buttons der Toolbar. So geschieht
// dasselbe wie bei einem Klick.
const pressTextButton =
  (name) =>
  ({ editor }) => {
    const field = editor.view.dom.closest('.rich-text-editor')
    field.querySelector(`[data-command="${name}"]`).click()
    return true
  }
const TextKeys = Extension.create({
  name: 'textKeys',
  priority: 1000,
  addKeyboardShortcuts: () => ({
    'Mod-z': pressTextButton('undo'),
    'Mod-y': pressTextButton('redo'),
    'Shift-Mod-z': pressTextButton('redo'),
    [isMacOS() ? 'Cmd-Alt-2' : 'Shift-Alt-2']:
      pressTextButton('heading'),
    'Mod-b': pressTextButton('bold'),
    'Mod-k': pressTextButton('link'),
    'Mod-Shift-8': pressTextButton('list'),
    'Mod-Shift-7': pressTextButton('numbers'),
  }),
})

// Auf mancher Website scrollt nur der Teil der Seite, in dem
// der Editor steht. Was der Browser für die Toolbar freihält,
// gilt aber nur, wo die ganze Seite scrollt.
function isTextInPart(bar) {
  const { body, documentElement } = document
  const scrolls = (part) =>
    !/visible|clip/.test(getComputedStyle(part).overflowY)
  let part = bar.parentElement
  while (part !== body && !scrolls(part))
    part = part.parentElement
  return (
    scrolls(part) &&
    (part !== body || scrolls(documentElement))
  )
}

// Sagt, wie viel Platz die Toolbar oben im Fenster braucht,
// solange sie dort stehen bleibt.
function measureTextBar(bar) {
  const { insetBlockStart } = getComputedStyle(bar)
  const top = parseFloat(insetBlockStart)
  return top >= 0 ? top + bar.offsetHeight + 8 : 0
}

// Verbindet die Buttons mit dem Text.
function connectTextToolbar(editor, bar) {
  const buttons = [
    ...bar.querySelectorAll('[data-command]'),
  ].filter(({ dataset }) => textCommands[dataset.command])
  const names = buttons.map(({ dataset }) => dataset.command)
  const toggles = buttons.filter(
    ({ type }) => type === 'checkbox',
  )
  const find = (button) =>
    textCommands[button.dataset.command]
  const isOn = (button, state) =>
    find(button).isOn?.(state, names)

  // Ein Button wird grau, wenn er gerade nichts bewirkt. Den
  // Grund nennt das Popover, das im HTML hinter ihm steht.
  const update = () => {
    for (const toggle of toggles)
      toggle.checked = isOn(toggle, editor.state)
    for (const button of buttons) {
      const { can } = find(button)
      if (!can) continue
      const box = button.closest('label') ?? button
      const reason = can(editor)
        ? null
        : box.nextElementSibling
      for (const [name, value] of [
        ['aria-disabled', reason && 'true'],
        ['aria-describedby', reason?.id],
      ])
        if (value) button.setAttribute(name, value)
        else button.removeAttribute(name)
    }
  }
  editor.on('transaction', update)
  update()

  // Wer auf „Rückgängig“ drückt, drückt oft noch einmal. Die
  // Toolbar bleibt deshalb im Fenster, wo sie ist, bis es
  // woanders weitergeht. Passt unter ihr keine Zeile mehr ins
  // Fenster, bleibt die ganze Seite stehen.
  const holdBar = () => {
    const { top, height } = bar.getBoundingClientRect()
    const { lineHeight } = getComputedStyle(editor.view.dom)
    const place = Math.max(top, 0)
    const end = place + height + 2 * parseFloat(lineHeight)
    if (end > innerHeight) return false
    const move = (inset) => {
      bar.style.insetBlockStart = `${inset}px`
      return bar.getBoundingClientRect().top - place
    }
    // Scrollt nur ein Teil der Seite, zählt der Abstand ab
    // dessen Rand und nicht ab dem des Fensters.
    move(place - move(place))
    return true
  }
  const letGo = () => {
    bar.style.insetBlockStart = ''
  }
  for (const type of [
    'wheel',
    'touchmove',
    'keydown',
    'focusin',
  ])
    document.addEventListener(
      type,
      ({ target }) => {
        if (!bar.contains(target)) letGo()
      },
      { passive: true },
    )
  window.addEventListener('resize', letGo)
  // Holt die Schreibmarke unter die Toolbar. Der Editor
  // scrollt nicht selbst, solange der Fokus auf dem Button
  // steht.
  const showCaret = () => {
    const { view, state } = editor
    const start = bar.getBoundingClientRect().bottom + 8
    for (let box = view.dom; box; box = box.parentElement) {
      const { bottom } = box.getBoundingClientRect()
      const end = Math.min(bottom, innerHeight) - 8
      const line = view.coordsAtPos(state.selection.head)
      const above = Math.min(line.top - start, 0)
      const below = Math.max(line.bottom - end, 0)
      const top = above || below
      box.scrollBy({ top, behavior: 'instant' })
    }
  }

  // Dass „Fett“ jetzt an ist, sagt der Screenreader oder das
  // Skript der Toolbar. Was „Rückgängig“ und „Wiederholen“
  // geändert haben, steht nur im Text. Deshalb geht die
  // Schreibmarke dorthin, und Screenreader hören, was dort
  // jetzt gilt.
  const showChange = (before, isShortcut) => {
    const { doc, selection } = editor.state
    const change = findTextChange(before, doc)
    if (!change) return
    const { from, to, states } = change
    if (selection.from > to || selection.to < from) {
      const place = TextSelection.near(doc.resolve(to), -1)
      editor.commands.setTextSelection(place.from)
    }
    if (isShortcut) editor.commands.scrollIntoView()
    else if (holdBar()) showCaret()

    const said = []
    // Sind andere Wörter da, sagen sie genug.
    if (before.textContent === doc.textContent) {
      const [then, now] = states
      const changed = toggles.filter(
        (toggle) => isOn(toggle, then) !== isOn(toggle, now),
      )
      const named =
        changed.find((toggle) => isOn(toggle, now)) ??
        changed[0]
      if (named) {
        const name = named.labels[0].textContent.trim()
        const state = isOn(named, now) ? 'ein' : 'aus'
        said.push(`„${name}“ ist wieder ${state}geschaltet.`)
      }
      const [old, href] = states.map(
        (state) => getAttributes(state, 'link').href,
      )
      if (old && href && old !== href)
        said.push(`Der Link führt wieder zu ${href}.`)
      else if (old !== href)
        said.push(
          `Der Link ist wieder ${href ? 'da' : 'weg'}.`,
        )
    }
    // Zwölf Wörter genügen. In einem langen Absatz sind das
    // die Wörter an der Stelle, die sich geändert hat.
    const { $head } = editor.state.selection
    const { size } = $head.parent.content
    const readTo = (end) =>
      $head.parent.textBetween(0, end, ' ', ' ').split(' ')
    const offset = Math.min(from - $head.start(), size)
    const index = readTo(Math.max(offset, 0)).length - 1
    const first = index < 9 ? 0 : index - 3
    const words = readTo(size)
      .slice(first, first + 12)
      .join(' ')
    said.push(
      words
        ? `Hier steht jetzt: ${words}`
        : 'Dieser Absatz ist jetzt leer.',
    )
    sayInToolbar(bar, said.join(' '))
  }
  const press = (button, isShortcut) => {
    const { run } = find(button)
    const before = editor.state.doc
    endTextStep(editor)
    run(
      editor.chain(),
      isOn(button, editor.state),
      editor,
    ).run()
    endTextStep(editor)
    if (!toggles.includes(button))
      showChange(before, isShortcut)
  }
  document.addEventListener('click', ({ target, detail }) => {
    // Der Klick kann auch das Symbol in einem Button treffen.
    const button = target.closest?.('[data-command]')
    if (!buttons.includes(button)) return
    const { activeElement } = document
    const isInText = activeElement === editor.view.dom
    // Ohne Zeiger kam das von einer Taste im Text.
    press(button, isInText && !detail)
  })
}

// Alt+F10 führt vom Text zum ersten Button und wieder zurück.
// Auch die Escape-Taste führt zurück, wenn kein Popover offen
// ist, und der Link, der vor allen Buttons steht.
function connectTextWays(editor, bar) {
  const goToText = () => {
    editor.view.focus()
    editor.commands.scrollIntoView()
  }
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return
    const isInBar = bar.contains(event.target)
    const isInText = editor.view.dom.contains(event.target)
    const isWayBack =
      event.key === 'Escape' &&
      isInBar &&
      !bar.querySelector(':popover-open')
    const isShortcut =
      event.key === 'F10' &&
      event.altKey &&
      (isInBar || isInText)
    if (!isWayBack && !isShortcut) return
    event.preventDefault()
    if (event.repeat) return
    if (isInBar) return goToText()
    // Manche Browser zeigen den Fokusrahmen nach dieser Taste
    // nicht von selbst.
    const first = bar.querySelector('button, input')
    first.focus({ focusVisible: true })
  })
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('.toolbar-skip')
    if (!link || !bar.contains(link)) return
    event.preventDefault()
    goToText()
  })
}
```

Der vierte Teil gehört zum Dialog für Links:

```js
// „www.w3.org“ bekommt „https://“ und eine E-Mail-Adresse
// „mailto:“. Was keine Adresse ist, gibt nichts zurück, auch
// „https:/w3.org“ und „https://https://w3.org“ nicht.
function completeAddress(words) {
  const address = words.trim()
  if (/\s/.test(address)) return ''
  const isWhole =
    /^(https?:\/\/(?!https?:)|(mailto|tel):.|\/|#.)/i.test(
      address,
    )
  const isEmail = /^[^/:@]+@[^/:@]+$/.test(address)
  if (isWhole || isEmail) {
    const whole = isEmail ? `mailto:${address}` : address
    return URL.canParse(whole, location.href) ? whole : ''
  }
  const isPage = /^[^/:@]+\.[^/:@.]+([/?#:].*)?$/
  return isPage.test(address) ? `https://${address}` : ''
}

// Verbindet den Button „Verlinken“ mit seinem Dialog. Ein
// Dialog genügt auch für mehrere Editoren.
function connectTextLinks(editor, bar) {
  const button = bar.querySelector('[data-command="link"]')
  const id = button.getAttribute('commandfor')
  const dialog = document.getElementById(id)
  const form = dialog.querySelector('form')
  const { adresse, linktext } = form.elements
  const remove = form.querySelector('[data-command="unlink"]')
  const noAddress =
    'Gib die Adresse der Seite ein, etwa https://w3.org/.'
  const wrongAddress =
    'Gib die Adresse vollständig ein, etwa https://w3.org/.'
  const noWords = 'Gib die Wörter ein, die zum Link werden.'
  let cameFromText = false
  let marked = ''
  // Wo der Link hinkommt, solange der Dialog offen ist
  let place

  // Steht schon etwas fest, füllt es das Feld. Sonst bleibt,
  // was jemand vor „Abbrechen“ eingegeben hat.
  const fill = (input, value) => {
    if (value || input.dataset.wasFilled) input.value = value
    input.dataset.wasFilled = value
  }
  const showError = (input, message) => {
    const error = document.getElementById(`${input.id}-error`)
    error.textContent = message && `Fehler: ${message}`
    error.hidden = !message
    input.setAttribute('aria-invalid', Boolean(message))
  }

  // Bevor der Dialog aufgeht, füllt ihn das Skript.
  const prepare = () => {
    const { schema, selection, doc } = editor.state
    cameFromText = document.activeElement === editor.view.dom
    const link = getMarkRange(
      selection.$from,
      schema.marks.link,
    )
    const isInLink = link && selection.to <= link.to
    place = isInLink ? link : selection
    const { href = '' } = isInLink
      ? schema.marks.link.isInSet(doc.nodeAt(link.from).marks)
          .attrs
      : {}
    marked = doc.textBetween(place.from, place.to, ' ')
    fill(adresse, href)
    fill(linktext, marked)
    showError(adresse, '')
    showError(linktext, '')
    const action = href ? 'Link ändern' : 'Link einfügen'
    dialog.querySelector('.dialog-title').textContent = action
    form.querySelector('.button').textContent = action
    remove.hidden = !href
  }
  // Wer eine neue Adresse einfügt, ersetzt damit die alte. Zu
  // sehen ist ihr Anfang.
  const markAddress = () => {
    const { length } = adresse.value
    adresse.setSelectionRange(0, length, 'backward')
    adresse.scrollLeft = 0
  }
  document.addEventListener(
    'click',
    ({ target }) => {
      if (!button.contains(target)) return
      prepare()
      // Gleich nach dem Öffnen: Vorher vergisst es Safari, und
      // später hat vielleicht schon jemand geschrieben.
      adresse.addEventListener(
        'focus',
        () => queueMicrotask(markAddress),
        { once: true },
      )
    },
    true,
  )

  // Danach steht die Schreibmarke hinter dem Link.
  const finish = (change, words) => {
    const { from, to } = place
    dialog.close()
    form.reset()
    editor.view.focus()
    change(
      editor.chain().setTextSelection({ from, to }),
    ).run()
    endTextStep(editor)
    const { selection } = editor.state
    editor.commands.setTextSelection(selection.to)
    sayInToolbar(bar, words)
  }
  form.addEventListener('submit', (event) => {
    if (event.submitter?.formMethod === 'dialog') return
    event.preventDefault()
    if (!place) return
    const href = completeAddress(adresse.value)
    const words = linktext.value.trim()
    const isEmpty = !adresse.value.trim()
    const message = isEmpty ? noAddress : wrongAddress
    showError(adresse, href ? '' : message)
    showError(linktext, words ? '' : noWords)
    const wrong = !href ? adresse : !words ? linktext : null
    if (wrong) {
      const error = document.getElementById(
        `${wrong.id}-error`,
      )
      return focusDialogError(wrong, error.textContent)
    }
    const mark = { type: 'link', attrs: { href } }
    finish(
      (chain) =>
        words === marked.trim()
          ? chain.setLink({ href })
          : chain.insertContent({
              type: 'text',
              text: words,
              marks: [mark],
            }),
      remove.hidden ? 'Link eingefügt.' : 'Link geändert.',
    )
  })
  remove.addEventListener('click', () => {
    if (place)
      finish((chain) => chain.unsetLink(), 'Link entfernt.')
  })
  // Nach „Abbrechen“ geht es dort weiter, wo jemand war.
  dialog.addEventListener('close', () => {
    if (place && cameFromText) editor.view.focus()
    place = undefined
  })
}

// Sind Wörter markiert, macht eine eingefügte Adresse aus
// ihnen einen Link. Sonst wird sie selbst zum Link.
function pasteTextAddress(editor, bar, words = '') {
  const { doc, selection } = editor.state
  const { from, to, empty, $from, $to } = selection
  const address = words.trim()
  const href = completeAddress(address)
  if (empty || !href || !wholeAddress.test(address))
    return false
  // An die Stelle mehrerer Absätze tritt die Adresse selbst.
  if (!$from.sameParent($to)) return false
  const marked = doc.textBetween(from, to, ' ').trim()
  const mark = { type: 'link', attrs: { href } }
  endTextStep(editor)
  // Eine markierte alte Adresse macht der neuen Platz.
  if (wholeAddress.test(marked))
    editor.commands.insertContent({
      type: 'text',
      text: address,
      marks: [mark],
    })
  else editor.commands.setLink({ href })
  endTextStep(editor)
  // Wer weiterschreibt, schreibt hinter dem Link.
  editor.commands.setTextSelection(editor.state.selection.to)
  sayInToolbar(bar, 'Link eingefügt.')
  return true
}
```

Der fünfte Teil setzt den Editor an die Stelle der Text Area:

```js
// Wer schreibt, bevor dieses Skript da ist, schreibt reinen
// Text. Aus jeder Zeile wird dann ein Absatz.
function readTextArea({ value }) {
  if (/<[a-z]/i.test(value))
    return fitsEditor(value) ? value : repairText(value)
  const content = value.split('\n').map((line) => ({
    type: 'paragraph',
    content: line ? [{ type: 'text', text: line }] : [],
  }))
  return { type: 'doc', content }
}

// Setzt den Editor an die Stelle einer Text Area. Sie bleibt
// verborgen im Formular und schickt den Text ab.
function createTextEditor(textarea) {
  const box = textarea.closest('.rich-text-editor')
  const bar = box.querySelector('.toolbar')
  const [label] = textarea.labels
  const hadFocus = document.activeElement === textarea
  const caret = textarea.selectionEnd
  const attributes = {
    id: textarea.id,
    class: 'field-input rich-text-editor-text',
    role: 'textbox',
    'aria-multiline': 'true',
    'aria-labelledby': label.id,
  }
  for (const { name, value } of textarea.attributes)
    if (name.startsWith('aria-')) attributes[name] = value
  // Ein älterer Text kann etwas enthalten, das es hier nicht
  // gibt, zum Beispiel ein Bild. Davor warnt eine Notice.
  const notice = document.getElementById(
    `${textarea.id}-warning`,
  )
  if (notice && !fitsEditor(textarea.value)) {
    notice.hidden = false
    const hints = attributes['aria-describedby'] ?? ''
    attributes['aria-describedby'] = `${hints} ${notice.id}`
  }

  // Bleibt die Toolbar oben stehen, darf sie die Zeile nicht
  // verdecken, in der jemand schreibt.
  const room = {
    get top() {
      return measureTextBar(bar)
    },
    right: 0,
    bottom: 8,
    left: 0,
  }

  // Bilder kommen beim Einfügen nicht mit. Wer sieht, merkt
  // das selbst.
  const sayLost = (count, areImages = true) => {
    if (!count) return
    const [one, all] = areImages
      ? ['Das Bild', 'Bilder']
      : ['Die Datei', 'Dateien']
    sayInToolbar(
      bar,
      count === 1
        ? `${one} ist nicht mitgekommen.`
        : `${count} ${all} sind nicht mitgekommen.`,
    )
  }
  // Hat jemand nur ein Bild oder eine andere Datei kopiert
  // oder auf den Text gezogen, geschieht nichts. Sonst
  // verschwände, was markiert ist, oder der Browser zeigte
  // die Datei an Stelle der Seite.
  const keepOut = ({ size }, data) => {
    if (size) return false
    const files = [...(data?.files ?? [])]
    const isImage = ({ type }) => type.startsWith('image/')
    sayLost(files.length, files.every(isImage))
    return true
  }

  let kept = textarea.value
  const editor = new Editor({
    element: (text) => textarea.before(text),
    content: readTextArea(textarea),
    extensions: [TextKeys, ...textParts],
    injectCSS: false,
    // Beim Schreiben verwandelt sich nichts von selbst. Beim
    // Einfügen werden nur Adressen zu Links.
    enableInputRules: false,
    enablePasteRules: ['link'],
    editorProps: {
      attributes,
      scrollMargin: room,
      scrollThreshold: room,
      transformPastedHTML: (html) => {
        sayLost(html.match(/<img\b/gi)?.length)
        // Was aus diesem Editor stammt, bleibt, wie es ist.
        const isOwn = html.includes('data-pm-slice')
        return isOwn && fitsEditor(html)
          ? html
          : repairText(html, true)
      },
      handleDOMEvents: {
        // Sonst schließt die Escape-Taste kein Popover,
        // solange der Fokus im Text steht.
        keydown: (_, { key }) => key === 'Escape',
        // „Rückgängig“ aus dem Menü des Browsers oder mit
        // einer Geste drückt auch unseren Button.
        beforeinput: (_, event) => {
          const { inputType } = event
          const isBack = inputType === 'historyUndo'
          if (!isBack && inputType !== 'historyRedo')
            return false
          event.preventDefault()
          const name = isBack ? 'undo' : 'redo'
          return pressTextButton(name)({ editor })
        },
        // Firefox zeigt die Schreibmarke nicht, wenn man mit
        // der Tabulatortaste in einen langen Text zurückgeht.
        keyup: (_, { key }) => {
          if (key === 'Tab') editor.commands.scrollIntoView()
        },
      },
      handlePaste: (_, { clipboardData }, content) =>
        keepOut(content, clipboardData) ||
        pasteTextAddress(
          editor,
          bar,
          clipboardData?.getData('text/plain'),
        ),
      handleDrop: (_, { dataTransfer }, content) =>
        keepOut(content, dataTransfer),
    },
    onUpdate: ({ editor }) => {
      kept = editor.isEmpty ? '' : editor.getHTML()
      // Nimmt jemand alles zurück, gilt wieder, was
      // gespeichert war, auch das, was es hier nicht gibt.
      if (editor.state.doc.eq(stored.doc)) kept = stored.value
      textarea.value = kept
      // Darauf kann ein Skript hören, das Entwürfe speichert.
      const change = new Event('input', { bubbles: true })
      textarea.dispatchEvent(change)
    },
  })
  const stored = { doc: editor.state.doc, value: kept }
  // Wer schon schreibt, schreibt dort weiter. Mit jedem
  // Absatz davor zählt der Editor eine Stelle mehr.
  if (hadFocus) {
    const lines = kept.slice(0, caret).split('\n')
    editor.commands.setTextSelection(caret + lines.length)
    editor.view.focus()
  }
  textarea.removeAttribute('id')
  textarea.hidden = true
  box.dataset.hasScript = ''

  connectTextToolbar(editor, bar)
  connectTextWays(editor, bar)
  connectTextLinks(editor, bar)
  document.addEventListener('click', ({ target }) => {
    if (label.contains(target)) editor.view.focus()
  })

  // Nach „Zurück“ füllt der Browser die Text Area mit dem,
  // was jemand geschrieben hat, manchmal erst nach diesem
  // Skript. Und ein Formular kann man zurücksetzen.
  const takeOver = () => {
    if (textarea.value === kept) return
    kept = textarea.value
    editor
      .chain()
      .setMeta('addToHistory', false)
      // Ein älterer Text bleibt dabei, wie er war.
      .setContent(readTextArea(textarea), {
        emitUpdate: false,
      })
      .run()
  }
  window.addEventListener('pageshow', takeOver)
  document.addEventListener('reset', () =>
    setTimeout(takeOver),
  )

  // Das CSS fragt nach der Höhe der Toolbar, der Browser nach
  // dem Platz, den sie im Fenster braucht.
  const keepRoom = () => {
    const height = editor.isFocused ? measureTextBar(bar) : 0
    document.documentElement.style.scrollPaddingBlockStart =
      height ? `${height}px` : ''
  }
  editor.on('focus', keepRoom)
  editor.on('blur', keepRoom)
  // Wer mit zwei Fingern vergrößert, sieht weniger vom
  // Fenster. Die Toolbar braucht dann mehr davon. Und wo nur
  // ein Teil der Seite scrollt, soll sie mitscrollen: Dafür
  // ist sie höher als jedes Fenster.
  const measure = () => {
    const height = isTextInPart(bar)
      ? 9999
      : bar.offsetHeight * visualViewport.scale
    box.style.setProperty('--dbf-editor-bar', `${height}px`)
    if (editor.isFocused) keepRoom()
  }
  new ResizeObserver(measure).observe(bar)
  visualViewport.addEventListener('resize', measure)
}

for (const textarea of document.querySelectorAll(
  '.rich-text-editor > textarea',
))
  createTextEditor(textarea)
```

In dieselbe Datei gehören auch das [Skript der Toolbar](/komponenten/toolbar#skript-für-websites-ohne-vue), das [Skript des Toggle Buttons](/komponenten/toggle-button#eingabetaste), das [Skript des Popovers](/komponenten/popover#skript-für-websites-ohne-vue) und das [Skript des Dialogs](/komponenten/dialog#skript-für-websites-ohne-vue). Zeigen die Buttons nur Symbole, brauchst du auch das [Skript des Tooltips](/komponenten/tooltip#skript-für-websites-ohne-vue).

- Nach jeder Änderung meldet die Text Area ein `input`-Ereignis. Darauf kann das Skript hören, das den Entwurf speichert.
- Ein eigenes Skript erreicht den Editor mit `document.getElementById('beitrag').editor`, zum Beispiel für die Fragen [vor dem Veröffentlichen](#vor-dem-veröffentlichen). Eine Stelle zeigt und markiert es mit `editor.chain().setTextSelection({ from, to }).focus().run()`.
- Prüf den Text auf dem Server noch einmal, denn was ein Browser schickt, lässt sich verändern. Erlaubt sind nur die Elemente aus dem Abschnitt [Was der Text kann](#was-der-text-kann), dazu `<p>`, `<li>` und `<br>`.
- Links dürfen nur mit `https:`, `http:`, `mailto:`, `tel:`, `/` oder `#` beginnen.
- Kommt ein gespeicherter Text unverändert zurück, lass ihn auf dem Server, wie er ist. Sonst nähme deine Prüfung einem [älteren Text](#ältere-texte) zum Beispiel die Bilder, obwohl ihn niemand geändert hat.

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfRichTextEditor`

```vue-html
<DbfRichTextEditor
  v-model="text"
  label="Text des Beitrags"
  hint="Gib jedem Abschnitt eine Überschrift."
  name="beitrag"
  :error="errors.text" />
```

```ts
defineOptions({ inheritAttrs: false })

const {
  label,
  hint,
  error,
  optional = false,
  subheadings = false,
  english = false,
  look = 'separate',
  labels = 'words',
} = defineProps<{
  label: string
  hint?: string
  error?: string
  optional?: boolean
  subheadings?: boolean
  english?: boolean
  look?: 'separate' | 'in-blocks' | 'in-frame'
  labels?: 'words' | 'symbols' | 'both'
}>()

const html = defineModel<string>({ required: true })
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `subheadings` | Prop | `boolean` | `false` | Zeigt den Button „Unterüberschrift“ |
| `english` | Prop | `boolean` | `false` | Zeigt den Button „Englisch“ |
| `look` | Prop | `'separate' \| 'in-blocks' \| 'in-frame'` | `'separate'` | Die Form der Toolbar: einzelne Buttons, in Blöcken oder in einem Rahmen |
| `labels` | Prop | `'words' \| 'symbols' \| 'both'` | `'words'` | Was die Buttons zeigen: Wörter, Symbole oder beides. Bei `symbols` bringt die Komponente auch den Tooltip und die Erklärung der Symbole mit. |
| `v-model` | Model | `string` | – | Pflicht. Der Text als HTML. Ist er leer, ist auch der Wert leer. |

`label`, `hint`, `error` und `optional` sind wie bei [`DbfTextField`](/komponenten/text-field#schnittstelle-vue-und-nuxt). Weitere Attribute wie `name` gibt die Komponente an die verborgene `<textarea>` weiter. Toolbar, Tastenkürzel, Dialog, die Warnung bei älteren Texten und alle Sätze für Screenreader bringt sie mit. Die Komponente lädt Tiptap erst, wenn ein Editor auf der Seite steht.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-tint-selection` | Tönung markierter Wörter, während der Fokus auf einem Button liegt: 20&#8239;% der Textfarbe |
| `--dbf-color-role-selected`, `--dbf-color-role-on-selected` | dieselben Wörter für Menschen, die mehr Kontrast eingestellt haben |
| `--dbf-tint-badge` | Tönung englischer Wörter: 10&#8239;% der Textfarbe |
| `--dbf-border-hairline` | Linie um englische Wörter in den Kontrastmodi |
| `--dbf-color-role-heading` | Überschriften |
| `--dbf-text-size-h3`, `--dbf-text-size-min-h3`, `--dbf-text-size-lead` | Größe von Überschrift und Unterüberschrift |
| `--dbf-color-role-ornament` | Aufzählungszeichen und Nummern der Listen |
| `--dbf-color-role-link`, `--dbf-link-underline`, `--dbf-link-underline-offset` | Links im Text |
| `--dbf-color-role-border-control` | Rahmen und Linie zwischen Toolbar und Text |
| `--dbf-color-role-error` | Rahmen, Linie und Fehlermeldung nach einem Fehler |
| `--dbf-border-control` | Stärke von Rahmen und Linie |
| `--dbf-container-high` | Höhe des Fensters, ab der die Toolbar im Bild bleibt, 40&#8239;rem |
| `--dbf-container-shortcuts-symbol` | Breite der Spalte, unter der die Tasten in der Liste mit Symbolen unter den Namen stehen, 22&#8239;rem |
| `--dbf-motion-duration-without-script` | Kommt das Skript nicht, ist die Text Area nach dieser Zeit zu sehen, 3&nbsp;Sekunden |
| `--dbf-target-gap-floor` | Abstand des Textes zum Rahmen in einem Fenster unter 20&#8239;rem Breite |

Dazu kommen die [Tokens des Text Fields](/komponenten/text-field#verwendete-design-tokens), die [Tokens der Toolbar](/komponenten/toolbar#verwendete-design-tokens), die [Tokens der Disclosure](/komponenten/disclosure#verwendete-design-tokens) und die [Tokens des Dialogs](/komponenten/dialog#verwendete-design-tokens).

## Verwandte Komponenten

- [Text Area](/komponenten/text-area){lang=en} – für mehrere Zeilen Text ohne Gestaltung
- [Toolbar](/komponenten/toolbar) – fasst Buttons zusammen, die auf denselben Inhalt wirken
- [Ribbon](/komponenten/ribbon){lang=en} – für Programme, die viel mehr Buttons brauchen
- [Dialog](/komponenten/dialog) – fragt nach Adresse und Linktext
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2015): [Authoring Tool Accessibility Guidelines (ATAG) 2.0](https://www.w3.org/TR/ATAG20/){lang=en} – Richtlinien für Programme, mit denen man Inhalte macht: wie man sie bedient und was dabei entsteht.
- ETSI (2026): [EN&nbsp;301&nbsp;549 V4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf){lang=en}. Nach Abschnitt 5.10 muss ein solches Programm barrierefreie Inhalte möglich machen und dabei anleiten.
- Scott (2006): [Development of an Authoring Tool that Promotes Accessibility](https://onenet.illinois.gov/OneNetLibrary/27897/documents/Initiatives/IITAA/OneNet-White-Paper-Development-of-an-Authoring-Tool-that-Promotes-Accessibility.pdf){lang=en}. <span lang="en">Marucco, Stoddard, Ferenbach & Walsh</span> – ein Versuch mit zwölf Menschen ohne technische Kenntnisse. Selbst im Programm mit den Fragen nahmen vier von ihnen fette Wörter statt Überschriften.
- Lee, Ashok, Ramakrishnan (2021): [Bringing Things Closer: Enhancing Low-Vision Interaction Experience with Office Productivity Applications](https://pmc.ncbi.nlm.nih.gov/articles/PMC8871469/){lang=en}. <span lang="en">Proceedings of the ACM on Human-Computer Interaction</span> 5 – alle zehn Menschen mit Seheinschränkungen verschoben ihren vergrößerten Ausschnitt ständig zwischen Text und Buttons.
- Vera-Amaro, Rojano-Cáceres (2025): [Understanding Accessibility Needs of Blind Authors on CMS-Based Websites](https://arxiv.org/abs/2508.15045){lang=en}. <span lang="en">arXiv</span> – einfache Editoren wie TinyMCE schnitten besser ab, weil ihr Aufbau vorhersehbar ist und die Tastatur funktioniert.
- Mack, Cutrell, Lee, Morris (2021): [Designing Tools for High-Quality Alt Text Authoring](https://doi.org/10.1145/3441852.3471207){lang=en}. <span lang="en">Proceedings of the 23rd International ACM SIGACCESS Conference on Computers and Accessibility</span>.
- NV Access (2026): [NVDA User Guide](https://download.nvaccess.org/documentation/userGuide.html){lang=en}, Einstellung <span lang="en">„Font attributes“</span>. Überschriften, Listen und Links sagt NVDA von sich aus, fette Wörter nicht.
- CKSource (2026): [Accessibility support](https://ckeditor.com/docs/ckeditor5/latest/features/accessibility.html){lang=en} und [Editor license](https://ckeditor.com/docs/ckeditor5/latest/getting-started/licensing/license-and-legal.html){lang=en}. <span lang="en">CKEditor 5 Documentation</span>.
- Tiny (2026): [License key](https://www.tiny.cloud/docs/tinymce/latest/license-key/){lang=en}. <span lang="en">TinyMCE Documentation</span>.
- Tiptap (2026): [Accessibility](https://tiptap.dev/docs/guides/accessibility){lang=en}. <span lang="en">Tiptap Editor Docs</span> – sagt offen, dass die Barrierefreiheit in der Hand derer liegt, die den Editor zusammensetzen.
- Google (2026): [Style rich text input](https://developer.android.com/develop/ui/compose/text/rich-text-input){lang=en}. <span lang="en">Android Developers</span>.
- Apple (2026): [`TextEditor`](https://developer.apple.com/documentation/swiftui/texteditor). <span lang="en">Apple Developer Documentation</span>.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.1.2 [No Keyboard Trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.1.2 [Language of Parts](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html){lang=en}.
