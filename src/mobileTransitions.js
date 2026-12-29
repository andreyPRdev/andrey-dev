/* Scroll-linked mobile reveals: no delayed animation or layout pinning. */
export const MOBILE_LAYOUT = '(max-width: 899px), (pointer: coarse)';

export function createMobileReveals(main) {
  const sections = [...main.querySelectorAll('[data-real="true"]')];
  const masks = new Map();
  const clamp = n => Math.max(0, Math.min(1, n));
  function clear() {
    for (const [section, original] of masks) section.style.clipPath = original;
    masks.clear();
  }
  function paint() {
    const vh = document.documentElement.clientHeight;
    if (!vh) return;
    sections.forEach((section, index) => {
      if (!index) return;
      const rect = section.getBoundingClientRect();
      // Start at the viewport edge, before any content is visible.
      // Finish within the first quarter of the viewport.
      const p = clamp((vh - rect.top) / (vh * 0.25));
      if (p >= 1 || rect.bottom <= 0) {
        if (masks.has(section)) {
          section.style.clipPath = masks.get(section);
          masks.delete(section);
        }
        return;
      }
      if (!masks.has(section)) masks.set(section, section.style.clipPath);
      const q = 100 * (1 - p);
      const edge = Math.min(100, p * 140);
      const diagonal = Math.max(0, edge - 40 * (1 - p));
      const clips = [
        '',
        `inset(0 ${q}% 0 0)`,
        `inset(0 0 0 ${q}%)`,
        `inset(0 0 ${q}% 0)`,
        `polygon(0 0, ${edge}% 0, ${diagonal}% 100%, 0 100%)`
      ];
      section.style.clipPath = clips[index];
    });
  }
  return { paint, clear, dispose: clear };
}
