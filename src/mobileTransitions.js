/*
 * Touch layouts keep native scrolling. Animate only visible content rather
 * than pinning/removing entire sections from document flow. This avoids
 * viewport resizing and keyboard/scroll interactions on mobile browsers.
 */
export const MOBILE_LAYOUT = '(max-width: 899px), (pointer: coarse)';

export function createMobileReveals(main) {
  const sections = [...main.querySelectorAll('[data-real="true"]')];
  const directions = [[0, 12], [-14, 5], [14, 4], [0, 14], [-10, -5]];
  const animations = new Map();
  let previous = -1;
  let lastY = window.scrollY;

  function clear() {
    for (const animation of animations.values()) animation.cancel();
    animations.clear();
    previous = -1;
  }

  function paint(active) {
    const currentY = window.scrollY;
    const reverse = currentY < lastY;
    lastY = currentY;
    if (active === previous) return;
    previous = active;
    const section = sections[active];
    if (!section || typeof section.animate !== 'function') return;
    const viewportHeight = document.documentElement.clientHeight;
    const [x, y] = directions[active];
    for (const element of section.children) {
      const rect = element.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= viewportHeight) continue;
      animations.get(element)?.cancel();
      const animation = element.animate([
        { opacity: 0.82, transform: `translate3d(${reverse ? -x : x}px, ${reverse ? -y : y}px, 0)` },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ], { duration: 320, easing: 'cubic-bezier(.22,.7,.28,1)' });
      animations.set(element, animation);
      animation.onfinish = () => { if (animations.get(element) === animation) animations.delete(element); };
    }
  }

  return { paint, clear, dispose: clear };
}
