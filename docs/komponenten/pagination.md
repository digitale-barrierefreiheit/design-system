---
title: Pagination
description: Eine Pagination führt Seite für Seite durch eine lange Liste, etwa durch Suchergebnisse. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">Pagination</span>

<p class="lead">Eine Pagination ist eine Reihe von Links unter einer langen Liste, die auf mehrere Seiten verteilt ist, etwa unter Suchergebnissen. Mit „Nächste Seite“ und „Vorige Seite“ blätterst du weiter und zurück. Die Zahlen dazwischen führen direkt zu einer bestimmten Seite.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern. Die Beispiele sind Bilder, die man nicht bedienen kann, denn ihre Links hätten kein Ziel.

<figure class="example"><div class="example-stage" inert><div class="stack"><ul class="link-list"><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li></ul><nav class="pagination" aria-label="Bild: Seiten der Suchergebnisse"><a class="pagination-previous" href="/komponenten/pagination?seite=4">Vorige Seite</a><ul class="pagination-list"><li><a href="/komponenten/pagination?seite=1"><span class="visually-hidden">Seite </span>1</a></li><li class="pagination-gap" aria-hidden="true">…</li><li><a href="/komponenten/pagination?seite=4"><span class="visually-hidden">Seite </span>4</a></li><li><a href="/komponenten/pagination?seite=5" aria-current="page"><span class="visually-hidden">Seite </span>5</a></li><li><a href="/komponenten/pagination?seite=6"><span class="visually-hidden">Seite </span>6</a></li><li class="pagination-gap" aria-hidden="true">…</li><li><a href="/komponenten/pagination?seite=12"><span class="visually-hidden">Seite </span>12</a></li></ul><a class="pagination-next" href="/komponenten/pagination?seite=6">Nächste Seite</a></nav></div></div><figcaption class="example-caption">Das Ende einer Seite mit Suchergebnissen, Seite 5 von 12. „…“ steht für Seiten, die hier fehlen.</figcaption></figure>

## Wann verwenden

- Nimm eine Pagination, wenn eine Liste zu lang für eine einzige Seite ist: wenn sie zu langsam lädt oder kaum noch zu überblicken ist.
- Bis etwa 100 Einträge zeigst du besser alle auf einer Seite. Dann findet auch die Suche des Browsers jeden davon.
- Hat jeder Eintrag auch ein Bild oder einen Satz, wie in einer [Collection](/komponenten/collection), folgt die Pagination schon nach etwa zehn Einträgen.

## Wann nicht verwenden

