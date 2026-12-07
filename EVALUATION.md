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
| P11-AC1 | "Plan your trip" opens getting-here.html with Train, Bus and Car sections | met | [src/getting-here.html](src/getting-here.html) — click "Plan your trip" in the header: three cards with the headings Train, Bus and Car are shown |
| P11-AC2 | "Train and bus timetables" opens IDOS in a new tab and says it is an external site | met | [src/getting-here.html](src/getting-here.html) — the link has `target="_blank" rel="noopener"`, visible "(IDOS, external site) ↗" and hidden "(opens in a new tab)"; clicking it opens idos.cz in a new tab |
| P11-AC3 | Without IDOS the page still covers all three options | met | [src/getting-here.html](src/getting-here.html) — the cards are static HTML; with idos.cz blocked in DevTools (or offline) all three options still show where you arrive, travel time and tips |

## 2. Definition of Done
| ID | DoD item (short) | Status | Evidence |
|---|---|---|---|
| A1 | | | |

## 3. Reflection (about half a page)
- Which acceptance criteria or DoD items caught real problems:
- What was added to the DoD during the semester and why:
- What we would specify differently next time:
