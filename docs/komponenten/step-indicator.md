---
title: Step Indicator
description: Ein Step Indicator zeigt, welche Schritte eines Formulars fertig sind und wie viele noch folgen. Varianten, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">Step Indicator</span>

<p class="lead">Ein Step Indicator ist eine Anzeige für Formulare mit mehreren Seiten. Er zeigt, welche Schritte fertig sind, welcher gerade offen ist und wie viele noch folgen.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><div class="form"><div class="step-indicator"><p class="step-indicator-words">Schritt 2 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span aria-current="step"></span><span></span><span></span></div></div><p class="example-section-title">Wo möchtest du Geräte abholen?</p></div></div><figcaption class="example-caption">Der zweite von vier Schritten eines Antrags. Der höhere Teil des Balkens ist der offene Schritt.</figcaption></figure>

Wie sich ein Step Indicator von Seite zu Seite ändert, kannst du im Browser ausprobieren: [Muster eines Antrags in Schritten](/muster/leihregal/ausweis-beantragen).

## Wann verwenden

- Ein Step Indicator passt zu Formularen mit mindestens vier Schritten, zum Beispiel zu einem Antrag oder einer Bestellung.
- Probier jedes Formular zuerst ohne Step Indicator aus. Das rät auch die britische Regierung (GOV.UK 2026). In einem ihrer Online-Anträge bemerkten die meisten Menschen die Fortschrittsanzeige gar nicht. Von den anderen waren manche durch sie verunsichert. Ohne die Anzeige füllten genauso viele den Antrag fertig aus (Holliday 2014).
- Zeig einen Step Indicator, wenn Menschen im Test die Übersicht fehlt oder wenn keine Seite am Anfang sagt, wie viele Schritte folgen. Eine Anleitung des W3C empfiehlt, in jedem Schritt zu sagen, wie weit man ist (W3C 2019).

Ein Step Indicator gibt Übersicht. Dass mit ihm mehr Menschen bis zum Ende durchhalten, ist aber nicht belegt. In einer Umfrage mit 3.179&nbsp;Menschen brachen 14,4&#8239;% ab, wenn über den Fragen eine Prozentzahl stand, die gleichmäßig stieg. Ohne sie waren es 12,7&#8239;%. Dieser Unterschied kann Zufall sein (Conrad und andere 2010).

## Wann nicht verwenden

