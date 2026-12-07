# P11 — manual checks (2026-12-07, Chrome, NVDA)

- [x] Keyboard only (Tab / Shift+Tab / Enter): skip link → header → "Train and bus timetables" → footer in a logical order; the orange focus ring is visible on the IDOS button and sits outside it.
- [x] "Plan your trip" in the header opens getting-here.html with Train, Bus and Car cards (AC1).
- [x] Enter on "Train and bus timetables" opens idos.cz in a new tab (AC2).
- [x] Screen reader (NVDA / VoiceOver) reads the link as "Train and bus timetables (IDOS, external site) (opens in a new tab)"; the ↗ arrow is not read.
- [x] DevTools → Network → block idos.cz (or go offline after load): all three cards still show their information (AC3).
- [x] 320 / 390 / 768 / 1440 px and zoom 125 %: no horizontal scroll; 1 column below 1280 px, 3 columns from 1280 px.
- [x] Console without red errors; Network without 404 (getting-here.css loads).
- [x] High contrast (`data-contrast="high"` on `<html>` in DevTools): button yellow with black text, cards readable.
