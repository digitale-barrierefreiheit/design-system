---
title: Code Field
description: Ein Code Field ist ein Eingabefeld für einen Code aus Ziffern, den jemand aus einem Brief oder einer SMS abschreibt. Es zeigt die Ziffern in Gruppen. Aussehen, Verhalten und Schnittstellen für Web und Vue.
status: entwurf
platforms: [web, vue]
---

# <span lang="en">Code Field</span>

<p class="lead">Ein Code Field ist ein Eingabefeld für einen Code, den jemand aus einem Brief oder einer SMS abschreibt. Die Ziffern sind groß und stehen in Gruppen, wie auf dem Papier. So kann man sie leichter vergleichen.</p>

Status: Entwurf. Regeln und Schnittstellen können sich noch ändern.

<figure class="example"><div class="example-stage"><DbfCodeField id="code-brief" model-value="" label="Code" hint="Er steht oben in deinem Brief und hat 12&nbsp;Ziffern." :digits="12" /></div><figcaption class="example-caption">Ein Code Field für einen Code aus einem Brief.<span class="example-on-screen"> Probier es aus: Schreib 12&nbsp;Ziffern, mit Lücken oder ohne.</span></figcaption></figure>

## Wann verwenden

Nimm ein Code Field für einen Code aus Ziffern, den jemand abschreibt oder einfügt. Er kann in einem Brief, einer SMS oder einer App stehen oder auf einer Karte.

