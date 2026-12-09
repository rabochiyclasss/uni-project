import { MAP } from '../config.js';
import { loadInto } from '../ui-states.js';
import { renderCityMap, CATEGORY_META } from '../components/city-map.js';

const ALL_CATEGORIES = Object.keys(CATEGORY_META);
const EARTH_RADIUS_M = 6371000;

// Normalise text for case- and diacritics-insensitive name matching.
function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// Compute great-circle Haversine distance in metres between two lat/lng points.
function haversineMeters(origin, target) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(target.lat - origin.lat);
  const dLng = toRad(target.lng - origin.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h = sinLat * sinLat
    + Math.cos(toRad(origin.lat)) * Math.cos(toRad(target.lat)) * sinLng * sinLng;
  return EARTH_RADIUS_M * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

// Format distance in metres as "350 m" or "1.2 km".
function formatDistance(meters) {
  if (meters < 1000) {
    const rounded = meters < 10 ? Math.round(meters) : Math.round(meters / 10) * 10;
    return `${rounded} m`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
}

// Read initial ?category= and ?q= filters from the current URL.
function getInitialFilters() {
  const params = new URLSearchParams(window.location.search);
  const rawCat = (params.get('category') || '').trim();
  const query = (params.get('q') || '').trim();

  if (rawCat === 'none') return { categories: new Set(), query };
  if (rawCat) {
    const valid = rawCat.split(',').filter((c) => ALL_CATEGORIES.includes(c));
    if (valid.length > 0) return { categories: new Set(valid), query };
  }
  return { categories: new Set(ALL_CATEGORIES), query };
}

// Sync active category checkboxes and search query to the URL without reloading.
function updateFilterUrl(categories, query) {
  const url = new URL(window.location.href);
  if (categories.size === ALL_CATEGORIES.length) {
    url.searchParams.delete('category');
  } else if (categories.size === 0) {
    url.searchParams.set('category', 'none');
  } else {
    url.searchParams.set('category', ALL_CATEGORIES.filter((c) => categories.has(c)).join(','));
  }

  if (query.trim()) {
    url.searchParams.set('q', query.trim());
  } else {
    url.searchParams.delete('q');
  }
  window.history.replaceState(null, '', url);
}

// Populate the total count badge next to each category checkbox.
function updateCategoryCounts(places) {
  const counts = {};
  places.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  document.querySelectorAll('[data-count-for]').forEach((badge) => {
    badge.textContent = String(counts[badge.dataset.countFor] || 0);
  });
}

// Filter places by checked categories + normalised name, then sort by distance.
function filterAndSortPlaces(places, categories, query, origin) {
  const needle = normalizeText(query.trim());
  return places
    .filter((p) => categories.has(p.category))
    .filter((p) => !needle || normalizeText(p.name).includes(needle))
    .map((place) => ({ place, distance: haversineMeters(origin, place) }))
    .sort((a, b) => a.distance - b.distance);
}

// Render the empty state with a "Reset filters" button (UC-1 4a).
function renderEmptyResults(container, onReset) {
  const box = document.createElement('div');
  box.className = 'state state--empty';
  box.setAttribute('role', 'status');

  const msg = document.createElement('p');
  msg.textContent = 'No places found';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'state__retry';
  btn.textContent = 'Reset filters';
  btn.addEventListener('click', onReset);

  box.append(msg, btn);
  container.replaceChildren(box);
}

// Build one clickable <li><button> row for the results list.
function createResultItem(entry, isSelected, onSelect) {
  const { place, distance } = entry;
  const meta = CATEGORY_META[place.category] || { label: place.category };

  const li = document.createElement('li');
  li.className = 'map-results__item';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'map-result-btn';
  btn.dataset.placeId = place.id;
  btn.setAttribute('aria-pressed', String(isSelected));
  btn.addEventListener('click', () => onSelect(place));

  const name = document.createElement('span');
  name.className = 'map-result-btn__name';
  name.textContent = place.name;

  const info = document.createElement('span');
  info.className = 'map-result-btn__meta';
  info.textContent = `${meta.label} · ${formatDistance(distance)}`;

  btn.append(name, info);
  li.append(btn);
  return li;
}

// Render either the sorted results <ul> or the empty state with reset button.
function renderResultsList(container, entries, selectedId, onSelect, onReset) {
  if (entries.length === 0) {
    renderEmptyResults(container, onReset);
    return;
  }

  const list = document.createElement('ul');
  list.className = 'map-results';
  entries.forEach((entry) => {
    list.append(createResultItem(entry, entry.place.id === selectedId, onSelect));
  });
  container.replaceChildren(list);
}

// Keep aria-pressed synced across result list buttons when selection changes.
function syncSelectedList(container, selectedId) {
  container.querySelectorAll('.map-result-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.placeId === selectedId));
  });
}

// Update the polite result count live region ("Showing X of Y places").
function updateResultCount(countEl, shown, total) {
  if (!countEl) return;
  const noun = total === 1 ? 'place' : 'places';
  countEl.textContent = `Showing ${shown} of ${total} ${noun}`;
}

// Announce the selected pin/place in the screen-reader status region.
function announceSelection(statusEl, place) {
  if (!statusEl) return;
  const meta = CATEGORY_META[place.category];
  statusEl.textContent = `Selected: ${place.name}, ${meta ? meta.label : place.category}.`;
}

// Collect DOM elements used by the City map page.
function getMapElements() {
  return {
    mapContainer: document.getElementById('city-map'),
    resultsContainer: document.getElementById('map-results'),
    searchInput: document.getElementById('map-search'),
    checkboxes: Array.from(document.querySelectorAll('.map-category__input')),
    countEl: document.getElementById('map-count'),
    statusEl: document.getElementById('map-selection-status'),
  };
}

// Apply checkbox values to match a Set of active categories.
function syncCheckboxes(checkboxes, categories) {
  checkboxes.forEach((cb) => {
    cb.checked = categories.has(cb.value);
  });
}

// Re-render both map pins and results list from the current filtered dataset.
function renderFilteredMap(state, els, onSelect, onReset) {
  const entries = filterAndSortPlaces(state.places, state.categories, state.query, state.origin);
  const visiblePlaces = entries.map((e) => e.place);
  if (state.selectedId && !visiblePlaces.some((p) => p.id === state.selectedId)) {
    state.selectedId = null;
  }

  updateResultCount(els.countEl, entries.length, state.places.length);
  state.mapCtrl = renderCityMap(els.mapContainer, visiblePlaces, {
    onSelect,
    selectedId: state.selectedId,
  });
  renderResultsList(els.resultsContainer, entries, state.selectedId, onSelect, onReset);
}

// Bind category checkbox and search input listeners to filter state updates.
function bindFilterControls(els, state, refresh) {
  els.checkboxes.forEach((cb) => cb.addEventListener('change', () => {
    if (cb.checked) state.categories.add(cb.value);
    else state.categories.delete(cb.value);
    updateFilterUrl(state.categories, state.query);
    refresh();
  }));
  els.searchInput.addEventListener('input', () => {
    state.query = els.searchInput.value;
    updateFilterUrl(state.categories, state.query);
    refresh();
  });
}

// Initialise the City map page (Part B: filters, search, results list, and pins).
function initMapPage() {
  const els = getMapElements();
  if (!els.mapContainer || !els.resultsContainer) return;

  const initial = getInitialFilters();
  const state = {
    places: [], categories: initial.categories, query: initial.query,
    origin: MAP.centre, selectedId: null, mapCtrl: null,
  };
  syncCheckboxes(els.checkboxes, state.categories);
  els.searchInput.value = state.query;

  const handleSelect = (place) => {
    state.selectedId = place.id;
    if (state.mapCtrl) state.mapCtrl.setSelected(place.id);
    syncSelectedList(els.resultsContainer, place.id);
    announceSelection(els.statusEl, place);
  };
  const refresh = () => {
    if (state.places.length > 0) renderFilteredMap(state, els, handleSelect, resetFilters);
  };
  const resetFilters = () => {
    state.categories = new Set(ALL_CATEGORIES);
    state.query = '';
    syncCheckboxes(els.checkboxes, state.categories);
    els.searchInput.value = '';
    updateFilterUrl(state.categories, state.query);
    refresh();
    els.searchInput.focus();
  };

  bindFilterControls(els, state, refresh);
  loadInto(els.mapContainer, 'places', (places) => {
    state.places = places;
    updateCategoryCounts(places);
    refresh();
  }, { emptyMessage: 'No places to show', loadingText: 'Loading city map…' });
}

initMapPage();
