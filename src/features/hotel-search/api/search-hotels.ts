import "server-only";
import { setTimeout as wait } from "node:timers/promises";
import type { HotelOffer, HotelSearchResponse } from "../model/hotel-offer";
import type { HotelSearch } from "../model/search";
import { nightsBetween, toCalendarDate } from "../model/stay-date";
import { hotelCatalog } from "./mock-hotel-catalog";

function isBusyNight(day: number) {
  return day === 4 || day === 5;
}

function countBusyNights(search: HotelSearch, nights: number): number {
  const firstWeekday = toCalendarDate(search.checkIn).getUTCDay();
  let busyNights = 0;

  for (let offset = 0; offset < nights; offset += 1) {
    if (isBusyNight((firstWeekday + offset) % 7)) busyNights += 1;
  }

  return busyNights;
}

function findOffers(search: HotelSearch): HotelOffer[] {
  const nights = nightsBetween(search.checkIn, search.checkOut);
  const busyNights = countBusyNights(search, nights);
  const offers: HotelOffer[] = [];

  for (const { baseRoomPrice, inventory, ...hotel } of hotelCatalog[search.destination]) {
    const availableRooms = inventory - (busyNights > 0 ? 2 : 0);
    if (availableRooms < search.rooms || hotel.roomCapacity * search.rooms < search.guests) continue;

    const busyRoomPrice = Math.round(baseRoomPrice * 1.2);
    const roomStayPrice = (nights - busyNights) * baseRoomPrice + busyNights * busyRoomPrice;
    offers.push({
      ...hotel,
      availableRooms,
      averageNightlyRoomPrice: Math.round(roomStayPrice / nights),
      totalStayPrice: roomStayPrice * search.rooms,
    });
  }

  return offers;
}

export async function searchHotels(search: HotelSearch): Promise<HotelSearchResponse> {
  const delayMs = Number(process.env.HOTEL_MOCK_DELAY_MS);
  if (Number.isFinite(delayMs) && delayMs > 0) await wait(Math.min(delayMs, 3000));

  if (process.env.HOTEL_MOCK_UNAVAILABLE === "1") {
    return { ok: false, code: "unavailable" };
  }

  return { ok: true, offers: findOffers(search) };
}
