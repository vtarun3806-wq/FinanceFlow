import { Link, useParams, useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import Badge from '../components/ui/Badge.jsx'
import DonutChart from '../components/charts/DonutChart.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { budgets, expenseTransactions, CATEGORY_COLORS } from '../data/mockData.js'
import { formatDate, formatMoney } from '../utils/format.js'

export default function BudgetDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { push } = useToast()

  const budget = budgets.find((b) => b.id === Number(id))
  if (!budget) {
    return (
      <div className="mx-auto max-w-7xl p-6">
        <Card className="flex flex-col items-center py-16 text-center">
          <h1 className="text-lg font-semibold text-slate-900">Budget not found</h1>
          <Link to="/budgets" className="btn-primary mt-4">Back to budgets</Link>
        </Card>
      </div>
    )
  }

  const transactions = expenseTransactions
    .filter((t) => t.category === budget.category)
    .sort((a, b) => b.date.localeCompare(a.date))

  const remaining = budget.monthlyLimit - budget.spent
  const usedPct = (budget.spent / budget.monthlyLimit) * 100
  const over = usedPct > 100
  const avgPerDay = budget.spent / 30

  const donutData = [
    { label: 'Spent', value: budget.spent, color: over ? '#f43f5e' : '#4f46e5' },
    { label: 'Remaining', value: Math.max(0, budget.monthlyLimit - budget.spent), color: '#e2e8f0' },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <button
        onClick={() => navigate('/budgets')}
        className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        All budgets
      </button>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-xl text-xl font-bold"
            style={{ backgroundColor: `${CATEGORY_COLORS[budget.category]}1f`, color: CATEGORY_COLORS[budget.category] }}
          >
            {budget.category[0]}
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{budget.category}</h1>
            <p className="mt-0.5 text-sm text-slate-500">Monthly budget · {formatMoney(budget.monthlyLimit)}</p>
          </div>
        </div>
        <button
          onClick={() => push({ type: 'success', title: 'Budget updated', message: 'Budget adjusted for this month.' })}
          className="btn-secondary"
        >
          Adjust budget
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Spent this month</p>
                <p className={`mt-1 text-3xl font-bold tabular-nums ${over ? 'text-rose-600' : 'text-slate-900'}`}>
                  {formatMoney(budget.spent)}
                </p>
              </div>
              <Badge tone={over ? 'rose' : remaining <= budget.monthlyLimit * 0.25 ? 'amber' : 'emerald'} dot>
                {over ? 'Over budget' : `${formatMoney(remaining)} remaining`}
              </Badge>
            </div>
            <div className="mt-4">
              <ProgressBar value={budget.spent} max={budget.monthlyLimit} showLabel label={`${usedPct.toFixed(0)}% of limit used`} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 text-center">
              <div>
                <p className="text-lg font-bold tabular-nums text-slate-900">{formatMoney(avgPerDay)}</p>
                <p className="text-xs text-slate-500">avg per day</p>
              </div>
              <div>
                <p className="text-lg font-bold tabular-nums text-slate-900">{transactions.length}</p>
                <p className="text-xs text-slate-500">transactions</p>
              </div>
              <div>
                <p className={`text-lg font-bold tabular-nums ${over ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {formatMoney(over ? remaining : Math.max(0, remaining))}
                </p>
                <p className="text-xs text-slate-500">{over ? 'over budget' : 'left'}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Budget Usage">
          <div className="flex flex-col items-center gap-4 p-6">
            <DonutChart
              data={donutData}
              centerValue={`${usedPct.toFixed(0)}%`}
              centerLabel="used"
            />
            <p className="text-center text-sm text-slate-500">
              {over
                ? `You've exceeded this budget by ${formatMoney(Math.abs(remaining))}.`
                : `At this pace you'll spend about ${formatMoney(avgPerDay * 30)} by month end.`}
            </p>
          </div>
        </Card>
      </div>

      <Card title="Transactions" subtitle={`All ${budget.category} expenses this month`}>
        {transactions.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-slate-400">No transactions in this category yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <li key={t.id} className="flex items-center gap-3 px-6 py-3.5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                  style={{ backgroundColor: `${CATEGORY_COLORS[t.category]}1f`, color: CATEGORY_COLORS[t.category] }}
                >
                  {t.category[0]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{t.merchant}</p>
                  <p className="text-xs text-slate-500">{t.description} · {formatDate(t.date)}</p>
                </div>
                <span className="text-sm font-semibold tabular-nums text-slate-900">−{formatMoney(t.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
