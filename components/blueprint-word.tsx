'use client';

import { useId } from 'react';

export function BlueprintWord() {
  const hatchId = useId();

  return <span className="blueprint-word">
    <span className="blueprint-word-type">blueprint</span>
    <span className="blueprint-word-drawing" aria-hidden="true">
      <svg className="blueprint-word-guides" width="100%" height="100%" focusable="false">
        <line x1="-6%" x2="106%" y1="8%" y2="8%" />
        <line x1="-6%" x2="106%" y1="98%" y2="98%" />
        <line x1="0" x2="0" y1="-3%" y2="109%" />
        <line x1="100%" x2="100%" y1="-3%" y2="109%" />
        <line className="blueprint-word-centerline" x1="-3%" x2="103%" y1="54%" y2="54%" />
        <svg x="0" y="8%" overflow="visible"><path d="M-3 3L3-3" /></svg>
        <svg x="100%" y="8%" overflow="visible"><path d="M-3 3L3-3" /></svg>
        <svg x="0" y="98%" overflow="visible"><path d="M-3 3L3-3" /></svg>
        <svg x="100%" y="98%" overflow="visible"><path d="M-3 3L3-3" /></svg>
      </svg>
      <svg className="blueprint-word-ink" width="100%" height="100%" focusable="false">
        <defs>
          <pattern id={hatchId} width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M-1 1L1-1 M-.2 6.2L2.9 3.1 6.2-.2 M5 7L7 5" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".75" />
            <path d="M-1 4L1.6 1.5 4-1 M2 7L4.5 4.4 7 2" fill="none" stroke="currentColor" strokeWidth=".3" opacity=".5" />
            <g fill="currentColor" opacity=".2">
              <circle cx="1.4" cy="3.8" r=".18" />
              <circle cx="4.6" cy="1.5" r=".16" />
              <circle cx="5.2" cy="5.4" r=".2" />
            </g>
          </pattern>
        </defs>
        <text x="0" y=".9em" textLength="100%" lengthAdjust="spacingAndGlyphs" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".35" transform="translate(.4 .3)" fontWeight="600">blueprint</text>
        <text x="0" y=".9em" textLength="100%" lengthAdjust="spacingAndGlyphs" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.5" fontWeight="600">blueprint</text>
      </svg>
    </span>
  </span>;
}
