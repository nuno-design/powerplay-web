'use client';

import { useEffect } from 'react';

// Animate content, never the geometry used to align the drafting grid.
const textTargets = 'h1,.hero-bottom > p,.hero-actions,.section-heading > h2,.section-heading > p,.platform-copy > *,.feature-bento-copy > *,.team-path-role,.team-path-title,.team-path-copy,.review-copy > *,.closing h2,.reality-heading h2';

export function ScrollReveals() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new WeakSet<Element>();
    const observed = new Set<Element>();
    const animations = new Set<Animation>();
    let frame = 0;
    let disposed = false;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || motion.matches || document.documentElement.hasAttribute('data-intro')) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        observed.delete(element);
        if (seen.has(element)) continue;
        seen.add(element);
        // The page always remains visible without JavaScript or if setup fails.
        // Keep section backgrounds opaque so the body grid never shows through.
        const animation = element.animate(
          [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 460, easing: 'cubic-bezier(.22,.61,.36,1)' },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold: .06, rootMargin: '0px 0px -20px 0px' });

    const scan = () => {
      frame = 0;
      if (disposed || motion.matches) return;
      for (const element of observed) {
        if (!element.isConnected) { observer.unobserve(element); observed.delete(element); }
      }
      document.querySelectorAll(textTargets).forEach(element => {
        if (!seen.has(element) && !observed.has(element)) {
          observed.add(element);
          observer.observe(element);
        }
      });
    };
    const schedule = () => {
      if (!disposed && !frame) frame = requestAnimationFrame(scan);
    };
    const preferencesChanged = () => {
      animations.forEach(animation => animation.cancel());
      animations.clear();
      observer.disconnect();
      observed.clear();
      schedule();
    };
    const introComplete = () => {
      observed.forEach(element => { observer.unobserve(element); observer.observe(element); });
      schedule();
    };
    window.addEventListener('powerplay-intro-complete', introComplete);
    const content = new MutationObserver(schedule);
    content.observe(document.body, { childList: true, subtree: true });
    motion.addEventListener('change', preferencesChanged);
    schedule();

    return () => {
      disposed = true;
      window.removeEventListener('powerplay-intro-complete', introComplete);
      cancelAnimationFrame(frame);
      observer.disconnect();
      content.disconnect();
      motion.removeEventListener('change', preferencesChanged);
      animations.forEach(animation => animation.cancel());
    };
  }, []);
  return null;
}
