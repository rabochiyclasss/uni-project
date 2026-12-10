import { loadInto, showEmpty } from '../ui-states.js';
import { renderSightCard } from '../components/sight-card.js';
import { renderChips } from '../components/chips.js';
import { afterImage } from '../components/after-image.js';

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'colonnades-springs', label: 'Colonnades & springs' },
  { value: 'museums', label: 'Museums' },
  { value: 'viewpoints', label: 'Viewpoints' },
];

const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.value));

// Read ?category= from the current URL, falling back to 'all' if missing or unknown.
function getInitialCategory() {
  const param = new URLSearchParams(window.location.search).get('category');
  return param && VALID_CATEGORIES.has(param) ? param : 'all';
}

// Sync the selected category into the URL query string without reloading the page.
function updateCategoryUrl(category) {
  const url = new URL(window.location.href);
  if (category === 'all') {
    url.searchParams.delete('category');
  } else {
    url.searchParams.set('category', category);
  }
  window.history.replaceState(null, '', url);
}

// Update the polite live-region count ("Showing X of Y sights").
function updateCount(countEl, shown, total) {
  if (!countEl) return;
  const noun = total === 1 ? 'sight' : 'sights';
  countEl.textContent = `Showing ${shown} of ${total} ${noun}`;
}

// Fill the grid; on the first load the other cards wait for the first photo (LCP image).
function fillGrid(grid, sights, isFirstLoad) {
  const cards = sights.map((sight, index) => (
    renderSightCard(sight, { headingLevel: 2, priority: index === 0 })
  ));
  if (!isFirstLoad) {
    grid.append(...cards);
    return;
  }
  grid.append(cards[0]);
  afterImage(cards[0].querySelector('img'), () => grid.append(...cards.slice(1)));
}

// Filter sights by category and render the <ul> card grid or empty state.
function renderFilteredSights(listContainer, countEl, allSights, category, isFirstLoad = false) {
  const filtered = category === 'all'
    ? allSights
    : allSights.filter((sight) => sight.category === category);

  updateCount(countEl, filtered.length, allSights.length);

  if (filtered.length === 0) {
    showEmpty(listContainer, 'No sights to show');
    return;
  }

  const grid = document.createElement('ul');
  grid.className = 'sights-grid';
  listContainer.replaceChildren(grid);
  fillGrid(grid, filtered, isFirstLoad);
}

// Initialise the Sights list page: category chips, URL sync, and data loading.
function initSightsPage() {
  const filtersEl = document.getElementById('sights-filters');
  const countEl = document.getElementById('sights-count');
  const listContainer = document.getElementById('sights-results');
  if (!listContainer) return;

  let activeCategory = getInitialCategory();
  let allSights = [];

  const handleCategoryChange = (nextCategory) => {
    activeCategory = nextCategory;
    updateCategoryUrl(activeCategory);
    if (allSights.length > 0) {
      renderFilteredSights(listContainer, countEl, allSights, activeCategory);
    }
  };

  renderChips(filtersEl, CATEGORIES, activeCategory, handleCategoryChange);

  loadInto(
    listContainer,
    'sights',
    (items) => {
      allSights = items;
      renderFilteredSights(listContainer, countEl, allSights, activeCategory, true);
    },
    { emptyMessage: 'No sights to show' }
  );
}

initSightsPage();
