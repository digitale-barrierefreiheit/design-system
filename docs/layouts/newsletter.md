---
title: Newsletter
description: Die Seite, auf der jemand den Newsletter bestellt, und die Seiten danach – nach dem Absenden, nach dem Bestätigen und zum Abbestellen.
outline: [2, 3]
---

# Newsletter

<p class="lead">Wer einen Newsletter bestellt, vertraut uns die eigene Adresse an. Deshalb steht vorher da, was kommt, wie oft und wie man ihn wieder abbestellt.</p>

Die Regeln auf dieser Seite können sich noch ändern. Der Newsletter in den Bildern und Mustern ist erfunden.

Im Browser kannst du alles ausprobieren, auch das Formular. Es verschickt nichts: [Muster einer Newsletter-Seite](/muster/newsletter).

<figure class="example"><div class="example-stage"><div class="window-pair"><picture><source srcset="/layouts/newsletter_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/newsletter_light.webp" alt="Feld für die E-Mail-Adresse, daneben „Was du bekommst“ und die letzte Ausgabe" width="1040" height="650" loading="lazy"></picture><picture><source srcset="/layouts/newsletter-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/newsletter-phone_light.webp" alt="Titel, Einleitung, das Feld für die E-Mail-Adresse und der Button" width="392" height="848" loading="lazy"></picture></div></div><figcaption class="example-caption">Die Seite in einem breiten Fenster und auf einem Smartphone. Dort folgt „Was du bekommst“ unter dem Button.</figcaption></figure>

