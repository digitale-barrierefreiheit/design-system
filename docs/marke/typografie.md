---
title: Typografie
description: Facit auf Papier, Inter am Bildschirm – Schriftgrößen, Zeichen, die sich nicht verwechseln lassen, Zeilenlänge, Hervorhebung und Silbentrennung.
---

# Typografie

<p class="lead">Wir drucken in Facit und zeigen am Bildschirm Inter. Beide Schriften folgen denselben Regeln, damit sie wie eine Stimme klingen.</p>

## Zwei Schriften: Papier und Bildschirm

Die Regel ist einfach: Was auf Papier gedruckt wird, steht in **Facit**. Was auf einem Bildschirm erscheint, steht in **Inter** (Entscheidung D-002).

Für Drucksachen bleibt Facit die erste Wahl. Hast du als Autorin, Autor oder Redaktion keine Lizenz für Facit, darfst du auch im Druck Inter verwenden (Entscheidung D-025). Dann gelten für Inter dieselben Regeln wie am Bildschirm, auch die Varianten `cv05` und `cv08`.

Facit gehört also in Flyer, Berichte, Briefe, Bücher und in die PDF-Dateien dieser Drucksachen. Inter gehört in Website, Apps, Präsentationen, Newsletter, E-Books, Videos, Bilder für soziale Medien, Banner und GIFs. Das gilt auch, wenn ein Bild oder Video nur einmal erzeugt wird und danach fest ist.

Der Grund ist die Lizenz. Facit beziehen wir über Adobe Fonts. Das erlaubt Druck und PDF, aber kein Einbinden in Websites und Apps. Nutzen können die Schrift nur Personen mit unserem Creative-Cloud-Abo, und in Werkzeuge wie Canva darf sie nicht hochgeladen werden. Inter steht unter einer freien Lizenz (SIL Open Font License). Jede Person darf sie in jedem Werkzeug verwenden, und wir liefern sie von unserem eigenen Server aus.

Beide Schriften haben dieselben Schriftschnitte: Regular (400) für Text, Semibold (600) für Hervorhebung und Bedienelemente, Bold (700) für Überschriften. Extrabold (800) gibt es nur für große Schlagzeilen.

## Inter: Zeichen, die man nicht verwechselt

In vielen Schriften sehen das große „I“, das kleine „l“ und die Ziffer „1“ fast gleich aus. Für Menschen mit Seheinschränkungen oder Legasthenie ist das eine echte Hürde. Kleine Unterschiede in der Form, etwa ein Bogen am „l“, verringern nachweislich Lesefehler (Beier und Larson, 2010). Die Norm DIN 1450 verlangt deshalb klar unterscheidbare Zeichen.

Inter hat dafür eingebaute Varianten. Am Bildschirm schalten wir überall zwei davon ein:

- `cv05` gibt dem kleinen „l“ einen Bogen am Fuß.
- `cv08` gibt dem großen „I“ Querstriche oben und unten.

<div class="example">
  <div class="example-stage">
    <div class="stack">
      <p class="lead" style="font-feature-settings: normal">Illegal 1Il – ohne die Varianten</p>
      <p class="lead">Illegal 1Il – mit cv05 und cv08</p>
    </div>
  </div>
  <p class="example-caption">Oben Inter ohne Varianten: „I“, „l“ und „1“ sind kaum zu unterscheiden. Unten mit unseren Einstellungen: das „l“ hat einen Bogen, das „I“ hat Querstriche.</p>
</div>

```css
body {
  font-feature-settings: var(--dbf-font-feature-screen-text); /* "cv05" 1, "cv08" 1 */
}
```

Das obere Beispiel schaltet die Varianten nur zur Vorführung aus. In echten Gestaltungen schaltest du sie nie aus.

Für Codes, IBANs, Mitgliedsnummern und Eingabefelder für solche Kennungen kommen zwei Einstellungen dazu:

