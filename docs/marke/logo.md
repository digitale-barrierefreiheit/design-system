---
title: Logo
description: Was das Logo von Digitale Barrierefreiheit e.V. zeigt, welche Dateien es gibt und wie du es richtig einsetzt – am Bildschirm und auf Papier.
---

# Logo

<p class="lead">Unser Logo ist ein Ring, der zur Sprechblase wird. Darin steht ein Mensch mit der gelben Armbinde, die viele als Zeichen blinder Menschen kennen. Diese Seite zeigt dir die Dateien und die Regeln, mit denen das Logo überall gleich gut erkennbar bleibt.</p>

## Was das Logo zeigt

Das Logo besteht aus der Bildmarke und dem Namen des Vereins. Die Bildmarke setzt sich aus fünf Teilen zusammen:

1. Ein segmentierter Doppelring. Der äußere Ring hat neun Segmente, der innere sechs. Oben rechts ist der äußere Ring offen.
2. Ein blauer Fuß unten links. Die zwei blauen Segmente des äußeren Rings laufen in einen senkrechten Strich aus. Dadurch wird der Ring zur Sprechblase. Das ist die Kernaussage des Logos: Wir geben digitaler Inklusion eine Stimme.
3. Ein Mensch in der Mitte. Er trägt eine gelbe Armbinde mit drei schwarzen Punkten. Sie ist in Deutschland ein Verkehrsschutzzeichen: Menschen mit einer körperlichen Behinderung dürfen sich mit ihr im Straßenverkehr kenntlich machen. Bekannt ist sie vor allem als Zeichen blinder und sehbehinderter Menschen.
4. Punkte und abgerundete Streifen oben rechts. Sie treten durch die Öffnung des Rings nach außen. Sie erinnern an eine Liste mit Aufzählungspunkten oder an die Punkte der Brailleschrift.
5. Ein Weg von Blau nach Gelb. Blau sitzt unten links am Fuß, Gelb rechts am Ring und in den Streifen. Dazwischen trägt Grau die Form.

Die Farben sind Blau `#1d71b8`, Gelb `#fcea10`, Anthrazit `#2f3033` für die drei Punkte der Armbinde und ein Grau für Ring, Mensch und Namen. In der hellen Fassung ist das Grau dunkel (`#4a4a49`), in der dunklen Fassung hell (`#e3e3e3`). Sonst sind beide Fassungen gleich.

Der Name „Digitale Barrierefreiheit e.V.“ steht in zwei Zeilen rechts neben der Bildmarke. Er ist in Pfade umgewandelt. Du brauchst also keine Schrift, um das Logo anzuzeigen oder zu drucken.

## Die Dateien

Es gibt vier Originaldateien im Format SVG. SVG ist ein Vektorformat: Du kannst es beliebig vergrößern, ohne dass es unscharf wird.

- [Logo mit Namen für helle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span>](/brand/logo/logo-wordmark_light.svg){.file-link}
- [Logo mit Namen für dunkle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span>](/brand/logo/logo-wordmark_dark.svg){.file-link}
- [Bildmarke für helle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span>](/brand/logo/logo_light.svg){.file-link}
- [Bildmarke für dunkle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span>](/brand/logo/logo_dark.svg){.file-link}

Nimm das Logo mit Namen, wenn der Name des Vereins nicht ohnehin danebensteht. Das ist der Normalfall: Briefbogen, Website, Plakat, Folie. Die Bildmarke allein passt dort, wo nur ein Quadrat Platz hat und der Name in der Nähe steht, etwa als Profilbild neben dem Kontonamen.

Die Bezeichnungen „hell“ und „dunkel“ beziehen sich auf die Fläche, nicht auf das Logo. Die helle Fassung gehört auf helle Flächen.

