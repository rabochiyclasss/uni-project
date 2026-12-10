# PRD: Regional Web Presentation — Statutory City of Karlovy Vary

> Student project created for teaching purposes only (CZU Prague, PEF — Internet Technologies, Client Side).
> Source of truth for structure and behaviour: project documentation `KarlovyVary_Project.pdf` (card sorting, sitemap, user flows A–E, use cases UC-1–UC-3, wireframes) and the Figma file: https://www.figma.com/design/NELB5P7TRBQGJ4gP6TyxJR/web-design
> Status values: `planned` → `in progress` → `done`. Each increment = one task = one GitHub issue = one AI-assisted task logged in `AI-LOG.md`.

## 1. Goal
A modern, accessible and responsive front-end that supports tourism in Karlovy Vary (UNESCO Great Spa Towns of Europe). Instead of a static brochure, it connects visitors with real-world actions: getting directions to sights and springs (Google Maps), checking connections (IDOS), saving events to their own calendar (.ics) and contacting the Tourist info centre. The front-end is built this semester; data is loaded through one data module, so a real backend and third-party APIs can replace the mock data next semester.

## 2. Users
- **Visitor** (primary actor in UC-1–UC-3): anyone planning or making a trip to Karlovy Vary — anonymous, no registration. Mostly on a phone during the visit, on a desktop while planning.
- Out of target: residents and municipal/city-hall services.

## 3. Technical scope

### 3.1 Stack and justification
| Choice | Justification |
|---|---|
| **HTML5 + CSS3 + Vanilla JavaScript (ES modules), no build step** | No framework JS shipped → easiest path to Lighthouse Performance ≥ 90 on every page (G2, G4); every author can explain every line (A6); no `node_modules` in the ZIP. |
| **No third-party UI libraries** | Nothing external to audit for accessibility (B4). Components (accordion, disclosure menu, filter chips, bottom sheet) follow the ARIA Authoring Practices Guide. |
| **Header, utility bar and footer as static HTML in every page** | Present in the HTML response → no layout shift (CLS ≤ 0.1) and crawlable navigation. Only the P0 owner changes them, then propagates to all pages in one PR. |
| **One data module `js/api.js` + one config `js/config.js`** | All endpoints in one file; switching to a real backend means editing `config.js` only (H1, H3). |
| **External hand-off links in `config.js` too** (`EXTERNAL.directions(lat, lng)` for Google Maps directions) | Pages never contain third-party URLs; switching the provider next semester (e.g. Mapy.cz) changes only `config.js` (H3). |
| **Detail pages as templates with `?id=`** (`sight.html`, `article.html`, `event.html`) | Content comes from JSON (H1); JS sets a unique `document.title`, meta description and canonical for each item (I1–I2). Next semester the backend can render them server-side. |
| **City map = own static SVG base map + pins positioned from lat/lng** | No map library or external tiles → no third-party JS, full keyboard/screen-reader control, fast LCP. Turn-by-turn routing is handed over to Google Maps via its public URL scheme (no API key). A map provider can be plugged in next semester through `config.js`. |
| **Local HTTP server: `python3 -m http.server 8000` in `src/`** | `fetch()` does not work over `file://`, and testing via `file://` is not allowed (G1). Python is preinstalled on macOS/Linux; Windows: `py -m http.server 8000`. |
| **Form submit in mock mode (`USE_MOCK` in `config.js`)** | A static server cannot accept POST. In mock mode `api.post()` logs the JSON body and returns a simulated success or error (`MOCK_FAIL`); next semester `USE_MOCK = false` sends a real `POST` (H4). |

The stack must not change without updating this section and logging the decision in Section 7 (B3).

### 3.2 Browsers and layout
Current Chrome, Firefox, Safari, Edge (J1). Mobile-first; breakpoints `min-width: 768px` (tablet) and `min-width: 1280px` (desktop), designed at 390 / 768 / 1440 px in Figma; no horizontal scroll from 320 px (D1–D2); Flexbox + CSS Grid (D3).

### 3.3 Folder structure
```
README.md  PRD.md  DoD.md  AI-LOG.md  EVALUATION.md  DOCUMENTATION.md
scripts/   check-data.py  make-images.py  make-sitemap.py
design/    DESIGN.md  ASSETS.md  source/
evidence/  lighthouse/  validators/  a11y/  screenshots/
src/
  index.html  sights.html  sight.html  map.html  events.html  event.html
  news.html   article.html getting-here.html  info-centre.html
  search.html accessibility.html  robots.txt  sitemap.xml
  css/  tokens.css  base.css  layout.css  components/*.css  pages/*.css
  js/   config.js  api.js  ui-states.js  components/*.js  pages/*.js
  data/ sights.json  places.json  news.json  events.json  info-points.json
  assets/ img/  icons/  map/  logo.svg  favicon.svg
```

**Ownership (prevents merge conflicts):** `tokens.css`, `base.css`, `layout.css`, `config.js`, `api.js`, `ui-states.js`, header/utility bar/footer markup → owner of P0. Others change them only via a PR reviewed by that owner. Shared components are owned by the increment that creates them: `accordion` and `breadcrumbs` (P3, see Section 7, 2026-12-07), `sight-card` and `chips` (P2), `news-card` (P5), `event-item` (P7). Other increments import and reuse them instead of writing their own copy; how to call them is described in the comment at the top of each file in `src/js/components/`.

### 3.4 Mock data contracts (the future backend returns the same shape)
Every file is `{ "items": [ ... ] }`.

