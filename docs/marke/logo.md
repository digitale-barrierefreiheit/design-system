---
title: Logo
description: Was das Logo von Digitale Barrierefreiheit e.V. zeigt, welche Dateien es gibt und wie du es richtig einsetzt – am Bildschirm und auf Papier.
---

# Logo

<p class="lead">Unser Logo ist ein Ring, der zur Sprechblase wird. Darin steht ein Mensch mit der gelben Armbinde blinder Menschen. Diese Seite zeigt dir die Dateien und die Regeln, mit denen das Logo überall gleich gut erkennbar bleibt.</p>

## Was das Logo zeigt

Das Logo besteht aus der Bildmarke und dem Namen des Vereins. Die Bildmarke setzt sich aus fünf Teilen zusammen:

1. Ein segmentierter Doppelring. Der äußere Ring hat neun Segmente, der innere sechs. Oben rechts ist der äußere Ring offen.
2. Ein blauer Fuß unten links. Die zwei blauen Segmente des äußeren Rings laufen in einen senkrechten Strich aus. Dadurch wird der Ring zur Sprechblase. Das ist die Kernaussage des Logos: Wir geben digitaler Inklusion eine Stimme.
3. Ein Mensch in der Mitte. Er trägt eine gelbe Armbinde mit drei schwarzen Punkten. Das ist in Deutschland das Verkehrsschutzzeichen blinder Menschen.
4. Punkte und abgerundete Streifen oben rechts. Sie treten durch die Öffnung des Rings nach außen. Sie erinnern an eine Liste mit Aufzählungspunkten oder an die Punkte der Brailleschrift.
5. Ein Weg von Blau nach Gelb. Blau sitzt unten links am Fuß, Gelb rechts am Ring und in den Streifen. Dazwischen trägt Grau die Form.

Die Farben sind Blau `#1d71b8`, Gelb `#fcea10`, Anthrazit `#2f3033` für die drei Punkte der Armbinde und ein Grau für Ring, Mensch und Namen. In der hellen Fassung ist das Grau dunkel (`#4a4a49`), in der dunklen Fassung hell (`#e3e3e3`). Sonst sind beide Fassungen gleich.

Der Name „Digitale Barrierefreiheit e.V.“ steht in zwei Zeilen rechts neben der Bildmarke. Er ist in Pfade umgewandelt. Du brauchst also keine Schrift, um das Logo anzuzeigen oder zu drucken.

## Die Dateien

Es gibt vier Dateien im Format SVG. SVG ist ein Vektorformat: Du kannst es beliebig vergrößern, ohne dass es unscharf wird.

- Bildmarke mit Namen, helle Fassung für helle Flächen: [logo-wordmark_light.svg](/brand/logo/logo-wordmark_light.svg)
- Bildmarke mit Namen, dunkle Fassung für dunkle Flächen: [logo-wordmark_dark.svg](/brand/logo/logo-wordmark_dark.svg)
- Bildmarke allein, helle Fassung für helle Flächen: [logo_light.svg](/brand/logo/logo_light.svg)
- Bildmarke allein, dunkle Fassung für dunkle Flächen: [logo_dark.svg](/brand/logo/logo_dark.svg)

Nimm das Logo mit Namen, wenn der Name des Vereins nicht ohnehin daneben steht. Das ist der Normalfall: Briefbogen, Website, Plakat, Folie. Die Bildmarke allein passt dort, wo nur ein Quadrat Platz hat und der Name in der Nähe steht, etwa als Profilbild neben dem Kontonamen.

Die Bezeichnungen „hell“ und „dunkel“ beziehen sich auf die Fläche, nicht auf das Logo. Die helle Fassung gehört auf helle Flächen.

### Auf hellen Flächen

<div class="example"><div class="example-stage"><div class="stack"><picture><source srcset="/brand/logo/logo-wordmark_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo-wordmark_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture><picture><source srcset="/brand/logo/logo_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="120" height="120"></picture></div></div><div class="band band-calm"><div class="section page-content stack"><picture><source srcset="/brand/logo/logo-wordmark_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo-wordmark_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture></div></div><p class="example-caption">Oben das Logo mit Namen und die Bildmarke auf Weiß, unten das Logo mit Namen auf dem ruhigen Band (<code>.band-calm</code>, Hellblau). Wenn du dieses Handbuch im dunklen Modus liest, zeigt das Beispiel die dunkle Fassung – so wie es auch eine Website tun soll.</p></div>

