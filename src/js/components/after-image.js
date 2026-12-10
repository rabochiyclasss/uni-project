/* ==========================================================================
   After Image Component — lets the main photo of a page load first (LCP, P14).

   Usage example (Sights P2, News P5):
     import { afterImage } from '../components/after-image.js';
     afterImage(firstCard.querySelector('img'), () => grid.append(...otherCards));
   ========================================================================== */

// Run a callback when an image has loaded (or failed) and the next frame can be painted.
export function afterImage(img, callback) {
  const run = () => requestAnimationFrame(() => setTimeout(callback));
  if (img.complete) {
    run();
    return;
  }
  img.addEventListener('load', run, { once: true });
  img.addEventListener('error', run, { once: true });
}
