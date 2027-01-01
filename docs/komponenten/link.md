---
title: Link
description: Ein Link führt zu einer anderen Seite, zu einer Stelle auf derselben Seite, zu einer Datei, zu einer anderen Website oder in einen geschützten Bereich. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# Link

<p class="lead">Ein Link führt zu einem Ziel: zu einer anderen Seite, zu einer Stelle auf derselben Seite, zu einer Datei, zu einer anderen Website oder in einen geschützten Bereich. Er ist unterstrichen und am Bildschirm farbig, wie Links fast überall im Netz.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><p>Welche Farben Schrift tragen dürfen, steht auf der Seite <a href="/marke/farben">Farben</a>. Was Websites von Behörden erfüllen müssen, regelt die <a class="link-external" href="https://www.gesetze-im-internet.de/bitv_2_0/">BITV 2.0<span class="visually-hidden"> (externer Link)</span></a>.</p></div><figcaption class="example-caption">Zwei Links im Text: einer zu einer Seite dieses Handbuchs, einer zu einer anderen Website.</figcaption></figure>

Links gestalten wir bewusst so, wie Menschen sie kennen. Wer einen Link sucht, soll ihn sofort erkennen, ohne erst unsere Gestaltung zu lernen.

## Wann verwenden

Nimm einen Link, wenn es woandershin geht: zu einer Seite, zu einem Abschnitt, zu einer Datei, zu einer E-Mail-Adresse oder zu einer Telefonnummer. Im HTML ist das immer ein `<a>` mit `href`.

Meist steht ein Link mitten im Satz. Stehen Links für sich, etwa mehrere Dateien zum Herunterladen, kommen sie in eine Linkliste: ein Link pro Eintrag.

### Datei: Link oder Button?

Ob eine Datei einen Link oder einen Button bekommt, hängt davon ab, ob sie schon bereitliegt.

