---
title: App im Browser
description: So sind Programme aufgebaut, mit denen Menschen im Browser arbeiten – Organisation, Konto, Suche, Meldungen und das HTML dazu.
outline: [2, 3]
---

# App im Browser

<p class="lead">Eine App im Browser ist ein Werkzeug, mit dem Menschen oft und lange arbeiten. Jede Seite zeigt ihnen, wo sie gerade sind und für wen sie arbeiten.</p>

Die Regeln auf dieser Seite können sich noch ändern. Die Apps „Prüfbuch“ und „Leihregal“ und ihre Organisationen sind erfunden.

Im Browser kannst du alles ausprobieren: [Muster einer App](/muster/pruefbuch/buecherei/pruefungen).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/app_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app_light.webp" alt="Oben Name, Organisation und Konto, darunter die Bereiche neben einer Liste" width="1600" height="1000" loading="lazy"></picture><picture><source srcset="/layouts/app-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-phone_light.webp" alt="Name, „Menü“ und Organisation, darunter Titel, Button, Suche und Liste" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Eine Liste in einem breiten Fenster und auf einem Smartphone.</figcaption></figure>

## Wann verwenden {#wann}

Eine Spalte an der Seite lohnt sich ab etwa sechs Bereichen oder wenn jemand für mehrere Organisationen arbeitet.

