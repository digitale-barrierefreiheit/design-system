/**
 * What people choose from in the examples on the page of the Selection List (docs/komponenten/selection-list.md, D-101),
 * which the library (D-083) shows, and in the lists of its tests (tests/e2e/selection-list.ts).
 *
 * @module
 */
import type { DbfSelectionOption } from '@digitale-barrierefreiheit/vue'

/** The official languages of the European Union and others that many people speak here, the most frequent ones first. */
export const LANGUAGES: DbfSelectionOption[] = [
  { value: 'ar', label: 'Arabisch' },
  { value: 'de', label: 'Deutsch' },
  { value: 'gsg', label: 'Deutsche Gebärdensprache', synonyms: ['DGS'] },
  { value: 'en', label: 'Englisch' },
  { value: 'pl', label: 'Polnisch' },
  { value: 'ru', label: 'Russisch' },
  { value: 'tr', label: 'Türkisch' },
  { value: 'uk', label: 'Ukrainisch' },
  { value: 'bg', label: 'Bulgarisch' },
  { value: 'da', label: 'Dänisch' },
  { value: 'et', label: 'Estnisch' },
  { value: 'fi', label: 'Finnisch' },
  { value: 'fr', label: 'Französisch' },
  { value: 'el', label: 'Griechisch' },
  { value: 'ga', label: 'Irisch', synonyms: ['Gälisch'] },
  { value: 'it', label: 'Italienisch' },
  { value: 'hr', label: 'Kroatisch' },
  { value: 'lv', label: 'Lettisch' },
  { value: 'lt', label: 'Litauisch' },
  { value: 'mt', label: 'Maltesisch' },
  { value: 'nl', label: 'Niederländisch', synonyms: ['Holländisch', 'Flämisch'] },
  { value: 'pt', label: 'Portugiesisch' },
  { value: 'ro', label: 'Rumänisch' },
  { value: 'sv', label: 'Schwedisch' },
  { value: 'sk', label: 'Slowakisch' },
  { value: 'sl', label: 'Slowenisch' },
  { value: 'es', label: 'Spanisch' },
  { value: 'cs', label: 'Tschechisch' },
  { value: 'hu', label: 'Ungarisch' },
]

/**
 * One success criterion, which people also find by its number.
 *
 * @param value - Its number.
 * @param name - Its name in the German translation of the WCAG.
 * @param synonyms - Further words for it.
 * @returns The option.
 */
const criterion = (value: string, name: string, ...synonyms: string[]): DbfSelectionOption => ({
  value,
  label: `${value} ${name}`,
  synonyms,
})

/** The 24 success criteria of level AA in WCAG 2.2, in the order of their numbers. */
export const CRITERIA: DbfSelectionOption[] = [
  criterion('1.2.4', 'Untertitel (Live)'),
  criterion('1.2.5', 'Audiodeskription (aufgezeichnet)'),
  criterion('1.3.4', 'Bildschirmausrichtung'),
  criterion('1.3.5', 'Bestimmung des Eingabezwecks'),
  criterion('1.4.3', 'Kontrast (Minimum)', 'Farben'),
  criterion('1.4.4', 'Textgröße ändern', 'Vergrößern'),
  criterion('1.4.5', 'Bilder eines Textes'),
  criterion('1.4.10', 'Umfluss', 'Reflow', 'Zoom'),
  criterion('1.4.11', 'Nicht-Text-Kontrast'),
  criterion('1.4.12', 'Textabstand'),
  criterion('1.4.13', 'Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus'),
  criterion('2.4.5', 'Verschiedene Methoden'),
  criterion('2.4.6', 'Überschriften und Beschriftungen'),
  criterion('2.4.7', 'Fokus sichtbar', 'Tastatur'),
  criterion('2.4.11', 'Fokus nicht verdeckt (Minimum)', 'Tastatur'),
  criterion('2.5.7', 'Ziehbewegungen'),
  criterion('2.5.8', 'Zielgröße (Minimum)'),
  criterion('3.1.2', 'Sprache von Teilen'),
  criterion('3.2.3', 'Konsistente Navigation'),
  criterion('3.2.4', 'Konsistente Erkennung'),
  criterion('3.3.3', 'Fehlerempfehlung'),
  criterion('3.3.4', 'Fehlervermeidung (rechtliche, finanzielle, Daten)'),
  criterion('3.3.8', 'Barrierefreie Authentifizierung (Minimum)'),
  criterion('4.1.3', 'Statusmeldungen'),
]
