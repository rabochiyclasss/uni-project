/* ==========================================================================
   API Configuration — Single source of truth for all data endpoints (H3)

   HOW TO SWITCH TO A REAL BACKEND (next semester):
   1. Replace API_BASE_URL with the backend origin, e.g.:
      export const API_BASE_URL = 'https://api.karlovyvary-guide.example/';
   2. Update any relative paths in ENDPOINTS to match backend REST routes
      (e.g. sights: 'api/sights', news: 'api/news').
   3. Set USE_MOCK = false so api.post() sends real HTTP POST requests.
   ========================================================================== */

// Resolves to the site root from any page or subfolder.
export const API_BASE_URL = new URL('../', import.meta.url).href;

export const ENDPOINTS = {
  sights: 'data/sights.json',
  places: 'data/places.json',
  news: 'data/news.json',
  events: 'data/events.json',
  infoPoints: 'data/info-points.json',
  contact: 'api/contact',
};

export const USE_MOCK = true;
export const MOCK_FAIL = false;
export const MOCK_DELAY_MS = 600;
export const REQUEST_TIMEOUT_MS = 8000;

// Planned production domain and site name (canonical, Open Graph, JSON-LD).
export const SITE = {
  url: 'https://karlovyvary-guide.example/',
  name: 'Karlovy Vary',
};

// External services (hand-off links, not data APIs). Change here to switch provider.
export const EXTERNAL = {
  directions: (lat, lng) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
};

// City map (P4). Static OpenStreetMap export; next semester a map provider replaces this block.
export const MAP = {
  image: 'assets/map/kv-centre',                  // + '-800.webp' / '-1600.webp'
  width: 1600,
  height: 736,                                     // size of kv-centre-1600.webp
  bounds: { north: 50.2340, south: 50.2125, west: 12.8340, east: 12.9070 },
  centre: { lat: 50.22284, lng: 12.88396 },        // Hot Spring Colonnade — distances when location is off
  attribution: '© OpenStreetMap contributors',
};