---
title: Bausteine für Seiten
description: Die CSS-Klassen des Design-Systems, aus denen Websites und Web-Anwendungen zusammengesetzt werden – mit Zweck, Beispiel und Markup.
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

Danach stehen Schriften, Farben, Abstände, Fokusrahmen und alle Bausteine bereit. Heller und dunkler Modus, Druck und Kontrastmodi von Windows sind schon eingebaut.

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
    font-variant-numeric: tabular-nums;
  }
}
```

Farben nimmst du immer über die Farbrollen, also `text-text`, `text-text-muted`, `bg-background`, `bg-action` oder `border-border`. Dann folgt deine Klasse automatisch dem dunklen Modus, dem Druck und den Flächen, auf denen sie steht. Feste Farbwerte oder Pixelmaße schreibst du nie ins CSS – sie kommen aus den [Design-Tokens](/digital/tokens).

### In Vue-Komponenten mit `@reference`

In Vue und Nuxt wird jeder `<style scoped>`-Block getrennt verarbeitet. Damit `@apply` dort die Tokens und Varianten kennt, verweist du mit `@reference` auf die zentrale CSS-Datei deines Projekts. `@reference` lädt nichts doppelt, es macht nur die Namen bekannt.

```vue
<template>
  <p class="event-date"><time :datetime="iso">{{ label }}</time></p>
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

### Band: `.band`, `.band-calm`, `.band-emphasis`, `.band-ring-start`, `.band-without-ring`

Ein Band ist eine Fläche über die ganze Breite der Seite. Es trennt Abschnitte stärker als ein Abstand. Ein Band setzt die Farbrollen für seinen Inhalt neu. Text, Links, Überschriften und Buttons im Band passen sich deshalb von selbst an.

- `.band-calm` ist das ruhige, hellblaue Band. Es hebt einen Abschnitt leicht ab, etwa ein Zitat oder einen Kasten mit Kontaktdaten.
- `.band-emphasis` ist das marineblaue Band mit heller Schrift. Am Rand scheint ein Ausschnitt aus dem Ring des Logos durch. Nimm es sparsam, höchstens einmal pro Seite – für das, worum es auf der Seite eigentlich geht.
- `.band-ring-start` setzt den Ring an den Anfang des Bandes, unten links statt oben rechts. So zeigen zwei Bänder auf einer langen Seite den Ring abwechselnd links und rechts.
- `.band-without-ring` lässt den Ring weg. Nimm die Klasse, wenn im Band schon ein Ring steht, etwa das Logo – zwei Ringe in einer Ansicht konkurrieren.

Auf schmalen Bildschirmen zeigt das betonte Band keinen Ring, weil er dort quer durch den Text laufen würde.

Im Druck werden alle Bänder weiß, und der Ring entfällt. Das spart Toner und hält Text auf Papier lesbar.

<div class="example"><div class="example-stage"><section class="band band-emphasis"><div class="section page-content stack"><p class="kicker">Mitglied werden</p><h2>Gemeinsam bauen wir Barrieren ab.</h2><p>Mitglieder bestimmen mit, wofür sich der Verein einsetzt.</p><p><a class="call-to-action" href="#mitglied-werden">Mitgliedsantrag ansehen</a></p></div></section></div><p class="example-caption">Band mit Betonung: Die Farbrollen kehren sich um, der Ring aus dem Logo scheint am Rand durch.</p></div>

```html
<section class="band band-emphasis">
  <div class="section page-content stack">
    <p class="kicker">Mitglied werden</p>
    <h2>Gemeinsam bauen wir Barrieren ab.</h2>
    <p>Mitglieder bestimmen mit, wofür sich der Verein einsetzt.</p>
    <p><a class="call-to-action" href="/mitglied-werden">Mitgliedsantrag ansehen</a></p>
  </div>
</section>
```

