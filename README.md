# Titanlar hujumi

The complete static site is in dist. Everything needed for image mode is included. The artwork is illustrative fan art, the badge is a stand-in, and theme.mp3 is an original looping ambient demo. The character stats are subjective fan estimates. Profiles use the year 850 as a reference. The Titan cards show selected holders from different points in the story and contain spoilers.

## Run and deploy

From the extracted folder run python3 -m http.server 8000 --directory dist and open http://localhost:8000/. There is no build or package installation. For Netlify drag the dist folder into Netlify Drop. For Vercel import this folder, select Other, leave Build Command empty and set Output Directory to dist. For GitHub Pages copy the contents of dist into the repository root, commit, then select Settings → Pages → Deploy from a branch → main / (root). Preserve the relative paths. Internet access is only needed for external links and the two YouTube players. YouTube controls, titles and playback availability depend on the viewer’s region and account.

## Replaceable media

All paths below are relative to dist. No files are required to launch. Use media you have permission to publish.

- assets/audio/theme.mp3 — replace with your loop, 44.1 kHz, stereo, 128–192 kbps, ideally under 5 MB.
- assets/images/emblem.svg — transparent, 100:110 proportions, scalable. Convert a raster badge to an embedded SVG or change all references in index.html.
- assets/images/hero.webp — 2560×1440, subject on the right, under 700 KB.
- assets/images/wall.webp, assets/images/forest.webp, assets/images/sunset.webp — 1920×1080 each, under 450 KB.
- assets/images/grain.webp — 180×180 seamless noise. assets/images/flight.webp — wide forest illustration, 1920×1080, with the subject on the right.
- assets/images/characters/ — eren.jpg, mikasa.jpg, armin.jpg, levi.jpg, erwin.jpg, hange.jpg. Recommended 1200×1400, centered, under 300 KB each.
- Same directory — eren-action.webp, mikasa-action.webp, armin-action.webp, levi-action.webp, erwin-action.webp, hange-action.webp. Second portraits, 1200×1200, under 250 KB each.
- assets/images/titans/ — attack.webp, colossal.webp, armored.webp, female.webp, beast.webp, jaw.webp, cart.webp, hammer.webp, founding.webp. 900×900, under 180 KB each.
- Optional assets/video/hero.mp4 — H.264, 1920×1080, 24 fps, 8–15 seconds, silent seamless loop, fast start, under 8 MB. Set useHeroVideo to true in js/main.js.
- Optional assets/video/eren.mp4, assets/video/mikasa.mp4, assets/video/armin.mp4, assets/video/levi.mp4, assets/video/erwin.mp4, assets/video/hange.mp4 — 1280×720 H.264/AAC, under 12 MB each. Set clips in js/main.js to the IDs supplied, for example ["eren","levi"]. Each clip becomes the last gallery item for that person.

## Editing

index.html contains sections and controls, css/site.css the responsive layout, and js/main.js the Uzbek copy, media lists, animations and interactions. GSAP, ScrollTrigger, Lenis and the heading fonts are vendored locally. Retain the included licenses and vendor notices. The music starts on Kirish. After the reveal the same button links to Dunyo. The bottom-right equalizer opens playback settings. Escape closes a gallery. Arrow keys and horizontal swipes change images. Reduced motion uses stacked profiles and skips the cinematic transitions.
