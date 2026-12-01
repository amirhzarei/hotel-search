import { hotelStars, type HotelStars } from "./hotel-offer";

export const offerSortLabels = {
  "price-asc": "کمترین قیمت",
  "price-desc": "بیشترین قیمت",
  "rating-desc": "بیشترین امتیاز",
} as const;

export type OfferSort = keyof typeof offerSortLabels;

export type OfferOptions = {
  minPrice?: number;
  maxPrice?: number;
  stars: readonly HotelStars[];
  sort: OfferSort;
};

export type OfferOptionsInput = {
  minPrice: string;
  maxPrice: string;
  stars: readonly string[];
  sort: string;
};

export const defaultOfferSort: OfferSort = "price-asc";
const priceInputLength = 14;

function parsePrice(value: string): number | undefined {
  const raw = value.trim();
  if (!raw || raw.length > priceInputLength) return;

  const digits = raw
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
  if (!/^\d+$/.test(digits) && !/^\d{1,3}(?:[,٬]\d{3})+$/.test(digits)) return;

  const amount = Number(digits.replace(/[,٬]/g, ""));
  return amount <= 9_999_999_999 ? amount : undefined;
}

function isOfferSort(value: string): value is OfferSort {
  return Object.hasOwn(offerSortLabels, value);
}

export function parseOfferOptions(input: OfferOptionsInput): OfferOptions {
  const minPrice = parsePrice(input.minPrice);
  const maxPrice = parsePrice(input.maxPrice);
  const isInverted = minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice;

  return {
    minPrice: isInverted ? undefined : minPrice || undefined,
    maxPrice: isInverted ? undefined : maxPrice,
    stars: hotelStars.filter((star) => input.stars.includes(String(star))),
    sort: isOfferSort(input.sort) ? input.sort : defaultOfferSort,
  };
}

export function hasOfferFilters(options: OfferOptions): boolean {
  return options.minPrice !== undefined || options.maxPrice !== undefined || options.stars.length > 0;
}
