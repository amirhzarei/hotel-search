import type { Amenity, HotelOffer } from "../model/hotel-offer";
import { formatCount, formatRating } from "./hotel-result-format";

const amenityLabels = {
  breakfast: "صبحانه",
  wifi: "اینترنت",
  parking: "پارکینگ",
  pool: "استخر",
  restaurant: "رستوران",
} satisfies Record<Amenity, string>;

export function HotelCard({ offer }: { offer: HotelOffer }) {
  const headingId = `hotel-result-${offer.id}`;

  return (
    <article aria-labelledby={headingId} className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,0.42fr)] sm:gap-6 sm:p-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <div>
            <h3 id={headingId} className="text-lg font-bold text-slate-950 sm:text-xl">{offer.name}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {offer.neighborhood}
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span className="whitespace-nowrap"><span aria-hidden="true" className="me-1 text-amber-700">★</span>{formatCount(offer.stars)} ستاره</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-teal-100 px-2.5 py-1 text-sm font-bold text-teal-950">
              <span className="sr-only">امتیاز مهمانان </span>{formatRating(offer.guestRating)}<span className="sr-only"> از ۱۰</span>
            </span>
            <span className="text-sm text-slate-600">{formatCount(offer.reviewCount)} نظر</span>
          </div>
        </div>
        <ul role="list" aria-label="امکانات هتل" className="mt-4 flex flex-wrap gap-2">
          {offer.amenities.map((amenity) => (
            <li key={amenity} className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm text-slate-700">
              {amenityLabels[amenity]}
            </li>
          ))}
        </ul>
      </div>
      <dl className="min-w-0 rounded-xl bg-slate-50 p-3 sm:p-4">
        <dt className="text-sm font-bold text-slate-700">قیمت کل اقامت</dt>
        <dd className="mt-1 text-lg font-bold text-teal-950 sm:text-xl">
          {formatCount(offer.totalStayPrice)} <span className="text-sm">تومان</span>
        </dd>
        <dt className="mt-2 text-sm text-slate-600">میانگین هر اتاق در هر شب</dt>
        <dd className="mt-0.5 text-sm text-slate-800">{formatCount(offer.averageNightlyRoomPrice)} تومان</dd>
      </dl>
    </article>
  );
}
