/**
 * Screens of the association's app on an Android phone, as the page „App auf dem Smartphone“ shows
 * them (docs/layouts/). They are drawings: HTML with the CSS package and what stands below, because
 * the app is a project of its own. pictures.mjs takes the pictures. As soon as the app looks like
 * this, photos of the real one can take their place, as those of the components do
 * (docs/public/android/).
 *
 * The bar at the lower edge has the measures of `DbfNavigation` in the library for Android.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const TABLER = fileURLToPath(
  new URL('../../node_modules/@tabler/icons/icons/outline/', import.meta.url),
)

/** A drawing of Tabler without its classes, one of which is a class of our symbols, too. */
const glyph = (name) =>
  readFileSync(`${TABLER}${name}.svg`, 'utf8').replace(/ class="[^"]*"/, ' aria-hidden="true"')

/**
 * Tabler’s two people as the association has chosen them: with bodies that are open at the lower
 * edge. Newer versions of Tabler close them (seen in 3.65.0), and the app keeps the open ones.
 */
const TWO_PEOPLE = `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
    <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
  </svg>`

/**
 * The three areas of the app with the drawings that the association has chosen for them (D-087).
 * They stand here until our own set holds them.
 */
const AREAS = [
  { word: 'Nachrichten', drawing: glyph('news') },
  { word: 'Verein', drawing: TWO_PEOPLE },
  { word: 'Einstellungen', drawing: glyph('settings') },
]

const icon = (name) => `<span class="icon icon-${name}" aria-hidden="true"></span>`

/** The bar with the areas. */
const areas = (current) => `
  <nav class="phone-areas" aria-label="Bereiche">
    ${AREAS.map(
      ({ word, drawing }) => `
        <a href="#"${word === current ? ' aria-current="page"' : ''}>
          <span class="phone-area-symbol">${drawing}</span>${word}
        </a>`,
    ).join('')}
  </nav>`

/**
 * A screen of the app.
 *
 * @param {object} parts - What stands on it.
 * @param {string} parts.title - The title.
 * @param {string} [parts.backTo] - The title of the screen to which the way back leads.
 * @param {string} parts.content - HTML of the content.
 * @param {string} parts.end - HTML of what stands at the lower edge.
 * @returns {string} The HTML.
 */
const screen = ({ title, backTo, content, end }) => `
  <div class="phone">
    <p class="phone-status">14:05</p>
    <main class="phone-content">
      ${backTo ? `<a class="phone-back" href="#">${glyph('arrow-left')}${backTo}</a>` : ''}
      <h1>${title}</h1>
      ${content}
    </main>
    ${end}
  </div>`

/** How old the news is, and the button that asks for more. */
const refresh = (time) => `
  <div class="phone-refresh">
    <p>Stand: ${time}&nbsp;Uhr</p>
    <button type="button" class="phone-action">Aktualisieren</button>
  </div>`

const NEWS = [
  ['Overlay-Tools sind keine Lösung', '12. Dezember 2026'],
  ['Wer hilft beim Abbau von Barrieren?', '3. November 2026'],
  [
    'Was das Barrierefreiheits&shy;stärkungs&shy;gesetz seit Juni&nbsp;2025 verlangt',
    '2. September 2026',
  ],
  ['So liest ein Smartphone vor', '11. August 2026'],
  ['Untertitel, die mehr sagen', '4. Juli 2026'],
]

/** Rows that lead to screens of the app: a title, and below it what is worth knowing before. */
const rows = (entries) => `
  <ul class="phone-rows" role="list">
    ${entries
      .map(
        ([title, note]) => `
          <li><a href="#">
            <span class="phone-row-title">${title}</span>
            <span class="phone-row-note">${note}</span>
            ${icon('forward')}
          </a></li>`,
      )
      .join('')}
  </ul>`

/** Links that lead out of the app. */
const links = (words) => `
  <ul class="phone-links" role="list">
    ${words.map((word) => `<li><a href="#">${word}${icon('external')}</a></li>`).join('')}
  </ul>`

