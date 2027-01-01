---
title: Badge
description: Ein kleines Etikett hinter einem Namen, mit einem Wort oder einer Zahl – wie es aussieht, was darauf steht und wann du es weglässt.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

# <span lang="en">Badge</span>

<p class="lead">Ein Badge ist ein kleines Etikett hinter einem Namen. Darauf steht ein Wort, etwa „Ausgebucht“ hinter einem Termin, oder eine Zahl, etwa „3“ hinter „Nachrichten“.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div class="stack"><nav class="navigation navigation-row" aria-label="Beispiel: geschützter Bereich"><ul class="navigation-list"><li><a href="/" aria-current="page">Start</a></li><li><a href="/">Nachrichten<span class="badge-separator">, </span><span class="badge-count">3<span class="visually-hidden">&nbsp;neue</span></span></a></li><li><a href="/">Protokolle<span class="badge-separator">, </span><span class="badge-count">2<span class="visually-hidden">&nbsp;neue</span></span></a></li></ul></nav><p><a href="/">Kochkurs für alle<span class="badge-separator">, </span><span class="badge">Ausgebucht</span></a><br>Freitag, 9.&nbsp;April, 18&nbsp;Uhr</p><p><a href="/">Lesekreis</a><br>Montag, 12.&nbsp;April, 17&nbsp;Uhr</p><p><a href="/">Reparatur-Café<span class="badge-separator">, </span><span class="badge badge-emphasis">Abgesagt</span></a><br>Samstag, 17.&nbsp;April, 14&nbsp;Uhr</p></div></div><figcaption class="example-caption">Die Startseite eines erfundenen Mitgliederbereichs: drei neue Nachrichten, zwei neue Protokolle, ein ausgebuchter und ein abgesagter Termin.</figcaption></figure>

## Wann verwenden

- Ein Eintrag in einer Liste ist gerade anders als die übrigen: ausgebucht, abgesagt oder verschoben. Mit einem Badge erfahren Menschen das, bevor sie den Eintrag öffnen.
- Ein Eintrag ist neu, und viele Menschen kommen regelmäßig auf die Seite. Beim ersten Besuch ist ohnehin alles neu.
- In einer App oder in einem geschützten Bereich mit Anmeldung wartet etwas, zum Beispiel eine ungelesene Nachricht. Dann zeigt der Eintrag „Nachrichten“ in der Navigation eine Zahl.

## Wann nicht verwenden

