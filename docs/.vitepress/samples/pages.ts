/**
 * The sample pages of the chapter about layouts (../samples.ts): their addresses, and the printed
 * samples of which each consists.
 *
 * @module
 */

/** A sample page. */
export interface SamplePage {
  /** Address, as the links of the samples name it. */
  path: string
  /** Title, without the name of the association behind it. */
  title: string
  /** What stands before the title in the browser, such as the news that an event is cancelled. */
  titleStart?: string
  /** What the page is about, for search engines and for whoever reads the HTML. */
  description: string
  /** Classes that give the frame of an app another look. */
  look?: string
  /** Address of the area in which the page lies, whose entry the header marks. */
  area?: string
  /** Address of the page of which this one shows another look: links to it mean this page, too. */
  variantOf?: string
  /** Its name in the breadcrumbs, where the title is too long for them. */
  name?: string
  /** Addresses of the pages above this one without the start page, for its breadcrumbs. */
  above?: string[]
  /** The samples that `<main>` holds, in their order. */
  parts: string[]
  /**
   * What a variant of a page changes in them, once each. A comment such as
   * `<!-- picture: event-cancelled -->` in the new words stands for that sample.
   */
  changes?: [string | RegExp, string][]
  /** The same for what surrounds the content. */
  frameChanges?: [string | RegExp, string][]
  /** Page of the manual that explains the layout, without a slash at its start. */
  explainedBy: string
}

/** What surrounds the content of a page. */
export interface Frame {
  /** Start of the addresses that have this frame. */
  below: string
  /** The sample of the whole page. */
  page: string
  /** The samples that belong into it. */
  parts: string[]
  /** What stands behind the title of every page. */
  titleEnd: string
  /** The first of the breadcrumbs: address and name. */
  start: [string, string]
  /** What is different in these samples below this address. */
  changes?: [RegExp, string][]
  /** The sample for a page to which only links lead. */
  missing: string
  /** What of it nobody should take for real: the end of the line above every sample page. */
  invented: string
}

/** The end of the line above every page of an app. */
const INVENTED_APP = 'Die App und ihre Inhalte sind erfunden.'

/** What every page of the app has inside an organisation. */
const IN_ORGANISATION: Omit<Frame, 'below'> = {
  page: 'app-page',
  parts: ['app-header', 'app-footer'],
  titleEnd: 'Bücherei Musterstadt – Prüfbuch',
  start: ['/pruefbuch/buecherei', 'Übersicht'],
  missing: 'missing-in-app',
  invented: INVENTED_APP,
}

/** What every page of a small app has, which takes the header of a website. */
const SMALL_APP: Omit<Frame, 'below'> = {
  page: 'app-page',
  parts: ['app-small-header', 'app-small-footer'],
  titleEnd: 'Bücherei Musterstadt – Leihregal',
  start: ['/leihregal', 'Ausleihen'],
  missing: 'missing-in-app',
  invented: INVENTED_APP,
}

/** What every page of a website has. */
const WEBSITE: Omit<Frame, 'below'> = {
  page: 'page',
  parts: ['header', 'footer'],
  titleEnd: 'Digitale Barrierefreiheit e.V.',
  start: ['/', 'Startseite'],
  missing: 'missing',
  invented: 'Beiträge, Termine, Projekte und Angebote sind erfunden.',
}

