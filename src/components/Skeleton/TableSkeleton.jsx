import Skeleton from './Skeleton';

export default function TableSkeleton({ columns = 4, rows = 6 }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex gap-4 border-b border-border px-4 py-3">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-3 w-20" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-4 border-b border-border px-4 py-3.5 last:border-b-0">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton
              key={colIndex}
              className="h-3"
              style={{ width: colIndex === 0 ? '40%' : `${60 - colIndex * 10}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
