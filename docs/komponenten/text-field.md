---
title: Text Field
description: Ein Text Field nimmt eine Zeile Text auf, etwa einen Namen oder eine E-Mail-Adresse – mit Beschriftung, Hilfetext und Fehlermeldung. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import { ref } from 'vue'

const hasDisability = ref(false)
</script>

# <span lang="en">Text Field</span>

<p class="lead">Ein Text Field ist ein Eingabefeld für eine Zeile Text, etwa für deinen Namen oder deine E-Mail-Adresse. Über dem Feld steht, was hineingehört. Stimmt etwas nicht, steht dort auch, was zu tun ist.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="textfeld-email">E-Mail-Adresse</label><p class="field-hint" id="textfeld-email-hint">Über diese Adresse erreichen wir dich zu deinem Antrag.</p><input class="field-input" id="textfeld-email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="textfeld-email-hint"></div></div><figcaption class="example-caption">Ein Text Field mit Beschriftung und Hilfetext.</figcaption></figure>

## Wann verwenden

Nimm ein Text Field für eine Antwort, die in eine Zeile passt und für die es keine feste Auswahl gibt: Namen, E-Mail-Adressen, Telefonnummern, Postleitzahlen, Mitgliedsnummern.

## Wann nicht verwenden

- Für längere Texte, etwa eine Nachricht, nimmst du eine [Text Area](/komponenten/text-area), ein Eingabefeld mit mehreren Zeilen.
- Für ein Passwort nimmst du ein [Password Field](/komponenten/password-field). Für einen Code aus Ziffern, etwa aus einem Brief oder einer SMS, nimmst du ein [Code Field](/komponenten/code-field).
- Für eine Auswahl aus wenigen Möglichkeiten nimmst du [Radio Buttons](/komponenten/radio-button) oder [Checkboxen](/komponenten/checkbox). Für 7 bis etwa 15 Möglichkeiten nimmst du ein [Dropdown](/komponenten/dropdown), das du aufklappst, für noch mehr eine [Selection List](/komponenten/selection-list) mit einer Suche.
- Frag nur, was du wirklich wissen musst. Jedes Feld kostet Zeit und Kraft, und viele Menschen geben ungern mehr von sich preis als nötig.

## Anatomie

<figure class="example"><div class="example-stage"><div class="field"><label class="field-label" for="textfeld-anatomie">E-Mail-Adresse</label><p class="field-hint" id="textfeld-anatomie-hint">Über diese Adresse erreichen wir dich zu deinem Antrag.</p><p class="field-error" id="textfeld-anatomie-error">Fehler: Gib deine E-Mail-Adresse ein.</p><input class="field-input" id="textfeld-anatomie" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" aria-required="true" aria-invalid="true" aria-describedby="textfeld-anatomie-hint textfeld-anatomie-error"></div></div><figcaption class="example-caption">Ein Pflichtfeld nach einer Prüfung, mit Beschriftung, Hilfetext, Fehlermeldung, Eingabefeld und Leiste.</figcaption></figure>

1. Beschriftung (<span lang="en">label</span>): sagt, was ins Feld gehört. Sie steht immer sichtbar über dem Eingabefeld, in Semibold.
2. Zusatz „(freiwillig)“ (<span lang="en">optional</span>), nur bei freiwilligen Feldern: steht am Ende der Beschriftung, in Regular.
3. Hilfetext (<span lang="en">hint</span>), optional: ein kurzer Satz, der beim Ausfüllen hilft, etwa zum Format. Er steht in der Farbe für Nebentext.
4. Fehlermeldung (<span lang="en">error</span>), nur nach einer Prüfung: nennt das Feld und sagt, was nicht stimmt und was zu tun ist. Sie beginnt mit dem Symbol „Fehler“ und dem Wort „Fehler:“ und steht in der Farbe für Fehler, in Semibold.
5. Eingabefeld (<span lang="en">input</span>): die Fläche, in die du schreibst, mit einem Rahmen von 2&#8239;px. Seine Ecken sind nicht gerundet: Rund ist im Design-System nur, was auch im Logo rund ist (siehe [Woran man unsere Gestaltung erkennt](/marke/prinzipien#woran-man-unsere-gestaltung-erkennt)).
6. Leiste (<span lang="en">bar</span>), nur bei einem Fehler: 4&#8239;px breit, in der Farbe für Fehler, am Anfang des ganzen Felds. Wie bei der [Notice](/komponenten/notice) hebt die Leiste das Feld mit dem Fehler vom übrigen Formular ab. Sie ragt in den Rand: So bleibt die Beschriftung auf der Linie der anderen Beschriftungen, und das Eingabefeld endet, wo die anderen enden.

Beschriftung, Hilfetext und Fehlermeldung stehen über dem Eingabefeld, in dieser Reihenfolge. So liest man sie, bevor man schreibt. Auf dem Smartphone verdeckt die Tastatur sie nicht, und die Vorschläge des Browsers zum automatischen Ausfüllen legen sich nicht darüber.

## Varianten

Ein Text Field gibt es in einer Form. Seine Breite verrät, wie lang die Antwort sein soll: Ein Feld für eine Postleitzahl, das über die ganze Seite reicht, verunsichert.

| Breite | So setzt du sie | Wofür |
| --- | --- | --- |
| Lesebreite, etwa 70 Zeichen (Standard) | Ohne `size` | Namen, E-Mail-Adressen, Straßen, Orte |
| So breit wie die Antwort | Das HTML-Attribut `size` mit der Zahl der Zeichen, etwa `size="5"` | Antworten mit bekannter Länge: Postleitzahlen, Hausnummern, Mitgliedsnummern |

Nimm nur wenige Breiten, etwa 3, 5, 10 und 20 Zeichen. Dann enden die Felder eines Formulars an wenigen Linien. `size` zählt in der Breite der Ziffer 0, dazu kommt Platz für die Schreibmarke. Großbuchstaben sind breiter als Ziffern: Für Antworten in Großbuchstaben nimmst du ein paar Zeichen mehr.

Manche Browser können die Zahl aus `size` noch nicht in CSS lesen. Sie berechnen die Breite selbst: Das Feld wird dort breiter, als die Antwort braucht, bleibt aber schmal.

