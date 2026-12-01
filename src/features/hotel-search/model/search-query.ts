import { searchFields, type HotelSearch, type SearchInput } from "./search";
import { defaultOfferSort, parseOfferOptions, type OfferOptions } from "./offer-options";

export type SearchQuery = Record<string, string | string[] | undefined>;

export function readSearchQuery(query: SearchQuery): SearchInput | undefined {
  if (!searchFields.some((field) => query[field] !== undefined)) return;

  return {
    destination: readParameter(query.destination),
    checkIn: readParameter(query.checkIn),
    checkOut: readParameter(query.checkOut),
    rooms: readParameter(query.rooms),
    guests: readParameter(query.guests),
  };
}

function readParameter(value: SearchQuery[string]): string {
  return typeof value === "string" && value.length <= 32 ? value : "";
}

export function readOfferOptions(query: SearchQuery): OfferOptions {
  const stars = Array.isArray(query.stars) ? query.stars : [readParameter(query.stars)];

  return parseOfferOptions({
    minPrice: readParameter(query.minPrice),
    maxPrice: readParameter(query.maxPrice),
    sort: readParameter(query.sort),
    stars,
  }).options;
}

export function searchValues(search: HotelSearch): SearchInput {
  return {
    destination: search.destination,
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    rooms: String(search.rooms),
    guests: String(search.guests),
  };
}

export function searchMatchesQuery(search: HotelSearch, query: URLSearchParams): boolean {
  const values = searchValues(search);
  return searchFields.every((field) => query.getAll(field).length === 1 && query.get(field) === values[field]);
}

export function searchHref(search: HotelSearch, options?: OfferOptions): string {
  const query = new URLSearchParams(searchValues(search));
  if (options) {
    if (options.minPrice !== undefined) query.set("minPrice", String(options.minPrice));
    if (options.maxPrice !== undefined) query.set("maxPrice", String(options.maxPrice));
    for (const star of options.stars) query.append("stars", String(star));
    if (options.sort !== defaultOfferSort) query.set("sort", options.sort);
  }

  return `/?${query.toString()}`;
}
