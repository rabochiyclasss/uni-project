/* ==========================================================================
   Accordion Component — ARIA APG "Accordion" pattern (button in a heading).
   Each heading holds a <button aria-expanded aria-controls>; its panel is a
   labelled region that is shown or hidden with the `hidden` attribute.

   Usage example (e.g. Sight detail P3, Tourist info centre P9):
     import { renderAccordion } from '../components/accordion.js';
     renderAccordion(containerEl, [
       { id: 'history', title: 'History', content: 'Text…' },
       { id: 'tips', title: 'Tips', content: ['Paragraph 1', 'Paragraph 2'] },
     ], { headingLevel: 2, idPrefix: 'sight', openFirst: true });
   `content` is a string, an array of strings (one <p> each) or a DOM node.
   ========================================================================== */

// Show or hide one panel and keep the button's aria-expanded in sync.
function setExpanded(button, panel, isOpen) {
  button.setAttribute('aria-expanded', String(isOpen));
  panel.hidden = !isOpen;
}

// Fill a panel with paragraphs (string or array of strings) or a ready DOM node.
function fillPanel(panel, content) {
  if (content instanceof Node) {
    panel.append(content);
    return;
  }
  const paragraphs = Array.isArray(content) ? content : [content];
  paragraphs.filter(Boolean).forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    panel.append(p);
  });
}

// Build the heading with its toggle button (title text plus a decorative +/− icon).
function createTrigger(section, ids, level) {
  const heading = document.createElement(`h${level}`);
  heading.className = 'accordion__heading';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'accordion__trigger';
  button.id = ids.button;
  button.setAttribute('aria-controls', ids.panel);

  const title = document.createElement('span');
  title.className = 'accordion__title';
  title.textContent = section.title;

  const icon = document.createElement('span');
  icon.className = 'accordion__icon';
  icon.setAttribute('aria-hidden', 'true');

  button.append(title, icon);
  heading.append(button);
  return { heading, button };
}

// Build one accordion item: heading + button + labelled panel region.
function createItem(section, prefix, level, isOpen) {
  const ids = {
    button: `${prefix}-${section.id}-button`,
    panel: `${prefix}-${section.id}-panel`,
  };
  const item = document.createElement('div');
  item.className = 'accordion__item';

  const { heading, button } = createTrigger(section, ids, level);

  const panel = document.createElement('div');
  panel.className = 'accordion__panel';
  panel.id = ids.panel;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', ids.button);
  fillPanel(panel, section.content);

  setExpanded(button, panel, isOpen);
  button.addEventListener('click', () => {
    setExpanded(button, panel, button.getAttribute('aria-expanded') !== 'true');
  });

  item.append(heading, panel);
  return item;
}

// Render an accordion of sections into container (sections are independent: several may be open).
export function renderAccordion(container, sections, options = {}) {
  if (!container || !Array.isArray(sections)) return;
  const { headingLevel = 2, idPrefix = 'accordion', openFirst = false } = options;
  const level = Math.min(6, Math.max(2, Number(headingLevel) || 2));

  container.classList.add('accordion');
  const items = sections.map((section, index) => (
    createItem(section, idPrefix, level, openFirst && index === 0)
  ));
  container.replaceChildren(...items);
}
