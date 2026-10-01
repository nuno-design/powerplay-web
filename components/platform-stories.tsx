'use client';

import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, Building2, Check, CheckCircle2, ClipboardCheck, FileText, Package, Truck, Users, Wallet } from 'lucide-react';
import { useStoryClock } from './platform-tabs';
import { InspectionRecord, AttendanceRecord, QuoteComparison } from './project-records';
import { StoryViewport } from './story-viewport';
import { StoryCounter } from './story-counter';

type StoryStep = { title: string; detail: string; outcome: string };
const stories: Record<string, StoryStep[]> = {
  progress: [
    { title: 'Spot the gap in the plan', detail: 'Compare the planned pour with what is actually complete on site.', outcome: 'A delay is visible before the next activity starts.' },
    { title: 'Bring the site into view', detail: 'A photo and daily update put the numbers in context.', outcome: 'The office sees the same evidence as the site team.' },
    { title: 'Give the issue an owner', detail: 'Assign the slab inspection and track it through to closure.', outcome: 'One issue. One owner. A clear next action.' },
    { title: 'Move the project forward', detail: 'The inspection is closed and the next pour is ready to start.', outcome: 'Progress and quality stay connected.' },
  ],
  preconstruction: [
    { title: 'Start with the drawing', detail: 'Bring the latest floor plan and its revision into one place.', outcome: 'Everyone estimates from the same drawing.' },
    { title: 'Turn scope into quantities', detail: 'Break the floor into measurable work and material quantities.', outcome: 'Every quantity has a scope behind it.' },
    { title: 'Build the estimate', detail: 'Connect quantities with rates to build a clear bill of quantities.', outcome: 'See how the budget is built, line by line.' },
    { title: 'Set the work in motion', detail: 'Carry the agreed scope into the project schedule.', outcome: 'A buildable plan, ready for the site team.' },
  ],
  materials: [
    { title: 'Know what the next pour needs', detail: 'Check upcoming work against stock. Order only the shortfall.', outcome: '500 bags needed − 180 on site = 320 to order.' },
    { title: 'Raise a request with context', detail: 'The quantity, work package, and required date travel together.', outcome: 'An approved request, tied to the work ahead.' },
    { title: 'Compare before you commit', detail: 'See supplier rates and delivery dates side by side.', outcome: 'The selected quote meets the pour date.' },
    { title: 'Close the loop at delivery', detail: 'Match the receipt to the order, update stock, and record the payable.', outcome: '320 bags received. Stock and accounts agree.' },
  ],
  labour: [
    { title: 'See who is on site', detail: 'Capture attendance against the right crew and project.', outcome: 'Today’s workforce, visible to the office.' },
    { title: 'Put the crew against the work', detail: 'Connect available people with the day’s work packages.', outcome: 'Every crew has a clear place in the plan.' },
    { title: 'Account for the day', detail: 'Review days worked and overtime before the records reach payroll.', outcome: 'Attendance becomes a traceable labour record.' },
    { title: 'Keep payroll ready', detail: 'Carry verified attendance into a clear wage summary.', outcome: 'The site and payroll work from the same numbers.' },
  ],
  cashflow: [
    { title: 'See the money coming in', detail: 'Track a client receipt against the bill it belongs to.', outcome: 'A payment has a place in the project accounts.' },
    { title: 'Know what is due next', detail: 'Bring supplier bills and labour costs into one payment view.', outcome: 'Upcoming commitments are visible together.' },
    { title: 'Look beyond today’s balance', detail: 'Compare available funds with the payments coming up.', outcome: 'See the cash left after planned payments.' },
    { title: 'Keep costs against the plan', detail: 'Review actual spending alongside the project budget.', outcome: 'Cost decisions start with a current picture.' },
  ],
  contractors: [
    { title: 'Make the scope clear', detail: 'Give each work package a quantity, rate, and responsible contractor.', outcome: 'The work starts with a shared understanding.' },
    { title: 'Measure what is complete', detail: 'Record completed work against the agreed scope.', outcome: 'Measured progress replaces scattered updates.' },
    { title: 'Build the bill from the work', detail: 'Use verified quantities to review the running account bill.', outcome: 'The bill is backed by completed work.' },
    { title: 'Keep the balance visible', detail: 'See billed work and the quantity still left to finish.', outcome: 'Scope, progress, and billing stay in step.' },
  ],
  clients: [
    { title: 'Start with the site update', detail: 'Turn daily progress into a clear project snapshot.', outcome: 'The latest site record becomes the starting point.' },
    { title: 'Put the evidence together', detail: 'Bring progress, photos, and approved documents into the review.', outcome: 'The story of the project is easy to follow.' },
    { title: 'Make the review simpler', detail: 'Show completed milestones and what is coming next.', outcome: 'A shared view of the work, without the chase.' },
    { title: 'Connect milestones to billing', detail: 'Keep client invoices and receipts alongside project progress.', outcome: 'The conversation continues from work to payment.' },
  ],
};

