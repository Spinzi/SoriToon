# SoriToon Project Map

## What this project is

SoriToon is a Romanian-language storefront and portfolio for custom illustrated paintings. It is currently a client-side static website: `index.html` supplies the shell, JavaScript builds the page in the browser, and JSON plus local image assets provide most of the content. There is no package manifest, bundler, server code, or automated test setup in the repository.

## Runtime flow

1. The browser opens `index.html`. The page defines the initial loader, modal overlay, and empty `#app` mount point, then starts `js/main.js` as an ES module. The home route loads Swiper on demand; standalone content pages do not need it.
2. On `DOMContentLoaded`, `js/main.js` adds the palette and root styles, initializes the saved theme, parses `?page=...`, installs delegated click actions, and renders the selected page.
3. After rendering, it replaces elements marked `data-translate` using `data/translations/<lang>.json` (language comes from local storage, default `ro`), then fades away the loader.
4. `js/helpers/renderPage.js` dispatches `acasa` to the home page, informational route values to standalone page views, `cont`/`cos_cumparaturi`/`comanda` to a work-in-progress screen, and unknown values to an error screen. The route is a query parameter, not a path router.

## Source layout and responsibilities

- `index.html` — document shell; external font include; loader, modal, and app mount.
- `js/main.js` — application startup sequence.
- `js/variables/state.js` — shared route state.
- `js/variables/cache.js` — in-memory JSON fetch cache (`get_cache`).
- `js/variables/firebase.js` — Firebase app and Analytics initialization; no current imports elsewhere in the project.
- `js/essentials/` — theme initialization, language replacement, and loader removal.
- `js/helpers/route.js` — reads the `page` query parameter and defaults the URL to `?page=acasa`.
- `js/helpers/renderPage.js` — page-level dispatch.
- `js/pageLoaders/` — composes home, standalone informational, coming-soon, and error pages.
- `js/pageLoaders/infoPages.js` and `pageFrame.js` — render the standalone ordering, gallery, about, contact, and reviews pages with a shared header/footer frame.
- `js/sectionsLoader/` — DOM builders for the shared header and each home section.
- `js/helpers/actions.js` — document-level delegated `data-action` handler for the mobile menu, modal close, share/copy, navigation, and featured-art modal.
- `js/helpers/modal.js` — builds modal content from typed objects and adds medium-zoom to images.
- `js/helpers/loadCSS.js`, `loadScript.js`, `loadSVG.js`, `uploadFile.js` — dynamic stylesheet/script/SVG loading and Cloudinary image upload helper.
- `css/` — design tokens/theme palette, global styles, header/modal, and one stylesheet per page/section.
- `data/cards/` — category, order-step, and gallery records consumed by section builders.
- `data/translations/ro.json` and `en.json` — Romanian and English text keyed by `data-translate` values; the language selection is stored in local storage.
- `data/images/` — painting portfolio, profile photos, and interface/category icons.
- `data/spinzi_notes/homeStructure.md` — the original content outline for the homepage and informational content.

## Home page composition

`js/pageLoaders/home.js` appends the header followed by sections 1 through 7 in order:

1. **Hero** (`section_1.js`, `section_1.css`): headline, description, two CTA buttons, trust tags, and a Swiper carousel generated from painting files 1–14.
2. **Categories** (`section_2.js`, `section_2.css`): reads `data/cards/categories.json`, loads each category SVG, and labels it with a translation key.
3. **How ordering works** (`section_3.js`, `section_3.css`): reads `shippingSteps.json` and creates a desktop zig-zag timeline and a mobile timeline.
4. **Featured gallery** (`section_4.js`, `section_4.css`): reads `gallery.json`, shows records with `featured: true` in a Swiper carousel, and opens an image modal on click.
5. **About** (`section_5.js`, `section_5.css`): Romanian biography and a profile image.
6. **Reviews** (`section_6.js`, `section_6.css`): displays a clearly marked placeholder for a real client review and attribution; replace these placeholders only with approved review content.
7. **FAQ** (`section_7.js`, `section_7.css`): creates five native `<details>` items, translated from `q_a_0_*` through `q_a_4_*` keys.
8. **Contact** (`contact.js`, `contact.css`): homepage contact preview with Instagram, WhatsApp, and email placeholders; the Contact route also has its own detailed page.
9. **Footer** (`footer.js`, `footer.css`): quick links, expandable policy placeholders, and copyright/owner placeholders.

