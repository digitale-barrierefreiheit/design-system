---
name: review-design
description: Builds the manual, renders screenshots and runs the full review loop (tests plus design, accessibility, brand and language critics), then fixes findings and records lessons. Use before presenting any visual or content change of the design system.
---

# Review the design system

Run this loop before presenting work. Repeat until no "must fix" finding remains.

1. **Build and test**
   - `npm run tokens:build`
   - `npx vitest run` (contrast of all color roles)
   - `npm run docs:build`
   - `npx playwright test` (axe-core, AAA contrast, reflow, structure on every page, light and dark, wide and 320 px)
   - after a change to an interface, a sample or a class of a component: the tests of the library of Vue components (`AGENTS.md`, "Commands")
   - `node scripts/pointing-words.mjs` after an edit of a German text: read each pair of sentences that it lists
2. **Render** the changed pages: `node scripts/screenshots.mjs /route …` (all variants: light-wide, dark-wide, both with more contrast, light-narrow, dark-narrow, print, and the light and dark contrast themes). Long screenshots can be sliced for viewing. A preview server started before the build still serves the old files: restart it after every build, or its renders show pages without styles. Look at every screenshot yourself. Read every caption of a new or changed figure in every variant: what it names – a surface, a shadow, a symbol, a color, a state – must be there, or the caption says what that variant shows instead (`.example-on-paper`, `.example-in-contrast-theme`).
3. **Review** in parallel with the agents in `.claude/agents/`, giving each the exact screenshot paths and files:
   - `design-critic`: craft and AI-typical traits (threshold rule)
   - `a11y-auditor`: accessibility beyond the automated tests
   - `brand-guardian`: tokens, motifs, decisions
   - `german-editor`: German texts of changed pages
4. **Fix** every "must fix" finding; decide "could improve" findings consciously. Findings that need the association's decision go to `DECISIONS.md` as proposed entries.
5. **Learn**: add every finding that could recur, with the rule derived from it, to `LESSONS.md` (newest first). If a rule can be checked automatically, add a test instead.