| File | One item |
|---|---|
| `sights.json` | `{ id, name, category ("colonnades-springs" \| "museums" \| "viewpoints"), shortText, image, imageAlt, lat, lng, entry, openingHours, springsCount, accessibility, sections: { history, springs, howToGetThere, tips, bestTime, accessibility }, nearby: [id] }` |
| `places.json` (map POIs) | `{ id, name, category ("colonnades-springs" \| "parking" \| "viewpoints" \| "tourist-info" \| "museums"), shortText, openingHours, lat, lng, sightId \| null }` |
| `news.json` | `{ id, title, date (ISO), category ("city" \| "festivals" \| "culture" \| "travel-tips" \| "spa-wellness"), excerpt, body: [paragraph], image, imageAlt, featured (bool) }` |
| `events.json` | `{ id, title, start (ISO), end (ISO), venue, lat, lng, category ("concerts" \| "festivals" \| "exhibitions" \| "spa"), description, image, imageAlt }` |
| `info-points.json` | `{ id, name, isMain (bool), address, phone, email, lat, lng, hours: [{ day, open, close } \| { day, closed: true }] }` |
| `POST contact` | request `{ name, email, topic, message }` → response `{ ok: true, id }` or `{ ok: false, error }` |
"image" is a base path without width and extension (e.g. "assets/img/mill-colonnade"); pages build srcset from "-240.webp", "-480.webp", "-720.webp", "-960.webp", "-1440.webp".

## 4. Out of scope
- Registration, login, user accounts
- Real backend, database, live third-party API calls (next semester)
- Online payments and ticket sales
- Municipal / city-hall content for residents
- Multiple languages (English only, `lang="en"`)

## 5. Pages (from the sitemap)
★ = fully wireframed (desktop 1440, tablet 768, mobile 390). The other 7 pages have no Figma frames; they are built from the components of the wireframed pages (see Section 7, 2026-12-06).

| # | Page | File | Sitemap branch | Required element (B1) |
|---|---|---|---|---|
| 1 | Home ★ | `index.html` | Home | authors listed (J2) |
| 2 | Sights list | `sights.html` | Sights | list loaded from data |
| 3 | Sight detail ★ | `sight.html?id=` | Sights | accordion |
| 4 | City map ★ | `map.html` | City map | interactive map, filters |
| 5 | Event calendar | `events.html` | Events | date filter |
| 6 | Event detail | `event.html?id=` | Events | .ics download |
| 7 | Getting here | `getting-here.html` | Plan your trip | IDOS hand-off |
| 8 | Tourist info centre ★ | `info-centre.html` | Plan your trip | **form with validation** |
| 9 | News list ★ | `news.html` | News | chips, search, pagination |
| 10 | Article | `article.html?id=` | News | — |
| 11 | Search results | `search.html?q=` | Header & footer | — |
| 12 | Accessibility | `accessibility.html` | Header & footer | text size + high contrast |

Header "Plan your trip" CTA → `getting-here.html`. Planned production domain (canonical, sitemap): `https://karlovyvary-guide.example`.

## 6. Increments

| ID | Increment | Depends on | Stage | Status |
|---|---|---|---|---|
| P0 | Foundation: template, header, footer, data module | — | 0 | done |
| P0-D | Visual design & tokens | wireframes | 0 | done |
| P0-C | Mock data & images | §3.4 | 0 | done |
| P1 | Home | P2, P5, P7 (cards) | 3 | done |
| P2 | Sights list (`sight-card`) | P0, P0-C | 1 | done |
| P3 | Sight detail | P2 | 1 | done |
| P4 | City map | P0, P0-C | 1–2 | done |
| P5 | News list (`news-card`) | P0, P0-C | 1 | done |
| P6 | Article | P5 | 1 | done |
| P7 | Event calendar (`event-item`) | P0, P0-C | 2 | done |
| P8 | Event detail + .ics | P7 | 2 | done |
| P9 | Tourist info centre | P0, P0-C | 2 | done |
| P10 | Contact form (on info centre page) | P9 | 2 | done |
| P11 | Getting here | P0 | 3 | done |
| P12 | Site search + results page | P2, P5, P7 | 3 | done |
| P13 | Accessibility page, text size, high contrast | P0 | 2 | done |
| P14 | Release quality (SEO, performance, a11y, validation) | P1–P13 | 4 | done |

---

### P0: Foundation — status: done
- **Depends on:** — · **Blocks:** everything
- **User story:** As a team member, I want a shared page template, styles and data module so that all 12 pages look and behave the same and load data the same way.
- **Acceptance criteria:**
  - **When** a developer runs `python3 -m http.server 8000` in `src/` and opens `http://localhost:8000`, **then** the page shows the utility bar (Tourist info centre · Getting here · Event calendar), the header (logo, main nav Sights / City map / Events / News, search, "Plan your trip" CTA), the note "Student project — for teaching purposes only", the footer, and no console errors.
  - **When** the viewport is below 768 px and the user activates the menu button, **then** the main navigation opens, `aria-expanded` becomes `true`, and Esc closes it and returns focus to the button.
  - **When** the viewport is below 768 px, **then** the footer sections are an accordion (Sights, City map, Events, Plan your trip, News); on desktop they are open columns as in the wireframe.
  - **When** a keyboard user presses Tab once after load, **then** a visible "Skip to main content" link receives focus.
  - **When** a page calls `api.get('sights')`, **then** the URL is taken from `config.js`, `ui-states.js` shows a loading state, and on failure an error message with a "Try again" button.

### P0-D: Visual design & tokens — status: done
- **Depends on:** wireframes · **Blocks:** styling of all pages
- **User story:** As a developer, I want final colours, typography and component styles so that I can turn the black-and-white wireframes into the final look without guessing.
- **Acceptance criteria:**
  - **When** the Figma file is opened, **then** the 5 wireframed pages have a final visual design for mobile, tablet and desktop (C1), and a component sheet shows buttons (primary/secondary), chips, cards, form fields (default/focus/error), focus ring and the footer.
  - **When** a developer opens `design/DESIGN.md`, **then** it lists every allowed text/background pair with its contrast ratio (all ≥ 4.5:1, WebAIM Contrast Checker), also for the high-contrast mode, and describes buttons, forms, focus states and the visual tone.
  - **When** a developer opens `src/css/tokens.css`, **then** it contains exactly the colours, type scale and spacing from `DESIGN.md` as CSS custom properties.
  - **When** the site loads, **then** logo and favicon are SVG, with source files in `design/source/`.

