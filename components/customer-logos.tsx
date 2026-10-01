'use client';

import { useEffect, useRef, useState } from 'react';
import { customerLogoSets } from './customer-logo-data';

export function CustomerLogos() {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(media.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 });
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  const logos = customerLogoSets.flat();
  const stopped = !visible || !pageVisible || hovered || focused || reducedMotion;

  return <section ref={root} className="customers" aria-label="Powerplay customers" data-paused={stopped}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={() => setFocused(false)}>
    <p>Trusted by 40,000+<br /> construction businesses.</p>
    <div className="customer-logo-viewport" tabIndex={0} role="group" aria-label="Customer logos. Hover or focus to pause.">
      <div className="customer-logo-track">
        {[0, 1].map(copy => <div className="customer-logo-group" key={copy} aria-hidden={copy === 1}>
          {logos.map(logo => <div className="customer-logo-item" key={logo.src}>
            <img className={logo.inverted ? "customer-logo-inverted" : undefined} src={logo.src} alt={copy === 0 ? logo.name : ''} width="190" height="65" decoding="async" />
          </div>)}
        </div>)}
      </div>
    </div>
  </section>;
}
