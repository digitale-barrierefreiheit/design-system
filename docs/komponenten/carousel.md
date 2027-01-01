---
title: Carousel
description: Mehrere Bilder oder Cards, die man an derselben Stelle nacheinander ansieht – wann ein Carousel hilft, wann nicht und wie man es bedient.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import CarouselExample from '../.vitepress/theme/components/CarouselExample.vue'
import { usePageScripts } from '../.vitepress/theme/run-page-scripts'

usePageScripts(() => import('page-scripts:tooltip,carousel'))
</script>

# <span lang="en">Carousel</span>

<p class="lead">Ein Carousel zeigt mehrere Inhalte nacheinander an derselben Stelle, zum Beispiel Fotos von einem Fest oder die nächsten Termine. Zwei Pfeile führen weiter und zurück. Von allein bewegt sich nichts.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><CarouselExample show="pictures" /></div><figcaption class="example-caption">Fünf Zeichnungen aus unserer Sammlung. Der gefüllte Punkt gehört zu der, die man gerade sieht.<span class="example-on-screen"> Blättere sie durch.</span></figcaption></figure>

## Wann verwenden

- Menschen wollen mehrere Bilder derselben Art in Ruhe nacheinander ansehen: Fotos von einem Fest, Bildschirmfotos einer App oder die Folien eines Vortrags.
- Du willst mehrere Termine, Neuigkeiten oder Angebote zeigen, und auf der Seite ist wenig Platz. Eine andere Seite zeigt sie alle, und unter dem Carousel führt ein Link dorthin.
- Wer nach dem ersten Inhalt aufhört, verpasst nichts Wichtiges.

## Wann nicht verwenden

- Für etwas, das alle sehen müssen, zum Beispiel Kosten, Fristen oder Warnungen. Auf der Website einer Universität klickten nur etwa 1&#8239;% der Menschen auf ein Bild im Carousel. 84&#8239;% dieser Klicks galten dem ersten Bild (Runyon 2013).
- Für das Wichtigste auf einer Startseite. Zeig eine Sache groß und alles andere darunter.
- Für Inhalte, die man vergleichen soll. Stell sie nebeneinander oder untereinander, zum Beispiel als Liste von [Cards](/komponenten/card).
- Für längere Texte und Zitate. Stehen sie untereinander, kann man sie überfliegen.
- Für viele Bilder, von denen man eines sucht. Zeig sie alle auf einmal, als Liste mit kleinen Bildern.

## Anatomie

<figure class="example"><div class="example-stage" inert><div class="carousel" role="group" aria-label="Beispiel: Zeichnungen mit Bildunterschrift" data-has-script><ul class="carousel-list" role="list"><li class="carousel-item"><figure><img src="/pictures/drawings/law.svg" alt="" width="1600" height="900"><figcaption>Seit 2025 gilt das Barriere&shy;freiheits&shy;stärkungs&shy;gesetz.</figcaption></figure></li><li class="carousel-item"><figure><img src="/pictures/drawings/standard.svg" alt="" width="1600" height="900"><figcaption>Für manche älteren Geräte gibt es noch eine Übergangsfrist.</figcaption></figure></li></ul><div class="carousel-controls"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-back" aria-hidden="true"></span><span class="visually-hidden">Voriges Bild</span></button><div class="carousel-dots" aria-hidden="true"><span></span><span data-in-view></span><span></span><span></span><span></span></div><button type="button" class="button-secondary button-icon-only"><span class="icon icon-forward" aria-hidden="true"></span><span class="visually-hidden">Nächstes Bild</span></button></div><p class="carousel-count visually-hidden">Bild 2 von 5</p></div></div><figcaption class="example-caption">Ein Carousel mit Bildunterschriften. Sie sagen mehr, als man auf den Zeichnungen sieht.</figcaption></figure>

1. Liste (<span lang="en">list</span>): alle Bilder nebeneinander. Man sieht eines davon, von Cards auf einer breiten Seite zwei oder drei.
2. Bild (<span lang="en">item</span>): hat dasselbe Format wie alle anderen und eine feine Linie darum. Statt eines Bildes kann dort auch eine Card stehen.
3. Bildunterschrift (<span lang="en">caption</span>): nur wenn sie mehr sagt als das Bild
4. Pfeile (<span lang="en">controls</span>): zwei runde Buttons auf dem Bild. Ihr Name ist unsichtbar, ein [Tooltip](/komponenten/tooltip) zeigt ihn: „Voriges Bild“ und „Nächstes Bild“. Statt „Bild“ steht dort das, was man ansieht, zum Beispiel „Foto“.
5. Punkte (<span lang="en">dots</span>): einer für jedes Bild. Gefüllt ist der Punkt des Bildes, das man gerade sieht.
6. Name (<span lang="en">label</span>): sagt, was das Carousel zeigt, zum Beispiel „Fotos vom Sommerfest“. Meist steht er als Überschrift darüber.

## Varianten

Pfeile und Punkte sind die übliche Form. Viele kennen sie von anderen Websites. Du kannst sie auf drei Arten ändern.

### Buttons mit Wörtern

In dieser Variante stehen unter den Bildern zwei Buttons mit Wörtern. Daneben sagt eine Zahl, beim wievielten Bild man ist. Am Rand sieht man schon den Anfang des nächsten Bildes.

<figure class="example"><div class="example-stage"><CarouselExample show="slides" /></div><figcaption class="example-caption">Ein Beispielvortrag mit 13 Folien. Am Rand sieht man schon den Anfang der nächsten Folie.<span class="example-on-screen"> Blättere den Vortrag durch.</span></figcaption></figure>

Nimm diese Variante, wenn eines davon zutrifft:

- Es sind mehr als sieben Bilder. So viele Punkte zählt niemand, und neben den Pfeilen passen sie auf einem kleinen Smartphone nicht in eine Zeile. „Folie 7 von 13“ sagt es direkt.
- Die Bilder enthalten Wörter, wie die Folien eines Vortrags. Pfeile auf dem Bild würden etwas davon verdecken.
- Alle sollen merken, dass noch etwas kommt. Ein Bild, das am Rand abgeschnitten ist, zeigt das deutlicher als Punkte (Budiu 2018).

Dafür braucht diese Variante unter den Bildern mehr Platz. Und was am Rand steht, ist abgeschnitten, manchmal mitten im Wort.

### Pfeile neben den Bildern

Du willst Pfeile und Punkte, aber am Rand der Bilder stehen Wörter oder wichtige Einzelheiten? Dann stell die Pfeile neben die Bilder (`.carousel-arrows-beside`). Die Bilder werden dadurch etwas kleiner.

<figure class="example"><div class="example-stage" inert><div class="demo-wide-page"><div class="carousel carousel-arrows-beside" role="group" aria-label="Beispiel: Pfeile neben den Zeichnungen" data-has-script><ul class="carousel-list" role="list"><li class="carousel-item"><img src="/pictures/drawings/reading-aloud.svg" alt="" width="1600" height="900"></li><li class="carousel-item"><img src="/pictures/drawings/law.svg" alt="" width="1600" height="900"></li></ul><div class="carousel-controls"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-back" aria-hidden="true"></span><span class="visually-hidden">Vorige Zeichnung</span></button><div class="carousel-dots" aria-hidden="true"><span></span><span></span><span></span><span data-in-view></span><span></span></div><button type="button" class="button-secondary button-icon-only"><span class="icon icon-forward" aria-hidden="true"></span><span class="visually-hidden">Nächste Zeichnung</span></button></div><p class="carousel-count visually-hidden">Zeichnung 4 von 5</p></div></div></div><figcaption class="example-caption">Beide Pfeile stehen neben der Zeichnung. So bleibt der Kopfhörer am Rand ganz zu sehen.</figcaption></figure>

