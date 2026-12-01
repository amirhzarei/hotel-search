"use client";

import Link from "next/link";
import { hasOfferFilters, offerSortLabels, type OfferOptions } from "../model/offer-options";
import type { HotelSearch } from "../model/search";
import { searchHref, searchValues } from "../model/search-query";
import { useOfferControls } from "../model/use-offer-controls";
import { ControlSelect } from "./control-select";
import { OfferPriceRange } from "./offer-price-range";
import { OfferStarFilter } from "./offer-star-filter";

const sortOptions = Object.entries(offerSortLabels);

export function OfferControls({ search, applied, offerPrices }: {
  search: HotelSearch;
  applied: OfferOptions;
  offerPrices: readonly number[];
}) {
  const { isPending, apply } = useOfferControls(search);
  const appliedHref = searchHref(search, applied);
  const resetHref = hasOfferFilters(applied) ? searchHref(search, { stars: [], sort: applied.sort }) : undefined;

  return (
    <form
      action="/"
      method="get"
      autoComplete="off"
      aria-label="فیلتر و مرتب‌سازی نتایج"
      aria-busy={isPending}
      onSubmit={apply}
      className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
    >
      {Object.entries(searchValues(search)).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <div key={appliedHref} className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,0.8fr)]">
        <OfferPriceRange key={offerPrices.join(",")} applied={applied} offerPrices={offerPrices} />
        <OfferStarFilter selected={applied.stars} />
        <div>
          <label htmlFor="hotel-offer-sort" className="mb-2 block text-sm font-bold text-slate-800">مرتب‌سازی</label>
          <ControlSelect id="hotel-offer-sort" name="sort" defaultValue={applied.sort}>
            {sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </ControlSelect>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" aria-disabled={isPending} className="min-h-11 rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white hover:bg-teal-800 aria-disabled:cursor-wait aria-disabled:bg-teal-800">
          {isPending ? "در حال اعمال…" : "اعمال فیلتر و مرتب‌سازی"}
        </button>
        {resetHref ? (
          <Link href={resetHref} scroll={false} prefetch={false} className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-teal-800 underline underline-offset-4">
            پاک کردن فیلترها
          </Link>
        ) : null}
        <span role="status" className="sr-only">{isPending ? "در حال به‌روزرسانی نتایج" : ""}</span>
      </div>
    </form>
  );
}
