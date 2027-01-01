---
title: Termine
description: Die Liste der Termine mit dem Tag als großer Zahl und die Seite eines Termins – mit allem, wonach Menschen entscheiden.
outline: [2, 3]
---

# Termine

<p class="lead">Wer eine Veranstaltung sucht, will zuerst wissen, wann sie ist, wo sie ist und ob die eigene Teilnahme gelingt. Genau das steht oben.</p>

Die Regeln auf dieser Seite können sich noch ändern. Alle Termine in den Bildern und Mustern sind erfunden.

## Die Liste {#die-liste}

Oben steht der nächste Termin. Im Browser kannst du die Liste ganz ansehen: [Muster einer Terminliste](/muster/termine).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/events_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/events_light.webp" alt="Überschrift „April 2027“, daneben Termine mit dem Tag als großer Zahl" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/events-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/events-phone_light.webp" alt="Dieselbe Liste, Tag, Monat und Wochentag stehen in einer Zeile über dem Titel" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Die Liste in einem breiten Fenster und auf einem Smartphone. Jeder Titel führt zur Seite des Termins.</figcaption></figure>

Die Einträge sind eine [Collection nach Datum](/komponenten/collection#nach-datum). Darauf kommt es an:

- Die Termine stehen in einer Liste, nicht in einem Monatskalender. In einem Versuch lösten 51&nbsp;Personen vier von sechs Aufgaben mit der Liste schneller (Hund, Dowell und Müller 2014). Auf einem Smartphone blieben im Monatskalender für jeden Tag nur etwa 50&#8239;px. Dort hat kein Titel Platz.
- Jeder Monat bekommt eine Überschrift, immer mit dem Jahr.
- Unter jedem Titel stehen Uhrzeit, Ort und was die Teilnahme leichter macht, etwa „Gebärden&shy;sprache“. Neben jedem Symbol steht ein Wort.
- Hat sich etwas geändert, steht es als [Badge](/komponenten/badge) hinter dem Titel: „Abgesagt“ oder „Ausgebucht“.
- Vergangene Termine haben eine eigene Seite. Der Link dorthin steht am Ende der Liste.

### Wenn nichts geplant ist {#nichts-geplant}

Bei einer leeren Seite weiß niemand, ob nichts geplant ist oder ob etwas nicht funktioniert. Sag deshalb, dass gerade kein Termin feststeht und wie man vom nächsten erfährt: [Muster einer leeren Terminliste](/muster/keine-termine).

## Die Seite eines Termins {#die-seite}

Gleich unter der Einleitung steht alles, wonach Menschen entscheiden. Auch diese Seite kannst du ansehen: [Muster eines Termins](/muster/termine/websites-mit-der-tastatur-bedienen).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/event_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/event_light.webp" alt="Titel, Einleitung und auf blassem Blau Tag, Uhrzeit, Ort, Frist und Kosten" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/event-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/event-phone_light.webp" alt="Titel, Einleitung und darunter der Tag mit dem Button zur Anmeldung" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Der Anfang der Seite. Auf dem Smartphone folgen die übrigen Angaben unter dem Button.</figcaption></figure>

### Aufbau

<div class="picture-with-list">

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/event-whole_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/event-whole_light.webp" alt="Ganze Seite eines Termins mit den Nummern 1 bis 5" width="640" height="1299" loading="lazy"></picture><span class="picture-number" style="--at: 15.5%" aria-hidden="true">1</span><span class="picture-number" style="--at: 27.8%" aria-hidden="true">2</span><span class="picture-number" style="--at: 40.4%" aria-hidden="true">3</span><span class="picture-number" style="--at: 55%" aria-hidden="true">4</span><span class="picture-number" style="--at: 69.1%" aria-hidden="true">5</span></div></div><figcaption class="example-caption">Die Teile der Seite von oben nach unten. Was die Nummern bedeuten, steht in der Liste.</figcaption></figure>

1. Titel und Einleitung sagen, worum es geht und für wen der Termin gedacht ist.
2. Die Angaben nennen Tag, Uhrzeit, Ort, Frist, Kosten und Barrierefreiheit. Beim Tag steht der Button zur Anmeldung.
3. „Was dich erwartet“ beschreibt, wie der Termin abläuft und was man dafür braucht.
4. „Barrierefreiheit“ nennt, was es gibt und was nicht.
5. Unter „Fragen und Wünsche“ stehen E-Mail-Adresse und Telefonnummer und bis wann man Wünsche nennen soll.

</div>

### Angaben {#angaben}

- Nenne den Wochentag und schreib den Monat aus: „Freitag, 9.&nbsp;April 2027“. Wer sich im Datum irrt, merkt es am Wochentag.
- Eine Frist nennt den letzten Tag, nie „bis Mitternacht“. Das kann man auf zwei Arten lesen: als Anfang oder als Ende des Tages (GOV.UK 2026).
- Was der Termin kostet, steht immer da, auch wenn er nichts kostet.
- Findet der Termin vor Ort statt, stehen unter „Wo“ die Adresse und die nächste Haltestelle.

### Barrierefreiheit genau benennen {#barrierefreiheit}

„Barrierefrei“ allein verrät nicht, was es gibt. In einer britischen Umfrage antworteten mehr als 4.000&nbsp;Personen, 88&#8239;% davon mit einer Behinderung. 42&#8239;% meiden einen Ort ganz, wenn sie keine Angaben zur Barrierefreiheit finden (Euan’s Guide 2026).

Nenne deshalb jedes Angebot einzeln, am besten als [Begriffe mit Erklärung](/komponenten/description-list#begriffe). Diese Themen kommen aus den Checklisten der Bundesfachstelle Barrierefreiheit, der Stadt München und des W3C:

| Thema | Was du nennst |
| --- | --- |
| Weg und Eingang | Haltestelle, Parkplätze, Stufen und Aufzüge |
| Toilette | ob es eine barrierefreie gibt und wo sie ist |
| Hören | Untertitel, Gebärdensprache, Höranlage |
| Sehen | Unterlagen vorab, beschriebene Bilder |
| Verstehen | Einfache Sprache, Unterlagen in Leichter Sprache |
| Kraft und Reize | Pausen, ein ruhiger Raum |
| Begleitung | dass Assistenzpersonen und Assistenzhunde mitkommen können und einen Platz daneben haben |
| Online | mit welchem Programm der Termin läuft und welche anderen Wege es gibt, etwa am Telefon |

Sag auch, was es nicht gibt. Sonst merken es manche erst, wenn sie da sind.

Dolmetscher:innen muss man oft Monate vorher buchen (Bundesfachstelle Barrierefreiheit 2018). Nenne deshalb den Tag, bis zu dem du Wünsche kennen musst.

### Abgesagt, verlegt oder ausgebucht {#abgesagt}

Fällt ein Termin aus, bleibt seine Seite unter derselben Adresse. So führt auch ein alter Link aus einer E-Mail zu der Nachricht: [Muster eines abgesagten Termins](/muster/abgesagter-termin).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/event-cancelled_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/event-cancelled_light.webp" alt="Unter Titel und Einleitung steht eine Notice: „Der Termin ist abgesagt.“" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/event-cancelled-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/event-cancelled-phone_light.webp" alt="Dieselbe Seite, die Notice steht unter der Einleitung" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Die Seite eines abgesagten Termins. Die Notice sagt, was los ist und wie es weitergeht.</figcaption></figure>

- Unter der Einleitung steht eine [Notice](/komponenten/notice) der Art „Wichtig“. Sie sagt, was sich geändert hat und was jetzt zu tun ist.
- Hinter dem alten Tag steht ein [Badge](/komponenten/badge): „Abgesagt“. Manche vergrößern den Bildschirm so stark, dass sie nur diese Zeile sehen.
- Button und alle Fristen entfallen. Alles andere bleibt stehen, auch der alte Tag. Daran erkennt man den Termin wieder.
- Der Titel im Browser beginnt mit „Abgesagt:“.
- Auch die Seite der Anmeldung sagt, dass der Termin abgesagt ist. Zu ihr führen ebenfalls alte Links.
- Wer angemeldet ist, bekommt eine E-Mail. Im eigenen Kalender ändert sich der Termin nicht von selbst.

Steht ein neuer Tag fest, kommt er in die Angaben, und die Notice nennt den alten. Ist ein Termin ausgebucht, steht an der Stelle des Buttons, ob es eine Warteliste gibt.

## Die Anmeldung {#anmeldung}

Die Anmeldung hat eine eigene Seite. Oben steht noch einmal, um welchen Termin es geht: [Muster einer Anmeldung](/muster/termine/websites-mit-der-tastatur-bedienen/anmelden).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/event-registration_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/event-registration_light.webp" alt="Titel, darunter Name, Tag und Uhrzeit des Termins und zwei Felder" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/event-registration-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/event-registration-phone_light.webp" alt="Titel, Name, Tag und Uhrzeit des Termins, eine Telefonnummer und das erste Feld" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Das Formular in einem breiten Fenster und auf einem Smartphone.</figcaption></figure>

- Frag nur, was du für diesen Termin wissen musst.
- Frag, was jemand braucht, nicht, welche Einschränkung jemand hat: „Was brauchst du, damit du gut teilnehmen kannst?“
- Nenne zwei andere Wege, eine E-Mail-Adresse und eine Telefonnummer. Nicht alle kommen mit einem Formular zurecht, und nicht alle können telefonieren.

Wie Felder und Fehlermeldungen aussehen, zeigen [Text Field](/komponenten/text-field) und [Error Summary](/komponenten/error-summary). Brauchst du mehr als ein paar kurze Angaben, nimm ein [Formular in Schritten](/layouts/formular-in-schritten).

### Die Einwilligung {#einwilligung}

Was jemand braucht, kann etwas über die Gesundheit verraten. Solche Daten schützt die Datenschutz-Grundverordnung (DSGVO) besonders (Artikel&nbsp;9). Deshalb holst du für diese Antwort eine eigene Einwilligung ein:

- Sag vorher, wer die Antwort liest und wann sie gelöscht wird.
- Sag auch, dass man die Einwilligung jederzeit widerrufen kann. Das muss so leicht sein, wie sie zu geben (Artikel&nbsp;7).
- Hat jemand die Frage beantwortet und nicht eingewilligt, steht nach dem Absenden ein Fehler an der Checkbox. Er nennt beide Möglichkeiten: einwilligen oder die Antwort wieder löschen. Sonst erfährt niemand, dass der Wunsch nicht ankommt.

Den Wortlaut prüft, wer sich im Verein um Datenschutz kümmert.

### Nach dem Absenden {#nach-dem-absenden}

Nach dem Absenden folgt eine eigene Seite: [Muster nach der Anmeldung](/muster/termine/websites-mit-der-tastatur-bedienen/angemeldet).

- Sie nennt noch einmal den Termin mit Tag und Uhrzeit.
- Sie zeigt die E-Mail-Adresse, an die der Link geht. So fällt ein Tippfehler auf. Darunter steht, was hilft, wenn keine E-Mail kommt.
- Sie sagt, wie man sich wieder abmeldet.
- Biete dort eine Datei für den Kalender an. Menschen mit kognitiven Einschränkungen übertragen den Tag oder die Uhrzeit oft falsch (W3C 2021). In unserem Muster fehlt diese Datei, weil der Termin erfunden ist.

## Schmale Fenster und Papier {#schmale-fenster}

In Fenstern unter 48&#8239;rem Breite stehen Tag und Button über den übrigen Angaben. In der Liste steht der Monat über seinen Terminen.

Auf Papier entfällt der Button. Das Formular bleibt, und man kann es mit der Hand ausfüllen.

## HTML

Alles auf dieser Seite steht im Element `main`. Wie Header, Breadcrumbs und Footer darum herum stehen, findest du unter [HTML einer Seite](/layouts/website#html-einer-seite).

### Die Liste mit ihren Überschriften {#html-liste}

Jeder Monat ist ein Abschnitt mit einer eigenen Liste. Das [HTML der Einträge](/komponenten/collection#schnittstelle-css-klassen) steht bei der Collection.

```html
<div class="page-head">
  <h1>Termine</h1>
  <p class="lead">
    Kurse, Gespräche und Treffen. Bei jedem Termin steht, wie du
    teilnehmen kannst und was dir den Zugang leichter macht.
  </p>
</div>

<div class="section page-content page-parts">
  <section class="split">
    <h2>April 2027</h2>
    <ul class="collection collection-by-date" role="list">
      <!-- Hier steht ein Eintrag für jeden Termin. -->
    </ul>
  </section>
  <!-- Hier folgt ein Abschnitt für jeden weiteren Monat. -->
</div>
```

### Keine Termine {#html-keine-termine}

Titel und Einleitung bleiben, an die Stelle der Liste tritt dieser Abschnitt:

<!-- sample: no-events -->

```html
<div class="section page-content split">
  <h2>Gerade ist nichts geplant</h2>
  <div class="prose">
    <p>
      Sobald ein Termin feststeht, findest du ihn hier. Damit du
      ihn nicht verpasst, kannst du unseren Newsletter bestellen.
    </p>
    <p>
      <a class="call-to-action" href="/newsletter">Newsletter
        bestellen</a>
    </p>
    <p>
      Was es schon gab, steht im
      <a href="/termine/archiv">Archiv der Termine</a>.
    </p>
  </div>
</div>
```

### Ein Termin {#html-termin}

Die große Zahl ist vor Screenreadern verborgen, denn gleich danach steht das ganze Datum.

<!-- sample: event -->

```html
<div class="page-head">
  <h1>Websites mit der Tastatur bedienen</h1>
  <p class="lead">
    Ein Abend zum Ausprobieren: Wir gehen gemeinsam durch
    bekannte Websites, ohne Maus und ohne Vorkenntnisse.
  </p>
</div>

<div class="band band-calm">
  <div class="event-facts">
    <div class="event-date">
      <p class="calendar-number" aria-hidden="true">9.</p>
      <p>
        <time datetime="2027-04-09T17:00+02:00"><strong>Freitag,
          9.&nbsp;April 2027</strong></time><br>
        17 bis 19&nbsp;Uhr
      </p>
      <p>
        <a
          class="call-to-action"
          href="/termine/websites-mit-der-tastatur-bedienen/anmelden">Zum
          Termin anmelden</a>
      </p>
    </div>
    <dl class="description-list description-list-in-columns">
      <div>
        <dt>Wo</dt>
        <dd>
          <strong>Online</strong><br>
          Den Link bekommst du nach der Anmeldung.
        </dd>
      </div>
      <div>
        <dt>Anmelden bis</dt>
        <dd>
          <strong>Mittwoch, 7.&nbsp;April</strong><br>
          Noch 12 Plätze sind frei.
        </dd>
      </div>
      <div>
        <dt>Kosten</dt>
        <dd><strong>Keine</strong></dd>
      </div>
      <div>
        <dt>Barrierefreiheit</dt>
        <dd>
          <strong>Untertitel, Gebärdensprache</strong>
        </dd>
      </div>
    </dl>
  </div>
</div>

<div class="section page-content page-parts">
  <section class="split">
    <h2>Was dich erwartet</h2>
    <div class="prose">
      <p>
        Viele Menschen bedienen Websites nur mit der Tastatur,
        zum Beispiel weil sie blind sind oder weil ihre Hände
        zittern. An diesem Abend probierst du selbst aus, wo
        das gelingt und wo es scheitert.
      </p>
      <p>
        Du brauchst einen Computer mit Tastatur. Ein Smartphone
        reicht für diesen Termin nicht. Wir treffen uns in
        Microsoft Teams. Im Browser musst du dafür nichts
        installieren.
      </p>
    </div>
  </section>
  <section class="split">
    <h2>Barriere<span class="word-joint"></span>freiheit</h2>
    <dl class="description-list description-list-of-terms">
      <div>
        <dt>Untertitel</dt>
        <dd>
          Eine Person schreibt mit. Der Text läuft unter dem
          Bild mit.
        </dd>
      </div>
      <div>
        <dt>Gebärdensprache</dt>
        <dd>
          Zwei Personen dolmetschen in Deutsche Gebärdensprache.
        </dd>
      </div>
      <div>
        <dt>Unterlagen</dt>
        <dd>
          Du bekommst alle Folien vorher als Datei, die ein
          Screenreader vorlesen kann.
        </dd>
      </div>
      <div>
        <dt>Was es nicht gibt</dt>
        <dd>
          Eine Fassung in Leichter Sprache können wir für diesen
          Termin nicht anbieten.
        </dd>
      </div>
    </dl>
  </section>
  <section class="split">
    <h2>Fragen und Wünsche</h2>
    <div class="prose">
      <p>
        Brauchst du etwas, das hier nicht steht? Ruf uns an oder
        schreib uns, am besten bis zum 19.&nbsp;März.
      </p>
      <dl class="description-list">
        <div>
          <dt>E-Mail</dt>
          <dd class="record-link">
            <a
              href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>
          </dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd class="record-link">
            <a href="tel:+4991147794240">+49 911 4779424-0</a>
            freitags von 12 bis 16&nbsp;Uhr
          </dd>
        </div>
      </dl>
    </div>
  </section>
</div>
```

### Ein abgesagter Termin {#html-abgesagt}

Die Notice steht im Kopf der Seite. Alles darunter bleibt, bis auf Button und Fristen.

<!-- sample: event-cancelled -->

```html
<div class="page-head">
  <h1>Websites mit der Tastatur bedienen</h1>
  <p class="lead">
    Ein Abend zum Ausprobieren: Wir gehen gemeinsam durch
    bekannte Websites, ohne Maus und ohne Vorkenntnisse.
  </p>
  <div class="notice notice-important">
    <h2 class="notice-title">
      <span class="notice-label">Wichtig<span
        class="visually-hidden">:</span></span>
      Der Termin ist abgesagt.
    </h2>
    <p>
      Im Team sind mehrere krank. Bist du schon angemeldet,
      schreiben wir dir, sobald der neue Tag feststeht. Alle
      anderen erfahren ihn mit dem
      <a href="/newsletter">Newsletter</a>.
    </p>
  </div>
</div>
```

Hinter dem alten Tag steht das Badge:

<!-- sample: event-cancelled-day -->

```html
<p>
  <time datetime="2027-04-09T17:00+02:00"><strong>Freitag,
    9.&nbsp;April 2027</strong></time><span
    class="badge-separator">, </span><span
    class="badge badge-emphasis">Abgesagt</span><br>
  17 bis 19&nbsp;Uhr
</p>
```

### Das Formular zur Anmeldung {#html-anmeldung}

Das Formular bekommt `novalidate`, denn die Seite zeigt ihre Fehler selbst (siehe [HTML des Text Fields](/komponenten/text-field#schnittstelle-css-klassen)).

<!-- sample: event-registration -->

```html
<div class="page-head">
  <h1>Zum Termin anmelden</h1>
  <p class="lead">
    Websites mit der Tastatur bedienen<br>
    Freitag, 9.&nbsp;April 2027, 17 bis 19&nbsp;Uhr, online
  </p>
</div>

<div class="section page-content">
  <form
    class="form"
    action="/termine/websites-mit-der-tastatur-bedienen/angemeldet"
    method="post"
    novalidate>
    <p>
      Du kannst dich auch mit einer E-Mail an
      <a
        href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>
      anmelden oder am Telefon:
      <a href="tel:+4991147794240">+49&nbsp;911&nbsp;4779424-0</a>,
      freitags von 12 bis 16&nbsp;Uhr.
    </p>
    <div class="field">
      <label class="field-label" for="name">Name</label>
      <input
        class="field-input"
        id="name"
        name="name"
        autocomplete="name"
        spellcheck="false"
        aria-required="true"
        aria-invalid="false">
    </div>
    <div class="field">
      <label class="field-label" for="mail">E-Mail-Adresse</label>
      <p class="field-hint" id="mail-hint">
        Dorthin schicken wir den Link zum Termin.
      </p>
      <input
        class="field-input"
        id="mail"
        name="mail"
        inputmode="email"
        autocomplete="email"
        autocapitalize="none"
        autocorrect="off"
        spellcheck="false"
        aria-required="true"
        aria-invalid="false"
        aria-describedby="mail-hint">
    </div>
    <div class="field">
      <label class="field-label" for="needs">Was brauchst du,
        damit du gut teilnehmen kannst?
        <span class="field-optional">(freiwillig)</span></label>
      <p class="field-hint" id="needs-hint">
        Untertitel, Gebärdensprache und die Folien gibt es auf
        jeden Fall. Alles andere planen wir, wenn wir es bis zum
        19.&nbsp;März wissen.
      </p>
      <textarea
        class="field-input"
        id="needs"
        name="needs"
        rows="5"
        aria-invalid="false"
        aria-describedby="needs-hint"></textarea>
    </div>
    <fieldset class="field-group">
      <legend class="field-legend">
        Einwilligung zu deiner Antwort
        <span class="field-optional">(freiwillig)</span>
      </legend>
      <p class="field-hint" id="consent-hint">
        Hast du aufgeschrieben, was du brauchst? Das kann etwas
        über deine Gesundheit verraten. Deshalb brauchen wir
        dafür deine Einwilligung. Du kannst sie jederzeit
        widerrufen, dann löschen wir deine Antwort. Lesen dürfen
        sie nur die Menschen, die den Termin vorbereiten.
      </p>
      <div class="field-choices">
        <label class="field-choice">
          <input
            class="field-checkbox"
            type="checkbox"
            name="consent"
            value="yes"
            aria-invalid="false"
            aria-describedby="consent-hint">
          Ich willige ein, dass der Verein meine Antwort für
          diesen Termin nutzt und sie danach löscht.
        </label>
      </div>
    </fieldset>
    <p class="record-link">
      <a href="/datenschutz#termine">Was mit deinen Daten
        passiert</a>
    </p>
    <div class="actions">
      <button class="button" type="submit">
        Zum Termin anmelden
      </button>
    </div>
  </form>
</div>
```

## Klassen

Diese Klassen gibt es nur für Termine. Sie liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse | Wirkung |
| --- | --- |
| `.event-facts` | Tag und Angaben nebeneinander, in schmalen Fenstern untereinander |
| `.event-date` | Der Tag als große Zahl, daneben Datum, Uhrzeit und Button |
| `.calendar-number` | Die große Zahl. Sie bekommt immer `aria-hidden="true"`, wenn daneben das ganze Datum steht. |

Unter „Rahmen einer Website“ stehen die [Klassen für alle Seiten](/layouts/website#klassen), etwa `.page-head` und `.page-parts`.

## Quellen

- Bundesfachstelle Barrierefreiheit (2018): [Checkliste barrierefreie Veranstaltungen <span class="file-link-details">(PDF, 1,4&#8239;MB)</span>](https://www.dbu.de/app/uploads/dbu-media-faqs-checkliste-barrierefreie-veranstaltung-bundesfachstelle-barrierefreiheit-1.pdf){.file-link}.
- Euan’s Guide (2026): [The state of accessibility: new insights from the Euan’s Guide Access Survey](https://www.euansguide.com/news/access-survey-results-overview){lang=en} – die Umfrage ist von 2025.
- GOV.UK (2026): [A to Z style guide](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/){lang=en}. Abschnitt <span lang="en">Times</span>.
- Hund, Dowell, Müller (2014): [<span lang="en">Representation of Time in Digital Calendars: An Argument for a Unified, Continuous and Multi-Granular Calendar View</span> <span class="file-link-details">(PDF, 764&#8239;KB)</span>](https://discovery.ucl.ac.uk/id/eprint/1408077/1/Revised%20Aug%202013.pdf){.file-link} – überwiegend Studierende, am Computer. Wochentage fanden sie im Monatskalender schneller.
- Landeshauptstadt München: [Barrierefreie Veranstaltungen](https://stadt.muenchen.de/infos/barrierefreieveranstaltungen.html).
- W3C (2021): [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/){lang=en}.
- W3C (2022): [Making Events Accessible](https://www.w3.org/WAI/teach-advocate/accessible-presentations/){lang=en}.