Der Newsletter hat eine eigene Seite, und der Footer führt auf jeder Seite dorthin. Ein Fenster, das sich von selbst öffnet, ist dafür nicht nötig (siehe [Dialoge, die sich von selbst öffnen](/komponenten/dialog#dialoge-die-sich-von-selbst-offnen)).

## Bestellen

### Was vor dem Bestellen dasteht {#vorher}

- Was kommt, wie oft und von wem, sagt schon die Einleitung. Dass Newsletter zu oft kommen, ist die häufigste Beschwerde (Nielsen 2004). Und wer den Namen kennt, erkennt den Newsletter später im Postfach.
- Wie man ihn wieder abbestellt, steht vor dem Button. Auf dem Smartphone sieht man „Was du bekommst“ erst darunter.
- Die letzte Ausgabe kann man ansehen. Menschen bestellen eher, wenn sie wissen, was sie bekommen (Nielsen 2000). Deshalb zeigt die Seite ein Bild davon und führt mit einem Link zur ganzen Ausgabe: [Muster einer Ausgabe](/muster/newsletter/2026-12).

### Das Formular {#das-formular}

- Frag nur nach der E-Mail-Adresse. Mehr brauchst du für den Versand nicht.
- Lass sie nur einmal eintippen. Ein zweites Feld ist mehr Arbeit, und die Adresse zu wiederholen hilft nicht immer (GOV.UK 2026a).
- Vor dem Button steht, was danach passiert, und ein Link zum Datenschutz.
- Eine Checkbox ist hier nicht nötig, denn das Formular bestellt nur den Newsletter. Bietest du ihn in einem anderen Formular an, etwa bei einer Anmeldung, steht dort eine Checkbox. Sie ist nie schon angekreuzt.

Den Wortlaut prüft, wer sich im Verein um Datenschutz kümmert. Wie Feld und Fehlermeldung aussehen, zeigen [Text Field](/komponenten/text-field) und [Error Summary](/komponenten/error-summary).

## Bestätigen

Nach dem Absenden kommt eine E-Mail mit einem Link. Erst ein Klick darauf bestellt den Newsletter. So kann niemand den Newsletter für eine fremde Adresse bestellen. Auch die deutschen Aufsichtsbehörden für Datenschutz halten diesen Weg für geboten (DSK 2022).

Für alle, die den Newsletter bestellen, ist das ein Umweg. Deshalb sagt jede Seite kurz, was gerade passiert ist oder was jetzt zu tun ist:

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">Abgeschickt</p><picture><source srcset="/layouts/newsletter-sent-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/newsletter-sent-phone_light.webp" alt="„Schau in dein Postfach“, die Adresse und was ohne E-Mail hilft" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Bestätigt</p><picture><source srcset="/layouts/newsletter-confirmed-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/newsletter-confirmed-phone_light.webp" alt="„Alles bestätigt“, wann die nächste Ausgabe kommt und zwei Links" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Abbestellen</p><picture><source srcset="/layouts/newsletter-leave-phone_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/newsletter-leave-phone_light.webp" alt="„Newsletter abbestellen“, ein Satz und ein Button" width="568" height="1230" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Drei Seiten auf dem Smartphone.</figcaption></figure>

- Nach dem Absenden steht da, an welche Adresse die E-Mail geht, was darin zu tun ist und welchen Betreff sie hat: [Muster nach dem Absenden](/muster/newsletter/bestellt). Wer die Adresse vor sich sieht, bemerkt einen Tippfehler.
- Alle sehen dieselbe Seite, auch wer den Newsletter schon bekommt. Sonst ließe sich mit jeder Adresse herausfinden, ob sie auf der Liste steht (OWASP 2026). Dass jemand ihn schon bekommt, steht dann in der E-Mail.
- Nach dem Bestätigen steht da, wann die nächste Ausgabe kommt und wie man den Newsletter wieder abbestellt: [Muster nach dem Bestätigen](/muster/newsletter/bestaetigt).
- Ein Link, der abgelaufen ist, führt nicht ins Leere. Die Seite sagt, was los ist, und schickt auf Wunsch eine neue E-Mail (GOV.UK 2026b). Klickt jemand ein zweites Mal auf einen gültigen Link, steht dort wieder „Alles bestätigt“.

## Abbestellen

Jede Ausgabe endet mit einem Link zum Abbestellen. Er führt zu einer Seite mit einem einzigen Button: [Muster zum Abbestellen](/muster/newsletter/abbestellen).

- Mit dem Link allein ist der Newsletter noch nicht abbestellt. Manche Programme gegen Spam öffnen Links von selbst. Ohne den Button verlören Menschen ihren Newsletter, ohne es zu merken (RFC 8058).
- Frag nicht nach Gründen, und verlang keine Anmeldung. Auf 150&nbsp;untersuchten Websites brauchte man von der Startseite aus im Durchschnitt mehr als fünf Schritte, um E-Mails abzubestellen (Habib und andere 2019).
- Danach steht da, dass die Adresse gelöscht ist: [Muster nach dem Abbestellen](/muster/newsletter/abbestellt).

## Schmale Fenster und Papier {#schmale-fenster}

In Fenstern unter 48&#8239;rem Breite steht zuerst das Formular und darunter, was man bekommt. Das Wichtigste steht schon in der Einleitung und vor dem Button.

Auf Papier entfällt der Button.

## HTML

Alles auf dieser Seite steht im Element `main`. Wie Header, Breadcrumbs und Footer darum herum stehen, findest du unter [HTML einer Seite](/layouts/website#html-einer-seite).

### Die Seite zum Bestellen {#html-bestellen}

Das Bild der letzten Ausgabe ist ein Bildschirmfoto. Sein Alternativtext nennt den Monat und das erste Thema.

<!-- sample: newsletter -->

```html
<div class="page-head">
  <h1>Newsletter</h1>
  <p class="lead">
    Einmal im Monat schreibt dir Digitale Barrierefreiheit e.V.,
    was es Neues gibt: Termine, Beiträge und Änderungen im
    Recht.
  </p>
</div>

<div class="section page-content split">
  <form
    class="form"
    action="/newsletter/bestellt"
    method="post"
    novalidate>
    <div class="field">
      <label class="field-label" for="mail">E-Mail-Adresse</label>
      <p class="field-hint" id="mail-hint">
        Wir verwenden sie nur für den Newsletter.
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
    <p>
      Danach bekommst du eine E-Mail von uns. Erst wenn du dort
      auf den Link klickst, bekommst du den Newsletter.
      Abbestellen kannst du ihn jederzeit, mit einem Link am
      Ende jeder Ausgabe.
    </p>
    <p class="record-link">
      <a href="/datenschutz#newsletter">Was mit deinen Daten
        passiert</a>
    </p>
    <div class="actions">
      <button class="button" type="submit">
        Newsletter bestellen
      </button>
    </div>
  </form>
  <div class="newsletter-about">
    <div>
      <h2>Was du bekommst</h2>
      <dl class="description-list">
        <div>
          <dt>Wie oft</dt>
          <dd>Einmal im Monat, nie öfter</dd>
        </div>
        <div>
          <dt>Von wem</dt>
          <dd>Digitale Barrierefreiheit e.V.</dd>
        </div>
        <div>
          <dt>Abbestellen</dt>
          <dd>Mit einem Link am Ende jeder Ausgabe</dd>
        </div>
      </dl>
    </div>
    <figure class="newsletter-issue">
      <img
        src="/layouts/newsletter-2026-12.webp"
        alt="Ausgabe vom Dezember 2026: Overlay-Tools sind keine Lösung"
        width="616"
        height="704">
      <figcaption class="record-link">
        <a href="/newsletter/2026-12">Ausgabe vom Dezember 2026
          ansehen</a>
      </figcaption>
    </figure>
  </div>
</div>
```

### Nach dem Absenden {#html-nach-dem-absenden}

Auf diese Seite führt das Formular. Die Adresse schreibt der Server hinein, und mit dem Betreff findet man die E-Mail.

<!-- sample: newsletter-sent -->

```html
<div class="page-head">
  <h1>Schau in dein Postfach</h1>
  <p class="lead">
    Wir haben eine E-Mail an <strong>kim@example.org</strong>
    geschickt. Klick darin auf den Link, dann bekommst du
    unseren Newsletter.
  </p>
</div>

<div class="section page-content split">
  <h2>Keine E-Mail da?</h2>
  <div class="prose">
    <ul>
      <li>
        Warte ein paar Minuten und sieh im Spam-Ordner nach.
        Der Betreff ist „Newsletter bestätigen“.
      </li>
      <li>
        Stimmt die Adresse nicht? Dann
        <a href="/newsletter">bestell den Newsletter noch
        einmal</a>.
      </li>
    </ul>
  </div>
</div>
```

### Nach dem Bestätigen {#html-nach-dem-bestaetigen}

Auf diese Seite führt der Link in der E-Mail.

<!-- sample: newsletter-confirmed -->

```html
<div class="page-head">
  <h1>Alles bestätigt</h1>
  <p class="lead">
    Die nächste Ausgabe bekommst du Anfang Januar. Am Ende jeder
    Ausgabe steht ein Link, mit dem du den Newsletter
    abbestellst.
  </p>
</div>

<div class="section page-content split">
  <h2>Bis dahin</h2>
  <ul class="link-list">
    <li>
      <a href="/newsletter/2026-12">Ausgabe vom Dezember 2026
        ansehen</a>
    </li>
    <li><a href="/termine">Nächste Termine</a></li>
  </ul>
</div>
```

### Die Seite zum Abbestellen {#html-abbestellen}

Der Button schickt ein Formular ab. Programme, die nur Links öffnen, tun das nicht.

<!-- sample: newsletter-leave -->

```html
<div class="page-head">
  <h1>Newsletter abbestellen</h1>
  <p class="lead">
    Du bekommst dann keine Ausgabe mehr, und wir löschen deine
    Adresse.
  </p>
</div>

<div class="section page-content">
  <form action="/newsletter/abbestellt" method="post">
    <div class="actions">
      <button class="button" type="submit">
        Newsletter abbestellen
      </button>
    </div>
  </form>
</div>
```

## Klassen

Diese Klassen gibt es nur für die Seite zum Bestellen. Sie liegen im Paket `@digitale-barrierefreiheit/css`.

| Klasse | Wirkung |
| --- | --- |
| `.newsletter-about` | „Was du bekommst“ und die letzte Ausgabe nebeneinander, in schmalen Fenstern untereinander |
| `.newsletter-issue` | Das Bild der letzten Ausgabe mit einer dünnen Linie und dem Link darunter |

Die Klasse `.record-link` macht einen Link, der für sich steht, zu einer größeren Trefferfläche (siehe [Links, die für sich stehen](/komponenten/link#linkliste)). Unter „Rahmen einer Website“ stehen die [Klassen für alle Seiten](/layouts/website#klassen), etwa `.page-head`.

## Quellen

- DSK (2022): [Orientierungshilfe zur Direktwerbung <span class="file-link-details">(PDF, 733&#8239;KB)</span>](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf){.file-link}. Datenschutz&shy;konferenz, Abschnitt 3.3.
- GOV.UK (2026a): [Email addresses](https://design-system.service.gov.uk/patterns/email-addresses/){lang=en}. <span lang="en">GOV.UK Design System</span>.
- GOV.UK (2026b): [Confirm an email address](https://design-system.service.gov.uk/patterns/confirm-an-email-address/){lang=en}. <span lang="en">GOV.UK Design System</span>. Der Rat gilt dort für Konten.
- Habib und andere (2019): [<span lang="en">An Empirical Analysis of Data Deletion and Opt-Out Choices on 150 Websites</span> <span class="file-link-details">(PDF, 1,5&#8239;MB)</span>](https://yixinzou.github.io/publications/pdf/soups2019-habib.pdf){.file-link}.
- Nielsen (2000): [Mailing List Usability](https://www.nngroup.com/articles/mailing-list-usability/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Nielsen (2004): [Bush vs. Kerry: Email Newsletters Rated](https://www.nngroup.com/articles/bush-vs-kerry-email-newsletters-rated/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- OWASP (2026): [Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html){lang=en}. Der Rat gilt dort für Konten.
- RFC 8058 (2017): [Signaling One-Click Functionality for List Email Headers](https://www.rfc-editor.org/rfc/rfc8058){lang=en}.

Die Zeichnungen auf dieser Seite hat ein Programm mit künstlicher Intelligenz (KI) gemacht.
