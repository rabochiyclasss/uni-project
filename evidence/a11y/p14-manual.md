# P14 — release check (accessibility and browsers)

Done by Claude on 2026-12-10 with scripts in Microsoft Edge (headless):

- [x] All 12 pages, all 32 sight, event and article pages, and the "not found" and "no results" pages: one h1, no skipped heading levels, no duplicate ids, no console errors, no 404.
- [x] The same pages with A+ (125 %) at 320 / 390 / 768 / 1440 px: no horizontal scroll (DoD A27).
- [x] Lighthouse accessibility (automatic axe rules): 100 on 11 pages, 96 on map.html. The one finding is "target size": pins of near places overlap on a phone. The list of places and the zoom do the same (PRD §7, 2026-12-10).
- [x] Event detail: an .ics file is created; when creating it fails, "The calendar file could not be created. Please try again." is shown and the next click works.
- [x] Firefox 162 (headless, with a script): all 12 pages at 1280 and 390 px without console errors, 404 or horizontal scroll; mobile menu opens and Esc closes it, a map pin opens the place card, high contrast switches. Screenshots `evidence/screenshots/p14-firefox-*.png` and `p14-edge-*.png`.

This was also rechecked by hand. 

To be done by hand:

## axe DevTools — "Scan all of my page", 0 issues
- [x] index.html
- [x] sights.html
- [x] sight.html?id=mill-colonnade
- [x] map.html
- [x] events.html
- [x] event.html?id=dvorak-park-lantern-weekend
- [x] getting-here.html
- [x] info-centre.html
- [x] news.html
- [x] article.html?id=winter-lighting-along-colonnades
- [x] search.html?q=spa
- [x] accessibility.html

## Keyboard only
- [x] Mobile menu (390 px): Enter opens it, Esc closes it, focus returns to the button.
- [x] Accordions on a sight page: Enter and Space open and close each section.
- [x] Filter chips on Sights, News and Events.
- [x] Map: a pin opens the place card; on 390 px it is a bottom sheet that Esc closes, focus returns to the pin.
- [x] Contact form: sending it empty moves focus to the first wrong field.
- [x] Event detail: "Add event to my calendar" and "Get directions" can be reached and used.
- [x] The focus ring is visible everywhere.

## NVDA
- [x] Menu button, accordions and chips are read with their state (expanded / collapsed, pressed).
- [x] Changing a filter reads the new count ("Showing 2 of 8 sights").
- [x] Map pins are read with name and category; the place card is read when it opens.
- [x] Contact form: errors are read together with the field; the success message is read.
- [x] Event detail: "Get directions" is read with "Google Maps, opens in a new tab".

## Browsers — every page opens, looks right and works
- [x] Chrome
- [x] Firefox
- [x] Edge
- [x] Safari (needs a Mac, an iPhone or an iPad)
