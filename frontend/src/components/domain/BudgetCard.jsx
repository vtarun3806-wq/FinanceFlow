import { formatMoney } from '../../utils/format.js'
import ProgressBar from '../ui/ProgressBar.jsx'
import { CATEGORY_COLORS } from '../../data/mockData.js'
import { useNavigate } from 'react-router-dom'

export default function BudgetCard({ budget }) {
  const navigate = useNavigate()
  const remaining = budget.monthlyLimit - budget.spent
  const usedPct = (budget.spent / budget.monthlyLimit) * 100
  const over = usedPct > 100

  return (
    <div className="card p-5 transition hover:shadow-pop">
      <div className="flex items-start justify-between gap-3">
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-base font-bold"
          style={{ backgroundColor: `${CATEGORY_COLORS[budget.category] || '#94a3b8'}1f`, color: CATEGORY_COLORS[budget.category] || '#94a3b8' }}
        >
          {budget.category[0]}
        </span>
        <button
          onClick={() => navigate(`/budgets/${budget.id}`)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label={`View ${budget.category} details`}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
        </button>
      </div>

      <h3 className="mt-4 text-base font-semibold text-slate-900">{budget.category}</h3>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className={`text-xl font-bold tabular-nums ${over ? 'text-rose-600' : 'text-slate-900'}`}>
          {formatMoney(budget.spent)}
        </span>
        <span className="text-sm text-slate-400">of {formatMoney(budget.monthlyLimit)}</span>
      </div>

      <div className="mt-3">
        <ProgressBar value={budget.spent} max={budget.monthlyLimit} showLabel color="bg-primary-600" />
      </div>

      <p className={`mt-2 text-xs font-medium ${over ? 'text-rose-600' : remaining <= budget.monthlyLimit * 0.25 ? 'text-amber-600' : 'text-slate-500'}`}>
        {over ? `${formatMoney(Math.abs(remaining))} over budget` : `${formatMoney(remaining)} remaining`}
      </p>
    </div>
  )
}
