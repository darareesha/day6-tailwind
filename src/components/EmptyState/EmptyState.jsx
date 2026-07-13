import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';
import Button from '../Button/Button';

const wrapper = cva('flex flex-col items-center justify-center rounded-2xl border px-6 py-14 text-center', {
  variants: {
    variant: {
      'no-data': 'border-dashed border-border bg-muted',
      'no-results': 'border-dashed border-border bg-muted',
      unauthorized: 'border-warning-bg bg-warning-bg/40',
    },
  },
  defaultVariants: { variant: 'no-data' },
});

const DEFAULTS = {
  'no-data': { icon: '📭', title: 'Nothing here yet' },
  'no-results': { icon: '🔍', title: 'No matches found' },
  unauthorized: { icon: '🔒', title: "You don't have access" },
};

/**
 * EmptyState — three distinct intents sharing one visual family:
 *  - "no-data": a collection that has genuinely never had anything in it
 *    (pair with an "Add your first X" action)
 *  - "no-results": a collection that *has* records, but the current
 *    search/filters matched none (pair with a "Clear filters" action)
 *  - "unauthorized": the signed-in user doesn't have the role/permission
 *    to see this content (see routes/RequireRole.jsx)
 *
 * `icon`, `title`, `description` and `action` all fall back to sensible
 * per-variant defaults but can be overridden.
 */
export default function EmptyState({
  variant = 'no-data',
  icon,
  title,
  description,
  action,
  onClearFilters,
}) {
  const fallback = DEFAULTS[variant] || DEFAULTS['no-data'];

  return (
    <div className={wrapper({ variant })}>
      <div className="mb-3 text-4xl">{icon ?? fallback.icon}</div>
      <h4 className="text-sm font-semibold text-text">{title ?? fallback.title}</h4>
      {description && <p className="mt-1 max-w-sm text-sm text-text-secondary">{description}</p>}

      {variant === 'no-results' && onClearFilters && (
        <div className="mt-4">
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Clear filters
          </Button>
        </div>
      )}

      {action && <div className={cn('mt-4', variant === 'no-results' && onClearFilters && 'mt-2')}>{action}</div>}
    </div>
  );
}
