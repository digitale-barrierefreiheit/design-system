---
title: Navigation
description: Eine Navigation ist eine Liste von Links, mit der du dich auf einer Website oder in einer App zurechtfindest. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Navigation

<p class="lead">Eine Navigation ist eine Liste von Links, mit der du dich auf einer Website oder in einer App zurechtfindest. Sie zeigt, welche Bereiche und Seiten es gibt, und markiert, wo du gerade bist.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><DbfNavigation label="Beispiel: Bereiche" row menu-title="Menü"><DbfNavigationList><DbfNavigationLink to="/marke/logo">Logo</DbfNavigationLink><DbfNavigationLink to="/marke/farben">Farben</DbfNavigationLink><DbfNavigationLink to="/marke/typografie">Typografie</DbfNavigationLink><DbfNavigationLink to="/marke/symbole">Symbole</DbfNavigationLink><DbfNavigationLink to="/komponenten/" current="area">Komponenten</DbfNavigationLink></DbfNavigationList></DbfNavigation></div><figcaption class="example-caption">Eine Navigation mit fünf Bereichen. Der Balken markiert den aktuellen.<span class="example-on-screen"> In einem schmalen Fenster steht alles unter „Menü“, auch der Balken.</span></figcaption></figure>

## Wann verwenden

- Im Kopf jeder Website mit mehreren Bereichen
- Neben dem Inhalt, wenn ein Bereich viele Seiten hat
- Auf langen Seiten für die Abschnitte der Seite, ab drei Abschnitten
- Im Fuß für Impressum, Datenschutz und die Erklärung zur Barrierefreiheit

## Wann nicht verwenden

