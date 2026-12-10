import { loadInto, showEmpty } from '../ui-states.js';
import { renderSightCard } from '../components/sight-card.js';
import { renderNewsCard } from '../components/news-card.js';
import { renderEventItem } from '../components/event-item.js';

const MIN_LENGTH = 2;
const SHORT_TERM_ERROR = `Error: Enter at least ${MIN_LENGTH} characters to search.`;

// The three result groups in page order: data key, searched fields, list markup and card renderer.
const GROUPS = [
  {
    key: 'sights',
    fields: ['name', 'shortText'],
    listClass: 'search-grid search-grid--sights',
    emptyMessage: 'No matching sights.',
    prepare: (items) => items,
    renderItem: (item, index) => renderSightCard(item, { headingLevel: 3, priority: index === 0 }),
  },
  {
    key: 'news',
    fields: ['title', 'excerpt'],
    listClass: 'search-grid search-grid--news',
    emptyMessage: 'No matching articles.',
    prepare: (items) => [...items].sort((a, b) => b.date.localeCompare(a.date)),
    renderItem: (item) => renderNewsCard(item, { headingLevel: 3 }),
  },
  {
    key: 'events',
    fields: ['title', 'venue', 'description'],
    listClass: 'search-list',
    emptyMessage: 'No matching upcoming events.',
    prepare: (items) => items
      .filter((ev) => new Date(ev.end || ev.start) >= new Date())
      .sort((a, b) => new Date(a.start) - new Date(b.start)),
    renderItem: (item) => renderEventItem(item, { headingLevel: 3 }),
  },
];

// Lower-case a text and strip diacritics, so "vridlo" also finds "Vřídlo".
function normalise(text) {
  return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Keep the items whose searched fields contain the normalised term.
function matchItems(items, fields, term) {
  return items.filter((item) => {
    const haystack = normalise(fields.map((field) => item[field]).join(' '));
    return haystack.includes(term);
  });
}

// Show or clear the "at least 2 characters" message under the page search field.
function setShortTermError(els, show) {
  els.error.textContent = show ? SHORT_TERM_ERROR : '';
  els.error.hidden = !show;
  if (show) {
    els.input.setAttribute('aria-invalid', 'true');
    els.input.setAttribute('aria-describedby', els.error.id);
  } else {
    els.input.removeAttribute('aria-invalid');
    els.input.removeAttribute('aria-describedby');
  }
}

// Write a group's count into its heading, e.g. "Sights (3)".
function setGroupCount(countEl, count) {
  countEl.textContent = count === null ? '' : `(${count})`;
}

// Render the matching items of one group as a list of shared cards, or its empty message.
function renderGroup(group, matches, container) {
  if (matches.length === 0) {
    showEmpty(container, group.emptyMessage);
    return;
  }
  const list = document.createElement('ul');
  list.className = group.listClass;
  matches.forEach((item, index) => list.append(group.renderItem(item, index)));
  container.replaceChildren(list);
}

// Update the live summary; when every group loaded with 0 matches, show the "No results" box.
function updateSummary(state, els) {
  const counts = GROUPS.map((group) => state.counts[group.key]);
  const loaded = counts.filter((count) => count !== null);
  const total = loaded.reduce((sum, count) => sum + count, 0);
  const noResults = loaded.length === GROUPS.length && total === 0;

  els.results.hidden = noResults;
  els.empty.hidden = !noResults;
  if (noResults) {
    els.summary.textContent = `No results for “${state.display}”`;
  } else if (loaded.length === 0) {
    els.summary.textContent = '';
  } else {
    const noun = total === 1 ? 'result' : 'results';
    els.summary.textContent = `${total} ${noun} for “${state.display}”`;
  }
}

// Load one group's data with loadInto(), filter it and render it; a failure affects only this group.
// The summary waits until all groups settled (one announcement); a later "Try again" updates it.
async function searchGroup(group, state, els) {
  const container = els.groups[group.key];
  const countEl = els.counts[group.key];
  await loadInto(container, group.key, (items) => {
    const matches = matchItems(group.prepare(items), group.fields, state.term);
    state.counts[group.key] = matches.length;
    setGroupCount(countEl, matches.length);
    renderGroup(group, matches, container);
    if (state.settled) updateSummary(state, els);
  }, { emptyMessage: group.emptyMessage, loadingText: `Searching ${group.key}…` });

  if (state.counts[group.key] === null && !container.querySelector('.state--error')) {
    state.counts[group.key] = 0;
    setGroupCount(countEl, 0);
  }
}

// Show the term in the h1 and the tab title, then search all three groups in parallel.
// The groups appear together when all have settled, so they do not push each other down (CLS).
async function runSearch(state, els) {
  els.title.textContent = `Search results for “${state.display}”`;
  document.title = `Results for “${state.display}” — Search — Karlovy Vary`;
  els.summary.textContent = 'Searching…';
  await Promise.all(GROUPS.map((group) => searchGroup(group, state, els)));
  state.settled = true;
  updateSummary(state, els);
}

// Stop a page-form search with fewer than 2 characters; a valid term reloads search.html?q=.
function handleSubmit(event, els) {
  if (els.input.value.trim().length >= MIN_LENGTH) return;
  event.preventDefault();
  setShortTermError(els, true);
  els.input.focus();
}

// Collect the DOM elements used by the Search results page.
function getSearchElements() {
  const byId = (id) => document.getElementById(id);
  const perGroup = (suffix) => Object.fromEntries(
    GROUPS.map((group) => [group.key, byId(`search-${group.key}${suffix}`)]),
  );
  return {
    title: byId('search-title'),
    form: byId('search-form'),
    input: byId('search-input'),
    error: byId('search-error'),
    summary: byId('search-summary'),
    empty: byId('search-empty'),
    results: byId('search-results'),
    groups: perGroup(''),
    counts: perGroup('-count'),
  };
}

// Initialise the page: read ?q=, prefill the field, then search or ask for a longer term.
function initSearchPage() {
  const els = getSearchElements();
  if (!els.form) return;

  const params = new URLSearchParams(window.location.search);
  const raw = params.get('q') || '';
  const display = raw.trim();
  els.input.value = raw;
  els.form.addEventListener('submit', (event) => handleSubmit(event, els));
  els.input.addEventListener('input', () => {
    if (els.input.value.trim().length >= MIN_LENGTH) setShortTermError(els, false);
  });

  if (!params.has('q')) return;
  if (display.length < MIN_LENGTH) {
    setShortTermError(els, true);
    return;
  }
  const counts = Object.fromEntries(GROUPS.map((group) => [group.key, null]));
  runSearch({ term: normalise(display), display, counts, settled: false }, els);
}

initSearchPage();
