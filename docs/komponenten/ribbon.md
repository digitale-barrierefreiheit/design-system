---
title: Ribbon
description: Eine Leiste mit vielen Buttons, die auf zwei bis vier Tabs verteilt sind – wann sich ein Ribbon lohnt, wie es aussieht und wie man es bedient.
status: entwurf
platforms: [web, vue]
---

<script setup>
import RibbonExample from '../.vitepress/theme/components/RibbonExample.vue'
</script>

# <span lang="en">Ribbon</span>

<p class="lead">Ein Ribbon ist eine Leiste mit vielen Buttons über einem Inhalt, etwa über einem langen Text. Die Buttons sind auf zwei bis vier Tabs verteilt. Klickst du auf einen Tab, erscheinen darunter seine Buttons. Viele kennen das aus Word. Dort heißt die Leiste Menüband.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div><p class="field-label demo-toolbar-label-above-hint">Kochbuch</p><p class="field-hint demo-toolbar-label">Zu den Buttons kommst du mit Alt+F10, zurück mit der Escape-Taste.</p><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: Kochbuch bearbeiten"><button type="button" class="ribbon-tab" role="tab" aria-selected="true" data-words="Start">Start</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Einfügen">Einfügen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Überprüfen">Überprüfen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Ansicht">Ansicht</button></div><div class="toolbar" role="tabpanel" aria-label="Beispiel: Kochbuch bearbeiten, Start"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Verlauf</legend><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Schrift</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Kursiv</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Absatz</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Suche</legend><button type="button" class="button-secondary">Suchen</button><button type="button" class="button-secondary">Ersetzen</button></fieldset></div></div><div class="field-input demo-toolbar-field"><p class="demo-toolbar-heading">Apfelkuchen vom Blech</p><p>Dieser Kuchen reicht für zwölf Stücke. Am besten schmeckt er, wenn er noch <strong>warm</strong> ist.</p><p class="demo-toolbar-heading demo-toolbar-subheading">Zutaten</p><ul><li>250&#8239;g Mehl</li><li>vier Äpfel</li><li>etwas Zimt</li></ul></div></div></div><figcaption class="example-caption">Das Ribbon eines Programms, in dem jemand ein Kochbuch schreibt. Der Tab „Start“ ist offen, „Wiederholen“ ist gerade nicht verfügbar.</figcaption></figure>

## Wann verwenden

Nimm ein Ribbon nur, wenn beides stimmt:

- In deinem Programm arbeiten Menschen oft und lange, zum Beispiel an einem Handbuch.
- Diese Menschen brauchen mehr Buttons, als in eine [Toolbar](/komponenten/toolbar) passen, also mehr als etwa zehn.

## Wann nicht verwenden

- Reicht eine Toolbar, dann nimm sie. Dort sieht man alle Buttons auf einmal, und niemand muss zuerst den richtigen Tab finden. In einem Versuch waren geübte Menschen mit einem Ribbon langsamer, als wenn sie alle Befehle auf einmal sahen (Scarr und andere 2012).
- Prüfe, ob wirklich alle Buttons nötig sind. In Word 2003 wählten Menschen in etwa einem Drittel der Fälle einen von nur fünf Befehlen: „Kopieren“, „Einfügen“, „Speichern“, „Rückgängig“ oder „Fett“ (Harris 2005).
- Auf einer Website für Besucher:innen steht nie ein Ribbon. Wer nur kurz da ist, will nicht erst lernen, was in welchem Tab steht.
- In Apps für Android und iOS gibt es kein Ribbon. In einem Versuch mit Smartphones waren Menschen am langsamsten, wenn die Leiste nicht alle Befehle auf einmal zeigte (Beattie und andere 2026).
- Ein Ribbon braucht viel Platz. Auf einem Smartphone füllt ein Ribbon schon mit sieben Buttons in jedem Tab fast die Hälfte des Fensters, mit doppelter Textgröße fast das ganze.
- Wirkt ein Button nur auf ein Bild oder eine Tabelle im Text, steht er direkt am Bild oder an der Tabelle. Dort haben höchstens zwei Buttons Platz. Brauchst du mehr, öffnet einer davon einen [Dialog](/komponenten/dialog), zum Beispiel „Bild ändern“. Wer den Bildschirm stark vergrößert, sieht Text und Ribbon oft nicht gleichzeitig. In einem Versuch mit zehn Menschen, die den Bildschirm vergrößern, gab es für die meisten Probleme zwei Gründe. Text und Ribbon lagen weit auseinander, und die Buttons waren über eine große Breite verteilt (Lee und andere 2021).
- Zu anderen Seiten oder Bereichen führt eine [Navigation](/komponenten/navigation), nie ein Tab.
- Für die Abschnitte einer Seite gibt es die Komponente [Tabs](/komponenten/tabs).

## Anatomie

<figure class="example"><div class="example-stage" inert><div><p class="field-label demo-toolbar-label">Rezept</p><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: Teile des Ribbons"><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Start">Start</button><button type="button" class="ribbon-tab" role="tab" aria-selected="true" data-words="Einfügen">Einfügen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Überprüfen">Überprüfen</button></div><div class="toolbar" role="tabpanel" aria-label="Beispiel: Teile des Ribbons, Einfügen"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Medien</legend><button type="button" class="button-secondary">Bild</button><button type="button" class="button-secondary">Video</button><button type="button" class="button-secondary">Datei</button></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Text</legend><button type="button" class="button-secondary">Link</button><button type="button" class="button-secondary">Tabelle</button><button type="button" class="button-secondary">Zitat</button></fieldset></div></div><div class="field-input demo-toolbar-field"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p></div></div></div><figcaption class="example-caption">Ein Ribbon über einem Rezept. Offen ist der Tab „Einfügen“.</figcaption></figure>

1. Tab (<span lang="en">tab</span>): öffnet eine Toolbar. Das Wort auf einem Tab nennen wir auf dieser Seite „Name“, zum Beispiel „Einfügen“.
2. Offener Tab (<span lang="en">selected tab</span>): hat die Farbe der Toolbar und oben einen Balken. Sein Name steht in Semibold.
3. Toolbar (<span lang="en">panel</span>): die Buttons des offenen Tabs auf einer ruhigen Fläche
4. Gruppe (<span lang="en">group</span>): Buttons, die zusammengehören
5. Name einer Gruppe (<span lang="en">group label</span>): steht über ihren Buttons, zum Beispiel „Medien“. In einer einzelnen Toolbar gibt es solche Namen nicht. Im Ribbon helfen sie, unter vielen Buttons den richtigen zu finden.
6. Sprunglink (<span lang="en">skip link</span>): „Zum Text springen“. Er ist das erste Element im Ribbon und führt an allen Buttons vorbei. Man sieht ihn erst, wenn man mit der Tabulatortaste zu ihm kommt. Dann steht er oben rechts.

