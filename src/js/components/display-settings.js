/* ==========================================================================
   Display settings — text size (A− / A / A+) and high contrast (P13)

   How to use:
   - Load this file as a classic script in <head>, after the stylesheets and
     before js/main.js:  <script src="js/components/display-settings.js"></script>
     It is not a module on purpose: modules run after the page is parsed, but
     this file must run before the first paint, so a saved choice is applied
     without a flash of the default text size or colours.
   - Text size buttons:  <button type="button" data-text-size="small|normal|large"
     aria-pressed="false">…</button>
   - High contrast toggle:  <button type="button" data-contrast-toggle
     aria-pressed="false">High contrast</button>
   A page can have several button sets (utility bar, accessibility page); all
   stay in sync. The choice is saved in localStorage and set on <html> as
   data-text-size and data-contrast (see tokens.css, display-settings.css).
   ========================================================================== */

(() => {
  const root = document.documentElement;
  const SIZE_KEY = 'kv-text-size';
  const CONTRAST_KEY = 'kv-contrast';
  const SIZES = ['small', 'normal', 'large'];

  // Reads a saved value; storage can be blocked (private mode, browser settings).
  function readSetting(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  // Saves a value; if storage is blocked the choice lasts until the next page load.
  function saveSetting(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // Nothing else to do: the setting is still applied on this page.
    }
  }

  // Sets the text size on <html>; "normal" (100 %) removes the attribute.
  function applyTextSize(size) {
    if (size === 'small' || size === 'large') {
      root.setAttribute('data-text-size', size);
    } else {
      root.removeAttribute('data-text-size');
    }
  }

  // Switches the high-contrast token set from tokens.css on or off.
  function applyContrast(isHigh) {
    if (isHigh) {
      root.setAttribute('data-contrast', 'high');
    } else {
      root.removeAttribute('data-contrast');
    }
  }

  // Applies the saved choices; unknown or missing values mean the defaults.
  function applySaved() {
    const size = readSetting(SIZE_KEY);
    applyTextSize(SIZES.includes(size) ? size : 'normal');
    applyContrast(readSetting(CONTRAST_KEY) === 'high');
  }

  // Updates aria-pressed on every text-size and contrast button of the page.
  function syncButtons() {
    const size = root.getAttribute('data-text-size') || 'normal';
    const isHigh = root.getAttribute('data-contrast') === 'high';

    document.querySelectorAll('button[data-text-size]').forEach((button) => {
      const isCurrent = button.getAttribute('data-text-size') === size;
      button.setAttribute('aria-pressed', String(isCurrent));
    });
    document.querySelectorAll('button[data-contrast-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(isHigh));
    });
  }

  // Handles a click on any text-size or contrast button (one listener for all sets).
  function handleClick(event) {
    const sizeButton = event.target.closest('button[data-text-size]');
    const contrastButton = event.target.closest('button[data-contrast-toggle]');

    if (sizeButton) {
      const size = sizeButton.getAttribute('data-text-size');
      applyTextSize(size);
      saveSetting(SIZE_KEY, size);
    } else if (contrastButton) {
      const isHigh = root.getAttribute('data-contrast') !== 'high';
      applyContrast(isHigh);
      saveSetting(CONTRAST_KEY, isHigh ? 'high' : 'normal');
    } else {
      return;
    }
    syncButtons();
  }

  // Keeps other open tabs of the site in step when a setting changes there.
  function handleStorage(event) {
    if (event.key === SIZE_KEY || event.key === CONTRAST_KEY) {
      applySaved();
      syncButtons();
    }
  }

  applySaved();
  window.addEventListener('storage', handleStorage);
  document.addEventListener('click', handleClick);
  document.addEventListener('DOMContentLoaded', syncButtons);
})();
