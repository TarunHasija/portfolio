export function GitSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-t border-dashed motion-safe:animate-pulse"
    >
      <div className="section-heading"><div className="h-6 w-52 rounded bg-muted" /></div>
      <div className="px-6 py-4"><div className="h-10 max-w-lg rounded bg-muted" /></div>
      <div className="grid grid-cols-3 divide-x border-y">
        {[0, 1, 2].map((item) => <div key={item} className="px-4 py-4 sm:px-6">
          <div className="h-3 w-16 rounded bg-muted" /><div className="mt-2 h-7 w-12 rounded bg-muted" />
        </div>)}
      </div>
      <div className="p-3 sm:p-5">
      <div className="flex w-max pb-1">
        {Array.from({ length: 53 }, (_, week) => (
          <div key={week} className="w-[13px]">
            <div className="mb-2 h-4" />
            {Array.from({ length: 7 }, (_, day) => (
              <div
                key={day}
                className="flex size-[13px] items-center justify-center"
              >
                <div className="size-[9px] rounded-full bg-muted" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex h-4 items-center justify-center">
        <div className="h-2 w-24 rounded-md bg-muted" />
      </div>
      </div>
    </div>
  );
}
