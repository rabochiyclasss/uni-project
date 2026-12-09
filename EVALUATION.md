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
| P7-AC1 | Upcoming events by date (date badge, title, venue), past events hidden | met | [src/js/pages/events.js](src/js/pages/events.js), [src/js/components/event-item.js](src/js/components/event-item.js) — open events.html: events grouped by month; set an event's dates in the past in events.json → it disappears |
| P7-AC2 | Date range and category filter | met | [src/js/pages/events.js](src/js/pages/events.js) — From 2027-02-01, To 2027-02-28: only February events; chip "Concerts" narrows further |
| P7-AC3 | Empty range → "No events in the selected dates" + "Clear filter" | met | [src/js/pages/events.js](src/js/pages/events.js) — select May 2027: message and "Clear filter" button |
| P7-AC4 | "To" earlier than "From" → inline error, list not filtered | met | [src/js/pages/events.js](src/js/pages/events.js) — set To before From: error under "To", list unchanged; screen-reader note in [evidence/a11y/p7-manual.md](evidence/a11y/p7-manual.md) |
| P7-AC5 | ?category= from the footer link preselects the filter | met | [src/js/pages/events.js](src/js/pages/events.js) — click the events category link in the footer: the chip is selected |
| P9-AC1 | Main centre address, phone, e-mail, opening-hours table ("Closed"), location map, other info points (accordion on mobile) | met | [src/js/pages/info-centre.js](src/js/pages/info-centre.js) — open info-centre.html: card with address, phone, e-mail and seven rows (Sunday "Closed"), schematic map with a pin; at 390 px the two other points are an accordion, at 768 px+ cards; screen-reader note in [evidence/a11y/p9-manual.md](evidence/a11y/p9-manual.md) |
| P9-AC2 | "Call", "Send e-mail", "Get directions" open tel:, mailto: and Google Maps | met | [src/js/pages/info-centre.js](src/js/pages/info-centre.js) — links `tel:+420000000000`, `mailto:info@example.com` and `https://www.google.com/maps/dir/?api=1&destination=50.23112,12.87415` (`target="_blank" rel="noopener"`, ↗ and hidden "opens in a new tab") |
| P9-AC3 | "Show all on map" opens map.html with the Tourist information filter on | partly met | [src/js/pages/info-centre.js](src/js/pages/info-centre.js) — the link points to `map.html?category=tourist-info`; turning the filter on from `?category=` is done by P4 (PRD Section 7, 2026-12-07) |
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

## 2. Definition of Done
| ID | DoD item (short) | Status | Evidence |
|---|---|---|---|
| A1 | | | |

## 3. Reflection (about half a page)
- Which acceptance criteria or DoD items caught real problems:
- What was added to the DoD during the semester and why:
- What we would specify differently next time:
