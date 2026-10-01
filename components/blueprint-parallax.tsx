'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function BlueprintParallax({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    section.dataset.sketch = 'ready';
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      section.dataset.sketch = 'drawing';
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(section);
    const finish = () => {
      if (motion.matches) {
        observer.disconnect();
        delete section.dataset.sketch;
      }
    };
    motion.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', finish);
      delete section.dataset.sketch;
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let frame = 0;
    let lastTime = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const paint = () => {
      section.style.setProperty('--blueprint-x', `${x}px`);
      section.style.setProperty('--blueprint-y', `${y}px`);
    };
    const animate = (time: number) => {
      const easing = 1 - Math.exp(-Math.min(time - lastTime, 64) / 120);
      lastTime = time;
      x += (targetX - x) * easing;
      y += (targetY - y) * easing;
      const settled = Math.hypot(targetX - x, targetY - y) < 0.05;
      if (settled) { x = targetX; y = targetY; }
      paint();
      frame = settled ? 0 : requestAnimationFrame(animate);
    };
    const start = () => {
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };
    const center = () => {
      targetX = 0;
      targetY = 0;
      start();
    };
    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      const bounds = section.getBoundingClientRect();
      const horizontal = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      const vertical = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      targetX = -horizontal * 18;
      targetY = -vertical * 12;
      start();
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      x = y = targetX = targetY = 0;
      paint();
    };

    section.addEventListener('pointermove', move, { passive: true });
    section.addEventListener('pointerleave', center);
    section.addEventListener('pointercancel', center);
    window.addEventListener('blur', center);
    document.addEventListener('visibilitychange', reset);
    motion.addEventListener('change', reset);

    return () => {
      reset();
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', center);
      section.removeEventListener('pointercancel', center);
      window.removeEventListener('blur', center);
      document.removeEventListener('visibilitychange', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return <section ref={sectionRef} className="blueprint-showcase" aria-label="Explore the Powerplay project workspace">{children}</section>;
}
