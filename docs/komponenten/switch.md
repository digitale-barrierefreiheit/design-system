---
title: Switch
description: Ein Switch schaltet eine Einstellung sofort ein oder aus, mit einem Knopf, der hin- und hergleitet. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Switch</span>

<p class="lead">Ein Switch ist ein Schalter für eine Einstellung. Du schaltest sie damit ein oder aus, und das gilt sofort. Ist die Einstellung aus, steht der Knopf des Switches links. Ist sie an, steht er rechts.</p>

Status: Entwurf. Wie ein eingeschalteter Switch aussieht und wo er steht, hat der Verein im Dezember 2026 entschieden (Entscheidungen D&#8209;081 und D&#8209;094). Über andere Regeln hat er noch nicht entschieden. Sie tragen den Zusatz „(Vorschlag)“ und stehen ebenfalls in D&#8209;081. Die Schnittstellen können sich bis zur Prüfung durch den Verein noch ändern.

<figure class="example"><div class="example-stage"><DbfSwitchGroup legend="Einstellungen für Videos" hint="Sie gelten für alle Videos, bis du sie änderst."><DbfSwitch :model-value="true">Untertitel</DbfSwitch><DbfSwitch :model-value="false">Gebärdensprache</DbfSwitch><DbfSwitch :model-value="false" hint="Eine Stimme beschreibt, was im Bild zu sehen ist.">Audiodeskription</DbfSwitch></DbfSwitchGroup></div><figcaption class="example-caption">Drei Einstellungen: „Untertitel“ ist an, die anderen beiden sind aus.<span class="example-on-screen"> Schalte sie um und sieh, was sich ändert.</span></figcaption></figure>

## Wann verwenden

- Nimm einen Switch für eine Einstellung, die an oder aus ist, sofort gilt und bleibt, bis man sie ändert (Vorschlag).
- Switches stehen untereinander in einer Liste von Einstellungen (Vorschlag), etwa auf der Seite „Einstellungen“ einer App.
- Auch in einem [Popover](/komponenten/popover) mit wenigen Einstellungen darf ein Switch stehen (Entscheidung D&#8209;094), etwa unter „Untertitel einstellen“ bei einem Video.

## Wann nicht verwenden

- In einem Formular, das man abschickt, nimmst du eine [Checkbox](/komponenten/checkbox) (Vorschlag). Dort gilt eine Antwort erst nach dem Abschicken. Ein Switch verspricht aber, dass sie sofort gilt.
- Auch für eine freiwillige Wahl oder eine Einwilligung nimmst du eine Checkbox.
- Hätte schon ein versehentlicher Klick ernste Folgen, nimmst du eine Checkbox und einen Button „Speichern“ (Vorschlag), etwa für „Öffentliches Profil“. Ein Switch wirkt sofort.
- Gilt etwas nur für einen Inhalt und schaltet man es direkt daneben ein und aus, nimmst du einen [Toggle Button](/komponenten/toggle-button) (Vorschlag). Beispiele sind „Untertitel“ unter einem Video und „Fett“ in einem Texteditor.
- Haben beide Möglichkeiten einen eigenen Namen, etwa „Liste“ und „Kalender“, nimmst du einen [Segmented Button](/komponenten/segmented-button). Ein Switch kennt nur „an“ und „aus“.

## Anatomie

<figure class="example"><div class="example-stage"><DbfSwitchGroup legend="Einstellungen für Videos"><DbfSwitch :model-value="true" show-check-mark hint="Eine Stimme beschreibt, was im Bild zu sehen ist.">Audiodeskription</DbfSwitch></DbfSwitchGroup></div><figcaption class="example-caption">Ein Switch, der an ist: Bahn, Knopf, Beschriftung und Hilfetext, hier auch mit Häkchen.</figcaption></figure>

1. Gruppenbeschriftung (<span lang="en">legend</span>): nennt das Thema der Einstellungen. Sie steht in Semibold über der Gruppe.
2. Bahn (<span lang="en">track</span>): In ihr bewegt sich der Knopf. Ist die Einstellung an, ist die Bahn blau gefüllt (Entscheidung D&#8209;081).
3. Knopf (<span lang="en">thumb</span>): ein Kreis am Anfang oder am Ende der Bahn.
4. Häkchen (<span lang="en">check mark</span>), optional: steht bei einem eingeschalteten Switch an der Stelle, die der Knopf frei macht. Es sieht aus wie das Häkchen einer Checkbox. Wann du es zeigst, steht unter [Mit oder ohne Häkchen](#mit-oder-ohne-häkchen).
5. Beschriftung (<span lang="en">label</span>): nennt, was der Switch einschaltet.
6. Hilfetext (<span lang="en">hint</span>), optional: ein kurzer Satz unter der Beschriftung, in der Farbe für Nebentext.

Die Bahn ist an beiden Enden rund (Vorschlag), denn ein Switch zeigt wie ein [Toggle Button](/komponenten/toggle-button) in keine Richtung.

## Varianten

Auf Websites hat ein Switch immer dieselbe Form und Größe. Du wählst nur, ob er ein Häkchen zeigt und wo er steht. In Apps hat der Switch die Form, die Android oder iOS vorgibt (Vorschlag).

### Mit oder ohne Häkchen

Ein Switch zeigt normalerweise kein Häkchen (Entscheidung D&#8209;081). Dass die Einstellung an ist, zeigen zwei Zeichen: die blaue Fläche und der Knopf am Ende der Bahn. Viele kennen solche Switches aus ihren Apps.

Du kannst ein Häkchen dazunehmen (Entscheidung D&#8209;081). Es sagt ausdrücklich, dass die Einstellung an ist. Das Häkchen ist sinnvoll, wenn mindestens einer dieser Punkte zutrifft (Vorschlag):

- Viele Menschen, die deine Seite nutzen, haben selten mit Apps zu tun. Sie wissen vielleicht nicht, welches Ende der Bahn „an“ bedeutet.
- Auf der Seite steht nur ein Switch. Dann sieht man nicht, wie ein Switch im anderen Zustand aussieht, und hält das Blau vielleicht einfach für die Farbe des Switches.
- Es hätte Folgen, wenn jemand „an“ und „aus“ verwechselt. Wer zum Beispiel denkt, dass die Erinnerungen an sind, obwohl sie aus sind, verpasst vielleicht einen Termin.

Das Häkchen hilft auch Menschen, die mit starker Bildschirmvergrößerung arbeiten. Sie sehen oft nur einen Switch und keinen zweiten zum Vergleichen. Wer Farben nicht unterscheiden kann, erkennt einen eingeschalteten Switch auch ohne Häkchen: an der gefüllten Bahn und am Ort des Knopfs.

<figure class="example"><div class="example-stage"><div class="demo-columns"><DbfSwitchGroup class="demo-column" legend="Standard"><DbfSwitch :model-value="true">Untertitel</DbfSwitch><DbfSwitch :model-value="false">Audiodeskription</DbfSwitch></DbfSwitchGroup><DbfSwitchGroup class="demo-column" legend="Mit Häkchen"><DbfSwitch :model-value="true" show-check-mark>Untertitel</DbfSwitch><DbfSwitch :model-value="false" show-check-mark>Audiodeskription</DbfSwitch></DbfSwitchGroup></div></div><figcaption class="example-caption">Das Häkchen erscheint nur, wenn ein Switch an ist.<span class="example-with-more-contrast"> Auf deinem Gerät ist mehr Kontrast eingestellt, deshalb erscheint es in beiden Gruppen.</span></figcaption></figure>

Soll das Häkchen erscheinen, gibst du jedem Switch die Zusatzklasse `.switch-with-check-mark` (Vorschlag). Auf einer Seite zeigen entweder alle eingeschalteten Switches ein Häkchen oder keiner (Vorschlag).

Manche Menschen haben auf ihrem Gerät mehr Kontrast eingestellt. Auf Websites zeigt ihnen jeder eingeschaltete Switch ein Häkchen, auch wenn du es weglässt (Entscheidung D&#8209;081). Dafür sorgt das CSS-Paket, du musst nichts tun. Auf Android erfährt eine Website aber nur von der höchsten der drei Kontraststufen und von der Einstellung für Text mit hohem Kontrast.

In Android-Apps steht das Häkchen im Knopf des Switches (Vorschlag). Hat jemand auf dem Gerät oder in der App [mehr Kontrast](/marke/farben#mehr-kontrast) eingestellt, erscheint es auch dort von selbst (Vorschlag). In iOS gibt es kein Häkchen. Wer dort ein weiteres Zeichen für „an“ und „aus“ braucht, schaltet es in den Einstellungen des Geräts ein (siehe [Schnittstelle des Switches in SwiftUI](#schnittstelle-swiftui)).

### Am Anfang oder am Ende der Zeile

Auf Websites steht der Switch am Anfang der Zeile, vor seiner Beschriftung, wie eine Checkbox (Entscheidung D&#8209;081). So stehen Switch und Beschriftung dicht beieinander. Das hilft vor allem Menschen, die mit starker Bildschirmvergrößerung arbeiten, denn sie sehen nur einen kleinen Ausschnitt.

Der Switch darf auch am Ende der Zeile stehen, wie in den Einstellungen eines Smartphones (Entscheidung D&#8209;081). Ist eine Beschriftung kürzer als die längste, bleibt dann eine Lücke bis zu ihrem Switch. In einem kleinen Ausschnitt sieht man manchmal nur die Beschriftung oder nur den Switch. Stell den Switch deshalb nur dann ans Ende der Zeile, wenn es einen Grund gibt (Vorschlag), etwa weil Menschen dieselben Einstellungen aus unserer App kennen.

<figure class="example"><div class="example-stage"><div class="demo-columns"><DbfSwitchGroup class="demo-column" legend="Am Anfang der Zeile"><DbfSwitch :model-value="true">Untertitel</DbfSwitch><DbfSwitch :model-value="false">Gebärdensprache</DbfSwitch><DbfSwitch :model-value="false">Audiodeskription</DbfSwitch></DbfSwitchGroup><DbfSwitchGroup class="demo-column" legend="Am Ende der Zeile" switches-at-end><DbfSwitch :model-value="true">Untertitel</DbfSwitch><DbfSwitch :model-value="false">Gebärdensprache</DbfSwitch><DbfSwitch :model-value="false">Audiodeskription</DbfSwitch></DbfSwitchGroup></div></div><figcaption class="example-caption">Zweimal dieselben Einstellungen. In einem sehr schmalen Fenster steht die Beschriftung in beiden Fällen unter dem Switch.</figcaption></figure>

Sollen die Switches am Ende der Zeile stehen, gibst du ihrer Liste die Zusatzklasse `.switches-at-end` (Vorschlag). Dann gilt:

- Die Switches stehen untereinander, dicht hinter der längsten Beschriftung (Vorschlag). Am Rand der Seite wären sie zu weit von ihren Beschriftungen entfernt.
- Nimm diese Form nur, wenn alle Beschriftungen kurz sind (Vorschlag). Schon eine lange macht die Lücke in allen anderen Zeilen größer.
- Ein Klick in die Lücke schaltet den Switch ebenfalls um (Vorschlag).
- Auf einer Seite stehen entweder alle Switches am Anfang der Zeile oder alle am Ende (Vorschlag).

In Apps steht der Switch immer am Ende der Zeile (Entscheidung D&#8209;081). So kennen es viele aus den Einstellungen ihres Smartphones.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Bahn | 48&#8239;×&#8239;24&#8239;px, mit einem Rahmen von 2&#8239;px |
| Knopf | 16&#8239;px groß, 2&#8239;px vom Rahmen entfernt |
| Häkchen, wenn der Switch eines zeigt | so groß und so dick wie das [Häkchen einer Checkbox](/komponenten/checkbox#größen-und-abstände) (Entscheidung D&#8209;081) |
| Abstand zwischen Bahn und Beschriftung | 12&#8239;px. Stehen die Switches am Ende der Zeile, gilt das nur für die längste Beschriftung (Vorschlag). |
| Trefferfläche | mindestens 44&#8239;px hoch, so breit wie Bahn und Beschriftung zusammen. Stehen die Switches am Ende der Zeile, gehört auch die Lücke zwischen Beschriftung und Bahn zur Trefferfläche (Vorschlag). |
| Größte Breite einer Zeile, an deren Ende der Switch steht | 432&#8239;px, so breit wie ein großes Smartphone (Vorschlag). Passt eine Beschriftung nicht in die Zeile, bricht sie um. |
| Abstand zwischen zwei Switches | 8&#8239;px |
| Abstand zwischen einem Switch und seiner Notice | 8&#8239;px, bis zum nächsten Switch 24&#8239;px (Vorschlag). So sieht man, zu welchem Switch sie gehört. |

Alles wächst mit der Schrift, nur der Rahmen bleibt 2&#8239;px breit. In Fenstern unter 20&#8239;rem Breite, etwa auf einem Smartphone mit doppelter Textgröße, steht die Beschriftung unter der Bahn (Vorschlag). Das gilt auch, wenn die Switches sonst am Ende der Zeile stehen (Vorschlag). So haben lange Wörter mehr Platz.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><fieldset class="field-group demo-column"><legend class="field-legend">Einstellungen für Videos</legend><div class="field-choices"><label class="switch"><input class="switch-control" type="checkbox" role="switch" checked>Untertitel</label><label class="switch"><input class="switch-control" type="checkbox" role="switch" aria-describedby="switch-breit-hinweis">Audiodeskription</label><p class="field-choice-hint" id="switch-breit-hinweis">Eine Stimme beschreibt das Bild.</p></div></fieldset><div class="demo-column demo-column-window"><fieldset class="field-group"><legend class="field-legend">Einstellungen für Videos</legend><div class="field-choices"><label class="switch"><input class="switch-control" type="checkbox" role="switch" checked>Untertitel</label><label class="switch"><input class="switch-control" type="checkbox" role="switch" aria-describedby="switch-schmal-hinweis">Audiodeskription</label><p class="field-choice-hint" id="switch-schmal-hinweis">Eine Stimme beschreibt das Bild.</p></div></fieldset></div></div></div><figcaption class="example-caption">Zweimal dieselben Switches. Die zweite Gruppe sieht so aus wie in einem Fenster unter 20&#8239;rem Breite.</figcaption></figure>

Switches stehen nur auf dem Hintergrund der Seite (Vorschlag) oder in einem [Popover](/komponenten/popover) (Entscheidung D&#8209;094), nie auf einem Band oder in einer [Notice](/komponenten/notice).

## Zustände

Zwei Zeichen zeigen, dass die Einstellung an ist: die blaue Fläche und der Knopf am Ende der Bahn (Entscheidung D&#8209;081). Auch wer Farben nicht unterscheiden kann, sieht, ob ein Switch an ist. Die gefüllte Bahn ist viel dunkler als eine leere, im dunklen Modus viel heller. Ein drittes Zeichen ist das [Häkchen](#mit-oder-ohne-häkchen), wenn der Switch eines zeigt.

| Zustand | Aussehen |
| --- | --- |
| Aus | Leere Bahn mit grauem Rahmen, grauer Knopf am Anfang |
| An | Blau gefüllte Bahn, Knopf am Ende. Zeigt der Switch ein Häkchen, steht es am Anfang der Bahn. Knopf und Häkchen sind weiß, im dunklen Modus fast schwarz. |
| Zeiger darüber | Ist der Switch aus, bekommen Rahmen und Knopf die Textfarbe, und die leere Bahn wird etwas dunkler, im dunklen Modus etwas heller: 8&#8239;% der Textfarbe (Vorschlag). Ist er an, wird das Blau dunkler, im dunklen Modus heller (Vorschlag). Mit [mehr Kontrast](/marke/farben#mehr-kontrast) wird der Rahmen eines ausgeschalteten Switches außerdem nach außen doppelt so breit (Vorschlag D&#8209;088). Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um die Bahn |
| Nicht verfügbar | Ausgeschaltet: blassgraue Fläche und blasser Rahmen. Eingeschaltet: Die Bahn bleibt gefüllt, aber in Grau (Vorschlag). Die Beschriftung steht in der Farbe für Nebentext. Der Hilfetext sagt, warum der Switch nicht verfügbar ist. |
| Schreibgeschützt | Gibt es nicht. Eine Einstellung, die feststeht, zeigst du als Text (Entscheidung D&#8209;071). |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><fieldset class="field-group demo-column"><legend class="field-legend">Ohne Mauszeiger</legend><div class="field-choices"><label class="switch"><input class="switch-control" type="checkbox" role="switch" checked>Untertitel</label><label class="switch"><input class="switch-control" type="checkbox" role="switch">Gebärdensprache</label></div></fieldset><fieldset class="field-group demo-column"><legend class="field-legend">Unter dem Mauszeiger</legend><div class="field-choices"><label class="switch demo-pointer"><input class="switch-control" type="checkbox" role="switch" checked>Untertitel</label><label class="switch demo-pointer"><input class="switch-control" type="checkbox" role="switch">Gebärdensprache</label></div></fieldset></div></div><figcaption class="example-caption">Zweimal dieselben Switches. Die zweite Gruppe sieht dauerhaft so aus wie unter dem Mauszeiger.<span class="example-on-paper"> Auf Papier ändert sich nur der ausgeschaltete Switch.</span><span class="example-in-contrast-theme"> Im Kontrastmodus ändert sich nur der Rahmen.</span></figcaption></figure>

<figure class="example"><div class="example-stage" inert><fieldset class="field-group"><legend class="field-legend">Einstellungen für Videos</legend><div class="field-choices"><label class="switch"><input class="switch-control demo-focus" type="checkbox" role="switch" checked>Untertitel</label><label class="switch"><input class="switch-control" type="checkbox" role="switch">Gebärdensprache</label></div></fieldset></div><figcaption class="example-caption">Der erste Switch zeigt den Fokusrahmen dauerhaft, auch im Druck.<span class="example-on-screen"> An den anderen Beispielen siehst du ihn mit der Tabulatortaste.</span></figcaption></figure>

### Nicht verfügbar

<figure class="example"><div class="example-stage"><DbfSwitchGroup legend="Einstellungen für Videos"><DbfSwitch :model-value="true" disabled hint="Dein Gerät schaltet Untertitel immer ein. Das kannst du in den Einstellungen deines Geräts ändern.">Untertitel</DbfSwitch><DbfSwitch :model-value="false" disabled hint="Für diese Videos gibt es noch keine Audiodeskription.">Audiodeskription</DbfSwitch></DbfSwitchGroup></div><figcaption class="example-caption">Beide Switches sind nicht verfügbar. „Untertitel“ ist an, „Audiodeskription“ ist aus. Der Hilfetext sagt, warum.</figcaption></figure>

Die Tabulatortaste überspringt einen Switch, der nicht verfügbar ist. Deshalb nennt auch die Gruppe seinen Hilfetext in `aria-describedby`, wie bei [Checkboxen, die nicht verfügbar sind](/komponenten/checkbox#nicht-verfügbar).

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist die Bahn eines eingeschalteten Switches hellblau (Blau 300), Knopf und Häkchen sind fast schwarz. Ausgeschaltet sind Rahmen und Knopf grau (Neutral 400).

In den Kontrastmodi von Windows stehen Rahmen, Knopf und Beschriftung in den Farben des Systems. Ist die Einstellung an, bekommt die Bahn die Hervorhebungsfarbe als Fläche. Knopf und Häkchen stehen in der Gegenfarbe dazu, wie bei einem eingeschalteten [Toggle Button](/komponenten/toggle-button). Haben die Systemfarben für Text und Hintergrund einen hohen Kontrast, zeigt auch hier jeder eingeschaltete Switch ein Häkchen (Entscheidung D&#8209;081). Unter dem Mauszeiger wird der Rahmen doppelt so breit, nach außen (Vorschlag). Ist die Einstellung aus, bekommt er dabei auch die Hervorhebungsfarbe (Vorschlag).

Auf Papier bleibt die blaue Fläche (Vorschlag), wie bei einem eingeschalteten Toggle Button. Ohne diese Fläche würde nur der Ort des Knopfs zeigen, dass die Einstellung an ist.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Switch, der verfügbar ist. Safari auf dem Mac braucht dafür eine [Einstellung für die Tabulatortaste](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac). |
| Leertaste | Schaltet den Switch um |
| Eingabetaste | Schaltet den Switch um (Vorschlag). Dafür sorgt dasselbe [Skript wie beim Toggle Button](/komponenten/toggle-button#eingabetaste). |

- Ein Klick oder Fingertipp auf die Bahn oder auf die Beschriftung schaltet den Switch um. Den Knopf ziehen muss niemand (Erfolgskriterium 2.5.7).
- Die Einstellung gilt sofort. Einen Button „Speichern“ gibt es für Switches nicht (Vorschlag).
- Nach „Zurück“ und nach dem Neuladen fragt die Seite neu ab, welche Einstellungen gespeichert sind (Vorschlag). Sonst zeigen manche Browser den Stand von vorher, auch wenn sich eine Einstellung inzwischen geändert hat.
- Auf einer Seite gelten entweder alle Einstellungen sofort oder alle erst mit einem Button (Vorschlag). Sonst denkt man, der Button speichert auch die Switches. Steht auf der Seite zum Beispiel auch ein [Dropdown](/komponenten/dropdown), das einen Button braucht, nimmst du statt der Switches [Checkboxen](/komponenten/checkbox) (Vorschlag).
- Ein Switch ändert nur seine Einstellung. Er öffnet keine andere Seite und verschiebt den Fokus nicht (Erfolgskriterium 3.2.2).
- Der Knopf gleitet in 120&#8239;Millisekunden ans andere Ende der Bahn. Ist im System „Bewegung reduzieren“ eingestellt, springt er.

### Wenn das Speichern nicht klappt

Lässt sich eine Einstellung nicht speichern, springt der Switch zurück, und eine [Notice](/komponenten/notice) der Art „Fehler“ meldet das (Vorschlag). Sonst glaubt man, die Einstellung gilt.

<figure class="example"><div class="example-stage"><DbfSwitchGroup legend="Einstellungen für Videos"><DbfSwitch :model-value="false">Untertitel<template #notice><DbfNotice type="error" title="Untertitel sind weiterhin aus.">Wir konnten die Änderung nicht speichern. Versuch es noch einmal.</DbfNotice></template></DbfSwitch><DbfSwitch :model-value="true">Gebärdensprache</DbfSwitch></DbfSwitchGroup></div><figcaption class="example-caption">„Untertitel“ ließ sich nicht einschalten. Der Switch ist wieder aus, und die Notice darunter sagt, was gilt.</figcaption></figure>

- Die Notice steht direkt unter dem Switch, um den es geht, oder unter seinem Hilfetext (Vorschlag). So bleibt der Switch an seinem Platz.
- Liegt die Notice nicht ganz im Fenster, scrollt die Seite zu ihr (Entscheidung D&#8209;081). Sonst übersieht man die Notice leicht, wenn der Switch am unteren Rand des Fensters steht oder die Seite stark vergrößert ist. Das Scrollen übernimmt das [Skript der Notice](/komponenten/notice#zur-notice-scrollen).
- Die Notice sagt, was gilt, was nicht geklappt hat und was man tun kann (Vorschlag).
- Für die Notice hat jeder Switch einen eigenen Bereich mit `role="alert"` (Vorschlag). Dieser Bereich steht schon beim Laden leer auf der Seite. So lesen Screenreader die Notice vor, sobald das Skript sie hineinschreibt. Der Fokus bleibt auf dem Switch.
- Solange die Seite speichert, bleibt der Switch bedienbar (Vorschlag). Es gilt, was man zuletzt gewählt hat (Vorschlag).
- Beim nächsten Versuch verschwindet die Notice (Vorschlag). Klappt es wieder nicht, erscheint sie neu (Vorschlag), und Screenreader lesen sie noch einmal vor.

Im Beispiel fehlt `role="alert"`, damit Screenreader es nicht schon beim Öffnen der Seite vorlesen.

## Barrierefreiheit

### Name, Rolle und Zustand

- Ein Switch ist ein natives `<input type="checkbox">` mit `role="switch"` in einem `<label>`. Die Wörter des Labels sind sein Name.
- Durch diese Rolle erfahren Screenreader, dass es ein Schalter ist und ob er an oder aus ist. NVDA sagt seit Version&nbsp;2023.1 „Schalter“ und dazu „eingeschaltet“ oder „ausgeschaltet“. Ältere Versionen sagen „Kontrollfeld“, wie bei einer Checkbox. In Tests auf dem iPad (iPadOS&nbsp;14 und 15) sagte VoiceOver einen Switch nicht als Schalter an (siehe [Quellen](#quellen)). Wie VoiceOver und TalkBack ihn heute ansagen, ist auf Geräten noch zu prüfen.
- Die Beschriftung bleibt gleich, ob der Switch an ist oder aus. Wechselt sie mit, weiß man nicht, ob sie den Zustand nennt oder das, was ein Klick bewirkt.
- Mehrere Switches stehen in einem `<fieldset>`. Seine `<legend>` nennt das Thema.
- Ob ein Switch an ist, zeigt auch der Ort des Knopfs, nicht nur die Farbe (1.4.1).

### Zielgröße

Bahn und Beschriftung sind zusammen eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px, mit 8&#8239;px Abstand zur nächsten (Erfolgskriterium 2.5.5).

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Beschriftung `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Beschriftung `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aus: Rahmen und Knopf `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Aus: Rahmen und Knopf `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| An: Bahn `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| An: Bahn `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| An: Knopf und Häkchen Weiß `neutral-0` auf `blue-700` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| An: Knopf und Häkchen `neutral-950` auf `blue-300` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| An, unter dem Zeiger: Knopf und Häkchen Weiß `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| An, unter dem Zeiger: Knopf und Häkchen `neutral-950` auf `blue-200` | dunkel | 12,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Nicht verfügbar, an: Knopf und Häkchen Weiß `neutral-0` auf `neutral-600` | hell | 5,1&#8239;:&#8239;1 | keine (ausgenommen) |
| Nicht verfügbar, an: Knopf und Häkchen `neutral-950` auf `neutral-500` | dunkel | 4,6&#8239;:&#8239;1 | keine (ausgenommen) |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.3.3 Animation durch Interaktionen, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.7 Ziehbewegungen, 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.2 Beschriftungen oder Anweisungen, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Die Beschriftung nennt die Einstellung, ohne Verb und nicht als Frage (Vorschlag): „Untertitel“, nicht „Untertitel einschalten“ und nicht „Willst du Untertitel sehen?“
- So prüfst du die Beschriftung: Setz „ist an“ oder „sind an“ dahinter. „Untertitel sind an“ versteht man sofort.
- Vermeide Verneinungen (Vorschlag): „Töne“, nicht „Keine Töne“. Ist „Keine Töne“ aus, muss man erst überlegen, ob Töne zu hören sind.
- Neben dem Switch steht kein „An“ oder „Aus“ (Vorschlag). Bei einem einzelnen Wort ist unklar, ob es den Zustand meint oder das, was ein Klick bewirkt.
- In einer Anleitung schreibst du „Schalte ‚Untertitel‘ ein“.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Ein Switch auf der Seite „Einstellungen“, der sofort wirkt (Vorschlag) | Ein Switch in einem Antrag, den man noch abschicken muss |
| Eine Checkbox für „Ich willige ein, dass …“ | Ein Switch für eine Einwilligung |
| „Untertitel“ als Beschriftung, an und aus | Eine Beschriftung, die zwischen „Untertitel an“ und „Untertitel aus“ wechselt |
| Die blaue Fläche und der Ort des Knopfs zeigen „an“ | Nur ein Wechsel von Rot zu Grün |
| Auf einer Seite zeigen entweder alle eingeschalteten Switches ein Häkchen oder keiner (Vorschlag) | Auf einer Seite zeigen manche eingeschalteten Switches ein Häkchen, andere nicht |
| Auf einer Seite stehen alle Switches am Anfang der Zeile oder alle am Ende (Vorschlag) | Auf einer Seite stehen manche am Anfang der Zeile, andere am Ende |
| Der Switch springt zurück, wenn das Speichern nicht klappt (Vorschlag) | Der Switch steht auf „an“, obwohl nichts gespeichert ist |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.switch` | Der ganze Switch: ein `<label>` um Bahn und Beschriftung |
| `.switch-control` | Die Bahn mit ihrem Knopf, auf dem `<input type="checkbox">` |
| `.switch-with-check-mark` (Vorschlag) | Zusatz an `.switch`: Eingeschaltet zeigt der Switch ein Häkchen. Wer auf dem Gerät mehr Kontrast eingestellt hat, sieht es auch ohne diese Klasse (Entscheidung D&#8209;081). |
| `.switches-at-end` (Vorschlag) | Zusatz an `.field-choices`: Die Switches stehen am Ende der Zeile, dicht hinter der längsten Beschriftung. |
| `role="switch"` | Auf dem `<input>`: macht aus der Checkbox für Screenreader einen Schalter |
| `checked` | Die Einstellung ist an. |
| `disabled` | Nicht verfügbar. Immer mit einem Hilfetext, der sagt, warum. |
| `role="alert"` | Der Bereich unter jedem Switch oder seinem Hilfetext, in den das Skript die Notice schreibt (Vorschlag). Er ist leer und nimmt keinen Platz ein, bis das Speichern einmal nicht klappt. |
| `.field-group`, `.field-legend`, `.field-hint`, `.field-choices`, `.field-choice-hint` | Die Gruppe, ihre Beschriftung und ihr Hilfetext, die Liste der Switches und der Hilfetext eines einzelnen (siehe [CSS-Klassen der Checkboxen](/komponenten/checkbox#schnittstelle-css-klassen)) |

```html
<fieldset class="field-group">
  <legend class="field-legend">
    Einstellungen für Videos
  </legend>
  <div class="field-choices">
    <label class="switch">
      <input
        class="switch-control"
        type="checkbox"
        role="switch"
        checked>
      Untertitel
    </label>
    <div role="alert"></div>
    <label class="switch">
      <input
        class="switch-control"
        type="checkbox"
        role="switch"
        aria-describedby="audiodeskription-hint">
      Audiodeskription
    </label>
    <p class="field-choice-hint" id="audiodeskription-hint">
      Eine Stimme beschreibt, was im Bild zu sehen ist.
    </p>
    <div role="alert"></div>
  </div>
</fieldset>
```

Ein Switch braucht ein Skript, das die Einstellung sofort speichert. Muss die Seite auch ohne JavaScript funktionieren, liefert der Server Checkboxen mit einem Button „Speichern“ aus (Vorschlag).

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfSwitchGroup` und `DbfSwitch`

```vue-html
<DbfSwitchGroup legend="Einstellungen für Videos">
  <DbfSwitch v-model="showsCaptions">
    Untertitel
    <template #notice>
      <DbfNotice
        v-model:open="captionsNotSaved"
        type="error"
        live="assertive"
        title="Untertitel sind weiterhin aus.">
        Wir konnten die Änderung nicht speichern.
        Versuch es noch einmal.
      </DbfNotice>
    </template>
  </DbfSwitch>
  <DbfSwitch
    v-model="playsAudioDescription"
    hint="Eine Stimme beschreibt, was im Bild zu sehen ist.">
    Audiodeskription
  </DbfSwitch>
</DbfSwitchGroup>
```

```ts
// DbfSwitchGroup
const {
  legend,
  hint,
  switchesAtEnd = false,
} = defineProps<{
  legend: string
  hint?: string
  switchesAtEnd?: boolean
}>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfSwitch
const {
  hint,
  showCheckMark = false,
  disabled = false,
} = defineProps<{
  hint?: string
  showCheckMark?: boolean
  disabled?: boolean
}>()

const isOn = defineModel<boolean>({ required: true })

defineSlots<{
  default(): unknown
  notice?(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `legend` | Prop der Gruppe | `string` | – | Pflicht. Die Gruppenbeschriftung |
| `hint` | Prop der Gruppe | `string` | – | Der Hilfetext der Gruppe |
| `switchesAtEnd` | Prop der Gruppe | `boolean` | `false` | Mit `true` stehen die Switches am Ende der Zeile, die Beschriftungen am Anfang. |
| `v-model` | Model des Switches | `boolean` | – | Pflicht. Ob die Einstellung an ist |
| `hint` | Prop des Switches | `string` | – | Der Hilfetext unter der Beschriftung |
| `showCheckMark` | Prop des Switches | `boolean` | `false` | Mit `true` zeigt der Switch eingeschaltet ein Häkchen. Wer auf dem Gerät mehr Kontrast eingestellt hat, sieht es auch mit `false` (Entscheidung D&#8209;081). Haben in einer Gruppe nur manche Switches `showCheckMark`, warnt die Gruppe beim Entwickeln (Vorschlag). |
| `disabled` | Prop des Switches | `boolean` | `false` | Nicht verfügbar. Nur mit `hint`, der sagt, warum; fehlt er, warnt die Komponente beim Entwickeln. Die Gruppe nennt den Hilfetext dann auch in ihrem `aria-describedby`. |
| `default` | Slot des Switches | – | – | Die Beschriftung. Enthält sie mehr als Text, setzt die Komponente sie in ein `<span>`. Reiner Text bekommt keins, weil Chrome ihn sonst doppelt an Screenreader weitergibt. |
| `notice` | Slot des Switches | – | – | Platz für eine [`DbfNotice`](/komponenten/notice#schnittstelle-vue-und-nuxt) unter dem Switch (Vorschlag). Mit `live="assertive"` lesen Screenreader sie vor. |

Klappt das Speichern nicht, setzt du das Model auf den alten Wert zurück und öffnest die Notice (Vorschlag). Liegt die Notice nicht ganz im Fenster, scrollt die Komponente sie ins Bild (Entscheidung D&#8209;081). Auf die Eingabetaste reagiert die Komponente von selbst (Vorschlag). Einen Prop `error` gibt es nicht: Ein Switch ist keine Frage, die man falsch beantworten kann.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfSwitch(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    hint: String? = null,
    showCheckMark: Boolean = false,
    enabled: Boolean = true,
)
```

```kotlin
DbfSwitch(
    checked = model.showsCaptions,
    onCheckedChange = { model.showsCaptions = it },
    label = "Untertitel",
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/switch_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/switch_light.png" alt="Drei Zeilen mit einem Switch am Ende, nur der erste ist an" width="360" height="240"></picture></div><figcaption class="example-caption">Einstellungen für Videos in einer Android-App.</figcaption></figure>

- Grundlage ist `Switch` aus Material&nbsp;3, in seiner eigenen Größe und Form (Vorschlag). Der Switch steht am Ende der Zeile, die Beschriftung am Anfang (Entscheidung D&#8209;081). In einem schmalen Fenster mit großer Schrift steht die Beschriftung unter dem Switch, wie auf Websites (Vorschlag).
- Die ganze Zeile ist die Trefferfläche: `Modifier.toggleable(value = checked, role = Role.Switch, onValueChange = onCheckedChange)` an der Zeile, `onCheckedChange = null` am Switch. Sie ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`). TalkBack liest Beschriftung, Hilfetext und Zustand in einem vor.
- Auch in Android-Apps zeigt ein Switch normalerweise kein Häkchen (Vorschlag). Mit `showCheckMark = true` steht im Knopf eines eingeschalteten Switches das Häkchen von Material (Vorschlag), über `thumbContent` und in der Größe `SwitchDefaults.IconSize`. TalkBack liest es nicht vor (`contentDescription = null`), denn den Zustand nennt schon der Switch. Material hat im Knopf Platz für das Häkchen, auf Websites steht es neben dem Knopf. Gelten die Farben für [mehr Kontrast](/marke/farben#mehr-kontrast), zeigt der Switch das Häkchen auch mit `showCheckMark = false` (Vorschlag).
- Die Farben setzt die Komponente über `SwitchDefaults.colors()`: eingeschaltet `selected` für die Bahn und das Häkchen und `onSelected` für den Knopf, ausgeschaltet `borderControl` für Rahmen und Knopf. Unter dem Mauszeiger, etwa auf einem Tablet mit Maus, ändern sie sich wie im Web. Auch der Rahmen wird bei mehr Kontrast breiter.
- Mit `enabled = false` nimmt die Komponente nicht die halb durchsichtigen Farben von Material (Vorschlag). Ist der Switch an, nimmt sie `selectedDisabled` für die Bahn und das Häkchen und `onSelectedDisabled` für den Knopf (Vorschlag). Ist er aus, nimmt sie `surfaceDisabled` für die Bahn, `borderDisabled` für ihren Rahmen und `selectedDisabled` für den Knopf.
- Klappt das Speichern nicht, bekommt `checked` wieder den alten Wert (Vorschlag). Direkt unter der Zeile des Switches steht dann eine [`DbfNotice` in Jetpack Compose](/komponenten/notice#schnittstelle-jetpack-compose) (Vorschlag), mit `DbfNoticeType.Error` und `liveRegion = LiveRegionMode.Assertive`. Liegt die Notice nicht ganz auf dem Bildschirm, kommt sie von selbst ins Bild (Entscheidung D&#8209;081).

## Schnittstelle: SwiftUI

```swift
Section("Einstellungen für Videos") {
    DbfSwitch("Untertitel", isOn: $model.showsCaptions)
    DbfSwitch(
        "Audiodeskription",
        isOn: $model.playsAudioDescription,
        hint: "Eine Stimme beschreibt, was im Bild zu sehen ist."
    )
}
```

```swift
public struct DbfSwitch: View {
    public init(
        _ label: LocalizedStringKey,
        isOn: Binding<Bool>,
        hint: LocalizedStringKey? = nil
    )
}
```

- Grundlage ist `Toggle` mit `.toggleStyle(.switch)`. Der Switch steht am Ende der Zeile (Entscheidung D&#8209;081), wie überall in iOS. Apple sieht ihn nur in den Zeilen einer Liste vor. Außerhalb von Listen nimmst du in iOS einen [Toggle Button in SwiftUI](/komponenten/toggle-button#schnittstelle-swiftui), für eine Einwilligung eine [Checkbox in SwiftUI](/komponenten/checkbox#schnittstelle-swiftui).
- Form und Knopf zeichnet iOS (Vorschlag). Die Komponente setzt nur die Farbe der eingeschalteten Bahn (`.tint()`): im hellen Modus `DbfTokens.LightRoles.selected` (Blau 700), im dunklen `DbfTokens.Colors.blue500` (Vorschlag). Nur hier nehmen wir eine Farbe direkt statt einer Rolle, denn der Knopf ist in iOS immer weiß. Auf dem Hellblau, das sonst im dunklen Modus „an“ bedeutet, wäre er kaum zu sehen (1,9&#8239;:&#8239;1). Auf Blau 500 erreicht er 3,8&#8239;:&#8239;1.
- Ein Häkchen zeigt der Switch von iOS nicht. Wer ein Zeichen für „an“ und „aus“ braucht, schaltet es in iOS ein: Einstellungen, Bedienungshilfen, Anzeige &amp; Textgröße, „Ein/Aus-Beschriftungen“.
- Ist der Switch aus, zeichnet iOS die Bahn sehr blass. Nach unserer Rechnung hebt sie sich im hellen Modus nur mit etwa 1,2&#8239;:&#8239;1 von Weiß ab. Wie gut man sie sieht, ist auf einem Gerät noch zu prüfen.
- Klappt das Speichern nicht, setzt die App `isOn` zurück und zeigt direkt unter dem Switch eine [`DbfNotice` in SwiftUI](/komponenten/notice#schnittstelle-swiftui) der Art `.error` (Vorschlag). VoiceOver liest sie sofort vor, als Ansage mit hoher Priorität. Liegt die Notice nicht ganz auf dem Bildschirm, scrollt die App zu ihr (Entscheidung D&#8209;081), mit `ScrollViewReader`.
- Der Hilfetext steht unter der Beschriftung, und VoiceOver liest ihn nach ihr vor.
- Nicht verfügbar wird der Switch mit `.disabled(true)`, wie jede Ansicht in SwiftUI. Der Hilfetext sagt, warum.
- Die Zeile ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`). Die Schrift wächst mit <span lang="en">Dynamic Type</span>.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-selected`, `--dbf-color-role-on-selected` | Bahn, Knopf und Häkchen, wenn die Einstellung an ist |
| `--dbf-color-role-selected-hover` | Bahn unter dem Mauszeiger, wenn die Einstellung an ist |
| `--dbf-color-role-text` | Beschriftung. Rahmen und Knopf unter dem Mauszeiger, wenn die Einstellung aus ist |
| `--dbf-tint-hover` | Anteil der Textfarbe, 0,08, in der Fläche der leeren Bahn unter dem Mauszeiger |
| `--dbf-color-role-border-control` | Rahmen und Knopf, wenn die Einstellung aus ist |
| `--dbf-color-role-selected-disabled`, `--dbf-color-role-on-selected-disabled` | Nicht verfügbar, an: Bahn, Knopf und Häkchen |
| `--dbf-color-role-surface-disabled`, `--dbf-color-role-border-disabled`, `--dbf-color-role-selected-disabled` | Nicht verfügbar, aus: Bahn, Rahmen und Knopf |
| `--dbf-color-role-text-disabled` | Beschriftung, wenn der Switch nicht verfügbar ist |
| `--dbf-control-choice` | Höhe der Bahn, 24&#8239;px. Daraus ergeben sich auch ihre Breite, das Doppelte, und die Maße des Häkchens. |
| `--dbf-radius-stripe`, `--dbf-radius-dot` | Runde Enden der Bahn, runder Knopf |
| `--dbf-target-web` | Mindesthöhe der Trefferfläche, 44&#8239;px |
| `--dbf-text-measure-setting` | Größte Breite einer Zeile, an deren Ende der Switch steht: das 24-Fache der Schriftgröße, 432&#8239;px (Vorschlag) |
| `--dbf-motion-duration-quick` | Dauer der Bewegung, 120&#8239;ms |

## Verwandte Komponenten

- [Checkbox](/komponenten/checkbox) – für Antworten in einem Formular, das man abschickt
- [Toggle Button](/komponenten/toggle-button){lang=en} – für etwas, das man neben einem Inhalt ein- und ausschaltet
- [Segmented Button](/komponenten/segmented-button){lang=en} – für zwei bis vier Möglichkeiten mit eigenen Namen
- [Notice](/komponenten/notice){lang=en} – meldet, wenn das Speichern nicht geklappt hat
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2026): [Switch Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – die Beschriftung ändert sich nie mit dem Zustand.
- Kendrick (2018): [Toggle-Switch Guidelines](https://www.nngroup.com/articles/toggle-switch-guidelines/){lang=en}. <span lang="en">Nielsen Norman Group</span> – nur für Einstellungen, die sofort gelten.
- Roselli (2021): [Switch Role Support](https://adrianroselli.com/2021/10/switch-role-support.html){lang=en}, überarbeitet 2025 – wie Screenreader die Rolle ansagen, mit Tests aus den Jahren 2021 und 2022.
- NV Access (2026): [What’s New in NVDA](https://download.nvaccess.org/documentation/changes.html){lang=en} – seit Version&nbsp;2023.1 sagt NVDA einen Switch in Firefox, Chrome und Edge als Schalter an. Die deutschen Wörter dafür stehen in der [Übersetzung von NVDA](https://github.com/nvaccess/nvda/blob/master/source/locale/de/LC_MESSAGES/nvda.po).
- W3C (2016): [Accessibility Requirements for People with Low Vision](https://www.w3.org/TR/low-vision-needs/){lang=en}, Entwurf – Beschriftung und Bedienelement sollen dicht beieinanderstehen.
- W3C (2026): [G162: Positioning labels to maximize predictability of relationships](https://www.w3.org/WAI/WCAG22/Techniques/general/G162){lang=en}. <span lang="en">Techniques for WCAG&nbsp;2.2</span> – die Beschriftung einer Checkbox steht direkt hinter ihr.
- Chromium (2026): [Quelltext von Chromium zu den Bedienungshilfen von Android (englisch)](https://github.com/chromium/chromium/blob/main/ui/accessibility/android/java/src/org/chromium/ui/accessibility/AccessibilityStateDelegateImpl.java), Mozilla (2026): [Quelltext von Firefox zu den Einstellungen von Android (englisch)](https://github.com/mozilla-firefox/firefox/blob/main/mobile/android/geckoview/src/main/java/org/mozilla/gecko/GeckoSystemStateListener.java) – von welchen Kontrasteinstellungen eine Website auf Android erfährt.
- Google (2026): [Switch](https://developer.android.com/develop/ui/compose/components/switch){lang=en}. Jetpack Compose.
- Apple (2026): [Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles){lang=en}. <span lang="en">Human Interface Guidelines</span>.
- Apple (2026): [Anzeigefarben auf dem iPhone ändern, um Objekte auf dem Bildschirm leichter erkennbar zu machen](https://support.apple.com/de-de/guide/iphone/iph3e2e1fb0/ios). iPhone-Benutzerhandbuch, mit „Ein/Aus-Beschriftungen“.
