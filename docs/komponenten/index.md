---
title: Komponenten
description: Wie die Bedienelemente des Vereins aussehen und sich verhalten – im Web, auf Android und auf iOS.
---

# Komponenten

<p class="lead">Komponenten sind die Bedienelemente unserer Websites und Apps: Buttons, Eingabefelder, Meldungen, Dialoge. Jede Seite in diesem Kapitel beschreibt, wie eine Komponente aussieht, wie sie sich verhält und wie sie in jeder Technik heißt.</p>

## Was hier steht – und was nicht

Diese Seiten sind Spezifikationen. Sie legen fest, wie eine Komponente aussieht, wie sie sich bedienen lässt und welche Schnittstelle sie hat. Sie enthalten keinen fertigen Code für Vue, Android oder iOS. Die Umsetzungen entstehen in einem eigenen Projekt, der Komponentenbibliothek, und halten sich an diese Seiten.

Für das Web gibt es eine Ausnahme: Die CSS-Klassen der Komponenten sind Teil des Design-Systems. Du kannst sie sofort verwenden, wie die [Bausteine für Seiten](/digital/bausteine).

Die Codebeispiele zu Vue, Jetpack Compose und SwiftUI zeigen deshalb nur, wie eine Komponente aufgerufen wird und welche Parameter sie hat. Sie sind ein Vertrag zwischen Gestaltung und Entwicklung, keine fertige Umsetzung.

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

<p><strong>Noch nicht geprüft.</strong> Wie sich die Einstellung „Getönt“ ab iOS&nbsp;26.1 und spätere iOS-Versionen auswirken, ist noch nicht geprüft.</p>

## Aufbau jeder Komponentenseite

Jede Komponentenseite hat denselben Aufbau. So findest du dich schnell zurecht, und nichts wird vergessen. Die ersten Abschnitte gelten für alle Plattformen, danach folgen die Schnittstellen je Technik.

1. Kurzbeschreibung mit Beispiel
2. Wann verwenden, wann nicht
3. Anatomie: die Teile der Komponente und ihre Namen
4. Varianten
5. Größen und Abstände
6. Zustände: normal, Zeiger darüber, gedrückt, Fokus, nicht verfügbar, schreibgeschützt, lädt, Fehler, ausgewählt – auch im dunklen Modus, in Kontrastmodi und im Druck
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

Jeder Teil der Anatomie hat in Klammern einen englischen Namen. Benennen Klassen oder Schnittstellen einen Teil, tragen sie diesen Namen, etwa `.notice-title` und der Prop `title` der Meldung. Es gibt vier Ausnahmen:

- Den Hauptinhalt einer Komponente, etwa den Text eines Buttons, eines Links oder einer Meldung, übergibt Vue im Slot `default`. Compose nennt ihn wie Material `content` oder `text`, SwiftUI bei Buttons und Links wie Apple `title`.
- Klassen, die viele Komponenten teilen, behalten ihren Namen, etwa `.visually-hidden` für den versteckten Text. Ebenso beginnen die Klassen aller Formularfelder mit `.field`, beim Textfeld etwa `.field-label` und `.field-input`.
- Der Parameter `file` von Link und Aufruf heißt nach der Datei, nicht nach dem Teil „Angaben zur Datei“. Er enthält Format und Größe in Byte, und die Komponente bildet daraus die Angaben in `.file-link-details`.
- Parameter, die nur ja oder nein kennen, beginnen in SwiftUI mit `is`, wie Apple es vorsieht: Der Zusatz „(freiwillig)“ heißt dort `isOptional`, in Vue und Compose `optional`.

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
| [Link](/komponenten/link) | Entwurf | Führt zu einer anderen Seite, zu einer Stelle auf derselben Seite, zu einer Datei, zu einer anderen Website oder in einen geschützten Bereich. |
| [Meldung](/komponenten/meldung) | Entwurf | Meldet einen Fehler, eine Warnung, einen Hinweis, einen Erfolg oder etwas Wichtiges – immer mit Farbe, Symbol und Wort. |
| [Textfeld](/komponenten/textfeld) | Entwurf | Nimmt eine Zeile Text auf, mit Beschriftung, Hilfetext und Fehlermeldung. |
| [Checkbox](/komponenten/checkbox) | Entwurf | Lässt aus wenigen Möglichkeiten alle wählen, die zutreffen. Einzeln steht sie für eine freiwillige Wahl oder eine Einwilligung. |
| [Radiobutton](/komponenten/radiobutton) | Entwurf | Lässt aus einer kleinen Gruppe genau eine Möglichkeit wählen. |
| [Karte](/komponenten/karte) | Entwurf | Steht mit weiteren Karten in einer Liste von zwei bis sechs. Zeigt einen Inhalt direkt auf der Seite oder führt mit ihrer ganzen Fläche zu einer anderen Seite. |
| Fehlerübersicht | geplant | Nennt oben im Formular alle Fehler und verlinkt auf ihre Felder. |
| Mehrzeiliges Textfeld | geplant | Nimmt längere Texte auf, etwa eine Nachricht. |
| Navigation | geplant | Führt durch die Bereiche einer Website oder App. Immer eine gegliederte Liste (`<nav>` mit `<ul>`), ohne Untermenüs, die sich beim Darüberfahren oder als Ausklappmenü öffnen. |
| Dialog | geplant | Fragt etwas nach oder bestätigt eine Aktion, im Vordergrund. |
| Auswahlliste | geplant | Zum Auswählen einer Möglichkeit aus einer längeren Liste. |
| Ausklappbereich | geplant | Zeigt Zusatzinformationen auf Wunsch. |

Die geplanten Komponenten entstehen in der nächsten Etappe des Design-Systems.

### Schon festgelegt: Navigation ohne Ausklappmenüs

Die Hauptnavigation hat keine Untermenüs, die sich beim Darüberfahren mit der Maus oder als Ausklappmenü öffnen (Entscheidung D&#8209;028). Solche Menüs sind schwer zu treffen, wenn die Hand zittert oder die Feinmotorik eingeschränkt ist. Wer mit starker Bildschirmvergrößerung arbeitet, sieht nur einen Ausschnitt und bemerkt sie oft gar nicht.

Navigationen sind deshalb immer gegliederte Listen: ein `<nav>` mit einem eindeutigen Namen und darin eine `<ul>`. Unterseiten erreichst du auf zwei Wegen:

- über die Seite des Bereichs, die ihre Unterseiten selbst als Liste zeigt
- über einen Button, der eine Liste der Unterseiten per Klick, Tippen oder Tastatur aufklappt und wieder zuklappt (`aria-expanded`)

## Quellen

- GOV.UK Design System (2026): [Components](https://design-system.service.gov.uk/components/){lang=en} – Aufbau mit „<span lang="en">When to use</span>“, „<span lang="en">When not to use</span>“, „<span lang="en">How it works</span>“ und „<span lang="en">Accessibility</span>“.
- Google (2026): [Compose Material 3 – Release Notes](https://developer.android.com/jetpack/androidx/releases/compose-material3){lang=en}.
- Apple Developer Forums (2025): [Diskussion zur Lesbarkeit von Liquid Glass, Thread 811219](https://developer.apple.com/forums/thread/811219).
- Apple (2026): [`ColorSchemeContrast`](https://developer.apple.com/documentation/swiftui/colorschemecontrast) – Einstellung „Kontrast erhöhen“ in SwiftUI.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.5 [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html){lang=en}.
