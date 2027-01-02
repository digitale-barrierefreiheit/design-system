---
title: Popover
description: Ein Popover öffnet mit einem Klick eine kleine Fläche neben einem Button. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import PopoverExample from '../.vitepress/theme/components/PopoverExample.vue'
</script>

# <span lang="en">Popover</span>

<p class="lead">Ein Popover ist eine kleine Fläche, die sich mit einem Klick neben ihrem Button öffnet. Es zeigt eine kurze Erklärung oder ein paar Einstellungen. Der Rest der Seite bleibt dabei bedienbar.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div class="stack"><div class="demo-video"><p class="demo-video-title">So entstehen gute Untertitel</p><p class="demo-video-subtitle">Zuerst schreibst du auf, was gesagt wird.</p></div><div class="demo-popover"><div class="demo-popover-place"><button class="button-secondary popover-button" type="button">Untertitel einstellen</button><div class="popover"><fieldset class="segmented-button" role="radiogroup"><legend>Größe der Untertitel</legend><label class="segment"><input class="segment-control" type="radio" name="bild-groesse" checked>Normal</label><label class="segment"><input class="segment-control" type="radio" name="bild-groesse">Groß</label></fieldset><label class="switch switch-with-check-mark"><input class="switch-control" type="checkbox" role="switch" checked>Dunkle Fläche hinter den Untertiteln</label></div></div><div class="demo-popover-page stack"><p>Das Video erklärt in drei Minuten, worauf es bei Untertiteln ankommt. Wer lieber liest, findet hier alles als Text.</p><p>Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag. Lies ihn genau durch, denn Namen und Fachwörter stimmen oft nicht.</p><p>Zeig das Video danach jemandem, der es noch nicht kennt. Kann diese Person alles mitlesen, ohne anzuhalten? Dann sind die Untertitel lang genug zu sehen.</p></div></div></div></div><figcaption class="example-caption">Zwei Einstellungen für die Untertitel. Das Popover verdeckt nur Text, das Video bleibt zu sehen.</figcaption></figure>

## Wann verwenden

Nimm ein Popover in drei Fällen:

