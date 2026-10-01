"use client";

import { useEffect, useId, useRef } from 'react';

// Original Powerplay artwork, shared by the drafted and finished layers.
const logoPaths = [
  { d: "M18.55 18.213c-.429 2.432-3.826 2.468-3.826 2.468l-4.721.072c-.787 0-1.43.643-1.43 1.394l-.072 4.65c-.036 1.395-1.896 1.931-2.683.75L.561 19.716c-1.395-2.181.25-4.434.25-4.434l7.046-8.87a2.017 2.017 0 0 1 3.183.036l6.187 8.118c.108.143.215.322.358.465.572.859 1.18 1.932.966 3.183Z", fill: "var(--footer-logo-primary, #0029B5)" },
  { d: "M18.692 12.563c-.429 2.431-3.862 2.467-3.862 2.467l-4.686.072c-.786 0-1.43.644-1.43 1.395l-.072 4.649c-.035 1.395-1.895 1.931-2.682.751L.667 14.1c-1.395-2.18.286-4.434.286-4.434L7.999.76a2.017 2.017 0 0 1 3.183.036l6.223 8.154c.107.143.214.322.357.465.537.823 1.145 1.896.93 3.148", fill: "var(--footer-logo-mid, #4261C8)" },
  { d: "m11.039 6.447 6.116 8.047c-1.073.536-2.325.536-2.325.536l-4.685.072c-.787 0-1.43.644-1.43 1.395l-.072 4.65c-.036 1.394-1.896 1.93-2.683.75l-4.792-7.081L7.856 6.41c.823-1.001 2.396-1.001 3.183.036Z", fill: "var(--footer-logo-light, #8C9FDE)" },
  { d: "M29.768 20.891v-5.543h2.145c3.362 0 5.473-1.717 5.473-4.793s-2.11-4.828-5.473-4.828h-4.792v15.129h2.647zm2.289-7.76h-2.29V7.944h2.182c1.717 0 2.79.894 2.79 2.575 0 1.68-1.073 2.61-2.682 2.61Z", fill: "var(--theme-text, #171717)" },
  { d: "M43.035 10.09c3.183 0 5.508 2.36 5.508 5.544s-2.325 5.543-5.508 5.543-5.508-2.36-5.508-5.543 2.325-5.543 5.508-5.543Z", fill: "var(--brand-secondary, #ED4856)" },
  { d: "m54.16 21.07 2.36-6.473 2.361 6.473h1.574l4.399-10.693H62.17l-1.323 3.648c-.429 1.108-.858 2.467-1.216 3.397a121 121 0 0 0-1.109-3.362l-1.287-3.612H55.77a1376 1376 0 0 1-2.397 6.974 1015 1015 0 0 0-2.503-7.081h-2.682l4.398 10.693h1.574zm16.023.072c1.752 0 3.183-.43 3.898-.823v-2.253c-.715.43-2.253.894-3.72.894-1.93 0-3.183-1.037-3.254-2.825h7.332c0-.18.071-.644.071-1.145 0-2.61-1.645-4.935-4.828-4.935-2.969 0-5.257 2.36-5.257 5.543.035 3.255 2.288 5.544 5.758 5.544m1.86-6.51h-4.936c.143-1.323 1.037-2.503 2.54-2.503 1.609 0 2.431 1.18 2.395 2.504Zm6.33 6.26v-4.543c0-1.967 1.251-3.79 3.04-3.79.322 0 .572.07.644.07v-2.467c-.072-.036-.322-.072-.644-.072-1.467 0-2.54.966-3.183 2.254-.036-.072 0-.394 0-.751 0-.394-.036-.823-.036-1.252h-2.36v10.515h2.539zm7.331 4.613v-5.329c0-.572-.071-.858-.071-.858h.036c.536.965 1.86 1.824 3.469 1.824 2.682 0 4.828-2.146 4.828-5.544 0-3.326-2.146-5.543-4.9-5.543-1.61 0-3.04.93-3.54 2.003h-.036c-.036 0 .071-.287.036-.752l-.036-1h-2.36v15.127h2.575zm2.933-6.545c-1.395 0-2.897-1.073-2.897-3.326s1.502-3.326 2.897-3.326c1.717 0 2.897 1.395 2.897 3.326 0 1.967-1.18 3.326-2.897 3.326m9.335 1.931V5.727h-2.575v15.129h2.575zm4.685.25c2.146 0 3.254-1.716 3.433-2.18h.036s-.072.321-.036.786l.036 1.109h2.325v-6.653c0-2.646-1.538-4.112-4.65-4.112-1.788 0-3.183.429-3.791.75v2.325c.68-.429 2.003-.894 3.398-.894 1.538 0 2.503.537 2.503 2.075v.393c-4.077-.572-6.616.68-6.616 3.29.036 2.003 1.502 3.112 3.362 3.112Zm.572-2.002c-.894 0-1.466-.537-1.466-1.36 0-1.215 1.216-2.002 4.113-1.573 0 1.502-1.145 2.933-2.647 2.933m8.083 6.545c2.074-.394 3.362-2.075 4.578-5.079l4.113-10.228h-2.79l-1.323 3.72c-.394 1.036-1.145 3.361-1.502 4.255-.465-1.395-1.002-2.825-1.502-4.256l-1.36-3.72h-2.789l4.292 10.444c-.68 1.573-1.467 2.718-2.969 2.718a4 4 0 0 1-1.216-.179v2.217c.215.072.68.18 1.18.18.43 0 .859-.036 1.288-.072", fill: "var(--theme-text, #171717)" },
];

