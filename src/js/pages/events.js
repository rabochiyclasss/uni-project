import { loadInto } from '../ui-states.js';
import { renderChips } from '../components/chips.js';
import { renderEventItem } from '../components/event-item.js';

const MONTH_HEADING_FMT = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
});

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'concerts', label: 'Concerts' },
  { value: 'festivals', label: 'Festivals' },
  { value: 'exhibitions', label: 'Exhibitions' },
  { value: 'spa', label: 'Spa' },
];

const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.value));

// Read ?category= from the URL, defaulting to 'all' if missing or unknown.
function getInitialCategory() {
  const param = new URLSearchParams(window.location.search).get('category');
  return param && VALID_CATEGORIES.has(param) ? param : 'all';
}

// Sync the selected category into the URL query string without reloading.
function updateCategoryUrl(category) {
  const url = new URL(window.location.href);
  if (category === 'all') {
    url.searchParams.delete('category');
  } else {
    url.searchParams.set('category', category);
  }
  window.history.replaceState(null, '', url);
}

// Format a Date into a local YYYY-MM-DD key for inclusive date-range checks.
function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Validate that "To" is not earlier than "From"; toggle inline error and aria-invalid.
function validateDateRange(fromVal, toVal, toInput, errorEl) {
  if (fromVal && toVal && toVal < fromVal) {
    errorEl.textContent = '"To" date cannot be earlier than "From" date.';
    errorEl.hidden = false;
    toInput.setAttribute('aria-invalid', 'true');
    return false;
  }

  errorEl.textContent = '';
  errorEl.hidden = true;
  toInput.removeAttribute('aria-invalid');
  return true;
}

// Filter upcoming events by category and inclusive local date range.
function filterEvents(events, category, fromVal, toVal) {
  return events.filter((ev) => {
    if (category !== 'all' && ev.category !== category) return false;
    const startKey = toLocalDateKey(new Date(ev.start));
    const endKey = toLocalDateKey(new Date(ev.end || ev.start));
    if (fromVal && endKey < fromVal) return false;
    if (toVal && startKey > toVal) return false;
    return true;
  });
}

// Group chronologically sorted events by local year-month ("January 2027").
function groupByMonth(events) {
  const map = new Map();
  events.forEach((ev) => {
    const start = new Date(ev.start);
    const key = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}`;
    if (!map.has(key)) {
      map.set(key, { label: MONTH_HEADING_FMT.format(start), items: [] });
    }
    map.get(key).items.push(ev);
  });
  return Array.from(map.values());
}

// Render the empty state with a working "Clear filter" button.
function renderEmptyWithClear(container, onClear) {
  const box = document.createElement('div');
  box.className = 'state state--empty';
  box.setAttribute('role', 'status');

  const msg = document.createElement('p');
  msg.textContent = 'No events in the selected dates';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'state__retry';
  btn.textContent = 'Clear filter';
  btn.addEventListener('click', onClear);

  box.append(msg, btn);
  container.replaceChildren(box);
}

// Render month <section> groups, each with an <h2> heading and <ul> of event rows.
function renderMonthGroups(container, groups) {
  const fragment = document.createDocumentFragment();
  groups.forEach((group) => {
    const section = document.createElement('section');
    section.className = 'events-month stack stack--sm';

    const heading = document.createElement('h2');
    heading.className = 'events-month__heading';
    heading.textContent = group.label;

    const list = document.createElement('ul');
    list.className = 'events-list';
    group.items.forEach((ev) => list.append(renderEventItem(ev, { headingLevel: 3 })));

    section.append(heading, list);
    fragment.append(section);
  });
  container.replaceChildren(fragment);
}

// Update the polite live-region count ("Showing X of Y events").
function updateCount(countEl, shown, total) {
  if (!countEl) return;
  const noun = total === 1 ? 'event' : 'events';
  countEl.textContent = `Showing ${shown} of ${total} ${noun}`;
}

// Collect the DOM elements used by the Event calendar page.
function getEventsElements() {
  return {
    fromInput: document.getElementById('events-from'),
    toInput: document.getElementById('events-to'),
    dateError: document.getElementById('events-date-error'),
    clearBtn: document.getElementById('events-clear'),
    filters: document.getElementById('events-filters'),
    count: document.getElementById('events-count'),
    results: document.getElementById('events-results'),
  };
}

// Apply current filters to upcoming events and update DOM + count.
function renderFilteredView(state, els, onClear) {
  const fromVal = els.fromInput.value;
  const toVal = els.toInput.value;
  if (!validateDateRange(fromVal, toVal, els.toInput, els.dateError)) return;

  const matched = filterEvents(state.upcoming, state.category, fromVal, toVal);
  updateCount(els.count, matched.length, state.upcoming.length);

  if (matched.length === 0) {
    renderEmptyWithClear(els.results, onClear);
    return;
  }
  renderMonthGroups(els.results, groupByMonth(matched));
}

// Initialise the Event calendar page: filters, validation, URL sync, and data load.
function initEventsPage() {
  const els = getEventsElements();
  if (!els.results) return;

  const state = { upcoming: [], category: getInitialCategory() };
  const refresh = () => {
    if (state.upcoming.length > 0) renderFilteredView(state, els, clearFilters);
  };
  const onCategoryChange = (nextCat) => {
    state.category = nextCat;
    updateCategoryUrl(nextCat);
    refresh();
  };
  const clearFilters = () => {
    els.fromInput.value = '';
    els.toInput.value = '';
    validateDateRange('', '', els.toInput, els.dateError);
    state.category = 'all';
    updateCategoryUrl('all');
    renderChips(els.filters, CATEGORIES, 'all', onCategoryChange);
    refresh();
    els.fromInput.focus();
  };

  renderChips(els.filters, CATEGORIES, state.category, onCategoryChange);
  els.fromInput.addEventListener('change', refresh);
  els.toInput.addEventListener('change', refresh);
  els.clearBtn.addEventListener('click', clearFilters);

  loadInto(els.results, 'events', (items) => {
    const now = new Date();
    state.upcoming = items
      .filter((ev) => new Date(ev.end || ev.start) >= now)
      .sort((a, b) => new Date(a.start) - new Date(b.start));
    renderFilteredView(state, els, clearFilters);
  }, { emptyMessage: 'No events in the selected dates' });
}

initEventsPage();
