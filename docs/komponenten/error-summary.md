---
title: Error Summary
description: Eine Error Summary nennt nach dem Abschicken eines Formulars alle Fehler und führt mit Links zu ihren Feldern. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import ErrorSummaryExample from '../.vitepress/theme/components/ErrorSummaryExample.vue'
import { useFieldLinks } from '../.vitepress/theme/field-links'

useFieldLinks()
</script>

# <span lang="en">Error Summary</span>

<p class="lead">Eine Error Summary ist eine Übersicht der Fehler in einem Formular. Sie erscheint am Anfang des Formulars, wenn jemand es mit Fehlern abschickt. Zu jedem Fehler gibt es einen Link, der zum Feld führt.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage vp-raw"><div class="form"><div class="notice notice-error error-summary" tabindex="-1"><div><h2 class="notice-title"><span class="notice-label">Fehler<span class="visually-hidden">:</span></span> Deine Anmeldung wurde nicht gesendet.</h2><ul class="link-list" role="list"><li><a href="#summary-email">Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.</a></li><li><a href="#summary-vor-ort">Wähle aus, ob du vor Ort oder per Videotelefonie teilnimmst.</a></li></ul></div></div><div class="field"><label class="field-label" for="summary-name">Vor- und Nachname</label><input class="field-input" id="summary-name" autocomplete="name" spellcheck="false" value="Anna Beispiel" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="summary-email">E-Mail-Adresse</label><p class="field-error" id="summary-email-error">Fehler: Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.</p><input class="field-input" id="summary-email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="anna.example.org" aria-required="true" aria-invalid="true" aria-describedby="summary-email-error"></div><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="true" aria-describedby="summary-teilnahme-error"><legend class="field-legend">Wie nimmst du an der Mitgliederversammlung teil?</legend><p class="field-error" id="summary-teilnahme-error">Fehler: Wähle aus, ob du vor Ort oder per Videotelefonie teilnimmst.</p><div class="field-choices"><label class="field-choice"><input class="field-radio" type="radio" id="summary-vor-ort" name="summary-teilnahme" value="vor-ort">Vor Ort</label><label class="field-choice"><input class="field-radio" type="radio" name="summary-teilnahme" value="video">Per Videotelefonie</label></div></fieldset></div></div><figcaption class="example-caption">Ein Formular nach dem Abschicken. Die Error Summary nennt zwei Fehler.<span class="example-with-script"> Unter <a href="#verhalten">Verhalten</a> kannst du selbst ein Formular abschicken.</span></figcaption></figure>

## Wann verwenden

Nimm eine Error Summary, wenn ein Formular beim Abschicken Fehler findet, auch bei nur einem.

Der Button zum Absenden steht meist am Ende des Formulars. Das Feld mit dem Fehler liegt oft weit darüber, außerhalb des Bildschirms. Ohne Übersicht sieht es aus, als wäre nichts passiert.

## Wann nicht verwenden

- Gehört ein Fehler zu keinem Feld, etwa eine abgebrochene Verbindung, nimmst du eine [Notice](/komponenten/notice) der Art „Fehler“.
- Eine Error Summary ersetzt die Fehlermeldungen an den Feldern nicht. Beide gehören immer zusammen.
- In einem [Dialog](/komponenten/dialog) mit höchstens drei Feldern genügen die Fehlermeldungen an den Feldern.
- Solange jemand noch schreibt, erscheint keine Übersicht. Ein Formular prüft erst, wenn jemand es abschickt. So unterbricht es niemanden beim Ausfüllen.

## Anatomie

<figure class="example"><div class="example-stage vp-raw"><div class="notice notice-error error-summary" tabindex="-1"><div><h3 class="notice-title"><span class="notice-label">Fehler<span class="visually-hidden">:</span></span> Deine Anmeldung wurde nicht gesendet.</h3><ul class="link-list" role="list"><li><a href="#summary-email">Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.</a></li><li><a href="#summary-vor-ort">Wähle aus, ob du vor Ort oder per Videotelefonie teilnimmst.</a></li></ul></div></div></div><figcaption class="example-caption">Eine Error Summary mit Leiste, Fläche, Symbol, Art, Titel und zwei Fehlern.</figcaption></figure>

