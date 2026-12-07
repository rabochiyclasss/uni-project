# P9 — manual checks (2026-12-07, Firefox, NVDA)

- [x] Keyboard only (Tab / Shift+Tab / Enter / Space): skip link → header → breadcrumbs → phone and e-mail links → "Call" → "Get directions" → "Send e-mail" → "Show all on map" → other info points (accordion buttons or card links) → footer, in a logical order; the orange focus ring is visible on every element.
- [x] NVDA reads the opening-hours table with its caption "Opening hours"; on today's row it reads the day, "Today" and the hours (AC4).
- [x] NVDA reads "link, Get directions to Tourist Info Centre — T. G. Masaryka (Google Maps, opens in a new tab)"; the ↗ arrow is not read; Enter opens Google Maps in a new tab with the centre as destination (AC2).
- [x] "Call" opens a `tel:` link and "Send e-mail" opens a `mailto:` link (AC2).
- [x] NVDA reads the map as an image: "Schematic map (not to scale) with a pin at Tourist Info Centre — T. G. Masaryka, …" (AC1).
- [x] At 390 px: Enter / Space on an other-info-point heading opens and closes its panel; NVDA reads "…, button, expanded" / "collapsed" (AC1).
- [x] "Show all on map" opens map.html?category=tourist-info (AC3).
- [x] DevTools → Network → block `info-points.json`: error message with "Try again"; unblock and "Try again" loads the page.
- [x] 320 / 390 / 768 / 1440 px and zoom 125 %: no horizontal scroll; layout matches the Figma Tourist info centre frames (390 and 768: map inside the card; 1440: map beside the card, other points as cards).
- [x] Console without red errors; Network without 404.
- [x] High contrast (`data-contrast="high"` on `<html>` in DevTools): card, table, "Today" label, buttons and map readable.
