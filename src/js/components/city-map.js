/* ==========================================================================
   City Map Component — Reusable static base map with cover sizing & pins.
   Sizes an inner box to cover its viewport without distorting pin positions.

   Usage example (e.g. City map P4, small location maps in P8):
     import { renderCityMap, toPosition } from '../components/city-map.js';
     const mapCtrl = renderCityMap(containerEl, places, {
       onSelect: (place) => console.log(place.name),
     });
     mapCtrl.setZoom(1.5);
     mapCtrl.setPlaces(filteredPlaces, { selectedId, userLocation });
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

// Build the focusable scrollable viewport region wrapping the inner map box.
function createMapViewport() {
  const viewport = document.createElement('div');
  viewport.className = 'city-map-viewport';
  viewport.tabIndex = 0;
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', 'Interactive city map');
  return viewport;
}

// Sync aria-pressed across all pin buttons so only activeId is pressed.
function syncPressedPin(buttons, activeId) {
  buttons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.placeId === activeId));
  });
}

// Size the inner map box to cover its viewport without distorting pin coordinates.
function sizeCoverFrame(viewport, frame, zoom, preserveCenter) {
  const areaW = viewport.clientWidth;
  const areaH = viewport.clientHeight;
  if (areaW === 0 || areaH === 0) return false;

  const prevW = frame.offsetWidth || areaW;
  const prevH = frame.offsetHeight || areaH;
  const cxRatio = (viewport.scrollLeft + areaW / 2) / prevW;
  const cyRatio = (viewport.scrollTop + areaH / 2) / prevH;

  const ratio = MAP.width / MAP.height;
  const boxW = Math.round(Math.max(areaW, areaH * ratio) * zoom);
  const boxH = Math.round(boxW / ratio);
  frame.style.width = `${boxW}px`;
  frame.style.height = `${boxH}px`;

  if (preserveCenter) {
    viewport.scrollLeft = Math.max(0, Math.round(cxRatio * boxW - areaW / 2));
    viewport.scrollTop = Math.max(0, Math.round(cyRatio * boxH - areaH / 2));
  }
  return true;
}

// Scroll the viewport so the given lat/lng sits in the centre of the visible area.
function scrollToCoords(viewport, frame, lat, lng, bounds) {
  const pos = toPosition(lat, lng, bounds);
  const targetX = (parseFloat(pos.left) / 100) * frame.offsetWidth;
  const targetY = (parseFloat(pos.top) / 100) * frame.offsetHeight;
  viewport.scrollLeft = Math.max(0, Math.round(targetX - viewport.clientWidth / 2));
  viewport.scrollTop = Math.max(0, Math.round(targetY - viewport.clientHeight / 2));
}

// Populate the pins layer with place buttons and an optional user location dot.
function mountPins(pinsLayer, places, opts) {
  const buttons = places.map((place) => {
    const btn = createPinButton(place, opts.bounds, place.id === opts.selectedId);
    btn.addEventListener('click', () => {
      syncPressedPin(buttons, place.id);
      if (typeof opts.onSelect === 'function') opts.onSelect(place);
    });
    return btn;
  });

  pinsLayer.replaceChildren(...buttons);
  if (opts.userLocation) {
    pinsLayer.append(createUserMarker(opts.userLocation, opts.bounds));
  }
  return buttons;
}

// Build the OpenStreetMap attribution element for the map corner.
function createAttribution() {
  const attribution = document.createElement('p');
  attribution.className = 'city-map__attribution';
  attribution.textContent = MAP.attribution;
  return attribution;
}

// Render the cover-sized map, pins, and attribution; return a controller API.
export function renderCityMap(container, places, options = {}) {
  const bounds = options.bounds || MAP.bounds;
  let zoom = options.zoom || 1;
  let onSelect = options.onSelect;
  const viewport = createMapViewport();
  const frame = document.createElement('div');
  frame.className = 'city-map';
  const pinsLayer = document.createElement('div');
  pinsLayer.className = 'city-map__pins';
  let buttons = mountPins(pinsLayer, places, {
    bounds, selectedId: options.selectedId || null,
    userLocation: options.userLocation || null, onSelect,
  });

  frame.append(createBaseMapImage(), pinsLayer);
  viewport.append(frame);
  container.replaceChildren(viewport, createAttribution());
  if (sizeCoverFrame(viewport, frame, zoom, false)) {
    scrollToCoords(viewport, frame, MAP.centre.lat, MAP.centre.lng, bounds);
  }

  return {
    getFrame: () => frame,
    getViewport: () => viewport,
    setSelected: (id) => syncPressedPin(buttons, id),
    setZoom: (z) => { zoom = z; sizeCoverFrame(viewport, frame, zoom, true); },
    centerOn: (lat, lng) => scrollToCoords(viewport, frame, lat, lng, bounds),
    updateSize: (recenter = false) => {
      if (sizeCoverFrame(viewport, frame, zoom, !recenter) && recenter) {
        scrollToCoords(viewport, frame, MAP.centre.lat, MAP.centre.lng, bounds);
      }
    },
    setPlaces: (next, nextOpts = {}) => {
      if (nextOpts.onSelect) onSelect = nextOpts.onSelect;
      buttons = mountPins(pinsLayer, next, { bounds, onSelect, ...nextOpts });
    },
  };
}