<figure class="example"><div class="example-stage"><div class="form"><div class="field"><label class="field-label" for="textfeld-plz">Postleitzahl</label><input class="field-input" id="textfeld-plz" size="5" inputmode="numeric" autocomplete="postal-code" spellcheck="false" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="textfeld-ort">Wohnort</label><input class="field-input" id="textfeld-ort" autocomplete="address-level2" aria-required="true" aria-invalid="false"></div></div></div><figcaption class="example-caption">Das Feld für die Postleitzahl hat Platz für fünf Ziffern, das Feld für den Wohnort ist so breit wie eine Zeile Text.</figcaption></figure>

### Freiwillige Felder

Manche Felder sind freiwillig. Damit niemand raten muss, sagt in einem längeren Formular die Überschrift jeder Gruppe von Feldern, ob ihre Angaben Pflicht oder freiwillig sind. So macht es der Mitgliedsantrag des Vereins schon: „Gesundheitliche Angaben (optional/freiwillig)“. Ein einzelnes freiwilliges Feld in einer Gruppe von Pflichtfeldern trägt „(freiwillig)“ in seiner Beschriftung, in Regular statt in Semibold. Pflichtfelder haben das Attribut `aria-required="true"`: Screenreader am Computer sagen dann „erforderlich“. Sternchen verwenden wir nicht: Screenreader lesen „Stern“, und nicht alle kennen seine Bedeutung.

Eine Gruppe von Feldern ist ein Abschnitt des Formulars: ein `<fieldset>`, dessen `<legend>` die Überschrift trägt. Screenreader sagen sie an, sobald der Fokus in die Gruppe kommt. Eine Überschrift über der Gruppe, etwa ein `<h3>`, hört nicht, wer mit der Tabulatortaste von Feld zu Feld springt. Zwischen zwei Abschnitten bleibt doppelt so viel Platz wie zwischen zwei Feldern.

Im Web fragt ein Feld nach Straße und Hausnummer zusammen. Dann füllt der Browser beide aus gespeicherten Daten aus (`autocomplete="address-line1"`). Getrennte Felder wie auf dem Papierantrag müsste man von Hand füllen.

<figure class="example"><div class="example-stage"><div class="form"><fieldset class="form-section"><legend class="form-section-title">Anschrift (Pflichtangaben)</legend><div class="field"><label class="field-label" for="textfeld-strasse">Straße und Hausnummer</label><input class="field-input" id="textfeld-strasse" autocomplete="address-line1" spellcheck="false" aria-required="true" aria-invalid="false"></div><div class="field"><label class="field-label" for="textfeld-adresszusatz">Adresszusatz <span class="field-optional">(freiwillig)</span></label><p class="field-hint" id="textfeld-adresszusatz-hint">Etwa „Hinterhaus“ oder „bei Müller“.</p><input class="field-input" id="textfeld-adresszusatz" autocomplete="address-line2" spellcheck="false" aria-invalid="false" aria-describedby="textfeld-adresszusatz-hint"></div></fieldset></div></div><figcaption class="example-caption">Ein Abschnitt eines Formulars: Die Überschrift sagt, dass seine Angaben Pflicht sind. Das eine freiwillige Feld sagt es selbst.</figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe des Eingabefelds | mindestens 48&#8239;px, so hoch wie ein Button |
| Innenabstand | 12&#8239;px an den Seiten, 8&#8239;px oben und unten |
| Rahmen | 2&#8239;px, Ecken ohne Rundung |
| Abstand zwischen Beschriftung und Hilfetext | 4&#8239;px |
| Abstand vor der Fehlermeldung und vor dem Eingabefeld | 8&#8239;px |
| Abstand zwischen zwei Feldern | 32&#8239;px (`.form`), mehr als doppelt so viel wie innerhalb eines Felds |
| Abstand zwischen zwei Abschnitten | 64&#8239;px; die Überschrift eines Abschnitts steht 24&#8239;px über seinem ersten Feld |
| Leiste bei einem Fehler | 4&#8239;px breit, mit 8&#8239;px Abstand zum Feld, auf breiteren Bildschirmen (ab 40&#8239;rem, bei normaler Textgröße 640&#8239;px) 12&#8239;px. Sie ragt um Breite und Abstand in den Rand. |
| Größte Breite | die Lesebreite, etwa 70 Zeichen; in einem Formular mit einem [Password Field](/komponenten/password-field) 432&#8239;px |

Abstände in rem wachsen mit der Textgröße, auch der Abstand der Leiste. Nur in Fenstern unter 20&#8239;rem Breite wächst er nicht mit, denn dort ist der Rand der Seite schmal. Auf einem Smartphone sind es bei doppelter Textgröße 8 bis 11&#8239;px, bei 200&#8239;% Zoom 6&#8239;px. Weniger werden es nie: So weit reicht der Fokusrahmen über das Eingabefeld hinaus. Fokusrahmen und Leiste liegen deshalb nie aufeinander.

