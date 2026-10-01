'use client';

import { useEffect, useRef } from 'react';

export function StoryCounter({ value, from = 0 }: { value: number; from?: number }) {
  const number = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = number.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const finish = () => {
      cancelAnimationFrame(frame);
      element.textContent = String(value);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return finish();
      const start = performance.now() + 180;
      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / 950));
        const eased = 1 - (1 - progress) ** 3;
        element.textContent = String(Math.round(from + (value - from) * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(element);
    motion.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', finish);
    };
  }, [value, from]);

  return <span className="story-counter" aria-label={String(value)}>
    <span className="story-counter-width" aria-hidden="true">{value}</span>
    <span className="story-counter-number" ref={number} aria-hidden="true">{value}</span>
  </span>;
}