1. Leiste (<span lang="en">bar</span>), Fläche (<span lang="en">surface</span>), Symbol (<span lang="en">icon</span>) und Art (<span lang="en">label</span>): wie bei einer [Notice der Art „Fehler“](/komponenten/notice#anatomie).
2. Titel (<span lang="en">title</span>): sagt, was nicht geklappt hat. Er ist eine Überschrift, und das Wort „Fehler“ gehört dazu.
3. Liste der Fehler (<span lang="en">list</span>): ein Link für jeden Fehler.

## Varianten

Es gibt eine Form. Auch ein einzelner Fehler steht als Link in der Liste.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite | wie die Felder darunter: die Lesebreite, etwa 70 Zeichen, oder 432&#8239;px in einem Formular mit einem [Password Field](/komponenten/password-field) |
| Innenabstand | siehe [Größen und Abstände der Notice](/komponenten/notice#größen-und-abstände) |
| Titel | 22&#8239;px in Semibold |
| Abstand zwischen Titel und Liste | 8&#8239;px |
| Links | mindestens 44&#8239;px hoch, 8&#8239;px voneinander entfernt |
| Abstand zum ersten Feld | 32&#8239;px, wie zwischen zwei Feldern |
| Abstand zu dem, was in einem [Formular in Schritten](/layouts/formular-in-schritten) darunter folgt: Titel der Seite, Dachzeile oder [Step Indicator](/komponenten/step-indicator) | 48&#8239;px |

In Fenstern unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, ist der Titel nur so groß wie der Text. Vor den Links fehlen dann die Punkte. So haben lange Wörter Platz.

## Zustände

Die Error Summary hat nur einen eigenen Zustand, den Fokus. „Nicht verfügbar“ und „schreibgeschützt“ gibt es nicht, denn sie ist Text, den man liest. Ihre Links haben die [Zustände eines Links](/komponenten/link#zustände).

### Fokus

<figure class="example"><div class="example-stage" inert><div class="notice notice-error error-summary demo-focus"><div><h4 class="notice-title"><span class="notice-label">Fehler<span class="visually-hidden">:</span></span> Deine Anmeldung wurde nicht gesendet.</h4><ul class="link-list" role="list"><li><a href="#summary-email">Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.</a></li></ul></div></div></div><figcaption class="example-caption">So sieht die Error Summary aus, wenn sie erscheint und jemand die Tastatur benutzt.</figcaption></figure>

Der Fokus liegt zuerst auf der ganzen Error Summary, und der Browser zeigt dort den Fokusrahmen. Er fehlt nur, wenn jemand das Formular mit der Maus oder dem Finger abschickt und ein Skript die Error Summary einfügt.

### Dunkler Modus, Kontrastmodi und Druck

Hier gilt dasselbe wie für die [Notice im dunklen Modus, in den Kontrastmodi und im Druck](/komponenten/notice#dunkler-modus-kontrastmodi-und-druck).

## Verhalten

Schickt jemand das Formular mit Fehlern ab, passiert das:

1. Die Error Summary erscheint am Anfang des Formulars. Der Fokus springt auf sie, und die Seite scrollt zu ihr.
2. Der Titel der Seite beginnt mit „Fehler:“. Er steht im Tab des Browsers und wird beim Laden zuerst vorgelesen.
3. Jedes Feld mit einem Fehler zeigt seine Fehlermeldung.
4. Ein Link in der Error Summary führt zu seinem Feld. Die Seite scrollt so, dass auch Beschriftung und Fehlermeldung zu sehen sind, und der Fokus steht im Feld. Bei Radio Buttons und Checkboxen steht er auf der ersten Möglichkeit, die verfügbar ist.
5. Die Error Summary bleibt stehen, bis jemand das Formular wieder abschickt. Dann nennt sie nur, was noch nicht stimmt.
6. Stimmt alles, verschwinden die Error Summary und alle Fehlermeldungen. Bleibt das Formular danach auf der Seite, sagt darunter eine [Notice der Art „Erledigt“](/komponenten/notice#varianten), dass es gesendet ist. Das Formular ist dann kürzer, und sein Ende rückt nach oben. Darum scrollt die Seite zuerst zum Button zum Absenden oder zu dem Feld, in dem jemand die Eingabetaste gedrückt hat, und dann zur Notice. Dafür sorgt das [Skript der Notice](/komponenten/notice#zur-notice-scrollen).

<p class="example-with-script">Hier kannst du ausprobieren, was beim Abschicken passiert. Beim Öffnen der Seite ist im Formular eine Angabe falsch, und eine fehlt.</p>

<figure class="example example-with-script"><div class="example-stage vp-raw"><ErrorSummaryExample /></div><figcaption class="example-caption">Schick das Formular ab und folge den Links in der Error Summary. Dieses Beispiel sendet nichts und ändert den Titel der Seite nicht.</figcaption></figure>

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den ersten Link der Error Summary, dann auf den nächsten. Safari auf dem Mac braucht dafür eine [Einstellung für die Tabulatortaste](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac). |
| Eingabetaste | Führt zum Feld des Links |

### Fokus setzen

Prüft der Server das Formular und schickt die Seite mit den Fehlern neu, bekommt die Error Summary das Attribut `autofocus`. Dann setzt der Browser den Fokus selbst auf sie, auch ohne JavaScript.

Im `<form>` steht dafür in `action` immer eine Adresse ohne `#`. Fehlt `action`, nimmt der Browser die Adresse der Seite. Nach „Zum Inhalt springen“ endet diese Adresse mit `#` und einem Ziel, ohne JavaScript auch nach einem Link der Error Summary. Dann springt der Fokus zu diesem Ziel statt auf die Error Summary.

Bei vielen Fehlern oder sehr großer Schrift ist eine Error Summary manchmal höher als das Fenster. Der Browser zeigt dann nur ihre Mitte, und ihr Titel ist nicht zu sehen. Dieses Skript scrollt zu ihrem Anfang:

```js
// Erst nach zwei Bildern hat jeder Browser den Fokus gesetzt.
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    const summary = document.activeElement
    if (!summary?.matches('.error-summary')) return
    // Nach dem Neuladen und nach „Zurück“ bleibt die Seite,
    // wo sie ist: Dort hat jemand schon gelesen.
    const [visit] = performance.getEntriesByType('navigation')
    if (visit?.type !== 'navigate') return
    // Kommt das Skript spät an, hat jemand vielleicht schon
    // weitergelesen. Auch dann bleibt die Seite, wo sie ist.
    const [paint] = performance.getEntriesByType('paint')
    if (performance.now() - paint?.startTime > 1000) return
    const { top, bottom } = summary.getBoundingClientRect()
    const isCutOff = top < 0 || bottom > innerHeight
    if (isCutOff) summary.scrollIntoView()
  })
})
```

Prüft ein Skript das Formular im Browser, fügt es die Error Summary ein. Danach ruft es diese Funktion auf, die den Fokus zu ihr führt:

```js
function showErrorSummary(summary) {
  summary.focus({ preventScroll: true })
  summary.scrollIntoView()
}
```

- In dieser Funktion ist `scrollIntoView()` nötig: In Safari&nbsp;27 bleibt die Seite sonst beim Button zum Absenden stehen. Die Error Summary hat dann den Fokus, ist aber nicht zu sehen.
- Hat der Server die Error Summary geschickt, genügen `autofocus` und das erste Skript. Ruf die Funktion dann nicht auf. Sonst scrollt Safari die Seite manchmal so weit, dass die Error Summary nicht mehr zu sehen ist.

### Zum Feld springen

Die Links funktionieren auch ohne JavaScript: Der Browser springt zum Eingabefeld und setzt den Fokus hinein. In Safari muss man dann aber noch einmal ins Feld klicken, bevor man schreiben kann. Mit diesem Skript entfällt das. Es scrollt die Seite außerdem so, dass die Beschriftung oder die Frage oben im Fenster steht:

```js
document.addEventListener('click', (event) => {
  if (event.defaultPrevented) return
  if (event.ctrlKey || event.metaKey || event.shiftKey) return
  const link = event.target.closest?.('.error-summary a[href^="#"]')
  if (!link) return
  const id = decodeURIComponent(link.hash.slice(1))
  const named = document.getElementById(id)
  const field = named?.closest('.field-group, .field') ?? named
  // Eine Möglichkeit kann inzwischen nicht mehr verfügbar
  // sein. Dann führt der Link zur ersten, die es ist.
  const input = named?.matches(':disabled')
    ? field.querySelector('input:enabled')
    : named
  if (!input) return
  event.preventDefault()
  field.scrollIntoView()
  input.focus({ preventScroll: true, focusVisible: true })
  // Von einem hohen Eingabefeld reicht der Anfang.
  const { top, height } = input.getBoundingClientRect()
  const needed = Math.min(height, innerHeight / 2)
  if (top + needed > innerHeight)
    input.scrollIntoView({ block: 'nearest' })
})
```

- `focusVisible: true` zeigt den Fokusrahmen auch nach einem Klick mit der Maus, zum Beispiel an einem Radio Button. So sieht man, wo man gelandet ist.
- Manchmal passen Beschriftung und Eingabefeld nicht zusammen ins Fenster, etwa auf einem Smartphone mit doppelter Textgröße. Dann zeigt die Seite das Eingabefeld, denn dort geht es weiter. Ist schon das Eingabefeld höher als das Fenster, etwa eine Text Area mit viel Text, zeigt die Seite den Anfang des Felds.

## Barrierefreiheit

### Name, Rolle und Fokus

- Die Error Summary hat `tabindex="-1"`. So kann sie den Fokus bekommen, und die Tabulatortaste überspringt sie.
- Der Fokus führt Screenreader zur Error Summary. Überschrift und Liste stehen außerdem in einem eigenen Element mit `role="alert"`. Das ist eine zweite Sicherung. Denn nicht alle Screenreader folgen dem Fokus auf ein Element, das ein Skript gerade erst eingefügt hat. Andere lesen die Error Summary dadurch vielleicht zweimal vor. Auf Geräten ist das noch zu prüfen.
- Die Rolle steht nicht auf dem Element, das den Fokus bekommt. Stand sie dort, hat der Screenreader JAWS in Tests der britischen Regierung (GOV.UK) nur den Titel vorgelesen.
- Bei einer Notice, die [nach einer Aktion erscheint](/komponenten/notice#die-meldung-erscheint-nach-einer-aktion), steht der Bereich, aus dem Screenreader sie vorlesen, schon beim Laden leer auf der Seite. Hier ist das nicht nötig, denn die Error Summary bekommt auch den Fokus.
- Der Titel ist eine Überschrift, eine Ebene unter der Überschrift des Formulars. So findet man die Error Summary in der Liste der Überschriften wieder: „Fehler: Deine Anmeldung wurde nicht gesendet.“
- Jeder Link nennt den Fehler. Links wie „Zum Feld“ würden Menschen mit Screenreader nichts sagen.
- Im ersten Beispiel dieser Seite und im Beispiel unter „Anatomie“ fehlen `role="alert"` und `autofocus`. Sonst würde die Seite beim Öffnen zum ersten Beispiel springen, und manche Screenreader würden beide Beispiele sofort vorlesen.

### Zielgröße

Jeder Link ist eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px, mit 8&#8239;px Abstand zum nächsten (Erfolgskriterium 2.5.5).

### Kontraste

Text und Links haben die [Kontraste der Notice](/komponenten/notice#kontraste): mindestens 9,6&#8239;:&#8239;1 im hellen und 7,7&#8239;:&#8239;1 im dunklen Modus.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 2.1.1 Tastatur, 2.4.2 Seite mit Titel versehen, 2.4.3 Fokus-Reihenfolge, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.9 Linkzweck (reiner Link), 2.5.5 Zielgröße (erweitert), 3.3.1 Fehlererkennung, 3.3.3 Fehlerempfehlung.

## Inhaltliche Richtlinien

- Der Titel sagt genau, was nicht geklappt hat: „Deine Anmeldung wurde nicht gesendet.“ oder „Dein Antrag wurde nicht gesendet.“
- Die Links haben dieselben Worte wie die Fehlermeldungen an den Feldern, nur ohne „Fehler:“ davor. So erkennt man den Fehler am Feld wieder.
- Jeder Link muss auch ohne das Feld verständlich sein: „Gib deine E-Mail-Adresse ein.“, nicht „Dieses Feld ist leer.“
- Die Fehler stehen in der Reihenfolge der Felder. So arbeitet man sie von oben nach unten ab.
- Zu jedem Feld nennst du nur einen Fehler. Stimmt mehreres nicht, nimm den, den man zuerst beheben muss.
- Zähl die Fehler nicht: kein „3 Fehler gefunden“. Wie viele es sind, zeigt die Liste, und Screenreader sagen die Zahl der Einträge selbst.
- Mach keine Vorwürfe. Schreib, was zu tun ist, nicht, was jemand falsch gemacht hat.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Der Fokus springt auf die Error Summary | Die Seite bleibt unten beim Button stehen, und von den Fehlern ist nichts zu sehen |
| „Gib deine E-Mail-Adresse ein.“ als Link zum Feld | „E-Mail-Adresse“ in einer Liste ohne Links |
| Dieselben Worte oben und am Feld | Oben „Ungültige Eingabe“, am Feld „Gib die E-Mail-Adresse mit @ ein“ |
| Nach dem Klick auf einen Link ist auch die Beschriftung des Felds zu sehen | Das Eingabefeld steht am oberen Rand, die Beschriftung darüber ist nicht zu sehen |
| Der Titel der Seite beginnt mit „Fehler:“ | Der Titel der Seite bleibt, wie er war |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Die Error Summary ist eine Notice der Art „Fehler“ (siehe [CSS-Klassen der Notice](/komponenten/notice#schnittstelle-css-klassen)) mit einer [Linkliste](/komponenten/link#linkliste).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.error-summary` | Zusammen mit `.notice` und `.notice-error`: die Error Summary |
| `tabindex="-1"` | Lässt die Error Summary den Fokus bekommen |
| `autofocus` | Nur wenn der Server die Seite mit den Fehlern schickt: Der Browser setzt den Fokus auf die Error Summary. |
| `action` | Auf dem `<form>`, immer mit einer Adresse ohne `#`. Ohne `action` wirkt `autofocus` nicht zuverlässig. |
| `role="alert"` | Auf dem Element in der Error Summary, das Titel und Liste enthält |
| `.notice-title` | Der Titel auf einer Überschrift, mit dem Wort „Fehler“ in `.notice-label` |
| `.link-list` | Die Liste der Fehler. Jeder Link nennt in `href` die `id` seines Eingabefelds, bei einer Gruppe die ihrer ersten verfügbaren Möglichkeit. |
| `role="list"` | Auf derselben Liste. In schmalen Fenstern hat sie keine Punkte, und ohne diese Rolle sagt Safari mit VoiceOver sie dort nicht als Liste an. |

```html
<title>
  Fehler: Anmeldung zur Mitgliederversammlung –
  Digitale Barrierefreiheit
</title>

<form
  class="form"
  action="/anmeldung"
  method="post"
  novalidate>
  <div
    class="notice notice-error error-summary"
    tabindex="-1"
    autofocus>
    <div role="alert">
      <h2 class="notice-title">
        <span class="notice-label">Fehler<span
          class="visually-hidden">:</span></span>
        Deine Anmeldung wurde nicht gesendet.
      </h2>
      <ul class="link-list" role="list">
        <li>
          <a href="#email">Gib die E-Mail-Adresse
            mit @ ein, etwa name@example.org.</a>
        </li>
      </ul>
    </div>
  </div>

  <div class="field">
    <label class="field-label" for="email">
      E-Mail-Adresse
    </label>
    <p class="field-error" id="email-error">
      Fehler: Gib die E-Mail-Adresse mit @ ein,
      etwa name@example.org.
    </p>
    <input
      class="field-input"
      id="email"
      name="email"
      inputmode="email"
      autocomplete="email"
      autocapitalize="none"
      autocorrect="off"
      spellcheck="false"
      value="anna.example.org"
      aria-required="true"
      aria-invalid="true"
      aria-describedby="email-error">
  </div>
  <!-- … -->
</form>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfErrorSummary`

```vue-html
<form
  class="form"
  action="/anmeldung"
  method="post"
  novalidate
  @submit.prevent="send">
  <DbfErrorSummary
    title="Deine Anmeldung wurde nicht gesendet."
    :errors="errors" />

  <DbfTextField
    id="email"
    v-model="email"
    label="E-Mail-Adresse"
    :error="errors.email"
    inputmode="email"
    autocomplete="email" />

  <!-- … -->
</form>
```

```ts
const {
  title,
  errors,
  headingLevel = 2,
} = defineProps<{
  title: string
  errors: Record<string, string>
  headingLevel?: 2 | 3 | 4
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `title` | Prop | `string` | – | Pflicht. Sagt, was nicht geklappt hat. „Fehler“ setzt die Komponente davor. |
| `errors` | Prop | `Record<string, string>` | – | Pflicht. Die Fehlermeldungen in der Reihenfolge der Felder, jede unter der `id` ihres Felds oder ihrer Gruppe. Ist das Objekt leer, zeigt die Komponente nichts. |
| `headingLevel` | Prop | `2 \| 3 \| 4` | `2` | Ebene der Überschrift |

`errors` geht an die Error Summary und an die Felder. So stehen an beiden Stellen dieselben Worte.

Bekommt die Komponente ein neues Objekt mit Fehlern, setzt sie den Fokus auf die Error Summary und scrollt zu ihr. Das gilt auch, wenn es dieselben Fehler sind wie vorher. Leg das Objekt deshalb bei jedem Abschicken neu an. Stehen die Fehler schon fest, wenn Nuxt die Seite auf dem Server erzeugt, bekommt die Error Summary `autofocus`. Ist sie dann höher als das Fenster, scrollt die Komponente zu ihrem Anfang.

Den Titel der Seite änderst du selbst, in Nuxt mit `useHead()`:

```ts
useHead({
  title: () =>
    Object.keys(errors.value).length > 0
      ? 'Fehler: Anmeldung zur Mitgliederversammlung'
      : 'Anmeldung zur Mitgliederversammlung',
})
```

## Schnittstelle: Jetpack Compose

```kotlin
data class DbfFormError(
    val field: FocusRequester,
    val message: String,
)

@Composable
fun DbfErrorSummary(
    title: String,
    errors: List<DbfFormError>,
    modifier: Modifier = Modifier,
)
```

```kotlin
val emailField = remember { FocusRequester() }
val participationGroup = remember { FocusRequester() }

DbfErrorSummary(
    title = "Deine Anmeldung wurde nicht gesendet.",
    errors = listOfNotNull(
        model.emailError
            ?.let { DbfFormError(emailField, it) },
        model.participationError
            ?.let { DbfFormError(participationGroup, it) },
    ),
)

DbfTextField(
    state = email,
    label = "E-Mail-Adresse",
    error = model.emailError,
    modifier = Modifier.focusRequester(emailField),
)

DbfRadioGroup(
    legend = "Wie nimmst du an der Mitgliederversammlung teil?",
    error = model.participationError,
    modifier = Modifier.focusRequester(participationGroup),
) {
    // …
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/error-summary_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/error-summary_light.png" alt="Kasten mit zwei Links, darunter ein Feld und eine Frage mit Fehlermeldungen" width="360" height="781"></picture></div><figcaption class="example-caption">Ein Formular in einer Android-App nach dem Absenden. Die Error Summary hat den Fokus. Im dunklen Modus fehlt ihrer Fläche noch der Hauch von Rot.</figcaption></figure>

- Grundlage ist [`DbfNotice` in Jetpack Compose](/komponenten/notice#schnittstelle-jetpack-compose) mit `DbfNoticeType.Error`. Ist `errors` leer, zeigt die Komponente nichts.
- Erscheint die Error Summary, scrollt die Komponente zu ihr und setzt den Fokus darauf (`Modifier.focusable()` und ein eigener `FocusRequester`). Ob TalkBack dann Titel und Fehler vorliest, ist auf einem Gerät noch zu prüfen.
- Dasselbe geschieht, wenn sich `errors` ändert. Findet ein neuer Versuch dieselben Fehler, muss die App die Error Summary neu aufbauen. Dafür steht sie in `key(attempts) { … }`, und `attempts` zählt die Versuche.
- Jeder Fehler ist eine Zeile von mindestens 48&#8239;dp (`DbfTokens.Sizes.targetAndroid`), unterstrichen wie ein Link. Für TalkBack ist sie ein Button (`Role.Button`). Ein Fingertipp ruft `requestFocus()` am `FocusRequester` des Felds auf. Compose scrollt das Feld dann in den sichtbaren Bereich. Das klappt nur, wenn die Seite in einer `Column` scrollt und nicht in einer `LazyColumn` (siehe [Formular in Android-Apps](/digital/android#formular-dbfform-und-dbfformsection)).
- Bei einer Gruppe geht der Fokus zu ihrer Frage. Radio Buttons und Checkboxen nehmen ihn in Compose nach einem Fingertipp nicht an. Darum macht die Gruppe ihre Frage fokussierbar, solange sie einen Fehler hat (`Modifier.focusable(enabled = error != null)`).

## Schnittstelle: SwiftUI

```swift
@FocusState private var focusedField: Field?
@AccessibilityFocusState private var voiceOverField: Field?
@State private var position = ScrollPosition(idType: Field.self)

ScrollView {
    VStack {
        DbfErrorSummary(
            "Deine Anmeldung wurde nicht gesendet.",
            errors: model.errors,
            focus: $focusedField,
            voiceOverFocus: $voiceOverField,
            position: $position
        )

        DbfTextField(
            "E-Mail-Adresse",
            text: $model.email,
            error: model.errors[.email]
        )
        .focused($focusedField, equals: .email)
        .id(Field.email)

        DbfRadioGroup(
            "Wie nimmst du an der Mitgliederversammlung teil?",
            selection: $model.participation,
            options: participations,
            error: model.errors[.participation]
        )
        .accessibilityFocused($voiceOverField, equals: .participation)
        .id(Field.participation)
    }
    .scrollTargetLayout()
}
.scrollPosition($position)
```

```swift
public struct DbfFormErrors<Field: Hashable> {
    public init(_ messages: [(Field, String)] = [])
    public subscript(_ field: Field) -> String? { get }
}

public struct DbfErrorSummary<Field: Hashable>: View {
    public init(
        _ title: LocalizedStringKey,
        errors: DbfFormErrors<Field>,
        focus: FocusState<Field?>.Binding,
        voiceOverFocus: AccessibilityFocusState<Field?>.Binding,
        position: Binding<ScrollPosition>
    )
}
```

- Grundlage ist [`DbfNotice` in SwiftUI](/komponenten/notice#schnittstelle-swiftui) mit `.error`. `DbfFormErrors` hält die Fehlermeldungen in der Reihenfolge der Felder. Ohne Fehler zeigt die Komponente nichts.
- Erscheint die Error Summary, scrollt die Komponente zu ihr und setzt den Fokus von VoiceOver auf ihren Titel (`@AccessibilityFocusState`). VoiceOver liest ihn vor, mit „Fehler:“ am Anfang. Zum Scrollen braucht die Komponente die `ScrollPosition` der App (ab iOS&nbsp;18).
- Jeder Fehler ist ein Button, der aussieht wie ein Link, mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Ein Fingertipp setzt `focus` auf das Feld. iOS öffnet dann die Tastatur und scrollt das Feld darüber.
- Radio Buttons, Checkboxen und Dropdowns nehmen auf dem iPhone keinen Fokus der Tastatur an. Die Komponente scrollt deshalb zur Gruppe oder zum Dropdown und setzt den Fokus von VoiceOver darauf. Dafür brauchen Gruppen und Dropdowns `.id()` und `.accessibilityFocused()` mit ihrem Wert. Ob VoiceOver dann bei der Frage beginnt, ist auf einem Gerät noch zu prüfen.

## Verwendete Design-Tokens

Die Error Summary nimmt die [Design-Tokens der Notice](/komponenten/notice#verwendete-design-tokens) der Art „Fehler“. Dazu kommen:

| Token | Verwendung |
| --- | --- |
| `--dbf-text-size-lead` | Größe des Titels |
| `--dbf-text-measure-reading` | Breite der Error Summary |
| `--dbf-target-web` | Mindesthöhe der Links, 44&#8239;px |

## Verwandte Komponenten

- [Notice](/komponenten/notice){lang=en} – meldet, was zu keinem Feld gehört
- [Text Field](/komponenten/text-field){lang=en} – zeigt seinen Fehler direkt am Feld
- [Checkbox](/komponenten/checkbox) und [Radio Button](/komponenten/radio-button){lang=en} – zeigen den Fehler an ihrer Gruppe
- [Link](/komponenten/link) – mit den Regeln für Linklisten
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Error summary](https://design-system.service.gov.uk/components/error-summary/){lang=en} – auch bei nur einem Fehler, mit dem Fokus auf der Übersicht.
- GOV.UK Design System (2026): [Recover from validation errors](https://design-system.service.gov.uk/patterns/validation/){lang=en}.
- GOV.UK Design System (2022): [Amend error summary markup to fix page load focus bug in JAWS 2022](https://github.com/alphagov/govuk-frontend/pull/2677){lang=en} – warum `role="alert"` auf einem Element in der Übersicht steht.
- Apple (2026): [Safari 27 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes){lang=en} – Safari hält seitdem die Stelle auf der Seite, wenn darüber etwas eingefügt wird. VoiceOver folgt seitdem dem Fokus auf ein neues Element.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.3.1 [Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html){lang=en}.
- W3C (2026): [G139: Creating a mechanism that allows users to jump to errors](https://www.w3.org/WAI/WCAG22/Techniques/general/G139){lang=en}. Technik zu den WCAG.
