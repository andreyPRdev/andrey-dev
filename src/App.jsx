import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortfolioReveals } from './scrollTransitions.js';
import { createMobileReveals, MOBILE_LAYOUT } from './mobileTransitions.js';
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
  const motionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState(readMode);
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_LAYOUT).matches);
  const activeRef = useRef(0);
  const pendingSection = useRef(null);
  const requestedSection = useRef(0);

  const navigate = useCallback((index, instant = false) => {
    requestedSection.current = index;
    const main = mainRef.current;
    if (!main) return;

    const realSections = main.querySelectorAll('[data-real="true"]');
    const lastClone = main.querySelector('[data-clone="last"]');
    if (!realSections[index] || !lastClone) return;

    if (mobile) {
      const target = realSections[index].parentElement;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: instant ? 'auto' : 'smooth' });
      return;
    }

    const cloneHeight = lastClone.offsetHeight;
    const previousSectionsHeight = Array.from(realSections)
      .slice(0, index)
      .reduce((sum, section) => sum + section.offsetHeight, 0);

    window.scrollTo({
      top: cloneHeight + previousSectionsHeight,
      behavior: instant ? 'auto' : 'smooth',
    });
  }, [mobile]);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_LAYOUT);
    const handleChange = () => {
      motionRef.current?.clear();
      pendingSection.current = activeRef.current;
      requestedSection.current = activeRef.current;
      setMobile(media.matches);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const changeMode = useCallback((nextMode) => {
    if (nextMode === mode) return;
    motionRef.current?.clear();
    pendingSection.current = active;
    window.history.pushState({}, '', modeHref(nextMode));
    setMode(nextMode);
  }, [active, mode]);

  useEffect(() => {
    const handlePopState = () => {
      motionRef.current?.clear();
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

    // Mobile uses a native, uninterrupted document flow, including when the
    // address bar collapses or the on-screen keyboard opens.
    if (mobile) {
      const reveal = createMobileReveals(main);
      motionRef.current = reveal;
      let frame = null;
      let disposed = false;
      const update = () => {
        frame = null;
        const viewport = document.documentElement.clientHeight;
        const marker = Math.min(viewport * 0.38, 240);
        let current = 0;
        sections.forEach((section, index) => {
          if (section.parentElement.getBoundingClientRect().top <= marker) current = index;
        });
        if (window.scrollY + viewport >= document.documentElement.scrollHeight - 3) current = sections.length - 1;
        activeRef.current = current;
        setActive(current);
        reveal.paint(current);
      };
      const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };
      window.history.scrollRestoration = 'manual';
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      window.visualViewport?.addEventListener('resize', schedule);
      main.addEventListener('focusin', schedule);
      main.addEventListener('focusout', schedule);
      const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
      sections.forEach(section => observer?.observe(section.parentElement));
      Promise.resolve(document.fonts?.ready).then(() => {
        if (!disposed) { navigate(requestedSection.current, true); schedule(); }
      });
      schedule();
      return () => {
        disposed = true;
        if (frame !== null) cancelAnimationFrame(frame);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        window.visualViewport?.removeEventListener('resize', schedule);
        main.removeEventListener('focusin', schedule);
        main.removeEventListener('focusout', schedule);
        observer?.disconnect();
        reveal.dispose();
        motionRef.current = null;
      };
    }

    // Taller sections must scroll normally so their last rows remain reachable.
    const fitSections = () => {
      for (const section of main.querySelectorAll('.s')) {
        section.classList.toggle('section-tall', section.offsetHeight > window.innerHeight + 1);
      }
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fitSections);
    for (const section of main.querySelectorAll('.s')) observer?.observe(section);
    fitSections();

    const reveal = createPortfolioReveals(main);
    motionRef.current = reveal;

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
        reveal.paint();
        return;
      }
      if (window.scrollY < start - 1) {
        window.scrollTo(0, window.scrollY + length);
        reveal.paint();
        return;
      }

      reveal.paint();
      const viewportMiddle = window.scrollY - start + window.innerHeight / 2;
      let sectionOffset = 0;
      let current = 0;
      sections.forEach((section, index) => {
        if (viewportMiddle >= sectionOffset) current = index;
        sectionOffset += section.offsetHeight;
      });
      activeRef.current = current;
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
      reveal.dispose();
      motionRef.current = null;
      observer?.disconnect();
      window.removeEventListener('resize', fitSections);
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('load', handleScroll);
    };
  }, [navigate, mobile]);

  const LastSection = sectionComponents[sectionComponents.length - 1];
  const FirstSection = sectionComponents[0];

  return (
    <>
      <Navigation active={active} onNavigate={navigate} mode={mode} onModeChange={changeMode} />
      <SectionDots active={active} onNavigate={navigate} mode={mode} />
      <main ref={mainRef} className={mobile ? 'mobile-flow' : undefined}>
        <div className="section-slot loop-clone"><LastSection clone data-clone="last" mode={mode} /></div>
        {sectionComponents.map((SectionComponent, index) => (
          <div className="section-slot" key={index}><SectionComponent data-real="true" mode={mode} onNavigate={navigate} /></div>
        ))}
        <div className="section-slot loop-clone"><FirstSection clone data-clone="first" mode={mode} /></div>
      </main>
      {mode === 'carreira' && <CareerResume />}
    </>
  );
}
