import { hotelStars, type HotelStars } from "../model/hotel-offer";
import { formatCount } from "./hotel-result-format";

export function OfferStarFilter({ selected }: { selected: readonly HotelStars[] }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-bold text-slate-800">تعداد ستاره</legend>
      <div className="flex flex-wrap gap-2">
        {hotelStars.map((star) => (
          <label key={star} className="relative cursor-pointer">
            <input name="stars" type="checkbox" value={star} defaultChecked={selected.includes(star)} className="peer sr-only" />
            <span className="inline-flex min-h-12 min-w-12 items-center justify-center gap-1 rounded-xl border border-slate-300 px-2 text-sm text-slate-800 hover:border-teal-700 peer-checked:border-teal-700 peer-checked:bg-teal-100 peer-checked:font-bold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-700">
              {formatCount(star)}<span aria-hidden="true" className="text-amber-700">★</span>
              <span className="sr-only"> ستاره</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
