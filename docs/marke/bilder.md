---
title: Bilder
description: Zeichnungen und Bilder, die du für den Verein verwenden kannst. Wie du sie auswählst, einsetzt und beschreibst, wo der Hinweis auf KI steht und wie neue Bilder entstehen.
outline: [2, 3]
---

<script setup>
import PictureList from '../.vitepress/theme/components/PictureList.vue'
import PictureOverview from '../.vitepress/theme/components/PictureOverview.vue'
</script>

# Bilder

<p class="lead">Hier findest du Zeichnungen, die du für den Verein verwenden kannst, und dazu einige Bilder, die wie Fotos aussehen. Du liest auch, worauf es beim Einsetzen ankommt und wie neue Bilder entstehen.</p>

## Unsere Zeichnungen

Unsere Zeichnungen zeigen Dinge auf einem Tisch und Menschen, die etwas tun. Hier siehst du alle auf einen Blick<span class="example-on-screen">. Jedes kleine Bild führt dich zu seinen Dateien</span>:

<PictureOverview />

Weiter unten steht jede Zeichnung noch einmal größer, <span class="example-on-screen">mit Dateien zum Herunterladen und </span>mit einem Alternativtext. Er beschreibt das Bild für Menschen, die es nicht sehen.

- Nimm die PNG-Datei für Word, PowerPoint, den Mitgliederbereich und soziale Medien.
- Nimm die SVG-Datei für Websites und für die Druckerei.
- Am Anfang einer Landingpage ist nur ein Teil der Zeichnung zu sehen. Welcher das sein soll, steht unter „Landingpage“ (siehe [HTML für den Anfang mit Zeichnung](/layouts/landingpage#html-mit-zeichnung)).

Die Zeichnungen sind nach Themen geordnet: [Der Verein](#der-verein), [Kontakt und Medien](#kontakt-und-medien), [Barrierefreiheit am Bildschirm](#barrierefreiheit-am-bildschirm) und [Recht und Alltag](#recht-und-alltag). Passt keine, lies unter [Neue Bilder für die Sammlung](#neue-bilder-fur-die-sammlung), wie es weitergeht.

### Der Verein

<PictureList group="association" />

### Kontakt und Medien

<PictureList group="contact" />

### Barrierefreiheit am Bildschirm

<PictureList group="barriers" />

### Recht und Alltag

<PictureList group="everyday" />

## Bilder, die wie Fotos aussehen

Diese Bilder hat ein Programm mit künstlicher Intelligenz (KI) erzeugt. Die Menschen darauf gibt es nicht. Nur solche Bilder heißen in diesem Handbuch KI-Bilder, unsere Zeichnungen nicht.

Fotos echter Menschen haben Vorrang. Fehlt ein Foto, nimm eine Zeichnung: Bei ihr bestimmen wir, wie Menschen und Hilfsmittel aussehen. Ein KI-Bild nimmst du nur, wenn eine Szene wie ein Foto wirken muss.

<PictureList />

## So setzt du ein Bild ein

### Das machst du

- Wähle ein Bild, das zeigt, worum es im Text geht.
- Gib dem Bild einen [Alternativtext](/marke/sprache#alternativtexte-fur-bilder). Bei jedem Bild auf dieser Seite steht eine Vorlage dafür. Ergänze, was auf deiner Seite wichtig ist, und lass weg, was dort schon steht.
- Schmückt ein Bild deine Seite nur, braucht es keinen Alternativtext. Auf einer Website bleibt er dann leer. In Word und PowerPoint markierst du das Bild als dekorativ.
- Ersetze den Alternativtext, den PowerPoint oft selbst schreibt. Das Programm weiß nicht, warum du das Bild zeigst.
- Stehen in einem Bild Wörter, die man kennen muss, dann schreib sie auch in deinen Text. Im Bild sind sie nicht für alle lesbar.
- Nimm die Datei, die zu deinem Zweck passt. Eine SVG-Datei bleibt in jeder Größe scharf. Eine PNG-Datei ist 1.920&nbsp;Pixel breit. KI-Bilder gibt es nur als JPEG-Datei mit einer Breite von 1.536&nbsp;Pixeln.
- Nimm für kleine Stellen, etwa in einer Liste mit Nachrichten, eine Zeichnung ohne Wörter. Wörter sind dort zu klein zum Lesen.
- Schneide nur wenig von den Rändern ab. Danach muss noch alles zu sehen sein, was der Alternativtext nennt. In jeder Zeichnung ist genau eine Sache gelb, meist die wichtigste. Auch sie muss ganz zu sehen sein.
- Am Anfang einer [Landingpage](/layouts/landingpage) fehlt in manchen Fenstern mehr als die Hälfte. Nimm dort nur eine Zeichnung, bei der ein Ausschnitt angegeben ist. Im Alternativtext nennst du nur, was in jedem Fenster zu sehen ist.

### Das machst du nicht

- Schrift auf ein Bild legen. Sie wäre schlecht zu lesen.
- Farben ändern, ein Bild verzerren oder spiegeln. Gespiegelt stehen Wörter verkehrt herum, und das Licht kommt von der falschen Seite.
- Ein KI-Bild neben einen Text über ein echtes Ereignis, ein echtes Projekt oder echte Mitglieder stellen. Viele würden es für ein Foto davon halten.

## Der Hinweis auf KI

Alle Bilder auf dieser Seite hat ein Programm mit KI gemacht, auch die Zeichnungen. Das sagen wir dazu. Der Hinweis steht neben dem Bild oder im Text, nie im Bild selbst. Denn er sagt etwas über das Bild und gehört nicht zu seinem Inhalt. Das gilt auch für GIFs und Videos.

In jeder Datei auf dieser Seite steckt außerdem ein Kennzeichen, das Programme und Suchmaschinen lesen können. Menschen sehen es nicht. Es ersetzt den Hinweis also nicht.

### Bei Zeichnungen

Niemand hält eine Zeichnung für ein Foto. Deshalb genügt auf Websites und im Mitgliederbereich ein Satz am Ende der Seite. Er lautet: „Die Zeichnungen auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) gemacht.“

Anderswo lässt du „auf dieser Seite“ weg. Dort steht der Satz:

- in einem Newsletter ganz am Ende
- in einer Präsentation auf einer Folie nach der Schlussfolie
- in sozialen Medien im Text des Beitrags
- auf Papier im Impressum oder am Ende
- in einer App auf der Seite über die App, bei den Lizenzen

### Bei KI-Bildern

Bei jedem KI-Bild steht „KI-generiertes Bild“ in der Bildunterschrift. Wo es keine gibt, etwa in sozialen Medien, beginnt der Alternativtext mit „KI-generiertes Bild:“, und auch der Text des Beitrags sagt es. Weitere Regeln für KI-Bilder stehen im [Prinzip 10 „Echte Menschen zuerst“](/marke/prinzipien#_10-echte-menschen-zuerst).

## So zeichnen wir

Neue Zeichnungen sollen zu den vorhandenen passen. Darum gelten für alle dieselben Regeln:

- Wir sehen meistens von oben auf einen Tisch oder auf Menschen, die etwas tun.
- Zeigt eine Zeichnung Menschen mit Einschränkungen, geht es um das, was sie tun. Eine Einschränkung stellen wir nie zur Schau.
- Genau eine Sache ist gelb, meist die, um die es geht. So fällt sie zuerst auf. Geht es um mehrere Menschen, die gleich wichtig sind, ist etwas Nebensächliches gelb, zum Beispiel ein Ärmel. Eine gelbe Stimmkarte unter weißen sähe aus, als würde sie mehr zählen.
- Auf hellem Grund bekommt die gelbe Sache eine dunkle Linie. Gelb hebt sich von Weiß kaum ab.
- Alles andere ist blau, grau, weiß oder fast schwarz, in den Stufen unserer [Farben](/marke/farben) und ohne Verläufe.
- Der Hintergrund hat meistens nur eine Farbe.
- Das Licht kommt von links oben. Jedes Ding wirft einen scharfen Schatten nach rechts unten. Er ist dunkler als alles, worauf er fällt. Sonst sieht er aus, als würde er leuchten.
- Hände und Gesichter haben Farben aus unserer Palette, keine Hautfarben. So legt eine Zeichnung niemanden auf eine Hautfarbe fest.
- Braucht eine Zeichnung Wörter, dann nur wenige und kurze. Sie stehen in unserer Schrift Inter.
- Anstelle von erfundenem Text stehen einfache Streifen, am Anfang rund und am Ende gerade. Manche Menschen würden sonst versuchen, die erfundenen Wörter zu lesen.
- Keine Zeichnung zeigt das Logo oder seinen Ring. Ein Ring sähe aus wie ein verändertes Logo. Erlaubt sind die einfachen Streifen: Sie gehören nicht zu den [Motiven aus dem Logo](/marke/motive).
- Zwischen jeder Sache und dem Rand bleibt sichtbar Platz, oder die Sache ragt deutlich über den Rand hinaus. Was den Rand fast berührt, sieht nach einem Versehen aus.

## Neue Bilder für die Sammlung

Der Verein sammelt alle Bilder, die gut gelungen sind, auch wenn sie gerade niemand braucht. So musst du nicht jedes Mal neu anfangen, und unsere Bilder passen zueinander.

1. Such zuerst in unserer Sammlung. Fang auf dieser Seite an: Hier stehen die Bilder, die zu vielen Themen passen. Findest du keines, frag nach der ganzen Sammlung: [verein@digitale-barrierefreiheit.org](mailto:verein@digitale-barrierefreiheit.org). Darin liegen auch Bilder zu einzelnen Themen, zum Beispiel zum Notruf.
2. Passt auch dort keines, entsteht ein neues. Schreib uns, was das Bild sagen soll und wo es stehen wird. Dann lassen wir es zeichnen.

Machst du selbst eine Zeichnung oder ein KI-Bild für die Sammlung, gehst du so vor:

1. Zeigt das Bild Menschen mit Einschränkungen, lass es von jemandem prüfen, der selbst mit dieser Einschränkung lebt. Findest du niemanden, vergleiche jedes Hilfsmittel mit echten Fotos. KI-Programme stellen Hilfsmittel nämlich oft falsch dar. Typische Fehler nennt das [Prinzip 10 „Echte Menschen zuerst“](/marke/prinzipien#_10-echte-menschen-zuerst).
2. Gib dem Bild einen Titel und einen Alternativtext mit höchstens 80&nbsp;Zeichen, und schreib dazu, wofür es passt.
3. Schreib auf, wann und mit welchem Werkzeug das Bild entstanden ist und wer es geprüft hat.
4. Zeig das Bild dem Verein. Ist es gut gelungen, kommt es in die Sammlung. Ist es sehr gut gelungen und passt es zu vielen Themen, kommt es auch auf diese Seite.

Arbeitest du selbst am Design-System mit? Unsere Zeichnungen entstehen aus Programmcode. Er liegt im Repository unter `scripts/pictures`.

## Wer die Bilder verwenden darf

Alle dürfen die Bilder auf dieser Seite verwenden, auch außerhalb des Vereins. An die Regeln auf dieser Seite musst du dich nur halten, wenn du für den Verein gestaltest. Was für alle gilt, steht auf der Seite Lizenzen unter [Texte und Bilder](/lizenzen#texte-und-bilder).

Die Zeichnungen auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) gemacht.
