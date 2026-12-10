# Lighthouse results (P14, 2026-12-10)

Lab data, not field data from real users (G5). Lighthouse 13.5.0 built into Microsoft Edge 158 (DevTools),
started by a script without a visible window, mobile preset (412 × 823 px), default simulated throttling
(slow 4G, 4× slower CPU), clean browser profile, site served by `python -m http.server 8000`.

Every page was measured at least 3 times. The saved report `<page>.html` is the run with the median LCP;
the last column shows the lowest and the highest LCP of all runs. "Before" is the Performance score at the
start of P14. Limits: Performance ≥ 90, LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms.

| Page | Before | Performance | LCP | CLS | TBT | Accessibility | Best practices | SEO | LCP, all runs |
|---|---|---|---|---|---|---|---|---|---|
| index.html | 98 | **99** | 2.13 s | 0.000 | 0 ms | 100 | 100 | 100 | 2.12–2.71 s |
| sights.html | 70 | **99** | 2.12 s | 0.011 | 0 ms | 100 | 100 | 100 | 2.12–2.13 s |
| sight.html | 74 | **98** | 2.28 s | 0.049 | 0 ms | 100 | 100 | 100 | 2.28–2.29 s |
| map.html | 97 | **97** | 2.27 s | 0.007 | 0 ms | 96 | 100 | 100 | 2.27–2.27 s |
| events.html | 100 | **100** | 1.53 s | 0.002 | 0 ms | 100 | 100 | 100 | 1.52–1.60 s |
| event.html | 74 | **97** | 2.44 s | 0.026 | 36 ms | 100 | 100 | 100 | 2.43–2.48 s |
| getting-here.html | 100 | **100** | 1.21 s | 0.000 | 0 ms | 100 | 100 | 100 | 1.21–1.22 s |
| info-centre.html | 81 | **97** | 2.46 s | 0.005 | 6 ms | 100 | 100 | 100 | 2.42–2.73 s |
| news.html | 75 | **98** | 2.36 s | 0.024 | 0 ms | 100 | 100 | 100 | 2.34–2.36 s |
| article.html | 74 | **98** | 2.27 s | 0.023 | 0 ms | 100 | 100 | 100 | 2.21–2.27 s |
| search.html | 74 | **97** | 2.47 s | 0.000 | 0 ms | 100 | 100 | 69 | 2.42–2.47 s |
| accessibility.html | 100 | **100** | 1.36 s | 0.000 | 0 ms | 100 | 100 | 100 | 1.36–1.40 s |

Pages with `?id=` or `?q=`: sight.html?id=mill-colonnade, event.html?id=new-year-chamber-gala,
article.html?id=winter-lighting-along-colonnades, search.html?q=spa.

- map.html, Accessibility 96: "target size" — pins of near places overlap on a phone; the list and the zoom do the same (PRD §7).
- search.html, SEO 69: "Page is blocked from indexing" — intended, search results are noindex (PRD §7).
- info-centre.html and event.html were measured again after the info centre got the real city map. The map image is now the LCP element of the info centre (LCP 1.70 s before). It was measured 7 times with the whole map (one run was over 2.5 s: 2.73 s) and 3 times with the final zoom (2.45–2.47 s); the saved report is the median of the last 3.
- The numbers change a little with every run; a busy computer gives worse results.
