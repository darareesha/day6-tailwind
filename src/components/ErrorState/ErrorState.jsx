import Button from '../Button/Button';

/**
 * ErrorState — shown when a fetch/request fails. `onRetry` is a callback;
 * the retry button only renders when it's supplied. Kept visually distinct
 * from EmptyState (danger-tinted, not muted) since "this broke" and "this
 * is just empty" are different situations for the user to reason about.
 */
export default function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this data. Please try again.',
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-danger-bg bg-danger-bg/40 px-6 py-14 text-center">
      <div className="mb-3 text-4xl">⚠️</div>
      <h4 className="text-sm font-semibold text-danger-text">{title}</h4>
      <p className="mt-1 max-w-sm text-sm text-danger">{description}</p>
      {onRetry && (
        <Button variant="danger" size="sm" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
