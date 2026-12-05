import { initNav } from './components/nav.js';
import { initFooter } from './components/footer.js';

// Initialise shared page-template components once the DOM is ready.
function init() {
  initNav();
  initFooter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
