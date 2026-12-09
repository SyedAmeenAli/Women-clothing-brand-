# Campaign video

No campaign film has been rendered yet: FFmpeg was not available in the build environment and no licensed footage exists.

The hero (`src/pages/Home.jsx`, `HeroMedia`) is already wired for it. Drop these files in this folder and they are picked up automatically:

- `bouquet-campaign.mp4` (and optionally `.webm`) — 6–12 s, muted, looping, no visible faces, ≤ ~3 MB
- `bouquet-campaign-mobile.mp4` — smaller 720p cut for phones
- `bouquet-campaign-poster.webp`

Behaviour: muted inline playback, `preload="metadata"`, paused when off-screen, skipped entirely under `prefers-reduced-motion`.
If the file is missing or fails, the illustrated hero image remains.
