---
title: Button
description: Der Button löst eine Aktion aus. Als Aufruf führt er zu einer anderen Seite. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Button

<p class="lead">Ein Button löst eine Aktion aus: absenden, speichern, herunterladen. Seine Form ist der Streifen aus dem Logo – nur an einem Ende abgerundet, und zwar am Ende in Leserichtung.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern.

<figure class="example"><div class="example-stage"><p><button type="button" class="button">Antrag herunterladen</button></p></div><figcaption class="example-caption">Der Hauptbutton einer Ansicht.</figcaption></figure>

## Wann verwenden

Nimm einen Button, wenn etwas passiert, sobald jemand ihn betätigt: Ein Formular wird abgeschickt, ein Dialog öffnet sich, eine Datei wird erzeugt. Im HTML ist das immer ein `<button>`.

Nimm einen Aufruf (Call to Action, `.call-to-action`), wenn es woanders hingeht: zu einer anderen Seite, zu einem Formular, zum Mitgliedsantrag. Ein Aufruf ist ein Link (`<a>`), der wie ein Button aussieht und einen Pfeil trägt. Der Pfeil zeigt: Hier geht es weiter.

Die Unterscheidung betrifft die Bedienung. Screenreader sagen Buttons und Links unterschiedlich an, und mit der Tastatur bedient man sie unterschiedlich. Wer einen Link erwartet und einen Button bekommt, ist überrascht – und umgekehrt.

## Wann nicht verwenden

- Für Verweise mitten im Fließtext nimmst du einen normalen Link. Ein Button würde den Lesefluss unterbrechen.
- Für die Navigation einer Website nimmst du die Navigation, keine Reihe von Buttons.
- Für eine Auswahl zwischen Optionen nimmst du Radiobuttons oder Checkboxen. Diese Komponenten sind noch in Planung.
- Pro Ansicht gibt es nur einen Hauptbutton. Entscheide, was die wichtigste Aktion ist. Alle anderen werden Nebenbuttons.

## Anatomie

<figure class="example"><div class="example-stage"><p><a class="call-to-action" href="#anatomie">Mitgliedsantrag ansehen</a></p></div><figcaption class="example-caption">Ein Aufruf mit allen Teilen: Fläche, Beschriftung und Pfeil.</figcaption></figure>

