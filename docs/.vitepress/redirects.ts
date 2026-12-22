/**
 * Addresses of the manual that have changed. Every address that was published once keeps leading to
 * its page: people have saved it, and other websites link it. GitHub Pages cannot answer with a
 * redirect of its own, so the build writes a small page at each old address, which passes the
 * reader on at once and keeps the section in the link (`#varianten`). Without JavaScript the page
 * refreshes after 0 seconds (technique H76), and a browser that blocks refreshes shows its link.
 *
 * @module
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

/** A page that has moved. */
interface Move {
  /** Published address, without the base path and without `.html`. */
  from: string
  /** Address of the page today. */
  to: string
  /** Name of the page today, as HTML: the words of the link. */
  name: string
}

/** Every page that has moved, by its published address. */
const MOVES: Move[] = [
  // The components carry their English names (D-076).
  { from: '/komponenten/karte', to: '/komponenten/card', name: '<span lang="en">Card</span>' },
  { from: '/komponenten/meldung', to: '/komponenten/notice', name: '<span lang="en">Notice</span>' },
  { from: '/komponenten/radiobutton', to: '/komponenten/radio-button', name: '<span lang="en">Radio Button</span>' },
  { from: '/komponenten/textfeld', to: '/komponenten/text-field', name: '<span lang="en">Text Field</span>' },
]

/**
 * Writes a page at every old address.
 *
 * @param outDir - Folder of the built manual.
 * @param base - Path under which the manual is served, with a slash at both ends.
 */
export function writeRedirects(outDir: string, base: string): void {
  for (const { from, to, name } of MOVES) {
    const target = base + to.slice(1)
    const file = join(outDir, `${from}.html`)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(
      file,
      `<!doctype html>
<html lang="de-DE">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <title>Diese Seite ist umgezogen – Digitale Barrierefreiheit e.V.</title>
    <script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
    <noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
  </head>
  <body>
    <p>Diese Seite ist umgezogen. <a href="${target}">Zur Seite ${name}</a></p>
  </body>
</html>
`,
    )
  }
}
