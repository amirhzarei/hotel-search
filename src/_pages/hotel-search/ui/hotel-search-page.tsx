import {
  HotelSearchForm,
  readOfferOptions,
  readSearchQuery,
  searchDefaults,
  searchFields,
  SearchNavigation,
  todayInTehran,
  validateSearch,
  type SearchQuery,
} from "@/features/hotel-search";
import { HotelSearchShell } from "./hotel-search-shell";
import { SearchResultsSection } from "./search-results-section";

export async function HotelSearchPage({ searchParams }: { searchParams: Promise<SearchQuery> }) {
  const query = await searchParams;
  const input = readSearchQuery(query);
  const today = todayInTehran();
  const result = input ? validateSearch(input, today) : undefined;
  const initial = input ?? searchDefaults;
  const search = result?.ok ? result.search : undefined;

  return (
    <HotelSearchShell hasSearch={Boolean(search)}>
      <SearchNavigation>
        {search ? <SearchResultsSection search={search} options={readOfferOptions(query)} today={today} /> : (
          <HotelSearchForm
            key={JSON.stringify(searchFields.map((field) => initial[field]))}
            initial={initial}
            initialErrors={result && !result.ok ? result.errors : {}}
            today={today}
          />
        )}
      </SearchNavigation>
    </HotelSearchShell>
  );
}
