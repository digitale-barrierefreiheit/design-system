/**
 * VitePress configuration of the design system manual: German, static, no third-party requests.
 * The navigation and sidebar defined here are read by the custom theme in ./theme.
 *
 * @module
 */
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

/** Sidebar of the manual: chapters and their pages, in reading order. */
const sidebar = [
  {
    text: 'Einstieg',
    items: [
      { text: 'Über dieses Design-System', link: '/' },
      { text: 'Haltung und Prinzipien', link: '/marke/prinzipien' },
    ],
  },
  {
    text: 'Marke',
    items: [
      { text: 'Logo', link: '/marke/logo' },
      { text: 'Farben', link: '/marke/farben' },
      { text: 'Typografie', link: '/marke/typografie' },
      { text: 'Motive aus dem Logo', link: '/marke/motive' },
      { text: 'Sprache und Ton', link: '/marke/sprache' },
    ],
  },
  {
    text: 'Digitale Gestaltung',
    items: [
      { text: 'Bausteine für Seiten', link: '/digital/bausteine' },
      { text: 'Design-Tokens', link: '/digital/tokens' },
    ],
  },
  {
    text: 'Komponenten',
    items: [
      { text: 'Übersicht', link: '/komponenten/' },
      { text: 'Button', link: '/komponenten/button' },
    ],
  },
]

export default defineConfig({
  lang: 'de-DE',
  title: 'Design-System',
  titleTemplate: ':title – Digitale Barrierefreiheit e.V.',
  description:
    'Das Design-System von Digitale Barrierefreiheit e.V.: Marke, Gestaltung, Komponenten, Druck und digitale Medien.',
  cleanUrls: true,
  lastUpdated: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  markdown: {
    anchor: { permalink: undefined },
    config(md) {
      // The custom theme has no copy function: drop VitePress's empty, English copy button, which
      // would be an invisible tab stop (2.4.7, 4.1.2).
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (...args) =>
        fence(...args).replace(/<button[^>]*class="copy"[^>]*><\/button>/, '')

      // Wide tables scroll inside their own region instead of widening the page (reflow at 320 px).
      // Each region is named after the heading above the table, so that every name is unique.
      md.renderer.rules.table_open = (tokens, index, _options, env) => {
        let heading = ''
        for (let i = index - 1; i >= 0; i--) {
          if (tokens[i].type === 'heading_open') {
            heading = tokens[i + 1].content.replace(/`/g, '')
            break
          }
        }
        env.tableCount = (env.tableCount ?? 0) + 1
        env.tableLabels ??= new Map()
        const base = heading ? `Tabelle: ${heading}` : 'Tabelle'
        const seen = (env.tableLabels.get(base) ?? 0) + 1
        env.tableLabels.set(base, seen)
        const label = seen > 1 ? `${base} (${seen})` : base
        return `<div class="table-scroll" role="region" aria-label="${md.utils.escapeHtml(label)}" tabindex="0"><table>\n`
      }
      md.renderer.rules.table_close = () => '</table></div>\n'
    },
  },
  themeConfig: {
    sidebar,
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
