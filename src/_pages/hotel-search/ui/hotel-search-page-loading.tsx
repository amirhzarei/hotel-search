import { HotelSearchShell } from "./hotel-search-shell";

export function HotelSearchPageLoading() {
  return (
    <HotelSearchShell>
      <div role="status" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-950/5 sm:p-8">
        <p className="mb-4 text-sm text-slate-700">در حال بارگذاری جست‌وجو…</p>
        <div aria-hidden="true" className="grid grid-cols-2 gap-3 motion-safe:animate-pulse lg:grid-cols-5">
          {["destination", "checkIn", "checkOut", "rooms", "guests"].map((field) => (
            <div key={field} className="h-12 rounded-xl bg-slate-100 first:col-span-2 lg:first:col-span-1" />
          ))}
        </div>
      </div>
    </HotelSearchShell>
  );
}
