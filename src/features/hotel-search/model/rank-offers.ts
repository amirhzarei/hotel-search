import type { HotelOffer } from "./hotel-offer";
import type { OfferOptions, OfferSort } from "./offer-options";

const compareBySort: Record<OfferSort, (a: HotelOffer, b: HotelOffer) => number> = {
  "price-asc": (a, b) => a.totalStayPrice - b.totalStayPrice || b.guestRating - a.guestRating,
  "price-desc": (a, b) => b.totalStayPrice - a.totalStayPrice || b.guestRating - a.guestRating,
  "rating-desc": (a, b) => b.guestRating - a.guestRating || a.totalStayPrice - b.totalStayPrice,
};

export function rankOffers(offers: readonly HotelOffer[], options: OfferOptions): HotelOffer[] {
  const { minPrice, maxPrice, stars, sort } = options;
  const matchingOffers = offers.filter(({ totalStayPrice, stars: hotelStars }) =>
    (minPrice === undefined || totalStayPrice >= minPrice) &&
    (maxPrice === undefined || totalStayPrice <= maxPrice) &&
    (stars.length === 0 || stars.includes(hotelStars))
  );
  return matchingOffers.sort(compareBySort[sort]);
}
