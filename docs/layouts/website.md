---
title: Rahmen einer Website
description: Was auf jeder Seite einer Website gleich ist – Reihenfolge, Breiten und Abstände, Textseiten, Titel im Browser und das HTML dazu.
outline: [2, 3]
---

# Rahmen einer Website

<p class="lead">Jede Seite einer Website hat denselben Rahmen: oben den Header, unten den Footer und dazwischen den Inhalt. Wer eine Seite kennt, findet sich auf allen anderen zurecht.</p>

Die Regeln auf dieser Seite können sich noch ändern.

Die einfachste Seite besteht nur aus Text. Im Browser kannst du sie ganz ansehen und ausprobieren: [Muster einer Textseite](/muster/barriere-melden).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/text-page_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/text-page_light.webp" alt="Header, Titel „Barriere melden“, Einleitung und die ersten beiden Abschnitte" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/text-page-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/text-page-phone_light.webp" alt="Header mit „Menü“, darunter Titel, Einleitung und der erste Abschnitt" width="568" height="1230" loading="lazy"></picture></div></div><figcaption class="example-caption">Eine Textseite in einem breiten Fenster und auf einem Smartphone.</figcaption></figure>

## Aufbau

Diese vier Teile hat jede Seite, immer in derselben Reihenfolge:

<div class="picture-with-list">

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/text-page-whole_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/text-page-whole_light.webp" alt="Ganze Textseite vom Header bis zum Footer mit den Nummern 1 bis 4" width="640" height="868" loading="lazy"></picture><span class="picture-number" style="--at: 4.2%" aria-hidden="true">1</span><span class="picture-number" style="--at: 16.4%" aria-hidden="true">2</span><span class="picture-number" style="--at: 29.2%" aria-hidden="true">3</span><span class="picture-number" style="--at: 71%" aria-hidden="true">4</span></div></div><figcaption class="example-caption">Die Teile einer Seite von oben nach unten. Was die Nummern bedeuten, steht in der Liste.</figcaption></figure>

1. Der [Header](/komponenten/header) zeigt das Logo und führt zu den Bereichen der Website.
2. Der Titel sagt, worum es geht. Darunter steht in ein oder zwei Sätzen, was man auf der Seite findet.
3. Der Inhalt beginnt auf derselben Linie wie das Logo.
4. Der [Footer](/komponenten/footer) nennt den Kontakt und führt zu Impressum, Datenschutz und der Erklärung zur Barrierefreiheit.

</div>

Zwei Teile sind im Bild nicht zu sehen:

