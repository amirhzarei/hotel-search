declare const isoDateBrand: unique symbol;

export type IsoDate = string & { readonly [isoDateBrand]: true };

const dayMs = 86_400_000;

const tehranDay = new Intl.DateTimeFormat("en", {
  calendar: "gregory",
  numberingSystem: "latn",
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const persianDay = new Intl.DateTimeFormat("fa-IR", {
  calendar: "persian",
  numberingSystem: "arabext",
  timeZone: "UTC",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function toCalendarDate(day: IsoDate): Date {
  return new Date(`${day}T12:00:00Z`);
}

export function fromCalendarDate(date: Date): IsoDate {
  return new Date(date.getTime()).toISOString().slice(0, 10) as IsoDate;
}

export function parseIsoDate(value: string): IsoDate | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isFinite(date.getTime()) && fromCalendarDate(date) === value) {
    return value as IsoDate;
  }
}

export function todayInTehran(now = new Date()): IsoDate {
  const parts = tehranDay.formatToParts(now);
  const year = parts.find(({ type }) => type === "year")?.value;
  const month = parts.find(({ type }) => type === "month")?.value;
  const day = parts.find(({ type }) => type === "day")?.value;
  return `${year}-${month}-${day}` as IsoDate;
}

export function addDays(day: IsoDate, count: number): IsoDate {
  return fromCalendarDate(new Date(toCalendarDate(day).getTime() + count * dayMs));
}

export function nightsBetween(checkIn: IsoDate, checkOut: IsoDate): number {
  return (toCalendarDate(checkOut).getTime() - toCalendarDate(checkIn).getTime()) / dayMs;
}

export function formatStayDate(day: IsoDate): string {
  return persianDay.format(toCalendarDate(day));
}
