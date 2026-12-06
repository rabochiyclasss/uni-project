# P0-D — manual checks (2026-12-06, Chrome)

- [x] Keyboard only (Tab / Shift+Tab / Enter / Esc) on index.html: the orange focus ring is visible on every link and button, including the footer; on "Plan your trip" the ring sits outside the button (outline-offset 2px).
- [x] Regression: mobile menu (390 px), footer accordion and dev/api-test.html states still work.
- [x] Console without red errors (except the expected 404 for data/sights.json on dev/api-test.html); Network without 404.
- [x] 320 px width: no horizontal scroll, logo and name fit in the header.
- [x] High-contrast mode (attribute data-contrast="high" on <html> set in DevTools): black / white / yellow, text readable, focus ring cyan.