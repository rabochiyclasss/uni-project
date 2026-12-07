# P3 — manual checks (2026-12-07, Firefox, NVDA)

- [x] Keyboard only (Tab / Shift+Tab / Enter / Space): skip link → header → breadcrumbs → "Get directions" → "Show on city map" → six accordion buttons → "Call" / "Show on map" in the info centre card → nearby "Learn more" links → footer, in a logical order; the orange focus ring is visible on every element.
- [x] Enter / Space on an accordion heading opens and closes its panel; DevTools shows `aria-expanded` changing between true and false (AC2).
- [x] NVDA (Tab) reads an accordion heading as "History, button, expanded" and "collapsed" after closing it; with H it reports heading level 3. Checked in the NVDA Speech viewer.
- [x] NVDA reads "link, Get directions (opens in a new tab)" followed by the description "Opens in Google Maps (external site)."; the ↗ arrow is not read; Enter opens Google Maps in a new tab with the sight as destination (AC3).
- [x] "Show on city map" opens map.html?place=<id> (AC4).
- [x] Two different ids (mill-colonnade, jan-becher-museum): tab title, meta description and canonical show the sight (AC1, DoD A23).
- [x] sight.html?id=nope: "Sight not found" and the link "Back to the Sights list" work (AC5).
- [x] DevTools → Network → block `sights.json`: error message with "Try again"; unblock and "Try again" loads the sight.
- [x] Block `info-points.json`: only the info centre card shows the error; the rest of the page works. "Call" opens a `tel:` link.
- [x] 320 / 390 / 768 / 1440 px and zoom 125 %: no horizontal scroll; layout matches the Figma Sight detail frames (768: facts beside actions, info card beside nearby; 1440: About + nearby left, facts / actions / info card right).
- [x] Console without red errors; Network without 404.
- [x] High contrast (`data-contrast="high"` on `<html>` in DevTools): buttons, accordion and key facts readable.