Für besondere Fälle gibt es weitere Fassungen: einfarbig, mit dem Namen unter der Bildmarke, als App-Symbol, als Profilbild und als Favicon. Dazu kommen neue Vorschläge. Alle stehen unter [Varianten](#varianten).

### Auf hellen Flächen

<figure class="example"><div class="example-stage"><div class="stack"><picture><source srcset="/brand/logo/logo-wordmark_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo-wordmark_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture><picture><source srcset="/brand/logo/logo_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="120" height="120"></picture></div></div><div class="band band-calm"><div class="section page-content stack"><picture><source srcset="/brand/logo/logo-wordmark_white.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo-wordmark_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture></div></div><figcaption class="example-caption">Oben Logo mit Namen und Bildmarke auf der Grundfläche der Seite, unten das Logo mit Namen auf dem ruhigen Band (<code>.band-calm</code>).</figcaption></figure>

```html
<picture>
  <source srcset="/brand/logo/logo-wordmark_dark.svg"
          media="screen and (prefers-color-scheme: dark)">
  <img src="/brand/logo/logo-wordmark_light.svg"
       alt="Logo des Vereins Digitale Barrierefreiheit e.V."
       width="320" height="72">
</picture>
```

Im hellen Modus ist die Grundfläche weiß und das ruhige Band hellblau. Im dunklen Modus zeigt das Beispiel oben die dunkle Fassung auf Fast-Schwarz. Unten steht das Logo dann in Weiß, denn das ruhige Band wird im dunklen Modus Neutral 900. So soll es auch eine Website machen. Auf Papier sind beide Flächen weiß.

Die Bedingung `screen and …` sorgt dafür, dass beim Drucken immer die helle Fassung kommt. Steht das Logo auf dem ruhigen Band, nimmst du für den dunklen Modus `logo-wordmark_white.svg` statt der dunklen Fassung.

### Auf dunklen Flächen

Die dunkle Fassung gehört auf Fast-Schwarz `#18191b`, den Hintergrund des dunklen Modus. Auf farbigen dunklen Flächen wie Marineblau steht das Logo in Weiß. Warum, steht unter [Welche Fassung auf welche Fläche](#welche-fassung-auf-welche-flache).

<figure class="example"><div class="example-stage example-stage-dark-mode"><div class="stack"><picture><source srcset="/brand/logo/logo-wordmark_light.svg" media="print"><img src="/brand/logo/logo-wordmark_dark.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture><picture><source srcset="/brand/logo/logo_light.svg" media="print"><img src="/brand/logo/logo_dark.svg" alt="Bildmarke des Vereins Digitale Barrierefreiheit e.V." width="120" height="120"></picture></div></div><figcaption class="example-caption">Logo mit Namen und Bildmarke, dunkle Fassung auf Fast-Schwarz, dem Hintergrund des dunklen Modus. Hier erreicht auch der blaue Fuß 3,44&#8239;:&#8239;1.<span class="example-on-paper"> Auf Papier zeigt das Beispiel die helle Fassung auf Weiß.</span></figcaption></figure>

<figure class="example"><div class="example-stage"><div class="band band-emphasis band-without-ring"><div class="section page-content stack"><picture><source srcset="/brand/logo/logo-wordmark_light.svg" media="print"><img src="/brand/logo/logo-wordmark_white.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture><picture><source srcset="/brand/logo/logo_light.svg" media="print"><img src="/brand/logo/logo_white.svg" alt="Bildmarke des Vereins Digitale Barrierefreiheit e.V." width="120" height="120"></picture></div></div></div><figcaption class="example-caption">Logo mit Namen und Bildmarke in Weiß auf dem betonten Band ohne den Bogen des Rings. Alle Teile erreichen dort mindestens 10,8&#8239;:&#8239;1.<span class="example-on-paper"> Auf Papier zeigt das Beispiel die helle Fassung auf Weiß.</span></figcaption></figure>

```html
<picture>
  <source srcset="/brand/logo/logo-wordmark_light.svg" media="print">
  <img src="/brand/logo/logo-wordmark_white.svg"
       alt="Logo des Vereins Digitale Barrierefreiheit e.V."
       width="320" height="72">
</picture>
```

Diese Beispiele zeigen Flächen, die am Bildschirm in jedem Modus dunkel sind. Auf Papier werden sie weiß, deshalb kommt dann die helle Fassung.

Auf dem betonten Band steht das Logo ohne den Bogen des Rings (`.band-emphasis.band-without-ring`). Das Logo bringt seinen eigenen Ring mit; ein zweiter Ring in derselben Ansicht würde mit ihm konkurrieren.

## Welche Fassung auf welche Fläche

Jede farbige Fassung des Logos hat vier Farben. Keine Fläche lässt alle vier gleich gut hervortreten. Auf hellen Flächen verschwindet das Gelb, auf dunklen wird das Blau schwach. Die Tabelle zeigt den Kontrast von Grau, Blau und Gelb des Logos zur Fläche. Auf hellen Flächen gilt das dunkle Grau der hellen Fassung, auf dunklen das helle Grau der dunklen Fassung. Die letzte Spalte zeigt das Logo in Weiß. In Klammern steht die passende Fassung. Die Werte folgen der Tabelle aller Farbpaare (Kontrastmatrix) aus unserer Farbforschung.

| Fläche (Fassung) | Grau | Blau | Gelb | Logo in Weiß |
| --- | ---: | ---: | ---: | ---: |
| Weiß `#ffffff` (hell) | 8,87&#8239;:&#8239;1 | 5,11&#8239;:&#8239;1 | 1,24&#8239;:&#8239;1 | entfällt |
| Hellblau `#e8f3fc` (hell) | 7,88&#8239;:&#8239;1 | 4,54&#8239;:&#8239;1 | 1,10&#8239;:&#8239;1 | entfällt |
| Gelb `#fcea10` (keine) | 7,15&#8239;:&#8239;1 | 4,12&#8239;:&#8239;1 | 1,00&#8239;:&#8239;1 | entfällt |
| Fast-Schwarz `#18191b` (dunkel) | 13,71&#8239;:&#8239;1 | 3,44&#8239;:&#8239;1 | 14,17&#8239;:&#8239;1 | 17,59&#8239;:&#8239;1 |
| Neutral 900 `#292b2e` (weiß) | 11,06&#8239;:&#8239;1 | 2,78&#8239;:&#8239;1 | 11,44&#8239;:&#8239;1 | 14,20&#8239;:&#8239;1 |
| Anthrazit `#2f3033` (weiß) | 10,28&#8239;:&#8239;1 | 2,58&#8239;:&#8239;1 | 10,63&#8239;:&#8239;1 | 13,20&#8239;:&#8239;1 |
| Marineblau `#0d3f6b` (weiß) | 8,43&#8239;:&#8239;1 | 2,12&#8239;:&#8239;1 | 8,72&#8239;:&#8239;1 | 10,82&#8239;:&#8239;1 |
| Blau 900 `#0a2c4b` (weiß) | 11,10&#8239;:&#8239;1 | 2,78&#8239;:&#8239;1 | 11,47&#8239;:&#8239;1 | 14,24&#8239;:&#8239;1 |

{.table-matrix}

Daraus folgen diese Regeln:

- Die helle Fassung gehört auf Weiß und Hellblau. Das Grau trägt dort fast die ganze Form mit mehr als 7&#8239;:&#8239;1. Das Gelb ist auf Weiß kaum zu sehen: Das gelbe Segment und die zwei gelben Streifen gehen fast verloren. Das Logo bleibt trotzdem erkennbar, denn Ring, Fuß und Mensch tragen es.
- Die dunkle Fassung gehört auf Fast-Schwarz `#18191b`, den Hintergrund des dunklen Modus. Dort erreicht auch der blaue Fuß 3,44&#8239;:&#8239;1.
- Auf allen anderen dunklen Flächen steht das Logo in Weiß: auf Neutral 900, dem ruhigen Band und den Meldungen im dunklen Modus, auf Anthrazit, Marineblau und Blau 900. Die dunkle Fassung bliebe dort zwar erkennbar, aber ihr blauer Fuß fiele unter 3&#8239;:&#8239;1. Ausgerechnet der Fuß, der den Ring zur Sprechblase macht, wäre kaum zu sehen. Ein größeres Logo ändert daran nichts.
- Auf Gelb gehört kein Logo. Armbinde, Streifen und das gelbe Segment verschwinden vollständig.

### Woher die Grenze von 3&#8239;:&#8239;1 kommt

Eine Studie zum Kontrast von Logos haben wir nicht gefunden. Die beste Grundlage ist, was für Grafiken gilt:

- WCAG&nbsp;2.2 verlangt mindestens 3&#8239;:&#8239;1 für die Teile einer Grafik, die man zum Verstehen braucht (Erfolgskriterium 1.4.11). Diesen Wert empfehlen Normen für Menschen ohne Seheinschränkung.
- Menschen mit leichter Seheinschränkung brauchen etwa anderthalbmal so viel Kontrast. Deshalb verlangt WCAG für Text 4,5&#8239;:&#8239;1. Für unser Logo heißt das: 3&#8239;:&#8239;1 ist die Untergrenze, mehr ist besser.
- Größe ersetzt keinen Kontrast. Über einer gewissen Größe sinkt der nötige Kontrast nicht weiter (Pelli und Bex 2013). Und eine Lupe hilft nicht, wenn der Kontrast zu knapp ist (Mohammed und Dickinson 2000). Außerdem ist der Fuß schmal: Im Logo mit Namen, 320&#8239;px breit, ist er nicht einmal 3&#8239;px breit.

WCAG nimmt Logos von den Kontrastregeln aus. Der Grund: Wer eine Website baut, muss sich meist an die Vorgaben einer Marke halten. Zugleich ermuntert WCAG dazu, eine Fassung mit genug Kontrast zu nehmen, wenn die Marke Varianten erlaubt. Wer selbst einen schwachen Kontrast wählt, ist nicht ausgenommen. Unsere Marke schreibt ihre Regeln selbst. Darum gelten für unser Logo dieselben Grenzen wie für jede andere Grafik.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Für farbige dunkle Flächen gibt es außerdem eine farbige Fassung mit aufgehelltem Blau (siehe <a href="#fur-farbige-dunkle-flachen">Für farbige dunkle Flächen</a>). Sie ändert eine Farbe des Logos. Darüber entscheidet der Verein (Entscheidung D&#8209;042).</p>

### Auf Fotos

Setze das Logo nur dann auf ein Foto, wenn es dort eine ruhige, gleichmäßig helle oder dunkle Stelle gibt. Diese Stelle muss mindestens so groß sein wie das Logo mit Schutzzone. Ein unruhiger Hintergrund zerreißt die Segmente des Rings. Auf eine helle Stelle kommt die helle Fassung, auf eine dunkle das Logo in Weiß. Gibt es keine ruhige Stelle, steht das Logo neben dem Foto auf einer Fläche.

## Schutzzone

Um das Logo herum bleibt eine Fläche frei. Dort steht kein Text, kein Bild, keine Linie und kein Rand der Seite.

Die Schutzzone ist auf allen Seiten so breit wie ¼ der Breite der Bildmarke. Ist die Bildmarke 40&#8239;mm breit, bleiben rundherum 10&#8239;mm frei. Gemessen wird vom sichtbaren Rand des Logos, nicht vom Rand der Datei. Die Dateien mit Namen haben schon einen schmalen Rand eingebaut. Er ist kleiner als die Schutzzone.

Wo es sehr eng ist, etwa in einer App-Leiste, reicht als Untergrenze die Höhe des Kopfes der Person im Logo. Das ist etwa 1⁄7 der Breite der Bildmarke.

Freiraum lässt das Logo als eigenes Zeichen wirken. Ohne ihn verschmilzt der offene Ring mit Text oder Bildern in der Nähe.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Der Verein entscheidet, ob ¼ der Breite als Regel genügt oder ob die Kopfhöhe das Maß sein soll (Entscheidung D&#8209;049).</p>

## Mindestgröße

| Fassung | Breite am Bildschirm | Breite im Druck |
| --- | ---: | ---: |
| Bildmarke allein | 24&#8239;px | 10&#8239;mm |
| Logo mit Namen | 120&#8239;px | 35&#8239;mm |

{.table-matrix}

Bei 120&#8239;px Breite sind die Großbuchstaben des Namens nur 8&#8239;px hoch. Das ist für ein Logo gerade noch vertretbar, aber kein Lesetext. Wo Platz ist, nimm 200&#8239;px oder mehr, wie im Kopf dieses Handbuchs. Steht der Name ohnehin als Text daneben, reicht die Bildmarke.

Bei 24&#8239;px sind die drei Punkte der Armbinde nicht mehr zu sehen. Für Favicon und App-Symbol gibt es deshalb eigene Fassungen (siehe [Varianten](#varianten)).

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die Mindestgrößen werden mit dem Verein abgestimmt und an Ausdrucken geprüft (Entscheidung D&#8209;049).</p>

## Was du nie mit dem Logo machst

Das Logo funktioniert nur, wenn es überall gleich aussieht. Jede Änderung macht es schwerer erkennbar und wirkt nachlässig. Deshalb gilt:

- Verändere keine Farbe. Nimm nur die Fassungen von dieser Seite.
- Verzerre es nicht. Ändere Breite und Höhe nur gemeinsam.
- Drehe oder spiegle es nicht. Die Sprechblase steht auf ihrem Fuß unten links.
- Füge keine Effekte hinzu: keine Schatten, kein Leuchten, keine Kontur, keinen Verlauf, keine Unschärfe. Für große Auftritte schlagen wir fertige Fassungen mit Effekten vor (siehe [Mit Effekten](#mit-effekten)).
- Zeichne es nicht nach und setze den Namen nicht in einer anderen Schrift neu.
- Schneide es nicht an. Ring, Fuß, Mensch und Streifen bleiben vollständig.
- Stelle es nicht in einen Rahmen, Kreis oder Kasten, den es nicht braucht.
- Baue keine Teile um und füge nichts hinzu.

Einzelne Formen aus dem Logo darfst du trotzdem verwenden – als Motive mit eigenen Regeln. Mehr dazu unter [Motive aus dem Logo](/marke/motive).

## Varianten

Neben den vier Originaldateien gibt es Fassungen für Fälle, in denen das farbige Logo nicht passt. Alle sind aus den Originalpfaden abgeleitet. Wir haben nichts neu gezeichnet. Wir haben nur Teile weggelassen, Lücken ausgespart, Farben geändert, Effekte hinzugefügt oder Bildmarke und Namen neu angeordnet (Entscheidung D&#8209;007).

- Bei der ersten Abnahme hat der Verein diese Fassungen freigegeben: die einfarbigen in Schwarz und Weiß, [das hohe Format](#logo-mit-namen-darunter), die App-Symbole, die Profilbilder und das Favicon (Entscheidung D&#8209;041). Ihre Dateien liegen im Ordner `/brand/logo/`.
- Noch Vorschläge sind die Fassungen in Blau, mit aufgehelltem Blau und mit Effekten. Der Verein hat sie sich bei der ersten Abnahme gewünscht. Sie liegen im Ordner `/brand/logo/proposals/`. Bis der Verein sie freigibt, nimmst du sie nicht.

### Einfarbig schwarz und weiß

Manchmal steht nur eine Farbe zur Verfügung: beim Fax, beim Stempel, bei einer Prägung, einer Gravur oder im Schwarz-Weiß-Druck. Auf Fotos und auf farbigen dunklen Flächen sind die Farben des Logos oft zu schwach. Dafür gibt es das Logo ganz in Schwarz und ganz in Weiß.

Die schwierigste Stelle ist die Armbinde. Im farbigen Logo ist sie gelb mit drei dunklen Punkten. In einer Farbe würde sie mit dem Körper verschmelzen, und die Punkte wären weg. Deshalb trennt eine schmale Lücke die Armbinde vom Körper, und die drei Punkte sind aus der Binde ausgespart. Die Lücke ist etwas schmaler als die Lücken zwischen den Segmenten des Rings, damit der Körper seine Form behält. So bleibt die Armbinde mit ihren drei Punkten erkennbar, ganz ohne zweite Farbe.

<figure class="example"><div class="example-stage"><div class="stack"><picture><source srcset="/brand/logo/logo-wordmark_white.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo-wordmark_black.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., einfarbig" width="320" height="72"></picture><picture><source srcset="/brand/logo/logo_white.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo_black.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., einfarbig" width="160" height="160"></picture></div></div><figcaption class="example-caption">Logo mit Namen und Bildmarke in Schwarz auf Weiß. Im dunklen Modus zeigt das Beispiel die weiße Fassung, denn Schwarz würde dort verschwinden.</figcaption></figure>

- [Logo mit Namen in Schwarz <span class="file-link-details">(SVG, 16&#8239;KB)</span>](/brand/logo/logo-wordmark_black.svg){.file-link}
- [Bildmarke in Schwarz <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/logo_black.svg){.file-link}
- [Logo mit Namen in Weiß <span class="file-link-details">(SVG, 16&#8239;KB)</span>](/brand/logo/logo-wordmark_white.svg){.file-link}
- [Bildmarke in Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/logo_white.svg){.file-link}

Nimm die einfarbige Fassung nur, wenn die farbige nicht geht. Wo du in Farbe drucken kannst, bleibt das farbige Logo die erste Wahl. Die weiße Fassung gehört auf Fotos mit einer ruhigen, dunklen Stelle und auf farbige dunkle Flächen wie Marineblau (siehe [Auf dunklen Flächen](#auf-dunklen-flachen)). Die schwarze Fassung gehört auf helle Flächen in einfarbigen Verfahren.

Ein Hinweis für Druckereien: Die Lücke und die Punkte sind als Maske angelegt. Für Stempel und Gravuren braucht die Druckerei vielleicht eine Fassung, in der alles in echte Flächen umgewandelt ist. Das geht in gängigen Grafikprogrammen mit wenigen Klicks und verändert die Form nicht.

### Logo mit Namen darunter

Das hohe Format stellt den Namen unter die Bildmarke. Es passt auf schmale, hohe Flächen: Roll-up, Hochformat-Plakat, Titelseite eines Berichts, Rückseite eines Flyers. Bildmarke und Name stehen linksbündig. So steht der Fuß der Sprechblase genau über dem „D“ von „Digitale“ – die Sprechblase gibt dem Namen eine Stimme.

Die Bildmarke ist hier doppelt so groß wie im Logo mit Namen daneben. Der Name ist derselbe, nur als Ganzes verschoben.

<figure class="example"><div class="example-stage"><picture><source srcset="/brand/logo/logo-stacked_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo-stacked_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="240" height="174"></picture></div><figcaption class="example-caption">Hohes Format in der hellen Fassung, im dunklen Modus in der dunklen Fassung.</figcaption></figure>

- [Logo mit Namen darunter, helle Fassung <span class="file-link-details">(SVG, 17&#8239;KB)</span>](/brand/logo/logo-stacked_light.svg){.file-link}
- [Logo mit Namen darunter, dunkle Fassung <span class="file-link-details">(SVG, 17&#8239;KB)</span>](/brand/logo/logo-stacked_dark.svg){.file-link}

### App-Symbol

Das App-Symbol ist ein Quadrat mit 1024&#8239;×&#8239;1024&#8239;Pixeln. Es zeigt die farbige Bildmarke auf Weiß oder auf dem dunklen Hintergrund `#18191b`. Die Ecken sind nicht abgerundet. Das macht das Betriebssystem selbst, jedes auf seine Art.

- Android schneidet das Symbol je nach Gerät rund, eckig oder in anderen Formen zu. Sicher sichtbar ist nur ein Kreis in der Mitte, 66 von 108 Einheiten breit. Die ganze Bildmarke liegt in diesem Kreis, auch die Spitze des Fußes. Für Android gibt es zusätzlich den Vordergrund ohne Fläche. Für die Fläche dahinter legt die App eine einfache Farbe fest.
- iOS verlangt eine volle Fläche ohne Transparenz und rundet die Ecken selbst. Die Bildmarke ist hier größer, etwa 68&#8239;% der Breite.

<figure class="example"><div class="example-stage"><div class="split"><img src="/brand/logo/app-icon-ios_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als App-Symbol auf Weiß" width="160" height="160"><img src="/brand/logo/app-icon-ios_dark.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als App-Symbol auf dunklem Grund" width="160" height="160"></div></div><figcaption class="example-caption">App-Symbol für iOS, zuerst auf Weiß, dann auf dunklem Grund. Gezeigt ohne die runden Ecken, die das System später ausschneidet.</figcaption></figure>

- [App-Symbol für iOS auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/app-icon-ios_light.svg){.file-link}
- [App-Symbol für iOS auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/app-icon-ios_dark.svg){.file-link}
- [App-Symbol für Android auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/app-icon-android_light.svg){.file-link}
- [App-Symbol für Android auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/app-icon-android_dark.svg){.file-link}
- [Vordergrund des App-Symbols für Android, ohne Fläche <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/app-icon-android_foreground.svg){.file-link}

Die Fassung auf Weiß ist der Normalfall. Die dunkle Fassung ist für Apps, die überwiegend dunkel sind, und für das dunkle Symbol, das iOS anbietet.

### Profilbild für soziale Medien

Soziale Netzwerke zeigen Profilbilder meist rund. Im Profilbild liegt die ganze Bildmarke in einem Kreis von 82&#8239;% der Breite. So schneidet keine Plattform den Fuß oder die Streifen ab, egal ob sie rund oder eckig zuschneidet. Neben dem Profilbild steht ohnehin der Name des Kontos, deshalb reicht die Bildmarke.

<figure class="example"><div class="example-stage"><div class="split"><img src="/brand/logo/avatar_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als Profilbild auf Weiß" width="160" height="160"><img src="/brand/logo/avatar_dark.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als Profilbild auf dunklem Grund" width="160" height="160"></div></div><figcaption class="example-caption">Profilbild, zuerst auf Weiß, dann auf dunklem Grund. Die Datei ist quadratisch; die Plattform schneidet sie zu.</figcaption></figure>

- [Profilbild auf Weiß <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/avatar_light.svg){.file-link}
- [Profilbild auf dunklem Grund <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/avatar_dark.svg){.file-link}

Lade das Profilbild mindestens 400&#8239;×&#8239;400&#8239;Pixel groß hoch. Wenn die Plattform kein SVG annimmt, wandle es vorher in PNG um.

### Favicon

Das Favicon ist das kleine Bild im Browser-Tab, in Lesezeichen und im Verlauf. Es ist meist nur 16 oder 32&#8239;Pixel groß.

Wir haben die ganze Bildmarke in diesen Größen geprüft. Bei 32&#8239;Pixeln ist sie noch erkennbar, aber unruhig. Bei 16&#8239;Pixeln verschmelzen der innere Ring, die Punkte und die Streifen zu einem grauen Fleck. Nur der blaue Fuß und das Gelb der Armbinde sind noch zu erkennen.

Das Favicon ist deshalb eine vereinfachte Bildmarke. Sie behält den äußeren Ring, den blauen Fuß und den Menschen mit der Armbinde. Der innere Ring, die Punkte und die Streifen fallen weg. Bei 16&#8239;Pixeln bleiben so die Sprechblase und der Mensch mit gelber Binde sichtbar. Ist der Browser dunkel eingestellt, wird das Grau hell.

<figure class="example"><div class="example-stage"><div class="split"><div class="stack"><p>Ganze Bildmarke</p><p><picture><source srcset="/brand/logo/logo_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., 32&#8239;Pixel groß" width="32" height="32"></picture> <picture><source srcset="/brand/logo/logo_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., 16&#8239;Pixel groß" width="16" height="16"></picture></p></div><div class="stack"><p>Favicon</p><p><img src="/brand/logo/favicon.svg" alt="Vereinfachte Bildmarke von Digitale Barrierefreiheit e.V. als Favicon, 32&#8239;Pixel" width="32" height="32"> <img src="/brand/logo/favicon.svg" alt="Vereinfachte Bildmarke von Digitale Barrierefreiheit e.V. als Favicon, 16&#8239;Pixel" width="16" height="16"></p></div></div></div><figcaption class="example-caption">Die ganze Bildmarke und das Favicon in echter Größe, mit 32 und 16&#8239;Pixeln. Auf Bildschirmen mit hoher Auflösung wirken beide schärfer als im Tab.</figcaption></figure>

- [Favicon <span class="file-link-details">(SVG, 3&#8239;KB)</span>](/brand/logo/favicon.svg){.file-link}

Das Favicon ist kein Ersatz für das Logo. Nimm es nur für Browser-Tabs und Lesezeichen.

### Einfarbig blau

Die blaue Fassung ist aufgebaut wie die schwarze: mit der schmalen Lücke um die Armbinde und den ausgesparten Punkten. Sie ist für Drucke in einer einzigen Farbe gedacht, in denen das Blau des Vereins erkennbar bleiben soll: Werbemittel wie Taschen oder Stifte, Stickereien, Briefumschläge. Am Bildschirm brauchst du sie selten, und wenn, dann nur auf Weiß oder Hellblau. Auf dunkle Flächen gehört sie nicht.

<figure class="example"><div class="example-stage example-stage-light-mode"><div class="stack"><img src="/brand/logo/proposals/logo-wordmark_blue.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., einfarbig blau" width="320" height="72"><img src="/brand/logo/proposals/logo-stacked_blue.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., hohes Format, einfarbig blau" width="240" height="174"></div></div><figcaption class="example-caption">Logo mit Namen und hohes Format in Blau auf Weiß. Die Fläche bleibt auch im dunklen Modus weiß, denn die blaue Fassung gehört nur auf helle Flächen.</figcaption></figure>

- [Logo mit Namen in Blau <span class="file-link-details">(SVG, 16&#8239;KB)</span>](/brand/logo/proposals/logo-wordmark_blue.svg){.file-link}
- [Bildmarke in Blau <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/proposals/logo_blue.svg){.file-link}
- [Logo mit Namen darunter in Blau <span class="file-link-details">(SVG, 16&#8239;KB)</span>](/brand/logo/proposals/logo-stacked_blue.svg){.file-link}

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die Dateien verwenden das Blau des Logos, <code>#1d71b8</code>. Es erreicht auf Weiß 5,11&#8239;:&#8239;1 und auf Hellblau 4,54&#8239;:&#8239;1, und für den Druck gibt es schon CMYK- und Pantone-Werte. Die Alternative wäre das dunklere Blau 700, <code>#11558e</code>, mit 7,74&#8239;:&#8239;1 auf Weiß. Es wäre kontrastreicher, aber nicht mehr das Blau des Logos, und es bräuchte eigene Druckfarben (Entscheidung D&#8209;043).</p>

### Für farbige dunkle Flächen

Auf Marineblau wird der blaue Fuß der dunklen Fassung schwach. Diese Fassung hellt deshalb die drei blauen Teile auf: den Fuß und die zwei blauen Segmente des äußeren Rings. Sie nimmt dafür Blau 400, `#60a3e6`, aus unserer Farbpalette. Alles andere bleibt wie in der dunklen Fassung, auch der Weg von Blau nach Gelb.

| Fläche | Blau des Logos | Blau 400 |
| --- | ---: | ---: |
| Fast-Schwarz `#18191b` | 3,44&#8239;:&#8239;1 | 6,60&#8239;:&#8239;1 |
| Neutral 900 `#292b2e` | 2,78&#8239;:&#8239;1 | 5,33&#8239;:&#8239;1 |
| Anthrazit `#2f3033` | 2,58&#8239;:&#8239;1 | 4,95&#8239;:&#8239;1 |
| Marineblau `#0d3f6b` | 2,12&#8239;:&#8239;1 | 4,06&#8239;:&#8239;1 |
| Blau 900 `#0a2c4b` | 2,78&#8239;:&#8239;1 | 5,34&#8239;:&#8239;1 |

{.table-matrix}

<figure class="example"><div class="example-stage"><div class="band band-emphasis band-without-ring"><div class="section page-content stack"><picture><source srcset="/brand/logo/logo-wordmark_light.svg" media="print"><img src="/brand/logo/proposals/logo-wordmark_dark-navy.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture><picture><source srcset="/brand/logo/logo_light.svg" media="print"><img src="/brand/logo/proposals/logo_dark-navy.svg" alt="Bildmarke des Vereins Digitale Barrierefreiheit e.V." width="120" height="120"></picture></div></div></div><figcaption class="example-caption">Logo mit Namen und Bildmarke mit aufgehelltem Blau auf dem betonten Band (Marineblau, im dunklen Modus Blau 900).<span class="example-on-paper"> Auf Papier zeigt das Beispiel die helle Fassung auf Weiß.</span></figcaption></figure>

- [Logo mit Namen, Fassung mit aufgehelltem Blau <span class="file-link-details">(SVG, 17&#8239;KB)</span>](/brand/logo/proposals/logo-wordmark_dark-navy.svg){.file-link}
- [Bildmarke, Fassung mit aufgehelltem Blau <span class="file-link-details">(SVG, 6&#8239;KB)</span>](/brand/logo/proposals/logo_dark-navy.svg){.file-link}

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die Fassung ändert eine Farbe des Logos. Darüber entscheidet der Verein (Entscheidung D&#8209;042). Zu entscheiden ist auch, ob das aufgehellte Blau dann in der dunklen Fassung überall gilt, auch auf Fast-Schwarz. Im Druck bleibt es auf Marineblau beim weißen Logo: Nur Weiß ist dort hell genug.</p>

### Mit Effekten

Der Verein hat sich eine moderne Fassung gewünscht: mit Verläufen, Schatten oder anderen Effekten, aber ohne den Charakter oder die Form des Logos stark zu verändern. Wir schlagen zwei vor. Beide behalten Form und Aufbau des Logos. Jedes Beispiel zeigt die Bildmarke zum Vergleich zuerst ohne Effekt, beide 320&#8239;px breit, wo der Platz reicht.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Der Verein entscheidet, ob es Fassungen mit Effekten geben soll, welche und wofür (Entscheidung D&#8209;044). „Nachhall“ und „Ebenen“ in der dunklen Fassung nehmen das aufgehellte Blau aus dem Abschnitt davor. Sie hängen deshalb auch von Entscheidung D&#8209;042 ab. Offen sind noch zwei Punkte: Die Dateien von „Ebenen“ sind mit gut 120&#8239;KB recht groß, und in Microsoft&nbsp;365 haben wir die Fassungen noch nicht getestet. Wir empfehlen, nur „Nachhall“ anzubieten: Diese Fassung wächst aus der Idee des Logos selbst, der Sprechblase. Weiche Schatten wie bei „Ebenen“ sieht man dagegen überall, und auf Fast-Schwarz verschwinden sie fast.</p>

#### Nachhall

Die Sprechblase – der Fuß und die zwei blauen Segmente – steht in aufgehelltem Blau. Ihr Blau klingt in den Segmenten daneben aus und geht ins Grau über, als hallte die Stimme im Ring nach. Das Gelb behält seine harte Kante. Diese Fassung gibt es für farbige dunkle Flächen wie Marineblau und Blau 900.

<figure class="example example-screen-only"><div class="example-stage"><div class="band band-emphasis band-without-ring"><div class="section page-content"><div class="logo-comparison"><div><img src="/brand/logo/proposals/logo_dark-navy.svg" alt="Bildmarke von Digitale Barrierefreiheit e.V. ohne Effekt, mit aufgehelltem Blau" width="320" height="320"><p>Ohne Effekt</p></div><div><img src="/brand/logo/proposals/logo-effect-echo_dark.svg" alt="Bildmarke des Vereins Digitale Barrierefreiheit e.V. mit dem Effekt „Nachhall“" width="320" height="320"><p>Nachhall</p></div></div></div></div></div><figcaption class="example-caption">Die Bildmarke ohne Effekt und mit „Nachhall“ auf dem betonten Band (Marineblau, im dunklen Modus Blau 900).</figcaption></figure>

#### Ebenen

Das Logo liegt in drei Ebenen übereinander: hinten der äußere Ring mit dem Fuß, in der Mitte der innere Ring mit Punkten und Streifen, vorn der Mensch. Jede Ebene wirft einen weichen Schatten, das Licht kommt von links oben. Diese Fassung gibt es hell und dunkel.

<figure class="example"><div class="example-stage example-stage-light-mode"><div class="logo-comparison"><div><img src="/brand/logo/logo_light.svg" alt="Bildmarke des Vereins Digitale Barrierefreiheit e.V. ohne Effekt" width="320" height="320"><p>Ohne Effekt</p></div><div><img src="/brand/logo/proposals/logo-effect-layers_light.svg" alt="Bildmarke des Vereins Digitale Barrierefreiheit e.V. mit dem Effekt „Ebenen“" width="320" height="320"><p>Ebenen</p></div></div></div><figcaption class="example-caption">Die Bildmarke ohne Effekt und mit „Ebenen“, helle Fassung auf Weiß. Die Fläche bleibt auch im dunklen Modus weiß.</figcaption></figure>

<figure class="example example-screen-only"><div class="example-stage"><div class="band band-emphasis band-without-ring"><div class="section page-content"><div class="logo-comparison"><div><img src="/brand/logo/proposals/logo_dark-navy.svg" alt="Bildmarke von Digitale Barrierefreiheit e.V. ohne Effekt, mit aufgehelltem Blau" width="320" height="320"><p>Ohne Effekt</p></div><div><img src="/brand/logo/proposals/logo-effect-layers_dark.svg" alt="Bildmarke von Digitale Barrierefreiheit e.V., Effekt „Ebenen“, dunkle Fassung" width="320" height="320"><p>Ebenen, dunkle Fassung</p></div></div></div></div></div><figcaption class="example-caption">Die Bildmarke ohne Effekt und mit „Ebenen“, dunkle Fassung auf dem betonten Band (Marineblau, im dunklen Modus Blau 900).</figcaption></figure>

Für die Fassungen mit Effekten gilt:

- Nimm sie nur für große Auftritte: Bühne, Video, Plakat, Beiträge in sozialen Medien und Werbemittel. Im Alltag – Briefe, Berichte, Website, App – steht das Logo ohne Effekte.
- Nimm sie nur groß. Am Bildschirm ist die Bildmarke mindestens 300&#8239;px breit, im Druck mindestens 100&#8239;mm. Kleiner sieht man die Effekte nicht, und das Logo wirkt nur unscharf. Im Logo mit Namen ist die Bildmarke ein Sechstel so breit wie das ganze Logo. Die Fassungen mit Namen passen deshalb nur auf sehr große Flächen, etwa eine Bühnenwand.
- „Nachhall“ und „Ebenen“ in der dunklen Fassung gehören auf farbige dunkle Flächen wie Marineblau und Blau 900. Auf Fast-Schwarz sind die Schatten von „Ebenen“ kaum zu sehen. „Ebenen“ in der hellen Fassung gehört auf helle Flächen.
- Zeige in einer Ansicht nur ein Logo mit Effekt, und daneben keine weiteren Effekte.
- In Videos dürfen sich die Ebenen einzeln bewegen: höchstens fünf Sekunden lang, ohne Blinken, und am Ende steht das Logo still und unverändert. Auf Websites und in Apps bewegt sich nichts, wenn jemand im System „Bewegung reduzieren“ eingestellt hat.
- Verlauf und Schatten gibt es nur in diesen Fassungen des Logos. [Motive](/marke/motive) bleiben flach und zeigen den Weg von Blau nach Gelb in klaren Stufen.

Die Dateien:

- [Bildmarke, Effekt „Nachhall“, dunkle Fassung <span class="file-link-details">(SVG, 7&#8239;KB)</span>](/brand/logo/proposals/logo-effect-echo_dark.svg){.file-link}
- [Logo mit Namen, Effekt „Nachhall“, dunkle Fassung <span class="file-link-details">(SVG, 18&#8239;KB)</span>](/brand/logo/proposals/logo-wordmark-effect-echo_dark.svg){.file-link}
- [Bildmarke, Effekt „Ebenen“, helle Fassung <span class="file-link-details">(SVG, 123&#8239;KB)</span>](/brand/logo/proposals/logo-effect-layers_light.svg){.file-link}
- [Logo mit Namen, Effekt „Ebenen“, helle Fassung <span class="file-link-details">(SVG, 134&#8239;KB)</span>](/brand/logo/proposals/logo-wordmark-effect-layers_light.svg){.file-link}
- [Bildmarke, Effekt „Ebenen“, dunkle Fassung <span class="file-link-details">(SVG, 121&#8239;KB)</span>](/brand/logo/proposals/logo-effect-layers_dark.svg){.file-link}
- [Logo mit Namen, Effekt „Ebenen“, dunkle Fassung <span class="file-link-details">(SVG, 131&#8239;KB)</span>](/brand/logo/proposals/logo-wordmark-effect-layers_dark.svg){.file-link}

### Noch in Vorbereitung

Geplant ist ein Logo, in dem der Name in einer Zeile rechts neben der Bildmarke steht. Dafür müssten wir die zwei Zeilen des Namens auseinandernehmen. Das prüfen wir erst, wenn der Verein dieses breite Format braucht.

## Alternativtext

Wo das Logo als Bild eingebunden ist, bekommt es diesen Alternativtext:

> Logo des Vereins Digitale Barrierefreiheit e.V.

Ist das Logo ein Link, nennt der Alternativtext auch das Ziel. Sonst weiß jemand mit Screenreader nicht, wohin der Link führt:

> Logo des Vereins Digitale Barrierefreiheit e.V. – zur Startseite

Steht der Name des Vereins direkt daneben als Text, und ist das Logo kein Link, ist es schmückend. Dann bekommt es ein leeres `alt=""`, damit der Name nicht zweimal vorgelesen wird.

## Druck

Für den Druck haben wir die Farben des Logos in CMYK nachgebaut. Grundlage ist das Profil ISO Coated v2 (FOGRA39) für gestrichenes Papier. Die Werte treffen die Bildschirmfarben dort mit einem Farbabstand von höchstens ΔE&#8239;2. Das ist mit bloßem Auge kaum zu unterscheiden.

| Farbe | Bildschirm | CMYK (FOGRA39) |
| --- | --- | --- |
| Blau | `#1d71b8` | C88 M50 Y0 K0 |
| Gelb | `#fcea10` | C5 M0 Y100 K0 |
| Anthrazit | `#2f3033` | C60 M50 Y40 K80 |
| Grau (helle Fassung) | `#4a4a49` | K85 |
| Hellgrau (dunkle Fassung) | `#e3e3e3` | K15 |

Auf ungestrichenem Papier lassen sich Blau und Anthrazit nicht genau drucken. Wenn dort das Blau stimmen muss, nimm eine Sonderfarbe. Die nächsten Pantone-Farben sind 2175&#8239;U für ungestrichenes und 2383&#8239;C für gestrichenes Papier.

Auf weißem Papier steht immer die helle Fassung, auf farbigem dunklem Grund das Logo in Weiß. Lass dir vor jedem neuen Papier einen Andruck geben, also einen Probedruck auf dem echten Papier, und prüfe die Farben bei Tageslicht.

Druckfertige Dateien in CMYK gibt es noch nicht. Bis dahin wandelt die Druckerei die SVG-Dateien mit den Werten aus der Tabelle um.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die CMYK-Werte sind rekonstruiert. Sie sollten mit der Originaldatei der Gestalterin oder des Gestalters verglichen werden. Ob der Verein eine Pantone-Sonderfarbe festlegt, ist offen (Entscheidung D&#8209;050).</p>

## Quellen

- Forschungsbericht „<span lang="en">Color, contrast and accessibility</span>“ dieses Design-Systems (2026): Kontrastmatrix (Abschnitt 3.1) und CMYK-Rekonstruktion (Abschnitt 2.10), `research/color-contrast.md`.
- Prüfbericht „<span lang="en">Evidence check for Review 1</span>“ dieses Design-Systems (2026): Das Logo auf Marineblau (Abschnitt 3) und das Verkehrsschutzzeichen (Abschnitt 1), `research/review-1-evidence.md`.
- W3C (2023): [WCAG&nbsp;2.2](https://www.w3.org/TR/WCAG22/), Erfolgskriterien 1.4.3 und 1.4.11.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 1.4.11 [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html){lang=en}, Abschnitt zu Logos.
- Pelli und Bex (2013): [Measuring contrast sensitivity](https://doi.org/10.1016/j.visres.2013.04.015){lang=en}. <span lang="en">Vision Research</span> 90, 10–14.
- Mohammed und Dickinson (2000): [The inter-relationship between magnification, field of view and contrast reserve: the effect on reading performance](https://doi.org/10.1046/j.1475-1313.2000.00580.x){lang=en}. <span lang="en">Ophthalmic and Physiological Optics</span> 20(6), 464–472.
- European Color Initiative: [ICC-Profile ISO Coated v2 und PSO](https://www.eci.org/en/downloads).
- Bundesministerium der Justiz: [Fahrerlaubnis-Verordnung, §&#8239;2 Eingeschränkte Zulassung](https://www.gesetze-im-internet.de/fev_2010/__2.html), Absatz 2 und 3.
