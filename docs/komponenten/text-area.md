---
title: Text Area
description: Eine Text Area ist ein Eingabefeld für mehrere Zeilen Text, etwa für eine Nachricht. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Text Area</span>

<p class="lead">Eine Text Area ist ein Eingabefeld für mehrere Zeilen Text, etwa für eine Nachricht. Das Feld wächst mit dem, was du schreibst (Vorschlag). So musst du darin nicht scrollen.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern. Über einzelne Regeln hat der Verein noch nicht entschieden. Sie tragen den Zusatz „(Vorschlag)“ und stehen gesammelt im Vorschlag D&#8209;081.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="textarea-nachricht">Deine Nachricht</label><p class="field-hint" id="textarea-nachricht-hint">Schreib uns, worum es geht und wie wir dir helfen können.</p><textarea class="field-input" id="textarea-nachricht" rows="5" aria-required="true" aria-invalid="false" aria-describedby="textarea-nachricht-hint"></textarea></div></div><figcaption class="example-caption">Eine Text Area mit Platz für fünf Zeilen.<span class="example-on-screen"> Schreib mehr, und sie wird höher.</span></figcaption></figure>

## Wann verwenden

Nimm eine Text Area, wenn jemand etwas in eigenen Worten schreiben soll und eine Zeile dafür nicht reicht. Beispiele sind eine Nachricht, eine Begründung oder die Antwort auf die Frage, was jemand bei einer Veranstaltung braucht.

## Wann nicht verwenden

- Für eine Antwort, die in eine Zeile passt, nimmst du ein [Text Field](/komponenten/text-field).
- Für jede einzelne Angabe nimmst du ein eigenes Feld. Fragst du in einer Text Area zugleich nach Name, Anschrift und Termin, vergisst man leicht etwas. Auch kann der Browser nichts davon ausfüllen.
- Für eine Auswahl aus festen Möglichkeiten nimmst du [Radio Buttons](/komponenten/radio-button), [Checkboxen](/komponenten/checkbox) oder ein [Dropdown](/komponenten/dropdown).
- Für Text, den man formatieren soll, etwa mit Überschriften und Links, ist ein Rich Text Editor geplant.

## Anatomie

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="textarea-anatomie">Alternativtext</label><p class="field-hint" id="textarea-anatomie-hint">Sag in höchstens 80 Zeichen, was auf dem Bild zu sehen ist.</p><p class="field-error" id="textarea-anatomie-error">Fehler: Der Alternativtext ist zu lang. Kürze ihn auf höchstens 80 Zeichen.</p><textarea class="field-input" id="textarea-anatomie" rows="3" data-limit="80" aria-required="true" aria-invalid="true" aria-describedby="textarea-anatomie-hint textarea-anatomie-error">Zwei Personen sitzen an einem Tisch und lesen gemeinsam einen Brief auf einem großen Tablet.</textarea><p class="field-count field-count-exceeded" aria-hidden="true">12 Zeichen zu viel</p><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Eine Text Area mit begrenzter Länge nach einer Prüfung. Der Text ist zu lang.</figcaption></figure>