- Soll ein Klick etwas auslösen, etwa speichern oder löschen, nimmst du einen [Button](/komponenten/button).
- Für ein paar weiterführende Links am Ende eines Textes nimmst du eine [Linkliste](/komponenten/link#linkliste).
- Wo eine Seite in der Website liegt, zeigen [Breadcrumbs](/komponenten/breadcrumbs). Sie ergänzen die Navigation und ersetzen sie nicht.
- Eine Liste aller Seiten gehört nicht in die Navigation. Dafür gibt es eine eigene Seite, die Seitenübersicht.

## Anatomie

<figure class="example"><div class="example-stage"><nav class="navigation" aria-label="Beispiel: Kapitel"><details class="navigation-menu" open><summary class="navigation-menu-title">Menü</summary><p class="navigation-title" id="beispiel-marke">Marke</p><ul class="navigation-list" aria-labelledby="beispiel-marke"><li><a href="/marke/logo">Logo</a></li><li><a href="/marke/farben">Farben</a></li></ul><p class="navigation-title" id="beispiel-komponenten">Komponenten</p><ul class="navigation-list" aria-labelledby="beispiel-komponenten"><li><a href="/komponenten/link">Link</a></li><li><a href="/komponenten/navigation" aria-current="page">Navigation</a></li></ul></details></nav></div><figcaption class="example-caption">Ein offenes Menü mit zwei Zwischentiteln und vier Einträgen. „Navigation“ ist die aktuelle Seite.</figcaption></figure>

1. „Menü“ (<span lang="en">menu title</span>): öffnet und schließt die Navigation, wenn wenig Platz ist. Hinter dem Wort steht ein Winkel, das [Symbol einer Disclosure](/komponenten/disclosure#anatomie), nicht das verbreitete Symbol mit drei Strichen.
2. Zwischentitel (<span lang="en">title</span>): steht über Seiten, die zusammengehören. Er ist kein Link.
3. Eintrag (<span lang="en">link</span>): führt zu einer Seite. Er ist nicht unterstrichen, denn hier erwartet man Links.
4. Aktueller Eintrag (<span lang="en">current link</span>): trägt einen Balken und steht in Semibold. Es sind zwei Zeichen, weil man eines allein leicht übersieht.

Zwei weitere Teile siehst du weiter unten: den Titel einer Gruppe (<span lang="en">group title</span>) unter [Gruppen zum Aufklappen](#gruppen-zum-aufklappen) und den [Sprunglink](#sprunglink) (<span lang="en">skip link</span>).

## Varianten

| Form | Wo sie steht | Wohin sie führt |
| --- | --- | --- |
| [Zeile im Kopf](#zeile-im-kopf) | oben auf jeder Seite | zu den Bereichen der Website |
| [Spalte neben dem Inhalt](#spalte-neben-dem-inhalt) | neben dem Text | zu den Seiten eines Bereichs |
| [Auf dieser Seite](#auf-dieser-seite) | neben dem Text, auf langen Seiten | zu den Abschnitten der Seite |
| [Zeile im Fuß](#zeile-im-fuss) | unten auf jeder Seite | zu Impressum, Datenschutz und ähnlichen Seiten |

Eine Navigation steht auf dem Hintergrund der Seite oder auf einem Band. Auf dem ruhigen und dem betonten Band passen sich die Farben von selbst an.

### Zeile im Kopf

Die Bereiche der Website stehen nebeneinander. Der Balken des aktuellen Bereichs liegt unter den Wörtern, wie auf vielen anderen Websites. Von der Unterstreichung eines Links unterscheidet er sich deutlich: Er ist dicker, hat mehr Abstand zu den Wörtern und ragt auf beiden Seiten über sie hinaus.

Bis zu vier Bereiche sind immer zu sehen, auch auf einem Smartphone. Der letzte Eintrag darf ein [Aufruf](/komponenten/button#varianten) sein, also ein Link, der wie ein Button aussieht. Der Aufruf steht dann auf jeder Seite, auch neben ihrer Hauptaktion. Das ist eine Ausnahme von [Prinzip 2](/marke/prinzipien#_2-eine-sache-fallt-auf). Nimm den Aufruf deshalb nur für das, was auf der ganzen Website am wichtigsten ist, etwa „Mitglied werden“.

Was außerdem in den Kopf gehört, etwa Logo und Suche, steht auf der Seite [Header](/komponenten/header).

<figure class="example"><div class="example-stage"><nav class="navigation navigation-row" aria-label="Beispiel: Bereiche mit Aufruf"><ul class="navigation-list"><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li><li><a href="/komponenten/" aria-current="true">Komponenten</a></li><li><a class="call-to-action" href="/marke/logo#die-dateien">Zu den Logo-Dateien</a></li></ul></nav></div><figcaption class="example-caption">Drei Bereiche und ein Aufruf. Alle vier bleiben in jedem Fenster sichtbar.</figcaption></figure>

### Unter „Menü“ {#unter-menu}

Bei mehr als vier Bereichen reicht der Platz auf einem Smartphone nicht. Dann stehen sie in einem schmalen Fenster unter „Menü“. Ist die Zeile breit genug, sind immer alle zu sehen.

Was versteckt ist, wird seltener benutzt. Eine Untersuchung mit 179 Menschen hat das gemessen: Am Computer nutzten sie eine versteckte Navigation in 27&#8239;% der Fälle, eine sichtbare in 48&#8239;%.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column demo-column-phone"><nav class="navigation navigation-row" aria-label="Beispiel: Menü geschlossen"><details class="navigation-menu"><summary class="navigation-menu-title">Menü</summary><ul class="navigation-list"><li><a href="/marke/logo">Logo</a></li><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li><li><a href="/marke/symbole">Symbole</a></li><li><a href="/komponenten/" aria-current="true">Komponenten</a></li></ul></details></nav></div><div class="demo-column demo-column-phone"><nav class="navigation navigation-row" aria-label="Beispiel: Menü offen"><details class="navigation-menu" open><summary class="navigation-menu-title">Menü</summary><ul class="navigation-list"><li><a href="/marke/logo">Logo</a></li><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li><li><a href="/marke/symbole">Symbole</a></li><li><a href="/komponenten/" aria-current="true">Komponenten</a></li></ul></details></nav></div></div></div><figcaption class="example-caption">Zweimal dieselbe Navigation, so schmal wie auf einem Smartphone: zuerst geschlossen, dann offen.</figcaption></figure>

- Der Titel besteht immer aus Wörtern, nie nur aus einem Symbol mit drei Strichen. Ohne Wort versteht man nur wenige Symbole. Meist heißt der Titel „Menü“.
- Nur wenn eine Seite mehrere Navigationen zum Aufklappen hat, steht statt „Menü“ bei jeder, was sie enthält, etwa „Kapitel“ und „Auf dieser Seite“.
- Das Menü ist geschlossen, wenn die Seite lädt.
- Das geöffnete Menü schiebt die Seite nach unten und verdeckt nichts. So bleibt die Reihenfolge auch bei starker Vergrößerung klar: erst das Menü, dann der Inhalt.
- Im offenen Menü steht der Balken vor den Wörtern, wie in einer Spalte.

### Spalte neben dem Inhalt

Die Seiten eines Bereichs stehen untereinander. Hier steht der Balken vor den Wörtern, im Rand neben der Spalte. So beginnen alle Wörter auf einer Linie.

Zwischentitel ordnen eine lange Liste und zählen nicht als Ebene. Mehr als zwei Ebenen hat eine Spalte nicht. Links zu noch tieferen Seiten stehen auf der Seite, zu der sie gehören.

Hat die Seite auch eine Navigation im Kopf, bekommt die Spalte kleine Schrift. So sieht man, welche Navigation durch die ganze Website führt.

### Gruppen zum Aufklappen

Jede Navigation ist eine gegliederte Liste. Untermenüs, die sich beim Darüberfahren mit der Maus oder als Ausklappmenü öffnen, hat eine Hauptnavigation nicht. Mit zittriger Hand trifft man solche Menüs schwer, und bei starker Vergrößerung übersieht man sie leicht. Hat ein Bereich sehr viele Seiten, teilst du sie in der Spalte in Gruppen auf, die man per Klick öffnet.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column"><nav class="navigation" aria-label="Beispiel: Kapitel in Gruppen, aktuelle Gruppe offen"><details class="navigation-group"><summary class="navigation-group-title">Marke</summary><ul class="navigation-list"><li><a href="/marke/logo">Logo</a></li><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li></ul></details><details class="navigation-group" open><summary class="navigation-group-title" aria-current="true">Komponenten</summary><ul class="navigation-list"><li><a href="/komponenten/">Alle Komponenten</a></li><li><a href="/komponenten/link">Link</a></li><li><a href="/komponenten/navigation" aria-current="page">Navigation</a></li></ul></details><details class="navigation-group"><summary class="navigation-group-title">Digital</summary><ul class="navigation-list"><li><a href="/digital/bausteine">Bausteine</a></li><li><a href="/digital/tokens">Design-Tokens</a></li></ul></details></nav></div><div class="demo-column"><nav class="navigation" aria-label="Beispiel: Kapitel in Gruppen, aktuelle Gruppe geschlossen"><details class="navigation-group"><summary class="navigation-group-title">Marke</summary><ul class="navigation-list"><li><a href="/marke/logo">Logo</a></li><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li></ul></details><details class="navigation-group"><summary class="navigation-group-title" aria-current="true">Komponenten</summary><ul class="navigation-list"><li><a href="/komponenten/">Alle Komponenten</a></li><li><a href="/komponenten/link">Link</a></li><li><a href="/komponenten/navigation" aria-current="page">Navigation</a></li></ul></details><details class="navigation-group"><summary class="navigation-group-title">Digital</summary><ul class="navigation-list"><li><a href="/digital/bausteine">Bausteine</a></li><li><a href="/digital/tokens">Design-Tokens</a></li></ul></details></nav></div></div></div><figcaption class="example-caption">Zweimal dieselbe Navigation. Ist die Gruppe mit der aktuellen Seite geschlossen, trägt ihr Titel den Balken.</figcaption></figure>

- Ein Titel öffnet entweder seine Gruppe, oder er ist ein Link, nie beides. Denn Menschen tippen mal auf die Wörter, mal auf den Winkel und erwarten beide Male dasselbe. In einer Untersuchung trafen 29&#8239;% der Fingertipps die Wörter, obwohl daneben ein Winkel stand.
- Gibt es zu einer Gruppe eine eigene Seite, ist diese der erste Eintrag der Gruppe. Dort trägt sie einen eigenen Namen, im Beispiel „Alle Komponenten“. Stünde in jeder Gruppe „Übersicht“, hätten Links zu verschiedenen Seiten denselben Namen.
- Eine Seite, die zu keiner der Gruppen gehört, steht als einzelner Link in derselben Spalte, zum Beispiel die Startseite.
- Die Gruppe mit der aktuellen Seite ist offen, wenn die Seite lädt. Schließt man diese Gruppe, trägt ihr Titel den Balken.
- Mehrere Gruppen dürfen gleichzeitig offen sein. Anders als in einem Accordion schließt sich keine, wenn man eine andere öffnet. So bleibt die Gruppe mit der aktuellen Seite offen.
- Der Winkel steht direkt hinter dem letzten Wort, nie am Ende der Zeile.
- Der Titel einer Gruppe steht in Semibold, wie jeder Titel, der etwas aufklappt. So unterscheidet er sich von den Einträgen darunter.
- Gruppen stehen nur in einer Spalte, nie in einer Zeile. In einer Zeile müssten sie sich über die Seite legen, und das wäre ein Ausklappmenü.

### Auf dieser Seite

Auf langen Seiten führt eine Spalte mit dem Namen „Auf dieser Seite“ zu den Abschnitten. Sie steht in kleiner Schrift und markiert den Abschnitt, den man gerade liest.

<figure class="example"><div class="example-stage"><nav class="navigation navigation-secondary" aria-labelledby="beispiel-auf-dieser-seite"><p class="navigation-title" id="beispiel-auf-dieser-seite"><span class="visually-hidden">Beispiel: </span>Auf dieser Seite</p><ul class="navigation-list"><li><a href="#anatomie">Anatomie</a></li><li><a href="#varianten" aria-current="location">Varianten</a><ul class="navigation-list"><li><a href="#zeile-im-kopf">Zeile im Kopf</a></li><li><a href="#spalte-neben-dem-inhalt">Spalte neben dem Inhalt</a></li></ul></li><li><a href="#verhalten">Verhalten</a></li></ul></nav></div><figcaption class="example-caption">Links zu Abschnitten dieser Seite, zwei davon eine Ebene tiefer. Markiert ist „Varianten“.</figcaption></figure>

### Zeile im Fuß {#zeile-im-fuss}

Im Fuß stehen die Links zu den Seiten, die jede Website braucht, nebeneinander und in kleiner Schrift. Hier sind die Links unterstrichen, weil im Fuß oft auch gewöhnlicher Text steht. Nur der Link zur aktuellen Seite trägt stattdessen den Balken, auch hier unter den Wörtern, und steht in Semibold. In einem schmalen Fenster stehen die Links untereinander, und der Balken steht vor den Wörtern.

Nur in einem [Footer](/komponenten/footer) laufen die Reihen auch dort in der nächsten Zeile weiter. Untereinander würden diese kleinen Links ein halbes Smartphone füllen.

Was außerdem in den Fuß gehört, etwa der Kontakt, steht auf der Seite [Footer](/komponenten/footer).

<figure class="example"><div class="example-stage"><div class="band band-emphasis band-without-ring"><div class="page-content example-footer"><nav class="navigation navigation-row navigation-secondary" aria-label="Beispiel: Rechtliches"><ul class="navigation-list"><li><a href="https://digitale-barrierefreiheit.org/legal-notice" aria-current="page">Impressum</a></li><li><a href="https://digitale-barrierefreiheit.org/privacy-policy">Datenschutz</a></li><li><a href="https://digitale-barrierefreiheit.org/accessibility-statement">Erklärung zur Barrierefreiheit</a></li></ul></nav></div></div></div><figcaption class="example-caption">Drei Links in kleiner Schrift auf dem betonten Band. Der Balken markiert die aktuelle Seite.<span class="example-in-contrast-theme"> Im Kontrastmodus entfällt die Fläche.</span><span class="example-on-paper"> Auf Papier ist das Band weiß.</span></figcaption></figure>

### Sprunglink

Der Sprunglink ist der erste Link jeder Seite. Er führt an Kopf und Navigation vorbei zum Inhalt. Wer mit der Tastatur arbeitet, muss dann nicht auf jeder Seite alle Einträge durchgehen (Erfolgskriterium 2.4.1). Der Link erscheint erst, wenn man ihn mit der Tabulatortaste erreicht.

<figure class="example"><div class="example-stage" inert><a class="skip-link demo-focus" href="#inhalt">Zum Inhalt springen</a></div><figcaption class="example-caption">Der Sprunglink mit dem Fokus. Auf einer echten Seite steht er dann oben in der Ecke des Fensters.</figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Eintrag in einer Spalte | mindestens 44&#8239;px hoch, so breit wie die Spalte, ohne Abstand zum nächsten |
| Eintrag in einer Zeile | 48&#8239;px hoch, wie ein Aufruf daneben. 8&#8239;px Abstand zum nächsten Eintrag, 16&#8239;px zur nächsten Zeile, mit einem Aufruf 24&#8239;px |
| Schrift | 18&#8239;px, kleine Schrift 16&#8239;px |
| Balken | 4&#8239;px stark. In einer Zeile wächst er mit der Schrift, wie die Unterstreichung eines Links. Dort liegt er 14&#8239;px unter der Linie, auf der die Buchstaben stehen. Auf beiden Seiten ragt er 12&#8239;px über die Wörter hinaus, in Fenstern unter 20&#8239;rem Breite 4&#8239;px. |
| Platz im Rand vor einer Spalte | mindestens 20&#8239;px, in Fenstern unter 20&#8239;rem Breite so viel wie am Rand der Seite. Der Balken ragt 12&#8239;px weit hinein, der Fokusrahmen 18&#8239;px. |
| Zwischentitel | 32&#8239;px Abstand zur Liste darüber, 8&#8239;px zur eigenen Liste. Der Zwischentitel steht in Großbuchstaben, nur in Fenstern unter 20&#8239;rem Breite nicht. Hat die Navigation auch Gruppen, trennt ihn dort eine feine Linie von der Liste darüber. |
| Titel einer Gruppe | so hoch und so breit wie ein Eintrag. Nach einer offenen Gruppe bleiben 8&#8239;px frei. |
| „Menü“ | 48&#8239;px hoch, mit geraden Ecken und einem Rahmen von 2&#8239;px |
| Breite, ab der die Einträge eines Menüs und die Links im Fuß nebeneinanderstehen | 40&#8239;rem, also 640&#8239;px bei normaler Schrift, im [Kopf einer Website](/komponenten/header#schmales-fenster) 64&#8239;rem |

Alles wächst mit der Schrift, auch die Breite von 40&#8239;rem. Wer die Schrift vergrößert, sieht das „Menü“ deshalb auch in einem breiteren Fenster. Gleich stark bleiben nur die Rahmen und der Balken in einer Spalte. In Fenstern unter 20&#8239;rem Breite wächst auch der Platz im Rand nicht mit der Schrift. So haben lange Wörter mehr Platz. Ein langer Name bricht um.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Wörter in der Textfarbe, ohne Unterstreichung. Im Fuß unterstrichen und in der Farbe von Links, außer beim aktuellen Eintrag. |
| Zeiger darüber | Die Wörter bekommen die Farbe, die Links unter dem Zeiger haben, und eine Unterstreichung, auch beim aktuellen Eintrag. Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um die ganze Trefferfläche |
| Aktuell | Ein Balken und Wörter in Semibold, auch im Fuß. Der Balken ist blau, auf dem betonten Band gelb. Die Wörter haben die Farbe der Überschriften. |
| Besucht | Sieht aus wie jeder andere Eintrag. |
| „Menü“ unter dem Zeiger | Der Rahmen bekommt die Textfarbe und wird nach innen doppelt so breit, wie bei einem [Dropdown unter dem Zeiger](/komponenten/dropdown#zustande). |
| Gruppe unter dem Zeiger | Eine Fläche mit einem Hauch der Linkfarbe, wie bei einer [Disclosure unter dem Zeiger](/komponenten/disclosure#zustande) |
| Geschlossene Gruppe mit der aktuellen Seite | Ihr Titel trägt den Balken und hat die Farbe der Überschriften. |
| Nicht verfügbar, schreibgeschützt | Gibt es nicht. Eine Seite, die es noch nicht gibt, steht auch nicht in der Navigation. Und ein Link ändert nichts, er führt nur zu seinem Ziel. Auch eine Gruppe lässt sich immer öffnen. |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><nav class="navigation" aria-label="Bild: Zustände der Einträge"><ul class="navigation-list"><li><a href="/marke/logo">Logo</a></li><li><a class="demo-pointer" href="/marke/farben">Farben</a></li><li><a class="demo-focus" href="/marke/typografie">Typografie</a></li><li><a href="/marke/symbole" aria-current="page">Symbole</a></li></ul></nav></div><figcaption class="example-caption">Von oben nach unten: ein Eintrag, einer unter dem Mauszeiger, einer mit dem Fokus und die aktuelle Seite.</figcaption></figure>

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Normal</p><nav class="navigation" aria-label="Bild: Menü"><details class="navigation-menu"><summary class="navigation-menu-title">Menü</summary></details></nav><nav class="navigation" aria-label="Bild: Gruppe"><details class="navigation-group"><summary class="navigation-group-title">Marke</summary></details></nav></div><div class="demo-column stack"><p class="example-side-title">Zeiger darüber</p><nav class="navigation" aria-label="Bild: Menü unter dem Mauszeiger"><details class="navigation-menu"><summary class="navigation-menu-title demo-pointer">Menü</summary></details></nav><nav class="navigation" aria-label="Bild: Gruppe unter dem Mauszeiger"><details class="navigation-group"><summary class="navigation-group-title demo-pointer">Marke</summary></details></nav></div><div class="demo-column stack"><p class="example-side-title">Fokus</p><nav class="navigation" aria-label="Bild: Menü mit dem Fokus"><details class="navigation-menu"><summary class="navigation-menu-title demo-focus">Menü</summary></details></nav><nav class="navigation" aria-label="Bild: Gruppe mit dem Fokus"><details class="navigation-group"><summary class="navigation-group-title demo-focus">Marke</summary></details></nav></div></div></div><figcaption class="example-caption">„Menü“ und der Titel einer Gruppe in drei Zuständen.<span class="example-in-contrast-theme"> Im Kontrastmodus bekommt auch die Gruppe unter dem Zeiger einen Rahmen.</span></figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind die Einträge hellgrau und der aktuelle fast weiß, mit einem hellblauen Balken.

In den Kontrastmodi von Windows haben die Einträge die Systemfarbe für Links. Nur der aktuelle trägt einen Balken, in der Textfarbe des Systems. Auch „Menü“ und die Titel der Gruppen haben die Farbe für Links, denn ein Klick darauf bewirkt etwas. Unter dem Zeiger bekommt der Titel einer Gruppe einen Rahmen von 2&#8239;px in der Hervorhebungsfarbe. Der Rahmen von „Menü“ nimmt diese Farbe an und wird doppelt so breit.

Auf Papier fehlen Navigationen und Sprunglink. Nur die Beispiele dieser Seite werden gedruckt.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Eintrag. Die Taste überspringt, was in einem geschlossenen Menü oder einer geschlossenen Gruppe steht. Safari auf dem Mac braucht für die Einträge eine [Einstellung für die Tabulatortaste](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac). |
| Eingabetaste | Auf einem Eintrag folgt sie dem Link. Auf „Menü“ oder dem Titel einer Gruppe öffnet oder schließt sie das Menü oder die Gruppe. Hält jemand die Eingabetaste dort gedrückt, zählt nur der erste Druck (siehe [Gedrückte Eingabetaste](/komponenten/disclosure#gedruckte-eingabetaste)). |
| Leertaste | Auf „Menü“ oder dem Titel einer Gruppe öffnet oder schließt sie das Menü oder die Gruppe. |

- Die Einträge haben auf jeder Seite dieselben Namen und dieselbe Reihenfolge, und die Navigation steht immer an derselben Stelle (Erfolgskriterium 3.2.3).
- Ein offenes Menü bleibt offen, bis man es mit „Menü“ schließt oder eine andere Seite öffnet. Ein Klick daneben und die Escape-Taste ändern nichts, denn das Menü verdeckt nichts.
- Nach dem Öffnen bleibt der Fokus auf „Menü“. Die Tabulatortaste führt dann zum ersten Eintrag.
- Manche Websites tauschen beim Klick auf einen Link nur den Inhalt aus, statt die ganze Seite neu zu laden. Auch dort ist das Menü nach dem Klick wieder geschlossen. Der Fokus steht auf der Überschrift der neuen Seite. So lesen Screenreader die Überschrift vor, und die Tabulatortaste geht von dort weiter. Auch der Titel im Tab des Browsers wechselt (Erfolgskriterium 2.4.2).
- Auf einer solchen Website ist nur die Gruppe mit der neuen Seite offen, wenn man das Menü wieder öffnet. Sonst würde das Menü mit jeder Seite länger. In einer Spalte neben dem Text bleiben offene Gruppen dagegen offen. Sonst würde der Link wegrutschen, den man gerade angeklickt hat.
- Ein Doppelklick auf einen Link in der Spalte neben dem Text zählt auf einer solchen Website nur einmal. Sonst träfe der zweite Klick einen anderen Link, denn die neue Seite beginnt oben, und dort steht die Spalte tiefer, nämlich unter dem Kopf.
- „Zurück“ führt auf einer solchen Website an die Stelle, an der man war. War das Menü offen, ist es wieder offen, und der Fokus steht auf dem Link, dem man gefolgt ist. Auch die Gruppen sind offen oder geschlossen wie vorher.
- Führt ein Eintrag zu einem Abschnitt derselben Seite, bleibt das Menü offen. Sonst würde der Abschnitt beim Schließen nach oben rutschen.
- Öffnet oder schließt man „Menü“ oder eine Gruppe, bleibt der Titel an seinem Platz, auch ganz am Ende der Spalte oder der Seite. Sonst träfe ein zweiter Klick auf dieselbe Stelle etwas anderes, zum Beispiel einen Link.
- Wartet in einem Bereich etwas, zum Beispiel eine ungelesene Nachricht, steht hinter seinem Namen eine Zahl (siehe [Zahl in einem Badge](/komponenten/badge#zahl)).
- „Auf dieser Seite“ markiert den Abschnitt, dessen Überschrift zuletzt im oberen Drittel des Fensters angekommen ist. Am Ende der Seite ist immer der letzte Abschnitt markiert.
- Der Kopf scrollt mit der Seite weg. Bliebe er stehen, würde er auf einem stark vergrößerten Bildschirm viel verdecken, auch Links mit dem Fokus. Eine Spalte neben dem Text darf stehen bleiben. Ist sie höher als das Fenster, muss sie selbst scrollen. Sonst sieht man ihre letzten Einträge nicht, auch nicht den mit dem Fokus.
- Eine Linie am oberen oder unteren Rand dieser Spalte zeigt, dass dort noch Einträge folgen. Der aktuelle Eintrag ist zu sehen, wenn die Seite lädt, möglichst mit seiner ganzen Gruppe. Auch der Eintrag mit dem Fokus ist immer ganz zu sehen.
- Wird der Platz knapp, etwa weil jemand die Seite vergrößert oder ein Tablet dreht, verschwinden die Einträge wieder unter „Menü“. Der Text unter der Navigation verrutscht dabei nicht. Steht der Fokus gerade in der Navigation, bleibt sie offen. Sonst ginge er verloren.

Die Spalte steht neben dem Inhalt, sobald das Fenster 64&#8239;rem breit ist, bei normaler Schrift also 1.024&#8239;px. In einem schmaleren Fenster klappt man ihre Einträge auf, wie in diesem Handbuch. Mit einer solchen Spalte beginnt jede Seite einer App im Browser (siehe [App Frame](/komponenten/app-frame)).

## Barrierefreiheit

### Name, Rolle und Zustand

- Jede Navigation ist ein `<nav>` mit einem eigenen Namen. Er steht in `aria-label`, oder `aria-labelledby` verweist auf den sichtbaren Titel. Mit einem Screenreader kann man direkt zu jeder Navigation springen und hört dabei ihren Namen.
- Der Name kommt ohne das Wort „Navigation“ aus: „Bereiche“, „Kapitel“, „Rechtliches“. Screenreader sagen „Navigation“ selbst dazu.
- Die Einträge sind eine Liste (`<ul>`). So sagen Screenreader, wie viele es sind. Ein `role="list"` braucht sie hier nicht: In einem `<nav>` meldet Safari sie auch ohne Punkte als Liste.
- Der aktuelle Eintrag bekommt `aria-current`: `page` für die Seite selbst, `true` für den Bereich, in dem sie liegt, und `location` für den Abschnitt, den man liest. NVDA sagt dann „Aktuelle Seite“, „Aktuell“ oder „Aktueller Speicherort“.
- In jeder Navigation ist höchstens ein Eintrag markiert, nämlich der genaueste.
- Auch der Titel der Gruppe mit der aktuellen Seite bekommt `aria-current="true"`. So erfahren Screenreader auch bei einer geschlossenen Gruppe, dass die aktuelle Seite darin liegt.
- Auch der aktuelle Eintrag ist ein Link. So findet man ihn mit der Tabulatortaste und in der Liste der Links, die Screenreader anbieten.
- „Menü“ und die Titel der Gruppen sind im HTML ein `<summary>`. Screenreader erfahren, ob das Menü oder die Gruppe offen ist (siehe [Rolle und Zustand einer Disclosure](/komponenten/disclosure#name-rolle-und-zustand)).
- `role="menu"` gehört nicht in eine Navigation. Screenreader erwarten damit ein Menü wie in einem Programm, mit anderen Tasten.

### Zielgröße

Jeder Eintrag ist eine Trefferfläche von mindestens 44&#8239;×&#8239;44&#8239;px (Erfolgskriterium 2.5.5), auch in kleiner Schrift.

In einer Spalte stoßen die Einträge aneinander, ohne die 8&#8239;px Abstand aus [Prinzip&nbsp;5](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand). Das ist vertretbar, denn jeder Eintrag ist so breit wie die Spalte und lässt sich leicht treffen. Wer trotzdem den falschen erwischt, kommt mit dem Button „Zurück“ des Browsers wieder her.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Eintrag `anthracite` auf Weiß `neutral-0` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Eintrag `gray-light` auf `neutral-950` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktueller Eintrag `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Aktueller Eintrag `neutral-50` auf `neutral-950` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Balken `blue` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken auf dem ruhigen Band: `blue` auf `blue-75` | hell | 4,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken auf dem ruhigen Band: `blue-300` auf `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken auf dem betonten Band: `yellow` auf `blue-800` | hell | 8,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken auf dem betonten Band: `yellow` auf `blue-900` | dunkel | 11,5&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen von „Menü“ `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen von „Menü“ `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Zwischentitel `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zwischentitel `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link im Fuß `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link im Fuß `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.1 Blöcke umgehen, 2.4.2 Seite mit Titel versehen, 2.4.3 Fokus-Reihenfolge, 2.4.5 Verschiedene Methoden, 2.4.7 Fokus sichtbar, 2.4.8 Position, 2.4.9 Linkzweck (reiner Link), 2.4.12 Fokus nicht verdeckt (erweitert), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.3 Konsistente Navigation, 3.2.4 Konsistente Erkennung, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Ein Eintrag heißt wie die Seite, zu der er führt, oder trägt eine Kurzform ihres Titels. So merkt man, dass man richtig ist. Nur die eigene Seite einer Gruppe heißt dort anders, etwa „Alle Komponenten“.
- Ein Eintrag hat ein bis drei Wörter: „Farben“, nicht „Alles über unsere Farben“.
- Zuerst kommt, was die meisten suchen.
- Auf Websites stehen vor den Einträgen keine Symbole. Die Wörter genügen, und Symbole brauchen Platz. In der [Spalte einer App im Browser](/komponenten/app-frame#inhaltliche-richtlinien) steht vor jedem Bereich eines, denn dort kann man die Namen ausblenden.
- Führt ein Eintrag zu einer anderen Website oder in einen geschützten Bereich, trägt er das Symbol dafür, wie [jeder andere Link](/komponenten/link#varianten).
- Zu jeder Seite führt neben der Navigation ein zweiter Weg, etwa eine Suche oder eine Seitenübersicht (Erfolgskriterium 2.4.5).

## So und nicht so

| So | Nicht so |
| --- | --- |
| Ein Klick auf einen Bereich führt zu dessen Seite. Dort stehen die Unterseiten als Liste. | Unter dem Mauszeiger klappt ein Untermenü auf. |
| Das Wort „Menü“ | Drei Striche ohne Wort |
| Vier Bereiche, die immer zu sehen sind | Vier Bereiche, versteckt unter „Menü“ |
| Der aktuelle Eintrag mit Balken und in Semibold | Der aktuelle Eintrag nur in einer anderen Farbe |
| Das offene Menü schiebt die Seite nach unten. | Das offene Menü liegt über der Seite und verdeckt sie. |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.navigation` | Auf `<nav>`: die Einträge stehen untereinander. Balken und Fokusrahmen ragen in den Rand. Dort bleibt mindestens so viel frei wie am Rand der Seite auf dem Smartphone (siehe [Seitenbreite](/digital/bausteine#seitenbreite-page-content)). |
| `.navigation-row` | Zusammen mit `.navigation`: die Einträge stehen nebeneinander. |
| `.navigation-secondary` | Zusammen mit `.navigation`: kleine Schrift. Zusammen mit `.navigation-row` sind die Links unterstrichen, bis auf den aktuellen, und stehen in einem schmalen Fenster untereinander, außer in einem `.footer`. |
| `.navigation-list` | Auf `<ul>`: die Einträge. Eine Liste in einer Liste ist eingerückt. |
| `.navigation-title` | Auf einem Absatz über einer Liste: der Zwischentitel. Die Liste verweist mit `aria-labelledby` auf ihn. |
| `.navigation-menu`, `.navigation-menu-title` | Auf `<details>` und `<summary>`: das Menü und sein Titel. In einer Zeile ist es ab 40&#8239;rem immer offen und hat keinen Titel, in einem `.header` ab 64&#8239;rem. |
| `data-has-room` | Auf dem `<details>` des Menüs, zusammen mit `open`: Ein Skript hat es geöffnet, weil der Platz für alle Einträge reicht. Reicht er nicht mehr, verbirgt das CSS die Einträge sofort. |
| `.navigation-group`, `.navigation-group-title` | Auf `<details>` und `<summary>`: eine Gruppe zum Aufklappen und ihr Titel. Stehen neben den Gruppen auch einzelne Links, kommt alles in eine gemeinsame `.navigation-list`, jede Gruppe in ein eigenes `<li>`. |
| `aria-current` | Auf dem Link: `page`, `true` oder `location`. Es zeichnet auch den Balken. Auf dem Titel einer Gruppe: `true`, wenn die aktuelle Seite darin liegt |
| `.skip-link` | Auf dem ersten Link der Seite: der Sprunglink |

```html
<a class="skip-link" href="#inhalt">Zum Inhalt springen</a>

<header>
  <nav class="navigation navigation-row"
    aria-label="Bereiche">
    <details class="navigation-menu">
      <summary class="navigation-menu-title">Menü</summary>
      <ul class="navigation-list">
        <li><a href="/marke/logo">Logo</a></li>
        <li><a href="/marke/farben">Farben</a></li>
        <li><a href="/marke/typografie">Typografie</a></li>
        <li><a href="/marke/symbole">Symbole</a></li>
        <li>
          <a href="/komponenten/"
            aria-current="true">Komponenten</a>
        </li>
      </ul>
    </details>
  </nav>
</header>

<main id="inhalt" tabindex="-1">…</main>
```

Bis zu vier Bereiche brauchen kein Menü. Dann steht die Liste direkt im `<nav>`:

```html
<nav class="navigation navigation-row"
  aria-label="Bereiche">
  <ul class="navigation-list">
    <li><a href="/marke/farben">Farben</a></li>
    <li>
      <a href="/komponenten/"
        aria-current="true">Komponenten</a>
    </li>
    <li>
      <a class="call-to-action"
        href="/marke/logo#die-dateien">Zu den
        Logo-Dateien</a>
    </li>
  </ul>
</nav>
```

Eine Spalte mit Gruppen:

```html
<nav class="navigation" aria-label="Kapitel">
  <details class="navigation-group">
    <summary class="navigation-group-title">Marke</summary>
    <ul class="navigation-list">
      <li><a href="/marke/logo">Logo</a></li>
      <li><a href="/marke/farben">Farben</a></li>
    </ul>
  </details>
  <details class="navigation-group" open>
    <summary class="navigation-group-title"
      aria-current="true">Komponenten</summary>
    <ul class="navigation-list">
      <li><a href="/komponenten/">Alle Komponenten</a></li>
      <li>
        <a href="/komponenten/navigation"
          aria-current="page">Navigation</a>
      </li>
    </ul>
  </details>
</nav>
```

Stehen neben den Gruppen auch einzelne Links, kommt im `<nav>` alles in eine gemeinsame Liste. Screenreader zählen dann Links und Gruppen zusammen. Im HTML sieht das so aus:

```html
<nav class="navigation" aria-label="Kapitel">
  <ul class="navigation-list">
    <li><a href="/">Startseite</a></li>
    <li>
      <details class="navigation-group">
        <summary class="navigation-group-title">Marke</summary>
        <ul class="navigation-list">
          <li><a href="/marke/logo">Logo</a></li>
          <li><a href="/marke/farben">Farben</a></li>
        </ul>
      </details>
    </li>
  </ul>
</nav>
```

- Ein `<nav>` mit `.navigation-row` misst seine eigene Breite. Steht es in einer Flex-Zeile, etwa neben dem Logo, gibst du ihm dort den Rest der Zeile (siehe [Navigation neben dem Logo](#navigation-neben-dem-logo)).
- Ein Menü in einer Spalte lässt sich in jeder Breite auf- und zuklappen. Soll es neben dem Text immer offen sein, nimmst du in deinem CSS `@apply navigation-menu-open`.
- Soll eine Spalte neben dem Text stehen bleiben, nimmst du in deinem CSS `@apply navigation-beside` (siehe [Spalte, die stehen bleibt](#spalte-die-stehen-bleibt)).
- In einer breiten Zeile zeigt allein das CSS die Einträge, obwohl das `<details>` im HTML geschlossen ist. So springt nichts, wenn die Skripte der Seite ankommen. Ältere Browser zeigen auch dort das „Menü“: Chrome und Edge vor Version&nbsp;131, Firefox vor Version&nbsp;143 und Safari vor Version&nbsp;18.4.
- Vor `</summary>` steht kein Leerzeichen und kein Zeilenumbruch. Sonst kann das Symbol allein in die nächste Zeile rutschen.

### Navigation neben dem Logo

Neben dem Logo nimmt die Navigation den Rest der Zeile. Reicht der nicht, rutscht sie unter das Logo:

```css
@layer components {
  header {
    @apply flex flex-wrap items-start gap-x-6 gap-y-2;

    & > .navigation {
      @apply grow basis-48;
    }
  }
}
```

`basis-48` sind 12&#8239;rem. Steht am Ende der Zeile ein Aufruf, nimmst du `basis-80`, also 20&#8239;rem. Seine Wörter brauchen mehr Platz.

### Spalte, die stehen bleibt

Eine Spalte, die beim Scrollen neben dem Text stehen bleibt, bekommt in deinem CSS `@apply navigation-beside`. Im Beispiel steht sie im HTML direkt vor dem `<main>`:

```css
@layer components {
  .navigation:has(+ main) {
    @apply lg:navigation-beside;
  }
}
```

`lg` ist die Fensterbreite, ab der dein Layout die Spalte neben den Text stellt, hier 64&#8239;rem. Ab dieser Breite gilt:

- Die Spalte ist höchstens so hoch wie das Fenster und scrollt selbst.
- Ein Menü in der Spalte ist immer offen, und sein Titel fehlt.
- Neben den Einträgen ist Platz für den Balken und den Fokusrahmen. Eine Spalte, die selbst scrollt, schneidet sonst beide ab.
- Eine Linie am oberen oder unteren Rand zeigt, dass dort noch Einträge folgen.

Passen nicht immer alle Einträge ins Fenster, etwa auf einem kleinen Bildschirm, brauchst du außerdem ein Skript. Es hat vier Aufgaben, bei einer Spalte mit Gruppen fünf:

- Es schafft am Ende der Spalte mehr Platz. Oben auf der Seite beginnt die Spalte erst unter dem Kopf. Deshalb reicht sie unten über das Fenster hinaus, und ihre letzten Einträge lassen sich nicht ins Fenster scrollen. Das Skript misst, um wie viel die Spalte am Anfang der Seite tiefer steht als später beim Scrollen. Diesen Wert schreibt es in `--dbf-list-room`.
- Es scrollt die Spalte, wenn die Seite lädt, bis möglichst die ganze Gruppe mit dem aktuellen Eintrag zu sehen ist. Gehört der Eintrag zu keiner Gruppe, gilt das für seine ganze Liste. Dafür probiert es drei Stellen nacheinander: den Anfang der Spalte, den Zwischentitel der Liste und den Titel der Gruppe. Es nimmt die erste, bei der die ganze Gruppe ins Fenster passt. Ist die Gruppe dafür zu hoch, scrollt es weiter bis zum aktuellen Eintrag. Liegt der Mauszeiger auf der Spalte, scrollt das Skript sie nicht, solange der aktuelle Eintrag zu sehen ist. Die Seite selbst bewegt sich dabei nicht.
- Es sorgt dafür, dass der Eintrag mit dem Fokus ganz zu sehen ist. Firefox schneidet einen solchen Eintrag am Rand der Spalte sonst manchmal ab. Erreicht jemand mit der Tastatur einen Eintrag (`:focus-visible`), ruft das Skript für diesen Eintrag `scrollIntoView({ block: 'nearest' })` auf. Bei einem Klick auf einen Link scrollt das Skript die Spalte nicht. Sonst rutscht der Eintrag unter dem Mauszeiger weg, und der Klick geht verloren.
- Es gibt der Spalte `tabindex="-1"`, solange sie neben dem Text steht. Sonst hält die Tabulatortaste in Firefox auch an der Spalte selbst, weil die Spalte scrollt.
- Es hält den angeklickten Titel einer Gruppe an seinem Platz.

Zwei Dinge würden diesen Titel sonst bewegen:

- Schließt jemand eine Gruppe am Ende der Spalte, wird der Inhalt der Spalte kürzer. Dann scrollt der Browser die Spalte ein Stück zurück, und alles rutscht nach unten. Deshalb merkt sich das Skript beim Klick, wie weit die Spalte gescrollt ist. Reicht der Inhalt danach nicht mehr so weit, erhöht es `--dbf-list-room` um die fehlende Höhe und scrollt die Spalte wieder an dieselbe Stelle. Beim nächsten Klick auf einen Titel setzt es `--dbf-list-room` zuerst auf den Wert aus der ersten Aufgabe zurück.
- Am Ende der Seite schiebt der Fuß die Spalte nach oben, und zwar umso weiter, je höher sie ist. Öffnet oder schließt jemand dort eine Gruppe, würde der Titel wegrutschen. Deshalb lässt das Skript die Spalte nur so hoch werden, wie zwischen ihrer Oberkante und dem Fuß Platz ist. Wird sie niedriger, gleicht das Skript den Unterschied mit `margin-block-end` aus. Sobald jemand die Seite scrollt, nimmt es beides zurück.

Dass sich die Höhe einer Gruppe geändert hat, meldet ein `ResizeObserver` auf jeder `.navigation-group`. Er tut das, bevor der Browser zeichnet. So sieht niemand, dass sich etwas bewegt.

Manchmal steht um das `<nav>` noch ein Element, das so hoch ist wie der Text. Diesem Element gibst du `overflow-anchor: none`, solange die Spalte neben dem Text steht. Sonst kann ein Link zu einem Abschnitt an der falschen Stelle enden. In einem schmaleren Fenster lässt du die Angabe weg. Sonst klappt das Menü beim Öffnen nach oben aus dem Fenster hinaus, wenn der Kopf der Seite nicht mehr zu sehen ist.

### Skript für Websites ohne Vue

In einer breiten Zeile fehlt dem Menü das Attribut `open`, obwohl man die Einträge sieht. Die Engine von Safari, also der Teil, der die Seiten darstellt, meldet Screenreadern das Menü dann als geschlossen. Programme wie axe, die eine Seite auf Barrieren prüfen, halten die Einträge für versteckt.

Das folgende Skript setzt das Attribut und dazu `data-has-room`. Zu sehen ist davon nichts. In einer schmalen Zeile lässt es ein geöffnetes Menü offen. Wird die Zeile schmal, während der Fokus auf einem Eintrag steht, öffnet es das Menü und bringt den Eintrag ins Fenster.

```js
const titles = document.querySelectorAll(
  '.navigation-menu-title',
)
for (const title of titles) {
  let isHidden = false
  const tellMenu = () => {
    if (title.checkVisibility() !== isHidden) return
    isHidden = !isHidden
    const menu = title.parentElement
    const focused = document.activeElement
    const holdsFocus = menu.contains(focused)
    menu.open = isHidden || holdsFocus
    menu.toggleAttribute('data-has-room', isHidden)
    if (holdsFocus) {
      focused.scrollIntoView({ block: 'nearest' })
    }
  }
  tellMenu()
  new ResizeObserver(tellMenu).observe(title)
}
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfNavigation` und ihre Teile

```vue-html
<DbfSkipLink to="#inhalt" />

<header>
  <DbfNavigation label="Bereiche" row menu-title="Menü">
    <DbfNavigationList>
      <DbfNavigationLink to="/marke/logo">
        Logo
      </DbfNavigationLink>
      <DbfNavigationLink to="/marke/farben">
        Farben
      </DbfNavigationLink>
      …
    </DbfNavigationList>
  </DbfNavigation>
</header>

<DbfNavigation label="Kapitel">
  <DbfNavigationGroup title="Marke">
    <DbfNavigationLink to="/marke/logo">
      Logo
    </DbfNavigationLink>
  </DbfNavigationGroup>
  <DbfNavigationGroup title="Komponenten">
    <DbfNavigationLink to="/komponenten/">
      Alle Komponenten
    </DbfNavigationLink>
  </DbfNavigationGroup>
</DbfNavigation>
```

```ts
// DbfNavigation
const {
  label,
  row = false,
  secondary = false,
  menuTitle,
} = defineProps<{
  label: string
  row?: boolean
  secondary?: boolean
  menuTitle?: string
}>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfNavigationList
const { title } = defineProps<{ title?: string }>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfNavigationGroup
const { title } = defineProps<{ title: string }>()

const open = defineModel<boolean>('open')

defineSlots<{ default(): unknown }>()
```

```ts
// DbfNavigationLink
const {
  to,
  current,
  signInRequired = false,
} = defineProps<{
  to: string
  current?: 'page' | 'area' | 'section' | 'none'
  signInRequired?: boolean
}>()

defineSlots<{
  default(): unknown
  children?(): unknown
}>()
```

```ts
// DbfSkipLink
const { to } = defineProps<{ to: string }>()

defineSlots<{ default?(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop der Navigation | `string` | – | Pflicht. Der Name der Navigation für Screenreader, ohne das Wort „Navigation“ |
| `row` | Prop der Navigation | `boolean` | `false` | Mit `true` stehen die Einträge nebeneinander. |
| `secondary` | Prop der Navigation | `boolean` | `false` | Kleine Schrift, für die Spalte neben dem Text, für „Auf dieser Seite“ und für den Fuß |
| `menuTitle` | Prop der Navigation | `string` | – | Der Titel, unter dem die Einträge stehen, wenn wenig Platz ist, etwa „Menü“. Ohne ihn sind sie immer zu sehen. |
| `title` | Prop der Liste | `string` | – | Der Zwischentitel. Die Liste ist mit ihm verbunden. |
| `title` | Prop der Gruppe | `string` | – | Pflicht. Der Titel, der die Gruppe öffnet und schließt |
| `v-model:open` | Model der Gruppe | `boolean` | – | Ob die Gruppe offen ist. Ohne `v-model` öffnet sich die Gruppe mit der aktuellen Seite von selbst. Öffnet der Browser eine Gruppe, etwa bei einer Suche mit Strg+F, folgt das Model. |
| `to` | Prop des Links und des Sprunglinks | `string` | – | Pflicht. Das Ziel: ein Pfad, eine Adresse oder ein Abschnitt, etwa `#inhalt` |
| `current` | Prop des Links | `'page' \| 'area' \| 'section' \| 'none'` | – | Setzt `aria-current` auf `page`, `true` oder `location`; mit `none` fehlt es. Ohne Angabe erkennt die Komponente den aktuellen Eintrag selbst. |
| `signInRequired` | Prop des Links | `boolean` | `false` | Macht den Eintrag zum Link in einen geschützten Bereich, wie bei [`DbfLink`](/komponenten/link#schnittstelle-vue-und-nuxt). |
| `default` | Slot aller Teile | – | – | Die Listen, Gruppen oder Links. Beim Link und beim Sprunglink der Text. Ist er beim Sprunglink leer, steht dort „Zum Inhalt springen“. Als letzter Eintrag einer Liste darf auch ein `<li>` mit einem [`DbfCallToAction`](/komponenten/button#schnittstelle-vue-und-nuxt) stehen. Stehen in einer Liste Links und Gruppen, setzt du jede Gruppe in ein eigenes `<li>`. |
| `children` | Slot des Links | – | – | Links eine Ebene tiefer, in einer eigenen Liste |

`DbfNavigation` rendert ein `<nav>`, `DbfNavigationLink` ein `<li>` mit einem [`DbfLink`](/komponenten/link#schnittstelle-vue-und-nuxt). Der Server liefert die Navigation schon mit dem markierten Eintrag und der offenen Gruppe aus. So funktioniert sie, bevor die Skripte geladen sind. Öffnet oder schließt jemand bis dahin eine Gruppe, bleibt sie auch danach so.

Die Skripte sind Teil der Komponentenbibliothek. Sie tun Folgendes:

- Sie markieren den aktuellen Eintrag: den Link zur aktuellen Seite, sonst den Bereich, mit dem ihre Adresse beginnt, etwa `/komponenten/`. Passen mehrere, gilt der genaueste. Die Startseite ist dabei kein Bereich, denn mit `/` beginnt jede Adresse.
- Führen die Links zu Abschnitten der Seite, markieren die Skripte den Link zu dem Abschnitt, den man gerade liest.
- Sie setzen `aria-current="true"` auch auf den Titel der Gruppe mit der aktuellen Seite.
- Nach einem Seitenwechsel ohne Neuladen schließen sie das Menü und setzen den Fokus auf die `<h1>` der neuen Seite. Führt der Link zu einem Abschnitt der neuen Seite, steht der Fokus auf dessen Überschrift.
- Im Menü öffnen sie nach einem Seitenwechsel ohne Neuladen die Gruppe mit der neuen Seite und schließen alle anderen. In einer Spalte neben dem Text bleiben offene Gruppen offen. Dort zählt ein Doppelklick auf einen Link nur einmal.
- Nach „Zurück“ öffnen sie Menü und Gruppen wieder, soweit diese offen waren, und setzen den Fokus auf den Link, dem man gefolgt ist. Ist dieser Link nicht im Fenster, bekommt die erste Überschrift im Fenster den Fokus. Ist auch keine Überschrift zu sehen, bekommt ihn der erste andere Text. Die Seite scrollt dabei nicht. Eine Spalte, die selbst scrollt, steht wieder da, wo man sie verlassen hat.
- In einer Spalte, die neben dem Text stehen bleibt, sorgen sie dafür, dass der aktuelle Eintrag und der mit dem Fokus ganz zu sehen sind. Den angeklickten Titel einer Gruppe halten sie an seinem Platz. Wie beides geht, steht unter [Spalte, die stehen bleibt](#spalte-die-stehen-bleibt).
- Sie setzen `open` und `data-has-room`, solange eine breite Zeile die Einträge ohne „Menü“ zeigt. Wird die Zeile schmal, behalten sie den Fokus. Beides macht das Skript für [Websites ohne Vue](#skript-fur-websites-ohne-vue) ebenso.
- Hält jemand die Eingabetaste auf „Menü“ oder dem Titel einer Gruppe gedrückt, zählt nur der erste Druck.

Beim Entwickeln warnt die Komponente in drei Fällen:

- `label` fehlt.
- Eine Gruppe steht in einer Zeile.
- Eine Zeile in normaler Schrift hat mehr als vier Einträge, aber keinen `menuTitle`.

## Schnittstelle: Jetpack Compose

```kotlin
data class DbfDestination<T>(
    val value: T,
    val label: String,
    val icon: ImageVector,
    val count: Int = 0,
    val countLabel: String? = null,
)

@Composable
fun <T> DbfNavigation(
    current: T,
    onNavigate: (T) -> Unit,
    destinations: List<DbfDestination<T>>,
    modifier: Modifier = Modifier,
    quietCounts: Boolean = false,
    content: @Composable () -> Unit,
)
```

```kotlin
DbfNavigation(
    current = model.area,
    onNavigate = { model.area = it },
    destinations = listOf(
        DbfDestination(Area.Home, "Start", DbfIcons.Home),
        DbfDestination(Area.Events, "Termine", DbfIcons.Date),
        DbfDestination(Area.Contact, "Kontakt", DbfIcons.Mail),
    ),
) {
    AreaScreen(model.area)
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/navigation_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/navigation_light.png" alt="Unten eine Leiste mit Start, Termine und Kontakt, „Termine“ ist markiert" width="360" height="400"></picture></div><figcaption class="example-caption">Das Beispiel auf einem Smartphone. Die Leiste liegt am unteren Rand.</figcaption></figure>

<figure class="example"><div class="example-stage"><picture><source srcset="/android/navigation-tablet_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/navigation-tablet_light.png" alt="Links eine Leiste mit Start, Termine und Kontakt, „Termine“ ist markiert" width="1024" height="400"></picture></div><figcaption class="example-caption">Dasselbe Beispiel auf einem Tablet. Die Leiste liegt an der Seite.</figcaption></figure>

- In einer App führt die Navigation zu drei bis fünf gleich wichtigen Bereichen. So empfiehlt es Material&nbsp;3.
- Grundlage ist `NavigationSuiteScaffold`. In einem schmalen Fenster liegt die Leiste am unteren Rand (`NavigationSuiteType.NavigationBar`), in einem breiten an der Seite (`NavigationSuiteType.NavigationRail`). Breit ist ein Fenster ab 640&#8239;dp. Bei großer Schrift muss es breiter sein. In einem niedrigen Fenster, etwa auf einem Smartphone im Querformat, bleibt die Leiste unten, wie Material&nbsp;3 es empfiehlt.
- Jeder Bereich hat ein Symbol und ein Wort, und das Wort ist immer zu sehen. Bei großer Schrift ist jeder Bereich so breit wie sein längstes Wort. Passen dann nicht alle nebeneinander, stehen sie in zwei Reihen. So bleiben alle im Blick, auch für Menschen, die nicht wischen können. Die Symbole der Bereiche kommen aus [unserem Satz](/marke/symbole#in-apps), nicht vom System.
- Der aktuelle Bereich hat eine Fläche in `selected` hinter dem Symbol, das Symbol steht in `onSelected` und das Wort in Semibold.
- TalkBack erfährt von Material, welcher Bereich ausgewählt ist. Wie es das ansagt, ist auf einem Gerät noch zu prüfen.
- Die Seiten eines Bereichs zeigt die App als Liste mit Zeilen von mindestens 48&#8239;dp Höhe (`DbfTokens.Sizes.targetAndroid`), nicht als zweite Leiste. Wie eine ganze Seite mit Titel, Zeilen und dem Weg zurück aussieht, steht unter [App auf dem Smartphone](/layouts/app-auf-dem-smartphone).

Wartet in einem Bereich etwas, zeigt `count` an seinem Symbol, wie viel es ist (siehe [Zahl in einem Badge](/komponenten/badge#zahl)):

```kotlin
DbfDestination(
    value = Area.Messages,
    label = "Nachrichten",
    icon = DbfIcons.Mail,
    count = unread,
    countLabel = pluralStringResource(
        R.plurals.new_messages, unread, unread,
    ),
)
```

- Am Symbol steht bei `0` nichts und ab 100 „99+“.
- Der Punkt ist gelb, mit `quietCounts = true` dunkelblau und im dunklen Modus weiß.
- `countLabel` nennt TalkBack die genaue Zahl in Worten: „3 neue“. Die Worte gehören zum Namen des Eintrags, also „Nachrichten, 3 neue“. Was am Symbol steht, gibt Material nicht an TalkBack weiter.
- Ist `count` größer als `0` und `countLabel` fehlt, warnt die Komponente beim Entwickeln.
- Wie TalkBack den Eintrag vorliest, ist auf einem Gerät noch zu prüfen.

## Schnittstelle: SwiftUI

```swift
public struct DbfDestination<Value: Hashable> {
    public init(
        _ value: Value,
        _ label: LocalizedStringKey,
        icon: DbfIcon,
        count: Int = 0,
        countLabel: LocalizedStringKey? = nil
    )
}

public struct DbfNavigation<
    Value: Hashable, Content: View
>: View {
    public init(
        selection: Binding<Value>,
        destinations: [DbfDestination<Value>],
        areCountsQuiet: Bool = false,
        @ViewBuilder content:
            @escaping (Value) -> Content
    )
}
```

```swift
DbfNavigation(
    selection: $model.area,
    destinations: [
        .init(.home, "Start", icon: .home),
        .init(.events, "Termine", icon: .date),
        .init(.contact, "Kontakt", icon: .mail),
    ]
) { area in
    AreaView(area)
}
```

- Grundlage ist `TabView` mit einem `Tab` für jeden Bereich. Auf dem iPhone liegt die Tab-Leiste unten, auf dem iPad oben. Dort lässt sie sich in eine Seitenleiste verwandeln (`.tabViewStyle(.sidebarAdaptable)`).
- Drei bis fünf Bereiche, jeder mit einem Wort und einem Symbol aus unserem Satz. Passen nicht alle in die Leiste, versteckt iOS die übrigen unter „Mehr“. Apple rät, das zu vermeiden.
- Ist der Wert von `selection` keiner der Bereiche, erscheint der erste. Beim Entwickeln warnt die Komponente davor.
- Die Tab-Leiste bleibt immer sichtbar, auch auf tieferen Seiten eines Bereichs.
- Die Wörter in der Leiste wachsen nicht mit <span lang="en">Dynamic Type</span>. Bei sehr großer Schrift zeigt iOS einen Tab groß an, solange man ihn gedrückt hält. Auf einem Gerät ist das noch zu prüfen.
- Der aktuelle Bereich steht in der Farbe `link`, gesetzt mit `.tint()`. Das Material der Leiste bestimmt iOS.
- VoiceOver erfährt von `TabView`, welcher Tab ausgewählt ist. Wie es das ansagt, ist auf einem Gerät noch zu prüfen.
- Die Seiten eines Bereichs zeigt die App in einem `NavigationStack` als `List` (siehe [App auf dem Smartphone](/layouts/app-auf-dem-smartphone)).

Wartet in einem Bereich etwas, zeigt `count` an seinem Symbol, wie viel es ist (siehe [Zahl in einem Badge](/komponenten/badge#zahl)):

```swift
.init(
    .messages,
    "Nachrichten",
    icon: .mail,
    count: model.unread,
    countLabel: "\(model.unread) neue"
)
```

- Am Symbol steht bei `0` nichts und ab 100 „99+“.
- Der Punkt ist gelb, mit `areCountsQuiet: true` dunkelblau und im dunklen Modus weiß.
- `countLabel` nennt VoiceOver die genaue Zahl in Worten: „3 neue“. Die Komponente hängt sie mit `accessibilityLabel(_:isEnabled:)` an den Namen des Tabs, also „Nachrichten, 3 neue“.
- Ist `count` größer als `0` und `countLabel` fehlt, warnt die Komponente beim Entwickeln.
- Wie VoiceOver den Tab vorliest und ob iOS unsere Farben annimmt, ist auf einem Gerät noch zu prüfen.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-text` | Einträge |
| `--dbf-color-role-heading` | Aktueller Eintrag |
| `--dbf-color-role-ornament`, `--dbf-border-accent` | Farbe und Stärke des Balkens |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Einträge im Fuß, Einträge unter dem Zeiger, Symbole |
| `--dbf-link-underline`, `--dbf-link-underline-hover`, `--dbf-link-underline-offset` | Unterstreichung der Einträge im Fuß und unter dem Zeiger |
| `--dbf-tint-hover` | Anteil der Linkfarbe, 0,08, in der Fläche einer Gruppe unter dem Zeiger |
| `--dbf-color-role-text-muted` | Zwischentitel |
| `--dbf-color-role-border-control`, `--dbf-border-control` | Rahmen von „Menü“ |
| `--dbf-text-size-body`, `--dbf-text-size-small` | Schriftgrößen |
| `--dbf-target-web`; in Compose `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), in SwiftUI `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindesthöhe der Einträge |
| `--dbf-container-navigation-row` | Breite, ab der die Einträge eines Menüs und die Links im Fuß nebeneinanderstehen, 40&#8239;rem |
| `--dbf-icon-scale-default`, `icon-expand`, `icon-collapse` | Größe und Form der Symbole hinter „Menü“ und den Titeln der Gruppen |

## Verwandte Komponenten

- [Header](/komponenten/header){lang=en} – der ganze Kopf einer Website, mit Logo, Suche und dieser Navigation
- [Footer](/komponenten/footer){lang=en} – der ganze Fuß einer Website, mit Kontakt und Links
- [Breadcrumbs](/komponenten/breadcrumbs){lang=en} – zeigen, wo eine Seite in der Website liegt
- [Link](/komponenten/link) – ein einzelner Link im Text und die Linkliste
- [Disclosure](/komponenten/disclosure){lang=en} – klappt Text auf statt Links
- [Tabs](/komponenten/tabs) – wechseln zwischen Abschnitten an derselben Stelle
- [Pagination](/komponenten/pagination){lang=en} – führt Seite für Seite durch eine lange Liste
- [Tree](/komponenten/tree){lang=en} – für Links auf mehreren Ebenen, etwa Dateien in Ordnern
- [Badge](/komponenten/badge){lang=en} – zeigt hinter dem Namen eines Bereichs, wie viel dort wartet
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Pernice, Budiu (2016): [Hamburger Menus and Hidden Navigation Hurt UX Metrics](https://www.nngroup.com/articles/hamburger-menus/){lang=en}. <span lang="en">Nielsen Norman Group</span> – Untersuchung mit 179 Menschen auf sechs Websites: bis zu vier Bereiche sichtbar lassen.
- Farrell (2015): [Navigation: You Are Here](https://www.nngroup.com/articles/navigation-you-are-here/){lang=en}. <span lang="en">Nielsen Norman Group</span> – ein Zeichen, das Gestalter:innen aufdringlich finden, bemerken andere oft gar nicht.
- Laubheimer (2021): [Local Navigation Is a Valuable Orientation and Wayfinding Aid](https://www.nngroup.com/articles/local-navigation/){lang=en}. <span lang="en">Nielsen Norman Group</span> – sichtbar, aber leiser als die Navigation im Kopf. Jede weitere Ebene nimmt dem Inhalt Platz.
- Laubheimer, Budiu (2020): [Accordion Icons: Which Signifiers Work Best?](https://www.nngroup.com/articles/accordion-icons/){lang=en} <span lang="en">Nielsen Norman Group</span> – warum Wörter und Winkel dasselbe tun müssen.
- GOV.UK Design System (2026): [Help users to navigate a service](https://design-system.service.gov.uk/patterns/navigate-a-service/){lang=en} – das Menü schiebt die Seite nach unten; eine Navigation ist keine Liste aller Seiten.
- W3C (2026): [Example Disclosure Navigation Menu](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – warum eine Navigation kein `role="menu"` hat.
- W3C (2026): [Landmark Regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – Namen ohne das Wort „Navigation“.
- Roselli (2019): [Link + Disclosure Widget Navigation](https://adrianroselli.com/2019/06/link-disclosure-widget-navigation.html){lang=en} – die Gegenmeinung: ein Link und daneben ein Button zum Aufklappen.
- NV Access (2026): [Deutsche Übersetzung von NVDA](https://github.com/nvaccess/nvda/blob/master/source/locale/de/LC_MESSAGES/nvda.po) – mit den Wörtern „Aktuelle Seite“, „Aktuell“ und „Aktueller Speicherort“.
- WebKit (2026): [AccessibilityNodeObject.cpp](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/accessibility/AccessibilityNodeObject.cpp){lang=en} – wann Safari eine Liste ohne Punkte als Liste meldet.
- Mozilla (2026): [`::details-content`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content){lang=en} – ab welcher Version CSS einen geschlossenen Bereich zeigen kann.
- Google (2026): [Navigation bar](https://developer.android.com/develop/ui/compose/components/navigation-bar){lang=en} und [Build adaptive navigation](https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation){lang=en}.
- Apple (2026): [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars){lang=en}. <span lang="en">Human Interface Guidelines</span>, und [`TabView`](https://developer.apple.com/documentation/swiftui/tabview){lang=en} in SwiftUI. Dazu [`accessibilityShowsLargeContentViewer()`](https://developer.apple.com/documentation/swiftui/view/accessibilityshowslargecontentviewer()){lang=en} – Buttons in einer Tab-Leiste bleiben klein.