const newest =
  '<img class="phone-newest" src="/pictures/drawings/website-check.svg" alt="" width="1600" height="900">'

const news = refresh('heute, 14:02') + newest + rows(NEWS)

const choices = (name, words, chosen) => `
  <div class="field-choices">
    ${words
      .map(
        ([word, share], index) => `
          <label class="field-choice"${share ? ` style="font-size: ${share}em"` : ''}>
            <input class="field-radio" type="radio" name="${name}"${index === chosen ? ' checked' : ''}>
            ${word}
          </label>`,
      )
      .join('')}
  </div>`

/** What the first start asks for, and the screen „Darstellung“ after it. */
const display = (size) => `
  <div class="phone-questions">
    <fieldset class="field-group" role="radiogroup">
      <legend class="field-legend">Textgröße in dieser App</legend>
      <p class="field-hint">Diese Größe kommt zu der deines Geräts dazu.</p>
      ${choices(
        'size',
        [
          ['Wie dein Gerät', 1],
          ['Größer', 1.2],
          ['Noch größer', 1.4],
          ['Am größten', 1.6],
        ],
        size,
      )}
    </fieldset>
    <fieldset class="field-group" role="radiogroup">
      <legend class="field-legend">Hell oder dunkel</legend>
      ${choices('mode', [['Wie dein Gerät'], ['Hell'], ['Dunkel']], 0)}
    </fieldset>
    <label class="phone-switch">
      Mehr Kontrast
      <input class="switch-control" type="checkbox" role="switch">
    </label>
  </div>`

/** The screens by their names. */
const SCREENS = {
  news: screen({ title: 'Nachrichten', content: news, end: areas('Nachrichten') }),

  message: screen({
    title: 'Overlay-Tools sind keine Lösung',
    backTo: 'Nachrichten',
    content: `
      <p class="phone-note">12. Dezember 2026</p>
      <p>
        Overlay-Tools sind kleine Zusatzmodule. Sie bieten per Mausklick Funktionen wie größere
        Schrift, Kontraste oder Vorlesen an. Die Skripte verändern aber nur die Oberfläche, nicht
        den Quellcode der Website.
      </p>
      <p>
        Viele dieser Funktionen sind längst Teil moderner Betriebssysteme und Browser. Menschen mit
        Einschränkungen nutzen sie gezielt und so, wie sie es brauchen.
      </p>
      ${links(['Auf unserer Website weiterlesen'])}`,
    end: areas('Nachrichten'),
  }),

  association: screen({
    title: 'Verein',
    content: `
      <h2>Kontakt</h2>
      <dl class="description-list">
        <div>
          <dt>E-Mail</dt>
          <dd><a href="#">verein@digitale-<wbr>barrierefreiheit.org</a></dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd><a href="#">+49&nbsp;911&nbsp;4779424-0</a><br>freitags von 12&nbsp;bis 16&nbsp;Uhr</dd>
        </div>
      </dl>
      <h2>Mitglied werden</h2>
      ${links(['Satzung (PDF, 388&#8239;KB)', 'Mitgliedsantrag (PDF, 96&#8239;KB)'])}
      <h2>Auf unserer Website</h2>
      ${links(['Barrierefreiheit', 'Overlay-Tools', 'Anbietervergleich'])}`,
    end: areas('Verein'),
  }),

  settings: screen({
    title: 'Einstellungen',
    content: rows([
      ['Darstellung', 'Text größer, sonst wie dein Gerät'],
      ['Mitteilungen', 'Aus'],
      ['Über diese App', 'Impressum, Datenschutz, Barrierefreiheit'],
    ]),
    end: areas('Einstellungen'),
  }),

  display: screen({
    title: 'Darstellung',
    backTo: 'Einstellungen',
    content: display(1),
    end: areas('Einstellungen'),
  }),

  start: screen({
    title: 'Willkommen',
    content: `
      <p>
        Wie liest du am besten? Du kannst das später unter „Einstellungen“ ändern.
      </p>
      ${display(0)}`,
    end: '<p class="phone-end"><button type="button" class="button">Zu den Nachrichten</button></p>',
  }),

  offline: screen({
    title: 'Nachrichten',
    content: `
      ${refresh('gestern, 18:20')}
      <div class="notice notice-error">
        <p class="notice-label">Fehler</p>
        <p class="notice-title">Keine Verbindung zum Internet</p>
        <p>
          Das sind die Nachrichten von gestern. Aktualisiere sie, sobald dein Gerät wieder verbunden
          ist.
        </p>
      </div>
      ${newest}
      ${rows(NEWS)}`,
    end: areas('Nachrichten'),
  }),

  failed: screen({
    title: 'Nachrichten',
    content: `
      <div class="notice notice-error">
        <p class="notice-label">Fehler</p>
        <p class="notice-title">Die Nachrichten konnten nicht geladen werden</p>
        <p>Ist dein Gerät mit dem Internet verbunden?</p>
        <div class="actions">
          <button type="button" class="button-secondary">Erneut versuchen</button>
        </div>
      </div>`,
    end: areas('Nachrichten'),
  }),
}

