import { pct } from '../../utils/format.js'

export default function ProgressBar({ value, max = 100, color = 'bg-primary-600', track = 'bg-slate-100', height = 'h-2', showLabel = false, label }) {
  const percent = pct(value, max)
  const over = percent > 100
  return (
    <div className="w-full">
      <div className={`w-full overflow-hidden rounded-full ${track} ${height}`}>
        <div
          className={`${height} rounded-full transition-all ${over ? 'bg-rose-500' : color}`}
          style={{ width: `${Math.min(100, percent)}%` }}
        />
      </div>
      {showLabel && (
        <p className={`mt-1.5 text-xs font-medium ${over ? 'text-rose-600' : 'text-slate-500'}`}>
          {label || `${percent.toFixed(0)}%`}
        </p>
      )}
    </div>
  )
}
