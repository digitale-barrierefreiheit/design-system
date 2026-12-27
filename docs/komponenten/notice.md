---
title: Notice
description: Die Notice sagt, dass etwas schiefging, Vorsicht nötig ist, etwas wissenswert ist, geklappt hat oder wichtig ist – immer mit Farbe, Symbol und Wort. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Notice</span>

<p class="lead">Eine Notice ist eine Meldung auf der Seite. Sie sagt dir, dass etwas schiefging, Vorsicht nötig ist, etwas wissenswert ist oder geklappt hat. Die fünfte Art ist für Botschaften des Vereins: Sie sagt, dass etwas wichtig ist. Jede Notice zeigt ihre Art dreifach: mit Farbe, Symbol und Wort.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten. Versuch es in ein paar Minuten noch einmal.</p></div></div><figcaption class="example-caption">Eine Notice der Art „Fehler“ mit Titel und Text.</figcaption></figure>

## Wann verwenden

Nimm eine Notice, wenn eine Person etwas wissen muss, das über den normalen Inhalt hinausgeht:

- nach einer Aktion, um das Ergebnis zu melden: Es hat geklappt, oder es hat nicht geklappt
- auf der Seite einer Aktion, deren Folgen man nicht rückgängig machen kann, etwa auf der Seite „Konto löschen“
- für eine Zusatzinformation, die an dieser Stelle hilft
- für eine Botschaft des Vereins, die alle sehen sollen, etwa eine Frist oder eine verlegte Veranstaltung

Nur wenn sich eine Aktion nicht rückgängig machen lässt, fragst du nach dem Klick noch einmal nach, und zwar in einem [Dialog](/komponenten/dialog). Denn auf Fragen, die oft kommen, achten viel weniger Menschen.

## Wann nicht verwenden

