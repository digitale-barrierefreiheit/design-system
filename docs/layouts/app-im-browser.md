---
title: App im Browser
description: Der Rahmen für Programme, mit denen Menschen im Browser arbeiten – Bereiche, Organisation, Konto, Suche, Meldungen und das HTML dazu.
outline: [2, 3]
---

# App im Browser

<p class="lead">Eine App im Browser ist ein Werkzeug, mit dem Menschen oft und lange arbeiten. Der Rahmen der App zeigt ihnen immer, wo sie gerade sind und für wen sie arbeiten.</p>

Die Regeln auf dieser Seite können sich noch ändern. Die Apps „Prüfbuch“ und „Leihregal“ und ihre Organisationen sind erfunden.

Im Browser kannst du alles ausprobieren: [Muster einer App](/muster/pruefbuch/buecherei/pruefungen).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/app_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app_light.webp" alt="Oben Name, Organisation und Konto, darunter die Bereiche neben einer Liste" width="1600" height="1000" loading="lazy"></picture><picture><source srcset="/layouts/app-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-phone_light.webp" alt="Name, „Menü“ und Organisation, darunter Titel, Button, Suche und Liste" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Eine Liste in einem breiten Fenster und auf einem Smartphone.</figcaption></figure>

## Wann verwenden {#wann}

Der Rahmen mit einer Spalte lohnt sich ab etwa sechs Bereichen oder wenn jemand für mehrere Organisationen arbeitet.

