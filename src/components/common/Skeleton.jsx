export function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-[14px] bg-ink/8 dark:bg-white/8 ${className}`}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-[14px] bg-surface dark:bg-dark-surface p-3 shadow-(--shadow-soft) border border-ink/5 dark:border-white/5">
      <Skeleton className="aspect-[3/2] w-full rounded-[10px]" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-1/2" />
      <div className="mt-3 flex justify-between">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  );
}
