import Skeleton from './Skeleton';

export default function StatCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
      <Skeleton variant="circle" className="h-9 w-9" />
      <Skeleton variant="text" className="mt-4 h-7 w-20" />
      <Skeleton variant="text" className="mt-2 h-3 w-28" />
    </div>
  );
}
