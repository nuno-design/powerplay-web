'use client';

import { useEffect } from 'react';

// Content can grow freely; round each section's lower edge to the drafting grid.
export function GridAlignment() {
  useEffect(() => {
    const selector = 'main > section,.site-header,.hero-intro,.blueprint-showcase,.customers > p,.customer-logo-viewport,.customers,.section-heading,.platform-tab-navigation,.platform-copy,.story-visual,.platform-panel,.construction-banner,.role-grid,.feature-bento-row,.feature-bento-card,.proof,.proof-metrics,.proof-metric,.review-carousel .review-track,.closing,.reality-heading,.footer-links,.footer-bottom,.footer-brand,footer';
    const originals = new Map<HTMLElement, string>();
    const observed = new Set<Element>();
    let frame = 0;
    let disposed = false;
    const align = () => {
      frame = 0;
      const page = document.querySelector<HTMLElement>('.page');
      const ruler = page?.querySelector<HTMLElement>('.square-break');
      if (!page || !ruler) return;
      const cell = ruler.getBoundingClientRect().height;
      if (!cell) return;
      // Align inner rows before their containing section. New top-level sections
      // are included automatically, without a component-specific selector.
      const rows: HTMLElement[] = [];
      const collect = (element: Element) => {
        Array.from(element.children).forEach(collect);
        if (element instanceof HTMLElement && element.matches(selector)) rows.push(element);
      };
      collect(page);
      // Track new panels and their contents, including growth inside an already
      // snapped row. The page may arrive after this effect during streaming.
      const targets = new Set<Element>([page, ruler]);
      rows.forEach(row => {
        targets.add(row);
        Array.from(row.children).forEach(child => targets.add(child));
      });
      observed.forEach(element => {
        if (!targets.has(element)) { sizes.unobserve(element); observed.delete(element); }
      });
      targets.forEach(element => {
        if (!observed.has(element)) { sizes.observe(element); observed.add(element); }
      });
      for (const row of rows) {
        if (!originals.has(row)) originals.set(row, row.style.minHeight);
        row.style.minHeight = originals.get(row)!;
      }
      const origin = document.body.getBoundingClientRect().top + window.scrollY;
      for (const row of rows) {
        const bounds = row.getBoundingClientRect();
        if (!bounds.height || row.hidden) continue;
        // Scroll anchoring can change scrollY during these layout writes.
        // Read document coordinates afresh for every row, not a cached viewport
        // offset: otherwise edits while scrolled introduce cumulative drift.
        const top = bounds.top + window.scrollY - origin;
        const end = Math.ceil((top + bounds.height - 0.1) / cell) * cell;
        row.style.minHeight = `${end - top}px`;
      }
    };
    const schedule = () => {
      if (!disposed && !frame) frame = requestAnimationFrame(align);
    };
    const sizes = new ResizeObserver(schedule);
    // Observe the stable document rather than an early snapshot of its children.
    // Our own min-height writes are excluded to avoid observer feedback loops.
    const panels = new MutationObserver(schedule);
    panels.observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ['hidden', 'class'],
    });
    window.addEventListener('resize', schedule);
    document.addEventListener('load', schedule, true);
    document.fonts.addEventListener('loadingdone', schedule);
    document.fonts.ready.then(schedule);
    schedule();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      panels.disconnect();
      window.removeEventListener('resize', schedule);
      document.removeEventListener('load', schedule, true);
      document.fonts.removeEventListener('loadingdone', schedule);
      originals.forEach((height, row) => { row.style.minHeight = height; });
    };
  }, []);
  return null;
}
