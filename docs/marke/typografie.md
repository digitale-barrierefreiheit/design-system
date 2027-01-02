---
title: Typografie
description: Facit auf Papier, Inter am Bildschirm – Schriftgrößen, Zeichen, die sich nicht verwechseln lassen, Zeilenlänge, Hervorhebung und Silbentrennung.
---

# Typografie

<p class="lead">Wir drucken in Facit und zeigen am Bildschirm Inter. Beide Schriften folgen denselben Regeln, damit sie wie eine Stimme klingen.</p>

## Zwei Schriften: Papier und Bildschirm

Die Regel ist einfach: Was auf Papier gedruckt wird, steht in **Facit**. Was auf einem Bildschirm erscheint, steht in **Inter**.

Für Drucksachen bleibt Facit die erste Wahl. Hast du als Autorin, Autor oder Redaktion keine Lizenz für Facit, darfst du auch im Druck Inter verwenden. Dann gelten für Inter dieselben Regeln wie am Bildschirm, auch die Varianten `cv05` und `cv08`.

Facit gehört also in Flyer, Berichte, Briefe, Bücher und in die PDF-Dateien dieser Drucksachen. Inter gehört in Website, Apps, Präsentationen, Newsletter, E-Books, Videos, Bilder für soziale Medien, Banner und GIFs. Das gilt auch, wenn ein Bild oder Video nur einmal erzeugt wird und danach fest ist.

Der Grund ist die Lizenz. Facit beziehen wir über Adobe Fonts. Das erlaubt Druck und PDF, aber kein Einbinden in Websites und Apps. Nutzen können die Schrift nur Personen mit unserem Creative-Cloud-Abo, und in Werkzeuge wie Canva darf sie nicht hochgeladen werden. Inter steht unter einer freien Lizenz (SIL Open Font License). Jede Person darf sie in jedem Werkzeug verwenden, und wir liefern sie von unserem eigenen Server aus.

Beide Schriften haben dieselben Schriftschnitte: Regular (400) für Text, Semibold (600) für Hervorhebung und Bedienelemente, Bold (700) für Überschriften. Extrabold (800) gibt es nur für große Schlagzeilen.

## Inter: Zeichen, die man nicht verwechselt

In vielen Schriften sehen das große „I“, das kleine „l“ und die Ziffer „1“ fast gleich aus. Für Menschen mit Seheinschränkungen oder Legasthenie ist das eine echte Hürde. Kleine Unterschiede in der Form, etwa ein Bogen am „l“, verringern nachweislich Lesefehler (Beier und Larson 2010). Die Norm DIN 1450 verlangt deshalb klar unterscheidbare Zeichen.

Inter hat dafür eingebaute Varianten. Am Bildschirm schalten wir überall zwei davon ein:

- `cv05` gibt dem kleinen „l“ einen Bogen am Fuß.
- `cv08` gibt dem großen „I“ Querstriche oben und unten.

<figure class="example">
  <div class="example-stage">
    <div class="stack">
      <p class="lead" style="font-feature-settings: normal">Illegal 1Il – ohne die Varianten</p>
      <p class="lead">Illegal 1Il – mit cv05 und cv08</p>
    </div>
  </div>
  <figcaption class="example-caption">Oben Inter ohne Varianten: „I“, „l“ und „1“ sind kaum zu unterscheiden. Unten mit unseren Einstellungen: „l“ mit Bogen, „I“ mit Querstrichen.</figcaption>
</figure>

```css
body {
  /* "cv05" 1, "cv08" 1 */
  font-feature-settings:
    var(--dbf-font-feature-screen-text);
}
```

Das obere Beispiel schaltet die Varianten nur zur Vorführung aus. In echten Gestaltungen schaltest du sie nie aus.

Für Codes, IBANs, Mitgliedsnummern und Eingabefelder für solche Kennungen kommen zwei Einstellungen dazu:

- `zero`: Die Null bekommt einen Schrägstrich und ist vom „O“ zu unterscheiden.
- `tnum`: Alle Ziffern sind gleich breit und stehen sauber untereinander.

Das Token dafür heißt `--dbf-font-feature-screen-data`, die Klasse dazu `.identifier`. In Tabellen bekommen nur Spalten mit Zahlen gleich breite Ziffern: Ihre Zellen haben die Klasse `.numeric` und stehen rechtsbündig. In diesem Handbuch bekommen rechtsbündige Spalten (`---:`) die Klasse von selbst. Im Fließtext und in Spalten mit Wörtern bleiben die Ziffern unterschiedlich breit (proportional). Denn in Inter macht `tnum` auch den Bindestrich und den Doppelpunkt so breit wie eine Ziffer, und Wörter wie „Fast-Schwarz“ fallen auseinander.

`zero` und `tnum` gelten auch für ein Passwort, das gerade zu sehen ist (siehe [Password Field](/komponenten/password-field)). In einem [Code Field](/komponenten/code-field) hat die Null dagegen keinen Schrägstrich, denn dort stehen nur Ziffern und nie ein „O“.

