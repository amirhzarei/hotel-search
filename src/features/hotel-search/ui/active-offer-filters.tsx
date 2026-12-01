import Link from "next/link";
import type { OfferOptions } from "../model/offer-options";
import type { HotelSearch } from "../model/search";
import { searchHref } from "../model/search-query";
import { formatCount } from "./hotel-result-format";

export function ActiveOfferFilters({ search, options }: { search: HotelSearch; options: OfferOptions }) {
  const prices = [
    options.minPrice === undefined ? "" : `از ${formatCount(options.minPrice)}`,
    options.maxPrice === undefined ? "" : `تا ${formatCount(options.maxPrice)}`,
  ].filter(Boolean).join(" ");
  const filters = options.stars.map((star) => ({
    label: `${formatCount(star)} ستاره`,
    href: searchHref(search, { ...options, stars: options.stars.filter((value) => value !== star) }),
  }));
  if (prices) filters.unshift({
    label: `${prices} تومان`,
    href: searchHref(search, { ...options, minPrice: undefined, maxPrice: undefined }),
  });
  if (!filters.length) return null;

  return (
    <ul className="hidden flex-wrap gap-2 border-t border-slate-100 pt-2 md:flex" aria-label="فیلترهای فعال">
      {filters.map(({ label, href }) => (
        <li key={href}>
          <Link href={href} prefetch={false} scroll={false} aria-label={`حذف فیلتر ${label}`} className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-teal-50 px-3 text-sm text-teal-900 hover:bg-teal-100">
            {label}<span aria-hidden="true">×</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