- `zero`: Die Null bekommt einen Schrägstrich und ist vom „O“ zu unterscheiden.
- `tnum`: Alle Ziffern sind gleich breit und stehen sauber untereinander.

 Das Token dafür heißt `--dbf-font-feature-screen-data`. In Tabellen setzt das System gleich breite Ziffern von selbst. Im Fließtext bleiben die Ziffern proportional.

Nie verwendest du die Stilsätze `ss02` und `ss04` von Inter. Sie ändern „l“ und „I“ ähnlich, tauschen aber zusätzlich das ß gegen eine ungewohnte Form aus.

In Grafik- und Videowerkzeugen stellst du dieselben Varianten ein, wenn das Werkzeug OpenType-Funktionen anbietet. Werkzeuge ohne diese Einstellung, etwa PowerPoint, zeigen Inter ohne die Varianten. Wie wir dort damit umgehen, ist noch offen.

## Schriftgrößen am Bildschirm

Fließtext ist 18&#8239;px groß (1,125&#8239;rem). Außer rechtlichen Fußnoten (14&#8239;px) ist kein Text kleiner als 16&#8239;px. Größe und Abstand helfen Menschen mit Seheinschränkungen und Legasthenie mehr als jede besondere Schrift (Legge und Bigelow, 2011; Rello und andere, 2016).

Große Überschriften wachsen mit der Breite des Bildschirms. Sie bleiben dabei an die Schriftgröße des Browsers gebunden, damit eine Vergrößerung auf 200&#8239;% immer funktioniert.

| Stufe | Größe schmal bis breit | Zeilenhöhe | Wofür |
| --- | --- | --- | --- |
| `display` | 44 bis 88&#8239;px | 1,05 | Schlagzeilen von Kampagnen |
| `h1` | 38 bis 64&#8239;px | 1,15 | Seitentitel |
| `h2` | 30 bis 44&#8239;px | 1,15 | Abschnitte |
| `h3` | 22 bis 28&#8239;px | 1,15 | Unterabschnitte |
| `lead` | 22&#8239;px | 1,45 | Vorspann, Überschrift 4 in Semibold |
| `body` | 18&#8239;px | 1,55 | Fließtext |
| `small` | 16&#8239;px | 1,55 | Bildunterschriften, Quellen, Beschriftungen |
| `fine` | 14&#8239;px | 1,55 | Nur rechtliche Fußnoten, nie an Bedienelementen |

Inter passt ihre Formen von selbst der Größe an. Ab 32&#8239;px zeigt sie die Formen für große Größen (Inter Display): Die Buchstaben stehen etwas enger und wirken ruhiger.

<div class="example">
  <div class="example-stage">
    <p class="sr-only">Schriftmuster: Seitentitel (h1), Abschnitt (h2), Unterabschnitt (h3), Zwischentitel (h4), Vorspann und Fließtext.</p>
    <div class="stack" aria-hidden="true">
      <h1>Seitentitel</h1>
      <h2>Abschnitt</h2>
      <h3>Unterabschnitt</h3>
      <h4>Zwischentitel in Semibold</h4>
      <p class="lead">Der Vorspann fasst in ein oder zwei Sätzen zusammen, worum es geht.</p>
      <p>Fließtext steht in 18&#8239;px mit großzügiger Zeilenhöhe. Eine Zeile hat höchstens etwa 70 Zeichen, damit das Auge den Anfang der nächsten Zeile leicht findet.</p>
    </div>
  </div>
  <p class="example-caption">Die Stufen h1 bis body mit echten Elementen. Screenreader lesen statt des Musters eine kurze Beschreibung vor, damit seine Überschriften nicht in der Gliederung dieser Seite erscheinen. Diese Bildunterschrift steht in der Stufe small.</p>
