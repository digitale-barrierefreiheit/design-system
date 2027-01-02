---
title: Data Table
description: Eine Data Table zeigt viele gleich aufgebaute Einträge in Zeilen und Spalten, zum Sortieren, Filtern und Auswählen. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

<script setup>
import DataTableExample from '../.vitepress/theme/components/DataTableExample.vue'
</script>

# <span lang="en">Data Table</span>

<p class="lead">Eine Data Table ist eine Tabelle für viele Einträge, die alle gleich aufgebaut sind, etwa die Kriterien einer Norm oder die Mitglieder eines Vereins. Du kannst die Einträge sortieren und filtern. Du kannst auch mehrere auswählen und mit allen zugleich etwas tun, sie zum Beispiel drucken.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage" inert><div class="data-table" data-one="Kriterium" data-many="Kriterien" data-none="Wähle mindestens ein Kriterium aus."><form id="tabelle-erste" method="get"><div class="data-table-filters"><div class="field"><label class="field-label" for="tabelle-erste-suche">Name oder Nummer</label><input class="field-input" id="tabelle-erste-suche" name="suche" size="20" autocomplete="off" spellcheck="false" value="Fokus"></div><fieldset class="field-group"><legend class="field-legend">Stufe</legend><div class="actions"><label class="toggle-button"><input class="toggle-button-control" type="checkbox" name="stufe" value="a">A</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox" name="stufe" value="aa">AA</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox" name="stufe" value="aaa">AAA</label></div></fieldset><button type="submit" class="button-secondary">Filtern</button></div><div class="data-table-count"><p role="status">7 von 86 Kriterien</p><a href="/komponenten/data-table">Alle 86 Kriterien zeigen</a></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-erste-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-erste-sortierung" name="sortierung" data-size="27"><option value="kriterium-aufsteigend">Kriterium, aufsteigend</option><option value="kriterium-absteigend">Kriterium, absteigend</option><option value="stufe-aufsteigend" selected>Stufe, aufsteigend</option><option value="stufe-absteigend">Stufe, absteigend</option><option value="prinzip-aufsteigend">Prinzip, aufsteigend</option><option value="prinzip-absteigend">Prinzip, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><form method="post" autocomplete="off"><div class="data-table-choose-all"><label class="field-choice"><input class="field-checkbox demo-mixed" checked type="checkbox">Alle 7 auswählen</label></div><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Erfolgskriterien der WCAG&nbsp;2.2.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th class="data-table-choice" scope="col" role="columnheader"><span class="visually-hidden">Auswahl</span></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-erste" name="sortierung" value="kriterium-aufsteigend">Kriterium</button></th><th scope="col" role="columnheader" aria-sort="ascending"><button type="submit" class="data-table-sort" form="tabelle-erste" name="sortierung" value="stufe-absteigend">Stufe</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-erste" name="sortierung" value="prinzip-aufsteigend">Prinzip</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="2.4.3"><span class="visually-hidden">2.4.3 Fokus-Reihenfolge</span></label></td><th scope="row" role="rowheader">2.4.3 Fokus-Reihenfolge</th><td role="cell" data-label="Stufe">A</td><td role="cell" data-label="Prinzip">Bedienbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="3.2.1"><span class="visually-hidden">3.2.1 Bei Fokus</span></label></td><th scope="row" role="rowheader">3.2.1 Bei Fokus</th><td role="cell" data-label="Stufe">A</td><td role="cell" data-label="Prinzip">Verständlich</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.13"><span class="visually-hidden">1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus</span></label></td><th scope="row" role="rowheader">1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="2.4.7" checked><span class="visually-hidden">2.4.7 Fokus sichtbar</span></label></td><th scope="row" role="rowheader">2.4.7 Fokus sichtbar</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Bedienbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="2.4.11" checked><span class="visually-hidden">2.4.11 Fokus nicht verdeckt (Minimum)</span></label></td><th scope="row" role="rowheader">2.4.11 Fokus nicht verdeckt (Minimum)</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Bedienbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="2.4.12"><span class="visually-hidden">2.4.12 Fokus nicht verdeckt (erweitert)</span></label></td><th scope="row" role="rowheader">2.4.12 Fokus nicht verdeckt (erweitert)</th><td role="cell" data-label="Stufe">AAA</td><td role="cell" data-label="Prinzip">Bedienbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="2.4.13"><span class="visually-hidden">2.4.13 Fokus-Aussehen</span></label></td><th scope="row" role="rowheader">2.4.13 Fokus-Aussehen</th><td role="cell" data-label="Stufe">AAA</td><td role="cell" data-label="Prinzip">Bedienbar</td></tr></tbody></table></div><div class="data-table-actions" id="tabelle-erste-aktionen" tabindex="-1"><div aria-live="assertive"></div><button type="submit" class="button" aria-describedby="tabelle-erste-auswahl">Prüfliste drucken</button><p class="data-table-chosen" id="tabelle-erste-auswahl">2 Kriterien ausgewählt</p></div></form><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Bild einer Data Table: Sieben Kriterien passen zum Suchwort „Fokus“. Sie sind nach der Stufe sortiert, und zwei sind ausgewählt.</figcaption></figure>

## Wann verwenden

Nimm eine Data Table, wenn beide Punkte zutreffen:

- Es gibt viele Einträge, und alle sind gleich aufgebaut, etwa aus Name, Stufe und Prinzip.
- Man sucht bestimmte Einträge, vergleicht Einträge miteinander oder tut etwas mit mehreren zugleich.

