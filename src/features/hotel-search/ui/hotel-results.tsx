import Link from "next/link";
import type { HotelSearchResponse } from "../model/hotel-offer";
import type { OfferOptions } from "../model/offer-options";
import { rankOffers } from "../model/rank-offers";
import type { HotelSearch } from "../model/search";
import { searchHref } from "../model/search-query";
import { HotelCard } from "./hotel-card";
import { formatCount } from "./hotel-result-format";
import { ResultNotice } from "./result-notice";
import { RetrySearchButton } from "./retry-search-button";

export async function HotelResults({ search, options, response }: {
  search: HotelSearch;
  options: OfferOptions;
  response: Promise<HotelSearchResponse>;
}) {
  const result = await response;

  if (!result.ok) {
    return (
      <ResultNotice
        error
        heading="دریافت نتایج ممکن نشد"
        description="ارتباط با سرویس جست‌وجو برقرار نشد. مشخصات سفر حفظ شده‌اند."
        action={<RetrySearchButton />}
      />
    );
  }

  if (result.offers.length === 0) {
    return (
      <ResultNotice
        heading="هتل قابل نمایش پیدا نشد"
        description="برای این تاریخ‌ها و تعداد اتاق و مسافر، گزینه‌ای در فهرست آزمایشی موجود نیست. تاریخ سفر یا تعداد اتاق‌ها را تغییر دهید و دوباره جست‌وجو کنید."
      />
    );
  }

  const offers = rankOffers(result.offers, options);
  return (
    <>
      {offers.length ? (
        <>
          <p role="status" className="mb-3 text-sm font-bold text-slate-700">{formatCount(offers.length)} هتل موجود</p>
          <ul role="list" aria-label="هتل‌های موجود" className="grid gap-3 [overflow-anchor:none]">
            {offers.map((offer) => <li key={offer.id}><HotelCard offer={offer} /></li>)}
          </ul>
        </>
      ) : (
        <ResultNotice
          heading="هیچ هتلی با این فیلترها پیدا نشد"
          description="بازهٔ قیمت یا تعداد ستاره را تغییر دهید تا گزینه‌های بیشتری ببینید."
          action={<Link href={searchHref(search, { stars: [], sort: options.sort })} scroll={false} prefetch={false}
            className="inline-flex min-h-11 items-center rounded-xl border border-teal-700 px-4 text-sm font-bold text-teal-800 hover:bg-teal-50">
            پاک کردن فیلترها
          </Link>}
        />
      )}
    </>
  );
}
