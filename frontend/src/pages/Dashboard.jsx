import { Link } from 'react-router-dom'
import StatCard from '../components/ui/StatCard.jsx'
import Card from '../components/ui/Card.jsx'
import BarChart from '../components/charts/BarChart.jsx'
import DonutChart, { Legend } from '../components/charts/DonutChart.jsx'
import LineChart from '../components/charts/LineChart.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import Badge from '../components/ui/Badge.jsx'
import { CategoryDot } from '../components/domain/CategorySelect.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import {
  userProfile,
  monthlySeries,
  expenseByCategory,
  netWorthSeries,
  budgets,
  savingsGoals,
  incomeTransactions,
  expenseTransactions,
  accounts,
  computeDashboardTotals,
  CATEGORY_COLORS,
} from '../data/mockData.js'
import { formatDate, formatMoney, formatMonthYear, currentMonthKey } from '../utils/format.js'

const donutData = expenseByCategory.slice(0, 5).map((e) => ({
  label: e.category,
  value: e.amount,
  color: CATEGORY_COLORS[e.category] || '#94a3b8',
}))

export default function Dashboard() {
  const { push } = useToast()
  const totals = computeDashboardTotals()
  const month = currentMonthKey()

  const recent = [
    ...incomeTransactions.map((t) => ({ ...t, kind: 'income' })),
    ...expenseTransactions.map((t) => ({ ...t, kind: 'expense' })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6)

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {userProfile.name.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Here's your financial overview for {formatMonthYear(new Date().toISOString())}.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/income" className="btn-secondary">+ Income</Link>
          <Link to="/expenses" className="btn-primary">+ Expense</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Monthly Income"
          value={formatMoney(totals.monthIncome)}
          type="income"
          delta={6.2}
          deltaLabel="vs last month"
        />
        <StatCard
          label="Monthly Expenses"
          value={formatMoney(totals.monthExpenses)}
          type="expenses"
          delta={-3.4}
          deltaLabel="vs last month"
        />
        <StatCard
          label="Net Savings"
          value={formatMoney(totals.net)}
          type="net"
          delta={totals.savingsRate}
          deltaLabel="savings rate"
        />
        <StatCard
          label="Total Balance"
          value={formatMoney(accounts.reduce((s, a) => s + a.balance, 0))}
          type="balance"
          delta={8.9}
          deltaLabel="vs last month"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card
          title="Cash Flow"
          subtitle="Income vs expenses — last 12 months"
          className="lg:col-span-2"
          action={<Badge tone="slate">{formatMonthYear(new Date().toISOString())}</Badge>}
        >
          <div className="p-6">
            <BarChart data={monthlySeries} />
          </div>
        </Card>

        <Card title="Spending Breakdown" subtitle="This month by category">
          <div className="flex flex-col items-center gap-5 p-6">
            <DonutChart
              data={donutData}
              centerValue={formatMoney(totals.monthExpenses)}
              centerLabel="spent"
            />
            <div className="w-full">
              <Legend data={donutData} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card
          title="Net Worth"
          subtitle="Your total assets minus liabilities"
          className="lg:col-span-2"
          action={<Badge tone="emerald" dot>+$5,240 this year</Badge>}
        >
          <div className="p-6">
            <p className="mb-4 text-2xl font-bold tabular-nums text-slate-900">
              {formatMoney(netWorthSeries[netWorthSeries.length - 1].value)}
            </p>
            <LineChart data={netWorthSeries} color="#10b981" />
          </div>
        </Card>

        <Card title="Budget Health" subtitle="Monthly budgets this month">
          <div className="space-y-4 p-6">
            {budgets.slice(0, 5).map((budget) => {
              const pctUsed = (budget.spent / budget.monthlyLimit) * 100
              return (
                <div key={budget.id}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[budget.category] || '#94a3b8' }} />
                      {budget.category}
                    </span>
                    <span className="font-semibold text-slate-500 tabular-nums">
                      {formatMoney(budget.spent)} / {formatMoney(budget.monthlyLimit)}
                    </span>
                  </div>
                  <ProgressBar value={budget.spent} max={budget.monthlyLimit} height="h-1.5" />
                </div>
              )
            })}
            <Link to="/budgets" className="mt-2 block text-sm font-semibold text-primary-600 hover:text-primary-700">
              Manage budgets →
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card
          title="Recent Transactions"
          subtitle={month}
          className="lg:col-span-2"
          action={
            <Link to="/expenses" className="text-sm font-semibold text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          }
        >
          <ul className="divide-y divide-slate-100">
            {recent.map((t) => (
              <li key={`${t.kind}-${t.id}`} className="flex items-center gap-3 px-6 py-3">
                <CategoryDot category={t.category} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{t.source || t.merchant}</p>
                  <p className="text-xs text-slate-500">{t.category} · {formatDate(t.date)}</p>
                </div>
                <span className={`text-sm font-semibold tabular-nums ${t.kind === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                  {t.kind === 'income' ? '+' : '−'}{formatMoney(t.amount)}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Savings Goals" subtitle="Progress at a glance">
          <div className="space-y-5 p-6">
            {savingsGoals.map((goal) => {
              const pctDone = (goal.savedAmount / goal.targetAmount) * 100
              return (
                <div key={goal.id}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className="text-base">{goal.emoji}</span> {goal.name}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{Math.round(pctDone)}%</span>
                  </div>
                  <ProgressBar value={goal.savedAmount} max={goal.targetAmount} height="h-1.5" />
                </div>
              )
            })}
            <Link to="/savings-goals" className="mt-2 block text-sm font-semibold text-primary-600 hover:text-primary-700">
              View all goals →
            </Link>
          </div>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-primary-600 p-6 text-white">
        <div>
          <p className="text-base font-semibold">Emergency fund status</p>
          <p className="mt-0.5 text-sm text-primary-100">
            You're 72% of the way to 6 months of expenses.
          </p>
        </div>
        <button
          onClick={() => push({ type: 'success', title: 'Contribution added', message: '$500 added to your emergency fund.' })}
          className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
        >
          Add to fund
        </button>
      </div>
    </div>
  )
}
