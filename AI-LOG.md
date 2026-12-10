# AI-LOG

How AI was used in this project (requirement A5): the tools used and the key prompts for each increment.
Only key prompts are logged (the one that generated the main code, prompts that changed the approach, and bug-fix prompts), not every small follow-up.

## Tools used in the project
- Claude (claude.ai / Claude Code), GitHub Copilot, Gemini

---

## Template (copy for every increment)

### P0: Foundation
**Tools:**
1. Claude, Gemini

**Key prompts**
1. prompt - "Read the attached PRD.md. For every increment in Section 6 (P0, P0-D, P0-C, P1 … P14)
write a GitHub issue in Markdown with:
- Title: "<ID>: <increment name>"
- Body: the user story; the acceptance criteria as a task list ("- [ ] When …, then …");
  a "Depends on" line; a "Definition of Done" line: "All items of DoD.md Part A are Yes,
  checked in the pull request".
- Labels: increment (+ docs for P0-D and P0-C).
Copy the acceptance criteria word for word, do not invent new ones.
Output each issue as a separate block so I can paste it into GitHub."

output - created set of issues
---

2. Context: PRD.md (Section 3 — stack, folder structure, ownership) and DoD.md are attached,
plus the Home wireframes (desktop 1440 px, mobile 390 px).
Task: increment P0 (Foundation), step "base CSS". Create three files in src/css/:

a. tokens.css — CSS custom properties on :root only. These names are a contract for the
   whole team; the final design (increment P0-D) will only change the values later:
   --color-bg, --color-surface, --color-surface-alt, --color-text, --color-text-muted,
   --color-border, --color-primary, --color-on-primary, --color-footer-bg,
   --color-footer-text, --color-focus, --color-error, --color-success;
   --font-body (system font stack, no web fonts), --font-heading;
   type scale --fs-xs … --fs-3xl in rem (use clamp() for headings);
   spacing --space-1 … --space-8 in rem; --radius-sm, --radius-md;
   --container-max: 1200px; --focus-ring.
   Values for now: greyscale like the wireframes (black primary button, light grey
   sections, near-black footer). Every text/background pair must have contrast ≥ 4.5:1 —
   list the pairs and their ratios in a comment at the top of the file.
   Also add an empty block [data-contrast="high"] { } with a comment "filled in P13".

b. base.css — modern minimal reset; body uses tokens; headings h1–h4; links;
   :focus-visible with a clearly visible ring (--focus-ring); .skip-link (hidden until
   focused, then visible top-left); .visually-hidden; images max-width: 100%;
   @media (prefers-reduced-motion: reduce) that disables animations and transitions.

c. layout.css — mobile-first: .container (max-width var(--container-max), side padding),
   .grid with auto-fit columns, .stack and .cluster helpers using gap; breakpoints only
   @media (min-width: 768px) and @media (min-width: 1280px). Flexbox and Grid only,
   no floats.

Rules: plain CSS3, no frameworks, no @import of remote files; colours ONLY via var(--…)
outside tokens.css; all sizes in rem (the base font size will be changed by the A−/A/A+
control later, so nothing may break when html font-size is 125 %); no horizontal scroll
at 320 px. Add short comments explaining each section. After the code, explain in
5–8 bullet points what each file does, so I can explain it at the project defence.

output - 3 css files

3. Context: PRD.md, DoD.md, src/css/tokens.css, base.css, layout.css and screenshots of the
Home header and footer (desktop 1440, tablet 768, mobile 390) are attached.
Task: increment P0, step "page template". Use only the existing tokens (var(--…)),
mobile-first, plain HTML5/CSS3/vanilla JS (ES modules), no libraries. (shortened)

4. Context: PRD.md (Sections 3.1, 3.4, increments P0 and P10), DoD.md and src/js/main.js
are attached. Task: increment P0, step "data layer". Plain ES modules, no libraries,
every function ≤ 40 lines with a short comment.

5. Context: src/index.html (the page template) and PRD.md Section 5 are attached.
Task: increment P0, step "page stubs". Create 11 pages in src/ by copying index.html
exactly — same <head> structure, skip link, utility bar, header, footer and scripts.
Change ONLY the following per page:
- <title> and <meta name="description"> (unique, from the table below)
- <link rel="canonical"> and og:url → https://karlovyvary-guide.example/<file>
- og:title and og:description (same as title and description)
- aria-current="page" on the matching main-nav link (Sights, City map, Events, News);
  remove it from Home; for pages not in the main nav, no aria-current
