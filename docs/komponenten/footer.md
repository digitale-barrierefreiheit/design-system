---
title: Footer
description: Der Fuß einer Website mit Kontakt, Hilfen und rechtlichen Links. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">Footer</span>

<p class="lead">Ein Footer ist der Fuß einer Website. Er steht unten auf jeder Seite und sagt, wer für die Website verantwortlich ist und wie man den Verein erreicht.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div class="demo-wide-page" style="--dbf-demo-width: 64rem"><!-- picture: footer --></div></div><figcaption class="example-caption">Der Footer in einem breiten Fenster: vorn der Kontakt, daneben zwei Gruppen mit Links, darunter zwei Reihen.</figcaption></figure>

Im [Muster einer Textseite](/muster/barriere-melden) siehst du den Footer am Ende einer ganzen Seite.

## Wann verwenden

- Auf jeder Seite einer Website des Vereins, immer mit denselben Links in derselben Reihenfolge
- Auch auf einer [Landingpage](/layouts/landingpage): Wer spendet oder Mitglied wird, will wissen, wer dahintersteht.

## Wann nicht verwenden

- Eine App im Browser hat einen [App Frame](/komponenten/app-frame). Er hat am Ende nur eine schmale Zeile mit Hilfe, Barrierefreiheit, Impressum und Datenschutz.
- In Apps für Android und iOS gibt es keinen Footer. Impressum, Datenschutz und Barrierefreiheit stehen dort in den Einstellungen.
- Was man für eine Seite braucht, steht nicht nur im Footer. Fragen zu einem Termin beantwortet die Seite dieses Termins.

## Anatomie

Ein Footer hat vier Teile:

1. Kontakt (<span lang="en">contact</span>): unser Logo, unser Leitsatz, die Anschrift, Telefon und E-Mail. Telefonnummer und E-Mail-Adresse stehen als Text da, damit man sie abschreiben und vorlesen kann.
2. Gruppen (<span lang="en">groups</span>): höchstens zwei [Navigationen](/komponenten/navigation) mit einer Überschrift. Eine führt zum Verein, die andere zu Hilfen.
3. Apps und Kanäle (<span lang="en">channels</span>): eine Reihe mit Links zu anderen Websites
4. Rechtliches (<span lang="en">legal links</span>): eine Reihe mit Impressum, Datenschutz, der Erklärung zur Barrierefreiheit und einer Übersicht aller Seiten

## Varianten

Den Footer gibt es in einer Form. Eine kleine Website kann die Gruppen und die Reihe mit den Kanälen weglassen. Kontakt und Rechtliches stehen immer da.

### Schmales Fenster

Ist der Footer schmaler als 40&#8239;rem, steht der Kontakt über den Gruppen. Die Gruppen stehen nebeneinander, solange beide Platz haben. Die kleinen Links der beiden Reihen laufen in der nächsten Zeile weiter. Untereinander würden sie ein halbes Smartphone füllen.

<figure class="example"><div class="example-stage" inert><div class="demo-page-on-phone" style="--dbf-demo-share: 0.6"><!-- picture: footer --></div></div><figcaption class="example-caption">Der Footer auf einem Smartphone, verkleinert.</figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite, ab der Kontakt und Gruppen nebeneinanderstehen | 40&#8239;rem, also 640&#8239;px bei normaler Schrift |
| Logo | 240&#8239;px breit |
| Leitsatz | 22&#8239;px Schrift, Semibold |
| Links einer Gruppe | 18&#8239;px Schrift, 44&#8239;px hoch |
| Links einer Reihe | 16&#8239;px Schrift, 48&#8239;px hoch, 8&#8239;px Abstand zum nächsten, 16&#8239;px zur nächsten Zeile |
| Abstand über und unter dem Inhalt | 56&#8239;px |

