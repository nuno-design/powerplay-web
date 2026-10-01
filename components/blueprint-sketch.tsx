'use client';

import { useId } from 'react';

// Trace the actual elevations and floor plan in the existing artwork. The mask
// exposes the original printed lines, then develops their finer details.
const strokes = [
  'M110 335V155H960V335H110 M110 245H960 M1115 330V156H1400V185H1335V325H1470',
  'M158 170V235H246V170H305V235H395V170H443V235H533V170H594V235H684V170H738V235H792V170H946 M166 260V326H260V260H330V326H399V260H452V326H508V260H559V326H613V260H674V326H733V260H789V326H853V260H944',
  'M1124 174V314 M1178 174V314 M1225 174V233H1317V174 M1120 245H1340 M1415 188V318H1470',
  'M158 474H445V510H635V540H1116V505H1357V748H907V771H391V676H159Z M173 488H428V652H173Z',
  'M447 520H491V560H447Z M505 520H566V561H505Z M573 520H628V665H573Z M446 577H556V737H409 M631 554H892V689H632Z M909 553H1114V590H909 M916 609H1005V737H916Z M1018 608H1104V737H1018Z M1126 513H1235V573H1126Z M1244 514H1344V738H1244Z',
  'M560 781H1167V853H817V900H722V853H560Z M570 796H1158 M570 812H1158 M570 827H1158 M570 842H1158',
  'M66 140V373 M111 102H944 M47 430H1395 M105 458V916 M96 914H1420 M1476 115V352 M1420 441V919',
];

export function BlueprintSketch() {
  const maskId = `blueprint-drawing-${useId().replace(/:/g, '')}`;
  return <svg className="blueprint-texture blueprint-sketch" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="1024" style={{ maskType: 'luminance' }}>
        <g fill="none" stroke="white" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
          {strokes.map((d, index) => <path className="blueprint-ink-trace" key={d} d={d} pathLength="1" style={{ animationDelay: `${index * 0.16}s` }}/>) }
        </g>
        {[0, 1, 2, 3].map(index => <rect className="blueprint-ink-detail" key={index} x={index * 384} y="0" width="385" height="1024" fill="white" style={{ animationDelay: `${1.5 + index * 0.22}s` }}/>) }
      </mask>
    </defs>
    <image href="/images/blueprint-paper-clean.png" width="1536" height="1024" preserveAspectRatio="none"/>
    <image href="/images/blueprint-paper.png" width="1536" height="1024" mask={`url(#${maskId})`}/>
  </svg>;
}
