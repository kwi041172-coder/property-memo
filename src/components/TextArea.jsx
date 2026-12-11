function TextArea({
  label,
  name,
  value,
  onChange,
  error = '',
  placeholder = '',
  rows = 5,
}) {
  const inputId = `field-${name}`

  return (
    <div className="field">
      <label htmlFor={inputId} className="field-label">
        {label}
      </label>
      <textarea
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className={error ? 'field-input invalid' : 'field-input'}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default TextArea