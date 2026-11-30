const countFormat = new Intl.NumberFormat("fa-IR");
const ratingFormat = new Intl.NumberFormat("fa-IR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function formatCount(value: number): string {
  return countFormat.format(value);
}

export function formatRating(value: number): string {
  return ratingFormat.format(value);
}
