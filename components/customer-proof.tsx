'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// Published customer quotes and attribution: https://getpowerplay.ai/
const reviews = [
  { company: 'Utkal Builders', brand: 'UTKAL', descriptor: 'BUILDERS', quote: 'Shifted more than 80% of material tracking on Powerplay', name: 'Chandrashekhar', role: 'Procurement Head' },
  { company: 'Ilios Power', brand: 'ILIOS', descriptor: 'POWER PVT LTD', quote: 'Reduced follow-ups. Delays are easier to address', name: 'Narendra', role: 'Business Head' },
  { company: 'V & R Contracts', brand: 'V & R', descriptor: 'CONTRACTS LLP', quote: 'Viewing delays, material movement has gotten easier', name: 'Amar Mishra', role: '' },
];

function MetricIcon({ kind }: { kind: 'installs' | 'projects' | 'value' }) {
  const hatch = useId();
  return <svg className="metric-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs><pattern id={hatch} width="3.5" height="3.5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V3.5" stroke="currentColor" strokeWidth=".65" opacity=".55"/></pattern></defs>
    {kind === 'installs' ? <>
      <g className="metric-sketch-guides"><path d="M7 7h32M7 41h32M11 3v42M35 3v42M8 5l5 4M33 39l5 4"/></g>
      <path d="M15 6.5 31 6Q35 6 35.5 10L35 37Q35 41 31 41.5L15 41Q11.5 41 11.5 37L12 11Q12 7 15 6.5Z"/>
      <path d="m31 7 3 3-.4 28-3 3Z" fill={`url(#${hatch})`} strokeWidth=".6"/>
      <path className="metric-sketch-echo" d="M10 12 10.5 37Q10 43 16 43l14-.5M15 5l15-.5"/>
      <path d="m19 11 8-.2M23.5 17l-.3 14m-5-5 5.2 5.3 5.6-5.7M21 36.5h4" strokeWidth="1.95"/>
    </> : kind === 'projects' ? <>
      <g className="metric-sketch-guides"><path d="M4 41h41M9 5v40M29 3v42M5 9h28M38 15v30"/></g>
      <path d="M10 40.5 10.4 11 28.5 5.5 29 40M29 18l9-.3.4 23M6 41l37-.3"/>
      <path d="m24.5 7 4-1.5.5 35h-4.5Z" fill={`url(#${hatch})`} strokeWidth=".6"/>
      <path className="metric-sketch-echo" d="m8.3 38.5.2-28.8L27.5 4M40 19l.3 20"/>
      <path d="m15 15 5-1m-5 8 5-.6m-5 7h5m13-5h2m-2 6h2M16 40v-6h5v6"/>
    </> : <>
      <g className="metric-sketch-guides"><path d="M2 24h7m30 0h7M24 2v7m0 30v7M7 6l5 5m25 26 5 5"/></g>
      <path d="M24 6C34 5.5 41.5 14 41 24S34 42 23.5 41.5 6 34 6.5 24 13 6.5 24 6Z"/>
      <path className="metric-sketch-echo" d="M10 10C2 18 3 30 10 37M30 4C41 7 46 21 41 32"/>
      <path d="M35 12a17 17 0 0 1-1 25l-2-2a15 15 0 0 0 3-23Z" fill={`url(#${hatch})`} strokeWidth=".5"/>
      <path d="m17 14 15-.3M16.5 19.5l15-.2M19 14c10 0 10 13-2 13l11 9" strokeWidth="1.9"/>
    </>}
  </svg>;
}

function MetricValue({ value, prefix = '', suffix, kind }: { value: number; prefix?: string; suffix: string; kind: 'installs' | 'projects' | 'value' }) {
  const formatted = value.toLocaleString('en-US');
  return <dd>
    <MetricIcon kind={kind}/>
    <span className="sr-only">{prefix}{formatted}{suffix}</span>
    <span className="metric-value" aria-hidden="true">{prefix}<span className="metric-count" data-value={value}>{formatted}</span><span className="metric-suffix">{suffix}</span></span>
  </dd>;
}

