import { forwardRef } from 'react'

const Textarea = forwardRef(function Textarea({ label, error, hint, className = '', id, ...props }, ref) {
  const textareaId = id || props.name
  return (
    <div className={className}>
      {label && (
        <label htmlFor={textareaId} className="label">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        className={`input min-h-[96px] resize-y ${error ? '!border-rose-500 focus:!ring-rose-500/30' : ''}`}
        {...props}
      />
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  )
})

export default Textarea
