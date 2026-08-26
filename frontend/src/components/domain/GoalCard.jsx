import { formatMoney, formatDate, daysBetween, pct } from '../../utils/format.js'
import ProgressBar from '../ui/ProgressBar.jsx'
import Badge from '../ui/Badge.jsx'

export default function GoalCard({ goal, onAddMoney, onEdit }) {
  const percent = pct(goal.savedAmount, goal.targetAmount)
  const daysLeft = daysBetween(new Date().toISOString().slice(0, 10), goal.targetDate)
  const remaining = goal.targetAmount - goal.savedAmount
  const completed = goal.savedAmount >= goal.targetAmount
  const monthsLeft = Math.ceil(daysLeft / 30)
  const projected = monthsLeft > 0 && goal.monthlyContribution > 0 ? remaining / (goal.monthlyContribution * monthsLeft) : null

  return (
    <div className="card p-5 transition hover:shadow-pop">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
            style={{ backgroundColor: `${goal.color}1f` }}
          >
            {goal.emoji}
          </span>
          <div>
            <h3 className="text-base font-semibold text-slate-900">{goal.name}</h3>
            <p className="text-xs text-slate-500">Target: {formatDate(goal.targetDate)}</p>
          </div>
        </div>
        {completed && <Badge tone="emerald" dot>Completed</Badge>}
      </div>

      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="text-xl font-bold tabular-nums text-slate-900">{formatMoney(goal.savedAmount)}</span>
        <span className="text-sm text-slate-400">of {formatMoney(goal.targetAmount)}</span>
      </div>

      <div className="mt-3">
        <ProgressBar value={goal.savedAmount} max={goal.targetAmount} color="bg-primary-600" />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs font-medium">
        <span className="text-slate-500">
          {completed ? 'Goal reached!' : `${formatMoney(goal.monthlyContribution)}/mo`}
        </span>
        <span className="text-slate-500">{percent.toFixed(0)}%</span>
      </div>

      {!completed && projected !== null && (
        <p className={`mt-2 rounded-lg px-3 py-2 text-xs font-medium ${projected <= 1 ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-600'}`}>
          {projected <= 1
            ? `On track — you'll reach this goal on schedule.`
            : `Off track — ${(projected * 100).toFixed(0)}% of your goal remains at this pace.`}
        </p>
      )}

      <div className="mt-4 flex gap-3">
        {onAddMoney && (
          <button
            onClick={() => onAddMoney(goal)}
            className="flex-1 rounded-lg bg-primary-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-primary-700"
          >
            Add money
          </button>
        )}
        {onEdit && (
          <button
            onClick={() => onEdit(goal)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  )
}
