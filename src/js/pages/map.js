import { MAP, EXTERNAL } from '../config.js';
import { loadInto } from '../ui-states.js';
import { renderCityMap, CATEGORY_META } from '../components/city-map.js';

const ALL_CATEGORIES = Object.keys(CATEGORY_META);
const EARTH_RADIUS_M = 6371000;
const ZOOM_LEVELS = [1, 1.5, 2];
const GEO_OPTIONS = { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 };

// Check whether a lat/lng coordinate lies within the configured map bounds.
function isInsideBounds(lat, lng, bounds) {
  return lat >= bounds.south && lat <= bounds.north
    && lng >= bounds.west && lng <= bounds.east;
}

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

// Read initial ?category=, ?q=, and ?place= parameters from the URL.
function getInitialParams() {
  const params = new URLSearchParams(window.location.search);
  const rawCat = (params.get('category') || '').trim();
  const query = (params.get('q') || '').trim();
  const placeId = (params.get('place') || '').trim();

  let categories = new Set(ALL_CATEGORIES);
  if (rawCat === 'none') {
    categories = new Set();
  } else if (rawCat) {
    const valid = rawCat.split(',').filter((c) => ALL_CATEGORIES.includes(c));
    if (valid.length > 0) categories = new Set(valid);
  }
  return { categories, query, placeId };
}

// Sync active category filters, search query, and selected ?place= to the URL.
function updateFilterUrl(categories, query, selectedId) {
  const url = new URL(window.location.href);
  if (categories.size === ALL_CATEGORIES.length) {
    url.searchParams.delete('category');
  } else if (categories.size === 0) {
    url.searchParams.set('category', 'none');
  } else {
    url.searchParams.set('category', ALL_CATEGORIES.filter((c) => categories.has(c)).join(','));
  }

  if (query.trim()) url.searchParams.set('q', query.trim());
  else url.searchParams.delete('q');

  if (selectedId) url.searchParams.set('place', selectedId);
  else url.searchParams.delete('place');

  window.history.replaceState(null, '', url);
}