Zum Anmelden darf ein Code auf Papier nie der einzige Weg sein, denn nicht alle können ihn abschreiben (Erfolgskriterium 3.3.8). Biete auch etwas an, bei dem das niemand muss: einen [QR-Code, der das Feld ausfüllt](#ein-qr-code-der-das-feld-ausfullt), oder einen Passkey (siehe [Anmelden](/layouts/app-im-browser#anmelden)).

## Wann nicht verwenden

- Für eine kurze Nummer oder eine, die viele auswendig wissen, nimmst du ein [Text Field](/komponenten/text-field). Das gilt zum Beispiel für Mitgliedsnummern, Telefonnummern und Postleitzahlen.
- Auch für einen Code mit Buchstaben nimmst du ein Text Field. Mit der Klasse `identifier` hat die Null dort einen Schrägstrich, und niemand hält sie für ein O.
- Für ein Passwort nimmst du ein [Password Field](/komponenten/password-field). Seine Zeichen sind verborgen, damit niemand mitliest.
- In Apps für Android und iOS gibt es noch kein Code Field. Unsere App braucht kein Konto.

## Anatomie

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="code-anatomie">Code</label><p class="field-hint" id="code-anatomie-hint">Er steht oben in deinem Brief und hat 12&nbsp;Ziffern.</p><div class="field-code"><input class="field-input" id="code-anatomie" size="14" inputmode="numeric" autocomplete="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="code-anatomie-hint" value="4821 7390 1156"></div></div></div><figcaption class="example-caption">Ein ausgefülltes Code Field mit Beschriftung, Hilfetext und drei Gruppen von Ziffern.</figcaption></figure>

1. Beschriftung (<span lang="en">label</span>), Hilfetext (<span lang="en">hint</span>), Fehlermeldung (<span lang="en">error</span>) und Leiste (<span lang="en">bar</span>): wie in der [Anatomie des Text Fields](/komponenten/text-field#anatomie)
2. Eingabefeld (<span lang="en">input</span>): ein einziges für den ganzen Code und so breit wie er. So sieht man schon vor dem Schreiben, wie lang er ist.
3. Ziffern (<span lang="en">digits</span>): größer als der Fließtext und alle gleich breit
4. Lücke (<span lang="en">gap</span>) zwischen zwei Gruppen: so breit wie eine Ziffer. Sie erscheint beim Schreiben von selbst.

## Varianten

Der Code bestimmt, wie breit das Feld ist. Wie groß die Gruppen sind, hängt davon ab, wie viele Ziffern der Code hat:

- Lässt sich ihre Zahl durch vier teilen, stehen je vier zusammen.
- Lässt sie sich durch drei teilen, aber nicht durch vier, stehen je drei zusammen.
- In allen anderen Fällen stehen die Ziffern ohne Lücke da.

| Code | Ziffern in einer Gruppe | Breite | Im HTML |
| --- | --- | --- | --- |
| 5&nbsp;Ziffern | alle fünf | 103&#8239;px | `size="5"` und `data-group="5"` |
| 6&nbsp;Ziffern, zum Beispiel aus einer SMS | drei | 135&#8239;px | `size="7"` und `data-group="3"` |
| 8&nbsp;Ziffern | vier | 167&#8239;px | `size="9"` |
| 9&nbsp;Ziffern | drei | 199&#8239;px | `size="11"` und `data-group="3"` |
| 12&nbsp;Ziffern, zum Beispiel aus einem Brief | vier | 248&#8239;px | `size="14"` |
| 16&nbsp;Ziffern, zum Beispiel von einer Karte | vier | 328&#8239;px | `size="19"` |

Du kannst die Größe der Gruppen auch selbst festlegen, etwa zwei Gruppen zu fünf bei einem Code mit zehn Ziffern. Ist der Code schon anders gedruckt, zum Beispiel auf einer Karte, nimmst du die Gruppen von dort. Denn im Feld und auf der Karte sollen dieselben Gruppen stehen.

### Aus einem Brief

<figure class="example"><div class="example-stage" inert><div class="demo-columns demo-columns-of-long-titles"><div class="demo-column stack"><p class="example-side-title">Im Brief</p><div class="demo-letter"><p>Bücherei Musterstadt</p><p>Dein Code:</p><p class="demo-letter-code">4821 7390 1156</p><p>Gib ihn hier ein:<br>example.org/<wbr>ausweis</p><p>Er gilt bis zum 30.&nbsp;April 2027.</p></div></div><div class="demo-column stack"><p class="example-side-title">Auf der Website</p><div class="field"><label class="field-label" for="code-im-brief">Code</label><p class="field-hint" id="code-im-brief-hint">Er steht oben in deinem Brief und hat 12&nbsp;Ziffern.</p><div class="field-code"><input class="field-input" id="code-im-brief" size="14" inputmode="numeric" autocomplete="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="code-im-brief-hint" value="4821 7390 1"></div></div></div></div></div><figcaption class="example-caption">Im Brief und im Feld steht der Code in denselben Gruppen. So vergleicht man ihn Gruppe für Gruppe.</figcaption></figure>

Druck den Code im Brief in denselben Gruppen, in denen ihn das Feld zeigt. Gruppen von vier Ziffern kennen viele von ihrer Bankkarte. In Tests konnten Menschen die Nummer einer Karte leichter abschreiben und prüfen, wenn das Feld die Lücken selbst setzte (Söderlund 2017).

### Aus einer SMS oder einer App

<figure class="example"><div class="example-stage"><DbfCodeField id="code-sms" model-value="" label="Code aus der SMS" hint="Wir haben ihn dir gerade geschickt. Er hat 6&nbsp;Ziffern." :digits="6" :group-size="3" autocomplete="one-time-code" /></div><figcaption class="example-caption">Ein Code Field für sechs Ziffern aus einer SMS.<span class="example-on-screen"> Schreib sechs Ziffern: Die Lücke in der Mitte erscheint von selbst.</span></figcaption></figure>

- Ein Code aus einer SMS hat meist fünf oder sechs Ziffern (Kitamura 2020). Sechs stehen in zwei Gruppen zu je drei.
- Mit `autocomplete="one-time-code"` weiß der Browser, dass der Code aus einer Nachricht kommt. Safari schlägt ihn dann auf dem iPhone, dem iPad und dem Mac von selbst vor (Kitamura 2020).
- Nicht jede SMS kommt an. Unter dem Button zum Absenden steht deshalb ein Link zu einer Seite, auf der man sich einen neuen Code schicken lässt (GOV.UK 2026).
- Der Code gilt 15&nbsp;Minuten lang (GOV.UK 2026). Manche SMS braucht schon ein paar Minuten, bis sie ankommt.

## Größen und Abstände

| Maß | Wert |
| --- | --- |
| Höhe des Eingabefelds | mindestens 48&#8239;px, in einem Fenster unter 20&#8239;rem mindestens 44&#8239;px |
| Breite des Eingabefelds | so breit wie der Code (siehe [Varianten](#varianten)) |
| Größe der Ziffern | 22&#8239;px, kleiner nur dort, wo der Code sonst nicht in die Zeile passt |
| Alle Abstände | siehe [Größen und Abstände des Text Fields](/komponenten/text-field#größen-und-abstände) |

### Auf schmalen Bildschirmen

<figure class="example"><div class="example-stage" inert><div class="demo-columns"><div class="demo-column stack"><p class="example-side-title">Übliche Textgröße</p><div class="demo-phone demo-phone-low"><div><div class="form"><div class="field"><p class="example-section-title"><label class="field-label" for="code-smartphone">Gib deinen Code ein</label></p><p class="field-hint" id="code-smartphone-hint">Er steht oben in deinem Brief und hat 12&nbsp;Ziffern.</p><div class="field-code"><input class="field-input" id="code-smartphone" size="14" inputmode="numeric" autocomplete="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="code-smartphone-hint" value="4821 7390 1156"></div></div><div class="actions"><button class="button" type="button">Weiter<span class="icon icon-forward" aria-hidden="true"></span></button></div></div><div class="form-help"><p>Der Code passt nicht, oder du hast keinen? Ruf uns freitags von 12&nbsp;bis&nbsp;16&nbsp;Uhr an oder schreib uns:</p><ul class="link-list" role="list"><li><a href="tel:+4991147794240">+49 911 4779424-0</a></li><li><a href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a></li></ul></div></div></div></div><div class="demo-column stack"><p class="example-side-title">Doppelte Textgröße</p><div class="demo-column-window demo-phone demo-phone-low demo-phone-doubled"><div><div class="form"><div class="field"><p class="example-section-title"><label class="field-label" for="code-smartphone-doppelt">Gib deinen Code ein</label></p><p class="field-hint" id="code-smartphone-doppelt-hint">Er steht oben in deinem Brief und hat 12&nbsp;Ziffern.</p><div class="field-code"><input class="field-input" id="code-smartphone-doppelt" size="14" inputmode="numeric" autocomplete="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="code-smartphone-doppelt-hint" value="4821 7390 1156"></div></div><div class="actions"><button class="button" type="button">Weiter<span class="icon icon-forward" aria-hidden="true"></span></button></div></div><div class="form-help"><p>Der Code passt nicht, oder du hast keinen? Ruf uns freitags von 12&nbsp;bis&nbsp;16&nbsp;Uhr an oder schreib uns:</p><ul class="link-list" role="list"><li><a href="tel:+4991147794240">+49 911 4779424-0</a></li><li><a href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a></li></ul></div></div></div></div></div></div><figcaption class="example-caption">Auf einem Smartphone passt der ganze Code in eine Zeile, auch mit doppelter Textgröße.</figcaption></figure>

Passt der Code nicht in die Zeile, werden die Ziffern kleiner. Denn einen Code, dessen Ende fehlt, kann niemand vergleichen. Mit doppelt so großer Schrift sind 12&nbsp;Ziffern auf dem Smartphone im Bild 31&#8239;px groß statt 44&#8239;px, und 16&nbsp;Ziffern nur 23&#8239;px. Wer sie größer braucht, vergrößert die Seite mit zwei Fingern.

## Zustände

| Zustand | Aussehen |
| --- | --- |
| Leer | Die Breite des Felds zeigt, wie lang der Code ist. |
| Beim Schreiben | Der Fokusrahmen wie beim Text Field. Der freie Platz zeigt, wie viel noch fehlt. |
| Ausgefüllt | Die Ziffern stehen in Gruppen. |
| Vom QR-Code ausgefüllt | Wie ausgefüllt. Der Hilfetext sagt, dass der Code schon im Feld steht. |
| Fehler | siehe [Zustände des Text Fields](/komponenten/text-field#zustände). Der Code bleibt stehen. |

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="code-schreiben">Code</label><p class="field-hint" id="code-schreiben-hint">Er steht oben in deinem Brief und hat 12&nbsp;Ziffern.</p><div class="field-code"><input class="field-input demo-focus" id="code-schreiben" size="14" inputmode="numeric" autocomplete="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="code-schreiben-hint" value="4821 7"></div></div></div><figcaption class="example-caption">Mitten im Schreiben: Das Feld hat den Fokus, und vor der fünften Ziffer steht schon eine Lücke.</figcaption></figure>

„Schreibgeschützt“ und „nicht verfügbar“ gibt es bei diesem Feld nicht. Brauchst du gerade keinen Code, lässt du das ganze Feld weg.

### Fehler

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="code-fehler">Code</label><p class="field-hint" id="code-fehler-hint">Er steht oben in deinem Brief und hat 12&nbsp;Ziffern.</p><p class="field-error" id="code-fehler-error">Fehler: Gib alle 12&nbsp;Ziffern des Codes ein. Im Feld stehen erst 11.</p><div class="field-code"><input class="field-input" id="code-fehler" size="14" inputmode="numeric" autocomplete="off" spellcheck="false" aria-required="true" aria-invalid="true" aria-describedby="code-fehler-hint code-fehler-error" value="4821 7390 115"></div></div></div><figcaption class="example-caption">Nach einer Prüfung: Die Fehlermeldung nennt die Zahl der Ziffern, und der Code bleibt stehen.</figcaption></figure>

### Dunkler Modus, Kontrastmodi und Druck

Hier gilt dasselbe wie für das [Text Field im dunklen Modus und in den Kontrastmodi](/komponenten/text-field#dunkler-modus-kontrastmodi-und-druck).

## Verhalten

| Taste | Wirkung |
| --- | --- |
| Ziffern | Schreiben ins Feld. Vor der ersten Ziffer einer neuen Gruppe erscheint eine Lücke. |
| Rücktaste | Löscht die Ziffer vor der Schreibmarke. Steht diese Ziffer am Ende des Codes allein in ihrer Gruppe, verschwindet auch die Lücke davor. |
| Pfeiltasten | Bewegen die Schreibmarke um eine Ziffer oder eine Lücke |
| Eingabetaste | Schickt das Formular ab (Verhalten des Browsers) |

### Jede Schreibweise ist richtig

- Man kann den Code mit Lücken, Bindestrichen, Punkten oder Schrägstrichen schreiben oder ganz ohne. Sobald man das Feld verlässt, steht er in Gruppen.
- Man kann ihn auf einmal einfügen, auch mit Lücken.
- Wer in der Mitte eine Ziffer verbessert, schreibt an derselben Stelle weiter. Die Gruppen ordnen sich erst neu, wenn man das Feld verlässt.
- „Rückgängig“ funktioniert wie in jedem anderen Feld.
- Schreibt jemand Buchstaben, bleiben sie stehen. Was daran nicht stimmt, sagt die Fehlermeldung nach dem Absenden.
- Begrenze das Feld nicht mit `maxlength`. Fügt jemand „4821 7390 1156“ ein, bleibt bei `maxlength="12"` nur „4821 7390 11“ übrig, und niemand sagt es.

### Das Formular schickt sich nicht von selbst ab

Auch wenn die letzte Ziffer im Feld steht, passiert noch nichts. Erst vergleicht man den Code, dann klickt man auf den Button (Erfolgskriterium 3.2.2).

### Ein Feld für den ganzen Code

Manche Websites zeigen für jede Ziffer ein eigenes Kästchen. Das macht Mühe:

- Fügt man den Code ein, landet manchmal nur die erste Ziffer im Kästchen. Beim Anmelden ist das ein Verstoß gegen Erfolgskriterium 3.3.8 (W3C 2026).
- Mit einem Screenreader geht man durch zwölf Felder statt durch eines.
- Auf einem schmalen Bildschirm haben zwölf Kästchen keinen Platz in einer Zeile.

### Ein Code, den man gut abschreiben kann

- Nimm nur Ziffern. Auf einem Smartphone erscheint dafür eine Tastatur mit großen Tasten, und niemand verwechselt O und 0.
- Nimm so wenige Ziffern, wie es die Sicherheit erlaubt. Am besten lässt sich ihre Zahl durch drei oder vier teilen, denn dann sind alle Gruppen gleich lang.
- Druck den Code größer als den Text und in eine eigene Zeile. Nimm dafür nicht Facit, sondern eine Schrift mit [klar unterscheidbaren Zeichen](/marke/typografie#das-kleine-l-austauschen).
- Druck die Null ohne Schrägstrich, so wie das Feld sie zeigt.
- Auch die Adresse der Seite bekommt eine eigene Zeile. So kann man sie leichter abschreiben.
- Gilt der Code nur eine Zeit lang, steht dabei, bis wann.

### Ein QR-Code, der das Feld ausfüllt

<figure class="example"><div class="example-stage" inert><div class="field"><label class="field-label" for="code-qr">Code</label><p class="field-hint" id="code-qr-hint">Der Code aus deinem Brief steht schon im Feld. Vergleiche ihn mit dem Brief.</p><div class="field-code"><input class="field-input" id="code-qr" size="14" inputmode="numeric" autocomplete="off" spellcheck="false" aria-required="true" aria-invalid="false" aria-describedby="code-qr-hint" value="4821 7390 1156"></div></div></div><figcaption class="example-caption">Ein QR-Code hat die Seite geöffnet und das Feld ausgefüllt. Der Hilfetext erklärt es.</figcaption></figure>

Im Brief kann neben dem Code ein QR-Code stehen. Er öffnet die Seite und bringt den Code mit. Dann muss ihn niemand abschreiben.

- In der Adresse steht der Code hinter einem `#`, zum Beispiel `https://example.org/ausweis#code=482173901156`. Diesen Teil der Adresse schickt der Browser nicht an den Server (IETF 2022). So steht der Code auch nicht in den Protokolldateien des Servers.
- Das Skript schreibt den Code ins Feld und nimmt ihn aus der Adresse heraus. Sonst stünde er auch in einem Lesezeichen und in jedem Link, den jemand weitergibt.
- Im Verlauf des Browsers bleibt die Adresse mit dem Code trotzdem stehen. Nimm diesen Weg deshalb nur, wenn jeder Code ein einziges Mal gilt.
- Hat der QR-Code das Feld ausgefüllt, sagt das der Hilfetext. Er bittet auch, den Code mit dem Brief zu vergleichen.
- Auch jetzt schickt sich das Formular nicht von selbst ab.
- Im Brief stehen trotzdem der Code und die Adresse der Seite. Nicht alle können einen QR-Code scannen.

### Prüfen

Für Fehlermeldungen gilt dasselbe wie beim [Prüfen des Text Fields](/komponenten/text-field#prüfen). Dazu kommt:

- Der Server nimmt Lücken, Bindestriche, Punkte und Schrägstriche heraus, bevor er den Code prüft.
- Ein falscher Code bleibt im Feld stehen. So kann man ihn vergleichen und eine einzelne Ziffer verbessern.
- Hat der Code zu wenige oder zu viele Ziffern, nennt die Fehlermeldung beide Zahlen: „Gib alle 12&nbsp;Ziffern des Codes ein. Im Feld stehen erst 11.“ Oder: „Gib nur die 12&nbsp;Ziffern des Codes ein. Im Feld stehen 13.“
- Ob ein Code falsch oder abgelaufen ist, kann die Fehlermeldung offen lassen. Dann nennt sie beides und den nächsten Schritt: „Dieser Code stimmt nicht oder gilt nicht mehr. Vergleiche ihn mit dem Brief. Steht dort derselbe Code, ruf uns an oder schreib uns.“
- Am Ende der Seite steht, wer hilft, wenn der Code nicht passt oder fehlt (siehe [Hilfe auf jeder Seite](/layouts/formular-in-schritten#hilfe)).

### Skript für Websites ohne Vue

Das Skript hat zwei Teile. Der erste setzt die Lücken:

```js
const CODE_FIELDS = '.field-code > input'

// Nur Ziffern und was Menschen zwischen Gruppen schreiben
const isCodeOfDigits = (text) =>
  /^[\d\s./\u2010-\u2015-]*$/.test(text)

// Aus „482173901156“ wird „4821 7390 1156“. Wie viele Ziffern
// eine Gruppe hat, steht als data-group im HTML. Ohne diese
// Angabe sind es vier.
function groupCode(field, text) {
  const size = field.dataset.group ?? 4
  const end = new RegExp(`\\d{${size}}(?=\\d)`, 'g')
  return text.replace(/\D/g, '').replace(end, '$& ')
}

// Steht etwas anderes im Feld, bleibt es, wie es ist.
function showCodeGroups(field) {
  if (!isCodeOfDigits(field.value)) return
  const code = groupCode(field, field.value)
  if (code !== field.value) field.value = code
}

// Das Skript schreibt wie eine Tastatur, nur am Ende des
// Codes und nur, was fehlt. So bleibt die Schreibmarke, wo
// sie ist, und „Rückgängig“ geht wie in jedem Feld.
function writeInGroups(event) {
  const { target: field, inputType } = event
  const before = field.value.slice(0, field.selectionStart)
  if (inputType === 'deleteContentBackward') {
    // Mit der ersten Ziffer einer Gruppe geht auch die Lücke.
    const isGrouped = before === groupCode(field, field.value)
    if (!isGrouped || !/ \d$/.test(before)) return
    field.setSelectionRange(before.length - 2, before.length)
    if (document.execCommand('delete')) event.preventDefault()
    return
  }
  const data = event.data ?? ''
  const text = before + data
  if (!/\d/.test(data) || !isCodeOfDigits(text)) return
  const code = groupCode(field, text)
  // Wer selbst Lücken oder Striche schreibt, behält sie.
  if (code === text || !code.startsWith(before)) return
  const rest = code.slice(before.length)
  if (document.execCommand('insertText', false, rest))
    event.preventDefault()
}

document.addEventListener('beforeinput', (event) => {
  const { target, cancelable, isComposing } = event
  if (!target.matches(CODE_FIELDS)) return
  // Wohin jemand Text mit der Maus zieht, weiß nur der
  // Browser.
  const isDropped = event.inputType === 'insertFromDrop'
  const isAtEnd = target.selectionEnd === target.value.length
  if (cancelable && !isComposing && !isDropped && isAtEnd)
    writeInGroups(event)
})

// Füllt der Browser das Feld aus, kommen die Lücken danach.
document.addEventListener('input', (event) => {
  const { target, inputType } = event
  const isFilledIn =
    !inputType || inputType === 'insertReplacementText'
  if (isFilledIn && target.matches(CODE_FIELDS))
    showCodeGroups(target)
})

document.addEventListener('focusout', ({ target }) => {
  // Wechselt jemand nur das Fenster, bleibt der Code, wie er
  // ist.
  if (target === document.activeElement) return
  if (target.matches(CODE_FIELDS)) showCodeGroups(target)
})

// Ein Code vom Server bekommt die Lücken sofort. In einem
// Feld, in dem schon jemand schreibt, kommen sie später.
document
  .querySelectorAll(`${CODE_FIELDS}:not(:focus)`)
  .forEach(showCodeGroups)
```

`document.execCommand()` gilt als veraltet, aber alle Browser kennen es. Schreibt ein Skript auf einem anderen Weg ins Feld, funktioniert „Rückgängig“ danach nicht mehr richtig.

Den zweiten Teil brauchst du nur, wenn ein QR-Code zur Seite führt. Er steht in derselben Datei unter dem ersten:

```js
// Der QR-Code führt zu einer Adresse, die mit
// #code=482173901156 endet.
function takeCodeFromAddress() {
  const [, code] = /^#code=(\d+)$/.exec(location.hash) ?? []
  const field = document.querySelector(CODE_FIELDS)
  const hint = field
    ?.closest('.field')
    .querySelector('.field-hint')
  if (!code || !hint) return
  field.value = groupCode(field, code)
  hint.textContent =
    'Der Code aus deinem Brief steht schon im Feld. ' +
    'Vergleiche ihn mit dem Brief.'
  const { pathname, search } = location
  history.replaceState(history.state, '', pathname + search)
}

takeCodeFromAddress()
addEventListener('hashchange', takeCodeFromAddress)
```

Ohne JavaScript erscheinen keine Lücken von selbst, und der QR-Code öffnet nur die Seite. Das Feld funktioniert auch dann, denn der Server nimmt jede Schreibweise an.

## Barrierefreiheit

### Name, Beschreibung und Zustand

- Das Feld ist ein natives `<input>`. Mit `inputmode="numeric"` erscheint auf Smartphones die Tastatur mit den Ziffern.
- Nimm nicht `type="number"`. Schreibt jemand den Code mit Lücken, kommt in Firefox dann gar nichts an.
- Manche Screenreader lesen einen Code als eine einzige große Zahl vor (Akanda und andere 2025). Stehen je vier Ziffern in einer Gruppe, sind es mehrere kleine, bei je drei Ziffern nicht immer. Mit den Pfeiltasten hört man jede Ziffer einzeln.
- Mit Orca, einem Screenreader für Linux, hört man beim Schreiben jede Ziffer einmal und die Lücken gar nicht. Das haben wir im Januar 2027 in Chromium und Firefox geprüft, mit anderen Screenreadern noch nicht.
- Hat ein QR-Code das Feld ausgefüllt, sagt das die Beschreibung des Felds, denn zu ihr gehört der Hilfetext.
- Für alles andere gelten dieselben Regeln wie unter [Name, Beschreibung und Zustand des Text Fields](/komponenten/text-field#name-beschreibung-und-zustand).

### Zielgröße

Das Eingabefeld ist mindestens 44&#8239;px hoch und auch für sechs Ziffern über 130&#8239;px breit. Erfolgskriterium 2.5.5 verlangt 44&#8239;×&#8239;44&#8239;px.

### Kontraste

Ziffern, Rahmen, Hilfetext und Fehlermeldung haben die [Kontraste des Text Fields](/komponenten/text-field#kontraste).

### Angestrebte Erfolgskriterien

WCAG&nbsp;2.2: alle [Erfolgskriterien des Text Fields](/komponenten/text-field#angestrebte-erfolgskriterien).

## Inhaltliche Richtlinien

- Die Beschriftung nennt den Code so, wie er im Brief heißt. Steht dort nur „Code“, genügt „Code“.
- Der Hilfetext sagt, wo der Code steht und wie viele Ziffern er hat: „Er steht oben in deinem Brief und hat 12&nbsp;Ziffern.“
- Schreib nicht in den Hilfetext, wie man den Code eingeben soll, etwa „ohne Leerzeichen“. Jede Schreibweise ist richtig.

## So und nicht so

| So | Nicht so |
| --- | --- |
| Ein Feld für den ganzen Code | Ein Kästchen für jede Ziffer |
| Lücken, die von selbst erscheinen | „Bitte ohne Leerzeichen eingeben“ |
| Ein Button, mit dem man den Code absendet | Ein Formular, das sich mit der letzten Ziffer von selbst abschickt |
| Ein falscher Code bleibt stehen | Ein leeres Feld nach jedem Fehler |
| „Gib alle 12&nbsp;Ziffern des Codes ein. Im Feld stehen erst 11.“ | „Ungültiges Format“ |
| 4821 7390 1156 | 4O7L-XB0I-91S5 |

## Schnittstelle: CSS-Klassen

Die Klassen liegen im Paket `@digitale-barrierefreiheit/css`. Für alles rund um das Eingabefeld nimmst du die [CSS-Klassen des Text Fields](/komponenten/text-field#schnittstelle-css-klassen).

| Klasse oder Attribut | Wirkung |
| --- | --- |
| `.field-code` | Steht um das Eingabefeld. Die Ziffern darin sind größer und alle gleich breit. |
| `size` | Auf dem `<input>`: wie viele Ziffern und Lücken der Code hat. Ältere Browser kennen nur 5, 7, 9, 11, 14 und 19. Mit jeder anderen Zahl ist das Feld dort so breit wie mit 14. |
| `data-group` | Auf dem `<input>`: wie viele Ziffern eine Gruppe hat. Ohne das Attribut sind es immer vier. |

So sieht das HTML für einen Code aus einem Brief aus:

```html
<div class="field">
  <label class="field-label" for="code">
    Code
  </label>
  <p class="field-hint" id="code-hint">
    Er steht oben in deinem Brief und hat 12 Ziffern.
  </p>
  <div class="field-code">
    <input
      class="field-input"
      id="code"
      name="code"
      size="14"
      inputmode="numeric"
      autocomplete="off"
      spellcheck="false"
      aria-required="true"
      aria-invalid="false"
      aria-describedby="code-hint">
  </div>
</div>
```

Für einen Code aus einer SMS ändern sich drei Attribute:

```html
<input
  class="field-input"
  id="code"
  name="code"
  size="7"
  data-group="3"
  inputmode="numeric"
  autocomplete="one-time-code"
  spellcheck="false"
  aria-required="true"
  aria-invalid="false"
  aria-describedby="code-hint">
```

## Schnittstelle: Vue und Nuxt

Dieser Abschnitt beschreibt nur die Schnittstelle. Die Umsetzung entsteht in der Komponentenbibliothek.

### `DbfCodeField`

```vue-html
<DbfCodeField
  v-model="code"
  label="Code"
  hint="Er steht oben in deinem Brief und hat 12 Ziffern."
  :digits="12"
  :error="errors.code"
  name="code" />

<DbfCodeField
  v-model="code"
  label="Code aus der SMS"
  hint="Wir haben ihn dir gerade geschickt. Er hat 6 Ziffern."
  :digits="6"
  autocomplete="one-time-code"
  name="code" />
```

```ts
defineOptions({ inheritAttrs: false })

const {
  label,
  hint,
  error,
  asPageTitle = false,
  digits,
  groupSize,
  autocomplete = 'off',
} = defineProps<{
  label: string
  hint?: string
  error?: string
  asPageTitle?: boolean
  digits: number
  groupSize?: number
  autocomplete?: 'off' | 'one-time-code'
}>()

const code = defineModel<string>({ required: true })
```

| Name | Art | Typ | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `digits` | Prop | `number` | – | Pflicht. Wie viele Ziffern der Code hat. Daraus berechnet die Komponente `size`. |
| `groupSize` | Prop | `number` | – | Wie viele Ziffern eine Gruppe hat. Ohne diesen Prop sind es vier oder drei, je nachdem, wodurch sich `digits` teilen lässt (siehe [Varianten](#varianten)). Geht beides nicht, bleibt der Code ohne Lücke. |
| `autocomplete` | Prop | `'off' \| 'one-time-code'` | `'off'` | `'one-time-code'` für einen Code aus einer SMS oder einer App |
| `v-model` | Model | `string` | – | Pflicht. Der Code ohne Lücken, Bindestriche, Punkte und Schrägstriche. Steht noch etwas anderes im Feld, steht es auch hier. |

`label`, `hint`, `error` und `asPageTitle` sind wie bei [`DbfTextField`](/komponenten/text-field#schnittstelle-vue-und-nuxt). `optional`, `readonly` und `disabled` fehlen, denn diese Zustände gibt es bei einem Code nicht. Die Lücken setzt die Komponente selbst, das Skript von oben brauchst du nicht. Weitere Attribute wie `name` gibt sie an das `<input>` weiter.

Bringt ein QR-Code den Code mit, liest ihn deine Seite aus der Adresse. Sie schreibt ihn in `v-model`, ändert `hint` und nimmt ihn mit `router.replace()` aus der Adresse heraus.

## Verwendete Design-Tokens

Das Code Field nimmt die [Design-Tokens des Text Fields](/komponenten/text-field#verwendete-design-tokens). Dazu kommen:

| Token | Verwendung |
| --- | --- |
| `--dbf-text-size-lead` | Größe der Ziffern, 22&#8239;px |
| `--dbf-text-tracking-digits` | Abstand zwischen zwei Ziffern, 0,06&#8239;em |
| `--dbf-text-word-spacing-digits` | Macht die Lücke so breit wie eine Ziffer, 0,36&#8239;em |
| `--dbf-text-character-share-digits` | Platz für jedes Zeichen, 0,73&#8239;em. Damit rechnet das CSS die Breite des Felds aus. |
| `--dbf-text-character-share-digit-spaced`, `--dbf-text-character-share-gap-spaced` | Platz für eine Ziffer und für eine Lücke, wenn jemand größere Buchstabenabstände eingestellt hat, 0,77 und 0,57&#8239;em. Damit ist das Feld auch für einen Code ohne Lücken breit genug. |

## Verwandte Komponenten

- [Text Field](/komponenten/text-field){lang=en} – für kurze Nummern, für solche, die viele auswendig wissen, und für Codes mit Buchstaben
- [Password Field](/komponenten/password-field){lang=en} – für ein Passwort
- [Error Summary](/komponenten/error-summary){lang=en} – nennt oben im Formular alle Fehler und verlinkt auf ihre Felder
- [Alle Komponenten](/komponenten/) – Übersicht mit dem Status jeder Komponente

## Quellen

- Söderlund (2017): [The ‘Credit Card Number’ Field Must Allow and Auto-Format Spaces (80% Don’t)](https://baymard.com/blog/credit-card-field-auto-format-spaces){lang=en}. <span lang="en">Baymard Institute</span>.
- Akanda und andere (2025): [Broken Access: On the Challenges of Screen Reader Assisted Two-Factor and Passwordless Authentication](https://arxiv.org/abs/2603.07820){lang=en}.
- GOV.UK Design System (2026): [Confirm a phone number](https://design-system.service.gov.uk/patterns/confirm-a-phone-number/){lang=en} und [Text input](https://design-system.service.gov.uk/components/text-input/){lang=en}.
- Kitamura (2020): [SMS OTP form best practices](https://web.dev/articles/sms-otp-form){lang=en}. web.dev.
- IETF (2022): [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html#section-7.1){lang=en}.
- W3C (2026): [Failure of Success Criteria 3.3.8 and 3.3.9 due to preventing password or code re-entry in the same format](https://www.w3.org/WAI/WCAG22/Techniques/failures/F109){lang=en} – auch ein Kästchen für jede Ziffer.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.2.2 [On Input](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html){lang=en}.
- W3C (2023): WCAG&nbsp;2.2, Erfolgskriterium 3.3.8 [Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html){lang=en}.
