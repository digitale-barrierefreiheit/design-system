---
title: Button
description: Der Button löst eine Aktion aus. Als Aufruf führt er zu einer anderen Seite. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Button

<p class="lead">Ein Button löst eine Aktion aus: absenden, speichern, herunterladen. Seine Form ist der Streifen aus dem Logo – nur an einem Ende abgerundet, und zwar am Ende in Leserichtung.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><p><button type="button" class="button">Antrag herunterladen</button></p></div><figcaption class="example-caption">Der Hauptbutton einer Ansicht.</figcaption></figure>

## Wann verwenden

Nimm einen Button, wenn etwas passiert, sobald jemand ihn betätigt: Ein Formular wird abgeschickt, ein Dialog öffnet sich, eine Datei wird erzeugt. Im HTML ist das immer ein `<button>`.

Nimm einen Aufruf (Call to Action, `.call-to-action`), wenn es woanders hingeht: zu einer anderen Seite, zu einem Formular, zum Mitgliedsantrag. Ein Aufruf ist ein Link (`<a>`), der wie ein Button aussieht und einen Pfeil trägt. Der Pfeil zeigt: Hier geht es weiter.

Die Unterscheidung betrifft die Bedienung. Screenreader sagen Buttons und Links unterschiedlich an, und mit der Tastatur bedient man sie unterschiedlich. Wer einen Link erwartet und einen Button bekommt, ist überrascht – und umgekehrt.

## Wann nicht verwenden