1. Fläche (container): trägt die Farbe der Aktion. Sie ist am Anfang gerade und am Ende abgerundet: auf einer Zeile als Halbkreis, auf mehreren Zeilen mit runden Ecken. Eine Form, die auf einer Seite rund ist, wirkt, als zeige sie dorthin. Darum liegt die Rundung am Ende, in Leserichtung (im Deutschen rechts) und passend zum Pfeil des Aufrufs. Die Form mit einer geraden und einer runden Seite stammt von den Streifen im Logo.
2. Beschriftung (label): sagt, was passiert. Immer Text und immer sichtbar – außer bei Schließen, Suchen und Drucken, die als Symbol allein stehen dürfen (siehe [Name und Rolle](#name-und-rolle)).
3. Symbol (icon), optional: steht vor der Beschriftung und unterstützt sie. Nur „Weiter“ und „Externer Link“ stehen hinter ihr, denn sie zeigen, wohin es geht.
4. Pfeil (arrow), nur beim Aufruf: Er rückt beim Darüberfahren mit dem Mauszeiger ein Stück nach vorn, wenn Bewegung erlaubt ist. Führt der Aufruf auf eine andere Website, steht statt des Pfeils das Symbol „Externer Link“.

Die englischen Namen in Klammern sind die Namen in allen Schnittstellen.

## Varianten

| Variante | Klasse | Wofür |
| --- | --- | --- |
| Hauptbutton | `.button` | Die wichtigste Aktion einer Ansicht. Höchstens einer pro Ansicht. |
| Nebenbutton | `.button-secondary` | Weitere Aktionen neben dem Hauptbutton, etwa „Abbrechen“ oder „Entwurf speichern“. |
| Leiser Button | `.button-quiet` | Aktionen mit wenig Gewicht, etwa „Filter zurücksetzen“. Sieht aus wie ein Link, hat aber dieselbe Trefferfläche wie die anderen Buttons. |
| Aufruf | `.call-to-action` | Ein Link, der zum nächsten Schritt führt. Höchstens einer pro Abschnitt. |

Warum nur ein Hauptbutton? Ein Hauptbutton zieht den Blick auf sich. Stehen zwei davon nebeneinander, muss man erst überlegen, welcher gemeint ist. Eine klare Rangfolge hilft allen, besonders Menschen mit kognitiven Einschränkungen.

<figure class="example"><div class="example-stage"><div class="stack"><div class="actions"><button type="button" class="button">Antrag absenden</button><button type="button" class="button-secondary">Entwurf speichern</button><button type="button" class="button-quiet">Eingaben löschen</button></div><p><a class="call-to-action" href="#varianten">Mitgliedsantrag ansehen</a></p></div></div><figcaption class="example-caption">Hauptbutton, Nebenbutton, leiser Button und Aufruf auf der normalen Seitenfläche.</figcaption></figure>

Das betonte Band setzt die Farbrollen neu. Der Hauptbutton wird hellblau mit dunkler Schrift, der Nebenbutton und der leise Button werden weiß. Du musst dafür nichts tun.

<figure class="example"><div class="example-stage"><section class="band band-emphasis"><div class="section page-content stack"><h3>Mitglied werden</h3><p><a class="call-to-action" href="#varianten">Mitgliedsantrag ansehen</a></p><div class="actions"><button type="button" class="button">Antrag absenden</button><button type="button" class="button-secondary">Entwurf speichern</button><button type="button" class="button-quiet">Eingaben löschen</button></div></div></section></div><figcaption class="example-caption">Alle Varianten auf dem betonten Band: Die Farben folgen den Rollen des Bandes.</figcaption></figure>

### Richtung

Die Rundung zeigt, wohin eine Aktion führt. Für die meisten Aktionen ist das vorwärts, deshalb ist die Rundung am Ende der Normalfall. Zwei Zusatzklassen ändern die Richtung. Du kombinierst sie mit `.button`, `.button-secondary`, `.button-quiet` oder `.call-to-action`.

| Richtung | Zusatzklasse | Form | Wofür |
| --- | --- | --- | --- |
| Vorwärts (Standard) | – | Am Ende abgerundet | Fast alle Aktionen: absenden, speichern, weiter |
| Zurück | `.button-backward` | Am Anfang abgerundet; beim Aufruf zeigt der Pfeil zurück und steht vor dem Text | „Zurück“, „Vorheriger Schritt“ |
| Ohne Richtung | `.button-nondirectional` | An beiden Enden abgerundet | Aktionen ohne Richtung, etwa Filter, Umschalter oder „Alle auswählen“. Nicht der Standard. |

<figure class="example"><div class="example-stage"><div class="stack"><div class="actions"><button type="button" class="button-secondary button-backward">Vorheriger Schritt</button><button type="button" class="button">Nächster Schritt</button></div><p><a class="call-to-action button-backward" href="#richtung">Zurück zur Übersicht</a></p><div class="actions"><button type="button" class="button-secondary button-nondirectional">Alle auswählen</button><button type="button" class="button-quiet button-nondirectional">Filter zurücksetzen</button></div></div></div><figcaption class="example-caption">Oben ein Schritt zurück und ein Schritt vor, in der Mitte ein Aufruf zurück mit Pfeil vor dem Text, unten zwei Buttons ohne Richtung.</figcaption></figure>

### Zu einer anderen Website

Führt ein Aufruf auf eine andere Website, bekommt er die Klasse `.link-external` und am Ende den versteckten Text „(externer Link)“ (Entscheidung D&#8209;052). Statt des Pfeils zeigt er dann das Symbol „Externer Link“. Ein Link trägt nie zwei Symbole. Er öffnet sich im selben Tab.

<figure class="example"><div class="example-stage"><p><a class="call-to-action link-external" href="https://www.w3.org/TR/WCAG22/">WCAG&nbsp;2.2 lesen<span class="visually-hidden"> (externer Link)</span></a></p></div><figcaption class="example-caption">Ein Aufruf zu einer anderen Website: An der Stelle des Pfeils steht das Symbol „Externer Link“.</figcaption></figure>

## Größen und Abstände

Es gibt eine Größe. Ein Button ist mindestens 48&#8239;px (3&#8239;rem) hoch und 44&#8239;px breit. Die Beschriftung hat innen 24&#8239;px Abstand zu den Seiten. Der Aufruf lässt am Ende Platz für den Pfeil.

| Plattform | Mindestgröße der Trefferfläche |
| --- | --- |
| Web | 44&#8239;×&#8239;44 CSS-Pixel, Höhe 48 CSS-Pixel |
| Android | 48&#8239;×&#8239;48&#8239;dp |
| iOS | 44&#8239;×&#8239;44&#8239;pt |

Große Trefferflächen helfen allen, die zittern, ein Smartphone mit einer Hand bedienen oder eine Maus schwer führen können. Die Höhe wächst mit der Schrift: Bei 200&#8239;% Textgröße wird der Button höher und bricht bei Bedarf um. Feste Höhen gibt es nicht. Die Rundung bleibt dabei so groß wie auf einer Zeile, nämlich die halbe Mindesthöhe. Aus dem Halbkreis werden so runde Ecken, und kein Buchstabe ragt über die Fläche hinaus.

Passen nur wenige Zeichen in eine Zeile, bekommt die Beschriftung eines Aufrufs mehr Platz. Das ist der Fall, wenn der Bildschirm schmaler als 13&#8239;rem ist, etwa bei 200&#8239;% Textgröße oder 200&#8239;% Zoom auf einem Smartphone. Der Abstand am Anfang schrumpft dann von 1,5 auf 0,75&#8239;rem, der Platz am Ende von 3 auf 2,5&#8239;rem. Der Pfeil steht 0,5 statt 1&#8239;rem vor dem Rand, und sein Abstand zur Beschriftung bleibt gleich. Beim Aufruf zurück tauschen Anfang und Ende die Werte, denn dort steht der Pfeil am Anfang.

So bleibt ab 360&#8239;px Bildschirmbreite auch ein Wort wie „Prinzipien“ ungeteilt, wenn der Aufruf so breit werden kann wie die Textspalte. „Mitmachen“ hat nur neun Buchstaben, ist aber breiter und braucht mehr Platz. Wo der Aufruf weniger Platz hat, etwa in einer Meldung, kann der Browser lange Wörter noch auf zwei Zeilen verteilen. Das lösen wir in der nächsten Etappe, zusammen mit den übrigen Komponenten.

Stehen mehrere Buttons nebeneinander, halte mindestens 8&#8239;px Abstand. Auf schmalen Bildschirmen dürfen sie untereinander rutschen. Der Hauptbutton steht dann oben.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Fläche in der Aktionsfarbe (`blue-700` hell, `blue-300` dunkel), Beschriftung in der Gegenfarbe |
| Zeiger darüber | Fläche eine Stufe dunkler (hell) oder heller (dunkel). Nur bei Geräten mit Maus. |
| Gedrückt | Der Button sinkt um einen Pixel nach unten, nur wenn Bewegung erlaubt ist |
| Fokus | Zweifarbiger Fokusrahmen: 3&#8239;px breite Linie in Neutral 950 mit gelbem Saum, im dunklen Modus umgekehrt (gelbe Linie, dunkler Saum) |
| Nicht verfügbar | Graue Fläche, gedämpfte Schrift, Mauszeiger „nicht erlaubt“, mit sichtbarer Begründung |
| Lädt | Der Ring aus dem Logo dreht sich vor der Beschriftung, höchstens 5 Sekunden lang; der Button reagiert nicht erneut |

### Fokus

Den Fokusrahmen siehst du, wenn du mit der Tabulatortaste auf einen Button gehst. Er besteht aus einer 3&#8239;px breiten dunklen Linie (Neutral 950) und einem gelben Saum darum. Im dunklen Modus ist es umgekehrt: gelbe Linie, dunkler Saum. Damit hebt er sich auf jeder Fläche ab: auf Weiß durch die dunkle Linie, auf Marineblau durch den gelben Saum. Komponenten verändern den Fokusrahmen nie.

<figure class="example"><div class="example-stage"><div class="stack"><div class="actions"><button type="button" class="button demo-focus">Antrag absenden</button><button type="button" class="button-secondary">Entwurf speichern</button></div></div></div><figcaption class="example-caption">Der erste Button zeigt den Fokusrahmen dauerhaft, damit man ihn auch im Druck sieht. Mit der Tabulatortaste siehst du ihn live.</figcaption></figure>

### Nicht verfügbar

Ein Button, der gerade nicht funktioniert, sagt, warum. Ein grauer Button ohne Erklärung lässt Menschen ratlos zurück. Deshalb gilt:

- Nimm lieber `aria-disabled="true"` als `disabled`. Der Button bleibt dann mit der Tastatur erreichbar, und Screenreader lesen ihn und seine Begründung vor. Mit `disabled` überspringt die Tastatur den Button, und die Begründung geht verloren.
- Schreib die Begründung sichtbar neben den Button und verknüpfe sie mit `aria-describedby`.
- Mit `aria-disabled` muss das Skript die Aktion selbst verhindern. Das Attribut allein blockiert nichts.
- Oft ist es besser, den Button aktiv zu lassen und beim Absenden zu erklären, was fehlt. Das ist bei Formularen der Normalfall.

<figure class="example"><div class="example-stage"><div class="stack"><p><button type="button" class="button" aria-disabled="true" aria-describedby="button-grund-beispiel">Antrag absenden</button></p><p id="button-grund-beispiel">Du kannst den Antrag absenden, sobald du die Satzung bestätigt hast.</p></div></div><figcaption class="example-caption">Nicht verfügbar mit sichtbarer Begründung, die mit dem Button verknüpft ist.</figcaption></figure>

### Lädt

Dauert eine Aktion länger als etwa eine Sekunde, zeigt der Button, dass er arbeitet. Er bekommt `aria-busy="true"`, und vor der Beschriftung erscheint der Ring aus dem Logo. Der Ring dreht sich nur, wenn die Person keine reduzierte Bewegung eingestellt hat, und auch dann höchstens 5 Sekunden lang. Danach steht er still, auch wenn die Aktion noch läuft. Die Beschriftung bleibt stehen, damit der Button seine Breite behält und niemand den Faden verliert.

Die eigentliche Information trägt der Statustext, nicht der Ring: Ein Statusbereich (`role="status"`) meldet, was gerade passiert („Der Antrag wird gesendet.“), und später das Ergebnis. Screenreader lesen ihn vor, weil er ein Live-Bereich ist. Das ist nötig, weil nicht alle Screenreader `aria-busy` ansagen. Während der Button lädt, löst ein erneuter Klick nichts aus.

<figure class="example"><div class="example-stage"><div class="stack"><p><button type="button" class="button" aria-busy="true">Antrag absenden</button></p><p role="status">Der Antrag wird gesendet.</p></div></div><figcaption class="example-caption">Ladezustand: Der Ring aus dem Logo dreht sich, ein Statusbereich meldet den Vorgang.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus wird der Hauptbutton hellblau mit fast schwarzer Schrift. In den Kontrastmodi von Windows bekommt jeder Button einen Rahmen in der Systemfarbe für Buttons, weil die Flächenfarbe dort entfällt. Ein nicht verfügbarer Button erscheint dort in der Systemfarbe für deaktivierten Text (`GrayText`). Im Druck werden Buttons und Aufrufe ausgeblendet, denn auf Papier kann man nichts anklicken. Nur die Beispiele in diesem Handbuch zeigen sie auch gedruckt, als Umriss. Steht auf einer Seite, die gedruckt werden soll, ein wichtiger Aufruf, schreib die Adresse zusätzlich in den Text.

## Verhalten

| Taste | Button | Aufruf (Link) |
| --- | --- | --- |
| Tabulatortaste | Fokus auf den Button | Fokus auf den Link |
| Eingabetaste | Löst die Aktion aus | Öffnet das Ziel |
| Leertaste | Löst die Aktion aus | Scrollt die Seite (Verhalten des Browsers) |

Ein Button löst seine Aktion beim Loslassen aus, nicht beim Drücken. Wer versehentlich drückt, kann den Finger oder Zeiger noch wegziehen.

Auf Touchgeräten gibt es keinen Zustand „Zeiger darüber“. Ein Button darf deshalb nie Informationen erst beim Darüberfahren zeigen.

Bewegung gibt es nur, wenn die Person sie zulässt: das kurze Absinken beim Drücken, der Pfeil des Aufrufs und der drehende Ring. Farbwechsel dauern 120&#8239;ms.

## Barrierefreiheit

### Name und Rolle

Der zugängliche Name eines Buttons ist seine Beschriftung. Screenreader sagen den Namen und die Rolle an – je nach Programm „Schalter“, „Taste“ oder „Schaltfläche“. Ein Aufruf wird als „Link“ angesagt. Führt er auf eine andere Website, endet sein Name mit „(externer Link)“.

Ein Button nur mit Symbol braucht einen Namen. Schreib ihn als Text mit der Klasse `.visually-hidden` in den Button: Screenreader lesen ihn vor, und Übersetzungsprogramme im Browser übersetzen ihn mit. Ein `aria-label` erfüllt WCAG auch, wird aber nicht immer übersetzt. Das Symbol selbst bekommt `aria-hidden="true"`. Reine Symbolbuttons sind die Ausnahme: nur Schließen, Suchen und Drucken, in Playern auch Abspielen und Pause. Sie zeigen ihren Namen zusätzlich als Tooltip, also als kleines Schild am Symbol (siehe [Symbole](/marke/symbole#symbole-ohne-wort)). Die Startseite ist ein Link (`<a>`), kein Button. Auch er darf nur das Symbol zeigen.

Steht die Beschriftung sichtbar da, schreibst du kein abweichendes `aria-label`. Wer per Sprache steuert, spricht die sichtbare Beschriftung aus. Ein anderer Name im Code würde das verhindern.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | --- | --- |
| Weiße Schrift auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Weiße Schrift auf `blue-800` (Zeiger darüber) | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Dunkle Schrift (`neutral-950`) auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Dunkle Schrift auf `blue-300`, betontes Band | hell | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen des Nebenbuttons (`neutral-600`) auf Weiß | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen des Nebenbuttons (`neutral-400`) auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Fokuslinie `neutral-950` auf Weiß | hell | 17,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gelber Fokussaum auf `blue-800` (betontes Band) | hell | 8,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Ein nicht verfügbarer Button ist von den Kontrastanforderungen ausgenommen. Seine Schrift erreicht trotzdem etwa 4,1&#8239;:&#8239;1, damit man ihn noch lesen kann.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.4.6 Kontrast (erweitert), 1.4.11 Nicht-Text-Kontrast, 2.1.1 Tastatur, 2.4.7 und 2.4.13 Sichtbarer Fokus und Fokus-Darstellung, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 4.1.2 Name, Rolle, Wert. Für Bewegung gilt außerdem 2.3.3 Animation durch Interaktionen.

## Inhaltliche Richtlinien

- Die Beschriftung nennt, was passiert: ein Verb und ein Objekt. „Antrag herunterladen“, „Termin speichern“, „Newsletter abonnieren“.
- Das Wichtigste steht vorn. Viele Menschen lesen nur die ersten zwei Wörter eines Links oder Buttons.
- Kein „Hier klicken“, kein „Mehr“, kein „Weiter“ ohne Ziel. Screenreader bieten Listen aller Buttons und Links an – dort muss jede Beschriftung allein verständlich sein.
- Schreib nach deutscher Rechtschreibung: nur das erste Wort und Substantive groß. Also „Antrag herunterladen“, nicht „Antrag Herunterladen“.
- Kurz bleiben: zwei bis vier Wörter. Kein Punkt am Ende.
- Bei Dateien nennst du Format und Größe: „Jahresbericht herunterladen (PDF, 2&#8239;MB)“.
- Duzen wie im ganzen Auftritt: „Mitglied werden“, nicht „Werden Sie Mitglied“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Ein Hauptbutton „Antrag absenden“, daneben ein Nebenbutton „Entwurf speichern“ | Zwei Hauptbuttons nebeneinander |
| „Satzung herunterladen (PDF, 300&#8239;KB)“ | „Hier klicken“ |
| `<a class="call-to-action" href="/mitglied-werden">` für einen Seitenwechsel | `<button>` mit Skript, das die Seite wechselt |
| Nicht verfügbar mit `aria-disabled` und sichtbarer Begründung | `disabled` ohne Erklärung |
| Einfarbige Fläche in der Aktionsfarbe | Verläufe, Schatten oder Leuchteffekte am Button |
| Rundung am Ende bei „Weiter“, am Anfang bei „Zurück“ (`.button-backward`) | Rundung am Anfang bei „Antrag absenden“ – der Button scheint zurückzuzeigen |
| `.button-nondirectional` für Filter und Umschalter | Beidseitig runde Buttons als Standard für alle Aktionen |
| Symbolbutton mit verstecktem Namen „Schließen“ | Symbolbutton ohne Namen |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Sie funktionieren nur auf den passenden Elementen: Buttons auf `<button>`, Aufrufe auf `<a>`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.button` | Hauptbutton |
| `.button-secondary` | Nebenbutton mit Rahmen |
| `.button-quiet` | Leiser Button, unterstrichen |
| `.call-to-action` | Aufruf: Link mit Pfeil |
| `.link-external` | Zusatz für Aufrufe zu einer anderen Website: Symbol „Externer Link“ statt des Pfeils. Immer mit dem versteckten Text „(externer Link)“. |
| `.button-backward` | Zusatz: am Anfang abgerundet, für Aktionen zurück; beim Aufruf zeigt der Pfeil zurück und steht vor dem Text |
| `.button-nondirectional` | Zusatz für Buttons: an beiden Enden abgerundet, für Aktionen ohne Richtung (nicht der Standard). Nie beim Aufruf, denn er führt immer irgendwohin. |
| `.actions` | Reihe aus Buttons und Aufrufen, bricht auf schmalen Bildschirmen um |
| `aria-disabled="true"` | Nicht verfügbar (bevorzugt), mit `aria-describedby` auf die Begründung |
| `disabled` | Nicht verfügbar, nur wenn keine Begründung möglich ist |
| `aria-busy="true"` | Lädt: Ring vor der Beschriftung (nur `.button`) |

```html
<!-- Hauptbutton: Aktion -->
<button type="submit" class="button">Antrag absenden</button>

<!-- Nebenbutton und leiser Button in einer Reihe -->
<div class="actions">
  <button type="button" class="button-secondary">Entwurf speichern</button>
  <button type="reset" class="button-quiet">Eingaben löschen</button>
</div>

<!-- Aufruf: führt zu einer anderen Seite -->
<a class="call-to-action" href="/mitglied-werden">Mitgliedsantrag ansehen</a>

<!-- Aufruf zu einer anderen Website: kein Leerzeichen vor </a> -->
<a class="call-to-action link-external" href="https://www.w3.org/TR/WCAG22/">WCAG 2.2 lesen<span
  class="visually-hidden"> (externer Link)</span></a>

<!-- Richtung: zurück und ohne Richtung -->
<button type="button" class="button-secondary button-backward">Vorheriger Schritt</button>
<a class="call-to-action button-backward" href="/uebersicht">Zurück zur Übersicht</a>
<button type="button" class="button-secondary button-nondirectional">Alle auswählen</button>

<!-- Nicht verfügbar, mit Begründung -->
<button type="submit" class="button" aria-disabled="true" aria-describedby="grund">
  Antrag absenden
</button>
<p id="grund">Du kannst den Antrag absenden, sobald du die Satzung bestätigt hast.</p>

<!-- Lädt -->
<button type="submit" class="button" aria-busy="true">Antrag absenden</button>
<p role="status">Der Antrag wird gesendet.</p>

<!-- Nur Symbol -->
<button type="button" class="button-quiet">
  <span class="icon icon-close" aria-hidden="true"></span>
  <span class="visually-hidden">Schließen</span>
</button>
```

Gib bei jedem `<button>` den `type` an. Ohne Angabe schickt ein Button in einem Formular das Formular ab.

## Schnittstelle: Vue und Nuxt

Die folgenden Beispiele beschreiben die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfButton`

```vue
<DbfButton variant="primary" type="submit" :loading="isSending" loading-label="Der Antrag wird gesendet."
  :disabled-reason="accepted ? undefined : 'Du kannst den Antrag absenden, sobald du die Satzung bestätigt hast.'"
  @click="send">
  Antrag absenden
</DbfButton>
```

```ts
const {
  variant = 'primary',
  direction = 'forward',
  type = 'button',
  loading = false,
  loadingLabel,
  disabledReason,
} = defineProps<{
  variant?: 'primary' | 'secondary' | 'quiet'
  direction?: 'forward' | 'backward' | 'none'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  loadingLabel?: string
  disabledReason?: string
}>()

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

defineSlots<{
  default(): any
  icon?(): any
  trailingIcon?(): any
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `variant` | Prop | `'primary' \| 'secondary' \| 'quiet'` | `'primary'` | Variante; `primary` ergibt `.button` |
| `direction` | Prop | `'forward' \| 'backward' \| 'none'` | `'forward'` | Richtung der Rundung; `backward` ergibt `.button-backward`, `none` ergibt `.button-nondirectional` |
| `type` | Prop | `'button' \| 'submit' \| 'reset'` | `'button'` | Typ des nativen `<button>` |
| `loading` | Prop | `boolean` | `false` | Setzt `aria-busy="true"`, zeigt den Ring und ignoriert weitere Klicks |
| `loadingLabel` | Prop | `string` | – | Text für den Statusbereich, solange `loading` aktiv ist |
| `disabledReason` | Prop | `string` | – | Macht den Button nicht verfügbar (`aria-disabled`) und zeigt die Begründung sichtbar an, verknüpft über `aria-describedby` mit einer ID aus `useId()` |
| `click` | Event | `[event: MouseEvent]` | – | Wird nicht ausgelöst, solange `loading` oder `disabledReason` gesetzt ist |
| `default` | Slot | – | – | Die Beschriftung |
| `icon` | Slot | – | – | Optionales Symbol vor der Beschriftung, wird mit `aria-hidden` versehen |
| `trailingIcon` | Slot | – | – | Optionales Symbol hinter der Beschriftung, nur „Weiter“ und „Externer Link“; wird mit `aria-hidden` versehen |

Einen Prop `disabled` ohne Begründung gibt es bewusst nicht. Wer einen Button auf „nicht verfügbar“ setzt, muss sagen, warum.

### `DbfCallToAction`

```vue
<DbfCallToAction href="/mitglied-werden">Mitgliedsantrag ansehen</DbfCallToAction>
```

```ts
const { href, direction = 'forward' } = defineProps<{
  href: string
  direction?: 'forward' | 'backward'
}>()

defineSlots<{
  default(): any
}>()
```

`DbfCallToAction` rendert ein `<NuxtLink :to="href" class="call-to-action">`. Ziele in der App öffnen sich so ohne Neuladen, alle anderen als normaler Link im selben Tab. Bei einem Ziel auf einer anderen Website setzt die Komponente selbst `.link-external` und den versteckten Text „(externer Link)“. `direction` wirkt wie beim `DbfButton`; bei `backward` zeigt der Pfeil zurück und steht vor dem Text. Eine Richtung `none` gibt es beim Aufruf nicht, denn er führt immer irgendwohin. Ein Aufruf hat keinen Ladezustand und keinen Zustand „nicht verfügbar“: Ein Link, der nirgendwohin führt, gehört nicht auf die Seite.

### `DbfIconButton`

```vue
<DbfIconButton icon="close" label="Schließen" @click="close" />
```

```ts
const { icon, label, variant = 'quiet' } = defineProps<{
  icon: 'close' | 'search' | 'print'
  label: string
  variant?: 'secondary' | 'quiet'
}>()

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
```

`DbfIconButton` ist der Button, der nur ein Symbol zeigt. `icon` lässt nur die drei Symbole zu, die als Button ohne Wort stehen dürfen. `label` ist Pflicht: Die Komponente schreibt den Namen als versteckten Text (`.visually-hidden`) in den Button und zeigt ihn als Tooltip, sobald es die Komponente Tooltip gibt. Die Startseite ist ein Link und gehört zur Navigation, nicht zu dieser Komponente.

## Schnittstelle: Jetpack Compose

Die folgenden Beispiele beschreiben die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

```kotlin
enum class DbfButtonVariant { Primary, Secondary, Quiet }
enum class DbfButtonDirection { Forward, Backward, None }

@Composable
fun DbfButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: DbfButtonVariant = DbfButtonVariant.Primary,
    direction: DbfButtonDirection = DbfButtonDirection.Forward,
    enabled: Boolean = true,
    loading: Boolean = false,
    content: @Composable RowScope.() -> Unit,
)
```

```kotlin
DbfButton(onClick = { viewModel.send() }, loading = state.isSending) {
    Text("Antrag absenden")
}
```

- Grundlage sind die Material-3-Komponenten `Button` (Primary), `OutlinedButton` (Secondary) und `TextButton` (Quiet), eingefärbt über das Theme des Vereins.
- Die Form ist für `Forward` `RoundedCornerShape(topEnd = r, bottomEnd = r)`, für `Backward` `RoundedCornerShape(topStart = r, bottomStart = r)` und für `None` `RoundedCornerShape(r)`, mit `r` gleich `DbfTokens.Sizes.radiusButtonEnd` (24&#8239;dp, die halbe Mindesthöhe). Auf einer Zeile ist das Ende ein Halbkreis, auf mehreren Zeilen hat es runde Ecken. `Start` und `End` folgen der Leserichtung; in Sprachen mit Schrift von rechts nach links wechselt die Rundung also die Seite.
- Die Mindesthöhe ist 48&#8239;dp (`DbfTokens.Sizes.targetAndroid`); `minimumInteractiveComponentSize()` sichert die Trefferfläche.
- Die Beschriftung verwendet einen Textstil in `sp` und darf umbrechen. Der Button wächst mit der Schriftgröße bis 200&#8239;%.
- `loading = true` zeigt den Ring aus dem Logo und setzt `Modifier.semantics { stateDescription = "Wird geladen" }`. Klicks werden ignoriert. Der Ring dreht sich höchstens 5 Sekunden lang; ist „Animationen entfernen“ in den Bedienungshilfen aktiv, steht er von Anfang an still. Was passiert, meldet ein Statustext mit `liveRegion = LiveRegionMode.Polite`.
- `enabled = false` nur zusammen mit einem sichtbaren Text, der erklärt, warum.

```kotlin
enum class DbfIconButtonSymbol { Close, Search, Print }

@Composable
fun DbfIconButton(
    symbol: DbfIconButtonSymbol,
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
)
```

- `DbfIconButton` zeigt nur ein Symbol. Grundlage ist `IconButton` aus Material&nbsp;3 mit 48&#8239;dp Trefferfläche und dem Symbol des Systems aus Material Symbols Rounded.
- `label` ist Pflicht. Er wird die `contentDescription` des Symbols und der Text eines `PlainTooltip` in einer `TooltipBox`, der bei langem Drücken und mit der Maus erscheint.

## Schnittstelle: SwiftUI

Die folgenden Beispiele beschreiben die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

```swift
DbfButton("Antrag absenden", variant: .primary) {
    model.send()
}

// oder als Stil für einen Systembutton
Button("Antrag absenden") { model.send() }
    .buttonStyle(.dbfPrimary)
```

```swift
public enum DbfButtonVariant { case primary, secondary, quiet }
public enum DbfButtonDirection { case forward, backward, none }

public struct DbfButton: View {
    public init(_ title: LocalizedStringKey,
                variant: DbfButtonVariant = .primary,
                direction: DbfButtonDirection = .forward,
                isLoading: Bool = false,
                action: @escaping () -> Void)
}

extension ButtonStyle where Self == DbfButtonStyle {
    public static var dbfPrimary: DbfButtonStyle { get }
    public static var dbfSecondary: DbfButtonStyle { get }
    public static var dbfQuiet: DbfButtonStyle { get }
}
```

- Die Fläche ist für `.forward` `UnevenRoundedRectangle(topLeadingRadius: 0, bottomLeadingRadius: 0, bottomTrailingRadius: r, topTrailingRadius: r)` mit `r` gleich `DbfTokens.Sizes.radiusButtonEnd`, höchstens der halben Höhe, für `.backward` gespiegelt (`Leading` gerundet) und für `.none` `RoundedRectangle(cornerRadius: r)`. `Leading` und `Trailing` folgen der Leserichtung.
- Die Schrift ist `Font.custom("Inter", size: DbfTokens.Sizes.textSizeBody, relativeTo: .body)` und wächst mit Dynamic Type, auch in den großen Stufen. Abstände wachsen mit `@ScaledMetric(relativeTo: .body)`.
- Die Mindesthöhe ist 44&#8239;pt (`DbfTokens.Sizes.targetIos`). Bei großen Schriftstufen darf die Beschriftung umbrechen; stehen zwei Buttons nebeneinander, wechseln sie mit `ViewThatFits` untereinander.
- Die Fläche ist immer deckend, nie Liquid Glass.
- `isLoading` zeigt den Ring aus dem Logo und setzt `.accessibilityValue("Wird geladen")`. Der Ring dreht sich höchstens 5 Sekunden lang; bei `accessibilityReduceMotion` steht er von Anfang an still. Was passiert, meldet ein Statustext, den VoiceOver mit `AccessibilityNotification.Announcement` vorliest.
- Ist „Fetter Text“ aktiv (`legibilityWeight == .bold`), wird die Beschriftung eine Stufe kräftiger.

```swift
DbfIconButton(.close, label: "Schließen") { dismiss() }
```

- `DbfIconButton` zeigt nur ein Symbol: ein `Button` mit `Label(label, systemImage:)` und `.labelStyle(.iconOnly)`, mit den SF Symbols `xmark`, `magnifyingglass` und `printer`.
- VoiceOver liest `label` vor. `.help(label)` zeigt ihn als Tooltip, wenn ein Zeiger darüberfährt. Die Trefferfläche misst mindestens 44&#8239;×&#8239;44&#8239;pt.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-action` | Fläche des Hauptbuttons und des Aufrufs |
| `--dbf-color-role-action-hover` | Fläche beim Darüberfahren |
| `--dbf-color-role-on-action` | Beschriftung auf der Fläche |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Beschriftung des Neben- und des leisen Buttons |
| `--dbf-color-role-border-control` | Rahmen des Nebenbuttons |
| `--dbf-color-role-border`, `--dbf-color-role-text-muted` | Nicht verfügbar |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Fokusrahmen |
| `--dbf-radius-button-end` | Rundung am Ende (beziehungsweise am Anfang oder an beiden Enden): die halbe Mindesthöhe |
| `--dbf-border-control` (über `border-control`) | Rahmenstärke 2&#8239;px |
| `--dbf-focus-outline`, `--dbf-focus-halo` | Stärke von Fokuslinie und Fokussaum |
| `--dbf-target-web`, `--dbf-target-android`, `--dbf-target-ios` | Mindestgröße der Trefferfläche |
| `--dbf-motion-duration-quick`, `--dbf-motion-easing-standard` (über `ease-standard`) | Dauer und Kurve der Farbwechsel |
| `--dbf-icon-scale-default`, `icon-forward`, `icon-back`, `icon-external` | Größe und Form des Pfeils im Aufruf, des Symbols „Externer Link“ und der Symbole in Buttons |
| `--dbf-reading-direction` | Spiegelt den Pfeil des Aufrufs in Sprachen mit Schrift von rechts nach links |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- Link – für Verweise im Text (geplant)
- Dialog – öffnet sich oft über einen Button (geplant)
- [Bausteine für Seiten](/digital/bausteine) – das betonte Band, auf dem Aufrufe oft stehen
- [Alle Komponenten](/komponenten/)

## Quellen

- W3C (2023): [WCAG&nbsp;2.2](https://www.w3.org/TR/WCAG22/).
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.4.13 [Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.5 [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.3.3 [Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html){lang=en}.
- W3C (2023): [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/), `aria-disabled` und `aria-busy`.
- Mozilla (2026): [`forced-colors`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors) – Kontrastmodi von Windows.
- Fitts (1954): [The information capacity of the human motor system in controlling the amplitude of movement](https://doi.org/10.1037/h0055392){lang=en}. <span lang="en">Journal of Experimental Psychology</span> 47(6), 381–391.
- Nielsen (2009): [First 2 Words: A Signal for the Scanning Eye](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- W3C (2021): [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/){lang=en}.
- Google (2026): [Compose Material 3 – Release Notes](https://developer.android.com/jetpack/androidx/releases/compose-material3){lang=en}.
