---
title: Formular in Schritten
description: Ein Formular auf mehreren Seiten, mit einer Frage je Seite oder mit Fragen in Gruppen – Ablauf, „Zurück“ und „Weiter“, Fehler, Prüfen der Antworten, Hilfe und das HTML dazu.
outline: [2, 3]
---

# Formular in Schritten

<p class="lead">Ein langes Formular wird leichter, wenn es auf mehrere Seiten verteilt ist. Auf jeder steht eine Frage oder eine Gruppe von Fragen, die zusammen&shy;gehören.</p>

Die Regeln auf dieser Seite können sich noch ändern. Beide Varianten kannst du im Browser ausprobieren:

- Eine Frage je Seite: [Muster eines Antrags in Schritten](/muster/leihregal/ausweis-beantragen). Jemand möchte einen Ausweis, um in einer Bücherei Geräte auszuleihen.
- Fragen in Gruppen: [Muster einer neuen Prüfung](/muster/pruefbuch/buecherei/neu). Jemand aus der Bücherei trägt ein, was auf Barrieren geprüft werden soll.

Die Bücherei, ihre Apps und alle Angaben darin sind erfunden. Die Muster bemerken keine Fehler, und sie verschicken und speichern nichts. Am Ende zeigen sie deshalb immer dieselben Antworten, auch wenn du andere eingibst.

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">Eine Frage je Seite</p><picture><source srcset="/layouts/form-question-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-question-phone_light.webp" alt="Schritt 2 von 4: „Wo möchtest du Geräte abholen?“, drei Antworten, zwei Buttons" width="784" height="1696" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Fragen in Gruppen</p><picture><source srcset="/layouts/form-group-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-group-phone_light.webp" alt="„Wer bis wann prüft“, darunter die Fragen nach Person und Frist" width="784" height="1696" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Steht eine Frage allein, ist sie der Titel der Seite. Bei einer Gruppe nennt der Titel das Thema.</figcaption></figure>

## Wann in Schritten {#wann}

Verteile ein Formular auf mehrere Seiten, wenn mindestens einer dieser Sätze stimmt:

- Menschen füllen es selten aus, zum Beispiel einen Antrag.
- Es ist lang. Auf einer einzigen Seite schreckt es ab, denn es sieht nach mehr Arbeit aus, als es ist (Budiu 2017).
- Von einer Antwort hängt ab, welche Frage danach kommt.

