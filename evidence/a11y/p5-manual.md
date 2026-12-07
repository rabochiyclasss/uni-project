# P5 — manual checks (2026-12-07, Chrome)

- [x] Keyboard only: search, chips, all "Read more" links, pagination / "Load more" reachable; focus ring visible; logical order.
- [x] Search form: input has a visible label; Enter submits; results update without page reload.
- [x] Chips: aria-pressed="true" only on the selected chip; result count "Showing X of Y articles" announced by VoiceOver.
- [x] Pagination (≥ 768 px): announced as "Pagination, navigation"; current page has aria-current="page"; after changing page focus moves to the list.
- [x] "Load more" (< 768 px): appends the next 6 articles; focus does not jump to the top.
- [x] VoiceOver: "Read more" announced with the article title.
- [x] 320 px and 125 % zoom: compact cards, chips wrap, no horizontal scroll.
- [x] Console without red errors, Network without 404.