```html
<picture>
  <source srcset="/brand/logo/logo-wordmark_dark.svg"
          media="screen and (prefers-color-scheme: dark)">
  <img src="/brand/logo/logo-wordmark_light.svg"
       alt="Logo des Vereins Digitale Barrierefreiheit e.V."
       width="320" height="72">
</picture>
```

Die Bedingung `screen and …` sorgt dafür, dass beim Drucken immer die helle Fassung kommt.

### Auf dunklen Flächen

<div class="example"><div class="example-stage"><div class="band band-emphasis band-without-ring"><div class="section page-content stack"><picture><source srcset="/brand/logo/logo-wordmark_light.svg" media="print"><img src="/brand/logo/logo-wordmark_dark.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="320" height="72"></picture><picture><source srcset="/brand/logo/logo_light.svg" media="print"><img src="/brand/logo/logo_dark.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="120" height="120"></picture></div></div></div><p class="example-caption">Logo mit Namen und Bildmarke in der dunklen Fassung auf dem betonten Band ohne Ring-Bogen (<code>.band-emphasis band-without-ring</code>, Marineblau). Das Logo bringt seinen eigenen Ring mit; ein zweiter Ring in derselben Ansicht würde mit ihm konkurrieren.</p></div>

```html
<picture>
  <source srcset="/brand/logo/logo-wordmark_light.svg" media="print">
  <img src="/brand/logo/logo-wordmark_dark.svg"
       alt="Logo des Vereins Digitale Barrierefreiheit e.V."
       width="320" height="72">
</picture>
```

Auf einer Fläche, die immer dunkel ist, nimmst du die dunkle Fassung. Beim Drucken wird die Fläche weiß, deshalb kommt dann die helle Fassung.

## Welche Fassung auf welche Fläche

Jede Fassung des Logos hat vier Farben, zusammen sind es fünf. Keine Fläche lässt alle vier Farben einer Fassung gleich gut hervortreten. Auf hellen Flächen verschwindet das Gelb, auf dunklen wird das Blau schwach. Die Tabelle zeigt den Kontrast von Grau, Blau und Gelb des Logos zur Fläche. In Klammern steht die passende Fassung. Sie folgt der Kontrastmatrix aus unserer Farbforschung.

| Fläche (Fassung) | Grau | Blau | Gelb |
| --- | --- | --- | --- |
| Weiß `#ffffff` (hell) | 8,87&#8239;:&#8239;1 | 5,11&#8239;:&#8239;1 | 1,24&#8239;:&#8239;1 |
| Hellblau `#e8f3fc` (hell) | 7,88&#8239;:&#8239;1 | 4,54&#8239;:&#8239;1 | 1,10&#8239;:&#8239;1 |
| Gelb `#fcea10` (keine) | 7,15&#8239;:&#8239;1 | 4,12&#8239;:&#8239;1 | 1,00&#8239;:&#8239;1 |
| Fast-Schwarz `#18191b` (dunkel) | 13,71&#8239;:&#8239;1 | 3,44&#8239;:&#8239;1 | 14,17&#8239;:&#8239;1 |
| Anthrazit `#2f3033` (dunkel) | 10,28&#8239;:&#8239;1 | 2,58&#8239;:&#8239;1 | 10,63&#8239;:&#8239;1 |
| Marineblau `#0d3f6b` (dunkel) | 8,43&#8239;:&#8239;1 | 2,12&#8239;:&#8239;1 | 8,72&#8239;:&#8239;1 |

Daraus folgen diese Regeln:

- Die helle Fassung gehört auf Weiß und Hellblau. Das Grau trägt dort die ganze Form mit mehr als 7&#8239;:&#8239;1. Das Gelb ist auf Weiß kaum zu sehen. Darum ist es im Logo nur Schmuck und nie die einzige Spur einer Form.
- Die dunkle Fassung gehört am besten auf Fast-Schwarz `#18191b`, den Hintergrund des dunklen Modus. Dort erreicht auch der blaue Fuß 3,44&#8239;:&#8239;1.
- Auf Marineblau und Anthrazit bleibt das Logo erkennbar, aber der blaue Fuß fällt unter 3&#8239;:&#8239;1. Ausgerechnet die Sprechblase wird dann schwach. Setze das Logo dort groß ein, mindestens 160&#8239;px oder 45&#8239;mm breit mit Namen.
- Auf Gelb gehört kein Logo. Armbinde, Streifen und das gelbe Segment verschwinden vollständig.