<div class="example"><div class="example-stage"><section class="band band-calm"><div class="section page-content stack"><h2>Kontakt</h2><p>Schreib uns, wenn du eine Barriere gefunden hast. Wir antworten innerhalb einer Woche.</p></div></section></div><p class="example-caption">Ruhiges Band: ein helles Band, das einen Abschnitt abhebt, ohne laut zu werden.</p></div>

```html
<section class="band band-calm">
  <div class="section page-content stack">
    <h2>Kontakt</h2>
    <p>Schreib uns, wenn du eine Barriere gefunden hast. …</p>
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

<div class="example"><div class="example-stage"><div class="split"><h2>Unsere Arbeit</h2><div class="stack"><p>Wir beraten Vereine, Verwaltungen und Unternehmen dazu, wie ihre Websites und Apps für alle nutzbar werden.</p><p>Wir halten Vorträge und schulen Teams, die digitale Angebote planen und bauen.</p></div></div></div><p class="example-caption">Zwei Spalten im Verhältnis 2&#8239;:&#8239;3; auf schmalen Bildschirmen untereinander.</p></div>

```html
<div class="split">
  <h2>Unsere Arbeit</h2>
  <div class="stack">
    <p>Wir beraten Vereine, Verwaltungen und Unternehmen …</p>
    <p>Wir halten Vorträge und schulen Teams …</p>
  </div>
</div>
```

### Stapel: `.stack`

Setzt Blöcke mit einem gleichmäßigen Abstand von 1,5&#8239;rem untereinander. Die Außenabstände der einzelnen Elemente werden dabei aufgehoben. So entsteht derselbe Rhythmus, egal ob eine Überschrift, ein Absatz oder ein Button folgt.

```html
<div class="stack">
  <h2>Newsletter</h2>
  <p>Einmal im Monat: Termine, neue Gesetze, gute Beispiele.</p>
  <p><a class="call-to-action" href="/newsletter">Newsletter abonnieren</a></p>
</div>
```

## Bausteine für Inhalte

Inhalts-Bausteine sind wiederkehrende Elemente von Texten. Einige greifen eine Form aus dem Logo auf: den Streifen, den Ring, die Sprechblase, den Weg von Blau nach Gelb.

### Dachzeile: `.kicker`

Eine kurze Zeile über einer Überschrift, die das Thema oder die Rubrik nennt. Vor ihr steht ein Streifen aus dem Logo, auf dem betonten Band in Gelb. Die Dachzeile ist ein Absatz, keine Überschrift. Sie gehört deshalb vor die Überschrift, nicht in sie.

<div class="example"><div class="example-stage"><div class="stack"><p class="kicker">Veranstaltung</p><h3>Barrierefreie PDFs in der Praxis</h3></div></div><p class="example-caption">Dachzeile mit dem Streifen aus dem Logo über einer Überschrift.</p></div>

```html
<p class="kicker">Veranstaltung</p>
<h3>Barrierefreie PDFs in der Praxis</h3>
```

### Vorspann: `.lead`

Der erste Absatz einer Seite oder eines Abschnitts, größer gesetzt. Er sagt in ein bis zwei Sätzen, worum es geht. Wer nur den Vorspann liest, soll entscheiden können, ob sich das Weiterlesen lohnt.

<div class="example"><div class="example-stage"><p class="lead">Seit dem 28.&nbsp;Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz. Wir erklären, welche Angebote es betrifft und was jetzt zu tun ist.</p></div><p class="example-caption">Vorspann in größerer Schrift, auf Lesebreite begrenzt.</p></div>

```html
<p class="lead">Seit dem 28.&nbsp;Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz. …</p>
```

### Fließtext: `.prose`

Für längere Texte aus dem Redaktionssystem oder aus Markdown. `.prose` setzt Abstände zwischen Absätzen, Überschriften und Listen und begrenzt die Zeilenlänge. Listen behalten ihre Punkte und Nummern, damit Screenreader sie als Listen ansagen. Die Aufzählungszeichen sind blau. Auch diese Seite steht in `.prose`.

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

Die Quelle ist Pflicht. Eine Zahl ohne Quelle ist eine Behauptung, und für einen Verein, der für Glaubwürdigkeit steht, reicht das nicht. Zeig höchstens vier Zahlen. Mehr Zahlen gehören in eine Tabelle.

<div class="example"><div class="example-stage"><ul class="key-figures"><li class="key-figure"><p class="key-figure-value">123</p><p class="key-figure-label">Beispielwert: Was die Zahl zählt</p><p class="key-figure-source">Quelle: Herausgeber, Titel, Jahr</p></li><li class="key-figure"><p class="key-figure-value">45&#8239;%</p><p class="key-figure-label">Beispielwert: Anteil an einer genannten Gruppe</p><p class="key-figure-source">Quelle: Herausgeber, Titel, Jahr</p></li></ul></div><p class="example-caption">Zwei Kennzahlen mit Beschriftung und Quelle. Die Werte sind Platzhalter, keine echten Daten.</p></div>

```html
<ul class="key-figures">
  <li class="key-figure">
    <p class="key-figure-value">123</p>
    <p class="key-figure-label">Was die Zahl zählt</p>
    <p class="key-figure-source">Quelle: Herausgeber, Titel, Jahr</p>
  </li>
  …
