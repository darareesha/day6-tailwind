import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';

const card = cva('rounded-2xl border border-border bg-surface p-5', {
  variants: {
    variant: {
      default: 'shadow-soft',
      elevated: 'shadow-lg',
      flat: 'shadow-none',
      interactive:
        'shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer',
    },
  },
  defaultVariants: { variant: 'default' },
});

/**
 * Card — a generic content container. `title`, `description`, `actions`,
 * `footer` and `children` are all optional. New in Day 6: a `variant` prop
 * (default / elevated / flat / interactive) so stat cards, clickable list
 * cards, and plain content cards all come from the same component.
 */
export default function Card({
  title,
  description,
  actions,
  footer,
  children,
  variant = 'default',
  className = '',
  ...rest
}) {
  return (
    <div className={cn(card({ variant }), className)} {...rest}>
      {(title || actions) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-base font-semibold text-text">{title}</h3>}
            {description && <p className="mt-1 text-sm text-text-secondary">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </div>
      )}

      {children}

      {footer && <div className="mt-4 border-t border-border pt-3">{footer}</div>}
    </div>
  );
}
