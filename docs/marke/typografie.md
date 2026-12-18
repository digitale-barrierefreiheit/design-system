---
title: Typografie
description: Facit auf Papier, Inter am Bildschirm – Schriftgrößen, Zeichen, die sich nicht verwechseln lassen, Zeilenlänge, Hervorhebung und Silbentrennung.
---

# Typografie

<p class="lead">Wir drucken in Facit und zeigen am Bildschirm Inter. Beide Schriften folgen denselben Regeln, damit sie wie eine Stimme klingen.</p>

## Zwei Schriften: Papier und Bildschirm

Die Regel ist einfach: Was auf Papier gedruckt wird, steht in **Facit**. Was auf einem Bildschirm erscheint, steht in **Inter** (Entscheidung D&#8209;002).

Für Drucksachen bleibt Facit die erste Wahl. Hast du als Autorin, Autor oder Redaktion keine Lizenz für Facit, darfst du auch im Druck Inter verwenden (Entscheidung D&#8209;025). Dann gelten für Inter dieselben Regeln wie am Bildschirm, auch die Varianten `cv05` und `cv08`.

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
  font-feature-settings: var(--dbf-font-feature-screen-text); /* "cv05" 1, "cv08" 1 */
}
```

Das obere Beispiel schaltet die Varianten nur zur Vorführung aus. In echten Gestaltungen schaltest du sie nie aus.

Für Codes, IBANs, Mitgliedsnummern und Eingabefelder für solche Kennungen kommen zwei Einstellungen dazu:

- `zero`: Die Null bekommt einen Schrägstrich und ist vom „O“ zu unterscheiden.
- `tnum`: Alle Ziffern sind gleich breit und stehen sauber untereinander.

Das Token dafür heißt `--dbf-font-feature-screen-data`, die Klasse dazu `.identifier`. In Tabellen bekommen nur Spalten mit Zahlen gleich breite Ziffern: Ihre Zellen haben die Klasse `.numeric` und stehen rechtsbündig. In diesem Handbuch bekommen rechtsbündige Spalten (`---:`) die Klasse von selbst. Im Fließtext und in Spalten mit Wörtern bleiben die Ziffern unterschiedlich breit (proportional). Denn in Inter macht `tnum` auch den Bindestrich und den Doppelpunkt so breit wie eine Ziffer, und Wörter wie „Fast-Schwarz“ fallen auseinander.

Nie verwendest du die Stilsätze `ss02` und `ss04` von Inter. Sie ändern „l“ und „I“ ähnlich, tauschen aber zusätzlich das ß gegen eine ungewohnte Form aus.

In Grafik- und Videowerkzeugen stellst du dieselben Varianten ein, wenn das Werkzeug OpenType-Funktionen anbietet. Werkzeuge ohne diese Einstellung, etwa PowerPoint, zeigen Inter ohne die Varianten. Das nimmt der Verein hin (Entscheidung D&#8209;037).

## Schriftgrößen am Bildschirm

Fließtext ist 18&#8239;px groß (1,125&#8239;rem). Außer rechtlichen Fußnoten (14&#8239;px) ist kein Text kleiner als 16&#8239;px. Größe und Abstand helfen Menschen mit Seheinschränkungen und Legasthenie mehr als jede besondere Schrift (Legge und Bigelow 2011; Rello und andere 2016).

Große Überschriften wachsen mit der Breite des Bildschirms. Sie bleiben dabei an die Schriftgröße des Browsers gebunden, damit eine Vergrößerung auf 200&#8239;% immer funktioniert.

| Stufe | Größe schmal bis breit | Zeilenhöhe | Wofür |
| --- | --- | ---: | --- |
| `display` | 44 bis 88&#8239;px | 1,05 | Schlagzeilen von Kampagnen |
| `h1` | 38 bis 64&#8239;px | 1,15 | Seitentitel |
| `h2` | 30 bis 44&#8239;px | 1,15 | Abschnitte |
| `h3` | 22 bis 28&#8239;px | 1,15 | Unterabschnitte |
| `lead` | 22&#8239;px | 1,45 | Vorspann, Überschrift 4 in Semibold |
| `body` | 18&#8239;px | 1,55 | Fließtext |
| `small` | 16&#8239;px | 1,55 | Bildunterschriften, Quellen, Beschriftungen |
| `fine` | 14&#8239;px | 1,55 | Nur rechtliche Fußnoten, nie an Bedienelementen |

<p><strong>Vorschlag – noch nicht beschlossen.</strong> WCAG schreibt keine kleinste Schriftgröße vor. Der Verein hat 14&#8239;px für rechtliche Fußnoten erlaubt (Entscheidung D&#8209;037). Die europäische Norm EN&nbsp;301&nbsp;549 empfiehlt seit 2026 in einer Anmerkung, dass die Kleinbuchstaben auch im kleinsten Text mindestens 8&#8239;px hoch sind. In Inter sind sie bei 14&#8239;px 7,6&#8239;px hoch, bei 15&#8239;px 8,2&#8239;px. Wir schlagen vor, <code>fine</code> auf 15&#8239;px (0,9375&#8239;rem) anzuheben. Das kostet kaum Platz (Entscheidung D&#8209;047).</p>

Inter passt ihre Formen von selbst der Größe an. Ab 32&#8239;px zeigt sie die Formen für große Größen (Inter Display): Die Buchstaben stehen etwas enger und wirken ruhiger.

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

## Zeilen und Absätze

- Eine Textzeile ist höchstens 34&#8239;em breit. Das sind in Inter etwa 70 Zeichen. WCAG erlaubt höchstens 80. Die Einheit `ch` taugt dafür nicht: In Inter ergeben `65ch` rund 84 Zeichen.
- Die Zeilenhöhe im Fließtext ist 1,55, in Überschriften 1,15. Im Druck sind es 1,4 und mehr.
- Text ist immer linksbündig mit freiem rechtem Rand. Blocksatz verwenden wir nie, auch nicht im Druck. Er reißt ungleiche Lücken zwischen die Wörter, die besonders Menschen mit Legasthenie stören.
- Zentriert stehen höchstens drei kurze Zeilen, etwa ein Titel auf einem Umschlag.
- Jeder Text muss es aushalten, wenn Menschen Zeilenhöhe, Buchstaben- und Wortabstände selbst vergrößern (WCAG 1.4.12). Textfelder haben deshalb keine feste Höhe.

## Hervorheben

- Wichtige Wörter setzt du in **Semibold**. Fett ist die Hervorhebung, die die British Dyslexia Association empfiehlt.
- Kursiv ist keine Hervorhebung. Kursive Schrift ist für Menschen mit Legasthenie schwerer zu lesen (Rello und Baeza-Yates 2013). Wir verwenden sie nur für Werktitel und fremdsprachige Begriffe, höchstens einen Satz lang.
- Großbuchstaben gibt es nur für kurze Beschriftungen mit höchstens drei Wörtern, mit etwas mehr Buchstabenabstand. Ganze Sätze in Großbuchstaben liest man langsamer, weil die Wortbilder fehlen. Schreib den Text normal und lass die Großbuchstaben per CSS (`text-transform`) entstehen. Dann bleibt er für Suche und Übersetzung normal geschrieben, und eine andere Gestaltung braucht keinen neuen Text. Manche Browser geben die Großbuchstaben trotzdem an Screenreader weiter. Darum steht dort immer ein ganzes Wort, nie eine Abkürzung.
- Unterstrichen sind nur Links. Eine Unterstreichung zur Betonung hält jeder für einen Link.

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

Auch in Facit sehen das große „I“ und das kleine „l“ fast gleich aus. Facit hat ein zweites „l“ mit Bogen (`l.alt`), schaltet es aber nicht von selbst ein. In InDesign tauschst du es im ganzen Dokument aus:

1. Öffne „Suchen/Ersetzen“ und wähle den Reiter „Glyphe“.
2. Suche das „l“ aus Facit und ersetze es durch `l.alt`.
3. Speichere die Abfrage in der Vorlage, damit sie für jedes Dokument bereitsteht.

Codes, Kennungen und Passwörter setzt du im Druck nicht in Facit, sondern in einer Schrift mit klar unterscheidbaren Zeichen.

### Fehlende Zeichen

Facit fehlen zwei Zeichen, die wir im Deutschen brauchen:

- das große ẞ. Setze deshalb keine Großbuchstaben-Zeilen in Facit, die ein ß enthalten, etwa „STRASSE“.
- das schmale geschützte Leerzeichen (U+202F) zwischen Zahl und Einheit oder in „z.&#8239;B.“. Nimm in InDesign stattdessen das Achtelgeviert oder Sechstelgeviert und verhindere dort den Zeilenumbruch.

Word ersetzt fehlende Zeichen still durch eine andere Schrift. Prüfe Vorlagen deshalb an diesen Stellen.

### Silbentrennung im Druck

InDesign darf im Fließtext trennen, aber zurückhaltend: nur Wörter ab 7 Buchstaben, mindestens 3 Buchstaben vor und nach der Trennung, höchstens 2 Trennungen untereinander. Überschriften werden nicht getrennt. Texte in Leichter Sprache werden nie automatisch getrennt. Lange Wörter gliederst du dort mit Bindestrich („Bundes-Tag“), nie mit Mediopunkt (siehe [Leichte Sprache](/marke/sprache#leichte-sprache)).

## Silbentrennung am Bildschirm

Am Bildschirm bleiben Wörter ganz, so wie auf unserer Website. Der Browser trennt nicht automatisch. Passt ein langes Wort nicht in die Zeile, bekommt es mehr Platz: weniger Spalten oder eine kleinere Schriftgröße an dieser Bildschirmbreite. Erst wenn beides nicht geht, etwa in der ersten Spalte einer breiten Tabelle, hilft ein weiches Trennzeichen (`&shy;`). Du setzt es zwischen die Teile eines zusammengesetzten Worts, zum Beispiel `Handlungs&shy;empfehlungen`. In Buttons, Links und Überschriften setzt du es nie. Dort gerät das Zeichen in den Namen des Elements. Screenreader lesen diesen Namen vor, und die Sprachsteuerung muss ihn wiedererkennen.

Dass Wörter am Bildschirm ganz bleiben, hat der Verein entschieden (Entscheidung D&#8209;017). Die Forschung für dieses Design-System hätte auch die automatische Trennung (`hyphens: auto`) mit korrekter Sprachangabe erlaubt. Browser trennen deutsche Wörter aber ungleichmäßig, und ganze Wörter lesen sich mit Screenreader, Braillezeile und bei Legasthenie leichter. Setze weiche Trennzeichen deshalb sparsam: Manche Kombinationen aus Screenreader und Braillezeile zeigen sie an.

## Eine Serifenschrift für besondere Fälle

Oft heißt es, lange gedruckte Texte lese man in einer Schrift mit Serifen leichter. Die Forschung bestätigt das nicht. Studien finden beim Lesetempo und beim Verstehen keinen Unterschied zwischen Schriften mit und ohne Serifen. Das gilt auf Papier wie am Bildschirm, und eine systematische Übersichtsarbeit kommt zum selben Ergebnis. Entscheidend sind Schriftgröße, Zeilenabstand, Zeilenlänge, eine große x-Höhe (die Höhe der Kleinbuchstaben), ein geringer Kontrast zwischen dicken und dünnen Strichen und Buchstaben, die sich deutlich unterscheiden. Der DBSV empfiehlt für Menschen, die schlecht sehen, sogar serifenlose Schriften für alle Textarten. Lange Texte setzt du deshalb in Facit.

Für besondere Fälle, in denen eine Serifenschrift aus gestalterischen Gründen passt, schlagen wir **Literata** vor: für Bücher, lange Berichte, redaktionelle Beiträge und Zitate. Literata wurde für langes Lesen auf Bildschirm und Papier entworfen. Ihre Serifen sind kräftig, und ihre x-Höhe ist fast so groß wie die von Facit. Sie steht unter einer freien Lizenz (SIL Open Font License) und darf in Druck, Web, Apps und Office-Dokumenten verwendet werden.

<figure class="example"><div class="example-stage"><div class="serif-specimen"><p class="serif-specimen-running-head">Kapitel 2</p><p class="serif-specimen-title">Lesen ohne Hürden</p><p>Ein langer Text braucht Ruhe. Die Zeilen sind nicht zu lang, zwischen ihnen bleibt Luft, und die Schrift drängt sich nicht vor. Wer liest, soll den Inhalt bemerken, nicht die Gestaltung. So beschreibt es Beatrice Warde in <cite lang="en">The Crystal Goblet</cite>.</p><p>Literata wurde für solche Texte entworfen, für Bücher auf Papier und am Bildschirm. Ihre Serifen sind kräftig, und auch ihre feinsten Striche bleiben gut sichtbar. Damit das so bleibt, nehmen wir in jeder Größe die Textfassung der Schrift – auch für Titel und Zitate.</p><p class="serif-specimen-folio" aria-hidden="true">15</p></div></div><figcaption class="example-caption">Eine Buchseite in Literata: Titel in Bold, Fließtext in Regular mit 22&#8239;px, ein Werktitel kursiv. Kopfzeile und Seitenzahl stehen in Inter.</figcaption></figure>

### In jeder Größe die Textfassung

Literata hat eigene Fassungen für verschiedene Größen. Ihre Textfassung ist kräftig: Die Grundstriche sind so stark wie bei Facit Regular, die feinsten Striche so stark wie bei Facit Light. Die Grundstriche liegen damit in dem Bereich, den der DBSV für Lesetext empfiehlt. Die Fassungen für große Titel haben dagegen haarfeine Striche. Browser und InDesign wählen sie bei großer Schrift von selbst. Wer schlecht sieht und deshalb die Schrift vergrößert, bekäme so ausgerechnet die feinste Fassung.

<figure class="example"><div class="example-stage"><div class="serif-comparison"><div class="stack"><p class="serif-comparison-word serif-comparison-word-display">Hürden</p><p>Fassung für große Titel</p></div><div class="stack"><p class="serif-comparison-word">Hürden</p><p>Textfassung</p></div></div></div><figcaption class="example-caption">Das Wort „Hürden“ 72&#8239;px groß, zuerst in der Fassung für große Titel mit haarfeinen Strichen, dann in der Textfassung, die in jeder Größe gilt.</figcaption></figure>

Deshalb gilt für Literata:

- Nimm in jeder Größe die Textfassung, auch für Überschriften und Zitate. Im Web gibt es dafür eine eigene Schriftdatei, die nur die Textfassung enthält. In InDesign und Word installierst du nur „Literata“ und für sehr kleine Schrift „Literata 7pt“, nie „Literata 36pt“ oder „Literata 72pt“.
- Nimm Regular für den Fließtext, Semibold zum Hervorheben und Bold für Überschriften. Light und ExtraLight nimmst du nie. Setze nur kurze Stellen kursiv, etwa Werktitel.
- Setze Fließtext am Bildschirm mindestens 18&#8239;px groß, besser 20&#8239;px. Im Druck gilt dasselbe wie für Facit: Fließtext 11,5&#8239;pt, Fußnoten 9&#8239;pt.
- Nimm die Serifenschrift nie für Bedienelemente, Formulare, Texte in Leichter Sprache, Großdruck oder Texte für Menschen mit Seheinschränkungen. Dort bleiben Facit und Inter, denn der DBSV empfiehlt für Menschen, die schlecht sehen, serifenlose Schriften.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Ob Literata unsere Serifenschrift wird, entscheidet der Verein (Entscheidung D&#8209;029). Er entscheidet auch, ob sie am Bildschirm erscheinen darf, etwa in E-Books oder in redaktionellen Beiträgen der Website. Bisher gilt am Bildschirm nur Inter (Entscheidung D&#8209;002), und die Serifenschrift war nur für den Druck vorgesehen (Entscheidung D&#8209;025). Die Alternative wäre Roboto Serif. Ihre Striche sind ebenso kräftig, und ihre Fassungen für große Titel sind die kräftigsten aller geprüften Schriften. Source Serif 4 kommt nicht infrage, weil ihre Striche dünner sind. Literata und Roboto Serif enthalten kein schmales geschütztes Leerzeichen. Am Bildschirm springt dafür eine andere Schrift ein, in InDesign das schmale Leerzeichen des Programms.</p>

Belege: Richardson (2022) fasst die Forschung zu Schriften mit und ohne Serifen zusammen. Arditi und Cho (2005) haben Schriften verglichen, die sich nur in den Serifen unterscheiden. Minakata und andere (2023) haben Serifen und Strichkontrast bei Menschen untersucht, die schlecht sehen. Dazu kommen die Empfehlungen des DBSV zur Strichstärke und eigene Messungen im Forschungsbericht „<span lang="en">Serif typeface</span>“. Alle Angaben stehen bei den [Quellen](#quellen).

## Schrift für Code

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Für Programmcode schlagen wir eine Schrift vor, die der Verein noch bestätigen muss (Entscheidung D&#8209;051).</p>

Für Programmcode schlagen wir **JetBrains Mono** vor. Sie steht unter einer freien Lizenz, hat große Kleinbuchstaben und unterscheidet „0“ und „O“ sowie „1“, „l“ und „I“ deutlich. Die Alternative wäre Atkinson Hyperlegible Mono.

Die Schrift ist nur für Programmcode da, nicht für Tabellen. Zahlen in Tabellen stehen in Inter mit gleich breiten Ziffern (siehe oben). Neben Inter setzt du Code etwa 10&#8239;% kleiner, damit die Kleinbuchstaben gleich hoch wirken. Solange JetBrains Mono nicht eingebunden ist, zeigt dieses Handbuch Code in der Festbreitenschrift des Systems.

## Offene Fragen

Diese Punkte muss der Verein noch entscheiden:

- Bleibt der Fließtext am Bildschirm bei 18&#8239;px, oder wird er für unser Publikum mit Seheinschränkungen auf 19 bis 20&#8239;px vergrößert?
- Wird das „l“ in Facit im ganzen Dokument ausgetauscht oder nur im Fließtext und in Formularen?
- JetBrains Mono oder Atkinson Hyperlegible Mono für Code?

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
- DIN (2024): [DIN 1450:2024-11 Schriften – Leserlichkeit](https://www.dinmedia.de/de/norm/din-1450/384386718).
- DBSV: [leserlich.info](https://www.leserlich.info), besonders [Strichstärke](https://leserlich.info/zeichen/strichstaerke).
- Forschungsbericht „<span lang="en">Serif typeface</span>“ dieses Design-Systems (2026): Abschnitt „<span lang="en">Review 1: thin strokes and stroke contrast</span>“ mit eigenen Messungen, `research/serif-typeface.md`.
- DIN (2025): [DIN SPEC 33429:2025-03 Empfehlungen für Deutsche Leichte Sprache](https://www.dinmedia.de/de/technische-regel/din-spec-33429/387728031).
- Adobe: [Font licensing](https://helpx.adobe.com/fonts/using/font-licensing.html){lang=en}.
- Andersson: [Inter](https://rsms.me/inter/).
- JetBrains: [JetBrains Mono](https://www.jetbrains.com/lp/mono/).
