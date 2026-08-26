import { formatMoney, formatPercent } from '../../utils/format.js'
import Sparkline from '../charts/Sparkline.jsx'
import Badge from '../ui/Badge.jsx'

export default function InvestmentHoldingRow({ holding }) {
  const gain = holding.value - holding.invested
  const gainPct = (gain / holding.invested) * 100
  const spark = [0.82, 0.9, 0.87, 0.95, 1.02, 1.0, 1.08, 1.15, 1.12, 1.21].map((f) => holding.invested * f)

  return (
    <tr className="border-b border-slate-100 transition last:border-0 hover:bg-slate-50/70">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
            {holding.symbol.slice(0, 3)}
          </span>
          <div>
            <p className="font-semibold text-slate-900">{holding.name}</p>
            <p className="text-xs text-slate-500">{holding.symbol}</p>
          </div>
        </div>
      </td>
      <td className="hidden px-6 py-4 lg:table-cell">
        <Badge tone="slate">{holding.type}</Badge>
      </td>
      <td className="hidden px-6 py-4 text-sm text-slate-600 md:table-cell tabular-nums">{holding.shares}</td>
      <td className="hidden px-6 py-4 text-sm text-slate-600 lg:table-cell tabular-nums">{formatMoney(holding.price)}</td>
      <td className="px-6 py-4">
        <p className="text-sm font-semibold text-slate-900 tabular-nums">{formatMoney(holding.value)}</p>
        <p className={`text-xs font-medium tabular-nums ${gain >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          {gain >= 0 ? '+' : ''}{formatMoney(gain)} ({formatPercent(gainPct)})
        </p>
      </td>
      <td className="hidden px-6 py-4 sm:table-cell">
        <Sparkline data={spark} color={gainPct >= 0 ? '#10b981' : '#f43f5e'} />
      </td>
    </tr>
  )
}
