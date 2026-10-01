'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event('powerplay-theme-change'));
}

export function ThemeToggleButton() {
  return <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Toggle light or dark theme" aria-keyshortcuts="D" title="Toggle theme (D)">
    <Moon className="theme-toggle-moon" size={18} strokeWidth={1.6} aria-hidden="true" />
    <Sun className="theme-toggle-sun" size={18} strokeWidth={1.6} aria-hidden="true" />
  </button>;
}

export function ThemeSwitch() {
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'd' || event.repeat || event.isComposing || event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return;
      const target = event.target;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return;
      toggleTheme();
    };
    const announce = () => setAnnouncement(`${document.documentElement.dataset.theme === 'dark' ? 'Dark' : 'Light'} theme enabled`);
    const restoreLightTheme = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      document.documentElement.dataset.theme = 'light';
      window.dispatchEvent(new Event('powerplay-theme-change'));
    };
    window.addEventListener('pageshow', restoreLightTheme);
    window.addEventListener('keydown', toggle);
    window.addEventListener('powerplay-theme-change', announce);
    return () => {
      window.removeEventListener('pageshow', restoreLightTheme);
      window.removeEventListener('keydown', toggle);
      window.removeEventListener('powerplay-theme-change', announce);
    };
  }, []);
  return <span className="sr-only" role="status" aria-live="polite">{announcement}</span>;
}
