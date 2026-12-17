---
title: Komponenten
description: Wie die Bedienelemente des Vereins aussehen und sich verhalten – im Web, auf Android und auf iOS.
---

# Komponenten

<p class="lead">Komponenten sind die Bedienelemente unserer Websites und Apps: Buttons, Eingabefelder, Hinweise, Dialoge. Jede Seite in diesem Kapitel beschreibt, wie eine Komponente aussieht, wie sie sich verhält und wie sie in jeder Technik heißt.</p>

## Was hier steht – und was nicht

Diese Seiten sind Spezifikationen. Sie legen fest, wie eine Komponente aussieht, wie sie sich bedienen lässt und welche Schnittstelle sie hat. Sie enthalten keinen fertigen Code für Vue, Android oder iOS. Die Umsetzungen entstehen in einem eigenen Projekt, der Komponentenbibliothek, und halten sich an diese Seiten.

Für das Web gibt es eine Ausnahme: Die CSS-Klassen der Komponenten sind Teil des Design-Systems. Du kannst sie sofort verwenden, wie die [Bausteine für Seiten](/digital/bausteine).

Die Codebeispiele zu Vue, Jetpack Compose und SwiftUI zeigen deshalb nur, wie eine Komponente aufgerufen wird und welche Parameter sie hat. Sie sind ein Vertrag zwischen Gestaltung und Entwicklung, keine Vorlage zum Kopieren.

## Plattformen

Die Bedienung folgt auf jeder Plattform den Gewohnheiten, die Menschen dort kennen. Wiedererkennbar wird der Verein durch Farben, Schrift und die Formen aus dem Logo.

| Plattform | Grundlage | Was das bedeutet |
| --- | --- | --- |
| Web (HTML und CSS) | CSS-Paket `@digitale-barrierefreiheit/css` | Sprechende Klassen wie `.button` auf nativen HTML-Elementen |
| Vue und Nuxt | Vue&nbsp;3.5, Nuxt&nbsp;4 | Komponenten mit dem Präfix `Dbf`, zum Beispiel `DbfButton` |
| Android | Jetpack Compose mit Material&nbsp;3 | Material&nbsp;3 vollständig mit unseren Tokens eingefärbt |
| iOS | SwiftUI | Eigene Stile auf Basis der Systemelemente |

### Android: Material 3 in unseren Farben

Unsere Android-Komponenten bauen auf Material&nbsp;3 auf. Jede Farbrolle von Material&nbsp;3 wird ausdrücklich aus unseren Tokens gesetzt, damit nichts auf die Standardfarben von Google zurückfällt. Die dynamischen Farben von Android, die sich nach dem Hintergrundbild richten, sind abgeschaltet: Das Theme verwendet nie `dynamicLightColorScheme` oder `dynamicDarkColorScheme`. Sie würden unsere Markenfarben ersetzen, und ihre Kontraste wären nicht geprüft.

Schrift wird in `sp` gesetzt, damit sie mit der Systemeinstellung bis 200&#8239;% wächst. Jedes Bedienelement ist mindestens 48&#8239;×&#8239;48&#8239;dp groß.

### iOS: feste Flächen für Inhalte

Seit iOS&nbsp;26 zeigt Apple viele Elemente mit „Liquid Glass“, einem durchscheinenden Material. Auf ihm ist Text oft schwer zu lesen, weil der Hintergrund sichtbar bleibt. Deshalb gilt bei uns:

- Inhalte stehen immer auf deckenden Flächen in unseren Farben.
- Nur die Leisten des Systems – Navigationsleiste, Tab-Leiste, Werkzeugleiste – dürfen Liquid Glass behalten.
- Langer Text und Markenfarben stehen nie auf Glas.

Schrift skaliert mit Dynamic Type, auch in den besonders großen Stufen. Jedes Bedienelement ist mindestens 44&#8239;×&#8239;44&#8239;pt groß.

<p><strong>Vorschlag – noch nicht beschlossen.</strong> Wie sich die Einstellung „Getönt“ ab iOS&nbsp;26.1 und spätere iOS-Versionen auswirken, ist noch nicht geprüft.</p>

## Aufbau jeder Komponentenseite

Jede Komponentenseite hat denselben Aufbau. So findest du dich schnell zurecht, und nichts wird vergessen. Die ersten Abschnitte gelten für alle Plattformen, danach folgen die Schnittstellen je Technik.