### Cards

Ein Carousel kann auch Cards zeigen, zum Beispiel für Termine, Neuigkeiten oder Angebote. Die Pfeile stehen neben den Cards, auf einem Smartphone darunter. Auf einer breiten Seite sieht man zwei oder drei Cards auf einmal, und ihre Punkte sind alle gefüllt.

<figure class="example"><div class="example-stage"><CarouselExample show="cards" /></div><figcaption class="example-caption">Fünf Komponenten als Cards.<span class="example-on-screen"> Jede Card führt zu ihrer Seite.</span></figcaption></figure>

<figure class="example"><div class="example-stage" inert><div class="demo-wide-page"><div class="carousel" role="group" aria-label="Beispiel: Cards auf einer breiten Seite" data-has-script><ul class="carousel-list" role="list"><li class="carousel-item card card-raised"><h4 class="card-title"><a href="/komponenten/tabs">Tabs</a></h4><p>Zeigen einen von zwei bis vier Abschnitten, jeder mit einem Namen.</p></li><li class="carousel-item card card-raised"><h4 class="card-title"><a href="/komponenten/accordion" lang="en">Accordion</a></h4><p>Mehrere Titel untereinander. Jeder klappt seinen Bereich auf.</p></li><li class="carousel-item card card-raised"><h4 class="card-title"><a href="/komponenten/pagination" lang="en">Pagination</a></h4><p>Führt Seite für Seite durch eine lange Liste, etwa mit Terminen.</p></li></ul><div class="carousel-controls"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-back" aria-hidden="true"></span><span class="visually-hidden">Vorige Komponente</span></button><div class="carousel-dots" aria-hidden="true"><span></span><span data-in-view></span><span data-in-view></span><span></span><span></span></div><button type="button" class="button-secondary button-icon-only"><span class="icon icon-forward" aria-hidden="true"></span><span class="visually-hidden">Nächste Komponente</span></button></div><p class="carousel-count visually-hidden">2 bis 3 von 5</p></div></div></div><figcaption class="example-caption">Dieselben Cards auf einer breiten Seite. Zwei sind zu sehen, darum sind zwei Punkte gefüllt.</figcaption></figure>

- Nimm schlichte Cards. Entweder führen alle zu einer anderen Seite oder keine.
- Zeig höchstens sieben. Unter dem Carousel führt ein Link zu allen, zum Beispiel „Alle Termine“.
- Sind es nur drei und haben sie nebeneinander Platz, fehlen Pfeile und Punkte.

### Wo ein Carousel stehen darf

- Ein Carousel mit Bildern steht auf dem Hintergrund der Seite oder auf dem ruhigen Band, eines mit Cards nur auf dem Hintergrund der Seite. Auf dem betonten Band, in einer Card, in einer Notice und in einem Dialog steht es nie.
- Über dem Carousel steht eine Überschrift oder ein Satz, der sagt, was es zeigt.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Zahl der Inhalte | drei bis sieben, mit Buttons mit Wörtern bis etwa 15 |
| Höhe eines Bildes | höchstens 70&#8239;% der Höhe des Fensters. So sind bei üblicher Textgröße auch Buttons und Punkte im Blick. |
| Breite eines Bildes | die ganze Liste. In der Variante mit Wörtern sind es 88&#8239;%. Weitere 10&#8239;% zeigen dort den Anfang des nächsten Bildes. |
| Abstand zwischen zwei Bildern | 2&#8239;% der Liste, also etwa 7&#8239;px auf einem Smartphone und 12&#8239;px in einer Textspalte |
| Linie um ein Bild | 1&#8239;px. Ohne sie sähe man nicht, wo ein weißes Bild auf der weißen Seite endet. |
| Cards | eine, ab 38&#8239;rem Breite der Liste zwei und ab 58&#8239;rem drei nebeneinander, mit 24&#8239;px dazwischen |
| Pfeile | 48&#8239;px breit und hoch, auf halber Höhe des Bildes und 12&#8239;px von seinem Rand, neben Cards 16&#8239;px |
| Symbol in einem Pfeil | 27&#8239;px, das 1,5-fache der Schriftgröße. Die schmale Spitze sähe sonst kleiner aus als andere Symbole. |
| Pfeile in einem Carousel unter 30&#8239;rem Breite | unter dem Bild, an beiden Enden der Punkte. Auf dem Bild würden sie dort mehr als ein Viertel der Breite einnehmen. |
| Punkte | 12&#8239;px groß, 12&#8239;px voneinander und 16&#8239;px unter dem Bild |
| Buttons mit Wörtern | mindestens 48&#8239;px hoch, mit 8&#8239;px dazwischen und 16&#8239;px unter dem Bild. In einer Spalte unter 24&#8239;rem Breite bleiben neben ihren Wörtern 14 statt 24&#8239;px. So passen sie auch auf den meisten Smartphones nebeneinander. |

Schneide Fotos vorher alle auf dasselbe Format zu, am besten auf ein Querformat. Das breiteste Bild gibt das Format für alle vor. Hat ein Bild ein anderes, wird es kleiner und steht am Anfang einer ruhigen Fläche.

Ist das Fenster niedrig, etwa auf einem quer gehaltenen Smartphone, wird das ganze Carousel schmaler.

## Zustände

Am Anfang ist „Voriges Bild“ nicht verfügbar, am Ende „Nächstes Bild“. Der Button wird grau, bleibt an seinem Platz und behält den Fokus. Würde er verschwinden, läge unter dem Finger plötzlich etwas anderes. Nach dem letzten Bild beginnt nichts wieder von vorn. So merkt man, dass man alle gesehen hat.

<figure class="example"><div class="example-stage" inert><div class="carousel" role="group" aria-label="Beispiel: letzte Zeichnung" data-has-script><ul class="carousel-list demo-carousel-at-end" role="list"><li class="carousel-item"><img src="/pictures/drawings/standard.svg" alt="" width="1600" height="900"></li><li class="carousel-item"><img src="/pictures/drawings/law.svg" alt="" width="1600" height="900"></li></ul><div class="carousel-controls"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-back" aria-hidden="true"></span><span class="visually-hidden">Vorige Zeichnung</span></button><div class="carousel-dots" aria-hidden="true"><span></span><span></span><span></span><span></span><span data-in-view></span></div><button type="button" class="button-secondary button-icon-only" aria-disabled="true"><span class="icon icon-forward" aria-hidden="true"></span><span class="visually-hidden">Nächste Zeichnung</span></button></div><p class="carousel-count visually-hidden">Zeichnung 5 von 5</p></div></div><figcaption class="example-caption">Die letzte von fünf Zeichnungen. „Nächste Zeichnung“ ist nicht verfügbar, und der letzte Punkt ist gefüllt.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

- Die Bilder bleiben überall, wie sie sind. Buttons, Punkte, Zahl und die Linie um die Bilder nehmen die Farben des Modus an.
- Auf Papier stehen alle Bilder oder Cards in zwei Spalten, mit ihren Bildunterschriften. Buttons, Punkte und Zahl fehlen dort. Nur die Beispiele in diesem Handbuch sehen auch gedruckt aus wie am Bildschirm.

