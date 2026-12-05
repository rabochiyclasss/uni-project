const TABLET_QUERY = '(min-width: 768px)';
const DESKTOP_QUERY = '(min-width: 1280px)';

// Open or close the mobile main navigation panel and sync aria-expanded.
function setNavState(isOpen, els) {
  if (!els.menuBtn || !els.navPanel) return;
  els.menuBtn.setAttribute('aria-expanded', String(isOpen));
  els.navPanel.classList.toggle('is-open', isOpen);
  if (els.headerMain) {
    els.headerMain.classList.toggle('is-nav-open', isOpen);
  }
}

// Open or close the search disclosure form and sync aria-expanded.
function setSearchState(isOpen, els) {
  if (!els.searchBtn || !els.searchForm) return;
  els.searchBtn.setAttribute('aria-expanded', String(isOpen));
  els.searchForm.classList.toggle('is-open', isOpen);
  if (isOpen && els.searchInput) {
    els.searchInput.focus();
  }
}

// Close whichever header disclosure is open on Escape and restore focus.
function handleEscape(event, els) {
  if (event.key !== 'Escape') return;

  if (els.menuBtn && els.menuBtn.getAttribute('aria-expanded') === 'true') {
    setNavState(false, els);
    els.menuBtn.focus();
    return;
  }

  if (els.searchBtn && els.searchBtn.getAttribute('aria-expanded') === 'true') {
    setSearchState(false, els);
    els.searchBtn.focus();
  }
}

// Reset mobile disclosure state when resizing up past the layout breakpoints.
function bindViewportSync(els) {
  const tabletMedia = window.matchMedia(TABLET_QUERY);
  const desktopMedia = window.matchMedia(DESKTOP_QUERY);

  tabletMedia.addEventListener('change', (event) => {
    if (event.matches) setNavState(false, els);
  });

  desktopMedia.addEventListener('change', (event) => {
    if (event.matches) setSearchState(false, els);
  });
}

// Initialise the mobile navigation menu and search disclosure controls.
export function initNav() {
  const els = {
    headerMain: document.querySelector('.header-main'),
    menuBtn: document.getElementById('menu-toggle'),
    navPanel: document.getElementById('main-nav-panel'),
    searchBtn: document.getElementById('search-toggle'),
    searchForm: document.getElementById('header-search'),
    searchInput: document.getElementById('header-search-input'),
  };

  if (els.menuBtn && els.navPanel) {
    els.menuBtn.addEventListener('click', () => {
      const nextOpen = els.menuBtn.getAttribute('aria-expanded') !== 'true';
      if (nextOpen) setSearchState(false, els);
      setNavState(nextOpen, els);
    });
  }

  if (els.searchBtn && els.searchForm) {
    els.searchBtn.addEventListener('click', () => {
      const nextOpen = els.searchBtn.getAttribute('aria-expanded') !== 'true';
      if (nextOpen) setNavState(false, els);
      setSearchState(nextOpen, els);
    });
  }

  document.addEventListener('keydown', (event) => handleEscape(event, els));
  bindViewportSync(els);
}
