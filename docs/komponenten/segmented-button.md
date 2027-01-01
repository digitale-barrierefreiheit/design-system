---
title: Segmented Button
description: Ein Segmented Button sieht aus wie ein Button aus mehreren Teilen. Du wählst damit eine von wenigen Möglichkeiten. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Segmented Button</span>

<p class="lead">Ein Segmented Button sieht aus wie ein Button, der aus zwei bis vier Teilen besteht, den Segmenten. Du wählst damit eine von wenigen Möglichkeiten, etwa eine Ansicht als Liste oder als Kalender.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><DbfSegmentedButton model-value="liste" legend="Termine zeigen als"><DbfSegment value="liste">Liste</DbfSegment><DbfSegment value="kalender">Kalender</DbfSegment></DbfSegmentedButton></div><figcaption class="example-caption">Ein Segmented Button mit zwei Segmenten und Gruppenbeschriftung. „Liste“ ist gewählt.</figcaption></figure>

## Wann verwenden

- Nimm einen Segmented Button, wenn genau eine von zwei bis vier kurzen Möglichkeiten gilt, und zwar sofort. Beispiele sind eine Ansicht als Liste oder Kalender und ein Zeitraum: Tag, Woche oder Monat.
- In einem Formular nimmst du ihn für eine Frage mit zwei bis vier kurzen Antworten, von denen genau eine zutrifft (siehe [In einem Formular](#in-einem-formular)).

## Wann nicht verwenden

- Können mehrere Möglichkeiten zugleich gelten, nimmst du [Toggle Buttons](/komponenten/toggle-button). Für „an“ und „aus“ nimmst du einen einzelnen.
- Für fünf oder sechs Möglichkeiten und für lange Beschriftungen nimmst du [Radio Buttons](/komponenten/radio-button), ebenso für Antworten mit einem Hilfetext. Für mehr als sechs nimmst du ein [Dropdown](/komponenten/dropdown).
- Führt die Wahl auf eine andere Seite, nimmst du einen [Link](/komponenten/link). Für Abschnitte einer Seite, zwischen denen man wechselt, nimmst du [Tabs](/komponenten/tabs). Nur iOS-Apps nehmen auch dafür Segmente (siehe [Tabs in iOS-Apps](/komponenten/tabs#in-ios-apps)).
- Löst ein Klick eine Aktion aus, etwa „Speichern“ oder „Senden“, nimmst du einen [Button](/komponenten/button).

## Anatomie

<figure class="example"><div class="example-stage"><DbfSegmentedButton model-value="woche" legend="Zeitraum"><DbfSegment value="tag">Tag</DbfSegment><DbfSegment value="woche">Woche</DbfSegment><DbfSegment value="monat">Monat</DbfSegment></DbfSegmentedButton></div><figcaption class="example-caption">Drei Segmente mit der Gruppenbeschriftung „Zeitraum“. „Woche“ ist gewählt und zeigt ein Häkchen.</figcaption></figure>

1. Gruppenbeschriftung (<span lang="en">legend</span>): nennt, was man wählt, etwa „Termine zeigen als“. Sie steht in Semibold über den Segmenten. Ist aus dem Zusammenhang klar, worum es geht, steht sie nur als versteckter Text da, den Screenreader vorlesen. In einem [Ribbon](/komponenten/ribbon) sieht man sie immer, in normaler Schrift wie die Namen der anderen Gruppen.
2. Segment (<span lang="en">segment</span>): eine Möglichkeit. Es hat einen Rahmen von 2&#8239;px. Gewählt bekommt es eine Fläche im Blau der Buttons, direkt im Rahmen.
3. Trennlinie (<span lang="en">divider</span>): der Rahmen zwischen zwei Segmenten, ebenfalls 2&#8239;px breit. Die Segmente stoßen aneinander, und nur die beiden äußeren Enden des Segmented Buttons sind abgerundet.
4. Beschriftung (<span lang="en">label</span>): nennt die Möglichkeit. Sie steht in Semibold, wie bei Buttons.
5. Symbol (<span lang="en">icon</span>), optional: steht vor der Beschriftung. Es bleibt stehen, wenn das Segment gewählt ist.
6. Häkchen (<span lang="en">check mark</span>), nur ohne Symbol: steht vor der Beschriftung des gewählten Segments, wie in einer ausgewählten Checkbox. Du kannst es weglassen (siehe [Mit oder ohne Häkchen](#mit-oder-ohne-hakchen)).

In HTML ist jedes Segment ein Radio Button, der wie ein Stück eines Buttons aussieht. Die Form des Segmented Buttons ist abgeleitet aus einem Button „Zurück“ und einem Button „Weiter“, verbunden durch eckige Teile.

## Varianten

### Mit Symbol

Vor der Beschriftung kann ein Symbol stehen, wie bei einem [Button mit Symbol](/komponenten/button#mit-symbol). Es kommt aus der [Liste aller Symbole](/marke/symbole#alle-symbole), hat `aria-hidden="true"` und die Farbe der Beschriftung.

<figure class="example"><div class="example-stage"><DbfSegmentedButton model-value="datum" legend="Termine sortieren nach"><DbfSegment value="datum" icon="date">Datum</DbfSegment><DbfSegment value="ort" icon="location">Ort</DbfSegment></DbfSegmentedButton></div><figcaption class="example-caption">Zwei Segmente mit Symbol und Wort. „Datum“ ist gewählt und behält sein Symbol. In einer sehr schmalen Zeile fehlen die Symbole.</figcaption></figure>

Ist das Segment gewählt, bleibt sein Symbol an seinem Platz. Die Fläche sagt, dass es gewählt ist; ein Häkchen bekommt es nicht.

Alle Segmente eines Segmented Buttons sind gleich gebaut: Entweder haben alle ein Symbol oder keines. Hat ein einzelnes Segment kein Symbol, sieht es aus, als gehöre es nicht dazu.

### Mit oder ohne Häkchen

Ohne Symbol zeigt das gewählte Segment ein Häkchen vor seinem Wort. Es sagt ausdrücklich, was gewählt ist. Du kannst es weglassen, wenn eine Leiste ruhiger wirken soll. Dann zeigt nur die Fläche, was gewählt ist, und die Wörter bleiben beim Wählen an ihrem Platz.

<figure class="example"><div class="example-stage"><DbfSegmentedButton model-value="liste" legend="Termine zeigen als" hide-check-mark><DbfSegment value="liste">Liste</DbfSegment><DbfSegment value="kalender">Kalender</DbfSegment></DbfSegmentedButton></div><figcaption class="example-caption">„Liste“ ist gewählt. Das Häkchen ist hier weggelassen.<span class="example-with-more-contrast"> Du hast mehr Kontrast eingestellt, deshalb siehst du es trotzdem.</span></figcaption></figure>

Soll kein Häkchen erscheinen, gibst du dem Segmented Button die Zusatzklasse `.segmented-button-without-check-mark`. Halte es auf einer Seite einheitlich: Entweder zeigen dort alle Toggle Buttons und Segmented Buttons ohne Symbol das Häkchen, oder keiner zeigt es (siehe [Toggle Buttons mit oder ohne Häkchen](/komponenten/toggle-button#mit-oder-ohne-hakchen)).

Wer mehr Kontrast eingestellt hat, sieht das Häkchen immer, auch wenn du es weglässt. Lässt du das Häkchen weg, ist jedes Segment ohne Symbol für diese Menschen 24&#8239;px breiter als für alle anderen.

### Gleich breite Segmente

Jedes Segment ist so breit wie sein Wort. Du kannst auch festlegen, dass alle so breit sind wie das breiteste. Das wirkt ruhiger, wenn die Wörter verschieden lang sind, und auch das kürzeste Wort bekommt eine große Trefferfläche. Dafür braucht der Segmented Button mehr Platz.

<figure class="example"><div class="example-stage"><div class="stack"><DbfSegmentedButton model-value="woche" legend="Zeitraum (Standard)"><DbfSegment value="tag">Tag</DbfSegment><DbfSegment value="woche">Woche</DbfSegment><DbfSegment value="monat">Monat</DbfSegment></DbfSegmentedButton><DbfSegmentedButton model-value="woche" legend="Zeitraum (gleich breite Segmente)" equal-width><DbfSegment value="tag">Tag</DbfSegment><DbfSegment value="woche">Woche</DbfSegment><DbfSegment value="monat">Monat</DbfSegment></DbfSegmentedButton></div></div><figcaption class="example-caption">Nebeneinander sind die Segmente oben so breit wie ihr Wort, unten alle gleich breit. Auf schmalen Bildschirmen stehen sie untereinander.</figcaption></figure>

Für gleich breite Segmente setzt du ein Element mit der Klasse `.segmented-button-equal` um sie, innerhalb des Segmented Buttons. Reicht die Zeile nicht für alle Wörter, brechen sie in ihrem Segment um. Wird der Platz noch knapper, rücken auch gleich breite Segmente untereinander.

### Nur Symbole

Ohne Wort versteht man nur wenige Symbole, etwa „Schließen“ und „Suchen“ (siehe [Symbole ohne Wort](/marke/symbole#symbole-ohne-wort)). Ein Segmented Button nur mit Symbolen ist deshalb eine Ausnahme. Bisher gibt es eine: den [Umschalter für den hellen und dunklen Modus](/komponenten/header#umschalter-fur-den-hellen-und-dunklen-modus), für jede Website des Vereins, die beide Modi hat. In diesem Handbuch steht der Umschalter oben auf jeder Seite. Brauchst du eine weitere Ausnahme, frag vorher den Verein.

Ohne sichtbare Wörter stehen die Namen der Segmente als versteckter Text in den Labels. Ein [Tooltip](/komponenten/tooltip) zeigt den Namen eines Segments, wenn der Zeiger auf ihm ruht oder der Fokus dort liegt.

### In einem Formular

In einem Formular kannst du mit einem Segmented Button eine Frage stellen, auf die es nur wenige kurze Antworten gibt. Er steht dort in einer Gruppe wie [Radio Buttons](/komponenten/radio-button): mit der Frage als Gruppenbeschriftung, mit Hilfetext, Fehlermeldung und dem Zusatz „(freiwillig)“.

<figure class="example"><div class="example-stage"><DbfRadioGroup legend="Wie sollen wir dir antworten?"><DbfSegmentedButton><DbfSegment value="email" icon="mail">E-Mail</DbfSegment><DbfSegment value="telefon" icon="phone">Telefon</DbfSegment></DbfSegmentedButton></DbfRadioGroup></div><figcaption class="example-caption">Eine Frage in einem Formular. Am Anfang ist keine Antwort gewählt.</figcaption></figure>

<figure class="example"><div class="example-stage"><DbfRadioGroup legend="Wie sollen wir dir antworten?" error="Wähle aus, wie wir dir antworten sollen."><DbfSegmentedButton><DbfSegment value="email" icon="mail">E-Mail</DbfSegment><DbfSegment value="telefon" icon="phone">Telefon</DbfSegment></DbfSegmentedButton></DbfRadioGroup></div><figcaption class="example-caption">Dieselbe Frage nach einer Prüfung: Weil eine Antwort fehlt, stehen Leiste und Fehlermeldung an der Gruppe.</figcaption></figure>

- Nimm einen Segmented Button nur für zwei bis vier Antworten von ein oder zwei Wörtern ohne Hilfetext, sonst Radio Buttons.
- Stell ähnliche Fragen in einem Formular auf dieselbe Art: alle mit Segmented Buttons oder alle mit Radio Buttons.
- Am Anfang ist keine Antwort gewählt, wie bei jeder Frage. Außerhalb eines Formulars ist dagegen immer ein Segment gewählt, denn dort gilt immer eine Möglichkeit.
- Die Antwort gilt erst, wenn man das Formular abschickt, nicht sofort wie sonst bei einem Segmented Button.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe | mindestens 44&#8239;px (2,75&#8239;rem), sie wächst mit der Schrift |
| Breite eines Segments | so breit wie die Beschriftung und der Innenabstand, mindestens 46&#8239;px: 44&#8239;px und die Trennlinie. Beim letzten Segment sind es mindestens 44&#8239;px. Auf Wunsch sind alle so breit wie das breiteste. |
| Innenabstand am Anfang und am Ende | je 16&#8239;px. Zeigt das Segment ein Häkchen, wenn es gewählt ist, sind es sonst je 28&#8239;px. Der Platz des Häkchens verteilt sich dann auf beide Seiten. |
| Innenabstand oben und unten | 8&#8239;px, damit umbrochene Wörter den Rahmen nicht berühren |
| Symbol | 1,25&#8209;mal so groß wie die Schrift, 8&#8239;px vor der Beschriftung, wie bei Buttons |
| Häkchen | 12&#8239;px breit, 3&#8239;px dick, mit so viel Platz wie ein Symbol (siehe [Größen und Abstände des Toggle Buttons](/komponenten/toggle-button#großen-und-abstande)) |
| Rahmen und Trennlinien | 2&#8239;px, unter dem Mauszeiger 4&#8239;px, nach innen |
| Rundung | ein Halbkreis an den beiden äußeren Enden, wie bei Buttons |
| Abstand zwischen den Segmenten | keiner, sie stoßen aneinander |
| Abstand unter der Gruppenbeschriftung, in einem Formular auch unter Hilfetext und Fehlermeldung | 8&#8239;px |
| Abstand zwischen dem Segmented Button und dem Hilfetext darunter | 8&#8239;px |
| Schrift | so groß wie der Fließtext, 18&#8239;px, in Semibold, wie bei Buttons |

Ein Segment bleibt gleich breit, ob es gewählt ist oder nicht. So verschiebt sich beim Wählen nichts.

### Wenig Platz

Ein Segmented Button mit Wörtern steht in einer eigenen Zeile, wie ein Feld eines Formulars. Nur in einer [Toolbar](/komponenten/toolbar) steht er neben anderen Buttons, solange dort genug Platz ist. Wird die Zeile zu schmal, etwa bei 200&#8239;% Textgröße auf einem Smartphone, stehen die Segmente untereinander, jedes so breit wie die Zeile. Abgerundet sind dann das obere Ende des ersten und das untere Ende des letzten Segments. Ohne diese Regel würden die Segmente schmaler, bis ihre Wörter zwischen den Buchstaben umbrechen.

Die Segmente rücken untereinander, wenn der Segmented Button schmaler ist als 10&#8239;rem je Segment, mit Symbolen 10,5&#8239;rem. Das reicht für ein Wort wie „Kalender“ oder „Mittwoch“, auch wenn jemand die Abstände zwischen Buchstaben und Wörtern vergrößert hat (Erfolgskriterium 1.4.12). Bei zwei Segmenten ohne Symbol sind das 20&#8239;rem, also 320&#8239;px bei normaler Textgröße und 640&#8239;px bei 200&#8239;%.

Untereinander stehen die Wörter am Anfang ihres Segments, wie in einer Liste. Vor jedem Wort ist Platz für das Häkchen, oder dort steht das Symbol. So stehen die Wörter in einer Spalte, und kein Wort verschiebt sich beim Wählen. Lässt du das Häkchen weg, bleibt kein Platz dafür frei.

Ist der Segmented Button schmaler als 10&#8239;rem, rücken Häkchen und Wörter näher an den Rand, wie bei [Cards](/komponenten/card), und das Häkchen wird ein Drittel kleiner. Symbole fallen dort weg: Das Wort allein genügt.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column demo-column-segments-three"><p class="demo-column-measure">Unter 30&#8239;rem</p><DbfSegmentedButton model-value="woche" legend="Zeitraum"><DbfSegment value="tag">Tag</DbfSegment><DbfSegment value="woche">Woche</DbfSegment><DbfSegment value="monat">Monat</DbfSegment></DbfSegmentedButton></div><div class="demo-column demo-column-segments-symbol-two"><p class="demo-column-measure">Unter 21&#8239;rem</p><DbfSegmentedButton model-value="datum" legend="Termine sortieren nach"><DbfSegment value="datum" icon="date">Datum</DbfSegment><DbfSegment value="ort" icon="location">Ort</DbfSegment></DbfSegmentedButton></div><div class="demo-column demo-column-narrowest"><p class="demo-column-measure">Unter 10&#8239;rem</p><DbfSegmentedButton model-value="datum" legend="Sortieren nach"><DbfSegment value="datum" icon="date">Datum</DbfSegment><DbfSegment value="ort" icon="location">Ort</DbfSegment></DbfSegmentedButton></div></div></div><figcaption class="example-caption">Untereinander: drei Segmente unter 30&#8239;rem, zwei mit Symbol unter 21&#8239;rem. Unter 10&#8239;rem fehlen die Symbole.</figcaption></figure>

Ein Segmented Button nur mit Symbolen bleibt in einer Zeile. Seine Segmente werden schmaler, wenn der Platz knapp wird, bleiben aber mindestens 44&#8239;px breit, auch bei vergrößerter Schrift. Ist die Spalte schmaler als alle Segmente zusammen mit je 44&#8239;px, ragt er über sie hinaus. So bleibt jede Trefferfläche groß genug (Erfolgskriterium 2.5.5).

### Kurze Wörter

Wörter wie „Tag“, „Woche“ und „Monat“ passen auch auf den meisten Smartphones nebeneinander. Steht in jedem Segment nur ein Wort mit höchstens fünf Buchstaben und kein Symbol, gibst du dem Segmented Button deshalb die Zusatzklasse `.segmented-button-short-words`. Seine Segmente rücken dann erst untereinander, wenn er schmaler ist als 11,75&#8239;rem bei zwei Segmenten, 17,5&#8239;rem bei drei und 23,25&#8239;rem bei vier.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column demo-column-phone stack"><p class="example-side-title">Ohne die Zusatzklasse</p><fieldset class="segmented-button" role="radiogroup"><legend>Zeitraum</legend><label class="segment"><input class="segment-control" type="radio" name="zeitraum-ohne">Tag</label><label class="segment"><input class="segment-control" type="radio" name="zeitraum-ohne" checked>Woche</label><label class="segment"><input class="segment-control" type="radio" name="zeitraum-ohne">Monat</label></fieldset></div><div class="demo-column demo-column-phone stack"><p class="example-side-title">Mit der Zusatzklasse</p><fieldset class="segmented-button segmented-button-short-words" role="radiogroup"><legend>Zeitraum</legend><label class="segment"><input class="segment-control" type="radio" name="zeitraum-kurz">Tag</label><label class="segment"><input class="segment-control" type="radio" name="zeitraum-kurz" checked>Woche</label><label class="segment"><input class="segment-control" type="radio" name="zeitraum-kurz">Monat</label></fieldset></div></div></div><figcaption class="example-caption">Dieselben drei Segmente ohne und mit der Zusatzklasse. Ist die Zeile schmaler als 17,5&#8239;rem, stehen sie in beiden Fällen untereinander.</figcaption></figure>

Mit der Zusatzklasse rückt das Häkchen näher an den Rahmen und an das Wort. So braucht ein Segment mit Häkchen nicht mehr Platz als eines ohne.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Nicht gewählt | Fläche der Seite, Rahmen in Neutral 600, im dunklen Modus Neutral 400. Beschriftung und Symbol in der Textfarbe. |
| Zeiger darüber | Der Rahmen bekommt die Textfarbe und wird nach innen doppelt so breit, auch über der Trennlinie. Die Fläche wird etwas dunkler, im dunklen Modus etwas heller: 8&#8239;% der Textfarbe. Nur bei Geräten mit Maus. Beim gewählten Segment ändert sich nichts, denn ein zweiter Klick hat dort keine Wirkung. Der Zeiger bleibt dort ein Pfeil. |
| Gewählt | Fläche im Blau der Buttons, Blau 700, mit Beschriftung und Symbol in Weiß; im dunklen Modus Blau 300 mit Beschriftung und Symbol in Neutral 950. Der Rahmen bleibt. Ohne Symbol steht vor der Beschriftung ein Häkchen, außer du lässt es weg. |
| Fokus | Der Fokusrahmen um das ganze Segment, wie bei Buttons. Das Segment mit dem Fokus liegt über seinen Nachbarn, damit sie nichts vom Rahmen verdecken. |
| Fehler, in einem Formular | Leiste und Fehlermeldung an der Gruppe. Die Segmente bleiben, wie sie sind. |
| Nicht verfügbar | Blassgraue Fläche (Neutral 100, im dunklen Modus Neutral 900), blasser Rahmen, Beschriftung und Symbol in der Farbe für Nebentext. Unter dem Mauszeiger ändert sich nichts. |
| Nicht verfügbar, gewählt | Die Fläche bleibt gefüllt, aber in Grau: Neutral 600 mit Beschriftung, Symbol und Häkchen in Weiß, im dunklen Modus Neutral 500 mit Neutral 950. |
| Schreibgeschützt | Gibt es nicht. Eine Wahl, die feststeht, zeigst du als Text. Sonst sähe sie aus, als könnte man sie ändern. |

<figure class="example"><div class="example-stage" inert><div class="stack"><fieldset class="segmented-button" role="radiogroup"><legend>Termine zeigen als</legend><label class="segment"><input class="segment-control" type="radio" name="ansicht-ruhend" value="liste" checked>Liste</label><label class="segment"><input class="segment-control" type="radio" name="ansicht-ruhend" value="kalender">Kalender</label></fieldset><fieldset class="segmented-button" role="radiogroup"><legend>Termine zeigen als</legend><label class="segment"><input class="segment-control" type="radio" name="ansicht-zeiger" value="liste" checked>Liste</label><label class="segment demo-pointer"><input class="segment-control" type="radio" name="ansicht-zeiger" value="kalender">Kalender</label></fieldset></div></div><figcaption class="example-caption">Oben ist „Liste“ gewählt. Unten steht der Mauszeiger dauerhaft auf „Kalender“: Dessen Rahmen ist breiter und bedeckt auch die Trennlinie.</figcaption></figure>

[Warum die Fläche blau ist](/komponenten/toggle-button#warum-blau), steht auf der Seite Toggle Button.

Auch der Segmented Button ist an beiden Enden abgerundet. Ein [Button ohne Richtung](/komponenten/button#richtung) steht deshalb nie daneben: Man könnte beide verwechseln.

### Fokus

<figure class="example"><div class="example-stage" inert><fieldset class="segmented-button" role="radiogroup"><legend>Termine zeigen als</legend><label class="segment"><input class="segment-control demo-focus" type="radio" name="ansicht-fokus" value="liste" checked>Liste</label><label class="segment"><input class="segment-control" type="radio" name="ansicht-fokus" value="kalender">Kalender</label></fieldset></div><figcaption class="example-caption">„Liste“ zeigt den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> An den anderen Beispielen siehst du ihn mit der Tabulatortaste.</span></figcaption></figure>

Den Fokus bekommt das unsichtbare `<input>`. Es liegt über dem ganzen Segment, auch über seinem Rahmen. Darum umgibt der Fokusrahmen das ganze Segment in dessen Form. Er ist derselbe wie bei allen Bedienelementen: Komponenten verändern ihn nie.

### Nicht verfügbar

Ist eine Möglichkeit nur im Moment nicht zu haben, darf ihr Segment stehen bleiben. Es ist dann nicht verfügbar (`disabled`), und ein Hilfetext unter dem Segmented Button sagt, warum. Eine Möglichkeit, die es gar nicht gibt, lässt du weg. In einer Toolbar sind immer alle Segmente verfügbar (siehe [Nicht verfügbar in einer Toolbar](/komponenten/toolbar#nicht-verfügbar)).

<figure class="example"><div class="example-stage"><div class="stack"><DbfSegmentedButton model-value="woche" legend="Zeitraum"><DbfSegment value="tag">Tag</DbfSegment><DbfSegment value="woche">Woche</DbfSegment><DbfSegment value="monat" disabled hint="Die Termine des ganzen Monats werden noch geladen.">Monat</DbfSegment></DbfSegmentedButton></div></div><figcaption class="example-caption">„Monat“ ist nicht verfügbar. Der Hilfetext darunter sagt, warum, und ist mit dem Segment verknüpft.</figcaption></figure>

Das gewählte Segment bleibt verfügbar, solange der Segmented Button es ist: Die Tabulatortaste führt darauf, also muss es den Fokus bekommen können. Einzeln nicht verfügbar sein können nur die anderen Segmente. Die Trennlinie nach einem Segment, das nicht verfügbar ist, behält die Farbe des Rahmens, denn sie ist der Anfang des nächsten Segments.

Ist die ganze Wahl im Moment nicht möglich, bekommt das `<fieldset>` das Attribut `disabled`. Das gewählte Segment behält dann eine gefüllte Fläche, aber in Grau. So siehst du, was gilt. Lass den Hilfetext auch hier nie weg: Das Grau hebt sich nur wenig vom Blau eines verfügbaren Segments ab, das gewählt ist (siehe [Kontraste](#kontraste)).

<figure class="example"><div class="example-stage"><div class="stack"><DbfSegmentedButton model-value="liste" legend="Termine zeigen als" disabled hint="Du kannst die Ansicht ändern, sobald die Termine geladen sind."><DbfSegment value="liste">Liste</DbfSegment><DbfSegment value="kalender">Kalender</DbfSegment></DbfSegmentedButton></div></div><figcaption class="example-caption">Der ganze Segmented Button ist nicht verfügbar. Die gefüllte Fläche zeigt, dass „Liste“ gewählt ist.</figcaption></figure>

Ändert sich der Grund, solange die Seite offen ist, steht der Hilfetext in einem Statusbereich (`role="status"`), wie beim [Ladezustand eines Buttons](/komponenten/button#ladt). Er meldet auch, wenn es weitergeht: „Die Termine sind geladen.“

Tabulatortaste und Pfeiltasten überspringen Segmente, die nicht verfügbar sind, und ein Klick wählt sie nicht. Wer die Seite mit dem Screenreader liest, findet sie dennoch: Der Screenreader sagt, dass sie nicht verfügbar sind, und liest den Hilfetext vor. Deshalb nennt auch der Segmented Button den Hilfetext in seinem `aria-describedby`, wie bei [Radio Buttons, die nicht verfügbar sind](/komponenten/radio-button#nicht-verfugbar).

Ist der ganze Segmented Button nicht verfügbar, schickt der Browser die gewählte Möglichkeit nicht mit einem Formular ab. Das gilt auch für eine [Checkbox, die nicht verfügbar ist](/komponenten/checkbox#nicht-verfügbar).

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus wird die Fläche des gewählten Segments hellblau (Blau 300), wie die des Hauptbuttons, mit fast schwarzer Schrift. Der Rahmen bleibt grau (Neutral 400).

In den Kontrastmodi von Windows stehen Rahmen, Beschriftung und Symbol in den Farben des Systems. Die Fläche des gewählten Segments bekommt die Hervorhebungsfarbe, Schrift und Häkchen stehen in der Gegenfarbe dazu. Für Segmente, die nicht verfügbar sind, hat das System eine eigene Farbe (`GrayText`): Rahmen und Schrift haben sie, beim gewählten Segment die Fläche.

Unter dem Mauszeiger bekommt der Rahmen eines Segments dort die Hervorhebungsfarbe und wird doppelt so breit. Neben dem gewählten Segment wäre er nicht zu erkennen, denn dessen Fläche hat dieselbe Farbe. Darum verläuft in dieser Fläche eine zusätzliche Linie entlang der Trennlinie, in der Farbe der Schrift.

Im Druck wird ein Segmented Button ausgeblendet wie Buttons, denn auf Papier kann man nichts wählen. In einem Formular bleibt er stehen, denn dort zeigt er eine Antwort. Auch die Beispiele in diesem Handbuch zeigen ihn gedruckt. Die Fläche des gewählten Segments bleibt auf Papier blau: Haben die Segmente Symbole, zeigt nur diese Fläche, was gewählt ist.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf das gewählte Segment. Ist noch keines gewählt, auf das erste, das verfügbar ist. Drückst du sie noch einmal, verlässt der Fokus den Segmented Button. |
| Umschalt+<wbr>Tabulatortaste | Fokus von hinten auf das gewählte Segment, sonst auf das letzte, das verfügbar ist |
| Pfeiltasten | Fokus zum nächsten oder vorigen Segment, das verfügbar ist. Es ist damit auch gewählt. Nach dem letzten kommt wieder das erste. |
| Leertaste, Eingabetaste | Wählen das Segment mit dem Fokus, wenn noch keines gewählt ist. Für die Eingabetaste brauchst du ein Skript (siehe [Eingabetaste beim Toggle Button](/komponenten/toggle-button#eingabetaste)). |

Ein Klick oder Fingertipp irgendwo auf ein Segment wählt es.

In einem Formular schickt die Eingabetaste auf einem Segment das Formular nicht ab. Darum hat es immer einen sichtbaren Button zum Absenden.

Die Wahl gilt sofort, in einem Formular erst beim Absenden. Sie ändert nur, was auf derselben Seite zum Segmented Button gehört. Sie öffnet keine andere Seite und verschiebt den Fokus nicht (Erfolgskriterium 3.2.2). Manche Wahl ändert die Farben der ganzen Seite, etwa die zwischen hellem und dunklem Modus. Dann wechselt die Seite ihre Farben erst, wenn du die Pfeiltaste losgelassen hast. So flackert die Seite nicht (siehe [Umschalter für den hellen und dunklen Modus](/komponenten/header#umschalter-fur-den-hellen-und-dunklen-modus)).

Hältst du eine Pfeiltaste gedrückt, blinken die Segmente nicht (Erfolgskriterium 2.3.1). Ein Segment zeigt seine neuen Farben erst, wenn der Fokus knapp eine Viertelsekunde auf ihm bleibt, auch in den Kontrastmodi. Segmente, über die der Fokus nur hinweggeht, behalten ihre Farben; nur das kleine Häkchen erscheint und verschwindet sofort. Ein Klick wirkt sofort.

## Barrierefreiheit

### Name, Rolle und Zustand

- Der Segmented Button ist ein `<fieldset>` mit der Rolle `radiogroup`, die Gruppenbeschriftung seine `<legend>`. Die Segmente sind `<input type="radio">` mit demselben `name`, jedes in einem `<label>`. Screenreader sagen jedes als Radio Button an, mit seinem Zustand und seiner Nummer in der Gruppe, etwa „1 von 2“. Die Wörter des Labels sind sein Name.
- In einem Formular ist die Gruppe um den Segmented Button das `<fieldset>` mit der Rolle `radiogroup`, und die Frage ist seine `<legend>`. Der Segmented Button selbst ist dort ein `<div>`. Muss man antworten, bekommt das `<fieldset>` `aria-required="true"`. Bis eine Prüfung einen Fehler findet, hat es `aria-invalid="false"`, wie bei Radio Buttons (siehe [Name, Beschreibung und Zustand der Radio Buttons](/komponenten/radio-button#name-beschreibung-und-zustand)).
- Außerhalb eines Formulars bekommt er weder „(freiwillig)“ noch `aria-required`, denn er hat immer einen Wert, wie eine [Einstellung](/komponenten/radio-button#einstellung) mit Radio Buttons.
- `<button>`-Elemente mit `aria-pressed` nehmen wir nicht. Radio Buttons haben ihren Zustand, reagieren auf die Pfeiltasten und werden mit dem Formular abgeschickt, auch ohne JavaScript.
- Das `<input>` liegt unsichtbar über dem ganzen Segment. So finden es auch Menschen, die einen Touchscreen mit dem Finger und einem Screenreader erkunden, etwa mit VoiceOver oder TalkBack. Der Fokusrahmen umgibt das ganze Segment.
- Welches Segment gewählt ist, erkennst du auch, wenn du Farben nicht unterscheiden kannst (1.4.1, 1.4.11). Die blaue Fläche ist viel dunkler als die Seite, im dunklen Modus viel heller: Der Kontrast beträgt mindestens 7,7&#8239;:&#8239;1, zu den Segmenten daneben mindestens 6,5&#8239;:&#8239;1. Ab 3&#8239;:&#8239;1 zählt ein Unterschied der Helligkeit als eigenes Merkmal neben der Farbe (siehe [Quellen](#quellen)). Ohne Symbol steht vor dem Wort außerdem ein Häkchen, wenn du es nicht weglässt.

### Zielgröße

Jedes Segment ist eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5).

Hat ein Segment den Fokus, liegt seine Trefferfläche auch über der Trennlinie davor, damit der Fokusrahmen außerhalb des Rahmens bleibt. Dem Segment davor fehlen dann 2&#8239;px seiner Trefferfläche. Darum ist jedes Segment außer dem letzten mindestens 46&#8239;px breit. Stehen die Segmente untereinander, ist es stattdessen mindestens 46&#8239;px hoch. Das brauchen Menschen, die mit der Tastatur zu einem Segment gehen und dann mit der Maus klicken, etwa wenn sie eine Bildschirmlupe nutzen.

Die Segmente stoßen aneinander, ohne die 8&#8239;px Abstand aus [Prinzip 5 „Leicht zu treffen, für jede Hand“](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand). Diese Ausnahme ist vertretbar, denn jedes Segment ist eine volle Trefferfläche. Triffst du aus Versehen das Segment daneben, siehst du es sofort und wählst mit einem Klick neu.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Beschriftung `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Beschriftung `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gewählt: Beschriftung, Symbol und Häkchen Weiß `neutral-0` auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Gewählt: Beschriftung, Symbol und Häkchen `neutral-950` auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Gewählt: Fläche `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gewählt: Fläche `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Fläche des gewählten Segments neben einem Segment, auf dem der Zeiger ruht | hell | 6,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Fläche des gewählten Segments neben einem Segment, auf dem der Zeiger ruht | dunkel | 7,8&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Fläche des gewählten Segments `blue-700` neben einem Segment, das nicht verfügbar ist, `neutral-100` | hell | 6,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Fläche des gewählten Segments `blue-300` neben einem Segment, das nicht verfügbar ist, `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Nicht verfügbar: Beschriftung `neutral-700` auf `neutral-100` | hell | 6,5&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Beschriftung `neutral-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, gewählt: Beschriftung und Häkchen Weiß `neutral-0` auf `neutral-600` | hell | 5,1&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, gewählt: Beschriftung und Häkchen `neutral-950` auf `neutral-500` | dunkel | 4,6&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar: Fläche gewählt `neutral-600` neben Fläche nicht gewählt `neutral-100` | hell | 4,3&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Nicht verfügbar: Fläche gewählt `neutral-500` neben Fläche nicht gewählt `neutral-900` | dunkel | 3,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gewählt: Fläche nicht verfügbar `neutral-600` neben Fläche verfügbar `blue-700` | hell | 1,5&#8239;:&#8239;1 | keine, der Hilfetext nennt den Unterschied |
| Gewählt: Fläche nicht verfügbar `neutral-500` neben Fläche verfügbar `blue-300` | dunkel | 2,0&#8239;:&#8239;1 | keine, der Hilfetext nennt den Unterschied |

Die Werte beziehen sich auf den Hintergrund der Seite. Segmented Buttons stehen nur dort, in einem [Popover](/komponenten/popover), in einem [Dialog](/komponenten/dialog) oder in einer Toolbar. In der Toolbar haben Segmente, die nicht gewählt sind, die Farbe der Seite. Für Rahmen und gefüllte Flächen gelten dort eigene Werte (siehe [Kontraste der Toolbar](/komponenten/toolbar#kontraste)). Auf einem Band oder in einer [Notice](/komponenten/notice) stehen Segmented Buttons nie, denn dort setzen die Flächen ihre Farbrollen neu. Die einzige Ausnahme ist der Umschalter für den hellen und dunklen Modus. Er steht im Streifen eines Headers (siehe [Kontraste des Headers](/komponenten/header#kontraste)) oder im Rahmen einer [App im Browser](/layouts/app-im-browser), auch auf Dunkelblau. Dort erreicht sein Rahmen mindestens 10,8&#8239;:&#8239;1 und die Füllung mindestens 5,8&#8239;:&#8239;1.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus (nur mit Tooltip), 2.1.1 Tastatur, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.7 Fokus sichtbar, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung (in einem Formular), 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen (wenn sich ein Hilfetext ändert).

## Inhaltliche Richtlinien

- Die Beschriftungen sind kurz und gleich gebaut: „Liste“ und „Kalender“, nicht „Als Liste anzeigen“ und „Kalender“.
- Nimm möglichst ein Wort je Segment, höchstens so breit wie „Kalender“ oder „Mittwoch“. Wird der Platz knapp, rücken die Segmente dann rechtzeitig untereinander. Mit zwei Wörtern, etwa „Neueste zuerst“, gelingt das nicht: Das zweite Segment rutscht dann allein in eine neue Zeile, und an seinem Anfang fehlt der Rahmen. Brauchst du zwei Wörter, nimm [gleich breite Segmente](#gleich-breite-segmente). Dort brechen die Wörter in ihrem Segment um.
- Die Gruppenbeschriftung nennt, was man wählt: „Termine zeigen als“, nicht „Bitte wählen“. In einem Formular stellt sie die Frage: „Wie sollen wir dir antworten?“
- Ordne die Möglichkeiten in einer Reihenfolge, die sich aus der Sache ergibt, etwa vom Kleinen zum Großen: „Tag“, „Woche“, „Monat“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Zwei bis vier Möglichkeiten, von denen genau eine gilt | Ein Segmented Button, in dem mehrere Segmente zugleich gewählt sein können |
| „Liste“ und „Kalender“ als Beschriftungen | „An“ und „Aus“: Dafür gibt es den Toggle Button |
| Radio Buttons im HTML | `<button>`-Elemente mit `aria-pressed` oder ein `<div>`, das auf Klicks reagiert |
| Alle Segmente mit Symbol und Wort oder alle nur mit einem Wort | Ein Segment mit Symbol, das andere ohne |
| Gewählt als blaue Fläche im Rahmen, das Symbol an seinem Platz | Gewählt als Strich unter dem Wort, der wie die Unterstreichung eines Links aussieht |
| In einem Formular am Anfang nichts gewählt | In einem Formular die häufigste Antwort schon gewählt |
| Ein Segment, das nicht verfügbar ist, mit einem Hilfetext, der sagt, warum | Ein graues Segment ohne Erklärung |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.segmented-button` | Der Segmented Button auf einem `<fieldset>`, mit der Gruppenbeschriftung in der `<legend>`, in einem Formular auf einem `<div>`. Mit Wörtern steht er in einer eigenen Zeile oder als letzte Gruppe in einer Toolbar, sonst nicht neben anderen Elementen: Er misst die Breite seiner Zeile, um zu entscheiden, ob seine Segmente untereinanderrücken. |
| `.segment` | Ein Segment auf einem `<label>` um sein `<input>` und seine Beschriftung, mit oder ohne Symbol. Zeigt es nur ein Symbol, steht sein Name in `.visually-hidden`. Steht in der Beschriftung ein weiteres Element, etwa ein Wort mit `lang`, setzt du die ganze Beschriftung in ein `<span>`. Sonst rücken ihre Teile auseinander. |
| `.segment-control` | Das `<input type="radio">`. Es liegt unsichtbar über dem ganzen Segment. |
| `.segmented-button-without-check-mark` | Zusatz: Das gewählte Segment zeigt kein Häkchen, nur die Fläche. Wer mehr Kontrast eingestellt hat, sieht das Häkchen trotzdem. |
| `.segmented-button-short-words` | Zusatz, wenn in jedem Segment nur ein Wort mit höchstens fünf Buchstaben und kein Symbol steht: Zwei oder drei Segmente bleiben auch auf den meisten Smartphones nebeneinander. Nicht zusammen mit gleich breiten Segmenten. |
| `.segmented-button-equal` | Ein Element um die Segmente, innerhalb des Segmented Buttons: Alle sind so breit wie das breiteste. |
| `role="radiogroup"` | Am `<fieldset>` |
| `.visually-hidden` | An der `<legend>`, wenn die Gruppenbeschriftung aus dem Zusammenhang klar ist |
| `.field-group` | In einem Formular: die Gruppe auf einem `<fieldset>`, mit Frage, Hilfetext und Fehlermeldung (siehe [CSS-Klassen der Radio Buttons](/komponenten/radio-button#schnittstelle-css-klassen)). Der Segmented Button steht darin an der Stelle von `.field-choices`. |
| `disabled` | Am `<input>` eines Segments, das gerade nicht verfügbar ist, oder am `<fieldset>`, wenn es alle sind. Immer mit einem Hilfetext, der sagt, warum. |
| `aria-describedby` | Am `<input>`: der Hilfetext eines Segments, das nicht verfügbar ist. Am `<fieldset>`: auch dieser Hilfetext, in einem Formular Hilfetext und Fehlermeldung der Gruppe |

Damit auch die Eingabetaste wählt, brauchst du außerdem das [Skript für die Eingabetaste](/komponenten/toggle-button#eingabetaste) von der Seite Toggle Button.

```html
<fieldset class="segmented-button" role="radiogroup">
  <legend>Termine zeigen als</legend>
  <label class="segment">
    <input
      class="segment-control"
      type="radio"
      name="ansicht"
      value="liste"
      checked>
    Liste
  </label>
  <label class="segment">
    <input
      class="segment-control"
      type="radio"
      name="ansicht"
      value="kalender">
    Kalender
  </label>
</fieldset>

<!-- Alle Segmente so breit wie das breiteste -->
<fieldset class="segmented-button" role="radiogroup">
  <legend>Zeitraum</legend>
  <div class="segmented-button-equal">
    <!-- die Segmente wie oben -->
  </div>
</fieldset>

<!-- Ein Segment ist noch nicht verfügbar -->
<fieldset
  class="segmented-button"
  role="radiogroup"
  aria-describedby="monat-hint">
  <legend>Zeitraum</legend>
  <!-- „Tag“ und „Woche“ wie oben -->
  <label class="segment">
    <input
      class="segment-control"
      type="radio"
      name="zeitraum"
      value="monat"
      disabled
      aria-describedby="monat-hint">
    Monat
  </label>
</fieldset>
<p id="monat-hint" role="status">
  Die Termine des ganzen Monats werden noch geladen.
</p>

<!-- In einem Formular -->
<fieldset
  class="field-group"
  role="radiogroup"
  aria-required="true"
  aria-invalid="false">
  <legend class="field-legend">
    Wie sollen wir dir antworten?
  </legend>
  <div class="segmented-button">
    <label class="segment">
      <input
        class="segment-control"
        type="radio"
        name="antwort"
        value="email">
      <span class="icon icon-mail" aria-hidden="true"></span>
      E-Mail
    </label>
    <label class="segment">
      <input
        class="segment-control"
        type="radio"
        name="antwort"
        value="telefon">
      <span class="icon icon-phone" aria-hidden="true"></span>
      Telefon
    </label>
  </div>
</fieldset>

<!-- Nach einer Prüfung mit Fehler -->
<fieldset
  class="field-group"
  role="radiogroup"
  aria-required="true"
  aria-invalid="true"
  aria-describedby="antwort-error">
  <legend class="field-legend">
    Wie sollen wir dir antworten?
  </legend>
  <p class="field-error" id="antwort-error">
    Fehler: Wähle aus, wie wir dir antworten sollen.
  </p>
  <div class="segmented-button">
    <!-- die Segmente wie oben -->
  </div>
</fieldset>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfSegmentedButton` und `DbfSegment`

```vue-html
<DbfSegmentedButton v-model="view" legend="Termine zeigen als">
  <DbfSegment value="liste">Liste</DbfSegment>
  <DbfSegment value="kalender">Kalender</DbfSegment>
</DbfSegmentedButton>

<!-- In einem Formular -->
<DbfRadioGroup
  v-model="reply"
  legend="Wie sollen wir dir antworten?"
  :error="errors.reply">
  <DbfSegmentedButton>
    <DbfSegment value="email" icon="mail">E-Mail</DbfSegment>
    <DbfSegment value="phone" icon="phone">Telefon</DbfSegment>
  </DbfSegmentedButton>
</DbfRadioGroup>
```

```ts
// DbfSegmentedButton
const {
  legend,
  hideLegend = false,
  name,
  hideCheckMark = false,
  equalWidth = false,
  shortWords = false,
  disabled = false,
  hint,
} = defineProps<{
  legend?: string
  hideLegend?: boolean
  name?: string
  hideCheckMark?: boolean
  equalWidth?: boolean
  shortWords?: boolean
  disabled?: boolean
  hint?: string
}>()

const value = defineModel<string>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfSegment
const {
  value,
  icon,
  hideLabel = false,
  disabled = false,
  hint,
} = defineProps<{
  value: string
  icon?: string
  hideLabel?: boolean
  disabled?: boolean
  hint?: string
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `v-model` | Model des Segmented Buttons | `string` | – | Der Wert des gewählten Segments. Pflicht, außer in einer `DbfRadioGroup`: Dort nimmt der Segmented Button das Model der Gruppe. |
| `legend` | Prop des Segmented Buttons | `string` | – | Die Gruppenbeschriftung. Pflicht, außer in einer `DbfRadioGroup`: Dort stellt die Gruppe die Frage. |
| `hideLegend` | Prop des Segmented Buttons | `boolean` | `false` | Die Gruppenbeschriftung steht nur als versteckter Text da. |
| `name` | Prop des Segmented Buttons | `string` | – | Der gemeinsame `name` der Radio Buttons. Ohne ihn nimmt der Segmented Button den seiner Gruppe oder einen aus `useId()`. |
| `hideCheckMark` | Prop des Segmented Buttons | `boolean` | `false` | Nur ohne Symbole: Mit `true` zeigt das gewählte Segment kein Häkchen, nur die Fläche. Wer mehr Kontrast eingestellt hat, sieht das Häkchen trotzdem. |
| `equalWidth` | Prop des Segmented Buttons | `boolean` | `false` | Mit `true` sind alle Segmente so breit wie das breiteste, sonst jedes so breit wie sein Wort. |
| `shortWords` | Prop des Segmented Buttons | `boolean` | `false` | Mit `true` bleiben zwei oder drei Segmente auch auf den meisten Smartphones nebeneinander. Nur, wenn in jedem Segment ein einziges Wort mit höchstens fünf Buchstaben und kein Symbol steht (siehe [Kurze Wörter](#kurze-wörter)) |
| `disabled` | Prop des Segmented Buttons | `boolean` | `false` | Die ganze Wahl ist im Moment nicht möglich. Nur mit `hint`, der sagt, warum. |
| `hint` | Prop des Segmented Buttons | `string` | – | Der Hilfetext, warum die Wahl nicht möglich ist |
| `value` | Prop des Segments | `string` | – | Pflicht. Sein Wert im Model |
| `icon` | Prop des Segments | `string` | – | Der Name eines Symbols aus der Liste aller Symbole, etwa `mail` |
| `hideLabel` | Prop des Segments | `boolean` | `false` | Nur Symbol: Die Beschriftung wird versteckter Text. Nur mit `icon` und nur als Ausnahme (siehe [Nur Symbole](#nur-symbole)). |
| `disabled` | Prop des Segments | `boolean` | `false` | Nicht verfügbar. Nur mit `hint`, der sagt, warum, und nur, solange das Segment nicht gewählt ist |
| `hint` | Prop des Segments | `string` | – | Der Hilfetext, warum das Segment nicht verfügbar ist, verknüpft über `aria-describedby` |
| `default` | Slots beider | – | – | Die Segmente. Im Segment die Beschriftung. Enthält sie mehr als Text, setzt das Segment sie in ein `<span>`. Reiner Text bekommt keins, weil Chrome ihn sonst doppelt an Screenreader weitergibt. |

Ein `DbfSegment` steht immer in einem `DbfSegmentedButton`. Dieser vergibt die `id`s selbst (`useId()`) und verbindet die Hilfetexte. Er zeigt sie in einem Statusbereich. Haben mehrere Segmente denselben Hilfetext, steht er dort nur einmal. Auf die Eingabetaste reagiert die Komponente von selbst, ohne das Skript. Beim Entwickeln warnt sie, wenn `legend` fehlt, wenn `disabled` keinen Hilfetext hat, wenn ein gewähltes Segment allein nicht verfügbar ist und wenn nur manche Segmente ein Symbol haben. Einen Prop `readonly` gibt es nicht: Eine Wahl, die feststeht, zeigst du als Text.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfSegmentedButton(
    modifier: Modifier = Modifier,
    legend: String? = null,
    hideLegend: Boolean = false,
    hideCheckMark: Boolean = false,
    equalWidth: Boolean = false,
    enabled: Boolean = true,
    hint: String? = null,
    content: @Composable DbfSegmentedButtonScope.() -> Unit,
)

@Composable
fun DbfSegmentedButtonScope.DbfSegment(
    selected: Boolean,
    onClick: () -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    hideLabel: Boolean = false,
    enabled: Boolean = true,
    hint: String? = null,
)
```

```kotlin
DbfSegmentedButton(legend = "Termine zeigen als") {
    DbfSegment(
        selected = model.view == View.List,
        onClick = { model.view = View.List },
        label = "Liste",
    )
    DbfSegment(
        selected = model.view == View.Calendar,
        onClick = { model.view = View.Calendar },
        label = "Kalender",
    )
}

// In einem Formular
DbfRadioGroup(
    legend = "Wie sollen wir dir antworten?",
    error = model.replyError,
) {
    DbfSegmentedButton {
        DbfSegment(
            selected = model.reply == Reply.Email,
            onClick = { model.reply = Reply.Email },
            label = "E-Mail",
            icon = DbfIcons.Mail,
        )
        DbfSegment(
            selected = model.reply == Reply.Phone,
            onClick = { model.reply = Reply.Phone },
            label = "Telefon",
            icon = DbfIcons.Phone,
        )
    }
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/segmented-button_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/segmented-button_light.png" alt="Zwei Segmented Buttons mit je zwei Segmenten" width="360" height="240"></picture></div><figcaption class="example-caption">Beide Beispiele in einer Android-App: oben mit Häkchen, unten mit Symbolen.</figcaption></figure>

- `legend` ist Pflicht, außer in einer `DbfRadioGroup`: Dort stellt die Gruppe die Frage.
- Die Gruppenbeschriftung ist für TalkBack eine Überschrift (`Modifier.semantics { heading() }`), und der Segmented Button ist eine Einheit (`isTraversalGroup = true`), wie eine Gruppe von [Radio Buttons](/komponenten/radio-button). Mit `hideLegend = true` ist die Gruppenbeschriftung nicht zu sehen und wird die `contentDescription` dieser Einheit. Ob TalkBack sie dann vor dem ersten Segment vorliest, ist auf einem Gerät noch zu prüfen.
- Mit `hideLabel = true` zeigt ein Segment nur sein Symbol. `label` wird dann die `contentDescription` des Symbols und der Text eines Tooltips, wie beim `DbfIconButton`.
- Die Komponente zeichnet ihre Segmente selbst. Material&nbsp;3 hat seine Segmented Buttons durch verbundene Gruppen aus Toggle Buttons ersetzt (<span lang="en">Connected Button Group</span>). Dort liegen 2&#8239;dp Abstand zwischen den Teilen, und jedes Teil ändert beim Drücken seine Form. Bei uns stoßen die Segmente aneinander, und ihre Form bleibt gleich.
- Jedes Segment ist ein Radio Button: `Modifier.selectable(selected = selected, onClick = onClick, role = Role.RadioButton)`. Der Segmented Button fasst sie mit `Modifier.selectableGroup()` zusammen. So nennt TalkBack auch die Nummer des Segments in der Gruppe, wie bei Radio Buttons.
- Leertaste und Eingabetaste wählen von selbst, beide erst beim Loslassen.
- Die Farben kommen aus den Rollen, im hellen Modus aus `DbfTokens.LightRoles`, im dunklen aus `DbfTokens.DarkRoles`: gewählt `selected` mit `onSelected`, sonst `background` mit `text`, Rahmen und Trennlinien in `borderControl`, 2&#8239;dp breit (`DbfTokens.Sizes.borderControl`).
- Symbol und Häkchen haben dieselben Maße wie im Web: `DbfTokens.Sizes.space4` zum Rahmen und `DbfTokens.Sizes.space2` zur Beschriftung. Ohne Häkchen verteilt sich dieser Platz auf beide Seiten, damit ein Segment gleich breit bleibt. Mit `hideCheckMark = true` zeigt kein Segment ein Häkchen, außer mit mehr Kontrast (`DbfTheme.hasMoreContrast`).
- Ein eigenes `Layout` misst die Breite des Segmented Buttons und die seiner Wörter. Reicht die Breite bei großer Schrift nicht, stehen die Segmente untereinander, wie im Web. Mit `equalWidth = true` sind alle so breit wie das breiteste.
- Jedes Segment ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`).
- Unter dem Mauszeiger, etwa auf einem Tablet mit Maus, bekommt ein Segment, das nicht gewählt ist, 8&#8239;% der Textfarbe (`DbfTokens.Tint.hover`) und einen Rahmen in `text`, nach innen doppelt so breit.
- Mit dem Fokus, etwa über eine Tastatur, zeigt ein Segment den Fokusrahmen wie im Web: eine Linie in `focusInner` von 3&#8239;dp (`DbfTokens.Sizes.focusOutline`) mit einem Saum in `focusOuter` bis 6&#8239;dp (`DbfTokens.Sizes.focusHalo`).
- Mit `enabled = false` ist ein Segment oder der ganze Segmented Button nicht verfügbar: Fläche `surfaceDisabled`, Rahmen `borderDisabled`, Beschriftung `textDisabled`, das gewählte Segment mit der Fläche `selectedDisabled` und der Beschriftung `onSelectedDisabled`. Der Hilfetext (`hint`) steht unter dem Segmented Button. TalkBack würde ihn dort erst nach allen Segmenten vorlesen. Deshalb nennt ihn die Komponente auch in der Zustandsbeschreibung des Segments (`stateDescription`), nach seinem Zustand. Wie TalkBack das ansagt, ist auf einem Gerät noch zu prüfen. Haben mehrere Segmente denselben Hilfetext, steht er nur einmal da.
- Beim Entwickeln warnt die Komponente in denselben Fällen wie in Vue.

## Schnittstelle: SwiftUI

```swift
DbfSegmentedButton(
    "Termine zeigen als",
    selection: $model.view,
    options: [
        .init(.list, "Liste"),
        .init(.calendar, "Kalender"),
    ]
)

// In einem Formular
DbfRadioGroup(
    "Wie sollen wir dir antworten?",
    selection: $model.reply,
    options: [
        .init(.email, "E-Mail", icon: .mail),
        .init(.phone, "Telefon", icon: .phone),
    ],
    error: model.replyError,
    style: .segmentedButton()
)
```

```swift
public struct DbfSegmentedButton<Value: Hashable>: View {
    public struct Option {
        public init(
            _ value: Value,
            _ label: LocalizedStringKey,
            icon: DbfIcon? = nil,
            isLabelHidden: Bool = false,
            hint: LocalizedStringKey? = nil,
            isDisabled: Bool = false
        )
    }

    public init(
        _ legend: LocalizedStringKey,
        selection: Binding<Value>,
        options: [Option],
        hint: LocalizedStringKey? = nil,
        isLegendHidden: Bool = false,
        isCheckMarkHidden: Bool = false,
        isEqualWidth: Bool = false
    )
}
```

- Die Komponente zeichnet ihre Segmente selbst, im Stil des Toggle Buttons (siehe [Schnittstelle des Toggle Buttons in SwiftUI](/komponenten/toggle-button#schnittstelle-swiftui)). Sie stellt sie in eine Zeile (`HStack`) oder, wenn ihre Wörter dort keinen Platz haben, untereinander (`VStack`, über `ViewThatFits`), wie im Web. Den segmentierten `Picker` von iOS nehmen wir nicht: Er zeichnet das gewählte Segment abgesetzt in einer grauen Spur, ohne Rahmen um die Fläche, und nie mit Häkchen.
- Mit `isEqualWidth: true` sind alle Segmente so breit wie das breiteste. Statt eines `HStack` nimmt die Komponente dann ein eigenes `Layout` (ab iOS&nbsp;16), wie Apple es für gleich breite Buttons zeigt (siehe [Quellen](#quellen)).
- Jedes Segment ist ein `Button`. Das gewählte bekommt das Merkmal `.isSelected`, und die Komponente fasst ihre Segmente zusammen (`.accessibilityElement(children: .contain)`), mit der Gruppenbeschriftung als Name. So bekommt VoiceOver die Gruppenbeschriftung auch, wenn sie mit `isLegendHidden: true` nicht zu sehen ist. Ob VoiceOver den Namen und bei jedem Segment seinen Zustand ansagt, ist auf einem Gerät noch zu prüfen.
- Mit `isLabelHidden: true` zeigt ein Segment nur sein Symbol: ein `Label` mit `.labelStyle(.iconOnly)`, wie beim `DbfIconButton`. VoiceOver liest die Beschriftung trotzdem vor, und `.help` zeigt sie als Tooltip, wenn ein Zeiger darüberfährt.
- Die Farben kommen je nach `colorScheme` der Umgebung aus `DbfTokens.LightRoles` oder `DbfTokens.DarkRoles`.
- Jedes Segment ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.
- Mit einer angeschlossenen Tastatur wählt die Leertaste, wie bei allen Bedienelementen von iOS.
- Ein Segment mit `isDisabled: true` ist nicht verfügbar, der ganze Segmented Button mit `.disabled(true)`, in den Farben wie beim Toggle Button, das gewählte Segment mit grauer Fläche. Warum, sagt der Hilfetext (`hint`). Er steht unter dem Segmented Button, für mehrere Segmente mit demselben Grund nur einmal, und VoiceOver bekommt ihn beim Segment als `.accessibilityHint`.
- Beim Entwickeln warnt die Komponente in denselben Fällen wie in Vue.
- In einem Formular zeichnet eine `DbfRadioGroup` mit `style: .segmentedButton()` ihre Möglichkeiten als Segmente. Am Anfang ist dort keine gewählt (`nil`). Häkchen und Breite legst du auch dort fest, etwa mit `.segmentedButton(isEqualWidth: true)`.
- Hat jemand „Kontrast erhöhen“ eingeschaltet (`colorSchemeContrast == .increased`), zeigt ein gewähltes Segment ohne Symbol sein Häkchen auch mit `isCheckMarkHidden: true`.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text`, `--dbf-color-role-background` | Beschriftung und Symbol, Fläche eines Segments, das nicht gewählt ist; Rahmen und Tönung unter dem Mauszeiger |
| `--dbf-color-role-border-control` | Rahmen und Trennlinien |
| `--dbf-color-role-selected`, `--dbf-color-role-on-selected` | Fläche des gewählten Segments, im Blau der Buttons; seine Beschriftung, sein Symbol und sein Häkchen |
| `--dbf-color-role-surface-disabled`, `--dbf-color-role-border-disabled`, `--dbf-color-role-text-disabled` | Fläche, Rahmen und Beschriftung eines Segments, das nicht verfügbar ist |
| `--dbf-color-role-selected-disabled`, `--dbf-color-role-on-selected-disabled` | Fläche und Beschriftung des gewählten Segments, wenn der ganze Segmented Button nicht verfügbar ist |
| `--dbf-tint-hover` | Anteil der Textfarbe, 0,08, in der Fläche eines Segments unter dem Mauszeiger |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Fokusrahmen |
| `--dbf-border-control` | Rahmen und Trennlinien von 2&#8239;px, unter dem Mauszeiger doppelt so breit |
| `--dbf-radius-button-end` | Die beiden abgerundeten Enden |
| `--dbf-target-web` | Mindestgröße eines Segments von 44&#8239;px, die mit der Schrift wächst |
| `--dbf-target-web-floor` | Mindestbreite eines Segments nur mit Symbol: 44&#8239;px bei jeder Textgröße |
| `--dbf-control-choice` | Größe einer Checkbox, 24&#8239;px, aus der das Häkchen seine Maße nimmt |
| `--dbf-icon-scale-default` | Größe des Symbols |
| `--dbf-container-segments-two`, `--dbf-container-segments-three`, `--dbf-container-segments-four` | Breite, unter der zwei, drei oder vier Segmente untereinanderrücken: 20&#8239;rem, 30&#8239;rem und 40&#8239;rem |
| `--dbf-container-segments-symbol-two`, `--dbf-container-segments-symbol-three`, `--dbf-container-segments-symbol-four` | Dieselben Breiten für Segmente mit Symbol und Wort: 21&#8239;rem, 31,5&#8239;rem und 42&#8239;rem |
| `--dbf-container-segments-short-two`, `--dbf-container-segments-short-three`, `--dbf-container-segments-short-four` | Dieselben Breiten für kurze Wörter: 11,75&#8239;rem, 17,5&#8239;rem und 23,25&#8239;rem |
| `--dbf-container-narrowest` | Breite, unter der Symbole wegfallen und Wörter und Häkchen näher an den Rand rücken: 10&#8239;rem |
| `--dbf-motion-duration-moderate` | Wartezeit, bevor ein Segment, auf das die Pfeiltasten den Fokus bewegt haben, seine Farben wechselt |
| `--dbf-motion-duration-quick`, `--dbf-motion-easing-standard` (über `ease-standard`) | Dauer und Kurve der Farbwechsel |
| `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindesthöhe in den Apps |
| `DbfTokens.Sizes.focusOutline`, `DbfTokens.Sizes.focusHalo` | Fokusrahmen in Android-Apps |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Toggle Button](/komponenten/toggle-button){lang=en} – schaltet etwas ein und aus
- [Radio Button](/komponenten/radio-button){lang=en} – für fünf oder sechs Möglichkeiten, lange Antworten und Antworten mit Hilfetext
- [Button](/komponenten/button) – löst eine Aktion aus und bleibt nicht eingeschaltet
- [Toolbar](/komponenten/toolbar) – fasst Buttons zusammen, die auf denselben Inhalt wirken
- [Tabs](/komponenten/tabs) – wechseln zwischen Abschnitten einer Seite
- [Tooltip](/komponenten/tooltip) – zeigt den Namen eines Symbols ohne Wort
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2026): [Radio Group Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
- Bootstrap (2026): [Checks and radios: Toggle buttons](https://getbootstrap.com/docs/5.3/forms/checks-radios/#toggle-buttons){lang=en}. Checkboxen und Radio Buttons, die wie Buttons aussehen.
- W3C (2026): [Understanding Success Criterion 1.4.1: Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html){lang=en}. Wann ein Unterschied der Helligkeit neben dem Farbton als eigenes Merkmal zählt.
- W3C (2026): [Understanding Success Criterion 2.3.1: Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html){lang=en}. Wie groß eine Fläche sein darf, die blinkt.
- IBM (2026): [Content switcher: Style](https://carbondesignsystem.com/components/content-switcher/style/){lang=en}. <span lang="en">Carbon Design System</span>, mit einem gewählten Teil in umgekehrten Farben.
- Google (2026): [Segmented buttons](https://m3.material.io/components/segmented-buttons/overview){lang=en}. Material Design&nbsp;3.
- Google (2026): [Button groups](https://developer.android.com/develop/ui/compose/components/button-group){lang=en}. Jetpack Compose, mit den verbundenen Gruppen, die Segmented Buttons ersetzen.
- Apple (2026): [Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls){lang=en}. <span lang="en">Human Interface Guidelines</span>.
- Apple (2026): [Composing custom layouts with SwiftUI](https://developer.apple.com/documentation/swiftui/composing-custom-layouts-with-swiftui){lang=en}. Ein Beispiel mit gleich breiten Buttons.
