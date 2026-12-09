import { loadInto } from '../ui-states.js';
import { renderCityMap, CATEGORY_META } from '../components/city-map.js';

// Announce the selected pin in the polite live region (place card comes in part C).
function announceSelection(statusEl, place) {
  if (!statusEl) return;
  const meta = CATEGORY_META[place.category];
  const label = meta ? meta.label : place.category;
  statusEl.textContent = `Selected: ${place.name}, ${label}.`;
}

// Initialise the City map page (Part A: load places and render base map + pins).
function initMapPage() {
  const container = document.getElementById('city-map');
  const statusEl = document.getElementById('map-selection-status');
  if (!container) return;

  loadInto(
    container,
    'places',
    (places) => {
      renderCityMap(container, places, {
        onSelect: (place) => announceSelection(statusEl, place),
      });
    },
    { emptyMessage: 'No places to show', loadingText: 'Loading city map…' }
  );
}

initMapPage();