- <main id="main"> contains only <h1> and the comment <!-- content in Pxx -->

output - 11 htmls

**Changed or rejected by hand:**
- <what was changed and why> / "Output accepted after review, no manual changes."
---

## P0-D: Visual design & tokens
**Tools:**
1. Claude, Gemini

**Key prompts**
1. Context: src/css/tokens.css, src/css/base.css and design/DESIGN.md are attached.
Task: increment P0-D, step "final tokens". Change ONLY the values in tokens.css,
never the token names (they are a contract used by all pages).

New colour values:
--color-bg #ffffff; --color-surface #f4f7f6; --color-surface-alt #e3ebe9;
--color-text #1b2a2f; --color-text-muted #4f5f63; --color-border #6b7b7e;
--color-primary #0e5a5c; --color-on-primary #ffffff; --color-footer-bg #12302f;
--color-footer-text #eef4f3; --color-focus #d9480f; --color-error #b42318;
--color-success #146c43.

2. Task: increment P0-D, step "logo". Create two SVG files:
   a. src/assets/logo.svg — a simple round emblem (fits a 40×40 circle like the
      wireframe): a stylised spring / water drop with three wavy lines, flat, two
      colours #0e5a5c and #ffffff, no text, no gradients, no external fonts,
      viewBox="0 0 40 40", with <title>Karlovy Vary</title>.
   b. src/assets/icons/favicon.svg — the same emblem simplified for 16×16 / 32×32.
   Optimise the SVG (no editor metadata, minimal paths).

3. Context: the draft design/DESIGN.md and the final src/css/tokens.css are attached.
   Task: increment P0-D, step "DESIGN.md". Update the draft:
   - remove the "temporary" status note; status: final (P0-D);
   - sections 2–4: new colour values and recalculated contrast ratios (WCAG formula);
   every text pair ≥ 4.5:1, every non-text pair ≥ 3:1; list which pairs are not allowed;
   - add section "High-contrast mode" with the [data-contrast="high"] values and ratios;
   - section 5: add the rule "focus ring always uses outline-offset ≥ 2px so it sits on
   the page background, not on the button";
   - section 6 visual tone: calm spa-town feeling — mineral-water teal as the main
   colour, warm orange only for focus, lots of white space, photos carry the atmosphere.
   Keep the token contract section unchanged.

4. Recolour the wireframes in Figma with colour variables matching tokens.css, add the logo and a components sheet

**Changed or rejected by hand:**
- <what was changed and why> / "Output accepted after review, no manual changes."
Logo in Figma replaced with our own logo.svg from the repository; the separate inverse emblem was removed — the white ring keeps the logo visible on the footer(for step 4)
---

## P0-C: Mock data & images
**Tools:**
1. Claude, Gemini

**Key prompts**
1. Context: PRD.md (Section 3.4 data contracts, Section 5, increments P0-C and P2–P9) and
src/js/config.js are attached. Task: increment P0-C — mock data for the whole site.
Create in src/data/ five files, each an object { "items": [ ... ] }, matching Section
3.4 EXACTLY (same field names and types), with the amounts from the P0-C criteria:

- sights.json — 8 real sights of Karlovy Vary: at least 3 colonnades-springs
  (e.g. Mill, Market, Hot Spring and Park Colonnade), 2 museums (e.g. Jan Becher
  Museum, Moser Glass Museum), 2 viewpoints (e.g. Diana Lookout Tower, Deer Jump);
  all "sections" fields filled with 2–4 sentences; "nearby" = 2–3 ids of other sights.
Images — use ONLY these 12 base names and reuse them across files
(news and events pick the photo that fits best):
assets/img/mill-colonnade, assets/img/market-colonnade, assets/img/hot-spring,
assets/img/park-colonnade, assets/img/diana-lookout, assets/img/deer-jump,
assets/img/becher-museum, assets/img/moser-glass, assets/img/old-town,
assets/img/concert-hall, assets/img/spa-hotel, assets/img/forest-trail.
"image" is the base path WITHOUT width and extension; "imageAlt" describes what
the photo shows (no "image of …").

