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

## 2. Definition of Done
| ID | DoD item (short) | Status | Evidence |
|---|---|---|---|
| A1 | | | |

## 3. Reflection (about half a page)
- Which acceptance criteria or DoD items caught real problems:
- What was added to the DoD during the semester and why:
- What we would specify differently next time:
