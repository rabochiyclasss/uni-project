# P12 — manual checks (2026-12-09, Firefox, NVDA)

- [x] Header search (desktop) and the search button + field (below 1280 px): "museum" + Enter opens search.html?q=museum; the hero search on the home page does the same (AC1).
- [x] search.html?q=museum: h1 "Search results for “museum”", tab title "Results for “museum” — Search — Karlovy Vary"; NVDA announces "6 results for “museum”" once; groups Sights (2), News (1), Events (3) with the same cards as the Sights, News and Event calendar pages (AC1).
- [x] NVDA heading list (Insert+F7): h1 "Search results for “museum”", h2 "Sights (2)", "News (1)", "Events (3)", h3 for every card; no skipped levels.
- [x] search.html?q=lazne finds the events at "Lázně III" (diacritics ignored).
- [x] search.html?q=a: "Error: Enter at least 2 characters to search." under the field, no groups shown, no data requests in the Network tab; NVDA on the field reads "invalid entry" and the error text (AC2).
- [x] Page field: type "b" and press Search: the page does not reload, the error appears and focus stays in the field; typing a second character removes the error (AC2).
- [x] search.html?q=zzqx: NVDA announces "No results for “zzqx”"; the links Sights, City map and News are shown and work (AC3).
- [x] Keyboard only: Tab order header → page field → Search → cards ("Learn more", "Read more", event titles) → footer; the orange focus ring is visible everywhere.
- [x] Error state: block `events.json` in DevTools (Network → right-click → Block request URL), reload search.html?q=museum: only the Events group shows the error with "Try again"; Sights and News still show their results; after unblocking, "Try again" loads the events and updates the summary.
- [x] 320 / 390 / 768 / 1440 px and zoom 125 %: no horizontal scroll (also with a long term such as `?q=thermalspringsofkarlovyvaryeverywhere`); sights 1 / 2 / 4 and news 1 / 2 / 3 columns.
- [x] Console without red errors; Network without 404.
- [x] High contrast (`data-contrast="high"` on `<html>` in DevTools): field, error text, summary, "No results" box and cards readable.