Nie verwendest du die Stilsätze `ss02` und `ss04` von Inter. Sie ändern „l“ und „I“ ähnlich, tauschen aber zusätzlich das ß gegen eine ungewohnte Form aus.

In Grafik- und Videowerkzeugen stellst du dieselben Varianten ein, wenn das Werkzeug OpenType-Funktionen anbietet. Werkzeuge ohne diese Einstellung, etwa PowerPoint, zeigen Inter ohne die Varianten. Für Microsoft&nbsp;365 bauen wir deshalb eine eigene Schriftdatei, in der „l“ und „I“ von Anfang an die deutlichen Formen haben. Wir verwenden sie, sobald sie in PowerPoint unter Windows und auf dem Mac funktioniert hat. Bis dahin sind die einfachen Formen in Ordnung.

## Schriftgrößen am Bildschirm

Fließtext ist 18&#8239;px groß, das sind 1,125&#8239;rem. Außer rechtlichen Fußnoten (15&#8239;px) ist kein Text kleiner als 16&#8239;px. Größe und Abstand helfen Menschen mit Seheinschränkungen und Legasthenie mehr als jede besondere Schrift (Legge und Bigelow 2011; Rello und andere 2016).

Wer größere Schrift braucht, vergrößert sie im Browser. Darum muss jede Seite auch mit doppelt so großer Schrift funktionieren.

Eine App kann in ihren eigenen Einstellungen eine größere Schrift anbieten. Diese Wahl kommt zur Schriftgröße des Geräts hinzu und ersetzt sie nie. Wer auf dem Gerät große Schrift eingestellt hat, sieht in der App also dieselbe oder eine noch größere. Auch die europäische Norm EN&nbsp;301&nbsp;549 verlangt, dass Apps solchen Einstellungen folgen (Abschnitt&nbsp;11.7).

Große Überschriften wachsen mit der Breite des Bildschirms. Wer im Browser die Schrift vergrößert, vergrößert auch die Überschriften, meist aber weniger stark als den Fließtext.

| Stufe | Größe schmal bis breit | Zeilenhöhe | Wofür |
| --- | --- | ---: | --- |
| `display` | 44 bis 88&#8239;px | 1,05 | Schlagzeilen von Kampagnen |
| `h1` | 38 bis 64&#8239;px | 1,15 | Seitentitel |
| `h2` | 30 bis 44&#8239;px | 1,15 | Abschnitte |
| `h3` | 22 bis 28&#8239;px | 1,15 | Unterabschnitte |
| `lead` | 22&#8239;px | 1,45 | Vorspann, Überschrift 4 in Semibold |
| `body` | 18&#8239;px | 1,55 | Fließtext |
| `small` | 16&#8239;px | 1,55 | Bildunterschriften, Quellen, Beschriftungen |
| `fine` | 15&#8239;px | 1,55 | Nur rechtliche Fußnoten, nie an Bedienelementen |

Die WCAG schreiben keine kleinste Schriftgröße vor. Die europäische Norm EN&nbsp;301&nbsp;549 empfiehlt seit 2026 in einer Anmerkung, dass die Kleinbuchstaben auch im kleinsten Text mindestens 8&#8239;px hoch sind. In Inter sind sie bei 15&#8239;px 8,2&#8239;px hoch, bei 14&#8239;px nur 7,6&#8239;px. Darum sind rechtliche Fußnoten 15&#8239;px groß, das sind 0,9375&#8239;rem.

Inter passt ihre Formen von selbst der Größe an. Ab 32&#8239;px zeigt sie die Formen für große Größen (Inter Display): Die Buchstaben stehen etwas enger und wirken ruhiger. PowerPoint wechselt die Formen nicht von selbst. Auf Folien hat deshalb auch große Schrift die Formen für Text.

<figure class="example">
  <div class="example-stage">
    <p class="visually-hidden">Schriftmuster: Seitentitel (h1), Abschnitt (h2), Unterabschnitt (h3), Zwischentitel (h4), Vorspann und Fließtext.</p>
    <div class="stack" aria-hidden="true">
      <h1>Seitentitel</h1>
      <h2>Abschnitt</h2>
      <h3>Unterabschnitt</h3>
      <h4>Zwischentitel in Semibold</h4>
      <p class="lead">Der Vorspann fasst in ein oder zwei Sätzen zusammen, worum es geht.</p>
      <p>Fließtext steht in 18&#8239;px mit großzügiger Zeilenhöhe. Eine Zeile hat höchstens etwa 70 Zeichen, damit das Auge den Anfang der nächsten Zeile leicht findet.</p>
    </div>
  </div>
  <figcaption class="example-caption">Die Stufen <code>h1</code> bis <code>body</code>; diese Bildunterschrift steht in <code>small</code>. Screenreader lesen statt des Musters eine kurze Beschreibung vor.</figcaption>
</figure>