</div>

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
- Kursiv ist keine Hervorhebung. Kursive Schrift ist für Menschen mit Legasthenie schwerer zu lesen (Rello und Baeza-Yates, 2013). Wir verwenden sie nur für Werktitel und fremdsprachige Begriffe, höchstens einen Satz lang.
- Großbuchstaben gibt es nur für kurze Beschriftungen mit höchstens drei Wörtern, mit etwas mehr Buchstabenabstand. Ganze Sätze in Großbuchstaben liest man langsamer, weil die Wortbilder fehlen. Schreib den Text normal und lass die Großbuchstaben per CSS (`text-transform`) entstehen. Sonst buchstabieren manche Screenreader das Wort.
- Unterstrichen sind nur Links. Eine Unterstreichung zur Betonung hält jeder für einen Link.

## Facit auf Papier

### Schriftgrößen

Die Größen richten sich nach dem Produkt und den Menschen, die es lesen. Grundlage sind DIN 1450 und die Empfehlungen des DBSV.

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

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Die folgenden Regeln stimmen wir mit dem Verein ab.</p>

InDesign darf im Fließtext trennen, aber zurückhaltend: nur Wörter ab 7 Buchstaben, mindestens 3 Buchstaben vor und nach der Trennung, höchstens 2 Trennungen untereinander. Überschriften werden nicht getrennt. Texte in Leichter Sprache werden nie automatisch getrennt. Lange Wörter gliederst du dort mit Bindestrich oder Mediopunkt („Bundes·tag“).

## Silbentrennung am Bildschirm

Am Bildschirm bleiben Wörter ganz, so wie auf unserer Website. Der Browser trennt nicht automatisch. Passt ein langes Wort nicht in die Zeile, bekommt es mehr Platz: weniger Spalten oder eine kleinere Schriftgröße an dieser Bildschirmbreite. Erst wenn beides nicht geht, etwa in der ersten Spalte einer breiten Tabelle, setzt du ein weiches Trennzeichen (`&shy;`) zwischen die Teile eines zusammengesetzten Worts, zum Beispiel `Handlungs&shy;empfehlungen`.

Die Forschung für dieses Design-System empfiehlt das Gegenteil: automatische Trennung (`hyphens: auto`) mit korrekter Sprachangabe. Lange deutsche Wörter würden dann auf schmalen Bildschirmen sauber umbrechen, und weiche Trennzeichen wären fast überflüssig. Diese stören manche Kombinationen aus Screenreader und Braillezeile.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Der Verein entscheidet, ob die Website bei ganzen Wörtern bleibt oder zur automatischen Trennung wechselt.</p>

## Eine Serifenschrift für besondere Fälle

Oft heißt es, lange gedruckte Texte lese man in einer Schrift mit Serifen leichter. Die Forschung bestätigt das nicht: Studien und eine systematische Übersichtsarbeit finden beim Lesetempo und beim Verstehen keinen Unterschied zwischen Schriften mit und ohne Serifen – auf Papier wie am Bildschirm. Entscheidend sind Schriftgröße, Zeilenabstand, Zeilenlänge, eine große x-Höhe, ein geringer Kontrast zwischen dicken und dünnen Strichen und Buchstaben, die sich deutlich unterscheiden. Der Deutsche Blinden- und Sehbehindertenverband empfiehlt für Menschen, die schlecht sehen, sogar serifenlose Schriften für alle Textarten. Lange Texte setzt du deshalb in Facit.

Für besondere Fälle, in denen eine Serifenschrift aus gestalterischen Gründen passt, schlagen wir **Literata** vor: für Bücher, lange Berichte, redaktionelle Beiträge und Zitate. Literata wurde für langes Lesen auf Bildschirm und Papier entworfen. Ihre Striche sind fast gleich stark, ihre Serifen kräftig, und ihre x-Höhe ist fast so groß wie die von Facit. Sie steht unter einer freien Lizenz (SIL Open Font License) und darf in Druck, Web, Apps und Office-Dokumenten verwendet werden.

