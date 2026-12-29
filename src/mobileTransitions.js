/*
 * Touch layouts keep native scrolling. Animate only visible content rather
 * than pinning/removing entire sections from document flow. This avoids
 * viewport resizing and keyboard/scroll interactions on mobile browsers.
 */
export const MOBILE_LAYOUT = '(max-width: 899px), (pointer: coarse)';

export function createMobileReveals(main) {
  const sections = [...main.querySelectorAll('[data-real="true"]')];
  const directions = ['bottom', 'left', 'right', 'top', 'diagonal'];
  const masks = {
    bottom: 'inset(100% 0 0 0)', top: 'inset(0 0 100% 0)',
    left: 'inset(0 100% 0 0)', right: 'inset(0 0 0 100%)',
    diagonal: 'polygon(0 0, 0 0, 0 0, 0 0)',
  };
  const opposite = { bottom: 'top', top: 'bottom', left: 'right', right: 'left', diagonal: 'diagonal' };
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
    const direction = reverse ? opposite[directions[active]] : directions[active];
    const diagonal = direction === 'diagonal';
    const start = diagonal ? (reverse ? 'polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%)' : masks.diagonal) : masks[direction];
    const end = diagonal ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : 'inset(0 0 0 0)';
    for (const element of section.children) {
      const rect = element.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= viewportHeight) continue;
      animations.get(element)?.cancel();
      const animation = element.animate([
        { clipPath: start, opacity: 0.65 },
        { clipPath: end, opacity: 1 },
      ], { duration: 480, easing: 'cubic-bezier(.22,.7,.28,1)' });
      animations.set(element, animation);
      animation.onfinish = () => { if (animations.get(element) === animation) animations.delete(element); };
    }
  }

  return { paint, clear, dispose: clear };
}