- Für Verweise mitten im Fließtext nimmst du einen [Link](/komponenten/link). Ein Button würde den Lesefluss unterbrechen.
- Für die Bereiche einer Website nimmst du die [Navigation](/komponenten/navigation), keine Reihe von Buttons.
- Für eine Auswahl aus wenigen Möglichkeiten nimmst du [Radio Buttons](/komponenten/radio-button) oder [Checkboxen](/komponenten/checkbox).
- Für etwas, das eingeschaltet bleibt, etwa die Untertitel eines Videos, nimmst du einen [Toggle Button](/komponenten/toggle-button). Zwei Ausnahmen stehen unter [Eingeschaltet](#eingeschaltet).
- Pro Ansicht gibt es nur einen Hauptbutton. Entscheide, was die wichtigste Aktion ist. Alle anderen werden Nebenbuttons.
- Einen Button, der ein ganzes Formular leert, lässt du weg. Wer ihn mit „Absenden“ verwechselt, verliert alle Eingaben auf einmal (Nielsen 2000).

## Anatomie

<figure class="example"><div class="example-stage"><p><a class="call-to-action" href="/komponenten/">Alle Komponenten ansehen</a></p></div><figcaption class="example-caption">Ein Aufruf mit Fläche, Beschriftung und Pfeil.</figcaption></figure>

1. Fläche (<span lang="en">container</span>): trägt die Farbe der Aktion. Sie ist am Anfang gerade und am Ende abgerundet: auf einer Zeile als Halbkreis, auf mehreren Zeilen mit runden Ecken. Eine Form, die auf einer Seite rund ist, wirkt, als zeige sie dorthin. Darum liegt die Rundung am Ende, in Leserichtung (im Deutschen rechts) und passend zum Pfeil des Aufrufs. Die Form mit einer geraden und einer runden Seite stammt von den Streifen im Logo.
2. Beschriftung (<span lang="en">label</span>): sagt, was passiert. Immer Text und immer sichtbar. Nur wenige Buttons dürfen ein Symbol allein zeigen, etwa Schließen, Suchen und Drucken (siehe [Name und Rolle](#name-und-rolle)).
3. Symbol (<span lang="en">icon</span>), optional: steht vor der Beschriftung und unterstützt sie. Hinter ihr stehen nur Symbole, die zeigen, wohin es geht (siehe [Mit Symbol](#mit-symbol)).
4. Pfeil (<span lang="en">arrow</span>), nur beim Aufruf: Er rückt beim Darüberfahren mit dem Mauszeiger ein Stück nach vorn, wenn Bewegung erlaubt ist. Führt der Aufruf zu einer Datei, steht statt des Pfeils das Symbol „Herunterladen“. Führt er auf eine andere Website, steht dort das Symbol „Externer Link“, auch bei einer Datei. Führt er in einen geschützten Bereich, steht dort das Schloss, auf einer anderen Website nach „Externer Link“. „Herunterladen“ rückt beim Darüberfahren ein Stück nach unten, „Externer Link“ nach vorn und oben. Das Schloss bleibt stehen, und mit ihm „Externer Link“ davor.
5. Angaben zur Datei (<span lang="en">file details</span>), nur beim Aufruf zu einer Datei: Format und Größe in Klammern hinter der Beschriftung, in Regular.

## Varianten

| Variante | Klasse | Wofür |
| --- | --- | --- |
| Hauptbutton | `.button` | Die wichtigste Aktion einer Ansicht. Höchstens einer pro Ansicht. |
| Nebenbutton | `.button-secondary` | Weitere Aktionen neben dem Hauptbutton, etwa „Abbrechen“ oder „Entwurf speichern“. |
| Leiser Button | `.button-quiet` | Aktionen mit wenig Gewicht, etwa „Formular drucken“. Sieht aus wie ein Link, hat aber dieselbe Trefferfläche wie die anderen Buttons. |
| Aufruf | `.call-to-action` | Ein Link, der zum nächsten Schritt führt. Höchstens einer pro Abschnitt. |

Warum nur ein Hauptbutton? Ein Hauptbutton zieht den Blick auf sich. Stehen zwei davon nebeneinander, muss man erst überlegen, welcher gemeint ist. Eine klare Rangfolge hilft allen, besonders Menschen mit kognitiven Einschränkungen.

<figure class="example"><div class="example-stage"><div class="stack"><div class="actions"><button type="button" class="button">Antrag absenden</button><button type="button" class="button-secondary">Entwurf speichern</button><button type="button" class="button-quiet">Formular drucken</button></div><p><a class="call-to-action" href="/komponenten/">Alle Komponenten ansehen</a></p></div></div><figcaption class="example-caption">Hauptbutton, Nebenbutton, leiser Button und Aufruf auf der normalen Seitenfläche.</figcaption></figure>

Das betonte Band setzt die Farbrollen neu. Der Hauptbutton wird hellblau mit dunkler Schrift, der Nebenbutton und der leise Button werden weiß. Du musst dafür nichts tun.

<figure class="example"><div class="example-stage"><div class="band band-emphasis"><div class="section page-content stack"><div class="actions"><button type="button" class="button">Antrag absenden</button><button type="button" class="button-secondary">Entwurf speichern</button><button type="button" class="button-quiet">Formular drucken</button></div><p><a class="call-to-action" href="/komponenten/">Alle Komponenten ansehen</a></p></div></div></div><figcaption class="example-caption">Alle Varianten auf dem betonten Band: Die Farben folgen den Rollen des Bandes.<span class="example-on-paper"> Auf Papier wird das Band weiß.</span><span class="example-in-contrast-theme"> Im Kontrastmodus entfällt seine Fläche.</span></figcaption></figure>

### Richtung

Die Rundung zeigt, wohin eine Aktion führt. Für die meisten Aktionen ist das vorwärts, deshalb ist die Rundung am Ende der Normalfall. Zwei Zusatzklassen ändern die Richtung. Du kombinierst sie mit `.button`, `.button-secondary`, `.button-quiet` oder `.call-to-action`.

| Richtung | Zusatzklasse | Form | Wofür |
| --- | --- | --- | --- |
| Vorwärts (Standard) | – | Am Ende abgerundet | Fast alle Aktionen: absenden, speichern, weiter |
| Zurück | `.button-backward` | Am Anfang abgerundet; beim Aufruf zeigt der Pfeil zurück und steht vor dem Text | Schritte zurück, etwa „Zurück zu deinen Angaben“ |
| Ohne Richtung | `.button-nondirectional` | An beiden Enden abgerundet | Aktionen ohne Richtung, etwa „Text kopieren“ oder „Neu laden“. Nicht der Standard. |

Ein Button, der nur ein Symbol zeigt, ist kreisrund. Denn ein Kreuz, eine Lupe oder ein Drucker zeigt in keine Richtung. Gib solchen Buttons die Zusatzklasse `.button-icon-only`. Bei einem leisen Button sieht man den Kreis am Fokusrahmen. Auch die beiden Pfeile eines [Carousels](/komponenten/carousel) sind Kreise, denn dort zeigt schon das Symbol die Richtung. Ein Kreis ist ebenso das Auge in einem [Password Field](/komponenten/password-field). Weil es im Feld steht, ist es mit 44&#8239;px etwas kleiner und hat eine eigene Klasse. In einer Toolbar sind Buttons ohne Wort nur an einem Ende rund. Kreise sind dort schon die Toggle Buttons (siehe [Nur Symbole in einer Toolbar](/komponenten/toolbar#nur-symbole)).

Buttons, die unter sich etwas aufklappen, haben gerade Ecken wie der Bereich, der sich dort öffnet. Das gilt auch für den Button eines [Popovers](/komponenten/popover).

<figure class="example"><div class="example-stage"><div class="stack"><div class="actions"><button type="button" class="button-secondary button-backward">Zurück zu deinen Angaben</button><button type="button" class="button">Weiter zur Übersicht</button></div><p><a class="call-to-action button-backward" href="/komponenten/">Zurück zu allen Komponenten</a></p><div class="actions"><button type="button" class="button-secondary button-nondirectional">Text kopieren</button><button type="button" class="button-quiet button-nondirectional">Neu laden</button></div></div></div><figcaption class="example-caption">Oben ein Schritt zurück und ein Schritt vor, in der Mitte ein Aufruf zurück mit Pfeil vor dem Text, unten zwei Buttons ohne Richtung.</figcaption></figure>

### Mit Symbol

Ein Symbol steht neben der Beschriftung, nicht an ihrer Stelle. Es hilft, einen Button schneller zu finden, wenn seine Bedeutung allen vertraut ist. Ein Button trägt höchstens ein Symbol, und es kommt aus der [Liste aller Symbole](/marke/symbole#alle-symbole). Nur ein Aufruf in einen geschützten Bereich auf einer anderen Website zeigt zwei (siehe [In einen geschützten Bereich](#in-einen-geschützten-bereich)). Das Symbol hat die Farbe der Beschriftung und wächst mit der Schrift.

| Art | Wo das Symbol steht | Wofür |
| --- | --- | --- |
| Symbol und Beschriftung | vor der Beschriftung | eine vertraute Aktion, etwa „Seite drucken“ mit dem Drucker |
| Schritt vor oder zurück | „Weiter“ hinter der Beschriftung, „Zurück“ davor | Buttons, die in einem Formular mit mehreren Schritten vor- oder zurückführen. Rundung und Symbol zeigen in dieselbe Richtung. |
| Aufruf mit Ziel | hinter der Beschriftung, an der Stelle des Pfeils | „Externer Link“, „Geschützter Bereich“ oder „Herunterladen“, je nach Ziel (siehe die Abschnitte darunter) |
| Nur Symbol | allein in einem Button, der meist rund ist, mit verstecktem Namen | nur Schließen, Suchen und Drucken, in Playern auch Abspielen und Pause, in einem Carousel die beiden Pfeile, in einem Password Field das Auge, in einer Toolbar die Symbole zum Bearbeiten von Texten, über der Spalte einer App im Browser „Namen zeigen“ (siehe [Name und Rolle](#name-und-rolle)) |

<figure class="example"><div class="example-stage"><div class="actions"><button type="button" class="button-secondary"><span class="icon icon-print" aria-hidden="true"></span>Seite drucken</button><button type="button" class="button-quiet button-icon-only"><span class="icon icon-close" aria-hidden="true"></span><span class="visually-hidden">Schließen</span></button></div></div><figcaption class="example-caption">Ein Nebenbutton mit Symbol vor der Beschriftung und ein Button „Schließen“ nur mit Symbol.</figcaption></figure>

<figure class="example"><div class="example-stage"><div class="actions"><button type="button" class="button-secondary button-backward"><span class="icon icon-back" aria-hidden="true"></span>Zurück zu deinen Angaben</button><button type="button" class="button">Weiter zur Übersicht<span class="icon icon-forward" aria-hidden="true"></span></button></div></div><figcaption class="example-caption">Bei beiden Buttons steht fest, wohin sie führen. Das Symbol „Zurück“ steht vor den Wörtern, „Weiter“ dahinter.</figcaption></figure>

- Das Symbol bekommt `aria-hidden="true"`. Den Namen gibt die Beschriftung, Screenreader lesen das Symbol nicht vor.
- Zwischen Symbol und Beschriftung liegen 8&#8239;px. Das Symbol ist 1,25&#8209;mal so groß wie die Schrift.
- Kein Symbol als Schmuck und kein Symbol für eine andere Bedeutung als die der Beschriftung.
- Ein Button für den nächsten Schritt sagt, wohin es geht: „Weiter zur Übersicht“, nicht nur „Weiter“. Eine Ausnahme ist ein Formular in Schritten, denn dort hängt oft von der Antwort ab, was folgt (siehe [„Zurück“ und „Weiter“](/layouts/formular-in-schritten#zurueck-und-weiter)).

### Zu einer anderen Website

Führt ein Aufruf auf eine andere Website, bekommt er die Klasse `.link-external` und am Ende den versteckten Text „(externer Link)“. Statt des Pfeils zeigt er dann das Symbol „Externer Link“. So wissen alle vorher, dass sie unsere Websites verlassen. Beim Darüberfahren rückt das Symbol ein Stück nach vorn und oben, wenn Bewegung erlaubt ist. Bei einer Datei auf einer anderen Website ersetzt es auch „Herunterladen“. Der Aufruf öffnet sich im selben Tab, wie jeder Link.

<figure class="example"><div class="example-stage"><p><a class="call-to-action link-external" href="https://www.gesetze-im-internet.de/bitv_2_0/">BITV&nbsp;2.0 lesen<span class="visually-hidden"> (externer Link)</span></a></p></div><figcaption class="example-caption">Ein Aufruf zu einer anderen Website: An der Stelle des Pfeils steht das Symbol „Externer Link“.</figcaption></figure>

### In einen geschützten Bereich

Führt ein Aufruf in einen Bereich, für den man sich anmelden muss, bekommt er die Klasse `.link-protected` und am Ende den versteckten Text „(Anmeldung nötig)“. Statt des Pfeils zeigt er das Schloss. Es bewegt sich beim Darüberfahren nicht, denn ein Schloss zeigt nirgendwohin. Liegt der Bereich auf einer anderen Website, steht vor dem Schloss das Symbol „Externer Link“, und der versteckte Text lautet „(externer Link, Anmeldung nötig)“. Man meldet sich dann auf einer Website an, die nicht dem Verein gehört, und das soll man vorher sehen. Die beiden Symbole sind so groß wie der Pfeil. Sie folgen dem letzten Wort, wenn die Zeile Platz hat, sonst stehen sie in einer eigenen Zeile darunter. So behält die Beschriftung die ganze Breite des Aufrufs, auch bei 200&#8239;% Text auf dem Smartphone.

<figure class="example"><div class="example-stage"><p><a class="call-to-action link-external link-protected" href="https://digitalebarrierefreiheit.sharepoint.com/">Mitgliederbereich öffnen<span class="visually-hidden"> (externer Link, Anmeldung nötig)</span></a></p></div><figcaption class="example-caption">Ein Aufruf in den Mitgliederbereich des Vereins bei Microsoft&nbsp;365: Hinter der Beschriftung stehen „Externer Link“ und das Schloss.</figcaption></figure>

### Zu einer Datei

Führt ein Aufruf zu einer Datei, die schon bereitliegt, bekommt er wie jeder [Link auf eine Datei](/komponenten/link#link-auf-eine-datei) die Klasse `.file-link`. Hinter der Beschriftung stehen Format und Größe in `.file-link-details`, in Regular statt in Semibold. Ist dafür kein Platz, rücken beide gemeinsam in die nächste Zeile. Bei 200&#8239;% Textgröße reicht unter etwa 390&#8239;px Bildschirmbreite auch diese Zeile nicht. Dann brechen Format und Größe um, auf den schmalsten Bildschirmen sogar mitten in einer Angabe.

Statt des Pfeils zeigt der Aufruf das Symbol „Herunterladen“. Beim Darüberfahren rückt es ein Stück nach unten, wenn Bewegung erlaubt ist. Liegt die Datei auf einer anderen Website, zeigt der Aufruf nur das Symbol „Externer Link“.

Erzeugt die Seite die Datei erst, etwa aus den Eingaben in einem Formular, nimm einen Button. Wann eine Datei einen Link und wann einen Button bekommt, steht unter [Datei: Link oder Button?](/komponenten/link#datei-link-oder-button)

<figure class="example"><div class="example-stage"><p><a class="call-to-action file-link" href="https://digitale-barrierefreiheit.org/files/mitgliedsantrag.pdf">Mitgliedsantrag herunterladen <span class="file-link-details">(PDF, 96&#8239;KB)</span></a></p></div><figcaption class="example-caption">Ein Aufruf zu einer Datei: An der Stelle des Pfeils steht das Symbol „Herunterladen“.</figcaption></figure>

### Symbol hinter dem letzten Wort oder am Ende

Am Ende eines Aufrufs steht sein Symbol, zum Beispiel der Pfeil. Hat jemand die Schrift auf dem Smartphone verdoppelt, steht es direkt hinter dem letzten Wort. So bleiben lange Wörter eher ganz.

Du kannst das Symbol auch bei so großer Schrift am Ende lassen. Dann stehen die Symbole mehrerer Aufrufe untereinander, aber die Wörter haben weniger Platz. Sinnvoll ist diese Form, wenn beide Punkte zutreffen:

- Mehrere Aufrufe stehen direkt untereinander.
- Kein Wort darin hat mehr als neun Buchstaben. Solche Wörter bleiben auch bei doppelter Schrift fast immer ganz, wenn der Bildschirm mindestens 360&#8239;px breit ist.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Hinter dem letzten Wort</p><div class="demo-column-window demo-phone-with-large-text stack"><p><a class="call-to-action" href="/digital/praesentationen">Präsentationen gestalten</a></p><p><a class="call-to-action" href="/komponenten/">Komponenten ansehen</a></p></div></div><div class="demo-column stack"><p class="example-side-title">Am Ende des Aufrufs</p><div class="demo-column-window demo-phone-with-large-text stack"><p><a class="call-to-action call-to-action-icon-at-end" href="/marke/farben">Farben finden</a></p><p><a class="call-to-action call-to-action-icon-at-end" href="/marke/symbole">Symbole ansehen</a></p></div></div></div></div><figcaption class="example-caption">Zwei Smartphones mit doppelter Textgröße: Lange Wörter brauchen den Platz am Ende, kurze lassen ihn dem Symbol.</figcaption></figure>

Soll das Symbol am Ende bleiben, gibst du dem Aufruf die Zusatzklasse `.call-to-action-icon-at-end`. Dann gilt:

- Auf einer Seite haben alle Aufrufe diese Klasse oder keiner.
- Auf einen Aufruf mit zwei Symbolen wirkt die Klasse nicht (siehe [In einen geschützten Bereich](#in-einen-geschützten-bereich)). Beide stehen wie immer hinter dem letzten Wort oder in einer eigenen Zeile darunter. Eine Spalte für beide wäre zu breit.

In Fenstern ab 20&#8239;rem Breite sehen beide Formen gleich aus.

## Größen und Abstände

Es gibt eine Größe. Nur in einer [Toolbar](/komponenten/toolbar) sind Buttons etwas kleiner, und in einem schmalen [Carousel](/komponenten/carousel) ist neben ihren Wörtern weniger Platz. Ein Button ist mindestens 48&#8239;px (3&#8239;rem) hoch und 44&#8239;px breit. Die Beschriftung hat innen 24&#8239;px Abstand zu den Seiten. Der Aufruf lässt am Ende Platz für den Pfeil.

| Plattform | Mindestgröße der Trefferfläche |
| --- | --- |
| Web | 44&#8239;×&#8239;44 CSS-Pixel, Höhe 48 CSS-Pixel |
| Android | 48&#8239;×&#8239;48&#8239;dp |
| iOS | 44&#8239;×&#8239;44&#8239;pt |

Große Trefferflächen helfen allen, die zittern, ein Smartphone mit einer Hand bedienen oder eine Maus schwer führen können. Die Höhe wächst mit der Schrift: Bei 200&#8239;% Textgröße wird der Button höher und bricht bei Bedarf um. Feste Höhen gibt es nicht. Die Rundung bleibt dabei so groß wie auf einer Zeile, nämlich die halbe Mindesthöhe. Aus dem Halbkreis werden so runde Ecken, und kein Buchstabe ragt über die Fläche hinaus.

Passen nur wenige Zeichen in eine Zeile, bekommt die Beschriftung in zwei Schritten mehr Platz:

- In Fenstern unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, folgt das Symbol am Ende eines Aufrufs dem letzten Wort. Eine eigene Spalte am Ende braucht es dann nicht mehr, außer in der [Variante mit dem Symbol am Ende](#symbol-hinter-dem-letzten-wort-oder-am-ende). Führt der Aufruf zurück, bleibt der Pfeil vor der Beschriftung.
- Unter 13&#8239;rem Breite rücken die Wörter von Buttons und Aufrufen außerdem näher an den Rand: Die Abstände schrumpfen von 1,5 auf 0,75&#8239;rem, die eines leisen Buttons von 0,75 auf 0,375&#8239;rem. Führt ein Aufruf zurück oder bleibt sein Symbol am Ende, schrumpft der Platz für das Symbol von 3 auf 2,5&#8239;rem. Zwei Symbole stehen in einer eigenen Zeile unter der Beschriftung.

So bleibt bei doppelter Textgröße ab 360&#8239;px Bildschirmbreite auch ein Wort wie „Mitgliedsantrag“ ungeteilt. Das gilt, wenn der Aufruf so breit werden kann wie die Textspalte und sein Symbol nicht am Ende bleibt. Noch längere Wörter kann der Browser auf zwei Zeilen verteilen. Hat ein Button oder Aufruf weniger Platz, etwa in einer Notice, trifft das auch kürzere Wörter. Wo ein langes Wort dann umbricht, legst du mit einer Trennstelle fest (siehe [Trennstelle in langen Wörtern](/digital/bausteine#trennstelle-word-joint)). Auf automatische Silbentrennung verzichten wir am Bildschirm, denn Browser trennen deutsche Wörter ungleichmäßig.

Bricht die Beschriftung eines leisen Buttons um, beginnen alle Zeilen am selben Rand, denn seine Fläche sieht man nicht. Bei den anderen Buttons stehen die Zeilen in der Mitte der Fläche.

Stehen mehrere Buttons nebeneinander, halte mindestens 8&#8239;px Abstand. Auf schmalen Bildschirmen dürfen sie untereinander rutschen. Der Hauptbutton steht dann oben, denn er steht auch im Code zuerst. Eine Ausnahme sind zwei Buttons, die zurück- und weiterführen, zum Beispiel in den Schritten eines Formulars oder in einem [Carousel](/komponenten/carousel). Dort steht der Button zuerst, der zurückführt, im Code wie auf dem Bildschirm. Die Tabulatortaste und Screenreader folgen dann der Richtung. Auch in Studien erwarteten fast alle Menschen „Weiter“ rechts von „Zurück“ (siehe [Quellen](#quellen)). Tausch die Reihenfolge nie nur im Aussehen, denn dann springt der Fokus anders, als man liest.

Der Button „Zurück“ schickt nie das Formular ab. Gib ihm `type="button"` oder nimm dafür einen Link. Sonst führt die Eingabetaste in einem Feld zurück, denn sie löst den ersten Button aus, der das Formular abschickt.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Fläche in der Aktionsfarbe (`blue-700` hell, `blue-300` dunkel), Beschriftung in der Gegenfarbe |
| Zeiger darüber | Fläche eine Stufe dunkler (hell) oder heller (dunkel). Beim Nebenbutton ändern sich so Schrift und Rahmen, und seine Fläche bekommt eine blasse Tönung. Mit [mehr Kontrast](/marke/farben#mehr-kontrast) wird der Rahmen des Nebenbuttons außerdem nach innen doppelt so breit. Nur bei Geräten mit Maus. |
| Gedrückt | Der Button sinkt um einen Pixel nach unten, nur wenn Bewegung erlaubt ist |
| Fokus | Zweifarbiger Fokusrahmen: 3&#8239;px breite Linie in Neutral 950 mit gelbem Saum, im hellen und im dunklen Modus. In den Kontrastmodi von Windows eine Linie in der Hervorhebungsfarbe des Systems, 2&#8239;px vom Button entfernt. |
| Nicht verfügbar | Grau statt in der Aktionsfarbe, ohne Wirkung unter dem Mauszeiger, Mauszeiger „nicht erlaubt“, mit sichtbarer Begründung. Ein Aufruf ist ein Link und hat diesen Zustand nicht. |
| Schreibgeschützt | Gibt es nicht. Ein Button hat keinen Wert, den man lesen, aber nicht ändern könnte. |
| Eingeschaltet | Gibt es nicht. Dafür nimmst du einen [Toggle Button](/komponenten/toggle-button) (siehe [Eingeschaltet](#eingeschaltet)). |
| Lädt | Der Ring aus dem Logo dreht sich vor der Beschriftung, höchstens 5 Sekunden lang; der Button reagiert nicht erneut |

### Fokus

Den Fokusrahmen siehst du, wenn du mit der Tabulatortaste auf einen Button gehst. Er besteht aus einer 3&#8239;px breiten dunklen Linie (Neutral 950) und einem gelben Saum darum. Damit hebt er sich auf jeder Fläche ab: auf Weiß durch die dunkle Linie, auf Marineblau und im dunklen Modus durch den gelben Saum. Im dunklen Modus sieht die dunkle Linie aus wie ein Abstand. Sie trennt den Saum vom hellblauen Hauptbutton, der ähnlich hell ist wie Gelb. Im Kontrastmodus von Windows entfernt der Browser den Saum. Dann bleibt nur die Linie: Sie nimmt die Hervorhebungsfarbe des Systems an und steht 2&#8239;px vom Button ab. So bleibt sie getrennt vom Rahmen, den der Browser um einen Nebenbutton oder einen leisen Button im Fokus in derselben Farbe zeichnet. Komponenten verändern den Fokusrahmen nie. Nur um einen Link im Text ist er seitlich schmaler, damit er zwischen die Wörter passt, und unten kräftiger (siehe [Fokus bei Links](/komponenten/link#fokus)).

Der Fokusrahmen reicht 6&#8239;px über den Rand des Buttons hinaus. Liegt der Button am Rand eines Kastens mit `overflow: hidden` oder `overflow: auto`, schneidet der Kasten den Fokusrahmen dort ab. Gib einem solchen Kasten mindestens 0,5&#8239;rem (8&#8239;px) Innenabstand.

<figure class="example"><div class="example-stage" inert><div class="stack"><div class="actions"><button type="button" class="button demo-focus">Antrag absenden</button><button type="button" class="button-secondary">Entwurf speichern</button></div></div></div><figcaption class="example-caption">Der erste Button zeigt den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> Mit der Tabulatortaste siehst du ihn an den Buttons der anderen Beispiele.</span></figcaption></figure>

<figure class="example example-mode-colors"><div class="example-stage example-stage-dark-mode" inert><div class="actions"><button type="button" class="button">Antrag absenden</button><button type="button" class="button demo-focus">Antrag absenden</button></div></div><figcaption class="example-caption">Derselbe Button im dunklen Modus, ohne und mit Fokus: Eine dunkle Linie trennt ihn vom gelben Saum.</figcaption></figure>

### Nicht verfügbar

Ein Button, der gerade nicht funktioniert, sagt, warum. Ein grauer Button ohne Erklärung lässt Menschen ratlos zurück. Deshalb gilt:

- Nimm lieber `aria-disabled="true"` als `disabled`. Der Button bleibt dann mit der Tastatur erreichbar, und Screenreader lesen ihn und seine Begründung vor. Mit `disabled` überspringt die Tastatur den Button, und die Begründung geht verloren.
- Schreib die Begründung sichtbar zum Button und verknüpfe sie mit `aria-describedby`. In einer Zeile mit Buttons (`.actions`) steht sie unter der ganzen Zeile, in der Farbe von Hilfetexten.
- In einer Toolbar ist die Begründung nicht ständig zu sehen. Sie steht in einem Popover, das sich öffnet, wenn jemand den grauen Button drückt (siehe [Nicht verfügbar in einer Toolbar](/komponenten/toolbar#nicht-verfügbar)). In einem Carousel ist die Zahl die Begründung, zum Beispiel „Bild 5 von 5“.
- Mit `aria-disabled` muss das Skript die Aktion selbst verhindern. Das Attribut allein blockiert nichts.
- Oft ist es besser, den Button aktiv zu lassen und beim Absenden zu erklären, was fehlt. Das ist bei Formularen der Normalfall. Nicht verfügbar ist ein Button nur, solange etwas fehlt, worauf die Person keinen Einfluss hat, etwa die Verbindung zum Internet. In einer Toolbar und in einem [Carousel](/komponenten/carousel) werden auch Buttons grau, die gerade nichts bewirken können, etwa „Wiederholen“ oder bei der letzten Folie „Nächste Folie“.

<figure class="example"><div class="example-stage"><div class="actions"><button type="button" class="button" aria-disabled="true" aria-describedby="button-grund-beispiel">Nachricht senden</button><p id="button-grund-beispiel">Gerade gibt es keine Verbindung zum Internet. Sobald sie wieder steht, kannst du die Nachricht senden.</p></div></div><figcaption class="example-caption">Nicht verfügbar mit sichtbarer Begründung, die mit dem Button verknüpft ist.</figcaption></figure>

Alle drei Arten von Buttons werden grau, wenn sie nicht verfügbar sind. Der Hauptbutton bekommt die hellgraue Fläche und den grauen Rahmen eines nicht verfügbaren Text Fields. Nebenbutton und leiser Button bekommen graue Schrift und einen grauen Rahmen oder eine graue Unterstreichung. Die Form bleibt, damit man den Button wiedererkennt.

<figure class="example"><div class="example-stage" inert><div class="actions"><button type="button" class="button" aria-disabled="true">Nachricht senden</button><button type="button" class="button-secondary" aria-disabled="true">Entwurf speichern</button><button type="button" class="button-quiet" aria-disabled="true">Anhang entfernen</button></div></div><figcaption class="example-caption">Hauptbutton, Nebenbutton und leiser Button, wenn sie nicht verfügbar sind.<span class="example-on-screen"> Das Beispiel ist nur zum Ansehen, die Tabulatortaste überspringt es.</span></figcaption></figure>

### Lädt

Dauert eine Aktion länger als etwa eine Sekunde, zeigt der Button, dass er arbeitet. Er bekommt `aria-busy="true"`, und vor der Beschriftung erscheint der Ring aus dem Logo. Der Ring dreht sich nur, wenn die Person keine reduzierte Bewegung eingestellt hat, und auch dann höchstens 5 Sekunden lang. Danach steht er still, auch wenn die Aktion noch läuft. Die Beschriftung bleibt stehen, damit niemand den Faden verliert.

Die eigentliche Information trägt der Statustext, nicht der Ring: Ein Satz unter dem Button sagt, was gerade passiert, etwa „Der Antrag wird gesendet.“ Er steht in einem Statusbereich (`role="status"`), deshalb lesen Screenreader ihn vor. Das ist nötig, weil nicht alle Screenreader `aria-busy` ansagen. Während der Button lädt, löst ein erneuter Klick nichts aus.

Läuft die Aktion nach fünf Sekunden noch, kommt im Statustext ein Satz dazu: „Das dauert länger als sonst.“ Sonst sähe der stille Ring aus wie ein Fehler.

Das Ergebnis meldest du in einer Notice, die [nach der Aktion erscheint](/komponenten/notice#die-meldung-erscheint-nach-einer-aktion). Sie hat einen eigenen Bereich mit `aria-live`. Lädt ein Teil der Seite, ohne dass jemand einen Button gedrückt hat, nimmst du ein [Ladezeichen](/komponenten/progress#ladezeichen).

<figure class="example"><div class="example-stage"><div class="stack"><p><button type="button" class="button" aria-busy="true">Antrag absenden</button></p><p role="status">Der Antrag wird gesendet.</p></div></div><figcaption class="example-caption">Ladezustand: Der Ring aus dem Logo dreht sich, ein Statusbereich meldet den Vorgang.</figcaption></figure>

### Eingeschaltet

Ein Button löst eine Aktion aus und springt danach zurück. Was eingeschaltet bleibt, bis man es wieder ausschaltet, ist ein [Toggle Button](/komponenten/toggle-button): in HTML eine Checkbox, die wie ein Button aussieht, kein `<button>` mit `aria-pressed`. Denn eine Checkbox funktioniert auch ohne JavaScript. Für eine von wenigen Möglichkeiten, etwa eine Ansicht als Liste oder als Kalender, gibt es den [Segmented Button](/komponenten/segmented-button).

Zwei Buttons sind eine Ausnahme: das Auge in einem [Password Field](/komponenten/password-field) und „Nur Symbole zeigen“ über der [Spalte einer App](/layouts/app-im-browser#nur-symbole). Was sie bewirken, sieht man sofort am Inhalt. Ihr Name sagt, was der nächste Klick bewirkt, zum Beispiel „Passwort verbergen“.

<figure class="example"><div class="example-stage"><div class="stack"><div class="actions"><DbfToggleButton :model-value="true">Fett</DbfToggleButton><DbfToggleButton>Kursiv</DbfToggleButton></div><div class="actions"><button type="button" class="button">Speichern</button></div><div class="field-choices"><label class="field-choice"><input class="field-checkbox" type="checkbox" checked>Entwurf automatisch sichern</label></div></div></div><figcaption class="example-caption">„Fett“ eingeschaltet, „Kursiv“ aus, darunter zum Vergleich der Hauptbutton „Speichern“ und eine ausgewählte Checkbox.</figcaption></figure>

Eingeschaltet bekommt ein Toggle Button eine Fläche im Blau der Buttons, direkt in seinem Rahmen. Eine blaue Fläche steht so für zweierlei: für die Aktion des Hauptbuttons und für alles, was an ist, wie das Kästchen einer ausgewählten Checkbox (siehe [Warum Blau](/komponenten/toggle-button#warum-blau)). Dazu kommt eine [Variante der Pagination](/komponenten/pagination#varianten): Dort steht die Zahl der aktuellen Seite in einem blauen Kästchen. Vom Hauptbutton unterscheiden einen Toggle Button der graue Rahmen, die geringere Höhe und das Häkchen, wenn er eines hat.

Ein Toggle Button ist an beiden Enden abgerundet wie ein [Button ohne Richtung](#richtung). Als Hauptbutton sähe dieser fast aus wie ein eingeschalteter Toggle Button, als Nebenbutton wie ein ausgeschalteter. Darum steht neben Toggle Buttons und Segmented Buttons kein Button ohne Richtung.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus wird der Hauptbutton hellblau mit fast schwarzer Schrift. In den Kontrastmodi von Windows bekommt jeder Button einen Rahmen in der Systemfarbe für Buttons, weil die Flächenfarbe dort entfällt. Ein nicht verfügbarer Button erscheint dort in der Systemfarbe für nicht verfügbaren Text (`GrayText`), in Schrift, Rahmen und Unterstreichung. Im Druck werden Buttons und Aufrufe ausgeblendet, denn auf Papier kann man nichts anklicken. Nur die Beispiele in diesem Handbuch zeigen sie auch gedruckt, als Umriss. Steht auf einer Seite, die gedruckt werden soll, ein wichtiger Aufruf, schreib die Adresse zusätzlich in den Text.

## Verhalten

| Taste | Button | Aufruf (Link) |
| --- | --- | --- |
| Tabulatortaste | Fokus auf den Button | Fokus auf den Link |
| Eingabetaste | Löst die Aktion aus | Öffnet das Ziel |
| Leertaste | Löst die Aktion aus | Scrollt die Seite (Verhalten des Browsers) |

Ein Button löst seine Aktion beim Loslassen aus, nicht beim Drücken. Wer versehentlich drückt, kann den Finger oder Zeiger noch wegziehen.

Auf Touchgeräten gibt es keinen Zustand „Zeiger darüber“. Ein Button darf deshalb nie Informationen erst beim Darüberfahren zeigen.

Bewegung gibt es nur, wenn die Person sie zulässt. Das gilt für das kurze Absinken beim Drücken, für den drehenden Ring und für den Pfeil des Aufrufs oder das Symbol an seiner Stelle. Farbwechsel dauern 120&#8239;ms.

## Barrierefreiheit

### Name und Rolle

Der zugängliche Name eines Buttons ist seine Beschriftung. Screenreader sagen den Namen und die Rolle an – je nach Programm „Schalter“, „Taste“ oder „Schaltfläche“. Ein Aufruf wird als „Link“ angesagt. Führt er auf eine andere Website, endet sein Name mit „(externer Link)“. Führt er zu einer Datei, nennt sein Name auch Format und Größe, etwa „(PDF,&nbsp;96&#8239;KB)“.

Ein Button nur mit Symbol braucht einen Namen. Schreib ihn als Text mit der Klasse `.visually-hidden` in den Button: Screenreader lesen ihn vor, und Übersetzungsprogramme im Browser übersetzen ihn mit. Ein `aria-label` erfüllt die WCAG auch, wird aber nicht immer übersetzt. Das Symbol selbst bekommt `aria-hidden="true"`. Reine Symbolbuttons sind die Ausnahme: nur Schließen, Suchen und Drucken. In Playern kommen Abspielen und Pause dazu, in einem Carousel die beiden Pfeile, in einem [Password Field](/komponenten/password-field) das Auge und in einer Toolbar die [Symbole zum Bearbeiten](/marke/symbole#texte-bearbeiten). Über der Spalte einer App im Browser steht „Namen zeigen“, solange jemand [die Namen ausgeblendet hat](/layouts/app-im-browser#nur-symbole). Alle diese Buttons zeigen ihren Namen zusätzlich als [Tooltip](/komponenten/tooltip), also als kleines Schild am Symbol (siehe [Symbole ohne Wort](/marke/symbole#symbole-ohne-wort)). Der Link zur Startseite ist ein `<a>`, kein Button. Auch er darf nur das Symbol zeigen, ebenso die drei Segmente des [Umschalters für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus) und der [Button „Mehr Kontrast“](/komponenten/header#mehr-kontrast) daneben.

Steht die Beschriftung sichtbar da, schreibst du kein abweichendes `aria-label`. Wer per Sprache steuert, spricht die sichtbare Beschriftung aus. Ein anderer Name im Code würde das verhindern.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Weiße Schrift auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Weiße Schrift auf `blue-800` (Zeiger darüber) | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Dunkle Schrift (`neutral-950`) auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Dunkle Schrift auf `blue-300`, betontes Band | hell | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Rahmen des Nebenbuttons (`neutral-600`) auf Weiß | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen des Nebenbuttons (`neutral-400`) auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Fokuslinie `neutral-950` auf Weiß | hell | 17,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gelber Fokussaum auf `blue-800` (betontes Band) | hell | 8,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Gelber Fokussaum auf `neutral-950` | dunkel | 14,2&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Schrift nicht verfügbarer Hauptbuttons (`neutral-700`) auf `neutral-100` | hell | 6,5&#8239;:&#8239;1 | keine (ausgenommen) |
| Schrift nicht verfügbarer Hauptbuttons (`neutral-300`) auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | keine (ausgenommen) |
| Schrift nicht verfügbarer Nebenbuttons und leiser Buttons (`neutral-700`) auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | keine (ausgenommen) |
| Schrift nicht verfügbarer Nebenbuttons und leiser Buttons (`neutral-300`) auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | keine (ausgenommen) |

Ein nicht verfügbarer Button ist von den Kontrastanforderungen ausgenommen. Seine Schrift erreicht trotzdem mindestens 6,5&#8239;:&#8239;1, damit man ihn noch lesen kann.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.4.6 Kontrast (erhöht), 1.4.11 Nicht-Text-Kontrast, 2.1.1 Tastatur, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 4.1.2 Name, Rolle, Wert. Für Bewegung gilt außerdem 2.3.3 Animation durch Interaktionen.

## Inhaltliche Richtlinien

- Die Beschriftung nennt, was passiert: ein Verb und ein Objekt. „Antrag herunterladen“, „Termin speichern“, „Newsletter abonnieren“.
- Das Wichtigste steht vorn. Viele Menschen lesen nur die ersten zwei Wörter eines Links oder Buttons.
- Kein „Hier klicken“, kein „Mehr“ und, außer in einem Formular in Schritten, kein „Weiter“ ohne Ziel. Screenreader bieten Listen aller Buttons und Links an – dort muss jede Beschriftung allein verständlich sein.
- Schreib nach deutscher Rechtschreibung: nur das erste Wort und Substantive groß. Also „Antrag herunterladen“, nicht „Antrag Herunterladen“.
- Kurz bleiben: zwei bis vier Wörter. Kein Punkt am Ende.
- Bei Dateien nennst du Format und Größe: „Mitgliedsantrag herunterladen (PDF,&nbsp;96&#8239;KB)“.
- Duzen wie im ganzen Auftritt: „Mitglied werden“, nicht „Werden Sie Mitglied“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Ein Hauptbutton „Antrag absenden“, daneben ein Nebenbutton „Entwurf speichern“ | Zwei Hauptbuttons nebeneinander |
| „Satzung herunterladen (PDF,&nbsp;388&#8239;KB)“ | „Hier klicken“ |
| `<a class="call-to-action" href="/mitglied-werden">` für einen Seitenwechsel | `<button>` mit Skript, das die Seite wechselt |
| Nicht verfügbar mit `aria-disabled` und sichtbarer Begründung | `disabled` ohne Erklärung |
| „Seite drucken“ mit dem Drucker davor | Ein Symbol vor jedem Button einer Reihe, nur als Schmuck |
| „Weiter zur Übersicht“ mit dem Symbol „Weiter“ dahinter | „Weiter“ allein, außer in einem Formular in Schritten |
| Einfarbige Fläche in der Aktionsfarbe | Verläufe, Schatten oder Leuchteffekte am Button |
| Rundung am Ende bei „Weiter“, am Anfang bei „Zurück“ (`.button-backward`) | Rundung am Anfang bei „Antrag absenden“ – der Button scheint zurückzuzeigen |
| `.button-nondirectional` für Aktionen ohne Richtung, etwa „Text kopieren“ | An beiden Enden abgerundete Buttons als Standard für alle Aktionen |
| Buttons mit Richtung neben [Toggle Buttons](/komponenten/toggle-button), etwa „Video herunterladen“ | Ein Button ohne Richtung neben Toggle Buttons, an beiden Enden abgerundet wie sie |
| Symbolbutton mit verstecktem Namen „Schließen“ | Symbolbutton ohne Namen |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Sie funktionieren nur auf den passenden Elementen: Buttons auf `<button>`, Aufrufe auf `<a>`. Eine Ausnahme ist „Zurück“ in einem [Formular in Schritten](/layouts/formular-in-schritten): ein Link mit `button-secondary` und `button-backward`. In Vue und Nuxt ist das ein `NuxtLink` mit denselben Klassen.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.button` | Hauptbutton |
| `.button-secondary` | Nebenbutton mit Rahmen |
| `.button-quiet` | Leiser Button, unterstrichen |
| `.call-to-action` | Aufruf: Link mit Pfeil |
| `.link-external` | Zusatz für Aufrufe zu einer anderen Website: Symbol „Externer Link“ statt des Pfeils. Immer mit dem versteckten Text „(externer Link)“. |
| `.link-protected` | Zusatz für Aufrufe in einen geschützten Bereich: das Schloss statt des Pfeils, zusammen mit `.link-external` nach „Externer Link“. Immer mit dem versteckten Text „(Anmeldung nötig)“ oder „(externer Link, Anmeldung nötig)“. |
| `.file-link` mit `.file-link-details` | Zusatz für Aufrufe zu einer Datei: Symbol „Herunterladen“ statt des Pfeils, Format und Größe in Regular |
| `.call-to-action-icon-at-end` | Zusatz für Aufrufe: Das Symbol bleibt auch in Fenstern unter 20&#8239;rem Breite am Ende, statt dem letzten Wort zu folgen. |
| `.button-backward` | Zusatz: am Anfang abgerundet, für Aktionen zurück; beim Aufruf zeigt der Pfeil zurück und steht vor dem Text |
| `.button-nondirectional` | Zusatz für Buttons: an beiden Enden abgerundet, für Aktionen ohne Richtung (nicht der Standard). Nie beim Aufruf, denn er führt immer irgendwohin. |
| `.button-icon-only` | Zusatz für Nebenbuttons, leise Buttons und den Link zur Startseite, wenn sie nur ein Symbol zeigen: macht sie kreisrund, in einer Toolbar an einem Ende rund. Den Namen schreibst du als versteckten Text hinein (siehe [Name und Rolle](#name-und-rolle)). |
| `.actions` | Reihe aus Buttons und Aufrufen, bricht auf schmalen Bildschirmen um. Ein `<p>` darin sagt, warum etwas nicht verfügbar ist, und erscheint unter der ganzen Reihe. |
| `aria-disabled="true"` | Nicht verfügbar (bevorzugt), mit `aria-describedby` auf die Begründung |
| `disabled` | Nur wo `aria-disabled` nicht geht, etwa in einem `<fieldset disabled>`: Die Tabulatortaste überspringt den Button dann. Die Begründung steht trotzdem sichtbar dabei. |
| `aria-busy="true"` | Lädt: Ring vor der Beschriftung (nur `.button`) |

Steht in der Beschriftung ein weiteres Element, etwa ein Wort mit `lang`, setzt du die ganze Beschriftung in ein `<span>`. Sonst rücken ihre Teile auseinander.

```html
<!-- Hauptbutton: Aktion -->
<button type="submit" class="button">
  Antrag absenden
</button>

<!-- Nebenbutton und leiser Button in einer Reihe -->
<div class="actions">
  <button type="button" class="button-secondary">
    Entwurf speichern
  </button>
  <button type="button" class="button-quiet">
    Formular drucken
  </button>
</div>

<!-- Aufruf: führt zu einer anderen Seite -->
<a
  class="call-to-action"
  href="/mitglied-werden">Mitgliedsantrag ansehen</a>

<!-- Aufruf zu einer anderen Website:
     kein Leerzeichen vor </a> -->
<a
  class="call-to-action link-external"
  href="https://www.gesetze-im-internet.de/bitv_2_0/">BITV 2.0 lesen<span
    class="visually-hidden"> (externer Link)</span></a>

<!-- Aufruf in einen geschützten Bereich auf einer
     anderen Website -->
<a
  class="call-to-action link-external link-protected"
  href="https://digitalebarrierefreiheit.sharepoint.com/">Mitgliederbereich öffnen<span
    class="visually-hidden"> (externer Link, Anmeldung nötig)</span></a>

<!-- Aufruf zu einer Datei -->
<a
  class="call-to-action file-link"
  href="/files/mitgliedsantrag.pdf">Mitgliedsantrag herunterladen
  <span class="file-link-details">(PDF, 96&#8239;KB)</span></a>

<!-- Richtung: zurück und ohne Richtung -->
<button
  type="button"
  class="button-secondary button-backward">
  Zurück zu deinen Angaben
</button>
<a
  class="call-to-action button-backward"
  href="/komponenten/">Zurück zu allen Komponenten</a>
<button
  type="button"
  class="button-secondary button-nondirectional">
  Text kopieren
</button>

<!-- Nicht verfügbar, mit Begründung -->
<div class="actions">
  <button
    type="button"
    class="button"
    aria-disabled="true"
    aria-describedby="grund">
    Nachricht senden
  </button>
  <p id="grund">
    Gerade gibt es keine Verbindung zum Internet.
    Sobald sie wieder steht, kannst du die
    Nachricht senden.
  </p>
</div>

<!-- Lädt -->
<button type="submit" class="button" aria-busy="true">
  Antrag absenden
</button>
<p role="status">Der Antrag wird gesendet.</p>

<!-- Symbol vor der Beschriftung -->
<button type="button" class="button-secondary">
  <span class="icon icon-print" aria-hidden="true"></span>
  Seite drucken
</button>

<!-- Schritt vor: Symbol hinter der Beschriftung -->
<button type="submit" class="button">
  Weiter zur Übersicht
  <span class="icon icon-forward" aria-hidden="true"></span>
</button>

<!-- Nur Symbol -->
<button type="button" class="button-quiet button-icon-only">
  <span class="icon icon-close" aria-hidden="true"></span>
  <span class="visually-hidden">Schließen</span>
</button>
```

Gib bei jedem `<button>` den `type` an. Ohne Angabe schickt ein Button in einem Formular das Formular ab.

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfButton`

```vue-html
<DbfButton
  variant="primary"
  :loading="isSending"
  loading-label="Die Nachricht wird gesendet."
  :disabled-reason="isOnline
    ? undefined
    : 'Gerade gibt es keine Verbindung zum Internet. '
      + 'Sobald sie wieder steht, kannst du die '
      + 'Nachricht senden.'"
  @click="send">
  Nachricht senden
</DbfButton>
```

```ts
const {
  variant = 'primary',
  direction = 'forward',
  type = 'button',
  loading = false,
  loadingLabel,
  slowLabel = 'Das dauert länger als sonst.',
  disabledReason,
} = defineProps<{
  variant?: 'primary' | 'secondary' | 'quiet'
  direction?: 'forward' | 'backward' | 'none'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  loadingLabel?: string
  slowLabel?: string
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
| `slowLabel` | Prop | `string` | `'Das dauert länger als sonst.'` | Der Satz, der dort dazukommt, sobald der Ring stillsteht |
| `disabledReason` | Prop | `string` | – | Macht den Button nicht verfügbar (`aria-disabled`) und zeigt die Begründung sichtbar an, verknüpft über `aria-describedby` mit einer ID aus `useId()`. In einer `DbfToolbar` steht die Begründung in einem Popover, das sich öffnet, wenn jemand den Button drückt. |
| `click` | Event | `[event: MouseEvent]` | – | Wird nicht ausgelöst, solange `loading` oder `disabledReason` gesetzt ist |
| `default` | Slot | – | – | Die Beschriftung. Die Komponente setzt sie selbst in ein `<span>`. |
| `icon` | Slot | – | – | Optionales Symbol vor der Beschriftung, wird mit `aria-hidden` versehen |
| `trailingIcon` | Slot | – | – | Optionales Symbol hinter der Beschriftung, nur „Weiter“ für den nächsten Schritt; wird mit `aria-hidden` versehen. Ziele wie andere Websites, geschützte Bereiche und Dateien erreicht ein Aufruf, kein Button. |

Einen Prop `disabled` ohne Begründung gibt es bewusst nicht. Wer einen Button auf „nicht verfügbar“ setzt, muss sagen, warum.

### `DbfCallToAction`

```vue-html
<DbfCallToAction to="/mitglied-werden">
  Mitgliedsantrag ansehen
</DbfCallToAction>

<DbfCallToAction
  to="/files/satzung.pdf"
  :file="{ format: 'PDF', bytes: 396900 }">
  Satzung herunterladen
</DbfCallToAction>
```

```ts
const {
  to,
  file,
  direction = 'forward',
  signInRequired = false,
  iconAtEnd = false,
} = defineProps<{
  to: string
  file?: { format: string; bytes: number }
  direction?: 'forward' | 'backward'
  signInRequired?: boolean
  iconAtEnd?: boolean
}>()

defineSlots<{
  default(): any
}>()
```

`DbfCallToAction` rendert ein `<NuxtLink :to="to" class="call-to-action">`, wie `DbfLink`. Ziele in der App öffnen sich so ohne Neuladen, alle anderen als normaler Link im selben Tab. Bei einem Ziel auf einer anderen Website setzt die Komponente selbst `.link-external` und den versteckten Text „(externer Link)“. Mit `signInRequired` setzt sie `.link-protected` und den versteckten Text „(Anmeldung nötig)“, auf einer anderen Website „(externer Link, Anmeldung nötig)“, wie `DbfLink`. Führt der Aufruf zu einer Datei, gibst du mit `file` ihr Format und ihre Größe in Byte an. Die Komponente setzt dann wie `DbfLink` die Klasse `.file-link` und schreibt Format und Größe in KB oder MB in `.file-link-details`. Außerdem setzt sie `external`, damit der Browser die Datei lädt, statt dass die App sie als eigene Seite sucht. `file` gilt nur mit der Richtung `forward`, denn das Symbol „Herunterladen“ steht immer hinter dem Text. `direction` wirkt wie beim `DbfButton`; bei `backward` zeigt der Pfeil zurück und steht vor dem Text. Eine Richtung `none` gibt es beim Aufruf nicht, denn er führt immer irgendwohin. Mit `iconAtEnd` setzt die Komponente `.call-to-action-icon-at-end`: Das Symbol bleibt auch bei großer Schrift am Ende. Ein Aufruf hat keinen Ladezustand und keinen Zustand „nicht verfügbar“: Ein Link, der nirgendwohin führt, gehört nicht auf die Seite.

### `DbfIconButton`

```vue-html
<DbfIconButton
  icon="close"
  label="Schließen"
  @click="close" />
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

`DbfIconButton` ist der runde Button, der nur ein Symbol zeigt (`.button-icon-only`). `icon` lässt nur die drei Symbole zu, die überall als Button ohne Wort stehen dürfen. `label` ist Pflicht: Die Komponente schreibt den Namen als versteckten Text (`.visually-hidden`) in den Button und zeigt ihn als [Tooltip](/komponenten/tooltip). Der Link zur Startseite ist ein `<a>` und gehört nicht zu dieser Komponente. In einer Toolbar nimmst du statt `DbfIconButton` einen [`DbfToolbarButton`](/komponenten/toolbar#dbftoolbarbutton). Die Pfeile eines Carousels bringt [`DbfCarousel`](/komponenten/carousel#dbfcarousel) selbst mit.

## Schnittstelle: Jetpack Compose

```kotlin
enum class DbfButtonVariant { Primary, Secondary, Quiet }
enum class DbfButtonDirection { Forward, Backward, None }

@Composable
fun DbfButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: DbfButtonVariant = DbfButtonVariant.Primary,
    direction: DbfButtonDirection =
        DbfButtonDirection.Forward,
    disabledReason: String? = null,
    loading: Boolean = false,
    content: @Composable RowScope.() -> Unit,
)
```

```kotlin
DbfButton(
    onClick = { viewModel.send() },
    loading = state.isSending,
) {
    Text("Antrag absenden")
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/button_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/button_light.png" alt="Drei Buttons untereinander: gefüllt, umrahmt und unterstrichen" width="360" height="216"></picture></div><figcaption class="example-caption">Die Varianten in einer Android-App: <code>Primary</code>, <code>Secondary</code> und <code>Quiet</code>.</figcaption></figure>

<figure class="example"><div class="example-stage"><picture><source srcset="/android/button-states_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/button-states_light.png" alt="Ein Button mit einem Ring und ein Button mit einer Begründung darunter" width="360" height="252"></picture></div><figcaption class="example-caption">Oben lädt der Button (<code>loading</code>), unten ist er nicht verfügbar (<code>disabledReason</code>).</figcaption></figure>

- Grundlage ist für alle drei Varianten `Button` aus Material&nbsp;3. Fläche, Rahmen und Unterstreichung einer Variante setzt die Komponente selbst.
- Die Form ist für `Forward` `RoundedCornerShape(topEnd = r, bottomEnd = r)`, für `Backward` `RoundedCornerShape(topStart = r, bottomStart = r)` und für `None` `RoundedCornerShape(r)`, mit `r` gleich `DbfTokens.Sizes.radiusButtonEnd` (24&#8239;dp, die halbe Mindesthöhe). Auf einer Zeile ist das Ende ein Halbkreis, auf mehreren Zeilen hat es runde Ecken. `Start` und `End` folgen der Leserichtung; in Sprachen mit Schrift von rechts nach links wechselt die Rundung also die Seite.
- Die Mindesthöhe ist 48&#8239;dp (`DbfTokens.Sizes.targetAndroid`); `minimumInteractiveComponentSize()` sichert die Trefferfläche.
- Die Beschriftung verwendet einen Textstil in `sp` und darf umbrechen. Der Button wächst mit der Schriftgröße bis 200&#8239;%. Stehen mehrere Buttons nebeneinander, setzt du sie in `DbfActions` (siehe [Buttons nebeneinander in Android-Apps](/digital/android#buttons-nebeneinander-dbfactions)). Reicht der Platz nicht, rutschen sie dort in die nächste Zeile.
- Mit dem Fokus, etwa über eine Tastatur, zeigt der Button den Fokusrahmen wie im Web. Das ist eine Linie in `focusInner` von 3&#8239;dp (`DbfTokens.Sizes.focusOutline`) mit einem Saum in `focusOuter` bis 6&#8239;dp (`DbfTokens.Sizes.focusHalo`).
- `loading = true` zeigt den Ring aus dem Logo und setzt `Modifier.semantics { stateDescription = "Wird geladen" }`. Klicks werden ignoriert. Der Ring dreht sich höchstens 5 Sekunden lang; ist „Animationen entfernen“ in den Bedienungshilfen aktiv, steht er von Anfang an still. Was passiert, meldet ein Statustext mit `liveRegion = LiveRegionMode.Polite`.
- Unter dem Mauszeiger, etwa auf einem Tablet mit Maus, ändert sich der Button wie im Web, auch mit mehr Kontrast.
- `disabledReason` macht den Button nicht verfügbar und zeigt die Begründung sichtbar unter ihm, wie `disabledReason` in Vue: mit 8&#8239;dp Abstand und in der Farbe von Hilfetexten (`textMuted`). In `DbfActions` steht sie unter der ganzen Zeile. Einen Parameter `enabled` gibt es bewusst nicht. Der Button bleibt fokussierbar, löst seine Aktion nicht aus und bekommt `Modifier.semantics { disabled() }` und die Farben `surfaceDisabled`, `borderDisabled` und `textDisabled`. TalkBack würde die Begründung erst beim Weiterwischen vorlesen. Deshalb nennt der Button sie auch in seiner Zustandsbeschreibung (`stateDescription`). Wie TalkBack beides ansagt, ist auf einem Gerät noch zu prüfen. In einer `DbfToolbar` steht die Begründung in einem Popover, und der Button bekommt kein `disabled()` (siehe [Schnittstelle der Toolbar in Jetpack Compose](/komponenten/toolbar#schnittstelle-jetpack-compose)).
- Ein Symbol neben der Beschriftung steht in `content`: ein [`DbfIcon`](/digital/android#farben-schrift-und-symbole) vor dem `Text`, für den nächsten Schritt dahinter. Den Abstand von 8&#8239;dp setzt der Button. Das Symbol ist 1,25&#8209;mal so groß wie die Schrift, also in `sp` gemessen, und wächst mit ihr.
- In einem schmalen Fenster mit großer Schrift stehen der Ring, das Symbol und die Beschriftung untereinander. So hat die Beschriftung die ganze Zeile, und Wörter bleiben eher ganz.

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

<figure class="example"><div class="example-stage"><picture><source srcset="/android/icon-button_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/icon-button_light.png" alt="Drei Symbole nebeneinander: Lupe, Drucker und Kreuz" width="360" height="88"></picture></div><figcaption class="example-caption"><code>DbfIconButton</code> für Suchen, Drucken und Schließen.</figcaption></figure>

- `DbfIconButton` zeigt nur ein Symbol. Grundlage ist `IconButton` aus Material&nbsp;3 mit 48&#8239;dp Trefferfläche und dem Symbol des Systems aus Material Symbols Rounded.
- Der Button ist rund (`CircleShape`), auch sein Fokusrahmen.
- `label` ist Pflicht. Der Name wird die `contentDescription` des Symbols und der Text eines `PlainTooltip` in einer `TooltipBox`, der bei langem Drücken und mit der Maus erscheint. Der Tooltip bleibt stehen, bis man woanders hintippt (siehe [Schnittstelle des Tooltips in Jetpack Compose](/komponenten/tooltip#schnittstelle-jetpack-compose)).

## Schnittstelle: SwiftUI

```swift
DbfButton("Antrag absenden", variant: .primary) {
    model.send()
}

// oder als Stil für einen Systembutton
Button("Antrag absenden") { model.send() }
    .buttonStyle(.dbfPrimary)
```

```swift
public enum DbfButtonVariant {
    case primary, secondary, quiet
}
public enum DbfButtonDirection {
    case forward, backward, none
}

public struct DbfButton: View {
    public init(
        _ title: LocalizedStringKey,
        variant: DbfButtonVariant = .primary,
        direction: DbfButtonDirection = .forward,
        disabledReason: LocalizedStringKey? = nil,
        isLoading: Bool = false,
        action: @escaping () -> Void
    )
}

extension ButtonStyle where Self == DbfButtonStyle {
    public static var dbfPrimary: DbfButtonStyle { get }
    public static var dbfSecondary: DbfButtonStyle { get }
    public static var dbfQuiet: DbfButtonStyle { get }
}
```

- Die Fläche ist für `.forward` `UnevenRoundedRectangle(topLeadingRadius: 0, bottomLeadingRadius: 0, bottomTrailingRadius: r, topTrailingRadius: r)` mit `r` gleich `DbfTokens.Sizes.radiusButtonEnd`, höchstens der halben Höhe, für `.backward` gespiegelt (`Leading` gerundet) und für `.none` `RoundedRectangle(cornerRadius: r)`. `Leading` und `Trailing` folgen der Leserichtung.
- Die Schrift ist `Font.custom("Inter", size: DbfTokens.Sizes.textSizeBody, relativeTo: .body)` und wächst mit <span lang="en">Dynamic Type</span>, auch in den großen Stufen. Abstände wachsen mit `@ScaledMetric(relativeTo: .body)`.
- Die Mindesthöhe ist 44&#8239;pt (`DbfTokens.Sizes.targetIos`). Bei großen Schriftstufen darf die Beschriftung umbrechen; stehen zwei Buttons nebeneinander, wechseln sie mit `ViewThatFits` untereinander.
- Die Fläche ist immer deckend, nie Liquid Glass.
- `disabledReason` macht den Button nicht verfügbar (`.disabled(true)`) und zeigt die Begründung sichtbar unter ihm, wie `disabledReason` in Vue. VoiceOver erreicht den Button weiter und sagt an, dass er gedimmt ist. Die Begründung bekommt er als `.accessibilityHint`. Ob VoiceOver sie dort vorliest, ist auf einem Gerät noch zu prüfen. In einer `DbfToolbar` steht die Begründung in einem Popover, und der Button bekommt kein `.disabled(true)` (siehe [Schnittstelle der Toolbar in SwiftUI](/komponenten/toolbar#schnittstelle-swiftui)). Ein Systembutton mit `.buttonStyle(.dbfPrimary)` und `.disabled(true)` bekommt dieselben Farben, seine Begründung schreibst du selbst daneben.
- `isLoading` zeigt den Ring aus dem Logo und setzt `.accessibilityValue("Wird geladen")`. Der Ring dreht sich höchstens 5 Sekunden lang; bei `accessibilityReduceMotion` steht er von Anfang an still. Was passiert, meldet ein Statustext, den VoiceOver mit `AccessibilityNotification.Announcement` vorliest.
- Ist „Fetter Text“ aktiv (`legibilityWeight == .bold`), wird die Beschriftung eine Stufe kräftiger.
- Ein Symbol neben der Beschriftung kommt als `Label` in den Button, etwa `Label("Seite drucken", systemImage: "printer")`. VoiceOver liest nur den Text. Für den nächsten Schritt steht das Symbol hinter dem Text (`chevron.forward`, das der Leserichtung folgt).

```swift
DbfIconButton(.close, label: "Schließen") { dismiss() }
```

- `DbfIconButton` zeigt nur ein Symbol: ein `Button` mit `Label(label, systemImage:)` und `.labelStyle(.iconOnly)`, mit den SF Symbols `xmark`, `magnifyingglass` und `printer`.
- Der Button ist rund (`Circle()`), auch sein Fokusrahmen.
- VoiceOver liest `label` vor. `.help(label)` zeigt den Namen als Tooltip, wenn ein Zeiger darüberfährt. Die Trefferfläche misst mindestens 44&#8239;×&#8239;44&#8239;pt.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-action` | Fläche des Hauptbuttons und des Aufrufs |
| `--dbf-color-role-action-hover` | Fläche beim Darüberfahren |
| `--dbf-color-role-on-action` | Beschriftung auf der Fläche |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Beschriftung des Neben- und des leisen Buttons |
| `--dbf-link-underline`, `--dbf-link-underline-hover`, `--dbf-link-underline-offset` (über `link-underline` und `link-underline-hover`) | Unterstreichung des leisen Buttons: Stärke, Stärke beim Darüberfahren und Abstand zur Grundlinie |
| `--dbf-color-role-border-control` | Rahmen des Nebenbuttons |
| `--dbf-tint-hover` | Deckkraft der Tönung des Nebenbuttons unter dem Mauszeiger |
| `--dbf-color-role-surface-disabled`, `--dbf-color-role-border-disabled`, `--dbf-color-role-text-disabled` | Nicht verfügbar: Fläche des Hauptbuttons, Rahmen, Schrift |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Fokusrahmen |
| `--dbf-radius-button-end` | Rundung am Ende (beziehungsweise am Anfang oder an beiden Enden): die halbe Mindesthöhe |
| `--dbf-border-control` (über `border-control`) | Rahmenstärke 2&#8239;px |
| `--dbf-focus-outline`, `--dbf-focus-halo`, `--dbf-focus-gap` | Stärke von Fokuslinie und Fokussaum, Abstand der Linie im Kontrastmodus |
| `DbfTokens.Sizes.focusOutline`, `DbfTokens.Sizes.focusHalo` | Fokusrahmen in Android-Apps |
| `--dbf-target-web`; in Compose `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), in SwiftUI `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindestgröße der Trefferfläche |
| `--dbf-motion-duration-quick`, `--dbf-motion-easing-standard` (über `ease-standard`) | Dauer und Kurve der Farbwechsel |
| `--dbf-icon-scale-default`, `icon-forward`, `icon-back`, `icon-external`, `icon-protected`, `icon-download` | Größe und Form des Pfeils im Aufruf, der Symbole „Externer Link“, „Geschützter Bereich“ und „Herunterladen“ an seiner Stelle und der Symbole in Buttons |
| `--dbf-reading-direction` | Spiegelt den Pfeil des Aufrufs in Sprachen mit Schrift von rechts nach links |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Link](/komponenten/link) – für Verweise im Text und in Linklisten
- [Toggle Button](/komponenten/toggle-button){lang=en} – bleibt eingeschaltet, bis man ihn ausschaltet
- [Segmented Button](/komponenten/segmented-button){lang=en} – lässt eine von wenigen Möglichkeiten wählen
- [Toolbar](/komponenten/toolbar) – fasst Buttons zusammen, die auf denselben Inhalt wirken
- [Progress](/komponenten/progress){lang=en} – zeigt, dass ein Teil der Seite lädt oder wie weit etwas ist
- [Dialog](/komponenten/dialog) – öffnet sich oft über einen Button
- [Popover](/komponenten/popover){lang=en} – öffnet sich direkt neben seinem Button
- [Tooltip](/komponenten/tooltip) – zeigt den Namen eines Buttons, der nur ein Symbol hat
- [Bausteine für Seiten](/digital/bausteine) – das betonte Band, auf dem Aufrufe oft stehen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2023): [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.4.13 [Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.5 [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.3.3 [Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html){lang=en}.
- W3C (2023): [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/), `aria-disabled` und `aria-busy`.
- Mozilla (2026): [forced-colors CSS media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors){lang=en} – Kontrastmodi von Windows.
- Fitts (1954): [The information capacity of the human motor system in controlling the amplitude of movement](https://doi.org/10.1037/h0055392){lang=en}. <span lang="en">Journal of Experimental Psychology</span> 47(6), 381–391.
- Nielsen (2000): [Reset and Cancel Buttons](https://www.nngroup.com/articles/reset-and-cancel-buttons/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Nielsen (2009): [First 2 Words: A Signal for the Scanning Eye](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Couper, Baker und Mechling (2011): [Placement and Design of Navigation Buttons in Web Surveys](https://www.surveypractice.org/article/3054-placement-and-design-of-navigation-buttons-in-web-surveys){lang=en}. <span lang="en">Survey Practice</span> 4(1) – 1.720 Menschen füllten die Umfrage aus. Stand „Zurück“ links von „Weiter“, drückten 5&#8239;% mindestens einmal auf „Zurück“. Stand es rechts davon, waren es rund 20&#8239;%. In zwei früheren Umfragen standen „Zurück“ und „Weiter“ an den beiden Rändern der Seite. Damals drückten die Befragten öfter auf „Zurück“, wenn es links stand.
- Romano Bergstrom und andere (2016): [Navigation Buttons in Web-Based Surveys](https://www.surveypractice.org/article/2826.pdf){lang=en}. <span lang="en">Survey Practice</span> 9(1) – 39 von 41 Menschen wollten „Weiter“ rechts von „Zurück“ haben. Schneller waren sie damit nicht.
- Nichols und andere (2022): [Linear Navigation Guideline](https://web.archive.org/web/20240701055215/https://www.fcsm.gov/assets/files/docs/2022-conference-docs/H5.1_Nichols%20Feuer%20Katz%20Horwitz%20Olmsted-Hawala%20Holland.pdf){lang=en}. Folien eines Vortrags, <span lang="en">US Census Bureau</span> – 400 Menschen sahen zwei Buttons ohne Wörter. Über 97&#8239;% wählten den rechten, um weiterzukommen.
- W3C (2021): [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/){lang=en}.
- Google (2026): [Compose Material 3 – Release Notes](https://developer.android.com/jetpack/androidx/releases/compose-material3){lang=en}.
