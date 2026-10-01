'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Keep the presentation steady while the document moves inside it. */
export function StoryViewport({ children, label }: { children: ReactNode; label: string }) {
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = viewport.current!;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let started = false;
    let stopped = false;
    let start: number | undefined;
    const stop = () => { stopped = true; cancelAnimationFrame(frame); };
    const pan = (now: number) => {
      if (stopped || reducedMotion.matches) return;
      start ??= now;
      // Hold the title and owner first, then reveal the evidence and outcome.
      const progress = Math.min(1, Math.max(0, (now - start - 1400) / 2400));
      const eased = progress * progress * (3 - 2 * progress);
      element.scrollTop = Math.max(0, element.scrollHeight - element.clientHeight) * eased;
      if (progress < 1) frame = requestAnimationFrame(pan);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started && !stopped) {
        started = true;
        frame = requestAnimationFrame(pan);
      } else if (!entry.isIntersecting && started) stop();
    }, { threshold: 0.3 });
    visibility.observe(element);
    // Any deliberate interaction hands the document over to the visitor.
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'focus'] as const;
    events.forEach(event => element.addEventListener(event, stop, { passive: true }));
    reducedMotion.addEventListener('change', stop);
    return () => {
      stop();
      visibility.disconnect();
      events.forEach(event => element.removeEventListener(event, stop));
      reducedMotion.removeEventListener('change', stop);
    };
  }, []);

  return <div ref={viewport} className="story-viewport" role="region" aria-label={label} tabIndex={0}>{children}</div>;
}
