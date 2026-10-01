'use client';

import { useEffect, useRef } from 'react';

export function SmoothCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const root = document.documentElement;
    const enabled = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let frame = 0;
    let lastTime = 0;
    let visible = false;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const paint = () => {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const animate = (time: number) => {
      // Time-based easing keeps the same feel on high-refresh-rate displays.
      const amount = 1 - Math.exp(-Math.min(time - lastTime, 64) / 45);
      lastTime = time;
      x += (targetX - x) * amount;
      y += (targetY - y) * amount;
      const settled = Math.hypot(targetX - x, targetY - y) < 0.1;
      if (settled) { x = targetX; y = targetY; }
      paint();
      frame = settled ? 0 : requestAnimationFrame(animate);
    };

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      visible = false;
      cursor.style.opacity = '0';
    };

    const syncMode = () => {
      hide();
      if (!enabled.matches) root.classList.remove('has-smooth-cursor');
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse') { hide(); return; }
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible || event.type === 'pointerdown') {
        x = targetX;
        y = targetY;
        paint();
      }
      visible = true;
      cursor.style.opacity = '1';
      root.classList.add('has-smooth-cursor');
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Tab') hide(); };
    const onVisibility = () => { if (document.hidden) hide(); };

    // Capture movement even when a menu or another interactive child stops bubbling.
    document.addEventListener('pointermove', move, { passive: true, capture: true });
    document.addEventListener('pointerdown', move, { passive: true, capture: true });
    // Only leaving the document hides the dot; child pointer-out events are normal.
    root.addEventListener('pointerleave', hide);
    root.addEventListener('pointerenter', move);
    window.addEventListener('blur', hide);
    window.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    enabled.addEventListener('change', syncMode);

    return () => {
      hide();
      root.classList.remove('has-smooth-cursor');
      document.removeEventListener('pointermove', move, true);
      document.removeEventListener('pointerdown', move, true);
      root.removeEventListener('pointerleave', hide);
      root.removeEventListener('pointerenter', move);
      window.removeEventListener('blur', hide);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      enabled.removeEventListener('change', syncMode);
    };
  }, []);

  return <span ref={cursorRef} className="smooth-cursor" aria-hidden="true" />;
}
