function Input({
  label,
  name,
  value,
  onChange,
  error = '',
  type = 'text',
  placeholder = '',
}) {
  const inputId = `field-${name}`

  return (
    <div className="field">
      <label htmlFor={inputId} className="field-label">
        {label}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? 'field-input invalid' : 'field-input'}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default Input