</ul>
```

### Zitat: `.quotation`

Ein Zitat in Form einer Sprechblase: Die Linie am Anfang des Zitats läuft unter dem Zitat weiter bis zum Namen der Person – wie der Fuß der Sprechblase im Logo. Zitiere nur, was eine Person wirklich gesagt oder geschrieben hat, und nenne sie. Erfundene Stimmen schaden dem Vertrauen.

<div class="example"><div class="example-stage"><figure class="quotation"><blockquote><p>Wir geben digitaler Inklusion eine Stimme.</p></blockquote><figcaption>Aussage unseres Logos</figcaption></figure></div><p class="example-caption">Zitat mit Herkunftsangabe; die Linie verbindet Zitat und Quelle.</p></div>

```html
<figure class="quotation">
  <blockquote><p>Wir geben digitaler Inklusion eine Stimme.</p></blockquote>
  <figcaption>Aussage unseres Logos</figcaption>
</figure>
```

### Schritte: `.steps`

Eine nummerierte Liste echter Schritte, die nacheinander passieren. Die Ziffern stehen groß vor jedem Schritt. Nimm `.steps` nur, wenn die Reihenfolge zählt – zum Beispiel für einen Antrag. Drei Vorteile in eine Liste mit Nummern zu packen, wäre irreführend.

Schreib `role="list"` an jedes `<ol class="steps">`. Die Liste zeigt keine normalen Listenzeichen, und Safari mit VoiceOver sagt solche Listen sonst nicht als Liste an.

<div class="example"><div class="example-stage"><ol class="steps" role="list"><li><p class="step-title">Antrag ausfüllen</p><p class="step-text">Das Formular hat eine Seite und fragt nur, was wir wirklich brauchen.</p></li><li><p class="step-title">Antrag abschicken</p><p class="step-text">Per E-Mail oder per Post an die Geschäftsstelle.</p></li><li><p class="step-title">Bestätigung abwarten</p><p class="step-text">Der Vorstand entscheidet in seiner nächsten Sitzung und schreibt dir.</p></li></ol></div><p class="example-caption">Drei Schritte in fester Reihenfolge, mit großen Ziffern.</p></div>

```html
<ol class="steps" role="list">
  <li>
    <p class="step-title">Antrag ausfüllen</p>
    <p class="step-text">Das Formular hat eine Seite …</p>
  </li>
  …
