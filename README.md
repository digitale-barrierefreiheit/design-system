# Design system of Digitale Barrierefreiheit e.V.

This repository is the design DNA of **Digitale Barrierefreiheit e.V.**: everything you need to design for the association, on paper and on screens – brand, logo, colors, typography, motifs, imagery, language, layouts, UI components, print products, digital media and marketing.

The manual itself is written in German; this repository's documents are in English.

**Read the manual:** [design.digitale-barrierefreiheit.org](https://design.digitale-barrierefreiheit.org/). It is a draft: its rules can still change. [`DECISIONS.md`](DECISIONS.md) says what the association has decided and what is still open.

## What you find here

| You want to … | Look at |
| --- | --- |
| design a flyer, post, slide deck, video or web page | the manual, online or in `docs/` |
| build a website or web app | the CSS package (`packages/css/`, `@digitale-barrierefreiheit/css`): semantic classes you combine like bricks |
| lay out whole pages | the chapter "Layouts" of the manual: the frame of a website, landing pages, posts, events, projects, a newsletter, apps in the browser and a form in steps, each as a whole page to try and with the HTML to copy, and an app on a phone in drawings (D-113 to D-116, D-118) |
| build one with Vue or Nuxt | the components of `@digitale-barrierefreiheit/vue`, a library in [a project of its own](https://github.com/digitale-barrierefreiheit/incl-vue) that builds on the CSS package; not on npm yet (D-083). You can try many of them in the examples of the manual |
| build an Android app | the page "Android-Apps" of the manual: it describes a library of components in a project of its own, [InCL Android](https://github.com/digitale-barrierefreiheit/incl-android) (D-086), without a release yet |
| build an iOS app | the component specifications in the manual and the generated tokens (`packages/tokens/`) |
| write a letter or document | the association's templates for Microsoft 365. They carry the logo and are not part of this repository |
| give a talk with slides | the pages "Präsentationen" and "Vorträge" of the manual; templates for PowerPoint are built in a project of their own, and nobody has tried them in PowerPoint yet (D-091) |
| write a document or a talk with LaTeX | the page "LaTeX-Vorlage" of the manual and the template in [a project of its own](https://github.com/digitale-barrierefreiheit/tex), with manuals in German and English (D-096) |
| use the logo for the association's own work | `brand/logo/` and the logo chapter of the manual |
| use symbols (icons) | the symbol classes of the CSS package, the SVGs in `packages/icons/` and the chapter "Symbole" of the manual |
| find a picture | the page "Bilder" of the manual, or `pictures/`: drawings and pictures that look like photos, all made by a program with AI (D-102) |
| let something of the association be heard | the page "Klang" of the manual, or `sounds/`: the sound logo, a jingle, the sounds of apps, and music for telephone queues, videos and events (D-119) |
| have a computer voice speak an announcement or a text of the association | the page "Gesprochene Texte" of the manual: which voices, what they say and how to write for them; `packages/voice/` holds their settings and turns a German text into what they read aloud (D-120) |
| know why something is the way it is | `DECISIONS.md` and the research digests in `research/` |
| see what is done and what comes next | `ROADMAP.md` |

## Typefaces

- **Facit** on paper and in the PDFs of print documents. The files come from the association's Adobe Fonts subscription and are not part of this repository, not even encrypted: Adobe Fonts may not be copied to servers or other computers. Install Facit through Adobe Creative Cloud on the computer where you set the document; the PDFs you make may be shared.
- **Inter** on every screen: website, apps, slides, social media, video, newsletters. Inter is free (SIL Open Font License): [rsms.me/inter](https://rsms.me/inter/).
- **Literata** (D-029) as an optional serif for books, long reports and quotations, in print and PDF only, always in its text design. Free (SIL Open Font License).
- **JetBrains Mono** (D-051) for program code. Free (SIL Open Font License); the CSS package brings it.

## Symbols

The symbols build on [Tabler Icons](https://tabler.io/icons) (MIT License, D-048) and are extended with the association's own symbols. Only the symbols listed in `icons/icons.json` are shipped. The letter for bold follows the language of the text around it: an F in German, a B in every other language (D-117). `npm run icons:build` regenerates them all, and the MIT notice travels with both packages (`LICENSES/tabler-icons.txt`).

## View the manual locally

The manual is written in German and built with VitePress. Its examples show components of the Vue library, so the manual builds only when the folder `incl-vue` lies beside the folder of this repository. You do not have to install or build anything in it.

```bash
git clone https://github.com/digitale-barrierefreiheit/incl-vue.git ../incl-vue   # once
npm ci              # install dependencies once
npm run docs:dev    # start the manual on http://localhost:5173
```

Every push to `main` is tested and published on GitHub Pages by `.github/workflows/pages.yml`, with the library as it is on GitHub at that moment. After a change of the library alone, start this workflow by hand: "Run workflow" on the page of the workflow on GitHub, or `gh workflow run Manual`.

To check a change before you share it:

```bash
npm run docs:build  # build the manual
npx vitest run      # contrast of every color role, also on every surface; symbols up to date;
                    # hex and contrast values on the manual's swatches
node scripts/check-links.mjs  # every link of the build leads to a file and an element
npx playwright test # accessibility, navigation, reflow and links of every page of the build
```

## Contributing

- Every design must be accessible (WCAG 2.2 AA at least, AAA where feasible) – the association's credibility depends on it.
- Decisions are recorded in `DECISIONS.md`; propose changes there instead of silently deviating.
- AI agents follow `AGENTS.md`.
- Dependencies follow their latest versions; Dependabot proposes updates every week. TypeScript stays at version 6 until Vue's compiler works with version 7 (proposed, D-083).

## Licence

Decided by the association on 2026-12-18 and 2026-12-19 (D-057, D-063), for the lines after the foot of the speech bubble on 2026-12-24 (D-094); the manual explains it in German on the page [Lizenzen](https://design.digitale-barrierefreiheit.org/lizenzen).

- **Code and the association's own symbols: [MIT](LICENSE).** The CSS package – also the lines around a callout and beside a quotation, which it draws itself after the foot of the speech bubble in the logo (D-094) –, the design tokens and the outputs generated from tokens and symbols, the rules for our computer voices (`packages/voice/`, but not the voices, which belong to Microsoft), the symbol manifest `icons/icons.json` and the association's own symbols in `icons/own/` – also „Wichtig“, which is drawn after the speech bubble of the logo but is a symbol like the others; drafts in `icons/proposals/` carry no licence yet and join them only when the association adopts one (proposed, D-080) –, the code that builds the manual (`docs/.vitepress/`, without the Literata fonts) and the manual's code samples, the scripts (`scripts/`, `research/tools/`), the tests, the workflows in `.github/` and the configuration files. The Vue components in the examples of the manual come from the library InCL Vue, which is under MIT too and has a `LICENSE` of its own.
- **Texts and images: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).** The pages in `docs/` and their images, the pictures in `pictures/` – as far as the association has rights to a picture that a program with AI has made, and the plain stripes that stand for text in them are no motif of the logo (D-102) –, the research digests in `research/` and the documents of this repository: `README.md`, `AGENTS.md`, `DECISIONS.md`, `LESSONS.md`, `ROADMAP.md` and the definitions of the agents and skills in `.claude/`. Name the source, for example „Design-System von Digitale Barrierefreiheit e.V., design.digitale-barrierefreiheit.org, Lizenz: CC BY 4.0, creativecommons.org/licenses/by/4.0/deed.de“, and say if you changed something. Quotations of others keep their rights.
- **Excluded: the brand.** The logo in every version, with and without the name (the word mark), the name „Digitale Barrierefreiheit e.V.“ and the motifs taken from the logo, such as the segmented ring, the speech bubble and the three dots of the armband. This covers everything in `brand/` and its copies in the manual, also where a picture or a sample page shows them, such as the slides in `docs/public/slides/`, the whole pages in `docs/public/layouts/` and those to try below `/muster/`. The association keeps all rights: ask before you use them for anything but the association's own work. You may name the association as the source, but your work must not look as if it came from the association or as if the association endorsed it.
- **Excluded: our sounds.** The sound logo, the jingle, the sounds of apps, the music and the recordings of our computer voices show that something comes from the association, like the logo. No licence of this repository covers the files in `sounds/` or their tune, also where it stands in notes, is drawn or played anew (D-119). Ask before you use them for anything but the association's own work.
- **Nobody else speaks for the association** (D-057, D-063, D-097). The licences cover code, symbols, texts and images. None of them allows you to appear under the association's name, to speak or act in it – such as writing letters, signing contracts or asking for money, data or signatures –, or to say that the association has checked or recommends your work: ask before. Never claim that it has said something that it has not. Without asking you may name the association, report about it, quote it word for word with the source, and say that you use its CSS. A website that you build with that CSS should say whose it is, by name and, if you have one, by logo.
- **The ring in the CSS package:** `packages/css/motifs/ring-outer.svg` is not under MIT either, but you may use and pass it on unchanged as part of the package, in five places – the emphasis band (`.band-emphasis`), the opening of a page (`.opening-with-ring`), the loading button (`.button[aria-busy]`), the loading sign (`.loading`) and the ring of a goal (`.goal-ring`) –, also in work that is not the association's (D-063; the last two: D-104; the opening: D-114). If a page begins with the ring, your own name or logo stands above it, and if you collect money with such a goal, say whose collection it is, or both look like the association's own. Taken out of the package, the ring stays reserved like every motif.
- **Material of others keeps its licence:** Inter, Literata and JetBrains Mono (SIL Open Font License, with their licence texts next to the font files), Tabler Icons (MIT, `LICENSES/tabler-icons.txt` in the packages). The published manual also holds programs of others, such as Vue, VitePress, Tailwind CSS and Tiptap, all under MIT; its build writes their licence texts into the file `licenses.txt`, to which the page about licences links. The pictures in `docs/public/members-area/` show SharePoint, whose surface belongs to Microsoft: they are not under CC BY 4.0, and Microsoft permits them whole and unaltered only (D-110). The recordings of instruments that play in our sounds come from collections under CC0, which the page about licences names (D-119). The voices in our recordings come from Azure AI Speech; its [terms](https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzure/MCA) do not allow anybody to train other voices with them (D-120). The Facit font files are not part of this repository (D-058).

## Work in progress

The design system is built in milestones, each reviewed by the association. See `ROADMAP.md` for the current state.
