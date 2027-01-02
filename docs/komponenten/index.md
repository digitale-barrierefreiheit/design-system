---
title: Komponenten
description: Wie die Bedienelemente des Vereins aussehen und sich verhalten – im Web, auf Android und auf iOS.
outline: [2, 3]
---

# Komponenten

<p class="lead">Komponenten sind die Bedienelemente unserer Websites und Apps: Buttons, Eingabefelder, Hinweise, Dialoge. Jede Seite in diesem Kapitel beschreibt, wie eine Komponente aussieht, wie sie sich verhält und wie sie in jeder Technik heißt.</p>

## Liste der Komponenten {#alle-komponenten}

Die Namen der Komponenten sind englisch, wie in vielen anderen Design-Systemen, in unseren CSS-Klassen und in den Apps. So heißt eine Komponente überall gleich, und du findest sie leichter. Was sie ist, erklärt jede Seite im ersten Satz auf Deutsch.

Mit „Apps“ meinen diese Seiten Apps für Android und iOS. In einer [App im Browser](/layouts/app-im-browser) gelten für jede Komponente dieselben Regeln wie auf Websites.

Der [Status](#status) sagt dir, wie verlässlich die Seite einer Komponente ist.

### Anzeige&shy;komponenten

| Komponente | Status | Zweck |
| --- | --- | --- |
| [Card](/komponenten/card){lang=en} | Entwurf | Eine Fläche mit Titel und kurzem Text, wie eine Karteikarte. Steht mit weiteren Cards in einer Liste von zwei bis sechs. Zeigt einen Inhalt direkt auf der Seite oder führt mit ihrer ganzen Fläche zu einer anderen Seite. |
| [Collection](/komponenten/collection){lang=en} | Entwurf | Eine Liste von Einträgen einer Art, etwa von Beiträgen, Terminen oder Projekten. Jeder Titel führt zu einer eigenen Seite. |
| [Description List](/komponenten/description-list){lang=en} | Entwurf | Eine Liste aus Namen und Werten, etwa Ort, Kosten und Anmeldeschluss eines Termins. |
| [Notice](/komponenten/notice){lang=en} | Entwurf | Meldet einen Fehler, eine Warnung, einen Hinweis, einen Erfolg oder etwas Wichtiges – immer mit Farbe, Symbol und Wort. |
| [Error Summary](/komponenten/error-summary){lang=en} | Entwurf | Nennt oben im Formular alle Fehler und verlinkt auf ihre Felder. |
| [Progress](/komponenten/progress){lang=en} | Entwurf | Zeigt, dass etwas noch läuft oder wie weit es ist, etwa beim Hochladen einer Datei. |
| [Step Indicator](/komponenten/step-indicator){lang=en} | Entwurf | Zeigt, welche Schritte eines Formulars fertig sind, welcher offen ist und wie viele noch folgen. |
| [Badge](/komponenten/badge){lang=en} | Entwurf | Ein kleines Etikett hinter einem Namen, mit einem Wort oder einer Zahl, etwa „Ausgebucht“ hinter einem Termin. |
| [Disclosure](/komponenten/disclosure){lang=en} | Entwurf | Zeigt Zusatzinformationen auf Wunsch, in einem Bereich zum Ausklappen. |
| [Accordion](/komponenten/accordion){lang=en} | Entwurf | Mehrere Bereiche zum Ausklappen, untereinander. Nur einer ist offen (Standard), auf Wunsch auch mehrere. |
| [Tabs](/komponenten/tabs) | Entwurf | Lassen dich zwischen Abschnitten einer Seite wechseln, wie zwischen den Blättern eines Registers. |
| [Carousel](/komponenten/carousel){lang=en} | Entwurf | Zeigt mehrere Inhalte nacheinander an derselben Stelle. |
| [Dialog](/komponenten/dialog) | Entwurf | Öffnet sich im Vordergrund und stellt eine Frage, etwa ob du etwas wirklich löschen willst. |
| [Tooltip](/komponenten/tooltip) | Entwurf | Zeigt den Namen eines Symbols ohne Wort als kleines Schild, wenn der Mauszeiger auf dem Symbol ruht oder der Fokus dort liegt. |
| [Callout](/komponenten/callout){lang=en} | Entwurf | Zeigt mit einer Sprechblase auf eine Stelle der Seite und erklärt sie, etwa eine neue Funktion. |
| [Popover](/komponenten/popover){lang=en} | Entwurf | Öffnet per Klick eine kleine Fläche neben einem Element, etwa mit einer Erklärung oder mit Einstellungen. Der Rest der Seite bleibt bedienbar. |

{.component-table}

### Aktions&shy;komponenten

| Komponente | Status | Zweck |
| --- | --- | --- |
| [Link](/komponenten/link) | Entwurf | Führt zu einer anderen Seite, zu einer Stelle auf derselben Seite, zu einer Datei, zu einer anderen Website oder in einen geschützten Bereich. |
| [Navigation](/komponenten/navigation) | Entwurf | Führt durch die Bereiche einer Website oder App. Immer eine gegliederte Liste (`<nav>` mit `<ul>`), ohne Untermenüs, die sich beim Darüberfahren oder als Ausklappmenü öffnen. |
| [Breadcrumbs](/komponenten/breadcrumbs){lang=en} | Entwurf | Zeigen den Weg von der Startseite bis zur aktuellen Seite. |
| [Pagination](/komponenten/pagination){lang=en} | Entwurf | Lässt dich Seite für Seite durch eine lange Liste blättern, etwa durch Suchergebnisse. |
| [Button](/komponenten/button) | Entwurf | Löst eine Aktion aus; als Aufruf führt er zu einer anderen Seite. |
| [Toolbar](/komponenten/toolbar) | Entwurf | Mehrere Buttons kombiniert in einer gemeinsamen Leiste. |

{.component-table}

### Eingabe&shy;komponenten

| Komponente | Status | Zweck |
| --- | --- | --- |
| [Text Field](/komponenten/text-field){lang=en} | Entwurf | Nimmt eine Zeile Text auf, mit Beschriftung, Hilfetext und Fehlermeldung. |
| [Text Area](/komponenten/text-area){lang=en} | Entwurf | Nimmt längere Texte auf, etwa eine Nachricht. |
| [Password Field](/komponenten/password-field){lang=en} | Entwurf | Nimmt ein Passwort auf und verbirgt es, bis jemand es sehen will. Zeigt beim Schreiben, was einem neuen Passwort noch fehlt. |
| [Code Field](/komponenten/code-field){lang=en} | Entwurf | Nimmt einen Code aus Ziffern auf, etwa aus einem Brief oder einer SMS, und zeigt ihn in Gruppen. |
| [Switch](/komponenten/switch){lang=en} | Entwurf | Schaltet eine Einstellung sofort ein oder aus, mit einem Knopf, der hin- und hergleitet, wie in vielen Apps. |
| [Checkbox](/komponenten/checkbox) | Entwurf | Lässt aus wenigen Möglichkeiten alle wählen, die zutreffen. Einzeln steht sie für eine freiwillige Wahl oder eine Einwilligung. |
| [Toggle Button](/komponenten/toggle-button){lang=en} | Entwurf | Schaltet direkt neben einem Inhalt etwas ein und aus, etwa die Untertitel eines Videos. Sieht aus wie ein Button und bleibt eingeschaltet, bis du ihn ausschaltest. |
| [Segmented Button](/komponenten/segmented-button){lang=en} | Entwurf | Lässt eine von zwei bis vier kurzen Möglichkeiten wählen, etwa eine Ansicht als Liste oder als Kalender. Sieht aus wie ein Button aus mehreren Teilen. |
| [Radio Button](/komponenten/radio-button){lang=en} | Entwurf | Lässt aus einer kleinen Gruppe genau eine Möglichkeit wählen. |
| [Dropdown](/komponenten/dropdown) | Entwurf | Klappt per Klick eine Liste auf, aus der du eine Möglichkeit wählst. Zeigt zugeklappt nur die gewählte. |
| [Selection List](/komponenten/selection-list){lang=en} | Entwurf | Zeigt dauerhaft eine längere Liste, aus der du eine oder mehrere Möglichkeiten wählst. |

{.component-table}

### Zusammen&shy;gesetzte Komponenten

Diese Komponenten verbinden, was die anderen einzeln tun: Sie zeigen Inhalte, nehmen Eingaben auf und lösen Aktionen aus. Eine Tabelle, die du nur liest, gehört nicht dazu. Für sie gibt es einen Baustein: [Breite Tabellen](/digital/bausteine#breite-tabellen-table-scroll).

| Komponente | Status | Zweck |
| --- | --- | --- |
| [Header](/komponenten/header){lang=en} | Entwurf | Der Kopf jeder Seite einer Website: mit Logo, Navigation, Suche, dem Umschalter für den hellen und dunklen Modus und einem Button für mehr Kontrast. |
| [Footer](/komponenten/footer){lang=en} | Entwurf | Der Fuß jeder Seite einer Website: mit Kontakt, Impressum, Datenschutz und der Erklärung zur Barrierefreiheit. |
| [App Frame](/komponenten/app-frame){lang=en} | Entwurf | Der Rahmen um jede Seite einer App im Browser: mit Name, Organisation und Konto, einer Spalte mit den Bereichen und einer Zeile am Ende. |
| [Ribbon](/komponenten/ribbon){lang=en} | Entwurf | Leiste mit Tabs, Toolbars und weiteren Bedienelementen, wie in Textprogrammen. |
| [Rich Text Editor](/komponenten/rich-text-editor){lang=en} | Entwurf | Eingabefeld für Text, den du formatieren kannst (kurz <span lang="en">RTE</span>). |
| [Data Table](/komponenten/data-table){lang=en} | Entwurf | Zeigt viele gleich aufgebaute Einträge in Zeilen und Spalten. Du kannst sie sortieren, filtern und auswählen. |
| [Tree](/komponenten/tree){lang=en} | Entwurf | Zeigt verschachtelte Einträge zum Auf- und Zuklappen, etwa Ordner und Dateien. |

{.component-table}

## Was hier steht – und was nicht

Diese Seiten sind Spezifikationen. Sie legen fest, wie eine Komponente aussieht, wie sie sich bedienen lässt und welche Schnittstelle sie hat. Sie enthalten keinen fertigen Code für Vue, Android oder iOS. Die Umsetzungen entstehen in eigenen Projekten und halten sich an diese Seiten. Alle Umsetzungen zusammen nennen wir „Komponentenbibliothek“. Ihr erster Teil ist für Vue und Nuxt: `@digitale-barrierefreiheit/vue`. Er verwendet das CSS-Paket des Design-Systems. Der Code steht auf GitHub: [Bibliothek „InCL Vue“ (englisch)](https://github.com/digitale-barrierefreiheit/incl-vue). Auf npm, dem Verzeichnis für Pakete, ist er noch nicht veröffentlicht. Alle Komponenten zusammen kannst du in einer erfundenen App ausprobieren: [Demo der Bibliothek für Vue](/demo/). Für Android-Apps gibt es einen weiteren Teil. Auch sein Code steht auf GitHub: [Bibliothek „InCL Android“ (englisch)](https://github.com/digitale-barrierefreiheit/incl-android). Davon ist noch keine Version erschienen. Wie du die Bibliothek später verwendest, steht auf der Seite [Android-Apps](/digital/android).

Für das Web gibt es eine Ausnahme: Die CSS-Klassen der Komponenten sind Teil des Design-Systems. Du kannst sie sofort verwenden, wie die [Bausteine für Seiten](/digital/bausteine).

Viele Beispiele auf diesen Seiten kannst du ausprobieren. Manche brauchen dafür ein Skript, etwa eine [Text Area](/komponenten/text-area) mit Zähler oder ein [Text Field](/komponenten/text-field), das erst verfügbar wird, wenn jemand eine Checkbox auswählt. Fast alle Beispiele mit Skript sind echte Komponenten aus unserer Bibliothek für Vue. Die Beispiele ohne Skript sind HTML mit unseren CSS-Klassen.

Die Codebeispiele zu Vue, Jetpack Compose und SwiftUI zeigen nur, wie eine Komponente aufgerufen wird und welche Parameter sie hat. Sie sind ein Vertrag zwischen Gestaltung und Entwicklung, keine fertige Umsetzung.

## Plattformen

Die Bedienung folgt auf jeder Plattform den Gewohnheiten, die Menschen dort kennen. Wiedererkennbar wird der Verein durch Farben, Schrift und die Formen aus dem Logo.

| Plattform | Grundlage | Was das bedeutet |
| --- | --- | --- |
| Web (HTML und CSS) | CSS-Paket `@digitale-barrierefreiheit/css` | Sprechende Klassen wie `.button` auf nativen HTML-Elementen |
| Vue und Nuxt | Bibliothek `@digitale-barrierefreiheit/vue` für Vue&nbsp;3.5 und Nuxt&nbsp;4 | Komponenten mit dem Präfix `Dbf`, zum Beispiel `DbfButton` |
| Android | Bibliothek [„InCL Android“](/digital/android) für Jetpack Compose, ab Android&nbsp;8 | Material&nbsp;3 vollständig mit unseren Tokens eingefärbt |
| iOS | SwiftUI | Eigene Stile auf Basis der Systemelemente |

### Web: Tabulatortaste in Safari auf dem Mac

In Safari auf dem Mac erreicht die Tabulatortaste nur Eingabefelder, Dropdowns und Titel, die etwas aufklappen, solange niemand etwas umstellt. Für alles andere gibt es zwei Einstellungen:

- Für Buttons, Checkboxen, Radio Buttons und Switches schaltest du in den Systemeinstellungen unter „Tastatur“ die „Tastaturnavigation“ ein.
- Für Links schaltest du in den Einstellungen von Safari unter „Erweitert“ die Option „Über Tabulator jedes Objekt auf einer Webseite hervorheben“ ein.

Die Seiten der Komponenten beschreiben die Tabulatortaste mit beiden Einstellungen. Schalte sie ein, bevor du eine Website auf dem Mac mit der Tastatur testest.

### Android: Material 3 in unseren Farben

Unsere Android-Komponenten bauen auf Material&nbsp;3 auf. Jede Farbrolle von Material&nbsp;3 wird ausdrücklich aus unseren Tokens gesetzt, damit nichts auf die Standardfarben von Google zurückfällt. Die dynamischen Farben von Android, die sich nach dem Hintergrundbild richten, sind abgeschaltet: Das Theme verwendet nie `dynamicLightColorScheme` oder `dynamicDarkColorScheme`. Sie würden unsere Markenfarben ersetzen, und ihre Kontraste wären nicht geprüft.

Schrift wird in `sp` gesetzt, damit sie mit der Systemeinstellung bis 200&#8239;% wächst. Jedes Bedienelement ist mindestens 48&#8239;×&#8239;48&#8239;dp groß.

### iOS: feste Flächen für Inhalte

Seit iOS&nbsp;26 zeigt Apple viele Elemente mit „Liquid Glass“, einem durchscheinenden Material. Auf ihm ist Text oft schwer zu lesen, weil der Hintergrund sichtbar bleibt. Deshalb gilt bei uns:

- Inhalte stehen immer auf deckenden Flächen in unseren Farben.
- Nur die Leisten des Systems – Navigationsleiste, Tab-Leiste, Werkzeugleiste – dürfen Liquid Glass behalten.
- Eine Ausnahme ist das [Menü eines Dropdowns in SwiftUI](/komponenten/dropdown#schnittstelle-swiftui): Es bleibt, wie iOS es zeichnet, auch auf Glas. Denn dieses Menü kennen die Menschen aus ihren anderen Apps.
- Auch der [Dialog mit einer Frage in SwiftUI](/komponenten/dialog#schnittstelle-swiftui) darf auf Glas stehen, denn iOS zeichnet ihn selbst.
- Langer Text und Markenfarben stehen nie auf Glas.

Schrift skaliert mit Dynamic Type, auch in den besonders großen Stufen. Jedes Bedienelement ist mindestens 44&#8239;×&#8239;44&#8239;pt groß.

<p><strong>Noch nicht geprüft.</strong> Wie sich die Einstellung „Getönt“ ab iOS&nbsp;26.1 und spätere iOS-Versionen auswirken, ist noch nicht geprüft.</p>

## Aufbau jeder Komponenten&shy;seite

Jede Komponentenseite hat denselben Aufbau. So findest du dich schnell zurecht, und nichts wird vergessen. Die ersten Abschnitte gelten für alle Plattformen, danach folgen die Schnittstellen je Technik.

1. Kurzbeschreibung mit Beispiel
2. Wann verwenden, wann nicht
3. Anatomie: die Teile der Komponente und ihre Namen
4. Varianten
5. Größen und Abstände
6. Zustände: normal, Zeiger darüber, gedrückt, Fokus, nicht verfügbar, schreibgeschützt, lädt, Fehler, ausgewählt – auch im dunklen Modus, in Kontrastmodi und im Druck; bei [mehr Kontrast](/marke/farben#mehr-kontrast) nur, was sich außer den Farben ändert
7. Verhalten: Tastatur, Bedienung mit dem Finger, schmale Bildschirme, Bewegung
8. Barrierefreiheit: Rolle, Name, Tastatur, Ansage im Screenreader, Kontraste, Zielgrößen
9. Inhaltliche Richtlinien: Wortwahl und Länge
10. So und nicht so
11. Schnittstelle CSS-Klassen
12. Schnittstelle Vue und Nuxt
13. Schnittstelle Jetpack Compose
14. Schnittstelle SwiftUI
15. Verwendete Design-Tokens
16. Verwandte Komponenten und Quellen

Jeder Teil der Anatomie hat in Klammern einen englischen Namen. Benennen Klassen oder Schnittstellen einen Teil, tragen sie diesen Namen, etwa `.notice-title` und der Prop `title` der Notice. Es gibt vier Ausnahmen:

- Den Hauptinhalt einer Komponente, etwa den Text eines Buttons, eines Links oder einer Notice, übergibt Vue im Slot `default`. Compose nennt ihn wie Material `content` oder `text`, SwiftUI bei Buttons und Links wie Apple `title`.
- Klassen, die viele Komponenten teilen, behalten ihren Namen, etwa `.visually-hidden` für den versteckten Text. Ebenso beginnen die Klassen aller Formularfelder mit `.field`, beim Text Field etwa `.field-label` und `.field-input`.
- Der Parameter `file` von Link und Aufruf heißt nach der Datei, nicht nach dem Teil „Angaben zur Datei“. Er enthält Format und Größe in Byte, und die Komponente bildet daraus die Angaben in `.file-link-details`.
- Parameter, die nur ja oder nein kennen, beginnen in SwiftUI mit `is`, wie Apple es vorsieht: Der Zusatz „(freiwillig)“ heißt dort `isOptional`, in Vue und Compose `optional`. Versteckt ein solcher Parameter etwas, das die Komponente sonst zeigt, beginnt er in Vue und Compose mit `hide` und endet in SwiftUI auf `Hidden`. Beispiele sind `hideCheckMark` und `isCheckMarkHidden` beim Toggle Button. Zeigt ein Parameter etwas, das sonst fehlt, beginnt er in Vue und Compose mit `show`, etwa `showCheckMark` beim Switch. Erlaubt ein solcher Parameter etwas, beginnt er in SwiftUI mit `allows`, etwa `allowsMultiple` beim Accordion.

## Status

Jede Komponente hat einen Status. Er sagt dir, wie verlässlich die Beschreibung ist.

| Status | Bedeutung |
| --- | --- |
| Geplant | Noch nicht beschrieben, deshalb ohne eigene Seite. |
| Entwurf | Beschrieben, aber noch nicht vollständig vom Verein geprüft. Regeln und Schnittstellen können sich noch ändern. |
| Beta | Vom Verein geprüft und in ersten Projekten im Einsatz. Kleine Änderungen sind möglich. |
| Stabil | Geprüft und bewährt. Änderungen werden angekündigt und dokumentiert. |

## Navigation ohne Ausklappmenüs {#schon-festgelegt-navigation-ohne-ausklappmenus}

Die Hauptnavigation hat keine Untermenüs, die sich beim Darüberfahren mit der Maus oder als Ausklappmenü öffnen. Solche Menüs sind schwer zu treffen, wenn die Hand zittert oder die Feinmotorik eingeschränkt ist. Wer mit starker Bildschirmvergrößerung arbeitet, sieht nur einen Ausschnitt und bemerkt sie oft gar nicht.

Navigationen sind deshalb immer gegliederte Listen: ein `<nav>` mit einem eindeutigen Namen und darin eine `<ul>`. Unterseiten erreichst du auf zwei Wegen:

- über die Seite des Bereichs, die ihre Unterseiten selbst als Liste zeigt
- über den Titel einer Gruppe, der eine Liste der Unterseiten per Klick, Tippen oder Tastatur aufklappt und wieder zuklappt

Wie solche Gruppen aussehen, steht unter [Gruppen zum Aufklappen](/komponenten/navigation#gruppen-zum-aufklappen).

Ein [Dropdown](/komponenten/dropdown) ist kein Ausklappmenü für Unterseiten: Du wählst darin eine Möglichkeit und bleibst auf der Seite.

## Quellen

- GOV.UK Design System (2026): [Components](https://design-system.service.gov.uk/components/){lang=en} – Aufbau mit „<span lang="en">When to use</span>“, „<span lang="en">When not to use</span>“, „<span lang="en">How it works</span>“ und „<span lang="en">Accessibility</span>“.
- Apple (2026): [Einstellungen „Tastatur“ auf dem Mac](https://support.apple.com/de-de/guide/mac-help/kbdm162/mac). Mac-Benutzerhandbuch, mit der „Tastaturnavigation“.
- Apple (2026): [Ändern der Einstellungen „Erweitert“ in Safari auf dem Mac](https://support.apple.com/de-de/guide/safari/ibrw1075/mac). Safari-Benutzerhandbuch.
- Google (2026): [Compose Material 3 – Release Notes](https://developer.android.com/jetpack/androidx/releases/compose-material3){lang=en}.
- Apple Developer Forums (2025): [Diskussion zur Lesbarkeit von Liquid Glass, Thread 811219](https://developer.apple.com/forums/thread/811219).
- Apple (2026): [`ColorSchemeContrast`](https://developer.apple.com/documentation/swiftui/colorschemecontrast) – Einstellung „Kontrast erhöhen“ in SwiftUI.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.5 [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html){lang=en}.
