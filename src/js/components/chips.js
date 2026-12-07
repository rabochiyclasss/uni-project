/* ==========================================================================
   Filter Chips Component — Accessible single-select group of toggle buttons.

   Usage example (e.g. Sights P2, News P5):
     import { renderChips } from '../components/chips.js';
     const options = [
       { value: 'all', label: 'All' },
       { value: 'city', label: 'City' },
     ];
     renderChips(containerEl, options, 'all', (value) => applyFilter(value));
   ========================================================================== */

// Ensure the container exposes a labelled ARIA group landmark for toggle buttons.
function ensureGroupSemantics(container) {
  container.classList.add('chips');
  if (!container.hasAttribute('role')) {
    container.setAttribute('role', 'group');
  }
  if (!container.hasAttribute('aria-label') && !container.hasAttribute('aria-labelledby')) {
    container.setAttribute('aria-label', 'Filter options');
  }
}

// Update aria-pressed so exactly the selected button is marked pressed.
function setPressedChip(buttons, activeValue) {
  buttons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.value === activeValue));
  });
}

// Render a single-select toggle-button chip group inside container.
export function renderChips(container, options, selectedValue, onChange) {
  if (!container || !Array.isArray(options) || options.length === 0) return;

  ensureGroupSemantics(container);
  const validValues = new Set(options.map((opt) => opt.value));
  let current = validValues.has(selectedValue) ? selectedValue : options[0].value;

  const buttons = options.map((opt) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.dataset.value = opt.value;
    button.textContent = opt.label;
    button.setAttribute('aria-pressed', String(opt.value === current));
    return button;
  });

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const next = button.dataset.value;
      if (next === current) return;
      current = next;
      setPressedChip(buttons, current);
      if (typeof onChange === 'function') onChange(current);
    });
  });

  container.replaceChildren(...buttons);
}