## Varianten

Die Tabs eines Ribbons haben nur eine Form. Sie ähneln denen der Komponente [Tabs](/komponenten/tabs) und sehen aus wie Reiter. Der offene hat immer die Farbe der Fläche, die zu ihm gehört. Bei den Tabs ist das die Seite, im Ribbon die Toolbar.

### Wie die Buttons aussehen

Du kannst fast dasselbe wählen wie bei einer einzelnen Toolbar:

<figure class="example"><div class="example-stage" inert><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: Buttons in Blöcken"><button type="button" class="ribbon-tab" role="tab" aria-selected="true" data-words="Start">Start</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Einfügen">Einfügen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Überprüfen">Überprüfen</button></div><div class="toolbar toolbar-in-blocks" role="tabpanel" aria-label="Beispiel: Buttons in Blöcken, Start"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Verlauf</legend><button type="button" class="button-secondary button-backward"><span class="icon icon-undo" aria-hidden="true"></span>Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true"><span class="icon icon-redo" aria-hidden="true"></span>Wiederholen</button></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Schrift</legend><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked><span class="icon icon-bold" aria-hidden="true"></span>Fett</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Absatz</legend><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-heading" aria-hidden="true"></span>Überschrift</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-list" aria-hidden="true"></span>Liste</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox"><span class="icon icon-list-numbered" aria-hidden="true"></span>Nummerierung</label></fieldset></div></div></div><figcaption class="example-caption">Der Tab „Start“ mit Symbolen und Wörtern. Jede Gruppe ist ein Block.</figcaption></figure>

