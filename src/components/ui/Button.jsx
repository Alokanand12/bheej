import './Button.css';

function Button({
  children,
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
  onClick,
  ...props
}) {
  const isDisabled = disabled || loading;
  const classes = [
    'ks-btn',
    `ks-btn--${variant}`,
    loading ? 'ks-btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={isDisabled}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="ks-btn__spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}

export default Button;
