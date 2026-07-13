import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../Button/Button';
import { cn } from '../../utils/classNames';

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
      <Button
        variant="outline"
        size="sm"
        isIconOnly
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </Button>

      <div className="flex items-center gap-1">
        {pageNumbers.map((entry, index) =>
          entry === 'ellipsis' ? (
            <span key={`ellipsis-${index}`} className="px-1 text-text-muted">
              …
            </span>
          ) : (
            <button
              key={entry}
              onClick={() => onPageChange(entry)}
              aria-current={entry === page ? 'page' : undefined}
              className={cn(
                'inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-transparent px-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-muted',
                entry === page && 'bg-rose font-semibold text-white hover:bg-rose'
              )}
            >
              {entry}
            </button>
          )
        )}
      </div>

      <Button
        variant="outline"
        size="sm"
        isIconOnly
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </Button>
    </nav>
  );
}

/** Builds a compact [1, 'ellipsis', 4, 5, 6, 'ellipsis', 12] style page list. */
function getPageNumbers(page, totalPages) {
  const delta = 1;
  const range = [];
  const withEllipses = [];
  let lastShown;

  for (let i = 1; i <= totalPages; i += 1) {
    if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
      range.push(i);
    }
  }

  range.forEach((i) => {
    if (lastShown && i - lastShown > 1) {
      withEllipses.push('ellipsis');
    }
    withEllipses.push(i);
    lastShown = i;
  });

  return withEllipses;
}
