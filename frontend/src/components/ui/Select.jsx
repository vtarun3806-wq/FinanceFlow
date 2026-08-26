import { forwardRef } from 'react'

const Select = forwardRef(function Select(
  { label, error, hint, options, className = '', children, id, ...props },
  ref
) {
  const selectId = id || props.name
  return (
    <div className={className}>
      {label && (
        <label htmlFor={selectId} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={`input appearance-none pr-9 ${error ? '!border-rose-500 focus:!ring-rose-500/30' : ''}`}
          {...props}
        >
          {children}
        </select>
        <svg
          className="pointer-events-none absolute inset-y-0 right-3 my-auto h-4 w-4 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  )
})

export default Select
