'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { type LucideIcon } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const STAGE_DURATION = 5200;
const STAGE_COUNT = 4;
const StoryClock = createContext({ stage: 0, selectStage: (_stage: number) => {} });
export const useStoryClock = () => useContext(StoryClock);

type Step = { id: string; title: string; icon: LucideIcon };

export function PlatformTabs({ steps, children }: { steps: Step[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const [active, setActive] = useState(steps[0].id);
  const [stage, setStage] = useState(0);
  const selectStage = (next: number) => {
    // Seek within the running clock so the selected step gets its full duration.
    elapsed.current = next * STAGE_DURATION;
    root.current?.style.setProperty('--story-progress', '0');
    root.current?.style.setProperty('--platform-progress', String((steps.findIndex(step => step.id === active) + next / STAGE_COUNT) / steps.length));
    setStage(next);
  };
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const stopped = focused || !visible || !pageVisible || reducedMotion;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(media.matches);
    const syncPage = () => setPageVisible(!document.hidden);
    syncMotion();
    syncPage();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= .25), { threshold: .25 });
    if (root.current) observer.observe(root.current);
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncPage);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncPage);
    };
  }, []);

  useEffect(() => {
    // Bring an automatically selected tab into the horizontal mobile strip,
    // without moving the page vertically or stealing keyboard focus.
    const list = root.current?.querySelector<HTMLElement>('.platform-tab-list');
    const selected = list?.querySelector<HTMLElement>('[data-active]');
    if (!list || !selected || list.scrollWidth <= list.clientWidth) return;
    const item = selected.getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) {
      list.scrollTo({ left: list.scrollLeft + item.left - bounds.left - (bounds.width - item.width) / 2, behavior: reducedMotion ? 'instant' : 'smooth' });
    }
  }, [active, reducedMotion]);

  useEffect(() => {
    elapsed.current = 0;
    root.current?.style.setProperty('--story-progress', '0');
    const index = steps.findIndex(step => step.id === active);
    root.current?.style.setProperty('--platform-progress', String(index / steps.length));
  }, [active, steps]);

  useEffect(() => {
    if (stopped) return;
    const index = steps.findIndex(step => step.id === active);
    let frame = 0;
    let previous: number | undefined;
    const tick = (now: number) => {
      if (previous !== undefined) elapsed.current += now - previous;
      previous = now;
      const fraction = Math.min(elapsed.current / (STAGE_DURATION * STAGE_COUNT), 1);
      root.current?.style.setProperty('--platform-progress', String((index + fraction) / steps.length));
      root.current?.style.setProperty('--story-progress', String((elapsed.current % STAGE_DURATION) / STAGE_DURATION));
      setStage(Math.min(Math.floor(elapsed.current / STAGE_DURATION), STAGE_COUNT - 1));
      if (fraction === 1) {
        setStage(0);
        setActive(steps[(index + 1) % steps.length].id);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, stopped, steps]);

  return <Tabs ref={root} value={active} onValueChange={value => { setStage(0); setActive(String(value)); }}
    className="platform-tabs" data-paused={stopped} data-reduced-motion={reducedMotion}
    onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    onPointerDownCapture={() => setFocused(false)}>
    <div className="platform-tab-navigation">
      <TabsList className="platform-tab-list" aria-label="Platform features">
        {steps.map(step => <TabsTrigger value={step.id} key={step.id}>
          <step.icon size={16} strokeWidth={1.75} aria-hidden="true" />{step.title}
        </TabsTrigger>)}
      </TabsList>
      <div className="platform-cycle-progress" aria-hidden="true"><span /></div>
    </div>
    <StoryClock.Provider value={{ stage, selectStage }}>{children}</StoryClock.Provider>
  </Tabs>;
}