Das sind drei der vier wichtigsten Dinge, die Menschen in großen Tabellen tun (siehe [Quellen](#quellen)). Das vierte ist, einen einzelnen Eintrag zu bearbeiten. Das geht auf seiner eigenen Seite, und sein Name in der Tabelle wird zum Link dorthin.

## Wann nicht verwenden

- Zum Lesen und Nachschlagen genügt eine [einfache Tabelle](/digital/bausteine#breite-tabellen-table-scroll), etwa für Maße, Mitgliedsbeiträge oder Öffnungszeiten.
- Hat jeder Eintrag nur einen Namen und sonst keine Angaben, nimmst du eine [Linkliste](/komponenten/link#linkliste). Zum Auswählen gibt es die [Selection List](/komponenten/selection-list).
- Liegen die Einträge auf mehreren Ebenen ineinander, etwa Dateien in Ordnern, nimmst du einen [Tree](/komponenten/tree).
- Die Zellen einer Data Table sind nur zum Lesen da. Einen Eintrag ändert man auf seiner eigenen Seite, in Feldern mit Beschriftung.
- In Apps für Android und iOS gibt es keine Data Table. Dort zeigt eine Liste von jedem Eintrag den Namen und das Wichtigste. Ein Fingertipp öffnet den ganzen Eintrag. Auch Apples Tabelle zeigt auf dem iPhone nur ihre erste Spalte.

## Anatomie

Die Data Table im Beispiel oben hat sechs Teile. Nimm nur die, die man wirklich braucht.

1. Filter (<span lang="en">filters</span>): höchstens drei Felder und der [Nebenbutton](/komponenten/button#varianten) „Filtern“.
2. Zahl (<span lang="en">count</span>): sagt, wie viele Einträge es gibt, etwa „86 Kriterien“. Ist etwas gefiltert, steht dort „7 von 86 Kriterien“, und ein Link daneben zeigt wieder alle.
3. „Alle auswählen“ (<span lang="en">choose all</span>): eine Checkbox genau über den Checkboxen der Zeilen.
4. Kopf (<span lang="en">head</span>): die Zeile mit den Namen der Spalten. Kann man nach einer Spalte sortieren, ist ihr Name ein Button mit zwei Pfeilen. Ist die Tabelle gerade nach dieser Spalte sortiert, bleibt ein einziger Pfeil, und unter dem Namen liegt ein blauer Balken. So findet man die Spalte auf einen Blick.
5. Zeile (<span lang="en">row</span>): ein Eintrag. Vorn steht sein Name. Kann man Zeilen auswählen, steht davor noch eine Checkbox.
6. Aktionen (<span lang="en">actions</span>): Buttons für alles, was man mit den ausgewählten Zeilen tun kann. Sie stehen unter der Tabelle. Hinter den Buttons steht, wie viele Zeilen ausgewählt sind.

## Varianten

### Nur zum Sortieren

Die kleinste Data Table hat weder Filter noch Checkboxen. In jeder Data Table gilt: Eine Spalte mit Zahlen ist rechtsbündig, und ihre Pfeile stehen vor dem Namen. So endet der Name genau über den Zahlen.

<figure class="example"><div class="example-stage" inert><div class="data-table"><form id="tabelle-zahlen" method="get"><div class="data-table-count"><p>5 Farben</p></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-zahlen-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-zahlen-sortierung" name="sortierung" data-size="34"><option value="farbe-aufsteigend">Farbe, aufsteigend</option><option value="farbe-absteigend">Farbe, absteigend</option><option value="kontrast-aufsteigend">Kontrast zu Weiß, aufsteigend</option><option value="kontrast-absteigend" selected>Kontrast zu Weiß, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Farben und ihr Kontrast zu Weiß.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-zahlen" name="sortierung" value="farbe-aufsteigend">Farbe</button></th><th scope="col" role="columnheader">Hexwert</th><th scope="col" role="columnheader" class="numeric" aria-sort="descending"><button type="submit" class="data-table-sort" form="tabelle-zahlen" name="sortierung" value="kontrast-aufsteigend">Kontrast zu Weiß</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><th scope="row" role="rowheader">Anthrazit</th><td role="cell" data-label="Hexwert"><span class="identifier">#2f3033</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="13.2">13,2&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Marineblau (Blau&nbsp;800)</th><td role="cell" data-label="Hexwert"><span class="identifier">#0d3f6b</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="10.8">10,8&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Blau&nbsp;700</th><td role="cell" data-label="Hexwert"><span class="identifier">#11558e</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="7.7">7,7&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Blau</th><td role="cell" data-label="Hexwert"><span class="identifier">#1d71b8</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="5.1">5,1&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Gelb</th><td role="cell" data-label="Hexwert"><span class="identifier">#fcea10</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="1.2">1,2&#8239;:&#8239;1</td></tr></tbody></table></div><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Eine Data Table, die man nur sortieren kann. Gerade steht der höchste Kontrast oben.</figcaption></figure>

Spalten, nach denen niemand sortiert, haben keinen Button, hier die Hexwerte.

### Linien oder Streifen

Normalerweise steht zwischen zwei Zeilen eine Linie. In der Variante mit Streifen ist jede zweite Zeile leicht getönt, und die Linien dazwischen fallen weg.

<figure class="example example-screen-only"><div class="example-stage" inert><div class="data-table data-table-with-stripes"><form id="tabelle-streifen" method="get"><div class="data-table-count"><p>5 Farben</p></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-streifen-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-streifen-sortierung" name="sortierung" data-size="46"><option value="farbe-aufsteigend">Farbe, aufsteigend</option><option value="farbe-absteigend">Farbe, absteigend</option><option value="kontrast-aufsteigend">Kontrast zu Weiß, aufsteigend</option><option value="kontrast-absteigend" selected>Kontrast zu Weiß, absteigend</option><option value="kontrast-dunkel-aufsteigend">Kontrast zu Neutral&nbsp;950, aufsteigend</option><option value="kontrast-dunkel-absteigend">Kontrast zu Neutral&nbsp;950, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Farben und ihr Kontrast zu unseren beiden Hintergründen.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-streifen" name="sortierung" value="farbe-aufsteigend">Farbe</button></th><th scope="col" role="columnheader">Hexwert</th><th scope="col" role="columnheader" class="numeric" aria-sort="descending"><button type="submit" class="data-table-sort" form="tabelle-streifen" name="sortierung" value="kontrast-aufsteigend">Kontrast&nbsp;zu <br>Weiß</button></th><th scope="col" role="columnheader" class="numeric"><button type="submit" class="data-table-sort" form="tabelle-streifen" name="sortierung" value="kontrast-dunkel-aufsteigend">Kontrast&nbsp;zu <br>Neutral&nbsp;950</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><th scope="row" role="rowheader">Anthrazit</th><td role="cell" data-label="Hexwert"><span class="identifier">#2f3033</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="13.2">13,2&#8239;:&#8239;1</td><td role="cell" class="numeric" data-label="Kontrast zu Neutral&nbsp;950" data-value="1.3">1,3&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Marineblau (Blau&nbsp;800)</th><td role="cell" data-label="Hexwert"><span class="identifier">#0d3f6b</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="10.8">10,8&#8239;:&#8239;1</td><td role="cell" class="numeric" data-label="Kontrast zu Neutral&nbsp;950" data-value="1.6">1,6&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Blau&nbsp;700</th><td role="cell" data-label="Hexwert"><span class="identifier">#11558e</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="7.7">7,7&#8239;:&#8239;1</td><td role="cell" class="numeric" data-label="Kontrast zu Neutral&nbsp;950" data-value="2.3">2,3&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Blau</th><td role="cell" data-label="Hexwert"><span class="identifier">#1d71b8</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="5.1">5,1&#8239;:&#8239;1</td><td role="cell" class="numeric" data-label="Kontrast zu Neutral&nbsp;950" data-value="3.4">3,4&#8239;:&#8239;1</td></tr><tr role="row"><th scope="row" role="rowheader">Gelb</th><td role="cell" data-label="Hexwert"><span class="identifier">#fcea10</span></td><td role="cell" class="numeric" data-label="Kontrast zu Weiß" data-value="1.2">1,2&#8239;:&#8239;1</td><td role="cell" class="numeric" data-label="Kontrast zu Neutral&nbsp;950" data-value="14.2">14,2&#8239;:&#8239;1</td></tr></tbody></table></div><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Dieselben Farben und ihr Kontrast zu beiden Hintergründen, mit Streifen.<span class="example-in-contrast-theme"> Im Kontrastmodus stehen statt der Streifen Linien zwischen den Zeilen.</span></figcaption></figure>

So entscheidest du dich:

- Kann man Zeilen auswählen, sind Linien die bessere Wahl. Eine ausgewählte Zeile ist selbst getönt und fällt zwischen Streifen weniger auf.
- Streifen passen zu Tabellen mit vier bis sechs Spalten, in denen man nur nachsieht. Sie sollen dem Auge helfen, auf dem weiten Weg in derselben Zeile zu bleiben.
- Alle Data Tables einer Website sehen gleich aus. Kann man in einer davon Zeilen auswählen, nimmst du überall Linien.

Ob Streifen beim Lesen helfen, ist umstritten. In einer Untersuchung mit 590 Menschen an Smartphones machten weder Linien noch Streifen die Antworten auf Fragen zu einer Tabelle schneller (Tensmeyer und andere 2023). Gemocht haben die Menschen aber beides. In einem Versuch im Internet waren die Antworten mit Streifen bei drei von acht Fragen genauer als mit Linien (Enders 2008). Bei den anderen fünf war kein Unterschied sicher.

Kräftiger dürfen die Streifen nicht sein, sonst hätten Links darauf zu wenig Kontrast. Weil sie so blass sind, sehen Menschen, die mehr Kontrast eingestellt haben, zusätzlich Linien. In den Kontrastmodi von Windows und auf Papier stehen nur Linien.

Für Streifen gibst du der Data Table die Zusatzklasse `.data-table-with-stripes`.

### Aktionen unter oder über der Tabelle

Normalerweise stehen die Aktionen unter der Tabelle. Dort kommt man an, wenn man alle Zeilen durchgesehen hat. In einer Variante stehen die Aktionen über der Tabelle.

<figure class="example example-screen-only"><div class="example-stage" inert><div class="data-table data-table-actions-at-top" data-one="Kriterium" data-many="Kriterien" data-none="Wähle mindestens ein Kriterium aus."><form id="tabelle-oben" method="get"><div class="data-table-count"><p role="status">3 von 86 Kriterien</p><a href="/komponenten/data-table">Alle 86 Kriterien zeigen</a></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-oben-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-oben-sortierung" name="sortierung" data-size="27"><option value="kriterium-aufsteigend" selected>Kriterium, aufsteigend</option><option value="kriterium-absteigend">Kriterium, absteigend</option><option value="stufe-aufsteigend">Stufe, aufsteigend</option><option value="stufe-absteigend">Stufe, absteigend</option><option value="prinzip-aufsteigend">Prinzip, aufsteigend</option><option value="prinzip-absteigend">Prinzip, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><form method="post" autocomplete="off"><div class="data-table-actions" id="tabelle-oben-aktionen" tabindex="-1"><div aria-live="assertive"></div><button type="submit" class="button" aria-describedby="tabelle-oben-auswahl">Prüfliste drucken</button><p class="data-table-chosen" id="tabelle-oben-auswahl">2 Kriterien ausgewählt</p></div><div class="data-table-choose-all"><label class="field-choice"><input class="field-checkbox demo-mixed" checked type="checkbox">Alle 3 auswählen</label></div><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Erfolgskriterien der WCAG&nbsp;2.2.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th class="data-table-choice" scope="col" role="columnheader"><span class="visually-hidden">Auswahl</span></th><th scope="col" role="columnheader" aria-sort="ascending"><button type="submit" class="data-table-sort" form="tabelle-oben" name="sortierung" value="kriterium-absteigend">Kriterium</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-oben" name="sortierung" value="stufe-aufsteigend">Stufe</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-oben" name="sortierung" value="prinzip-aufsteigend">Prinzip</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.3" checked><span class="visually-hidden">1.4.3 Kontrast (Minimum)</span></label></td><th scope="row" role="rowheader">1.4.3 Kontrast (Minimum)</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.6" checked><span class="visually-hidden">1.4.6 Kontrast (erhöht)</span></label></td><th scope="row" role="rowheader">1.4.6 Kontrast (erhöht)</th><td role="cell" data-label="Stufe">AAA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.11"><span class="visually-hidden">1.4.11 Nicht-Text-Kontrast</span></label></td><th scope="row" role="rowheader">1.4.11 Nicht-Text-Kontrast</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr></tbody></table></div></form><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Zwei Kriterien sind ausgewählt. Was man mit ihnen tun kann, steht hier über der Tabelle.</figcaption></figure>

Setz die Aktionen über die Tabelle, wenn mindestens einer dieser Punkte zutrifft:

- Viele Menschen arbeiten oft mit der Tabelle und kennen Buttons über einer Liste schon, etwa aus ihrem Mailprogramm.
- Am unteren Rand des Fensters bleibt auf deiner Website schon etwas anderes stehen, etwa ein Chat.

In allen Data Tables einer Website stehen die Aktionen an derselben Stelle. Einen Test, der beide Formen vergleicht, haben wir nicht gefunden.

Zwei Dinge sind anders, wenn die Aktionen über der Tabelle stehen:

- Die Fehlermeldung steht unter den Buttons statt darüber. So bewegt sich auch hier kein Button, wenn sie erscheint.
- Der Link „Zu den Aktionen“ steht hinter der letzten Zeile. Er führt zurück zu den Buttons, die im HTML vor allen Checkboxen stehen.

Für diese Form gibst du der Data Table die Zusatzklasse `.data-table-actions-at-top`. Außerdem stehen die Teile dann [in einer anderen Reihenfolge im HTML](#html-mit-den-aktionen-uber-der-tabelle).

### Aktionen in einer Toolbar

Ab drei Aktionen kannst du eine [Toolbar](/komponenten/toolbar) nehmen, unter oder über der Tabelle. Sie ordnet die Buttons in Gruppen, und vor jedem Wort darf ein Symbol stehen. Viele kennen das aus Programmen, die Dateien oder Nachrichten verwalten.

<figure class="example example-screen-only"><div class="example-stage" inert><div class="data-table data-table-actions-at-top" data-one="Datei" data-many="Dateien" data-none="Wähle mindestens eine Datei aus."><form id="tabelle-toolbar" method="get"><div class="data-table-count"><p role="status">3 Dateien</p></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-toolbar-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-toolbar-sortierung" name="sortierung" data-size="26"><option value="name-aufsteigend" selected>Name, aufsteigend</option><option value="name-absteigend">Name, absteigend</option><option value="groesse-aufsteigend">Größe, aufsteigend</option><option value="groesse-absteigend">Größe, absteigend</option><option value="geaendert-aufsteigend">Geändert, aufsteigend</option><option value="geaendert-absteigend">Geändert, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><form method="post" autocomplete="off"><div class="data-table-actions" id="tabelle-toolbar-aktionen" tabindex="-1"><div aria-live="assertive"></div><div class="toolbar" role="group" aria-label="Aktionen für ausgewählte Dateien"><div class="toolbar-group"><button type="submit" class="button-secondary" aria-describedby="tabelle-toolbar-auswahl"><span class="icon icon-download" aria-hidden="true"></span>Herunterladen</button><button type="submit" class="button-secondary" aria-describedby="tabelle-toolbar-auswahl"><span class="icon icon-print" aria-hidden="true"></span>Drucken</button></div><div class="toolbar-group"><button type="submit" class="button-secondary" aria-describedby="tabelle-toolbar-auswahl"><span class="icon icon-delete" aria-hidden="true"></span>Löschen</button></div><p class="data-table-chosen" id="tabelle-toolbar-auswahl">2 Dateien ausgewählt</p></div></div><div class="data-table-choose-all"><label class="field-choice"><input class="field-checkbox demo-mixed" checked type="checkbox">Alle 3 auswählen</label></div><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Deine Dateien.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th class="data-table-choice" scope="col" role="columnheader"><span class="visually-hidden">Auswahl</span></th><th scope="col" role="columnheader" aria-sort="ascending"><button type="submit" class="data-table-sort" form="tabelle-toolbar" name="sortierung" value="name-absteigend">Name</button></th><th scope="col" role="columnheader" class="numeric"><button type="submit" class="data-table-sort" form="tabelle-toolbar" name="sortierung" value="groesse-aufsteigend">Größe</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-toolbar" name="sortierung" value="geaendert-aufsteigend">Geändert</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="dateien" value="einladung" checked><span class="visually-hidden">Einladung zur Versammlung</span></label></td><th scope="row" role="rowheader">Einladung zur Versammlung</th><td role="cell" class="numeric" data-label="Größe">120&#8239;KB</td><td role="cell" data-label="Geändert">6.&nbsp;Mai 2027</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="dateien" value="protokoll" checked><span class="visually-hidden">Protokoll vom März</span></label></td><th scope="row" role="rowheader">Protokoll vom März</th><td role="cell" class="numeric" data-label="Größe">88&#8239;KB</td><td role="cell" data-label="Geändert">14.&nbsp;März 2027</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="dateien" value="satzung"><span class="visually-hidden">Satzung</span></label></td><th scope="row" role="rowheader">Satzung</th><td role="cell" class="numeric" data-label="Größe">240&#8239;KB</td><td role="cell" data-label="Geändert">2.&nbsp;Februar 2027</td></tr></tbody></table></div></form><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Zwei Dateien sind ausgewählt. Die Toolbar sagt, was man mit ihnen tun kann.</figcaption></figure>

Mit einer Toolbar sind vier Dinge anders als ohne:

- Kein Button ist blau gefüllt, auch wenn etwas ausgewählt ist. In einer Toolbar heißt eine blaue Fläche „eingeschaltet“.
- Die Zahl der ausgewählten Zeilen steht in der Toolbar, hinter der letzten Gruppe.
- Die Fehlermeldung steht außerhalb der Toolbar. Auf der ruhigen Fläche der Toolbar hätte rote Schrift zu wenig Kontrast.
- „Löschen“ steht allein in der letzten Gruppe.

In die Toolbar gehört nur, was etwas mit den ausgewählten Zeilen tut. Braucht etwas keine Auswahl, etwa „Datei hochladen“, steht es als eigener Button über der Data Table.

Welche der [drei Formen](/komponenten/toolbar#drei-formen-der-toolbar) die Toolbar hat, entscheidest du. Auf den Buttons stehen immer Wörter, mit oder ohne Symbol davor. Nur Symbole genügen hier nicht, denn die meisten dieser Aktionen erkennt man an einem Symbol allein nicht sicher.

### Mit mehreren Seiten

Mehr als etwa 100 Einträge verteilst du auf mehrere Seiten. Dann steht am Ende der Data Table eine [Pagination](/komponenten/pagination). Hat der Filter Toggle Buttons, steht die Zahl der aktuellen Seite in der Pagination über einem Balken, nie in einem gefüllten Kästchen (siehe [Balken oder Kästchen](/komponenten/pagination#balken-oder-kästchen)).

Die Zahl über der Tabelle nennt auch die Seite: „240 Dateien, Seite 1 von 5“. Ist etwas gefiltert, steht dort „60 von 240 Dateien, Seite 1 von 2“.

Filter und Reihenfolge gelten für alle Einträge, auch für die auf den anderen Seiten. Ändert jemand die Filter oder die Reihenfolge, beginnt die Tabelle wieder mit Seite 1.

Bei mehreren Seiten heißt die Checkbox über der Tabelle „Alle 50 auf dieser Seite auswählen“. So ist klar, dass Einträge auf anderen Seiten nicht dazugehören.

### Auf schmalen Bildschirmen

Ist die Data Table schmaler als 36&#8239;rem, wird aus jeder Zeile ein Block, wie bei jeder [einfachen Tabelle](/digital/bausteine#breite-tabellen-table-scroll). Bei normaler Schriftgröße sind das 576&#8239;px. Oben steht der Name des Eintrags. Darunter folgt jede Angabe hinter dem Namen ihrer Spalte.

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column demo-column-phone"><div class="data-table" data-one="Kriterium" data-many="Kriterien" data-none="Wähle mindestens ein Kriterium aus."><form id="tabelle-schmal" method="get"><div class="data-table-count"><p role="status">3 von 86 Kriterien</p><a href="/komponenten/data-table">Alle 86 Kriterien zeigen</a></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-schmal-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-schmal-sortierung" name="sortierung" data-size="27"><option value="kriterium-aufsteigend" selected>Kriterium, aufsteigend</option><option value="kriterium-absteigend">Kriterium, absteigend</option><option value="stufe-aufsteigend">Stufe, aufsteigend</option><option value="stufe-absteigend">Stufe, absteigend</option><option value="prinzip-aufsteigend">Prinzip, aufsteigend</option><option value="prinzip-absteigend">Prinzip, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><form method="post" autocomplete="off"><div class="data-table-choose-all"><label class="field-choice"><input class="field-checkbox demo-mixed" checked type="checkbox">Alle 3 auswählen</label></div><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Erfolgskriterien der WCAG&nbsp;2.2.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th class="data-table-choice" scope="col" role="columnheader"><span class="visually-hidden">Auswahl</span></th><th scope="col" role="columnheader" aria-sort="ascending"><button type="submit" class="data-table-sort" form="tabelle-schmal" name="sortierung" value="kriterium-absteigend">Kriterium</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-schmal" name="sortierung" value="stufe-aufsteigend">Stufe</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-schmal" name="sortierung" value="prinzip-aufsteigend">Prinzip</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.3"><span class="visually-hidden">1.4.3 Kontrast (Minimum)</span></label></td><th scope="row" role="rowheader">1.4.3 Kontrast (Minimum)</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.6" checked><span class="visually-hidden">1.4.6 Kontrast (erhöht)</span></label></td><th scope="row" role="rowheader">1.4.6 Kontrast (erhöht)</th><td role="cell" data-label="Stufe">AAA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.11"><span class="visually-hidden">1.4.11 Nicht-Text-Kontrast</span></label></td><th scope="row" role="rowheader">1.4.11 Nicht-Text-Kontrast</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr></tbody></table></div><div class="data-table-actions" id="tabelle-schmal-aktionen" tabindex="-1"><div aria-live="assertive"></div><button type="submit" class="button" aria-describedby="tabelle-schmal-auswahl">Prüfliste drucken</button><p class="data-table-chosen" id="tabelle-schmal-auswahl">1 Kriterium ausgewählt</p></div></form><p class="visually-hidden" role="status"></p></div></div></div></div><figcaption class="example-caption">Eine Data Table auf einem Smartphone, hier ohne die Filter: Jedes Kriterium ist ein Block.</figcaption></figure>

Der Kopf mit seinen Buttons fehlt dort. Stattdessen sortiert man mit einem Dropdown und dem Nebenbutton „Sortieren“. Sonst nehmen wir für bis zu sechs Möglichkeiten Radio Buttons. Hier darf es trotzdem ein Dropdown sein, denn sechs Radio Buttons wären mehr als 300&#8239;px hoch. Sie würden den ersten Eintrag aus dem Bild schieben.

### Wo eine Data Table stehen darf

Eine Data Table steht nur auf dem Hintergrund der Seite. Sie darf breiter sein als der Text der Seite, denn ihre Zellen liest man nicht wie lange Sätze.

Mit bis zu drei Spalten ist sie höchstens 48&#8239;rem breit. Die Spalte mit den Checkboxen zählt dabei nicht mit. In einer breiteren Tabelle müsste das Auge vom Namen bis zur nächsten Angabe einen großen leeren Raum überspringen.

Mehr als sechs Spalten hat sie nicht. Alle weiteren Angaben stehen auf der Seite des Eintrags.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Breite | mit bis zu drei Spalten höchstens 48&#8239;rem, sonst so breit wie der Platz auf der Seite |
| Kopf | 52&#8239;px hoch, darunter eine Linie von 2&#8239;px |
| Zeile | mindestens 53&#8239;px hoch, mit einer Linie von 1&#8239;px |
| Abstand in den Zellen | 12&#8239;px auf allen Seiten, nur am Rand der Tabelle keiner |
| Checkbox einer Zeile | 24&#8239;×&#8239;24&#8239;px, Trefferfläche 44&#8239;×&#8239;44&#8239;px |
| Pfeile | 22,5&#8239;px groß bei einer Schrift von 18&#8239;px, 6&#8239;px neben dem Namen der Spalte |
| Balken der sortierten Spalte | 4&#8239;px stark, so breit wie Name und Pfeil zusammen. Bricht der Name von selbst um, ist der Balken so breit wie die Spalte. |
| Fläche einer ausgewählten Zeile, ebenso ein Streifen | an beiden Seiten 8&#8239;px breiter als die Tabelle. In einer Tabelle mit Streifen sind auch die Linien unter dem Kopf und unter der letzten Zeile so breit. Eine Toolbar ist immer so breit, nur in einem Rahmen nicht. |
| Abstand zwischen zwei Feldern im Filter | 32&#8239;px nebeneinander, 16&#8239;px untereinander, ebenso zum Button „Filtern“ |
| Abstand zwischen den Teilen | 40&#8239;px unter den Filtern, 32&#8239;px unter dem Button „Sortieren“ auf schmalen Bildschirmen, sonst 16&#8239;px, nur um „Alle auswählen“ weniger |
| Abstände um „Alle auswählen“ | zur Zahl darüber keiner, zur Tabelle darunter 4&#8239;px |
| Bereich mit den Aktionen | 76&#8239;px hoch, solange Buttons und Zahl in eine Zeile passen, über der Tabelle und auf schmalen Bildschirmen 72&#8239;px. Jede weitere Zeile mit Buttons braucht 56&#8239;px mehr, die Zahl darunter 36&#8239;px. |
| Bereich mit einer Toolbar | bei einzelnen Buttons 24&#8239;px höher, in Blöcken 28&#8239;px und in einem Rahmen 8&#8239;px, solange alles in eine Zeile passt |
| Abstand zwischen zwei Aktionen | 16&#8239;px, bis zur Zahl dahinter 24&#8239;px. In einer Toolbar gelten [ihre Abstände](/komponenten/toolbar#größen-und-abstände). |
| Breite der Pagination darunter | höchstens 48&#8239;rem |

Alles wächst mit der Schrift, nur die Linien und der Balken nicht.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Spalte lässt sich sortieren | Ihr Name hat die Linkfarbe, und daneben stehen zwei graue Pfeile. |
| Spalte ist sortiert | Neben ihrem Namen steht nur noch ein Pfeil, und darunter liegt ein blauer Balken, wie unter dem aktuellen Eintrag einer [Navigation](/komponenten/navigation). Der Pfeil hat die Farbe von Text. Er zeigt bei aufsteigender Reihenfolge nach oben, bei absteigender nach unten. |
| Zeiger über einem Button im Kopf | Der Button bekommt einen Hauch der Linkfarbe, 8&#8239;%, wie eine [Disclosure unter dem Zeiger](/komponenten/disclosure#zustande). Nur bei Geräten mit Maus. |
| Fokus | Der Fokusrahmen um den Button, die Checkbox, den Link oder das Feld |
| Zeile ausgewählt | Ihre Checkbox zeigt ein Häkchen, und die Zeile bekommt das helle Blau des ruhigen Bandes. Die erste Aktion wird vom Nebenbutton zum [Hauptbutton](/komponenten/button#varianten) und ist dann blau gefüllt, nur in einer Toolbar nicht. |
| Zeiger über einer Zeile | Nichts ändert sich, denn ein Klick auf die Zeile bewirkt nichts. |
| Nichts gefunden, nichts ausgewählt, gelöscht | Siehe die Bilder in diesem Abschnitt |
| Nicht verfügbar | Gibt es nicht. Eine Aktion, die gerade nichts bewirken kann, sagt nach dem Klick, was fehlt. |

### Buttons im Kopf

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Normal</p><table class="data-table-records"><thead><tr><th scope="col"><button type="button" class="data-table-sort">Stufe</button></th></tr></thead><tbody><tr><td>A</td></tr><tr><td>AA</td></tr></tbody></table></div><div class="demo-column stack"><p class="example-side-title">Sortiert</p><table class="data-table-records"><thead><tr><th scope="col" aria-sort="ascending"><button type="button" class="data-table-sort">Stufe</button></th></tr></thead><tbody><tr><td>A</td></tr><tr><td>AA</td></tr></tbody></table></div><div class="demo-column stack"><p class="example-side-title">Zeiger darüber</p><table class="data-table-records"><thead><tr><th scope="col"><button type="button" class="data-table-sort demo-pointer">Stufe</button></th></tr></thead><tbody><tr><td>A</td></tr><tr><td>AA</td></tr></tbody></table></div><div class="demo-column stack"><p class="example-side-title">Fokus</p><table class="data-table-records"><thead><tr><th scope="col"><button type="button" class="data-table-sort demo-focus">Stufe</button></th></tr></thead><tbody><tr><td>A</td></tr><tr><td>AA</td></tr></tbody></table></div></div></div><figcaption class="example-caption">Viermal der Kopf derselben Spalte.<span class="example-in-contrast-theme"> Im Kontrastmodus bekommt der Button unter dem Zeiger einen Rahmen.</span></figcaption></figure>

### Nichts gefunden

Passt kein Eintrag zu den Filtern, fehlt die Tabelle. An der Stelle der Zahl steht, was los ist. Der Link daneben führt zurück zu allen Einträgen.

<figure class="example"><div class="example-stage" inert><div class="data-table"><form id="tabelle-leer" method="get"><div class="data-table-filters"><div class="field"><label class="field-label" for="tabelle-leer-suche">Name oder Nummer</label><input class="field-input" id="tabelle-leer-suche" name="suche" size="20" autocomplete="off" spellcheck="false" value="Kontarst"></div><fieldset class="field-group"><legend class="field-legend">Stufe</legend><div class="actions"><label class="toggle-button"><input class="toggle-button-control" type="checkbox" name="stufe" value="a">A</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox" name="stufe" value="aa">AA</label><label class="toggle-button"><input class="toggle-button-control" type="checkbox" name="stufe" value="aaa">AAA</label></div></fieldset><button type="submit" class="button-secondary">Filtern</button></div><div class="data-table-count"><p role="status">Kein Kriterium passt zu deinen Filtern.</p><a href="/komponenten/data-table">Alle 86 Kriterien zeigen</a></div></form></div></div><figcaption class="example-caption">Ein Tippfehler im Suchwort: Nichts passt, und der Link zeigt wieder alle Kriterien.</figcaption></figure>

### Nichts ausgewählt

Die Aktionen sind immer verfügbar. Ist nichts ausgewählt, erklärt nach dem Klick eine Fehlermeldung, was fehlt. Einem grauen Button sieht man nicht an, warum er grau ist.

Die Meldung steht über den Buttons, wie bei einem Feld über der Eingabe, und kommt von selbst ins Bild. Solange die Aktionen am unteren Rand des Fensters stehen, bewegt sich dabei kein Button. Aus demselben Grund steht die Meldung unter den Buttons, wenn die Aktionen über der Tabelle stehen.

Anders als bei einem Feld verschwindet die Meldung, sobald etwas ausgewählt ist. Ihr Platz bleibt dann leer. Sonst könnten die Zeilen unter dem Finger verrutschen. Stehen die Aktionen am Rand des Fensters, verdeckt der leere Platz Zeilen der Tabelle. Dort verschwindet er, sobald jemand gescrollt hat.

<figure class="example"><div class="example-stage" inert><div class="data-table" data-one="Kriterium" data-many="Kriterien" data-none="Wähle mindestens ein Kriterium aus."><form id="tabelle-fehler" method="get"><div class="data-table-count"><p role="status">3 von 86 Kriterien</p><a href="/komponenten/data-table">Alle 86 Kriterien zeigen</a></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-fehler-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-fehler-sortierung" name="sortierung" data-size="27"><option value="kriterium-aufsteigend" selected>Kriterium, aufsteigend</option><option value="kriterium-absteigend">Kriterium, absteigend</option><option value="stufe-aufsteigend">Stufe, aufsteigend</option><option value="stufe-absteigend">Stufe, absteigend</option><option value="prinzip-aufsteigend">Prinzip, aufsteigend</option><option value="prinzip-absteigend">Prinzip, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><form method="post" autocomplete="off"><div class="data-table-choose-all"><label class="field-choice"><input class="field-checkbox" type="checkbox">Alle 3 auswählen</label></div><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Erfolgskriterien der WCAG&nbsp;2.2.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th class="data-table-choice" scope="col" role="columnheader"><span class="visually-hidden">Auswahl</span></th><th scope="col" role="columnheader" aria-sort="ascending"><button type="submit" class="data-table-sort" form="tabelle-fehler" name="sortierung" value="kriterium-absteigend">Kriterium</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-fehler" name="sortierung" value="stufe-aufsteigend">Stufe</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-fehler" name="sortierung" value="prinzip-aufsteigend">Prinzip</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.3"><span class="visually-hidden">1.4.3 Kontrast (Minimum)</span></label></td><th scope="row" role="rowheader">1.4.3 Kontrast (Minimum)</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.6"><span class="visually-hidden">1.4.6 Kontrast (erhöht)</span></label></td><th scope="row" role="rowheader">1.4.6 Kontrast (erhöht)</th><td role="cell" data-label="Stufe">AAA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.11"><span class="visually-hidden">1.4.11 Nicht-Text-Kontrast</span></label></td><th scope="row" role="rowheader">1.4.11 Nicht-Text-Kontrast</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr></tbody></table></div><div class="data-table-actions" id="tabelle-fehler-aktionen" tabindex="-1"><div aria-live="assertive"><p class="field-error">Fehler: Wähle mindestens ein Kriterium aus.</p></div><button type="submit" class="button-secondary" aria-describedby="tabelle-fehler-auswahl">Prüfliste drucken</button><p class="data-table-chosen" id="tabelle-fehler-auswahl">Nichts ausgewählt</p></div></form><p class="visually-hidden" role="status"></p></div></div><figcaption class="example-caption">Nach einem Klick auf „Prüfliste drucken“: Die Fehlermeldung steht über dem Button.</figcaption></figure>

### Nach dem Löschen

Kann man gelöschte Zeilen zurückholen, verschwinden sie nach dem Klick sofort und ohne Rückfrage. An der Stelle der ersten gelöschten Zeile steht dann eine einzige [Notice mit „Rückgängig machen“](/komponenten/notice#rückgängig-machen), die über alle Spalten reicht.

<figure class="example"><div class="example-stage" inert><div class="stack"><h4 class="example-subsection-title">Deine Dateien</h4><div class="data-table" data-one="Datei" data-many="Dateien" data-none="Wähle mindestens eine Datei aus."><form id="tabelle-geloescht" method="get"><div class="data-table-count"><p role="status">4 Dateien</p></div><div class="data-table-sorting"><div class="field"><label class="field-label" for="tabelle-geloescht-sortierung">Sortieren nach</label><div class="field-dropdown"><select class="field-dropdown-control" id="tabelle-geloescht-sortierung" name="sortierung" data-size="24"><option value="name-aufsteigend" selected>Name, aufsteigend</option><option value="name-absteigend">Name, absteigend</option><option value="format-aufsteigend">Format, aufsteigend</option><option value="format-absteigend">Format, absteigend</option><option value="groesse-aufsteigend">Größe, aufsteigend</option><option value="groesse-absteigend">Größe, absteigend</option></select></div></div><button type="submit" class="button-secondary">Sortieren</button></div></form><form method="post" autocomplete="off"><div class="data-table-choose-all"><label class="field-choice"><input class="field-checkbox" type="checkbox">Alle 4 auswählen</label></div><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Deine Dateien.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th class="data-table-choice" scope="col" role="columnheader"><span class="visually-hidden">Auswahl</span></th><th scope="col" role="columnheader" aria-sort="ascending"><button type="submit" class="data-table-sort" form="tabelle-geloescht" name="sortierung" value="name-absteigend">Name</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-geloescht" name="sortierung" value="format-aufsteigend">Format</button></th><th scope="col" role="columnheader" class="numeric"><button type="submit" class="data-table-sort" form="tabelle-geloescht" name="sortierung" value="groesse-aufsteigend">Größe</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="dateien" value="1"><span class="visually-hidden">Anleitung für Alternativtexte</span></label></td><th scope="row" role="rowheader">Anleitung für Alternativtexte</th><td role="cell" data-label="Format">PDF</td><td role="cell" class="numeric" data-label="Größe" data-value="245760">240&#8239;KB</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="dateien" value="2"><span class="visually-hidden">Checkliste für Kontraste</span></label></td><th scope="row" role="rowheader">Checkliste für Kontraste</th><td role="cell" data-label="Format">PDF</td><td role="cell" class="numeric" data-label="Größe" data-value="98304">96&#8239;KB</td></tr><tr role="row"><td colspan="4" role="cell"><div class="notice notice-success"><h5 class="notice-title" tabindex="-1"><span class="notice-label">Erledigt<span class="visually-hidden">:</span></span> 2 Dateien sind gelöscht.</h5><p>Sie liegen noch 30&nbsp;Tage im Papierkorb.</p><div class="actions"><button type="button" class="button-secondary">Rückgängig machen</button></div></div></td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="dateien" value="3"><span class="visually-hidden">Folien zum Vortrag</span></label></td><th scope="row" role="rowheader">Folien zum Vortrag</th><td role="cell" data-label="Format">PowerPoint</td><td role="cell" class="numeric" data-label="Größe" data-value="3355443">3,2&#8239;MB</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="dateien" value="4"><span class="visually-hidden">Programm der Schulung</span></label></td><th scope="row" role="rowheader">Programm der Schulung</th><td role="cell" data-label="Format">Word</td><td role="cell" class="numeric" data-label="Größe" data-value="49152">48&#8239;KB</td></tr></tbody></table></div><div class="data-table-actions" id="tabelle-geloescht-aktionen" tabindex="-1"><div aria-live="assertive"></div><button type="submit" class="button-secondary" aria-describedby="tabelle-geloescht-auswahl">Dateien herunterladen</button><button type="submit" class="button-secondary" aria-describedby="tabelle-geloescht-auswahl">Dateien löschen</button><p class="data-table-chosen" id="tabelle-geloescht-auswahl">Nichts ausgewählt</p></div></form><p class="visually-hidden" role="status"></p></div></div></div><figcaption class="example-caption">Zwei Dateien sind gelöscht. An der Stelle der ersten steht eine Notice mit „Rückgängig machen“.</figcaption></figure>

- „Rückgängig machen“ holt alle Zeilen zurück, die jemand auf einmal gelöscht hat. Danach steht der Fokus auf der Checkbox der ersten zurückgeholten Zeile.
- Löscht jemand später weitere Zeilen, kommt jedes Mal eine eigene Notice dazu. Die erste bleibt stehen, also lässt sich auch das erste Löschen noch rückgängig machen.
- Sortiert jemand die Tabelle inzwischen neu, steht die Notice ganz oben.

### Dunkler Modus, Kontrastmodi und Druck

Im dunklen Modus sind der Balken und die Namen aller Spalten, nach denen man sortieren kann, hellblau (Blau 300). Eine ausgewählte Zeile ist etwas heller als die Seite (Neutral 900). Zwischen Streifen bekommt sie stattdessen das dunkle Blau 900, denn auch die Streifen sind nur etwas heller als die Seite.

In den Kontrastmodi von Windows haben die Buttons im Kopf die Systemfarbe für Links, nur der Pfeil der sortierten Spalte hat die Farbe von Text. Eine ausgewählte Zeile hat dort keine eigene Fläche. Man erkennt sie an ihrem Häkchen.

Auf Papier fehlen die Aktionen, der Button „Filtern“, „Alle auswählen“ und der Link neben der Zahl. Auch die zwei grauen Pfeile fehlen, denn auf Papier sortiert niemand. Der Pfeil und der Balken der sortierten Spalte bleiben, ebenso die Häkchen. Die Felder der Filter bleiben auch, denn sie sagen, was die Tabelle zeigt.

## Verhalten

<p class="example-with-script">Hier kannst du eine Data Table ausprobieren: Sortiere die Dateien nach ihrer Größe, lösche zwei davon und hol sie zurück.</p>

<figure class="example example-with-script"><div class="example-stage"><DataTableExample /></div><figcaption class="example-caption">Sechs Dateien, die es nicht gibt. Lädst du die Seite neu, sind alle wieder da.</figcaption></figure>

Filter und mehrere Seiten kannst du in der Demo unserer Bibliothek für Vue ausprobieren: [Liste der Mängel in der Demo](/demo/buecherei/maengel).

| Taste | Wirkung |
| --- | --- |
| Tabulatortaste | Fokus auf das Nächste: ein Feld, einen Link, einen Button oder eine Checkbox |
| Eingabetaste oder Leertaste auf dem Namen einer Spalte | Sortiert nach dieser Spalte. Noch einmal gedrückt, dreht die Taste die Reihenfolge um. |
| Eingabetaste im Text Field des Filters | Filtert, wie ein Klick auf „Filtern“ |
| Leertaste auf einer Checkbox | Wählt die Zeile aus oder ab |
| Eingabetaste auf einer Checkbox | Bewirkt nichts. Sonst würde sie die erste Aktion auslösen. |

### Sortieren

- Der erste Klick auf den Namen einer Spalte sortiert aufsteigend, also von A bis Z oder von der kleinsten Zahl zur größten. Der zweite sortiert absteigend, also umgekehrt.
- Die Tabelle ist immer sortiert, schon wenn die Seite lädt.
- Wörter folgen dem deutschen Alphabet, Zahlen ihrem Wert. Einträge ohne Angabe stehen immer am Ende.
- Die Reihenfolge steht in der Adresse der Seite, etwa als `sortierung=stufe-absteigend`. So bleibt sie erhalten, wenn man die Seite neu lädt. Wer die Adresse verschickt, verschickt die Reihenfolge mit.
- Ist der Anfang der Tabelle nicht mehr zu sehen, scrollt die Seite nach dem Sortieren zu ihm zurück. So sieht man, was jetzt oben steht.

### Filtern

- Die Filter stehen über der Tabelle, denn es sind höchstens drei. Auf großen Bildschirmen erwarten Menschen sie links neben der Liste (siehe [Quellen](#quellen)). Dort würden sie der Tabelle aber die Breite nehmen, die sie für ihre Spalten braucht.
- Ein Filter gilt erst nach einem Klick auf „Filtern“. Dazu rät auch das britische Ministerium für Arbeit und Renten (DWP) nach eigenen Untersuchungen. Eine Tabelle, die sich mit jedem Klick sofort ändert, lenkt ab. Auf dem Smartphone steht sie oft außerhalb des Bildschirms, und die Änderung fällt kaum auf.
- Die Felder sind immer zu sehen, auch auf dem Smartphone. Auf Websites des britischen Bildungsministeriums (DfE) haben Menschen am Smartphone einen Button übersehen, der die Filter erst einblendet.
- Welches Feld du nimmst, hängt wie in jedem Formular von der Antwort ab. Für Namen nimmst du ein [Text Field](/komponenten/text-field), für wenige kurze Möglichkeiten [Toggle Buttons](/komponenten/toggle-button). Für 7 bis etwa 15 Möglichkeiten nimmst du ein [Dropdown](/komponenten/dropdown).
- Kein Feld eines Filters ist Pflicht. Trotzdem fehlt der Zusatz „(freiwillig)“, denn er stünde dort an jedem Feld.
- Ein Eintrag muss zu allen Feldern passen. Sind in einer Gruppe mehrere Toggle Buttons an, muss er nur zu einem davon passen. Ist keiner an, filtert die Gruppe nicht.
- Nach dem Klick lädt die Seite neu und öffnet sich bei der Zahl über der Tabelle. Stehen alle Filter in einer Zeile, sind sie darüber noch zu sehen. In den Feldern steht noch, was gerade gilt.

### Auswählen

- Nur die Checkbox wählt eine Zeile aus, nicht ein Klick irgendwo in die Zeile.
- Eine Auswahl verschiebt keine Zeile. Sonst träfe ein zweiter Klick auf dieselbe Stelle eine andere Checkbox. Klickt jemand auf eine Checkbox, die nur halb zu sehen ist, scrollt die Seite deshalb nicht. Browser würden die Checkbox sonst ganz ins Bild rücken. Ältere Browser tun das weiterhin.
- „Alle 7 auswählen“ gilt nur für die Zeilen, die gerade in der Tabelle stehen. Ist nur ein Teil ausgewählt, zeigt die Checkbox einen Strich. Ein Klick wählt dann auch die übrigen Zeilen aus.
- Beim Sortieren bleibt die Auswahl, solange dieselben Zeilen in der Tabelle stehen. Beim Filtern und beim Blättern verfällt sie. Sonst würde eine Aktion auch Einträge treffen, die man nicht sieht.
- Lädt man die Seite neu oder kommt mit „Zurück“ zu ihr, sind dieselben Zeilen noch ausgewählt.
- In den Zeilen selbst stehen keine Buttons. Sie wären in jeder Zeile ein weiterer Halt für die Tabulatortaste und würden eng beieinanderstehen.

### Beim Scrollen

Ist das Fenster mindestens 40&#8239;rem hoch, bleibt der Kopf beim Scrollen im Bild. So weiß man auch in der fünfzigsten Zeile, was in einer Spalte steht. Dazu rät auch die <span lang="en">Nielsen Norman Group</span> (Laubheimer 2022). In einer Untersuchung an Smartphones fanden Menschen mit einem solchen Kopf schneller Antworten in einer Tabelle (Tensmeyer und andere 2023).

<figure class="example"><div class="example-stage" inert><div class="demo-scrolled"><div class="data-table" data-one="Kriterium" data-many="Kriterien" data-none="Wähle mindestens ein Kriterium aus."><form method="post" autocomplete="off"><div class="table-scroll" data-fits><table class="data-table-records" role="table"><caption class="visually-hidden">Erfolgskriterien der WCAG&nbsp;2.2.<span class="data-table-sort-hint"> Die Buttons in der ersten Zeile sortieren die Tabelle.</span></caption><thead role="rowgroup"><tr role="row"><th class="data-table-choice" scope="col" role="columnheader"><span class="visually-hidden">Auswahl</span></th><th scope="col" role="columnheader" aria-sort="ascending"><button type="submit" class="data-table-sort" form="tabelle-mitte" name="sortierung" value="kriterium-absteigend">Kriterium</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-mitte" name="sortierung" value="stufe-aufsteigend">Stufe</button></th><th scope="col" role="columnheader"><button type="submit" class="data-table-sort" form="tabelle-mitte" name="sortierung" value="prinzip-aufsteigend">Prinzip</button></th></tr></thead><tbody role="rowgroup"><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.1"><span class="visually-hidden">1.4.1 Benutzung von Farbe</span></label></td><th scope="row" role="rowheader">1.4.1 Benutzung von Farbe</th><td role="cell" data-label="Stufe">A</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.3" checked><span class="visually-hidden">1.4.3 Kontrast (Minimum)</span></label></td><th scope="row" role="rowheader">1.4.3 Kontrast (Minimum)</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.6" checked><span class="visually-hidden">1.4.6 Kontrast (erhöht)</span></label></td><th scope="row" role="rowheader">1.4.6 Kontrast (erhöht)</th><td role="cell" data-label="Stufe">AAA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.10"><span class="visually-hidden">1.4.10 Umfluss</span></label></td><th scope="row" role="rowheader">1.4.10 Umfluss</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.11"><span class="visually-hidden">1.4.11 Nicht-Text-Kontrast</span></label></td><th scope="row" role="rowheader">1.4.11 Nicht-Text-Kontrast</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.12"><span class="visually-hidden">1.4.12 Textabstand</span></label></td><th scope="row" role="rowheader">1.4.12 Textabstand</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr><tr role="row"><td class="data-table-choice" role="cell"><label class="field-choice"><input class="field-checkbox" type="checkbox" name="kriterien" value="1.4.13"><span class="visually-hidden">1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus</span></label></td><th scope="row" role="rowheader">1.4.13 Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus</th><td role="cell" data-label="Stufe">AA</td><td role="cell" data-label="Prinzip">Wahrnehmbar</td></tr></tbody></table></div><div class="data-table-actions" id="tabelle-mitte-aktionen" tabindex="-1"><div aria-live="assertive"></div><button type="submit" class="button" aria-describedby="tabelle-mitte-auswahl">Prüfliste drucken</button><p class="data-table-chosen" id="tabelle-mitte-auswahl">2 Kriterien ausgewählt</p></div></form><p class="visually-hidden" role="status"></p></div></div></div><figcaption class="example-caption">Mitten in einer langen Tabelle: Die Zeilen scrollen, die Aktionen bleiben im Bild. In breiten Fenstern bleibt auch der Kopf.</figcaption></figure>

In einem so hohen Fenster bleiben auch die Aktionen im Bild, und zwar am unteren Rand. Dort stehen sie, sobald die erste Zeile zu sehen ist. Würden sie erst nach dem ersten Häkchen erscheinen, könnten sie genau unter dem Finger auftauchen, der gerade getippt hat. Aus demselben Grund werden sie mit dem ersten Häkchen auch nicht höher: Die Zahl der ausgewählten Zeilen hat von Anfang an genug Platz.

Stehen die Aktionen über der Tabelle, bleiben sie am oberen Rand des Fensters, und der Kopf steht direkt darunter. Wo kein Kopf im Bild bleibt, etwa auf dem Smartphone, trennt eine Linie die Aktionen von den Zeilen.

Brauchen die Aktionen mehr als ein Viertel des Fensters, scrollen sie mit der Tabelle mit, etwa auf dem Smartphone mit drei Buttons untereinander. Hat die Seite oben eine eigene Leiste, die stehen bleibt, zählt deren Höhe zu diesem Viertel. Die Fehlermeldung bei den Buttons zählt nicht dazu. Sonst könnten die Buttons genau dann aus dem Bild verschwinden, wenn die Meldung erscheint.

In einem Fenster unter 40&#8239;rem Höhe würden Kopf und Aktionen zu viel Platz wegnehmen. Dort scrollen beide mit.

Auf mancher Website scrollt nicht die ganze Seite, sondern nur der Teil mit der Tabelle, etwa neben einer Navigation, die immer stehen bleibt. Auch dort scrollen Kopf und Aktionen mit. So verdecken sie nichts, was mit der Tastatur den Fokus bekommt.

Passt die Tabelle nicht in ihren Bereich, scrollt sie seitlich, und der Kopf bleibt nicht stehen. Ob sie passt, erkennt das [Skript für Kopf und Aktionen](#skript-fur-kopf-und-aktionen).

### Skript zum Sortieren

In der Vue-Bibliothek sortiert und zählt die Komponente selbst. Auf anderen Websites übernehmen das drei Skripte. Dieses hier sortiert:

```js
const SORT_DIRECTIONS = {
  aufsteigend: 'ascending',
  absteigend: 'descending',
}
const germanOrder = new Intl.Collator('de', { numeric: true })

// `data-value` nennt den Wert, wenn sich der Text der Zelle
// nicht sortieren lässt, etwa bei einem Datum.
const sortValue = ({ cells }, column) =>
  cells[column].dataset.value ??
  cells[column].textContent.trim()

function compareDataRows(above, below, column, sign) {
  const first = sortValue(above, column)
  const second = sortValue(below, column)
  // Einträge ohne Angabe stehen immer am Ende.
  if (!first || !second) return !first - !second
  const difference = first - second
  return Number.isNaN(difference)
    ? sign * germanOrder.compare(first, second)
    : sign * difference
}

// Sortiert die Zeilen, etwa nach „stufe-absteigend“.
function sortDataTable(dataTable, order) {
  const [, name, direction] = order.match(/(.+)-(\w+)/) ?? []
  const buttons = [
    ...dataTable.querySelectorAll('.data-table-sort'),
  ]
  const button = buttons.find(({ value }) =>
    value.startsWith(`${name}-`),
  )
  // Eine Adresse kann auch Unsinn enthalten.
  if (!button || !Object.hasOwn(SORT_DIRECTIONS, direction))
    return

  const head = button.closest('th')
  const sign = direction === 'absteigend' ? -1 : 1
  const body = dataTable.querySelector('tbody')
  // Die Zeile einer Notice hat nur eine Zelle. Sie rückt
  // beim Sortieren nach oben.
  const rows = [...body.rows].filter(
    ({ cells }) => cells.length > 1,
  )
  rows.sort((above, below) =>
    compareDataRows(above, below, head.cellIndex, sign),
  )
  body.append(...rows)

  dataTable
    .querySelector('[aria-sort]')
    ?.removeAttribute('aria-sort')
  head.setAttribute('aria-sort', SORT_DIRECTIONS[direction])
  // Der nächste Klick auf dieselbe Spalte dreht die
  // Reihenfolge um.
  for (const other of buttons) {
    const column = other.value.slice(
      0,
      other.value.lastIndexOf('-'),
    )
    const isTurned = other === button && sign === 1
    const next = isTurned ? 'absteigend' : 'aufsteigend'
    other.value = `${column}-${next}`
  }
  const select = dataTable.querySelector(
    '.data-table-sorting select',
  )
  if (select) select.value = order
}

// Screenreader lesen vor, was jetzt gilt. Der Satz kommt
// etwas später als die neue Reihenfolge, sonst lesen ihn
// manche nicht vor. Nach fünf Sekunden ist er wieder weg,
// damit ihn beim Weiterlesen niemand findet.
let sortStatusLater
function saySorted(dataTable) {
  const status = dataTable.querySelector(
    '.visually-hidden[role="status"]',
  )
  const head = dataTable.querySelector('[aria-sort]')
  const isUp = head.getAttribute('aria-sort') === 'ascending'
  const direction = isUp ? 'aufsteigend' : 'absteigend'
  const name = head.textContent.trim()
  clearTimeout(sortStatusLater)
  status.textContent = ''
  sortStatusLater = setTimeout(() => {
    status.textContent = `Sortiert nach ${name}, ${direction}`
    sortStatusLater = setTimeout(() => {
      status.textContent = ''
    }, 5000)
  }, 150)
}

// Hat die Tabelle mehrere Seiten, sortiert der Server.
const sortsItself = (dataTable) =>
  dataTable && !dataTable.querySelector('.pagination')

document.addEventListener('submit', (event) => {
  const button = event.submitter
  const dataTable = button?.closest('.data-table')
  const sorting = button?.closest('.data-table-sorting')
  if (!sortsItself(dataTable)) return
  if (!sorting && !button.matches('.data-table-sort')) return
  event.preventDefault()
  const { name, value } =
    sorting?.querySelector('select') ?? button
  sortDataTable(dataTable, value)
  saySorted(dataTable)

  // Die Reihenfolge gilt auch nach „Neu laden“ und „Zurück“.
  const address = new URL(location.href)
  address.searchParams.set(name, value)
  history.replaceState(history.state, '', address)

  // Wer weit unten ist, sieht den Anfang der neuen
  // Reihenfolge. Dann steht der Kopf vor der ersten Zeile,
  // nicht über ihr.
  const table = dataTable.querySelector('table')
  const [top, head, rows] = [
    table,
    table.tHead,
    table.tBodies[0],
  ].map((part) => part.getBoundingClientRect())
  if (top.top < 0 || rows.top < head.bottom - 1)
    table.scrollIntoView()
})

// Wer die Eingabetaste gedrückt hält, sortiert nur einmal.
document.addEventListener('keydown', (event) => {
  const isHeld = event.repeat && event.key === 'Enter'
  if (isHeld && event.target.closest?.('.data-table-sort'))
    event.preventDefault()
})

// Beim Laden gilt die Reihenfolge, die in der Adresse steht.
for (const dataTable of document.querySelectorAll(
  '.data-table',
)) {
  const button = dataTable.querySelector('.data-table-sort')
  const address = new URLSearchParams(location.search)
  const order = address.getAll(button?.name).at(-1)
  if (order && sortsItself(dataTable))
    sortDataTable(dataTable, order)
}
```

### Skript zum Auswählen

Dieses Skript zählt die ausgewählten Zeilen und merkt sie sich. Es zeigt auch die Fehlermeldung und sorgt dafür, dass beim Auswählen nichts verrutscht:

```js
const rowBoxes = (dataTable) => [
  ...dataTable.querySelectorAll('.data-table-choice input'),
]

// Zählt die ausgewählten Zeilen. Ist nur ein Teil
// ausgewählt, zeigt „Alle … auswählen“ einen Strich.
function countChosenRows(dataTable) {
  const boxes = rowBoxes(dataTable)
  const chosen = boxes.filter(({ checked }) => checked).length
  const all = dataTable.querySelector(
    '.data-table-choose-all input',
  )
  all.checked = chosen > 0 && chosen === boxes.length
  all.indeterminate = chosen > 0 && chosen < boxes.length
  const { one, many } = dataTable.dataset
  const words = (count) =>
    count
      ? `${count} ${count === 1 ? one : many} ausgewählt`
      : 'Nichts ausgewählt'
  const shown = document.createElement('span')
  shown.textContent = words(chosen)
  const line = dataTable.querySelector('.data-table-chosen')
  line.replaceChildren(shown)
  // Für diese beiden Texte hat die Zeile immer Platz. Sonst
  // könnten die Aktionen mit dem ersten Häkchen höher
  // werden, und unter den Finger, der gerade getippt hat,
  // käme ein Button.
  line.dataset.wordsOne = words(1)
  line.dataset.wordsAll = words(boxes.length)

  // Die erste Aktion ist gefüllt, sobald sie etwas bewirkt.
  // In einer Toolbar sehen alle Buttons immer gleich aus.
  const first = dataTable.querySelector(
    '.data-table-actions > button',
  )
  first?.classList.toggle('button', chosen > 0)
  first?.classList.toggle('button-secondary', chosen === 0)
}

// Die Auswahl gilt auch nach „Zurück“ und „Neu laden“.
// Gemerkt sind die Werte, denn mancher Browser merkt sich
// nur, an welcher Stelle ein Häkchen stand. Dort steht nach
// dem Sortieren vielleicht eine andere Zeile.
const rowKey = ({ name, value }) => `${name}=${value}`
function keepChosenRows() {
  const chosen = document.querySelectorAll(
    '.data-table-choice :checked',
  )
  const chosenRows = [...chosen].map(rowKey)
  history.replaceState({ ...history.state, chosenRows }, '')
}
// Auch nach einem Link zu einer Stelle auf dieser Seite.
addEventListener('hashchange', keepChosenRows)

// Setzt die Fehlermeldung ein oder nimmt sie weg. Stehen die
// Aktionen über der Tabelle, verrutschen dabei die Zeilen.
// Browser gleichen das durch Scrollen aus, Safari aber erst
// beim nächsten Klick: Dann verrutschen die Zeilen unter dem
// Finger. Deshalb schaltet das Skript den Ausgleich ab, bis
// der Browser die Seite neu angeordnet hat. Safari achtet
// darauf nur, wenn kurz davor etwas gescrollt hat: Ein Pixel
// hin und zurück genügt, und niemand sieht es.
function setChoiceError(dataTable, ...messages) {
  const { scrollY } = window
  for (const top of [scrollY - 1, scrollY])
    scrollTo({ top, behavior: 'instant' })
  const { style } = document.documentElement
  const region = dataTable.querySelector(
    '.data-table-actions [aria-live]',
  )
  style.overflowAnchor = 'none'
  region.replaceChildren(...messages)
  region.getBoundingClientRect()
  style.overflowAnchor = ''
}

// Die Meldung steht über den Buttons. Stehen diese über der
// Tabelle, steht die Meldung unter den Buttons: Dafür sorgt
// das CSS.
function showChoiceError(dataTable) {
  const message = document.createElement('p')
  message.className = 'field-error'
  message.textContent = `Fehler: ${dataTable.dataset.none}`
  setChoiceError(dataTable, message)
  return message
}

// Sobald etwas ausgewählt ist, verschwindet die Meldung. Ihr
// Platz bleibt leer. Sonst könnten die Zeilen verrutschen,
// und ein zweiter Klick auf dieselbe Stelle träfe eine
// andere Zeile. Nur wo die Aktionen am Rand des Fensters
// über den Zeilen stehen, fehlt den Zeilen dieser Platz.
// Dort verschwindet er, wenn die Seite nach dem Scrollen
// wieder steht. Das Skript scrollt dabei so weit zurück,
// wie die Zeilen hochrücken: So bleiben sie, wo sie sind.
function hideChoiceError(dataTable) {
  const actions = dataTable.querySelector(
    '.data-table-actions',
  )
  const message = actions.querySelector('.field-error')
  if (!message || message.style.visibility) return
  message.style.visibility = 'hidden'
  const table = dataTable.querySelector('.data-table-records')
  const removeIt = () => {
    const { top, bottom } = table.getBoundingClientRect()
    const bar = actions.getBoundingClientRect()
    const isOverRows = top <= bar.top && bar.bottom <= bottom
    if (message.isConnected && !isOverRows) return
    removeEventListener('scrollend', removeIt)
    if (!message.isConnected) return
    setChoiceError(dataTable)
    scrollBy({
      top: table.getBoundingClientRect().top - top,
      behavior: 'instant',
    })
  }
  addEventListener('scrollend', removeIt)
}

// Zeigt Button oder Meldung ganz. Bei Aktionen, die am Rand
// stehen bleiben, rechnen Browser verschieden: In einem
// fehlt danach manchmal ein Stück am unteren Rand.
function showInActions(element) {
  element.scrollIntoView({ block: 'nearest' })
  const { bottom } = element.getBoundingClientRect()
  scrollBy(0, Math.max(0, bottom + 8 - innerHeight))
}

function showNewChoice(dataTable) {
  countChosenRows(dataTable)
  keepChosenRows()
  hideChoiceError(dataTable)
}

// Ist eine Checkbox nur halb zu sehen, rückt der Browser sie
// nach einem Klick ganz ins Bild. Ein zweiter Klick auf
// dieselbe Stelle träfe dann eine andere Zeile. Deshalb gibt
// das Skript der Checkbox den Fokus selbst, ohne zu
// scrollen. Ältere Browser kennen `focusVisible` nicht und
// würden nach jedem Klick den Fokusrahmen zeigen. Dort
// greift das Skript nicht ein.
let canChooseQuietly = false
document.createElement('input').focus({
  get focusVisible() {
    canChooseQuietly = true
    return false
  },
})
document.addEventListener('click', ({ target }) => {
  if (!canChooseQuietly) return
  target
    .closest?.('.data-table .field-choice')
    ?.querySelector('input')
    .focus({ preventScroll: true, focusVisible: false })
})

document.addEventListener('change', ({ target }) => {
  const all = target.closest?.('.data-table-choose-all')
  if (!all && !target.closest?.('.data-table-choice')) return
  const dataTable = target.closest('.data-table')
  if (all)
    for (const box of rowBoxes(dataTable))
      box.checked = target.checked
  showNewChoice(dataTable)
})

// Nimmt ein Button alle Häkchen auf einmal weg, sind sie
// erst nach diesem Ereignis weg.
document.addEventListener('reset', ({ target }) => {
  const dataTable = target.closest('.data-table')
  if (dataTable && target.querySelector('.data-table-choice'))
    setTimeout(() => showNewChoice(dataTable))
})

document.addEventListener('submit', (event) => {
  const actions = event.submitter?.closest(
    '.data-table-actions',
  )
  const dataTable = actions?.closest('.data-table')
  if (!dataTable) return
  if (rowBoxes(dataTable).some(({ checked }) => checked))
    return
  event.preventDefault()
  const message = showChoiceError(dataTable)
  // Beide sollen zu sehen sein, zuletzt die Meldung.
  showInActions(event.submitter)
  showInActions(message)
})

// „Zu den Aktionen“ führt an allen Zeilen vorbei zum ersten
// Button. Die Seite scrollt dabei nur so weit wie nötig,
// auch in Browsern, die ihn sonst in die Mitte rücken.
document.addEventListener('click', (event) => {
  const link = event.target.closest?.(
    '.data-table-choose-all a, .data-table-to-actions',
  )
  if (!link) return
  event.preventDefault()
  const button = link
    .closest('.data-table')
    .querySelector('.data-table-actions button')
  button.focus({ preventScroll: true })
  showInActions(button)
})

// Auf einer Checkbox löst die Eingabetaste keine Aktion aus.
document.addEventListener('keydown', (event) => {
  const isChoice = event.target.closest?.(
    '.data-table-choice, .data-table-choose-all label',
  )
  if (isChoice && event.key === 'Enter')
    event.preventDefault()
})

// Nach „Zurück“ und „Neu laden“ sind dieselben Zeilen wieder
// ausgewählt.
for (const actions of document.querySelectorAll(
  '.data-table-actions',
)) {
  const dataTable = actions.closest('.data-table')
  const kept = history.state?.chosenRows
  if (kept)
    for (const box of rowBoxes(dataTable))
      box.checked = kept.includes(rowKey(box))
  countChosenRows(dataTable)
}
```

### Skript für Kopf und Aktionen

Kopf und Aktionen nehmen den Zeilen Platz weg, solange sie im Bild bleiben. Dieses Skript sagt dem Browser, wie viel. So verdecken sie nichts, was mit der Tastatur den Fokus bekommt. Und wer mit der Leertaste blättert, überspringt in den meisten Browsern keine Zeile:

```js
// Auf mancher Website scrollt nur der Teil der Seite, in dem
// die Tabelle steht. `<body>` ist nur dann so ein Teil, wenn
// auch `<html>` ein `overflow` hat. Sonst gilt das
// `overflow` von `<body>` für die ganze Seite. Auch ein Teil
// mit `overflow: hidden` zählt: Er scrollt nicht, hält Kopf
// und Aktionen aber fest.
const hasOverflow = (element) =>
  !/visible|clip/.test(getComputedStyle(element).overflowY)
function isInScrollingPart(dataTable) {
  const { body, documentElement } = document
  let part = dataTable.parentElement
  while (part !== body && !hasOverflow(part))
    part = part.parentElement
  return (
    hasOverflow(part) &&
    (part !== body || hasOverflow(documentElement))
  )
}

// Kopf und Aktionen bleiben im Bild. Dafür muss das CSS zwei
// Dinge wissen: ob die Tabelle in ihren Bereich passt, denn
// einer, der scrollt, hält den Kopf fest. Und wie hoch die
// Aktionen sind, einmal so, wie sie gerade sind, und einmal
// ohne Fehlermeldung. Sonst könnten sie aus dem Bild
// verschwinden, sobald eine erscheint.
//
// Wo nur ein Teil der Seite scrollt, scrollen Kopf und
// Aktionen mit: Dort fehlen `data-fits` und die Höhe ohne
// Fehlermeldung.
function measureDataTable(dataTable) {
  const stays = !isInScrollingPart(dataTable)
  const region = dataTable.querySelector('.table-scroll')
  const fits = region.scrollWidth <= region.clientWidth + 1
  region.toggleAttribute('data-fits', stays && fits)
  const actions = dataTable.querySelector(
    '.data-table-actions',
  )
  if (!actions) return
  const now = actions.offsetHeight
  const gap = parseFloat(getComputedStyle(actions).rowGap)
  // Das Skript misst nicht die Meldung, sondern ihren
  // Bereich: Dazu gehört auch der Abstand unter ihr, den
  // manche Menschen größer einstellen.
  const { offsetHeight: message } =
    actions.querySelector('[aria-live]')
  const height = message ? now - message - gap : now
  const bar = stays ? `${height}px` : ''
  const { style } = dataTable
  style.setProperty('--dbf-data-table-bar-now', `${now}px`)
  style.setProperty('--dbf-data-table-bar', bar)
}

// So viel verdeckt ein Teil am oberen oder am unteren Rand
// des Fensters. Wo er nicht im Bild bleibt, nennt das CSS
// keinen Abstand oder einen weit außerhalb des Fensters.
function coveredBy(part, edge) {
  const style = getComputedStyle(part)
  const isSticky = style.position === 'sticky'
  const length = part.offsetHeight + parseFloat(style[edge])
  return isSticky && part.offsetHeight && length > 0
    ? length
    : 0
}

// Zum Bild gehört für den Browser dann nur, was frei ist. So
// scrollt er weit genug, sobald etwas den Fokus bekommt. Und
// wer mit der Leertaste blättert, überspringt keine Zeile.
function keepEdgesFree() {
  const parts = document.querySelectorAll(
    '.data-table thead, .data-table-actions',
  )
  const most = (edge) => {
    const lengths = [...parts].map((part) =>
      coveredBy(part, edge),
    )
    const length = Math.max(0, ...lengths)
    return length ? `${length}px` : ''
  }
  const start = most('insetBlockStart')
  const end = most('insetBlockEnd')
  const { style } = document.documentElement
  style.scrollPaddingBlockStart = start
  style.scrollPaddingBlockEnd = end
  // Was selbst dort steht, nimmt den Platz im CSS zurück.
  style.setProperty('--dbf-covered-start', start)
  style.setProperty('--dbf-covered-end', end)
}

// Am Ende der Tabelle schiebt die letzte Zeile den Kopf aus
// dem Bild. Kommt der Fokus dann zu einem Button im Kopf,
// scrollt die Seite zurück, bis der Kopf wieder an seinem
// Platz steht. Ändert sich später die Größe der Tabelle,
// gilt das nur, solange noch ein Stück vom Kopf zu sehen
// ist. Ist der Kopf ganz weg, liest vielleicht jemand schon
// weit unter der Tabelle.
function showHeadsAgain(heads, isNew) {
  const place = parseFloat(
    getComputedStyle(heads).insetBlockStart,
  )
  const { top, bottom } = heads.getBoundingClientRect()
  if (top < place && (isNew || bottom > 0))
    scrollBy(0, top - place)
}

// Was in der Tabelle mit der Tastatur den Fokus bekommt, ist
// ganz zu sehen, eine Notice zusammen mit ihrem Button. Nach
// dem Löschen hat sie den Fokus oft schon, bevor die
// Aktionen am Rand stehen. Und mancher Browser scrollt
// nicht, wenn nur ein Teil verdeckt ist. Der Link hinter der
// Tabelle wird erst mit dem Fokus so groß, dass ihn das
// Fenster abschneiden kann.
function showFocusedRow({ isNew = true } = {}) {
  const focused = document.querySelector(
    '.data-table :is(thead, tbody) :focus-visible, .data-table-to-actions:focus',
  )
  if (!focused) return
  const heads = focused.closest('thead')
  if (heads && coveredBy(heads, 'insetBlockStart')) {
    showHeadsAgain(heads, isNew)
    return
  }
  const { top, bottom } = focused.getBoundingClientRect()
  if (bottom > 0 && top < innerHeight) {
    const shown = focused.closest('.notice') ?? focused
    shown.scrollIntoView({ block: 'nearest' })
    return
  }
  // Noch ist nichts davon im Fenster. Auf einem langsamen
  // Gerät scrollt der Browser vielleicht erst danach.
  if (isNew)
    addEventListener('scroll', showFocusedRow, { once: true })
}

// Geht jemand in ein anderes Fenster und kommt zurück,
// meldet der Browser denselben Fokus noch einmal. Neu ist
// der Fokus dann nicht. Das Skript erkennt es so: Bei
// `focusout` war das Element mit dem Fokus noch
// `document.activeElement`.
let keptFocus = null
document.addEventListener('focusout', ({ target }) => {
  const isKept = target === document.activeElement
  keptFocus = isKept ? target : null
})
document.addEventListener('focusin', ({ target }) => {
  if (target === keptFocus) return
  // Mancher Browser scrollt selbst, aber erst etwas später.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => showFocusedRow()),
  )
})

// Fenster und Schriftgröße ändern sich, auch später noch.
// Dabei kann auch wechseln, ob die ganze Seite scrollt oder
// nur ein Teil von ihr.
function measureDataTables() {
  for (const dataTable of document.querySelectorAll(
    '.data-table',
  ))
    measureDataTable(dataTable)
  keepEdgesFree()
}

// Ändert sich nur die Höhe der Aktionen, scrollt das Skript
// nicht: Vielleicht scrollt gerade jemand selbst.
const dataTableSizes = new ResizeObserver((entries) => {
  measureDataTables()
  const isTable = ({ target }) =>
    !target.matches('.data-table-actions')
  if (entries.some(isTable)) showFocusedRow({ isNew: false })
})
for (const part of document.querySelectorAll(
  '.data-table :is(.table-scroll, table, .data-table-actions)',
))
  dataTableSizes.observe(part)
addEventListener('resize', measureDataTables)
```

Auf jede Seite mit einer Data Table gehört außerdem das [Skript für breite Tabellen](/digital/bausteine#breite-tabellen-table-scroll). Hat der Filter Toggle Buttons, kommt das [Skript für die Eingabetaste](/komponenten/toggle-button#eingabetaste) dazu.

Ohne JavaScript schickt ein Klick im Kopf das Formular ab, und der Server liefert die Tabelle neu sortiert aus. Dann fehlen „Alle auswählen“ und die Zahl der ausgewählten Zeilen. Kopf und Aktionen bleiben beim Scrollen nicht im Bild. Die Eingabetaste auf einer Checkbox löst dort die erste Aktion aus. Eine Aktion, die etwas löscht, ist deshalb nie die erste.

## Barrierefreiheit

### Name, Rolle und Zustand

- Die Data Table ist eine echte `<table>`. Ihre `<caption>` ist nicht zu sehen. Sie sagt Screenreadern, was in der Tabelle steht und dass die Buttons in der ersten Zeile sortieren.
- Kann man nach einer Spalte sortieren, steht ihr Name als `<button>` in einem `<th scope="col">`. Nur die sortierte Spalte trägt `aria-sort`.
- Nach dem Sortieren steht kurz „Sortiert nach Stufe, absteigend“ in einem versteckten Bereich mit `role="status"`. VoiceOver auf dem Mac und TalkBack sagen sonst nicht, dass sich etwas geändert hat (Roselli 2026).
- Der Name jedes Eintrags ist ein `<th scope="row">`. So nennen ihn Screenreader, wenn man von Zeile zu Zeile geht.
- Jede Checkbox heißt wie der Eintrag in ihrer Zeile, etwa „2.4.7 Fokus sichtbar“.
- Solange nur ein Teil der Zeilen ausgewählt ist, setzt das Skript bei „Alle 7 auswählen“ die Eigenschaft `indeterminate`. Screenreader erfahren es vom Browser.
- Hinter „Alle 7 auswählen“ steht der Link „Zu den Aktionen“. Er ist wie ein [Sprunglink](/komponenten/navigation#sprunglink) erst zu sehen, wenn er den Fokus hat. So muss niemand mit der Tabulatortaste durch alle Zeilen, um „Prüfliste drucken“ zu erreichen. Stehen die Aktionen über der Tabelle, folgt der Link erst nach der letzten Zeile.
- Jede Aktion verweist mit `aria-describedby` auf die Zahl der ausgewählten Zeilen.
- Die Fehlermeldung „Wähle mindestens ein Kriterium aus.“ erscheint in einem Bereich mit `aria-live="assertive"`. Screenreader lesen sie deshalb sofort vor. Der Fokus bleibt auf dem Button.
- Nach dem Filtern nennt der Titel der Seite die Zahl: „7 von 86 Kriterien – Erfolgskriterien“. Die Adresse endet mit der `id` der Zahl, damit sich die Seite dort öffnet.
- Filtert ein Skript, ohne die Seite neu zu laden, lesen Screenreader die neue Zahl von selbst vor: Sie steht in einem Bereich mit `role="status"`. War vorher etwas ausgewählt, steht dort auch, dass nichts mehr ausgewählt ist.
- Kopf und Aktionen verdecken nie, was mit der Tastatur den Fokus bekommt (Erfolgskriterium 2.4.12). Was hinter ihnen läge, scrollt weit genug ins Bild, eine Notice zusammen mit ihrem Button. Scrollt jemand über das Ende der Tabelle hinaus, verschwindet der Kopf aus dem Bild. Er kommt zurück, sobald einer seiner Buttons den Fokus bekommt.
- Wie Screenreader das alles vorlesen, ist auf Geräten noch zu prüfen.

### Zielgröße

Die Trefferflächen aller Buttons, Felder und Checkboxen sind mindestens 44&#8239;px hoch und breit (Erfolgskriterium 2.5.5). Ein Button im Kopf ist so breit wie der Name seiner Spalte und die Pfeile zusammen. Zwischen den Trefferflächen zweier Checkboxen bleiben 9&#8239;px frei.

Nur zwei Buttons im Kopf dürfen sich berühren, ohne die 8&#8239;px Abstand aus [Prinzip&nbsp;5](/marke/prinzipien#_5-leicht-zu-treffen-fur-jede-hand). Das kommt vor, wenn beide Spalten schmal sind. Wer dort den falschen trifft, sortiert nur anders und kann es mit einem Klick ändern.

### Kontraste

| Paarung | Modus | Kontrast | Anforderung |
| --- | --- | ---: | --- |
| Name einer Spalte zum Sortieren `blue-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name einer Spalte zum Sortieren `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name unter dem Zeiger auf seiner getönten Fläche | hell | 9,6&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Name unter dem Zeiger auf seiner getönten Fläche | dunkel | 15,3&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Zwei Pfeile `neutral-700` auf Weiß `neutral-0` | hell | 7,7&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Zwei Pfeile `neutral-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue` auf Weiß `neutral-0` | hell | 5,1&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Balken `blue-300` auf `neutral-950` | dunkel | 9,4&#8239;:&#8239;1 | 3&#8239;:&#8239;1 |
| Text `anthracite` in einer ausgewählten Zeile `blue-75` | hell | 11,7&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text `gray-light` in einer ausgewählten Zeile `neutral-900` | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Text `gray-light` in einer ausgewählten Zeile `blue-900`, wenn die Tabelle Streifen hat | dunkel | 11,1&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link auf einem Streifen | hell | 7,0&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |
| Link auf einem Streifen | dunkel | 8,4&#8239;:&#8239;1 | 7&#8239;:&#8239;1 (AAA) |

Die Fläche einer ausgewählten Zeile hebt sich nur wenig von der Seite ab. Dass die Zeile ausgewählt ist, sagt deshalb das Häkchen. Die Fläche hilft nur, ausgewählte Zeilen schneller zu finden.

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: 1.3.1 Info und Beziehungen, 1.3.2 Bedeutungstragende Reihenfolge, 1.4.1 Benutzung von Farbe, 1.4.6 Kontrast (erhöht), 1.4.10 Umfluss, 1.4.11 Nicht-Text-Kontrast, 1.4.12 Textabstand, 2.1.1 Tastatur, 2.4.2 Seite mit Titel versehen, 2.4.3 Fokus-Reihenfolge, 2.4.6 Überschriften und Beschriftungen, 2.4.7 Fokus sichtbar, 2.4.11 Fokus nicht verdeckt (Minimum), 2.4.12 Fokus nicht verdeckt (erweitert), 2.4.13 Fokus-Aussehen, 2.5.5 Zielgröße (erweitert), 2.5.8 Zielgröße (Minimum), 3.2.2 Bei Eingabe, 3.3.1 Fehlererkennung, 4.1.2 Name, Rolle, Wert, 4.1.3 Statusmeldungen.

## Inhaltliche Richtlinien

- Über der Data Table steht eine Überschrift.
- Die erste Spalte nennt einen Namen, an dem man den Eintrag erkennt, nicht nur eine interne Nummer.
- Die wichtigsten Angaben stehen direkt daneben. Was man miteinander vergleicht, steht in benachbarten Spalten.
- Der Name einer Spalte hat ein bis drei Wörter.
- Beim Öffnen ist die Tabelle so sortiert, wie die meisten sie brauchen, etwa nach dem Namen oder mit dem neuesten Datum zuerst.
- Fehlt eine Angabe, steht „keine Angabe“ in der Zelle. Eine leere Zelle könnte auch ein Fehler sein.
- Jede Aktion nennt, was sie tut: „Prüfliste drucken“, nicht „Ausführen“. In einer Toolbar genügt meist ein Wort, etwa „Drucken“. Die Aktion, die man am häufigsten braucht, steht zuerst.
- Eine Aktion, die etwas löscht, steht nie an erster Stelle, denn ohne JavaScript löst die Eingabetaste auf einer Checkbox die erste Aktion aus.

## So und nicht so

| So | Nicht so |
| --- | --- |
| „7 von 86 Kriterien“ über der Tabelle | Eine gefilterte Tabelle, der man nicht ansieht, dass etwas fehlt |
| Zwei Pfeile neben dem Namen jeder Spalte, nach der man sortieren kann | Pfeile, die erst unter dem Mauszeiger erscheinen |
| Eine Checkbox vor jeder Zeile, die man auswählen kann | Ein Klick irgendwo in die Zeile wählt sie aus. |
| Drei Buttons mit Wörtern unter der Tabelle | Drei kleine Symbole in jeder Zeile |
| Drei Filter, die immer zu sehen sind | Ein Button „Filter zeigen“, den auf dem Smartphone manche übersehen |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Felder, Checkboxen und Buttons haben ihre eigenen Klassen, wie in jedem Formular.

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.data-table` | Um alle Teile: ordnet sie untereinander an und richtet sich nach ihrer eigenen Breite. Darin stehen ein oder zwei `<form>` und danach, bei mehreren Seiten, die [Pagination](/komponenten/pagination). An ihr erkennt das Skript, dass der Server sortiert. Sie ist darin höchstens 48&#8239;rem breit. |
| `.data-table-with-stripes` | Zusatz an `.data-table`: Jede zweite Zeile ist getönt, und die Linien fallen weg. Bei einer einfachen Tabelle bewirkt die Klasse nichts. |
| `.data-table-actions-at-top` | Zusatz an `.data-table`: Die Aktionen stehen über der Tabelle. |
| `.data-table-filters` | Um die Felder des Filters und den Button „Filtern“: stellt sie nebeneinander |
| `.data-table-count` | Um die Zahl der Einträge (`<p role="status">`) und den Link, der alle zeigt. Nach dem Filtern endet die Adresse mit der `id` dieses Elements. |
| `.data-table-sorting` | Um das Dropdown „Sortieren nach“ und seinen Button. Zu sehen ist beides nur auf schmalen Bildschirmen. |
| `.data-table-choose-all` | Um „Alle auswählen“ und den Link „Zu den Aktionen“. Ohne JavaScript fehlt die Checkbox, auf Papier beides. |
| `.data-table-records` | Auf der `<table>` in einem [`.table-scroll`](/digital/bausteine#breite-tabellen-table-scroll). Ihre Rollen und `data-label` sind dieselben wie bei einfachen Tabellen. |
| `.data-table-sort-hint` | In der `<caption>`: der Satz über die Buttons im Kopf. Wo der Kopf fehlt, fehlt auch dieser Satz. |
| `.data-table-sort` | Auf einem `<button>` im Kopf: Pfeile, Balken und Trefferfläche |
| `aria-sort` | Auf dem `<th>` der sortierten Spalte: `ascending` für aufsteigend, `descending` für absteigend |
| `.data-table-choice` | Auf der ersten Zelle jeder Zeile: eine Checkbox, deren Name versteckt ist |
| `.data-table-actions` | Um die Aktionen. Mit `tabindex="-1"` nimmt der Bereich den Fokus an, wenn ein Link zu ihm führt. Am Anfang steht ein leerer Bereich mit `aria-live="assertive"` für die Fehlermeldung. Danach kommen die Buttons oder eine [`.toolbar`](/komponenten/toolbar#schnittstelle-css-klassen) mit ihnen. |
| `.data-table-chosen` | Auf einem `<p>` nach den Buttons, in einer Toolbar nach der letzten Gruppe: die Zahl der ausgewählten Zeilen, die das Skript schreibt. In `data-words-one` und `data-words-all` nennt es, was dort bei einer ausgewählten Zeile steht und was bei allen. Für beide Texte bleibt immer Platz. |
| `.data-table-to-actions` | Auf dem Link „Zu den Aktionen“ am Ende des Formulars, wenn die Aktionen über der Tabelle stehen. Er ist erst zu sehen, wenn er den Fokus hat, und nimmt keinen Platz weg. |
| `data-fits` | Am `.table-scroll`, wo die ganze Seite scrollt und die Tabelle hineinpasst: Dort bleibt der Kopf im Bild. Das Skript setzt es. |
| `--dbf-data-table-bar`, `--dbf-data-table-bar-now` | An `.data-table`: wie hoch der Bereich mit den Aktionen ist, einmal ohne Fehlermeldung und einmal so, wie er gerade ist. Das Skript setzt beides, den ersten Wert aber nur, wo die ganze Seite scrollt. Ohne ihn bleiben die Aktionen nicht im Bild. |
| `data-one`, `data-many`, `data-none` | An `.data-table`: das Wort für einen Eintrag und für mehrere, dazu die Fehlermeldung, wenn nichts ausgewählt ist |
| `data-value` | An einer Zelle: der Wert, nach dem das Skript sortiert, wenn der Text dafür nicht taugt, etwa `2026-12-25` bei einem Datum. Steht „keine Angabe“ in der Zelle, bleibt der Wert leer: `data-value=""`. |
| `--dbf-sticky-top` | Auf `<html>`: die Höhe einer eigenen Leiste, die oben im Fenster stehen bleibt. Der Kopf der Tabelle steht dann darunter. Links und Buttons in dieser Leiste bekommen `scroll-margin-block-start: calc(-1 * var(--dbf-covered-start, var(--dbf-sticky-top)))`. Sonst springt die Seite, sobald einer von ihnen den Fokus bekommt. |
| `--dbf-covered-start`, `--dbf-covered-end` | Auf `<html>`: wie viel Kopf und Aktionen am oberen und am unteren Rand verdecken. Das Skript setzt beides und dazu `scroll-padding`. Wo nichts stehen bleibt, fehlt alles davon. |

```html
<div class="data-table"
  data-one="Kriterium" data-many="Kriterien"
  data-none="Wähle mindestens ein Kriterium aus.">
  <form id="ansicht" action="#treffer">
    <div class="data-table-filters">
      <div class="field">
        <label class="field-label" for="suche">
          Name oder Nummer
        </label>
        <input class="field-input" id="suche"
          name="suche" value="Fokus" size="20">
      </div>
      <!-- weitere Felder -->
      <button type="submit" class="button-secondary">
        Filtern
      </button>
    </div>
    <div class="data-table-count" id="treffer">
      <p role="status">7 von 86 Kriterien</p>
      <a href="/kriterien">Alle 86 Kriterien zeigen</a>
    </div>
    <div class="data-table-sorting">
      <div class="field">
        <label class="field-label" for="sortierung">
          Sortieren nach
        </label>
        <div class="field-dropdown">
          <select class="field-dropdown-control"
            id="sortierung" name="sortierung"
            data-size="27">
            <option value="stufe-aufsteigend" selected>
              Stufe, aufsteigend
            </option>
            <option value="stufe-absteigend">
              Stufe, absteigend
            </option>
            <!-- ebenso für jede andere Spalte -->
          </select>
        </div>
      </div>
      <button type="submit" class="button-secondary">
        Sortieren
      </button>
    </div>
  </form>

  <form method="post" action="/pruefliste"
    autocomplete="off">
    <div class="data-table-choose-all">
      <label class="field-choice">
        <input class="field-checkbox" type="checkbox">
        Alle 7 auswählen
      </label>
      <a href="#aktionen">Zu den Aktionen</a>
    </div>
    <div class="table-scroll" role="region"
      aria-label="Tabelle der Erfolgskriterien"
      tabindex="0">
      <table class="data-table-records" role="table">
        <caption class="visually-hidden">
          Erfolgskriterien der WCAG 2.2.
          <span class="data-table-sort-hint">
            Die Buttons in der ersten Zeile sortieren
            die Tabelle.
          </span>
        </caption>
        <thead role="rowgroup">
          <tr role="row">
            <th class="data-table-choice"
              scope="col" role="columnheader">
              <span class="visually-hidden">Auswahl</span>
            </th>
            <!-- ebenso für „Kriterium“ -->
            <th scope="col" role="columnheader"
              aria-sort="ascending">
              <button type="submit" form="ansicht"
                class="data-table-sort"
                name="sortierung"
                value="stufe-absteigend">Stufe</button>
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          <tr role="row">
            <td class="data-table-choice" role="cell">
              <label class="field-choice">
                <input class="field-checkbox"
                  type="checkbox"
                  name="kriterien" value="2.4.7">
                <span class="visually-hidden">
                  2.4.7 Fokus sichtbar
                </span>
              </label>
            </td>
            <th scope="row" role="rowheader">
              2.4.7 Fokus sichtbar
            </th>
            <td role="cell" data-label="Stufe">AA</td>
          </tr>
          <!-- weitere Zeilen -->
        </tbody>
      </table>
    </div>
    <div class="data-table-actions" id="aktionen"
      tabindex="-1">
      <div aria-live="assertive"></div>
      <button type="submit" class="button-secondary"
        aria-describedby="auswahl">
        Prüfliste drucken
      </button>
      <p class="data-table-chosen" id="auswahl"></p>
    </div>
  </form>
  <p class="visually-hidden" role="status"></p>
</div>
```

- Das erste Formular ändert nur, was zu sehen ist. Deshalb schickt es seine Felder in der Adresse mit. Das zweite tut etwas mit den ausgewählten Zeilen.
- Das zweite Formular trägt `autocomplete="off"`, denn um die Auswahl nach „Zurück“ kümmert sich das Skript. Manche Browser merken sich nur, an welcher Stelle ein Häkchen stand. Dort steht nach dem Sortieren vielleicht eine andere Zeile.
- Der Wert eines Buttons im Kopf nennt die Reihenfolge, die nach dem Klick gilt. Kommt `sortierung` zweimal an, einmal vom Dropdown und einmal vom Button, zählt der letzte Wert.
- Die erste Aktion bekommt vom Skript `.button` statt `.button-secondary`, sobald etwas ausgewählt ist, nur in einer Toolbar nicht.
- Ist der Name eines Eintrags ein Link, bekommt sein `<th>` die Klasse [`.record-link`](/digital/bausteine#breite-tabellen-table-scroll). Dann ist auch der Link eine Trefferfläche von 44&#8239;px.
- In Spalten mit Zahlen bekommt jede Zelle [`.numeric`](/digital/bausteine#zahlen-und-kennungen-numeric-identifier), auch die im Kopf.

### HTML mit den Aktionen über der Tabelle

Stehen die Aktionen über der Tabelle, beginnt das zweite Formular mit ihnen. Der Link „Zu den Aktionen“ steht dann am Ende:

```html
<div class="data-table data-table-actions-at-top"
  data-one="Kriterium" data-many="Kriterien"
  data-none="Wähle mindestens ein Kriterium aus.">
  <!-- Filter, Zahl und Sortierung wie oben -->
  <form method="post" action="/pruefliste"
    autocomplete="off">
    <div class="data-table-actions" id="aktionen"
      tabindex="-1">
      <!-- Meldung, Buttons und Zahl wie oben -->
    </div>
    <div class="data-table-choose-all">
      <label class="field-choice">
        <input class="field-checkbox" type="checkbox">
        Alle 7 auswählen
      </label>
    </div>
    <!-- Bereich mit der Tabelle wie oben -->
    <a class="data-table-to-actions" href="#aktionen">
      Zu den Aktionen
    </a>
  </form>
  <p class="visually-hidden" role="status"></p>
</div>
```

### HTML mit einer Toolbar

Eine Toolbar steht hinter dem leeren Bereich für die Fehlermeldung und enthält alle Buttons und die Zahl:

```html
<div class="data-table-actions" id="aktionen"
  tabindex="-1">
  <div aria-live="assertive"></div>
  <div class="toolbar" role="group"
    aria-label="Aktionen für ausgewählte Dateien">
    <div class="toolbar-group">
      <button type="submit" class="button-secondary"
        name="aktion" value="herunterladen"
        aria-describedby="auswahl">
        <span class="icon icon-download"
          aria-hidden="true"></span>
        Herunterladen
      </button>
      <button type="submit" class="button-secondary"
        name="aktion" value="drucken"
        aria-describedby="auswahl">
        <span class="icon icon-print"
          aria-hidden="true"></span>
        Drucken
      </button>
    </div>
    <div class="toolbar-group">
      <button type="submit" class="button-secondary"
        name="aktion" value="loeschen"
        aria-describedby="auswahl">
        <span class="icon icon-delete"
          aria-hidden="true"></span>
        Löschen
      </button>
    </div>
    <p class="data-table-chosen" id="auswahl"></p>
  </div>
</div>
```

### HTML nach dem Löschen

Nach dem Löschen steht die Notice in einer eigenen Zeile mit nur einer Zelle. `colspan` zählt alle Spalten, auch die mit den Checkboxen. Mit `autofocus` bekommt der Titel der Notice den Fokus, sobald die neue Seite geladen ist:

```html
<!-- An der Stelle der ersten gelöschten Zeile -->
<tr role="row">
  <td colspan="4" role="cell">
    <div class="notice notice-success">
      <h3 class="notice-title" tabindex="-1" autofocus>
        <span class="notice-label">Erledigt<span
          class="visually-hidden">:</span></span>
        2 Dateien sind gelöscht.
      </h3>
      <p>Sie liegen noch 30&nbsp;Tage im Papierkorb.</p>
      <div class="actions">
        <button type="submit" class="button-secondary"
          name="zurueckholen" value="12 17">
          Rückgängig machen
        </button>
      </div>
    </div>
  </td>
</tr>
```

Die Adresse der neuen Seite endet nicht mit einer `id`, anders als nach dem Filtern. Sonst beachten Browser `autofocus` nicht.

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfDataTable`

```vue-html
<DbfDataTable
  v-model:order="order"
  v-model:chosen="chosen"
  caption="Erfolgskriterien der WCAG 2.2"
  :nouns="{ one: 'Kriterium', many: 'Kriterien' }"
  none-found="Kein Kriterium passt zu deinen Filtern."
  none-chosen="Wähle mindestens ein Kriterium aus."
  :columns="columns"
  :records="criteria"
  :total="86"
  all-to="/kriterien"
  :actions="[{ name: 'print', label: 'Prüfliste drucken' }]"
  @filter="loadCriteria"
  @action="printChecklist">
  <template #filters>
    <DbfTextField
      v-model="words"
      label="Name oder Nummer"
      name="suche"
      :size="20" />
    <DbfCheckboxGroup
      v-model="levels"
      legend="Stufe"
      name="stufe">
      <DbfToggleButton value="a">A</DbfToggleButton>
      <DbfToggleButton value="aa">AA</DbfToggleButton>
      <DbfToggleButton value="aaa">AAA</DbfToggleButton>
    </DbfCheckboxGroup>
  </template>
</DbfDataTable>
```

```ts
const columns: DbfDataTableColumn[] = [
  { key: 'kriterium', label: 'Kriterium', sortable: true },
  { key: 'stufe', label: 'Stufe', sortable: true },
  { key: 'prinzip', label: 'Prinzip', sortable: true },
]

const criteria: DbfDataTableRecord[] = [
  {
    id: '2.4.7',
    kriterium: '2.4.7 Fokus sichtbar',
    stufe: 'AA',
    prinzip: 'Bedienbar',
  },
  // …
]
```

```ts
interface DbfDataTableColumn {
  key: string
  label: string
  sortable?: boolean
  numeric?: boolean
}

interface DbfDataTableRecord {
  id: string
  [column: string]: string | number | undefined
}

interface DbfDataTableAction {
  name: string
  label: string
  icon?: string
  startsGroup?: boolean
}

interface DbfNouns {
  one: string
  many: string
}

const {
  caption,
  nouns,
  columns,
  records,
  total,
  found,
  page,
  pages,
  allTo,
  noneFound,
  noneChosen,
  actions = [],
  actionsAtTop = false,
  toolbar,
  stripes = false,
} = defineProps<{
  caption: string
  nouns: DbfNouns
  columns: DbfDataTableColumn[]
  records: DbfDataTableRecord[]
  total?: number
  found?: number
  page?: number
  pages?: number
  allTo?: string
  noneFound?: string
  noneChosen?: string
  actions?: DbfDataTableAction[]
  actionsAtTop?: boolean
  toolbar?: 'separate' | 'in-blocks' | 'in-frame'
  stripes?: boolean
}>()

const order = defineModel<string>('order', {
  required: true,
})
const chosen = defineModel<string[]>('chosen')

const emit = defineEmits<{
  filter: []
  action: [name: string]
}>()

defineSlots<{
  filters?(): unknown
  cell?(props: {
    column: string
    record: DbfDataTableRecord
  }): unknown
  deleted?(props: { ids: string[] }): unknown
  pagination?(): unknown
}>()
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `caption` | Prop | `string` | – | Pflicht. Was in der Tabelle steht, für Screenreader. Den Satz über die Buttons ergänzt die Komponente. |
| `nouns` | Prop | `DbfNouns` | – | Pflicht. Das Wort für einen Eintrag und für mehrere. Daraus entstehen „7 von 86 Kriterien“ und „2 Kriterien ausgewählt“. |
| `columns` | Prop | `DbfDataTableColumn[]` | – | Pflicht. Die Spalten in ihrer Reihenfolge. Die erste nennt den Namen des Eintrags. `sortable` macht den Namen einer Spalte zum Button, `numeric` ist für Zahlen. |
| `records` | Prop | `DbfDataTableRecord[]` | – | Pflicht. Die Einträge, die zu sehen sind. Ist ein Eintrag ausgewählt, steht seine `id` in `chosen`. |
| `total` | Prop | `number` | – | Wie viele Einträge es insgesamt gibt. Ohne Angabe nennt die Komponente nur die Zahl der sichtbaren. |
| `found` | Prop | `number` | – | Bei mehreren Seiten: wie viele Einträge zu den Filtern passen. Ohne Angabe sind es alle in `records`. |
| `page`, `pages` | Prop | `number` | – | Bei mehreren Seiten: welche zu sehen ist und wie viele es gibt. Beides steht neben der Zahl der Einträge. |
| `allTo` | Prop | `string` | – | Die Adresse der Tabelle ohne Filter. Passen weniger Einträge zu den Filtern, als es gibt, führt ein Link neben der Zahl dorthin. |
| `noneFound`, `noneChosen` | Prop | `string` | – | Der Satz, wenn nichts passt, und die Fehlermeldung, wenn nichts ausgewählt ist. Vor die Fehlermeldung setzt die Komponente „Fehler:“. |
| `actions` | Prop | `DbfDataTableAction[]` | `[]` | Die Aktionen, jede mit ihren Wörtern in `label`. `icon` setzt ein [Symbol](/marke/symbole#alle-symbole) davor. In einer Toolbar beginnt mit `startsGroup` eine neue Gruppe. Ohne Aktionen gibt es keine Checkboxen. |
| `actionsAtTop` | Prop | `boolean` | `false` | Mit `true` stehen die Aktionen über der Tabelle statt darunter. |
| `toolbar` | Prop | `'separate' \| 'in-blocks' \| 'in-frame'` | – | Setzt die Aktionen in eine [`DbfToolbar`](/komponenten/toolbar#dbftoolbar) und nennt deren `look`. Ihr Name für Screenreader entsteht aus `nouns`: „Aktionen für ausgewählte Dateien“. |
| `stripes` | Prop | `boolean` | `false` | Mit `true` ist jede zweite Zeile getönt, statt dass Linien die Zeilen trennen. |
| `v-model:order` | Model | `string` | – | Pflicht. Die Reihenfolge, geschrieben wie in der Adresse: `stufe-absteigend` |
| `v-model:chosen` | Model | `string[]` | – | Die `id` jeder ausgewählten Zeile |
| `filter` | Event | – | – | Jemand hat „Filtern“ gewählt. Deine App lädt die passenden Einträge. |
| `action` | Event | `string` | – | Der `name` der Aktion. Ist nichts ausgewählt, zeigt die Komponente die Fehlermeldung, bringt sie ins Bild und sendet kein Event. |
| `filters` | Slot | – | – | Die Felder des Filters. Darin trägt kein Feld `aria-required` oder „(freiwillig)“. Den Button „Filtern“ ergänzt die Komponente. |
| `cell` | Slot | – | – | Der Inhalt einer Zelle, etwa für einen Link oder ein Datum |
| `deleted` | Slot | – | – | Die [`DbfNotice`](/komponenten/notice#rückgängig-machen) nach dem Löschen, mit `takesFocus` und „Rückgängig machen“. Sie steht an der Stelle der ersten gelöschten Zeile, nach jedem weiteren Löschen kommt eine eigene dazu. `ids` nennt die Zeilen, die zu dieser Notice gehören. |
| `pagination` | Slot | – | – | Die [`DbfPagination`](/komponenten/pagination#schnittstelle-vue-und-nuxt) unter der Tabelle |

Die Komponente sortiert die Einträge selbst, und zwar nach den Werten in `records`, nicht nach dem, was der Slot `cell` zeigt. Hat die Tabelle mehrere Seiten, meldet die Komponente nur die neue Reihenfolge, und deine App lädt die passende Seite. Der Server liefert die Tabelle schon sortiert aus. Ohne JavaScript schicken die Buttons ein Formular ab, wie oben beschrieben.

Fehlt in einem Eintrag ein Wert, steht „keine Angabe“ in der Zelle, und der Eintrag kommt beim Sortieren ans Ende.

Wählt jemand „Filtern“, leert die Komponente `chosen`. War vorher etwas ausgewählt, sagen Screenreader mit der neuen Zahl auch, dass nichts mehr ausgewählt ist: „7 von 86 Kriterien, nichts ausgewählt“. Bekommt die Komponente neue `records`, verfällt die Auswahl von Zeilen, die nicht mehr dabei sind.

## Verwendete Design-Tokens

| Token | Verwendung |
| --- | --- |
| `--dbf-color-role-link`, `--dbf-color-role-link-hover` | Namen der Spalten, die sich sortieren lassen, auch unter dem Zeiger |
| `--dbf-tint-hover` | Anteil der Linkfarbe, 0,08, in der Fläche unter dem Zeiger |
| `--dbf-color-role-text-muted` | Zwei Pfeile |
| `--dbf-color-role-text` | Text und der eine Pfeil der sortierten Spalte |
| `--dbf-color-role-ornament`, `--dbf-border-accent` | Farbe und Stärke des Balkens unter der sortierten Spalte |
| `--dbf-color-role-border-control`, `--dbf-border-control` | Farbe und Breite der Linien unter dem Kopf und über den Aktionen |
| `--dbf-color-role-border`, `--dbf-border-hairline` | Farbe und Breite der Linien zwischen den Zeilen |
| `--dbf-color-role-surface-calm` | Fläche einer ausgewählten Zeile |
| `--dbf-color-role-surface-emphasis` | Fläche einer ausgewählten Zeile im dunklen Modus, wenn die Tabelle Streifen hat |
| `--dbf-tint-stripe` | Anteil der Textfarbe, 0,05, in einem Streifen |
| `--dbf-color-role-background` | Fläche hinter Kopf und Aktionen, wenn sie beim Scrollen im Bild bleiben |
| `--dbf-target-web`, `--dbf-control-choice` | Größe der Trefferflächen und der Checkboxen |
| `--dbf-layout-data-table` | Größte Breite mit bis zu drei Spalten, 48&#8239;rem |
| `--dbf-container-table-columns` | Breite, ab der die Einträge in Spalten stehen, 36&#8239;rem |
| `--dbf-container-filters-two`, `--dbf-container-filters-three` | Breite, ab der zwei oder drei Filter in eine Zeile passen, 48&#8239;rem und 70&#8239;rem |
| `--dbf-container-high` | Höhe des Fensters, ab der Kopf und Aktionen im Bild bleiben, 40&#8239;rem |
| `--dbf-icon-scale-default`, `icon-sort`, `icon-sort-ascending`, `icon-sort-descending` | Größe und Form der Pfeile |

## Verwandte Komponenten

- [Selection List](/komponenten/selection-list){lang=en} – zum Auswählen aus Einträgen, die nur einen Namen haben
- [Tree](/komponenten/tree){lang=en} – für Einträge auf mehreren Ebenen
- [Pagination](/komponenten/pagination){lang=en} – für mehr als etwa 100 Einträge
- [Checkbox](/komponenten/checkbox) – auch mit dem Strich für „teilweise ausgewählt“
- [Dropdown](/komponenten/dropdown), [Text Field](/komponenten/text-field){lang=en} und [Toggle Button](/komponenten/toggle-button){lang=en} – die Felder der Filter
- [Toolbar](/komponenten/toolbar) – ordnet mehrere Aktionen in Gruppen
- [Notice](/komponenten/notice){lang=en} – mit „Rückgängig machen“ nach dem Löschen
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Laubheimer (2022): [Data Tables: Four Major User Tasks](https://www.nngroup.com/articles/data-tables/){lang=en}. <span lang="en">Nielsen Norman Group</span> – die vier Aufgaben, ein Name in der ersten Spalte, ein Kopf, der im Bild bleibt, und Aktionen für mehrere Zeilen.
- Tensmeyer, Bylinskii, Cai und andere (2023): [Web Table Formatting Affects Readability on Mobile Devices](https://research.adobe.com/publication/web-table-formatting-affects-readability-on-mobile-devices){lang=en}. <span lang="en">Proceedings of the ACM Web Conference 2023</span> – Untersuchung mit 590 Menschen und 28 Tabellen auf Smartphones.
- Enders (2008): [Zebra Striping: More Data for the Case](https://alistapart.com/article/zebrastripingmoredataforthecase/){lang=en}. <span lang="en">A List Apart</span> – Versuch im Internet mit einer Tabelle in drei Formen und 2.276 ausgewerteten Teilnahmen.
- Roselli (2026): [Sortable Table Columns](https://adrianroselli.com/2021/04/sortable-table-columns.html){lang=en} – ein Button in der Kopfzelle, `aria-sort` nur auf der sortierten Spalte und was Screenreader beim Sortieren sagen.
- W3C (2026): [Sortable Table Example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/){lang=en}. <span lang="en">ARIA Authoring Practices Guide</span>.
- <span lang="en">Department for Work and Pensions</span> (2026): [Filters](https://design-system.dwp.gov.uk/research/filters){lang=en}. <span lang="en">DWP Design System</span> – Filter, die erst ein Button anwendet, und Felder, die immer zu sehen sind. Auf großen Bildschirmen erwarten Menschen sie links neben der Liste.
- Hindle, Milnes, Gibb, Homer (2025): [Applying filters consistently in DfE](https://dfedigital.blog.gov.uk/2025/03/03/applying-filters-consistently-in-dfe/){lang=en}. <span lang="en">DfE Digital, Data and Technology</span> – Erfahrungen mit Filtern aus 14 Online-Angeboten.
- Apple (2026): [Table](https://developer.apple.com/documentation/swiftui/table){lang=en}. SwiftUI – auf dem iPhone ohne Kopf und nur mit der ersten Spalte.