- Für Fehler in einem einzelnen Formularfeld: Die Fehlermeldung steht direkt am Feld, wie beim [Text Field](/komponenten/text-field). Eine Notice oben im Formular fasst die Fehler nur zusammen. Diese Übersicht ist eine eigene Komponente, die [Error Summary](/komponenten/error-summary).
- Für Werbung, Spendenaufrufe oder Einladungen: Dafür gibt es das betonte Band mit einem Aufruf. Eine Notice ist kein Werbeplatz. Wer sie zu oft sieht, übersieht sie, wenn es darauf ankommt.
- Für Zitate und hervorgehobene Sätze: Dafür gibt es das Zitat und die Markierung in den [Bausteinen](/digital/bausteine).
- Für kurze Einblendungen am Rand des Bildschirms, sogenannte Toasts: Auf unseren Websites gibt es keine (siehe [Keine Toasts](#keine-toasts)), in iOS-Apps auch keine.
- „Wichtig“ in einem Formular oder neben einer Fehlermeldung: Eine Botschaft des Vereins steht oben auf der Seite, ein Fehler dort, wo er passiert ist.
- Mehrere Notices untereinander: Fasse sie zu einer zusammen. Drei Notices untereinander sagen: Hier ist alles dringend. Nur an der Stelle gelöschter Einträge bleibt jede Notice für sich (siehe [Rückgängig machen](#rückgängig-machen)).

## Anatomie

<figure class="example"><div class="example-stage"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.</p><div class="actions"><button type="button" class="button-secondary">Noch einmal senden</button></div></div></div><figcaption class="example-caption">Eine Notice mit allen Teilen: Leiste, Fläche, Symbol, Art, Titel, Text und Aktion.</figcaption></figure>

1. Leiste (<span lang="en">bar</span>): 4&#8239;px breit, am Anfang der Notice, in der Farbe der Art. Wie beim Zitat hebt die Leiste die Notice vom übrigen Text ab.
2. Fläche (<span lang="en">surface</span>): leicht getönt in der Farbe der Art, bei „Wichtig“ Neutral 50, ein sehr helles Grau. Im dunklen Modus ist sie bei allen Arten dunkelgrau und leicht getönt: in Rot, Bernstein, Blau, Grün oder Gelb.
3. Symbol (<span lang="en">icon</span>): steht vor der Art, in der Farbe der Art.
4. Art (<span lang="en">label</span>): das Wort „Fehler“, „Achtung“, „Hinweis“, „Erledigt“ oder „Wichtig“. Es ist gebaut wie eine Dachzeile: klein, in Semibold und in Großbuchstaben. Wo eine Dachzeile ihren Streifen hat, steht hier das Symbol. Ist der Titel eine Überschrift, steht das Wort in ihr (siehe [Verhalten](#verhalten)).
5. Titel (<span lang="en">title</span>), optional: was passiert ist, in einem Satz.
6. Text (<span lang="en">content</span>): was jetzt zu tun ist. Er darf Links und Listen enthalten.
7. Aktionen (<span lang="en">actions</span>), optional: Buttons oder Links unter dem Text, etwa „Noch einmal senden“ oder „Rückgängig machen“.

## Varianten

Es gibt fünf Arten. Jede hat eine Farbe, ein Symbol und ein Wort. Farbe und Fläche allein sagen nie, was los ist. Wir haben die Farben am Rechner für alle Formen der Farbsehschwäche geprüft: Keine Farbwahl hält alle Arten für alle Menschen auseinander. Darum gilt immer **Farbe + Symbol + Wort**.

| Art und Klasse | Symbol | Wort | Wofür |
| --- | --- | --- | --- |
| Fehler<br>`.notice-error` | Kreuz im Kreis | „Fehler“ | Etwas hat nicht geklappt. Die Person muss etwas tun oder warten. |
| Warnung<br>`.notice-warning` | Ausrufezeichen im Dreieck | „Achtung“ | Die Aktion auf dieser Seite hat Folgen, die man nicht rückgängig machen kann. |
| Hinweis<br>`.notice-info` | „i“ im Kreis | „Hinweis“ | Eine Zusatzinformation, die an dieser Stelle hilft. |
| Erfolg<br>`.notice-success` | Haken im Kreis | „Erledigt“ | Eine Aktion hat geklappt. |
| Wichtig<br>`.notice-important` | Sprechblase aus dem Logo mit Ausrufezeichen | „Wichtig“ | Eine Botschaft des Vereins, die alle sehen sollen. Höchstens eine pro Seite. |

<figure class="example"><div class="example-stage"><div class="stack"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p><p>Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.</p></div><div class="notice notice-warning"><p class="notice-label">Achtung</p><p class="notice-title">Du löschst dein Konto.</p><p>Deine Anmeldungen zu Veranstaltungen werden ebenfalls gelöscht. Das lässt sich nicht rückgängig machen.</p></div><div class="notice notice-info"><p class="notice-label">Hinweis</p><p class="notice-title">Du kannst den Antrag auch auf Papier stellen.</p><p>Lade den <a class="file-link" href="https://digitale-barrierefreiheit.org/files/mitgliedsantrag.pdf">Mitgliedsantrag <span class="file-link-details">(PDF, 96&#8239;KB)</span></a> herunter und schick ihn unterschrieben an den Vorstand.</p></div><div class="notice notice-success"><p class="notice-label">Erledigt</p><p class="notice-title">Dein Antrag ist angekommen.</p><p>Der Vorstand entscheidet darüber.</p></div><div class="notice notice-important"><p class="notice-label">Wichtig</p><p class="notice-title">Die Mitgliederversammlung ist verlegt.</p><p>Sie findet am 18.&nbsp;März um 18&nbsp;Uhr statt. Die neue Einladung mit der Tagesordnung bekommst du spätestens zwei Wochen vorher.</p></div></div></div><figcaption class="example-caption">Die fünf Arten untereinander: Fehler, Warnung, Hinweis, Erfolg und Wichtig.</figcaption></figure>

### Die Farben von „Wichtig“

„Wichtig“ ist die Stimme des Vereins. Darum tragen Leiste und Symbol Farben der Marke: im hellen Modus und auf Papier Marineblau, im dunklen Modus das Gelb aus dem Logo. Die Fläche ist im hellen Modus Neutral 50, ein sehr helles Grau. Denn getönte Flächen in Rot, Bernstein, Blau und Grün gehören schon den anderen vier Arten. Neben diesen blassen Flächen wäre eine marineblaue zu kräftig. Im dunklen Modus hat die Fläche von „Wichtig“ einen Hauch von Gelb. So bleibt „Wichtig“ in beiden Modi ruhig. Gelb ist bei uns nie eine Warnfarbe, Warnungen bekommen Bernstein.

Wer Farben nicht unterscheiden kann, erkennt „Wichtig“ an Symbol und Wort. Das Symbol ist die Sprechblase aus dem Logo mit einem Ausrufezeichen. Dieses Symbol gibt es nur bei „Wichtig“.

### Wo eine Notice stehen darf

Eine Notice steht auf dem Hintergrund der Seite oder auf dem ruhigen [Band](/digital/bausteine#band-band-band-calm-band-emphasis-band-without-ring). Auf dem betonten Band und in einer betonten Card steht sie nie. Denn dort ist die Schrift weiß, und auf der blassen Fläche der Notice könnte sie im hellen Modus niemand lesen. Auch in einer schlichten [Card](/komponenten/card) steht keine Notice. Sonst läge ein Kasten im anderen.

Bleibt ein Dialog nach einer Aktion offen, steht die Notice dazu in diesem Dialog. Was dahinter erscheint, lesen Screenreader nicht vor.

## Größen und Abstände

Es gibt eine Größe. Die Notice ist so breit wie ihr Platz im Layout. In einem Formular ist sie nur so breit wie die Felder. Der Text der Notice wird nie breiter als eine gut lesbare Zeile (Lesebreite). Innen hat die Notice oben und unten 20&#8239;px Abstand und an den Seiten 16&#8239;px, damit lange Wörter auch auf schmalen Bildschirmen Platz haben. Ab 640&#8239;px Bildschirmbreite sind es 24&#8239;px oben und unten und 28 bis 32&#8239;px an den Seiten. In Fenstern unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, sind es an den Seiten 0,5&#8239;rem. Passen Symbol und Art dort nicht in eine Zeile, steht das Symbol über der Art. Zwischen Art, Titel und Text liegen 8&#8239;px.

Das Symbol ist 24&#8239;px groß und wächst mit der Schrift. Eine Notice hat keine feste Höhe: Bei 200&#8239;% Textgröße wird sie höher, nichts wird abgeschnitten.

## Zustände

Eine Notice selbst hat keine Zustände wie „Zeiger darüber“ oder „gedrückt“, und weder „nicht verfügbar“ noch „schreibgeschützt“: Sie ist Text, den man nur liest. Links und Buttons in ihr haben ihre eigenen Zustände und passen sich der Fläche an. Links sind auf allen fünf Flächen marineblau (Blau 800), im dunklen Modus Blau 300. Unter dem Mauszeiger werden sie dunkler (Blau 900), im dunklen Modus weiß, und ihre Unterstreichung wird stärker.

Eine Notice bleibt stehen, bis ihr Anlass vorbei ist. Eine Notice der Art „Fehler“ verschwindet, wenn der Fehler behoben ist oder jemand es noch einmal versucht (siehe [Der nächste Versuch](#der-nächste-versuch)). Eine [Error Summary](/komponenten/error-summary) bleibt dagegen stehen, bis jemand das Formular wieder abschickt, auch wenn alle Fehler schon behoben sind. Denn erst beim Abschicken prüft das Formular die Eingaben neu. Ein Button zum Schließen für Hinweise und Erfolgsmeldungen ist geplant.

### Dunkler Modus, Kontrastmodi und Druck

- Im dunklen Modus ist die Fläche dunkelgrau und leicht in der Farbe der Leiste getönt. Leiste und Symbol nehmen die hellen Statusfarben, etwa Rot 300, bei „Wichtig“ das Gelb des Logos.
- Hat jemand auf dem Gerät mehr Kontrast eingestellt, bekommt die Notice rundherum einen dünnen Rahmen in der Farbe ihrer Leiste. Denn die blasse Fläche der Notice hebt sich kaum von der Seite ab. Der Rahmen zeigt, wo die Notice endet (siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)).
- In den Kontrastmodi von Windows entfällt die Fläche. Ein Rahmen in der Systemfarbe hält die Notice zusammen, Leiste und Symbol erscheinen in der Systemtextfarbe. Das Wort sagt weiterhin, um welche Art es geht.
- Im Druck bleiben Fläche, Leiste und Symbol erhalten, denn sie tragen Bedeutung. Eine Notice wird nie über zwei Seiten getrennt.

<figure class="example example-mode-colors"><div class="example-stage example-stage-dark-mode"><div class="stack"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p></div><div class="notice notice-warning"><p class="notice-label">Achtung</p><p class="notice-title">Du löschst dein Konto.</p></div><div class="notice notice-info"><p class="notice-label">Hinweis</p><p class="notice-title">Du kannst den Antrag auch auf Papier stellen.</p></div><div class="notice notice-success"><p class="notice-label">Erledigt</p><p class="notice-title">Dein Antrag ist angekommen.</p></div><div class="notice notice-important"><p class="notice-label">Wichtig</p><p class="notice-title">Die Mitgliederversammlung ist verlegt.</p></div></div></div><figcaption class="example-caption">Die fünf Arten auf dem Hintergrund des dunklen Modus.</figcaption></figure>

## Verhalten

Wie eine Notice sich verhält, hängt davon ab, wann sie erscheint.

### Die Notice steht beim Laden schon auf der Seite {#die-meldung-steht-beim-laden-schon-auf-der-seite}

Dann ist sie normaler Inhalt und braucht keine ARIA-Rolle (`role`). Steht sie für sich, etwa „Wichtig“ oben auf einer Seite, wird ihr Titel eine Überschrift (`<h2 class="notice-title">`). Das Wort der Art steht dann in der Überschrift. So finden Menschen mit Screenreader die Notice über die Liste der Überschriften, mit ihrer Art: „Wichtig: Die Mitgliederversammlung findet online statt.“

### Die Notice erscheint nach einer Aktion {#die-meldung-erscheint-nach-einer-aktion}

Dann muss der Screenreader sie vorlesen, ohne dass jemand danach sucht:

- Fehler, die sofort Aufmerksamkeit brauchen, stehen in einem Bereich mit `aria-live="assertive"`. Manche Screenreader unterbrechen dafür, was sie gerade vorlesen. Andere lesen den Fehler in der nächsten Pause vor.
- Alle anderen Notices stehen in einem Bereich mit `aria-live="polite"`. Der Screenreader liest sie vor, sobald er fertig ist.
- Der Bereich steht schon beim Laden leer im HTML und bleibt dort, auch wenn die Notice wieder verschwindet. Das Skript schreibt die Notice erst hinein, wenn sie gebraucht wird. Fügt das Skript den Bereich zusammen mit der Notice ein, lesen manche Screenreader sie nicht vor.
- Das Skript ersetzt immer den ganzen Inhalt des Bereichs. Ändert es nur einen Teil, liest ein Screenreader vielleicht auch nur diesen Teil vor.
- Der Bereich bekommt keine Rolle, obwohl viele Websites `role="alert"` und `role="status"` dafür nehmen. Mit `aria-live` liest auch Orca, der Screenreader von Linux, die ganze Notice vor. In `role="alert"` überging er sie in Firefox, und in `role="status"` las er in Chrome oft nur einen Teil (nachgeprüft im Dezember 2026 mit Version&nbsp;48).
- Manchmal schreibt ein Skript nur einen einzelnen Satz, und zwar in eine unsichtbare Zeile mit `role="status"`, zum Beispiel „Sortiert nach Datum, aufsteigend“. Ändert das Skript dabei noch anderen Text auf der Seite, schreibt es den Satz erst 150&#8239;ms später. Sonst lesen manche Screenreader diesen Satz nicht vor, zum Beispiel Orca&nbsp;48 mit Firefox (nachgeprüft im Dezember 2026).
- Der Fokus bleibt, wo er ist. Wer gerade tippt, wird nicht herausgerissen. Eine Ausnahme gibt es, wenn der Button verschwindet, auf dem der Fokus steht (siehe [Rückgängig machen](#rückgängig-machen)).
- Löst jemand die Aktion in einem [Dialog](/komponenten/dialog) aus, der danach offen bleibt, steht der Bereich in diesem Dialog (siehe [Wo eine Notice stehen darf](#wo-eine-notice-stehen-darf)).
- Schließt sich der Dialog, steht die Notice unter dem Button, der ihn geöffnet hat. Schreib sie erst nach dem Schließen in ihren Bereich.

Die Notice steht direkt unter dem Button oder Feld, mit dem jemand die Aktion ausgelöst hat. Dort schaut man zuerst hin, und die Seite muss kaum scrollen.

### Zur Notice scrollen

Wer auf den Bildschirm schaut, soll die Notice sofort bemerken. Oft ist sie aber nicht ganz zu sehen, vor allem auf einem Smartphone und bei großer Schrift. Nach einer Aktion scrollt die Seite deshalb zuerst zum Button oder Feld, mit dem jemand die Aktion ausgelöst hat, und dann zur Notice. Ist das Fenster hoch genug, sieht man beides.

Erscheint eine Notice dagegen von selbst, etwa weil beim Schreiben die Verbindung abbricht, scrollt die Seite nicht. Sonst könnte das Feld, in dem jemand gerade tippt, aus dem Bild rutschen.

Nach einer Aktion gilt außerdem:

- Sieht man die Notice und den Button oder das Feld schon ganz, bewegt sich nichts.
- Die Seite scrollt sofort und ohne Animation.
- Ist die Notice höher als das Fenster, sieht man ihren Anfang.
- Hat jemand nach der Aktion schon weitergeschrieben, gescrollt oder den Fokus bewegt, bleibt die Seite stehen. Sonst verliert man die Stelle, an der man gerade ist.
- Stand der Button in einem Dialog, der jetzt geschlossen ist, scrollt die Seite zuerst zu dem Button, der den Dialog geöffnet hat.
- Ist der Button zusammen mit seinem Eintrag verschwunden, scrollt die Seite nur zur Notice, die an seiner Stelle steht. Mehr dazu steht unter [Rückgängig machen](#rückgängig-machen).
- Bleibt beim Scrollen eine Leiste am Rand des Fensters stehen, bekommt `<html>` ein `scroll-padding` in der Höhe dieser Leiste. Sonst verdeckt sie die Notice. Links und Buttons in der Leiste nehmen diese Höhe mit einem negativen `scroll-margin` zurück. Sonst springt die Seite, sobald einer von ihnen den Fokus bekommt.

In Vue übernimmt die Komponente das Scrollen (siehe [Schnittstelle für Vue und Nuxt](#schnittstelle-vue-und-nuxt)), in Android-Apps ebenso (siehe [Schnittstelle für Jetpack Compose](#schnittstelle-jetpack-compose)). Auf einer Website ohne Vue nimmst du dieses Skript:

```js
// Worauf jemand zuletzt geklickt hat: ein Button,
// eine Checkbox oder ein Radio Button
const controls =
  'button, [type="submit"], [type="checkbox"], [type="radio"]'
const fields = 'input, select, textarea'
let pressed = null
let focused = null

// Was jemand zuletzt außerhalb einer Notice benutzt hat
let lastUsed = null

const remember = ({ target }) => {
  pressed = target.closest?.(controls)
  focused = document.activeElement
  if (!pressed || pressed.closest('.notice')) return
  lastUsed = focused?.matches(fields) ? focused : pressed
}
const rememberField = ({ target }) => {
  lastUsed = target
}
document.addEventListener('click', remember, true)
document.addEventListener('input', rememberField, true)

// Wer nach dem Klick tippt, scrollt oder den Fokus
// bewegt, macht schon weiter. Dann bleibt die Seite
// stehen. Zoomen und andere Tasten zählen nicht.
const moves = /^(Tab|Arrow|Page|Home|End| )/
const forget = ({ key, ctrlKey, touches }) => {
  const zooms = ctrlKey || touches?.length > 1
  if (key ? moves.test(key) : !zooms) pressed = null
}
for (const type of [
  'keydown',
  'beforeinput',
  'wheel',
  'touchmove',
]) {
  document.addEventListener(type, forget, {
    capture: true,
    passive: true,
  })
}

const bringIntoView = (element, block) =>
  element.scrollIntoView({ block, behavior: 'instant' })

// Scrollt zur Notice. Ruf die Funktion auf, wenn die
// Notice in ihrem Bereich steht.
function scrollToNotice(notice) {
  const now = document.activeElement
  const isField = now?.matches(fields)
  const isNew = isField && ![focused, pressed].includes(now)
  if (!pressed || isNew) return
  // Hat sich der Dialog mit dem Button geschlossen, zählt
  // das Element, das jetzt den Fokus hat
  const isGone = !pressed.getClientRects().length
  bringIntoView(isField || isGone ? now : pressed, 'nearest')
  // Von einer hohen Notice zählt der Anfang
  const isHigh = notice.offsetHeight > innerHeight
  bringIntoView(notice, isHigh ? 'start' : 'nearest')
}

// Gibt den Fokus zurück. Ruf die Funktion auf, bevor du
// eine Notice entfernst, in der jemand einen Button
// gedrückt hat.
function returnFocus(notice) {
  const now = document.activeElement
  // In Safari hat nach einem Klick nichts den Fokus
  const isLost = notice.contains(now) || now?.contains(notice)
  if (!lastUsed || !isLost) return
  lastUsed.focus({ preventScroll: true })
  // Macht jemand schon weiter, bleibt die Seite stehen
  if (!pressed) return
  pressed = focused = lastUsed
  bringIntoView(lastUsed, 'nearest')
}
```

Schreib die Notice in ihren Bereich mit `aria-live` und übergib sie danach an `scrollToNotice()`. Erscheint eine Notice von selbst, rufst du die Funktion nicht auf. Hat die Notice einen Button für einen neuen Versuch, brauchst du außerdem `returnFocus()` (siehe [Der nächste Versuch](#der-nächste-versuch)).

So findet das Skript den Button oder das Feld:

- Das Skript merkt sich den Button beim Klick. Auf den Fokus allein kann es sich nicht verlassen: In Safari bekommt ein Button keinen Fokus, wenn man ihn anklickt oder antippt.
- Drückt jemand in einem Feld die Eingabetaste, meldet der Browser ebenfalls einen Klick auf den Button zum Absenden. Der Fokus steht dann noch im Feld, und das Skript scrollt zu diesem Feld.
- Links zählen nicht. Ein Link führt zu einem Ziel und löst nichts aus.
- Das Skript bemerkt, wenn jemand mit dem Rad, dem Finger oder den Tasten scrollt. Die Bildlaufleiste bemerkt es nicht.

### Der nächste Versuch

Hat etwas nicht geklappt, versuchen es viele noch einmal. Die Notice verschwindet, sobald der neue Versuch beginnt. Klappt es wieder nicht, erscheint sie neu, und die Seite scrollt wieder zu ihr. Der Titel sagt dann, der wievielte Versuch es war, etwa: „Der Antrag wurde wieder nicht gesendet (Versuch&nbsp;2).“ Mit denselben Wörtern würde man kaum merken, dass auch dieser Versuch nicht geklappt hat.

Auch eine Notice, die von selbst erschienen ist, verschwindet beim nächsten Versuch, etwa wenn jemand das Formular abschickt. Klappt das Abschicken nicht, gehört die neue Notice zu dieser Aktion, und die Seite scrollt zur neuen Notice.

Anders ist es, wenn der Button für den neuen Versuch in der Notice steht, etwa „Noch einmal senden“:

- Die Notice bleibt stehen, solange der neue Versuch läuft. Sonst verschwindet der Button, auf dem der Fokus steht. Der Button zeigt, dass er [lädt](/komponenten/button#ladt).
- Klappt es wieder nicht, ändert sich nur der Titel, und die Seite scrollt so, dass man ihn sieht. Ohne neue Wörter würden Screenreader die Notice nicht noch einmal vorlesen.
- Klappt es, geht der Fokus zurück zu dem Button oder Feld, das jemand zuletzt vor der Notice benutzt hat, und die Seite scrollt dorthin. Erst danach verschwindet die Notice, und die nächste erscheint. So unterbricht der Fokus den Screenreader nicht beim Vorlesen. Firefox meldet Screenreadern die nächste Notice trotzdem vor dem Fokus. Ob das beim Vorlesen stört, ist noch zu prüfen.
- Gibt es den Button oder das Feld nicht mehr, weil die Seite jetzt etwas anderes zeigt, geht der Fokus auf die Überschrift des neuen Inhalts.
- Steht der Fokus inzwischen außerhalb der Notice, bleibt er, wo er ist.

Auf einer Website ohne Vue übergibst du die alte Notice an `returnFocus()`, bevor du sie entfernst. Die Funktion steht im Skript unter [Zur Notice scrollen](#zur-notice-scrollen). Setzt du den Fokus ohne diese Funktion auf ein Feld, nimmt das Skript an, dass jemand schon weitergemacht hat. Dann kommt die nächste Notice nicht ins Bild.

### Rückgängig machen

Was sich rückgängig machen lässt, passiert sofort und ohne Rückfrage. Danach sagt eine Notice, was passiert ist, und bietet den Weg zurück an. Hat jemand einen Eintrag aus einer Liste gelöscht, steht die Notice an seiner Stelle.

<figure class="example"><div class="example-stage"><div class="stack"><h4 class="example-subsection-title">Deine Dateien</h4><ul class="demo-files" role="list"><li><span>Checkliste für Kontraste</span><button type="button" class="button-quiet" aria-label="Checkliste für Kontraste löschen">Löschen</button></li><li><div class="notice notice-success"><h5 class="notice-title"><span class="notice-label">Erledigt<span class="visually-hidden">:</span></span> Die Datei „Einladung zum Vortrag“ ist gelöscht.</h5><p>Sie liegt noch 30&nbsp;Tage im Papierkorb.</p><div class="actions"><button type="button" class="button-secondary">Rückgängig machen</button></div></div></li><li><span>Anleitung für Alternativtexte</span><button type="button" class="button-quiet" aria-label="Anleitung für Alternativtexte löschen">Löschen</button></li></ul></div></div><figcaption class="example-caption">Nach dem Löschen: Die Notice steht dort, wo die Datei stand, und bietet den Weg zurück an.</figcaption></figure>

Dort schaut man gerade hin, und mit der Tastatur ist man schnell beim nächsten Eintrag. Außerdem gilt:

- Mit dem Eintrag verschwindet der Button, auf dem der Fokus steht. Deshalb geht der Fokus auf den Titel der Notice. Screenreader lesen den Titel dann vor, auch ohne eine Rolle (`role`).
- Der Titel ist eine Überschrift mit `tabindex="-1"`, eine Ebene unter der Überschrift der Liste.
- Hat jemand den Fokus inzwischen woandershin bewegt, bleibt er dort. Damit Screenreader den Titel trotzdem vorlesen, schreibt das Skript ihn dann in eine leere, unsichtbare Zeile mit `role="status"`.
- Die Notice bleibt stehen, solange die Seite offen ist. Löscht jemand noch mehr Einträge, bleibt jede Notice an ihrer Stelle. So lässt sich auch das erste Löschen noch rückgängig machen.
- Hat jemand in einer Data Table mehrere Zeilen auf einmal gelöscht, steht eine einzige Notice an der Stelle der ersten (siehe [Data Table nach dem Löschen](/komponenten/data-table#nach-dem-loschen)).
- Die Notice sagt auch, wo das Gelöschte jetzt liegt und wie lange. Denn beim nächsten Besuch steht sie nicht mehr in der Liste.
- Nach „Rückgängig machen“ ist der Eintrag wieder da, und der Fokus geht auf seinen Titel. Der Titel ist dafür ein Link oder eine Überschrift mit `tabindex="-1"`.
- Klicks in den ersten 0,5&nbsp;Sekunden nach dem Löschen oder Zurückholen zählen nicht. Sonst trifft der zweite Klick eines Doppelklicks, was inzwischen unter dem Zeiger liegt, etwa „Rückgängig machen“ oder einen anderen Eintrag.
- Wer die Eingabetaste gedrückt hält, löst nur einmal etwas aus. Sonst öffnen manche Browser nach „Rückgängig machen“ sofort den Eintrag, auf dem dann der Fokus steht.

So sieht der Eintrag nach dem Löschen aus. Die unsichtbare Zeile hinter der Liste steht schon beim Laden leer im HTML:

```html
<ul role="list">
  <li>
    <div class="notice notice-success">
      <h3 class="notice-title" tabindex="-1">
        <span class="notice-label">Erledigt<span
          class="visually-hidden">:</span></span>
        Die Datei „Einladung zum Vortrag“ ist gelöscht.
      </h3>
      <p>Sie liegt noch 30&nbsp;Tage im Papierkorb.</p>
      <div class="actions">
        <button type="button" class="button-secondary">
          Rückgängig machen
        </button>
      </div>
    </div>
  </li>
  <!-- Die anderen Dateien -->
</ul>
<p class="visually-hidden" role="status" id="geloescht"></p>
```

Auf einer Website ohne Vue setzt diese Funktion die Notice an die Stelle des Eintrags und holt ihn auf Wunsch zurück. Sie gehört zum Skript unter [Zur Notice scrollen](#zur-notice-scrollen). Das Löschen und das Zurückholen meldest du dem Server selbst.

```js
let replacedAt = -Infinity

// Setzt eine Notice an die Stelle eines gelöschten Eintrags.
// Ihr Button holt den Eintrag zurück.
function replaceWithNotice(entry, notice) {
  const parts = [...entry.childNodes]
  const now = document.activeElement
  const isHere = entry.contains(now) || now?.contains(entry)
  const replace = (...content) => {
    entry.replaceChildren(...content)
    replacedAt = performance.now()
  }

  replace(notice)
  const title = notice.querySelector('.notice-title')
  const line = document.querySelector('#geloescht')
  let timer
  if (isHere) {
    title.focus({ preventScroll: true })
    scrollToNotice(notice)
  } else {
    // Wer schon woanders ist, behält den Fokus dort.
    // Screenreader lesen dann die Zeile vor. Der Satz kommt
    // etwas später als die Notice, sonst lesen ihn manche
    // nicht vor.
    line.textContent = ''
    timer = setTimeout(() => {
      line.textContent = title.textContent
    }, 150)
  }

  const undo = notice.querySelector('.actions button')
  undo.addEventListener('click', () => {
    clearTimeout(timer)
    line.textContent = ''
    replace(...parts)
    entry.querySelector('a, [tabindex]').focus()
  })
}

// Danach liegt unter dem Zeiger etwas anderes. Deshalb zählt
// der zweite Klick eines Doppelklicks nicht. Und wer die
// Eingabetaste gedrückt hält, löst nur einmal etwas aus.
function ignoreSecondPress(event) {
  const isSecondClick =
    event.detail > 0 && performance.now() - replacedAt < 500
  const isHeldKey =
    event.repeat &&
    event.key === 'Enter' &&
    event.target.closest?.('li a, li button')
  if (!isSecondClick && !isHeldKey) return
  event.preventDefault()
  event.stopPropagation()
}
for (const type of ['mousedown', 'click', 'keydown'])
  document.addEventListener(type, ignoreSecondPress, true)
```

### Das Formular wurde mit Fehlern abgeschickt

Dann steht oben im Formular eine Übersicht der Fehler, die Error Summary, und der Fokus springt auf sie (`tabindex="-1"`). Sie nennt jeden Fehler und verlinkt auf das Feld. Wie sie gebaut ist, steht auf der Seite [Error Summary](/komponenten/error-summary).

### Für alle Notices {#fur-alle-meldungen}

Notices verschwinden nie von selbst. Wer langsam liest, eine Vergrößerung nutzt oder gerade woanders hinschaut, würde sie sonst verpassen. Bewegung gibt es nicht: Notices erscheinen ohne Animation.

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Link oder Button in der Notice. Die Notice selbst und ihren Titel erreicht die Taste nicht. |
| Eingabetaste, Leertaste | Wie bei Links und Buttons üblich |

### Keine Toasts

Ein Toast ist eine kleine Meldung, die am Rand des Fensters auftaucht und nach ein paar Sekunden wieder verschwindet. Auf unseren Websites gibt es keine Toasts, in iOS-Apps auch keine. Stattdessen steht eine Notice direkt an der Stelle, an der jemand gerade etwas getan hat.

Drei Gründe sprechen gegen einen Toast:

- Ein Toast verschwindet, bevor alle ihn gelesen haben. In einem Test wartete jemand fünf Minuten auf einen Inhalt, weil die Fehlermeldung nach fünf Sekunden schon wieder weg war (siehe [Quellen](#quellen)).
- Ein Toast erscheint weit weg von dem Button, auf den man gerade schaut. Wer den Bildschirm stark vergrößert, sieht ihn vielleicht gar nicht.
- Ein Toast verdeckt einen Teil der Seite. Unten am Rand stehen oft die Buttons, die man als Nächstes braucht.

GitHub rät deshalb davon ab, Toasts zu verwenden (siehe [Quellen](#quellen)).

In Android-Apps kennen viele Menschen eine ähnliche Leiste am unteren Rand, die <span lang="en">Snackbar</span>. Dort darf sie stehen, wenn sich die Ansicht, zu der die Meldung gehört, schon geschlossen hat. Ein Beispiel: Jemand hat einen Eintrag gelöscht und sieht wieder die Liste. Auch die <span lang="en">Snackbar</span> bleibt, bis jemand sie schließt: mit `SnackbarDuration.Indefinite` und `withDismissAction = true`.

## Barrierefreiheit

### Farbe, Symbol und Wort

Das Wort der Art steht im Text der Notice. Screenreader lesen es vor: „Fehler. Der Antrag wurde nicht gesendet.“ Je nach Browser bekommen sie das Wort in Großbuchstaben, so wie es auf dem Bildschirm steht. Darum ist es immer ein ganzes Wort, nie eine Abkürzung. Das Symbol hilft beim Sehen und ist für Screenreader verborgen, denn das Wort sagt dasselbe. Die Farbe ist die dritte Hilfe, nie die einzige.

### Kontraste

Text, Art und Titel stehen in der normalen Textfarbe. Auf ihrer eigenen getönten Fläche erreichen die Statusfarben im hellen Modus nur 6,2 bis 6,9&#8239;:&#8239;1, weniger als die 7&#8239;:&#8239;1, die wir für Text verlangen. Darum färben sie nur Leiste und Symbol.

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Text `anthracite` auf den fünf Flächen | hell | 11,7 bis 12,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links `blue-800` auf den fünf Flächen | hell | 9,6 bis 9,9&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links unter dem Mauszeiger `blue-900` auf den fünf Flächen | hell | 12,6 bis 13,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Leiste und Symbol auf ihrer Fläche (`red-700`, `amber-700`, `blue-700`, `green-700`) | hell | 6,2 bis 6,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Leiste und Symbol von „Wichtig“ `blue-800` auf `neutral-50` | hell | 9,9&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Text `gray-light` auf den fünf Flächen | dunkel | 10,7 bis 11,3&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links `blue-300` auf den fünf Flächen | dunkel | 7,4 bis 7,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Links unter dem Mauszeiger `neutral-0` auf den fünf Flächen | dunkel | 13,7 bis 14,5&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Leiste und Symbol auf ihrer Fläche (`red-300`, `amber-300`, `blue-300`, `green-300`) | dunkel | 7,4 bis 9,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Leiste und Symbol von „Wichtig“ `yellow` auf `neutral-tinted-yellow` | dunkel | 11,0&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Diese Werte prüfen die automatischen Tests bei jeder Änderung, für alle fünf Flächen, auch für Links, Buttons und Fokusrahmen in der Notice.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.11 Nicht-Text-Kontrast, 2.2.1 Zeiteinteilung anpassbar, 2.2.4 Unterbrechungen, 2.3.3 Animation durch Interaktionen, 2.4.3 Fokus-Reihenfolge, 2.4.11 Fokus nicht verdeckt (Minimum), 3.2.2 Bei Eingabe, 3.2.5 Änderung auf Anfrage, 3.3.1 Fehlererkennung, 3.3.3 Fehlerempfehlung, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Der Titel sagt, was passiert ist, in einem Satz: „Der Antrag wurde nicht gesendet.“
- Der Text sagt, was die Person jetzt tun kann: „Versuch es in ein paar Minuten noch einmal.“ Wenn es nichts zu tun gibt, sag auch das.
- Fehler sind Sache des Systems, nicht der Person (Prinzip 8). Also nicht „Du hast eine ungültige Eingabe gemacht“, sondern „Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.“
- Ruhig bleiben: kein „Ups!“, keine Witze, keine Ausrufezeichen. Wer gerade einen Fehler erlebt, will eine Lösung, keine Unterhaltung.
- Kurz bleiben: Titel und ein bis zwei Sätze. Was länger ist, gehört auf eine eigene Seite, auf die die Notice verlinkt.
- Nimm die festen Wörter für die Art. Bei Erfolg darf das Wort genauer sein, etwa „Gespeichert“ oder „Gesendet“.
- Ein Fehlercode steht am Ende in Klammern, damit man ihn bei Rückfragen nennen kann: „(Fehlercode 503)“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Fehler“ mit Symbol und Titel „Der Antrag wurde nicht gesendet.“ | Nur ein roter Rahmen um das Formular |
| Eine Notice, die drei Fehler zusammenfasst | Drei Notices übereinander |
| Die Notice bleibt stehen, bis der Fehler behoben ist oder jemand es noch einmal versucht | Die Notice verschwindet nach fünf Sekunden |
| Nach einer Aktion scrollt die Seite zur Notice | Die Notice erscheint unterhalb des Fensters, und niemand sieht sie |
| Ein leerer Bereich mit `aria-live="polite"` steht im HTML, das Skript füllt ihn | Das Skript fügt den Bereich samt Notice ein |
| `aria-live="assertive"` nur für dringende Fehler | `aria-live="assertive"` für jede Erfolgsmeldung |
| „Wichtig“ für eine verlegte Mitgliederversammlung | „Wichtig“ für einen Spendenaufruf |
| „Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.“ | „Ungültige Eingabe!“ |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.notice` | Die Notice. Immer zusammen mit genau einer Art. |
| `.notice-error`, `.notice-warning`, `.notice-info`, `.notice-success`, `.notice-important` | Die Art: Fläche, Leiste, Symbol und Farbrollen für den Inhalt |
| `.notice-label` | Das Wort der Art mit dem Symbol davor. In einer Überschrift steht es als `<span>` in ihr. |
| `.notice-title` | Der Titel, auch auf `<h2>` bis `<h4>`; er behält die Größe der Notice. Als Überschrift enthält er das Wort der Art. |
| `.actions` | Reihe aus Buttons oder Links unter dem Text |
| `aria-live="polite"`, `aria-live="assertive"` | Nur auf dem Bereich, in den ein Skript Notices schreibt |

```html
<!-- Steht beim Laden auf der Seite -->
<div class="notice notice-important">
  <h2 class="notice-title">
    <span class="notice-label">Wichtig<span
      class="visually-hidden">:</span></span>
    Die Mitgliederversammlung ist verlegt.
  </h2>
  <p>
    Sie findet am 18.&nbsp;März um 18&nbsp;Uhr statt.
    Die neue Einladung mit der Tagesordnung bekommst
    du spätestens zwei Wochen vorher.
  </p>
</div>

<!-- Erscheint nach einer Aktion:
     Der Bereich steht leer im HTML … -->
<div aria-live="polite" id="meldungen"></div>

<!-- … und das Skript schreibt die Notice hinein. -->
<div aria-live="polite" id="meldungen">
  <div class="notice notice-success">
    <p class="notice-label">Erledigt</p>
    <p class="notice-title">Dein Antrag ist angekommen.</p>
    <p>Der Vorstand entscheidet darüber.</p>
  </div>
</div>

<!-- Dringender Fehler, mit Aktion -->
<div aria-live="assertive" id="fehler">
  <div class="notice notice-error">
    <p class="notice-label">Fehler</p>
    <p class="notice-title">
      Der Antrag wurde nicht gesendet.
    </p>
    <p>
      Die Verbindung ist abgebrochen.
      Deine Eingaben bleiben erhalten.
    </p>
    <div class="actions">
      <button type="button" class="button-secondary">
        Noch einmal senden
      </button>
    </div>
  </div>
</div>
```

Das `aria-live` steht auf dem äußeren Bereich, nicht auf der Notice. So bleibt der Bereich bestehen, auch wenn die Notice wechselt oder verschwindet. Eine Error Summary hat dagegen innen einen Bereich mit `role="alert"`, denn außen liegt der Fokus (siehe [Name, Rolle und Fokus der Error Summary](/komponenten/error-summary#name-rolle-und-fokus)).

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfNotice`

```vue-html
<DbfNotice
  v-model:open="sendFailed"
  type="error"
  live="assertive"
  :title="attempts > 1
    ? 'Der Antrag wurde wieder nicht gesendet '
      + `(Versuch ${attempts}).`
    : 'Der Antrag wurde nicht gesendet.'">
  Die Verbindung ist abgebrochen.
  Deine Eingaben bleiben erhalten.
  <template #actions>
    <DbfButton
      variant="secondary"
      :loading="isSending"
      @click="send">
      Noch einmal senden
    </DbfButton>
  </template>
</DbfNotice>
```

```ts
const {
  type,
  title,
  label,
  headingLevel,
  live = 'off',
  unprompted = false,
  takesFocus = false,
} = defineProps<{
  type:
    'error' | 'warning' | 'info' | 'success' | 'important'
  title?: string
  label?: string
  headingLevel?: 2 | 3 | 4
  live?: 'off' | 'polite' | 'assertive'
  unprompted?: boolean
  takesFocus?: boolean
}>()

const open = defineModel<boolean>('open', { default: true })

defineSlots<{
  default(): any
  actions?(): any
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `type` | Prop | `'error' \| 'warning' \| 'info' \| 'success' \| 'important'` | – | Pflicht. Die Art; `error` ergibt `.notice-error` und so weiter |
| `title` | Prop | `string` | – | Der Titel |
| `label` | Prop | `string` | Wort der Art | Ein genaueres Wort, etwa „Gespeichert“ statt „Erledigt“. Es muss die Art eindeutig nennen. |
| `headingLevel` | Prop | `2 \| 3 \| 4` | – | Macht den Titel zur Überschrift `<h2>` bis `<h4>`, wenn die Notice für sich steht. Das Wort der Art steht dann in der Überschrift. |
| `live` | Prop | `'off' \| 'polite' \| 'assertive'` | `'off'` | Ein Bereich um die Notice, aus dem Screenreader sie vorlesen: `polite` ergibt `aria-live="polite"`, `assertive` ergibt `aria-live="assertive"` |
| `unprompted` | Prop | `boolean` | `false` | Für eine Notice, die von selbst erscheint, etwa weil die Verbindung abbricht. Die Seite scrollt dann nicht. |
| `takesFocus` | Prop | `boolean` | `false` | Für eine Notice an der Stelle eines gelöschten Eintrags. Ihr Titel bekommt den Fokus, sobald sie erscheint, außer jemand hat ihn schon woandershin bewegt. Dazu gehört `headingLevel`. |
| `open` | Model | `boolean` | `true` | Ob die Notice zu sehen ist. Mit `live` bleibt der Bereich auch bei `false` im DOM; nur die Notice darin erscheint und verschwindet. |
| `default` | Slot | – | – | Der Text |
| `actions` | Slot | – | – | Buttons oder Links unter dem Text |

Steuere eine Notice mit `live` über `v-model:open`, nicht mit `v-if` an der Komponente. Mit `v-if` würde der Bereich zusammen mit der Notice eingefügt, und manche Screenreader würden sie nicht vorlesen.

Öffnet sich die Notice nach einer Aktion, scrollt die Komponente nach den Regeln im Abschnitt [Zur Notice scrollen](#zur-notice-scrollen). Das Skript aus diesem Abschnitt brauchst du dann nicht. Ist die Notice schon beim Laden zu sehen, scrollt die Komponente nicht.

Bei einem [neuen Versuch](#der-nächste-versuch) schließt du die Notice und öffnest sie erst wieder, wenn auch dieser Versuch nicht geklappt hat. Dazwischen muss Vue das DOM einmal aktualisieren, sonst ändert sich auf der Seite nichts. Steht das Ergebnis sofort fest, etwa nach einer Prüfung im Browser, wartest du vor dem Öffnen mit `await nextTick()`. Steht der Button für den neuen Versuch in der Notice, lässt du die Notice offen.

Schließt du die Notice, nachdem jemand einen Button in ihr gedrückt hat, setzt die Komponente den Fokus zurück. Er geht zu dem Button oder Feld, das jemand zuletzt vor der Notice benutzt hat. Beim Entwickeln warnt die Komponente, wenn sich eine Notice ohne `live` und ohne `takesFocus` öffnet. Screenreader würden die Notice dann nicht vorlesen.

Löscht jemand einen Eintrag aus einer Liste, setzt deine App die Notice mit `takesFocus` an seine Stelle:

```vue-html
<li v-for="file in files" :key="file.id">
  <DbfNotice
    v-if="file.isDeleted"
    type="success"
    :heading-level="3"
    takes-focus
    :title="`Die Datei „${file.name}“ ist gelöscht.`">
    Sie liegt noch 30&nbsp;Tage im Papierkorb.
    <template #actions>
      <DbfButton variant="secondary" @click="restore(file)">
        Rückgängig machen
      </DbfButton>
    </template>
  </DbfNotice>
  <template v-else>…</template>
</li>
```

Hier darfst du `v-if` verwenden. Die Komponente sorgt selbst dafür, dass Screenreader den Titel vorlesen, auch wenn der Fokus schon woanders steht. Alles andere aus dem Abschnitt [Rückgängig machen](#rückgängig-machen) übernimmt die Komponente. Nur nach „Rückgängig machen“ setzt deine App den Fokus auf den Titel des Eintrags.

Einen Timer, der die Notice schließt, gibt es bewusst nicht.

## Schnittstelle: Jetpack Compose

```kotlin
enum class DbfNoticeType {
    Error,
    Warning,
    Info,
    Success,
    Important,
}

@Composable
fun DbfNotice(
    type: DbfNoticeType,
    modifier: Modifier = Modifier,
    title: String? = null,
    label: String = dbfNoticeLabel(type),
    liveRegion: LiveRegionMode? = null,
    unprompted: Boolean = false,
    actions: (@Composable () -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
)
```

```kotlin
DbfNotice(
    type = DbfNoticeType.Error,
    title = "Der Antrag wurde nicht gesendet.",
    liveRegion = LiveRegionMode.Assertive,
    actions = {
        DbfButton(
            onClick = { viewModel.send() },
            variant = DbfButtonVariant.Secondary,
        ) {
            Text("Noch einmal senden")
        }
    },
) {
    Text("Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.")
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/notice_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/notice_light.png" alt="Notice „Der Antrag wurde nicht gesendet.“ mit einem Button" width="360" height="284"></picture></div><figcaption class="example-caption">Die Notice aus dem Beispiel in einer Android-App. Im dunklen Modus fehlt ihrer Fläche hier noch der Hauch von Rot.</figcaption></figure>

- Material&nbsp;3 hat keine Komponente für Meldungen. `DbfNotice` baut auf `Surface` auf, mit den Farben aus den Tokens, etwa `DbfTokens.LightRoles.errorSurface` und `DbfTokens.DarkRoles.errorSurface`.
- Die Leiste ist 4&#8239;dp breit (`DbfTokens.Sizes.borderAccent`) und steht am Anfang. `Start` folgt der Leserichtung.
- Mit mehr Kontrast (`DbfTheme.hasMoreContrast`) bekommt die Notice rundherum einen 1&#8239;dp breiten Rahmen in der Farbe ihrer Leiste (`DbfTokens.Sizes.borderHairline`).
- `liveRegion` lässt TalkBack Änderungen vorlesen: `Polite` für die meisten Notices, `Assertive` nur für dringende Fehler.
- Mit `liveRegion` kommt eine Notice nach einer Aktion auch von selbst ins Bild. Es gelten dieselben Regeln wie im Abschnitt [Zur Notice scrollen](#zur-notice-scrollen). Die Komponente merkt sich, was jemand zuletzt benutzt hat: einen Button, eine Checkbox, einen Radio Button, einen Switch oder ein Dropdown mit einer [Einstellung](/komponenten/dropdown#einstellung). Sie scrollt zuerst dorthin und dann zur Notice.
- Compose verschiebt die Seite dabei mit einer kurzen Bewegung, wie bei einem Element, das den Fokus bekommt. Hat jemand auf dem Gerät Animationen entfernt, steht die Seite sofort an ihrer neuen Stelle.
- Für eine Notice, die von selbst erscheint, setzt du `unprompted = true`. Dann bleibt die Seite stehen.
- Buttons, die nicht aus unserer Bibliothek stammen, kennt die Komponente nicht. Ein Beispiel ist ein Button in der `TopAppBar` von Material&nbsp;3. Löst jemand damit etwas aus, holt deine App die Notice selbst ins Bild, mit `BringIntoViewRequester`.
- Für den [nächsten Versuch](#der-nächste-versuch) gelten dieselben Regeln wie im Web. Ändert sich der Titel einer offenen Notice, scrollt die Komponente wieder zu ihr. Den Fokus setzt deine App zurück, mit einem `FocusRequester`.
- Auch in Apps steht die Notice nach dem Löschen an der Stelle des Eintrags. Den Fokus setzt deine App auf den Titel der Notice, mit einem `FocusRequester`. Steht er schon woanders, bekommt die Notice stattdessen eine `liveRegion`. Mit TalkBack haben wir beides noch nicht geprüft.
- Wort der Art und Titel bilden zusammen die Überschrift: ein Element um beide mit `Modifier.semantics(mergeDescendants = true) { heading() }`. Das Symbol hat `contentDescription = null`, denn das Wort der Art steht im Text.
- Das Symbol ist 1,5&#8209;mal so groß wie die Schrift der Art (`DbfTokens.Icon.scaleStatus`), also in `sp`, damit es mit der Schrift wächst. Es kommt als `ImageVector` aus denselben SVG-Dateien wie im Web.
- Die Schrift ist in `sp` gesetzt und wächst bis 200&#8239;%. Die Notice hat keine feste Höhe.

## Schnittstelle: SwiftUI

```swift
DbfNotice(
    .error,
    title: "Der Antrag wurde nicht gesendet."
) {
    Text("Die Verbindung ist abgebrochen. Deine Eingaben bleiben erhalten.")
} actions: {
    DbfButton("Noch einmal senden", variant: .secondary) {
        model.send()
    }
}
```

```swift
public enum DbfNoticeType {
    case error, warning, info, success, important
}

public struct DbfNotice<
    Content: View,
    Actions: View
>: View {
    public init(
        _ type: DbfNoticeType,
        title: LocalizedStringKey? = nil,
        label: LocalizedStringKey? = nil,
        @ViewBuilder content: () -> Content,
        @ViewBuilder actions: () -> Actions = {
            EmptyView()
        }
    )
}
```

- Die Fläche ist immer deckend, nie Liquid Glass.
- Die Leiste liegt mit `.overlay(alignment: .leading)` am Anfang. `Leading` folgt der Leserichtung.
- Mit „Kontrast erhöhen“ (`colorSchemeContrast == .increased`) bekommt die Notice rundherum einen 1&#8239;pt breiten Rahmen in der Farbe ihrer Leiste (`DbfTokens.Sizes.borderHairline`).
- Wort der Art und Titel bilden zusammen die Überschrift: `.accessibilityElement(children: .combine)` und `.accessibilityAddTraits(.isHeader)` um beide. Das Symbol bekommt `.accessibilityHidden(true)`.
- Erscheint eine Notice nach einer Aktion, liest VoiceOver sie über `AccessibilityNotification.Announcement` vor, mit dem Wort der Art am Anfang: „Fehler: Der Antrag wurde nicht gesendet.“ Dringende Fehler bekommen dabei die hohe Priorität (`accessibilitySpeechAnnouncementPriority = .high`).
- Erscheint eine Notice nach einer Aktion, scrollt die App wie im Web zuerst zum Button oder Feld und dann zur Notice, mit `ScrollViewReader`. Es gelten dieselben Regeln wie in den Abschnitten [Zur Notice scrollen](#zur-notice-scrollen) und [Der nächste Versuch](#der-nächste-versuch).
- Auch in Apps steht die Notice nach dem Löschen an der Stelle des Eintrags. Den Fokus von VoiceOver setzt deine App auf den Titel der Notice, mit `@AccessibilityFocusState`. Steht er schon woanders, liest VoiceOver den Titel als Ansage vor. Mit VoiceOver haben wir beides noch nicht geprüft.
- Schrift und Symbol wachsen mit <span lang="en">Dynamic Type</span>, das Symbol über `@ScaledMetric(relativeTo: .body)`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-error`, `-warning`, `-info`, `-success`, `-important` | Leiste und Symbol |
| `--dbf-color-role-error-surface`, `-warning-surface`, `-info-surface`, `-success-surface`, `-important-surface` | Fläche |
| `--dbf-color-role-text` | Art, Titel und Text |
| `--dbf-color-role-calm-link`, `--dbf-color-role-calm-link-hover` | Links auf den Flächen aller fünf Arten, auch unter dem Mauszeiger |
| `--dbf-border-accent` | Leiste, 4&#8239;px |
| `--dbf-border-hairline` | Rahmen bei mehr Kontrast und in den Kontrastmodi |
| `--dbf-text-size-small`, `--dbf-text-tracking-caps` | Wort der Art |
| `--dbf-icon-scale-status`, `icon-status-error` bis `icon-status-important` | Größe und Form des Symbols, 1,5&#8209;mal so groß wie das Wort der Art |
| `--dbf-text-measure-reading` | Lesebreite des Textes |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens) und bei den [Statusfarben](/marke/farben#statusfarben).

## Verwandte Komponenten

- [Button](/komponenten/button) – für Aktionen in einer Notice
- [Symbole](/marke/symbole) – die fünf Symbole der Arten
- [Text Field](/komponenten/text-field){lang=en} – zeigt Fehler direkt am Feld
- [Error Summary](/komponenten/error-summary){lang=en} – fasst die Fehler eines Formulars zusammen
- [Dialog](/komponenten/dialog) – fragt, bevor etwas passiert, das sich nicht rückgängig machen lässt
- [Bausteine für Seiten](/digital/bausteine) – das Zitat, dessen Leiste die Notice aufgreift, und das betonte Band für Aufrufe
- [Data Table](/komponenten/data-table){lang=en} – mit einer Notice an der Stelle gelöschter Zeilen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 4.1.3 [Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 1.4.1 [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.2.1 [Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.3.3 [Error Suggestion](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html){lang=en}.
- W3C (2023): [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/), `aria-live` und die Rollen `alert` und `status`.
- Roselli (2026): [Live Region Support](https://adrianroselli.com/2026/01/live-region-support.html){lang=en} – sieben Paare aus Screenreader und Browser im Test. Einen Fehler in `role="alert"` las eines davon nicht vor: Orca mit Firefox.
- Mozilla (2026): [ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions){lang=en}.
- GOV.UK Design System (2026): [Notification banner](https://design-system.service.gov.uk/components/notification-banner/){lang=en} und [Error summary](https://design-system.service.gov.uk/components/error-summary/){lang=en}.
- Flaherty (2024): [Indicators, Validations, and Notifications: Pick the Correct Communication Option](https://www.nngroup.com/articles/indicators-validations-notifications/){lang=en}. <span lang="en">Nielsen Norman Group</span> – ein Beispiel aus einem Test: Eine Fehlermeldung war nach fünf Sekunden wieder weg.
- GitHub (2026): [Accessible notifications and messages](https://primer.style/accessibility/patterns/accessible-notifications-and-messages/){lang=en}. <span lang="en">Primer</span> – was gegen Toasts spricht und was man stattdessen nimmt.
- Google (2026): [Semantics in Compose](https://developer.android.com/develop/ui/compose/accessibility/semantics){lang=en}.
- Apple (2026): [`AccessibilityNotification.Announcement`](https://developer.apple.com/documentation/accessibility/accessibilitynotification/announcement).
