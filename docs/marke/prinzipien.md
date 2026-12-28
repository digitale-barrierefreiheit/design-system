---
title: Haltung und Prinzipien
description: Wer Digitale Barrierefreiheit e.V. ist, wofür das Design-System steht und welche zwölf Prinzipien für jede Gestaltung gelten.
---

# Haltung und Prinzipien

<p class="lead">Wir setzen uns für eine digitale Welt ohne Barrieren ein. Diese Seite erklärt, was daraus für jede Gestaltung folgt – vom Flyer bis zur App.</p>

## Wer wir sind

Digitale Barrierefreiheit e.V. ist ein gemeinnütziger Verein mit Sitz in Nürnberg. Wir wurden im Januar 2025 gegründet. Wir setzen uns dafür ein, dass digitale Angebote im deutschsprachigen Raum barrierefrei werden: in Behörden, Unternehmen, Bildung, Kultur und Kommunikation.

Unsere Vision steht auf der Startseite unserer Website: „Teilhabe darf nicht an einem Bildschirm scheitern. Unsere Vision ist eine digitale Welt ohne Barrieren.“ Unser Leitsatz lautet „Inklusion beginnt online“. Unser Logo sagt: Wir geben digitaler Inklusion eine Stimme.

Dafür tun wir vier Dinge:

<dl class="entry-list">
  <div>
    <dt>Aufklären</dt>
    <dd>Wir machen digitale Barrieren sichtbar – mit Veranstaltungen, Publikationen und öffentlichen Aktionen.</dd>
  </div>
  <div>
    <dt>Vernetzen</dt>
    <dd>Wir bringen Menschen und Organisationen zusammen, die sich für digitale Inklusion einsetzen.</dd>
  </div>
  <div>
    <dt>Beraten</dt>
    <dd>Wir unterstützen Verwaltungen, Bildungseinrichtungen und Initiativen, unabhängig und gemeinnützig.</dd>
  </div>
  <div>
    <dt>Verändern</dt>
    <dd>Wir machen Barrierefreiheit dort zum Thema, wo sie bisher übersehen wurde.</dd>
  </div>
</dl>

Wir sprechen Menschen mit Einschränkungen an, außerdem Politik, Organisationen, Bildung und Wissenschaft.

## Wofür dieses Design-System steht

Das Design-System ist die gemeinsame Grundlage für alles, was der Verein gestaltet. Es gilt für Gedrucktes wie Briefe, Flyer und Berichte. Es gilt genauso für Website, App, Folien, Videos, Beiträge in sozialen Medien und Newsletter.

Für einen Verein, der sich für Barrierefreiheit einsetzt, ist jede Barriere im eigenen Auftritt ein Widerspruch. Deshalb gilt: Barrierefreiheit geht vor Schönheit, Bequemlichkeit und Tempo. Jede Gestaltung erfüllt mindestens WCAG&nbsp;2.2 (die internationalen Regeln für barrierefreie Webinhalte) in Stufe AA. Wo es machbar ist, erreichen wir AAA, zum Beispiel einen Textkontrast von 7&#8239;:&#8239;1.

Barrierefrei heißt bei uns nicht beliebig. Unsere Gestaltung soll erkennbar von Menschen für diesen Verein gemacht sein. Ein Entwurf, der wie der Durchschnitt aller Websites aussieht, gilt bei uns als Fehler – auch wenn er technisch fehlerfrei ist.

Wir gestalten gemeinsam mit Menschen mit Einschränkungen. Der Grundsatz der Behindertenbewegung „Nichts über uns ohne uns“ gilt auch für Entwürfe und ihre Prüfung.

## Zwölf Prinzipien für jede Gestaltung

Die Prinzipien stützen sich auf Forschung zu Wahrnehmung, Bedienbarkeit und Vertrauen. Zu jedem Prinzip gehört eine Prüffrage, mit der du einen Entwurf selbst kontrollieren kannst.

### 1. Vertraut bedienen, unverwechselbar aussehen

Menschen mögen Seiten, die einfach aufgebaut sind und so funktionieren, wie sie es kennen. Neues gefällt nur, solange es vertraut bleibt. Deshalb bleiben Navigation, Formulare und Buttons konventionell. Unsere Eigenart zeigt sich in Motiven, Bildern, Typografie, Sprache und Klang.

