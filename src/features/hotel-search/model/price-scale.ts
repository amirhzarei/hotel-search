import type { OfferOptions } from "./offer-options";

export function createPriceScale(offerPrices: readonly number[], applied: OfferOptions): number[] {
  let lowest = offerPrices[0] ?? 0;
  let highest = lowest;
  for (const price of offerPrices) {
    lowest = Math.min(lowest, price);
    highest = Math.max(highest, price);
  }
  const step = Math.max(100_000, 10 ** Math.ceil(Math.log10(Math.max(1, (highest - lowest) / 80))));
  const start = Math.floor(lowest / step) * step;
  const end = Math.max(start + step, Math.ceil(highest / step) * step);
  const prices = new Set(offerPrices);

  for (let price = start; price <= end; price += step) prices.add(price);
  if (applied.minPrice !== undefined) prices.add(applied.minPrice);
  if (applied.maxPrice !== undefined) prices.add(applied.maxPrice);

  return [...prices].sort((a, b) => a - b);
}
