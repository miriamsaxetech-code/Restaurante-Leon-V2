# HANDOFF TO CLAUDE (Phase 1)

Project: `restaurante-leon-v2`
Date: 2026-02-23
Scope completed: Phase 1 only (no deploy)

## What Was Created / Implemented

### 1) Multilingual content structure (`src/content/{es,en,fr}`)
- Added a shared restaurant-oriented content schema in `src/content/schema.ts`.
- Added locale content datasets in:
  - `src/content/es/site.ts`
  - `src/content/en/site.ts`
  - `src/content/fr/site.ts`
- Added `src/content/index.ts` content loader by locale.

Schema includes placeholders for:
- menu sections (items + prices)
- daily menu structure
- reviews
- gallery items
- contact details
- legal placeholders

Notes:
- Placeholder copy is factual/minimal (no generic marketing copy).
- Spanish is primary; EN/FR are faithful translations.

### 2) Routes / pages (Home, Menu, Gallery, Contact, Legal)
- Existing routes (home/menu/contact/legal) were updated to consume the new content placeholders.
- Added localized Gallery routes:
  - `/es/galeria` via `src/app/[lang]/galeria/page.tsx`
  - `/en/gallery` via `src/app/[lang]/gallery/page.tsx`
  - `/fr/galerie` via `src/app/[lang]/galerie/page.tsx`
- Each localized gallery page restricts static params so only the intended locale+slug pair is generated.

### 3) Home gallery preview + full gallery page
- Home page now includes:
  - a small gallery preview block (4 items max)
  - a link to the localized full gallery page
  - a minimal reviews block (placeholder)
- Full gallery pages use a shared gallery page component and a sober placeholder grid.

### 4) i18n navigation cleanup + language switcher
- Added route localization helper `src/i18n/routes.ts` (localized slugs for gallery, path switching support).
- Updated header nav to expose only:
  - Home
  - Menu
  - Gallery
  - Contact
  - Legal
- Added visible language switcher (`ES / EN / FR`) in the header.
- Spanish remains default locale (existing config retained).

### 5) Dictionary updates
- Updated `src/i18n/dict/{es,en,fr}.json` to support:
  - `nav.gallery`
  - `nav.contact`
  - home reviews title
  - gallery CTA label
  - contact email label
  - legal field labels

## Files Created

- `src/app/[lang]/galeria/page.tsx`
- `src/app/[lang]/gallery/page.tsx`
- `src/app/[lang]/galerie/page.tsx`
- `src/components/GalleryGrid.tsx`
- `src/components/GalleryPageContent.tsx`
- `src/components/LanguageSwitcher.tsx`
- `src/content/index.ts`
- `src/content/schema.ts`
- `src/content/es/site.ts`
- `src/content/en/site.ts`
- `src/content/fr/site.ts`
- `src/i18n/routes.ts`
- `docs/HANDOFF_TO_CLAUDE.md`

## Files Changed

- `src/app/[lang]/page.tsx`
- `src/app/[lang]/menu/page.tsx`
- `src/app/[lang]/contacto/page.tsx`
- `src/app/[lang]/legal/page.tsx`
- `src/components/Header.tsx`
- `src/components/BottomActionBar.tsx`
- `src/i18n/dict/es.json`
- `src/i18n/dict/en.json`
- `src/i18n/dict/fr.json`

## Focused File Tree (Phase 1 relevant)

```text
docs/
  HANDOFF_TO_CLAUDE.md
src/
  app/
    [lang]/
      contacto/page.tsx
      galeria/page.tsx
      galerie/page.tsx
      gallery/page.tsx
      legal/page.tsx
      menu/page.tsx
      page.tsx
  components/
    BottomActionBar.tsx
    GalleryGrid.tsx
    GalleryPageContent.tsx
    Header.tsx
    LanguageSwitcher.tsx
    MenuSearch.tsx
  content/
    index.ts
    schema.ts
    es/site.ts
    en/site.ts
    fr/site.ts
  i18n/
    config.ts
    dictionaries.ts
    routes.ts
    dict/
      es.json
      en.json
      fr.json
```

## Verification Performed

- Ran `npm run build` successfully.
- Confirmed generated localized gallery routes are limited to:
  - `/es/galeria`
  - `/en/gallery`
  - `/fr/galerie`

Note:
- Next.js emitted a warning that `middleware` naming is deprecated in Next 16 and should migrate to `proxy` later (not changed in Phase 1).

## Next Steps for Claude Code (Phase 2)

1. Replace gallery placeholder tiles with real image assets and metadata
- Add optimized images under `public/` (or CMS integration).
- Swap placeholder blocks in `GalleryGrid` to real `next/image` usage.
- Add captions/alt text review pass per language.

2. Decide route localization scope beyond gallery
- Currently only gallery slugs are localized.
- If desired, localize `contact` and `legal` slugs too (with route mapping + page aliases/redirects).

3. Replace placeholder content with production content
- Final menu sections/items/prices
- Daily menu data source (manual file, CMS, or admin workflow)
- Real reviews policy (manual curation vs. API embed)
- Legal entity details and hosting provider

4. Improve content validation/editor workflow
- Add runtime validation (e.g. Zod) for `src/content/*` datasets.
- Optional script/check to ensure locale datasets remain structurally aligned.

5. UX refinements
- Add active nav state and active language state styling polish.
- Responsive tuning for header overflow on narrow screens.
- Add gallery filters/categories if required.

6. Cleanup legacy routes (if out of scope now)
- `historia` and `vinos` routes remain in repo but are no longer in primary nav.
- Either integrate them into final IA or remove/redirect in Phase 2.

STOP: Phase 1 complete. No deployment performed.
