import { cn } from '../../utils/classNames';

export default function Input({
  label,
  id,
  name,
  error,
  helperText,
  leftIcon,
  required = false,
  className = '',
  containerClassName = '',
  ...rest
}) {
  const inputId = id || name;

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 inline-flex text-text-muted">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          name={name}
          className={cn(
            'w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted transition-[border-color,box-shadow] duration-150',
            'focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15',
            'disabled:opacity-60 disabled:cursor-not-allowed',
            error
              ? 'border-danger focus:border-danger focus:ring-danger/15'
              : 'border-border',
            leftIcon && 'pl-9',
            className
          )}
          {...rest}
        />
      </div>

      {/* Only one of error / helperText is ever shown */}
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-text-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
