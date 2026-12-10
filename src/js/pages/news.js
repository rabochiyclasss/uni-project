import { loadInto, showEmpty } from '../ui-states.js';
import { renderChips } from '../components/chips.js';
import { renderNewsCard } from '../components/news-card.js';

const PAGE_SIZE = 6;
const WIDE_QUERY = '(min-width: 768px)';

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'city', label: 'City' },
  { value: 'festivals', label: 'Festivals' },
  { value: 'culture', label: 'Culture' },
  { value: 'travel-tips', label: 'Travel tips' },
  { value: 'spa-wellness', label: 'Spa & wellness' },
];

const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.value));

// Read ?category= from the URL, defaulting to 'all' if missing or unknown.
function getInitialCategory() {
  const param = new URLSearchParams(window.location.search).get('category');
  return param && VALID_CATEGORIES.has(param) ? param : 'all';
}

// Sync the selected category into the URL query string without reloading.
function updateCategoryUrl(category) {
  const url = new URL(window.location.href);
  if (category === 'all') {
    url.searchParams.delete('category');
  } else {
    url.searchParams.set('category', category);
  }
  window.history.replaceState(null, '', url);
}

// Filter articles by active category and case-insensitive search term (title or excerpt).
function filterArticles(articles, category, query) {
  const term = query.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesCat = category === 'all' || article.category === category;
    if (!matchesCat) return false;
    if (!term) return true;
    const haystack = `${article.title} ${article.excerpt}`.toLowerCase();
    return haystack.includes(term);
  });
}

// Announce the current result count inside the polite live region.
function updateCount(countEl, shown, total) {
  if (!countEl) return;
  const noun = total === 1 ? 'article' : 'articles';
  countEl.textContent = `Showing ${shown} of ${total} ${noun}`;
}

// Create one accessible button for the desktop/tablet numbered pagination bar.
function createPageButton(label, onClick, { current = false, disabled = false, ariaLabel = '' } = {}) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'pagination__btn';
  button.textContent = label;
  button.disabled = disabled;
  if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
  if (current) button.setAttribute('aria-current', 'page');
  button.addEventListener('click', onClick);
  return button;
}

// Render numbered pagination (<nav aria-label="Pagination">) from 768px upwards.
function renderPaginationNav(container, page, totalPages, onPageChange) {
  if (totalPages <= 1) {
    container.replaceChildren();
    return;
  }

  const nav = document.createElement('nav');
  nav.className = 'pagination';
  nav.setAttribute('aria-label', 'Pagination');

  nav.append(createPageButton('← Previous', () => onPageChange(page - 1), {
    disabled: page <= 1,
    ariaLabel: 'Previous page',
  }));

  for (let p = 1; p <= totalPages; p += 1) {
    nav.append(createPageButton(String(p), () => onPageChange(p), {
      current: p === page,
      ariaLabel: `Page ${p}`,
    }));
  }

  nav.append(createPageButton('Next →', () => onPageChange(page + 1), {
    disabled: page >= totalPages,
    ariaLabel: 'Next page',
  }));

  container.replaceChildren(nav);
}

// Render the mobile "Load more" button when additional articles remain.
function renderLoadMore(container, visibleCount, totalCount, onLoadMore) {
  if (visibleCount >= totalCount) {
    container.replaceChildren();
    return;
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'news-load-more';
  button.textContent = 'Load more';
  button.addEventListener('click', onLoadMore);
  container.replaceChildren(button);
}

// Build and mount the featured <ul> (when shown) and the article card grid <ul>.
function renderNewsLists(resultsEl, featured, visibleList) {
  const fragment = document.createDocumentFragment();
  if (featured) {
    const featuredUl = document.createElement('ul');
    featuredUl.className = 'news-featured';
    featuredUl.append(renderNewsCard(featured, { headingLevel: 3, featured: true }));
    fragment.append(featuredUl);
  }

  const gridUl = document.createElement('ul');
  gridUl.className = 'news-grid';
  visibleList.forEach((article, index) => {
    const priority = !featured && index === 0;
    gridUl.append(renderNewsCard(article, { headingLevel: 3, priority }));
  });
  fragment.append(gridUl);
  resultsEl.replaceChildren(fragment);
}

// Compute filtered slice, render cards, update live count, and render pagination.
function renderNewsView(state, els, isWide, onPageChange, onLoadMore) {
  const matched = filterArticles(state.allArticles, state.category, state.query);
  if (matched.length === 0) {
    updateCount(els.count, 0, state.allArticles.length);
    showEmpty(els.results, 'No articles found');
    els.pagination.replaceChildren();
    return;
  }

  const canFeature = state.category === 'all' && state.query.trim() === '';
  const featured = canFeature ? matched.find((item) => item.featured) : null;
  const listItems = featured ? matched.filter((item) => item.id !== featured.id) : matched;
  const totalPages = Math.max(1, Math.ceil(listItems.length / PAGE_SIZE));
  state.page = Math.min(state.page, totalPages);

  const featuredHere = featured && (!isWide || state.page === 1) ? featured : null;
  const start = isWide ? (state.page - 1) * PAGE_SIZE : 0;
  const visibleList = listItems.slice(start, state.page * PAGE_SIZE);

  renderNewsLists(els.results, featuredHere, visibleList);
  updateCount(els.count, visibleList.length + (featuredHere ? 1 : 0), matched.length);

  if (isWide) {
    renderPaginationNav(els.pagination, state.page, totalPages, onPageChange);
  } else {
    renderLoadMore(els.pagination, visibleList.length, listItems.length, onLoadMore);
  }
}

// Bind search form submission and input clearing to filter state updates.
function bindSearchForm(formEl, inputEl, onSearch) {
  if (!formEl || !inputEl) return;

  formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    onSearch(inputEl.value);
  });

  inputEl.addEventListener('search', () => {
    if (inputEl.value === '') onSearch('');
  });
}

// Collect the DOM elements used by the News list page.
function getNewsElements() {
  return {
    filters: document.getElementById('news-filters'),
    searchForm: document.getElementById('news-search-form'),
    searchInput: document.getElementById('news-search-input'),
    listHeading: document.getElementById('news-list-heading'),
    count: document.getElementById('news-count'),
    results: document.getElementById('news-results'),
    pagination: document.getElementById('news-pagination'),
  };
}

// Initialise the News list page: chips, search, responsive pagination, and data load.
function initNewsPage() {
  const els = getNewsElements();
  if (!els.results) return;

  const wideMedia = window.matchMedia(WIDE_QUERY);
  const state = { allArticles: [], category: getInitialCategory(), query: '', page: 1 };
  const refresh = () => {
    if (state.allArticles.length > 0) {
      renderNewsView(state, els, wideMedia.matches, onPageChange, onLoadMore);
    }
  };
  const onPageChange = (nextPage) => {
    state.page = nextPage;
    refresh();
    if (els.listHeading) els.listHeading.focus();
  };
  const onLoadMore = () => {
    state.page += 1;
    refresh();
  };

  renderChips(els.filters, CATEGORIES, state.category, (nextCat) => {
    state.category = nextCat;
    state.page = 1;
    updateCategoryUrl(nextCat);
    refresh();
  });
  bindSearchForm(els.searchForm, els.searchInput, (term) => {
    state.query = term;
    state.page = 1;
    refresh();
  });
  wideMedia.addEventListener('change', refresh);

  loadInto(els.results, 'news', (items) => {
    state.allArticles = [...items].sort((a, b) => b.date.localeCompare(a.date));
    refresh();
  }, { emptyMessage: 'No articles found' });
}

initNewsPage();