### P0-C: Mock data & images — status: done
- **Depends on:** §3.4 · **Blocks:** all data-driven pages
- **User story:** As a developer, I want realistic content and optimized images so that pages can be built and measured with real-looking data.
- **Acceptance criteria:**
  - **When** each file in `src/data/` is checked with `python3 -m json.tool <file>`, **then** it is valid JSON matching §3.4, with at least 8 sights, 20 map places (≥ 3 per category), 14 news (≥ 2 per category, 1 featured), 10 events over at least 3 months, and the main info centre + 2 other info points.
  - **When** an image is added to `src/assets/img/`, **then** it exists as WebP in widths 480, 960 and 1440 px, its original is in `design/source/`, and its origin and licence are in `design/ASSETS.md`.
  - **When** a text is taken from a third-party source (e.g. karlovyvary.cz), **then** it is rewritten in our own words and the source is cited in `ASSETS.md` (Copyright Act 121/2000 Coll., ČSN ISO 690).

### P1: Home — status: done
- **Depends on:** P2 `sight-card`, P5 `news-card`, P7 `event-item`
- **User story:** As a visitor, I want a home page that shows the city's highlights so that I can start exploring in one click.
- **Acceptance criteria:**
  - **When** the home page loads, **then** it shows the hero (heading, text, "Explore sights" and "Open city map" buttons, search field), 8 sight cards, the 3 newest news, the next 4 events, the "Plan your trip" section, key numbers and the footer — as in the wireframe.
  - **When** the user submits the hero search, **then** `search.html?q=<term>` opens.
  - **When** one of the data files fails, **then** only that section shows an error; the rest of the page works.
  - **When** the user scrolls to the "Authors" section, **then** the names of all team members who collaborated on the project are listed (J2).

### P2: Sights list — status: done
- **Depends on:** P0, P0-C · **Creates:** `sight-card`
- **User story:** As a visitor, I want to browse all sights by type so that I can choose what to visit (flow A).
- **Acceptance criteria:**
  - **When** the page loads, **then** sight cards from `sights.json` are shown, each with image, name, short text and a "Learn more" link to `sight.html?id=<id>`.
  - **When** the user selects a category (All, Colonnades & springs, Museums, Viewpoints), **then** only matching sights are shown and the result count is announced (`aria-live="polite"`).
  - **When** `sights.json` returns no items, **then** "No sights to show" is displayed.
  - **When** the page opens with `?category=<category>` (links in the footer), **then** that category is already selected and only its sights are shown.

### P3: Sight detail — status: done
- **Depends on:** P2 · **Creates:** `accordion`, `breadcrumbs` · **Reuses:** `sight-card` from P2 for nearby sights · **Layout:** Figma "Sight detail" (390 / 768 / 1440)
- **User story:** As a visitor, I want the key facts about a sight and a route to it so that I can go there (flow A, UC-1 7a).
- **Acceptance criteria:**
  - **When** `sight.html?id=<id>` opens, **then** breadcrumbs, name, image and the key facts (Entry, Opening hours, Springs, Accessibility) are shown, and `document.title` and meta description contain the sight's name.
  - **When** the user activates a section heading (History, Springs, How to get there, Tips for visitors, Best time to visit, Accessibility), **then** the panel expands/collapses with `aria-expanded` updated (accordion from P0).
  - **When** the user selects "Get directions", **then** Google Maps opens in a new tab with the sight as destination ((URL built with `EXTERNAL.directions(lat, lng)` from `config.js`)), and the link says it opens an external site.
  - **When** the user selects "Show on city map", **then** `map.html?place=<id>` opens with that place selected.
  - **When** the `id` does not exist, **then** a "Sight not found" message with a link back to the Sights list is shown.

### P4: City map — status: done
- **Depends on:** P0, P0-C
- **User story:** As a visitor, I want to find springs, parking and viewpoints on a map and get directions so that I can reach them (flow B, UC-1).
- **Acceptance criteria:**
  - **When** the page loads, **then** pins from `places.json` are shown on the base map, the category filters show counts, and the results list shows all places with distance.
  - **When** the user changes category filters or types in "Search places…", **then** pins and results update together; **when** nothing matches, **then** "No places found" with a "Reset filters" button is shown (UC-1 4a).
  - **When** the user activates a pin (click, or Tab + Enter) or a result, **then** the place card opens (category, name, description, opening hours, "Get directions", "Details"); on mobile it is a bottom sheet that closes with Esc and returns focus.
  - **When** the user selects "Get directions", **then** Google Maps opens with the place as destination; **when** "Details" is selected and the place has a `sightId`, **then** the Sight detail opens.
  - **When** the user selects the locate-me control and allows geolocation, **then** distances are recalculated from the user's position; if permission is denied, a message is shown and distances are measured from the city centre (UC-1 2a).
  - **When** the user leaves and comes back (or opens `map.html?place=<id>`), **then** the selected filters are restored and the place is selected (UC-1 postcondition).
  - **When** a mobile user selects "List", **then** the results list is shown instead of the map, and "Map" switches back.
  - **Note:** "Get directions" uses `EXTERNAL.directions(lat, lng)` from `config.js` (PRD §3.1) — no Google Maps URL in the page code.

### P5: News list — status: done
- **Depends on:** P0, P0-C · **Creates:** `news-card` · **Reuses:** `chips` from P2 (`src/js/components/chips.js`) for the category filter
- **User story:** As a visitor, I want to browse and filter city news so that I find what is relevant to my trip (flow D, UC-3 A).
- **Acceptance criteria:**
  - **When** the page loads, **then** the featured article and news cards (newest first) are shown, 6 per page.
  - **When** the user selects a category chip (All, City, Festivals, Culture, Travel tips, Spa & wellness), **then** only matching articles are shown, the chip has `aria-pressed="true"`, and the count "Showing X of Y articles" is announced.
  - **When** the user types in the search field and submits, **then** articles whose title or excerpt contain the term are listed (UC-3 3a).
  - **When** there are more results than one page, **then** desktop shows numbered pagination and mobile a "Load more" button (UC-3 5a).
  - **When** no article matches, **then** "No articles found" is shown.
  - **When** the page opens with `?category=<category>` (links in the footer), **then** that category chip is already selected and only its articles are shown.

