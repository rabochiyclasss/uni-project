import { api } from '../js/api.js';
import {
  loadInto,
  showLoading,
  showEmpty,
  showError,
} from '../js/ui-states.js';

// Render a simple unordered list of items into a container.
function renderSampleItems(items, container) {
  const list = document.createElement('ul');
  list.className = 'stack stack--sm';

  items.forEach((item) => {
    const li = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = item.name;
    li.append(title, ` — ${item.shortText}`);
    list.append(li);
  });

  container.replaceChildren(list);
}

// Run a dev-only getUrl() request and display loading, data, empty, or error state.
async function loadFromDevUrl(container, url, emptyMessage) {
  showLoading(container, 'Loading dev fixture…');

  try {
    const data = await api.getUrl(url);
    const items = Array.isArray(data && data.items) ? data.items : [];

    if (items.length === 0) {
      showEmpty(container, emptyMessage);
      return;
    }

    renderSampleItems(items, container);
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Could not load fixture.';
    showError(container, msg, () => loadFromDevUrl(container, url, emptyMessage));
  } finally {
    container.removeAttribute('aria-busy');
  }
}

// Render the mock POST result or error into the feedback container.
function renderPostResult(output, text, isError) {
  const box = document.createElement('p');
  box.className = isError ? 'state state--error' : 'state state--success';
  box.setAttribute('role', isError ? 'alert' : 'status');
  box.textContent = text;
  output.replaceChildren(box);
}

// Send a mock contact payload via api.post() and display the response.
async function handleMockPost(button, output) {
  button.disabled = true;
  button.textContent = 'Sending…';
  showLoading(output, 'Sending mock request…');

  try {
    const result = await api.post('contact', { name: 'Test' });
    renderPostResult(output, `Success: ${JSON.stringify(result)}`, false);
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Mock POST failed.';
    renderPostResult(output, `Error: ${msg}`, true);
  } finally {
    output.removeAttribute('aria-busy');
    button.disabled = false;
    button.textContent = 'Send mock form';
  }
}

// Initialise all four developer test sections on the API test page.
function initApiTest() {
  const errorBox = document.getElementById('test-error');
  const successBox = document.getElementById('test-success');
  const emptyBox = document.getElementById('test-empty');
  const postBtn = document.getElementById('mock-post-btn');
  const postOut = document.getElementById('mock-post-output');

  if (errorBox) {
    loadInto(errorBox, 'sights', renderSampleItems, {
      emptyMessage: 'No sights to show.',
      loadingText: 'Loading sights…',
    });
  }

  if (successBox) {
    loadFromDevUrl(successBox, './sample.json', 'No sample items found.');
  }

  if (emptyBox) {
    loadFromDevUrl(emptyBox, './empty.json', 'No items in empty.json (empty state verified).');
  }

  if (postBtn && postOut) {
    postBtn.addEventListener('click', () => handleMockPost(postBtn, postOut));
  }
}

initApiTest();