export function FooterBrand() {
  const ref = useRef<HTMLAnchorElement>(null);
  const id = useId().replace(/:/g, '');
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      if (motion.matches) {
        element.style.setProperty('--footer-fill', '100%');
        element.style.setProperty('--footer-sketch-opacity', '0');
        return;
      }
      const bounds = element.getBoundingClientRect();
      const top = bounds.top + window.scrollY;
      const lastScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      // Hold the draft a little longer, then finish within the remaining page scroll.
      const start = Math.max(0, top + bounds.height * .7 - innerHeight);
      const end = Math.min(lastScroll, top + bounds.height + Math.min(120, innerHeight * .12) - innerHeight);
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, end - start)));
      element.style.setProperty('--footer-fill', `${progress * 100}%`);
      element.style.setProperty('--footer-sketch-opacity', `${Math.min(1, (1 - progress) / .2)}`);
    };
    const schedule = () => { if (visible && !frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    }, { rootMargin: '100px 0px' });
    observer.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', update);
    };
  }, []);

  return (
    <a className="footer-brand" href="#" aria-label="Powerplay — back to top" ref={ref}>
      <svg viewBox="-2 -2 124 33" aria-hidden="true" focusable="false">
        <defs>
          <pattern id={`${id}-hatch`} width=".58" height=".58" patternUnits="userSpaceOnUse">
            <path d="M-.2 .2 .2-.2 M0 .58 .58 0 M.38 .78 .78 .38" fill="none" stroke="currentColor" strokeWidth=".045" opacity=".65" />
            <path d="M.07 .63 .64 .06" fill="none" stroke="currentColor" strokeWidth=".022" opacity=".35" />
            <circle cx=".12" cy=".13" r=".018" fill="currentColor" opacity=".5" />
          </pattern>
          <g id={`${id}-shape`}>
            {logoPaths.map((path, index) => <path key={index} d={path.d} fillRule="evenodd" />)}
          </g>
        </defs>
        <g className="footer-brand-guides" fill="none" stroke="currentColor" strokeWidth=".045">
          <path d="M-2 5.73H122 M-2 21.1H122 M0-2V31 M18.8-2V31 M27.1-2V31 M119.7-2V31" />
          <path d="M-2 0H122 M-2 27.8H122 M-2 13.4H122" strokeDasharray="1.2 .3 .15 .3" opacity=".65" />
          {[0, 18.8, 27.1, 119.7].map(x => <path key={x} d={`M${x-.6} 5.13l1.2 1.2 M${x-.6} 20.5l1.2 1.2`} />)}
        </g>
        <g className="footer-brand-sketch" stroke="currentColor" strokeWidth=".075" strokeLinejoin="round">
          <use href={`#${id}-shape`} fill={`url(#${id}-hatch)`} />
          <use href={`#${id}-shape`} fill="none" opacity=".32" strokeWidth=".035" transform="translate(.065 -.045)" />
        </g>
        <g className="footer-brand-solid">
          {logoPaths.map((path, index) => <path key={index} d={path.d} fill={path.fill} fillRule="evenodd" />)}
        </g>
      </svg>
    </a>
  );
}