// Match a URL ?place= parameter first by place.id, then by place.sightId.
function findPlaceByParam(places, paramId) {
  if (!paramId) return null;
  return places.find((p) => p.id === paramId)
    || places.find((p) => p.sightId === paramId)
    || null;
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
  btn.addEventListener('click', () => onSelect(place, 'list'));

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

// Build "Get directions" (Google Maps) and optional "Details" link for a place card.
function createPlaceActions(place) {
  const actions = document.createElement('div');
  actions.className = 'place-card__actions';

  const dir = document.createElement('a');
  dir.className = 'place-card__btn place-card__btn--primary';
  dir.href = EXTERNAL.directions(place.lat, place.lng);
  dir.target = '_blank';
  dir.rel = 'noopener';

  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = ' ↗';

  const srNote = document.createElement('span');
  srNote.className = 'visually-hidden';
  srNote.textContent = ' (opens in a new tab)';

  dir.append('Get directions', arrow, srNote);
  actions.append(dir);

  if (place.sightId) {
    const details = document.createElement('a');
    details.className = 'place-card__btn place-card__btn--secondary';
    details.href = `sight.html?id=${encodeURIComponent(place.sightId)}`;
    details.textContent = 'Details';
    actions.append(details);
  }
  return actions;
}

// Build the place card header row with category label and accessible Close button.
function createPlaceCardHeader(categoryLabel, onClose) {
  const top = document.createElement('div');
  top.className = 'place-card__top';

  const category = document.createElement('p');
  category.className = 'place-card__category';
  category.textContent = categoryLabel;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'place-card__close';
  closeBtn.setAttribute('aria-label', 'Close place details');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', onClose);

  top.append(category, closeBtn);
  return top;
}

// Render and open the place card (side panel >= 768px, bottom sheet < 768px).
function openPlaceCard(place, distance, els, onClose, moveFocus) {
  const meta = CATEGORY_META[place.category] || { label: place.category };
  const handle = document.createElement('span');
  handle.className = 'place-card__handle';
  handle.setAttribute('aria-hidden', 'true');

  const heading = document.createElement('h2');
  heading.id = 'place-card-title';
  heading.className = 'place-card__title';
  heading.tabIndex = -1;
  heading.textContent = place.name;

  const desc = document.createElement('p');
  desc.className = 'place-card__desc';
  desc.textContent = place.shortText;

  const hours = document.createElement('p');
  hours.className = 'place-card__hours';
  hours.textContent = `${formatDistance(distance)} away · ${place.openingHours}`;

  els.placeCard.replaceChildren(
    handle, createPlaceCardHeader(meta.label, onClose),
    heading, desc, hours, createPlaceActions(place),
  );
  els.placeCard.hidden = false;
  els.mapStage.classList.add('has-card');
  if (moveFocus) heading.focus();
}

// Return keyboard focus to the pin or results button that opened the place card.
function restoreTriggerFocus(trigger, els) {
  if (!trigger) return;
  const scope = trigger.source === 'list' ? els.resultsContainer : els.mapContainer;
  const selector = trigger.source === 'list' ? '.map-result-btn' : '.city-map__pin';
  const target = Array.from(scope.querySelectorAll(selector))
    .find((btn) => btn.dataset.placeId === trigger.id);
  if (target) target.focus();
}

// Close the place card, clear pin/list selection, sync URL, and optionally restore focus.
function closePlaceCard(state, els, restoreFocus) {
  const trigger = state.lastTrigger;
  state.selectedId = null;
  state.lastTrigger = null;

  els.placeCard.hidden = true;
  els.placeCard.replaceChildren();
  els.mapStage.classList.remove('has-card');
  if (state.mapCtrl) state.mapCtrl.setSelected(null);
  syncSelectedList(els.resultsContainer, null);
  updateFilterUrl(state.categories, state.query, null);

  if (restoreFocus) restoreTriggerFocus(trigger, els);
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

// Show or clear the polite notice banner (e.g. unknown ?place= id).
function setNotice(noticeEl, message) {
  if (!noticeEl) return;
  noticeEl.textContent = message;
  noticeEl.hidden = !message;
}

// Collect DOM elements used by the City map page.
function getMapElements() {
  return {
    mapLayout: document.getElementById('map-layout'),
    mapStage: document.getElementById('map-stage'),
    mapContainer: document.getElementById('city-map'),
    placeCard: document.getElementById('place-card'),
    resultsContainer: document.getElementById('map-results'),
    searchInput: document.getElementById('map-search'),
    checkboxes: Array.from(document.querySelectorAll('.map-category__input')),
    viewButtons: Array.from(document.querySelectorAll('.map-view-toggle__btn')),
    locateBtn: document.getElementById('map-locate'),
    locationStatus: document.getElementById('map-location-status'),
    zoomInBtn: document.getElementById('map-zoom-in'),
    zoomOutBtn: document.getElementById('map-zoom-out'),
    zoomLabel: document.getElementById('map-zoom-label'),
    countEl: document.getElementById('map-count'),
    noticeEl: document.getElementById('map-notice'),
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
    closePlaceCard(state, els, false);
  }

  updateResultCount(els.countEl, entries.length, state.places.length);
  state.mapCtrl = renderCityMap(els.mapContainer, visiblePlaces, {
    onSelect: (place) => onSelect(place, 'pin'),
    selectedId: state.selectedId,
    userLocation: state.userLocation,
    zoom: ZOOM_LEVELS[state.zoomIndex],
  });
  renderResultsList(els.resultsContainer, entries, state.selectedId, onSelect, onReset);
}

// Bind the mobile Map / List toggle buttons (hidden from 768px via CSS).
function bindViewToggle(els) {
  els.viewButtons.forEach((btn) => btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    if (els.mapLayout) els.mapLayout.dataset.mobileView = view;
    els.viewButtons.forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.view === view));
    });
  }));
}

// Bind "+" and "−" zoom controls (1x, 1.5x, 2x) and sync disabled states.
function bindZoomControls(els, state) {
  const syncZoom = () => {
    const level = ZOOM_LEVELS[state.zoomIndex];
    if (state.mapCtrl) state.mapCtrl.setZoom(level);
    if (els.zoomLabel) els.zoomLabel.textContent = `${level}×`;
    if (els.zoomOutBtn) els.zoomOutBtn.disabled = state.zoomIndex === 0;
    if (els.zoomInBtn) els.zoomInBtn.disabled = state.zoomIndex === ZOOM_LEVELS.length - 1;
  };
  if (els.zoomInBtn) {
    els.zoomInBtn.addEventListener('click', () => {
      if (state.zoomIndex < ZOOM_LEVELS.length - 1) {
        state.zoomIndex += 1;
        syncZoom();
      }
    });
  }
  if (els.zoomOutBtn) {
    els.zoomOutBtn.addEventListener('click', () => {
      if (state.zoomIndex > 0) {
        state.zoomIndex -= 1;
        syncZoom();
      }
    });
  }
  syncZoom();
}

