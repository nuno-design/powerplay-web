'use client';

import { useEffect } from 'react';

const visualSelector = '.device-preview,.approval-preview-bento,.integration-preview-bento,.fields-preview-bento';
const ease = 'cubic-bezier(.22,.61,.36,1)';
const reveal = [
  { opacity: 0, transform: 'translateY(8px)' },
  { opacity: 1, transform: 'translateY(0)' },
];
const draw = [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }];
const grow = [{ transform: 'scaleX(0)', transformOrigin: 'left center' }, { transform: 'scaleX(1)', transformOrigin: 'left center' }];

// Animate only the contents of a visual. Grid-aligned frames and their backgrounds
// never move. Each sequence settles in under five seconds and replays on re-entry.
export function VisualMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visuals = new Map<Element, { visible: boolean; animations: Animation[] }>();
    let frame = 0;

    const stop = (root: Element) => {
      const state = visuals.get(root);
      state?.animations.forEach(animation => animation.cancel());
      if (state) state.animations = [];
    };
    const play = (root: Element) => {
      stop(root);
      const state = visuals.get(root)!;
      if (preference.matches || root.closest('[hidden],[inert],[aria-hidden="true"]')) return;
      const sequence = (selector: string, keyframes: Keyframe[], duration = 650, delay = 0, stagger = 90, iterations = 1) => {
        root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
          if (!element.getClientRects().length) return;
          const animation = element.animate(keyframes, { duration, delay: delay + index * stagger, easing: ease, fill: 'backwards', iterations });
          state.animations.push(animation);
          if (document.hidden) animation.pause();
        });
      };

      if (root.matches('.device-preview')) {
        sequence('.site-update-sheet', reveal, 750);
        sequence('.site-update-row,.site-update-rule', draw, 800, 250, 140);
        sequence('.site-update-mobile', reveal, 900, 550);
        sequence('.preview-sync,.mobile-sync', draw, 650, 1100, 200);
        sequence('.preview-check svg,.mobile-sync svg', [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)' }], 500, 1000, 300);
      } else if (root.matches('.approval-preview-bento')) {
        sequence('.approval-request', reveal);
        sequence('.approval-flow > div', reveal, 600, 350, 450);
        sequence('.approval-flow > i', grow, 700, 600, 450);
        sequence('.flow-node.complete svg', draw, 500, 550, 450);
        sequence('.flow-node.pending', [{ transform: 'scale(1)' }, { transform: 'scale(1.18)', offset: .5 }, { transform: 'scale(1)' }], 850, 1600, 0, 2);
      } else if (root.matches('.integration-preview-bento')) {
        sequence('img', reveal, 700);
        sequence('div > span', reveal, 700, 500, 220);
        sequence(':scope > svg', [{ transform: 'translateX(-5px)', opacity: .35 }, { transform: 'translateX(5px)', opacity: 1, offset: .65 }, { transform: 'translateX(-5px)', opacity: .35 }], 1100, 300, 0, 3);
      } else if (root.matches('.fields-preview-bento')) {
        sequence('.preview-toolbar > *,.custom-field > span', reveal, 550, 0, 100);
        sequence('.custom-field > strong', draw, 750, 400, 260);

      }
    };

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const state = visuals.get(entry.target);
        if (!state) continue;
        const visible = entry.isIntersecting;
        if (visible && !state.visible) play(entry.target);
        if (!visible) stop(entry.target);
        state.visible = visible;
      }
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    const scan = () => {
      frame = 0;
      visuals.forEach((_, root) => {
        if (!root.isConnected) { stop(root); observer.unobserve(root); visuals.delete(root); }
      });
      document.querySelectorAll(visualSelector).forEach(root => {
        if (visuals.has(root)) return;
        visuals.set(root, { visible: false, animations: [] });
        observer.observe(root);
      });
    };
    const content = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(scan);
    });
    content.observe(document.body, { subtree: true, childList: true });
    const updatePreference = () => visuals.forEach((state, root) => {
      stop(root);
      if (state.visible && !preference.matches) play(root);
    });
    const updateVisibility = () => visuals.forEach(state => state.animations.forEach(animation => {
      if (document.hidden && animation.playState === 'running') animation.pause();
      else if (!document.hidden && state.visible && animation.playState === 'paused') animation.play();
    }));
    preference.addEventListener('change', updatePreference);
    document.addEventListener('visibilitychange', updateVisibility);
    scan();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      content.disconnect();
      preference.removeEventListener('change', updatePreference);
      document.removeEventListener('visibilitychange', updateVisibility);
      visuals.forEach((_, root) => stop(root));
    };
  }, []);
  return null;
}