function ReviewSlides({ paused, reducedMotion }: { paused: boolean; reducedMotion: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [dragging, setDragging] = useState(false);
  const elapsed = useRef(0);
  const selectedRef = useRef(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const select = useCallback((index: number) => {
    const next = (index + reviews.length) % reviews.length;
    elapsed.current = 0;
    selectedRef.current = next;
    root.current?.style.setProperty('--review-progress', '0%');
    setSelected(next);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      root.current?.style.setProperty('--review-progress', '100%');
      return;
    }
    if (paused || dragging) return;
    let frame = 0;
    let previous: number | undefined;
    const tick = (now: number) => {
      if (previous !== undefined) elapsed.current += now - previous;
      previous = now;
      root.current?.style.setProperty('--review-progress', `${Math.min(elapsed.current / 6000, 1) * 100}%`);
      if (elapsed.current >= 6000) select(selectedRef.current + 1);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, dragging, reducedMotion, select]);

  return <div ref={root} className="review-track"
    onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      select(selectedRef.current + (event.key === 'ArrowRight' ? 1 : -1));
    }}
    onPointerDown={event => {
      if (event.pointerType === 'mouse' || (event.target as Element).closest('button,a')) return;
      pointer.current = { x: event.clientX, y: event.clientY };
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerUp={event => {
      const start = pointer.current;
      pointer.current = null;
      setDragging(false);
      if (!start) return;
      const dx = event.clientX - start.x;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(event.clientY - start.y)) select(selectedRef.current + (dx < 0 ? 1 : -1));
    }}
    onPointerCancel={() => { pointer.current = null; setDragging(false); }}>
    <div className="review-story">
      <div className="review-brand utkal" aria-hidden="true">
        <div className="review-brand-stack">
          {reviews.map((review, index) => <div key={review.company} className="review-swap" data-active={selected === index}>
            {review.brand}<small>{review.descriptor}</small>
          </div>)}
        </div>
      </div>
      <div className="review-copy">
        <div className="review-quote-stack">
          {reviews.map((review, index) => <figure key={review.company} className="review-swap" data-active={selected === index}
            aria-label={`${index + 1} of ${reviews.length}: ${review.company}`} aria-hidden={selected !== index} inert={selected !== index}>
            <blockquote>“{review.quote}”</blockquote>
            <figcaption><strong>{review.name}</strong><span>{[review.role, review.company].filter(Boolean).join(', ')}</span></figcaption>
          </figure>)}
        </div>
        <div className="review-footer">
          <div className="review-dots" role="group" aria-label="Choose a customer review">
            {reviews.map((item, index) => <button key={item.company} type="button" aria-label={`Read ${item.company} review`} aria-pressed={selected === index} onClick={() => select(index)}><span aria-hidden="true" /></button>)}
          </div>
        </div>
      </div>
    </div>
    <span className="sr-only" aria-live={paused ? 'polite' : 'off'} aria-atomic="true">Review {selected + 1} of {reviews.length}: {reviews[selected].company}</span>
  </div>;
}

export function CustomerProof() {
  const metricsRef = useRef<HTMLDListElement>(null);
  useLayoutEffect(() => {
    const root = metricsRef.current;
    if (!root) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const values = Array.from(root.querySelectorAll<HTMLElement>('.metric-count'));
    const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
    const restoreValues = () => values.forEach(value => { value.textContent = format.format(Number(value.dataset.value)); });
    values.forEach(value => { value.textContent = '0'; });
    const context = gsap.context(() => {}, root);
    const observer = new IntersectionObserver(entries => {
      const entering = entries.filter(entry => entry.isIntersecting);
      entering.forEach((entry, index) => {
        observer.unobserve(entry.target);
        context.add(() => {
          const value = entry.target.querySelector<HTMLElement>('.metric-count');
          if (!value) return;
          const total = Number(value.dataset.value);
          const counter = { value: 0 };
          gsap.to(counter, {
            value: total, duration: 1.8, delay: index * 0.1,
            ease: 'power2.out',
            onUpdate: () => { value.textContent = format.format(Math.floor(counter.value)); },
            onComplete: () => { value.textContent = format.format(total); },
          });
        });
      });
    }, { threshold: 0.6, rootMargin: '0px 0px -24px 0px' });
    root.querySelectorAll('.proof-metric').forEach(card => observer.observe(card));
    const finish = () => { observer.disconnect(); context.revert(); restoreValues(); };
    motion.addEventListener('change', finish);
    return () => { finish(); motion.removeEventListener('change', finish); };
  }, []);
  const [reducedMotion, setReducedMotion] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const paused = focused || !visible || !pageVisible;
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (carouselRef.current) observer.observe(carouselRef.current);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', syncVisibility); };
  }, []);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return <section className="customer-proof" aria-label="Powerplay in numbers and customer reviews">
    <dl className="proof-metrics" ref={metricsRef}>
      <div className="proof-metric"><dt>App installs <span>4.9 <span aria-label="star">★</span> rating</span></dt><MetricValue value={700000} suffix="+" kind="installs"/></div>
      <div className="proof-metric"><dt>Projects created</dt><MetricValue value={100000} suffix="+" kind="projects"/></div>
      <div className="proof-metric"><dt>Worth of construction managed</dt><MetricValue value={20000} prefix="₹" suffix=" Cr" kind="value"/></div>
    </dl>
    <div ref={carouselRef} role="region" aria-roledescription="carousel" className="review-carousel" data-paused={paused} data-reduced-motion={reducedMotion}
      onPointerDownCapture={() => setFocused(false)}
      onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      aria-label="Customer reviews">
      <ReviewSlides paused={paused} reducedMotion={reducedMotion} />
    </div>
  </section>;
}
