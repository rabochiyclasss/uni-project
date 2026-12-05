import { api } from './api.js';

// Render a visible loading indicator and mark the container as busy for assistive tech.
export function showLoading(container, text = 'Loading…') {
  container.setAttribute('aria-busy', 'true');

  const status = document.createElement('p');
  status.className = 'state state--loading';
  status.setAttribute('role', 'status');
  status.textContent = text;

  container.replaceChildren(status);
}

// Render an announced error alert with an optional "Try again" retry button.
export function showError(container, message, onRetry) {
  container.removeAttribute('aria-busy');

  const box = document.createElement('div');
  box.className = 'state state--error';
  box.setAttribute('role', 'alert');

  const text = document.createElement('p');
  text.className = 'state__message';
  text.textContent = message;
  box.append(text);

  if (typeof onRetry === 'function') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'state__retry';
    button.textContent = 'Try again';
    button.addEventListener('click', onRetry);
    box.append(button);
  }

  container.replaceChildren(box);
}

// Render an accessible empty-state message when a dataset contains no items.
export function showEmpty(container, message = 'No items to show.') {
  container.removeAttribute('aria-busy');

  const empty = document.createElement('p');
  empty.className = 'state state--empty';
  empty.setAttribute('role', 'status');
  empty.textContent = message;

  container.replaceChildren(empty);
}

// Load data by config key into a container, handling loading, empty, and retryable error states.
export async function loadInto(container, key, render, options = {}) {
  const {
    emptyMessage = 'No items to show.',
    loadingText = 'Loading…',
  } = options;

  showLoading(container, loadingText);

  try {
    const data = await api.get(key);
    const items = Array.isArray(data && data.items) ? data.items : [];

    if (items.length === 0) {
      showEmpty(container, emptyMessage);
      return;
    }

    container.replaceChildren();
    render(items, container);
  } catch (error) {
    const message = error instanceof Error
      ? error.message
      : 'Something went wrong while loading data.';
    showError(container, message, () => loadInto(container, key, render, options));
  } finally {
    container.removeAttribute('aria-busy');
  }
}
