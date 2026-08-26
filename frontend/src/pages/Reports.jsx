import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Select from '../components/ui/Select.jsx'
import Badge from '../components/ui/Badge.jsx'
import DonutChart, { Legend } from '../components/charts/DonutChart.jsx'
import BarChart from '../components/charts/BarChart.jsx'
import LineChart from '../components/charts/LineChart.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import {
  monthlySeries,
  expenseByCategory,
  netWorthSeries,
  CATEGORY_COLORS,
  computeDashboardTotals,
} from '../data/mockData.js'
import { formatMoney, formatPercent } from '../utils/format.js'

const donutData = expenseByCategory.slice(0, 6).map((e) => ({
  label: e.category,
  value: e.amount,
  color: CATEGORY_COLORS[e.category] || '#94a3b8',
}))

const barData = monthlySeries.map((m) => ({
  label: m.label,
  income: m.income,
  expenses: m.expenses,
}))

export default function Reports() {
  const { push } = useToast()
  const [range, setRange] = useState('12m')
  const [compare, setCompare] = useState('previous-period')
  const totals = computeDashboardTotals()

  const handleExport = (type) => {
    push({ type: 'success', title: `${type} export started`, message: 'Your report will download shortly.' })
  }

  const avgIncome = monthlySeries.reduce((s, m) => s + m.income, 0) / monthlySeries.length
  const avgExpenses = monthlySeries.reduce((s, m) => s + m.expenses, 0) / monthlySeries.length
  const bestMonth = monthlySeries.reduce((best, m) => (m.savings > best.savings ? m : best))
  const worstMonth = monthlySeries.reduce((worst, m) => (m.savings < worst.savings ? m : worst))

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Reports & Analytics</h1>
          <p className="mt-1 text-sm text-slate-500">Understand your spending patterns and track your progress.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary" onClick={() => handleExport('CSV')}>Export CSV</button>
          <button className="btn-primary" onClick={() => handleExport('PDF')}>Export PDF</button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow-card">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-400">Period</label>
          <Select value={range} onChange={(e) => setRange(e.target.value)} className="w-40">
            <option value="3m">Last 3 months</option>
            <option value="6m">Last 6 months</option>
            <option value="12m">Last 12 months</option>
          </Select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-400">Compare</label>
          <Select value={compare} onChange={(e) => setCompare(e.target.value)} className="w-48">
            <option value="previous-period">Previous period</option>
            <option value="budget">Against budget</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Avg monthly income" value={formatMoney(avgIncome)} type="income" />
        <StatCard label="Avg monthly expenses" value={formatMoney(avgExpenses)} type="expenses" />
        <StatCard label="Best month" value={formatMoney(bestMonth.savings)} type="income" deltaLabel="savings" />
        <StatCard label="Worst month" value={formatMoney(worstMonth.savings)} type="expenses" deltaLabel="savings" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Spending by Category" subtitle={`${range} period overview`} className="lg:col-span-1">
          <div className="flex flex-col items-center gap-5 p-6">
            <DonutChart
              data={donutData}
              centerValue={formatMoney(totals.totalSpent)}
              centerLabel="total"
            />
            <div className="w-full">
              <Legend data={donutData} />
            </div>
          </div>
        </Card>

        <Card title="Income vs Expenses" subtitle="Monthly cash flow comparison" className="lg:col-span-2">
          <div className="p-6">
            <BarChart data={barData} />
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Net Worth Trend" subtitle="Your wealth over time" className="lg:col-span-2">
          <div className="p-6">
            <div className="mb-4 flex flex-wrap items-center gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Current net worth</p>
                <p className="text-xl font-bold tabular-nums text-slate-900">{formatMoney(netWorthSeries[netWorthSeries.length - 1].value)}</p>
              </div>
              <Badge tone="emerald" dot>+{formatPercent(10.2)} this period</Badge>
            </div>
            <LineChart data={netWorthSeries} color="#4f46e5" />
          </div>
        </Card>

        <Card title="Key Insights">
          <ul className="divide-y divide-slate-100">
            {[
              { tone: 'emerald', title: 'Savings rate improving', text: 'Your savings rate rose from 28% to 32% over the period.' },
              { tone: 'amber', title: 'Dining spend is high', text: 'Food & Dining is 12% above your 3-month average.' },
              { tone: 'emerald', title: 'Housing is stable', text: 'Housing stayed within budget every month this year.' },
              { tone: 'sky', title: 'Emergency fund on track', text: 'You will reach 6 months of expenses in 11 months.' },
            ].map((insight) => (
              <li key={insight.title} className="flex gap-3 px-6 py-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{insight.title}</p>
                  <p className="mt-0.5 text-sm text-slate-500">{insight.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