2. Write scripts/check-data.py (Python 3, standard library only) that checks every file
in src/data/ against PRD.md Section 3.4 and the P0-C criteria:
- valid JSON with a top-level "items" list;
- every item has exactly the required fields with the right types (str, number,
  bool, list, object), ids unique per file, lat/lng inside Karlovy Vary
  (lat 50.18–50.26, lng 12.80–12.95), dates valid ISO;
- minimum counts: 8 sights, 20 places with ≥ 3 per category, 14 news with ≥ 2 per
  category and exactly 1 featured, 10 events in ≥ 3 different months and all in the
  future, info points: exactly 1 isMain + ≥ 2 others;
- every "image" is one of the 12 allowed base names; every "sightId" / "nearby" id
  exists in sights.json.
Print one line per check ("OK …" / "FAIL …") and a final summary; exit code 1 on any
FAIL. Every function ≤ 40 lines.

3. Write scripts/make-images.py (Python 3 + Pillow). For every image in
design/source/photos/ (jpg, jpeg, png):
- center-crop to aspect ratio 3:2;
- create three WebP files in src/assets/img/: <name>-480.webp (480×320),
  <name>-960.webp (960×640), <name>-1440.webp (1440×960), never upscale — if the
  source is smaller than 1440 px wide, print a warning;
- quality 75, method 6, strip all metadata (EXIF/GPS);
- <name> = source file name without extension.
Print one line per output file with its size in KB and a final summary (number of
files, total KB). Exit with code 1 if a source is smaller than 1440 px.
Every function ≤ 40 lines. Add a comment at the top: development tool, not part of
the website; requires Pillow (pip install Pillow).

**Changed or rejected by hand:**
- <what was changed and why> / "Output accepted after review, no manual changes."
---

## P2: Sights list
**Tools:**
1. Claude, Gemini

**Key prompts**
1. Task: increment P2 "Sights list" from PRD.md §6 (all 4 acceptance criteria).
Build it from the "Top sights" grid of the Home design (screenshots attached) — this
page has no own Figma frame. ...


**Changed or rejected by hand:**
- <what was changed and why> / "Output accepted after review, no manual changes."
---

## P5: News list
**Tools:**
1. Claude, Gemini

**Key prompts**
1. Task: increment P5 "News list" from PRD.md §6 (all acceptance criteria).
Follow the attached Figma screens "2 News" (desktop, tablet, mobile).
Reuse the existing chips component (src/js/components/chips.js) for the categories
and follow the same structure as src/js/pages/sights.js. ...


**Changed or rejected by hand:**
- <what was changed and why> / "Output accepted after review, no manual changes."
---

## P7: Event calendar
**Tools:**
1. Claude, Gemini

**Key prompts**
1. Task: increment P7 "Event calendar" from PRD.md §6 (all acceptance criteria).
This page has no own Figma frame: build it from the "Events" block of the Home
design and the "Event Row" component (screenshots attached). Reuse chips.js for
categories and follow the structure of src/js/pages/news.js.


**Changed or rejected by hand:**
- <what was changed and why> / "Output accepted after review, no manual changes."
---

## P11: Getting here
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Task: increment P11 from PRD.md Section 6. Implement exactly its acceptance
criteria, nothing more.
- Write only inside <main> of src/getting-here.html and in the new file
  src/css/pages/getting-here.css (link it in the page). No page JS is needed.
- Use only tokens from src/css/tokens.css; mobile-first; breakpoints
  min-width 768px and 1280px; Flexbox/Grid; no horizontal scroll at 320 px.
- Semantic HTML first; ARIA only where native HTML is not enough.
- The IDOS link opens in a new tab with rel="noopener" and visually hidden
  "(opens in a new tab)" text (DoD A24).
- Write the Train, Bus and Car texts in your own words and cite the sources in
  design/ASSETS.md.
- Must pass the W3C HTML and CSS validators with 0 errors.
Layout reference: components of the wireframed pages (headings, text blocks and
buttons like Sight detail), PRD Section 7, 2026-12-06.
After the code, list each acceptance criterion and explain how the code meets it.

output - page content in <main>, getting-here.css, PRD §6/§7, EVALUATION rows, ASSETS sources

**Changed or rejected by hand:**
- Output accepted after review, no manual changes.
---

