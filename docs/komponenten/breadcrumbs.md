---
title: Breadcrumbs
description: Breadcrumbs zeigen den Weg von der Startseite einer Website bis zur aktuellen Seite. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">Breadcrumbs</span>

<p class="lead">Breadcrumbs sind eine Zeile mit Links, die den Weg von der Startseite bis zur aktuellen Seite zeigt. So siehst du, wo du bist, und kommst mit einem Klick eine Ebene höher. Der Name ist das englische Wort für Brotkrumen, wie bei Hänsel und Gretel.</p>

Status: Entwurf. Den Namen „Breadcrumbs“ hat der Verein im Dezember 2026 entschieden (Entscheidung D&#8209;084). Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern. Die meisten Regeln sind Vorschläge und tragen den Zusatz „(Vorschlag)“. Die Vorschläge stehen gesammelt in D&#8209;084.

<figure class="example"><div class="example-stage"><nav class="breadcrumbs" aria-label="Beispiel: Du bist hier"><ol class="breadcrumbs-list"><li><a href="https://digitale-barrierefreiheit.org/">Startseite</a></li><li><a href="https://digitale-barrierefreiheit.org/kb">Wissenswertes</a></li><li><span aria-current="page">Overlay-Tools</span></li></ol></nav></div><figcaption class="example-caption">Der Weg zu einem Artikel auf der Website des Vereins. Die aktuelle Seite am Ende ist kein Link.</figcaption></figure>

## Wann verwenden

- Nimm Breadcrumbs für Websites mit mindestens drei Ebenen (Vorschlag), etwa Startseite, Bereich und Seite.
- Sie helfen vor allem, wenn jemand über eine Suchmaschine kommt und die Startseite nie gesehen hat.

## Wann nicht verwenden

- Auf der Startseite stehen keine Breadcrumbs (Vorschlag).
- Hat die Website nur eine oder zwei Ebenen, genügt die [Navigation](/komponenten/navigation) (Vorschlag).
- Breadcrumbs ersetzen die Navigation nicht (Vorschlag). Sie führen nur nach oben, nicht zu den Seiten daneben.
- Für Seiten, die man der Reihe nach ausfüllt, etwa ein langes Formular, sind Breadcrumbs nicht gedacht (Vorschlag).
- In Apps gibt es keine Breadcrumbs (Vorschlag). Dort führt der Button „Zurück“ eine Ebene höher.

## Anatomie

Das Beispiel oben hat drei Teile:

1. Stufe (<span lang="en">step</span>): ein Link zu einer Seite, die über der aktuellen liegt. Die erste Stufe ist die Startseite, danach können weitere kommen.
2. Symbol (<span lang="en">icon</span>): „Weiter“, ein Winkel in Leserichtung. Es steht zwischen den Stufen und vor der aktuellen Seite (Vorschlag).
3. Aktuelle Seite (<span lang="en">current page</span>): ihr Name als Text (Vorschlag). Anders als in der [Navigation](/komponenten/navigation) ist sie hier kein Link, denn Breadcrumbs führen nur zu den Seiten, die über ihr liegen.

## Varianten

Breadcrumbs gibt es nur in einer Form. Sie passen sich an den Platz an.

### Wenig Platz

Ist der Weg länger als die Zeile, geht er in der nächsten weiter (Vorschlag). Die neue Zeile beginnt mit dem Symbol (Vorschlag). So sieht man, dass sie dazugehört.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column demo-column-phone"><nav class="breadcrumbs" aria-label="Beispiel: Du bist hier, wenig Platz"><ol class="breadcrumbs-list"><li><a href="https://digitale-barrierefreiheit.org/">Startseite</a></li><li><a href="https://digitale-barrierefreiheit.org/kb">Wissenswertes</a></li><li><span aria-current="page">Overlay-Tools</span></li></ol></nav></div></div></div><figcaption class="example-caption">Derselbe Weg, so schmal wie auf einem Smartphone. Jede neue Zeile beginnt mit dem Symbol.</figcaption></figure>

Manche Websites zeigen den Weg auf dem Smartphone nur zum Teil, und dafür gibt es einen guten Grund: Mehrere Zeilen brauchen Platz. Wir zeigen den Weg trotzdem ganz (Vorschlag). Denn schmal ist ein Fenster auch, wenn jemand den Bildschirm stark vergrößert, und dann soll kein Link fehlen. Kurze Namen sparen Zeilen.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Schrift | 16&#8239;px (Vorschlag), etwas kleiner als der Text der Seite |
| Trefferfläche einer Stufe | mindestens 44&#8239;×&#8239;44&#8239;px |
| Symbol | 1,25&#8209;mal so groß wie die Schrift, also 20&#8239;px |
| Abstand zwischen Symbol und Wörtern | 12&#8239;px auf beiden Seiten |
| Abstand zwischen zwei Zeilen | 8&#8239;px zwischen den Trefferflächen |

Alles wächst mit der Schrift. Passt bei stark vergrößerter Schrift nur noch wenig in eine Zeile, bekommt jede Stufe ihre eigene (Vorschlag). Ab der zweiten beginnt jede Stufe mit dem Symbol (Vorschlag D&#8209;092). Zwischen Symbol und Wörtern bleiben dann nur 0,5 statt 0,75&#8239;rem frei (Vorschlag D&#8209;092). So haben die Wörter mehr Platz.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Links in der Linkfarbe und unterstrichen (Vorschlag), wie im Text |
| Zeiger darüber | Die Farbe ändert sich, und die Unterstreichung wird stärker, wie bei [anderen Links](/komponenten/link#zustande). Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um die ganze Trefferfläche |
| Aktuelle Seite | Der Name in der Textfarbe, ohne Unterstreichung |
| Besucht | Sieht aus wie vor dem Besuch (Vorschlag), wie in jeder Navigation (Entscheidung D&#8209;066). |
| Nicht verfügbar, schreibgeschützt | Gibt es nicht. Jede Stufe führt zu einer Seite, die es gibt. Und ein Link ändert nichts, er führt nur zu seinem Ziel. |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><nav class="breadcrumbs" aria-label="Bild: Zustände der Stufen"><ol class="breadcrumbs-list"><li><a href="https://digitale-barrierefreiheit.org/">Startseite</a></li><li><a class="demo-pointer" href="https://digitale-barrierefreiheit.org/accessibility-statement">Erklärung zur Barrierefreiheit</a></li><li><a class="demo-focus" href="https://digitale-barrierefreiheit.org/accessibility-statement/conformance-reports">Konformitätsberichte</a></li><li><span aria-current="page">Konformitätsbericht der Website</span></li></ol></nav></div><figcaption class="example-caption">Der Reihe nach: eine Stufe, eine unter dem Mauszeiger, eine mit dem Fokus und die aktuelle Seite.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind die Links hellblau (Blau 300) und unter dem Zeiger weiß.

In den Kontrastmodi von Windows haben die Links die Systemfarbe für Links. Die aktuelle Seite und die Symbole haben die Systemfarbe für Text.

Auf Papier fehlen Breadcrumbs (Vorschlag), denn dort kann niemand klicken. Nur die Beispiele dieser Seite werden gedruckt.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Link. Safari auf dem Mac braucht dafür eine [Einstellung für die Tabulatortaste](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac). Den Namen der aktuellen Seite überspringt die Taste. |
| Eingabetaste | Folgt dem Link. |

- Breadcrumbs zeigen, wo die Seite in der Website liegt, und nicht, welche Seiten jemand vorher besucht hat (Vorschlag). Dafür hat der Browser den Button „Zurück“.
- Gehört eine Seite zu zwei Bereichen, zeigen die Breadcrumbs immer denselben Weg (Vorschlag).
- Jede Stufe führt zu einer echten Seite (Vorschlag). Eine Gruppe ohne eigene Seite kommt in den Breadcrumbs nicht vor.
- Breadcrumbs stehen immer an derselben Stelle (Erfolgskriterium 3.2.3): unter dem Kopf und vor dem Inhalt (Vorschlag).

## Barrierefreiheit

### Name, Rolle und Zustand

- Breadcrumbs sind ein `<nav>` mit dem Namen „Du bist hier“ (Vorschlag). Screenreader sagen „Navigation“ selbst dazu.
- Die Stufen und die aktuelle Seite stehen in einer geordneten Liste (`<ol>`). So hört man, wie viele es sind und in welcher Reihenfolge.
- Die aktuelle Seite bekommt `aria-current="page"`. NVDA sagt dann „Aktuelle Seite“.
- Ist der Name einer Seite nicht deutsch, bekommt der Link oder das `<span>` ein `lang`, etwa `lang="en"`. Dann kann ein Screenreader ihn richtig aussprechen (Erfolgskriterium 3.1.2).
- Breadcrumbs stehen vor dem `<main>` (Vorschlag). Dann führt der [Sprunglink](/komponenten/navigation#sprunglink) auch an ihnen vorbei.
- Screenreader lesen das Symbol nicht vor.

### Zielgröße

Jeder Link ist eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5), auch bei kurzen Namen. Läuft der Weg in die nächste Zeile, bleiben 8&#8239;px dazwischen.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Link `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktuelle Seite `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktuelle Seite `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Symbol `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Symbol `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.7 Fokus sichtbar, 2.4.8 Position, 2.4.9 Linkzweck (reiner Link), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.1.2 Sprache von Teilen, 3.2.3 Konsistente Navigation, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Die erste Stufe heißt „Startseite“ (Vorschlag).
- Jede Stufe hat ein bis drei Wörter (Vorschlag), dieselben wie in der Navigation.
- Die aktuelle Seite trägt ihren Titel oder eine Kurzform davon (Vorschlag): „Overlay-Tools“ statt „Overlay-Tools sind keine Lösung“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Startseite“, „Wissenswertes“, „Overlay-Tools“: der Weg in der Website (Vorschlag) | „Startseite“, „Seitenübersicht“, „Anbietervergleich“, „Overlay-Tools“: die zuletzt besuchten Seiten |
| Die aktuelle Seite als Text am Ende (Vorschlag) | Die aktuelle Seite als Link am Ende |
| Ein Weg, der in die nächste Zeile läuft (Vorschlag) | „…“ statt der Stufen in der Mitte |
| Links mit Unterstreichung (Vorschlag) | Links, die sich vom Namen der aktuellen Seite nur durch die Farbe unterscheiden |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.breadcrumbs` | Auf `<nav>`: kleine Schrift, auf Papier unsichtbar |
| `.breadcrumbs-list` | Auf `<ol>`: die Stufen und die aktuelle Seite in einer Zeile, mit Symbolen dazwischen |
| `aria-label` | Der Name der Navigation, „Du bist hier“ |
| `aria-current="page"` | Auf dem Namen der aktuellen Seite, einem `<span>` |

```html
<nav class="breadcrumbs" aria-label="Du bist hier">
  <ol class="breadcrumbs-list">
    <li><a href="/">Startseite</a></li>
    <li><a href="/kb">Wissenswertes</a></li>
    <li><span aria-current="page">Overlay-Tools</span></li>
  </ol>
</nav>

<main id="inhalt" tabindex="-1">…</main>
```

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfBreadcrumbs`

```vue-html
<DbfBreadcrumbs
  :steps="[
    { text: 'Startseite', to: '/' },
    { text: 'Wissenswertes', to: '/kb' },
  ]"
  current-page="Overlay-Tools" />
```

```ts
const {
  steps,
  currentPage,
  label = 'Du bist hier',
} = defineProps<{
  steps: { text: string; to: string; lang?: string }[]
  currentPage?: string
  label?: string
}>()

defineSlots<{ currentPage?(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `steps` | Prop | `{ text: string; to: string; lang?: string }[]` | – | Pflicht. Die Seiten, die über der aktuellen liegen, von der Startseite an, mit Name und Ziel. `lang` nennt die Sprache eines Namens, der nicht deutsch ist. |
| `currentPage` | Prop | `string` | – | Der Name der aktuellen Seite. Pflicht, wenn der Slot `currentPage` leer ist; fehlen beide, warnt die Komponente beim Entwickeln (Vorschlag). |
| `label` | Prop | `string` | `'Du bist hier'` | Der Name der Navigation für Screenreader |
| `currentPage` | Slot | – | – | Der Name der aktuellen Seite, wenn er mehr als Text enthält, etwa ein Wort in einer anderen Sprache. Er ersetzt den Prop `currentPage`. |

Die Links rendert [`DbfLink`](/komponenten/link#schnittstelle-vue-und-nuxt). Woher die Stufen kommen, legst du fest: aus der Adresse der Seite oder aus den Daten der Website.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-text-size-small` | Schriftgröße |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Links, auch unter dem Zeiger |
| `--dbf-link-underline`, `--dbf-link-underline-hover`, `--dbf-link-underline-offset` | Unterstreichung der Links |
| `--dbf-color-role-text` | Aktuelle Seite |
| `--dbf-color-role-text-muted` | Symbole |
| `--dbf-target-web` | Mindestgröße der Trefferflächen |
| `--dbf-icon-scale-default`, `icon-forward` | Größe und Form des Symbols „Weiter“ |

## Verwandte Komponenten

- [Navigation](/komponenten/navigation) – führt zu allen Bereichen und zu den Seiten daneben
- [Link](/komponenten/link) – ein einzelner Link im Text
- [Symbole](/marke/symbole) – das Symbol „Weiter“
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Laubheimer (2018): [Breadcrumbs: 11 Design Guidelines for Desktop and Mobile](https://www.nngroup.com/articles/breadcrumbs/){lang=en}. <span lang="en">Nielsen Norman Group</span> – der Weg in der Website statt der besuchten Seiten; rät davon ab, auf dem Smartphone mehrere Zeilen zu zeigen.
- GOV.UK Design System (2026): [Breadcrumbs](https://design-system.service.gov.uk/components/breadcrumbs/){lang=en} – vor dem `<main>`, nicht für Websites mit wenigen Ebenen; dort enden Breadcrumbs mit der Seite über der aktuellen.
- W3C (2026): [Breadcrumb Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
- W3C (2026): [G65: Providing a breadcrumb trail](https://www.w3.org/WAI/WCAG22/Techniques/general/G65){lang=en}. <span lang="en">Techniques for WCAG&nbsp;2.2</span> – für das Erfolgskriterium 2.4.8.
