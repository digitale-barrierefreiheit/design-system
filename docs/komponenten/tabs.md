---
title: Tabs
description: Tabs zeigen einen von mehreren Abschnitten einer Seite. Ein Klick auf einen Namen wechselt den Abschnitt. Aussehen, Verhalten und Schnittstellen für Web, Vue und Android.
status: entwurf
platforms: [web, vue, compose]
---

# Tabs

<p class="lead">Tabs sind die Namen mehrerer Abschnitte in einer Reihe, wie die Reiter eines Registers. Klickst du auf einen Namen, erscheint darunter sein Abschnitt. So siehst du nur, was du brauchst, etwa die Anleitung für dein Gerät.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage vp-raw"><div class="stack"><h2 class="example-subsection-title">Mehr Kontrast einstellen</h2><DbfTabs label="Dein Gerät" :heading-level="3"><DbfTab id="kontrast-mac" label="Mac" title="Mehr Kontrast auf dem Mac"><p>Öffne die Systemeinstellungen, dann „Bedienungshilfen“ und „Anzeige“. Schalte „Kontrast erhöhen“ ein.</p></DbfTab><DbfTab id="kontrast-ipad" label="iPad" title="Mehr Kontrast auf dem iPad"><p>Öffne die Einstellungen, dann „Bedienungshilfen“ und „Anzeige &amp; Textgröße“. Schalte „Kontrast erhöhen“ ein.</p></DbfTab></DbfTabs></div></div><figcaption class="example-caption">Eine Anleitung für zwei Geräte.<span class="example-on-screen"> Ein Klick auf „iPad“ führt zu seinem Abschnitt.</span></figcaption></figure>

## Wann verwenden

- Nimm Tabs für zwei bis vier Abschnitte, von denen die meisten Menschen nur einen brauchen. Ein gutes Beispiel ist eine Anleitung, die für jedes Gerät anders lautet.
- Alle Abschnitte sind von derselben Art, etwa einer für jedes Gerät. Dann ahnt man schon beim ersten Namen, was hinter den anderen steht.
- Jeder Name hat ein oder zwei Wörter und höchstens etwa zehn Zeichen, so wie „Mitglieder“. Für längere Namen reicht der Platz nebeneinander nicht.

## Wann nicht verwenden

