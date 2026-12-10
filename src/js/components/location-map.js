/* ==========================================================================
   Location Map Component — the city map with one fixed pin for a single place.
   The pin is only a picture; the name of the place is in the label of the map.

   Usage example (Event detail P8, Tourist info centre P9):
     import { renderLocationMap } from '../components/location-map.js';
     renderLocationMap(slotEl, {
       id: 'a', name: 'Venue', category: 'tourist-info', lat: 50.22, lng: 12.88,
     }, 'Map with a pin at Venue', 1.5);   // zoom is optional, 1 = the whole map height
   The page also needs css/components/city-map.css and a slot with a height.
   ========================================================================== */

import { renderCityMap } from './city-map.js';

// Draw the map with one pin and keep the pin in view whenever the slot changes its size.
export function renderLocationMap(slot, place, label, zoom = 1) {
  const map = renderCityMap(slot, [place], { selectedId: place.id, zoom });
  map.getViewport().setAttribute('aria-label', label);
  map.getFrame().querySelector('.city-map__pins').inert = true;
  new ResizeObserver(() => {
    map.updateSize();
    map.centerOn(place.lat, place.lng);
  }).observe(slot);
}
