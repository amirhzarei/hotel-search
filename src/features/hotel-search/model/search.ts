import { isDestination, type DestinationId } from "./destinations";
import { addDays, nightsBetween, parseIsoDate, type IsoDate } from "./stay-date";

export const searchFields = ["destination", "checkIn", "checkOut", "rooms", "guests"] as const;
export type SearchField = (typeof searchFields)[number];
export type SearchInput = Record<SearchField, string>;
export type SearchErrors = Partial<Record<SearchField, string>>;
export type HotelSearch = {
  destination: DestinationId;
  checkIn: IsoDate;
  checkOut: IsoDate;
  rooms: number;
  guests: number;
};

export const searchDefaults: SearchInput = {
  destination: "",
  checkIn: "",
  checkOut: "",
  rooms: "1",
  guests: "2",
};

export const maxRooms = 8;
export const maxGuests = 16;
const maxGuestsPerRoom = 4;
const maxStayNights = 30;
const bookingWindowDays = 365;

export function lastCheckIn(today: IsoDate): IsoDate {
  return addDays(today, bookingWindowDays);
}

export function checkoutBounds(today: IsoDate, checkIn?: IsoDate) {
  const horizon = addDays(lastCheckIn(today), 1);
  if (!checkIn) return { min: addDays(today, 1), max: horizon };

  const lastNight = addDays(checkIn, maxStayNights);
  return { min: addDays(checkIn, 1), max: lastNight < horizon ? lastNight : horizon };
}

function readCount(value: string, max: number): number | undefined {
  if (!/^[1-9]\d?$/.test(value)) return;
  const count = Number(value);
  return count <= max ? count : undefined;
}

export function validateSearch(input: SearchInput, today: IsoDate):
  | { ok: true; search: HotelSearch }
  | { ok: false; errors: SearchErrors } {
  const destination = isDestination(input.destination) ? input.destination : undefined;
  const checkIn = parseIsoDate(input.checkIn);
  const checkOut = parseIsoDate(input.checkOut);
  const rooms = readCount(input.rooms, maxRooms);
  const guests = readCount(input.guests, maxGuests);
  const errors: SearchErrors = {};

  if (!destination) errors.destination = "مقصد را از فهرست شهرها انتخاب کنید.";
  if (!checkIn || checkIn < today || checkIn > lastCheckIn(today)) {
    errors.checkIn = "تاریخ ورود را از امروز تا یک سال آینده انتخاب کنید.";
  }
  if (!checkOut) {
    errors.checkOut = "یک تاریخ خروج معتبر انتخاب کنید.";
  } else if (checkIn && checkOut <= checkIn) {
    errors.checkOut = "تاریخ خروج باید حداقل یک شب بعد از ورود باشد.";
  } else if (checkOut <= today || checkOut > checkoutBounds(today).max) {
    errors.checkOut = "تاریخ خروج باید در بازهٔ مجاز جست‌وجو باشد.";
  } else if (checkIn && nightsBetween(checkIn, checkOut) > maxStayNights) {
    errors.checkOut = "مدت اقامت حداکثر ۳۰ شب است.";
  }
  if (rooms === undefined) errors.rooms = "تعداد اتاق باید بین ۱ تا ۸ باشد.";
  if (guests === undefined) errors.guests = "تعداد مسافر باید بین ۱ تا ۱۶ باشد.";
  if (rooms !== undefined && guests !== undefined && guests < rooms) {
    errors.guests = "برای هر اتاق حداقل یک مسافر در نظر بگیرید.";
  } else if (rooms !== undefined && guests !== undefined && guests > rooms * maxGuestsPerRoom) {
    errors.guests = "برای هر اتاق حداکثر چهار مسافر در نظر بگیرید.";
  }

  if (!destination || !checkIn || !checkOut || rooms === undefined ||
      guests === undefined || Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, search: { destination, checkIn, checkOut, rooms, guests } };
}