Auf einer Seite bleibt ein Formular mit wenigen kurzen Fragen, etwa die [Anmeldung zu einem Termin](/layouts/termine#anmeldung). Auch was jemand jeden Tag ausfüllt, bleibt möglichst auf einer Seite. Sonst stören die vielen Klicks (Budiu 2017). Ist ein solches Formular dafür zu lang, stellst du die Fragen in Gruppen.

## Zwei Varianten {#varianten}

Welche Variante passt, hängt davon ab, wer das Formular ausfüllt und was du fragst. Entscheide das für jedes Formular neu.

| Variante | Passt | Dagegen spricht |
| --- | --- | --- |
| Eine Frage je Seite | wenn Menschen das Formular selten ausfüllen, im Umgang mit Computern unsicher sind oder ein Smartphone benutzen (Paul 2015). Auch wenn man über eine Antwort nachdenken muss oder die nächste Frage von ihr abhängt. | Man klickt öfter. Und was zusammengehört, sieht man nicht auf einmal. |
| Fragen in&nbsp;Gruppen | wenn Menschen das Formular gut kennen, zum Beispiel weil es zu ihrer Arbeit gehört (GOV.UK 2018). Auch wenn man Antworten gegeneinander abwägt oder eine Frage die andere erklärt. | Man liest und scrollt mehr. In Umfragen blieben umso mehr Fragen offen, je mehr davon auf einer Seite standen (Toepoel, Das und van Soest 2009). |

Du kannst die Varianten auch mischen. E-Mail-Adresse und Telefonnummer passen oft gut auf eine Seite, auch wenn sonst jede Frage für sich steht (NHS 2026).

Bist du unsicher, beginnst du mit einer Frage je Seite. Denn manches, was für dich zusammengehört, verstehen andere auch auf getrennten Seiten (Jarrett 2015). Probier das Formular dann mit Menschen aus. So zeigt sich schnell, welche Fragen besser auf einer Seite stehen.

## Ablauf {#ablauf}

1. Die erste Seite sagt, wofür das Formular ist und was der Antrag kostet. Sie nennt auch die Unterlagen, die man braucht, und die Zahl der Schritte, wenn diese feststeht (W3C 2019). Muss sich niemand anmelden, steht dort außerdem, wie lange die Antworten gespeichert bleiben. Vor „Antrag beginnen“ steht ein Link zum Datenschutz.
2. Jede Frage oder jede Gruppe von Fragen bekommt eine eigene Seite.
3. Eine Seite zeigt alle Antworten zum Prüfen.
4. Die letzte Seite sagt, dass alles geklappt hat und was jetzt passiert.

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">1. Anfang</p><picture><source srcset="/layouts/form-start-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-start-phone_light.webp" alt="„Ausweis beantragen“, was er kostet, und „Antrag beginnen“" width="392" height="848" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">2. Fragen</p><picture><source srcset="/layouts/form-address-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-address-phone_light.webp" alt="Schritt 3 von 4: die Frage nach der Adresse mit drei Feldern" width="392" height="848" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">3. Prüfen</p><picture><source srcset="/layouts/form-check-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-check-phone_light.webp" alt="Schritt 4 von 4: „Prüf deine Antworten“, unter jeder Antwort ein Link" width="784" height="1696" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">4. Ende</p><picture><source srcset="/layouts/form-sent-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-sent-phone_light.webp" alt="„Dein Antrag ist angekommen“, wann der Ausweis kommt und „Geräte ansehen“" width="784" height="1696" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Die vier Teile auf dem Smartphone. Am Anfang steht, was der Ausweis kostet und wie viele Schritte folgen.</figcaption></figure>

Nicht jedes Formular braucht alle vier Teile:

- Wer den Inhalt der ersten Seite schon kennt, beginnt gleich mit den Fragen. So ist es, wenn ein Brief schon alles erklärt hat und sein QR-Code zum Formular führt. So ist es auch in einer App, in der jemand jeden Tag arbeitet.
- Lässt sich auch nach dem Absenden noch alles ändern, darf die Seite zum Prüfen fehlen (siehe [Antworten prüfen](#pruefen)).

## Eine Seite mit einer Frage {#eine-frage}

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/form-name-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-name-phone_light.webp" alt="„Wie heißt du?“ mit Zahlen am Rand, die zu den Teilen in der Liste gehören" width="784" height="1696" loading="lazy"></picture><span class="picture-number" style="--at: 11.2%" aria-hidden="true">1</span><span class="picture-number" style="--at: 30.5%" aria-hidden="true">2</span><span class="picture-number" style="--at: 39.7%" aria-hidden="true">3</span><span class="picture-number" style="--at: 46.8%" aria-hidden="true">4</span><span class="picture-number" style="--at: 63.4%" aria-hidden="true">5</span><span class="picture-number" style="--at: 81.3%" aria-hidden="true">6</span></div></div><figcaption class="example-caption">Eine Frage auf dem Smartphone. Die Liste dazu erklärt die Zahlen.</figcaption></figure>

1. Oben stehen die Organisation und der Name der App. Solange niemand angemeldet ist, fehlen dort Bereiche und Konto, denn sie führen noch nirgendwohin.
2. Der [Step Indicator](/komponenten/step-indicator) zeigt, wie weit man ist. Nicht jedes Formular braucht ihn (siehe [Wie weit man ist](#wie-weit)).
3. Die Frage ist der Titel der Seite und zugleich die Beschriftung des Felds. Stünde sie als Titel und noch einmal als Beschriftung da, hörte man sie mit einem Screenreader doppelt (GOV.UK 2026a).
4. Ein Hilfetext sagt, was genau gebraucht wird und wofür, wenn das nicht von selbst klar ist.
5. „Zurück“ und „Weiter“ stehen gleich unter der Antwort.
6. Zum Schluss steht da, wer bei Fragen hilft.

</div>

## Eine Seite mit mehreren Fragen {#mehrere-fragen}

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/form-group-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-group-phone_light.webp" alt="„Wer bis wann prüft“ mit Zahlen am Rand, die zu den Teilen in der Liste gehören" width="784" height="1696" loading="lazy"></picture><span class="picture-number" style="--at: 21.9%" aria-hidden="true">1</span><span class="picture-number" style="--at: 26.8%" aria-hidden="true">2</span><span class="picture-number" style="--at: 33.2%" aria-hidden="true">3</span><span class="picture-number" style="--at: 81.2%" aria-hidden="true">4</span></div></div><figcaption class="example-caption">Zwei Fragen, die zusammengehören. Die Liste dazu erklärt die Zahlen.</figcaption></figure>

1. Die [Dachzeile](/digital/bausteine#dachzeile-kicker) sagt, wie weit man ist. Bei zwei oder drei Schritten genügt sie (siehe [Wie weit man ist](#wie-weit)).
2. Der Titel nennt das Thema. Er beschriftet kein Feld, denn er gehört zu allen Fragen der Seite.
3. Jede Frage hat ihre eigene Beschriftung. Alle sind gleich gebaut: „Person“ und „Frist“, nicht „Person“ und „Bis wann?“ (GOV.UK 2018).
4. Der letzte Button nennt, was passiert. Auf den Seiten davor steht „Weiter“.

</div>

- Auf eine Seite kommen zwei bis etwa fünf Fragen. Schon drei können das Fenster eines Smartphones füllen.
- Nimm Fragen zusammen, deren Antworten man gegeneinander abwägt, zum Beispiel wer prüft und bis wann. Auch Angaben, die man am selben Ort nachsieht, passen zusammen (NHS 2026).
- Alle Fragen stehen untereinander, auch in einem breiten Fenster. Eine Frage daneben würden Menschen leicht übersehen, die den Bildschirm vergrößern.
- Hängt von einer Antwort ab, ob noch eine Frage kommt, steht diese Frage auf der nächsten Seite. Sonst ändert sich die Seite, während jemand sie ausfüllt.

## Was für beide Varianten gilt {#fuer-beide}

### Welche Fragen {#fragen}

- Frag nur, was du wirklich brauchst, und nichts zweimal (Erfolgskriterium 3.3.7).
- Beginne mit der Frage, die entscheidet, ob jemand den Antrag überhaupt stellen kann. Sonst ist die Mühe womöglich umsonst (GOV.UK 2018).
- Verrät eine Antwort etwas über die Gesundheit, brauchst du dafür eine eigene [Einwilligung](/layouts/termine#einwilligung). Oft geht es ohne diese Frage: Hat jeder Ausweis große Schrift und Brailleschrift, muss niemand darum bitten.
- Eine Frage kann mehrere Felder haben: Eine Adresse besteht aus Straße, Postleitzahl und Ort.
- Ist die Antwort freiwillig, steht das hinter der Frage: „Wohin sollen wir antworten? (freiwillig)“. Wer nichts angeben will, lässt das Feld leer und geht weiter.
- Jede Seite hat einen eigenen Titel, auch im Browser: „Wie heißt du? – Ausweis beantragen – Leihregal“. Der Name der Organisation steht nur darin, wenn jemand angemeldet ist. Er hilft Menschen, die für mehrere arbeiten.

### Wie weit man ist {#wie-weit}

Probier jedes Formular zuerst ohne Fortschrittsanzeige aus (GOV.UK 2026a). Du brauchst eine, wenn Menschen dabei die Übersicht fehlt oder wenn keine Seite am Anfang sagt, wie viele Schritte folgen. Welche passt, hängt von der Zahl der Schritte ab:

- Bei zwei oder drei Schritten genügen Worte über dem Titel: „Schritt 1 von 3“.
- Ab vier Schritten kannst du einen [Step Indicator](/komponenten/step-indicator) nehmen. Er zeigt auf einen Blick, welche Schritte fertig sind und wie viele noch folgen. Genügen im Test die Worte, bleibst du dabei.

In beiden Fällen beginnt auch der Titel im Browser mit dem Schritt: „Schritt 1 von 4: Wie heißt du? – Ausweis beantragen – Leihregal“.

Im Muster des Antrags steht ein Step Indicator, damit du ihn ausprobieren kannst. Nötig wäre er dort nicht, denn schon die erste Seite nennt die Zahl der Schritte. Das Muster der neuen Prüfung hat keine solche Seite, deshalb steht dort „Schritt 1 von 3“.

### „Zurück“ und „Weiter“ {#zurueck-und-weiter}

- „Zurück“ steht vor „Weiter“. In einer Umfrage im Internet drückten 5&#8239;% der Befragten mindestens einmal auf „Zurück“, wenn dieser Button links von „Weiter“ stand. Stand er rechts davon, waren es rund 20&#8239;% (Couper, Baker und Mechling 2011). Offenbar hatten viele an dieser Stelle „Weiter“ erwartet.
- Stell beide Buttons direkt nebeneinander. An den beiden Rändern der Seite hilft diese Reihenfolge nicht. In zwei früheren Umfragen drückten die Befragten dort öfter auf „Zurück“, wenn es links stand (Couper, Baker und Mechling 2011).
- Lass „Zurück“ nicht weg. In einer der beiden früheren Umfragen brachen ohne diesen Button 15,7&#8239;% ab, mit ihm 12,3&#8239;% (Couper, Baker und Mechling 2011).
- „Zurück“ sieht aus wie ein Button, ist aber ein Link zur vorigen Seite und prüft nichts. Dort steht noch, was jemand geantwortet hat. Auch der Button „Zurück“ des Browsers führt dorthin. Auf dem Smartphone benutzen ihn viele (Johnson 2016).
- Auf der ersten Seite führt „Zurück“ dorthin, woher jemand kommt, zum Beispiel zur Liste der Prüfungen. Gibt es davor keine Seite, fehlt der Link.
- Auf dem Button steht nur „Weiter“, denn wohin es geht, hängt oft von der Antwort ab.

### Wenn eine Antwort nicht stimmt {#fehler}

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/form-error-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-error-phone_light.webp" alt="Der Hinweis auf eine falsche Postleitzahl, darunter die Frage nach der Adresse" width="784" height="1696" loading="lazy"></picture></div><figcaption class="example-caption">Eine Frage mit einem Fehler: oben die Übersicht der Fehler mit dem Fokus, am Feld die Fehlermeldung.</figcaption></figure>

<div class="prose">

„Weiter“ prüft die Antworten der Seite sofort, nicht erst am Ende. Stimmt etwas nicht, kommt dieselbe Seite noch einmal: [Muster einer Frage mit einem Fehler](/muster/leihregal/ausweis-beantragen/adresse-mit-fehler), [Muster einer Gruppe mit zwei Fehlern](/muster/pruefbuch/buecherei/neu/frist-mit-fehlern).

- Alles, was jemand eingegeben hat, steht noch da. Nur ein Passwort schickt der Server nie zurück (siehe [Codes und Passwörter](#codes-und-passwoerter)).
- Über dem Titel der Seite steht eine Übersicht der Fehler, die [Error Summary](/komponenten/error-summary), auch bei einem einzigen Fehler. Sie bekommt den Fokus. Stehen mehrere Fragen auf der Seite, nennt sie alle Fehler in der Reihenfolge der Fragen.
- Am Feld steht noch einmal, wie es richtig ist, mit einem Beispiel.
- Der Titel im Browser beginnt mit „Fehler:“.

</div>

</div>

## Antworten prüfen {#pruefen}

Vor dem Absenden stehen alle Antworten auf einer Seite: [Muster zum Prüfen der Antworten](/muster/leihregal/ausweis-beantragen/pruefen). Bei einem Antrag in Großbritannien gingen Menschen an dieser Stelle noch einmal durch alle Seiten zurück. Seit alles auf einer Seite steht, sind sie schneller fertig (Johnson 2016). Mit einer solchen Seite erfüllst du zugleich Erfolgskriterium 3.3.6.

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/form-check-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-check-phone_light.webp" alt="Name, Abholort und Adresse, unter jeder Antwort ein Link zum Ändern" width="784" height="1696" loading="lazy"></picture></div><figcaption class="example-caption">Alle Antworten auf einer Seite, jede mit einem Link zum Ändern.</figcaption></figure>

- Der Titel sagt, was zu tun ist, und der erste Satz, dass noch nichts abgeschickt ist. Sonst übersehen manche den Button am Ende (GOV.UK 2026b).
- Unter jeder Antwort steht ein Link, der sagt, was er ändert: „Adresse ändern“. Stünde er am Rand der Seite, weit neben der Antwort, würden ihn Menschen übersehen, die den Bildschirm vergrößern.
- Der Link führt zur Frage, und die alte Antwort steht schon da. Statt „Weiter“ steht auf dem Button dort „Änderung speichern“, denn danach geht es gleich zurück zu allen Antworten.
- Die Seite zeigt nur, wonach gefragt wurde. Hat jemand eine freiwillige Angabe weggelassen, steht dort „keine Angabe“.
- Der Button nennt, was jetzt passiert: „Ausweis beantragen“, nicht „Absenden“. „Zurück“ fehlt hier, denn jede Antwort hat ihren eigenen Link.

</div>

Hängt von einer Antwort ab, ob noch eine Frage kommt, steht auch beim Ändern „Weiter“ auf dem Button. Nach dieser Frage geht es zurück zu allen Antworten. Passwörter und Codes stehen nie auf der Seite zum Prüfen.

Stehen die Fragen in Gruppen, bekommt auf der Seite zum Prüfen jede Gruppe ihren Titel als Überschrift. Ein Link wie „Frist ändern“ führt zur Seite dieser Gruppe und dort gleich zum Feld.

Die Seite zum Prüfen darf fehlen, wenn sich auch nach dem Absenden noch alles ändern lässt (Erfolgskriterium 3.3.6). So ist es im [Muster einer neuen Prüfung](/muster/pruefbuch/buecherei/neu): Dort heißt schon der Button nach der letzten Frage „Prüfung anlegen“.

## Am Ende {#ende}

Nach dem Absenden folgt eine eigene Seite: [Muster der letzten Seite des Antrags](/muster/leihregal/ausweis-beantragen/beantragt).

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/form-sent-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-sent-phone_light.webp" alt="„Dein Antrag ist angekommen“, eine Nummer und „Geräte ansehen“" width="784" height="1696" loading="lazy"></picture></div><figcaption class="example-caption">Die letzte Seite nennt den Tag, bis zu dem der Ausweis kommt.</figcaption></figure>

- Der Titel sagt, dass es geklappt hat. Darunter steht, was jetzt passiert und bis wann. Gibt es eine Nummer, die man bei Fragen nennen soll, steht sie auch da.
- Ein Aufruf, also ein Link, der wie ein Button aussieht, führt zu etwas, das man gleich tun kann, im Muster zu den Geräten.
- Muss man sich danach anmelden, sagt die Seite, womit: „Dein Passwort ist gespeichert. Melde dich jetzt damit an.“
- Manche speichern diese Seite als Lesezeichen und sehen später noch einmal nach (Horsford 2015). Auch dann soll dort stehen, wie es mit dem Antrag weitergeht, nicht nur „Sitzung beendet“.
- Geht jemand nach dem Absenden im Browser zurück, steht auf jeder Seite des Formulars, dass der Antrag schon angekommen ist.

</div>

Legt jemand in einer App etwas an, ist die Seite des neuen Eintrags die letzte: [Muster einer angelegten Prüfung](/muster/pruefbuch/buecherei/pruefungen/ferienprogramm). Dass es geklappt hat, sagt dort eine [Notice](/komponenten/notice) der Art „Erledigt“, und der Titel im Browser beginnt dieses eine Mal mit „Prüfung angelegt:“. Unter der Notice stehen alle Angaben und ein Link, mit dem man sie ändert.

## Hilfe auf jeder Seite {#hilfe}

Zum Schluss steht auf jeder Seite derselbe Hinweis: eine Telefonnummer, die Telefonzeiten und eine E-Mail-Adresse. Nicht alle kommen mit einem Formular zurecht, und nicht alle können telefonieren.

Nummer und Adresse bekommen je eine eigene Zeile. So trifft man beide auch auf einem Smartphone sicher, und keine wird mitten im Satz getrennt.

Weil die Hilfe immer an derselben Stelle steht, findet man sie schnell, wenn man nicht weiterweiß (Erfolgskriterium 3.2.6).

## Was Menschen eingeben {#eingaben}

Niemand soll etwas noch einmal eintippen müssen:

- „Impressum“, „Datenschutz“ und „Barrierefreiheit“ öffnen sich im selben Tab. Wer von dort zurückkommt, findet alle Antworten wieder, denn der Server speichert sie nach jeder Seite. Das gilt auch, wenn ein Skript die Seiten wechselt.
- Auch nach „Zurück“ im Browser steht überall die letzte Antwort, nie eine ältere. Dafür braucht der Server ein paar Regeln (siehe [Was der Server tut](#server)).
- Was noch in einem Feld steht, schickt ein Skript als Zwischenstand an den Server, sobald jemand die Seite verlässt. Codes und Passwörter schickt es nie. Ein Zwischenstand ist keine Antwort: Er steht wieder in seinem Feld, aber nicht auf der Seite zum Prüfen, und gehört nicht zum Antrag. Der Text zum Datenschutz nennt diese Zwischenstände und sagt, wann sie gelöscht werden.
- Die Antworten bleiben länger als 20&nbsp;Stunden gespeichert. Ohne Anmeldung gilt das nur, solange der Browser offen ist. Darauf weist schon die erste Seite hin, ebenso auf eine kürzere Zeit (Erfolgskriterium 2.2.6). Bevor die Zeit abläuft, fragt ein Dialog, ob jemand mehr Zeit braucht (siehe [Das Ende einer Sitzung](/komponenten/dialog#das-ende-einer-sitzung)).
- Ist jemand angemeldet, bleibt ein angefangenes Formular in der App, bis es fertig ist oder gelöscht wird. Es steht zum Beispiel in der Liste der Prüfungen, mit dem Stand „Entwurf“.
- Klappt das Senden nicht, bleibt die Seite stehen, und eine Notice sagt, was zu tun ist (siehe [Die Notice erscheint nach einer Aktion](/komponenten/notice#die-meldung-erscheint-nach-einer-aktion)). Dafür braucht es ein Skript. Ohne Skript zeigt der Browser seine eigene Fehlerseite, und was zuletzt im Feld stand, kann verloren sein.

Andere sollen die Antworten nicht lesen können:

- Ein Skript legt sie nie im Speicher des Browsers ab. Dort könnten andere sie finden, zum Beispiel an einem Computer in einer Bücherei.
- Auch in der Adresse der Seite stehen sie nie, denn der Browser speichert jede Adresse im Verlauf. Deshalb schickt das Formular die Antworten mit `method="post"` ab. Eine Ausnahme ist ein Code, den ein QR-Code mitbringt, denn ein solcher Code gilt nur ein einziges Mal.
- Ohne Anmeldung erkennt der Server jemanden an einem Cookie wieder. Weil es kein Ablaufdatum hat, löschen Browser es normalerweise, wenn man sie schließt. Dann kommt auch am selben Computer niemand mehr an die Antworten. Soll jemand an einem anderen Tag oder Gerät weitermachen können, ist deshalb eine Anmeldung nötig.

### Codes und Passwörter {#codes-und-passwoerter}

Wer einen Code oder ein Passwort eingibt, muss vorher wissen, dass die Seite echt ist. Was der Browser neben der Adresse anzeigt, hilft dabei kaum. In einer Studie konnten Menschen mit keiner von 14&nbsp;Varianten dieser Anzeige Anmeldeseiten besser einschätzen (Thompson und andere 2019).

- Der Brief oder die E-Mail dazu nennt die Adresse der Seite als Text, nicht nur als QR-Code. So kann man sie mit der Adresse im Browser vergleichen.
- Auf jeder Seite stehen oben der Name der App und unten der Name des Vereins.
- Steht der Code nach dem Scannen des QR-Codes schon im Feld, erklärt das der Hilfetext. Er bittet auch, den Code mit dem im Brief zu vergleichen (siehe [Ein QR-Code, der das Feld ausfüllt](/komponenten/code-field#ein-qr-code-der-das-feld-ausfullt)).
- Geht man zurück, gibt man ein Passwort neu ein. Das Feld für einen Code darf leer sein, sobald der Code benutzt ist. Alle anderen Antworten stehen noch da.
- Stimmt ein Code nicht, bleibt er trotzdem stehen, damit man eine Ziffer verbessern kann. Ein Passwort schickt der Server nie zurück, das Feld ist dann leer. Prüft schon ein Skript im Browser, bleibt das Passwort stehen.
- Auf der Seite steht auch: „Wir fragen dich nie am Telefon nach deinem Passwort.“ Lass diesen Satz weg, wenn er nicht stimmt.

Für Codes und Passwörter gibt es eigene Felder: das [Code Field](/komponenten/code-field) und das [Password Field](/komponenten/password-field). Was für das Anmelden selbst gilt, steht unter [Anmelden](/layouts/app-im-browser#anmelden).

## In einer App und auf einer Website {#rahmen}

In einer App im Browser hat das Formular denselben Kopf wie alle anderen Seiten. Bereiche und Konto kommen erst nach der Anmeldung dazu. Dann bleibt der Bereich markiert, zu dem das Formular gehört. Breadcrumbs fehlen, denn durch das Formular führen „Zurück“ und „Weiter“.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column"><p class="example-side-title">Vor der Anmeldung</p><picture><source srcset="/layouts/form-question_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-question_light.webp" alt="„Wo möchtest du Geräte abholen?“, drei Antworten, „Zurück“ und „Weiter“" width="1040" height="650" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Nach der Anmeldung</p><picture><source srcset="/layouts/form-group_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-group_light.webp" alt="„Wer bis wann prüft“, daneben die Bereiche, „Prüfungen“ ist markiert" width="1040" height="650" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Zwei Formulare in zwei Apps. Nach der Anmeldung stehen die Bereiche der App neben den Fragen.</figcaption></figure>

Auf einer Website bleiben Header und Footer, wie sie sind. Breadcrumbs stehen höchstens auf der ersten Seite. Die erste und die letzte Seite sehen aus wie andere Seiten der Website. Dazwischen ist der Titel eine Stufe kleiner, denn eine Frage beschriftet zugleich das Feld darunter.

Kurze Seiten haben eine Mindesthöhe. So bleibt der Footer meist an seiner Stelle, wenn jemand von einer Seite zur nächsten geht.

Auch ein Formular auf einer Website kannst du ausprobieren. Darin meldet jemand eine Barriere: [Muster eines Formulars auf einer Website](/muster/barriere-melden/formular). Es verschickt nichts.

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/form-on-website_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-on-website_light.webp" alt="Der Header der Website, darunter „Was hat nicht geklappt?“ und ein großes Feld" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/form-on-website-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/form-on-website-phone_light.webp" alt="Dieselbe Frage auf dem Smartphone, darunter „Zurück“ und „Weiter“" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Die erste Frage eines Formulars auf einer Website, in einem breiten Fenster und auf einem Smartphone.</figcaption></figure>

### Wenn ein Skript die Seiten wechselt {#ohne-nachladen}

Tauscht ein Skript nur den Inhalt aus, übernimmt es, was sonst der Browser tut:

- Der Titel im Browser wechselt mit jeder Seite.
- Auch die `<h1>` ist auf jeder Seite ein neues Element, nicht nur ein neuer Text im alten. Sonst las der Screenreader Orca in unserem Test mit Chromium den Titel der vorigen Seite vor. In Vue hilft dafür ein `key`, der mit jeder Seite wechselt.
- Das Skript scrollt zuerst an den Anfang der Seite. Erst danach setzt es den Fokus auf die neue `<h1>`, damit diese Überschrift auch in einem niedrigen Fenster ganz zu sehen ist. Den Fokus bekommt sie nur mit dem Attribut `tabindex="-1"`. Schreibt in Vue ein Feld mit `asPageTitle` die `<h1>`, setzt dein Skript das Attribut selbst. In Tests mit fünf Personen nutzten zwei einen Screenreader. Beide fanden es am besten, wenn der Fokus auf die Überschrift kam (Sutton 2019).
- Den Fokus setzt das Skript erst nach dem neuen Inhalt, mit `setTimeout()`. Sonst las Orca in unserem Test mit Chromium gar nichts vor. In Vue reicht `nextTick()` dafür nicht.
- Steht „Schritt 2 von 3“ über dem Titel, verweist die `<h1>` mit `aria-describedby` auf diese Zeile. Sonst las Orca in unserem Test mit Firefox nur den Titel vor. Den Verweis setzt die Vue-Komponente des Step Indicators von selbst.
- Jede Seite bekommt einen eigenen Eintrag im Verlauf, damit der Browser zur vorigen Seite zurückführt.

## Schmale Fenster und Papier {#schmale-fenster}

- Frage, Hilfetext und Feld stehen dicht beieinander, und „Weiter“ gleich unter dem letzten Feld. Denn auf dem Smartphone verdeckt die Tastatur oft die untere Hälfte des Fensters.
- Nichts bleibt beim Scrollen am unteren Rand des Fensters stehen, auch „Weiter“ nicht. Auf vielen Smartphones würde die Tastatur den Button verdecken (Van Damme 2022).
- Haben „Zurück“ und „Weiter“ nebeneinander keinen Platz, stehen sie untereinander, zum Beispiel bei doppelter Schriftgröße.
- Auf Papier fehlen beide Buttons.

## HTML

In einer App stehen die folgenden Teile im Element `main` mit der Klasse `app-content` (siehe [HTML einer App](/layouts/app-im-browser#html-einer-seite)). Auf einer Website stehen sie im Element `main` in einem `<div class="page-head">`.

Ein [Step Indicator](/komponenten/step-indicator) ist das erste Element im Formular, nur eine Error Summary steht noch davor. Auf der Seite zum Prüfen beginnt das Formular erst unter den Antworten. Dort steht der Step Indicator deshalb außerhalb des Formulars, direkt vor dem Titel.

### Eine Frage mit einem Feld {#html-frage}

Die `<h1>` umschließt das `<label>`. Umgekehrt erlaubt HTML es nicht. In Vue und Nuxt haben alle Felder außer dem Rich Text Editor dafür den Prop `asPageTitle`.

<!-- sample: question -->

```html
<form
  class="form"
  action="/leihregal/ausweis-beantragen/abholort"
  method="post"
  novalidate>
  <div class="field">
    <h1>
      <label class="field-label" for="name">Wie heißt du?</label>
    </h1>
    <p class="field-hint" id="name-hint">
      Vor- und Nachname, wie sie auf dem Ausweis stehen sollen.
    </p>
    <input
      class="field-input"
      id="name"
      name="name"
      autocomplete="name"
      spellcheck="false"
      aria-required="true"
      aria-invalid="false"
      aria-describedby="name-hint">
  </div>
  <div class="actions">
    <a
      class="button-secondary button-backward"
      href="/leihregal/ausweis-beantragen"><span
        class="icon icon-back"
        aria-hidden="true"></span>Zurück</a>
    <button class="button">Weiter<span
        class="icon icon-forward"
        aria-hidden="true"></span></button>
  </div>
</form>
```

### Eine Frage mit Antworten zur Auswahl {#html-auswahl}

Bei Radio Buttons und Checkboxen steht die `<h1>` in der `<legend>` der Gruppe.

<!-- sample: question-choices -->

```html
<form
  class="form"
  action="/leihregal/ausweis-beantragen/adresse"
  method="post"
  novalidate>
  <fieldset
    class="field-group"
    role="radiogroup"
    aria-required="true"
    aria-invalid="false"
    aria-describedby="abholort-hint">
    <legend class="field-legend">
      <h1>Wo möchtest du Geräte abholen?</h1>
    </legend>
    <p class="field-hint" id="abholort-hint">
      Dorthin bringen wir, was du vormerkst. Zurückgeben kannst
      du es überall.
    </p>
    <div class="field-choices">
      <label class="field-choice">
        <input
          class="field-radio"
          type="radio"
          name="abholort"
          value="markt">
        In der Bücherei am Markt
      </label>
      <label class="field-choice">
        <input
          class="field-radio"
          type="radio"
          name="abholort"
          value="nord">
        In der Zweigstelle Nord
      </label>
      <label class="field-choice">
        <input
          class="field-radio"
          type="radio"
          name="abholort"
          value="bus">
        Am Bücherbus
      </label>
    </div>
  </fieldset>
  <div class="actions">
    <a
      class="button-secondary button-backward"
      href="/leihregal/ausweis-beantragen/name"><span
        class="icon icon-back"
        aria-hidden="true"></span>Zurück</a>
    <button class="button">Weiter<span
        class="icon icon-forward"
        aria-hidden="true"></span></button>
  </div>
</form>
```

### Eine Frage mit mehreren Feldern {#html-mehrere-felder}

Hier benennt die Frage die ganze Gruppe, und jedes Feld behält seine eigene Beschriftung. Was nicht „(freiwillig)“ heißt, ist Pflicht. In Vue und Nuxt schreibst du `<fieldset>` und `<legend>` selbst.

<!-- sample: question-address -->

```html
<form
  class="form"
  action="/leihregal/ausweis-beantragen/pruefen"
  method="post"
  novalidate>
  <fieldset class="form-section">
    <legend class="form-section-title">
      <h1>Wohin schicken wir den Ausweis?</h1>
    </legend>
    <div class="field">
      <label class="field-label" for="strasse">Straße und
        Hausnummer</label>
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
      <label class="field-label" for="plz">Postleitzahl</label>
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
    <div class="field">
      <label class="field-label" for="ort">Ort</label>
      <input
        class="field-input"
        id="ort"
        name="ort"
        autocomplete="address-level2"
        spellcheck="false"
        aria-required="true"
        aria-invalid="false">
    </div>
  </fieldset>
  <div class="actions">
    <a
      class="button-secondary button-backward"
      href="/leihregal/ausweis-beantragen/abholort"><span
        class="icon icon-back"
        aria-hidden="true"></span>Zurück</a>
    <button class="button">Weiter<span
        class="icon icon-forward"
        aria-hidden="true"></span></button>
  </div>
</form>
```

### Mehrere Fragen auf einer Seite {#html-gruppe}

Das HTML ist dasselbe wie bei einer Frage mit mehreren Feldern, nur steht in der `<legend>` das Thema. Die Zeile mit der Klasse `kicker` steht nur da, wenn du in Worten zeigst, wie weit man ist. Mit einem Step Indicator fehlt sie.

<!-- sample: questions-in-group -->

```html
<form
  class="form"
  action="/pruefbuch/buecherei/pruefungen/ferienprogramm"
  method="post"
  novalidate>
  <p class="kicker">Schritt 3 von 3</p>
  <fieldset class="form-section">
    <legend class="form-section-title">
      <h1>Wer bis wann prüft</h1>
    </legend>
    <fieldset
      class="field-group"
      role="radiogroup"
      aria-required="true"
      aria-invalid="false">
      <legend class="field-legend">Person</legend>
      <div class="field-choices">
        <label class="field-choice">
          <input
            class="field-radio"
            type="radio"
            name="person"
            value="kim">
          Kim Beispiel
        </label>
        <label class="field-choice">
          <input
            class="field-radio"
            type="radio"
            name="person"
            value="alex">
          Alex Muster
        </label>
        <label class="field-choice">
          <input
            class="field-radio"
            type="radio"
            name="person"
            value="offen">
          Steht noch nicht fest
        </label>
      </div>
    </fieldset>
    <div class="field">
      <label class="field-label" for="frist">Frist</label>
      <p class="field-hint" id="frist-hint">
        Zum Beispiel 30.4.2027
      </p>
      <input
        class="field-input"
        id="frist"
        name="frist"
        size="10"
        aria-required="true"
        aria-invalid="false"
        aria-describedby="frist-hint">
    </div>
  </fieldset>
  <div class="actions">
    <a
      class="button-secondary button-backward"
      href="/pruefbuch/buecherei/neu/anforderungen"><span
        class="icon icon-back"
        aria-hidden="true"></span>Zurück</a>
    <button class="button">Prüfung anlegen</button>
  </div>
</form>
```

### Alle Antworten zum Prüfen {#html-pruefen}

Die Antworten stehen in einer [Description List zum Ändern](/komponenten/description-list#zum-aendern). Kurze Antworten bekommen ein `<strong>`, ein längerer Text aus einer Text Area nicht. Bei Fragen in Gruppen hat jede Gruppe eine eigene Liste, und davor steht ihr Titel als `<h2>`. Auf einer Website steht die `<h1>` ohne das `<div class="app-head">`.

<!-- sample: check-answers -->

```html
<div class="app-head">
  <h1>Prüf deine Antworten</h1>
</div>
<p>Noch ist nichts abgeschickt.</p>
<dl class="description-list">
  <div>
    <dt>Name</dt>
    <dd><strong>Kim Beispiel</strong></dd>
    <dd class="record-link change-link">
      <a href="/leihregal/ausweis-beantragen/name/aendern">Name
        ändern</a>
    </dd>
  </div>
  <div>
    <dt>Abholort</dt>
    <dd><strong>Am Bücherbus</strong></dd>
    <dd class="record-link change-link">
      <a
        href="/leihregal/ausweis-beantragen/abholort/aendern">Abholort
        ändern</a>
    </dd>
  </div>
  <div>
    <dt>Adresse</dt>
    <dd>
      <strong>Musterweg 5<br>12345 Musterstadt</strong>
    </dd>
    <dd class="record-link change-link">
      <a
        href="/leihregal/ausweis-beantragen/adresse/aendern">Adresse
        ändern</a>
    </dd>
  </div>
</dl>
<form
  action="/leihregal/ausweis-beantragen/beantragt"
  method="post">
  <button class="button">Ausweis beantragen</button>
</form>
```

### Die letzte Seite {#html-ende}

Die Nummer schreibt der Server hinein. Mit der Klasse `identifier` hat die Null einen Schrägstrich, und alle Ziffern sind gleich breit. So kann man die Nummer sicher abschreiben.

<!-- sample: application-sent -->

```html
<div class="app-head">
  <h1>Dein Antrag ist angekommen</h1>
</div>
<div class="prose">
  <p>
    Dein Ausweis kommt bis zum 16.&nbsp;April mit der Post. Er
    hat die Nummer <strong class="identifier">1388</strong>.
  </p>
  <p>
    Mit dieser Nummer kannst du schon jetzt Geräte ausleihen.
    Nenn sie auch, wenn du Fragen hast.
  </p>
</div>
<p>
  <a class="call-to-action" href="/leihregal/katalog">Geräte
    ansehen</a>
</p>
```

### Hilfe {#html-hilfe}

Dieser Hinweis ist auf jeder Seite das Letzte im Element `main`. Die Klasse `form-help` sorgt überall für denselben Abstand davor.

<!-- sample: form-help -->

```html
<div class="form-help">
  <p>
    Hast du Fragen? Ruf uns freitags von
    12&nbsp;bis&nbsp;16&nbsp;Uhr an oder schreib uns:
  </p>
  <ul class="link-list" role="list">
    <li>
      <a href="tel:+4991147794240">+49 911 4779424-0</a>
    </li>
    <li>
      <a
        href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>
    </li>
  </ul>
</div>
```

## Was der Server tut {#server}

Der Button „Zurück“ des Browsers soll überall funktionieren, und jeder Antrag soll nur einmal ankommen. Dafür gibt es fünf Regeln:

1. Auf jedes Abschicken antwortet der Server mit einer Weiterleitung (Status 303), auch nach „Änderung speichern“ und nach dem letzten Button. Sie führt zur nächsten Seite oder nach einem Fehler zur selben. Schickt der Server stattdessen sofort die Seite selbst, zeigen Chrome und Firefox nach „Zurück“ eine Fehlerseite.
2. Jede Seite des Formulars bekommt `Cache-Control: no-store`. Dann holt der Browser sie nach „Zurück“ neu, statt eine alte zu zeigen.
3. Mit jeder gespeicherten Antwort und beim Absenden des Antrags ändert der Server ein Cookie, zum Beispiel eine Zahl darin. Sonst zeigt Chrome trotz `no-store` bis zu drei Minuten lang die alte Seite (Pollard 2024).
4. Gibt es eine Seite zum Prüfen, nimmt der Server nur an, was dort stand. Hat sich seitdem etwas geändert, etwa in einem zweiten Tab, zeigt der Server diese Seite noch einmal mit den neuen Antworten.
5. Denselben Antrag nimmt der Server kein zweites Mal an, auch nicht nach einem Doppelklick. Stattdessen führt eine Weiterleitung zur letzten Seite, auf der dieselbe Nummer steht.

Zwei Dinge erledigt ein Skript:

- Chrome und Safari schreiben nach „Zurück“ wieder ins Feld, was jemand dort zuerst eingetippt hat. Wurde die Antwort inzwischen geändert, setzt das Skript beim Ereignis `pageshow` die neue ein.
- Den Zwischenstand schickt es mit `navigator.sendBeacon()`, sobald die Seite nicht mehr zu sehen ist (Ereignis `visibilitychange`), aber nicht beim Abschicken.

Sind die Seiten fertige Dateien, in die erst ein Skript die Antworten schreibt, gelten nur die Regeln 4 und 5. Das Skript holt die Antworten bei jedem `pageshow` neu, nicht nur beim Laden, und auch sie bekommen `Cache-Control: no-store`. Statt weiterzuleiten, sagt der Server dem Skript, ob eine Antwort stimmt und welche Seite folgt.

## Quellen

- Budiu (2017): [Wizards: Definition and Design Recommen&shy;dations](https://www.nngroup.com/articles/wizards/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Couper, Baker und Mechling (2011): [Placement and Design of Navigation Buttons in Web Surveys](https://www.surveypractice.org/article/3054-placement-and-design-of-navigation-buttons-in-web-surveys){lang=en}. <span lang="en">Survey Practice</span> 4(1) – 1.720&nbsp;Personen füllten die Umfrage aus. Wo „Zurück“ stand, änderte nicht messbar, wie viele abbrachen. Der Artikel beschreibt auch die beiden früheren Umfragen.
- GOV.UK (2018): [Structuring forms](https://www.gov.uk/service-manual/design/form-structure){lang=en}. <span lang="en">Service Manual</span>.
- GOV.UK (2026a): [Question pages](https://design-system.service.gov.uk/patterns/question-pages/){lang=en}. <span lang="en">GOV.UK Design System</span>.
- GOV.UK (2026b): [Check answers](https://design-system.service.gov.uk/patterns/check-answers/){lang=en}. <span lang="en">GOV.UK Design System</span>.
- Horsford (2015): [Do users return to your service after finishing?](https://designnotes.blog.gov.uk/2015/12/10/do-users-return-to-your-service-after-finishing/){lang=en} <span lang="en">Design in government</span>.
- Jarrett (2015): [No more accordions: how to choose a form structure](https://userresearch.blog.gov.uk/2015/08/13/no-more-accordions-how-to-choose-a-form-structure/){lang=en}. <span lang="en">User research in government</span>.
- Johnson (2016): [A live service is not the end of the story](https://dwpdigital.blog.gov.uk/2016/07/08/a-live-service-is-not-the-end-of-the-story/){lang=en}. <span lang="en">DWP Digital</span>.
- NHS (2026): [Get the questions into order](https://service-manual.nhs.uk/content/how-to-write-good-questions-for-forms/get-the-questions-into-order){lang=en}. <span lang="en">NHS digital service manual</span>.
- Paul (2015): [One thing per page](https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/){lang=en}. <span lang="en">Design in government</span>.
- Pollard (2024): [Enabling bfcache for Cache-Control: no-store](https://developer.chrome.com/docs/web-platform/bfcache-ccns){lang=en}. <span lang="en">Chrome for Developers</span>.
- Sutton (2019): [What we learned from user testing of accessible client-side routing techniques](https://www.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing/){lang=en}. <span lang="en">Gatsby</span>.
- Thompson und andere (2019): [The Web’s Identity Crisis: Understanding the Effectiveness of Website Identity Indicators](https://www.usenix.org/conference/usenixsecurity19/presentation/thompson){lang=en}. <span lang="en">USENIX Security Symposium</span>.
- Toepoel, Das und van Soest (2009): [Design of Web Question&shy;naires: The Effects of the Number of Items per Screen](https://doi.org/10.1177/1525822X08330261){lang=en}. <span lang="en">Field Methods</span> 21(2) – verglich 1, 4, 10 und 40&nbsp;Fragen auf einer Seite. Niemand musste antworten.
- Van Damme (2022): [Prepare for viewport resize behavior changes coming to Chrome on Android](https://developer.chrome.com/blog/viewport-resize-behavior){lang=en}. <span lang="en">Chrome for Developers</span>.
- W3C (2019): [Multi-page Forms](https://www.w3.org/WAI/tutorials/forms/multi-page/){lang=en}. <span lang="en">Web Accessibility Tutorials</span>.
- W3C (2023a): WCAG&nbsp;2.2, Erfolgskriterium 2.2.6 [Timeouts](https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html){lang=en}.
- W3C (2023b): WCAG&nbsp;2.2, Erfolgskriterium 3.2.6 [Consistent Help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html){lang=en}.
- W3C (2023c): WCAG&nbsp;2.2, Erfolgskriterium 3.3.6 [Error Prevention (All)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html){lang=en}.
- W3C (2023d): WCAG&nbsp;2.2, Erfolgskriterium 3.3.7 [Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html){lang=en}.
