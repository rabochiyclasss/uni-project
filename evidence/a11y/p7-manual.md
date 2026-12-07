# P7 — manual checks (2026-12-07, Chrome)

- [x] Keyboard only: date inputs, "Clear filter", chips and all event links reachable; focus ring visible; logical order.
- [x] Date filter: fields grouped in a fieldset with legend "Filter by date"; each input has a visible label.
- [x] "To" earlier than "From": error text under "To", aria-invalid="true", linked with aria-describedby; VoiceOver reads the error on focus; list not filtered.
- [x] "Clear filter" resets dates and category and moves focus to "From".
- [x] VoiceOver headings list (VO+U): "Event calendar" and one h2 per month.
- [x] Chips: aria-pressed on the selected chip; "Showing X of Y events" announced.
- [x] 320 px and 125 % zoom: date fields stack, badges and titles readable, no horizontal scroll.
- [x] Console without red errors, Network without 404.