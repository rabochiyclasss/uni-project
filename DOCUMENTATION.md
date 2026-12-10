# DOCUMENTATION — how the project was made

> Student project created for teaching purposes only (CZU Prague, PEF — Internet Technologies, Client Side).
> Part 3 of the final project: procedures, AI agents, orchestration and applied standards.

**Authors:** Samuel Brabec, Ivan Budko, Büşra Tarhan

This document explains *how* we worked. What we built is described in `PRD.md`, when a task is finished in `DoD.md`,
the prompts are in `AI-LOG.md` and the final check is in `EVALUATION.md`.
Repository: https://github.com/rabochiyclasss/uni-project

## 1. Overview

| Question | Answer |
|---|---|
| What | Website for visitors of Karlovy Vary: 12 pages, HTML5, CSS3 and vanilla JavaScript, no libraries, no build step |
| Basis | Our prototype from the first part of the project: card sorting, sitemap, user flows, use cases and wireframes in Figma |
| When | 5 – 10 December 2026 |
| How | 17 increments (P0, P0-D, P0-C, P1 – P14); each one is one GitHub issue, one branch and normally one pull request |
| AI tools | Claude (chat and Claude Code), Gemini, ChatGPT; GitHub Copilot is listed as a tool, but no key prompt was logged for it |
| Control | Definition of Done with 28 questions for every increment and 9 for the release, evidence in `evidence/` |

### Who did what
The table follows the assignees of the GitHub issues.

| Author | Increments |
|---|---|
| Ivan Budko | P0 Foundation, P0-D Visual design, P0-C Mock data and images, P1 Home, P2 Sights list, P4 City map, P5 News list, P7 Event calendar |
| Samuel Brabec | P3 Sight detail, P9 Tourist info centre, P10 Contact form, P11 Getting here, P12 Site search, P13 Accessibility page, P14 Release quality |
| Büşra Tarhan | P6 Article, P8 Event detail and calendar file |

## 2. Procedures

### 2.1 From requirements to increments
1. **PRD first.** `PRD.md` describes the goal, users, stack, data formats and pages. Every increment has a user story and acceptance criteria in the form "When …, then …", so each one can be tested.
2. **Issues.** The 17 GitHub issues were generated from the PRD with AI. The prompt asked for the criteria word for word, without new ones (`AI-LOG.md`, P0).
3. **Order.** The PRD lists what each increment depends on. P0 (template, data module), P0-D (design) and P0-C (data) came first, because all pages need them. P14 (release check) came last.
4. **File owners.** Shared files (tokens, base styles, header, footer, `api.js`, `config.js`) belong to P0. A shared component belongs to the increment that made it (PRD §3.3). Other increments reuse it and do not copy it. This kept merge conflicts small.

### 2.2 One increment, step by step
1. Take the issue and create a branch from the latest `main`, for example `p12-search`.
2. Give the AI tool the context: the PRD section of the increment, the DoD, the design rules and, where they exist, screenshots of the Figma frames.
3. Build the page. New code goes only into `<main>` of the page and into its own CSS and JS files.
4. Read the result, try it in the browser and correct it. Later increments have several small commits (code, evidence, documents).
5. Go through DoD Part A: validators, axe DevTools, keyboard, screen reader, 320 – 1440 px, console. Save the results in `evidence/`.
6. Update the documents: status and decisions in the PRD, rows in `EVALUATION.md`, prompts in `AI-LOG.md`. If a bug was found, add a DoD item that would have caught it.
7. Open a pull request that lists the criteria and the DoD results, and merge it. The merge closes the issue.

A review by another team member was planned, but we removed it on 5 December, because there was not enough time (PRD §7, DoD Part C). The author checks and merges their own pull request. The risk of this showed in P14: the release check found bugs in a page that was already marked as done.

### 2.3 Decisions
Every decision is one line in PRD §7 with the date, the increment and the reason. The list is append-only: an old decision is not deleted, a new line replaces it. Example: the drawn map of the info centre (P9) was replaced by the real city map in P14.

### 2.4 Release check (P14)
All 12 pages were measured with Lighthouse, checked with the validators and tested by hand in four browsers.