WCAG verlangt für Logos keinen Mindestkontrast. Wir wollen trotzdem, dass auch Menschen mit wenig Sehkraft unser Logo erkennen. Deshalb gelten diese Regeln.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die Zuordnung der Flächen und die Mindestbreite auf Marineblau werden bei der Abnahme der ersten Etappe mit dem Verein abgestimmt. Offen ist auch, ob es für Marineblau eine eigene Fassung mit aufgehelltem Blau geben soll. Das wäre eine Änderung am Logo und braucht einen Beschluss.</p>

### Auf Fotos

Setze das Logo nur dann auf ein Foto, wenn es dort eine ruhige, gleichmäßig helle oder dunkle Stelle gibt. Diese Stelle muss so groß sein wie das Logo mit Schutzzone. Ein unruhiger Hintergrund zerreißt die Segmente des Rings. Gibt es keine ruhige Stelle, steht das Logo neben dem Foto auf einer Fläche.

## Schutzzone

Um das Logo herum bleibt eine Fläche frei. Dort steht kein Text, kein Bild, keine Linie und kein Rand der Seite.

Die Schutzzone ist auf allen Seiten so breit wie ¼ der Breite der Bildmarke. Ist die Bildmarke 40&#8239;mm breit, bleiben rundherum 10&#8239;mm frei. Gemessen wird vom sichtbaren Rand des Logos, nicht vom Rand der Datei. Die Dateien mit Namen haben schon einen schmalen Rand eingebaut. Er ist kleiner als die Schutzzone.

Wo es sehr eng ist, etwa in einer App-Leiste, reicht als Untergrenze die Höhe des Kopfes der Person im Logo. Das ist etwa 1⁄7 der Breite der Bildmarke.

Freiraum lässt das Logo als eigenes Zeichen wirken. Ohne ihn verschmilzt der offene Ring mit Text oder Bildern in der Nähe.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Der Verein entscheidet, ob ¼ der Breite als Regel genügt oder ob die Kopfhöhe das Maß sein soll.</p>

## Mindestgröße

| Fassung | Bildschirm | Druck |
| --- | --- | --- |
| Bildmarke allein | 24&#8239;px breit | 10&#8239;mm breit |
| Logo mit Namen | 120&#8239;px breit | 35&#8239;mm breit |

Bei 120&#8239;px Breite sind die Großbuchstaben des Namens nur 8&#8239;px hoch. Das ist für ein Logo gerade noch vertretbar, aber kein Lesetext. Wo Platz ist, nimm 200&#8239;px oder mehr, wie im Kopf dieses Handbuchs. Steht der Name ohnehin als Text daneben, reicht die Bildmarke.

Bei 24&#8239;px sind die drei Punkte der Armbinde nicht mehr zu sehen. Für Favicon und App-Symbol gibt es deshalb eigene Vorschläge (siehe [Varianten](#varianten-vorschlage)).

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die Mindestgrößen werden mit dem Verein abgestimmt und an Ausdrucken geprüft.</p>

## Was du nie mit dem Logo machst

Das Logo funktioniert nur, wenn es überall gleich aussieht. Jede Änderung macht es schwerer erkennbar und wirkt nachlässig. Deshalb gilt:

- Verändere keine Farbe. Nimm nur die helle oder die dunkle Fassung.
- Verzerre es nicht. Ändere Breite und Höhe nur gemeinsam.
- Drehe oder spiegle es nicht. Die Sprechblase steht auf ihrem Fuß unten links.
- Füge keine Effekte hinzu: keine Schatten, kein Leuchten, keine Kontur, keinen Verlauf, keine Unschärfe.
- Zeichne es nicht nach und setze den Namen nicht in einer anderen Schrift neu.
- Schneide es nicht an. Ring, Fuß, Mensch und Streifen bleiben vollständig.
- Stelle es nicht in einen Rahmen, Kreis oder Kasten, den es nicht braucht.
- Baue keine Teile um und füge nichts hinzu.

