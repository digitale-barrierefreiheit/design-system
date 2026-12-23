---
title: Accordion
description: Ein Accordion besteht aus mehreren Titeln. Unter jedem öffnet sich per Klick ein Bereich. Aussehen, Verhalten und Schnittstellen für Web, Vue, Android und iOS.
status: entwurf
platforms: [web, vue, compose, swiftui]
---

<script setup>
import { useTitlesThatStay } from '../.vitepress/theme/accordion-titles'

useTitlesThatStay()
</script>

# <span lang="en">Accordion</span>

<p class="lead">Ein Accordion besteht aus mehreren Titeln untereinander. Klickst du auf einen Titel, öffnet sich darunter ein Bereich mit Text. So siehst du auf einen Blick, worum es geht, und öffnest nur, was dich interessiert.</p>

Status: Entwurf. Aussehen und Schnittstelle können sich bis zur Prüfung durch den Verein noch ändern. Einige Regeln sind schon entschieden und tragen den Zusatz „(Entscheidung …)“. Die meisten anderen sind Vorschläge und tragen den Zusatz „(Vorschlag)“. Die Vorschläge stehen gesammelt in D&#8209;084.

<figure class="example"><div class="example-stage"><div class="stack"><h2 class="example-subsection-title">Fragen zu Videos</h2><div class="accordion"><details class="disclosure" name="beispiel-videos"><summary class="disclosure-title"><h3>Wem helfen Untertitel?</h3></summary><div class="disclosure-content"><p>Untertitel helfen Menschen, die gehörlos oder schwerhörig sind. Sie helfen auch allen, die ein Video ohne Ton ansehen, etwa in der Bahn.</p></div></details><details class="disclosure" name="beispiel-videos"><summary class="disclosure-title"><h3>Was ist eine Audiodeskription?</h3></summary><div class="disclosure-content"><p>Eine Stimme beschreibt in den Pausen zwischen den Dialogen, was im Bild zu sehen ist. So bekommen auch blinde Menschen mit, was passiert.</p></div></details><details class="disclosure" name="beispiel-videos"><summary class="disclosure-title"><h3>Was steht in einem Transkript?</h3></summary><div class="disclosure-content"><p>Ein Transkript enthält als Text, was im Video gesagt wird und was zu sehen ist. Du liest es in deinem eigenen Tempo.</p></div></details></div></div></div><figcaption class="example-caption">Ein Accordion mit drei Fragen und ihren Antworten.<span class="example-on-screen"> Öffne die Antwort, die dich interessiert.</span></figcaption></figure>

## Wann verwenden

- Nimm ein Accordion für mehrere Abschnitte, von denen die meisten Menschen nur einen oder zwei brauchen (Vorschlag). Häufige Fragen sind ein gutes Beispiel.
- Jeder Abschnitt ist für sich verständlich (Vorschlag).

## Wann nicht verwenden

