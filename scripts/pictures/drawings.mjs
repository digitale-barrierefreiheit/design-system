/**
 * Every drawing of the design system by its name. Its title, its alternative text and what it is for stand in
 * pictures/pictures.json.
 *
 * @module
 */
import { calendar, money, myTopic, papers, roundTable, vote } from './scenes/association.mjs'
import {
  readingAloud,
  subtitles,
  sunlight,
  tabKey,
  websiteCheck,
  zoom,
} from './scenes/barriers.mjs'
import { aiDraft, contact, newspaper, reportBarrier } from './scenes/contact.mjs'
import { law, platform, signIn, standard } from './scenes/everyday.mjs'

/** Each of them returns a picture: SVG as text. */
export const drawings = {
  'round-table': roundTable,
  vote,
  'my-topic': myTopic,
  calendar,
  papers,
  money,
  contact,
  'report-barrier': reportBarrier,
  newspaper,
  'ai-draft': aiDraft,
  'tab-key': tabKey,
  zoom,
  'reading-aloud': readingAloud,
  sunlight,
  subtitles,
  'website-check': websiteCheck,
  law,
  standard,
  'sign-in': signIn,
  platform,
}