- Einige wenige Einstellungen gehören zu etwas, das man beim Einstellen sehen will. Ein Beispiel sind die Untertitel eines Videos: Man ändert ihre Größe und sieht sofort das Ergebnis.
- Eine kurze Erklärung hilft nur einigen, und an dieser Stelle darf sich nichts verschieben, etwa in einer Zeile mit Buttons.
- In einer Toolbar ist ein Button grau, weil er gerade nichts bewirken kann. Drückt ihn jemand, sagt ein Popover, warum (siehe [Der Grund eines grauen Buttons](#der-grund-eines-grauen-buttons)).

Der Button steht unter dem, worum es geht, etwa unter dem Video. Denn meistens öffnet sich das Popover nach unten und verdeckt, was dort steht. In einer [Toolbar](/komponenten/toolbar) steht der Button über dem Inhalt, und das Popover verdeckt dessen Anfang. Für Einstellungen nimmst du es dort deshalb nur, wenn man den Inhalt dabei nicht sehen muss.

## Wann nicht verwenden

- Im laufenden Text nimmst du für eine Erklärung eine [Disclosure](/komponenten/disclosure). Sie schiebt den Text darunter weiter und verdeckt nichts.
- Was alle wissen müssen, steht nie in einem Popover: Kosten, Fristen, Warnungen und Fehler. Ein Popover kann man übersehen oder aus Versehen schließen.
- Eine Liste von Seiten gehört in eine [Navigation](/komponenten/navigation). Ein Menü, das über der Seite liegt, bemerkt man bei starker Vergrößerung oft nicht.
- Fragst du vor einer Aktion nach, die sich nicht rückgängig machen lässt, nimmst du einen [Dialog](/komponenten/dialog).
- Brauchst du mehr als vier Einstellungen oder mehr als drei Sätze, nimmst du eine eigene Seite.
- Ein Popover öffnet sich nie von selbst, auch nicht, wenn der Zeiger auf seinem Button ruht.
- Aus einem Popover öffnet sich kein zweites.

## Anatomie

1. Button (<span lang="en">button</span>): ein Nebenbutton oder ein leiser Button. Seine Ecken sind gerade, wie bei allem, was etwas aufklappt.
2. Symbol (<span lang="en">icon</span>): „Aufklappen“ direkt hinter dem letzten Wort, offen „Zuklappen“, wie bei der Disclosure
3. Fläche (<span lang="en">surface</span>): direkt unter dem Button, mit einem kräftigen Rahmen und dem leisen Schatten einer [Card](/komponenten/card). Ohne Schatten sähe ein Popover mit nur einem Satz aus wie ein Text Field mit einer Antwort.
4. Inhalt (<span lang="en">content</span>): der Text oder die Einstellungen
5. Button zum Schließen (<span lang="en">close</span>): ein Nebenbutton am Ende, nur in sehr niedrigen Fenstern und in älteren Browsern (siehe [Wo sich das Popover öffnet](#wo-sich-das-popover-offnet))

Auf Websites und in Android-Apps hat das Popover keinen Titel, denn sein Button sagt schon, worum es geht. Auch eine Spitze, die auf den Button zeigt, gibt es dort nicht. Meistens steht das Popover direkt am Button, und der Button bleibt hervorgehoben. So sieht man, was zusammengehört.

Die Seite dahinter wird nicht dunkler, denn man kann sie weiter benutzen.

## Varianten

### Eine Erklärung

<figure class="example"><div class="example-stage" inert><div class="demo-popover"><div class="actions"><div class="demo-popover-place"><button class="button-quiet popover-button" type="button">Was ist Audiodeskription?</button><div class="popover"><p>Bei einer Audiodeskription beschreibt eine Stimme in den Sprechpausen, was im Bild zu sehen ist. Das hilft allen, die wenig oder nichts sehen.</p></div></div><button class="button-quiet" type="button">Text zum Video lesen</button></div><div class="demo-popover-page stack"><p>Das Video erklärt in drei Minuten, worauf es bei Untertiteln ankommt. Wer lieber liest, findet hier alles als Text.</p><p>Schreib zuerst auf, was im Video gesagt wird. Viele Programme machen dir dafür einen Vorschlag.</p></div></div></div><figcaption class="example-caption">Eine Erklärung in der Zeile mit Buttons unter einem Video. Die Buttons und der Text bleiben an ihrem Platz.</figcaption></figure>

Eine Erklärung hat ein bis drei Sätze. Der Button stellt die Frage, das Popover beantwortet sie.

Ein Link im Popover ist erlaubt, etwa zu einer Seite, die mehr zum Thema sagt.

### Einstellungen

Das Beispiel am Anfang der Seite zeigt zwei Einstellungen. Einstellungen in einem Popover gelten sofort. Deshalb gibt es darin keinen Button zum Speichern, und beim Schließen geht nichts verloren.

Erlaubt sind [Switches](/komponenten/switch) und [Segmented Buttons](/komponenten/segmented-button). [Radio Buttons](/komponenten/radio-button) sind erlaubt, wenn sie nur das Aussehen ändern. [Checkboxen](/komponenten/checkbox) und Felder zum Schreiben gehören nicht hinein, denn sie gelten erst, wenn man sie abschickt.

### Der Grund eines grauen Buttons

In einer Toolbar bleibt ein Button stehen und wird grau, wenn er gerade nichts bewirken kann (siehe [Nicht verfügbar in einer Toolbar](/komponenten/toolbar#nicht-verfügbar)). Drückt ihn jemand, sagt ein Popover, warum. Dieses Popover ist kleiner als die anderen und schließt sich leichter:

- Es enthält einen einzigen Satz und ist nur so breit wie dieser Satz.
- Der Button behält seine Form und bekommt kein Symbol. Solange der Satz zu sehen ist, hat der Button einen Rahmen in der Textfarbe, doppelt so stark wie sonst.
- Das Popover schließt sich mit jedem Klick, auch mit einem Klick auf den Satz. Nur wer noch einmal auf den grauen Button klickt, sieht den Satz weiter. Das Popover schließt sich auch, sobald jemand weiterschreibt oder den Fokus bewegt. Einen Button „Schließen“ braucht es deshalb nie.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite | 432&#8239;px bei normaler Schriftgröße, bei jedem Popover gleich. Nur das Popover mit dem Grund eines grauen Buttons ist so breit wie sein Satz. In einem schmalen Fenster bleiben auf beiden Seiten 20&#8239;px frei. |
| Abstand zum Button | 8&#8239;px |
| Abstand zwischen Rahmen und Inhalt | 12&#8239;px, ab einem 640&#8239;px breiten Fenster 16&#8239;px, in Fenstern unter 20&#8239;rem Breite 8&#8239;px |
| Rahmen | kräftig, 2&#8239;px stark und mit geraden Ecken |
| Schatten | 4&#8239;px zur Seite und nach unten, ohne Unschärfe, wie bei einer Card |
| Abstand zwischen den Teilen | 12&#8239;px |

### Wo sich das Popover öffnet

Das Popover nimmt den ersten dieser Plätze, an dem es ins Fenster passt:

1. unter dem Button, beide beginnen an derselben Stelle
2. unter dem Button, beide enden an derselben Stelle
3. unter dem Button, so weit verschoben, dass es ins Fenster passt
4. über dem Button
5. in der Mitte des Fensters

<figure class="example"><div class="example-stage" inert><div class="demo-places" role="img" aria-label="Fünf kleine Fenster, jedes mit einem Button und seinem Popover"><div class="demo-place"><svg viewBox="0 0 90 64"><rect class="demo-place-button" x="6" y="10" width="24" height="8"/><rect class="demo-place-popover" x="6" y="21" width="62" height="24"/><path class="demo-place-text" d="M11 28h52"/><path class="demo-place-text" d="M11 34h38"/><rect class="demo-place-window" x="1" y="1" width="88" height="62"/></svg><p>1</p></div><div class="demo-place"><svg viewBox="0 0 90 64"><rect class="demo-place-button" x="60" y="10" width="24" height="8"/><rect class="demo-place-popover" x="22" y="21" width="62" height="24"/><path class="demo-place-text" d="M27 28h52"/><path class="demo-place-text" d="M27 34h38"/><rect class="demo-place-window" x="1" y="1" width="88" height="62"/></svg><p>2</p></div><div class="demo-place"><svg viewBox="0 0 90 64"><rect class="demo-place-button" x="33" y="10" width="24" height="8"/><rect class="demo-place-popover" x="22" y="21" width="62" height="24"/><path class="demo-place-text" d="M27 28h52"/><path class="demo-place-text" d="M27 34h38"/><rect class="demo-place-window" x="1" y="1" width="88" height="62"/></svg><p>3</p></div><div class="demo-place"><svg viewBox="0 0 90 64"><rect class="demo-place-button" x="6" y="48" width="24" height="8"/><rect class="demo-place-popover" x="6" y="21" width="62" height="24"/><path class="demo-place-text" d="M11 28h52"/><path class="demo-place-text" d="M11 34h38"/><rect class="demo-place-window" x="1" y="1" width="88" height="62"/></svg><p>4</p></div><div class="demo-place"><svg viewBox="0 0 90 64"><rect class="demo-place-popover" x="6" y="5" width="78" height="54"/><path class="demo-place-text" d="M11 13h68"/><path class="demo-place-text" d="M11 20h52"/><rect class="demo-place-button is-hidden" x="11" y="27" width="24" height="8"/><path class="demo-place-text" d="M11 43h68"/><path class="demo-place-text" d="M11 50h38"/><rect class="demo-place-window" x="1" y="1" width="88" height="62"/></svg><p>5</p></div></div></div><figcaption class="example-caption">Die fünf Plätze: Das ausgefüllte Rechteck ist der Button, das mit den Zeilen das Popover. Im fünften Fenster verdeckt das Popover den Button.</figcaption></figure>

Höher als der Platz auf der größeren Seite seines Buttons wird das Popover nicht. So steht es fast immer unter oder über dem Button und verdeckt ihn nicht. Ohne JavaScript ist es höchstens etwa halb so hoch wie das Fenster.

Ist der Inhalt höher, scrollt er. Das Popover endet dann mitten in einer Zeile. So sieht man, dass noch etwas folgt.

In der Mitte steht das Popover nur, wenn es nicht anders geht:

- in einem Fenster unter 20&#8239;rem Höhe, etwa bei einer Vergrößerung auf 400&#8239;%, wenn unter und über dem Button kein Platz ist
- in älteren Browsern, also in Safari vor Version&nbsp;26 und in Firefox vor Version&nbsp;147

Dort kann das Popover seinen Button verdecken. In so niedrigen Fenstern und in älteren Browsern endet es deshalb mit einem Button „Schließen“.

In einem Fenster unter 20&#8239;rem Höhe darf das Popover auch so hoch sein wie das Fenster. Muss der Inhalt dann noch scrollen, reicht die Fläche über den Rand hinaus, wie beim Dialog.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Geschlossen | Nur der Button ist zu sehen. |
| Offen | Das Symbol am Button zeigt „Zuklappen“, und der Button ist getönt wie ein Nebenbutton unter dem Zeiger. Die Fläche steht am Button. |

Unter dem Zeiger und mit dem Fokus sieht der Button aus wie jeder andere (siehe [Zustände eines Buttons](/komponenten/button#zustande)).

Ein Button, der Einstellungen oder eine Erklärung öffnet, ist immer verfügbar, auch in einer Toolbar. Gibt es gerade nichts einzustellen, sagt das Popover, warum: „Dieses Video hat keine Untertitel.“ `aria-disabled` würde nicht helfen, denn der Browser öffnet das Popover trotzdem.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus hat die Fläche die Farbe Neutral 900 und ist etwas heller als die Seite. Hat jemand mehr Kontrast eingestellt, hat die Fläche die Farbe der Seite. Dafür wird der Rahmen noch kräftiger (siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)). Solange das Popover offen ist, ist dann auch der Rahmen seines Nebenbuttons doppelt so stark wie sonst.

In den Kontrastmodi von Windows fehlt der Schatten, und allein der Rahmen zeigt, wo das Popover endet. Solange es offen ist, ist der Rahmen seines Buttons dort doppelt so stark wie sonst und hat die Hervorhebungsfarbe des Systems.

Auf Papier fehlt ein Popover, auch ein offenes. Es enthält nichts, was man dort vermissen würde.

## Verhalten

<p class="example-with-script">Hier kannst du zwei Popover ausprobieren. Die Einstellungen wirken sofort auf den Untertitel im Bild darüber.</p>

<figure class="example example-with-script"><div class="example-stage"><PopoverExample /></div><figcaption class="example-caption">Öffne die Einstellungen und danach die Erklärung: Das erste Popover schließt sich dann von selbst.</figcaption></figure>

| Taste | Wirkung |
| --- | --- |
| Eingabetaste oder Leertaste auf dem Button | Öffnet oder schließt das Popover |
| Tabulatortaste | Geht vom Button in das Popover, dann weiter auf der Seite |
| Escape-Taste | Schließt das Popover |

- Beim Öffnen bleibt der Fokus auf dem Button. Das nächste Element ist dann schon das Popover.
- Es schließt sich, wenn man noch einmal auf den Button klickt oder irgendwo neben das Popover. Ein Klick daneben wirkt trotzdem: Trifft er einen Link, folgt der Browser dem Link.
- Es schließt sich auch, wenn der Fokus Button und Popover verlässt. Sonst könnte es verdecken, was als Nächstes den Fokus bekommt. Wer es aus Versehen verlässt, findet den Button direkt davor.
- Klicks in den ersten 0,5&nbsp;Sekunden nach dem Öffnen zählen nicht. Sonst öffnet und schließt ein Doppelklick das Popover, und man sieht es nie.
- Auch nach dem Klick, der das Popover schließt, zählt der nächste Klick erst nach 0,5&nbsp;Sekunden. Sonst öffnet ein Doppelklick das Popover gleich wieder.
- Wer die Eingabetaste gedrückt hält, löst nur einmal etwas aus.
- Öffnet jemand ein anderes Popover, schließt sich das erste.
- Nach dem Schließen mit der Escape-Taste ist der Fokus wieder auf dem Button.
- Beim Scrollen wandert das Popover mit seinem Button mit.
- Geht das Popover wieder auf, beginnt sein Inhalt oben, auch wenn jemand darin gescrollt hat.
- Auf Websites erscheint und verschwindet es ohne Bewegung.
- Auch ohne JavaScript öffnet und schließt sich das Popover. Dann fehlt nur, was das [Skript für Websites ohne Vue](#skript-fur-websites-ohne-vue) ergänzt.

Einen Button „Schließen“ hat das Popover auf Websites nur in sehr niedrigen Fenstern und in älteren Browsern, in Android-Apps nie. Sonst genügt ein Klick neben das Popover. Das kennen viele Menschen aus anderen Programmen, und auch Apple hält es so (siehe [Quellen](#quellen)).

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Button ist ein natives `<button>`. Ob das Popover offen ist, sagt der Browser den Screenreadern selbst. Ein `aria-expanded` schreibst du nicht dazu.
- Das Popover steht im HTML direkt hinter seinem Button. So kommen Menschen mit Screenreader als Nächstes zu seinem Inhalt.
- Es ist ein einfaches `<div>` mit dem Attribut `popover`, kein `<dialog>`. Bei einem `<dialog>`, das sich als Popover öffnet, machen manche Screenreader Fehler (siehe [Quellen](#quellen)).
- Das Popover bekommt `role="group"` und mit `aria-labelledby` den Namen seines Buttons. So können Screenreader sagen, wo es beginnt und wo es endet. Ob alle das tun, haben wir noch nicht geprüft.
- Scrollt der Inhalt, bekommt das Popover `tabindex="0"`. Sonst erreicht man in Safari sein Ende nicht mit der Tastatur, wenn es nur Text enthält.
- Screenreader lesen den Inhalt nicht von selbst vor. Man liest ihn wie den Rest der Seite, Satz für Satz, und kann ihn wiederholen.

### Zielgröße

Der Button und jedes Bedienelement im Popover messen mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Text: `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text: `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rand des Popovers: Rahmen `neutral-600` auf der Seite | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rand des Popovers: Rahmen `neutral-400` auf der Seite | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.1.2 Keine Tastaturfalle, 2.4.3 Fokus-Reihenfolge, 2.4.7 Fokus sichtbar, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert), 3.2.5 Änderung auf Anfrage, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Der Button sagt, was sich öffnet: „Untertitel einstellen“ oder „Was ist Audiodeskription?“, nie „Info“ oder „Mehr“.
- Auch der Inhalt nennt, worum es geht: „Größe der Untertitel“, nicht nur „Größe“. In einem sehr niedrigen Fenster kann das Popover nämlich seinen Button verdecken.
- Eine Erklärung beantwortet die Frage im ersten Satz.
- Man muss ein Popover überspringen können, ohne etwas Wichtiges zu verpassen.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Die Größe der Untertitel in einem Popover unter dem Video | Die Einstellungen eines Kontos in einem Popover |
| „Was ist Audiodeskription?“ als Button in der Leiste unter dem Video | Ein „i“ im Kreis hinter jedem zweiten Wort |
| Der Preis einer Veranstaltung im Text | „Preise anzeigen“ als Popover |
| Einstellungen, die sofort gelten | Ein Formular mit „Speichern“ im Popover |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.popover` | Die Fläche. Sie steht im HTML direkt hinter ihrem Button. |
| `.popover-button` | Am Button, zusätzlich zu `.button-secondary` oder `.button-quiet`: gerade Ecken und das Symbol „Aufklappen“, offen „Zuklappen“ |
| `.popover-close` | An einem Button am Ende der Fläche: Er ist nur zu sehen, wo das Popover seinen Button verdecken kann. |
| `.popover-reason` | Zusatz für den Grund eines grauen Buttons in einer Toolbar: ein `<div>` mit einem einzigen Satz, so breit wie seine Wörter (siehe [CSS-Klassen der Toolbar](/komponenten/toolbar#schnittstelle-css-klassen)) |
| `popover` | Auf der Fläche: Sie bleibt geschlossen, bis jemand den Button drückt. |
| `popovertarget` | An beiden Buttons: die `id` der Fläche. Mit `popovertargetaction="hide"` schließt ein Button sie nur. |
| `role="group"`, `aria-labelledby` | Auf der Fläche: eine Gruppe mit dem Namen des Buttons |

```html
<button class="button-secondary popover-button" type="button"
  id="untertitel-button" popovertarget="untertitel">
  Untertitel einstellen
</button>
<div class="popover" id="untertitel" popover
  role="group" aria-labelledby="untertitel-button">
  <label class="switch switch-with-check-mark">
    <input class="switch-control" type="checkbox"
      role="switch" name="untertitel-dunkel" checked>
    Dunkle Fläche hinter den Untertiteln
  </label>
  <button class="button-secondary popover-close" type="button"
    popovertarget="untertitel" popovertargetaction="hide">
    Schließen
  </button>
</div>
```

### Skript für Websites ohne Vue

Öffnen und Schließen übernimmt der Browser. Das Skript ergänzt, was er nicht von selbst tut:

- Es misst, wie viel Platz auf der größeren Seite des Buttons ist, und lässt das Popover mitten in einer Zeile enden.
- Es schließt das Popover, wenn der Fokus weiterwandert.
- Ein Doppelklick wirkt wie ein einzelner Klick. Wer die Eingabetaste gedrückt hält, löst nur einmal etwas aus.
- Einen Inhalt, der scrollt, erreicht man auch in Safari mit der Tastatur. Beim nächsten Öffnen beginnt er wieder oben.

```js
// Höher als der Platz auf der größeren Seite seines Buttons
// wird das Popover nicht, sonst läge es über dem Button.
function fitPopover(popover) {
  const { style, scrollTop } = popover
  const button = popover.previousElementSibling
  const { top, bottom } = button.getBoundingClientRect()
  const below = document.documentElement.clientHeight - bottom
  const room = Math.max(top, below)
  style.setProperty('--dbf-popover-room', `${room}px`)
  style.removeProperty('--dbf-popover-end')
  if (popover.scrollHeight <= popover.clientHeight) return

  // Der Inhalt scrollt. Safari macht daraus nicht von selbst
  // einen Halt der Tabulatortaste.
  popover.tabIndex = 0
  const end = findLastLine(popover) + popover.clientTop
  style.setProperty('--dbf-popover-end', `${end}px`)
  popover.scrollTop = scrollTop
}

// Die Mitte der letzten Zeile, die ins Popover passt. Endet
// es dort, sieht man, dass noch etwas folgt. In einer Lücke
// zwischen zwei Zeilen sähe es fertig aus.
function findLastLine(popover) {
  const box = popover.getBoundingClientRect()
  const start = box.top - popover.scrollTop
  const end = box.height - popover.clientTop
  const range = document.createRange()
  const words = document.createTreeWalker(
    popover,
    NodeFilter.SHOW_TEXT,
  )
  let last = 0
  while (words.nextNode()) {
    range.selectNode(words.currentNode)
    for (const line of range.getClientRects()) {
      const middle = line.top + line.height / 2 - start
      const isInView = line.width > 1 && middle < end
      if (isInView) last = Math.max(last, middle)
    }
  }
  return last || end
}

// Scrollt die Seite oder ändert sich das Fenster, ändert
// sich auch der Platz.
function fitOpenPopover({ type, target }) {
  const popover = document.querySelector(
    '.popover:popover-open',
  )
  const isInside = type === 'scroll' && target === popover
  if (popover && !isInside) fitPopover(popover)
}
for (const type of ['scroll', 'resize'])
  window.addEventListener(type, fitOpenPopover, true)

// Verlässt der Fokus Button und Popover, schließt sich
// das Popover. Sonst könnte es verdecken, was jetzt den
// Fokus hat. Was beide umgibt, zählt nicht: Ein Klick auf
// Wörter im Popover gibt <main tabindex="-1"> den Fokus,
// in Safari auch ein Klick auf einen Button.
document.addEventListener('focusin', ({ target }) => {
  const popovers = document.querySelectorAll(
    '.popover:popover-open',
  )
  for (const popover of popovers) {
    const button = popover.previousElementSibling
    const isInside =
      button.contains(target) || popover.contains(target)
    if (!isInside && !target.contains(popover))
      popover.hidePopover()
  }
})

let popoverOpenedAt = -Infinity
let popoverClickedAt = -Infinity
document.addEventListener(
  'beforetoggle',
  ({ target, newState }) => {
    if (!target.matches?.('.popover')) return
    if (newState === 'open') {
      popoverOpenedAt = performance.now()
      target.removeAttribute('tabindex')
      fitPopover(target)
      // Seine Zeilen lassen sich erst messen, wenn es offen
      // ist. Das Ereignis `toggle` käme dafür manchmal zu
      // spät: Dann wäre das Popover schon zu sehen.
      requestAnimationFrame(fitOpenPopover)
    } else {
      // Beim nächsten Öffnen beginnt der Inhalt wieder oben
      target.scrollTop = 0
    }
  },
  true,
)

// Der zweite Klick eines Doppelklicks zählt nicht: weder nach
// dem Öffnen noch nach dem Klick, der das Popover geschlossen
// hat. Klicks durch eine Taste zählen immer: Bei ihnen ist
// detail gleich 0.
function ignoreEarlyPopoverClick(event) {
  if (event.detail === 0) return
  const now = performance.now()
  const isOpen = document.querySelector(
    '.popover:popover-open',
  )
  const since = isOpen ? popoverOpenedAt : popoverClickedAt
  if (now - since < 500) {
    event.preventDefault()
    event.stopPropagation()
  } else if (isOpen && event.type === 'click') {
    popoverClickedAt = now
  }
}
document.addEventListener(
  'mousedown',
  ignoreEarlyPopoverClick,
  true,
)
document.addEventListener(
  'click',
  ignoreEarlyPopoverClick,
  true,
)

// Wer die Eingabetaste gedrückt hält, löst nur einmal etwas
// aus
document.addEventListener(
  'keydown',
  (event) => {
    const writes = event.target.closest?.(
      'textarea, [contenteditable]',
    )
    if (event.key === 'Enter' && event.repeat && !writes)
      event.preventDefault()
  },
  true,
)
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue und Jetpack Compose beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfPopover`

```vue-html
<DbfPopover label="Untertitel einstellen">
  <DbfSwitch v-model="hasDarkSurface" show-check-mark>
    Dunkle Fläche hinter den Untertiteln
  </DbfSwitch>
</DbfPopover>

<DbfPopover
  label="Was ist Audiodeskription?"
  variant="quiet">
  <p>
    Bei einer Audiodeskription beschreibt eine Stimme in
    den Sprechpausen, was im Bild zu sehen ist.
  </p>
</DbfPopover>
```

```ts
const { label, variant = 'secondary' } = defineProps<{
  label?: string
  variant?: 'secondary' | 'quiet'
}>()

const open = defineModel<boolean>('open', { default: false })

defineSlots<{
  default(): unknown
  label?(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop | `string` | – | Die Beschriftung des Buttons. Pflicht, wenn der Slot `label` leer ist; fehlen beide, warnt die Komponente beim Entwickeln. |
| `variant` | Prop | `'secondary' \| 'quiet'` | `'secondary'` | Wie der Button aussieht: als Nebenbutton oder als leiser Button |
| `v-model:open` | Model | `boolean` | `false` | Ob das Popover offen ist. Ohne `v-model` merkt sich die Komponente den Zustand selbst. |
| `default` | Slot | – | – | Die Erklärung oder die Einstellungen |
| `label` | Slot | – | – | Die Beschriftung, wenn sie mehr als Text enthält, etwa ein Symbol. Der Slot ersetzt den Prop `label`. |

Die Komponente rendert den Button und direkt dahinter die Fläche. Was beide verbindet, setzt sie selbst, auch den Namen der Gruppe. Den Button „Schließen“ bringt sie mit, ebenso alles, was das Skript ergänzt.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfPopover(
    expanded: Boolean,
    onExpandedChange: (Boolean) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    variant: DbfButtonVariant = DbfButtonVariant.Secondary,
    content: @Composable ColumnScope.() -> Unit,
)
```

```kotlin
var showsSettings by rememberSaveable {
    mutableStateOf(false)
}

DbfPopover(
    expanded = showsSettings,
    onExpandedChange = { showsSettings = it },
    label = "Untertitel einstellen",
) {
    DbfSwitch(
        checked = state.hasDarkSurface,
        onCheckedChange = { viewModel.setDarkSurface(it) },
        label = "Dunkle Fläche hinter den Untertiteln",
        showCheckMark = true,
    )
}
```

- Material&nbsp;3 kennt kein Popover. Grundlage ist ein `Popup` mit `PopupProperties(focusable = true)` und unserer Fläche, geraden Ecken und unserem Rahmen.
- Die Zurück-Geste und ein Fingertipp neben das Popover schließen es. Anders als im Web löst dieser Fingertipp sonst nichts aus.
- Es öffnet sich unter dem Button, sonst darüber. Höher als der Platz auf der größeren Seite wird es nicht, dann scrollt sein Inhalt.
- Mit den Aktionen `expand` und `collapse` erfährt TalkBack, ob das Popover offen ist (siehe [Schnittstelle der Disclosure in Jetpack Compose](/komponenten/disclosure#schnittstelle-jetpack-compose)).
- Das Popover trägt den Namen des Buttons als `paneTitle`, damit TalkBack ihn beim Öffnen nennt. Ob TalkBack das wirklich tut, haben wir noch nicht geprüft.
- Das Popover ist ein eigenes Fenster. Es übernimmt die Schriftgröße, die eine App selbst anbietet (siehe [Android-Apps](/digital/android)).

## Schnittstelle: SwiftUI

Für iOS gibt es keine eigene Komponente. Die App nimmt das Popover des Systems:

```swift
Button("Untertitel einstellen") {
    showsSettings = true
}
.popover(isPresented: $showsSettings) {
    NavigationStack {
        SubtitleSettings()
            .navigationTitle("Untertitel")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Fertig") { showsSettings = false }
                }
            }
    }
    .presentationBackground(.dbf(.surfaceRaised))
}
```

- Auf dem iPhone macht iOS daraus von selbst ein `sheet`, das sich vom unteren Rand hereinschiebt. So bleibt es, denn neben dem Button wäre dort kaum Platz.
- Im `sheet` steht oben der Titel, etwa „Untertitel“, und in derselben Zeile am Ende ein Button „Fertig“. Nicht alle können nach unten wischen.
- Die Fläche hat unsere Farbe und ist nicht durchscheinend (siehe [Feste Flächen für Inhalte](/komponenten/#ios-feste-flachen-fur-inhalte)).

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-raised` | Fläche |
| `--dbf-color-role-border-control`, `--dbf-border-control` | Farbe und Stärke des Rahmens |
| `--dbf-color-role-shadow`, `--dbf-shadow-offset` | Farbe und Versatz des Schattens |
| `--dbf-color-role-text` | Text |
| `--dbf-color-role-link-hover`, `--dbf-tint-hover` | der Button, solange das Popover offen ist |
| `--dbf-text-measure-setting` | Breite, 24&#8239;em |

## Verwandte Komponenten

- [Disclosure](/komponenten/disclosure){lang=en} – eine Erklärung im laufenden Text, die nichts verdeckt
- [Dialog](/komponenten/dialog) – eine Frage oder eine kleine Aufgabe, während die Seite dahinter wartet
- [Tooltip](/komponenten/tooltip) – der Name eines Symbols ohne Wort
- [Toolbar](/komponenten/toolbar) – eine Leiste mit Buttons, in der auch der Button eines Popovers stehen darf
- [Switch](/komponenten/switch){lang=en} – schaltet eine Einstellung sofort um
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Apple (2026): [Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers){lang=en}. <span lang="en">Human Interface Guidelines</span> – keine Warnungen in ein Popover, denn man kann es übersehen; nur eines auf einmal; zum Schließen genügt meistens ein Klick daneben.
- de Vries und O’Hara (2024, 2025 überarbeitet): [On popover accessibility: what the browser does and doesn’t do](https://hidde.blog/popover-accessibility/){lang=en} – was Browser den Screenreadern selbst sagen und warum das Popover direkt hinter dem Button steht.
- O’Hara (2025): [Popping preconceived popover ponderings](https://www.scottohara.me/blog/2025/03/14/popovers.html){lang=en} – ein Popover ist kein kleiner Dialog.
- NVDA (2026): [Using a dialog with popover=auto](https://github.com/nvaccess/nvda/issues/19662){lang=en} – ein Fehlerbericht: Nach der Escape-Taste liest NVDA die ganze Seite vor, bei einem `<div>` nicht.
- Lee und andere (2022): [Enabling Convenient Online Collaborative Writing for Low Vision Screen Magnifier Users](https://par.nsf.gov/servlets/purl/10337567){lang=en} – ein Versuch mit 15 Menschen, die schlecht sehen: Ein Programm öffnete Kommentare direkt am Text und führte von einem zum nächsten. Damit ging die Arbeit schneller. Sechs Menschen störte, dass ein Kommentar Text verdeckte, den sie brauchten.