1. Beschriftung (<span lang="en">label</span>), Hilfetext (<span lang="en">hint</span>), Fehlermeldung (<span lang="en">error</span>) und Leiste (<span lang="en">bar</span>): wie in der [Anatomie des Text Fields](/komponenten/text-field#anatomie), auch in derselben Reihenfolge. Der Zusatz „(freiwillig)“ steht wie dort hinter der Beschriftung.
2. Eingabefeld (<span lang="en">input</span>): die Fläche, in die du schreibst, mit Platz für mehrere Zeilen. Rahmen und Ecken sind wie beim Text Field.
3. Ecke zum Ziehen (<span lang="en">resizer</span>), nur am Computer: Sie macht das Feld höher oder niedriger. Der Browser zeichnet sie.
4. Zähler (<span lang="en">count</span>), nur bei begrenzter Länge (Vorschlag): sagt unter dem Feld, wie viele Zeichen noch passen oder wie viele zu viel sind.

## Varianten

Die Höhe zeigt, wie viel Text du erwartest. Du legst sie mit dem HTML-Attribut `rows` fest.

| Höhe | Wofür |
| --- | --- |
| `rows="3"` | Ein bis drei Sätze, etwa ein Alternativtext oder ein Hinweis |
| `rows="5"`, der Standard (Vorschlag) | Eine Nachricht oder eine Begründung |
| `rows="10"` | Ein längerer Text, etwa ein Lebenslauf in eigenen Worten |

Das Feld ist immer so breit wie eine Zeile Text, etwa 70 Zeichen (Vorschlag). Schmaler wird es nur auf schmalen Bildschirmen.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="textarea-bedarf">Was brauchst du, um gut teilnehmen zu können? <span class="field-optional">(freiwillig)</span></label><p class="field-hint" id="textarea-bedarf-hint">Schreib einfach, was dir hilft. Eine Diagnose brauchen wir nicht.</p><textarea class="field-input" id="textarea-bedarf" rows="3" aria-invalid="false" aria-describedby="textarea-bedarf-hint"></textarea></div></div><figcaption class="example-caption">Eine freiwillige Frage mit Platz für drei Zeilen.</figcaption></figure>

### Begrenzte Länge

Begrenze die Länge nur, wenn es einen Grund gibt (Vorschlag), etwa wenig Platz in einem gedruckten Programm. Dann gilt:

- Der Hilfetext nennt die Grenze, bevor jemand schreibt (Vorschlag): „Höchstens 300 Zeichen.“
- Unter dem Feld steht, wie viele Zeichen noch passen (Vorschlag): „Noch 21 Zeichen“.
- Ist der Text zu lang, steht dort in Semibold, um wie viel (Vorschlag): „12 Zeichen zu viel“. Abgeschnitten wird nichts (Vorschlag). Du kannst also erst alles aufschreiben und danach kürzen.
- Erst wenn jemand das Formular abschickt, ist ein zu langer Text ein Fehler (Entscheidung D&#8209;068). Die Fehlermeldung nennt dann die Grenze (Vorschlag): „Der Alternativtext ist zu lang. Kürze ihn auf höchstens 80 Zeichen.“ Wie viele Zeichen zu viel sind, sagt der Zähler. In der Fehlermeldung wäre diese Zahl falsch, sobald jemand zu kürzen beginnt.

Damit nichts abgeschnitten wird, bekommt das Feld kein `maxlength` (Vorschlag). Mit diesem Attribut nimmt der Browser ab der Grenze einfach keine Zeichen mehr an und sagt nicht, warum. Fügt man einen längeren Text ein, schneidet der Browser das Ende ab, und man merkt es leicht zu spät.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="textarea-alternativtext">Alternativtext</label><p class="field-hint" id="textarea-alternativtext-hint">Sag in höchstens 80 Zeichen, was auf dem Bild zu sehen ist.</p><textarea class="field-input" id="textarea-alternativtext" rows="3" data-limit="80" aria-required="true" aria-invalid="false" aria-describedby="textarea-alternativtext-hint">Zwei Personen lesen gemeinsam einen Brief auf einem Tablet.</textarea><p class="field-count" aria-hidden="true">Noch 21 Zeichen</p><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Der Zähler läuft mit, während du schreibst.<span class="example-on-screen"> Probier aus, was er sagt, wenn der Text zu lang wird.</span></figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe | mindestens so viele Zeilen wie in `rows`, dazu 20&#8239;px für Innenabstand und Rahmen. Bei fünf Zeilen sind das etwa 160&#8239;px. |
| Breite | die Lesebreite, etwa 70 Zeichen (Vorschlag) |
| Innenabstand | 12&#8239;px an den Seiten, 8&#8239;px oben und unten, wie beim Text Field |
| Rahmen | 2&#8239;px, Ecken ohne Rundung |
| Abstand zwischen Eingabefeld und Zähler | 8&#8239;px |
| Alle anderen Abstände | siehe [Größen und Abstände des Text Fields](/komponenten/text-field#größen-und-abstände) |

Das Feld wächst mit dem Text, egal wie lang er wird (Vorschlag). So muss niemand darin scrollen. Wer an der Ecke zieht, legt die Höhe selbst fest. Dann wächst das Feld nicht mehr, und in einem längeren Text muss man scrollen.

In älteren Browsern stimmt die Höhe noch nicht immer:

- Am Anfang zeigt das Feld mindestens fünf Zeilen, egal was in `rows` steht. Das gilt für Safari vor Version&nbsp;27.3, Firefox vor Version&nbsp;155 sowie Chrome und Edge vor Version&nbsp;133.
- In noch älteren Versionen wächst das Feld außerdem nicht mit, und in einem längeren Text muss man scrollen. Das gilt für Safari vor Version&nbsp;26.2, Firefox vor Version&nbsp;152 sowie Chrome und Edge vor Version&nbsp;123.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal, Fokus, Fehler | siehe [Zustände des Text Fields](/komponenten/text-field#zustände) |
| Text zu lang | Der Zähler steht in Semibold und in der Textfarbe. Er wird nicht rot (Vorschlag): Solange jemand schreibt, ist noch nichts falsch. |
| Schreibgeschützt | Sieht aus wie Text, ohne Rahmen und ohne Fläche. Man kann den Text markieren und kopieren. |
| Nicht verfügbar | Graue Fläche, blasser Rahmen. Der Hilfetext sagt, warum. |

### Fokus

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="textarea-fokus">Deine Nachricht</label><textarea class="field-input demo-focus" id="textarea-fokus" rows="3" aria-required="true" aria-invalid="false">Guten Tag, ich möchte Mitglied werden und habe eine Frage zum Antrag.</textarea></div></div><figcaption class="example-caption">Die Text Area zeigt den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> An den anderen Beispielen siehst du ihn, sobald du hineinklickst.</span></figcaption></figure>

### Schreibgeschützt und nicht verfügbar

Beide Zustände sind selten. Einen langen Text, den niemand ändern kann, zeigst du am besten als Text auf der Seite. Steht er in einem Formular, bekommt die Text Area `readonly`. Wartet sie auf eine andere Antwort, zeigst du sie am besten erst nach dieser Antwort. Geht das nicht, bekommt sie `disabled`. In beiden Fällen sagt der Hilfetext, warum (Entscheidung D&#8209;071).

<figure class="example"><div class="example-stage"><div class="form"><div class="field"><label class="field-label" for="textarea-gesendet">Deine Nachricht</label><p class="field-hint" id="textarea-gesendet-hint">Schon gesendet. Du kannst sie nicht mehr ändern.</p><textarea class="field-input" id="textarea-gesendet" rows="2" readonly aria-describedby="textarea-gesendet-hint">Guten Tag, ich möchte Mitglied werden. Beim Ausfüllen des Antrags habe ich eine Frage zum Beitrag.</textarea></div><fieldset class="field-group"><legend class="field-legend">Unterstützung bei der Veranstaltung <span class="field-optional">(freiwillig)</span></legend><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="unterstuetzung" value="ja" aria-invalid="false" data-enables="textarea-unterstuetzung">Ich brauche vor Ort Unterstützung</label></div></fieldset><div class="field"><label class="field-label" for="textarea-unterstuetzung">Welche Unterstützung brauchst du? <span class="field-optional">(freiwillig)</span></label><p class="field-hint" id="textarea-unterstuetzung-hint">Erst wenn du oben „Ich brauche vor Ort Unterstützung“ auswählst, kannst du hier schreiben.</p><textarea class="field-input" id="textarea-unterstuetzung" rows="3" disabled aria-describedby="textarea-unterstuetzung-hint"></textarea></div></div></div><figcaption class="example-caption">Oben eine schreibgeschützte Text Area. Die untere ist nicht verfügbar, bis jemand die Checkbox darüber auswählt.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Hier gilt dasselbe wie für das [Text Field im dunklen Modus und in den Kontrastmodi](/komponenten/text-field#dunkler-modus-kontrastmodi-und-druck). Auf Papier steht der ganze Text im Feld, auch wenn jemand es vorher niedriger gezogen hat. Wächst das Feld in einem Browser nicht mit, fehlt auf Papier, was man am Bildschirm erst beim Scrollen sieht. Die Ecke zum Ziehen entfällt. Ein leeres Feld bleibt so hoch, wie `rows` es vorgibt: Darin ist Platz, um von Hand zu schreiben.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus ins Feld, beim nächsten Mal weiter zum nächsten Element |
| Umschalt+Tabulatortaste | Fokus zurück |
| Eingabetaste | Beginnt eine neue Zeile und schickt das Formular nicht ab |
| Pfeiltasten | Bewegen die Schreibmarke im Text |

- An der Ecke ziehen muss niemand (Erfolgskriterium 2.5.7), denn das Feld wächst von selbst.
- Für Fehlermeldungen und Error Summary gilt dasselbe wie beim [Prüfen des Text Fields](/komponenten/text-field#prüfen): Geprüft wird erst beim Abschicken, nie beim Schreiben. Was jemand geschrieben hat, bleibt stehen.
- Die Rechtschreibprüfung des Browsers bleibt an (Vorschlag). In einem längeren Text hilft sie.

### Zähler

Das Feld nennt seine Grenze in `data-limit`, und ein Skript schreibt den Zähler. Dafür gilt:

- Auf dem Bildschirm ändert sich der Zähler mit jedem Zeichen. Screenreader lesen ihn erst vor, wenn jemand mindestens drei Sekunden lang nicht schreibt (Vorschlag). Sonst würde die Ansage jedes Wort übertönen, und wer langsam tippt, würde sie nach fast jedem Buchstaben hören.
- Ist der Text schon zu lang, wenn jemand ins Feld kommt, lesen Screenreader den Zähler nach der ersten Pause vor (Vorschlag). So erfährt man, wie viele Zeichen zu viel sind. Die Fehlermeldung nennt nur die Grenze.
- Verlässt jemand das Feld, wird nichts mehr angesagt. Sonst käme die Ansage erst beim nächsten Feld und würde dort verwirren.
- Ein Zeilenumbruch zählt als ein Zeichen, ein Emoji meist auch.
- Der Browser schickt jeden Zeilenumbruch als zwei Zeichen ab. Der Server muss ihn trotzdem als ein Zeichen zählen. Sonst gilt dort ein Text als zu lang, der im Feld noch kurz genug war.
- Ohne JavaScript fehlt der Zähler. Die Grenze steht trotzdem im Hilfetext, und der Server prüft sie.

Das Skript:

```js
const LIMITED = 'textarea[data-limit]'
let watching

const statusOf = (area) =>
  area.parentElement.querySelector('[role="status"]')

// Ein Zeilenumbruch und ein Emoji zählen als ein Zeichen.
const left = (area) =>
  area.dataset.limit - [...area.value].length

// Schreibt den sichtbaren Zähler.
function showCount(area) {
  const tooLong = left(area) < 0
  const words = tooLong
    ? `${-left(area)} Zeichen zu viel`
    : `Noch ${left(area)} Zeichen`
  const count = area.parentElement.querySelector('.field-count')
  count.textContent = words
  count.classList.toggle('field-count-exceeded', tooLong)
  return words
}

// Schreibt für Screenreader nur, was sich geändert hat. Sonst
// sagen manche Browser dieselben Worte noch einmal an.
function say(area, words) {
  const status = statusOf(area)
  if (status.textContent !== words) status.textContent = words
}

// Solange niemand im Feld ist, sagen Screenreader nichts an.
function rest(area) {
  statusOf(area).setAttribute('aria-live', 'off')
  say(area, showCount(area))
}

// Solange jemand im Feld ist, vergleicht das Skript den Text
// jede Sekunde. Drei Sekunden ohne Änderung sind eine Pause.
function watch(area) {
  const words = showCount(area)
  // Ein zu langer Text lässt den Bereich leer, bis die erste
  // Pause ihn füllt. Nur so wird er dann angesagt.
  say(area, left(area) < 0 ? '' : words)
  statusOf(area).setAttribute('aria-live', 'polite')
  let seen = area.value
  let unchanged = 0
  clearInterval(watching)
  watching = setInterval(() => {
    if (area !== document.activeElement)
      return clearInterval(watching)
    const current = showCount(area)
    unchanged = area.value === seen ? unchanged + 1 : 0
    if (unchanged >= 3) say(area, current)
    seen = area.value
  }, 1000)
}

// Beim Laden kann schon jemand in einem Feld sein.
function start() {
  for (const area of document.querySelectorAll(LIMITED))
    if (area === document.activeElement) watch(area)
    else rest(area)
}

window.addEventListener('pageshow', start)

// Zurückgesetzt wird ein Formular erst nach diesem Ereignis.
document.addEventListener('reset', () => setTimeout(start))

document.addEventListener('input', ({ target }) => {
  if (target.matches(LIMITED)) showCount(target)
})

document.addEventListener('focusin', ({ target }) => {
  if (target.matches(LIMITED)) watch(target)
})

document.addEventListener('focusout', ({ target }) => {
  if (!target.matches(LIMITED)) return
  clearInterval(watching)
  rest(target)
})
```

Solange der Fokus im Feld steht, prüft das Skript jede Sekunde, ob sich der Text geändert hat. Manche Programme zur Spracheingabe ändern ihn nämlich, ohne dass die Seite davon erfährt.

## Barrierefreiheit

### Name, Beschreibung und Zustand

- Die Text Area ist ein natives `<textarea>`. Screenreader sagen sie als mehrzeiliges Eingabefeld an.
- Für Beschriftung, Hilfetext, Fehlermeldung, `aria-required` und `aria-invalid` gelten dieselben Regeln wie unter [Name, Beschreibung und Zustand des Text Fields](/komponenten/text-field#name-beschreibung-und-zustand).
- Den sichtbaren Zähler übergehen Screenreader (`aria-hidden="true"`). Denselben Text hält ein versteckter Bereich mit `role="status"` schon beim Laden der Seite für sie bereit.
- Die Tabulatortaste verlässt das Feld. Sie schreibt keinen Einzug, denn sonst säße man mit der Tastatur darin fest (2.1.2).

### Zielgröße

Schon mit einer Zeile ist das Feld höher als 44&#8239;px (Erfolgskriterium 2.5.5). Ein Klick auf die Beschriftung setzt den Fokus ebenfalls ins Feld.

### Kontraste

Schrift, Rahmen, Hilfetext und Fehlermeldung haben die [Kontraste des Text Fields](/komponenten/text-field#kontraste). Neu ist nur der Zähler:

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Zähler `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zähler `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zähler bei zu langem Text `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zähler bei zu langem Text `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: alle [Erfolgskriterien des Text Fields](/komponenten/text-field#angestrebte-erfolgskriterien), dazu 2.1.2 Keine Tastaturfalle, 2.5.7 Ziehbewegungen und 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Die Beschriftung sagt, was du wissen willst: „Deine Nachricht“, „Was brauchst du, um gut teilnehmen zu können?“
- Der Hilfetext sagt, was eine gute Antwort enthält: „Schreib uns, worum es geht und wie wir dir helfen können.“
- In freie Texte schreiben Menschen oft mehr, als du wissen musst, etwa über ihre Gesundheit. Brauchst du das nicht, sag es im Hilfetext (Vorschlag).
- Einen längeren Text zu schreiben, fällt nicht allen leicht. Manche strengt das Tippen an, für andere ist Deutsche Gebärdensprache die erste Sprache. Nenne beim Formular deshalb andere Wege (Vorschlag), etwa das Telefon oder ein Gespräch in Deutscher Gebärdensprache.
- Ist ein Text zu lang, nennt die Fehlermeldung die Grenze (Vorschlag, siehe [Begrenzte Länge](#begrenzte-länge)).

## So und nicht so

| So | Nicht so |
| --- | --- |
| Ein Feld, das mit dem Text wächst (Vorschlag) | Ein niedriges Feld, in dem man den eigenen Text nur stückweise sieht |
| Ein Zähler und eine klare Fehlermeldung, wenn der Text zu lang ist (Vorschlag) | `maxlength`, mit dem das Feld ab der Grenze nichts mehr annimmt und nicht sagt, warum |
| Die Grenze im Hilfetext, bevor jemand schreibt (Vorschlag) | Die Grenze erst in der Fehlermeldung |
| Eine Grenze, für die es einen Grund gibt (Vorschlag) | Eine Grenze, weil das Feld in der Datenbank kurz ist |
| Ein eigenes Feld für jede einzelne Angabe | „Bitte nenne Name, Anschrift und Telefonnummer“ in einer Text Area |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Für alles rund um das Eingabefeld nimmst du die [CSS-Klassen des Text Fields](/komponenten/text-field#schnittstelle-css-klassen).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.field-input` | Auf einem `<textarea>`: das Eingabefeld mit mehreren Zeilen |
| `rows` | Zahl der Zeilen, die das Feld mindestens zeigt. Ohne `rows` sind es fünf. |
| `data-limit` | Die größte Länge in Zeichen, für das Skript des Zählers |
| `.field-count` | Der sichtbare Zähler unter dem Feld, mit `aria-hidden="true"` |
| `.field-count-exceeded` | Zusatz am Zähler, wenn der Text zu lang ist. Das Skript setzt ihn. |
| `role="status"` | Der versteckte Bereich, aus dem Screenreader den Zähler vorlesen. Das Skript schaltet das Vorlesen mit `aria-live` ein und aus. |

```html
<div class="field">
  <label class="field-label" for="nachricht">
    Deine Nachricht
  </label>
  <p class="field-hint" id="nachricht-hint">
    Schreib uns, worum es geht und wie wir
    dir helfen können.
  </p>
  <textarea
    class="field-input"
    id="nachricht"
    name="nachricht"
    rows="5"
    aria-required="true"
    aria-invalid="false"
    aria-describedby="nachricht-hint"></textarea>
</div>

<!-- Mit begrenzter Länge und Zähler -->
<div class="field">
  <label class="field-label" for="alternativtext">
    Alternativtext
  </label>
  <p class="field-hint" id="alternativtext-hint">
    Sag in höchstens 80 Zeichen, was auf dem
    Bild zu sehen ist.
  </p>
  <textarea
    class="field-input"
    id="alternativtext"
    name="alternativtext"
    rows="3"
    data-limit="80"
    aria-required="true"
    aria-invalid="false"
    aria-describedby="alternativtext-hint"></textarea>
  <p class="field-count" aria-hidden="true"></p>
  <p class="visually-hidden" role="status"></p>
</div>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfTextArea`

```vue-html
<DbfTextArea
  v-model="message"
  label="Deine Nachricht"
  hint="Schreib uns, worum es geht."
  :error="errors.message" />

<DbfTextArea
  v-model="alternativeText"
  label="Alternativtext"
  hint="Sag in höchstens 80 Zeichen, was …"
  :rows="3"
  :limit="80" />
```

```ts
defineOptions({ inheritAttrs: false })

const {
  label,
  hint,
  error,
  optional = false,
  readonly = false,
  disabled = false,
  rows = 5,
  limit,
} = defineProps<{
  label: string
  hint?: string
  error?: string
  optional?: boolean
  readonly?: boolean
  disabled?: boolean
  rows?: number
  limit?: number
}>()

const value = defineModel<string>({ required: true })
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `rows` | Prop | `number` | `5` | Zahl der Zeilen, die das Feld mindestens zeigt |
| `limit` | Prop | `number` | – | Die größte Länge in Zeichen. Mit `limit` zeigt die Komponente den Zähler, und Screenreader lesen ihn vor. Das Skript von oben brauchst du dann nicht. Den Text kürzt die Komponente nie (Vorschlag). Nur mit `hint`, der die Grenze nennt (Vorschlag); fehlt er, warnt die Komponente beim Entwickeln. |
| `v-model` | Model | `string` | – | Pflicht. Der Text im Feld |

`label`, `hint`, `error`, `optional`, `readonly` und `disabled` sind wie bei [`DbfTextField`](/komponenten/text-field#schnittstelle-vue-und-nuxt). Weitere Attribute wie `name` gibt die Komponente an das `<textarea>` weiter.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfTextArea(
    state: TextFieldState,
    label: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    error: String? = null,
    optional: Boolean = false,
    readOnly: Boolean = false,
    enabled: Boolean = true,
    rows: Int = 5,
    limit: Int? = null,
)
```

```kotlin
val message = rememberTextFieldState()

DbfTextArea(
    state = message,
    label = "Deine Nachricht",
    hint = "Schreib uns, worum es geht.",
    error = model.messageError,
)
```

- Grundlage ist dasselbe `OutlinedTextField` wie beim [Text Field in Jetpack Compose](/komponenten/text-field#schnittstelle-jetpack-compose), mit `lineLimits = TextFieldLineLimits.MultiLine(minHeightInLines = rows)`. Das Feld wächst mit dem Text, egal wie lang er wird (Vorschlag).
- Die Eingabetaste der Bildschirmtastatur beginnt eine neue Zeile. Eine Aktion wie „Senden“ bekommt sie nicht.
- Auf einer angeschlossenen Tastatur führt die Tabulatortaste zum nächsten Element. In einem mehrzeiligen Feld von Compose schreibt sie sonst einen Tabulator in den Text. Aus dem Feld kommt man dann nur rückwärts wieder heraus (Erfolgskriterium 2.1.2). Die Komponente fängt die Taste deshalb ab: mit `Modifier.onPreviewKeyEvent` und `focusManager.moveFocus(FocusDirection.Next)`.
- Mit `limit` steht unter dem Feld der Zähler (Vorschlag), im Slot `supportingText`. `InputTransformation.maxLength` setzt die Komponente nicht (Vorschlag), denn damit nimmt das Feld ab der Grenze keine Zeichen mehr an.
- Für TalkBack hat der Zähler `liveRegion = LiveRegionMode.Polite`. Die Komponente ändert den angesagten Text erst nach einer Pause von mindestens drei Sekunden (Vorschlag). Wie TalkBack ihn beim Schreiben vorliest, ist auf einem Gerät noch zu prüfen.

## Schnittstelle: SwiftUI

```swift
DbfTextArea(
    "Deine Nachricht",
    text: $model.message,
    hint: "Schreib uns, worum es geht.",
    error: model.messageError
)
```

```swift
public struct DbfTextArea: View {
    public init(
        _ label: LocalizedStringKey,
        text: Binding<String>,
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false,
        isReadOnly: Bool = false,
        rows: Int = 5,
        limit: Int? = nil
    )
}
```

- Grundlage ist `TextField` mit `axis: .vertical` und `.lineLimit(rows...)`: Das Feld zeigt mindestens so viele Zeilen und wächst mit dem Text (Vorschlag). Beschriftung, Hilfetext und Fehlermeldung sind wie beim [Text Field in SwiftUI](/komponenten/text-field#schnittstelle-swiftui).
- Mit `limit` steht unter dem Feld der Zähler (Vorschlag). VoiceOver sagt ihn nach einer Pause von mindestens drei Sekunden an (Vorschlag). Dafür sorgt `AccessibilityNotification.Announcement` (ab iOS&nbsp;17), mit niedriger Priorität, damit die Ansage nichts unterbricht.
- Eine Taste zum Schließen der Tastatur steht über ihr (`ToolbarItemGroup(placement: .keyboard)`), denn die Eingabetaste beginnt hier eine neue Zeile.
- Ob die Tabulatortaste einer angeschlossenen Tastatur das Feld verlässt, ist auf einem iPad noch zu prüfen.

## Verwendete Design-Tokens

Die Text Area nimmt die [Design-Tokens des Text Fields](/komponenten/text-field#verwendete-design-tokens). Dazu kommen:

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text-muted` | Der Zähler |
| `--dbf-color-role-text` | Der Zähler, wenn der Text zu lang ist |

## Verwandte Komponenten

- [Text Field](/komponenten/text-field){lang=en} – für eine Antwort, die in eine Zeile passt
- [Error Summary](/komponenten/error-summary){lang=en} – nennt oben im Formular alle Fehler und verlinkt auf ihre Felder
- [Dropdown](/komponenten/dropdown) – für eine Möglichkeit aus einer längeren Liste
- <span lang="en">Rich Text Editor</span> – für Text, den man formatiert (geplant)
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Textarea](https://design-system.service.gov.uk/components/textarea/){lang=en}.
- GOV.UK Design System (2026): [Character count](https://design-system.service.gov.uk/components/character-count/){lang=en} – Zähler, der nichts abschneidet und den Screenreader erst in einer Pause vorlesen.
- GOV.UK Frontend (2026): [character-count.mjs](https://github.com/alphagov/govuk-frontend/blob/main/packages/govuk-frontend/src/govuk/components/character-count/character-count.mjs){lang=en}. Der Quelltext dieses Zählers prüft den Text jede Sekunde, weil Programme zur Spracheingabe ihn ändern, ohne dass die Seite davon erfährt.
- Andrew (2026): [New to the web platform in June](https://web.dev/blog/web-platform-06-2026){lang=en}. <span lang="en">web.dev</span> – `field-sizing`, mit dem ein Feld ohne Skript wächst, in allen großen Browsern.
- MDN (2026): [attr()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/attr){lang=en} – die Funktion, mit der das CSS die Zahl aus `rows` liest. Safari kann das ab Version&nbsp;27.3, Firefox ab Version&nbsp;155, Chrome und Edge ab Version&nbsp;133.
- WHATWG (2026): [HTML Standard: Converting an entry list to a list of name-value pairs](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#converting-an-entry-list-to-a-list-of-name-value-pairs){lang=en} – wie Browser Zeilenumbrüche abschicken.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 4.1.3 [Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.7 [Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html){lang=en}.
- Google (2026): [TextFieldLineLimits.MultiLine](https://developer.android.com/reference/kotlin/androidx/compose/foundation/text/input/TextFieldLineLimits.MultiLine){lang=en}.
- Android Open Source Project (2026): [TextFieldKeyEventHandler.kt](https://github.com/androidx/androidx/blob/androidx-main/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/input/internal/TextFieldKeyEventHandler.kt){lang=en}. Der Quelltext von Compose, nach dem die Tabulatortaste in mehrzeiligen Feldern einen Tabulator schreibt.
- Apple (2026): [TextField, init(\_:text:axis:)](https://developer.apple.com/documentation/swiftui/textfield/init(_:text:axis:)-8rujz){lang=en} und [`AccessibilityNotification.Announcement`](https://developer.apple.com/documentation/accessibility/accessibilitynotification/announcement).
