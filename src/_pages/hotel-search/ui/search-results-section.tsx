import { Suspense } from "react";
import { destinations, formatStayDate, nightsBetween, ResultsHeading, searchHref, type HotelSearch, type IsoDate, type OfferOptions } from "@/features/hotel-search";
import { formatCount, HotelResults, ResultsLoading, ResultsToolbar, searchHotels } from "@/features/hotel-search/index.server";

export function SearchResultsSection({ search, options, today }: { search: HotelSearch; options: OfferOptions; today: IsoDate }) {
  const nightCount = nightsBetween(search.checkIn, search.checkOut);
  const href = searchHref(search);
  const response = searchHotels(search);

  return (
    <section aria-labelledby="hotel-results-heading" className="mt-7 sm:mt-9">
      <header className="mb-4">
        <ResultsHeading searchHref={href}>
          هتل‌های {destinations[search.destination]}
        </ResultsHeading>
        <p className="mt-2 text-sm leading-7 text-slate-700 sm:text-base">
          از {formatStayDate(search.checkIn)} تا {formatStayDate(search.checkOut)}،
          {" "}{formatCount(nightCount)} شب، {formatCount(search.rooms)} اتاق و {formatCount(search.guests)} مسافر
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-600">نام هتل‌ها، قیمت‌ها و ظرفیت‌ها نمونه‌اند.</p>
      </header>
      <ResultsToolbar search={search} options={options} today={today} response={response} />
      <Suspense key={href} fallback={<ResultsLoading />}>
        <HotelResults search={search} options={options} response={response} />
      </Suspense>
    </section>
  );
}
