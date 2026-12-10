# EVALUATION

Evaluation of the final result against our own `PRD.md` and `DoD.md` (requirements K1–K3).
Status values: **met**, **partly met**, **not met**. Every row links to evidence that someone else can check (K2); "met" without evidence counts as not met.

> **Note on performance results (G5):** all Lighthouse results in `evidence/lighthouse/` are **lab results** measured on the production version served by a local HTTP server (Lighthouse, mobile preset, default throttling). They are not field data from real users.

## 1. Acceptance criteria
| ID | Criterion (short) | Status | Evidence |
|---|---|---|---|
| P0-AC1 | Local server: header, utility bar, teaching note, footer, no console errors | met | [screenshot](evidence/screenshots/p0-ac1-desktop.png) |
| P0-AC2 | Mobile menu: aria-expanded, Esc closes and returns focus | met | [screenshot](evidence/screenshots/p0-ac2-menu-open.png) |
| P0-AC3 | Footer is an accordion below 768 px, columns on desktop | met | [mobile](evidence/screenshots/p0-ac3-footer-mobile.png) |
| P0-AC4 | Skip link visible on first Tab | met | [screenshot](evidence/screenshots/p0-ac4-skip-link.png) |
| P0-AC5 | api.get uses config.js; loading and error + Try again states | met | [screenshot](evidence/screenshots/p0-ac5-states.png), `src/js/config.js` |
| P0D-AC1 | Final design in Figma: 5 pages × 3 sizes + components sheet | met | [Figma, page "Final design"](https://www.figma.com/design/NELB5P7TRBQGJ4gP6TyxJR/web-design?node-id=4041-1271&p=f&t=vnTmKiybS3aGyXqQ-0) — open the page "Final design" and the frame "Components — Final design" |
| P0D-AC2 | DESIGN.md: colour pairs with contrast, buttons, forms, focus, tone | met | [design/DESIGN.md](design/DESIGN.md) — ratios can be re-checked at webaim.org/resources/contrastchecker |
| P0D-AC3 | tokens.css matches DESIGN.md | met | [evidence/validators/p0d-tokens-vs-design-diff.txt](evidence/validators/p0d-tokens-vs-design-diff.txt) — empty diff = all colours match |
| P0D-AC4 | Logo and favicon as SVG, sources in design/source/ | met | [src/assets/logo.svg](src/assets/logo.svg), [src/assets/icons/favicon.svg](src/assets/icons/favicon.svg), `design/source/` — open index.html: logo in header and footer, favicon in the tab |
| P0C-AC1 | Valid JSON matching §3.4 with required amounts (8 sights, 20 places, 14 news, 10 events, 3 info points) | met | [evidence/validators/p0c-data-check.txt](evidence/validators/p0c-data-check.txt) — run `python3 scripts/check-data.py`, all lines OK |
| P0C-AC2 | Images as WebP 480/960/1440 px, originals in design/source/, origin and licence in ASSETS.md | met | [evidence/validators/p0c-assets-check.txt](evidence/validators/p0c-assets-check.txt), [evidence/validators/p0c-images.txt](evidence/validators/p0c-images.txt), [design/ASSETS.md](design/ASSETS.md) |
| P0C-AC3 | Third-party texts rewritten, sources cited in ASSETS.md | met | [design/ASSETS.md](design/ASSETS.md), section "Texts and data sources" — texts in src/data/*.json are own words |
| P2-AC1 | Sight cards from sights.json with image, name, text, "Learn more" → sight.html?id= | met | [src/js/components/sight-card.js](src/js/components/sight-card.js) — open sights.html: 8 cards, each link points to sight.html?id=<id> |
| P2-AC2 | Category filter shows only matching sights, count announced | met | [src/js/pages/sights.js](src/js/pages/sights.js), [src/js/components/chips.js](src/js/components/chips.js) — select "Museums": 2 cards, "Showing 2 of 8 sights"; screen-reader note in [evidence/a11y/p2-manual.md](evidence/a11y/p2-manual.md) |
| P2-AC3 | Empty data → "No sights to show" | met | [src/js/pages/sights.js](src/js/pages/sights.js) — replace src/data/sights.json with {"items": []}: message is shown |
| P2-AC4 | ?category= from the footer links preselects the filter | met | [src/js/pages/sights.js](src/js/pages/sights.js) — click "Museums" in the footer: chip "Museums" is selected |
| P3-AC1 | Breadcrumbs, name, image, key facts; title and meta description contain the name | met | [src/js/pages/sight.js](src/js/pages/sight.js) — open sight.html?id=mill-colonnade: breadcrumbs Home / Sights / Mill Colonnade, image, Entry, Opening hours, Springs, Accessibility; tab title "Mill Colonnade — Karlovy Vary"; DevTools → Elements → `<head>`: description and canonical contain the sight |
| P3-AC2 | Section headings expand/collapse with aria-expanded | met | [src/js/components/accordion.js](src/js/components/accordion.js) — Enter/Space on "Springs" opens the panel, aria-expanded changes to true; screen-reader note in [evidence/a11y/p3-manual.md](evidence/a11y/p3-manual.md) |
| P3-AC3 | "Get directions" opens Google Maps in a new tab and says it is an external site | met | [src/js/pages/sight.js](src/js/pages/sight.js) — link to `https://www.google.com/maps/dir/?api=1&destination=<lat>,<lng>` with `target="_blank" rel="noopener"`, hidden "(opens in a new tab)" and the visible note "Opens in Google Maps (external site)." linked by `aria-describedby` |
| P3-AC4 | "Show on city map" opens map.html?place=<id> | met | [src/js/pages/sight.js](src/js/pages/sight.js) — the link points to map.html?place=<id>; selecting the place on the map is done by P4 (PRD P4-AC6) |
| P3-AC5 | Unknown id → "Sight not found" + link to Sights | met | [src/js/pages/sight.js](src/js/pages/sight.js) — open sight.html?id=nope: h1 "Sight not found", link "Back to the Sights list" |
| P5-AC1 | Featured article and cards, newest first, 6 per page | met | [src/js/pages/news.js](src/js/pages/news.js), [src/js/components/news-card.js](src/js/components/news-card.js) — open news.html: featured on top, 6 cards sorted by date |
| P5-AC2 | Category chips filter, aria-pressed, count announced | met | [src/js/pages/news.js](src/js/pages/news.js) — select "Festivals": only festival articles, "Showing X of Y articles"; screen-reader note in [evidence/a11y/p5-manual.md](evidence/a11y/p5-manual.md) |
| P5-AC3 | Search in title and excerpt | met | [src/js/pages/news.js](src/js/pages/news.js) — search a word from any title: only matching articles remain |
| P5-AC4 | Numbered pagination on desktop, "Load more" on mobile | met | [src/js/pages/news.js](src/js/pages/news.js) — 1440 px: page numbers, current page aria-current; 390 px: "Load more" appends 6 articles |
| P5-AC5 | No match → "No articles found" | met | [src/js/pages/news.js](src/js/pages/news.js) — search "zzzz": message is shown |
| P5-AC6 | ?category= from the footer links preselects the filter | met | [src/js/pages/news.js](src/js/pages/news.js) — click "City news" in the footer: chip "City" is selected |
| P6-AC1 | Article detail shows breadcrumbs, title, date, category, image and body; document title contains article title | met | [article.js](src/js/pages/article.js), [P6 manual](evidence/a11y/p6-manual.md) |
| P6-AC2 | Up to 3 related articles from the same category appear below the article | met | [article.js](src/js/pages/article.js) |
| P6-AC3 | Unknown article ID shows "Article not found" with a link back to News | met | [article.js](src/js/pages/article.js), [P6 manual](evidence/a11y/p6-manual.md) |
| P8-AC1 | Event detail shows date, time, venue, description, image and location map with Get directions | met | [event-detail.js](src/js/pages/event-detail.js), [P8 manual](evidence/a11y/p8-manual.md) |
| P8-AC2 | Add to calendar generates and downloads a valid ICS file that imports into Google Calendar and Apple Calendar | met | [event-detail.js](src/js/pages/event-detail.js), [P8 manual](evidence/a11y/p8-manual.md) |
| P8-AC3 | Download failure shows an error and keeps the page open for retry | met | [event-detail.js](src/js/pages/event-detail.js), [P8 manual](evidence/a11y/p8-manual.md) |
| P7-AC1 | Upcoming events by date (date badge, title, venue), past events hidden | met | [src/js/pages/events.js](src/js/pages/events.js), [src/js/components/event-item.js](src/js/components/event-item.js) — open events.html: events grouped by month; set an event's dates in the past in events.json → it disappears |
| P7-AC2 | Date range and category filter | met | [src/js/pages/events.js](src/js/pages/events.js) — From 2027-02-01, To 2027-02-28: only February events; chip "Concerts" narrows further |
| P7-AC3 | Empty range → "No events in the selected dates" + "Clear filter" | met | [src/js/pages/events.js](src/js/pages/events.js) — select May 2027: message and "Clear filter" button |
| P7-AC4 | "To" earlier than "From" → inline error, list not filtered | met | [src/js/pages/events.js](src/js/pages/events.js) — set To before From: error under "To", list unchanged; screen-reader note in [evidence/a11y/p7-manual.md](evidence/a11y/p7-manual.md) |
| P7-AC5 | ?category= from the footer link preselects the filter | met | [src/js/pages/events.js](src/js/pages/events.js) — click the events category link in the footer: the chip is selected |
| P9-AC1 | Main centre address, phone, e-mail, opening-hours table ("Closed"), location map, other info points (accordion on mobile) | met | [src/js/pages/info-centre.js](src/js/pages/info-centre.js) — open info-centre.html: card with address, phone, e-mail and seven rows (Sunday "Closed"), city map with a pin at the centre; at 390 px the two other points are an accordion, at 768 px+ cards; screen-reader note in [evidence/a11y/p9-manual.md](evidence/a11y/p9-manual.md) |
| P9-AC2 | "Call", "Send e-mail", "Get directions" open tel:, mailto: and Google Maps | met | [src/js/pages/info-centre.js](src/js/pages/info-centre.js) — links `tel:+420000000000`, `mailto:info@example.com` and `https://www.google.com/maps/dir/?api=1&destination=50.23112,12.87415` (`target="_blank" rel="noopener"`, ↗ and hidden "opens in a new tab") |
| P9-AC3 | "Show all on map" opens map.html with the Tourist information filter on | met | [src/js/pages/info-centre.js](src/js/pages/info-centre.js), [src/js/pages/map.js](src/js/pages/map.js) — click "Show all on map": only "Tourist information" is checked, 3 pins, "Showing 3 of 20 places" |
| P9-AC4 | Today's row highlighted and labelled "Today" | met | [src/js/pages/info-centre.js](src/js/pages/info-centre.js) — today's row (Karlovy Vary time) has a background, the label "Today" and `aria-current="date"`; checked on a Monday |
| P11-AC1 | "Plan your trip" opens getting-here.html with Train, Bus and Car sections | met | [src/getting-here.html](src/getting-here.html) — click "Plan your trip" in the header: three cards with the headings Train, Bus and Car are shown |
| P11-AC2 | "Train and bus timetables" opens IDOS in a new tab and says it is an external site | met | [src/getting-here.html](src/getting-here.html) — the link has `target="_blank" rel="noopener"`, visible "(IDOS, external site) ↗" and hidden "(opens in a new tab)"; clicking it opens idos.cz in a new tab |
| P11-AC3 | Without IDOS the page still covers all three options | met | [src/getting-here.html](src/getting-here.html) — the cards are static HTML; with idos.cz blocked in DevTools (or offline) all three options still show where you arrive, travel time and tips |
| P12-AC1 | Header or hero search → search.html?q=<term> lists matching sights, news and events in three groups with counts, using the shared cards | met | [src/js/pages/search.js](src/js/pages/search.js) — search "museum" in the header: "6 results for “museum”", groups Sights (2), News (1), Events (3) with sight-card, news-card and event-item; screen-reader note in [evidence/a11y/p12-manual.md](evidence/a11y/p12-manual.md) |
| P12-AC2 | Term shorter than 2 characters → inline message, no search | met | [src/js/pages/search.js](src/js/pages/search.js) — open search.html?q=a, or type "b" in the page field and press Search: "Error: Enter at least 2 characters to search." under the field, no results and no data requests in the Network tab |
| P12-AC3 | Nothing matches → "No results for '<term>'" with links to Sights, City map and News | met | [src/search.html](src/search.html), [src/js/pages/search.js](src/js/pages/search.js) — open search.html?q=zzqx: "No results for “zzqx”" and the links Sights, City map, News |
| P1-AC1 | Home shows hero, 8 sights, 3 newest news, next 4 events, Plan your trip, key numbers, footer as in the wireframe | met | [src/index.html](src/index.html), [src/js/pages/home.js](src/js/pages/home.js) — open index.html and compare with Figma "Final design" → "1 Home" |
| P1-AC2 | Hero search opens search.html?q=<term> | met | [src/index.html](src/index.html) (form action="search.html") — search "spa": search.html?q=spa opens |
| P1-AC3 | If one data file fails, only that section shows an error | met | [src/js/pages/home.js](src/js/pages/home.js) — block news.json in DevTools → only News and Travel tips show the error; note in [evidence/a11y/p1-manual.md](evidence/a11y/p1-manual.md) |
| P1-AC4 | Authors of the project are listed (J2) | met | [src/index.html](src/index.html), section "About this project" |
| P10-AC1 | Empty name, invalid e-mail, no topic or message < 20 characters → nothing sent, inline errors with aria-describedby / aria-invalid, focus on the first invalid field | met | [src/js/pages/contact-form.js](src/js/pages/contact-form.js) — open info-centre.html, press "Send message" on the empty form: four errors under the fields, focus in "Your name", no `[api.post mock]` line in the Console; screen-reader note in [evidence/a11y/p10-manual.md](evidence/a11y/p10-manual.md) |
| P10-AC2 | Valid form → "Sending…" and disabled, JSON via api.post('contact'), success announced, form reset | met | [src/js/pages/contact-form.js](src/js/pages/contact-form.js) — fill in all fields and send: the button shows "Sending…" (disabled), the Console shows `[api.post mock] contact: {"name":…,"email":…,"topic":…,"message":…}`, then "Thank you, your message has been sent…" (role="status") and empty fields |
| P10-AC3 | Mock error (MOCK_FAIL = true) → error message, data stays in the form | met | [src/js/config.js](src/js/config.js), [src/js/pages/contact-form.js](src/js/pages/contact-form.js) — set `MOCK_FAIL = true`, send a valid form: "Your message was not sent…" (role="alert"), all entered values remain |
| P13-AC1 | A− / A / A+ in the utility bar → 90 % / 100 % / 125 % text, no horizontal scroll or overlap, kept across pages (localStorage) | met | [src/js/components/display-settings.js](src/js/components/display-settings.js), [src/css/components/display-settings.css](src/css/components/display-settings.css) — click A+ on any page: text grows, the button shows pressed; open another page: still 125 %; all 12 pages checked at 320 / 390 / 768 / 1024 / 1280 / 1440 px with A+ and high contrast: no horizontal scroll (DoD A27); notes in [evidence/a11y/p13-manual.md](evidence/a11y/p13-manual.md) |
| P13-AC2 | "High contrast" applies the high-contrast token set, toggle has aria-pressed, kept across pages | met | [src/css/tokens.css](src/css/tokens.css) (`[data-contrast="high"]`, values from [design/DESIGN.md](design/DESIGN.md) §7), [src/js/components/display-settings.js](src/js/components/display-settings.js) — click "High contrast": black background, white and yellow text, aria-pressed="true" in DevTools; reload or open another page: still on |
| P13-AC3 | accessibility.html shows the statement (WCAG 2.2 AA target, known limitations, contact) | met | [src/accessibility.html](src/accessibility.html) — open accessibility.html: sections "Our target", "Known limitations", "Contact and feedback" |
| P4-AC1 | Pins from places.json on the base map, category filters with counts, results list with distance | met | [src/js/components/city-map.js](src/js/components/city-map.js), [src/js/pages/map.js](src/js/pages/map.js) — open map.html: 20 pins, counts next to filters, list sorted by distance |
| P4-AC2 | Filters and search update pins and list together; nothing matches → "No places found" + "Reset filters" | met | [src/js/pages/map.js](src/js/pages/map.js) — uncheck "Parking": its pins and rows disappear; search "zzzz": message and reset button |
| P4-AC3 | Pin or result opens the place card; mobile bottom sheet, Esc returns focus | met | [src/js/pages/map.js](src/js/pages/map.js) — click a pin: card on the map; at 390 px a bottom sheet; Esc returns focus — note in [evidence/a11y/p4-manual.md](evidence/a11y/p4-manual.md) |
| P4-AC4 | "Get directions" opens Google Maps; "Details" opens the sight | met | [src/js/pages/map.js](src/js/pages/map.js), `EXTERNAL.directions` in [src/js/config.js](src/js/config.js) — open the card of Mill Colonnade, click both buttons |
| P4-AC5 | Locate-me recalculates distances; denied / outside → message, distances from the centre | met | [src/js/pages/map.js](src/js/pages/map.js) — click the locate button outside Karlovy Vary: message; DevTools Sensors 50.2250, 12.8800: "You are here" and re-sorted list |
| P4-AC6 | Filters and selected place restored from the URL (?category=, ?place=) | met | [src/js/pages/map.js](src/js/pages/map.js) — "Show on city map" on a sight page and "Show all on map" on the info centre page open the right state |
| P4-AC7 | Mobile "Map" / "List" toggle | met | [src/js/pages/map.js](src/js/pages/map.js) — at 390 px the toggle switches the views |
| P14-AC1 | Lighthouse mobile on each page: Performance ≥ 90, LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms | met | [evidence/lighthouse/](evidence/lighthouse/README.md) — 12 reports, Performance 97–100, LCP 1.21–2.47 s, CLS ≤ 0.049, TBT ≤ 36 ms; every page was measured at least 3 times and the median run is saved. Two single runs were over the LCP limit: home page 2.71 s (median 2.13 s) and info centre 2.73 s (1 of 10 runs; median of the final version 2.46 s) |
| P14-AC2 | All HTML and CSS files: 0 errors in the W3C validators | met | [p14-html.txt](evidence/validators/p14-html.txt) (12 files), [p14-css.txt](evidence/validators/p14-css.txt) (27 files) |
| P14-AC3 | Each page tested with axe, keyboard and NVDA: 0 errors, notes in evidence/a11y/ | met | all 12 pages checked by hand with axe, keyboard and NVDA: [p14-manual.md](evidence/a11y/p14-manual.md); axe screenshot of the info centre with the new map: [p14-axe.png](evidence/a11y/p14-axe.png); the notes of P1–P13 are in `evidence/a11y/` |
| P14-AC4 | sitemap.xml, robots.txt and JSON-LD: no errors on validator.schema.org | met | [p14-schema.txt](evidence/validators/p14-schema.txt) — 34 pages with JSON-LD, 0 errors, 0 warnings; [src/sitemap.xml](src/sitemap.xml) (40 URLs), [src/robots.txt](src/robots.txt) |
| P14-AC5 | All pages work in Chrome, Firefox, Safari and Edge | met | all four browsers checked by hand ([p14-manual.md](evidence/a11y/p14-manual.md)), Firefox and Edge also by a script; screenshots: [Chrome](evidence/screenshots/p14-chrome.png), [Safari](evidence/screenshots/p14-safari.png) (on a remote Mac, BrowserStack), [Firefox](evidence/screenshots/p14-firefox-index-1280.png), [Edge](evidence/screenshots/p14-edge-index-1280.png) |

## 2. Definition of Done
| ID | DoD item (short) | Status | Evidence |
|---|---|---|---|
| A1 | Acceptance criteria met | met | all rows of section 1 are met |
| A2 | Finished pages still work | met | [p14-manual.md](evidence/a11y/p14-manual.md) (all 12 pages after the last change), [final-check.txt](evidence/validators/final-check.txt) (45 addresses, 0 problems) |
| A3 | Zero console errors | met | [final-check.txt](evidence/validators/final-check.txt) |
| A4 | Runs locally, no 404 | met | [final-check.txt](evidence/validators/final-check.txt) |
| A5 | Only HTML, CSS and vanilla JS | met | [final-check.txt](evidence/validators/final-check.txt) — no external .js or .css URL, no package.json |
| A6 | Functions ≤ 40 lines, each explained | partly met | [final-check.txt](evidence/validators/final-check.txt) — 0 of 244 functions are longer than 40 lines. Not met: some pull requests do not explain every new function in one sentence (P0 #19, P0-C #21, P2 #22, P5 #23, P7 #24, P1 #28, P6 and P8 #35) |
| A7 | Valid HTML and CSS | met | [p14-html.txt](evidence/validators/p14-html.txt), [p14-css.txt](evidence/validators/p14-css.txt) — 0 errors |
| A8 | Responsive from 320 px, as in Figma | met | [final-check.txt](evidence/validators/final-check.txt) — no horizontal scroll at 320 / 390 / 768 / 1440 px; comparison with the frames in [p3](evidence/a11y/p3-manual.md) and [p9](evidence/a11y/p9-manual.md) notes; pages without frames follow PRD §7, 2026-12-06 |
| A9 | Flexbox and Grid for layout | met | [src/css/layout.css](src/css/layout.css), [src/css/pages/](src/css/pages/) — no `float`; `position: absolute` only for overlays, map pins and hidden text |
| A10 | Keyboard | met | [p14-manual.md](evidence/a11y/p14-manual.md), part "Keyboard only" |
| A11 | axe DevTools: 0 issues | met | [p14-manual.md](evidence/a11y/p14-manual.md), all 12 pages; screenshots `evidence/a11y/p*-axe*.png` |
| A12 | Semantic HTML first, ARIA by APG | met | [accordion.js](src/js/components/accordion.js), [chips.js](src/js/components/chips.js), [nav.js](src/js/components/nav.js); patterns listed in DOCUMENTATION.md, section 4 |
| A13 | Only colour pairs of DESIGN.md | met | [design/DESIGN.md](design/DESIGN.md) §3, [final-check.txt](evidence/validators/final-check.txt) — no colour outside tokens.css |
| A14 | Reduced motion | met | [src/css/base.css](src/css/base.css) (`prefers-reduced-motion`), [final-check.txt](evidence/validators/final-check.txt) — 0 animated elements |
| A15 | Images: WebP, srcset, size, alt, lazy | met | [sight-card.js](src/js/components/sight-card.js), `src/assets/img/` (12 photos in 5 widths), [Lighthouse reports](evidence/lighthouse/README.md) |
| A16 | Assets documented | met | [design/ASSETS.md](design/ASSETS.md), `design/source/` |
| A17 | SEO basics | met | [final-check.txt](evidence/validators/final-check.txt) — unique title, description and canonical; Lighthouse SEO 100 on 11 pages. search.html has 69 because it is noindex on purpose (PRD §7, 2026-12-10) |
| A18 | Data layer and states | met | [src/js/api.js](src/js/api.js), [src/js/config.js](src/js/config.js), [final-check.txt](evidence/validators/final-check.txt) — error with "Try again" on 8 pages; empty states in section 1 (P2-AC3, P5-AC5, P7-AC3, P12-AC3) |
| A19 | No secrets or personal data | met | search for key, password, secret and token in `src/` finds no credentials; contacts are placeholders ([design/ASSETS.md](design/ASSETS.md)) |
| A20 | Teaching note in the header | met | [final-check.txt](evidence/validators/final-check.txt) — visible on all pages at 320–1440 px |
| A21 | Documentation sync | partly met | [PRD.md](PRD.md) §6 and §7 are complete, [AI-LOG.md](AI-LOG.md) has every increment. Not met: "Changed or rejected by hand" still has the template text in P0, P0-D, P0-C, P2, P5 and P7, and is missing in P6 and P8 |
| A22 | A bug adds a DoD item | met | [DoD.md](DoD.md) Part C: A26 (P12), A27 (P13), A28 and A29 (P14) |
| A23 | Detail pages: title, canonical, not found | met | [page-meta.js](src/js/components/page-meta.js), [final-check.txt](evidence/validators/final-check.txt) — 32 items and 3 unknown ids |
| A24 | External links say so | met | [p3](evidence/a11y/p3-manual.md), [p9](evidence/a11y/p9-manual.md), [p11](evidence/a11y/p11-manual.md) notes, [p14-manual.md](evidence/a11y/p14-manual.md) |
| A26 | Hidden elements are hidden | met | [search.css](src/css/pages/search.css), [p12 notes](evidence/a11y/p12-manual.md) |
| A27 | A+ and high contrast at 320 px | met | [p13 notes](evidence/a11y/p13-manual.md), [final-check.txt](evidence/validators/final-check.txt) |
| A28 | No layout shift | met | [evidence/lighthouse/](evidence/lighthouse/README.md) — CLS ≤ 0.049 |
| A29 | Files in the head and component CSS | met | [final-check.txt](evidence/validators/final-check.txt) — no 404; `og:image` is the Mill Colonnade photo in `src/assets/img/` |
| B1 | Lighthouse limits | met | [evidence/lighthouse/](evidence/lighthouse/README.md) — Performance 97–100, medians within all limits; two single runs were over the LCP limit (see P14-AC1). Measured in Edge, not in Chrome |
| B2 | All files pass the validators | met | [p14-html.txt](evidence/validators/p14-html.txt) (12 files), [p14-css.txt](evidence/validators/p14-css.txt) (27 files) — saved as text, not as screenshots |
| B3 | Screen reader | met | [screen-reader.md](evidence/a11y/screen-reader.md) |
| B4 | Four browsers | met | [p14-manual.md](evidence/a11y/p14-manual.md); `evidence/screenshots/p14-*.png` (Safari on a remote Mac, BrowserStack) |
| B5 | sitemap, robots.txt, JSON-LD | met | [src/sitemap.xml](src/sitemap.xml), [src/robots.txt](src/robots.txt), [p14-schema.txt](evidence/validators/p14-schema.txt) — 0 errors |
| B6 | Authors on the home page | met | [src/index.html](src/index.html), section "About this project": Samuel Brabec, Ivan Budko, Büşra Tarhan |
| B7 | Run from ZIP on a fresh machine | partly met | unzipped into a new folder and started with the README commands, on the same computer: 0 problems. Still to do: a team member who did not make the ZIP repeats it on another computer |
| B8 | ZIP contents | met | the web ZIP was listed after it was made: README, PRD, DoD, AI-LOG, EVALUATION, DOCUMENTATION, `design/`, `evidence/`, `scripts/`, `src/`; no `node_modules`, `.git` or `.DS_Store` |
| B9 | This evaluation is complete | partly met | sections 1 and 2 are filled in and the note on lab data is at the top; the reflection (section 3) and the read-through by all three members are still missing |

## 3. Reflection (about half a page)
- Which acceptance criteria or DoD items caught real problems: 
- The DoD caught a few issues, including lighthouse limits in P14, where 7 of the 12 pages scored below 90, mainly because of the footer behaviour - we can't see this in localhost.
- The detail page and the external link checks (A23 and A24) showed that Event detail had no title of its own and also didn't say "Get directions" opens a new tab (even if P8 was)
- already marked as done. Lastly, in P12, the hidden results were still visible on the page. We would've never noticed it without the check.


- What was added to the DoD during the semester and why:
- After some bugs, A26 was added to adress hidden elements, A27 was added after a bug at 125% text at 320 px, A28 was added because of a layout shift and lastly A29 adressed missing files
- and styles. A25 was removed (mandatory check by teammate before PR), as most of the checking was done by others throughout the project anyway.


- What we would specify differently next time:
- Lighthouse tests took a lot of P14's runtime, so maybe building them with each page would have been more preferable
- It would have been nice to create wireframes for every page, as making designs out of just the template later took a lot of our time
- The AI-LOG notes and PR descriptions were a little too much work without AI, but we made a template and stuck to it, maybe something more concise next time
- In general, AI helped a lot in this project. Claude and Gemini were used for both part of the documentation and building the website, especially for the parts where
- we had to implement complex features that none of us have experience in. Because of AI, our workflow was optimized and we could focus on the stuff that mattered (it all matters in the end).


