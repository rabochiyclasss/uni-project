import {
  API_BASE_URL,
  ENDPOINTS,
  USE_MOCK,
  MOCK_FAIL,
  MOCK_DELAY_MS,
  REQUEST_TIMEOUT_MS,
} from './config.js';

// Resolve an endpoint key to a full URL or throw if the key is unknown.
function resolveEndpoint(key) {
  if (!Object.prototype.hasOwnProperty.call(ENDPOINTS, key)) {
    throw new Error(`Unknown API endpoint key: "${key}".`);
  }
  return new URL(ENDPOINTS[key], API_BASE_URL).href;
}

// Wait for a given number of milliseconds (used to simulate latency in mock mode).
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// Perform fetch() with an AbortController timeout and readable network errors.
async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(`Request timed out after ${REQUEST_TIMEOUT_MS} ms.`);
    }
    throw new Error('Network error: unable to reach the server.');
  } finally {
    clearTimeout(timerId);
  }
}

// Validate HTTP status and parse the response body as JSON.
async function parseJsonResponse(response) {
  if (!response.ok) {
    const label = response.statusText ? ` ${response.statusText}` : '';
    throw new Error(`Request failed (${response.status}${label}).`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error('Received invalid JSON from the server.');
  }
}

// Fetch and parse JSON directly from a given URL (helper for dev/tests).
export async function getUrl(url) {
  const response = await fetchWithTimeout(url, {
    headers: { Accept: 'application/json' },
  });
  return parseJsonResponse(response);
}

// Load a JSON dataset by its config endpoint key (returns { items: [...] }).
export async function get(key) {
  const url = resolveEndpoint(key);
  return getUrl(url);
}

// Send JSON data to an endpoint key (simulated in mock mode, real POST otherwise).
export async function post(key, data) {
  const url = resolveEndpoint(key);
  const payload = JSON.stringify(data);

  if (USE_MOCK) {
    console.info(`[api.post mock] ${key}:`, payload);
    await delay(MOCK_DELAY_MS);
    if (MOCK_FAIL) {
      throw new Error('Could not send your message (simulated mock failure).');
    }
    return { ok: true, id: `mock-${Date.now()}` };
  }

  const response = await fetchWithTimeout(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: payload,
  });
  return parseJsonResponse(response);
}

export const api = { get, getUrl, post };
