---
title: Progress
description: Progress zeigt, dass etwas noch läuft oder wie weit es ist. Ladezeichen, Balken, Schritte und Ziele mit Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Progress</span>

<p class="lead">Progress ist eine Anzeige für alles, was Zeit braucht. Sie sagt, dass etwas noch läuft oder wie weit es ist, etwa beim Hochladen einer Datei.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="stack"><div class="loading">Die Termine werden geladen.</div><div class="progress"><label class="progress-label" for="bild-hochladen">Protokoll.pdf wird hochgeladen</label><progress class="progress-bar" id="bild-hochladen" max="20" value="12" aria-valuetext="12 von 20&#8239;MB"></progress><p class="progress-value">12 von 20&#8239;MB</p></div></div></div><figcaption class="example-caption">Oben das Ladezeichen, unten ein Balken. In beiden Fällen sagen Wörter, was gerade geschieht.<span class="example-in-contrast-theme"> Im Kontrastmodus fehlt der Ring.</span></figcaption></figure>

## Wann verwenden

| Was du weißt | Form |
| --- | --- |
| Es dauert länger als eine Sekunde, und niemand weiß, wie lange noch | [Ladezeichen](#ladezeichen) |
| Wie viel schon geschafft ist, etwa beim Hochladen einer Datei | [Balken](#balken) |
| Eine Aufgabe geht über mehrere Seiten | [Schritte](#schritte), in Worten |
| Viele Menschen wollen zusammen etwas erreichen, etwa mit Spenden | [Ziel](#ziel) |

## Wann nicht verwenden

- Was weniger als eine Sekunde dauert, braucht kein Zeichen. Es würde nur aufblitzen.
- Nach dem Klick auf einen Button wartet der Button selbst: Er zeigt den Ring (siehe [Button, der lädt](/komponenten/button#ladt)).
- Kennst du den Anteil nicht, zeigst du keinen Balken. Ein erfundener Anteil täuscht die Menschen.
- Graue Flächen in der Form des Inhalts, der noch lädt (<span lang="en">Skeletons</span>), nehmen wir nicht. Ob das Warten damit kürzer wirkt, ist umstritten: In einem Test mit 136 Menschen wirkte es sogar länger als mit einem einfachen Ladezeichen (Viget 2017). Außerdem sagen graue Flächen nicht in Worten, was geschieht.
- Kein Zeichen liegt über der ganzen Seite. Was schon da ist, kann man weiter lesen und bedienen.

## Anatomie

Ladezeichen:

1. Ring (<span lang="en">ring</span>): der äußere Ring aus dem Logo, der sich kurz dreht
2. Satz (<span lang="en">label</span>): sagt, was gerade lädt

Balken:

1. Beschriftung (<span lang="en">label</span>): sagt, was gerade geschieht
2. Bahn (<span lang="en">track</span>): ein Rahmen, so lang wie der ganze Weg
3. Füllung (<span lang="en">fill</span>): so lang wie das, was geschafft ist
4. Wert (<span lang="en">value</span>): dasselbe in Worten, zum Beispiel „12 von 20&#8239;MB“
5. Button (<span lang="en">cancel</span>), optional: „Abbrechen“

Ziel:

1. Zahl (<span lang="en">value</span>): was schon erreicht ist
2. Balken (<span lang="en">bar</span>): wie weit es noch ist. Als Variante steht an seiner Stelle ein Ring (<span lang="en">ring</span>).
3. Text (<span lang="en">label</span>): wie viel es werden soll und wofür

## Varianten

### Ladezeichen

Das Ladezeichen steht dort, wo der Inhalt gleich erscheint. Es ist der Ring aus dem Logo mit einem Satz daneben. Laden mehrere Bereiche zugleich, steht nur ein Zeichen da. Sein Satz nennt alle: „Die Termine und die Nachrichten werden geladen.“

Der Ring dreht sich höchstens fünf Sekunden lang. Danach steht er still, denn Bewegung neben einem Text lenkt viele Menschen ab. Ein Ring, der stillsteht, sieht aber aus, als wäre das Laden stehen geblieben. Deshalb ändert sich im selben Moment der Satz:

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Nach einer Sekunde</p><div class="loading demo-still">Die Termine werden geladen.</div></div><div class="demo-column stack"><p class="example-side-title">Fünf Sekunden später</p><div class="loading demo-still">Die Termine werden geladen. Das dauert länger als sonst.</div></div></div></div><figcaption class="example-caption">Dasselbe Ladezeichen in zwei Bildern. Erst dreht sich der Ring, dann steht er still, und der Satz sagt mehr.<span class="example-in-contrast-theme"> Im Kontrastmodus fehlt der Ring.</span></figcaption></figure>

Kommt 15 Sekunden lang keine Antwort, bricht die Seite das Laden ab. Dann steht an derselben Stelle eine [Notice](/komponenten/notice) mit dem Button „Erneut versuchen“. Drückt ihn jemand, zeigt der Button den Ring, und die Notice bleibt so lange stehen. Klappt es, verschwindet die Notice. Steht der Fokus auf ihrem Button, geht er auf die Überschrift des neuen Inhalts.

### Balken

Den Balken nimmst du, wenn du weißt, wie viel schon geschafft ist. Er hilft vor allem, wenn etwas länger als zehn Sekunden dauert (Nielsen 1993).

- Unter dem Balken steht der Wert immer auch in Worten: „3 von 8 Dateien“ oder „12 von 20&#8239;MB“.
- Der Balken zeigt, was wirklich geschafft ist. Ein Balken, der erst schnell läuft und kurz vor dem Ende stehen bleibt, täuscht.
- Kann man den Vorgang aufhalten, steht unter dem Wert der leise Button „Abbrechen“.

<figure class="example"><div class="example-stage"><div class="progress"><label class="progress-label" for="bild-dateien">Deine Dateien werden hochgeladen</label><progress class="progress-bar" id="bild-dateien" max="8" value="3" aria-valuetext="3 von 8 Dateien"></progress><p class="progress-value">3 von 8 Dateien</p><button class="button-quiet" type="button" inert>Abbrechen</button></div></div><figcaption class="example-caption">Ein Balken mit Beschriftung, Wert und dem Button „Abbrechen“.<span class="example-on-screen"> Der Button ist nur zum Ansehen da.</span></figcaption></figure>

Der Balken beginnt gerade und endet rund, wie die [Buttons](/komponenten/button), die nach vorn führen.

### Schritte

Geht ein Formular über mehrere Seiten, kann es anzeigen, wie weit jemand schon ist. Ob es das tut, entscheidest du für jedes Formular neu (siehe [Formular in Schritten](/layouts/formular-in-schritten)). Probier es zuerst ohne diese Anzeige aus. Das rät auch die britische Regierung in ihrem Design-System. In einem ihrer Online-Anträge hatten die meisten die Anzeige gar nicht gesehen, und manche hatte sie verunsichert. Ohne sie füllten genauso viele den Antrag fertig aus (Holliday 2014).

Zeig die Schritte, wenn Menschen im Test die Übersicht fehlt oder wenn keine Seite vor den Fragen sagt, wie viele es sind. Schreib die Schritte dann in Worten über den Titel, als [Dachzeile](/digital/bausteine#dachzeile-kicker):

<figure class="example"><div class="example-stage"><p class="kicker">Schritt 2 von 5</p><p class="example-section-title">Wie können wir dich erreichen?</p></div><figcaption class="example-caption">Der Schritt steht in Worten über dem Titel der Seite.</figcaption></figure>

- Dasselbe steht im `<title>` der Seite: „Schritt 2 von 5: Wie können wir dich erreichen?“. So hören es auch Menschen mit Screenreader.
- Die Gesamtzahl nennst du nur, wenn sie sicher stimmt. Fallen je nach Antwort Schritte weg, heißt es „Schritt 2“.
- Die Seite, auf der man alle Antworten prüft, zählt als Schritt mit. Die Seite nach dem Absenden zählt nicht, denn dort ist nichts mehr zu tun.
- Hat ein Ablauf genau drei Schritte, dürfen die [drei Punkte](/marke/motive#drei-punkte-der-armbinde) aus dem Logo neben den Worten stehen. Sie ersetzen die Worte nie.

### Ziel

Das Wichtigste ist die Zahl: Sie sagt, was schon da ist. Darunter zeigt ein Balken, wie weit es noch ist. Der Text nennt das Ziel.

<figure class="example"><div class="example-stage"><div class="goal"><p class="goal-value">4<span class="thousands-separator"></span>300&#8239;€</p><progress class="progress-bar" max="5000" value="4300" aria-hidden="true"></progress><p class="goal-label">von 5<span class="thousands-separator"></span>000&#8239;€ für die Rampe am Nachbarschafts&shy;haus</p></div></div><figcaption class="example-caption">Ein erfundenes Spendenziel: 4<span class="thousands-separator"></span>300 von 5<span class="thousands-separator"></span>000 Euro füllen den Balken zu 86&#8239;%.</figcaption></figure>

Zeig den Balken erst, wenn das Ziel nah ist. Vorher nennst du es nur im Text. In einem Versuch mit Spendenbriefen spendeten erst dann mehr Menschen, wenn 85&#8239;% des Ziels erreicht waren. Bei 10 oder 66&#8239;% war das nicht so (Cryder und andere 2013).

Kommt mehr zusammen als geplant, bleibt der Balken voll, und der Text sagt es:

<figure class="example"><div class="example-stage"><div class="goal"><p class="goal-value">5<span class="thousands-separator"></span>350&#8239;€</p><progress class="progress-bar" max="5000" value="5350" aria-hidden="true"></progress><p class="goal-label">350&#8239;€ mehr als unser Ziel für die Rampe am Nachbarschafts&shy;haus</p></div></div><figcaption class="example-caption">Dasselbe Ziel ist erreicht: Der Balken ist voll.</figcaption></figure>

### Ziel mit Ring

Statt des Balkens kann neben der Zahl der äußere Ring aus unserem Logo stehen. Er hat neun Segmente. Sie füllen sich vom oberen Ende aus gegen den Uhrzeigersinn, bis der ganze Ring voll ist.

<figure class="example"><div class="example-stage"><div class="stack"><div class="goal goal-with-ring"><span class="goal-ring" data-filled="7" aria-hidden="true"></span><div><p class="goal-value">4<span class="thousands-separator"></span>300&#8239;€</p><p class="goal-label">von 5<span class="thousands-separator"></span>000&#8239;€ für die Rampe am Nachbarschafts&shy;haus</p></div></div><div class="goal goal-with-ring"><span class="goal-ring" data-filled="9" aria-hidden="true"></span><div><p class="goal-value">5<span class="thousands-separator"></span>350&#8239;€</p><p class="goal-label">Ziel erreicht: 5<span class="thousands-separator"></span>000&#8239;€ für die Rampe am Nachbarschafts&shy;haus. Danke!</p></div></div></div></div><figcaption class="example-caption">Erst fehlen zwei Segmente, dann ist das Ziel erreicht. Auch der volle Ring hat oben eine Lücke, wie unser Logo.<span class="example-in-contrast-theme"> Im Kontrastmodus fehlt der Ring.</span></figcaption></figure>

Der Ring gehört zu unserem Auftritt, aber er zeigt den Stand ungenauer als ein Balken. Nimm den Ring nur, wenn es auf einer Seite vor allem um dieses eine Ziel geht.

- Ein Segment füllt sich erst, wenn es ganz erreicht ist. Bei 4.300 von 5.000&#8239;€ sind es sieben, nicht acht. Alle neun sind erst voll, wenn das Ziel erreicht ist.
- Dann beginnt der Text mit „Ziel erreicht“. Denn auch ein voller Ring hat oben eine Lücke. Ohne diese Worte könnte es so aussehen, als fehle noch etwas.
- Auch der Ring erscheint erst, wenn das Ziel nah ist.
- Auf einer Seite hat höchstens ein Ziel einen Ring, denn zwei Ringe lenken voneinander ab. Mehrere Ziele zeigst du mit Balken.
- Auch wer nicht für den Verein gestaltet, darf diesen Ring zeigen (siehe [Logo, Name, Motive und Klänge](/lizenzen#ausgenommen-logo-name-und-motive)). Dann muss man sehen, wer das Geld sammelt. Sonst hält jemand die Sammlung für unsere.

### Wo Progress stehen darf

Ladezeichen, Balken und Ziel stehen auf dem Hintergrund der Seite, auf dem ruhigen [Band](/digital/bausteine#band-band-band-calm-band-emphasis-band-without-ring) oder in einem [Dialog](/komponenten/dialog). Auf dem betonten Band und in einer betonten [Card](/komponenten/card) stehen sie nie. Im hellen Modus wäre ihr Blau dort kaum zu sehen.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Ring des Ladezeichens | 40&#8239;px, 16&#8239;px vor dem Satz |
| Balken | 16&#8239;px hoch und höchstens 432&#8239;px breit, mit einem Rahmen von 1&#8239;px |
| Abstand zwischen Beschriftung, Balken und Wert | 8&#8239;px, auch bei einem Ziel |
| Ring eines Ziels | 1,6-mal so hoch wie die Schrift der Zahl, 24&#8239;px vor der Zahl |

Alle Maße wachsen mit der Schrift. In einem Fenster unter 20&#8239;rem Breite steht der Ring des Ladezeichens über dem Satz. Der Ring eines Ziels steht über den Wörtern, sobald das längste neben ihm keinen Platz hat.

## Zustände

### Ladezeichen im Lauf der Zeit

| Zeit | Was man sieht |
| --- | --- |
| In der ersten Sekunde | nichts |
| Danach fünf Sekunden lang | Der Ring dreht sich. Der Satz sagt, was lädt. |
| Danach | Der Ring steht still. Dazu kommt der Satz „Das dauert länger als sonst.“ |
| Nach 15 Sekunden ohne Antwort | Eine Notice mit „Erneut versuchen“ steht an derselben Stelle. |

Die Grenze von einer Sekunde stammt aus alten Regeln für die Arbeit am Computer, ebenso die zehn Sekunden beim Balken. Neuere Studien, die genau diese Zahlen prüfen, haben wir nicht gefunden.

### Balken am Ende

- Ist alles geschafft, verschwindet der Balken. An seiner Stelle steht das Ergebnis, etwa der Name der Datei mit einem Link.
- Hat jemand „Abbrechen“ gedrückt, steht dort wieder, was vorher dort war, etwa der Button „Hochladen“.
- Klappt etwas nicht, steht dort eine [Notice](/komponenten/notice). Sie sagt, was schon geschafft ist und wie es weitergeht.

Mit dem Balken verschwindet auch „Abbrechen“. Steht der Fokus gerade darauf, geht er auf das, was jetzt dort steht: auf den Link, den Button oder den Titel der Notice.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist die Füllung hellblau. Wer mehr Kontrast eingestellt hat, sieht den Rahmen des Balkens doppelt so breit. Beim Ring eines Ziels sind die vollen Segmente dann fast schwarz, im dunklen Modus fast weiß. So heben sie sich besser von den leeren ab.

In den Kontrastmodi von Windows hat der Balken die Farben des Systems. Der Ring fehlt dort, wie alle Motive aus dem Logo. Die Wörter sagen alles, was er zeigt.

Auf Papier fehlt das Ladezeichen. Balken und Ziel werden gedruckt.

## Verhalten

- Wer „Bewegung reduzieren“ eingestellt hat, sieht den Ring von Anfang an still. Der Satz ist derselbe.
- Während etwas lädt, bleibt der Fokus, wo er ist. Er geht nur weiter, wenn verschwindet, worauf er steht: der Button „Erneut versuchen“ oder „Abbrechen“ (siehe [Balken am Ende](#balken-am-ende)) oder ein Eintrag einer Liste, die neu lädt. Von diesem Eintrag geht der Fokus auf die Überschrift der Liste.
- Was schon auf der Seite steht, lädt nicht von selbst neu. Sonst verlieren Menschen beim Lesen ihre Stelle. Zum Neuladen gibt es einen Button, etwa „Aktualisieren“.
- Weißt du, wie hoch der Inhalt ungefähr wird, hältst du den Platz frei. Dann rutscht nichts weg, was weiter unten schon jemand liest.
- Der Balken geht nur zurück, wenn etwas dazukommt. Der Wert zeigt, warum: Aus „3 von 8 Dateien“ wird „3 von 9 Dateien“.

## Barrierefreiheit

### Name, Rolle und Zustand

- Das Ladezeichen steht in einem Statusbereich (`role="status"`), der von Anfang an leer auf der Seite ist. Screenreader sagen den Satz an, sobald er dort erscheint.
- Den Ring des Ladezeichens zeichnet das CSS. Screenreader bekommen ihn nicht, denn der Satz sagt alles.
- Bei einem Ziel haben Balken und Ring `aria-hidden="true"`. Zahl und Text sagen schon alles.
- Ist der Inhalt da, sagt der Statusbereich es kurz: „Die Termine sind geladen.“ Diesen Satz sieht man nicht. War schon in der ersten Sekunde alles da, bleibt der Statusbereich leer.
- Der Balken ist ein `<progress>` mit einem `<label>`. So kennen Screenreader seinen Namen und seine Rolle.
- `aria-valuetext` nennt den Wert in denselben Worten wie der Text unter dem Balken. Sonst hören Menschen je nach Browser etwas anderes: Bei 12 von 20 meldet Chrome „12“ und Firefox „60&#8239;%“ (nachgeprüft im Dezember 2026 unter Linux).
- Jeder Button „Abbrechen“ nennt mit `aria-labelledby` auch die Beschriftung seines Balkens. Sonst klingen mehrere gleich.
- Beginn und Ende eines Balkens meldest du in einem eigenen Statusbereich. Dazwischen meldest du nichts, denn das würde beim Lesen stören. Wer den Stand wissen will, liest den Wert.
- `aria-busy` allein reicht nicht, denn viele Screenreader beachten es nicht (Roselli 2020).

### Bewegung

Was sich von selbst und länger als fünf Sekunden neben anderen Inhalten bewegt, muss man anhalten können. Das verlangen die WCAG&nbsp;2.2 auf Stufe&nbsp;A (Erfolgskriterium 2.2.2). Unser Ring hört deshalb von selbst auf.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Rahmen des Balkens: `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen des Balkens: `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Füllung und Ring: `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Füllung und Ring: `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Volles neben leerem Segment: `blue-700` neben `neutral-300` | hell | 4,2&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Volles neben leerem Segment: `blue-300` neben `neutral-700` | dunkel | 4,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Mit mehr Kontrast: volles neben leerem Segment, `neutral-950` neben `neutral-500` | hell | 4,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Mit mehr Kontrast: volles neben leerem Segment, `neutral-50` neben `neutral-500` | dunkel | 3,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Leere Segmente dürfen blass sein. Wie viel noch fehlt, steht im Text daneben.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.1.1 Nicht-Text-Inhalt, 1.4.1 Benutzung von Farbe, 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.2.2 Pausieren, beenden, ausblenden, 2.2.4 Unterbrechungen, 2.3.3 Animation durch Interaktionen, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Sag genau, was lädt: „Die Termine werden geladen.“ „Lädt …“ und „Bitte warten“ sagen nichts.
- Versprich keine Zeit, die du nicht kennst. „Gleich geschafft“ stimmt oft nicht.
- Nenn, was gezählt wird: „3 von 8 Dateien“, nicht nur „3 von 8“.
- Bei einem Ziel steht zuerst, was schon da ist, danach, wie viel es werden soll.

## So und nicht so

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><div class="progress"><label class="progress-label" for="bild-so">Deine Fotos werden hochgeladen</label><progress class="progress-bar" id="bild-so" max="40" value="26" aria-valuetext="26 von 40 Fotos"></progress><p class="progress-value">26 von 40 Fotos</p></div></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><div class="progress"><label class="progress-label" for="bild-nicht-so">Bitte warten …</label><progress class="progress-bar" id="bild-nicht-so" max="100" value="90"></progress></div></div></div></div><figcaption class="example-caption">Bei „So“ sagen Wörter, was geschieht und wie viel schon geschafft ist. Bei „Nicht so“ steht nur, dass man warten soll.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| „Die Termine werden geladen.“ | „Bitte warten …“ |
| Ein Zeichen für den ganzen Bereich | Ein Ring in jeder Card |
| „Schritt 2 von 5“ über dem Titel | Eine Reihe aus fünf Kreisen ohne Worte |
| Nach 15 Sekunden eine Notice mit „Erneut versuchen“ | Ein Ring, der sich dreht, bis jemand die Seite schließt |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.loading` | Der Statusbereich des Ladezeichens. Leer nimmt er keinen Platz ein. Steht ein Satz darin, zeichnet das CSS den Ring davor. |
| `.visually-hidden` | Auf `.loading`: Den Satz bekommen nur Menschen mit Screenreader. |
| `.progress` | Beschriftung, Balken und Wert untereinander |
| `.progress-label` | Die Beschriftung, ein `<label>` |
| `.progress-bar` | Der Balken, ein `<progress>` mit `max` und `value` |
| `aria-valuetext` | Auf `.progress-bar`: der Wert in Worten, für Screenreader |
| `.progress-value` | Der Wert in Worten. Seine Ziffern sind gleich breit, damit beim Zählen nichts springt. |
| `.goal` | Zahl, Balken und Text eines Ziels untereinander |
| `.goal-value` | Was schon erreicht ist, als große Zahl |
| `.goal-label` | Wie viel es werden soll und wofür |
| `.goal-with-ring` | Auf `.goal`: der Ring neben Zahl und Text, statt des Balkens |
| `.goal-ring` | Der Ring eines Ziels |
| `data-filled` | Auf `.goal-ring`: wie viele Segmente voll sind, von `0` bis `9` |

Das Skript schreibt den Satz später direkt in den Bereich für das Ladezeichen, ohne ein Element darum. Wenn die Seite erscheint, ist dieser Bereich noch leer:

```html
<div class="loading" id="termine-laden" role="status"></div>
```

Ein Balken mit einem Statusbereich für Beginn und Ende:

```html
<div class="progress">
  <label class="progress-label" id="hochladen-name"
    for="hochladen">
    Protokoll.pdf wird hochgeladen
  </label>
  <progress class="progress-bar" id="hochladen"
    max="20" value="12"
    aria-valuetext="12 von 20&#8239;MB"></progress>
  <p class="progress-value">12 von 20&#8239;MB</p>
  <button class="button-quiet" type="button"
    id="abbrechen"
    aria-labelledby="abbrechen hochladen-name">
    Abbrechen
  </button>
</div>
<div class="visually-hidden" role="status"></div>
```

Ein Ziel mit Balken:

```html
<div class="goal">
  <p class="goal-value">
    4<span class="thousands-separator"></span>300&#8239;€
  </p>
  <progress class="progress-bar" max="5000" value="4300"
    aria-hidden="true"></progress>
  <p class="goal-label">
    von 5<span class="thousands-separator"></span>000&#8239;€
    für die Rampe am Nachbarschaftshaus
  </p>
</div>
```

Dasselbe Ziel mit Ring. Wie viele Segmente voll sind, rechnest du so aus: 4.300 geteilt durch 5.000, mal 9, abgerundet.

```html
<div class="goal goal-with-ring">
  <span class="goal-ring" data-filled="7"
    aria-hidden="true"></span>
  <div>
    <p class="goal-value">
      4<span class="thousands-separator"></span>300&#8239;€
    </p>
    <p class="goal-label">
      von 5<span class="thousands-separator"></span>000&#8239;€
      für die Rampe am Nachbarschaftshaus
    </p>
  </div>
</div>
```

### Skript für Websites ohne Vue

Die Funktion `showLoading()` schreibt den Satz nach einer Sekunde in den Statusbereich. Sie gibt eine zweite Funktion zurück, die du am Ende aufrufst:

```js
// Was in welchem Statusbereich gerade lädt
const loadingSigns = new WeakMap()

// Zeigt in einem Statusbereich, was gerade lädt. Lädt dort
// schon etwas, bleibt der erste Satz stehen.
function showLoading(region, label) {
  const sign = loadingSigns.get(region) ?? {
    loads: new Set(),
    timers: [],
    isAwaited: false,
  }
  loadingSigns.set(region, sign)
  const say = (sentence, isHidden = false) => {
    region.classList.toggle('visually-hidden', isHidden)
    region.textContent = sentence
    // Wer vom Laden gehört hat, erfährt auch, wie es endet.
    if (sentence) sign.isAwaited = !isHidden
  }

  if (sign.loads.size === 0) {
    sign.timers.forEach(clearTimeout)
    say('')
    sign.timers = [
      // Was in einer Sekunde da ist, braucht kein Zeichen.
      setTimeout(say, 1000, label),
      // Fünf Sekunden später steht der Ring still. Der Satz
      // sagt dann, dass es noch weitergeht.
      setTimeout(
        say,
        6000,
        `${label} Das dauert länger als sonst.`,
      ),
    ]
  }
  const load = {}
  sign.loads.add(load)

  // Entfernt das Zeichen, sobald alles da ist. Das Ergebnis
  // hören nur Menschen mit Screenreader, und nur, wenn sie
  // auch vom Laden gehört haben. Es kommt etwas später als
  // der neue Inhalt, sonst lesen es manche Screenreader
  // nicht vor.
  return function hideLoading(result = '') {
    sign.loads.delete(load)
    if (sign.loads.size > 0) return
    sign.timers.forEach(clearTimeout)
    say('', true)
    sign.timers = [
      setTimeout(say, 150, sign.isAwaited ? result : '', true),
      setTimeout(say, 5000, ''),
    ]
    if (!result) sign.isAwaited = false
  }
}
```

So rufst du `showLoading()` auf. Nach 15 Sekunden ohne Antwort bricht das Skript das Laden ab:

```js
// Holt die Termine. Kommt 15 Sekunden lang keine Antwort,
// ist Schluss. Hat sie begonnen, darf sie länger brauchen.
async function fetchEvents() {
  const request = new AbortController()
  const limit = setTimeout(() => request.abort(), 15000)
  const response = await fetch('/termine.html', {
    signal: request.signal,
  }).finally(() => clearTimeout(limit))
  if (!response.ok) throw new Error(response.statusText)
  return response.text()
}

async function loadEvents(region, list, heading) {
  const hideLoading = showLoading(
    region,
    'Die Termine werden geladen.',
  )
  try {
    const events = await fetchEvents()
    // Steht der Fokus in der alten Liste, verschwindet er mit
    // ihr. Dann geht er auf die Überschrift darüber. Sie
    // braucht dafür tabindex="-1".
    const hadFocus = list.contains(document.activeElement)
    list.innerHTML = events
    if (hadFocus) heading.focus()
    hideLoading('Die Termine sind geladen.')
  } catch {
    hideLoading()
    // Hier erscheint eine Notice mit „Erneut versuchen“, in
    // einem eigenen Bereich. Drückt jemand den Button, zeigt
    // er den Ring und ruft fetchEvents() noch einmal auf.
  }
}
```

Lädt in einem Bereich mehreres zugleich, gelten der erste Satz und das letzte Ergebnis. Beide nennen deshalb alles, was lädt.

Lädst du dieselbe Liste mit anderen Filtern neu, brichst du die ältere Anfrage ab. Sonst überschreibt eine verspätete alte Antwort womöglich die neue.

Ist ein Vorgang zu Ende, tritt sein Ergebnis an die Stelle des Balkens. Wie der Vorgang ausgegangen ist, schreibst du erst 150&#8239;ms später in den Statusbereich. Kommt beides gleichzeitig, lesen manche Screenreader den Satz im Statusbereich nicht vor. Den Balken ersetzt diese Funktion:

```js
// Ersetzt einen Balken durch das, was danach dort steht.
// Der Fokus geht mit, wenn er auf „Abbrechen“ stand.
function replaceProgress(progress, result) {
  const hadFocus = progress.contains(document.activeElement)
  progress.replaceWith(result)
  if (!hadFocus) return
  const next = 'a[href], button, [tabindex="-1"]'
  const target = result.matches(next)
    ? result
    : result.querySelector(next)
  target?.focus()
}
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfLoading`

```vue-html
<DbfLoading
  :loading="pending"
  label="Die Termine werden geladen."
  loaded-label="Die Termine sind geladen." />
```

```ts
const {
  loading,
  label,
  slowLabel = 'Das dauert länger als sonst.',
  loadedLabel,
} = defineProps<{
  loading: boolean
  label: string
  slowLabel?: string
  loadedLabel?: string
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `loading` | Prop | `boolean` | – | Pflicht. Ob gerade etwas lädt. Nach einer Sekunde mit `true` erscheint das Zeichen. |
| `label` | Prop | `string` | – | Pflicht. Was lädt, als ganzer Satz |
| `slowLabel` | Prop | `string` | `'Das dauert länger als sonst.'` | Der Satz, der dazukommt, sobald der Ring stillsteht |
| `loadedLabel` | Prop | `string` | – | Was Screenreader am Ende ansagen. Fehlt die Angabe, sagen sie nichts. |

Die Komponente steht auch dann auf der Seite, wenn nichts lädt. Dann ist sie leer und nimmt keinen Platz ein.

### `DbfProgress`

```vue-html
<DbfProgress
  :running="uploading"
  label="Protokoll.pdf wird hochgeladen"
  :value="uploaded"
  :max="20"
  value-text="12 von 20&#8239;MB"
  done-label="Protokoll.pdf ist hochgeladen."
  cancellable
  @cancel="stopUpload">
  <DbfLink v-if="isUploaded" to="/protokoll">
    Protokoll.pdf ansehen
  </DbfLink>
  <DbfButton v-else @click="upload">Hochladen</DbfButton>
</DbfProgress>
```

```ts
const {
  running,
  label,
  value,
  max = 100,
  valueText,
  doneLabel,
  cancellable = false,
} = defineProps<{
  running: boolean
  label: string
  value: number
  max?: number
  valueText: string
  doneLabel?: string
  cancellable?: boolean
}>()

const emit = defineEmits<{ cancel: [] }>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `running` | Prop | `boolean` | – | Pflicht. Ob gerade etwas läuft. Nur dann steht der Balken da. |
| `label` | Prop | `string` | – | Pflicht. Was gerade geschieht. Screenreader sagen den Satz am Beginn an. |
| `value` | Prop | `number` | – | Pflicht. Was schon geschafft ist |
| `max` | Prop | `number` | `100` | Der ganze Weg |
| `valueText` | Prop | `string` | – | Pflicht. Derselbe Wert in Worten |
| `doneLabel` | Prop | `string` | – | Was Screenreader am Ende ansagen, wenn `value` so groß ist wie `max` |
| `cancellable` | Prop | `boolean` | `false` | Zeigt den Button „Abbrechen“ |
| `cancel` | Event | – | – | Jemand hat „Abbrechen“ gedrückt |
| `default` | Slot | – | – | Was vorher und nachher an der Stelle des Balkens steht, etwa der Button „Hochladen“ oder der Link zur Datei |

Die Komponente steht auch dann auf der Seite, wenn nichts läuft. Sonst würde ihr Statusbereich verschwinden, bevor Screenreader das Ende ansagen. Steht der Fokus am Ende auf „Abbrechen“, gibt sie ihn an den Slot weiter.

### `DbfGoal`

```vue-html
<DbfGoal :reached="4300" :target="5000">
  <template #value>4.300&#8239;€</template>
  von 5.000&#8239;€ für die Rampe am Nachbarschaftshaus
</DbfGoal>
```

```ts
const { reached, target, ring = false } = defineProps<{
  reached: number
  target: number
  ring?: boolean
}>()

defineSlots<{ value(): unknown; default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `reached` | Prop | `number` | – | Pflicht. Was schon da ist |
| `target` | Prop | `number` | – | Pflicht. Wie viel es werden soll. Aus beiden Zahlen zeichnet die Komponente den Balken oder den Ring. |
| `ring` | Prop | `boolean` | `false` | Zeigt den Ring statt des Balkens |
| `value` | Slot | – | – | Die große Zahl mit ihrer Einheit |
| `default` | Slot | – | – | Wie viel es werden soll und wofür |

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfLoading(
    loading: Boolean,
    label: String,
    modifier: Modifier = Modifier,
    slowLabel: String = "Das dauert länger als sonst.",
    loadedLabel: String? = null,
)

@Composable
fun DbfProgress(
    running: Boolean,
    label: String,
    progress: () -> Float,
    valueText: String,
    modifier: Modifier = Modifier,
    doneLabel: String? = null,
    onCancel: (() -> Unit)? = null,
    content: @Composable () -> Unit,
)

@Composable
fun DbfGoal(
    reached: Float,
    target: Float,
    value: String,
    label: String,
    modifier: Modifier = Modifier,
    ring: Boolean = false,
)
```

```kotlin
DbfLoading(
    loading = state.isLoading,
    label = "Die Termine werden geladen.",
    loadedLabel = "Die Termine sind geladen.",
)
EventList(state.events)
```

- Den Ring zeichnet die Komponente selbst. Das Ladezeichen von Material&nbsp;3 nimmst du nicht, denn es bewegt sich, solange es da ist.
- Der Ring dreht sich höchstens fünf Sekunden lang. Sind Animationen auf dem Gerät ausgeschaltet, steht er still.
- `DbfLoading` wartet selbst eine Sekunde, bevor etwas erscheint. Die Komponente steht auch dann auf dem Bildschirm, wenn nichts lädt. So kann TalkBack am Ende `loadedLabel` ansagen.
- Der Satz hat `liveRegion = LiveRegionMode.Polite`. So sagt TalkBack ihn an, auch wenn er sich ändert.
- `progress` ist der Anteil von 0 bis 1, wie bei Material&nbsp;3. `DbfProgress` setzt `progressBarRangeInfo` und nennt TalkBack `valueText` als `stateDescription`.
- `content` steht an der Stelle des Balkens, solange nichts läuft. Steht der Fokus am Ende auf „Abbrechen“, geht er dorthin.
- Zahl und Text eines Ziels sind für TalkBack ein Element. Balken und Ring bekommt TalkBack nicht.
- Der Ring eines Ziels nimmt die Winkel aus `DbfTokens.Ring.filledFrom` und dieselben Farben wie im Web, auch mit mehr Kontrast.
- Zieht jemand eine Liste nach unten, um sie zu erneuern (`PullToRefreshBox`), zeigt Android sein eigenes Zeichen. Es gibt immer auch einen Button „Aktualisieren“, denn nicht alle können ziehen.

## Schnittstelle: SwiftUI

```swift
public struct DbfLoading: View {
    public init(
        _ label: LocalizedStringKey,
        isLoading: Bool,
        slowLabel: LocalizedStringKey = "Das dauert länger als sonst.",
        loadedLabel: LocalizedStringKey? = nil
    )
}

public struct DbfProgress<Content: View>: View {
    public init(
        _ label: LocalizedStringKey,
        isRunning: Bool,
        value: Double,
        total: Double = 100,
        valueText: LocalizedStringKey,
        doneLabel: LocalizedStringKey? = nil,
        onCancel: (() -> Void)? = nil,
        @ViewBuilder content: () -> Content
    )
}

public struct DbfGoal: View {
    public init(
        reached: Double,
        target: Double,
        value: LocalizedStringKey,
        label: LocalizedStringKey,
        showsRing: Bool = false
    )
}
```

```swift
DbfProgress(
    "Protokoll.pdf wird hochgeladen",
    isRunning: upload.isRunning,
    value: upload.sent,
    total: upload.size,
    valueText: "12 von 20 MB",
    onCancel: { upload.cancel() }
) {
    DbfButton("Hochladen") { upload.start() }
}
```

- Den Ring zeichnet die Komponente selbst. `ProgressView` ohne Wert nimmst du nicht, denn es bewegt sich, solange es da ist.
- Apple rät, ein Ladezeichen immer in Bewegung zu halten, damit die App nicht eingefroren wirkt. Bei uns zeigt der Satz, der nach fünf Sekunden dazukommt, dass die App noch arbeitet.
- Mit „Bewegung reduzieren“ (`accessibilityReduceMotion`) steht der Ring von Anfang an still.
- Beginn und Ende sagt VoiceOver mit `AccessibilityNotification.Announcement` an (ab iOS&nbsp;17).
- Beschriftung, Balken und Wert sind für VoiceOver ein Element. Sein Wert ist `valueText`.
- Bei einem Ziel sind Zahl und Text ein Element. Balken und Ring bekommt VoiceOver nicht.
- `content` steht an der Stelle des Balkens, solange nichts läuft. Steht VoiceOver am Ende auf „Abbrechen“, geht es dorthin (`accessibilityFocused`).
- Zieht jemand eine Liste nach unten, um sie zu erneuern (`.refreshable`), zeigt iOS sein eigenes Zeichen. Auch hier gibt es einen Button „Aktualisieren“.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-selected` | Ring, Füllung des Balkens und volle Segmente |
| `--dbf-color-role-text` | Sätze, Beschriftung und Werte, mit mehr Kontrast auch volle Segmente |
| `--dbf-color-role-border-disabled` | Leere Segmente eines Ziels |
| `--dbf-color-role-border-control` | Rahmen des Balkens |
| `--dbf-color-role-heading` | Zahl eines Ziels |
| `--dbf-border-hairline`, `--dbf-border-control` | Stärke des Rahmens, mit mehr Kontrast doppelt |
| `--dbf-ring-filled-0` bis `--dbf-ring-filled-9` | Winkel, ab dem die Segmente des Rings voll sind |
| `--dbf-radius-stripe` | Rundes Ende des Balkens und seiner Füllung |
| `--dbf-text-measure-setting` | Größte Breite des Balkens und eines Ziels mit Balken, 24&#8239;em |
| `--dbf-layout-goal-ring-share` | Größe des Rings eines Ziels, 1,6-mal so hoch wie die Schrift der Zahl. In Apps: `DbfTokens.Layout.goalRingShare` |

## Verwandte Komponenten

- [Button](/komponenten/button) – zeigt den Ring, während seine Aktion läuft
- [Notice](/komponenten/notice){lang=en} – das Ergebnis, wenn etwas nicht geklappt hat
- [Motive aus dem Logo](/marke/motive) – woher der Ring kommt
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Nielsen (1993): [Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/){lang=en}. <span lang="en">Nielsen Norman Group</span> – bis zu einer Sekunde reißt der Gedanke nicht ab. Ab etwa zehn Sekunden soll man sehen, wie weit etwas ist.
- Viget (2017): [A Bone to Pick with Skeleton Screens](https://web.archive.org/web/2024/https://www.viget.com/articles/a-bone-to-pick-with-skeleton-screens){lang=en}. Archiviert vom <span lang="en">Internet Archive</span> – 136 Menschen, drei Arten zu warten. Die grauen Flächen schnitten in allen Messungen am schlechtesten ab.
- Holliday (2014): [Do less – Problems as shared spaces](https://designnotes.blog.gov.uk/2014/07/07/do-less-problems-as-shared-spaces/){lang=en}. <span lang="en">Design in government</span> – die meisten sahen die Fortschrittsanzeige nicht. Ohne sie füllten genauso viele den Antrag fertig aus.
- GOV.UK (2026): [Question pages](https://design-system.service.gov.uk/patterns/question-pages/){lang=en}. <span lang="en">GOV.UK Design System</span> – zuerst ohne Fortschrittsanzeige testen, sonst in Worten.
- Cryder und andere (2013): [Goal gradient in helping behavior](https://www.cmu.edu/dietrich/sds/docs/loewenstein/GoalGradBeh.pdf){lang=en}. <span lang="en">Journal of Experimental Social Psychology</span> – ein Versuch mit Spendenbriefen und drei Ständen: 10, 66 und 85&#8239;%.
- Apple (2026): [Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators){lang=en}. <span lang="en">Human Interface Guidelines</span> – genaue Angaben statt „Lädt“, ein ehrliches Tempo, möglichst ein Button zum Abbrechen.
- Roselli (2020): [More Accessible Skeletons](https://adrianroselli.com/2020/11/more-accessible-skeletons.html){lang=en} – von fünf Screenreadern beachtete nur JAWS `aria-busy`.
- W3C (2023): [Understanding Success Criterion 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html){lang=en} – wann ein Ladezeichen eine Ausnahme ist: nur, wenn in dieser Zeit niemand etwas anderes tun kann und die Seite sonst eingefroren wirken würde.
