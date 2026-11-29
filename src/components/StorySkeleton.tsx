export function StorySkeleton() {
  return (
    <div
      className="space-y-10 animate-pulse pt-2"
      aria-busy="true"
      aria-label="স্টোরি ইন্টেলিজেন্স লোড হচ্ছে"
    >
      {/* Header Skeleton */}
      <div className="space-y-4 max-w-3xl">
        <div className="h-9 w-28 rounded-full bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-3 w-48 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-10 w-full rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-10 w-4/5 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-5 w-full rounded bg-[#efede6] dark:bg-[#171a24]" />
        <div className="flex gap-6 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
          <div className="h-4 w-24 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
          <div className="h-4 w-28 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
          <div className="h-4 w-20 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
        </div>
      </div>

      {/* Overview & Sources Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-6 sm:p-8 space-y-5">
            <div className="h-6 w-44 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="space-y-2.5">
                  <div className="h-4 w-32 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
                  <div className="h-3 w-full rounded bg-[#efede6] dark:bg-[#171a24]" />
                  <div className="h-3 w-5/6 rounded bg-[#efede6] dark:bg-[#171a24]" />
                  <div className="h-3 w-24 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Skeleton */}
          <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-6 sm:p-8 space-y-5">
            <div className="h-6 w-40 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-3 h-3 rounded-full bg-[#e8e5dc] dark:bg-[#1d212d] mt-1.5 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-36 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
                  <div className="h-5 w-3/4 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
                  <div className="h-3 w-full rounded bg-[#efede6] dark:bg-[#171a24]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source Coverage Skeleton */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow p-6 space-y-4">
            <div className="h-5 w-36 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
            <div className="h-3 w-full rounded-full bg-[#e8e5dc] dark:bg-[#1d212d]" />
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-black/[0.05] dark:border-white/[0.06]">
                <div className="space-y-1.5">
                  <div className="h-4 w-24 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
                  <div className="h-3 w-36 rounded bg-[#efede6] dark:bg-[#171a24]" />
                </div>
                <div className="h-6 w-10 rounded-full bg-[#e8e5dc] dark:bg-[#1d212d]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
