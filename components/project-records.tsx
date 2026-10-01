import { Check, Circle, Clock3, FileText, LockKeyhole } from 'lucide-react';

export function InspectionRecord({ closed = false }: { closed?: boolean }) {
  return <article className="inspection-record" data-complete={closed}>
    <header className="record-heading">
      <div><span>QUALITY / QI–028</span><h4>Slab reinforcement inspection</h4></div>
      <span className={`record-status${closed ? ' is-success' : ''}`}>{closed ? <Check size={13}/> : <Clock3 size={13}/>} {closed ? 'Closed' : 'Awaiting review'}</span>
    </header>
    <p className="record-location">Tower A / Floor 04 / Zone A</p>
    <dl className="inspection-details">
      <div><dt>Assigned to</dt><dd>Quality engineer</dd></div>
      <div><dt>Inspection due</dt><dd>23 Oct, 4:00 pm</dd></div>
      <div><dt>Work package</dt><dd>Slab 04 · RCC</dd></div>
    </dl>
    <div className="inspection-note"><span>Site engineer · 23 Oct, 11:20 am</span><p>Rebar fixing complete in Zone A. Inspection requested before the concrete pour.</p></div>
    <div className="inspection-checklist">
      <div className="record-subheading"><h5>Inspection checklist</h5><span>{closed ? '3' : '2'} of 3 complete</span></div>
      <ul>
        <li><Check size={15}/><span>Latest drawing attached</span><small>Rev. 03</small></li>
        <li><Check size={15}/><span>Site readiness confirmed</span><small>11:20 am</small></li>
        <li className={closed ? '' : 'is-pending'}>{closed ? <Check size={15}/> : <Circle size={15}/>}<span>Quality engineer sign-off</span><small>{closed ? '3:40 pm' : 'Pending'}</small></li>
      </ul>
    </div>
    <div className="inspection-attachment"><FileText size={20}/><div><strong>A–104 · Slab reinforcement</strong><span>Structural drawing · Revision 03</span></div><span>PDF</span></div>
    <div className="inspection-dependency">{closed ? <Check size={15}/> : <LockKeyhole size={15}/>}<span>{closed ? 'Sign-off recorded · Concrete pour released for 24 Oct.' : 'Concrete pour on 24 Oct is waiting for sign-off.'}</span></div>
  </article>;
}

export function AttendanceRecord() {
  return <article className="operations-record">
    <header className="record-heading"><div><span>DAILY ATTENDANCE</span><h4>Tower A · 23 October</h4></div><span className="record-status is-success"><Check size={13}/> Submitted</span></header>
    <div className="attendance-totals"><div><strong>24</strong><span>Present</span></div><div><strong>2</strong><span>Absent</span></div><div><strong>26</strong><span>Total crew</span></div></div>
    <table className="operations-table"><caption>Crew attendance · Morning shift</caption><thead><tr><th>Trade</th><th>On roll</th><th>Present</th><th>Absent</th></tr></thead><tbody><tr><th>Masons</th><td>9</td><td>8</td><td>1</td></tr><tr><th>Helpers</th><td>17</td><td>16</td><td>1</td></tr></tbody><tfoot><tr><th>Total</th><td>26</td><td>24</td><td>2</td></tr></tfoot></table>
    <div className="record-subheading attendance-shift"><span>Shift</span><strong>8:00 am – 5:00 pm</strong></div>
    <p className="record-audit">Submitted by site engineer at 8:15 am</p>
  </article>;
}

export function QuoteComparison() {
  return <article className="operations-record">
    <header className="record-heading"><div><span>PROCUREMENT / INDENT 0092</span><h4>Supplier comparison</h4></div><span className="record-status">3 quotes</span></header>
    <p className="quote-scope">OPC 53 cement <strong>320 bags</strong></p>
    <table className="operations-table quote-comparison"><caption>Required on site by 24 October · Amounts before tax</caption><thead><tr><th>Supplier</th><th>Rate / bag</th><th>Amount</th><th>Delivery</th></tr></thead><tbody>{[['Shiv Supply','₹445','₹1,42,400','23 Oct'],['Metro Traders','₹450','₹1,44,000','24 Oct'],['Buildmart','₹452','₹1,44,640','26 Oct']].map((quote,index)=><tr key={quote[0]} className={index===0?'is-selected':''}><th>{quote[0]}{index===0 && <small><Check size={12}/> Selected</small>}</th><td>{quote[1]}</td><td>{quote[2]}</td><td>{quote[3]}{index===2 && <small>2 days late</small>}</td></tr>)}</tbody></table>
    <div className="quote-decision"><span>Selected supplier</span><strong>Shiv Supply</strong><p>Delivery one day before required date.<br/>₹1,600 less than the next on-time quote.</p></div>
  </article>;
}