| | Before P14 | After P14 |
|---|---|---|
| Lighthouse Performance (mobile) | 70 – 100, 7 pages of 12 below 90 | 97 – 100 |
| Layout shift (CLS) | up to 0.75 | at most 0.049 |
| Photos | 3 sizes | 5 sizes (240 – 1440 px) |

The main changes were: space is reserved while data loads, the first photo is loaded first, and data files are preloaded. The results are lab data from one computer, not data from real users.

## 3. AI agents and orchestration

### 3.1 Tools

| Tool | How it was used | Increments |
|---|---|---|
| Claude and Gemini (chat) | prompt with attached files; the author copied the code into the project | P0, P0-D, P0-C, P2, P5, P7 |
| Gemini in the local repository, Claude | edits the files directly | P1 |
| Claude Code | agent that reads the repository, edits files and runs commands on the author's computer | P3, P4, P9 – P14 |
| ChatGPT | implementation and review | P6, P8 |

### 3.2 Types of work with AI
- **Chat with context (first increments).** The author attaches the PRD, the DoD and the existing files, and asks for one step with exact limits, for example "change only the values in tokens.css, never the names".
- **One agent in the repository.** The agent reads the project files itself. The prompt names the increment, the files it may write and the rules. City map (P4) was split into parts A – E, and the author checked each part before the next one.
- **Coordinator and one agent per increment (P3, P9 – P14).** Described below.

### 3.3 Orchestration with a coordinator
Samuel Brabec used a project in Claude with two kinds of agents:

```text
 Author (Samuel Brabec)
   |  asks, decides, tests, approves
   v
 Coordinator agent
   |  knows the project rules, starts one thread per increment, passes on messages
   v
 Increment agent (one thread = one increment)
   |  works in the local repository: code, scripts, documents, commits
   v
 Branch -> evidence -> pull request -> main
```

- **Coordinator.** Reads the issues, says which increments are free or blocked, and starts a thread with a short brief: the goal, the files to read, the files that may be changed and what needs approval. It does not write the code.
- **Increment agent.** Builds one increment, runs the checks that a script can do, updates the documents and writes a guide for the manual checks.
- **One after the other.** The increments ran one at a time, because all agents used the same folder. The other team members worked at the same time in their own branches.
- **Shared memory.** Rules learned in one thread (branch names, form of commits, who owns which component) are saved in notes that the next thread reads.

### 3.4 Who is responsible for what

| Step | AI agent | Author |
|---|---|---|
| Goal, scope and acceptance criteria | proposes text | decides |
| Code and texts | writes | reads, tests, asks for changes |
| Layout | builds from screenshots of the frames | compares with Figma |
| Validators, Lighthouse, scripts in the browser | runs them where it can | runs the rest, repeats samples |
| axe DevTools, keyboard, screen reader, Safari | writes the list of checks | does the checks and confirms them |
| Commit | prepares it when the author asks | approves |
| Push, pull request, merge | push only after approval | opens and merges the pull request |

### 3.5 Rules for the agents
- Build exactly the acceptance criteria, nothing more.
- Use only HTML, CSS and vanilla JavaScript; no libraries; functions of at most 40 lines, so that we can explain every function.
- Use colours and sizes only through design tokens, and data only through `api.js`.
- Do not change files of another increment without a reason that is written in the PRD.
- Do not invent facts: sources of texts and photos are in `design/ASSETS.md`. Photos of real places are real photos, not AI images.
- Put no keys, passwords or personal data into the files or prompts.

### 3.6 What went wrong and how it was found

| Problem | Found by | What we did |
|---|---|---|
| Search results stayed visible although they were hidden (`display: flex` is stronger than the `hidden` attribute) | test in the browser, P12 | fixed, new DoD item A26 |
| Opening hours were too wide at 320 px with 125 % text | check of all pages, P13 | fixed, new DoD item A27 |
| First idea for high contrast showed the normal colours for a moment on every page | review of the idea, P13 | rejected, the script now runs in the head |
| Footer jumped when the data arrived (CLS up to 0.75) | Lighthouse, P14 | space is reserved, new DoD item A28 |
| Pin on the event map in the wrong corner, only the first day of longer events shown | release check, P14 | page rebuilt, new DoD item A29 |
| Preload of the hero image did not make the page faster | measurement, P14 | removed, styles of lower sections load later |
| Drawn placeholder map in the info centre | question of the author, P14 | replaced by the real city map |

