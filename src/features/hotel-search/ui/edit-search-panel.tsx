"use client";

import type { HotelSearch } from "../model/search";
import { searchHref, searchValues } from "../model/search-query";
import type { IsoDate } from "../model/stay-date";
import { HotelSearchForm } from "./hotel-search-form";
import { ResultsPanel } from "./results-panel";

const headingId = "edit-search-heading";

export function EditSearchPanel({ search, today }: { search: HotelSearch; today: IsoDate }) {
  return (
    <ResultsPanel title="ویرایش جست‌وجو" titleId={headingId} trigger="ویرایش جست‌وجو">
      {(close) => <HotelSearchForm
        key={searchHref(search)}
        initial={searchValues(search)}
        initialErrors={{}}
        today={today}
        headingId={headingId}
        embedded
        onSubmitValid={close}
      />}
    </ResultsPanel>
  );
}
