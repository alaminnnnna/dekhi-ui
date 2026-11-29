export function SkeletonLoader() {
  return (
    <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="সংবাদ লোড হচ্ছে">
      <div className="rounded-[28px] bg-white dark:bg-[#13161f] dekhi-card-shadow overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 aspect-[16/10] bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="h-3 w-36 bg-[#e8e5dc] dark:bg-[#1d212d] rounded" />
            <div className="h-8 w-full bg-[#e8e5dc] dark:bg-[#1d212d] rounded" />
            <div className="h-8 w-4/5 bg-[#e8e5dc] dark:bg-[#1d212d] rounded" />
            <div className="h-4 w-full bg-[#efede6] dark:bg-[#171a24] rounded mt-4" />
            <div className="h-4 w-5/6 bg-[#efede6] dark:bg-[#171a24] rounded" />
          </div>
          <div className="h-4 w-44 bg-[#e8e5dc] dark:bg-[#1d212d] rounded" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="rounded-3xl bg-white dark:bg-[#13161f] dekhi-card-shadow overflow-hidden"
          >
            <div className="aspect-[4/3] bg-[#e8e5dc] dark:bg-[#1d212d]" />
            <div className="p-5 space-y-3">
              <div className="h-3 w-28 bg-[#e8e5dc] dark:bg-[#1d212d] rounded" />
              <div className="h-5 w-full bg-[#e8e5dc] dark:bg-[#1d212d] rounded" />
              <div className="h-5 w-3/4 bg-[#e8e5dc] dark:bg-[#1d212d] rounded" />
              <div className="h-3 w-40 bg-[#efede6] dark:bg-[#171a24] rounded pt-2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
