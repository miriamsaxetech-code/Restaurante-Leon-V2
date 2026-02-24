# Stitch Token Map (from `html_export/`)

Reference files:
- `/Users/kokonvt/Projects/Restaurante-Leon-V2/html_export/index.html`
- `/Users/kokonvt/Projects/Restaurante-Leon-V2/html_export/css/global.css`
- `/Users/kokonvt/Projects/Restaurante-Leon-V2/html_export/js/tailwind.config.js`

## Typography
- Display font: `Newsreader`
- Body font: `Noto Sans`
- Header brand: `text-lg` (~18px), bold, tight tracking
- Hero H1: `text-6xl` (~60px), black, uppercase, tight tracking
- Section H2 (home manifesto): `text-4xl` (~36px), black
- Card title (daily menu): `text-3xl` (~30px)
- Body copy:
  - regular body: `text-lg` (~18px) in manifesto block
  - supporting copy: `text-sm` (~14px)

## Spacing Rhythm
- Header padding: `p-4` (16px)
- Hero overlay padding: `px-6 pb-12`
- Core section rhythm:
  - repeated `py-12 px-6` sections
  - emphasis/cofrade section uses `py-16 px-6`
- Vertical card spacing: `gap-6`, `space-y-4`, `mb-6/8`

## Layout / Containers
- Hero: full-width aspect container (`aspect-[4/5]`, `md:aspect-video`)
- Narrow content blocks:
  - manifesto: `max-w-2xl mx-auto`
  - daily-menu card: `max-w-lg mx-auto`
  - wines teaser/footer content: `max-w-md mx-auto`
  - cofrade CTA section: `max-w-lg mx-auto`

## Cards / Surfaces
- Daily menu card:
  - background: `cream`
  - radius: `rounded-xl` (~12px)
  - border: `border border-primary/10`
  - shadow: `shadow-xl`
- Buttons:
  - primary/secondary height `h-12`
  - radius: `rounded-lg` (~8px)

## Header / Nav
- Sticky top bar, blurred background, subtle border bottom
- Compact brand lockup centered in reference mobile
- Minimal icon rails (`size-8`)
- Pill-like nav style translates well for desktop/mobile parity in app UI

## Colors (from Tailwind config)
- `primary`: `#d41132`
- `secondary`: `#1b0d10`
- `gold`: `#bfa05a`
- `background-light`: `#fcf8f9`
- `background-dark`: `#221013`
- `cream`: `#f8f1e7`

