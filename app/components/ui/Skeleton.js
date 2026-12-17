export function Skeleton({ className = "h-4 w-full" }) {
  return <div aria-hidden="true" className={`rounded-md skeleton-shimmer ${className}`} />;
}

export function CollegeGridSkeleton({ count = 6 }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      aria-busy="true"
      aria-label="Loading colleges"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="rounded-xl border border-[#e3ddd1] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-16" />
          </div>
          <Skeleton className="h-6 w-4/5" />
          <div className="space-y-2 pt-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-10 w-full mt-4" />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div
      className="rounded-xl overflow-hidden border border-[#e3ddd1] bg-white"
      aria-busy="true"
      aria-label="Loading table"
    >
      <div className="h-12 bg-[#0f5c56]/10 skeleton-shimmer" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="grid grid-cols-4 gap-4 p-4 border-t border-[#e3ddd1]">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}
