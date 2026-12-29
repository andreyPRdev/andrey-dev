/*
 * Full-screen touch reveals. Slots stay in normal document flow and only the
 * two painted section surfaces are translated. No fixed elements, timers,
 * scrolling commands or changes to layout height are used during a wipe.
 */
export const MOBILE_LAYOUT = '(max-width: 899px), (pointer: coarse)';

const DIRECTIONS = [[1, .28], [-1, .32], [0, 1], [1, -0.42]];
const clamp = (value) => Math.max(0, Math.min(1, value));

// Clip the incoming viewport by a moving half-plane. Coordinates are expressed
// in viewport percentages horizontally and physical viewport pixels vertically,
// so a long section cannot make the wipe complete before its first screen arrives.
function revealPolygon(nx, ny, progress, height) {
  const corners = [[0, 0], [100, 0], [100, 100], [0, 100]];
  const value = ([x, y]) => nx * x + ny * y;
  const values = corners.map(value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const cut = min + (max - min) * clamp(progress);
  const polygon = [];
  for (let i = 0; i < corners.length; i += 1) {
    const a = corners[i];
    const b = corners[(i + 1) % corners.length];
    const av = value(a) - cut;
    const bv = value(b) - cut;
    if (av <= 0) polygon.push(a);
    if ((av < 0 && bv > 0) || (av > 0 && bv < 0)) {
      const t = av / (av - bv);
      polygon.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  if (polygon.length < 3) return 'inset(100% 0 0 0)';
  return 'polygon(' + polygon.map(([x, y]) => x.toFixed(4) + '% ' + (y * height / 100).toFixed(2) + 'px').join(', ') + ')';
}

export function createMobileReveals(main) {
  const sections = [...main.querySelectorAll('[data-real="true"]')];
  const slots = sections.map(section => section.parentElement);
  const original = new Map();

  function release(section) {
    const saved = original.get(section);
    if (!saved) return;
    Object.entries(saved).forEach(([name, value]) => { section.style[name] = value; });
    section.removeAttribute('data-mobile-reveal');
    original.delete(section);
  }

  function clear() {
    for (const section of [...original.keys()]) release(section);
  }

  function layer(section, role, offset, clip) {
    if (!original.has(section)) {
      original.set(section, {
        transform: section.style.transform,
        zIndex: section.style.zIndex,
        clipPath: section.style.clipPath,
        willChange: section.style.willChange,
      });
    }
    section.dataset.mobileReveal = role;
    section.style.transform = 'translate3d(0,' + offset.toFixed(3) + 'px,0)';
    section.style.zIndex = role === 'incoming' ? '2' : '1';
    section.style.clipPath = clip;
    section.style.willChange = role === 'incoming' ? 'transform, clip-path' : 'transform';
  }

  function paint() {
    // Don't project the contact form while the native keyboard is open.
    const focused = document.activeElement;
    if (focused && main.contains(focused) && focused.matches('textarea, input, select, [contenteditable="true"]')) {
      clear();
      return;
    }
    const height = document.documentElement.clientHeight;
    if (height < 200) { clear(); return; }

    // Measure slots, never transformed surfaces. Their geometry is invariant
    // throughout forward/backward scrolling and changes of browser chrome.
    const geometry = slots.map(slot => slot.getBoundingClientRect());
    const index = geometry.findIndex((rect, i) =>
      i < geometry.length - 1 && rect.top <= 1 && rect.bottom > 0 && rect.bottom < height
    );
    if (index === -1) { clear(); return; }

    const outgoing = sections[index];
    const incoming = sections[index + 1];
    const previous = geometry[index];
    const next = geometry[index + 1];
    // A short surface cannot cover an entire screen: keep its natural flow.
    // The mobile large-viewport minimum prevents this during normal scrolling.
    if (previous.height < height - 1 || next.height < height - 1 ||
        Math.abs(next.top - previous.bottom) > 2) { clear(); return; }
    const progress = clamp(1 - next.top / height);
    if (progress <= 0 || progress >= 1) { clear(); return; }

    // First frame matches the native position of the outgoing tail; last frame
    // matches the native position of the incoming top. No discontinuity.
    for (const section of [...original.keys()]) {
      if (section !== outgoing && section !== incoming) release(section);
    }
    const [nx, ny] = DIRECTIONS[index % DIRECTIONS.length];
    layer(outgoing, 'outgoing', height - previous.bottom, 'none');
    layer(incoming, 'incoming', -next.top, revealPolygon(nx, ny, progress, height));
  }

  return { paint, clear, dispose: clear };
}
