# DESIGN — Statutory City of Karlovy Vary

> **Status: final (P0-D).** Final colour palette, high-contrast token set, component rules and visual tone
> implemented in `src/css/tokens.css` and `src/css/base.css`. Contrast ratios below were calculated with the
> WCAG 2.2 relative-luminance formula and apply across all 12 pages.

## 1. Token names (contract — do not rename)
Pages and components use colours, sizes and spacing **only** through these custom properties (`var(--…)`).
No hex or `rgb()` values outside `tokens.css` (DoD A13).

| Group | Tokens |
|---|---|
| Colours | `--color-bg`, `--color-surface`, `--color-surface-alt`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-primary`, `--color-on-primary`, `--color-footer-bg`, `--color-footer-text`, `--color-focus`, `--color-error`, `--color-success` |
| Typography | `--font-body`, `--font-heading`, `--fs-xs` … `--fs-3xl` |
| Spacing | `--space-1` … `--space-8` |
| Other | `--radius-sm`, `--radius-md`, `--container-max`, `--focus-ring` |

## 2. Colour palette
| Token | Value | Used for |
|---|---|---|
| `--color-bg` | `#ffffff` | page background |
| `--color-surface` | `#f4f7f6` | light tinted sections (e.g. utility bar, sights grid, state boxes) |
| `--color-surface-alt` | `#e3ebe9` | image placeholders, chips, subtle dividers, table stripes |
| `--color-text` | `#1b2a2f` | body text, headings |
| `--color-text-muted` | `#4f5f63` | dates, captions, meta information |
| `--color-border` | `#6b7b7e` | borders of inputs, cards, dividers |
| `--color-primary` | `#0e5a5c` | mineral-water teal: primary buttons ("Plan your trip", "Get directions"), links, active chips |
| `--color-on-primary` | `#ffffff` | text on primary buttons and active chips |
| `--color-footer-bg` | `#12302f` | deep spa-teal footer background |
| `--color-footer-text` | `#eef4f3` | footer text and links |
| `--color-focus` | `#d9480f` | warm orange reserved strictly for the keyboard focus ring |
| `--color-error` | `#b42318` | form error messages, error states |
| `--color-success` | `#146c43` | success messages and confirmations |

## 3. Allowed text / background pairs (WCAG 2.2 AA, text ≥ 4.5:1)
Only these combinations may be used for text. Any other pair must be added here with its ratio first.

| Text | Background | Contrast |
|---|---|---|
| `--color-text` (`#1b2a2f`) | `--color-bg` (`#ffffff`) | 14.80:1 |
| `--color-text` (`#1b2a2f`) | `--color-surface` (`#f4f7f6`) | 13.73:1 |
| `--color-text` (`#1b2a2f`) | `--color-surface-alt` (`#e3ebe9`) | 12.21:1 |
| `--color-text-muted` (`#4f5f63`) | `--color-bg` (`#ffffff`) | 6.67:1 |
| `--color-text-muted` (`#4f5f63`) | `--color-surface` (`#f4f7f6`) | 6.19:1 |
| `--color-text-muted` (`#4f5f63`) | `--color-surface-alt` (`#e3ebe9`) | 5.50:1 |
| `--color-primary` (`#0e5a5c`) (links, outlined buttons) | `--color-bg` (`#ffffff`) | 7.97:1 |
| `--color-primary` (`#0e5a5c`) | `--color-surface` (`#f4f7f6`) | 7.39:1 |
| `--color-primary` (`#0e5a5c`) | `--color-surface-alt` (`#e3ebe9`) | 6.57:1 |
| `--color-on-primary` (`#ffffff`) | `--color-primary` (`#0e5a5c`) | 7.97:1 |
| `--color-footer-text` (`#eef4f3`) | `--color-footer-bg` (`#12302f`) | 12.67:1 |
| `--color-error` (`#b42318`) | `--color-bg` (`#ffffff`) | 6.57:1 |
| `--color-error` (`#b42318`) | `--color-surface` (`#f4f7f6`) | 6.10:1 |
| `--color-error` (`#b42318`) | `--color-surface-alt` (`#e3ebe9`) | 5.42:1 |
| `--color-success` (`#146c43`) | `--color-bg` (`#ffffff`) | 6.45:1 |
| `--color-success` (`#146c43`) | `--color-surface` (`#f4f7f6`) | 5.98:1 |
| `--color-success` (`#146c43`) | `--color-surface-alt` (`#e3ebe9`) | 5.32:1 |

**Not allowed for text:**
- `--color-focus` (`#d9480f`) on `--color-bg` (`4.30:1 < 4.5:1`) or any light/dark surface — use for focus rings only, never for body or UI text.
- `--color-border` (`#6b7b7e`) as text (`4.41:1` on `--color-bg` < 4.5:1) — non-text borders only.
- `--color-text`, `--color-text-muted`, `--color-primary`, `--color-error`, or `--color-success` on `--color-footer-bg` or `--color-primary` (insufficient contrast / unverified dark-on-dark pairs).
- `--color-on-primary` or `--color-footer-text` on `--color-bg`, `--color-surface`, or `--color-surface-alt` (light-on-light).

