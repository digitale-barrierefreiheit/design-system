---
title: Tree
description: Ein Tree zeigt verschachtelte Einträge zum Auf- und Zuklappen, etwa Ordner und Dateien. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">Tree</span>

<p class="lead">Ein Tree ist eine Liste mit mehreren Ebenen, etwa mit Ordnern und den Dateien darin. Ein Klick auf einen Titel öffnet, was darunter liegt, und ein zweiter Klick schließt es wieder. Die anderen Titel bleiben dabei zu sehen.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><ul class="tree" role="list"><li><details class="tree-branch" open><summary class="tree-title">Bildmarke</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo_light.svg">Bildmarke für helle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_dark.svg">Bildmarke für dunkle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li><li><details class="tree-branch"><summary class="tree-title">Einfarbige Fassungen</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo_blue.svg">Bildmarke in Blau <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_black.svg">Bildmarke in Schwarz <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_white.svg">Bildmarke in Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></details></li><li><details class="tree-branch"><summary class="tree-title">Logo mit Namen</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo-wordmark_light.svg">Logo mit Namen für helle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo-wordmark_dark.svg">Logo mit Namen für dunkle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a></li></ul></details></li><li><details class="tree-branch"><summary class="tree-title">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></div><figcaption class="example-caption">Dateien unseres Logos, geordnet auf drei Ebenen.<span class="example-on-screen"> Klick auf einen Titel, um zu sehen, was darunter liegt.</span></figcaption></figure>

## Wann verwenden

- Nimm einen Tree für Einträge, die auf zwei oder drei Ebenen ineinanderliegen, etwa für Dateien in Ordnern.
- Er passt, wenn man oft zwischen den Einträgen wechselt, etwa wenn neben dem Tree steht, was man darin angeklickt hat.
- Er passt nur, wenn die Menschen seine Gliederung kennen. Wer nicht weiß, unter welchem Titel etwas liegt, muss einen nach dem anderen öffnen.

## Wann nicht verwenden