## Verhalten

- Nichts bewegt sich von allein. Bilder, die von allein wechseln, können weg sein, bevor man sie gelesen hat (Nielsen 2013). In Tests wechselten sie oft, kurz bevor jemand darauf klickte (Scott 2019).
- Ein Klick führt genau ein Bild oder eine Card weiter. Das nächste Bild gleitet von der Seite herein. So sieht man, woher es kommt und wohin das vorige verschwindet. Wer auf dem Gerät weniger Bewegung eingestellt hat, sieht es sofort.
- Mit dem Finger oder dem Trackpad kann man auch wischen. Die Liste hält immer so, dass ein Bild ganz zu sehen ist.
- Vergrößert jemand die Seite mit zwei Fingern, bewegt ein Finger nur noch den Ausschnitt, den man sieht. Die Liste bleibt stehen. So kann man auch kleine Wörter auf einer Folie in Ruhe lesen.
- Buttons, Punkte und Zahl stehen immer an derselben Stelle. So kann man mehrmals klicken, ohne den Zeiger zu bewegen.
- Wer eine Taste gedrückt hält, kommt nur ein Bild weiter. Sonst könnten helle und dunkle Bilder schnell hintereinander aufblitzen.
- Dreht jemand das Smartphone, sieht man danach noch dasselbe Bild. Auch eine Card, auf der gerade der Fokus steht, bleibt zu sehen.
- Ohne JavaScript fehlen Buttons, Punkte und Zahl. Die Liste scrollt man dann mit dem Finger, mit dem Scrollbalken oder mit den Pfeiltasten.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Übliche Textgröße</p><div class="demo-phone demo-phone-low"><div class="stack"><p>Fünf Zeichnungen aus unserer Sammlung</p><div class="carousel" role="group" aria-label="Beispiel: Zeichnungen auf einem Smartphone" data-has-script><ul class="carousel-list" role="list"><li class="carousel-item"><img src="/pictures/drawings/calendar.svg" alt="" width="1600" height="900"></li><li class="carousel-item"><img src="/pictures/drawings/my-topic.svg" alt="" width="1600" height="900"></li></ul><div class="carousel-controls"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-back" aria-hidden="true"></span><span class="visually-hidden">Vorige Zeichnung</span></button><div class="carousel-dots" aria-hidden="true"><span></span><span data-in-view></span><span></span><span></span><span></span></div><button type="button" class="button-secondary button-icon-only"><span class="icon icon-forward" aria-hidden="true"></span><span class="visually-hidden">Nächste Zeichnung</span></button></div><p class="carousel-count visually-hidden">Zeichnung 2 von 5</p></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Doppelte Textgröße</p><div class="demo-column-window demo-phone demo-phone-doubled demo-phone-low"><div class="stack"><p>Fünf Zeichnungen aus unserer Sammlung</p><div class="carousel" role="group" aria-label="Beispiel: Zeichnungen mit doppelter Textgröße" data-has-script><ul class="carousel-list" role="list"><li class="carousel-item"><img src="/pictures/drawings/calendar.svg" alt="" width="1600" height="900"></li><li class="carousel-item"><img src="/pictures/drawings/my-topic.svg" alt="" width="1600" height="900"></li></ul><div class="carousel-controls"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-back" aria-hidden="true"></span><span class="visually-hidden">Vorige Zeichnung</span></button><div class="carousel-dots" aria-hidden="true"><span></span><span data-in-view></span><span></span><span></span><span></span></div><button type="button" class="button-secondary button-icon-only"><span class="icon icon-forward" aria-hidden="true"></span><span class="visually-hidden">Nächste Zeichnung</span></button></div><p class="carousel-count visually-hidden">Zeichnung 2 von 5</p></div></div></div></div></div></div><figcaption class="example-caption">Dieselben Zeichnungen auf einem Smartphone. Die Pfeile stehen dort unter dem Bild und verdecken nichts davon.</figcaption></figure>

## Barrierefreiheit

### Name, Rolle und Zustand

- Das Carousel ist eine Gruppe mit einem Namen (`role="group"`), seine Inhalte stehen in einer Liste (`<ul>`).
- Screenreader finden in der Liste alle Inhalte, auch solche, die man gerade nicht sieht. Wer die Liste liest, braucht die Buttons nicht.
- Die Liste bekommt selbst den Fokus (`tabindex="0"`). So kann man sie auch ohne JavaScript mit der Tastatur bewegen. Nicht jeder Browser sorgt von allein dafür (Roselli 2022).
- Die Pfeile haben unsichtbare Namen, zum Beispiel „Nächstes Bild“.
- Die Punkte sind nur zum Ansehen da (`aria-hidden="true"`). Screenreader lesen stattdessen eine unsichtbare Zahl: „Bild 2 von 5“. Sieht man mehrere Cards, steht dort „2 bis 4 von 5“.
- Nach einem Klick oder einer Pfeiltaste sagen Screenreader Zahl und Alternativtext: „Folie 8 von 13: Zitat ‚Nichts über uns ohne uns‘“. Hat das Bild eine Bildunterschrift, folgt auch sie. Bei einer Card folgt auf die Zahl ihr Titel. Nach dem Wischen bleibt es still.
- Ein Button, der nicht verfügbar ist, bekommt `aria-disabled="true"`. Mit ihm verknüpft ist die Zahl (`aria-describedby`). Sie sagt, warum er grau ist: „Bild 5 von 5“. Drückt jemand den Button, sagen Screenreader die Zahl noch einmal.
- Schreib kein `aria-roledescription` dazu. Es ersetzt den Namen einer Rolle, den Menschen kennen, durch einen eigenen.

### Tastatur

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | geht zuerst zur Liste, dann zu Links in Cards oder Bildunterschriften und zuletzt zu den beiden Buttons |
| Pfeiltaste nach links oder rechts | führt auf der Liste ein Bild zurück oder weiter |
| Pos1 oder Ende | führt auf der Liste zum ersten oder zum letzten Bild |
| Leertaste oder Eingabetaste | führt auf einem Button ein Bild zurück oder weiter. Der Fokus bleibt auf dem Button. |

Im Lesemodus eines Screenreaders bewegen die Pfeiltasten nicht das Carousel, sondern den Screenreader. Dort liest man die Liste durch oder drückt die Buttons.

Kommt der Fokus auf einen Link, den man gerade nicht sieht, scrollt der Browser ihn ins Blickfeld. Auch Punkte und Zahl ändern sich dann.

### Zielgröße

Alle Buttons sind mindestens 48&#8239;px hoch und breiter als 44&#8239;px (Erfolgskriterium 2.5.5). Niemand muss wischen können (2.5.1 und 2.5.7). Die Punkte sind keine Buttons, denn als Ziele wären sie zu klein und ständen zu dicht.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Pfeil und gefüllter Punkt `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Pfeil und gefüllter Punkt `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen von Button und Punkt `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen von Button und Punkt `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen eines Punkts `neutral-600` auf dem ruhigen Band `blue-75` | hell | 4,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen eines Punkts `neutral-400` auf dem ruhigen Band `neutral-900` | dunkel | 5,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Zahl `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Bildunterschrift `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Bildunterschrift `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl und Bildunterschrift `anthracite` auf dem ruhigen Band `blue-75` | hell | 11,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl und Bildunterschrift `gray-light` auf dem ruhigen Band `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

