---
title: LaTeX-Vorlage
description: Dokumente und Vorträge mit LaTeX im Design des Vereins – was die Vorlage kann, was du brauchst und wo du sie herunterlädst.
outline: [2, 3]
---

# LaTeX-Vorlage

<p class="lead">Mit unserer Vorlage für LaTeX schreibst du Berichte, Satzungen und Vorträge im Design des Vereins. Daraus werden PDF-Dateien, die auch ein Screenreader vorlesen kann.</p>

LaTeX (gesprochen „Latech“) ist ein Programm, das aus einer Textdatei ein PDF macht. In der Datei stehen dein Text und dazwischen Befehle. Ein Befehl sagt zum Beispiel: Das ist eine Überschrift. Um Schrift, Farben und Abstände kümmert sich die Vorlage.

Diese Seite gibt dir einen Überblick. Das Handbuch zur Vorlage erklärt jeden Schritt. Vorwissen über LaTeX brauchst du nicht.

## Wann du LaTeX nimmst

Normalerweise entstehen Dokumente bei uns in Word und Folien in PowerPoint (Entscheidung D&#8209;011). LaTeX ist ein zweiter Weg für alle, die gern damit arbeiten (Entscheidung D&#8209;096). Es hilft dir vor allem in diesen Fällen:

- Du schreibst einen langen Text mit vielen Kapiteln, Verweisen oder Fußnoten, zum Beispiel einen Ratgeber.
- Du zeigst Formeln oder Programmcode.
- Du schreibst jedes Jahr einen Bericht, und er soll immer gleich aussehen.

## Was die Vorlage kann

Die Vorlage besteht aus zwei Teilen. In LaTeX heißen sie Klassen:

- `dbfdoc` ist für Dokumente, zum Beispiel für Berichte, Ratgeber, Satzungen, Protokolle und Merkblätter. Du wählst aus fünf Titelseiten und fünf Kapitelanfängen (Vorschlag D&#8209;096). Aus demselben Text machst du auch eine Ausgabe in großer Schrift oder eine Datei für die Druckerei.
- `dbftalk` ist für Folien. Damit baust du alle zehn [Layouts für Präsentationen](/digital/praesentationen#alle-layouts-auf-einen-blick) (Vorschlag D&#8209;091), hell oder dunkel. Statt des Rings kannst du auch die [Variante „Zeile für Zeile“](/digital/praesentationen#variante-zeile-fur-zeile) nehmen (Entscheidung D&#8209;091).

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-long-titles"><div class="demo-column"><p class="example-side-title">Kapitelanfang mit Bild</p><img class="slide-picture" src="/latex/chapter.png" alt="Oben ein Bild so breit wie die Seite, darunter Nummer, Titel und Einleitung" width="720" height="1019"></div><div class="demo-column"><p class="example-side-title">Seite mit Zahlen</p><img class="slide-picture" src="/latex/page.png" alt="Oben eine Tabelle, darunter zwei große Kennzahlen und eine Formel" width="720" height="1019"></div></div></div><figcaption class="example-caption">Zwei Seiten aus dem Musterdokument, hier in der Schrift Facit. Es zeigt, was die Vorlage kann.</figcaption></figure>

Beide Klassen erzeugen PDF-Dateien nach PDF/UA, der internationalen Norm für barrierefreie PDFs. Ein Screenreader erkennt darin Überschriften, Listen, Tabellen und Bilder. Fehlt einem Bild der Alternativtext, meldet die Vorlage einen Fehler. Ein Alternativtext ersetzt das Bild für Menschen, die es nicht sehen. Ob er stimmt, kann aber nur ein Mensch beurteilen.

Die Vorlage ist neu, und manches steht noch aus:

- Menschen, die einen Screenreader nutzen, haben noch keine Datei getestet. Wir haben das Handbuch und die Muster bisher nur mit dem Programm veraPDF geprüft.
- Eine Druckerei hat noch keine Datei geprüft, und unsere Druckfarben sind vorläufig. Lass dir deshalb vor dem Druck einen Probedruck machen (Entscheidung D&#8209;050).
- Wie unsere Dokumente auf Dauer aussehen, hat der Verein noch nicht entschieden (Vorschlag D&#8209;096).

## Herunterladen und anfangen

Die Vorlage kostet nichts. Sie liegt auf GitHub, einer Website für Programme und ihren Code. So fängst du an:

1. Lade die [LaTeX-Vorlage mit Mustern und Handbuch <span class="file-link-details">(ZIP, 3,7&#8239;MB)</span>](https://github.com/digitale-barrierefreiheit/tex/releases/latest/download/dbf-latex.zip){.file-link} herunter und pack sie aus.
2. Installier LaTeX. Es gehört zur Sammlung TeX&nbsp;Live, auf dem Mac heißt sie MacTeX. Nimm die vollständige Fassung von 2026 oder neuer und bring sie auf den neuesten Stand. Sie ist kostenlos und rund 7&#8239;GB groß. Wie du sie installierst, steht in Kapitel&nbsp;1 des Handbuchs.
3. Kopier den Ordner `starter`. Darin liegen ein kleiner Bericht und ein kleiner Vortrag. Die Kopie bleibt neben dem Ordner `dbf` liegen, sonst findet LaTeX die Vorlage nicht.
4. Ersetz in der Kopie den Text durch deinen eigenen. In welchem Programm du schreibst und wie aus deiner Datei ein PDF wird, steht in Kapitel&nbsp;1 und&nbsp;2 des Handbuchs.

Dokumente erscheinen in der Schrift Facit, wenn du sie hast. Wir dürfen sie nicht weitergeben, deshalb gehört sie nicht zur Vorlage (Entscheidung D&#8209;058). Ohne Facit nimmt die Vorlage die Schrift Inter, auch für den Druck (Entscheidung D&#8209;025). Wird dein Dokument nicht gedruckt, stell die Schrift auf Inter um (Entscheidung D&#8209;002). Wie das geht, steht in Kapitel&nbsp;3 des Handbuchs.

Handbuch und Muster gibt es auch einzeln:

- [Handbuch zur LaTeX-Vorlage <span class="file-link-details">(PDF, 836&#8239;KB)</span>](https://github.com/digitale-barrierefreiheit/tex/releases/latest/download/handbuch.pdf){.file-link}
- [Englisches Handbuch zur LaTeX-Vorlage <span class="file-link-details">(PDF, 823&#8239;KB)</span>](https://github.com/digitale-barrierefreiheit/tex/releases/latest/download/manual.pdf){.file-link hreflang=en}
- [Musterdokument zur LaTeX-Vorlage <span class="file-link-details">(PDF, 430&#8239;KB)</span>](https://github.com/digitale-barrierefreiheit/tex/releases/latest/download/musterdokument.pdf){.file-link}
- [Mustervortrag zur LaTeX-Vorlage <span class="file-link-details">(PDF, 80&#8239;KB)</span>](https://github.com/digitale-barrierefreiheit/tex/releases/latest/download/mustervortrag.pdf){.file-link}

Für die Vorlage gelten dieselben [Lizenzen](/lizenzen) wie für unser Design-System. Den Code darfst du also verwenden, verändern und weitergeben. Das Logo, der Name und die Motive aus dem Logo bleiben dem Verein vorbehalten. Auch mit der Vorlage gilt: [Im Namen des Vereins spricht nur der Verein](/lizenzen#im-namen-des-vereins) (Entscheidung D&#8209;097).

## Was bei Vorträgen anders ist

LaTeX erzeugt ein PDF und keine PowerPoint-Datei. Für deinen Vortrag heißt das:

- Ein PDF-Programm zeigt keine Untertitel. Schreibt niemand mit, was du sagst, brauchst du für die Untertitel ein weiteres Programm (Vorschlag D&#8209;096).
- Ein PDF enthält keine Notizen, die nur du siehst. Schreib deine Notizen in ein eigenes Dokument (Vorschlag D&#8209;096).
- Im Videogespräch teilst du deinen Bildschirm. Für einen Screenreader ist das nur ein Bild. Wer einen Screenreader nutzt, braucht deshalb das PDF auf dem eigenen Gerät.
- Schrift und Farben lassen sich in einem PDF kaum ändern. Manche Menschen brauchen deshalb zusätzlich einen Text, den sie anpassen können (Vorschlag D&#8209;096), zum Beispiel ein Word-Dokument.

Alle bekommen PDF und Text spätestens am Tag vor dem Vortrag, auch wenn du in einem Raum sprichst (Vorschlag D&#8209;096). Wer dolmetscht oder mitschreibt, bekommt beides mindestens drei Tage vorher (Vorschlag D&#8209;091). Gib beides auch nach dem Vortrag weiter (Vorschlag D&#8209;096).

Was auf eine Folie gehört, steht unter [Präsentationen](/digital/praesentationen). Wie du den Vortrag vorbereitest und hältst, steht unter [Vorträge](/digital/vortraege).

## Fehler melden

Klappt etwas nicht, schreib uns an [verein@digitale-barrierefreiheit.org](mailto:verein@digitale-barrierefreiheit.org).

Den Code, alle Fassungen und die gemeldeten Fehler findest du auf GitHub: [LaTeX-Vorlage auf GitHub (englisch)](https://github.com/digitale-barrierefreiheit/tex){hreflang=en}.