Nie verwendest du die Serifenschrift für Bedienelemente, Formulare, Texte in Leichter Sprache und Großdruck.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Literata als Serifenschrift entscheidet der Verein (Entscheidung D-029). Die Alternative ist Source Serif 4. Literata enthält kein schmales geschütztes Leerzeichen; am Bildschirm springt dafür eine andere Schrift ein, im Satzprogramm das eigene Leerzeichen.</p>

Quellen: [Richardson (2022): The Legibility of Serif and Sans Serif Typefaces, eine systematische Übersicht](https://doi.org/10.1007/978-3-030-90984-0); Arditi und Cho (2005), Vision Research 45; Minakata und andere (2023), Acta Psychologica 232, zu Serifen und Strichkontrast bei Menschen, die schlecht sehen; [leserlich.info des DBSV](https://www.leserlich.info).

## Schrift für Code

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Für Programmcode schlagen wir eine Schrift vor, die der Verein noch bestätigen muss.</p>

Für Programmcode schlagen wir **JetBrains Mono** vor. Sie steht unter einer freien Lizenz, hat große Kleinbuchstaben und unterscheidet „0“ und „O“ sowie „1“, „l“ und „I“ deutlich. Die Alternative wäre Atkinson Hyperlegible Mono.

Die Schrift ist nur für Code da, nie für Daten. Zahlen in Tabellen setzt Inter mit gleich breiten Ziffern. Neben Inter setzt du Code etwa 10&#8239;% kleiner, damit die Kleinbuchstaben gleich hoch wirken. Solange JetBrains Mono nicht eingebunden ist, zeigt dieses Handbuch Code in der Festbreitenschrift des Systems.

## Offene Fragen

Diese Punkte muss der Verein noch entscheiden:

- Bleibt der Fließtext am Bildschirm bei 18&#8239;px, oder wird er für unser Publikum mit Seheinschränkungen auf 19 bis 20&#8239;px vergrößert?
- Wird das „l“ in Facit im ganzen Dokument ausgetauscht oder nur im Fließtext und in Formularen?
- Bleibt die Website bei ganzen Wörtern, oder trennt der Browser automatisch?
- JetBrains Mono oder Atkinson Hyperlegible Mono für Code?

## Quellen

- Beier, S. und Larson, K. (2010), Information Design Journal 18(2).
- [Bigelow, C. (2019), Vision Research 165](https://doi.org/10.1016/j.visres.2019.05.003)
- [Legge, G. und Bigelow, C. (2011), Journal of Vision 11(5)](https://doi.org/10.1167/11.5.8)
- [Rello, L., Pielot, M. und Marcos, M.-C. (2016), CHI](https://doi.org/10.1145/2858036.2858204)
- [Rello, L. und Baeza-Yates, R. (2013), ASSETS](https://doi.org/10.1145/2513383.2513447)
- [Dyson, M. und Haselgrove, M. (2001), International Journal of Human-Computer Studies 54(4)](https://doi.org/10.1006/ijhc.2001.0458)
- Tinker, M. (1963): Legibility of Print.
- [British Dyslexia Association (2023): Dyslexia Style Guide](https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide)
- W3C: Understanding WCAG 2.2 – [Visual Presentation (1.4.8)](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html), [Text Spacing (1.4.12)](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
- [DIN 1450:2024-11 Schriften – Leserlichkeit](https://www.dinmedia.de/de/norm/din-1450/384386718)
- [DBSV: leserlich.info](https://www.leserlich.info)
- [DIN SPEC 33429:2025-03 Empfehlungen für Deutsche Leichte Sprache](https://www.dinmedia.de/de/technische-regel/din-spec-33429/387728031)
- [Adobe: Font licensing](https://helpx.adobe.com/fonts/using/font-licensing.html)
- [Rasmus Andersson: Inter](https://rsms.me/inter/)
- [JetBrains: JetBrains Mono](https://www.jetbrains.com/lp/mono/)