</ol>
```

### Verzeichnis: `.entry-list`

Ein Verzeichnis von Links, jeder mit einer kurzen Beschreibung. Auf breiten Bildschirmen steht es in zwei Spalten. Feine Linien statt Kästen trennen die Einträge. Eine Reihe gleicher Kacheln mit Symbolen wirkt austauschbar; Linien und Text lassen den Inhalt sprechen.

Technisch ist es eine Beschreibungsliste (`<dl>`), deren Paare in `<div>` stehen. Die Links sind mindestens 44&#8239;px hoch, damit man sie gut trifft.

<div class="example"><div class="example-stage"><dl class="entry-list"><div><dt><a href="/digital/tokens">Design-Tokens</a></dt><dd>Die gespeicherten Werte für Farben, Schriften und Abstände.</dd></div><div><dt><a href="/komponenten/">Komponenten</a></dt><dd>Bedienelemente für Web, Android und iOS.</dd></div></dl></div><p class="example-caption">Verzeichnis mit zwei Einträgen, getrennt durch feine Linien.</p></div>

```html
<dl class="entry-list">
  <div>
    <dt><a href="/digital/tokens">Design-Tokens</a></dt>
    <dd>Die gespeicherten Werte für Farben, Schriften und Abstände.</dd>
  </div>
  …
</dl>
```

### Markierung: `<mark>` und `.key-phrase` {#markierung}

Die Markierung legt den gelben Streifen aus dem Logo hinter den unteren Teil des Textes. Seine Ränder sind leicht weich, so dass er wie ein echter Textmarker in den Hintergrund übergeht. Der Text behält seine Farbe und bleibt so lesbar. Markiere höchstens eine Wortgruppe pro Absatz, wenige pro Seite, sonst verliert die Markierung ihre Wirkung.

Es gibt zwei Arten, mit demselben Aussehen:

- **`<mark>`** hebt eine Stelle hervor, die für den Inhalt wichtig ist. Manche Screenreader sagen dabei „markiert“ an. Nimm `<mark>` deshalb nur für Stellen, die wirklich relevant sind, etwa die entscheidende Frist in einem Text.
- **`<span class="key-phrase">`** betont ein Schlüsselwort der Marke in einer Überschrift oder einem großen Satz. Screenreader sagen nichts an, denn die Betonung ist hier Gestaltung, keine Information.

Im dunklen Modus und auf dem betonten Band wird die Markierung zur dicken gelben Unterstreichung, weil helle Schrift auf Gelb nicht lesbar wäre. Auf dem betonten Band darfst du sie also verwenden. Im Druck und in Kontrastmodi wird sie zur Unterstreichung.

<div class="example"><div class="example-stage"><div class="stack"><h3>Inklusion beginnt <span class="key-phrase">online</span></h3><p>Barrierefreiheit ist <mark>keine Kür, sondern Pflicht</mark> für viele digitale Angebote.</p></div></div><p class="example-caption">Oben die Betonung eines Schlüsselworts in einer Überschrift (<code>.key-phrase</code>), unten eine wichtige Stelle im Text (<code>&lt;mark&gt;</code>).</p></div>

```html
<h2>Inklusion beginnt <span class="key-phrase">online</span></h2>
<p>Barrierefreiheit ist <mark>keine Kür, sondern Pflicht</mark> für viele digitale Angebote.</p>
```

### Breite Tabellen: `.table-scroll`

Eine Tabelle, die breiter ist als der Bildschirm, darf die Seite nicht seitlich verschieben. Leg sie in `.table-scroll`: Dann scrollt nur die Tabelle. Damit auch Tastaturnutzer:innen sie scrollen können, bekommt der Bereich `tabindex="0"`, die Rolle `region` und einen eindeutigen Namen. Im Handbuch geschieht das bei jeder Tabelle von selbst.

```html
<div class="table-scroll" role="region" aria-label="Tabelle: Beiträge" tabindex="0">
  <table>…</table>
