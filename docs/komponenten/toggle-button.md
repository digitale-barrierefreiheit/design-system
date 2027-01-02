---
title: Toggle Button
description: Ein Toggle Button sieht aus wie ein Button, bleibt aber eingeschaltet, bis du ihn ausschaltest. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Toggle Button</span>

<p class="lead">Ein Toggle Button sieht aus wie ein Button, bleibt aber eingeschaltet, bis du ihn wieder ausschaltest. So schaltest du etwas ein und aus, etwa die Untertitel eines Videos.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="actions"><DbfToggleButton :model-value="true" icon="captions">Untertitel</DbfToggleButton><DbfToggleButton icon="audio-description">Audiodeskription</DbfToggleButton></div></div><figcaption class="example-caption">Zwei Toggle Buttons, wie sie unter einem Video stehen: Die Untertitel sind eingeschaltet, die Audiodeskription ist aus.</figcaption></figure>

## Wann verwenden

- Nimm einen Toggle Button für etwas, das du ein- und ausschaltest und das sofort gilt. Beispiele sind „Untertitel“ unter einem Video und „Fett“ in einem Texteditor. Der Toggle Button steht direkt neben dem, was er ändert.
- Stehen mehrere nebeneinander, gilt jeder für sich. Untertitel und Audiodeskription können beide eingeschaltet sein. Selten schließen sich zwei aus, etwa „Liste“ und „Nummerierung“ in einem Texteditor. Dann schaltet der eine den anderen aus, und beide dürfen aus sein.
- In einem Formular nimmst du Toggle Buttons für eine Frage mit wenigen kurzen Antworten, von denen mehrere zutreffen können, etwa Wochentage (siehe [In einem Formular](#in-einem-formular)).

## Wann nicht verwenden

- Gilt immer nur eine von wenigen Möglichkeiten, etwa eine Ansicht als Liste oder als Kalender, nimmst du einen [Segmented Button](/komponenten/segmented-button).
- Löst ein Klick eine Aktion aus, etwa „Speichern“ oder „Senden“, nimmst du einen [Button](/komponenten/button). Er springt nach seiner Aktion zurück.
- Das Auge in einem [Password Field](/komponenten/password-field) bleibt ein Button, obwohl seine Wirkung anhält. Warum das so ist, steht beim Button unter [Eingeschaltet](/komponenten/button#eingeschaltet).
- Führt ein Klick auf eine andere Seite, nimmst du einen [Link](/komponenten/link).
- Für lange Antworten, für Antworten mit einem Hilfetext und für Einwilligungen nimmst du [Checkboxen](/komponenten/checkbox).
- Für eine Einstellung in einer Liste von Einstellungen nimmst du einen [Switch](/komponenten/switch), etwa für „Benachrichtigungen“.

## Anatomie

<figure class="example"><div class="example-stage"><div class="actions"><DbfToggleButton :model-value="true">Fett</DbfToggleButton><DbfToggleButton icon="captions">Untertitel</DbfToggleButton></div></div><figcaption class="example-caption">„Fett“ ist eingeschaltet und zeigt ein Häkchen. „Untertitel“ ist aus und hat ein Symbol, außer in einer schmalen Zeile.</figcaption></figure>

1. Fläche (<span lang="en">container</span>): an beiden Enden abgerundet, denn ein Toggle Button zeigt in keine Richtung, mit einem Rahmen von 2&#8239;px. Eingeschaltet füllt sie sich im Blau der Buttons, direkt im Rahmen.
2. Beschriftung (<span lang="en">label</span>): nennt, was der Toggle Button einschaltet. Sie steht in Semibold, wie bei Buttons.
3. Symbol (<span lang="en">icon</span>), optional: steht vor der Beschriftung. Es bleibt stehen, wenn der Toggle Button eingeschaltet ist.
4. Häkchen (<span lang="en">check mark</span>), nur ohne Symbol: steht vor der Beschriftung eines eingeschalteten Toggle Buttons, wie in einer ausgewählten Checkbox. Du kannst es weglassen (siehe [Mit oder ohne Häkchen](#mit-oder-ohne-hakchen)).

In HTML ist ein Toggle Button eine Checkbox, die wie ein Button aussieht. Er ist kein `<button>` mit `aria-pressed`.

## Varianten

### Mit Symbol

Ein Symbol steht vor der Beschriftung, wie bei einem [Button mit Symbol](/komponenten/button#mit-symbol). Es kommt aus der [Liste aller Symbole](/marke/symbole#alle-symbole), hat `aria-hidden="true"` und die Farbe der Beschriftung.

Eingeschaltet bleibt das Symbol an seinem Platz. Die Fläche sagt, dass der Toggle Button an ist; ein Häkchen bekommt er nicht. So ändern sich beim Schalten nur die Farben.

### Mit oder ohne Häkchen

Ohne Symbol zeigt ein eingeschalteter Toggle Button ein Häkchen vor seinen Wörtern. Es sagt ausdrücklich, was an ist. Du kannst es weglassen, wenn eine Reihe von Buttons ruhiger wirken soll, etwa die [Toolbar](/komponenten/toolbar) eines Texteditors. Dann zeigt nur die Fläche, was an ist, und die Wörter bleiben beim Schalten an ihrem Platz.

<figure class="example"><div class="example-stage"><div class="actions"><DbfToggleButton :model-value="true" hide-check-mark>Fett</DbfToggleButton><DbfToggleButton hide-check-mark>Kursiv</DbfToggleButton></div></div><figcaption class="example-caption">„Fett“ ist eingeschaltet. Das Häkchen ist hier weggelassen.<span class="example-with-more-contrast"> Du hast mehr Kontrast eingestellt, deshalb siehst du es trotzdem.</span></figcaption></figure>

Soll kein Häkchen erscheinen, gibst du jedem Toggle Button die Zusatzklasse `.toggle-button-without-check-mark`. Halte es auf einer Seite einheitlich: Entweder zeigen dort alle Toggle Buttons und Segmented Buttons ohne Symbol das Häkchen, oder keiner zeigt es.

Manche Menschen brauchen mehr Kontrast und stellen ihn auf ihrem Gerät oder auf der Website ein. Sie sehen das Häkchen immer, auch wenn du es weglässt. Dafür sorgt das CSS-Paket. Lässt du das Häkchen weg, ist jeder Toggle Button ohne Symbol für diese Menschen 24&#8239;px breiter als für alle anderen. Prüf deshalb, ob alle Buttons auch dann noch genug Platz haben.

### Nur Symbol

Ohne Wort versteht man nur wenige Symbole, etwa „Schließen“ und „Suchen“ (siehe [Symbole ohne Wort](/marke/symbole#symbole-ohne-wort)). Ein Toggle Button nur mit Symbol ist deshalb eine Ausnahme. Erlaubt ist er mit den Symbolen zum Bearbeiten von Texten in einer Toolbar (siehe [Nur Symbole in einer Toolbar](/komponenten/toolbar#nur-symbole)). Brauchst du eine weitere Ausnahme, frag vorher den Verein. Der Name des Toggle Buttons steht dann als versteckter Text im Label. Ein [Tooltip](/komponenten/tooltip) zeigt ihn, wenn der Zeiger auf dem Toggle Button ruht oder der Fokus dort liegt.

Eine solche Ausnahme steht oben auf jeder Seite unserer Websites: der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast). Direkt daneben steht der [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus), ein Segmented Button nur mit Symbolen.

### In einem Formular

In einem Formular kannst du mit Toggle Buttons nach kurzen Antworten fragen, von denen mehrere zutreffen können. Sie bilden dort eine Gruppe wie [Checkboxen](/komponenten/checkbox): mit der Frage als Gruppenbeschriftung, mit Hilfetext, Fehlermeldung und dem Zusatz „(freiwillig)“.

<figure class="example"><div class="example-stage"><DbfCheckboxGroup :model-value="['mittwoch', 'freitag']" legend="An welchen Tagen hast du Zeit?" hint="Wähle alle Tage aus, die passen." optional><DbfToggleButton value="montag">Montag</DbfToggleButton><DbfToggleButton value="mittwoch">Mittwoch</DbfToggleButton><DbfToggleButton value="freitag">Freitag</DbfToggleButton></DbfCheckboxGroup></div><figcaption class="example-caption">Eine freiwillige Frage mit drei kurzen Antworten. Jemand hat „Mittwoch“ und „Freitag“ gewählt.</figcaption></figure>

- Nimm Toggle Buttons nur für Antworten von ein oder zwei Wörtern, die keinen Hilfetext brauchen, sonst Checkboxen.
- Stell ähnliche Fragen in einem Formular auf dieselbe Art: alle mit Toggle Buttons oder alle mit Checkboxen.
- Am Anfang ist keine Antwort gewählt, wie bei jeder Frage.
- Die Antworten gelten erst, wenn man das Formular abschickt, nicht sofort wie sonst bei Toggle Buttons.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe | mindestens 44&#8239;px (2,75&#8239;rem), sie wächst mit der Schrift |
| Breite | so breit wie die Beschriftung und der Innenabstand, mindestens 44&#8239;px |
| Innenabstand am Anfang und am Ende | je 16&#8239;px, in einer Toolbar 14&#8239;px. Zeigt der Toggle Button ein Häkchen, wenn er an ist, sind es ausgeschaltet je 12&#8239;px mehr. Der Platz des Häkchens verteilt sich dann auf beide Seiten. |
| Innenabstand oben und unten | 8&#8239;px, damit umbrochene Wörter den Rahmen nicht berühren |
| Symbol | 1,25&#8209;mal so groß wie die Schrift, 8&#8239;px vor der Beschriftung, wie bei Buttons |
| Häkchen | wie in einer Checkbox: 12&#8239;px breit, 3&#8239;px dick, mit runden Enden. Es steht in der Mitte eines Platzes von 16&#8239;px Breite. Davor bleiben 16&#8239;px bis zum Rahmen, dahinter 8&#8239;px bis zur Beschriftung, wie bei einem Symbol. |
| Rahmen | 2&#8239;px, unter dem Mauszeiger 4&#8239;px, nach innen |
| Rundung | ein Halbkreis an beiden Enden, wie bei Buttons ohne Richtung |
| Nur Symbol | 44&#8239;×&#8239;44&#8239;px |
| Abstand zwischen zwei Toggle Buttons | 16&#8239;px, wie zwischen Buttons, in einer Toolbar 8&#8239;px |
| Abstand zwischen der Zeile der Toggle Buttons und dem Hilfetext darunter | 8&#8239;px |
| Abstand unter Frage, Hilfetext und Fehlermeldung, in einem Formular | 8&#8239;px, wie bei den [Größen und Abständen des Text Fields](/komponenten/text-field#größen-und-abstände) |
| Schrift | so groß wie der Fließtext, 18&#8239;px, in Semibold, wie bei Buttons |

Ein Toggle Button ist mindestens 44&#8239;px hoch, ein Button 48&#8239;px. Denn Toggle Buttons stehen oft in einer Zeile mit anderen Bedienelementen, etwa unter einem Video. Sie lösen keine Aktion aus, die besonders auffallen soll.

Ein Toggle Button bleibt gleich breit, wenn du ihn ein- oder ausschaltest. So verschiebt sich nichts neben ihm.

Toggle Buttons mit Wörtern stehen in einer Zeile (`.actions`), auch zusammen mit Buttons, oder in einer [Toolbar](/komponenten/toolbar). Wie sich die Toolbar in schmalen Fenstern ändert, steht unter [Größen und Abstände der Toolbar](/komponenten/toolbar#größen-und-abstände). Wird die Zeile (`.actions`) zu schmal, etwa bei 200&#8239;% Textgröße auf einem Smartphone, passen sich die Toggle Buttons in zwei Stufen an:

- Ist die Zeile schmaler als 15&#8239;rem, lassen sie ihr Symbol weg, ob an oder aus. Das Wort allein genügt. Bei Toggle Buttons ohne Symbol rücken Häkchen und Wörter dort 0,5&#8239;rem näher an den Rahmen.
- Ist die Zeile schmaler als 10&#8239;rem, steht jeder in einer eigenen Zeile, so breit wie sie. Häkchen und Wörter rücken noch näher an den Rand, wie bei [Cards](/komponenten/card), und das Häkchen wird ein Drittel kleiner.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column demo-column-toggle-symbol"><p class="demo-column-measure">Unter 15&#8239;rem</p><div class="actions"><DbfToggleButton :model-value="true" icon="captions">Untertitel</DbfToggleButton><DbfToggleButton icon="audio-description">Audiodeskription</DbfToggleButton></div></div><div class="demo-column demo-column-narrowest"><p class="demo-column-measure">Unter 10&#8239;rem</p><div class="actions"><DbfToggleButton :model-value="true">Fett</DbfToggleButton><DbfToggleButton>Kursiv</DbfToggleButton></div></div></div></div><figcaption class="example-caption">Unter 15&#8239;rem lassen Toggle Buttons ihr Symbol weg, unter 10&#8239;rem füllt jeder eine Zeile. „Fett“ hat auch sonst keins, daher das Häkchen.</figcaption></figure>

Auf einem Smartphone mit 320&#8239;px Breite geschieht das nur bei vergrößerter Schrift. Ein Wort, das breiter ist als sein Toggle Button, bricht dennoch um, etwa „Audiodeskription“ bei 200&#8239;% Textgröße.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Aus | Fläche der Seite, Rahmen in Neutral 600, im dunklen Modus Neutral 400. Beschriftung und Symbol in der Textfarbe. |
| Zeiger darüber, aus | Der Rahmen bekommt die Textfarbe und wird nach innen doppelt so breit. Denn die Textfarbe allein hebt sich zu wenig vom Grau des Rahmens ab (weniger als 3&#8239;:&#8239;1). Die Fläche wird etwas dunkler, im dunklen Modus etwas heller: 8&#8239;% der Textfarbe. Nur bei Geräten mit Maus. |
| Eingeschaltet | Fläche im Blau der Buttons, Blau 700, mit Beschriftung und Symbol in Weiß; im dunklen Modus Blau 300 mit Beschriftung und Symbol in Neutral 950. Der Rahmen bleibt. Ohne Symbol steht vor der Beschriftung ein Häkchen, außer du lässt es weg. |
| Zeiger darüber, eingeschaltet | Der Rahmen ändert sich wie oben. Die Fläche wird wie beim Hauptbutton eine Stufe dunkler, Blau 800, im dunklen Modus heller, Blau 200. Mit [mehr Kontrast](/marke/farben#mehr-kontrast) hebt sich der Rahmen von dieser Fläche kaum ab. Dann zeigt sich innen am Rahmen eine zweite Linie in der Farbe der Beschriftung. |
| Fokus | Der Fokusrahmen um den ganzen Toggle Button, wie bei Buttons |
| Fehler, in einem Formular | Leiste und Fehlermeldung an der Gruppe. Die Toggle Buttons bleiben, wie sie sind. |
| Nicht verfügbar, aus | Blassgraue Fläche (Neutral 100, im dunklen Modus Neutral 900), in einer Toolbar deren Fläche. Blasser Rahmen, Beschriftung und Symbol in der Farbe für Nebentext. Unter dem Mauszeiger ändert sich nichts. |
| Nicht verfügbar, eingeschaltet | Die Fläche bleibt gefüllt, aber in Grau: Neutral 600 mit Beschriftung, Symbol und Häkchen in Weiß, im dunklen Modus Neutral 500 mit Neutral 950. |
| Schreibgeschützt | Gibt es nicht. Steht fest, ob etwas eingeschaltet ist, zeigst du es als Text. Sonst sähe es aus, als könnte man es umschalten. |

<figure class="example"><div class="example-stage" inert><div class="stack"><div class="actions"><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox">Kursiv</label></div><div class="actions"><label class="toggle-button demo-pointer"><input class="toggle-button-control" type="checkbox" checked>Fett</label><label class="toggle-button demo-pointer"><input class="toggle-button-control" type="checkbox">Kursiv</label></div></div></div><figcaption class="example-caption">Oben „Fett“ eingeschaltet, „Kursiv“ aus. Unten beide dauerhaft so wie unter dem Mauszeiger.<span class="example-on-paper"> Auf Papier wird das Blau unten nicht dunkler.</span><span class="example-in-contrast-theme"> Im Kontrastmodus zeigt das nur der Rahmen.</span></figcaption></figure>

### Warum Blau

„An“ ließe sich auch mit einem Strich unter dem Wort oder mit einer grauen Fläche zeigen. Unter dem Wort eines Buttons sieht ein Strich aber aus wie die Unterstreichung eines Links, nicht wie ein Zustand. Für die blaue Fläche spricht:

- Eine Studie mit 114 Personen empfiehlt eine kräftige Fläche, am besten in der Farbe der Buttons (Kuric 2022, siehe [Quellen](#quellen)).
- Am Bildschirm ist damit überall blau, was „an“ zeigt: das Kästchen einer ausgewählten Checkbox, der Punkt eines ausgewählten Radio Buttons und die Fläche eines eingeschalteten Toggle Buttons.
- Die blaue Fläche hebt sich mit 7,7&#8239;:&#8239;1 von der Seite ab, im dunklen Modus mit 9,4&#8239;:&#8239;1.
- Grau steht bei uns schon für Nebentext und für „nicht verfügbar“. Mit einer grauen Fläche sähe der Toggle Button aus, als wäre er nicht verfügbar.

Menschen mit Einschränkungen haben die blaue Fläche noch nicht für uns getestet.

<figure class="example"><div class="example-stage"><div class="stack"><div class="actions"><DbfToggleButton :model-value="true">Fett</DbfToggleButton><DbfToggleButton>Kursiv</DbfToggleButton></div><div class="actions"><button type="button" class="button">Speichern</button></div><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" checked>Entwurf automatisch sichern</label></div></div></div><figcaption class="example-caption">„Fett“ eingeschaltet, „Kursiv“ aus, darunter zum Vergleich der Hauptbutton „Speichern“ und eine ausgewählte Checkbox.</figcaption></figure>

Ein eingeschalteter Toggle Button hat damit die Farbe des Hauptbuttons. Vom Hauptbutton unterscheiden ihn der graue Rahmen, die geringere Höhe und das Häkchen, wenn er eines hat. Mit [mehr Kontrast](/marke/farben#mehr-kontrast) sieht man den Rahmen neben der Fläche kaum noch. Dann unterscheiden ihn nur noch die Höhe und die Rundung an beiden Enden, ohne Symbol auch das Häkchen.

Ein [Button ohne Richtung](/komponenten/button#richtung) ist an beiden Enden abgerundet wie ein Toggle Button. Als Hauptbutton sähe er fast aus wie ein eingeschalteter, als Nebenbutton wie ein ausgeschalteter. Darum steht neben Toggle Buttons kein Button ohne Richtung.

### Fokus

<figure class="example"><div class="example-stage" inert><div class="actions"><label class="toggle-button"><input class="toggle-button-control demo-focus" type="checkbox" checked>Fett</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox">Kursiv</label></div></div><figcaption class="example-caption">„Fett“ zeigt den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> An den Toggle Buttons der anderen Beispiele siehst du ihn mit der Tabulatortaste.</span></figcaption></figure>

Den Fokus bekommt das unsichtbare `<input>`. Es liegt über dem ganzen Toggle Button, auch über seinem Rahmen. Darum umgibt der Fokusrahmen den ganzen Toggle Button in dessen Form. Er ist derselbe wie bei allen Bedienelementen: Komponenten verändern ihn nie.

### Nicht verfügbar

Manchmal lässt sich etwas nur im Moment nicht einschalten. Ein Beispiel ist die Audiodeskription, eine Stimme, die das Bild eines Videos beschreibt: Vielleicht fehlt sie noch. Dann darf der Toggle Button stehen bleiben. Er ist nicht verfügbar (`disabled`), und ein Hilfetext sagt, warum. Gibt es etwas gar nicht, lässt du den Toggle Button weg.

<figure class="example"><div class="example-stage"><div class="actions"><DbfToggleButton :model-value="true" icon="captions">Untertitel</DbfToggleButton><DbfToggleButton icon="audio-description" disabled hint="Die Audiodeskription zu diesem Video entsteht noch.">Audiodeskription</DbfToggleButton></div></div><figcaption class="example-caption">Die Audiodeskription ist nicht verfügbar. Der Hilfetext darunter sagt, warum, und ist mit dem Toggle Button verknüpft.</figcaption></figure>

Der Hilfetext steht unter der ganzen Zeile. Sein Platz zeigt dort nicht, zu welchem Toggle Button er gehört. Deshalb nennt der Hilfetext selbst, was nicht verfügbar ist.

Sind mehrere Toggle Buttons aus verschiedenen Gründen nicht verfügbar, steht jeder Hilfetext in einer eigenen Zeile, in der Reihenfolge der Toggle Buttons. Jeder beginnt dann mit der Beschriftung seines Toggle Buttons, zum Beispiel so: „Untertitel: Sie entstehen noch.“ In sehr schmalen Spalten bekommt jeder Toggle Button eine eigene Zeile. Dort steht jeder Hilfetext direkt unter seinem Toggle Button.

In einem solchen Hilfetext steht kein Link. Denn im HTML folgt der Hilfetext direkt auf seinen Toggle Button, auf dem Bildschirm steht er unter der ganzen Zeile. Stünde im Hilfetext ein Link, spränge der Fokus unter die Zeile und danach wieder hinauf.

Auch ein eingeschalteter Toggle Button kann im Moment nicht verfügbar sein. Dann bleibt seine Fläche gefüllt, wird aber grau. So siehst du, dass er an ist, auch wenn er ein Symbol hat oder kein Häkchen zeigt. Mit der blassen Fläche, die ein ausgeschalteter Toggle Button bekommt, sähe er aus, als wäre er aus.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">In einem Absatz</p><div class="actions"><DbfToggleButton :model-value="true">Fett</DbfToggleButton><DbfToggleButton>Kursiv</DbfToggleButton></div></div><div class="demo-column stack"><p class="example-side-title">In einer Überschrift</p><div class="actions"><DbfToggleButton :model-value="true" disabled hint-id="toggle-ueberschrift-hint">Fett</DbfToggleButton><DbfToggleButton disabled hint-id="toggle-ueberschrift-hint">Kursiv</DbfToggleButton><p id="toggle-ueberschrift-hint">Du bist in einer Überschrift. Überschriften sind immer fett und nie kursiv.</p></div></div></div></div><figcaption class="example-caption">„Fett“ ist eingeschaltet, „Kursiv“ ist aus. In der Überschrift sind beide nicht verfügbar, und der Hilfetext sagt, warum.</figcaption></figure>

Haben mehrere Toggle Buttons denselben Grund, steht der Hilfetext einmal unter ihrer Zeile, und jeder nennt ihn in seinem `aria-describedby`. Lass den Hilfetext nie weg: Das Grau hebt sich nur wenig vom Blau eines verfügbaren Toggle Buttons ab, der an ist (siehe [Kontraste](#kontraste)).

Die Tabulatortaste überspringt einen Toggle Button, der nicht verfügbar ist, und ein Klick schaltet ihn nicht um. Wer die Seite mit dem Screenreader liest, findet ihn dennoch: Der Screenreader sagt, dass er nicht verfügbar ist, und liest den Hilfetext vor. Der Browser schickt einen solchen Toggle Button nicht mit einem Formular ab, auch wenn er an ist. Das gilt auch für eine [Checkbox, die nicht verfügbar ist](/komponenten/checkbox#nicht-verfügbar).

In einer Toolbar ist das anders. Dort bleibt der graue Toggle Button mit der Tastatur erreichbar, und ein Popover sagt, warum er nichts bewirkt (siehe [Nicht verfügbar in einer Toolbar](/komponenten/toolbar#nicht-verfügbar)).

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus wird die Fläche eines eingeschalteten Toggle Buttons hellblau (Blau 300), wie die des Hauptbuttons, mit fast schwarzer Schrift. Der Rahmen bleibt grau (Neutral 400).

In den Kontrastmodi von Windows stehen Rahmen, Beschriftung und Symbol in den Farben des Systems. Die Fläche eines eingeschalteten Toggle Buttons bekommt die Hervorhebungsfarbe, Schrift und Häkchen stehen in der Gegenfarbe dazu. So zeigt Windows auch einen ausgewählten Eintrag in einer Liste. Den Fokus zeigt eine Linie in der Hervorhebungsfarbe, 2&#8239;px neben dem Toggle Button. Für alles, was nicht verfügbar ist, hat das System eine eigene Farbe (`GrayText`). Ist der Toggle Button aus, haben Rahmen und Schrift diese Farbe. Ist er an, füllt sie seine Fläche.

Unter dem Mauszeiger bekommt der Rahmen dort die Hervorhebungsfarbe. Er wird außerdem doppelt so breit, denn die neue Farbe allein hebt sich zu wenig von der alten ab. Ist der Toggle Button eingeschaltet, hat schon seine Fläche die Hervorhebungsfarbe. Sein Rahmen bleibt deshalb in der Textfarbe, und innen zeigt sich eine zweite Linie in der Farbe seiner Schrift.

Im Druck werden Toggle Buttons ausgeblendet wie Buttons, denn auf Papier kann man nichts schalten. In einem Formular bleiben sie stehen, denn dort zeigen sie eine Antwort. Auch die Beispiele in diesem Handbuch zeigen sie gedruckt. Die Fläche des Hauptbuttons wird auf Papier weiß. Die eines eingeschalteten Toggle Buttons bleibt blau: Hat er ein Symbol, zeigt nur sie, dass er an ist.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Toggle Button |
| Umschalt+<wbr>Tabulatortaste | Fokus zurück auf den vorigen |
| Leertaste | Schaltet ihn ein oder aus |
| Eingabetaste | Schaltet ihn ein oder aus, wie bei einem Button. Dafür sorgt ein Skript (siehe [Eingabetaste](#eingabetaste)). |

Ein Klick oder Fingertipp irgendwo auf den Toggle Button schaltet ihn um.

Was er einschaltet, gilt sofort, in einem Formular erst beim Absenden. Er ändert nur, was auf derselben Seite zu ihm gehört. Er öffnet keine andere Seite und verschiebt den Fokus nicht (Erfolgskriterium 3.2.2).

### Eingabetaste

Ein Toggle Button sieht aus wie ein Button. Darum schaltet ihn auch die Eingabetaste um, wie die Leertaste. HTML sieht das bei einer Checkbox nicht vor: In einem Formular schickt die Eingabetaste dort das Formular ab. Deshalb gehört auf jede Seite mit Toggle Buttons, [Segmented Buttons](/komponenten/segmented-button) oder [Switches](/komponenten/switch) dieses Skript:

```js
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.defaultPrevented) return
  if (event.ctrlKey || event.altKey || event.metaKey) return
  const control = event.target.closest?.(
    '.toggle-button-control, .segment-control, .switch-control',
  )
  if (!control) return
  event.preventDefault()
  if (!event.repeat) control.click()
})
```

- In einem Formular schaltet die Eingabetaste den Toggle Button um und schickt das Formular nicht ab. In einem [Text Field](/komponenten/text-field) schickt sie es weiterhin ab.
- Ein Formular mit Toggle Buttons hat immer einen sichtbaren Button zum Absenden. Besteht es nur aus ihnen, lässt es sich mit der Tastatur sonst nicht abschicken.
- Hältst du die Taste gedrückt, schaltet sie nur einmal um. Sonst würde der Toggle Button flackern (Erfolgskriterium 2.3.1).
- Die Vue-Komponente reagiert von selbst auf die Eingabetaste. Steht auf der Seite auch das Skript, schaltet sie trotzdem nur einmal um.
- Ohne JavaScript bleibt die Leertaste.
- Im Lesemodus von Screenreadern wie NVDA und JAWS schaltet die Eingabetaste auch ohne das Skript um: Der Screenreader schickt der Seite einen Klick. Das Skript schaltet dann nicht noch einmal.

## Barrierefreiheit

### Name, Rolle und Zustand

- Ein Toggle Button ist ein natives `<input type="checkbox">` in einem `<label>`. Screenreader sagen ihn als Checkbox an, mit seinem Zustand. Die Wörter des Labels sind sein Name.
- Einen `<button>` mit `aria-pressed` nehmen wir nicht. Eine Checkbox hat ihren Zustand, reagiert auf die Leertaste und wird mit dem Formular abgeschickt, auch ohne JavaScript.
- Das `<input>` liegt unsichtbar über dem ganzen Toggle Button. So finden es auch Menschen, die einen Touchscreen mit dem Finger und einem Screenreader erkunden, etwa mit VoiceOver oder TalkBack. Der Fokusrahmen umgibt den ganzen Toggle Button.
- Ein Toggle Button nur mit Symbol trägt seinen Namen als versteckten Text im Label (`.visually-hidden`).
- In einem Formular gelten die [Regeln der Checkboxen](/komponenten/checkbox#name-beschreibung-und-zustand): Die Gruppe ist ein `<fieldset>`, die Frage seine `<legend>`. Nach einem Fehler hat jeder Toggle Button `aria-invalid="true"` und nennt die Fehlermeldung in seinem `aria-describedby`.
- Ein Toggle Button, der nicht verfügbar ist, hat das Attribut `disabled`, in einer Toolbar `aria-disabled="true"`. Sein Hilfetext ist über `aria-describedby` mit seinem `<input>` verbunden.
- Ob ein Toggle Button an ist, erkennst du auch, wenn du Farben nicht unterscheiden kannst (1.4.1, 1.4.11). Die blaue Fläche ist viel dunkler als die Seite, im dunklen Modus viel heller: Der Kontrast beträgt mindestens 7,7&#8239;:&#8239;1. Ab 3&#8239;:&#8239;1 zählt ein Unterschied der Helligkeit als eigenes Merkmal neben der Farbe (siehe [Quellen](#quellen)). Ohne Symbol steht vor den Wörtern außerdem ein Häkchen, wenn du es nicht weglässt.

### Zielgröße

Jeder Toggle Button ist eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5), mit 16&#8239;px Abstand zum nächsten, in einer Toolbar 8&#8239;px.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Beschriftung `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Beschriftung `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Eingeschaltet: Beschriftung, Symbol und Häkchen Weiß `neutral-0` auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Eingeschaltet: Beschriftung, Symbol und Häkchen `neutral-950` auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Eingeschaltet: Fläche `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Eingeschaltet: Fläche `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Eingeschaltet unter dem Zeiger: Beschriftung Weiß `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Eingeschaltet unter dem Zeiger: Beschriftung `neutral-950` auf `blue-200` | dunkel | 12,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Nicht verfügbar, aus: Beschriftung `neutral-700` auf `neutral-100` | hell | 6,5&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, aus: Beschriftung `neutral-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, eingeschaltet: Beschriftung und Häkchen Weiß `neutral-0` auf `neutral-600` | hell | 5,1&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, eingeschaltet: Beschriftung und Häkchen `neutral-950` auf `neutral-500` | dunkel | 4,6&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Fläche eingeschaltet `neutral-600` neben Fläche ausgeschaltet `neutral-100` | hell | 4,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Nicht verfügbar: Fläche eingeschaltet `neutral-500` neben Fläche ausgeschaltet `neutral-900` | dunkel | 3,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Eingeschaltet: Fläche nicht verfügbar `neutral-600` neben Fläche verfügbar `blue-700` | hell | 1,5&#8239;:&#8239;1 | keine, der Hilfetext nennt den Unterschied |
| Eingeschaltet: Fläche nicht verfügbar `neutral-500` neben Fläche verfügbar `blue-300` | dunkel | 2,0&#8239;:&#8239;1 | keine, der Hilfetext nennt den Unterschied |

Die Werte beziehen sich auf den Hintergrund der Seite. Toggle Buttons stehen nur dort, in einem [Dialog](/komponenten/dialog) oder in einer Toolbar. In der Toolbar haben ausgeschaltete Toggle Buttons die Farbe der Seite. Für Rahmen und gefüllte Flächen gelten dort eigene Werte (siehe [Kontraste der Toolbar](/komponenten/toolbar#kontraste)). Auf einem Band oder in einer [Notice](/komponenten/notice) stehen Toggle Buttons nie, denn dort setzen die Flächen ihre Farbrollen neu. Die einzige Ausnahme ist der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast). Er steht wie der Umschalter im Streifen eines Headers (siehe [Kontraste des Headers](/komponenten/header#kontraste)) oder im Rahmen einer [App im Browser](/layouts/app-im-browser), auch auf Dunkelblau. Dort erreicht sein Rahmen mindestens 10,8&#8239;:&#8239;1 und die Füllung mindestens 10,1&#8239;:&#8239;1.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus (nur mit Tooltip), 2.1.1 Tastatur, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.7 Fokus sichtbar, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung (in einem Formular), 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Die Beschriftung nennt, was der Toggle Button einschaltet: „Untertitel“, nicht „Untertitel einschalten“. Ob etwas an ist, zeigt die Fläche. Ein Verb würde nach dem Einschalten nicht mehr stimmen.
- Die Beschriftung bleibt gleich, ob der Toggle Button an ist oder aus. Wechselt sie zwischen „An“ und „Aus“, ist unklar, ob das Wort den Zustand meint oder das, was ein Klick bewirkt.
- Nimm möglichst ein Wort, höchstens zwei.
- In einer Anleitung schreibst du „Schalte ‚Untertitel‘ ein“, nicht „Klicke auf den Button ‚Untertitel‘“. Denn Screenreader sagen einen Toggle Button nicht als Button an: Im Web ist er eine Checkbox, auf dem iPhone ein Schalter.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Untertitel“ als Beschriftung | „Untertitel einschalten“, das nach dem Einschalten nicht mehr stimmt |
| Toggle Buttons, die man unabhängig voneinander schaltet, mit Abstand nebeneinander | Unabhängige Toggle Buttons, die aneinanderstoßen wie die Segmente eines Segmented Buttons |
| Eine Checkbox im HTML | Ein `<button>` mit `aria-pressed` oder ein `<div>`, das auf Klicks reagiert |
| Eingeschaltet als blaue Fläche im Rahmen, das Symbol an seinem Platz | Eingeschaltet als Strich unter dem Wort, der wie die Unterstreichung eines Links aussieht, oder mit einem Häkchen an der Stelle des Symbols |
| Ein Toggle Button, der nicht verfügbar ist, mit einem Hilfetext, der sagt, warum | Ein grauer Toggle Button ohne Erklärung |
| Auf einer Seite zeigen alle Toggle Buttons ohne Symbol das Häkchen oder keiner | Auf einer Seite zeigen manche das Häkchen, andere nicht |
| Buttons mit Richtung neben Toggle Buttons, etwa „Video herunterladen“ | Ein Button ohne Richtung neben Toggle Buttons, an beiden Enden abgerundet wie sie |
| In einem Formular nur kurze Antworten, etwa „Montag“ | In einem Formular eine Einwilligung oder ein ganzer Satz als Toggle Button |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.toggle-button` | Der Toggle Button auf einem `<label>` um sein `<input>` und seine Beschriftung, mit oder ohne Symbol. Zeigt er nur ein Symbol, steht sein Name in `.visually-hidden`. Steht in der Beschriftung ein weiteres Element, etwa ein Wort mit `lang`, setzt du die ganze Beschriftung in ein `<span>`. Sonst rücken ihre Teile auseinander. |
| `.toggle-button-control` | Das `<input type="checkbox">`. Es liegt unsichtbar über dem ganzen Toggle Button. |
| `.toggle-button-without-check-mark` | Zusatz am `<label>`: Eingeschaltet zeigt der Toggle Button kein Häkchen, nur die Fläche. Wer mehr Kontrast eingestellt hat, sieht das Häkchen trotzdem. |
| `.actions` | Die Zeile der Toggle Buttons, wie bei Buttons. Sie misst ihre Breite, um zu entscheiden, wann Symbole wegfallen und wann jeder Toggle Button eine eigene Zeile bekommt. Deshalb steht sie selbst in einer eigenen Zeile, nie in einem Element, das so breit wird wie sein Inhalt. Ein Hilfetext in einem `<p>` erscheint unter allen Toggle Buttons der Zeile, auch wenn er im HTML zwischen zwei von ihnen steht. |
| `.field-group` | In einem Formular: die Gruppe auf einem `<fieldset>`, mit Frage, Hilfetext und Fehlermeldung (siehe [CSS-Klassen der Checkboxen](/komponenten/checkbox#schnittstelle-css-klassen)). Die Zeile `.actions` steht darin an der Stelle von `.field-choices`. |
| `disabled` | Am `<input>` eines Toggle Buttons, der gerade nicht verfügbar ist, in einer Toolbar stattdessen `aria-disabled="true"`. Immer mit einem Hilfetext, der sagt, warum. |
| `aria-describedby` | Am `<input>`: der Hilfetext eines Toggle Buttons, der nicht verfügbar ist. Er darf für mehrere Toggle Buttons gelten. In einem Formular nach einem Fehler die Fehlermeldung. |

Damit auch die Eingabetaste schaltet, brauchst du außerdem das Skript aus dem Abschnitt [Eingabetaste](#eingabetaste).

```html
<div class="actions">
  <label class="toggle-button">
    <input
      class="toggle-button-control"
      type="checkbox"
      checked>
    <span class="icon icon-captions" aria-hidden="true"></span>
    Untertitel
  </label>
  <label class="toggle-button">
    <input
      class="toggle-button-control"
      type="checkbox">
    <span
      class="icon icon-audio-description"
      aria-hidden="true"></span>
    Audiodeskription
  </label>
</div>

<!-- Nicht verfügbar: ein Hilfetext für beide -->
<div class="actions">
  <label class="toggle-button">
    <input
      class="toggle-button-control"
      type="checkbox"
      checked
      disabled
      aria-describedby="ueberschrift-hint">
    Fett
  </label>
  <label class="toggle-button">
    <input
      class="toggle-button-control"
      type="checkbox"
      disabled
      aria-describedby="ueberschrift-hint">
    Kursiv
  </label>
  <p id="ueberschrift-hint">
    Du bist in einer Überschrift. Überschriften sind immer
    fett und nie kursiv.
  </p>
</div>

<!-- In einem Formular -->
<fieldset class="field-group" aria-describedby="tage-hint">
  <legend class="field-legend">
    An welchen Tagen hast du Zeit?
    <span class="field-optional">(freiwillig)</span>
  </legend>
  <p class="field-hint" id="tage-hint">
    Wähle alle Tage aus, die passen.
  </p>
  <div class="actions">
    <label class="toggle-button">
      <input
        class="toggle-button-control"
        type="checkbox"
        name="tage"
        value="montag"
        aria-invalid="false">
      Montag
    </label>
    <!-- die anderen Tage ebenso -->
  </div>
</fieldset>

<!-- Muss man antworten: nach einer Prüfung mit Fehler -->
<fieldset class="field-group">
  <legend class="field-legend">
    An welchen Tagen hast du Zeit?
  </legend>
  <p class="field-error" id="tage-error">
    Fehler: Wähle aus, an welchen Tagen du Zeit hast.
  </p>
  <div class="actions">
    <label class="toggle-button">
      <input
        class="toggle-button-control"
        type="checkbox"
        name="tage"
        value="montag"
        aria-invalid="true"
        aria-describedby="tage-error">
      Montag
    </label>
    <!-- die anderen Tage ebenso -->
  </div>
</fieldset>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfToggleButton`

```vue-html
<DbfToggleButton v-model="showsCaptions" icon="captions">
  Untertitel
</DbfToggleButton>

<!-- Nicht verfügbar: ein Hilfetext für beide -->
<div class="actions">
  <DbfToggleButton
    v-model="isBold"
    disabled
    hint-id="ueberschrift-hint">
    Fett
  </DbfToggleButton>
  <DbfToggleButton
    v-model="isItalic"
    disabled
    hint-id="ueberschrift-hint">
    Kursiv
  </DbfToggleButton>
  <p id="ueberschrift-hint">
    Du bist in einer Überschrift. Überschriften sind immer
    fett und nie kursiv.
  </p>
</div>

<!-- In einem Formular -->
<DbfCheckboxGroup
  v-model="days"
  legend="An welchen Tagen hast du Zeit?"
  hint="Wähle alle Tage aus, die passen."
  optional>
  <DbfToggleButton value="montag">Montag</DbfToggleButton>
  <DbfToggleButton value="mittwoch">Mittwoch</DbfToggleButton>
  <DbfToggleButton value="freitag">Freitag</DbfToggleButton>
</DbfCheckboxGroup>
```

```ts
const {
  value,
  icon,
  hideLabel = false,
  hideCheckMark = false,
  disabled = false,
  hint,
  hintId,
} = defineProps<{
  value?: string
  icon?: string
  hideLabel?: boolean
  hideCheckMark?: boolean
  disabled?: boolean
  hint?: string
  hintId?: string
}>()

const checked = defineModel<boolean>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `v-model` | Model | `boolean` | – | Ob der Toggle Button eingeschaltet ist |
| `value` | Prop | `string` | – | Nur in einer `DbfCheckboxGroup`, dort Pflicht: sein Wert im Model der Gruppe. Dann hat er kein eigenes Model. |
| `icon` | Prop | `string` | – | Der Name eines Symbols aus der Liste aller Symbole, etwa `captions` |
| `hideLabel` | Prop | `boolean` | `false` | Nur Symbol: Die Beschriftung wird versteckter Text. Nur mit `icon` und nur als Ausnahme (siehe [Nur Symbol](#nur-symbol)). |
| `hideCheckMark` | Prop | `boolean` | `false` | Nur ohne Symbol: Mit `true` zeigt er eingeschaltet kein Häkchen, nur die Fläche. Wer mehr Kontrast eingestellt hat, sieht das Häkchen trotzdem. |
| `disabled` | Prop | `boolean` | `false` | Nicht verfügbar. Nur mit `hint` oder `hintId`. Fehlen beide, warnt die Komponente beim Entwickeln. In einer `DbfToolbar` bleibt der Toggle Button mit der Tastatur erreichbar, und ein Popover zeigt den Hilfetext. |
| `hint` | Prop | `string` | – | Der Hilfetext, warum der Toggle Button nicht verfügbar ist, verknüpft über `aria-describedby`. Er steht unter dem Toggle Button. Stehen mehrere Toggle Buttons in einer Zeile, steht er unter der ganzen Zeile. |
| `hintId` | Prop | `string` | – | Statt `hint`: die `id` eines Hilfetexts, der schon auf der Seite steht. Er darf für mehrere Toggle Buttons gelten. |
| `default` | Slot | – | – | Die Beschriftung. Enthält sie mehr als Text, setzt die Komponente sie in ein `<span>`. Reiner Text bekommt keins, weil Chrome ihn sonst doppelt an Screenreader weitergibt. |

Auf die Eingabetaste reagiert die Komponente von selbst, ohne das Skript aus dem Abschnitt [Eingabetaste](#eingabetaste). In einer `DbfCheckboxGroup` stehen Toggle Buttons nebeneinander statt untereinander. Frage, Hilfetext und Fehlermeldung bringt die Gruppe mit. Einen Prop `readonly` gibt es nicht: Was feststeht, zeigst du als Text.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfToggleButton(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    hideLabel: Boolean = false,
    hideCheckMark: Boolean = false,
    enabled: Boolean = true,
    hint: String? = null,
    hideHint: Boolean = false,
)
```

```kotlin
DbfToggleButton(
    checked = model.showsCaptions,
    onCheckedChange = { model.showsCaptions = it },
    label = "Untertitel",
    icon = DbfIcons.Captions,
)

// In einem Formular
DbfCheckboxGroup(
    legend = "An welchen Tagen hast du Zeit?",
    hint = "Wähle alle Tage aus, die passen.",
    optional = true,
) {
    DbfActions {
        DbfToggleButton(
            checked = Day.Monday in model.days,
            onCheckedChange = { model.toggle(Day.Monday) },
            label = "Montag",
        )
        // die anderen Tage ebenso
    }
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/toggle-button_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/toggle-button_light.png" alt="Vier Toggle Buttons: zwei an, einer aus, einer nicht verfügbar" width="360" height="288"></picture></div><figcaption class="example-caption">Toggle Buttons in einer Android-App, mit Symbol, mit Häkchen und nicht verfügbar.</figcaption></figure>

- Grundlage ist `ToggleButton` aus Material&nbsp;3. Er ist auch dort eine Checkbox (`Role.Checkbox`), und TalkBack sagt ihn so an, wie im Web.
- Material ändert die Form des Buttons, wenn er gedrückt oder eingeschaltet ist. Bei uns bleibt sie gleich: Alle drei Formen in `ToggleButtonShapes` sind die eines Buttons ohne Richtung.
- Die Farben kommen aus den Rollen, über `ToggleButtonDefaults.colors()`, im hellen Modus aus `DbfTokens.LightRoles`, im dunklen aus `DbfTokens.DarkRoles`: ausgeschaltet `background` und `text`, eingeschaltet `selected` und `onSelected`. Der Rahmen ist `BorderStroke(DbfTokens.Sizes.borderControl, …)` in `borderControl`.
- Ein Symbol steht vor der Beschriftung, eingeschaltet wie ausgeschaltet. Ohne Symbol zeichnet die Komponente das Häkchen dorthin, außer mit `hideCheckMark = true`. Mit mehr Kontrast (`DbfTheme.hasMoreContrast`) erscheint das Häkchen trotzdem. Es hat dieselben Maße wie im Web: `DbfTokens.Sizes.space4` zum Rahmen und `DbfTokens.Sizes.space2` zur Beschriftung. Ausgeschaltet verteilt sich dieser Platz auf beide Seiten, damit der Toggle Button gleich breit bleibt. In einem Fenster unter 264&#8239;dp Breite fehlt das Symbol, wie im Web in einer schmalen Zeile. Bei großer Schrift liegt die Grenze höher.
- Mit `hideLabel = true` zeigt er nur sein Symbol. `label` wird dann die `contentDescription` des Symbols und der Text eines `PlainTooltip` in einer `TooltipBox`, der bei langem Drücken und mit der Maus erscheint, wie beim `DbfIconButton`.
- Er ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`), nicht 40&#8239;dp wie bei Material.
- Leertaste und Eingabetaste schalten von selbst um, beide erst beim Loslassen. Ein Skript wie im Web ist nicht nötig.
- Unter dem Mauszeiger, etwa auf einem Tablet mit Maus, bekommt ein ausgeschalteter Toggle Button 8&#8239;% der Textfarbe (`DbfTokens.Tint.hover`, die Deckkraft der Zustandsebene von Material&nbsp;3), ein eingeschalteter die Fläche `selectedHover`. Der Rahmen nimmt `text` an und wird nach innen doppelt so breit, `2 * DbfTokens.Sizes.borderControl`, wie im Web. Mit mehr Kontrast bekommt ein eingeschalteter Toggle Button innen am Rahmen eine zweite Linie in `onSelected`, ebenfalls wie im Web.
- Mit dem Fokus, etwa über eine Tastatur, zeigt er den Fokusrahmen wie im Web: eine Linie in `focusInner` von 3&#8239;dp (`DbfTokens.Sizes.focusOutline`) mit einem Saum in `focusOuter` bis 6&#8239;dp (`DbfTokens.Sizes.focusHalo`).
- Mit `enabled = false` ist er nicht verfügbar. Ausgeschaltet hat er die Fläche `surfaceDisabled`, den Rahmen `borderDisabled` und die Beschriftung `textDisabled`. Eingeschaltet hat er die Fläche `selectedDisabled` und die Beschriftung `onSelectedDisabled`. Die halb durchsichtigen Farben von Material nehmen wir dafür nicht. In einer `DbfToolbar` lässt sich der Toggle Button weiter antippen. Ein Popover sagt dann, warum er nichts bewirkt (siehe [Schnittstelle der Toolbar in Jetpack Compose](/komponenten/toolbar#schnittstelle-jetpack-compose)).
- Mehrere Toggle Buttons stellst du mit [`DbfActions`](/digital/android#buttons-nebeneinander-dbfactions) nebeneinander.
- Warum er nicht verfügbar ist, sagt sein Hilfetext (`hint`). Er steht 8&#8239;dp unter dem Toggle Button, in `DbfActions` unter der ganzen Zeile (siehe [Buttons nebeneinander in Android-Apps](/digital/android#buttons-nebeneinander-dbfactions)). TalkBack würde ihn dort erst beim Weiterwischen vorlesen. Deshalb nennt die Komponente Zustand und Hilfetext auch in der Zustandsbeschreibung (`stateDescription`), etwa „ausgeschaltet, …“. Wie TalkBack das ansagt, ist auf einem Gerät noch zu prüfen. Fehlt `hint`, warnt die Komponente beim Entwickeln.
- Haben mehrere Toggle Buttons in `DbfActions` denselben Grund, bekommt jeder denselben `hint`. Unter der Zeile steht er dann nur einmal.
- Ordnest du die Toggle Buttons selbst an, zeigst du einen gemeinsamen Grund selbst einmal darunter. Jeder bekommt ihn trotzdem als `hint`, dazu `hideHint = true`. So nennt ihn TalkBack, und er steht nicht noch einmal da.

## Schnittstelle: SwiftUI

```swift
DbfToggleButton(
    "Untertitel",
    icon: .captions,
    isOn: $model.showsCaptions
)

// In einem Formular
DbfCheckboxGroup(
    "An welchen Tagen hast du Zeit?",
    selection: $model.days,
    options: [
        .init(.monday, "Montag"),
        .init(.wednesday, "Mittwoch"),
        .init(.friday, "Freitag"),
    ],
    hint: "Wähle alle Tage aus, die passen.",
    isOptional: true,
    style: .toggleButtons()
)
```

```swift
public struct DbfToggleButton: View {
    public init(
        _ title: LocalizedStringKey,
        icon: DbfIcon? = nil,
        isOn: Binding<Bool>,
        hint: LocalizedStringKey? = nil,
        isLabelHidden: Bool = false,
        isCheckMarkHidden: Bool = false,
        isHintHidden: Bool = false
    )
}
```

- Grundlage ist ein `Toggle` mit einem eigenen `ToggleStyle`, der Form, Farben und Häkchen zeichnet: eingeschaltet die Fläche in `selected` direkt im Rahmen, Beschriftung, Symbol und Häkchen in `onSelected`. Die Farben kommen je nach `colorScheme` der Umgebung aus `DbfTokens.LightRoles` oder `DbfTokens.DarkRoles`.
- Das Symbol bleibt stehen, wenn der Toggle Button eingeschaltet ist. Das Häkchen steht nur ohne Symbol vor der Beschriftung. Mit `isCheckMarkHidden: true` steht es nur da, wenn jemand „Kontrast erhöhen“ eingeschaltet hat (`colorSchemeContrast == .increased`). Seine Maße sind die des Webs: `DbfTokens.Sizes.space4` zum Rahmen und `DbfTokens.Sizes.space2` zur Beschriftung, ausgeschaltet auf beide Seiten verteilt.
- Mit `isLabelHidden: true` zeigt er nur sein Symbol: ein `Label` mit `.labelStyle(.iconOnly)`, wie beim `DbfIconButton`. VoiceOver liest die Beschriftung trotzdem vor, und `.help` zeigt sie als Tooltip, wenn ein Zeiger darüberfährt.
- Damit VoiceOver ihn auch mit dem eigenen Stil als „Schalter“ mit seinem Zustand ansagt, bekommt er das Merkmal `.isToggle` (`.accessibilityAddTraits`, ab iOS&nbsp;17). Auf einem Gerät ist das noch zu prüfen. Im Web und mit TalkBack ist er dagegen eine Checkbox.
- Er ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.
- Mit einer angeschlossenen Tastatur schaltet die Leertaste um, wie bei allen Bedienelementen von iOS (siehe [Quellen](#quellen)). Die Eingabetaste belegen wir dort nicht.
- Mit `.disabled(true)` ist er nicht verfügbar, in den Farben `surfaceDisabled`, `borderDisabled` und `textDisabled`, eingeschaltet in `selectedDisabled` und `onSelectedDisabled`. Warum, sagt sein Hilfetext (`hint`). Er steht unter dem Toggle Button, und VoiceOver bekommt ihn als `.accessibilityHint`. Ob VoiceOver den Zustand bei einem eigenen `ToggleStyle` ansagt, ist auf einem Gerät noch zu prüfen. Fehlt `hint`, warnt die Komponente beim Entwickeln.
- Haben mehrere Toggle Buttons denselben Grund, zeigst du ihn selbst einmal unter ihrer Zeile. Jeder bekommt ihn trotzdem als `hint`, dazu `isHintHidden: true`. So nennt ihn VoiceOver, und er steht nicht noch einmal da.
- In einem Formular zeichnet eine `DbfCheckboxGroup` mit `style: .toggleButtons()` ihre Möglichkeiten als Toggle Buttons. Sollen sie kein Häkchen zeigen, schreibst du `.toggleButtons(isCheckMarkHidden: true)`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text`, `--dbf-color-role-background` | Beschriftung und Symbol, Fläche eines ausgeschalteten Toggle Buttons; Rahmen und Tönung unter dem Mauszeiger |
| `--dbf-color-role-border-control` | Rahmen |
| `--dbf-color-role-selected`, `--dbf-color-role-on-selected` | Fläche eines eingeschalteten Toggle Buttons, im Blau der Buttons; seine Beschriftung, sein Symbol und sein Häkchen |
| `--dbf-color-role-selected-hover` | Fläche eines eingeschalteten Toggle Buttons unter dem Mauszeiger |
| `--dbf-color-role-surface-disabled`, `--dbf-color-role-border-disabled`, `--dbf-color-role-text-disabled` | Fläche, Rahmen und Beschriftung, wenn er aus und nicht verfügbar ist |
| `--dbf-color-role-selected-disabled`, `--dbf-color-role-on-selected-disabled` | Fläche und Beschriftung, wenn er eingeschaltet und nicht verfügbar ist |
| `--dbf-tint-hover` | Anteil der Textfarbe, 0,08, in der Fläche eines ausgeschalteten Toggle Buttons unter dem Mauszeiger |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Fokusrahmen |
| `--dbf-border-control` | Rahmen von 2&#8239;px, unter dem Mauszeiger doppelt so breit |
| `--dbf-radius-button-end` | Die abgerundeten Enden |
| `--dbf-target-web` | Mindestgröße von 44&#8239;px, die mit der Schrift wächst |
| `--dbf-control-choice` | Größe einer Checkbox, 24&#8239;px, aus der das Häkchen seine Maße nimmt |
| `--dbf-icon-scale-default` | Größe des Symbols |
| `--dbf-container-toggle-symbol` | Breite einer Zeile, unter der Toggle Buttons ihr Symbol weglassen: 15&#8239;rem |
| `--dbf-container-narrowest` | Breite einer Zeile, unter der jeder in einer eigenen Zeile steht: 10&#8239;rem |
| `--dbf-motion-duration-quick`, `--dbf-motion-easing-standard` (über `ease-standard`) | Dauer und Kurve der Farbwechsel |
| `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindesthöhe in den Apps |
| `DbfTokens.Sizes.focusOutline`, `DbfTokens.Sizes.focusHalo` | Fokusrahmen in Android-Apps |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Segmented Button](/komponenten/segmented-button){lang=en} – lässt eine von wenigen Möglichkeiten wählen
- [Button](/komponenten/button) – löst eine Aktion aus und bleibt nicht eingeschaltet
- [Toolbar](/komponenten/toolbar) – fasst Buttons zusammen, die auf denselben Inhalt wirken
- [Checkbox](/komponenten/checkbox) – für lange Antworten, Antworten mit Hilfetext und Einwilligungen
- [Switch](/komponenten/switch){lang=en} – schaltet eine Einstellung ein und aus, mit einem Knopf, der hin- und hergleitet
- [Tooltip](/komponenten/tooltip) – zeigt den Namen eines Symbols ohne Wort
- [Data Table](/komponenten/data-table){lang=en} – mit Toggle Buttons als Filter
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2026): [Checkbox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
- W3C (2026): [Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>, mit dem Button mit `aria-pressed`, den wir nicht nehmen.
- Bootstrap (2026): [Checks and radios: Toggle buttons](https://getbootstrap.com/docs/5.3/forms/checks-radios/#toggle-buttons){lang=en}. Checkboxen und Radio Buttons, die wie Buttons aussehen.
- Kuric (2022): [What Makes A Great Toggle Button? (Case Study, Part 2)](https://www.smashingmagazine.com/2022/08/toggle-button-case-study-part-2/){lang=en}. <span lang="en">Smashing Magazine</span>. Eine Studie mit 114 Personen zu den Merkmalen, an denen man erkennt, welche Möglichkeit gewählt ist.
- W3C (2026): [Understanding Success Criterion 1.4.1: Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html){lang=en}. Wann ein Unterschied der Helligkeit neben dem Farbton als eigenes Merkmal zählt.
- W3C (2026): [Understanding Success Criterion 1.4.11: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html){lang=en}. Wann eine Fläche einen Zustand deutlich genug zeigt.
- Google (2026): [ToggleButton](https://developer.android.com/reference/kotlin/androidx/compose/material3/ToggleButton.composable){lang=en}. Jetpack Compose.
- Android Open Source Project (2026): [Clickable.kt](https://github.com/androidx/androidx/blob/androidx-main/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/Clickable.kt){lang=en}. Der Quelltext von Compose, nach dem Eingabetaste und Leertaste beim Loslassen auslösen.
- Apple (2026): [Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles){lang=en}. <span lang="en">Human Interface Guidelines</span>.
- Apple (2026): [Control iPhone with an external keyboard](https://support.apple.com/guide/iphone/control-iphone-with-an-external-keyboard-ipha4375873f/ios){lang=en}. Die Leertaste aktiviert das Element mit dem Fokus.