Eine Hauptnavigation hat keine Untermenüs, die sich beim Darüberfahren mit der Maus oder als Ausklappmenü öffnen. Solche Menüs sind schwer zu bedienen, wenn die Hand zittert, und wer mit starker Bildschirmvergrößerung arbeitet, bemerkt sie oft gar nicht. Navigationen sind immer gegliederte Listen (`<nav>` mit `<ul>`). Unterseiten erreichst du über die Seite des Bereichs oder über einen Titel, der eine Liste per Klick oder Tastatur aufklappt. Mehr dazu steht bei der [Navigation](/komponenten/navigation).

Prüfe: Folgen Navigation und Formulare bekannten Mustern? Ist jede Navigation eine Liste ohne Untermenüs beim Darüberfahren? Zeigt jedes Medium mindestens ein Motiv aus dem Logo – und ist dieses Motiv nie selbst ein Bedienelement?

### 2. Eine Sache fällt auf

Was sich abhebt, bleibt im Gedächtnis – aber nur, wenn alles andere ruhig ist. Konkurrieren mehrere Hervorhebungen, fällt keine mehr auf. Darum bekommt jede Ansicht höchstens eine Hauptaktion. Eine Ausnahme gibt es: Im Kopf einer Website darf zusätzlich ein [Aufruf](/komponenten/navigation#zeile-im-kopf) stehen, für das Wichtigste auf der ganzen Website.

Prüfe: Gibt es höchstens einen Hauptbutton pro Ansicht? Bedeckt Gelb als Akzentfarbe höchstens 10&#8239;% der Fläche?

### 3. Abstand gruppiert, Rahmen grenzen ab

Was nah beieinander steht, lesen wir als zusammengehörig. Ein Rahmen ist ein starkes Signal und überstimmt den Abstand. Wer alles in Kästen setzt, zerstört diese Ordnung. Wir gruppieren deshalb zuerst mit Abstand und Schrift und rahmen nur echte Einheiten.

Prüfe: Ist der Abstand innerhalb einer Gruppe höchstens halb so groß wie der Abstand zwischen Gruppen? Sind Kästen höchstens eine Ebene tief verschachtelt?

### 4. Überschriften tragen die Botschaft

Viele Menschen lesen zuerst nur die Überschriften und steigen dann gezielt ein. Oft sehen sie nur die ersten zwei Wörter einer Überschrift oder eines Links. Das wichtigste Wort gehört deshalb an den Anfang.

Prüfe: Verstehst du den Inhalt der Seite, wenn du nur die Überschriften liest? Beginnt jede Überschrift und jeder Link mit dem Schlüsselwort?

### 5. Leicht zu treffen, für jede Hand

Je kleiner und weiter entfernt ein Ziel ist, desto länger dauert es, es zu treffen. Bei Zittern oder eingeschränkter Feinmotorik wird ein kleines Ziel zur Hürde. Darum sind Bedienelemente bei uns großzügig.

Prüfe: Sind alle Ziele mindestens 44&#8239;×&#8239;44 CSS-Pixel groß, mit mindestens 8 CSS-Pixeln Abstand? Ist jede Ausnahme begründet und keine kleiner als 24&#8239;×&#8239;24 CSS-Pixel?

### 6. Nichts hängt vom Gedächtnis ab

Wiedererkennen fällt leichter als Erinnern. Das Arbeitsgedächtnis fasst nur wenige Dinge auf einmal. Wer sich Angaben von einem Schritt zum nächsten merken muss, macht Fehler oder bricht ab.

Prüfe: Muss sich niemand etwas zwischen zwei Schritten merken? Füllt der Browser persönliche Felder automatisch aus? Sind Auswahlmöglichkeiten immer sichtbar?

### 7. Einfache Sprache zuerst

In Deutschland können rund 6,2 Millionen Erwachsene nur eingeschränkt lesen und schreiben. Kurze Sätze und bekannte Wörter helfen ihnen und allen anderen. Mehr dazu steht auf der Seite [Sprache und Ton](/marke/sprache).

Prüfe: Haben Sätze im Schnitt höchstens 20 Wörter? Ist jeder Fachbegriff beim ersten Vorkommen erklärt? Gibt es die wichtigsten Seiten auch in Leichter Sprache (neue Texte erst, wenn eine Prüfgruppe sie prüfen kann)?

### 8. Fehler sind Sache des Systems

Wenn jemand ein Formular falsch ausfüllt, hat meist das Formular versagt. Eine gute Fehlermeldung sagt, wo das Problem liegt, was falsch ist und wie man es behebt. Sie macht niemandem Vorwürfe.

Prüfe: Nennt jede Fehlermeldung das Feld, das Problem und die Lösung? Funktionieren die Übersicht der Fehler und der Sprung zum Feld mit einem Screenreader?

### 9. Standardmäßig ruhig

Viele Menschen reagieren auf Bewegung am Bildschirm mit Schwindel oder Übelkeit. Blinken kann epileptische Anfälle auslösen. Bewegung setzen wir deshalb nur ein, wenn sie etwas erklärt.

Prüfe: Verschwindet jede nicht nötige Bewegung, wenn im System „Bewegung reduzieren“ eingestellt ist? Blinkt nichts? Startet nichts von selbst?

### 10. Echte Menschen zuerst

Wir zeigen Menschen mit Einschränkungen als Fachleute, Handelnde und Teil des Alltags. Mitleid und Heldengeschichten lehnen wir ab. Wir stellen auch keine Einschränkung zur Schau: Unsere Bilder zeigen, was jemand tut, zum Beispiel arbeiten, lesen oder sich mit anderen unterhalten.

Fotos echter Menschen haben bei uns Vorrang: Sie zeigen echte Situationen und echte Hilfsmittel, und sie schaffen Vertrauen. Viele Menschen möchten aber nicht, dass ein Foto ihre Einschränkung zur Schau stellt. Das achten wir. Solange wir keine eigenen Fotos haben, nehmen wir Zeichnungen oder KI-Bilder. KI-Bilder sehen wie Fotos aus, und ein KI-Programm hat sie erzeugt. Zeichnungen und KI-Bilder dürfen Menschen mit Einschränkungen zeigen.

Fehlt ein Foto, ist eine Zeichnung die erste Wahl. Niemand hält sie für ein Foto, und sie passt zu unserem Logo. Außerdem bestimmen wir selbst, wie Menschen und ihre Hilfsmittel aussehen. Ein KI-Bild nehmen wir nur, wenn eine Szene wie ein Foto wirken muss. Fertige Zeichnungen und KI-Bilder für viele Themen stehen auf der Seite [Bilder](/marke/bilder).

KI-Programme zeigen Menschen mit Einschränkungen oft nach Klischee: meist im Rollstuhl, traurig oder hilflos, mit falsch gezeichneten Hilfsmitteln (Mack und andere 2024).

Für jedes KI-Bild gilt:

- Es ist auf den ersten Blick gekennzeichnet. In der Bildunterschrift steht „KI-generiertes Bild“. Auch Plakate und Folien bekommen dafür eine Bildunterschrift. Wo es keine Bildunterschrift gibt, etwa in sozialen Medien, beginnt der Alternativtext mit „KI-generiertes Bild:“, und auch der Text des Beitrags sagt es. Ein unsichtbares Kennzeichen in der Datei genügt nicht. Für Bilder, die echt wirken, verlangt die KI-Verordnung der EU seit August 2026 einen deutlichen Hinweis (Artikel 50).
- Es zeigt keine echte, erkennbare Person. Es gibt sich nie als Foto eines echten Ereignisses, Projekts oder Mitglieds aus.
- Zeigt es Menschen mit Einschränkungen, prüft es vor der Veröffentlichung jemand, der selbst mit dieser Einschränkung lebt. Finden wir niemanden, prüfen wir anhand echter Fotos, ob jedes Hilfsmittel stimmt und richtig benutzt wird, etwa anhand von Fotos des Herstellers. Typische Fehler sind ein Langstock, der nicht bis zum Boden reicht, ein Blindenführhund an lockerer Leine oder ein Rollstuhl ohne Fußstützen (Toolbox Barrierefreie Digitalisierung).
- Es zeigt Gebärden und Brailleschrift nur, wenn jemand sie geprüft hat, der sie beherrscht.
- Wir lassen mehrere Fassungen erzeugen und wählen die Fassung, die am wenigsten dem Klischee folgt.
- Wir halten fest, mit welchem Werkzeug es wann entstanden ist und wer es geprüft hat.

Bei Zeichnungen, die ein KI-Programm gemacht hat, genügt als Hinweis ein einziger Satz, auf einer Website zum Beispiel am Ende der Seite. Wie er lautet und wo er sonst steht, sagt die Seite Bilder unter [Der Hinweis auf KI](/marke/bilder#der-hinweis-auf-ki). Hilfsmittel prüfen wir in Zeichnungen genauso wie in KI-Bildern.

Korrigierst du an einem Foto mit KI-Werkzeugen nur Farbe, Licht oder Bildrauschen, braucht das Foto kein Kennzeichen. Ändert ein KI-Werkzeug, wer zu sehen ist oder was geschehen ist, braucht das Foto eines.

Prüfe: Haben alle Menschen auf Fotos eingewilligt? Steht bei jedem KI-Bild „KI-generiertes Bild“ in der Bildunterschrift oder am Anfang des Alternativtexts? Sagt es in sozialen Medien auch der Text des Beitrags? Sagen wir bei Zeichnungen in einem Satz, dass ein KI-Programm sie gemacht hat? Stellt kein Bild eine Einschränkung zur Schau? Stimmen Hilfsmittel wie Langstock, Rollstuhl oder Hörgerät? Hat jemand mit eigener Erfahrung jedes KI-Bild von Menschen mit Einschränkungen geprüft, oder haben wir es mit echten Fotos verglichen?

### 11. Mit Wahrheit überzeugen

Tricks wie künstliche Knappheit oder vorab gesetzte Häkchen wirken kaum und kosten Vertrauen. Manche sind rechtlich unzulässig. Wir überzeugen mit echten Zahlen und echter Wirkung.

Prüfe: Gibt es keine vorab angekreuzte Einwilligung, keinen Countdown, der zur Eile drängt, und keine beschämende Ablehnen-Formulierung? Hat jede Zahl eine Quelle und ein Datum?

### 12. Transparenz ist Inhalt

Wer spendet oder Mitglied wird, will wissen, wer hinter dem Verein steht und wohin das Geld geht. Die Initiative Transparente Zivilgesellschaft nennt zehn Angaben, die gemeinnützige Organisationen veröffentlichen sollten. Diese Angaben gehören gut sichtbar in unseren Auftritt.

Prüfe: Erreichst du Satzung, Verantwortliche und Mittelverwendung mit höchstens zwei Klicks von der Seite zur Mitgliedschaft?

## Woran man unsere Gestaltung erkennt

Wiedererkennung entsteht durch wenige eigene Elemente, die über Jahre gleich eingesetzt werden. Eine Sammlung beliebiger Effekte erzeugt sie nicht. Unsere Elemente stammen aus dem Logo. Wie du sie genau einsetzt, steht auf der Seite [Motive aus dem Logo](/marke/motive). Zu hören ist unser [Klangzeichen](/marke/klang): fünf Töne im Rhythmus unseres Namens.

<dl class="entry-list">
  <div>
    <dt>Der segmentierte Ring</dt>
    <dd>Der Doppelring des Logos, als Ausschnitt am Rand einer Fläche. Auf der Website scheint er durch das Banner zur Mitgliedschaft. Auf Folien umgibt er normalerweise den Titel des Vortrags. Wir setzen ihn klar und flächig ein, ohne Leuchten.</dd>
  </div>
  <div>
    <dt>Der Fuß der Sprechblase</dt>
    <dd>Der blaue Fuß macht aus dem Ring eine Sprechblase: Wir geben digitaler Inklusion eine Stimme. Er rahmt Zitate und Stimmen von Mitgliedern. In einem <a href="/komponenten/callout">Callout</a> führt er zu dem, was neu ist. Der Fuß ist nie bloße Dekoration.</dd>
  </div>
  <div>
    <dt>Die drei Punkte</dt>
    <dd>Die gelbe Armbinde mit drei Punkten ist in Deutschland ein Verkehrsschutzzeichen, bekannt vor allem als Zeichen blinder und sehbehinderter Menschen. Wir zeigen die Punkte so gedreht wie im Logo, sparsam und immer mit Respekt vor den Menschen, die dieses Zeichen tragen.</dd>
  </div>
  <div>
    <dt>Punkte und runde Streifen</dt>
    <dd>Sie erinnern an eine Liste oder an Brailleschrift. Die gelbe Markierung hinter einem Schlüsselwort ist unsere Art, etwas hervorzuheben. Ihr Rand ist leicht weich wie bei einem echten Textmarker. Auch unsere Buttons sind wie diese Streifen an einem Ende abgerundet, und zwar dort, wohin sie führen: meist rechts in Leserichtung, beim Zurückgehen links. Eine Form, die auf einer Seite rund ist, scheint dorthin zu zeigen. Rund ist im Design-System nur, was auch im Logo rund ist: Buttons wie die Streifen, Radio Buttons wie die Punkte. Text Fields und Checkboxen haben gerade Ecken. Toggle Buttons und Segmented Buttons zeigen in keine Richtung. Darum sind sie an beiden Enden abgerundet. Das gilt auch für die Bahn eines Switches, und sein Knopf ist rund wie ein Radio Button.</dd>
  </div>
  <div>
    <dt>Von Blau zu Gelb</dt>
    <dd>Der Farbverlauf des Logos steht für Veränderung. Wir zeigen ihn in klaren Stufen, zum Beispiel für die Etappen eines Projekts – nie als weichen Verlauf.</dd>
  </div>
  <div>
    <dt>Schrift mit eindeutigen Zeichen</dt>
    <dd>Facit auf Papier, Inter am Bildschirm. Bei Inter hat das kleine „l“ einen Bogen und das große „I“ Querstriche, damit niemand sie verwechselt.</dd>
  </div>
</dl>

So sieht die Markierung aus:

<figure class="example"><div class="example-stage">
<p class="lead">Teilhabe darf nicht an einem <span class="key-phrase">Bildschirm scheitern</span>.</p>
</div><figcaption class="example-caption">Die Markierung hebt ein Schlüsselwort hervor. Markiere höchstens eine Wortgruppe pro Absatz, wenige pro Seite.</figcaption></figure>

```html
<p class="lead">
  Teilhabe darf nicht an einem
  <span class="key-phrase">Bildschirm scheitern</span>.
</p>
```

Hier betont die Markierung eine Kernaussage der Marke, deshalb steht sie auf einem `<span class="key-phrase">`. Für wichtige Stellen im Inhalt nimmst du `<mark>`. Mehr dazu bei den [Bausteinen](/digital/bausteine#markierung).

## Wie wir Entwürfe prüfen

Ein Entwurf ist erst fertig, wenn er geprüft ist. Jede Gestaltung durchläuft dieselben Schritte, bis keine schwerwiegende Beanstandung mehr offen ist.

<ol class="steps" role="list">
  <li>
    <p class="step-title">Darstellen</p>
    <p class="step-text">Sieh dir das Ergebnis an, statt es dir vorzustellen: hell und dunkel, gedruckt, auf breitem Bildschirm und bei 320 CSS-Pixeln Breite.</p>
  </li>
  <li>
    <p class="step-title">Prüfen</p>
    <p class="step-text">Automatische Tests prüfen Kontrast, Tastaturbedienung und Barrieren. Wo es geht, testen Menschen mit Einschränkungen mit – sie finden, was kein Test findet.</p>
  </li>
  <li>
    <p class="step-title">Auf KI-typische Merkmale prüfen</p>
    <p class="step-text">Wir prüfen jeden Entwurf mit einer Liste: 30 Merkmale, die beliebige, oft von KI erzeugte Gestaltung verraten, und 24 Merkmale guter Handarbeit. Beispiele stehen unten. Zeigt ein Entwurf vier oder mehr beliebige Merkmale oder weniger als acht handwerkliche, wird er überarbeitet.</p>
  </li>
  <li>
    <p class="step-title">Beheben</p>
    <p class="step-text">Behebe jede Beanstandung und prüfe danach erneut. Braucht eine Beanstandung eine Entscheidung, fragst du den Verein.</p>
  </li>
  <li>
    <p class="step-title">Lernen</p>
    <p class="step-text">Was wieder vorkommen kann, wird zur Regel. So wird das Design-System mit jeder Runde genauer.</p>
  </li>
</ol>

Ein einzelnes Merkmal ist noch kein Urteil. Erst eine Häufung zeigt, dass ein Entwurf dem Durchschnitt folgt. Am Ende jeder Prüfung stehen drei Fragen: Merkt man, woher dieser Entwurf kommt? Hat er eine eigene Stimme? Würde ihn jemand vermissen, wenn es ihn nicht gäbe?

Zu den beliebigen Merkmalen gehören zum Beispiel Farbverläufe auf Buttons, Leuchteffekte, eine Reihe gleicher Cards mit Symbol, zentrierte Startbereiche und Zahlen ohne Quelle. Zu den handwerklichen Merkmalen gehören ein sichtbares Raster, starke Größenunterschiede in der Schrift, echte Fotos oder eigene Zeichnungen und Zahlen mit Quelle.

## Quellen

- Hekkert, Snelders und van Wieringen (2003): [„Most advanced, yet acceptable“: Typicality and novelty as joint predictors of aesthetic preference in industrial design](https://doi.org/10.1348/000712603762842147){lang=en}. <span lang="en">British Journal of Psychology</span> 94(1), 111–124.
- Lindgaard und andere (2006): [Attention web designers: You have 50 milliseconds to make a good first impression!](https://doi.org/10.1080/01449290500330448){lang=en} <span lang="en">Behaviour & Information Technology</span> 25(2), 115–126.
- Hunt (1995): [The subtlety of distinctiveness: What von Restorff really did](https://doi.org/10.3758/BF03214414){lang=en}. <span lang="en">Psychonomic Bulletin & Review</span> 2(1), 105–112.
- Wagemans und andere (2012): [A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure–ground organization](https://doi.org/10.1037/a0029333){lang=en}. <span lang="en">Psychological Bulletin</span> 138(6), 1172–1217.
- Nielsen (2009): [First 2 Words: A Signal for the Scanning Eye](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Pernice (2019): [Text Scanning Patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Fitts (1954): [The information capacity of the human motor system in controlling the amplitude of movement](https://doi.org/10.1037/h0055392){lang=en}. <span lang="en">Journal of Experimental Psychology</span> 47(6), 381–391.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.5.5 [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html){lang=en}.
- Budiu (2014): [Memory Recognition and Recall in User Interfaces](https://www.nngroup.com/articles/recognition-and-recall/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- W3C (2021): [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/){lang=en}.
- Grotlüschen und andere (2019): [LEO 2018 – Leben mit geringer Literalität, Pressebroschüre <span class="file-link-details">(PDF, 2,6&#8239;MB)</span>](https://leo.blogs.uni-hamburg.de/wp-content/uploads/2022/09/LEO2018-Presseheft.pdf){.file-link}. Universität Hamburg.
- GOV.UK Design System (2026): [Recover from validation errors](https://design-system.service.gov.uk/patterns/validation/){lang=en}.
- Agrawal und andere (2009): [Disorders of Balance and Vestibular Function in US Adults: Data From the National Health and Nutrition Examination Survey, 2001–2004](https://doi.org/10.1001/archinternmed.2009.66){lang=en}. <span lang="en">Archives of Internal Medicine</span> 169(10), 938–944.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 2.3.1 [Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html){lang=en}.
- Leidmedien (Sozialhelden): [Begriffe A–Z](https://leidmedien.de/begriffe/).
- Europäische Union (2024): [Verordnung (EU) 2024/1689 (KI-Verordnung)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/deu), Artikel 50 Absatz 4 und 5.
- Europäische Kommission (2026): [Leitlinien zu den Transparenz&shy;pflichten nach Artikel 50 der KI-Verordnung](https://publications.europa.eu/resource/celex/52026XC06005), C/2026/6005.
- Mack und andere (2024): [„They only care to show us the wheelchair“: disability representation in text-to-image AI models](https://doi.org/10.1145/3613904.3642166){lang=en}. <span lang="en">Proceedings of the CHI Conference on Human Factors in Computing Systems</span>, 1–23.
- Toolbox Barrierefreie Digitalisierung: [Bilder generieren mit KI](https://toolbox-barrierefrei.de/tools/bilder-generieren-mit-ki).
- Charlton (1998): [Nothing About Us Without Us](https://www.ucpress.edu/books/nothing-about-us-without-us/paper){lang=en}.
- Mathur und andere (2019): [Dark Patterns at Scale: Findings from a Crawl of 11K Shopping Websites](https://doi.org/10.1145/3359183){lang=en}. <span lang="en">Proceedings of the ACM on Human-Computer Interaction</span> 3 (CSCW), 1–32.
- Gerichtshof der Europäischen Union (2019): [Planet49, C-673/17](https://curia.europa.eu/juris/liste.jsf?num=C-673/17).
- Fogg (2002): [Stanford Guidelines for Web Credibility](https://credibility.stanford.edu/guidelines/index.html){lang=en}.
- Transparency International Deutschland: [Initiative Transparente Zivilgesellschaft](https://www.transparency.de/mitmachen/initiative-transparente-zivilgesellschaft).
- Krebs (2026): [Scoring Show HN submissions for AI design patterns](https://www.adriankrebs.ch/blog/design-slop/){lang=en}.
- Canatselis (2026): [Spot the Slop](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c){lang=en}.
- Rajasekaran, Wei und Bricken (2025): [Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills){lang=en}.
- Bellaiche und andere (2023): [Humans versus AI: whether and why we prefer human-created compared to AI-created artwork](https://doi.org/10.1186/s41235-023-00499-6){lang=en}. <span lang="en">Cognitive Research: Principles and Implications</span> 8, 42.
