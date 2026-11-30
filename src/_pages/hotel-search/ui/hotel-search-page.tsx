import {
  destinations,
  formatStayDate,
  HotelSearchForm,
  readSearchQuery,
  searchDefaults,
  searchFields,
  todayInTehran,
  validateSearch,
  type SearchQuery,
} from "@/features/hotel-search";

const formatNumber = new Intl.NumberFormat("fa-IR");

export async function HotelSearchPage({ searchParams }: { searchParams: Promise<SearchQuery> }) {
  const input = readSearchQuery(await searchParams);
  const today = todayInTehran();
  const result = input ? validateSearch(input, today) : undefined;
  const initial = input ?? searchDefaults;
  const search = result?.ok ? result.search : undefined;

  return (
    <main>
      <div className="bg-teal-950 bg-[radial-gradient(ellipse_at_0%_10%,#146957,transparent_72%)] text-white">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
          <h1 id="hotel-search-heading" className="text-3xl font-bold leading-tight sm:text-5xl">
            جست‌وجوی هتل
          </h1>
          <p className="mt-3 max-w-xl leading-8 text-teal-50 sm:mt-4 sm:text-lg">
            مقصد و تاریخ سفرتان را مشخص کنید تا هتل‌های مناسب اقامتتان را پیدا کنید.
          </p>
        </div>
      </div>
      <div className="relative mx-auto -mt-12 max-w-6xl px-4 pb-12 sm:px-8">
        <HotelSearchForm
          key={JSON.stringify(searchFields.map((field) => initial[field]))}
          initial={initial}
          initialErrors={result && !result.ok ? result.errors : {}}
          today={today}
        />
        {search ? (
          <section aria-labelledby="search-summary" className="mt-6 rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:p-6">
            <h2 id="search-summary" className="font-bold text-teal-950">جست‌وجوی هتل در {destinations[search.destination]}</h2>
            <p className="mt-2 text-sm leading-7 text-teal-950 sm:text-base">
              از {formatStayDate(search.checkIn)} تا {formatStayDate(search.checkOut)}،
              {" "}{formatNumber.format(search.rooms)} اتاق و {formatNumber.format(search.guests)} مسافر
            </p>
          </section>
        ) : null}
      </div>
    </main>
  );
}