| Situation | Nimm | Beispiele |
| --- | --- | --- |
| Die Datei liegt schon unter einer Adresse bereit | einen Link auf eine Datei (`.file-link`). Ist das Herunterladen der wichtigste nächste Schritt eines Abschnitts, einen [Aufruf zu einer Datei](/komponenten/button#zu-einer-datei). | Satzung, Mitgliedsantrag, Logodateien |
| Die Datei entsteht erst, wenn jemand sie anfordert | einen [Button](/komponenten/button) | eine Liste der Anmeldungen als CSV-Datei, eine Spendenquittung aus den Daten einer Spende |

Der Unterschied betrifft die Bedienung:

- Einen Link kann man in einem neuen Tab öffnen, seine Adresse kopieren, ihn als Lesezeichen speichern und weitergeben. Screenreader sagen „Link“ an. Die Eingabetaste öffnet die Datei, die Leertaste nicht.
- Ein Button löst eine Aktion aus. Screenreader sagen etwa „Schalter“ an, und Eingabetaste und Leertaste lösen ihn aus. Dauert das Erzeugen länger als etwa eine Sekunde, zeigt er den Zustand [Lädt](/komponenten/button#ladt). Ist die Datei fertig, meldet ein Statusbereich, dass der Browser sie herunterlädt. Oder die Seite zeigt einen Link auf die fertige Datei.
- Ein Link nennt Format und Größe. Ein Button nennt das Format in seiner Beschriftung, etwa „Anmeldungen als CSV herunterladen“. Die Größe steht erst fest, wenn die Datei fertig ist.

Nimm nie einen Button, der per Skript nur eine Adresse aufruft, und nie einen Link ohne `href`, den ein Skript zum Button macht.

## Wann nicht verwenden

- Wenn etwas passiert, nimmst du einen [Button](/komponenten/button): absenden, speichern, einen Dialog öffnen. Ein Link, der eine Aktion auslöst, überrascht alle, die mit Tastatur oder Screenreader arbeiten.
- Für den wichtigsten nächsten Schritt eines Abschnitts nimmst du einen [Aufruf](/komponenten/button#varianten). Er ist ein Link, der wie ein Button aussieht.
- Für die Bereiche einer Website nimmst du die [Navigation](/komponenten/navigation).

## Anatomie

<figure class="example"><div class="example-stage"><p>Lade das <a class="file-link" href="/brand/logo/logo-wordmark_light.svg">Logo mit Namen für helle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a> herunter.</p></div><figcaption class="example-caption">Ein Link auf eine Datei mit Linktext, Angaben zur Datei, Unterstreichung und Symbol.</figcaption></figure>

1. Linktext (<span lang="en">label</span>): sagt, wohin der Link führt. Er steht in der Linkfarbe.
2. Unterstreichung (<span lang="en">underline</span>): auf Websites 1&#8239;px stark und 0,2&#8239;em unter der Grundlinie der Schrift. Steht der Mauszeiger auf dem Link, wird sie 2&#8239;px stark. Beide Stärken wachsen mit der Textgröße. Sie bleibt auch im dunklen Modus und auf Papier. Nur im Fokus tritt bei Links im Text der Fokusrahmen an ihre Stelle.
3. Angaben zur Datei (<span lang="en">file details</span>), nur bei Dateien: Format und Größe in Klammern. Sie gehören zum Linktext.
4. Symbol (<span lang="en">icon</span>), nur bei Dateien, anderen Websites und geschützten Bereichen: „Herunterladen“ nach einem Link auf eine Datei, „Externer Link“ nach einem Link auf eine andere Website, „Geschützter Bereich“ nach einem Link in einen Bereich, für den man sich anmelden muss. Nur ein Link in einen geschützten Bereich auf einer anderen Website trägt zwei Symbole. Die Unterstreichung endet vor dem Symbol, und auf Papier fehlt es.
5. Versteckter Text (<span lang="en">hidden text</span>), nur bei anderen Websites und geschützten Bereichen: „(externer Link)“, „(Anmeldung nötig)“ oder für einen geschützten Bereich auf einer anderen Website „(externer Link, Anmeldung nötig)“. Screenreader lesen ihn vor, am Bildschirm sieht man ihn nicht.

## Varianten

| Variante | Klasse | Wofür |
| --- | --- | --- |
| Link im Text | – | Der Normalfall: ein Verweis mitten im Satz. Er braucht keine Klasse. |
| Link auf eine Datei | `.file-link` mit `.file-link-details` | Eine Datei zum Öffnen oder Herunterladen. Der Linktext sagt, was sie enthält, dann folgen Format und Größe. |
| Link auf eine andere Website | `.link-external` | Ein Ziel außerhalb unserer Websites, mit Symbol und verstecktem Text. |
| Link in einen geschützten Bereich | `.link-protected` | Ein Ziel, für das man sich anmelden muss, etwa der Mitgliederbereich. Mit Schloss und verstecktem Text. |
| Linkliste | `.link-list` | Links, die für sich stehen: ein Link pro Eintrag, jeder mindestens 44&#8239;×&#8239;44 CSS-Pixel groß. |

Den Aufruf (`.call-to-action`) beschreiben die [Varianten des Buttons](/komponenten/button#varianten).

### Link auf eine Datei

Der Link sagt zuerst, was die Datei enthält. Dann folgen Format und Größe in Klammern, in KB oder MB (1&#8239;KB sind 1.024 Byte, wie in Windows). Format, Größe und Symbol bleiben zusammen in einer Zeile. Nur in sehr schmalen Fenstern, etwa auf einem Smartphone mit doppelter Textgröße, dürfen sie umbrechen.

<figure class="example"><div class="example-stage"><ul class="link-list"><li><a class="file-link" href="/brand/logo/logo-wordmark_light.svg">Logo mit Namen für helle Flächen <span class="file-link-details">(SVG, 16&#8239;KB)</span></a></li><li><a class="file-link" href="/brand/logo/logo_light.svg">Bildmarke für helle Flächen <span class="file-link-details">(SVG, 5&#8239;KB)</span></a></li></ul></div><figcaption class="example-caption">Zwei Links auf Dateien in einer Linkliste, eine Datei pro Eintrag.</figcaption></figure>

### Link auf eine andere Website

Ein Link auf eine andere Website zeigt nach seinem Text das Symbol „Externer Link“, und Screenreader lesen „externer Link“ vor. So wissen alle vorher, dass sie unsere Websites verlassen. Welche Adressen unsere eigenen sind, steht unter [Links auf andere Websites](/marke/sprache#links-auf-andere-websites). Liegt eine Datei auf einer anderen Website, zeigt ihr Link das Symbol „Externer Link“ statt „Herunterladen“. Links auf eine E-Mail-Adresse (`mailto:`) oder eine Telefonnummer (`tel:`) bekommen kein Symbol.

<figure class="example"><div class="example-stage"><div class="stack"><p>Die Regeln stehen in den <a class="link-external" href="https://www.w3.org/TR/WCAG22/" hreflang="en">WCAG&nbsp;2.2 (englisch)<span class="visually-hidden"> (externer Link)</span></a>.</p><ul class="link-list"><li><a class="file-link link-external" href="https://www.netzwerk-leichte-sprache.de/fileadmin/content/documents/regeln/Regelwerk_NLS_web.pdf">Regelwerk des Netzwerks Leichte Sprache <span class="file-link-details">(PDF, 6,4&#8239;MB)</span><span class="visually-hidden"> (externer Link)</span></a></li></ul></div></div><figcaption class="example-caption">Zwei Links auf andere Websites: einer im Text, einer auf eine Datei. Beide zeigen nur das Symbol „Externer Link“, auf Papier keines.</figcaption></figure>

### Link in einen geschützten Bereich

Manche Ziele öffnen sich erst nach einer Anmeldung, etwa der Mitgliederbereich des Vereins. Ein Link dorthin zeigt nach seinem Text das Symbol „Geschützter Bereich“, ein Schloss. Screenreader lesen den versteckten Text „(Anmeldung nötig)“ vor. So weiß man, bevor man den Link öffnet, dass eine Anmeldung folgt. Wer kein Konto hat, spart sich den Weg.

Liegt der geschützte Bereich auf einer anderen Website, wie der Mitgliederbereich bei Microsoft, zeigt der Link beide Symbole: erst „Externer Link“, dann das Schloss. Denn man meldet sich dann auf einer Website an, die nicht dem Verein gehört, und das soll man vorher sehen. Der versteckte Text nennt beides: „(externer Link, Anmeldung nötig)“. Bei einer Datei im geschützten Bereich steht das Schloss an der Stelle von „Herunterladen“, so wie „Externer Link“: Dass eine Datei folgt, sagen schon Format und Größe.

Auf Seiten, die nur angemeldete Menschen sehen, etwa im geschützten Bereich selbst, bekommen Links dorthin kein Schloss.

<figure class="example"><div class="example-stage"><p>Der <a class="link-external link-protected" href="https://digitalebarrierefreiheit.sharepoint.com/">Mitgliederbereich<span class="visually-hidden"> (externer Link, Anmeldung nötig)</span></a> des Vereins liegt bei Microsoft&nbsp;365.</p></div><figcaption class="example-caption">Ein Link in den Mitgliederbereich auf einer anderen Website: Nach „Externer Link“ zeigt er das Schloss.<span class="example-on-paper"> Auf Papier fehlen beide Symbole.</span></figcaption></figure>

### Linkliste

Ein Link im Satz ist so groß wie seine Wörter. Steht ein Link für sich, muss man ihn auch mit zitternder Hand oder mit dem Daumen sicher treffen können. In einer Linkliste ist deshalb jeder Link mindestens 44&#8239;×&#8239;44 CSS-Pixel groß, und zwischen zwei Links bleiben 8&#8239;px frei. Die Einträge haben Aufzählungspunkte wie jede Liste im Text.

<figure class="example"><div class="example-stage"><ul class="link-list"><li><a href="/marke/farben">Farben</a></li><li><a href="/marke/typografie">Typografie</a></li><li><a class="link-external" href="https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html"><span lang="en">Understanding Target Size (Enhanced)</span><span class="visually-hidden"> (externer Link)</span></a></li></ul></div><figcaption class="example-caption">Eine Linkliste mit drei Links, der letzte führt auf eine andere Website.</figcaption></figure>

In diesem Handbuch bekommt jede Aufzählung in Markdown, deren Einträge nur je ein Link sind, die Klasse `.link-list` von selbst.

Ein einziger Link, der für sich steht, etwa in einem Formular oder unter einem Bild, braucht keine Liste. Das Element um ihn herum bekommt die Klasse `.record-link`. Dann ist er genauso leicht zu treffen, und die Abstände zum Text bleiben gleich.

### Auf Bändern und in Notices {#auf-bandern-und-in-meldungen}

Die Bänder und die [Notices](/komponenten/notice) setzen die Farbrollen neu, auch die Linkfarbe. Auf dem ruhigen Band und in Notices wird ein Link im hellen Modus dunkler (Blau 800, unter dem Mauszeiger Blau 900), im dunklen Modus bleibt er hellblau (Blau 300, unter dem Mauszeiger weiß). Auf dem betonten Band ist er weiß. Du musst dafür nichts tun. Wie Links auf den Bändern aussehen, zeigt das [Beispiel auf der Seite Farben](/marke/farben#beispiel-text-auf-den-beiden-bandern).

<figure class="example"><div class="example-stage"><div class="notice notice-info"><p class="notice-label">Hinweis</p><p>Wie ein Link auf Papier aussieht, steht unter <a href="#dunkler-modus-kontrastmodi-und-druck">Dunkler Modus, Kontrastmodi und Druck</a>.</p></div></div><figcaption class="example-caption">Ein Link in einer Notice der Art „Hinweis“.</figcaption></figure>

## Größen und Abstände

Ein Link im Satz hat die Größe seines Textes. Die WCAG nehmen Links im Fließtext von der Mindestgröße der Trefferfläche aus, denn ihre Höhe hängt von der Zeilenhöhe ab. Steht ein Link für sich, gilt die Mindestgröße:

| Plattform | Mindestgröße der Trefferfläche |
| --- | --- |
| Web | 44&#8239;×&#8239;44 CSS-Pixel |
| Android | 48&#8239;×&#8239;48&#8239;dp |
| iOS | 44&#8239;×&#8239;44&#8239;pt |

In einer Linkliste ist jeder Link ein Kasten, so breit wie seine Wörter und mindestens 44&#8239;px breit. Über und unter dem Text liegt so viel Innenabstand, dass eine Zeile 44&#8239;px hoch wird. Zwischen zwei Links bleiben 8&#8239;px frei, damit man nicht den Nachbarn trifft. Bricht ein Link um, umschließt der Kasten alle seine Zeilen, und der Fokusrahmen ebenso.

Die Stärke der Unterstreichung ist in rem angegeben, ihr Abstand zur Grundlinie in em. Beide wachsen mit der Textgröße: Bei 200&#8239;% Textgröße ist die Unterstreichung 2&#8239;px stark und doppelt so weit von der Grundlinie entfernt.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Normal | Schrift in der Linkfarbe (`blue-700` hell, `blue-300` dunkel), 1&#8239;px unterstrichen |
| Zeiger darüber | Schrift eine Stufe dunkler (hell, `blue-800`, auf dem ruhigen Band und in Notices `blue-900`) oder weiß (dunkel), 2&#8239;px unterstrichen; auf dem betonten Band bleibt sie weiß. Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen wie bei allen Bedienelementen: eine dunkle Linie mit gelbem Saum. Um einen Link im Text ist er seitlich schmaler und unten kräftiger, und er ersetzt die Unterstreichung. Nur um einen Link im Text ist im dunklen Modus die Linie gelb und der Saum dunkel. |
| Besucht | Im Text, in Linklisten und in den Titeln einer [Collection](/komponenten/collection) ein gedämpftes Blau, gleich hell wie ein noch nicht besuchter Link: Blau 700 gedämpft, im dunklen Modus Blau 300 gedämpft, auf dem ruhigen Band und in Notices Blau 800 gedämpft; auf dem betonten Band und in betonten Cards bleibt er weiß. Navigation, Aufrufe, Buttons und die Titel von Cards zeigen keinen besuchten Zustand. In den Kontrastmodi von Windows wie ein noch nicht besuchter Link. Auch die Namen von [Tabs](/komponenten/tabs) und die Links einer [Pagination](/komponenten/pagination) sehen nach dem Besuch aus wie vorher. |
| Nicht verfügbar | Gibt es nicht. Ein Link, der nirgendwohin führt, gehört nicht auf die Seite. Gibt es ein Ziel noch nicht, steht sein Name als Text auf der Seite, mit dem Grund: „Die Tagesordnung kommt mit der Einladung, spätestens zwei Wochen vor der Versammlung.“ |
| Schreibgeschützt | Gibt es nicht. Ein Link ändert nichts, er führt nur zu seinem Ziel. |

Beim Darüberfahren ändert sich die Farbe, und die Unterstreichung wird stärker. Auf dem betonten Band bleibt der Link weiß, dort zeigt nur die Unterstreichung den Zustand. So erkennt man ihn auch, wenn man die Farben nicht unterscheiden kann.

Ein besuchter Link zeigt dir, wo du schon warst: Sein Blau ist gedämpft, aber so hell wie das eines noch nicht besuchten Links, mit demselben Kontrast (Nielsen 2004: „<span lang="en">Guidelines for Visualizing Links</span>“). Browser lassen an besuchten Links nur Farben ändern, nicht die Unterstreichung und kein Symbol (Mozilla 2026). Besuchte und noch nicht besuchte Links unterscheiden sich deshalb nur durch die Farbe. Weil beide gleich hell sind, verschwindet der Unterschied in Graustufen und für viele Menschen, die Farben schlecht unterscheiden. Jeden Link erkennen sie trotzdem an seiner Unterstreichung. Das genügt, denn die WCAG verlangen diese Hilfe nicht.

Im Beispiel darunter sind zwei Links besucht. Es ist nur zum Ansehen, die Tabulatortaste überspringt es.

<figure class="example"><div class="example-stage" inert><div class="stack"><p>Mehr über Farben und Schriften steht auf den Seiten <a class="demo-new" href="/marke/farben">Farben</a> und <a class="demo-visited" href="/marke/typografie">Typografie</a>.</p><ul class="link-list"><li><a class="demo-new" href="/marke/symbole">Symbole</a></li><li><a class="demo-visited" href="/marke/motive">Motive</a></li></ul></div></div><figcaption class="example-caption">„Farben“ und „Symbole“ sind noch nicht besucht, „Typografie“ und „Motive“ schon: Ihr Blau ist gedämpft.<span class="example-on-paper"> Auf Papier sind alle anthrazit.</span><span class="example-in-contrast-theme"> Im Kontrastmodus sehen alle gleich aus.</span></figcaption></figure>

### Fokus

Den Fokus siehst du, wenn du mit der Tabulatortaste auf einen Link gehst. Steht der Link für sich, liegt um ihn derselbe Fokusrahmen wie um einen Button (siehe [Fokus bei Buttons](/komponenten/button#fokus)). Das ist eine 3&#8239;px breite dunkle Linie mit gelbem Saum. So ist es in einer Linkliste, in einer Navigation und im Titel einer Card. Ein Link in einer Linkliste ist ein Kasten, der Rahmen umschließt ihn als Ganzes.

Um einen Link im Text passt dieser Rahmen nicht. Er reicht 6&#8239;px weit: Er würde das Satzzeichen hinter dem Link verdecken und das Wort davor berühren. In diesem Handbuch folgt auf etwa drei von vier Links im Text ein Satzzeichen. Deshalb hat der Rahmen dort eine eigene Form:

- Seitlich ist er schmaler. Linie und Saum sind dort zusammen 3&#8239;px breit, weniger als der Abstand zwischen zwei Wörtern.
- Unten ist mehr Platz. Dort ist die Linie 5&#8239;px stark und ersetzt die Unterstreichung. Nach unserer Berechnung bleibt sie so auch sichtbar, wenn jemand unscharf sieht.
- Folgt ein Leerzeichen, liegt der Rahmen eng am Link. Ein Punkt oder ein Komma steht mit im Rahmen. So bleibt lesbar, was hinter dem Link steht.
- Der Link behält seine Farbe, auch wenn du ihn schon besucht hast.
- Läuft ein Link in der nächsten Zeile weiter, bleibt der Rahmen am Zeilenende und am nächsten Zeilenanfang offen. So siehst du, dass beide Zeilen zu einem Link gehören.
- Im dunklen Modus, auf dem betonten Band und in betonten Cards ist die Linie gelb und der Saum dunkel. So hebt sich die Linie vom dunklen Grund ab, und helle Schrift hinter dem Link bleibt auf dem Saum lesbar.
- In Sprachen mit Schrift von rechts nach links liegt der Rahmen nur über und unter dem Link, nicht an den Seiten. Sonst würde er in Chrome und Safari das Satzzeichen hinter dem Link verdecken.

Im Absatz verschiebt sich dabei nichts. Nur ein Zeichen direkt vor dem Link verdeckt der Rahmen zum Teil, etwa eine öffnende Klammer. Schreib deshalb zuerst ein Wort in die Klammer: „(siehe Kontraste)“, nicht „(Kontraste)“. Steht ein Link in Anführungszeichen, gehören sie zum Linktext.

In den Kontrastmodi von Windows entfällt der Saum, und die Linie nimmt die Hervorhebungsfarbe des Systems an (`Highlight`). Um einen Link, der für sich steht, liegt sie mit 2&#8239;px Abstand. Um einen Link im Text behält sie ihre Form. Mit Abstand würde sie den Punkt hinter dem Link größtenteils verdecken.

Im Beispiel darunter zeigen zwei Links den Fokus dauerhaft. Es ist nur zum Ansehen, die Tabulatortaste überspringt es. An jedem anderen Link dieser Seite siehst du den Fokus, wenn du ihn mit der Tabulatortaste erreichst.

<figure class="example"><div class="example-stage" inert><div class="stack"><p>Welche Farben Schrift tragen dürfen, steht auf der Seite <a class="demo-focus" href="/marke/farben">Farben</a>.</p><ul class="link-list"><li><a class="demo-focus" href="/marke/typografie">Typografie</a></li><li><a href="/marke/symbole">Symbole</a></li></ul></div></div><figcaption class="example-caption">Um den Link im Text ist der Fokusrahmen seitlich schmaler und unten kräftiger als in der Linkliste.<span class="example-on-paper"> Auf Papier zeigt nur dieses Beispiel den Fokus.</span></figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist ein Link hellblau (Blau 300). Steht der Mauszeiger darauf, wird er weiß. In den Kontrastmodi von Windows nimmt er die Farbe an, die das System für Links vorgibt (`LinkText`). Windows kennt dafür nur eine Farbe, besuchte Links sehen dort genauso aus. Die Symbole nehmen die Farbe des Links an.

Im Druck ist ein Link anthrazit wie der Text und bleibt unterstrichen. Die Symbole fehlen, denn auf Papier kann man nichts anklicken. Aus demselben Grund rückt eine Linkliste auf Papier zusammen wie jede andere Liste. Steht auf einer Seite, die gedruckt werden soll, ein wichtiger Link, schreib die Adresse zusätzlich in den Text.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Link |
| Umschalt+<wbr>Tabulatortaste | Fokus auf den vorigen Link |
| Eingabetaste | Öffnet das Ziel im selben Tab |
| Leertaste | Scrollt die Seite, der Link reagiert nicht (Verhalten des Browsers) |

Safari auf dem Mac springt mit der Tabulatortaste nur dann zu Links, wenn das in seinen Einstellungen unter „Erweitert“ eingeschaltet ist. Sonst geht es mit Wahltaste+Tabulatortaste.

Jeder Link öffnet sich im selben Tab, auch ein Link auf eine andere Website. Ein neuer Tab, der ungefragt aufgeht, verwirrt viele Menschen, und der Zurück-Button des Browsers führt dort nicht mehr zurück. Wer einen neuen Tab will, öffnet ihn selbst, etwa über das Kontextmenü oder mit Strg+Klick, am Mac mit Befehlstaste+Klick.

Ein Link zu einer Stelle auf derselben Seite springt dorthin. Mit der Tabulatortaste geht es danach an dieser Stelle weiter.

Ob der Browser eine Datei anzeigt oder herunterlädt, hängt vom Format und von seinen Einstellungen ab. Darum nennt der Link das Format vorher.

## Barrierefreiheit

### Name und Rolle

Screenreader sagen „Link“ und den Linktext an. Der Linktext ist der zugängliche Name. Bei Dateien gehören Format und Größe dazu, bei anderen Websites der versteckte Text „(externer Link)“, bei geschützten Bereichen „(Anmeldung nötig)“ und bei geschützten Bereichen auf einer anderen Website „(externer Link, Anmeldung nötig)“. Die Symbole zeichnet das CSS, Screenreader übergehen sie.

Viele Menschen mit Screenreader lassen sich alle Links einer Seite als Liste anzeigen. Dort steht jeder Link ohne seinen Satz. Deshalb muss jeder Linktext für sich verständlich sein, nie nur „hier“, „mehr“ oder „weiterlesen“.

- Gib Links kein `title`-Attribut. Mit der Tastatur und auf Touchgeräten erscheint es nicht, und manche Screenreader lesen es zusätzlich vor.
- Gib einem Link kein `aria-label`, das vom sichtbaren Text abweicht. Wer per Sprache steuert, spricht den sichtbaren Text aus. Weicht der Name davon ab, findet die Sprachsteuerung den Link nicht.
- Jeder Link hat ein `href`. Ohne `href` erreicht ihn die Tastatur nicht, und Screenreader sagen ihn nicht als Link an.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Link `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-800` auf Weiß `neutral-0` (Zeiger darüber) | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-800` auf dem ruhigen Band `blue-75` | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-900` auf dem ruhigen Band `blue-75` (Zeiger darüber) | hell | 12,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `neutral-0` auf dem betonten Band `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-300` auf Fast-Schwarz `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `neutral-0` auf Fast-Schwarz `neutral-950` (Zeiger darüber) | dunkel | 17,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `blue-300` auf dem ruhigen Band `neutral-900` | dunkel | 7,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `neutral-0` auf dem ruhigen Band `neutral-900` (Zeiger darüber) | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `neutral-0` auf dem betonten Band `blue-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link `anthracite` auf Papier `neutral-0` | Druck | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

In Notices haben Links dieselben Farben wie auf dem ruhigen Band. Im hellen Modus erreichen sie 9,6 bis 9,9&#8239;:&#8239;1, im dunklen 7,4 bis 7,8&#8239;:&#8239;1. Unter dem Mauszeiger sind es im hellen Modus 12,6 bis 13,1&#8239;:&#8239;1, im dunklen 13,7 bis 14,5&#8239;:&#8239;1. Die Unterstreichung hat die Farbe des Linktextes und damit denselben Kontrast.

Vom Text unterscheidet sich ein Link durch die Unterstreichung, nicht durch die Farbe. Blau 700 hebt sich vom Anthrazit des Textes nur mit 1,7&#8239;:&#8239;1 ab, im dunklen Modus Blau 300 vom Hellgrau mit 1,5&#8239;:&#8239;1. Ohne Unterstreichung müsste sich ein Link in der Helligkeit mindestens 3&#8239;:&#8239;1 vom Text abheben (Technik G183). Keine Linkfarbe erreicht zugleich 3&#8239;:&#8239;1 zum Anthrazit des Textes und 4,5&#8239;:&#8239;1 zu Weiß. Deshalb sind Links im Text bei uns immer unterstrichen. Nur solange ein Link den Fokus hat, umgibt ihn stattdessen der Fokusrahmen.

Die Linie dieses Rahmens hebt sich auf Weiß mit 17,6&#8239;:&#8239;1 ab, auf Fast-Schwarz mit 14,2&#8239;:&#8239;1. Auf dem betonten Band ist sie auch im hellen Modus gelb und erreicht 8,7&#8239;:&#8239;1. Verlangt sind 3&#8239;:&#8239;1. Die Linie bedeckt mindestens so viel Fläche wie ein 2&#8239;px breiter Rand des Links (Erfolgskriterium 2.4.13). Beides prüfen die automatischen Tests.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 2.1.1 Tastatur, 2.4.4 Linkzweck (im Kontext), 2.4.7 Fokus sichtbar, 2.4.9 Linkzweck (reiner Link), 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert) für Links, die für sich stehen, 3.2.5 Änderung auf Anfrage, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Der Linktext nennt das Ziel: „Satzung des Vereins“, „Mitgliedsantrag (PDF,&nbsp;96&#8239;KB)“. Er ist auch ohne den Satz verständlich.
- Das Wichtigste steht vorn. Viele Menschen lesen nur die ersten zwei Wörter eines Links.
- Der Link umfasst die Wörter, die das Ziel nennen, nicht den ganzen Satz.
- Gleicher Text, gleiches Ziel: Zwei Links mit demselben Text führen zum selben Ziel. Verschiedene Ziele bekommen verschiedene Texte.
- Führt ein deutscher Linktext zu einem Text in einer anderen Sprache, sagst du das im Linktext: „Gestaltungsregeln von GOV.UK für Links (englisch)“.
- Zwei Links stehen nie direkt hintereinander. Trenne sie durch Text oder setze sie in eine Linkliste.
- Eine Webadresse ist kein guter Linktext: Screenreader lesen sie umständlich vor, oft Zeichen für Zeichen. Eine Adresse ist nur dann Linktext, wenn sie selbst die Information ist, etwa eine E-Mail-Adresse. Auf Papier schreibst du wichtige Adressen aus, ohne „https://“.

Wie du Linktexte schreibst, steht unter [Linktexte](/marke/sprache#linktexte).

## So und nicht so

| So | Nicht so |
| --- | --- |
| „Die Regeln stehen in der Satzung (PDF,&nbsp;388&#8239;KB).“ mit dem Link auf „Satzung (PDF,&nbsp;388&#8239;KB)“ | „Die Satzung findest du hier.“ mit dem Link auf „hier“ |
| Jeder Link öffnet sich im selben Tab | `target="_blank"` |
| Links im Text und in Linklisten immer unterstrichen | Die Unterstreichung erscheint erst beim Darüberfahren |
| Mehrere Dateien in einer Linkliste, eine pro Eintrag | Mehrere Links in einer Zeile, nur durch Kommas getrennt |
| „Datenschutzerklärung von Microsoft“ mit Symbol und verstecktem Text „(externer Link)“ | Ein Link auf eine andere Website ohne Kennzeichnung |
| „Mitgliederbereich“ mit „Externer Link“, Schloss und dem versteckten Text „(externer Link, Anmeldung nötig)“ | Ein Link, nach dem unerwartet eine Anmeldung kommt |
| Ein Button für eine Datei, die erst entsteht | Ein Link ohne `href`, über den ein Skript die Datei erzeugt |
| `<a href="/mitglied-werden">` für einen Verweis | `<span>` oder `<button>` mit Skript, das die Seite wechselt |
| Unterstrichen ist nur, was man anklicken kann: Links und leise Buttons | Unterstrichener Text zur Betonung |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Ein Link im Text braucht keine Klasse: Das Paket gestaltet jedes `<a>`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.file-link` | Link auf eine Datei: Nach den Angaben zur Datei steht das Symbol „Herunterladen“. |
| `.file-link-details` | Format und Größe in Klammern. Sie bleiben mit dem Symbol in einer Zeile, außer in Fenstern unter 20&#8239;rem Breite. |
| `.link-external` | Link auf eine andere Website: Symbol „Externer Link“. Immer mit dem versteckten Text „(externer Link)“ in `.visually-hidden`. |
| `.link-protected` | Link in einen geschützten Bereich: Symbol „Geschützter Bereich“. Immer mit dem versteckten Text „(Anmeldung nötig)“ in `.visually-hidden`, zusammen mit `.link-external` „(externer Link, Anmeldung nötig)“ und beiden Symbolen. Bei Dateien ersetzt das Schloss „Herunterladen“. |
| `.link-list` | Auf `<ul>`: eine Liste von Links, die für sich stehen. Jeder Link ist mindestens 44&#8239;×&#8239;44 CSS-Pixel groß, mit 8&#8239;px Abstand zum nächsten. |
| `data-followed-by` | An einem Link im Text: sagt dem Fokusrahmen, welches Zeichen hinter dem Link steht. `space` heißt: ein Leerzeichen oder nichts. `punctuation` heißt: ein Punkt, Komma, Doppelpunkt, Semikolon, Ausrufezeichen oder eine schließende Klammer. |

```html
<!-- Link im Text -->
<p>
  Welche Farben Schrift tragen dürfen, steht auf
  der Seite <a href="/marke/farben">Farben</a>.
</p>

<!-- Datei: Inhalt, dann Format und Größe -->
<a
  class="file-link"
  href="/files/satzung.pdf">Satzung <span
    class="file-link-details">(PDF, 388&#8239;KB)</span></a>

<!-- Andere Website, englisch: kein Leerzeichen vor </a> -->
<a
  class="link-external"
  href="https://www.w3.org/TR/WCAG22/"
  hreflang="en">WCAG 2.2 (englisch)<span
    class="visually-hidden"> (externer Link)</span></a>

<!-- Geschützter Bereich auf einer anderen Website:
     „Externer Link“, dann das Schloss -->
<a
  class="link-external link-protected"
  href="https://digitalebarrierefreiheit.sharepoint.com/">Mitgliederbereich<span
    class="visually-hidden"> (externer Link, Anmeldung nötig)</span></a>

<!-- Linkliste: ein Link pro Eintrag -->
<ul class="link-list">
  <li><a href="/marke/farben">Farben</a></li>
  <li><a href="/marke/typografie">Typografie</a></li>
</ul>
```

Vor `<span class="visually-hidden">` und vor `</a>` steht kein Leerzeichen und kein Zeilenumbruch, sonst kann das Symbol allein in die nächste Zeile rutschen. Das Leerzeichen vor „(externer Link)“ und „(Anmeldung nötig)“ gehört in den versteckten Text. In diesem Handbuch setzt das Programm, das das Handbuch erzeugt, bei Links in Markdown die Klasse `.link-external` und den versteckten Text selbst. In HTML schreibst du Klassen und versteckten Text selbst.

Das Attribut `data-followed-by` schreibst du nie von Hand: Nach einer Textänderung könnte es falsch sein. Das Programm, das die Seite erzeugt, setzt es, denn CSS kann nicht erkennen, welches Zeichen hinter einem Link steht. In diesem Handbuch geschieht das in Markdown und in HTML. Fehlt das Attribut, hält der Fokusrahmen am Ende Platz für ein Satzzeichen frei, und seine Linie ist dort nur 1&#8239;px breit. So bleibt auch dann lesbar, was hinter dem Link steht.

Führt ein Link zu einem Text in einer anderen Sprache, nennt `hreflang` die Sprache, etwa `hreflang="en"`. Screenreader sagen das nicht an. Der Zusatz im Linktext, etwa „(englisch)“, bleibt deshalb nötig.

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfLink`

```vue-html
<DbfLink
  to="/files/satzung.pdf"
  :file="{ format: 'PDF', bytes: 396900 }">
  Satzung
</DbfLink>
```

```ts
const {
  to,
  file,
  hreflang,
  signInRequired = false,
} = defineProps<{
  to: string
  file?: { format: string; bytes: number }
  hreflang?: string
  signInRequired?: boolean
}>()

defineSlots<{
  default(): any
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `to` | Prop | `string` | – | Ziel: ein Pfad, eine Adresse, `mailto:` oder `tel:` |
| `file` | Prop | `{ format: string; bytes: number }` | – | Macht den Link zum Link auf eine Datei: setzt `.file-link` und schreibt Format und Größe in `.file-link-details`. Die Komponente rechnet die Größe um: unter 1&#8239;MB in ganze KB, mindestens 1&#8239;KB, sonst in MB mit einer Nachkommastelle, etwa „6,4&#8239;MB“. Vor der Einheit steht ein schmales geschütztes Leerzeichen. 1&#8239;KB sind 1.024 Byte. |
| `hreflang` | Prop | `string` | – | Sprache des Ziels, wenn sie von der Sprache der Seite abweicht, etwa `'en'`. Den Zusatz im Linktext, etwa „(englisch)“, ersetzt das nicht. |
| `signInRequired` | Prop | `boolean` | `false` | Macht den Link zum Link in einen geschützten Bereich: setzt `.link-protected` und den versteckten Text „(Anmeldung nötig)“, auf einer anderen Website „(externer Link, Anmeldung nötig)“. Auf Seiten, die nur angemeldete Menschen sehen, setzt die App den Wert auf `false`. |
| `default` | Slot | – | – | Der Linktext |

`DbfLink` rendert ein `<NuxtLink :to="to">`. Seiten der App öffnen sich so ohne Neuladen, alle anderen Ziele als normaler Link im selben Tab. Einen Seitenwechsel ohne Neuladen sagen Screenreader nicht von selbst an. Hat die Seite eine [`DbfNavigation`](/komponenten/navigation#schnittstelle-vue-und-nuxt), setzt diese den Fokus auf die Überschrift der neuen Seite. Sonst braucht die App für die Ansage `<NuxtRouteAnnouncer>` und setzt den Fokus selbst an den Anfang des neuen Inhalts. Bei Dateien setzt `DbfLink` den Prop `external`, damit der Browser die Datei lädt, statt dass die App sie als eigene Seite sucht. Liegt das Ziel auf einer anderen Website, setzt die Komponente `.link-external` und den versteckten Text „(externer Link)“ selbst. Auch `data-followed-by` setzt sie: Sobald die Seite geladen ist, prüft sie, welches Zeichen hinter dem Link steht. Welche Adressen unsere eigenen sind, steht unter [Links auf andere Websites](/marke/sprache#links-auf-andere-websites). Einen Prop `target` gibt es bewusst nicht: Jeder Link öffnet sich im selben Tab.

### `DbfLinkList`

```vue-html
<DbfLinkList>
  <li>
    <DbfLink to="/marke/farben">Farben</DbfLink>
  </li>
  <li>
    <DbfLink to="/marke/typografie">Typografie</DbfLink>
  </li>
</DbfLinkList>
```

```ts
defineSlots<{
  default(): any
}>()
```

`DbfLinkList` rendert eine `<ul class="link-list">`. Jedes Element im Slot ist ein `<li>` mit genau einem Link.

## Schnittstelle: Jetpack Compose

```kotlin
Text(
    buildAnnotatedString {
        append("Die Regeln stehen in der ")
        withLink(
            LinkAnnotation.Url(
                url = "https://…/satzung.pdf",
                styles = dbfLinkStyles(),
            ),
        ) {
            append("Satzung (PDF, 388\u202FKB)")
        }
        append(".")
    },
)
```

```kotlin
enum class DbfSurface { Page, Calm, Emphasis }

val LocalDbfSurface =
    staticCompositionLocalOf { DbfSurface.Page }

@Composable
fun dbfLinkStyles(): TextLinkStyles

data class DbfFile(val format: String, val bytes: Long)

@Composable
fun DbfLink(
    text: String,
    url: String,
    modifier: Modifier = Modifier,
    file: DbfFile? = null,
    signInRequired: Boolean = false,
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/link_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/link_light.png" alt="Ein Text mit einem Link, darunter drei Links untereinander" width="360" height="292"></picture></div><figcaption class="example-caption">Ein Link im Text und drei <code>DbfLink</code> in einer Android-App. Den letzten öffnet nur, wer sich anmeldet.</figcaption></figure>

- Links im Text sind `LinkAnnotation.Url` in einem `AnnotatedString`. `dbfLinkStyles()` gibt ihnen die Unterstreichung (`TextDecoration.Underline`) und die Linkfarbe der Fläche, auf der sie stehen. Auf welcher Fläche ein Text steht, sagt `LocalDbfSurface`. Danach wählt `dbfLinkStyles()` die Farbe: auf der Seite `link`, auf dem ruhigen Band und in Notices `calmLink`, auf dem betonten Band `emphasisLink`. Bänder und Notices setzen den Wert für ihren Inhalt, so wie sie im Web die Farbrollen neu setzen.
- Im Fokus bekommt ein Link im Text eine Fläche (`focusedStyle`): `focusInText` mit der Schrift `onFocusInText`, auf dem betonten Band `emphasisFocusInText` mit `emphasisOnFocusInText`. Beide erreichen 14,2&#8239;:&#8239;1. Den Rahmen, den ein Link im Text auf Websites bekommt, kann Compose nicht zeigen: `SpanStyle` zeichnet keine Linie um ein Stück Text.
- `hoveredStyle` bleibt leer. Eine Farbe für den Zeiger würde den Hintergrund im Fokus überdecken, sobald ein Zeiger auf einem Link im Fokus steht. Eine stärkere Unterstreichung kann `SpanStyle` nicht zeichnen. In Compose zeigt ein Link deshalb keinen Zustand „Zeiger darüber“.
- `DbfLink` steht für sich, etwa in einer Liste. Die Zeile ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`). Ein Tippen auf die Zeile gibt die Adresse an den `UriHandler`. Für TalkBack ist ihr Text eine einzige `LinkAnnotation.Url`. TalkBack liest Text und Zeile als ein Element. Compose kennt keine Rolle „Link“. Wie TalkBack die Zeile ansagt, ist auf einem Gerät noch zu prüfen. Mit `file` hängt die Komponente Format und Größe an den Text an, wie im Web.
- Links öffnet der `UriHandler`: Er gibt sie an den Browser oder an die zuständige App weiter.
- Mit `signInRequired = true` steht hinter dem Text das Schloss (Material Symbols `lock`, `contentDescription = null`), und der Text, den TalkBack liest, endet mit „(Anmeldung nötig)“.
- Jeder Link aus der App ins Web zeigt das Symbol des Systems für „Im Browser öffnen“ (Material Symbols `open_in_new`). Das gilt auch für Links auf die Websites des Vereins, denn auch sie führen aus der App heraus. TalkBack sagt nach dem Linktext „öffnet sich im Browser“.

Auf manchen Geräten fehlt eine App für die Adresse, etwa zum Telefonieren auf einem Tablet. Dann passiert nach dem Tippen nichts, und niemand erfährt, warum. Gib deiner App deshalb ganz außen einen eigenen `UriHandler`:

```kotlin
class LinkHandler(
    private val device: UriHandler,
    private val onFailure: (url: String) -> Unit,
) : UriHandler {
    override fun openUri(uri: String) {
        try {
            device.openUri(uri)
        } catch (_: IllegalArgumentException) {
            onFailure(uri)
        }
    }
}
```

```kotlin
val device = LocalUriHandler.current
val links = remember(device) {
    LinkHandler(device, onFailure = viewModel::showAddress)
}

CompositionLocalProvider(LocalUriHandler provides links) {
    App()
}
```

- Er gilt für `DbfLink`, für Links im Text und für Cards mit `url`.
- Klappt das Öffnen nicht, zeigst du die Adresse in einer [`DbfNotice` in Jetpack Compose](/komponenten/notice#schnittstelle-jetpack-compose). So kann man sie abschreiben oder auf einem anderen Gerät öffnen.

## Schnittstelle: SwiftUI

```swift
DbfText(markdown: "Die Regeln stehen in der "
    + "[Satzung (PDF, 388\u{202F}KB)](https://…/satzung.pdf).")

DbfLink(
    "Satzung",
    destination: url,
    file: DbfFile(format: "PDF", bytes: 396_900)
)
```

```swift
public enum DbfSurface { case page, calm, emphasis }

extension EnvironmentValues {
    @Entry public var dbfSurface: DbfSurface = .page
}

public struct DbfText: View {
    public init(markdown: String)
}

public struct DbfFile {
    public init(format: String, bytes: Int)
}

public struct DbfLink: View {
    public init(
        _ title: LocalizedStringKey,
        destination: URL,
        file: DbfFile? = nil,
        isSignInRequired: Bool = false
    )
}
```

- `DbfText` liest Markdown, unterstreicht die Links (`underlineStyle`) und färbt sie in der Linkfarbe der Fläche, die in `dbfSurface` steht. Bänder und Notices setzen den Wert für ihren Inhalt, wie in Compose.
- VoiceOver bietet die Links einer Ansicht im Rotor an, einem Auswahlmenü für Links, Überschriften und andere Elemente. Ob die Links eines `Text` dort erscheinen, ist auf einem Gerät noch zu prüfen. Bis dahin steht in einem `DbfText` höchstens ein Link, und wichtige Links stehen als `DbfLink` für sich.
- `DbfLink` baut auf `Link` auf und steht für sich, etwa in einer Liste. Die Zeile ist mindestens 44&#8239;pt hoch (`DbfTokens.Sizes.targetIos`), und ein Tippen irgendwo in die Zeile öffnet das Ziel. VoiceOver sagt sie als Link an.
- Links öffnet die Aktion `openURL` aus der Umgebung von SwiftUI: einen <span lang="en">Universal Link</span> in der zugehörigen App, wenn möglich, alle anderen im Standardbrowser.
- Mit einer Tastatur, etwa am iPad oder über die Tastatursteuerung, zeichnet das System den Fokusrahmen. Ob die Links eines `Text` mit der Tastatur erreichbar sind, ist auf einem Gerät noch zu prüfen.
- Die Schrift wächst mit <span lang="en">Dynamic Type</span>.
- Mit `isSignInRequired: true` steht hinter dem Text das Schloss (SF Symbols `lock`, `.accessibilityHidden(true)`), und `.accessibilityLabel` hängt „(Anmeldung nötig)“ an den sichtbaren Text an.
- Jeder Link aus der App ins Web zeigt das Symbol des Systems für „Im Browser öffnen“ (SF Symbols `arrow.up.right.square`). Das gilt auch für Links auf die Websites des Vereins, denn auch sie führen aus der App heraus. VoiceOver sagt nach dem Linktext „öffnet sich im Browser“.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Linkfarbe und Farbe beim Darüberfahren |
| `--dbf-color-role-calm-link`, `--dbf-color-role-calm-link-hover`, `--dbf-color-role-emphasis-link` | Links auf dem ruhigen und dem betonten Band und in Notices, auf dem ruhigen Band und in Notices auch beim Darüberfahren; in den Apps `calmLink` und `emphasisLink` |
| `--dbf-link-underline`, `--dbf-link-underline-hover`, `--dbf-link-underline-offset` (über `link-underline` und `link-underline-hover`) | Stärke der Unterstreichung, ihre Stärke beim Darüberfahren und ihr Abstand zur Grundlinie |
| `--dbf-color-role-focus-inner`, `--dbf-color-role-focus-outer` | Linie und Saum des Fokusrahmens um einen Link, der für sich steht |
| `--dbf-focus-outline`, `--dbf-focus-halo`, `--dbf-focus-gap` (über `focus-ring`) | Fokusrahmen eines Links, der für sich steht: Breite der Linie, Reichweite des Saums, Abstand der Linie in den Kontrastmodi |
| `--dbf-focus-text-outline`, `--dbf-focus-text-base`, `--dbf-focus-text-halo`, `--dbf-focus-text-room` (über `focus-ring-in-text`) | Fokusrahmen eines Links im Text: Breite der Linie, ihre Stärke unten, Reichweite des Saums an den Seiten, Platz am Ende des Links für ein Satzzeichen |
| `--dbf-color-role-focus-in-text`, `--dbf-color-role-on-focus-in-text`, auf dem betonten Band `--dbf-color-role-emphasis-focus-in-text`, `--dbf-color-role-emphasis-on-focus-in-text` | Linie und Saum des Fokusrahmens um einen Link im Text |
| In Compose `focusInText`, `onFocusInText`, auf dem betonten Band `emphasisFocusInText`, `emphasisOnFocusInText` | Fläche und Schrift eines Links im Text mit dem Fokus |
| `--dbf-target-web`; in Compose `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), in SwiftUI `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Mindestgröße der Trefferfläche in Linklisten |
| `--dbf-icon-scale-inline`, `icon-download`, `icon-external`, `icon-protected` | Größe und Form der Symbole „Herunterladen“, „Externer Link“ und „Geschützter Bereich“ |
| `--dbf-color-role-ornament` | Aufzählungspunkte der Linkliste |

Mehr zu Tokens und Farbrollen auf der Seite [Design-Tokens](/digital/tokens).

## Verwandte Komponenten

- [Button](/komponenten/button) – für Aktionen und für den Aufruf
- [Navigation](/komponenten/navigation) – führt durch die Bereiche einer Website
- [Breadcrumbs](/komponenten/breadcrumbs){lang=en} – zeigen den Weg von der Startseite zur aktuellen Seite
- [Verzeichnis](/digital/bausteine#verzeichnis-entry-list) – Links mit einer kurzen Beschreibung, in zwei Spalten
- [Linktexte](/marke/sprache#linktexte) – wie du Linktexte schreibst
- [Symbole](/marke/symbole) – die Symbole „Herunterladen“, „Externer Link“ und „Geschützter Bereich“
- [Tree](/komponenten/tree){lang=en} – für Links auf mehreren Ebenen, etwa Dateien in Ordnern
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 1.4.1 [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html){lang=en}.
- W3C (2026): Technik [G183: Using a contrast ratio of at least 3:1 to distinguish inline text links from surrounding text](https://www.w3.org/WAI/WCAG22/Techniques/general/G183){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.4.4 [Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.4.9 [Link Purpose (Link Only)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.5 [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.2.5 [Change on Request](https://www.w3.org/WAI/WCAG22/Understanding/change-on-request.html){lang=en}.
- Nielsen (2004): [Guidelines for Visualizing Links](https://www.nngroup.com/articles/guidelines-for-visualizing-links/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Nielsen (2009): [First 2 Words: A Signal for the Scanning Eye](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Nielsen (2004): [Change the Color of Visited Links](https://www.nngroup.com/articles/change-the-color-of-visited-links/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- GOV.UK Design System (2026): [Links](https://design-system.service.gov.uk/styles/links/){lang=en}.
- Mozilla (2026): [:visited CSS pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:visited){lang=en} – was Browser an besuchten Links ändern lassen.
- Google (2026): [Enable user interactions](https://developer.android.com/develop/ui/compose/text/user-interactions){lang=en} – Links in Texten mit `LinkAnnotation`.
- Apple (2026): [Link | Apple Developer Documentation](https://developer.apple.com/documentation/swiftui/link){lang=en} – die Ansicht `Link` in SwiftUI.
- Forschungsbericht „<span lang="en">Typography and legibility</span>“ dieses Design-Systems (2026): Abschnitte 2.5 und 3.6, `research/typography-legibility.md`.
- Forschungsbericht „<span lang="en">Color, contrast and accessibility</span>“ dieses Design-Systems (2026): Abschnitt 2.1, `research/color-contrast.md`.
- Forschungsbericht „<span lang="en">UX psychology and usability evidence</span>“ dieses Design-Systems (2026): Abschnitt 3, Abstand zwischen Zielen, `research/ux-psychology.md`.