/** Before somebody has signed in there is no account, no area and so no menu: how the page looks stays in the strip. */
const SIGNED_OUT: [RegExp, string][] = [
  [/\n\s*<nav\s+class="navigation header-also-in-menu"[\s\S]*?<\/nav>/, ''],
  [/\n\s*<nav class="navigation header-areas"[\s\S]*?<\/nav>/, ''],
  [/(?<=class="appearance) header-also-in-menu/, ''],
]

/** Addresses of two forms in which somebody answers one question after the other: in an app and on a website. */
const FORM = '/leihregal/ausweis-beantragen'
const REPORT = '/barriere-melden/formular'

/** Address of a form with several questions on each page, for people who work in an app. */
const INSPECTION = '/pruefbuch/buecherei/neu'

/**
 * The end of the line above their pages: whoever tries them would take it for a fault that nothing is checked, and whoever
 * wants to report a barrier has to know that nobody reads this. Short enough for one line in a low window.
 */
const INVENTED_APPLICATION =
  'Die App ist erfunden. Das Formular prüft, speichert und verschickt nichts.'
const INVENTED_REPORT = 'Das Formular ist erfunden. Es prüft, speichert und verschickt nichts.'
const INVENTED_INSPECTION = 'Die App ist erfunden. Das Formular prüft und speichert nichts.'

/** A column that holds no areas, or more than a list of them, has no button that hides their names. */
const WITHOUT_COLUMN_BUTTON: [RegExp, string] = [
  /\n\s*<button class="app-column-button"[\s\S]*?<\/button>/,
  '',
]

/**
 * With everything in one column a wide window has room for the symbol of the button „Mehr Kontrast“ alone, right beside the
 * switch: the button at the end of the menu holds both, its symbol and its words.
 */
const CONTRAST_WITH_SYMBOL: [RegExp, string] = [
  /(?<=type="checkbox">\s*)Mehr Kontrast(?=\s*<\/label>)/,
  '<span class="icon icon-contrast" aria-hidden="true"></span>\n            <span>Mehr Kontrast</span>',
]

/** The frames; the first one that fits an address counts. */
export const FRAMES: Frame[] = [
  // Every page of this form names the form, too.
  {
    ...IN_ORGANISATION,
    below: INSPECTION,
    titleEnd: `Prüfung anlegen – ${IN_ORGANISATION.titleEnd}`,
    invented: INVENTED_INSPECTION,
  },
  { below: '/pruefbuch/buecherei', ...IN_ORGANISATION },
  // Other looks of its pages, which stand beside the app.
  { below: '/pruefbuch-', ...IN_ORGANISATION },
  // The account and the list of organisations belong to no organisation: no name of one, no areas.
  {
    ...IN_ORGANISATION,
    below: '/pruefbuch',
    titleEnd: 'Prüfbuch',
    changes: [
      [/\n\s*<p class="app-tenant">[\s\S]*?<\/p>/, ''],
      [/(?<=<nav class="navigation app-areas" aria-label=")Bereiche/, 'Konto'],
      WITHOUT_COLUMN_BUTTON,
      [/\n\s*<ul class="navigation-list">[\s\S]*?<\/ul>/, ''],
    ],
  },
  // Whoever has signed out belongs to no organisation any more.
  {
    ...SMALL_APP,
    below: '/leihregal/abmelden',
    titleEnd: 'Leihregal',
    changes: [[/\n\s*<p class="app-tenant">[\s\S]*?<\/p>/, ''], ...SIGNED_OUT],
  },
  // Every page of a form names the form behind its question, and in the strip to whom the answers go.
  {
    ...SMALL_APP,
    below: `${FORM}/`,
    titleEnd: 'Ausweis beantragen – Leihregal',
    changes: SIGNED_OUT,
    invented: INVENTED_APPLICATION,
  },
  {
    ...SMALL_APP,
    below: FORM,
    titleEnd: 'Leihregal',
    changes: SIGNED_OUT,
    invented: INVENTED_APPLICATION,
  },
  // What everybody may look at, also whoever has only just asked for a card.
  { ...SMALL_APP, below: '/leihregal/katalog', titleEnd: 'Leihregal', changes: SIGNED_OUT },
  { ...SMALL_APP, below: '/leihregal' },
  {
    ...WEBSITE,
    below: `${REPORT}/`,
    titleEnd: 'Barriere melden – Digitale Barrierefreiheit e.V.',
    invented: INVENTED_REPORT,
  },
  { ...WEBSITE, below: REPORT, invented: INVENTED_REPORT },
  { ...WEBSITE, below: '/' },
]

/** The organisation as the first thing in the column instead of behind the name of the app. */
const TENANT_IN_COLUMN: [RegExp, string][] = [
  WITHOUT_COLUMN_BUTTON,
  [/\n\s*<p class="app-tenant">[\s\S]*?<\/p>/, ''],
  [
    /(?<=<nav class="navigation app-areas" aria-label="Bereiche">)/,
    `
    <p class="app-tenant">
      <span class="app-tenant-label">Organisation<span
          class="visually-hidden">:</span></span>
      <strong>Bücherei Musterstadt</strong>
      <a href="/pruefbuch/organisationen"><span
          class="visually-hidden">Organisation </span>Wechseln</a>
    </p>`,
  ],
]

/** The pages of the manual whose printed scripts the sample pages run. */
export const SCRIPTS = [
  'komponenten/navigation',
  'komponenten/disclosure',
  'komponenten/tooltip',
  'komponenten/toggle-button',
  'komponenten/header',
  'komponenten/error-summary',
  'digital/bausteine',
]

/** Fills in the address, but for its postcode. */
const STREET_AND_TOWN: [RegExp, string][] = [
  [/(?<=autocomplete="address-line1")/, '\n        value="Musterweg 5"'],
  [/(?<=autocomplete="address-level2")/, '\n        value="Musterstadt"'],
]

/**
 * The same question once more, for somebody who changes an answer: it is there already, and both buttons lead back to all
 * answers.
 *
 * @param page - The page with the question.
 * @param changes - What fills in the answer.
 * @param form - Address of the form.
 * @returns The page to which „… ändern“ leads.
 */
const toChange = (
  page: SamplePage,
  changes: [string | RegExp, string][],
  form = FORM,
): SamplePage => ({
  ...page,
  path: `${page.path}/aendern`,
  changes: [
    ...(page.changes ?? []),
    ...changes,
    [/(?<=action=")[^"]*/, `${form}/pruefen`],
    [/(?<=class="button-secondary button-backward"\s+href=")[^"]*/, `${form}/pruefen`],
    // Here it is certain where the button leads, and only it keeps what somebody has changed.
    [
      /<button class="button">Weiter[\s\S]*?<\/button>/,
      '<button class="button">Änderung speichern</button>',
    ],
  ],
})

/** How many steps the form has: its three questions, and the page that shows all answers. */
const STEPS = 4

/**
 * A page of the form with the sign that shows how far somebody is. A page to which „… ändern“ leads
 * has none, because it is no step of its own.
 *
 * @param page - The page.
 * @param step - Which step it is, from 1 on.
 * @returns The page with its sign, and with the step at the start of its title in the browser.
 */
const atStep = (page: SamplePage, step: number): SamplePage => ({
  ...page,
  titleStart: `${page.titleStart ?? ''}Schritt ${step} von ${STEPS}: `,
  changes: [
    // First in the form, or above the title of a page that begins with one.
    [/(?<=novalidate>)|(?=<div class="app-head">)/, '\n  <!-- picture: step-indicator -->\n'],
    ['Schritt 2 von 4', `Schritt ${step} von ${STEPS}`],
    [
      /<span><\/span>\s*<span aria-current="step"><\/span>(?:\s*<span><\/span>)+/,
      Array.from({ length: STEPS }, (_, index) =>
        index + 1 === step ? '<span aria-current="step"></span>' : '<span></span>',
      ).join('\n    '),
    ],
    ...(page.changes ?? []),
  ],
})

/** The questions of the form, in their order. */
const NAME: SamplePage = {
  path: `${FORM}/name`,
  title: 'Wie heißt du?',
  description: 'Die erste Frage im Antrag auf einen Ausweis.',
  parts: ['question', 'form-help'],
  explainedBy: 'layouts/formular-in-schritten',
}
const PICK_UP: SamplePage = {
  path: `${FORM}/abholort`,
  title: 'Wo möchtest du Geräte abholen?',
  description: 'Die zweite Frage im Antrag auf einen Ausweis.',
  parts: ['question-choices', 'form-help'],
  explainedBy: 'layouts/formular-in-schritten',
}
const ADDRESS: SamplePage = {
  path: `${FORM}/adresse`,
  title: 'Wohin schicken wir den Ausweis?',
  description: 'Die letzte Frage im Antrag auf einen Ausweis.',
  parts: ['question-address', 'form-help'],
  explainedBy: 'layouts/formular-in-schritten',
}

/** The note about help on a website, where it stands inside another element. */
const HELP: [string, string] = ['<!-- form-help -->', '<!-- picture: form-help -->']

/** The questions of the form on the website. */
const BARRIER: SamplePage = {
  path: `${REPORT}/barriere`,
  title: 'Was hat nicht geklappt?',
  description: 'Die erste Frage, wenn du uns eine Barriere meldest.',
  parts: ['report-barrier'],
  changes: [HELP],
  explainedBy: 'layouts/formular-in-schritten',
}
const REPLY: SamplePage = {
  path: `${REPORT}/e-mail-adresse`,
  title: 'Wohin sollen wir antworten? (freiwillig)',
  description: 'Die letzte Frage, wenn du uns eine Barriere meldest.',
  parts: ['report-reply'],
  changes: [HELP],
  explainedBy: 'layouts/formular-in-schritten',
}

/** The last page of the form with several questions on each page. */
const DEADLINE: SamplePage = {
  path: `${INSPECTION}/frist`,
  title: 'Wer bis wann prüft',
  titleStart: 'Schritt 3 von 3: ',
  description: 'Die letzte Seite, auf der jemand eine Prüfung anlegt.',
  area: '/pruefbuch/buecherei/pruefungen',
  parts: ['questions-in-group', 'form-help'],
  explainedBy: 'layouts/formular-in-schritten',
}

/** All sample pages. */
export const PAGES: SamplePage[] = [
  {
    path: '/',
    title: 'Startseite',
    description: 'Muster einer Website des Vereins.',
    parts: ['missing'],
    explainedBy: 'layouts/',
  },
  {
    path: '/barriere-melden',
    title: 'Barriere melden',
    description: 'Wie du uns eine Barriere meldest und was danach passiert.',
    parts: ['text-page'],
    explainedBy: 'layouts/website',
  },
  {
    path: REPORT,
    title: 'Barriere mit einem Formular melden',
    name: 'Mit einem Formular',
    description: 'Zwei Fragen, dann ist deine Meldung bei uns.',
    above: ['/barriere-melden'],
    parts: ['report-start'],
    changes: [HELP],
    explainedBy: 'layouts/formular-in-schritten',
  },
  BARRIER,
  toChange(
    BARRIER,
    [
      [
        '></textarea>',
        '>Auf der Seite „Termine“ hat eine Zeichnung keinen Alternativtext. Ich weiß deshalb nicht, was sie zeigt.</textarea>',
      ],
    ],
    REPORT,
  ),
  REPLY,
  toChange(REPLY, [[/(?=\n\s*aria-invalid)/, '\n        value="kim@example.org"']], REPORT),
  {
    path: `${REPORT}/pruefen`,
    title: 'Prüf deine Antworten',
    description: 'Alle Antworten auf einen Blick, bevor deine Meldung abgeschickt wird.',
    parts: ['report-check'],
    changes: [HELP],
    explainedBy: 'layouts/formular-in-schritten',
  },
  {
    path: `${REPORT}/gemeldet`,
    title: 'Danke, deine Meldung ist da',
    description: 'Wann du eine Antwort bekommst.',
    parts: ['report-sent'],
    changes: [HELP],
    explainedBy: 'layouts/formular-in-schritten',
  },
  {
    path: '/mitglied-werden',
    title: 'Mitglied werden',
    description: 'Was du als Mitglied tun kannst und wie du Mitglied wirst.',
    area: '/verein',
    parts: ['opening', 'landing-page', 'note-about-drawing-beside-headings'],
    explainedBy: 'layouts/landingpage',
  },
  {
    path: '/mitglied-werden-mit-ring',
    title: 'Mitglied werden',
    description: 'Was du als Mitglied tun kannst und wie du Mitglied wirst.',
    area: '/verein',
    variantOf: '/mitglied-werden',
    parts: ['opening-with-ring', 'landing-page'],
    explainedBy: 'layouts/landingpage',
  },
  {
    path: '/mitglied-werden-mit-grossen-worten',
    title: 'Mitglied werden',
    description: 'Was du als Mitglied tun kannst und wie du Mitglied wirst.',
    area: '/verein',
    variantOf: '/mitglied-werden',
    parts: ['opening-with-words', 'landing-page'],
    explainedBy: 'layouts/landingpage',
  },
  {
    path: '/beitraege',
    title: 'Beiträge',
    description: 'Was uns beschäftigt: Technik, Recht und Erfahrungen aus dem Alltag.',
    parts: ['posts'],
    explainedBy: 'layouts/beitraege',
  },
  {
    path: '/beitraege-mit-grossem-bild',
    title: 'Beiträge',
    description: 'Was uns beschäftigt: Technik, Recht und Erfahrungen aus dem Alltag.',
    variantOf: '/beitraege',
    parts: ['posts'],
    changes: [['class="collection-item"', 'class="collection-item collection-item-large"']],
    explainedBy: 'layouts/beitraege',
  },
  {
    path: '/beitraege-als-cards',
    title: 'Beiträge',
    description: 'Was uns beschäftigt: Technik, Recht und Erfahrungen aus dem Alltag.',
    variantOf: '/beitraege',
    parts: ['posts-as-cards'],
    explainedBy: 'layouts/beitraege',
  },
  {
    path: '/beitraege/overlay-tools',
    title: 'Overlay-Tools sind keine Lösung',
    name: 'Overlay-Tools',
    description:
      'Warum Overlay-Tools keine echte Barrierefreiheit schaffen und was wirklich hilft.',
    area: '/beitraege',
    above: ['/beitraege'],
    parts: ['post', 'note-about-drawing', 'post-end'],
    explainedBy: 'layouts/beitraege',
  },
  {
    path: '/termine',
    title: 'Termine',
    description: 'Unsere nächsten Veranstaltungen und was dir die Teilnahme leichter macht.',
    parts: ['events'],
    explainedBy: 'layouts/termine',
  },
  {
    path: '/keine-termine',
    title: 'Termine',
    description: 'Unsere nächsten Veranstaltungen und was dir die Teilnahme leichter macht.',
    variantOf: '/termine',
    parts: ['events-head', 'no-events'],
    explainedBy: 'layouts/termine',
  },
  {
    path: '/termine/websites-mit-der-tastatur-bedienen',
    title: 'Websites mit der Tastatur bedienen',
    name: 'Mit der Tastatur',
    description: 'Ein Abend zum Ausprobieren am 9. April 2027, online und mit Untertiteln.',
    area: '/termine',
    above: ['/termine'],
    parts: ['event'],
    explainedBy: 'layouts/termine',
  },
  {
    path: '/abgesagter-termin',
    title: 'Websites mit der Tastatur bedienen',
    name: 'Mit der Tastatur',
    titleStart: 'Abgesagt: ',
    description: 'Dieser Termin fällt aus. Hier steht, wie es weitergeht.',
    area: '/termine',
    variantOf: '/termine/websites-mit-der-tastatur-bedienen',
    above: ['/termine'],
    parts: ['event'],
    changes: [
      [/<div class="page-head">[\s\S]*?\n<\/div>/, '<!-- picture: event-cancelled -->'],
      [/<p>\s*<time [\s\S]*?<\/p>/, '<!-- picture: event-cancelled-day -->'],
      // Nobody can register any more.
      [/\n {6}<p>\s*<a\s+class="call-to-action"[\s\S]*?<\/p>/, ''],
      [/\n {6}<div>\s*<dt>Anmelden bis<\/dt>[\s\S]*?<\/div>/, ''],
      [/<br>\s*Den Link bekommst du nach der Anmeldung\./, ''],
      // Nobody has to name a wish any more, but people still have questions.
      ['<h2>Fragen und Wünsche</h2>', '<h2>Fragen</h2>'],
      [
        /Brauchst du etwas, das hier nicht steht\?[\s\S]*?März\./,
        'Hast du Fragen? Ruf uns an oder schreib uns:',
      ],
    ],
    explainedBy: 'layouts/termine',
  },
  {
    path: '/termine/websites-mit-der-tastatur-bedienen/anmelden',
    title: 'Zum Termin anmelden',
    name: 'Anmelden',
    description: 'Anmeldung zu „Websites mit der Tastatur bedienen“ am 9. April 2027.',
    area: '/termine',
    above: ['/termine', '/termine/websites-mit-der-tastatur-bedienen'],
    parts: ['event-registration'],
    explainedBy: 'layouts/termine',
  },
  {
    path: '/termine/websites-mit-der-tastatur-bedienen/angemeldet',
    title: 'Du bist zum Termin angemeldet',
    name: 'Angemeldet',
    description: 'Wo dein Link zum Termin steht und wie du dich wieder abmeldest.',
    area: '/termine',
    above: ['/termine', '/termine/websites-mit-der-tastatur-bedienen'],
    parts: ['event-registered'],
    explainedBy: 'layouts/termine',
  },
  {
    path: '/projekte',
    title: 'Projekte',
    description: 'Woran wir arbeiten, was daraus geworden ist und wo du mitmachen kannst.',
    parts: ['projects'],
    explainedBy: 'layouts/projekte',
  },
  {
    path: '/projekte/formulare-ohne-maus',
    title: 'Formulare ohne Maus',
    description:
      'Wer keine Maus bedienen kann, füllt Anträge der Stadt Musterstadt jetzt selbst aus.',
    area: '/projekte',
    above: ['/projekte'],
    parts: ['project', 'note-about-drawing-beside-headings'],
    explainedBy: 'layouts/projekte',
  },
  {
    path: '/newsletter',
    title: 'Newsletter',
    description: 'Einmal im Monat: Termine, Beiträge und Änderungen im Recht.',
    parts: ['newsletter'],
    explainedBy: 'layouts/newsletter',
  },
  {
    path: '/newsletter/bestellt',
    title: 'Schau in dein Postfach',
    description: 'Wir haben dir eine E-Mail geschickt, mit der du deine Adresse bestätigst.',
    parts: ['newsletter-sent'],
    explainedBy: 'layouts/newsletter',
  },
  {
    path: '/newsletter/bestaetigt',
    title: 'Alles bestätigt',
    description: 'Du bekommst jetzt unseren Newsletter.',
    parts: ['newsletter-confirmed'],
    explainedBy: 'layouts/newsletter',
  },
  {
    path: '/newsletter/abbestellen',
    title: 'Newsletter abbestellen',
    description: 'Danach bekommst du keine Ausgabe mehr.',
    parts: ['newsletter-leave'],
    explainedBy: 'layouts/newsletter',
  },
  {
    path: '/newsletter/abbestellt',
    title: 'Du hast den Newsletter abbestellt',
    description: 'Du bekommst keine Ausgabe mehr.',
    parts: ['newsletter-left'],
    explainedBy: 'layouts/newsletter',
  },
  {
    path: '/newsletter/2026-12',
    title: 'Newsletter vom Dezember 2026',
    name: 'Dezember 2026',
    description: 'Overlay-Tools sind keine Lösung, dazu unsere nächsten Termine.',
    above: ['/newsletter'],
    parts: ['newsletter-issue', 'note-about-drawing'],
    explainedBy: 'layouts/newsletter',
  },
  {
    path: '/pruefbuch/buecherei/pruefungen',
    title: 'Prüfungen',
    description: 'Muster einer App, in der eine Organisation ihre Prüfungen verwaltet.',
    parts: ['app-list'],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch/buecherei/pruefungen/website',
    title: 'Website der Bücherei',
    description: 'Stand, Frist und offene Mängel einer Prüfung.',
    area: '/pruefbuch/buecherei/pruefungen',
    above: ['/pruefbuch/buecherei/pruefungen'],
    parts: ['app-entry'],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch/buecherei/nicht-gefunden',
    title: 'Seite nicht gefunden',
    description: 'Unter dieser Adresse gibt es nichts, was du sehen kannst.',
    parts: ['app-not-found'],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch/organisationen',
    title: 'Organisation wechseln',
    description: 'Alle Organisationen, in denen du arbeitest.',
    parts: ['app-tenants'],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch/konto',
    title: 'Mein Konto',
    description: 'Deine Angaben und deine Rollen.',
    parts: ['app-account'],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch/abmelden',
    title: 'Du bist abgemeldet',
    description: 'Was du gemacht hast, ist gespeichert.',
    parts: ['app-signed-out'],
    // Before somebody has signed in there is no account and so no menu.
    frameChanges: [
      [/\n\s*<nav class="navigation" aria-label="Konto">[\s\S]*?<\/nav>/, ''],
      [/\n\s*<nav class="navigation app-areas"[\s\S]*?<\/nav>/, ''],
    ],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch-mit-stoerung',
    title: 'Prüfungen',
    description: 'Muster einer App, in der gerade etwas nicht funktioniert.',
    variantOf: '/pruefbuch/buecherei/pruefungen',
    parts: ['app-list'],
    changes: [[/(?<=Prüfung anlegen<\/a>\n<\/div>)/, '\n\n<!-- picture: app-trouble -->']],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch-ohne-treffer',
    title: 'Prüfungen',
    titleStart: 'Suche nach „Rathaus“ – ',
    description: 'Muster einer Suche, die nichts findet.',
    variantOf: '/pruefbuch/buecherei/pruefungen',
    parts: ['app-list'],
    changes: [
      ['size="32">', 'size="32"\n      value="Rathaus">'],
      [/<p class="app-count">[\s\S]*<\/table>\n<\/div>/, '<!-- picture: app-nothing-found -->'],
    ],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch-testumgebung',
    title: 'Prüfungen',
    titleStart: 'Testumgebung: ',
    description: 'Muster einer App, in der jemand nur übt.',
    variantOf: '/pruefbuch/buecherei/pruefungen',
    parts: ['app-list'],
    frameChanges: [[/<a class="app-name"[\s\S]*?<\/a>/, '<!-- picture: app-test-name -->']],
    explainedBy: 'layouts/app-im-browser',
  },
  {
    path: '/pruefbuch-in-dunkelblau',
    title: 'Prüfungen',
    description: 'Muster einer App mit dunkelblauem Kopf und schlichter Spalte.',
    variantOf: '/pruefbuch/buecherei/pruefungen',
    look: 'app-frame-emphasis app-frame-plain-column',
    parts: ['app-list'],
    explainedBy: 'komponenten/app-frame',
  },
  {
    path: '/pruefbuch-in-dunkelblau-mit-heller-spalte',
    title: 'Prüfungen',
    description: 'Muster einer App mit dunkelblauem Kopf und hellblauer Spalte.',
    variantOf: '/pruefbuch/buecherei/pruefungen',
    look: 'app-frame-emphasis',
    parts: ['app-list'],
    explainedBy: 'komponenten/app-frame',
  },
  {
    path: '/pruefbuch-in-einer-spalte',
    title: 'Prüfungen',
    description: 'Muster einer App, in der alles in einer Spalte steht.',
    variantOf: '/pruefbuch/buecherei/pruefungen',
    look: 'app-frame-in-one-column',
    parts: ['app-list'],
    frameChanges: [WITHOUT_COLUMN_BUTTON, CONTRAST_WITH_SYMBOL],
    explainedBy: 'komponenten/app-frame',
  },
  {
    path: '/pruefbuch-mit-organisation-in-der-spalte',
    title: 'Prüfungen',
    description: 'Muster einer App, deren Organisation über den Bereichen steht.',
    variantOf: '/pruefbuch/buecherei/pruefungen',
    parts: ['app-list'],
    frameChanges: TENANT_IN_COLUMN,
    explainedBy: 'komponenten/app-frame',
  },
  {
    path: '/leihregal',
    title: 'Ausleihen',
    description: 'Muster einer kleinen App mit dem Header einer Website.',
    parts: ['app-small-list'],
    explainedBy: 'komponenten/app-frame',
  },
  {
    path: '/leihregal/konto',
    title: 'Mein Konto',
    description: 'Deine Angaben.',
    parts: ['missing-in-app'],
    explainedBy: 'komponenten/app-frame',
  },
  {
    path: '/leihregal/abmelden',
    title: 'Du bist abgemeldet',
    description: 'Was du gemacht hast, ist gespeichert.',
    parts: ['app-signed-out'],
    changes: [['/pruefbuch/buecherei/pruefungen', '/leihregal']],
    explainedBy: 'komponenten/app-frame',
  },
  {
    path: FORM,
    title: 'Ausweis beantragen',
    description: 'Vier Schritte, dann kommt der Ausweis mit der Post.',
    parts: ['application-start', 'form-help'],
    explainedBy: 'layouts/formular-in-schritten',
  },
  atStep(NAME, 1),
  toChange(NAME, [[/(?=\n\s*aria-required)/, '\n      value="Kim Beispiel"']]),
  atStep(PICK_UP, 2),
  toChange(PICK_UP, [['value="bus"', 'value="bus"\n          checked']]),
  atStep(ADDRESS, 3),
  toChange(ADDRESS, [
    ...STREET_AND_TOWN,
    [/(?<=autocomplete="postal-code")/, '\n        value="12345"'],
  ]),
  atStep(
    {
      ...ADDRESS,
      path: `${FORM}/adresse-mit-fehler`,
      titleStart: 'Fehler: ',
      description: 'Eine Frage, deren Antwort noch nicht stimmt.',
      changes: [
        ...STREET_AND_TOWN,
        // At the beginning of the form, above the step and the question.
        [/(?<=novalidate>)/, '\n  <!-- picture: address-errors -->'],
        [
          /<div class="field">\s*<label class="field-label" for="plz">[\s\S]*?<\/div>/,
          '<!-- picture: postcode-with-error -->',
        ],
      ],
    },
    3,
  ),
  atStep(
    {
      path: `${FORM}/pruefen`,
      title: 'Prüf deine Antworten',
      description: 'Alle Antworten auf einen Blick, bevor der Antrag abgeschickt wird.',
      parts: ['check-answers', 'form-help'],
      explainedBy: 'layouts/formular-in-schritten',
    },
    4,
  ),
  {
    path: `${FORM}/beantragt`,
    title: 'Dein Antrag ist angekommen',
    description: 'Wann der Ausweis kommt und was bis dahin schon geht.',
    parts: ['application-sent', 'form-help'],
    explainedBy: 'layouts/formular-in-schritten',
  },
  {
    path: INSPECTION,
    title: 'Was geprüft wird',
    titleStart: 'Schritt 1 von 3: ',
    description: 'Die erste Seite, auf der jemand eine Prüfung anlegt.',
    area: '/pruefbuch/buecherei/pruefungen',
    parts: ['inspection-subject', 'form-help'],
    explainedBy: 'layouts/formular-in-schritten',
  },
  {
    path: `${INSPECTION}/anforderungen`,
    title: 'Wie viel geprüft wird',
    titleStart: 'Schritt 2 von 3: ',
    description: 'Die zweite Seite, auf der jemand eine Prüfung anlegt.',
    area: '/pruefbuch/buecherei/pruefungen',
    parts: ['inspection-requirements', 'form-help'],
    explainedBy: 'layouts/formular-in-schritten',
  },
  DEADLINE,
  {
    ...DEADLINE,
    path: `${INSPECTION}/frist-mit-fehlern`,
    titleStart: `Fehler: ${DEADLINE.titleStart}`,
    description: 'Eine Seite, auf der zwei Antworten noch nicht stimmen.',
    changes: [
      // At the beginning of the form, above the step and the title.
      [/(?<=novalidate>)/, '\n  <!-- picture: inspection-errors -->'],
      [
        /(?<=role="radiogroup"\s+aria-required="true"\s+aria-invalid=")false/,
        'true"\n      aria-describedby="person-error',
      ],
      [
        /(?<=Person<\/legend>)/,
        '\n      <p class="field-error" id="person-error">Fehler: Wähle aus, wer prüft.</p>',
      ],
      ['value="kim"', 'value="kim"\n            id="person"'],
      [
        /(?<=Zum Beispiel 30\.4\.2027\s*<\/p>)/,
        '\n      <p class="field-error" id="frist-error">Fehler: Gib die Frist als Datum ein, etwa 30.4.2027.</p>',
      ],
      [/(?<=size="10")/, '\n        value="Ende April"'],
      ['aria-describedby="frist-hint"', 'aria-describedby="frist-hint frist-error"'],
      [/(?<=value="Ende April"\s+aria-required="true"\s+aria-invalid=")false/, 'true'],
    ],
  },
  {
    path: '/pruefbuch/buecherei/pruefungen/ferienprogramm',
    titleStart: 'Prüfung angelegt: ',
    title: 'Website zum Ferienprogramm',
    description: 'Muster einer Prüfung, die jemand gerade angelegt hat.',
    area: '/pruefbuch/buecherei/pruefungen',
    above: ['/pruefbuch/buecherei/pruefungen'],
    parts: ['inspection-created'],
    explainedBy: 'layouts/formular-in-schritten',
  },
]