1. Kurzbeschreibung mit Beispiel
2. Wann verwenden, wann nicht
3. Anatomie: die Teile der Komponente und ihre Namen
4. Varianten
5. Größen und Abstände
6. Zustände: normal, Zeiger darüber, gedrückt, Fokus, nicht verfügbar, lädt, Fehler, ausgewählt – auch im dunklen Modus, in Kontrastmodi und im Druck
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

Die Teile aus der Anatomie heißen in allen Schnittstellen gleich. Eine „Beschriftung“ (englisch „label“) ist im CSS, in Vue, in Compose und in SwiftUI dasselbe.

## Status

Jede Komponente hat einen Status. Er sagt dir, wie verlässlich die Beschreibung ist.

| Status | Bedeutung |
| --- | --- |
| Entwurf | Beschrieben, aber noch nicht vom Verein geprüft. Aussehen und Schnittstelle können sich ändern. |
| Beta | Vom Verein geprüft und in ersten Projekten im Einsatz. Kleine Änderungen sind möglich. |
| Stabil | Geprüft und bewährt. Änderungen werden angekündigt und dokumentiert. |

## Alle Komponenten

| Komponente | Status | Zweck |
| --- | --- | --- |
| [Button](/komponenten/button) | Entwurf | Löst eine Aktion aus; als Aufruf führt er zu einer anderen Seite. |
| Link | geplant | Führt zu einer anderen Seite oder Stelle. |
| Textfeld | geplant | Nimmt eine kurze Eingabe auf, mit Beschriftung, Hilfetext und Fehlermeldung. |
| Checkbox | geplant | Zum Auswählen einer oder mehrerer Optionen. |
| Radiobutton | geplant | Zum Auswählen genau einer Option aus einer kleinen Gruppe. |
| Meldung | geplant | Meldet einen Fehler, eine Warnung, einen Erfolg oder eine Zusatzinformation, immer mit Symbol, Titel und Text. Die Farben stehen bei den [Statusfarben](/marke/farben#statusfarben). |
| Karte | geplant | Fasst Inhalte zu einem Thema zusammen und verlinkt darauf. |
| Navigation | geplant | Führt durch die Bereiche einer Website oder App. Immer eine gegliederte Liste (`<nav>` mit `<ul>`), ohne Untermenüs, die sich beim Darüberfahren oder als Ausklappmenü öffnen. |
| Dialog | geplant | Fragt etwas nach oder bestätigt eine Aktion, im Vordergrund. |
| Auswahlliste | geplant | Zum Auswählen einer Option aus einer längeren Liste. |
| Ausklappbereich | geplant | Zeigt Zusatzinformationen auf Wunsch. |

Die geplanten Komponenten entstehen in der nächsten Etappe des Design-Systems.

### Schon festgelegt: Navigation ohne Ausklappmenüs

Die Hauptnavigation hat keine Untermenüs, die sich beim Darüberfahren mit der Maus oder als Ausklappmenü öffnen (Entscheidung D-028). Solche Menüs sind schwer zu treffen, wenn die Hand zittert oder die Feinmotorik eingeschränkt ist. Wer mit starker Bildschirmvergrößerung arbeitet, sieht nur einen Ausschnitt und bemerkt sie oft gar nicht.

Navigationen sind deshalb immer gegliederte Listen: ein `<nav>` mit einem eindeutigen Namen und darin eine `<ul>`. Unterseiten erreichst du auf zwei Wegen:

- über die Seite des Bereichs, die ihre Unterseiten selbst als Liste zeigt
- über einen Button, der eine Liste der Unterseiten per Klick, Tippen oder Tastatur aufklappt und wieder zuklappt (`aria-expanded`)

## Quellen

- GOV.UK Design System (2026): Components – Aufbau mit „When to use“, „When not to use“, „How it works“ und „Accessibility“. [design-system.service.gov.uk: Components](https://design-system.service.gov.uk/components/)
- Google (2026): Compose Material 3 – Release Notes. [developer.android.com: Compose Material 3 releases](https://developer.android.com/jetpack/androidx/releases/compose-material3)
- Apple Developer Forums (2025): Diskussion zur Lesbarkeit von Liquid Glass, Thread 811219. [developer.apple.com: Forum thread 811219](https://developer.apple.com/forums/thread/811219)
- Apple (2026): `ColorSchemeContrast` – Einstellung „Kontrast erhöhen“ in SwiftUI. [developer.apple.com: ColorSchemeContrast](https://developer.apple.com/documentation/swiftui/colorschemecontrast)
- W3C (2023): WCAG 2.2, Erfolgskriterium 2.5.5 Zielgröße (erweitert). [w3.org: Understanding Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
