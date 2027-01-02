---
title: Beiträge
description: Die Liste der Beiträge mit kleinen Bildern, mit einem großen Bild am Anfang oder als Cards – und die Seite eines Beitrags.
outline: [2, 3]
---

# Beiträge

<p class="lead">Ein Beitrag erklärt etwas oder erzählt, was den Verein beschäftigt. Die Liste hilft beim Aussuchen, die Seite des Beitrags beim Lesen.</p>

Die Regeln auf dieser Seite können sich noch ändern. Die Beiträge in den Bildern und Mustern sind erfunden.

## Die Liste {#die-liste}

Oben steht der neueste Beitrag. Im Browser kannst du die Liste ganz ansehen: [Muster einer Beitragsliste](/muster/beitraege).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/posts_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/posts_light.webp" alt="Überschrift „Beiträge“, darunter Einträge mit Bild, Titel, Satz und Datum" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/posts-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/posts-phone_light.webp" alt="Dieselbe Liste, die Einträge haben Bild, Titel und Datum, aber keinen Satz" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Die Liste in einem breiten Fenster und auf einem Smartphone. Jeder Titel führt zur Seite des Beitrags.</figcaption></figure>

Die Einträge sind eine [Collection mit Bildern](/komponenten/collection#mit-bildern). Darauf kommt es an:

- Der Titel verrät, was im Beitrag steht. „Overlay-Tools sind keine Lösung“ nennt schon das Ergebnis, „Neues über Overlay-Tools“ sagt nichts. (Overlay-Tools sind Programme, die eine Website nachträglich zugänglich machen sollen.)
- Ein Satz darunter nennt das Wichtigste. Wörtlich derselbe Satz steht am Anfang des Beitrags, denn auf dem Smartphone fehlt er in der Liste.
- Im Datum schreibst du den Monat aus, etwa „3.&nbsp;Oktober 2026“. In einem Test stand auf einer Website 10-03-2000, und gemeint war der 3.&nbsp;Oktober. Jemand aus Europa las den 10.&nbsp;März und hielt die Seite für veraltet (Nielsen 2001).
- Jedes Bild zeigt etwas vom Thema. Hat ein Beitrag keines, lässt du die Bilder in der ganzen Liste weg.
- Nach etwa zehn Beiträgen folgt eine [Pagination](/komponenten/pagination).

Die Liste nutzt die ganze Breite der Seite. Sollen Beiträge neben einer Überschrift stehen, etwa auf einer Startseite, nimmst du eine Collection [nur mit Wörtern](/komponenten/collection#nur-mit-woertern).

### Den neuesten Beitrag groß zeigen {#neuester-beitrag}

Der erste Beitrag kann ein großes Bild bekommen, die anderen behalten ihre kleinen. Das passt, wenn selten etwas dazukommt und der neueste Beitrag eine Weile vorn bleibt. So sieht es aus: [Muster einer Liste mit großem Bild](/muster/beitraege-mit-grossem-bild).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/posts-first-large_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/posts-first-large_light.webp" alt="Der neueste Beitrag mit großem Titel und großem Bild" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/posts-first-large-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/posts-first-large-phone_light.webp" alt="Großes Bild, darunter Titel, Satz und Datum des neuesten Beitrags" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Dieselbe Liste, nur der neueste Beitrag ist groß. Darunter folgen die anderen mit kleinen Bildern.</figcaption></figure>

Dagegen spricht: Den zweiten Beitrag sieht man erst, wenn man scrollt.

### Als Cards {#als-cards}

Wenige Beiträge, deren Bilder viel erzählen, können auch als [Cards mit Bild](/komponenten/card#mit-bild) stehen: [Muster einer Liste aus Cards](/muster/beitraege-als-cards).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/posts-as-cards_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/posts-as-cards_light.webp" alt="Drei Cards nebeneinander, jede mit Bild, Titel, Satz und Datum" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/posts-as-cards-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/posts-as-cards-phone_light.webp" alt="Eine Card über die ganze Breite mit Bild, Titel und Satz" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Dieselben Beiträge als Cards. Die Bilder sind größer als in der Liste.</figcaption></figure>

Dagegen spricht: Die Titel stehen nicht untereinander, deshalb überfliegt man sie langsamer (Laubheimer 2016). Und Cards zeigen nicht, was jemand schon gelesen hat.

## Die Seite eines Beitrags {#die-seite}

Oben stehen Titel und Zusammenfassung, darunter der Text und daneben die Angaben dazu. Auch diese Seite kannst du ansehen: [Muster eines Beitrags](/muster/beitraege/overlay-tools).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/post_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/post_light.webp" alt="Titel, Zusammenfassung und Bild eines Beitrags, daneben Thema, Datum und Name" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/post-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/post-phone_light.webp" alt="Titel, Zusammenfassung, Thema, Datum und Name, darunter beginnt das Bild" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Der Anfang eines Beitrags. Auf dem Smartphone stehen die Angaben über dem Bild, jede hinter ihrem Namen.</figcaption></figure>

### Aufbau

<div class="picture-with-list">

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/post-whole_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/post-whole_light.webp" alt="Ganze Seite eines Beitrags mit den Nummern 1 bis 4" width="640" height="1692" loading="lazy"></picture><span class="picture-number" style="--at: 12.3%" aria-hidden="true">1</span><span class="picture-number picture-number-end" style="--at: 21.1%" aria-hidden="true">2</span><span class="picture-number" style="--at: 37.8%" aria-hidden="true">3</span><span class="picture-number" style="--at: 72.4%" aria-hidden="true">4</span></div></div><figcaption class="example-caption">Die Teile eines Beitrags von oben nach unten. Was die Nummern bedeuten, steht in der Liste.</figcaption></figure>

1. Titel und Zusammen&shy;fassung nennen das Ergebnis. Auch wer hier aufhört, weiß das Wichtigste.
2. Die Angaben nennen Thema, Datum und wer den Beitrag geschrieben hat.
3. Darunter stehen Bild und Text. Eine Zeile hat höchstens etwa 70&nbsp;Zeichen, auch wenn daneben noch Platz wäre. Bei längeren Zeilen findet das Auge den Anfang der nächsten schlechter.
4. „Mehr dazu“ enthält höchstens drei weitere Beiträge, den Weg zum Newsletter und eine Adresse für Hinweise.

</div>

Ab etwa fünf Abschnitten bekommt der Beitrag eine Liste „Auf dieser Seite“ (siehe [Textseite](/layouts/website#textseite)).

### Inhalte

- Trenne Tatsachen und Meinung. Elf Menschen, die Nachrichten von GOV.UK lesen, wollten in Gesprächen vor allem Tatsachen. Steht Meinung dazwischen, müssen sie die Tatsachen erst heraussuchen (Francis 2014).
- Nenne am Ende deine Quellen. Auch danach fragten diese Menschen.
- Hat sich etwas Wichtiges geändert, steht das hinter dem ersten Datum: „12.&nbsp;Dezember 2026, aktualisiert am 3.&nbsp;Januar 2027“. Für einen Tippfehler ist das nicht nötig.
- Von wem ein Beitrag stammt, sagt der Name allein. Ein Porträt brauchst du nicht: In einem Versuch mit 634&nbsp;Personen änderte ein kurzer Lebenslauf mit Foto nichts daran, wie sie den Text beurteilten (Murray und Stroud 2020).
- Die Beiträge unter „Mehr dazu“ suchst du selbst aus. GOV.UK lässt Links meist von einem Programm wählen. Wo Menschen sie ausgesucht hatten, blieben sie stehen, denn dem Programm fehlt der Zusammenhang (Sivaskantharajah und Gregory 2019).

### Was du weglässt {#was-du-weglaesst}

- Buttons zum Teilen braucht ein Beitrag nicht. Auf GOV.UK kamen auf 1.000&nbsp;Seiten&shy;aufrufe nur zwei Klicks auf solche Buttons (Francis und Chohan 2014). Browser und Smartphones können eine Seite selbst teilen.
- Kommentare müsste jemand jeden Tag lesen und beantworten. Stattdessen steht am Ende eine E-Mail-Adresse.
- Für eine Lesezeit wie „5&nbsp;Minuten“ haben wir keine Untersuchung gefunden, nach der sie beim Lesen hilft.
- Werbung für den Newsletter unterbricht das Lesen, wenn sie mitten im Text steht oder sich in einem Fenster von selbst öffnet. Ein Satz am Ende genügt.

## Schmale Fenster und Papier {#schmale-fenster}

In Fenstern unter 48&#8239;rem Breite und auf Papier stehen die Angaben über dem Bild, jede hinter ihrem Namen: „Thema: Technik“. So versteht man jede Angabe auch, wenn man die Seite stark vergrößert. Wo sie Platz haben, stehen mehrere Angaben in einer Zeile. Den Doppelpunkt setzt das CSS.

Auf Papier bleiben die Bilder, Flächen entfallen.

## HTML

Alles auf dieser Seite steht im Element `main`. Wie Header, Breadcrumbs und Footer darum herum stehen, findest du unter [HTML einer Seite](/layouts/website#html-einer-seite).

### Die Liste mit ihrer Überschrift {#html-liste}

So verteilen sich die Teile auf der Seite. Das [HTML der Einträge](/komponenten/collection#schnittstelle-css-klassen) steht bei der Collection, das [HTML der Nummern](/komponenten/pagination#schnittstelle-css-klassen) bei der Pagination.

```html
<div class="page-head">
  <h1>Beiträge</h1>
  <p class="lead">
    Was uns beschäftigt: Technik, Recht und Erfahrungen aus dem
    Alltag.
  </p>
</div>

<div class="section page-content page-list">
  <ul class="collection collection-with-pictures" role="list">
    <!-- Hier steht ein Eintrag für jeden Beitrag. -->
  </ul>
  <nav class="pagination" aria-label="Seiten mit Beiträgen">
    <!-- Hier stehen die Nummern der Seiten. -->
  </nav>
</div>
```

### Ein Beitrag {#html-beitrag}

Die Angaben stehen im HTML vor dem Text. So hört man mit einem Screenreader zuerst, wie alt der Beitrag ist und wer ihn geschrieben hat. Erst das CSS setzt die Angaben neben den Text.

<!-- sample: post -->

```html
<article>
  <div class="page-head">
    <h1>Overlay-Tools sind keine Lösung</h1>
    <p class="lead">
      Sie wirken auf den ersten Blick hilfreich – doch sie
      schaffen keine echte Barrierefreiheit und können
      bestehende Probleme sogar verschärfen.
    </p>
  </div>
  <div class="post-content">
    <dl class="description-list post-facts">
      <div>
        <dt>Thema</dt>
        <dd>Technik</dd>
      </div>
      <div>
        <dt>Veröffentlicht</dt>
        <dd>
          <time datetime="2026-12-12">12.&nbsp;Dezember 2026</time>
        </dd>
      </div>
      <div>
        <dt>Geschrieben von</dt>
        <dd>Vorname Nachname</dd>
      </div>
    </dl>
    <div class="post-text">
      <img
        src="/pictures/drawings/website-check.svg"
        alt="Website auf einem Tablet, daneben eine Liste mit Haken und Kreuzen"
        width="1600"
        height="900">
      <div class="prose">
        <p>
          Overlay-Tools sind kleine Zusatzmodule. Sie bieten
          per Mausklick Funktionen wie größere Schrift,
          Kontraste oder Vorlesen an. Die Skripte verändern
          aber nur die Oberfläche, nicht den Quellcode der
          Website.
        </p>
        <h2>Der Browser kann vieles längst</h2>
        <p>
          Viele Funktionen, die Overlay-Tools versprechen,
          sind längst Teil moderner Betriebssysteme und
          Browser. Menschen mit Einschränkungen nutzen diese
          Hilfsmittel gezielt und so, wie sie es brauchen.
        </p>
        <h3>Text vergrößern</h3>
        <p>
          Alle gängigen Browser vergrößern bei Bedarf die ganze
          Seite – unabhängig davon, wie die Website gestaltet
          ist.
        </p>
        <h3>Mit dem Screenreader lesen</h3>
        <p>
          Programme wie NVDA, VoiceOver oder JAWS sind darauf
          angewiesen, dass Websites richtig aufgebaut sind.
          Overlay-Tools beheben solche Mängel nicht.
        </p>
        <h2>Was wirklich hilft</h2>
        <p>
          Lass deine Website prüfen, von Menschen und mit
          Programmen. Behebe zuerst, was andere ganz aussperrt.
        </p>
        <h2>Quellen</h2>
        <ul>
          <li>
            <a
              class="link-external"
              href="https://overlayfactsheet.com/de/">Overlay
              Fact Sheet<span
                class="visually-hidden"> (externer Link)</span></a>:
            Fachleute erklären, was Overlay-Tools nicht können.
          </li>
          <li>
            <a
              class="link-external"
              href="https://www.edf-feph.org/publications/joint-statement-on-accessibility-overlays/">Stellungnahme
              des Europäischen
              Behinderten<span class="word-joint"></span>forums
              (englisch)<span
                class="visually-hidden"> (externer Link)</span></a>,
            2023
          </li>
        </ul>
      </div>
    </div>
  </div>
</article>
```

Kommt später ein zweites Datum dazu, steht es im selben `<dd>`:

```html
<dd>
  <time datetime="2026-12-12">12.&nbsp;Dezember 2026</time>,
  aktualisiert am
  <time datetime="2027-01-03">3.&nbsp;Januar 2027</time>
</dd>
```

### Das Ende der Seite {#html-ende}

„Mehr dazu“ steht nicht mehr im `article`, denn es gehört nicht zum Beitrag selbst.

<!-- sample: post-end -->

```html
<section class="band band-calm">
  <div class="section page-content split">
    <h2>Mehr dazu</h2>
    <div class="stack">
      <ul class="collection" role="list">
        <li class="collection-item">
          <h3 class="collection-title">
            <a href="/beitraege/wer-hilft">Wer hilft beim Abbau
              von Barrieren?</a>
          </h3>
          <p>
            Wir haben nachgefragt und zeigen, welche
            Dienstleister wirklich helfen.
          </p>
        </li>
        <li class="collection-item">
          <h3 class="collection-title">
            <a href="/beitraege/so-liest-ein-smartphone-vor">So
              liest ein Smartphone vor</a>
          </h3>
          <p>
            Was du hörst, wenn du mit einem Finger über eine
            Website streichst.
          </p>
        </li>
      </ul>
      <p>
        Neue Beiträge schicken wir dir mit dem
        <a href="/newsletter">Newsletter</a>. Stimmt in diesem
        Beitrag etwas nicht? Schreib uns an
        <a
          href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>.
      </p>
    </div>
  </div>
</section>
```

## Klassen

Diese Klassen gibt es nur für Beiträge. Sie liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse | Wirkung |
| --- | --- |
| `.post-content` | Alles unter dem Titel: Text und Angaben |
| `.post-facts` | Zusätzlich zu `.description-list`: Die Angaben stehen neben dem Text, in schmalen Fenstern darüber, jede hinter ihrem Namen. |
| `.post-text` | Bild und Text. Das Bild ist etwas breiter als der Text. |

Unter „Rahmen einer Website“ stehen die [Klassen für alle Seiten](/layouts/website#klassen), etwa `.page-head` und `.page-list`.

## Quellen

- Francis (2014): [‘Give it to me straight’: what people need from news on GOV.UK](https://insidegovuk.blog.gov.uk/2014/10/10/give-it-to-me-straight-what-people-need-from-news-on-gov-uk/){lang=en}. <span lang="en">Inside GOV.UK</span>.
- Francis, Chohan (2014): [GOV.UK social sharing buttons: the first 10 weeks](https://insidegovuk.blog.gov.uk/2014/02/20/gov-uk-social-sharing-buttons-the-first-10-weeks/){lang=en}. <span lang="en">Inside GOV.UK</span> – 14.078&nbsp;Klicks bei 6,8&nbsp;Millionen Seitenaufrufen.
- Laubheimer (2016): [Cards: UI-Component Definition](https://www.nngroup.com/articles/cards-component/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Murray, Stroud (2020): [Reporter Bios Alone Aren’t Enough to Boost Trust](https://mediaengagement.org/research/reporter-bios-and-trust/){lang=en}. <span lang="en">Center for Media Engagement</span> – ein Versuch der Universität von Texas in Austin.
- Nielsen (2001): [Corporate Websites Get a ‘D’ in PR](https://www.nngroup.com/articles/corporate-websites-get-a-d-in-pr/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Sivaskantharajah, Gregory (2019): [A or B? How we test algorithms on GOV.UK](https://dataingovernment.blog.gov.uk/2019/06/19/a-or-b-how-we-test-algorithms-on-gov-uk/){lang=en}. <span lang="en">Data in government</span>.

Die Zeichnungen auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) gemacht.