/**
 * How the screens look. Sizes of text come from the tokens, those at 200 % from Android, which
 * enlarges small text more than large text
 * (https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/core/java/android/content/res/FontScaleConverterFactory.java).
 */
const STYLE = `
  .phone {
    --title: 30px;
    --heading: 22px;
    --body: 18px;
    --small: 16px;
    --margin: 20px;
    display: grid;
    grid-template: auto minmax(0, 1fr) auto / minmax(0, 1fr);
    block-size: 100vh;
    overflow: hidden;
    font-size: var(--body);
    color: var(--dbf-color-role-text);
    background: var(--dbf-color-role-background);
  }
  .phone.has-large-text { --title: 38px; --heading: 35px; --body: 30px; --small: 28px }
  @media (width >= 640px) { .phone { --margin: 36px } }
  .phone p, .phone h1, .phone h2 { margin: 0 }
  .phone svg { flex: none; inline-size: 1.5rem; block-size: 1.5rem }
  .phone a { text-decoration: none; color: var(--dbf-color-role-link) }

  .phone-status { padding: 12px var(--margin) 4px; font-size: 16px; font-weight: 600 }
  .phone-content { overflow: hidden; padding: 12px var(--margin) }
  .phone-content > * { max-inline-size: 34em }
  .phone h1 {
    font-size: var(--title);
    line-height: 1.15;
    letter-spacing: -0.02em;
    font-weight: 700;
    color: var(--dbf-color-role-heading);
    text-wrap: balance;
  }
  .phone h2 {
    margin-block: 36px 16px;
    font-size: var(--heading);
    line-height: 1.2;
    font-weight: 700;
    color: var(--dbf-color-role-heading);
  }
  .phone h1 + h2 { margin-block-start: 24px }
  .phone-content > p { margin-block-start: 20px }
  .phone-note, .phone-refresh p, .phone-row-note {
    font-size: var(--small);
    color: var(--dbf-color-role-text-muted);
  }
  .phone-content > .phone-note { margin-block-start: 12px }

  .phone-back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-block-size: 48px;
    margin-block: -8px 4px;
    font-weight: 600;
  }

  .phone-refresh {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    column-gap: 16px;
    margin-block: 8px;
  }
  .phone-action {
    min-block-size: 48px;
    font-weight: 600;
    text-decoration: underline;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 0.25em;
    color: var(--dbf-color-role-link);
  }
  .phone-newest { display: block; inline-size: 100%; block-size: auto }
  @media (height < 480px) { .phone-newest { display: none } }
  .phone .notice { margin-block: 8px 24px }
  .phone h1 + .notice { margin-block-start: 20px }

  .phone-rows, .phone-links { margin: 0; padding: 0; list-style: none }
  .phone-rows a {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 2px 16px;
    min-block-size: 56px;
    padding-block: 16px;
  }
  .phone-rows > li + li, .phone h1 + .phone-rows { border-block-start: 1px solid var(--dbf-color-role-border) }
  .phone h1 + .phone-rows { margin-block-start: 20px }
  .phone-row-title { font-weight: 600; line-height: 1.35 }
  .phone-row-note { grid-column: 1 }
  .phone-rows .icon { grid-area: 1 / 2 / span 2; color: var(--dbf-color-role-text-muted) }
  .phone-links a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-block-size: 48px;
    text-decoration: underline;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 0.25em;
  }
  .phone-content > p + .phone-links { margin-block-start: 8px }
  .phone-content > h2 + .phone-links { margin-block: -8px }
  .phone .description-list a { text-decoration: underline; text-underline-offset: 0.25em }

  .phone-questions { display: grid; gap: 32px; margin-block-start: 24px }
  .phone-questions .field-group { margin: 0 }
  .phone-questions .field-choice { line-height: 1.3 }
  .phone-switch { display: flex; justify-content: space-between; align-items: center; min-block-size: 48px }

  /* Areas that have no room side by side stand in two rows, so that all of them stay in view. */
  .phone-areas {
    display: flex;
    flex-wrap: wrap;
    row-gap: 8px;
    padding-block: 11px 20px;
    border-block-start: 1px solid var(--dbf-color-role-border);
    font-size: var(--small);
  }
  .phone-areas a {
    display: grid;
    flex: 1 0 0;
    justify-items: center;
    min-inline-size: max-content;
    gap: 4px;
    padding-inline: 8px;
    color: var(--dbf-color-role-text);
  }
  .phone-area-symbol {
    display: grid;
    place-items: center;
    inline-size: 56px;
    block-size: 32px;
    border-radius: 16px;
  }
  .phone-areas [aria-current] { font-weight: 600 }
  .phone-areas [aria-current] .phone-area-symbol {
    color: var(--dbf-color-role-on-selected);
    background: var(--dbf-color-role-selected);
  }
  .phone-end { padding: 16px var(--margin) 28px; border-block-start: 1px solid var(--dbf-color-role-border) }
`

