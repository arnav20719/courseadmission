export function Skeleton({ className = "h-4 w-full" }) {
  return <div aria-hidden="true" className={`rounded-[6px] skeleton-shimmer ${className}`} />;
}

export function CollegeGridSkeleton({ count = 6 }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      aria-busy="true"
      aria-label="Loading colleges"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between rounded-[6px] border border-[#e2e8f0] bg-white p-6 space-y-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-4 w-20" />
            </div>
            <Skeleton className="h-6 w-11/12" />
            <Skeleton className="h-5 w-3/5" />
            <div className="space-y-2 pt-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
          <div className="border-t border-[#e2e8f0] pt-4 flex items-center justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div
      className="overflow-hidden border border-[#e2e8f0] bg-white"
      aria-busy="true"
      aria-label="Loading table"
    >
      <div className="h-11 bg-[#f1f5f9] skeleton-shimmer" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="grid grid-cols-4 gap-4 p-4 border-t border-[#e2e8f0]">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}
