const TABLET_QUERY = '(min-width: 768px)';

// Open and lock a footer <details> group on >= 768px, or make it collapsible on mobile.
function syncFooterGroup(details, isWide) {
  const summary = details.querySelector('summary');
  details.open = isWide;

  if (!summary) return;
  if (isWide) {
    summary.setAttribute('tabindex', '-1');
  } else {
    summary.removeAttribute('tabindex');
  }
}

// Prevent collapsing footer columns on tablet and desktop viewports.
function preventWideToggle(event, wideMedia) {
  if (wideMedia.matches) {
    event.preventDefault();
  }
}

// Initialise responsive behaviour for all footer <details> link columns.
export function initFooter() {
  const groups = document.querySelectorAll('.site-footer .footer-group');
  if (groups.length === 0) return;

  const wideMedia = window.matchMedia(TABLET_QUERY);
  const syncAll = () => {
    groups.forEach((details) => syncFooterGroup(details, wideMedia.matches));
  };

  groups.forEach((details) => {
    const summary = details.querySelector('summary');
    if (summary) {
      summary.addEventListener('click', (event) => preventWideToggle(event, wideMedia));
    }
  });

  syncAll();
  wideMedia.addEventListener('change', syncAll);
}
