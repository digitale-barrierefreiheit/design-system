---
title: Header
description: Der Kopf einer Website mit Logo, Bereichen, Leichter Sprache, Gebärdensprache und Suche. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">Header</span>

<p class="lead">Ein Header ist der Kopf einer Website. Er steht oben auf jeder Seite, zeigt unser Logo und führt zu den Bereichen der Website, zur Leichten Sprache und zur Suche.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div class="demo-wide-page" style="--dbf-demo-width: 64rem"><!-- picture: header --></div></div><figcaption class="example-caption">Der Header in einem breiten Fenster. Der Balken markiert den Bereich, in dem man gerade ist.</figcaption></figure>

Im [Muster einer Terminliste](/muster/termine) kannst du den Header ausprobieren. Öffne dort in einem schmalen Fenster das Menü, vergrößere die Seite, wechsle in den dunklen Modus oder schalte mehr Kontrast ein.

## Wann verwenden

- Auf jeder Seite einer Website des Vereins, immer mit denselben Einträgen in derselben Reihenfolge
- Auch auf einer [Landingpage](/layouts/landingpage): Ohne Header sieht dort niemand, was es auf der Website sonst noch gibt.

## Wann nicht verwenden

- Eine App im Browser mit vielen Bereichen hat einen [App Frame](/komponenten/app-frame) mit einem eigenen Kopf, in dem der Name der App und das Konto stehen. Für eine [kleine App](/komponenten/app-frame#kleine-app) reicht der Header.
- In Apps für Android und iOS gibt es keinen Header. Was dort oben steht, zeigt die Seite [App auf dem Smartphone](/layouts/app-auf-dem-smartphone).
- Der Titel einer Seite gehört nicht in den Header, sondern an den Anfang des Inhalts.

## Anatomie

Ein Header hat sechs Teile:

1. Streifen (<span lang="en">strip</span>): eine blasse Fläche, so breit wie das Fenster. Darin steht, was manche Menschen vor allem anderen brauchen: Leichte Sprache und Gebärdensprache, dazu die Suche und der Mitgliederbereich.
2. Umschalter (<span lang="en">color scheme switch</span>): drei Symbole für den hellen und den dunklen Modus, am Ende des Streifens
3. Button „Mehr Kontrast“ (<span lang="en">contrast switch</span>): ein Kreis mit einem Halbkreis darin, direkt neben dem Umschalter
4. Logo (<span lang="en">logo</span>): ein Link zur Startseite
5. Bereiche (<span lang="en">areas</span>): eine [Navigation als Zeile](/komponenten/navigation#zeile-im-kopf) zu den Bereichen der Website
6. Aufruf (<span lang="en">call to action</span>): höchstens einer, am Ende der Zeile. Er führt zu dem, was auf der ganzen Website am wichtigsten ist, etwa „Mitglied werden“.

## Varianten

Den Header gibt es in einer Form. Sie richtet sich nach dem Platz und danach, was deine Website hat.

### Schmales Fenster

Hat der Header mehr als vier Einträge und ist er schmaler als 64&#8239;rem, stehen die Bereiche und der Aufruf unter „Menü“. Am Ende des Menüs folgen Suche, Mitgliederbereich, Umschalter und der Button „Mehr Kontrast“. Dort ist Platz für seine Wörter, das Symbol entfällt.

Leichte Sprache und Gebärdensprache bleiben im Streifen. Wer eines von beiden braucht, soll nicht erst ein Menü öffnen und lesen müssen.

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">Menü geschlossen</p><picture><source srcset="/layouts/text-page-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/text-page-phone_light.webp" alt="Der Streifen, darunter Logo und „Menü“ nebeneinander, dann der Titel der Seite" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Menü offen</p><picture><source srcset="/layouts/menu-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/menu-phone_light.webp" alt="Unter dem Logo stehen die Bereiche, der Aufruf, die Suche und die Darstellung" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Großer Text</p><picture><source srcset="/layouts/large-text-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/large-text-phone_light.webp" alt="„Menü“ steht unter dem Logo, der Header nimmt weniger als das halbe Fenster" width="568" height="1230" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Der Header im Fenster eines Smartphones. Mit doppelt so großem Text steht „Menü“ unter dem Logo.</figcaption></figure>

### Höchstens vier Einträge

Bis zu vier Einträge sind immer zu sehen, der Aufruf zählt mit. Dann gibt es kein „Menü“. In einem schmalen Fenster stehen die Einträge unter dem Logo, und der Streifen behält alles, was er im breiten Fenster hat. Auf einem Smartphone bekommen Umschalter und Button „Mehr Kontrast“ darin eine eigene Zeile.

<figure class="example"><div class="example-stage" inert><div class="demo-page-on-phone"><!-- picture: header-with-few-areas --></div></div><figcaption class="example-caption">Ein Header mit drei Bereichen auf einem Smartphone: Alle drei sind immer zu sehen.</figcaption></figure>

### Ohne Leichte Sprache und Gebärdensprache

Die beiden Links stehen nur dort, wo es solche Seiten gibt. Fehlen beide, hat ein Header mit „Menü“ in einem schmalen Fenster keinen Streifen: Alles andere daraus steht im Menü. Ohne „Menü“ bleibt der Streifen.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite, ab der alles ohne „Menü“ nebeneinandersteht | 64&#8239;rem, also 1.024&#8239;px bei normaler Schrift |
| Streifen | so breit wie das Fenster, 60&#8239;px hoch |
| Zeile mit Logo und Bereichen | 88&#8239;px hoch, in einem schmalen Fenster 80&#8239;px |
| Logo | 200&#8239;px breit, in einem schmalen Fenster 168&#8239;px |
| Link im Streifen | 16&#8239;px Schrift, 48&#8239;px hoch, 8&#8239;px Abstand zum nächsten |
| Umschalter | 44&#8239;px hoch, jedes Symbol eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px |
| Button „Mehr Kontrast“ | ein Kreis von 44&#8239;px, 8&#8239;px neben dem Umschalter |

Links und rechts bleibt so viel Rand wie auf der ganzen Seite (siehe [Breiten und Abstände](/layouts/website#breiten-und-abstande)).

Der Header wächst mit der Schrift. Ist er schmaler als 20&#8239;rem, etwa auf einem Smartphone mit doppelt so großer Schrift, steht „Menü“ unter dem Logo. Dann rücken auch die Links im Streifen enger zusammen. So bleibt mehr Platz für den Inhalt.

## Zustände

Links, „Menü“ und Aufruf sehen unter dem Zeiger und mit dem Fokus aus wie überall (siehe [Zustände der Navigation](/komponenten/navigation#zustande) und [Zustände des Buttons](/komponenten/button#zustande)). Dazu kommen zwei Besonderheiten:

- Der Bereich, in dem die aktuelle Seite liegt, trägt den Balken.
- Auf der Seite, zu der der Aufruf führt, fehlt der Aufruf. Dort würde ein Klick nichts bewirken.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus steht im Header das [Logo für dunkle Flächen](/marke/logo). Der Streifen ist dunkelgrau und etwas heller als die Seite.

In den Kontrastmodi von Windows hat der Streifen keine Fläche. Eine Linie trennt ihn von der Zeile darunter. Umschalter und Button „Mehr Kontrast“ fehlen, denn dort bestimmt das System die Farben.

Auf Papier bleibt nur das Logo.

## Verhalten

- Der Header scrollt mit der Seite weg. Bliebe er stehen, würde er bei starker Vergrößerung viel verdecken.
- „Menü“ schiebt den Inhalt nach unten und verdeckt nichts (siehe [Unter „Menü“](/komponenten/navigation#unter-menu)).
- Suche, Mitgliederbereich, Umschalter und den Button „Mehr Kontrast“ findet man in jeder Breite nur an einer Stelle: im Streifen oder unter „Menü“.

### Umschalter für den hellen und dunklen Modus

Der Umschalter ist ein [Segmented Button nur mit Symbolen](/komponenten/segmented-button#nur-symbole). Seine drei Möglichkeiten heißen „Hell“, „Wie dein Gerät“ und „Dunkel“. Voreingestellt ist „Wie dein Gerät“. Jede Website des Vereins mit beiden Modi bekommt ihn. Wer ihn einmal kennt, findet ihn überall wieder.

- Ein Klick wechselt die Farben sofort. Zwischen zwei Wechseln liegt aber mindestens eine halbe Sekunde.
- Wählt jemand mit den Pfeiltasten, wechseln die Farben erst, wenn die Taste losgelassen ist und 0,3&nbsp;Sekunden keine weitere folgt. Sonst würde die Seite flackern, solange jemand eine Pfeiltaste gedrückt hält (Erfolgskriterium 2.3.1).
- Der Browser merkt sich die Wahl für diese Website, ohne Cookie und auch dann, wenn jemand die Seite gleich danach verlässt. Die Wahl verlässt das Gerät nicht.
- Ein kurzes Skript, das der `<head>` lädt, zeigt die gespeicherte Wahl, bevor die Seite erscheint (siehe [HTML einer Seite](/layouts/website#html-einer-seite)). Sonst würde eine dunkle Seite beim Laden kurz hell aufblitzen.
- Der Umschalter erscheint erst, wenn sein Skript läuft. Vorher weiß er nicht, was jemand gewählt hat. Ohne JavaScript und auf Papier fehlt er.
- Zeigt der Mauszeiger auf ein Symbol, steht sein Name in einem [Tooltip](/komponenten/tooltip). Auf Touchscreens und in älteren Browsern gibt es keinen Tooltip. Erkläre die drei Symbole deshalb auch in Worten, etwa in der Erklärung zur Barrierefreiheit.

### Button „Mehr Kontrast“ {#mehr-kontrast}

Der Button ist ein [Toggle Button](/komponenten/toggle-button). Ist er an, heben sich Schrift, Linien und Symbole auf der ganzen Website stärker vom Hintergrund ab (siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)). Jede Website des Vereins bekommt ihn. Viele Geräte haben zwar eine eigene Einstellung dafür, aber nicht alle: Windows hat nur Kontrastdesigns, die alle Farben ersetzen.

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-corners"><div class="demo-column"><p class="example-side-title">Aus</p><picture><source srcset="/layouts/contrast-off_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/contrast-off_light.webp" alt="Ende des Headers mit Umschalter und Button, darunter „Mitglied werden“" width="608" height="328" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">An</p><picture><source srcset="/layouts/contrast-on_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/contrast-on_light.webp" alt="Derselbe Ausschnitt in kräftigeren Farben, der Kreis des Buttons ist gefüllt" width="608" height="328" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Ist der Button an, ist sein Kreis gefüllt, und Linien, Symbole und Buttons heben sich stärker ab.</figcaption></figure>

- Der Button steht neben dem Umschalter und nicht darin. Denn mehr Kontrast gibt es im hellen und im dunklen Modus.
- Der Button kann den Kontrast nur erhöhen, nie senken. Meldet das Gerät dem Browser, dass mehr Kontrast eingestellt ist, zeigt jede unserer Websites die kräftigeren Farben von selbst. Dann fehlt der Button, denn er könnte nichts ändern.
- Die Farben wechseln sofort, auch wenn jemand mehrmals schnell klickt. Anders als beim Umschalter braucht es dabei keine Pause: Große Flächen bleiben fast gleich hell, deshalb flackert nichts.
- Der Browser merkt sich die Wahl wie beim Umschalter: nur auf dem Gerät und ohne Cookie. Das kurze Skript im `<head>` zeigt auch diese Wahl, bevor die Seite erscheint.
- Der Button erscheint erst, wenn sein Skript läuft. Ohne JavaScript und auf Papier fehlt er.
- Im Streifen zeigt er nur ein Symbol, denn für seine Wörter ist dort zu wenig Platz. Sein Name steht im [Tooltip](/komponenten/tooltip). Erkläre auch dieses Symbol in Worten.
- Er heißt immer „Mehr Kontrast“, ob er an oder aus ist. Seine Fläche zeigt, dass er an ist.

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Header ist ein `<header>` vor dem `<main>`, nicht darin. Screenreader kennen ihn als eigenen Bereich, zu dem man springen kann.
- Vor dem Header steht der [Sprunglink](/komponenten/navigation#sprunglink). Er führt an allem vorbei zum Inhalt.
- Der Header enthält zwei Navigationen mit eigenen Namen: „Sprachen und Suche“ und „Bereiche“.
- Auf der Seite eines Bereichs trägt sein Link `aria-current="page"`. Liegt die Seite eine Ebene tiefer, etwa die eines einzelnen Termins, trägt er `aria-current="true"`.
- Der Alternativtext des Logos nennt den Verein und das Ziel: „Digitale Barrierefreiheit e.V. – Startseite“.
- Der Umschalter ist eine Gruppe von [Radio Buttons](/komponenten/radio-button) mit dem Namen „Darstellung“. Im Menü steht dieser Name über den Symbolen, im Streifen hören ihn nur Menschen mit Screenreader. Eine Einstellung hat immer einen Wert. Deshalb trägt die Gruppe kein `aria-required`.
- Der Button „Mehr Kontrast“ ist eine Checkbox wie jeder Toggle Button. Im Streifen steht sein Name versteckt im Code: Screenreader lesen ihn vor, und der Tooltip zeigt ihn. Im Menü stehen die Wörter da.
- Der Header steht auf jeder Seite an derselben Stelle, und seine Links haben dieselbe Reihenfolge (Erfolgskriterium 3.2.3).

### Zielgröße

Alle Links, „Menü“, die drei Symbole des Umschalters und der Button „Mehr Kontrast“ sind Trefferflächen von mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5). Zwischen zwei Links im Streifen bleiben 8&#8239;px, ebenso zwischen Umschalter und Button. Die Symbole des Umschalters berühren sich wie die Segmente jedes Segmented Buttons.

Die Trefferflächen wachsen mit der Schrift. Passen Umschalter und Button dann nicht mehr nebeneinander, etwa auf einem Smartphone mit doppelt so großer Schrift, werden beide gleichmäßig kleiner. Unter 44&#8239;px geht es nie: In einem Fenster, das selbst dafür zu schmal ist, steht der Button unter dem Umschalter.

### Kontraste

Für die Bereiche gelten die [Kontraste der Navigation](/komponenten/navigation#kontraste), für den Aufruf die [Kontraste des Buttons](/komponenten/button#kontraste). Im Streifen gelten diese:

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Link `blue-800` auf `blue-75` | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen von Umschalter und Button `neutral-600` auf `blue-75` | hell | 4,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen von Umschalter und Button `neutral-400` auf `neutral-900` | dunkel | 5,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gewählte Darstellung: Fläche `blue-700` auf `blue-75` | hell | 6,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gewählte Darstellung: Fläche `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Button „Mehr Kontrast“, solange er an ist: Fläche `blue-800` auf `blue-75` | hell | 9,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Button „Mehr Kontrast“, solange er an ist: Fläche `blue-200` auf `neutral-900` | dunkel | 10,2&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.1.1 Nicht-Text-Inhalt, 1.3.1 Info und Beziehungen, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus, 2.1.1 Tastatur, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.1 Blöcke umgehen, 2.4.5 Verschiedene Methoden, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert), 3.2.3 Konsistente Navigation, 3.2.4 Konsistente Erkennung, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Leichte Sprache steht zuerst, dann Gebärdensprache, Suche und Mitgliederbereich.
- Sobald es Seiten in Leichter Sprache und in Gebärdensprache gibt, steht vor jedem der beiden Links auch sein [Zeichen](/marke/symbole#zeichen-fur-barrierefreiheit). Die Beispiele auf dieser Seite zeigen nur die Wörter.
- Der Link „Leichte Sprache“ führt zur passenden Seite in Leichter Sprache. Gibt es zu einer Seite keine, führt er zu einer Übersicht.
- Der Link zur Anmeldung heißt wie das Ziel, also „Mitgliederbereich“, nicht „Login“. Das Schloss sagt, dass man sich anmelden muss.
- Die Bereiche haben ein oder zwei Wörter und heißen wie die Seite, zu der sie führen.
- Der Aufruf nennt, was man tut: „Mitglied werden“ statt „Mehr erfahren“.
- Telefonnummer und Anschrift stehen im [Footer](/komponenten/footer). Dort suchen viele den Kontakt, und im Header bleibt Platz für die Bereiche.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Leichte Sprache“ als Link im Streifen | Leichte Sprache unter „Menü“ |
| Wörter, wo es geht: „Suche“ | Nur eine Lupe |
| Ein Aufruf | „Mitglied werden“ und „Spenden“ nebeneinander, beide als Button |
| Derselbe Header auf jeder Seite | Ein eigener Header für die Landingpage |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Gehört deine Website nicht zum Verein, setzt du dein eigenes Logo und deinen eigenen Namen ein (siehe [Was dem Verein vorbehalten ist](/lizenzen#ausgenommen-logo-name-und-motive)).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.header` | Auf `<header>`: der ganze Kopf mit einer Linie darunter |
| `.header-content` | Das einzige Element im `<header>`. Seine Breite entscheidet, wie alles darin aussieht. |
| `.header-strip` | Der Streifen, mit einem `<nav class="navigation navigation-row navigation-secondary">` |
| `.header-bar` | Die Zeile mit Logo und Bereichen |
| `.header-logo` | Auf dem Link um das Logo |
| `.header-areas` | Auf dem `<nav class="navigation">` mit den Bereichen, mit oder ohne „Menü“ |
| `.header-also-in-menu` | Auf allem im Streifen, was auch unter „Menü“ steht. In einem schmalen Header fehlt es im Streifen. |
| `.header-menu-end` | Das Ende des Menüs mit Suche, Mitgliederbereich, Umschalter und Button „Mehr Kontrast“. In einem breiten Header fehlt es. |
| `.app-name`, `.app-tenant`, `.app-account` | Nur in einer [kleinen App im Browser](/komponenten/app-frame#kleine-app): der Name der App anstelle des Logos, im Streifen die Organisation und das Konto |
| `.appearance` | Ein Element um Umschalter und Button „Mehr Kontrast“. Im Streifen stehen beide nebeneinander, sonst untereinander. |
| `.color-scheme-switch` | Zusammen mit `.segmented-button`: der Umschalter. Er erscheint, sobald sein Skript läuft. |
| `.contrast-switch` | Zusammen mit `.toggle-button`: der Button „Mehr Kontrast“. Er erscheint, sobald sein Skript läuft, und fehlt, wenn auf dem Gerät mehr Kontrast eingestellt ist. |
| `.in-light-mode`, `.in-dark-mode` | Auf zwei Fassungen eines Bildes, etwa des Logos: Es erscheint die, die zu den Farben der Seite passt, auf dunkelblauen Flächen in jedem Modus die für dunkle Flächen. Auf Papier erscheint die für helle. |

Ohne „Menü“ steht im `<nav class="navigation header-areas">` nur eine `<ul class="navigation-list">`, und im Streifen trägt nichts die Klasse `.header-also-in-menu`.

<!-- sample: header -->

```html
<header class="header">
  <div class="header-content">
    <div class="header-strip">
      <nav
        class="navigation navigation-row navigation-secondary"
        aria-label="Sprachen und Suche">
        <ul class="navigation-list">
          <li><a href="/leichte-sprache">Leichte Sprache</a></li>
          <li><a href="/gebaerdensprache">Gebärdensprache</a></li>
          <li class="header-also-in-menu">
            <a href="/suche">Suche</a>
          </li>
          <li class="header-also-in-menu">
            <a
              class="link-protected"
              href="/mitgliederbereich">Mitgliederbereich<span
                class="visually-hidden"> (Anmeldung nötig)</span></a>
          </li>
        </ul>
      </nav>
      <div class="appearance header-also-in-menu">
        <fieldset
          class="segmented-button color-scheme-switch"
          role="radiogroup">
          <legend class="visually-hidden">Darstellung</legend>
          <label class="segment">
            <input
              class="segment-control"
              type="radio"
              name="darstellung"
              value="light">
            <span
              class="icon icon-color-scheme-light"
              aria-hidden="true"></span>
            <span class="visually-hidden">Hell</span>
          </label>
          <label class="segment">
            <input
              class="segment-control"
              type="radio"
              name="darstellung"
              value="auto"
              checked>
            <span
              class="icon icon-color-scheme-device"
              aria-hidden="true"></span>
            <span class="visually-hidden">Wie dein Gerät</span>
          </label>
          <label class="segment">
            <input
              class="segment-control"
              type="radio"
              name="darstellung"
              value="dark">
            <span
              class="icon icon-color-scheme-dark"
              aria-hidden="true"></span>
            <span class="visually-hidden">Dunkel</span>
          </label>
        </fieldset>
        <label class="toggle-button contrast-switch">
          <input class="toggle-button-control" type="checkbox">
          <span
            class="icon icon-contrast"
            aria-hidden="true"></span>
          <span class="visually-hidden">Mehr Kontrast</span>
        </label>
      </div>
    </div>

    <div class="header-bar">
      <a class="header-logo" href="/">
        <img
          class="in-light-mode"
          src="/brand/logo/logo-wordmark_light.svg"
          alt="Digitale Barrierefreiheit e.V. – Startseite"
          width="200"
          height="45">
        <img
          class="in-dark-mode"
          src="/brand/logo/logo-wordmark_dark.svg"
          alt="Digitale Barrierefreiheit e.V. – Startseite"
          width="200"
          height="45"
          loading="lazy">
      </a>
      <nav class="navigation header-areas" aria-label="Bereiche">
        <details class="navigation-menu">
          <summary class="navigation-menu-title">Menü</summary>
          <ul class="navigation-list">
            <li><a href="/verein">Der Verein</a></li>
            <li><a href="/beitraege">Beiträge</a></li>
            <li><a href="/projekte">Projekte</a></li>
            <li>
              <a href="/termine" aria-current="page">Termine</a>
            </li>
            <li>
              <a
                class="call-to-action"
                href="/mitglied-werden">Mitglied werden</a>
            </li>
          </ul>
          <div class="header-menu-end">
            <ul class="navigation-list">
              <li><a href="/suche">Suche</a></li>
              <li>
                <a
                  class="link-protected"
                  href="/mitgliederbereich">Mitgliederbereich<span
                    class="visually-hidden"> (Anmeldung nötig)</span></a>
              </li>
            </ul>
            <div class="appearance">
              <fieldset
                class="segmented-button color-scheme-switch"
                role="radiogroup">
                <legend>Darstellung</legend>
                <label class="segment">
                  <input
                    class="segment-control"
                    type="radio"
                    name="darstellung-im-menue"
                    value="light">
                  <span
                    class="icon icon-color-scheme-light"
                    aria-hidden="true"></span>
                  <span class="visually-hidden">Hell</span>
                </label>
                <label class="segment">
                  <input
                    class="segment-control"
                    type="radio"
                    name="darstellung-im-menue"
                    value="auto"
                    checked>
                  <span
                    class="icon icon-color-scheme-device"
                    aria-hidden="true"></span>
                  <span
                    class="visually-hidden">Wie dein Gerät</span>
                </label>
                <label class="segment">
                  <input
                    class="segment-control"
                    type="radio"
                    name="darstellung-im-menue"
                    value="dark">
                  <span
                    class="icon icon-color-scheme-dark"
                    aria-hidden="true"></span>
                  <span class="visually-hidden">Dunkel</span>
                </label>
              </fieldset>
              <label class="toggle-button contrast-switch">
                <input
                  class="toggle-button-control"
                  type="checkbox">
                Mehr Kontrast
              </label>
            </div>
          </div>
        </details>
      </nav>
    </div>
  </div>
</header>
```

Ein `<picture>` wählt seine Bilder nach der Einstellung des Geräts und merkt nicht, was jemand am Umschalter gewählt hat. Deshalb steht das Logo zweimal da, einmal für jeden Modus.

### Skript für Websites ohne Vue {#skript-fur-websites-ohne-vue}

Umschalter und Button „Mehr Kontrast“ brauchen je ein Skript. Beide stehen hier. Für „Menü“ nimmst du das [Skript der Navigation](/komponenten/navigation#skript-fur-websites-ohne-vue), für die Namen der Symbole das [Skript des Tooltips](/komponenten/tooltip#skript-für-websites-ohne-vue) und für die Eingabetaste das [Skript des Toggle Buttons](/komponenten/toggle-button#eingabetaste).

Der Umschalter:

```js
// Der Umschalter kann zweimal auf der Seite stehen, im
// Streifen und am Ende des Menüs. Beide zeigen dieselbe Wahl.
const schemeSwitches = [
  ...document.querySelectorAll('.color-scheme-switch'),
]
const schemeKey = 'dbf-color-scheme'
const heldArrows = new Set()
let schemeChoice = 'auto'
let schemeTimer = 0
let schemeChangedAt = -Infinity

// Was jemand zuletzt gewählt hat. Speichert der Browser
// nichts, gilt die Einstellung des Geräts.
function readScheme() {
  try {
    const stored = localStorage.getItem(schemeKey)
    return ['light', 'dark'].includes(stored) ? stored : 'auto'
  } catch {
    return 'auto'
  }
}

function storeScheme() {
  try {
    if (schemeChoice === 'auto')
      localStorage.removeItem(schemeKey)
    else localStorage.setItem(schemeKey, schemeChoice)
  } catch {
    // Dann gilt die Wahl, bis jemand die Seite verlässt.
  }
}

function markScheme() {
  for (const group of schemeSwitches) {
    group.toggleAttribute('data-has-script', true)
    for (const option of group.querySelectorAll('input'))
      option.checked = option.value === schemeChoice
  }
}

function showScheme() {
  const { dataset } = document.documentElement
  if (schemeChoice === (dataset.dbfColorScheme ?? 'auto'))
    return
  if (schemeChoice === 'auto') delete dataset.dbfColorScheme
  else dataset.dbfColorScheme = schemeChoice
  schemeChangedAt = performance.now()
  storeScheme()
}

// Zwischen zwei Wechseln der Farben vergeht mindestens eine
// halbe Sekunde. Sonst flackert die Seite.
function planScheme(rest = 0) {
  const pause = schemeChangedAt + 500 - performance.now()
  clearTimeout(schemeTimer)
  schemeTimer = setTimeout(showScheme, Math.max(rest, pause))
}

for (const group of schemeSwitches) {
  group.addEventListener('change', ({ target }) => {
    schemeChoice = target.value
    markScheme()
    if (!heldArrows.size) planScheme()
  })

  // Pfeiltasten wählen jede Möglichkeit, an der sie
  // vorbeikommen. Die Farben wechseln erst, wenn die Tasten
  // losgelassen sind und kurz ruhen.
  group.addEventListener('keydown', ({ key, code }) => {
    if (!key.startsWith('Arrow')) return
    heldArrows.add(code)
    clearTimeout(schemeTimer)
  })
  group.addEventListener('keyup', ({ code }) => {
    if (heldArrows.delete(code) && !heldArrows.size)
      planScheme(300)
  })
  group.addEventListener('focusout', ({ relatedTarget }) => {
    if (!heldArrows.size || group.contains(relatedTarget))
      return
    heldArrows.clear()
    planScheme(300)
  })
}

// Beim Laden, nach „Zurück“ und nach einer Wahl in einem
// anderen Tab
function followScheme() {
  schemeChoice = readScheme()
  markScheme()
  planScheme()
}
followScheme()
addEventListener('pageshow', followScheme)
addEventListener('storage', followScheme)

// Wer die Seite gleich nach einer Wahl verlässt, behält sie,
// auch wenn die Farben noch nicht gewechselt haben.
addEventListener('pagehide', showScheme)
```

Das Skript setzt das Attribut `data-dbf-color-scheme` am Element `<html>`. Das CSS-Paket liest es: Mit `dark` erscheint auf Bildschirmen alles dunkel, was unsere Farbrollen nutzt, mit `light` hell. Fehlt das Attribut, gilt die Einstellung des Geräts. Kontrastmodi gehen immer vor.

Der Button „Mehr Kontrast“:

```js
// Auch der Button kann zweimal auf der Seite stehen.
const contrastSwitches = [
  ...document.querySelectorAll('.contrast-switch'),
]
const contrastKey = 'dbf-contrast'

function readContrast() {
  try {
    return localStorage.getItem(contrastKey) === 'more'
  } catch {
    return false
  }
}

function storeContrast(isMore) {
  try {
    if (isMore) localStorage.setItem(contrastKey, 'more')
    else localStorage.removeItem(contrastKey)
  } catch {
    // Dann gilt die Wahl, bis jemand die Seite verlässt.
  }
}

function showContrast(isMore) {
  const { dataset } = document.documentElement
  if (isMore) dataset.dbfContrast = 'more'
  else delete dataset.dbfContrast
  for (const button of contrastSwitches) {
    button.toggleAttribute('data-has-script', true)
    button.querySelector('input').checked = isMore
  }
}

for (const button of contrastSwitches)
  button.addEventListener('change', ({ target }) => {
    storeContrast(target.checked)
    showContrast(target.checked)
  })

// Beim Laden, nach „Zurück“ und nach einer Wahl in einem
// anderen Tab
function followContrast() {
  showContrast(readContrast())
}
followContrast()
addEventListener('pageshow', followContrast)
addEventListener('storage', followContrast)
```

Dieses Skript setzt das Attribut `data-dbf-contrast="more"` am Element `<html>`. Damit bekommt die Seite am Bildschirm dieselben Farben und Rahmen wie auf einem Gerät, auf dem mehr Kontrast eingestellt ist.

Frag in eigenen Regeln und Skripten nie selbst die Einstellungen des Geräts ab (`prefers-color-scheme`, `prefers-contrast`), denn dabei übersiehst du, was jemand auf deiner Website gewählt hat. Nimm die Farbrollen oder die Varianten `dark:` und `more-contrast:` (siehe [Eigene Klassen](/digital/bausteine#eigene-klassen-schreibst-du-mit-apply)).

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfHeader`

```vue-html
<DbfSkipLink to="#inhalt" />

<DbfHeader
  :logo="{ light: '/logo.svg', dark: '/logo-dunkel.svg' }"
  menu-title="Menü">
  <template #languages>
    <DbfNavigationLink to="/leichte-sprache">
      Leichte Sprache
    </DbfNavigationLink>
  </template>
  <template #tools>
    <DbfNavigationLink to="/suche">Suche</DbfNavigationLink>
  </template>
  <DbfNavigationLink to="/verein">
    Der Verein
  </DbfNavigationLink>
  …
  <li>
    <DbfCallToAction to="/mitglied-werden">
      Mitglied werden
    </DbfCallToAction>
  </li>
</DbfHeader>
```

```ts
const {
  logo,
  name = 'Digitale Barrierefreiheit e.V.',
  menuTitle,
  hideColorSchemeSwitch = false,
} = defineProps<{
  logo: { light: string; dark: string }
  name?: string
  menuTitle?: string
  hideColorSchemeSwitch?: boolean
}>()

defineSlots<{
  languages?(): unknown
  tools?(): unknown
  default(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `logo` | Prop | `{ light: string; dark: string }` | – | Pflicht. Die Adressen der beiden Fassungen des Logos |
| `name` | Prop | `string` | `'Digitale Barrierefreiheit e.V.'` | Der Name im Alternativtext des Logos. „– Startseite“ ergänzt die Komponente. |
| `menuTitle` | Prop | `string` | – | Der Titel, unter dem die Bereiche in einem schmalen Fenster stehen. Ohne ihn sind sie immer zu sehen. |
| `hideColorSchemeSwitch` | Prop | `boolean` | `false` | Lässt den Umschalter weg, auf Websites ohne dunklen Modus. |
| `languages` | Slot | – | – | Links zu Leichter Sprache und Gebärdensprache. Sie bleiben immer im Streifen. |
| `tools` | Slot | – | – | Links wie „Suche“ und „Mitgliederbereich“. Mit `menuTitle` stehen sie in einem schmalen Fenster am Ende des Menüs. |
| `default` | Slot | – | – | Die Bereiche, als letzter Eintrag höchstens ein `<li>` mit einem [`DbfCallToAction`](/komponenten/button#schnittstelle-vue-und-nuxt) |

Umschalter und Button „Mehr Kontrast“ enthält `DbfHeader` schon. Führt der Aufruf zu der Seite, die gerade offen ist, lässt `DbfHeader` ihn weg.

### `DbfColorSchemeSwitch` und `DbfContrastSwitch`

Diese beiden Komponenten brauchst du nur, wenn Umschalter und Button „Mehr Kontrast“ noch an einer anderen Stelle stehen sollen, etwa auf einer Seite mit Einstellungen. Alle Umschalter einer Seite zeigen dieselbe Wahl, ebenso alle Buttons. Das Nuxt-Modul bindet das kurze Skript für den `<head>` selbst ein, als eigene Datei (siehe [Nur eigene Dateien](/layouts/website#nur-eigene-dateien)).

```ts
// DbfColorSchemeSwitch
const { legend = 'Darstellung', hideLegend = false } =
  defineProps<{ legend?: string; hideLegend?: boolean }>()

// DbfContrastSwitch
const { hideLabel = false } =
  defineProps<{ hideLabel?: boolean }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `legend` | Prop des Umschalters | `string` | `'Darstellung'` | Der Name der Gruppe |
| `hideLegend` | Prop des Umschalters | `boolean` | `false` | Zeigt den Namen nur Screenreadern. So steht er im Streifen. |
| `hideLabel` | Prop des Buttons | `boolean` | `false` | Zeigt statt der Wörter „Mehr Kontrast“ nur das Symbol und seinen Namen im Tooltip. So steht der Button im Streifen. |

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-container-header` | Breite, ab der alles ohne „Menü“ nebeneinandersteht, 64&#8239;rem |
| `--dbf-color-role-surface-calm` | Fläche des Streifens |
| `--dbf-color-role-border` | Linie unter dem Header |
| `--dbf-target-web`, `--dbf-target-web-floor`, `--dbf-target-gap-floor` | Mindestgröße und Abstand der Trefferflächen |
| `--dbf-page-margin` | Rand links und rechts |
| `icon-color-scheme-light`, `icon-color-scheme-device`, `icon-color-scheme-dark` | Symbole des Umschalters |
| `icon-contrast` | Symbol des Buttons „Mehr Kontrast“ |

## Verwandte Komponenten

- [Footer](/komponenten/footer){lang=en} – das andere Ende jeder Seite
- [Navigation](/komponenten/navigation) – die Links zu den Bereichen, „Menü“ und der Sprunglink
- [Breadcrumbs](/komponenten/breadcrumbs){lang=en} – unter dem Header, auf Websites mit mindestens drei Ebenen
- [Rahmen einer Website](/layouts/website) – wie Header, Inhalt und Footer zusammengehören
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Landesbeauftragte für digitale Barrierefreiheit Berlin (2026): [Leichte Sprache](https://www.berlin.de/lb/digitale-barrierefreiheit/anforderungen/leichte-sprache/) – Links zur Leichten Sprache im Kopf oder im Fuß, nicht in einem Menü, das man erst öffnen muss.
- Kaley (2019): [‘Contact Us’ Page Guidelines](https://www.nngroup.com/articles/contact-us-pages/){lang=en}. <span lang="en">Nielsen Norman Group</span> – in Tests suchten Menschen den Kontakt oben rechts und im Footer.
- W3C (2026): [Landmark Regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
- W3C (2026): [Understanding Success Criterion 3.2.3: Consistent Navigation](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html){lang=en}.
