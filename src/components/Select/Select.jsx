import { cn } from '../../utils/classNames';

export default function Select({
  label,
  id,
  name,
  error,
  helperText,
  required = false,
  options = [],
  placeholder,
  className = '',
  containerClassName = '',
  ...rest
}) {
  const selectId = id || name;

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-text">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}

      <select
        id={selectId}
        name={name}
        className={cn(
          'w-full cursor-pointer rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-text transition-[border-color,box-shadow] duration-150',
          'focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          error ? 'border-danger focus:border-danger focus:ring-danger/15' : 'border-border',
          className
        )}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-text-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