Einzelne Formen aus dem Logo darfst du trotzdem verwenden – als Motive mit eigenen Regeln. Mehr dazu unter [Motive aus dem Logo](/marke/motive).

## Varianten (Vorschläge)

Neben den vier Originaldateien gibt es Varianten für Fälle, in denen das farbige Logo nicht passt. Alle sind aus den Originalpfaden abgeleitet. Wir haben nichts neu gezeichnet. Wir haben nur Teile weggelassen, die ganze Fassung einheitlich gefärbt oder Bildmarke und Namen neu angeordnet (Entscheidung D&#8209;007). Die Dateien liegen im Ordner `/brand/logo/proposals/`.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Jede Variante in diesem Abschnitt bleibt ein Vorschlag, bis der Verein sie freigibt. Bis dahin nimmst du die vier Originaldateien.</p>

### Einfarbig schwarz und weiß

Manchmal steht nur eine Farbe zur Verfügung: beim Fax, beim Stempel, bei einer Prägung, einer Gravur oder im Schwarz-Weiß-Druck. Auf Fotos und auf farbigen, dunklen Flächen sind die Farben des Logos oft zu schwach. Dafür gibt es das Logo ganz in Schwarz und ganz in Weiß.

Die schwierigste Stelle ist die Armbinde. Im farbigen Logo ist sie gelb mit drei dunklen Punkten. In einer Farbe würde sie mit dem Körper verschmelzen, und die Punkte wären weg. Deshalb trennt eine schmale Lücke die Armbinde vom Körper, und die drei Punkte sind aus der Binde ausgespart. Die Lücke ist etwas schmaler als die Lücken zwischen den Segmenten des Rings, damit der Körper seine Form behält. So bleibt die Armbinde mit ihren drei Punkten erkennbar, ganz ohne zweite Farbe.

<div class="example"><div class="example-stage"><div class="stack"><picture><source srcset="/brand/logo/proposals/logo-wordmark_white.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/proposals/logo-wordmark_black.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., einfarbig" width="320" height="72"></picture><picture><source srcset="/brand/logo/proposals/logo_white.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/proposals/logo_black.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., einfarbig" width="160" height="160"></picture></div></div><p class="example-caption">Logo mit Namen und Bildmarke in Schwarz auf Weiß. Im dunklen Modus zeigt das Beispiel die weiße Fassung, weil Schwarz auf der dunklen Fläche verschwinden würde.</p></div>

<div class="example"><div class="example-stage"><div class="band band-emphasis band-without-ring"><div class="section page-content stack"><picture><source srcset="/brand/logo/proposals/logo-wordmark_black.svg" media="print"><img src="/brand/logo/proposals/logo-wordmark_white.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., einfarbig weiß" width="320" height="72"></picture><picture><source srcset="/brand/logo/proposals/logo_black.svg" media="print"><img src="/brand/logo/proposals/logo_white.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., einfarbig weiß" width="160" height="160"></picture></div></div></div><p class="example-caption">Logo mit Namen und Bildmarke in Weiß auf dem betonten Band (Marineblau). Auf Marineblau bleibt die weiße Fassung kräftiger als die dunkle Fassung, deren blauer Fuß dort schwach wird.</p></div>

- Schwarz: [logo-wordmark_black.svg](/brand/logo/proposals/logo-wordmark_black.svg), [logo_black.svg](/brand/logo/proposals/logo_black.svg)
- Weiß: [logo-wordmark_white.svg](/brand/logo/proposals/logo-wordmark_white.svg), [logo_white.svg](/brand/logo/proposals/logo_white.svg)

Nimm die einfarbige Fassung nur, wenn die farbige nicht geht. Wo du drucken kannst, wie du willst, bleibt das farbige Logo die erste Wahl. Die weiße Fassung gehört auf Fotos mit einer ruhigen, dunklen Stelle und auf dunkle Farbflächen wie Marineblau. Die schwarze Fassung gehört auf helle Flächen in einfarbigen Verfahren.

Ein Hinweis für Druckereien: Die Lücke und die Punkte sind als Maske angelegt. Für Stempel und Gravuren braucht die Druckerei vielleicht eine Fassung, in der alles in echte Flächen umgewandelt ist. Das geht in jedem Grafikprogramm mit einem Klick und verändert die Form nicht.

### Logo mit Namen darunter

Das hohe Format stellt den Namen unter die Bildmarke. Es passt auf schmale, hohe Flächen: Roll-up, Hochformat-Plakat, Titelseite eines Berichts, Rückseite eines Flyers. Bildmarke und Name stehen links bündig. So steht der Fuß der Sprechblase genau über dem „D“ von „Digitale“ – die Sprechblase gibt dem Namen eine Stimme.

Die Bildmarke ist hier doppelt so groß wie im breiten Logo. Der Name ist derselbe, nur als Ganzes verschoben.

<div class="example"><div class="example-stage"><picture><source srcset="/brand/logo/proposals/logo-stacked_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/proposals/logo-stacked_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V." width="240" height="174"></picture></div><p class="example-caption">Hohes Format in der hellen Fassung, im dunklen Modus in der dunklen Fassung.</p></div>

- Hell: [logo-stacked_light.svg](/brand/logo/proposals/logo-stacked_light.svg), dunkel: [logo-stacked_dark.svg](/brand/logo/proposals/logo-stacked_dark.svg)

### App-Symbol

Das App-Symbol ist ein Quadrat mit 1024 × 1024&#8239;Pixeln. Es zeigt die farbige Bildmarke auf Weiß oder auf dem dunklen Hintergrund `#18191b`. Die Ecken sind nicht abgerundet. Das macht das Betriebssystem selbst, jedes auf seine Art.

- Android schneidet das Symbol je nach Gerät rund, eckig oder in anderen Formen zu. Sicher sichtbar ist nur ein Kreis in der Mitte, 66 von 108 Einheiten breit. Die ganze Bildmarke liegt in diesem Kreis, auch die Spitze des Fußes. Für Android gibt es zusätzlich den Vordergrund ohne Fläche. Die Fläche dahinter legt die App als einfache Farbe fest.
- iOS verlangt eine volle Fläche ohne Transparenz und rundet die Ecken selbst. Die Bildmarke ist hier größer, etwa 68&#8239;% der Breite.

<div class="example"><div class="example-stage"><div class="split"><img src="/brand/logo/proposals/app-icon-ios_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als App-Symbol auf Weiß" width="160" height="160"><img src="/brand/logo/proposals/app-icon-ios_dark.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als App-Symbol auf dunklem Grund" width="160" height="160"></div></div><p class="example-caption">App-Symbol für iOS, links auf Weiß, rechts auf dunklem Grund. Gezeigt ohne die runden Ecken, die das System später ausschneidet.</p></div>

- iOS: [app-icon-ios_light.svg](/brand/logo/proposals/app-icon-ios_light.svg), [app-icon-ios_dark.svg](/brand/logo/proposals/app-icon-ios_dark.svg)
- Android: [app-icon-android_light.svg](/brand/logo/proposals/app-icon-android_light.svg), [app-icon-android_dark.svg](/brand/logo/proposals/app-icon-android_dark.svg), Vordergrund allein: [app-icon-android_foreground.svg](/brand/logo/proposals/app-icon-android_foreground.svg)

Die Fassung auf Weiß ist der Normalfall. Die dunkle Fassung ist für Apps, die überwiegend dunkel sind, und für das dunkle Symbol, das iOS anbietet.

### Profilbild für soziale Medien

Soziale Netzwerke zeigen Profilbilder meist rund. Im Profilbild liegt die ganze Bildmarke in einem Kreis von 82&#8239;% der Breite. So schneidet keine Plattform den Fuß oder die Streifen ab, egal ob sie rund oder eckig zuschneidet. Neben dem Profilbild steht ohnehin der Name des Kontos, deshalb reicht die Bildmarke.

<div class="example"><div class="example-stage"><div class="split"><img src="/brand/logo/proposals/avatar_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als Profilbild auf Weiß" width="160" height="160"><img src="/brand/logo/proposals/avatar_dark.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V. als Profilbild auf dunklem Grund" width="160" height="160"></div></div><p class="example-caption">Profilbild, links auf Weiß, rechts auf dunklem Grund. Die Datei ist quadratisch; die Plattform schneidet sie zu.</p></div>

- [avatar_light.svg](/brand/logo/proposals/avatar_light.svg), [avatar_dark.svg](/brand/logo/proposals/avatar_dark.svg)

Lade das Profilbild mindestens 400 × 400&#8239;Pixel groß hoch. Wenn die Plattform kein SVG annimmt, wandle es vorher in PNG um.

### Favicon

Das Favicon ist das kleine Bild im Browser-Tab, in Lesezeichen und im Verlauf. Es ist meist nur 16 oder 32&#8239;Pixel groß.

Wir haben die ganze Bildmarke in diesen Größen geprüft. Bei 32&#8239;Pixeln ist sie noch erkennbar, aber unruhig. Bei 16&#8239;Pixeln verschmelzen der innere Ring, die Punkte und die Streifen zu einem grauen Fleck. Nur der blaue Fuß und das Gelb der Armbinde sind noch zu erkennen.

Für das Favicon schlagen wir deshalb eine vereinfachte Bildmarke vor. Sie behält den äußeren Ring, den blauen Fuß und den Menschen mit der Armbinde. Der innere Ring, die Punkte und die Streifen fallen weg. Bei 16&#8239;Pixeln bleiben so die Sprechblase und der Mensch mit gelber Binde sichtbar. Ist der Browser dunkel eingestellt, wird das Grau hell.

<div class="example"><div class="example-stage"><div class="split"><div class="stack"><p>Ganze Bildmarke</p><p><picture><source srcset="/brand/logo/logo_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., 32&#8239;Pixel groß" width="32" height="32"></picture> <picture><source srcset="/brand/logo/logo_dark.svg" media="screen and (prefers-color-scheme: dark)"><img src="/brand/logo/logo_light.svg" alt="Logo des Vereins Digitale Barrierefreiheit e.V., 16&#8239;Pixel groß" width="16" height="16"></picture></p></div><div class="stack"><p>Vorgeschlagenes Favicon</p><p><img src="/brand/logo/proposals/favicon.svg" alt="Vereinfachte Bildmarke des Vereins Digitale Barrierefreiheit e.V. als Favicon, 32&#8239;Pixel groß" width="32" height="32"> <img src="/brand/logo/proposals/favicon.svg" alt="Vereinfachte Bildmarke des Vereins Digitale Barrierefreiheit e.V. als Favicon, 16&#8239;Pixel groß" width="16" height="16"></p></div></div></div><p class="example-caption">Links die ganze Bildmarke, rechts das vereinfachte Favicon, jeweils in echter Größe mit 32 und 16&#8239;Pixeln. Auf einem Bildschirm mit hoher Auflösung wirken beide schärfer als in einem echten Browser-Tab.</p></div>

- [favicon.svg](/brand/logo/proposals/favicon.svg)

Das Favicon ist kein Ersatz für das Logo. Nimm es nur für Browser-Tabs und Lesezeichen.

### Noch in Vorbereitung

- eine einfarbige Fassung in Blau
- ein Logo, in dem der Name rechts neben der Bildmarke in einer Zeile steht. Dafür müssten wir die zwei Zeilen des Namens auseinandernehmen. Das prüfen wir erst, wenn der Verein das breite Format braucht.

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

Auf weißem Papier steht immer die helle Fassung. Lass dir vor jedem neuen Papier einen Andruck geben und prüfe die Farben bei Tageslicht.

Druckfertige Dateien in CMYK gibt es noch nicht. Bis dahin wandelt die Druckerei die SVG-Dateien mit den Werten aus der Tabelle um.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die CMYK-Werte sind rekonstruiert. Sie sollten mit der Originaldatei der Gestalterin oder des Gestalters verglichen werden. Ob der Verein eine Pantone-Sonderfarbe festlegt, ist offen.</p>

## Quellen

- Forschungsbericht „Color, contrast and accessibility“ dieses Design-Systems (2026): Kontrastmatrix (Abschnitt 3.1) und CMYK-Rekonstruktion (Abschnitt 2.10), `research/color-contrast.md`.
- W3C (2023): Web Content Accessibility Guidelines (WCAG) 2.2, Erfolgskriterien 1.4.3 und 1.4.11. [w3.org](https://www.w3.org/TR/WCAG22/)
- European Color Initiative: ICC-Profile ISO Coated v2 und PSO. [eci.org](https://www.eci.org/en/downloads)
- Bundesministerium der Justiz: Fahrerlaubnis-Verordnung, § 2 (Abzeichen blinder Verkehrsteilnehmer). [gesetze-im-internet.de](https://www.gesetze-im-internet.de/fev_2010/__2.html)
