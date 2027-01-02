---
title: App Frame
description: Der Rahmen einer App im Browser mit Kopf, Bereichen, Inhalt und der Zeile am Ende. Varianten, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">App Frame</span>

<p class="lead">Ein App Frame ist der Rahmen um jede Seite einer App im Browser. Er zeigt den Menschen, die damit arbeiten, wo sie gerade sind und für wen sie arbeiten.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/app_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app_light.webp" alt="Oben Name, Organisation und Konto, darunter die Bereiche neben einer Liste" width="1600" height="1000" loading="lazy"></picture><picture><source srcset="/layouts/app-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-phone_light.webp" alt="Name, „Menü“ und Organisation, darunter Titel, Button, Suche und Liste" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Der App Frame um eine Liste, in einem breiten Fenster und auf einem Smartphone. Die App und ihre Inhalte sind erfunden.</figcaption></figure>

Im [Muster einer App](/muster/pruefbuch/buecherei/pruefungen) kannst du den App Frame ausprobieren. Blende dort die Namen der Bereiche aus, öffne in einem schmalen Fenster das Menü, wechsle in den dunklen Modus oder schalte mehr Kontrast ein.

## Wann verwenden

Auf jeder Seite einer App im Browser, immer mit denselben Bereichen in derselben Reihenfolge. Wann sich eine Spalte lohnt und was sonst zu einer App gehört, etwa Suche und Meldungen, beschreibt das Layout [App im Browser](/layouts/app-im-browser).

## Wann nicht verwenden

- Eine Website hat einen [Header](/komponenten/header) und einen [Footer](/komponenten/footer).
- Apps, die Menschen auf ihrem Smartphone oder Tablet installieren, sind anders aufgebaut (siehe [App auf dem Smartphone](/layouts/app-auf-dem-smartphone)).
- Buttons, mit denen man einen Inhalt bearbeitet, gehören nicht in den App Frame. Sie stehen in einer [Toolbar](/komponenten/toolbar) oder einem [Ribbon](/komponenten/ribbon) direkt über diesem Inhalt.

## Anatomie

Ein App Frame hat acht Teile:

