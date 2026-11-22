import { useId } from 'react'

/**
 * Accessible field wrapper: label ↔ input via id, error announced through
 * aria-describedby. Renders input, select or textarea based on `as`.
 */
export default function FormField({ label, name, as = 'input', required, error, hint, options = [], className = '', ...rest }) {
  const id = useId()
  const errId = `${id}-err`
  const hintId = `${id}-hint`
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name,
    required,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy,
    className: 'field-input',
    ...rest,
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[0.8rem] font-bold text-ink">
        {label}
        {required ? (
          <span className="ml-0.5 text-crimson" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 font-medium text-muted">(optional)</span>
        )}
      </label>
      {as === 'select' ? (
        <select {...common} className={`${common.className} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%235d5f68' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
          <option value="">Select…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : as === 'textarea' ? (
        <textarea rows={4} {...common} className={`${common.className} resize-y`} />
      ) : (
        <input {...common} />
      )}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-[0.75rem] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-[0.78rem] font-semibold text-crimson" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
