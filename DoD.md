# Definition of Done — Regional Web Presentation: Statutory City of Karlovy Vary

Every item is answered **Yes / No**. An increment is `done` only when every item in Part A is **Yes**.
"How to verify" says exactly which tool, command or manual check is used. The proof goes into the pull request description (and into `evidence/` where stated).

All checks run on the site served locally: `cd src && python3 -m http.server 8000` → `http://localhost:8000`. Never via `file://`.

## Part A — Every increment (checked in each pull request)

| # | Question (Yes / No) | How to verify |
|---|---|---|
| A1 | **Acceptance criteria:** Is every "When … then …" criterion of this increment met? | Manual check in Chrome at `localhost`; each criterion copied into the PR description as a ticked checkbox. |
| A2 | **Regression:** Do all previously `done` increments still work? | Manual click-through of every finished page (navigation, data loads, interactive component works) before merging. |
| A3 | **Zero console errors:** Does the changed page load and run its interactions with 0 red errors? | Chrome DevTools → Console, page reloaded with cache disabled, every interaction tried once. |
| A4 | **Runs locally:** Does the page work when served by the command in README, with no missing files (no 404s)? | DevTools → Network tab filtered by status 404 → empty. |
| A5 | **Stack compliance:** Is the code only HTML5, CSS3 and vanilla JS, with no external library, framework, CDN or remote font? | `grep -rnE "https?://[^\"']*\.(js|css)" src/` returns nothing; no `package.json` dependencies. |
| A6 | **Readable code:** Is every function in the diff ≤ 40 lines, and is every new function explained in one sentence? | The author checks the diff and writes one sentence per new function in the PR description. |
| A7 | **Valid HTML and CSS:** Do the changed HTML and CSS files have 0 errors? | W3C Nu HTML Checker (validator.w3.org/nu) and W3C CSS Validator (jigsaw.w3.org/css-validator), file upload. |
| A8 | **Responsive:** Is there no horizontal scroll and no cut-off content at 320 px, and does the layout match the Figma frames (mobile 390, tablet 768, desktop 1440 px)? | Chrome DevTools device mode at 320 / 390 / 768 / 1440 px, compared side by side with the Figma frames; pages without frames are compared with the wireframed page they are built from (PRD Section 7, 2026-12-06). |
| A9 | **Layout technique:** Is the layout built with Flexbox and/or Grid (no floats or absolute positioning for page layout)? | Code review of the diff. |
| A10 | **Keyboard:** Can every interactive element be reached and used with the keyboard only, in a logical order, with a visible focus indicator? | Manual: unplug the mouse, Tab / Shift+Tab / Enter / Space / Esc / arrow keys through the whole page. |
| A11 | **Automated accessibility:** Does axe DevTools report 0 issues for the page? | axe DevTools browser extension → "Scan all of my page". |
| A12 | **Semantic HTML first:** Are native elements (`button`, `a`, `nav`, `dialog`, `table`, `label`) used, and ARIA only where native HTML is not enough, following the ARIA APG pattern? | Code review; for components the APG pattern name is written in the PR. |
| A13 | **Colours:** Are only colour pairs listed in `design/DESIGN.md` used, all ≥ 4.5:1 contrast? | `grep -rnE "#[0-9a-fA-F]{3,8}\b\|rgb\(" src/css --exclude=tokens.css` returns nothing (colours only via `var(--…)`). |
| A14 | **Reduced motion:** Are animations/transitions disabled or reduced when `prefers-reduced-motion: reduce` is set? | Chrome DevTools → Rendering → "Emulate CSS media feature prefers-reduced-motion: reduce". |
| A15 | **Images:** Is every new image WebP/AVIF with `srcset`, `width`, `height`, a meaningful `alt` (or `alt=""` if decorative), and `loading="lazy"` when below the fold? | Code review + Lighthouse "Properly size images" and "Image elements have explicit width and height" pass. |
| A16 | **Assets documented:** Is every new asset listed in `design/ASSETS.md` with origin and licence (own work / licensed stock / AI-generated + tool), with its source in `design/source/`? | Compare `ls src/assets/img` with the list in `ASSETS.md`. |
| A17 | **SEO basics:** Does the page have a unique `title` and `meta description`, exactly one `h1`, no skipped heading levels, `lang`, canonical URL and Open Graph tags? | Lighthouse → SEO category 100; heading outline checked with the W3C Nu Checker "outline" option. |
| A18 | **Data layer:** Is data loaded only through `js/api.js`, with URLs only in `js/config.js`, and are loading, error and empty states shown? | `grep -rn "fetch(" src/js` → only `api.js`; error state tested by DevTools → Network → right-click request → "Block request URL"; empty state tested with a temporary `{"items": []}`. |
| A19 | **No secrets or personal data:** Are there no API keys, passwords, tokens or real personal data in the files? | `grep -rniE "api[_-]?key\|password\|secret\|token" src/` returns nothing relevant; mock data uses invented names. |
| A20 | **Teaching note:** Does the page header show "Student project — for teaching purposes only"? | Visual check on the page. |
| A21 | **Documentation sync:** Is the increment status changed to `done` in `PRD.md`, are new decisions appended to Section 7, and is the AI tool and key prompts added to `AI-LOG.md`? | Diff of the PR contains changes in `PRD.md` and `AI-LOG.md`. |
| A22 | **DoD learning:** If a bug was found during this increment, was a new DoD item added (Part C changelog) that would have caught it? | Diff of the PR / "No bug found" written in the PR. |
| A23 | **Detail pages:** Do template pages (`sight.html`, `article.html`, `event.html`) set a unique `document.title`, meta description and canonical for the loaded item, and show a "not found" message for an unknown `id`? | Open two different `?id=` values and one invalid id; check the tab title and DevTools → Elements → `<head>`. |
| A24 | **External hand-offs:** Do links to Google Maps, IDOS, `tel:` and `mailto:` work, and do links opening a new tab say so (visible icon + text for screen readers) and use `rel="noopener"`? | Manual click on each link; VoiceOver/NVDA reads "opens in a new tab". |
| A26 | **Hidden states:** Is every element that JS shows or hides with the `hidden` attribute really hidden (no `display` rule in the CSS overrides it)? | Trigger each state of the page (loading, empty, error, no results, inline message) in Chrome and check that only that state is visible; every class with a `display` value that is toggled with `hidden` has a `[hidden] { display: none; }` rule. |
| A27 | **Text size:** With A+ (125 %) and high contrast on, is there still no horizontal scroll at 320 px and no overlapping or unreadable text? | Click A+ and High contrast in the utility bar, then DevTools device mode at 320 / 768 / 1440 px. |
| A28 | **Layout shift:** Does the page not jump when its data arrives, also on a slow connection? | Lighthouse (mobile): CLS ≤ 0.1; or DevTools → Network → "Slow 4G", reload, watch the footer and the blocks below the loading text. |
| A29 | **Files in the head and shared components:** Do all URLs in the `<head>` (also `og:image`) exist, and does a page that uses a shared component also load its CSS file? | Open the `og:image` path on localhost; compare the page with the first page that used the component. |