// Request browser geolocation, recalculate distances when inside bounds, or show fallback note.
function requestUserLocation(els, state, refresh, refreshCard) {
  const btn = els.locateBtn;
  const fallback = 'Your location is not available — distances are measured from the city centre';
  if (!navigator.geolocation) {
    els.locationStatus.textContent = fallback;
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Locating…';
  const finish = () => {
    btn.disabled = false;
    btn.textContent = 'Use my location';
  };

  navigator.geolocation.getCurrentPosition((pos) => {
    finish();
    const { latitude: lat, longitude: lng } = pos.coords;
    if (isInsideBounds(lat, lng, MAP.bounds)) {
      state.origin = { lat, lng };
      state.userLocation = { lat, lng };
      els.locationStatus.textContent = 'Showing distances from your current location.';
    } else {
      state.origin = MAP.centre;
      state.userLocation = null;
      els.locationStatus.textContent = 'You are outside the map area — distances are measured from the city centre.';
    }
    refresh();
    refreshCard();
  }, () => {
    finish();
    state.origin = MAP.centre;
    state.userLocation = null;
    els.locationStatus.textContent = fallback;
    refresh();
  }, GEO_OPTIONS);
}

// Bind category checkboxes, search input, and Escape key listeners.
function bindMapControls(els, state, refresh, onEscape) {
  els.checkboxes.forEach((cb) => cb.addEventListener('change', () => {
    if (cb.checked) state.categories.add(cb.value);
    else state.categories.delete(cb.value);
    updateFilterUrl(state.categories, state.query, state.selectedId);
    refresh();
  }));

  els.searchInput.addEventListener('input', () => {
    state.query = els.searchInput.value;
    updateFilterUrl(state.categories, state.query, state.selectedId);
    refresh();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !els.placeCard.hidden) onEscape();
  });
}

// Apply an initial ?place= query parameter once places.json finishes loading.
function applyInitialPlace(state, els, refresh, openSelected) {
  if (!state.initialPlace) {
    refresh();
    return;
  }

  const match = findPlaceByParam(state.places, state.initialPlace);
  if (!match) {
    setNotice(els.noticeEl, 'This place is not on the map');
    refresh();
    return;
  }

  state.categories.add(match.category);
  syncCheckboxes(els.checkboxes, state.categories);
  state.selectedId = match.id;
  refresh();
  openSelected(match, 'pin', false);
}

// Reset all category checkboxes and search input, sync URL, and focus search.
function resetAllFilters(state, els, refresh) {
  setNotice(els.noticeEl, '');
  state.categories = new Set(ALL_CATEGORIES);
  state.query = '';
  syncCheckboxes(els.checkboxes, state.categories);
  els.searchInput.value = '';
  updateFilterUrl(state.categories, state.query, state.selectedId);
  refresh();
  els.searchInput.focus();
}

// Select a place from a pin or list button, sync URL and UI, and open its card.
function selectPlace(state, els, place, source, onClose, moveFocus = true) {
  setNotice(els.noticeEl, '');
  state.selectedId = place.id;
  state.lastTrigger = { source, id: place.id };
  if (state.mapCtrl) state.mapCtrl.setSelected(place.id);
  syncSelectedList(els.resultsContainer, place.id);
  updateFilterUrl(state.categories, state.query, place.id);
  openPlaceCard(place, haversineMeters(state.origin, place), els, onClose, moveFocus);
}

// Initialise the City map page (Part D: filters, card, geolocation, view toggle, zoom).
function initMapPage() {
  const els = getMapElements();
  if (!els.mapContainer || !els.resultsContainer || !els.placeCard) return;

  const initial = getInitialParams();
  const state = {
    places: [], categories: initial.categories, query: initial.query,
    initialPlace: initial.placeId, origin: MAP.centre, userLocation: null,
    zoomIndex: 0, selectedId: null, lastTrigger: null, mapCtrl: null,
  };
  syncCheckboxes(els.checkboxes, state.categories);
  els.searchInput.value = state.query;

  const onClose = () => closePlaceCard(state, els, true);
  const openSelected = (place, src, moveFocus = true) => selectPlace(state, els, place, src, onClose, moveFocus);
  const refresh = () => {
    if (state.places.length > 0) renderFilteredMap(state, els, openSelected, onReset);
  };
  const refreshCard = () => {
    const active = state.places.find((p) => p.id === state.selectedId);
    if (active && !els.placeCard.hidden) openPlaceCard(active, haversineMeters(state.origin, active), els, onClose, false);
  };
  const onReset = () => resetAllFilters(state, els, refresh);

  bindMapControls(els, state, refresh, onClose);
  bindViewToggle(els);
  bindZoomControls(els, state);
  if (els.locateBtn) {
    els.locateBtn.addEventListener('click', () => requestUserLocation(els, state, refresh, refreshCard));
  }
  loadInto(els.mapContainer, 'places', (places) => {
    state.places = places;
    updateCategoryCounts(places);
    applyInitialPlace(state, els, refresh, openSelected);
  }, { emptyMessage: 'No places to show', loadingText: 'Loading city map…' });
}

initMapPage();