Links und rechts bleibt so viel Rand wie auf der ganzen Seite (siehe [Breiten und Abstände](/layouts/website#breiten-und-abstande)).

## Zustände

Die Links in den Gruppen sind nicht unterstrichen, die in den Reihen schon (siehe [Zustände der Navigation](/komponenten/navigation#zustande)). Der Link zur aktuellen Seite trägt einen gelben Balken. Bereiche, in denen die Seite nur liegt, markiert der Footer nicht. Das macht schon der [Header](/komponenten/header).

### Dunkler Modus, Kontrastmodi und Druck

Der Footer ist in beiden Modi dunkelblau, im dunklen Modus etwas dunkler. Deshalb zeigt er in beiden Modi das [Logo für dunkle Flächen](/marke/logo).

In den Kontrastmodi von Windows fällt die Fläche weg. Dann trennt eine Linie den Footer vom Inhalt. In einem hellen Kontrastdesign erscheint das Logo für helle Flächen.

Auf Papier bleibt nur der Kontakt, in dunkler Schrift auf Weiß. So steht auf jedem Ausdruck, von wem er kommt.

## Verhalten

Der Footer steht am Ende des Inhalts und bleibt nie am Rand des Fensters stehen. Ist eine Seite kürzer als das Fenster, reicht die Fläche des Footers bis an den unteren Rand des Fensters.

Direkt über dem Footer steht nie ein [betontes Band](/digital/bausteine#band-band-band-calm-band-emphasis-band-without-ring). Beide sind dunkelblau, und niemand sähe, wo der Inhalt aufhört. Dasselbe gilt für verbundene betonte Cards.

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Footer ist ein `<footer>` nach dem `<main>`, nicht darin. Screenreader kennen ihn als eigenen Bereich, zu dem man springen kann.
- Jede Gruppe und jede Reihe ist ein `<nav>` mit eigenem Namen: „Verein“, „Hilfen“, „Unsere Apps und Kanäle“ und „Rechtliches“. Kein Name kommt auch im Header vor.
- Telefon, E-Mail und „Barriere melden“ stehen auf jeder Seite an derselben Stelle (Erfolgskriterium 3.2.6).
- Leichte Sprache und Gebärdensprache stehen auch im Header. Wer sie braucht, soll nicht bis ans Ende einer Seite scrollen müssen.

### Zielgröße

Alle Links sind Trefferflächen von mindestens 44&#8239;px Höhe, auch Telefonnummer und E-Mail-Adresse (Erfolgskriterium 2.5.5).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Text und Links `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text und Links `neutral-0` auf `blue-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Balken der aktuellen Seite `yellow` auf `blue-800` | hell | 8,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken der aktuellen Seite `yellow` auf `blue-900` | dunkel | 11,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.1.1 Nicht-Text-Inhalt, 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.4 Linkzweck (im Kontext), 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert), 3.2.3 Konsistente Navigation, 3.2.6 Konsistente Hilfe, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Impressum, Datenschutz und die Erklärung zur Barrierefreiheit heißen genau so. Menschen suchen nach diesen Wörtern.
- Schreib die Telefonnummer mit Ländervorwahl, also „+49&nbsp;911&nbsp;4779424-0“, und nenne die Zeiten, zu denen jemand abhebt.
- Links zu Apps und Kanälen nennen die Plattform in Worten. Nur mit ihren Logos würden viele sie nicht erkennen.
- Eine Gruppe hat höchstens fünf Links. Alles andere findet man unter „Alle Seiten“.
- Der Footer wirbt nicht: kein Bild, kein Button, kein Feld für den Newsletter. Ein Link zur [Seite des Newsletters](/layouts/newsletter) genügt.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „+49&nbsp;911&nbsp;4779424-0, freitags von 12 bis 16&nbsp;Uhr“ | Nur ein Link „Kontakt“ |
| „Erklärung zur Barrierefreiheit“ | „Barrierefreiheit“ neben einem Rollstuhl-Symbol |
| „LinkedIn“ und „YouTube“ als Wörter | Eine Reihe von Logos ohne Wörter |
| Derselbe Footer auf jeder Seite | Ein kürzerer Footer auf der Landingpage |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Gehört deine Website nicht zum Verein, setzt du dein eigenes Logo, deinen Namen, deine Anschrift und deine Kanäle ein.

| Klasse | Wirkung |
| --- | --- |
| `.footer` | Auf `<footer>`: der ganze Fuß in Dunkelblau |
| `.footer-content` | Das einzige Element im `<footer>`. Seine Breite entscheidet, was nebeneinandersteht. |
| `.footer-parts` | Kontakt und Gruppen |
| `.footer-contact` | Logo, Leitsatz, Anschrift, Telefon und E-Mail |
| `.in-light-mode`, `.in-dark-mode` | Auf den zwei Fassungen des Logos (siehe [Klassen des Headers](/komponenten/header#schnittstelle-css-klassen)) |
| `.footer-motto` | Der Leitsatz |
| `.navigation`, `.navigation-title` | Eine Gruppe mit ihrer Überschrift, wie in jeder [Navigation](/komponenten/navigation) |
| `.navigation-row`, `.navigation-secondary` | Eine Reihe mit Links, zusammen mit `.navigation` |

<!-- sample: footer -->

```html
<footer class="footer">
  <div class="footer-content">
    <div class="footer-parts">
      <div class="footer-contact">
        <a href="/">
          <img
            class="in-light-mode"
            src="/brand/logo/logo-wordmark_light.svg"
            alt="Digitale Barrierefreiheit e.V. – Startseite"
            width="240"
            height="54">
          <img
            class="in-dark-mode"
            src="/brand/logo/logo-wordmark_dark.svg"
            alt="Digitale Barrierefreiheit e.V. – Startseite"
            width="240"
            height="54">
        </a>
        <p class="footer-motto">Inklusion beginnt online</p>
        <p>Postfach 4104<br>90021 Nürnberg</p>
        <p>
          Telefon:
          <a href="tel:+4991147794240">+49 911 4779424-0</a><br>
          freitags von 12 bis 16&nbsp;Uhr
        </p>
        <p>
          E-Mail:<br>
          <a
            href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>
        </p>
      </div>
      <nav class="navigation" aria-labelledby="footer-verein">
        <p class="navigation-title" id="footer-verein">Verein</p>
        <ul class="navigation-list">
          <li><a href="/wer-wir-sind">Wer wir sind</a></li>
          <li><a href="/satzung">Satzung und Berichte</a></li>
          <li><a href="/mitglied-werden">Mitglied werden</a></li>
          <li><a href="/spenden">Spenden</a></li>
        </ul>
      </nav>
      <nav class="navigation" aria-labelledby="footer-hilfen">
        <p class="navigation-title" id="footer-hilfen">Hilfen</p>
        <ul class="navigation-list">
          <li><a href="/leichte-sprache">Leichte Sprache</a></li>
          <li><a href="/gebaerdensprache">Gebärdensprache</a></li>
          <li><a href="/barriere-melden">Barriere melden</a></li>
          <li><a href="/newsletter">Newsletter</a></li>
        </ul>
      </nav>
    </div>
    <nav
      class="navigation navigation-row navigation-secondary"
      aria-label="Unsere Apps und Kanäle">
      <ul class="navigation-list">
        <li>
          <a
            class="link-external"
            href="https://apps.apple.com/de/app/digitale-barrierefreiheit/id6839176255">App
            für iPhone<span
              class="visually-hidden"> (externer Link)</span></a>
        </li>
        <li>
          <a
            class="link-external"
            href="https://play.google.com/store/apps/details?id=org.digitale_barrierefreiheit.mobile.app">App
            für Android<span
              class="visually-hidden"> (externer Link)</span></a>
        </li>
        <li>
          <a
            class="link-external"
            href="https://www.linkedin.com/company/106322536/">
              LinkedIn<span
              class="visually-hidden"> (externer Link)</span></a>
        </li>
        <li>
          <a
            class="link-external"
            href="https://www.youtube.com/@digitale-barrierefreiheit">YouTube<span
              class="visually-hidden"> (externer Link)</span></a>
        </li>
        <li>
          <a class="link-external" href="https://x.com/dbf_ev">X<span
              class="visually-hidden"> (externer Link)</span></a>
        </li>
      </ul>
    </nav>
    <nav
      class="navigation navigation-row navigation-secondary"
      aria-label="Rechtliches">
      <ul class="navigation-list">
        <li><a href="/impressum">Impressum</a></li>
        <li><a href="/datenschutz">Datenschutz</a></li>
        <li>
          <a href="/barrierefreiheit">Erklärung zur
            Barrierefreiheit</a>
        </li>
        <li><a href="/seiten">Alle Seiten</a></li>
      </ul>
    </nav>
  </div>
</footer>
```

Das Logo steht in beiden Fassungen im HTML. Zu sehen und zu hören ist immer nur eine: am Bildschirm die für dunkle Flächen, auf Papier und in einem hellen Kontrastdesign die für helle.

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfFooter`

```vue-html
<DbfFooter
  :logo="{ light: '/logo.svg', dark: '/logo-dunkel.svg' }">
  <template #contact>
    <p>Postfach 4104<br>90021 Nürnberg</p>
    …
  </template>
  <DbfNavigation label="Verein">
    <DbfNavigationList title="Verein">
      <DbfNavigationLink to="/wer-wir-sind">
        Wer wir sind
      </DbfNavigationLink>
      …
    </DbfNavigationList>
  </DbfNavigation>
  <template #rows>
    <DbfNavigation label="Rechtliches" row secondary>
      <DbfNavigationList>
        <DbfNavigationLink to="/impressum">
          Impressum
        </DbfNavigationLink>
        …
      </DbfNavigationList>
    </DbfNavigation>
  </template>
</DbfFooter>
```

```ts
const {
  logo,
  name = 'Digitale Barrierefreiheit e.V.',
  motto = 'Inklusion beginnt online',
} = defineProps<{
  logo: { light: string; dark: string }
  name?: string
  motto?: string
}>()

defineSlots<{
  contact(): unknown
  default?(): unknown
  rows(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `logo` | Prop | `{ light: string; dark: string }` | – | Pflicht. Die Adressen der beiden Fassungen des Logos |
| `name` | Prop | `string` | `'Digitale Barrierefreiheit e.V.'` | Der Name im Alternativtext des Logos. „– Startseite“ ergänzt die Komponente. |
| `motto` | Prop | `string` | `'Inklusion beginnt online'` | Der Leitsatz unter dem Logo |
| `contact` | Slot | – | – | Pflicht. Anschrift, Telefon und E-Mail |
| `default` | Slot | – | – | Eine oder zwei Gruppen: [`DbfNavigation`](/komponenten/navigation#schnittstelle-vue-und-nuxt) mit einer `DbfNavigationList`, die einen `title` hat |
| `rows` | Slot | – | – | Pflicht. Die Reihen mit Links, die letzte mit dem Rechtlichen |

Beim Entwickeln warnt die Komponente, wenn im Slot `rows` kein Link steht.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-emphasis` | Fläche des Footers |
| `--dbf-color-role-text`, `--dbf-color-role-link` | Text und Links, auf dieser Fläche weiß |
| `--dbf-container-navigation-row` | Breite, ab der Kontakt und Gruppen nebeneinanderstehen, 40&#8239;rem |
| `--dbf-text-size-lead` | Schriftgröße des Leitsatzes |
| `--dbf-target-web` | Mindesthöhe der Trefferflächen, 44&#8239;px |

## Verwandte Komponenten

- [Header](/komponenten/header){lang=en} – das andere Ende jeder Seite
- [Navigation](/komponenten/navigation) – Gruppen und Reihen von Links
- [Link](/komponenten/link) – wie Links zu anderen Websites aussehen
- [Rahmen einer Website](/layouts/website) – wie Header, Inhalt und Footer zusammengehören
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Bundesministerium der Justiz: [Digitale-Dienste-Gesetz, §&nbsp;5](https://www.gesetze-im-internet.de/ddg/__5.html) – was ein Impressum enthält und dass man es leicht finden muss.
- Kaley, Nielsen (2019): [“About Us” Information on Websites](https://www.nngroup.com/articles/about-us-information-on-websites/){lang=en}. <span lang="en">Nielsen Norman Group</span> – wer etwas in der Hauptnavigation nicht fand, suchte in Tests gleich im Footer weiter.
- W3C (2026): [Understanding Success Criterion 3.2.6: Consistent Help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html){lang=en}.