## P3: Sight detail
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Task: increment P3 "Sight detail" from PRD.md Section 6 (GitHub issue #6). Implement exactly
its acceptance criteria.
- Write only inside <main> of src/sight.html and in the files P3 owns: src/js/pages/sight.js,
  src/css/pages/sight.css. Reuse the P2 sight-card component; there is no reusable accordion
  yet, so create one (ARIA APG accordion: button in a heading, aria-expanded, aria-controls)
  as a shared component that P9 can reuse.
- Load data only with loadInto() from ui-states.js; read ?id= and set a unique
  document.title, meta description, canonical and og tags (DoD A23).
- "Get directions" → https://www.google.com/maps/dir/?api=1&destination=<lat>,<lng> in a new
  tab with rel="noopener", visible "external site" text and hidden "(opens in a new tab)".
- "Show on city map" → map.html?place=<id>; unknown id → "Sight not found" + link to Sights.
- Tokens only, mobile-first (768 / 1280 px), Flexbox/Grid, functions ≤ 40 lines,
  0 errors in the W3C validators.
After the code, update PRD §6/§7, EVALUATION and AI-LOG and list how each acceptance
criterion is met.

output - sight.html <main>, js/pages/sight.js, js/components/accordion.js,
css/pages/sight.css, css/components/accordion.css, css/components/breadcrumbs.css,
PRD §3.3/§6/§7, EVALUATION rows, manual-check list in evidence/a11y/p3-manual.md


2. Follow-up (layout): the Figma "Sight detail" frames (desktop 1440, tablet 768, mobile 390)
were attached as screenshots. "Restyle the page to match the frames: full-width photo, key
facts as label/value rows, Get directions with the note 'Opens in Google Maps', About this
place accordion, nearest tourist info centre card, nearby sights (cards on desktop, rows on
smaller screens). Keep the HTML in mobile order so keyboard order stays logical."

output - new grid layout in sight.css, info centre card in sight.js, breadcrumb separators,
lighter accordion style; info-points.json ids aligned with places.json

**Changed or rejected by hand:**
- Output accepted after review, no manual changes.
---

## P9: Tourist info centre
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Task: increment P9 "Tourist info centre" from PRD.md Section 6 (GitHub issue #12). Implement exactly
its acceptance criteria.
- Write only inside <main> of src/info-centre.html and in the files P9 owns: src/js/pages/info-centre.js,
  src/css/pages/info-centre.css. Reuse the shared accordion and breadcrumbs from P3.
- Load info-points.json only with loadInto() from ui-states.js; main centre (isMain) with address, phone,
  e-mail, opening-hours table (one row per day, "Closed", today's row labelled "Today"), location map,
  other info points as an accordion on mobile.
- "Call" → tel:, "Send e-mail" → mailto:, "Get directions" → Google Maps in a new tab with rel="noopener"
  and hidden "(opens in a new tab)"; "Show all on map" → map.html with the Tourist information filter.
- Tokens only, mobile-first (768 / 1280 px), Flexbox/Grid, functions ≤ 40 lines,
  0 errors in the W3C validators.
After the code, update PRD §6/§7, EVALUATION and AI-LOG and list how each acceptance criterion is met.

output - info-centre.html <main>, js/pages/info-centre.js, css/pages/info-centre.css, PRD §6/§7,
EVALUATION rows, manual-check list in evidence/a11y/p9-manual.md

2. Follow-up (layout): the Figma "Tourist info centre" frames (desktop 1440, tablet 768, mobile 390) were
attached as screenshots. "Restyle the page to match the frames: one card for the main centre with the
map inside it on mobile and tablet and beside it on desktop, Call / Get directions / Send e-mail buttons,
breadcrumbs Home / Plan your trip / Tourist info centre, other info points as cards with 'Show all on map'."

output - schematic SVG location map, card layout in info-centre.css, other info points as cards / accordion

**Changed or rejected by hand:**
- Output accepted after review, no manual changes.

## P1: Home
**Tools:**
1. Gemini (Gemini, working in the local repository), Claude

**Key prompts**
1. Task: increment P1 "Home" from PRD.md §6 (all acceptance criteria).
Follow the attached Figma screens "1 Home" (desktop, tablet, mobile) section by
section. Reuse the existing components — do NOT write new card markup:
renderSightCard (headingLevel 3), renderNewsCard (headingLevel 3),
renderEventItem (headingLevel 3).

- output: home page

**Changed or rejected by hand:**
- Output accepted after review, no manual changes.

## P10: Contact form
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Task: increment P10 "Contact form" from PRD.md Section 6 (GitHub issue #13). Implement exactly
its acceptance criteria.
- The form goes inside <main> of src/info-centre.html (below the P9 content), with its own files
  src/js/pages/contact-form.js and src/css/pages/contact-form.css. No Figma frame: use the form-field,
  error and button rules from design/DESIGN.md §5.
- Fields name, e-mail, topic, message; on submit check empty name, invalid e-mail, no topic and a message
  shorter than 20 characters; inline error at each invalid field with aria-describedby and
  aria-invalid="true"; focus the first invalid field; send nothing while invalid.
- Valid form: button "Sending…" and disabled, data as JSON through api.post('contact', data), success
  announced and form reset; with MOCK_FAIL = true an error message and the data stays in the form.
- Tokens only, mobile-first (768 / 1280 px), Flexbox/Grid, functions ≤ 40 lines,
  0 errors in the W3C validators.
After the code, update PRD §6/§7, EVALUATION and AI-LOG and list how each acceptance criterion is met.

output - contact form markup in info-centre.html, js/pages/contact-form.js, css/pages/contact-form.css,
PRD §6/§7, EVALUATION rows, manual-check list in evidence/a11y/p10-manual.md

**Changed or rejected by hand:**
- Output accepted after review, no manual changes.

## P12: Site search
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Task: increment P12 "Site search + results page" from PRD.md Section 6 (GitHub issue #15). Implement
exactly its acceptance criteria.
- Write only inside <main> of src/search.html and in the new files src/js/pages/search.js and
  src/css/pages/search.css. No Figma frame: build it from the components of the wireframed pages
  (PRD Section 7, 2026-12-06).
- search.html?q=<term> (from the header and hero search) lists matching sights, news and events in three
  groups with counts; reuse renderSightCard (P2), renderNewsCard (P5) and renderEventItem (P7), no copies.
- Term shorter than 2 characters: inline message, no search. Nothing found: "No results for '<term>'"
  with links to Sights, City map and News.
- Data only through loadInto() from ui-states.js; tokens only, mobile-first (768 / 1280 px),
  Flexbox/Grid, functions ≤ 40 lines, 0 errors in the W3C validators.
After the code, update PRD §6/§7, EVALUATION and AI-LOG and list how each acceptance criterion is met.

output - search.html <main>, js/pages/search.js, css/pages/search.css, PRD §6/§7, EVALUATION rows,
manual-check list in evidence/a11y/p12-manual.md

**Changed or rejected by hand:**
- Testing in the browser showed that the results and "No results" blocks stayed visible with the
  `hidden` attribute, because their `display: flex` overrides it; fixed with a `[hidden] { display: none; }`
  rule in search.css.

## P13: Accessibility page, text size and high contrast
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Task: increment P13 "Accessibility page, text size, high contrast" from PRD.md Section 6 (GitHub issue #16).
Implement exactly its acceptance criteria.
- A− / A / A+ in the utility bar change the base font size to 90 / 100 / 125 % without horizontal scroll or
  overlapping text; "High contrast" applies the high-contrast token set from DESIGN.md (already in tokens.css)
  and has aria-pressed; both choices are kept across pages in localStorage.
- Use the empty utility-bar slot P0 left for the controls on all 12 pages; own files for the component and the
  page (no changes to tokens.css, base.css or main.js). No Figma frame for the Accessibility page: build it from
  the components of the existing pages (PRD Section 7, 2026-12-06).
- accessibility.html shows an accessibility statement: WCAG 2.2 AA target, known limitations, contact.
- Tokens only, mobile-first (768 / 1280 px), Flexbox/Grid, functions ≤ 40 lines,
  0 errors in the W3C validators.
After the code, update PRD §6/§7, EVALUATION and AI-LOG and list how each acceptance criterion is met.

output - display-settings.js and display-settings.css, controls in the utility bar of all 12 pages,
accessibility.html <main>, css/pages/accessibility.css, PRD §6/§7, EVALUATION rows,
manual-check list in evidence/a11y/p13-manual.md

**Changed or rejected by hand:**
- Checking all 12 pages with A+ at 320 px showed that the info centre opening hours scrolled sideways
  (`white-space: nowrap` in info-centre.css); the rule was removed and DoD item A27 added.
- The first idea, an ES module started from main.js, was rejected: the saved high contrast would flash in the
  default colours on every page load, so the settings script runs as a classic script in <head>.


  ## ## P4: City map
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Task: increment P4 "City map" from PRD.md §6. We build it in 4 parts; this is
part A of 4 — base map and pins only. Follow the attached "5 City Map" designs.
Write only inside <main> of src/map.html plus src/js/pages/map.js,
src/css/pages/map.css and a reusable src/js/components/city-map.js (comment at the
top: what it does + usage example; it may later be reused for small location maps).
Link the new CSS in <head> and load map.js the same way as other pages do.

2. Part B of 4 — filters, search and results list. Follow the "5 City Map" designs.
Add to map.html / map.js (and map.css):
a. Category filters: <fieldset> with <legend>Show on map</legend> and one labelled
   checkbox per category — Colonnades & springs, Parking, Viewpoints, Tourist
   information, Museums — with the number of places next to each label. All checked
   by default.
b. A labelled search input "Search places" (filters by name, case- and
   diacritics-insensitive: normalize("NFD") and remove combining marks).
c. A results list (<ul>): name, category label and distance ("350 m", "1.2 km"),
   haversine distance from MAP.centre in config.js, sorted by distance; each item is a
   <button type="button"> that calls the same onSelect as the pin (selection only for
   now — the place card comes in part C).
d. Pins and list always show exactly the same filtered set (re-render the pins with
   renderCityMap when filters change).
e. Result count in a live region (aria-live="polite"), e.g. "Showing 12 of 20 places".
f. Nothing matches → "No places found" with a "Reset filters" button that checks all
   categories, clears the search and moves focus to the search input (UC-1 4a).
g. On load read ?category=<category> (one value; used by the Tourist info centre page:
   map.html?category=tourist-info) → only that checkbox checked. Keep the current
   filters in the URL with history.replaceState (no reload).
Rules as in part A; every function ≤ 40 lines.

Part C of 4 — place card. Follow the "5 City Map" designs.
Selecting a pin or a list item opens the place card for that place:
- content: category label, name (heading), shortText, opening hours,
  "Get directions" — a link built with EXTERNAL.directions(lat, lng) from config.js,
  target="_blank", rel="noopener", visually hidden "(opens in a new tab)" —
  and "Details" → sight.html?id=<sightId>, shown only when sightId is not null;
- desktop (≥ 768 px): a side panel next to the map; below 768 px: a bottom sheet over
  the map;
- a Close button (aria-label "Close place details"); Esc also closes it; after closing,
  focus returns to the pin or list item that opened it; when it opens, focus moves to
  the card heading (tabindex="-1");
- the selected pin keeps aria-pressed="true"; closing the card clears the selection.
URL: the selected place is kept as ?place=<id> (history.replaceState, together with
the filters). On load, ?place=<id> is matched first against place.id, then against
place.sightId (links from Sight detail use the sight id); the matching place is
selected, its category checkbox checked if it was off, and the card opened.
Unknown id → a polite message "This place is not on the map" and the normal map.
Rules as before; respect prefers-reduced-motion for the bottom-sheet animation.

Part D of 4 — location, map/list toggle and zoom. Follow the "5 City Map" designs.
1. "Use my location" button: navigator.geolocation.getCurrentPosition.
   - Success and the position is inside MAP.bounds → distances in the list are
     recalculated from the user's position, the list is re-sorted, and a small
     "You are here" marker is shown on the map (not focusable, aria-hidden).
   - Permission denied, error, timeout, or position outside MAP.bounds → a polite
     message in a live region ("Your location is not available — distances are measured
     from the city centre" / "You are outside the map area — …"), distances stay from
     MAP.centre (UC-1 2a).
   - While waiting, the button shows "Locating…" and is disabled.
2. Below 768 px: a toggle with two buttons "Map" and "List" (aria-pressed) that shows
   one view at a time; default "Map". From 768 px both views are visible and the toggle
   is hidden.
3. Zoom: buttons "+" and "−" (aria-label "Zoom in" / "Zoom out") with levels 1×, 1.5×,
   2×, implemented by changing the width of the map image inside a scrollable frame
   (overflow: auto; the frame is focusable with tabindex="0", role="region" and
   aria-label "City map, scrollable" so it can be scrolled with the keyboard).
   Pins keep their % position. "−" is disabled at 1×, "+" at 2×. When zooming, keep the
   selected place (or the centre) in view.
4. Respect prefers-reduced-motion for any transitions.
After all four parts: list every P4 acceptance criterion from PRD.md and how the code
meets it, and list the new functions in map.js and city-map.js with one sentence each.


Part E — fix the layout to match the attached "5 City Map" designs exactly.
Keep all behaviour from parts A–D; change only layout, placement and markup order.

Desktop (≥ 1280 px) and tablet (follow the tablet design):
- The map page content is NOT inside the normal page container: full width under the
  header. Left: a sidebar (about 420 px) with <h1>City map</h1>, the search field,
  the category filters, the result count and the results list; the list scrolls
  inside the sidebar (overflow: auto). Right: the map fills ALL remaining width and
  the full height of the window below the header (height: calc(100dvh - <header
  height>), use a CSS custom property for the header height, min-height 480px).
- Remove the intro paragraph.
- The map must COVER its area without distorting the pins: put the base image and the
  pins in one inner box; size that box so it covers the map area (box width =
  max(area width, area height × MAP.width / MAP.height)); the outer frame scrolls
  (overflow: auto) so the user can pan; on load scroll so MAP.centre is in the middle.
  Zoom 1× / 1.5× / 2× multiplies this cover size. Recalculate on resize.
- Map controls ON the map, bottom-right, stacked like the design: "+" and "−" (icon
  buttons with aria-label "Zoom in" / "Zoom out") and below them a locate button
  (icon, aria-label "Use my location"). Remove the big "Use my location" button and
  the "1×" label (announce the zoom level in the existing live region instead).
  The location message stays in the live region in the sidebar.
- Place card: an overlay ON the map next to the selected pin, inside the same inner
  box as the pins (so it moves with zoom and scroll): by default to the right of the
  pin and vertically centred on it; if it would overflow the right edge of the visible
  area, show it on the left of the pin; clamp it inside the visible map area. It must
  not change the map size. Keep focus handling, Close and Esc from part C.
Mobile (< 768 px): keep the current behaviour (Map / List toggle, bottom sheet), the
map area is full width and about 70vh high, controls on the map as on desktop.
Rules as before; every function ≤ 40 lines.

**Changed or rejected by hand:**
- Output accepted after review, no manual changes.

### P6: Article detail
**Tools:**
1. ChatGPT

**Key prompts**
1. Implement and review the article detail page, including article content, related articles, not-found state and accessibility.

---

### P8: Event detail + .ics
**Tools:**
1. ChatGPT

**Key prompts**
1. Implement and review the event detail page, including event information, location map, Google Maps directions and ICS calendar download.
2. Review accessibility, responsive behaviour and validation evidence.

---

## P14: Release quality
**Tools:**
1. Claude (Claude Code, working in the local repository)

**Key prompts**
1. Pull the repository so that everything is up to date, then start increment P14 "Release quality" from PRD.md
Section 6 (GitHub issue #17): Lighthouse on every page, W3C validators, sitemap.xml, robots.txt, JSON-LD,
removal of src/dev/, and a list of the checks to do by hand (axe, keyboard, NVDA, browsers).

output - page-meta.js, json-ld.js, calendar-file.js, after-image.js, city-map.css, sitemap.xml, robots.txt, make-sitemap.py,
rebuilt event-detail.js, fixes of layout shift and image loading on all pages, Lighthouse reports and
validator results in evidence/, PRD §6/§7, DoD A28/A29/B5, EVALUATION rows

2. Is the tourist info centre supposed to have a placeholder map? Replace it with the saved city map (no API).

output - location-map.js (used by Event detail and Tourist info centre), changes in info-centre.js and info-centre.css

**Changed or rejected by hand:**
- The first Lighthouse run was the test of the old code: 7 of 12 pages were below 90 because of layout shift.
- A preload of the hero image on the home page was tried and removed: it did not make the page faster. Loading
  the styles of the lower sections later did.
