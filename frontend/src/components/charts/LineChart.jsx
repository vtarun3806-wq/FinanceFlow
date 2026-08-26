import { useState } from 'react'
import { formatMoneyCompact, formatMonthYear } from '../../utils/format.js'

export default function LineChart({ data, height = 260, color = '#4f46e5', yKey = 'value', xKey = 'label', area = true }) {
  const [hover, setHover] = useState(null)
  const width = 800
  const paddingX = 12
  const paddingY = 16
  const innerW = width - paddingX * 2
  const innerH = height - paddingY * 2

  const values = data.map((d) => d[yKey])
  const min = Math.min(...values) * 0.96
  const max = Math.max(...values) * 1.04

  const xFor = (i) => paddingX + (i / (data.length - 1)) * innerW
  const yFor = (v) => paddingY + (1 - (v - min) / (max - min)) * innerH

  const points = data.map((d, i) => [xFor(i), yFor(d[yKey])])
  const linePath = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ')
  const areaPath = `${linePath} L${xFor(data.length - 1)},${height - paddingY} L${xFor(0)},${height - paddingY} Z`

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        preserveAspectRatio="none"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={`area-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={paddingX}
            x2={width - paddingX}
            y1={paddingY + f * innerH}
            y2={paddingY + f * innerH}
            stroke="#f1f5f9"
            strokeDasharray="4 4"
          />
        ))}
        {area && <path d={areaPath} fill={`url(#area-${color.replace('#', '')})`} />}
        <path d={linePath} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {points.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={hover === i ? 5 : 3}
            fill={color}
            stroke="#fff"
            strokeWidth="2"
            className="transition-all"
            onMouseEnter={() => setHover(i)}
          />
        ))}
        {hover !== null && (
          <g>
            <line
              x1={points[hover][0]}
              x2={points[hover][0]}
              y1={paddingY}
              y2={height - paddingY}
              stroke="#cbd5e1"
              strokeDasharray="4 4"
            />
          </g>
        )}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute -top-9 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-pop"
          style={{ left: `${(points[hover][0] / width) * 100}%` }}
        >
          {formatMonthYear(data[hover][xKey])} · {formatMoneyCompact(data[hover][yKey])}
        </div>
      )}
      <div className="flex justify-between px-1 pt-1 text-[10px] font-medium text-slate-400">
        <span>{formatMonthYear(data[0][xKey])}</span>
        <span>{formatMonthYear(data[data.length - 1][xKey])}</span>
      </div>
    </div>
  )
}