Für eine kleinere App reicht der [Header](/komponenten/header) einer Website (siehe [Kleine App](#kleine-app)). In einem Versuch mit 56&nbsp;Personen kamen Menschen mit einer Zeile oben nicht schlechter zurecht als mit einer Spalte an der Seite (Murano und Lomas 2015).

Für alle Komponenten gelten hier dieselben Regeln wie auf Websites. Was Menschen auf ihrem Gerät installieren, beschreibt [App auf dem Smartphone](/layouts/app-auf-dem-smartphone).

## Aufbau {#aufbau}

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/app_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app_light.webp" alt="Die Liste mit Zahlen am Rand, die zu den Teilen in der Liste darunter gehören" width="1600" height="1000" loading="lazy"></picture><span class="picture-number" style="--at: 3%" aria-hidden="true">1</span><span class="picture-number picture-number-end" style="--at: 3%" aria-hidden="true">2</span><span class="picture-number" style="--at: 32%" aria-hidden="true">3</span><span class="picture-number picture-number-end" style="--at: 19%" aria-hidden="true">4</span><span class="picture-number picture-number-end" style="--at: 60%" aria-hidden="true">5</span><span class="picture-number picture-number-end" style="--at: 95%" aria-hidden="true">6</span></div></div><figcaption class="example-caption">Die Teile einer App. Die Liste darunter erklärt die Zahlen.</figcaption></figure>

1. Name und Organisation sagen, womit jemand arbeitet und für wen.
2. In derselben Zeile stehen das eigene Konto, „Abmelden“ und die Darstellung. So heißen auf dieser Seite der [Umschalter für den hellen und dunklen Modus](/komponenten/header#umschalter-fur-den-hellen-und-dunklen-modus) und der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast) zusammen.
3. Die Bereiche führen durch die App. Vor jedem Namen steht ein Symbol, und der Button über den Bereichen blendet die Namen aus.
4. Der Titel sagt, was hier steht. Der Button in seiner Zeile ist für das, was man hier am häufigsten tut.
5. Darunter steht der Inhalt.
6. Die Zeile am Ende führt zu Hilfe, Barrierefreiheit, Impressum und Datenschutz und nennt den Verein.

Arbeiten Menschen lange an einem Text und brauchen dafür viele Buttons, stehen diese in einem [Ribbon](/komponenten/ribbon). Es gehört direkt über den Text, nicht in den Kopf der App, denn der ist auf jeder Seite gleich.

Auf tieferen Seiten stehen [Breadcrumbs](/komponenten/breadcrumbs) über dem Titel, nur nicht in einem [Formular in Schritten](/layouts/formular-in-schritten). Überschriften sind eine Stufe kleiner als auf einer Website, damit mehr vom Inhalt ins Fenster passt.

## Vier Varianten {#varianten}

Nimm in einer App nur eine Variante, im Zweifel die erste.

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

## Kleine App {#kleine-app}

Mit höchstens fünf Bereichen passt alles in eine Zeile, und der Inhalt hat die ganze Breite für sich. Den Kopf bildet dann der [Header](/komponenten/header) einer Website: [Muster einer kleinen App](/muster/leihregal).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/app-small_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-small_light.webp" alt="Oben Organisation und Konto, darunter der Name der App und fünf Bereiche" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/app-small-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-small-phone_light.webp" alt="Organisation, Name und „Menü“ über Titel, Button, Suche und Liste" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Eine App mit fünf Bereichen in einem breiten Fenster und auf einem Smartphone.</figcaption></figure>

- Im Streifen oben stehen die Organisation, das Konto und die Darstellung.
- Darunter stehen Bildmarke und Name der App an der Stelle des Logos, daneben die Namen der Bereiche, ohne Symbole.
- In Fenstern unter 64&#8239;rem Breite stehen Bereiche, Konto und Darstellung unter „Menü“, auch wenn es nur drei oder vier Bereiche sind. Sonst nähme der Kopf auf einem Smartphone mehr als ein Drittel des Fensters ein.
- Wächst die App über fünf Bereiche hinaus, bekommt sie den Rahmen mit der Spalte. Die Bereiche behalten ihre Namen und ihre Reihenfolge, und vor jedem steht dann ein Symbol.

## Bereiche {#bereiche}

- Nenne jeden Bereich so, wie ihn die Menschen nennen, die damit arbeiten: „Mängel“, nicht „Befund&shy;verwaltung“.
- In der Spalte steht vor jedem Namen ein Symbol, für jeden Bereich ein anderes (siehe [Symbole für Bereiche](/marke/symbole#bereiche-einer-app)). Fehlt eines, kommt es zuerst in die Liste unserer Symbole (siehe [Ein neues Symbol aufnehmen](/marke/symbole#ein-neues-symbol-aufnehmen)).
- Eine Zahl steht nur dort, wo etwas zu tun ist (siehe [Zahl in einem Badge](/komponenten/badge#zahl)).
- Passen nicht alle Einträge in die Spalte, ordnest du sie in [Gruppen zum Aufklappen](/komponenten/navigation#gruppen-zum-aufklappen).
- Die Spalte bleibt stehen, wenn man den Inhalt scrollt, aber nur in Fenstern ab 40&#8239;rem Höhe. In niedrigeren scrollt sie mit. Sonst müsste man auch in der Spalte scrollen, um die letzten Einträge zu sehen.
- Ist die Spalte höher als das Fenster, braucht sie ein Skript (siehe [Spalte, die stehen bleibt](/komponenten/navigation#spalte-die-stehen-bleibt)). Ohne es hält die Tabulatortaste in Firefox auch an der Spalte selbst, und der Fokusrahmen mancher Einträge ist angeschnitten.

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

## Organisation {#organisation}

Viele Apps trennen ihre Daten, zum Beispiel nach Organisationen, Projekten oder Kund:innen. Hier sagen wir „Organisation“. In deiner App steht dort das Wort, das die Menschen kennen.

Wer für mehrere Organisationen arbeitet, verwechselt sie leicht. Forscher:innen fragten in vier Krankenhäusern nach, warum Verordnungen bei der falschen Person gelandet waren. Vier von fünf der 170&nbsp;Verwechs&shy;lungen kamen von einer Unterbrechung (Adelman und andere 2013).

Eine eigene Farbe für jede Organisation reicht dagegen nicht. In zwei Versuchen färbte sich sogar der ganze Bildschirm, und trotzdem irrten sich Menschen weiter (Sellen, Kurtenbach und Buxton 1992). Deshalb steht der Name in Worten da:

- im Kopf jeder Seite, gleich nach dem Namen der App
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

### Organisation oben in der Spalte {#organisation-in-der-spalte}

Als Variante steht die Organisation über den Bereichen. Dort bleibt ihr Name im Blick, wenn man scrollt. Nimm sie, wenn eine Verwechslung viel Schaden anrichtet oder wenn Namen sehr lang sind. Dafür beginnen die Bereiche weiter unten, und ihre Namen lassen sich nicht ausblenden: [Muster einer App mit der Organisation in der Spalte](/muster/pruefbuch-mit-organisation-in-der-spalte).

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/app-tenant-in-column_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/app-tenant-in-column_light.webp" alt="Über den Bereichen stehen das Wort „Organisation“, ihr Name und „Wechseln“" width="1600" height="1000" loading="lazy"></picture></div><figcaption class="example-caption">Die Organisation steht als Erstes in der Spalte statt hinter dem Namen der App.</figcaption></figure>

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

- In Fenstern unter 64&#8239;rem Breite stehen die Bereiche im [Menü](/komponenten/navigation#unter-menu), immer mit ihren Namen. An seinem Ende folgen Konto, „Abmelden“ und die Darstellung.
- Unter 20&#8239;rem fehlen die Symbole, denn dort brauchen die Wörter den Platz.
- Der Name der Organisation bleibt zu sehen. Er steht in der Zeile unter dem Namen der App.
- Gib deiner App einen kurzen Namen. Ein Wort mit etwa zehn Buchstaben passt auf jedem Smartphone neben „Menü“.
- Auf Papier stehen der Name der App, die Organisation, der Inhalt und am Ende der Name des Vereins.

## HTML {#html}

Alles liegt im Paket `@digitale-barrierefreiheit/css`. Dazu brauchst du die [Skripte jeder Seite](/layouts/website#skripte) und das Skript für die [Spalte, die stehen bleibt](/komponenten/navigation#spalte-die-stehen-bleibt).

### Eine ganze Seite {#html-einer-seite}

Eine andere Variante kommt als Klasse zu `app-frame` dazu, zum Beispiel `app-frame app-frame-emphasis`. Auf Seiten der obersten Ebene fehlen die Breadcrumbs. `/colors.js` zeigt die [Farben, die jemand gewählt hat](/layouts/website#html-einer-seite). In `/column.js` steht das [Skript für die Spalte](#skript-fur-die-spalte).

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

## Klassen {#klassen}

Diese Klassen gibt es nur für Apps im Browser:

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
| `.app-tenant-label` | Das Wort „Organisation“. In der Zeile oben hören es nur Screenreader, in der Spalte steht es über dem Namen. |
| `.app-account` | Liste mit dem eigenen Namen und „Abmelden“ |
| `.app-areas` | Die Navigation mit den Bereichen |
| `.app-area-name` | Der Name eines Bereichs mit seiner Zahl, hinter dem Symbol |
| `.app-column-button` | Der Button über den Bereichen, der ihre Namen aus- und wieder einblendet |
| `.app-column-to-symbols`, `.app-column-to-names` | Seine beiden Beschriftungen |
| `data-dbf-app-column` | Am Element `html`: `names` zeigt die Namen, `symbols` nur die Symbole. Das Skript setzt das Attribut. |
| `.app-menu-end` | Konto und Darstellung am Ende von „Menü“ |
| `.app-content` | Der Inhalt, höchstens 72&#8239;rem breit |
| `.app-head` | Titel der Seite und eine Aktion daneben |
| `.app-count` | Anzahl der Einträge über einer Liste |
| `.app-footer` | Die Zeile am Ende |

`.app-name`, `.app-tenant` und `.app-account` gelten auch im Header einer kleinen App.

## Quellen

- Adelman und andere (2013): [Understanding and preventing wrong-patient electronic orders: a randomized controlled trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638184/){lang=en}.
- Farrell (2015): [Utility Navigation: What It Is and How to Design It](https://www.nngroup.com/articles/utility-navigation/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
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
- Wiedenbeck (1999): [The use of icons and labels in an end user application program: an empirical study of learning and retention](https://doi.org/10.1080/014492999119129){lang=en}. <span lang="en">Behaviour & Information Technology</span> 18(2), 68–82.
