---
title: Farben
description: Die Farben des Vereins – Markenfarben aus dem Logo, Abstufungen, Farbrollen für hell, dunkel und Druck, Kontraste, Status- und Diagrammfarben, Druckfarben.
---

<script setup>
import RoleSwatch from '../.vitepress/theme/components/RoleSwatch.vue'
</script>

# Farben

<p class="lead">Blau, Gelb und Anthrazit aus dem Logo tragen unseren Auftritt. Diese Seite zeigt, welche Farbe auf welcher Fläche lesbar bleibt – am Bildschirm und auf Papier.</p>

## Die Markenfarben

Alle Farben des Systems gehen von den fünf Farben des Logos aus. Die Kontrastwerte beziehen sich auf Weiß und auf Neutral 950 `#18191b`, den Hintergrund im dunklen Modus. Für Fließtext verlangen wir mindestens 7&#8239;:&#8239;1.

<ul class="swatches">
  <li class="swatch">
    <div class="swatch-color" style="background: var(--dbf-color-brand-blue)"></div>
    <div class="swatch-text">
      <p><strong>Blau</strong></p>
      <p><code>#1d71b8</code></p><p><code class="token-name"><span>--dbf-color-</span><span>brand-blue</span></code></p>
      <p>5,1&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>3,4&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p>
      <p>Flächen mit weißer Schrift, große Schrift, Symbole. Nie kleine Schrift auf hellem Grund.</p>
    </div>
  </li>
  <li class="swatch">
    <div class="swatch-color" style="background: var(--dbf-color-brand-yellow)"></div>
    <div class="swatch-text">
      <p><strong>Gelb</strong></p>
      <p><code>#fcea10</code></p><p><code class="token-name"><span>--dbf-color-</span><span>brand-yellow</span></code></p>
      <p>1,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>14,2&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p>
      <p>Kleine Akzente: Punkte, Markierung hinter dunkler Schrift, Fokusrahmen, Details auf dunklen Flächen.</p>
    </div>
  </li>
  <li class="swatch">
    <div class="swatch-color" style="background: var(--dbf-color-brand-anthracite)"></div>
    <div class="swatch-text">
      <p><strong>Anthrazit</strong></p>
      <p><code>#2f3033</code></p><p><code class="token-name"><span>--dbf-color-</span><span>brand-anthracite</span></code></p>
      <p>13,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,3&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p>
      <p>Fließtext auf hellem Grund, dunkle Flächen.</p>
    </div>
  </li>
  <li class="swatch">
    <div class="swatch-color" style="background: var(--dbf-color-brand-gray)"></div>
    <div class="swatch-text">
      <p><strong>Logo-Grau</strong></p>
      <p><code>#4a4a49</code></p><p><code class="token-name"><span>--dbf-color-</span><span>brand-gray</span></code></p>
      <p>8,9&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>2,0&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p>
      <p>Nur im Logo. Für Text und Linien nimmst du die neutrale Skala.</p>
    </div>
  </li>
  <li class="swatch">
    <div class="swatch-color" style="background: var(--dbf-color-brand-gray-light)"></div>
    <div class="swatch-text">
      <p><strong>Hellgrau</strong></p>
      <p><code>#e3e3e3</code></p><p><code class="token-name"><span>--dbf-color-</span><span>brand-gray-light</span></code></p>
      <p>1,3&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>13,7&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p>
      <p>Logo auf dunklem Grund, Fließtext im dunklen Modus.</p>
    </div>
  </li>
</ul>

Das Blau des Logos erreicht auf Weiß nur 5,1&#8239;:&#8239;1. Das genügt für große Schrift und Flächen, aber nicht für Fließtext und Links. Dafür gibt es das dunklere Blau 700 aus der Skala darunter.

## Abstufungen von Blau und Neutral

Blau hat zwölf Stufen von 50 (fast weiß) bis 950 (fast schwarz), Neutral hat dreizehn Stufen von 0 (Weiß) bis 950. Beide Skalen teilen sich dieselben Helligkeitsstufen. Darum hat dieselbe Stufe in beiden Farben fast denselben Kontrast:

- Stufen bis 400 sind hell. Darauf steht dunkle Schrift.
- Stufe 600 erreicht auf Weiß mindestens 4,5&#8239;:&#8239;1.
- Ab Stufe 700 erreicht jede Farbe auf Weiß mindestens 7&#8239;:&#8239;1.

Die Farben des Logos sind feste Punkte der Skalen: Blau ist Blau 600, Anthrazit ist Neutral 850. Das Neutral hat einen leicht kühlen Ton, passend zum Anthrazit. Das wärmere Logo-Grau gehört nur ins Logo.

### Blau

<ul class="swatches">
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-50)"></div><div class="swatch-text"><p><strong>Blau 50</strong></p><p><code>#edf7ff</code></p><p>1,1&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>16,2&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-75)"></div><div class="swatch-text"><p><strong>Blau 75</strong></p><p><code>#e8f3fc</code></p><p>1,1&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>15,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Das ruhige Band der Website</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-100)"></div><div class="swatch-text"><p><strong>Blau 100</strong></p><p><code>#daeeff</code></p><p>1,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>14,8&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-200)"></div><div class="swatch-text"><p><strong>Blau 200</strong></p><p><code>#b8dffe</code></p><p>1,4&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>12,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-300)"></div><div class="swatch-text"><p><strong>Blau 300</strong></p><p><code>#8cc4f0</code></p><p>1,9&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>9,4&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Links und Buttons im dunklen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-400)"></div><div class="swatch-text"><p><strong>Blau 400</strong></p><p><code>#60a3e6</code></p><p>2,7&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>6,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Das Blau der dunklen Logo-Fassung</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-500)"></div><div class="swatch-text"><p><strong>Blau 500</strong></p><p><code>#3887d0</code></p><p>3,8&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>4,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-600)"></div><div class="swatch-text"><p><strong>Blau 600</strong></p><p><code>#1d71b8</code></p><p>5,1&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>3,4&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Das Blau des Logos</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-700)"></div><div class="swatch-text"><p><strong>Blau 700</strong></p><p><code>#11558e</code></p><p>7,7&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>2,3&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Links und Buttons auf hellem Grund</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-800)"></div><div class="swatch-text"><p><strong>Blau 800</strong></p><p><code>#0d3f6b</code></p><p>10,8&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Marineblau: betontes Band, Überschriften</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-900)"></div><div class="swatch-text"><p><strong>Blau 900</strong></p><p><code>#0a2c4b</code></p><p>14,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,2&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Betontes Band im dunklen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-950)"></div><div class="swatch-text"><p><strong>Blau 950</strong></p><p><code>#061c31</code></p><p>17,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,0&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
</ul>

### Gedämpftes Blau für besuchte Links

Ein besuchter Link nimmt einen gedämpften Zwilling seines Blaus an: gleich hell, aber mit weniger als der Hälfte der Farbigkeit. So behält er den Kontrast eines neuen Links und sieht doch nicht grau aus wie Nebentext oder ein Bedienelement, das nicht verfügbar ist (Entscheidung D&#8209;066).

<ul class="swatches">
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-muted-200)"></div><div class="swatch-text"><p><strong>Blau 200 gedämpft</strong></p><p><code>#ccdbe9</code></p><p>1,4&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>12,5&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Besuchte Links im dunklen Modus mit mehr Kontrast (Vorschlag D&#8209;088)</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-muted-300)"></div><div class="swatch-text"><p><strong>Blau 300 gedämpft</strong></p><p><code>#aac0d3</code></p><p>1,9&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>9,4&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Besuchte Links im dunklen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-muted-700)"></div><div class="swatch-text"><p><strong>Blau 700 gedämpft</strong></p><p><code>#3f556b</code></p><p>7,7&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>2,3&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Besuchte Links auf hellem Grund</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-muted-800)"></div><div class="swatch-text"><p><strong>Blau 800 gedämpft</strong></p><p><code>#2b3f54</code></p><p>10,8&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Besuchte Links auf dem ruhigen Band und in Notices; mit mehr Kontrast stattdessen auf hellem Grund (Vorschlag D&#8209;088)</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-blue-muted-900)"></div><div class="swatch-text"><p><strong>Blau 900 gedämpft</strong></p><p><code>#1e2c3b</code></p><p>14,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,2&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Besuchte Links auf dem ruhigen Band und in Notices mit mehr Kontrast (Vorschlag D&#8209;088)</p></div></li>
</ul>

### Neutral

<ul class="swatches">
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-0)"></div><div class="swatch-text"><p><strong>Neutral 0</strong></p><p><code>#ffffff</code></p><p>1,0&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>17,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Hintergrund im hellen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-50)"></div><div class="swatch-text"><p><strong>Neutral 50</strong></p><p><code>#f4f5f7</code></p><p>1,1&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>16,1&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Überschriften im dunklen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-100)"></div><div class="swatch-text"><p><strong>Neutral 100</strong></p><p><code>#eaebed</code></p><p>1,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>14,7&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-200)"></div><div class="swatch-text"><p><strong>Neutral 200</strong></p><p><code>#d7d9dc</code></p><p>1,4&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>12,4&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-300)"></div><div class="swatch-text"><p><strong>Neutral 300</strong></p><p><code>#bcbec1</code></p><p>1,9&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>9,4&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Trennlinien hell, Nebentext dunkel</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-400)"></div><div class="swatch-text"><p><strong>Neutral 400</strong></p><p><code>#9d9ea2</code></p><p>2,7&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>6,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Rahmen von Eingabefeldern im dunklen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-500)"></div><div class="swatch-text"><p><strong>Neutral 500</strong></p><p><code>#818387</code></p><p>3,8&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>4,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-600)"></div><div class="swatch-text"><p><strong>Neutral 600</strong></p><p><code>#6c6e71</code></p><p>5,1&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>3,4&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Rahmen von Eingabefeldern im hellen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-700)"></div><div class="swatch-text"><p><strong>Neutral 700</strong></p><p><code>#515356</code></p><p>7,7&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>2,3&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Nebentext hell, Trennlinien dunkel</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-800)"></div><div class="swatch-text"><p><strong>Neutral 800</strong></p><p><code>#3c3d41</code></p><p>10,8&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,6&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-850)"></div><div class="swatch-text"><p><strong>Neutral 850</strong></p><p><code>#2f3033</code></p><p>13,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,3&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Das Anthrazit des Logos</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-900)"></div><div class="swatch-text"><p><strong>Neutral 900</strong></p><p><code>#292b2e</code></p><p>14,2&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,2&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Ruhiges Band im dunklen Modus</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-neutral-950)"></div><div class="swatch-text"><p><strong>Neutral 950</strong></p><p><code>#18191b</code></p><p>17,6&#8239;:&#8239;1 zu&nbsp;Weiß</p><p>1,0&#8239;:&#8239;1 zu&nbsp;Neutral&nbsp;950</p><p>Fast-Schwarz: Hintergrund im dunklen Modus, nie reines Schwarz</p></div></li>
</ul>