- Normalerweise stehen die Buttons einzeln. Du kannst jede Gruppe stattdessen als Block zeigen (siehe [Drei Formen der Toolbar](/komponenten/toolbar#drei-formen-der-toolbar)).
- Die dritte Form, ein Rahmen um die ganze Toolbar, passt nicht zu einem Ribbon. Der offene Tab geht hier ohne Linie in seine Toolbar über. So sieht man, zu welchem Tab die Buttons gehören.
- Auf den Buttons stehen Wörter, Symbole oder beides (siehe [Wörter oder Symbole](/komponenten/toolbar#wörter-oder-symbole)). In einem Ribbon stehen viele verschiedene Buttons, und nicht für jeden gibt es ein Symbol, das man kennt. Buttons ohne ein solches Symbol behalten immer ihr Wort.
- Alle Toolbars eines Ribbons haben dieselbe Form.

### Was hineingehört

- Ein Ribbon hat zwei bis vier Tabs. Jeder zeigt eine Toolbar mit zwei bis vier Gruppen und höchstens etwa zehn Buttons. Welche Buttons erlaubt sind, steht unter [Was in eine Toolbar gehört](/komponenten/toolbar#was-hineingehört).
- Im ersten Tab steht alles, was Menschen ständig brauchen, auch „Rückgängig“ und „Wiederholen“. So müssen sie selten den Tab wechseln.
- Jeder Button steht nur in einem Tab.
- Kein Tab kommt von selbst dazu, etwa wenn jemand ein Bild auswählt. Wer einen Screenreader nutzt oder den Bildschirm stark vergrößert, merkt das vielleicht nicht.
- Verteil die Buttons so, dass sie in jeder Toolbar etwa gleich viel Platz brauchen. Alle Toolbars sind so hoch wie die höchste. Stehen in einer nur wenige Buttons, bleibt darunter Platz leer.

### Wo ein Ribbon stehen darf

- Das Ribbon steht direkt über dem Inhalt, auf den die Buttons wirken, und ist so breit wie er.
- Ist der Inhalt ein Feld, stehen Beschriftung, Hilfetext und Fehlermeldung über dem Ribbon.
- Ein Ribbon steht nur auf dem Hintergrund der Seite, nie auf einem Band, in einer Card, in einer Notice oder in einem Dialog.
- Auf einer Seite steht höchstens ein Ribbon. Der Inhalt darunter hat keine weitere Toolbar.

### Wenig Platz

Jeder Tab ist so breit wie sein Name. Passen nicht alle nebeneinander, beginnt darunter eine neue Zeile. Auf den meisten Smartphones haben drei Tabs mit kurzen Namen nebeneinander Platz, vier meist nicht.

Kein Tab wechselt seinen Platz, wenn man einen anderen öffnet. Steht der offene Tab nicht in der untersten Zeile, berührt er seine Toolbar nicht. Dann zeigen der Balken und die Schrift, dass dieser Tab offen ist.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Übliche Textgröße</p><div class="demo-phone"><div><p class="field-label demo-toolbar-label">Rezept</p><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: Auf einem Smartphone"><button type="button" class="ribbon-tab" role="tab" aria-selected="true" data-words="Start">Start</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Einfügen">Einfügen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Überprüfen">Überprüfen</button></div><div class="toolbar" role="tabpanel" aria-label="Beispiel: Auf einem Smartphone, Start"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Verlauf</legend><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Schrift</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Kursiv</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Absatz</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></fieldset></div></div><div class="field-input demo-toolbar-field"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p><p>Heiz den Ofen auf 180 Grad vor. Rühr Butter, Zucker und Eier schaumig. Gib danach das Mehl dazu.</p><p>Schäl die Äpfel und schneide sie in dünne Scheiben. Streich den Teig auf das Blech und leg die Äpfel darauf.</p><p>Streu Zimt und Zucker darüber. Nach 40 Minuten im Ofen ist der Kuchen fertig.</p></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Doppelte Textgröße</p><div class="demo-column-window demo-phone demo-phone-doubled"><div><p class="field-label demo-toolbar-label">Rezept</p><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: Mit doppelter Textgröße"><button type="button" class="ribbon-tab" role="tab" aria-selected="true" data-words="Start">Start</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Einfügen">Einfügen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Überprüfen">Überprüfen</button></div><div class="toolbar" role="tabpanel" aria-label="Beispiel: Mit doppelter Textgröße, Start"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Verlauf</legend><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Schrift</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Kursiv</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Absatz</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></fieldset></div></div><div class="field-input demo-toolbar-field"><p>Für den Kuchen brauchst du <strong>250&#8239;g Mehl</strong>, vier Äpfel und etwas Zimt.</p><p>Heiz den Ofen auf 180 Grad vor. Rühr Butter, Zucker und Eier schaumig. Gib danach das Mehl dazu.</p><p>Schäl die Äpfel und schneide sie in dünne Scheiben. Streich den Teig auf das Blech und leg die Äpfel darauf.</p><p>Streu Zimt und Zucker darüber. Nach 40 Minuten im Ofen ist der Kuchen fertig.</p></div></div></div></div></div></div><figcaption class="example-caption">Auf einem Smartphone stehen die Buttons in mehreren Zeilen. Mit doppelter Textgröße sieht man den Text erst, wenn man scrollt.</figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe eines Tabs | mindestens 48&#8239;px |
| Abstand zwischen zwei Tabs | 4&#8239;px, nebeneinander und untereinander |
| Abstand vom Namen zum Rand des Tabs | 14&#8239;px. So beginnt der erste Name dort, wo auch der erste Button beginnt. |
| Balken | 4&#8239;px stark, an der Oberkante des offenen Tabs |
| Name eines Tabs | 18&#8239;px, beim offenen Tab in Semibold |
| Name einer Gruppe | Schrift 16&#8239;px, Abstand zu den Buttons 4&#8239;px |
| Buttons und ihre Abstände | wie in jeder Toolbar |
| Höhe der Toolbars | alle so hoch wie die höchste, damit sich beim Wechsel nichts verschiebt |
| Abstand zum Inhalt | keiner, wenn der Inhalt ein Feld ist: Das Ribbon endet direkt am Rahmen des Feldes. Sonst 16&#8239;px |

In einem Fenster unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, wird das Ribbon enger. Neben den Namen und den Buttons bleiben dort 10&#8239;px frei, zwischen zwei Tabs 4&#8239;px. Beides wächst nicht mit der Schrift. So bleibt mehr Platz für die Wörter.

## Zustände

| Zustand eines Tabs | Aussehen |
| --- | --- |
| Geschlossen | Der Name steht in der Textfarbe auf der Farbe der Seite, in einem feinen Rahmen. |
| Offen | Der Tab hat die Farbe der Toolbar und oben einen Balken, und sein Name steht in Semibold. Zwischen dem Tab und der Toolbar darunter ist keine Linie. |
| Zeiger darüber | Ein geschlossener Tab bekommt die Farbe der Toolbar mit einem Hauch der Linkfarbe, 8&#8239;%. Sein Name nimmt die Farbe an, die ein Link unter dem Zeiger hat. Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen liegt um den ganzen Tab, und das ist immer der offene. Denn die Pfeiltasten öffnen den nächsten Tab sofort. |
| Nicht verfügbar | Gibt es nicht. Einzelne Buttons können grau sein, wie [in jeder Toolbar](/komponenten/toolbar#nicht-verfügbar). |

<figure class="example"><div class="example-stage" inert><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: Zeiger und Fokus"><button type="button" class="ribbon-tab demo-focus" role="tab" aria-selected="true" data-words="Start">Start</button><button type="button" class="ribbon-tab demo-pointer" role="tab" aria-selected="false" data-words="Einfügen">Einfügen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Überprüfen">Überprüfen</button></div><div class="toolbar" role="tabpanel" aria-label="Beispiel: Zeiger und Fokus, Start"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Verlauf</legend><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Schrift</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Kursiv</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Absatz</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></fieldset></div></div></div><figcaption class="example-caption">„Start“ ist offen und hat den Fokus. „Einfügen“ sieht aus wie unter dem Mauszeiger.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus ist die Fläche der Toolbar etwas heller als die Seite, und der Balken ist hellblau.
- Wer mehr Kontrast eingestellt hat, sieht um die Toolbar und um alle Tabs Linien in einer kräftigen Farbe. Unter dem Zeiger wird die Linie eines geschlossenen Tabs doppelt so stark.
- In den Kontrastmodi von Windows verschwinden die Flächen. Linien um die Toolbar und um alle Tabs sieht man auch dort. Bei geschlossenen Tabs haben Name und Rahmen die Systemfarbe für Links. Am offenen Tab sieht man den Balken und die kräftigere Schrift.
- Auf Papier fehlt das Ribbon, denn dort kann man nichts drücken. Nur die Bilder auf dieser Seite zeigen es auch gedruckt.

## Verhalten

- Ein Klick auf einen Tab tauscht nur die Toolbar aus. Das Ribbon behält seine Höhe, und der Text darunter bleibt an seinem Platz. So verliert man die Stelle nicht, an der man gerade schreibt.
- Öffnet jemand das Programm, ist der erste Tab offen. Danach wechselt der Tab nur, wenn jemand selbst einen anderen öffnet. Auch nach einem Klick auf einen Button bleibt derselbe Tab offen.
- In einem Texteditor bleibt der Fokus im Text, wenn man auf einen Tab oder einen Button klickt. Das gilt auch, wenn man knapp danebenklickt. Was markiert ist, bleibt markiert. Führt ein Button zu einer anderen Stelle im Text, etwa „Nächster Kommentar“, sieht man danach diese Stelle.
- Das Ribbon lässt sich nicht einklappen, denn was verborgen ist, finden Menschen seltener. Das zeigt ein Versuch mit der Navigation von Websites, an dem 179 Menschen teilnahmen (<span lang="en">Nielsen Norman Group</span> 2016).
- Das Ribbon scrollt mit dem Text weg, wie eine Toolbar. Bliebe es stehen, würde es auf einem kleinen Bildschirm den Text verdecken.

<p class="example-with-script">Hier kannst du ein Ribbon ausprobieren, auch mit der <a href="#tastatur">Tastatur</a>. Im Tab „Start“ wirken die Buttons auf die Zeile „Apfelkuchen vom Blech“. Die Buttons in den anderen Tabs bewirken hier nichts.</p>

<figure class="example example-with-script"><div class="example-stage vp-raw"><RibbonExample /></div><figcaption class="example-caption">Öffne den Tab „Einfügen“. Die Toolbar wechselt, und das Rezept bleibt an seinem Platz.</figcaption></figure>

## Barrierefreiheit

Für blinde Menschen sind Ribbons oft mühsam. In einem Versuch mit Word drückten acht von zehn immer wieder die Tabulatortaste, bis sie den richtigen Button fanden. In einem zweiten Versuch drückten zehn von 14 mindestens einmal eine falsche Taste. Sie verließen so das Ribbon und mussten den Befehl von vorn suchen (Lee und andere 2020). Deshalb hat unser Ribbon wenige Tabs und einen Sprunglink. Die Escape-Taste führt zurück in den Text. Mit Alt+F10 kommt man zum offenen Tab und wieder zurück.

### Name, Rolle und Zustand

- Die Tabs stehen in einem Element mit `role="tablist"`. Sein Name sagt, was man mit den Buttons tut, zum Beispiel `aria-label="Rezept bearbeiten"`.
- Jeder Tab ist ein `<button>` mit `role="tab"`. Ob er offen ist, sagt `aria-selected`. Welche Toolbar zu ihm gehört, sagt `aria-controls`.
- Jede Toolbar hat `role="tabpanel"` und heißt wie ihr Tab (`aria-labelledby`).
- Geschlossene Toolbars haben das Attribut `inert`. Dann erreicht man sie weder mit der Tabulatortaste noch mit einem Screenreader. Auch die Suche des Browsers findet sie nicht. Zeig deshalb in der Hilfe deines Programms, welcher Button in welchem Tab steht.
- Jede Gruppe ist ein `<fieldset>`. Der Name der Gruppe steht in der `<legend>`, damit Screenreader ihn vor den Buttons vorlesen können.
- Am Ende des Ribbons steht eine unsichtbare Zeile mit `role="status"`, die Screenreader vorlesen. Nach „Rückgängig“ und „Wiederholen“ steht darin, was sich geändert hat. Drückt jemand einen grauen Button, steht darin der Grund. Es gibt nur diese eine Zeile für alle Toolbars. Eine Zeile in einer geschlossenen Toolbar lesen Screenreader nicht vor.

### Tastatur

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | geht vom Link „Zum Text springen“ zum offenen Tab und dann zu jedem Button seiner Toolbar. Danach kommt der Text, wenn man darin schreiben kann. Einen Text, den man nur liest, überspringt die Taste. |
| Umschalt+<wbr>Tabulatortaste | geht denselben Weg zurück |
| Pfeiltaste nach rechts oder links | öffnet auf einem Tab den Tab daneben. Nach dem letzten Tab kommt wieder der erste. |
| Pos1, Ende | öffnet auf einem Tab den ersten oder den letzten Tab |
| Escape-Taste | führt aus dem Ribbon zurück in den Text, an die Stelle, an der man zuletzt war. Wer noch nicht im Text war, kommt an den Anfang des Textes. Ein offenes [Popover](/komponenten/popover) oder ein offener [Tooltip](/komponenten/tooltip) schließt sich beim ersten Druck, und erst der zweite führt in den Text. |
| Alt+F10 | führt zum offenen Tab, von jeder Stelle außerhalb des Ribbons. Ist der Fokus schon im Ribbon, führt Alt+F10 wie die Escape-Taste zurück in den Text. |

- Auf den Buttons wirken dieselben Tasten wie [in einer einzelnen Toolbar](/komponenten/toolbar#tastatur).
- Wer eine Pfeiltaste gedrückt hält, öffnet nur den nächsten Tab. Sonst würde das Ribbon flackern (Erfolgskriterium 2.3.1).
- Auf einem Tab brauchen manche Screenreader den ersten Druck auf die Escape-Taste für sich selbst, zum Beispiel NVDA (NV Access 2026). Dann drückt man sie noch einmal oder nimmt Alt+F10.
- Alt+F10 kennen manche schon aus anderen Texteditoren im Web. Auf dem Mac heißt die Alt-Taste Wahltaste, und für F10 braucht man oft zusätzlich die Taste fn.
- Auf manchen Computern hat Alt+F10 schon eine andere Aufgabe, zum Beispiel unter Linux. Dort kommt man mit Umschalt+<wbr>Tabulatortaste aus dem Text zu den Buttons.
- Nenne die Escape-Taste und Alt+F10 im Hilfetext über dem Ribbon oder in der Hilfe deines Programms. Sonst kennen nur wenige diese Tasten. Zeigen die Buttons nur Symbole, nenne allein Alt+F10. Denn dort schließt die Escape-Taste zuerst den Tooltip.
- Wer einen Text mit einem Screenreader nur liest, kommt nach der Escape-Taste wahrscheinlich an den Anfang des Textes. Denn der Browser weiß nicht, an welcher Stelle ein Screenreader liest. Das haben wir noch nicht geprüft.

In Safari auf dem Mac erreicht die Tabulatortaste Buttons und Links erst nach zwei Einstellungen (siehe [Tabulatortaste in Safari](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac)).

### Zielgröße

Jeder Tab und jeder Button ist mindestens 44&#8239;×&#8239;44&#8239;px groß (Erfolgskriterium 2.5.5). Zwischen zwei einzelnen Buttons liegen mindestens 8&#8239;px. In einem Block und in einem Segmented Button stoßen sie aneinander.

Zwischen zwei Tabs liegen wie bei der Komponente Tabs nur 4&#8239;px statt der 8&#8239;px aus [Prinzip&nbsp;5](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand). So sieht man, dass die Tabs zusammengehören. Wer den falschen trifft, öffnet mit dem nächsten Klick den richtigen, und nichts geht dabei verloren.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Geschlossener Tab: `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Geschlossener Tab: `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Offener Tab: `blue-800` auf `blue-75` | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Offener Tab: `neutral-50` auf `neutral-900` | dunkel | 13,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Unter dem Zeiger: Name auf der getönten Fläche | hell | 11,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Unter dem Zeiger: Name auf der getönten Fläche | dunkel | 12,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name einer Gruppe: `anthracite` auf `blue-75` | hell | 11,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name einer Gruppe: `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Balken `blue` auf `blue-75` | hell | 4,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Der feine Rahmen eines geschlossenen Tabs hebt sich mit 1,9&#8239;:&#8239;1 nur schwach von der Seite ab, im dunklen Modus mit 2,3&#8239;:&#8239;1. Das genügt, denn der Name hat genug Kontrast. Welcher Tab offen ist, zeigen der Balken und die Schrift.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.4 Textgröße ändern, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.1.2 Keine Tastaturfalle, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.1 Blöcke umgehen, 2.4.3 Fokus-Reihenfolge, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 3.2.1 Bei Fokus, 3.3.2 Beschriftungen oder Anweisungen, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Der Name eines Tabs ist ein einziges Wort mit höchstens etwa zehn Buchstaben. Er sagt, was man mit den Buttons tut oder ändert: „Einfügen“, „Überprüfen“, „Ansicht“.
- Eine Ausnahme ist der erste Tab: Er heißt immer „Start“, wie in Word.
- Namen wie „Extras“ oder „Mehr“ sagen nicht, was im Tab steht.
- Kein Button heißt wie ein Tab. Ein Button, der etwas Kopiertes einfügt, heißt deshalb nicht „Einfügen“, sondern zum Beispiel „Kopie einfügen“.
- Auch der Name einer Gruppe ist ein einziges Wort. Er sagt, was die Buttons gemeinsam haben: „Schrift“, „Medien“.
- Im Tab „Einfügen“ steht auf jedem Button nur, was man einfügt: „Bild“, „Tabelle“. Für Screenreader folgt unsichtbar das Wort „einfügen“, denn sie lesen den Namen des Tabs nicht vor jedem Button vor.
- „Kursiv“ bekommt nur ein Programm, in dem Menschen Werktitel oder fremdsprachige Begriffe schreiben. Zum Hervorheben ist kursive Schrift nicht da (siehe [Hervorheben](/marke/typografie#hervorheben)).
- Sonst gelten für die Wörter [die Richtlinien der Toolbar](/komponenten/toolbar#inhaltliche-richtlinien).

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: So"><button type="button" class="ribbon-tab" role="tab" aria-selected="true" data-words="Start">Start</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Einfügen">Einfügen</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Überprüfen">Überprüfen</button></div><div class="toolbar" role="tabpanel" aria-label="Beispiel: So, Start"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Verlauf</legend><button type="button" class="button-secondary button-backward">Rückgängig</button><button type="button" class="button-secondary" aria-disabled="true">Wiederholen</button></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Schrift</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Kursiv</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Absatz</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Überschrift</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Liste</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Nummerierung</label></fieldset></div></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="ribbon"><div class="ribbon-tabs" role="tablist" aria-label="Beispiel: Nicht so"><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Verlauf">Verlauf</button><button type="button" class="ribbon-tab" role="tab" aria-selected="true" data-words="Schrift">Schrift</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Absatz">Absatz</button><button type="button" class="ribbon-tab" role="tab" aria-selected="false" data-words="Einfügen">Einfügen</button></div><div class="toolbar" role="tabpanel" aria-label="Beispiel: Nicht so, Schrift"><fieldset class="toolbar-group"><legend class="toolbar-group-label">Stil</legend><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button toggle-button-without-check-mark"><input class="toggle-button-control" type="checkbox">Kursiv</label></fieldset><fieldset class="toolbar-group"><legend class="toolbar-group-label">Farbe</legend><button type="button" class="button-secondary">Hervorheben</button></fieldset></div></div></div></div></div><figcaption class="example-caption">Bei „So“ stehen „Fett“ und „Überschrift“ im selben Tab. Bei „Nicht so“ steht „Überschrift“ im Tab „Absatz“, und man muss oft wechseln.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| Alles, was man ständig braucht, im ersten Tab | „Fett“ in einem Tab, „Überschrift“ in einem anderen |
| Namen wie „Einfügen“ und „Überprüfen“ | Namen wie „Extras“ und „Mehr“ |
| Ein Ribbon, das immer gleich hoch ist | Ein Ribbon, das den Text bei jedem Wechsel verschiebt |
| Buttons für ein Bild direkt am Bild | Ein Tab, der erst erscheint, wenn jemand ein Bild auswählt |
| Eine Toolbar, wenn zehn Buttons reichen | Ein Ribbon mit drei Buttons in jedem Tab |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.ribbon` | Auf einem `<div>` um den Link, die Tabs und die Toolbars. Folgt direkt darauf ein Feld (`.field-input`), endet das Ribbon an dessen Rahmen. |
| `.toolbar-skip` | Auf dem Link zum Text, dem ersten Element im Ribbon. `href` nennt die `id` des Textes. |
| `.ribbon-tabs` | Auf einem `<div role="tablist">` mit `aria-label`: die Reihe der Tabs |
| `.ribbon-tab` | Auf einem `<button role="tab">`: ein Tab |
| `data-words` | Auf dem Tab: noch einmal sein Name. So hält das CSS den Platz für die Schrift in Semibold frei, und kein Name verschiebt sich, wenn man einen anderen Tab öffnet. |
| `.toolbar` | Auf einem `<div role="tabpanel">`: eine Toolbar für jeden Tab, in derselben Reihenfolge. Alle außer der offenen haben das Attribut `inert`. |
| `.toolbar-in-blocks` | Zusatz an allen Toolbars des Ribbons: Die Buttons jeder Gruppe bilden einen Block. |
| `role="status"` | Auf einem leeren `<p class="visually-hidden">` am Ende des Ribbons. In diese Zeile schreibt das Skript den Satz, den Screenreader nach einem Klick vorlesen. Nach fünf Sekunden ist sie wieder leer. Die einzelnen Toolbars haben hier keine solche Zeile. |
| `.toolbar-group-label` | Auf der `<legend>` eines `<fieldset class="toolbar-group">`: der Name einer Gruppe. Auch ein Segmented Button bekommt so einen Namen, in seiner eigenen `<legend>`. |

Ribbon und Text stehen in einem gemeinsamen Element, damit sie gleich breit sind. Schreibt man in den Text, ist das ein `<div class="field">` wie bei der [Text Area](/komponenten/text-area). Direkt darin stehen Beschriftung, Hilfetext, Fehlermeldung, Ribbon und Text, in dieser Reihenfolge. Steht noch ein Element um Ribbon und Text, ändert das Ribbon beim Schreiben seine Breite.

Das Beispiel ist gekürzt: Jeder Tab zeigt nur eine Gruppe.

```html
<div class="field">
  <p class="field-label" id="rezept-name">Rezept</p>
  <p class="field-hint" id="rezept-hinweis">
    Zu den Buttons kommst du mit Alt+F10, zurück mit der
    Escape-Taste.
  </p>
  <div class="ribbon">
    <a class="toolbar-skip" href="#rezept">
      Zum Text springen
    </a>
    <div
      class="ribbon-tabs"
      role="tablist"
      aria-label="Rezept bearbeiten">
      <button
        type="button"
        class="ribbon-tab"
        role="tab"
        id="tab-start"
        aria-controls="toolbar-start"
        aria-selected="true"
        data-words="Start">
        Start
      </button>
      <button
        type="button"
        class="ribbon-tab"
        role="tab"
        id="tab-einfuegen"
        aria-controls="toolbar-einfuegen"
        aria-selected="false"
        tabindex="-1"
        data-words="Einfügen">
        Einfügen
      </button>
    </div>
    <div
      class="toolbar"
      role="tabpanel"
      id="toolbar-start"
      aria-labelledby="tab-start">
      <fieldset class="toolbar-group">
        <legend class="toolbar-group-label">Schrift</legend>
        <label
          class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox">
          Fett
        </label>
        <label
          class="toggle-button toggle-button-without-check-mark">
          <input
            class="toggle-button-control"
            type="checkbox">
          Kursiv
        </label>
      </fieldset>
    </div>
    <div
      class="toolbar"
      role="tabpanel"
      id="toolbar-einfuegen"
      aria-labelledby="tab-einfuegen"
      inert>
      <fieldset class="toolbar-group">
        <legend class="toolbar-group-label">Medien</legend>
        <button type="button" class="button-secondary">
          <span>
            Bild
            <span class="visually-hidden">einfügen</span>
          </span>
        </button>
        <button type="button" class="button-secondary">
          <span>
            Video
            <span class="visually-hidden">einfügen</span>
          </span>
        </button>
      </fieldset>
    </div>
    <p class="visually-hidden" role="status"></p>
  </div>
  <div
    class="field-input"
    id="rezept"
    role="textbox"
    aria-multiline="true"
    aria-labelledby="rezept-name"
    aria-describedby="rezept-hinweis"
    contenteditable="true">
    <p>Für den Kuchen brauchst du vier Äpfel.</p>
  </div>
</div>
```

Das Element mit `contenteditable` steht hier für deinen Text:

- Kann man den Text formatieren, schreib den Editor nicht selbst. Nimm zum Beispiel Tiptap, auf dem auch unser [Rich Text Editor](/komponenten/rich-text-editor) aufbaut. Achte darauf, dass sich der Editor die markierten Wörter merkt, während der Fokus im Ribbon ist. Ein Element, das nur `contenteditable` hat, vergisst sie in Safari, wenn jemand nur mit der Tastatur arbeitet.
- Die Tabulatortaste muss immer aus dem Text hinausführen. Viele Editoren rücken damit Listen ein. Schalte das ab.
- Der Text steht im selben Dokument, nicht in einem `<iframe>`. Sonst erreicht das Skript ihn nicht.
- Kann man den Text nur lesen, nimm ein `<section>` mit `aria-labelledby` oder `aria-label` und mit `tabindex="-1"`. Dann kann auch dieser Text den Fokus bekommen.
- Die `id` steht auf dem Element, das den Fokus bekommt, nicht auf einem Element darum.
- Führt ein Button zu einer anderen Stelle, etwa „Nächster Kommentar“, setzt du in einem Texteditor die Schreibmarke dorthin. In einem Text, den man nur liest, bekommt die Stelle `aria-current="true"` und `tabindex="-1"`. Dann führt auch die Escape-Taste dorthin.

### Skript für Websites ohne Vue

Ein Ribbon braucht Skripte. Ohne sie öffnet sich kein Tab, und auch die Buttons bewirken nichts. Dieses Skript öffnet die Tabs. Außerdem führen damit der Link „Zum Text springen“, die Escape-Taste und Alt+F10 vom Ribbon in den Text. Alt+F10 führt auch zurück zum Ribbon. Wer schon im Text war, kommt wieder an dieselbe Stelle:

```js
// Öffnet einen Tab, nach einem Klick oder einer Taste. Die
// anderen Toolbars bekommen das Attribut `inert`.
function openRibbonTab(tab) {
  const tabs = [...tab.parentElement.children]
  const findToolbar = (name) => {
    const id = name.getAttribute('aria-controls')
    return document.getElementById(id)
  }
  // Steht der Fokus in der Toolbar, die sich schließt,
  // bekommt ihn der Tab, der sich öffnet.
  const hadFocus = tabs.some((name) =>
    findToolbar(name).contains(document.activeElement),
  )
  if (hadFocus) tab.focus()
  for (const name of tabs) {
    const isOpen = name === tab
    name.setAttribute('aria-selected', isOpen)
    name.tabIndex = isOpen ? 0 : -1
    findToolbar(name).inert = !isOpen
  }
}

document.addEventListener('click', ({ target }) => {
  const tab = target.closest?.('.ribbon-tab')
  if (tab) openRibbonTab(tab)
})

document.addEventListener('keydown', (event) => {
  const { key, altKey, ctrlKey, metaKey } = event
  const tab = event.target.closest?.('.ribbon-tab')
  if (!tab || altKey || ctrlKey || metaKey) return
  const tabs = [...tab.parentElement.children]
  const isRtl = getComputedStyle(tab).direction === 'rtl'
  const index = tabs.indexOf(tab)
  const next = {
    ArrowRight: index + (isRtl ? -1 : 1),
    ArrowLeft: index + (isRtl ? 1 : -1),
    Home: 0,
    End: tabs.length - 1,
  }[key]
  if (next === undefined) return
  event.preventDefault()
  // Hält jemand die Taste gedrückt, zählt sie nur einmal.
  // Sonst würde das Ribbon flackern.
  if (event.repeat) return
  const chosen = tabs.at(next % tabs.length)
  openRibbonTab(chosen)
  chosen.focus()
})

// Der Link vor den Tabs nennt den Text, zu dem das Ribbon
// gehört. Auf einer Seite steht höchstens ein Ribbon.
function findRibbon() {
  const link = document.querySelector('.ribbon > a')
  const id = decodeURIComponent(link?.hash.slice(1) ?? '')
  const text = document.getElementById(id)
  return { ribbon: link?.parentElement, text }
}

// Wo ein Absatz in dem Teil der Seite steht, den man sieht
function findInView(paragraph) {
  const { left, top } = paragraph.getBoundingClientRect()
  const { offsetLeft, offsetTop } = visualViewport
  const place = [left - offsetLeft, top - offsetTop]
  return place.map(Math.round).join()
}

// Wie weit alles gescrollt ist, worin das Ribbon steht
function readRibbonScroll(ribbon) {
  const scrolled = []
  let part = ribbon
  while ((part = part.parentElement))
    scrolled.push([part, part.scrollLeft, part.scrollTop])
  return scrolled
}

// Merkt sich eine Stelle im Text: ein Element, das den Fokus
// hatte oder bekommen soll, den Absatz mitten im Fenster und
// wie weit die Seite gescrollt ist.
let ribbonPlace
function noteRibbonPlace(element) {
  const { ribbon, text } = findRibbon()
  const view = visualViewport
  const middle = document.elementFromPoint(
    view.offsetLeft + view.width / 2,
    view.offsetTop + view.height / 2,
  )
  const isInText = middle !== text && text.contains(middle)
  const paragraph = isInText ? middle : null
  ribbonPlace = {
    element,
    paragraph,
    inView: paragraph && findInView(paragraph),
    scrolled: readRibbonScroll(ribbon),
    current: text.querySelector('[aria-current]'),
  }
}

// Ganz am Anfang des Ereignisses, denn manche Buttons
// verschwinden, sobald sie den Fokus verlieren
document.addEventListener(
  'focusout',
  ({ target }) => {
    if (findRibbon().text?.contains(target))
      noteRibbonPlace(target)
  },
  true,
)

// Führt an diese Stelle zurück oder, wenn noch niemand im
// Text war, an dessen Anfang.
function goToRibbonText() {
  const { ribbon, text } = findRibbon()
  // Hat ein Button inzwischen zu einer anderen Stelle
  // geführt, trägt sie das Attribut `aria-current`.
  const current = text.querySelector('[aria-current]')
  const isElsewhere =
    current && current !== ribbonPlace?.current
  const place = isElsewhere ? undefined : ribbonPlace
  const element = place?.element ?? current ?? text
  const scrolled = place?.scrolled ?? readRibbonScroll(ribbon)
  const scrollBack = () => {
    for (const [part, left, top] of scrolled)
      part.scrollTo({ left, top, behavior: 'instant' })
  }
  element.focus({ preventScroll: true })
  // Ist dieses Element weg, bekommt der Text den Fokus.
  if (document.activeElement !== element)
    text.focus({ preventScroll: true })
  scrollBack()
  setTimeout(() => {
    if (!text.contains(document.activeElement)) return
    // Scrollt die Seite gerade noch sanft, steht sie in
    // Chrome und Edge erst beim zweiten Mal genau dort.
    scrollBack()
    // Meistens steht dann alles wieder, wo es war.
    const { paragraph, inView } = place ?? {}
    if (paragraph && findInView(paragraph) === inView) return
    // Hat inzwischen jemand die Seite vergrößert oder ist
    // der Text länger geworden, steht die Stelle nicht mehr
    // im Fenster. Viele Texteditoren setzen die Schreibmarke
    // erst nach einem Moment an ihren Platz.
    findRibbonPlace()?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: 'instant',
    })
  }, 50)
}

// Ein Element im Text, das den Fokus hat, sonst der Absatz
// mit der Schreibmarke oder der zuletzt gelesene Absatz
function findRibbonPlace() {
  const { text } = findRibbon()
  if (document.activeElement !== text)
    return document.activeElement
  const { focusNode: node } = getSelection()
  const isWriting = text.isContentEditable && node !== text
  if (isWriting && text.contains(node))
    return node.closest ? node : node.parentElement
  return ribbonPlace ? ribbonPlace.paragraph : text
}

document.addEventListener('click', (event) => {
  if (!event.target.closest?.('.ribbon > a')) return
  event.preventDefault()
  goToRibbonText()
})

// Alt+F10 führt zum offenen Tab und wieder zurück. Auch die
// Escape-Taste führt zurück, außer es ist ein Popover oder
// ein Dialog offen.
document.addEventListener('keydown', (event) => {
  const { key, altKey, ctrlKey, metaKey, shiftKey } = event
  const { ribbon, text } = findRibbon()
  if (!ribbon || event.defaultPrevented) return
  if (ctrlKey || metaKey || shiftKey) return
  if (document.querySelector('dialog:modal')) return
  const isInside = ribbon.contains(event.target)
  const isWayBack =
    key === 'Escape' &&
    isInside &&
    !ribbon.querySelector(':popover-open')
  if (!isWayBack && !(key === 'F10' && altKey)) return
  event.preventDefault()
  if (event.repeat) return
  if (isInside) return goToRibbonText()
  // Wer nur liest, hat den Fokus oft gar nicht im Text.
  const isReading = !text.matches(
    'textarea, [contenteditable]',
  )
  if (isReading && event.target.contains(text))
    noteRibbonPlace(text)
  // Manche Browser zeigen den Fokusrahmen nach dieser Taste
  // nicht von selbst.
  ribbon
    .querySelector('[aria-selected="true"]')
    .focus({ focusVisible: true })
})
```

Für die Buttons brauchst du außerdem [das Skript der Toolbar](/komponenten/toolbar#skript-fur-websites-ohne-vue) und die Skripte, die dort genannt sind. Nach „Rückgängig“ und „Wiederholen“ rufst du auch hier `sayInToolbar(button, satz)` auf. Dann hören Menschen mit Screenreader, was sich geändert hat.

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

```vue-html
<div>
  <DbfRibbon
    v-model="openTab"
    v-model:status="lastChange"
    label="Rezept bearbeiten"
    content-id="rezept">
    <DbfRibbonTab id="start" label="Start">
      <DbfToolbarGroup label="Schrift">
        <DbfToggleButton v-model="isBold" hide-check-mark>
          Fett
        </DbfToggleButton>
        <DbfToggleButton v-model="isItalic" hide-check-mark>
          Kursiv
        </DbfToggleButton>
      </DbfToolbarGroup>
    </DbfRibbonTab>
    <DbfRibbonTab id="einfuegen" label="Einfügen">
      <DbfToolbarGroup label="Medien">
        <DbfToolbarButton @click="addPicture">
          Bild
          <span class="visually-hidden">einfügen</span>
        </DbfToolbarButton>
        <DbfToolbarButton @click="addVideo">
          Video
          <span class="visually-hidden">einfügen</span>
        </DbfToolbarButton>
      </DbfToolbarGroup>
    </DbfRibbonTab>
  </DbfRibbon>
  <RecipeEditor id="rezept" />
</div>
```

`RecipeEditor` steht hier für den Texteditor deines Programms. Für den Text gilt dasselbe wie oben beim HTML. Auch dieses Beispiel ist gekürzt: Jeder Tab zeigt nur eine Gruppe.

### `DbfRibbon`

```ts
const {
  label,
  contentId,
  look = 'separate',
  labels = 'both',
  skipLabel = 'Zum Text springen',
} = defineProps<{
  label: string
  contentId: string
  look?: 'separate' | 'in-blocks'
  labels?: 'both' | 'words' | 'symbols'
  skipLabel?: string
}>()

const openTab = defineModel<string>()
const status = defineModel<string>('status')

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop | `string` | – | Pflicht. Der Name des Ribbons für Screenreader. Dieser Name sagt, was man mit den Buttons tut. |
| `contentId` | Prop | `string` | – | Pflicht. Die `id` des Textes, auf den die Buttons wirken. Sie steht auf dem Element, das den Fokus bekommt, nicht auf einem Element darum. Dorthin führen der Link, die Escape-Taste und Alt+F10. |
| `look` | Prop | `'separate' \| 'in-blocks'` | `'separate'` | Die Form aller Toolbars: einzelne Buttons oder in Blöcken |
| `labels` | Prop | `'both' \| 'words' \| 'symbols'` | `'both'` | Was die Buttons aller Toolbars zeigen, wie bei [`DbfToolbar`](/komponenten/toolbar#dbftoolbar) |
| `skipLabel` | Prop | `string` | `'Zum Text springen'` | Der Text des Links |
| `v-model` | Model | `string` | `id` der ersten Toolbar | Die `id` der offenen Toolbar. Ohne `v-model` merkt sich die Komponente selbst, welcher Tab offen ist. |
| `v-model:status` | Model | `string` | – | Ein Satz dazu, was sich nach „Rückgängig“ oder „Wiederholen“ geändert hat, wie bei [`DbfToolbar`](/komponenten/toolbar#dbftoolbar) |
| `default` | Slot | – | – | Zwei bis vier `DbfRibbonTab` |

### `DbfRibbonTab`

```ts
const { id, label } = defineProps<{
  id: string
  label: string
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `id` | Prop | `string` | – | Pflicht. Die `id` der Toolbar im HTML. Jede `id` kommt auf der Seite nur einmal vor. |
| `label` | Prop | `string` | – | Pflicht. Der Name des Tabs |
| `default` | Slot | – | – | Die Gruppen der Toolbar, zuletzt ein `DbfSegmentedButton`, wenn du einen brauchst |

- Jeder `DbfRibbonTab` ist eine Toolbar. Für seine Buttons gilt alles, was bei [`DbfToolbar`](/komponenten/toolbar#dbftoolbar) steht.
- In einem Ribbon wird jede `DbfToolbarGroup` zu einem `<fieldset>` und braucht ein `label`. Dieser Name steht sichtbar über den Buttons.
- Auch die `legend` eines `DbfSegmentedButton` ist hier zu sehen. Die Prop `hideLegend` lässt du weg.
- Der Link, die Escape-Taste und Alt+F10 wirken wie im Skript für Websites ohne Vue.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-calm` | Fläche der Toolbar und des offenen Tabs |
| `--dbf-color-role-background` | Fläche der geschlossenen Tabs |
| `--dbf-color-role-ornament` | Balken |
| `--dbf-color-role-heading` | Name des offenen Tabs |
| `--dbf-color-role-text` | Namen der geschlossenen Tabs und der Gruppen |
| `--dbf-color-role-calm-link`, `--dbf-color-role-calm-link-hover` | Hauch auf einem Tab unter dem Zeiger und die Farbe seines Namens |
| `--dbf-tint-hover` | Stärke dieses Hauchs |
| `--dbf-color-role-border` | Rahmen der geschlossenen Tabs |
| `--dbf-color-role-border-control` | Linien um Toolbar und Tabs für Menschen, die mehr Kontrast eingestellt haben |
| `--dbf-border-accent` | Stärke des Balkens |
| `--dbf-border-hairline`, `--dbf-border-control` | Stärke der Linien, über einem Feld so stark wie dessen Rahmen |
| `--dbf-target-web`, `--dbf-target-web-floor` | Mindesthöhe eines Tabs, dazu kommt der Balken. Das zweite Token gilt in einem Fenster unter 20&#8239;rem Breite. |
| `--dbf-target-gap-floor` | Abstände in einem Fenster unter 20&#8239;rem Breite |

Die übrigen Tokens stehen auf den Seiten der [Toolbar](/komponenten/toolbar), des [Buttons](/komponenten/button) und des [Toggle Buttons](/komponenten/toggle-button).

## Verwandte Komponenten

- [Toolbar](/komponenten/toolbar) – zeigt alle Buttons auf einmal und reicht fast immer
- [Tabs](/komponenten/tabs) – zeigen einen von mehreren Abschnitten einer Seite
- [Rich Text Editor](/komponenten/rich-text-editor){lang=en} – hat eine einzige Toolbar und genügt für Beiträge auf einer Website
- [Popover](/komponenten/popover){lang=en} – öffnet wenige Einstellungen direkt neben seinem Button
- [Navigation](/komponenten/navigation) – führt zu anderen Seiten und Bereichen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Lee, Ashok, Ramakrishnan (2020): [Repurposing Visual Input Modalities for Blind Users: A Case Study of Word Processors](https://pmc.ncbi.nlm.nih.gov/articles/PMC7871701/){lang=en}. <span lang="en">IEEE International Conference on Systems, Man, and Cybernetics</span> – zwei Versuche mit zehn und 14 blinden Menschen und dem Ribbon von Word.
- Lee, Ashok, Ramakrishnan (2021): [Bringing Things Closer: Enhancing Low-Vision Interaction Experience with Office Productivity Applications](https://pmc.ncbi.nlm.nih.gov/articles/PMC8871469/){lang=en}. <span lang="en">Proceedings of the ACM on Human-Computer Interaction</span> 5 – zehn Menschen mit Seheinschränkungen, die den Bildschirm vergrößern. Die meisten Probleme kamen vom weiten Weg zwischen Text und Ribbon und von der Breite des Ribbons.
- Scarr, Cockburn, Gutwin, Bunt (2012): [Improving Command Selection with CommandMaps](https://doi.org/10.1145/2207676.2207713){lang=en}. <span lang="en">Proceedings of the SIGCHI Conference on Human Factors in Computing Systems</span> – Geübte fanden Befehle schneller, wenn alle auf einmal zu sehen waren. Bei Ungeübten gab es keinen Unterschied.
- Beattie, Yeh, Cockburn, Gutwin (2026): [Comparing Chords, Hotkeys, and Toolbars for Mobile Command Selection](https://doi.org/10.1145/3831423.3831454){lang=en}. <span lang="en">Graphics Interface</span> – auf dem Smartphone war eine Leiste, die alle Befehle zeigte, am schnellsten.
- Harris (2005): [No Distaste for Paste](https://jensenharris.com/blog/no-distaste-for-paste-why-the-ui-part-7-2){lang=en}. Wie oft Menschen welche Befehle in Word 2003 benutzten.
- <span lang="en">Nielsen Norman Group</span> (2016): [Hamburger Menus and Hidden Navigation Hurt UX Metrics](https://www.nngroup.com/articles/hamburger-menus/){lang=en}. 179 Menschen auf sechs Websites – was in einem Menü lag, fanden sie seltener.
- Microsoft (2026): [Ribbons](https://learn.microsoft.com/en-us/windows/win32/uxguide/cmd-ribbons){lang=en}. <span lang="en">Windows User Experience Interaction Guidelines</span> – für wenige Befehle lohnt sich ein Ribbon vielleicht nicht. Was man ständig braucht, steht im ersten Tab.
- W3C (2026): [Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – Rollen und Tasten der Tabs.
- NV Access (2026): [browseMode.py](https://github.com/nvaccess/nvda/blob/master/source/browseMode.py){lang=en}. Der Quelltext von NVDA: Auf einem Tab beendet der erste Druck auf die Escape-Taste nur den Fokusmodus von NVDA. In diesem Modus gehen die Tasten an die Seite. Von diesem ersten Druck erfährt die Seite nichts.
- CKSource (2026): [Accessibility support](https://ckeditor.com/docs/ckeditor5/latest/features/accessibility.html){lang=en}. <span lang="en">CKEditor 5 Documentation</span> – auch in diesem Texteditor führt Alt+F10 zu den Buttons.
