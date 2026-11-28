import './Input.css';

function Input({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  disabled = false,
  className = '',
  ...props
}) {
  const inputClasses = [
    'ks-input-field',
    error ? 'ks-input-field--error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="ks-input-group">
      {label && (
        <label htmlFor={id} className="ks-input-label">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={inputClasses}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <span className="ks-input-error">{error}</span>}
    </div>
  );
}

export default Input;
