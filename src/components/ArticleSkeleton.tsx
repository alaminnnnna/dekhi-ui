export function ArticleSkeleton() {
  return (
    <div
      className="space-y-8 animate-pulse pt-2 max-w-4xl mx-auto"
      aria-busy="true"
      aria-label="প্রতিবেদন লোড হচ্ছে"
    >
      <div className="space-y-4">
        <div className="h-9 w-24 rounded-full bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-3 w-48 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-10 w-full rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-10 w-3/4 rounded bg-[#e8e5dc] dark:bg-[#1d212d]" />
        <div className="h-5 w-5/6 rounded bg-[#efede6] dark:bg-[#171a24]" />
      </div>

      <div className="aspect-[16/9] rounded-[28px] bg-[#e8e5dc] dark:bg-[#1d212d]" />

      <div className="max-w-[68ch] mx-auto space-y-4">
        <div className="h-4 w-full rounded bg-[#efede6] dark:bg-[#171a24]" />
        <div className="h-4 w-11/12 rounded bg-[#efede6] dark:bg-[#171a24]" />
        <div className="h-4 w-full rounded bg-[#efede6] dark:bg-[#171a24]" />
        <div className="h-4 w-4/5 rounded bg-[#efede6] dark:bg-[#171a24]" />
      </div>
    </div>
  );
}
