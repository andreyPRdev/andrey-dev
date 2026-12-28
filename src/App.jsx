import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigation, SectionDots, modeHref } from './components/Navigation.jsx';
import {
  AboutSection,
  ContactSection,
  CareerResume,
  HeroSection,
  ProjectsSection,
  TechnologiesSection,
} from './components/Sections.jsx';

const sectionComponents = [
  HeroSection,
  AboutSection,
  TechnologiesSection,
  ProjectsSection,
  ContactSection,
];

function readMode() {
  const path = window.location.pathname.replace(/\/$/, '');
  const hash = window.location.hash;
  return path.endsWith('/negocios') || hash === '#modo-negocios'
    ? 'negocios'
    : 'carreira';
}

export default function App() {
  const mainRef = useRef(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState(readMode);
  const pendingSection = useRef(null);
  const requestedSection = useRef(0);

  const navigate = useCallback((index, instant = false) => {
    requestedSection.current = index;
    const main = mainRef.current;
    if (!main) return;

    const realSections = main.querySelectorAll('[data-real="true"]');
    const lastClone = main.querySelector('[data-clone="last"]');
    if (!realSections[index] || !lastClone) return;

    const cloneHeight = lastClone.offsetHeight;
    const previousSectionsHeight = Array.from(realSections)
      .slice(0, index)
      .reduce((sum, section) => sum + section.offsetHeight, 0);

    window.scrollTo({
      top: cloneHeight + previousSectionsHeight,
      behavior: instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  }, []);

  const changeMode = useCallback((nextMode) => {
    if (nextMode === mode) return;
    pendingSection.current = active;
    window.history.pushState({}, '', modeHref(nextMode));
    setMode(nextMode);
  }, [active, mode]);

  useEffect(() => {
    const handlePopState = () => {
      pendingSection.current = active;
      setMode(readMode());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [active]);

  // Keep the current section anchored when the mode changes its height.
  useLayoutEffect(() => {
    if (pendingSection.current !== null) {
      navigate(pendingSection.current, true);
      pendingSection.current = null;
    }
    document.title = mode === 'negocios'
      ? 'Andrey Pereira | Sites e soluções digitais'
      : 'Andrey Pereira Rodrigues | Desenvolvedor Full Stack';
  }, [mode, navigate]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return undefined;

    const sections = Array.from(main.querySelectorAll('[data-real="true"]'));
    const firstClone = main.querySelector('[data-clone="first"]');
    const lastClone = main.querySelector('[data-clone="last"]');
    if (!firstClone || !lastClone || sections.length === 0) return undefined;

    // Taller sections must scroll normally so their last rows remain reachable.
    const fitSections = () => {
      for (const section of main.querySelectorAll('.s')) {
        section.classList.toggle('section-tall', section.offsetHeight > window.innerHeight + 1);
      }
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fitSections);
    for (const section of main.querySelectorAll('.s')) observer?.observe(section);
    fitSections();

    const totalSectionsHeight = () =>
      sections.reduce((sum, section) => sum + section.offsetHeight, 0);

    let frame = null;
    let initialized = false;
    let disposed = false;
    const updateScrollState = () => {
      frame = null;
      const start = lastClone.offsetHeight;
      const length = totalSectionsHeight();

      if (window.scrollY >= start + length) {
        window.scrollTo(0, window.scrollY - length);
        return;
      }
      if (window.scrollY < start - 1) {
        window.scrollTo(0, window.scrollY + length);
        return;
      }

      const viewportMiddle = window.scrollY - start + window.innerHeight / 2;
      let sectionOffset = 0;
      let current = 0;
      sections.forEach((section, index) => {
        if (viewportMiddle >= sectionOffset) current = index;
        sectionOffset += section.offsetHeight;
      });
      setActive(current);
    };

    const handleScroll = () => {
      if (!initialized || frame !== null) return;
      frame = window.requestAnimationFrame(updateScrollState);
    };

    window.history.scrollRestoration = 'manual';
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', fitSections);
    window.addEventListener('resize', handleScroll);
    window.addEventListener('load', handleScroll);
    // Font swaps can change the height of the cloned contact section. Anchor
    // the initial position again once typography has finished loading.
    window.scrollTo(0, lastClone.offsetHeight);
    Promise.resolve(document.fonts?.ready).then(() => {
      if (disposed) return;
      initialized = true;
      navigate(requestedSection.current, true);
      handleScroll();
    });

    return () => {
      disposed = true;
      observer?.disconnect();
      window.removeEventListener('resize', fitSections);
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('load', handleScroll);
    };
  }, [navigate]);

  const LastSection = sectionComponents[sectionComponents.length - 1];
  const FirstSection = sectionComponents[0];

  return (
    <>
      <Navigation active={active} onNavigate={navigate} mode={mode} onModeChange={changeMode} />
      <SectionDots active={active} onNavigate={navigate} mode={mode} />
      <main ref={mainRef}>
        <LastSection clone data-clone="last" mode={mode} />
        {sectionComponents.map((SectionComponent, index) => (
          <SectionComponent key={index} data-real="true" mode={mode} onNavigate={navigate} />
        ))}
        <FirstSection clone data-clone="first" mode={mode} />
      </main>
      {mode === 'carreira' && <CareerResume />}
    </>
  );
}