## 4. Non-text contrast (WCAG 2.2 SC 1.4.11, ≥ 3:1)
| Element | Background | Contrast |
|---|---|---|
| `--color-focus` (`#d9480f`, focus ring) | `--color-bg` (`#ffffff`) | 4.30:1 |
| `--color-focus` (`#d9480f`) | `--color-surface` (`#f4f7f6`) | 3.99:1 |
| `--color-focus` (`#d9480f`) | `--color-surface-alt` (`#e3ebe9`) | 3.55:1 |
| `--color-focus` (`#d9480f`) | `--color-footer-bg` (`#12302f`) | 3.28:1 |
| `--color-border` (`#6b7b7e`, input and card borders) | `--color-bg` (`#ffffff`) | 4.41:1 |
| `--color-border` (`#6b7b7e`) | `--color-surface` (`#f4f7f6`) | 4.09:1 |
| `--color-border` (`#6b7b7e`) | `--color-surface-alt` (`#e3ebe9`) | 3.64:1 |

**Not allowed for non-text UI:** `--color-focus` (`#d9480f`) placed directly on or flush against `--color-primary` (`#0e5a5c`) without an offset (`1.85:1 < 3:1`); see the focus-ring offset rule in Section 5.

## 5. Components
- **Primary button:** `--color-primary` background, `--color-on-primary` text, `--radius-sm`, min. 44 × 44 px (`2.75rem`).
- **Secondary button:** `--color-bg` background, `--color-primary` text and `1px` (`0.0625rem`) `--color-primary` border.
- **Chips (filters):** outlined like the secondary button; selected chip looks like the primary button and has `aria-pressed="true"`.
- **Form fields:** `--color-bg` background, `1px` (`0.0625rem`) `--color-border` border, visible `<label>` above the field;
  error state: `--color-error` border and error text below the field (never colour alone — the message text says what is wrong).
- **Focus state:** every interactive element shows `--focus-ring` (`--color-focus` outline) on `:focus-visible`; the outline is never removed. **Focus ring always uses `outline-offset` ≥ 2px** (`0.1875rem` in `src/css/base.css`, staying ≥ 2px even at `A−` 90%) **so it sits on the page background, not on the button.**
- **Links:** underlined in body text; navigation links underlined on hover and focus.

## 6. Visual tone
Calm spa-town feeling: mineral-water teal (`--color-primary` / `--color-footer-bg`) is the main brand colour, warm orange (`--color-focus`) is used exclusively for keyboard focus, generous white space keeps pages airy and readable, and photography carries the atmosphere of Karlovy Vary while UI chrome stays restrained.
Typography: the website uses the system font stack (no web fonts, better performance); the Figma design uses Inter, which is visually close to the system UI fonts.

## 7. High-contrast mode
Activated via `[data-contrast="high"]` in `src/css/tokens.css` (controlled by the "High contrast" toggle in P13). Uses pure black surfaces, high-luminance foregrounds, yellow primary actions, and cyan focus rings so every pair passes WCAG 2.2 AA/AAA by a wide margin.
Inter is used in Figma (for wireframes), while the website uses the system font (a solution from P0).

### High-contrast palette
| Token | Value |
|---|---|
| `--color-bg` | `#000000` |
| `--color-surface` | `#000000` |
| `--color-surface-alt` | `#1a1a1a` |
| `--color-text` | `#ffffff` |
| `--color-text-muted` | `#e0e0e0` |
| `--color-border` | `#ffffff` |
| `--color-primary` | `#ffff00` |
| `--color-on-primary` | `#000000` |
| `--color-footer-bg` | `#000000` |
| `--color-footer-text` | `#ffffff` |
| `--color-focus` | `#00ffff` |
| `--color-error` | `#ff8080` |
| `--color-success` | `#7cfc9a` |

### High-contrast ratios (text ≥ 4.5:1, non-text ≥ 3:1)
| Foreground / Element | Background | Contrast |
|---|---|---|
| `--color-text` (`#ffffff`) | `--color-bg` / `--color-surface` (`#000000`) | 21.00:1 |
| `--color-text` (`#ffffff`) | `--color-surface-alt` (`#1a1a1a`) | 17.40:1 |
| `--color-text-muted` (`#e0e0e0`) | `--color-bg` / `--color-surface` (`#000000`) | 15.91:1 |
| `--color-text-muted` (`#e0e0e0`) | `--color-surface-alt` (`#1a1a1a`) | 13.18:1 |
| `--color-primary` (`#ffff00`) | `--color-bg` / `--color-surface` (`#000000`) | 19.56:1 |
| `--color-primary` (`#ffff00`) | `--color-surface-alt` (`#1a1a1a`) | 16.21:1 |
| `--color-on-primary` (`#000000`) | `--color-primary` (`#ffff00`) | 19.56:1 |
| `--color-footer-text` (`#ffffff`) | `--color-footer-bg` (`#000000`) | 21.00:1 |
| `--color-error` (`#ff8080`) | `--color-bg` / `--color-surface` (`#000000`) | 8.65:1 |
| `--color-error` (`#ff8080`) | `--color-surface-alt` (`#1a1a1a`) | 7.17:1 |
| `--color-success` (`#7cfc9a`) | `--color-bg` / `--color-surface` (`#000000`) | 16.25:1 |
| `--color-success` (`#7cfc9a`) | `--color-surface-alt` (`#1a1a1a`) | 13.47:1 |
| `--color-focus` (`#00ffff`) | `--color-bg` / `--color-footer-bg` (`#000000`) | 16.75:1 |
| `--color-focus` (`#00ffff`) | `--color-surface-alt` (`#1a1a1a`) | 13.88:1 |
| `--color-border` (`#ffffff`) | `--color-bg` / `--color-surface` (`#000000`) | 21.00:1 |
| `--color-border` (`#ffffff`) | `--color-surface-alt` (`#1a1a1a`) | 17.40:1 |
