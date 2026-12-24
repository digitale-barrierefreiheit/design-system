---
title: Bausteine für Seiten
description: Die CSS-Klassen des Design-Systems, aus denen Websites und Web-Anwendungen zusammengesetzt werden – mit Zweck, Beispiel und Markup.
# The bricks are third-level headings, so the in-page navigation lists them too.
outline: [2, 3]
---

# Bausteine für Seiten

<p class="lead">Websites des Vereins bestehen aus wenigen, benannten Bausteinen. Jeder Baustein ist eine CSS-Klasse, die sagt, was ein Element ist – nicht, wie es aussieht.</p>

## So arbeitest du mit dem CSS-Paket

Das Paket `@digitale-barrierefreiheit/css` baut auf Tailwind CSS in Version&nbsp;4 auf. Es enthält die Design-Tokens, Grundstile für HTML-Elemente, die Bausteine auf dieser Seite und die Klassen der [Komponenten](/komponenten/).

Dein Projekt bindet Tailwind CSS selbst ein, und zwar genau einmal. In die zentrale CSS-Datei deines Projekts schreibst du zwei Zeilen:

```css
@import 'tailwindcss';
@import '@digitale-barrierefreiheit/css';
```

Danach stehen Schriften, Farben, Abstände, Fokusrahmen und alle Bausteine bereit. Heller und dunkler Modus, Farben mit mehr Kontrast, Druck und Kontrastmodi von Windows sind schon eingebaut. Für einen Umschalter zwischen hellem und dunklem Modus liest das Paket das Attribut `data-dbf-color-scheme` am Element `html` (Entscheidung D&#8209;064). Worauf du beim Umschalter selbst achten musst, steht unter [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus).

Das Paket steht unter der <span lang="en">MIT-</span>Lizenz, einer kurzen, weit verbreiteten Lizenz für Software. Du darfst es auch für eigene Projekte verwenden. Eine Ausnahme ist der Ring aus dem Logo im betonten Band und im Ladezeichen des Buttons: Er steht nicht unter dieser Lizenz. Du darfst ihn trotzdem als Teil des Pakets verwenden und weitergeben, aber nur unverändert und nur dort, wo das Paket ihn zeigt. Was sonst gilt, etwa für die Schriften, steht unter [Lizenzen](/lizenzen).

### Im Markup nur sprechende Klassen

Im HTML stehen nur die Klassen des Design-Systems und deine eigenen sprechenden Klassen – also Klassen, deren Name sagt, was ein Element ist. Tailwind-Utilities wie `flex`, `p-4` oder `text-blue-700` gehören nie ins Markup.

Der Grund: Eine Klasse wie `key-figure` sagt, was das Element ist. Ändert sich die Gestaltung, ändert sich eine Stelle im CSS – nicht hundert Stellen im Markup. Außerdem bleibt das Markup lesbar, auch für Redakteur:innen, die kein CSS schreiben.

```html
<!-- So: sagt, was es ist -->
<section class="band band-calm">…</section>

<!-- Nicht so: beschreibt nur das Aussehen -->
<section class="bg-blue-50 py-24 px-9">…</section>
```

### Eigene Klassen schreibst du mit `@apply`

Braucht dein Projekt etwas, das es hier nicht gibt, schreibst du eine eigene Klasse. Sie bekommt einen Namen aus deinem Fachgebiet, etwa `event-date` oder `membership-fee`. Darin setzt du Tailwind-Utilities mit `@apply` zusammen, in der Ebene `components`:

```css
@layer components {
  .event-date {
    @apply m-0 text-small font-semibold text-text-muted;
  }
}
```

Farben nimmst du immer über die Farbrollen, also `text-text`, `text-text-muted`, `bg-background`, `bg-action` oder `border-border`. Dann folgt deine Klasse automatisch dem dunklen Modus, dem Druck und den Flächen, auf denen sie steht. Feste Farbwerte oder Pixelmaße schreibst du nie ins CSS – sie kommen aus den [Design-Tokens](/digital/tokens).

Brauchst du doch eine Regel nur für den dunklen Modus, nimmst du die Variante `dark:`. Sie steht immer vor `before:` und `after:`. `dark:before:…` wirkt, `before:dark:…` verwirft der Browser stillschweigend. Schreibst du eine Regel direkt für `::before` oder `::after`, wirkt `dark:` darin nie. Dort nimmst du nur Farbrollen.

Auch wenn jemand auf dem Gerät [mehr Kontrast](/marke/farben#mehr-kontrast) eingestellt hat, reichen die Farbrollen fast immer: Sie bekommen dann von selbst andere Farben. Soll sich noch mehr ändern als die Farbe, etwa die Breite einer Linie, nimmst du die Variante `more-contrast:`. Sie wirkt auch auf Papier. Eine Regel nur für den Bildschirm schreibst du deshalb in `@media screen`.

Zeichnest du einen Streifen der Marke als Hintergrund, wie den Streifen vor einer Dachzeile, ergänzt du `ornament-fill`. Denn Browser drucken Hintergründe in der Grundeinstellung nicht, und im Kontrastmodus verschwinden sie. Mit `ornament-fill` erscheint der Streifen auch auf Papier, und im Kontrastmodus nimmt er die Farbe der Schrift daneben an.

### In Vue-Komponenten mit `@reference`

In Vue und Nuxt wird jeder `<style scoped>`-Block getrennt verarbeitet. Damit `@apply` dort die Tokens und Varianten kennt, verweist du mit `@reference` auf die zentrale CSS-Datei deines Projekts. `@reference` lädt nichts doppelt, es macht nur die Namen bekannt.

```vue
<template>
  <p class="event-date">
    <time :datetime="iso">{{ label }}</time>
  </p>
</template>

<style scoped>
@reference '~/assets/css/main.css';

.event-date {
  @apply m-0 text-small font-semibold text-text-muted;
}
</style>
```

Jeder solche Block ist ein eigener Durchlauf von Tailwind und kostet Bauzeit. Für einzelne Werte reicht deshalb oft eine CSS-Variable: `color: var(--dbf-color-role-text-muted);`.

## Bausteine für das Layout

Layout-Bausteine teilen eine Seite in Abschnitte, Flächen und Spalten. Sie lassen sich verschachteln: Ein Band enthält einen Abschnitt, der Abschnitt enthält Spalten.

Die Beispiele auf dieser Seite setzen Überschriften als h4, damit die Gliederung dieser Seite stimmt. Im Code darunter steht die Ebene, die eine echte Seite verwenden würde.

### Seitenbreite: `.page-content`

Begrenzt den Inhalt auf die Seitenbreite von höchstens 80&#8239;rem (1280&#8239;px) und hält seitlich Abstand zum Bildschirmrand. Auf schmalen Bildschirmen ist der Rand 1,25&#8239;rem breit, ab 40&#8239;rem Breite 2,25&#8239;rem. So bleibt Text nie am Rand kleben, auch nicht auf einem Smartphone mit 320&#8239;px.

```html
<div class="page-content">
  <h2>Termine</h2>
  <p>…</p>
</div>
```

### Abschnitt: `.section`

Gibt einem Abschnitt der Seite den Abstand nach oben und unten: 6&#8239;rem auf breiten, 3,5&#8239;rem auf schmalen Bildschirmen. Gleichmäßige Abstände zwischen Abschnitten machen die Gliederung sichtbar, ohne Linien oder Kästen. `.section` und `.page-content` stehen oft am selben Element.

```html
<section class="section page-content">
  <h2>Mitmachen</h2>
  <p>…</p>
</section>
```

### Band: `.band`, `.band-calm`, `.band-emphasis`, `.band-without-ring`

Ein Band ist eine Fläche über die ganze Breite der Seite. Es trennt Abschnitte stärker als ein Abstand. Ein Band setzt die Farbrollen für seinen Inhalt neu. Text, Links, Überschriften und Buttons im Band passen sich deshalb von selbst an. Formulare und Codebeispiele stellst du nie auf ein Band. Dort erreicht die Farbe für Fehler im hellen Modus keine 7&#8239;:&#8239;1, und die Farben für Code gelten nur auf dem Hintergrund der Seite.

- `.band-calm` ist das ruhige Band, hellblau im hellen und dunkelgrau im dunklen Modus. Es setzt einen Abschnitt leicht ab, etwa ein Zitat oder die Kontaktdaten.
- `.band-emphasis` ist das betonte Band mit heller Schrift, im hellen Modus Marineblau, im dunklen Blau 900. Oben rechts scheint ein Bogen des Rings aus dem Logo durch. Nimm es sparsam, höchstens einmal pro Seite – für das, worum es auf der Seite eigentlich geht. Auf dem betonten Band steht nie eine [Notice](/komponenten/notice) (Vorschlag D&#8209;095).
- `.band-without-ring` lässt den Bogen weg. Nimm die Klasse, wenn im Band schon ein Ring steht, etwa im Logo – zwei Ringe in einer Ansicht konkurrieren.

Ist das betonte Band schmaler als 48&#8239;rem, zeigt es keinen Bogen, weil er dort quer durch den Text laufen würde. Den Inhalt eines Bandes setzt du in ein Element mit `.page-content`, das direkt im Band steht. Dann beginnt er auf derselben Linie wie der übrige Inhalt der Seite. Im betonten Band endet er vor dem Bogen, auch bei einer langen Überschrift.

Im Druck werden alle Bänder weiß, und der Bogen entfällt. Das spart Toner und hält Text auf Papier lesbar. Im Kontrastmodus entfallen die Flächen und der Bogen.

<figure class="example"><div class="example-stage"><section class="band band-emphasis"><div class="section page-content stack"><p class="kicker">Mitglied werden</p><h4 class="example-section-title">Gemeinsam bauen wir Barrieren ab.</h4><p>Mitglieder bestimmen mit, wofür sich der Verein einsetzt.</p><p><a class="call-to-action file-link" href="https://digitale-barrierefreiheit.org/files/mitgliedsantrag.pdf">Mitgliedsantrag herunterladen <span class="file-link-details">(PDF, 96&#8239;KB)</span></a></p></div></section></div><figcaption class="example-caption">Betontes Band mit eigenen Farbrollen. Ist es breit genug, scheint oben rechts ein Bogen des Rings durch.<span class="example-in-contrast-theme"> Im Kontrastmodus entfallen Fläche und Bogen.</span><span class="example-on-paper"> Auf Papier wird das Band weiß, ohne Bogen.</span></figcaption></figure>

```html
<section class="band band-emphasis">
  <div class="section page-content stack">
    <p class="kicker">Mitglied werden</p>
    <h2>Gemeinsam bauen wir Barrieren ab.</h2>
    <p>
      Mitglieder bestimmen mit,
      wofür sich der Verein einsetzt.
    </p>
    <p>
      <a
        class="call-to-action file-link"
        href="/files/mitgliedsantrag.pdf">Mitgliedsantrag
        herunterladen <span
          class="file-link-details">(PDF, 96&#8239;KB)</span></a>
    </p>
  </div>
</section>
```

<figure class="example"><div class="example-stage"><section class="band band-calm"><div class="section page-content stack"><h4 class="example-section-title">Barriere melden</h4><p>Hast du eine Barriere gefunden oder brauchst du einen Inhalt in einer anderen Form? Dann melde dich bei uns.</p></div></section></div><figcaption class="example-caption">Ruhiges Band. Es setzt einen Abschnitt ab, ohne ihn zu betonen.<span class="example-in-contrast-theme"> Im Kontrastmodus entfällt die Fläche.</span><span class="example-on-paper"> Auf Papier wird das Band weiß.</span></figcaption></figure>

```html
<section class="band band-calm">
  <div class="section page-content stack">
    <h2>Barriere melden</h2>
    <p>
      Hast du eine Barriere gefunden oder brauchst du
      einen Inhalt in einer anderen Form? …
    </p>
  </div>
</section>
```

### Lesebreite: `.reading`

Begrenzt einen Block auf eine Zeilenlänge von etwa 70&#8239;Zeichen. Längere Zeilen ermüden beim Lesen, und das Auge findet den Anfang der nächsten Zeile schlechter. `.lead` und `.prose` bringen diese Breite schon mit; `.reading` brauchst du für alles andere, etwa ein Formular.

```html
<form class="reading stack">…</form>
```

### Zwei Spalten: `.split`, `.split-reverse`

Teilt einen Bereich in zwei Spalten im Verhältnis 2&#8239;:&#8239;3. Die zweite Spalte ist breiter und trägt den Hauptinhalt, die erste ordnet ihn ein – etwa eine Überschrift links, Text rechts. Auf schmalen Bildschirmen stehen die Spalten untereinander, in der Reihenfolge des Markups. Die ungleiche Teilung wirkt ruhiger als zwei gleich breite Hälften.

`.split-reverse` stellt auf breiten Bildschirmen die erste Spalte nach rechts. Die Reihenfolge im Markup bleibt gleich. Screenreader und Tastatur folgen also immer dem Markup – schreib das Wichtigere deshalb zuerst.

<figure class="example"><div class="example-stage"><div class="split"><h4>Unsere Arbeit</h4><div class="stack"><p>Wir schaffen Bewusstsein für digitale Barrieren: durch Veranstaltungen, Publikationen und öffentlichkeitswirksame Aktionen.</p><p>Wir unterstützen Verwaltungen, Bildungseinrichtungen und Initiativen auf ihrem Weg zu mehr Barrierefreiheit. Unabhängig und gemeinnützig.</p></div></div></div><figcaption class="example-caption">Zwei Spalten im Verhältnis 2&#8239;:&#8239;3; auf schmalen Bildschirmen untereinander.</figcaption></figure>

```html
<div class="split">
  <h2>Unsere Arbeit</h2>
  <div class="stack">
    <p>
      Wir schaffen Bewusstsein für digitale Barrieren: …
    </p>
    <p>
      Wir unterstützen Verwaltungen,
      Bildungseinrichtungen und Initiativen …
    </p>
  </div>
</div>
```

### Stapel: `.stack`

Setzt Blöcke mit einem gleichmäßigen Abstand von 1,5&#8239;rem untereinander. Die Außenabstände der einzelnen Elemente werden dabei aufgehoben. So entsteht derselbe Rhythmus, egal ob eine Überschrift, ein Absatz oder ein Button folgt.

```html
<div class="stack">
  <h2>Mitglied werden</h2>
  <p>
    Jeder Beitrag stärkt unsere Arbeit
    für digitale Inklusion in Deutschland.
  </p>
  <p>
    <a
      class="call-to-action file-link"
      href="/files/mitgliedsantrag.pdf">Mitgliedsantrag
      herunterladen <span
        class="file-link-details">(PDF, 96&#8239;KB)</span></a>
  </p>
</div>
```

## Bausteine für Inhalte

Inhalts-Bausteine sind wiederkehrende Elemente von Texten. Einige greifen eine Form aus dem Logo auf: den Streifen, den Ring, die Sprechblase, den Weg von Blau nach Gelb.

### Dachzeile: `.kicker`

Eine kurze Zeile über einer Überschrift, die das Thema oder die Rubrik nennt. Vor ihr steht ein Streifen aus dem Logo, auf dem betonten Band in Gelb. In Fenstern unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, steht der Streifen darüber. So haben lange Wörter die ganze Zeile. Die Dachzeile ist ein Absatz, keine Überschrift. Sie gehört deshalb vor die Überschrift, nicht in sie.

<figure class="example"><div class="example-stage"><div class="stack"><p class="kicker">Veranstaltung</p><h4>Barrierefreie PDFs in der Praxis</h4></div></div><figcaption class="example-caption">Dachzeile mit dem Streifen aus dem Logo über einer Überschrift.</figcaption></figure>

```html
<p class="kicker">Veranstaltung</p>
<h3>Barrierefreie PDFs in der Praxis</h3>
```

### Vorspann: `.lead`

Der erste Absatz einer Seite oder eines Abschnitts, größer gesetzt. Er sagt in ein bis zwei Sätzen, worum es geht. Wer nur den Vorspann liest, soll entscheiden können, ob sich das Weiterlesen lohnt.

<figure class="example"><div class="example-stage"><p class="lead">Seit dem 28.&nbsp;Juni 2025 gilt das Barrierefreiheits&shy;stärkungs&shy;gesetz. Wir erklären, welche Angebote es betrifft und was jetzt zu tun ist.</p></div><figcaption class="example-caption">Vorspann in größerer Schrift, auf Lesebreite begrenzt.</figcaption></figure>

```html
<p class="lead">
  Seit dem 28.&nbsp;Juni 2025 gilt das
  Barrierefreiheits&shy;stärkungs&shy;gesetz. …
</p>
```

### Fließtext: `.prose`

Für längere Texte aus dem Redaktionssystem oder aus Markdown. `.prose` setzt Abstände zwischen Absätzen, Überschriften und Listen und begrenzt die Zeilenlänge. Über einer `<h2>` bleiben 5&#8239;rem frei und über einer `<h3>` 2,5&#8239;rem, in diesem Handbuch (Entscheidung D&#8209;095) und auf jeder anderen Website (Vorschlag D&#8209;095). Über einer `<h4>` sind es 2&#8239;rem (Vorschlag D&#8209;095). So sieht man, was zusammengehört. In Fenstern unter 20&#8239;rem Breite sind es 3,5&#8239;rem, 1,75&#8239;rem und 1,5&#8239;rem (Vorschlag D&#8209;095). Listen behalten ihre Punkte und Nummern, damit Screenreader sie als Listen ansagen. Die Aufzählungszeichen sind blau. Auch diese Seite steht in `.prose`.

```html
<article class="prose">
  <h2>Was das Gesetz verlangt</h2>
  <p>…</p>
  <ul>
    <li>…</li>
  </ul>
</article>
```

### Kennzahlen: `.key-figures`

Wenige Zahlen, groß gesetzt, jede mit Beschriftung und Quelle. Unter jeder Zahl steht ein Streifen, der in vier Stufen von Blau nach Gelb geht – wie das Logo. Zahlen sind in Ziffern gleicher Breite gesetzt.

Die Quelle ist Pflicht. Eine Zahl ohne Quelle ist eine Behauptung, und für einen Verein, der für Glaubwürdigkeit steht, reicht das nicht. Zeig höchstens vier Zahlen. Mehr Zahlen gehören in eine Tabelle. Auf Folien steht jede Kennzahl allein (Vorschlag D&#8209;091, siehe [Kennzahl auf Folien](/digital/praesentationen#kennzahl)).

<figure class="example"><div class="example-stage"><ul class="key-figures"><li class="key-figure"><p class="key-figure-value">7,8</p><p class="key-figure-label">Millionen Menschen in Deutschland haben eine amtlich anerkannte schwere Behinderung.</p><p class="key-figure-source">Stand: Ende 2025. Quelle: Statistisches Bundesamt, Pressemitteilung Nr.&nbsp;246, 2026</p></li><li class="key-figure"><p class="key-figure-value">12,1&#8239;%</p><p class="key-figure-label">der Erwachsenen in Deutschland können nur eingeschränkt lesen und schreiben.</p><p class="key-figure-source">Erwachsene von 18&nbsp;bis&nbsp;64 Jahren, die Deutsch sprechen. Quelle: LEO-Studie, Universität Hamburg, 2018</p></li></ul></div><figcaption class="example-caption">Zwei Kennzahlen mit Beschriftung und Quelle.</figcaption></figure>

```html
<ul class="key-figures">
  <li class="key-figure">
    <p class="key-figure-value">7,8</p>
    <p class="key-figure-label">
      Millionen Menschen in Deutschland haben
      eine amtlich anerkannte schwere Behinderung.
    </p>
    <p class="key-figure-source">
      Stand: Ende 2025. Quelle: Statistisches Bundesamt,
      Pressemitteilung Nr.&nbsp;246, 2026
    </p>
  </li>
  …
</ul>
```

### Zitat: `.quotation`

Ein Zitat in Form einer Sprechblase: Die Linie am Anfang des Zitats läuft unter dem Zitat weiter bis zum Namen der Person – wie der Fuß der Sprechblase im Logo. Zitiere nur, was eine Person wirklich gesagt oder geschrieben hat, und nenne sie. Erfundene Stimmen schaden dem Vertrauen.

<figure class="example"><div class="example-stage"><figure class="quotation"><blockquote><p>Wir geben digitaler Inklusion eine Stimme.</p></blockquote><figcaption>Aussage unseres Logos</figcaption></figure></div><figcaption class="example-caption">Zitat mit Herkunftsangabe; die Linie verbindet Zitat und Quelle.</figcaption></figure>

```html
<figure class="quotation">
  <blockquote>
    <p>Wir geben digitaler Inklusion eine Stimme.</p>
  </blockquote>
  <figcaption>Aussage unseres Logos</figcaption>
</figure>
```

### Schritte: `.steps`

Eine nummerierte Liste echter Schritte, die nacheinander passieren. Die Ziffern stehen groß vor jedem Schritt. Nimm `.steps` nur, wenn die Reihenfolge zählt – zum Beispiel für einen Antrag. Drei Vorteile in eine Liste mit Nummern zu packen, wäre irreführend.

Schreib `role="list"` an jedes `<ol class="steps">`. Die Liste zeigt keine normalen Listenzeichen, und Safari mit VoiceOver sagt solche Listen sonst nicht als Liste an.

<figure class="example"><div class="example-stage"><ol class="steps" role="list"><li><p class="step-title">Antrag ausfüllen</p><p class="step-text">Das Formular hat zwei Seiten. Gesundheitliche Angaben sind freiwillig.</p></li><li><p class="step-title">Antrag abschicken</p><p class="step-text">Unterschreib ihn und schick ihn an den Vorstand.</p></li><li><p class="step-title">Entscheidung abwarten</p><p class="step-text">Der Vorstand entscheidet über deinen Antrag.</p></li></ol></div><figcaption class="example-caption">Drei Schritte in fester Reihenfolge, mit großen Ziffern.</figcaption></figure>

```html
<ol class="steps" role="list">
  <li>
    <p class="step-title">Antrag ausfüllen</p>
    <p class="step-text">Das Formular hat zwei Seiten. …</p>
  </li>
  …
</ol>
```

### Verzeichnis: `.entry-list`

Ein Verzeichnis von Links, jeder mit einer kurzen Beschreibung. Auf breiten Bildschirmen steht es in zwei Spalten. Feine Linien statt Kästen trennen die Einträge. Eine Reihe gleicher Kacheln mit Symbolen wirkt austauschbar; Linien und Text lassen den Inhalt sprechen.

Technisch ist es eine Beschreibungsliste (`<dl>`), deren Paare in `<div>` stehen. Die Links sind mindestens 44&#8239;px hoch, damit man sie gut trifft.

<figure class="example"><div class="example-stage"><dl class="entry-list"><div><dt><a href="/digital/tokens">Design-Tokens</a></dt><dd>Die gespeicherten Werte für Farben, Schriften und Abstände.</dd></div><div><dt><a href="/komponenten/">Komponenten</a></dt><dd>Bedienelemente für Web, Android und iOS.</dd></div></dl></div><figcaption class="example-caption">Verzeichnis mit zwei Einträgen, getrennt durch feine Linien.</figcaption></figure>

```html
<dl class="entry-list">
  <div>
    <dt><a href="/digital/tokens">Design-Tokens</a></dt>
    <dd>
      Die gespeicherten Werte
      für Farben, Schriften und Abstände.
    </dd>
  </div>
  …
</dl>
```

### Markierung: `<mark>` und `.key-phrase` {#markierung}

Die Markierung legt den gelben Streifen aus dem Logo hinter den unteren Teil des Textes. Seine Ränder sind leicht weich, sodass er wie ein echter Textmarker in den Hintergrund übergeht. Der Text behält seine Farbe und bleibt so lesbar. Markiere höchstens eine Wortgruppe pro Absatz, wenige pro Seite, sonst verliert die Markierung ihre Wirkung.

Es gibt zwei Arten, mit demselben Aussehen:

- `<mark>` hebt eine Stelle hervor, die für den Inhalt wichtig ist. Manche Screenreader sagen dabei „markiert“ an. Nimm `<mark>` deshalb nur für Stellen, die wirklich relevant sind, etwa die entscheidende Frist in einem Text.
- `<span class="key-phrase">` betont ein Schlüsselwort der Marke in einer Überschrift oder einem großen Satz. Screenreader sagen nichts an, denn die Betonung ist hier Gestaltung, keine Information.

Form und Lage der Markierung sind in jedem Modus gleich. Hinter dunkler Schrift ist sie gelb. Hinter heller Schrift, also im dunklen Modus und auf dem betonten Band, ist sie ein tiefes Gold, denn helle Schrift auf Gelb wäre nicht lesbar. Die Farbe kommt aus der Farbrolle `marker`; die Schrift erreicht auf ihr mindestens 7&#8239;:&#8239;1. Du darfst die Markierung also auch auf dem betonten Band verwenden. Im Druck und in Kontrastmodi wird sie zur Unterstreichung.

<figure class="example"><div class="example-stage"><div class="stack"><h4>Inklusion beginnt <span class="key-phrase">online</span></h4><p><mark>Seit dem 28.&nbsp;Juni 2025</mark> müssen viele Onlineshops, Bank-Apps und E-Books barrierefrei sein.</p></div></div><figcaption class="example-caption">Oben die Betonung eines Schlüsselworts in einer Überschrift (<code>.key-phrase</code>), unten eine wichtige Stelle im Text (<code>&lt;mark&gt;</code>).</figcaption></figure>

```html
<h2>
  Inklusion beginnt <span class="key-phrase">online</span>
</h2>
<p>
  <mark>Seit dem 28.&nbsp;Juni 2025</mark> müssen viele
  Onlineshops, Bank-Apps und E-Books barrierefrei sein.
</p>
```

### Zahlen und Kennungen: `.numeric`, `.identifier`

In einer Tabellenspalte mit Zahlen bekommt jede Zelle die Klasse `.numeric`. Dann sind alle Ziffern gleich breit und stehen rechtsbündig untereinander. So lassen sich Zahlen leicht vergleichen. In den Markdown-Tabellen dieses Handbuchs bekommen die Zellen einer rechtsbündigen Spalte (`---:`) die Klasse von selbst.

Kennungen wie eine IBAN, eine Mitgliedsnummer oder ein Aktenzeichen bekommen `.identifier`. Dort hat die Null einen Schrägstrich, und alle Ziffern sind gleich breit. So kann man die Kennung sicher abschreiben. Das kleine „l“ und das große „I“ unterscheiden sich am Bildschirm ohnehin in jedem Text. Auch auf Papier stehen Kennungen in Inter, nicht in Facit, damit diese Formen erhalten bleiben. Warum Fließtext keine gleich breiten Ziffern bekommt, steht bei der [Typografie](/marke/typografie).

<figure class="example"><div class="example-stage"><div class="stack"><div class="reading"><div class="table-scroll" role="region" aria-label="Tabelle: Farben und ihr Kontrast zu Weiß" tabindex="0"><table><thead><tr><th scope="col">Farbe</th><th scope="col" class="numeric">Kontrast zu Weiß</th></tr></thead><tbody><tr><td>Blau</td><td class="numeric">5,1&#8239;:&#8239;1</td></tr><tr><td>Blau 700</td><td class="numeric">7,7&#8239;:&#8239;1</td></tr><tr><td>Marineblau (Blau 800)</td><td class="numeric">10,8&#8239;:&#8239;1</td></tr><tr><td>Anthrazit</td><td class="numeric">13,2&#8239;:&#8239;1</td></tr></tbody></table></div></div><p>IBAN<br><span class="identifier">DE00 1234 5678 9012 3456 78</span></p></div></div><figcaption class="example-caption">Oben eine Spalte mit Zahlen (<code>.numeric</code>), unten eine erfundene, ungültige IBAN (<code>.identifier</code>). Die Kontrastwerte stammen von der Seite <a href="/marke/farben">Farben</a>.</figcaption></figure>

```html
<td class="numeric">48,50&#8239;€</td>
<p>
  IBAN<br>
  <span
    class="identifier">DE00 1234 5678 9012 3456 78</span>
</p>
```

### Symbole: `.icon`

Ein Symbol steht neben einem Wort und trägt die Klasse seiner Bedeutung. Es nimmt die Farbe der Schrift daneben an und wächst mit ihr. Für Screenreader ist es verborgen, denn das Wort sagt schon alles. Welche Symbole es gibt und wann eines ohne Wort stehen darf, steht bei den [Symbolen](/marke/symbole). Die Symbole hat der Verein beschlossen (Entscheidung D&#8209;048).

<figure class="example"><div class="example-stage"><p><button type="button" class="button-secondary"><span class="icon icon-print" aria-hidden="true"></span>Seite drucken</button></p></div><figcaption class="example-caption">Ein Symbol neben seinem Wort, in der Farbe der Beschriftung.</figcaption></figure>

```html
<button type="button" class="button-secondary">
  <span class="icon icon-print" aria-hidden="true"></span>
  Seite drucken
</button>
```

### Links: `.file-link`, `.link-external`, `.link-list`

Ein Link im Text braucht keine Klasse. Ein Link auf eine Datei bekommt `.file-link`: Er sagt, was die Datei enthält, und nennt Format und Größe in `.file-link-details`, etwa „Satzung (PDF,&nbsp;388&#8239;KB)“. Ein Link auf eine andere Website bekommt `.link-external` und am Ende den versteckten Text „(externer Link)“ (Entscheidung D&#8209;052). Links, die für sich stehen, kommen in eine Liste mit `.link-list`, ein Link pro Eintrag. Dort ist jeder Link mindestens 44&#8239;×&#8239;44 CSS-Pixel groß. Wie die Links aussehen und wann du welche Klasse nimmst, steht bei der [Komponente Link](/komponenten/link).

<figure class="example"><div class="example-stage"><ul class="link-list"><li><a class="file-link" href="/brand/logo/logo_light.svg">Bildmarke für helle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li><li><a class="link-external" href="https://www.gesetze-im-internet.de/bitv_2_0/">BITV 2.0<span class="visually-hidden"> (externer Link)</span></a></li></ul></div><figcaption class="example-caption">Eine Linkliste mit einem Link auf eine Datei und einem auf eine andere Website.</figcaption></figure>

```html
<ul class="link-list">
  <li>
    <a
      class="file-link"
      href="/brand/logo/logo_light.svg">Bildmarke
      für helle Flächen <span
        class="file-link-details">(SVG, 5&#8239;KB)</span></a>
  </li>
  <li>
    <a
      class="link-external"
      href="https://www.gesetze-im-internet.de/bitv_2_0/">BITV 2.0<span
        class="visually-hidden"> (externer Link)</span></a>
  </li>
</ul>
```

### Versteckter Text: `.visually-hidden`

Text mit `.visually-hidden` sieht man am Bildschirm nicht, Screenreader lesen ihn vor. So bekommt ein Button, der nur ein Symbol zeigt, seinen Namen, und ein Link auf eine andere Website den Zusatz „(externer Link)“. Versteckter Text ergänzt, was man sieht. Er sagt nie etwas anderes.

```html
<button type="button" class="button-quiet">
  <span class="icon icon-close" aria-hidden="true"></span>
  <span class="visually-hidden">Schließen</span>
</button>
```

### Doppelpunkt und Tausenderpunkt: `.gender-colon`, `.thousands-separator`

Den Doppelpunkt in „Nutzer\:innen“ und den Punkt in großen Zahlen zeichnet das CSS (Entscheidung D&#8209;030). Screenreader lesen dann „Nutzerinnen“, also die weibliche Form, und die Zahl als Ganzes, ohne ein Satzzeichen anzusagen. Ein leeres `<span>` steht an der Stelle des Zeichens. Wann du die Zeichen setzt, steht unter [Wie die Website den Doppelpunkt zeigt](/marke/sprache#wie-die-website-den-doppelpunkt-zeigt) und unter [Zahlen](/marke/sprache#zahlen).

```html
<p>Nutzer<span class="gender-colon"></span>innen</p>
<p>1<span class="thousands-separator"></span>024 Byte</p>
```

Steht so ein Zeichen in der Beschriftung eines Bedienelements, setzt du die ganze Beschriftung in ein weiteres `<span>`. Sonst rücken ihre Teile auseinander. Denn Buttons, Aufrufe, Toggle Buttons, Segmente, Checkboxen, Radio Buttons und Switches ordnen alles mit Abstand nebeneinander an, was direkt in ihnen steht.

```html
<button type="button" class="button">
  <span>
    Nutzer<span class="gender-colon"></span>innen anzeigen
  </span>
</button>
```

### Breite Tabellen: `.table-scroll`

Eine Tabelle, die breiter ist als der Bildschirm, darf die Seite nicht seitlich verschieben. Leg sie in `.table-scroll`: Dann scrollt nur die Tabelle, und eine Linie am Rand zeigt, dass dort noch Spalten folgen. Damit auch Tastaturnutzer:innen sie scrollen können, bekommt der Bereich `tabindex="0"`, die Rolle `region` und einen eindeutigen Namen. Im Handbuch geschieht das bei jeder Tabelle von selbst.

Die meisten Tabellen listen Einträge auf, etwa Klassen mit ihrer Wirkung. Auf schmalen Bildschirmen wird so eine Tabelle besser gestapelt als gescrollt: Jede Zeile wird ein Block, und über jedem Wert steht der Name seiner Spalte. Dafür bekommt jede Zelle den Namen ihrer Spalte in `data-label`. Weil Browser einer Tabelle, deren Darstellung sich ändert, ihre Bedeutung nehmen können (Roselli 2018), trägt jedes Element seine Rolle selbst. Ist der Bereich um die Tabelle schmaler als 36&#8239;rem, stapelt das CSS die Zeilen von selbst.

```html
<div
  class="table-scroll"
  role="region"
  tabindex="0"
  aria-label="Tabelle, Abschnitt „Beiträge“">
  <table role="table">
    <thead role="rowgroup">
      <tr role="row">
        <th role="columnheader">Mitgliedschaft</th>
        <th role="columnheader" class="numeric">
          Beitrag im Jahr
        </th>
      </tr>
    </thead>
    <tbody role="rowgroup">
      <tr role="row">
        <td role="cell" data-label="Mitgliedschaft">…</td>
        <td
          role="cell"
          data-label="Beitrag im Jahr"
          class="numeric">
          …
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

Eine Matrix vergleicht kurze Werte derselben Art in beide Richtungen, etwa die Kontraste der Logofarben auf verschiedenen Flächen. Sie funktioniert nur als Raster: Ihre Zellen bekommen keine Namen, und passt sie nicht in den Bereich, scrollt sie. Stehen in den Zellen Sätze oder gemischte Angaben, ist die Tabelle keine Matrix, auch wenn sie viele Spalten hat. In den Markdown-Tabellen dieses Handbuchs setzt das Programm, das aus ihnen die Seiten erzeugt, Namen und Rollen von selbst. Eine Matrix markierst du mit `{.table-matrix}` in einer eigenen Zeile unter der Tabelle, nach einer Leerzeile.

## Eine ganze Seite

So setzen sich die Bausteine zu einer kurzen Seite zusammen: Einstieg mit Dachzeile und Vorspann, ein Abschnitt in zwei Spalten mit Schritten und am Ende ein betontes Band mit einem Aufruf. Im Markup unten steht alles in `<main>`, und die Überschriften beginnen mit h1. Im Beispiel liegen sie zwei Ebenen tiefer, denn diese Handbuchseite hat schon eine h1, ein `<main>` und diesen Abschnitt. Ihre Größe folgt trotzdem ihrer Rolle auf einer echten Seite.

<figure class="example"><div class="example-stage"><section class="section page-content stack"><p class="kicker">Mitmachen</p><h3 class="example-page-title">Werde Mitglied im Verein</h3><p class="lead">Mitglieder bestimmen mit, wofür wir uns einsetzen. Jeder Beitrag stärkt unsere Arbeit für digitale Inklusion in Deutschland.</p></section><section class="band band-calm"><div class="section page-content split"><h4 class="example-section-title">So wirst du Mitglied</h4><ol class="steps" role="list"><li><p class="step-title">Antrag ausfüllen</p><p class="step-text">Das Formular hat zwei Seiten.</p></li><li><p class="step-title">Antrag abschicken</p><p class="step-text">Unterschreib ihn und schick ihn an den Vorstand.</p></li></ol></div></section><section class="band band-emphasis"><div class="section page-content stack"><h4 class="example-section-title">Fragen zur Mitgliedschaft?</h4><p>Schreib uns, wir helfen dir gern weiter.</p><p><a class="call-to-action" href="mailto:verein@digitale-barrierefreiheit.org">E-Mail schreiben</a></p></div></section></div><figcaption class="example-caption">Eine kurze Seite aus Abschnitt, ruhigem Band mit Schritten und betontem Band mit Aufruf.</figcaption></figure>

```html
<main>
  <section class="section page-content stack">
    <p class="kicker">Mitmachen</p>
    <h1>Werde Mitglied im Verein</h1>
    <p class="lead">
      Mitglieder bestimmen mit,
      wofür wir uns einsetzen. …
    </p>
  </section>

  <section class="band band-calm">
    <div class="section page-content split">
      <h2>So wirst du Mitglied</h2>
      <ol class="steps" role="list">
        <li>
          <p class="step-title">Antrag ausfüllen</p>
          <p class="step-text">
            Das Formular hat zwei Seiten.
          </p>
        </li>
        <li>
          <p class="step-title">Antrag abschicken</p>
          <p class="step-text">
            Unterschreib ihn und schick ihn
            an den Vorstand.
          </p>
        </li>
      </ol>
    </div>
  </section>

  <section class="band band-emphasis">
    <div class="section page-content stack">
      <h2>Fragen zur Mitgliedschaft?</h2>
      <p>Schreib uns, wir helfen dir gern weiter.</p>
      <p>
        <a
          class="call-to-action"
          href="mailto:verein@digitale-barrierefreiheit.org">E-Mail schreiben</a>
      </p>
    </div>
  </section>
</main>
```

## Quellen

- Tailwind Labs (2026): [Functions and directives](https://tailwindcss.com/docs/functions-and-directives){lang=en} – `@apply`, `@reference`, `@layer`.
- Tailwind Labs (2026): [Compatibility – Getting started](https://tailwindcss.com/docs/compatibility){lang=en} – Empfehlung, in Komponenten-Styles CSS-Variablen statt `@apply` zu nutzen.
- W3C (2023): [WCAG 2.2](https://www.w3.org/TR/WCAG22/), Erfolgskriterien 1.4.8 (Zeilenlänge) und 1.4.10 (Umbruch bei 320&#8239;px).
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.5 [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html){lang=en}.
- Pernice (2019): [Text Scanning Patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Krebs (2026): [Scoring Show HN submissions for AI design patterns](https://www.adriankrebs.ch/blog/design-slop/){lang=en} – gleiche Kacheln mit Symbolen und Zahlenbanner als typische Muster.
- Statistisches Bundesamt (2026): [7,8 Millionen schwerbehinderte Menschen leben in Deutschland](https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/07/PD26_246_227.html). Pressemitteilung Nr.&nbsp;246 vom 13.&nbsp;Juli 2026.
- Grotlüschen und andere (2019): [LEO 2018 – Leben mit geringer Literalität, Pressebroschüre <span class="file-link-details">(PDF, 2,6&#8239;MB)</span>](https://leo.blogs.uni-hamburg.de/wp-content/uploads/2022/09/LEO2018-Presseheft.pdf){.file-link}. Universität Hamburg.
- Bundesministerium der Justiz: Barrierefreiheits&shy;stärkungs&shy;gesetz, [BFSG §&#8239;1](https://www.gesetze-im-internet.de/bfsg/__1.html), Absatz&nbsp;3.
- Roselli (2018): [Tables, CSS Display Properties, and ARIA](https://adrianroselli.com/2018/02/tables-css-display-properties-and-aria.html){lang=en}.