- Brauchen die meisten fast alles, steht der Text offen auf der Seite, mit Überschriften (Vorschlag). Sonst müssen die meisten jeden Bereich einzeln öffnen, und manche übersehen etwas.
- Oft hilft eine Liste mit Links am Anfang der Seite mehr als ein Accordion. Sie führt zu den Abschnitten und versteckt nichts.
- Wichtiges, das alle wissen müssen, steht nie in einem Accordion (Vorschlag), etwa Kosten, Fristen und Warnungen.
- Fragen eines Formulars stehen nie in einem Accordion (Vorschlag). Sonst übersieht man leicht ein Feld oder eine Fehlermeldung.
- Für einen einzelnen Bereich nimmst du eine [Disclosure](/komponenten/disclosure).
- Für Anleitungen, die man der Reihe nach liest, nimmst du [Schritte](/digital/bausteine#schritte-steps).
- Für die Unterseiten einer Website hat die Navigation eigene [Gruppen zum Aufklappen](/komponenten/navigation#gruppen-zum-aufklappen).

## Anatomie

<figure class="example"><div class="example-stage"><div class="stack"><h3>Fragen zu Videos</h3><div class="accordion"><details class="disclosure" name="beispiel-anatomie"><summary class="disclosure-title"><h4>Wem helfen Untertitel?</h4></summary><div class="disclosure-content"><p>Untertitel helfen Menschen, die gehörlos oder schwerhörig sind.</p></div></details><details class="disclosure" name="beispiel-anatomie" open><summary class="disclosure-title"><h4>Was ist eine Audiodeskription?</h4></summary><div class="disclosure-content"><p>Eine Stimme beschreibt in den Pausen zwischen den Dialogen, was im Bild zu sehen ist.</p></div></details></div></div></div><figcaption class="example-caption">Eine Überschrift und darunter ein Accordion mit zwei Abschnitten.<span class="example-on-screen"> Der zweite ist offen.</span></figcaption></figure>

1. Überschrift: nennt das Thema aller Abschnitte. Sie steht über dem Accordion (Vorschlag) und gehört nicht zur Komponente.
2. Titel (<span lang="en">title</span>): eine Überschrift, die sagt, was der Bereich enthält. Deshalb hat der Titel die Farbe der Überschriften (Vorschlag).
3. Symbol (<span lang="en">icon</span>): „Aufklappen“ oder „Zuklappen“ (siehe [Anatomie der Disclosure](/komponenten/disclosure#anatomie)). Es steht direkt hinter dem letzten Wort, auf Wunsch am Ende der Zeile (Entscheidung D&#8209;084, siehe [Symbol hinter dem Titel oder am Ende der Zeile](#symbol-hinter-dem-titel-oder-am-ende-der-zeile)). Es hat die Farbe von Links (Vorschlag).
4. Bereich (<span lang="en">content</span>): der Text, den der Titel öffnet.
5. Linien (<span lang="en">lines</span>): stehen zwischen den Abschnitten, auch über dem ersten und unter dem letzten (Vorschlag).

Titel und Bereich zusammen nennen wir Abschnitt.

## Varianten

### Ein offener Bereich oder mehrere

Normalerweise ist höchstens ein Bereich offen (Entscheidung D&#8209;084). Öffnet man einen anderen, schließt sich der bisher offene. So bleibt die Seite kurz, und die anderen Titel sind schnell zu erreichen.

Steht der bisher offene Bereich weiter oben, rückt beim Schließen alles darunter nach oben. War der Bereich lang, ist der angeklickte Titel danach nicht mehr im Fenster. Deshalb hält ein [Skript](#titel-an-seinem-platz-halten) den Titel an seinem Platz (Vorschlag). Den Sprung haben wir im Dezember 2026 gemessen, mit den Engines von Chrome, Firefox und Safari. Eine Engine ist der Teil des Browsers, der die Seiten darstellt.

Google und die <span lang="en">Nielsen Norman Group</span> raten dazu, mehrere offene Bereiche zu erlauben (siehe [Quellen](#quellen)). Auch das kannst du festlegen (Entscheidung D&#8209;084). Sinnvoll ist es, wenn mindestens einer dieser Punkte zutrifft (Vorschlag):

- Menschen wollen zwei Abschnitte vergleichen.
- Viele brauchen mehr als einen Abschnitt.

<figure class="example example-screen-only"><div class="example-stage"><div class="demo-columns"><div class="demo-column stack"><h4>Nur einer offen</h4><div class="accordion"><details class="disclosure" name="beispiel-nur-einer"><summary class="disclosure-title"><h5>Untertitel</h5></summary><div class="disclosure-content"><p>Text zum Mitlesen</p></div></details><details class="disclosure" name="beispiel-nur-einer" open><summary class="disclosure-title"><h5>Audiodeskription</h5></summary><div class="disclosure-content"><p>Beschreibung zum Hören</p></div></details><details class="disclosure" name="beispiel-nur-einer"><summary class="disclosure-title"><h5>Transkript</h5></summary><div class="disclosure-content"><p>Alles zum Nachlesen</p></div></details></div></div><div class="demo-column stack"><h4>Mehrere offen</h4><div class="accordion"><details class="disclosure" open><summary class="disclosure-title"><h5>Untertitel</h5></summary><div class="disclosure-content"><p>Text zum Mitlesen</p></div></details><details class="disclosure" open><summary class="disclosure-title"><h5>Audiodeskription</h5></summary><div class="disclosure-content"><p>Beschreibung zum Hören</p></div></details><details class="disclosure"><summary class="disclosure-title"><h5>Transkript</h5></summary><div class="disclosure-content"><p>Alles zum Nachlesen</p></div></details></div></div></div></div><figcaption class="example-caption">Zweimal dieselben Abschnitte. Öffne in beiden Accordions das Transkript und vergleiche, was mit den anderen Bereichen passiert.</figcaption></figure>

Im HTML tragen alle Abschnitte eines Accordions denselben Namen (Attribut `name`). Jedes Accordion einer Seite braucht einen eigenen. Dürfen mehrere Bereiche offen sein, lässt du das Attribut weg. Chrome und Edge verstehen es ab Version&nbsp;120, Firefox ab Version&nbsp;130 und Safari ab Version&nbsp;17.2. In älteren Browsern bleiben mehrere Bereiche offen.

### Symbol hinter dem Titel oder am Ende der Zeile

Das Symbol steht normalerweise direkt hinter dem letzten Wort des Titels (Entscheidung D&#8209;084). So sehen auch Menschen, die den Bildschirm stark vergrößern, dass sich dort etwas öffnen lässt.

Du kannst die Symbole auch ans Ende der Zeilen stellen (Entscheidung D&#8209;084). Dort stehen sie untereinander, und man sieht schnell, welcher Bereich offen ist. Wer den Bildschirm stark vergrößert, sieht in einer breiten Zeile dann aber oft nur die Wörter. Sinnvoll ist diese Form, wenn mindestens einer dieser Punkte zutrifft (Vorschlag):

- Menschen kennen dieselben Inhalte aus unserer App. Dort stehen die Symbole immer am Ende der Zeile (Vorschlag).
- Das Accordion steht in einer schmalen Spalte. Dort ist der Weg vom Titel zum Symbol immer kurz.

<figure class="example example-screen-only"><div class="example-stage"><div class="demo-columns demo-columns-of-long-titles"><div class="demo-column stack"><h4>Hinter dem Titel</h4><div class="accordion"><details class="disclosure" name="beispiel-symbol-dahinter"><summary class="disclosure-title"><h5>Untertitel für gehörlose und schwerhörige Menschen</h5></summary><div class="disclosure-content"><p>Text zum Mitlesen</p></div></details><details class="disclosure" name="beispiel-symbol-dahinter" open><summary class="disclosure-title"><h5>Audiodeskription</h5></summary><div class="disclosure-content"><p>Beschreibung zum Hören</p></div></details><details class="disclosure" name="beispiel-symbol-dahinter"><summary class="disclosure-title"><h5>Transkript</h5></summary><div class="disclosure-content"><p>Alles zum Nachlesen</p></div></details></div></div><div class="demo-column stack"><h4>Am Ende der Zeile</h4><div class="accordion accordion-icons-at-end"><details class="disclosure" name="beispiel-symbol-am-ende"><summary class="disclosure-title"><h5>Untertitel für gehörlose und schwerhörige Menschen</h5></summary><div class="disclosure-content"><p>Text zum Mitlesen</p></div></details><details class="disclosure" name="beispiel-symbol-am-ende" open><summary class="disclosure-title"><h5>Audiodeskription</h5></summary><div class="disclosure-content"><p>Beschreibung zum Hören</p></div></details><details class="disclosure" name="beispiel-symbol-am-ende"><summary class="disclosure-title"><h5>Transkript</h5></summary><div class="disclosure-content"><p>Alles zum Nachlesen</p></div></details></div></div></div></div><figcaption class="example-caption">Zweimal dieselben Abschnitte. Ist wenig Platz, steht das Symbol in beiden Fällen hinter dem Titel.</figcaption></figure>

Sollen die Symbole am Ende der Zeilen stehen, gibst du dem Accordion die Zusatzklasse `.accordion-icons-at-end` (Vorschlag). Dann gilt:

- Bricht ein langer Titel um, steht das Symbol auf halber Höhe daneben (Vorschlag).
- Ist das Accordion schmaler als 18&#8239;rem, stehen die Symbole hinter den Titeln (Vorschlag). So haben lange Wörter mehr Platz. Das gilt etwa in einer sehr schmalen Spalte oder auf einem Smartphone mit doppelter Textgröße.
- Auf einer Website stehen die Symbole in allen Accordions an derselben Stelle (Vorschlag).

### Wo ein Accordion stehen darf

Ein Accordion steht auf dem Hintergrund der Seite oder auf einem Band, nicht in einer [Card](/komponenten/card) oder einer [Notice](/komponenten/notice) (Vorschlag). Auf einem Band passen sich die Farben von selbst an.

<figure class="example"><div class="example-stage"><div class="band band-calm"><div class="section page-content stack"><h4 class="example-section-title">Fragen zur Leichten Sprache</h4><div class="accordion"><details class="disclosure" name="beispiel-leichte-sprache" open><summary class="disclosure-title"><h5>Für wen ist Leichte Sprache?</h5></summary><div class="disclosure-content"><p>Für Menschen mit Lernschwierigkeiten, für Menschen mit Demenz und für alle, die Deutsch lernen oder nicht gut lesen können.</p></div></details><details class="disclosure" name="beispiel-leichte-sprache"><summary class="disclosure-title"><h5>Wer prüft einen Text in Leichter Sprache?</h5></summary><div class="disclosure-content"><p>Menschen mit Lernschwierigkeiten lesen ihn und sagen, was sie nicht verstehen.</p></div></details></div></div></div></div><figcaption class="example-caption">Ein Accordion auf dem ruhigen Band.<span class="example-in-contrast-theme"> Im Kontrastmodus entfällt die Fläche.</span><span class="example-on-paper"> Auf Papier ist das Band weiß.</span></figcaption></figure>

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Trefferfläche | die ganze Zeile, mindestens 52&#8239;px hoch (Vorschlag), mit geraden Ecken (Entscheidung D&#8209;064) |
| Titel | 18&#8239;px in Semibold, so groß wie der Text der Seite |
| Symbol | so groß wie bei einer Disclosure (siehe [Größen und Abstände der Disclosure](/komponenten/disclosure#größen-und-abstände)), 6&#8239;px hinter dem letzten Wort. Steht es am Ende der Zeile, endet es genau dort, wo die Linien enden (Vorschlag). |
| Linien | 1&#8239;px |
| Abstand zwischen einem Bereich und der Linie darunter | 24&#8239;px |
| Breite | höchstens die Lesebreite, etwa 70 Zeichen |

Alles wächst mit der Schrift, nur die Linien bleiben 1&#8239;px stark. Ein langer Titel bricht um.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Geschlossen | Nur der Titel ist zu sehen, mit dem Symbol „Aufklappen“. |
| Offen | Der Bereich steht unter dem Titel, das Symbol zeigt „Zuklappen“. |
| Zeiger darüber | Bei Geräten mit Maus bekommt die ganze Zeile einen Hauch der Linkfarbe, 8&#8239;% (Vorschlag). Der Titel behält seine Farbe (Vorschlag). |
| Fokus | Der Fokusrahmen um die ganze Zeile |
| Nicht verfügbar, schreibgeschützt | Gibt es nicht (Vorschlag). Ein Accordion zeigt Text, den alle lesen dürfen. |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><div class="accordion"><details class="disclosure"><summary class="disclosure-title"><h4>Wem helfen Untertitel?</h4></summary><div class="disclosure-content"><p>Menschen, die gehörlos oder schwerhörig sind.</p></div></details><details class="disclosure"><summary class="disclosure-title demo-pointer"><h4>Was ist eine Audiodeskription?</h4></summary><div class="disclosure-content"><p>Eine Stimme, die das Bild beschreibt.</p></div></details><details class="disclosure"><summary class="disclosure-title demo-focus"><h4>Was steht in einem Transkript?</h4></summary><div class="disclosure-content"><p>Alles, was gesagt wird und zu sehen ist.</p></div></details></div></div><figcaption class="example-caption">Der zweite Titel sieht aus wie unter dem Mauszeiger, der dritte zeigt den Fokusrahmen.<span class="example-in-contrast-theme"> Im Kontrastmodus hat auch der zweite einen Rahmen.</span></figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind die Titel fast weiß (Neutral 50) und die Symbole hellblau (Blau 300).

In den Kontrastmodi von Windows haben Titel und Symbol die Systemfarbe für Links (Vorschlag), denn ein Klick darauf bewirkt etwas. Unter dem Zeiger steht um die Zeile ein Rahmen von 2&#8239;px in der Hervorhebungsfarbe (Vorschlag).

Hat jemand auf dem Gerät mehr Kontrast eingestellt, sind die Linien so deutlich wie der Rahmen eines Text Fields (Vorschlag).

Auf Papier sind alle Bereiche offen, und die Symbole fehlen (Vorschlag). Welche Browser das können, steht unter [Disclosure auf Papier](/komponenten/disclosure#dunkler-modus-kontrastmodi-und-druck).

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den nächsten Titel. Ist ein Bereich offen, kommen vorher seine Links und Bedienelemente. |
| Eingabetaste oder Leertaste | Öffnet den Bereich oder schließt ihn. Der Fokus bleibt auf dem Titel. |

- Öffnet sich ein Bereich, schließt sich normalerweise der bisher offene (Entscheidung D&#8209;084, siehe [Ein offener Bereich oder mehrere](#ein-offener-bereich-oder-mehrere)).
- Die Pfeiltasten springen nicht von Titel zu Titel (Vorschlag). Mit ihnen scrollt man die Seite, und das soll auch in einem Accordion so bleiben.
- Wenn die Seite lädt, sind alle Bereiche geschlossen (Vorschlag).
- Ein Bereich ist sofort da, ohne Bewegung (Vorschlag).
- Führt ein Link zu einem geschlossenen Bereich, öffnet der Browser ihn selbst. So kann man einzelne Antworten verlinken. Was du dafür brauchst, steht bei den [CSS-Klassen der Disclosure](/komponenten/disclosure#schnittstelle-css-klassen).
- Auch die Suche des Browsers öffnet einen geschlossenen Bereich (siehe [Verhalten der Disclosure](/komponenten/disclosure#verhalten)).

## Barrierefreiheit

### Name, Rolle und Zustand

- Jeder Abschnitt ist im HTML ein `<details>`. Er funktioniert ohne Skript, und Screenreader erfahren, ob er offen ist.
- Jeder Titel enthält eine Überschrift, und zwar eine Ebene tiefer als die über dem Accordion (Vorschlag). NVDA und die Sprachausgabe von Windows behandeln sie nach einem Bericht von 2020 als Überschrift, VoiceOver nach einem Bericht vom Januar 2026. Auf Geräten ist das noch zu prüfen.
- JAWS und TalkBack nennen die Überschrift im Titel nicht. Für diese Screenreader ist der Titel nur ein Button, der etwas öffnet. Deshalb braucht jedes Accordion eine eigene Überschrift darüber (Vorschlag).
- Google rät aus demselben Grund ganz von Überschriften im Titel ab. Wir nehmen sie trotzdem (Vorschlag), denn mit NVDA und VoiceOver führen sie zu den einzelnen Abschnitten.
- Was Menschen über die Liste der Überschriften finden sollen, gehört nicht in ein Accordion (Vorschlag). Lass es offen auf der Seite stehen.
- Der Titel enthält keinen Link und kein anderes Bedienelement (Vorschlag).
- Schließt sich ein Bereich von selbst, bleibt der Fokus auf dem Titel, mit dem man gerade einen anderen Bereich geöffnet hat. Am Titel des geschlossenen Bereichs erfahren Screenreader den neuen Zustand.

### Zielgröße

Die ganze Zeile ist die Trefferfläche (Vorschlag), mindestens 52&#8239;px hoch (Erfolgskriterium 2.5.5).

Zwischen zwei Zeilen liegt nur die Linie, ohne die 8&#8239;px Abstand aus [Prinzip&nbsp;5](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand) (Vorschlag). Das ist vertretbar, denn eine Zeile ist hoch und breit. Wer trotzdem die falsche trifft, schließt den Bereich mit einem zweiten Klick wieder.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Titel `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Titel `neutral-50` auf `neutral-950` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Symbol `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Symbol `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Unter dem Zeiger: Titel auf der getönten Zeile | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Unter dem Zeiger: Titel auf der getönten Zeile | dunkel | 14,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem ruhigen Band: Titel `blue-800` auf `blue-75` | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem ruhigen Band: Titel `neutral-50` auf `neutral-900` | dunkel | 13,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem betonten Band: Weiß `neutral-0` auf `blue-800` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Auf dem betonten Band: Weiß `neutral-0` auf `blue-900` | dunkel | 14,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

Die Symbole haben auf den Bändern dieselben Kontraste wie bei einer Disclosure (siehe [Kontraste der Disclosure](/komponenten/disclosure#kontraste)).

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.10 Abschnittsüberschriften, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Der Titel sagt, was der Bereich enthält, in wenigen Wörtern (Vorschlag). Er hat höchstens 75 Zeichen (Vorschlag). Ein längerer Titel ist auf einem Smartphone nicht ganz zu sehen, wenn man über einen Link zum Bereich darunter kommt.
- Alle Titel sind gleich gebaut (Vorschlag): entweder lauter Fragen oder lauter Stichwörter.
- Zuerst kommt, was die meisten suchen (Vorschlag).
- In einem Bereich stehen kurze Absätze, Listen und Links, aber kein weiteres Accordion und keine Disclosure (Vorschlag).
- Findest du keinen klaren Titel, ist oft der Text falsch aufgeteilt. Ordne ihn dann neu.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Häufige Fragen, von denen die meisten Menschen nur eine oder zwei brauchen (Vorschlag) | Eine Anleitung, die alle ganz lesen müssen |
| Der Mitgliedsbeitrag offen auf der Seite (Vorschlag) | Der Mitgliedsbeitrag, versteckt unter „Weitere Informationen“ |
| Eine Überschrift über dem Accordion (Vorschlag) | Ein Accordion ohne Überschrift, mitten im Text |
| Die ganze Zeile öffnet den Bereich (Vorschlag) | Nur das kleine Symbol am Ende der Zeile öffnet ihn |
| Der angeklickte Titel bleibt an seinem Platz, wenn sich darüber ein Bereich schließt (Vorschlag) | Die Seite springt, weil sich ein anderer Bereich von selbst schließt |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.accordion` | Auf einem `<div>` um die Abschnitte: macht aus ihnen Zeilen zwischen Linien. |
| `.disclosure`, `.disclosure-title`, `.disclosure-content` | Ein Abschnitt, sein Titel und sein Bereich (siehe [CSS-Klassen der Disclosure](/komponenten/disclosure#schnittstelle-css-klassen)) |
| `<h2>` bis `<h6>` im Titel | Die Überschrift des Abschnitts. Sie sieht aus wie der Titel, egal welche Ebene sie hat. |
| `.accordion-icons-at-end` (Vorschlag) | Zusatz an `.accordion`: Die Symbole stehen am Ende der Zeilen. |
| `name` | Derselbe Wert auf jedem `<details>` eines Accordions: Höchstens ein Bereich ist offen. Ohne `name` dürfen mehrere offen sein. |

```html
<h2>Fragen zu Videos</h2>
<div class="accordion">
  <details class="disclosure" name="videos">
    <summary class="disclosure-title">
      <h3>Wem helfen Untertitel?</h3></summary>
    <div class="disclosure-content">
      <p>
        Untertitel helfen Menschen, die gehörlos oder
        schwerhörig sind.
      </p>
    </div>
  </details>
  <details class="disclosure" name="videos">
    <summary class="disclosure-title">
      <h3>Was ist eine Audiodeskription?</h3></summary>
    <div class="disclosure-content">
      <p>
        Eine Stimme beschreibt in den Pausen zwischen
        den Dialogen, was im Bild zu sehen ist.
      </p>
    </div>
  </details>
</div>
```

Wie bei der Disclosure steht vor `</summary>` kein Leerzeichen und kein Zeilenumbruch.

### Titel an seinem Platz halten

Öffnet man einen Bereich, schließt sich oft einer weiter oben. Auf Websites ohne Vue hält das folgende Skript den angeklickten Titel dann an seinem Platz im Fenster (Vorschlag). Es gilt für jedes Accordion, dessen Abschnitte ein `name` haben, auch in einem Dialog oder in einer Spalte, die für sich scrollt.

```js
// Scrollt um den Titel herum, bis er wieder an seinem Platz
// steht: einen Dialog, eine Spalte oder die ganze Seite.
function putBack(title, top) {
  const moved = () => title.getBoundingClientRect().top - top
  let box = title.parentElement
  while (box && Math.abs(moved()) >= 1) {
    const before = moved()
    const { scrollTop } = box
    if (getComputedStyle(box).overflowY !== 'hidden') {
      box.scrollBy({ top: before, behavior: 'instant' })
    }
    // Hilft das nicht, etwa auf der Seite hinter einem
    // Dialog, bleibt dort alles, wie es war.
    if (Math.abs(moved() - before) < 1) {
      box.scrollTo({ top: scrollTop, behavior: 'instant' })
    }
    box = box.parentElement
  }
}

document.addEventListener('click', (event) => {
  const title = event.target.closest?.(
    '.accordion > [name] > .disclosure-title',
  )
  if (!title) return
  const { top } = title.getBoundingClientRect()
  requestAnimationFrame(() => {
    putBack(title, top)
    // Lässt er sich nicht dort halten, kommt er wenigstens
    // in den Ausschnitt, den man gerade sieht.
    const place = title.getBoundingClientRect()
    const { offsetTop, height } = window.visualViewport
    const isAbove = place.top < offsetTop
    const isBelow = place.bottom > offsetTop + height
    if (isAbove || isBelow) {
      title.scrollIntoView({
        block: 'nearest',
        behavior: 'instant',
      })
    }
  })
})
```

Steht ein Accordion weit oben, lässt sich die Seite oder der Dialog dafür manchmal nicht weit genug scrollen. Dann rückt der Titel nach oben, bleibt aber sichtbar.

Ohne JavaScript bleibt der Sprung. Sind die Bereiche lang und muss die Seite auch ohne JavaScript gut funktionieren, erlaubst du deshalb mehrere offene Bereiche (Vorschlag).

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue, Jetpack Compose und SwiftUI beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfAccordion`

```vue-html
<h2>Fragen zu Videos</h2>
<DbfAccordion :heading-level="3">
  <DbfDisclosure title="Wem helfen Untertitel?">
    <p>
      Untertitel helfen Menschen, die gehörlos oder
      schwerhörig sind.
    </p>
  </DbfDisclosure>
  <DbfDisclosure title="Was ist eine Audiodeskription?">
    <p>
      Eine Stimme beschreibt in den Pausen zwischen den
      Dialogen, was im Bild zu sehen ist.
    </p>
  </DbfDisclosure>
</DbfAccordion>
```

```ts
const {
  headingLevel,
  multiple = false,
  iconsAtEnd = false,
} = defineProps<{
  headingLevel: 2 | 3 | 4
  multiple?: boolean
  iconsAtEnd?: boolean
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `headingLevel` | Prop | `2 \| 3 \| 4` | – | Pflicht. Die Ebene der Überschriften in den Titeln, eine tiefer als die Überschrift über dem Accordion (Vorschlag), nach einer `<h2>` also `3` |
| `multiple` | Prop | `boolean` | `false` | Mit `true` dürfen mehrere Bereiche gleichzeitig offen sein (Entscheidung D&#8209;084). Sonst gibt die Komponente allen Abschnitten denselben `name`, und höchstens ein Bereich ist offen. |
| `iconsAtEnd` | Prop | `boolean` | `false` | Mit `true` stehen die Symbole am Ende der Zeilen (Entscheidung D&#8209;084). |
| `default` | Slot | – | – | Zwei oder mehr [`DbfDisclosure` in Vue](/komponenten/disclosure#schnittstelle-vue-und-nuxt) |

Schließt sich ein Bereich weiter oben, hält die Komponente den angeklickten Titel an seinem Platz im Fenster (Vorschlag). Das Skript für [Websites ohne Vue](#titel-an-seinem-platz-halten) macht es ebenso.

## Schnittstelle: Jetpack Compose

```kotlin
@Composable
fun DbfAccordion(
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
)
```

```kotlin
var openQuestion by rememberSaveable {
    mutableStateOf<String?>(null)
}

DbfAccordion {
    questions.forEach { question ->
        DbfDisclosure(
            expanded = question.id == openQuestion,
            onExpandedChange = { isOpen ->
                openQuestion = if (isOpen) question.id else null
            },
            title = question.title,
        ) {
            Text(question.answer)
        }
    }
}
```

- `DbfAccordion` ist eine `Column`. Sie zeichnet die Linien über, zwischen und unter den Abschnitten (`HorizontalDivider` in der Farbe `border`).
- In einem `DbfAccordion` ist der Titel einer [`DbfDisclosure` in Jetpack Compose](/komponenten/disclosure#schnittstelle-jetpack-compose) auch eine Überschrift (Vorschlag), gesetzt mit `Modifier.semantics { heading() }`. TalkBack kennt in Apps beides zugleich: den Button und die Überschrift. Wie es das ansagt, ist auf einem Gerät noch zu prüfen.
- Der Titel steht in der Farbe `heading`, das Symbol in der Farbe `link` (Vorschlag), auf Bändern in den Farben der Fläche (`LocalDbfSurface`).
- Auch in einer App ist normalerweise höchstens ein Bereich offen (Vorschlag). Welcher das ist, merkt sich die App (Vorschlag). Dürfen mehrere offen sein, merkt sie sich alle offenen Bereiche.
- Schließt sich ein Bereich weiter oben, bleibt der angetippte Titel im Fenster (Vorschlag).

## Schnittstelle: SwiftUI

```swift
public struct DbfAccordion<Content: View>: View {
    public init(
        allowsMultiple: Bool = false,
        @ViewBuilder content: () -> Content
    )
}
```

```swift
DbfAccordion {
    DbfDisclosure("Wem helfen Untertitel?") {
        Text("Menschen, die gehörlos oder schwerhörig sind.")
    }
    DbfDisclosure("Was ist eine Audiodeskription?") {
        Text("Eine Stimme beschreibt, was im Bild zu sehen ist.")
    }
}
```

- `DbfAccordion` ist ein `VStack` mit Linien von 1&#8239;pt in der Farbe `border` über, zwischen und unter den Abschnitten.
- Der Titel jeder [`DbfDisclosure` in SwiftUI](/komponenten/disclosure#schnittstelle-swiftui) bekommt darin das Merkmal `.isHeader` (Vorschlag). So findet VoiceOver ihn auch im Rotor unter den Überschriften.
- Der Titel steht in der Farbe `heading`, das Symbol in der Farbe `link` (Vorschlag).
- Öffnet man einen Bereich, schließt `DbfAccordion` den bisher offenen (Vorschlag). Mit `allowsMultiple: true` dürfen mehrere offen sein (Vorschlag).
- Schließt sich ein Bereich weiter oben, bleibt der angetippte Titel im Fenster (Vorschlag).
- In einer `List` nimmst du statt des Accordions `DisclosureGroup` in den Zeilen der Liste.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-heading` | Titel |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Symbol, auch unter dem Zeiger |
| `--dbf-tint-hover` | Anteil der Linkfarbe, 0,08, in der Zeile unter dem Zeiger |
| `--dbf-color-role-border`, `--dbf-color-role-border-control` | Linien, die zweite Farbe bei mehr Kontrast im System |
| `--dbf-target-web`; in Compose `DbfTokens.Sizes.targetAndroid` (48&#8239;dp), in SwiftUI `DbfTokens.Sizes.targetIos` (44&#8239;pt) | Grundlage für die Höhe der Zeile |
| `--dbf-text-measure-reading` | Größte Breite |
| `--dbf-container-accordion-icons` | Breite des Accordions, ab der die Symbole auf Wunsch am Ende der Zeilen stehen, 18&#8239;rem |
| `--dbf-icon-scale-default`, `icon-expand`, `icon-collapse` | Größe und Form der Symbole |

## Verwandte Komponenten

- [Disclosure](/komponenten/disclosure){lang=en} – für einen einzelnen Bereich
- [Schritte](/digital/bausteine#schritte-steps) – für Anleitungen, die man der Reihe nach liest
- Tabs – zeigen einen von mehreren Abschnitten an derselben Stelle (geplant)
- [Navigation](/komponenten/navigation) – mit eigenen Gruppen zum Aufklappen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Accordion](https://design-system.service.gov.uk/components/accordion/){lang=en} – nur, wenn es Menschen nachweislich hilft; Überschriften oder eine Liste mit Links sind oft besser.
- Wang (2023): [Accordions on Desktop: When and How to Use](https://www.nngroup.com/articles/accordions-on-desktop/){lang=en}. <span lang="en">Nielsen Norman Group</span> – rät, mehrere offene Bereiche zu erlauben; was man verbirgt, wird leicht übersehen.
- Google (2026): [Modern Web Guidance: Accordion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/accordion){lang=en}. <span lang="en">Chrome for Developers</span> – rät davon ab, nur einen offenen Bereich zu erlauben; rät auch von Überschriften im Titel ab, weil JAWS und TalkBack sie verschweigen.
- Freedom Scientific (2018): [Details / summary: Heading within Summary missing from Headings list](https://github.com/FreedomScientific/standards-support/issues/105){lang=en}. Fehlerbericht zu JAWS, mit dem Vergleich zu NVDA und zur Sprachausgabe von Windows vom Mai 2020.
- W3C (2021): [summary element role mapping](https://github.com/w3c/html-aam/issues/345){lang=en}. Diskussion, mit einem Bericht über VoiceOver vom Januar 2026.
- Roselli (2023): [Progressively Enhanced HTML Accordion](https://adrianroselli.com/2023/08/progressively-enhanced-html-accordion.html){lang=en} – nennt es nur dann ein Accordion, wenn höchstens ein Bereich offen sein kann.
- WHATWG (2026): [The details element](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element){lang=en}. <span lang="en">HTML Standard</span> – das Attribut `name` und wann es stört.
- Mozilla (2026): [`<details>`: The Details disclosure element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details){lang=en} – welche Browser das Attribut `name` kennen.
- W3C (2026): [Accordion Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
