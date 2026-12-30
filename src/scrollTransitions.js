/*
 * Original vertical overlap, using the browser's native sticky positioning.
 * A tall section scrolls normally until its final screen. A matching spacer
 * and negative margin give it room to remain behind the next section without
 * changing the document's height or moving any surface during scroll.
 */
export function createPortfolioReveals(main, mobile = false) {
  const slots = [...main.querySelectorAll('.section-slot')]
    .filter(slot => !mobile || !slot.classList.contains('loop-clone'));
  const sections = slots.map(slot => slot.firstElementChild);
  let disposed = false;

  function measure() {
    if (disposed) return;
    sections.forEach((section, index) => {
      const value = section.offsetHeight + 'px';
      if (slots[index].style.getPropertyValue('--scene-height') !== value) {
        slots[index].style.setProperty('--scene-height', value);
      }
    });
  }
  slots.forEach((slot, index) => {
    if (index < slots.length - 1) slot.classList.add('sticky-tail');
    slot.classList.add('vertical-scene');
  });
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
  sections.forEach(section => observer?.observe(section));
  measure();
  main.classList.add('vertical-scenes');
  window.addEventListener('resize', measure);

  // Gentle, one-time emphasis on headings after they actually enter view.
  // Nothing is hidden beforehand and no section position is animated.
  const headings = sections.filter(section => section.dataset.real === 'true')
    .map(section => section.querySelector('h2')).filter(Boolean);
  const intro = typeof IntersectionObserver === 'undefined' ? null :
    new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < .8) continue;
        entry.target.classList.add('heading-settled');
        intro.unobserve(entry.target);
      }
    }, { threshold: .8, rootMargin: '-100px 0px 0px 0px' });
  headings.forEach(heading => intro?.observe(heading));

  return {
    dispose() {
      disposed = true;
      observer?.disconnect();
      intro?.disconnect();
      window.removeEventListener('resize', measure);
      main.classList.remove('vertical-scenes');
      slots.forEach(slot => {
        slot.classList.remove('sticky-tail', 'vertical-scene');
        slot.style.removeProperty('--scene-height');
      });
      headings.forEach(heading => heading.classList.remove('heading-settled'));
    }
  };
}
