# Orbit Player

A vanilla web music player for [anchorturtle.com](https://anchorturtle.com). Floating windows over a starfield, a real playlist, waveforms, lyrics, and shareable song pages. No install, no build step, and no frameworks — open the folder and it plays.

## Run locally

```bash
git clone https://github.com/anchorturtle/orbit-player.git
cd orbit-player
npx serve .
# or: npm start          # serves at http://localhost:3456
# or: python -m http.server 8000
# or open index.html in a browser
```

## Why a few things work the way they do

**iOS background audio.** Web Audio is required for real volume and mute on iOS, but it suspends when the screen locks. On visibility changes the player hands off to a native `<audio>` element so playback continues with the screen off, then syncs back to the main player and GainNode when you return. Native `audio.volume` is ignored in iOS Safari, so volume goes through a MediaElementSource → GainNode pipeline.

**Social previews.** Hash routes don't unfurl well. Cloudflare Pages Functions serve clean `/song/slug` pages and per-song SVG Open Graph images at `functions/og/song/`, plus `functions/audio/` and `functions/video/` routes.

**Lyrics.** The viewer follows the current line. Drag or scroll to look around; after you let go, a 1500 ms timer (`LYRICS_RESUME_MS` in `js/player.js`) starts following again. Jazzpot's 40 synced lines live in `lyrics/jazzpot.json` and are copied into `js/player.js`.

## Layout

`index.html` is the shell. Styles live in `css/styles.css`. Scripts in `js/`: `js/space3d.js` (the 3D planet), `js/main.js` (windows and layout), `js/player.js` (audio engine), `js/gallery.js`, `js/utils.js`, `js/games.js`, `js/demoboy-btn.js`, `js/astor-promo.js`, `js/planet-swipe.js`, `js/orbit-planet-world.js`, `js/orbit-v2-bootstrap.js`, and `js/orbit-v2-factory-rail.js`.

Tracks are in `audio/`, artwork in `images/`, and videos in `videos/` (the large Jazzpot file is on the `media-store` branch only; see `videos/README.md`). Cloudflare config is `wrangler.json`.

Run node `scripts/verify-docs.mjs` to check that these claims still match the code, and that the Jazzpot lyrics in `js/player.js` stay in sync with `lyrics/jazzpot.json`. `scripts/verify-pass.mjs` runs that check first, then the existing Playwright pass.

## Deploy

The site is a Cloudflare Pages project, built from this GitHub repo. The `functions/` directory is picked up automatically. Static hosts (GitHub Pages, Netlify, Vercel) can serve the front end but not the Functions routes.
