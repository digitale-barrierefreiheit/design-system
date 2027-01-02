---
title: Password Field
description: Ein Password Field ist ein Eingabefeld für ein Passwort, mit einem Auge, das die Zeichen zeigt, und mit Regeln, die sich beim Schreiben abhaken. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

<script setup>
import { usePageScripts } from '../.vitepress/theme/run-page-scripts'

usePageScripts(() => import('page-scripts:tooltip,password-field'))
</script>

# <span lang="en">Password Field</span>

<p class="lead">Ein Password Field ist ein Eingabefeld für ein Passwort. Die Zeichen sind verborgen, bis jemand auf das Auge im Feld klickt. Wer ein neues Passwort wählt, sieht beim Schreiben, was noch fehlt.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="passwort-neu">Neues Passwort</label><p class="field-hint" id="passwort-neu-hint">Dein Passwort braucht:</p><ul class="field-rules" role="list"><li data-rule="length" data-least="15"><span id="passwort-neu-laenge">mindestens 15&nbsp;Zeichen<span class="visually-hidden">,</span></span> <span class="visually-hidden"></span></li></ul><div class="field-password"><input class="field-input" id="passwort-neu" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="passwort-neu-hint passwort-neu-laenge"><button class="button-quiet field-password-button" type="button"><span class="icon icon-show" aria-hidden="true"></span><span class="visually-hidden">Neues Passwort anzeigen</span></button></div><div class="field-suggestion"><button class="button-secondary" type="button">Passwort vorschlagen</button><button class="button-quiet" type="button" hidden>Rückgängig machen</button><p></p></div><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Ein Password Field für ein neues Passwort.<span class="example-on-screen"> Probier es aus: Nichts wird gesendet. Nimm trotzdem kein echtes Passwort.</span></figcaption></figure>

## Wann verwenden

Nimm ein Password Field überall dort, wo jemand ein Passwort eingibt: beim Anmelden und beim Wählen oder Ändern eines Passworts.

## Wann nicht verwenden

- Wenn es ohne Passwort geht, zum Beispiel mit einem Passkey. Dafür reicht, womit man auch das Gerät entsperrt: Fingerabdruck, Gesicht oder PIN. Ein Passwort muss man dagegen sicher aufbewahren.
- Für einen Code aus Ziffern nimmst du ein [Code Field](/komponenten/code-field). Seine Ziffern sind zu sehen, damit man sie mit einem Brief oder einer Nachricht vergleichen kann.
- Für jede andere Angabe, die in eine Zeile passt, nimmst du ein [Text Field](/komponenten/text-field). Hinter Punkten findet niemand seine Tippfehler.
- In Apps für Android und iOS gibt es noch kein Password Field. Unsere App braucht kein Konto.

## Anatomie

<figure class="example"><div class="example-stage" inert><div class="field" data-has-script><label class="field-label" for="passwort-anatomie">Neues Passwort</label><p class="field-hint" id="passwort-anatomie-hint">Für dein Passwort gilt:</p><ul class="field-rules" role="list"><li data-rule="length" data-least="8" data-met><span id="passwort-anatomie-laenge">mindestens 8&nbsp;Zeichen<span class="visually-hidden">,</span></span> <span class="visually-hidden">erfüllt</span></li><li data-rule="kinds" data-least="3"><span id="passwort-anatomie-arten">drei dieser vier Arten von Zeichen: große Buchstaben, kleine Buchstaben, Ziffern, andere wie Ausrufe<span class="word-joint"></span>zeichen oder Leerzeichen<span class="visually-hidden">,</span></span> <span class="visually-hidden">noch nicht erfüllt</span></li><li data-rule="letters"><span id="passwort-anatomie-buchstaben">bei Buchstaben nur A bis Z, kein ä, ö, ü oder ß<span class="visually-hidden">,</span></span> <span class="visually-hidden">noch nicht erfüllt</span></li></ul><div class="field-password"><input class="field-input" id="passwort-anatomie" type="text" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="passwort-anatomie-hint passwort-anatomie-laenge passwort-anatomie-arten passwort-anatomie-buchstaben" value="grüner tee"><span class="button-quiet field-password-button"><span class="icon icon-hide" aria-hidden="true"></span><span class="visually-hidden">Neues Passwort verbergen</span></span></div><p class="field-problem">Bei Buchstaben gehen nur A bis Z. Schreib ä, ö, ü und ß als ae, oe, ue und ss.</p><div class="field-suggestion"><button class="button-secondary" type="button">Passwort vorschlagen</button><p></p></div></div></div><figcaption class="example-caption">Ein neues Passwort, während jemand es schreibt: mit Beschriftung, Regeln, Eingabefeld, Auge, Satz zu den Zeichen und Vorschlag.</figcaption></figure>

