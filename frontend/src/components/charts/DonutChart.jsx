export default function DonutChart({ data, size = 180, thickness = 22, centerLabel, centerValue }) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={thickness}
        />
        {data.map((slice, i) => {
          const fraction = slice.value / total
          const dash = fraction * circumference
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={slice.color}
              strokeWidth={thickness}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
              className="transition-all"
            />
          )
          offset += dash
          return el
        })}
      </svg>
      {(centerLabel || centerValue) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {centerValue && <p className="text-xl font-bold text-slate-900 tabular-nums">{centerValue}</p>}
          {centerLabel && <p className="text-xs font-medium text-slate-500">{centerLabel}</p>}
        </div>
      )}
    </div>
  )
}

export function Legend({ data }) {
  return (
    <ul className="space-y-2.5">
      {data.map((item, i) => (
        <li key={i} className="flex items-center justify-between gap-4 text-sm">
          <span className="flex items-center gap-2 text-slate-600">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
          <span className="font-semibold text-slate-900 tabular-nums">{item.value}</span>
        </li>
      ))}
    </ul>
  )
}
