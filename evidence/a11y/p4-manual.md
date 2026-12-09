# P4 — manual checks (2026-12-09, Chrome)

- [x] Keyboard only: search, filters, list items, pins, map controls (zoom in / out, use my location), map frame and card buttons reachable; focus ring visible; logical order.
- [x] Filters: fieldset with legend "Show on map"; Space toggles a checkbox; pins and list update together.
- [x] Pins: announced as "<name>, <category>, toggle button"; aria-pressed="true" on the selected pin.
- [x] Place card: opens on the map next to the pin without resizing the map; focus moves to the card heading; Esc / Close returns focus to the pin or list item; on 390 px it is a bottom sheet.
- [x] Live regions: "Showing X of 20 places", zoom level and location messages are announced by VoiceOver.
- [x] "Use my location": outside the map area / permission blocked → message, distances from the city centre; inside the area (DevTools Sensors 50.2250, 12.8800) → "You are here" marker and re-sorted list.
- [x] Zoom 1× / 1.5× / 2×: pins and the card stay in place; the map frame scrolls with arrow keys after Tab.
- [x] Map / List toggle (< 768 px): aria-pressed on the active button.
- [x] 320 px and 125 % zoom: no horizontal page scroll (only the map frame scrolls), nothing cut off.
- [x] Console without red errors, Network without 404.