AI code often looked right and passed the validators, but still had mistakes that only a test in the browser showed. For this reason "done" depends on evidence and not on the answer of the agent.

## 4. Applied standards

| Area | Standard or source | How we use it | Check |
|---|---|---|---|
| HTML | HTML Living Standard (HTML5) | semantic elements, one `h1`, headings in order | W3C Nu HTML Checker, 0 errors in 12 files |
| CSS | CSS3, Flexbox and Grid | mobile-first, breakpoints 768 and 1280 px, design tokens | W3C CSS Validator, 0 errors in 27 files |
| Accessibility | WCAG 2.2, level AA | contrast of text at least 4.5 : 1, focus ring, skip link, 44 px buttons, text size and high contrast | axe DevTools, keyboard, NVDA, VoiceOver |
| ARIA | WAI-ARIA and ARIA Authoring Practices Guide (APG) | native HTML first, ARIA only where it is needed, see below | code review, screen reader |
| Performance | Core Web Vitals, Lighthouse | Performance at least 90, LCP at most 2.5 s, CLS at most 0.1, TBT at most 200 ms | 12 reports in `evidence/lighthouse/` |
| SEO | schema.org (JSON-LD), sitemap protocol, robots.txt, Open Graph | unique title, description and canonical for every page; City, TouristAttraction, Event, NewsArticle, TouristInformationCenter | validator.schema.org, 0 errors |
| Calendar | iCalendar, RFC 5545 | the event is saved as an `.ics` file made in the browser | download tested by hand, error case tested with a script |
| Text data | JSON, ISO 8601 dates | one format for each data file (PRD §3.4) | `scripts/check-data.py` |
| Images | WebP, `srcset` | 12 photos in 5 widths, lazy loading below the first screen | Lighthouse |
| Copyright | Creative Commons, ODbL (OpenStreetMap), Act No. 121/2000 Coll., ČSN ISO 690 | author and licence of every photo, own texts, cited sources | `design/ASSETS.md` |

### ARIA patterns

| Component | Pattern |
|---|---|
| Mobile menu | disclosure button, `aria-expanded`, Esc closes it and returns the focus |
| Accordion | APG accordion: button in a heading, `aria-expanded`, `aria-controls` |
| Filters, text size, high contrast | toggle buttons with `aria-pressed` |
| Breadcrumbs | `nav` with a label, `aria-current="page"` |
| Result counts and messages | live regions (`role="status"`, `role="alert"`, `aria-live="polite"`) |
| Forms | `label`, `aria-invalid`, `aria-describedby` for the error text |

Known limits are in the accessibility statement (`src/accessibility.html`). The most important one: on a phone, pins of places that are close to each other overlap; the list of places gives the same information.

### Design system
The design is in Figma (page "Final design") and in `design/DESIGN.md`. Colours, text sizes and spacing are design tokens in `src/css/tokens.css`. The names of the tokens were fixed in P0, and P0-D changed only the values. High contrast is a second set of values for the same names, so no page needs its own rules.

## 5. Preparation for the next semester

| Topic | What is ready |
|---|---|
| Backend and AJAX | all requests go through `src/js/api.js` (asynchronous `fetch`, time limit, errors); the addresses are only in `src/js/config.js` |
| Forms | `api.post()` already sends JSON; in mock mode it returns a simulated answer (`USE_MOCK`) |
| Data | the mock files have the format that the backend will return (PRD §3.4) |
| Third-party APIs | links to Google Maps and the settings of the city map are in `config.js`, so a map provider can be changed in one place |

The steps are in `README.md`, "Switching to a real backend".

## 6. Where to find the evidence

| What | Where |
|---|---|
| Acceptance criteria and DoD with results | `EVALUATION.md` |
| Prompts and changes by hand | `AI-LOG.md` |
| Validator, data and final checks | `evidence/validators/` |
| Accessibility notes and axe screenshots | `evidence/a11y/` |
| Lighthouse reports | `evidence/lighthouse/` |
| Browser screenshots | `evidence/screenshots/` |
| Design rules, licences, original photos | `design/` |

`AI-LOG.md` and `design/` are in both ZIP files. `PRD.md`, `DoD.md`, `EVALUATION.md`, `README.md`, `evidence/` and `src/` are in the ZIP with the website (part 2).
