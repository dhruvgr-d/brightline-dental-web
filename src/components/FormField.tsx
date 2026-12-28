import type { ContactField } from '../utils/validation.ts'

type FieldElement = HTMLInputElement | HTMLTextAreaElement

type FormFieldProps = {
  id: ContactField
  label: string
  value: string
  error: string
  placeholder: string
  autoComplete: string
  multiline?: boolean
  inputRef: (node: FieldElement | null) => void
  onChange: (value: string) => void
  onBlur: () => void
}

export function FormField({
  id,
  label,
  value,
  error,
  placeholder,
  autoComplete,
  multiline = false,
  inputRef,
  onChange,
  onBlur,
}: FormFieldProps) {
  const errorId = `${id}-error`
  const describedBy = error === '' ? undefined : errorId
  const invalid = error !== ''
  const fieldClass = invalid
    ? 'mt-1 w-full rounded-md border border-red-600 bg-white px-3 py-2 text-sm text-ink'
    : 'mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink'

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        <span className="text-red-700" aria-hidden="true">
          {' '}
          *
        </span>
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={id}
          ref={inputRef}
          value={value}
          rows={5}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-required="true"
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={fieldClass}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
        />
      ) : (
        <input
          id={id}
          name={id}
          ref={inputRef}
          type={id === 'email' ? 'email' : id === 'phone' ? 'tel' : 'text'}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-required="true"
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={fieldClass}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
        />
      )}
      {error === '' ? null : (
        <p id={errorId} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