- Hat die Liste nur eine Seite, fehlt die Pagination.
- Eine Website lädt nie von selbst weitere Einträge nach, wenn man unten ankommt. Sonst rückt der Fuß der Website immer weiter weg. Wer mit der Tastatur unterwegs ist, erreicht ihn dann nicht.
- Einen Button „Mehr laden“ gibt es nicht. Wer danach einen Eintrag öffnet und zurückgeht, steht oft wieder am Anfang der Liste (siehe [Quellen](#quellen)).
- Für die Schritte eines Formulars nimmst du [Buttons](/komponenten/button), denn dort sendet man Angaben ab.
- Haben die Seiten eigene Titel, wie die Kapitel dieses Handbuchs, sagt eine Zahl zu wenig. Dann führt ein Link mit dem Titel zur nächsten Seite.
- In Apps für Android und iOS gibt es keine Pagination. Wie eine lange Liste dort weitergeht, ist noch offen.

## Anatomie

Die Pagination im Beispiel oben hat fünf Teile:

1. „Vorige Seite“ und „Nächste Seite“ (<span lang="en">previous, next</span>): zwei Links mit den Symbolen „Zurück“ und „Weiter“. Diese beiden Links sind das Wichtigste, denn die meisten Menschen blättern mit ihnen (siehe [Quellen](#quellen)).
2. Zahl (<span lang="en">page number</span>): ein Link zu einer bestimmten Seite.
3. Aktuelle Seite (<span lang="en">current page</span>): ihre Zahl in Semibold und mit einem Balken darunter. So sieht auch der aktuelle Eintrag in der Zeile einer [Navigation](/komponenten/navigation) aus. Wie dort ist die Zahl ein Link.
4. Lücke (<span lang="en">gap</span>): „…“ steht für mindestens zwei Seiten, die fehlen.
5. Linie (<span lang="en">line</span>): trennt die Pagination von der Liste darüber.

## Varianten

Die Zahl der aktuellen Seite steht über einem Balken oder in einem gefüllten Kästchen. In beiden Formen passt sich die Pagination an den Platz an.

### Balken oder Kästchen

Normalerweise nimmst du den Balken. Auch unsere [Navigation](/komponenten/navigation) zeigt mit einem Balken, wo man gerade ist.

<figure class="example"><div class="example-stage" inert><div class="stack"><ul class="link-list"><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li></ul><nav class="pagination pagination-current-in-box" aria-label="Bild: Seiten der Suchergebnisse"><a class="pagination-previous" href="/komponenten/pagination?seite=4">Vorige Seite</a><ul class="pagination-list"><li><a href="/komponenten/pagination?seite=1"><span class="visually-hidden">Seite </span>1</a></li><li class="pagination-gap" aria-hidden="true">…</li><li><a href="/komponenten/pagination?seite=4"><span class="visually-hidden">Seite </span>4</a></li><li><a href="/komponenten/pagination?seite=5" aria-current="page"><span class="visually-hidden">Seite </span>5</a></li><li><a href="/komponenten/pagination?seite=6"><span class="visually-hidden">Seite </span>6</a></li><li class="pagination-gap" aria-hidden="true">…</li><li><a href="/komponenten/pagination?seite=12"><span class="visually-hidden">Seite </span>12</a></li></ul><a class="pagination-next" href="/komponenten/pagination?seite=6">Nächste Seite</a></nav></div></div><figcaption class="example-caption">Seite 5 von 12. Die Zahl der aktuellen Seite steht hier in einem gefüllten Kästchen statt über einem Balken.</figcaption></figure>

Das Kästchen fällt stärker auf als der Balken. Auch das Design-System der britischen Regierung (GOV.UK) zeigt die aktuelle Seite in einem gefüllten Kästchen (siehe [Quellen](#quellen)).

Wähle eine Form für die ganze Website: Alle Paginationen sehen gleich aus. Das Kästchen ist sinnvoll, wenn mindestens einer dieser Punkte zutrifft:

- Viele Menschen springen in den Listen der Website zwischen den Seiten hin und her, etwa in einem Archiv. Dann soll besonders deutlich sein, wo sie gerade sind.
- Die Website hat keine Navigation, in der ein Balken den aktuellen Eintrag zeigt.

Stehen bei einer Liste auch [Toggle Buttons](/komponenten/toggle-button) oder ein [Segmented Button](/komponenten/segmented-button), etwa als Filter, bleibst du auf der ganzen Website beim Balken. Denn bei diesen Buttons zeigt eine blaue Fläche, was eingeschaltet oder gewählt ist. Der [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus) und der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast) zählen dabei nicht mit, denn sie stehen oben auf jeder Seite.

Für das Kästchen gibst du jeder Pagination die Zusatzklasse `.pagination-current-in-box`.

### Welche Zahlen zu sehen sind

Zu sehen sind immer die erste und die letzte Zahl, die der aktuellen Seite und die beiden daneben. Wo nur eine einzige Zahl fehlen würde, steht sie da, denn „…“ wäre nicht kürzer. Insgesamt sind höchstens sieben Zahlen zu sehen.

| Aktuelle Seite | Zu sehen |
| --- | --- |
| Seite 1 von 12 | 1, 2, …, 12 |
| Seite 4 von 12 | 1, 2, 3, 4, 5, …, 12 |
| Seite 5 von 12 | 1, …, 4, 5, 6, …, 12 |
| Seite 12 von 12 | 1, …, 11, 12 |

Auf der ersten Seite fehlt „Vorige Seite“, auf der letzten „Nächste Seite“.

<figure class="example"><div class="example-stage" inert><div class="stack"><ul class="link-list"><li><a href="/marke/logo">Logo</a></li><li><a href="/marke/motive">Motive aus dem Logo</a></li></ul><nav class="pagination" aria-label="Bild: Seiten der Suchergebnisse"><ul class="pagination-list"><li><a href="/komponenten/pagination?seite=1" aria-current="page"><span class="visually-hidden">Seite </span>1</a></li><li><a href="/komponenten/pagination?seite=2"><span class="visually-hidden">Seite </span>2</a></li><li class="pagination-gap" aria-hidden="true">…</li><li><a href="/komponenten/pagination?seite=12"><span class="visually-hidden">Seite </span>12</a></li></ul><a class="pagination-next" href="/komponenten/pagination?seite=2">Nächste Seite</a></nav></div></div><figcaption class="example-caption">Die erste Seite. Zurück führt hier nichts.</figcaption></figure>

### Wenig Platz

Ist die Spalte schmaler als 38&#8239;rem, also 608&#8239;px bei normaler Schrift, stehen die Teile untereinander: „Vorige Seite“, die Zahlen, „Nächste Seite“. So hat jede Zahl genug Platz, und die Teile stehen in der Reihenfolge, in der die Tabulatortaste sie erreicht.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column demo-column-phone"><div class="stack"><ul class="link-list"><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li></ul><nav class="pagination" aria-label="Bild: Seiten der Suchergebnisse"><a class="pagination-previous" href="/komponenten/pagination?seite=4">Vorige Seite</a><ul class="pagination-list"><li><a href="/komponenten/pagination?seite=1"><span class="visually-hidden">Seite </span>1</a></li><li class="pagination-gap" aria-hidden="true">…</li><li><a href="/komponenten/pagination?seite=4"><span class="visually-hidden">Seite </span>4</a></li><li><a href="/komponenten/pagination?seite=5" aria-current="page"><span class="visually-hidden">Seite </span>5</a></li><li><a href="/komponenten/pagination?seite=6"><span class="visually-hidden">Seite </span>6</a></li><li class="pagination-gap" aria-hidden="true">…</li><li><a href="/komponenten/pagination?seite=12"><span class="visually-hidden">Seite </span>12</a></li></ul><a class="pagination-next" href="/komponenten/pagination?seite=6">Nächste Seite</a></nav></div></div></div></div><figcaption class="example-caption">Dieselbe Seite 5 von 12, so schmal wie auf einem Smartphone.</figcaption></figure>

Reicht der Platz auch für die Zahlen nicht, gehen sie in der nächsten Zeile weiter.

### Wo eine Pagination stehen darf

Eine Pagination steht direkt unter ihrer Liste auf dem Hintergrund der Seite. Über der Liste steht keine zweite Pagination, sondern nur eine Zeile wie „112 Artikel, Seite 5 von 12“.

Eine Pagination ist höchstens so breit wie der Text der Seite. Sonst stünde „Nächste Seite“ auf großen Bildschirmen weit weg von den Einträgen. Unter einer Data Table darf sie bis zu 48&#8239;rem breit sein, so breit wie eine Tabelle mit drei Spalten. Unter einer Liste über die ganze Seite (`.page-list`) ist ihre Linie so breit wie die Liste, aber die Links bleiben beisammen.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Schrift | 18&#8239;px, so groß wie der Text der Seite |
| Trefferfläche einer Zahl | mindestens 44&#8239;px breit und 52&#8239;px hoch, in einem Fenster unter 20&#8239;rem Breite mindestens 44&#8239;×&#8239;44&#8239;px |
| Trefferfläche von „Vorige Seite“ und „Nächste Seite“ | mindestens 44&#8239;px hoch |
| Abstand zwischen zwei Trefferflächen | mindestens 8&#8239;px |
| Balken | 4&#8239;px stark, so breit wie die Trefferfläche der Zahl |
| Kästchen | so groß wie die Trefferfläche der Zahl |
| Linie | 1&#8239;px, 20&#8239;px über den Links |
| Breite | höchstens 612&#8239;px, so breit wie der Text der Seite, unter einer Data Table höchstens 48&#8239;rem; in einer `.page-list` reicht nur die Linie weiter |

Alles wächst mit der Schrift, nur die Linie bleibt 1&#8239;px stark. In einem Fenster unter 20&#8239;rem Breite ist die Trefferfläche einer Zahl nur so breit und so hoch wie nötig. So passen mehrere Zahlen in eine Zeile, und das Kästchen wird nicht zu einem hohen Streifen.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | „Vorige Seite“ und „Nächste Seite“ sind unterstrichen wie Links im Text. Die Zahlen haben die Linkfarbe, aber keine Unterstreichung. Neben lauter unterstrichenen Zahlen fiele der Balken der aktuellen Seite kaum auf. |
| Zeiger darüber | Die Farbe ändert sich wie bei allen Links (siehe [Zustände des Links](/komponenten/link#zustande)), und eine Zahl wird unterstrichen. Im Kästchen behält die Zahl ihre Farbe. Stattdessen wird das Kästchen im hellen Modus dunkler und im dunklen heller. Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um die ganze Trefferfläche |
| Aktuelle Seite | Die Zahl steht in Semibold in der Farbe der Überschriften und hat einen Balken. |
| Aktuelle Seite im Kästchen | Die Zahl steht in Semibold und in Weiß auf dem Blau der Buttons, im dunklen Modus fast schwarz auf Hellblau. |
| Besucht | Sieht aus wie vor dem Besuch. So ist es in jeder Navigation. |
| Nicht verfügbar, schreibgeschützt | Gibt es nicht. Ein Link, der nirgendwohin führt, fehlt. |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><div class="stack"><ul class="link-list"><li><a href="/marke/symbole">Symbole</a></li><li><a href="/marke/sprache">Sprache und Ton</a></li></ul><nav class="pagination" aria-label="Bild: Seiten der Suchergebnisse"><a class="pagination-previous" href="/komponenten/pagination?seite=3">Vorige Seite</a><ul class="pagination-list"><li><a href="/komponenten/pagination?seite=1"><span class="visually-hidden">Seite </span>1</a></li><li><a class="demo-pointer" href="/komponenten/pagination?seite=2"><span class="visually-hidden">Seite </span>2</a></li><li><a class="demo-focus" href="/komponenten/pagination?seite=3"><span class="visually-hidden">Seite </span>3</a></li><li><a href="/komponenten/pagination?seite=4" aria-current="page"><span class="visually-hidden">Seite </span>4</a></li></ul></nav></div></div><figcaption class="example-caption">„2“ sieht aus wie unter dem Mauszeiger, „3“ hat den Fokus. „4“ ist die aktuelle Seite.</figcaption></figure>

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><nav class="demo-column stack pagination-current-in-box" aria-label="Bild: aktuelle Seite"><p class="example-side-title">Normal</p><ul class="pagination-list" role="list"><li><a href="/komponenten/pagination?seite=4" aria-current="page"><span class="visually-hidden">Seite </span>4</a></li></ul></nav><nav class="demo-column stack pagination-current-in-box" aria-label="Bild: aktuelle Seite unter dem Mauszeiger"><p class="example-side-title">Zeiger darüber</p><ul class="pagination-list" role="list"><li><a class="demo-pointer" href="/komponenten/pagination?seite=4" aria-current="page"><span class="visually-hidden">Seite </span>4</a></li></ul></nav><nav class="demo-column stack pagination-current-in-box" aria-label="Bild: aktuelle Seite mit dem Fokus"><p class="example-side-title">Fokus</p><ul class="pagination-list" role="list"><li><a class="demo-focus" href="/komponenten/pagination?seite=4" aria-current="page"><span class="visually-hidden">Seite </span>4</a></li></ul></nav></div></div><figcaption class="example-caption">Die aktuelle Seite im Kästchen: normal, unter dem Mauszeiger und mit dem Fokus.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind die Links und der Balken hellblau (Blau 300), und die Zahl der aktuellen Seite ist fast weiß (Neutral 50). Ein Kästchen hat dasselbe Hellblau, und die Zahl darin ist fast schwarz (Neutral 950).

In den Kontrastmodi von Windows haben Links und Symbole die Systemfarbe für Links, auch die Zahl der aktuellen Seite. Ihr Balken hat die Farbe für Text. Ein Kästchen bekommt die Hervorhebungsfarbe, und die Zahl darin steht in der Gegenfarbe dazu.

Auf Papier fehlt die Pagination, denn dort kann niemand klicken. Nur die Beispiele dieser Seite werden gedruckt.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Link: „Vorige Seite“, die Zahlen, „Nächste Seite“. Safari auf dem Mac braucht dafür eine [Einstellung für die Tabulatortaste](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac). |
| Eingabetaste | Folgt dem Link. |

- Jede Seite der Liste hat eine eigene Adresse, etwa `/kb?seite=5`. So kann man die Adresse verschicken, und der Button „Zurück“ führt auf die Seite, von der man gekommen ist.
- Eine neue Seite beginnt oben, wie nach jedem anderen Link.
- Filtert oder sortiert jemand die Liste, gilt das für alle Einträge, und die Liste beginnt wieder mit Seite 1. So ist es auch in einer [Data Table mit mehreren Seiten](/komponenten/data-table#mit-mehreren-seiten).
- Gibt es eine Seite nicht mehr, weil die Liste kürzer geworden ist, führt die alte Adresse zur ersten Seite.

## Barrierefreiheit

### Name, Rolle und Zustand

- Die Pagination ist ein `<nav>` mit einem Namen, der sagt, was auf den Seiten steht, etwa „Seiten der Suchergebnisse“. „Navigation“ sagen Screenreader selbst dazu.
- Vor jeder Zahl steht der versteckte Text „Seite“. Screenreader lesen also „Seite 4“ statt nur „4“.
- Die Zahl der aktuellen Seite ist ein Link mit `aria-current="page"`. NVDA sagt dazu „Aktuelle Seite“. So erfahren auch Menschen, die mit einem Screenreader nur die Links durchgehen, wo sie sind.
- Die Zahlen stehen in einer eigenen Liste. „…“ lesen Screenreader nicht vor, denn die Zahlen zeigen selbst, dass etwas fehlt.
- Der Titel der Seite nennt die Nummer: „Suchergebnisse, Seite 5 von 12“. Er steht im Tab des Browsers, und Screenreader lesen ihn zuerst vor, wenn der Browser die Seite lädt.
- Nach einem Seitenwechsel ohne Neuladen nennt auch die `<h1>` die Nummer. Denn dort steht dann der Fokus, und den neuen Titel lesen Screenreader nicht vor.

### Zielgröße

Die Trefferfläche jeder Zahl ist mindestens 44&#8239;×&#8239;44&#8239;px groß (Erfolgskriterium 2.5.5). Bis zur nächsten sind es 8&#8239;px. Kleine Zahlen, die eng beieinanderstehen, trifft man oft nicht.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Link `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktuelle Seite `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktuelle Seite `neutral-50` auf `neutral-950` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Balken `blue` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Zahl `neutral-0` im Kästchen `blue-700` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl `neutral-950` im Kästchen `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Kästchen `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Kästchen `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.2 Seite mit Titel versehen, 2.4.3 Fokus-Reihenfolge, 2.4.7 Fokus sichtbar, 2.4.8 Position, 2.4.9 Linkzweck (reiner Link), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.3 Konsistente Navigation, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Die beiden Links heißen „Vorige Seite“ und „Nächste Seite“, nicht nur „Zurück“ und „Weiter“. „Zurück“ heißt schon der Button des Browsers, und der führt oft woandershin.
- Über der Liste steht, wie viele Einträge sie hat und auf welcher Seite man ist: „112 Artikel, Seite 5 von 12“.
- Die besten Treffer stehen zuerst, damit die meisten Menschen nur die ersten Seiten brauchen.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Nächste Seite“ mit Symbol | Nur ein Winkel oder „»“ |
| Die aktuelle Seite in Semibold, mit einem Balken oder in einem Kästchen | Die aktuelle Seite nur in einer anderen Farbe |
| Auf der ganzen Website dieselbe Form | Ein Balken bei den Suchergebnissen, ein Kästchen im Archiv |
| Höchstens sieben Zahlen, mit Platz dazwischen | Zwölf kleine Zahlen dicht nebeneinander |
| Auf der ersten Seite fehlt „Vorige Seite“ | Ein grauer Link „Vorige Seite“, der nirgendwohin führt |
| Eine Liste mit 60 Einträgen auf einer Seite | Eine Liste mit 60 Einträgen auf sechs Seiten |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.pagination` | Auf `<nav>`: die Linie und die Anordnung der drei Teile, auf Papier unsichtbar |
| `.pagination-current-in-box` | Zusatz an `.pagination`: Die Zahl der aktuellen Seite steht in einem gefüllten Kästchen statt über einem Balken. |
| `aria-label` | Der Name der Navigation, etwa „Seiten der Suchergebnisse“ |
| `.pagination-previous`, `.pagination-next` | Auf den Links „Vorige Seite“ und „Nächste Seite“. Das CSS zeichnet ihre Symbole. |
| `.pagination-list` | Auf `<ul>`: die Zahlen in einer Reihe |
| `.pagination-gap` | Auf dem `<li>` mit „…“, zusammen mit `aria-hidden="true"` |
| `aria-current="page"` | Auf dem Link zur aktuellen Seite: Semibold und der Balken oder das Kästchen |

```html
<nav class="pagination"
  aria-label="Seiten der Suchergebnisse">
  <a class="pagination-previous"
    href="?seite=4">Vorige Seite</a>
  <ul class="pagination-list">
    <li>
      <a href="?seite=1"><span
        class="visually-hidden">Seite </span>1</a>
    </li>
    <li class="pagination-gap" aria-hidden="true">…</li>
    <li>
      <a href="?seite=4"><span
        class="visually-hidden">Seite </span>4</a>
    </li>
    <li>
      <a href="?seite=5" aria-current="page"><span
        class="visually-hidden">Seite </span>5</a>
    </li>
    <li>
      <a href="?seite=6"><span
        class="visually-hidden">Seite </span>6</a>
    </li>
    <li class="pagination-gap" aria-hidden="true">…</li>
    <li>
      <a href="?seite=12"><span
        class="visually-hidden">Seite </span>12</a>
    </li>
  </ul>
  <a class="pagination-next"
    href="?seite=6">Nächste Seite</a>
</nav>
```

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfPagination`

```vue-html
<DbfPagination
  label="Seiten der Suchergebnisse"
  :page="5"
  :pages="12"
  :to="(page) => `/kb?seite=${page}`" />
```

```ts
const {
  label,
  page,
  pages,
  to,
  currentInBox = false,
} = defineProps<{
  label: string
  page: number
  pages: number
  to: (page: number) => string
  currentInBox?: boolean
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop | `string` | – | Pflicht. Der Name der Navigation für Screenreader: was auf den Seiten steht, etwa „Seiten der Suchergebnisse“ |
| `page` | Prop | `number` | – | Pflicht. Die Nummer der aktuellen Seite. Die erste ist `1`. |
| `pages` | Prop | `number` | – | Pflicht. Die Zahl der Seiten. Bei einer einzigen rendert die Komponente nichts. |
| `to` | Prop | `(page: number) => string` | – | Pflicht. Eine Funktion, die zu einer Nummer die Adresse der Seite liefert |
| `currentInBox` | Prop | `boolean` | `false` | Mit `true` steht die Zahl der aktuellen Seite in einem gefüllten Kästchen statt über einem Balken. |

Die Komponente entscheidet selbst, welche Zahlen zu sehen sind. Die Links rendert [`DbfLink`](/komponenten/link#schnittstelle-vue-und-nuxt). Nach einem Seitenwechsel ohne Neuladen steht der Fokus auf der `<h1>` der neuen Seite, wie nach einem Link in [`DbfNavigation`](/komponenten/navigation#schnittstelle-vue-und-nuxt).

Liegt `page` nicht zwischen 1 und `pages`, warnt die Komponente beim Entwickeln.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Links, auch unter dem Zeiger |
| `--dbf-link-underline`, `--dbf-link-underline-hover`, `--dbf-link-underline-offset` | Unterstreichung der Links |
| `--dbf-color-role-heading` | Aktuelle Seite |
| `--dbf-color-role-ornament`, `--dbf-border-accent` | Farbe und Stärke des Balkens |
| `--dbf-color-role-selected`, `--dbf-color-role-selected-hover`, `--dbf-color-role-on-selected` | Kästchen, auch unter dem Zeiger, und die Zahl darin |
| `--dbf-color-role-text` | „…“ |
| `--dbf-color-role-border` | Linie |
| `--dbf-target-web`, `--dbf-target-web-floor` | Mindestgröße der Trefferflächen; die zweite für Zahlen in einem Fenster unter 20&#8239;rem |
| `--dbf-text-measure-reading` | Größte Breite |
| `--dbf-container-pagination-row` | Breite, ab der die drei Teile nebeneinanderstehen, 38&#8239;rem |
| `--dbf-icon-scale-default`, `icon-back`, `icon-forward` | Größe und Form der Symbole |

## Verwandte Komponenten

- [Navigation](/komponenten/navigation) – führt zu den Bereichen einer Website
- [Breadcrumbs](/komponenten/breadcrumbs){lang=en} – zeigen, wo eine Seite in der Website liegt
- [Link](/komponenten/link) – ein einzelner Link im Text und die Linkliste
- [Data Table](/komponenten/data-table){lang=en} – eine Tabelle zum Sortieren und Filtern, auch mit mehreren Seiten
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Pagination](https://design-system.service.gov.uk/components/pagination/){lang=en} – für Listen, bei denen die meisten nur die ersten Seiten brauchen; welche Zahlen zu sehen sind; die aktuelle Seite in einem gefüllten Kästchen; nie von selbst nachladen; nach dem Filtern zurück zur ersten Seite.
- Nielsen (2013): [Users’ Pagination Preferences and “View All”](https://www.nngroup.com/articles/item-list-view-all/){lang=en}. <span lang="en">Nielsen Norman Group</span> – die Möglichkeit, alle Einträge auf einer Seite zu sehen, half manchen und störte niemanden. Als Grenze nennt der Autor etwa 100 Einträge.
- Holst (2016): [Infinite Scrolling, Pagination Or “Load More” Buttons?](https://www.smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons/){lang=en} <span lang="en">Smashing Magazine</span> – Tests des Baymard Institute mit Online-Shops: fast alle blätterten mit „Vorige“ und „Nächste“. Ein Button „Mehr laden“ schnitt dort besser ab als eine Pagination, aber nur, wenn „Zurück“ danach an dieselbe Stelle der Liste führt. Auf mehr als 90&#8239;% der untersuchten Websites mit einem solchen Button war das nicht so.
- Neusesser (2022): [Infinite Scrolling: When to Use It, When to Avoid It](https://www.nngroup.com/articles/infinite-scrolling-tips/){lang=en}. <span lang="en">Nielsen Norman Group</span> – ungeeignet, wenn viele Menschen mit Einschränkungen die Website besuchen.
- W3C (2026): [Pagination - W3C Design System](https://design-system.w3.org/components/pagination.html){lang=en} – ein benanntes `<nav>`, eine Liste und `aria-current`. Auch die aktuelle Seite ist ein Link, damit Menschen mit Screenreader sie finden.
- NV Access (2026): [Deutsche Übersetzung von NVDA](https://github.com/nvaccess/nvda/blob/master/source/locale/de/LC_MESSAGES/nvda.po) – mit den Wörtern „Aktuelle Seite“.
