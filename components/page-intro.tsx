'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { introLogoPaths } from './intro-logo-paths';
import { createPencilSound } from '@/lib/pencil-sound';

export function PageIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);
  const hatchId = useId();
  const sound = useRef<ReturnType<typeof createPencilSound> | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const overlay = ref.current;
    if (!overlay || !root.hasAttribute('data-intro')) { setFinished(true); return; }
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const locked = new Map<HTMLElement, boolean>();
    const lockPage = () => document.querySelectorAll<HTMLElement>('.page,.skip-link').forEach(element => {
      if (locked.has(element)) return;
      locked.set(element, element.inert);
      element.inert = true;
    });
    const content = new MutationObserver(lockPage);
    let ended = false;
    let timeline: gsap.core.Timeline | undefined;
    const finish = () => {
      if (ended) return;
      ended = true;
      timeline?.kill();
      sound.current?.dispose();
      sound.current = null;
      const restoreFocus = overlay.contains(document.activeElement);
      root.removeAttribute('data-intro');
      content.disconnect();
      locked.forEach((wasInert, element) => { element.inert = wasInert; });
      setFinished(true);
      if (restoreFocus) document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
      window.dispatchEvent(new Event('powerplay-intro-complete'));
    };
    lockPage();
    content.observe(document.body, { childList: true, subtree: true });
    const keydown = (event: KeyboardEvent) => { if (event.key === 'Escape') finish(); };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) finish(); };
    const reduce = () => { if (preference.matches) finish(); };
    window.addEventListener('keydown', keydown);
    window.addEventListener('pageshow', restore);
    window.addEventListener('powerplay-intro-timeout', finish);
    preference.addEventListener('change', reduce);
    // A hard ceiling also releases scrolling and focus if animation setup fails.
    const timeout = window.setTimeout(finish, 4200);
    try {
      if (preference.matches) finish();
      else {
        const select = gsap.utils.selector(overlay);
        const pencil = createPencilSound(() => {});
        sound.current = pencil;
        // Browser autoplay policy determines whether the drawing sound can play.
        void pencil.enable();
        const strokes = Array.from(overlay.querySelectorAll<SVGPathElement>('.intro-guide,.intro-contour')).map(path => ({
          path, length: path.getTotalLength() * (path.classList.contains('intro-guide') ? .2 : 1),
        }));
        const hatch = overlay.querySelector<SVGGElement>('.intro-hatching');
        const totalLength = strokes.reduce((sum, stroke) => sum + stroke.length, 0) + 120;
        const syncDrawingSound = () => {
          const outlined = strokes.reduce((sum, { path, length }) =>
            sum + length * (1 - Math.min(1, Math.max(0, Number.parseFloat(path.style.strokeDashoffset || '1')))), 0);
          const clipped = Number.parseFloat(hatch?.style.clipPath.match(/([\d.]+)%/)?.[1] ?? '100');
          const visibleInk = (outlined + 120 * (1 - clipped / 100)) / totalLength;
          pencil.sync(visibleInk, timeline?.time() ?? 0);
        };
        timeline = gsap.timeline({ onComplete: finish, onUpdate: syncDrawingSound });
        timeline
          .set(overlay, { attr: { 'data-phase': 'tracing' } }, 0)
          .set(overlay, { attr: { 'data-phase': 'hatching' } }, .9)
          .set(overlay, { attr: { 'data-phase': 'resolved' } }, 2.1)
          .fromTo(select('.intro-guide'), { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: .55, stagger: .035, ease: 'power2.out' }, 0)
          .fromTo(select('.intro-contour'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.05, stagger: .045, ease: 'power1.inOut' }, .18)
          .fromTo(select('.intro-hatching'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.15, ease: 'power1.inOut' }, .48)
          .to(select('.intro-solid'), { opacity: 1, duration: .45, stagger: .025, ease: 'power2.out' }, 1.6)
          .to(select('.intro-sketch'), { opacity: 0, duration: .4 }, 1.85)
          .to(select('.intro-guides'), { opacity: 0, duration: .25 }, 1.65)
          .to(select('.intro-art'), { y: -18, opacity: 0, duration: .38, ease: 'power2.in' }, 2.4)
          .to(overlay, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease: 'power3.inOut' }, 2.5);
      }
    } catch { finish(); }
    return () => {
      window.clearTimeout(timeout);
      sound.current?.dispose();
      sound.current = null;
      timeline?.kill();
      content.disconnect();
      locked.forEach((wasInert, element) => { element.inert = wasInert; });
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('pageshow', restore);
      window.removeEventListener('powerplay-intro-timeout', finish);
      preference.removeEventListener('change', reduce);
    };
  }, []);

  if (finished) return null;
  return <div ref={ref} className="page-intro" data-lenis-prevent aria-label="Powerplay introduction">
    <div className="intro-art">
      <svg className="intro-logo" viewBox="-10 -10 140 49" role="img" aria-label="Powerplay" focusable="false">
        <defs>
          <pattern id={hatchId} width="1.3" height="1.3" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
            <line x1="0" y1="0" x2="0" y2="1.3" stroke="currentColor" strokeWidth=".22" />
          </pattern>
        </defs>
        <g className="intro-guides">
          {['M-8 0H128', 'M-8 29H128', 'M0-8V37', 'M19-8V37', 'M26-8V37', 'M120-8V37', 'M-8 5.7H128', 'M-8 21H128'].map(d => <path key={d} d={d} className="intro-guide" pathLength="1" />)}
          {[0, 19, 26, 120].map(x => <path key={x} d={`M${x-1}-1l2 2M${x-1}28l2 2`} className="intro-guide intro-tick" pathLength="1" />)}
        </g>
        <g className="intro-sketch">
          <g className="intro-hatching">
            {introLogoPaths.map((path, i) => <path key={i} d={path.d} fill={`url(#${hatchId})`} fillRule="evenodd" />)}
          </g>
          {introLogoPaths.map((path, i) => <path key={i} d={path.d} className="intro-contour" pathLength="1" fillRule="evenodd" />)}
        </g>
        <g>{introLogoPaths.map((path, i) => <path key={i} d={path.d} fill={path.fill} fillRule="evenodd" className="intro-solid" />)}</g>
      </svg>
    </div>
  </div>;
}
