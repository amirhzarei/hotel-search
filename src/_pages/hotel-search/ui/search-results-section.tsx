import { Suspense } from "react";
import { destinations, formatStayDate, nightsBetween, OfferControls, searchHref, type HotelSearch, type OfferOptions } from "@/features/hotel-search";
import { formatCount, HotelResults, ResultsLoading } from "@/features/hotel-search/index.server";

export function SearchResultsSection({ search, options }: { search: HotelSearch; options: OfferOptions }) {
  const nightCount = nightsBetween(search.checkIn, search.checkOut);

  return (
    <section aria-labelledby="hotel-results-heading" className="mt-7 sm:mt-9">
      <header className="mb-4">
        <h2 id="hotel-results-heading" className="text-2xl font-bold sm:text-3xl">
          هتل‌های {destinations[search.destination]}
        </h2>
        <p className="mt-2 text-sm leading-7 text-slate-700 sm:text-base">
          از {formatStayDate(search.checkIn)} تا {formatStayDate(search.checkOut)}،
          {" "}{formatCount(nightCount)} شب، {formatCount(search.rooms)} اتاق و {formatCount(search.guests)} مسافر
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-600">نام هتل‌ها، قیمت‌ها و ظرفیت‌ها نمونه‌اند.</p>
      </header>
      <OfferControls search={search} applied={options} />
      <Suspense key={searchHref(search, options)} fallback={<ResultsLoading />}>
        <HotelResults search={search} options={options} />
      </Suspense>
    </section>
  );
}
