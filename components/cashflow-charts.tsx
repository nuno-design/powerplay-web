'use client';

import { Forklift, Package, ReceiptText, Users } from 'lucide-react';
import { CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip } from '@/components/ui/chart';

const expenses = [
  { name: 'Materials', value: 3.1, icon: Package, color: 'var(--spend-materials)' },
  { name: 'Labour', value: 1.4, icon: Users, color: 'var(--spend-labour)' },
  { name: 'Equipment', value: 0.5, icon: Forklift, color: 'var(--spend-equipment)' },
  { name: 'Other expenses', value: 0.2, icon: ReceiptText, color: 'var(--spend-other)' },
];
const totalSpend = expenses.reduce((total, expense) => total + expense.value, 0);
// Monthly values for the existing demonstration project; outflows reconcile to ₹5.2 Cr.
const monthlyCashflow = [
  { month: 'Apr', incoming: 0.7, outgoing: 0.45 },
  { month: 'May', incoming: 0.8, outgoing: 0.65 },
  { month: 'Jun', incoming: 0.75, outgoing: 0.85 },
  { month: 'Jul', incoming: 1.3, outgoing: 1.05 },
  { month: 'Aug', incoming: 1.1, outgoing: 1.2 },
  { month: 'Sep', incoming: 1.55, outgoing: 1.0 },
];
const flowConfig = {
  incoming: { label: 'Cash in', color: 'var(--blue)' },
  outgoing: { label: 'Cash out', color: 'var(--brand-secondary)' },
};

export function CashflowCharts() {
  return <div className="cashflow-charts">
    <section className="cashflow-distribution" aria-label="Spending distribution">
      <div className="cashflow-chart-heading"><h4>Spending distribution</h4></div>
      <div className="cashflow-donut-wrap">
        <ChartContainer className="cashflow-donut" config={{ value: { label: 'Spend' } }}>
          <PieChart accessibilityLayer>
            <Pie data={expenses} dataKey="value" nameKey="name" innerRadius={51} outerRadius={59} paddingAngle={2} stroke="none" startAngle={90} endAngle={-270} isAnimationActive={false}>
              {expenses.map(expense => <Cell key={expense.name} fill={expense.color} />)}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="cashflow-donut-total" aria-hidden="true"><strong>₹{totalSpend.toFixed(1)}<small> Cr</small></strong><span>Total spend</span></div>
      </div>
      <ul className="cashflow-distribution-legend">
        {expenses.map(({ name, value, icon: Icon, color }) => <li key={name}>
          <i style={{ background: color }} aria-hidden="true" />
          <span className="cashflow-category"><Icon size={13} strokeWidth={1.75} aria-hidden="true"/><span>{name}</span></span>
          <strong>₹{value.toFixed(1)} Cr</strong><span className="cashflow-share">{(value / totalSpend * 100).toFixed(1)}%</span>
        </li>)}
      </ul>
    </section>
    <section className="cashflow-over-time" aria-label="Monthly cash flow, April to September">
      <div className="cashflow-chart-heading"><h4>Cash flow over time</h4></div>
      <div className="cashflow-line-legend"><span><i />Cash in</span><span><i />Cash out</span></div>
      <ChartContainer className="cashflow-line-chart" config={flowConfig}>
        <LineChart accessibilityLayer data={monthlyCashflow} margin={{ top: 12, right: 12, left: 0, bottom: 2 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 4" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} interval={0} tick={{ fontSize: 10 }} />
          <YAxis width={29} domain={[0, 2]} ticks={[0, 0.5, 1, 1.5, 2]} axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
          <ChartTooltip cursor={{ stroke: 'var(--line)' }} content={({ active, payload, label }) => active && payload?.length ? <div className="cashflow-chart-tooltip"><strong>{label}</strong>{payload.map(entry => <div key={String(entry.dataKey)}><span>{entry.dataKey === 'incoming' ? 'Cash in' : 'Cash out'}</span><b>₹{Number(entry.value).toFixed(2)} Cr</b></div>)}<div className="cashflow-tooltip-net"><span>Net cash flow</span><b>₹{(Number(payload.find(entry => entry.dataKey === 'incoming')?.value ?? 0) - Number(payload.find(entry => entry.dataKey === 'outgoing')?.value ?? 0)).toFixed(2)} Cr</b></div></div> : null} />
          <Line type="linear" dataKey="incoming" stroke="var(--color-incoming)" strokeWidth={2} dot={{ r: 2.5, fill: 'var(--color-incoming)', strokeWidth: 0 }} activeDot={{ r: 4 }} isAnimationActive={false} />
          <Line type="linear" dataKey="outgoing" stroke="var(--color-outgoing)" strokeWidth={2} strokeDasharray="5 4" dot={{ r: 2.5, fill: 'var(--color-outgoing)', strokeWidth: 0 }} activeDot={{ r: 4 }} isAnimationActive={false} />
        </LineChart>
      </ChartContainer>
      <table className="sr-only"><caption>Monthly cash flow in crore rupees</caption><thead><tr><th scope="col">Month</th><th scope="col">Cash in</th><th scope="col">Cash out</th></tr></thead><tbody>{monthlyCashflow.map(row => <tr key={row.month}><th scope="row">{row.month}</th><td>{row.incoming}</td><td>{row.outgoing}</td></tr>)}</tbody></table>
    </section>
  </div>;
}
