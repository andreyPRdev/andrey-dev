/*
 * Native touch transitions. The browser holds each outgoing section using
 * position: sticky; the incoming section scrolls naturally. No per-frame
 * transforms, scroll corrections or fixed-position content on touch devices.
 */
export const MOBILE_LAYOUT = '(max-width: 899px), (pointer: coarse)';

export function createMobileReveals(main) {
  const sections = [...main.querySelectorAll('[data-real="true"]')];
  const slots = sections.map(section => section.parentElement);
  const nativeTimeline = typeof CSS !== 'undefined' &&
    CSS.supports('animation-timeline: --mobile-scene') &&
    CSS.supports('animation-range: entry 0% entry 100%');
  const mask = new Map();
  let disposed = false;
  let enabled = false;

  function measure() {
    if (disposed) return;
    sections.forEach((section, index) => {
      const height = section.offsetHeight;
      const value = height + 'px';
      if (slots[index].style.getPropertyValue('--mobile-scene-height') !== value) {
        slots[index].style.setProperty('--mobile-scene-height', value);
      }
    });
    if (!enabled) {
      enabled = true;
      main.classList.add('mobile-native-scenes');
      if (nativeTimeline) main.classList.add('mobile-native-timeline');
    }
  }

  // Measure only when the content itself changes size, not on scroll.
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
  sections.forEach((section, index) => {
    slots[index].dataset.mobileScene = String(index);
    observer?.observe(section);
  });
  measure();

  function resetMasks() {
    for (const [section, value] of mask) section.style.clipPath = value;
    mask.clear();
  }

  function clear() {
    resetMasks();
  }

  function paint() {
    // CSS runs the directional reveal on supporting browsers, without JS
    // touching any visual property in the scroll loop.
    if (nativeTimeline) return;
    const height = document.documentElement.clientHeight;
    if (height < 200 || main.contains(document.activeElement) &&
        document.activeElement.matches('textarea, input, select, [contenteditable="true"]')) {
      resetMasks();
      return;
    }
    // Older browsers only interpolate clipping. Sticky positioning remains
    // native and never depends on a JS scroll compensation.
    slots.forEach((slot, index) => {
      if (!index) return;
      const top = slot.getBoundingClientRect().top;
      if (top <= 0 || top >= height) {
        if (mask.has(sections[index])) {
          sections[index].style.clipPath = mask.get(sections[index]);
          mask.delete(sections[index]);
        }
        return;
      }
      const progress = 1 - top / height;
      const q = (1 - progress) * 100;
      const left = Math.min(100, progress * 125);
      const right = Math.max(0, progress * 125 - 25);
      const clips = [
        '',
        'polygon(0 0, ' + left + '% 0, ' + right + '% 100%, 0 100%)',
        'inset(0 0 0 ' + q + '%)',
        'inset(0 ' + q + '% 0 0)',
        'polygon(' + q + '% 0, 100% 0, 100% 100%, ' + Math.max(0, q - 25 * progress) + '% 100%)',
      ];
      if (!mask.has(sections[index])) mask.set(sections[index], sections[index].style.clipPath);
      sections[index].style.clipPath = clips[index];
    });
  }

  function dispose() {
    disposed = true;
    observer?.disconnect();
    resetMasks();
    main.classList.remove('mobile-native-scenes', 'mobile-native-timeline');
    slots.forEach(slot => {
      slot.style.removeProperty('--mobile-scene-height');
      delete slot.dataset.mobileScene;
    });
  }

  return { paint, clear, dispose };
}