Für Warnung, Fehler und Erfolg gibt es außerdem einzelne Stufen in Bernstein, Rot und Grün. Sie stehen weiter unten bei den [Statusfarben](#statusfarben), ebenso fünf dunkle, leicht getönte Grautöne für Notices. Violett, Himbeerrot, Braun und Moosgrün gibt es nur in Codebeispielen (siehe [Farben für Code](/marke/typografie#schrift-und-farben-fur-code)).

## Farbrollen: Farben nach ihrer Aufgabe

In Gestaltungen und im Code verwendest du keine Farbe direkt, sondern eine Rolle. Die Rolle sagt, wofür eine Farbe da ist: Text, Link, Rahmen. Welcher Farbwert dahintersteht, hängt vom Modus ab. So stimmt der Kontrast im hellen und im dunklen Modus und auf Papier, ohne dass du etwas umstellen musst. Viele Rollen haben noch eine zweite Farbe für Menschen, die auf ihrem Gerät mehr Kontrast einstellen (siehe [Mehr Kontrast](#mehr-kontrast)).

Im Code heißen die Rollen `--dbf-color-role-…`, also zum Beispiel `--dbf-color-role-text`.

| Rolle | Hell | Dunkel | Druck |
| --- | --- | --- | --- |
| `background`<br>Grundfläche der Seite | Weiß | Neutral 950 | Weiß |
| `surface-calm`<br>Ruhiges Band: Abschnitte, die sich leise absetzen. Auch [Tabs](/komponenten/tabs), die nicht gewählt sind, haben diese Fläche (Entscheidung D&#8209;090), ebenso das Schild eines [Tooltips](/komponenten/tooltip), immer mit dem dunklen Wert (Vorschlag D&#8209;094) | Blau 75 | Neutral 900 | Weiß |
| `surface-emphasis`<br>Betontes Band und [betonte Cards](/komponenten/card#betonte-karten): Flächen, die auffallen sollen | Blau 800 | Blau 900 | Weiß |
| `surface-disabled`<br>Fläche von Bedienelementen, die nicht verfügbar sind: Text Fields, Text Areas, Dropdowns, leere Checkboxen, Radio Buttons, nicht gewählte Segmente, Hauptbuttons sowie ausgeschaltete Toggle Buttons und Switches (siehe [nicht verfügbares Text Field](/komponenten/text-field#nicht-verfügbar)) | Neutral 100 | Neutral 900 | Weiß |
| `surface-code`<br>Fläche von Codebeispielen | Neutral 50 | Neutral 900 | Weiß |
| `surface-raised`<br>Fläche einer [schlichten Card](/komponenten/card#karten-mit-schatten), im dunklen Modus eine Stufe heller als die Seite (Entscheidung D&#8209;072). Auch die [offene Liste eines Dropdowns](/komponenten/dropdown#offene-liste) steht auf dieser Fläche (Entscheidung D&#8209;081), ebenso [Dialoge](/komponenten/dialog) und [Popover](/komponenten/popover) (Vorschlag D&#8209;094) | Weiß | Neutral 900 | Weiß |
| `backdrop`<br>Abdunkelung der Seite hinter einem offenen Dialog. Sie deckt zu 72&#8239;% (Vorschlag D&#8209;094) | Blau 950 | Blau 950 | kein Dialog |
| `shadow`<br>Scharfer Schatten einer [schlichten Card](/komponenten/card#karten-mit-schatten), eine Stufe näher an der Farbe der Seite als die Trennlinien; im dunklen Modus heller als die Card. Betonte Cards mit Abstand nehmen `emphasis-shadow` (Entscheidung D&#8209;072). Ein [Popover](/komponenten/popover) hat denselben Schatten wie eine schlichte Card (Entscheidung D&#8209;094) | Neutral 200 | Neutral 800 | kein Schatten |
| `emphasis-shadow`<br>Scharfer Schatten einer [betonten Card](/komponenten/card#betonte-karten), die mit Abstand steht; im dunklen Modus eine Stufe heller als die Card, in ihrem eigenen Blau (Entscheidung D&#8209;072) | Neutral 200 | Blau 800 | kein Schatten |
| `code-own-name`<br>Namen aus unserem Design-System in Codebeispielen, zusätzlich in Semibold (siehe [Farben für Code](/marke/typografie#schrift-und-farben-fur-code)) | Blau 700 | Blau 300 | Anthrazit |
| `code-keyword`<br>Schlüsselwörter in Codebeispielen | Violett 700 | Violett 300 | Anthrazit |
| `code-name`<br>Elemente, Typen und Funktionen in Codebeispielen | Himbeerrot 700 | Himbeerrot 300 | Anthrazit |
| `code-attribute`<br>Attribute, Eigenschaften und Parameter in Codebeispielen | Braun 700 | Braun 300 | Anthrazit |
| `code-value`<br>Texte und Zahlen in Codebeispielen | Moosgrün 700 | Moosgrün 300 | Anthrazit |
| `text`<br>Fließtext | Anthrazit | Hellgrau | Anthrazit |
| `text-muted`<br>Nebentext wie Datum, Quelle, Bildunterschrift und Kommentare in Codebeispielen, Zwischentitel einer Navigation und der Winkel in Breadcrumbs (Vorschlag D&#8209;084) | Neutral 700 | Neutral 300 | Neutral 700 |
| `text-disabled`<br>Schrift und Symbol von Bedienelementen, die nicht verfügbar sind, auch der Punkt eines Radio Buttons (Entscheidung D&#8209;071). Üblicher Farbwert wie `text-muted`, [mit mehr Kontrast](#mehr-kontrast) unverändert (Entscheidung D&#8209;088) | Neutral 700 | Neutral 300 | Neutral 700 |
| `heading`<br>Überschriften, auch die Titel in einem [Accordion](/komponenten/accordion) und der aktuelle Eintrag einer [Navigation](/komponenten/navigation) (Vorschlag D&#8209;084). Ebenso der Name des gewählten Tabs und die Zahl über dem Balken einer [Pagination](/komponenten/pagination) (Entscheidung D&#8209;090) | Blau 800 | Neutral 50 | Anthrazit |
| `link`<br>Links im Text und in Linklisten, immer unterstrichen. Ohne Unterstreichung: der Titel einer [Disclosure](/komponenten/disclosure) und die Winkel hinter Titeln, die etwas aufklappen (Vorschlag D&#8209;084), außerdem die Zahlen einer Pagination (Vorschlag D&#8209;090) | Blau 700 | Blau 300 | Anthrazit |
| `link-hover`<br>Link unter dem Mauszeiger | Blau 800 | Weiß | Anthrazit |
| `link-visited`<br>Besuchter Link im Text und in Linklisten (Entscheidung D&#8209;066) | Blau 700 gedämpft | Blau 300 gedämpft | Anthrazit |
| `border`<br>Trennlinien zur Gliederung und Rahmen schlichter Cards, dazu der feine Rahmen der Tabs, die nicht gewählt sind (Entscheidung D&#8209;090) | Neutral 300 | Neutral 700 | Neutral 300 |
| `border-disabled`<br>Rahmen von Bedienelementen, die nicht verfügbar sind (Entscheidung D&#8209;071). Mit mehr Kontrast wird er nicht so kräftig wie eine Trennlinie (Entscheidung D&#8209;088) | Neutral 300 | Neutral 700 | Neutral 300 |
| `border-control`<br>Rahmen und Linien, die man sehen muss (mindestens 3&#8239;:&#8239;1): an Eingabefeldern, Bedienelementen und umbrochenen Codezeilen sowie vor dem Bereich einer Disclosure (Vorschlag D&#8209;084). Auch der Rahmen um den gewählten Tab und seinen Abschnitt hat diese Farbe (Entscheidung D&#8209;090), ebenso der um ein Popover (Entscheidung D&#8209;094) und der um Dialog und Tooltip (Vorschlag D&#8209;094) | Neutral 600 | Neutral 400 | Neutral 600 |
| `action`<br>Fläche des Hauptbuttons, ausgewählte Checkboxen und Radio Buttons | Blau 700 | Blau 300 | Weiß |
| `action-hover`<br>Hauptbutton, ausgewählte Checkboxen und Radio Buttons unter dem Mauszeiger | Blau 800 | Blau 200 | Weiß |
| `on-action`<br>Schrift auf dem Hauptbutton, Häkchen einer ausgewählten Checkbox | Weiß | Neutral 950 | Anthrazit |
| `selected`<br>Fläche eines eingeschalteten [Toggle Buttons](/komponenten/toggle-button#zustande) und des gewählten Segments eines [Segmented Buttons](/komponenten/segmented-button#zustande), im Blau der Buttons. Anders als die des Hauptbuttons bleibt sie auf Papier (Entscheidung D&#8209;074). Auch die Bahn eines eingeschalteten [Switches](/komponenten/switch) und die gewählte Möglichkeit in der offenen Liste eines Dropdowns haben diese Fläche (Entscheidung D&#8209;081). Dasselbe gilt für das Kästchen der aktuellen Seite in einer Pagination (Entscheidung D&#8209;090). | Blau 700 | Blau 300 | Blau 700 |
| `selected-hover`<br>Fläche eines eingeschalteten Toggle Buttons unter dem Mauszeiger, ebenso eines Switches (Vorschlag D&#8209;081) und des Kästchens in einer Pagination (Vorschlag D&#8209;090) | Blau 800 | Blau 200 | Blau 700 |
| `on-selected`<br>Schrift, Symbol, Häkchen und der Knopf eines Switches auf der Fläche `selected` | Weiß | Neutral 950 | Weiß |
| `selected-disabled`<br>Graue Fläche für eingeschaltete Toggle Buttons, gewählte Segmente und ausgewählte Checkboxen, die nicht verfügbar sind (Entscheidung D&#8209;078), ebenso für eingeschaltete Switches (Vorschlag D&#8209;081). Auf Papier haben Checkboxen keine Fläche. | Neutral 600 | Neutral 500 | Neutral 600 |
| `on-selected-disabled`<br>Schrift, Symbol, Häkchen und der Knopf eines Switches auf der Fläche `selected-disabled` | Weiß | Neutral 950 | Weiß |
| `accent`<br>Kleine Akzente | Gelb | Gelb | Gelb |
| `on-accent`<br>Schrift auf gelbem Grund | Anthrazit | Neutral 950 | Anthrazit |
| `marker`<br>Markierung hinter Text, immer an derselben Stelle | Gelb | Gelb 800 `#5a4600` | Unterstreichung statt Fläche |
| `focus-inner`<br>Linie des Fokusrahmens | Neutral 950 | Neutral 950 | Neutral 950 |
| `focus-outer`<br>Saum des Fokusrahmens | Gelb | Gelb | Gelb |
| `focus-in-text`<br>Link im Text mit dem Fokus: auf Websites die Linie um ihn (Entscheidung D&#8209;077), in Android-Apps seine Fläche (Entscheidung D&#8209;073) | Neutral 950 | Gelb | Neutral 950 |
| `on-focus-in-text`<br>Link im Text mit dem Fokus: auf Websites der Saum um die Linie (Entscheidung D&#8209;077), in Android-Apps seine Schrift (Entscheidung D&#8209;073) | Gelb | Neutral 950 | Gelb |

Auf dem betonten Band gelten eigene Rollen (`emphasis-text`, `emphasis-link`, `emphasis-action`, `emphasis-marker` und weitere). Schrift und Links sind dort weiß, Buttons Blau 300 mit dunkler Schrift. Linien sind ein gedämpftes Blau, das nur dort vorkommt (`emphasis-border`, `#6986a4`, im dunklen Modus `#54718e`). Ein Button, der nicht verfügbar ist, hat dort keine Fläche (Entscheidung D&#8209;088). Das blasse Grau, das er sonst hat, würde auf dem dunklen Blau blenden. Der Rahmen des Buttons hat die Farbe der Linien, die Schrift ist Neutral 300 (`emphasis-text-disabled`, Entscheidung D&#8209;088). Die Markierung ist dort Gelb 700 `#6e5600`. Hat ein Link im Text den Fokus, umgibt ihn dort auch im hellen Modus eine gelbe Linie mit dunklem Saum (`emphasis-focus-in-text`, Entscheidung D&#8209;077). In Android-Apps bekommt er eine gelbe Fläche mit dunkler Schrift (Entscheidung D&#8209;073). Das Band setzt diese Rollen selbst, eine betonte Card ebenso. Du schreibst einfach Text hinein.

Die Spalte „Druck“ gilt, wenn jemand eine Webseite ausdruckt. Dann entfallen farbige Flächen, und Links stehen in Textfarbe. Die Notices behalten ihre blasse Fläche, denn ihre Farbe trägt Bedeutung (siehe [Statusfarben](#statusfarben)). Ebenso bleiben eingeschaltete Toggle Buttons und gewählte Segmente blau, wo sie gedruckt werden: Die Fläche zeigt, was an ist (Entscheidung D&#8209;074). Auch die Bahn eingeschalteter Switches bleibt blau (Vorschlag D&#8209;081). Gestaltete Drucksachen wie Flyer und Berichte verwenden die [Druckfarben](#druckfarben) weiter unten.

### Beispiel: Text auf den beiden Bändern

<figure class="example">
  <div class="example-stage">
    <div class="band band-emphasis">
      <div class="section page-content stack">
        <p class="kicker">Mitmachen</p>
        <h4 class="example-section-title">Werde Mitglied im Verein</h4>
        <p>Jeder Beitrag stärkt unsere Arbeit für digitale Inklusion in Deutschland. Den <a class="file-link" href="https://digitale-barrierefreiheit.org/files/mitgliedsantrag.pdf">Mitgliedsantrag <span class="file-link-details">(PDF, 96&#8239;KB)</span></a> schickst du unterschrieben an den Vorstand.</p>
      </div>
    </div>
    <div class="band band-calm">
      <div class="section page-content stack">
        <h4 class="example-section-title">Barrierefreiheit beginnt beim Kontrast</h4>
        <p>Auch auf dem ruhigen Band bleibt Fließtext gut lesbar. Eine <mark>Markierung</mark> hebt ein Wort hervor. Die Schrift behält dabei ihre Farbe. Die Kontraste aller Farben stehen unter <a href="#welche-farbe-auf-welcher-flache-lesbar-ist">Welche Farbe auf welcher Fläche lesbar ist</a>.</p>
      </div>
    </div>
  </div>
  <figcaption class="example-caption">Betontes Band mit Dachzeile, Überschrift, Text und Link auf eine Datei; ruhiges Band mit Markierung und Link.<span class="example-on-paper"> Auf Papier werden beide Bänder weiß.</span></figcaption>
</figure>

```html
<div class="band band-emphasis">
  <div class="section page-content stack">
    <p class="kicker">Mitmachen</p>
    <h2>Werde Mitglied im Verein</h2>
    <p>
      Jeder Beitrag stärkt unsere Arbeit …
      Den <a
        class="file-link"
        href="/files/mitgliedsantrag.pdf">Mitgliedsantrag
        <span class="file-link-details">(PDF, 96&#8239;KB)</span></a>
      schickst du unterschrieben an den Vorstand.
    </p>
  </div>
</div>
<div class="band band-calm">
  <div class="section page-content stack">
    <h2>Barrierefreiheit beginnt beim Kontrast</h2>
    <p>
      Auch auf dem ruhigen Band bleibt Fließtext gut lesbar.
      Eine <mark>Markierung</mark> … Die Kontraste
      aller Farben stehen unter <a
        href="#welche-farbe-auf-welcher-flache-lesbar-ist">Welche
        Farbe auf welcher Fläche lesbar ist</a>.
    </p>
  </div>
</div>
```

Im hellen Modus würden Links in Blau 700 und grauer Nebentext auf dem ruhigen Band nur 6,9&#8239;:&#8239;1 erreichen. Das Band setzt deshalb eigene Rollen: Links in Blau 800 (9,6&#8239;:&#8239;1), unter dem Mauszeiger in Blau 900 (12,7&#8239;:&#8239;1), besuchte Links in Blau 800 gedämpft (9,6&#8239;:&#8239;1) und Nebentext in Anthrazit (11,7&#8239;:&#8239;1).

## Gelb: wenig, aber an der richtigen Stelle

Gelb ist die fröhliche Farbe unserer Marke. In der Forschung wird Gelb über viele Länder hinweg mit Freude verbunden, in Ländern wie Deutschland besonders stark (Jonauskaite und andere 2019 und 2020). Gelb ist aber auch die hellste und kräftigste Farbe der Palette. Daraus folgen feste Regeln:

- Gelb nimmt höchstens 10&#8239;% einer Fläche ein. So bleibt es ein Akzent (Entscheidung D&#8209;037). Ein Hauch von Gelb, wie auf der Fläche von „Wichtig“ im dunklen Modus, zählt nicht mit (Vorschlag D&#8209;095).
- Setze Farben mit starkem Unterschied nicht in dichten Streifen oder vielen kleinen Flächen nebeneinander. Auch die Segmente des Rings werden nie zu einem blau-gelben, gelb-schwarzen oder blau-weißen Streifenmuster. Solche Muster können Unbehagen auslösen (Haigh und andere 2013; Penacchio und andere 2021). Menschen mit häufigen Kopfschmerzen sehen in Streifenmustern öfter Farben, Formen oder Bewegungen, die es nicht gibt. Bei Menschen mit lichtempfindlicher (fotosensitiver) Epilepsie können ähnliche Muster auffällige Hirnströme auslösen (Wilkins und andere 1984).
- Gelb trägt auf hellem Grund nie Schrift und nie eine Bedeutung. Auf Weiß erreicht es nur 1,2&#8239;:&#8239;1. Für manche Menschen mit Blau-Gelb-Schwäche, die im Alter häufig wird, ist ein gelbes Element auf Weiß unsichtbar.
- Gelb ist nie eine Warnfarbe. Warnungen bekommen ein eigenes Bernstein. So bleibt Gelb positiv.
- Gelb wirkt am besten auf dunklem Grund: auf Marineblau 8,7&#8239;:&#8239;1, auf Anthrazit 10,6&#8239;:&#8239;1. Hier darf Gelb auch Schrift sein.

Gute Orte für Gelb sind die drei Punkte, die Markierung hinter einem Wort, der Fokusrahmen und kleine Details auf dunklen Flächen.

Hinter heller Schrift ist Gelb zu hell. Für die Markierung im dunklen Modus und auf dem betonten Band gibt es deshalb zwei dunkle Stufen im Farbton des Logo-Gelbs. Gelb 700 `#6e5600` erreicht mit weißer Schrift 7,0&#8239;:&#8239;1, Gelb 800 `#5a4600` mit Hellgrau 7,1&#8239;:&#8239;1. Beide wirken wie Gold und sind nur für die Markierung da.

## Welche Farbe auf welcher Fläche lesbar ist

Die Werte sind Kontraste nach WCAG&nbsp;2.2. Für Fließtext gilt bei uns 7&#8239;:&#8239;1 (Stufe AAA). Große Schrift beginnt bei 24&#8239;px, fett bei 18,66&#8239;px.

### Für Fließtext

| Schrift | Auf | Kontrast |
| --- | --- | --- |
| Anthrazit | Weiß, Blau 75, Gelb | 13,2 · 11,7 · 10,6&#8239;:&#8239;1 |
| Marineblau (Blau 800) | Weiß, Blau 75, Gelb | 10,8 · 9,6 · 8,7&#8239;:&#8239;1 |
| Blau 700 | Weiß | 7,7&#8239;:&#8239;1 |
| Weiß | Marineblau, Blau 900, Anthrazit, Neutral 950, Blau 700 | 7,7 bis 17,6&#8239;:&#8239;1 |
| Hellgrau | Marineblau, Blau 900, Anthrazit, Neutral 950 | 8,4 bis 13,7&#8239;:&#8239;1 |
| Gelb | Marineblau, Blau 900, Anthrazit, Neutral 950 | 8,7 bis 14,2&#8239;:&#8239;1 |
| Blau 300 | Blau 900, Anthrazit, Neutral 950 | 7,1 bis 9,4&#8239;:&#8239;1 |

Blau 300 auf dunklem Grund erreicht zwar 7&#8239;:&#8239;1, wirkt aber schwächer, als die Zahl sagt. Das zeigt APCA, ein neueres Verfahren zur Kontrastberechnung, das helle Schrift auf dunklem Grund genauer bewertet. Nimm Blau 300 deshalb für Links und kurze Texte, nicht für lange Absätze.

### Nur für große Schrift und Bedienelemente

Diese Paare taugen für Überschriften, Buttons, Symbole und Rahmen, aber nicht für längeren Text.

| Schrift oder Element | Auf | Kontrast |
| --- | --- | --- |
| Weiß | Blau (Logo) | 5,1&#8239;:&#8239;1 |
| Blau (Logo) | Weiß | 5,1&#8239;:&#8239;1 |
| Blau 700 | Blau 75, Gelb | 6,9 · 6,2&#8239;:&#8239;1 |
| Gelb | Blau 700 | 6,2&#8239;:&#8239;1 |
| Hellgrau | Blau 700 | 6,0&#8239;:&#8239;1 |
| Blau 300 | Marineblau | 5,8&#8239;:&#8239;1 |
| Gelb und Blau (Logo) | gegenseitig | 4,1&#8239;:&#8239;1 |
| Blau 300 | Blau 700 | 4,2&#8239;:&#8239;1 |
| Hellgrau | Blau (Logo) | 4,0&#8239;:&#8239;1 |
| Blau (Logo) und Neutral 950 | gegenseitig | 3,4&#8239;:&#8239;1 |

Paare zwischen 3 und 4,5&#8239;:&#8239;1 reichen nur für Schrift ab 24&#8239;px, für Symbole und für Rahmen.

### Nie

- Gelb, Blau 300 oder Hellgrau auf Weiß oder Blau 75 (1,1 bis 1,9&#8239;:&#8239;1).
- Weiß auf Blau 75 oder auf Gelb (1,1 und 1,2&#8239;:&#8239;1).
- Dunkel auf dunkel: Marineblau, Blau 900, Blau 700, Anthrazit und Neutral 950 untereinander (1,1 bis 2,3&#8239;:&#8239;1).
- Anthrazit oder Marineblau auf dem Blau des Logos (2,6 und 2,1&#8239;:&#8239;1).

## Statusfarben

[Notices](/komponenten/notice) sagen dir, dass etwas schiefging, Vorsicht nötig ist, etwas wissenswert ist oder geklappt hat. Die fünfte Art gehört dem Verein selbst: Sie sagt, dass etwas wichtig ist. Jede Art hat eine eigene Farbe. Wir haben die Farben am Rechner für alle Formen der Farbsehschwäche geprüft. Ergebnis: Keine Farbwahl hält alle Arten für alle Menschen auseinander. Darum gilt immer **Farbe + Symbol + Wort**. Die Farbe allein sagt nie, was los ist.

<figure class="example"><div class="example-stage"><div class="stack"><div class="notice notice-error"><p class="notice-label">Fehler</p><p class="notice-title">Der Antrag wurde nicht gesendet.</p></div><div class="notice notice-warning"><p class="notice-label">Achtung</p><p class="notice-title">Du löschst dein Konto.</p></div><div class="notice notice-info"><p class="notice-label">Hinweis</p><p class="notice-title">Du kannst den Antrag auch auf Papier stellen.</p></div><div class="notice notice-success"><p class="notice-label">Erledigt</p><p class="notice-title">Dein Antrag ist angekommen.</p></div><div class="notice notice-important"><p class="notice-label">Wichtig</p><p class="notice-title">Die Mitgliederversammlung findet online statt.</p></div></div></div><figcaption class="example-caption">Die fünf Arten als Notices. Wie Notices aufgebaut sind und sich verhalten, steht auf der Seite <a href="/komponenten/notice">Notice</a>.</figcaption></figure>

| Art | Symbol und Wort | Hell und Druck | Dunkel |
| --- | --- | --- | --- |
| Fehler<br>`error` | Kreuz im Kreis, „Fehler“ | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-red-700)">Rot 700</span><br>`#a51e24`&nbsp;(7,5&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-red-100)">Rot 100</span><br>`#ffedeb` | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-red-300)">Rot 300</span><br>`#f8a49d`&nbsp;(9,0&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-neutral-tinted-red)">Neutral mit Rot</span><br>`#2f2829` |
| Warnung<br>`warning` | Ausrufezeichen im Dreieck, „Achtung“ | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-amber-700)">Bernstein 700</span><br>`#854a00`&nbsp;(7,1&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-amber-100)">Bernstein 100</span><br>`#fff3d3` | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-amber-300)">Bernstein 300</span><br>`#fec766`&nbsp;(11,4&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-neutral-tinted-amber)">Neutral mit Bernstein</span><br>`#2f2b25` |
| Hinweis<br>`info` | „i“ im Kreis, „Hinweis“ | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-blue-700)">Blau 700</span><br>`#11558e`&nbsp;(7,7&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-blue-75)">Blau 75</span><br>`#e8f3fc` | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-blue-300)">Blau 300</span><br>`#8cc4f0`&nbsp;(9,4&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-neutral-tinted-blue)">Neutral mit Blau</span><br>`#242a30` |
| Erfolg<br>`success` | Haken im Kreis, „Erledigt“ oder „Gespeichert“ | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-green-700)">Grün 700</span><br>`#02684a`&nbsp;(6,8&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-green-100)">Grün 100</span><br>`#e2faee` | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-green-300)">Grün 300</span><br>`#79dbb2`&nbsp;(10,5&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-neutral-tinted-green)">Neutral mit Grün</span><br>`#232d2b` |
| Wichtig<br>`important` | Sprechblase aus dem Logo mit Ausrufezeichen, „Wichtig“ | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-blue-800)">Marineblau</span><br>`#0d3f6b`&nbsp;(10,8&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-neutral-50)">Neutral 50</span><br>`#f4f5f7` | Farbe:<br><span class="color-sample" style="--sample: var(--dbf-color-brand-yellow)">Gelb</span><br>`#fcea10`&nbsp;(14,2&#8239;:&#8239;1)<br>Fläche:<br><span class="color-sample" style="--sample: var(--dbf-color-neutral-tinted-yellow)">Neutral mit Gelb</span><br>`#2e2e23` |

Im dunklen Modus ist jede Fläche dunkelgrau und leicht in der Farbe ihrer Art getönt (Entscheidung D&#8209;095). „Neutral mit Rot“ zum Beispiel besteht zu 88&#8239;% aus Neutral 950 und zu 12&#8239;% aus Rot 300, der Farbe von Leiste und Symbol (Vorschlag D&#8209;095). Es gelten die Werte in der Tabelle, denn Grafikprogramme mischen Farben oft anders. Alle fünf Flächen sind etwa so dunkel wie das ruhige Band.

Die Rollen heißen im Code `--dbf-color-role-error`, `--dbf-color-role-error-surface` und so weiter. Die Kontraste in Klammern beziehen sich auf Weiß (hell) und auf Neutral 950 (dunkel). Auf ihrer eigenen getönten Fläche erreichen die ersten vier Farben im hellen Modus nur 6,2 bis 6,9&#8239;:&#8239;1, im dunklen Modus 7,4 bis 9,1&#8239;:&#8239;1. Grün 700 bleibt auch auf Weiß knapp unter 7&#8239;:&#8239;1.

Daraus folgen diese Regeln:

- Schreib den Text einer Notice in der normalen Textfarbe (auf jeder Fläche mindestens 10,7&#8239;:&#8239;1). Die Statusfarbe ist nur für Leiste und Symbol da.
- Im hellen Modus und auf Papier ist „Wichtig“ so blass wie die anderen Arten, aber grau statt getönt. Leiste und Symbol tragen Farben der Marke: Marineblau, im dunklen Modus das Gelb aus dem Logo. Im dunklen Modus hat auch die Fläche einen Hauch von Gelb (Entscheidung D&#8209;095).
- Gelb ist nie eine Warnfarbe. Warnungen bekommen Bernstein. Bei „Wichtig“ steht Gelb im dunklen Modus für die Stimme des Vereins, nicht für eine Warnung. So bleibt Gelb positiv.
- Fehler in Formularen beschreibst du zusätzlich in Worten direkt am Feld. Nur diese kurze Fehlermeldung steht mit ihrem Symbol in der Statusfarbe. Formulare stehen dafür auf dem Hintergrund der Seite: Dort hat die Fehlermeldung einen Kontrast von 7,5&#8239;:&#8239;1 (Rot 700), im dunklen Modus von 9,0&#8239;:&#8239;1 (Rot 300). In einem [Dialog](/komponenten/dialog) sind es im dunklen Modus 7,3&#8239;:&#8239;1 (Vorschlag D&#8209;094). Mehr dazu auf der Seite [Text Field](/komponenten/text-field).
- Wann ein Screenreader eine Notice vorliest, steht unter [Verhalten der Notice](/komponenten/notice#verhalten).

Die vier Statusfarben hat der Verein beschlossen (Entscheidung D&#8209;019), ebenso die Farben der fünften Art „Wichtig“ (Entscheidung D&#8209;040). Das Symbol von „Wichtig“ hat er mit den anderen Symbolen angenommen (Entscheidung D&#8209;048). Alle Statusfarben sind am Rechner berechnet und geprüft, aber noch nicht mit Menschen getestet.

## Diagrammfarben

Für Diagramme nehmen wir eine Fassung der Palette von Okabe und Ito (Entscheidung D&#8209;019). Diese Palette ist für Menschen mit Farbsehschwäche entwickelt. Ihr Blau und ihr Gelb sind fast dieselben Farben wie in unserem Logo. Verwende die Farben in dieser Reihenfolge:

<ul class="swatches">
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-chart-1)"></div><div class="swatch-text"><p><strong>1 Blau</strong></p><p><code>#1d71b8</code></p><p>5,1&#8239;:&#8239;1 zu&nbsp;Weiß</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-chart-2)"></div><div class="swatch-text"><p><strong>2 Orange</strong></p><p><code>#e69f00</code></p><p>2,3&#8239;:&#8239;1 zu&nbsp;Weiß</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-chart-3)"></div><div class="swatch-text"><p><strong>3 Himmelblau</strong></p><p><code>#56b4e9</code></p><p>2,3&#8239;:&#8239;1 zu&nbsp;Weiß</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-chart-4)"></div><div class="swatch-text"><p><strong>4 Blaugrün</strong></p><p><code>#009e73</code></p><p>3,4&#8239;:&#8239;1 zu&nbsp;Weiß</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-chart-5)"></div><div class="swatch-text"><p><strong>5 Zinnoberrot</strong></p><p><code>#d55e00</code></p><p>3,9&#8239;:&#8239;1 zu&nbsp;Weiß</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-chart-6)"></div><div class="swatch-text"><p><strong>6 Rotviolett</strong></p><p><code>#cc79a7</code></p><p>3,1&#8239;:&#8239;1 zu&nbsp;Weiß</p></div></li>
  <li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-chart-7)"></div><div class="swatch-text"><p><strong>7 Anthrazit</strong></p><p><code>#2f3033</code></p><p>13,2&#8239;:&#8239;1 zu&nbsp;Weiß</p></div></li>
</ul>

- Beschrifte Linien und Balken direkt. Eine Legende allein reicht nicht.
- Setze Blaugrün und Rotviolett nie nebeneinander. Bei Rot-Grün-Schwäche sind sie kaum zu unterscheiden.
- Orange, Himmelblau und Rotviolett liegen auf Weiß unter 3&#8239;:&#8239;1. Gib solchen Flächen einen dunklen Rand oder eine feine Trennlinie, und nenne die Werte auch als Text.
- Gelb ist die achte Farbe, aber nur auf dunklem Grund.
- Für Mengen von wenig bis viel nimmst du die Blau-Skala von 100 bis 900. Für Abweichungen nach zwei Seiten läuft die Skala von Blau 700 über Neutral 100 zu Bernstein.
- Keine Regenbogen-Farbskalen. Sie verzerren Daten und sind bei Farbsehschwäche nicht lesbar.
- Auf Folien gilt die Reihenfolge mit drei Änderungen (Vorschlag D&#8209;091, siehe [Diagramm auf Folien](/digital/praesentationen#diagramm)).

## Dunkler Modus

Websites und Apps folgen der Einstellung des Geräts. Außerdem kannst du mit dem [Umschalter für den hellen und dunklen Modus](#schalter-fur-den-hellen-und-dunklen-modus) zwischen beiden wählen (Entscheidung D&#8209;064). Dunkle Schrift auf hellem Grund liest sich für die meisten Menschen besser, besonders bei kleiner Schrift und im Alter. Manche Menschen mit Seheinschränkungen, etwa bei grauem Star, lesen hell auf dunkel besser. Darum bieten wir beide Modi an, und der helle Modus ist der Normalfall.

- Der Hintergrund ist Neutral 950 `#18191b`, nie reines Schwarz. Text ist Hellgrau `#e3e3e3` (13,7&#8239;:&#8239;1), nie reines Weiß auf Schwarz. Bei zu hartem Kontrast kann helle Schrift überstrahlen, besonders für Menschen mit Hornhautverkrümmung.
- Flächen, die sich absetzen, sind etwas heller als der Hintergrund. Schatten allein zeigen im Dunkeln keine Ebene.
- Akzente werden heller und weniger gesättigt: Links und Buttons sind Blau 300 statt Blau 700. Das Blau des Logos erreicht auf Neutral 950 nur 3,4&#8239;:&#8239;1 und ist hier keine Textfarbe.
- Gelb darf im dunklen Modus Text und Details tragen, bleibt aber ein kleiner Akzent.
- Marineblau und Neutral 950 sehen sich ähnlich (1,6&#8239;:&#8239;1). Unterscheide damit nie zwei Dinge. Eine Ausnahme ist auf dunklen Folien die [freie Fläche für Gebärdensprache](/digital/praesentationen#platz-fur-gebardensprache) (Vorschlag D&#8209;091), denn dort erscheint das Bild der Person, die dolmetscht.
- Auf Papier gibt es keinen dunklen Modus. Beim Drucken gilt immer die helle Fassung.

### Umschalter für den hellen und dunklen Modus {#schalter-fur-den-hellen-und-dunklen-modus}

Oben auf jeder Seite wählst du, ob das Handbuch hell oder dunkel erscheint (Entscheidungen D&#8209;064 und D&#8209;075). Der Umschalter ist ein [Segmented Button mit drei Symbolen](/komponenten/segmented-button#nur-symbole):

- Die Sonne steht für „Hell“.
- Der Bildschirm steht für „Wie dein Gerät“. Das ist voreingestellt: Das Handbuch folgt der Einstellung deines Geräts. Wechselt dein Gerät abends von selbst in den dunklen Modus, wechselt das Handbuch mit.
- Der Mond steht für „Dunkel“.

„Hell“ und „Dunkel“ gelten, auch wenn dein Gerät anders eingestellt ist. So kannst du zum Beispiel beide Modi vergleichen.

<figure class="example"><div class="example-stage" inert><fieldset class="segmented-button color-scheme is-ready" role="radiogroup"><legend class="visually-hidden">Darstellung</legend><label class="segment"><input class="segment-control" type="radio" name="darstellung-bild" value="hell"><span class="icon icon-color-scheme-light" aria-hidden="true"></span><span class="visually-hidden">Hell</span></label><span class="color-scheme-sign" aria-hidden="true">Hell</span><label class="segment is-shown"><input class="segment-control" type="radio" name="darstellung-bild" value="geraet" checked><span class="icon icon-color-scheme-device" aria-hidden="true"></span><span class="visually-hidden">Wie dein Gerät</span></label><span class="color-scheme-sign" aria-hidden="true">Wie dein Gerät</span><label class="segment"><input class="segment-control" type="radio" name="darstellung-bild" value="dunkel"><span class="icon icon-color-scheme-dark" aria-hidden="true"></span><span class="visually-hidden">Dunkel</span></label><span class="color-scheme-sign" aria-hidden="true">Dunkel</span></fieldset><p class="color-scheme-missing">Hier steht sonst ein Bild des Umschalters mit dem Tooltip „Wie dein Gerät“.</p></div><figcaption class="example-caption">So erscheint der Tooltip, wenn der Zeiger auf „Wie dein Gerät“ ruht oder der Fokus dort liegt. Auf Touchscreens zeigt ihn nur dieses Bild.</figcaption></figure>

Dass hier Symbole ohne Wort stehen, ist eine Ausnahme von Entscheidung D&#8209;048 (siehe [Symbole ohne Wort](/marke/symbole#symbole-ohne-wort)). Ihre Namen stehen als versteckter Text im Code, Screenreader lesen sie vor. Am Bildschirm erscheinen die Namen in einem Tooltip, einem kleinen Schild unter dem Symbol. Mit <kbd>Esc</kbd> blendest du es aus. Auf Touchscreens erscheint kein Tooltip. Ob alle die drei Symbole verstehen, haben wir noch nicht mit Menschen getestet. Nimm den Umschalter deshalb nicht als Vorbild für andere Bedienelemente: Dort steht das Wort neben dem Symbol.

Dein Browser merkt sich deine Wahl ohne Cookie, wenn er Website-Daten speichern darf. Sie verlässt dein Gerät nicht. Ohne JavaScript fehlt der Umschalter. Dann gilt die Einstellung deines Geräts. Ein [Kontrastmodus](#erzwungene-farben-und-hoher-kontrast), der die Farben der Seite ersetzt, geht vor, etwa ein Kontrastdesign von Windows: Solange er eingeschaltet ist, gelten seine Farben. Der Umschalter fehlt dann, denn er würde nichts ändern.

Jede Website des Vereins, die beide Modi hat, bekommt denselben Umschalter, auch dort mit den drei Symbolen ohne Wort (Entscheidung D&#8209;078). Wer ihn einmal kennt, findet ihn überall wieder. Das CSS-Paket enthält dafür die Klassen des Segmented Buttons, die drei Symbole und den [Tooltip](/komponenten/tooltip), aber nicht das Skript, das die Farben umschaltet. Für das Skript nimmst du den Umschalter dieses Handbuchs als Vorlage. Der Umschalter verwendet den Segmented Button aus unserer [Bibliothek „InCL Vue“ (englisch)](https://github.com/digitale-barrierefreiheit/incl-vue). Der übrige Code liegt im Repository des Design-Systems unter `docs/.vitepress/`:

- `theme/color-scheme.ts`, `theme/color-scheme-choice.ts` und `theme/components/ColorSchemeSwitch.vue`: das Verhalten des Umschalters
- `config.ts`: das kurze Skript für das Element `head`

Die Namen der drei Symbole zeigst du mit dem [Skript des Tooltips](/komponenten/tooltip#skript-für-websites-ohne-vue) (Vorschlag D&#8209;094). In diesem Handbuch zeigt das CSS die Namen ohne Skript, mit der Klasse `color-scheme-sign`. Diese Klasse übernimmst du nicht (Vorschlag D&#8209;094), sonst erscheinen zwei Schilder.

Das CSS-Paket liest das Attribut `data-dbf-color-scheme` am Element `html`. Mit `dark` erscheint auf Bildschirmen alles dunkel, was unsere Farbrollen nutzt, mit `light` hell – ganz gleich, ob das Gerät hell oder dunkel eingestellt ist. Fehlt das Attribut, folgt die Seite der Einstellung des Geräts. Auf Papier ist sie immer hell. Ersetzt ein Kontrastmodus die Farben, entscheidet er allein zwischen hell und dunkel.

Für den Umschalter gilt:

- Er steht am Ende des Seitenkopfs (Vorschlag), wie in diesem Handbuch.
- Die drei Möglichkeiten sind [Radio Buttons](/komponenten/radio-button) in einer Gruppe mit dem Namen „Darstellung“. In HTML ist das ein `fieldset` mit der Rolle `radiogroup` und einer `legend`, ohne `aria-required`: Eine Einstellung hat immer einen Wert (siehe die Variante [Einstellung](/komponenten/radio-button#einstellung)).
- Auf Touchscreens fehlt der Tooltip. Darum erklärt jede Website die drei Symbole auch in Worten (Vorschlag), etwa in ihrer Erklärung zur Barrierefreiheit.
- Mit den Pfeiltasten gehst du von Möglichkeit zu Möglichkeit, und der Browser wählt jede sofort aus. Die Seite wechselt ihre Farben aber erst, wenn du die Pfeiltaste losgelassen hast und 0,3&nbsp;Sekunden lang keine weitere drückst. Sonst würde die ganze Seite flackern, solange eine Pfeiltaste gedrückt bleibt (WCAG&nbsp;2.2, Erfolgskriterium 2.3.1). Auch würde eine dunkle Seite kurz hell aufblitzen, wenn du auf dem Weg zu „Dunkel“ über „Hell“ gehst. Klickst oder tippst du auf eine Möglichkeit, wechselt die Seite ihre Farben sofort. Zwischen zwei Wechseln liegt aber immer mindestens eine halbe Sekunde.
- Die gespeicherte Wahl gilt, bevor die Seite erscheint. Ein kurzes Skript im Element `head` setzt das Attribut, damit die Seite nicht erst im anderen Modus aufblitzt.
- Der Umschalter erscheint erst, wenn sein Skript läuft. Vorher kennt er die gespeicherte Wahl nicht und würde vielleicht „Wie dein Gerät“ zeigen, obwohl die Seite schon dunkel ist. Auf Papier fehlt er.
- Eigene Regeln im CSS und eigene Skripte fragen nie selbst die Einstellung des Geräts ab (`prefers-color-scheme`), denn dabei übersehen sie die Wahl. Nimm die Farbrollen oder die Variante `dark:` (siehe [Eigene Klassen](/digital/bausteine#eigene-klassen-schreibst-du-mit-apply)).
- Bilder in einem Element `picture` wählen ihre dunkle Fassung nach der Einstellung des Geräts und sehen das Attribut nicht. Ein Skript passt deshalb die Bedingung im Attribut `media` des Elements `source` an die Wahl an. So macht es auch dieses Handbuch.
- Ersetzt ein Kontrastmodus die Farben, fehlt der Umschalter, und die Bilder bekommen ihre ursprüngliche Bedingung zurück. Sonst stünde zum Beispiel das Logo für dunkle Flächen auf dem hellen Grund eines Kontrastdesigns und wäre kaum zu sehen. Das Skript achtet auch darauf, ob jemand den Kontrastmodus erst einschaltet, während die Seite offen ist.
- Das Skript speichert die Wahl im Browser, nicht in einem Cookie. Der Browser speichert sie für jede Website getrennt: Eine Wahl im Handbuch gilt deshalb nicht auf der Website des Vereins.

Apps folgen der Einstellung des Geräts. Android-Apps können die Wahl auch selbst anbieten. Google empfiehlt dafür dieselben drei Möglichkeiten. Voreingestellt ist wie bei uns die Einstellung des Geräts (siehe [Implement dark theme](https://developer.android.com/develop/ui/views/theming/darktheme){lang=en}). Apple rät iOS-Apps von einem eigenen Umschalter ab (siehe [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode){lang=en}). Wir folgen beiden Empfehlungen: Android-Apps bieten die drei Möglichkeiten in ihren Einstellungen an, iOS-Apps keine. Eine Ausnahme ist die App des Vereins: Sie bietet die Wahl auch unter iOS an (Entscheidung D&#8209;064).

## Mehr Kontrast

Kontrast ist der Unterschied zwischen Hell und Dunkel, etwa zwischen einer Schrift und ihrem Hintergrund. Zahlen wie 7&#8239;:&#8239;1 sagen, wie groß dieser Unterschied ist: 1&#8239;:&#8239;1 heißt kein Unterschied, Schwarz auf Weiß erreicht 21&#8239;:&#8239;1. Manche Menschen brauchen mehr Kontrast und stellen das auf ihrem Gerät ein. Für sie gibt es den hellen und den dunklen Modus noch einmal mit Farben, die sich stärker vom Hintergrund abheben (Entscheidung D&#8209;088). Der Aufbau einer Seite bleibt dabei gleich (Vorschlag). Was der Verein noch nicht entschieden hat, trägt hier den Zusatz „(Vorschlag)“ und steht ebenfalls in D&#8209;088.

<figure class="example"><div class="example-stage" inert><div class="contrast-panel-names"><p class="contrast-panel-name">Übliche Farben</p><p class="contrast-panel-name">Mehr Kontrast</p></div><div v-for="mode in ['light', 'dark']" :key="mode" class="contrast-panel" :class="`contrast-panel-${mode}`"><div v-for="[contrast, name] in [['standard', 'Übliche Farben'], ['more', 'Mehr Kontrast']]" :key="contrast" class="stack" :class="`contrast-panel-${contrast}`"><p class="contrast-panel-name">{{ name }}</p><p class="contrast-panel-title">Barriere melden</p><p>Hast du eine Barriere gefunden? Schreib uns hier oder <a href="mailto:verein@digitale-barrierefreiheit.org">per E-Mail</a>.</p><hr><div class="field"><label class="field-label" :for="`barriere-${mode}-${contrast}`">Was hat nicht geklappt?</label><p class="field-hint" :id="`barriere-${mode}-${contrast}-hint`">Nenne auch die Seite.</p><textarea class="field-input" rows="3" :id="`barriere-${mode}-${contrast}`" :aria-describedby="`barriere-${mode}-${contrast}-hint`"></textarea></div><div class="actions"><button type="button" class="button">Meldung senden</button><button type="button" class="button-secondary">Abbrechen</button></div></div></div></div><figcaption class="example-caption">Derselbe Ausschnitt in den üblichen Farben und mit mehr Kontrast, hell und dunkel. Am größten ist der Unterschied bei der Trennlinie und den Rahmen.</figcaption></figure>

Menschen mit Seheinschränkungen brauchen zum Lesen oft mehr Kontrast als andere. In einer Untersuchung lasen 19 Menschen mit Seheinschränkungen Texte mit unterschiedlich starkem Kontrast (Rubin und Legge 1989). Die Forschenden suchten für jede Person den Kontrast, bei dem sie nur noch halb so schnell las wie beim höchsten Kontrast. Bei 16 der 19 Menschen lag diese Grenze höher als bei Menschen ohne Seheinschränkung, im Durchschnitt rund viermal so hoch.

Unser Fließtext hat schon in den üblichen Farben viel Kontrast: 13,2&#8239;:&#8239;1 im hellen und 13,7&#8239;:&#8239;1 im dunklen Modus. Deshalb ändert sich vor allem, was sonst weniger Kontrast hat: Trennlinien, Rahmen, Nebentext und Links. Wir haben die Farben noch nicht mit Menschen getestet, die mehr Kontrast eingestellt haben.

### Wer die Farben mit mehr Kontrast sieht

Websites folgen der Einstellung des Geräts (Vorschlag):

- Auf iPhone und iPad schaltest du „Kontrast erhöhen“ ein: Einstellungen, Bedienungshilfen, Anzeige &amp; Textgröße.
- Auf dem Mac heißt die Einstellung ebenso. Du findest sie unter Systemeinstellungen, Bedienungshilfen, Anzeige.
- Auf Android heißt sie „Farbkontrast“ und hat drei Stufen. Seit Android&nbsp;15 steht sie in den Einstellungen unter „Display“, je nach Hersteller auch an anderer Stelle. Websites zeigen die Farben mit mehr Kontrast nur in zwei Fällen: auf der höchsten Stufe oder wenn „Text mit hohem Kontrast“ eingeschaltet ist. Ab Android&nbsp;16 heißt diese zweite Einstellung „Text mit Kontur“.
- Windows hat keine solche Einstellung, nur Kontrastdesigns, die alle Farben ersetzen (siehe [Erzwungene Farben im Kontrastmodus](#erzwungene-farben-und-hoher-kontrast)). Wer keines einschaltet, sieht die üblichen Farben.
- Unter Linux übernehmen Chromium und Firefox die Einstellung der Desktop-Umgebung, zum Beispiel von GNOME.

Einen eigenen Umschalter für mehr Kontrast haben unsere Websites bisher nicht. Auch dieses Handbuch hat keinen: Es folgt der Einstellung deines Geräts.

Auch Apps folgen der Einstellung des Geräts (Vorschlag). Das verlangt die europäische Norm EN&nbsp;301&nbsp;549 in Abschnitt&nbsp;11.7. Android-Apps zeigen die Farben mit mehr Kontrast ab der mittleren der drei Stufen (Vorschlag). Eine App kann diese Farben außerdem selbst anbieten (Entscheidung D&#8209;088). Das hilft vor allem auf Geräten mit Android&nbsp;14 oder älter, denn dort fehlen die drei Stufen meist noch. Die Wahl in der App kann den Kontrast erhöhen, aber nie senken (Vorschlag). Ist auf dem Gerät mehr Kontrast eingestellt, zeigt die App immer die Farben mit mehr Kontrast (Vorschlag).

### Was sich ändert

Im hellen Modus werden Schrift, Buttons, Rahmen und Trennlinien dunkler, im dunklen Modus heller (Entscheidung D&#8209;088). Links und Buttons rücken auf ihrer Farbskala um eine Stufe weiter, Rahmen von Bedienelementen um zwei, Trennlinien um drei (Entscheidung D&#8209;088). Nebentext rückt ebenfalls um eine Stufe weiter (Vorschlag). Trennlinien ändern sich am stärksten, denn sie haben sonst am wenigsten Kontrast. Was eine Stufe ist, steht unter [Abstufungen von Blau und Neutral](#abstufungen-von-blau-und-neutral).

Die Tabelle nennt die neue Farbe und ihren Kontrast zum Hintergrund der Seite (Entscheidung D&#8209;088). Wo die Farbe noch ein Vorschlag ist, steht es dabei. Hinter „statt“ steht der übliche Wert. Im Farbmuster siehst du links die übliche Farbe und rechts die neue.

<div class="contrast-table">

| Rolle | Hell | Dunkel |
| --- | --- | --- |
| `text`<br>Fließtext | <RoleSwatch of="text" mode="light" />Neutral 950<br>17,6 statt 13,2&#8239;:&#8239;1 | <RoleSwatch of="text" mode="dark" />Neutral 50<br>16,1 statt 13,7&#8239;:&#8239;1 |
| `text-muted`<br>Nebentext (Vorschlag) | <RoleSwatch of="text-muted" mode="light" />Neutral 800<br>10,8 statt 7,7&#8239;:&#8239;1 | <RoleSwatch of="text-muted" mode="dark" />Neutral 200<br>12,4 statt 9,4&#8239;:&#8239;1 |
| `heading`<br>Überschriften | <RoleSwatch of="heading" mode="light" />Blau 900<br>14,2 statt 10,8&#8239;:&#8239;1 | <RoleSwatch of="heading" mode="dark" />Weiß<br>17,6 statt 16,1&#8239;:&#8239;1 |
| `link`, `action`, `selected`<br>Links, Hauptbuttons, alles, was eingeschaltet oder gewählt ist, und das Kästchen in einer Pagination | <RoleSwatch of="link" mode="light" />Blau 800<br>10,8 statt 7,7&#8239;:&#8239;1 | <RoleSwatch of="link" mode="dark" />Blau 200<br>12,6 statt 9,4&#8239;:&#8239;1 |
| `action-hover`, `selected-hover`<br>Hauptbuttons, alles, was eingeschaltet oder gewählt ist, und das Kästchen in einer Pagination, jeweils unter dem Mauszeiger (Vorschlag) | <RoleSwatch of="action-hover" mode="light" />Blau 900<br>14,2 statt 10,8&#8239;:&#8239;1 | <RoleSwatch of="action-hover" mode="dark" />Blau 50<br>16,2 statt 12,6&#8239;:&#8239;1 |
| `link-hover`<br>Link unter dem Mauszeiger (Vorschlag) | <RoleSwatch of="link-hover" mode="light" />Blau 900<br>14,2 statt 10,8&#8239;:&#8239;1 | <span class="unchanged">unverändert</span> |
| `link-visited`<br>Besuchter Link (Vorschlag) | <RoleSwatch of="link-visited" mode="light" />Blau 800 gedämpft<br>10,8 statt 7,7&#8239;:&#8239;1 | <RoleSwatch of="link-visited" mode="dark" />Blau 200 gedämpft<br>12,5 statt 9,4&#8239;:&#8239;1 |
| `border`<br>Trennlinien und Rahmen von Cards | <RoleSwatch of="border" mode="light" />Neutral 600<br>5,1 statt 1,9&#8239;:&#8239;1 | <RoleSwatch of="border" mode="dark" />Neutral 400<br>6,6 statt 2,3&#8239;:&#8239;1 |
| `border-control`<br>Rahmen von Bedienelementen | <RoleSwatch of="border-control" mode="light" />Neutral 800<br>10,8 statt 5,1&#8239;:&#8239;1 | <RoleSwatch of="border-control" mode="dark" />Neutral 200<br>12,4 statt 6,6&#8239;:&#8239;1 |
| `border-disabled`<br>Rahmen von Bedienelementen, die nicht verfügbar sind | <RoleSwatch of="border-disabled" mode="light" />Neutral 500<br>3,8 statt 1,9&#8239;:&#8239;1 | <RoleSwatch of="border-disabled" mode="dark" />Neutral 500<br>4,6 statt 2,3&#8239;:&#8239;1 |
| `surface-emphasis`<br>Fläche des betonten Bands und betonter Cards, mit weißer Schrift | <RoleSwatch of="surface-emphasis" mode="light" />Blau 900<br>14,2 statt 10,8&#8239;:&#8239;1 | <span class="unchanged">unverändert</span> |
| `on-accent`<br>Schrift auf gelbem Grund, mit ihrem Kontrast zum Gelb (Vorschlag) | <RoleSwatch of="on-accent" mode="light" />Neutral 950<br>14,2 statt 10,6&#8239;:&#8239;1 | <span class="unchanged">unverändert</span> |
| `error`<br>Fehlermeldungen, dazu Leiste und Symbol der Notice „Fehler“ (Vorschlag) | <RoleSwatch of="error" mode="light" />Rot 800<br>10,8 statt 7,5&#8239;:&#8239;1 | <span class="unchanged">unverändert</span> |

</div>

Auch an anderen Stellen ändern sich Farben:

- Auf dem ruhigen Band und in Notices rücken Links, Buttons, Rahmen und Trennlinien um ebenso viele Stufen weiter wie auf der Seite (Vorschlag).
- Im dunklen Modus wird die Fläche der Notices etwas dunkler: Sie enthält nur 10 statt 12&#8239;% von der Farbe ihrer Art (Vorschlag D&#8209;095), bei „Fehler“ zum Beispiel `#2b2526` statt `#2f2829`. So erreicht Fließtext auch in Notices mindestens 13&#8239;:&#8239;1.
- Auf dem betonten Band und in betonten Cards bleiben Schrift und Links weiß. Trennlinien heben sich dort in beiden Modi mit 5,3&#8239;:&#8239;1 ab (Entscheidung D&#8209;088). Üblich sind im hellen Modus 2,9&#8239;:&#8239;1 und im dunklen 2,8&#8239;:&#8239;1. Buttons werden eine Stufe heller (Entscheidung D&#8209;088). Der Bogen des Rings auf dem Band wird im hellen Modus dunkler (Vorschlag).
- Streifen vor Dachzeilen, Linien neben Zitaten, Listenpunkte, Ziffern von Schritten und der Balken des aktuellen Eintrags einer Navigation rücken eine Stufe weiter (Vorschlag). Auf dem betonten Band bleiben sie gelb (Vorschlag). Eine Stufe weiter rücken auch die Balken in Tabs und in einer Pagination (Vorschlag D&#8209;090) und die Linien eines Callouts (Vorschlag D&#8209;094).
- Die fünf [Farben für Code](/marke/typografie#schrift-und-farben-fur-code) rücken ebenfalls eine Stufe weiter (Vorschlag).

An einigen Stellen ändert sich mehr als die Farbe:

- Auf Websites zeigt ein [Switch](/komponenten/switch), der an ist, immer ein Häkchen (Entscheidung D&#8209;081), in Android-Apps ebenso (Vorschlag).
- Betonte Cards bekommen im dunklen Modus einen sichtbaren Rahmen (Entscheidung D&#8209;072).
- [Dialoge](/komponenten/dialog) und [Popover](/komponenten/popover) haben auch im dunklen Modus die Farbe der Seite (Vorschlag D&#8209;094). Ein kräftiger Rahmen zeigt in beiden Modi, wo sie enden (Vorschlag D&#8209;094).
- Unter dem Mauszeiger wird der Rahmen doppelt so breit: bei einer [Card mit Link](/komponenten/card) (Entscheidung D&#8209;072) und bei Checkboxen, Radio Buttons, ausgeschalteten Switches und Nebenbuttons (Vorschlag). Eine neue Farbe allein sähe man dort kaum, denn mit mehr Kontrast ist der Rahmen schon ohne Mauszeiger kräftig.
- Tabs, die nicht gewählt sind, haben statt des feinen einen kräftigen Rahmen (Vorschlag D&#8209;090). Unter dem Mauszeiger wird auch er doppelt so breit (Vorschlag D&#8209;090).
- Ein eingeschalteter [Toggle Button](/komponenten/toggle-button) bekommt unter dem Mauszeiger innen am Rahmen eine zweite Linie (Vorschlag).

### Was gleich bleibt

- Der Hintergrund der Seite (Entscheidung D&#8209;088). Auch mit mehr Kontrast ist die Seite im dunklen Modus nie rein schwarz (Entscheidung D&#8209;088). Fließtext ist nur auf dem betonten Band und in betonten Cards rein weiß (Entscheidung D&#8209;088). Bei zu hartem Kontrast kann helle Schrift überstrahlen (siehe [Dunkler Modus](#dunkler-modus)).
- Die Flächen des ruhigen Bands, schlichter Cards und der Codebeispiele, im hellen Modus auch die der Notices, dazu alle Schatten (Vorschlag).
- Die Flächen des betonten Bands und betonter Cards im dunklen Modus (Entscheidung D&#8209;088). Im hellen Modus werden beide Flächen dunkler (Entscheidung D&#8209;088), denn ihre Schrift ist schon weiß.
- Schrift und Fläche von Bedienelementen, die nicht verfügbar sind (Entscheidung D&#8209;088). Würde beides kräftiger, sähen diese Bedienelemente aus, als könnte man sie benutzen. Darum wird auch ihr Rahmen nicht so kräftig wie eine Trennlinie (Entscheidung D&#8209;088).
- Die Markierung hinter Text (Entscheidung D&#8209;088). Eine dunklere Markierung würde sich im dunklen Modus noch weniger vom Hintergrund der Seite abheben. Die Schrift darauf hebt sich dort trotzdem besser ab als sonst, denn sie wird heller: 8,3 statt 7,1&#8239;:&#8239;1.
- Leiste und Symbol der Notices „Achtung“, „Hinweis“, „Erledigt“ und „Wichtig“, im dunklen Modus auch „Fehler“ (Vorschlag). Auf ihrer eigenen Fläche erreichen sie schon mindestens 6,2&#8239;:&#8239;1, im dunklen Modus 7,4&#8239;:&#8239;1. Noch dunkler oder heller wären die Farben einander ähnlicher.
- Der Fokusrahmen, das Logo und der Streifen unter Kennzahlen (Vorschlag).
- Alles auf Papier (Vorschlag).

Die Farben und Kontrastwerte, die dieses Handbuch nennt, sind die üblichen, wenn nichts anderes dabeisteht. Wie du die Farben mit mehr Kontrast in CSS und in Apps verwendest, steht unter [Mehr Kontrast in Design-Tokens](/digital/tokens#mehr-kontrast).

## Druckfarben

<p><strong>Vorläufig.</strong> Die Druckwerte sind berechnet. Wir vergleichen sie mit der Originaldatei des Logos. Vor dem ersten Druck prüft eine Druckerei sie mit einem Andruck, also einem Probedruck auf dem echten Papier. Für das Blau legt der Verein eine Pantone-Sonderfarbe fest (Entscheidung D&#8209;050).</p>

Für das Logo gibt es bisher keine offiziellen Druckwerte. Wir haben sie aus den Bildschirmfarben zurückgerechnet. Die runden Werte auf dem Standardprofil für gestrichenes Papier (ISO Coated v2, FOGRA39) treffen die Farben fast genau. Das spricht dafür, dass das Logo ursprünglich so angelegt wurde. Bei Pantone steht C für gestrichenes und U für ungestrichenes Papier.

| Farbe | CMYK | Pantone&nbsp;C | Pantone&nbsp;U | RAL |
| --- | --- | --- | --- | --- |
| Blau `#1d71b8` | C88 M50 Y0 K0 | 2383 C | 2175 U | 5015 Himmelblau |
| Gelb `#fcea10` | C5 M0 Y100 K0 | 3945 C | 3965 U | 1016 Schwefelgelb |
| Anthrazit `#2f3033` | C60 M50 Y40 K80 | 426 C | keine passende | 7021 Schwarzgrau |
| Logo-Grau `#4a4a49` | K85 | 2336 C | 419 U | 7024 Graphitgrau |
| Hellgrau `#e3e3e3` | K15 | Cool Gray&nbsp;1&nbsp;C | Cool Gray&nbsp;1&nbsp;U | 7047 Telegrau&nbsp;4 |
| Marineblau `#0d3f6b` | C100 M60 Y0 K50 | 654 C | 295 U | 5010 Enzianblau |

- Auf ungestrichenem Papier lassen sich Blau, Marineblau und Anthrazit in CMYK nicht genau drucken. Für Briefpapier oder Werbeartikel auf Naturpapier nehmen wir deshalb ein Pantone-Blau als Sonderfarbe (Entscheidung D&#8209;050).
- Die Pantone-Werte stammen aus digitalen Farbbibliotheken von 2014. Wähle Sonderfarben aus einem aktuellen gedruckten Pantone-Fächer unter Normlicht.
- Die RAL-Werte sind Annäherungen am Bildschirm. Für Textilien, Schilder und Messestände prüfst du sie am gedruckten RAL-Fächer.
- Fließtext steht im Druck in Anthrazit oder Marineblau, nie im Blau des Logos. Gedruckt erreicht das Blau auf Naturpapier kaum noch den Kontrast, den die Norm DIN 32975 für Schrift verlangt. Blau ist für Überschriften ab 14&#8239;pt, Linien und Flächen da.
- Gelb trägt auch im Druck nie Schrift auf Weiß. Als Fläche hinter dunkler Schrift funktioniert es gut.

### Papier

- Matt gestrichenes oder ungestrichenes Papier. Glänzendes Papier spiegelt und kann Text für Menschen mit Seheinschränkungen verdecken. Textseiten bekommen keine Glanzkaschierung.
- Mindestens 100&#8239;g/m² für Textseiten, damit nichts durchscheint. Umschläge und Karten 250 bis 300&#8239;g/m².
- Kein Dünndruckpapier und kein graues Recyclingpapier.
- Vor jeder neuen Papiersorte gibt es einen Andruck.
- Lange Berichte und E-Books bekommen keinen eigenen Papierton: Ihre Dateien bleiben reinweiß (Entscheidung D&#8209;061). Soll ein Druck wärmer wirken, wählt die Druckerei ein warmes Papier.

## Erzwungene Farben im Kontrastmodus {#erzwungene-farben-und-hoher-kontrast}

Manche Menschen stellen in Windows einen Kontrastmodus ein, in Windows 11 heißt er „Kontrastdesigns“. Dann ersetzt der Browser unsere Farben durch die Systemfarben der Person. Hintergrundfarben und Schatten verschwinden. Unsere Gestaltung muss trotzdem verständlich bleiben:

- Jedes Bedienelement hat einen echten Rahmen, notfalls einen durchsichtigen. Im Kontrastmodus wird er sichtbar. Eine Ausnahme sind die Titel einer [Disclosure](/komponenten/disclosure) und eines Accordions sowie die Einträge und Gruppentitel einer [Navigation](/komponenten/navigation) (Vorschlag D&#8209;084). Auch die Zahlen einer Pagination haben keinen Rahmen (Vorschlag D&#8209;090). Statt eines Rahmens zeigt dort die Systemfarbe für Links, dass ein Klick etwas bewirkt.
- Der Fokusrahmen ist eine 3&#8239;px breite Linie in Neutral 950 mit gelbem Saum, im hellen und im dunklen Modus (Entscheidung D&#8209;021). Nur um einen Link im Text ist im dunklen Modus die Linie gelb und der Saum dunkel. Die Linie ist eine Kontur (`outline`), der Saum ein Schatten, nur im dunklen Modus ist es umgekehrt. Im Kontrastmodus entfernt der Browser alle Schatten, und es bleibt allein die Kontur. Sie nimmt dort die Hervorhebungsfarbe des Systems an und steht 2&#8239;px vom Element ab (Entscheidung D&#8209;067). So bleibt sie auch an einem Bedienelement in derselben Farbe sichtbar. Um einen Link im Text ist auch die Linie ein Schatten. Damit sie im Kontrastmodus bleibt, zeichnet das CSS sie dort selbst in der Hervorhebungsfarbe des Systems (Entscheidung D&#8209;077).
- Keine Information steckt nur in einer Hintergrundfarbe, die der Kontrastmodus entfernt. Die gelbe Markierung wird dort zu einer Unterstreichung. Eingeschaltete Toggle Buttons und gewählte Segmente behalten eine Fläche, und zwar in der Hervorhebungsfarbe des Systems (Entscheidung D&#8209;074). Dasselbe gilt für eingeschaltete Switches, für die gewählte Möglichkeit in der offenen Liste eines Dropdowns und für das Kästchen der aktuellen Seite in einer Pagination (Vorschläge D&#8209;081 und D&#8209;090).
- Nur Logo und Farbmuster behalten ihre eigenen Farben (`forced-color-adjust: none`). Symbole erscheinen in der Systemfarbe des Worts daneben, die Winkel in [Breadcrumbs](/komponenten/breadcrumbs) in der Textfarbe (Vorschlag D&#8209;084). Auch die Streifen vor Dachzeilen und unter Kennzahlen nehmen die Farbe der Schrift an, ebenso die Linie neben Zitaten. Motive wie der Bogen des Rings sind Schmuck und verschwinden im Kontrastmodus.

„Kontrast erhöhen“ in macOS und iOS und die Kontrasteinstellungen von Android ersetzen die Farben einer Website dagegen nicht. Für diese Einstellungen haben wir eigene [Farben mit mehr Kontrast](#mehr-kontrast). Der [Umschalter für den hellen und dunklen Modus](#schalter-fur-den-hellen-und-dunklen-modus) bleibt dabei, und deine Wahl gilt (Entscheidung D&#8209;064).

## Quellen

- W3C (2023): [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- Wilkins und andere (1984): [A neurological basis for visual discomfort](https://doi.org/10.1093/brain/107.4.989){lang=en}. <span lang="en">Brain</span> 107(4), 989–1017.
- Haigh und andere (2013): [Discomfort and the cortical haemodynamic response to coloured gratings](https://doi.org/10.1016/j.visres.2013.07.003){lang=en}. <span lang="en">Vision Research</span> 89, 47–53.
- Penacchio und andere (2021): [Visual discomfort and variations in chromaticity in art and nature](https://doi.org/10.3389/fnins.2021.711064){lang=en}. <span lang="en">Frontiers in Neuroscience</span> 15, 711064.
- Jonauskaite und andere (2019): [The sun is no fun without rain: Physical environments affect how we feel about yellow across 55 countries](https://doi.org/10.1016/j.jenvp.2019.101350){lang=en}. <span lang="en">Journal of Environmental Psychology</span> 66.
- Jonauskaite und andere (2020): [Universal patterns in color-emotion associations are further shaped by linguistic and geographic proximity](https://doi.org/10.1177/0956797620948810){lang=en}. <span lang="en">Psychological Science</span> 31(10), 1245–1260.
- Machado, Oliveira und Fernandes (2009): [A physiologically-based model for simulation of color vision deficiency](https://doi.org/10.1109/TVCG.2009.113){lang=en}. <span lang="en">IEEE Transactions on Visualization and Computer Graphics</span> 15(6).
- Pokorny, Smith und Lutze (1987): [Aging of the human lens](https://doi.org/10.1364/AO.26.001437){lang=en}. <span lang="en">Applied Optics</span> 26(8).
- Piepenbrock, Mayr, Mund und Buchner (2013): [Positive display polarity is advantageous for both younger and older adults](https://doi.org/10.1080/00140139.2013.790485){lang=en}. <span lang="en">Ergonomics</span> 56(7).
- Legge, Rubin, Pelli und Schleske (1985): [Psychophysics of reading – II. Low vision](https://doi.org/10.1016/0042-6989(85)90118-X){lang=en}. <span lang="en">Vision Research</span> 25(2).
- Rubin und Legge (1989): [Psychophysics of reading – VI. The role of contrast in low vision](https://doi.org/10.1016/0042-6989(89)90175-2){lang=en}. <span lang="en">Vision Research</span> 29(1), 79–91.
- Forschungsbericht „<span lang="en">Color, contrast and accessibility</span>“ dieses Design-Systems (2026): Abschnitt 2.6 „<span lang="en">Forced colors, increase contrast, OS settings</span>“, `research/color-contrast.md`.
- Google (2026): [Implement dark theme](https://developer.android.com/develop/ui/views/theming/darktheme){lang=en}. <span lang="en">Android Developers</span>, Abschnitt <span lang="en">Change themes in-app</span>.
- Chromium (2026): [Quelltext von Chromium zu den Bedienungshilfen von Android (englisch)](https://github.com/chromium/chromium/blob/main/ui/accessibility/android/java/src/org/chromium/ui/accessibility/AccessibilityStateDelegateImpl.java), Mozilla (2026): [Quelltext von Firefox zu den Einstellungen von Android (englisch)](https://github.com/mozilla-firefox/firefox/blob/main/mobile/android/geckoview/src/main/java/org/mozilla/gecko/GeckoSystemStateListener.java) – von welchen Kontrasteinstellungen eine Website auf Android erfährt.
- ETSI, CEN und CENELEC (2026): [<span lang="en">Accessibility requirements for ICT products and services</span> <span class="file-link-details">(PDF, 3,8&#8239;MB)</span>](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf){.file-link}, EN&nbsp;301&nbsp;549 V4.1.1, Abschnitt&nbsp;11.7 „<span lang="en">User preferences</span>“.
- Google (2026): [UiModeManager](https://developer.android.com/reference/android/app/UiModeManager){lang=en}. <span lang="en">Android Developers</span>, `getContrast()` – welchen Kontrast jemand auf dem Gerät eingestellt hat.
- Apple (2026): [Sufficient Contrast evaluation criteria](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/sufficient-contrast-evaluation-criteria/){lang=en}. <span lang="en">App Store Connect Help</span> – eigene Einstellungen für Kontrast in einer App.
- Apple (2026): [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode){lang=en}. <span lang="en">Human Interface Guidelines</span>, Abschnitt <span lang="en">Best practices</span>.
- Okabe und Ito (2008): [Color Universal Design (CUD): How to make figures and presentations that are friendly to colorblind people](https://jfly.uni-koeln.de/color/){lang=en}.
- Crameri, Shephard und Heron (2020): [The misuse of colour in science communication](https://doi.org/10.1038/s41467-020-19160-7){lang=en}. <span lang="en">Nature Communications</span> 11.
- DBSV (2016): [Kontrastreiche Gestaltung öffentlich zugänglicher Gebäude <span class="file-link-details">(PDF, 4,2&#8239;MB)</span>](https://www.diearchitekten.org/fileadmin/news/user_upload/2016_05_30_Broschuere_kontrastreiche_gestaltung.pdf){.file-link}, zu DIN 32975.
- European Color Initiative: [ICC-Profile für den Druck](https://www.eci.org/en/downloads).
- <span lang="en">UK Association for Accessible Formats</span> (UKAAF): [Creating clear print and large print documents](https://www.ukaaf.org/standards/creating-clear-print-and-large-print-documents/){lang=en}, Leitfaden G003.
- W3C: [CSS Color Adjustment Module Level 1](https://www.w3.org/TR/css-color-adjust-1/){lang=en}.