Für eine kleinere App reicht der [Header](/komponenten/header) einer Website (siehe [Kleine App](/komponenten/app-frame#kleine-app)). In einem Versuch mit 56&nbsp;Personen kamen Menschen mit einer Zeile oben nicht schlechter zurecht als mit einer Spalte an der Seite (Murano und Lomas 2015).

Für alle Komponenten gelten hier dieselben Regeln wie auf Websites. Was Menschen auf ihrem Gerät installieren, beschreibt [App auf dem Smartphone](/layouts/app-auf-dem-smartphone).

## Aufbau {#aufbau}

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/app_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app_light.webp" alt="Die Liste mit Zahlen am Rand, die zu den Teilen in der Liste darunter gehören" width="1600" height="1000" loading="lazy"></picture><span class="picture-number" style="--at: 3%" aria-hidden="true">1</span><span class="picture-number picture-number-end" style="--at: 3%" aria-hidden="true">2</span><span class="picture-number" style="--at: 32%" aria-hidden="true">3</span><span class="picture-number picture-number-end" style="--at: 19%" aria-hidden="true">4</span><span class="picture-number picture-number-end" style="--at: 60%" aria-hidden="true">5</span><span class="picture-number picture-number-end" style="--at: 95%" aria-hidden="true">6</span></div></div><figcaption class="example-caption">Die Teile einer App. Die Liste darunter erklärt die Zahlen.</figcaption></figure>

1. Name und Organisation sagen, womit jemand arbeitet und für wen.
2. In derselben Zeile stehen das eigene Konto, „Abmelden“ und die Darstellung. So heißen auf dieser Seite der [Umschalter für den hellen und dunklen Modus](/komponenten/header#umschalter-fur-den-hellen-und-dunklen-modus) und der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast) zusammen.
3. Die Bereiche führen durch die App. Vor jedem Namen steht ein Symbol, und der Button über den Bereichen blendet die Namen aus.
4. Der Titel sagt, was hier steht. Der Button in seiner Zeile ist für das, was man hier am häufigsten tut.
5. Darunter steht der Inhalt.
6. Die Zeile am Ende führt zu Hilfe, Barrierefreiheit, Impressum und Datenschutz und nennt den Verein.

Die Teile 1 bis 3 und 6 sind auf jeder Seite gleich. Zusammen heißen sie [App Frame](/komponenten/app-frame). Dort stehen auch die vier [Varianten](/komponenten/app-frame#varianten) und die Regeln für [Namen und Symbole der Bereiche](/komponenten/app-frame#inhaltliche-richtlinien).

Arbeiten Menschen lange an einem Text und brauchen dafür viele Buttons, stehen diese in einem [Ribbon](/komponenten/ribbon). Es gehört direkt über den Text, nicht in den Kopf der App, denn der ist auf jeder Seite gleich.

Auf tieferen Seiten stehen [Breadcrumbs](/komponenten/breadcrumbs) über dem Titel, nur nicht in einem [Formular in Schritten](/layouts/formular-in-schritten). Überschriften sind eine Stufe kleiner als auf einer Website, damit mehr vom Inhalt ins Fenster passt.

## Organisation {#organisation}

Viele Apps trennen ihre Daten, zum Beispiel nach Organisationen, Projekten oder Kund:innen. Hier sagen wir „Organisation“. In deiner App steht dort das Wort, das die Menschen kennen.

Wer für mehrere Organisationen arbeitet, verwechselt sie leicht. Forscher:innen fragten in vier Krankenhäusern nach, warum Verordnungen bei der falschen Person gelandet waren. Vier von fünf der 170&nbsp;Verwechs&shy;lungen kamen von einer Unterbrechung (Adelman und andere 2013).

Eine eigene Farbe für jede Organisation reicht dagegen nicht. In zwei Versuchen färbte sich sogar der ganze Bildschirm, und trotzdem irrten sich Menschen weiter (Sellen, Kurtenbach und Buxton 1992). Deshalb steht der Name in Worten da:

- im Kopf jeder Seite, gleich nach dem Namen der App, oder als Variante [oben in der Spalte](/komponenten/app-frame#organisation-in-der-spalte)
- im Titel im Browser, gleich nach dem Namen der Seite: „Prüfungen – Bücherei Musterstadt – Prüfbuch“
- in jeder Frage vor etwas Endgültigem: „7&nbsp;Mängel in der Bücherei Musterstadt löschen?“ In den Krankenhäusern gab es mit so einer Frage 16&#8239;% weniger Verwechs&shy;lungen.
- in der Adresse. Merkt sich die App die Organisation nur in einem Cookie, gilt sie für alle Tabs zugleich (WHATWG 2026).
- auf Papier über dem Inhalt

Wer noch nicht angemeldet ist, etwa bei einem Antrag, braucht den Namen der Organisation nur im Kopf, nicht im Titel im Browser.

### Wechseln {#wechseln}

„Wechseln“ führt zu einer eigenen Seite: [Muster einer Seite zum Wechseln](/muster/pruefbuch/organisationen).

- Die zuletzt geöffnete Organisation steht oben. Bei jeder steht die eigene Rolle. Eine lange Liste bekommt eine Suche.
- Nach dem Wechsel öffnet sich die Übersicht der neuen Organisation. Die Seite, von der man kommt, gibt es dort vielleicht nicht.
- Ein Entwurf bleibt in der Organisation, in der er entstanden ist.
- Wer nur eine Organisation hat, braucht kein „Wechseln“ (Ministry of Justice 2026). Der Name bleibt.
- Auf Seiten, die zu keiner Organisation gehören, etwa „Mein Konto“, stehen im Kopf nur der Name der App, das Konto und die Darstellung. In schmalen Fenstern sind Konto und Darstellung wie sonst unter „Menü“.

### Seite nicht gefunden {#nicht-gefunden}

Darf jemand eine Seite nicht sehen, sagt die App „Seite nicht gefunden“. Mit „Kein Zugriff“ würde sie verraten, dass es den Eintrag gibt (OWASP 2026).

Damit niemand ratlos bleibt, nennt die Seite mögliche Gründe, das eigene Konto und die Organisation. Außerdem sagt sie, wen man fragen kann und wo es weitergeht: [Muster einer fehlenden Seite](/muster/pruefbuch/buecherei/nicht-gefunden).

### Testumgebung {#testumgebung}

In einer Testumgebung kann man alles ausprobieren, ohne dass etwas passiert. Dafür braucht sie eine eigene Adresse und eigene Daten. Beim Bezahldienst Stripe können Änderungen im alten Testmodus auch den echten Betrieb treffen (Stripe 2026).

Man erkennt sie an einem [Badge](/komponenten/badge) hinter dem Namen der App: [Muster einer Testumgebung](/muster/pruefbuch-testumgebung). Auch der Titel im Browser beginnt mit „Testumgebung“. Die echte App trägt kein Zeichen.

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/app-test_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-test_light.webp" alt="Hinter dem Namen „Prüfbuch“ steht das Badge „Testumgebung“ mit einem Balken" width="1600" height="1000" loading="lazy"></picture></div><figcaption class="example-caption">Das Badge steht auf jeder Seite der Testumgebung.</figcaption></figure>

## Konto {#konto}

- Der eigene Name führt zu „Mein Konto“. Dort steht auch, welche Rolle jemand in welcher Organisation hat. Jede Organisation ist ein Link zu ihrer Übersicht.
- „Abmelden“ steht offen daneben, nicht in einem Menü hinter dem Namen. Das zählt vor allem an Geräten, die auch andere benutzen (NIST 2025).
- „Abmelden“ ist ein Button, kein Link, denn es führt nicht zu einer Seite, sondern beendet etwas.
- Weiß eine Seite erst nach dem Laden, wer angemeldet ist, bleibt die Stelle für das Konto so lange leer. Sonst stünde dort kurz „Anmelden“, auch wenn jemand längst angemeldet ist.
- Bevor eine Sitzung endet, fragt ein Dialog, ob jemand angemeldet bleiben will (siehe [Das Ende einer Sitzung](/komponenten/dialog#das-ende-einer-sitzung)).

### Anmelden {#anmelden}

Zum Anmelden soll niemand etwas auswendig wissen, abtippen oder lösen müssen (W3C 2026):

- Ein Passwort-Manager darf die Felder ausfüllen, und man kann ein Passwort einfügen. Dafür trägt das Feld für den Namen des Kontos `autocomplete="username"` und das [Password Field](/komponenten/password-field) `autocomplete="current-password"`.
- Ein Code hat ein einziges Feld, ein [Code Field](/komponenten/code-field) mit `autocomplete="one-time-code"`. Hat jede Ziffer ein eigenes, kommt beim Einfügen manchmal nur die erste an.
- Es gibt einen Weg ganz ohne Code, zum Beispiel einen Passkey. Dafür reicht, womit man auch das Gerät entsperrt: Fingerabdruck, Gesicht oder PIN.
- Bilderrätsel und andere Aufgaben gibt es nicht.
- Danach öffnet sich die Seite, zu der man wollte.

Sind mehrere Schritte nötig, etwa ein Code und dann ein neues Passwort, bekommt jeder Schritt eine eigene Seite (siehe [Formular in Schritten](/layouts/formular-in-schritten)). Vor der Anmeldung stehen im Kopf nur der Name der App und die Darstellung. Gehört die Adresse zu einer Organisation, steht auch deren Name da.

## Suche {#suche}

- Jede lange Liste hat ihre eigene Suche. Die Beschriftung sagt, was sie durchsucht: „Prüfungen suchen“. Viele übersehen oder vergessen sonst, dass eine Suche begrenzt ist (Sherwin 2015).
- Nach einer Suche steht das Suchwort im Feld, bei der Anzahl der Ergebnisse und im Titel im Browser. Neben der Anzahl führt ein Link zurück zu allen Einträgen.
- Eine Suche über die ganze App lohnt sich erst, wenn Menschen dort Verschiedenes suchen. Dann ist „Suche“ der erste Bereich und führt zu einer eigenen Seite. Über den Ergebnissen steht, zu welcher Organisation sie gehören.

## Meldungen {#meldungen}

Betrifft eine Störung die ganze App, steht auf jeder Seite gleich unter dem Titel eine [Notice](/komponenten/notice). Sie sagt, was gerade nicht geht, was weiter geht und wann es Neues gibt: [Muster einer App mit einer Störung](/muster/pruefbuch-mit-stoerung).

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/app-trouble_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-trouble_light.webp" alt="Unter dem Titel eine Notice: „Berichte lassen sich gerade nicht erstellen.“" width="1600" height="1000" loading="lazy"></picture></div><figcaption class="example-caption">Die Notice steht gleich unter dem Titel. Alles darunter bleibt benutzbar.</figcaption></figure>

Beginnt die Störung, während jemand arbeitet, erscheint die Notice an derselben Stelle. Ein Screenreader liest sie vor, aber die Seite scrollt nicht dorthin. Sonst verliert man die Zeile, in der man gerade schreibt.

Für andere Meldungen gilt:

- Nach einer Aktion steht die Notice bei dem Button, der die Aktion ausgelöst hat (siehe [Die Notice erscheint nach einer Aktion](/komponenten/notice#die-meldung-erscheint-nach-einer-aktion)).
- Wartet etwas auf jemanden, steht eine Zahl an dem Bereich, in dem es liegt. Eine Liste aller Benach&shy;richtigungen kommt erst dazu, wenn die Zahlen nicht reichen.
- E-Mails fasst die App zusammen, zum Beispiel zu einer am Tag. In einem Versuch mit 237&nbsp;Personen waren Menschen weniger gestresst, wenn ihr Smartphone Nachrichten dreimal am Tag gesammelt meldete statt ständig (Fitz und andere 2019).

### Wenn es nichts zu sehen gibt {#nichts-zu-sehen}

Eine leere Liste kann mehrere Gründe haben. Schreib hin, welcher es ist. Steht dort „Keine Einträge“, während die Liste noch lädt, gehen manche wieder und finden nie, was sie suchen (Kaplan 2021).

| Grund | Was dort steht |
| --- | --- |
| Es gibt noch nichts. | Ein Satz dazu, was hier einmal stehen wird, und der Button für den ersten Eintrag |
| Die Suche findet nichts. | Wonach gesucht wurde, und ein Link zurück zu allen Einträgen |
| Die Liste lädt noch. | Das [Ladezeichen](/komponenten/progress#ladezeichen) |
| Die Liste lädt nicht. | Eine Notice mit dem Button „Erneut versuchen“ |

So sieht eine Suche aus, die nichts findet: [Muster einer Suche ohne Treffer](/muster/pruefbuch-ohne-treffer).

Eine Tour zum Start braucht eine App nicht. In einem Test mit 70&nbsp;Personen half sie nicht, und die Aufgaben kamen den Menschen sogar schwerer vor (Kendrick 2020). Etwas Neues erklärst du an Ort und Stelle mit einem [Callout](/komponenten/callout).

## Liste und Eintrag {#liste-und-eintrag}

Eine Liste führt zu einer eigenen Seite für jeden Eintrag, statt ihn daneben zu zeigen. So hat jeder Eintrag eine Adresse, die man weitergeben kann. Und auf einem Smartphone geht alles genauso wie am Computer: [Muster eines Eintrags in einer App](/muster/pruefbuch/buecherei/pruefungen/website).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/app-entry_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-entry_light.webp" alt="Breadcrumbs, Titel, Button und drei Angaben, darunter eine Tabelle mit Mängeln" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/app-entry-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-entry-phone_light.webp" alt="Dieselbe Seite, Angaben und Mängel stehen untereinander" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Ein Eintrag mit seinen Angaben und einer eigenen Liste.</figcaption></figure>

- Die Breadcrumbs beginnen mit „Übersicht“ und führen zurück zur Liste.
- Zuerst kommen die wichtigsten Angaben, am besten als [Description List](/komponenten/description-list).
- Wollen Menschen filtern oder mehrere Einträge zugleich ändern, nimmst du für die Liste eine [Data Table](/komponenten/data-table).

## Schmale Fenster und Papier {#schmale-fenster}

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">„Menü“ offen</p><picture><source srcset="/layouts/app-menu-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-menu-phone_light.webp" alt="Unter „Menü“ stehen sechs Bereiche, Konto, „Abmelden“ und die Darstellung" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Wechseln</p><picture><source srcset="/layouts/app-tenants-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-tenants-phone_light.webp" alt="Drei Organisationen, jede mit der eigenen Rolle und dem letzten Besuch" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Nicht gefunden</p><picture><source srcset="/layouts/app-not-found-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-not-found-phone_light.webp" alt="„Seite nicht gefunden“ mit drei Gründen, dem Konto und drei Links" width="568" height="1230" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Eine App auf einem Smartphone. Was „Menü“ öffnet, schiebt die Seite nach unten und verdeckt nichts.</figcaption></figure>

Der Name der Organisation bleibt auch in schmalen Fenstern auf jeder Seite zu sehen. Bereiche, Konto und Darstellung stehen dort unter „Menü“ (siehe [App Frame in schmalen Fenstern](/komponenten/app-frame#schmale-fenster)).

Auf Papier stehen der Name der App, die Organisation, der Inhalt und am Ende der Name des Vereins.

## HTML {#html}

Alles liegt im Paket `@digitale-barrierefreiheit/css`. Hier steht das HTML für eine ganze Seite und für ihren Inhalt. Kopf, Bereiche und die Zeile am Ende gehören zum App Frame. Seine [Klassen und Skripte](/komponenten/app-frame#schnittstelle-css-klassen) stehen dort.

### Eine ganze Seite {#html-einer-seite}

Eine andere Variante kommt als Klasse zu `app-frame` dazu, zum Beispiel `app-frame app-frame-emphasis`. Auf Seiten der obersten Ebene fehlen die Breadcrumbs. `/colors.js` zeigt die [Farben, die jemand gewählt hat](/layouts/website#html-einer-seite). In `/column.js` steht das [Skript für die Spalte](/komponenten/app-frame#skript-fur-die-spalte).

<!-- sample: app-page -->

```html
<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1">
    <title>Prüfungen – Bücherei Musterstadt – Prüfbuch</title>
    <meta name="color-scheme" content="light dark">
    <link rel="icon" href="/brand/logo/favicon.svg">
    <script src="/colors.js"></script>
    <script src="/column.js"></script>
    <link rel="stylesheet" href="/styles.css">
    <script src="/scripts.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
    <div class="app-frame">
      <header class="app-header">…</header>
      <nav class="breadcrumbs" aria-label="Du bist hier">…</nav>
      <main class="app-content" id="inhalt" tabindex="-1">…</main>
      <footer class="app-footer">…</footer>
    </div>
  </body>
</html>
```

### Titel, Suche und Liste {#html-liste}

Die Tabelle ist nach den Regeln für [Tabellen](/digital/bausteine#breite-tabellen-table-scroll) gebaut: Wo ihre Spalten keinen Platz haben, stehen die Zeilen untereinander.

<!-- sample: app-list -->

```html
<div class="app-head">
  <h1>Prüfungen</h1>
  <a
    class="call-to-action"
    href="/pruefbuch/buecherei/neu">Prüfung anlegen</a>
</div>

<form
  class="field-with-action"
  action="/pruefbuch/buecherei/pruefungen"
  role="search">
  <div class="field">
    <label class="field-label" for="suche">
      Prüfungen suchen
    </label>
    <input
      class="field-input"
      id="suche"
      name="suche"
      type="text"
      size="32">
  </div>
  <button class="button-secondary button-icon-only">
    <span class="icon icon-search" aria-hidden="true"></span>
    <span class="visually-hidden">Suchen</span>
  </button>
</form>

<p class="app-count">5 Prüfungen</p>
<div
  class="table-scroll"
  role="region"
  tabindex="0"
  aria-label="Tabelle „Prüfungen“">
  <table role="table">
    <thead role="rowgroup">
      <tr role="row">
        <th role="columnheader">Name</th>
        <th role="columnheader">Stand</th>
        <th role="columnheader">Frist</th>
        <th role="columnheader" class="numeric">
          Offene Mängel
        </th>
      </tr>
    </thead>
    <tbody role="rowgroup">
      <tr role="row">
        <th role="rowheader" scope="row" class="record-link">
          <a
            href="/pruefbuch/buecherei/pruefungen/website">
            Website der Bücherei</a>
        </th>
        <td role="cell" data-label="Stand">
          <span class="badge badge-warning">Überfällig</span>
        </td>
        <td role="cell" data-label="Frist">
          2.&nbsp;April&nbsp;2027
        </td>
        <td
          role="cell"
          data-label="Offene Mängel"
          class="numeric">7</td>
      </tr>
      <tr role="row">
        <th role="rowheader" scope="row" class="record-link">
          <a
            href="/pruefbuch/buecherei/pruefungen/ausleihe">
            App für die Ausleihe</a>
        </th>
        <td role="cell" data-label="Stand">
          In Arbeit
        </td>
        <td role="cell" data-label="Frist">
          16.&nbsp;April&nbsp;2027
        </td>
        <td
          role="cell"
          data-label="Offene Mängel"
          class="numeric">4</td>
      </tr>
      <tr role="row">
        <th role="rowheader" scope="row" class="record-link">
          <a
            href="/pruefbuch/buecherei/pruefungen/ausweis">
            Formular für den Ausweis</a>
        </th>
        <td role="cell" data-label="Stand">
          In Arbeit
        </td>
        <td role="cell" data-label="Frist">
          30.&nbsp;April&nbsp;2027
        </td>
        <td
          role="cell"
          data-label="Offene Mängel"
          class="numeric">1</td>
      </tr>
      <tr role="row">
        <th role="rowheader" scope="row" class="record-link">
          <a
            href="/pruefbuch/buecherei/pruefungen/heft">
            Veranstaltungsheft als PDF</a>
        </th>
        <td role="cell" data-label="Stand">
          <span class="badge">Entwurf</span>
        </td>
        <td role="cell" data-label="Frist">
          14.&nbsp;Mai&nbsp;2027
        </td>
        <td
          role="cell"
          data-label="Offene Mängel"
          class="numeric">0</td>
      </tr>
      <tr role="row">
        <th role="rowheader" scope="row" class="record-link">
          <a
            href="/pruefbuch/buecherei/pruefungen/katalog">
            Katalog</a>
        </th>
        <td role="cell" data-label="Stand">
          <span class="badge badge-success">Abgeschlossen</span>
        </td>
        <td role="cell" data-label="Frist">
          12.&nbsp;März&nbsp;2027
        </td>
        <td
          role="cell"
          data-label="Offene Mängel"
          class="numeric">0</td>
      </tr>
    </tbody>
  </table>
</div>
```

### Eine Suche ohne Treffer {#html-ohne-treffer}

An die Stelle von Anzahl und Tabelle treten ein Satz und der Link zu allen Einträgen. Das Suchfeld behält sein Wort. Gibt es Treffer, steht dort zum Beispiel „2 von 5 Prüfungen“.

<!-- sample: app-nothing-found -->

```html
<div class="data-table-count" id="treffer">
  <p>Keine Prüfung passt zu „Rathaus“.</p>
  <a href="/pruefbuch/buecherei/pruefungen">Alle 5 Prüfungen
    zeigen</a>
</div>
```

### Eine Störung {#html-stoerung}

Die Notice steht gleich nach dem Titel. Steht sie beim Laden schon da, braucht sie keine Rolle, und ihr Titel ist eine Überschrift.

<!-- sample: app-trouble -->

```html
<div class="notice notice-error">
  <h2 class="notice-title">
    <span class="notice-label">Fehler<span
        class="visually-hidden">:</span></span>
    Berichte lassen sich gerade nicht erstellen.
  </h2>
  <p>
    Wir arbeiten daran. Prüfungen und Mängel kannst du wie
    immer bearbeiten.
  </p>
  <p>Stand: heute, 14:02&nbsp;Uhr. Um 15&nbsp;Uhr steht hier mehr.</p>
</div>
```

Kann eine Störung beginnen, während jemand arbeitet, steht an dieser Stelle von Anfang an ein leeres `<div aria-live="polite">`. Ein Skript schreibt die Notice hinein.

### Eine fehlende Seite {#html-nicht-gefunden}

Der Server antwortet mit dem Status&nbsp;404.

<!-- sample: app-not-found -->

```html
<div class="app-head">
  <h1>Seite nicht gefunden</h1>
</div>
<div class="prose">
  <p>Dafür kann es drei Gründe geben:</p>
  <ul>
    <li>Die Adresse ist nicht vollständig.</li>
    <li>Der Eintrag ist gelöscht.</li>
    <li>Du darfst ihn nicht sehen.</li>
  </ul>
  <p>
    Du bist als Kim Beispiel angemeldet und arbeitest in der
    Organisation Bücherei Musterstadt. Brauchst du den Eintrag,
    dann frag die Verwaltung dort.
  </p>
</div>
<ul class="link-list">
  <li>
    <a href="/pruefbuch/buecherei/pruefungen">Alle
      Prüfungen</a>
  </li>
  <li>
    <a href="/pruefbuch/organisationen">Organisation
      wechseln</a>
  </li>
  <li>
    <a href="/pruefbuch/anmelden">Mit einem anderen Konto
      anmelden</a>
  </li>
</ul>
```

## Klassen {#klassen}

| Klasse | Wirkung |
| --- | --- |
| `.app-head` | Titel der Seite und eine Aktion daneben |
| `.app-count` | Anzahl der Einträge über einer Liste |

Alle anderen stehen beim [App Frame](/komponenten/app-frame) und unter [Bausteine für Seiten](/digital/bausteine).

## Quellen

- Adelman und andere (2013): [Understanding and preventing wrong-patient electronic orders: a randomized controlled trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638184/){lang=en}.
- Fitz und andere (2019): [<span lang="en">Batching smartphone notifications can improve well-being</span> <span class="file-link-details">(PDF, 1,3&#8239;MB)</span>](https://static1.squarespace.com/static/57a40c19414fb54f51f8095f/t/614a55faa7b89e25f4e48ad1/1632261627146/2019+Fitz+Batching.pdf){.file-link}.
- Kaplan (2021): [Designing Empty States in Complex Applications: 3 Guidelines](https://www.nngroup.com/articles/empty-state-interface-design/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Kendrick (2020): [Mobile Tutorials: Wasted Effort or Efficiency Boost?](https://www.nngroup.com/articles/mobile-tutorials/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Ministry of Justice (2026): [Organisation switcher](https://design-patterns.service.justice.gov.uk/components/organisation-switcher/){lang=en}. <span lang="en">MOJ Design System</span>.
- Murano, Lomas (2015): [<span lang="en">Menu Positioning on Web Pages. Does it Matter?</span> <span class="file-link-details">(PDF, 346&#8239;KB)</span>](https://thesai.org/Downloads/Volume6No4/Paper_19-Menu_Positioning_on_Web_Pages_Does_it_Matter.pdf){.file-link} – ein erfundener Laden im Netz mit dem Menü an vier Stellen.
- NIST (2025): [Special Publication 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html){lang=en}. Abschnitt <span lang="en">Session Bindings</span>.
- OWASP (2026): [Multi Tenant Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html){lang=en}.
- Sellen, Kurtenbach, Buxton (1992): [<span lang="en">The Prevention of Mode Errors through Sensory Feedback</span> <span class="file-link-details">(PDF, 335&#8239;KB)</span>](https://research.autodesk.com/app/uploads/2023/03/the-prevention-of-mode.pdf_recnGhCKDmVQoUNXq.pdf){.file-link}.
- Sherwin (2015): [Scoped Search: Dangerous, but Sometimes Useful](https://www.nngroup.com/articles/scoped-search/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Stripe (2026): [Testing use cases](https://docs.stripe.com/test-mode?locale=en-US){lang=en}. <span lang="en">Stripe Documentation</span>.
- W3C (2026): WCAG&nbsp;2.2, Erfolgskriterium 3.3.8 [Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html){lang=en}.
- WHATWG (2026): [Web storage](https://html.spec.whatwg.org/multipage/webstorage.html){lang=en}. <span lang="en">HTML Living Standard</span>.