1. Beschriftung (<span lang="en">label</span>), Fehlermeldung (<span lang="en">error</span>) und Leiste (<span lang="en">bar</span>): wie in der [Anatomie des Text Fields](/komponenten/text-field#anatomie)
2. Regeln (<span lang="en">rules</span>), nur bei einem neuen Passwort: was dein System verlangt. Vor jeder Regel steht ein Punkt. Ist sie erfüllt, steht dort ein Haken im Kreis, das Symbol „Erledigt“.
3. Eingabefeld (<span lang="en">input</span>): zeigt für jedes Zeichen nur einen Punkt, bis jemand auf das Auge klickt.
4. Auge (<span lang="en">button</span>): ein Button ohne Wort. Ein Klick auf das offene Auge zeigt das Passwort, einer auf das durchgestrichene verbirgt es wieder. Der Name des Buttons ist versteckt. Mit der Maus und mit der Tastatur zeigt ihn ein [Tooltip](/komponenten/tooltip).
5. Satz zu den Zeichen (<span lang="en">problem</span>), nur wenn dein System nicht jedes Zeichen annimmt: sagt, welche gehen und was man statt der anderen schreibt.
6. Vorschlag (<span lang="en">suggestion</span>), wenn du einen anbietest: ein Button und darunter ein Satz, der das vorgeschlagene Passwort nennt. Hat ein Vorschlag ein anderes Passwort ersetzt, steht unter dem Button auch „Rückgängig machen“.

Die Regeln stehen über dem Eingabefeld. So liest man sie, bevor man schreibt, und die Tastatur eines Smartphones verdeckt sie nicht. Der Satz zu den Zeichen steht unter dem Eingabefeld, denn darüber würde er es verschieben, während jemand schreibt.

## Varianten

### Anmelden

Beim Anmelden gibt es das Passwort schon. Die Beschriftung heißt dann nur „Passwort“, und das Feld zeigt weder Regeln noch einen Vorschlag. Darüber steht das Feld für den Namen des Kontos, oft ist das die E-Mail-Adresse. Unter dem Button „Anmelden“ führt ein Link alle weiter, die ihr Passwort nicht mehr wissen: „Passwort vergessen?“

<figure class="example"><div class="example-stage" inert><div class="form"><div class="field"><label class="field-label" for="passwort-anmelden-email">E-Mail-Adresse</label><input class="field-input" id="passwort-anmelden-email" inputmode="email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" value="kim@example.org"></div><div class="field" data-has-script><label class="field-label" for="passwort-anmelden">Passwort</label><div class="field-password"><input class="field-input" id="passwort-anmelden" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" value="Regen Tasse Wolke"><span class="button-quiet field-password-button"><span class="icon icon-show" aria-hidden="true"></span><span class="visually-hidden">Passwort anzeigen</span></span></div></div><div class="actions"><button class="button" type="button">Anmelden</button></div></div><div class="form-help"><ul class="link-list" role="list"><li><a href="/layouts/app-im-browser#anmelden">Passwort vergessen?</a></li></ul></div></div><figcaption class="example-caption">Zwei Felder zum Anmelden. Das Passwort ist verborgen, bis jemand auf das Auge klickt.</figcaption></figure>

### Mehrere Regeln

Manche Systeme verlangen eine Mischung aus Zeichen oder nehmen keine Umlaute an. Kannst du das nicht ändern, stehen auch diese Regeln über dem Feld, bevor jemand schreibt. Sagt eine Regel, was nicht geht, heißt der Hilfetext davor „Für dein Passwort gilt:“.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="passwort-mischung">Neues Passwort</label><p class="field-hint" id="passwort-mischung-hint">Für dein Passwort gilt:</p><ul class="field-rules" role="list"><li data-rule="length" data-least="8"><span id="passwort-mischung-laenge">mindestens 8&nbsp;Zeichen<span class="visually-hidden">,</span></span> <span class="visually-hidden"></span></li><li data-rule="kinds" data-least="3"><span id="passwort-mischung-arten">drei dieser vier Arten von Zeichen: große Buchstaben, kleine Buchstaben, Ziffern, andere wie Ausrufe<span class="word-joint"></span>zeichen oder Leerzeichen<span class="visually-hidden">,</span></span> <span class="visually-hidden"></span></li><li data-rule="letters"><span id="passwort-mischung-buchstaben">bei Buchstaben nur A bis Z, kein ä, ö, ü oder ß<span class="visually-hidden">,</span></span> <span class="visually-hidden"></span></li></ul><div class="field-password"><input class="field-input" id="passwort-mischung" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="passwort-mischung-hint passwort-mischung-laenge passwort-mischung-arten passwort-mischung-buchstaben"><button class="button-quiet field-password-button" type="button"><span class="icon icon-show" aria-hidden="true"></span><span class="visually-hidden">Neues Passwort anzeigen</span></button></div><p class="field-problem"></p><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Ein Feld für ein System, das drei Arten von Zeichen verlangt und keine Umlaute annimmt.<span class="example-on-screen"> Schreib zum Beispiel ein ä.</span></figcaption></figure>

### Mit oder ohne Vorschlag

Du entscheidest, ob dein Formular ein neues Passwort vorschlägt:

| Variante | Passt | Dagegen spricht |
| --- | --- | --- |
| Mit Vorschlag | wenn viele das Passwort nur selten brauchen oder keinen Passwort-Manager haben | Ein Button und ein Satz mehr. Viele Browser schlagen auch selbst ein Passwort vor. |
| Ohne Vorschlag | wenn fast alle einen Passwort-Manager haben, etwa bei einem internen Werkzeug | Wem kein Passwort einfällt, der steht ohne Hilfe da. |

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe des Eingabefelds | mindestens 48&#8239;px, wie beim Text Field |
| Breite des ganzen Felds | höchstens 432&#8239;px |
| Auge | 44&#8239;×&#8239;44&#8239;px, sein Symbol 24&#8239;px |
| Tönung und Fokusrahmen des Auges | ein Kreis von 40&#8239;px |
| Abstand zwischen zwei Regeln | 4&#8239;px |
| Abstand zwischen Regeln und Eingabefeld | 8&#8239;px |
| Abstand zwischen Eingabefeld und dem Satz zu den Zeichen | 8&#8239;px |
| Abstand vor dem Button „Passwort vorschlagen“ | 12&#8239;px |
| Abstand zwischen diesem Button, „Rückgängig machen“ und dem Satz darunter | 8&#8239;px |
| Alle anderen Abstände | siehe [Größen und Abstände des Text Fields](/komponenten/text-field#größen-und-abstände) |

Das Feld ist höchstens so breit wie ein großes Smartphone. So steht das Auge nah bei den Zeichen. In einem breiteren Feld würde man es leicht übersehen, wenn man den Bildschirm stark vergrößert. Ein Formular mit einem Passwort wird als Ganzes so schmal, damit alle Felder und Meldungen an derselben Kante enden.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Verborgen | Für jedes Zeichen steht ein Punkt im Feld. Das Auge ist offen. |
| Sichtbar | Die Zeichen stehen im Feld. I, l und 1 sehen verschieden aus, O und 0 auch. Das Auge ist durchgestrichen. |
| Regel erfüllt | Aus dem Punkt vor der Regel wird ein grüner Kreis mit einem Haken. |
| Ein Zeichen geht nicht | Die Regel dazu hat keinen Haken. Unter dem Feld steht in Semibold, was man stattdessen schreibt. |
| Fehler | siehe [Zustände des Text Fields](/komponenten/text-field#zustände) |
| Zeiger über dem Auge | Das Symbol wird dunkler, im dunklen Modus heller. Dahinter erscheint eine leichte Tönung. |
| Fokus auf dem Auge | Der Fokusrahmen liegt im Feld, direkt um das Auge. |

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Verborgen</p><div class="field" data-has-script><label class="field-label" for="passwort-verborgen">Passwort</label><div class="field-password"><input class="field-input" id="passwort-verborgen" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" value="Regen Tasse Wolke"><span class="button-quiet field-password-button"><span class="icon icon-show" aria-hidden="true"></span><span class="visually-hidden">Passwort anzeigen</span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Sichtbar</p><div class="field" data-has-script><label class="field-label" for="passwort-sichtbar">Passwort</label><div class="field-password"><input class="field-input" id="passwort-sichtbar" type="text" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" value="Regen Tasse Wolke"><span class="button-quiet field-password-button"><span class="icon icon-hide" aria-hidden="true"></span><span class="visually-hidden">Passwort verbergen</span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Zeiger über dem Auge</p><div class="field" data-has-script><label class="field-label" for="passwort-zeiger">Passwort</label><div class="field-password"><input class="field-input" id="passwort-zeiger" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" value="Regen Tasse Wolke"><span class="button-quiet field-password-button demo-pointer"><span class="icon icon-show" aria-hidden="true"></span><span class="visually-hidden">Passwort anzeigen</span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Fokus auf dem Auge</p><div class="field" data-has-script><label class="field-label" for="passwort-fokus">Passwort</label><div class="field-password"><input class="field-input" id="passwort-fokus" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" value="Regen Tasse Wolke"><span class="button-quiet field-password-button demo-focus"><span class="icon icon-show" aria-hidden="true"></span><span class="visually-hidden">Passwort anzeigen</span></span></div></div></div></div></div><figcaption class="example-caption">Vier Zustände des Felds. Nur bei „Sichtbar“ ist das Auge durchgestrichen.</figcaption></figure>

„Schreibgeschützt“ und „nicht verfügbar“ gibt es bei diesem Feld nicht. Brauchst du gerade kein Passwort, lässt du das ganze Feld weg.

### Fehler

<figure class="example"><div class="example-stage" inert><div class="field" data-has-script><label class="field-label" for="passwort-fehler">Neues Passwort</label><p class="field-hint" id="passwort-fehler-hint">Dein Passwort braucht:</p><ul class="field-rules" role="list"><li data-rule="length" data-least="15"><span id="passwort-fehler-laenge">mindestens 15&nbsp;Zeichen<span class="visually-hidden">,</span></span> <span class="visually-hidden"></span></li></ul><p class="field-error" id="passwort-fehler-error">Fehler: Zu viele Menschen verwenden dieses Passwort. Denk dir ein anderes aus.</p><div class="field-password"><input class="field-input" id="passwort-fehler" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="true" aria-describedby="passwort-fehler-hint passwort-fehler-laenge passwort-fehler-error"><span class="button-quiet field-password-button"><span class="icon icon-show" aria-hidden="true"></span><span class="visually-hidden">Neues Passwort anzeigen</span></span></div><div class="field-suggestion"><button class="button-secondary" type="button">Passwort vorschlagen</button><p></p></div></div></div><figcaption class="example-caption">Nach einer Prüfung auf dem Server: Die Fehlermeldung nennt den Grund, und das Feld ist leer.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Hier gilt dasselbe wie für das [Text Field im dunklen Modus und in den Kontrastmodi](/komponenten/text-field#dunkler-modus-kontrastmodi-und-druck). Auf Papier fehlen das Auge und die Buttons unter dem Feld. Nur die Beispiele in diesem Handbuch zeigen sie auch gedruckt. Ist das Passwort beim Drucken zu sehen, steht es auch auf dem Papier. So kann man einen Vorschlag ausdrucken und aufbewahren.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus ins Feld, dann auf das Auge, dann auf „Passwort vorschlagen“ und auf „Rückgängig machen“, sobald der Button da ist |
| Eingabetaste im Feld | Schickt das Formular ab (Verhalten des Browsers) |
| Leertaste oder Eingabetaste auf dem Auge | Zeigt oder verbirgt das Passwort |
| Leertaste oder Eingabetaste auf „Passwort vorschlagen“ | Schreibt einen Vorschlag ins Feld und zeigt ihn |
| Leertaste oder Eingabetaste auf „Rückgängig machen“ | Schreibt wieder ins Feld, was vor dem Vorschlag dort stand |

### Zeigen und verbergen

- Am Anfang ist das Passwort verborgen, denn oft kann jemand mitlesen. Von 202&nbsp;Befragten wollten es 82&#8239;% so: erst verborgen, aber mit der Möglichkeit, es zu zeigen (Hu und andere 2024).
- Wer beim Schreiben auf das Auge klickt, schreibt danach an derselben Stelle weiter.
- Beim Absenden verbirgt das Skript das Passwort wieder. Sonst merkt es sich der Browser vielleicht als gewöhnlichen Text und schlägt es später in anderen Feldern vor (GOV.UK 2026).
- Wer die Seite vor dem Absenden verlässt und zurückkommt, findet das Passwort verborgen. Manche Browser leeren das Feld auch ganz. Nach dem Absenden ist es immer leer. Sonst käme die nächste Person an diesem Gerät mit „Zurück“ und einem Klick auf das Auge an das Passwort.
- Edge zeichnet in jedes Feld für ein Passwort ein eigenes Auge (Microsoft 2026). Das CSS blendet es aus, sobald unser Skript läuft.

### Regeln beim Schreiben

Sobald eine Regel erfüllt ist, bekommt sie ihren Haken. Passt das Passwort nicht mehr zu ihr, verschwindet der Haken wieder. In einer Studie mit 6.435&nbsp;Menschen half ihnen eine solche Rückmeldung, mit weniger Fehlern ein starkes Passwort zu wählen (Shay und andere 2015).

Beim Schreiben wird nichts rot, denn wer noch nicht fertig ist, hat nichts falsch gemacht. Eine Fehlermeldung erscheint erst nach dem Absenden.

### Zeichen, die nicht gehen

Nimmt dein System ein Zeichen nicht an, hilft es nicht, weiterzuschreiben. Deshalb erscheint sofort ein Satz unter dem Feld. Er sagt, welche Buchstaben gehen und was man statt ä, ö, ü und ß schreibt. Welches Zeichen gerade stört, sagt er nicht: Es ist ein Teil des Passworts, und vielleicht liest jemand mit.

Nimm nie ein Zeichen heraus, ohne es zu sagen. Sonst gilt am Ende ein anderes Passwort, als man geschrieben hat.

### Ein Passwort vorschlagen

Ein Klick auf „Passwort vorschlagen“ schreibt fünf zufällige Wörter ins Feld und zeigt sie. Darunter stehen sie noch einmal, denn auf einem Smartphone sind sie oft länger als das Feld. Der Button heißt danach „Anderes vorschlagen“.

<figure class="example"><div class="example-stage" inert><div class="field" data-has-script><label class="field-label" for="passwort-vorschlag">Neues Passwort</label><p class="field-hint" id="passwort-vorschlag-hint">Dein Passwort braucht:</p><ul class="field-rules" role="list"><li data-rule="length" data-least="15" data-met><span id="passwort-vorschlag-laenge">mindestens 15&nbsp;Zeichen<span class="visually-hidden">,</span></span> <span class="visually-hidden">erfüllt</span></li></ul><div class="field-password"><input class="field-input" id="passwort-vorschlag" type="text" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="passwort-vorschlag-hint passwort-vorschlag-laenge" value="Regen Tasse Wolke Feder Kanne"><span class="button-quiet field-password-button"><span class="icon icon-hide" aria-hidden="true"></span><span class="visually-hidden">Neues Passwort verbergen</span></span></div><div class="field-suggestion"><button class="button-secondary" type="button">Anderes vorschlagen</button><button class="button-quiet" type="button">Rückgängig machen</button><p>Speichere dein neues Passwort oder schreib es auf, bevor du weitergehst. So lautet es, mit großen Anfangsbuchstaben und mit Leerzeichen: <strong translate="no">Regen Tasse Wolke Feder Kanne</strong></p></div></div></div><figcaption class="example-caption">Nach dem zweiten Klick auf den Button: Der Vorschlag steht im Feld und noch einmal darunter, und der erste lässt sich zurückholen.</figcaption></figure>

- Wörter kann man sich vorstellen und Wort für Wort abschreiben. Auch Screenreader lesen sie als Wörter vor, zufällige Zeichen dagegen einzeln (Ponticello und andere 2025).
- Das Bundesamt für Sicherheit in der Informationstechnik (BSI) rät zu fünf oder sechs Wörtern, mit Leerzeichen dazwischen (BSI 2026).
- Vergessen werden solche Wörter etwa so oft wie zufällige Zeichen (Shay und andere 2012). Deshalb sagt der Satz, dass man sie speichern oder aufschreiben soll.
- Jedes Wort beginnt groß. So sieht man, wo es anfängt. Der Vorschlag enthält damit drei Arten von Zeichen: große Buchstaben, kleine Buchstaben und Leerzeichen. Der Satz nennt beides auch in Worten, denn große Buchstaben und Leerzeichen hört man nicht.
- Wer den Vorschlag ändert, hat ein eigenes Passwort. Der Satz verschwindet, und der Button heißt wieder „Passwort vorschlagen“.
- Ein Klick auf das Auge verbirgt auch den Satz mit dem Passwort.
- Stand schon ein Passwort im Feld, erscheint „Rückgängig machen“. Ein Klick darauf holt es zurück, ein zweiter bringt den Vorschlag wieder. Wer mehrere Vorschläge ausprobiert hat, geht mit jedem Klick einen Schritt weiter zurück, bis zum eigenen Passwort. So geht nichts verloren.

Die Liste der Wörter bringst du mit. Kostenlos gibt es zum Beispiel eine [Liste mit 7.776 deutschen Wörtern](https://github.com/bjoernalbers/diceware-wordlist-german) ohne Umlaute und ß (Albers 2023). Fünf Wörter daraus ergeben rund 28&nbsp;Trillionen Möglichkeiten. Die Liste in unserem Beispiel hat nur 128&nbsp;Wörter. Für echte Passwörter ist das viel zu wenig.

### Gute Regeln

Verlange vor allem ein langes Passwort. Im Einzelnen gilt:

- Ist das Konto nur durch das Passwort geschützt, verlangst du mindestens 15&nbsp;Zeichen. Fragst du beim Anmelden noch etwas Zweites ab, zum Beispiel einen Code, reichen 8 (NIST 2025).
- Verlange keine Mischung aus großen und kleinen Buchstaben, Ziffern und anderen Zeichen. Den Bundesbehörden der USA ist das sogar verboten (NIST 2025).
- Nimm jedes Zeichen an, auch Leerzeichen und Umlaute. Erlaube auch lange Passwörter, mindestens bis 64&nbsp;Zeichen. Bring Umlaute auf dem Server immer in dieselbe Form (Unicode, NFC). Sonst passt ein Passwort mit ä auf einem anderen Gerät vielleicht nicht.
- Begrenze das Feld nicht mit `maxlength`. Sonst nimmt es ab der Grenze nichts mehr an und sagt nicht, warum.
- Vergleiche ein neues Passwort auf dem Server mit einer Liste verbreiteter Passwörter. Steht es darauf, nennt die Fehlermeldung diesen Grund.
- Verlange nicht, dass man das Passwort regelmäßig ändert. Nötig ist das erst, wenn jemand anders es kennen könnte.
- Zeig keinen Balken für die Stärke. In einem Versuch mit 2.931&nbsp;Menschen waren die Passwörter nur bei strengen Balken deutlich schwerer zu erraten. Gerade diese Balken fanden mehr Menschen lästig (Ur und andere 2012).

### Das Konto über dem Feld

Fragt eine Seite nur nach einem neuen Passwort, steht darüber, für welches Konto es gilt: in einem [schreibgeschützten Text Field](/komponenten/text-field#schreibgeschützt) mit `autocomplete="username"`. So kann ein Passwort-Manager Konto und Passwort zusammen speichern (Chromium 2026).

### Prüfen

- Frag nur einmal nach einem neuen Passwort, ohne ein zweites Feld zum Wiederholen. Wer auf das Auge klickt, kann das Passwort selbst prüfen (GOV.UK 2026).
- Für Fehlermeldungen gilt dasselbe wie beim [Prüfen des Text Fields](/komponenten/text-field#prüfen), mit einer Ausnahme: Ein Passwort schickt der Server nie zurück. Nach einem Fehler ist das Feld also leer. Prüft schon ein Skript im Browser, bleibt das Passwort stehen.
- Stimmt beim Anmelden etwas nicht, lässt die Fehlermeldung offen, was: „Die E-Mail-Adresse oder das Passwort stimmt nicht. Prüfe die E-Mail-Adresse und gib dein Passwort noch einmal ein.“ Sonst könnte man herausfinden, wer bei dir ein Konto hat (OWASP 2026).
- Einfügen ist immer erlaubt, und ein Passwort-Manager darf das Feld ausfüllen. So muss niemand sein Passwort auswendig wissen oder abtippen (Erfolgskriterium 3.3.8).

### Skript für Websites ohne Vue

Das Skript hat zwei Teile. Der erste zeigt und verbirgt das Passwort, hakt die Regeln ab und sagt Screenreadern, was neu ist. Beim Anmelden reicht dieser Teil. Wie viele Zeichen du verlangst, steht nicht im Skript, sondern im HTML.

```js
// Was dein System gar nicht annimmt. Nimmt es alle Zeichen
// an, fehlen im HTML die Regel letters und das Element mit
// der Klasse field-problem.
const passwordProblem = (password) =>
  /(?![a-z])\p{L}/iu.test(password)
    ? 'Bei Buchstaben gehen nur A bis Z. ' +
      'Schreib ä, ö, ü und ß als ae, oe, ue und ss.'
    : ''

// Für jede Art von Regel: Wie viel davon steht schon im
// Passwort? Wie viel es sein muss, steht im HTML als
// data-least. Bei letters fehlt diese Zahl.
const passwordRules = {
  length: (password) => [...password].length,
  kinds: (password) =>
    [/\p{Lu}/u, /\p{Ll}/u, /\d/, /[^\p{L}\d]/u].filter(
      (kind) => kind.test(password),
    ).length,
  letters: (password) =>
    password !== '' && !passwordProblem(password),
}

const PASSWORD_EYES = 'button.field-password-button'
const sentPasswords = new Set()
const saidOfPasswords = new WeakMap()
const passwordPresses = new WeakMap()
let passwordLine
let passwordTimer
let passwordWatch

// Das Eingabefeld zu einem Teil des ganzen Felds
const passwordOf = (part) =>
  part
    .closest('.field')
    ?.querySelector('.field-password > input')

// Alle diese Eingabefelder in einem Teil der Seite
const passwordsIn = (part) =>
  [...part.querySelectorAll(PASSWORD_EYES)].map(passwordOf)

// Sagt Screenreadern, was neu ist: 150 ms nach allem anderen.
function sayOfPassword(field, sentence) {
  clearTimeout(passwordTimer)
  if (passwordLine) passwordLine.textContent = ''
  passwordLine = field
    .closest('.field')
    .querySelector('[role="status"]')
  const say = (words) => (passwordLine.textContent = words)
  passwordTimer = setTimeout(() => {
    say(sentence)
    passwordTimer = setTimeout(say, 5000, '')
  }, 150)
}

// Ein Doppelklick auf einen dieser Buttons zählt einmal.
function isNewPasswordPress(button, { timeStamp }) {
  const last = passwordPresses.get(button)
  if (timeStamp - last < 500) return false
  passwordPresses.set(button, timeStamp)
  return true
}

// Zeigt oder verbirgt das Passwort. Symbol und Name des Auges
// sagen dann, was der nächste Klick bewirkt. Der Name beginnt
// mit der Beschriftung: So unterscheiden sich zwei Augen.
function setPasswordShown(field, isShown) {
  const [symbol, name] = field.nextElementSibling.children
  const label = field.labels[0].textContent.trim()
  field.type = isShown ? 'text' : 'password'
  symbol.classList.toggle('icon-show', !isShown)
  symbol.classList.toggle('icon-hide', isShown)
  name.textContent = isShown
    ? `${label} verbergen`
    : `${label} anzeigen`
}

// Hakt erfüllte Regeln ab und sagt den Stand in einem Satz.
function checkPasswordRules(field) {
  const area = field.closest('.field')
  const password = field.value
  const rules = area.querySelectorAll('[data-rule]')
  const missing = []
  for (const rule of rules) {
    const [words, state] = rule.children
    const { rule: kind, least } = rule.dataset
    const count = passwordRules[kind](password)
    const isMet = count >= (least ?? 1)
    rule.toggleAttribute('data-met', isMet)
    state.textContent = isMet
      ? 'erfüllt'
      : password && 'noch nicht erfüllt'
    if (isMet) continue
    const text = words.textContent.trim().replace(/,$/, '')
    missing.push(
      least ? `bisher ${count}, nötig ${text}` : text,
    )
  }
  // Wer den Vorschlag ändert, hat ein anderes Passwort.
  const suggested = area.querySelector(
    '.field-suggestion strong',
  )
  if (suggested && suggested.textContent !== password) {
    suggested.parentElement.replaceChildren()
    area.querySelector(
      '.field-suggestion button',
    ).textContent = 'Passwort vorschlagen'
  }
  const line = area.querySelector('.field-problem')
  const problem = line ? passwordProblem(password) : ''
  if (line && line.textContent !== problem) {
    line.textContent = problem
    // Unter dem Rand des Fensters sähe den Satz niemand. Das
    // Feld, in dem jemand schreibt, geht aber vor.
    if (field === document.activeElement)
      for (const part of [line, field])
        part.scrollIntoView({
          block: 'nearest',
          behavior: 'instant',
        })
  }
  if (!password || !rules.length || problem) return problem
  return missing.length
    ? `Noch nicht erfüllt: ${missing.join('; ')}.`
    : 'Dein Passwort erfüllt alle Regeln.'
}

// Sagt Screenreadern, was noch fehlt, jeden Stand nur einmal.
function sayPasswordState(field) {
  const sentence = checkPasswordRules(field)
  const known = saidOfPasswords.get(field) ?? ''
  if (sentence === known) return
  saidOfPasswords.set(field, sentence)
  sayOfPassword(field, sentence)
}

// Drei Sekunden ohne Änderung sind eine Pause. Das Skript
// prüft jede Sekunde: Manche Programme zur Spracheingabe
// ändern den Text, ohne es zu melden.
function watchPassword(field) {
  let seen = field.value
  let unchanged = 0
  clearInterval(passwordWatch)
  passwordWatch = setInterval(() => {
    if (field !== document.activeElement)
      return clearInterval(passwordWatch)
    unchanged = field.value === seen ? unchanged + 1 : 0
    seen = field.value
    if (!unchanged) checkPasswordRules(field)
    if (unchanged === 3) sayPasswordState(field)
  }, 1000)
}

// Ab jetzt zeigt das CSS die Buttons.
function startPasswords() {
  for (const field of passwordsIn(document)) {
    field
      .closest('.field')
      .toggleAttribute('data-has-script', true)
    checkPasswordRules(field)
    if (field === document.activeElement) watchPassword(field)
  }
}

// Wie am Anfang: verborgen, und es gibt nichts zurückzuholen.
function restartPassword(field) {
  const undo = field
    .closest('.field')
    .querySelector('.field-suggestion .button-quiet')
  if (undo) undo.hidden = true
  setPasswordShown(field, false)
  checkPasswordRules(field)
  saidOfPasswords.delete(field)
  sayOfPassword(field, '')
}

startPasswords()
window.addEventListener('pageshow', startPasswords)
// Zurückgesetzt wird ein Formular erst nach diesem Ereignis.
document.addEventListener('reset', ({ target }) =>
  setTimeout(() =>
    passwordsIn(target).forEach(restartPassword),
  ),
)

document.addEventListener('click', (event) => {
  const eye = event.target.closest(PASSWORD_EYES)
  if (!eye || !isNewPasswordPress(eye, event)) return
  const field = passwordOf(eye)
  const isShown = field.type === 'password'
  setPasswordShown(field, isShown)
  sayOfPassword(
    field,
    isShown
      ? 'Dein Passwort ist jetzt zu sehen.'
      : 'Dein Passwort ist jetzt verborgen.',
  )
})

// Wer gerade schreibt, schreibt nach dem Klick weiter.
document.addEventListener('mousedown', (event) => {
  const eye = event.target.closest(PASSWORD_EYES)
  if (eye && passwordOf(eye) === document.activeElement)
    event.preventDefault()
})

// Wer die Eingabetaste gedrückt hält, löst nur einmal etwas
// aus.
document.addEventListener('keydown', (event) => {
  const { repeat, key, target } = event
  const buttons = `${PASSWORD_EYES}, .field-suggestion button`
  if (repeat && key === 'Enter' && target.closest(buttons))
    event.preventDefault()
})

document.addEventListener('input', ({ target }) => {
  if (target === passwordOf(target))
    checkPasswordRules(target)
})

document.addEventListener('focusin', ({ target }) => {
  if (target === passwordOf(target)) watchPassword(target)
})

// Wer weitergeht, hört, was noch fehlt.
document.addEventListener('focusout', (event) => {
  const { target, relatedTarget } = event
  const field = passwordOf(target)
  if (!field || target === document.activeElement) return
  if (!field.closest('.field').contains(relatedTarget))
    sayPasswordState(field)
})

// Ist das Passwort verborgen, merkt es sich der Browser als
// Passwort und nicht als gewöhnlichen Text.
document.addEventListener(
  'submit',
  ({ target }) => {
    for (const field of passwordsIn(target)) {
      setPasswordShown(field, false)
      sentPasswords.add(field)
    }
  },
  true,
)

// Nach dem Absenden bleibt nichts stehen. Sonst kommt die
// nächste Person an diesem Gerät mit „Zurück“ und einem Klick
// auf das Auge an das Passwort.
window.addEventListener('pagehide', () => {
  for (const field of passwordsIn(document)) {
    if (sentPasswords.delete(field)) {
      field.value = ''
      restartPassword(field)
    } else setPasswordShown(field, false)
  }
})
```

Der zweite Teil schlägt ein Passwort vor. Er steht in derselben Datei unter dem ersten:

```js
import { passwordWords } from './password-words.js'

// Das BSI rät zu fünf oder sechs zufälligen Wörtern.
const WORDS_OF_A_PASSWORD = 5
const replacedPasswords = new WeakMap()

// An den großen Buchstaben sieht man, wo ein Wort anfängt.
function randomWord() {
  const [number] = crypto.getRandomValues(new Uint32Array(1))
  const word = passwordWords[number % passwordWords.length]
  return word[0].toUpperCase() + word.slice(1)
}

function suggestedPassword() {
  const words = Array.from(
    { length: WORDS_OF_A_PASSWORD },
    randomWord,
  )
  const password = words.join(' ')
  return { password, isShown: true, isSuggested: true }
}

// Schreibt einen Vorschlag ins Feld oder holt das vorige
// Passwort zurück. Jeder weitere Klick auf „Rückgängig
// machen“ geht einen Schritt weiter zurück, bis wieder das
// neueste da steht. Einen Vorschlag nennt auch der Satz.
function replacePassword(field, isUndo) {
  const area = field.closest('.field')
  const sentence = area.querySelector('.field-suggestion > p')
  const [suggest, undo] = area.querySelectorAll(
    '.field-suggestion button',
  )
  // Fehlt der Button, gibt es nichts zurückzuholen.
  const replaced = undo.hidden
    ? []
    : replacedPasswords.get(field)
  const { password, isShown, isSuggested } = isUndo
    ? replaced.at(-1)
    : suggestedPassword()
  if (field.value) {
    const now = {
      password: field.value,
      isShown: field.type === 'text',
      isSuggested: sentence.hasChildNodes(),
    }
    replacedPasswords.set(
      field,
      isUndo
        ? [now, ...replaced.slice(0, -1)]
        : [...replaced, now],
    )
    undo.hidden = false
  }
  field.value = password
  setPasswordShown(field, isShown)
  if (isSuggested) {
    const words = document.createElement('strong')
    words.textContent = password
    // Programme, die Seiten übersetzen, lassen es so stehen.
    words.translate = false
    sentence.replaceChildren(
      'Speichere dein neues Passwort oder schreib es auf, ' +
        'bevor du weitergehst. So lautet es, mit großen ' +
        'Anfangsbuchstaben und mit Leerzeichen: ',
      words,
    )
    suggest.textContent = 'Anderes vorschlagen'
  }
  const state = checkPasswordRules(field)
  // Dass ein Vorschlag passt, muss niemand hören.
  if (isSuggested) saidOfPasswords.set(field, state)
  sentence.scrollIntoView({ block: 'nearest' })
  return sentence
}

document.addEventListener('click', (event) => {
  const button = event.target.closest(
    '.field-suggestion button',
  )
  // Ein Doppelklick zählt auch dann einmal, wenn die Seite
  // rückt und der andere Button unter den Zeiger kommt.
  if (!button) return
  if (!isNewPasswordPress(button.parentElement, event)) return
  const field = passwordOf(button)
  const isUndo = button.matches('.button-quiet')
  const sentence = replacePassword(field, isUndo).textContent
  const isBack =
    'Im Feld steht wieder das Passwort von vorhin.'
  // Was verborgen ist, soll auch niemand hören.
  const words = field.type === 'text' ? sentence : ''
  sayOfPassword(field, isUndo ? `${isBack} ${words}` : words)
})
```

Die Wörter stehen in einer eigenen Datei, `password-words.js`. Sie beginnt mit `export const passwordWords = [`, dann kommt jedes Wort in Anführungszeichen. Weil das Skript diese Datei importiert, lädst du es mit `<script type="module">`.

Den Namen des Auges zeigt das [Skript des Tooltips](/komponenten/tooltip#skript-für-websites-ohne-vue).

Das Auge und der Button „Passwort vorschlagen“ erscheinen erst, wenn das Skript läuft. Ihr Platz ist von Anfang an frei, damit darunter nichts springt. Ohne JavaScript fehlen sie. Das Feld funktioniert auch dann, und die Regeln prüft ohnehin der Server.

## Barrierefreiheit

### Name, Beschreibung und Zustand

- Das Feld ist ein natives `<input type="password">`. Solange das Passwort verborgen ist, sagen Screenreader statt der Zeichen nur ein Ersatzwort, NVDA zum Beispiel „Stern“. Wer hören will, was im Feld steht, klickt auf das Auge.
- Für Beschriftung, Fehlermeldung, `aria-required` und `aria-invalid` gelten dieselben Regeln wie unter [Name, Beschreibung und Zustand des Text Fields](/komponenten/text-field#name-beschreibung-und-zustand).
- Das Feld nennt in `aria-describedby` zuerst „Dein Passwort braucht:“ und dann jede Regel. Ob eine Regel erfüllt ist, steht nicht in dieser Beschreibung. NVDA liest sie nämlich jedes Mal ganz vor, wenn sich ein Wort darin ändert (NV Access 2026).
- In der Liste steht hinter jeder Regel versteckt, wie es um sie steht: „erfüllt“ oder, sobald jemand schreibt, „noch nicht erfüllt“. So erfährt man es beim Lesen der Seite auch ohne das Symbol.
- Was noch fehlt, sagen Screenreader, wenn jemand mindestens drei Sekunden lang nicht schreibt oder das Feld verlässt: „Noch nicht erfüllt: bisher 12, nötig mindestens 15&nbsp;Zeichen.“ Sie lesen es aus einer unsichtbaren Zeile mit `role="status"` vor, jeden Stand nur einmal.
- Der Name des Auges beginnt mit der Beschriftung des Felds und sagt, was ein Klick bewirkt: „Neues Passwort anzeigen“ oder „Neues Passwort verbergen“. So unterscheiden sich zwei Augen in einem Formular. Nach dem Klick sagen Screenreader, ob das Passwort jetzt zu sehen ist.
- Nach einem Vorschlag lesen Screenreader den ganzen Satz vor, der unter den Buttons erscheint. Nach „Rückgängig machen“ sagen sie, dass wieder das Passwort von vorhin im Feld steht. War es ein Vorschlag und ist er zu sehen, lesen sie auch seinen Satz noch einmal vor.
- Das Auge ist kein [Toggle Button](/komponenten/toggle-button). Ein Toggle Button zeigt mit einer blauen Fläche, dass etwas eingeschaltet ist. Beim Auge sieht man das am Passwort selbst. Auch `aria-pressed` bekommt das Auge nicht: „Passwort verbergen, gedrückt“ würde niemand verstehen.
- Was Screenreader hier sagen, haben wir im Januar 2027 mit Orca, einem Screenreader für Linux, in Chromium und Firefox geprüft, mit anderen noch nicht.

### Zielgröße

Das Auge ist 44&#8239;×&#8239;44&#8239;px groß, wie es Erfolgskriterium 2.5.5 verlangt. Auf einem Smartphone mit doppelt so großer Schrift sind es 56&#8239;×&#8239;56&#8239;px.

### Kontraste

Schrift, Rahmen, Hilfetext und Fehlermeldung haben die [Kontraste des Text Fields](/komponenten/text-field#kontraste). Dazu kommen:

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Auge `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Auge `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Auge unter dem Zeiger auf seiner getönten Fläche | hell | 9,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Auge unter dem Zeiger auf seiner getönten Fläche | dunkel | 15,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Symbol „Erledigt“ `green-700` auf Weiß `neutral-0` | hell | 6,8&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Symbol „Erledigt“ `green-300` auf `neutral-950` | dunkel | 10,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Punkt vor einer Regel `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Punkt vor einer Regel `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Der Punkt und das Symbol „Erledigt“ unterscheiden sich in Form und Größe, nicht nur in der Farbe.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: alle [Erfolgskriterien des Text Fields](/komponenten/text-field#angestrebte-erfolgskriterien), dazu 1.1.1 Nicht-Text-Inhalt, 1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus, 2.1.1 Tastatur, 2.4.11 Fokus nicht verdeckt (Minimum) und 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Die Beschriftung heißt „Neues Passwort“, beim Anmelden nur „Passwort“. Wer sein Passwort ändert, füllt zuerst das Feld „Bisheriges Passwort“ aus. Schreib überall „Passwort“, nie „Kennwort“.
- Auch als Titel einer Seite heißt die Beschriftung „Neues Passwort“, nicht „Denk dir ein neues Passwort aus“. Der Name des Auges beginnt nämlich mit ihr.
- Jede Regel setzt den Hilfetext davor fort: „Dein Passwort braucht:“ oder „Für dein Passwort gilt:“. Sie sagt, was gilt, nicht, was noch fehlt.
- Nenne Zeichen beim Namen: „Ausrufezeichen“, nicht „!“. NVDA zum Beispiel lässt ein „!“ in der Grundeinstellung aus (NV Access 2026).
- Die Fehlermeldung sagt, warum ein Passwort nicht geht und was man tun kann: „Zu viele Menschen verwenden dieses Passwort. Denk dir ein anderes aus.“ Nicht: „Passwort zu schwach“.
- Kennen deine Nutzer:innen das Auge vielleicht nicht, erklär es im Hilfetext: „Mit dem Auge siehst du, was du schreibst.“ Bei einem neuen Passwort folgt darauf „Dein Passwort braucht:“. Auf Touchscreens zeigt kein Tooltip den Namen des Auges.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Ein Feld mit einem Auge | Zwei Felder, in die man dasselbe Passwort schreibt |
| Alle Regeln über dem Feld, bevor jemand schreibt | Regeln, die erst nach dem Absenden erscheinen |
| Eine Mindestlänge und ein Vergleich mit verbreiteten Passwörtern | Eine Mischung verlangen |
| Ein Haken für jede erfüllte Regel | Ein Balken „schwach, mittel, stark“ |
| Sagen, welche Zeichen gehen | Zeichen weglassen oder abschneiden, ohne es zu sagen |
| Einfügen und Passwort-Manager erlauben | Einfügen sperren |
| Zufällige Wörter vorschlagen | „xK4$vq9!“ vorschlagen |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Für alles rund um das Eingabefeld nimmst du die [CSS-Klassen des Text Fields](/komponenten/text-field#schnittstelle-css-klassen).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.field-password` | Steht um das Eingabefeld und das Auge |
| `.field-password-button` | Das Auge, zusammen mit `.button-quiet`, direkt hinter dem Eingabefeld |
| `.field-rules` | Die Regeln auf einer `<ul role="list">` |
| `data-rule` | Auf einem `<li>`: welche Regel des Skripts gilt, `length`, `kinds` oder `letters` |
| `data-least` | Auf einem `<li>`: wie viele Zeichen oder wie viele Arten von Zeichen es mindestens sein müssen. Bei `letters` fehlt es. |
| `data-met` | Auf einem `<li>`: Die Regel ist erfüllt. Das Skript setzt es. |
| `.field-problem` | Der Satz zu Zeichen, die dein System nicht annimmt. Solange er leer ist, nimmt er keinen Platz ein. |
| `.field-suggestion` | Um die beiden Buttons und den Satz darunter. Solange das Passwort verborgen ist, fehlt der Satz. |
| `data-has-script` | Auf dem `.field`: Das Skript läuft, und die Buttons erscheinen. Das Skript setzt es. |
| `role="status"` | Die unsichtbare Zeile, aus der Screenreader vorlesen, was neu ist |

So sieht das HTML für ein neues Passwort aus, mit dem Konto darüber:

```html
<div class="field">
  <label class="field-label" for="konto">
    Dein Konto
  </label>
  <p class="field-hint" id="konto-hint">
    Für dieses Konto gilt das neue Passwort.
  </p>
  <input
    class="field-input"
    id="konto"
    name="konto"
    autocomplete="username"
    readonly
    value="kim@example.org"
    aria-describedby="konto-hint">
</div>

<div class="field">
  <label class="field-label" for="passwort">
    Neues Passwort
  </label>
  <p class="field-hint" id="passwort-hint">
    Dein Passwort braucht:
  </p>
  <ul class="field-rules" role="list">
    <li data-rule="length" data-least="15">
      <span id="passwort-laenge">
        mindestens 15&nbsp;Zeichen<span
          class="visually-hidden">,</span>
      </span>
      <span class="visually-hidden"></span>
    </li>
  </ul>
  <div class="field-password">
    <input
      class="field-input"
      id="passwort"
      name="passwort"
      type="password"
      autocomplete="new-password"
      autocapitalize="none"
      autocorrect="off"
      spellcheck="false"
      aria-required="true"
      aria-invalid="false"
      aria-describedby="passwort-hint passwort-laenge">
    <button
      class="button-quiet field-password-button"
      type="button">
      <span class="icon icon-show" aria-hidden="true"></span>
      <span class="visually-hidden">Neues Passwort anzeigen</span>
    </button>
  </div>
  <div class="field-suggestion">
    <button class="button-secondary" type="button">
      Passwort vorschlagen
    </button>
    <button class="button-quiet" type="button" hidden>
      Rückgängig machen
    </button>
    <p></p>
  </div>
  <p class="visually-hidden" role="status"></p>
</div>
```

Hinter jeder Regel steht ein verstecktes Komma. Damit machen Screenreader zwischen zwei Regeln eine Pause.

Verlangt dein System eine Mischung, kommt eine zweite Regel in die Liste. Ihre `id` nennst du auch in `aria-describedby`. Auf schmalen Bildschirmen teilt eine [Trennstelle](/digital/bausteine#trennstelle-word-joint) das lange Wort „Ausrufezeichen“:

```html
<li data-rule="kinds" data-least="3">
  <span id="passwort-arten">
    drei dieser vier Arten von Zeichen: große Buchstaben,
    kleine Buchstaben, Ziffern, andere wie
    Ausrufe<span class="word-joint"></span>zeichen
    oder Leerzeichen<span class="visually-hidden">,</span>
  </span>
  <span class="visually-hidden"></span>
</li>
```

Nimmt dein System von den Buchstaben nur A bis Z an, kommt dafür noch eine Regel dazu. Der Hilfetext heißt dann „Für dein Passwort gilt:“.

```html
<li data-rule="letters">
  <span id="passwort-buchstaben">
    bei Buchstaben nur A bis Z, kein ä, ö, ü
    oder ß<span class="visually-hidden">,</span>
  </span>
  <span class="visually-hidden"></span>
</li>
```

Außerdem steht dann direkt unter `.field-password` eine leere Zeile. Das Skript schreibt den Satz zu den Zeichen hinein:

```html
<p class="field-problem"></p>
```

Beim Anmelden bleiben nur die Beschriftung, das Feld mit dem Auge und die unsichtbare Zeile:

```html
<div class="field">
  <label class="field-label" for="passwort">
    Passwort
  </label>
  <div class="field-password">
    <input
      class="field-input"
      id="passwort"
      name="passwort"
      type="password"
      autocomplete="current-password"
      autocapitalize="none"
      autocorrect="off"
      spellcheck="false"
      aria-required="true"
      aria-invalid="false">
    <button
      class="button-quiet field-password-button"
      type="button">
      <span class="icon icon-show" aria-hidden="true"></span>
      <span class="visually-hidden">Passwort anzeigen</span>
    </button>
  </div>
  <p class="visually-hidden" role="status"></p>
</div>
```

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfPasswordField`

```vue-html
<DbfPasswordField
  v-model="password"
  label="Neues Passwort"
  name="passwort"
  autocomplete="new-password"
  :rules="rules"
  :suggest="suggestPassword"
  :error="errors.password" />

<DbfPasswordField
  v-model="password"
  label="Passwort"
  name="passwort"
  autocomplete="current-password" />
```

```ts
const rules: DbfPasswordRule[] = [
  {
    text: 'mindestens 15 Zeichen',
    least: 15,
    count: (password) => [...password].length,
  },
]
```

```ts
defineOptions({ inheritAttrs: false })

interface DbfPasswordRule {
  text: string
  least?: number
  count: (password: string) => number
}

const {
  label,
  hint,
  error,
  asPageTitle = false,
  autocomplete,
  rules = [],
  problem,
  suggest,
} = defineProps<{
  label: string
  hint?: string
  error?: string
  asPageTitle?: boolean
  autocomplete: 'new-password' | 'current-password'
  rules?: DbfPasswordRule[]
  problem?: (password: string) => string
  suggest?: () => string
}>()

const password = defineModel<string>({ required: true })
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `autocomplete` | Prop | `'new-password' \| 'current-password'` | – | Pflicht. Sagt dem Browser und dem Passwort-Manager, ob das Passwort neu ist. |
| `rules` | Prop | `DbfPasswordRule[]` | `[]` | Die Regeln. `text` setzt den Hilfetext fort. `count` zählt, was schon im Passwort steht, etwa die Zeichen, und `least` sagt, wie viele es sein müssen. Ohne `least` reicht 1, und Screenreader nennen keine Zahl. |
| `problem` | Prop | `(password: string) => string` | – | Gibt den Satz zu Zeichen zurück, die dein System nicht annimmt, oder einen leeren Text |
| `suggest` | Prop | `() => string` | – | Gibt ein neues Passwort zurück. Mit `suggest` zeigt die Komponente „Passwort vorschlagen“ und, sobald es etwas zurückzuholen gibt, „Rückgängig machen“. |
| `v-model` | Model | `string` | – | Pflicht. Das Passwort |

`label`, `hint`, `error` und `asPageTitle` sind wie bei [`DbfTextField`](/komponenten/text-field#schnittstelle-vue-und-nuxt). Mit `rules` heißt der Hilfetext „Dein Passwort braucht:“, solange du keinen eigenen gibst, zum Beispiel „Für dein Passwort gilt:“. `optional`, `readonly` und `disabled` fehlen, denn diese Zustände gibt es bei einem Passwort nicht.

Alles andere macht die Komponente selbst, das Skript von oben brauchst du nicht. Auch den Tooltip für den Namen des Auges bringt sie mit. Weitere Attribute wie `name` gibt sie an das `<input>` weiter.

## Verwendete Design-Tokens

Das Password Field nimmt die [Design-Tokens des Text Fields](/komponenten/text-field#verwendete-design-tokens). Dazu kommen:

| Token | Verwendung |
| --- | --- |
| `--dbf-text-measure-setting` (über `max-w-setting`) | Größte Breite, 24&#8239;em |
| `--dbf-target-web`, `--dbf-target-web-floor` | Größe des Auges, 44&#8239;px |
| `--dbf-border-control` | Abstand zwischen dem Rand des Auges und seinem Fokusrahmen, 2&#8239;px |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Farbe des Auges, allein und unter dem Zeiger |
| `--dbf-tint-hover` | Anteil der Farbe der Links, 0,08, in der Fläche unter dem Zeiger |
| `--dbf-color-role-text-muted` | Punkt vor einer Regel |
| `--dbf-color-role-success`, `icon-status-success` | Farbe und Form des Symbols „Erledigt“ |
| `--dbf-font-feature-screen-data` | I, l und 1, O und 0, die man unterscheiden kann |
| `icon-show`, `icon-hide` | Die Symbole „Anzeigen“ und „Verbergen“ |

## Verwandte Komponenten

- [Text Field](/komponenten/text-field){lang=en} – für jede andere Antwort, die in eine Zeile passt
- [Code Field](/komponenten/code-field){lang=en} – für einen Code aus Ziffern
- [Error Summary](/komponenten/error-summary){lang=en} – nennt oben im Formular alle Fehler und verlinkt auf ihre Felder
- [Tooltip](/komponenten/tooltip) – zeigt den Namen des Auges
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Hu und andere (2024): [Unmasking the Security and Usability of Password Masking](https://doi.org/10.1145/3658644.3690333){lang=en}.
- Shay und andere (2015): [A Spoonful of Sugar? The Impact of Guidance and Feedback on Password-Creation Behavior](https://doi.org/10.1145/2702123.2702586){lang=en}.
- Shay und andere (2012): [Correct horse battery staple: exploring the usability of system-assigned passphrases](https://doi.org/10.1145/2335356.2335366){lang=en}.
- Ur und andere (2012): [How Does Your Password Measure Up? The Effect of Strength Meters on Password Creation](https://www.usenix.org/conference/usenixsecurity12/technical-sessions/presentation/ur){lang=en}.
- Ponticello und andere (2025): [How Blind and Low-Vision Users Manage Their Passwords](https://arxiv.org/abs/2510.13538){lang=en}.
- NIST (2025): [Special Publication 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/){lang=en}. Abschnitt <span lang="en">Password Verifiers</span>.
- BSI (2026): [Sichere Passwörter erstellen](https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Sichere-Passwoerter-erstellen/sichere-passwoerter-erstellen_node.html).
- Albers (2023): [German Diceware Wordlist for Random Passphrases](https://github.com/bjoernalbers/diceware-wordlist-german){lang=en}. MIT-Lizenz.
- GOV.UK Design System (2026): [Password input](https://design-system.service.gov.uk/components/password-input/){lang=en} und [Passwords](https://design-system.service.gov.uk/patterns/passwords/){lang=en}.
- OWASP (2026): [Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html){lang=en}.
- Chromium (2026): [Password Form Styles that Chromium Understands](https://www.chromium.org/developers/design-documents/form-styles-that-chromium-understands/){lang=en}.
- Microsoft (2026): [Customize the password reveal button](https://learn.microsoft.com/en-us/microsoft-edge/web-platform/password-reveal){lang=en} – das Auge, das Edge selbst zeichnet.
- NV Access (2026): Quelltext von NVDA. Wann es eine Beschreibung noch einmal vorliest, steht in [NVDAObjects](https://github.com/nvaccess/nvda/blob/master/source/NVDAObjects/__init__.py){lang=en}. Was es statt der Zeichen eines Passworts sagt, steht in [speech.py](https://github.com/nvaccess/nvda/blob/master/source/speech/speech.py){lang=en}, und welche Satzzeichen es auslässt, in [symbols.dic](https://github.com/nvaccess/nvda/blob/master/source/locale/de/symbols.dic).
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.3.8 [Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html){lang=en}.
