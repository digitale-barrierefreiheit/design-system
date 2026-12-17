# Lessons

Findings of reviews that could recur, and the rules derived from them. Newest first. When a rule proves general, move it into `AGENTS.md`, a checklist or a test and note that here.

## 2026-12-17 – Inventory (M0)

- Facit has no distinct capital `I` and lowercase `l` by default (alternate `l.alt` only via `aalt`). On screens this is moot (Inter, D-002); in print avoid Facit for codes, IDs and passwords or set them in a monospace.
- Facit lacks the narrow no-break space (U+202F) and the capital ẞ; Word falls back to another font for them. Check fallbacks in print templates.
- Cross-origin font loading needs CORS; preview pages that load local fonts must be served from the same origin.
- The current letterhead uses 7 pt gray (#747474) footer text and two different postcodes (90009 vs. 90021) – inconsistencies to resolve in M3.
