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

export type PriceErrors = Partial<Record<"minPrice" | "maxPrice", string>>;

export const defaultOfferSort: OfferSort = "price-asc";
export const priceInputLength = 14;

function parsePrice(value: string): number | null | undefined {
  const raw = value.trim();
  if (!raw) return;
  if (raw.length > priceInputLength) return null;

  const digits = raw
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
  if (!/^\d+$/.test(digits) && !/^\d{1,3}(?:[,٬]\d{3})+$/.test(digits)) return null;

  const amount = Number(digits.replace(/[,٬]/g, ""));
  return amount <= 9_999_999_999 ? amount : null;
}

function isOfferSort(value: string): value is OfferSort {
  return Object.hasOwn(offerSortLabels, value);
}

export function parseOfferOptions(input: OfferOptionsInput) {
  const minPrice = parsePrice(input.minPrice);
  const maxPrice = parsePrice(input.maxPrice);
  const errors: PriceErrors = {};
  const isInverted = typeof minPrice === "number" && typeof maxPrice === "number" && minPrice > maxPrice;

  if (minPrice === null) errors.minPrice = "حداقل قیمت را به‌صورت عدد معتبر وارد کنید.";
  if (maxPrice === null) errors.maxPrice = "حداکثر قیمت را به‌صورت عدد معتبر وارد کنید.";
  if (isInverted) errors.maxPrice = "حداکثر قیمت باید برابر یا بیشتر از حداقل قیمت باشد.";

  const options: OfferOptions = {
    minPrice: isInverted ? undefined : minPrice || undefined,
    maxPrice: isInverted ? undefined : maxPrice ?? undefined,
    stars: hotelStars.filter((star) => input.stars.includes(String(star))),
    sort: isOfferSort(input.sort) ? input.sort : defaultOfferSort,
  };

  return { options, errors };
}

export function hasOfferFilters(options: OfferOptions): boolean {
  return options.minPrice !== undefined || options.maxPrice !== undefined || options.stars.length > 0;
}
