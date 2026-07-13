import Skeleton from './Skeleton';

export default function CardGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <Skeleton variant="rect" className="h-24 w-full" />
          <Skeleton variant="text" className="mt-4 h-4 w-3/4" />
          <Skeleton variant="text" className="mt-2 h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}
