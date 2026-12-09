# Bouquet — The Ethnic Edit

Luxury editorial ecommerce storefront (React 18 + Vite + React Router). Fonts: **Bodoni Moda** (editorial) and **DM Sans** (functional) only.

## Setup
```
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run frames    # regenerate SAMPLE 360° frames
```
No environment variables are required. Do not commit `.env*` files.

## Routes
`/` · `/collections/:slug` (lehengas, sarees, suit-sets, kurtas, co-ord-sets, festive, bridal, new-in) · `/products/:slug` · `/wishlist` · `/checkout` · `/account` · `/page/:slug` · `/admin`

## Features
Announcement bar, sticky header, hover/focus/click mega menu, mobile drawer, hero, category mosaic, new arrivals, editorial sections, working search, wishlist, bag drawer with coupons (`WELCOME10`, `FESTIVE500`), working collection filters (size, colour, price, availability, sort; mobile bottom sheet), PDP with variant stock, pincode check, sticky mobile buy bar, 360° viewer, validated demo checkout, demo admin.

## Media
- Photography: 31 Pexels photos (Pexels License), cropped face-free and served as responsive WebP (`src/components/Photo.jsx`, `src/data/photos.json`). Credits: `public/assets/image-credits.md`. Original SVG artwork remains as a fallback (`<Art svg />`) and for 360° sample frames.
- Hero video: stills-based Ken Burns film rendered by `scripts/make-video.py`; see `public/videos/README.md`.
- **360° viewer** (`Viewer360`): reads `public/assets/products/<slug>/360/manifest.json` (`frames`, `pattern` with `{colour}` and `{n}`). Only products with `has360: true` and a manifest show the control. The shipped frames are SAMPLE illustrations; use real multi-angle photography (36–72 frames, head cropped) in production. Never build a 360 from a single photo.

## Known demo limitations
- Catalogue, cart, wishlist, orders and coupons live in browser `localStorage` — there is **no backend, database or payment gateway**. The admin at `/admin` edits that local data only (no image/video upload, no CMS).
- Checkout records a clearly labelled **test order**; no payment is taken.
- Products, prices, stock, "bestseller" labels, policies and brand story are sample content pending owner approval.
- Photos are stock stand-ins (not Bouquet garments); product colourways are CSS-graded samples. Instagram feed and framework-level code-splitting/AVIF pipeline are not done yet.
- Not yet verified: Lighthouse/Core Web Vitals, 320–1920px full sweep, Safari/iOS.

## QA log (2026-12-09, dev server, Chromium)
- No horizontal overflow at 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920 px on `/`, two collections, two product pages, checkout, wishlist, a static page and admin.
- Mobile menu (accordions, scroll lock, Esc), search (autofocus, results, Esc), bag (Esc) and filter sheet (scroll lock + Esc, added after testing) work at 390 px.
- Hero video falls back to the photo on error; skipped for `prefers-reduced-motion` and Save-Data (code-reviewed, not toggled in a browser).
- Home page: CLS 0, LCP ~0.5 s on localhost (dev build, warm cache) — **not a Lighthouse run**; run Lighthouse on a production build/host before launch.
- Not tested: Safari/iOS, real devices, screen readers, throttled networks.

## Lighthouse (production build via `vite preview`, headless Chrome, simulated throttling, 2026-12-09)
| Page | Preset | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 90 | 100 | 100 | 100 | 3.0 s | 0 | 230 ms |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 | – |
| `/collections/lehengas` | mobile | 98 | 98 | – | – | ~2.6 s | 0 | 20 ms |
| `/products/zardozi-velvet-lehenga` | mobile | 95 | 100 | 100 | 100 | 2.9 s | 0 | 20 ms |

Fixes made from the first run: preloaded the hero image, deferred the hero video until after `load`, added `robots.txt`, fixed heading order, link/label text, and low-contrast taupe text.
Known remaining: one heading-order warning on the collection page (mobile); mobile LCP above the 2.5 s "good" line on `/` and the PDP (local simulated throttling, large hero image — consider AVIF and a smaller mobile hero). Scores are from one local run each and vary run to run.

### Image formats (added after Lighthouse)
Every photo ships as AVIF + WebP at 360/480/900/1400 px (`scripts/make-avif.py`; AVIF is generated from the 1400 px WebP crop, q52). `<Photo>` renders `<picture>` with an AVIF source and WebP fallback; the hero preload targets AVIF.
Mobile re-run: `/` perf 98 (LCP 2.4 s, TBT 40 ms), `/collections/lehengas` perf 98 (LCP 2.2 s). AVIF total on disk ≈ 5.6 MB vs 9.3 MB WebP. Two registry photos (`veil-red-hand`, `lehenga-arch-back`) were never exported and were removed from the photo registry.