- Der Normalfall bekommt kein Badge. Steht hinter jedem Termin eines, fällt „Abgesagt“ kaum noch auf.
- Das Thema oder die Art eines Eintrags, etwa „Vortrag“ oder „online“, steht in der Zeile unter dem Namen, bei Datum und Ort.
- Zum Anklicken ist ein Badge nicht da. Zum Filtern nimmst du [Toggle Buttons](/komponenten/toggle-button), und zu einer anderen Seite führt ein [Link](/komponenten/link).
- Im Titel einer Seite steht kein Badge. Fällt ein Termin aus, sagt das auf seiner eigenen Seite eine [Notice](/komponenten/notice) in einem ganzen Satz. Das Badge steht dort hinter dem alten Tag.
- Über einem Titel steht kein Badge, sondern höchstens eine [Dachzeile](/digital/bausteine#dachzeile-kicker).
- Eine neue Funktion erklärst du mit einem [Callout](/komponenten/callout).
- Ein Badge wirbt nicht. „Beliebt“ hilft kaum weiter, und „Schnell anmelden“ setzt Menschen unter Druck.

## Anatomie

<figure class="example"><div class="example-stage" inert><div class="badge-parts"><div><a href="/">Nachrichten</a></div><div><span class="badge-part-unseen">,</span></div><div><span class="badge-count">3</span></div><div><span class="badge-part-unseen">neue</span></div></div></div><figcaption class="example-caption">Die Teile eines Badges, vergrößert. Was in einem gestrichelten Rahmen steht, sieht man auf der Seite nicht.</figcaption></figure>

1. Name (<span lang="en">name</span>): der Link, die Überschrift oder der Text, zu dem das Badge gehört
2. Trennzeichen (<span lang="en">separator</span>): ein unsichtbares Komma und ein Leerzeichen. Sie halten den Abstand zum Etikett oder Punkt.
3. Etikett oder Punkt (<span lang="en">container</span>): Ein Wort steht auf einem Etikett, eine Zahl in einem gelben Punkt.
4. Versteckte Wörter (<span lang="en">hidden text</span>): Sie sagen Menschen mit Screenreader, wofür die Zahl steht.

Normalerweise ist die Fläche hinter einem Wort blass, damit niemand das Badge für einen Button hält. In Tests der britischen Regierung klickten manche auf Etiketten, die so kräftig gefüllt waren wie ein Button (GOV.UK 2026). Unsere Buttons sind außerdem fast doppelt so hoch wie ein Badge.

## Varianten

| Art | Aussehen | Wofür |
| --- | --- | --- |
| Leise<br>`.badge` | <span class="badge">Ausgebucht</span> | Was gut zu wissen ist: „Ausgebucht“, „Neu“, „Entwurf“ |
| Betont<br>`.badge-emphasis` | <span class="badge badge-emphasis">Abgesagt</span> | Was Pläne ändert: „Abgesagt“, „Verschoben“. Wer das übersieht, kommt vergeblich. |
| Zahl<br>`.badge-count` | <span class="badge-count">3<span class="visually-hidden">&nbsp;neue</span></span> | Wie viel neu oder offen ist: ungelesene Nachrichten, offene Aufgaben |

### Betontes Etikett

Ein betontes Etikett beginnt mit einer Leiste in der Farbe der Schrift, wie eine [Notice](/komponenten/notice). Sein Wort steht in Semibold.

Drei andere Formen sind möglich. Eine Website zeigt alle betonten Etiketten in derselben Form.

| Form | Aussehen | Wann sie passt |
| --- | --- | --- |
| Mit Rahmen<br>`.badge-emphasis-in-frame` | <span class="badge badge-emphasis-in-frame">Abgesagt</span> | Wenn neben der Liste viele Notices oder Zitate stehen. Auch sie beginnen mit einer Leiste. Dafür sieht das Wort eher wie ein Button aus. |
| Gefüllt<br>`.badge-emphasis-filled` | <span class="badge badge-emphasis-filled">Abgesagt</span> | Wenn es schon von Weitem auffallen muss, etwa auf einem Bildschirm im Foyer. Neben gefüllten Buttons passt es nicht, denn manche halten es selbst für einen Button. |
| In Statusfarben<br>`.badge-warning` und andere | <span class="badge badge-warning">Verschoben</span> | Wenn eine Liste mehrere Zustände zeigt, etwa die Aufgaben in einem geschützten Bereich. Dafür wird die Liste bunter, und jeder Zustand fällt weniger auf. |

### Statusfarben

Die Farben bedeuten dasselbe wie bei der Notice:

| Klasse | Aussehen | Wofür |
| --- | --- | --- |
| `.badge-error` | <span class="badge badge-error">Fehlgeschlagen</span> | Etwas hat nicht geklappt. |
| `.badge-warning` | <span class="badge badge-warning">Verschoben</span> | Hier muss jemand aufpassen. |
| `.badge-info` | <span class="badge badge-info">In Arbeit</span> | Das ist gut zu wissen. |
| `.badge-success` | <span class="badge badge-success">Erledigt</span> | Etwas hat geklappt. |
| `.badge-important` | <span class="badge badge-important">Wichtig</span> | Das sollen alle sehen. Höchstens ein Eintrag einer Liste ist so wichtig. Der Rahmen ist hier doppelt so breit, sonst fiele dieses Etikett am wenigsten auf. |

Die Farbe hilft beim Überfliegen, aber was los ist, sagt immer das Wort. Rot steht nur für einen Fehler. Ein abgesagter Termin ist kein Fehler. In Statusfarben bekommt er `.badge-warning`.

### Eckige Etiketten

Mit `.badge-square` hat ein Etikett Ecken. Das passt, wenn an deinen Listen viele [Toggle Buttons](/komponenten/toggle-button) stehen, zum Beispiel zum Filtern. Auch sie sind an beiden Enden rund, und ein eckiges Etikett unterscheidet sich deutlicher von ihnen. Zeigt deine Website betonte Etiketten mit Rahmen, sind sie dort immer eckig. Rund sähen sie aus wie ein Toggle Button, der aus ist.

Dafür heben sich eckige Etiketten weniger von Cards und Feldern ab, die auch eckig sind. Eine Website zeigt alle Etiketten rund oder alle eckig.

<figure class="example"><div class="example-stage" inert><div class="stack"><div class="actions"><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Kochen</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Lesen</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Reparieren</label></div><p><a href="/">Kochkurs für alle<span class="badge-separator">, </span><span class="badge badge-square">Ausgebucht</span></a><br>Freitag, 9.&nbsp;April, 18&nbsp;Uhr</p><p><a href="/">Lesekreis</a><br>Montag, 12.&nbsp;April, 17&nbsp;Uhr</p><p><a href="/">Reparatur-Café<span class="badge-separator">, </span><span class="badge badge-emphasis badge-square">Abgesagt</span></a><br>Samstag, 17.&nbsp;April, 14&nbsp;Uhr</p></div></div><figcaption class="example-caption">Drei Toggle Buttons filtern die Termine. „Ausgebucht“ und „Abgesagt“ sind eckig und sehen deshalb nicht aus wie diese Buttons.</figcaption></figure>

### Zahl

- Die Zahl steht in einem gelben Punkt. Gelb fällt auf, ohne zu warnen.
- Eine Zahl zieht viel Aufmerksamkeit auf sich. In einem Versuch sahen rund 1.100 Menschen das Bild eines Smartphones mit 15 Apps. Stand bei WhatsApp eine Zahl, klickten 80&#8239;% zuerst auf diese App, ohne Zahl nur 38&#8239;% (Bartoli und Benedetto 2022). Nimm eine Zahl deshalb nur für etwas, was die Menschen selbst betrifft.
- Wofür die Zahl steht, sagt die Seite hinter dem Link gleich am Anfang in Worten: „3 neue Nachrichten“.
- Wie viele Einträge es insgesamt gibt, steht nicht im Punkt, sondern im Text: „12 Termine“.
- Ist nichts neu und nichts offen, fehlt der Punkt. Eine „0“ zeigt er nie.
- Ein Punkt ohne Zahl sagt zu wenig. Es gibt ihn nur in der Spalte einer App im Browser, solange jemand die [Namen der Bereiche ausgeblendet](/layouts/app-im-browser#nur-symbole) hat. Dort nennt der Tooltip die Zahl.
- Auf Websites steht immer die genaue Zahl. In der Navigationsleiste einer App ist dafür kein Platz: Dort steht ab 100 „99+“.

Mit `.badge-count-quiet` ist der Punkt dunkelblau, im dunklen Modus weiß. Das passt, wenn mehrere Einträge fast immer eine Zahl tragen. Viele gelbe Punkte lenken ab, und keiner fällt mehr auf. Dafür sieht man eine neue Nachricht nicht so schnell. Eine Website nimmt für alle Zahlen dieselbe Farbe.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Gelb</p><nav class="navigation" aria-label="Beispiel: Punkte, gelb"><ul class="navigation-list"><li><a href="/">Nachrichten<span class="badge-separator">, </span><span class="badge-count">3<span class="visually-hidden">&nbsp;neue</span></span></a></li><li><a href="/">Protokolle<span class="badge-separator">, </span><span class="badge-count">12<span class="visually-hidden">&nbsp;neue</span></span></a></li><li><a href="/">Fotos<span class="badge-separator">, </span><span class="badge-count">28<span class="visually-hidden">&nbsp;neue</span></span></a></li></ul></nav></div><div class="demo-column stack"><p class="example-side-title">Leise</p><nav class="navigation" aria-label="Beispiel: Punkte, leise"><ul class="navigation-list"><li><a href="/">Nachrichten<span class="badge-separator">, </span><span class="badge-count badge-count-quiet">3<span class="visually-hidden">&nbsp;neue</span></span></a></li><li><a href="/">Protokolle<span class="badge-separator">, </span><span class="badge-count badge-count-quiet">12<span class="visually-hidden">&nbsp;neue</span></span></a></li><li><a href="/">Fotos<span class="badge-separator">, </span><span class="badge-count badge-count-quiet">28<span class="visually-hidden">&nbsp;neue</span></span></a></li></ul></nav></div></div></div><figcaption class="example-caption">Jeder Eintrag trägt eine Zahl. Bei „Gelb“ wirken alle wichtig, bei „Leise“ bleibt die Navigation ruhig.<span class="example-in-contrast-theme"> Im Kontrastmodus sehen beide gleich aus.</span></figcaption></figure>

### Wo ein Badge stehen darf

- Außer in Tabellen steht ein Badge direkt hinter dem Namen, nicht am Ende der Zeile. Wer den Bildschirm vergrößert, sieht oft nur einen Teil der Zeile und würde ein Badge am Ende übersehen.
- Der Name kann ein Eintrag in einer Liste oder Navigation sein, der Titel einer Card oder eine Überschrift ab der zweiten Ebene. Die blasse Fläche passt sich dem Hintergrund an, auch auf dem ruhigen und dem betonten [Band](/digital/bausteine#band-band-band-calm-band-emphasis-band-without-ring).
- In der Navigationsleiste einer App steht die Zahl am Symbol des Bereichs, wie in anderen Apps.
- Auf einem Smartphone liegt die [Navigation](/komponenten/navigation) einer Website oft hinter „Menü“, und die Zahl ist nicht zu sehen. Schreib deshalb auch auf die Startseite, was wartet: „Du hast 3 neue Nachrichten.“
- Mitten in einem Satz steht kein Badge. Dort genügt das Wort selbst: „Der Kochkurs ist ausgebucht.“
- Auch in Buttons, Tabs und Notices steht kein Badge. Es würde dort vom Wichtigsten ablenken.

In einer Tabelle steht das Badge allein in seiner Zelle, ohne Komma. Für den Normalfall genügt einfacher Text:

| Termin | Tag | Status |
| --- | --- | --- |
| Kochkurs für alle | Freitag, 9.&nbsp;April | <span class="badge">Ausgebucht</span> |
| Lesekreis | Montag, 12.&nbsp;April | Plätze frei |
| Reparatur-Café | Samstag, 17.&nbsp;April | <span class="badge badge-emphasis">Abgesagt</span> |

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Etikett mit einem Wort | 26&#8239;px hoch, 10&#8239;px Rand vor und nach dem Wort, beim eckigen 8&#8239;px |
| Leiste eines betonten Etiketts | 4&#8239;px breit, danach 6&#8239;px bis zum Wort |
| Punkt mit einer Zahl | 26&#8239;px hoch und mindestens so breit. Mehr Ziffern machen ihn breiter. |
| Schrift | 16&#8239;px. Zahlen und betonte Wörter stehen in Semibold. |
| Abstand zum Namen | 8 bis 9&#8239;px, so breit wie das unsichtbare Komma mit seinem Leerzeichen. Hinter einer Überschrift der zweiten Ebene sind es 10 bis 12&#8239;px. |

Ein Badge ist überall gleich groß, auch hinter einer Überschrift. Stellt jemand im Browser eine größere Schrift ein, wächst es mit. Eine Zeile mit einem Badge ist so hoch wie jede andere.

## Zustände

Ein Badge hat keine eigenen Zustände. Es bekommt keinen Fokus und ändert sich nicht unter dem Mauszeiger. Steht es in einem Link, gehört es zu dessen Trefferfläche: Ein Klick darauf öffnet den Link.

### Dunkler Modus, Kontrastmodi und Druck

Die blasse Fläche hinter einem Wort besteht zu 10&#8239;% aus der Farbe der Schrift, und der Hintergrund scheint durch. So passt sie überall. Ein Etikett in einer Statusfarbe hat dieselbe Fläche wie eine Notice dieser Art. Der gelbe Punkt ist in allen Modi gleich gelb.

Wer mehr Kontrast eingestellt hat, sieht um Etiketten und Punkte einen dünnen Rahmen, ebenso auf Papier und in den Kontrastmodi von Windows. Bei `.badge-emphasis-in-frame` und `.badge-important` ist er immer doppelt so breit. In den Kontrastmodi gibt es keine Flächen. Dort haben auch gefüllte Etiketten und die in Statusfarben den breiten Rahmen.

In den Kontrastmodi haben Schrift und Rahmen die Farbe von einfachem Text, auch in einem Link. In der Farbe eines Links sähe ein Wort mit Rahmen aus wie ein Button.

## Verhalten

- Passt das Badge nicht mehr in die Zeile, rückt es als Ganzes in die nächste. Der Name bleibt zusammen.
- Kommt etwas Neues an, während jemand auf der Seite ist, ändert sich die Zahl erst auf der nächsten Seite. So verrutscht beim Lesen nichts. In einer App darf sie sich sofort ändern, denn am Symbol verschiebt sie nichts.
- Hat jemand selbst etwas gelesen oder erledigt, sinkt die Zahl sofort. Auch nach „Zurück“ zeigt die Seite den neuen Stand. Sonst suchen Menschen nach etwas, was es gar nicht gibt.
- Ist nichts übrig, verschwinden Punkt und Komma. Ihr Platz bleibt bis zur nächsten Seite frei, damit die anderen Einträge stehen bleiben.
- „Neu“ verschwindet nach einer festen Zeit, zum Beispiel nach zwei Wochen wie auf den Websites der US-Gesundheitsbehörde (CDC 2023). Das Datum legst du schon beim Veröffentlichen fest. Sonst ist bald alles neu.

## Barrierefreiheit

### Name, Rolle und Zustand

- Das Badge steht in demselben Element wie der Name, also im Link oder in der Überschrift. Viele Menschen mit Screenreader springen von Link zu Link oder von Überschrift zu Überschrift. Steht das Badge außerhalb, hören sie es dabei nicht.
- Einen Link lesen Screenreader am Stück vor: „Reparatur-Café, Abgesagt“. Bei einer Überschrift nennen manche erst den Namen und danach das Badge. Beides ist im Dezember 2026 mit Orca unter Linux geprüft, mit anderen Screenreadern noch nicht.
- Das unsichtbare Komma trennt Name und Badge beim Vorlesen und beim Kopieren.
- Eine Zahl allein sagt nichts. Hinter ihr steht deshalb ein verstecktes Wort: „3 neue“. Mit dem Namen des Links hört man „Nachrichten, 3 neue“. Vor dem Wort steht `&nbsp;`. Ein einfaches Leerzeichen lassen manche Browser dort weg, und es klingt wie „3neue“.
- Ein Badge hat keine Rolle, und `aria-label` ist an einem `<span>` nicht erlaubt (W3C 2023). Was man hören soll, steht deshalb als Text darin.
- Kommt etwas Neues an, wird das nicht angesagt. Eine Ansage würde beim Lesen stören. Muss jemand sofort davon wissen, nimmst du eine Notice.
- Hat jemand selbst etwas erledigt, sagt ein Statusbereich (`role="status"`), was noch offen ist: „Erledigt. Noch 11 offene Aufgaben.“ Sagt eine Notice das schon, genügt sie.
- Die Farbe trägt nie allein eine Bedeutung. Das Wort oder die Zahl sagt alles.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Wort auf dem Etikett, auf der Seite | hell | 11,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf dem Etikett, auf der Seite | dunkel | 10,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf dem Etikett, auf dem ruhigen Band | hell | 9,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf dem Etikett, auf dem ruhigen Band | dunkel | 8,5&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf dem Etikett, auf dem betonten Band | hell | 8,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf dem Etikett, auf dem betonten Band | dunkel | 10,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf einem gefüllten Etikett: `neutral-0` auf `anthracite` | hell | 13,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf einem gefüllten Etikett: `neutral-950` auf `gray-light` | dunkel | 13,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf einem Etikett in Statusfarben, mindestens | hell | 11,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Wort auf einem Etikett in Statusfarben, mindestens | dunkel | 10,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl auf Gelb: `anthracite` auf `yellow` | hell | 10,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl auf Gelb: `neutral-950` auf `yellow` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl im leisen Punkt: `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zahl im leisen Punkt: `neutral-950` auf `neutral-50` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

Die blasse Fläche hinter einem Wort hebt sich nur leicht von ihrem Hintergrund ab, und Gelb ist für manche Menschen auf Weiß kaum zu sehen. Beides stört nicht, denn das Wort oder die Zahl bleibt gut lesbar.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.12 Textabstand, 2.4.9 Linkzweck (reiner Link), 2.5.3 Beschriftung im Namen, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Ein Wort genügt, mehr als zwei sind es nie.
- Nimm ein Wort, das den Eintrag beschreibt: „Ausgebucht“, „Verschoben“, „Neu“. Ein Verb wie „Buchen“ klingt nach einem Button.
- Nur der erste Buchstabe ist groß. Text in Großbuchstaben kann schwerer zu lesen sein (GOV.UK 2026).
- Für dieselbe Sache steht überall dasselbe Wort, also immer „Ausgebucht“ und nie „Voll“.
- Ein Eintrag hat höchstens ein Badge. Treffen zwei zu, nimmst du das wichtigere.
- Warum etwas ausfällt und wie es weitergeht, steht auf der Seite des Eintrags.

## So und nicht so

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">So</p><p><strong>Reparatur-Café<span class="badge-separator">, </span><span class="badge badge-emphasis">Abgesagt</span></strong><br>Samstag, 17.&nbsp;April, 14&nbsp;Uhr</p></div><div class="demo-column stack"><p class="example-side-title">Nicht so</p><p><strong>Reparatur-Café<span class="badge-separator">, </span><span class="badge">Neu!</span><span class="badge-separator">, </span><span class="badge">Abgesagt</span></strong><br>Samstag, 17.&nbsp;April, 14&nbsp;Uhr</p></div></div></div><figcaption class="example-caption">Bei „So“ steht nur das Wichtigste. Bei „Nicht so“ steht „Neu!“ noch vor der Absage, und „Abgesagt“ fällt kaum auf.</figcaption></figure>

| So | Nicht so |
| --- | --- |
| „Abgesagt“ hinter dem einen Termin, der ausfällt | „Findet statt“ hinter allen anderen |
| „Neu“ für zwei Wochen | „Neu“ noch nach einem halben Jahr |
| Eine Zahl, die sagt, wie viele Nachrichten ungelesen sind | Ein roter Punkt ohne Zahl |
| Ein Badge im Link, direkt hinter dem Namen | Ein Badge am Ende der Zeile, neben dem Link |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse | Wirkung |
| --- | --- |
| `.badge` | Ein leises Etikett mit einem Wort |
| `.badge-emphasis` | Zusammen mit `.badge`: ein betontes Etikett mit einer Leiste am Anfang |
| `.badge-emphasis-in-frame` | Stattdessen: betont mit einem kräftigen Rahmen |
| `.badge-emphasis-filled` | Stattdessen: betont mit einer dunklen Fläche, im dunklen Modus mit einer hellen |
| `.badge-error`, `.badge-warning`, `.badge-info`, `.badge-success`, `.badge-important` | Stattdessen: betont in den Farben der Notice dieser Art |
| `.badge-square` | Zusammen mit jeder dieser Klassen: ein Etikett mit Ecken |
| `.badge-count` | Ein gelber Punkt mit einer Zahl |
| `.badge-count-quiet` | Zusammen mit `.badge-count`: ein dunkelblauer Punkt, im dunklen Modus ein weißer |
| `.badge-separator` | Das unsichtbare Komma mit seinem Leerzeichen, zwischen Name und Badge |

Ein Badge braucht kein Skript.

Vor dem Komma steht kein Leerzeichen und kein Zeilenumbruch. Sonst reicht die Linie unter dem Link bis an das Badge. Deshalb stehen die Zeilenumbrüche in diesen Beispielen innerhalb der Tags:

```html
<ul class="link-list" role="list">
  <li>
    <a href="/termine/lesekreis">Lesekreis</a>
  </li>
  <li>
    <a href="/termine/reparatur-cafe">Reparatur-Café<span
      class="badge-separator">, </span><span
      class="badge badge-emphasis">Abgesagt</span></a>
  </li>
</ul>
```

Ist nichts neu und nichts offen, lässt du Komma und Badge weg. So sieht eine Zahl in einer Navigation aus:

```html
<a href="/nachrichten">Nachrichten<span
  class="badge-separator">, </span><span
  class="badge-count">3<span
  class="visually-hidden">&nbsp;neue</span></span></a>
```

Ist alles gelesen oder erledigt, während jemand auf der Seite ist, leert dein Skript den Punkt, zum Beispiel mit `replaceChildren()`. Ist `.badge-count` ganz leer, sieht und hört man weder Punkt noch Komma, und ihr Platz bleibt frei.

Allein in der Zelle einer Tabelle, ohne Komma:

```html
<td role="cell" data-label="Status">
  <span class="badge">Ausgebucht</span>
</td>
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

`DbfBadge` und `DbfBadgeCount` schreiben das Komma selbst. Auch vor ihnen steht kein Leerzeichen und kein Zeilenumbruch.

### `DbfBadge`

```vue-html
<DbfLink to="/termine/reparatur-cafe">
  Reparatur-Café<DbfBadge
    type="emphasis"
  >Abgesagt</DbfBadge>
</DbfLink>
```

```ts
const {
  type = 'quiet',
  square = false,
  hideSeparator = false,
} = defineProps<{
  type?:
    | 'quiet'
    | 'emphasis'
    | 'emphasis-in-frame'
    | 'emphasis-filled'
    | 'error'
    | 'warning'
    | 'info'
    | 'success'
    | 'important'
  square?: boolean
  hideSeparator?: boolean
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `type` | Prop | `string` (die Werte oben) | `'quiet'` | Die Art des Etiketts. Jede außer `quiet` ergibt die Klasse mit ihrem Namen, `emphasis` also `.badge-emphasis`. |
| `square` | Prop | `boolean` | `false` | Mit `true` hat das Etikett Ecken. |
| `hideSeparator` | Prop | `boolean` | `false` | Lässt das Komma weg, für ein Badge allein in der Zelle einer Tabelle |
| `default` | Slot | – | – | Das Wort |

### `DbfBadgeCount`

```vue-html
<DbfNavigationLink to="/nachrichten">
  Nachrichten<DbfBadgeCount
    :count="unread"
    hidden-text="neue"
  />
</DbfNavigationLink>
```

```ts
const {
  count,
  hiddenText,
  quiet = false,
} = defineProps<{
  count: number
  hiddenText: string
  quiet?: boolean
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `count` | Prop | `number` | – | Pflicht. Die Zahl. Bei `0` zeigt die Komponente nichts, auch kein Komma. Sinkt sie erst auf der Seite auf `0`, bleibt ihr Platz frei. |
| `hiddenText` | Prop | `string` | – | Pflicht. Das versteckte Wort hinter der Zahl. Es passt zum Namen und zur Zahl: „Nachrichten, 3 neue“, aber „Termine, 1 neuer“. |
| `quiet` | Prop | `boolean` | `false` | Mit `true` ist der Punkt dunkelblau, im dunklen Modus weiß. |

## Schnittstelle: Jetpack Compose

```kotlin
enum class DbfBadgeType {
    Quiet, Emphasis, EmphasisInFrame, EmphasisFilled,
    Error, Warning, Info, Success, Important,
}

@Composable
fun DbfBadge(
    text: String,
    modifier: Modifier = Modifier,
    type: DbfBadgeType = DbfBadgeType.Quiet,
    square: Boolean = false,
)

@Composable
fun DbfBadgeCount(
    count: Int,
    countLabel: String,
    modifier: Modifier = Modifier,
    quiet: Boolean = false,
)
```

```kotlin
FlowRow(
    modifier = Modifier
        .semantics(mergeDescendants = true) {},
    horizontalArrangement = Arrangement.spacedBy(8.dp),
) {
    Text("Reparatur-Café")
    DbfBadge("Abgesagt", type = DbfBadgeType.Emphasis)
}
```

- `mergeDescendants` fasst Name und Badge zusammen. So liest TalkBack beides auf einmal vor. Auf einem Gerät ist das noch zu prüfen.
- Ist der Name eine Überschrift, steht `heading()` in den geschweiften Klammern: `semantics(mergeDescendants = true) { heading() }`.
- `FlowRow` stellt das Badge unter den Namen, sobald beide nebeneinander keinen Platz haben.
- `DbfBadge` ist ein `Text` auf einer eigenen Fläche. Das `Badge` von Material&nbsp;3 nimmst du dafür nicht, denn es hat die Farbe für Fehler, und seine Schrift ist nur 11&#8239;sp groß.
- `type` und `square` bedeuten dasselbe wie im Web, ebenso `quiet` beim Punkt mit einer Zahl. Eine App nimmt überall dieselbe Form und dieselbe Farbe.
- `countLabel` ist der ganze Satzteil, den TalkBack statt der Zahl vorliest: „3 neue“. Am besten bildet ihn `pluralStringResource()`, denn bei 1 ändert sich oft die Endung.
- Ist `count` `0`, erscheint kein Punkt.
- In der Navigationsleiste einer App gibst du die Zahl dem Bereich mit, ebenfalls als `count` und `countLabel` (siehe [Navigation in Jetpack Compose](/komponenten/navigation#schnittstelle-jetpack-compose)).

## Schnittstelle: SwiftUI

```swift
public enum DbfBadgeType {
    case quiet, emphasis, emphasisInFrame, emphasisFilled
    case error, warning, info, success, important
}

public struct DbfBadge: View {
    public init(
        _ text: LocalizedStringKey,
        type: DbfBadgeType = .quiet,
        isSquare: Bool = false
    )
}

public struct DbfBadgeCount: View {
    public init(
        _ count: Int,
        countLabel: LocalizedStringKey,
        isQuiet: Bool = false
    )
}
```

```swift
let name = Text("Reparatur-Café")
let badge = DbfBadge("Abgesagt", type: .emphasis)

ViewThatFits(in: .horizontal) {
    HStack(alignment: .firstTextBaseline, spacing: 8) {
        name
        badge
    }
    VStack(alignment: .leading, spacing: 4) {
        name
        badge
    }
}
.accessibilityElement(children: .combine)
```

- `.accessibilityElement(children: .combine)` fasst Name und Badge zusammen. So liest VoiceOver beides auf einmal vor. Auf einem Gerät ist das noch zu prüfen.
- Ist der Name eine Überschrift, kommt nach `.accessibilityElement(children: .combine)` noch `.accessibilityAddTraits(.isHeader)`.
- `ViewThatFits` stellt das Badge unter den Namen, sobald beide nebeneinander keinen Platz haben, etwa bei sehr großer Schrift.
- `type` und `isSquare` bedeuten dasselbe wie im Web, ebenso `isQuiet` beim Punkt mit einer Zahl. Eine App nimmt überall dieselbe Form und dieselbe Farbe.
- `countLabel` ist der ganze Satzteil, den VoiceOver statt der Zahl vorliest: „3 neue“. Für 1 legst du im <span lang="en">String Catalog</span> eine eigene Form an.
- Den Modifier `.badge()` von SwiftUI nimmst du nicht. In einer `List` setzt er das Wort ans Ende der Zeile, weit weg vom Namen.
- In der Tab-Leiste gibst du die Zahl dem Bereich mit, ebenfalls als `count` und `countLabel` (siehe [Navigation in SwiftUI](/komponenten/navigation#schnittstelle-swiftui)). iOS zeichnet sie dort von sich aus weiß auf Rot. Der Kontrast beträgt dabei nur 3,6&#8239;:&#8239;1, im dunklen Modus 3,4&#8239;:&#8239;1. Die Komponente nimmt deshalb dunkle Schrift auf Gelb. Auch das ist auf einem Gerät noch zu prüfen.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-tint-badge` | Anteil der Textfarbe an der Fläche hinter einem Wort, 0,1 |
| `--dbf-color-role-text` | Wort, Tönung seiner Fläche, Leiste und kräftiger Rahmen, Fläche eines gefüllten Etiketts |
| `--dbf-color-role-background` | Wort auf einem gefüllten Etikett, Zahl im leisen Punkt |
| `--dbf-color-role-warning`, `--dbf-color-role-warning-surface` und die der anderen Arten | Rahmen und Fläche eines Etiketts in Statusfarben |
| `--dbf-color-role-accent`, `--dbf-color-role-on-accent` | Punkt und die Zahl darin |
| `--dbf-color-role-heading` | Leiser Punkt |
| `--dbf-color-role-border` | Rahmen für Menschen, die mehr Kontrast eingestellt haben |
| `--dbf-color-role-border-control` | Rahmen auf Papier |
| `--dbf-border-accent` | Breite der Leiste, 4&#8239;px |
| `--dbf-border-control` | Stärke des kräftigen Rahmens, 2&#8239;px |
| `--dbf-border-hairline` | Stärke der übrigen Rahmen, 1&#8239;px |
| `--dbf-text-size-small` | Schriftgröße, 16&#8239;px |
| `--dbf-radius-dot` | Rundung des Punkts mit einer Zahl |

## Verwandte Komponenten

- [Notice](/komponenten/notice){lang=en} – sagt in einem ganzen Satz, was gerade wichtig ist
- [Callout](/komponenten/callout){lang=en} – erklärt etwas Neues direkt an seiner Stelle
- [Toggle Button](/komponenten/toggle-button){lang=en} – zum Filtern einer Liste
- [Navigation](/komponenten/navigation) – ihre Einträge können eine Zahl tragen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK (2026): [Tag](https://design-system.service.gov.uk/components/tag/){lang=en}. <span lang="en">GOV.UK Design System</span> – mehrere Teams sahen, dass manche Menschen Etiketten für Buttons hielten. Seitdem sind die Etiketten heller. Großbuchstaben haben sie auch nicht mehr.
- GOV.UK (2026): [Task list](https://design-system.service.gov.uk/components/task-list/){lang=en}. <span lang="en">GOV.UK Design System</span> – was erledigt ist, hat keine Fläche, damit das Offene auffällt.
- Bartoli und Benedetto (2022): [Driven by notifications](https://doi.org/10.1371/journal.pone.0270888){lang=en}. <span lang="en">PLOS ONE</span> – ein Bild mit 15 Apps, eine davon mit einer Zahl, ein einziger Klick. Der Versuch zeigt, dass eine Zahl auffällt. Ob sie hilft, zeigt er nicht.
- <span lang="en">Centers for Disease Control and Prevention</span> (CDC, 2023): [Badges](https://www.cdc.gov/wcms/4.0/cdc-wp/image-types/badges.html){lang=en}. <span lang="en">WCMS Template Feature Gallery</span> – ein solches Etikett steht zwei Wochen neben einem Link. Danach verschwindet es, und der Link bleibt.
- Apple (2026): [Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications){lang=en}. <span lang="en">Human Interface Guidelines</span> – eine Zahl am Symbol einer App sagt nur, wie viele Mitteilungen ungelesen sind. Sie verschwindet, sobald man alle geöffnet hat.
- Apple (2026): [Color](https://developer.apple.com/design/human-interface-guidelines/color){lang=en}. <span lang="en">Human Interface Guidelines</span> – die Werte des Rots, aus denen wir den Kontrast berechnet haben.
- W3C (2023): [Accessible Rich Internet Applications (WAI-ARIA) 1.2](https://www.w3.org/TR/wai-aria-1.2/#namefromprohibited){lang=en} – Rollen, die keinen Namen aus `aria-label` haben dürfen, darunter die eines `<span>`.
