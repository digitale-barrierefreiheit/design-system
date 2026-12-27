/**
 * The talk that people can go through on the page of the Carousel (docs/komponenten/carousel.md, D-107): its 13 slides
 * in their order, which scripts/slides/draw.mjs draws, and all their words as text. Three of them were drawn for it
 * (`finishedTalk()` in scripts/slides/layouts.mjs), because a finished talk leaves no field empty. A unit test compares
 * the words with those on the slides (tests/unit/slides.spec.ts).
 *
 * @module
 */

/** A slide of the talk. */
export interface Slide {
  /** Its name in scripts/slides/layouts.mjs, which is also that of its picture in docs/public/slides/. */
  name: string
  /** What it says in one sentence, for people who do not see it: its title, except for a new part. */
  alt: string
  /** Its title. */
  title: string
  /** Its other words, without the number and the name of the association at its foot. */
  text: string
}

/** The slides of the talk in their order. */
export const TALK: Slide[] = [
  {
    name: 'talk-title',
    alt: 'Titelfolie „Inklusion beginnt online“',
    title: 'Inklusion beginnt online',
    text: 'Wofür wir stehen. Digitale Barrierefreiheit e.V.',
  },
  {
    name: 'section-1-of-3',
    alt: 'Teil 1 von 3: Wo Barrieren stehen',
    title: 'Wo Barrieren stehen',
    text: '1 von 3 Teilen',
  },
  {
    name: 'chart',
    alt: 'Zu wenig Kontrast ist der häufigste Fehler auf Startseiten',
    title: 'Zu wenig Kontrast ist der häufigste Fehler auf Startseiten',
    text: 'Zu wenig Kontrast: 83,9\u202f%. Bild ohne Alternativtext: 53,1\u202f%. Feld ohne Beschriftung: 51,0\u202f%. Leerer Link: 46,3\u202f%. Leerer Button: 30,6\u202f%. Sprache nicht angegeben: 13,5\u202f%. Anteil der Startseiten mit diesem Fehler. Quelle: WebAIM Million 2026',
  },
  {
    name: 'picture',
    alt: 'Zu blasse Schrift können viele nicht lesen',
    title: 'Zu blasse Schrift können viele nicht lesen',
    text: 'Links: zu wenig Kontrast (1,9\u202f:\u202f1). Rechts: genug Kontrast (13,2\u202f:\u202f1). Auf einem Smartphone steht, links in blasser und rechts in dunkler Schrift: „Linie 45. Der Bus fällt heute aus. Nächster Bus: morgen, 6:20\u202fUhr“',
  },
  {
    name: 'comparison',
    alt: 'Ein guter Link sagt, wohin er führt',
    title: 'Ein guter Link sagt, wohin er führt',
    text: 'Unklar: „Hier klicken“. Klar: „Fahrplan der Linie 45“',
  },
  {
    name: 'section',
    alt: 'Teil 2 von 3: Wen Barrieren treffen',
    title: 'Wen Barrieren treffen',
    text: '2 von 3 Teilen',
  },
  {
    name: 'key-figure',
    alt: 'In Deutschland lesen und schreiben 6,2 Millionen Erwachsene nur eingeschränkt',
    title: '6,2 Millionen Erwachsene in Deutschland können nur eingeschränkt lesen und schreiben',
    text: 'Deutsch sprechende Erwachsene von 18 bis 64 Jahren. Quelle: LEO-Studie 2018',
  },
  {
    name: 'quotation',
    alt: 'Zitat „Nichts über uns ohne uns“',
    title: '„Nichts über uns ohne uns“',
    text: 'Grundsatz der Behindertenbewegung',
  },
  {
    name: 'section-3-of-3',
    alt: 'Teil 3 von 3: Was dagegen hilft',
    title: 'Was dagegen hilft',
    text: '3 von 3 Teilen',
  },
  {
    name: 'text',
    alt: 'Gegen digitale Barrieren tun wir vier Dinge',
    title: 'Gegen digitale Barrieren tun wir vier Dinge',
    text: 'Aufklären: Barrieren sichtbar machen. Vernetzen: Menschen zusammenbringen. Beraten: unabhängig und gemeinnützig. Verändern: Übersehenes zum Thema machen',
  },
  {
    name: 'talk-rules',
    alt: 'Vier Regeln helfen auf jeder Website',
    title: 'Vier Regeln helfen auf jeder Website',
    text: 'Kontrast: Text gut lesbar. Tastatur: alles erreichbar. Untertitel: für jedes Video. Sprache: kurze Sätze',
  },
  {
    name: 'talk-closing',
    alt: 'Teilhabe darf nicht an einem Bildschirm scheitern',
    title: 'Teilhabe darf nicht an einem Bildschirm scheitern',
    text: 'Digitale Barrierefreiheit e.V., digitale-barrierefreiheit.org, verein@digitale-barrierefreiheit.org',
  },
  {
    name: 'chart-values',
    alt: 'Tabelle: So oft haben Startseiten die sechs häufigsten Fehler',
    title: 'So oft haben Startseiten diese Fehler',
    text: 'Alle Werte zu Folie 3 in einer Tabelle mit den Spalten „Fehler“ und „Anteil der Startseiten“. Quelle: WebAIM Million 2026',
  },
]
