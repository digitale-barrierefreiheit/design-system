---
title: Card
description: Cards zeigen zwei bis sechs gleichrangige Inhalte direkt auf der Seite oder führen mit ihrer ganzen Fläche zu anderen Seiten. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Card</span>

<p class="lead">Eine Card ist eine rechteckige Fläche mit Titel und kurzem Text, wie eine Karteikarte. Sie steht mit weiteren Cards in einer Liste von zwei bis sechs. Eine betonte Card hebt einen Punkt direkt auf der Seite hervor. Eine schlichte Card informiert oder führt mit ihrer ganzen Fläche zu einer anderen Seite.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><ul class="card-list" role="list"><li class="card card-raised"><h2 class="card-title"><a href="https://digitale-barrierefreiheit.org/kb/overlay-tools">Overlay-Tools sind keine Lösung</a></h2><p>Overlay-Tools wirken auf den ersten Blick hilfreich – doch sie schaffen keine echte Barrierefreiheit und können bestehende Probleme sogar verschärfen.</p></li><li class="card card-raised"><h2 class="card-title"><a href="https://digitale-barrierefreiheit.org/kb/accessibility-providers">Anbietervergleich</a></h2><p>Wir haben nachgefragt und zeigen, welche Dienstleister wirklich helfen, Barrieren abzubauen.</p></li></ul></div><figcaption class="example-caption">Zwei schlichte Cards führen zu Artikeln im Bereich „Wissenswertes“ der Website des Vereins.<span class="example-on-paper"> Auf Papier fehlt der Schatten.</span><span class="example-in-contrast-theme"> Im Kontrastmodus entfallen Flächen und Schatten.</span></figcaption></figure>

## Wann verwenden

