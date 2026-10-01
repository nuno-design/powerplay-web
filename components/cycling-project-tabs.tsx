'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { Tabs } from '@/components/ui/tabs';

const order = ['progress', 'materials', 'cashflow'];

export function CyclingProjectTabs({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('progress');
  const previousTab = useRef(active);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);

  useLayoutEffect(() => {
    const container = root.current;
    const card = container?.querySelector<HTMLElement>('.project-sheet');
    if (!container || !card) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    // Reveal the card inside its stationary, grid-aligned section once on entry.
    const context = gsap.context(() => {
      gsap.set(card, { opacity: 0, willChange: 'opacity' });
    }, container);
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      context.add(() => {
        gsap.to(card, { opacity: 1, duration: .9, ease: 'sine.out', clearProps: 'opacity,willChange' });
      });
    }, { threshold: .12, rootMargin: '0px 0px -16px 0px' });
    observer.observe(container);
    const finish = () => {
      if (!preference.matches) return;
      observer.disconnect();
      context.revert();
    };
    preference.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', finish);
      context.revert();
    };
  }, []);

  useLayoutEffect(() => {
    if (previousTab.current === active) return;
    previousTab.current = active;
    const panel = root.current?.querySelector<HTMLElement>('.sheet-panel:not([hidden])');
    if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Keep the photo, frame, and text positions still while the new view fades in.
    const context = gsap.context(() => {
      gsap.fromTo(panel, { opacity: 0, willChange: 'opacity' }, {
        opacity: 1, duration: .4, ease: 'sine.out', clearProps: 'opacity,willChange',
      });
    }, panel);
    return () => context.revert();
  }, [active]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(preference.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    preference.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.25), { threshold: 0.25 });
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (hovered || focused || !visible || !pageVisible || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setActive(value => order[(order.indexOf(value) + 1) % order.length]);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [active, hovered, focused, visible, pageVisible, reducedMotion]);

  return <Tabs ref={root} value={active} onValueChange={value => setActive(String(value))}
    className="drawing-tabs"
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    {children}
  </Tabs>;
}