```html
<div class="stack">
  <h1>Seitentitel</h1>
  <h2>Abschnitt</h2>
  <h3>Unterabschnitt</h3>
  <h4>Zwischentitel in Semibold</h4>
  <p class="lead">Der Vorspann fasst …</p>
  <p>Fließtext steht in 18 px …</p>
</div>
```

### Lange Wörter in Überschriften

Hat jemand die Schrift auf dem Smartphone verdoppelt, passen von einem Titel in der üblichen Größe nur acht oder neun Buchstaben in eine Zeile. Viele deutsche Wörter würden mittendrin umbrechen. In so schmalen Fenstern, unter 20&#8239;rem Breite, ist der Titel einer Seite auf Websites deshalb kleiner. Ab 390&#8239;px Bildschirmbreite bleibt so auch ein Wort wie „Präsentationen“ ganz.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">In üblicher Größe</p><div class="demo-column-window demo-phone-with-large-text demo-column-usual-headings stack"><p class="example-page-title">Typografie</p><p class="example-section-title">Schriftgrößen</p><p>Der Text bleibt gleich groß.</p></div></div><div class="demo-column stack"><p class="example-side-title">In kleinerer Größe</p><div class="demo-column-window demo-phone-with-large-text stack"><p class="example-page-title">Typografie</p><p class="example-section-title">Schriftgrößen</p><p>Der Text bleibt gleich groß.</p></div></div></div></div><figcaption class="example-caption">Dieselbe Seite auf einem Smartphone mit doppelter Textgröße, zuerst in der üblichen Größe, dann kleiner.</figcaption></figure>

In Fenstern unter 20&#8239;rem Breite werden auch die Überschriften unter dem Titel und der Vorspann kleiner. Sonst wäre die Überschrift eines Abschnitts größer als der Titel der Seite. Wie groß jede Stufe dort höchstens ist, hängt von der Breite des Fensters ab:

| Stufe | Höchstens | Nie kleiner als |
| --- | --- | --- |
| `display` | 15&#8239;% der Fensterbreite | 1,6875&#8239;rem |
| `h1` | 12&#8239;% der Fensterbreite | 1,5&#8239;rem |
| `h2` | 10,5&#8239;% der Fensterbreite | 1,25&#8239;rem |
| `h3` | 9&#8239;% der Fensterbreite | 1,125&#8239;rem, so groß wie Fließtext |
| `h4` und `lead` | 9&#8239;% der Fensterbreite | 1,125&#8239;rem, so groß wie Fließtext |

