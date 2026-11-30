const skeletons = ["first", "second"];

export function ResultsLoading() {
  return (
    <div role="status">
      <p className="mb-3 text-sm text-slate-700">در حال بررسی ظرفیت و قیمت هتل‌ها…</p>
      <div aria-hidden="true" className="grid gap-3 motion-safe:animate-pulse">
        {skeletons.map((key) => (
          <div key={key} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,0.42fr)]">
            <div className="flex flex-col gap-3">
              <div className="h-5 w-2/5 rounded bg-slate-200" />
              <div className="h-4 w-3/5 rounded bg-slate-100" />
              <div className="h-6 w-1/2 rounded bg-slate-100" />
            </div>
            <div className="h-20 rounded-xl bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