function Badge({ children }: { children: ReactNode }) { const success = ['Approved', 'Matched', 'Verified', 'Received', 'Issue closed', 'Ready for site'].includes(String(children)); return <span className={`story-badge${success ? ' is-success' : ''}`}><Check size={12} />{children}</span>; }
function Metric({ label, value, unit, count = false }: { label: string; value: string; unit?: string; count?: boolean }) { return <div className="story-metric"><span>{label}</span><strong>{count ? <StoryCounter value={Number(value)}/> : value}<small>{unit}</small></strong></div>; }
function Row({ label, value, note }: { label: string; value: string; note?: string }) { return <div className="story-row"><div>{label}{note && <small>{note}</small>}</div><strong>{value}</strong></div>; }
function Heading({ title, sub, badge }: { title: string; sub: string; badge?: string }) { return <div className="story-heading"><div><small>{sub}</small><h4>{title}</h4></div>{badge && <Badge>{badge}</Badge>}</div>; }
function Flow({ labels }: { labels: string[] }) { return <div className="story-flow">{labels.map((label, i) => <div key={label}><span className="story-flow-node"><Check size={15}/></span><small>{label}</small>{i < labels.length - 1 && <i/>}</div>)}</div>; }
function Bars({ rows }: { rows: [string, string, number][] }) { return <div className="story-bars">{rows.map(([label, value, width]) => <div key={label}><div><span>{label}</span><strong>{value}</strong></div><i><b style={{ width: `${width}%` }}/></i></div>)}</div>; }
function Plan({ measured = false }: { measured?: boolean }) { return <div className="story-plan"><svg viewBox="0 0 440 250" aria-label="Floor plan with highlighted slab area"><g fill="none" stroke="currentColor" strokeWidth="1.5" className="story-draw"><path d="M65 45H375V205H65Z M72 52H368V198H72Z M180 52V125H368 M180 132V198 M72 125H172 M265 132V198 M180 90H260V52 M300 52V125"/><path d="M72 145h35v53 M107 153h65 M113 153v45 M120 153v45 M127 153v45 M134 153v45 M141 153v45 M148 153v45 M155 153v45 M162 153v45 M169 153v45"/><path d="M50 45V205 M44 45h12 M44 205h12 M65 28H375 M65 22v12 M375 22v12"/><path d="M195 198v-28a28 28 0 0 1 28 28 M280 125v-27a27 27 0 0 1 27 27"/></g><rect className="story-plan-area" x="181" y="133" width="83" height="64"/><g fill="currentColor" fontSize="10" fontFamily="inherit"><text x="197" y="19">18.0 m</text><text x="18" y="130">9.0 m</text><text x="92" y="91">TOWER A</text><text x="199" y="165">{measured ? '162 m²' : 'SLAB 04'}</text><text x="297" y="170">ZONE B</text></g></svg><span className="story-plan-caption">A–104 · Fourth floor plan <span>Rev. 03</span></span></div>; }
function Schedule({ complete = false }: { complete?: boolean }) { return <div className="story-schedule"><div className="story-schedule-labels"><span>Work package</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>{[['Formwork',0,40],['Reinforcement',20,50],['Slab inspection',56,18],['Concrete pour',75,25]].map(([label,left,width],i)=><div className="story-schedule-row" key={label}><span>{label}</span><div><i style={{left:`${left}%`,width:`${width}%`}}><b style={{width:complete?'100%':`${[100,80,0,0][i]}%`}}/></i></div></div>)}<div className="story-legend"><i/> Planned <i/> {complete?'Confirmed':'Actual'}</div></div>; }
function SitePhoto() { return <div className="story-site-photo"><img src="/images/concrete-site.png" alt="Concrete structure on the Skyline construction site"/><span><CheckCircle2 size={13}/> Site update · Tower A</span></div>; }

