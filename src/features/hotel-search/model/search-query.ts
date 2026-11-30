import { searchFields, type HotelSearch, type SearchInput } from "./search";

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

export function searchHref(search: HotelSearch): string {
  const query = new URLSearchParams({
    destination: search.destination,
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    rooms: String(search.rooms),
    guests: String(search.guests),
  });
  return `/?${query.toString()}`;
}