### P6: Article — status: done
- **Depends on:** P5
- **User story:** As a visitor, I want to read the full article so that I get all details (flow D).
- **Acceptance criteria:**
  - **When** `article.html?id=<id>` opens, **then** breadcrumbs, title, date, category, image and body are shown, and `document.title` contains the article title.
  - **When** the article is shown, **then** up to 3 related articles of the same category appear below it.
  - **When** the `id` does not exist, **then** "Article not found" with a link back to News is shown.

### P7: Event calendar — status: done
- **Depends on:** P0, P0-C · **Creates:** `event-item`
- **User story:** As a visitor, I want to see events during my stay so that I can plan my evenings (flow E, UC-3 B).
- **Acceptance criteria:**
  - **When** the page loads, **then** upcoming events are listed by date (date badge, title, venue) and past events are hidden.
  - **When** the user sets a "from" and "to" date (native `<input type="date">`) or picks a category, **then** only events in that range/category are shown.
  - **When** the range contains no events, **then** "No events in the selected dates" with a "Clear filter" button is shown.
  - **When** "to" is earlier than "from", **then** an inline error is shown and the list is not filtered.
  - **When** the page opens with `?category=<category>` (links in the footer), **then** that category is already selected and only its events are shown.

### P8: Event detail + add to calendar — status: done
- **Depends on:** P7
- **User story:** As a visitor, I want to save an event to my phone calendar so that I don't forget it (flow E, UC-3 steps 8–10).
- **Acceptance criteria:**
  - **When** `event.html?id=<id>` opens, **then** date and time, venue, description, image and a static location map with "Get directions" are shown.
  - **When** the user selects "Add event to my calendar", **then** a valid iCalendar file (RFC 5545) `<event-id>.ics` is generated in the browser and downloaded, and it imports correctly into Google Calendar and Apple Calendar.
  - **When** the download fails, **then** an error message is shown and the page stays open so the user can try again (UC-3 9a).
  - **Note:** "Get directions" uses `EXTERNAL.directions(lat, lng)` from `config.js` (PRD §3.1) — no Google Maps URL in the page code.

### P9: Tourist info centre — status: done
- **Depends on:** P0, P0-C · **Reuses:** `accordion` and `breadcrumbs` from P3 · **Layout:** Figma "Tourist info centre" (390 / 768 / 1440)
- **User story:** As a visitor, I want the address, opening hours and contacts of the info centre so that I can get help (UC-2 steps 5–8).
- **Acceptance criteria:**
  - **When** the page loads, **then** the main centre's address, phone, e-mail and an opening-hours table (one row per day, "Closed" where applicable) from `info-points.json` are shown, plus a location map and the list of other info points (accordion on mobile).
  - **When** the user selects "Call", "Send e-mail" or "Get directions", **then** a `tel:` link, a `mailto:` link or Google Maps with the centre as destination opens.
  - **When** the user selects "Show all on map", **then** `map.html` opens with the Tourist information filter on (UC-2 7a).
  - **When** today's day is in the table, **then** that row is highlighted and labelled "Today".

### P10: Contact form — status: done
- **Depends on:** P9
- **User story:** As a visitor, I want to send a question to the info centre from the website so that I get help before my trip.
- - **Note:** not in the wireframes — built from the form styles in `design/DESIGN.md` (Section 7, 2026-12-06). This is the form required by B1/H4.
- **Acceptance criteria:**
  - **When** the user submits with an empty name, an invalid e-mail, no topic selected, or a message shorter than 20 characters, **then** nothing is sent, an inline error appears at each invalid field (linked with `aria-describedby`, `aria-invalid="true"`), and focus moves to the first invalid field.
  - **When** a valid form is submitted, **then** the button shows "Sending…" and is disabled, the data goes as JSON through `api.post('contact', data)`, and on success a confirmation message is announced and the form is reset.
  - **When** the mock endpoint returns an error (`MOCK_FAIL = true`), **then** an error message is shown and the entered data stays in the form.

