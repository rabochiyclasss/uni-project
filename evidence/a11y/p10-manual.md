# P10 — manual checks (2026-12-09, Firefox, NVDA)

- [ ] Keyboard only: after the P9 content, Tab reaches "Your name" → "E-mail" → "Topic" → "Your message" → "Send message" in this order; the orange focus ring is visible on every field and the button.
- [ ] Empty form + Enter on "Send message": an error appears under each of the four fields, focus moves to "Your name", and the Console shows no `[api.post mock]` line (nothing sent) (AC1).
- [ ] NVDA on "Your name" after the failed submit: reads "Your name, edit, invalid entry, required, Error: Enter your name." (aria-invalid + aria-describedby) (AC1).
- [ ] E-mail "jana@" → "Error: Enter an e-mail address like name@example.com."; message "Hello" → "Error: Write at least 20 characters (now 5)."; each error disappears while the field is corrected (AC1).
- [ ] Valid form: the button shows "Sending…" and cannot be pressed again; NVDA announces "Thank you, your message has been sent…"; all fields are empty again; the Console shows the JSON with name, email, topic and message (AC2).
- [ ] `MOCK_FAIL = true` in `src/js/config.js` (set back to `false` afterwards): NVDA announces "Your message was not sent…"; all entered values stay in the form; focus is back on "Send message" (AC3).
- [ ] 320 / 390 / 768 / 1440 px and zoom 125 %: no horizontal scroll; one column on mobile, name and e-mail side by side from 768 px, introduction beside the form at 1440 px.
- [ ] Console without red errors; Network without 404.
- [ ] High contrast (`data-contrast="high"` on `<html>` in DevTools): fields, error texts, button and the result messages readable.
