type FieldProps = {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  hint?: string
  type?: string
}

export function Field({ label, placeholder, value, onChange, required, hint }: FieldProps) {
  return (
    <div className="field">
      <label className="field-label">
        {label}{required && <span>*</span>}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        required={required}
      />
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  )
}