/**
 * A page of the browser that shows a screen, with the CSS package as the sample pages of the
 * manual load it.
 *
 * @param {string} name - The name of the screen.
 * @param {boolean} [hasLargeText] - Whether text is twice as large as usual.
 * @returns {string} The HTML of the page.
 */
export function screenPage(name, hasLargeText = false) {
  if (!Object.hasOwn(SCREENS, name)) throw new Error(`There is no screen called ${name}.`)
  const html = SCREENS[name]
  return `<!doctype html>
    <html lang="de">
      <head>
        <link rel="stylesheet" href="/muster/muster.css">
        <style>${STYLE}</style>
      </head>
      <body>${hasLargeText ? html.replace('"phone"', '"phone has-large-text"') : html}</body>
    </html>`
}

/**
 * Writes the HTML of a page on which screens of the app stand side by side, each in a frame of its
 * own, for the overview of all layouts. It takes them from `/screen/<name>`.
 *
 * @param {string[]} names - Names of the screens.
 * @returns {string} The HTML.
 */
export function screensSideBySide(names) {
  const frames = names.map(
    (name) => `<iframe src="/screen/${name}" width="392" height="848" title="${name}"></iframe>`,
  )
  return `<!doctype html>
    <html lang="de">
      <head>
        <link rel="stylesheet" href="/muster/muster.css">
        <style>
          body {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 72px;
            block-size: 100vh;
            margin: 0;
            background: var(--dbf-color-role-surface-calm);
          }
          iframe {
            flex: none;
            border: 0;
            outline: 2px solid var(--dbf-color-role-border-control);
            zoom: 0.72;
          }
        </style>
      </head>
      <body>${frames.join('')}</body>
    </html>`
}