1. Zeile oben (<span lang="en">bar</span>): so breit wie das Fenster. In ihr stehen die Teile 2 bis 5.
2. Name (<span lang="en">app name</span>): Bildmarke und Name der App, ein Link zur Übersicht. In einer [Testumgebung](/layouts/app-im-browser#testumgebung) steht dahinter ein Badge.
3. Organisation (<span lang="en">tenant</span>): für wen jemand gerade arbeitet, dahinter „Wechseln“. In deiner App steht dort das Wort, das die Menschen kennen (siehe [Organisation](/layouts/app-im-browser#organisation)).
4. Konto (<span lang="en">account</span>): der eigene Name und „Abmelden“
5. Darstellung (<span lang="en">appearance</span>): der [Umschalter für den hellen und dunklen Modus](/komponenten/header#umschalter-fur-den-hellen-und-dunklen-modus) und der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast)
6. Bereiche (<span lang="en">areas</span>): eine Spalte, in der vor jedem Namen ein Symbol steht, darüber der Button „Nur Symbole zeigen“
7. Inhalt (<span lang="en">content</span>): beginnt mit dem Titel der Seite. Auf tieferen Seiten stehen darüber [Breadcrumbs](/komponenten/breadcrumbs).
8. Zeile am Ende (<span lang="en">app footer</span>): führt zu Hilfe, Barrierefreiheit, Impressum und Datenschutz und nennt den Verein

## Varianten {#varianten}

Vier Varianten gibt es für Apps mit einer Spalte, eine weitere für kleine Apps. Nimm in einer App nur eine, im Zweifel die erste.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column"><p class="example-side-title">Schlichter Kopf, getönte Spalte</p><picture><source srcset="/layouts/app_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app_light.webp" alt="Zeile mit Name, Organisation und Konto über Spalte und Inhalt" width="1600" height="1000" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Dunkelblauer Kopf, getönte Spalte</p><picture><source srcset="/layouts/app-emphasis_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-emphasis_light.webp" alt="Dieselbe Seite, die Zeile oben ist dunkelblau" width="1040" height="650" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Dunkelblauer Kopf, schlichte Spalte</p><picture><source srcset="/layouts/app-emphasis-plain-column_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-emphasis-plain-column_light.webp" alt="Nur eine Linie trennt die Bereiche vom Inhalt" width="1040" height="650" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Alles in einer Spalte</p><picture><source srcset="/layouts/app-one-column_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-one-column_light.webp" alt="Name, Organisation, Bereiche und Konto stehen untereinander neben dem Inhalt" width="1040" height="650" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Viermal dieselbe Seite. In schmalen Fenstern unterscheidet nur die Farbe des Kopfes die Varianten.</figcaption></figure>

| Variante | Passt | Dagegen spricht |
| --- | --- | --- |
| Schlichter Kopf, getönte Spalte | wenn nichts für eine andere spricht. Das ist der Standard. | Die App sieht einer Website ähnlich. |
| Dunkelblauer Kopf, getönte Spalte | wenn man auf den ersten Blick sehen soll, dass man in der App ist. | Der Kopf zieht den Blick auf sich, obwohl man dort selten etwas tut. |
| Dunkelblauer Kopf, schlichte Spalte | wenn der Inhalt selbst viele farbige Flächen hat. | Nur eine Linie trennt die Bereiche vom Inhalt. |
| Alles in einer Spalte | wenn viel in ein niedriges Fenster passen soll. | Das Konto steht unten. Viele suchen es oben rechts (Farrell 2015). Und die Namen der Bereiche lassen sich nicht ausblenden (siehe [Nur Symbole](#nur-symbole)). |

So sehen die anderen drei im Browser aus:

- [Muster einer App mit dunkelblauem Kopf](/muster/pruefbuch-in-dunkelblau-mit-heller-spalte)
- [Muster einer App mit dunkelblauem Kopf und schlichter Spalte](/muster/pruefbuch-in-dunkelblau)
- [Muster einer App in einer Spalte](/muster/pruefbuch-in-einer-spalte)

In der [Demo unserer Bibliothek für Vue](/demo/), einer erfundenen App, wechselst du zwischen allen vier Varianten.

### Kleine App {#kleine-app}

Mit höchstens fünf Bereichen passt alles in eine Zeile, und der Inhalt hat die ganze Breite für sich. Den Kopf bildet dann der [Header](/komponenten/header) einer Website: [Muster einer kleinen App](/muster/leihregal).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/app-small_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-small_light.webp" alt="Oben Organisation und Konto, darunter der Name der App und fünf Bereiche" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/app-small-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-small-phone_light.webp" alt="Organisation, Name und „Menü“ über Titel, Button, Suche und Liste" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Eine App mit fünf Bereichen in einem breiten Fenster und auf einem Smartphone.</figcaption></figure>

- Im Streifen oben stehen die Organisation, das Konto und die Darstellung.
- Darunter stehen Bildmarke und Name der App an der Stelle des Logos, daneben die Namen der Bereiche, ohne Symbole.
- In Fenstern unter 64&#8239;rem Breite stehen Bereiche, Konto und Darstellung unter „Menü“, auch wenn es nur drei oder vier Bereiche sind. Sonst nähme der Kopf auf einem Smartphone mehr als ein Drittel des Fensters ein.
- Wächst die App über fünf Bereiche hinaus, bekommt sie den Rahmen mit der Spalte. Die Bereiche behalten ihre Namen und ihre Reihenfolge, und vor jedem steht dann ein Symbol.

### Organisation oben in der Spalte {#organisation-in-der-spalte}

Als Variante steht die Organisation über den Bereichen. Dort bleibt ihr Name im Blick, wenn man scrollt. Nimm sie, wenn eine Verwechslung viel Schaden anrichtet oder wenn Namen sehr lang sind. Dafür beginnen die Bereiche weiter unten, und ihre Namen lassen sich nicht ausblenden: [Muster einer App mit der Organisation in der Spalte](/muster/pruefbuch-mit-organisation-in-der-spalte).

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/app-tenant-in-column_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-tenant-in-column_light.webp" alt="Über den Bereichen stehen das Wort „Organisation“, ihr Name und „Wechseln“" width="1600" height="1000" loading="lazy"></picture></div><figcaption class="example-caption">Die Organisation steht als Erstes in der Spalte statt hinter dem Namen der App.</figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite, ab der die Bereiche in einer Spalte stehen | 64&#8239;rem, also 1.024&#8239;px bei normaler Schrift |
| Spalte | 16&#8239;rem breit, nur mit Symbolen 4,5&#8239;rem |
| Bereich in der Spalte | 48&#8239;px hoch, sein Symbol 24&#8239;px groß, ohne Abstand zum nächsten |
| Höhe, ab der die Spalte stehen bleibt | 40&#8239;rem, also 640&#8239;px bei normaler Schrift |
| Zeile oben | 72&#8239;px hoch und darunter eine Linie |
| Name der App | 22&#8239;px Schrift, davor die Bildmarke mit 40&#8239;px |
| Inhalt | höchstens 72&#8239;rem breit |
| Zeile am Ende | 80&#8239;px hoch und darüber eine Linie |

Alles wächst mit der Schrift. Sind Namen sehr lang, bekommt zuerst die Organisation mehrere Zeilen, dann das Konto. Der Name der App bleibt in einer Zeile.

## Zustände

Links, „Menü“ und Buttons sehen unter dem Zeiger und mit dem Fokus aus wie überall (siehe [Zustände der Navigation](/komponenten/navigation#zustande)). Ein blauer Balken zeigt, in welchem Bereich die aktuelle Seite liegt. In der Spalte steht er vor dem Symbol, in einer kleinen App unter dem Namen.

### Nur Symbole {#nur-symbole}

Wer die Symbole kennt, kann die Namen ausblenden und hat so mehr Platz für den Inhalt. Dafür steht über den Bereichen der Button „Nur Symbole zeigen“.

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-corners"><div class="demo-column"><p class="example-side-title">Mit Namen</p><picture><source srcset="/layouts/app-column-names_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-column-names_light.webp" alt="Die Spalte mit „Nur Symbole zeigen“ und sechs Bereichen, je mit Symbol und Name" width="608" height="940" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Nur Symbole</p><picture><source srcset="/layouts/app-column-symbols_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-column-symbols_light.webp" alt="Dieselbe Spalte nur mit Symbolen, neben einem steht „Mängel, 12 offen“" width="608" height="940" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Ohne Namen ist die Spalte nur noch 72&#8239;px breit. Ruht der Zeiger auf einem Symbol, steht sein Name daneben.</figcaption></figure>

- Am Anfang stehen die Namen immer da. Nur mit Symbolen sind Menschen zuerst langsamer und bitten öfter um Hilfe (Wiedenbeck 1999). Deshalb blendet die App die Namen nie von selbst aus, auch nicht in kleinen Fenstern.
- Der Browser merkt sich die Wahl. In einem anderen Browser stehen die Namen wieder da.
- Der Button bleibt an seiner Stelle und holt die Namen zurück. Kein Symbol verrutscht.
- Ein [Tooltip](/komponenten/tooltip) zeigt den Namen. Auf Touchscreens und in älteren Browsern erscheint er nicht: Wer dort einen Namen sucht, blendet alle wieder ein.
- Wo sonst eine Zahl steht, zeigt ein gelber Punkt, dass etwas wartet. Die Zahl steht im Tooltip.
- Für Screenreader ändert sich nichts. Sie lesen Name und Zahl weiter vor.

Den Button gibt es nur, wenn in der Spalte nichts als eine Liste von Bereichen steht. Lass ihn weg, wenn dort auch die Organisation steht, denn ihr Name muss zu sehen bleiben. Lass ihn auch weg, wenn Bereiche in Gruppen aufklappen: Ohne ihren Titel erkennt man eine Gruppe nicht.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist die Spalte dunkelgrau und etwas heller als die Seite. Auf dem dunkelblauen Kopf steht in jedem Modus die Bildmarke für dunkle Flächen.

In den Kontrastmodi von Windows haben Kopf und Spalte keine Fläche. Linien trennen sie vom Inhalt. Umschalter und Button „Mehr Kontrast“ fehlen, denn dort bestimmt das System die Farben.

Auf Papier stehen der Name der App, die Organisation, der Inhalt und am Ende der Name des Vereins.

## Verhalten

- Die Spalte bleibt stehen, wenn man den Inhalt scrollt, aber nur in Fenstern ab 40&#8239;rem Höhe. In niedrigeren scrollt sie mit. Sonst müsste man auch in der Spalte scrollen, um die letzten Einträge zu sehen.
- Passen nicht alle Einträge in die Spalte, ordnest du sie in [Gruppen zum Aufklappen](/komponenten/navigation#gruppen-zum-aufklappen).
- Ist die Spalte höher als das Fenster, braucht sie ein Skript (siehe [Spalte, die stehen bleibt](/komponenten/navigation#spalte-die-stehen-bleibt)). Ohne es hält die Tabulatortaste in Firefox auch an der Spalte selbst, und der Fokusrahmen mancher Einträge ist angeschnitten.
- Die Zeile oben scrollt mit der Seite weg. Bliebe sie stehen, würde sie bei starker Vergrößerung viel verdecken.
- Wer liest, behält seine Zeile, auch wenn die Spalte schmaler wird, „Menü“ sich öffnet oder das Fenster eine andere Breite bekommt.
- „Abmelden“ schickt ein Formular ab und funktioniert auch ohne JavaScript.

### In schmalen Fenstern {#schmale-fenster}

- In Fenstern unter 64&#8239;rem Breite stehen die Bereiche im [Menü](/komponenten/navigation#unter-menu), immer mit ihren Namen. An seinem Ende folgen Konto, „Abmelden“ und die Darstellung.
- „Menü“ schiebt den Inhalt nach unten und verdeckt nichts.
- Der Name der Organisation bleibt zu sehen. Er steht in der Zeile unter dem Namen der App.
- Unter 20&#8239;rem fehlen die Symbole, denn dort brauchen die Wörter den Platz.

## Barrierefreiheit

### Name, Rolle und Zustand

- Kopf und Bereiche stehen zusammen in einem `<header>`, der Inhalt in einem `<main>` und die Zeile am Ende in einem `<footer>`. Screenreader kennen alle drei als eigene Bereiche, zu denen man springen kann.
- Vor allem anderen steht der [Sprunglink](/komponenten/navigation#sprunglink). Er führt zum Inhalt.
- Jede Navigation hat einen eigenen Namen: „Konto“, „Bereiche“ und „Über diese App“.
- Der aktuelle Bereich trägt `aria-current="page"`. Liegt die Seite eine Ebene tiefer, etwa die einer einzelnen Prüfung, trägt er `aria-current="true"`.
- Was Sehende am Platz erkennen, steht für Screenreader als Wort im Code: „Organisation: Bücherei Musterstadt“, „Organisation Wechseln“ und „Kim Beispiel, mein Konto“.
- Die Symbole der Bereiche sind für Screenreader nicht da, denn der Name sagt schon alles. Blendet jemand die Namen aus, lesen Screenreader sie trotzdem vor.
- Zuerst kommen der Name der App und die Organisation, auch auf einem Smartphone. So erfährt man vor allem anderen, für wen man arbeitet. Die Tabulatortaste geht dort von „Wechseln“ wieder eine Zeile nach oben zu „Menü“.

### Zielgröße

Alle Links und Buttons sind Trefferflächen von mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5), auch ein Symbol ohne Namen. In der Spalte stoßen die Bereiche aneinander, wie in [jeder Navigation](/komponenten/navigation#zielgroße).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Bereich `anthracite` auf `blue-75` | hell | 11,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Bereich `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktueller Bereich `blue-800` auf `blue-75` | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktueller Bereich `neutral-50` auf `neutral-900` | dunkel | 13,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Balken `blue` auf `blue-75` | hell | 4,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Konto `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Konto `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Dunkelblauer Kopf: Text und Links `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Dunkelblauer Kopf: Text und Links `neutral-0` auf `blue-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rand des Punkts neben einem Symbol `anthracite` auf `blue-75` | hell | 11,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rand des Punkts neben einem Symbol `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.1.1 Nicht-Text-Inhalt, 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus, 2.1.1 Tastatur, 2.4.1 Blöcke umgehen, 2.4.3 Fokus-Reihenfolge, 2.4.8 Position, 2.4.12 Fokus nicht verdeckt (erweitert), 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert), 3.2.3 Konsistente Navigation, 3.2.4 Konsistente Erkennung, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Gib deiner App einen kurzen Namen. Ein Wort mit etwa zehn Buchstaben passt auf jedem Smartphone neben „Menü“.
- Nenne jeden Bereich so, wie ihn die Menschen nennen, die damit arbeiten: „Mängel“, nicht „Befund&shy;verwaltung“.
- In der Spalte steht vor jedem Namen ein Symbol, für jeden Bereich ein anderes (siehe [Symbole für Bereiche](/marke/symbole#bereiche-einer-app)). Fehlt eines, kommt es zuerst in die Liste unserer Symbole (siehe [Ein neues Symbol aufnehmen](/marke/symbole#ein-neues-symbol-aufnehmen)).
- Eine Zahl steht nur dort, wo etwas zu tun ist (siehe [Zahl in einem Badge](/komponenten/badge#zahl)).
- „Abmelden“ heißt überall so, nicht „Logout“ oder „Sitzung beenden“.
- Am Ende jeder Seite stehen dieselben vier Links: „Hilfe“, „Barrierefreiheit“, „Impressum“ und „Datenschutz“, auch vor dem Anmelden.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Mängel“ | „Befund&shy;verwaltung“ |
| Namen und Symbole, bis jemand die Namen ausblendet | Von Anfang an nur Symbole |
| „Abmelden“ offen neben dem eigenen Namen | „Abmelden“ in einem Menü hinter dem Namen |
| Der Name der Organisation auf jeder Seite | Nur eine andere Farbe für jede Organisation |
| Ein Ribbon direkt über dem Text, den man bearbeitet | Buttons zum Bearbeiten in der Zeile oben |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Gehört deine App nicht zum Verein, setzt du deine eigene Bildmarke und deinen eigenen Namen ein (siehe [Was dem Verein vorbehalten ist](/lizenzen#ausgenommen-logo-name-und-motive)).

Das HTML für [eine ganze Seite](/layouts/app-im-browser#html-einer-seite) und ihren Inhalt steht beim Layout App im Browser. Dazu brauchst du die [Skripte jeder Seite](/layouts/website#skripte), das Skript für die [Spalte, die stehen bleibt](/komponenten/navigation#spalte-die-stehen-bleibt), und das [Skript für die Spalte](#skript-fur-die-spalte).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.app-frame` | Der Rahmen um alles: Kopf, Breadcrumbs, Inhalt und die Zeile am Ende |
| `.app-frame-emphasis` | Die Zeile oben ist dunkelblau. |
| `.app-frame-plain-column` | Die Spalte hat die Farbe der Seite und eine Linie an ihrem Rand. |
| `.app-frame-in-one-column` | Name, Organisation, Bereiche und Konto stehen in einer Spalte. |
| `.app-header` | Der Kopf: die Zeile oben und die Bereiche zusammen |
| `.app-bar` | Die Zeile oben mit Name, Organisation, Konto und Darstellung |
| `.app-name` | Bildmarke und Name der App, ein Link zur Übersicht |
| `.app-tenant` | Name der Organisation und „Wechseln“ |
| `.app-tenant-label` | Das Wort „Organisation“. In der Zeile oben lesen es nur Screenreader vor. Steht die Organisation in der Spalte, ist es über dem Namen zu sehen, auch in einem schmalen Fenster. |
| `.app-account` | Liste mit dem eigenen Namen und „Abmelden“ |
| `.app-areas` | Die Navigation mit den Bereichen |
| `.app-area-name` | Der Name eines Bereichs mit seiner Zahl, hinter dem Symbol |
| `.app-column-button` | Der Button über den Bereichen, der ihre Namen aus- und wieder einblendet |
| `.app-column-to-symbols`, `.app-column-to-names` | Seine beiden Beschriftungen |
| `data-dbf-app-column` | Am Element `html`: `names` zeigt die Namen, `symbols` nur die Symbole. Das Skript setzt das Attribut. |
| `.app-menu-end` | Konto und Darstellung am Ende von „Menü“ |
| `.app-content` | Der Inhalt, höchstens 72&#8239;rem breit |
| `.app-footer` | Die Zeile am Ende |

`.app-name`, `.app-tenant` und `.app-account` gelten auch im Header einer kleinen App. Eine andere Variante kommt als Klasse zu `app-frame` dazu, zum Beispiel `app-frame app-frame-emphasis`.

### Kopf und Bereiche {#html-kopf}

Konto und Darstellung stehen zweimal im HTML, in der Zeile oben und am Ende von „Menü“. Zu sehen und zu hören sind sie immer nur an einer der beiden Stellen.

<!-- sample: app-header -->

```html
<header class="app-header">
  <div class="app-bar">
    <a class="app-name" href="/pruefbuch/buecherei">
      <img
        class="in-light-mode"
        src="/brand/logo/logo_light.svg"
        alt=""
        width="40"
        height="40">
      <img
        class="in-dark-mode"
        src="/brand/logo/logo_dark.svg"
        alt=""
        width="40"
        height="40"
        loading="lazy">
      Prüfbuch
    </a>
    <p class="app-tenant">
      <span class="app-tenant-label">Organisation<span
          class="visually-hidden">:</span></span>
      <strong>Bücherei Musterstadt</strong>
      <a href="/pruefbuch/organisationen"><span
          class="visually-hidden">Organisation </span>Wechseln</a>
    </p>
    <nav class="navigation" aria-label="Konto">
      <ul class="navigation-list app-account">
        <li>
          <a href="/pruefbuch/konto">Kim Beispiel<span
              class="visually-hidden">, mein Konto</span></a>
        </li>
        <li>
          <form action="/pruefbuch/abmelden" method="post">
            <button class="button-quiet">Abmelden</button>
          </form>
        </li>
      </ul>
    </nav>
    <div class="appearance">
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

  <nav class="navigation app-areas" aria-label="Bereiche">
    <button class="app-column-button" type="button">
      <span class="app-column-to-symbols">
        <span
          class="icon icon-column-narrow"
          aria-hidden="true"></span>
        Nur Symbole zeigen
      </span>
      <span class="app-column-to-names">
        <span
          class="icon icon-column-wide"
          aria-hidden="true"></span>
        <span class="visually-hidden">Namen zeigen</span>
      </span>
    </button>
    <details class="navigation-menu">
      <summary class="navigation-menu-title">Menü</summary>
      <ul class="navigation-list">
        <li>
          <a href="/pruefbuch/buecherei">
            <span
              class="icon icon-overview"
              aria-hidden="true"></span>
            <span class="app-area-name">Übersicht</span>
          </a>
        </li>
        <li>
          <a
            href="/pruefbuch/buecherei/pruefungen"
            aria-current="page">
            <span
              class="icon icon-inspection"
              aria-hidden="true"></span>
            <span class="app-area-name">Prüfungen</span>
          </a>
        </li>
        <li>
          <a href="/pruefbuch/buecherei/maengel">
            <span
              class="icon icon-defect"
              aria-hidden="true"></span>
            <span class="app-area-name">Mängel<span
                class="badge-separator">, </span><span
                class="badge-count">12<span
                  class="visually-hidden">&nbsp;offen</span></span></span>
          </a>
        </li>
        <li>
          <a href="/pruefbuch/buecherei/berichte">
            <span
              class="icon icon-report"
              aria-hidden="true"></span>
            <span class="app-area-name">Berichte</span>
          </a>
        </li>
        <li>
          <a href="/pruefbuch/buecherei/vorlagen">
            <span
              class="icon icon-template"
              aria-hidden="true"></span>
            <span class="app-area-name">Vorlagen</span>
          </a>
        </li>
        <li>
          <a href="/pruefbuch/buecherei/einstellungen">
            <span
              class="icon icon-settings"
              aria-hidden="true"></span>
            <span class="app-area-name">Einstellungen</span>
          </a>
        </li>
      </ul>
      <div class="app-menu-end">
        <ul class="navigation-list app-account">
          <li>
            <a href="/pruefbuch/konto">Kim Beispiel<span
                class="visually-hidden">, mein Konto</span></a>
          </li>
          <li>
            <form action="/pruefbuch/abmelden" method="post">
              <button class="button-quiet">Abmelden</button>
            </form>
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
              <span class="visually-hidden">Wie dein Gerät</span>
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
            <input class="toggle-button-control" type="checkbox">
            Mehr Kontrast
          </label>
        </div>
      </div>
    </details>
  </nav>
</header>
```

- Der Button `app-column-button` enthält beide Beschriftungen. Zu sehen und zu hören ist immer nur eine.
- In `app-area-name` stehen der Name und die Zahl dahinter. Das CSS blendet beides aus, solange die Spalte nur Symbole zeigt.
- Soll die Organisation oben in der Spalte stehen, kommt der Absatz `app-tenant` als Erstes in die Navigation `app-areas`, und der Button fehlt.
- Auf Seiten ohne Organisation fehlen `app-tenant`, der Button und die Liste der Bereiche. „Menü“ bleibt für Konto und Darstellung, und die Navigation heißt dann „Konto“.
- Steht alles in einer Spalte, fehlt der Button `app-column-button`. Konto und Darstellung stehen dann nur am Ende von „Menü“. Dort bekommt „Mehr Kontrast“ sein Symbol vor die Wörter, und die Wörter stehen in einem `<span>`. In einem breiten Fenster ist nur das Symbol zu sehen, direkt neben dem Umschalter.
- Die Bildmarke steht in beiden Fassungen im HTML. Auf dem dunkelblauen Kopf erscheint am Bildschirm von selbst die für dunkle Flächen.

### Kopf einer kleinen App {#html-kleine-app}

Um den Kopf herum steht dieselbe Seite: `app-frame` mit dem Inhalt in `app-content` und der Zeile am Ende.

<!-- sample: app-small-header -->

```html
<header class="header">
  <div class="header-content">
    <div class="header-strip">
      <p class="app-tenant">
        <span class="app-tenant-label">Organisation<span
            class="visually-hidden">:</span></span>
        <strong>Bücherei Musterstadt</strong>
      </p>
      <nav
        class="navigation header-also-in-menu"
        aria-label="Konto">
        <ul class="navigation-list app-account">
          <li>
            <a href="/leihregal/konto">Kim Beispiel<span
                class="visually-hidden">, mein Konto</span></a>
          </li>
          <li>
            <form action="/leihregal/abmelden" method="post">
              <button class="button-quiet">Abmelden</button>
            </form>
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
      <a class="app-name" href="/leihregal">
        <img
          class="in-light-mode"
          src="/brand/logo/logo_light.svg"
          alt=""
          width="40"
          height="40">
        <img
          class="in-dark-mode"
          src="/brand/logo/logo_dark.svg"
          alt=""
          width="40"
          height="40"
          loading="lazy">
        Leihregal
      </a>
      <nav class="navigation header-areas" aria-label="Bereiche">
        <details class="navigation-menu">
          <summary class="navigation-menu-title">Menü</summary>
          <ul class="navigation-list">
            <li>
              <a href="/leihregal" aria-current="page">Ausleihen</a>
            </li>
            <li><a href="/leihregal/geraete">Geräte</a></li>
            <li><a href="/leihregal/ausweise">Ausweise</a></li>
            <li><a href="/leihregal/berichte">Berichte</a></li>
            <li>
              <a href="/leihregal/einstellungen">Einstellungen</a>
            </li>
          </ul>
          <div class="header-menu-end">
            <ul class="navigation-list app-account">
              <li>
                <a href="/leihregal/konto">Kim Beispiel<span
                    class="visually-hidden">, mein Konto</span></a>
              </li>
              <li>
                <form action="/leihregal/abmelden" method="post">
                  <button class="button-quiet">Abmelden</button>
                </form>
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

### Name einer Testumgebung {#html-testumgebung}

Name und Badge stehen zusammen in einem `span`, damit das Badge direkt auf den Namen folgt.

<!-- sample: app-test-name -->

```html
<a class="app-name" href="/pruefbuch/buecherei">
  <img
    class="in-light-mode"
    src="/brand/logo/logo_light.svg"
    alt=""
    width="40"
    height="40">
  <img
    class="in-dark-mode"
    src="/brand/logo/logo_dark.svg"
    alt=""
    width="40"
    height="40"
    loading="lazy">
  <span>Prüfbuch<span class="badge-separator">, </span><span
      class="badge badge-emphasis">Test<span
        class="word-joint"></span>umgebung</span></span>
</a>
```

### Die Zeile am Ende {#html-ende}

Diese vier Links gibt es auf jeder Seite, auch vor dem Anmelden. Danach steht der Name des Vereins, denn im Kopf steht nur seine Bildmarke.

<!-- sample: app-footer -->

```html
<footer class="app-footer">
  <nav
    class="navigation navigation-row navigation-secondary"
    aria-label="Über diese App">
    <ul class="navigation-list">
      <li><a href="/pruefbuch/hilfe">Hilfe</a></li>
      <li>
        <a
          href="/pruefbuch/barrierefreiheit">Barrierefreiheit</a>
      </li>
      <li><a href="/pruefbuch/impressum">Impressum</a></li>
      <li><a href="/pruefbuch/datenschutz">Datenschutz</a></li>
    </ul>
  </nav>
  <p>Digitale Barrierefreiheit e.V.</p>
</footer>
```

### Skript für die Spalte {#skript-fur-die-spalte}

Dieses Skript gehört zum Button „Nur Symbole zeigen“. Es steht ohne `defer` und ohne `type="module"` im `<head>`, damit die Spalte von Anfang an so breit ist, wie jemand sie zuletzt wollte. Ohne das Skript ist der Button nicht zu sehen. Solange die Namen ausgeblendet sind, zeigt sie das [Skript des Tooltips](/komponenten/tooltip#skript-fur-websites-ohne-vue) neben den Symbolen.

```js
// Zeigt in der Spalte die Namen der Bereiche oder nur ihre
// Symbole, so wie jemand es zuletzt wollte.
const columnKey = 'dbf-app-column'
const columnState = document.documentElement.dataset
let columnChangedAt = -Infinity

function showColumn() {
  try {
    columnState.dbfAppColumn =
      localStorage.getItem(columnKey) ?? 'names'
  } catch {
    columnState.dbfAppColumn ??= 'names'
  }
}

function changeColumn() {
  const isNarrow = columnState.dbfAppColumn === 'symbols'
  columnState.dbfAppColumn = isNarrow ? 'names' : 'symbols'
  try {
    localStorage.setItem(columnKey, columnState.dbfAppColumn)
  } catch {
    // Dann gilt die Wahl, bis jemand die Seite verlässt.
  }
}

// Wird der Inhalt breiter oder schmaler, bricht sein Text neu
// um. Was oben im Fenster beginnt, bleibt dabei an seinem
// Platz. Browser gleichen das auch selbst aus, aber nicht
// jeder jedes Mal.
function keepPlace(change) {
  const topOf = (element) =>
    element?.getBoundingClientRect().top ?? 0
  const first = [
    ...document.querySelectorAll('.app-content *'),
  ].find((element) => topOf(element) > 0)
  const top = topOf(first)
  change()
  // Safari scrollt nur um ganze Pixel und rundet immer ab:
  // Der Text käme sonst mit jedem Klick etwas tiefer
  const moved = Math.round(topOf(first) - top)
  scrollBy({ top: moved, behavior: 'instant' })
}

document.addEventListener(
  'click',
  (event) => {
    const button = event.target.closest?.('.app-column-button')
    const isSoon = event.timeStamp < columnChangedAt + 500
    // Ein Doppelklick zählt einmal. Sonst träfe sein zweiter
    // Klick, was gerade unter den Zeiger gerückt ist. Mit der
    // Tastatur gibt es keinen Zeiger: Wer damit gleich etwas
    // anderes wählt, bekommt es.
    if (isSoon && (button || event.pointerType !== '')) {
      event.preventDefault()
      event.stopPropagation()
    } else if (button) {
      columnChangedAt = event.timeStamp
      keepPlace(changeColumn)
    }
  },
  true,
)

// Auch eine Eingabetaste, die jemand hält, zählt einmal.
document.addEventListener('keydown', (event) => {
  const { key, repeat, target } = event
  if (!repeat || key !== 'Enter') return
  if (target.closest?.('.app-column-button'))
    event.preventDefault()
})

// Beim Laden und nach „Zurück“
showColumn()
addEventListener('pageshow', showColumn)
```

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfAppFrame` und `DbfAppArea`

```vue-html
<DbfAppFrame
  name="Prüfbuch"
  to="/buecherei"
  :logo="{ light: '/logo.svg', dark: '/logo-dunkel.svg' }"
  :tenant="{
    name: 'Bücherei Musterstadt',
    changeTo: '/organisationen',
  }"
  :account="{
    name: 'Kim Beispiel',
    to: '/konto',
    signOutAction: '/abmelden',
  }">
  <template #areas>
    <DbfAppArea to="/buecherei" icon="overview">
      Übersicht
    </DbfAppArea>
    <DbfAppArea to="/buecherei/maengel" icon="defect">
      Mängel<DbfBadgeCount :count="12" hidden-text="offen" />
    </DbfAppArea>
    …
  </template>

  <div class="app-head">
    <h1>Mängel</h1>
  </div>
  …

  <template #footer>
    <DbfNavigationLink to="/hilfe">Hilfe</DbfNavigationLink>
    …
  </template>
</DbfAppFrame>
```

```ts
// DbfAppFrame
const {
  name,
  to,
  logo,
  variant = 'plain',
  tenant,
  tenantInColumn = false,
  account,
  testEnvironment = false,
  owner = 'Digitale Barrierefreiheit e.V.',
} = defineProps<{
  name: string
  to: string
  logo: { light: string; dark: string }
  variant?:
    | 'plain'
    | 'emphasis'
    | 'emphasis-plain-column'
    | 'one-column'
    | 'small'
  tenant?: { name: string; label?: string; changeTo?: string }
  tenantInColumn?: boolean
  account?: { name: string; to: string; signOutAction: string }
  testEnvironment?: boolean
  owner?: string
}>()

defineEmits<{
  signOut: [event: SubmitEvent]
}>()

defineSlots<{
  areas?(): unknown
  breadcrumbs?(): unknown
  default(): unknown
  footer(): unknown
}>()

// DbfAppArea
const { to, icon, current } = defineProps<{
  to: string
  icon: string
  current?: 'page' | 'area' | 'none'
}>()

defineSlots<{ default(): unknown }>()
```

`DbfAppFrame`:

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `name` | Prop | `string` | – | Pflicht. Der Name der App |
| `to` | Prop | `string` | – | Pflicht. Die Übersicht, zu der der Name führt |
| `logo` | Prop | `{ light: string; dark: string }` | – | Pflicht. Die Adressen der beiden Fassungen der Bildmarke |
| `variant` | Prop | `'plain' \| 'emphasis' \| 'emphasis-plain-column' \| 'one-column' \| 'small'` | `'plain'` | Die [Varianten](#varianten) in der Reihenfolge von oben, `'small'` ist die [kleine App](#kleine-app). |
| `tenant` | Prop | `{ name: string; label?: string; changeTo?: string }` | – | Die Organisation und die Seite, auf der man sie wechselt. Ohne `changeTo` fehlt „Wechseln“. Sagen die Menschen ein anderes Wort als „Organisation“, etwa „Projekt“, steht es in `label`. |
| `tenantInColumn` | Prop | `boolean` | `false` | Stellt die Organisation [oben in die Spalte](#organisation-in-der-spalte), wenn es eine Spalte gibt |
| `account` | Prop | `{ name: string; to: string; signOutAction: string }` | – | Name der Person, Seite „Mein Konto“ und die Adresse, an die „Abmelden“ sein Formular schickt. Fehlt vor dem Anmelden. |
| `testEnvironment` | Prop | `boolean` | `false` | Zeigt das Badge „Testumgebung“ hinter dem Namen der App |
| `owner` | Prop | `string` | Name des Vereins | Der Name am Ende jeder Seite |
| `signOut` | Event | `[event: SubmitEvent]` | – | Jemand will sich abmelden. Macht deine App das selbst, hält sie das Formular mit `@sign-out.prevent` auf. |
| `areas` | Slot | – | – | Die Bereiche, jeder ein `DbfAppArea`, auf Wunsch in [Gruppen](/komponenten/navigation#schnittstelle-vue-und-nuxt). Fehlt auf Seiten ohne Organisation. |
| `breadcrumbs` | Slot | – | – | [`DbfBreadcrumbs`](/komponenten/breadcrumbs#schnittstelle-vue-und-nuxt) auf tieferen Seiten |
| `default` | Slot | – | – | Pflicht. Der Inhalt |
| `footer` | Slot | – | – | Pflicht. Die Links am Ende, jeder ein [`DbfNavigationLink`](/komponenten/navigation#schnittstelle-vue-und-nuxt) |

`DbfAppArea`:

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `to` | Prop | `string` | – | Pflicht. Die erste Seite des Bereichs |
| `icon` | Prop | `string` | – | Pflicht. Der Name des Symbols, für jeden Bereich ein anderes. In einer kleinen App ist es nicht zu sehen. |
| `current` | Prop | `'page' \| 'area' \| 'none'` | – | Warum der Bereich markiert ist. Ohne den Prop findet er es selbst heraus. |
| `default` | Slot | – | – | Pflicht. Der Name, auf Wunsch mit einer [`DbfBadgeCount`](/komponenten/badge#schnittstelle-vue-und-nuxt) dahinter |

- `DbfAppFrame` enthält schon den Sprunglink, das `<main id="inhalt">`, „Menü“, Umschalter, „Mehr Kontrast“ und „Nur Symbole zeigen“. Den Button über den Bereichen zeigt sie nur, wo es ihn [geben darf](#nur-symbole).
- Kein Skript von dieser Seite ist nötig. Was vor dem ersten Bild laufen muss, bindet das Nuxt-Modul als eigene Datei ein (siehe [Nur eigene Dateien](/layouts/website#nur-eigene-dateien)).
- Der Bereich, der zur selben Seite führt wie der Name der App, ist nur auf dieser Seite markiert. Sonst wäre „Übersicht“ es überall, denn ihre Adresse ist der Anfang aller anderen.
- Beim Entwickeln warnt `DbfAppFrame`, wenn im Slot `footer` kein Link steht, wenn einem Bereich in der Spalte das Symbol fehlt und wenn eine kleine App mehr als fünf Bereiche hat.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-layout-app-column`, `--dbf-layout-app-column-symbols` | Breite der Spalte mit Namen, 16&#8239;rem, und nur mit Symbolen, 4,5&#8239;rem |
| `--dbf-layout-app-content` | Größte Breite des Inhalts, 72&#8239;rem |
| `--dbf-container-high` | Höhe, ab der die Spalte stehen bleibt, 40&#8239;rem |
| `--dbf-color-role-surface-calm` | Fläche der getönten Spalte |
| `--dbf-color-role-surface-emphasis` | Fläche des dunkelblauen Kopfes |
| `--dbf-color-role-border` | Linien unter dem Kopf, neben einer schlichten Spalte und über der Zeile am Ende |
| `--dbf-color-role-accent` | Punkt neben einem Symbol, hinter dem etwas wartet |
| `--dbf-target-web`, `--dbf-target-web-floor`, `--dbf-target-gap-floor` | Mindestgröße und Abstand der Trefferflächen |
| `icon-column-narrow`, `icon-column-wide` | Symbole des Buttons über den Bereichen |

## Verwandte Komponenten

- [Navigation](/komponenten/navigation) – die Links zu den Bereichen, „Menü“ und der Sprunglink
- [Breadcrumbs](/komponenten/breadcrumbs){lang=en} – über dem Titel auf tieferen Seiten
- [Badge](/komponenten/badge){lang=en} – die Zahl hinter einem Bereich
- [Header](/komponenten/header){lang=en} – der Kopf einer Website, auch mit Umschalter und „Mehr Kontrast“
- [App im Browser](/layouts/app-im-browser) – was sonst zu einer App gehört: Organisation, Konto, Suche und Meldungen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Farrell (2015): [Utility Navigation: What It Is and How to Design It](https://www.nngroup.com/articles/utility-navigation/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Wiedenbeck (1999): [The use of icons and labels in an end user application program: an empirical study of learning and retention](https://doi.org/10.1080/014492999119129){lang=en}. <span lang="en">Behaviour & Information Technology</span> 18(2), 68–82.
