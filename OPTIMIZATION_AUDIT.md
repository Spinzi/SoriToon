# Optimization map and audit

## Areas checked

| Area | What to check | Result |
|---|---|---|
| Startup and third-party code | Parser blocking, unused imports, resources pulled into the initial route | Swiper is loaded only on the home route. Image zoom is loaded only when a gallery image opens. Firebase and Cloudinary helpers are not imported by the current page flow. |
| Stylesheets | Duplicate insertion, load readiness, sequential route loading | Stylesheets are deduplicated and awaited. Home section styles start together. All current `loadCSS()` call sites await the request. |
| Data and icons | Repeat requests, serial requests, cache behavior, bad response handling | JSON fetches now share in-flight requests. Category SVG requests run concurrently. |
| Images | Initial transfer size, lazy loading, dimensions, missing references | Hero images after the first are lazy-loaded; gallery/about images already use lazy loading. The favicon was oversized and has been reduced. Referenced local assets exist. |
| Content data | JSON validity, translation parity, dynamic FAQ/order keys | All JSON parses; Romanian and English keys match; all order-step and FAQ translations exist. |
| Runtime code | Syntax and obvious hot-path work | All JavaScript files pass `node --check`. No package manifest or automated test runner is present. |
| CSS and visual effects | Large effects, unbounded assets, repeated style rules | No costly runtime animation loop beyond the temporary loader and Swiper. Repeated palette imports are cached and are a low-priority cleanup. |

## Changes made

- Resized the favicon from 930×920 (about 778 KB) to 128×127 (about 24 KB). It is only used as the browser tab icon.
- Added eager/high-priority loading for the first hero image and lazy loading for the remaining carousel images. The carousel contains 14 local images totaling about 1.94 MB before browser cache effects.
- Loaded category SVGs concurrently instead of waiting for each icon request one by one.
- Moved the `medium-zoom` dependency behind the image-modal interaction. If its CDN is unavailable, the modal still opens and displays the image.
- Moved Swiper’s script and stylesheet to the home route; standalone pages no longer fetch carousel code.
- Made `loadCSS()` deduplicate stylesheet requests and resolve on load; homepage styles now begin loading in parallel.
- Made JSON cache misses share one in-flight request, preventing duplicate fetches for the same URL.
- Consolidated the existing font families into the preconnected Google Fonts request in `index.html`.

## Remaining opportunities

- Generate responsive WebP/AVIF variants for the paintings and profile photo. Current JPEGs are already moderate in size (about 50–300 KB each), so this needs visual comparison before replacing originals.
- Consider pruning or archiving unreferenced photos after confirming they are not reserved content. They do not affect current page transfer while unused.
- If CSS grows, add a build step to combine section styles and remove repeated palette imports. The project currently has no build system, so bundling would add maintenance overhead for a modest current stylesheet set.
- Firebase initialization and the Cloudinary upload helper are currently isolated from the rendered app. They cost no page-load time as long as nothing imports them; keep them unless their planned features are retired.

## Validation notes

- All JavaScript files passed `node --check`.
- All JSON data files parsed successfully.
- Romanian and English translation key sets match.
- All 14 gallery image paths and 8 category SVG paths exist; all five order steps and five FAQ entries have translations in both languages.
- `git diff --check` reported no whitespace errors for the optimization edits.
- No browser performance profile or automated test suite is available in this repository, so runtime savings are directional rather than measured Lighthouse results.
