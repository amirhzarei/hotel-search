"use client";

import type { OfferOptions } from "../model/offer-options";
import type { HotelSearch } from "../model/search";
import { formatCount } from "./hotel-result-format";
import { OfferControls } from "./offer-controls";
import { ResultsPanel } from "./results-panel";

export function OfferFiltersPanel({ search, options, offerPrices }: {
  search: HotelSearch;
  options: OfferOptions;
  offerPrices: readonly number[];
}) {
  const filterCount = options.stars.length + Number(options.minPrice !== undefined || options.maxPrice !== undefined);
  const trigger = filterCount > 0 ? `فیلتر و مرتب‌سازی (${formatCount(filterCount)})` : "فیلتر و مرتب‌سازی";

  return (
    <ResultsPanel title="فیلتر و مرتب‌سازی نتایج" titleId="offer-filters-heading" trigger={trigger}>
      {(close) => <OfferControls search={search} applied={options} offerPrices={offerPrices} onApply={close} />}
    </ResultsPanel>
  );
}