The shared header (`sectionsLoader/header.js`) creates desktop and mobile variants. On mobile, a `data-action` button toggles the dropdown. Header destinations include `cum_comand`, `galerie`, `cine_sunt`, and `contact`; account and cart elements remain in the markup but are hidden by CSS. A compact settings menu switches language and theme.

## Data and rendering contracts

- Translation: rendered text nodes carry `data-translate="key"`; `loadLanguage()` sets their `innerHTML` from the selected language JSON. This intentionally supports markup in translations (for example `<b>` and `<br>`).
- Categories: each record has `translation` and `svg` fields.
- Order steps: each record has `h` and `p` translation-key fields.
- Gallery: each record has `id`, `title`, `description`, `category`, `image`, and `featured`. Current title/category/description values are blank; image paths point at local painting assets.
- Actions: interactive elements use `data-action`; `initAction()` listens once at the document level and resolves the nearest matching element.
- Styles: section loaders append CSS links at runtime. Shared styles and modal styles are linked by the HTML/bootstrap path; many section styles also import the palette themselves.

## Current routes and feature boundaries

- `?page=acasa` (or no query parameter): full homepage.
- `?page=cont`, `?page=cos_cumparaturi`, and `?page=comanda`: shared header plus the work-in-progress wall; online ordering and the cart are intentionally unavailable.
- `cum_comand`, `galerie`, `cine_sunt`, `contact`, and `reviews`: render their own page views with a shared header and footer.
- Other values: error page.
- The homepage includes a featured gallery preview, and `?page=galerie` opens a separate grid with all gallery records. Category filtering, checkout, user account, and the optional contact form are not implemented.
- `uploadFile.js` exposes a Cloudinary upload function but is not wired into the visible page flow. Firebase setup likewise appears isolated from current render code.

## External runtime dependencies

`index.html` fetches Google Fonts. The home route fetches Swiper from jsDelivr, and image zoom fetches `medium-zoom` only when opening a gallery image. Firebase modules are fetched from Google’s hosted SDK if its isolated module is imported. A network connection is needed for these external features, while the app content itself is stored locally.

## Practical change guide

- To change homepage copy, edit `data/translations/ro.json`; keep keys aligned with the `data-translate` attributes generated in section loaders.
- To add or reorder homepage content, update `js/pageLoaders/home.js`; add markup in the matching section loader and styling in its `css/sections/` file.
- To change portfolio images or featured ordering, edit `data/cards/gallery.json`; add/replace assets under `data/images/paintings/` as needed.
- To change categories or order steps, edit their JSON records and corresponding translation keys/icons.
- To add a route, add its page behavior in `js/helpers/renderPage.js` and compose its view under `js/pageLoaders/`; standalone content pages can use `renderPageFrame()`.
- For a new interaction, emit a `data-action` attribute and handle it in `js/helpers/actions.js`.

## Notes for future maintenance

- `loadCSS()` now reuses an in-flight or loaded stylesheet request and resolves after the stylesheet loads. The homepage requests its section styles together to avoid serial stylesheet waits.
- The gallery modal calls `loadLanguage()` after opening, but the normal startup translation pass happens after rendering. This ordering is what fills dynamically inserted modal button labels.
- The hero online-order CTA remains in source but is hidden while ordering is unavailable; the contact CTA opens the standalone contact page.
- The content outline's optional contact form is not implemented; contact methods use explicit placeholders until real details are provided.
- Firebase configuration and the Cloudinary upload preset are client-side values. Treat them as public client configuration; enforce access controls in the corresponding service settings if those integrations are developed further.
- `README.md` currently contains only the project name. This document is the fuller orientation map, not a replacement for implementation docs or a formal architecture specification.
