import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';
import Loader from '../Loader/Loader';

const button = cva(
  'inline-flex items-center justify-center font-medium border border-transparent cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-rose/35 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'bg-rose text-white hover:enabled:bg-rose-dark active:enabled:bg-rose-dark',
        secondary: 'bg-blush text-rose-contrast hover:enabled:bg-[#d2a0b6] active:enabled:bg-[#c794ac]',
        outline: 'bg-surface text-rose border-rose hover:enabled:bg-muted active:enabled:bg-misty',
        ghost: 'bg-transparent text-rose hover:enabled:bg-muted active:enabled:bg-misty',
        danger: 'bg-danger text-white hover:enabled:bg-danger-dark active:enabled:bg-danger-dark',
        link: 'bg-transparent text-rose border-none p-0 underline-offset-4 hover:enabled:underline',
      },
      size: {
        xs: 'text-xs px-2.5 py-1.5 rounded-md gap-1',
        sm: 'text-[0.8125rem] px-3 py-2 rounded-md gap-1.5',
        md: 'text-sm px-4 py-2.5 rounded-lg gap-2',
        lg: 'text-base px-5 py-3 rounded-lg gap-2',
        xl: 'text-lg px-6 py-3.5 rounded-xl gap-2.5',
      },
      isIconOnly: {
        true: 'aspect-square px-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
);

/**
 * Button — the most reused primitive in the app. Same public API as
 * Day 4/5 (variant, size, disabled, loading, leftIcon, isIconOnly) —
 * only the internals moved from a CSS Module lookup to cva.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon = null,
  isIconOnly = false,
  type = 'button',
  className = '',
  onClick,
  ...rest
}) {
  const isDisabled = disabled || loading;
  const isLightText = variant === 'primary' || variant === 'danger';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={cn(button({ variant, size, isIconOnly }), className)}
      {...rest}
    >
      {loading ? (
        <>
          <Loader size="xs" inverted={isLightText} />
          {!isIconOnly && <span className="ml-1.5">Loading...</span>}
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          {children}
        </>
      )}
    </button>
  );
}