function Materials({ stage }: { stage: number }) {
  if (stage === 0) return <><Heading title="Cement requirement" sub="Material planning · Tower A"/><div className="story-material-demand"><div className="story-material-icon"><Package size={40} strokeWidth={1}/><small>OPC 53 cement</small></div><div><Metric label="Required for slab 04" value="500" unit="bags" count/><div className="story-stock-track"><i/><b/></div><div className="story-stock-key"><span>180 in stock</span><strong>320 shortfall</strong></div></div></div><Row label="Upcoming work" value="Slab 04 pour" note="Required on 24 October"/><div className="story-callout"><ClipboardCheck size={19}/><span>Stock checked. Raise a request for <strong>320 bags.</strong></span></div></>;
  if (stage === 1) return <><Heading title="Material request" sub="Indent #0092" badge="Approved"/><div className="story-two-metrics"><Metric label="OPC 53 cement" value="320" unit="bags" count/><Metric label="Needed on site" value="24" unit="Oct"/></div><Row label="Work package" value="Slab 04"/><Row label="Requested by" value="Site engineer"/><Flow labels={['Site request','Budget check','Approved']}/><div className="story-callout"><FileText size={19}/><span>Request approved. <strong>Ready for supplier quotes.</strong></span></div></>;
  if (stage === 2) return <QuoteComparison/>;
  return <><Heading title="Goods receipt · GRN–0148" sub="PO #02983 · Shiv Supply" badge="Matched"/><Flow labels={['320 ordered','320 received','Bill matched']}/><div className="story-stock-update"><Package size={28}/><div><small>Cement stock updated</small><strong><span>180</span><ArrowRight size={22}/><StoryCounter value={500} from={180}/> <small>bags</small></strong></div><CheckCircle2 size={22}/></div><Row label="Goods receipt" value="GRN #0148" note="Quantity checked at the site"/><Row label="Supplier payable" value="₹1,42,400" note="Linked to PO #02983"/></>;
}
function Progress({ stage }: { stage: number }) {
  if (stage === 0) return <><Heading title="Slab 04 · Weekly plan" sub="Weekly plan · Tower A"/><Schedule/><div className="story-callout"><CalendarIcon/><span>Slab inspection is due today. <strong>The pour depends on it.</strong></span></div></>;
  if (stage === 1) return <><Heading title="Daily progress report" sub="Daily progress report · 23 October"/><div className="story-photo-layout"><SitePhoto/><div><Metric label="Reinforcement" value="80" unit="%"/><Row label="Photos attached" value="6"/><Row label="Reported by" value="Site engineer"/></div></div><div className="story-callout"><FileText size={19}/><span>“Rebar fixing complete in Zone A. <strong>Inspection requested.</strong>”</span></div></>;
  if (stage === 2) return <InspectionRecord/>;
  return <InspectionRecord closed/>;
}
function CalendarIcon() { return <ClipboardCheck size={19}/>; }
function Preconstruction({ stage }: { stage: number }) {
  if (stage === 0) return <><Heading title="Fourth floor slab" sub="Drawing register · Tower A" badge="Latest revision"/><Plan/><Row label="Fourth floor slab" value="Revision 03" note="Structural drawing · A–104"/></>;
  if (stage === 1) return <><Heading title="Slab quantity takeoff" sub="Quantity takeoff · A–104"/><Plan measured/><div className="story-three-metrics"><Metric label="Slab area" value="162" unit="m²"/><Metric label="Thickness" value="0.15" unit="m"/><Metric label="Concrete" value="24.3" unit="m³"/></div></>;
  if (stage === 2) return <><Heading title="Slab 04 · Cost estimate" sub="Bill of quantities · Slab 04"/><div className="story-table-label">DESCRIPTION <span>AMOUNT</span></div><Row label="M25 concrete" note="24.3 m³ × ₹6,000" value="₹1,45,800"/><Row label="Reinforcement steel" note="2,430 kg × ₹65" value="₹1,57,950"/><Row label="Formwork" note="162 m² × ₹550" value="₹89,100"/><div className="story-total"><span>Slab estimate</span><strong>₹3,92,850</strong></div></>;
  return <><Heading title="Baseline work schedule" sub="Project baseline · Tower A" badge="Ready for site"/><Schedule complete/><div className="story-callout"><FileText size={19}/><span>Drawing, quantities, and estimate. <strong>Connected to the work plan.</strong></span></div></>;
}
function Labour({ stage }: { stage: number }) {
  if (stage === 0) return <AttendanceRecord/>;
  if (stage === 1) return <><Heading title="Work allocation" sub="Crew allocation · Tower A"/><div className="story-crew"><div><Building2 size={25}/><h5>Slab preparation</h5><strong>16 <small>people</small></strong><p>6 masons · 10 helpers</p></div><div><LayersIcon/><h5>Brickwork</h5><strong>8 <small>people</small></strong><p>2 masons · 6 helpers</p></div></div><div className="story-callout"><Users size={19}/><span><strong>24 people allocated</strong> across two work packages.</span></div></>;
  if (stage === 2) return <><Heading title="Attendance review" sub="Attendance review · 23 October" badge="Verified"/><div className="story-two-metrics"><Metric label="Regular hours" value="192" unit="hrs"/><Metric label="Overtime" value="8" unit="hrs"/></div><Row label="Masons · 8 people" value="64 hours"/><Row label="Helpers · 16 people" value="128 hours"/><Row label="Overtime · 4 people" value="2 hours each"/></>;
  return <><Heading title="Daily wage summary" sub="Wage summary · 23 October"/><Row label="8 masons" note="₹900 per day" value="₹7,200"/><Row label="16 helpers" note="₹600 per day" value="₹9,600"/><Row label="Overtime" note="8 hours × ₹100" value="₹800"/><div className="story-total"><span>Verified wages</span><strong>₹17,600</strong></div><div className="story-callout"><CheckCircle2 size={19}/><span>Every amount traces back to <strong>verified attendance.</strong></span></div></>;
}
function LayersIcon() { return <Building2 size={25}/>; }
function Cashflow({ stage }: { stage: number }) {
  if (stage === 0) return <><Heading title="Client receipt · REC–024" sub="Client accounts" badge="Received"/><div className="story-payment"><Wallet size={30}/><Metric label="Milestone payment received" value="₹12.0" unit="L"/></div><Row label="Client bill" value="INV–024"/><Row label="Milestone" value="Structure · Level 04"/><Flow labels={['Bill raised','Payment received','Ledger updated']}/></>;
  if (stage === 1) return <><Heading title="Payments due this week" sub="Upcoming payments · Next 7 days"/><Row label="Material suppliers" note="4 bills · Due this week" value="₹4.2 L"/><Row label="Labour wages" note="Verified attendance" value="₹1.8 L"/><Row label="Equipment rental" note="2 bills · Due Friday" value="₹0.6 L"/><div className="story-total"><span>Total due</span><strong>₹6.6 L</strong></div></>;
  if (stage === 2) return <><Heading title="Cash forecast" sub="Cash position · Next 7 days"/><div className="story-cash-chart"><div><span>Available</span><i style={{height:'100%'}}/><strong>₹12.0 L</strong></div><div><span>Payments due</span><i style={{height:'55%'}}/><strong>₹6.6 L</strong></div><div><span>After payments</span><i style={{height:'45%'}}/><strong>₹5.4 L</strong></div></div><div className="story-callout"><Wallet size={19}/><span>Upcoming payments covered. <strong>₹5.4 L remains available.</strong></span></div></>;
  return <><Heading title="Budget vs. actual" sub="Project costs"/><div className="story-two-metrics"><Metric label="Actual spend" value="₹5.2" unit="Cr"/><Metric label="Project budget" value="₹8.4" unit="Cr"/></div><Bars rows={[["Materials","₹3.1 Cr",74],["Labour","₹1.4 Cr",56],["Equipment & other","₹0.7 Cr",35]]}/><div className="story-callout"><CheckCircle2 size={19}/><span><strong>₹3.2 Cr</strong> of the project budget remains.</span></div></>;
}
function Contractors({ stage }: { stage: number }) {
  if (stage === 0) return <><Heading title="Blockwork · Work order" sub="Work order · WO–016"/><div className="story-issue"><Building2 size={32}/><div><h5>Blockwork · Tower A</h5><p>Shree Construction · Floors 02–04</p></div></div><div className="story-two-metrics"><Metric label="Agreed quantity" value="1,200" unit="m²"/><Metric label="Agreed rate" value="₹450" unit="/ m²"/></div><Row label="Work order value" value="₹5,40,000"/></>;
  if (stage === 1) return <><Heading title="Floor-wise measurements" sub="Measurement book · MB–041" badge="Verified"/><Bars rows={[["Floor 02","300 m²",100],["Floor 03","300 m²",100],["Floor 04","120 m²",40]]}/><div className="story-total"><span>Total measured</span><strong>720 <small>m²</small></strong></div><div className="story-callout"><ClipboardCheck size={19}/><span>Site measurements linked to <strong>WO–016.</strong></span></div></>;
  if (stage === 2) return <><Heading title="Running account bill" sub="Running account bill · RA–003"/><Row label="Verified blockwork" note="720 m² × ₹450" value="₹3,24,000"/><Row label="Retention · 5%" value="− ₹16,200"/><Row label="Previous bills" value="₹0"/><div className="story-total"><span>Net payable</span><strong>₹3,07,800</strong></div><div className="story-callout"><FileText size={19}/><span>Each billed quantity links to <strong>a verified measurement.</strong></span></div></>;
  return <><Heading title="Work order balance" sub="Contractor summary · Shree Construction"/><div className="story-completion"><div className="story-ring" style={{'--completion':'60%'} as CSSProperties}><strong>60<small>%</small></strong></div><div><Metric label="Completed & measured" value="720" unit="m²"/><Metric label="Remaining scope" value="480" unit="m²"/></div></div><Row label="Remaining work value" value="₹2,16,000"/><div className="story-callout"><CheckCircle2 size={19}/><span>Progress and billing, <strong>in the same project record.</strong></span></div></>;
}
function Clients({ stage }: { stage: number }) {
  if (stage === 0) return <><Heading title="Today’s work, in focus" sub="Project update"/><div className="story-photo-layout"><SitePhoto/><div><Metric label="Project completion" value="68" unit="%"/><Row label="Tasks complete" value="124 / 182"/><Row label="Latest update" value="Today"/></div></div><div className="story-callout"><Building2 size={19}/><span>Tower A structure progressing. <strong>Level 04 ready for pour.</strong></span></div></>;
  if (stage === 1) return <><Heading title="The evidence is all here" sub="Client review · October"/><div className="story-documents">{[["Progress report","124 completed tasks"],["Site photographs","6 photos · Tower A"],["Approved drawing","A–104 · Revision 03"]].map(([title,sub])=><div key={title}><FileText size={24}/><span><strong>{title}</strong><small>{sub}</small></span><CheckCircle2 size={17}/></div>)}</div><div className="story-callout"><ClipboardCheck size={19}/><span>A clear review pack, <strong>connected to site records.</strong></span></div></>;
  if (stage === 2) return <><Heading title="Every milestone in view" sub="Client project review"/><div className="story-milestones">{[['Foundation','Completed · 28 Aug'],['Structure · Level 04','Ready for pour · 24 Oct'],['Brickwork','Next milestone · November']].map(([title,date],i)=><div key={title}><span>{i===0?<Check size={17}/>:i+1}</span><div><strong>{title}</strong><small>{date}</small></div></div>)}</div><div className="story-callout"><Users size={19}/><span>The client sees <strong>what is done and what happens next.</strong></span></div></>;
  return <><Heading title="Work and payments, connected" sub="Client billing · October" badge="Updated"/><Row label="Milestone bill" note="INV–024 · Structure Level 04" value="₹15.0 L"/><Row label="Payment received" note="Receipt linked to INV–024" value="₹12.0 L"/><div className="story-total"><span>Balance receivable</span><strong>₹3.0 L</strong></div><Flow labels={['Milestone','Client bill','Receipt linked']}/></>;
}
const scenes: Record<string, (props: { stage: number }) => ReactNode> = { progress: Progress, preconstruction: Preconstruction, materials: Materials, labour: Labour, cashflow: Cashflow, contractors: Contractors, clients: Clients };