- Bei zwei oder drei Schritten genügen [Worte über dem Titel](#nur-in-worten). So wenige überblickt man auch ohne Balken. Das Design-System der US-Regierung nimmt einen Step Indicator allerdings schon ab drei Abschnitten (<span lang="en">U.S. General Services Administration</span> 2026).
- Steht die Zahl der Schritte nicht fest, zählst du Abschnitte, die es immer gibt (siehe [Zahl der Schritte](#zahl-der-schritte)). Geht auch das nicht, lässt du den Step Indicator weg und schreibst nur „Schritt 2“ über den Titel.
- Kann man die Teile eines Formulars in beliebiger Reihenfolge ausfüllen, passt ein Step Indicator nicht. Denn er zeigt eine feste Reihenfolge.
- Ein Step Indicator ersetzt keine [Navigation](/komponenten/navigation), denn anklicken kann man ihn nicht.
- Was von selbst läuft, etwa das Hochladen einer Datei, zeigt der Balken von [Progress](/komponenten/progress).
- Für eine Anleitung, die man nur liest, nimmst du eine [Liste mit großen Ziffern](/digital/bausteine#schritte-steps).
- In Apps für Android und iOS gibt es noch keinen Step Indicator. Dort steht „Schritt 2 von 4“ als Text über dem Titel.

## Anatomie

Das Beispiel oben zeigt die ersten vier Teile:

1. Worte (<span lang="en">words</span>): „Schritt 2 von 4“
2. Fertiger Schritt (<span lang="en">completed step</span>): blau gefüllt
3. Offener Schritt (<span lang="en">current step</span>): gelb, höher als die anderen und mit einem kräftigen Rahmen
4. Späterer Schritt (<span lang="en">upcoming step</span>): leer
5. Name (<span lang="en">name</span>), optional: sagt, worum es in einem Schritt geht

## Varianten

Du entscheidest zwei Dinge: welche Form die Schritte haben und ob sie Namen zeigen. Die Form wählst du für die ganze Website, damit dort alle Step Indicators gleich aussehen. Ob die Schritte Namen zeigen, entscheidest du für jedes Formular neu.

| Variante | Passt | Dagegen spricht |
| --- | --- | --- |
| [Balken](#balken) | im Zweifel. Er braucht wenig Platz und sieht in jedem Fenster gleich aus. | Er fällt wenig auf und sagt nicht, was noch kommt. |
| [Mit Namen](#mit-namen) | wenn Menschen wissen wollen, was noch kommt | Auf einem Smartphone brauchen die Namen oft zwei Zeilen oder mehr. Die Frage beginnt dann weiter unten. |
| [Kreise](#kreise) | wenn Menschen über spätere Schritte sprechen, zum Beispiel am Telefon | Sie ähneln Radio Buttons und sehen aus, als könnte man sie anklicken. |
| [Pfeile](#pfeile) | wenn die Namen sofort auffallen sollen | Sie können von der Frage darunter ablenken. Außerdem ähneln sie einem [Segmented Button](/komponenten/segmented-button), den man anklicken kann. |
| [Nur in Worten](#nur-in-worten) | bei zwei oder drei Schritten. Bei mehr Schritten, wenn die Worte im Test genügen oder die Gesamtzahl nicht feststeht. | Bei vielen Schritten muss man rechnen, um zu wissen, wie viel noch kommt. |

Das sind die drei Formen:

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-below"><div class="demo-column stack"><p class="example-side-title">Balken</p><div class="step-indicator"><p class="step-indicator-words">Schritt 2 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span aria-current="step"></span><span></span><span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Kreise</p><div class="step-indicator step-indicator-with-circles"><p class="step-indicator-words">Schritt 2 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span aria-current="step"></span><span></span><span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Pfeile</p><div class="step-indicator step-indicator-with-arrows"><p class="step-indicator-words">Schritt 2 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span aria-current="step"></span><span></span><span></span></div></div></div></div></div><figcaption class="example-caption">Dieselben vier Schritte in allen drei Formen. In einer sehr schmalen Zeile steht immer ein Balken da.</figcaption></figure>

### Balken

Jeder Schritt ist ein Teil des Balkens, und alle Teile sind gleich lang. Der Balken zeigt also, wie viele Schritte es sind, und nicht, wie lange sie dauern.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Erster Schritt</p><div class="step-indicator"><p class="step-indicator-words">Schritt 1 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span aria-current="step"></span><span></span><span></span><span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Letzter Schritt</p><div class="step-indicator"><p class="step-indicator-words">Schritt 4 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span></span><span aria-current="step"></span></div></div></div></div></div><figcaption class="example-caption">Am Anfang ist noch nichts fertig. Am Ende ist alles vor dem letzten Schritt gefüllt.</figcaption></figure>

### Mit Namen

An den Namen sieht man schon am Anfang, was noch kommt, zum Beispiel dass man eine Adresse braucht. Auch Kreise und Pfeile können Namen haben.

<figure class="example"><div class="example-stage"><div class="step-indicator"><p class="step-indicator-words">Schritt 2 von 4<span class="visually-hidden">: Abholort</span></p><div class="step-indicator-sign" aria-hidden="true"><span></span><span aria-current="step"></span><span></span><span></span></div><ol class="step-indicator-names" role="list"><li>Name<span class="visually-hidden">, erledigt</span></li><li aria-current="step">Abholort</li><li>Adresse</li><li>Prüfen</li></ol></div></div><figcaption class="example-caption">Der Balken mit Namen. In einer schmalen Zeile stehen sie hintereinander, jeder mit seiner Nummer.</figcaption></figure>

- In einer breiten Zeile steht jeder Name an seinem Schritt. Dafür ist Platz bei bis zu fünf Schritten, in Pfeilen bei bis zu vier.
- Sonst stehen alle Namen hintereinander unter den Schritten, jeder mit seiner Nummer. So fehlt auch auf einem Smartphone kein Name und auch dann nicht, wenn jemand die Seite vergrößert.

Ab welcher Breite das wechselt, steht unter [Wenig Platz](#wenig-platz).

### Kreise

Kreise zeigen auch die Nummern der Schritte, die noch folgen. Das hilft, wenn Menschen über einen davon sprechen: „In Schritt 4 prüfst du alles noch einmal.“ Ist ein Schritt fertig, steht statt der Nummer ein Häkchen im Kreis.

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-below"><div class="demo-column stack"><p class="example-side-title">Ohne Namen</p><div class="step-indicator step-indicator-with-circles"><p class="step-indicator-words">Schritt 3 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span aria-current="step"></span><span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Mit Namen</p><div class="step-indicator step-indicator-with-circles"><p class="step-indicator-words">Schritt 3 von 4<span class="visually-hidden">: Adresse</span></p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span aria-current="step"></span><span></span></div><ol class="step-indicator-names" role="list"><li>Name<span class="visually-hidden">, erledigt</span></li><li>Abholort<span class="visually-hidden">, erledigt</span></li><li aria-current="step">Adresse</li><li>Prüfen</li></ol></div></div></div></div><figcaption class="example-caption">Kreise mit Nummern. Fertige Schritte zeigen ein Häkchen. In einer sehr schmalen Zeile steht ein Balken da.</figcaption></figure>

Für Kreise gibst du dem Step Indicator die Zusatzklasse `.step-indicator-with-circles`.

### Pfeile

In einer breiten Zeile stehen die Namen in den Pfeilen selbst, nicht darunter. So fallen sie stärker auf. Jeder Pfeil zeigt auf den nächsten Schritt. Der erste beginnt gerade, der letzte endet rund, wie unsere [Buttons](/komponenten/button), die nach vorn führen. Die Pfeile sind aber niedriger als ein Button, denn anklicken kann man sie nicht.

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-below"><div class="demo-column stack"><p class="example-side-title">Ohne Namen</p><div class="step-indicator step-indicator-with-arrows"><p class="step-indicator-words">Schritt 3 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span aria-current="step"></span><span></span></div></div></div><div class="demo-column stack"><p class="example-side-title">Mit Namen</p><div class="step-indicator step-indicator-with-arrows"><p class="step-indicator-words">Schritt 3 von 4<span class="visually-hidden">: Adresse</span></p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span aria-current="step"></span><span></span></div><ol class="step-indicator-names" role="list"><li>Name<span class="visually-hidden">, erledigt</span></li><li>Abholort<span class="visually-hidden">, erledigt</span></li><li aria-current="step">Adresse</li><li>Prüfen</li></ol></div></div></div></div><figcaption class="example-caption">Pfeile, von denen der letzte rund endet. In einer sehr schmalen Zeile steht ein Balken da.</figcaption></figure>

- Für Pfeile gibst du dem Step Indicator die Zusatzklasse `.step-indicator-with-arrows`.
- Steht in einem Formular deiner Website ein Segmented Button, nimm auf der ganzen Website keine Pfeile. Sonst sehen sich zwei Dinge ähnlich, von denen man nur eines anklicken kann. Der [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus) zählt dabei nicht mit, denn er steht oben auf jeder Seite.

### Nur in Worten

Bei zwei oder drei Schritten genügt eine [Dachzeile](/digital/bausteine#dachzeile-kicker) über dem Titel:

<figure class="example"><div class="example-stage"><div class="form"><p class="kicker">Schritt 2 von 3</p><p class="example-section-title">Wie viel geprüft wird</p></div></div><figcaption class="example-caption">Der zweite von drei Schritten, nur in Worten über dem Titel.</figcaption></figure>

- Auch bei mehr Schritten kannst du dabei bleiben, wenn Menschen im Test die Übersicht behalten.
- Steht die Gesamtzahl nicht fest, heißt es nur „Schritt 2“.
- Hat ein Ablauf genau drei Schritte, dürfen die [drei Punkte](/marke/motive#drei-punkte-der-armbinde) aus dem Logo neben den Worten stehen. Sie ersetzen die Worte nie.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Schrift | 16&#8239;px, die Worte in Semibold |
| Abstand zwischen Worten und Balken, Kreisen oder Pfeilen | 12&#8239;px |
| Abstand zu den Namen darunter | 6&#8239;px unter einem Balken, 8&#8239;px unter Kreisen und Pfeilen |
| Balken | 12&#8239;px hoch, der offene Teil 20&#8239;px |
| Lücke zwischen zwei Teilen | 4&#8239;px, bei Pfeilen nur hinter fertigen Schritten |
| Kreise | 40&#8239;px breit und hoch, dazwischen eine Linie von 24&#8239;px. Mit Namen verteilen sich die Kreise auf die ganze Breite. |
| Pfeile | mindestens 36&#8239;px hoch, mit langen Namen höher |
| Häkchen | so groß wie in einer [Checkbox](/komponenten/checkbox) |
| Breite | höchstens 612&#8239;px, so breit wie die Felder eines Formulars |
| Abstand zum Titel der Seite | 32&#8239;px |

Alles wächst mit der Schrift, nur Rahmen und Linien bleiben gleich stark.

### Wenig Platz

Kreise und Pfeile brauchen eine Mindestbreite. Gemessen wird die Zeile mit dem Step Indicator, nicht das Fenster. Ist sie zu schmal, steht statt der Kreise oder Pfeile ein Balken da. Auch die Namen brauchen Platz, damit jeder an seinem Schritt stehen kann. Reicht er nicht, stehen sie hintereinander unter den Schritten.

| Zahl der Schritte | Kreise und Pfeile | Jeder Name an seinem Schritt |
| --- | --- | --- |
| Bis zu 4&nbsp;Schritte | ab 18,5&#8239;rem (296&#8239;px) | ab 38&#8239;rem (608&#8239;px) |
| 5&nbsp;Schritte | ab 18,5&#8239;rem (296&#8239;px) | ab 38&#8239;rem (608&#8239;px), aber nicht in Pfeilen |
| 6 bis 8&nbsp;Schritte | ab 30,5&#8239;rem (488&#8239;px) | nie |
| Mehr als 8&nbsp;Schritte | nie | nie |

Bei bis zu fünf Schritten haben Kreise und Pfeile auch auf den meisten Smartphones Platz. Mit doppelter Textgröße steht dort ein Balken:

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Übliche Textgröße</p><div class="demo-phone demo-phone-low"><div><div class="form"><div class="step-indicator step-indicator-with-arrows"><p class="step-indicator-words">Schritt 2 von 4<span class="visually-hidden">: Abholort</span></p><div class="step-indicator-sign" aria-hidden="true"><span></span><span aria-current="step"></span><span></span><span></span></div><ol class="step-indicator-names" role="list"><li>Name<span class="visually-hidden">, erledigt</span></li><li aria-current="step">Abholort</li><li>Adresse</li><li>Prüfen</li></ol></div><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="false" aria-describedby="abholort-smartphone-hint"><legend class="field-legend"><span class="example-section-title">Wo möchtest du Geräte abholen?</span></legend><p class="field-hint" id="abholort-smartphone-hint">Dorthin bringen wir, was du vormerkst.</p><div class="field-choices"><label class="field-choice"><input class="field-radio" type="radio" name="abholort-smartphone">In der Bücherei am Markt</label><label class="field-choice"><input class="field-radio" type="radio" name="abholort-smartphone">In der Zweigstelle Nord</label><label class="field-choice"><input class="field-radio" type="radio" name="abholort-smartphone">Am Bücherbus</label></div></fieldset><div class="actions"><a class="button-secondary button-backward" href="/muster/leihregal/ausweis-beantragen/name"><span class="icon icon-back" aria-hidden="true"></span>Zurück</a><button class="button" type="button">Weiter<span class="icon icon-forward" aria-hidden="true"></span></button></div></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Doppelte Textgröße</p><div class="demo-column-window demo-phone demo-phone-low demo-phone-doubled"><div><div class="form"><div class="step-indicator step-indicator-with-arrows"><p class="step-indicator-words">Schritt 2 von 4<span class="visually-hidden">: Abholort</span></p><div class="step-indicator-sign" aria-hidden="true"><span></span><span aria-current="step"></span><span></span><span></span></div><ol class="step-indicator-names" role="list"><li>Name<span class="visually-hidden">, erledigt</span></li><li aria-current="step">Abholort</li><li>Adresse</li><li>Prüfen</li></ol></div><fieldset class="field-group" role="radiogroup" aria-required="true" aria-invalid="false" aria-describedby="abholort-doppelt-hint"><legend class="field-legend"><span class="example-section-title">Wo möchtest du Geräte abholen?</span></legend><p class="field-hint" id="abholort-doppelt-hint">Dorthin bringen wir, was du vormerkst.</p><div class="field-choices"><label class="field-choice"><input class="field-radio" type="radio" name="abholort-doppelt">In der Bücherei am Markt</label><label class="field-choice"><input class="field-radio" type="radio" name="abholort-doppelt">In der Zweigstelle Nord</label><label class="field-choice"><input class="field-radio" type="radio" name="abholort-doppelt">Am Bücherbus</label></div></fieldset><div class="actions"><a class="button-secondary button-backward" href="/muster/leihregal/ausweis-beantragen/name"><span class="icon icon-back" aria-hidden="true"></span>Zurück</a><button class="button" type="button">Weiter<span class="icon icon-forward" aria-hidden="true"></span></button></div></div></div></div></div></div></div><figcaption class="example-caption">Ein Step Indicator mit Pfeilen. Mit doppelter Textgröße steht ein Balken da. Alle Namen bleiben zu sehen.</figcaption></figure>

## Zustände

| Schritt | Balken | Kreise und Pfeile |
| --- | --- | --- |
| Fertig | blau gefüllt | blau gefüllt, mit einem Häkchen |
| Offen | gelb, höher als die anderen und mit einem kräftigen Rahmen | gelb, mit einem kräftigen Rahmen und der Nummer in Semibold |
| Folgt noch | leer, mit einem dünnen Rahmen | leer, mit einem Rahmen und der Nummer |

In Pfeilen mit Namen steht in einer breiten Zeile der Name an der Stelle der Nummer.

Auch der Name des offenen Schritts steht in Semibold. Steht er unter den Schritten, hat er außerdem mehr Kontrast als die anderen Namen.

Unter dem Mauszeiger ändert sich nichts, und den Fokus bekommt ein Step Indicator nie. Denn es gibt nichts, was man anklicken könnte.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind fertige Schritte hellblau, und der offene bleibt gelb. Beide Farben sind dort ähnlich hell. Deshalb ist der offene Teil des Balkens höher, und in Kreisen und Pfeilen zeigen fertige Schritte ein Häkchen.

<figure class="example example-mode-colors"><div class="example-stage example-stage-dark-mode"><div class="stack"><div class="step-indicator"><p class="step-indicator-words">Schritt 3 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span aria-current="step"></span><span></span></div></div><div class="step-indicator step-indicator-with-circles"><p class="step-indicator-words">Schritt 3 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span aria-current="step"></span><span></span></div></div><div class="step-indicator step-indicator-with-arrows"><p class="step-indicator-words">Schritt 3 von 4</p><div class="step-indicator-sign" aria-hidden="true"><span></span><span></span><span aria-current="step"></span><span></span></div></div></div></div><figcaption class="example-caption">Zwei fertige Schritte, der offene und ein späterer im dunklen Modus. In einer sehr schmalen Zeile steht immer ein Balken da.</figcaption></figure>

Wer mehr Kontrast eingestellt hat, sieht stärkere Rahmen:

- Um die späteren Schritte ist der Rahmen in Balken und Pfeilen 2&#8239;px stark statt 1&#8239;px.
- Um den offenen Schritt ist er in Kreisen und Pfeilen 4&#8239;px stark statt 2&#8239;px. Sonst sähe dieser Schritt im hellen Modus fast aus wie ein späterer, denn Gelb hebt sich kaum von Weiß ab.

In den Kontrastmodi von Windows sind fertige Schritte in der Hervorhebungsfarbe gefüllt und der offene in der Farbe für Text. Die späteren Schritte haben nur einen Rahmen.

Auf Papier sieht ein Step Indicator aus wie im hellen Modus.

## Verhalten

### Wo der Step Indicator steht

- Ein Step Indicator steht über dem Titel jeder Seite, die zu den Schritten gehört. In einem Formular ist er das erste Element. Nur eine [Error Summary](/komponenten/error-summary) steht davor.
- Auf der Seite zum Prüfen beginnt das Formular erst unter den Antworten. Dort steht der Step Indicator vor dem Formular, direkt über dem Titel.
- Mit einem Step Indicator steht keine Dachzeile über dem Titel, denn sie würde dasselbe sagen.
- Ein Step Indicator steht direkt auf dem Hintergrund der Seite, nie auf einem Band oder in einer Card. Seine [Kontraste](#kontraste) gelten nur auf diesem Hintergrund.
- Auch mit Namen ersetzt er den Titel der Seite nicht.

### Zahl der Schritte

- Die erste Seite, die das Formular erklärt, zählt nicht als Schritt. Die Seite, auf der man alle Antworten prüft, zählt mit. Die Seite nach dem Absenden zählt nicht und hat auch keinen Step Indicator, denn dort ist nichts mehr zu tun.
- Die Zahl muss stimmen. Kommen je nach Antwort Seiten dazu oder fallen welche weg, zählst du Abschnitte, die es immer gibt, etwa „Du“, „Deine Bestellung“, „Bezahlen“ und „Prüfen“.
- Ein Abschnitt darf mehrere Seiten haben. Zeig dann auch die Namen, denn auf allen diesen Seiten steht derselbe Schritt. Die Überschrift und der Titel im Browser nennen trotzdem die Frage der Seite, nie nur den Namen des Abschnitts.
- Beginne nicht mit dem längsten Abschnitt. Sonst kommt man am Anfang nur langsam voran. In der Umfrage von Conrad und anderen (2010) brachen 21,8&#8239;% ab, wenn die Prozentzahl am Anfang nur langsam stieg. Stieg sie gleichmäßig, waren es 14,4&#8239;%.
- Sind es mehr als acht Schritte, fass Seiten zu Abschnitten zusammen. Für mehr Kreise und Pfeile reicht der Platz nicht, und in einem Balken kann man so viele Teile kaum zählen.

### Zurück zu einem früheren Schritt

- Niemand kann einen Schritt anklicken. Anzeigen, die alle Schritte zeigen und zurückspringen lassen, können manche Menschen ablenken oder verwirren (GOV.UK 2026). Das W3C empfiehlt zwar Links auf fertige Schritte (W3C 2019). Zurück kommt man hier aber schon auf zwei Wegen: Zum vorigen Schritt führt der Link „Zurück“, und auf der Seite zum Prüfen hat jede Antwort einen Link, mit dem man sie ändert (siehe [Antworten prüfen](/layouts/formular-in-schritten#pruefen)).
- Geht jemand zurück, ist der frühere Schritt wieder offen, und alle Schritte danach sehen leer aus. Die Antworten bleiben trotzdem gespeichert.
- Ändert jemand von der Seite zum Prüfen aus eine Antwort, steht auf der Seite mit der Frage kein Step Indicator. Sonst sähe es so aus, als müsste man alle Schritte danach noch einmal machen.

## Barrierefreiheit

### Name, Rolle und Zustand

- „Schritt 2 von 4“ steht immer als Text da, denn ein Balken allein sagt Menschen mit Screenreader nichts.
- Balken, Kreise und Pfeile wiederholen nur, was in den Worten steht. Deshalb bekommen sie `aria-hidden="true"`, und Screenreader überspringen sie.
- Die Namen stehen in einer Liste mit `role="list"`. So sagen Screenreader, wie viele Schritte es sind, auch VoiceOver in Safari.
- Hinter dem Namen eines fertigen Schritts steht der versteckte Text „, erledigt“, den nur Screenreader vorlesen. Der offene Schritt hat `aria-current="step"`. NVDA sagt dazu „Aktueller Schritt“ (NV Access 2026).
- Nicht jeder Screenreader sagt, welcher Name zum offenen Schritt gehört. Orca zum Beispiel lässt das weg. Deshalb steht der Name des offenen Schritts auch versteckt hinter den Worten: „Schritt 2 von 4: Abholort“.
- In einem schmalen Fenster und auf einer vergrößerten Seite sind alle Namen zu sehen, denn dort darf nichts verloren gehen (W3C 2026). Sonst fehlten die Namen gerade Menschen, die schlecht sehen.
- Auch der Titel im Browser beginnt mit dem Schritt: „Schritt 2 von 4: Wo möchtest du Geräte abholen?“ So hört man den Schritt als Erstes, wenn die Seite lädt. Nur nach einem Fehler steht „Fehler:“ noch davor.

Wechselt ein Skript die Seiten, bekommt die `<h1>` den Fokus. Dafür braucht sie `tabindex="-1"`. Mit `aria-describedby` verweist sie auf die `id` der Worte:

```html
<h1 tabindex="-1" aria-describedby="schritt">
  Wo möchtest du Geräte abholen?
</h1>
```

Ohne `aria-describedby` las der Screenreader Orca in unserem Test mit Firefox nur den Titel vor. Was das Skript noch tut, steht unter [Wenn ein Skript die Seiten wechselt](/layouts/formular-in-schritten#ohne-nachladen).

Die Worte, die Liste, den Titel im Browser und die `<h1>` haben wir im Januar 2027 mit Orca in Chromium und Firefox geprüft. Mit anderen Screenreadern haben wir das noch nicht geprüft.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Worte `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Worte `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name und Häkchen `neutral-0` auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name und Häkchen `neutral-950` auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name und Nummer `anthracite` auf `yellow` | hell | 10,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name und Nummer `neutral-950` auf `yellow` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Fertiger Schritt `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Fertiger Schritt `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen späterer Schritte `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen späterer Schritte `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Gelb hebt sich von Weiß kaum ab. Deshalb hat der offene Schritt einen Rahmen in der Textfarbe.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.1.1 Nicht-Text-Inhalt, 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.4 Textgröße ändern, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.4.2 Seite mit Titel versehen, 2.4.3 Fokus-Reihenfolge, 2.4.8 Position.

## Inhaltliche Richtlinien

- Ein Name sagt in ein oder zwei Wörtern, worum es geht: „Abholort“. Die ganze Frage steht im Titel der Seite.
- Kein Wort in einem Namen ist länger als zwölf Buchstaben. Ein längeres Wort passt nicht an seinen Platz und wird ohne Trennstrich geteilt.
- Der letzte Schritt heißt „Prüfen“, wenn man dort alle Antworten noch einmal sieht.
- Schreib keine Nummer vor einen Namen. Wo eine nötig ist, setzt das CSS sie davor.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Schritt 2 von 4“ über dem Balken | Ein Balken ohne Worte |
| „Abholort“ als Name | „Wo möchtest du Geräte abholen?“ als Name |
| „Schritt 2 von 4“, bis zum Ende dieselbe Gesamtzahl | „Schritt 2 von 4“, nach der nächsten Antwort „Schritt 3 von 6“ |
| „Dein Antrag ist angekommen“ ohne Step Indicator | „Schritt 4 von 4“ über „Dein Antrag ist angekommen“ |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.step-indicator` | Auf einem `<div>` um alle Teile |
| `.step-indicator-words` | Auf einem `<p>`: „Schritt 2 von 4“. Gibt es Namen, steht der des offenen Schritts versteckt dahinter. |
| `.step-indicator-sign` | Auf einem `<div>` mit einem leeren `<span>` für jeden Schritt: der Balken, die Kreise oder die Pfeile |
| `.step-indicator-names` | Auf einem `<ol>` direkt danach, mit einem `<li>` für jeden Schritt: die Namen |
| `.step-indicator-with-circles` | Zusatz: Kreise an der Stelle des Balkens, sobald der Platz reicht |
| `.step-indicator-with-arrows` | Zusatz: Pfeile an der Stelle des Balkens, sobald der Platz reicht |
| `aria-current="step"` | Auf dem `<span>` und auf dem `<li>` des offenen Schritts. Alle Schritte davor sehen fertig aus, alle danach leer. |
| `aria-hidden="true"` | Auf dem `<div>` mit dem Balken, den Kreisen oder Pfeilen |
| `role="list"` | Auf dem `<ol>` mit den Namen |
| `id` | Auf dem `<p>` mit den Worten, wenn eine `<h1>` mit `aria-describedby` darauf verweist |

Ohne Namen besteht ein Step Indicator aus zwei Teilen:

<!-- sample: step-indicator -->

```html
<div class="step-indicator">
  <p class="step-indicator-words">Schritt 2 von 4</p>
  <div class="step-indicator-sign" aria-hidden="true">
    <span></span>
    <span aria-current="step"></span>
    <span></span>
    <span></span>
  </div>
</div>
```

Mit Namen kommt eine Liste dazu, hier bei Pfeilen:

```html
<div class="step-indicator step-indicator-with-arrows">
  <p class="step-indicator-words">
    Schritt 2 von 4<span class="visually-hidden">: Abholort</span>
  </p>
  <div class="step-indicator-sign" aria-hidden="true">
    <span></span>
    <span aria-current="step"></span>
    <span></span>
    <span></span>
  </div>
  <ol class="step-indicator-names" role="list">
    <li>Name<span class="visually-hidden">, erledigt</span></li>
    <li aria-current="step">Abholort</li>
    <li>Adresse</li>
    <li>Prüfen</li>
  </ol>
</div>
```

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfStepIndicator`

```vue-html
<DbfStepIndicator :step="2" :steps="4" />

<DbfStepIndicator
  :step="2"
  :steps="['Name', 'Abholort', 'Adresse', 'Prüfen']"
  look="arrows" />
```

```ts
const {
  step,
  steps,
  look = 'bar',
} = defineProps<{
  step: number
  steps: number | string[]
  look?: 'bar' | 'circles' | 'arrows'
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `step` | Prop | `number` | – | Pflicht. Der offene Schritt, von 1 an gezählt. Gibt es keinen Schritt mit dieser Nummer, warnt die Komponente beim Entwickeln. |
| `steps` | Prop | `number \| string[]` | – | Pflicht. Wie viele Schritte es sind, oder ihre Namen |
| `look` | Prop | `'bar' \| 'circles' \| 'arrows'` | `'bar'` | Balken, Kreise oder Pfeile |

Die Komponente schreibt die Worte, den versteckten Zusatz „, erledigt“ und `aria-current` selbst. Außerdem verbindet sie die Worte mit der `<h1>` der Seite (`aria-describedby`), auch wenn ein Feld mit `asPageTitle` diese Überschrift schreibt. Den Titel im Browser setzt die Seite.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-selected`, `--dbf-color-role-on-selected` | Fertige Schritte, das Häkchen und der Name darin |
| `--dbf-color-role-accent`, `--dbf-color-role-on-accent` | Offener Schritt, die Nummer und der Name darin |
| `--dbf-color-role-text` | Worte, Rahmen und Name des offenen Schritts, Nummern der späteren |
| `--dbf-color-role-text-muted` | Alle anderen Namen |
| `--dbf-color-role-background`, `--dbf-color-role-border-control` | Fläche und Rahmen späterer Schritte |
| `--dbf-border-hairline`, `--dbf-border-control` | Stärke der Rahmen, 1 und 2&#8239;px |
| `--dbf-text-size-small` | Schriftgröße |
| `--dbf-control-choice` | Größe des Häkchens |
| `--dbf-radius-stripe`, `--dbf-radius-dot` | Rundes Ende des letzten Schritts, Kreise |
| `--dbf-text-measure-reading` | Größte Breite |
| `--dbf-container-steps-signs`, `--dbf-container-steps-signs-many` | Breite, ab der Kreise und Pfeile Platz haben: 18,5&#8239;rem bei bis zu fünf Schritten, 30,5&#8239;rem bei bis zu acht |
| `--dbf-container-steps-names` | Breite, ab der jeder Name an seinem Schritt steht, 38&#8239;rem |

## Verwandte Komponenten

- [Formular in Schritten](/layouts/formular-in-schritten) – der ganze Ablauf, von der ersten Seite bis zur letzten
- [Progress](/komponenten/progress){lang=en} – zeigt, dass etwas noch läuft oder wie weit es ist
- [Error Summary](/komponenten/error-summary){lang=en} – nennt Fehler und steht über dem Step Indicator
- [Breadcrumbs](/komponenten/breadcrumbs){lang=en} – zeigen, wo eine Seite in der Website liegt
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Conrad und andere (2010): [The impact of progress indicators on task completion](https://pmc.ncbi.nlm.nih.gov/articles/PMC2910434){lang=en}. <span lang="en">Interacting with Computers</span> 22(5) – 57&nbsp;Seiten mit Fragen. Stieg die Prozentzahl am Anfang nur langsam, brachen mehr Menschen ab.
- GOV.UK (2026): [Question pages](https://design-system.service.gov.uk/patterns/question-pages/){lang=en}. <span lang="en">GOV.UK Design System</span> – zuerst ohne Fortschrittsanzeige testen. Reicht das nicht, genügen Worte wie „Frage 3 von 9“. Von einer Reihe aller Schritte, die man anklicken kann, rät GOV.UK ab.
- Holliday (2014): [Do less – Problems as shared spaces](https://designnotes.blog.gov.uk/2014/07/07/do-less-problems-as-shared-spaces/){lang=en}. <span lang="en">Design in government</span> – die meisten sahen die Fortschrittsanzeige nicht. Ohne sie füllten genauso viele den Antrag fertig aus.
- NV Access (2026): [Deutsche Übersetzung von NVDA](https://github.com/nvaccess/nvda/blob/master/source/locale/de/LC_MESSAGES/nvda.po) – mit den Wörtern „Aktueller Schritt“.
- <span lang="en">U.S. General Services Administration</span> (2026): [Step indicator | U.S. Web Design System (USWDS)](https://designsystem.digital.gov/components/step-indicator/){lang=en} – ab drei Abschnitten, in fester Reihenfolge, kurze Namen, und der offene Schritt fällt am meisten auf.
- W3C (2019): [Multi-page Forms](https://www.w3.org/WAI/tutorials/forms/multi-page/){lang=en}. <span lang="en">Web Accessibility Tutorials</span> – jeder Schritt sagt, wie weit man ist. Auf fertige Schritte soll möglichst ein Link führen.
- W3C (2026): [Failure of Success Criterion 1.4.10 due to content disappearing and not being available when content has reflowed](https://www.w3.org/WAI/WCAG22/Techniques/failures/F102){lang=en} – was in einem breiten Fenster steht, darf in einem schmalen nicht verschwinden.