Jeder Pfeil steht auf einer eigenen Fläche mit einem Rahmen darum. Von dem Bild dahinter scheint nichts durch. So sieht man ihn auf hellen, dunklen und bunten Bildern.

Für die feine Linie um ein Bild gibt es keinen Mindestkontrast, denn das Bild versteht man auch ohne sie. Text in einem Bild braucht dieselben Kontraste wie anderer Text.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.1.1 Nicht-Text-Inhalt, 1.3.1 Info und Beziehungen, 1.4.5 Bilder eines Textes, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.2.2 Pausieren, beenden, ausblenden, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.3.3 Animation durch Interaktionen, 2.4.3 Fokus-Reihenfolge, 2.4.7 Fokus sichtbar, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.13 Fokus-Aussehen, 2.5.1 Zeigergesten, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.7 Ziehbewegungen, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Steht die Reihenfolge nicht fest, kommt das Wichtigste zuerst. Auf Smartphones hören die meisten nach drei oder vier Bildern auf (Budiu 2018).
- Jedes Bild hat einen Alternativtext. Bei einer Folie ist das meist ihr Titel, denn er sagt schon, worum es geht.
- Zeigen die Bilder Text, steht derselbe Text auch auf der Seite, zum Beispiel in einer [Disclosure](/komponenten/disclosure) unter dem Carousel. Ein Satz vor dem Carousel sagt das. Denn an Text in einem Bild kann niemand Schriftgröße oder Farben ändern.
- Gibt es die Bilder auch als Datei, steht ein Link dazu unter dem Carousel, zum Beispiel zu den Folien als PowerPoint-Datei. Zeigen die Bilder feine Einzelheiten, gehört der Link immer dazu. Denn im Carousel werden sie auch mit dem Zoom des Browsers kaum größer.
- Nenn in den Namen der Buttons, was man ansieht: „Nächste Folie“, „Nächstes Foto“ oder „Nächster Termin“ statt „Weiter“.
- Eine Bildunterschrift hat höchstens zwei Zeilen, und alle sind etwa gleich lang. Sonst bleibt unter einer kurzen eine Lücke. Dasselbe gilt für die Texte in Cards.
- Setz nur wenige Links in Bildunterschriften. An jedem hält die Tabulatortaste, bevor sie zu den Buttons kommt. Viele Links stehen besser im Text unter dem Carousel.
- Zeigst du Fotos von Menschen, haben sie vorher zugestimmt (siehe [Echte Menschen zuerst](/marke/prinzipien#_10-echte-menschen-zuerst)).

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="demo-wide-page"><div class="carousel carousel-with-words" role="group" aria-label="Beispiel: So" data-has-script><ul class="carousel-list" role="list"><li class="carousel-item"><img src="/slides/text.png" alt="" width="1280" height="720"></li><li class="carousel-item"><img src="/slides/talk-rules.png" alt="" width="1280" height="720"></li></ul><div class="carousel-controls"><div class="carousel-buttons"><button type="button" class="button-secondary button-backward">Vorige Folie</button><button type="button" class="button-secondary">Nächste Folie</button></div><p class="carousel-count">Folie 10 von 13</p></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="demo-wide-page"><div class="carousel" role="group" aria-label="Beispiel: Nicht so" data-has-script><ul class="carousel-list" role="list"><li class="carousel-item"><img src="/slides/text.png" alt="" width="1280" height="720"></li><li class="carousel-item"><img src="/slides/talk-rules.png" alt="" width="1280" height="720"></li></ul><div class="carousel-controls"><button type="button" class="button-secondary button-icon-only"><span class="icon icon-back" aria-hidden="true"></span><span class="visually-hidden">Vorige Folie</span></button><div class="carousel-dots" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span data-in-view></span><span></span><span></span><span></span></div><button type="button" class="button-secondary button-icon-only"><span class="icon icon-forward" aria-hidden="true"></span><span class="visually-hidden">Nächste Folie</span></button></div><p class="carousel-count visually-hidden">Folie 10 von 13</p></div></div></div></div></div><figcaption class="example-caption">Bei „Nicht so“ verdeckt ein Pfeil Wörter, und 13 Punkte zählt niemand. Bei „So“ stehen die Buttons unter der Folie, und eine Zahl sagt, wo man ist.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| Bilder, die stehen bleiben, bis jemand klickt oder wischt | Bilder, die von allein wechseln |
| „Folie 7 von 13“ unter den Folien eines Vortrags | 13 Punkte, die man zählen muss |
| Das Wichtigste der Startseite groß und immer zu sehen | Das Wichtigste als dritte von fünf Cards in einem Carousel |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse | Wirkung |
| --- | --- |
| `.carousel` | Das ganze Carousel, auf einem `<div role="group">`. In `data-item-label` steht das Wort für einen Inhalt, zum Beispiel „Folie“. Ohne dieses Attribut heißt er „Bild“. |
| `.carousel-list` | Die Liste, auf einem `<ul role="list">` |
| `.carousel-item` | Ein Bild, auf einem `<li>`. Hat es eine Bildunterschrift, stehen beide zusammen in einem `<figure>`. Bei einer Card bekommt das `<li>` dazu ihre Klassen: `carousel-item card card-raised`. |
| `.carousel-controls` | Die Pfeile und Punkte. Sie zeigen sich erst, wenn das Skript läuft. |
| `.carousel-dots` | Ein leeres `<div>` zwischen beiden Pfeilen. Das Skript schreibt die Punkte hinein. |
| `.carousel-count` | Die Zahl, auf einem `<p>` mit einer `id`. Neben Pfeilen und Punkten bekommt sie `.visually-hidden`. |
| `role="status"` | An einem leeren `<p class="visually-hidden">` am Ende des Carousels: In diese Zeile schreibt das Skript, was Screenreader nach einem Klick vorlesen. |
| `.carousel-arrows-beside` | Zusätzlich auf dem `.carousel`: Die Pfeile stehen neben den Bildern. Für Cards brauchst du das nicht. |
| `.carousel-with-words` | Zusätzlich auf dem `.carousel`: die Variante mit Wörtern |
| `.carousel-buttons` | In dieser Variante die beiden Buttons, neben denen die Zahl steht |

### HTML mit Pfeilen und Punkten

```html
<h2 id="zeichnungen">Zeichnungen für unsere Website</h2>
<div
  class="carousel"
  role="group"
  aria-labelledby="zeichnungen"
  data-item-label="Zeichnung">
  <ul class="carousel-list" role="list" tabindex="0">
    <li class="carousel-item">
      <img
        src="round-table.svg"
        alt="Acht Menschen an einem runden Tisch"
        width="1600"
        height="900">
    </li>
    <li class="carousel-item">
      <img
        src="calendar.svg"
        alt="Eine Hand zeigt auf einen Tag im Kalender"
        width="1600"
        height="900">
    </li>
    <li class="carousel-item">
      <img
        src="reading-aloud.svg"
        alt="Ein Smartphone liest einen Text vor"
        width="1600"
        height="900"
        loading="lazy">
    </li>
  </ul>
  <div class="carousel-controls">
    <button
      type="button"
      class="button-secondary button-icon-only">
      <span class="icon icon-back" aria-hidden="true"></span>
      <span class="visually-hidden">Vorige Zeichnung</span>
    </button>
    <div class="carousel-dots" aria-hidden="true"></div>
    <button
      type="button"
      class="button-secondary button-icon-only">
      <span
        class="icon icon-forward"
        aria-hidden="true"></span>
      <span class="visually-hidden">Nächste Zeichnung</span>
    </button>
  </div>
  <p class="carousel-count visually-hidden" id="zahl">
    Zeichnung 1 von 3
  </p>
  <p class="visually-hidden" role="status"></p>
</div>
```

- `width` und `height` nennen die wahre Größe des Bildes. Der Browser hält ihm damit den Platz frei, und nichts springt. Das Skript liest daraus das Format der Bilder.
- Jedes Bild ab dem dritten bekommt `loading="lazy"`. Der Browser lädt es dann erst, kurz bevor man es sieht. Das spart Daten.
- Die Namen der Pfeile zeigst du mit dem [Skript des Tooltips](/komponenten/tooltip#skript-fur-websites-ohne-vue).
- Sind deine Bilder hochkant, nenn ihr Format schon im HTML, am `.carousel`: `style="--dbf-carousel-format: 3 / 4"`. Sonst rückt der Text darunter ein Stück nach unten, sobald das Skript startet.
- Kommt das Skript nicht an, zeigt sich nach drei Sekunden der Scrollbalken der Liste. So kommt man auch dann mit der Maus weiter.

### HTML für Cards

Statt der Bilder stehen Cards in derselben Liste. Alles andere bleibt gleich. Unter das Carousel kommt der Link zu allen.

```html
<li class="carousel-item card card-raised">
  <h3 class="card-title">
    <a href="/termine/kochkurs">Kochkurs für alle</a>
  </h3>
  <p>Wir kochen zusammen, auch mit wenig Erfahrung.</p>
  <p>Freitag, 9.&nbsp;April, 18&#8239;Uhr</p>
</li>
```

```html
<ul class="link-list">
  <li><a href="/termine">Alle Termine</a></li>
</ul>
```

### HTML mit Buttons mit Wörtern

```html
<h2 id="folien">Folien des Vortrags</h2>
<p>
  Alle Wörter der Folien stehen unter den Bildern auch als Text.
</p>
<div
  class="carousel carousel-with-words"
  role="group"
  aria-labelledby="folien"
  data-item-label="Folie">
  <ul class="carousel-list" role="list" tabindex="0">
    <li class="carousel-item">
      <img
        src="folie-1.png"
        alt="Inklusion beginnt online"
        width="1280"
        height="720">
    </li>
    <li class="carousel-item">
      <figure>
        <img
          src="folie-2.png"
          alt="Zu blasse Schrift können viele nicht lesen"
          width="1280"
          height="720">
        <figcaption>
          Zu blasse Schrift ist der häufigste Fehler auf
          Startseiten.
        </figcaption>
      </figure>
    </li>
    <li class="carousel-item">
      <img
        src="folie-3.png"
        alt="Ein guter Link sagt, wohin er führt"
        width="1280"
        height="720"
        loading="lazy">
    </li>
  </ul>
  <div class="carousel-controls">
    <div class="carousel-buttons">
      <button
        type="button"
        class="button-secondary button-backward">
        Vorige Folie
      </button>
      <button type="button" class="button-secondary">
        Nächste Folie
      </button>
    </div>
    <p class="carousel-count" id="folien-zahl">
      Folie 1 von 3
    </p>
  </div>
  <p class="visually-hidden" role="status"></p>
</div>
<details class="disclosure">
  <summary class="disclosure-title">Text aller Folien</summary>
  <div class="disclosure-content">
    <ol>
      <li>Inklusion beginnt online. Wofür wir stehen</li>
      <li>
        Zu blasse Schrift können viele nicht lesen. Links
        steht ein Satz in blasser Schrift, rechts in dunkler.
      </li>
      <li>
        Ein guter Link sagt, wohin er führt. Unklar: „Hier
        klicken“. Klar: „Fahrplan der Linie 45“
      </li>
    </ol>
  </div>
</details>
```

### Skript für Websites ohne Vue

Dasselbe Skript gilt für alle Formen.

```js
// Startet ein Carousel: seine Buttons, seine Punkte und seine
// Zahl.
function startCarousel(carousel) {
  const list = carousel.querySelector('.carousel-list')
  const items = [...list.children]
  const count = carousel.querySelector('.carousel-count')
  const status = carousel.querySelector('[role="status"]')
  const [back, forward] = carousel.querySelectorAll(
    '.carousel-controls button',
  )

  // Jeder Inhalt bekommt einen Punkt. Neben Buttons mit
  // Wörtern steht stattdessen die Zahl.
  const row = carousel.querySelector('.carousel-dots')
  const dots = row
    ? items.map(() => document.createElement('span'))
    : []
  row?.replaceChildren(...dots)

  // Das breiteste Bild gibt das Format für alle vor. Ist das
  // Fenster zu niedrig dafür, macht das CSS alles schmaler.
  // Cards haben kein Format.
  const formats = items.flatMap((item) => {
    const image = item.querySelector('img')
    if (!image || item.matches('.card')) return []
    const width = image.getAttribute('width')
    return [width / image.getAttribute('height')]
  })
  if (formats.length > 0) {
    const format = Math.max(...formats)
    carousel.style.setProperty(
      '--dbf-carousel-format',
      format,
    )
  }

  // So weit ist die Liste gescrollt, wenn ein Inhalt vorn
  // steht.
  const place = (item) =>
    item.offsetLeft - items[0].offsetLeft

  // So viele Inhalte sieht man ganz: ein Bild oder alle
  // Cards, die nebeneinander Platz haben.
  const countInView = () => {
    const whole = items.filter((item) => {
      const end = Math.abs(place(item)) + item.offsetWidth
      return end <= list.clientWidth + 1
    })
    return Math.max(whole.length, 1)
  }

  // Wer weniger Bewegung eingestellt hat, sieht den nächsten
  // Inhalt sofort.
  const lessMotion = matchMedia(
    '(prefers-reduced-motion: reduce)',
  )

  // Der Inhalt, der vorn steht. Nach einem Klick ist es schon
  // der, zu dem die Liste gleitet.
  let now = 0
  let inView = countInView()
  let width = list.clientWidth
  let isGliding = false
  let rest
  let silence
  let soon

  const nearest = () => {
    const ways = items.map((item) =>
      Math.abs(list.scrollLeft - place(item)),
    )
    const index = ways.indexOf(Math.min(...ways))
    return Math.min(index, items.length - inView)
  }

  const setAvailable = (button, isAvailable) => {
    if (isAvailable) {
      button.removeAttribute('aria-disabled')
      button.removeAttribute('aria-describedby')
    } else {
      button.setAttribute('aria-disabled', 'true')
      button.setAttribute('aria-describedby', count.id)
    }
  }

  // „Bild 2 von 5“
  const { itemLabel = 'Bild' } = carousel.dataset
  const numberOf = (index) =>
    `${itemLabel} ${index + 1} von ${items.length}`

  const show = () => {
    const end = now + inView
    // Sieht man mehrere Cards: „2 bis 4 von 5“
    const number =
      inView > 1
        ? `${now + 1} bis ${end} von ${items.length}`
        : numberOf(now)
    if (count.textContent !== number)
      count.textContent = number
    dots.forEach((dot, index) => {
      const isInView = index >= now && index < end
      dot.toggleAttribute('data-in-view', isInView)
    })
    setAvailable(back, now > 0)
    setAvailable(forward, end < items.length)
  }

  // Ruht die Liste, zählt wieder, was vorn steht, aber nicht
  // in dem Moment, in dem sie eine andere Breite bekommt.
  const settleAfter = (time) => {
    clearTimeout(rest)
    rest = setTimeout(() => {
      isGliding = false
      if (list.clientWidth !== width) return
      now = nearest()
      show()
    }, time)
  }

  // Diesen Satz hören nur Menschen mit Screenreader. Die
  // Zeile ist vorher leer, sonst hören sie dieselben Worte
  // nicht zweimal. Der Satz kommt etwas später als die neue
  // Zahl, sonst lesen ihn manche Screenreader nicht vor.
  const say = (words) => {
    status.textContent = ''
    clearTimeout(soon)
    clearTimeout(silence)
    soon = setTimeout(() => (status.textContent = words), 150)
    silence = setTimeout(
      () => (status.textContent = ''),
      5000,
    )
  }

  // Der Titel einer Card oder Alternativtext und
  // Bildunterschrift eines Bildes
  const wordsOf = (item) => {
    const title = item.querySelector('.card-title')
    if (title) return title.textContent.trim()
    const { alt } = item.querySelector('img')
    const caption = item.querySelector('figcaption')
    const words = [alt, caption?.textContent.trim()]
    return words.filter(Boolean).join('. ')
  }

  const goTo = (index) => {
    // Ein grauer Button sagt nur noch einmal die Zahl.
    if (index < 0 || index > items.length - inView)
      return say(count.textContent)
    // Von mehreren Cards ist die letzte neu, auf dem Weg
    // zurück die erste. Am Ende der Liste zählt immer die
    // letzte.
    const isAtEnd = index === items.length - inView
    const isLast = index > now || isAtEnd
    const added = isLast ? index + inView - 1 : index
    // Über mehrere Inhalte gleitet die Liste nicht. Sonst
    // könnten helle und dunkle Bilder aufblitzen.
    const isNear = Math.abs(index - now) < 2
    const behavior =
      isNear && !lessMotion.matches ? 'smooth' : 'instant'
    now = index
    isGliding = true
    list.scrollTo({ left: place(items[index]), behavior })
    // Stand die Liste schon dort, bewegt sich nichts.
    settleAfter(1000)
    show()
    say(`${numberOf(added)}: ${wordsOf(items[added])}`)
  }

  back.addEventListener('click', () => goTo(now - 1))
  forward.addEventListener('click', () => goTo(now + 1))

  // Auf der Liste führen auch die Pfeiltasten weiter, Pos1
  // zum ersten Inhalt und Ende zum letzten. Eine gehaltene
  // Taste zählt nur einmal.
  carousel.addEventListener('keydown', (event) => {
    const { key, repeat, altKey, ctrlKey, metaKey } = event
    const isRtl = getComputedStyle(list).direction === 'rtl'
    const targets = {
      ArrowLeft: isRtl ? now + 1 : now - 1,
      ArrowRight: isRtl ? now - 1 : now + 1,
      Home: 0,
      End: items.length - inView,
    }
    const isForList =
      event.target === list &&
      Object.hasOwn(targets, key) &&
      !(altKey || ctrlKey || metaKey)
    if (!isForList && !(key === 'Enter' && repeat)) return
    event.preventDefault()
    if (isForList && !repeat) goTo(targets[key])
  })

  // Punkte und Zahl ändern sich auch, wenn jemand wischt.
  // Ändert die Liste ihre Breite, verschieben Browser sie
  // von selbst. Das zählt hier nicht.
  list.addEventListener('scroll', () => {
    if (list.clientWidth !== width) return
    if (!isGliding) now = nearest()
    show()
    settleAfter(200)
  })

  // Dreht jemand das Smartphone, kommt danach wieder
  // derselbe Inhalt nach vorn. Eine Card mit dem Fokus
  // bleibt zu sehen, auch wenn danach weniger Platz haben.
  new ResizeObserver(() => {
    width = list.clientWidth
    const { activeElement } = document
    const used = items.findIndex((item) =>
      item.contains(activeElement),
    )
    const wasInView = used >= now && used < now + inView
    inView = countInView()
    if (wasInView) now = Math.max(now, used - inView + 1)
    now = Math.min(now, items.length - inView)
    const left = place(items[now])
    list.scrollTo({ left, behavior: 'instant' })
    show()
    // Sieht man alle Inhalte, gibt es nichts zu bewegen.
    list.tabIndex = inView < items.length ? 0 : -1
  }).observe(list)

  // Hat jemand die Seite mit zwei Fingern vergrößert,
  // bewegt ein Finger nur noch den Ausschnitt, den man
  // sieht. Die Liste würde sonst zum Anfang des Bildes
  // zurückspringen.
  const noticeZoom = () => {
    const isEnlarged = visualViewport.scale > 1.01
    carousel.toggleAttribute('data-enlarged', isEnlarged)
  }
  visualViewport.addEventListener('resize', noticeZoom)
  noticeZoom()

  carousel.dataset.hasScript = ''
  now = nearest()
  show()
}

// Alle, die noch nicht laufen
document
  .querySelectorAll('.carousel:not([data-has-script])')
  .forEach(startCarousel)
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

```vue-html
<h2>Zeichnungen für unsere Website</h2>
<DbfCarousel
  label="Zeichnungen für unsere Website"
  item-label="Zeichnung"
  previous-label="Vorige Zeichnung"
  next-label="Nächste Zeichnung">
  <DbfCarouselItem
    v-for="drawing in drawings"
    :key="drawing.src">
    <img
      :src="drawing.src"
      :alt="drawing.alt"
      width="1600"
      height="900">
  </DbfCarouselItem>
</DbfCarousel>

<h2>Termine</h2>
<DbfCarousel
  label="Termine"
  item-label="Termin"
  previous-label="Voriger Termin"
  next-label="Nächster Termin">
  <DbfCard
    v-for="event in events"
    :key="event.path"
    :to="event.path"
    :heading-level="3">
    <template #title>{{ event.title }}</template>
    <p>{{ event.text }}</p>
    <p>{{ event.date }}</p>
  </DbfCard>
</DbfCarousel>

<h2>Folien des Vortrags</h2>
<p>
  Alle Wörter der Folien stehen unter den Bildern auch als Text.
</p>
<DbfCarousel
  label="Folien des Vortrags"
  words
  item-label="Folie"
  previous-label="Vorige Folie"
  next-label="Nächste Folie">
  <DbfCarouselItem
    v-for="slide in slides"
    :key="slide.src"
    :caption="slide.caption">
    <img
      :src="slide.src"
      :alt="slide.title"
      width="1280"
      height="720">
  </DbfCarouselItem>
</DbfCarousel>
<DbfDisclosure title="Text aller Folien">
  <ol>
    <li v-for="slide in slides" :key="slide.src">
      {{ slide.title }}. {{ slide.text }}
    </li>
  </ol>
</DbfDisclosure>
```

### `DbfCarousel`

```ts
const {
  label,
  itemLabel = 'Bild',
  previousLabel = 'Voriges Bild',
  nextLabel = 'Nächstes Bild',
  words = false,
  arrowsBeside = false,
} = defineProps<{
  label: string
  itemLabel?: string
  previousLabel?: string
  nextLabel?: string
  words?: boolean
  arrowsBeside?: boolean
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop | `string` | – | Pflicht. Der Name des Carousels für Screenreader |
| `itemLabel` | Prop | `string` | `'Bild'` | Das Wort vor der Zahl, zum Beispiel „Folie 7 von 13“ |
| `previousLabel` | Prop | `string` | `'Voriges Bild'` | Der Name des Buttons, der zurückführt |
| `nextLabel` | Prop | `string` | `'Nächstes Bild'` | Der Name des Buttons, der weiterführt |
| `words` | Prop | `boolean` | `false` | Die Variante mit Wörtern: Beide Buttons zeigen ihren Namen, und daneben steht die Zahl. |
| `arrowsBeside` | Prop | `boolean` | `false` | Die Pfeile stehen neben den Bildern statt darauf. Für Cards brauchst du das nicht. |
| `default` | Slot | – | – | Die Bilder, jedes in einem `DbfCarouselItem`. Oder mehrere [`DbfCard`](/komponenten/card#dbfcardlist-und-dbfcard) |

Das Format der Bilder, die Alternativtexte und die Titel der Cards liest die Komponente aus ihrem Inhalt. Den Tooltip für die Namen der Pfeile bringt sie mit.

### `DbfCarouselItem`

```ts
const { caption } = defineProps<{ caption?: string }>()

defineSlots<{
  default(): unknown
  caption?(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `caption` | Prop | `string` | – | Die Bildunterschrift |
| `default` | Slot | – | – | Ein `<img>` mit `alt`, `width` und `height` |
| `caption` | Slot | – | – | Die Bildunterschrift, wenn sie mehr als Text enthält, etwa einen Link. Sie ersetzt den Prop `caption`. |

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfCarousel(
    label: String,
    pageCount: Int,
    description: (index: Int) -> String,
    modifier: Modifier = Modifier,
    itemLabel: String = "Bild",
    previousLabel: String = "Voriges Bild",
    nextLabel: String = "Nächstes Bild",
    words: Boolean = false,
    arrowsBeside: Boolean = false,
    aspectRatio: Float? = 16f / 9f,
    state: PagerState = rememberPagerState { pageCount },
    content: @Composable (index: Int) -> Unit,
)

@Composable
fun DbfCarouselItem(
    modifier: Modifier = Modifier,
    caption: String? = null,
    picture: @Composable () -> Unit,
)
```

```kotlin
DbfCarousel(
    label = "Termine",
    pageCount = events.size,
    description = { index -> events[index].title },
    itemLabel = "Termin",
    previousLabel = "Voriger Termin",
    nextLabel = "Nächster Termin",
    aspectRatio = null,
) { index ->
    DbfCard(
        title = events[index].title,
        onClick = { navController.navigate(events[index]) },
    ) {
        Text(events[index].text)
        Text(events[index].date)
    }
}

Text("Alle Wörter der Folien stehen unter den Bildern auch als Text.")

DbfCarousel(
    label = "Folien des Vortrags",
    pageCount = slides.size,
    description = { index -> slides[index].title },
    itemLabel = "Folie",
    previousLabel = "Vorige Folie",
    nextLabel = "Nächste Folie",
    words = true,
) { index ->
    DbfCarouselItem(caption = slides[index].caption) {
        Image(
            painter = painterResource(slides[index].image),
            contentDescription = slides[index].title,
        )
    }
}

DbfDisclosure(
    expanded = showsText,
    onExpandedChange = { showsText = it },
    title = "Text aller Folien",
) {
    slides.forEach { slide -> Text("${slide.title}. ${slide.text}") }
}
```

- Die Liste ist ein `HorizontalPager`. Mit `words = true` schaut der Anfang des nächsten Bildes am Rand hervor (`contentPadding`). Die Breite eines Bildes, der Abstand und die größte Höhe sind dieselben Anteile wie im Web (`DbfTokens.Layout`).
- Die Pfeile sehen aus wie ein `DbfIconButton` und zeigen ihren Namen wie er in einem `PlainTooltip` (siehe [Schnittstelle des Buttons in Jetpack Compose](/komponenten/button#schnittstelle-jetpack-compose)). Unter 480&#8239;sp Breite (`DbfTokens.Sizes.containerCarouselArrows`) stehen sie wie im Web unter dem Bild, an beiden Enden der Punkte.
- `aspectRatio` ist das Format der Bilder. In einem niedrigen Fenster wird wie im Web das ganze Carousel schmaler. Für Cards ist der Wert `null`. Die Pfeile stehen dann neben den Cards, auf einem Smartphone darunter. Auf einem Tablet sieht man zwei oder drei Cards auf einmal (`PageSize`).
- Die Punkte bekommen `clearAndSetSemantics {}`, denn TalkBack liest die Zahl.
- `description` nennt den Alternativtext eines Bildes oder den Titel einer Card. Nach einem Klick sagt TalkBack die Zahl und diesen Text. Beides steht in einem unsichtbaren Text mit `liveRegion = LiveRegionMode.Polite`, den nur ein Klick füllt. Die sichtbare Zahl selbst ist keine <span lang="en">Live Region</span>, sonst spräche TalkBack auch nach jedem Wischen.
- Ein grauer Button bekommt kein `disabled()`, genauso wenig wie in einer [Toolbar](/komponenten/toolbar). Drückt ihn jemand, sagt TalkBack noch einmal die Zahl. Dass er nicht verfügbar ist, steht in seiner Zustandsbeschreibung (`stateDescription`).
- Haben zwei Buttons mit Wörtern bei großer Schrift nebeneinander keinen Platz, stehen sie untereinander (`FlowRow`).
- Nimm nicht das `HorizontalMultiBrowseCarousel` von Material&nbsp;3. Es zeigt mehrere Bilder in verschiedenen Breiten, und Buttons und Punkte fehlen ihm.
- Hat jemand auf dem Gerät Animationen ausgeschaltet, springt die Liste (`scrollToPage` statt `animateScrollToPage`).

## Schnittstelle: SwiftUI

```swift
public struct DbfCarousel<Item: Identifiable, Content: View>: View {
    public init(
        _ label: LocalizedStringKey,
        items: [Item],
        description: @escaping (Item) -> String,
        itemLabel: LocalizedStringKey = "Bild",
        previousLabel: LocalizedStringKey = "Voriges Bild",
        nextLabel: LocalizedStringKey = "Nächstes Bild",
        showsWords: Bool = false,
        areArrowsBeside: Bool = false,
        aspectRatio: CGFloat? = 16 / 9,
        @ViewBuilder content: @escaping (Item) -> Content
    )
}

public struct DbfCarouselItem<Picture: View>: View {
    public init(
        caption: LocalizedStringKey? = nil,
        @ViewBuilder picture: () -> Picture
    )
}
```

```swift
DbfCarousel(
    "Termine",
    items: events,
    description: { event in event.title },
    itemLabel: "Termin",
    previousLabel: "Voriger Termin",
    nextLabel: "Nächster Termin",
    aspectRatio: nil
) { event in
    DbfCard(event.title, destination: event.url) {
        Text(event.text)
        Text(event.date)
    }
}

Text("Alle Wörter der Folien stehen unter den Bildern auch als Text.")

DbfCarousel(
    "Folien des Vortrags",
    items: slides,
    description: { slide in slide.title },
    itemLabel: "Folie",
    previousLabel: "Vorige Folie",
    nextLabel: "Nächste Folie",
    showsWords: true
) { slide in
    DbfCarouselItem(caption: slide.caption) {
        Image(slide.image)
            .resizable()
            .scaledToFit()
            .accessibilityLabel(slide.title)
    }
}

DbfDisclosure("Text aller Folien") {
    ForEach(slides) { slide in
        Text("\(slide.title). \(slide.text)")
    }
}
```

- Die Liste ist eine `ScrollView(.horizontal)` mit `.scrollTargetBehavior(.viewAligned)`. So hält sie am Anfang eines Bildes. Mit `showsWords: true` schaut der Anfang des nächsten am Rand hervor. Die Anteile sind dieselben wie im Web (`DbfTokens.Layout`).
- Die Pfeile sehen aus wie ein `DbfIconButton` und zeigen ihren Namen wie er mit `.help()` (siehe [Schnittstelle des Buttons in SwiftUI](/komponenten/button#schnittstelle-swiftui)). Unter 480&#8239;pt Breite (`DbfTokens.Sizes.containerCarouselArrows`) stehen sie wie im Web unter dem Bild, an beiden Enden der Punkte. Die Breite wächst mit <span lang="en">Dynamic Type</span>.
- `aspectRatio` ist das Format der Bilder. In einem niedrigen Fenster wird wie im Web das ganze Carousel schmaler. Für Cards ist der Wert `nil`. Die Pfeile stehen dann neben den Cards, auf einem iPhone darunter. Auf einem iPad sieht man zwei oder drei Cards auf einmal.
- Die Punkte bekommen `.accessibilityHidden(true)`, denn VoiceOver liest die Zahl.
- `description` nennt den Alternativtext eines Bildes oder den Titel einer Card. Nach einem Klick sagt VoiceOver die Zahl und diesen Text (`AccessibilityNotification.Announcement`), nach dem Wischen nichts.
- Ein grauer Button bekommt kein `.disabled(true)`, genauso wenig wie in einer [Toolbar](/komponenten/toolbar). Drückt ihn jemand, sagt VoiceOver noch einmal die Zahl. Dass er nicht verfügbar ist, steht in seinem Wert (`.accessibilityValue`).
- Haben zwei Buttons mit Wörtern bei großer Schrift nebeneinander keinen Platz, stehen sie untereinander (`ViewThatFits`).
- Nimm nicht `.tabViewStyle(.page)`. Dieser Stil zeigt nur Punkte und hat keine Buttons.
- Bei „Bewegung reduzieren“ springt die Liste (`accessibilityReduceMotion`).

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-layout-carousel-share` | Breite eines Bildes in der Variante mit Wörtern, 88&#8239;% der Liste. In Apps heißt der Anteil `DbfTokens.Layout.carouselShare`. |
| `--dbf-layout-carousel-gap-share` | Abstand zwischen zwei Bildern, 2&#8239;% der Liste. In Apps: `DbfTokens.Layout.carouselGapShare` |
| `--dbf-layout-picture-height-share` | Größte Höhe eines Bildes, 70&#8239;% der Höhe des Fensters. In Apps: `DbfTokens.Layout.pictureHeightShare` |
| `--dbf-container-carousel-arrows` | Breite des Carousels, ab der die Pfeile auf den Bildern oder neben den Cards stehen, 30&#8239;rem. In Apps: `DbfTokens.Sizes.containerCarouselArrows` |
| `--dbf-container-carousel-row` | Breite der Spalte, unter der neben den Wörtern der Buttons weniger Platz bleibt, 24&#8239;rem |
| `--dbf-container-cards-two` und `--dbf-container-cards-three` | Breite der Liste, ab der zwei oder drei Cards nebeneinander stehen, 38 und 58&#8239;rem |
| `--dbf-border-hairline` | Stärke der Linie um ein Bild |
| `--dbf-color-role-border` | Farbe dieser Linie |
| `--dbf-color-role-background` | Fläche der Pfeile |
| `--dbf-border-control` | Rahmen der Punkte, 2&#8239;px |
| `--dbf-color-role-border-control` | Farbe dieses Rahmens |
| `--dbf-color-role-action` | Gefüllter Punkt |
| `--dbf-color-role-surface-calm` | Fläche hinter einem Bild, das ein anderes Format hat als die übrigen |
| `--dbf-color-role-text-muted` | Bildunterschrift |
| `--dbf-focus-halo` | So weit reicht die Liste über ihre Spalte hinaus, wenn in einer Bildunterschrift ein Link steht. Sonst würde sie den Fokusrahmen des Links abschneiden. |
| `--dbf-shadow-offset-hover` | So weit reicht die Liste mit Cards hinaus, damit deren Schatten Platz hat. |
| `--dbf-motion-duration-without-script` | Kommt das Skript nicht, zeigt die Liste nach dieser Zeit ihren Scrollbalken, 3&nbsp;Sekunden |
| `--dbf-icon-scale-status` | Größe des Symbols in einem Pfeil, das 1,5-fache der Schriftgröße. In Apps: `DbfTokens.Icon.scaleStatus` |

Die Tokens der Buttons stehen auf der Seite [Button](/komponenten/button).

## Verwandte Komponenten

- [Button](/komponenten/button) – führt zum nächsten und zum vorigen Bild
- [Tooltip](/komponenten/tooltip) – zeigt die Namen der Pfeile
- [Card](/komponenten/card){lang=en} – für Termine, Neuigkeiten und Angebote im Carousel oder für mehrere Inhalte nebeneinander, die man vergleichen kann
- [Disclosure](/komponenten/disclosure){lang=en} – nimmt den Text auf, der in den Bildern steht
- [Tabs](/komponenten/tabs) – zeigen einen von wenigen Abschnitten, von denen jeder einen Namen hat
- [Pagination](/komponenten/pagination){lang=en} – führt durch die Seiten einer langen Liste
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Runyon (2013): [Carousel Interaction Stats](https://erikrunyon.com/2013/01/carousel-interaction-stats/){lang=en}. Zahlen aus drei Monaten auf der Website einer Universität – etwa 1&#8239;% der Menschen klickten auf ein Bild, und 84&#8239;% dieser Klicks galten dem ersten.
- Budiu (2018): [Carousels on Mobile Devices](https://www.nngroup.com/articles/mobile-carousels/){lang=en}. <span lang="en">Nielsen Norman Group</span> – Punkte fallen wenig auf, abgeschnittene Bilder deutlich. Die meisten Menschen hören nach drei oder vier Bildern auf.
- Nielsen (2013): [Auto-Forwarding Carousels and Accordions Annoy Users and Reduce Visibility](https://www.nngroup.com/articles/auto-forwarding/){lang=en}. <span lang="en">Nielsen Norman Group</span> – was von allein wechselt, kann weg sein, bevor man es gelesen hat.
- Scott (2019): [10 UX Requirements for Homepage Carousels](https://baymard.com/blog/homepage-carousel){lang=en}. <span lang="en">Baymard Institute</span> – in Tests wechselte das Bild oft, kurz bevor jemand darauf klickte. Dann öffnete sich die falsche Seite.
- W3C (2023): [Understanding 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html){lang=en}. Was sich länger als fünf Sekunden von allein bewegt, muss man anhalten können.
- W3C (2023): [WAI-ARIA 1.2: aria-roledescription](https://www.w3.org/TR/wai-aria-1.2/#aria-roledescription){lang=en}. Der Standard rät, sparsam damit umzugehen.
- Roselli (2022): [Keyboard-Only Scrolling Areas](https://adrianroselli.com/2022/06/keyboard-only-scrolling-areas.html){lang=en}. Nicht jeder Browser macht eine Liste, die scrollt, von allein mit der Tastatur erreichbar.

Die Zeichnungen auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) gemacht.