export function PlatformStory({ id, title, heading, description }: { id: string; title: string; heading: string; description: string; link: string }) {
  const { stage, selectStage } = useStoryClock();
  const steps = stories[id];
  const Scene = scenes[id];
  const storyWindow = <div className="story-window">
    <StoryViewport key={`${id}-${stage}`} label={`${title}: ${steps[stage].title}. Scroll to explore.`}>
      <div className="story-scene" data-story={id} data-stage={stage}><Scene stage={stage}/></div>
    </StoryViewport>
    <div className="story-window-footer"><span>{title}</span><span>{stage+1} / {steps.length}</span></div>
  </div>;
  return <>
    <div className="platform-copy story-copy"><h3>{heading}</h3><p>{description}</p>
      <div className="story-steps" aria-label={`${title} walkthrough`}>{steps.map((step, i) => <button type="button" key={step.title} onClick={() => selectStage(i)} aria-pressed={stage===i} aria-controls={`story-${id}`} className={stage===i?'is-current':''}>
        <span className="story-step-mark">{i<stage?<Check size={12}/>:<span/>}</span><span><strong>{step.title}</strong><span className="story-step-description">{step.detail}</span></span><i className="story-step-progress"/>
      </button>)}</div><a className="button button-white" href="https://portal.getpowerplay.in/login">Get started</a>
    </div>
    <div className="platform-visual story-visual" id={`story-${id}`}>
      {storyWindow}
      <div className="story-outcome" key={`outcome-${stage}`}><CheckCircle2 size={16}/><p>{steps[stage].outcome}</p></div>
    </div>
  </>;
}