- Betonte Cards nimmst du für gleichrangige Punkte, die eine Seite hervorhebt und die man auf einen Blick erfassen soll. Sind sie Teile eines Ganzen, verbindest du die Cards, wie die vier Wege, auf denen der Verein seine Vision verfolgt. Steht jeder Punkt für sich, stellst du die Cards mit Abstand, wie die Gründe gegen Overlay-Tools.
- Schlichte Cards nimmst du, wenn eine Seite zu anderen Seiten führt, etwa zu Artikeln im Bereich „Wissenswertes“ der Website. Jede Card stellt ihr Ziel in ein bis drei Sätzen vor. Ohne Link zeigen schlichte Cards gleichrangige Inhalte, die nicht so stark hervortreten sollen wie betonte Cards.
- Eine Liste hat zwei bis sechs Cards, jede mit einem Titel und ein bis drei Sätzen. In einem Carousel dürfen es sieben sein.
- Ist auf einer Seite wenig Platz, etwa für die nächsten Termine, können schlichte Cards auch in einem Carousel stehen (siehe [Cards in einem Carousel](/komponenten/carousel#cards)). Cards, die man vergleichen soll, stehen immer in einer Liste.

## Wann nicht verwenden

- Für Inhalte, zu denen immer wieder etwas dazukommt, etwa alle Beiträge oder Termine: Nimm eine [Collection](/komponenten/collection).
- Für mehr als sechs Links, für Links, die man überfliegt oder vergleicht, und für Suchergebnisse: Nimm das [Verzeichnis](/digital/bausteine#verzeichnis-entry-list). Eine Liste lässt sich schneller überfliegen als Cards, und Cards brauchen mehr Platz (Laubheimer 2016).
- Für Schritte, deren Reihenfolge zählt: Nimm die [Schritte](/digital/bausteine#schritte-steps).
- Für eine einzelne Botschaft mit Aufruf: Nimm das [betonte Band](/digital/bausteine#band-band-band-calm-band-emphasis-band-without-ring) mit einem [Aufruf](/komponenten/button).
- Für eine einzelne Card: Eine Card steht nie allein. Führt eine Seite nur zu einer anderen, genügt ein Link oder ein Aufruf.
- Mit einem Symbol über dem Titel, das auf jeder Card steht: Eine Reihe gleicher Cards mit Symbol sieht nach Baukasten aus und sagt nichts (siehe [Wie wir Entwürfe prüfen](/marke/prinzipien#wie-wir-entwurfe-prufen)).
- Mit einem zweiten Link oder einem Button in einer Card, die zu einer anderen Seite führt: Ihr Titel ist ihr einziger Link. Mehrere Ziele gehören in eine [Linkliste](/komponenten/link#linkliste).
- Auf einem Band, in einer Notice oder in einer anderen Card: Cards stehen nur auf dem Hintergrund der Seite. Eine betonte Card würde auf dem betonten Band verschwinden, und ein Schatten braucht die Seite, auf die er fällt.
- Mit Abstand zueinander in einer Ansicht, die ein Logo mit Effekt zeigt: Neben ihm steht kein weiterer Effekt, also auch kein Schatten (siehe [Logo mit Effekten](/marke/logo#mit-effekten)). Sind die Punkte Teile eines Ganzen, nimm dort verbundene betonte Cards. Sonst zeig die Cards in einer Ansicht ohne Logo mit Effekt.
- Als zweite Liste betonter Cards auf derselben Seite oder direkt neben dem betonten Band: Hebt eine Seite vieles hervor, sticht nichts mehr heraus.

## Anatomie

<figure class="example"><div class="example-stage"><ul class="card-list" role="list"><li class="card card-raised"><h3 class="card-title"><a href="/marke/farben">Farben</a></h3><p>Blau, Gelb und Anthrazit – und welche Farbe auf welcher Fläche lesbar bleibt.</p></li><li class="card card-raised"><h3 class="card-title"><a href="/marke/typografie">Typografie</a></h3><p>Facit auf Papier, Inter am Bildschirm – und warum bei uns das kleine „l“ einen Bogen hat.</p></li></ul></div><figcaption class="example-caption">Zwei schlichte Cards, jede mit Fläche, Rahmen, Schatten, Titel und Text.<span class="example-on-paper"> Auf Papier fehlt der Schatten.</span><span class="example-in-contrast-theme"> Im Kontrastmodus entfallen Fläche und Schatten.</span></figcaption></figure>

Eine schlichte Card hat fünf Teile:

1. Fläche (<span lang="en">surface</span>): weiß. Im dunklen Modus ist sie Neutral 900, eine Stufe heller als die Seite.
2. Rahmen (<span lang="en">border</span>): eine Haarlinie von 1&#8239;px in Neutral 300, der Farbe der Trennlinien. Im dunklen Modus ist er Neutral 700.
3. Schatten (<span lang="en">shadow</span>): eine Kopie der Card ohne Unschärfe, 4&#8239;px nach rechts unten versetzt. Diesen Versatz nennen wir die Tiefe des Schattens. Der Schatten liegt eine Stufe näher an der Farbe der Seite als der Rahmen: Neutral 200. Im dunklen Modus ist er Neutral 800 und damit heller als die Card, denn ein dunkler Schatten würde auf der fast schwarzen Seite verschwinden.
4. Titel (<span lang="en">title</span>): eine Überschrift, so groß und kräftig wie eine Überschrift der vierten Ebene. Führt die Card zu einer anderen Seite, ist er ihr Link, und seine Trefferfläche reicht über die ganze Card.
5. Text (<span lang="en">content</span>): ein bis drei Sätze. Führt die Card zu einer anderen Seite, sagen sie, was dort steht.

Eine betonte Card hat Fläche, Titel und Text, aber keinen Rahmen: Ihren Umriss zeigt ihre Fläche. Einen sichtbaren Rahmen bekommt sie am Bildschirm nur in einem Kontrastmodus und im dunklen Modus, wenn jemand mehr Kontrast einstellt. Auf Papier hat jede Card einen. Einen Schatten hat sie nur, wenn sie mit Abstand zu den anderen Cards steht.

## Varianten

| Variante und Klasse | Aussehen | Wofür |
| --- | --- | --- |
| Betonte Card<br>`.card-emphasis` | Marineblau, im dunklen Modus Blau 900, mit Schrift in Weiß. Verbunden ohne Schatten, mit Abstand jede mit Schatten. | Hebt gleichrangige Punkte direkt auf der Seite hervor. Teile eines Ganzen stehen verbunden. Nie als Ganzes ein Link. |
| Schlichte Card<br>`.card-raised` | Weiß, im dunklen Modus Neutral 900, mit grauem Rahmen und zurückhaltendem, scharfem Schatten. Steht immer mit Abstand. | Informiert oder führt mit ihrer ganzen Fläche zu einer anderen Seite |

Alle Cards einer Liste haben dieselbe Variante. Auf einer Seite führen alle schlichten Cards zu einer anderen Seite oder keine. Sonst müsste man bei jeder Card erst herausfinden, ob sie ein Ziel hat. Und wer eine Card antippt, die nichts tut, fragt sich, ob etwas kaputt ist. Diese Seite zeigt beide, weil sie die Card beschreibt.

Wie die Cards einer Liste stehen, wählst du: mit Abstand, jede mit einem Schatten, oder verbunden zu einer Fläche, ohne Schatten (`.card-list-joined`). Verbinden kannst du nur betonte Cards: Fugen in der Farbe der Seite zeigen sich nur zwischen Flächen, die sich von der Seite abheben. Würdest du schlichte Cards verbinden, entstünde ein Raster aus grauen Rahmen.

### Betonte Cards {#betonte-karten}

Die betonte Card kommt von der Website des Vereins. Ihre Fläche ist Marineblau, im dunklen Modus Blau 900, mit Schrift in Weiß.

Sind die Cards Teile eines Ganzen, verbindest du sie zu einer Fläche, getrennt durch Fugen von 4&#8239;px in der Farbe der Seite. Das folgt dem Prinzip der Segmente des Rings im Logo; den Ring selbst zeigen die Cards nicht. Verbundene Cards werfen keinen Schatten: Sie sind Teile einer Fläche, keine Ebenen über der Seite.

<figure class="example"><div class="example-stage"><ul class="card-list card-list-joined" role="list"><li class="card card-emphasis"><h4 class="card-title">Aufklären</h4><p>Wir schaffen Bewusstsein für digitale Barrieren: durch Veranstaltungen, Publikationen und öffentlichkeits&shy;wirksame Aktionen.</p></li><li class="card card-emphasis"><h4 class="card-title">Vernetzen</h4><p>Wir bringen Menschen und Organisationen zusammen, die sich für digitale Inklusion einsetzen.</p></li><li class="card card-emphasis"><h4 class="card-title">Beraten</h4><p>Wir unterstützen Verwaltungen, Bildungs&shy;einrichtungen und Initiativen auf ihrem Weg zu mehr Barrierefreiheit.</p></li><li class="card card-emphasis"><h4 class="card-title">Verändern</h4><p>Wir machen Barrierefreiheit zum Thema, wo sie bisher übersehen wurde.</p></li></ul></div><figcaption class="example-caption">Die vier Wege, auf denen der Verein seine Vision verfolgt, als betonte Cards. Sie verbinden sich zu einem Ganzen.</figcaption></figure>

Steht jeder Punkt für sich, stellst du die Cards mit Abstand. Dann wirft jede Card einen zurückhaltenden Schatten, wie eine [schlichte Card](#karten-mit-schatten), und bleibt doch eine betonte Card. Im dunklen Modus ist ihr Schatten Blau 800, eine Stufe heller als ihre Fläche. So wirkt er wie eine hellere Kante der Card selbst, nicht wie eine graue Platte hinter ihr.

<figure class="example"><div class="example-stage"><ul class="card-list" role="list"><li class="card card-emphasis"><h4 class="card-title">Oberflächliche Lösung</h4><p>Overlay-Tools ändern meist nur, was man sieht, etwa Farbkontraste oder Schriftgrößen. Fehlende Alternativtexte und Bedienelemente, die man mit der Tastatur nicht erreicht, bleiben bestehen.</p></li><li class="card card-emphasis"><h4 class="card-title">Störung von Hilfsmitteln</h4><p>Overlay-Tools können Screenreader und andere Hilfsmittel stören oder sogar unbrauchbar machen.</p></li><li class="card card-emphasis"><h4 class="card-title">Falsches Sicherheitsgefühl</h4><p>Wer ein Overlay-Tool einsetzt, hält die eigene Website leicht für barrierefrei. Gesetzliche Vorgaben erfüllen diese Tools aber nicht.</p></li><li class="card card-emphasis"><h4 class="card-title">Ladezeit und Datenschutz</h4><p>Overlay-Tools laden zusätzliche Skripte. Das verlängert die Ladezeit, und die Tools können Daten über alle sammeln, die eine Website besuchen.</p></li></ul></div><figcaption class="example-caption">Vier Gründe gegen Overlay-Tools als betonte Cards mit Abstand, jede mit Schatten.<span class="example-on-paper"> Auf Papier fehlt der Schatten.</span><span class="example-in-contrast-theme"> Im Kontrastmodus entfallen Flächen und Schatten.</span></figcaption></figure>

Eine betonte Card ist nie als Ganzes ein Link. In ihrem Text darf ein Link stehen. Er ist weiß und unterstrichen, wie auf dem betonten Band.

### Schlichte Cards {#karten-mit-schatten}

Eine schlichte Card ist weiß, im dunklen Modus Neutral 900, mit grauem Rahmen. Sie steht immer mit Abstand zu den anderen Cards ihrer Liste. Sie informiert, oder sie führt mit ihrer ganzen Fläche zu einer anderen Seite.

<figure class="example"><div class="example-stage"><ul class="card-list" role="list"><li class="card card-raised"><h4 class="card-title">Facit</h4><p>Für alles, was gedruckt wird, etwa Flyer, Berichte und Briefe, auch in ihren PDF-Dateien.</p></li><li class="card card-raised"><h4 class="card-title">Inter</h4><p>Für alles am Bildschirm, etwa Website, Apps, Präsentationen und Videos. Ohne Lizenz für Facit auch im Druck.</p></li><li class="card card-raised"><h4 class="card-title">Literata</h4><p>Auf Wunsch eine Schrift mit Serifen für Bücher, lange Berichte und Zitate, nur im Druck und in PDF-Dateien.</p></li><li class="card card-raised"><h4 class="card-title">JetBrains Mono</h4><p>Nur für Code, etwa in den Beispielen dieses Handbuchs, am Bildschirm wie auf Papier.</p></li></ul></div><figcaption class="example-caption">Die vier Schriften des Vereins als schlichte Cards, die nur informieren.<span class="example-on-paper"> Auf Papier fehlt der Schatten.</span><span class="example-in-contrast-theme"> Im Kontrastmodus entfallen Flächen und Schatten.</span></figcaption></figure>

Führt eine schlichte Card zu einer anderen Seite, ist ihr Titel ihr einziger Link. Wir nennen sie dann „Card mit Link“. Die Trefferfläche ihres Titels reicht über die ganze Card: Ein Klick irgendwo auf die Card öffnet die Zielseite. Den Link erkennt man am unterstrichenen Titel, wie jeden Link. Der Schatten zeigt das nicht, denn auch Cards, die nur informieren, haben ihn.

Unter dem Mauszeiger, beim Drücken und mit dem Fokus wird der Schatten doppelt so tief, und der Rahmen nimmt die Farbe der Links an. So erkennen auch Menschen, die schlecht sehen, welche Card sie gleich öffnen. Beim Drücken und mit dem Fokus wird der Rahmen zudem 2&#8239;px breit. So bleibt die Card mit dem Fokus deutlicher als eine Card, über der gerade der Mauszeiger steht. Die Card selbst bewegt sich nicht.

Der Schatten schmückt nur und bleibt deshalb zurückhaltend. Der Rahmen hat die Farbe der Trennlinien, der Schatten liegt noch eine Stufe näher an der Farbe der Seite. So bleibt der Titel das Stärkste an der Card, auch wenn sechs Cards beieinanderstehen. Was sich auf jeder Card wiederholt, drängt sich nicht vor.

Der Schatten ist scharf, eine Kopie der Card ohne Unschärfe. Mit ihm liegt die Card wie eine Ebene auf der Seite, beleuchtet von links oben wie das Logo mit dem Effekt „Ebenen“. Auch in Sprachen mit Schrift von rechts nach links bleibt der Schatten rechts unten, denn auch das Licht des Logos wechselt nicht die Seite. Im dunklen Modus ist der Versatz eine hellere Kante, kein Schatten: Ein dunklerer würde auf der fast schwarzen Seite verschwinden (siehe [Dunkler Modus](/marke/farben#dunkler-modus)).

Weiche Schatten gibt es nur in den Fassungen des Logos mit Effekten. An einer Card würden sie die Kante verwischen und im dunklen Modus fast verschwinden. Weiche Schatten um Cards zählen auch zu den [beliebigen Merkmalen](/marke/prinzipien#wie-wir-entwurfe-prufen), die wir meiden. Soll eine Fläche über der Seite liegen, empfiehlt der Forschungsbericht „<span lang="en">Human design vs. AI slop</span>“ eine feine Linie oder einen scharfen, versetzten Schatten. Die Card hat beides.

### Card mit Bild {#mit-bild}

<figure class="example"><div class="example-stage" inert><!-- picture: two-posts-as-cards --></div><figcaption class="example-caption">Zwei Beiträge als schlichte Cards mit Bild.</figcaption></figure>

Eine schlichte Card kann oben ein Bild zeigen, das bis an ihren Rahmen reicht. Unter dem Text stehen dann auf Wunsch zwei oder drei [Angaben](/digital/bausteine#angaben-facts), etwa Datum und Thema eines Beitrags. Sind die Texte verschieden lang, stehen die Angaben einer Reihe trotzdem auf einer Linie. Eine ganze Seite mit solchen Cards kannst du im Browser ansehen: [Muster einer Liste aus Cards](/muster/beitraege-als-cards).

Das passt zu wenigen Beiträgen, deren Bilder viel erzählen, etwa zu einer Auswahl auf einer Startseite. Dagegen spricht: Cards überfliegt man langsamer als eine Liste. Und sie zeigen nicht, was jemand schon gelesen hat. Für alle Beiträge eignet sich deshalb eine [Collection mit Bildern](/komponenten/collection#mit-bildern) besser.

- In einer Liste haben alle Cards ein Bild oder keine.
- Jedes Bild zeigt etwas vom Thema der Zielseite. Dasselbe Bild auf zwei Cards sagt nichts.
- Das Bild hat einen leeren Alternativtext, denn wohin die Card führt, sagt schon ihr Titel.

### Auf eine andere Website oder in einen geschützten Bereich

Führt eine Card auf eine andere Website, steht hinter ihrem Titel das Symbol „Externer Link“, und Screenreader lesen nach dem Titel „externer Link“ vor. Führt sie in einen geschützten Bereich, steht dort das Schloss, und Screenreader lesen „Anmeldung nötig“ vor. Liegt der geschützte Bereich auf einer anderen Website, stehen dort beide Symbole: erst „Externer Link“, dann das Schloss. Der Titel folgt allen Regeln für [Links](/komponenten/link).

<figure class="example"><div class="example-stage"><ul class="card-list" role="list"><li class="card card-raised"><h4 class="card-title"><a class="link-external" href="https://www.gesetze-im-internet.de/bitv_2_0/">BITV 2.0<span class="visually-hidden"> (externer Link)</span></a></h4><p>Die Verordnung sagt, was die Websites und Apps öffentlicher Stellen des Bundes erfüllen müssen.</p></li><li class="card card-raised"><h4 class="card-title"><a class="link-external" href="https://www.w3.org/TR/WCAG22/" hreflang="en">WCAG&nbsp;2.2 (englisch)<span class="visually-hidden"> (externer Link)</span></a></h4><p>Die Richtlinien des W3C nennen alle Erfolgskriterien für barrierefreie Webinhalte.</p></li></ul></div><figcaption class="example-caption">Zwei schlichte Cards führen auf andere Websites: Das Symbol „Externer Link“ folgt dem Titel.<span class="example-on-paper"> Auf Papier fehlen Schatten und Symbol.</span><span class="example-in-contrast-theme"> Im Kontrastmodus entfallen Flächen und Schatten.</span></figcaption></figure>

## Größen und Abstände

Es gibt eine Größe. Die Liste ordnet ihre Cards in so viele Spalten, wie ihre eigene Breite erlaubt. Die Cards einer Reihe sind gleich breit und gleich hoch, und keine Card steht allein in einer Reihe:

| Cards | Spalten | Ab einer Breite der Liste von |
| --- | --- | --- |
| 2, 4 oder 6 Cards | 2 | 38&#8239;rem (608&#8239;px) |
| 3, 5 oder 6 Cards | 3 | 58&#8239;rem (928&#8239;px) |
| 4 Cards | 4 | 72&#8239;rem (1.152&#8239;px) |

Darunter stehen die Cards untereinander. Dabei zählt die Breite der Liste, nicht die des Bildschirms. In der Textspalte dieses Handbuchs stehen drei Cards deshalb auch auf einem breiten Bildschirm untereinander. Die Werte in Pixeln gelten bei normaler Textgröße. Die Breiten wachsen mit der Textgröße, bei 200&#8239;% Textgröße stehen die Cards also früher untereinander.

- Zwischen Cards mit Abstand liegen 24&#8239;px (1,5&#8239;rem), zwischen verbundenen Cards nur die Fugen von 4&#8239;px.
- Der Innenabstand ist 24&#8239;px. Ab 38&#8239;rem Breite der Liste ist er 32&#8239;px, wie auf der Website. In schmalen Listen rücken die Wörter näher an den Rand: Unter 20&#8239;rem, etwa auf einem Smartphone mit 320&#8239;px Bildschirmbreite, ist der Innenabstand 1&#8239;rem. Unter 12&#8239;rem ist er 0,5&#8239;rem. So schmal wird eine Liste nur mit vergrößerter Schrift, etwa bei 200&#8239;% Textgröße auf einem Smartphone.
- So passt ein Titel wie „Anbietervergleich“ bei normaler Textgröße ab 320&#8239;px Bildschirmbreite in eine Zeile. Mit 200&#8239;% Textgröße oder mehr Abstand zwischen den Buchstaben passt er nicht mehr hinein und bricht mitten im Wort um.
- Der Titel ist so groß und kräftig wie eine Überschrift der vierten Ebene: 22&#8239;px in Semibold, auf jeder Ebene der Überschrift gleich. Sein Zeilenabstand ist der eines Vorspanns. So bleibt die Unterstreichung eines Titels über zwei Zeilen frei von der nächsten Zeile.
- Ein Bild ist so breit wie die Card und hat das Format 16&#8239;:&#8239;9. Andere Formate beschneidet die Card an den Rändern. Bis zum Titel sind es 20&#8239;px.
- Zwischen Titel und Text liegen 12&#8239;px, halb so viel wie zwischen zwei Cards mit Abstand (siehe Prinzip 3, [Abstand gruppiert, Rahmen grenzen ab](/marke/prinzipien#_3-abstand-gruppiert-rahmen-grenzen-ab)).
- Jede Zeile ist höchstens so lang wie die Lesebreite, etwa 70 Zeichen.

## Zustände

| Zustand | Card mit Link | Betonte Card und Card, die nur informiert |
| --- | --- | --- |
| Normal | Schatten 4&#8239;px tief, Rahmen 1&#8239;px in Grau | Mit Abstand Schatten 4&#8239;px tief, verbunden ohne Schatten |
| Zeiger darüber | Schatten 8&#8239;px tief, der Rahmen 1&#8239;px in der Farbe der Links, der Titel in der Farbe für Links unter dem Mauszeiger und stärker unterstrichen. Nur bei Geräten mit Maus. | Keine Änderung |
| Gedrückt | Schatten 8&#8239;px tief, der Rahmen 2&#8239;px breit in der Farbe der Links | Keine Änderung |
| Fokus | Fokusrahmen um den Titel, Schatten 8&#8239;px tief, der Rahmen 2&#8239;px breit in der Farbe der Links | Kein Ziel der Tabulatortaste. Sie erreicht nur Links im Text der Card. |

Die Zustände „nicht verfügbar“ und „schreibgeschützt“ gibt es nicht. Eine Card, deren Zielseite es noch nicht gibt, lässt du weg. Bleibt dann nur eine Card übrig, nimm einen Link.

Auf dem Bildschirm kannst du die Zustände der Tabelle an den Cards im ersten Beispiel ausprobieren.

<figure class="example example-screen-only"><div class="example-stage" inert><ul class="card-list" role="list"><li class="card card-raised"><h3 class="card-title"><a href="https://digitale-barrierefreiheit.org/kb/accessibility">Barrierefreiheit</a></h3><p>Fast alle stoßen bei der Benutzung digitaler Dienste auf Barrieren, etwa bei der Bedienung oder beim Verstehen der Inhalte.</p></li><li class="card card-raised demo-pointer"><h3 class="card-title"><a href="https://digitale-barrierefreiheit.org/kb/overlay-tools">Overlay-Tools sind keine Lösung</a></h3><p>Overlay-Tools wirken auf den ersten Blick hilfreich – doch sie schaffen keine echte Barrierefreiheit und können bestehende Probleme sogar verschärfen.</p></li><li class="card card-raised"><h3 class="card-title"><a class="demo-focus" href="https://digitale-barrierefreiheit.org/kb/accessibility-providers">Anbietervergleich</a></h3><p>Wir haben nachgefragt und zeigen, welche Dienstleister wirklich helfen, Barrieren abzubauen.</p></li></ul></div><figcaption class="example-caption">Drei Cards mit Link: normal, unter dem Mauszeiger und mit dem Fokus auf dem Titel. Nur zum Ansehen: Die Tabulatortaste überspringt sie.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus ist die schlichte Card Neutral 900, eine Stufe heller als die Seite. Ihr Rahmen ist Neutral 700, ihr Schatten Neutral 800 und damit heller als die Card selbst. Die Fläche allein hebt sich mit 1,24&#8239;:&#8239;1 kaum von der Seite ab. Den Umriss zeigt der Rahmen.
- Betonte Cards sind im dunklen Modus Blau 900. Ihre Fläche hebt sich mit 1,24&#8239;:&#8239;1 nur leise von der Seite ab, und ebenso leise zeigen sich die Fugen zwischen verbundenen Cards. Jede Card erkennt man trotzdem an ihrem Titel. Stehen sie mit Abstand, zeigt ihr Schatten rechts und unten eine hellere Kante in Blau 800, eine Stufe heller als ihre Fläche.
- In den Kontrastmodi von Windows entfallen Flächen und Schatten. Jede Card hat dort einen Rahmen in der Textfarbe des Systems. Führt sie zu einer anderen Seite, nimmt ihr Rahmen unter dem Mauszeiger, beim Drücken und mit dem Fokus die Hervorhebungsfarbe des Systems an und wird doppelt so breit: Eine neue Farbe allein wäre kaum zu sehen. Den Fokus zeigt zudem der Fokusrahmen um den Titel. Verbundene Cards bilden einen Block, geteilt durch Linien in der Textfarbe des Systems.
- Wer mehr Kontrast einstellt, etwa mit „Kontrast erhöhen“ in macOS und iOS, sieht einen deutlicheren Rahmen (siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)). Der Rahmen ist dann Neutral 600, im dunklen Modus Neutral 400, und bleibt so schmal wie sonst. Im dunklen Modus bekommen auch betonte Cards diesen Rahmen. So sieht man dort jede Card und jede Fuge deutlich. Im hellen Modus werden betonte Cards Blau 900 und heben sich mit 14,2&#8239;:&#8239;1 klar von der Seite ab. Ein grauer Rahmen würde ihren Rand nur weicher machen. Deshalb hat der Rahmen einer betonten Card im hellen Modus dieselbe Farbe wie ihre Fläche.
- Mit mehr Kontrast wird der Rahmen einer Card mit Link auch unter dem Mauszeiger 2&#8239;px breit. Denn die Farbe der Links allein hebt sich vom Grau des Rahmens nur mit rund 2&#8239;:&#8239;1 ab.
- Auf Papier werden alle Flächen weiß, und kein Schatten wird gedruckt. Jede Card ist dort ein weißer Block mit grauem Rahmen. Betonte Cards haben dort Schrift in Anthrazit, verbundene bilden einen Block, geteilt durch graue Linien. Ein Seitenumbruch teilt nie eine Card. Cards mit Bild stehen auf Papier zu zweit nebeneinander, sonst füllte jede eine halbe Seite. Nur in einem stark vergrößerten Ausdruck stehen sie untereinander.

## Verhalten

- Führt eine Card zu einer anderen Seite, öffnet ein Klick irgendwo auf die Card die Zielseite. Die Tabulatortaste erreicht nur den Titel, und die Eingabetaste öffnet die Zielseite.
- Die Zielseite öffnet sich im selben Tab, wie bei jedem Link.
- Der Link liegt über der ganzen Card. Mit der Maus oder dem Finger kann man ihren Text deshalb nicht markieren. Wer sich markierten Text vorlesen oder übersetzen lässt, kann das in einer solchen Card nicht. Das ist der Preis dafür, dass die ganze Card auch ohne JavaScript die Trefferfläche ist (Pickering 2018, Roselli 2020). Schreib deshalb nichts in eine solche Card, was man kopieren muss, etwa eine Telefonnummer. Ob Programme, die den Text unter dem Mauszeiger vorlesen, mehr als den Titel lesen, ist noch zu prüfen.
- Nur der Schatten bewegt sich: Er wächst in 120&#8239;Millisekunden. Der Rahmen wechselt sofort. Wer im System „Bewegung reduzieren“ eingestellt hat, sieht auch den tieferen Schatten sofort.
- Eine Card, die nur informiert, ändert sich weder unter dem Mauszeiger noch beim Drücken. Ihren Text kann man markieren.

## Barrierefreiheit

### Name, Rolle und Struktur

- Die Liste ist eine `<ul>` mit `role="list"`. Sie zeigt keine Listenzeichen. Safari mit VoiceOver sagt eine solche Liste sonst nicht als Liste an. Mit der Rolle erfährt man, wie viele Cards die Liste hat.
- Der Titel jeder Card ist eine Überschrift, eine Ebene unter der Überschrift über der Liste. Wer mit einem Screenreader von Überschrift zu Überschrift springt, findet jede Card.
- Führt die Card zu einer anderen Seite, ist der Name ihres Links der Titel, nicht die ganze Card. Wer von Link zu Link springt, hört so kurze, eindeutige Namen (Pickering 2018). Der Text folgt dem Titel beim Vorlesen.

### Tastatur und Fokus

- Die Tabulatortaste erreicht den Titel jeder Card mit Link. Der Fokusrahmen liegt um den Titel. Zugleich wird der Schatten tiefer, und der Rahmen der Card wird 2&#8239;px breit, in der Farbe der Links. Daran erkennt man, dass die ganze Card zum Link gehört. Unter dem Mauszeiger bleibt der Rahmen 1&#8239;px breit. So bleibt die Card mit dem Fokus deutlicher als eine Card unter dem Mauszeiger. Bei mehr Kontrast und in den Kontrastmodi wird der Rahmen auch unter dem Mauszeiger 2&#8239;px breit; dort zeigt der Fokusrahmen um den Titel, welche Card den Fokus hat.
- Betonte Cards und Cards, die nur informieren, sind kein Ziel der Tabulatortaste. Sie erreicht nur Links in ihrem Text.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Text `anthracite` auf `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel als Link, Rahmen unter dem Mauszeiger, beim Drücken und mit dem Fokus `blue-700` auf `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel einer Card, die nur informiert, und Titel unter dem Mauszeiger `blue-800` auf `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Angaben `neutral-700` auf `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-300` auf `neutral-0` | hell | 1,9&#8239;:&#8239;1 | keine |
| Schatten `neutral-200` auf `neutral-0` | hell | 1,4&#8239;:&#8239;1 | keine |
| Rahmen bei mehr Kontrast `neutral-600` auf `neutral-0` | hell | 5,1&#8239;:&#8239;1 | keine |
| Titel und Text `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel als Link, Rahmen unter dem Mauszeiger, beim Drücken und mit dem Fokus `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel unter dem Mauszeiger `neutral-0` auf `neutral-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel einer Card, die nur informiert, `neutral-50` auf `neutral-900` | dunkel | 13,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Angaben `neutral-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-700` an der Fläche `neutral-900` | dunkel | 1,8&#8239;:&#8239;1 | keine |
| Schatten `neutral-800` auf der Seite `neutral-950` | dunkel | 1,6&#8239;:&#8239;1 | keine |
| Rahmen bei mehr Kontrast `neutral-400` an der Fläche `neutral-900` | dunkel | 5,3&#8239;:&#8239;1 | keine |
| Titel und Text `neutral-0` auf `blue-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Schatten der betonten Card `blue-800` auf der Seite `neutral-950` | dunkel | 1,6&#8239;:&#8239;1 | keine |
| Rahmen der betonten Card bei mehr Kontrast `neutral-400` auf der Seite `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | keine |

Den Link erkennt man am unterstrichenen Titel. Rahmen und Schatten braucht man dafür nicht. Deshalb verlangt das Erfolgskriterium 1.4.11 für sie keinen Kontrast. Die Erläuterung des W3C nennt beide Fälle in den Abschnitten „<span lang="en">Boundaries</span>“ und „<span lang="en">Hover states</span>“. Ein Bedienelement braucht keinen sichtbaren Rand um seine Trefferfläche, wenn ein sichtbarer Inhalt es erkennbar macht. Und was sich unter dem Mauszeiger außerdem ändert, ist nur ein zusätzlicher Hinweis. Wer mehr Kontrast einstellt, sieht den Rahmen deutlicher. Unter dem Mauszeiger, beim Drücken und mit dem Fokus hebt er sich mit mindestens 7,6&#8239;:&#8239;1 ab.

Die Fläche einer schlichten Card hebt sich im dunklen Modus nur mit 1,24&#8239;:&#8239;1 von der Seite ab. Den Umriss zeigt dort der Rahmen. Die Werte der Tabelle prüfen die automatischen Tests bei jeder Änderung, ebenso den Fokusrahmen auf der Fläche der Card.

### Trefferfläche

Führt eine Card zu einer anderen Seite, ist die ganze Card die Trefferfläche, weit größer als 44&#8239;×&#8239;44&#8239;px. Zwischen zwei Cards liegen 24&#8239;px. So trifft man nicht aus Versehen die falsche.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.3.3 Animation durch Interaktionen, 2.4.4 Linkzweck (im Kontext), 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert).

## Inhaltliche Richtlinien

- Der Titel sagt in wenigen Wörtern, worum es geht: „Anbietervergleich“, nicht „Mehr erfahren“. Führt die Card zu einer anderen Seite, ist er der Linktext und muss für sich verständlich sein.
- Der Text sagt in ein bis drei Sätzen, worum es geht. Bei einer Card mit Link sagt er, was man auf der Zielseite findet. Er sagt mehr, als der Titel schon sagt.
- Die Cards einer Liste sind gleich gebaut und etwa gleich lang. Wird ein Text viel länger als die anderen, gehört er auf eine eigene Seite.
- Wähl für Titel kurze Wörter. Ein Wort wie „Anbietervergleich“ füllt auf einem Smartphone mit 320&#8239;px Bildschirmbreite schon eine Zeile.
- Bei betonten Cards ist der Titel ein Wort oder eine kurze Wendung, wie „Aufklären“ oder „Falsches Sicherheitsgefühl“.
- Keine Zahlen ohne Quelle, keine Symbole als Schmuck.
- In einer Card steht keine Notice (siehe [Wo eine Notice stehen darf](/komponenten/notice#wo-eine-notice-stehen-darf)).

## So und nicht so

| So | Nicht so |
| --- | --- |
| Der Titel „Anbietervergleich“ ist der Link der Card | „Mehr erfahren“ als zweiter Link unter dem Text |
| Die vier Wege der Vision als verbundene betonte Cards, denn sie sind Teile eines Ganzen | Dieselben vier Cards mit Abstand, als wären es vier Themen |
| Vier Gründe als betonte Cards mit Abstand, jede mit ihrem Titel | Dieselben Cards, jede mit demselben Symbol über dem Titel |
| Drei Artikel als schlichte Cards | Eine betonte Card, die als Ganzes ein Link ist |
| Auf einer Seite haben alle schlichten Cards einen Link oder keine | Eine Liste oder Seite, auf der nur manche Cards einen Link haben |
| Zwanzig Seiten in einem Verzeichnis | Zwanzig Cards in einem Raster |
| Cards auf dem Hintergrund der Seite | Cards auf dem betonten Band |
| Ein zurückhaltender, scharfer Schatten nach rechts unten | Ein weicher Schatten rundum oder ein Schatten, der stärker auffällt als der Titel |

## Schnittstelle: CSS-Klassen

| Klasse | Element | Wirkung |
| --- | --- | --- |
| `.card-list` | `<ul role="list">` | Die Liste von zwei bis sechs Cards derselben Variante. Ihre Spalten folgen ihrer eigenen Breite. Die Cards stehen mit Abstand, jede mit Schatten. |
| `.card-list-joined` | zusammen mit `.card-list` | Verbindet betonte Cards zu einer Fläche, ohne Schatten. Nur für betonte Cards. |
| `.card` | `<li>` | Eine Card, immer mit genau einer Variante |
| `.card-emphasis` | zusammen mit `.card` | Betonte Card |
| `.card-raised` | zusammen mit `.card` | Schlichte Card. Führt sie zu einer anderen Seite, steht ihr einziger Link im Titel. |
| `.card-title` | `<h2>` bis `<h4>` | Titel, eine Ebene unter der Überschrift über der Liste. Führt die Card zu einer anderen Seite, steht der Link darin. |
| `.card-picture` | `<img alt="">` | Bild oben in einer schlichten Card, bis an den Rahmen. Hat es für den dunklen Modus eine eigene Fassung, steht die Klasse an einem `<div>` um beide Bilder. Sie tragen dann `.in-light-mode` und `.in-dark-mode`. |
| `.facts` | `<ul role="list">` | Angaben am unteren Rand der Card |

```html
<ul class="card-list" role="list">
  <li class="card card-raised">
    <h3 class="card-title">
      <a href="/kb/overlay-tools">Overlay-Tools sind keine Lösung</a>
    </h3>
    <p>
      Overlay-Tools wirken auf den ersten Blick hilfreich –
      doch sie schaffen keine echte Barrierefreiheit und
      können bestehende Probleme sogar verschärfen.
    </p>
  </li>
  <li class="card card-raised">
    <h3 class="card-title">
      <a href="/kb/accessibility-providers">Anbietervergleich</a>
    </h3>
    <p>
      Wir haben nachgefragt und zeigen, welche Dienstleister
      wirklich helfen, Barrieren abzubauen.
    </p>
  </li>
</ul>
```

```html
<ul class="card-list" role="list">
  <li class="card card-raised">
    <h3 class="card-title">Facit</h3>
    <p>
      Für alles, was gedruckt wird, etwa Flyer, Berichte und
      Briefe, auch in ihren PDF-Dateien.
    </p>
  </li>
  <!-- Inter, Literata, JetBrains Mono -->
</ul>
```

```html
<li class="card card-raised">
  <img
    class="card-picture"
    src="/bilder/website-pruefen.svg"
    alt=""
    width="1600"
    height="900">
  <h3 class="card-title">
    <a href="/beitraege/overlay-tools">Overlay-Tools sind keine Lösung</a>
  </h3>
  <p>
    Sie wirken auf den ersten Blick hilfreich – doch sie
    schaffen keine echte Barrierefreiheit.
  </p>
  <ul class="facts" role="list">
    <li><time datetime="2026-12-12">12. Dezember 2026</time></li>
    <li>Technik</li>
  </ul>
</li>
```

```html
<ul class="card-list card-list-joined" role="list">
  <li class="card card-emphasis">
    <h3 class="card-title">Aufklären</h3>
    <p>
      Wir schaffen Bewusstsein für digitale Barrieren:
      durch Veranstaltungen, Publikationen und
      öffentlichkeitswirksame Aktionen.
    </p>
  </li>
  <!-- Vernetzen, Beraten, Verändern -->
</ul>
```

Führt der Titel auf eine andere Website oder in einen geschützten Bereich, bekommt sein Link dieselben Klassen und versteckten Texte wie jeder Link:

- auf eine andere Website: `.link-external` und „(externer Link)“, wie beim [Link auf eine andere Website](/komponenten/link#link-auf-eine-andere-website)
- in einen geschützten Bereich: `.link-protected` und „(Anmeldung nötig)“, wie beim [Link in einen geschützten Bereich](/komponenten/link#link-in-einen-geschutzten-bereich)
- in einen geschützten Bereich auf einer anderen Website: beide Klassen und „(externer Link, Anmeldung nötig)“

Vor `</a>` steht kein Leerzeichen und kein Zeilenumbruch.

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfCardList` und `DbfCard`

```vue-html
<DbfCardList>
  <DbfCard to="/kb/overlay-tools" :heading-level="3">
    <template #title>Overlay-Tools sind keine Lösung</template>
    <p>
      Overlay-Tools wirken auf den ersten Blick hilfreich –
      doch sie schaffen keine echte Barrierefreiheit und
      können bestehende Probleme sogar verschärfen.
    </p>
  </DbfCard>
  <DbfCard to="/kb/accessibility-providers" :heading-level="3">
    <template #title>Anbietervergleich</template>
    <p>
      Wir haben nachgefragt und zeigen, welche Dienstleister
      wirklich helfen, Barrieren abzubauen.
    </p>
  </DbfCard>
</DbfCardList>

<DbfCardList joined>
  <DbfCard emphasis :heading-level="3">
    <template #title>Aufklären</template>
    <p>
      Wir schaffen Bewusstsein für digitale Barrieren:
      durch Veranstaltungen, Publikationen und
      öffentlichkeitswirksame Aktionen.
    </p>
  </DbfCard>
  <!-- Vernetzen, Beraten, Verändern -->
</DbfCardList>
```

```ts
// DbfCardList
const { joined = false } = defineProps<{
  joined?: boolean
}>()

defineSlots<{ default(): any }>()

// DbfCard
const {
  headingLevel,
  emphasis = false,
  to,
  signInRequired = false,
  image,
} = defineProps<{
  headingLevel: 2 | 3 | 4
  emphasis?: boolean
  to?: string
  signInRequired?: boolean
  image?: { src: string; width: number; height: number }
}>()

defineSlots<{
  title(): any
  default(): any
  facts?(): any
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `joined` | Prop von `DbfCardList` | `boolean` | `false` | Verbindet betonte Cards zu einer Fläche, ohne Schatten. Nur mit betonten Cards. |
| `default` | Slot von `DbfCardList` | – | – | Zwei bis sechs `DbfCard`. Eine `DbfCard` ohne `emphasis` darf auch in einem `DbfCarousel` stehen. |
| `headingLevel` | Prop | `2 \| 3 \| 4` | – | Pflicht. Ebene des Titels, eine Ebene unter der Überschrift über der Liste |
| `emphasis` | Prop | `boolean` | `false` | Macht die Card zur betonten Card. Ohne `emphasis` ist sie eine schlichte Card. |
| `to` | Prop | `string` | – | Nur ohne `emphasis`: Die Card führt zu diesem Ziel, ihr Titel wird ein `DbfLink`. Ohne `to` informiert sie nur. |
| `signInRequired` | Prop | `boolean` | `false` | Nur mit `to`: ein Ziel in einem geschützten Bereich, wie bei `DbfLink` |
| `image` | Prop | `{ src: string; width: number; height: number }` | – | Nur ohne `emphasis`: das Bild oben in der Card, mit leerem Alternativtext |
| `title` | Slot | – | – | Der Titel, ohne Link. Den Link setzt die Komponente. |
| `default` | Slot | – | – | Der Text, ein bis drei Sätze |
| `facts` | Slot | – | – | Die Angaben unter dem Text, jede in einem `<li>` |

`DbfCardList` rendert eine `<ul class="card-list" role="list">`, mit `joined` zusätzlich mit `.card-list-joined`. In einer Liste haben entweder alle Cards `emphasis` oder keine. Cards ohne `emphasis` haben entweder alle ein `to` oder keine. Beim Entwickeln warnt die Komponente, wenn Cards gemischt sind, wenn nur manche ein `image` haben oder wenn `joined` Cards ohne `emphasis` verbinden soll.

`DbfCard` rendert ein `<li class="card">`, mit `emphasis` als `.card-emphasis`, sonst als `.card-raised`. Mit `to` setzt sie den Titel in einen [`DbfLink`](/komponenten/link#dbflink). Er tut alles, was ein Link tut: Ein Ziel auf einer anderen Website bekommt das Symbol und den versteckten Text, und Seiten der App öffnen sich ohne Neuladen. Einen Prop für einen Button gibt es bewusst nicht: Eine Card, die zu einer anderen Seite führt, hat genau einen Link.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfCardList(
    modifier: Modifier = Modifier,
    joined: Boolean = false,
    content: @Composable () -> Unit,
)

@Composable
fun DbfCard(
    title: String,
    modifier: Modifier = Modifier,
    emphasis: Boolean = false,
    onClick: (() -> Unit)? = null,
    url: String? = null,
    signInRequired: Boolean = false,
    image: Painter? = null,
    facts: List<String> = emptyList(),
    content: @Composable ColumnScope.() -> Unit,
)
```

```kotlin
DbfCardList {
    DbfCard(
        title = "Overlay-Tools sind keine Lösung",
        onClick = { navController.navigate(OverlayTools) },
    ) {
        Text("Overlay-Tools wirken auf den ersten Blick …")
    }
    DbfCard(
        title = "Anbietervergleich",
        onClick = { navController.navigate(Providers) },
    ) {
        Text("Wir haben nachgefragt und zeigen, …")
    }
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/card_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/card_light.png" alt="Zwei Cards untereinander, jede mit einem Titel und einem kurzen Text" width="360" height="504"></picture></div><figcaption class="example-caption">Zwei Cards in einer Android-App. Beide führen zu einer anderen Seite.</figcaption></figure>

<figure class="example"><div class="example-stage"><picture><source srcset="/android/card-emphasis_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/card-emphasis_light.png" alt="Vier Cards untereinander, verbunden zu einer Fläche" width="360" height="644"></picture></div><figcaption class="example-caption">Betonte Cards (<code>emphasis</code>) in einer Liste, die sie verbindet (<code>joined</code>).</figcaption></figure>

- Ohne `emphasis` ist die Card eine schlichte Card. Grundlage ist `OutlinedCard` aus Material&nbsp;3 mit Ecken ohne Rundung (`RectangleShape`), der Fläche `surfaceRaised` und dem Rahmen in `border`, 1&#8239;dp stark (`DbfTokens.Sizes.borderHairline`).
- Mit `onClick` führt die Card zu einem Ziel in der App, mit `url` zu einer Adresse im Web; dann bekommt `OutlinedCard` das `onClick`. Beide zusammen sind ein Fehler, ebenso eines der beiden mit `emphasis = true`.
- Die Adresse aus `url` öffnet der `UriHandler`, wie bei `DbfLink`. Hinter dem Titel steht dann das Symbol des Systems für „Im Browser öffnen“.
- Material zeichnet Schatten weich (`elevation`). Die Card setzt `elevation` auf 0&#8239;dp und zeichnet ihren Schatten selbst, mit `Modifier.drawBehind` vor der Card. Der Schatten ist ein Rechteck in `shadow`, um `DbfTokens.Sizes.shadowOffset` (4&#8239;dp) nach rechts unten versetzt. Jede Card in einer Liste ohne `joined` hat ihn, auch eine betonte. Deren Schatten hat die Farbe `emphasisShadow`.
- Führt die Card zu einem Ziel, wird ihr Schatten unter einem Zeiger, beim Drücken und mit dem Fokus `shadowOffsetHover` (8&#8239;dp) tief. Ihr Rahmen nimmt dann die Farbe `link` an. Beim Drücken und mit dem Fokus wird er zudem 2&#8239;dp breit (`DbfTokens.Sizes.borderControl`). Die Zustände liest die Card aus ihrer `interactionSource`.
- Mit mehr Kontrast nimmt die Card ihre Farben aus `LightRolesMoreContrast` oder `DarkRolesMoreContrast` (siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)). Ihr Rahmen in `border` ist dann deutlicher, wie im Web, und unter einem Zeiger ist er 2&#8239;dp breit. Im dunklen Modus bekommen dann auch betonte Cards einen Rahmen in der Farbe `border` der Seite, im hellen Modus einen in ihrer eigenen Farbe `surfaceEmphasis`. Ab Android&nbsp;14 nennt `UiModeManager.getContrast()` die Einstellung des Geräts, und von einer Änderung erfährt die App über `addContrastChangeListener`.
- In der App bekommt die ganze Card den Fokus. Hat sie ihn, etwa über eine Tastatur, wird ihr Schatten ebenso tief und ihr Rahmen 2&#8239;dp breit. Zudem zeigt sie denselben Fokusrahmen wie im Web, aber um die ganze Card: eine Linie in `focusInner` von 3&#8239;dp (`DbfTokens.Sizes.focusOutline`) mit einem Saum in `focusOuter` bis 6&#8239;dp (`DbfTokens.Sizes.focusHalo`). Der Fokusrahmen ersetzt die getönte Schicht (<span lang="en">state layer</span>), die Material im Fokus über eine Card legt. Diese Schicht hebt sich zu wenig ab.
- Mit `emphasis = true` ist die Card eine betonte Card: `Card` mit Ecken ohne Rundung (`RectangleShape`), der Fläche `surfaceEmphasis` und der Schrift `emphasisText`, ohne Rahmen. Sie setzt `LocalDbfSurface` auf `DbfSurface.Emphasis`, damit Links in ihrem Text die Farbe des betonten Bands bekommen.
- Der Titel ist eine Überschrift (`Modifier.semantics { heading() }`) in der Größe `textSizeLead`. TalkBack liest eine Card, die zu einem Ziel führt, als ein Element, mit Titel und Text. Ob TalkBack den Titel dabei als Überschrift anbietet, ist auf einem Gerät noch zu prüfen.
- Mit `signInRequired = true` steht hinter dem Titel das Schloss, wie bei `DbfLink`.
- Ein `image` steht nur in einer schlichten Card, oben und so breit wie sie, im Format 16&#8239;:&#8239;9 (`Modifier.aspectRatio(16f / 9f)`, `ContentScale.Crop`). Es hat keine Beschreibung (`contentDescription = null`). Die `facts` stehen am unteren Rand der Card.
- `DbfCardList` ordnet die Cards in Spalten, nach denselben Regeln wie im Web. Die Breiten, ab denen sie Spalten öffnet, sind `DbfTokens.Sizes.containerCardsTwo`, `containerCardsThree` und `containerCardsFour`: 608, 928 und 1.152&#8239;sp, also 38, 58 und 72&#8239;rem. Bei großer Schrift braucht jede Spalte mehr Platz. Android vergrößert Werte ab 100&#8239;sp aber nicht. Darum misst die Liste ihre Breite an der Größe, die Fließtext auf dem Gerät hat. Mit `joined = true` verbindet sie betonte Cards mit Fugen von 4&#8239;dp (`DbfTokens.Sizes.space1`), ohne Schatten. Sonst stehen die Cards 24&#8239;dp auseinander (`space6`), jede mit ihrem Schatten. `joined` mit Cards ohne `emphasis` ist ein Fehler.
- Der Innenabstand ist 24&#8239;dp (`layoutCardNarrow`), ab 38&#8239;rem Breite der Liste 32&#8239;dp (`layoutCard`), unter `containerNarrow` (320&#8239;sp) 16&#8239;dp (`space4`) und unter `containerNarrowest` (160&#8239;sp) 8&#8239;dp (`space2`). Die Schrift ist in `sp` gesetzt, die Card hat keine feste Höhe.

## Schnittstelle: SwiftUI

```swift
DbfCardList {
    DbfCard(
        "Overlay-Tools sind keine Lösung",
        destination: overlayTools
    ) {
        Text("Overlay-Tools wirken auf den ersten Blick …")
    }
    DbfCard("Anbietervergleich", destination: providers) {
        Text("Wir haben nachgefragt und zeigen, …")
    }
}
```

```swift
public struct DbfCardList<Content: View>: View {
    public init(
        isJoined: Bool = false,
        @ViewBuilder content: () -> Content
    )
}

public struct DbfCard<Content: View>: View {
    public init(
        _ title: LocalizedStringKey,
        isEmphasized: Bool = false,
        destination: URL? = nil,
        isSignInRequired: Bool = false,
        image: Image? = nil,
        facts: [LocalizedStringKey] = [],
        @ViewBuilder content: () -> Content
    )
}
```

- Ohne `isEmphasized` ist die Card eine schlichte Card. Mit `destination` führt sie zu einem Ziel: Sie baut dann auf `Link` auf und öffnet das Ziel über `openURL`, wie `DbfLink`. `destination` mit `isEmphasized: true` ist ein Fehler. Die ganze Card ist die Trefferfläche. VoiceOver liest Titel und Text als ein Element (`.accessibilityElement(children: .combine)`), das als Link gilt. Ob der Titel dabei im Rotor unter den Überschriften erscheint, ist auf einem Gerät noch zu prüfen.
- Führt `destination` aus der App ins Web, steht hinter dem Titel das Symbol des Systems für „Im Browser öffnen“, wie bei `DbfLink`.
- Den scharfen Schatten zeichnet der Hintergrund: `surfaceRaised.shadow(.drop(color: shadow, radius: 0, x: offset, y: offset))`. Mit dem Radius 0 hat er keine Unschärfe. Der Rahmen in `border` liegt als `.overlay` mit `strokeBorder` darüber. Mit „Kontrast erhöhen“ (`colorSchemeContrast == .increased`) nimmt die Card ihre Farben aus `LightRolesMoreContrast` oder `DarkRolesMoreContrast` (siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)). Der Rahmen ist dann deutlicher, wie im Web, und unter dem Zeiger ist er 2&#8239;pt breit. Im dunklen Modus bekommen dann auch betonte Cards einen Rahmen in der Farbe `border` der Seite, im hellen Modus einen in ihrer eigenen Farbe `surfaceEmphasis`. Jede Card in einer Liste ohne `isJoined` hat den Schatten, auch eine betonte. Deren Schatten hat die Farbe `emphasisShadow`.
- Führt die Card zu einem Ziel, wird ihr Schatten unter dem Zeiger am iPad (`.onHover`), beim Drücken und mit dem Fokus doppelt so tief. Ihr Rahmen nimmt dann die Farbe `link` an. Beim Drücken und mit dem Fokus wird er zudem 2&#8239;pt breit (`DbfTokens.Sizes.borderControl`).
- Mit `isEmphasized: true` ist die Card eine betonte Card und setzt `dbfSurface` auf `.emphasis`, damit Links in ihrem Text die Farbe des betonten Bands bekommen.
- Führt die Card nicht zu einem Ziel, bekommt ihr Titel `.accessibilityAddTraits(.isHeader)`.
- Mit einer Tastatur, etwa am iPad oder über die Tastatursteuerung, zeichnet das System den Fokusrahmen um die Card.
- Die Fläche ist immer deckend, nie <span lang="en">Liquid Glass</span>.
- Mit `isSignInRequired: true` steht hinter dem Titel das Schloss, wie bei `DbfLink`.
- Ein `image` steht nur in einer schlichten Card, oben und so breit wie sie, im Format 16&#8239;:&#8239;9 (`.aspectRatio(16 / 9, contentMode: .fill)`, `.clipped()`). VoiceOver überspringt es (`.accessibilityHidden(true)`). Die `facts` stehen am unteren Rand der Card.
- `DbfCardList` ordnet die Cards in einem `Grid`, mit Spalten nach denselben Regeln wie im Web. Mit `isJoined: true` verbindet sie betonte Cards, sonst stehen die Cards mit Abstand. Schrift, Abstände und die Breiten, ab denen sich Spalten öffnen (`DbfTokens.Sizes.containerCardsTwo`, `containerCardsThree` und `containerCardsFour`), wachsen mit <span lang="en">Dynamic Type</span>, Abstände und Breiten über `@ScaledMetric(relativeTo: .body)`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-raised` (über `roles-raised`) | Fläche der schlichten Card |
| `--dbf-color-role-border` | Rahmen der schlichten Card, auf Papier der Rahmen jeder Card. Mit mehr Kontrast bekommen im dunklen Modus auch betonte Cards diesen Rahmen. Die Liste reicht ihnen dafür die Farbe weiter, die Linien auf der Seite haben. |
| `--dbf-color-role-shadow` | Schatten der schlichten Card. Bei betonten Cards setzt `roles-emphasis` hier `emphasis-shadow` ein. |
| `--dbf-color-role-emphasis-shadow` | Schatten der betonten Card, die mit Abstand steht: Neutral 200, im dunklen Modus Blau 800 |
| `--dbf-color-role-surface-emphasis`, `--dbf-color-role-emphasis-text`, `--dbf-color-role-emphasis-link` (über `roles-emphasis`) | Fläche der betonten Card, im hellen Modus auch ihr Rahmen bei mehr Kontrast; Schrift und Links darauf |
| `--dbf-color-role-text-muted` | Angaben |
| `--dbf-color-role-text`, `--dbf-color-role-heading`, `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Text und Titel der schlichten Card. Bei einer Card mit Link hat der Rahmen unter dem Mauszeiger, beim Drücken und mit dem Fokus die Farbe `link`. |
| `--dbf-shadow-offset`, `--dbf-shadow-offset-hover` (in den Apps `DbfTokens.Sizes.shadowOffset` und `DbfTokens.Sizes.shadowOffsetHover`) | Tiefe des Schattens: 4&#8239;px normal, bei einer Card mit Link 8&#8239;px unter dem Mauszeiger, beim Drücken und mit dem Fokus |
| `--dbf-border-hairline` | Rahmen, auch in den Kontrastmodi und auf Papier |
| `--dbf-border-control` | Rahmen einer Card mit Link beim Drücken und mit dem Fokus, bei mehr Kontrast und in den Kontrastmodi auch unter dem Mauszeiger |
| `--dbf-layout-card-narrow`, `--dbf-layout-card` | Innenabstand, 24 und 32&#8239;px |
| `--dbf-space-4`, `--dbf-space-2` | Innenabstand in schmalen Listen, 1 und 0,5&#8239;rem |
| `--dbf-container-cards-two`, `--dbf-container-cards-three`, `--dbf-container-cards-four` (in den Apps `DbfTokens.Sizes.containerCardsTwo`, `containerCardsThree` und `containerCardsFour`) | Breiten der Liste, ab denen sie zwei, drei und vier Spalten öffnet: 38, 58 und 72&#8239;rem. Container-Abfragen können keine CSS-Variablen lesen: Tailwind schreibt die Werte in die Abfragen (`@variant @cards-two`). |
| `--dbf-container-narrow`, `--dbf-container-tight` (in den Apps `DbfTokens.Sizes.containerNarrow` und `containerNarrowest`) | Breiten der Liste, unter denen die Wörter näher an den Rand rücken: 20 und 12&#8239;rem, in den Apps 20 und 10&#8239;rem |
| `--dbf-space-1`, `--dbf-space-6` | Fugen zwischen verbundenen Cards und Abstand zwischen den übrigen |
| `--dbf-space-3` | Abstand zwischen Titel und Text |
| `--dbf-text-size-lead`, `--dbf-text-line-height-lead` | Größe und Zeilenabstand des Titels |
| `--dbf-text-measure-reading` | Lesebreite des Textes |
| `--dbf-motion-duration-quick` | Übergang des Schattens |
| `DbfTokens.Sizes.focusOutline`, `DbfTokens.Sizes.focusHalo` | Fokusrahmen um die ganze Card in Android-Apps |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Link](/komponenten/link) – der Titel einer Card, die zu einer anderen Seite führt, ist ein Link, mit allen Regeln für Links
- [Collection](/komponenten/collection){lang=en} – alle Beiträge, Termine oder Projekte in einer Liste
- [Verzeichnis](/digital/bausteine#verzeichnis-entry-list) – viele Links mit einer kurzen Beschreibung, ruhiger als Cards
- [Carousel](/komponenten/carousel){lang=en} – zeigt Bilder oder schlichte Cards nacheinander an derselben Stelle
- [Schritte](/digital/bausteine#schritte-steps) – für Abläufe, deren Reihenfolge zählt
- [Band](/digital/bausteine#band-band-band-calm-band-emphasis-band-without-ring) – für eine einzelne Botschaft mit Aufruf
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Pickering (2018): [Cards](https://inclusive-components.design/cards/){lang=en}. <span lang="en">Inclusive Components</span>.
- Laubheimer (2016): [Cards: UI-Component Definition](https://www.nngroup.com/articles/cards-component/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Roselli (2020): [Block Links, Cards, Clickable Regions, Rows, Etc.](https://adrianroselli.com/2020/02/block-links-cards-clickable-regions-etc.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 1.4.11 [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.4.4 [Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html){lang=en}.
- Google (2026): [Card](https://developer.android.com/develop/ui/compose/components/card){lang=en} – Cards in Jetpack Compose.
- Forschungsbericht „<span lang="en">Human design vs. AI slop</span>“ dieses Design-Systems (2026): Abschnitt 3.1, Merkmale 2, 11 und 14, `research/human-design-vs-ai-slop.md`.

Die Zeichnungen auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) gemacht.