### P11: Getting here — status: done
- **Depends on:** P0
- **User story:** As a visitor, I want to know how to get to Karlovy Vary by train, bus or car so that I can plan my journey (flow C, UC-2 steps 1–4).
- **Acceptance criteria:**
  - **When** the user opens "Plan your trip" in the header, **then** `getting-here.html` shows Train, Bus and Car sections with static information.
  - **When** the user selects "Train and bus timetables", **then** IDOS (https://idos.cz) opens in a new tab and the link says it opens an external site.
  - **When** IDOS is unavailable, **then** the static information on the page still covers all three options (UC-2 4a).

### P12: Site search — status: done
- **Depends on:** P2, P5, P7 (cards) · **Reuses:** `sight-card` (P2), `news-card` (P5), `event-item` (P7)
- **User story:** As a visitor, I want to search the whole site so that I find a sight, article or event quickly.
- **Acceptance criteria:**
  - **When** the user submits a term in the header or hero search, **then** `search.html?q=<term>` lists matching sights, news and events in three groups with counts, using the shared cards.
  - **When** the term is shorter than 2 characters, **then** an inline message asks for at least 2 characters and no search runs.
  - **When** nothing matches, **then** "No results for '<term>'" with links to Sights, City map and News is shown.

### P13: Accessibility page, text size and high contrast — status: done
- **Depends on:** P0
- **User story:** As a visitor with low vision, I want to enlarge text and switch to high contrast so that I can read the site comfortably.
- **Acceptance criteria:**
  - **When** the user activates A− / A / A+ in the utility bar, **then** the base font size changes (90 % / 100 % / 125 %) without horizontal scroll or overlapping text, and the choice is kept across pages (`localStorage`).
  - **When** the user toggles "High contrast", **then** the high-contrast token set from `DESIGN.md` is applied, the toggle has `aria-pressed`, and the setting is kept across pages.
  - **When** `accessibility.html` opens, **then** an accessibility statement (WCAG 2.2 AA target, known limitations, contact) is shown.

### P14: Release quality — status: done
- src/dev/ is removed before the ZIP is created
- **Done by:** whole team, split into SEO + performance, validators + browsers, accessibility
- **User story:** As the evaluator, I want proof that every page meets the quality requirements so that I can verify every claim.
- **Acceptance criteria:**
  - **When** Lighthouse (mobile preset, default throttling) is run on each page served from `localhost`, **then** Performance ≥ 90, LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms, and the report is in `evidence/lighthouse/`.
  - **When** all HTML and CSS files are checked in the W3C Nu HTML Checker and W3C CSS Validator, **then** there are 0 errors (screenshots in `evidence/validators/`).
  - **When** each page is tested with axe DevTools, keyboard only, and VoiceOver or NVDA (menu, accordions, filters, map, bottom sheet, form), **then** there are 0 errors and the notes are in `evidence/a11y/`.
  - **When** `sitemap.xml`, `robots.txt` and the JSON-LD (City, TouristAttraction, Event, NewsArticle, TouristInformationCenter) are checked with validator.schema.org, **then** there are no errors.
  - **When** the site is opened in current Chrome, Firefox, Safari and Edge, **then** all pages work (screenshots in `evidence/screenshots/`).

## 7. Decisions and changes
_Append-only. Format: `YYYY-MM-DD — [increment] — decision — reason`._

- 2026-11-18 — [design] — Tourist-oriented site; residents' municipal content dropped — target users from the card sort; hard to obtain real data.
- 2026-12-05 - [decisions] - `https://karlovyvary-guide.example` mock
- 2026-12-05 — [P0] — Temporary greyscale tokens based on the wireframes; token names are fixed, P0-D only changes values — lets page work start before the final design is ready.
- 2026-12-05 — [P0] — API base URL resolved from config.js location (import.meta.url) — data paths work from every page and sub-folder; next semester replaced by the real backend URL.
- 2026-12-05 — [P0] — Developer test page src/dev/api-test.html (noindex) to verify loading, error and empty states before real data exists — removed in P14.
- 2026-12-05 — [P0] — All 11 pages created as stubs from the template (unique title, description, canonical, one h1) — no 404s from the navigation; every increment fills only <main> of its page.
- 2026-12-05 — [P0] — search.html is noindex and will not be listed in sitemap.xml — search result pages should not be indexed.
- 2026-12-05 — [process] — No mandatory pull-request review (DoD A25 removed) — not enough time left in the semester.
- 2026-12-06 — [design] — The 7 pages without wireframes (Sights list, Event calendar, Event detail, Getting here, Article, Search results, Accessibility) are built from the existing wireframed components without new Figma frames.
- 2026-12-06 — [P0-D] — Final palette: mineral-water teal (#0e5a5c) as primary, warm orange (#d9480f) only for focus — calm spa-town tone; all text pairs ≥ 4.5:1, non-text ≥ 3:1.
- 2026-12-06 — [P0-D] — Focus ring always uses outline-offset 2px — the focus colour has low contrast against the primary colour, so the ring must sit on the page background.
- 2026-12-06 — [P0-D] — Final design in Figma created by recolouring the existing wireframes with colour variables (page "Final design") — no time for new visual design; variable names match tokens.css.
- 2026-12-06 — [P0-D] — Figma colour variables have one mode only (plan limit); the high-contrast set is documented in DESIGN.md and tokens.css, not in Figma.
- 2026-12-06 — [P0-D] — Logo emblem is SVG (same file in code and Figma), the name "Karlovy Vary" stays HTML text — accessible and sharp at any size.
- 2026-12-06 — [P0-C] — "image" in JSON is a base path without width/extension (e.g. assets/img/mill-colonnade); components build srcset from -480/-960/-1440.webp — one field, three sizes.
- 2026-12-06 — [P0-C] — One pool of 12 photos reused across sights, news and events — 32 separate photos would take too long to source and license.
- 2026-12-06 — [P0-C] — scripts/check-data.py validates all JSON files against Section 3.4 and the P0-C counts — repeatable proof for EVALUATION and a check for future data changes.
- 2026-12-06 — [P0-C] — All photos center-cropped to 3:2 and exported as WebP 480/960/1440 (quality 75, no metadata) — same aspect ratio everywhere, fixed width/height attributes, no layout shift.
- 2026-12-06 — [P0-C] — Photos from Wikimedia Commons / Unsplash with free licences, authors credited in design/ASSETS.md — no own photos of Karlovy Vary; AI images not used for real places, so that the site does not show places that do not exist.
- 2026-12-07 — [P2] — Added criterion: sights.html?category=<category> preselects the filter — the footer links (P0) point to these URLs.
- 2026-12-07 — [P2] — Shared components created in P2: sight-card (reused by P1, P3, P12) and chips (reused by P5) — one implementation instead of copies.
- 2026-12-07 — [P2] — Category filter uses toggle buttons with aria-pressed (shared chips component) and a live region for the result count — same pattern will be used for news categories (P5).
- 2026-12-07 — [P5] — Added criterion: news.html?category=<category> preselects the filter — the footer links point to these URLs.
- 2026-12-07 — [P5] — Featured article is shown on top only for "All" without a search term; otherwise it is part of the list — a filtered result should not show an unrelated article first.
- 2026-12-07 — [P5] — Pagination (≥ 768 px) and "Load more" (< 768 px) switch with matchMedia; one news-card markup, the compact mobile row is CSS only — follows the wireframes without two components.
- 2026-12-07 — [P7] — Added criterion: events.html?category=<category> preselects the filter — a footer link points to this URL.
- 2026-12-07 — [P7] — Event calendar built from the Home "Events" block and the "Event Row" component (no own Figma frame); events grouped by month with h2 headings — easier to scan a stay of several days.
- 2026-12-07 — [P7] — Date filter uses native <input type="date"> (accessible date picker in every browser) — no custom calendar widget.
- 2026-12-06 — [P11] — Train, Bus and Car information is plain static HTML (no page JS, no JSON) — the page stays complete when IDOS or scripts are unavailable (UC-2 4a).
- 2026-12-06 — [P11] — Travel facts written as a description list (`dl`: where you arrive / from Prague / good to know) inside one card per option — semantic label–value pairs that screen readers announce as a list.
- 2026-12-06 — [P11] — IDOS link styled as the primary button, with visible "(IDOS, external site)" and ↗ plus visually hidden "(opens in a new tab)", `target="_blank" rel="noopener"` — AC2 and DoD A24.
- 2026-12-06 — [P11] — Cards in one column below 1280 px and three columns from 1280 px — three equal options; two columns at 768 px would leave one card alone.
- 2026-12-06 — [P11] — Utility-bar "Getting here" link not given `aria-current="page"` — the header is a shared file owned by P0.
- 2026-12-07 — [P3] — Shared `accordion` component (`js/components/accordion.js` + `css/components/accordion.css`) created in P3 instead of P0 — P0 only built the footer `<details>`, which has no `aria-expanded`; P3 needs the APG accordion (button in a heading, `aria-expanded`, `aria-controls`, labelled region) and P9 reuses it.
- 2026-12-07 — [P3] — Accordion sections open independently and the first one (History) is open on load — visitors see text right away; several sections can be compared at once.
- 2026-12-07 — [P3] — Shared `breadcrumbs` styles (`css/components/breadcrumbs.css`) for the detail pages; markup `<nav aria-label="Breadcrumb"><ol>` with `aria-current="page"` on the last item and the "/" separator in a `<span aria-hidden="true">` — P6 and P8 reuse it; screen readers do not read the separator. Links stay underlined (not in the Figma frame) so they are not told apart from the current page by colour alone.
- 2026-12-07 — [P3] — The h1 and breadcrumbs are static HTML ("Sight detail") and JS replaces the text with the sight name — the page always has exactly one h1, also in the loading and error states.
- 2026-12-07 — [P3] — Unknown or missing `?id=` shows "Sight not found" (h1, title, breadcrumb) and adds `<meta name="robots" content="noindex">` — wrong URLs should not be indexed.
- 2026-12-07 — [P3] — "Show on city map" links to `map.html?place=<sight id>` — in places.json the place of a sight has the same id as the sight (`sightId` = `id`), so no lookup in places.json is needed.
- 2026-12-07 — [P3] — Layout follows the Figma "Sight detail" frames: full-width photo; desktop has About + Nearby sights on the left and key facts, actions and the info centre card on the right; tablet puts facts beside actions and the info card beside nearby sights. The HTML order is the mobile order (facts, actions, About, info centre, nearby), so the keyboard order follows the mobile layout; desktop places the blocks with `grid-template-areas`.
- 2026-12-07 — [P3] — "Nearby sights" (from `nearby` in sights.json) reuses the P2 sight-card: three cards on desktop, compact rows (name + "Learn more") below 1280 px by CSS only — as in the frames, without a second component.
- 2026-12-07 — [P3] — "Nearest tourist info centre" card (in the frames, not in the acceptance criteria): the info point closest to the sight from info-points.json, with "Call" (`tel:`) and "Show on map" (`map.html?place=<id>`); loaded with its own `loadInto()`, so a failure only affects this card.
- 2026-12-07 — [P3] — info-points.json ids renamed to the ids of the same places in places.json (`infocentre-masaryka`, `infocentre-hot-spring`, `infocentre-upper-station`) — one id per real place across files, so `map.html?place=<id>` works for info points too; no other file used the old ids; `scripts/check-data.py` passes (evidence/validators/p3-data-check.txt).
- 2026-12-07 — [P3] — The note "Opens in Google Maps (external site)." is shown under "Get directions" as in the frames and linked to the link with `aria-describedby`; the link also has hidden "(opens in a new tab)" — AC3 and DoD A24.
- 2026-12-07 — [P3] — Accordion panels show the section text as paragraphs, not the bullet points of the wireframe — the data in sights.json is written as paragraphs; splitting sentences automatically would break abbreviations such as "T. G. Masaryk".
- 2026-12-07 — [P3] — Hero image is not lazy-loaded and has `fetchpriority="high"` — it is the LCP element of the page (B1).
- 2026-12-07 — [P9] — Layout follows the Figma "Tourist info centre" frames: one card for the main centre (label, name, address / phone / e-mail, opening hours, Call · Get directions · Send e-mail), with the location map inside the card below 1280 px (mobile: under the contacts; tablet: beside the hours) and beside the card from 1280 px. The map is one DOM node that `matchMedia('(min-width: 1280px)')` moves, so the HTML order stays the mobile order.
- 2026-12-07 — [P9] — The location map is our own schematic SVG (streets not to scale, one pin) with `role="img"` and an `aria-label` that names the centre and its address — the real city map is P4; no map library or third-party tiles (§3.1). "Get directions" and "Show all on map" give the exact location.
- 2026-12-07 — [P9] — "Show all on map" links to `map.html?category=tourist-info` — same `?category=` pattern as sights, news and events; P4 must turn the Tourist information filter on from this parameter (P9-AC3, UC-2 7a).
- 2026-12-07 — [P9] — Opening hours keep one row per day (the frame merges "Saturday – Sunday") — AC1 asks for one row per day and the data differs per day. Today is found with `toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Europe/Prague' })`, because the hours are local time in Karlovy Vary; the row gets a background, a visible "Today" label (not colour alone) and `aria-current="date"`.
- 2026-12-07 — [P9] — Other info points: accordion below 768 px (first item open, as in the mobile frame) and cards from 768 px, switched with `matchMedia` like the P5 pagination; each shows address, phone, today's hours ("Open today: …" / "Closed today", as the frame's "Open:" line) and "Get directions ↗".
- 2026-12-07 — [P9] — Breadcrumbs "Home / Plan your trip / Tourist info centre" as in the frames; "Plan your trip" links to getting-here.html (the header CTA target).
- 2026-12-07 — [P9] — "Send e-mail" stays on mobile as a full-width third button (the mobile frame shows only Call and Get directions) — AC2 requires it. "Get directions" has no visible note under it (as in the frames); the ↗ is visible and the hidden text says "(Google Maps, opens in a new tab)" (DoD A24).
- 2026-12-07 — [P1] — Authors are listed in an "About this project" section above the footer of the home page — required by J2; the wireframe had no place for it.
- 2026-12-07 — [P1] — Key numbers on the home page are static HTML, not JSON — they are fixed facts about the city, not content that changes; source cited in design/ASSETS.md.
- 2026-12-07 — [P1] — Each data section of the home page (sights, news, travel tips, events) loads with its own loadInto() call — if one data file fails, only that section shows an error (P1 criterion 3).
- 2026-12-08 — [P0 fix] — External hand-off URLs (Google Maps directions) moved to config.js (EXTERNAL.directions); P3 and P9 updated, P4 and P8 use it — the URL was repeated in several pages; switching the provider next semester must not require changing the pages (H3).
- 2026-12-09 — [P10] — The form is static HTML in `info-centre.html` below the info points, with its own `js/pages/contact-form.js` and `css/pages/contact-form.css` (linked in the page head) — P9's `info-centre.js` stays unchanged, the form works before `info-points.json` loads, and the page has no layout shift.
- 2026-12-09 — [P10] — No Figma frame: fields and buttons follow DESIGN.md §5 (label above the field, `--color-border` border, `--color-error` border and text below the field) inside a card like the P9 main card; one column on mobile, name and e-mail side by side from 768 px, introduction beside the form from 1280 px.
- 2026-12-09 — [P10] — Validation runs in JS on submit (`novalidate`, `required` kept for screen readers): non-empty name, e-mail shape `x@y.z`, a topic, message ≥ 20 characters after trimming; each error text starts with "Error:" (not colour alone), is added to `aria-describedby` with `aria-invalid="true"`, and after the first attempt a field is re-checked while it is corrected.
- 2026-12-09 — [P10] — Results use two live regions that exist in the HTML from the start (`role="status"` for success, `role="alert"` for failure) so screen readers announce them; after sending, focus goes back to the submit button if the disabled button lost it.
- 2026-12-09 — [P10] — Topics are a fixed list in the HTML (Planning my trip, Accommodation, Events and tickets, Guided tours, Accessibility, Something else); the request sends the option value (e.g. `events`) as `topic` (§3.4).
- 2026-12-09 — [P12] — No Figma frame: the page is built from the News search bar (P5), the Sights and News card grids (P2, P5) and the event rows (P7); own files `js/pages/search.js` and `css/pages/search.css`. Groups in the order of the criterion (Sights, News, Events), each an `h2` with its count, e.g. "Sights (2)", and the shared cards with `h3` titles.
- 2026-12-09 — [P12] — Each group loads with its own `loadInto()` call — if one data file fails, only that group shows the error with "Try again"; the "No results" message appears only when all three groups loaded with 0 matches, so a failed file is never reported as "no results".
- 2026-12-09 — [P12] — Matching: the term is a case-insensitive substring of sight name + short text, news title + excerpt (same fields as the P5 search) and event title + venue + description; diacritics are ignored on both sides (`normalize('NFD')`), so "lazne" finds "Lázně III" — visitors often type Czech names without accents.
- 2026-12-09 — [P12] — Only upcoming events are searched (end not in the past), newest news first and events by date — same rules as the P5 and P7 lists, so search never links to an event the calendar hides.
- 2026-12-09 — [P12] — The page has its own search form (prefilled with the term) for a new search; terms shorter than 2 characters (after trimming) show "Error: Enter at least 2 characters to search." under it with `aria-invalid` and `aria-describedby`, and nothing is searched — also when the header or hero form sent a short term, because those forms are shared P0/P1 markup and stay unchanged.
- 2026-12-09 — [P12] — The term is shown in the `h1` and the tab title ("Results for “spa” — Search — Karlovy Vary") with `textContent` only (no HTML injection); one `role="status"` summary ("13 results for “spa”" / "No results for “zzqx”") is announced once after all groups have loaded.
- 2026-12-09 — [P13] — The A− / A / A+ and High contrast buttons are static HTML in the utility-bar slot that P0 left for them, on all 12 pages, and are shown on every viewport (P0 hid the slot below 768 px; one rule changed in `header.css`) — low-vision visitors on phones need them most; static markup causes no layout shift.
- 2026-12-09 — [P13] — Own files `js/components/display-settings.js` and `css/components/display-settings.css`, linked in the head of every page; `main.js`, `tokens.css` and `base.css` stay unchanged — the high-contrast colours were already in `tokens.css` (P0-D).
- 2026-12-09 — [P13] — `display-settings.js` is a small classic script in `<head>`, not an ES module — modules run only after the page is parsed, so a saved high-contrast or A+ choice would first flash in the default look on every page; this script sets `data-text-size` and `data-contrast` on `<html>` before the first paint. One click listener on the document serves every button set, and the `storage` event keeps other open tabs in step.
- 2026-12-09 — [P13] — Text size changes the root `font-size` (90 % / 100 % / 125 %); every size in the CSS is in rem, so all text, spacing and the 44 px buttons scale with it. Saved in `localStorage` (`kv-text-size`, `kv-contrast`); if storage is blocked the choice still applies to the current page (listed as a known limitation).
- 2026-12-09 — [P13] — Text size uses three toggle buttons with `aria-pressed` in a `role="group"` labelled "Text size", and High contrast one toggle button with `aria-pressed` — the same chip pattern as the filters (P2); the visible "A−", "A", "A+" are part of the accessible name ("A− smaller text") so speech-input users can say what they see (WCAG 2.5.3).
- 2026-12-09 — [P13] — High contrast also sets `color-scheme: dark`, so native controls (date pickers, select, scrollbars) are drawn light on black and stay visible.
- 2026-12-09 — [P13] — No Figma frame: the Accessibility page is built from the Getting here text blocks and its tinted call-out box (P11). It repeats the display-settings buttons with visible percentages ("A− 90 %"), then the statement: target WCAG 2.2 AA (partly compliant), what we have done, known limitations, how we tested, contact (e-mail, phone, contact form with the topic "Accessibility") and the review date.
- 2026-12-09 — [P13] — Opening hours on the info centre page (P9) may now wrap — at 320 px with A+ the `nowrap` hours column made the page scroll sideways; found by checking all 12 pages at 320 / 390 / 768 / 1024 / 1280 / 1440 px with A+ and high contrast.
- 2026-12-09 — [P13] — In the utility bar the buttons follow the Figma "Final design" header (desktop frame): plain muted text "A− A A+" and "◐ High contrast" (decorative SVG icon, `aria-hidden`); the chosen option is bold, underlined and darker, not shown by colour alone; each button stays 44 px high. The frame shows only desktop, so mobile and tablet use the same style. On the Accessibility page the buttons keep the chip style of the filters.
- 2026-12-08 — [P4] — Base map of the city centre exported from OpenStreetMap (static image, "© OpenStreetMap contributors", ODbL, credited on the map and in design/ASSETS.md); pins, filters, list and place card are interactive on top of it — a real map API (tiles, free zoom) is third-party integration planned for the next semester.
- 2026-12-09 — [P4] — Zoom "+ / −" enlarges the static base map inside a scrollable frame (levels 1×, 1.5×, 2×); pins are positioned in % so they stay in place — no tiles or free zoom without a map API.
- 2026-12-09 — [P4] — Map settings (image, geographic bounds, attribution, city-centre point for distances) live in config.js (MAP) — next semester a map provider replaces them in one place (H3).
- 2026-12-09 — [P4] — Desktop layout follows the Figma design: sidebar + map filling the rest of the window; the base map covers the area via a scrollable inner box (pins and place card positioned in the same box, so they stay exact); place card is an overlay next to the selected pin.
- 2026-12-10 — [P14] — Head tags of the detail pages, "noindex" and JSON-LD moved to shared components (`page-meta.js`, `json-ld.js`), the production domain to `SITE` in config.js — Sight and Article had their own copies and Event detail had none (DoD A17, A23).
- 2026-12-10 — [P14] — JSON-LD: City is static HTML on the home page; TouristAttraction, Event, NewsArticle and TouristInformationCenter are built from the same JSON data as the page — one source, so the structured data cannot differ from the visible text.
- 2026-12-10 — [P14] — `sitemap.xml` lists 40 URLs: 8 static pages and every sight, event and article with its `?id=`, written by `scripts/make-sitemap.py`. search.html is left out (noindex, decision of 2026-12-05) and so are the detail templates without `?id=`, because they show "not found". Run the script again after a change of the data files.
- 2026-12-10 — [P14] — search.html is not blocked in robots.txt — a crawler must be able to read the page to see its "noindex". For this reason Lighthouse gives search.html a lower SEO score ("Page is blocked from indexing"); this is intended.
- 2026-12-10 — [P14] — Layout shift: a page section is at least as high as the window and the info centre keeps its space while data loads, and the three search groups appear together when all have loaded — before, the footer and the contact form jumped when the data arrived (CLS up to 0.75, limit 0.1).
- 2026-12-10 — [P14] — LCP: page data is preloaded and imported modules use `modulepreload`, the first card image is not lazy-loaded, and photos also exist in 240 and 720 px (PRD §3.4 and scripts/make-images.py updated). The new sizes were made with the WebP encoder of Microsoft Edge from the originals with the same 3:2 crop and quality 75, because Pillow was not installed.
- 2026-12-10 — [P14] — The `<link rel="preload">` of a data file repeats a URL from config.js in the HTML. It only speeds up loading: the request is still made by api.js. With a real backend these lines are removed (README, "Switching to a real backend").
- 2026-12-10 — [P14] — Home: the sections below the hero load their styles after the hero and their data after the window load event — the hero image is the LCP element and must not wait for them.
- 2026-12-10 — [P14] — Event detail rebuilt in functions of at most 40 lines: shared breadcrumbs, head tags, photo with srcset, "Add event to my calendar" with an error message (P8-AC3), start and end day for events over several days, "opens in a new tab" text (DoD A24). The .ics file is in `components/calendar-file.js`; the UID is now the same on every download, so a second import does not create a duplicate, and long lines are folded (RFC 5545, 3.1).
- 2026-12-10 — [P14] — Styles of the map component moved from map.css to `css/components/city-map.css` — Event detail uses the map component but did not load its styles, so the pin was drawn in the top-left corner instead of at the venue.
- 2026-12-10 — [P14] — Open Graph image is the Mill Colonnade photo — `og-home.webp`, used by all pages, never existed.
- 2026-12-10 — [P14] — Pins of near places overlap on small screens (Lighthouse "target size" on map.html) — the pins stay at their real position; the list of places and the zoom give the same function (WCAG 2.5.8, exception "Equivalent"). Added to the known limitations in the accessibility statement.
- 2026-12-10 — [P14] — src/dev/ removed (P0 test page); the states it tested are used on all data pages.
- 2026-12-10 — [P14] — News and Search load the CSS of the footer (Search also of the cards and states) in the body, directly before the first element that uses it — fewer files block the first paint on a slow connection (LCP of Search is close to the limit).
- 2026-12-10 — [P14] — Sights: on the first load the other cards are added after the first photo has loaded (`components/after-image.js`) — the first photo is the LCP element and does not share the connection with the other photos.
- 2026-12-10 — [P14] — On mobile the last breadcrumb stays on one line and is shortened with "…", and the article title keeps the height of two lines while it loads — the content below moved when the real title arrived; the full title is the h1 directly below.
- 2026-12-10 — [P14] — The location map of the Tourist info centre is now the saved city map of P4 with one pin, not the schematic drawing (replaces the P9 decision of 2026-12-07) — P4 did not exist when P9 was built; the real map shows where the centre is. Still no API: the image is in src/assets/map/. Event detail and Tourist info centre share `components/location-map.js`; the pin is not a button there, because it has no action, and the map keeps the pin in view when the window changes its size. The map image makes the LCP of the info centre 2.46 s (1.70 s before), still within the limit. The map is zoomed in 1.6 times, so the streets around the centre can be read; a bigger zoom would be blurred (the image is 1600 px wide) and it only scrolls sideways, so the mouse wheel still scrolls the page.
- 2026-12-10 — [submission] — Two ZIP files, as the assignment asks: the website (src/, scripts/, all documents, design/, evidence/) and the documentation (DOCUMENTATION.md, AI-LOG.md, design/) — AI-LOG.md and design/ are in both, so each ZIP can be read alone.
- 2026-12-10 — [submission] — The accessibility statement describes the current state: location maps are images with one pin (not drawings since P14), and it says where VoiceOver was used.
