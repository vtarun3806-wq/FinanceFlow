import { forwardRef } from 'react'

const MoneyInput = forwardRef(function MoneyInput(
  { label, error, hint, prefix = '$', className = '', id, ...props },
  ref
) {
  const inputId = id || props.name
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-medium text-slate-400">
          {prefix}
        </span>
        <input
          ref={ref}
          id={inputId}
          type="text"
          inputMode="decimal"
          className={`input pl-8 tabular-nums ${error ? '!border-rose-500 focus:!ring-rose-500/30' : ''}`}
          {...props}
        />
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  )
})

export default MoneyInput
