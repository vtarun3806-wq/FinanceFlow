import { formatMoneyCompact, formatMonth } from '../../utils/format.js'

export default function BarChart({ data, height = 240, incomeKey = 'income', expenseKey = 'expenses', showLegend = true }) {
  const values = data.flatMap((d) => [d[incomeKey], d[expenseKey]])
  const max = Math.max(...values) * 1.15
  const barWidth = 100 / data.length

  return (
    <div>
      {showLegend && (
        <div className="mb-4 flex items-center gap-5 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-primary-500" /> Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" /> Expenses
          </span>
        </div>
      )}
      <div className="flex items-end gap-2 sm:gap-3" style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1 self-stretch">
            <div className="flex h-full w-full items-end justify-center gap-1">
              <div
                className="w-full max-w-[18px] rounded-t bg-primary-500 transition-all hover:bg-primary-600"
                style={{ height: `${(d[incomeKey] / max) * 100}%` }}
                title={`Income: $${d[incomeKey]}`}
              />
              <div
                className="w-full max-w-[18px] rounded-t bg-rose-400 transition-all hover:bg-rose-500"
                style={{ height: `${(d[expenseKey] / max) * 100}%` }}
                title={`Expenses: $${d[expenseKey]}`}
              />
            </div>
            <span className="text-[10px] font-medium text-slate-400">{formatMonth(d.label)}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between">
        <span className="text-xs text-slate-400">0</span>
        <span className="text-xs text-slate-400 tabular-nums">{formatMoneyCompact(max)}</span>
      </div>
    </div>
  )
}
