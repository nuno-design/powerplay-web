'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { introLogoPaths } from './intro-logo-paths';
import { createPencilSound } from '@/lib/pencil-sound';

export function PageIntro() {
  const [visit, setVisit] = useState(0);
  useEffect(() => {
    // A restored document gets the same full introduction as a fresh load.
    const cover = () => document.documentElement.setAttribute('data-intro', 'pending');
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) { cover(); setVisit(value => value + 1); }
    };
    window.addEventListener('pagehide', cover);
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('pagehide', cover);
      window.removeEventListener('pageshow', restore);
    };
  }, []);
  return <IntroAnimation key={visit} />;
}

function IntroAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);
  const hatchId = useId();

  useEffect(() => {
    const root = document.documentElement;
    const overlay = ref.current;
    if (!overlay) return;
    root.setAttribute('data-intro', 'pending');
    const locked = new Map<HTMLElement, boolean>();
    const lockPage = () => document.querySelectorAll<HTMLElement>('.page,.skip-link,.mobile-notice').forEach(element => {
      if (locked.has(element)) return;
      locked.set(element, element.inert);
      element.inert = true;
    });
    const content = new MutationObserver(lockPage);
    let ended = false;
    let ready = false;
    let frame = 0;
    let pencil: ReturnType<typeof createPencilSound> | undefined;
    const disposeSound = () => { try { pencil?.dispose(); } catch {} pencil = undefined; };
    const finish = () => {
      if (ended) return;
      ended = true;
      disposeSound();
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
    // Optional audio must never interrupt or skip the visual sequence.
    try { pencil = createPencilSound(() => {}); void pencil.enable().catch(() => {}); } catch {}
    const select = gsap.utils.selector(overlay);
    const strokes = Array.from(overlay.querySelectorAll<SVGPathElement>('.intro-guide,.intro-contour')).map(path => ({
      path, length: path.getTotalLength() * (path.classList.contains('intro-guide') ? .2 : 1),
    }));
    const hatch = overlay.querySelector<SVGGElement>('.intro-hatching');
    const totalLength = strokes.reduce((sum, stroke) => sum + stroke.length, 0) + 120;
    let timeline: gsap.core.Timeline;
    const context = gsap.context(() => {
      timeline = gsap.timeline({ paused: true, onComplete: finish, onUpdate: () => {
        if (!pencil) return;
        const outlined = strokes.reduce((sum, { path, length }) =>
          sum + length * (1 - Math.min(1, Math.max(0, Number.parseFloat(path.style.strokeDashoffset || '1')))), 0);
        const clipped = Number.parseFloat(hatch?.style.clipPath.match(/([\d.]+)%/)?.[1] ?? '100');
        try { pencil.sync((outlined + 120 * (1 - clipped / 100)) / totalLength, timeline.time()); } catch { disposeSound(); }
      } });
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
        .to(select('.intro-art'), { y: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : -18, opacity: 0, duration: .38, ease: 'power2.in' }, 2.4)
        .set(root, { attr: { 'data-intro': 'revealing' } }, 2.5)
        .to(overlay, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease: 'power3.inOut' }, 2.5);
    }, overlay);
    const visibility = () => {
      if (!ready || ended) return;
      if (document.hidden) timeline.pause();
      else timeline.play();
    };
    document.addEventListener('visibilitychange', visibility);
    // Begin only after the server-rendered cover has had a chance to paint.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => { ready = true; visibility(); });
    });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', visibility);
      disposeSound();
      context.revert();
      content.disconnect();
      locked.forEach((wasInert, element) => { element.inert = wasInert; });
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