</div>
```

## Eine ganze Seite

So setzen sich die Bausteine zu einer kurzen Seite zusammen: Einstieg mit Dachzeile und Vorspann, ein Abschnitt in zwei Spalten mit Schritten und am Ende ein betontes Band mit einem Aufruf.

<div class="example"><div class="example-stage"><section class="section page-content stack"><p class="kicker">Mitmachen</p><h2>Werde Mitglied im Verein</h2><p class="lead">Mitglieder bestimmen mit, wofür sich der Verein einsetzt. Der Beitrag finanziert Beratung und Schulungen.</p></section><section class="band band-calm"><div class="section page-content split"><h3>So wirst du Mitglied</h3><ol class="steps" role="list"><li><p class="step-title">Antrag ausfüllen</p><p class="step-text">Das Formular hat eine Seite.</p></li><li><p class="step-title">Antrag abschicken</p><p class="step-text">Per E-Mail oder per Post.</p></li></ol></div></section><section class="band band-emphasis band-ring-start"><div class="section page-content stack"><h3>Fragen zur Mitgliedschaft?</h3><p>Die Geschäftsstelle hilft dir gern weiter.</p><p><a class="call-to-action" href="#kontakt">Geschäftsstelle kontaktieren</a></p></div></section></div><p class="example-caption">Eine kurze Seite aus Abschnitt, ruhigem Band mit Schritten und betontem Band mit Aufruf. Im Markup unten steht alles in <code>&lt;main&gt;</code>, und die Überschriften beginnen mit h1. Im Beispiel liegen sie eine Ebene tiefer, weil diese Handbuchseite schon eine h1 und ein <code>&lt;main&gt;</code> hat.</p></div>

```html
<main>
  <section class="section page-content stack">
    <p class="kicker">Mitmachen</p>
    <h1>Werde Mitglied im Verein</h1>
    <p class="lead">Mitglieder bestimmen mit, wofür sich der Verein einsetzt. …</p>
  </section>

  <section class="band band-calm">
    <div class="section page-content split">
      <h2>So wirst du Mitglied</h2>
      <ol class="steps" role="list">
        <li>
          <p class="step-title">Antrag ausfüllen</p>
          <p class="step-text">Das Formular hat eine Seite.</p>
        </li>
        <li>
          <p class="step-title">Antrag abschicken</p>
          <p class="step-text">Per E-Mail oder per Post.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="band band-emphasis band-ring-start">
    <div class="section page-content stack">
      <h2>Fragen zur Mitgliedschaft?</h2>
      <p>Die Geschäftsstelle hilft dir gern weiter.</p>
      <p><a class="call-to-action" href="/kontakt">Geschäftsstelle kontaktieren</a></p>
    </div>
  </section>
</main>
```

## Quellen

- Tailwind Labs (2026): Functions and directives – `@apply`, `@reference`, `@layer`. [tailwindcss.com: Functions and directives](https://tailwindcss.com/docs/functions-and-directives)
- Tailwind Labs (2026): Compatibility – Empfehlung, in Komponenten-Styles CSS-Variablen statt `@apply` zu nutzen. [tailwindcss.com: Compatibility](https://tailwindcss.com/docs/compatibility)
- W3C (2023): WCAG 2.2, Erfolgskriterium 1.4.8 Visuelle Darstellung (Zeilenlänge) und 1.4.10 Umbruch bei 320&#8239;px. [w3.org: WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- W3C (2023): WCAG 2.2, Erfolgskriterium 2.5.5 Zielgröße (erweitert). [w3.org: Understanding Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
- Pernice, K. (2019): Text Scanning Patterns. Nielsen Norman Group. [nngroup.com: Text Scanning Patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)
- Krebs, A. (2026): Scoring Show HN submissions for AI design patterns – gleiche Kacheln mit Symbolen und Zahlenbanner als typische Muster. [adriankrebs.ch: Scoring Show HN submissions](https://www.adriankrebs.ch/blog/design-slop/)
