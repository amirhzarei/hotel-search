const skeletons = ["first", "second"];

export function ResultsLoading() {
  return (
    <div role="status">
      <span className="sr-only">در حال بررسی ظرفیت و قیمت هتل‌ها</span>
      <div aria-hidden="true" className="grid gap-3 motion-safe:animate-pulse">
        <div className="loading-shape mb-1 h-4 w-24" />
        {skeletons.map((key) => (
          <div key={key} className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,0.42fr)] sm:gap-6 sm:p-5">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="grid min-w-0 flex-1 gap-2">
                  <div className="loading-shape h-5 w-36 max-w-full" />
                  <div className="loading-shape h-4 w-28 max-w-full bg-slate-100" />
                </div>
                <div className="loading-shape h-7 w-14 bg-slate-100" />
              </div>
              <div className="mt-4 flex gap-2">
                <div className="loading-shape h-7 w-15 bg-slate-100" />
                <div className="loading-shape h-7 w-18 bg-slate-100" />
                <div className="loading-shape h-7 w-12 bg-slate-100" />
              </div>
            </div>
            <div className="grid gap-2 rounded-xl bg-slate-50 p-3 sm:p-4">
              <div className="loading-shape h-3 w-24" />
              <div className="loading-shape h-5 w-28" />
              <div className="loading-shape h-4 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
