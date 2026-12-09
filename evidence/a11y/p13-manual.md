# P13 — manual checks (2026-12-09)

axe DevTools (Firefox, axe-core 4.10.3, WCAG 2.1 AA) on index.html: 0 issues with normal colours
(p13-axe-normal.png) and 0 issues with High contrast on (p13-axe-high.png).

Checked in Chrome (lines marked "NVDA" are still to be checked with the screen reader):

- [x] Utility bar on any page: A+ makes all text bigger (125 %), A− smaller (90 %), A back to normal; the chosen option is bold and underlined (AC1).
- [x] With A+ chosen, open another page and reload: the text stays at 125 % and A+ is still marked (AC1, localStorage).
- [x] "High contrast": black background, white text, yellow buttons, cyan focus ring; the setting stays on other pages and after a reload; a second click switches it off (AC2).
- [x] No flash: with high contrast on, moving between pages does not show the light colours for a moment.
- [x] Below 768 px (320 and 390 px) the buttons are shown in the utility bar under the teaching note.
- [x] A+ and high contrast on all 12 pages at 320 / 390 / 768 / 1024 / 1280 / 1440 px: no horizontal scroll (DoD A27); screenshots of Home, News, Events, Info centre and Accessibility show no overlapping text.
- [x] accessibility.html: h1 "Accessibility", h2 "Display settings" and "Accessibility statement", h3 for each part, no skipped levels; the statement shows the WCAG 2.2 AA target, known limitations and contact (AC3).
- [x] The buttons on the Accessibility page and in the utility bar stay in step (both read the same setting).
- [x] Event calendar in high contrast: the date fields and their calendar icons are visible.
- [x] Console without red errors; Network without 404.
- [ ] NVDA: the buttons are read as "A+ larger text, toggle button, pressed" and "High contrast, toggle button, pressed / not pressed".
- [ ] Keyboard only: Tab reaches A−, A, A+, High contrast after the teaching note; Enter and Space both switch them; the focus ring is visible in normal and in high-contrast mode.
