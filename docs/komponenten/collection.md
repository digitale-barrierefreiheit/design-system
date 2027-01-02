---
title: Collection
description: Eine Collection ist eine Liste von Einträgen einer Art, etwa Beiträgen, Terminen oder Projekten. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Collection</span>

<p class="lead">Eine Collection ist eine Liste von Einträgen einer Art, etwa Beiträgen, Terminen oder Projekten. Jeder Eintrag sagt kurz, worum es geht, und führt zu einer eigenen Seite.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage vp-raw"><!-- picture: three-posts --></div><figcaption class="example-caption">Drei Beiträge, jeder mit Bild, Titel und zwei Angaben.<span class="example-on-screen"> Die Titel führen zu Musterseiten.</span></figcaption></figure>

So sieht eine Collection auf ganzen Seiten aus: [Muster einer Beitragsliste](/muster/beitraege), [Muster einer Terminliste](/muster/termine), [Muster einer Projektliste](/muster/projekte).

## Wann verwenden

- Für Inhalte, zu denen immer wieder etwas dazukommt: Beiträge, Termine, Projekte
- Wenn man viele Einträge überfliegt, um einen zu finden. In der Liste beginnen alle Titel auf derselben Linie. Deshalb findet das Auge sie schneller als in Cards (Laubheimer 2016).
- Auch für eine kleine Auswahl, etwa die nächsten Termine auf einer Startseite

## Wann nicht verwenden