Ein Formular steht nur auf dem Hintergrund der Seite oder, mit höchstens drei Feldern, in einem [Dialog](/komponenten/dialog). Vor dem Formular bleibt mindestens so viel frei wie am Rand der Seite auf dem Smartphone (siehe [Seitenbreite](/digital/bausteine#seitenbreite-page-content)). Diesen Platz braucht die Leiste, die bei einem Fehler erscheint. Auf einem Band oder in einer Notice steht kein Formular. Auf ihren Flächen erreicht die Farbe für Fehler im hellen Modus keine 7&#8239;:&#8239;1, auf dem betonten Band nicht einmal 3&#8239;:&#8239;1. Außerdem hat eine Notice schon eine eigene Leiste. Auch ein Bereich, der seinen Inhalt abschneidet, etwa eine Tabelle, die man seitlich verschiebt, würde die Leiste abschneiden.

Die Schrift im Feld ist so groß wie der Fließtext, 18&#8239;px. Unter 16&#8239;px darf sie nie liegen: Sonst vergrößert Safari auf dem iPhone die Seite, sobald jemand das Feld antippt.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Fläche in der Farbe der Seite: weiß, im dunklen Modus Neutral 950. Rahmen in Neutral 600, im dunklen Modus Neutral 400. |
| Fokus | Der Fokusrahmen wie bei Buttons: eine dunkle Linie mit gelbem Saum. In den Kontrastmodi von Windows eine Linie in der Hervorhebungsfarbe des Systems, 2&#8239;px vom Feld entfernt. |
| Fehler | Rahmen und Leiste in der Farbe für Fehler, darüber die Fehlermeldung |
| Ausgefüllt | Wie normal. Was jemand geschrieben hat, steht in der Textfarbe. |
| Schreibgeschützt | Sieht aus wie Text: unter der Beschriftung der Wert in der Textfarbe, ohne Rahmen und ohne Fläche. Mit der Tabulatortaste erreichbar. |
| Nicht verfügbar | Fläche in Neutral 100, Rahmen in Neutral 300, der Wert in der Farbe für Nebentext; im dunklen Modus Neutral 900 und Neutral 700. Der Hilfetext sagt, warum. Die Tabulatortaste überspringt das Feld. |

Einen Zustand „Zeiger darüber“ gibt es nicht. Über dem Feld wird der Mauszeiger von selbst zu einem senkrechten Strich, und der zeigt schon, dass man hier schreiben kann.

Beide Zustände, in denen man nicht schreiben kann, sind selten. Steht ein Wert fest und gehört nicht in ein Formular, zeigst du ihn als Text. Braucht es ein Feld erst nach einer anderen Antwort, zeigst du es am besten erst dann.

### Fokus

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="textfeld-fokus">Vorname</label><input class="field-input demo-focus" id="textfeld-fokus" autocomplete="given-name" spellcheck="false" aria-required="true" aria-invalid="false" value="Anna"></div></div><figcaption class="example-caption">Das Feld zeigt den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> An den Feldern der anderen Beispiele siehst du ihn mit der Tabulatortaste.</span></figcaption></figure>

Ein Text Field zeigt den Fokusrahmen auch, wenn du hineinklickst. Dann blinkt die Schreibmarke, und der Rahmen zeigt, in welchem Feld sie steht.

### Schreibgeschützt

Manche Werte darf jemand sehen, aber hier nicht ändern, etwa die Mitgliedsnummer, die der Verein vergibt. Steht ein solcher Wert in einem Formular, bekommt sein Feld das Attribut `readonly`. Es sieht dann aus wie Text: oben die Beschriftung, darunter der Wert, ohne Rahmen. So versucht niemand, hineinzuschreiben. Man erreicht es mit der Tabulatortaste, kann den Wert markieren und kopieren, und er wird mit dem Formular gesendet. Sein Wert behält den vollen Kontrast der Schrift.

Der Hilfetext sagt, warum sich der Wert nicht ändern lässt, und wenn es geht, wo man ihn ändern kann. Auf ihn kommt es an, denn Screenreader sagen den Zustand verschieden an: NVDA und JAWS sagen, dass das Feld schreibgeschützt ist. VoiceOver auf dem Mac sagt nur, dass man den Text auswählen kann, und TalkBack meldet das Feld sogar als deaktiviert (Roselli 2024, mit englischen Ansagen).

<figure class="example"><div class="example-stage"><div class="form"><div class="field"><label class="field-label" for="textfeld-mitgliedsnummer">Mitgliedsnummer</label><p class="field-hint" id="textfeld-mitgliedsnummer-hint">Die Nummer vergibt der Verein.</p><input class="field-input identifier" id="textfeld-mitgliedsnummer" size="5" readonly value="1047" aria-describedby="textfeld-mitgliedsnummer-hint"></div><div class="field"><label class="field-label" for="textfeld-email-profil">E-Mail-Adresse</label><input class="field-input" id="textfeld-email-profil" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" aria-required="true" aria-invalid="false" value="anna@example.org"></div></div></div><figcaption class="example-caption">Die Mitgliedsnummer ist schreibgeschützt und sieht aus wie Text. Die E-Mail-Adresse darunter kann man ändern.</figcaption></figure>

### Nicht verfügbar

Ein Feld, das auf eine andere Antwort wartet, kann nicht verfügbar sein (`disabled`). Es bekommt eine graue Fläche, einen blassen Rahmen und Schrift in der Farbe für Nebentext, und die Tabulatortaste überspringt es. Der Hilfetext sagt, wann es verfügbar ist. Die WCAG nehmen nicht verfügbare Felder von den Kontrastanforderungen aus. Der Wert in einem solchen Feld erreicht trotzdem 6,5&#8239;:&#8239;1, im dunklen Modus 7,6&#8239;:&#8239;1.

Anders als beim Button nimmst du hier `disabled`, nicht `aria-disabled`: In ein Feld mit `aria-disabled` kann man trotzdem schreiben. Lässt sich das Feld erst zeigen, wenn es gebraucht wird, ist das besser: Dann muss niemand ein graues Feld lesen und verstehen.

Gibt eine Checkbox das Feld frei, macht ein Skript es verfügbar, sobald sie ausgewählt ist, und wieder nicht verfügbar, wenn jemand die Auswahl aufhebt. Das Skript prüft die Checkbox auch, wenn die Seite wieder erscheint (`pageshow`). Denn nach „Zurück“ stellt der Browser die Auswahl wieder her, ohne es der Seite zu melden.

<figure class="example"><div class="example-stage"><div class="form"><DbfCheckboxGroup legend="Gesundheitliche Angaben" optional><DbfCheckbox v-model="hasDisability">Ich habe eine Schwerbehinderung</DbfCheckbox></DbfCheckboxGroup><DbfTextField id="textfeld-gdb" model-value="" label="Grad der Behinderung" hint="Erst wenn du oben „Ich habe eine Schwerbehinderung“ auswählst, kannst du hier den Grad eintragen." :size="3" inputmode="numeric" optional :disabled="!hasDisability" /></div></div><figcaption class="example-caption">Das Feld für den Grad der Behinderung ist nicht verfügbar, bis jemand die Checkbox darüber auswählt.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus wird das Feld fast schwarz (Neutral 950), sein Rahmen grau (Neutral 400). In den Kontrastmodi von Windows nimmt das Feld die Systemfarben für Eingabefelder an. Im Fokus zeichnet der Browser seinen Rahmen dort in der Hervorhebungsfarbe. Einen Fehler erkennt man in den Kontrastmodi am Wort „Fehler:“ und an der Leiste, auch wenn die Farbe entfällt. Ein nicht verfügbares Feld nimmt dort die Systemfarbe für nicht verfügbaren Text an (`GrayText`), ein schreibgeschütztes bleibt ohne Rahmen. Im Druck bleibt der Rahmen, damit man ein ausgedrucktes Formular von Hand ausfüllen kann. Auch die Leiste bleibt, denn sie zeigt einen Fehler.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus ins Feld |
| Buchstaben- und Zifferntasten | Schreiben ins Feld |
| Eingabetaste | Schickt das Formular ab (Verhalten des Browsers) |

### Prüfen

Ein Formular prüft die Eingaben erst, wenn jemand es abschickt. Nur die Regeln für ein neues Passwort hakt ein [Password Field](/komponenten/password-field) schon beim Schreiben ab. Findet das Formular Fehler, gilt:

- Oben im Formular steht eine Übersicht der Fehler, die Error Summary, und der Fokus springt auf sie. Sie nennt jeden Fehler und verlinkt auf sein Feld. Ein Link der Übersicht setzt den Fokus ins Feld und scrollt die Seite so, dass auch die Beschriftung zu sehen ist. Wie das geht, zeigt der Abschnitt [Verhalten der Error Summary](/komponenten/error-summary#verhalten).
- Der Titel der Seite beginnt mit „Fehler:“. So hört man schon beim Laden der Seite, dass etwas nicht stimmt.
- Jedes Feld mit einem Fehler zeigt seine Fehlermeldung, mit denselben Worten wie in der Übersicht.
- Was jemand eingegeben hat, bleibt stehen, auch das Falsche. So muss niemand etwas zweimal schreiben. Nur ein Passwort schickt der Server nie zurück.
- Die Fehlermeldungen bleiben stehen, bis jemand das Formular wieder abschickt. So lange melden Screenreader das Feld als ungültig, auch wenn jemand den Fehler schon behoben hat.

Während jemand tippt oder von Feld zu Feld geht, erscheint keine Fehlermeldung. Wer sich noch vertippt oder ein Feld später ausfüllt, wird nicht unterbrochen.

### Ausfüllen leicht machen

- `autocomplete` sagt dem Browser, was ins Feld gehört, etwa `email`, `given-name`, `postal-code` oder `tel`. Der Browser kann es dann aus gespeicherten Daten ausfüllen. Das hilft allen, besonders Menschen, denen Tippen schwerfällt.
- `inputmode` wählt auf dem Smartphone die passende Tastatur: `numeric` mit Ziffern für Postleitzahlen und Mitgliedsnummern, `email` mit dem @, `tel` für Telefonnummern und `url` für Webadressen.
- Nimm dafür nicht `type="number"`, `type="email"` oder `type="url"`. Mit ihnen prüft der Browser die Eingabe selbst. Ein Feld mit `type="number"` zählt mit den Pfeiltasten und dem Mausrad hoch und runter, und aus der Postleitzahl „01067“ wird dabei „1068“. Eine unvollständige E-Mail-Adresse meldet Firefox schon beim Tippen als ungültig, auch mit `aria-invalid="false"`.
- Bei E-Mail-Adressen und Webadressen schalten `autocapitalize="none"` und `autocorrect="off"` auf dem Smartphone den großen Anfangsbuchstaben und die automatische Korrektur ab.
- `spellcheck="false"` schaltet die Rechtschreibprüfung bei Namen, E-Mail-Adressen und Nummern ab. Sonst unterstreicht der Browser sie rot, als wären sie falsch.
- Frag jede Angabe nur einmal, auch die E-Mail-Adresse. Statt sie ein zweites Mal eingeben zu lassen, zeig sie vor dem Absenden noch einmal zum Prüfen. Erfolgskriterium 3.3.7 verlangt, dass niemand dieselbe Angabe zweimal eingeben muss.
- Einfügen ist immer erlaubt, auch bei Passwörtern. Wer Daten aus einem Passwort-Manager oder einer Notiz einfügt, macht weniger Fehler.

## Barrierefreiheit

### Name, Beschreibung und Zustand

- Die Beschriftung ist ein `<label>` mit `for`, das auf die `id` des Eingabefelds zeigt. Sie wird zum zugänglichen Namen des Felds. Ein Klick auf die Beschriftung setzt den Fokus ins Feld.
- Hilfetext und Fehlermeldung sind über `aria-describedby` mit dem Feld verbunden, erst der Hilfetext, dann die Fehlermeldung. Screenreader lesen sie nach dem Namen und der Rolle des Felds vor. VoiceOver auf iPhone und iPad behandelt eine Beschreibung als Hinweis, und Hinweise kann man dort ausschalten. Ob dann auch die Fehlermeldung fehlt, ist auf einem Gerät noch zu prüfen.
- Ein Pflichtfeld hat `aria-required="true"`, und Screenreader am Computer sagen „erforderlich“. Das HTML-Attribut `required` nehmen wir nicht: Damit meldet Firefox ein leeres Pflichtfeld schon als ungültig, bevor jemand etwas eingibt, Safari je nach Version auch.
- Jedes Feld hat `aria-invalid`: `false`, solange es keinen Fehler hat, `true` nach einem Fehler. Bei `true` sagen Screenreader, dass die Eingabe ungültig ist, NVDA etwa „ungültiger Eintrag“.
- Auch andere Attribute, mit denen der Browser selbst prüft, nehmen wir nicht: `type="email"`, `type="url"`, `type="number"`, `pattern` und `minlength`. Verstößt eine Eingabe gegen ihre Regeln, meldet Firefox das Feld als ungültig, schon während jemand tippt und auch mit `aria-invalid="false"`.
- Das Wort „Fehler:“ steht sichtbar am Anfang der Fehlermeldung. So erkennt jede Person sie als Fehlermeldung, auch ohne Farbe und Symbol. Das Symbol zeichnet das CSS, Screenreader übergehen es.
- Ein schreibgeschütztes Feld (`readonly`) bleibt in der Reihenfolge der Tabulatortaste. Screenreader lesen seinen Namen, seinen Wert und seinen Hilfetext. Ein nicht verfügbares Feld (`disabled`) überspringt die Tabulatortaste. Wer die Seite mit dem Screenreader liest, findet es dennoch. Der Screenreader sagt dazu, dass es nicht verfügbar ist, und sein Hilfetext steht direkt davor. Beide Felder bekommen weder `aria-required` noch `aria-invalid`: Was niemand ändern kann, ist weder Pflicht noch falsch.
- Einen Platzhalter, also einen grauen Beispieltext im leeren Feld (`placeholder`), verwenden wir nicht. Er verschwindet, sobald jemand tippt, hat meist zu wenig Kontrast und wird nicht von allen Screenreadern vorgelesen.

### Zielgröße

Das Eingabefeld ist mindestens 48&#8239;px hoch und auch mit `size="3"` über 60&#8239;px breit. Es ist damit größer als die 44&#8239;×&#8239;44&#8239;px, die Erfolgskriterium 2.5.5 für Ziele verlangt. Ein Klick auf die Beschriftung führt ebenfalls ins Feld.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Eingabe `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Eingabe `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Hilfetext `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Hilfetext `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Fehlermeldung `red-700` auf Weiß `neutral-0` | hell | 7,5&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Fehlermeldung `red-300` auf `neutral-950` | dunkel | 9,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Wert eines nicht verfügbaren Felds `neutral-700` auf `neutral-100` | hell | 6,5&#8239;:&#8239;1 | keine (ausgenommen) |
| Wert eines nicht verfügbaren Felds `neutral-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | keine (ausgenommen) |

Die Werte beziehen sich auf den Hintergrund der Seite. Nur der Wert eines nicht verfügbaren Felds steht auf der grauen Fläche des Felds. Die Fläche eines Dialogs ist im dunklen Modus etwas heller als die Seite. Die Fehlermeldung erreicht dort 7,3&#8239;:&#8239;1. Der Rahmen in der Farbe für Fehler unterscheidet sich vom normalen Rahmen fast nur durch den Farbton. Allein würde er einen Fehler nicht zeigen. Das tun das Wort „Fehler:“, das Symbol und die Leiste, die nur bei einem Fehler erscheint. Auch Hilfetext und Fehlermeldung sind in beiden Modi fast gleich hell. Darum steht die Fehlermeldung in Semibold: So unterscheidet sie sich auch ohne Farbe vom Hilfetext.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.5 Bestimmung des Eingabezwecks, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung, 3.3.2 Beschriftungen oder Anweisungen, 3.3.3 Fehlerempfehlung, 3.3.4 Fehlervermeidung (rechtliche, finanzielle, Daten), 3.3.5 Hilfe, 3.3.6 Fehlervermeidung (alle), 3.3.7 Redundante Eingabe, 3.3.8 Barrierefreie Authentifizierung (Minimum), 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Die Beschriftung nennt, was ins Feld gehört: „E-Mail-Adresse“, „Vorname“. Eine Frage geht auch, wenn sie klarer ist: „Wie sollen wir dich ansprechen?“ Kein Doppelpunkt am Ende.
- Der Hilfetext ist ein kurzer Satz. Er wiederholt die Beschriftung nicht und enthält keinen Link. Was alle wissen müssen, um das Feld auszufüllen, gehört in die Beschriftung.
- Die Fehlermeldung nennt das Feld und sagt, was nicht stimmt und was zu tun ist (Prinzip 8). Fehlt eine Angabe, genügt die Aufforderung: „Gib deine E-Mail-Adresse ein.“ Ist das Format falsch, nennt sie die Regel und ein Beispiel: „Gib die E-Mail-Adresse mit @ ein, etwa name@example.org.“
- Keine Fehlermeldungen wie „Ungültige Eingabe“ oder „Dieses Feld ist erforderlich“: Sie sagen nicht, was zu tun ist. Keine Entschuldigung, kein Ausrufezeichen.
- Duzen wie im ganzen Auftritt.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Beschriftung über dem Feld, immer sichtbar | Platzhalter statt Beschriftung, der beim Tippen verschwindet |
| „Gib deine E-Mail-Adresse ein.“ | „Ungültige Eingabe“ |
| Ein Feld für die Postleitzahl mit Platz für fünf Ziffern (`size="5"`) | Jedes Feld so breit wie die Seite |
| `inputmode="numeric"` für Postleitzahlen und Mitgliedsnummern | `type="number"`, das Zahlen hoch- und runterzählt |
| `inputmode="email"` für E-Mail-Adressen | `type="email"`, mit dem Firefox eine E-Mail-Adresse schon beim Tippen als ungültig meldet |
| Ein schreibgeschütztes Feld (`readonly`) für einen Wert, den man hier nicht ändern kann, mit einem Hilfetext, der sagt, warum | Ein graues Feld mit `disabled` für einen Wert, den man lesen soll |
| Ein Feld erst zeigen, wenn es gebraucht wird | Ein nicht verfügbares Feld ohne Grund |
| Einfügen erlauben, auch bei Passwörtern | Einfügen sperren |
| Die E-Mail-Adresse einmal erfragen und vor dem Absenden zum Prüfen zeigen | Die E-Mail-Adresse ein zweites Mal eingeben lassen |
| `aria-required="true"` an Pflichtfeldern | `required`, mit dem Browser ein leeres Feld als ungültig melden |
| Prüfen, wenn jemand das Formular abschickt | Fehler zeigen, während jemand noch tippt |
| Ein Formular auf dem Hintergrund der Seite | Ein Formular auf einem Band oder in einer Notice |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.form` | Die Felder eines Formulars untereinander, 32&#8239;px voneinander entfernt. Ein [`.kicker`](/digital/bausteine#dachzeile-kicker) darin steht 12&#8239;px über dem Titel, zu dem er gehört. |
| `.form-section` | Ein Abschnitt eines längeren Formulars auf einem `<fieldset>`, 64&#8239;px vom vorigen entfernt |
| `.form-section-title` | Die Überschrift des Abschnitts auf seiner `<legend>`. Sie sagt, ob seine Angaben Pflicht oder freiwillig sind. In einem Formular in Schritten enthält sie die `<h1>` (siehe [Eine Frage mit mehreren Feldern](/layouts/formular-in-schritten#html-mehrere-felder)). |
| `.field` | Das ganze Feld: Beschriftung, Hilfetext, Fehlermeldung und Eingabefeld |
| `.field-label` | Die Beschriftung auf einem `<label>`. Auf einer Seite, die nur eine Frage stellt, steht es in der `<h1>` (siehe [Eine Frage mit einem Feld](/layouts/formular-in-schritten#html-frage)). |
| `.field-optional` | „(freiwillig)“ in der Beschriftung, in Regular |
| `.field-hint` | Der Hilfetext, in der Farbe für Nebentext |
| `.field-error` | Die Fehlermeldung mit dem Symbol „Fehler“. Sie beginnt mit dem Wort „Fehler:“. |
| `.field-input` | Das Eingabefeld auf einem `<input>` |
| `.identifier` | Zusätzlich auf dem Eingabefeld für eine Kennung wie eine Mitgliedsnummer: Ziffern gleicher Breite und eine Null mit Schrägstrich |
| `size` | Breite des Eingabefelds in Zeichen |
| `aria-required` | `true` an Pflichtfeldern |
| `aria-invalid` | `false` ohne Fehler, `true` nach einem Fehler: Rahmen und Leiste in der Farbe für Fehler |
| `aria-describedby` | Verbindet Hilfetext und Fehlermeldung mit dem Eingabefeld |
| `readonly` | Schreibgeschützt: Das Feld sieht aus wie Text. Immer mit einem Hilfetext, der sagt, warum. |
| `disabled` | Nicht verfügbar: graue Fläche, blasser Rahmen, Schrift in der Farbe für Nebentext. Immer mit einem Hilfetext, der sagt, warum. |

```html
<form
  class="form"
  action="/mitgliedsantrag"
  method="post"
  novalidate>
  <!-- Nach einer Prüfung mit Fehler -->
  <div class="field">
    <label class="field-label" for="email">
      E-Mail-Adresse
    </label>
    <p class="field-hint" id="email-hint">
      Über diese Adresse erreichen wir dich
      zu deinem Antrag.
    </p>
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
      aria-describedby="email-hint email-error">
  </div>

  <!-- Ein Abschnitt mit einem freiwilligen Feld -->
  <fieldset class="form-section">
    <legend class="form-section-title">
      Anschrift (Pflichtangaben)
    </legend>
    <div class="field">
      <label class="field-label" for="strasse">
        Straße und Hausnummer
      </label>
      <input
        class="field-input"
        id="strasse"
        name="strasse"
        autocomplete="address-line1"
        spellcheck="false"
        aria-required="true"
        aria-invalid="false">
    </div>
    <div class="field">
      <label class="field-label" for="adresszusatz">
        Adresszusatz
        <span class="field-optional">(freiwillig)</span>
      </label>
      <p class="field-hint" id="adresszusatz-hint">
        Etwa „Hinterhaus“ oder „bei Müller“.
      </p>
      <input
        class="field-input"
        id="adresszusatz"
        name="adresszusatz"
        autocomplete="address-line2"
        spellcheck="false"
        aria-invalid="false"
        aria-describedby="adresszusatz-hint">
    </div>

    <!-- So breit wie die Antwort -->
    <div class="field">
      <label class="field-label" for="plz">
        Postleitzahl
      </label>
      <input
        class="field-input"
        id="plz"
        name="plz"
        size="5"
        inputmode="numeric"
        autocomplete="postal-code"
        spellcheck="false"
        aria-required="true"
        aria-invalid="false">
    </div>
  </fieldset>

  <button type="submit" class="button">
    Antrag absenden
  </button>
</form>
```

Das Formular bekommt `novalidate`. Dann prüft der Browser beim Absenden nicht, und das Formular zeigt seine Fehler selbst. In `action` steht eine Adresse ohne `#`. Sonst bekommt die Error Summary nach einem Fehler nicht immer den Fokus (siehe [Fokus auf die Error Summary setzen](/komponenten/error-summary#fokus-setzen)).

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfTextField`

```vue-html
<DbfTextField
  v-model="email"
  label="E-Mail-Adresse"
  hint="Über diese Adresse erreichen wir dich zu deinem Antrag."
  :error="errors.email"
  inputmode="email"
  autocomplete="email" />

<DbfTextField
  :model-value="member.number"
  label="Mitgliedsnummer"
  hint="Die Nummer vergibt der Verein."
  class="identifier"
  :size="5"
  readonly />

<DbfTextField
  v-model="degree"
  label="Grad der Behinderung"
  hint="Erst wenn du oben „Ich habe eine …"
  inputmode="numeric"
  :size="3"
  optional
  :disabled="!severeDisability" />
```

```ts
defineOptions({ inheritAttrs: false })

const {
  label,
  hint,
  error,
  optional = false,
  asPageTitle = false,
  readonly = false,
  disabled = false,
  inputmode = 'text',
  size,
} = defineProps<{
  label: string
  hint?: string
  error?: string
  optional?: boolean
  asPageTitle?: boolean
  readonly?: boolean
  disabled?: boolean
  inputmode?: 'text' | 'email' | 'tel' | 'url' | 'numeric'
  size?: number
}>()

const value = defineModel<string>({ required: true })
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop | `string` | – | Pflicht. Die Beschriftung |
| `hint` | Prop | `string` | – | Der Hilfetext |
| `error` | Prop | `string` | – | Die Fehlermeldung ohne das Wort „Fehler:“, das die Komponente davorsetzt. Ist sie gesetzt, bekommt das Eingabefeld `aria-invalid="true"`, sonst `aria-invalid="false"`. |
| `optional` | Prop | `boolean` | `false` | Setzt „(freiwillig)“ in die Beschriftung. Ohne `optional` bekommt das Feld `aria-required="true"`. |
| `asPageTitle` | Prop | `boolean` | `false` | Setzt die Beschriftung in eine `<h1>`. Nur auf einer Seite, die allein diese Frage stellt (siehe [Eine Seite mit einer Frage](/layouts/formular-in-schritten#eine-frage)). |
| `readonly` | Prop | `boolean` | `false` | [Schreibgeschützt](#schreibgeschützt): Das Feld sieht aus wie Text. Nur mit `hint`, der sagt, warum; fehlt er, warnt die Komponente beim Entwickeln. |
| `disabled` | Prop | `boolean` | `false` | [Nicht verfügbar](#nicht-verfügbar). Nur mit `hint`, der sagt, warum; fehlt er, warnt die Komponente beim Entwickeln. Mit `readonly` oder `disabled` bekommt das Feld weder `aria-required` noch `aria-invalid`. |
| `inputmode` | Prop | `'text' \| 'email' \| 'tel' \| 'url' \| 'numeric'` | `'text'` | Art der Eingabe; sie wählt auf dem Smartphone die Tastatur. Das Eingabefeld bleibt ein einfaches Feld für Text, das der Browser nicht prüft. Bei `email` und `url` setzt die Komponente auch `autocapitalize="none"`, `autocorrect="off"` und `spellcheck="false"`. |
| `size` | Prop | `number` | – | Breite in Zeichen, für Antworten mit bekannter Länge |
| `v-model` | Model | `string` | – | Pflicht. Der Text im Feld |

Die Komponente vergibt die `id` des Eingabefelds selbst (`useId()`) und verbindet Beschriftung, Hilfetext und Fehlermeldung damit. Gibst du dem Feld eine `id`, nimmt die Komponente diese: Auf sie verlinkt die Error Summary. Weitere Attribute wie `name`, `autocomplete` und `spellcheck` gibt die Komponente an das `<input>` weiter, nicht an das äußere Element. Das gilt auch für eine Klasse wie `identifier`. Einen Prop `placeholder` gibt es bewusst nicht. Für Passwörter gibt es [`DbfPasswordField`](/komponenten/password-field#schnittstelle-vue-und-nuxt), für Codes aus Ziffern [`DbfCodeField`](/komponenten/code-field#schnittstelle-vue-und-nuxt).

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfTextField(
    state: TextFieldState,
    label: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    error: String? = null,
    optional: Boolean = false,
    readOnly: Boolean = false,
    enabled: Boolean = true,
    keyboardOptions: KeyboardOptions =
        KeyboardOptions.Default,
)
```

```kotlin
val email = rememberTextFieldState()

DbfTextField(
    state = email,
    label = "E-Mail-Adresse",
    hint = "Über diese Adresse erreichen wir dich zu deinem Antrag.",
    error = model.emailError,
    keyboardOptions = KeyboardOptions(
        keyboardType = KeyboardType.Email,
        autoCorrectEnabled = false,
    ),
    modifier = Modifier.semantics {
        contentType = ContentType.EmailAddress
    },
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/text-field_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/text-field_light.png" alt="Zwei Text Fields, das zweite mit einer Fehlermeldung" width="360" height="424"></picture></div><figcaption class="example-caption">Ein Text Field in einer Android-App, mit Hilfetext und nach einer Prüfung.</figcaption></figure>

- Grundlage ist `BasicTextField` mit `TextFieldState`. Darauf baut auch `OutlinedTextField` aus Material&nbsp;3 auf, aber die Stärke seines Rahmens lässt sich nicht einstellen. Die Beschriftung steht über dem Feld, nie als Platzhalter darin. Sie ist so groß wie der Fließtext und steht in Semibold, wie im Web.
- Hilfetext und Fehlermeldung stehen wie im Web über dem Feld, unter der Beschriftung. Unter dem Feld, wo Material sie vorsieht, könnte die Bildschirmtastatur sie verdecken. Alle drei gehören zum `decorator` des Felds. Darum führt auch ein Fingertipp auf die Beschriftung ins Feld. Die Fehlermeldung beginnt mit dem Symbol „Fehler“ und dem Wort „Fehler:“.
- Bei einem Fehler setzt die Komponente `Modifier.semantics { error(error) }`. So sagt TalkBack die Fehlermeldung als Fehler an. Ihren sichtbaren Text blendet die Komponente für TalkBack aus (`Modifier.clearAndSetSemantics {}`), damit TalkBack ihn nicht zweimal vorliest. Wie TalkBack Beschriftung und Hilfetext vorliest, ist auf einem Gerät noch zu prüfen.
- Ohne `optional` ist das Feld ein Pflichtfeld. Android kennt seit Version&nbsp;16 eine Eigenschaft für Pflichtfelder (`AccessibilityNodeInfo.setFieldRequired`), die Semantik von Compose bietet sie aber noch nicht an. Bis dahin zeigt nur „(freiwillig)“ den Unterschied.
- Der Rahmen ist 2&#8239;dp stark (`DbfTokens.Sizes.borderControl`), die Ecken sind nicht gerundet (`DbfTokens.Sizes.radiusControl`, 0&#8239;dp). Die Farben kommen aus den Rollen, etwa `DbfTokens.LightRoles.borderControl` und `DbfTokens.LightRoles.error`.
- Das Feld ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`). Die Schrift ist in `sp` gesetzt und wächst bis 200&#8239;%.
- `contentType` sagt dem automatischen Ausfüllen von Android, was ins Feld gehört, wie `autocomplete` im Web.
- Mit `readOnly = true` ist das Feld schreibgeschützt, wie im Web: ohne Rahmen und ohne Fläche, der Wert in der Textfarbe. Man erreicht es weiterhin, etwa mit einer Tastatur, und kann den Wert markieren und kopieren. Wie TalkBack es ansagt, ist auf einem Gerät noch zu prüfen. Mit `enabled = false` ist das Feld nicht verfügbar: Die Komponente nimmt dann die Farben `surfaceDisabled`, `borderDisabled` und `textDisabled`, nicht die halb durchsichtigen Farben von Material. In beiden Fällen sagt der Hilfetext, warum.

## Schnittstelle: SwiftUI

```swift
DbfTextField(
    "E-Mail-Adresse",
    text: $model.email,
    hint: "Über diese Adresse erreichen wir dich zu deinem Antrag.",
    error: model.emailError
)
.textContentType(.emailAddress)
.keyboardType(.emailAddress)
.textInputAutocapitalization(.never)
.autocorrectionDisabled()
```

```swift
public struct DbfTextField: View {
    public init(
        _ label: LocalizedStringKey,
        text: Binding<String>,
        hint: LocalizedStringKey? = nil,
        error: String? = nil,
        isOptional: Bool = false,
        isReadOnly: Bool = false
    )
}
```

- Beschriftung, Hilfetext und Fehlermeldung stehen über dem Feld, wie im Web. Das Feld selbst ist ein `TextField` ohne Platzhalter, mit einem Rahmen von 2&#8239;pt (`DbfTokens.Sizes.borderControl`) und Ecken ohne Rundung (`DbfTokens.Sizes.radiusControl`, 0&#8239;pt).
- VoiceOver liest alles am Feld vor: Die Beschriftung ist das `accessibilityLabel`, bei einem Fehler gefolgt von „Fehler:“ und der Fehlermeldung. Der Hilfetext ist der `accessibilityHint`. Die sichtbaren Texte darüber sind für VoiceOver ausgeblendet, damit VoiceOver nichts doppelt vorliest. Wer mit dem Finger über den Bildschirm fährt, hört auf diesen Texten deshalb nichts. Ob die Komponente Texte und Feld besser zu einem Element zusammenfasst, ist auf einem Gerät noch zu prüfen.
- `accessibilityInputLabels` enthält nur die Beschriftung. Wer mit der Sprachsteuerung arbeitet, nennt das Feld bei seinem sichtbaren Namen (2.5.3).
- Wer die Hinweise von VoiceOver ausgeschaltet hat, hört den Hilfetext nicht. Was alle wissen müssen, gehört deshalb in die Beschriftung.
- Ohne `isOptional` ist das Feld ein Pflichtfeld. Eine Eigenschaft, mit der VoiceOver ein Feld als erforderlich ansagt, bietet SwiftUI nicht. Darum zeigt nur „(freiwillig)“ den Unterschied.
- Das Feld ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.
- `textContentType` sagt dem automatischen Ausfüllen von iOS, was ins Feld gehört, wie `autocomplete` im Web.
- Mit `isReadOnly: true` zeigt die Komponente den Wert als Text (`Text` mit `.textSelection(.enabled)`), unter Beschriftung und Hilfetext wie im Web. Einen schreibgeschützten Zustand hat `TextField` nicht. Die Komponente fasst Beschriftung und Wert für VoiceOver zu einem Element zusammen, und man kann den Wert kopieren. Nicht verfügbar wird das Feld mit `.disabled(true)`, wie jede Ansicht in SwiftUI. Die Komponente liest das aus der Umgebung (`isEnabled`) und setzt die Farben `surfaceDisabled`, `borderDisabled` und `textDisabled`. In beiden Fällen sagt der Hilfetext, warum.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text`, `--dbf-color-role-background` | Schrift und Fläche des Eingabefelds |
| `--dbf-color-role-border-control` | Rahmen des Eingabefelds |
| `--dbf-color-role-text-muted` | Hilfetext |
| `--dbf-color-role-surface-disabled`, `--dbf-color-role-border-disabled`, `--dbf-color-role-text-disabled` | Fläche, Rahmen und Wert eines nicht verfügbaren Felds |
| `--dbf-color-role-error` | Fehlermeldung, Symbol, Rahmen und Leiste bei einem Fehler |
| `--dbf-text-size-body` | Schrift im Feld, 18&#8239;px |
| `--dbf-border-control`, `--dbf-radius-control` | Rahmen von 2&#8239;px, Ecken ohne Rundung |
| `--dbf-border-accent` | Leiste von 4&#8239;px |
| `--dbf-icon-scale-default`, `icon-status-error` | Größe und Form des Symbols „Fehler“ |
| `--dbf-text-measure-reading` (über `max-w-reading`) | Größte Breite |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Fokusrahmen |
| `--dbf-focus-outline`, `--dbf-focus-halo`, `--dbf-focus-gap` | Stärke von Fokuslinie und Fokussaum, Abstand der Linie in den Kontrastmodi |
| `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindesthöhe in den Apps |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Button](/komponenten/button) – schickt das Formular ab
- [Notice](/komponenten/notice){lang=en} – meldet, ob das Absenden geklappt hat
- [Error Summary](/komponenten/error-summary){lang=en} – nennt oben im Formular alle Fehler und verlinkt auf ihre Felder
- [Text Area](/komponenten/text-area){lang=en} – für längere Texte, etwa eine Nachricht
- [Password Field](/komponenten/password-field){lang=en} – für ein Passwort
- [Code Field](/komponenten/code-field){lang=en} – für einen Code aus Ziffern
- [Checkbox](/komponenten/checkbox) und [Radio Button](/komponenten/radio-button){lang=en} – für eine Auswahl aus wenigen Möglichkeiten
- [Dropdown](/komponenten/dropdown) – für eine Auswahl aus einer längeren Liste
- [Selection List](/komponenten/selection-list){lang=en} – für mehr als etwa 15 Möglichkeiten, mit einer Suche
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Text input](https://design-system.service.gov.uk/components/text-input/){lang=en}.
- GOV.UK Design System (2026): [Error message](https://design-system.service.gov.uk/components/error-message/){lang=en}.
- GOV.UK Design System (2026): [Recover from validation errors](https://design-system.service.gov.uk/patterns/validation/){lang=en}.
- GOV.UK Design System (2026): [Question pages](https://design-system.service.gov.uk/patterns/question-pages/){lang=en}, Abschnitt <span lang="en">When to use this pattern</span>.
- Budiu (2019): [Marking Required Fields in Forms](https://www.nngroup.com/articles/required-fields/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Wroblewski (2009): [Inline Validation in Web Forms](https://alistapart.com/article/inline-validation-in-web-forms/){lang=en}. <span lang="en">A List Apart</span>.
- O’Hara (2019): [Required attribute requirements](https://vispero.com/resources/required-attribute-requirements/){lang=en}. <span lang="en">Vispero</span>, überarbeitet 2026.
- Mozilla (2026): [Bug 2102108: Implement HTML-AAM spec changes for required attribute aria-invalid mapping](https://bugzilla.mozilla.org/show_bug.cgi?id=2102108){lang=en}.
- WebKit (2026): [Bug 334642: AX: implement HTML-AAM spec changes for required attribute aria-invalid mapping](https://bugs.webkit.org/show_bug.cgi?id=334642){lang=en}.
- W3C (2026): [H71: Providing a description for groups of form controls using fieldset and legend elements](https://www.w3.org/WAI/WCAG22/Techniques/html/H71){lang=en}. Technik zu den WCAG.
- Roselli (2024): [Avoid Read-only Controls](https://adrianroselli.com/2024/11/avoid-read-only-controls.html){lang=en} – wie Browser und Screenreader schreibgeschützte Felder zeigen und ansagen.
- IBM Carbon Design System (2026): [Read-only states](https://carbondesignsystem.com/patterns/read-only-states-pattern/){lang=en} und [Disabled states](https://carbondesignsystem.com/patterns/disabled-states/){lang=en}.
- GOV.UK Frontend (2023): [Release v4.6.0](https://github.com/alphagov/govuk-frontend/releases/tag/v4.6.0){lang=en} – nicht verfügbare Bedienelemente haben wenig Kontrast und verwirren manche Menschen.
- Coyier (2021): [16px or Larger Text Prevents iOS Form Zoom](https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/){lang=en}. <span lang="en">CSS-Tricks</span>.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 1.3.5 [Identify Input Purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.3.1 [Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.3.7 [Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html){lang=en}.
- Google (2026): [KeyboardOptions](https://developer.android.com/reference/kotlin/androidx/compose/foundation/text/KeyboardOptions){lang=en} und [SemanticsPropertyReceiver](https://developer.android.com/reference/kotlin/androidx/compose/ui/semantics/SemanticsPropertyReceiver){lang=en}, `error` und `contentType`.
- Google (2026): [AccessibilityNodeInfo](https://developer.android.com/reference/android/view/accessibility/AccessibilityNodeInfo){lang=en}, `setFieldRequired`, seit API-Level&nbsp;36.