Auch die großen Ziffern von [Kennzahlen](/digital/bausteine#kennzahlen-key-figures) und [Schritten](/digital/bausteine#schritte-steps) werden in so schmalen Fenstern nie größer als `display`.

Die Untergrenze („Nie kleiner als“) ist nötig, weil das Fenster für den Browser schmaler wird, wenn jemand die ganze Seite vergrößert. Hinge die Größe nur vom Fenster ab, würden Überschriften dabei nicht mitwachsen. Die WCAG verlangen, dass sich Text auf das Doppelte vergrößern lässt (Erfolgskriterium 1.4.4).

## Zeilen und Absätze

- Eine Textzeile ist höchstens 34&#8239;em breit. Das sind in Inter etwa 70 Zeichen. Die WCAG erlauben höchstens 80. Die Einheit `ch` taugt dafür nicht: In Inter ergeben `65ch` rund 84 Zeichen.
- Die Zeilenhöhe im Fließtext ist 1,55, in Überschriften 1,15. Im Druck sind es 1,4 und mehr.
- Text ist immer linksbündig mit freiem rechtem Rand. Blocksatz verwenden wir nie, auch nicht im Druck. Er reißt ungleiche Lücken zwischen die Wörter, die besonders Menschen mit Legasthenie stören.
- Zentriert stehen höchstens drei kurze Zeilen, etwa ein Titel auf einem Umschlag.
- Jeder Text muss es aushalten, wenn Menschen Zeilenhöhe, Buchstaben- und Wortabstände selbst vergrößern (WCAG 1.4.12). Was Text enthält, hat deshalb keine feste Höhe.

## Hervorheben

- Wichtige Wörter setzt du in **Semibold**. Fett ist die Hervorhebung, die die British Dyslexia Association empfiehlt. Auf Folien nimmst du Fett statt Semibold (siehe [Schriftgrößen auf Folien](/digital/praesentationen#schriftgroßen)).
- Kursiv ist keine Hervorhebung. Kursive Schrift ist für Menschen mit Legasthenie schwerer zu lesen (Rello und Baeza-Yates 2013). Wir verwenden sie nur für Werktitel und fremdsprachige Begriffe, höchstens einen Satz lang. In Texten aus einem [Rich Text Editor](/komponenten/rich-text-editor) stehen Werktitel in Anführungszeichen, denn „Kursiv“ gibt es dort nicht.
- Großbuchstaben gibt es nur für kurze Beschriftungen mit höchstens drei Wörtern, mit etwas mehr Buchstabenabstand. In Fenstern unter 20&#8239;rem Breite fällt dieser Abstand weg, damit mehr lange Wörter in eine Zeile passen. Ganze Sätze in Großbuchstaben liest man langsamer, weil die Wortbilder fehlen. Schreib den Text normal und lass die Großbuchstaben per CSS (`text-transform`) entstehen. Dann bleibt er für Suche und Übersetzung normal geschrieben, und eine andere Gestaltung braucht keinen neuen Text. Manche Browser geben die Großbuchstaben trotzdem an Screenreader weiter. Darum steht dort immer ein ganzes Wort, nie eine Abkürzung.
- Unterstrichen ist nur, was man anklicken kann: Links und leise Buttons. Eine Unterstreichung zur Betonung halten viele für einen Link. Die einzige Ausnahme ist die [Markierung](/digital/bausteine#markierung) auf Papier und in den Kontrastmodi: Dort fehlt ihre Farbfläche, und eine kräftige Linie unter den Wörtern tritt an ihre Stelle.

## Facit auf Papier

### Schriftgrößen

Die Größen richten sich nach dem Produkt und den Menschen, die es lesen. Grundlage sind DIN 1450 und die Empfehlungen des Deutschen Blinden- und Sehbehindertenverbands (DBSV).

| Produkt | Fließtext | Zeilenabstand |
| --- | --- | --- |
| Berichte, Briefe, offizielle Dokumente | 11,5&#8239;pt | 140 bis 150&#8239;% |
| Flyer und Material für Menschen mit Seheinschränkungen | 14&#8239;pt | 150&#8239;% |
| Leichte Sprache | 16&#8239;pt | 150&#8239;% |
| Großdruck | 18&#8239;pt, nie unter 16&#8239;pt | 150&#8239;% |
| Fußnoten | 9&#8239;pt | – |

Großdruck hat ein eigenes Layout auf A4. Eine A5-Seite einfach auf A4 zu vergrößern, ist kein Großdruck.

### Facit etwas größer setzen

Facit hat kleinere Kleinbuchstaben als Inter. Bei gleicher Punktgröße wirkt Facit etwa 9&#8239;% kleiner. Wenn Drucksache und Bildschirmfassung gleich groß wirken sollen, setzt du Facit deshalb um den Faktor 1,09 größer. Aus 11&#8239;pt in Inter werden zum Beispiel 12&#8239;pt in Facit.

### Das kleine l austauschen

Auch in Facit sehen das große „I“ und das kleine „l“ fast gleich aus. Facit hat ein zweites „l“ mit Bogen (`l.alt`), schaltet es aber nicht von selbst ein. Setze es überall ein, wo du Facit verwendest: in Überschriften, Fließtext, Tabellen, Bildunterschriften und Formularen. So hat das „l“ auch auf Papier einen Bogen, wie in Inter am Bildschirm. Das Logo bleibt, wie es ist. In InDesign geht das so:

1. Öffne „Suchen/Ersetzen“ und wähle den Reiter „Glyphe“.
2. Suche das „l“ aus Facit und ersetze es durch `l.alt`.
3. Speichere die Abfrage unter einem Namen. InDesign bietet sie dann in jedem Dokument an.
4. Führ die Abfrage vor jedem Export als PDF noch einmal aus. Sonst steht in neuem Text das „l“ ohne Bogen.
5. Prüf das fertige PDF: Kopierst du ein Wort mit „l“, muss ein normales „l“ herauskommen. Sonst lesen Screenreader das Wort falsch.

In Word lässt sich das zweite „l“ nicht einstellen. Welche Schrift die Vorlagen für Word bekommen, legen wir fest, wenn wir diese Vorlagen bauen.

Codes, Kennungen und Passwörter setzt du im Druck nicht in Facit, sondern in einer Schrift mit klar unterscheidbaren Zeichen.

### Fehlende Zeichen

Facit fehlen zwei Zeichen, die wir im Deutschen brauchen:

- das große ẞ. Setze deshalb keine Großbuchstaben-Zeilen in Facit, die ein ß enthalten, etwa „STRASSE“.
- das schmale geschützte Leerzeichen (U+202F) zwischen Zahl und Einheit oder in „z.&#8239;B.“. Nimm in InDesign stattdessen das Achtelgeviert oder Sechstelgeviert und verhindere dort den Zeilenumbruch.

Word ersetzt fehlende Zeichen still durch eine andere Schrift. Prüfe Vorlagen deshalb an diesen Stellen.

### Silbentrennung im Druck

InDesign darf im Fließtext trennen, aber zurückhaltend: nur Wörter ab 7 Buchstaben, mindestens 3 Buchstaben vor und nach der Trennung, höchstens 2 Trennungen untereinander. Überschriften werden nicht getrennt. Texte in Leichter Sprache werden nie automatisch getrennt. Lange Wörter gliederst du dort mit Bindestrich („Bundes-Tag“), nie mit Mediopunkt (siehe [Leichte Sprache](/marke/sprache#leichte-sprache)).

## Silbentrennung am Bildschirm

Am Bildschirm bleiben Wörter ganz, so wie auf unserer Website. Der Browser trennt nicht automatisch. Nur in sehr schmalen Fenstern, etwa auf einem Smartphone mit doppelter Textgröße, bricht ein zu langes Wort zwischen zwei Buchstaben um. Sonst liefe es aus dem Bild. Passt ein langes Wort nicht in die Zeile, bekommt es mehr Platz: weniger Spalten oder eine kleinere Schriftgröße (siehe [Lange Wörter in Überschriften](#lange-wörter-in-überschriften)). Erst wenn beides nicht geht, etwa in der ersten Spalte einer breiten Tabelle, hilft ein weiches Trennzeichen (`&shy;`). Du setzt es zwischen die Teile eines zusammengesetzten Worts, zum Beispiel `Handlungs&shy;empfehlungen`.

In Buttons, Links und Überschriften setzt du nie ein weiches Trennzeichen. Dort nimmst du auf Websites eine Klasse, mit der das CSS den Trennstrich zeichnet (siehe [Trennstelle in langen Wörtern](/digital/bausteine#trennstelle-word-joint)). Ein weiches Trennzeichen würde in den Namen des Elements geraten. Screenreader lesen diesen Namen vor, und die Sprachsteuerung muss ihn wiedererkennen.

Dass Wörter am Bildschirm ganz bleiben, hat zwei Gründe. Die automatische Trennung der Browser (`hyphens: auto`) ist im Deutschen ungleichmäßig. Und ganze Wörter lesen sich mit Screenreader, Braillezeile und bei Legasthenie leichter. Setze auch weiche Trennzeichen sparsam: Manche Kombinationen aus Screenreader und Braillezeile zeigen sie an.

In Apps für Android und iOS gibt es eine Ausnahme. Ist ein Wort länger als eine ganze Zeile, trennt es das Gerät automatisch und setzt einen Trennstrich. Das gilt für jeden Text, vom Titel bis zum Hilfetext. Alle anderen Wörter bleiben auch in diesen Apps ganz. Als Titel ist „Behindertengleichstellungsgesetzes“ fast doppelt so breit wie die Textspalte auf einem Smartphone. Mit doppelter Textgröße passt es auch im Fließtext nicht in eine Zeile. Ohne Trennstrich sähe niemand, dass das Wort in der nächsten Zeile weitergeht.

Wo das Wort getrennt wird, entscheidet das Gerät nach den Regeln der Sprache. In Adressen, Nummern und Codes steht nie ein Trennstrich, der nicht dazugehört. Sonst tippt ihn jemand mit ab.

## Eine Serifenschrift für besondere Fälle

Oft heißt es, lange gedruckte Texte lese man in einer Schrift mit Serifen leichter. Die Forschung bestätigt das nicht. Studien finden beim Lesetempo und beim Verstehen keinen Unterschied zwischen Schriften mit und ohne Serifen. Das gilt auf Papier wie am Bildschirm, und eine systematische Übersichtsarbeit kommt zum selben Ergebnis. Entscheidend sind Schriftgröße, Zeilenabstand, Zeilenlänge, eine große x-Höhe (die Höhe der Kleinbuchstaben), ein geringer Kontrast zwischen dicken und dünnen Strichen und Buchstaben, die sich deutlich unterscheiden. Der DBSV empfiehlt für Menschen, die schlecht sehen, sogar serifenlose Schriften für alle Textarten. Lange Texte setzt du deshalb in Facit.

Für besondere Fälle, in denen eine Serifenschrift aus gestalterischen Gründen passt, nehmen wir im Druck und in PDFs **Literata**. Das gilt für Bücher, lange Berichte, redaktionelle Beiträge und Zitate. Literata wurde für langes Lesen auf Bildschirm und Papier entworfen. Ihre Serifen sind kräftig, und ihre x-Höhe ist fast so groß wie die von Facit. Sie steht unter einer freien Lizenz (<span lang="en">SIL Open Font License</span>). Darum dürfen wir sie kostenlos nutzen und in PDFs einbetten, die wir weitergeben.

<figure class="example"><div class="example-stage"><div class="serif-specimen"><p class="serif-specimen-running-head">Kapitel 2</p><p class="serif-specimen-title">Lesen ohne Hürden</p><p>Ein langer Text braucht Ruhe. Die Zeilen sind nicht zu lang, zwischen ihnen bleibt Luft, und die Schrift drängt sich nicht vor. Wer liest, soll den Inhalt bemerken, nicht die Gestaltung. So beschreibt es Beatrice Warde in <cite lang="en">The Crystal Goblet</cite>.</p><p>Literata wurde für solche Texte entworfen, für Bücher auf Papier und am Bildschirm. Ihre Serifen sind kräftig, und auch ihre feinsten Striche bleiben gut sichtbar. Damit das so bleibt, nehmen wir in jeder Größe die Textfassung der Schrift – auch für Titel und Zitate.</p><p class="serif-specimen-folio" aria-hidden="true">15</p></div></div><figcaption class="example-caption">Eine Buchseite in Literata: Titel in Bold, Fließtext in Regular mit 22&#8239;px, ein Werktitel kursiv. Kopfzeile und Seitenzahl stehen in Inter.</figcaption></figure>

### In jeder Größe die Textfassung

Literata hat eigene Fassungen für verschiedene Größen. Ihre Textfassung ist kräftig: Die Grundstriche sind so stark wie bei Facit Regular, die feinsten Striche so stark wie bei Facit Light. Die Grundstriche liegen damit in dem Bereich, den der DBSV für Lesetext empfiehlt. Die Fassungen für große Titel haben dagegen haarfeine Striche. Browser und InDesign wählen sie bei großer Schrift von selbst. Wer schlecht sieht und deshalb die Schrift vergrößert, bekäme so ausgerechnet die feinste Fassung.

<figure class="example"><div class="example-stage"><div class="serif-comparison"><div class="stack"><p class="serif-comparison-word serif-comparison-word-display">Hürden</p><p>Fassung für große Titel</p></div><div class="stack"><p class="serif-comparison-word">Hürden</p><p>Textfassung</p></div></div></div><figcaption class="example-caption">Das Wort „Hürden“ in großer Schrift: zuerst in der Fassung für große Titel mit haarfeinen Strichen, dann in der Textfassung, die in jeder Größe gilt.</figcaption></figure>

Deshalb gilt für Literata:

- Nimm in jeder Größe die Textfassung, auch für Überschriften und Zitate. Die Schriftproben in diesem Handbuch nutzen dafür eine eigene Schriftdatei, die nur die Textfassung enthält. In InDesign und Word installierst du nur „Literata“ und für sehr kleine Schrift „Literata 7pt“, nie „Literata 36pt“ oder „Literata 72pt“.
- Nimm Regular für den Fließtext, Semibold zum Hervorheben und Bold für Überschriften. Light und ExtraLight nimmst du nie. Setze nur kurze Stellen kursiv, etwa Werktitel.
- Setze Fließtext so groß wie in Facit: 11,5&#8239;pt, Fußnoten 9&#8239;pt.
- Nimm die Serifenschrift nie für Bedienelemente, Formulare, Texte in Leichter Sprache, Großdruck oder Texte für Menschen mit Seheinschränkungen. Dort bleiben Facit und Inter, denn der DBSV empfiehlt für Menschen, die schlecht sehen, serifenlose Schriften.

Auf Websites und in Apps bleibt es bei Inter. Nur die Schriftproben in diesem Handbuch zeigen Literata am Bildschirm. Literata enthält kein schmales geschütztes Leerzeichen. In InDesign setzt du dafür das schmale Leerzeichen des Programms.

Belege: Richardson (2022) fasst die Forschung zu Schriften mit und ohne Serifen zusammen. Arditi und Cho (2005) haben Schriften verglichen, die sich nur in den Serifen unterscheiden. Minakata und andere (2023) haben Serifen und Strichkontrast bei Menschen untersucht, die schlecht sehen. Dazu kommen die Empfehlungen des DBSV zur Strichstärke und eigene Messungen im Forschungsbericht „<span lang="en">Serif typeface</span>“. Alle Angaben stehen bei den [Quellen](#quellen).

## Schrift und Farben für Code

Für Programmcode nehmen wir **JetBrains Mono**. Sie steht unter einer freien Lizenz, hat große Kleinbuchstaben und unterscheidet „0“ und „O“ sowie „1“, „l“ und „I“ deutlich.

Die Schrift ist nur für Programmcode da, nicht für Tabellen. Zahlen in Tabellen stehen in Inter mit gleich breiten Ziffern (siehe oben). Neben Inter setzt du Code etwa 10&#8239;% kleiner, denn die Zeichen von JetBrains Mono sind breiter als die von Inter. So braucht Code etwa so viel Platz wie die Wörter daneben. Kleiner als 16&#8239;px wird er nie. Das CSS-Paket bringt die Schrift mit. Es schaltet ihre verbundenen Zeichen ab, die etwa aus `->` einen einzigen Pfeil machen: Code zeigt jedes Zeichen so, wie es getippt wird.

Codebeispiele färben wir so ein, wie es in Programmen für Code üblich ist: Jede Art von Wörtern hat ihre Farbe. Namen aus unserem Design-System bekommen dabei eine eigene. So siehst du auf einen Blick, was von uns kommt und was HTML, Vue, Android oder iOS mitbringen.

Die Tabelle zeigt jede Farbe auf der Fläche von Codebeispielen und nennt ihre [Farbrolle](/marke/farben#farbrollen-farben-nach-ihrer-aufgabe) und ihren Kontrast zu dieser Fläche:

| Wörter | Farbrolle | Hell | Dunkel |
| --- | --- | --- | --- |
| Namen aus unserem Design-System: Klassen, Komponenten, Tokens und Pakete, etwa `button-secondary` und `DbfButton` | `code-own-name` | <code class="code-specimen code-specimen-light code-own-name" aria-hidden="true">DbfButton</code>Blau 700<br>`#11558e`, 7,1&#8239;:&#8239;1 | <code class="code-specimen code-specimen-dark code-own-name" aria-hidden="true">DbfButton</code>Blau 300<br>`#8cc4f0`, 7,6&#8239;:&#8239;1 |
| Schlüsselwörter der Sprache, auch feste Werte, etwa `import` und `true` | `code-keyword` | <code class="code-specimen code-specimen-light" style="color: var(--dbf-color-role-code-keyword)" aria-hidden="true">import</code>Violett 700<br>`#653d9d`, 7,1&#8239;:&#8239;1 | <code class="code-specimen code-specimen-dark" style="color: var(--dbf-color-role-code-keyword)" aria-hidden="true">import</code>Violett 300<br>`#cbb2fb`, 7,6&#8239;:&#8239;1 |
| Elemente, Typen und Funktionen, etwa `button` und `String` | `code-name` | <code class="code-specimen code-specimen-light" style="color: var(--dbf-color-role-code-name)" aria-hidden="true">String</code>Himbeerrot 700<br>`#922c54`, 7,1&#8239;:&#8239;1 | <code class="code-specimen code-specimen-dark" style="color: var(--dbf-color-role-code-name)" aria-hidden="true">String</code>Himbeerrot 300<br>`#f6a9c0`, 7,7&#8239;:&#8239;1 |
| Attribute, Eigenschaften und Parameter, etwa `href` und `font-size` | `code-attribute` | <code class="code-specimen code-specimen-light" style="color: var(--dbf-color-role-code-attribute)" aria-hidden="true">href</code>Braun 700<br>`#79460f`, 7,1&#8239;:&#8239;1 | <code class="code-specimen code-specimen-dark" style="color: var(--dbf-color-role-code-attribute)" aria-hidden="true">href</code>Braun 300<br>`#deb78a`, 7,6&#8239;:&#8239;1 |
| Texte und Zahlen, etwa `"submit"` und `16` | `code-value` | <code class="code-specimen code-specimen-light" style="color: var(--dbf-color-role-code-value)" aria-hidden="true">"submit"</code>Moosgrün 700<br>`#1c5e30`, 7,1&#8239;:&#8239;1 | <code class="code-specimen code-specimen-dark" style="color: var(--dbf-color-role-code-value)" aria-hidden="true">"submit"</code>Moosgrün 300<br>`#96caa0`, 7,6&#8239;:&#8239;1 |

Kommentare stehen in Grau (`text-muted`), alles andere in der Farbe des Fließtexts (`text`). Wer [mehr Kontrast](/marke/farben#mehr-kontrast) eingestellt hat, sieht die fünf Farben der Tabelle eine Stufe dunkler: 800 statt 700. Im dunklen Modus sind sie eine Stufe heller: 200 statt 300.

Diese beiden Beispiele zeigen zusammen alle Farben. Das erste ist eine Regel aus dem CSS-Paket für Zellen mit Zahlen, das zweite eine solche Zelle:

```css
/* Gleich breite Ziffern, rechtsbündig */
.numeric {
  @apply text-end;
  font-variant-numeric: tabular-nums lining-nums;
}
```

```html
<!-- Eine Zelle mit einer Zahl -->
<td class="numeric">96</td>
```

Dabei gilt:

- Unsere Namen stehen auch in Semibold, denn nicht alle Menschen können Blau und Violett unterscheiden.
- Wörter derselben Art haben in jeder Sprache dieselbe Farbe: ein Attribut in HTML, ein <span lang="en">Prop</span> in Vue, ein Parameter in Kotlin und Swift. So kannst du die Beispiele einer Komponente vergleichen.
- Violett, Himbeerrot, Braun und Moosgrün gibt es nur für Code, etwas gedämpft, damit unsere Namen hervortreten.

Alle Farben erreichen auf der Fläche von Codebeispielen mindestens 7&#8239;:&#8239;1, im hellen und im dunklen Modus. Auf Papier bleiben nur die Kommentare grau, alles andere steht in Anthrazit. In einem Kontrastmodus, der die Farben ersetzt, steht der ganze Code in einer Farbe. In Semibold stehen unsere Namen auch dort. Die Farben gliedern den Code. Wer sie nicht sieht, verpasst nichts: Was sie zeigen, steht auch im Code selbst.

In diesem Handbuch steht oben in jedem Codebeispiel die Sprache des Codes, etwa HTML oder CSS. Am Bildschirm steht dort auch der Button „Code kopieren“. Er kopiert den ganzen Code als reinen Text, ohne Farben. Danach steht „Kopiert“ neben dem Button, in schmalen Beispielen darunter. Das Wort bleibt, bis du wieder Code kopierst. Screenreader lesen „Code kopiert“ vor. Bei jedem Button nennen sie die Sprache und den Abschnitt seines Beispiels, etwa „Code kopieren aus dem Beispiel in HTML, Abschnitt ‚Schriftgrößen am Bildschirm‘“. So unterscheidest du die Buttons einer Seite, auch in der Liste aller Buttons, die Screenreader anbieten.

Klappt das Kopieren nicht, erscheint unter dem Button eine Notice: Der Code ist dann schon markiert, und die Notice sagt dir, wie du ihn selbst kopierst. Ohne JavaScript und in Browsern, die Websites nicht in die Zwischenablage schreiben lassen, fehlt der Button. Dann markierst du den Code und kopierst ihn selbst. Auf Papier fehlt der Button ebenfalls.

Passt eine Zeile nicht in das Beispiel, bricht sie um, am Bildschirm wie auf Papier. Sie geht in der nächsten Zeile weiter, zwei Zeichen weiter eingerückt als ihr eigener Anfang. Eine feine Linie vor solchen Zeilen zeigt, dass sie zur Zeile darüber gehören. So siehst du, wo eine Zeile weitergeht, und nichts bleibt verborgen. Du musst nie waagerecht scrollen, auch nicht auf einem Smartphone oder mit vergrößerter Schrift. In sehr schmalen Beispielen, etwa auf einem Smartphone bei 200&#8239;% Textgröße, sind die Zeilen weniger weit eingerückt. So bleibt dem Code auch in tief eingerückten Zeilen fast die Hälfte der Breite des Beispiels. Der Umbruch fügt keinen Zeilenwechsel ein. Kopierst du den Code mit dem Button oder von Hand, bekommst du die Zeilen so, wie sie geschrieben sind, mit allen Einrückungen.

## Quellen

- Beier und Larson (2010): [Design improvements for frequently misrecognized letters](https://doi.org/10.1075/idj.18.2.03bei){lang=en}. <span lang="en">Information Design Journal</span> 18(2).
- Bigelow (2019): [Typeface features and legibility research](https://doi.org/10.1016/j.visres.2019.05.003){lang=en}. <span lang="en">Vision Research</span> 165, 162–172.
- Legge und Bigelow (2011): [Does print size matter for reading? A review of findings from vision science and typography](https://doi.org/10.1167/11.5.8){lang=en}. <span lang="en">Journal of Vision</span> 11(5).
- Rello, Pielot und Marcos (2016): [Make It Big! The Effect of Font Size and Line Spacing on Online Readability](https://doi.org/10.1145/2858036.2858204){lang=en}. CHI 2016, 3637–3648.
- Rello und Baeza-Yates (2013): [Good fonts for dyslexia](https://doi.org/10.1145/2513383.2513447){lang=en}. ASSETS 2013.
- Dyson und Haselgrove (2001): [The influence of reading speed and line length on the effectiveness of reading from screen](https://doi.org/10.1006/ijhc.2001.0458){lang=en}. <span lang="en">International Journal of Human-Computer Studies</span> 54(4), 585–612.
- Tinker (1963): <span lang="en">Legibility of Print</span>.
- Richardson (2022): [The Legibility of Serif and Sans Serif Typefaces: Reading from Paper and Reading from Screens](https://doi.org/10.1007/978-3-030-90984-0){lang=en}. Springer, eine systematische Übersicht.
- Arditi und Cho (2005): [Serifs and font legibility](https://doi.org/10.1016/j.visres.2005.06.013){lang=en}. <span lang="en">Vision Research</span> 45(23), 2926–2933.
- Minakata und andere (2023): [The effect of serifs and stroke contrast on low vision reading](https://doi.org/10.1016/j.actpsy.2022.103810){lang=en}. <span lang="en">Acta Psychologica</span> 232, 103810.
- <span lang="en">British Dyslexia Association</span> (2023): [Dyslexia Style Guide](https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterien 1.4.8 [Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html){lang=en} und 1.4.12 [Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html){lang=en}.
- ETSI, CEN und CENELEC (2026): [<span lang="en">Accessibility requirements for ICT products and services</span> <span class="file-link-details">(PDF, 3,8&#8239;MB)</span>](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf){.file-link}, EN&nbsp;301&nbsp;549 V4.1.1, Abschnitt&nbsp;11.7 „<span lang="en">User preferences</span>“.
- DIN (2024): [DIN 1450:2024-11 Schriften – Leserlichkeit](https://www.dinmedia.de/de/norm/din-1450/384386718).
- DBSV: [leserlich.info](https://www.leserlich.info), besonders [Strichstärke](https://leserlich.info/zeichen/strichstaerke).
- Forschungsbericht „<span lang="en">Serif typeface</span>“ dieses Design-Systems (2026): Abschnitt „<span lang="en">Review 1: thin strokes and stroke contrast</span>“ mit eigenen Messungen, `research/serif-typeface.md`.
- DIN (2025): [DIN SPEC 33429:2025-03 Empfehlungen für Deutsche Leichte Sprache](https://www.dinmedia.de/de/technische-regel/din-spec-33429/387728031).
- Adobe: [Font licensing](https://helpx.adobe.com/fonts/using/font-licensing.html){lang=en}.
- Andersson: [Inter](https://rsms.me/inter/).
- JetBrains: [JetBrains Mono](https://www.jetbrains.com/lp/mono/).