- Für zwei bis sechs Seiten, die je ein eigenes Thema vorstellen: Nimm [Cards](/komponenten/card).
- Für viele Links mit je einem kurzen Satz, etwa alle Themen eines Bereichs: Nimm das [Verzeichnis](/digital/bausteine#verzeichnis-entry-list).
- Für Links, die keine Erklärung brauchen: Nimm eine [Linkliste](/komponenten/link#linkliste).
- Für Datensätze, die man filtert, sortiert oder gemeinsam bearbeitet: Nimm eine [Data Table](/komponenten/data-table).

## Anatomie

1. Titel (<span lang="en">title</span>): eine Überschrift und der einzige Link des Eintrags
2. Satz (<span lang="en">summary</span>): worum es auf der Seite geht
3. Angaben (<span lang="en">facts</span>): eine ruhige Zeile. Bei Beiträgen nennt sie Datum und Thema, bei Terminen Uhrzeit, Ort und was die Teilnahme leichter macht.
4. Bild (<span lang="en">picture</span>) oder Datum (<span lang="en">date</span>): steht vor den Wörtern
5. Linie (<span lang="en">line</span>): trennt zwei Einträge

## Varianten

Eine Collection steht auf dem Hintergrund der Seite oder auf dem ruhigen Band, nicht auf dem betonten.

### Mit Bildern {#mit-bildern}

Für Beiträge ist das die übliche Form, wie im Beispiel oben. Jeder Eintrag braucht dafür ein eigenes Bild, das etwas vom Thema zeigt. Hat einer keines, lässt du die Bilder bei allen weg. Eine Ausnahme sind Nachrichten in einer App für Android oder iOS: Dort hat nur die neueste ein Bild.

### Der neueste Eintrag groß {#grosser-eintrag}

<figure class="example"><div class="example-stage" inert><div class="demo-wide-page" style="--dbf-demo-width: 70rem"><!-- picture: large-post-and-another --></div></div><figcaption class="example-caption">Der erste Eintrag mit großem Bild, der nächste mit kleinem. Das Beispiel ist verkleinert.</figcaption></figure>

Der erste Eintrag einer Liste mit Bildern kann groß sein. Das passt, wenn selten etwas dazukommt und der neueste Beitrag eine Weile vorn bleibt. Dagegen spricht: Die anderen Beiträge rücken nach unten. Oft sieht man sie erst, wenn man scrollt.

### Nach Datum {#nach-datum}

<figure class="example"><div class="example-stage vp-raw"><!-- picture: two-events --></div><figcaption class="example-caption">Zwei erfundene Termine mit dem Tag als großer Zahl.<span class="example-on-screen"> Die Titel führen zu Musterseiten.</span></figcaption></figure>

Bei Terminen entscheidet zuerst der Tag. Deshalb steht er als große Zahl vor dem Titel, mit Monat und Wochentag in Worten. Das Jahr nennt die Überschrift über der Liste, etwa „April 2027“. Gibt es keine solche Überschrift, steht das Jahr bei den Angaben, wenn es nicht das laufende ist.

Für Beiträge ist diese Form nicht gedacht. Ihr Datum sagt nur, wann etwas erschienen ist, und gehört zu den Angaben.

### Nur mit Wörtern {#nur-mit-woertern}

Ohne Bild und Datum besteht ein Eintrag aus Titel, Satz und Angaben. So stehen Projekte. Ihre Angaben beginnen mit dem Stand, etwa „läuft seit Oktober 2026“. Auch Beiträge stehen so, wenn sie nur einen Teil der Seite einnehmen, etwa neben einer Überschrift auf einer Startseite. Für Bilder mit Sätzen wäre die Liste dort zu schmal.

### Als Cards {#als-cards}

Beiträge können auch als [Cards mit Bild](/komponenten/card#mit-bild) stehen. Das passt zu wenigen Beiträgen, deren Bilder viel erzählen. Dagegen spricht: In Cards überfliegt man die Titel langsamer. Und sie zeigen nicht, was jemand schon gelesen hat.

### In einem schmalen Fenster {#schmales-fenster}

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column demo-column-phone"><p class="example-side-title">Mit Bildern</p><!-- picture: two-posts --></div><div class="demo-column demo-column-phone"><p class="example-side-title">Nach Datum</p><!-- picture: two-events --></div></div></div><figcaption class="example-caption">Dieselben Listen, so schmal wie auf einem kleinen Smartphone.</figcaption></figure>

- Ist eine Liste mit Bildern schmaler als 38&#8239;rem, wird das Bild kleiner, und der Satz fehlt. Er steht wörtlich am Anfang der Seite, zu der der Titel führt. So geht nichts verloren.
- Ist eine Liste nach Datum schmaler als 30&#8239;rem, steht das Datum in einer Zeile über dem Titel.
- Ist eine Liste mit Bildern schmaler als 16&#8239;rem, steht das Bild über dem Titel, etwa auf einem Smartphone mit deutlich größerer Schrift. Neben dem Bild wäre dort kein Platz für lange Wörter.

Es zählt die Breite der Liste, nicht die des Fensters.

## Größen und Abstände

| Maß | In einer breiten Liste | Auf dem Smartphone |
| --- | --- | --- |
| Schrift des Titels | 28&#8239;px, Bold | 22&#8239;px, Bold |
| Schrift von Satz und Angaben | 18 und 16&#8239;px | 18 und 16&#8239;px |
| Bild | 224&#8239;×&#8239;126&#8239;px | 104&#8239;×&#8239;59&#8239;px |
| Abstand zwischen Bild und Wörtern | 40&#8239;px | 16&#8239;px |
| Schrift des Tages | 70&#8239;px | 44&#8239;px |
| Abstand von Linie zu Eintrag | 28&#8239;px | 28&#8239;px |

Alle Bilder haben das Format 16&#8239;:&#8239;9. Andere beschneidet die Collection an den Rändern. Satz und Angaben werden höchstens so breit wie die Lesebreite, etwa 70 Zeichen.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Der Titel ist unterstrichen und hat die Farbe von Links. |
| Zeiger darüber | Der Titel wird dunkler, im dunklen Modus weiß, und seine Unterstreichung kräftiger. Das geschieht auch, wenn der Zeiger auf dem Bild steht. |
| Fokus | Ein Fokusrahmen liegt um den ganzen Titel. |
| Besucht | Der Titel hat ein gedämpftes Blau. So sieht man, welche Einträge man schon geöffnet hat. |

<figure class="example example-screen-only"><div class="example-stage" inert><ul class="collection" role="list"><li class="collection-item"><h3 class="collection-title"><a class="demo-new" href="/muster/beitraege/wer-hilft">Wer hilft beim Abbau von Barrieren?</a></h3><ul class="facts" role="list"><li><time datetime="2026-11-03">3. November 2026</time></li><li>Beratung</li></ul></li><li class="collection-item"><h3 class="collection-title"><a class="demo-new demo-pointer" href="/muster/beitraege/overlay-tools">Overlay-Tools sind keine Lösung</a></h3><ul class="facts" role="list"><li><time datetime="2026-12-12">12. Dezember 2026</time></li><li>Technik</li></ul></li><li class="collection-item"><h3 class="collection-title"><a class="demo-new demo-focus" href="/muster/beitraege/anmelden-ohne-raetsel">Anmelden ohne Rätsel</a></h3><ul class="facts" role="list"><li><time datetime="2026-09-02">2. September 2026</time></li><li>Technik</li></ul></li><li class="collection-item"><h3 class="collection-title"><a class="demo-visited" href="/muster/beitraege/wo-haelt-mein-zug">Wo hält mein Zug?</a></h3><ul class="facts" role="list"><li><time datetime="2026-07-04">4. Juli 2026</time></li><li>Alltag</li></ul></li></ul></div><figcaption class="example-caption">Vier Einträge nur mit Wörtern: normal, unter dem Mauszeiger, mit dem Fokus und besucht.<span class="example-in-contrast-theme"> Im Kontrastmodus sind besuchte Titel nicht zu erkennen.</span></figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus sind die Titel hellblau. Die Bilder bleiben, wie sie sind.
- Wer mehr Kontrast einstellt, sieht deutlichere Linien.
- In den Kontrastmodi von Windows nehmen die Titel die Farbe des Systems für Links an.
- Auf Papier hat jeder Eintrag Bild und Satz, auch wenn jemand vom Smartphone druckt. Kein Eintrag bricht über zwei Seiten um.

## Verhalten

- Ein Klick auf den Titel oder auf das Bild öffnet die Seite des Eintrags. Satz und Angaben sind kein Link: So kann man sie markieren und kopieren.
- Die Tabulatortaste hält einmal pro Eintrag, am Titel.
- Auf einer Website folgt nach etwa zehn Einträgen eine [Pagination](/komponenten/pagination). Von selbst lädt die Liste nichts nach.

## Barrierefreiheit

### Name, Rolle und Zustand

- Die Liste ist eine `<ul>` mit `role="list"`. So sagen Screenreader, wie viele Einträge sie hat, auch VoiceOver in Safari.
- Jeder Titel ist eine Überschrift, eine Ebene unter der Überschrift über der Liste. In einer Umfrage sagten zwei von drei Menschen mit Screenreader: Suchen sie etwas auf einer langen Seite, gehen sie zuerst durch die Überschriften (WebAIM 2026).
- Im HTML steht der Titel zuerst, danach Datum, Satz und Angaben. Wer zu einem Titel springt, hört danach alles, was zu ihm gehört.
- Das Bild hat einen leeren Alternativtext und keinen eigenen Link. Sonst hörte man jedes Ziel zweimal.
- Screenreader lesen das Datum eines Termins am Stück vor: „Samstag, 24.&nbsp;April“. Die große Zahl, der Monat und der Wochentag sind einzeln vor ihnen verborgen.
- Das `<time>` nennt Programmen den Tag mit Jahr und Uhrzeit.

### Zielgröße

Jeder Titel ist eine Trefferfläche von mindestens 44&#8239;px Höhe, auch wenn er nur eine Zeile hat. Das Bild vergrößert sie.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Titel `blue-700` auf `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel unter dem Mauszeiger, Tag und Monat `blue-800` auf `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Besuchter Titel `blue-muted-700` auf `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Angaben `neutral-700` auf `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel unter dem Mauszeiger `neutral-0` auf `neutral-950` | dunkel | 17,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Tag und Monat `neutral-50` auf `neutral-950` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Besuchter Titel `blue-muted-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Angaben `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

Die Linien zwischen den Einträgen ordnen nur. Man versteht die Liste auch ohne sie, deshalb brauchen sie keinen Mindestkontrast.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.1.1 Nicht-Text-Inhalt, 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.12 Textabstand, 2.4.4 Linkzweck (im Kontext), 2.4.6 Überschriften und Beschriftungen, 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert).

## Inhaltliche Richtlinien

- Beiträge beginnen mit dem neuesten, Termine mit dem nächsten, Projekte mit denen, die gerade laufen.
- Der Titel sagt für sich allein, worum es geht. Viele lesen nur ihn.
- Der Satz sagt mehr als der Titel. Du nimmst den ersten Satz der Seite, zu der der Titel führt, Wort für Wort.
- Schreib jedes Datum aus: „12.&nbsp;Dezember 2026“. „Vor drei Tagen“ stimmt auf einem Ausdruck schon bald nicht mehr.
- Beiträge haben höchstens drei Angaben. Bei Terminen kommt dazu, was die Teilnahme leichter macht, etwa „Gebärdensprache“.
- Was sich geändert hat, steht als [Badge](/komponenten/badge) hinter dem Titel: „Abgesagt“ oder „Ausgebucht“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Overlay-Tools sind keine Lösung“ ist Titel und Link | „Weiterlesen“ unter jedem Eintrag |
| „12.&nbsp;Dezember 2026“ | „vor drei Tagen“ |
| Alle Einträge haben ein Bild oder keiner | Eine graue Fläche, wo ein Bild fehlt |
| Eine Zeichnung, die etwas vom Thema zeigt | Dasselbe Bild bei mehreren Einträgen |
| „Abgesagt“ hinter dem Titel des Termins | Der Termin verschwindet ohne ein Wort |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse | Element | Wirkung |
| --- | --- | --- |
| `.collection` | `<ul role="list">` | Die Liste. Ihre eigene Breite entscheidet, wie ein Eintrag aussieht. |
| `.collection-item` | `<li>` | Ein Eintrag |
| `.collection-title` | `<h2>` bis `<h4>` | Der Titel mit dem einzigen Link des Eintrags |
| `.facts` | `<ul role="list">` | Angaben in einer ruhigen Zeile, auf Wunsch mit einem Symbol davor |
| `.collection-with-pictures` | mit `.collection` | Eine Liste mit Bildern |
| `.collection-picture` | `<img alt="">` | Das Bild, im HTML nach allem anderen. Hat es für den dunklen Modus eine eigene Fassung, steht die Klasse an einem `<div>` um beide Bilder. Sie tragen dann `.in-light-mode` und `.in-dark-mode`. |
| `.collection-item-large` | mit `.collection-item` | Der erste Eintrag mit großem Bild |
| `.collection-by-date` | mit `.collection` | Eine Liste nach Datum |
| `.collection-date` | `<p>` | Das Datum vor dem Titel |
| `.calendar-day` | `<time>` | Der Tag mit `.calendar-number`, `.calendar-month` und `.calendar-weekday`, davor das ganze Datum für Screenreader |

```html
<ul class="collection collection-with-pictures" role="list">
  <li class="collection-item">
    <h2 class="collection-title">
      <a href="/beitraege/overlay-tools">Overlay-Tools sind keine Lösung</a>
    </h2>
    <p>
      Sie wirken auf den ersten Blick hilfreich – doch sie
      schaffen keine echte Barrierefreiheit und können bestehende
      Probleme sogar verschärfen.
    </p>
    <ul class="facts" role="list">
      <li><time datetime="2026-12-12">12. Dezember 2026</time></li>
      <li>Technik</li>
    </ul>
    <img
      class="collection-picture"
      src="/pictures/drawings/website-check.svg"
      alt=""
      width="1600"
      height="900">
  </li>
  <!-- weitere Beiträge -->
</ul>
```

```html
<ul class="collection collection-by-date" role="list">
  <li class="collection-item">
    <h3 class="collection-title">
      <a href="/termine/offenes-treffen">Offenes Treffen</a>
    </h3>
    <p class="collection-date">
      <time class="calendar-day" datetime="2027-04-24T10:00+02:00">
        <span class="visually-hidden">Samstag, 24. April</span>
        <span class="calendar-number" aria-hidden="true">24.</span>
        <span class="calendar-month" aria-hidden="true">April</span>
        <span class="calendar-weekday" aria-hidden="true">Samstag</span>
      </time>
    </p>
    <p>Lern den Verein kennen und bring deine Fragen mit.</p>
    <ul class="facts" role="list">
      <li>
        <span class="icon icon-time" aria-hidden="true"></span>10 bis 13&nbsp;Uhr
      </li>
      <li>
        <span class="icon icon-location" aria-hidden="true"></span>Bücherei Musterstadt
      </li>
      <li>
        <span class="icon icon-accessibility" aria-hidden="true"></span>ohne Stufen erreichbar
      </li>
    </ul>
  </li>
  <!-- weitere Termine -->
</ul>
```

Auf einem Smartphone macht das CSS aus dem Datum eine Zeile: „24.&nbsp;April, Samstag“. Das Komma setzt es selbst.

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfCollection` und `DbfCollectionItem`

```vue-html
<DbfCollection type="pictures">
  <DbfCollectionItem
    v-for="post in posts"
    :key="post.path"
    :to="post.path"
    :heading-level="2"
    :image="post.image">
    <template #title>{{ post.title }}</template>
    {{ post.summary }}
    <template #facts>
      <li>
        <time :datetime="post.date">{{ post.day }}</time>
      </li>
      <li>{{ post.topic }}</li>
    </template>
  </DbfCollectionItem>
</DbfCollection>

<DbfCollection type="date">
  <DbfCollectionItem
    to="/termine/offenes-treffen"
    :heading-level="3"
    date="2027-04-24T10:00+02:00">
    <template #title>Offenes Treffen</template>
    Lern den Verein kennen und bring deine Fragen mit.
    <template #facts>
      <li>
        <span class="icon icon-time" aria-hidden="true"></span>10
        bis 13&nbsp;Uhr
      </li>
      …
    </template>
  </DbfCollectionItem>
</DbfCollection>
```

```ts
// DbfCollection
const { type = 'text' } = defineProps<{
  type?: 'text' | 'pictures' | 'date'
}>()

defineSlots<{ default(): unknown }>()

// DbfCollectionItem
const {
  to,
  headingLevel,
  image,
  date,
  large = false,
  signInRequired = false,
} = defineProps<{
  to: string
  headingLevel: 2 | 3 | 4
  image?: { src: string; width: number; height: number }
  date?: string
  large?: boolean
  signInRequired?: boolean
}>()

defineSlots<{
  title(): unknown
  default?(): unknown
  facts?(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `type` | Prop der Liste | `'text' \| 'pictures' \| 'date'` | `'text'` | Nur Wörter, mit Bildern oder nach Datum |
| `default` | Slot der Liste | – | – | Die Einträge |
| `to` | Prop | `string` | – | Pflicht. Die Seite, zu der Titel und Bild führen |
| `headingLevel` | Prop | `2 \| 3 \| 4` | – | Pflicht. Ebene des Titels, eine unter der Überschrift über der Liste |
| `image` | Prop | `{ src: string; width: number; height: number }` | – | Das Bild, nur mit `type="pictures"` |
| `date` | Prop | `string` | – | Der Tag, nur mit `type="date"`, geschrieben wie im `datetime` eines `<time>` |
| `large` | Prop | `boolean` | `false` | Macht den ersten Eintrag groß, nur mit `type="pictures"` |
| `signInRequired` | Prop | `boolean` | `false` | Ein Ziel in einem geschützten Bereich, wie bei `DbfLink` |
| `title` | Slot | – | – | Pflicht. Der Titel ohne Link, auf Wunsch mit einem `DbfBadge` |
| `default` | Slot | – | – | Der Satz |
| `facts` | Slot | – | – | Die Angaben, jede in einem `<li>` |

`DbfCollectionItem` schreibt Tag, Monat und Wochentag selbst, in der Sprache der Seite, auch das ganze Datum für Screenreader. Es zeigt den Tag, der in `date` steht, auch wenn das Gerät in einer anderen Zeitzone ist. Beim Entwickeln warnt `DbfCollection`, wenn einem Eintrag das `image` oder das `date` fehlt, das ihr `type` verlangt. Sie warnt auch, wenn `large` nicht beim ersten Eintrag steht.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfCollectionItem(
    title: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    text: String? = null,
    facts: List<String> = emptyList(),
    image: Painter? = null,
    date: LocalDate? = null,
    large: Boolean = false,
)
```

```kotlin
LazyColumn {
    items(events, key = { it.id }) { event ->
        DbfCollectionItem(
            title = event.title,
            onClick = { navController.navigate(event) },
            date = event.date,
            text = event.summary,
            facts = event.facts,
        )
    }
}
```

- In der App ist die ganze Zeile die Trefferfläche, wie in jeder Liste von Android. Sie ist mindestens 48&#8239;dp hoch.
- Grundlage ist `ListItem` aus Material&nbsp;3, mit Bild oder Datum in `leadingContent`. Unter jeder Zeile steht ein `HorizontalDivider` in der Farbe `border`.
- TalkBack liest eine Zeile als ein Element: Titel, Datum, Satz und Angaben, in dieser Reihenfolge. Das Bild hat keine Beschreibung.
- Am Ende jeder Zeile steht das Symbol „Weiter“ (`trailingContent`). Es zeigt, dass die Zeile zu einer anderen Seite der App führt.
- Neben einem Bild fehlt der Satz auf einem Smartphone auch in der App.
- Bei Nachrichten hat nur die neueste ein Bild, und zwar ein großes (`large = true`). In einem Fenster unter 480&#8239;dp Höhe fehlt es. Das Datum einer Nachricht steht in `facts`, denn `date` ist der große Tag eines Termins.
- Auch die Zeilen der Einstellungen sind so gebaut. Was gerade gilt, etwa „Aus“, steht in `facts`.
- Ganze Seiten mit solchen Zeilen zeigt [App auf dem Smartphone](/layouts/app-auf-dem-smartphone).

## Schnittstelle: SwiftUI

```swift
public struct DbfCollectionItem: View {
    public init(
        _ title: LocalizedStringKey,
        text: LocalizedStringKey? = nil,
        facts: [LocalizedStringKey] = [],
        image: Image? = nil,
        date: Date? = nil,
        isLarge: Bool = false
    )
}
```

```swift
List(events) { event in
    NavigationLink(value: event) {
        DbfCollectionItem(
            event.title,
            text: event.summary,
            facts: event.facts,
            date: event.date
        )
    }
}
.listStyle(.plain)
```

- Die Zeile steht in einem `NavigationLink` einer `List`. Den Winkel am Ende und die Linie zwischen zwei Zeilen zeichnet das System.
- VoiceOver liest eine Zeile als ein Element (`.accessibilityElement(children: .combine)`), mit dem Titel zuerst.
- Mit großen Textgrößen (`dynamicTypeSize.isAccessibilitySize`) stehen Bild und Datum über dem Titel.
- Bei Nachrichten hat nur die neueste ein Bild, mit `isLarge: true`. In einem niedrigen Fenster (`verticalSizeClass == .compact`) fehlt es.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover`, `--dbf-color-role-link-visited` | Titel: normal, unter dem Mauszeiger und besucht |
| `--dbf-color-role-heading`, `--dbf-color-role-text`, `--dbf-color-role-text-muted` | Tag und Monat, Satz, Angaben |
| `--dbf-color-role-border` | Linien zwischen den Einträgen |
| `--dbf-text-size-h3`, `--dbf-text-size-lead` | Schrift des Titels in einer breiten und in einer schmalen Liste |
| `--dbf-text-size-min-figure` | Schrift des Tages in einer schmalen Liste |
| `--dbf-container-collection-beside`, `--dbf-container-collection-picture`, `--dbf-container-collection-large` | Breiten der Liste, ab denen ein kleines Bild, eines mit Satz und ein großes neben den Wörtern stehen: 16, 38 und 48&#8239;rem |
| `--dbf-container-collection-date` | Breite der Liste, ab der das Datum neben den Wörtern steht: 30&#8239;rem |
| `--dbf-target-web` | Mindesthöhe der Trefferfläche, 44&#8239;px |
| `--dbf-text-measure-reading` | Lesebreite von Satz und Angaben |

## Verwandte Komponenten

- [Card](/komponenten/card){lang=en} – für zwei bis sechs Seiten mit verschiedenen Themen
- [Pagination](/komponenten/pagination) – führt durch lange Listen
- [Badge](/komponenten/badge){lang=en} – „Abgesagt“ oder „Ausgebucht“ hinter dem Titel
- [Data Table](/komponenten/data-table){lang=en} – zum Filtern, Sortieren und Bearbeiten
- [Beiträge](/layouts/beitraege), [Termine](/layouts/termine), [Projekte](/layouts/projekte) und [App auf dem Smartphone](/layouts/app-auf-dem-smartphone) – ganze Seiten mit einer Collection
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Laubheimer (2016): [Cards: UI-Component Definition](https://www.nngroup.com/articles/cards-component/){lang=en}. <span lang="en">Nielsen Norman Group</span> – eine Liste überfliegt man leichter als Cards, weil alles an festen Stellen steht.
- W3C (2026): [Understanding Success Criterion 1.4.10: Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html){lang=en} – Text darf in einem schmalen Fenster fehlen, wenn ein Link zu ihm führt.
- WebAIM (2026): [Screen Reader User Survey #11 Results](https://webaim.org/projects/screenreadersurvey11/){lang=en} – 67,8&#8239;% gehen zuerst durch die Überschriften.

Die Zeichnungen auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) gemacht.