## Part B — Release (checked once in P14, before creating the ZIP)

| # | Question (Yes / No) | How to verify |
|---|---|---|
| B1 | **Performance:** Does every page score Lighthouse Performance ≥ 90 (mobile), with LCP ≤ 2.5 s, CLS ≤ 0.1 and TBT ≤ 200 ms? | Chrome Lighthouse, mobile preset, default throttling, Incognito window, `localhost`; HTML report saved as `evidence/lighthouse/<page>.html`. |
| B2 | **Validators for all pages:** Do all 12 HTML files and all CSS files pass the W3C validators with 0 errors? | Screenshots saved in `evidence/validators/`. |
| B3 | **Screen reader:** Do the mobile menu, accordions, filter chips, map pins and bottom sheet, text-size/contrast toggles and the contact form work with VoiceOver (macOS) or NVDA (Windows)? | Manual test; notes per component in `evidence/a11y/screen-reader.md`. |
| B4 | **Cross-browser:** Do all pages work in current Chrome, Firefox, Safari and Edge? | Manual check; one screenshot per browser in `evidence/screenshots/`. |
| B5 | **Technical SEO:** Do `sitemap.xml` (every indexable page including each `?id=` detail page, production domain; not search.html) and `robots.txt` exist, and does the JSON-LD of every page have 0 errors? | validator.schema.org (code snippet mode); screenshots in `evidence/validators/`. |
| B6 | **Authors:** Does the home page list the names of all authors who collaborated on the project? | Visual check of `index.html`. |
| B7 | **Run from ZIP:** Does the site run on a fresh machine by following only the README, after unzipping? | One team member who did not prepare the ZIP unzips it into a new folder and follows the README word for word. |
| B8 | **ZIP contents:** Does the ZIP contain README, PRD, DoD, AI-LOG, EVALUATION, `design/` (DESIGN, ASSETS, source), `evidence/` and `src/`, and no `node_modules`, `.git` or `.DS_Store`? | `unzip -l project.zip` checked against the submission checklist. |
| B9 | **Evaluation:** Does `EVALUATION.md` mark every acceptance criterion and DoD item as met / partly met / not met, with evidence for each, plus the reflection, and state that Lighthouse results are lab data, not field data? | Read-through by all three members. |

## Part C — Changelog (items added during the semester)
_Append-only. Format: `YYYY-MM-DD — new item # — bug that caused it`._

- 2026-12-01 — initial version.
- 2026-12-05 — removed A25 (mandatory PR review) — not enough time left in the semester; team merges its own PRs.
- 2026-12-06 — A8 changed: pages without Figma frames are compared with the wireframed page they are built from — no time to design the 7 remaining pages.
- 2026-12-09 — new item A26 — P12: the search results and the "No results" box stayed visible with `hidden`, because their `display: flex` (`.stack`) overrides the attribute; found while testing the short-term and no-results states.
- 2026-12-09 — new item A27 — P13: at 320 px with A+ (125 %) the opening-hours table of the info centre page (P9) scrolled sideways, because its hours column did not wrap; A8 only checked 320 px at the default text size.
- 2026-12-10 — B5 changed: the sitemap lists every indexable URL instead of "all 12 pages" — search.html is noindex and the detail templates are only useful with an `?id=`.
- 2026-12-10 — new item A28 — P14: the first Lighthouse run showed CLS 0.38–0.75 on 7 pages, because the footer moved down when the data arrived; on localhost this is too fast to see.
- 2026-12-10 — new item A29 — P14: the pin on the Event detail map was in the wrong place, because the page did not load the map styles, and `og:image` pointed to a file that did not exist.
- 2026-12-10 — A6 and the Part B heading: wording repaired (a missing table column and a wrong increment number); the requirements did not change.
