# Campaign video

Rendered by `scripts/make-video.py` (Python + Pillow + FFmpeg) from the licensed, face-free stills in `public/assets/images` — Ken Burns moves and soft
dissolves over five scenes (burgundy/red embroidery → walking back view → tassel handwork → tulle dupatta → full lehenga crop). **No faces, no audio.**
It is a stills-based film, not shot footage; replace it with real footage when you have it (keep the same filenames).

| File | Use | Size |
|---|---|---|
| `bouquet-hero-loop.webm` / `.mp4` | Homepage hero, 1280×720, 11.2 s, loops (fades in/out) | ~1.9 / 1.5 MB |
| `bouquet-hero-loop-mobile.mp4` | Phones (<820 px), 540×960 portrait | ~1.0 MB |
| `bouquet-campaign.mp4` / `.webm` | Full campaign film incl. end card "BOUQUET — THE ETHNIC EDIT — Discover the art of dressing.", 13.7 s | ~1.5 / 1.9 MB |
| `bouquet-campaign-poster.webp`, `-poster-mobile.webp` | Posters / first paint | ~55 KB |

Hero behaviour (`HeroMedia` in `src/pages/Home.jsx`): muted inline playback, `preload="metadata"`, poster shown first, fades in on `canplay`, paused when off-screen,
skipped for `prefers-reduced-motion` and Save-Data, falls back to the hero photo on error.

Re-render: `FFMPEG=/path/to/ffmpeg python scripts/make-video.py` (end card uses Windows Bodoni MT; edit `endcard()` for other fonts).
The campaign film is not embedded on the site yet; use it for social / the brand story.
