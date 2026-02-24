# Design Notes (Stitch / Antigravity UI pass)

## Scope
- UI-only refactor of shell and key pages (`Home`, `Menu`, `Wines`)
- No changes to content JSON payloads
- Reused existing Next.js + i18n architecture

## Reference
- Expected `_stitch_export/` folder was not present in the workspace
- Used local `html_export/` bundle as the visual reference fallback (same visual language and Tailwind tokens)

## What changed
- Centralized visual tokens and layout utilities in `src/app/globals.css`
- Added reusable primitives:
  - `Container`
  - `Section`
  - `Card`
- Refactored header into a compact sticky shell with:
  - stronger editorial brand lockup
  - desktop nav pills
  - horizontally scrollable mobile nav pills
- Refactored home page to a more editorial structure:
  - split hero (image + lead panel)
  - consistent cards/dividers/section rhythm
  - clearer CTA grouping
- Refactored menu page to use the richer localized menu JSON loader for display:
  - aligned price stacks (`media` / `ración`)
  - allergen chips
  - sticky search + section filters
- Implemented a full wines page UI using localized wines JSON:
  - type filters
  - search
  - readable wine cards with price alignment and metadata blocks

## Remaining mismatches
- Exact parity with Stitch cannot be guaranteed until the actual `_stitch_export/index.html` + `styles.css` are available
- Some micro-copy labels on menu/wines UI use local component fallbacks where dictionary coverage is limited
- Footer and some secondary pages (gallery/contact/legal/history) still use older styling patterns
