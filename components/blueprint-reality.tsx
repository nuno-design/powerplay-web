'use client';

import { useEffect, useRef } from 'react';
import { BlueprintWord } from './blueprint-word';

export function BlueprintReality({ trialHref }: { trialHref: string }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const journey = section.querySelector<HTMLElement>('.reality-journey')!;
    const stage = section.querySelector<HTMLElement>('.reality-stage')!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let hoverFrame = 0;
    let pointer: { x: number; y: number } | null = null;
    let active = true;

    const paintHover = () => {
      cancelAnimationFrame(hoverFrame);
      hoverFrame = 0;
      if (!pointer) return;
      const bounds = stage.getBoundingClientRect();
      stage.style.setProperty('--reality-hover-x', `${pointer.x - bounds.left}px`);
      stage.style.setProperty('--reality-hover-y', `${pointer.y - bounds.top}px`);
      stage.dataset.hovering = 'true';
    };
    const clearHover = () => {
      pointer = null;
      cancelAnimationFrame(hoverFrame);
      hoverFrame = 0;
      delete stage.dataset.hovering;
    };
    const moveHover = (event: PointerEvent) => {
      if (!hover.matches || motion.matches || event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!hoverFrame) hoverFrame = requestAnimationFrame(paintHover);
    };

    const paint = () => {
      frame = 0;
      const bounds = journey.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - stage.offsetHeight);
      const travel = window.innerWidth <= 650
        ? (window.innerHeight * .4 - bounds.top) / (window.innerHeight * .35)
        : -bounds.top / distance;
      const progress = motion.matches ? 1 : Math.max(0, Math.min(1, travel));
      // A feathered front develops materials from left to right. A second,
      // trailing mask clears the drawing only after those materials appear.
      section.style.setProperty('--reality-front', `${-32 + progress * 176}%`);
      if (pointer) paintHover();
    };
    const schedule = () => {
      if (active && !frame) frame = requestAnimationFrame(paint);
    };
    const resize = () => {
      clearHover();
      const cell = document.querySelector('.square-break')?.getBoundingClientRect().height || 40;
      const mobile = window.innerWidth <= 650;
      const cells = mobile ? 20 : Math.max(8, Math.ceil(window.innerHeight / cell));
      section.style.setProperty('--reality-stage-height', `${cells * cell}px`);
      schedule();
    };
    const visible = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) schedule();
    }, { rootMargin: '100% 0px' });
    const sizes = new ResizeObserver(schedule);
    visible.observe(section);
    sizes.observe(journey);
    sizes.observe(stage);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    motion.addEventListener('change', resize);
    hover.addEventListener('change', clearHover);
    stage.addEventListener('pointermove', moveHover, { passive: true });
    stage.addEventListener('pointerleave', clearHover);
    stage.addEventListener('pointercancel', clearHover);
    window.addEventListener('blur', clearHover);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      clearHover();
      visible.disconnect();
      sizes.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      motion.removeEventListener('change', resize);
      hover.removeEventListener('change', clearHover);
      stage.removeEventListener('pointermove', moveHover);
      stage.removeEventListener('pointerleave', clearHover);
      stage.removeEventListener('pointercancel', clearHover);
      window.removeEventListener('blur', clearHover);
    };
  }, []);

  return (
    <section ref={sectionRef} className="blueprint-reality" id="blueprint-to-reality" aria-labelledby="reality-title">
      <div className="reality-heading">
        <h2 id="reality-title">From <BlueprintWord /><br />to reality.</h2>
        <div className="reality-intro">
          <p>Connect plans, people, materials, and costs—from drawing to handover.</p>
          <a className="button" href={trialHref}>Try for free</a>
        </div>
      </div>
      <div className="reality-journey">
        <div className="reality-stage" role="img" aria-label="A modern building drawn as an architectural blueprint becomes a photograph of the completed project as you scroll.">
          <div className="reality-blueprint" aria-hidden="true">
            <div className="reality-paper" />
            <div className="reality-drafting-grid" />
          </div>
          <div className="reality-finished" aria-hidden="true">
            <img src="/images/reality-house-photo.png" alt="" width="1536" height="1024" loading="lazy" decoding="async" />
          </div>
          <div className="reality-contours" aria-hidden="true">
            <div className="reality-drawing" />
            <div className="reality-hover-ink"><div className="reality-drawing" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