- Schreib den Inhalt zuerst ohne Tabs. Oft genügen Überschriften oder eine Liste mit Links am Anfang. Tabs verstecken Text, und nicht alle Menschen bemerken das.
- Was man vergleicht oder der Reihe nach liest, steht untereinander. In Tabs sieht man immer nur einen Teil und müsste sich den anderen merken.
- Die Hauptabschnitte einer langen Seite stehen nicht in Tabs. In Tests mit Online-Shops übersahen Menschen immer wieder ganze Abschnitte, weil sie weiter unten suchten statt in der Reihe der Tabs (siehe [Quellen](#quellen)).
- Wichtiges, das alle wissen müssen, steht nie in Tabs, etwa Kosten, Fristen und Warnungen.
- Auch Fragen eines Formulars stehen nie in Tabs. Sonst übersieht man leicht ein Feld oder eine Fehlermeldung.
- Für mehr als vier Abschnitte und für lange Namen nimmst du ein [Accordion](/komponenten/accordion).
- Zu anderen Seiten führt die [Navigation](/komponenten/navigation), nie ein Tab.
- Zeigst du denselben Inhalt auf zwei Arten, etwa Termine als Liste oder als Kalender, nimmst du einen [Segmented Button](/komponenten/segmented-button).

## Anatomie

<figure class="example"><div class="example-stage" inert><div class="stack"><h3 class="example-subsection-title">Mehr Kontrast einstellen</h3><div class="tabs demo-tabs-as-cards" data-has-script><ul class="tabs-list" role="tablist" aria-label="Dein Gerät"><li role="none"><a class="tab" href="#bild-ipad" role="tab" aria-selected="false" data-words="Mac">Mac</a></li><li role="none"><a class="tab" href="#bild-ipad" role="tab" aria-selected="true" data-words="iPad">iPad</a></li></ul><section class="tab-panel" id="bild-ipad" role="tabpanel"><h4 class="example-panel-title">Mehr Kontrast auf dem iPad</h4><p>Öffne die Einstellungen, dann „Bedienungshilfen“ und „Anzeige &amp; Textgröße“. Schalte „Kontrast erhöhen“ ein.</p></section></div></div></div><figcaption class="example-caption">Bild von Tabs für zwei Geräte. Gewählt ist „iPad“, deshalb ist nur sein Abschnitt zu sehen.</figcaption></figure>

Tabs haben vier Teile:

1. Tab (<span lang="en">tab</span>): der Name eines Abschnitts auf einer blassen Fläche mit einem feinen Rahmen. Den Text in einem Tab nennen wir auf dieser Seite immer „Name“.
2. Gewählter Tab (<span lang="en">selected tab</span>): der Name des Abschnitts, den man sieht. Dieser Tab hat die Farbe der Seite und einen Balken an der Oberkante, sein Name steht in Semibold. Einen solchen Balken hat auch der aktuelle Eintrag einer [Navigation](/komponenten/navigation).
3. Abschnitt (<span lang="en">panel</span>): eine Überschrift und ihr Text.
4. Rahmen (<span lang="en">frame</span>): eine Linie um den gewählten Tab und seinen Abschnitt. Zwischen Tab und Abschnitt fehlt diese Linie. So sieht man, dass beide zusammengehören.

## Varianten

Tabs gibt es nur in einer Form. Sie sehen aus wie Reiter, damit niemand sie mit einer [Navigation](/komponenten/navigation) verwechselt, die zu anderen Seiten führt. Tabs passen sich an den Platz an.

<figure class="example"><div class="example-stage vp-raw"><div class="stack"><h3 class="example-subsection-title">Mehr Kontrast einstellen</h3><DbfTabs label="Dein Gerät" :heading-level="4"><DbfTab id="anleitung-mac" label="Mac" title="Mehr Kontrast auf dem Mac"><p>Öffne die Systemeinstellungen, dann „Bedienungshilfen“ und „Anzeige“. Schalte „Kontrast erhöhen“ ein.</p></DbfTab><DbfTab id="anleitung-iphone" label="iPhone" title="Mehr Kontrast auf dem iPhone"><p>Öffne die Einstellungen, dann „Bedienungshilfen“ und „Anzeige &amp; Textgröße“. Schalte „Kontrast erhöhen“ ein.</p></DbfTab><DbfTab id="anleitung-android" label="Android" title="Mehr Kontrast auf Android"><p>Öffne die Einstellungen, dann „Display“ und „Farbkontrast“. Wähle die höchste Stufe. Bei manchen Herstellern steht das anderswo.</p></DbfTab><DbfTab id="anleitung-windows" label="Windows" title="Mehr Kontrast unter Windows"><p>Öffne die Einstellungen, dann „Barrierefreiheit“ und „Kontrastdesigns“. Wähle ein Design. Es ersetzt alle Farben.</p></DbfTab></DbfTabs></div></div><figcaption class="example-caption">Eine Anleitung für vier Geräte. In einer schmalen Spalte und ohne JavaScript stehen die Namen als Links über allen Abschnitten.</figcaption></figure>

### Wenig Platz

Für jeden Tab planen wir 9&#8239;rem ein, das sind 144&#8239;px bei normaler Schrift. Zwei Tabs haben deshalb auch auf Smartphones ab 328&#8239;px Bildschirmbreite nebeneinander Platz, vier erst in einer Spalte von 36&#8239;rem.

Reicht der Platz nicht, werden die Tabs zu einer Liste mit Links, und alle Abschnitte stehen darunter. So ist es oft auch, wenn jemand den Bildschirm stark vergrößert. Kein Name fehlt, und niemand muss eine Reihe von Tabs zur Seite schieben.

<figure class="example"><div class="example-stage"><div class="demo-columns"><div class="demo-column demo-column-phone"><div class="tabs"><ul class="tabs-list" role="list" aria-label="Dein Gerät"><li><a class="tab" href="#schmal-mac" data-words="Mac">Mac</a></li><li><a class="tab" href="#schmal-ipad" data-words="iPad">iPad</a></li></ul><section class="tab-panel" id="schmal-mac"><h4 class="example-panel-title">Mehr Kontrast auf dem Mac</h4><p>Öffne die Systemeinstellungen, dann „Bedienungshilfen“ und „Anzeige“. Schalte „Kontrast erhöhen“ ein.</p></section><section class="tab-panel" id="schmal-ipad"><h4 class="example-panel-title">Mehr Kontrast auf dem iPad</h4><p>Öffne die Einstellungen, dann „Bedienungshilfen“ und „Anzeige &amp; Textgröße“. Schalte „Kontrast erhöhen“ ein.</p></section></div></div></div></div><figcaption class="example-caption">Zwei Abschnitte, so schmal wie auf einem kleinen Smartphone. Jeder Link führt zu seinem Abschnitt.</figcaption></figure>

Dieselbe Liste sehen Menschen, die JavaScript ausgeschaltet haben. Lädt nur das Skript nicht, etwa bei schlechtem Netz, zeigt das CSS trotzdem Tabs. Jeder Name ist dann ein Link, der seinen Abschnitt zeigt.

### Wo Tabs stehen dürfen

Tabs stehen nur auf dem Hintergrund der Seite, nie auf einem Band, in einer [Card](/komponenten/card) oder einer [Notice](/komponenten/notice). Denn der gewählte Tab hat die Farbe der Seite, und die anderen haben die Farbe des ruhigen Bands.

Auch in einem [Accordion](/komponenten/accordion) oder einer [Disclosure](/komponenten/disclosure) stehen keine Tabs. Dort wären die Abschnitte doppelt versteckt.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Trefferfläche | mindestens 48&#8239;px hoch und auf jeder Seite 20&#8239;px breiter als der Name |
| Schrift | 18&#8239;px, so groß wie der Text der Seite, beim gewählten Tab in Semibold |
| Abstand zwischen zwei Tabs | 4&#8239;px |
| Balken | 4&#8239;px stark, so breit wie der gewählte Tab |
| Rahmen | 1&#8239;px, mit geraden Ecken. Der feine und der kräftige unterscheiden sich nur in der Farbe. |
| Abstand zur Überschrift darüber | 24&#8239;px. Läge der Balken näher, sähe er aus wie eine Unterstreichung der Überschrift. |
| Abstand zwischen Rahmen und Text | 24&#8239;px oben und unten, 20&#8239;px an den Seiten. So beginnt der Text genau unter dem ersten Namen. |
| Breite | höchstens so breit wie der Text der Seite, 612&#8239;px |

Alles wächst mit der Schrift. Nur der Rahmen bleibt 1&#8239;px stark. Hat ein Name nicht genug Platz, bricht er in seinem Tab um.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Nicht gewählt | Der Name steht in der Textfarbe auf einer blassen Fläche mit einem feinen Rahmen, ohne Unterstreichung. |
| Gewählt | Der Tab hat einen kräftigen Rahmen und einen Balken, und sein Name steht in Semibold. |
| Zeiger darüber | Ein Tab, der nicht gewählt ist, bekommt einen Hauch der Linkfarbe, 8&#8239;%. Sein Name nimmt die Farbe an, die ein Link unter dem Zeiger hat. Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um den ganzen Tab. Er steht fast immer am gewählten, denn die Pfeiltasten wählen sofort. Hat der Abschnitt den Fokus, steht der Fokusrahmen um den ganzen Abschnitt. |
| Besucht | Sieht aus wie vor dem Besuch, auch in einer schmalen Spalte, wo die Namen Links sind. |
| Nicht verfügbar, schreibgeschützt | Gibt es nicht. Gibt es zu einem Gerät noch keine Anleitung, fehlt sein Tab. |

### Mauszeiger und Fokus

<figure class="example"><div class="example-stage" inert><div class="tabs demo-tabs-as-cards" data-has-script><ul class="tabs-list" role="tablist" aria-label="Dein Gerät"><li role="none"><a class="tab demo-pointer" href="#zustand-ipad" role="tab" aria-selected="false" data-words="Mac">Mac</a></li><li role="none"><a class="tab" href="#zustand-ipad" role="tab" aria-selected="false" data-words="PC">PC</a></li><li role="none"><a class="tab demo-focus" href="#zustand-ipad" role="tab" aria-selected="true" data-words="iPad">iPad</a></li></ul><section class="tab-panel" id="zustand-ipad" role="tabpanel"><h4 class="example-panel-title">Mehr Kontrast auf dem iPad</h4><p>Öffne die Einstellungen, dann „Bedienungshilfen“ und „Anzeige &amp; Textgröße“. Schalte „Kontrast erhöhen“ ein.</p></section></div></div><figcaption class="example-caption">„Mac“ sieht aus wie unter dem Mauszeiger. „iPad“ ist gewählt und hat den Fokus.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus ist der gewählte Tab fast schwarz, so wie die Seite, und die anderen sind etwas heller (Neutral 900). Der Balken ist hellblau (Blau 300).

Hat jemand auf dem Gerät mehr Kontrast eingestellt, haben alle Tabs einen kräftigen Rahmen (siehe [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast)). Bei Tabs, die nicht gewählt sind, wird dieser Rahmen unter dem Zeiger doppelt so stark.

In den Kontrastmodi von Windows verschwinden die Flächen, und die Rahmen bleiben. Bei den Tabs, die nicht gewählt sind, haben Name und Rahmen die Systemfarbe für Links, beim gewählten die für Text. Steht der Zeiger auf einem Tab, der nicht gewählt ist, hat dieser einen Rahmen von 2&#8239;px in der Hervorhebungsfarbe.

Auf Papier stehen alle Abschnitte untereinander, und die Namen fehlen. Deshalb braucht jeder Abschnitt eine eigene Überschrift. Nur in den Bildern dieser Seite, die man nicht bedienen kann, werden die Namen gedruckt.

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf den gewählten Tab, dann auf seinen Abschnitt und danach auf Links und Bedienelemente darin. Nur für die Links braucht Safari auf dem Mac eine [Einstellung für die Tabulatortaste](/komponenten/#web-tabulatortaste-in-safari-auf-dem-mac). |
| Pfeiltaste nach rechts oder links | Wählt den Tab daneben und zeigt gleich seinen Abschnitt. Nach dem letzten Tab kommt wieder der erste. Wer die Taste gedrückt hält, kommt nur einen Tab weiter. Sonst könnten Bilder in den Abschnitten schnell hintereinander aufblitzen. |
| Pos1, Ende | Wählt den ersten oder den letzten Tab |
| Eingabetaste oder Leertaste | Wählt den Tab mit dem Fokus. Meist ist er schon gewählt. |

- Ein Abschnitt ist sofort da, ohne Bewegung. Nur der Abschnitt wechselt, die Tabs bleiben an ihrem Platz.
- Wenn die Seite lädt, ist der erste Tab gewählt. Führt die Adresse zu einem anderen Abschnitt, ist dessen Tab gewählt. So kann man jeden Abschnitt verlinken.
- Die Adresse der Seite nennt den gewählten Abschnitt, etwa mit `#kontrast-mac` am Ende. Nach dem Neuladen ist er noch da, und wer die Adresse verschickt, schickt ihn mit. Stehen auf einer Seite zweimal Tabs, nennt die Adresse nur die letzte Wahl.
- Der Button „Zurück“ des Browsers führt zur vorigen Seite, nicht zum zuvor gewählten Tab. Sonst müsste man durch jeden Tab zurück, an dem man mit den Pfeiltasten vorbeigekommen ist.
- Die Suche des Browsers findet auch Wörter in einem Abschnitt, der nicht zu sehen ist, und wählt dann dessen Tab. Chrome und Edge können das ab Version&nbsp;102, Firefox ab Version&nbsp;139 und Safari ab Version&nbsp;26.2. In Safari und in Firefox bis Version&nbsp;147 sieht man danach den Anfang des Abschnitts, nicht die Fundstelle.
- Wer die Seite kopiert oder in der Leseansicht des Browsers liest, bekommt nur den Abschnitt, der gerade zu sehen ist.
- Wird die Spalte schmal oder wieder breit, weil jemand den Bildschirm vergrößert oder das Smartphone dreht, bleibt der Absatz im Fenster, den man gerade liest. In der breiten Spalte ist dann sein Abschnitt offen.
- Auch der Fokus geht nicht verloren, wenn sich die Breite ändert. Stand er auf einem Namen oder einem Link, der danach zu weit weg oder verborgen ist, bekommt ihn der Abschnitt, den man gerade liest.

In einer schmalen Spalte sind die Namen gewöhnliche Links. Die Tabulatortaste geht dann von Link zu Link, und die Pfeiltasten scrollen die Seite.

## Barrierefreiheit

### Name, Rolle und Zustand

- Im HTML bestehen Tabs aus einer Liste mit Links und allen Abschnitten darunter. Das versteht jeder Browser, auch ohne Skript und ohne CSS.
- Nur wo Platz für die Reihe ist, ergänzt ein Skript die Rollen `tablist`, `tab` und `tabpanel`. Dann sagt NVDA bei jedem Namen „Tab“, dazu etwa „ausgewählt“ und „1 von 4“.
- Wo die Namen Links sind, hören Menschen mit Screenreader „Link“. So passen Rolle und Aussehen zusammen, sobald das Skript läuft.
- Für Screenreader hat auch die Liste einen Namen, der sagt, was man wählt, etwa „Dein Gerät“.
- Nur der offene Abschnitt hat eine Rolle und den Namen seines Tabs, und nur er kann den Fokus bekommen. So führt die Tabulatortaste vom Tab zum Text.
- In einer schmalen Spalte bekommt ein Abschnitt den Fokus nur, wenn sich die Breite ändert. Dann ist er für Screenreader eine Gruppe mit dem Namen seines Links.
- Jeder Abschnitt beginnt mit einer Überschrift, eine Ebene tiefer als die über den Tabs.

### Zielgröße

Jeder Tab ist mindestens 48&#8239;px hoch und 44&#8239;px breit (Erfolgskriterium 2.5.5).

Zwischen zwei Tabs liegen nur 4&#8239;px statt der 8&#8239;px aus [Prinzip&nbsp;5](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand). So sieht man, dass die Tabs eine Reihe bilden. Wer den falschen trifft, wählt mit dem nächsten Klick den richtigen, und nichts geht dabei verloren.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Nicht gewählt: `anthracite` auf `blue-75` | hell | 11,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Nicht gewählt: `gray-light` auf `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Gewählt: `blue-800` auf Weiß `neutral-0` | hell | 10,8&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Gewählt: `neutral-50` auf `neutral-950` | dunkel | 16,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Unter dem Zeiger: Name auf der getönten Fläche | hell | 11,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Unter dem Zeiger: Name auf der getönten Fläche | dunkel | 12,2&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Balken `blue` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-600` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Rahmen `neutral-400` auf `neutral-950` | dunkel | 6,6&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |

Die Fläche der Tabs, die nicht gewählt sind, hebt sich mit 1,1&#8239;:&#8239;1 nur wenig von der Seite ab, im dunklen Modus mit 1,2&#8239;:&#8239;1. Ihr feiner Rahmen erreicht 1,9&#8239;:&#8239;1, im dunklen Modus 2,3&#8239;:&#8239;1. Beides muss man nicht erkennen: Der Name hat genug Kontrast, und welcher Tab gewählt ist, zeigen Balken, kräftiger Rahmen und Schrift.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.3.1 Grenzwert von dreimaligem Blitzen oder weniger, 2.4.3 Fokus-Reihenfolge, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.10 Abschnittsüberschriften, 2.4.13 Fokus-Aussehen, 2.5.3 Beschriftung im Namen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.1 Bei Fokus, 4.1.2 Name, Rolle, Wert.

## Inhaltliche Richtlinien

- Zuerst kommt, was die meisten brauchen. Den ersten Abschnitt sehen alle, die anderen sieht nur, wer klickt.
- Die Überschrift eines Abschnitts ist auch ohne seinen Tab verständlich: „Mehr Kontrast auf dem Mac“ statt „Anleitung“. In einer schmalen Spalte und auf Papier steht kein Tab darüber.
- Ein Abschnitt verweist nicht auf einen anderen, etwa mit „wie beim Mac“. Denn der andere ist gerade nicht zu sehen.
- In einem Abschnitt stehen Absätze, Listen, Bilder und Links, aber keine weiteren Tabs und kein Accordion.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Eine Anleitung für Mac, iPhone, Android und Windows | Eine Anleitung in vier Schritten, jeder in einem eigenen Tab |
| „Mac“, „iPhone“, „Android“: lauter Geräte | „Mac“, „Fragen“, „Kontakt“: Namen ohne gemeinsames Thema |
| „Mehr Kontrast auf dem Mac“ als Überschrift | „Anleitung“ als Überschrift in jedem Abschnitt |
| In einer schmalen Spalte eine Liste mit Links | Eine Reihe von Tabs, die man zur Seite schieben muss |
| Ein Tab weniger, wenn ein Abschnitt fehlt | Ein grauer Tab, den man nicht wählen kann |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.tabs` | Auf einem `<div>` um die Namen und die Abschnitte. An seiner Breite misst das CSS den Platz. |
| `data-has-script` | Auf demselben `<div>`: Ein Skript läuft. Es setzt das Attribut selbst. Ab dann zeigt und verbirgt nur noch das Skript die Abschnitte. |
| `.tabs-list` | Auf `<ul role="list">`: die Namen. Nebeneinander haben sie keine Punkte, und eine Liste ohne Punkte nennt Safari nur mit dieser Rolle. |
| `aria-label` | Auf der Liste: was man wählt, etwa „Dein Gerät“ |
| `.tab` | Auf `<a>`: der Name eines Abschnitts. `href` führt zu dessen `id`. |
| `data-words` | Auf dem Tab: noch einmal sein Name. So hält das CSS den Platz für die Schrift in Semibold frei, und kein Name rückt, wenn man einen anderen wählt. |
| `.tab-panel` | Auf `<section>`: ein Abschnitt mit einer `id` und einer Überschrift |

```html
<h2>Mehr Kontrast einstellen</h2>
<div class="tabs">
  <ul class="tabs-list" role="list"
    aria-label="Dein Gerät">
    <li>
      <a class="tab" href="#kontrast-mac"
        data-words="Mac">Mac</a>
    </li>
    <li>
      <a class="tab" href="#kontrast-android"
        data-words="Android">Android</a>
    </li>
  </ul>
  <section class="tab-panel" id="kontrast-mac">
    <h3>Mehr Kontrast auf dem Mac</h3>
    <p>
      Öffne die Systemeinstellungen, dann
      „Bedienungshilfen“ und „Anzeige“.
    </p>
  </section>
  <section class="tab-panel" id="kontrast-android">
    <h3>Mehr Kontrast auf Android</h3>
    <p>Öffne die Einstellungen, dann „Display“.</p>
  </section>
</div>
```

### Skript für Websites ohne Vue

Wo Skripte erlaubt sind, zeigt das CSS die Tabs schon, bevor das Skript läuft. Darunter steht dann der erste Abschnitt. So springt nichts, während die Seite lädt.

Führt die Adresse zu einem anderen Abschnitt, zeigt Firefox gleich diesen. Chrome, Edge und Safari kennen das Ziel erst, wenn alle Skripte der Seite geladen sind. So lange steht dort der erste Abschnitt.

Das folgende Skript ergänzt, was CSS nicht kann. Es setzt die Rollen für Screenreader, wechselt den Abschnitt und schreibt ihn in die Adresse. Wird die Spalte schmal, nimmt es die Rollen wieder weg. Etwa die Hälfte des Skripts sorgt dafür, dass dabei niemand beim Lesen die Stelle verliert.

```js
// Ob Tabs Platz haben, entscheidet das CSS. Das Skript
// ergänzt die Rollen für Screenreader und die Tasten.
for (const tabs of document.querySelectorAll('.tabs')) {
  const list = tabs.querySelector('.tabs-list')
  const names = [...list.querySelectorAll('.tab')]
  const panels = [...tabs.querySelectorAll('.tab-panel')]
  let areTabs = false
  let current = -1
  let place = null
  let end = null
  let isChoice = true
  let highest = Infinity

  const box = (part) => part.getBoundingClientRect()
  const hasRoom = () =>
    getComputedStyle(list).getPropertyValue('--dbf-tabs') !== ''
  const set = (element, name, value) => {
    if (value === null) element.removeAttribute(name)
    else element.setAttribute(name, value)
  }

  // Schreibt Rollen und Zustände ins HTML. Fehlt der
  // Platz, bleiben Links und Abschnitte übrig.
  const render = (focused = document.activeElement) => {
    const ifTabs = (value) => (areTabs ? value : null)
    set(list, 'role', areTabs ? 'tablist' : 'list')
    names.forEach((name, i) => {
      const panel = panels[i]
      const isOpen = areTabs && i === current
      const isClosed = areTabs && !isOpen
      // Ohne Tabs behält ein Abschnitt den Fokus, den er hat.
      const hasFocus = !areTabs && panel === focused
      const role = isOpen ? 'tabpanel' : hasFocus ? 'group' : null
      name.id = `${panel.id}-tab`
      set(name.parentElement, 'role', ifTabs('none'))
      set(name, 'role', ifTabs('tab'))
      set(name, 'aria-controls', ifTabs(panel.id))
      set(name, 'aria-selected', ifTabs(isOpen))
      set(name, 'tabindex', ifTabs(isOpen ? 0 : -1))
      // Nur der offene Abschnitt bekommt Rolle und Fokus.
      // Die anderen findet die Suche des Browsers trotzdem.
      set(panel, 'role', role)
      set(panel, 'aria-labelledby', role && name.id)
      set(panel, 'tabindex', isOpen ? 0 : hasFocus ? -1 : null)
      set(panel, 'hidden', isClosed ? 'until-found' : null)
    })
  }

  const show = (index) => {
    current = index
    render()
    remember()
  }

  // Sucht das Element, zu dem die Adresse führt. `:target`
  // gilt in Safari oft erst, wenn das Skript schon läuft.
  const findTarget = () => {
    const { hash, href } = location
    const isTarget = ({ id }) =>
      id && new URL(`#${id}`, href).hash === hash
    return [
      ...tabs.querySelectorAll('.tab-panel, .tab-panel [id]'),
    ].find(isTarget)
  }

  const update = () => {
    const fit = hasRoom()
    // Am Anfang gilt der Abschnitt, zu dem die Adresse führt.
    // Nennt sie keinen, gilt der, den das CSS zeigt.
    if (current < 0) {
      const target = findTarget()
      current = panels.findIndex((panel) =>
        target
          ? panel.contains(target)
          : panel.getClientRects().length > 0,
      )
    }
    // Von jetzt an entscheidet das Skript.
    set(tabs, 'data-has-script', '')
    if (fit !== areTabs) {
      const focus = tabs.querySelector(
        ':focus-visible, .tab:focus',
      )
      // Auch wer den Text nach den Tabs liest, behält seine
      // Stelle.
      const line = end > 0 ? end : box(tabs).bottom
      areTabs = fit
      render()
      if (place) keep(place, focus)
      else if (end !== null) holdAt(tabs, line - box(tabs).height)
    }
    // Mit der Breite hat sich alles verschoben.
    highest = Infinity
    remember()
  }
  new ResizeObserver(update).observe(list)

  // Merkt sich, was jemand gerade liest und wo es steht.
  const remember = () => {
    // Das CSS hat schon gewechselt, das Skript noch nicht.
    if (current < 0 || hasRoom() !== areTabs) return
    // Eine Wahl zählt, bis jemand wieder nach oben scrollt
    // oder darüber etwas aufklappt.
    const { top, bottom } = box(tabs)
    if (top > highest + 24) isChoice = false
    highest = Math.min(highest, top)
    // Browser runden: Was am oberen Rand steht, kann einen
    // halben Pixel darüber liegen.
    const isInWindow = (part) =>
      part && box(part).top > -1 && box(part).top < innerHeight
    const isAtTop = (part) =>
      part &&
      box(part).bottom > 0 &&
      box(part).top < innerHeight / 3
    // Die Adresse nennt den Abschnitt, den jemand gewählt hat.
    const isChosen = (name, i) =>
      isChoice &&
      name.hash === location.hash &&
      isInWindow(panels[i].firstElementChild)
    const hasFocus = (panel, i) =>
      [panel, names[i]].some((part) =>
        part.contains(document.activeElement),
      )
    let link = tabs.querySelector('.tab-panel :focus-visible')
    if (!isInWindow(link)) link = null

    // Dieser Abschnitt ist offen, wenn die Spalte breit wird.
    if (!areTabs) {
      const index = [
        panels.findIndex((panel) => panel.contains(link)),
        names.findIndex(isChosen),
        panels.findLastIndex(isAtTop),
        panels.findIndex(hasFocus),
      ].find((i) => i >= 0)
      current = index ?? current
    }

    // Im Fenster bleibt der Link mit dem Fokusrahmen, sonst
    // der oberste Absatz des Abschnitts. Stehen direkt darüber
    // noch die Namen, bleiben sie.
    const first = [...panels[current].children].find(
      (part) => box(part).bottom > 0,
    )
    const isRead =
      isAtTop(first) || isChosen(names[current], current)
    const isBelowNames = current === 0 && isInWindow(list)
    const part =
      link ??
      (isRead && !isBelowNames ? first : isAtTop(list) && list)
    place = part && { part, ...box(part).toJSON() }
    // Ist der ganze Abschnitt vorbei, zählt das Ende der Tabs.
    end = first ? null : bottom
  }
  const options = { capture: true, passive: true }
  document.addEventListener('scroll', remember, options)
  tabs.addEventListener('focusin', remember)
  // Auch wenn darüber etwas aufklappt, lädt oder erscheint
  let isFirstLook = true
  const above = new ResizeObserver(() => {
    remember()
    // Ändert sich im selben Moment noch etwas, meldet Safari
    // einen Fehler. Deshalb geht es im nächsten Bild weiter.
    if (!isFirstLook) {
      above.disconnect()
      requestAnimationFrame(watchAbove)
    }
    isFirstLook = false
  })
  const watchAbove = () => {
    isFirstLook = true
    for (let part = tabs; part; part = part.parentElement) {
      let before = part
      while ((before = before.previousElementSibling)) {
        above.observe(before)
      }
    }
  }
  watchAbove()
  const arrivals = new MutationObserver(watchAbove)
  let around = tabs
  while ((around = around.parentElement)) {
    arrivals.observe(around, { childList: true })
  }

  // Die Spalte ist schmal oder breit geworden: Was jemand
  // liest, bleibt an seinem Platz.
  const keep = ({ part, top, height }, focus) => {
    const panel = panels[current]
    // Zum Titel gehören die Namen, sobald sie darüber stehen.
    const isTitle = part === panel.firstElementChild
    const first = isTitle && areTabs ? list : part
    // Von einem Absatz bleibt derselbe Teil über dem Fenster.
    const isCut = top < 0 && first !== list
    const cut = (top * box(part).height) / height
    const line = innerHeight / 3
    holdAt(first, isCut ? cut : Math.min(Math.max(top, 0), line))
    // Ist der Fokus nicht mehr dabei, geht er zum Abschnitt.
    const isName = first === list && names.includes(focus)
    if (!focus || isName || panel.contains(focus)) return
    render(panel)
    panel.focus({ preventScroll: true })
  }

  const choose = (event, index) => {
    event.preventDefault()
    // Hält jemand die Taste gedrückt, zählt sie nur einmal.
    // Sonst könnten Bilder in den Abschnitten aufblitzen.
    if (event.repeat) return
    show(index)
    names[index].focus()
    // Die Adresse nennt den gewählten Abschnitt.
    const { hash } = names[index]
    history.replaceState(history.state, '', hash)
    startChoice()
  }
  const startChoice = () => {
    isChoice = true
    highest = Infinity
    remember()
  }

  names.forEach((name, index) =>
    name.addEventListener('click', (event) => {
      const { ctrlKey, metaKey, shiftKey, altKey } = event
      const isOther = ctrlKey || metaKey || shiftKey || altKey
      if (areTabs && !isOther) choose(event, index)
    }),
  )

  list.addEventListener('keydown', (event) => {
    const { key, target, ctrlKey, metaKey, altKey } = event
    if (!areTabs || ctrlKey || metaKey || altKey) return
    const isRtl = getComputedStyle(list).direction === 'rtl'
    const index = names.indexOf(target)
    const count = names.length
    const next = {
      ArrowRight: index + (isRtl ? -1 : 1),
      ArrowLeft: index + (isRtl ? 1 : -1),
      Home: 0,
      End: count - 1,
      ' ': index,
    }[key]
    if (next === undefined) return
    choose(event, (next + count) % count)
  })

  // Die Suche des Browsers oder ein Link führt zu einem
  // Abschnitt, der gerade nicht zu sehen ist.
  tabs.addEventListener('beforematch', ({ target }) => {
    show(panels.indexOf(target))
    target.scrollIntoView()
  })
  addEventListener('hashchange', () => {
    const target = findTarget()
    const index = panels.findIndex((panel) =>
      panel.contains(target),
    )
    if (areTabs && index >= 0 && index !== current) {
      show(index)
      target.scrollIntoView()
    }
    startChoice()
  })
}

// Scrollt um das Element herum, bis es wieder an seinem Platz
// steht: einen Dialog, eine Spalte oder die ganze Seite.
function holdAt(element, top) {
  const moved = () => element.getBoundingClientRect().top - top
  let box = element.parentElement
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
```

## Schnittstelle: Vue und Nuxt

Die Abschnitte zu Vue und Jetpack Compose beschreiben nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfTabs` und `DbfTab`

```vue-html
<h2>Mehr Kontrast einstellen</h2>
<DbfTabs label="Dein Gerät" :heading-level="3">
  <DbfTab
    id="kontrast-mac"
    label="Mac"
    title="Mehr Kontrast auf dem Mac">
    <p>
      Öffne die Systemeinstellungen, dann
      „Bedienungshilfen“ und „Anzeige“.
    </p>
  </DbfTab>
  <DbfTab
    id="kontrast-android"
    label="Android"
    title="Mehr Kontrast auf Android">
    <p>Öffne die Einstellungen, dann „Display“.</p>
  </DbfTab>
</DbfTabs>
```

```ts
// DbfTabs
const { label, headingLevel } = defineProps<{
  label: string
  headingLevel: 2 | 3 | 4 | 5 | 6
}>()

const selected = defineModel<string>()

defineSlots<{ default(): unknown }>()
```

```ts
// DbfTab
const { id, label, title } = defineProps<{
  id: string
  label: string
  title: string
}>()

defineSlots<{ default(): unknown }>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `label` | Prop von `DbfTabs` | `string` | – | Pflicht. Was man wählt, etwa „Dein Gerät“. Screenreader lesen es vor. |
| `headingLevel` | Prop von `DbfTabs` | `2 \| 3 \| 4 \| 5 \| 6` | – | Pflicht. Die Ebene der Überschriften in den Abschnitten, eine tiefer als die Überschrift über den Tabs, nach einer `<h2>` also `3` |
| `v-model` | Model von `DbfTabs` | `string` | – | Die `id` des offenen Abschnitts. Ohne `v-model` merkt sich die Komponente die Wahl selbst. |
| `id` | Prop von `DbfTab` | `string` | – | Pflicht. Die `id` des Abschnitts. Ein Link mit dieser `id` am Ende führt direkt zum Abschnitt. |
| `label` | Prop von `DbfTab` | `string` | – | Pflicht. Der Name im Tab |
| `title` | Prop von `DbfTab` | `string` | – | Pflicht. Die Überschrift des Abschnitts |
| `default` | Slot von `DbfTabs` | – | – | Zwei bis vier `DbfTab` |
| `default` | Slot von `DbfTab` | – | – | Der Inhalt des Abschnitts unter der Überschrift |

Der Server liefert die Namen als Links und alle Abschnitte aus. Das CSS zeigt sie sofort als Tabs, wo Platz ist. Danach macht die Komponente dasselbe wie das Skript für [Websites ohne Vue](#skript-fur-websites-ohne-vue).

Welcher Abschnitt zuerst offen ist, liest die Komponente wie das Skript aus `location.hash`. Nach `:target` kann sie nicht fragen, denn Vue Router wechselt die Seite ohne Neuladen, und der Browser kennt dann kein Ziel.

Lass das Model am Anfang leer. Nennst du dort schon einen Abschnitt, sieht man ihn erst, wenn die Skripte geladen sind. Sobald die Skripte geladen sind, schreibt die Komponente den offenen Abschnitt selbst ins Model, auch wenn noch niemand gewählt hat.

Stehen alle Abschnitte untereinander, bleibt im Model der Abschnitt, der zuletzt offen war. Ein Link zu einem anderen Abschnitt ändert das Model sofort. Wer nur weiterliest, ändert es erst, wenn die Tabs wieder Platz haben.

Nur ein Punkt ist anders als beim Skript: Die Komponente schreibt den gewählten Abschnitt mit `router.options.history.replace()` in die Adresse. Mit `history.replaceState()` stünde nach „Zurück“ wieder die alte da, und mit `router.replace()` würde eine Seite mit Nuxt scrollen.

Beim Entwickeln warnt die Komponente in zwei Fällen:

- Es gibt weniger als zwei oder mehr als vier Abschnitte.
- Zwei Abschnitte haben dieselbe `id`.

## Schnittstelle: Jetpack Compose

```kotlin
data class DbfTab<T>(
    val value: T,
    val label: String,
    val title: String,
)

@Composable
fun <T> DbfTabs(
    selected: T,
    onSelect: (T) -> Unit,
    tabs: List<DbfTab<T>>,
    label: String,
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.(T) -> Unit,
)
```

```kotlin
DbfTabs(
    selected = model.device,
    onSelect = { model.device = it },
    tabs = listOf(
        DbfTab(
            value = Device.Mac,
            label = "Mac",
            title = "Mehr Kontrast auf dem Mac",
        ),
        DbfTab(
            value = Device.Android,
            label = "Android",
            title = "Mehr Kontrast auf Android",
        ),
    ),
    label = "Dein Gerät",
) { device ->
    Text(contrastSteps(device))
}
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/tabs_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/tabs_light.png" alt="Zwei Tabs, Mac und Android. „Mac“ ist gewählt, darunter steht seine Anleitung" width="360" height="334"></picture></div><figcaption class="example-caption">Das Beispiel in einer Android-App. Der Balken liegt unter dem gewählten Namen.</figcaption></figure>

- Grundlage ist `SecondaryTabRow` aus Material&nbsp;3 mit einem `Tab` für jeden Abschnitt. Für Tabs innerhalb einer Seite empfiehlt Google diese Form (siehe [Quellen](#quellen)).
- Der Balken liegt an der Unterkante des gewählten Tabs, wie Menschen es von Android kennen. Er ist 4&#8239;dp stark (`DbfTokens.Sizes.borderAccent`) und hat die Farbe `ornament`. Er gleitet nicht zum nächsten Tab, sondern ist sofort dort. Eine Linie in `borderControl` trennt die Tabs vom Abschnitt.
- Der gewählte Name steht in Semibold in der Farbe `heading`, die anderen stehen in `text`.
- Alle Tabs einer Reihe sind gleich breit und stoßen aneinander, wie in Material. Neben jedem Namen bleiben auf beiden Seiten mindestens 16&#8239;dp (`DbfTokens.Sizes.space4`). So haben „Mac“, „iPhone“ und „Android“ auf den meisten Smartphones nebeneinander Platz.
- Haben die Namen bei großer Schrift nebeneinander keinen Platz, stehen alle Abschnitte untereinander, jeder unter seiner Überschrift. Die Namen fehlen dann. Zwischen zwei Wörtern darf ein Name umbrechen, mitten im Wort nicht.
- `title` ist auch für TalkBack eine Überschrift, gesetzt mit `Modifier.semantics { heading() }`. Sie ist so groß wie eine Überschrift mit `level = 3` (siehe [`DbfHeading`](/digital/android#uberschrift-dbfheading)). Die Überschrift über den Tabs bekommt dann `level = 2`.
- Die Überschrift steht 24&#8239;dp unter der Linie und der Inhalt 16&#8239;dp unter der Überschrift. Stehen die Abschnitte untereinander, liegen 32&#8239;dp dazwischen.
- TalkBack erfährt von Material, welcher Tab ausgewählt ist. Wie es das ansagt und wo es `label` vorliest, ist auf einem Gerät noch zu prüfen.
- Jeder Tab ist mindestens 48&#8239;dp hoch (`DbfTokens.Sizes.targetAndroid`).
- Mit einer Tastatur führen die Tabulatortaste und die Pfeiltasten von Tab zu Tab, wie überall in Android. Erst die Leertaste oder die Eingabetaste wählt.
- Der Fokusrahmen liegt innen im Tab und endet über dem Balken. Denn Material schneidet ab, was über die Reihe hinausragt.
- Dreht jemand das Smartphone, baut Android den Bildschirm neu auf. Haben die Namen danach nebeneinander Platz, ist der Abschnitt zu sehen, den man zuletzt gewählt hat.
- Passt `selected` zu keinem Abschnitt, ist der erste gewählt. Beim Entwickeln warnt die Komponente davor, außerdem in denselben Fällen wie in Vue.

## In iOS-Apps

Tabs innerhalb einer Seite gibt es unter iOS nicht. Apple empfiehlt stattdessen Segmente (siehe [Quellen](#quellen)). Eine iOS-App nimmt deshalb den [Segmented Button in SwiftUI](/komponenten/segmented-button#schnittstelle-swiftui) und zeigt darunter den gewählten Abschnitt.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-surface-calm` | Fläche der Tabs, die nicht gewählt sind |
| `--dbf-color-role-background` | Fläche des gewählten Tabs |
| `--dbf-color-role-text`, `--dbf-color-role-heading` | Name, gewählt in der Farbe der Überschriften |
| `--dbf-color-role-calm-link-hover` | Name unter dem Zeiger |
| `--dbf-color-role-calm-link`, `--dbf-tint-hover` | Hauch der Linkfarbe unter dem Zeiger, 0,08 |
| `--dbf-color-role-ornament`, `--dbf-border-accent` | Farbe und Stärke des Balkens |
| `--dbf-color-role-border-control`, `--dbf-border-hairline` | Rahmen um den gewählten Tab und seinen Abschnitt |
| `--dbf-color-role-border` | Feiner Rahmen der Tabs, die nicht gewählt sind |
| `--dbf-border-control` | Rahmen unter dem Zeiger in einem Kontrastmodus |
| `--dbf-link-underline`, `--dbf-link-underline-hover`, `--dbf-link-underline-offset` | Unterstreichung der Links in einer schmalen Spalte |
| `--dbf-target-web`; in Compose `DbfTokens.Sizes.targetAndroid` (48&#8239;dp) | Mindestbreite eines Tabs und Mindesthöhe der Links; in Compose Mindesthöhe eines Tabs |
| `--dbf-text-measure-reading` | Größte Breite |
| `--dbf-container-tabs-two`, `--dbf-container-tabs-three`, `--dbf-container-tabs-four` | Breite der Spalte, ab der aus den Links Tabs werden: 18&#8239;rem bei zwei Abschnitten, 27&#8239;rem bei drei, 36&#8239;rem bei vier |

## Verwandte Komponenten

- [Accordion](/komponenten/accordion){lang=en} – für mehr Abschnitte und für längere Namen
- [Segmented Button](/komponenten/segmented-button){lang=en} – zeigt denselben Inhalt auf eine andere Art
- [Navigation](/komponenten/navigation) – führt zu anderen Seiten
- [Disclosure](/komponenten/disclosure){lang=en} – für einen einzelnen Bereich
- [Ribbon](/komponenten/ribbon){lang=en} – hat Tabs, von denen jeder eine Toolbar zeigt
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- GOV.UK Design System (2026): [Tabs](https://design-system.service.gov.uk/components/tabs/){lang=en} – nicht alle bemerken Tabs oder verstehen sie; zuerst ohne Tabs testen; auf kleinen Bildschirmen und ohne JavaScript stehen alle Abschnitte untereinander. „Zurück“ führt dort anders als bei uns zum zuvor gewählten Tab.
- Blackwood (2018, 2026 überarbeitet): [Avoid Using “Horizontal Tabs” for the Main Product Page Sections](https://baymard.com/research-articles/avoid-horizontal-tabs){lang=en}. <span lang="en">Baymard Institute</span> – Tests mit Online-Shops: viele übersahen Abschnitte in Tabs; für Unterabschnitte ging es besser.
- Sunwall (2024): [Tabs, Used Right](https://www.nngroup.com/articles/tabs-used-right/){lang=en}. <span lang="en">Nielsen Norman Group</span> – mindestens zwei Zeichen für den gewählten Tab, eine einzige Reihe, kurze Namen; Tabs und Navigation sollen verschieden aussehen.
- W3C (2026): [Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span> – Rollen und Tasten; die Pfeiltasten wählen sofort, wenn der Abschnitt ohne Verzögerung erscheint.
- Google (2026): [Tabs | Jetpack Compose](https://developer.android.com/develop/ui/compose/components/tabs){lang=en}. <span lang="en">Android Developers</span> – zwei Formen, eine davon für Tabs innerhalb einer Seite.
- Apple (2023): [Tab views](https://developer.apple.com/design/human-interface-guidelines/tab-views){lang=en}. <span lang="en">Human Interface Guidelines</span> – auf iPhone und iPad nicht vorgesehen.
- Mozilla (2026): [hidden](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden){lang=en} – der Wert `until-found` und welche Browser ihn kennen.
- NV Access (2026): [Deutsche Übersetzung von NVDA](https://github.com/nvaccess/nvda/blob/master/source/locale/de/LC_MESSAGES/nvda.po) – mit den Wörtern „Tab“, „ausgewählt“ und „1 von 4“.