- Vor dem Header steht der [Sprunglink](/komponenten/navigation#sprunglink). Er erscheint erst, wenn ihn jemand mit der Tabulatortaste erreicht.
- Zwischen Header und Titel stehen auf Seiten ab der dritten Ebene die [Breadcrumbs](/komponenten/breadcrumbs), zum Beispiel auf der Seite eines einzelnen Termins. Nur eine [Landingpage](/layouts/landingpage) hat keine.

Im HTML ist die Reihenfolge dieselbe. Screenreader und Tastatur folgen dem HTML, nicht dem Aussehen.

## Breiten und Abstände {#breiten-und-abstande}

Der Inhalt bleibt auch in einem sehr breiten Fenster beisammen. Nur farbige Flächen und manche Bilder reichen über die ganze Breite.

| Maß | Wert |
| --- | --- |
| Breite der Seite | höchstens 80&#8239;rem, also 1.280&#8239;px bei normaler Schrift |
| Rand an beiden Seiten | 36&#8239;px. In Fenstern unter 40&#8239;rem Breite sind es 20&#8239;px, unter 20&#8239;rem ein Sechzehntel des Fensters, mindestens aber 16&#8239;px. |
| Zeilen im Text | etwa 70&nbsp;Zeichen, auch wenn daneben noch Platz ist |
| Abstand über und unter einem Abschnitt | 6&#8239;rem, in schmalen Fenstern 3,5&#8239;rem |
| Zwei Spalten | im Verhältnis 2&#8239;:&#8239;3 mit 4&#8239;rem Abstand, ab 48&#8239;rem Breite |

Bei langen Zeilen findet das Auge den Anfang der nächsten Zeile schlechter. Die WCAG setzen die Grenze bei 80&nbsp;Zeichen (Erfolgskriterium 1.4.8), das Design-System der britischen Regierung bei 75 (GOV.UK 2026).

## Textseite

Eine Textseite beantwortet eine Frage, zum Beispiel: Wie melde ich eine Barriere? Kommt eine zweite Frage dazu, bekommt sie eine eigene Seite.

- Jede Überschrift ist auch allein verständlich. Zwei von drei Menschen mit Screenreader gehen auf einer langen Seite zuerst durch die Überschriften (WebAIM 2026). Auch wer nur überfliegt, liest vor allem sie.
- Was man braucht, steht im Text selbst und nicht in einer Spalte rechts daneben. Viele übersehen eine solche Spalte, weil dort oft Werbung steht (Loranger 2013). Wer den Bildschirm vergrößert, hat sie gar nicht im Blick.
- Ab etwa fünf Abschnitten steht unter der Einleitung eine Liste mit Links zu ihnen, unter der Überschrift „Auf dieser Seite“. Die Liste scrollt mit dem Text weg. Blieb eine solche Liste auf Smartphones oben stehen, haben viele sie in Tests nicht bemerkt (Wang und Brown 2023).

### Eine Spalte oder zwei {#zwei-spalten}

Hat jeder Abschnitt höchstens zwei oder drei kurze Absätze, nimmst du zwei Spalten, wie bei der Seite im Bild. In einem breiten Fenster steht die Überschrift dann links und ihr Inhalt rechts daneben. So sieht man auf einen Blick, wo ein Abschnitt beginnt.

Lange Texte stehen in einer Spalte, mit der Überschrift über dem Text. Sonst bliebe neben vielen Absätzen nur leerer Platz.

Lass Text und Bild nicht von Abschnitt zu Abschnitt die Plätze tauschen. Reihen, in denen beide immer an derselben Stelle stehen, überflogen Menschen in einem Test leichter (Flaherty 2017).

## Titel im Browser {#titel-im-browser}

Der Titel im Browser nennt zuerst die Seite und dann den Verein: „Termine – Digitale Barrierefreiheit e.V.“. In einem Tab oder einem Lesezeichen ist oft nur der Anfang zu sehen, und Screenreader lesen ihn als Erstes vor.

Kommt ein Formular mit Fehlern zurück, beginnt der Titel mit „Fehler:“ (siehe [Error Summary](/komponenten/error-summary)).

## Schmale Fenster und Papier {#schmale-fenster}

Wird das Fenster schmaler, bleibt die Reihenfolge gleich. Was nebeneinander&shy;stand, steht dann untereinander:

| Fenster | Änderung |
| --- | --- |
| Unter 64&#8239;rem Breite | Hat der Header mehr als vier Einträge, stehen sie unter „Menü“. |
| Unter 48&#8239;rem Breite | Überschriften stehen über ihrem Inhalt statt daneben. |
| Unter 40&#8239;rem Breite | Der Rand ist schmaler, und im Footer steht der Kontakt über den Links. |
| Unter 20&#8239;rem Breite | Titel sind kleiner, damit lange Wörter ganz bleiben. So schmal ist ein Smartphone mit doppelt so großer Schrift. |

Auf Papier bleiben das Logo, der Inhalt und der Kontakt. Sprunglink, Navigation und Breadcrumbs entfallen, denn dort kann niemand klicken.

## HTML einer Seite {#html-einer-seite}

So sieht eine ganze Seite aus. Was in Header, Breadcrumbs und Footer steht, findest du bei diesen Komponenten.

<!-- sample: page -->

```html
<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1">
    <title>Websites mit der Tastatur bedienen – Digitale
      Barrierefreiheit e.V.</title>
    <meta
      name="description"
      content="Ein Abend am 9. April 2027, online">
    <meta name="color-scheme" content="light dark">
    <link rel="icon" href="/brand/logo/favicon.svg">
    <script src="/colors.js"></script>
    <link rel="stylesheet" href="/styles.css">
    <script src="/scripts.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
    <header class="header">…</header>
    <nav
      class="breadcrumbs page-content"
      aria-label="Du bist hier">…</nav>
    <main id="inhalt" tabindex="-1">…</main>
    <footer class="footer">…</footer>
  </body>
</html>
```

- `/colors.js` zeigt die Farben, die jemand am [Umschalter](/komponenten/header#umschalter-fur-den-hellen-und-dunklen-modus) oder mit [„Mehr Kontrast“](/komponenten/header#mehr-kontrast) gewählt hat, noch bevor die Seite erscheint. Darum steht die Datei ohne `defer` und ohne `type="module"` da. Hat deine Website keines von beiden, lässt du die Datei weg.
- `tabindex="-1"` am `main` lässt den Fokus dorthin springen, wenn jemand den Sprunglink benutzt.
- Die Breadcrumbs stehen nur auf Seiten ab der dritten Ebene.

In `/colors.js` steht nur das:

```js
// Zeigt gleich die Farben, die jemand gewählt hat.
try {
  const { dataset } = document.documentElement
  const scheme = localStorage.getItem('dbf-color-scheme')
  if (['light', 'dark'].includes(scheme))
    dataset.dbfColorScheme = scheme
  if (localStorage.getItem('dbf-contrast') === 'more')
    dataset.dbfContrast = 'more'
} catch {}
```

### Skripte jeder Seite {#skripte}

In `/scripts.js` steht, was jede Seite braucht:

- das [Skript der Navigation](/komponenten/navigation#skript-fur-websites-ohne-vue) für „Menü“
- das [Skript der Disclosure](/komponenten/disclosure#gedruckte-eingabetaste), damit nichts flackert, wenn jemand bei „Menü“ die Eingabetaste gedrückt hält
- die [Skripte für Umschalter und Kontrast](/komponenten/header#skript-fur-websites-ohne-vue), dazu das [Skript des Tooltips](/komponenten/tooltip#skript-fur-websites-ohne-vue) für die Namen ihrer Symbole und das [Skript des Toggle Buttons](/komponenten/toggle-button#eingabetaste) für die Eingabetaste
- das [Skript für breite Tabellen](/digital/bausteine#breite-tabellen-table-scroll), falls es auf der Website Tabellen gibt

Dazu kommen die Skripte der Komponenten, die nur manche Seiten haben, etwa das für Dialoge. Alle können in dieser einen Datei stehen. Auf Seiten ohne ihre Komponente tun sie nichts.

### Nur eigene Dateien {#nur-eigene-dateien}

Manche Websites haben eine Sicherheitsregel für Inhalte (<span lang="en">Content Security Policy</span>): Der Browser lädt dann nur Skripte und Stile, die in Dateien auf dem Server der Website liegen. Das schützt vor fremden Skripten. Damit unser HTML auch auf solchen Websites funktioniert, steht darin kein Skript, sondern nur der Name seiner Datei. Auf zwei Dinge achtest du selbst:

- Einige Beispiele haben ein Attribut `style`, zum Beispiel für den Ausschnitt eines Bilds. Schreib stattdessen eine Regel in dein eigenes CSS.
- Die Symbole stehen als `data:`-Adressen im CSS. Erlaube solche Adressen für Bilder: `img-src 'self' data:`.

## HTML einer Textseite {#html-einer-textseite}

Titel und Einleitung stehen in `page-head`, bei einer Frage in einem [Formular in Schritten](/layouts/formular-in-schritten) der ganze Inhalt. Bei kurzen Abschnitten bekommt jeder eine `section` mit der Klasse `split`. Um alle zusammen liegt `page-parts`, das für die Abstände sorgt:

<!-- sample: text-page -->

```html
<div class="page-head">
  <h1>Barriere melden</h1>
  <p class="lead">
    Hast du eine Barriere gefunden? Oder brauchst du einen
    Inhalt in einer anderen Form? Dann melde dich bei uns.
  </p>
</div>

<div class="section page-content page-parts">
  <section class="split">
    <h2>So erreichst du uns</h2>
    <dl class="description-list">
      <div>
        <dt>E-Mail</dt>
        <dd class="record-link">
          <a
            href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>
        </dd>
      </div>
      <div>
        <dt>Telefon</dt>
        <dd class="record-link">
          <a href="tel:+4991147794240">+49 911 4779424-0</a>
          freitags von 12 bis 16&nbsp;Uhr
        </dd>
      </div>
      <div>
        <dt>Formular</dt>
        <dd class="record-link">
          <a href="/barriere-melden/formular">Barriere mit einem
            Formular melden</a>
        </dd>
      </div>
    </dl>
  </section>
  <section class="split">
    <h2>Was uns hilft</h2>
    <p>
      Sag uns, auf welcher Seite du warst und was nicht ging.
      Wenn du magst, nenne auch dein Hilfsmittel, etwa deinen
      Screenreader.
    </p>
  </section>
  <section class="split">
    <h2>Wenn unsere Antwort nicht reicht</h2>
    <p>
      Dann kannst du dich an die Schlichtungsstelle nach dem
      Behinderten&shy;gleichstellungs&shy;gesetz wenden. Das
      Verfahren ist kostenlos. Ob sie für deinen Fall zuständig
      ist, prüft sie selbst.
    </p>
  </section>
</div>
```

Bei einem langen Text steht nach `page-head` alles in einem einzigen `prose`. In `prose` brauchst du für Überschriften, Absätze und Listen keine weiteren Klassen:

```html
<div class="section page-content prose">
  <h2>Was ein Overlay-Tool macht</h2>
  <p>…</p>
  <p>…</p>
  <h2>Warum das nicht reicht</h2>
  <p>…</p>
</div>
```

## HTML des Satzes über Zeichnungen {#html-zeichnungen}

Zeigt eine Seite unsere Zeichnungen, sagt am Ende von `main` ein Satz, dass ein Programm sie gemacht hat (siehe [Hinweis auf KI bei Zeichnungen](/marke/bilder#bei-zeichnungen)):

<!-- sample: note-about-drawing -->

```html
<div class="page-content">
  <p class="page-note">
    Die Zeichnung auf dieser Seite hat ein Programm mit
    künstlicher Intelligenz (KI) gemacht.
  </p>
</div>
```

Stehen die Abschnitte der Seite in zwei Spalten, bekommt das `<div>` zusätzlich die Klasse `split`. Dann beginnt der Satz auf derselben Linie wie der Inhalt.

## Klassen

Diese Klassen ordnen eine Seite. Sie liegen im Paket `@digitale-barrierefreiheit/css`. Alle anderen stehen unter [Bausteine für Seiten](/digital/bausteine).

| Klasse | Wirkung |
| --- | --- |
| `.page-head` | Titel und Einleitung am Anfang einer Seite, bei einer Frage in einem Formular der ganze Inhalt |
| `.page-parts` | Mehrere Abschnitte untereinander, mit gleichem Abstand dazwischen |
| `.page-list` | Eine lange Liste und darunter ihre [Pagination](/komponenten/pagination){lang=en} |
| `.page-note` | Ein leiser Satz am Ende einer Seite, etwa der über Zeichnungen |
| `.form-help` | Wer bei Fragen hilft, am Ende jeder Seite eines Formulars in Schritten |

## Quellen

- Flaherty (2017): [Zigzag Image–Text Layouts Make Scanning Less Efficient](https://www.nngroup.com/articles/zigzag-page-layout/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- GOV.UK (2026): [Layout](https://design-system.service.gov.uk/styles/layout/){lang=en}. <span lang="en">GOV.UK Design System</span>.
- Loranger (2013): [Fight Against “Right-Rail Blindness”](https://www.nngroup.com/articles/fight-right-rail-blindness/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Wang, Brown (2023): [Table of Contents: The Ultimate Design Guide](https://www.nngroup.com/articles/table-of-contents/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- WebAIM (2026): [Screen Reader User Survey #11 Results](https://webaim.org/projects/screenreadersurvey11/){lang=en} – 67,8&#8239;% gehen zuerst durch die Überschriften.
