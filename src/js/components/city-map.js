/* ==========================================================================
   City Map Component — Reusable static base map with accessible pin buttons.
   Positions pins linearly from lat/lng using MAP.bounds in config.js.

   Usage example (e.g. City map P4, small location maps in P8):
     import { renderCityMap, toPosition } from '../components/city-map.js';
     const mapCtrl = renderCityMap(containerEl, places, {
       onSelect: (place) => console.log(place.name),
       userLocation: { lat: 50.223, lng: 12.882 },
       zoom: 1,
     });
     mapCtrl.setSelected('mill-colonnade');
     mapCtrl.setZoom(1.5);
   ========================================================================== */

import { MAP } from '../config.js';

export const CATEGORY_META = {
  'colonnades-springs': { label: 'Colonnades & springs', glyph: 'S' },
  parking: { label: 'Parking', glyph: 'P' },
  viewpoints: { label: 'Viewpoints', glyph: 'V' },
  'tourist-info': { label: 'Tourist information', glyph: 'i' },
  museums: { label: 'Museums', glyph: 'M' },
};

// Clamp a numeric value cleanly inside [min, max].
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// Project geographic lat/lng linearly into CSS percentages within bounds.
export function toPosition(lat, lng, bounds = MAP.bounds) {
  const x = ((lng - bounds.west) / (bounds.east - bounds.west)) * 100;
  const y = ((bounds.north - lat) / (bounds.north - bounds.south)) * 100;
  return {
    left: `${clamp(x, 0, 100).toFixed(2)}%`,
    top: `${clamp(y, 0, 100).toFixed(2)}%`,
  };
}

// Build the LCP-optimised static base map <img> element (not lazy-loaded).
function createBaseMapImage() {
  const img = document.createElement('img');
  img.className = 'city-map__img';
  img.src = `${MAP.image}-1600.webp`;
  img.srcset = `${MAP.image}-800.webp 800w, ${MAP.image}-1600.webp 1600w`;
  img.sizes = '(min-width: 1280px) 75vw, 100vw';
  img.width = MAP.width;
  img.height = MAP.height;
  img.alt = 'Map of the Karlovy Vary city centre';
  img.setAttribute('fetchpriority', 'high');
  img.decoding = 'async';
  return img;
}

// Build one accessible, absolutely positioned pin button for a map place.
function createPinButton(place, bounds, isSelected) {
  const meta = CATEGORY_META[place.category] || { label: place.category, glyph: '•' };
  const pos = toPosition(place.lat, place.lng, bounds);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'city-map__pin';
  btn.dataset.placeId = place.id;
  btn.dataset.category = place.category;
  btn.style.left = pos.left;
  btn.style.top = pos.top;
  btn.setAttribute('aria-label', `${place.name}, ${meta.label}`);
  btn.setAttribute('aria-pressed', String(isSelected));

  const marker = document.createElement('span');
  marker.className = 'city-map__marker';
  marker.setAttribute('aria-hidden', 'true');
  marker.textContent = meta.glyph;

  const tooltip = document.createElement('span');
  tooltip.className = 'city-map__tooltip';
  tooltip.setAttribute('aria-hidden', 'true');
  tooltip.textContent = place.name;

  btn.append(marker, tooltip);
  return btn;
}

// Build a non-focusable decorative "You are here" marker for the user's location.
function createUserMarker(userLocation, bounds) {
  const pos = toPosition(userLocation.lat, userLocation.lng, bounds);
  const dot = document.createElement('span');
  dot.className = 'city-map__user';
  dot.style.left = pos.left;
  dot.style.top = pos.top;
  dot.setAttribute('aria-hidden', 'true');
  return dot;
}

// Sync aria-pressed across all pin buttons so only activeId is pressed.
function syncPressedPin(buttons, activeId) {
  buttons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.placeId === activeId));
  });
}

// Apply a zoom scale factor (1, 1.5, 2) by resizing the map frame width.
function applyZoom(frame, zoom) {
  frame.style.width = `${Math.round(zoom * 100)}%`;
}

// Build the focusable scrollable viewport region wrapping the map frame.
function createMapViewport() {
  const viewport = document.createElement('div');
  viewport.className = 'city-map-viewport';
  viewport.tabIndex = 0;
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', 'Interactive city map');
  return viewport;
}

// Render the scrollable map region, pins, optional user marker, and attribution.
export function renderCityMap(container, places, options = {}) {
  const {
    onSelect, selectedId = null, bounds = MAP.bounds,
    userLocation = null, zoom = 1,
  } = options;

  const viewport = createMapViewport();
  const frame = document.createElement('div');
  frame.className = 'city-map';
  applyZoom(frame, zoom);

  const pinsLayer = document.createElement('div');
  pinsLayer.className = 'city-map__pins';
  const buttons = places.map((place) => {
    const btn = createPinButton(place, bounds, place.id === selectedId);
    btn.addEventListener('click', () => {
      syncPressedPin(buttons, place.id);
      if (typeof onSelect === 'function') onSelect(place);
    });
    return btn;
  });

  pinsLayer.append(...buttons);
  if (userLocation) pinsLayer.append(createUserMarker(userLocation, bounds));

  const attribution = document.createElement('p');
  attribution.className = 'city-map__attribution';
  attribution.textContent = MAP.attribution;

  frame.append(createBaseMapImage(), pinsLayer, attribution);
  viewport.append(frame);
  container.replaceChildren(viewport);

  return {
    setSelected: (placeId) => syncPressedPin(buttons, placeId),
    setZoom: (nextZoom) => applyZoom(frame, nextZoom),
  };
}
