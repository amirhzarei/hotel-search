import { Suspense } from "react";
import { destinations } from "../model/destinations";
import type { HotelSearchResponse } from "../model/hotel-offer";
import type { OfferOptions } from "../model/offer-options";
import type { HotelSearch } from "../model/search";
import { formatStayDate, type IsoDate } from "../model/stay-date";
import { ActiveOfferFilters } from "./active-offer-filters";
import { EditSearchPanel } from "./edit-search-panel";
import { formatCount } from "./hotel-result-format";
import { OfferFiltersPanel } from "./offer-filters-panel";
import { ResultsToolbarSurface } from "./results-toolbar-surface";

function UnavailableFilters({ loading }: { loading?: boolean }) {
  return (
    <button type="button" disabled aria-busy={loading} className="min-h-11 shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-500">
      فیلتر و مرتب‌سازی
    </button>
  );
}

async function FiltersControl({ search, options, response }: {
  search: HotelSearch;
  options: OfferOptions;
  response: Promise<HotelSearchResponse>;
}) {
  const result = await response;
  if (!result.ok || !result.offers.length) return <UnavailableFilters />;
  return <OfferFiltersPanel search={search} options={options} offerPrices={result.offers.map(({ totalStayPrice }) => totalStayPrice)} />;
}

export function ResultsToolbar({ search, options, today, response }: {
  search: HotelSearch;
  options: OfferOptions;
  today: IsoDate;
  response: Promise<HotelSearchResponse>;
}) {
  return (
    <ResultsToolbarSurface>
      <div className="flex items-center justify-center gap-2 md:justify-between md:gap-4">
        <p className="hidden min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1 text-sm leading-6 text-slate-700 md:flex">
          <strong className="text-slate-950">{destinations[search.destination]}</strong>
          <span>{formatStayDate(search.checkIn)} تا {formatStayDate(search.checkOut)}</span>
          <span>{formatCount(search.rooms)} اتاق · {formatCount(search.guests)} مسافر</span>
        </p>
        <div className="grid w-full grid-cols-2 items-center gap-2 md:flex md:w-auto md:shrink-0">
          <EditSearchPanel search={search} today={today} />
          <Suspense fallback={<UnavailableFilters loading />}>
            <FiltersControl search={search} options={options} response={response} />
          </Suspense>
        </div>
      </div>
      <div className="empty:hidden md:mt-2">
        <ActiveOfferFilters search={search} options={options} />
      </div>
    </ResultsToolbarSurface>
  );
}
