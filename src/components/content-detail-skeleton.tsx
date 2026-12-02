export function ContentDetailSkeleton() {
  return (
    <main className="flex-1">
      <div
        className="mx-auto w-full max-w-3xl animate-pulse space-y-8 px-6 py-16 sm:px-8 sm:py-20"
        aria-busy="true"
        aria-label="Loading"
      >
        <div className="space-y-3 border-b border-border/80 pb-8">
          <div className="h-4 w-24 rounded bg-muted" />
          <div className="h-10 w-2/3 max-w-md rounded bg-muted" />
          <div className="h-5 w-full max-w-prose rounded bg-muted" />
        </div>
        <div className="space-y-3">
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-4/5 rounded bg-muted" />
        </div>
      </div>
    </main>
  );
}