- Für die Seiten einer Website nimmst du eine [Navigation](/komponenten/navigation). Auch sie hat [Gruppen zum Aufklappen](/komponenten/navigation#gruppen-zum-aufklappen).
- Liegt alles auf einer einzigen Ebene, genügt eine [Linkliste](/komponenten/link#linkliste).
- Sollen sich Texte aufklappen lassen, nimmst du eine [Disclosure](/komponenten/disclosure) oder für mehrere Texte ein [Accordion](/komponenten/accordion).
- Hat jeder Eintrag mehrere Angaben, die man vergleicht oder nach denen man sortiert, nimmst du eine [Data Table](/komponenten/data-table).
- Für Menschen mit wenig Erfahrung am Computer nimmst du einzelne Seiten mit Links. Microsoft rät bei ihnen von einem Tree ab. Auf unseren öffentlichen Seiten steht deshalb selten einer.
- Zum Auswählen aus vielen Möglichkeiten gibt es die [Selection List](/komponenten/selection-list). Ein Tree hat keine Checkboxen.
- Hast du mehr als drei Ebenen, bekommt jeder Ordner eine eigene Seite. Wo man gerade ist, zeigen dann [Breadcrumbs](/komponenten/breadcrumbs).
- In Apps für Android und iOS gibt es keinen Tree. Dort öffnet sich jede Ebene auf einem eigenen Bildschirm, und „Zurück“ führt eine Ebene höher.

Drei Ebenen sind die Grenze, denn mit jeder weiteren Ebene dauert die Suche länger. In einer Untersuchung suchten 21 Menschen in Listen zum Aufklappen und auf einzelnen Seiten. In den Listen brauchten sie länger, und der Abstand wuchs mit jeder Ebene. Die Forschenden halten das Aufklappen deshalb nur bei zwei oder drei Ebenen für vertretbar. In einer zweiten Untersuchung mit 48 Menschen dauerte beides etwa gleich lang, und in den Listen machten die Menschen weniger Fehler (siehe [Quellen](#quellen)).

## Anatomie

Ein Titel und alles, was er öffnet, heißen zusammen Zweig (<span lang="en">branch</span>). In einem Zweig dürfen auch weitere Zweige liegen.

<figure class="example"><div class="example-stage"><ul class="tree" role="list"><li><details class="tree-branch" open><summary class="tree-title">Bildmarke</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo_light.svg">Bildmarke für helle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_dark.svg">Bildmarke für dunkle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li><li><details class="tree-branch" open><summary class="tree-title">Einfarbige Fassungen</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo_blue.svg">Bildmarke in Blau <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_black.svg">Bildmarke in Schwarz <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_white.svg">Bildmarke in Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></details></li><li><details class="tree-branch"><summary class="tree-title">Logo mit Namen</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo-wordmark_light.svg">Logo mit Namen für helle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo-wordmark_dark.svg">Logo mit Namen für dunkle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a></li></ul></details></li><li><details class="tree-branch"><summary class="tree-title">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></div><figcaption class="example-caption">Ein Tree mit drei Ebenen.<span class="example-on-screen"> Zwei Zweige sind offen, zwei sind geschlossen.</span></figcaption></figure>

1. Titel (<span lang="en">title</span>): sagt, was darunter liegt. Er steht in Semibold und in der Farbe von Text.
2. Symbol (<span lang="en">icon</span>): ein Winkel wie bei einer [Disclosure](/komponenten/disclosure). Er steht vor dem Titel. Der Winkel zeigt auf die Wörter, solange der Zweig geschlossen ist, und nach unten, wenn der Zweig offen ist.
3. Eintrag (<span lang="en">entry</span>): ein Link, etwa zu einer Datei oder zur eigenen Seite eines Ordners.
4. Linie (<span lang="en">line</span>): beginnt dicht unter dem Winkel und endet neben den Wörtern des letzten Eintrags. So sieht man, was zu einem Titel gehört.

Bei einer Disclosure steht der Winkel hinter dem Titel, in einem Tree davor. So stehen die Winkel einer Ebene genau untereinander, und man sieht sofort, wie tief ein Titel liegt.

Ein Winkel nach unten bedeutet bei uns nicht überall dasselbe: Vor einem Titel im Tree heißt er „offen“, hinter dem Titel einer Disclosure „geschlossen“. In einem Tree ist das üblich, auch Windows zeichnet die Winkel dort so (siehe [Quellen](#quellen)). Ob Menschen das verwechseln, wissen wir nicht, denn wir haben keine Untersuchung dazu gefunden.

Eigene Symbole für Ordner und Dateien hat ein Tree nicht, denn schon der Winkel zeigt, was sich öffnen lässt. Hinter einem Link zu einer Datei stehen aber Format, Größe und das Symbol „Herunterladen“, wie bei [jedem anderen Link auf eine Datei](/komponenten/link#link-auf-eine-datei).

## Varianten

### Mit aktuellem Eintrag

Oft steht neben einem Tree eine Vorschau der Datei, die man darin angeklickt hat. Dann trägt der Eintrag dieser Datei dieselben zwei Zeichen wie der aktuelle Eintrag einer [Navigation](/komponenten/navigation): einen Balken und Wörter in Semibold. Der Balken liegt auf der Linie des Zweigs. Ist der Zweig geschlossen, trägt sein Titel beide Zeichen.

<figure class="example"><div class="example-stage"><ul class="tree" role="list"><li><details class="tree-branch" open><summary class="tree-title" aria-current="true">Bildmarke</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo_light.svg" aria-current="true">Bildmarke für helle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_dark.svg">Bildmarke für dunkle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li><li><details class="tree-branch"><summary class="tree-title">Einfarbige Fassungen</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo_blue.svg">Bildmarke in Blau <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_black.svg">Bildmarke in Schwarz <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo_white.svg">Bildmarke in Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></details></li><li><details class="tree-branch"><summary class="tree-title">Logo mit Namen</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/logo-wordmark_light.svg">Logo mit Namen für helle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/logo-wordmark_dark.svg">Logo mit Namen für dunkle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a></li></ul></details></li><li><details class="tree-branch"><summary class="tree-title">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></div><figcaption class="example-caption">Der aktuelle Eintrag ist „Bildmarke für helle Flächen“.<span class="example-on-screen"> Klick auf „Bildmarke“: Dann trägt dieser Titel den Balken.</span></figcaption></figure>

### Mit Dreiecken

Ein Tree kann statt der Winkel gefüllte Dreiecke zeigen. Wir raten davon ab. Überall sonst zeigt bei uns ein Winkel, dass sich etwas öffnen lässt, etwa bei einer Disclosure, einem Accordion oder einem Dropdown. Ein zweites Zeichen dafür müssten die Menschen erst lernen.

<figure class="example example-screen-only"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Mit Winkeln</p><ul class="tree" role="list"><li><details class="tree-branch"><summary class="tree-title">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li><li><details class="tree-branch" open><summary class="tree-title">Motive</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/motifs/speech-bubble.svg">Sprechblase <span class="file-link-details">(SVG, 2&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/motifs/three-dots.svg">Drei Punkte <span class="file-link-details">(SVG, 1&#8239;KB)</span></a></li></ul></details></li></ul></div><div class="demo-column stack"><p class="example-side-title">Mit Dreiecken (nicht empfohlen)</p><ul class="tree tree-with-triangles" role="list"><li><details class="tree-branch"><summary class="tree-title">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li><li><details class="tree-branch" open><summary class="tree-title">Motive</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/motifs/speech-bubble.svg">Sprechblase <span class="file-link-details">(SVG, 2&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/motifs/three-dots.svg">Drei Punkte <span class="file-link-details">(SVG, 1&#8239;KB)</span></a></li></ul></details></li></ul></div></div></div><figcaption class="example-caption">Zweimal derselbe Tree. Winkel zeigen auch bei einer Disclosure und einem Dropdown, dass sich etwas öffnet. Dreiecke gibt es bei uns sonst nirgends.</figcaption></figure>

Passen können Dreiecke nur dort, wo schon andere Listen welche haben, etwa in einem Programm eines anderen Anbieters, in das du den Tree einbaust. Browser zeichnen sie von sich aus vor Texte zum Aufklappen, und auch auf dem Mac stehen sie vor solchen Titeln (siehe [Quellen](#quellen)). Auf einer Website haben alle Trees dieselben Zeichen.

### Wo ein Tree stehen darf

Ein Tree steht auf dem Hintergrund der Seite oder auf einem Band. Auf dem ruhigen und dem betonten Band passen sich seine Farben von selbst an. In einer [Card](/komponenten/card) oder einer [Notice](/komponenten/notice) steht kein Tree, denn dort hat er zu wenig Platz.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Titel und Eintrag | mindestens 44&#8239;px hoch, so breit wie ihr Inhalt und am Ende 8&#8239;px mehr. Zwischen zwei Zeilen ist kein Abstand (siehe [Zielgröße](#zielgroße)). |
| Winkel | als Symbol 22,5&#8239;px groß bei einer Schrift von 18&#8239;px. Abstand zu den Wörtern: 6&#8239;px |
| Einrückung | 28,5&#8239;px für jede Ebene, so viel wie das Symbol und sein Abstand zusammen |
| Linie | 1&#8239;px breit, unter der Mitte des Winkels. Sie beginnt 8&#8239;px über dem unteren Rand des Titels. |
| Unter einem offenen Zweig | 8&#8239;px frei bis zum nächsten Titel |
| Balken des aktuellen Eintrags | 4&#8239;px breit, auf der Linie. Auf der ersten Ebene steht er im Rand vor dem Tree, wie in einer Navigation. |
| Breite | höchstens die Lesebreite, etwa 70 Zeichen |

Alles wächst mit der Schrift, nur Linie und Balken nicht. In einem Fenster unter 20&#8239;rem Breite rücken die Ebenen enger zusammen, damit lange Wörter Platz haben. Dort beginnen die Einträge direkt unter den Winkeln und nicht erst unter den Wörtern der Titel.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Zweig geschlossen | Nur der Titel ist zu sehen. Der Winkel zeigt auf die Wörter. |
| Zweig offen | Der Winkel zeigt nach unten. Darunter stehen die Einträge, eine Ebene eingerückt. |
| Zeiger über einem Titel | Die Trefferfläche des Titels bekommt einen Hauch der Linkfarbe, 8&#8239;%, wie eine [Disclosure unter dem Zeiger](/komponenten/disclosure#zustande). Nur bei Geräten mit Maus. |
| Zeiger über einem Eintrag | Wie bei allen Links (siehe [Zustände des Links](/komponenten/link#zustande)) |
| Fokus | Der Fokusrahmen um den Titel oder um den Eintrag |
| Aktueller Eintrag | Ein Balken und Wörter in Semibold, ohne Unterstreichung |
| Besucht | Ein blasseres Blau, wie in einer [Linkliste](/komponenten/link#linkliste) |
| Nicht verfügbar | Gibt es nicht. Was jemand nicht sehen darf, fehlt im Tree. |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Normal</p><ul class="tree" role="list"><li><details class="tree-branch"><summary class="tree-title">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></div><div class="demo-column stack"><p class="example-side-title">Zeiger darüber</p><ul class="tree" role="list"><li><details class="tree-branch"><summary class="tree-title demo-pointer">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></div><div class="demo-column stack"><p class="example-side-title">Fokus</p><ul class="tree" role="list"><li><details class="tree-branch"><summary class="tree-title demo-focus">Profilbilder</summary><ul class="tree-list" role="list"><li><a class="tree-entry file-link" href="/brand/logo/avatar_light.svg">Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li><li><a class="tree-entry file-link" href="/brand/logo/avatar_dark.svg">Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span></a></li></ul></details></li></ul></div></div></div><figcaption class="example-caption">Dreimal derselbe Titel in verschiedenen Zuständen.<span class="example-in-contrast-theme"> Im Kontrastmodus bekommt der Titel unter dem Zeiger einen Rahmen.</span></figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind Winkel und Einträge hellblau (Blau 300). Unter dem Zeiger werden Titel und Winkel weiß.

In den Kontrastmodi von Windows haben Titel und Winkel die Systemfarbe für Links. Der Titel bekommt unter dem Zeiger einen Rahmen von 2&#8239;px in der Hervorhebungsfarbe.

Auf Papier kann niemand klicken. Deshalb druckt der Browser alle Zweige mit, auch die geschlossenen. Die Winkel fehlen auf Papier, die Zeilen stehen enger, und die Linien bleiben.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Titel oder Eintrag. Die Taste überspringt, was in einem geschlossenen Zweig liegt. |
| Eingabetaste oder Leertaste auf einem Titel | Öffnet den Zweig oder schließt ihn. Der Fokus bleibt auf dem Titel. Hält jemand die Eingabetaste gedrückt, zählt nur der erste Druck (siehe [Gedrückte Eingabetaste](/komponenten/disclosure#gedruckte-eingabetaste)). |
| Eingabetaste auf einem Eintrag | Folgt dem Link. |

- Ein Titel öffnet nur seinen Zweig, er ist nie zugleich ein Link. Hat ein Ordner eine eigene Seite, ist sie der erste Eintrag in seinem Zweig.
- Mehrere Zweige dürfen gleichzeitig offen sein. Kein Zweig schließt sich von selbst. So kann man vergleichen, was in mehreren Zweigen liegt.
- Wenn die Seite lädt, ist der Zweig mit dem aktuellen Eintrag offen. Gibt es keinen aktuellen Eintrag, ist der erste Zweig offen. So sieht man an einem Beispiel, was ein Klick auf einen Titel bewirkt.
- Welche Zweige jemand beim letzten Besuch geöffnet hat, merkt sich die Seite nicht.
- Nach einem Klick ist der Zweig sofort offen, ohne Animation. Was darunter steht, rückt in einem Schritt nach unten. Nichts wird verdeckt.
- Alle Einträge stehen von Anfang an im HTML. So findet auch die Suche des Browsers (Strg+F, am Mac Befehlstaste+F) etwas in einem geschlossenen Zweig und öffnet ihn. In älteren Browsern klappt das nicht immer (siehe [Verhalten der Disclosure](/komponenten/disclosure#verhalten)).
- Ist ein Tree so lang, dass man in ihm lange sucht, steht darüber eine Suche. Sie zeigt ihre Treffer in einer einfachen Liste und nennt bei jedem den Weg dorthin, etwa „Bildmarke, Einfarbige Fassungen“. Diese Suche gehört nicht zur Komponente.

## Barrierefreiheit

### Name, Rolle und Zustand

- Ein Tree ist im HTML eine Liste, in der weitere Listen stehen. Jeder Zweig ist ein `<details>` mit einem `<summary>`. Beides kennt jeder Browser. Deshalb funktioniert ein Tree ohne Skript.
- Screenreader erfahren vom Browser, wie viele Einträge eine Liste hat und in welcher anderen Liste sie steht. Bei einem Titel erfahren sie, ob der Zweig offen ist.
- Jede Liste trägt `role="list"`. Sie zeigt keine Punkte, und Safari mit VoiceOver sagt eine solche Liste sonst nicht als Liste an.
- Den Winkel lesen Screenreader nicht vor.
- Der aktuelle Eintrag trägt `aria-current="true"`, ebenso die Titel aller Zweige, in denen er liegt. So erfahren Menschen mit Screenreader auch bei einem geschlossenen Zweig, dass der aktuelle Eintrag darin liegt.
- Wie Screenreader einen Tree mit drei Ebenen vorlesen, ist auf Geräten noch zu prüfen.

Die Rolle `tree` aus ARIA setzen wir nicht. Sie ist für Programme gedacht, in denen man mit den Pfeiltasten von Eintrag zu Eintrag geht. Auf einer Website hat sie drei Nachteile:

- Der ganze Tree hätte dann nur einen Halt für die Tabulatortaste. Wer nicht weiß, dass hier die Pfeiltasten gelten, kommt nicht weiter. Auch das W3C findet Listen zum Aufklappen für die meisten Websites besser geeignet.
- Ein Skript müsste alles nachbauen, was Listen und Links von selbst können.
- Nicht jeder Screenreader liest eine solche Rolle vollständig vor. Erreicht man einen Zweig mit den Pfeiltasten, sagt VoiceOver auf dem Mac nicht immer, ob er offen ist (Fehlerbericht von 2021). Auch GitHub musste für seinen Tree die Namen und Ebenen aller Einträge eigens angeben.

### Zielgröße

Titel und Einträge sind mindestens 44&#8239;px hoch (Erfolgskriterium 2.5.5). Der Winkel gehört zur Trefferfläche seines Titels. Man muss also nicht genau das kleine Zeichen treffen.

Die Zeilen stoßen aneinander, ohne die 8&#8239;px Abstand aus [Prinzip&nbsp;5](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand). Mit Abstand würden lange Trees noch länger. Wer die falsche Zeile trifft, hat das schnell rückgängig gemacht: Ein zweiter Klick schließt den Zweig wieder, und „Zurück“ führt von einer Seite zurück.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Titel `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Eintrag und Winkel `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Eintrag und Winkel `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktueller Eintrag `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktueller Eintrag `neutral-50` auf `neutral-950` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Balken `blue` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Titel unter dem Zeiger auf seiner getönten Fläche | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel unter dem Zeiger auf seiner getönten Fläche | dunkel | 15,3&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

Die Linie ist blass, denn sie ist nur eine zusätzliche Hilfe: Was zu einem Titel gehört, zeigt schon die Einrückung. Wer mehr Kontrast eingestellt hat, sieht eine kräftige Linie.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.3 Fokus-Reihenfolge, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.9 Linkzweck (reiner Link), 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Jeder Eintrag ist auch ohne den Titel darüber zu verstehen: „Bildmarke in Blau“, nicht nur „Blau“. Screenreader können alle Links einer Seite als Liste zeigen, und dort fehlen die Titel der Zweige.
- Ein Titel nennt mit wenigen Wörtern, was darunter liegt: „Profilbilder“, nicht „Verschiedenes“.
- Auf jeder Ebene gilt eine Reihenfolge, die man erkennt: das Wichtigste zuerst, nach dem Alphabet oder nach dem Datum.
- Ein Zweig hat mindestens zwei Einträge. Ein einzelner Eintrag steht eine Ebene höher.
- Was die meisten suchen, liegt auf den ersten beiden Ebenen.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Bildmarke in Blau“ als Eintrag | „Blau“ als Eintrag |
| Ein Klick auf den Titel öffnet den Zweig. | Ein Klick auf die Wörter öffnet eine Seite, ein Klick auf den Winkel den Zweig. |
| Zwei oder drei Ebenen | Fünf Ebenen, die nach rechts aus dem Fenster wandern |
| Ein Winkel vor jedem Titel | Ein Ordner, dem man nicht ansieht, ob er offen ist |
| Offene Zweige bleiben offen, wenn man einen anderen öffnet. | Ein Zweig schließt sich, sobald man einen anderen öffnet. |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.tree` | Auf der äußeren `<ul>`: der ganze Tree |
| `.tree-with-triangles` | Zusätzlich auf derselben `<ul>`: Dreiecke statt der Winkel. Wir raten davon ab (siehe [Mit Dreiecken](#mit-dreiecken)). |
| `.tree-branch` | Auf einem `<details>`, dem einzigen Element in seinem `<li>`: ein Zweig |
| `.tree-title` | Auf dem `<summary>` darin: der Titel mit dem Winkel |
| `.tree-list` | Auf der `<ul>` hinter dem Titel: die Einträge des Zweigs mit der Linie |
| `.tree-entry` | Auf einem Link: ein Eintrag. Führt er zu einer Datei, kommt `.file-link` dazu. |
| `role="list"` | Auf jeder `<ul>`, damit VoiceOver sie in Safari als Liste ansagt |
| `open` | Der Zweig ist offen. Der Browser setzt und entfernt das Attribut selbst. |
| `aria-current="true"` | Auf dem aktuellen Eintrag und auf den Titeln der Zweige, in denen er liegt |

```html
<ul class="tree" role="list">
  <li>
    <details class="tree-branch" open>
      <summary class="tree-title">Bildmarke</summary>
      <ul class="tree-list" role="list">
        <li>
          <a class="tree-entry file-link"
            href="/brand/logo/logo_light.svg">
            Bildmarke für helle Flächen
            <span class="file-link-details">(SVG,
              5&#8239;KB)</span></a>
        </li>
        <li>
          <details class="tree-branch">
            <summary class="tree-title">Einfarbige
              Fassungen</summary>
            <ul class="tree-list" role="list">…</ul>
          </details>
        </li>
      </ul>
    </details>
  </li>
  …
</ul>
```

- Gib keinem Titel ein eigenes `display`. Mit `inline-block` sagte VoiceOver auf dem iPhone nicht zuverlässig, ob der Zweig offen ist (siehe [CSS-Klassen der Disclosure](/komponenten/disclosure#schnittstelle-css-klassen)).
- Soll ein Link zu einem geschlossenen Zweig führen, bekommt dessen `.tree-list` eine `id`. Der Browser öffnet den Zweig dann.

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfTree` und seine Teile

```vue-html
<DbfTree>
  <DbfTreeBranch title="Bildmarke">
    <DbfTreeLink
      to="/brand/logo/logo_light.svg"
      :file="{ format: 'SVG', bytes: 5616 }">
      Bildmarke für helle Flächen
    </DbfTreeLink>
    <DbfTreeBranch title="Einfarbige Fassungen">
      <DbfTreeLink
        to="/brand/logo/logo_blue.svg"
        :file="{ format: 'SVG', bytes: 5851 }">
        Bildmarke in Blau
      </DbfTreeLink>
      <!-- weitere Einträge -->
    </DbfTreeBranch>
  </DbfTreeBranch>
</DbfTree>
```

```ts
// DbfTree
const { triangles = false } = defineProps<{
  triangles?: boolean
}>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfTreeBranch
const { title, id } = defineProps<{
  title: string
  id?: string
}>()

const open = defineModel<boolean>('open')

defineSlots<{ default(): unknown }>()
```

```ts
// DbfTreeLink
const {
  to,
  file,
  current,
  signInRequired = false,
} = defineProps<{
  to: string
  file?: { format: string; bytes: number }
  current?: boolean
  signInRequired?: boolean
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `triangles` | Prop des Trees | `boolean` | `false` | Mit `true` stehen vor den Titeln Dreiecke statt der Winkel. Wir raten davon ab (siehe [Mit Dreiecken](#mit-dreiecken)). |
| `title` | Prop des Zweigs | `string` | – | Pflicht. Der Titel, der den Zweig öffnet und schließt |
| `id` | Prop des Zweigs | `string` | – | Die `id` der Liste im Zweig, wenn ein Link zu ihr führen soll |
| `v-model:open` | Model des Zweigs | `boolean` | – | Ob der Zweig offen ist. Ohne `v-model` öffnet sich von selbst der Zweig mit dem aktuellen Eintrag oder, wenn es keinen gibt, der erste. |
| `to` | Prop des Eintrags | `string` | – | Pflicht. Das Ziel: ein Pfad oder eine Adresse |
| `file` | Prop des Eintrags | `{ format: string; bytes: number }` | – | Macht den Eintrag zum Link auf eine Datei, wie bei [`DbfLink`](/komponenten/link#schnittstelle-vue-und-nuxt). |
| `current` | Prop des Eintrags | `boolean` | – | Setzt `aria-current="true"`. Ohne Angabe erkennt die Komponente den Eintrag zur aktuellen Seite selbst. |
| `signInRequired` | Prop des Eintrags | `boolean` | `false` | Macht den Eintrag zum Link in einen geschützten Bereich, wie bei `DbfLink`. |
| `default` | Slot aller Teile | – | – | Beim Tree und beim Zweig die Zweige und Einträge, beim Eintrag der Text |

Die Komponenten setzen `aria-current="true"` auch auf die Titel der Zweige, in denen der aktuelle Eintrag liegt. Der Server liefert den Tree schon mit dem offenen Zweig aus. Der Tree funktioniert deshalb schon, bevor die Skripte geladen sind. Öffnet der Browser einen Zweig selbst, etwa bei einer Suche mit Strg+F, folgt das Model. Hält jemand die Eingabetaste auf einem Titel gedrückt, zählt nur der erste Druck.

Beim Entwickeln warnt die Komponente vor einer vierten Ebene.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text` | Titel |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Einträge und Winkel, dazu Titel und Winkel unter dem Zeiger. Bänder setzen beide Rollen neu. |
| `--dbf-color-role-link-visited` | Besuchte Einträge |
| `--dbf-color-role-heading`, `--dbf-color-role-ornament` | Aktueller Eintrag: Wörter und Balken |
| `--dbf-color-role-border`, `--dbf-border-hairline` | Farbe und Breite der Linie |
| `--dbf-border-accent` | Breite des Balkens |
| `--dbf-tint-hover` | Anteil der Linkfarbe, 0,08, in der Fläche unter dem Zeiger |
| `--dbf-target-web` | Mindesthöhe von Titeln und Einträgen |
| `--dbf-text-measure-reading` | Größte Breite |
| `--dbf-icon-scale-default`, `icon-forward`, `icon-expand` | Größe und Form der Winkel |
| `icon-branch-closed`, `icon-branch-open` | Form der Dreiecke im [Tree mit Dreiecken](#mit-dreiecken) |

## Verwandte Komponenten

- [Navigation](/komponenten/navigation) – für die Seiten einer Website, auch mit Gruppen zum Aufklappen
- [Accordion](/komponenten/accordion){lang=en} – für mehrere Texte unter Überschriften
- [Disclosure](/komponenten/disclosure){lang=en} – für einen einzelnen Text
- [Link](/komponenten/link) – mit der Linkliste für eine einzige Ebene
- [Breadcrumbs](/komponenten/breadcrumbs){lang=en} – zeigen den Weg, wenn jeder Ordner eine eigene Seite hat
- [Data Table](/komponenten/data-table){lang=en} – für Einträge mit mehreren Angaben
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Zaphiris, Shneiderman, Norman (2002): [Expandable indexes vs. sequential menus for searching hierarchies on the World Wide Web](https://www.cs.umd.edu/users/ben/papers/Zaphiris2002Expandable.pdf){lang=en}. <span lang="en">Behaviour & Information Technology</span> 21(3), 201–207 – Untersuchung mit 21 Menschen und Verzeichnissen mit zwei, drei und vier Ebenen.
- Kurniawan, Zaphiris, Ellis (2002): [Older and Younger Adults’ Time Spent and Errors Made in Expandable and Sequential Hierarchies](https://ktisis.cut.ac.cy/handle/20.500.14279/1971){lang=en}. <span lang="en">Gerontechnology</span> 2(2), 203–205 – Untersuchung mit 24 älteren und 24 jüngeren Menschen.
- W3C (2026): [Navigation Treeview Example](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/examples/treeview-navigation/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – für die meisten Websites eignen sich Listen zum Aufklappen besser als die Rolle `tree`.
- Mozilla (2026): [ARIA: tree role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tree_role){lang=en} – welche Tasten die Rolle verlangt und dass sie auf Websites selten ist.
- Bailey (2025): [Considerations for making a tree view component accessible](https://github.blog/engineering/user-experience/considerations-for-making-a-tree-view-component-accessible/){lang=en}. <span lang="en">The GitHub Blog</span> – was GitHub für die Rolle `tree` alles ergänzen musste.
- Microsoft (2026): [Tree view](https://learn.microsoft.com/en-us/windows/apps/design/controls/tree-view){lang=en}. <span lang="en">Windows apps</span> – ein Winkel vor jedem Titel, zur Seite oder nach unten.
- Apple (2026): [Disclosure controls](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls){lang=en} und [Outline views](https://developer.apple.com/design/human-interface-guidelines/outline-views){lang=en}. <span lang="en">Human Interface Guidelines</span> – das Dreieck in Apples Programmen. Solche Listen beschreibt die Richtlinie nur für den Mac.
- Microsoft (2026): [Tree Views](https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-tree-views){lang=en} – wenige Ebenen, eine vertraute Gliederung, eine Suche neben großen Verzeichnissen und keine Trees für Menschen, die gerade erst anfangen.
- WebKit (2021): [AX: aria-expanded state not consistently announced by VoiceOver](https://bugs.webkit.org/show_bug.cgi?id=226282){lang=en}. Fehlerbericht, im Dezember 2026 noch offen.
