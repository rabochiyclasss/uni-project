# Regional Web Presentation — Statutory City of Karlovy Vary

> Student project created for teaching purposes only (CZU Prague, PEF — Internet Technologies, Client Side).

A modern, accessible, and responsive front-end presentation supporting tourism in Karlovy Vary (UNESCO Great Spa Towns of Europe). It connects visitors with practical real-world actions: getting directions to sights and mineral springs via Google Maps, checking public transport connections via IDOS, saving events to their calendar (.ics), and contacting the Tourist info centre. Data is loaded through a single front-end data layer so a real backend and third-party APIs can replace the local mock data next semester.

## Authors

- Samuel Brabec
- Ivan Budko
- Büşra Tarhan

## How to run locally

**Requirements:** Python 3 only (preinstalled on macOS and Linux; on Windows, install from [python.org](https://www.python.org/downloads/) or the Microsoft Store). There are no npm dependencies and no build step.

**macOS / Linux:**

```bash
cd src && python3 -m http.server 8000
```

**Windows (Command Prompt or PowerShell):**

```cmd
cd src
py -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

- **Important:** Do not open `src/index.html` by double-clicking it (`file://`). Browsers block `fetch()` requests over `file://`, so data loading will not work.
- **Port already in use:** Start the server on another port instead, for example `python3 -m http.server 8080` (or `py -m http.server 8080` on Windows), and open `http://localhost:8080`.

## Tech stack

- Semantic HTML5 (12 static pages with shared header, utility bar, and footer)
- Plain CSS3 (design tokens via custom properties, Flexbox and CSS Grid, mobile-first, no frameworks)
- Vanilla JavaScript (ES modules, no third-party UI or map libraries, no build step)

See [PRD.md — Section 3.1](PRD.md#31-stack-and-justification) for the full stack justification.

## Project structure

```text
.
├── README.md                 # Project overview and local run instructions
├── PRD.md                    # Product requirements, data contracts, and increments
├── DoD.md                    # Definition of Done checklists and verification commands
├── AI-LOG.md                 # Record of AI tools and key prompts used per increment
├── EVALUATION.md             # Final evaluation against acceptance criteria and DoD
├── DOCUMENTATION.md          # Part 3: procedures, AI agents, orchestration, standards
├── design/                   # Visual design documentation and source files
│   ├── DESIGN.md             # Colour contrast table, typography, and component specs
│   ├── ASSETS.md             # Origin and licence log for images and rewritten texts
│   └── source/               # Original unoptimized design and media source files
├── evidence/                 # Release verification artefacts
│   ├── a11y/                 # Automated and screen-reader accessibility notes
│   ├── lighthouse/           # Mobile Lighthouse HTML reports
│   ├── screenshots/          # Cross-browser verification screenshots
│   └── validators/           # W3C HTML/CSS and Schema.org validation screenshots
├── scripts/                  # Development scripts (data check, images, sitemap)
└── src/                      # Application root served by the local HTTP server
    ├── index.html            # Home page and shared page template
    ├── sights.html           # Sights list page
    ├── sight.html            # Sight detail template (?id=)
    ├── map.html              # Interactive city map page
    ├── events.html           # Event calendar page
    ├── event.html            # Event detail template (?id=)
    ├── news.html             # City news list page
    ├── article.html          # News article detail template (?id=)
    ├── getting-here.html     # Transport and IDOS hand-off page
    ├── info-centre.html      # Tourist info centre details and contact form
    ├── search.html           # Site search results page (?q=, noindex)
    ├── accessibility.html    # Accessibility statement and display settings
    ├── robots.txt            # Crawler rules and sitemap address
    ├── sitemap.xml           # All indexable URLs (written by scripts/make-sitemap.py)
    ├── assets/               # Static media assets
    │   ├── icons/            # UI icons and favicon.svg
    │   ├── img/              # Responsive page and card images
    │   └── map/              # Static SVG base city map
    ├── css/                  # Stylesheets
    │   ├── tokens.css        # Design tokens (:root custom properties)
    │   ├── base.css          # Reset, typography, focus styles, a11y helpers
    │   ├── layout.css        # Mobile-first container, grid, stack, and cluster
    │   ├── components/       # Shared UI component styles (header, footer, states)
    │   └── pages/            # Page-specific stylesheets
    ├── data/                 # Local mock JSON datasets
    └── js/                   # Vanilla ES modules
        ├── config.js         # Single place for API base URL, endpoints, and flags
        ├── api.js            # Only module calling fetch() (get, getUrl, post)
        ├── ui-states.js      # Shared accessible loading, empty, and error states
        ├── main.js           # Entry point initialising shared header/footer scripts
        ├── components/       # Reusable UI scripts (nav.js, footer.js)
        └── pages/            # Page-specific scripts
```

### Development scripts (not needed to run the website)
- `scripts/check-data.py` — checks all JSON files in `src/data/` (Python 3, no dependencies).
- `scripts/make-sitemap.py` — writes `src/sitemap.xml`; run it after every change of `src/data/` (Python 3, no dependencies).
- `scripts/make-images.py` — creates WebP images from `design/source/photos/` (Python 3 + Pillow: `pip install Pillow`).

## Documentation

- [PRD.md](PRD.md) — goals, users, technical scope, mock data contracts, and increment plan
- [DoD.md](DoD.md) — per-increment and release Definition of Done checklists
- [AI-LOG.md](AI-LOG.md) — log of AI tools and key prompts
- [EVALUATION.md](EVALUATION.md) — final quality verification and reflection
- [DOCUMENTATION.md](DOCUMENTATION.md) — how we worked: procedures, AI agents, orchestration and standards
- [design/DESIGN.md](design/DESIGN.md) — visual design tokens and WCAG contrast ratios
- [design/ASSETS.md](design/ASSETS.md) — asset origins, licences, and citations
- [evidence/](evidence/) — Lighthouse reports, validator proofs, accessibility notes, and screenshots

## Switching to a real backend (next semester)

All data requests go through `src/js/api.js` and read their target URLs from a single file, `src/js/config.js`. To connect a real backend next semester, only `src/js/config.js` needs to be edited: set `API_BASE_URL` to the backend origin, update any relative paths in `ENDPOINTS` if the REST routes differ, and change `USE_MOCK` from `true` to `false` so form submissions send real HTTP `POST` requests. As long as the backend returns the same JSON shapes documented in `PRD.md` Section 3.4, no page scripts or UI components need to change. The pages also preload their local data file with `<link rel="preload" href="data/….json">`; remove these lines from the HTML when the backend is used (they only speed up loading).

## Links

- Figma:(https://www.figma.com/design/NELB5P7TRBQGJ4gP6TyxJR/web-design?node-id=4041-1271&p=f&t=vnTmKiybS3aGyXqQ-0) (wireframes on the page "Wireframes", final visual design on the page "Final design")
- Git repository: (https://github.com/rabochiyclasss/uni-project)
